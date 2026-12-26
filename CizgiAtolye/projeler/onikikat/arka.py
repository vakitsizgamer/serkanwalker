# python3 arka.py : bir ana karakterin (ya da başındaki kedinin) tam arkasında uzun süre duran zombi var mı (0.1 sn adım, 0.5 sn'den uzun olanlar)
from playwright.sync_api import sync_playwright
JS='''()=>{const R=[];const kay=(t,k,v)=>{const q=R.find(r=>r.k===k&&t-r.b<.35);if(q){q.b=t;q.v=Math.max(q.v,v)}else R.push({k,a:t,b:t,v})};
const W={PA:[125,268],PH:[160,300],T:[115,240]},ZW=[92,78,112,74,106,82],ZH=[300,330,272,262,318,316];
const ZM=BN.zm;let zl=[];BN.zm=(x,a,s,t,i,o)=>{if(!zl.some(q=>q[0]===x&&q[1]===a))zl.push([x,a,s,i]);return ZM(x,a,s,t,i,o)};
for(let t=0;t<D;t+=.1){const z=cam(t),hf=960/z.z,l=z.x-hf,r=z.x+hf;zl=[];try{SCENE.room(t)}catch(e){continue}
 const M=[];for(const id of ['PA','PH','T'])if(vis_(id,t)){const p=track(id,t);M.push([id,p.x,p.y,...W[id]])}if(vis_('C',t)){const c=track('C',t);M.push(['C',c.x,c.y,48,100])}
 for(const [x,a,s,i] of zl){if(x+60<l||x-60>r)continue;const n=((i%6)+6)%6,zw=ZW[n]*s,zh=ZH[n]*s;
  for(const [id,mx,my,mw,mh] of M){if(mx+mw<l||mx-mw>r||my>a+zh*.9)continue;const ox=Math.min(mx+mw,x+zw)-Math.max(mx-mw,x-zw),oy=Math.min(my+mh,a+zh)-Math.max(my,a);if(ox<=0||oy<=0)continue;const ky=(id==='C'?ox/96:ox/(2*zw)),kapali=oy/zh;
   if(ky>.45&&kapali>.18)kay(t,id+' önünde z'+n,Math.round(100*ky*kapali))}}}
BN.zm=ZM;return R.filter(r=>r.b-r.a>.5).map(r=>{let n=0;L.forEach((l,j)=>{if(l.s<=r.a)n=j+1});return r.k+' '+r.a.toFixed(1)+'-'+r.b.toFixed(1)+' (satır '+n+') %'+r.v})}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html');print('\n'.join(g.evaluate(JS)));b.close()
