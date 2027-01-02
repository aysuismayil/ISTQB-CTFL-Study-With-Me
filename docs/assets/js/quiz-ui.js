/* Quiz screens (Study Mode and Exam Mode). Uses QuizEngine for all logic. */
(function (root) {
  'use strict';

  var E = root.QuizEngine;
  var timerId = null;
  var ctx = null; // { el, session, set, view, reviewFilter, confirmSubmit, timeUp, onDone }

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k === 'text') el.textContent = attrs[k];
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }

  var NUM_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five'];

  function refText(q) {
    var page = q.syllabusPage ? 'page ' + q.syllabusPage : 'page not verified yet';
    return 'Syllabus v' + q.syllabusVersion + ', section ' + q.section + ' — ' + page;
  }

  /* Says who checked the question. An AI check is never shown as an independent approval. */
  function pendingNote(q) {
    if (!q.review) return null;
    return h('p', { class: 'pending-note' }, [(q.review.coach ? 'Approved by an independent reviewer.' : 'Checked against the syllabus with AI support. Independent coach approval: pending.') + ' ', reportLink(q.id)]);
  }

  /* Opens the form for content mistakes on GitHub, with the question or lesson in the title. */
  function reportLink(id) {
    return h('a', { href: 'https://github.com/aysuismayil/ISTQB-CTFL-Study-With-Me/issues/new?template=content_correction.md&title=' + encodeURIComponent('[Content] ' + id + ': '), target: '_blank', rel: 'noopener' }, ['Report a mistake in ' + id]);
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function stop() { stopTimer(); ctx = null; }

  function formatTime(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function start(el, opts) {
    stop();
    var session = E.createSession(opts.questions, {
      mode: opts.mode,
      timeLimitSec: opts.mode === 'exam' && opts.timeMinutes > 0 ? Math.round(opts.timeMinutes * 60) : 0,
      passScore: opts.passScore || null,
      targetScore: opts.targetScore || null
    });
    ctx = { el: el, session: session, set: opts.set, view: 'question', reviewFilter: 'all', confirmSubmit: false, timeUp: false, onDone: opts.onDone, recorded: false, restart: opts.restart };
    if (session.timeLimitSec) {
      timerId = setInterval(tick, 1000);
    }
    render({ focus: 'heading' });
  }

  function tick() {
    if (!ctx) return stopTimer();
    var left = E.timeLeft(ctx.session);
    var t = document.getElementById('quiz-timer');
    if (t) {
      t.textContent = formatTime(left);
      t.classList.toggle('low', left <= 60);
    }
    if (left === 0) {
      ctx.timeUp = true;
      finishQuiz();
    }
  }

  function finishQuiz() {
    stopTimer();
    var res = E.finish(ctx.session);
    ctx.endedAt = Date.now();
    ctx.view = 'results';
    ctx.confirmSubmit = false;
    if (!ctx.recorded && ctx.onDone) {
      ctx.recorded = true;
      ctx.onDone(res);
    }
    render({ focus: 'heading' });
  }

  /* ---------- rendering ---------- */

  function render(o) {
    if (!ctx) return;
    o = o || {};
    var el = ctx.el;
    el.innerHTML = '';
    if (ctx.view === 'results') el.appendChild(renderResults());
    else if (ctx.view === 'review') el.appendChild(renderReview());
    else el.appendChild(renderQuestionScreen());

    if (o.focus === 'heading') {
      var hd = el.querySelector('[data-focus]');
      if (hd) hd.focus();
    } else if (o.focus) {
      var f = document.getElementById(o.focus) || el.querySelector('[data-alt-id="' + o.focus + '"]');
      if (f) f.focus();
    }
  }

  function renderTop() {
    var s = ctx.session, n = s.questions.length;
    var items = [h('span', { text: 'Question ' + (s.index + 1) + ' of ' + n })];
    if (s.mode === 'study') {
      var sc = E.score(s);
      items.push(h('span', { id: 'quiz-score', text: 'Score: ' + sc.correct + ' / ' + sc.answered + ' answered' }));
    } else {
      items.push(h('span', { text: 'Answered: ' + E.answeredCount(s) + ' / ' + n }));
      if (s.timeLimitSec) {
        items.push(h('span', {}, ['Time left: ', h('span', { id: 'quiz-timer', class: 'timer', role: 'timer', text: formatTime(E.timeLeft(s)) })]));
      } else {
        items.push(h('span', { text: 'No time limit' }));
      }
    }
    var pct = Math.round(((s.index + 1) / n) * 100);
    return h('div', {}, [
      h('div', { class: 'quiz-top' }, items),
      h('div', { class: 'progress-track', role: 'progressbar', 'aria-label': 'Quiz progress', 'aria-valuemin': '0', 'aria-valuemax': String(n), 'aria-valuenow': String(s.index + 1) }, [
        h('div', { class: 'progress-fill', style: 'width:' + pct + '%' })
      ])
    ]);
  }

  /* reveal = show correct / incorrect colors and explanations */
  function renderOptions(q, reveal, interactive) {
    var s = ctx.session;
    var multi = E.isMultiple(q);
    var sel = s.answers[q.id] || [];
    var fs = h('fieldset', { class: 'options' }, [h('legend', { class: 'sr-only', text: 'Answer options' })]);
    q.options.forEach(function (opt) {
      var inputId = 'opt-' + q.id + '-' + opt.id;
      var checked = sel.indexOf(opt.id) >= 0;
      var isRight = q.correctAnswers.indexOf(opt.id) >= 0;
      var cls = 'option';
      var mark = null;
      if (reveal) {
        if (isRight) { cls += ' is-correct'; mark = checked ? '✓ Correct (your answer)' : '✓ Correct answer'; }
        else if (checked) { cls += ' is-incorrect'; mark = '✗ Your answer — incorrect'; }
      }
      var input = h('input', {
        type: multi ? 'checkbox' : 'radio',
        name: 'q-' + q.id,
        id: inputId,
        value: opt.id,
        checked: checked,
        disabled: !interactive,
        onchange: function () {
          E.selectOption(s, q.id, opt.id);
          ctx.confirmSubmit = false;
          render({ focus: inputId });
        }
      });
      var why = reveal && q.optionExplanations && q.optionExplanations[opt.id]
        ? h('span', { class: 'opt-why', text: q.optionExplanations[opt.id] }) : null;
      fs.appendChild(h('label', { class: cls, for: inputId }, [
        input,
        h('span', { class: 'opt-label', text: opt.id.toUpperCase() + ')' }),
        h('span', {}, [opt.text, why]),
        mark ? h('span', { class: 'opt-mark', text: mark }) : null
      ]));
    });
    return fs;
  }

  function figure(q) {
    if (!q.figure) return null;
    ctx.figures = ctx.figures || {};
    return root.Figures.render(q.figure, ctx.figures[q.id] = ctx.figures[q.id] || {});
  }

  function renderQuestionBody(q, reveal, interactive) {
    var multi = E.isMultiple(q);
    var need = E.requiredCount(q);
    var nodes = [
      h('p', { class: 'question-text', id: 'q-text', tabindex: '-1', 'data-focus': '' , text: q.question }),
      figure(q),
      h('p', { class: 'select-hint', text: multi ? 'Select ' + (NUM_WORDS[need] || need).toUpperCase() + ' answers.' : 'Select ONE answer.' }),
      renderOptions(q, reveal, interactive)
    ];
    if (reveal) {
      var ok = E.isCorrect(q, ctx.session.answers[q.id]);
      nodes.push(h('div', { class: 'feedback ' + (ok ? 'ok' : 'bad'), role: 'status' }, [
        h('strong', { text: ok ? 'Correct!' : 'Not quite.' }),
        h('p', { text: q.explanation }),
        q.steps ? h('p', {}, [h('strong', { text: 'Step by step' })]) : null,
        q.steps ? h('ol', { class: 'steps' }, q.steps.map(function (s) { return h('li', { text: s }); })) : null,
        q.calculation ? h('p', { class: 'calculation', text: root.Figures.calculationText(q.calculation) }) : null,
        h('p', { class: 'ref', text: refText(q) + (q.learningObjective ? ' · ' + q.learningObjective : '') }),
        pendingNote(q)
      ]));
    }
    return nodes.filter(Boolean);
  }

  function renderQuestionScreen() {
    var s = ctx.session;
    var q = E.current(s);
    var last = s.index === s.questions.length - 1;
    var wrap = h('div', { class: 'quiz' });
    wrap.appendChild(renderTop());

    if (s.mode === 'exam') wrap.appendChild(renderGrid(false));

    var card = h('div', { class: 'card' });
    var reveal = s.mode === 'study' && !!s.submitted[q.id];
    renderQuestionBody(q, reveal, !reveal).forEach(function (n) { card.appendChild(n); });
    if (s.mode === 'exam' && s.marked[q.id]) card.insertBefore(h('p', {}, [h('span', { class: 'badge warn', text: 'Marked for review' })]), card.firstChild);
    wrap.appendChild(card);

    var row = h('div', { class: 'btn-row' });
    row.appendChild(h('button', { type: 'button', class: 'btn secondary', id: 'btn-prev', disabled: s.index === 0, onclick: function () { E.goTo(s, s.index - 1); render({ focus: 'heading' }); } }, ['← Previous']));

    if (s.mode === 'study') {
      if (!s.submitted[q.id]) {
        row.appendChild(h('button', { type: 'button', class: 'btn', id: 'btn-submit', disabled: !E.canSubmit(s, q.id), onclick: function () { E.submitAnswer(s, q.id); render({ focus: 'btn-next-or-finish' }); } }, ['Submit answer']));
      }
      if (!last) row.appendChild(h('button', { type: 'button', class: 'btn secondary', id: 'btn-next', onclick: function () { E.goTo(s, s.index + 1); render({ focus: 'heading' }); } }, ['Next →']));
      row.appendChild(h('button', { type: 'button', class: last ? 'btn' : 'btn secondary', id: 'btn-finish', onclick: finishQuiz }, ['Finish quiz']));
    } else {
      row.appendChild(h('button', { type: 'button', class: 'btn secondary', id: 'btn-mark', 'aria-pressed': s.marked[q.id] ? 'true' : 'false', onclick: function () { E.toggleMark(s, q.id); render({ focus: 'btn-mark' }); } }, [s.marked[q.id] ? 'Unmark review' : 'Mark for review']));
      if (!last) row.appendChild(h('button', { type: 'button', class: 'btn secondary', id: 'btn-next', onclick: function () { E.goTo(s, s.index + 1); render({ focus: 'heading' }); } }, ['Next →']));
      row.appendChild(h('button', { type: 'button', class: 'btn', id: 'btn-submit-exam', onclick: function () { ctx.confirmSubmit = true; render({ focus: 'btn-confirm-yes' }); } }, ['Submit exam']));
    }
    wrap.appendChild(row);

    // give the "next or finish" focus target a stable id after submitting
    var target = row.querySelector('#btn-next') || row.querySelector('#btn-finish');
    if (target) target.setAttribute('data-alt-id', 'btn-next-or-finish');

    if (s.mode === 'exam' && ctx.confirmSubmit) {
      var unanswered = s.questions.length - E.answeredCount(s);
      var marked = Object.keys(s.marked).length;
      wrap.appendChild(h('div', { class: 'notice warn', role: 'alertdialog', 'aria-label': 'Confirm submit' }, [
        h('p', { text: 'Submit the exam now? Unanswered: ' + unanswered + '. Marked for review: ' + marked + '. You cannot change answers after this.' }),
        h('div', { class: 'btn-row' }, [
          h('button', { type: 'button', class: 'btn', id: 'btn-confirm-yes', onclick: finishQuiz }, ['Yes, submit']),
          h('button', { type: 'button', class: 'btn secondary', id: 'btn-confirm-no', onclick: function () { ctx.confirmSubmit = false; render({ focus: 'btn-submit-exam' }); } }, ['Keep working'])
        ])
      ]));
    }
    return wrap;
  }

  function renderGrid(showResults) {
    var s = ctx.session;
    var res = showResults ? E.results(s) : null;
    var grid = h('div', { class: 'q-grid', role: 'group', 'aria-label': 'Jump to question' });
    s.questions.forEach(function (q, i) {
      var cls = [];
      if ((s.answers[q.id] || []).length) cls.push('answered');
      if (s.marked[q.id]) cls.push('marked');
      if (!showResults && i === s.index) cls.push('current');
      var label = 'Question ' + (i + 1);
      if (res) {
        var ok = res.items[i].correct;
        cls.push(ok ? 'r-correct' : 'r-incorrect');
        label += ok ? ', correct' : ', incorrect';
      } else {
        label += (s.answers[q.id] || []).length ? ', answered' : ', not answered';
        if (s.marked[q.id]) label += ', marked for review';
      }
      grid.appendChild(h('button', {
        type: 'button', class: cls.join(' '), 'aria-label': label,
        'aria-current': !showResults && i === s.index ? 'true' : null,
        onclick: function () {
          if (showResults) { ctx.view = 'review'; ctx.reviewFilter = 'all'; ctx.reviewJump = q.id; render({ focus: 'heading' }); }
          else { E.goTo(s, i); render({ focus: 'heading' }); }
        }
      }, [String(i + 1)]));
    });
    return grid;
  }

  function renderResults() {
    var s = ctx.session;
    var res = E.results(s);
    var wrap = h('div', { class: 'quiz-results' });
    wrap.appendChild(h('h2', { tabindex: '-1', 'data-focus': '', text: 'Your results' }));
    if (ctx.timeUp) wrap.appendChild(h('div', { class: 'notice warn', role: 'status', text: 'Time is up. Your exam was submitted automatically.' }));

    var card = h('div', { class: 'card' });
    card.appendChild(h('p', { class: 'score-big', id: 'final-score', text: res.correct + ' / ' + res.total + ' (' + res.pct + '%)' }));
    if (s.mode === 'study' && res.total < res.questionCount) {
      card.appendChild(h('p', { text: 'You submitted ' + res.total + ' of ' + res.questionCount + ' questions. Only submitted answers count.' }));
    }
    if (typeof res.passed === 'boolean') {
      card.appendChild(h('p', { class: res.passed ? 'pass' : 'fail', text: (res.passed ? 'Pass' : 'Not yet') + ' — official passing score is ' + s.passScore + '/' + res.questionCount + '.' }));
    }
    if (typeof res.reachedTarget === 'boolean') {
      card.appendChild(h('p', { text: 'Personal readiness target (not official): ' + s.targetScore + '/' + res.questionCount + ' — ' + (res.reachedTarget ? 'reached.' : 'not reached yet.') }));
    }
    if (ctx.set && ctx.set.type === 'chapter-practice') {
      card.appendChild(h('p', { class: 'lead', text: 'This was chapter practice, not a full mock exam.' }));
    }
    wrap.appendChild(card);

    if (ctx.set && ctx.set.type === 'mock-exam') wrap.appendChild(mockReport(s, res));

    wrap.appendChild(h('h3', { text: 'Answers at a glance' }));
    wrap.appendChild(h('p', { text: 'Green = correct, red = incorrect. Select a number to review that question.' }));
    wrap.appendChild(renderGrid(true));

    var row = h('div', { class: 'btn-row' }, [
      h('button', { type: 'button', class: 'btn', id: 'btn-review-mistakes', disabled: res.mistakes.length === 0, onclick: function () { ctx.view = 'review'; ctx.reviewFilter = 'mistakes'; ctx.reviewJump = null; render({ focus: 'heading' }); } }, ['Review mistakes (' + res.mistakes.length + ')']),
      h('button', { type: 'button', class: 'btn secondary', id: 'btn-review-all', onclick: function () { ctx.view = 'review'; ctx.reviewFilter = 'all'; ctx.reviewJump = null; render({ focus: 'heading' }); } }, ['Review all answers']),
      h('button', { type: 'button', class: 'btn secondary', id: 'btn-restart', onclick: function () { if (ctx.restart) ctx.restart(); } }, ['Restart quiz'])
    ]);
    wrap.appendChild(row);
    return wrap;
  }

  /* Mock exam report: result per chapter and K-level, and what to study next. */
  function mockReport(s, res) {
    function group(title, key) {
      var rows = {};
      s.questions.forEach(function (q, i) {
        var r = rows[q[key]] = rows[q[key]] || [0, 0];
        r[1]++;
        if (res.items[i].correct) r[0]++;
      });
      return root.Figures.render({ type: 'table', caption: 'Result per ' + title, columns: [title.charAt(0).toUpperCase() + title.slice(1), 'Correct', 'Percent'],
        rows: Object.keys(rows).sort().map(function (k) { return [(key === 'chapter' ? 'Chapter 0' : '') + k, rows[k][0] + ' / ' + rows[k][1], Math.round(100 * rows[k][0] / rows[k][1]) + '%']; }) });
    }
    var used = Math.min(s.timeLimitSec, Math.max(0, Math.round((ctx.endedAt - s.startedAt) / 1000)));
    var skipped = res.items.filter(function (i) { return !i.selected.length; }).length;
    var wrong = s.questions.filter(function (q, i) { return !res.items[i].correct; }).map(function (q) { return q.learningObjective; }).sort();
    return h('div', { class: 'card', id: 'mock-report' }, [
      h('h3', { text: 'Detailed report' }),
      h('p', { text: 'Time used: ' + formatTime(used) + ' of ' + formatTime(s.timeLimitSec) + '. Not answered: ' + skipped + '.' }),
      group('chapter', 'chapter'), group('K-level', 'kLevel'),
      h('p', { id: 'mock-study', text: wrong.length ? 'Learning objectives to study again: ' + wrong.join(', ') : 'No learning objective to repeat.' })
    ]);
  }

  function renderReview() {
    var s = ctx.session;
    var res = E.results(s);
    var wrap = h('div', { class: 'quiz-review' });
    var title = ctx.reviewFilter === 'mistakes' ? 'Review mistakes' : 'Review all answers';
    wrap.appendChild(h('h2', { tabindex: '-1', 'data-focus': '', text: title }));
    wrap.appendChild(h('div', { class: 'btn-row' }, [
      h('button', { type: 'button', class: 'btn secondary', id: 'btn-back-results', onclick: function () { ctx.view = 'results'; render({ focus: 'heading' }); } }, ['← Back to results'])
    ]));
    var savedIndex = s.index;
    s.questions.forEach(function (q, i) {
      var item = res.items[i];
      if (ctx.reviewFilter === 'mistakes' && !(item.counted && !item.correct)) return;
      var card = h('div', { class: 'card', id: 'review-' + q.id });
      card.appendChild(h('p', { class: 'badge', text: 'Question ' + (i + 1) }));
      if (!item.counted) {
        card.appendChild(h('p', { class: 'question-text', text: q.question }));
        card.appendChild(h('p', { class: 'lead', text: 'Not submitted, so it was not scored.' }));
      } else {
        var nodes = renderQuestionBody(q, true, false);
        nodes[0].removeAttribute('data-focus');
        nodes[0].removeAttribute('id');
        nodes.forEach(function (n) { card.appendChild(n); });
        if (!item.selected.length) card.insertBefore(h('p', {}, [h('span', { class: 'badge warn', text: 'Not answered' })]), card.children[1]);
      }
      wrap.appendChild(card);
    });
    s.index = savedIndex;
    if (ctx.reviewJump) {
      setTimeout(function () {
        var t = document.getElementById('review-' + ctx.reviewJump);
        if (t && t.scrollIntoView) t.scrollIntoView();
      }, 0);
    }
    return wrap;
  }

  root.QuizUI = { start: start, stop: stop, formatTime: formatTime, reportLink: reportLink };
})(window);
