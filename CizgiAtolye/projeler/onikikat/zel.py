# zombi elleri komşuya değiyor mu: aynı derinlik sırasındaki zombilerin el-gövde ve el-el çakışması (0.2 sn adım)
from playwright.sync_api import sync_playwright
JS='''()=>{const R=[];const kay=(t,k,v)=>{const q=R.find(r=>r.k===k&&t-r.b<.5);if(q){q.b=t;q.v=Math.max(q.v,v)}else R.push({k,a:t,b:t,v})};
const ZM=BN.zm;let zl=[];BN.zm=(x,a,s,t,i,o)=>{const h=ZM(x,a,s,t,i,o);if(!zl.some(q=>q[0]===x&&q[1]===a))zl.push([x,a,s,i,(o&&o.yon)||1,h]);return h};
for(let t=0;t<D;t+=.2){const z=cam(t),hf=960/z.z,l=z.x-hf,r=z.x+hf;zl=[];SCENE.room(t);const P=zl.filter(q=>q[0]+140>l&&q[0]-140<r).map(([x,a,s,i,y,h])=>{const lean=(+(h.match(/rotate\\(([-\\d.e]+) 0 -60\\)/)||[0,0])[1])*Math.PI/180,bob=+(h.match(/scale\\([-\\d.]+ [-\\d.]+\\)"><ellipse[^>]*>(?:<\\/ellipse>)?<g transform="translate\\(0 ([-\\d.e]+)\\)/)||[0,0])[1];const n=((i%6)+6)%6,B=[[92,300],[78,330],[112,272],[74,262],[106,318],[82,316]][n];
  const pt=(u,v)=>{const X=u,Yy=v+60;return [x+y*s*(X*Math.cos(lean)-Yy*Math.sin(lean)),a-s*(X*Math.sin(lean)+Yy*Math.cos(lean)-60+bob)]};
  return {x,a,s,n,b:B[0]*s,bh:B[1]*s,c:pt(0,-B[1]*.5),h:[...h.matchAll(/<circle cx="([-\\d.e]+)" cy="([-\\d.e]+)" r="23"/g)].map(m=>pt(+m[1],+m[2]))}});
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){if(i===j)continue;const A=P[i],B=P[j];if(Math.abs(A.a-B.a)>60)continue;for(const h of A.h){const d=Math.hypot((h[0]-B.c[0])/(B.b+27*A.s),(h[1]-B.c[1])/(B.bh*.5+27*A.s));if(d<.98)kay(t,'EL-GÖVDE z'+A.n+'>z'+B.n,Math.round(100*(1-d)));if(i<j)for(const g of B.h){const o=27*(A.s+B.s)-Math.hypot(h[0]-g[0],h[1]-g[1]);if(o>3)kay(t,'EL-EL z'+A.n+'-z'+B.n,Math.round(o))}}}}
BN.zm=ZM;return R.map(r=>{let n=0;L.forEach((l,j)=>{if(l.s<=r.a)n=j+1});return r.k+' '+r.a.toFixed(1)+'-'+r.b.toFixed(1)+' (satır '+n+') '+r.v})}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html');print('\n'.join(g.evaluate(JS)));b.close()
