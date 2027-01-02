// Release readiness check. Exit code 0 = the published part is ready, 1 = something blocks it.
// Chapters 04-06 and the mock exams may be open only if an independent coach approved every question and lesson,
// or if the owner approved a release as AI-assisted material. Then the site has to say that the coach approval is missing.
// Run: node tools/check-release.js
const fs = require('fs');
const path = require('path');
const E = require('../docs/assets/js/quiz-engine.js');
const { isApproved, reviewItems } = require('./review-items.js');
const ROOT = path.join(__dirname, '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'data', f), 'utf8'));

const QUESTIONS = { 1: 40, 2: 40, 3: 40, 4: 40, 5: 40, 6: 10 };
const LESSONS = { 1: 5, 2: 3, 3: 2, 4: 5, 5: 5, 6: 2 };
const CH1_SECTIONS = { '1.1': 5, '1.2': 8, '1.3': 7, '1.4': 13, '1.5': 7 };
const OPEN_BEFORE_COACH_RULE = [1, 2, 3]; // published in 2026, coach approval is still pending and shown on the site
const syl = read('syllabus.json');
const items = reviewItems(ROOT).items;
const rehearsal = process.env.RELEASE_REHEARSAL === '1';
const blockers = [], ok = [], closed = [];
const check = (cond, good, bad) => (cond ? ok : blockers).push(cond ? good : bad);
const approved = (x) => isApproved(x.item) && (rehearsal || !/rehearsal/i.test(x.item.review.coach.name));
const owner = syl.release && syl.release.type === 'AI-assisted' && syl.release.ownerApproval;
const ownerOk = !!(owner && owner.name && owner.date && (rehearsal || !/rehearsal/i.test(owner.name)));
if (syl.release) check(ownerOk, 'AI-assisted release, approved by the owner ' + (owner && owner.name), 'The AI-assisted release has no valid approval of the owner');
const needsCoach = (unit, name) => {
  const all = items.filter((x) => x.unit === unit), open = all.filter((x) => !approved(x));
  if (open.length && ownerOk) { check(all.length && all.every((x) => x.item.review && x.item.review.ai), name + ': AI-assisted, ' + (all.length - open.length) + ' of ' + all.length + ' items approved by a coach', name + ' has items that were never checked'); return; }
  check(all.length && !open.length, name + ': every item approved by a coach', name + ' is open, but a coach has not approved ' + open.length + ' of ' + all.length + ' items');
};

check(syl.exam.distributionVerified, 'Exam question split verified', 'Exam question split not verified against "Exam Structures and Rules Tables"');
check(rehearsal || !items.some((x) => x.item.review && x.item.review.coach && /rehearsal/i.test(x.item.review.coach.name)), 'No rehearsal approvals in the data', 'The data has approvals from a rehearsal');

syl.chapters.forEach((ch) => {
  const n = ch.number, name = 'Chapter 0' + n;
  const all = items.filter((x) => x.unit === 'chapter-' + n);
  check(ch.coachReview !== 'Confirmed' || all.every(approved), name + ': the coach status is true', name + ' says that a coach confirmed it, but not every item is approved');
  if (ch.status !== 'Available') {
    check(ch.status === 'Coming Soon' && !ch.complete, name + ' is closed (Coming Soon)', name + ' has a wrong status');
    closed.push(name);
    return;
  }
  const lessons = read('chapter-0' + n + '.json').topics, rep = E.validateSet(read('questions/chapter-0' + n + '-practice.json').questions), open = E.filterForQuiz(rep.valid, {});
  check(ch.complete === true && ch.contentReview === 'Verified', name + ' marked complete and checked', name + ' not marked complete (syllabus.json: complete = true, contentReview = "Verified")');
  check(lessons.length === LESSONS[n] && lessons.every((t) => t.reviewStatus === 'Verified' && t.syllabusPage), name + ': ' + LESSONS[n] + ' lessons with page numbers', name + ' lessons incomplete');
  check(!rep.invalid.length && open.length === QUESTIONS[n], name + ': ' + QUESTIONS[n] + ' valid public questions', name + ': ' + open.length + ' of ' + QUESTIONS[n] + ' questions are public and valid');
  check(open.every((q) => q.kLevelVerified), name + ': K-levels verified', name + ' has questions with a K-level that is not verified');
  check(ch.learningObjectives.every((l) => l.verified && l.coverage.studyNotes === 'done' && open.some((q) => q.learningObjective === l.code)), name + ': every learning objective has notes and practice', name + ' has learning objectives without notes or practice');
  if (!OPEN_BEFORE_COACH_RULE.includes(n)) needsCoach('chapter-' + n, name);
  if (n === 1) Object.keys(CH1_SECTIONS).forEach((sec) => {
    const have = open.filter((q) => q.section === sec || q.section.indexOf(sec + '.') === 0).length;
    check(have >= CH1_SECTIONS[sec], 'Section ' + sec + ': ' + have + '/' + CH1_SECTIONS[sec] + ' questions', 'Section ' + sec + ': ' + have + '/' + CH1_SECTIONS[sec] + ' questions');
  });
});

read('question-sets.json').mockExams.forEach((m) => {
  if (m.status !== 'Available') { closed.push(m.title); return; }
  const open = E.filterForQuiz(E.validateSet(read(m.file).questions).valid, {});
  check(open.length === 40, m.title + ': 40 valid public questions', m.title + ': ' + open.length + ' of 40 questions are public and valid');
  check(syl.chapters.every((c) => c.status === 'Available'), m.title + ': all six chapters are open', m.title + ' is open before all six chapters are open');
  needsCoach(m.id, m.title);
});

console.log('Release readiness\n');
ok.forEach((m) => console.log('  OK       ' + m));
blockers.forEach((m) => console.log('  BLOCKER  ' + m));
if (closed.length) console.log('\nNot published yet: ' + closed.join(', '));
console.log('\n' + (blockers.length ? 'NOT READY: ' + blockers.length + ' blocker(s).' : 'READY: everything that is open may be public.'));
process.exit(blockers.length ? 1 : 0);
