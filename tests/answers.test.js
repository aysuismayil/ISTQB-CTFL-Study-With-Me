// Solves every K3 question of Chapters 04 and 05 and of the mock exams again, without reading the answer key.
// Each solver works from the numbers in the question, the table or the diagram, and checks every option.
const test = require('node:test');
const assert = require('node:assert');
const bank = (n) => require('../docs/data/questions/chapter-0' + n + '-practice.json').questions;
const all = Object.fromEntries([4, 5].flatMap(bank).map((q) => [q.id, q]));
const mock = {}; // 'M1 4.2.1' = the question for this learning objective in Mock Exam 1
[1, 2, 3].forEach((n) => require('../docs/data/questions/mock-exam-' + n + '.json').questions.forEach((q) => { mock['M' + n + ' ' + q.learningObjective.slice(3)] = q; }));
const nums = (t) => (t.match(/\d[\d,]*(\.\d+)?/g) || []).map((x) => Number(x.replace(/,/g, '')));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const uniq = (a) => [...new Set(a)];
const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
const row = (q, name) => q.figure.rows.find((r) => r[0] === name).slice(1);
const pick = (q, fits) => q.options.filter((o) => fits(o.text, o)).map((o) => o.id);
const number = (value) => (q) => pick(q, (t) => nums(t)[0] === value);
const list = (t) => t.split(', ');
const perms = (a) => (a.length ? a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])) : [[]]);
const product = (lists) => lists.reduce((acc, l) => acc.flatMap((a) => l.map((x) => [...a, x])), [[]]);

/* Smallest number of tests from "tests" that covers everything. Tries all sets of 1, 2, 3 ... tests. */
function smallest(tests, goal) {
  for (let n = 1; ; n++) {
    const go = (from, left, covered) => left === 0 ? goal.every((g) => covered.has(g)) : tests.slice(from).some((t, i) => go(from + i + 1, left - 1, new Set([...covered, ...t])));
    if (go(0, n, new Set())) return n;
  }
}
/* Limits of partitions -> coverage items for 2-value and 3-value BVA */
const bva2 = (limits) => uniq(limits.flatMap(([a, b]) => [a, b])).filter((v) => isFinite(v));
const bva3 = (limits) => uniq(bva2(limits).flatMap((v) => [v - 1, v, v + 1]));
const walk = (f, events) => { let s = f.start; const used = [], states = [s]; events.forEach((e) => { const t = f.transitions.find((x) => x[0] === s && x[1] === e); assert.ok(t, s + ' + ' + e); used.push(t.join()); s = t[2]; states.push(s); }); return { used: uniq(used), states: uniq(states) }; };
const three = (a, m, b) => [(a + 4 * m + b) / 6, (b - a) / 6];
/* Decision table: which columns fit these values? "–" fits both. */
const fitting = (q, values) => q.figure.columns.slice(1).filter((c, i) => Object.entries(values).every(([name, v]) => ['–', v ? 'T' : 'F'].includes(row(q, name)[i])));
const actions = (q, rule) => { const i = q.figure.columns.indexOf(rule) - 1; return q.figure.rows.filter((r) => r[i + 1] === 'X').map((r) => r[0]); };

const weight = (w) => (w <= 0 ? 0 : w <= 5 ? 1 : w <= 15 ? 2 : w <= 30 ? 3 : 4);
const age = (a) => (a < 0 ? 'low' : a <= 12 ? 'child' : a <= 17 ? 'youth' : a <= 64 ? 'adult' : a <= 120 ? 'senior' : 'high');

const SOLVERS = {
  'CH04-Q001': (q) => { const items = bva2([[-Infinity, 0], [1, 99], [100, Infinity]]), used = q.figure.rows.map((r) => Number(r[1])); return number(items.filter((v) => used.includes(v)).length / items.length * 100)(q); },
  'CH04-Q002': (q) => { const left = bva3([[-Infinity, 17], [18, 65], [66, Infinity]]).filter((v) => ![17, 18, 65, 66].includes(v)); return pick(q, (t) => same(nums(t), left)); },
  'CH04-Q003': (q) => { const r = fitting(q, { Member: false, 'Order of $50 or more': 80 >= 50 }); assert.strictEqual(r.length, 1); const a = actions(q, r[0]); return pick(q, (t) => (/free delivery/i.test(t) && !/no free delivery/i.test(t)) === a.includes('Free delivery') && (/discount/i.test(t) && !/no discount/i.test(t)) === a.includes('5% discount')); },
  'CH04-Q004': (q) => { const possible = row(q, 'Checkout is open').filter((c) => c !== 'N/A').length; row(q, 'Has an account').forEach((a, i) => assert.strictEqual(a === 'F' && row(q, 'Is logged in')[i] === 'T', row(q, 'Checkout is open')[i] === 'N/A')); return number(3 / possible * 100)(q); },
  'CH04-Q005': (q) => { const f = q.figure, go = (s) => { const out = f.transitions.filter((t) => t[0] === s); return out.length ? out.flatMap((t) => go(t[2]).map((p) => [t.join(), ...p])) : [[]]; }; return number(smallest(go(f.start), f.transitions.map((t) => t.join())))(q); },
  'CH05-Q011': (q) => { const sd = q.figure.rows.map((r) => [r[0], three(...r.slice(1).map(Number))[1]]).sort((a, b) => b[1] - a[1]); assert.ok(sd[0][1] > sd[1][1]); return pick(q, (t) => t === sd[0][0]); },
  'CH04-Q006': (q) => { /* every event in every state, also in Ended: count the cells without an arrow */
    const f = q.figure, events = uniq(f.transitions.map((t) => t[1])); assert.match(q.question, /in every state, also in the final state Ended/);
    return number(product([f.states.map((x) => x.name), events]).filter(([s, e]) => !f.transitions.some((t) => t[0] === s && t[1] === e)).length)(q); },
  'CH04-Q009': (q) => { const done = uniq([3, 5, 12, 40].map(weight)); const fits = pick(q, (t) => !done.includes(weight(nums(t)[0]))); assert.strictEqual(uniq([...done, ...fits.map((id) => weight(nums(q.options.find((o) => o.id === id).text)[0]))]).length, 5); return fits; },
  'CH04-Q010': (q) => { const fields = q.figure.rows.map((r) => r[1].split(', ').map((v) => r[0] + ':' + v)); return number(smallest(product(fields), fields.flat()))(q); },
  'CH04-Q011': (q) => number(uniq([5, 9, 15, 17, 30, 64].map(age)).length / uniq(range(-5, 130).map(age)).length * 100)(q),
  'CH04-Q012': (q) => { const parts = (len, digit) => [len < 8 ? 'short' : len <= 20 ? 'ok' : 'long', digit ? 'digit' : 'none']; const done = q.figure.rows.flatMap((r) => parts(Number(r[1]), r[2] === 'Yes')); const goal = ['short', 'ok', 'long', 'digit', 'none']; return pick(q, (t) => goal.every((g) => [...done, ...parts(nums(t)[0], !/without/.test(t))].includes(g))); },
  'CH04-Q013': (q) => { const items = bva3([[-Infinity, 9], [10, 50], [51, Infinity]]); return number([9, 10, 11, 50].filter((v) => items.includes(v)).length / items.length * 100)(q); },
  'CH04-Q014': (q) => pick(q, (t) => (nums(t)[0] < 18) !== (nums(t)[0] === 17)),
  'CH04-Q015': (q) => { const items = bva2([[0, 50], [51, 80], [81, 200]]); return pick(q, (t) => items.every((v) => nums(t).includes(v))); },
  'CH04-Q016': (q) => { const r = fitting(q, { 'Book is lost': true, 'Book is late': true, 'Person is a member': true }); assert.strictEqual(r.length, 1); assert.deepStrictEqual(actions(q, r[0]), ['Pay the full price']); return pick(q, (t) => /full price/.test(t) && !/fee/.test(t)); },
  'CH04-Q017': (q) => pick(q, (t) => uniq(fitting(q, { 'Premium customer': /^Premium/.test(t), 'Cart over $100': nums(t)[0] > 100 }).map((r) => actions(q, r).join())).length > 1),
  'CH04-Q018': (q) => number(product([[0, 1], [0, 1], [0, 1], [0, 1]]).length - 6 - 4)(q),
  'CH04-Q019': (q) => number(walk(q.figure, ['valid PIN', 'log out', 'wrong PIN']).used.length / q.figure.transitions.length * 100)(q),
  'CH04-Q020': (q) => pick(q, (t) => walk(q.figure, list(t)).states.length === q.figure.states.length),
  'CH04-Q021': (q) => pick(q, (t) => { let s = 'Stopped', bad = 0; list(t).forEach((e) => { const next = row(q, s)[q.figure.columns.indexOf(e) - 1]; if (next) s = next; else bad++; }); return bad === 1; }),
  'CH04-Q040': (q) => pick(q, (t) => { const [order] = nums(t), pays = Number(t.match(/pays \$(\d+)/)[1]); const valid = /expired/.test(t) ? 0 : 1; return pays === (order >= 50 && valid ? order - 10 : order); }),
  'CH05-Q008': (q) => { const r = three(3, 6, 15); return pick(q, (t) => nums(t)[0] === r[0] && nums(t)[1] === r[1]); },
  'CH05-Q009': (q) => number(350 * 2 / 5)(q),
  'CH05-Q010': (q) => { const s = q.figure.rows.slice(0, 3).map((r) => Number(r[1])); while (s.length < 5) s.push(s.slice(-3).reduce((a, b) => a + b) / 3); return number(s[4])(q); },
  'CH05-Q012': (q) => number(q.figure.rows.reduce((n, r) => n + three(...r.slice(1).map(Number))[0], 0))(q),
  /* All orders that respect the dependencies; the best one runs priority 1 as early as possible, then priority 2, and so on. */
  'CH05-Q013': (q) => { const p = Object.fromEntries(q.figure.rows.map((r) => [r[0], Number(r[1])])); const ok = perms(Object.keys(p)).filter((o) => q.figure.rows.every((r) => !r[2] || o.indexOf(r[2]) < o.indexOf(r[0]))); const key = (o) => Object.keys(p).sort((a, b) => p[a] - p[b]).map((t) => o.indexOf(t)).join(''); const best = ok.sort((a, b) => key(a).localeCompare(key(b)))[0]; return pick(q, (t) => t === best.join(', ')); },
  'CH05-Q014': (q) => { const left = Object.fromEntries(q.figure.rows.map((r) => [r[0], list(r[1])])), seen = new Set(), order = []; while (Object.keys(left).length) { const gain = (t) => left[t].filter((r) => !seen.has(r)).length; const s = Object.keys(left).sort((a, b) => gain(b) - gain(a)); assert.ok(s.length === 1 || gain(s[0]) > gain(s[1]), 'a tie would allow two answers'); left[s[0]].forEach((r) => seen.add(r)); order.push(s[0]); delete left[s[0]]; } return pick(q, (t) => t === order.join(', ')); },
  'CH05-Q015': (q) => { const r = q.figure.rows.map((x) => [x[0], x[1] * x[2]]); assert.strictEqual(uniq(r.map((x) => x[1])).length, r.length); return pick(q, (t) => t === r.sort((a, b) => b[1] - a[1]).map((x) => x[0]).join(', ')); },
  'CH05-Q016': (q) => { const level = { High: 0, Medium: 1, Low: 2 }; const ok = perms(q.figure.rows).filter((o) => o.findIndex((r) => /Monday morning only/.test(r[2])) === 0).sort((a, b) => a.map((r) => level[r[1]]).join('').localeCompare(b.map((r) => level[r[1]]).join(''))); return pick(q, (t) => t === ok[0].map((r) => r[0]).join(', ')); },
};
/* These need judgment. A coach has to check them. */
const JUDGMENT = ['CH04-Q038', 'CH04-Q039', 'CH05-Q039', 'CH05-Q040'];

/* Order of tests: every order that respects the dependencies; the best one runs the most important test as early as possible. */
const dependencyOrder = SOLVERS['CH05-Q013'];
const gainOrder = (left) => { const seen = new Set(), order = []; left = { ...left }; while (Object.keys(left).length) { const gain = (t) => left[t].filter((r) => !seen.has(r)).length; const s = Object.keys(left).sort((a, b) => gain(b) - gain(a)); assert.ok(s.length === 1 || gain(s[0]) > gain(s[1]), 'a tie would allow two answers'); left[s[0]].forEach((r) => seen.add(r)); order.push(s[0]); delete left[s[0]]; } return order; };
const parking = (m) => [30, 120, 600, Infinity].findIndex((max) => m <= max);
const minutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

const MOCK_SOLVERS = {
  'M1 4.2.1': (q) => { const full = q.options.filter((o) => uniq(nums(o.text).map(parking)).length === 4); const min = Math.min(...full.map((o) => nums(o.text).length)); return full.filter((o) => nums(o.text).length === min).map((o) => o.id); },
  'M1 4.2.2': (q) => { const left = bva2([[-Infinity, 0], [1, 25], [26, Infinity]]).filter((v) => ![1, 25].includes(v)); return pick(q, (t) => same(nums(t), left)); },
  'M1 4.2.3': (q) => pick(q, (t) => fitting(q, { 'Has a receipt': !/^No receipt/.test(t), 'Within 30 days': nums(t)[0] <= 30 }).length === 0),
  /* Shortest sequence of events that uses every transition */
  'M1 4.2.4': (q) => { const tr = q.figure.transitions; let level = [[q.figure.start, []]]; for (let n = 0; ; n++) { if (level.some(([, used]) => used.length === tr.length)) return number(n)(q); level = level.flatMap(([s, used]) => tr.map((t, i) => [t, i]).filter(([t]) => t[0] === s).map(([t, i]) => [t[2], uniq([...used, i])])); } },
  'M1 5.1.4': (q) => number(three(...q.figure.rows[1].slice(1).map(Number))[0] - three(...q.figure.rows[0].slice(1).map(Number))[0])(q),
  'M1 5.1.5': (q) => { const o = q.figure.rows.slice().sort((a, b) => b[1] - a[1]).map((r) => r[0]); return pick(q, (t) => t === o.join(', ')); },
  'M2 4.2.1': (q) => { const fields = q.figure.rows.map((r) => list(r[1]).map((v) => r[0] + ':' + v)); const done = ['Size:S', 'Color:Black', 'Gift wrap:Yes', 'Size:M', 'Color:White', 'Gift wrap:No']; return number(smallest(product(fields), fields.flat().filter((p) => !done.includes(p))))(q); },
  'M2 4.2.2': (q) => { const items = bva3([[-Infinity, 1], [2, 8], [9, Infinity]]); return number([1, 2, 3, 7, 8, 9].filter((v) => items.includes(v)).length / items.length * 100)(q); },
  'M2 4.2.3': (q) => { const used = [[17, true, false], [30, true, true], [45, true, false]].map(([a, i, g]) => { const r = fitting(q, { 'Age 18 or more': a >= 18, 'Has an income': i, 'Has a guarantor': g }); assert.strictEqual(r.length, 1); return r[0]; }); return number(uniq(used).length / 4 * 100)(q); },
  'M2 4.2.4': (q) => { /* all tests that end when they are back in the start state */
    const f = q.figure, go = (s, path) => f.transitions.filter((t) => t[0] === s).flatMap((t) => (t[2] === f.start ? [[...path, t.join()]] : path.includes(t.join()) ? [] : go(t[2], [...path, t.join()])));
    return number(smallest(go(f.start, []), f.transitions.map((t) => t.join())))(q); },
  'M2 5.1.4': (q) => { const share = uniq(q.figure.rows.map((r) => r[2] / r[1])); assert.strictEqual(share.length, 1); return number(Math.round(520 / (1 - share[0]) * share[0]))(q); },
  'M2 5.1.5': (q) => { const o = gainOrder(Object.fromEntries(q.figure.rows.map((r) => [r[0], r.slice(1).map((x, i) => x && 'B' + (i + 1)).filter(Boolean)]))); return pick(q, (t) => t === o[2]); },
  'M3 4.2.1': (q) => { const parts = (t) => [/^\d+$/.test(t) ? 'only digits' : 'not only digits', t.length < 10 ? 'fewer' : t.length > 10 ? 'more' : 'exactly 10']; const done = ['5551234567', '55512'].flatMap(parts); return pick(q, (t) => parts(t).some((p) => !done.includes(p))); },
  'M3 4.2.2': (q) => pick(q, (t) => { const n = nums(t)[0]; return (n >= 10 && n <= 100) !== (n >= 10 && n < 100); }),
  'M3 4.2.3': (q) => { const rules = uniq(product([[true, false], [true, false], [true, false]]).map(([blocked, a, b]) => (blocked ? 'blocked' : a + '/' + b))); return number(rules.length)(q); },
  'M3 4.2.4': (q) => { /* the machine counts wrong PINs: 1 and 2 are "wrong", 3 is "third wrong" */
    const possible = (ev) => { let n = 0; return ev.every((e) => { if (e === 'insert') n = 0; if (/wrong/.test(e)) { n++; return (e === 'third wrong') === (n === 3); } return true; }); };
    const f = q.figure, first = ['insert', 'wrong', 'correct', 'eject']; assert.ok(possible(first));
    return pick(q, (t) => possible(list(t)) && uniq([...walk(f, first).used, ...walk(f, list(t)).used]).length === f.transitions.length); },
  'M3 4.5.3': (q) => pick(q, (t) => { const [from, to, at] = t.match(/\d+:\d\d/g); const length = minutes(to) - minutes(from); const right = /reminder on/.test(t) && length >= 15 ? minutes(to) - 10 : null; return right === (at ? minutes(at) : null); }),
  'M3 5.1.4': (q) => { const perPoint = uniq(q.figure.rows.map((r) => r[2] / r[1])); assert.strictEqual(perPoint.length, 1); return number(perPoint[0] * 30)(q); },
  'M3 5.1.5': (q) => dependencyOrder(q),
};
const MOCK_JUDGMENT = ['M1 4.5.3', 'M1 5.5.1', 'M2 4.5.3', 'M2 5.5.1', 'M3 5.5.1'];

test('TC-CALC-001 every K3 question is solved again or is on the list for the coach', () => {
  const k3 = Object.values(all).filter((q) => q.kLevel === 'K3').map((q) => q.id);
  assert.deepStrictEqual([...Object.keys(SOLVERS), ...JUDGMENT].sort(), k3.sort());
});

Object.entries(SOLVERS).forEach(([id, solve]) => {
  test('TC-CALC-001 ' + id + ' has exactly the answer that the data gives', () => {
    assert.deepStrictEqual(solve(all[id]), all[id].correctAnswers);
  });
});

test('TC-CALC-004 every K3 question of the mock exams is solved again or is on the list for the coach', () => {
  const k3 = Object.keys(mock).filter((k) => mock[k].kLevel === 'K3');
  assert.deepStrictEqual([...Object.keys(MOCK_SOLVERS), ...MOCK_JUDGMENT].sort(), k3.sort());
});

Object.entries(MOCK_SOLVERS).forEach(([key, solve]) => {
  test('TC-CALC-004 ' + key + ' has exactly the answer that the data gives', () => {
    assert.deepStrictEqual(solve(mock[key]), mock[key].correctAnswers);
  });
});

test('TC-CALC-002 K2 and K1 questions with numbers', () => {
  const matrix = all['CH05-Q022'], level = row(matrix, 'Low')[matrix.figure.columns.indexOf('High impact') - 1];
  assert.deepStrictEqual(pick(matrix, (t) => t === level), matrix.correctAnswers);
  // Mock Exam 3, statement coverage: run the code with 40 and 90 and count the lines
  const run = (points) => (points < 50 ? [1, 2, 3] : points < 80 ? [1, 2, 4, 5] : [1, 2, 4, 6]);
  const code = mock['M3 4.3.1'];
  assert.deepStrictEqual(number(Math.round(uniq([40, 90].flatMap(run)).length / code.figure.rows.length * 100))(code), code.correctAnswers);
  // CH04-Q024: two independent "if" statements, each test takes one branch of each
  assert.deepStrictEqual(number(smallest(product([['m1', 'm0'], ['c1', 'c0']]), ['m1', 'm0', 'c1', 'c0']))(all['CH04-Q024']), all['CH04-Q024'].correctAnswers);
  // CH04-Q022: run the code with 12 and count the lines
  const lines = [1, 2, 3]; if (12 > 10) lines.push(4); lines.push(5);
  assert.strictEqual(lines.length, all['CH04-Q022'].figure.rows.length);
});

test('TC-CALC-003 numbers in the lessons are right', () => {
  const lessons = [4, 5].flatMap((n) => require('../docs/data/chapter-0' + n + '.json').topics);
  const text = JSON.stringify(lessons);
  const sums = [...text.matchAll(/((?:\(?[\d.]+ ?[+−×÷] ?)+[\d.+−×÷() ]*[\d)]) = (\d+(?:\.\d+)?)(?![\d.]* ?[+−×÷])/g)];
  assert.ok(sums.length >= 2);
  sums.forEach((m) => { const v = Function('return ' + m[1].replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))(); assert.ok(Math.abs(v - Number(m[2])) < 0.005, m[0]); });
  assert.deepStrictEqual(three(4, 7, 16), [8, 2]);
  assert.deepStrictEqual([bva2([[-Infinity, 0], [1, 99], [100, Infinity]]).length, bva3([[-Infinity, 0], [1, 99], [100, Infinity]]).length], [4, 8]);
  assert.deepStrictEqual([0.2 * 50000, 0.6 * 500], [10000, 300]);
});

test('TC-CALC-005 the lesson table for additional coverage is right', () => {
  const lesson = require('../docs/data/chapter-05.json').topics[0].explanation.find((e) => e.heading.startsWith('5.1.5'));
  const text = lesson.paragraphs.join(' ');
  const tests = Object.fromEntries([...text.matchAll(/(T\d) covers ((?:R\d(?:, | and )?)+)/g)].map((m) => [m[1], m[2].match(/R\d/g)]));
  assert.deepStrictEqual(Object.keys(tests), ['T1', 'T2', 'T3']);
  let open = uniq(Object.values(tests).flat()).sort(), left = Object.keys(tests);
  lesson.figure.rows.forEach(([, openCell, gains, next]) => {
    assert.strictEqual(openCell, open.join(', ') || 'None');
    const gain = (t) => tests[t].filter((r) => open.includes(r)).length;
    assert.strictEqual(gains, left.map((t) => t + ': ' + gain(t)).join(', '));
    const best = Math.max(...left.map(gain));
    assert.deepStrictEqual(left.filter((t) => gain(t) === best), [next], 'only one test can be the next one');
    open = open.filter((r) => !tests[next].includes(r)); left = left.filter((t) => t !== next);
  });
  assert.strictEqual(left.length, 0);
});

test('TC-CNT-011 lessons have the complete official lists', () => {
  const lesson = require('../docs/data/chapter-02.json').topics[1].explanation;
  const first = (start) => lesson.find((e) => e.heading.startsWith(start)).figure.rows.map((r) => r[0]);
  assert.deepStrictEqual(first('2.2.1'), ['User acceptance testing (UAT)', 'Operational acceptance testing', 'Contractual acceptance testing', 'Regulatory acceptance testing', 'Alpha testing', 'Beta testing']);
  assert.deepStrictEqual(first('2.2.2'), ['Performance efficiency', 'Compatibility', 'Usability (also known as interaction capability)', 'Reliability', 'Security', 'Maintainability', 'Portability (also known as flexibility)', 'Safety']);
});
