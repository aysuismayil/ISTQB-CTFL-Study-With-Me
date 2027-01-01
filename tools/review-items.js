// Everything that an independent coach has to approve: practice questions, mock exam questions and lessons.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

/* Short code of the reviewed content. If someone changes the content later, the code changes and the approval is not valid anymore. */
function fingerprint(item) {
  const content = Object.assign({}, item);
  ['review', 'reviewStatus', 'humanReview', 'reviewNotes'].forEach((k) => delete content[k]);
  return crypto.createHash('sha256').update(JSON.stringify(content)).digest('hex').slice(0, 10);
}

/* A coach approval has a name, a date and the code of the text that was approved. */
function isApproved(item) {
  const c = item.review && item.review.coach;
  return !!(c && c.name && c.date && c.code === fingerprint(item));
}

/* root = project folder. Each item knows its file, so that the release tool can change it. */
function reviewItems(root) {
  const read = (f) => JSON.parse(fs.readFileSync(path.join(root, 'docs', 'data', f), 'utf8'));
  const syllabus = read('syllabus.json'), manifest = read('question-sets.json'), files = {};
  const open = (f) => (files[f] = files[f] || read(f));
  const items = [];
  syllabus.chapters.forEach((ch) => open(ch.contentFile).topics.forEach((t) => items.push({ id: 'LESSON-' + t.id, kind: 'lesson', unit: 'chapter-' + ch.number, item: t })));
  manifest.sets.forEach((s) => open(s.file).questions.filter((q) => q.reviewStatus !== 'Archived').forEach((q) => items.push({ id: q.id, kind: 'question', unit: 'chapter-' + s.chapter, item: q })));
  manifest.mockExams.forEach((s) => open(s.file).questions.forEach((q) => items.push({ id: q.id, kind: 'question', unit: s.id, item: q })));
  return { items, syllabus, manifest, files };
}

module.exports = { fingerprint, isApproved, reviewItems };
