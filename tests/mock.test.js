// The three original mock exams: official structure, new questions, no repeats.
const test = require('node:test');
const assert = require('node:assert');
const E = require('../docs/assets/js/quiz-engine.js');
const syllabus = require('../docs/data/syllabus.json');
const manifest = require('../docs/data/question-sets.json');
const load = (s) => require('../docs/data/' + s.file).questions;
const practice = manifest.sets.flatMap(load);
const exams = manifest.mockExams.map((m) => ({ id: m.id, questions: load(m) }));
// Questions per chapter and K-level: ISTQB Exam Structures & Rules Tables, CTFL v4.0
const RULES = { 1: { K1: 2, K2: 6 }, 2: { K1: 2, K2: 4 }, 3: { K1: 2, K2: 2 }, 4: { K2: 6, K3: 5 }, 5: { K1: 1, K2: 5, K3: 3 }, 6: { K1: 1, K2: 1 } };
const words = (q) => new Set((q.question + ' ' + q.options.map((o) => o.text).join(' ')).toLowerCase().match(/[a-z]{4,}/g));

test('TC-MOCK-001 three exams with 40 questions and the official structure', () => {
  assert.strictEqual(exams.length, 3);
  exams.forEach(({ id, questions }) => {
    assert.strictEqual(E.validateSet(questions).invalid.length, 0, id);
    assert.strictEqual(questions.length, 40, id);
    syllabus.chapters.forEach((c) => assert.strictEqual(questions.filter((q) => q.chapter === c.number).length, c.examQuestions, id + ' chapter ' + c.number));
    Object.entries(RULES).forEach(([ch, levels]) => ['K1', 'K2', 'K3'].forEach((k) => assert.strictEqual(questions.filter((q) => q.chapter === Number(ch) && q.kLevel === k).length, levels[k] || 0, id + ' chapter ' + ch + ' ' + k)));
    assert.strictEqual(new Set(questions.map((q) => q.learningObjective)).size, 40, id + ': a learning objective is used twice');
  });
});

test('TC-MOCK-002 no question is used twice, in the mock exams or in the practice', () => {
  const all = practice.concat(...exams.map((e) => e.questions));
  assert.strictEqual(new Set(all.map((q) => q.id)).size, all.length);
  exams.flatMap((e) => e.questions).forEach((m) => all.forEach((q) => {
    if (q.id === m.id) return;
    const a = words(m), b = words(q), both = [...a].filter((w) => b.has(w)).length;
    assert.ok(both / (a.size + b.size - both) < 0.6, m.id + ' is too close to ' + q.id);
  }));
});

test('TC-MOCK-003 each exam has different question types and a spread of answers', () => {
  exams.forEach(({ id, questions }) => {
    assert.ok(questions.filter((q) => q.correctAnswers.length === 2 && q.options.length === 5).length >= 2, id + ' two answers');
    assert.ok(questions.some((q) => q.figure && q.figure.type === 'states'), id + ' diagram');
    assert.ok(questions.filter((q) => q.figure && q.figure.type === 'table').length >= 4, id + ' tables');
    assert.ok(questions.filter((q) => q.kLevel === 'K3').every((q) => q.steps), id + ' step-by-step help');
    const single = questions.filter((q) => q.correctAnswers.length === 1);
    ['a', 'b', 'c', 'd'].forEach((l) => { const n = single.filter((q) => q.correctAnswers[0] === l).length; assert.ok(n >= 6 && n <= 13, id + ' answer ' + l + ': ' + n); });
  });
});

test('TC-MOCK-004 practice questions cover all 64 learning objectives', () => {
  const codes = syllabus.chapters.flatMap((c) => c.learningObjectives.map((l) => l.code));
  assert.strictEqual(codes.length, 64);
  codes.forEach((c) => assert.ok(practice.filter((q) => q.learningObjective === c).length >= 2, c));
});

test('TC-MOCK-016 each mock exam follows the official groups of learning objectives', () => {
  const { groups } = require('./fixtures/ctfl-exam-groups.json');
  const codes = groups.flatMap((g) => g[1]);
  assert.deepStrictEqual(codes.map((c) => 'FL-' + c).sort(), syllabus.chapters.flatMap((c) => c.learningObjectives.map((l) => l.code)).sort(), 'every learning objective is in one group');
  assert.strictEqual(groups.reduce((n, g) => n + g[0], 0), 40);
  exams.forEach(({ id, questions }) => groups.forEach(([count, los]) => {
    const found = questions.map((q) => q.learningObjective.slice(3)).filter((c) => los.includes(c));
    assert.strictEqual(found.length, count, id + ': group ' + los.join(', ') + ' has ' + found.join(', '));
  }));
  // Three exams can use only three of the four objectives in this group, all others are used
  const used = new Set(exams.flatMap((e) => e.questions.map((q) => q.learningObjective.slice(3))));
  assert.deepStrictEqual(codes.filter((c) => !used.has(c)), ['5.1.2']);
});
