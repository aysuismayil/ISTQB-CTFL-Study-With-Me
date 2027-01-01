import functools,os,threading,time,shutil,tempfile,re,sys
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
DOCS=os.path.abspath('docs'); log={}
def serve(port,d,proto):
    class H(SimpleHTTPRequestHandler):
        protocol_version=proto
        def log_message(s,*a): pass
        def do_GET(s):
            k=(port,s.path); log[k]=log.get(k,0)+1; super().do_GET(); log[k]-=1
    class S(ThreadingHTTPServer): request_queue_size=128
    srv=S(('127.0.0.1',port),functools.partial(H,directory=d)); threading.Thread(target=srv.serve_forever,daemon=True).start()
plain=tempfile.mkdtemp(); shutil.copytree(DOCS,plain,dirs_exist_ok=True)
# comparison: same files are loaded, but the site code does not run
h=open(plain+'/index.html').read(); h=re.sub(r'<script([^>]*)src="([^"]+)"([^>]*)></script>',r'<link rel="preload" as="script" href="\2">',h)
open(plain+'/index.html','w').write(h+'<main><h1>plain</h1></main>')
serve(8201,DOCS,'HTTP/1.0'); serve(8202,DOCS,'HTTP/1.1'); serve(8203,plain,'HTTP/1.0')
with sync_playwright() as p:
    b=getattr(p,os.environ.get('BROWSER','webkit')).launch()
    for name,base,work in (('site, used page','http://localhost:8201/',1),('site, used page, keep-alive','http://localhost:8202/',1),('site, 127.0.0.1','http://127.0.0.1:8201/',1),('plain page, no site code','http://localhost:8203/',0)):
        pg=b.new_page(); pend={}; con=[]
        pg.on('request',lambda r:pend.__setitem__(r.url,time.time())); pg.on('requestfinished',lambda r:pend.pop(r.url,None)); pg.on('requestfailed',lambda r:pend.pop(r.url,None)); pg.on('console',lambda m:con.append(m.text))
        hang=0; slow=0; n=160; t0=time.time()
        for i in range(n):
            pend.clear(); t=time.time(); u=base+('?review=1#/quiz/ch01-practice' if i%2 else '#/home')
            try:
                pg.goto(u,timeout=10000)
                if work and i%2: pg.click('#btn-start'); pg.wait_for_selector('#q-text'); pg.locator('#quiz-area label').first.click(); pg.click('#btn-submit')
            except Exception as e:
                hang+=1
                try: st=pg.evaluate("()=>[location.href,document.readyState,(document.querySelector('main h1')||{}).textContent]",)
                except Exception as x: st=str(x)[:80]
                print('  HANG',name,i,u,'| state',st,'| pending',[(k[-50:],round(time.time()-v,1)) for k,v in pend.items()][:6],'| server busy',[k for k,v in log.items() if v>0][:4],'|',str(e).split('\n')[0][:80],flush=True)
                time.sleep(1); pg.close(); pg=b.new_page()
                pg.on('request',lambda r:pend.__setitem__(r.url,time.time())); pg.on('requestfinished',lambda r:pend.pop(r.url,None)); pg.on('requestfailed',lambda r:pend.pop(r.url,None))
            slow+=time.time()-t>3
        print(name,'| loads',n,'hangs',hang,'slow',slow,'seconds',round(time.time()-t0),flush=True); pg.close()
