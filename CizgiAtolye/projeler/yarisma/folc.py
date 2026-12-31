# Fıstık ölçümü (60 fps, çizimsiz): çekim içinde tek karelik sıçrama. python3 folc.py
import os
from playwright.sync_api import sync_playwright
JS=r"""()=>{let P;const c0=FST.ciz;FST.ciz=p=>{P=p;return ''};const out=[],lim={bx:8,by:9,rot:12,yaw:.22,pit:.35,k0:26,k1:26,u0:30,u1:30,Rx:26,Ry:34,Lx:10,Ly:12,sy:.05,uc:22,goz:.45,jole:.7,bk:6},mx={};let q=null,qs=-1;
for(let f=0;f<3570;f++){const t=f/60+1e-6,s=cek(t);if(!s.v.includes('D')){q=null;continue}TNOW=t;const o=POS(t);if(typeof POSC!=='undefined')POSC=o;drawDog(DS(t,o));const p=P;let x=0;for(const a of p.kuy)x+=Math.cos(a*Math.PI/180)*20;const L=p.L||[-27,-10],R=p.R||[27,-10];
const r={bx:p.bas.x,by:p.bas.y,rot:p.bas.rot,yaw:p.bas.yaw,pit:p.bas.pit,k0:p.kul[0][0],k1:p.kul[1][0],u0:p.kul[0][1],u1:p.kul[1][1],Rx:R[0],Ry:R[1],Lx:L[0],Ly:L[1],sy:p.sy||1,uc:x,goz:p.goz[0],jole:p.jole,bk:p.bak[0]};
if(q&&qs===s.t)for(const n in lim){const d=Math.abs(r[n]-q[n]);if(!(mx[n]>=d))mx[n]=+d.toFixed(2);if(d>lim[n])out.push(t.toFixed(2)+' '+n+' '+q[n].toFixed(1)+'→'+r[n].toFixed(1))}q=r;qs=s.t}
FST.ciz=c0;return {out,mx}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'));g.evaluate('render(2)');r=g.evaluate(JS);print(*r['out'],sep='\n');print('en büyük kare farkı',r['mx']);b.close()
