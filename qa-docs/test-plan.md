# Test Plan — Study Website v0.1

## 1. Scope
**In scope:** the static website in `docs/` — navigation, Chapter 01 lessons, quiz engine (Study and Exam Mode), question data rules, progress tracking (LocalStorage), responsive layout, keyboard accessibility, links.

**Out of scope (for now):** content of Chapters 02–06 (Coming Soon), full 40-question mock exams, official ISTQB documents (only linked).

## 2. Test objectives
- Check that every feature in Phase 1 works as described in the README.
- Check that only **Verified** questions appear in public quizzes.
- Check that scores are correct and never counted twice.
- Check that no content claims to be reviewed or verified when it is not.

## 3. Approach
| Level | How | Tool |
|---|---|---|
| Component (logic) | Unit tests for the quiz engine, progress store, and data files | Node.js test runner |
| System (UI) | Browser smoke tests on desktop and phone viewports | Playwright + Chrome |
| Release | Every question right and wrong, Exam Mode scoring, link crawl, visitor-view simulation | Playwright + Chrome, `tools/check-release.js` |
| Manual | Real devices, screen reader, external links, look and feel | Browser, phone |

Test design techniques used: equivalence partitioning (single vs. multiple answer, Verified vs. Draft), boundary values (timer at 0 seconds, 1 vs. 2 selected answers), state transitions (question: not answered → answered → submitted/locked), error guessing (double submit, corrupt saved data, skip link vs. hash routing).

## 4. Environment
- Local server: `python3 -m http.server 8000 --directory docs`
- Browsers: Chrome (automated). Firefox, Safari and real phones are manual and still to do.

## 5. Entry criteria
- Site loads locally with no console errors.
- Question JSON files pass validation.

## 6. Exit criteria (for merging to `main`)
- All automated tests pass.
- `node tools/check-release.js` reports READY (all Chapter 01 content verified by a reviewer).
- No open Critical or High bugs.
- Manual checks in the [regression checklist](regression-checklist.md) done at least once.

## 7. Risks
| Risk | Type | What we do |
|---|---|---|
| Wrong or unverified syllabus references | Product | Page numbers stay empty until checked. LO list and exam split are labeled "not verified yet". |
| Draft questions shown to the public | Product | Engine filters to Verified only. Covered by TC-QZ-006. |
| Progress lost (browser data cleared) | Product | Clear message on My Progress page. |
| GitHub Pages path problems | Project | All paths are relative. Test after the first deploy. |

## 8. Deliverables
[Test cases](test-cases.md) · [Regression checklist](regression-checklist.md) · [Bug report template](bug-report-template.md) · [Traceability matrix](requirements-traceability-matrix.md) · [Test execution report](test-execution-report.md) · [LO coverage matrix](lo-coverage-matrix.md)
