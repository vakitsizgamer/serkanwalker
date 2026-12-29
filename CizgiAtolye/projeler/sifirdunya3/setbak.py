# set önizleme: python3 setbak.py out.jpg "piknik|cayir|…" [x z gs]
import sys,io
from PIL import Image
from playwright.sync_api import sync_playwright
names=sys.argv[2].split('|');x,z,gs=(float(v) for v in (sys.argv[3:6] if len(sys.argv)>5 else (540,.84,1745)))
src='\n'.join(open('src/'+f).read() for f in ('set_sifir.js','film_set.js'))
html='''<html><style>body{margin:0}@font-face{font-family:PP;src:url(font/%s)}</style><svg id=s width=1920 height=1080 viewBox="-420 840 1920 1080" xmlns="http://www.w3.org/2000/svg"></svg><script>const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let M_=0;const MOR=()=>M_,HAC=()=>M_,BTM=()=>M_,GNS=()=>260+M_*320,PENI=()=>'',DEVK=()=>'',DENZ=()=>'';%s
function ciz(n,cx,z,gs,m){M_=m;const L=eval('FS.'+n);let h=SF.defs;for(const k of L){const o=k.o?k.o(0):1;if(o<=0)continue;h+=`<g transform="translate(${540-cx*z} ${gs-1500*z}) scale(${z}) translate(${(cx-540)*k.p-420} 570)" opacity="${o}">${k.dyn?k.dyn(0):k.s()}</g>`}document.getElementById('s').innerHTML=h;return h.length+' '+(h.match(/NaN|undefined/g)||[]).length}</script></html>'''
import os
f=os.listdir('font')[0];open('_kare_set.html','w').write(html%(f,src));I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',e))
    g.goto('file://'+os.path.abspath('_kare_set.html'))
    for n in names:
        m=0
        if ':' in n:n,m=n.split(':')
        n=n if '(' in n else n+'()';print(n,g.evaluate(f"ciz(`{n}`,{x},{z},{gs},{m})"));I.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).resize((960,540)))
    b.close()
G=Image.new('RGB',(1920,540*((len(I)+1)//2)))
for i,m in enumerate(I):G.paste(m,(i%2*960,i//2*540))
G.save(sys.argv[1])
