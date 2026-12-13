const test = require('node:test');
const assert = require('node:assert/strict');
const merge = require('../docs/assets/js/merge');
const { makeStore } = require('../docs/assets/js/storage');

function quiz(store, correct) {
  store.recordQuiz({ setId: 'chapter', title: 'Practice', mode: 'study', correct, total: 10 });
}
test('merging devices keeps completions, best score, newest position and distinct attempts', () => {
  const a = makeStore(null), b = makeStore(null);
  a.setLessonComplete('1.1', true);
  quiz(a, 9);
  quiz(b, 4);
  const left = a.get(), right = b.get();
  left.position = { date: '2026-01-01', path: '#/chapter/1/1.1' };
  right.position = { date: '2026-01-02', path: '#/chapter/1/1.2' };
  right.quizzes.chapter.latest.date = '2030-01-01';
  const result = merge(left, right);
  assert.equal(result.quizzes.chapter.best.pct, 90);
  assert.equal(result.quizzes.chapter.latest.pct, 40);
  assert.equal(result.quizzes.chapter.attempts, 2);
  assert.ok(result.lessons['1.1']);
  assert.deepEqual(result.position, right.position);
  assert.deepEqual(merge(result, right), result);
});
test('legacy attempts migrate once and reset beats an old snapshot', () => {
  const a = makeStore(null);
  quiz(a, 6);
  const legacy = a.get();
  delete legacy.quizzes.chapter.counts;
  const copy = merge(legacy, legacy);
  assert.equal(copy.quizzes.chapter.attempts, 1);
  assert.deepEqual(merge(copy, legacy), copy);
  assert.deepEqual(merge(copy, { ...makeStore(null).get(), resetAt: '2099' }).quizzes, {});
});
