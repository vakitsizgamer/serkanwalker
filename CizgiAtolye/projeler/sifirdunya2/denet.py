# sahne denetimi: python3 denet.py → üst üste binme, kenarda kesilme, karede olması gerekip gizlenen, pencere görünürlüğü (4 işçi, 0.1 sn)
import json,os
from multiprocessing import Pool
from playwright.sync_api import sync_playwright
JS='''([w,n])=>{const R=[];const HB={PA:165,PH:172,T:140,D:72,N:78,C:84,B:132},HT={PA:345,PH:372,T:330,D:165,N:185,C:170,B:330};const kay=(t,k,v)=>{const q=R.find(r=>r.k===k&&t-r.b<.35);if(q){q.b=t;q.v=Math.max(q.v,v)}else R.push({k,a:t,b:t,v})};
const D=tSON,a0=D*w/n,b0=D*(w+1)/n;const W={};
for(let t=a0;t<b0;t+=.1){TNOW=t;TNOW_C=t;const c=cam(t),s=SHN(t),h=960/c.z,l=c.x-h,r=c.x+h;const P=[];
 for(const id of ALLC){if(YOK(id,t))continue;const p=track(id,t),q=SCL(id,t),hb=HB[id]*q,vis=vis_(id,t),x0=p.x-hb,x1=p.x+hb,ic=Math.max(0,Math.min(x1,r)-Math.max(x0,l))/(2*hb),ya=(c.gs-840)/c.z,yb=(c.gs-1920)/c.z,dik=p.y+HT[id]*q>yb&&p.y<ya;
  if(!vis){if(ic>.3&&dik)kay(t,'GİZLİ '+id+' çekim '+s.t.toFixed(2)+' '+s.k,ic);continue}
  if(ic<.93&&ic>.02&&dik)kay(t,'KENAR '+id+' çekim '+s.t.toFixed(2)+' '+s.k,1-ic);P.push({id,x:p.x,y:p.y,hb,ht:HT[id]*q})}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const A=P[i],B=P[j],ox=Math.min(A.x+A.hb,B.x+B.hb)-Math.max(A.x-A.hb,B.x-B.hb),oy=Math.min(A.y+A.ht,B.y+B.ht)-Math.max(A.y,B.y);const m=Math.min(A.hb,B.hb)*2;if(ox>m*.18&&oy>40)kay(t,'BİNME '+A.id+'-'+B.id,ox/m)}
 for(const q of WIN)if(t>q.a+.3&&t<q.b-.3){W[q.id]=W[q.id]||[0,0,q.a,q.b];W[q.id][1]++;if(WGOR(q,t)){W[q.id][0]++;const S=WSC(t);for(const p of P){const ox=Math.min(p.x+p.hb*.7,q.x+q.w/2*S)-Math.max(p.x-p.hb*.7,q.x-q.w/2*S),oy=Math.min(p.y+p.ht,q.y+q.h/2*S)-Math.max(p.y,q.y-q.h/2*S);if(ox>20&&oy>25)kay(t,'PENCERE '+q.id+' '+p.id,oy)}}}}
return [R.filter(r=>r.b-r.a>.25).map(r=>[+r.a.toFixed(1),+r.b.toFixed(1),r.k,+r.v.toFixed(2)]),W]}'''
def is_(w):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)[:300]));g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(500);g.evaluate('render(0)');r=g.evaluate(JS,[w,4]);b.close();return r+[e]
with Pool(4) as P:RR=P.map(is_,range(4))
W={}
for r,w,e in RR:
    for x in r:print(*x)
    if e:print('HATA',e[:3])
    for k,v in w.items():
        q=W.setdefault(k,[0,0,v[2],v[3]]);q[0]+=v[0];q[1]+=v[1]
print('PENCERE oranı:',' '.join(f"{k}:{v[0]}/{v[1]}" for k,v in W.items()))
