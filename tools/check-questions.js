// Question quality check. Runs on every chapter in docs/data/question-sets.json, so new chapters are checked too.
//   node tools/check-questions.js            prints the result, exit code 1 if there is an error
//   node tools/check-questions.js --report   also writes qa-docs/question-review-report.md
// ERRORS block a release. FLAGS need a person: a script cannot judge if a question is good or a fact is true.
const fs = require('fs');
const path = require('path');
const E = require('../docs/assets/js/quiz-engine.js');
const F = require('../docs/assets/js/figures.js');

const NUMBERS = { TWO: 2, THREE: 3 };
const ABSOLUTE = /\b(always|never|every|all|none|only|guarantees?|proves?|impossible|nothing)\b/i;
const words = (t) => t.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 3);
const plain = (t) => t.toLowerCase().replace(/\W+/g, ' ').trim();

function similarity(a, b) {
  const x = new Set(words(a)), y = new Set(words(b));
  const both = [...x].filter((w) => y.has(w)).length;
  return both / (x.size + y.size - both || 1);
}

/* Only numbers, brackets and + - * / are allowed, so the text cannot run other code. */
function calculate(expression) {
  if (!/^[\d\s.+\-*/()]+$/.test(expression)) throw new Error('unsupported characters');
  return Function('return (' + expression + ')')();
}

function checkQuestion(q, objectives) {
  const errors = E.validateQuestion(q).slice(), flags = [];
  if (errors.length) return { errors, flags };
  if (q.figure) errors.push(...F.validate(q.figure));
  const lo = objectives[q.learningObjective];
  if (!lo) errors.push('Learning objective ' + q.learningObjective + ' is not in the syllabus list');
  else {
    if (lo.kLevel !== q.kLevel) errors.push('K-level is ' + q.kLevel + ', syllabus says ' + lo.kLevel);
    if (lo.chapter !== q.chapter) errors.push('Learning objective belongs to chapter ' + lo.chapter);
    if (lo.section !== q.section && lo.section.indexOf(q.section + '.') !== 0) errors.push('Section is ' + q.section + ', learning objective belongs to ' + lo.section);
  }
  if (new Set(q.options.map((o) => plain(o.text))).size !== q.options.length) errors.push('Two options have the same text');
  q.options.forEach((o) => {
    const why = (q.optionExplanations || {})[o.id];
    const right = q.correctAnswers.includes(o.id);
    if (!why) errors.push('Option ' + o.id + ' has no explanation');
    else {
      if (/^correct/i.test(why) !== right) errors.push('Option ' + o.id + ': the explanation does not match the answer');
      if (/see syllabus section/i.test(why)) errors.push('Option ' + o.id + ': the explanation only points to the syllabus');
      if (plain(why).replace(/^(correct|wrong) /, '') === plain(o.text)) errors.push('Option ' + o.id + ': the explanation repeats the option');
    }
    if (/\b(all|none) of (the above|these)\b/i.test(o.text)) errors.push('Option ' + o.id + ' uses "all/none of the above"');
  });
  const asked = (q.question.match(/\b(TWO|THREE)\b/) || [])[1];
  if ((asked ? NUMBERS[asked] : 1) !== q.correctAnswers.length) errors.push('The question must say how many answers to select');
  if (/\bnot\b/.test(q.question) && /^which\b[^?.]*\bnot\b/.test(q.question)) flags.push('Write NOT in capitals, so nobody misses it');

  if (asked === 'TWO' && q.options.length < 5) flags.push('Official exams give five options when two answers are right');
  const len = (id) => q.options.find((o) => o.id === id).text.length;
  const right = q.correctAnswers.map(len);
  const wrong = q.options.filter((o) => !q.correctAnswers.includes(o.id)).map((o) => o.text.length);
  if (Math.min(...right) > 25 && Math.min(...right) > 1.3 * Math.max(...wrong)) flags.push('Clue: the right answer is much longer than the others');
  if (Math.min(...wrong) > 25 && Math.max(...right) * 1.6 < Math.min(...wrong)) flags.push('Clue: the right answer is much shorter than the others');
  const wrongOptions = q.options.filter((o) => !q.correctAnswers.includes(o.id));
  if (wrongOptions.every((o) => ABSOLUTE.test(o.text)) && !q.options.some((o) => q.correctAnswers.includes(o.id) && ABSOLUTE.test(o.text))) {
    flags.push('Clue: every wrong option uses a word like "always" or "only"');
  }
  if (q.steps && (!Array.isArray(q.steps) || q.steps.length < 2 || q.steps.some((s) => !s))) errors.push('Steps: write at least two steps');
  if (q.chapter > 3 && q.kLevel === 'K3' && !q.steps) errors.push('A K3 question needs step-by-step help');
  if (q.calculation) {
    try {
      const value = calculate(q.calculation.expression);
      if (Math.abs(value - q.calculation.result) > 0.005) errors.push('Calculation: ' + q.calculation.expression + ' = ' + value + ', not ' + q.calculation.result);
      if (!q.options.some((o) => q.correctAnswers.includes(o.id) && (o.text.match(/\d+(\.\d+)?/g) || []).includes(String(q.calculation.result)))) {
        errors.push('Calculation: the right answer does not show ' + q.calculation.result);
      }
    } catch (e) { errors.push('Calculation cannot be checked: ' + e.message); }
  } else if (q.kLevel === 'K3' && !q.recalculated && q.options.every((o) => /\d/.test(o.text))) {
    flags.push('K3 question with numbers and no "calculation" field: check the numbers by hand');
  }
  if (q.kLevel !== 'K1' && q.question.length < 60 && !/\bNOT\b|BEST|MOST/.test(q.question)) flags.push('Short ' + q.kLevel + ' question: check that it asks for understanding, not only memory');
  if (q.review && !q.review.coach) flags.push('Human review: an independent coach has not approved this question yet.');
  if (q.review && q.review.coach && !(q.review.coach.name && q.review.coach.date)) errors.push('Coach approval needs a name and a date');
  return { errors, flags };
}

function checkBank(syllabus, sets) {
  const objectives = {};
  syllabus.chapters.forEach((c) => c.learningObjectives.forEach((l) => { objectives[l.code] = Object.assign({ chapter: c.number }, l); }));
  const found = [], add = (kind, id, text) => found.push({ kind, id, text });
  const all = sets.flatMap((s) => s.questions).filter((q) => q.reviewStatus !== 'Archived');
  all.forEach((q) => {
    const r = checkQuestion(q, objectives);
    r.errors.forEach((t) => add('error', q.id, t));
    r.flags.forEach((t) => add('flag', q.id, t));
  });
  all.forEach((a, i) => all.slice(i + 1).forEach((b) => {
    if (a.id === b.id) add('error', a.id, 'The ID is used twice');
    if (plain(a.question) === plain(b.question)) add('error', a.id, 'Same question text as ' + b.id);
    else if (a.learningObjective === b.learningObjective && similarity(a.question, b.question) > 0.45) add('flag', a.id, 'Very similar to ' + b.id);
  }));
  syllabus.chapters.filter((c) => c.status === 'Available').forEach((c) => {
    const open = all.filter((q) => q.chapter === c.number && q.reviewStatus === 'Verified');
    c.learningObjectives.forEach((l) => {
      const n = open.filter((q) => q.learningObjective === l.code).length;
      if (!n) add('error', l.code, 'No public question for this learning objective');
      else if (n === 1) add('flag', l.code, 'Only one public question');
    });
    /* A spread is only a hint. Question quality comes first, so this never blocks. */
    const single = open.filter((q) => q.correctAnswers.length === 1);
    ['a', 'b', 'c', 'd'].forEach((l) => {
      const share = single.filter((q) => q.correctAnswers[0] === l).length / (single.length || 1);
      if (single.length >= 20 && (share < 0.1 || share > 0.45)) add('flag', 'Chapter ' + c.number, 'Answer ' + l.toUpperCase() + ' is right in ' + Math.round(share * 100) + '% of the questions');
    });
    const longest = open.filter((q) => q.correctAnswers.includes(q.options.reduce((m, o) => (o.text.length > m.text.length ? o : m)).id)).length;
    if (open.length >= 20 && longest / open.length > 0.4) add('flag', 'Chapter ' + c.number, 'The right answer is the longest in ' + longest + ' of ' + open.length + ' questions');
  });
  return { total: all.length, errors: found.filter((f) => f.kind === 'error'), flags: found.filter((f) => f.kind === 'flag') };
}

function toMarkdown(result) {
  const table = (rows) => ['| Item | What to check |', '|---|---|'].concat(rows.map((r) => '| ' + r.id + ' | ' + r.text.replace(/\|/g, '\\|') + ' |')).join('\n');
  return '# Question review report\n\nMade by `node tools/check-questions.js --report`. Do not edit by hand.\n\n' +
    'Questions checked: ' + result.total + '. Errors: ' + result.errors.length + '. Flags for a person: ' + result.flags.length + '.\n\n' +
    '## Errors (block a release)\n\n' + (result.errors.length ? table(result.errors) : 'None.') +
    '\n\n## Flags (a person decides)\n\n' + (result.flags.length ? table(result.flags) : 'None.') + '\n';
}

function readBank() {
  const read = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'docs', 'data', f), 'utf8'));
  const m = read('question-sets.json');
  return [read('syllabus.json'), m.sets.concat(m.mockExams).map((s) => ({ id: s.id, title: s.title, mock: s.type === 'mock-exam', questions: read(s.file).questions }))];
}

module.exports = { checkBank, checkQuestion, calculate, toMarkdown, readBank };

if (require.main === module) {
  const result = checkBank(...readBank());
  const md = toMarkdown(result);
  console.log(md);
  if (process.argv.includes('--report')) fs.writeFileSync(path.join(__dirname, '..', 'qa-docs', 'question-review-report.md'), md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  if (process.env.GITHUB_ACTIONS && result.flags.length) console.log('::warning title=Human review::' + result.flags.length + ' question flags need a person. See the job summary.');
  process.exit(result.errors.length ? 1 : 0);
}
