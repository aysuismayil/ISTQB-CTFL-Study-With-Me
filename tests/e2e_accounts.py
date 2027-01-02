"""Use a real supabase-js bundle and local simulated HTTP endpoints. No cloud writes."""
import json
import os
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright, expect
from site_data import BROWSER, launch

BASE = os.environ.get('BASE_URL', 'http://localhost:8000/')
SDK = Path(os.environ['SUPABASE_JS'])
DATA = Path(__file__).parent.parent / 'docs' / 'data'
LESSONS = sum(len(json.loads((DATA / ch['contentFile']).read_text(encoding='utf-8'))['topics'])
              for ch in json.loads((DATA / 'syllabus.json').read_text(encoding='utf-8'))['chapters'] if ch['status'] == 'Available')
USER = {'id': '11111111-1111-1111-1111-111111111111', 'email': 'student@example.org'}
row = {}
offline = False
errors = []
uncaught = []  # errors that nobody handled, reported by the page itself
WATCH = '''for (const type of ['error', 'unhandledrejection'])
  addEventListener(type, (e) => console.error('UNCAUGHT ' + String((e.reason && e.reason.message) || e.message || e.reason)));'''
# Firefox also reports errors that the library has already handled: supabase-js tries a lock without waiting
# and skips one token refresh when the lock is busy. If it were not handled, it would be in "uncaught".
HANDLED_IN_FIREFOX = 'Navigator LockManager lock'


def handle(route):
    request = route.request
    url = urlsplit(request.url)
    headers = {'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,GET,PATCH,PUT',
               'access-control-allow-headers': request.headers.get('access-control-request-headers', '*')}
    if request.method == 'OPTIONS':
        return route.fulfill(headers=headers, status=204)
    if url.hostname == 'cdn.jsdelivr.net':
        return route.fulfill(headers=headers, path=SDK, content_type='application/javascript')
    if offline:
        return route.abort()
    if url.path.endswith('/token') and request.post_data_json.get('password') == 'wrong':
        return route.fulfill(headers=headers, status=400, json={'error_code': 'invalid_credentials', 'message': 'Invalid credentials'})
    if url.path.endswith('/verify') and request.post_data_json.get('token_hash') == 'expired':
        return route.fulfill(headers=headers, status=403, json={'error_code': 'otp_expired', 'message': 'Link expired'})
    if url.path.endswith('/authorize'):
        query = parse_qs(url.query)
        assert query['provider'] == ['google'] and query['redirect_to'] == [BASE]
        assert query['code_challenge_method'] == ['s256']
        back = BASE + '?error=access_denied'
        if BROWSER == 'webkit':  # Playwright cannot simulate a 302 in WebKit, so a small page goes back
            return route.fulfill(content_type='text/html', body='<script>location.replace(' + json.dumps(back) + ')</script>')
        return route.fulfill(status=302, headers={'location': back})
    if url.path.endswith(('/token', '/verify')):
        return route.fulfill(headers=headers, json={'access_token': 'test', 'refresh_token': 'test',
                              'expires_in': 3600, 'token_type': 'bearer', 'user': USER})
    if url.path.endswith(('/logout', '/recover', '/user', '/signup')):
        return route.fulfill(headers=headers, json=USER)
    assert url.path == '/rest/v1/progress', url.path
    if request.method == 'GET':
        return route.fulfill(headers=headers, json=[row] if row else [])
    if request.method == 'PATCH':
        assert parse_qs(url.query)['revision'] == ['eq.' + str(row['revision'])]
    else:
        assert not row
        row['revision'] = 1
    row.update(request.post_data_json)
    return route.fulfill(headers=headers, json={'revision': row['revision']})


def page(width):
    p = browser.new_page(viewport={'width': width, 'height': 820})
    p.route('https://**/*', handle)
    p.add_init_script(WATCH)
    p.on('console', lambda m: uncaught.append(m.text) if m.text.startswith('UNCAUGHT') else None)
    p.on('pageerror', lambda error: errors.append(str(error)))
    p.set_default_timeout(6000)
    p.goto(BASE)
    p.wait_for_selector("#cert-name")
    return p


def login(p):
    p.click('#login')
    p.fill('#auth-email', USER['email'])
    p.fill('#auth-pass', 'Example passphrase 1')
    p.click('#auth-submit')
    expect(p.locator('#sync-status')).to_have_text('Synced')


with sync_playwright() as pw:
    browser = launch(pw)
    laptop = page(1280)
    laptop.goto(BASE + '#/chapter/1/1.1')
    laptop.click('#btn-lesson-done')
    laptop.click('#join')
    laptop.fill('#auth-email', USER['email'])
    laptop.fill('#auth-pass', 'Example passphrase 1')
    laptop.fill('#auth-confirm', 'different')
    laptop.click('#auth-submit')
    expect(laptop.locator('#auth-message')).to_have_text('Passwords do not match.')
    laptop.keyboard.press('Escape')
    laptop.evaluate("Progress.recordQuiz({setId:'x', title:'Quiz', mode:'study', correct:9, total:10})")
    login(laptop)
    assert '1.1' in row['data']['lessons']
    assert laptop.evaluate('localStorage.getItem(Progress.KEY) === null')
    phone = page(375)
    phone.evaluate("Progress.recordQuiz({setId:'x', title:'Quiz', mode:'study', correct:5, total:10})")
    login(phone)
    phone.goto(BASE + '#/progress')
    expect(phone.locator('#progress-table')).to_contain_text(f'1 / {LESSONS}')
    expect(phone.locator('main')).to_contain_text('Resume lesson 1.1')
    assert row['data']['quizzes']['x']['attempts'] == 2
    assert row['data']['quizzes']['x']['best']['pct'] == 90
    assert row['data']['quizzes']['x']['latest']['pct'] == 50
    offline = True
    laptop.goto(BASE + '#/chapter/1/1.2')
    laptop.click('#btn-lesson-done')
    expect(laptop.locator('#sync-status')).to_contain_text('Saved locally')
    offline = False
    laptop.reload()
    expect(laptop.locator('#sync-status')).to_have_text('Synced')
    phone.evaluate("window.dispatchEvent(new Event('focus'))")
    expect(phone.locator('#progress-table')).to_contain_text(f'2 / {LESSONS}')
    phone.click('#member summary')
    phone.click('#logout')
    expect(phone.locator('#progress-table')).to_contain_text(f'0 / {LESSONS}')
    assert not phone.evaluate('Object.keys(localStorage).some(k=>k.includes("11111111"))')
    login(phone)
    expect(phone.locator('#progress-table')).to_contain_text(f'2 / {LESSONS}')
    form = page(390)
    form.click('#join')
    form.fill('#auth-email', USER['email'])
    form.fill('#auth-pass', 'Example passphrase 1')
    form.fill('#auth-confirm', 'Example passphrase 1')
    form.click('#auth-submit')
    expect(form.locator('#auth-message')).to_contain_text('Check your inbox')
    form.fill('#auth-pass', 'wrong')
    form.click('#auth-submit')
    expect(form.locator('#auth-message')).to_contain_text('Incorrect')
    form.click('#forgot')
    form.click('#auth-submit')
    expect(form.locator('#auth-message')).to_contain_text('reset link')
    form.goto(BASE + '?token_hash=expired&type=recovery')
    form.click('#auth-submit')
    expect(form.locator('#auth-message')).to_contain_text('expired')
    form.goto(BASE + '?token_hash=example&type=recovery')
    form.click('#auth-submit')
    form.fill('#auth-pass', 'A new passphrase!')
    form.fill('#auth-confirm', 'A new passphrase!')
    form.click('#auth-submit')
    expect(form.locator('#auth-dialog')).not_to_be_visible()
    oauth = page(390)
    oauth.click('#login')
    oauth.click('#google-login')
    expect(oauth.locator('#auth-message')).to_contain_text('cancelled')
    # Default email templates return a PKCE code via Supabase's verify endpoint.
    signup = page(390)
    signup.click('#join')
    signup.fill('#auth-email', USER['email'])
    signup.fill('#auth-pass', 'Example passphrase 1')
    signup.fill('#auth-confirm', 'Example passphrase 1')
    signup.click('#auth-submit')
    expect(signup.locator('#auth-message')).to_contain_text('Check your inbox')
    signup.goto(BASE + '?code=signup-example')
    expect(signup.locator('#sync-status')).to_have_text('Synced')
    expect(signup.locator('#auth-dialog')).not_to_be_visible()
    reset = page(390)
    reset.click('#login')
    reset.click('#forgot')
    reset.fill('#auth-email', USER['email'])
    reset.click('#auth-submit')
    expect(reset.locator('#auth-message')).to_contain_text('reset link')
    reset.goto(BASE + '?code=recovery-example')
    expect(reset.locator('#auth-title')).to_have_text('Set new password')
    reset.fill('#auth-pass', 'A stronger password!')
    reset.fill('#auth-confirm', 'A stronger password!')
    reset.click('#auth-submit')
    expect(reset.locator('#auth-dialog')).not_to_be_visible()
    verification = page(375)
    verification.goto(BASE + '?token_hash=example&type=email')
    verification.click('#auth-submit')
    expect(verification.locator('#sync-status')).to_have_text('Synced')
    assert row['data']['quizzes']['x']['attempts'] == 2
    assert not uncaught, uncaught
    if BROWSER == 'firefox':
        errors = [e for e in errors if HANDLED_IN_FIREFOX not in e]
    assert not errors, errors
    # The check above must really see an error that nobody handles
    verification.evaluate("() => { Promise.reject(new Error('test ' + 'lock')); }")
    verification.wait_for_timeout(200)
    assert uncaught == ['UNCAUGHT test lock'], uncaught
    print('Guest migration, sign-in, offline retry, focus, sign-out and recovery passed.')
    browser.close()
