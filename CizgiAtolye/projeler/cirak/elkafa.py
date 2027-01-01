# Pofi/Pıtır/Hoppo'nun eli kendi gövdesinin/başının önüne geliyor mu: python3 elkafa.py <işçi 0..3> 4
import sys,os
from playwright.sync_api import sync_playwright
w,n=int(sys.argv[1]),int(sys.argv[2])
JS='''([w,n])=>{const out=[];const N=Math.floor(D*10);for(let i=Math.floor(N*w/n);i<N*(w+1)/n;i++){const t=i/10;const s=SHN(t);const v=s.fix&&s.fix.show;
for(const id of ['PA','T','PH','PN']){if(YOK(id,t)||(v&&!v.includes(id)))continue;const p=track(id,t),R=id==='PN'?170:id==='PH'?135:id==='PA'?120:112,H=id==='PN'?230:id==='PH'?165:id==='PA'?150:130;const hw=s.fix?960/s.fix.z+100:1300;if(s.fix&&Math.abs(p.x-s.fix.x)>hw)continue;
for(const h of [0,1]){const e=ELW(id,h,t);if(!e)continue;const dx=(e[0]-p.x)/R,dy=(e[1]-(p.y+H))/H;const ic=dx*dx+dy*dy;if(ic<.72||(Math.abs(dx)<.55&&dy>.6&&dy<1.75))out.push([t,id,h,+dx.toFixed(2),+dy.toFixed(2)])}}}return out}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(1200)
    r=g.evaluate(JS,[w,n]);b.close()
son={}
for t,i,h,x,y in r:
    k=(i,h)
    if k in son and t-son[k][1]<.25:son[k][1]=t;continue
    if k in son:print(i,'SOLSAĞ'[h*3:h*3+3],'%.1f-%.1f'%tuple(son[k][:2]),son[k][2:])
    son[k]=[t,t,x,y]
for k,v in son.items():print(k[0],'SOLSAĞ'[k[1]*3:k[1]*3+3],'%.1f-%.1f'%tuple(v[:2]),v[2:])
