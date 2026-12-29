# 3. bölüm set önizleme: python3 setbak3.py out.jpg "pazar:0|meydan:1|…" [x z gs]   (:v = AKS akşam oranı)
import sys,io,os,glob
from PIL import Image
from playwright.sync_api import sync_playwright
names=sys.argv[2].split('|');x0,z0,gs0=(float(v) for v in (sys.argv[3:6] if len(sys.argv)>5 else (540,.84,1745)))
src='\n'.join(open('src/'+f).read() for f in ('set_sifir.js','film_set.js','set_kale.js','ortak_stub.js','set_ogle.js') if os.path.exists('src/'+f) or f!='ortak_stub.js') if 0 else '\n'.join(open('src/'+f).read() for f in ('set_sifir.js','film_set.js','set_kale.js'))+'\nObject.assign(FS,FK);\n'+open('src/set_ogle.js').read()
f=sorted(os.listdir('font'));
html='''<html><style>body{margin:0}@font-face{font-family:PP;src:url(font/Poppins-Bold.ttf)}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-400-normal.woff2)}</style><span style="position:absolute;top:-99px;font-family:PP">ŞĞİ</span><span style="position:absolute;top:-99px;font-family:LG">0</span><svg id=s width=1920 height=1080 viewBox="-420 840 1920 1080" xmlns="http://www.w3.org/2000/svg"></svg><script>const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let M_=0;const AKS=()=>M_,MOR=()=>M_,HAC=()=>M_,BTM=()=>M_,GNS=()=>260+M_*320,PENI=()=>'',DEVK=()=>'',DENZ=()=>'',SQZ=()=>0,GNB=()=>0;
%s
const GOKG=t=>M_>.5?'':OG.gunes(620,60,120,t,{gev:.4}),HEYG=t=>OG.su(1500,884,t,M_>.5),HALKG=()=>'',PAZG=t=>SF.koz(1180,790,1.05,{t})+OG.manavO(1180,872)+OG.sandikS(2040,872,1,{t}),KAP1=t=>OG.alan(t,1300,866,M_,0),KAP2=t=>OG.altinK(t,1250,866,M_)+OG.kumS(t,1720,900,.4,1),KAP3=t=>OG.ayna(t,1200,872,M_*.6,'','<rect x="-600" y="-900" width="1200" height="1000" fill="#FFE27A"/>'),KURG=t=>OG.KRL.slice(0,7).map((k,i)=>`<text x="960" y="${OG.KRY[i]}" text-anchor="middle" font-family="PP" font-size="54" fill="#FFF3C0">${k}</text>`).join(''),BEYG=()=>'';
function ciz(n,cx,z,gs,m){M_=m;const L=eval('FS.'+n);let h=SF.defs+FK.def+OG.def;for(const k of L){const o=k.o?k.o(0):1;if(o<=0)continue;h+=`<g transform="translate(${540-cx*z} ${gs-1500*z}) scale(${z}) translate(${(cx-540)*k.p-420} 570)" opacity="${o}">${k.dyn?k.dyn(1.3):k.s()}</g>`}document.getElementById('s').innerHTML=h;return h.length+' '+(h.match(/NaN|undefined/g)||[]).length}</script></html>'''
open('_kare_set3.html','w').write(html%src);I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',str(e)[:400]))
    g.goto('file://'+os.path.abspath('_kare_set3.html'))
    for n in names:
        q=n.split(':');m=float(q[1]) if len(q)>1 and q[1] else 0;x,z,gs=(float(v) for v in q[2].split(',')) if len(q)>2 else (x0,z0,gs0)
        n=q[0];n=n if '(' in n else n+'()';print(n,g.evaluate(f"ciz(`{n}`,{x},{z},{gs},{m})"));g.wait_for_timeout(120);I.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).resize((960,540)))
    b.close()
G=Image.new('RGB',(1920 if len(I)>1 else 960,540*((len(I)+1)//2)))
for i,m in enumerate(I):G.paste(m,(i%2*960,i//2*540))
G.save(sys.argv[1])
