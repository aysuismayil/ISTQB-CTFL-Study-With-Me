// Tests for the question quality check: a broken question must be caught.
const test = require('node:test');
const assert = require('node:assert');
const { checkQuestion, checkBank, calculate } = require('../tools/check-questions.js');

const LO = { 'FL-1.1.2': { chapter: 1, section: '1.1.2', kLevel: 'K2' }, 'FL-4.2.1': { chapter: 4, section: '4.2.1', kLevel: 'K3' } };
const good = (change) => Object.assign({
  id: 'T1', chapter: 1, section: '1.1.2', learningObjective: 'FL-1.1.2', kLevel: 'K2',
  question: 'A developer finds the line that caused a failure and corrects it. What is this activity?',
  options: [{ id: 'a', text: 'Test design' }, { id: 'b', text: 'Debugging' }, { id: 'c', text: 'Test control' }],
  correctAnswers: ['b'], explanation: 'Finding and fixing the cause is debugging.',
  optionExplanations: { a: 'Wrong. It creates test cases.', b: 'Correct. The cause is found and fixed.', c: 'Wrong. It corrects the test process.' },
  syllabusVersion: '4.0.1', syllabusPage: '16', sourceType: 'Original', reviewStatus: 'Verified'
}, change);
const errors = (change) => checkQuestion(good(change), LO).errors.join(' | ');
const flags = (change) => checkQuestion(good(change), LO).flags.join(' | ');

test('TC-QUAL-001 a good question has no errors and no flags', () => {
  assert.deepStrictEqual(checkQuestion(good(), LO), { errors: [], flags: [] });
});

test('TC-QUAL-002 wrong learning objective data is an error', () => {
  assert.match(errors({ kLevel: 'K1' }), /K-level/);
  assert.match(errors({ learningObjective: 'FL-9.9.9' }), /not in the syllabus/);
  assert.match(errors({ section: '1.2.1' }), /Section/);
});

test('TC-QUAL-003 an explanation that does not match the answer is an error', () => {
  assert.match(errors({ correctAnswers: ['a'] }), /does not match the answer/);
  assert.match(errors({ optionExplanations: { a: 'Wrong. x', b: 'Correct. Debugging' } }), /repeats the option.*no explanation/);
});

test('TC-QUAL-004 the number of answers must be in the question', () => {
  assert.match(errors({ question: 'Which TWO activities does this show in the project?' }), /how many answers/);
});

test('TC-QUAL-005 clues are flagged', () => {
  const options = [{ id: 'a', text: 'Only testers' }, { id: 'b', text: 'Debugging the code to find the cause of the failure' }, { id: 'c', text: 'It is always testing' }];
  assert.match(flags({ options }), /much longer.*always/);
});

test('TC-QUAL-006 calculations are checked', () => {
  const k3 = (result) => ({
    chapter: 4, section: '4.2.1', learningObjective: 'FL-4.2.1', kLevel: 'K3', calculation: { expression: '(4 + 4 * 6 + 14) / 6', result },
    options: [{ id: 'a', text: '6 hours' }, { id: 'b', text: '7 hours' }, { id: 'c', text: '8 hours' }]
  });
  assert.strictEqual(errors(k3(7)), '');
  assert.match(errors(k3(8)), /= 7, not 8/);
  assert.match(flags(Object.assign(k3(7), { calculation: undefined })), /by hand/);
  assert.throws(() => calculate('process.exit()'));
});

test('TC-QUAL-007 an available chapter needs a question for every learning objective', () => {
  const syllabus = { chapters: [{ number: 1, status: 'Available', learningObjectives: [{ code: 'FL-1.1.2', section: '1.1.2', kLevel: 'K2' }, { code: 'FL-1.1.1', section: '1.1.1', kLevel: 'K1' }] }] };
  assert.deepStrictEqual(checkBank(syllabus, [{ questions: [good()] }]).errors.map((e) => e.id), ['FL-1.1.1']);
});

test('TC-QUAL-008 every example in the Chapter 04-06 plan is calculated correctly', () => {
  const plan = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'qa-docs', 'chapters-04-06-plan.md'), 'utf8');
  const rows = [...plan.matchAll(/\| `([^`]+)` \| (\d+) \|/g)];
  assert.strictEqual(rows.length, 11);
  rows.forEach((r) => assert.ok(Math.abs(calculate(r[1]) - Number(r[2])) < 0.005, r[1] + ' is not ' + r[2]));
});

test('TC-QUAL-009 question numbers in the plan add up', () => {
  const plan = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'qa-docs', 'chapters-04-06-plan.md'), 'utf8');
  const sum = (chapter) => [...plan.matchAll(new RegExp('\\| FL-' + chapter + '\\.[^|]*\\| K\\d \\| (\\d+) \\|', 'g'))].reduce((n, r) => n + Number(r[1]), 0);
  assert.deepStrictEqual([sum(4), sum(5), sum(6)], [40, 40, 10]);
});
