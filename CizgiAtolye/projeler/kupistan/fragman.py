# dikey fragman: bak out.jpg [t..]  |  cek [isci=3] -> fragman_ham.mp4
import sys,os,io,json,re,subprocess,threading,time
from render import sun,ac,D
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
FPS=30
def kurgu():
    r=subprocess.run(['node','--input-type=module','-e',f"import('{D}/src/fragkurgu.js').then(m=>console.log(JSON.stringify({{FR:m.FR,S:m.SURE}})))"],capture_output=True,text=True);assert r.returncode==0,r.stderr;return json.loads(r.stdout)
Z=kurgu();FR=Z['FR'];SURE=Z['S'];cek_=lambda tt:max(i for i,s in enumerate(FR) if s['t0']<=tt+1e-9)
def say(b,port,k,w,h):
    g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:print('HATA',str(e)[:900],flush=True));g.on('console',lambda m:print('konsol',m.text[:400]) if m.type=='error' and '404' not in m.text else None)
    g.goto(f'http://127.0.0.1:{port}/fragman.html?k={k}&w={w}&h={h}');g.wait_for_function('window.hazir===true',timeout=90000);return g
def isle(T,w,h,cik):
    with sync_playwright() as p:
        b=ac(p);port=sun();g=None;k0=None
        for f,tt in T:
            k=FR[cek_(tt)]['k']
            if k!=k0:
                if g:g.close()
                g=say(b,port,k,w,h);k0=k
            g.evaluate(f'ciz({tt})');cik(f,tt,g)
        b.close()
if __name__=='__main__':
    a=sys.argv
    if a[1]=='sure':print(round(SURE,2),[(i,s['k'],round(s['t0'],2),round(s['b']-s['a'],2)) for i,s in enumerate(FR)])
    elif a[1]=='bak':
        w=int(os.environ.get('W',360));h=w*16//9;c=int(os.environ.get('C',7));T=[float(x) for x in a[3:]] or [round(q,2) for s in FR for q in (s['t0']+.35,s['t1']-.3)];T=sorted(T);R={}
        def f(i,tt,g):R[tt]=Image.open(io.BytesIO(g.screenshot())).convert('RGB')
        m=-(-len(T)//3);H=[threading.Thread(target=isle,args=([(0,t) for t in T[i*m:(i+1)*m]],w,h,f)) for i in range(3) if T[i*m:(i+1)*m]];[x.start() for x in H];[x.join() for x in H]
        O=Image.new('RGB',(c*w,-(-len(T)//c)*h))
        for i,t in enumerate(T):q=ImageDraw.Draw(R[t]);q.rectangle([0,0,70,14],fill='black');q.text((3,2),f'{t:.2f} c{cek_(t)}',fill='yellow');O.paste(R[t],(i%c*w,i//c*h))
        O.save(a[2],quality=88)
    elif a[1]=='cek':
        N=int(a[2]) if len(a)>2 else 3;d=D+'/fr/frag';subprocess.run(['rm','-rf',d]);os.makedirs(d);n=round(SURE*FPS);t0=time.time()
        P=[subprocess.Popen([sys.executable,__file__,'isci',str(i),str(N)]) for i in range(N)];[q.wait() for q in P];v=len(os.listdir(d));assert v==n,(v,n)
        subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',d+'/%05d.jpg','-c:v','libx264','-crf','15','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv',D+'/fragman_ham.mp4'],check=True);subprocess.run(['rm','-rf',d]);print('bitti',n,'kare',round(time.time()-t0),'sn')
    elif a[1]=='isci':
        i,N=int(a[2]),int(a[3]);n=round(SURE*FPS);isle([(f,(f+.5)/FPS) for f in range(i,n,N)],1080,1920,lambda f,tt,g:g.screenshot(path=f'{D}/fr/frag/{f:05d}.jpg',type='jpeg',quality=96))
