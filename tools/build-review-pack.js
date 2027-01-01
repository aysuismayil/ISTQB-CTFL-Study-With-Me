// Builds the coach review pack from the question files:  node tools/build-review-pack.js
// Output: qa-docs/coach-review/  (one Markdown file per chapter and one CSV file for a spreadsheet)
const fs = require('fs');
const path = require('path');
const { checkBank, readBank } = require('./check-questions.js');
const { calculationText } = require('../docs/assets/js/figures.js');

const OUT = path.join(__dirname, '..', 'qa-docs', 'coach-review');
const [syllabus, sets] = readBank();
const flags = {};
checkBank(syllabus, sets).flags.forEach((f) => { if (!f.text.startsWith('Human review')) (flags[f.id] = flags[f.id] || []).push(f.text); });
const objectives = Object.fromEntries(syllabus.chapters.flatMap((c) => c.learningObjectives).map((l) => [l.code, l]));
const csv = (t) => '"' + String(t).replace(/"/g, '""') + '"';
const rows = [['Question ID', 'Priority', 'Chapter', 'Learning objective', 'K-level', 'Syllabus section', 'Syllabus page', 'Why review', 'Question', 'Options', 'Correct answer', 'Explanation', 'Coach decision (OK / Change / Remove)', 'Coach comment']];
const isDraft = (q) => q.reviewStatus === 'Draft';
const table = (rows) => rows.map((r, i) => '| ' + r.map((c) => c.replace(/\|/g, '\\|')).join(' | ') + ' |' + (i ? '' : '\n|' + '---|'.repeat(r.length))).join('\n');
const figureRows = (f) => (f.type === 'table' ? [f.columns].concat(f.rows) : [['From', 'Event', 'To']].concat(f.transitions));
const figureTitle = (f) => f.caption + (f.type === 'states' ? '. Start: ' + f.start : '');
const priority = (q) => (q.humanReview ? 'A' : flags[q.id] ? 'B' : 'C');
const reason = (q) => [isDraft(q) ? 'New draft, not published' : q.humanReview ? 'New or changed wording' : ''].concat(flags[q.id] || []).filter(Boolean).join('; ') || 'Normal check';
const summary = [];

fs.mkdirSync(OUT, { recursive: true });
sets.forEach((set) => {
  const questions = set.questions.filter((q) => q.reviewStatus === 'Verified' || isDraft(q))
    .sort((a, b) => priority(a).localeCompare(priority(b)) || a.id.localeCompare(b.id));
  const n = questions[0].chapter, count = (p) => questions.filter((q) => priority(q) === p).length;
  const file = 'chapter-0' + n + '.md';
  summary.push('| [Chapter 0' + n + '](' + file + ')' + (questions.every(isDraft) ? ' (draft, not published)' : '') + ' | ' + count('A') + ' | ' + count('B') + ' | ' + count('C') + ' | ' + questions.length + ' |');
  const parts = questions.map((q) => {
    rows.push([q.id, priority(q), n, q.learningObjective, q.kLevel, q.section, q.syllabusPage, reason(q),
      q.question + (q.figure ? '\n\n' + figureTitle(q.figure) + '\n' + figureRows(q.figure).map((r) => r.join(' | ')).join('\n') : ''),
      q.options.map((o) => o.id.toUpperCase() + ') ' + o.text).join('\n'), q.correctAnswers.join(', ').toUpperCase(),
      q.explanation + (q.steps ? '\n' + q.steps.map((s, i) => i + 1 + '. ' + s).join('\n') : '') + (q.calculation ? '\n' + calculationText(q.calculation) : '') + '\n' + q.options.map((o) => o.id.toUpperCase() + ') ' + q.optionExplanations[o.id]).join('\n'), '', '']);
    const cell = (t) => t.replace(/\|/g, '\\|');
    return '### ' + q.id + ' · priority ' + priority(q) + '\n\n' +
      '**' + q.learningObjective + ' (' + q.kLevel + ')** ' + objectives[q.learningObjective].text + '  \n' +
      '**Syllabus v' + q.syllabusVersion + ':** section ' + q.section + ', page ' + q.syllabusPage + '  \n' +
      '**Why review:** ' + reason(q) + '\n\n**Question:** ' + q.question.replace(/\n/g, '  \n') + (q.figure ? '\n\n*' + figureTitle(q.figure) + '*\n\n' + table(figureRows(q.figure)) : '') + '\n\n| | Option | Explanation |\n|---|---|---|\n' +
      q.options.map((o) => '| ' + (q.correctAnswers.includes(o.id) ? '✅ ' : '') + o.id.toUpperCase() + ' | ' + cell(o.text) + ' | ' + cell(q.optionExplanations[o.id]) + ' |').join('\n') +
      '\n\n**Main explanation:** ' + q.explanation + (q.steps ? '\n\n**Step by step:**\n\n' + q.steps.map((s, i) => i + 1 + '. ' + s).join('\n') : '') + (q.calculation ? '\n\n' + calculationText(q.calculation) : '') + '\n\n**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:\n';
  });
  fs.writeFileSync(path.join(OUT, file), '# Coach review: Chapter 0' + n + '\n\nMade by `node tools/build-review-pack.js`. Not independently validated yet.\n\n' + parts.join('\n---\n\n'));
});
fs.writeFileSync(path.join(OUT, 'coach-review.csv'), '\ufeff' + rows.map((r) => r.map(csv).join(',')).join('\r\n') + '\r\n');
fs.writeFileSync(path.join(OUT, 'README.md'), '# Coach review pack\n\n**Status: waiting for an independent review.** Drafts are not on the public site. The questions were compared with the syllabus, but no independent reviewer has approved them yet.\n\n' +
  '| Chapter | A: new or changed | B: flagged by the checker | C: other | All |\n|---|---|---|---|---|\n' + summary.join('\n') +
  '\n\n## How to review\n\n1. Start with priority A, then B, then C.\n2. Read the question and choose an answer before you look at the ✅.\n3. Compare it with the syllabus section and page.\n4. Check that no wrong option could also be right.\n5. Write OK, Change or Remove in [coach-review.csv](coach-review.csv). It opens in Excel and Google Sheets.\n\n' +
  '## After the review\n\n- OK for a draft: set `reviewStatus` to `Verified` too.\n- OK: delete `humanReview` from the question and add the reviewer and date to `reviewNotes`.\n- Change or Remove: fix it, or set `reviewStatus` to `Draft`.\n- When a whole chapter is OK, set `coachReview` to `Confirmed` in `docs/data/syllabus.json`.\n');
console.log(summary.join('\n'));
