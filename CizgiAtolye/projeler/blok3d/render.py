# python3 render.py bak out.jpg t1 t2 ...  |  python3 render.py cek [isci=4]
import sys,os,io,threading,time,functools,subprocess
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
D=os.path.dirname(os.path.abspath(__file__));FPS=60;SURE=15
class Q(SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def sun():
    s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_port
def ac(p,port,w,h):
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':w,'height':h})
    g.on('console',lambda m:print('konsol',m.type,m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'fallback' not in m.text else None);g.on('pageerror',lambda e:print('HATA',str(e)[:900]))
    g.goto(f'http://127.0.0.1:{port}/index.html?w={w}&h={h}');g.wait_for_function('window.hazir===true',timeout=60000);return b,g
if sys.argv[1]=='bak':
    w,h=(360,640) if os.environ.get('B')!='1' else (1080,1920)
    with sync_playwright() as p:
        b,g=ac(p,sun(),w,h);T=[float(x) for x in sys.argv[3:]];n=len(T);c=min(n,int(os.environ.get('C',6)));W=Image.new('RGB',(c*w,-(-n//c)*h));t0=time.time()
        for i,t in enumerate(T):
            g.evaluate(f'ciz({t})');im=Image.open(io.BytesIO(g.screenshot())).convert('RGB');ImageDraw.Draw(im).text((6,4),f'{t:.2f}',fill='red');W.paste(im,(i%c*w,i//c*h))
        print('kare/sn sure',(time.time()-t0)/n);W.save(sys.argv[2],quality=90);b.close()
elif sys.argv[1]=='cek':
    N=int(sys.argv[2]) if len(sys.argv)>2 else 4;os.makedirs(D+'/fr',exist_ok=True)
    P=[subprocess.Popen([sys.executable,__file__,'isci',str(i),str(N)]) for i in range(N)];sys.exit(max(q.wait() for q in P))
else:
    i,N=int(sys.argv[2]),int(sys.argv[3])
    with sync_playwright() as p:
        b,g=ac(p,sun(),1080,1920)
        for f in range(i,FPS*SURE,N):
            o=f'{D}/fr/{f:05d}.jpg'
            if os.path.exists(o):continue
            g.evaluate(f'ciz({f/FPS})');g.screenshot(path=o+'.tmp',type='jpeg',quality=96);os.rename(o+'.tmp',o)
        b.close()
