"""Tables, diagrams and calculations in questions and lessons, on desktop and phone.
Also proves that visitors do not see the draft chapters.

  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_figures.py
"""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from site_data import CLOSED, OPEN, launch

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "data", "questions")
QS = {n: json.load(open(os.path.join(ROOT, "chapter-0%d-practice.json" % n), encoding="utf-8"))["questions"] for n in (4, 5, 6)}
SHOTS = os.environ.get("SHOTS")
failed = []


def check(tc, name, ok, detail=""):
    if not ok:
        failed.append(tc)
    print("PASS" if ok else "FAIL", tc, name, detail)


def no_side_scroll(page):
    return page.evaluate("document.documentElement.scrollWidth <= innerWidth")


with sync_playwright() as p:
    browser = launch(p)

    # Visitors
    page = browser.new_page()
    page.goto(BASE + "#/quizzes")
    page.wait_for_selector("text=Short chapter practice")
    text = page.locator("#app").inner_text()
    check("TC-FIG-005", "visitor: quiz list shows the open chapters only", page.locator("#app .card").count() == len(OPEN) and not any("Chapter 0%d" % n in text for n in CLOSED))
    for n in CLOSED:
        page.goto(BASE + "#/quiz/ch0%d-practice" % n)
        page.wait_for_selector("#no-questions")
        check("TC-FIG-005", "visitor: Chapter 0%d quiz has no questions" % n, page.locator("#btn-start").count() == 0)
    for path in [x for n in CLOSED for x in (str(n), "%d/%d.1" % (n, n))]:
        page.goto(BASE + "#/chapter/" + path)
        page.wait_for_selector("text=Lessons for this chapter are not published yet")
        check("TC-FIG-005", "visitor: #/chapter/%s says Coming Soon" % path, page.locator(".figure").count() == 0)
    page.close()

    for device, size in (("desktop", (1280, 900)), ("phone", (390, 844))):
        page = browser.new_context(viewport={"width": size[0], "height": size[1]}).new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        for n in (4, 5, 6):
            page.goto(BASE + "?review=1#/quiz/ch0%d-practice" % n)
            page.wait_for_selector("#btn-start")
            page.click("#btn-start")
            for i, q in enumerate(QS[n]):
                page.wait_for_selector("#opt-%s-a" % q["id"])
                name = device + " " + q["id"]
                fig = q.get("figure")
                if fig and fig["type"] == "table":
                    cells = page.eval_on_selector_all(".figure-table tr", "rows => rows.map(r => [...r.children].map(c => c.textContent))")
                    check("TC-FIG-006", name + ": table shows every cell", cells == [fig["columns"]] + fig["rows"])
                    heads = page.locator(".figure-table th[scope=row]").count()
                    check("TC-FIG-006", name + ": table has a name and row headings", heads == len(fig["rows"]) and page.get_by_role("table", name=fig["caption"], exact=True).count() == 1)
                if fig and fig["type"] == "states":
                    names = page.locator(".figure-name").all_text_contents()
                    check("TC-FIG-007", name + ": diagram shows all states and events", names == [s["name"] for s in fig["states"]] and page.locator(".figure-label").all_text_contents() == [t[1] for t in fig["transitions"]])
                    check("TC-FIG-007", name + ": diagram has a text label", fig["caption"] in (page.locator(".figure-svg").get_attribute("aria-label") or ""))
                    page.locator(".figure-text summary").focus()
                    page.keyboard.press("Enter")
                    rows = page.eval_on_selector_all(".figure-text tbody tr", "rows => rows.map(r => [...r.children].map(c => c.textContent))")
                    check("TC-FIG-007", name + ": keyboard opens the same data as a table", rows == fig["transitions"] and page.locator(".figure-text tbody").is_visible())
                if fig:
                    box = page.locator(".figure .table-wrap").first
                    box.focus()
                    page.keyboard.press("ArrowRight")
                    page.wait_for_timeout(250)
                    wide = box.evaluate("e => e.scrollWidth > e.clientWidth + 1")
                    check("TC-FIG-008", name + ": wide content scrolls inside its box", no_side_scroll(page) and (not wide or box.evaluate("e => e.scrollLeft > 0")), "wide" if wide else "fits")
                    if fig["type"] == "states":
                        check("TC-FIG-008", name + ": the whole diagram fits the screen", not wide)
                    if SHOTS:
                        page.screenshot(path=os.path.join(SHOTS, "%s-%s.png" % (device, q["id"])))
                for a in q["correctAnswers"]:
                    page.click("#quiz-area label[for='opt-%s-%s']" % (q["id"], a))
                if fig and fig["type"] == "states":
                    check("TC-FIG-007", name + ": the table stays open after an answer", page.locator(".figure-text").get_attribute("open") is not None)
                page.click("#btn-submit")
                calc = page.locator(".calculation").all_text_contents()
                ok = len(calc) == 1 and calc[0].endswith("= %s" % q["calculation"]["result"]) if "calculation" in q else not calc
                check("TC-FIG-009", name + ": answer is right and the calculation is shown only when there is one", ok and "Correct!" in page.locator(".feedback").inner_text(), str(calc))
                if "steps" in q:
                    check("TC-FIG-012", name + ": step-by-step help is shown after the answer", page.locator(".steps li").all_text_contents() == q["steps"])
                if i < len(QS[n]) - 1:
                    page.click("#btn-next")
        for topic in ("4.1", "4.2", "4.3", "4.4", "4.5", "5.1", "5.2", "5.3", "5.4", "5.5", "6.1", "6.2"):
            page.goto(BASE + "?review=1#/chapter/%s/%s" % (topic[0], topic))
            page.wait_for_selector("h1:has-text('%s')" % topic)
            check("TC-FIG-010", device + " lesson " + topic + ": draft warning only for a draft", (page.locator("#lesson-review-notice").count() == 1) == (int(topic[0]) in CLOSED))
            page.wait_for_selector(".figure-table")
            check("TC-FIG-010", device + " draft lesson " + topic + " shows its table", no_side_scroll(page))
            if SHOTS:
                page.screenshot(path=os.path.join(SHOTS, "%s-lesson-%s.png" % (device, topic)), full_page=True)
        check("TC-FIG-011", device + " no page errors", not errors, str(errors))
        page.close()
    browser.close()

print("\n%s" % ("ALL PASSED" if not failed else "FAILED: " + ", ".join(failed)))
sys.exit(1 if failed else 0)
