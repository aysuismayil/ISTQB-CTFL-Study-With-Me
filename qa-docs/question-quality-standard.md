# Question quality standard

These rules are the same for every chapter, including Chapters 04–06 and the mock exams.

## Sources, in this order

1. ISTQB CTFL Syllabus v4.0.1 for facts, learning objectives and K-levels
2. ISTQB Glossary for terms
3. ISTQB exam structure and rules for format
4. Official Sample Exams A–D for style and difficulty only

Do not copy official questions or change a few words in them. Do not use exam dumps.

## What a script checks

`node tools/check-questions.js` runs on every pull request and every Monday.

**Errors block publishing**
- Missing data, a wrong learning objective, K-level or section
- An available chapter without a question for every learning objective
- The same ID, question or option twice
- An option without a real explanation, or an explanation that does not match the answer
- A question with two answers that does not say TWO
- A wrong result in a `calculation`

**Flags need a person**
- Clues: a right answer that is much longer or shorter, or "always" and "only" in every wrong option
- Similar questions, or only one question for a learning objective
- Questions for understanding (K2) that may only test memory
- Questions without an approval of an independent coach
- New or changed questions with a `humanReview` note

The spread of answer letters is only a flag. Never change a good question to get equal numbers of A, B, C and D.

## What a person checks

A script cannot tell if a fact is true or a question is good. For each flagged question:

1. Answer it without looking at the key.
2. Find the rule in the syllabus. Is exactly one answer right (or exactly two)?
3. Is every wrong option something a real student could choose?
4. Is the scenario realistic, and does the question need it?
5. Does each explanation teach something?
6. Write the decision in the [coach review file](coach-review/README.md). Do not change the review fields in the JSON files by hand.
7. The [release tool](release-guide.md) saves the approval.

## Two different reviews

| Field | Meaning |
|---|---|
| `review.ai` | Date of the last check against the syllabus with AI support. This is not an approval |
| `review.coach` | Name, date and content code of an independent approval, or `null` |

The site shows both after each answer.

The current list is in [question-review-report.md](question-review-report.md).

## Questions with numbers

K3 questions in Chapters 04 and 05 need numbers. Add a `calculation`, so the script can check the result:

```json
"calculation": { "expression": "(4 + 4 * 6 + 14) / 6", "result": 7 }
```

Each K3 question also needs `steps`: the way to the answer in simple words. The site shows them after the answer.

`tests/answers.test.js` solves the K3 questions again from the numbers, tables and diagrams. It checks every option, so it also finds a second right answer. Questions solved there have `"recalculated": "TC-CALC-001"`. Questions that need judgment are on a list in that file, and a coach must check them.
