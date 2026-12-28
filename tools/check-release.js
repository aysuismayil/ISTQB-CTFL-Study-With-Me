// Release readiness check for Chapter 01.
// Lists everything that still blocks the public release. Exit code 0 = ready, 1 = not ready.
// Run: node tools/check-release.js
const fs = require('fs');
const path = require('path');
const E = require('../docs/assets/js/quiz-engine.js');
const read = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'docs', 'data', f), 'utf8'));

const TARGET = { '1.1': 5, '1.2': 8, '1.3': 7, '1.4': 13, '1.5': 7 };
const syl = read('syllabus.json');
const ch1 = syl.chapters[0];
const content = read('chapter-01.json');
const questions = read('questions/chapter-01-practice.json').questions;
const blockers = [];
const ok = [];

function check(cond, good, bad) { (cond ? ok : blockers).push(cond ? good : bad); }

check(syl.exam.distributionVerified, 'Exam question split verified', 'Exam question split not verified against "Exam Structures and Rules Tables"');
const loBad = ch1.learningObjectives.filter((l) => !l.verified).map((l) => l.code);
check(!loBad.length, 'All Chapter 01 learning objectives verified', loBad.length + ' Chapter 01 learning objectives not verified (codes, K-levels, wording): ' + loBad.join(', '));
const topicBad = content.topics.filter((t) => t.reviewStatus !== 'Verified' || !t.syllabusPage).map((t) => t.id);
check(!topicBad.length, 'All Chapter 01 lessons verified with page numbers', topicBad.length + ' lessons not verified or missing printed page number: ' + topicBad.join(', '));
const loNoNotes = ch1.learningObjectives.filter((l) => l.coverage.studyNotes !== 'done').map((l) => l.code);
check(!loNoNotes.length, 'Study notes reviewed for every LO', loNoNotes.length + ' LOs with study notes not marked reviewed (coverage.studyNotes = "done")');

const rep = E.validateSet(questions);
check(!rep.invalid.length, 'All questions pass validation', rep.invalid.length + ' questions fail validation');
const verified = E.filterForQuiz(rep.valid, {});
Object.keys(TARGET).forEach((sec) => {
  const n = verified.filter((q) => q.section === sec || q.section.indexOf(sec + '.') === 0).length;
  check(n >= TARGET[sec], 'Section ' + sec + ': ' + n + '/' + TARGET[sec] + ' verified questions', 'Section ' + sec + ': ' + n + '/' + TARGET[sec] + ' verified questions');
});
const kBad = verified.filter((q) => !q.kLevelVerified).length;
check(!kBad, 'K-levels verified on all verified questions', kBad + ' verified questions have kLevelVerified = false');
check(ch1.complete === true && ch1.contentReview === 'Verified', 'Chapter 01 marked complete', 'Chapter 01 not marked complete (syllabus.json: complete = true, contentReview = "Verified")');
const ch2 = syl.chapters[1];
const c2 = read('chapter-02.json');
const q2 = E.validateSet(read('questions/chapter-02-practice.json').questions);
check(ch2.status === 'Available' && ch2.complete && ch2.contentReview === 'Verified', 'Chapter 02 marked available and reviewed', 'Chapter 02 not ready');
check(c2.topics.length === 3 && c2.topics.every((t) => t.reviewStatus === 'Verified' && t.syllabusPage), 'Chapter 02 lessons reviewed', 'Chapter 02 lessons incomplete');
check(!q2.invalid.length && E.filterForQuiz(q2.valid, {}).length === 40, 'Chapter 02: 40 valid public questions', 'Chapter 02 questions incomplete');
check(ch2.learningObjectives.every((l) => q2.valid.some((q) => q.learningObjective === l.code)), 'Every Chapter 02 LO has practice', 'Chapter 02 LO practice missing');
const ch3 = syl.chapters[2];
const c3 = read('chapter-03.json');
const q3 = E.validateSet(read('questions/chapter-03-practice.json').questions);
check(ch3.status === 'Available' && ch3.complete && ch3.contentReview === 'Verified', 'Chapter 03 marked available and reviewed', 'Chapter 03 not ready');
check(c3.topics.length === 2 && c3.topics.every((t) => t.reviewStatus === 'Verified' && t.syllabusPage), 'Chapter 03 lessons reviewed', 'Chapter 03 lessons incomplete');
check(!q3.invalid.length && E.filterForQuiz(q3.valid, {}).length === 40, 'Chapter 03: 40 valid public questions', 'Chapter 03 questions incomplete');
check(ch3.learningObjectives.every((l) => q3.valid.some((q) => q.learningObjective === l.code)), 'Every Chapter 03 LO has practice', 'Chapter 03 LO practice missing');
const others = syl.chapters.slice(3).filter((c) => c.status !== 'Coming Soon').map((c) => c.number);
check(!others.length, 'Chapters 04–06 still Coming Soon', 'Chapters marked available too early: ' + others.join(', '));

console.log('Chapter 01 release readiness\n');
ok.forEach((m) => console.log('  OK       ' + m));
blockers.forEach((m) => console.log('  BLOCKER  ' + m));
console.log('\n' + (blockers.length ? 'NOT READY: ' + blockers.length + ' blocker(s).' : 'READY for public release.'));
process.exit(blockers.length ? 1 : 0);
