# çekim ORTASINDA ani değişim: python3 ani.py k [out.jpg]  → kesme olmadığı hâlde tek karede değişip öyle kalan bölgeler (eşya/kişi aniden belirir, kaybolur, büyür)
import sys,json,subprocess,numpy as np
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
k=int(sys.argv[1]);Q=(int(json.load(open('data.json'))['D']*60)+7)//8;W,H=480,270;B=15
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html')
    KS=set(g.evaluate('SHOTS.map(s=>Math.ceil(s.t*60-.02))'));b.close()
# kişilerin kutusu (ekran pikseli): yüz ve kollar el.py'de ayrıca denetlenir, altyazı ve sayaç hariç tutulur
KJ='''(f)=>{const R=[];for(const i of [f-1,f]){const t=(i+.01)/60;render(t);const c=cam(t);for(const id of ['PA','PH','T','O','B']){if(!vis_(id,t))continue;const w=track(id,t),p=scr(w.x,w.y,t),H={PA:400,PH:430,T:390,O:390,B:360}[id]*1.02,W={PA:200,PH:225,T:200,O:215,B:190}[id];R.push([p[0]+420-W*c.z,p[1]-840-H*c.z,p[0]+420+W*c.z,p[1]-840+30*c.z])}}return R}'''
r=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i',f'parca/{k}.mp4','-vf',f'scale={W}:{H}:flags=area','-pix_fmt','gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
bl=lambda x:x.reshape(H//B,B,W//B,B).mean((1,3))
P=[];D=[];F=[];i=0;prev=None;out=[]
def fr():
    d=r.stdout.read(W*H);return np.frombuffer(d,np.uint8).reshape(H,W).astype(np.float32) if len(d)==W*H else None
h=[]  # son 4 fark
while True:
    f=fr()
    if f is None:break
    if prev is not None:
        d=bl(np.abs(f-prev));h.append((i,d,prev,f))
        if len(h)>5:h.pop(0)
        if len(h)==5:
            a=h[2];n=np.maximum(np.maximum(h[0][1],h[1][1]),np.maximum(h[3][1],h[4][1]))
            if k*Q+a[0] not in KS and all(k*Q+h[j][0] not in KS for j in (1,3)):
                m=(a[1]>16)&(a[1]>3.2*(n+1.5))
                if m.sum()>=2:out.append((k*Q+a[0],int(m.sum()),float(a[1][m].max()),a[2].copy(),a[3].copy(),m))
    prev=f;i+=1
pw=sync_playwright().start();b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html');o2=[]
for o in out:
    m=o[5].copy();m[15:,:]=0;m[:3,28:]=0;m[:3,:5]=0
    if m.sum()<2:continue
    for x0,y0,x1,y1 in g.evaluate(KJ,o[0]):
        for y,x in np.argwhere(m):
            if x0<(x+.5)*B*4<x1 and y0<(y+.5)*B*4<y1:m[y,x]=0
    if m.sum()>=2:o2.append((o[0],int(m.sum()),o[2],o[3],o[4],m))
out=o2;b.close();pw.stop()
for o in out:print('%.3f sn  blok %d  fark %d  @%d,%d'%(o[0]/60,o[1],o[2],np.argwhere(o[5])[0][1]*B*4,np.argwhere(o[5])[0][0]*B*4))
if len(sys.argv)>2 and out:
    out=sorted(out,key=lambda o:-o[1])[:30];out.sort(key=lambda o:o[0]);C=2;G=Image.new('RGB',(C*964,((len(out)+C-1)//C)*274))
    for n,o in enumerate(out):
        for j in (0,1):
            im=Image.fromarray(o[3+j].astype(np.uint8)).convert('RGB');dr=ImageDraw.Draw(im)
            for y,x in np.argwhere(o[5]):dr.rectangle([x*B,y*B,x*B+B,y*B+B],outline='red')
            dr.text((200,2),'%.3f'%(o[0]/60),fill='yellow',stroke_width=2,stroke_fill='black');G.paste(im,((n%C)*964+j*482,n//C*274))
    G.save(sys.argv[2],quality=85)
print('parca',k,'ani',len(out))
