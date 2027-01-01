# Coach review pack

**Approved by an independent coach: 0 of 352.** All items were checked against the syllabus with AI support. This is not an independent approval.

| Part | A: new or changed | B: flagged by the checker | C: other | Approved by a coach | All |
|---|---|---|---|---|---|
| [Chapter 01 questions](chapter-01.md) | 34 | 0 | 6 | 0 | 40 |
| [Chapter 02 questions](chapter-02.md) | 40 | 0 | 0 | 0 | 40 |
| [Chapter 03 questions](chapter-03.md) | 40 | 0 | 0 | 0 | 40 |
| [Chapter 04 questions](chapter-04.md) | 40 | 0 | 0 | 0 | 40 |
| [Chapter 05 questions](chapter-05.md) | 40 | 0 | 0 | 0 | 40 |
| [Chapter 06 questions](chapter-06.md) | 10 | 0 | 0 | 0 | 10 |
| [Mock Exam 1](mock-exam-1.md) | 40 | 0 | 0 | 0 | 40 |
| [Mock Exam 2](mock-exam-2.md) | 40 | 0 | 0 | 0 | 40 |
| [Mock Exam 3](mock-exam-3.md) | 40 | 0 | 0 | 0 | 40 |
| [Chapter 01 lessons](lessons-01.md) | 0 | 0 | 5 | 0 | 5 |
| [Chapter 02 lessons](lessons-02.md) | 0 | 0 | 3 | 0 | 3 |
| [Chapter 03 lessons](lessons-03.md) | 0 | 0 | 2 | 0 | 2 |
| [Chapter 04 lessons](lessons-04.md) | 5 | 0 | 0 | 0 | 5 |
| [Chapter 05 lessons](lessons-05.md) | 5 | 0 | 0 | 0 | 5 |
| [Chapter 06 lessons](lessons-06.md) | 2 | 0 | 0 | 0 | 2 |
| **All** | **336** | **0** | **16** | **0** | **352** |

## How to review

1. Start with priority A, then B, then C.
2. Read the question and choose an answer before you look at the ✅.
3. Compare it with the syllabus section and page.
4. Check that no wrong option could also be right.
5. Write **OK**, **Change** or **Remove** in the column "Coach decision" of [coach-review.csv](coach-review.csv). It opens in Excel and Google Sheets. Do not change the columns "ID" and "Content code".

These questions need judgment, so no test can confirm them: CH04-Q038, CH04-Q039, CH05-Q039, CH05-Q040, and the questions for FL-4.5.3 and FL-5.5.1 in the mock exams.

## After the review

Save the file as CSV and run:

```bash
node tools/release.js --review coach-review.csv --reviewer "Name of the coach"           # shows what would happen
node tools/release.js --review coach-review.csv --reviewer "Name of the coach" --write   # prepares the release
```

The tool publishes a chapter or a mock exam only when every question and lesson in it is OK. If the content was changed after the review, the approval does not count. Details: [release guide](../release-guide.md).
