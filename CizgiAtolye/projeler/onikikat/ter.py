# python3 ter.py : ter damlası arabanın sapına ya da kendi eline çarpıyor mu; çekim başına kare sayısı (boş çıktı = temiz)
from playwright.sync_api import sync_playwright
import os
JS='''()=>{const R={};const d0=drawPofi;let S_=null;drawPofi=function(t,p,o){d0(t,p,o);if(!p.sweat||!o[CUR].vis)return;const n=SHN(t).t.toFixed(2);
 const H=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy'),+$(i).getAttribute('r')]);const a=AX(t),sp=a?[scr(a[0]-262,a[1]+232,t),scr(a[0]-204,a[1]+206,t)]:null;
 const k=[TERP[CUR],[606,268]].map(x=>{const q=toW(p,x),r=26*p.S;let v=0;for(const h of H){const d=Math.hypot(h[0]-q[0],h[1]-q[1]);if(d<h[2]+r)v|=1}
  if(sp){const dx=Math.max(sp[0][0]-q[0],0,q[0]-sp[1][0]),dy=Math.max(sp[0][1]-q[1],0,q[1]-sp[1][1]);if(Math.hypot(dx,dy)<r+4)v|=2}return v});
 const key=CUR+'|'+n;const e=R[key]=R[key]||{a:t,b:t,n:0,sag:0,sagS:0,sol:0,solS:0};e.b=t;e.n++;if(k[0]&1)e.sag++;if(k[0]&2)e.sagS++;if(k[1]&1)e.sol++;if(k[1]&2)e.solS++};
 for(let t=0;t<D;t+=.1)render(t);
 return Object.entries(R).filter(([k,e])=>e.sag+e.sagS>0).map(([k,e])=>`${k} ${e.a.toFixed(1)}-${e.b.toFixed(1)} n${e.n} el${e.sag} sap${e.sagS} (eski yer: el${e.sol} sap${e.solS})`)}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(1500);print('\n'.join(g.evaluate(JS)));b.close()
