# Release guide

How to publish Chapters 04–06 and the three mock exams. Everything is prepared. There are two ways:

| | A: AI-assisted release | B: release with coach approval |
|---|---|---|
| Needs | The approval of the owner (Aysu) | A coach decision for all 352 items, and the approval of the owner |
| The site says | "No independent reviewer has approved it yet" | "An independent reviewer has approved it" |
| Report link for mistakes | On each chapter, lesson, mock exam and answer | The same |

A can be done first, and B later. A never changes the coach status.

## Way A: AI-assisted release

Only after Aysu has approved it:

```bash
node tools/release.js --ai-assisted --owner "Aysu Ismayilzada"           # shows what would happen
node tools/release.js --ai-assisted --owner "Aysu Ismayilzada" --write   # prepares the release
npm test && node tools/check-release.js && bash tests/run-browser-tests.sh
```

The tool saves the name of the owner and the date in `syllabus.json`. Then continue with step 4 below.

# Way B: release with coach approval

## 1. Coach review

1. Give the coach [coach-review.csv](coach-review/coach-review.csv) and the link to the [review pack](coach-review/README.md).
2. The coach writes **OK**, **Change** or **Remove** in the column "Coach decision" for every row (330 questions and 22 lessons).
3. For a **Change**: edit the JSON file in `docs/data/`, rebuild the files (step 3) and ask the coach to check the new text. An old OK does not count after the text was changed.

The reviewer must be a real person who did not write the questions. AI checks do not count as an approval.

## 2. Look at the result first

```bash
node tools/release.js --review coach-review.csv --reviewer "Name of the coach"
```

This changes nothing. It shows READY or NOT YET for each chapter and mock exam.

- A chapter is ready when all its questions and lessons are OK.
- A mock exam is ready when its 40 questions are OK and all six chapters are ready.
- Chapters can be released one by one.

## 3. Prepare the release

```bash
git switch -c release-content
node tools/release.js --review coach-review.csv --reviewer "Name of the coach" --write
npm test
node tools/check-release.js
bash tests/run-browser-tests.sh
```

The tool changes the status, saves who approved each item and when, and rebuilds the bundle, the reports and the README. After an edit by hand, rebuild with:

```bash
node tools/build-data-bundle.js && node tools/check-questions.js --report && node tools/build-coverage-md.js && node tools/build-review-pack.js && node tools/build-readme-status.js
```

Also change the version strings (`?v=...`) in `docs/index.html`, so that browsers load the new files.

## 4. Approve and publish

1. Open a pull request. All checks must be green: unit tests, Chromium, Firefox, WebKit and the release rehearsal.
2. Aysu approves and merges. The merge into `main` publishes the site.

## 5. Check the live site

1. Open the site in a private window: six chapters, 210 practice questions, three mock exams.
2. Open My Progress in a browser with older results. They must still be there.
3. Sign in with a test account on two devices and check that both show the same progress.
4. In GitHub Actions, run "Check and publish the study site" by hand. It also checks the live site.
5. Use the texts for the profile and portfolio only after this step.

## Something is wrong?

Open the merged pull request and click **Revert**, then merge the new pull request. The site goes back to the version before. Saved progress stays in the browser and in the account, because a release does not change it.

## Safety rules in the code

- `tools/check-release.js` blocks a pull request if a chapter from 04 to 06 or a mock exam is open without a valid approval of a coach, or of the owner for an AI-assisted release.
- It also blocks a chapter that says "coach confirmed" when this is not true.
- An approval belongs to one exact text. If the text changes, it is not valid anymore.
- A rehearsal works only on a copy. Its approvals are blocked in the real project.
