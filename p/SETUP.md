# Silver Motion · Review and setup

**DRAFT — please confirm.** All proposed wording, profile settings, project descriptions and graphics are for review. This guide does not change your public settings.

## 1. Review before merging

1. Open the branch on GitHub. Read the rendered README. Check your name, role, claims, contact details and all four projects. The resume button starts an email and shares no file. Your email address is public, as in the original README.
2. Check the five JPGs under [previews](previews/). These are for link sharing. GitHub chooses the layout of pinned cards. The README uses separate thumbnails.
3. Only after approval, open the PR, choose **Ready for review**, then **Squash and merge**. Use a short message such as “Refresh QA profile and daily graphics”. Check the full message before confirming. To cancel before merging, close the PR. To undo a merge, use Revert on the merged PR and review the new PR.

## 2. Daily graphics

- [snake.yml](.github/workflows/snake.yml) replaces the existing twice-daily job. One workflow runs all steps together. It starts on a change to the workflow or renderer on main, on request, and daily at 09:37 UTC (4:37 am EST or 5:37 am EDT in New Jersey). GitHub can delay scheduled jobs.
- Platane/snk draws the two themed snakes. [activity.py](studio/activity.py) reads the same grid and draws the 3D graph. Taller columns mean a higher contribution level. Active days and the longest streak cover the displayed grid. The language row ranks primary languages by number of public repos, with ties in alphabetical order. It does not measure skill. The first cards use a snapshot. The workflow refreshes them from GitHub.
- Only the image job requests contents write access. It uses the automatic GitHub token. No personal token, paid hosting or external stats server is needed. The checkout and snake actions are fixed to specific commits.
- The prepared aurora-output branch holds the four images. The older output branch is left alone. No daily pushes to main. If there is no change, the job skips the commit. A failed generation leaves the previous images in place. If Platane changes its SVG format, compare the grid classes and spacing with the grid function before upgrading.
- The header, typing effect, badges and icons are local SVGs. Reduced motion shows static text when supported. GitHub controls the page background, text font and how its apps display SVGs. The HTML in templates is a standalone editor. It never runs in the README.

### First run

1. Open the profile repository → Settings → Actions → General. Check that Actions and the two actions above are allowed. The workflow asks for its own write permission. Leave the default permission read-only. If the run fails with 403, check repository policies and branch rules for aurora-output. Do not loosen main protections.
2. After merge, open Actions → Silver Motion profile images. Watch the first run. To retry, select Run workflow → main → Run workflow. The job skips other branches.
3. Open aurora-output and inspect stats.svg, graph.svg, snake.svg and snake-dark.svg. Open the profile while signed out. GitHub may cache images for a while.
4. After 24 hours and the next scheduled time, check the run history. A green run with no new commit is fine if the images did not change. If GitHub pauses the schedule after 60 inactive days, enable it again in Actions.

## 3. Pin these five in order

In your profile, choose Customize your pins, select the five repositories and save. Drag to reorder. For each repo, open the gear next to About, set its description, website and topics, then save. For projects without a verified live demo the website below is the portfolio or the project README.

| Repo and social image | Description · DRAFT — please confirm | Topics | Website |
|---|---|---|---|
| [Caregiver-QA-Platform](previews/caregiver.jpg) | Web, iOS and Android testing for a booking marketplace, including Postman checks, SQL validation and release reviews. | manual-testing, api-testing, postman, sql, mobile-testing | [Portfolio](https://aysuismayil.github.io/#projects) |
| [testmind-ai](previews/testmind.jpg) | A QA assistant that turns user stories and acceptance criteria into draft test scenarios. | generative-ai, software-testing, typescript, nextjs, jest | [Project guide](https://github.com/aysuismayil/testmind-ai#readme) |
| [ISTQB-CTFL-Study-With-Me](previews/study.jpg) | My ISTQB CTFL study site with chapter lessons, original quizzes, explanations and progress tracking. | istqb, ctfl, software-testing, quiz, supabase | [Study site](https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/) |
| [YumYum-Mobile-Nutrition-App-QA](previews/mobile.jpg) | Independent iPhone testing of a baby food tracker, with subscription test cases, bug reports and regression checks. | ios, mobile-testing, manual-testing, regression-testing | [Portfolio](https://aysuismayil.github.io/#projects) |
| [QA-Testing-Documentation](previews/docs.jpg) | QA templates, worked examples and checklists for a demo booking app. | test-planning, test-cases, bug-reporting, quality-assurance | [Documentation](https://github.com/aysuismayil/QA-Testing-Documentation#readme) |

The order highlights professional QA, AI, independent learning, mobile testing and documentation. No private repo needs to become public.

## 4. Apply the visuals

1. Download each JPG. In its matching repo, go to Settings → General → Social preview → Edit → Upload an image. Use the full 1280 × 640 frame.
2. To reuse the design, download [social.html](templates/social.html) and open it locally in Chrome. Choose a design and click text to edit it. Allow Google Fonts to load for the closest match. Choose Save JPG for a 1280 × 640 image, or Save SVG to keep an editable copy. The export may use fallback fonts. Check it before uploading.
3. Copy [QA-README.md](templates/QA-README.md) into a new project branch, save the project JPG as assets/banner.jpg, fill in real details, update badges and remove any links without matching files. Never share client data, credentials or private screenshots.

## 5. Profile checklist

- [ ] Use the portfolio portrait, cropped square with your face centered.
- [ ] Name · Aysu Ismayilzada. Location · New Jersey, USA.
- [ ] Bio draft · QA Engineer · GenAI Analyst | 5+ years in QA | Web, mobile and API testing | Preparing for ISTQB CTFL
- [ ] [Website](https://aysuismayil.github.io/) and [LinkedIn](https://www.linkedin.com/in/aysu-ismayilzada-6668582a5/) added to the correct fields.
- [ ] Status · 🎯 Studying for ISTQB CTFL. Show earned achievements if you want them visible.
- [ ] Keep resume files private. Do not attach one to the profile repo.

## 6. QA checklist

- [ ] Signed-out desktop · verify the public profile and all project links, including Postman, bugs, quizzes and test cases.
- [ ] Light and dark · check text contrast, typing, thumbnails, footer and both snake versions. Expand the snake section.
- [ ] Mobile · test the GitHub app and Safari or Chrome at narrow widths. Check wrapping, tap targets, image loading and sideways scrolling.
- [ ] Accessibility · turn on reduced motion, check static text, zoom to 200% and check alt text with images disabled.
- [ ] Contact · open Portfolio, LinkedIn, Email and Request resume. Confirm the recipient and subject without sending. No PDF should open.
- [ ] Actions · confirm a green run and four working images on aurora-output. Verify that main has no generated commits.
- [ ] Next day · confirm the scheduled run and repeat the signed-out check. Check that the old twice-daily schedule is gone.
