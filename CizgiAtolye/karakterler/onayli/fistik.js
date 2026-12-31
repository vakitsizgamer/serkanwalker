/* FISTIK 2 — gelişmiş köpek iskeleti (31 Aralık 2026). generic.js'teki drawDog'un yerine geçer.
   Derlemede `+fistik.js` olarak dir.js'den sonra yüklenir. Görünüş aynı köpek: sarı tüy, turuncu sarkık kulak, tepede kıvrım, krem ağız çevresi, kırmızı tasma + kalp künye.
   - Baş gövdeden ayrı döner/eğilir; kulaklar ve kuyruk eklemli (ucu geç kalır); iki ön pati omuzdan, iki arka pati kalçadan. Uzanan pati bunlardan BİRİDİR.
   - FST.ciz(p): nef; bas {x,y,rot,yaw,pit}; goz [sol,sağ] 0..1; mutlu ∩; sik > <; bak [x,y]; agiz w|pant|o|hav|sad|sik|hir|yala; ag 0..1; dil dil boyu/yalama 0..1; dils dil salınımı;
     kul [[kök,uç],[kök,uç]] derece (+ yukarı kalkar); kuy 7 açı; L,R ön pati [x,y,{avuc,ac,rot}]; tag künye açısı; per kıvrım açısı; kas -1..1; jole burundaki jöle 0..1; kok burun oynaması
   - Sahne FISTIK(t,p,d) tanımlarsa her kare p üstünde değişiklik yapar. */
const FST=(()=>{
 const G='#FFC94C',O='#E9892A',K='#FFF1C9',f=n=>(+n).toFixed(1),L=(a,b,k)=>a+(b-a)*k,S=(w,c=INK)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
 const egri=(P,kapa)=>{const n=P.length,g=i=>kapa?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];let d=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=0;i<(kapa?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=` C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d+(kapa?'Z':'')};
 const zin=(x,y,A,n)=>{const P=[[x,y]];for(const a of A){x+=Math.cos(a*Math.PI/180)*n;y+=Math.sin(a*Math.PI/180)*n;P.push([x,y])}return P};
 /* değişken kalınlıkta şerit: kulak ve kuyruk */
 const serit=(P,W)=>{const n=P.length,l=[],r=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/m*W[i],ny=(b[0]-a[0])/m*W[i];l.push([P[i][0]+nx,P[i][1]+ny]);r.push([P[i][0]-nx,P[i][1]-ny])}
  const a=P[n-2],b=P[n-1],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=W[n-1]*1.15;return egri([...l,[b[0]+(b[0]-a[0])/m*u,b[1]+(b[1]-a[1])/m*u],...r.reverse()],1)};
 const pati=(x,y,o={})=>{const r=o.rot||0,av=o.avuc||0,ac=o.ac||0,s=o.s||1,sy=o.sy||1,sx=o.sx||1;let h=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${s*sx} ${s*sy})">`;
  if(av>.02){const p=[-1.5,-.5,.5,1.5].map(i=>[i*(12+4*ac),-16-(Math.abs(i)<1?7:0)-3*ac,i*(7+9*ac)]);
   h+=p.map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="10" ry="12.5" transform="rotate(${q[2]} ${q[0]} ${q[1]})" fill="${K}" ${S(8)}/>`).join('')+`<ellipse rx="28" ry="22" cy="2" fill="${K}" ${S(8)}/>`+p.map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="8" ry="10.5" transform="rotate(${q[2]} ${q[0]} ${q[1]})" fill="${K}"/>`).join('')+`<ellipse rx="24" ry="18" cy="2" fill="${K}"/>`;
   h+=`<g fill="#C98A72" opacity="${Math.min(1,av*1.4)}"><path d="M-14 9 Q-16 -2 -5 -5 Q0 -9 5 -5 Q16 -2 14 9 Q7 16 0 12 Q-7 16 -14 9Z"/>${p.map(q=>`<ellipse cx="${q[0]*.94}" cy="${q[1]}" rx="4.8" ry="6.4" transform="rotate(${q[2]} ${q[0]} ${q[1]})"/>`).join('')}</g>`}
  else h+=`<path d="M-29 2 Q-30 -17 0 -18 Q30 -17 29 2 Q29 13 18 14 Q11 18 5 14 Q0 17 -5 14 Q-11 18 -18 14 Q-29 13 -29 2Z" fill="${K}" ${S(8)}/><path d="M-22 7 Q-21 11 -14 11 M22 7 Q21 11 14 11" fill="none" ${S(4,'#E8CF93')}/><path d="M-9 13 V4 M9 13 V4" ${S(4.5)}/>`;
  return h+'</g>'};
 const kol=(A,P,yon,o={})=>{const dx=P[0]-A[0],dy=P[1]-A[1],d=Math.hypot(dx,dy)||1,b=Math.min(26,d*.3,Math.sqrt(Math.max(0,50*50-d*d/4)))*(o.bk??1)*yon,C=[A[0]+dx/2+dy/d*b,A[1]+dy/2-dx/d*b];
  const q=u=>[(1-u)*(1-u)*A[0]+2*u*(1-u)*C[0]+u*u*P[0],(1-u)*(1-u)*A[1]+2*u*(1-u)*C[1]+u*u*P[1]],seg=(a,z)=>{let s='';for(let i=0;i<=12;i++){const p=q(L(a,z,i/12));s+=(i?'L':'M')+f(p[0])+' '+f(p[1])}return s};
  return `<path d="${seg(0,1)}" fill="none" ${S(46)}/><path d="${seg(0,1)}" fill="none" ${S(31,G)}/>${d>50?`<path d="${seg(.72,1)}" fill="none" ${S(31,K)}/>`:''}<ellipse cx="${f(A[0])}" cy="${f(A[1])}" rx="23.6" ry="23.6" fill="${G}"/>`+pati(P[0],P[1],{rot:Math.max(-28,Math.min(28,-dx*.16)),...o})};
 const kuyC=(p,kid)=>{const P=zin(p.kuyT?p.kuyT[0]:60,p.kuyT?p.kuyT[1]:-32,p.kuy,20),W=[13,16,19,21,21,18,14,8],d=serit(P,W),id='fsk'+kid,q=P[4],e=P[5],a=Math.atan2(e[1]-q[1],e[0]-q[0])*180/Math.PI,uc=egri(P.slice(4));
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#DfurG)" ${S(9)}/><g clip-path="url(#${id})"><path d="${egri(P)}" fill="none" stroke="${O}" stroke-width="16" opacity=".28" transform="translate(5 9)"/><path d="${uc}" fill="none" stroke="${K}" stroke-width="62"/><g transform="translate(${f(q[0])} ${f(q[1])}) rotate(${f(a)})"><path d="M4 -34 L-13 -20 L2 -9 L-15 0 L2 9 L-13 20 L4 34Z" fill="${K}"/></g></g><path d="${d}" fill="none" ${S(9)}/>`};
 const goz=(x,a,p,yon,kid)=>{const y=-8,bx=p.bak[0]-yon*(p.sasi||0),by=p.bak[1];if(p.sik)return `<path d="M${x-yon*-17} ${y-15} L${x-yon*13} ${y} L${x+yon*17} ${y+15}" fill="none" ${S(8.5)}/>`;
  if(a<.08)return p.mutlu?`<path d="M${x-24} ${y+7} Q${x} ${y-27} ${x+24} ${y+7}" fill="none" ${S(9)}/>`:`<path d="M${x-23} ${y+2} Q${x} ${y+21} ${x+23} ${y+2}" fill="none" ${S(9)}/>`;
  const w=p.buyuk?1.1:1,rx=28*w,ry=33*w,ly=y-ry-1+(1-a)*(ry*1.95),acik=a>.95,id='fse'+kid+(yon<0?'L':'R'),el=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`,ps=p.buyuk?.86:1,X=x+bx,Y=y+3+by;
  return `<clipPath id="${id}s"><path d="M${x-50} ${acik?y-60:f(ly)} Q${x} ${acik?y-60:f(ly+7)} ${x+50} ${acik?y-60:f(ly)} V${y+70} H${x-50}Z"/></clipPath><clipPath id="${id}">${el}/></clipPath><g clip-path="url(#${id}s)">${el} fill="#FFF"/><g clip-path="url(#${id})"><ellipse cx="${X}" cy="${Y}" rx="${19*ps}" ry="${22*ps}" fill="#5A3216"/><ellipse cx="${X}" cy="${Y+6*ps}" rx="${15*ps}" ry="${14*ps}" fill="#A9652B"/><ellipse cx="${X}" cy="${Y}" rx="${12.5*ps}" ry="${15*ps}" fill="${INK}"/><circle cx="${X+7}" cy="${Y-9}" r="7" fill="#FFF"/><circle cx="${X-7}" cy="${Y+10}" r="3.4" fill="#FFF"/></g>${el} fill="none" ${S(8)}/></g>${acik?'':(()=>{const h=rx*Math.sqrt(Math.max(.12,1-Math.pow((ly+3-y)/ry,2)))+3;return `<path d="M${f(x-h)} ${f(ly+1)} Q${x} ${f(ly+6)} ${f(x+h)} ${f(ly+1)}" fill="none" ${S(9)}/>`})()}`};
 const dilC=(p,y0)=>{const u=p.dil??.7,s=p.dils||0,b=14+30*u;return `<path d="M-13 ${y0} Q${f(-15+s*.4)} ${f(y0+b*.6)} ${f(-11+s)} ${f(y0+b-5)} Q${f(s)} ${f(y0+b+9)} ${f(11+s)} ${f(y0+b-5)} Q${f(15+s*.4)} ${f(y0+b*.6)} 13 ${y0}Z" fill="#FF7FA0" ${S(6)}/><path d="M0 ${y0+6} Q${f(s*.3)} ${f(y0+b*.5)} ${f(s*.8)} ${f(y0+b-4)}" fill="none" ${S(3.5,'#E0557A')}/>`};
 const AGZ={w:p=>`<path d="M-22 45 Q-11 58 0 47 Q11 58 22 45" fill="none" ${S(6.5)}/><path d="M-27 43 q3 -1 5 3 M27 43 q-3 -1 -5 3" fill="none" ${S(4.5)}/>`,
  pant:p=>{const a=p.ag||0,h=14+22*a;return `<path d="M-27 43 Q-13 52 0 46 Q13 52 27 43 Q${28} ${f(48+h*.8)} 0 ${f(50+h)} Q-28 ${f(48+h*.8)} -27 43Z" fill="#8E2B3A" ${S(6.5)}/>`+dilC(p,56+h*.25)+`<path d="M-27 43 Q-13 52 0 46 Q13 52 27 43" fill="none" ${S(6.5)}/>`},
  hav:p=>{const a=p.ag??1;return `<path d="M-30 42 Q-14 47 0 43 Q14 47 30 42 Q${34+4*a} ${f(56+34*a)} 0 ${f(60+36*a)} Q${-34-4*a} ${f(56+34*a)} -30 42Z" fill="#8E2B3A" ${S(7)}/><path d="M-17 ${f(60+24*a)} Q0 ${f(44+22*a)} 17 ${f(60+24*a)} Q0 ${f(62+33*a)} -17 ${f(60+24*a)}Z" fill="#FF7FA0"/><path d="M-20 45 l5 12 6 -11 M20 45 l-5 12 -6 -11" fill="#FFF" ${S(3)}/>`},
  o:p=>{const a=p.ag??1;return `<path d="M-15 44 Q-7 52 0 46 Q7 52 15 44" fill="none" ${S(5.5)}/><ellipse cy="${f(58+4*a)}" rx="${f(8+4*a)}" ry="${f(5+9*a)}" fill="#8E2B3A" ${S(6)}/>`},
  sad:p=>`<path d="M-19 58 Q0 42 19 58" fill="none" ${S(6.5)}/>`,sik:p=>`<path d="M-24 52 Q-17 43 -10 51 Q-3 59 4 51 Q11 43 18 51 Q21 54 25 50" fill="none" ${S(6.5)}/>`,
  hir:p=>`<path d="M-27 44 L27 44 Q24 66 0 67 Q-24 66 -27 44Z" fill="#FFF" ${S(6.5)}/><path d="M-25 55 H25 M-13 45 V65 M0 45 V67 M13 45 V65" ${S(3.5)}/>`,
  yala:p=>{const u=p.dil??1,s=p.dils||0;return `<path d="M-24 44 Q0 56 24 44 Q20 66 0 67 Q-20 66 -24 44Z" fill="#8E2B3A" ${S(6.5)}/><path d="M-13 56 Q${f(-17+s*.5)} ${f(50-22*u)} ${f(-12+s)} ${f(44-34*u)} Q${f(s)} ${f(30-38*u)} ${f(12+s)} ${f(44-34*u)} Q${f(17+s*.5)} ${f(50-22*u)} 13 56Z" fill="#FF7FA0" ${S(6)}/><path d="M0 54 Q${f(s*.4)} ${f(46-20*u)} ${f(s*.8)} ${f(44-30*u)}" fill="none" ${S(3.5,'#E0557A')}/>`}};
 const KULA=[16,46,72,88,95,100],KULW=[17,24,29,31,29,23,14];
 const kulak=k=>{const P=zin(0,0,KULA.map((a,i)=>a-k[0]-k[1]*i/5),20),d=serit(P,KULW),ic=P.slice(1,6).map((q,i)=>[q[0]-(7-i),q[1]+1]);
  return `<path d="${d}" fill="${O}" ${S(9)}/><path d="${serit(ic,[8,13,16,15,9])}" fill="#FF9EB0" opacity=".82"/><path d="${egri(P.slice(1,5).map((q,i)=>[q[0]+14,q[1]-3+i]))}" fill="none" ${S(5,'#F6A95A')} opacity=".85"/>`};
 const HB='M0 -98 C62 -98 108 -50 111 12 C112 62 66 86 0 86 C-66 86 -112 62 -111 12 C-108 -50 -62 -98 0 -98Z';
 const bas=p=>{const yw=p.bas.yaw||0,pt=p.bas.pit||0,x=yw*17,y=pt*11,kid=p.kid||'';let h='';const cx=x*.45;
  /* tepe kıvrımı */h+=`<g transform="translate(${f(cx)} ${f(-94-pt*3)}) rotate(${f(p.per||0)})"><path d="M-10 6 C-26 -30 4 -46 13 -25 C19 -8 1 -4 -1 -17" fill="none" ${S(17)}/><path d="M-10 6 C-26 -30 4 -46 13 -25 C19 -8 1 -4 -1 -17" fill="none" ${S(6,G)}/></g>`;
  h+=`<path d="${HB}" fill="url(#DfurG)"/><path d="${HB}" fill="url(#DshadeG)"/><clipPath id="fsb${kid}"><path d="${HB}"/></clipPath><g clip-path="url(#fsb${kid})"><path d="M-120 34 Q-62 92 0 84 Q62 92 120 34 V110 H-120Z" fill="#E9892A" opacity=".22"/><ellipse cx="-46" cy="-62" rx="34" ry="14" fill="#FFF" opacity=".55" transform="rotate(-30 -46 -62)"/>`;
  h+=`<g transform="translate(${f(x)} ${f(y)})"><path d="M0 -92 Q-14 -52 -9 -22 Q0 -8 9 -22 Q14 -52 0 -92Z" fill="${K}" opacity=".85"/><path d="M0 6 Q18 14 37 18 Q60 27 55 49 Q50 69 24 71 Q0 77 -24 71 Q-50 69 -55 49 Q-60 27 -37 18 Q-18 14 0 6Z" fill="${K}"/><ellipse cx="-76" cy="34" rx="17" ry="12" fill="#FF8FA8" opacity=".6"/><ellipse cx="76" cy="34" rx="17" ry="12" fill="#FF8FA8" opacity=".6"/></g></g><path d="${HB}" fill="none" ${S(10)}/>`;
  h+=`<g transform="translate(${f(x)} ${f(y)})">`;const k=p.kas||0,ka=Math.abs(k),kk=p.kalk||0;h+=`<path d="M-59 ${f(-52-k*7-kk*8)} Q-41 ${f(-62-5*ka-kk*9)} -24 ${f(-53+k*-9-kk*8)} M59 ${f(-52-k*7-kk*8)} Q41 ${f(-62-5*ka-kk*9)} 24 ${f(-53+k*-9-kk*8)}" fill="none" ${S(8,'#9A5A1E')}/>`;
  h+=`<path d="M-38 42 h.1 M-46 51 h.1 M-35 60 h.1 M38 42 h.1 M46 51 h.1 M35 60 h.1" ${S(4.5,'#D9BE86')}/>`;h+=goz(-40,p.goz[0],p,-1,kid)+goz(40,p.goz[1],p,1,kid);
  const m=p.agiz==='yala',ag=(AGZ[p.agiz]||AGZ.w)(p);if(!m)h+=ag;
  const kn=p.kok||0;h+=`<g transform="translate(0 ${f(24-kn*4)}) scale(${f(1+kn*.1)} ${f(1-kn*.1)})"><path d="M-19 -6 Q-17 -16 0 -16 Q17 -16 19 -6 Q17 8 5 14 Q0 17 -5 14 Q-17 8 -19 -6Z" fill="#3A2626" ${S(5)}/><ellipse cx="-6" cy="-9" rx="7" ry="3.6" fill="#FFF" opacity=".85"/><path d="M-9 4 q3 -3 5 0 M9 4 q-3 -3 -5 0" fill="none" ${S(2.5,'#120A0A')}/></g>`;
  if(p.jole>.02){const u=p.jole;h+=`<g transform="translate(0 18) scale(${f(u)})"><path d="M-27 -6 Q-26 -27 0 -27 Q27 -27 28 -5 Q29 12 20 14 Q16 27 10 14 Q3 16 -2 12 Q-6 38 -13 13 Q-27 13 -27 -6Z" fill="#FF4F7E" ${S(5.5,'#A80F36')}/><ellipse cx="-9" cy="-15" rx="9" ry="5" fill="#FFF" opacity=".75"/></g>`}
  if(m)h+=ag;
  h+='</g>';
  /* kulaklar başın önünde, kökleri tepede */const ty=-52-pt*7;for(const s of [-1,1]){h+=`<g transform="translate(${f((83+s*yw*12)*s)} ${f(ty)}) scale(${s} 1)">${kulak(p.kul[s<0?0:1])}</g>`}
  return h};
 const ciz=p=>{const n=p.nef||0,kid=p.kid||'',hx=p.bas.x||0,hy=-183+(p.bas.y||0)-3*n,pL=p.L||[-27,-10],pR=p.R||[27,-10],sL=[-27,-76-2*n],sR=[27,-76-2*n],oL=pL[2]||{},oR=pR[2]||{};
  const B=[[-62,-4],[-78,-34],[-58,-82],[-40,-116],[40,-116],[58,-82],[78,-34],[62,-4]];
  let h=p.golge===0?'':`<ellipse cy="3" rx="96" ry="13" fill="#1B1B2A" opacity=".2"/>`;h+=kuyC(p,kid);
  h+=`<g transform="scale(${1+.016*n} ${1+.03*n})"><path d="${egri(B,1)}" fill="url(#DfurG)" ${S(9)}/><path d="${egri(B,1)}" fill="url(#DshadeG)"/>`;
  for(const s of [-1,1])h+=`<path d="M${s*84} -8 Q${s*96} -62 ${s*58} -62 Q${s*32} -58 ${s*36} -10Z" fill="${G}"/><path d="M${s*86} -10 Q${s*96} -62 ${s*58} -62 Q${s*42} -60 ${s*37} -40" fill="none" ${S(8)}/>`;
  h+=`<path d="M-33 -108 Q0 -98 33 -108 L36 -74 L27 -68 L31 -52 L18 -50 L18 -36 L6 -38 L0 -26 L-6 -38 L-18 -36 L-18 -50 L-31 -52 L-27 -68 L-36 -74Z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`;
  h+=pati(-70,-9,{s:.92,...(p.AL||{})})+pati(70,-9,{s:.92,...(p.AR||{})});
  const kL=kol(sL,pL,-1,oL),kR=kol(sR,pR,1,oR);h+=kL+kR;
  /* tasma + künye */h+=`<path d="M-54 -112 Q0 -78 54 -112" fill="none" ${S(29)}/><path d="M-54 -112 Q0 -78 54 -112" fill="none" ${S(18,'#C9354A')}/><path d="M-53 -117 Q0 -83 53 -117" fill="none" ${S(4,'#FF8A94')}/><path d="M-50 -107 Q0 -75 50 -107" fill="none" ${S(2.5,'#FFD0D4')} stroke-dasharray="7 7"/>`;
  h+=`<g transform="translate(0 -88) rotate(${f(p.tag||0)})"><circle cy="5" r="7" fill="none" ${S(5)}/><path d="M0 39 C-20 26 -23 13 -12 10 C-6 8 -1 11 0 15 C1 11 6 8 12 10 C23 13 20 26 0 39Z" fill="url(#DgoldG)" ${S(5.5)}/><circle cx="-9" cy="17" r="3" fill="#FFF" opacity=".9"/></g>`;
  h+=`<g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(p.bas.rot||0)} 0 70) scale(${(p.bas.sx||1)*.95} ${(p.bas.sy||1)*.95})">${bas(p)}</g>`;
  if(oL.on)h+=pati(pL[0],pL[1],oL);if(oR.on)h+=pati(pR[0],pR[1],oR);return h};
 const bos=()=>({nef:0,bas:{x:0,y:0,rot:0,yaw:0,pit:0},goz:[1,1],bak:[0,0],agiz:'w',ag:0,dil:.7,dils:0,kul:[[0,0],[0,0]],kuy:[-12,-30,-52,-74,-88,-80,-62],L:null,R:null,tag:0,per:0,kas:0,kalk:0,jole:0,kok:0});
 const dalga=(t,t0,w=22,s=6)=>{const u=t-t0;return u<0?0:Math.exp(-s*u)*Math.sin(w*u)};
 /* kuyruk: w(t)= salınım fonksiyonu -1..1; her eklem öncekinden geç kalır */
 const kuyruk=(t,sal,A=1,b=[-12,-30,-52,-74,-88,-80,-62])=>b.map((a,i)=>a+A*(13+i*4.2)*sal(t-i*.024));
 return {ciz,bas,pati,bos,dalga,kuyruk,egri}})();
{const g=$('dog');for(const e of [...g.children])e.style.display='none';const m=el('g',{id:'fst'},g);const _ap=g.appendChild.bind(g);
 const HIZ={excited:15.5,happy:12.5,sleep:2,sad:3,fear:5,surprise:6};/* kuyruk hızı */
 drawDog=function(d){const t=TNOW,p=FST.bos(),k=d.S;g.setAttribute('transform',`translate(${d.px} ${d.py+130*k}) rotate(${d.rot}) scale(${k} ${k*d.sy})`);
  const W={};for(let i=0;i<16;i++){const n=emoAt('D',t-i/60).name,w=HIZ[n]||8;W[w]=(W[w]||0)+1/16}const sal=q=>{let s=0;for(const w in W)s+=W[w]*Math.sin(q*w);return s},hiz=Object.keys(W).reduce((s,w)=>s+W[w]*w,0),nes=clamp((hiz-7)/8),D=FST.dalga;
  const e=emoAt('D',t),uy=d.eyes==='closed';let ac=0;for(let i=-2;i<3;i++)ac+=blinkAt('D',t+i/60,e)?0:.2;
  p.goz=uy||d.eyes==='happy'?[0,0]:[ac,ac];p.mutlu=d.eyes==='happy';p.bak=[d.pup[0]*.72,d.pup[1]*.9];p.buyuk=d.ps<1;p.bas.yaw=clamp(Math.sin(d.yaw)*1.7,-1,1);p.bas.pit=d.pup[1]/6*.7;
  p.agiz={w:'w',open:'pant',pant:'pant',O:'o',sad:'sad',wavy:'sik',growl:'hir',sleep:'w'}[d.mouth]||'pant';
  /* soluma: ağız, dil, göğüs ve baş aynı ritimde */const so=Math.sin(t*(9+5*nes)),sg=Math.sin(t*(9+5*nes)-.9);p.nef=uy?.5+.5*Math.sin(t*2.3):.5+.5*so;p.ag=.45+.3*so*(p.agiz==='pant'?1:0);if(p.agiz==='o')p.ag=.8;p.dil=.62+.2*sg;p.dils=3.4*Math.sin(t*(4.5+2.5*nes)-.6);
  p.bas.y=1.6*so-1;p.bas.rot=1.7*Math.sin(t*1.7)+2.2*nes*sal(t-.05);p.bas.x=1.6*nes*sal(t-.03);
  p.kuy=FST.kuyruk(t,sal,.55+.6*nes);
  /* düşey hız: düşerken kulaklar havalanır, kalkarken yapışır */const y=q=>track('D',q).y+actsAt('D',q,1).dy,ks=clamp((t-SH_[shotIdx(t)].t-.12)/.12),v=ks*(y(t)-y(t-.05))/.05,v2=ks*(y(t-.06)-y(t-.11))/.05/* kesmede yer değiştirme hız sayılmaz */,k1=clamp(-v*.05,-22,75),k2=clamp(-v2*.05,-22,60);
  p.kul=[0,1].map(i=>[2.4*so+k1+(i?-1:1)*3*nes*sal(t-.08),4*sg+k2+4*nes*Math.sin(t*(9+5*nes)-1.5)]);p.tag=5*sal(t-.1)*(.4+nes)-p.bas.rot;p.per=5*Math.sin(t*(9+5*nes)-1.2)*(.3+.5*nes);
  p.kas=e.name==='anger'?1:e.name==='sad'||e.name==='fear'?-.9:0;p.kalk=e.wide;
  if(typeof FISTIK==='function')FISTIK(t,p,d);
  m.innerHTML=`<g transform="scale(${p.sx||1} ${p.sy||1}) translate(${p.x||0} ${p.y||0})">${FST.ciz(p)}${p.ek||''}</g>`;
  $('shD').setAttribute('cx',d.px);$('shD').setAttribute('cy',POSC.D.b[1]+6);$('shD').style.display=POSC.D.air?'none':''}}
