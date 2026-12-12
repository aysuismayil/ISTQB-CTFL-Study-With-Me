# Test Cases — Study Website (v0.1)

**Feature under test:** ISTQB CTFL — Study With Me website (`docs/`)
**Last automated run:** 2026-12-11 (run 7, post-deployment smoke test on the live website)

Automation also includes `A-rel` = `tests/e2e_release.py` (release suite).
**Test basis:** Project requirements in the main README and [test plan](test-plan.md)
**Status values:** Passed · Failed · Not run · Blocked
**Rule:** A test case is marked Passed only if it was actually executed. See the [test execution report](test-execution-report.md).

Automation: `A-unit` = `tests/quiz-engine.test.js` · `A-e2e` = `tests/e2e_smoke.py` · `Manual` = needs a person.

| ID | Title | Preconditions | Steps | Expected result | Type | Status |
|---|---|---|---|---|---|---|
| TC-NAV-001 | Homepage shows certification and syllabus | Site is running | 1. Open Home | Title, subtitle, owner name, GitHub link, "ISTQB® Certified Tester Foundation Level (CTFL)" and "Syllabus v4.0.1" are visible | A-e2e | Passed |
| TC-NAV-002 | Every menu item opens a page | Site is running | 1. Click each of the 16 menu links | Each page loads with a heading. No "Page not found" or error page | A-e2e | Passed |
| TC-NAV-003 | Active menu item is highlighted | Site is running | 1. Open Chapter 01 2. Look at the menu | "Chapter 01" link is highlighted and has `aria-current="page"` | Manual | Not run |
| TC-CNT-001 | Chapter status labels | Site is running | 1. Open Chapter 01 2. Open Chapter 03 | Ch 01 shows "Available" and a "not marked complete" note. Ch 03 shows "Coming Soon" and the outline only | A-e2e | Passed |
| TC-CNT-002 | Exam question split | Site is running | 1. Open Home 2. Read "Exam questions per chapter" | 8, 6, 4, 11, 9, 2, total 40, plus a "Not verified yet" note | A-e2e | Passed |
| TC-CNT-003 | Lesson has all 9 parts | Site is running | 1. Open lesson 1.3 | LOs, explanation, example, terms, mistakes, exam tips, syllabus reference, page status, "Start Practice Quiz" button | A-e2e | Passed |
| TC-CNT-005 | Reviewer labels follow verification status | Run 2–4: Chapter 01 not verified. Run 5: verified | 1. Open Home 2. Open Chapter 01 3. Open a lesson | Not verified: "Reviewer preview — not verified" labels shown (Passed in runs 2–4). Verified: no reviewer labels or warnings (Passed in run 5) | A-e2e | Passed |
| TC-CNT-006 | Home: Final Exam Preparation section | Site is running | 1. Open Home 2. Scroll past the six chapters | Section "Final Exam Preparation — Official ISTQB Sample Exams" comes after the chapters, with the given intro, 4 cards (A–D) each showing 40 questions, 60 minutes, 26/40 (65%), 34/40 (85%), Status: Coming Soon. Total 160 official practice questions. Official vs. original quizzes explained. Release plan note shown | A-e2e | Passed |
| TC-CNT-007 | Practice Exams page shows the preparation roadmap | Site is running | 1. Open Practice Exams | 5 steps: learn chapters → chapter quizzes (unofficial) → 4 official sample exams (160 questions) → review mistakes → readiness check. Official vs. original explained | A-e2e | Passed |
| TC-CNT-008 | No official questions or answer keys stored | — | 1. Run unit tests | Sample exam data holds only name, size, time, scores, status, and link. No questions or answers. Official exams are not quiz sets | A-unit | Passed |
| TC-CNT-004 | Coverage matrix lists every LO | Site is running | 1. Open Learning Objective Coverage | One row per learning objective in `syllabus.json` (64 rows) | A-e2e | Passed |
| TC-QZ-001 | Correct answer selection (Study Mode) | Reviewer preview on (`?review=1`) | 1. Start Ch 01 quiz in Study Mode 2. Pick C on Q1 3. Submit | Option C turns green, "Correct!" feedback, explanation for every option, section and page status shown | A-e2e | Passed |
| TC-QZ-002 | Incorrect answer selection | Same as above | 1. On Q2 pick A 2. Submit | A turns red, correct option B turns green, "Not quite." feedback | A-unit, A-e2e | Passed |
| TC-QZ-003 | Score calculation, no double counting | Study Mode started | 1. Submit Q1 (right) and Q2 (wrong) 2. Go back to Q1 3. Try to change the answer | Score stays 1 / 2. Q1 inputs are locked | A-unit, A-e2e | Passed |
| TC-QZ-004 | Multiple-answer question | Study Mode, Q8 | 1. Pick one option 2. Pick a second 3. Try a third 4. Submit | "Select TWO answers." shown. Submit disabled until exactly 2 picked. A third pick is not allowed. Both correct options turn green | A-unit, A-e2e | Passed |
| TC-QZ-005 | Study results count only submitted answers | Submit 3 of 10, then Finish | 1. Click Finish quiz | Result is "2 / 3", with a note that only submitted answers count | A-e2e | Passed |
| TC-QZ-006 | Only verified questions are public | Reviewer preview off | 1. Open Interactive Quizzes 2. In a test browser, mark one question Draft 3. Open the quiz | Verified quiz is open to visitors. The Draft question is not shown (34 of 35) | A-unit, A-e2e | Passed |
| TC-QZ-007 | Exam Mode hides answers, mark for review | Exam Mode, section 1.3 | 1. Pick an answer 2. Mark for review | No colors or feedback before submit. "Marked for review" badge shows. Question grid shows the mark | A-unit, A-e2e | Passed |
| TC-QZ-008 | Review mistakes | Quiz finished with 1 wrong answer | 1. Click "Review mistakes" | Only the wrong question is listed, with explanations | A-e2e | Passed |
| TC-QZ-009 | Quiz restart | Quiz finished | 1. Click "Restart quiz" | Setup screen shows again. New attempt starts with score 0 | A-e2e | Passed |
| TC-QZ-010 | Timer expiration | Exam Mode, timer 1 minute | 1. Answer 1 of 2 2. Wait until time runs out | Exam submits by itself, "Time is up" message, score 1 / 2 | A-unit, A-e2e (clock fast-forward) | Passed |
| TC-QZ-011 | Timer turns red in last minute | Exam Mode with timer | 1. Wait until under 60 seconds | Timer text turns red | Manual | Not run |
| TC-QZ-012 | Invalid question data is skipped | Edit a question file: bad correct id, 1 option, unknown status, duplicate id | 1. Validate the set | Invalid questions are rejected with clear errors; valid ones still load | A-unit | Passed (unit level only) |
| TC-QZ-013 | Invalid question data in the browser | Put a broken question in the JSON | 1. Open the quiz | Broken question is skipped, warning in console, page does not crash | Manual | Not run |
| TC-QZ-014 | Reviewer preview toggle only in reviewer build | 1) Normal site 2) Build with `SWM_PREVIEW_BUILD = true` | 1. Open Interactive Quizzes on each 2. In the reviewer build, turn preview on, then off | Normal site has no toggle. Reviewer build: ON shows Draft questions with a warning banner, OFF hides them | A-e2e | Passed |
| TC-PR-001 | Progress saving | Fresh browser | 1. Mark lesson 1.1 complete 2. Finish 2 quizzes 3. Open My Progress 4. Reload | Shows 1 / 5 lessons, 2 attempts, latest and best scores, weak topics. Data still there after reload | A-unit, A-e2e | Passed |
| TC-PR-002 | LocalStorage reset | Progress exists | 1. Click Reset 2. Cancel 3. Click Reset 4. Confirm | Cancel keeps data. Confirm clears it (0 / 5) | A-e2e | Passed |
| TC-PR-003 | Corrupt saved data | Put invalid JSON in the LocalStorage key | 1. Open My Progress | Page loads with empty progress, no crash | A-unit | Passed (unit level only) |
| TC-UI-001 | Mobile responsiveness | 375 × 740 phone viewport | 1. Open Home 2. Open menu 3. Start a quiz | Menu is hidden behind a "Menu" button and opens. No sideways scrolling | A-e2e | Passed |
| TC-UI-002 | Tablet layout | 768 × 1024 viewport | 1. Open Home and a lesson | Layout is readable, menu button shown | Manual | Not run |
| TC-UI-003 | Real phone check | iPhone or Android device | 1. Open the GitHub Pages URL 2. Take a quiz | Works with touch, text is readable | Manual | Not run |
| TC-A11Y-001 | Skip link | Fresh page load | 1. Press Tab 2. Press Enter | Skip link gets focus first. Enter moves focus to main content without changing the page | A-e2e | Passed |
| TC-A11Y-002 | Keyboard-only quiz | Study Mode | 1. Use Arrow keys to pick an answer 2. Tab to Submit 3. Press Enter | Answer is selected and submitted with keyboard only | A-e2e | Passed |
| TC-A11Y-003 | Screen reader check | NVDA or VoiceOver | 1. Take a quiz with a screen reader | Question, options, feedback and timer are announced | Manual | Not run |
| TC-LNK-001 | Internal links | Site is running | 1. Open all menu pages 2. Crawl every `#/` link from Home | No internal link leads to "Page not found" (21 pages crawled). External links open in a new tab with `rel=noopener` | A-e2e, A-rel | Passed |
| TC-LNK-003 | Links to repository files | — | 1. Run unit tests | Every repo file the site links to exists (study plan, error log, practice exams, resources, examples, chapter folders, issue templates) | A-unit | Passed |
| TC-LNK-002 | External links | Internet access | 1. Click every link to istqb.org, glossary, GitHub, ASTQB, AT*SQA | All open the right page, no 404 | Manual | Not run |
| TC-GEN-001 | No console errors | Site is running | 1. Run the full e2e suite | No JavaScript errors or failed requests in the console | A-e2e | Passed |
| TC-GEN-002 | Site works when opened by double-click (file://) | No web server | 1. Open `docs/index.html` from disk with `?review=1` 2. Answer Q1 3. Open coverage page | Quiz works and gives feedback, coverage page shows 64 rows, no JavaScript errors | A-e2e (Chrome) | Passed |
| TC-GEN-003 | Double-click on a real Mac | macOS, Safari and Chrome | 1. Unzip 2. Double-click `docs/index.html` 3. Take a quiz | Same as TC-GEN-002 | Manual | Not run |
| TC-DATA-001 | Data files are consistent | — | 1. Run unit tests | Exam split totals 40, LO codes unique, every question links to a known LO, no chapter marked complete, no invented page numbers | A-unit | Passed |
| TC-DATA-002 | Data bundle matches JSON files | — | 1. Run unit tests | `data-bundle.js` holds exactly the same data as `docs/data/*.json` | A-unit | Passed |
| TC-DATA-004 | Chapter 01 question bank | — | 1. Run unit tests | 35 questions: 6/6/7/10/6 per section; every Chapter 01 LO has a question; K-level matches the LO; correct options explained as correct; answers spread over A–D; none marked Verified | A-unit | Passed |
| TC-REL-001 | Every Chapter 01 question, all correct (Study Mode) | Reviewer Mode | 1. Answer all 35 correctly | Each one: green, "Correct!", explanation for every option, section shown. Final 35 / 35 (100%) | A-rel | Passed |
| TC-REL-002 | Every Chapter 01 question, all wrong (Study Mode) | Reviewer Mode | 1. Answer all 35 wrongly 2. Review mistakes | Each one: red on picked, green on right answer. Final 0 / 35. Review mistakes lists 35 | A-rel | Passed |
| TC-REL-003 | Exam Mode scoring with all 35 | Reviewer Mode, no timer | 1. Answer every second question correctly 2. Submit | No answers shown before submit. 18 / 35. Grid 18 green, 17 red. Review mistakes lists 17 | A-rel | Passed |
| TC-REL-004 | Lesson quiz buttons | Reviewer Mode | 1. On each lesson 1.1–1.5 click "Start Practice Quiz" | Quiz for that section with 6, 6, 7, 10, 6 questions | A-rel | Passed |
| TC-REL-005 | Release simulation (visitor view after verification) | Test browser marks content as Verified (fake page 999); files unchanged | 1. Open Home, Chapter 01, lessons, quizzes, progress, Chapter 04 2. Phone size | No reviewer labels or warnings. Page numbers shown. Quiz open without Reviewer Mode (35 questions). Progress works. Chapter 04 still Coming Soon. No sideways scroll on phone | A-rel | Passed |
| TC-REL-006 | Real public view with verified data | Content verified (see verification report) | 1. `node tools/check-release.js` 2. Open Home, Chapter 01, all lessons, coverage, quiz without Reviewer Mode 3. Answer all 35 | Checker says READY. No reviewer labels. Each lesson shows its printed page. Quiz is public with 35 questions. Every feedback panel shows the verified page | A-rel, tool | Passed |
| TC-VER-001 | Learning objectives match the official syllabus | — | 1. Run unit tests | All 64 LO codes, K-levels, wording and pages match `tests/fixtures/ctfl-v4.0.1-learning-objectives.json` (taken from Syllabus v4.0.1). Totals 14 K1 / 42 K2 / 8 K3 | A-unit | Passed |
| TC-DEP-001 | Live website post-deployment smoke test | GitHub Pages on (`main` / `/docs`) | 1. Open https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/ 2. Run the live checks (files, Home, menu, link crawl, Coming Soon labels, lessons, all 35 questions in Study and Exam Mode, progress, phone width) | All site files load over HTTPS. All checks of run 7 pass. All 35 verified questions are open without Reviewer Mode | Script in the owner's Chrome (macOS) | Passed |
