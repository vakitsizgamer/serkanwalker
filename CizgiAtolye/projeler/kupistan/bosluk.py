# her yonden bosluk testi: blok arka yuzu gorunen piksel sayisi 0 olmali.  python3 bosluk.py [sahne] [dilim] [dilim sayisi]
import sys,functools,threading,random,math,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
class Q(SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start()
sah=sys.argv[1];i0,N=int(sys.argv[2]),int(sys.argv[3]);r=random.Random(5);K=[]
while len(K)<72:
    x,y,z=r.uniform(-75,75),r.choice([.6,1.5,3,6,11,18,30]),r.uniform(-110,42);a=len(K)*math.tau/24+r.uniform(-.1,.1);e=r.uniform(-.9,.75);K.append(([x,y,z],[x+math.cos(a)*math.cos(e),y+math.sin(e),z+math.sin(a)*math.cos(e)]))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':640,'height':360});g.on('pageerror',lambda e:print('HATA',str(e)[:500]))
    g.goto(f'http://127.0.0.1:{sv.server_port}/tasarim.html?s={sah}&w=640&h=360');g.wait_for_function('window.hazir===true',timeout=90000);top=0;kul=0;ger=0
    if i0==0 and len(sys.argv)>4:
        # testin kendisi calisiyor mu: bir yuzu bilerek sil
        print('kirilan', g.evaluate("(()=>{let n=0;for(const m of DU.G.children){const I=m.geometry.index;for(let i=0;i<I.count;i+=6)if((i/6)%40===0){for(let k=0;k<6;k++)I.array[i+k]=0;n++}I.needsUpdate=true}return n})()"),'yuz')
    for i in range(i0,72,N):
        p0,h=K[i]
        # kamera blok icindeyse yukari tasi
        p0[1]=g.evaluate('([x,y,z])=>{let k=y;const d=()=>{for(const a of [-.3,.3])for(const b of [-.3,.3])for(const c of [-.3,.3])if(DU.get(Math.round(x+a),Math.floor(k+b),Math.round(z+c)))return true;return false};while(d()&&k<60)k+=.5;return k}',p0)
        n,d=g.evaluate(f'bosluk({p0},{[h[0],h[1]+p0[1]-K[i][0][1],h[2]]},60)');top+=n;kul+=1
        if n:
            # gercek delik cozunurlukle alan olarak buyur; kenar pikseli buyumez
            g.set_viewport_size({'width':2560,'height':1440});g.evaluate('boyut(2560,1440)');n2,_=g.evaluate(f'bosluk({p0},{[h[0],h[1]+p0[1]-K[i][0][1],h[2]]},60)');g.evaluate('boyut(640,360)');gercek=n2>=n*8 and n2>40;ger+=gercek;print('isaret',i,'640px:',n,'2560px:',n2,'GERCEK DELIK' if gercek else 'kenar pikseli')
    print(sah,'dilim',i0,'aci',kul,'isaretli piksel',top,'gercek delik',ger);b.close()
