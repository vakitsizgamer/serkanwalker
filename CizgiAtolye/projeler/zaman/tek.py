# beden durumunda tek karelik sıçrama (konum, açı, ezilme): python3 tek.py işçi toplam
import sys,json
from playwright.sync_api import sync_playwright
w,n=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':320,'height':180})
    pg.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/zaman/index.html')
    for r in pg.evaluate('''([w,n])=>{const N=Math.floor(D*60),a=Math.floor(N*w/n),b=Math.min(N,Math.floor(N*(w+1)/n)+3),R=[],o={};const cut=new Set(SHOTS.map(s=>Math.round(s.t*60)));
     let NOWT=0;let t0=performance.now();const bc=bodyCommon,H={};bodyCommon=(id,t,o_,d)=>{const r=bc(id,t,o_,d);const k=id;if(Math.abs(t-NOWT)<1e-6&&!o[k])o[k]=[r.px,r.py,r.rot*4,r.sx*150,r.sy*150];return r};
     for(let i=a;i<b;i++){for(const k in o)delete o[k];NOWT=i/60;render(i/60);const c={};for(const k in o)c[k]=o[k].slice();for(const k in c){const h=H[k]||(H[k]=[]);h.push([i,c[k]]);if(h.length>3)h.shift();if(h.length===3&&h[2][0]-h[0][0]===2){const [p,q,s]=h.map(x=>x[1]);for(let j=0;j<5;j++){const d1=q[j]-p[j],d2=s[j]-q[j];if(Math.abs(d1)>4&&Math.abs(d2)>4&&d1*d2<0&&!cut.has(i)&&!cut.has(i-1))R.push(k+' '+((i-1)/60).toFixed(2)+' '+['x','y','rot','sx','sy'][j]+' '+d1.toFixed(1)+' '+d2.toFixed(1))}}}}
     R.push('kare '+(b-a)+' ms '+Math.round(performance.now()-t0));return R}''',[w,n]):print(r)
    b.close()
