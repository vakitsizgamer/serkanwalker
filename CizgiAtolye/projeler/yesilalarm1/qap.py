# paralel QA: python3 qap.py <i> <n> <adım>
import sys,json
from playwright.sync_api import sync_playwright
i,n,st=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/yesilalarm1/index.html',timeout=90000)
    N=int(59.3/st);a,z=i*N//n,(i+1)*N//n
    r=g.evaluate("([a,z,st])=>{const o=[];let pv=null;for(let k=a;k<z;k++){const q=DIR_QA(k*st);for(const e of q.out)o.push([+(k*st).toFixed(2),e.join(' ')]);const w=DIR_QA(k*st+1/60);if(!w.cut&&!q.cut)for(const id in w.ctr)if(q.ctr[id]&&Math.hypot(w.ctr[id][0]-q.ctr[id][0],w.ctr[id][1]-q.ctr[id][1])>60)o.push([+(k*st).toFixed(2),'sıçrama '+id])}return o}",[a,z,st])
    for x in r:print(*x)
    b.close()
