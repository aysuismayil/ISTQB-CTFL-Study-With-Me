"""Browser regression tests: Exam Mode answer saving (reported 2026-12-13).

Report: answers looked selected, but the Exam Mode result showed 0/35 unless
"Mark for review" was clicked before "Next".

Run:
  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_answer_saving.py     # needs: pip install playwright && playwright install chromium

Every scenario runs twice: desktop (1280x900, mouse) and mobile (390x844, touch).
Answers are picked with real clicks/taps on the radio, the answer card, or the
answer text, the same ways a user picks them. Mark for review is never used
unless the scenario says so.
"""
import json
import os
import sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
HERE = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(HERE, "..", "docs", "data", "questions", "chapter-01-practice.json"), encoding="utf-8") as f:
    QUESTIONS = [q for q in json.load(f)["questions"] if q["reviewStatus"] == "Verified"]

TOTAL = len(QUESTIONS)  # follows the question bank, so new questions do not break the tests

results = []


def check(tc, name, ok, detail=""):
    results.append((tc, name, bool(ok), detail))
    print(("PASS" if ok else "FAIL"), tc, name, detail)


def start_exam(page):
    page.goto(BASE + "#/quizzes")  # leave the quiz first, so each scenario starts a fresh attempt
    page.wait_for_selector("#app .card")
    page.goto(BASE + "#/quiz/ch01-practice")
    page.wait_for_selector("#btn-start")
    page.check("#mode-exam")
    page.fill("#timer-minutes", "0")
    page.click("#btn-start")
    page.wait_for_selector("#q-text")


def option(page, qid, opt):
    return page.locator("#quiz-area label[for='opt-%s-%s']" % (qid, opt))


def pick(page, mobile, qid, opt, how):
    """Select an answer the way a user does: on the radio, the card, or the answer text."""
    label = option(page, qid, opt)
    target = {"radio": label.locator("input"), "card": label, "text": label.locator("span").last}[how]
    if mobile:
        target.tap()
    else:
        target.click()


def checked(page, qid):
    return sorted(page.eval_on_selector_all(
        "#quiz-area input[name='q-%s']:checked" % qid, "els => els.map(e => e.value)"))


def answered(page):
    return page.inner_text(".quiz-top").split("Answered: ")[1].split(" /")[0]


def submit(page):
    page.click("#btn-submit-exam")
    note = page.inner_text(".notice.warn")
    page.click("#btn-confirm-yes")
    page.wait_for_selector("#final-score")
    return note, page.inner_text("#final-score")


def run(browser, label, ctx_kw, mobile):
    ctx = browser.new_context(**ctx_kw)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    q1, q2, q3 = QUESTIONS[0]["id"], QUESTIONS[1]["id"], QUESTIONS[2]["id"]

    # 1. Select -> Next -> Previous: the answer is still selected
    start_exam(page)
    pick(page, mobile, q1, "b", "card")
    page.click("#btn-next")
    page.click("#btn-prev")
    check("TC-QZ-015", label + ": answer kept after Next then Previous", checked(page, q1) == ["b"], str(checked(page, q1)))
    check("TC-QZ-015", label + ": Answered counter is 1", answered(page) == "1", answered(page))

    # 2. Several answers without Mark for review -> all counted on submit
    start_exam(page)
    for qid, opt, how in [(q1, "a", "radio"), (q2, "b", "card"), (q3, "c", "text")]:
        pick(page, mobile, qid, opt, how)
        page.click("#btn-next")
    note, score = submit(page)
    check("TC-QZ-016", label + ": 3 answers counted without Mark for review", "Unanswered: %d" % (TOTAL - 3) in note and "Marked for review: 0" in note, note.split(" You")[0])
    page.click("#btn-review-all")
    reviewed = page.locator(".quiz-review .card").filter(has_text="Not answered").count()
    check("TC-QZ-016", label + ": review shows every other question as unanswered", reviewed == TOTAL - 3, str(reviewed))

    # 3. Select -> mark -> navigate away and back: both remain
    start_exam(page)
    pick(page, mobile, q1, "c", "text")
    page.click("#btn-mark")
    page.click("#btn-next")
    page.locator(".q-grid button").nth(0).click()  # come back with the question grid
    check("TC-QZ-017", label + ": answer kept with review mark", checked(page, q1) == ["c"], str(checked(page, q1)))
    check("TC-QZ-017", label + ": review mark kept", page.locator(".badge.warn", has_text="Marked for review").count() == 1
          and page.inner_text("#btn-mark") == "Unmark review")

    # 4. Select -> mark -> unmark: the answer stays selected
    page.click("#btn-mark")
    check("TC-QZ-018", label + ": unmark keeps the answer", checked(page, q1) == ["c"] and answered(page) == "1", str(checked(page, q1)))
    check("TC-QZ-018", label + ": button back to Mark for review", page.inner_text("#btn-mark") == "Mark for review"
          and page.get_attribute("#btn-mark", "aria-pressed") == "false")

    # 5. All questions with only answer selection + Next -> not zero
    start_exam(page)
    ways = ["card", "radio", "text"]
    for i, q in enumerate(QUESTIONS):
        for n, opt in enumerate(q["correctAnswers"]):
            pick(page, mobile, q["id"], opt, ways[(i + n) % 3])
        if i < len(QUESTIONS) - 1:
            page.click("#btn-next")
    check("TC-QZ-019", label + ": all questions answered before submit", answered(page) == str(TOTAL), answered(page))
    note, score = submit(page)
    check("TC-QZ-019", label + ": submit box says Unanswered: 0", "Unanswered: 0" in note, note.split(" You")[0])
    check("TC-QZ-019", label + ": full score, not zero", score.startswith("%d / %d" % (TOTAL, TOTAL)), score)

    # Saved progress still works after a refresh
    page.goto(BASE + "#/progress")
    page.wait_for_selector("#progress-table")
    page.reload()
    page.wait_for_selector("#progress-table")
    check("TC-PR-001", label + ": exam result kept after refresh", str(TOTAL) in page.inner_text("#progress-table"))

    check("TC-GEN-001", label + ": no JavaScript errors", not errors, "; ".join(errors[:3]))
    ctx.close()


with sync_playwright() as p:
    kw = {}
    if os.path.exists("/usr/bin/google-chrome"):
        kw["executable_path"] = "/usr/bin/google-chrome"
    browser = p.chromium.launch(**kw)
    run(browser, "Desktop", {"viewport": {"width": 1280, "height": 900}}, False)
    # 6. Same scenarios at a mobile viewport with touch
    run(browser, "Mobile", {"viewport": {"width": 390, "height": 844}, "is_mobile": True, "has_touch": True}, True)
    browser.close()

failed = [r for r in results if not r[2]]
print("\n%d checks, %d passed, %d failed" % (len(results), len(results) - len(failed), len(failed)))
sys.exit(1 if failed else 0)
