# Coach review pack

**Status: waiting for an independent review.** The questions were compared with the syllabus, but no independent reviewer has approved them yet.

| Chapter | A: new or changed | B: flagged by the checker | C: other | All |
|---|---|---|---|---|
| [Chapter 01](chapter-01.md) | 19 | 2 | 19 | 40 |
| [Chapter 02](chapter-02.md) | 34 | 0 | 6 | 40 |
| [Chapter 03](chapter-03.md) | 1 | 4 | 35 | 40 |

## How to review

1. Start with priority A, then B, then C.
2. Read the question and choose an answer before you look at the ✅.
3. Compare it with the syllabus section and page.
4. Check that no wrong option could also be right.
5. Write OK, Change or Remove in [coach-review.csv](coach-review.csv). It opens in Excel and Google Sheets.

## After the review

- OK: delete `humanReview` from the question and add the reviewer and date to `reviewNotes`.
- Change or Remove: fix it, or set `reviewStatus` to `Draft`.
- When a whole chapter is OK, set `coachReview` to `Confirmed` in `docs/data/syllabus.json`.
