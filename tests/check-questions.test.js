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
    chapter: 4, section: '4.2.1', learningObjective: 'FL-4.2.1', kLevel: 'K3', calculation: { expression: '(4 + 4 * 6 + 14) / 6', result }, steps: ['Add the values.', 'Divide by 6.'],
    options: [{ id: 'a', text: '6 hours' }, { id: 'b', text: '7 hours' }, { id: 'c', text: '8 hours' }]
  });
  assert.strictEqual(errors(k3(7)), '');
  assert.match(errors(k3(8)), /= 7, not 8/);
  assert.match(flags(Object.assign(k3(7), { calculation: undefined })), /by hand/);
  assert.match(errors(Object.assign(k3(7), { steps: undefined })), /step-by-step/);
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

const F = require('../docs/assets/js/figures.js');
const states = (change) => Object.assign({ type: 'states', caption: 'Order', start: 'New', states: [{ name: 'New', col: 0, row: 0 }, { name: 'Paid', col: 1, row: 0 }], transitions: [['New', 'pay', 'Paid']] }, change);

test('TC-FIG-001 a broken table or diagram is an error', () => {
  assert.deepStrictEqual(F.validate(states()), []);
  assert.match(errors({ figure: states({ transitions: [['New', 'pay', 'Payed']] }) }), /"Payed" does not exist/);
  assert.match(errors({ figure: states({ start: 'Old' }) }), /start state/);
  assert.match(errors({ figure: states({ transitions: [['New', 'pay', 'Paid'], ['New', 'pay', 'New']] }) }), /goes to two states/);
  assert.match(errors({ figure: { type: 'table', caption: 'Rules', columns: ['', 'R1', 'R2'], rows: [['Member', 'T']] } }), /row 1 has 2 cells, not 3/);
  assert.match(errors({ figure: { type: 'table', columns: ['', 'R1'], rows: [['Member', 'T']] } }), /caption/);
});

test('TC-FIG-002 a calculation is shown in simple signs', () => {
  assert.strictEqual(F.calculationText({ expression: '3 / 4 * 100', result: 75 }), 'Calculation: 3 ÷ 4 × 100 = 75');
});

/* The answers of the K3 drafts are worked out again from the question data, not copied from the key. */
test('TC-FIG-003 draft K3 answers match the tables and diagrams', () => {
  const qs = Object.fromEntries(require('../docs/data/questions/chapter-04-practice.json').questions.map((q) => [q.id, q]));
  const answer = (id) => qs[id].options.find((o) => o.id === qs[id].correctAnswers[0]).text;
  const used = qs['CH04-Q001'].figure.rows.map((r) => Number(r[1]));
  assert.strictEqual(answer('CH04-Q001'), [0, 1, 99, 100].filter((v) => used.includes(v)).length / 4 * 100 + '%');

  const items = [...new Set([17, 18, 65, 66].flatMap((v) => [v - 1, v, v + 1]))];
  assert.deepStrictEqual(answer('CH04-Q002').match(/\d+/g).map(Number), items.filter((v) => ![17, 18, 65, 66].includes(v)).sort((a, b) => a - b));

  const [member, order, delivery, discount] = qs['CH04-Q003'].figure.rows;
  const rule = member.findIndex((c, i) => i && c === 'F' && order[i] === 'T');
  assert.deepStrictEqual([delivery[rule], discount[rule], answer('CH04-Q003')], ['X', '', 'Free delivery, but no discount']);

  const rules = qs['CH04-Q004'].figure.rows, possible = rules[3].slice(1).filter((c) => c !== 'N/A').length;
  assert.strictEqual(rules[0].slice(1).filter((c, i) => c === 'F' && rules[1][i + 1] === 'T').length, 8 - possible);
  assert.strictEqual(answer('CH04-Q004'), 3 / possible * 100 + '%');

  const f = qs['CH04-Q005'].figure;
  const paths = (state) => { const out = f.transitions.filter((t) => t[0] === state); return out.length ? out.flatMap((t) => paths(t[2]).map((p) => [t.join()].concat(p))) : [[]]; };
  const all = paths('New');
  const covers = (list) => new Set(list.flat()).size === f.transitions.length;
  const combos = (n, from = 0) => (n ? all.slice(from).flatMap((p, i) => combos(n - 1, from + i + 1).map((c) => [p].concat(c))) : [[]]);
  assert.strictEqual(answer('CH04-Q005'), String([1, 2, 3, 4].find((n) => combos(n).some(covers))));

  const g = qs['CH04-Q006'].figure, events = new Set(g.transitions.map((t) => t[1])).size;
  assert.strictEqual(answer('CH04-Q006'), String(g.states.length * events - g.transitions.length));
});

test('TC-FIG-004 draft chapters have no public questions and stay Coming Soon', () => {
  const syllabus = require('../docs/data/syllabus.json');
  [4, 5, 6].forEach((n) => {
    assert.ok(require('../docs/data/questions/chapter-0' + n + '-practice.json').questions.every((q) => q.reviewStatus === 'Draft' && q.humanReview), 'chapter ' + n);
    assert.strictEqual(syllabus.chapters[n - 1].status, 'Coming Soon');
  });
});
