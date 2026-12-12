# Requirements Traceability Matrix (RTM)

Links each project requirement to its test cases and current status.
Status comes from the [test execution report](test-execution-report.md).

| Req ID | Requirement | Test cases | Status |
|---|---|---|---|
| REQ-NAV-01 | Homepage shows title, subtitle, owner, GitHub link | TC-NAV-001 | Passed |
| REQ-NAV-02 | Homepage shows certification name and Syllabus v4.0.1 | TC-NAV-001 | Passed |
| REQ-NAV-03 | All main sections in the menu | TC-NAV-002, TC-NAV-003 | Partly tested (TC-NAV-003 not run) |
| REQ-CNT-01 | Unfinished chapters say "Coming Soon", published say "Available" | TC-CNT-001 | Passed |
| REQ-CNT-02 | No chapter marked complete before review | TC-CNT-001, TC-DATA-001 | Passed |
| REQ-CNT-03 | Exam question split per chapter shown (8/6/4/11/9/2) | TC-CNT-002, TC-DATA-001, TC-VER-001 | Passed. Verified against Exam Structures & Rules Tables v1.21, pp. 4–6 |
| REQ-CNT-07 | Chapter 01 clearly marked as reviewer preview until verified | TC-CNT-005 | Passed |
| REQ-CNT-08 | Homepage "Final Exam Preparation" section with 4 official sample exam cards and 160-question total | TC-CNT-006 | Passed |
| REQ-CNT-09 | Practice Exams page shows the preparation roadmap | TC-CNT-007 | Passed |
| REQ-CNT-10 | Official questions and answer keys are never reproduced; official vs. original clearly separated | TC-CNT-006, TC-CNT-007, TC-CNT-008 | Passed |
| REQ-CNT-04 | Chapter 01 lessons have all 9 parts | TC-CNT-003 | Passed |
| REQ-CNT-05 | LO coverage matrix for all six chapters | TC-CNT-004 | Passed |
| REQ-CNT-06 | No invented page numbers | TC-DATA-001 | Passed |
| REQ-QZ-01 | Study Mode: one question at a time, prev/next, number, progress bar | TC-QZ-001 | Passed |
| REQ-QZ-02 | Green for correct, red for incorrect, explain every option | TC-QZ-001, TC-QZ-002 | Passed |
| REQ-QZ-03 | Multiple-answer questions show how many to pick | TC-QZ-004 | Passed |
| REQ-QZ-04 | Show syllabus section and page | TC-QZ-001 | Passed |
| REQ-QZ-05 | No double counting | TC-QZ-003 | Passed |
| REQ-QZ-06 | Exam Mode: hidden answers, timer, mark for review, review, final score, review mistakes | TC-QZ-007, TC-QZ-008, TC-QZ-010, TC-QZ-011 | Partly tested (TC-QZ-011 not run) |
| REQ-QZ-07 | Quiz restart | TC-QZ-009 | Passed |
| REQ-QZ-08 | Only Verified questions in public quizzes | TC-QZ-006 | Passed |
| REQ-QZ-09 | Invalid question data handled | TC-QZ-012, TC-QZ-013 | Partly tested (unit only) |
| REQ-QZ-11 | Reviewers can preview Draft questions; public visitors cannot | TC-QZ-006, TC-QZ-014 | Passed |
| REQ-QZ-10 | Mock exam settings: 40 q / 60 min / pass 26, target 34 shown separately | TC-DATA-001 (config only) | Config present. Full mock exam is Coming Soon |
| REQ-PR-01 | Progress dashboard with all 7 items | TC-PR-001 | Passed |
| REQ-PR-02 | Reset with confirmation | TC-PR-002 | Passed |
| REQ-PR-03 | Bad saved data does not break the site | TC-PR-003 | Passed (unit) |
| REQ-UI-01 | Responsive: desktop, tablet, mobile | TC-UI-001, TC-UI-002, TC-UI-003 | Partly tested (mobile viewport only) |
| REQ-UI-05 | Keyboard navigation and accessibility | TC-A11Y-001, TC-A11Y-002, TC-A11Y-003 | Partly tested (no screen reader yet) |
| REQ-LNK-01 | No broken links | TC-LNK-001, TC-LNK-002 | Partly tested (external links not run) |
| REQ-GEN-02 | Site can be opened locally on a Mac without setup | TC-GEN-002, TC-GEN-003 | Partly tested (real Mac not run) |
| REQ-GEN-01 | No console errors | TC-GEN-001 | Passed |
| REQ-REL-01 | Chapter 01 has 35 original questions (6/6/7/10/6) with LO, K-level, and explanation for every option | TC-DATA-004, TC-REL-001, TC-REL-002 | Passed (questions are Draft until verified) |
| REQ-REL-02 | After verification, Chapter 01 and its quizzes are public without Reviewer Mode and without reviewer warnings | TC-REL-005, TC-REL-006 | Passed (simulation and real verified data) |
| REQ-REL-03 | No unverified content published | TC-QZ-006, TC-DATA-004, TC-VER-001, `tools/check-release.js` | Passed (all Chapter 01 content verified; checker READY) |
| REQ-LNK-02 | Links to repository files work | TC-LNK-003 | Passed |
| REQ-VER-01 | Learning objectives, K-levels, page numbers, and exam split match the official documents | TC-VER-001, TC-DATA-001, TC-DATA-004, TC-REL-006 | Passed (see content-verification-report.md) |
| REQ-DEP-01 | Website published on GitHub Pages and working at the public URL | TC-DEP-001 | Passed (run 7, Chrome on macOS) |
