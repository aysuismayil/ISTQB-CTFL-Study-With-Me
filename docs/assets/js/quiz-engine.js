/* Reusable quiz engine (logic only, no DOM).
   Questions come from JSON files. The UI lives in quiz-ui.js.
   The same code runs in the browser and in Node tests. */
(function (root) {
  'use strict';

  var STATUSES = ['Draft', 'Reviewed', 'Verified', 'Archived'];
  var REQUIRED = ['id', 'chapter', 'section', 'question', 'options', 'correctAnswers', 'explanation', 'syllabusVersion', 'sourceType', 'reviewStatus'];

  /* Returns a list of problems. Empty list = question is valid. */
  function validateQuestion(q) {
    var errors = [];
    if (!q || typeof q !== 'object') return ['Question is not an object'];
    REQUIRED.forEach(function (f) {
      if (q[f] === undefined || q[f] === null || q[f] === '') errors.push('Missing field: ' + f);
    });
    if (q.reviewStatus && STATUSES.indexOf(q.reviewStatus) === -1) errors.push('Unknown reviewStatus: ' + q.reviewStatus);
    if (!Array.isArray(q.options) || q.options.length < 2) {
      errors.push('Needs at least 2 options');
      return errors;
    }
    var ids = q.options.map(function (o) { return o && o.id; });
    if (ids.some(function (id) { return !id; })) errors.push('Every option needs an id');
    if (new Set(ids).size !== ids.length) errors.push('Option ids must be unique');
    if (q.options.some(function (o) { return !o || !o.text; })) errors.push('Every option needs text');
    if (!Array.isArray(q.correctAnswers) || q.correctAnswers.length === 0) {
      errors.push('correctAnswers must be a non-empty list');
    } else {
      q.correctAnswers.forEach(function (c) {
        if (ids.indexOf(c) === -1) errors.push('Correct answer "' + c + '" is not an option id');
      });
      if (new Set(q.correctAnswers).size !== q.correctAnswers.length) errors.push('Duplicate correct answers');
      if (q.correctAnswers.length >= q.options.length) errors.push('At least one option must be wrong');
    }
    if (q.reviewStatus === 'Verified') {
      if (!q.syllabusPage) errors.push('Verified questions need a verified syllabus page');
    }
    return errors;
  }

  function validateSet(questions) {
    var report = { valid: [], invalid: [] };
    var seen = {};
    (questions || []).forEach(function (q, i) {
      var errs = validateQuestion(q);
      if (q && q.id) {
        if (seen[q.id]) errs.push('Duplicate question id: ' + q.id);
        seen[q.id] = true;
      }
      if (errs.length) report.invalid.push({ index: i, id: q && q.id, errors: errs });
      else report.valid.push(q);
    });
    return report;
  }

  /* Public quizzes show Verified questions only.
     Reviewers can preview Draft/Reviewed questions with includeDrafts. Archived never shows. */
  function filterForQuiz(questions, opts) {
    opts = opts || {};
    return questions.filter(function (q) {
      if (q.reviewStatus === 'Archived') return false;
      if (q.reviewStatus === 'Verified') return true;
      return !!opts.includeDrafts;
    }).filter(function (q) {
      return !opts.section || q.section === opts.section || q.section.indexOf(opts.section + '.') === 0;
    });
  }

  function requiredCount(q) { return q.correctAnswers.length; }
  function isMultiple(q) { return q.correctAnswers.length > 1; }

  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    var s = new Set(a);
    return b.every(function (x) { return s.has(x); });
  }

  function isCorrect(q, selected) { return sameSet(q.correctAnswers, selected || []); }

  /* mode: 'study' | 'exam' */
  function createSession(questions, config) {
    config = config || {};
    return {
      mode: config.mode === 'exam' ? 'exam' : 'study',
      questions: questions.slice(),
      index: 0,
      answers: {},     // qid -> [optionIds]
      submitted: {},   // qid -> true (study mode: answer locked)
      marked: {},      // qid -> true (exam mode: marked for review)
      finished: false,
      timeLimitSec: config.timeLimitSec || 0,
      startedAt: typeof config.now === 'number' ? config.now : Date.now(),
      passScore: config.passScore || null,
      targetScore: config.targetScore || null
    };
  }

  function current(s) { return s.questions[s.index]; }

  function canChange(s, q) {
    if (s.finished) return false;
    if (s.mode === 'study' && s.submitted[q.id]) return false;
    return true;
  }

  /* Single answer: replaces. Multiple answer: toggles, up to the required count. */
  function selectOption(s, qid, optId) {
    var q = s.questions.find(function (x) { return x.id === qid; });
    if (!q || !canChange(s, q)) return false;
    if (!q.options.some(function (o) { return o.id === optId; })) return false;
    var sel = (s.answers[qid] || []).slice();
    if (!isMultiple(q)) {
      sel = [optId];
    } else {
      var i = sel.indexOf(optId);
      if (i >= 0) sel.splice(i, 1);
      else if (sel.length < requiredCount(q)) sel.push(optId);
      else return false;
    }
    s.answers[qid] = sel;
    return true;
  }

  function canSubmit(s, qid) {
    var q = s.questions.find(function (x) { return x.id === qid; });
    if (!q || !canChange(s, q)) return false;
    return (s.answers[qid] || []).length === requiredCount(q);
  }

  /* Study mode: lock the answer. Calling twice does nothing, so the score never counts twice. */
  function submitAnswer(s, qid) {
    if (s.mode !== 'study' || s.submitted[qid] || !canSubmit(s, qid)) return null;
    s.submitted[qid] = true;
    var q = s.questions.find(function (x) { return x.id === qid; });
    return isCorrect(q, s.answers[qid]);
  }

  function toggleMark(s, qid) {
    if (s.finished) return;
    if (s.marked[qid]) delete s.marked[qid]; else s.marked[qid] = true;
  }

  function goTo(s, i) {
    if (i < 0 || i >= s.questions.length) return false;
    s.index = i;
    return true;
  }

  /* Score is always calculated from state, never added up step by step. */
  function score(s) {
    var counted = s.questions.filter(function (q) {
      return s.mode === 'study' ? s.submitted[q.id] : s.finished;
    });
    var correct = counted.filter(function (q) { return isCorrect(q, s.answers[q.id]); }).length;
    return { correct: correct, answered: counted.length, total: s.questions.length };
  }

  function answeredCount(s) {
    return s.questions.filter(function (q) { return (s.answers[q.id] || []).length > 0; }).length;
  }

  function timeLeft(s, now) {
    if (!s.timeLimitSec) return null;
    var t = typeof now === 'number' ? now : Date.now();
    var left = s.timeLimitSec - Math.floor((t - s.startedAt) / 1000);
    return left < 0 ? 0 : left;
  }

  function finish(s) {
    s.finished = true; // in study mode, only submitted answers count
    return results(s);
  }

  function results(s) {
    var bySection = {};
    var items = s.questions.map(function (q) {
      var countable = s.mode === 'study' ? !!s.submitted[q.id] : true;
      var ok = countable && isCorrect(q, s.answers[q.id]);
      if (countable) {
        var sec = q.section;
        bySection[sec] = bySection[sec] || { correct: 0, total: 0 };
        bySection[sec].total += 1;
        if (ok) bySection[sec].correct += 1;
      }
      return { id: q.id, section: q.section, selected: s.answers[q.id] || [], correct: ok, counted: countable };
    });
    var sc = score(s);
    var total = s.mode === 'study' ? sc.answered : s.questions.length;
    var res = {
      mode: s.mode,
      correct: sc.correct,
      total: total,
      questionCount: s.questions.length,
      pct: total ? Math.round((sc.correct / total) * 100) : 0,
      items: items,
      mistakes: items.filter(function (it) { return it.counted && !it.correct; }).map(function (it) { return it.id; }),
      bySection: bySection
    };
    if (s.passScore) res.passed = sc.correct >= s.passScore;
    if (s.targetScore) res.reachedTarget = sc.correct >= s.targetScore;
    return res;
  }

  /* Exam rules per chapter: number of questions for each K-level (ISTQB Exam Structures & Rules Tables, CTFL v4.0). */
  var MOCK_RULES = { 1: { K1: 2, K2: 6 }, 2: { K1: 2, K2: 4 }, 3: { K1: 2, K2: 2 }, 4: { K2: 6, K3: 5 }, 5: { K1: 1, K2: 5, K3: 3 }, 6: { K1: 1, K2: 1 } };

  /* Picks 40 questions by these rules. One learning objective is never used twice in one exam.
     random: a function like Math.random. Tests use a fixed one. */
  function buildMock(questions, random) {
    random = random || Math.random;
    function shuffle(list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
    var picked = [], used = {};
    Object.keys(MOCK_RULES).forEach(function (ch) {
      Object.keys(MOCK_RULES[ch]).forEach(function (k) {
        var need = MOCK_RULES[ch][k];
        shuffle(questions).forEach(function (q) {
          if (need && q.chapter === Number(ch) && q.kLevel === k && !used[q.learningObjective]) { used[q.learningObjective] = true; picked.push(q); need--; }
        });
        if (need) throw new Error('Not enough ' + k + ' questions for chapter ' + ch);
      });
    });
    return shuffle(picked);
  }

  /* Full mock exam settings (official exam structure). The readiness target is personal, not official. */
  var MOCK_EXAM = { questions: 40, minutes: 60, passScore: 26, readinessTarget: 34 };

  var api = {
    STATUSES: STATUSES,
    MOCK_EXAM: MOCK_EXAM,
    validateQuestion: validateQuestion,
    validateSet: validateSet,
    filterForQuiz: filterForQuiz,
    isMultiple: isMultiple,
    requiredCount: requiredCount,
    isCorrect: isCorrect,
    createSession: createSession,
    current: current,
    selectOption: selectOption,
    canSubmit: canSubmit,
    submitAnswer: submitAnswer,
    toggleMark: toggleMark,
    goTo: goTo,
    score: score,
    answeredCount: answeredCount,
    timeLeft: timeLeft,
    finish: finish,
    results: results,
    MOCK_RULES: MOCK_RULES,
    buildMock: buildMock
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QuizEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
