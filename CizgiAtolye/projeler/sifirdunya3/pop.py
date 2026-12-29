# tek karelik küçük konum sıçraması (kesme hariç): python3 pop.py
import sys
from multiprocessing import Pool
from playwright.sync_api import sync_playwright
JS='''([w,n])=>{const out=[];const a=D*w/n,b=D*(w+1)/n,cut=[...SHOTS.map(s=>s.t),...BLK.map(s=>s.t)];const ck=t=>cut.some(c=>c>t-.055&&c<=t+.035);
for(const id of ALLC)for(const f of ['x','y']){let v=[];for(let t=a;t<b;t+=1/60){if(!vis_(id,t)){v=[];continue}v.push(track(id,t)[f]);if(v.length>4)v.shift();if(v.length===4&&!ck(t)){const d=[v[1]-v[0],v[2]-v[1],v[3]-v[2]];if(Math.abs(d[1]-d[0])>9&&Math.abs(d[1]-d[2])>9)out.push(id+' '+f+' '+t.toFixed(2)+' '+Math.round(d[1]))}}}return out}'''
def f(a):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':480,'height':270});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html');r=g.evaluate(JS,a);b.close();return r
if __name__=='__main__':
    with Pool(4) as p:print('\n'.join(sum(p.map(f,[[i,4] for i in range(4)]),[])))
