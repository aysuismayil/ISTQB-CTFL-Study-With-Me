# Account and sync acceptance tests

Use disposable test accounts A and B and two clean browser profiles. Follow the [setup guide](../supabase/README.md). Record browser, device, version and pass/fail. Use no real learner data.

## Guests and sync

- [ ] Study as a guest, mark 1.1 complete, finish a practice quiz, reload and check the score. No sign-in is required.
- [ ] Sign up and confirm in this profile. Check the same score, one attempt, completion and Resume lesson. Reload twice. No duplicate attempts.
- [ ] Sign in on a phone. Check the same lesson, chapter status, quiz results and position. Complete all five lessons and check Chapter 01.
- [ ] As a guest in another browser, complete another lesson and score differently on the same quiz. Log into A. Both lessons survive. Highest percentage wins, newest result appears as latest, attempts count once each.
- [ ] Put the loaded page offline. Finish a quiz. Confirm the local status, reconnect and check Synced. Focus the second browser and verify the result.
- [ ] Throttle the network, save and refresh during sync. Reconnect. Confirm the attempt count and scores. Try two devices saving together.
- [ ] Undo a completion. Check the other browser after focus. Cancel reset, then test confirmed reset only with disposable data.
- [ ] Sign out. Check for an empty guest view. Reload, sign in again and check account progress returns. Test the warning before discarding unsynced edits.

## Providers

- [ ] Google on desktop and phone returns to the right site directory. Cancel Google and retry. With popup blocking enabled the same-tab redirect should still work.
- [ ] Try both login methods with the same verified email. Confirm one user ID and progress record. See the setup guide for linking and Google-only accounts.
- [ ] Test signup with optional name blank and filled. Confirm email then login. Before confirmation expect a prompt to confirm.
- [ ] Try wrong password, unknown email and registered email. Check neutral messages when Supabase masks account existence.
- [ ] Try a weak password, mismatched confirmation, empty fields and malformed email. Check show/hide password.
- [ ] Request a password reset. Open the link, choose a new password, sign out and check old fails and new works. Reuse the link and try an expired link. Expect a clear error.

## Privacy and usability

- [ ] In profile B, save a lesson. Obtain B's test user UUID in the dashboard. In profile A use the browser Network panel to resend a progress GET filtered to B's UUID. Expect zero rows. Repeat an update against B using A's session and confirm B's revision and scores stay unchanged. Never copy session headers into reports.
- [ ] Check Chrome, Firefox, mobile Safari and private browsing. Block storage and check the warning. Check keyboard Tab, Shift+Tab, Escape and focus return, screen reader labels and announcements, both themes and a slow connection.
- [ ] Check guest and signed-in quiz scoring, Study Mode, Exam Mode and review. No explanations or correct choices appear before submission.

## Repeatable checks

Run `npm test`, `npm run check-release` and the existing browser suites. For the simulated two-profile test, start the local server, install Python Playwright and Chromium, then run from the repository root:

```sh
npm install --prefix /tmp/ctfl-sdk --ignore-scripts @supabase/supabase-js@2.89.0
SUPABASE_JS=/tmp/ctfl-sdk/node_modules/@supabase/supabase-js/dist/umd/supabase.js python3 tests/e2e_accounts.py
```

The test uses the real SDK and intercepted HTTP responses. It does not verify live delivery, provider configuration or production database access.
