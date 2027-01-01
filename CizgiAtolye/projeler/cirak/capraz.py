# python3 capraz.py : kolu gövdenin öbür yanına geçen (çapraz) ana karakter elleri; boş çıktı = temiz
from playwright.sync_api import sync_playwright
import os
JS='''()=>{const R=[];const kay=(t,k,v)=>{const q=R.find(r=>r.k===k&&t-r.b<.3);if(q){q.b=t;q.v=Math.max(q.v,v)}else R.push({k,a:t,b:t,v})};
const bak=(t,id,p,ids)=>{const M=ids.map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')]);const r=((id==='T'||id==='O')?150:200)*p.S,[ax]=toW(p,[400,430]);
 const l=(M[0][0]-ax)/r,s=(ax-M[1][0])/r;if(l>.12)kay(t,id+' sol el sağda',l);if(s>.12)kay(t,id+' sağ el solda',s)};
let NT=0;const d0=drawPofi;drawPofi=function(t,p,o){d0(t,p,o);if(o[CUR].vis)bak(t,CUR,p,['PhandL','PhandR'])};const d1=drawPitir;drawPitir=function(t,q,o){d1(t,q,o);if(o[CURT]&&o[CURT].vis)bak(t,CURT,q,['ThandL','ThandR'])};
for(let t=0;t<D;t+=.1)render(t);
return R.map(r=>{let n=0;L.forEach((l,j)=>{if(l.s<=r.a)n=j+1});return r.k+' '+r.a.toFixed(1)+'-'+r.b.toFixed(1)+' (satır '+n+') '+r.v.toFixed(2)})}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(1500);print('\n'.join(g.evaluate(JS)));b.close()
