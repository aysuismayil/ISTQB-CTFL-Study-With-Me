// Builds qa-docs/lo-coverage-matrix.md from docs/data/syllabus.json and the question files.
// Run: node tools/build-coverage-md.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const data = (f) => JSON.parse(fs.readFileSync(path.join(root, 'docs', 'data', f), 'utf8'));

const syl = data('syllabus.json');
const counts = {};
data('question-sets.json').sets.forEach((s) => {
  data(s.file).questions.forEach((q) => {
    const c = (counts[q.learningObjective] = counts[q.learningObjective] || { verified: 0, draft: 0 });
    if (q.reviewStatus === 'Verified') c.verified++;
    else if (q.reviewStatus !== 'Archived') c.draft++;
  });
});
const label = (v) => ({ done: '✅ Reviewed', draft: '📝 Draft', repo: '📝 Draft (repo example)', none: '⬜ Not yet' }[v]);

let md = `# Learning Objective Coverage Matrix

Goal: **every** official CTFL v${syl.syllabusVersion} learning objective is covered by study notes, a practical example, and verified practice questions.

> Generated from \`docs/data/syllabus.json\` by \`node tools/build-coverage-md.js\`. Do not edit by hand. The website shows the same matrix on the **Learning Objective Coverage** page.

> ⚠️ ${syl.loListVerified ? 'LO list verified.' : 'The LO list (codes, K-levels, wording) is **not verified yet** against the official syllabus PDF.'}
> ⚠️ ${syl.exam.distributionVerified ? 'Exam split verified.' : 'The exam question split is **not verified yet** against the official "Exam Structures and Rules Tables".'}

Legend: ✅ Reviewed · 📝 Draft (written, not reviewed) · ⬜ Not yet

`;
syl.chapters.forEach((ch) => {
  md += `## Chapter ${ch.number} — ${ch.title}\n\n**Status:** ${ch.status} · **Content review:** ${ch.contentReview} · **Complete:** ${ch.complete ? 'Yes' : 'No'} · **Exam questions:** ${ch.examQuestions}\n\n`;
  md += '| LO | K | Learning objective | Study notes | Practical example | Verified questions | Draft questions | LO checked vs syllabus |\n|---|---|---|---|---|---|---|---|\n';
  ch.learningObjectives.forEach((lo) => {
    const c = counts[lo.code] || { verified: 0, draft: 0 };
    md += `| ${lo.code} | ${lo.kLevel} | ${lo.text} | ${label(lo.coverage.studyNotes)} | ${label(lo.coverage.practicalExample)} | ${c.verified} | ${c.draft} | ${lo.verified ? '✅' : '⬜'} |\n`;
  });
  md += '\n';
});
fs.writeFileSync(path.join(root, 'qa-docs', 'lo-coverage-matrix.md'), md);
console.log('Wrote qa-docs/lo-coverage-matrix.md');
