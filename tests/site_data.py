"""Shared by the browser tests: the browser to use, and what the site has to show by its data files."""
import json
import os
import shutil

from playwright.sync_api import Page

DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "data")
BROWSER = os.environ.get("BROWSER", "chromium")  # chromium, firefox or webkit


def read(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


CHAPTERS = read("syllabus.json")["chapters"]
OPEN = [c["number"] for c in CHAPTERS if c["status"] == "Available"]
CLOSED = [c["number"] for c in CHAPTERS if c["status"] != "Available"]
MOCKS = read("question-sets.json")["mockExams"]
OPEN_MOCKS = [m for m in MOCKS if m["status"] == "Available"]


def launch(p):
    if BROWSER == "webkit":
        # In about 1 of 200 reloads, WebKit shows the page but never sends the "load" event, and goto() would
        # wait for 30 seconds. So goto() waits for the document, and each test then waits for the real content.
        goto = Page.goto
        Page.goto = lambda page, url, **options: goto(page, url, **{"wait_until": "domcontentloaded", **options})
    chrome = shutil.which("google-chrome") or shutil.which("chromium")
    return getattr(p, BROWSER).launch(**({"executable_path": chrome} if BROWSER == "chromium" and chrome else {}))


def phone(width=375, height=740):
    """Firefox has no mobile mode in Playwright, so it only gets the small screen and touch."""
    return dict({"viewport": {"width": width, "height": height}, "has_touch": True}, **({} if BROWSER == "firefox" else {"is_mobile": True}))
