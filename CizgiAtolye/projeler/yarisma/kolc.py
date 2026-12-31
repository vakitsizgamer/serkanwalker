# Mırmır ölçümü (60 fps, çizimsiz): tek karelik sıçrama, kuyruk/pati sınırları, düğme teması. python3 kolc.py
from playwright.sync_api import sync_playwright
JS=r"""()=>{let P;const c0=MRM.ciz;MRM.ciz=p=>{P=p;return ''};const out=[],lim={bx:7,by:14,rot:7,kl:16,kr:16,Rx:26,Ry:34,Lx:6,Ly:9,sy:.09,uc:16,bal:9};let q=null,qs=-1,mn=1e9,mx=-1e9;const btn=[];
for(let f=0;f<3570;f++){const t=f/60+1e-6,s=cek(t);if(!s.v.includes('C')){q=null;continue}const o=POS(t),c=CSt(t,o);drawCat(t,c);const p=P,k=c.sc/o.C.s;/* uç */let x=p.kuyT[0],y=p.kuyT[1];for(const a of p.kuy){x+=Math.cos(a*Math.PI/180)*19;y+=Math.sin(a*Math.PI/180)*19;mn=Math.min(mn,x-19);mx=Math.max(mx,x+19)}
const r={bx:p.bas.x,by:p.bas.y,rot:p.bas.rot,kl:p.kul[0],kr:p.kul[1],Rx:p.R[0],Ry:p.R[1],Lx:p.L[0],Ly:p.L[1],sy:(p.sy||1)-1,uc:x,bal:p.bal};
if(q&&qs===s.t)for(const n in lim)if(Math.abs(r[n]-q[n])>lim[n])out.push(t.toFixed(2)+' '+n+' '+q[n].toFixed(1)+'→'+r[n].toFixed(1));
q=r;qs=s.t;if(t>=43.19&&t<43.32)btn.push(t.toFixed(3)+' pati altı y='+(p.R[1]+15).toFixed(1)+' x='+p.R[0].toFixed(1))}
MRM.ciz=c0;return {out,kuyruk:[mn,mx],sinir:[(455-562)/(DNA.cat.base*CSC),(468-562)/(DNA.cat.base*CSC)],btn}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+__import__("os").path.abspath("index.html")+'');r=g.evaluate(JS);print(*r['out'],sep='\n');print('kuyruk x',r['kuyruk'],'komşu kürsü / kendi kürsü',r['sinir']);print(*r['btn'],sep='\n');b.close()
