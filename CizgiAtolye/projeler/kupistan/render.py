# bak out.jpg t1 t2 .. (W=640 C=4)  |  bolum k -> orta anlar  |  cek k[,k2] [isci=4]  (kareler fr/, bitince bol/kNN.mp4)
import sys,os,io,json,threading,time,functools,subprocess
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
D=os.path.dirname(os.path.abspath(__file__));FPS=30;J=json.load(open(D+'/data.json'));LN=J['L']
def sinir():
    n=max(l['k'] for l in LN);R=[0]
    for k in range(2,n+1):s=min(l['s'] for l in LN if l['k']==k);e=max(l['e'] for l in LN if l['k']==k-1);R.append(s-min(1.75,(s-e)*.86))
    return R+[J['D']]
S=sinir();kk=lambda t:max(i for i in range(13) if S[i]<=t+1e-6)+1
class Q(SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
def sun():
    s=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_port
def ac(p):return p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
def say(b,port,k,w,h):
    g=b.new_page(viewport={'width':w,'height':h});g.on('console',lambda m:print('konsol',m.type,m.text[:600]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'fallback' not in m.text and '404' not in m.text else None);g.on('pageerror',lambda e:print('HATA',str(e)[:900],flush=True))
    g.goto(f'http://127.0.0.1:{port}/film.html?k={k}&w={w}&h={h}');g.wait_for_function('window.hazir===true',timeout=90000);return g
def bak(cik,T,w,n=3):
    h=w*9//16;R={};T=sorted(T);c=min(len(T),int(os.environ.get('C',4)))
    def is_(P):
        with sync_playwright() as p:
            b=ac(p);port=sun();g=None;k0=None
            for t in P:
                k=kk(t)
                if k!=k0:
                    if g:g.close()
                    g=say(b,port,k,w,h);k0=k
                i=g.evaluate(f'ciz({t})');im=Image.open(io.BytesIO(g.screenshot())).convert('RGB')
                q=ImageDraw.Draw(im);q.rectangle([0,0,92,15],fill='black');nn=[j+1 for j,l in enumerate(LN) if l['s']-.1<=t<l['e']+.1];q.text((3,2),f'{t:.2f} #{nn[0] if nn else "-"} p{i}',fill='yellow');R[t]=im
            b.close()
    m=-(-len(T)//n);X=[T[i*m:(i+1)*m] for i in range(n)];X=[x for x in X if x];H=[threading.Thread(target=is_,args=(x,)) for x in X];[x.start() for x in H];[x.join() for x in H]
    O=Image.new('RGB',(c*w,-(-len(T)//c)*h))
    for i,t in enumerate(T):
        if t in R:O.paste(R[t],(i%c*w,i//c*h))
    O.save(cik,quality=88)
if __name__=='__main__':
    a=sys.argv
    if a[1]=='bak':t0=time.time();T=[float(x) for x in a[3:]];bak(a[2],T,int(os.environ.get('W',640)),int(os.environ.get('N',3)));print('sn/kare',round((time.time()-t0)/len(T),2))
    elif a[1]=='bolum':
        k=int(a[2]);A=[l for l in LN if l['k']==k];T=[round((l['s']+l['e'])/2,2) for l in A];bak(a[3],T,int(os.environ.get('W',480)));print(k,S[k-1],S[k])
    elif a[1]=='sinir':print([round(x,2) for x in S])
    elif a[1]=='cek':
        N=int(a[3]) if len(a)>3 else 4;os.makedirs(D+'/bol',exist_ok=True)
        for k in a[2].split(','):
            k=int(k);d=f'{D}/fr/{k}';os.makedirs(d,exist_ok=True);A,Z=round(S[k-1]*FPS),round(S[k]*FPS);t0=time.time()
            for tur in range(3):
                P=[subprocess.Popen([sys.executable,__file__,'isci',str(k),str(i),str(N)]) for i in range(N)];[q.wait() for q in P]
                if len([x for x in os.listdir(d) if x.endswith('.jpg')])==Z-A:break
            n=len([x for x in os.listdir(d) if x.endswith('.jpg')]);assert n==Z-A,(k,n,Z-A)
            o=f'{D}/bol/k{k:02d}.mp4';subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-start_number',str(A),'-i',d+'/%05d.jpg','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-f','mp4',o+'.tmp'],check=True);os.rename(o+'.tmp',o);subprocess.run(['rm','-rf',d]);print('bitti',k,n,'kare',round(time.time()-t0),'sn',flush=True)
    else:
        k,i,N=map(int,a[2:5]);d=f'{D}/fr/{k}';A,Z=round(S[k-1]*FPS),round(S[k]*FPS)
        with sync_playwright() as p:
            b=ac(p);g=say(b,sun(),k,1920,1080)
            for f in range(A+i,Z,N):
                o=f'{d}/{f:05d}.jpg'
                if os.path.exists(o):continue
                g.evaluate(f'ciz({(f+.5)/FPS})');g.screenshot(path=o+'.tmp',type='jpeg',quality=95);os.rename(o+'.tmp',o)
            b.close()
