// Builds the coach review pack:  node tools/build-review-pack.js
// Output: qa-docs/coach-review/  (Markdown files to read, and one CSV file for the decisions)
const fs = require('fs');
const path = require('path');
const { checkBank, readBank } = require('./check-questions.js');
const { fingerprint, reviewItems } = require('./review-items.js');
const { calculationText } = require('../docs/assets/js/figures.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'qa-docs', 'coach-review');
const { items, syllabus, manifest } = reviewItems(ROOT);
const flags = {};
checkBank(...readBank()).flags.forEach((f) => { if (!f.text.startsWith('Human review')) (flags[f.id] = flags[f.id] || []).push(f.text); });
const objectives = Object.fromEntries(syllabus.chapters.flatMap((c) => c.learningObjectives).map((l) => [l.code, l]));

const csv = (t) => '"' + String(t).replace(/"/g, '""') + '"';
const cell = (t) => String(t).replace(/\|/g, '\\|').replace(/\n/g, '<br>');
const table = (rows) => rows.map((r, i) => '| ' + r.map(cell).join(' | ') + ' |' + (i ? '' : '\n|' + '---|'.repeat(r.length))).join('\n');
const figureRows = (f) => (f.type === 'table' ? [f.columns].concat(f.rows) : [['From', 'Event', 'To']].concat(f.transitions));
const figureTitle = (f) => f.caption + (f.type === 'states' ? '. Start: ' + f.start : '');
const figure = (f) => (f ? '\n\n*' + figureTitle(f) + '*\n\n' + table(figureRows(f)) : '');
const numbered = (list) => list.map((s, i) => i + 1 + '. ' + s).join('\n');
const decision = '\n\n**Coach:** ☐ OK ☐ Change ☐ Remove · Comment:\n';
const coach = (x) => x.review && x.review.coach;
const priority = ({ id, item }) => (coach(item) ? 'Done' : item.reviewStatus === 'Draft' || item.humanReview ? 'A' : flags[id] ? 'B' : 'C');
const reason = ({ id, item }) => [coach(item) ? 'Approved by ' + coach(item).name + ', ' + coach(item).date : item.reviewStatus === 'Draft' ? 'New draft, not published' : item.humanReview ? 'New or changed wording' : ''].concat(flags[id] || []).filter(Boolean).join('; ') || 'Normal check';

const rows = [['ID', 'Priority', 'Part', 'Learning objective', 'K-level', 'Syllabus section', 'Syllabus page', 'Why review', 'Question', 'Options', 'Correct answer', 'Explanation', 'Coach decision (OK / Change / Remove)', 'Coach comment', 'Content code (do not change)']];

function questionMd(x) {
  const q = x.item;
  const options = (f) => q.options.map((o) => o.id.toUpperCase() + ') ' + f(o)).join('\n');
  rows.push([q.id, priority(x), x.unit, q.learningObjective, q.kLevel, q.section, q.syllabusPage, reason(x),
    q.question + (q.figure ? '\n\n' + figureTitle(q.figure) + '\n' + figureRows(q.figure).map((r) => r.join(' | ')).join('\n') : ''),
    options((o) => o.text), q.correctAnswers.join(', ').toUpperCase(),
    q.explanation + (q.steps ? '\n' + numbered(q.steps) : '') + (q.calculation ? '\n' + calculationText(q.calculation) : '') + '\n' + options((o) => q.optionExplanations[o.id]), '', '', fingerprint(q)]);
  return '### ' + q.id + ' · priority ' + priority(x) + '\n\n**' + q.learningObjective + ' (' + q.kLevel + ')** ' + objectives[q.learningObjective].text +
    '  \n**Syllabus v' + q.syllabusVersion + ':** section ' + q.section + ', page ' + q.syllabusPage + '  \n**Why review:** ' + reason(x) +
    '\n\n**Question:** ' + q.question.replace(/\n/g, '  \n') + figure(q.figure) + '\n\n| | Option | Explanation |\n|---|---|---|\n' +
    q.options.map((o) => '| ' + (q.correctAnswers.includes(o.id) ? '✅ ' : '') + o.id.toUpperCase() + ' | ' + cell(o.text) + ' | ' + cell(q.optionExplanations[o.id]) + ' |').join('\n') +
    '\n\n**Main explanation:** ' + q.explanation + (q.steps ? '\n\n**Step by step:**\n\n' + numbered(q.steps) : '') + (q.calculation ? '\n\n' + calculationText(q.calculation) : '') + decision;
}

function lessonMd(x) {
  const t = x.item, chapter = Number(t.id.split('.')[0]), link = 'https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/#/chapter/' + chapter + '/' + t.id;
  const open = syllabus.chapters[chapter - 1].status === 'Available';
  rows.push([x.id, priority(x), x.unit, '', '', t.syllabusSection, t.syllabusPage, reason(x), t.id + ' ' + t.title + '\nRead it in lessons-0' + chapter + '.md' + (open ? '\n' + link : ''), '', '', '', '', '', fingerprint(t)]);
  return '## ' + x.id + ': ' + t.title + ' · priority ' + priority(x) + '\n\n**Syllabus v4.0.1:** section ' + t.syllabusSection + ', page ' + t.syllabusPage + '  \n**Why review:** ' + reason(x) + '\n\n' +
    t.explanation.map((b) => '### ' + b.heading + '\n\n' + b.paragraphs.join('\n\n') + figure(b.figure)).join('\n\n') +
    '\n\n### Practical QA example: ' + t.example.title + '\n\n' + numbered(t.example.steps) +
    '\n\n### Important terms\n\n' + t.terms.map((m) => '- **' + m.term + ':** ' + m.meaning).join('\n') +
    '\n\n### Common mistakes\n\n' + t.mistakes.map((m) => '- ' + m).join('\n') + '\n\n### Exam tips\n\n' + t.examTips.map((m) => '- ' + m).join('\n') + decision;
}

fs.mkdirSync(OUT, { recursive: true });
const order = ['A', 'B', 'C', 'Done'];
const summary = [['Part', 'A: new or changed', 'B: flagged by the checker', 'C: other', 'Approved by a coach', 'All']];
function write(file, title, list, toMd) {
  const sorted = [...list].sort((a, b) => order.indexOf(priority(a)) - order.indexOf(priority(b)) || a.id.localeCompare(b.id, 'en', { numeric: true }));
  summary.push(['[' + title + '](' + file + ')', ...order.map((p) => sorted.filter((x) => priority(x) === p).length), sorted.length]);
  fs.writeFileSync(path.join(OUT, file), '# Coach review: ' + title + '\n\nMade by `node tools/build-review-pack.js`. This content was checked with AI support. An independent coach has to approve it.\n\n' + sorted.map(toMd).join('\n---\n\n'));
}
syllabus.chapters.forEach((ch) => write('chapter-0' + ch.number + '.md', 'Chapter 0' + ch.number + ' questions', items.filter((x) => x.unit === 'chapter-' + ch.number && x.kind === 'question'), questionMd));
manifest.mockExams.forEach((m, i) => write('mock-exam-' + (i + 1) + '.md', m.title, items.filter((x) => x.unit === m.id), questionMd));
syllabus.chapters.forEach((ch) => write('lessons-0' + ch.number + '.md', 'Chapter 0' + ch.number + ' lessons', items.filter((x) => x.unit === 'chapter-' + ch.number && x.kind === 'lesson'), lessonMd));
fs.writeFileSync(path.join(OUT, 'coach-review.csv'), '\ufeff' + rows.map((r) => r.map(csv).join(',')).join('\r\n') + '\r\n');

const total = summary.slice(1).reduce((a, r) => a.map((n, i) => n + r[i + 1]), [0, 0, 0, 0, 0]);
fs.writeFileSync(path.join(OUT, 'README.md'), `# Coach review pack

**Approved by an independent coach: ${total[3]} of ${total[4]}.** All items were checked against the syllabus with AI support. This is not an independent approval.

${table(summary)}
| **All** | ${total.map((n) => '**' + n + '**').join(' | ')} |

## How to review

1. Start with priority A, then B, then C.
2. Read the question and choose an answer before you look at the ✅.
3. Compare it with the syllabus section and page.
4. Check that no wrong option could also be right.
5. Write **OK**, **Change** or **Remove** in the column "Coach decision" of [coach-review.csv](coach-review.csv). It opens in Excel and Google Sheets. Do not change the columns "ID" and "Content code".

These questions need judgment, so no test can confirm them: CH04-Q038, CH04-Q039, CH05-Q039, CH05-Q040, and the questions for FL-4.5.3 and FL-5.5.1 in the mock exams.

## After the review

Save the file as CSV and run:

\`\`\`bash
node tools/release.js --review coach-review.csv --reviewer "Name of the coach"           # shows what would happen
node tools/release.js --review coach-review.csv --reviewer "Name of the coach" --write   # prepares the release
\`\`\`

The tool publishes a chapter or a mock exam only when every question and lesson in it is OK. If the content was changed after the review, the approval does not count. Details: [release guide](../release-guide.md).
`);
console.log(summary.map((r) => r.join(' | ')).join('\n') + '\nAll | ' + total.join(' | '));
