# Test Execution Report — v0.1

**Date:** 2026-12-11
**Build:** branch `feature/github-pages-site` (not merged)
**Environment:** Linux, Node.js 22, Python `http.server`, Playwright with Google Chrome (headless). Viewports 1280 × 900 and 375 × 740.

## Summary
| Suite | Checks | Passed | Failed | Not run |
|---|---|---|---|---|
| Unit (`npm test`) | 9 tests | 9 | 0 | — |
| Browser smoke (`tests/e2e_smoke.py`) | 44 checks | 44 | 0 | — |
| Manual test cases | 8 | — | — | 8 |

Final run: all automated checks passed after the fixes below.

## Bugs found during this run
| ID | Summary | Found by | Severity | Status |
|---|---|---|---|---|
| BUG-001 | Exam timer ignored a start time of 0 (treated `0` as "no time given") | TC-QZ-010 unit test | Medium | Fixed, re-tested: Passed |
| BUG-002 | Page moved focus on first load, so Tab skipped the "Skip to main content" link | TC-A11Y-001 | Medium | Fixed, re-tested: Passed |
| BUG-003 | Skip link changed the URL to `#main` and showed "Page not found" | TC-A11Y-001 | Medium | Fixed, re-tested: Passed |
| BUG-004 | Missing favicon caused a 404 in the console | TC-GEN-001 | Low | Fixed, re-tested: Passed |

Two failures in the first run were mistakes in the test script itself (wrong menu count, one extra Tab). The script was corrected. These were not product bugs.

## Not run yet
TC-NAV-003, TC-QZ-011, TC-QZ-013, TC-UI-002, TC-UI-003, TC-A11Y-003, TC-LNK-002, and the "After deploy" part of the regression checklist. External links could not be checked because the test environment had no access to those sites.

## Not tested in other browsers
Only Chrome was used. Firefox, Safari, and Edge are still to do.
