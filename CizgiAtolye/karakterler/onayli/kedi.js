/* MIRMIR 2 — gelişmiş kedi iskeleti (31 Aralık 2026). generic.js'teki drawCat'in yerine geçer.
   Derlemede `+kedi.js` olarak dir.js'den sonra yüklenir. Görünüş aynı kedi: gri, yuvarlak baş, 3 alın çizgisi, beyaz ağız ve pati.
   - İKİ ön pati vardır; ikisi de omuzdan çıkar (iki parçalı kol, dirsek kırılır). Eşyaya basan/uzanan pati bunlardan BİRİDİR, ayrıca kol çizilmez.
   - MRM.ciz(p): p.poz 0 yatan … 1 oturan; nef 0..1 nefes; bas {x,y,rot,yaw,pit}; goz [sol,sağ] 0..1; bak [x,y]; agiz w|gul|o|esne|miyav + ag 0..1;
     kul [sol,sağ] derece, yas 0..1 (kulak yatık); bal uyku balonu yarıçapı; kuy {a:[7 açı]} ; L,R pati [x,y,o]; tac {dy,rot}; biy bıyık düşmesi; kas -1..1
   - Sahne MIRMIR(t,p,c) tanımlarsa her kare p üstünde değişiklik yapar (olay, bakış, basma). */
const MRM=(()=>{
 const G='#AEB5C4',D='#7E8598',W='#FFFFFF',f=n=>(+n).toFixed(1),L=(a,b,k)=>a+(b-a)*k,S=(w,c=INK)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
 const egri=(P,kapa)=>{const n=P.length,g=i=>kapa?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];let d=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=0;i<(kapa?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=` C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d+(kapa?'Z':'')};
 /* ---- pati: yumuşak dört parmak; avuc 0..1 pembe yastıklar, ac 0..1 parmaklar açılır ---- */
 const pati=(x,y,o={})=>{const r=o.rot||0,av=o.avuc||0,ac=o.ac||0,s=o.s||1,sy=o.sy||1,sx=o.sx||1;let h=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${s*sx} ${s*sy})">`;
  if(av>.02){/* avuç içi görünür: parmaklar yukarı */const p=[-1.5,-.5,.5,1.5].map(i=>[i*(11.5+4*ac),-15-(Math.abs(i)<1?7:0)-3*ac,i*(7+9*ac)]);
   h+=p.map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="9.5" ry="12" transform="rotate(${q[2]} ${q[0]} ${q[1]})" fill="${W}" ${S(7)}/>`).join('')+`<ellipse rx="26" ry="21" cy="2" fill="${W}" ${S(7)}/>`+p.map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="8" ry="10.5" transform="rotate(${q[2]} ${q[0]} ${q[1]})" fill="${W}"/>`).join('')+`<ellipse rx="22" ry="17" cy="2" fill="${W}"/>`;
   h+=`<g fill="#FF8FA9" opacity="${Math.min(1,av*1.4)}"><path d="M-13 9 Q-15 -2 -5 -5 Q0 -9 5 -5 Q15 -2 13 9 Q7 15 0 11 Q-7 15 -13 9Z"/>${p.map(q=>`<ellipse cx="${q[0]*.94}" cy="${q[1]}" rx="4.6" ry="6.2" transform="rotate(${q[2]} ${q[0]} ${q[1]})"/>`).join('')}</g><path d="M-6 -1 Q0 -5 6 -1" fill="none" ${S(2.5,'#FFD0DB')}/>`}
  else h+=`<path d="M-27 1 Q-28 -17 0 -18 Q28 -17 27 1 Q27 13 17 14 Q11 18 5 14 Q0 17 -5 14 Q-11 18 -17 14 Q-27 13 -27 1Z" fill="${W}" ${S(7)}/><path d="M-21 6 Q-20 11 -13 11 M21 6 Q20 11 13 11" fill="none" ${S(4,'#D5DAE5')}/><path d="M-9 13 V5 M9 13 V5" ${S(4.5)}/><path d="M-15 -8 Q-8 -13 2 -12" fill="none" ${S(4,'#FFF')}/>`;
  return h+'</g>'};
 /* ---- kol: omuz A, pati P; dirsek yön*dışa ---- */
 const kol=(A,P,yon,o={})=>{const dx=P[0]-A[0],dy=P[1]-A[1],d=Math.hypot(dx,dy)||1,b=Math.min(34,d*.42,Math.sqrt(Math.max(0,58*58-d*d/4)))*(o.bk??1)*yon,C=[A[0]+dx/2-dy/d*b*-1*Math.sign(1),A[1]+dy/2+dx/d*b*-1];
  const q=u=>[(1-u)*(1-u)*A[0]+2*u*(1-u)*C[0]+u*u*P[0],(1-u)*(1-u)*A[1]+2*u*(1-u)*C[1]+u*u*P[1]],seg=(a,z)=>{let s='';for(let i=0;i<=14;i++){const p=q(L(a,z,i/14));s+=(i?'L':'M')+f(p[0])+' '+f(p[1])}return s};
  const cz=u=>{const p=q(u),e=q(u+.02),n=Math.hypot(e[0]-p[0],e[1]-p[1])||1,nx=-(e[1]-p[1])/n,ny=(e[0]-p[0])/n;return `M${f(p[0]+nx*13)} ${f(p[1]+ny*13)} Q${f(p[0]+(e[0]-p[0])/n*5)} ${f(p[1]+(e[1]-p[1])/n*5)} ${f(p[0]+nx*2)} ${f(p[1]+ny*2)}`};
  return `<path d="${seg(0,1)}" fill="none" ${S(44)}/><path d="${seg(0,1)}" fill="none" ${S(30,G)}/>${d>52?`<path d="${cz(.32)} ${cz(.5)}" fill="none" ${S(6,D)}/>`:''}${d>52?`<path d="${seg(.7,1)}" fill="none" ${S(30,W)}/>`:''}<circle cx="${f(A[0])}" cy="${f(A[1])}" r="22.6" fill="${G}"/>`+pati(P[0],P[1],{rot:o.rot??Math.max(-30,Math.min(30,-dx*.18)),...o})};
 /* ---- kuyruk: 7 eklem, açı zinciri ---- */
 const kuy=(x,y,A,n=19)=>{const P=[[x,y]];let X=x,Y=y;for(const a of A){X+=Math.cos(a*Math.PI/180)*n;Y+=Math.sin(a*Math.PI/180)*n;P.push([X,Y])}const d=egri(P),uc=egri(P.slice(-3));
  const hal=[2,3,4].map(i=>{const p=P[i],q=P[i+1],m=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/m*12,ny=(q[0]-p[0])/m*12;return `M${f(p[0]+nx)} ${f(p[1]+ny)} L${f(p[0]-nx)} ${f(p[1]-ny)}`}).join(' ');
  return `<path d="${d}" fill="none" ${S(38)}/><path d="${d}" fill="none" ${S(24,G)}/><path d="${hal}" ${S(7,D)} style="stroke-linecap:butt"/><path d="${uc}" fill="none" ${S(24,W)}/>`};
 /* ---- göz ---- */
 const goz=(x,a,p,yon)=>{const bx=p.bak[0],by=p.bak[1],y=-12;if(a<.07)return p.mutlu?`<path d="M${x-17} -7 Q${x} -28 ${x+17} -7" fill="none" ${S(6.5)}/>`:`<path d="M${x-17} -11 Q${x} 5 ${x+17} -11" fill="none" ${S(6.5)}/><path d="M${x+yon*17} -11 l${yon*7} -5 M${x+yon*11} -5 l${yon*6} 1" ${S(4.5)}/>`;
  const id='mrg'+(p.kid||'')+(yon<0?'L':'R'),ly=y-25+(1-a)*46,w=p.buyuk?1.12:1;
  const kk=p.kas<0?-6:3,A=ly-yon*kk,Z=ly+yon*kk,acik=a>.95,ust=acik?`M${x-40} ${y-60} H${x+40}`:`M${x-40} ${A} Q${x} ${ly+7} ${x+40} ${Z}`,el=`<ellipse cx="${x}" cy="${y}" rx="${20*w}" ry="${24*w}"`;
  return `<clipPath id="${id}s"><path d="${ust} V${y+60} H${x-40}Z"/></clipPath><clipPath id="${id}">${el}/></clipPath><g clip-path="url(#${id}s)">${el} fill="#FFF"/><g clip-path="url(#${id})"><ellipse cx="${x+bx}" cy="${y+2+by}" rx="14.5" ry="18" fill="#4FA85C"/><ellipse cx="${x+bx}" cy="${y+7+by}" rx="11" ry="11" fill="#8FDC8A"/><ellipse cx="${x+bx}" cy="${y+2+by}" rx="${p.buyuk?9.5:5.5}" ry="14.5" fill="${INK}"/><circle cx="${x+bx+5}" cy="${y-6+by}" r="5" fill="#FFF"/><circle cx="${x+bx-5}" cy="${y+9+by}" r="2.6" fill="#FFF"/></g>${el} fill="none" ${S(6)}/></g>${acik?'':(()=>{const h=20*w*Math.sqrt(Math.max(.1,1-Math.pow((ly+3-y)/(24*w),2)))+3,m=v=>ly+3+yon*kk*v/40*1;return `<path d="M${f(x-h)} ${f(m(-h))} Q${x} ${f(ly+5)} ${f(x+h)} ${f(m(h))}" fill="none" ${S(8)}/>`})()}`};
 const AGZ={w:a=>`<path d="M-15 27 Q-8 37 0 27 Q8 37 15 27" fill="none" ${S(5.5)}/>`,gul:a=>`<path d="M-22 23 Q-13 39 0 27 Q13 39 22 23" fill="none" ${S(5.5)}/><path d="M-26 21 q3 -1 5 3 M26 21 q-3 -1 -5 3" fill="none" ${S(4)}/>`,
  yan:a=>`<path d="M-14 28 Q-7 36 0 27 Q10 39 25 19" fill="none" ${S(5.5)}/><path d="M22 16 q6 0 7 5" fill="none" ${S(4)}/>`,
  o:a=>`<path d="M-14 26 Q-7 34 0 26 Q7 34 14 26" fill="none" ${S(5)}/><ellipse cy="${36+3*a}" rx="${6+3*a}" ry="${3+6*a}" fill="#8E2B3A" ${S(4.5)}/>`,
  miyav:a=>`<path d="M-17 26 Q0 ${32-2*a} 17 26 Q${20} ${34+24*a} 0 ${36+27*a} Q-20 ${34+24*a} -17 26Z" fill="#8E2B3A" ${S(5)}/><path d="M-9 ${35+17*a} Q0 ${29+17*a} 9 ${35+17*a} Q0 ${36+25*a} -9 ${35+17*a}Z" fill="#FF7FA0"/><path d="M-10 29 l3 8 3 -7 M10 29 l-3 8 -3 -7" fill="#FFF" ${S(2)}/>`,
  esne:a=>`<path d="M-20 24 Q0 ${30-8*a} 20 24 Q${29} ${32+38*a} 0 ${36+44*a} Q-29 ${32+38*a} -20 24Z" fill="#8E2B3A" ${S(5.5)}/><path d="M-13 ${36+28*a} Q0 ${26+26*a} 13 ${36+28*a} Q0 ${36+42*a} -13 ${36+28*a}Z" fill="#FF7FA0"/><path d="M-13 26 l4 13 5 -11 M13 26 l-4 13 -5 -11" fill="#FFF" ${S(2.5)}/>`};
 /* ---- kulak (tabanı 0,0) ---- */
 const kulak=()=>`<path d="M-20 14 Q-22 -34 -11 -62 Q-7 -73 4 -64 Q32 -36 48 6Z" fill="${G}" ${S(8)}/><path d="M-15 12 Q-17 -32 -8 -58 Q-5 -65 2 -60 L7 -55 Q-8 -30 -7 10Z" fill="#C6CCD8" opacity=".8"/><path d="M-7 2 Q-8 -30 -3 -48 Q16 -34 29 -6Z" fill="#FFB3C7"/><path d="M-4 2 Q2 -14 3 -26 M4 0 Q12 -12 13 -22 M12 -2 Q19 -9 21 -16" fill="none" ${S(5,'#FFF')}/>`;
 const tacC=(o)=>`<g transform="translate(0 ${f(o.dy||0)}) rotate(${f(o.rot||0)} 0 -74)"><path d="M-44 -66 Q0 -80 44 -66 L50 -112 L25 -92 L0 -126 L-25 -92 L-50 -112Z" fill="url(#goldG)" ${S(7)}/><path d="M-43 -76 Q0 -89 43 -76" fill="none" ${S(5,'#FFF3B8')}/><path d="M-37 -84 L-41 -101" ${S(5,'#FFF3B8')}/><circle cx="0" cy="-94" r="8" fill="#E63946" ${S(4)}/><circle cx="-27" cy="-83" r="4.5" fill="#5CC8F2" ${S(3)}/><circle cx="27" cy="-83" r="4.5" fill="#5CC8F2" ${S(3)}/>${[[-50,-114],[0,-129],[50,-114]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#FFE58A" ${S(4)}/>`).join('')}</g>`;
 /* ---- baş (merkez 0,0; yarıçap 80) ---- */
 const bas=p=>{const yw=p.bas.yaw||0,pt=p.bas.pit||0,x=yw*17,y=pt*9,ky=k=>k*(1-Math.abs(yw)*.0),kid='mrb'+(p.kid||''),b=p.biy||0;
  const ear=(s,r)=>{const th=yw*.16,X=80*Math.sin(s*.7+th),fl=p.yas||0;return `<g transform="translate(${f(X-s*2)} ${f(-45+pt*-4+fl*10)}) scale(${-s*(1-.1*s*yw)} ${1-.28*fl}) rotate(${f(-17-r-fl*32)})">`+kulak()+'</g>'};/* + açı = dışa */
  let h=ear(-1,p.kul[0])+ear(1,p.kul[1]);
  /* yanak tüyleri + baş */
  h+=`<path d="M-76 10 L-96 17 L-83 25 L-93 36 L-68 42Z M76 10 L96 17 L83 25 L93 36 L68 42Z" fill="${G}" ${S(6)}/><circle r="80" fill="url(#catG)" ${S(8)}/><clipPath id="${kid}"><circle r="77"/></clipPath><g clip-path="url(#${kid})"><path d="M-84 6 Q-60 74 0 70 Q60 74 84 6 V90 H-84Z" fill="#8790A6" opacity=".38"/><ellipse cx="-30" cy="-50" rx="30" ry="13" fill="#FFF" opacity=".34" transform="rotate(-28 -30 -50)"/>`;
  h+=`<g transform="translate(${f(x*.55)} ${f(y*.6)})"><path d="M-17 -80 L-11 -51 M0 -84 L0 -46 M17 -80 L11 -51" ${S(8,D)}/></g><path d="M${f(-82+x*.5)} -8 l15 3 M${f(-81+x*.5)} -24 l12 4 M${f(82+x*.5)} -8 l-15 3 M${f(81+x*.5)} -24 l-12 4" ${S(6,D)}/>`;
  h+=`<g transform="translate(${f(x)} ${f(y)})"><path d="M0 -8 Q12 6 27 6 Q44 10 42 28 Q40 46 20 50 Q0 60 -20 50 Q-40 46 -42 28 Q-44 10 -27 6 Q-12 6 0 -8Z" fill="#FFF"/><path d="M-20 50 Q0 60 20 50" fill="none" ${S(4,'#D9DEE8')}/><ellipse cx="-54" cy="18" rx="14" ry="9" fill="#FF8FA3" opacity=".62"/><ellipse cx="54" cy="18" rx="14" ry="9" fill="#FF8FA3" opacity=".62"/><path d="M-60 15 l-3 6 M-53 14 l-3 6 M55 14 l-3 6 M62 15 l-3 6" ${S(2.5,'#F0708A')} opacity=".7"/></g></g>`;
  h+=`<g transform="translate(${f(x)} ${f(y)})">`;
  /* kaş */const k=p.kas||0,ka=Math.abs(k);h+=`<path d="M${-45} ${f(-44-k*5)} Q-32 ${f(-51-4*ka)} -20 ${f(-45+k*-7)} M45 ${f(-44-k*5)} Q32 ${f(-51-4*ka)} 20 ${f(-45+k*-7)}" fill="none" ${S(5.5,D)}/>`;
  h+=goz(-32,p.goz[0],p,-1)+goz(32,p.goz[1],p,1);
  h+=(AGZ[p.agiz]||AGZ.w)(p.ag||0)+`<path d="M-10 12 Q0 8 10 12 Q8 21 0 23 Q-8 21 -10 12Z" fill="#FF8FA3" ${S(4.5)}/><path d="M-4 13.5 Q0 12 3 13.5" ${S(2.5,'#FFD6DF')} fill="none"/><path d="M-24 27 h.1 M-30 33 h.1 M-22 36 h.1 M24 27 h.1 M30 33 h.1 M22 36 h.1" ${S(4,'#B9C0CE')}/>`;
  /* bıyık */for(const s of [-1,1])h+=[[24,-10],[30,2],[36,13]].map(([q,e],i)=>`<path d="M${s*36} ${q} Q${s*62} ${f(q+e*.5-3+b*4)} ${s*(92-i*3)} ${f(q+e+b*(12+i*2))}" fill="none" ${S(3.2)}/>`).join('');
  /* uyku balonu */if(p.bal>1.5){const r=p.bal,cx=9+r*.86,cy=20+r*.62;h+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#CDEFFF" fill-opacity=".72" ${S(4.5)}/><path d="M${f(cx-r*.55)} ${f(cy-r*.1)} Q${f(cx-r*.5)} ${f(cy-r*.55)} ${f(cx-r*.05)} ${f(cy-r*.62)}" fill="none" ${S(Math.min(5,r*.24),'#FFF')}/><circle cx="${f(cx+r*.4)}" cy="${f(cy+r*.42)}" r="${f(r*.11)}" fill="#FFF"/>`}
  if(p.pat>0&&p.pat<1){const r=16+26*p.pat;h+=`<path d="${[...Array(7)].map((_,i)=>{const a=i*.9+.3;return `M${f(24+Math.cos(a)*r)} ${f(36+Math.sin(a)*r)} l${f(Math.cos(a)*9*(1-p.pat))} ${f(Math.sin(a)*9*(1-p.pat))}`}).join('')}" ${S(5,'#8FD8F5')}/>`}
  if(p.pir>0)h+=`<path transform="translate(108 -50) scale(${f(p.pir*1.35)}) rotate(${f(p.pir*50)})" d="M0 -26 Q4 -4 26 0 Q4 4 0 26 Q-4 4 -26 0 Q-4 -4 0 -26Z" fill="#FFF6B0" ${S(4)}/>`;
  h+='</g>';if(p.tac)h+=`<g transform="translate(${f(x*.4)} 0)">${tacC(p.tac)}</g>`;return h};
 const YAT=[[-112,-3],[-130,-46],[-104,-100],[-44,-130],[30,-124],[86,-86],[100,-36],[86,-3]],OTR=[[-66,-3],[-84,-46],[-70,-104],[-38,-142],[38,-142],[70,-104],[84,-46],[66,-3]];
 const ciz=p=>{const k=p.poz||0,n=p.nef||0,o=(p.R&&p.R[2])||{},ol=(p.L&&p.L[2])||{};const B=YAT.map((q,i)=>[L(q[0],OTR[i][0],k),L(q[1],OTR[i][1],k)]),bs=`scale(${f(1+.018*n)==='1.0'?1+.018*n:1+.018*n} ${1+.055*n})`;
  const hx=L(14,0,k)+(p.bas.x||0),hy=L(-92,-186,k)+(p.bas.y||0)-6*n;
  const sL=[L(-44,-40,k),L(-30,-104,k)-2*n],sR=[L(74,40,k),L(-34,-104,k)-2*n],pL=p.L||[L(-18,-26,k),-8],pR=p.R||[L(88,26,k),L(-4,-8,k)];
  let h=`<ellipse cx="${L(-6,0,k)}" cy="2" rx="${L(122,92,k)}" ry="15" fill="#1B1B2A" opacity=".2"/>`;
  const kq=p.kuy||[180,150,110,95,95,120,160],kb=p.kuyT||[L(-96,-64,k),-18];if(!p.kuyOn)h+=kuy(kb[0],kb[1],kq);
  h+=`<g transform="${bs}">`;
  if(k>.5)h+=`<ellipse cx="-62" cy="-15" rx="38" ry="17" fill="${G}" ${S(7)}/><ellipse cx="62" cy="-15" rx="38" ry="17" fill="${G}" ${S(7)}/>`;
  h+=`<path d="${egri(B,1)}" fill="url(#catG)" ${S(8)}/>`;
  /* sırt çizgileri + alt gölge */h+=`<g opacity="${1-.3*k}"><path d="M${L(-119,-78,k)} ${L(-70,-66,k)} q20 2 30 15 M${L(-103,-72,k)} ${L(-96,-92,k)} q20 6 27 23 M${L(-78,-58,k)} ${L(-116,-116,k)} q17 9 21 27" fill="none" ${S(8.5,D)}/>${k>.5?`<path d="M78 -66 q-20 2 -30 15 M72 -92 q-20 6 -27 23" fill="none" ${S(8.5,D)}/>`:''}</g><path d="M${L(-112,-68,k)} -8 Q${L(-60,-30,k)} -20 ${L(0,0,k)} -14 L0 -3 H${L(-104,-60,k)}Z" fill="#8790A6" opacity=".35"/>`;
  /* göğüs tüyü */h+=`<ellipse cx="${L(12,0,k)}" cy="${L(-24,-66,k)}" rx="${L(48,40,k)}" ry="${L(24,50,k)}" fill="#FFF"/>${k>.4?`<path d="M-22 -92 l6 8 6 -8 M8 -92 l6 8 6 -8 M-7 -70 l7 9 7 -9 M-20 -50 l5 7 5 -7 M10 -50 l5 7 5 -7" fill="none" ${S(4,'#D9DEE8')}/>`:''}`;
  /* arka bacak */if(k<.6)h+=`<path d="M-122 -20 Q-120 -78 -78 -76 Q-42 -72 -44 -26 Q-46 -8 -62 -4 H-108 Q-121 -6 -122 -20Z" fill="${G}"/><path d="M-100 -68 Q-74 -84 -54 -60 Q-42 -42 -47 -16" fill="none" ${S(6.5)}/><path d="M-94 -52 q14 -2 22 9 M-98 -34 q14 -2 20 7" fill="none" ${S(7,D)}/>`;
  h+='</g>';
  /* yatarken arka ayak gövdenin altında: ön patilerle karışıp 'fazla el' gibi durmasın */
  if(p.kuyOn)h+=kuy(kb[0],kb[1],kq);
  h+=`<ellipse cx="${f(hx)}" cy="${L(-20,-112,k)}" rx="${L(64,52,k)}" ry="${L(15,20,k)}" fill="#1B1B2A" opacity=".16"/>`;
  const kL=kol(sL,pL,-1,ol),kR=kol(sR,pR,1,{...o}),HD=`<g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(p.bas.rot||0)}) scale(${p.bas.sx||1} ${p.bas.sy||1})">${bas(p)}</g>`;
  /* yatarken çene patinin üstünde: sol pati başın önünde; uzanan kol yanağın arkasından çıkar */
  h+=o.on?kL+HD+kR:kR+(k<.5?kL+HD+pati(pL[0],pL[1],ol):kL+HD);return h};
 const bos=()=>({poz:0,nef:0,bas:{x:0,y:0,rot:0,yaw:0,pit:0},goz:[0,0],bak:[0,0],agiz:'w',ag:0,kul:[0,0],yas:0,bal:0,pat:0,pir:0,kas:0,biy:0,kuy:null,L:null,R:null,tac:null});
 /* ---- hazır hareketler ---- */
 const nefes=(t,P=2.7)=>{const u=((t/P)%1+1)%1;return u<.42?.5-.5*Math.cos(Math.PI*u/.42):.5+.5*Math.cos(Math.PI*(u-.42)/.58)};
 const dalga=(t,t0,w=26,s=7)=>{const u=t-t0;return u<0?0:Math.exp(-s*u)*Math.sin(w*u)};/* sönen yay: kulak, bıyık, baş */
 const kuyruk=(t,o={})=>{const A=o.A??1,w=o.w??2.1,b=o.b||[176,146,108,92,92,116,156];return b.map((a,i)=>a+A*(4+i*3.6)*Math.sin(t*w-i*.55)+(o.v||[]).reduce((q,e)=>q+(i>1?e[1]*(i-1)*4.6*dalga(t-(i*.022),e[0],17,4.2):0),0))};
 const bal=(t,pops,P=2.7)=>{const n=nefes(t,P);let r=9+17*(1-n),pa=0;for(const a of pops){const u=t-a;if(u>=0&&u<.24)pa=Math.max(.02,u/.24);if(u>=0&&u<1.5)r*=u<.55?0:Math.min(1,(u-.55)/.8)}return [r,pa]};
 return {ciz,bas,pati,kuy,bos,nefes,dalga,kuyruk,bal,egri}})();
/* motorun drawCat'i: duygu/poz verisini yeni iskelete çevirir; sahnedeki MIRMIR(t,p,c) son sözü söyler */
{const g=$('cat');for(const e of [...g.children])if(e.id!=='shC')e.style.display='none';const m=el('g',{id:'mrm'},g);
 drawCat=function(t,c){$('cat').setAttribute('transform',`translate(${c.x} ${c.y}) scale(${c.sc})`);const p=MRM.bos(),yat=c.pose==='loaf',uy=c.eyes==='closed';
  p.poz=yat?0:1;p.nef=MRM.nefes(t,uy?2.7:2);p.bas.rot=c.tilt||0;p.bas.yaw=clamp(Math.sin(c.yaw||0)*1.2,-1,1);p.goz=uy||c.eyes==='happy'?[0,0]:[1-c.lid*.8,1-c.lid*.8];p.mutlu=c.eyes==='happy';p.bak=[c.look[0]*.5,c.look[1]*.5];
  p.agiz={w:'w',open:'o',yawn:'esne',meow:'miyav'}[c.mouth]||'w';p.ag=c.mouth==='w'?0:.8;p.kul=[3*Math.sin(t*1.7),3*Math.sin(t*1.7+1)];p.kuy=yat?MRM.kuyruk(t):MRM.kuyruk(t,{b:[178,196,226,262,282,300,322],A:.9});
  if(c.paw)p.R=[104,-104,{avuc:1,ac:.4}];if(yat&&uy)p.bal=MRM.bal(t,[])[0];if(c.crown){const k=clamp((t-(c.crownT||0))/.35);p.tac={dy:(1-back(k))*-90}}
  if(typeof MIRMIR==='function')MIRMIR(t,p,c);
  $('mrm').innerHTML=`<g transform="scale(${p.sx||1} ${(p.sy||1)})">${MRM.ciz(p)}</g>`}}
