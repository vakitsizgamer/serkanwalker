/* NOEL BABA — "Noel Baba'nın Çırakları" bölümü (1 Ocak 2027). Derlemede `+noel.js` olarak dir.js'den sonra yüklenir.
   Pofi rig'inin duygusunu, bakışını, dudak senkronunu ve ONAYLI kol/el sistemini kullanır; bütün çizim kendisinindir.
   Sahnede: CAST.PN={rig:'pofi',noel:1,amp:'N',x:..,scale:1.12}
   - Şapka ucu, çan, sakal ve göbek yay gibi geriden gelir (NOEL.gec); zaman fonksiyonudur, kesmede sıfırlanır.
   - Sahne NOELX(t,p) tanımlarsa her karede p'yi değiştirir: gul kahkaha 0..1 (göbek sallanır), can çanın parlaklığı 0..1, sap şapka 0|1,
     kar üstündeki kar 0..1, is kurum 0..1, bur burun kırmızılığı 0..1, yas gözyaşı 0..1, adim [sol,sağ] çizme kalkışı, ek çizim. */
const NOE=id=>!!(CAST[id]&&CAST[id].noel);
const NOEL=(()=>{
 const f=n=>(+n).toFixed(1),S=(w,c=INK)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
 const KR='#E4393C',KK='#A81B2C',KA='#F56A5E',TN='#FFD3B1',TG='#F0A583',GL='#D3E0EF';
 const UP=32;/* çizmeler görünsün diye üst gövde bu kadar yukarıda */
 const DEF=`<linearGradient id="nbK" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F25A52"/><stop offset=".45" stop-color="${KR}"/><stop offset="1" stop-color="#BC2231"/></linearGradient>
<radialGradient id="nbT" cx=".42" cy=".42" r=".7"><stop offset="0" stop-color="#FFE0C6"/><stop offset=".65" stop-color="${TN}"/><stop offset="1" stop-color="#F3B08D"/></radialGradient>
<linearGradient id="nbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#FBFDFF"/><stop offset="1" stop-color="#D9E5F2"/></linearGradient>
<linearGradient id="nbA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0A8"/><stop offset=".45" stop-color="#FFC83D"/><stop offset="1" stop-color="#C9811A"/></linearGradient>
<linearGradient id="nbC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B4C63"/><stop offset=".5" stop-color="#3A2F42"/><stop offset="1" stop-color="#221A29"/></linearGradient>
<linearGradient id="nbB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDF3FA"/><stop offset="1" stop-color="#B9CADC"/></linearGradient>
<radialGradient id="nbN" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#FFC0A6"/><stop offset="1" stop-color="#F47C6A"/></radialGradient>`;
 const egri=(P,kapa)=>{const n=P.length,g=i=>kapa?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];let d=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=0;i<(kapa?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=` C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d+(kapa?'Z':'')};
 /* kürk: noktalar saat yönünde; her aralık dışa taşan yuvarlak bir tutam */
 const yay=(a,b,k=.56)=>{const r=Math.hypot(b[0]-a[0],b[1]-a[1])*k;return `A${f(r)} ${f(r)} 0 0 1 ${f(b[0])} ${f(b[1])}`};
 const bulut=(P,k)=>{let d=`M${f(P[0][0])} ${f(P[0][1])}`;for(let i=1;i<=P.length;i++)d+=yay(P[i-1],P[i%P.length],k);return d+'Z'};
 /* kürk şerit: c(u) 0..1 orta çizgi, kalınlık h, n tutam */
 const serit=(c,h,n,k)=>{const U=[],D=[];for(let i=0;i<=n;i++){const u=i/n,p=c(u),q=c(Math.min(1,u+.01)),o=c(Math.max(0,u-.01)),m=Math.hypot(q[0]-o[0],q[1]-o[1])||1,nx=-(q[1]-o[1])/m,ny=(q[0]-o[0])/m;U.push([p[0]-nx*h,p[1]-ny*h]);D.push([p[0]+nx*h,p[1]+ny*h])}return bulut([...U,...D.reverse()],k)};
 const kurk=(d,w=12)=>`<path d="${d}" fill="url(#nbS)" ${S(w)}/>`;
 const gz=(x,a,p,kid,i)=>{const y=356,rx=44*(1+.1*p.wide),ry=54*(1+.1*p.wide),ps=1-.34*p.wide,X=x+p.bak[0],Y=y+2+p.bak[1],id='nbg'+kid+i;
  if(a<.1)return p.mutlu?`<path d="M${x-42} ${y+12} Q${x} ${y-36} ${x+42} ${y+12}" fill="none" ${S(12)}/>`:`<path d="M${x-42} ${y+6} Q${x} ${y+30} ${x+42} ${y+6}" fill="none" ${S(12)}/>`;
  const top=y-ry,ly=top+(1-a)*ry*1.9,e=`cx="${x}" cy="${y}" rx="${f(rx)}" ry="${f(ry)}"`;
  return `<clipPath id="${id}"><ellipse ${e}/></clipPath><ellipse ${e} fill="#FFF"/><g clip-path="url(#${id})"><ellipse cx="${x}" cy="${f(top+4)}" rx="${f(rx)}" ry="13" fill="#C9D8EA" opacity=".7"/><circle cx="${f(X)}" cy="${f(Y)}" r="${f(21.5*ps)}" fill="${INK}"/><circle cx="${f(X+7*ps)}" cy="${f(Y-8*ps)}" r="${f(6.8*ps)}" fill="#FFF"/><circle cx="${f(X-7*ps)}" cy="${f(Y+9*ps)}" r="${f(3.2*ps)}" fill="#FFF"/>${a<.985?`<path d="M${x-70} ${f(top-20)} H${x+70} V${f(ly)} Q${x} ${f(ly+9)} ${x-70} ${f(ly)}Z" fill="#FBC3A0"/><path d="M${x-70} ${f(ly)} Q${x} ${f(ly+9)} ${x+70} ${f(ly)}" fill="none" ${S(10)}/>`:''}</g><ellipse ${e} fill="none" ${S(11)}/>`};
 /* kol: omuz gövdenin arkasında; kırmızı yen + kürk bilezik. El rig'in yuvarlak eli */
 const kol=(A,H,yon,dr=0)=>{const bx=yon*(30+80*dr),by=30-46*dr,C=[(A[0]+H[0])/2+bx,(A[1]+H[1])/2+by],q=u=>[(1-u)*(1-u)*A[0]+2*u*(1-u)*C[0]+u*u*H[0],(1-u)*(1-u)*A[1]+2*u*(1-u)*C[1]+u*u*H[1]];
  const L=Math.hypot(H[0]-A[0],H[1]-A[1])||1,u=Math.max(.35,1-41/L),c=q(u),e=q(Math.min(1,u+.04)),a=Math.atan2(e[1]-c[1],e[0]-c[0])*180/Math.PI,d=`M${f(A[0])} ${f(A[1])} Q${f(C[0])} ${f(C[1])} ${f(H[0])} ${f(H[1])}`;
  return `<path d="${d}" fill="none" ${S(64)}/><path d="${d}" fill="none" ${S(42,KR)}/><path d="${d}" fill="none" ${S(11,KA)} transform="translate(-6 -9)" opacity=".8"/><g transform="translate(${f(c[0])} ${f(c[1])}) rotate(${f(a)})">${kurk(bulut([[-15,-31],[9,-33],[17,-12],[17,12],[9,33],[-15,31],[-19,11],[-19,-11]],.6),11)}<path d="M-5 -19 Q-9 0 -5 19" fill="none" ${S(5,GL)}/></g>`};
 const can=(x,y,a,v)=>{const g=v>.5;return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 -6 V10" ${S(8)}/><circle cy="27" r="21" fill="url(#nbA)" ${S(9)}/><circle cy="27" r="21" fill="#7D8494" opacity="${f((1-v)*.85)}"/><path d="M-19 24 Q0 33 19 24" fill="none" ${S(5,'#8A5410')}/><path d="M0 34 V45" ${S(6)}/><circle cy="35" r="4.6" fill="${INK}"/><ellipse cx="-7" cy="17" rx="6" ry="4" fill="#FFF" opacity="${f(.35+.55*v)}" transform="rotate(-30 -7 17)"/></g>`};
 const cizme=(x,k,yon,th)=>{const t=Math.sin(th)*16;return `<g transform="translate(${f(x)} ${f(-k)}) rotate(${f(-k*.35*yon)} 0 640)"><path d="M-42 600 H38 Q42 628 ${f(52+t*.5)} 640 Q${f(66+t*.6)} 668 ${f(38+t*.3)} 668 H-44 Q${f(-66+t*.6)} 668 ${f(-56+t*.5)} 640 Q-42 626 -42 600Z" fill="url(#nbC)" ${S(12)}/><path d="M${f(-54+t*.5)} 656 H${f(52+t*.5)}" ${S(6,'#15101B')}/><path d="M${f(-38+t)} 637 Q${f(-22+t)} 626 ${f(-4+t)} 630" fill="none" ${S(8,'#8C7B97')}/></g>`};
 const kollar=p=>kol(p.om[0],p.el[0],-1,p.dir)+kol(p.om[1],p.el[1],1,p.dir);/* gövdenin arkasında */
 const ciz=p=>{const th=p.yaw,cs=Math.cos(th),sn=Math.sin(th),on=cs>-.05,kid=p.kid||'',pt=p.pit||0;
  const ft_=on?clamp(th,-1.2,1.2)*.8:th,Y=(x,R)=>400+R*Math.sin(clamp(Math.asin(clamp((x-400)/R,-1,1))+ft_,-PI/2,PI/2));
  const ft=(bx,R,g,dy=0)=>{const a=Math.asin(clamp((bx-400)/R,-1,1))+ft_,d=Math.cos(a);return d<.06?'':`<g transform="translate(${f(400+R*Math.sin(a))} ${f(dy)}) scale(${Math.max(.34,d).toFixed(3)} 1) translate(${-bx} 0)">${g}</g>`};
  let h='';
  /* çizmeler */const cz=p.adim||[0,0];h+=cizme(400-82*Math.max(.55,Math.abs(cs))+sn*22,cz[0],-1,th)+cizme(400+82*Math.max(.55,Math.abs(cs))+sn*22,cz[1],1,th);
  h+=`<g transform="translate(0 ${-UP})">`;
  /* kaban */const gb=p.gob||0,w=232*(1+.016*p.nef+.03*gb),dy=6*gb,
   G=`M400 418 C300 418 ${f(400-w*.975)} 462 ${f(400-w)} ${f(535+dy)} C${f(400-w*1.02)} ${f(598+dy)} ${f(400-w*.86)} 648 400 650 C${f(400+w*.86)} 648 ${f(400+w*1.02)} ${f(598+dy)} ${f(400+w)} ${f(535+dy)} C${f(400+w*.975)} 462 500 418 400 418Z`;
  const bel=u=>{const a=(u-.5)*2.9;return [400+(w-4)*Math.sin(a),573+dy+30*Math.cos(a)]},bx=400+(w-4)*sn;
  const sr=u=>[400+Math.sin(th)*(150+(w-154)*Math.sin(Math.min(1,u*1.25)*PI/2)),462+u*190];
  h+=`<path d="${G}" fill="url(#nbK)"/><clipPath id="nbk${kid}"><path d="${G}"/></clipPath><g clip-path="url(#nbk${kid})"><path d="M${f(400+w*1.1)} 430 V680 H150 V628 C300 660 560 640 ${f(400+w*.84)} 470Z" fill="${KK}" opacity=".55"/><ellipse cx="${f(262)}" cy="${f(508+dy)}" rx="50" ry="21" fill="#FFF" opacity=".34" transform="rotate(-48 262 ${f(508+dy)})"/><path d="M${f(205)} ${f(560)} q16 10 34 11 M${f(595)} ${f(556)} q-15 11 -33 13" fill="none" ${S(6,KK)} opacity=".75"/>`;
  if(on)h+=`<g>${kurk(serit(sr,23*Math.max(.5,cs),5,.55),11)}<path d="${egri([0.3,.5,.7,.9].map(u=>{const q=sr(u);return [q[0]+5,q[1]]}))}" fill="none" ${S(5,GL)}/></g>`;
  /* kemer */const kb=egri(Array.from({length:13},(_,i)=>bel(i/12)));h+=`<path d="${kb}" fill="none" ${S(46)}/><path d="${kb}" fill="none" ${S(27,'#4A3B52')}/><path d="${kb}" fill="none" ${S(4.5,'#87779A')} transform="translate(0 -8)"/>`;
  h+='</g>';
  if(on){const k=Math.max(.45,cs),yy=572+dy+30*cs;h+=`<g transform="translate(${f(bx)} ${f(yy)}) scale(${f(k)} 1)"><rect x="-37" y="-27" width="74" height="54" rx="13" fill="url(#nbA)" ${S(10)}/><rect x="-18" y="-12" width="36" height="24" rx="6" fill="#4A3B52" ${S(7)}/><path d="M-2 0 H25" ${S(8,'#FFE07A')}/><path d="M-27 -12 V-4 Q-27 -19 -14 -19" fill="none" ${S(5,'#FFF8D8')}/></g>`}
  h+=`<path d="${G}" fill="none" ${S(14)}/>`;
  /* etek kürkü */const et=u=>{const a=(u-.5)*2.55;return [400+(w-16)*Math.sin(a),614+dy*.5+36*Math.cos(a)]};h+=kurk(serit(et,16,11,.57),11)+`<path d="${egri([.08,.3,.5,.7,.92].map(u=>{const q=et(u);return [q[0],q[1]+6]}))}" fill="none" ${S(5,GL)}/>`;
  /* yaka */const yk=u=>{const a=(u-.5)*2.9;return [400+172*Math.sin(a)+sn*8,438+38*Math.cos(a)]};const YK=kurk(serit(yk,21,8,.56),11);if(on)h+=YK;
  /* baş */const B='M400 214 C500 214 578 262 578 346 C578 452 506 506 400 506 C294 506 222 452 222 346 C222 262 300 214 400 214Z';
  const sac=s=>bulut([[400+s*150,262],[400+s*186,286],[400+s*194,326],[400+s*190,366],[400+s*172,392],[400+s*146,352]].slice().sort(()=>0),.58);
  const SL=[[276,352],[238,346],[218,318],[220,288],[250,264],[282,300]],SR=SL.map(q=>[800-q[0],q[1]]).reverse();h+=kurk(bulut(SL,.58),11)+kurk(bulut(SR,.58),11);
  h+=`<path d="${B}" fill="url(#nbT)" ${S(13)}/>`;
  if(!on){h+=`<clipPath id="nbb${kid}"><path d="${B}"/></clipPath>`+kurk(bulut([[212,300],[262,262],[330,250],[400,248],[470,250],[538,262],[588,300],[590,350],[580,394],[556,430],[512,450],[456,462],[400,466],[344,462],[288,450],[244,430],[220,394],[210,350]],.56),12)+`<path d="M300 324 Q292 376 316 424 M360 316 Q354 376 370 438 M440 316 Q446 376 430 438 M500 324 Q508 376 484 424" fill="none" ${S(6,GL)}/>`+YK}
  else{
   h+=`<clipPath id="nbb${kid}"><path d="${B}"/></clipPath><g clip-path="url(#nbb${kid})"><path d="M222 262 Q400 196 578 262 V300 Q400 236 222 300Z" fill="${TG}" opacity=".55"/>`;
   h+=ft(292,196,`<ellipse cx="292" cy="424" rx="29" ry="22" fill="#FF8A86" opacity=".72"/>`,pt*4)+ft(508,196,`<ellipse cx="508" cy="424" rx="29" ry="22" fill="#FF8A86" opacity=".72"/>`,pt*4);
   if(p.is>.02)h+=ft(300,196,`<path d="M262 318 q30 -20 46 4 q-20 20 -46 -4z M282 402 q22 -14 40 2 q-16 20 -40 -2z" fill="#3B3340" opacity="${f(.55*p.is)}"/>`);
   h+=ft(338,200,gz(338,p.goz[0],p,kid,'L'),pt*3)+ft(462,200,gz(462,p.goz[1],p,kid,'R'),pt*3);
   const kz=p.kiv||0;if(kz>.05)h+=`<g opacity="${f(kz)}">`+ft(282,196,`<path d="M284 366 q-14 2 -23 11 M285 381 q-11 5 -17 14" fill="none" ${S(6,'#D98C6B')}/>`)+ft(518,196,`<path d="M516 366 q14 2 23 11 M515 381 q11 5 17 14" fill="none" ${S(6,'#D98C6B')}/>`)+'</g>';
   if(p.yas>.02)h+=ft(308,198,`<path d="M312 408 q17 27 0 41 q-20 -12 0 -41z" fill="#9EDCFF" ${S(6)} transform="translate(0 ${f(p.yas*26)})"/>`);
   h+='</g>';
   /* sakal: her nokta başın küresiyle döner, aşağısı geriden gelir */const sk=p.sakal||[0,0],ag=p.ac||0,bp=(x,y,dis)=>{const u=clamp((y-350)/210),q=u*u,X=dis?x+Math.sin(ft_)*lerp(16,64,u*(1-Math.abs(x-400)/260)):clamp(Y(x,202),226,574);return [X+sk[0]*q,y+pt*5*u+sk[1]*q+ag*u]};
   const IC=[[258,300],[268,380],[300,430],[346,452],[400,448],[454,452],[500,430],[532,380],[542,300]].map(q=>bp(...q));
   const DS=[[586,314],[602,354],[603,402],[590,449],[562,492],[520,527],[466,549],[400,574],[334,549],[280,527],[238,492],[210,449],[197,402],[198,354],[214,314]].map(q=>bp(q[0],q[1]-(q[1]>480?6:0),1));
   let d=egri(IC)+yay(IC[8],DS[0],.6);for(let i=1;i<DS.length;i++)d+=yay(DS[i-1],DS[i],i===7||i===8?.6:.57);d+=yay(DS[DS.length-1],IC[0],.6)+'Z';
   h+=`<path d="${d}" fill="url(#nbS)" ${S(13)}/>`;
   const tl=(P,w=6)=>`<path d="${egri(P.map(q=>bp(q[0],q[1],1)))}" fill="none" ${S(w,GL)}/>`;if(ft_>-.16)h+=tl([[232,392],[246,440],[282,484]]);if(ft_<.16)h+=tl([[568,392],[554,440],[518,484]]);h+=''+tl([[300,478],[322,512],[356,532]])+tl([[500,478],[478,512],[444,532]])+tl([[378,530],[396,550],[418,546]],5);
   /* ağız + bıyık */const mx=400,R2=200,A=p.agiz;let m='';
   if(A.ry>5)m=`<ellipse cx="${mx}" cy="${f(484+A.ry*.28)}" rx="${f(A.rx*.95)}" ry="${f(A.ry*.95)}" fill="#6B1A2A" ${S(10)}/><clipPath id="nbm${kid}"><ellipse cx="${mx}" cy="${f(484+A.ry*.28)}" rx="${f(A.rx*.95-4)}" ry="${f(Math.max(1,A.ry*.95-4))}"/></clipPath>${A.ry>13?`<ellipse clip-path="url(#nbm${kid})" cx="${mx+2}" cy="${f(484+A.ry*.98)}" rx="${f(A.rx*.6)}" ry="${f(A.ry*.5)}" fill="#FF6F91"/>`:''}`;
   else m=A.tip==='sad'?`<path d="M362 514 Q400 482 438 514" fill="none" ${S(11)}/>`:A.tip==='worry'?`<path d="M366 504 q11 -12 22 -2 t22 0 t22 -2" fill="none" ${S(10)}/>`:A.tip==='flat'?`<path d="M366 500 Q400 506 434 498" fill="none" ${S(11)}/>`:A.tip==='purse'?`<path d="M383 500 Q400 506 417 499" fill="none" ${S(11)}/>`:`<path d="M${f(356-7*(A.g||0))} ${f(489-3*(A.g||0))} Q400 ${f(524+16*(A.g||0))} ${f(444+7*(A.g||0))} ${f(489-3*(A.g||0))}" fill="none" ${S(11)}/>`;
   h+=ft(400,R2-6,m,pt*6+ag*.2);
   const b=p.biy||0,BY=s=>{const q=(x,y)=>`${f(400+s*x)} ${f(y)}`;return `<g transform="rotate(${f(-s*b)} 400 446)"><path d="M${q(-4,428)} C${q(28,412)} ${q(72,414)} ${q(98,434)} C${q(118,448)} ${q(138,442)} ${q(146,416)} C${q(166,440)} ${q(156,476)} ${q(124,484)} C${q(104,488)} ${q(90,482)} ${q(80,474)} C${q(70,484)} ${q(50,484)} ${q(38,474)} C${q(24,470)} ${q(8,464)} ${q(-4,454)}Z" fill="url(#nbS)" ${S(12)}/><path d="M${q(22,436)} C${q(54,430)} ${q(80,448)} ${q(102,460)} M${q(30,454)} Q${q(48,456)} ${q(60,466)}" fill="none" ${S(5.5,GL)}/></g>`};
   h+=ft(400,R2+2,BY(-1)+BY(1)+`<path d="M386 434 Q400 428 414 434 V456 Q400 464 386 456Z" fill="#FFF"/><path d="M400 444 V455" ${S(6,GL)}/>`,pt*7-(A.ry>5?Math.min(7,A.ry*.16):0));
   h+=ft(400,R2+14,`<ellipse cx="400" cy="420" rx="31" ry="26" fill="url(#nbN)" ${S(11)}/>${p.bur>.02?`<ellipse cx="400" cy="420" rx="26" ry="21" fill="#FF3B3B" opacity="${f(p.bur*.75)}"/>`:''}<ellipse cx="389" cy="410" rx="9" ry="6" fill="#FFF" opacity=".8" transform="rotate(-24 389 410)"/>`,pt*8);
  }
  /* şapka: külah eklemli, ucu geriden gelir */if(p.sap!==0){const sx=sn*20,yon=p.syon||1,a0=p.kulah||[0,0];let x=400+sx,y=262-pt*3,P=[[x,y]];const AC=[-80,-59,-26,8,42,70],LN=[62,66,72,70,58,42];AC.forEach((a,i)=>{const u=(i+1)/6,an=(a+a0[0]*u*u*1.25+a0[1]*u)*PI/180;x+=Math.cos(an)*LN[i]*yon;y+=Math.sin(an)*LN[i];P.push([x,y])});
   const W=[168,139,104,73,49,31,18],l=[],r=[];P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(6,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/m*W[i]*yon,ny=(b[0]-a[0])/m*W[i]*yon;if(i===0){l.push([q[0]-W[0],q[1]+14]);r.push([q[0]+W[0],q[1]+14]);return}l.push([q[0]-nx,q[1]-ny]);r.push([q[0]+nx,q[1]+ny])});
   if(yon<0){const z=l.map(q=>q);l.length=0;l.push(...r);r.length=0;r.push(...z);}
   /* iç büklümde kenar kendini kesmesin */const IN=(yon>0?r:l);for(let i=2;i<5;i++){IN[i][1]+=0}
   const KD=egri([...l,...r.slice().reverse()],1);
   h+=`<path d="${KD}" fill="url(#nbK)" ${S(13)}/><clipPath id="nbs${kid}"><path d="${KD}"/></clipPath><g clip-path="url(#nbs${kid})"><path d="${egri(P.map((q,i)=>[q[0]+yon*W[i]*.42,q[1]+W[i]*.5+6]))}" fill="none" ${S(62,KK)} opacity=".5"/><path d="${egri(P.slice(0,4).map((q,i)=>[q[0]-yon*W[i]*.62+6,q[1]-W[i]*.1]))}" fill="none" ${S(15,KA)} opacity=".85"/></g><path d="M${f(P[3][0]+yon*2)} ${f(P[3][1]+W[3]*.15)} q${yon*-4} 22 ${yon*-26} 34 M${f(P[4][0]-yon*6)} ${f(P[4][1]-W[4]*.2)} q${yon*2} 18 ${yon*-10} 32" fill="none" ${S(7,'#8C1626')}/><path d="${KD}" fill="none" ${S(13)}/>`;
   const br=u=>{const a=(u-.5)*3.0;return [400+sx+181*Math.sin(a),312-64*Math.cos(a)-pt*3]};
   h+=kurk(serit(br,24,9,.57),12)+`<path d="${egri([.1,.28,.5,.72,.9].map(u=>{const q=br(u);return [q[0],q[1]+10]}))}" fill="none" ${S(5.5,GL)}/>`;
   const E=P[6],ua=Math.atan2(E[1]-P[5][1],E[0]-P[5][0]);h+=can(E[0]+Math.cos(ua)*16,E[1]+Math.sin(ua)*16+20,p.cana||0,p.can??1);
   h+=`<g transform="translate(${f(E[0]+Math.cos(ua)*14)} ${f(E[1]+Math.sin(ua)*14)}) rotate(${f(ua*30)})">${kurk(bulut([0,1,2,3,4,5,6].map(i=>{const a=i/7*2*PI-PI/2;return [Math.cos(a)*25,Math.sin(a)*25]}),.66),11)}<path d="M-9 8 Q0 16 11 7" fill="none" ${S(5,GL)}/></g>`;
   if(p.kar>.02){const K0=[P[3][0]-46,P[3][1]-46],kk=.3+.7*p.kar;h+=`<g opacity="${f(Math.min(1,p.kar*5))}" transform="translate(${f(K0[0]*(1-kk))} ${f(K0[1]*(1-kk))}) scale(${f(kk*1000)/1000})"><path d="${egri([[P[1][0]-120,P[1][1]+4],[P[2][0]-100,P[2][1]-14],[P[3][0]-52,P[3][1]-58],[P[4][0]-6,P[4][1]-52],[P[4][0]-8,P[4][1]-30],[P[3][0]-40,P[3][1]-34],[P[2][0]-84,P[2][1]+12]],1)}" fill="#FFF" ${S(8)}/></g>`}}
  /* kaşlar şapkanın üstünde */if(on){const ks=(x,s,r)=>`<g transform="translate(0 ${f(p.kas[s<0?0:1])}) rotate(${f(r)} ${x} 286)"><path d="${bulut([[x-46,294],[x-32,276],[x-6,268],[x+22,270],[x+44,286],[x+40,300],[x+12,296],[x-16,298]].map(q=>s<0?q:[2*x-q[0],q[1]]).sort((a,b)=>0).reduce((A,q)=>s<0?[...A,q]:[q,...A],[]),.58)}" fill="url(#nbB)" ${S(10)}/><path d="M${x-22} 285 Q${x} 279 ${x+22} 284" fill="none" ${S(5,'#9DB2C9')}/></g>`;
   h+=ft(334,200,ks(334,-1,p.egim),pt*3)+ft(466,200,ks(466,1,-p.egim),pt*3)}
  if(p.ter)h+=`<path d="M172 214 q32 46 0 64 q-32 -18 0 -64z" fill="#8FDBFF" ${S(8)}/>`;
  return h+'</g>'+(p.ek||'')};
 /* ---------- yay gibi geriden gelme: ikinci derece süzgeç, kesmeden önceye bakmaz ---------- */
 const ONB={};const du=(id,q)=>{const k=id+Math.round(q*6000);let v=ONB[k];if(v)return v;if(Object.keys(ONB).length>900)for(const z in ONB)delete ONB[z];const C0=CUR;CUR=id;const o=POS(q),c=PS(q,o),F=o[id],s=F.s;CUR=C0;return ONB[k]={x:F.wx+(c.px-F.x)/s,y:F.wy+(F.y-c.py)/s,r:c.rot,w:c.yaw}};
 const gec=(id,t,al,w,s)=>{const sh=SH_[shotIdx(t)],t0=sh&&sh.tr==='cut'?sh.t+1e-3:0,H=1/60,C=(w*w+s*s)/w;let y=0,n=0;for(let i=0;i<54;i++){const u=(i+.5)*H,k=C*Math.exp(-s*u)*Math.sin(w*u)*H;y+=al(du(id,Math.max(t0,t-i*H)))*k;n+=k}return y/n-al(du(id,t))};
 return {ciz,kollar,DEF,gec,bulut,serit,egri,kurk,can}})();
/* el koruması ve duruş pozları: göbek Pofi'ninkinden geniş */
{const g0=HG.pushOut;HG.pushOut=(kind,l)=>{if(kind!=='P'||!NOE(CUR))return g0(kind,l);let p=l;for(const [cx,cy,rx,ry] of [[400,345,232,222],[400,545,272,150]]){const dx=(p[0]-cx)/rx,dy=(p[1]-cy)/ry,d=Math.hypot(dx,dy);if(d<1&&d>0)p=[cx+dx/d*rx,cy+dy/d*ry]}return p};
 {const g1=HG.guard;HG.guard=(c,kind,hands,obs)=>{const g=g1(c,kind,hands,obs);if(kind!=='P'||!NOE(CUR))return g;let d=0;for(let k=0;k<12;k++)if(handOf(CUR,TNOW-k/60).m==='hips')d+=1/12;return d<=0?g:hands.map((h,i)=>[lerp(g[i][0],h[0],d),lerp(g[i][1],h[1],d)])}}/* eller belde: gövdeye değer */
 const DUR={rest:[[126,574],[674,574]],hips:[[158,546],[642,546]],grip:[[136,640],[664,640]],hide:[[200,622],[600,622]]};
 const l0=handsLocal;handsLocal=(c,kind,t,o)=>{const r=l0(c,kind,t,o);if(kind!=='P'||!NOE(CUR))return r;const m=c.H&&c.H.m;if(DUR[m])return DUR[m].map(q=>q.slice());if(m==='tut')return r;const d=DUR.rest;return r.map((q,i)=>Math.abs(q[0]-(i?620:180))<.01&&Math.abs(q[1]-545)<.01?d[i].slice():[400+(q[0]-400)*(q[1]<400?1.24:1.1),q[1]])}}
let NOELC={};
{const d0=drawPofi;drawPofi=function(t,p,o){d0(t,p,o);if(!NOE(CUR))return;const id=CUR,e=emoAt(id,t),z=o[id].s*(CAST[id].scale||1),H=['PhandL','PhandR'].map(i=>[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')]),L_=H.map(q=>toL(p,q)),th=p.yaw;
 const q={kid:id,yaw:th,pit:clamp((p.look[1]-1)/14,-1,1),nef:Math.sin(t*2.4),bak:[p.look[0]*.95,p.look[1]*.95],wide:p.wide||0,el:L_,kas:[p.brow-(p.asym||0),p.brow],egim:p.tilt*1.75,ter:!!p.sweat,sap:1,can:1,is:0,kar:0,bur:0,yas:0,gul:0};
 {const hp=u=>handOf(id,u).m==='hips'?1:0;let d=0;for(let k=0;k<12;k++)d+=hp(t-k/60)/12;q.dir=d}
 q.om=[-1,1].map(s=>[400+176*Math.sin(s*1.25+th),478]);
 /* göz kapağı: kırpma 3 karede iner kalkar */let ac=0;for(let i=-2;i<3;i++)ac+=blinkAt(id,t+i/60,e)?0:.2;const ez=tkv(id,'eyes',t,'open').v,tk=talking(id,t);q.mutlu=ez==='happy'&&!tk;const a=ez==='closed'||q.mutlu?0:Math.min(ac,1-.95*p.lid);q.goz=[a,a];
 /* ağız */const op=$('PmOpen').style.display!=='none',E_=$('PmoE');q.agiz=op?{rx:+E_.getAttribute('rx'),ry:+E_.getAttribute('ry')}:{rx:30,ry:0,tip:['sad','worry','flat','purse'].includes(p.closed)?p.closed:'smile',g:p.closed==='grin'?1:0};q.ac=op?q.agiz.ry*.42:0;
 const mut=['happy','excited','relief','proud','mischief'].includes(e.name)?1:0;let m1=0;for(let k=0;k<12;k++){const n=emoAt(id,t-k/60).name;m1+=(['happy','excited','relief','proud','mischief'].includes(n)?1:['sad','disappointed','nervous','fear'].includes(n)?-1:0)/12}q.kiv=Math.max(0,m1);q.biy=4.5*m1+(op?q.agiz.ry*.11:0);
 /* yürüyüş adımı */const mv=track(id,t).mvx;q.adim=[0,0];if(mv.u<1&&mv.mv==='walk'&&mv.dir){const ph=t*11,g=sn_(mv.u*PI);q.adim=[Math.max(0,Math.sin(ph))*26*g,Math.max(0,-Math.sin(ph))*26*g]}
 if(typeof NOELX==='function')NOELX(t,q);
 /* geciken parçalar */const X=u=>u.x,YY=u=>u.y,R=u=>u.r,V=u=>u.w*60,G=NOEL.gec,gl=q.gul*Math.sin(t*2*PI*5.2);
 q.kulah=[clamp(G(id,t,X,11,5)*.55+G(id,t,V,9,4)*.9-p.rot*.55+2.2*Math.sin(t*1.9),-46,46),clamp(-G(id,t,YY,13,5)*.34-p.rot*.25+1.1*Math.sin(t*1.9+.8)+gl*4,-34,30)];
 q.cana=clamp(-(G(id,t,X,15,3.5)*.8+G(id,t,V,13,3)*1.1)-p.rot-q.kulah[0]*.2+5*Math.sin(t*2.7)+gl*9,-62,62);
 q.sakal=[clamp(G(id,t,X,12,6.5)*.34+G(id,t,V,12,6)*.45-p.rot*1.1,-30,30),clamp(-G(id,t,YY,14,6)*.16,-16,20)+gl*4];
 q.gob=clamp(-G(id,t,YY,18,7)*.02,-.8,.8)+gl*.9;
 NOELC[id]={q,p,H,r:26*p.S/.9,arka:['PhandL','PhandR'].map(i=>$(i).parentNode.id==='PhB')}}}
{const r0=render;render=function(T){r0(T);for(const id in NOELC){const g=$('slot_'+id),c=NOELC[id];if(!g||g.style.display==='none')continue;if(!$('nbK'))$('stage').querySelector('defs').insertAdjacentHTML('beforeend',NOEL.DEF);
  const k=c.p.S/.66/(POSC[id]?1:1),r=32*c.p.S,sh=g.querySelector('ellipse.shd'),el_=i=>`<circle cx="${c.H[i][0]}" cy="${c.H[i][1]}" r="${r}" fill="#FFD3B1" stroke="${INK}" stroke-width="${Math.min(9,r*.34)}"/>`;
  let h=sh?sh.outerHTML:'';[0,1].forEach(i=>{if(c.arka[i])h+=el_(i)});const T_=tf(c.p),KL=`<g transform="${T_}">${NOEL.kollar(c.q)}</g>`;h=(sh?sh.outerHTML:'')+KL+h.slice(sh?sh.outerHTML.length:0);h+=`<g transform="${T_}">${NOEL.ciz(c.q)}</g>`;[0,1].forEach(i=>{if(!c.arka[i])h+=el_(i)});g.innerHTML=h}}}
/* altyazıda ad etiketi */
{const c0=drawCap;drawCap=function(t){c0(t);for(const l of L)if(l.who==='N')for(const c of l.caps)if(t>=c[0]&&t<c[1]){const nm='NOEL BABA',nw=nm.length*19+34,x=+$('capPill').getAttribute('x');$('capName').textContent=nm;$('capPill').setAttribute('fill','#FF9A94');$('capPill').setAttribute('width',nw);$('capName').setAttribute('x',x+nw/2)}}}
