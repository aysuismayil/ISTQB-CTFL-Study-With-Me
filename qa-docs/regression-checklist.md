# Regression Checklist

Run this after every change to the website or to question files. Tick only what you actually checked.

**Date:** ____ **Commit:** ____ **Tester:** ____

## Automated (5 minutes)
- [ ] `npm test` → all unit tests pass
- [ ] Start server: `npm run serve`
- [ ] `python3 tests/e2e_smoke.py` → all checks pass
- [ ] `python3 tests/e2e_release.py` → all checks pass
- [ ] Before a release: `node tools/check-release.js` → READY

## Manual smoke (10 minutes)
- [ ] Home shows CTFL name, Syllabus v4.0.1, owner name, GitHub link
- [ ] Every menu item opens
- [ ] All six chapters and the three mock exams open, and each one shows its review status
- [ ] A lesson page shows all 9 parts
- [ ] Public quiz page does **not** show Draft questions
- [ ] With `?review=1`: Study Mode right answer = green, wrong = red, explanations show
- [ ] Multiple-answer question needs exactly the right number of picks
- [ ] Exam Mode: no feedback before submit, timer runs, mark for review, review mistakes
- [ ] Restart quiz works
- [ ] My Progress updates, survives reload, reset asks to confirm
- [ ] Phone size: menu button works, no sideways scrolling
- [ ] Keyboard only: Tab, Arrow keys, Enter can finish a quiz
- [ ] No red errors in DevTools Console

## After deploy to GitHub Pages
_Last done: 2026-12-11, run 7 in the test execution report (all passed in Chrome on macOS)._
- [ ] Site opens at `https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/`
- [ ] Data files load (lessons and quizzes show, no "Something went wrong")
- [ ] External links open (ISTQB, glossary, GitHub issues)
