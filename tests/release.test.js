// The release tool must never publish content without the decision of a coach.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { fingerprint, isApproved, reviewItems } = require('../tools/review-items.js');
const { parseCsv, readDecisions, plan } = require('../tools/release.js');

const item = (unit, n, extra) => ({ id: unit + '/' + n, unit, item: Object.assign({ text: 'Question ' + n, review: { ai: '2027-01-01', coach: null } }, extra) });
const units = ['chapter-1', 'chapter-2', 'chapter-3', 'chapter-4', 'chapter-5', 'chapter-6', 'mock-1'];
const items = units.flatMap((u) => [item(u, 1), item(u, 2)]);
const ok = () => Object.fromEntries(items.map((x) => [x.id, { decision: 'OK', code: fingerprint(x.item) }]));

test('TC-RLS-001 everything OK: six chapters and the mock exam are ready', () => {
  const p = plan(items, ok());
  assert.deepStrictEqual([p.chapters, p.mocks], [[1, 2, 3, 4, 5, 6], ['mock-1']]);
});

test('TC-RLS-002 one open, rejected or missing decision stops the chapter and all mock exams', () => {
  ['', 'CHANGE', 'REMOVE', 'MAYBE'].forEach((decision) => {
    const d = ok(); d['chapter-5/2'].decision = decision;
    const p = plan(items, d);
    assert.deepStrictEqual([p.chapters, p.mocks], [[1, 2, 3, 4, 6], []], decision);
  });
  const d = ok(); delete d['mock-1/1'];
  assert.deepStrictEqual(plan(items, d).mocks, []);
  assert.deepStrictEqual(plan(items, {}).chapters, []);
});

test('TC-RLS-003 an approval does not count when the content was changed later', () => {
  const d = ok(); d['chapter-4/1'].code = fingerprint({ text: 'Old question' });
  const p = plan(items, d);
  assert.ok(!p.chapters.includes(4));
  assert.match(p.units['chapter-4'].open[0].why, /changed after the review/);
  assert.strictEqual(fingerprint({ a: 1, review: { coach: null }, reviewStatus: 'Draft' }), fingerprint({ a: 1, reviewStatus: 'Verified' }), 'the status is not part of the content');
});

test('TC-RLS-004 the review file from Excel or Google Sheets is read correctly', () => {
  const head = '"ID","Question","Coach decision (OK / Change / Remove)","Coach comment","Content code (do not change)"\r\n';
  const d = readDecisions('\ufeff' + head + 'CH01-Q001,"Line 1\nsays ""yes"", right?",ok ,,abc\r\nCH01-Q002,x,Change,"better, please",def\r\n');
  assert.deepStrictEqual(d, { 'CH01-Q001': { decision: 'OK', code: 'abc' }, 'CH01-Q002': { decision: 'CHANGE', code: 'def' } });
  assert.deepStrictEqual(readDecisions(head.replace(/,/g, ';') + 'A;x;OK;;abc\n'), { A: { decision: 'OK', code: 'abc' } });
  assert.throws(() => readDecisions(head + 'A,x,OK,,1\nA,x,OK,,1\n'), /twice/);
  assert.throws(() => readDecisions('"ID","Question"\nA,x\n'), /Column is missing/);
  assert.throws(() => plan(items, { 'CH99-Q001': { decision: 'OK', code: '' } }), /Unknown IDs/);
  assert.strictEqual(parseCsv('a,b\n').length, 1);
});

test('TC-RLS-006 an approval belongs to one text: after a change it is not valid anymore', () => {
  const q = { question: 'Old text', review: { coach: null } };
  q.review.coach = { name: 'Coach', date: '2027-01-05', code: fingerprint(q) };
  assert.ok(isApproved(q));
  q.question = 'New text';
  assert.ok(!isApproved(q));
  assert.ok(!isApproved({ question: 'x', review: { coach: { name: '', date: '', code: '' } } }));
});

/* A copy of the project, so that the real files never change. */
function copy() {
  const root = path.join(__dirname, '..'), to = fs.mkdtempSync(path.join(os.tmpdir(), 'release-'));
  ['docs', 'tools', 'qa-docs'].forEach((d) => fs.cpSync(path.join(root, d), path.join(to, d), { recursive: true }));
  fs.copyFileSync(path.join(root, 'README.md'), path.join(to, 'README.md'));
  return to;
}
const run = (to, tool, env, ...args) => spawnSync('node', [path.join(to, 'tools', tool), ...args], { encoding: 'utf8', env: Object.assign({}, process.env, { RELEASE_REHEARSAL: '' }, env) });
const edit = (to, file, change) => { const f = path.join(to, 'docs', 'data', file), d = JSON.parse(fs.readFileSync(f, 'utf8')); change(d); fs.writeFileSync(f, JSON.stringify(d, null, 2) + '\n'); };

test('TC-RLS-007 the release check blocks content without a coach approval', (t) => {
  const to = copy();
  t.after(() => fs.rmSync(to, { recursive: true, force: true }));
  edit(to, 'syllabus.json', (d) => { delete d.release; Object.assign(d.chapters[3], { status: 'Available', complete: true, contentReview: 'Verified' }); });
  edit(to, 'question-sets.json', (d) => { d.mockExams[0].status = 'Available'; });
  edit(to, 'chapter-04.json', (d) => d.topics.forEach((x) => { x.review.coach = null; }));
  const r = run(to, 'check-release.js');
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /BLOCKER {2}Chapter 04 is open, but a coach has not approved/);
  assert.match(r.stdout, /BLOCKER {2}Mock Exam 1/);
});

test('TC-RLS-008 a rehearsal works on a copy, and its approvals can never be published', (t) => {
  const to = copy();
  t.after(() => fs.rmSync(to, { recursive: true, force: true }));
  assert.strictEqual(run(to, 'release.js', {}, '--rehearsal', to).status, 2, 'the project itself is refused');
  const home = path.join(__dirname, '..');
  const r = spawnSync('node', [path.join(home, 'tools', 'release.js'), '--rehearsal', to], { encoding: 'utf8' });
  assert.strictEqual(r.status, 0, r.stderr);
  assert.strictEqual(run(to, 'check-release.js', { RELEASE_REHEARSAL: '1' }).status, 0);
  if (fs.existsSync(path.join(home, '.git'))) assert.match(run(to, 'check-release.js').stdout, /BLOCKER {2}The data has approvals from a rehearsal/);
});

test('TC-RLS-009 the AI-assisted release never adds a coach approval', (t) => {
  const to = copy(), home = path.join(__dirname, '..');
  t.after(() => fs.rmSync(to, { recursive: true, force: true }));
  const before = reviewItems(to).items.filter((x) => isApproved(x.item)).length;
  assert.strictEqual(run(to, 'release.js', {}, '--ai-assisted').status, 2, 'the name of the owner is needed');
  const dry = run(to, 'release.js', {}, '--ai-assisted', '--owner', 'Owner');
  assert.match(dry.stdout, /Nothing was changed/);
  assert.strictEqual(spawnSync('node', [path.join(home, 'tools', 'release.js'), '--rehearsal', to, '--ai-assisted'], { encoding: 'utf8' }).status, 0);
  const after = reviewItems(to);
  assert.strictEqual(after.items.filter((x) => isApproved(x.item)).length, before);
  assert.ok(after.syllabus.chapters.every((c) => c.status === 'Available'));
  assert.ok(after.syllabus.chapters.every((c) => c.coachReview === 'Confirmed' ? after.items.filter((x) => x.unit === 'chapter-' + c.number).every((x) => isApproved(x.item)) : c.coachReview === 'Pending'));
  assert.ok(after.manifest.mockExams.every((m) => m.status === 'Available'));
  assert.strictEqual(run(to, 'check-release.js', { RELEASE_REHEARSAL: '1' }).status, 0);
  assert.match(run(to, 'check-release.js').stdout, /BLOCKER {2}The AI-assisted release has no valid approval of the owner/);
  // A false "coach confirmed" is blocked
  edit(to, 'syllabus.json', (d) => { d.chapters[4].coachReview = 'Confirmed'; });
  edit(to, 'chapter-05.json', (d) => { d.topics[0].review.coach = null; });
  assert.match(run(to, 'check-release.js', { RELEASE_REHEARSAL: '1' }).stdout, /BLOCKER {2}Chapter 05 says that a coach confirmed it/);
});
