"""Browser audit: can a visitor really open and answer every public question?

Checks the numbers on the Home chapter cards against the question files, then
answers every question in every chapter quiz, on desktop and on a phone screen.

Run:
  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_question_bank.py     # needs: pip install playwright && playwright install chromium
"""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from site_data import launch

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "data")


def read(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


SYL = read("syllabus.json")
SETS = [(s, [q for q in read(s["file"])["questions"] if q["reviewStatus"] == "Verified"]) for s in read("question-sets.json")["sets"]]
SETS = [(s, qs) for s, qs in SETS if qs]  # draft chapters: see e2e_figures.py
failed = []


def check(tc, name, ok, detail=""):
    if not ok:
        failed.append(tc)
    print("PASS" if ok else "FAIL", tc, name, detail)


def quiz(page, set_id, mode):
    page.goto(BASE + "#/quizzes")
    page.wait_for_selector("#app .card")
    page.goto(BASE + "#/quiz/" + set_id)
    page.wait_for_selector("#btn-start")
    page.check("#mode-" + mode)
    page.click("#btn-start")
    page.wait_for_selector("#q-text")


def saved(page):
    return page.evaluate("Object.keys(localStorage).map(k => localStorage[k]).join('')")


with sync_playwright() as p:
    browser = launch(p)
    for device, size in (("desktop", (1280, 900)), ("mobile", (390, 844))):
        page = browser.new_page(viewport={"width": size[0], "height": size[1]})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(BASE + "#/home")
        page.wait_for_selector(".chapter-metrics")
        for ch in SYL["chapters"]:
            practice = sum(len(qs) for s, qs in SETS if s["chapter"] == ch["number"])
            values = page.locator(".chapter-metrics").nth(ch["number"] - 1).locator("dd").all_inner_texts()
            expected = [str(len(ch["learningObjectives"])), "%d of 40" % ch["examQuestions"], str(practice)]
            check("TC-MET-001", device + " chapter %d card" % ch["number"], values == expected, str(values))
        check("TC-MET-002", device + " no sideways scroll", page.evaluate("document.documentElement.scrollWidth <= innerWidth"))

        total = 0
        for s, qs in SETS:
            quiz(page, s["id"], "study")
            seen = 0
            for i, q in enumerate(qs):
                text = page.locator("#q-text").inner_text()
                options = page.locator("#quiz-area .option").count()
                for a in q["correctAnswers"]:
                    page.click("#quiz-area label[for='opt-%s-%s']" % (q["id"], a))
                page.click("#btn-submit")
                why = page.locator("#quiz-area .opt-why").count()
                if q["question"] in text and options == len(q["options"]) == why:
                    seen += 1
                page.click("#btn-next" if i < len(qs) - 1 else "#btn-finish")
            total += seen
            check("TC-ACC-001", device + " " + s["id"] + ": every question opens with its explanations", seen == len(qs), "%d/%d" % (seen, len(qs)))
            check("TC-ACC-002", device + " " + s["id"] + ": all right answers give full score", page.locator("#final-score").inner_text().startswith("%d / %d " % (len(qs), len(qs))))

            quiz(page, s["id"], "exam")
            for i, q in enumerate(qs):
                wrong = [o["id"] for o in q["options"] if o["id"] not in q["correctAnswers"]][: len(q["correctAnswers"])]
                if i % 2:
                    wrong = q["correctAnswers"]
                for a in wrong:
                    page.click("#quiz-area label[for='opt-%s-%s']" % (q["id"], a))
                if i < len(qs) - 1:
                    page.click("#btn-next")
            page.click("#btn-submit-exam")
            page.click("#btn-confirm-yes")
            half = len(qs) // 2
            check("TC-ACC-003", device + " " + s["id"] + ": exam score counts right and wrong answers", page.locator("#final-score").inner_text().startswith("%d / %d " % (half, len(qs))))
            check("TC-ACC-004", device + " " + s["id"] + ": result is saved", s["id"] in saved(page))
        check("TC-ACC-005", device + " total questions a visitor can answer", total == sum(len(qs) for _, qs in SETS), str(total))
        check("TC-ACC-006", device + " no page errors", not errors, str(errors))
        page.close()

    # A user who already has results must keep them after an update.
    page = browser.new_page()
    page.goto(BASE + "#/home")
    page.wait_for_selector(".chapter-metrics")
    page.evaluate("Progress.recordQuiz({setId:'ch02-practice',title:'Old result',mode:'study',correct:31,total:40,bySection:{}})")
    page.reload()
    page.wait_for_selector(".chapter-metrics")
    page.goto(BASE + "#/progress")
    # Home has an "h2" too, so wait for the table that exists only on My Progress.
    page.wait_for_selector("#progress-table")
    scores = [r for r in page.locator("#progress-table tr").all_inner_texts() if "31 / 40" in r and "Old result" in r]
    check("TC-ACC-007", "older saved result is still shown", len(scores) == 2, str(scores))
    browser.close()

print("\n%s" % ("ALL PASSED" if not failed else "FAILED: " + ", ".join(failed)))
sys.exit(1 if failed else 0)
