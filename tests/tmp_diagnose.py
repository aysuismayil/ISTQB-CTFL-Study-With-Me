import os,time,subprocess,sys
from playwright.sync_api import sync_playwright
s=subprocess.Popen([sys.executable,'tests/serve.py','8201'],stderr=subprocess.DEVNULL); time.sleep(1); B='http://localhost:8201/'
with sync_playwright() as p:
    b=getattr(p,os.environ.get('BROWSER','webkit')).launch(); pg=b.new_page(); n=int(os.environ.get('N','500')); late=0; usable=0; bad=0
    for i in range(n):
        try:
            pg.goto(B+('?review=1#/quiz/ch01-practice' if i%2 else '#/home'),wait_until='domcontentloaded',timeout=15000)
            if i%2:
                pg.click('#btn-start'); pg.wait_for_selector('#q-text'); pg.locator('#quiz-area label').first.click(); pg.click('#btn-submit'); continue
            pg.wait_for_selector('#cert-name'); t=time.time()
            while pg.evaluate('document.readyState')!='complete' and time.time()-t<5: time.sleep(.05)
            if pg.evaluate('document.readyState')=='complete': continue
            late+=1
            pg.evaluate("location.hash='#/quiz/ch02-practice'"); pg.click('#btn-start'); pg.wait_for_selector('#q-text'); pg.locator('#quiz-area label').first.click(); pg.click('#btn-submit'); pg.wait_for_selector('.feedback')
            pg.evaluate("location.hash='#/glossary'"); pg.wait_for_selector("h1:has-text('Glossary')")
            res=pg.evaluate("performance.getEntriesByType('resource').filter(r=>!r.responseEnd).map(r=>r.name)"); usable+=1
            print('  load event is late at',i,'- quiz and glossary work. Open resources:',res,'images',pg.evaluate("[...document.images].filter(i=>!i.complete).map(i=>i.src)"),flush=True)
        except Exception as e: bad+=1; print('  NOT USABLE',i,str(e)[:300],flush=True)
    print('loads',n,'late',late,'usable',usable,'not usable',bad,flush=True)
s.kill(); os._exit(0)
