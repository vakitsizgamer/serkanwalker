# altyazı ve sayaç karakterin gövdesini/yüzünü kapatıyor mu, eller gövdeye yapışık mı (0.25 sn adım, 4 işçi)
import json,sys
from multiprocessing import Pool
from playwright.sync_api import sync_playwright
JS='''([w,n])=>{const R=[];const kay=(t,k,v)=>{const q=R.find(r=>r.k===k&&t-r.b<.6);if(q){q.b=t;q.v=Math.max(q.v,v)}else R.push({k,a:t,b:t,v})};
const BD={P:[401,420,214,220],T:[400,445,212,195]};
for(let t=D*w/n;t<D*(w+1)/n;t+=.25){render(t);const cb=$('cap').style.display==='none'?null:$('capBox').getBoundingClientRect();const c=cam(t),pr=(x,y)=>[(x+420),(y-840)];
 for(const id of ['PA','PH','T','D','N']){if(!vis_(id,t))continue;const w0=track(id,t);if(id==='N'&&AX(t))continue;const S={PA:.88,PH:.92,T:(typeof CAST.T.scale==='number'?CAST.T.scale:.92),D:.5,N:.95}[id];const H={PA:390,PH:405,T:330,D:150,N:270}[id],hw={PA:165,PH:195,T:155,D:75,N:80}[id];
  const p=scr(w0.x,w0.y,t),q=pr(p[0],p[1]);const x0=q[0]-hw*c.z,x1=q[0]+hw*c.z,y1=q[1],y0=q[1]-H*c.z;if(x1<0||x0>1920)continue;
  if(cb){const ox=Math.min(x1,cb.right)-Math.max(x0,cb.left),oy=Math.min(y1,cb.bottom)-Math.max(y0,cb.top);if(ox>30&&oy>12)kay(t,id+' ALTYAZI',Math.round(100*oy/(y1-y0)))}
  for(const [a,b,n] of [[0,250,'KAT'],[1660,1920,'SAYAÇ']]){const ox=Math.min(x1,b)-Math.max(x0,a);if(ox>20&&y0<130&&y1>0)kay(t,id+' '+n+' altında',Math.round(130-y0))}}
 for(const id of ['PA','PH','T']){if(!vis_(id,t))continue;const kd=id==='T'?'T':'P',L=id==='T'?LAST_C.T:null;const h=id==='T'?[0,1].map(i=>{const e=$(i?'ThandR':'ThandL');return [+e.getAttribute('cx'),+e.getAttribute('cy')]}):KST.el[id];if(!h)continue;CUR=id;const o=POS(t),cc=id==='T'?TS(t,o):PS(t,o);const b=BD[kd];h.forEach((q,i)=>{const l=toL(cc,q),d=Math.hypot((l[0]-b[0])/b[2],(l[1]-b[1])/b[3]);if(d<1.02&&l[1]<600)kay(t,id+' el'+i+' GÖVDEDE '+(handGoal(id,i,t)?'(tutuş)':''),Math.round(100*d))})}}
return R.map(r=>{let n=0;L.forEach((l,j)=>{if(l.s-.2<=r.a)n=j+1});return [r.a,r.k+' '+r.a.toFixed(1)+'-'+r.b.toFixed(1)+' (satır '+n+') '+r.v]})}'''
def f(a):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya/index.html');r=g.evaluate(JS,a);b.close();return r
if __name__=='__main__':
    with Pool(4) as p:R=sorted(sum(p.map(f,[[i,4] for i in range(4)]),[]))
    k=sys.argv[1] if len(sys.argv)>1 else ''
    print('\n'.join(r[1] for r in R if k in r[1]))
