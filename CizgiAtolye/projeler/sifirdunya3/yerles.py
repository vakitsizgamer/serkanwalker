# yerleşim ve çekim dökümü: python3 yerles.py  → blok içi yan yana taşmalar + çekim listesi
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',str(e)[:400]));g.goto('file://'+os.path.abspath('index.html'))
    print(g.evaluate("""()=>{let o='';for(let i=0;i<BLK.length;i++){const b=BLK[i],t1=i+1<BLK.length?BLK[i+1].t:tSON;const T=[.2,.5,.8].map(u=>b.t+(t1-b.t)*u);const S=new Set();for(const t of T){const E=ALLC.filter(k=>!YOK(k,t)).map(k=>{const p=trs2(k,t),g=GEN2(k,t),q=SCL(k,t);return [k,p.x-g[0]*q,p.x+g[1]*q,p.y]}).sort((a,c)=>a[1]-c[1]);for(let j=0;j+1<E.length;j++)if(E[j][2]>E[j+1][1]+4&&Math.abs(E[j][3]-E[j+1][3])<200)S.add(E[j][0]+'-'+E[j+1][0]+' '+Math.round(E[j][2]-E[j+1][1]));const w=960/b.W.z,l=b.W.x-w,r=b.W.x+w;if(E.length&&(E[0][1]<l||Math.max(...E.map(e=>e[2]))>r))S.add('KENAR '+Math.round(E[0][1]-l)+' '+Math.round(r-Math.max(...E.map(e=>e[2]))))}o+=i+' t'+b.t.toFixed(1)+' '+setAt(b.t)[1]+': '+[...S].join(' | ')+'\\n'}
    o+='\\n';SHOTS.forEach((s,i)=>{const n=L.findIndex(l=>l.e>s.t+.05)+1,d=(SHOTS[i+1]?SHOTS[i+1].t:D)-s.t;o+=s.t.toFixed(2)+' ('+d.toFixed(1)+') #'+n+' x'+Math.round(s.fix.x)+' z'+s.fix.z.toFixed(2)+' '+String(s.k).slice(0,18)+' '+(s.show?s.show.join(','):'-')+'\\n'});return o}"""))
    b.close()
