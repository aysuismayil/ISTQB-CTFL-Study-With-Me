"""Release tests for Chapter 01 (run before every public release).

Run:
  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_release.py

Covers: every Chapter 01 question in Study and Exam Mode, scoring, explanations,
per-section quizzes, internal link crawl, progress, and a "release simulation"
that checks what visitors see once content is verified. The simulation changes
data only inside the test browser (fake page number 999). It never edits the files.
"""
import json
import os
import sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
ROOT = os.path.join(os.path.dirname(__file__), "..", "docs", "data")
results = []


def check(tc, name, ok, detail=""):
    results.append((tc, name, bool(ok)))
    print(("PASS" if ok else "FAIL"), tc, name, detail)


def data(f):
    with open(os.path.join(ROOT, f), encoding="utf-8") as fh:
        return json.load(fh)


QS = data("questions/chapter-01-practice.json")["questions"]
SECTIONS = {"1.1": 5, "1.2": 8, "1.3": 7, "1.4": 13, "1.5": 7}


def go(page, url):
    """Navigate and wait until the NEW page heading is rendered (not the old one)."""
    page.evaluate("document.querySelectorAll('main h1').forEach(h => h.setAttribute('data-stale', '1'))") if page.url.startswith("http") else None
    page.goto(url)
    page.wait_for_selector("main h1:not([data-stale])")


def start(page, url, mode="study", minutes=None):
    go(page, BASE + "#/home")  # same URL twice would not reload the route
    go(page, url)
    page.wait_for_selector("#btn-start")
    if mode == "exam":
        page.check("#mode-exam")
        if minutes is not None:
            page.fill("#timer-minutes", str(minutes))
    page.click("#btn-start")
    page.wait_for_selector("#q-text")


def pick(page, q, ids):
    for oid in ids:
        page.click("label[for='opt-%s-%s']" % (q["id"], oid))


def wrong_ids(q):
    others = [o["id"] for o in q["options"] if o["id"] not in q["correctAnswers"]]
    return others[: len(q["correctAnswers"])]


with sync_playwright() as p:
    kw = {"executable_path": "/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {}
    browser = p.chromium.launch(**kw)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    # 1. Every question in Study Mode, all correct
    start(page, BASE + "?review=1#/quiz/ch01-practice")
    bad_expl, bad_fb = [], []
    for i, q in enumerate(QS):
        if q["id"] not in page.inner_text("body") and page.locator("#opt-%s-a" % q["id"]).count() == 0:
            bad_fb.append(q["id"] + " not shown")
        hint = page.inner_text(".select-hint")
        need = len(q["correctAnswers"])
        if ("TWO" in hint) != (need == 2):
            bad_fb.append(q["id"] + " wrong hint")
        pick(page, q, q["correctAnswers"])
        page.click("#btn-submit")
        if page.locator(".feedback.ok").count() != 1 or page.locator(".option.is-correct").count() != need:
            bad_fb.append(q["id"])
        if page.locator("#quiz-area .opt-why").count() != len(q["options"]):
            bad_expl.append(q["id"])
        if "section " + q["section"] not in page.inner_text(".feedback"):
            bad_fb.append(q["id"] + " no section")
        if i < len(QS) - 1:
            page.click("#btn-next")
    check("TC-REL-001", "All 40 questions: correct answer gives green + Correct feedback", not bad_fb, ",".join(bad_fb))
    check("TC-REL-001", "All 40 questions: every option has an explanation", not bad_expl, ",".join(bad_expl))
    check("TC-REL-001", "Study score 40 / 40 answered", "Score: 40 / 40" in page.inner_text("#quiz-score"))
    page.click("#btn-finish")
    page.wait_for_selector("#final-score")
    check("TC-REL-001", "Study results 40 / 40 (100%)", page.inner_text("#final-score") == "40 / 40 (100%)", page.inner_text("#final-score"))

    # 2. Every question in Study Mode, all wrong
    start(page, BASE + "?review=1#/quiz/ch01-practice")
    bad = []
    for i, q in enumerate(QS):
        pick(page, q, wrong_ids(q))
        page.click("#btn-submit")
        if page.locator(".feedback.bad").count() != 1 or page.locator(".option.is-incorrect").count() != len(q["correctAnswers"]):
            bad.append(q["id"])
        if i < len(QS) - 1:
            page.click("#btn-next")
    check("TC-REL-002", "All 40 questions: wrong answer gives red + correct shown green", not bad, ",".join(bad))
    page.click("#btn-finish")
    page.wait_for_selector("#final-score")
    check("TC-REL-002", "Study results 0 / 40", page.inner_text("#final-score").startswith("0 / 40"))
    page.click("#btn-review-mistakes")
    check("TC-REL-002", "Review mistakes lists all 40", page.locator(".quiz-review .card").count() == 40)

    # 3. Exam Mode, every second question correct, no timer
    start(page, BASE + "?review=1#/quiz/ch01-practice", mode="exam", minutes=0)
    expected = 0
    for i, q in enumerate(QS):
        if i % 2 == 0:
            pick(page, q, q["correctAnswers"]); expected += 1
        else:
            pick(page, q, wrong_ids(q))
        if page.locator(".feedback").count() or page.locator(".is-correct").count():
            check("TC-REL-003", "Exam Mode leaked an answer", False, q["id"])
        if i < len(QS) - 1:
            page.click("#btn-next")
    page.click("#btn-submit-exam")
    page.click("#btn-confirm-yes")
    page.wait_for_selector("#final-score")
    check("TC-REL-003", "Exam Mode score %d / 40" % expected, page.inner_text("#final-score").startswith("%d / 40" % expected), page.inner_text("#final-score"))
    check("TC-REL-003", "Exam results grid: %d green, %d red" % (expected, 40 - expected),
          page.locator(".q-grid .r-correct").count() == expected and page.locator(".q-grid .r-incorrect").count() == 40 - expected)
    page.click("#btn-review-mistakes")
    check("TC-REL-003", "Exam review mistakes lists %d" % (40 - expected), page.locator(".quiz-review .card").count() == 40 - expected)

    # 4. Each lesson's "Start Practice Quiz" opens the right section quiz
    bad = []
    for sec, n in SECTIONS.items():
        go(page, BASE + "?review=1#/chapter/1/" + sec)
        page.wait_for_selector("#btn-topic-quiz")
        page.click("#btn-topic-quiz")
        page.wait_for_selector("#btn-start")
        page.click("#btn-start")
        page.wait_for_selector(".quiz-top")
        if ("Question 1 of %d" % n) not in page.inner_text(".quiz-top"):
            bad.append("%s: %s" % (sec, page.inner_text(".quiz-top")))
    check("TC-REL-004", "Lesson quizzes: 5/8/7/13/7 questions per section", not bad, "; ".join(bad))

    # 5. Internal link crawl
    seen, queue, broken = set(), ["#/home"], []
    while queue:
        h = queue.pop()
        if h in seen:
            continue
        seen.add(h)
        go(page, BASE + h)
        t = page.inner_text("main h1")
        if "not found" in t.lower() or "went wrong" in t.lower():
            broken.append(h)
            continue
        for href in page.eval_on_selector_all("a[href^='#/']", "els => els.map(e => e.getAttribute('href'))"):
            if href not in seen and not href.startswith("#/quiz/"):
                queue.append(href)
    check("TC-LNK-001", "Internal link crawl: %d pages, none broken" % len(seen), not broken and len(seen) >= 20, ",".join(broken))
    ext = page.eval_on_selector_all("a[href^='http']", "els => els.length")
    check("TC-LNK-001", "External links open in a new tab with rel=noopener",
          page.eval_on_selector_all("a[href^='http']", "els => els.every(e => e.target === '_blank' && e.rel.includes('noopener'))"), str(ext))

    # 6. Unfinished chapters
    bad = []
    for n in range(4, 7):
        go(page, BASE + "#/chapter/%d" % n)
        if "Coming Soon" not in page.inner_text("main") or page.locator("#btn-topic-quiz").count():
            bad.append(str(n))
    nav = page.inner_text("#nav-list")
    check("TC-CNT-001", "Chapters 04-06 are Coming Soon (pages + menu)", not bad and nav.count("(Coming Soon)") == 3, ",".join(bad))

    # 7. Release simulation: what visitors see after verification
    rel = browser.new_context(viewport={"width": 1280, "height": 900})

    def fake_verified(route):
        url = route.request.url
        resp = route.fetch()
        body = resp.json()
        if url.endswith("syllabus.json"):
            body["exam"]["distributionVerified"] = True
            ch = body["chapters"][0]
            ch["complete"] = True; ch["contentReview"] = "Verified"
            for lo in ch["learningObjectives"]:
                lo["verified"] = True; lo["coverage"]["studyNotes"] = "done"; lo["coverage"]["practicalExample"] = "done"
        elif url.endswith("chapter-01.json"):
            for t in body["topics"]:
                t["reviewStatus"] = "Verified"; t["syllabusPage"] = 999
        elif url.endswith("chapter-01-practice.json"):
            for q in body["questions"]:
                q["reviewStatus"] = "Verified"; q["syllabusPage"] = 999; q["kLevelVerified"] = True
        route.fulfill(response=resp, body=json.dumps(body), headers={**resp.headers, "content-type": "application/json"})

    rel.route("**/data/*.json", fake_verified)
    rel.route("**/data/questions/*.json", fake_verified)
    rp = rel.new_page()
    go(rp, BASE + "#/home")
    rp.wait_for_selector("#cert-name")
    check("TC-REL-005", "Released: no reviewer label on Home", "Reviewer preview" not in rp.inner_text("main"))
    go(rp, BASE + "#/chapter/1")
    rp.wait_for_selector("text=Lessons")
    check("TC-REL-005", "Released: Chapter 01 Available, no reviewer warnings", "Available" in rp.inner_text("main") and "Reviewer preview" not in rp.inner_text("main") and rp.locator("#reviewer-preview-notice").count() == 0)
    bad = []
    for sec in SECTIONS:
        go(rp, BASE + "#/chapter/1/" + sec)
        rp.wait_for_selector("#btn-topic-quiz")
        txt = rp.inner_text("main")
        if "Reviewer preview" in txt or "Printed page 999" not in txt or rp.locator("#lesson-review-notice").count():
            bad.append(sec)
    check("TC-REL-005", "Released: lessons show page number, no reviewer warning", not bad, ",".join(bad))
    go(rp, BASE + "#/quizzes")
    check("TC-REL-005", "Released: quiz open to visitors without Reviewer Mode", rp.locator("a.btn", has_text="Open quiz").count() == 3 and rp.locator("#review-banner").count() == 0)
    start(rp, BASE + "#/quiz/ch01-practice")
    check("TC-REL-005", "Released: public quiz has 40 questions", "Question 1 of 40" in rp.inner_text(".quiz-top"))
    q = QS[0]
    pick(rp, q, q["correctAnswers"]); rp.click("#btn-submit")
    check("TC-REL-005", "Released: feedback shows printed page", "page 999" in rp.inner_text(".feedback"))
    rp.click("#btn-finish"); rp.wait_for_selector("#final-score")
    go(rp, BASE + "#/chapter/1/1.1"); rp.wait_for_selector("#btn-lesson-done"); rp.click("#btn-lesson-done")
    go(rp, BASE + "#/progress"); rp.wait_for_selector("#progress-table")
    pt = rp.inner_text("#progress-table")
    check("TC-REL-005", "Released: progress tracks lesson and quiz", "1 / 10" in pt and "Number of attempts\t1" in pt, pt.replace("\n", " | "))
    go(rp, BASE + "#/chapter/4")
    check("TC-REL-005", "Released: Chapter 04 still Coming Soon", "Coming Soon" in rp.inner_text("main"))
    m = browser.new_context(viewport={"width": 375, "height": 740}, is_mobile=True)
    m.route("**/data/*.json", fake_verified); m.route("**/data/questions/*.json", fake_verified)
    mp = m.new_page()
    bad = []
    for h in ["#/home", "#/chapter/1", "#/chapter/1/1.4", "#/quizzes", "#/practice-exams", "#/coverage", "#/progress"]:
        go(mp, BASE + h)
        if mp.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"):
            bad.append(h)
    start(mp, BASE + "#/quiz/ch01-practice")
    if mp.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"):
        bad.append("quiz")
    check("TC-UI-001", "Released, phone 375px: no sideways scroll on 8 views", not bad, ",".join(bad))
    rel.close(); m.close()

    # 8. REAL visitor view with the verified data files (no simulation, no Reviewer Mode)
    pub = browser.new_context(viewport={"width": 1280, "height": 900})
    pp = pub.new_page()
    pp.on("pageerror", lambda e: errors.append(str(e)))
    REAL_PAGES = {"1.1": "15–16", "1.2": "16–17", "1.3": "17–18", "1.4": "18–21", "1.5": "21–23"}
    go(pp, BASE + "#/home")
    check("TC-REL-006", "Public: Home has no reviewer label, split has official source", "Reviewer preview" not in pp.inner_text("main") and pp.locator("#distribution-source").count() == 1)
    go(pp, BASE + "#/chapter/1")
    check("TC-REL-006", "Public: Chapter 01 Available, no reviewer notice", "Available" in pp.inner_text("main") and "Reviewer preview" not in pp.inner_text("main"))
    bad = []
    for sec, pg in REAL_PAGES.items():
        go(pp, BASE + "#/chapter/1/" + sec)
        t = pp.inner_text("main")
        if ("Printed page " + pg) not in t or "Reviewer preview" in t or "not verified" in t:
            bad.append(sec)
    check("TC-REL-006", "Public: every lesson shows its printed page, no 'not verified' text", not bad, ",".join(bad))
    go(pp, BASE + "#/coverage")
    cov = pp.inner_text("#coverage-summary")
    check("TC-REL-006", "Public: coverage shows 32 LOs of Chapters 01-03 fully covered", "Fully covered and checked against the syllabus\t32 / 64" in cov, cov.replace("\n", " | "))
    start(pp, BASE + "#/quiz/ch01-practice")
    check("TC-REL-006", "Public: quiz opens without Reviewer Mode (40 questions)", "Question 1 of 40" in pp.inner_text(".quiz-top") and pp.locator("#review-banner").count() == 0)
    bad = []
    for i, q in enumerate(QS):
        pick(pp, q, q["correctAnswers"]); pp.click("#btn-submit")
        if ("page " + str(q["syllabusPage"])) not in pp.inner_text(".feedback"):
            bad.append(q["id"])
        if i < len(QS) - 1:
            pp.click("#btn-next")
    check("TC-REL-006", "Public: all 40 feedback panels show the verified printed page", not bad, ",".join(bad))
    pub.close()

    check("TC-GEN-001", "No JavaScript errors", not errors, "; ".join(errors[:3]))
    browser.close()

failed = [r for r in results if not r[2]]
print("\n%d checks, %d passed, %d failed" % (len(results), len(results) - len(failed), len(failed)))
sys.exit(1 if failed else 0)
