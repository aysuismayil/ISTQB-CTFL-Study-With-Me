# Test Execution Report

**Build:** branch `feature/github-pages-site` (not merged to `main`, GitHub Pages not turned on)
**Environment:** Linux, Node.js 22, Python `http.server`, Playwright with Google Chrome (headless). Viewports 1280 × 900 and 375 × 740.
**Rule:** only executed test cases are marked Passed. Manual test cases that were not run stay **Not run**.

## Run 3 — 2026-12-11 (current)
Changes tested: homepage "Final Exam Preparation — Official ISTQB Sample Exams" section, new Practice Exams roadmap page, sample exam data file. Full regression suite re-run.

| Suite | Checks | Passed | Failed |
|---|---|---|---|
| Unit (`npm test`) | 11 tests | 11 | 0 |
| Browser smoke (`tests/e2e_smoke.py`) | 60 checks | 60 | 0 |
| Manual test cases | 9 | — | 9 Not run |

New automated checks: TC-CNT-006, TC-CNT-007, TC-CNT-008 and a mobile check for the Practice Exams page. All earlier checks still pass (no regressions). No new bugs.
Design note (not a bug): on desktop the 4 exam cards first showed as 3 + 1. Changed to a 2 × 2 grid (1 column on phones) before the final run.

## Run 2 — 2026-12-11
Changes tested: Chapter 01 "Reviewer preview" labels, reviewer preview toggle (reviewer build only), double-click (file://) support, data bundle.

| Suite | Checks | Passed | Failed |
|---|---|---|---|
| Unit (`npm test`) | 10 tests | 10 | 0 |
| Browser smoke (`tests/e2e_smoke.py`) | 50 checks | 50 | 0 |
| Manual test cases | 9 | — | 9 Not run |

New automated checks in run 2: TC-CNT-005, TC-QZ-014, TC-GEN-002, TC-DATA-002. All passed on the first try. No new bugs.

## Run 1 — 2026-12-11 (commit `3bc224c`)
| Suite | Checks | Passed | Failed |
|---|---|---|---|
| Unit (`npm test`) | 9 tests | 9 | 0 (after fixes) |
| Browser smoke (`tests/e2e_smoke.py`) | 44 checks | 44 | 0 (after fixes) |
| Manual test cases | 8 | — | 8 Not run |

First pass results before fixes: unit 8/9 passed (BUG-001), browser 39/43 then 42/43 (BUG-002, BUG-003, BUG-004 and two test-script mistakes). Two failures were mistakes in the test script itself (expected 17 menu items instead of 16; pressed Tab twice instead of once). The script was corrected. These were not product bugs.

## Bugs found during development

### BUG-001 — Exam timer ignored a start time of 0
- **Severity / Priority:** Medium / Medium
- **Found by:** unit test TC-QZ-010 (timer), run 1
- **Steps:** create an Exam Mode session with a 60-second limit and start time `0`, then ask for time left at 30 seconds.
- **Actual result:** time left was about 1,797,037,297 seconds. The code treated `0` as "no start time" and used the current clock instead.
- **Expected result:** 30 seconds left.
- **Fix:** check `typeof value === 'number'` instead of `value || Date.now()` in `quiz-engine.js` (`createSession` and `timeLeft`).
- **Retest:** unit test passed. Browser timer-expiry test (TC-QZ-010) passed. **Status: Fixed and verified.**

### BUG-002 — First Tab did not reach the "Skip to main content" link
- **Severity / Priority:** Medium / High (accessibility)
- **Found by:** TC-A11Y-001, run 1
- **Steps:** open Home in a fresh tab, press Tab once.
- **Actual result:** focus went past the skip link, because the page moved focus to the page heading on first load.
- **Expected result:** the skip link is the first thing focused.
- **Fix:** the page heading gets focus only after the user moves to another page, not on first load (`app.js`, `setPage`).
- **Retest:** TC-A11Y-001 passed. **Status: Fixed and verified.**

### BUG-003 — Skip link opened "Page not found"
- **Severity / Priority:** Medium / High
- **Found by:** TC-A11Y-001 while retesting BUG-002, run 1
- **Steps:** open Home, press Tab, press Enter on "Skip to main content".
- **Actual result:** the URL changed to `#main` and the router showed "Page not found".
- **Expected result:** focus moves to the main content and the current page stays.
- **Fix:** the skip link now moves focus with JavaScript and does not change the URL (`app.js`).
- **Retest:** new check "Skip link moves focus to main, page stays" passed. **Status: Fixed and verified.**

### BUG-004 — Missing favicon caused a 404 error in the console
- **Severity / Priority:** Low / Low
- **Found by:** TC-GEN-001 (no console errors), run 1
- **Steps:** open any page with DevTools Console open.
- **Actual result:** "Failed to load resource: 404 (File not found)" for `/favicon.ico`.
- **Expected result:** no errors in the console.
- **Fix:** added an empty favicon link in `index.html`.
- **Retest:** TC-GEN-001 passed. **Status: Fixed and verified.**

## Not run yet (manual)
TC-NAV-003, TC-QZ-011, TC-QZ-013, TC-UI-002, TC-UI-003, TC-A11Y-003, TC-LNK-002, TC-GEN-003, and the "After deploy" part of the regression checklist. External links could not be checked because the test environment had no access to those sites.

## Not tested in other browsers
Only Chrome was used. Safari, Firefox, and Edge are still to do.
