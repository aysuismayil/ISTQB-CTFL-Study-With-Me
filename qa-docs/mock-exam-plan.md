# Three original mock exams

**Status:** Mock Exams 1, 2 and 3 are written (120 questions) and checked with AI support. An independent coach has not approved them yet, so visitors cannot open them. Reviewers can use `?review=1#/mock/mock-1` (also `mock-2` and `mock-3`).

These exams are **unofficial**. The questions are original. The official ISTQB Sample Exams A–D stay separate: the site only links to them and never copies their questions or answers.

## Rules for each exam

| Chapter | Questions | K1 | K2 | K3 |
|---|---|---|---|---|
| 01 | 8 | 2 | 6 | 0 |
| 02 | 6 | 2 | 4 | 0 |
| 03 | 4 | 2 | 2 | 0 |
| 04 | 11 | 0 | 6 | 5 |
| 05 | 9 | 1 | 5 | 3 |
| 06 | 2 | 1 | 1 | 0 |
| **All** | **40** | **8** | **24** | **8** |

- 60 minutes. At the end of the time, the exam is submitted automatically.
- 26 of 40 is the official passing score. 34 of 40 is a personal readiness target.
- Answers and explanations stay hidden until the exam is submitted.
- One learning objective is used only once in an exam.
- Question types like in the official samples: mostly one answer of four, one to three questions with two answers of five, a few matching questions, tables and diagrams.

- Each exam has a fixed set of 40 questions, so that results can be compared.
- No question is a copy of a practice question. A script compares all 330 questions.
- Each exam has two questions with two answers, and six questions with a table or a diagram.

## Report after the exam

Score, pass or not, time used, open questions, result per chapter and per K-level, learning objectives to study again, and a review of each question with explanations.

## Learning objectives

The official table (Exam Structures & Rules Tables v1.21, November 9, 2026, pp. 5–6) puts the 64 learning objectives in 29 groups. Each exam takes a fixed number of questions from each group. The groups are in `tests/fixtures/ctfl-exam-groups.json`, and the test TC-MOCK-016 checks all three exams.

- **Required in each exam** (a group with one objective, or as many questions as objectives): FL-1.3.1, 1.5.2, 2.1.2, 2.1.3, 4.1.1, 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.5.3, 5.1.4, 5.1.5, 5.1.7, 5.4.1, 5.5.1, 6.1.1 and 6.2.1. All three exams have them.
- **FL-5.1.2 is not required.** It is in one group with FL-5.1.6, FL-5.2.1 and FL-5.3.1, and an exam gets only one question from this group. Three exams can use three of the four objectives. The practice quiz of Chapter 05 covers FL-5.1.2.
- The three exams together use 63 of the 64 objectives.
- On January 1, 2027, the study coach of Aysu confirmed that all three exams follow the 29 groups. This is about the structure only. It is not an approval of the questions.

## Saving results

A published mock exam saves its result in My Progress and syncs it like a quiz. A draft never saves anything.

## Release

See the [release guide](release-guide.md). A coach should also take each exam once with the timer, because a script cannot judge the real difficulty.
