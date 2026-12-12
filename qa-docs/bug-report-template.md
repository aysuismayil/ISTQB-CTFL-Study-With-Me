# Bug Report Template

Use the same structure as in Jira.

---

**ID:** BUG-___
**Summary:** [Short, clear: what is wrong + where]
**Environment:** [Browser + version, OS, device, local or GitHub Pages URL, commit]
**Severity:** Critical / High / Medium / Low
**Priority:** High / Medium / Low
**Related test case / requirement:** [e.g. TC-QZ-003 / REQ-QZ-05]

**Preconditions:**
- [e.g. Reviewer preview on, Study Mode]

**Steps to reproduce:**
1.
2.
3.

**Actual result:**

**Expected result:**

**Attachments:** [screenshot, screen recording, console log]

**Notes:** [how often it happens, workaround]

---

## Example (real bug found during v0.1 testing)

All four bugs found during development are recorded in the [test execution report](test-execution-report.md#bugs-found-during-development).

**ID:** BUG-003
**Summary:** "Skip to main content" link opens "Page not found"
**Environment:** Chrome (headless, Playwright), local server, branch `feature/github-pages-site`
**Severity:** Medium · **Priority:** High
**Related:** TC-A11Y-001 / REQ-UI-05

**Steps to reproduce:**
1. Open the Home page.
2. Press Tab once (skip link gets focus).
3. Press Enter.

**Actual result:** URL changes to `#main` and the page shows "Page not found".
**Expected result:** Focus moves to the main content. The current page stays.
**Status:** Fixed (skip link now moves focus with JavaScript and does not change the URL). Re-tested: Passed.
