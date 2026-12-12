# Content Verification Report — Chapter 01 Release (v1.0)

**Date:** 2026-12-11
**Scope:** everything the first public release shows: Chapter 01 lessons 1.1–1.5, 35 practice questions, all 64 learning objectives and K-levels, printed page numbers, the exam question split, and the glossary.
**Checked by:** Claude (AI assistant), at the project owner's request, against the official documents below.
**Owner approval:** ⏳ Pending. Pull Request #1 is not merged until Aysu Ismayilzada approves this report.

## 1. Official sources used

| Document | Version / date | Pages used |
|---|---|---|
| ISTQB® Certified Tester Foundation Level Syllabus | v4.0.1, 2024-09-15 | LO lists pp. 14, 24, 32, 38, 47, 58 · Chapter 1 text pp. 14–23 · Appendix B (K-levels) pp. 66–71 · Release notes / errata pp. 72–74 |
| ISTQB® Exam Structures & Rules Tables | v1.21, November 9, 2026 | Overview p. 4 · CTFL v4.0 table pp. 5–6 |

"Printed page" means the page number in the document footer ("Page N of 78"). In this PDF it is the same as the PDF page number.

## 2. How it was checked

1. **Automated cross-checks** (repeatable):
   - All 64 learning objectives were copied into `tests/fixtures/ctfl-v4.0.1-learning-objectives.json` with their source pages. A script confirmed that each code, K-level, and wording appears on its stated syllabus page, and that each K-level matches Appendix B.
   - The unit test `TC-VER-001` now fails if the website's learning objectives ever drift from that reference.
   - The CTFL exam table was read from the Tables PDF and compared with the website data.
2. **Manual review, section by section:** every lesson paragraph, term, common mistake, exam tip, and example in 1.1–1.5, and every question, answer, and option explanation, compared with the matching syllabus section.
3. **Release checks:** `node tools/check-release.js` and all test suites (see section 8).

## 3. Exam question distribution — ✅ Verified, no corrections

Source: Exam Structures & Rules Tables v1.21, pp. 4–6.

| Chapter | Questions | K1 | K2 | K3 | Website |
|---|---|---|---|---|---|
| 1 | 8 | 2 | 6 | 0 | ✅ 8 |
| 2 | 6 | 2 | 4 | 0 | ✅ 6 |
| 3 | 4 | 2 | 2 | 0 | ✅ 4 |
| 4 | 11 | 0 | 6 | 5 | ✅ 11 |
| 5 | 9 | 1 | 5 | 3 | ✅ 9 |
| 6 | 2 | 1 | 1 | 0 | ✅ 2 |
| **Total** | **40** | **8** | **24** | **8** | ✅ 40 |

Also confirmed (p. 4): 40 points, passing score 26 (65%), 60 minutes (75 minutes with +25%). The homepage now names this table as its source.

## 4. Learning objectives and K-levels — ✅ Verified, 6 wording corrections

- **64 learning objectives checked** (14 K1, 42 K2, 8 K3). These totals match the syllabus release notes, p. 74.
- **K-levels:** 64 of 64 already correct. No changes.
- **Codes:** 64 of 64 correct. None missing, none extra.
- **Wording:** 6 objectives still used v4.0 wording. Corrected to v4.0.1, as listed in the syllabus release notes (p. 72):

| LO | Old wording (v4.0) | Corrected (v4.0.1) | Source |
|---|---|---|---|
| FL-1.4.1 | Summarize the different test activities and tasks | Explain the different test activities and related tasks | p. 14 |
| FL-2.1.5 | Explain the shift-left approach | Explain shift left | p. 24 |
| FL-3.1.1 | Recognize types of products that can be examined by the different static test techniques | Recognize types of work products that can be examined by static testing | p. 32 |
| FL-3.1.3 | Compare and contrast static and dynamic testing | Compare and contrast static testing and dynamic testing | p. 32 |
| FL-4.1.1 | Distinguish black-box, white-box and experience-based test techniques | Distinguish black-box test techniques, white-box test techniques and experience-based test techniques | p. 38 |
| FL-5.2.3 | Explain how product risk analysis may influence thoroughness and scope of testing | Explain how product risk analysis may influence thoroughness and test scope | p. 47 |

Each learning objective now stores its source page (`syllabusPage`) in `docs/data/syllabus.json`.

## 5. Chapter 01 lessons — ✅ Verified, corrected

| Lesson | Section | Printed pages | Result |
|---|---|---|---|
| 1.1 What is Testing? | 1.1 | 15–16 | Verified · 6 corrections, 4 additions |
| 1.2 Why is Testing Necessary? | 1.2 | 16–17 | Verified · 10 corrections, 2 additions |
| 1.3 Testing Principles | 1.3 | 17–18 | Verified · 4 corrections, 3 additions |
| 1.4 Test Activities, Testware and Test Roles | 1.4 | 18–21 | Verified · 9 corrections, 8 additions |
| 1.5 Essential Skills and Good Practices in Testing | 1.5 | 21–23 | Verified · 5 corrections, 4 additions |

**Important corrections** (facts that were wrong or out of date):

1. **1.1.2 Debugging:** "diagnose (find the root cause)" changed to "diagnose (find the defect)". The v4.0.1 errata made exactly this change (p. 73).
2. **1.1.2 Debugging:** removed the claim that debugging is defined as a developer task. The syllabus calls it a separate, non-testing activity (pp. 16).
3. **1.2.2 QA vs. testing:** the lesson compared QA with "QC". v4.0.1 compares QA with *testing*. Testing is a major form of QC, alongside formal methods, simulation, and prototyping (p. 17; errata p. 73).
4. **1.4.1 Test design:** design defines test data *requirements*. The test data itself is created in test implementation (p. 19). The lesson text and practical example were corrected.
5. **1.4.3 Testware:** "automated test scripts" changed to "manual and automated test scripts" (p. 20; errata p. 73). Added simulators and service virtualizations.
6. **1.3 Principle 3 (early testing):** reworded to the syllabus reasons: no follow-on defects in later work products, and a lower cost of quality (p. 18).
7. **1.5 Confirmation bias:** the term was explained as "authors can't find their own defects". The syllabus uses it for people struggling to accept test results that disagree with their beliefs (p. 22).
8. **1.2.3 Failure:** now includes "does something it shouldn't", and that some defects never cause a failure (p. 17).
9. **1.3 Absence-of-defects fallacy:** now explained as verification alone not ensuring success, so validation is needed (p. 18).

**Important additions** (syllabus points that were missing):
- 1.1: verification vs. validation (Chapter 1 keywords); the full list of 9 typical test objectives, including evaluating work products (p. 15).
- 1.3: "tests wear out" also notes that repeating tests can be useful, for example automated regression testing (p. 18). Defect clusters are an input for risk-based testing (p. 18).
- 1.4: test analysis also checks the test basis for defects and testability; test completion creates change requests for unresolved defects (p. 19); traceability supports residual-risk evaluation and IT governance (pp. 20–21).
- 1.5: whole team approach comes from Extreme Programming; independence doesn't replace familiarity (pp. 22–23).

<details>
<summary>Full list of all lesson changes</summary>

| Section | Change |
|---|---|
| 1.1 | ADDED: static testing includes reviews and static analysis (syllabus 1.1, p.15) |
| 1.1 | CORRECTED: objectives list was missing 'evaluating work products'; now covers all 9 typical objectives (1.1.1, p.15) |
| 1.1 | ADDED: verification vs. validation, Chapter 1 keywords (1.1, p.15) |
| 1.1 | ADDED: context factors for test objectives (1.1.1, p.16) |
| 1.1 | CORRECTED: removed claim that debugging is defined as a developer task; syllabus defines it as a separate activity (1.1.2, p.16) |
| 1.1 | CORRECTED: diagnosis = finding the defect, not the root cause (v4.0.1 errata, p.73); added who should do confirmation testing (1.1.2, p.16) |
| 1.1 | CORRECTED: wording aligned with 1.1.2 (p.16) |
| 1.1 | CORRECTED: definition (1.1.2, p.16) |
| 1.1 | ADDED: terms verification and validation (1.1, p.15) |
| 1.1 | CORRECTED: 'debugging is a non-testing activity' (1.2.1, p.16) |
| 1.2 | CORRECTED: v4.0.1 compares QA with testing, not with QC (errata p.73); added other QC forms (1.2.2, p.17) |
| 1.2 | CORRECTED/ADDED: QA rationale and scope (1.2.2, p.17) |
| 1.2 | CORRECTED: 'QC uses them' -> 'in testing' (1.2.2, p.17; errata p.73) |
| 1.2 | ADDED: reasons for errors (1.2.3, p.17) |
| 1.2 | CORRECTED: examples aligned with 1.2.3 (p.17) |
| 1.2 | CORRECTED: failure definition and 'some defects never cause failures' (1.2.3, p.17) |
| 1.2 | CORRECTED: wording aligned with 1.2.3 (p.17) |
| 1.2 | CORRECTED: definition (1.2.3, p.17) |
| 1.2 | CORRECTED: 'a major form' (1.2.2, p.17) |
| 1.2 | CORRECTED: wording (1.2.2, p.17) |
| 1.2 | CORRECTED: exam tip (1.2.2, p.17) |
| 1.3 | CORRECTED: principle 3 wording — syllabus reasons are no follow-on defects and lower cost of quality (p.18) |
| 1.3 | ADDED: principle 5 nuance — repeating tests can be useful in automated regression testing (p.18) |
| 1.3 | ADDED: principle 4 Pareto / risk-based input; principle 7 verification + validation (p.18) |
| 1.3 | CORRECTED: principles 1 and 2 aligned with syllabus (pp.17-18) |
| 1.3 | CORRECTED: 'except in trivial cases' (p.18) |
| 1.3 | CORRECTED: definition (p.18) |
| 1.3 | ADDED: exam tip on tests wear out nuance (p.18) |
| 1.4 | CORRECTED: wording (1.4.1, p.18) |
| 1.4 | ADDED: prioritization by risk and evaluating test basis for defects/testability (1.4.1, p.19) |
| 1.4 | CORRECTED: design defines test data REQUIREMENTS; test data itself is created in implementation (1.4.1, p.19) |
| 1.4 | CORRECTED: added test data, manual scripts, environment verification (1.4.1, p.19) |
| 1.4 | ADDED: anomaly analysis (1.4.1, p.19) |
| 1.4 | ADDED: change requests for unresolved defects; milestones (1.4.1, p.19) |
| 1.4 | CORRECTED: wording (1.4.1, p.18) |
| 1.4 | ADDED: what the context factors affect (1.4.2, p.20) |
| 1.4 | CORRECTED: 'manual and automated test scripts' (v4.0.1 errata p.73); full list (1.4.3, p.20) |
| 1.4 | CORRECTED: wording (1.4.3, p.20) |
| 1.4 | ADDED: risks; purpose (1.4.4, p.20) |
| 1.4 | ADDED: residual risk, IT governance (1.4.4, pp.20-21) |
| 1.4 | ADDED: Agile note (1.4.5, p.21) |
| 1.4 | CORRECTED: added postconditions (ISTQB glossary term definition) |
| 1.4 | CORRECTED: definition (1.4.3, p.20) |
| 1.4 | ADDED: exam tip detail (1.4.3, p.20) |
| 1.4 | CORRECTED: example — test data created in implementation, inputs chosen in design (1.4.1, p.19) |
| 1.5 | ADDED: thoroughness, methodical (1.5.1, p.21) |
| 1.5 | ADDED: confirmation bias context (1.5.1, p.22) |
| 1.5 | ADDED: XP origin, shared workspace (1.5.2, p.22) |
| 1.5 | CORRECTED: benefits aligned with 1.5.2 (p.22) |
| 1.5 | ADDED: familiarity note; benefit wording (1.5.3, pp.22-23) |
| 1.5 | CORRECTED: example aligned with 1.5.3 (p.22) |
| 1.5 | CORRECTED: syllabus uses confirmation bias for accepting test results, not for authors testing their own work (1.5.1, p.22) |
| 1.5 | CORRECTED: definition (1.5.3, p.22) |
| 1.5 | CORRECTED: definition (1.5.2, p.22) |

</details>

## 6. Practice questions — ✅ 35 Verified, 11 corrected

- **35 of 35 checked.** For each one: the correct answer, every option explanation, the learning objective, the K-level, and the printed page.
- **Correct answers:** 35 of 35 confirmed by the syllabus. No answer key changes were needed.
- **Learning objectives:** 34 of 35 matched. CH01-Q012 did not test its learning objective (FL-1.1.1, typical test objectives), so it was rewritten.
- **K-levels:** 35 of 35 match their learning objective's K-level in the syllabus.
- **Sections:** 1.1: 6 · 1.2: 6 · 1.3: 7 · 1.4: 10 · 1.5: 6 = 35. Every Chapter 1 learning objective has at least one question.
- All 35 are now `reviewStatus: "Verified"` with `syllabusPage`, `kLevelVerified: true`, and a review note.

| Question | What changed (with official source) |
|---|---|
| CH01-Q001 | CORRECTED: debugging is a non-testing activity (1.2.1, p.16) |
| CH01-Q002 | CORRECTED: diagnosis = finding the defect (1.1.2, p.16; errata p.73) · CORRECTED: who does confirmation testing (1.1.2, p.16) |
| CH01-Q004 | CORRECTED: wording (1.2.2, p.17) |
| CH01-Q011 | CORRECTED: debugging is not defined as a developer task (1.1.2, p.16) |
| CH01-Q012 | REWRITTEN: question did not test its LO FL-1.1.1; now asks which test objective a review supports (1.1.1, p.15) |
| CH01-Q014 | CORRECTED: 'diagnose the root cause' -> 'diagnose (find the defect)' in the options and explanation (1.1.2, p.16; errata p.73) |
| CH01-Q019 | CORRECTED: wording (1.3, p.18) |
| CH01-Q020 | CORRECTED: syllabus reasons for early testing (1.3, p.18) |
| CH01-Q022 | CORRECTED: verification vs validation (1.3, p.18) |
| CH01-Q024 | CORRECTED: design defines test data REQUIREMENTS; data is created in implementation (1.4.1, p.19) · CORRECTED: question wording "test data" -> "inputs" (1.4.1, p.19) |
| CH01-Q025 | CORRECTED: design defines test data requirements; implementation creates the test data (1.4.1, p.19) |

<details>
<summary>All 35 questions with verified references</summary>

| Question | Section | LO | K | Correct | Printed page |
|---|---|---|---|---|---|
| CH01-Q001 | 1.1.1 | FL-1.1.1 | K1 | C | 15 |
| CH01-Q002 | 1.1.2 | FL-1.1.2 | K2 | B | 16 |
| CH01-Q003 | 1.2.3 | FL-1.2.3 | K2 | C | 17 |
| CH01-Q004 | 1.2.2 | FL-1.2.2 | K1 | A | 17 |
| CH01-Q005 | 1.3 | FL-1.3.1 | K2 | B | 18 |
| CH01-Q006 | 1.3 | FL-1.3.1 | K2 | C | 18 |
| CH01-Q007 | 1.4.1 | FL-1.4.1 | K2 | B | 19 |
| CH01-Q008 | 1.4.4 | FL-1.4.4 | K2 | A, C | 20–21 |
| CH01-Q009 | 1.5.3 | FL-1.5.3 | K2 | B | 23 |
| CH01-Q010 | 1.5.2 | FL-1.5.2 | K1 | C | 22 |
| CH01-Q011 | 1.1.1 | FL-1.1.1 | K1 | D | 15 |
| CH01-Q012 | 1.1.1 | FL-1.1.1 | K1 | A | 15 |
| CH01-Q013 | 1.1.2 | FL-1.1.2 | K2 | D | 16 |
| CH01-Q014 | CORRECTED: 'diagnose the root cause' -> 'diagnose (find the defect)' in the options and explanation (1.1.2, p.16; errata p.73) |
| CH01-Q015 | 1.2.1 | FL-1.2.1 | K2 | B | 16 |
| CH01-Q016 | 1.2.1 | FL-1.2.1 | K2 | D | 17 |
| CH01-Q017 | 1.2.3 | FL-1.2.3 | K2 | A | 17 |
| CH01-Q018 | 1.2.3 | FL-1.2.3 | K2 | C | 17 |
| CH01-Q019 | 1.3 | FL-1.3.1 | K2 | D | 18 |
| CH01-Q020 | 1.3 | FL-1.3.1 | K2 | B | 18 |
| CH01-Q021 | 1.3 | FL-1.3.1 | K2 | C | 18 |
| CH01-Q022 | 1.3 | FL-1.3.1 | K2 | D | 18 |
| CH01-Q023 | 1.3 | FL-1.3.1 | K2 | A | 17 |
| CH01-Q024 | 1.4.1 | FL-1.4.1 | K2 | B | 19 |
| CH01-Q025 | CORRECTED: design defines test data requirements; implementation creates the test data (1.4.1, p.19) |
| CH01-Q026 | 1.4.1 | FL-1.4.1 | K2 | C | 19 |
| CH01-Q027 | 1.4.1 | FL-1.4.1 | K2 | A | 19 |
| CH01-Q028 | 1.4.2 | FL-1.4.2 | K2 | D | 19–20 |
| CH01-Q029 | 1.4.3 | FL-1.4.3 | K2 | B | 20 |
| CH01-Q030 | 1.4.3 | FL-1.4.3 | K2 | C | 20 |
| CH01-Q031 | 1.4.5 | FL-1.4.5 | K2 | D | 21 |
| CH01-Q032 | 1.5.1 | FL-1.5.1 | K2 | A | 22 |
| CH01-Q033 | 1.5.1 | FL-1.5.1 | K2 | B | 21 |
| CH01-Q034 | 1.5.3 | FL-1.5.3 | K2 | C | 23 |
| CH01-Q035 | 1.5.2 | FL-1.5.2 | K1 | D | 22 |

</details>

## 7. Glossary — ⚠️ Partly verified

- **Checked:** the 6 terms in `glossary/README.md` / `docs/data/glossary.json` and all lesson terms, against the syllabus text (1.1 p. 15, 1.1.2 p. 16, 1.2.3 p. 17, 2.2.3 p. 30).
- **Corrected:** Failure (now includes "does something it shouldn't"), Defect (added the synonym *fault*), Root cause, Confirmation testing, Regression testing (aligned with the syllabus meaning).
- **Not checked:** the official ISTQB Glossary (glossary.istqb.org) was not provided. The "Official glossary checked?" column in `glossary/README.md` stays ⬜. The site already tells learners to use the official glossary for exam definitions.

## 8. Release checks after the corrections

| Check | Result |
|---|---|
| `node tools/check-release.js` | ✅ READY for public release (13 OK, 0 blockers) |
| Unit tests (`npm test`) | ✅ 14 / 14 passed (new: TC-VER-001, LOs word for word) |
| Browser smoke tests (`tests/e2e_smoke.py`) | ✅ 63 / 63 passed |
| Browser release tests (`tests/e2e_release.py`) | ✅ 30 / 30 passed (new: TC-REL-006, real public view) |

## 9. Release status after this verification

| Item | Status |
|---|---|
| Chapter 01 | ✅ Available, complete, no reviewer warnings |
| Chapter 01 quizzes | ✅ Public without Reviewer Mode (35 verified questions) |
| Chapters 02–06 | Coming Soon (unchanged; their LOs are verified, lessons not written) |
| Official Sample Exams A–D | Coming Soon (unchanged; links only, no official questions) |

## 10. Still open (not blocking Chapter 01)

- Owner approval of this report.
- Official ISTQB Glossary comparison (glossary.istqb.org).
- Manual tests: Safari/Firefox, real phones, screen reader, external links (see the test execution report).
- After deployment: post-deployment smoke tests on the live GitHub Pages URL.

*ISTQB® is a registered trademark of the International Software Testing Qualifications Board. Short extracts (learning objective titles) are used for non-commercial study purposes, with the source acknowledged, as allowed by the syllabus copyright notice (p. 2).*
