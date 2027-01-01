// Mixed mock exam: every exam must follow the official structure.
const test = require('node:test');
const assert = require('node:assert');
const E = require('../docs/assets/js/quiz-engine.js');
const all = [1, 2, 3, 4, 5, 6].flatMap((n) => require('../docs/data/questions/chapter-0' + n + '-practice.json').questions);
const syllabus = require('../docs/data/syllabus.json');
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const count = (qs, f) => qs.filter(f).length;

test('TC-MOCK-001 500 mock exams follow the official structure', () => {
  for (let s = 1; s <= 500; s++) {
    const exam = E.buildMock(all, seeded(s));
    assert.strictEqual(exam.length, 40);
    assert.strictEqual(new Set(exam.map((q) => q.learningObjective)).size, 40, 'a learning objective is used twice');
    syllabus.chapters.forEach((c) => assert.strictEqual(count(exam, (q) => q.chapter === c.number), c.examQuestions, 'chapter ' + c.number));
    assert.deepStrictEqual(['K1', 'K2', 'K3'].map((k) => count(exam, (q) => q.kLevel === k)), [8, 24, 8]);
  }
});

test('TC-MOCK-002 the exam is not built when questions are missing', () => {
  assert.throws(() => E.buildMock(all.filter((q) => q.chapter !== 6)), /chapter 6/);
});
