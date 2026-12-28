# python3 cakis.py : ekranda görünen ana karakterlerin üst üste binmesini, arabayla çakışmasını, kenarda kesilmesini ölçer (0.1 sn adım)
import json
from playwright.sync_api import sync_playwright
JS='''()=>{const R=[];const HB={PA:155,PH:195,T:140,D:70,N:75,B:130};const kay=(t,k)=>{const q=R.find(r=>r.k===k&&t-r.b<.35);if(q){q.b=t}else R.push({k,a:t,b:t})};
for(let t=0;t<D;t+=.1){const s=SHN(t),z=cam(t),hf=960/z.z,l=z.x-hf,r=z.x+hf,ids=['PA','PH','T','D','N','B'].filter(i=>vis_(i,t)),P={};for(const i of ids)P[i]=track(i,t);const a=null;
for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const A=ids[i],B=ids[j],p=P[A],q=P[B];if(a&&(BINT(t)&&[A,B].includes('T')||[A,B].includes('N')))continue;const o=HB[A]+HB[B]-Math.abs(p.x-q.x);if(o>45&&Math.abs(p.y-q.y)<230&&p.x-HB[A]<r&&p.x+HB[A]>l&&q.x+HB[B]>l&&q.x-HB[B]<r)kay(t,A+'x'+B)}
if(a&&(vis_('N',t)))for(const A of ids){if(A==='N'||(A==='T'&&(BINT(t)||IC(t,[BIN,BIN+.62]))))continue;const p=P[A],L=a[0]-215,Q2=a[0]+186,o=Math.min(p.x+HB[A],Q2)-Math.max(p.x-HB[A],L);if(o>45&&Math.abs(p.y-a[1])<150&&a[0]+186>l&&a[0]-215<r)kay(t,A+'xARABA')}
for(const A of ids){if(A==='N'&&a||A==='T'&&BINT(t))continue;const p=P[A];const x0=p.x-HB[A],x1=p.x+HB[A];if((x0<l-12&&x1>l+30)||(x1>r+12&&x0<r-30))kay(t,A+' kenar')}
}
return R.map(r=>{let n=0;L.forEach((l,j)=>{if(l.s<=r.a)n=j+1});return r.k+' '+r.a.toFixed(1)+'-'+r.b.toFixed(1)+' (satır '+n+')'})}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':1920,'height':1080});pg.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya2/index.html');print('\n'.join(pg.evaluate(JS)));b.close()
