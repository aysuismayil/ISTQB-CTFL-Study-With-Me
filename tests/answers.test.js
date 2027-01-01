// Solves every K3 question of Chapters 04 and 05 again, without reading the answer key.
// Each solver works from the numbers in the question, the table or the diagram, and checks every option.
const test = require('node:test');
const assert = require('node:assert');
const bank = (n) => require('../docs/data/questions/chapter-0' + n + '-practice.json').questions;
const all = Object.fromEntries([4, 5].flatMap(bank).map((q) => [q.id, q]));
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
  'CH04-Q006': (q) => number(q.figure.states.length * uniq(q.figure.transitions.map((t) => t[1])).length - q.figure.transitions.length)(q),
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
const JUDGMENT = ['CH04-Q038', 'CH04-Q039', 'CH05-Q011', 'CH05-Q039', 'CH05-Q040'];

test('TC-CALC-001 every K3 question is solved again or is on the list for the coach', () => {
  const k3 = Object.values(all).filter((q) => q.kLevel === 'K3').map((q) => q.id);
  assert.deepStrictEqual([...Object.keys(SOLVERS), ...JUDGMENT].sort(), k3.sort());
});

Object.entries(SOLVERS).forEach(([id, solve]) => {
  test('TC-CALC-001 ' + id + ' has exactly the answer that the data gives', () => {
    assert.deepStrictEqual(solve(all[id]), all[id].correctAnswers);
  });
});

test('TC-CALC-002 K2 and K1 questions with numbers', () => {
  const risks = all['CH05-Q022'].figure.rows.map((r) => [r[0], nums(r[1])[0] / 100 * nums(r[2])[0]]).sort((a, b) => b[1] - a[1]);
  assert.strictEqual(all['CH05-Q022'].options.find((o) => o.id === all['CH05-Q022'].correctAnswers[0]).text, 'Risk ' + risks[0][0]);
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
