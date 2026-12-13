# Arctic Mist review

The design branch builds on feature/auth-sync. Run the [account setup](../supabase/README.md) to test login. For guest study, serve docs locally and open the homepage.

| Area | Before | After |
| --- | --- | --- |
| Home | Cream paper and a plain gradient | Snow mist, locally hosted Inter, illustrated morning and evening forest |
| Navigation | Warm neutral surfaces | Frosted sidebar, active edge, compact phone controls |
| Chapters | Text status labels | Lesson percentage rings for available chapters, locks for upcoming chapters |
| Progress | Table and resume link | Overall progress for released lessons and a separate chapter meter, plus existing details |
| Practice | Selected and submitted answer borders | Clearer selection, gentle feedback highlights and a brief completion pulse |
| Accounts | Solid modal and login strip | Header login, snowflake emblem and frosted dialog |

## Review checklist

- [ ] Desktop, tablet and phone. Read long titles, rotate the phone, open the menu, scroll a table and inspect the smallest quiz choices. Zoom to 200%.
- [ ] Toggle both themes and reload. Confirm the matching forest loads and all text stays legible.
- [ ] Enable reduced motion. Snow, sheen, card reveals and feedback animations should stop.
- [ ] Use Tab, Shift+Tab, Space, Enter and Escape without a mouse. Check the skip link, menu, dialog focus return, answers and navigation.
- [ ] With VoiceOver or NVDA, listen to the active nav item, ring, meter, form labels and errors. Submit a quiz answer and check the feedback announcement.
- [ ] In a clean guest profile, complete one of five Chapter 01 lessons. Check 20% on Home and 1 / 5 on My Progress. Undo and check 0%. Locked chapters still open their previews.
- [ ] Test Study Mode and Exam Mode. Confirm answers remain hidden until submission. Repeat the [sync tests](account-sync.md).
- [ ] Throttle to Slow 3G and disable cache. Check that text and controls work while the scene loads. Check the login dialog with the on-screen keyboard open.
- [ ] Run mobile Lighthouse on the deployed site. Compare with the local measurement, which does not include production caching or network conditions.

Run `python3 tests/e2e_design.py` with the same BASE_URL and Chromium setup as the existing Playwright tests. It uses a disposable guest profile.
