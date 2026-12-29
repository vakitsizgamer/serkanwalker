# kare kare poz sürekliliği: python3 el.py işçi toplam → tek karede sıçrayan el/gövde/yön, bir karelik göz ve ağız değişimi
import sys,json
from playwright.sync_api import sync_playwright
w,n=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':320,'height':180})
    g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html');g.wait_for_timeout(800)
    r=g.evaluate('''([w,n])=>{const N=Math.floor(D*60),a=Math.floor(N*w/n),b=Math.min(N,Math.floor(N*(w+1)/n)+4),S={},out=[];
     const cut=new Set(SHOTS.map(s=>Math.round(s.t*60)));let CC={};
     const on=id=>$(id).style.display!=='none';const d0=drawPofi;drawPofi=function(t,p,o){d0(t,p,o);CC[CUR]=[p,'P']};const d1=drawPitir;drawPitir=function(t,p,o){d1(t,p,o);CC[CURT]=[p,'T',['ThandL','ThandR'].map(q=>[+$(q).getAttribute('cx'),+$(q).getAttribute('cy')]),on('TmOpen')?1:0]};
     for(let i=a;i<b;i++){CC={};const t=i/60;try{render(t)}catch(e){out.push(['HATA '+e.message,t]);continue}
      const z=cam(t).z;
      for(const id in CC){if(!vis_(id,t)&&!(POSC[id]&&POSC[id].vis))continue;const [p,k,E1,mo]=CC[id];const E=k==='P'?KST.el[id]:E1;
       const L=E.map(q=>toL(p,q));const m=k==='P'?null:mo;
       (S[id]=S[id]||[]).push({i,h:[L[0][0],L[0][1],L[1][0],L[1][1]],s:[p.sx,p.sy],r:p.rot,y:p.yaw,l:p.look,e:p.eyes==='open'?1:0,m,lid:p.lid,f:[p.px/z,p.py/z]})}}
     const iso=(A,j,f,th)=>{const d=q=>Math.abs(f(A[q])-f(A[q-1]));const x=d(j);if(x<th)return 0;const p=j>1?d(j-1):0,n=j+1<A.length?d(j+1):0;return x>2.6*Math.max(p,n)?x:0};
     for(const id in S){const A=S[id];for(let j=2;j<A.length-2;j++){if(A[j].i-A[j-2].i!==2||A[j+1].i!==A[j].i+1)continue;const t=+(A[j].i/60).toFixed(3),c=cut.has(A[j].i)?'*':'';
       for(const q of [0,1]){const f=v=>v.h[q*2],g=v=>v.h[q*2+1];const x=Math.max(iso(A,j,f,16),iso(A,j,g,16));if(x)out.push([id+' el'+q+c,t,Math.round(x)])}
       let x;if(x=Math.max(iso(A,j,v=>v.s[0],.035),iso(A,j,v=>v.s[1],.035)))out.push([id+' ezilme'+c,t,+x.toFixed(2)]);
       if(x=iso(A,j,v=>v.r,3))out.push([id+' eğim'+c,t,+x.toFixed(1)]);if(x=iso(A,j,v=>v.y,.12))out.push([id+' yön'+c,t,+x.toFixed(2)]);
       if(x=iso(A,j,v=>v.lid,.2))out.push([id+' kapak'+c,t,+x.toFixed(2)]);
       if(x=Math.max(iso(A,j,v=>v.l[0],9),iso(A,j,v=>v.l[1],9)))out.push([id+' bakış'+c,t,+x.toFixed(1)]);
       if(A[j].e!==A[j-1].e&&A[j].e!==A[j+1].e)out.push([id+' göz1kare',t]);if(A[j].m!==null&&A[j].m!==A[j-1].m&&A[j].m!==A[j+1].m)out.push([id+' ağız1kare',t]);
      }}
     return out}''',[w,n])
    for q in r:print(*q)
    b.close()
