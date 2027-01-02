// Prepares a release from the decisions of an independent coach.
//   node tools/release.js --review coach-review.csv --reviewer "Name"            shows what would happen
//   node tools/release.js --review coach-review.csv --reviewer "Name" --write    changes the data files
// Nothing is published by this tool. Publishing happens when a pull request is merged into main.
//
// Without a coach, the owner can release everything as AI-assisted material. The site then says that no independent reviewer approved it:
//   node tools/release.js --ai-assisted --owner "Name"            shows what would happen
//   node tools/release.js --ai-assisted --owner "Name" --write    changes the data files
//
// A test copy can be released without a coach:  node tools/release.js --rehearsal /path/to/a/copy [--ai-assisted]
// This never works in the project folder itself.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { fingerprint, isApproved, reviewItems } = require('./review-items.js');

function parseCsv(text) {
  const rows = [[]];
  let cell = '', quoted = false;
  text = text.replace(/^\ufeff/, '');
  const sep = text.split('\n')[0].split(';').length > text.split('\n')[0].split(',').length ? ';' : ',';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === sep) { rows[rows.length - 1].push(cell); cell = ''; } else if (c === '\n') { rows[rows.length - 1].push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); } else cell += c;
  }
  rows[rows.length - 1].push(cell);
  return rows.filter((r) => r.length > 1);
}

function readDecisions(text) {
  const [head, ...rows] = parseCsv(text);
  const col = (name) => { const i = head.findIndex((h) => h.trim().startsWith(name)); if (i < 0) throw new Error('Column is missing: ' + name); return i; };
  const id = col('ID'), dec = col('Coach decision'), code = col('Content code');
  const out = {};
  rows.forEach((r) => {
    if (out[r[id]]) throw new Error('The ID is there twice: ' + r[id]);
    out[r[id]] = { decision: (r[dec] || '').trim().toUpperCase(), code: (r[code] || '').trim() };
  });
  return out;
}

/* Decides what can be published. Does not change files. */
function plan(items, decisions) {
  const state = (x) => {
    if (isApproved(x.item)) return 'ok';
    const d = decisions[x.id];
    if (!d || !d.decision) return 'no decision';
    if (d.decision !== 'OK') return 'decision: ' + d.decision;
    return d.code === fingerprint(x.item) ? 'ok' : 'changed after the review';
  };
  const known = new Set(items.map((x) => x.id));
  const unknown = Object.keys(decisions).filter((id) => !known.has(id));
  if (unknown.length) throw new Error('Unknown IDs in the review file: ' + unknown.slice(0, 5).join(', '));
  const units = {};
  items.forEach((x) => { const s = state(x); (units[x.unit] = units[x.unit] || { ok: [], open: [] })[s === 'ok' ? 'ok' : 'open'].push({ x, why: s }); });
  const ready = (u) => units[u].open.length === 0;
  const chapters = [1, 2, 3, 4, 5, 6].filter((n) => ready('chapter-' + n));
  /* A mock exam covers all chapters, so it needs all six chapters. */
  const mocks = Object.keys(units).filter((u) => u.startsWith('mock-') && ready(u) && chapters.length === 6);
  return { units, chapters, mocks };
}

function apply(root, data, result, coach) {
  Object.values(result.units).forEach((u) => u.ok.forEach(({ x }) => { if (!isApproved(x.item)) { x.item.review.coach = Object.assign({}, coach, { code: fingerprint(x.item) }); delete x.item.humanReview; } }));
  const publish = (unit) => data.items.filter((x) => x.unit === unit).forEach((x) => { x.item.reviewStatus = 'Verified'; });
  result.chapters.forEach((n) => {
    const ch = data.syllabus.chapters[n - 1];
    publish('chapter-' + n);
    Object.assign(ch, { status: 'Available', contentReview: 'Verified', coachReview: 'Confirmed', complete: true });
    ch.learningObjectives.forEach((l) => { l.coverage.studyNotes = 'done'; l.coverage.practicalExample = 'done'; });
  });
  result.mocks.forEach((id) => { publish(id); data.manifest.mockExams.find((m) => m.id === id).status = 'Available'; });
  saveAll(root, data);
}

function saveAll(root, data) {
  const save = (f, d) => fs.writeFileSync(path.join(root, 'docs', 'data', f), JSON.stringify(d, null, 2) + '\n');
  Object.entries(data.files).forEach(([f, d]) => save(f, d));
  save('syllabus.json', data.syllabus);
  save('question-sets.json', data.manifest);
  [['build-data-bundle.js'], ['check-questions.js', '--report'], ['build-coverage-md.js'], ['build-review-pack.js'], ['build-readme-status.js']]
    .forEach(([tool, ...args]) => execFileSync('node', [path.join(root, 'tools', tool), ...args], { stdio: 'pipe' }));
}

/* Opens everything, but never adds a coach approval. */
function applyAiAssisted(root, data, owner) {
  const open = data.items.filter((x) => !(x.item.review && x.item.review.ai));
  if (open.length) throw new Error('Not checked against the syllabus yet: ' + open.map((x) => x.id).join(', '));
  data.items.forEach((x) => {
    x.item.reviewStatus = 'Verified'; // the site explains it as "checked against the syllabus with AI support"
    if (x.item.humanReview && x.item.humanReview.startsWith('Draft')) x.item.humanReview = 'Published as AI-assisted material. No independent coach has approved it yet.';
  });
  data.syllabus.release = { type: 'AI-assisted', ownerApproval: owner };
  data.syllabus.chapters.forEach((ch) => {
    Object.assign(ch, { status: 'Available', contentReview: 'Verified', complete: true });
    if (ch.coachReview !== 'Confirmed') ch.coachReview = 'Pending';
    ch.learningObjectives.forEach((l) => { l.coverage.studyNotes = 'done'; l.coverage.practicalExample = 'done'; });
  });
  data.manifest.mockExams.forEach((m) => { m.status = 'Available'; });
  saveAll(root, data);
}

module.exports = { parseCsv, readDecisions, plan };

if (require.main === module) {
  const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1]; };
  const home = path.join(__dirname, '..'), copy = arg('--rehearsal'), ai = process.argv.includes('--ai-assisted');
  let root = home, decisions, coach;
  if (copy) {
    root = path.resolve(copy);
    if (fs.realpathSync(root) === fs.realpathSync(home) || fs.existsSync(path.join(root, '.git'))) { console.error('A rehearsal needs a copy of the project without the .git folder.'); process.exit(2); }
    coach = { name: 'REHEARSAL - not a real review', date: '2000-01-01' };
    decisions = Object.fromEntries((ai ? [] : reviewItems(root).items).map((x) => [x.id, { decision: 'OK', code: fingerprint(x.item) }]));
  } else if (ai) {
    if (!(arg('--owner') || '').trim()) { console.error('Use: node tools/release.js --ai-assisted --owner "Name" [--write]'); process.exit(2); }
    coach = { name: arg('--owner').trim(), role: 'Project owner, not an independent content reviewer', date: new Date().toLocaleDateString('en-CA') };
    decisions = {};
  } else {
    if (!arg('--review') || !(arg('--reviewer') || '').trim()) { console.error('Use: node tools/release.js --review coach-review.csv --reviewer "Name" [--write]'); process.exit(2); }
    coach = { name: arg('--reviewer').trim(), date: new Date().toISOString().slice(0, 10) };
    decisions = readDecisions(fs.readFileSync(arg('--review'), 'utf8'));
  }
  const data = reviewItems(root), result = plan(data.items, decisions);
  if (ai) {
    console.log('AI-assisted release: 6 chapters and ' + data.manifest.mockExams.length + ' mock exams. Approved by an independent coach: ' + data.items.filter((x) => isApproved(x.item)).length + ' of ' + data.items.length + ' items. The site says this.');
    if (copy || process.argv.includes('--write')) { applyAiAssisted(root, data, coach); console.log('\nFiles are ready. Run the tests, then open a pull request.'); } else console.log('\nNothing was changed. Add --write to prepare the release.');
    process.exit(0);
  }
  Object.entries(result.units).forEach(([unit, u]) => {
    const go = result.chapters.includes(Number(unit.split('-')[1])) && unit.startsWith('chapter') || result.mocks.includes(unit);
    console.log((go ? 'READY    ' : 'NOT YET  ') + unit + ': ' + u.ok.length + ' of ' + (u.ok.length + u.open.length) + ' approved' + (u.open.length ? '. Open: ' + u.open.slice(0, 4).map((o) => o.x.id + ' (' + o.why + ')').join(', ') + (u.open.length > 4 ? ' and ' + (u.open.length - 4) + ' more' : '') : go ? '' : '. Waits for all six chapters'));
  });
  if (copy || process.argv.includes('--write')) { apply(root, data, result, coach); console.log('\nFiles are ready. Run the tests, then open a pull request.'); } else console.log('\nNothing was changed. Add --write to prepare the release.');
}
