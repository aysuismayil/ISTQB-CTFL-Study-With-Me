"""Arctic Mist layout and keyboard checks. No accounts or network services required."""
import json
import os
from playwright.sync_api import sync_playwright, expect
from site_data import launch

BASE = os.environ.get('BASE_URL', 'http://localhost:8000/')
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'data', 'syllabus.json'), encoding='utf-8') as f:
    LOCKED = sum(ch['status'] != 'Available' for ch in json.load(f)['chapters'])
WIDTHS = [320, 375, 390, 768, 861, 1024, 1440]

with sync_playwright() as pw:
    browser = launch(pw)
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.goto(BASE + '#/home')
    page.wait_for_selector('.ring')
    routes = page.locator('#nav-list a').evaluate_all('links => links.map(a => a.hash)')
    routes += ['#/chapter/1/1.' + str(i) for i in range(1, 6)] + ['#/quiz/ch01-practice']
    page.goto(BASE + '#/chapter/1/1.1')
    page.click('#btn-lesson-done')
    for theme in ['light', 'dark']:
        if theme == 'dark':
            page.focus('#theme-toggle')
            page.keyboard.press('Space')
        page.reload()
        expect(page.locator('#theme-toggle')).to_have_attribute('aria-pressed', str(theme == 'dark').lower())
        for route in routes:
            previous = page.query_selector('main h1')
            page.goto(BASE + route)
            if previous:
                previous.wait_for_element_state('hidden')
            page.wait_for_selector('main h1', state='attached')
            if route == '#/home':
                expect(page.locator('.ring').first).to_have_text('20%')
                expect(page.locator('.ring .icon')).to_have_count(LOCKED)
            elif route == '#/progress':
                expect(page.locator('progress')).to_have_attribute('value', '1')
            elif route.startswith('#/quiz/'):
                page.click('#btn-start')
                page.wait_for_selector('#q-text')
                expect(page.locator('.opt-why:visible,.opt-mark,.feedback')).to_have_count(0)
            for width in WIDTHS:
                page.set_viewport_size({'width': width, 'height': 900})
                if route == '#/home' and width <= 768:
                    page.click('.menu-toggle')
                    expect(page.locator('#site-nav')).to_be_visible()
                    page.click('.menu-toggle')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (theme, route, width)
            assert page.inner_text('main h1') not in ['Page not found', 'Something went wrong'], route
        print(theme, len(routes), 'routes at', len(WIDTHS), 'widths')
    page.goto(BASE + '#/home')
    page.wait_for_selector('.hero')
    page.emulate_media(reduced_motion='reduce')
    assert not page.evaluate("document.querySelector('.hero').getAnimations({subtree:true}).length")
    page.set_viewport_size({'width': 390, 'height': 844})
    for selector in ['#login', '#join']:
        page.focus(selector)
        page.keyboard.press('Enter')
        expect(page.locator('#auth-email')).to_be_focused()
        page.keyboard.press('Escape')
        expect(page.locator(selector)).to_be_focused()
    assert not errors, errors
    print('Motion, keyboard and console checks passed')
    browser.close()
