# kesme çevresi denetimi: python3 kesme.py k çıktı.jpg → kesmeden sonraki ilk karede (ya da önceki son karede) görünüp kaybolan şeyler
import sys,json,subprocess,numpy as np
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
k=int(sys.argv[1]);Q=(int(json.load(open('data.json'))['D']*60)+7)//8;W,H=480,270;B=15
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html');g.wait_for_timeout(800)
    C=g.evaluate('SHOTS.map(s=>s.t)');b.close()
F={}
for t in C:
    f=round(t*60)-k*Q
    if 4<f<Q-5:F[f]=t
need={f+d for f in F for d in(-4,-3,-2,-1,0,1,2,3)}
p=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i',f'parca/{k}.mp4','-vf',f'scale={W}:{H}:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
K={};i=0
while True:
    r=p.stdout.read(W*H*3)
    if len(r)<W*H*3:break
    if i in need:K[i]=np.frombuffer(r,np.uint8).reshape(H,W,3)
    i+=1
d=lambda a,b:np.abs(K[a].astype(float)-K[b]).mean(2).reshape(H//B,B,W//B,B).mean((1,3))
S=[]
for f,t in sorted(F.items()):
    a1,a2=d(f,f+1),d(f+1,f+2);b1,b2=d(f-1,f-2),d(f-2,f-3)
    s=(a1>7)&(a1>3*a2+2);q=(b1>7)&(b1>3*b2+2)
    if s.any():print('%.3f ILK  blok %d fark %.0f'%(t,s.sum(),a1[s].max()));S.append((t,'ILK',f,s))
    if q.any():print('%.3f SON  blok %d fark %.0f'%(t,q.sum(),b1[q].max()));S.append((t,'SON',f-2,q))
print('parca',k,'kesme',len(F),'supheli',len(S))
if S:
    o=Image.new('RGB',(2*W+8,len(S)*(H+4)))
    for j,(t,n,f,s) in enumerate(S):
        for m in(0,1):
            im=Image.fromarray(K[f+m]).copy();dr=ImageDraw.Draw(im)
            for y,x in np.argwhere(s):dr.rectangle((x*B,y*B,x*B+B,y*B+B),outline='red')
            dr.text((200,4),f'{t:.2f} {n}',fill='red',stroke_width=2,stroke_fill='white');o.paste(im,(m*(W+8),j*(H+4)))
    o.save(sys.argv[2],quality=85)
