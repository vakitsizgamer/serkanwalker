# konum/ölçek sıçraması + sahne hatası taraması (12 örnek/sn, kesmeler hariç): python3 tara.py işçi toplam
import sys,json
from playwright.sync_api import sync_playwright
w,n=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':480,'height':270})
    pg.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html')
    print(json.dumps(pg.evaluate('''([w,n])=>{const out=[],er={};const a=D*w/n,b=D*(w+1)/n;const cut=SHOTS.map(s=>s.t),blk=BLK.map(s=>s.t);
     for(const id of ALLC){let p=null;for(let t=a;t<b;t+=1/60){if(!vis_(id,t)){p=null;continue}let q;try{q=track(id,t)}catch(e){er[e.message]=t;continue}if(p&&!blk.some(c=>c>t-.02&&c<=t+.001)&&!cut.some(c=>c>t-.02&&c<=t+.001)){const d=Math.hypot(q.x-p.x,q.y-p.y);if(d>62)out.push([id,+t.toFixed(2),Math.round(d)])}p=q}}
     for(let t=a;t<b;t+=.25){try{render(t);const s=$('stage')?.innerHTML||document.querySelector('svg').innerHTML;const m=s.match(/.{60}(NaN|undefined).{20}/);if(m)er['NaN '+m[0].slice(0,90)]=+t.toFixed(2)}catch(e){er[e.message]=t}}
     let ks=[];for(let i=1;i<SHOTS.length;i++)if(SHOTS[i].t-SHOTS[i-1].t<.45)ks.push(+SHOTS[i].t.toFixed(2));return {out,er,ks:w?0:ks,sn:SHOTS.length}}''',[w,n]),ensure_ascii=False))
    b.close()
