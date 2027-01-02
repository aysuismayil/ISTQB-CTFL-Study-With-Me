# Test Execution Report

**Build:** branch `feature/github-pages-site` (not merged to `main`, GitHub Pages not turned on)
**Environment:** Linux, Node.js 22, Python `http.server`, Playwright with Google Chrome (headless). Viewports 1280 × 900 and 375 × 740.
**Rule:** only executed test cases are marked Passed. Manual test cases that were not run stay **Not run**.

## Run 18 — 2027-01-01 (current) — AI-assisted release of all six chapters and three mock exams

**Approved by:** Aysu Ismayilzada, project owner (not as an independent content reviewer). **Independent coach approval:** 0 of 352 items.

| # | Check before the merge | Result |
|---|---|---|
| 1 | Release check | Ready: 6 chapters, 210 practice questions, 3 mock exams |
| 2 | Unit tests | 104 passed |
| 3 | Question checker, 330 questions | 0 errors |
| 4 | Browser tests in Chromium, Firefox and WebKit, and two release rehearsals | All have to pass in the pull request before it is merged |

The check of the live site after the deployment is in the GitHub Actions run of the workflow.

## Run 17 — 2027-01-01 — content corrections from the coach

| # | Check | Result |
|---|---|---|
| 1 | Lesson 2.2, acceptance testing | Only the level was explained. Now all six main forms are there (syllabus p. 29) |
| 2 | Lesson 2.2, non-functional testing | Only three examples were there. Now all eight characteristics, with the official names (pp. 29–30) |
| 3 | Lesson 3.2, walkthrough | Individual preparation before it is optional (p. 36) |
| 4 | Lesson 4.2, equivalence partitioning | One test per partition gives partition coverage, not complete testing. The smallest number of Each Choice tests needs possible combinations (p. 40) |
| 5 | Lesson 5.1, additional coverage | **A mistake was fixed.** T1 (2 requirements) was before T3 (3 requirements). The order is now T3, T1, T2 (p. 50). New test TC-CALC-005 calculates the table |
| 6 | Related questions | CH02-Q013 is now about the forms of acceptance testing. Clearer wording in CH02-Q036, CH03-Q032, CH05-Q014, M1-Q20, M2-Q20 and M2-Q37. No answer letter changed |
| 7 | All lessons of Chapters 04–06 read again | No other mistake found |
| 8 | Review status on the site | Each open chapter, lesson and mock exam says that it is unofficial and AI-assisted, and that no independent reviewer has approved it. Each answer has a link to report a mistake |
| 9 | Release option "AI-assisted" | Rehearsed on a copy. All tests passed. It does not add a coach approval |

**Why the earlier checks missed item 5:** the tests calculated the numbers in the lessons, but not this table. The reading with AI support did not find it. A reading by a person is still important.

Independent approval: still **0 of 352 items**.

## Run 16 — 2027-01-01 — clarifications after the coach check

| # | Check | Result |
|---|---|---|
| 1 | CH04-Q006 | Now says that all four events can be attempted in each state, also in Ended. The answer is the same: 10 |
| 2 | CH04-Q011 | Now names the two invalid partitions. The answer is the same: 50% |
| 3 | M3-Q19 | Now has a table with the partitions for the length and for the characters. The answers are the same |
| 4 | M3-Q22 | **A mistake was fixed.** The old answer "insert, third wrong" was not possible with a PIN counter. The question now explains the counter, and the right answer is "insert, wrong, wrong, third wrong". The test counts the PINs too |
| 5 | Page reference of FL-4.2.4 questions | 41–42 in all of them. The coverage criteria are on page 42 |
| 6 | FL-5.1.2 on the Learning Objective Coverage page | 2 practice questions and study notes. New test TC-CNT-010 |
| 7 | Answers of the mock exams before submitting | Not on the page: no marks, no explanations, no steps. The test now reads the whole page for each of the 120 questions. The data files of a public static site can still be opened by someone who looks for them |
| 8 | Document with all 22 lessons | Made from the data files of the site. All lesson texts are in it |

Independent approval: still **0 of 352 items**. The coach confirmed the structure of the mock exams, not the content.

## Run 15 — 2027-01-01 — official exam rules and the live site

| # | Check | Result |
|---|---|---|
| 1 | Newest official documents on the ISTQB page | Syllabus v4.0.1, Exam Structures and Rules v1.2, Tables v1.21 |
| 2 | Mock exams compared with the groups of learning objectives in Tables v1.21 | **Failed.** The numbers per chapter and K-level were right, but 18 group rules were not met. Missing required objectives: FL-1.5.2 in Mock Exam 1, FL-5.4.1 in Mock Exam 2, FL-1.3.1, FL-4.1.1 and FL-5.1.7 in Mock Exam 3 |
| 3 | Correction: 13 questions replaced or moved to another exam. The other 107 did not change | All 29 groups are right in all three exams. The new test TC-MOCK-016 checks this |
| 4 | FL-5.1.2 | Not required in each exam, see the [mock exam plan](mock-exam-plan.md) |
| 5 | M1-Q06 was too close to CH01-Q023 | Replaced |
| 6 | Pull request #24 on the live site | The slow page does not replace the next page. Older progress and sync still work in a real account |

**Why Run 14 missed it:** the test checked only the numbers per chapter and K-level.

## Run 14 — 2027-01-01 — release candidate: six chapters and three mock exams

**Scope:** draft branch only. Nothing in this run is published.

| # | Check | Result |
|---|---|---|
| 1 | All 210 practice questions, 22 lessons and 120 mock exam questions read and compared with Syllabus v4.0.1, with AI support | Done. This is not an independent approval |
| 2 | Independent coach approval | **0 of 352 items** |
| 3 | K3 questions with numbers, tables or diagrams | 29 practice and 19 mock exam questions are solved again by a test, all options checked. The others (4 and 5) need judgment and a coach |
| 4 | Question checker, 330 questions | 0 errors. Open flags: only "a coach has not approved this question yet" |
| 5 | Mock Exams 1–3 | 40 questions each, 8/6/4/11/9/2, 8 K1, 24 K2, 8 K3. 63 of 64 learning objectives. The practice questions cover all 64 |
| 6 | Unit tests | 100 passed |
| 7 | Browser tests in Chromium, Firefox and WebKit: smoke 72, release 29, answer saving 26, question bank 43, figures 512, mock exams 79, navigation 8, design, accounts and sync | Passed |
| 8 | Release rehearsal: everything released in a copy, all tests run there | Passed |
| 9 | Progress saved with the published version, then opened with the release candidate | The saved data is the same |
| 10 | Accessibility scan (axe-core, WCAG 2.1 A and AA), 132 page views, light and dark, desktop and phone size | 0 violations after one fix: wide tables on a phone can now be scrolled with the keyboard |
| 11 | 14 public pages compared with the live version, light and dark, desktop and phone size | 13 are the same. The coverage page now shows the draft numbers of Chapters 04–06 |

**WebKit sometimes does not report the end of loading.** Three WebKit runs stopped for 30 seconds while a page was reloaded, each time in a different place. In 1,500 reloads, the "load" event was missing 11 times. The page was shown each time, and a quiz and the glossary worked each time. So visitors are not blocked. The WebKit tests now wait for the content of the page and not for this event. The reason inside WebKit is not known. A plain page without the code of the site did not show it in 320 reloads.

**Test server.** The standard Python server has only 5 places in its queue and dropped connections in a load test. `tests/serve.py` has a longer queue. This was a different problem, it did not solve the one above.

**Firefox and the accounts test.** Firefox reports a message about a busy lock that supabase-js handles itself. The test ignores only this message, and a new check in all browsers finds errors that nobody handles.

**Not tested**
- Real Google sign-in, real emails and the real database. The accounts test uses simulated answers, and no real user data was touched.
- Real phones, the real Safari app and Edge. WebKit is the engine of Safari, but not the same program.
- A real screen reader.
- The real difficulty of the mock exams. Nobody has taken them with a timer yet.

**Still needed:** the independent coach review. See the [release guide](release-guide.md).

## Run 13 — 2027-01-01 — content audit and drafts for Chapters 04 to 06

**Scope:** draft branch only. Nothing in this run is published.

| # | Check | Result |
|---|---|---|
| 1 | All 120 questions of Chapters 01–03 read again and compared with Syllabus v4.0.1 | 30 questions rewritten (stem, options or both). 38 questions got a better explanation. IDs, learning objectives and answer letters did not change |
| 2 | Flags from Run 10 (9 left for the coach) | 0 left. Only the "human review" notes are open |
| 3 | Chapter 06 | 7 of 10 questions changed. All tool types, benefits and risks are in the lessons |
| 4 | Chapters 04 and 05 | 40 questions and 5 lessons each |
| 5 | 32 K3 questions | 27 solved again by a test from the raw data, all options checked. 5 need judgment and a coach |
| 6 | Unit tests | 70 passed |
| 7 | Browser tests: smoke 69, release 30, answer saving 26, question bank 43, figures 482, mock exam 27, design, accounts and sync | Passed |
| 8 | Accessibility scan (axe-core, WCAG 2.1 A and AA), 12 pages in light and dark mode | 0 violations. This does not replace a test with a real screen reader |
| 9 | Official Sample Exams A–D | Used for structure and difficulty only |
| 10 | 32 terms compared with the ISTQB Glossary V4.8.2, for example boundary value, test charter, risk level, severity, test control, ATDD | They agree. "Configuration management" and "baseline" could not be opened there, so they were compared with the syllabus only |

**Not tested**
- Real Google sign-in and real emails. The accounts test uses simulated answers, and no real user data was touched.
- Safari, Firefox, Edge and real phones. The phone tests use a phone-sized window in Chromium.
- A real screen reader.

**Still needed:** an independent coach review of 114 questions in Chapters 01–03 with new wording or explanations, and of all 90 drafts.

## Run 12 — 2026-12-28 — tables, diagrams and draft questions

| # | Check | Result |
|---|---|---|
| 1 | Unit 37, smoke 69, release 30, answer saving 26, question bank 43, figures 85, design, accounts and sync | Passed |
| 2 | Question checker, 136 questions (120 public, 16 drafts) | 0 errors |
| 3 | Ten public pages compared with the published version, desktop and phone | Nine are the same. The coverage page now shows the draft numbers |
| 4 | Problem found on the phone: the diagram and the names of the rules were cut off | Fixed. The diagram fits the screen, and the first column stays in view |

**Still needed:** a coach review of all 16 drafts.

## Run 11 — 2026-12-28 — weekly live-site check failed

The first weekly check of the live site failed in one test, TC-ACC-007 ([run 5](https://github.com/aysuismayil/ISTQB-CTFL-Study-With-Me/actions/runs/52390714885)). All local browser tests in the same run passed. The website was correct. The test had a timing mistake, see BUG-006.

After the fix, the full set passed on a local copy. The question bank test also passed 3 times on a copy with slow data files. When the saved result was removed on purpose, the test failed, as it should.

## Run 10 — 2026-12-27 — review flags and coach pack

| # | Check | Result |
|---|---|---|
| 1 | 17 flags from Run 9 checked one by one | 8 solved by changing questions. 9 stay, with a reason in the list below |
| 2 | Learning objectives with only one question (FL-1.2.2, 1.4.2, 1.4.5) | Now two questions each. CH01-Q011, Q036 and Q038 moved to them from topics with many questions |
| 3 | Right answer is the longest option in Chapter 02 | Was 17 of 40. Eight answers are now shorter |
| 4 | Terms compared with the ISTQB Glossary | debugging, quality assurance, confirmation testing, regression testing, failure, test log, system integration testing, maintenance testing, impact analysis: they agree |
| 5 | Structure compared with official Sample Exams A–D | One answer with four options, or two answers with five. Most questions have options of similar length |
| 6 | Status labels | The site said "Reviewed" and "verified". It now says "Coach review pending" |
| 7 | Unit 33, smoke 69, release 30, answer saving 26, question bank 43, design, accounts and sync | Passed |

**Flags that stay for the coach**
- CH01-Q023, Q027: the right answer is the official name of a principle or an activity, so its length cannot change.
- CH01-Q018, Q034, CH02-Q039, CH03-Q012, Q023, Q025: short questions, but each one needs a choice between similar ideas.
- CH03-Q011: similar words to Q012. One asks for a difference, the other for something in common.

**Still needed:** an independent review. 54 questions have new wording. See the [coach review pack](coach-review/).

## Run 9 — 2026-12-26 — content review of Chapters 01–03

**Scope:** all 120 questions read one by one. Facts compared with ISTQB CTFL Syllabus v4.0.1, sections 1.1 to 3.2.

| # | Check | Result |
|---|---|---|
| 1 | Right answers agree with the syllabus | No wrong answer found |
| 2 | Explanations teach something | 19 explanations in Chapter 02 only repeated the answer. Rewritten |
| 3 | No repeated questions | 5 questions were almost the same as another one (CH01-Q036, Q037, Q038, CH02-Q031, Q039). Replaced |
| 4 | Wrong options are realistic, and the right one gives no clue | 51 questions improved: 16 in Chapter 01, 34 in Chapter 02, 1 in Chapter 03 |
| 5 | Calculations | Chapters 01–03 have none. The checker is ready for Chapters 04 and 05 |
| 6 | Quality checker | 0 errors, 68 flags |
| 7 | Unit 31, smoke 69, release 30, answer saving 26, question bank 43, design, accounts and sync | Passed |

**Still needed:** a person must confirm the 51 changed questions. They are in [question-review-report.md](question-review-report.md).

## Run 8 — 2026-12-26 — question bank audit

**Where:** local server, Chromium (automated). Screens: 1280×900 and 390×844.

| # | Check | Test cases | Result |
|---|---|---|---|
| 1 | Bank: 120 public questions, 120 unique IDs, 120 unique texts, no invalid questions | TC-BANK-001 | Passed |
| 2 | Coverage: every learning objective in Chapters 01–03 (32 of 64) has at least one question. K-levels match the syllabus list | TC-VER-001, bank script | Passed |
| 3 | Correct answers are spread over A–D in every chapter | TC-BANK-002 | Failed for Chapter 02 (BUG-005), passed after the fix |
| 4 | README numbers match the question files | TC-BANK-003 | Passed |
| 5 | Home cards show Learning Objectives, Official Exam Questions and Available Practice Questions | TC-MET-001, 002 | Passed |
| 6 | All 120 questions open, take an answer and show an explanation for every option | TC-ACC-001, 005 | Passed on both screens |
| 7 | Study Mode and Exam Mode scores are right, results are saved, older results stay | TC-ACC-002, 003, 004, 007 | Passed |
| 8 | Regression: unit 24, smoke 69, release 30, answer saving 26, design, accounts and sync | existing suites | Passed |

**Notes**
- The accounts test uses simulated login and database responses. Real Google sign-in and email were not tested in this run.
- `e2e_design.py` and `e2e_accounts.py` failed at first because they expected old chapter and lesson counts. They now read the counts from the data.
- Open improvement: the correct answer is the longest option in 18 of 40 questions in Chapter 01 and 21 of 40 in Chapter 02. This can give a hint. New wording needs a content review, so nothing was changed.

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

### BUG-005 — Chapter 02 answers were easy to guess by letter
- **Severity / Priority:** Medium / Medium
- **Found by:** question bank audit, run 8
- **Steps:** count the correct letters in the Chapter 02 quiz.
- **Actual result:** A was correct in 22 of 40 questions and D in none.
- **Expected result:** correct answers are spread over A, B, C and D.
- **Fix:** changed the order of the options (10 correct answers per letter). Question text, option text, right answers and explanations are the same. Saved results keep only scores, so they are not affected.
- **Retest:** TC-BANK-002 and TC-ACC-001 to 007 passed. **Status: Fixed and verified.**

### BUG-006 — TC-ACC-007 checked the page too early (test bug)
- **Severity / Priority:** Low for users, High for the weekly check
- **Found by:** weekly live-site check, run 11
- **Steps:** save a quiz result, open My Progress on a slow connection, and check the page at once.
- **Actual result:** the test waited for any `h2`. Home already has one, so the test could read Home before My Progress opened. On a slow copy it failed 3 times out of 3. The saved result was on the page a moment later every time.
- **Expected result:** the test waits for My Progress and then checks the saved result.
- **Fix:** the test waits for `#progress-table`. It now looks for the full result in both the latest and best score rows, not only for "31". No website code or user data was changed.
- **Retest:** passed on a normal and a slow local copy. **Status: Fixed. The live check runs after the merge.**

### BUG-007 — A slow page replaced the page that the user opened next
- **Severity / Priority:** Medium / Medium
- **Steps:** use a slow connection. Open My Progress. Before it has loaded, open Official Resources.
- **Actual result:** the address shows Official Resources, but a moment later the page shows My Progress. The same could close a quiz that was just opened.
- **Expected result:** the last page that the user opened stays open.
- **Fix:** each page visit has a number. Data for an old visit is ignored (`app.js`, `load`).
- **Retest:** `tests/e2e_navigation.py` fails without the fix and passes with it. **Status: Fixed.**

## Not run yet (manual)
See "Known manual testing limitations (v1.0)" above.
