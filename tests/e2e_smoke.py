"""Browser smoke tests for the study site.

Run:
  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_smoke.py            # needs: pip install playwright && playwright install chromium

Each check prints PASS or FAIL with the test case ID from qa-docs/test-cases.md.
"""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from site_data import CHAPTERS, CLOSED, OPEN, launch, phone

TOPICS = sum(len(c["sections"]) for c in CHAPTERS if c["number"] in OPEN)  # lessons of the open chapters

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
SHOTS = os.environ.get("SHOTS_DIR", "")
results = []


def check(tc, name, ok, detail=""):
    results.append((tc, name, bool(ok), detail))
    print(("PASS" if ok else "FAIL"), tc, name, detail)


def one_draft(route):
    """Test-only: mark CH01-Q001 as Draft in the browser, to prove Draft questions stay hidden. Files are not changed."""
    resp = route.fetch()
    body = resp.json()
    for q in body["questions"]:
        if q["id"] == "CH01-Q001":
            q["reviewStatus"] = "Draft"
    route.fulfill(response=resp, body=json.dumps(body), headers={**resp.headers, "content-type": "application/json"})


def shot(page, name):
    if SHOTS:
        page.screenshot(path=os.path.join(SHOTS, name), full_page=True)


with sync_playwright() as p:
    browser = launch(p)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)

    # Home
    page.goto(BASE + "#/home")
    page.wait_for_selector("#cert-name")
    check("TC-NAV-001", "Home shows certification name", "Certified Tester Foundation Level" in page.inner_text("#cert-name"))
    check("TC-NAV-001", "Home shows syllabus version", "v4.0.1" in page.inner_text("#syllabus-version"))
    dist = page.inner_text("#distribution-table")
    check("TC-CNT-002", "Exam split 8/6/4/11/9/2 = 40 shown", all(s in dist for s in ["8", "6", "4", "11", "9", "2", "40"]))
    check("TC-CNT-002", "Exam split names its official source", "Exam Structures & Rules Tables v1.21" in page.inner_text("#distribution-source"))
    sec = page.inner_text("#final-exam-prep")
    check("TC-CNT-006", "Home: Final Exam Preparation section after chapters",
          page.evaluate("(() => { const c = document.querySelector('.grid'); const f = document.getElementById('final-exam-prep'); return !!(c && f && (c.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING)); })()")
          and "Final Exam Preparation — Official ISTQB Sample Exams" in sec and "four official ISTQB sample exams" in sec)
    cards = page.locator("#final-exam-prep .sample-exam")
    texts = [cards.nth(i).inner_text() for i in range(cards.count())]
    check("TC-CNT-006", "Home: 4 sample exam cards A-D", cards.count() == 4 and all(("Official Sample Exam " + x) in t for x, t in zip("ABCD", texts)))
    check("TC-CNT-006", "Home: each card links to official questions and answer keys",
          all(all(k in t for k in ["40 questions", "60 minutes", "Official passing score: 26/40 (65%)", "Recommended readiness target: 34/40 (85%)", "Questions PDF", "Answers PDF"]) for t in texts))
    check("TC-CNT-006", "Home: total 160 official practice questions", "160 official practice questions" in page.inner_text("#sample-exam-total"))
    check("TC-CNT-006", "Home: official vs original quizzes explained", "Unofficial" in page.inner_text("#final-exam-prep #official-vs-original") and "Written and published by ISTQB" in sec)
    check("TC-CNT-006", "Home: text about available chapters fits the data", ("Coming Soon" in page.inner_text("#release-plan")) == bool(CLOSED) and ("All six chapters are available" in page.inner_text("#release-plan")) == (not CLOSED))
    shot(page, "01-home-desktop.png")

    # Navigation through every menu item
    links = page.eval_on_selector_all("#nav-list a", "els => els.map(e => e.getAttribute('href'))")
    check("TC-NAV-002", "Menu has 16 items", len(links) == 16, str(len(links)))
    bad = []
    for href in links:
        page.goto(BASE + href)
        page.wait_for_selector("main h1")
        title = page.inner_text("main h1")
        if "not found" in title.lower() or "went wrong" in title.lower():
            bad.append(href)
    check("TC-NAV-002", "Every menu page loads", not bad, ",".join(bad))

    page.goto(BASE + "#/practice-exams")
    page.wait_for_selector("#prep-roadmap")
    rm = page.inner_text("#prep-roadmap")
    check("TC-CNT-007", "Practice Exams: 5-step roadmap", page.locator("#prep-roadmap > li").count() == 5 and "Step 3: Take the four official sample exams" in rm)
    check("TC-CNT-007", "Practice Exams: 4 official cards and 160 total", page.locator("#prep-roadmap .sample-exam").count() == 4 and "160 official practice questions" in rm)
    check("TC-CNT-007", "Practice Exams: official vs original explained", page.locator("#official-vs-original").count() == 1)
    shot(page, "08-practice-exams.png")

    for n in CLOSED:
        page.goto(BASE + "#/chapter/%d" % n)
        page.wait_for_selector("h1:has-text('Chapter 0%d')" % n)
        check("TC-CNT-001", "Unfinished chapter %d says Coming Soon" % n, "Coming Soon" in page.inner_text("main"))
    page.goto(BASE + "#/chapter/1")
    page.wait_for_selector("text=Lessons")
    check("TC-CNT-001", "Chapter 01 is Available", "Available" in page.inner_text("main"))
    check("TC-CNT-005", "Verified Chapter 01 has no reviewer labels or warnings", "Reviewer preview" not in page.inner_text("main") and page.locator("#reviewer-preview-notice").count() == 0)
    page.goto(BASE + "#/chapter/2")
    page.wait_for_selector("text=Lessons")
    check("TC-CNT-008", "Chapter 02 available with three lessons", page.locator('a[href^="#/chapter/2/2."]').count() == 3 and "Reviewer preview" not in page.inner_text("main"))
    page.goto(BASE + "#/chapter/2/2.2")
    page.wait_for_selector("#btn-topic-quiz")
    check("TC-CNT-008", "Chapter 02 section quiz link", page.locator('#btn-topic-quiz').get_attribute('href') == '#/quiz/ch02-practice?section=2.2')
    page.goto(BASE + "#/quiz/ch02-practice?section=2.2")
    page.wait_for_selector("#quiz-setup")
    check("TC-CNT-008", "Chapter 02 section practice opens", "No verified questions" not in page.inner_text("main"))
    page.goto(BASE + "#/chapter/3")
    page.wait_for_selector("text=Lessons")
    check("TC-CNT-009", "Chapter 03 available with two lessons", page.locator('a[href^="#/chapter/3/3."]').count() == 2 and "Reviewer preview" not in page.inner_text("main"))
    page.goto(BASE + "#/chapter/3/3.2")
    page.wait_for_selector("#btn-topic-quiz")
    check("TC-CNT-009", "Chapter 03 section quiz link", page.locator('#btn-topic-quiz').get_attribute('href') == '#/quiz/ch03-practice?section=3.2')
    page.goto(BASE + "#/quiz/ch03-practice?section=3.2")
    page.wait_for_selector("#quiz-setup")
    check("TC-CNT-009", "Chapter 03 section practice opens", "No verified questions" not in page.inner_text("main"))

    page.goto(BASE + "#/chapter/1/1.3")
    page.wait_for_selector("#btn-topic-quiz")
    body = page.inner_text("main")
    check("TC-CNT-003", "Lesson has all 9 parts", all(s in body for s in ["1. Learning objectives", "2. Simple explanation", "3. Practical QA example", "4. Important terms", "5. Common mistakes", "6. Exam tips", "Official syllabus reference", "Printed page 17–18", "Start Practice Quiz"]))
    check("TC-CNT-005", "Verified lesson has no reviewer warning", page.locator("#lesson-review-notice").count() == 0 and "Reviewer preview" not in body)
    shot(page, "02-lesson-1.3.png")

    page.goto(BASE + "#/coverage")
    page.wait_for_selector("#coverage-summary")
    rows = page.eval_on_selector_all(".coverage-table tbody tr", "els => els.length")
    check("TC-CNT-004", "Coverage matrix lists all LOs", rows == 64, str(rows))

    # Public quiz: verified questions open to everyone, Draft questions hidden
    page.goto(BASE + "#/quizzes")
    page.wait_for_selector("text=Open quiz")
    check("TC-QZ-006", "Public quiz page offers the verified quiz without Reviewer Mode", page.locator("#review-banner").count() == 0 and "40 practice question(s)" in page.inner_text("main"))
    dctx = browser.new_context(viewport={"width": 1280, "height": 900})
    dctx.route("**/data/questions/*.json", one_draft)
    dp = dctx.new_page()
    dp.goto(BASE + "#/quiz/ch01-practice")
    dp.wait_for_selector("#btn-start")
    dp.click("#btn-start")
    dp.wait_for_selector(".quiz-top")
    check("TC-QZ-006", "A Draft question stays hidden from the public quiz (39 of 40 shown)", "Question 1 of 39" in dp.inner_text(".quiz-top") and dp.locator("#opt-CH01-Q001-a").count() == 0)
    dctx.close()

    # Reviewer preview, Study Mode
    page.goto(BASE + "?review=1#/quizzes")
    page.wait_for_selector("#review-banner")
    page.goto(BASE + "?review=1#/quiz/ch01-practice")
    page.click("#btn-start")
    page.wait_for_selector("#q-text")
    check("TC-QZ-001", "Study Mode shows question 1 of 40", "Question 1 of 40" in page.inner_text(".quiz-top"))
    check("TC-QZ-001", "Submit disabled until an answer is selected", page.is_disabled("#btn-submit"))
    page.click("label[for='opt-CH01-Q001-c']")
    page.click("#btn-submit")
    check("TC-QZ-001", "Correct answer turns green, with a report link", page.locator(".pending-note a[href*='CH01-Q001']").count() == 1 and page.locator(".option.is-correct").count() == 1 and page.locator(".feedback.ok").count() == 1)
    check("TC-QZ-003", "Score 1 / 1 after one correct", "Score: 1 / 1" in page.inner_text("#quiz-score"))
    check("TC-QZ-001", "Feedback shows section and page status", "section 1.1.1" in page.inner_text(".feedback") and "page 15" in page.inner_text(".feedback"))
    shot(page, "03-study-correct.png")
    check("TC-QZ-003", "Inputs locked after submit (no double count)", page.is_disabled("#opt-CH01-Q001-a"))
    page.click("#btn-next")
    page.click("label[for='opt-CH01-Q002-a']")
    page.click("#btn-submit")
    check("TC-QZ-002", "Wrong answer turns red, right one green", page.locator(".option.is-incorrect").count() == 1 and page.locator(".option.is-correct").count() == 1)
    check("TC-QZ-003", "Score 1 / 2", "Score: 1 / 2" in page.inner_text("#quiz-score"))
    page.click("#btn-prev")
    check("TC-QZ-003", "Going back keeps score 1 / 2", "Score: 1 / 2" in page.inner_text("#quiz-score"))
    # Multiple-answer question (Q8)
    page.click("#btn-next")
    for _ in range(6):
        page.click("#btn-next")
    check("TC-QZ-004", "Multiple-answer hint says Select TWO", "Select TWO answers." in page.inner_text(".select-hint"))
    page.click("label[for='opt-CH01-Q008-a']")
    check("TC-QZ-004", "Submit disabled with 1 of 2 picked", page.is_disabled("#btn-submit"))
    page.click("label[for='opt-CH01-Q008-c']")
    page.click("#btn-submit")
    check("TC-QZ-004", "Both correct options green", page.locator(".option.is-correct").count() == 2)
    page.click("#btn-finish")
    page.wait_for_selector("#final-score")
    check("TC-QZ-005", "Study results count only submitted answers", page.inner_text("#final-score").startswith("2 / 3"), page.inner_text("#final-score"))
    page.click("#btn-review-mistakes")
    check("TC-QZ-008", "Review mistakes shows 1 question", page.locator(".quiz-review .card").count() == 1)
    page.click("#btn-back-results")
    page.click("#btn-restart")
    check("TC-QZ-009", "Restart shows setup again", page.is_visible("#quiz-setup"))

    # Exam Mode with timer expiry (clock fast-forward)
    page.clock.install()
    page.goto(BASE + "?review=1#/quiz/ch01-practice?section=1.3")
    page.wait_for_selector("#btn-start")
    page.check("#mode-exam")
    page.fill("#timer-minutes", "1")
    page.click("#btn-start")
    page.wait_for_selector("#quiz-timer")
    check("TC-QZ-007", "Section quiz has 7 questions", "Question 1 of 7" in page.inner_text(".quiz-top"))
    page.click("label[for='opt-CH01-Q005-b']")
    check("TC-QZ-007", "Exam Mode gives no feedback before submit", page.locator(".feedback").count() == 0 and page.locator(".is-correct").count() == 0)
    page.click("#btn-mark")
    check("TC-QZ-007", "Mark for review works", page.locator(".badge.warn", has_text="Marked for review").count() == 1)
    shot(page, "04-exam-mode.png")
    page.clock.run_for(61000)
    page.wait_for_selector("#final-score")
    check("TC-QZ-010", "Timer expiry auto-submits", "Time is up" in page.inner_text("main"))
    check("TC-QZ-010", "Exam score counts all questions (1 / 7)", page.inner_text("#final-score").startswith("1 / 7"), page.inner_text("#final-score"))
    shot(page, "05-exam-results.png")

    # Progress
    page.goto(BASE + "#/chapter/1/1.1")
    page.click("#btn-lesson-done")
    page.goto(BASE + "#/progress")
    page.wait_for_selector("#progress-table")
    pt = page.inner_text("#progress-table")
    check("TC-PR-001", "Progress shows completed lesson and attempts", "1 / %d" % TOPICS in pt and "Number of attempts\t2" in pt, pt.replace("\n", " | "))
    page.reload()
    page.wait_for_selector("#progress-table")
    check("TC-PR-001", "Progress survives reload", "1 / %d" % TOPICS in page.inner_text("#progress-table"))
    page.click("#btn-reset")
    page.click("#btn-reset-no")
    check("TC-PR-002", "Cancel reset keeps data", "1 / %d" % TOPICS in page.inner_text("#progress-table"))
    page.click("#btn-reset")
    page.click("#btn-reset-yes")
    page.wait_for_selector("#progress-table")
    check("TC-PR-002", "Reset clears progress", "0 / %d" % TOPICS in page.inner_text("#progress-table"))

    # Keyboard: skip link + Tab into menu + radio by keyboard
    fresh = ctx.new_page()
    fresh.goto(BASE + "#/home")
    fresh.wait_for_selector("#cert-name")
    fresh.keyboard.press("Tab")
    check("TC-A11Y-001", "First Tab focuses skip link", fresh.evaluate("document.activeElement.className") == "skip-link")
    fresh.keyboard.press("Enter")
    check("TC-A11Y-001", "Skip link moves focus to main, page stays", fresh.evaluate("document.activeElement.id") == "main" and "#/home" in fresh.url and fresh.locator("#cert-name").count() == 1)
    fresh.close()
    page.goto(BASE + "?review=1#/quiz/ch01-practice")
    page.focus("#btn-start")
    page.keyboard.press("Enter")
    page.wait_for_selector("#q-text")
    page.focus("#opt-CH01-Q001-a")
    page.keyboard.press("ArrowDown")
    page.keyboard.press("ArrowDown")
    checked = page.evaluate("document.querySelector('input[name=\"q-CH01-Q001\"]:checked').value")
    check("TC-A11Y-002", "Arrow keys pick an answer", checked == "c", checked)
    page.keyboard.press("Tab")
    page.keyboard.press("Enter")
    check("TC-A11Y-002", "Submit with keyboard", page.locator(".feedback").count() == 1)

    # Reviewer build toggle (only when SWM_PREVIEW_BUILD is set, e.g. the private preview)
    rb = browser.new_context(viewport={"width": 1280, "height": 900})
    rb.add_init_script("window.SWM_PREVIEW_BUILD = true;")
    rb.route("**/data/questions/*.json", one_draft)
    rp = rb.new_page()
    rp.goto(BASE + "#/quizzes")
    rp.wait_for_selector("#btn-review-on")
    check("TC-QZ-014", "Reviewer build, preview OFF: 39 verified + 1 waiting", "39 practice question(s), checked against the syllabus. 1 draft(s)." in rp.inner_text("main"))
    rp.click("#btn-review-on")
    rp.wait_for_selector("#review-banner")
    rp.click("a.btn:has-text('Open quiz')")
    rp.wait_for_selector("#btn-start")
    rp.click("#btn-start")
    rp.wait_for_selector(".quiz-top")
    check("TC-QZ-014", "Reviewer build, preview ON: Draft question included (40)", "Question 1 of 40" in rp.inner_text(".quiz-top"))
    rp.goto(BASE + "#/home")
    rp.wait_for_selector("#cert-name")
    rp.goto(BASE + "#/quizzes")
    rp.wait_for_selector("#btn-review-off")
    rp.click("#btn-review-off")
    rp.wait_for_selector("#btn-review-on")
    check("TC-QZ-014", "Reviewer build: preview OFF again hides the banner", rp.locator("#review-banner").count() == 0)
    rb.close()
    page.goto(BASE + "#/quizzes")
    page.wait_for_selector("main h1")
    check("TC-QZ-014", "Normal build has no reviewer toggle", page.locator("#btn-review-on").count() == 0)

    # Double-click (file://) mode
    docs = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "docs", "index.html"))
    fp = ctx.new_page()
    ferr = []
    fp.on("pageerror", lambda e: ferr.append(str(e)))
    fp.goto("file://" + docs + "?review=1#/quiz/ch01-practice")
    fp.wait_for_selector("#btn-start")
    fp.click("#btn-start")
    fp.wait_for_selector("#q-text")
    fp.click("label[for='opt-CH01-Q001-c']")
    fp.click("#btn-submit")
    check("TC-GEN-002", "Opened from disk (file://): quiz works", fp.locator(".feedback.ok").count() == 1 and not ferr, "; ".join(ferr))
    fp.goto("file://" + docs + "#/coverage")
    fp.wait_for_selector("#coverage-summary")
    check("TC-GEN-002", "Opened from disk: coverage page loads", fp.locator(".coverage-table tbody tr").count() == 64)
    fp.close()

    # Mobile
    m = browser.new_context(**phone())
    mp = m.new_page()
    mp.goto(BASE + "#/home")
    mp.wait_for_selector("#cert-name")
    check("TC-UI-001", "Mobile: menu hidden until toggled", not mp.is_visible("#site-nav"))
    mp.click(".menu-toggle")
    check("TC-UI-001", "Mobile: menu opens", mp.is_visible("#site-nav"))
    overflow = mp.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
    check("TC-UI-001", "Mobile: no sideways scroll on home", not overflow)
    mp.goto(BASE + "#/practice-exams")
    mp.wait_for_selector("#prep-roadmap")
    check("TC-UI-001", "Mobile: no sideways scroll on Practice Exams", not mp.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"))
    shot(mp, "09-practice-exams-mobile.png")
    mp.goto(BASE + "#/home")
    mp.wait_for_selector("#cert-name")
    mp.click(".menu-toggle")
    shot(mp, "06-home-mobile.png")
    mp.goto(BASE + "?review=1#/quiz/ch01-practice")
    mp.click("#btn-start")
    mp.wait_for_selector("#q-text")
    check("TC-UI-001", "Mobile: no sideways scroll in quiz", not mp.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"))
    shot(mp, "07-quiz-mobile.png")

    check("TC-GEN-001", "No JavaScript errors in console", not errors, "; ".join(errors[:3]))
    note = browser.new_page()
    honest = []
    for ch in [c for c in CHAPTERS if c["number"] in OPEN]:
        for path in ["%d" % ch["number"]] + ["%d/%s" % (ch["number"], s["id"]) for s in ch["sections"]]:
            note.goto(BASE + "#/chapter/" + path)
            note.wait_for_selector("h1:has-text('%s')" % (path.split("/")[1] if "/" in path else "Chapter 0" + path))
            text = note.inner_text("#content-note")
            link = note.get_attribute("#content-note a", "href")
            says_open = "No independent reviewer has approved it yet" in text
            if "Unofficial, AI-assisted" not in text or says_open == (ch["coachReview"] == "Confirmed") or "content_correction.md&title=" not in link:
                honest.append(path)
    check("TC-CNT-012", "Each open chapter and lesson says who checked it and has a report link", not honest, str(honest))
    note.close()

    ph = browser.new_context(**phone()).new_page()
    ph.goto(BASE + "#/coverage")
    ph.wait_for_selector(".coverage-table")
    rows = ph.eval_on_selector_all(".coverage-table tbody tr", "rs => rs.map(r => [...r.cells].map(c => c.textContent))")
    no_practice = [r[0] for r in rows if int(r[5]) + int(r[6]) == 0]
    plan = [r for r in rows if r[0] == "FL-5.1.2"][0]
    check("TC-CNT-010", "Coverage page: each of the 64 learning objectives has a practice question", len(rows) == 64 and not no_practice, str(no_practice))
    check("TC-CNT-010", "Coverage page: FL-5.1.2 has 2 practice questions and study notes", plan[6 if 5 in CLOSED else 5] == "2" and plan[3] != "Not yet", str(plan))
    boxes = ph.eval_on_selector_all(".table-wrap", "bs => bs.map(b => [b.scrollWidth > b.clientWidth, b.tabIndex === 0])")
    check("TC-A11Y-004", "Phone: every wide table can be scrolled with the keyboard", any(w for w, _ in boxes) and all(w == t for w, t in boxes), str(boxes))

    browser.close()

failed = [r for r in results if not r[2]]
print("\n%d checks, %d passed, %d failed" % (len(results), len(results) - len(failed), len(failed)))
sys.exit(1 if failed else 0)
