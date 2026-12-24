# python3 tasarim.py sahne out.jpg [genislik] ["px,py,pz,hx,hy,hz,fov" ...]
import sys,io;sys.argv_=sys.argv;import functools,threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from PIL import Image
import os;D=os.path.dirname(os.path.abspath(__file__))
class Q(SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start()
w=int(sys.argv[3]) if len(sys.argv)>3 else 1280;h=w*9//16
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':w,'height':h})
    g.on('console',lambda m:print(m.type,m.text[:500]) if m.type in('error','warning') and 'GPU stall' not in m.text and '404' not in m.text and 'fallback' not in m.text else None);g.on('pageerror',lambda e:print('HATA',str(e)[:900]))
    g.goto(f'http://127.0.0.1:{sv.server_port}/tasarim.html?s={sys.argv[1]}&w={w}&h={h}');g.wait_for_function('window.hazir===true',timeout=90000)
    K=sys.argv[4:]
    if not K:Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(sys.argv[2],quality=93)
    for i,k in enumerate(K):
        v=[float(x) for x in k.split(',')];g.evaluate(f'kamera({v[:3]},{v[3:6]},{v[6]})');Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(sys.argv[2].replace('.jpg',f'{i}.jpg'),quality=93)
    print(sys.argv[1],"kare ms",round(g.evaluate("(()=>{const t=performance.now();ciz(3);const b=new Uint8Array(4),l=document.querySelector(\"canvas\").getContext(\"webgl2\");l.readPixels(0,0,1,1,l.RGBA,l.UNSIGNED_BYTE,b);return performance.now()-t})()")));b.close()
