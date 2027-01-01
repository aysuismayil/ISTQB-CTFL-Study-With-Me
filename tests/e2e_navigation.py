"""Changing pages on a slow connection: the last page that the visitor opened must stay open.

  python3 -m http.server 8000 --directory docs &
  python3 tests/e2e_navigation.py
"""
import os
import sys
import time
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:8000/")
failed = []


def check(name, ok, detail=""):
    if not ok:
        failed.append(name)
    print("PASS" if ok else "FAIL", "TC-NAV-010", name, detail)


def go(page, path):
    page.evaluate("p => { location.hash = p; }", path)


with sync_playwright() as p:
    browser = getattr(p, os.environ.get("BROWSER", "chromium")).launch()
    for device, size in (("desktop", (1280, 900)), ("phone", (390, 844))):
        page = browser.new_context(viewport={"width": size[0], "height": size[1]}).new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))

        def slow(route):
            if "/data/chapter-0" in route.request.url:
                time.sleep(0.7)
            route.continue_()

        page.route("**/data/*.json", slow)
        page.goto(BASE + "#/resources")
        page.wait_for_selector("h1:has-text('Official Resources')")
        go(page, "#/progress")
        page.wait_for_timeout(100)
        go(page, "#/resources")
        page.wait_for_timeout(3500)
        title = page.locator("h1").inner_text()
        check(device + ": a late page does not replace the new page", title == "Official Resources", title)
        go(page, "#/progress")
        page.wait_for_selector("#progress-table", timeout=8000)
        check(device + ": the slow page still opens when the visitor goes back", True)
        page.close()

        # A late page must not close a quiz that has already started.
        page = browser.new_context(viewport={"width": size[0], "height": size[1]}).new_page()
        page.goto(BASE + "#/quiz/ch01-practice")
        page.wait_for_selector("#btn-start")
        page.route("**/data/*.json", slow)
        go(page, "#/glossary")
        page.wait_for_timeout(50)
        go(page, "#/quiz/ch01-practice")
        page.wait_for_selector("h1:has-text('Practice')")
        page.click("#btn-start")
        page.wait_for_selector("#q-text")
        page.wait_for_timeout(3500)
        check(device + ": a started quiz stays open", page.locator("#q-text").count() == 1, page.locator("h1").inner_text())
        page.close()

        page = browser.new_context(viewport={"width": size[0], "height": size[1]}).new_page()
        for path, title in (("#/glossary", "Glossary"), ("#/progress", "My Progress"), ("#/quizzes", "Interactive Quizzes"), ("#/chapter/1/1.3", "1.3")):
            page.goto(BASE + path)
            page.wait_for_selector("h1:has-text('%s')" % title)
        page.go_back()
        page.wait_for_selector("h1:has-text('Interactive Quizzes')")
        check(device + ": normal navigation and the Back button work", not errors, str(errors))
        page.close()
    browser.close()

print("\n%s" % ("ALL PASSED" if not failed else "FAILED: %d" % len(failed)))
sys.exit(1 if failed else 0)
