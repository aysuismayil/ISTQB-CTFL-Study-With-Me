"""Mock exam preview for reviewers, and pages that are slow to load.

  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_mock.py
"""
import json
import os
import re
import sys
import time
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "data", "questions")
ALL = [q for n in range(1, 7) for q in json.load(open(os.path.join(ROOT, "chapter-0%d-practice.json" % n), encoding="utf-8"))["questions"]]
SHOTS = os.environ.get("SHOTS")
failed = []


def check(tc, name, ok, detail=""):
    if not ok:
        failed.append(tc)
    print("PASS" if ok else "FAIL", tc, name, detail)


def start(page):
    page.goto(BASE + "?review=1#/mock")
    page.wait_for_selector("#btn-start")
    page.click("#btn-start")
    page.wait_for_selector("#q-text")


def shown(page):
    ident = page.locator("#quiz-area fieldset.options input").first.get_attribute("id")[4:-2]
    return next(q for q in ALL if q["id"] == ident)


with sync_playwright() as p:
    browser = p.chromium.launch()

    page = browser.new_page()
    page.goto(BASE + "#/mock")
    page.wait_for_selector("text=Page not found")
    page.goto(BASE + "#/practice-exams")
    page.wait_for_selector("#prep-roadmap")
    check("TC-MOCK-003", "visitor: the mock exam preview is hidden", page.locator("#mock-preview").count() == 0)
    page.close()

    for device, size in (("desktop", (1280, 900)), ("phone", (390, 844))):
        page = browser.new_context(viewport={"width": size[0], "height": size[1]}).new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(BASE + "?review=1#/practice-exams")
        page.wait_for_selector("#mock-preview")
        check("TC-MOCK-004", device + ": the mock exam is outside the official sample exams and says Unofficial",
              page.locator("#sample-exam-cards #mock-preview, #sample-exam-cards a[href='#/mock']").count() == 0 and "Unofficial" in page.locator("#mock-preview").inner_text())
        before = page.evaluate("JSON.stringify(Progress.get())")
        start(page)
        check("TC-MOCK-005", device + ": 60-minute timer", re.match(r"(60:00|59:5\d)$", page.locator("#quiz-timer").inner_text()) is not None)
        expected, chapters, leak, multi = 0, {}, [], 0
        by_chapter = {}
        for i in range(40):
            q = shown(page)
            chapters[q["chapter"]] = chapters.get(q["chapter"], 0) + 1
            row = by_chapter.setdefault(q["chapter"], [0, 0])
            row[1] += 1
            right = i % 3 != 0
            if i != 39:  # the last question stays open
                picks = q["correctAnswers"] if right else [o["id"] for o in q["options"] if o["id"] not in q["correctAnswers"]][: len(q["correctAnswers"])]
                for a in picks:
                    page.click("#quiz-area label[for='opt-%s-%s']" % (q["id"], a))
                expected += right
                row[0] += right
                multi += len(q["correctAnswers"]) > 1
            if page.locator(".feedback, .is-correct, .opt-why, .steps, .calculation").count():
                leak.append(q["id"])
            if i < 39:
                page.click("#btn-next")
        check("TC-MOCK-006", device + ": 8/6/4/11/9/2 questions per chapter", chapters == {1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2}, str(chapters))
        check("TC-MOCK-007", device + ": no answer is shown before submitting", not leak, str(leak))
        page.click("#btn-submit-exam")
        check("TC-MOCK-008", device + ": warning about 1 open question", "Unanswered: 1." in page.locator("[role=alertdialog]").inner_text())
        page.click("#btn-confirm-yes")
        check("TC-MOCK-009", device + ": score counts right, wrong and open answers", page.locator("#final-score").inner_text().startswith("%d / 40 " % expected), "%d, two-answer questions: %d" % (expected, multi))
        check("TC-MOCK-009", device + ": pass or fail follows 26 of 40", page.locator(".pass" if expected >= 26 else ".fail").count() == 1)
        rows = page.eval_on_selector_all("#mock-report .figure:nth-of-type(1) tbody tr", "rs => rs.map(r => r.children[1].textContent)")
        check("TC-MOCK-010", device + ": report shows the result per chapter", rows == ["%d / %d" % tuple(by_chapter[c]) for c in sorted(by_chapter)], str(rows))
        check("TC-MOCK-010", device + ": report lists what to study", page.locator("#mock-study").inner_text().count("FL-") == 40 - expected)
        check("TC-MOCK-011", device + ": the preview does not change the saved progress", page.evaluate("JSON.stringify(Progress.get())") == before)
        check("TC-MOCK-012", device + ": no sideways scroll, no page errors", page.evaluate("document.documentElement.scrollWidth <= innerWidth") and not errors, str(errors))
        if SHOTS:
            page.screenshot(path=os.path.join(SHOTS, device + "-mock.png"), full_page=True)
        page.close()

    page = browser.new_page()
    page.clock.install()
    start(page)
    page.clock.fast_forward(59 * 60 * 1000)
    page.clock.run_for(1500)
    check("TC-MOCK-013", "after 59 minutes the exam is still open", page.locator("#q-text").count() == 1, page.locator("#quiz-timer").inner_text())
    page.clock.run_for(61 * 1000)
    check("TC-MOCK-013", "after 60 minutes the exam is submitted", "Time is up" in page.locator("#quiz-area").inner_text())
    page.close()

    # Slow connection: the visitor opens My Progress and then goes to Resources before it has loaded.
    page = browser.new_page()

    def slow(route):
        if "chapter-0" in route.request.url and "questions" not in route.request.url:
            time.sleep(1)
        route.continue_()

    page.route("**/data/*.json", slow)
    page.goto(BASE + "#/resources")
    page.wait_for_selector("h1:has-text('Official Resources')")
    page.evaluate("location.hash = '#/progress'")
    page.wait_for_timeout(100)
    page.evaluate("location.hash = '#/resources'")
    page.wait_for_timeout(4500)
    check("TC-NAV-001", "an old page that loads late does not replace the new page", page.locator("h1").inner_text() == "Official Resources", page.locator("h1").inner_text())
    page.evaluate("location.hash = '#/progress'")
    page.wait_for_selector("#progress-table", timeout=8000)
    check("TC-NAV-001", "the slow page still opens when the visitor goes back", True)
    browser.close()

print("\n%s" % ("ALL PASSED" if not failed else "FAILED: " + ", ".join(failed)))
sys.exit(1 if failed else 0)
