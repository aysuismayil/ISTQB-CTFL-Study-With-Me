# Test Execution Report

**Build:** branch `feature/github-pages-site` (not merged to `main`, GitHub Pages not turned on)
**Environment:** Linux, Node.js 22, Python `http.server`, Playwright with Google Chrome (headless). Viewports 1280 × 900 and 375 × 740.
**Rule:** only executed test cases are marked Passed. Manual test cases that were not run stay **Not run**.

## Run 8 — 2026-12-13 (current) — Exam Mode answer-saving bug investigation
**Report:** in Exam Mode on desktop Chrome (live site), answers looked selected, but the result showed 0/35. Answers seemed to count only after "Mark for review" was clicked before "Next".
**Build under test:** `main` at `a5abeed`, branch `fix/exam-answer-saving-regression`.
**Environment:** Playwright + Google Chrome (headless), 1280 × 900 and 390 × 844 (touch). Plus the owner's own Chrome 157 on macOS against the live site.

| # | Check | Result |
|---|---|---|
| 1 | Live site serves the same `quiz-ui.js`, `quiz-engine.js`, `app.js`, `style.css` as `main` (byte length + hash match) | Same |
| 2 | Quiz engine and quiz UI code unchanged since v1.0 (`fdc2bce`); the redesign only changed `app.js` icons/layout, theme and CSS | Confirmed — no older build or cached file can change answer saving |
| 3 | Live site, owner's Chrome: Exam Mode, real mouse clicks, answer + Next × 35, no Mark for review, Submit | Not reproduced: Answered 1/35 … 35/35, "Unanswered: 0", every answer scored |
| 4 | Headless Chrome, desktop + mobile: radio click, card click, text click, tap | Not reproduced |
| 5 | Randomized stress test: 8 runs × 150 steps (select, Next, Previous, Mark/Unmark, grid jump, arrow keys), screen vs state checked after every step | Not reproduced — 0 mismatches |
| 6 | New regression suite `tests/e2e_answer_saving.py` (TC-QZ-015…019, desktop + mobile) | 26 / 26 passed |
| 7 | New unit tests TC-QZ-015…019 | 19 / 19 unit tests passed |
| 8 | Planted the reported bug (Next drops the answer unless marked) to prove the tests catch it | Unit: 3 failed. Browser: 14 failed ("1 / 35"). Code restored |
| 9 | Existing suites: `e2e_smoke.py`, `e2e_release.py`, `check-release.js` | 63 / 63, 30 / 30, READY |

**Conclusion:** no defect found in answer saving. Code review: "Mark for review" only toggles `marked[qid]`; nothing in the code reads the screen to save an answer, so marking cannot make an answer count. Root cause of the report is still open — see the pull request for what is needed to reproduce it.
**Side effect:** check 3 added one exam attempt to the owner's saved progress. The quiz record (attempts, best, latest) was restored. Per-section scores still show that test run until the next quiz is finished.

## Run 7 — 2026-12-11 — post-deployment smoke test on the live website
**URL:** https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/ (GitHub Pages, `main` / `/docs`, merge commit `9132c3b`)
**Environment:** Google Chrome 157 on macOS (the owner's own browser). The test was a script run in the live page. The tester's saved study progress was backed up before the run and restored after it (confirmed).
**Why in the owner's browser:** the automated test environment cannot reach github.io, so the Playwright suites cannot run against the live site.

| # | Check (live site) | Test case | Result |
|---|---|---|---|
| 1 | All 13 site files load (HTTP 200) over HTTPS at the project URL | TC-DEP-001 | Passed |
| 2 | Home: title, subtitle, owner name, GitHub link, CTFL name, Syllabus v4.0.1 | TC-NAV-001 | Passed |
| 3 | Home: release note says Chapter 01 is available and Chapters 02–06 are Coming Soon | TC-CNT-006 | Passed |
| 4 | Home: exam split 8/6/4/11/9/2 = 40 with its official source | TC-CNT-002 | Passed |
| 5 | Home: Official Sample Exams A–D (40 q, 26/40, 34/40), all Coming Soon; 160 questions total | TC-CNT-006 | Passed |
| 6 | No reviewer labels on Home or Chapter 01 | TC-CNT-005 | Passed |
| 7 | Menu has 16 items | TC-NAV-002 | Passed |
| 8 | Internal link crawl: 27 routes (16 menu pages, 5 lessons, 6 quiz links), none broken | TC-LNK-001 | Passed (on re-run, see note) |
| 9 | External links open in a new tab with `rel="noopener"` | TC-LNK-001 | Passed |
| 10 | Chapters 02–06 Coming Soon on their pages and in the menu | TC-CNT-001 | Passed |
| 11 | Practice Exams: 5-step roadmap, 4 official cards Coming Soon | TC-CNT-007 | Passed |
| 12 | Lessons 1.1–1.5: all parts, printed page (15–16, 16–17, 17–18, 18–21, 21–23), no reviewer text | TC-CNT-003 | Passed |
| 13 | Lesson quiz buttons open 6 / 6 / 7 / 10 / 6 questions | TC-REL-004 | Passed |
| 14 | Quizzes page: 35 verified questions, open **without Reviewer Mode** | TC-QZ-006 | Passed |
| 15 | Public quiz has 35 questions | TC-REL-006 | Passed |
| 16 | Study Mode, all 35 correct: green, "Correct!", every option explained, section and page shown; score 35 / 35 (100%) | TC-REL-001, TC-QZ-003 | Passed |
| 17 | Study Mode, all 35 wrong: red on the pick, right answer green; 0 / 35; Review mistakes lists 35 | TC-REL-002, TC-QZ-008 | Passed |
| 18 | Exam Mode: no answers before submit; 18 / 35; grid 18 green / 17 red | TC-REL-003 | Passed |
| 19 | Progress: lesson completion, 3 attempts, best 35 / 35; reset Cancel keeps data, Confirm clears it | TC-PR-001, TC-PR-002 | Passed |
| 20 | Phone width 375 px (in-page frame): menu behind the Menu button; no sideways scroll on 7 views | TC-UI-001 | Passed |
| 21 | No JavaScript errors during the run | TC-GEN-001 | Passed |

**Result: 21 of 21 checks passed. All 35 verified questions are publicly accessible.** No product bugs found.

Note on check 8: in the first pass the crawl reported `#/home` as broken. The cause was the test script, not the site. To re-open a page that was already showing, the script briefly opened a dummy address, then read that dummy page's "Page not found" heading. The script was fixed and the crawl re-run: 27 of 27 routes loaded with the right heading.

Still not tested on the live site: Safari, Firefox, Edge, real phones and tablets, screen readers, and whether external sites respond (see "Known manual testing limitations" below).

## Run 6 — 2026-12-11 — final release check for v1.0 (Chapter 01)
Changes tested: homepage release note now says Chapter 01 is available; README "Start here" link. No feature or design changes.

| Suite | Checks | Passed | Failed |
|---|---|---|---|
| Release readiness (`node tools/check-release.js`) | 13 checks | 13 OK | **READY**, 0 blockers |
| Unit (`npm test`) | 14 tests | 14 | 0 |
| Browser smoke (`tests/e2e_smoke.py`) | 63 checks | 63 | 0 |
| Browser release (`tests/e2e_release.py`) | 30 checks | 30 | 0 |
| Manual test cases | 9 | — | 9 Not run |

Confirmed in this run: all 35 verified questions open without Reviewer Mode (TC-REL-006); Chapters 02–06 Coming Soon on their pages and in the menu (TC-CNT-001); Official Sample Exams A–D Coming Soon (TC-CNT-006, TC-CNT-007); homepage says Chapter 01 is available (TC-CNT-006). No product bugs found.
Release decision: owner approved the content verification report and the merge of Pull Request #1 on 2026-12-11.

## Known manual testing limitations (v1.0)

These were **not** tested. They are not marked Passed anywhere.

| Area | What was not tested | Why | Test case |
|---|---|---|---|
| Browsers | Safari, Firefox, Edge | Automated tests ran in Google Chrome only (headless on Linux; the live check in Chrome on macOS) | — |
| Real devices | iPhone, Android phone, tablet | Only phone and desktop *sizes* were tested in Chrome (375 × 740 and 1280 × 900) | TC-UI-002, TC-UI-003 |
| Opening by double-click on a Mac | `docs/index.html` opened from disk in Safari or Chrome on macOS | Tested with `file://` in Chrome on Linux only (TC-GEN-002) | TC-GEN-003 |
| Screen readers | VoiceOver, NVDA | No screen reader in the test environment. Keyboard-only use was tested (TC-A11Y-001, TC-A11Y-002) | TC-A11Y-003 |
| External links | istqb.org, glossary.istqb.org, ASTQB, AT*SQA, GitHub issue templates | The test environment could not reach these sites. Links are checked for format and `rel="noopener"` only | TC-LNK-002 |
| Timer color | Timer turns red in the last minute | Not automated | TC-QZ-011 |
| Active menu highlight | Current menu item looks highlighted | Checked in code (`aria-current`), not looked at by a person | TC-NAV-003 |
| Broken question data in the browser | A malformed question file loaded in the page | Validation is unit-tested (TC-QZ-012); the page behavior is not | TC-QZ-013 |
| Live website | — | ✅ Done in run 7 (Chrome on macOS): 21 of 21 post-deployment checks passed | TC-DEP-001 |
| Official glossary | Glossary terms against glossary.istqb.org | The official glossary was not provided; terms were checked against the syllabus only | — |

## Run 5 — 2026-12-11 — after content verification
Changes tested: Chapter 01 content verified against the official Syllabus v4.0.1 and Exam Structures & Rules Tables v1.21 (see [content verification report](content-verification-report.md)). 6 LO wordings, 54 lesson edits, 11 question corrections, page numbers added, Chapter 01 released from reviewer preview.

| Suite | Checks | Passed | Failed |
|---|---|---|---|
| Unit (`npm test`) | 14 tests | 14 | 0 |
| Browser smoke (`tests/e2e_smoke.py`) | 63 checks | 63 | 0 |
| Browser release (`tests/e2e_release.py`) | 30 checks | 30 | 0 |
| Release readiness (`node tools/check-release.js`) | 13 checks | 13 OK | **READY**, 0 blockers |
| Manual test cases | 9 | — | 9 Not run |

Tests updated for the verified state (they now check the verified behavior instead of the draft behavior): TC-CNT-003 (lesson shows printed page), TC-CNT-005 (no reviewer labels once verified), TC-QZ-001 (feedback shows page 15), TC-QZ-006 and TC-QZ-014 (a test-only Draft question proves Draft content stays hidden). New: TC-VER-001 (unit) and TC-REL-006 (real public view, previously Blocked).
No product bugs found in run 5.

## Run 4 — 2026-12-11 — release testing for v1.0
Changes tested: 25 new Chapter 01 questions (35 total), lesson-level release switch, release readiness checker, README "Start Learning" section.

| Suite | Checks | Passed | Failed |
|---|---|---|---|
| Unit (`npm test`) | 13 tests | 13 | 0 |
| Browser smoke (`tests/e2e_smoke.py`) | 60 checks | 60 | 0 |
| Browser release (`tests/e2e_release.py`) | 24 checks | 24 | 0 |
| Release readiness (`node tools/check-release.js`) | — | — | **NOT READY: 10 blockers** (expected: content not verified yet) |
| Manual test cases | 10 | — | 9 Not run, 1 Blocked |

Release checklist (what was actually executed):
- Navigation and internal links: crawled 21 pages from Home, none broken. Repo file links all exist.
- Every Chapter 01 quiz: all 35 questions answered right and wrong in Study Mode, all 35 in Exam Mode, and the quiz button on all 5 lessons.
- Scoring and explanations: 35/35, 0/35, and 18/35 all correct. Every option of every question shows its explanation.
- Mobile: 375 px phone, 8 views, no sideways scroll.
- Progress tracking: lesson completion, attempts, latest and best scores, reset.
- Unfinished chapters: Chapters 02–06 show Coming Soon on their pages and in the menu.
- Visitor view after verification: checked by simulation only (TC-REL-005). The real release (TC-REL-006) is Blocked until content is verified.

No product bugs found in run 4. Four problems were in the new test scripts and were fixed in the tests: a wrong guess of the number of repo links (7, not 8), reopening the same URL (the browser does not reload it), reading the old page heading before the new page loaded (timing race), and counting hidden explanation text from the mode-picker screen.

## Run 3 — 2026-12-11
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
See "Known manual testing limitations (v1.0)" above.
