// Unit tests for the quiz engine, progress store and data files.
// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../docs/assets/js/quiz-engine.js');
const P = require('../docs/assets/js/storage.js');
const { isApproved, reviewItems } = require('../tools/review-items.js');

const DATA = path.join(__dirname, '..', 'docs', 'data');
const read = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));

function q(id, correct, extra) {
  return Object.assign({
    id, chapter: 1, section: '1.3', question: 'Q ' + id,
    options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }, { id: 'c', text: 'C' }, { id: 'd', text: 'D' }],
    correctAnswers: correct, explanation: 'x', syllabusVersion: '4.0.1', sourceType: 'Original', reviewStatus: 'Verified', syllabusPage: 20
  }, extra || {});
}

test('TC-QZ-001 single answer: correct and incorrect', () => {
  const s = E.createSession([q('q1', ['b'])], { mode: 'study' });
  E.selectOption(s, 'q1', 'a');
  E.selectOption(s, 'q1', 'b'); // replaces
  assert.deepStrictEqual(s.answers.q1, ['b']);
  assert.strictEqual(E.submitAnswer(s, 'q1'), true);
  const s2 = E.createSession([q('q1', ['b'])], { mode: 'study' });
  E.selectOption(s2, 'q1', 'c');
  assert.strictEqual(E.submitAnswer(s2, 'q1'), false);
});

test('TC-QZ-002 multiple answer: needs exact count and exact set', () => {
  const s = E.createSession([q('q1', ['a', 'c'])], { mode: 'study' });
  E.selectOption(s, 'q1', 'a');
  assert.strictEqual(E.canSubmit(s, 'q1'), false);
  E.selectOption(s, 'q1', 'b');
  assert.strictEqual(E.selectOption(s, 'q1', 'c'), false, 'cannot pick more than required');
  E.selectOption(s, 'q1', 'b'); // untoggle
  E.selectOption(s, 'q1', 'c');
  assert.strictEqual(E.submitAnswer(s, 'q1'), true);
  assert.strictEqual(E.isCorrect(q('x', ['a', 'c']), ['a', 'b']), false);
});

test('TC-QZ-003 no double counting when submitting twice', () => {
  const s = E.createSession([q('q1', ['a']), q('q2', ['a'])], { mode: 'study' });
  E.selectOption(s, 'q1', 'a');
  E.submitAnswer(s, 'q1');
  assert.strictEqual(E.submitAnswer(s, 'q1'), null);
  assert.strictEqual(E.selectOption(s, 'q1', 'b'), false, 'answer is locked');
  assert.deepStrictEqual(E.score(s), { correct: 1, answered: 1, total: 2 });
});

test('TC-QZ-004 exam mode hides score until finished, then counts all', () => {
  const s = E.createSession([q('q1', ['a']), q('q2', ['b']), q('q3', ['c'])], { mode: 'exam', passScore: 2, targetScore: 3 });
  E.selectOption(s, 'q1', 'a');
  E.selectOption(s, 'q2', 'a');
  assert.strictEqual(E.submitAnswer(s, 'q1'), null, 'no per-question submit in exam mode');
  assert.strictEqual(E.score(s).answered, 0);
  E.toggleMark(s, 'q3');
  assert.ok(s.marked.q3);
  const r = E.finish(s);
  assert.strictEqual(r.correct, 1);
  assert.strictEqual(r.total, 3);
  assert.strictEqual(r.passed, false);
  assert.strictEqual(r.reachedTarget, false);
  assert.deepStrictEqual(r.mistakes, ['q2', 'q3']);
  assert.strictEqual(E.selectOption(s, 'q3', 'c'), false, 'locked after finish');
});

test('TC-QZ-005 timer counts down and stops at zero', () => {
  const s = E.createSession([q('q1', ['a'])], { mode: 'exam', timeLimitSec: 60, now: 0 });
  assert.strictEqual(E.timeLeft(s, 30000), 30);
  assert.strictEqual(E.timeLeft(s, 999999), 0);
});

test('TC-QZ-006 only Verified questions appear by default', () => {
  const list = [q('v', ['a']), q('d', ['a'], { reviewStatus: 'Draft' }), q('r', ['a'], { reviewStatus: 'Reviewed' }), q('x', ['a'], { reviewStatus: 'Archived' })];
  assert.deepStrictEqual(E.filterForQuiz(list).map((x) => x.id), ['v']);
  assert.deepStrictEqual(E.filterForQuiz(list, { includeDrafts: true }).map((x) => x.id), ['v', 'd', 'r']);
  assert.strictEqual(E.filterForQuiz([q('s', ['a'], { section: '1.1.2' })], { section: '1.1' }).length, 1);
  assert.strictEqual(E.filterForQuiz([q('s', ['a'], { section: '1.10' })], { section: '1.1' }).length, 0);
});

test('TC-QZ-007 invalid question data is rejected', () => {
  const bad = [
    q('b1', ['z']),
    Object.assign(q('b2', ['a']), { options: [{ id: 'a', text: 'A' }] }),
    q('b3', ['a'], { reviewStatus: 'Done' }),
    q('b4', ['a'], { syllabusPage: null }),
    q('ok', ['a']), q('ok', ['a'])
  ];
  const rep = E.validateSet(bad);
  assert.strictEqual(rep.valid.length, 1);
  assert.strictEqual(rep.invalid.length, 5);
  assert.ok(rep.invalid.find((i) => i.index === 5).errors.some((e) => e.includes('Duplicate')));
});

test('TC-PR-001 progress: record, best, attempts, weak topics, reset', () => {
  const mem = { s: {}, getItem(k) { return this.s[k] || null; }, setItem(k, v) { this.s[k] = v; }, removeItem(k) { delete this.s[k]; } };
  const st = P.makeStore(mem);
  st.setLessonComplete('1.1', true);
  st.recordQuiz({ setId: 'x', title: 'X', mode: 'study', correct: 8, total: 10, bySection: { '1.3': { correct: 1, total: 3 } } });
  st.recordQuiz({ setId: 'x', title: 'X', mode: 'exam', correct: 5, total: 10, bySection: {} });
  const p = st.get();
  assert.strictEqual(p.quizzes.x.attempts, 2);
  assert.strictEqual(p.quizzes.x.best.pct, 80);
  assert.strictEqual(p.quizzes.x.latest.pct, 50);
  assert.deepStrictEqual(st.weakSections(), ['1.3']);
  assert.ok(st.isLessonComplete('1.1'));
  st.reset();
  assert.deepStrictEqual(st.get().quizzes, {});
  mem.s[st.KEY] = '{broken json';
  assert.deepStrictEqual(st.get().lessons, {}, 'corrupt data falls back to empty');
});

test('TC-DATA-001 data files: valid questions, LO links, exam split totals 40', () => {
  const syl = read('syllabus.json');
  assert.strictEqual(syl.chapters.length, 6);
  const split = syl.chapters.map((c) => c.examQuestions);
  assert.deepStrictEqual(split, [8, 6, 4, 11, 9, 2]);
  assert.strictEqual(split.reduce((a, b) => a + b, 0), syl.exam.questions);
  const loCodes = new Set(syl.chapters.flatMap((c) => c.learningObjectives.map((l) => l.code)));
  assert.strictEqual(loCodes.size, syl.chapters.reduce((a, c) => a + c.learningObjectives.length, 0), 'LO codes unique');
  syl.chapters.forEach((c) => {
    assert.ok(['Available', 'Coming Soon'].includes(c.status));
    if (c.complete) assert.strictEqual(c.contentReview, 'Verified', 'a chapter is complete only after review');
    assert.strictEqual(c.complete, c.status === 'Available');
    if (c.number > 3 && c.status === 'Available' && !(syl.release && syl.release.type === 'AI-assisted' && syl.release.ownerApproval.name)) {
      const items = reviewItems(path.join(__dirname, '..')).items.filter((x) => x.unit === 'chapter-' + c.number);
      assert.deepStrictEqual(items.filter((x) => !isApproved(x.item)).map((x) => x.id), [], 'open only after coach approval');
    }
  });
  const sets = read('question-sets.json');
  sets.sets.forEach((s) => {
    const d = read(s.file);
    const rep = E.validateSet(d.questions);
    assert.deepStrictEqual(rep.invalid, []);
    d.questions.forEach((x) => {
      assert.ok(loCodes.has(x.learningObjective), x.id + ' links to a known LO');
      assert.ok(x.reviewStatus !== 'Verified' || x.syllabusPage, 'verified needs page');
      x.options.forEach((o) => assert.ok(x.optionExplanations[o.id], x.id + ' explains option ' + o.id));
    });
  });
  const c1 = read('chapter-01.json');
  assert.deepStrictEqual(c1.topics.map((t) => t.id), ['1.1', '1.2', '1.3', '1.4', '1.5']);
  // Printed pages of sections 1.1-1.5 in the official Syllabus v4.0.1 (checked against the PDF page footers)
  const OFFICIAL_PAGES = { '1.1': '15–16', '1.2': '16–17', '1.3': '17–18', '1.4': '18–21', '1.5': '21–23' };
  c1.topics.forEach((t) => {
    assert.strictEqual(t.syllabusPage, OFFICIAL_PAGES[t.id], t.id + ' page');
    assert.strictEqual(t.reviewStatus, 'Verified');
  });
  const c2 = read('chapter-02.json');
  assert.deepStrictEqual(c2.topics.map((t) => t.id), ['2.1', '2.2', '2.3']);
  assert.deepStrictEqual(c2.topics.map((t) => t.syllabusPage), ['25–28', '28–30', '31']);
  assert.ok(c2.topics.every((t) => t.reviewStatus === 'Verified'));
  const ch2Questions = read('questions/chapter-02-practice.json').questions;
  assert.strictEqual(ch2Questions.length, 40);
  assert.deepStrictEqual(new Set(ch2Questions.map((q) => q.learningObjective)), new Set(syl.chapters[1].learningObjectives.map((l) => l.code)));
  syl.chapters[1].learningObjectives.forEach((lo) => {
    assert.strictEqual(ch2Questions.filter((q) => q.learningObjective === lo.code).length, 4, lo.code + ' has four original questions');
  });
  assert.deepStrictEqual(c2.topics.map((t) => t.officialSampleRefs.length), [4, 4, 1]);
  c2.topics.forEach((t) => t.officialSampleRefs.forEach((r) => assert.match(r.url, /^https:\/\/istqb\.org\//)));
  const c3 = read('chapter-03.json');
  assert.deepStrictEqual(c3.topics.map((t) => t.id), ['3.1', '3.2']);
  assert.deepStrictEqual(c3.topics.map((t) => t.syllabusPage), ['33–34', '35–37']);
  assert.ok(c3.topics.every((t) => t.reviewStatus === 'Verified'));
  const ch3Questions = read('questions/chapter-03-practice.json').questions;
  assert.strictEqual(ch3Questions.length, 40);
  syl.chapters[2].learningObjectives.forEach((lo) => {
    const own = ch3Questions.filter((q) => q.learningObjective === lo.code);
    assert.strictEqual(own.length, 5, lo.code + ' has five original questions');
    assert.ok(own.every((q) => q.kLevel === lo.kLevel), lo.code + ' K-level');
  });
  ch3Questions.forEach((q) => {
    assert.strictEqual(q.correctAnswers.length, 1, q.id);
    q.options.forEach((o) => assert.match(q.optionExplanations[o.id], q.correctAnswers.includes(o.id) ? /^Correct/ : /^Wrong/, q.id));
  });
});

test('TC-DATA-002 data bundle (for double-click use) matches the JSON files', () => {
  const vm = require('node:vm');
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'docs', 'assets', 'js', 'data-bundle.js'), 'utf8'), sandbox);
  const bundle = sandbox.window.SWM_DATA;
  const files = [];
  (function walk(dir, prefix) {
    fs.readdirSync(dir).forEach((n) => {
      const full = path.join(dir, n), rel = prefix ? prefix + '/' + n : n;
      if (fs.statSync(full).isDirectory()) walk(full, rel); else if (n.endsWith('.json')) files.push(rel);
    });
  })(DATA, '');
  assert.deepStrictEqual(Object.keys(bundle).sort(), files.sort(), 'same files');
  files.forEach((f) => assert.deepStrictEqual(JSON.parse(JSON.stringify(bundle[f])), read(f), f + ' is up to date (run node tools/build-data-bundle.js)'));
});

test('TC-DATA-003 official sample exams: 4 cards, 160 questions, links only', () => {
  const se = read('sample-exams.json');
  assert.deepStrictEqual(se.exams.map((e) => e.name), ['Official Sample Exam A', 'Official Sample Exam B', 'Official Sample Exam C', 'Official Sample Exam D']);
  assert.strictEqual(se.exams.reduce((a, e) => a + e.questions, 0), 160);
  const allowed = ['id', 'name', 'questions', 'minutes', 'passScore', 'readinessTarget', 'status', 'officialUrl', 'officialAnswersUrl'];
  se.exams.forEach((e) => {
    assert.deepStrictEqual([e.questions, e.minutes, e.passScore, e.readinessTarget, e.status], [40, 60, 26, 34, 'Official link available']);
    assert.match(e.officialUrl, /^https:\/\/istqb\.org\//);
    assert.match(e.officialAnswersUrl, /^https:\/\/istqb\.org\//);
    assert.notStrictEqual(e.officialUrl, e.officialAnswersUrl);
    assert.deepStrictEqual(Object.keys(e).filter((k) => !allowed.includes(k)), [], 'no question or answer content stored');
  });
  assert.deepStrictEqual(se.exams.map((e) => [e.officialUrl.match(/download_id=(\d+)/)?.[1], e.officialAnswersUrl.match(/download_id=(\d+)/)?.[1]]),
    [['3352', '3357'], ['3359', '3365'], ['3369', '3372'], ['3376', '3380']], 'official ISTQB question and answer documents stay paired');
  const sets = read('question-sets.json');
  assert.ok(sets.sets.every((x) => !/sample/i.test(x.id)), 'official exams are not quiz sets');
});

test('TC-DATA-004 Chapter 01 question bank: 40 questions, 5/8/7/13/7, every LO covered', () => {
  const qs = read('questions/chapter-01-practice.json').questions;
  assert.strictEqual(qs.length, 40);
  const per = {};
  qs.forEach((q) => { const s = q.section.slice(0, 3); per[s] = (per[s] || 0) + 1; });
  assert.deepStrictEqual(per, { '1.1': 5, '1.2': 8, '1.3': 7, '1.4': 13, '1.5': 7 });
  const c1 = read('chapter-01.json');
  assert.deepStrictEqual(c1.topics.map((t) => t.officialSampleRefs.length), [3, 3, 4, 4, 4]);
  c1.topics.forEach((t) => t.officialSampleRefs.forEach((r) => {
    assert.match(r.url, /^https:\/\/istqb\.org\//);
    assert.match(r.answerUrl, /^https:\/\/istqb\.org\//);
    assert.notStrictEqual(r.url, r.answerUrl);
  }));
  const syl = read('syllabus.json');
  const ch1 = syl.chapters[0].learningObjectives;
  const k = Object.fromEntries(ch1.map((l) => [l.code, l.kLevel]));
  ch1.forEach((lo) => assert.ok(qs.some((q) => q.learningObjective === lo.code), lo.code + ' has a question'));
  qs.forEach((q) => {
    assert.strictEqual(q.kLevel, k[q.learningObjective], q.id + ' K-level matches its LO');
    q.correctAnswers.forEach((c) => assert.match(q.optionExplanations[c], /^Correct/, q.id + ' correct option explained as correct'));
    q.options.filter((o) => !q.correctAnswers.includes(o.id)).forEach((o) => assert.doesNotMatch(q.optionExplanations[o.id], /^Correct/, q.id + ' wrong option not called correct'));
    // A Verified question needs a printed page inside its section's page range (Chapter 1 = pp. 15-23)
    if (q.reviewStatus === 'Verified') {
      assert.ok(q.kLevelVerified, q.id + ' K-level verified');
      const pages = String(q.syllabusPage).split('–').map(Number);
      const RANGE = { '1.1': [15, 16], '1.2': [16, 17], '1.3': [17, 18], '1.4': [18, 21], '1.5': [21, 23] }[q.section.slice(0, 3)];
      pages.forEach((p) => assert.ok(p >= RANGE[0] && p <= RANGE[1], q.id + ' page ' + q.syllabusPage + ' inside ' + RANGE));
    }
  });
  const pos = {};
  qs.filter((q) => q.correctAnswers.length === 1).forEach((q) => { pos[q.correctAnswers[0]] = (pos[q.correctAnswers[0]] || 0) + 1; });
  Object.values(pos).forEach((n) => assert.ok(n >= 5, 'correct answers spread over A-D'));
  assert.strictEqual(Object.keys(pos).length, 4);
});

test('TC-LNK-003 links from the site to repository files point to files that exist', () => {
  const app = fs.readFileSync(path.join(__dirname, '..', 'docs', 'assets', 'js', 'app.js'), 'utf8');
  const repoRoot = path.join(__dirname, '..');
  const files = [...app.matchAll(/REPO_FILE \+ '([^']+)'/g)].map((m) => m[1]);
  const fromExamples = [...app.matchAll(/'(practical-qa-examples\/[^']+\.md)'/g)].map((m) => m[1]);
  const all = [...new Set(files.concat(fromExamples))];
  assert.ok(all.length >= 7, 'found repo links: ' + all.length);
  all.forEach((f) => assert.ok(fs.existsSync(path.join(repoRoot, f)), 'exists: ' + f));
  const syl = read('syllabus.json');
  syl.chapters.forEach((c) => assert.ok(fs.existsSync(path.join(repoRoot, c.repoFolder, 'README.md')), c.repoFolder));
  ['bug_report.md', 'content_correction.md', 'feature_request.md'].forEach((t) => assert.ok(fs.existsSync(path.join(repoRoot, '.github', 'ISSUE_TEMPLATE', t)), t));
});

test('TC-VER-001 learning objectives match the official Syllabus v4.0.1 word for word', () => {
  const fx = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'ctfl-v4.0.1-learning-objectives.json'), 'utf8')).learningObjectives;
  const syl = read('syllabus.json');
  const ours = syl.chapters.flatMap((c) => c.learningObjectives.map((l) => ({ chapter: c.number, code: l.code, kLevel: l.kLevel, text: l.text, page: l.syllabusPage })));
  assert.strictEqual(ours.length, 64);
  assert.deepStrictEqual(ours, fx.map((l) => ({ chapter: l.chapter, code: l.code, kLevel: l.kLevel, text: l.text, page: l.page })));
  const k = { K1: 0, K2: 0, K3: 0 };
  fx.forEach((l) => { k[l.kLevel] += 1; });
  assert.deepStrictEqual(k, { K1: 14, K2: 42, K3: 8 }, 'totals stated in the syllabus release notes (p. 74)');
  assert.strictEqual(syl.loListVerified, true);
  assert.strictEqual(syl.exam.distributionVerified, true);
  assert.match(syl.exam.distributionSource, /Tables v1\.21/);
});

/* ---------- Regression: answer saving in Exam Mode (reported 2026-12-13) ----------
   Report: answers looked selected, but Exam Mode results showed 0/35 unless
   "Mark for review" was clicked before "Next". These tests lock in that
   answers are saved on selection, kept on navigation, and counted on submit,
   with or without Mark for review. */

function realSet() {
  return E.filterForQuiz(read('questions/chapter-01-practice.json').questions);
}

test('TC-QZ-015 exam: select -> Next -> Previous keeps the answer', () => {
  const s = E.createSession([q('q1', ['a']), q('q2', ['b'])], { mode: 'exam' });
  E.selectOption(s, 'q1', 'c');
  assert.deepStrictEqual(s.answers.q1, ['c'], 'saved immediately on selection');
  E.goTo(s, 1);
  E.goTo(s, 0);
  assert.deepStrictEqual(s.answers.q1, ['c']);
  assert.strictEqual(E.answeredCount(s), 1);
});

test('TC-QZ-016 exam: answers without Mark for review are all counted', () => {
  const s = E.createSession([q('q1', ['a']), q('q2', ['b']), q('q3', ['c'])], { mode: 'exam' });
  ['a', 'b', 'd'].forEach((opt, i) => { E.selectOption(s, 'q' + (i + 1), opt); E.goTo(s, i + 1); });
  assert.deepStrictEqual(s.marked, {}, 'nothing was marked');
  const res = E.finish(s);
  assert.strictEqual(res.correct, 2);
  assert.strictEqual(res.total, 3);
  assert.deepStrictEqual(res.items.map((it) => it.selected), [['a'], ['b'], ['d']]);
});

test('TC-QZ-017 exam: answer and review mark both stay after navigation', () => {
  const s = E.createSession([q('q1', ['a']), q('q2', ['b'])], { mode: 'exam' });
  E.selectOption(s, 'q1', 'b');
  E.toggleMark(s, 'q1');
  E.goTo(s, 1); E.goTo(s, 0);
  assert.deepStrictEqual(s.answers.q1, ['b']);
  assert.strictEqual(s.marked.q1, true);
});

test('TC-QZ-018 exam: mark then unmark never changes the answer', () => {
  const s = E.createSession([q('q1', ['a'])], { mode: 'exam' });
  E.selectOption(s, 'q1', 'd');
  E.toggleMark(s, 'q1');
  assert.deepStrictEqual(s.answers.q1, ['d']);
  E.toggleMark(s, 'q1');
  assert.strictEqual(s.marked.q1, undefined);
  assert.deepStrictEqual(s.answers.q1, ['d']);
  // marking an unanswered question does not create an answer either
  const s2 = E.createSession([q('q1', ['a'])], { mode: 'exam' });
  E.toggleMark(s2, 'q1');
  assert.strictEqual(E.answeredCount(s2), 0);
});

test('TC-QZ-019 exam: all real questions answered with Next only -> full score', () => {
  const qs = realSet();
  assert.ok(qs.length > 0);
  const s = E.createSession(qs, { mode: 'exam' });
  qs.forEach((x, i) => {
    x.correctAnswers.forEach((c) => E.selectOption(s, x.id, c)); // pick the right answers
    E.goTo(s, i + 1);
  });
  assert.strictEqual(E.answeredCount(s), qs.length);
  const res = E.finish(s);
  assert.strictEqual(res.total, qs.length);
  assert.strictEqual(res.correct, qs.length, 'every answer counted, none lost');
});

const allSets = () => read('question-sets.json').sets.map((s) => ({ chapter: s.chapter, public: E.filterForQuiz(E.validateSet(read(s.file).questions).valid, {}) }));

test('TC-BANK-001 every public question is unique', () => {
  const qs = allSets().flatMap((s) => s.public);
  const text = (x) => x.question.toLowerCase().replace(/\W+/g, ' ').trim();
  assert.strictEqual(new Set(qs.map((x) => x.id)).size, qs.length, 'duplicate id');
  assert.strictEqual(new Set(qs.map(text)).size, qs.length, 'duplicate question text');
});

test('TC-BANK-002 the question quality check finds no errors', () => {
  const Q = require('../tools/check-questions.js');
  assert.deepStrictEqual(Q.checkBank(...Q.readBank()).errors, []);
});

test('TC-BANK-003 question numbers in the README match the question bank', () => {
  const readme = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');
  const sets = allSets();
  const total = sets.reduce((n, s) => n + s.public.length, 0);
  assert.ok(readme.includes(total + ' original interactive questions'), 'total should be ' + total);
  sets.filter((s) => s.public.length).forEach((s) => { // draft chapters have no public questions
    const row = readme.split('\n').find((l) => l.startsWith('| 0' + s.chapter + ' '));
    assert.ok(row && row.includes(s.public.length + ' practice questions'), 'chapter ' + s.chapter);
  });
});
