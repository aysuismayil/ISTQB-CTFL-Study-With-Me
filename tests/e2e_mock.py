"""The three original mock exams: who can see them, scoring, timer, report, error review and saving.

  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_mock.py
"""
import os
import re
import sys
from playwright.sync_api import sync_playwright
from site_data import CHAPTERS, MOCKS, OPEN_MOCKS, launch, phone, read

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
SHOTS = os.environ.get("SHOTS")
REVIEW = "" if OPEN_MOCKS else "?review=1"  # drafts need the reviewer preview
failed = []


def check(tc, name, ok, detail=""):
    if not ok:
        failed.append(tc)
    print("PASS" if ok else "FAIL", tc, name, detail)


def start(page, mock):
    page.goto(BASE + REVIEW + "#/mock/" + mock["id"])
    page.wait_for_selector("#btn-start")
    page.click("#btn-start")
    page.wait_for_selector("#q-text")


def answer(page, q, right):
    picks = q["correctAnswers"] if right else [o["id"] for o in q["options"] if o["id"] not in q["correctAnswers"]][: len(q["correctAnswers"])]
    for a in picks:
        page.click("#quiz-area label[for='opt-%s-%s']" % (q["id"], a))


with sync_playwright() as p:
    browser = launch(p)

    page = browser.new_page()
    page.goto(BASE + "#/practice-exams")
    page.wait_for_selector("#prep-roadmap")
    links = page.locator("#mock-exams a.btn").count()
    check("TC-MOCK-005", "visitor: only published mock exams are listed", links == len(OPEN_MOCKS), str(links))
    check("TC-MOCK-005", "mock exams are not between the official sample exams", page.locator("#sample-exam-cards a[href^='#/mock']").count() == 0)
    for m in MOCKS:
        page.goto(BASE + "#/mock/" + m["id"])
        page.wait_for_selector("#btn-start" if m in OPEN_MOCKS else "text=Page not found")
        check("TC-MOCK-005", "visitor: %s is %s" % (m["title"], "open" if m in OPEN_MOCKS else "closed"), True)
    page.close()

    for device, options in (("desktop", {"viewport": {"width": 1280, "height": 900}}), ("phone", phone(390, 844))):
        for index, mock in enumerate(MOCKS):
            name = device + " " + mock["title"]
            questions = read(mock["file"])["questions"]
            page = browser.new_context(**options).new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(BASE + REVIEW + "#/practice-exams")
            page.wait_for_selector("#mock-exams")
            check("TC-MOCK-006", name + ": the card says Unofficial", "Unofficial" in page.locator("#mock-exams .card").nth(index).inner_text())
            start(page, mock)
            if mock in OPEN_MOCKS:
                approved = all(q["review"]["coach"] for q in questions)
                check("TC-CNT-012", name + ": says who checked it", ("No independent reviewer has approved it yet" in page.inner_text("#content-note")) != approved)
            check("TC-MOCK-007", name + ": 60-minute timer", re.match(r"(60:00|59:5\d)$", page.locator("#quiz-timer").inner_text()) is not None)
            expected, leak, per_chapter = 0, [], {c["number"]: [0, 0] for c in CHAPTERS}
            for i, q in enumerate(questions):
                page.wait_for_selector("#opt-%s-a" % q["id"])
                right = i % (index + 2) != 0
                per_chapter[q["chapter"]][1] += 1
                if i != 39:  # the last question stays open
                    answer(page, q, right)
                    expected += right
                    per_chapter[q["chapter"]][0] += right
                if page.locator(".feedback, .is-correct, .is-incorrect, .opt-why, .steps, .calculation").count():
                    leak.append(q["id"])
                html = page.evaluate("document.body.textContent + [...document.querySelectorAll('#app *')].flatMap(e => [...e.attributes].map(x => x.value)).join(' ')")
                if q["explanation"] in html or any(w in html for w in q["optionExplanations"].values()) or any(x in html for x in q.get("steps", [])):
                    leak.append(q["id"] + " shows an explanation")
                if q.get("figure") and page.locator(".figure").count() != 1:
                    leak.append(q["id"] + " has no figure")
                if page.evaluate("document.documentElement.scrollWidth > innerWidth + 1"):
                    leak.append(q["id"] + " scrolls sideways")
                if i < 39:
                    page.click("#btn-next")
            check("TC-MOCK-008", name + ": 40 questions, no answer is shown before submitting", not leak, str(leak))
            page.click("#btn-submit-exam")
            check("TC-MOCK-009", name + ": warning about 1 open question", "Unanswered: 1." in page.locator("[role=alertdialog]").inner_text())
            page.click("#btn-confirm-yes")
            page.wait_for_selector("#final-score")
            check("TC-MOCK-010", name + ": score counts right, wrong and open answers", page.locator("#final-score").inner_text().startswith("%d / 40 " % expected), str(expected))
            check("TC-MOCK-010", name + ": 26 of 40 is the pass mark", page.locator(".pass" if expected >= 26 else ".fail").count() == 1)
            check("TC-MOCK-010", name + ": 34 of 40 is the personal target", "34/40 — " + ("reached" if expected >= 34 else "not reached yet") in page.locator("#quiz-area").inner_text())
            rows = page.eval_on_selector_all("#mock-report .figure:nth-of-type(1) tbody tr", "rs => rs.map(r => r.children[1].textContent)")
            check("TC-MOCK-011", name + ": result per chapter", rows == ["%d / %d" % tuple(per_chapter[c]) for c in sorted(per_chapter)], str(rows))
            check("TC-MOCK-011", name + ": report lists what to study", page.locator("#mock-study").inner_text().count("FL-") == 40 - expected)
            if SHOTS:
                page.screenshot(path=os.path.join(SHOTS, "%s-%s.png" % (device, mock["id"])), full_page=True)
            page.click("#btn-review-mistakes")
            page.wait_for_selector(".quiz-review")
            cards = page.locator(".quiz-review .card")
            check("TC-MOCK-012", name + ": error review shows each wrong question with an explanation for every option",
                  cards.count() == 40 - expected and page.locator(".quiz-review .opt-why").count() == sum(len(q["options"]) for i, q in enumerate(questions) if i == 39 or i % (index + 2) == 0))
            page.goto(BASE + REVIEW + "#/progress")
            page.wait_for_selector("#progress-table")
            saved = page.evaluate("Progress.get().quizzes[%r]" % mock["id"])
            if mock in OPEN_MOCKS:
                check("TC-MOCK-013", name + ": the result is saved in My Progress", saved and saved["latest"]["correct"] == expected and saved["latest"]["total"] == 40 and mock["title"] in page.inner_text("main"), str(saved and saved["latest"]))
            else:
                check("TC-MOCK-013", name + ": a draft result is not saved", saved is None)
            check("TC-MOCK-014", name + ": no page errors", not errors, str(errors))
            page.close()

    page = browser.new_page()
    page.clock.install()
    start(page, MOCKS[0])
    answer(page, read(MOCKS[0]["file"])["questions"][0], True)
    page.clock.fast_forward(59 * 60 * 1000)
    page.clock.run_for(1500)
    check("TC-MOCK-015", "after 59 minutes the exam is still open", page.locator("#q-text").count() == 1, page.locator("#quiz-timer").inner_text())
    page.clock.run_for(61 * 1000)
    check("TC-MOCK-015", "after 60 minutes the exam is submitted with the answers so far", "Time is up" in page.locator("#quiz-area").inner_text() and page.locator("#final-score").inner_text().startswith("1 / 40"))
    page.close()
    browser.close()

print("\n%s" % ("ALL PASSED" if not failed else "FAILED: " + ", ".join(failed)))
sys.exit(1 if failed else 0)
