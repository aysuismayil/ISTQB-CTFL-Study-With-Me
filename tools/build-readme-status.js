// Writes the status parts of README.md from the data files:  node tools/build-readme-status.js
// Only the text between the "status" markers is changed.
const fs = require('fs');
const path = require('path');
const ROOT = process.env.SWM_ROOT || path.join(__dirname, '..');
const { reviewItems } = require('./review-items.js');

const { items, syllabus, manifest } = reviewItems(ROOT);
const two = (n) => (n < 10 ? '0' : '') + n;
const names = (l) => (l.length > 2 && l[l.length - 1] - l[0] === l.length - 1 ? two(l[0]) + '–' + two(l[l.length - 1]) : l.map(two).join(' and '));
const open = syllabus.chapters.filter((c) => c.status === 'Available'), closed = syllabus.chapters.filter((c) => c.status !== 'Available');
const count = (ch) => items.filter((x) => x.kind === 'question' && x.unit === 'chapter-' + ch.number && x.item.reviewStatus === 'Verified').length;
const questions = open.reduce((n, ch) => n + count(ch), 0);
const mocks = manifest.mockExams.filter((m) => m.status === 'Available');
const pending = open.filter((c) => c.coachReview !== 'Confirmed');
const lessons = (ch) => ch.sections[0].id + '–' + ch.sections[ch.sections.length - 1].id;

const blocks = {
  features: `- 📘 Read **${closed.length ? 'Chapters ' + names(open.map((c) => c.number)) : 'all six chapters'}** in simple English, with real QA examples
- ✅ Practice with **${questions} original interactive questions** in Study Mode or Exam Mode, with an explanation for every answer
${mocks.length ? `- ⏱️ Take **${mocks.length} original mock exam${mocks.length > 1 ? 's' : ''}** with 40 questions, a 60-minute timer and a detailed report (unofficial)\n` : ''}- 📈 Track your own progress (local for guests, synced when signed in)
- 🎯 Follow the roadmap to the four official ISTQB sample exams`,
  chapters: '| Chapter | Exam questions* | Status |\n|---|---|---|\n' + syllabus.chapters.map((ch) => `| ${two(ch.number)} — ${ch.title} | ${ch.examQuestions} | ${ch.status === 'Available' ? `✅ Available — lessons ${lessons(ch)} and ${count(ch)} practice questions` : 'Coming Soon'} |`).join('\n') + '\n| **Total** | **40** | |',
  review: 'All questions and lessons were checked against the official Syllabus v4.0.1 with AI support. ' + (pending.length ? `An independent coach has **not approved ${pending.length === 6 ? 'the six chapters' : 'Chapters ' + names(pending.map((c) => c.number))}${mocks.length ? ' and the mock exams' : ''} yet**, so please use them as unofficial, AI-assisted study material.` : 'An independent coach has approved all available chapters' + (mocks.length ? ' and mock exams' : '') + '.') + ' The website shows the review status on each lesson and after each question, with a link to report a mistake.',
  plan: closed.length ? `The website is released step by step. **Chapters ${names(open.map((c) => c.number))} are available now.** Chapters ${names(closed.map((c) => c.number))} are written and stay Coming Soon until their release is approved.` : 'All six chapters are available.' + (mocks.length ? ` ${mocks.length} original mock exam${mocks.length > 1 ? 's are' : ' is'} available on the Practice Exams page.` : ''),
};

const file = path.join(ROOT, 'README.md');
let text = fs.readFileSync(file, 'utf8');
Object.entries(blocks).forEach(([name, body]) => {
  const re = new RegExp('(<!-- status:' + name + ' -->\\n)[\\s\\S]*?(\\n<!-- /status -->)');
  if (!re.test(text)) throw new Error('README marker is missing: ' + name);
  text = text.replace(re, (_, a, b) => a + body + b);
});
fs.writeFileSync(file, text);
console.log('README status: ' + open.length + ' chapters, ' + questions + ' practice questions, ' + mocks.length + ' mock exams.');
