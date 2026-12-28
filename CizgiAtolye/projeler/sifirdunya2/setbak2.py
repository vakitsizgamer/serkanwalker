# yeni set önizleme: python3 setbak2.py out.jpg "salon(0)|teras(1)" [x z gs] ; sonunda ham:<ifade> ile tek çizim
import sys,io,os
from PIL import Image
from playwright.sync_api import sync_playwright
names=sys.argv[2].split('|');x,z,gs=(float(v) for v in (sys.argv[3:6] if len(sys.argv)>5 else (540,.84,1745)))
src='\n'.join(open('src/'+f).read() for f in ('set_sifir.js','film_set.js','set_kale.js'))
f=[q for q in os.listdir('font') if q.endswith('ttf')][0]
html='''<html><style>body{margin:0}@font-face{font-family:PP;src:url(font/%s)}</style><svg id=s width=1920 height=1080 viewBox="-420 840 1920 1080" xmlns="http://www.w3.org/2000/svg"></svg><script>const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const MOR=()=>0,HAC=()=>0,BTM=()=>0,GNS=()=>260,PENI=()=>'',DEVK=()=>'',DENZ=()=>'',CIZGI1000=()=>'',LAMBA=()=>1,KIRMIZI=()=>0,GNB=()=>560,DEVN=()=>'',HALTIN=()=>'',KAPAC=()=>'';%s
function ciz(n,cx,z,gs){let h=SF.defs+FS.icDefs+FS.ormanDef+FK.def;if(n.startsWith('ham:'))h+=`<rect x="-420" y="840" width="1920" height="1080" fill="#8FC8F0"/><g transform="translate(${540-cx*z} ${gs-1500*z}) scale(${z})">${eval(n.slice(4))}</g>`;else for(const k of eval('FS.'+n)){h+=`<g transform="translate(${540-cx*z} ${gs-1500*z}) scale(${z}) translate(${(cx-540)*k.p-420} 570)">${k.dyn?k.dyn(1.3):k.s()}</g>`}document.getElementById('s').innerHTML=h;return h.length+' '+(h.match(/NaN|undefined/g)||[]).length}</script></html>'''
open('_kare_set.html','w').write(html%(f,src));I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',e))
    g.goto('file://'+os.path.abspath('_kare_set.html'))
    for n in names:
        print(n,g.evaluate("([n,x,z,gs])=>ciz(n,x,z,gs)",[n,x,z,gs]));I.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).resize((960,540)))
    b.close()
G=Image.new('RGB',(1920 if len(I)>1 else 960,540*((len(I)+1)//2)))
for i,m in enumerate(I):G.paste(m,(i%2*960,i//2*540))
G.save(sys.argv[1])
