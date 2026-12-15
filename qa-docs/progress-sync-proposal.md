# Cross-Device Progress — Investigation and Proposal

**Status:** Proposal only. Nothing in this document is built yet.
**Date:** 2026-12-13
**Decision needed from:** Aysu (project owner)

## 1. The problem (confirmed)

- Lessons completed on a computer show 0/5 on a phone.
- A quiz completed on a phone does not show on a computer.
- Progress is different in every browser and on every device.

This is **expected** with the current design. It is not a bug in the code.
The site already says so on the My Progress page:
*"Your progress is saved only in this browser on this device. It does not sync between devices or browsers."*

LocalStorage belongs to **one browser on one device**. It cannot sync between devices.

## 2. What is stored today, and where

| Data | Where | Key | Kept after refresh? | Shared between devices? |
|---|---|---|---|---|
| Completed lessons (`lessons[topicId] = {completed, date}`) | localStorage | `istqb-ctfl-swm:progress:v1` | Yes | No |
| Quiz results per set: attempts, **best** score, **latest** score, mode, date (`quizzes[setId]`) | localStorage | same key | Yes | No |
| Latest score per syllabus section, used for "weak areas" (`sections[id] = {correct, total, date}`) | localStorage | same key | Yes | No |
| Theme (light/dark) | localStorage | `swm-theme` | Yes | No |
| Reviewer preview on/off | sessionStorage | `swm-review` | Only in that tab | No |
| **Current quiz in progress** (answers, marks, question number, timer) | Page memory only (`QuizUI` session object) | — | **No** — a refresh or leaving the quiz page starts over | No |

Notes:
- If localStorage is blocked (some private modes), progress stays in page memory and is lost when the page closes. The page warns about this.
- No personal data is collected. Nothing is sent to any server.
- Code: `docs/assets/js/storage.js` (progress), `docs/assets/js/theme.js` (theme), `docs/assets/js/quiz-engine.js` + `quiz-ui.js` (current quiz, memory only).

## 3. Options

GitHub Pages only serves static files. It has no server and no database. So real sync always needs **either the user to move the data** or **an outside service**.

### Option A — Keep browser-only progress (today)

- **How it works:** No change.
- **Privacy:** Best. No data leaves the device.
- **Security:** Nothing to attack. No accounts, no passwords.
- **Cost:** Free.
- **Maintenance:** None.
- **Downside:** No sync. Clearing browser data deletes progress.

### Option B — Export Progress / Import Progress (fully local)

- **How it works:** On My Progress, "Export" downloads a small `.json` file (or shows a copy code). On the other device, "Import" reads that file and merges it.
- **Privacy:** Very good. The user moves their own file. No server.
- **Security:** Low risk, if import is strict: check version, check shape and size, accept only known fields, never run anything from the file, show a preview, ask before replacing.
- **Cost:** Free. Still 100% GitHub Pages.
- **Maintenance:** Small. One file format to keep stable (it already has `version: 1`).
- **Downside:** Manual. The user must remember to export and import. Not live sync.
- **Merge rule (proposal):** lesson done on either device → done; quiz attempts → added; best score → the higher one; latest score and section scores → the newer date wins.

### Option C — Optional accounts with a cloud database

- **How it works:** Sign-in (for example with a hosted auth + database service). Progress is saved to the cloud and syncs automatically.
- **Privacy:** Weaker. Now the site stores emails or account IDs and study data. Needs a privacy policy, a way to delete an account, and care with users from different countries (for example GDPR in the EU).
- **Security:** Higher risk. Database access rules must be correct, or one user could read another user's data. Keys must be handled safely. Needs regular checks.
- **Cost:** Free tiers exist but have limits; cost can grow with users. The free-tier rules can change.
- **Maintenance:** High. Service updates, outages, account support ("I lost my login"), backups, security fixes. Adds a third-party dependency to a simple static site.
- **Downside:** Big change for a public study site that today has "No tracking, no accounts".

## 4. Comparison

| | A. Browser only | B. Export / Import | C. Accounts + cloud |
|---|---|---|---|
| Syncs between devices | No | Yes, manually | Yes, automatic |
| Personal data stored | None | None | Account + progress |
| Security risk | None | Low | Medium–High |
| Cost | Free | Free | Free tier, then paid |
| Maintenance | None | Low | High |
| Fits "No tracking, no accounts" | Yes | Yes | No |

## 5. Recommendation

**Build Option B (Export / Import) next**, as its own task and its own pull request.

Why:
- It solves the real need (move progress between my computer and my phone).
- It keeps the site private, free, and simple — no accounts, no tracking.
- It is easy to test fully (unit tests for the merge rules and file checks, browser tests for export → import on desktop and mobile).

Keep Option C as a **later** idea, only if many users ask for automatic sync. It needs a separate decision about privacy policy, service choice, and cost.

## 6. Suggested next task (for approval)

1. Add "Export progress" and "Import progress" buttons on My Progress.
2. File format: the existing `version: 1` progress object, plus `exportedAt`.
3. Strict import checks + preview + "Merge" or "Replace" choice + confirm.
4. Tests: valid file, wrong version, broken JSON, too large, unknown fields ignored, merge rules, desktop + mobile.
5. Update the My Progress text to explain how to move progress between devices.
