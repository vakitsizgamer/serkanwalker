# sayısal tek kare denetimi: python3 tekdurum.py işçi toplam → bir karelik konum/kamera/göz/ağız/görünürlük değişimi
import sys,json
from playwright.sync_api import sync_playwright
w,n=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':480,'height':270})
    g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html');g.wait_for_timeout(800)
    r=g.evaluate('''([w,n])=>{const N=Math.floor(D*60),a=Math.floor(N*w/n),b=Math.min(N,Math.floor(N*(w+1)/n)+3),out=[];
     const cm=t=>{const c=cam0(t);return [c.x,c.gs,c.z*400,c.i]};
     const st=t=>{const o={c:cm(t),k:{}};for(const id of ALLC){if(!vis_(id,t))continue;const q=track(id,t);let y=null;try{const c=tkc(id,t);y=c}catch(e){}o.k[id]=[q.x,q.y]}return o};
     let p=null,q=null;for(let i=a;i<b;i++){const r=st(i/60);r.i=i;if(p&&q){
       const d=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1],(u[2]||0)-(v[2]||0));
       if(d(p.c,q.c)>14&&d(q.c,r.c)>14&&!(d(p.c,q.c)<160&&d(q.c,r.c)<160&&p.c[3]===r.c[3])&&(q.c[3]!==p.c[3]||q.c[3]!==r.c[3]))out.push(['KAMERA',+(q.i/60).toFixed(3),d(p.c,q.c)|0,d(q.c,r.c)|0]);
       for(const id of ALLC){const A=p.k[id],B=q.k[id],C=r.k[id];if(!A&&B&&!C)out.push(['1KARE VAR '+id,+(q.i/60).toFixed(3)]);if(A&&!B&&C)out.push(['1KARE YOK '+id,+(q.i/60).toFixed(3)]);
        if(B&&C&&d(B,C)>40&&(!A||d(A,B)>40))out.push(['KONUM '+id,+(q.i/60).toFixed(3),A?d(A,B)|0:-1,d(B,C)|0]);}
      }p=q;q=r}return out}''',[w,n])
    print('\n'.join(map(str,r)));b.close()
