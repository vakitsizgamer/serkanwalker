/* NOEL BABA'NIN ÇIRAKLARI — sahne: kızak, eşyalar, çekimler, efektler (oyunculuk cirak.js'de) */
const PI_=Math.PI;
/* ---------- kızak ---------- */
const KZG=(t,h)=>{const k=KZT(t);return k?`<g transform="translate(${k.x} ${Yw(k.a+KPV)}) rotate(${k.r}) translate(0 ${KPV})">${h}</g>`:''};
const MH=t=>MHR.map(a=>easeIO(RP(t,a,a+.5)));
const MIS=t=>Math.max(0,...MHR.map(a=>IC(t,[a-.1,a+2.2])?Q(RP(t,a-.1,a+2.2)*DI):0),...FSL.map(a=>IC(t,[a,a+1.6])?.55*Q(RP(t,a,a+1.6)*DI):0),IC(t,[KTA[0],KGA+1])?.8*Q(RP(t,KTA[0],KGA+1)*DI):0);
const KUTC=t=>IC(t,[t10m,t10n])?CZR.kutu({ac:1,sade:1}):CZR.kutu({m:MH(t),ac:t<t11?easeIO(RP(t,KTA[0],KTA[1])):0,isik:MIS(t)});
const SCD=GID+1.0;
const KZKUT=t=>t<CRP+.1||KUTK(t)||IC(t,[t11c,t12]);
const KZCUV=t=>t<CRP+.2||IC(t,[t2,t3],[t4,t5],[t5e,t6k],[t9,t10],[t11c,SCD]);
const TURA=t=>IC(t,[LNC-.1,t2c+1.2])?.8*Q(RP(t,LNC-.1,t2c+1.2)*DI):IC(t,[TRB,DUZ1])?1-.3*RP(t,DUZ,DUZ1):IC(t,[aR(132,.9),t11u])?.9:0;
const BUZT=t=>IC(t,[t9,t10])?RP(t,wA(95,2),wA(95,2)+.6):0;
const KZAR=t=>KZG(t,CZR.kizakArka(t,{ates:TURA(t),buz:BUZT(t)})+(KZCUV(t)?`<g transform="translate(-712 -686)">${CZR.cuval({ac:IC(t,[DKL-.3,t6k])?2*easeIO(RP(t,DKL-.3,DKL)):0/* "çuvalın ağzı açıldı" */})}</g>`:'')+(KZKUT(t)?`<g transform="translate(-622 -92)">${KUTC(t)}</g>`:''));
const KZON=t=>{const b=blkAt(t+1e-6),d=b.rid&&b.rid.D&&!(t>=t9&&t>YAK+.35&&t<t9k);return KZG(t,CZR.kizakOn(t,{v:CANV(t),sal:1,dugme:t>=t2&&t<t9?1:0,bas:t>=DGM&&t<t7?1:0})+(d?CZR.kosum([690,-330],[1090,-96]):''))};
const KZRID=t=>!!blkAt(t+1e-6).rid;
/* ---------- set kancaları ---------- */
const SIMYER=t=>SHN(t).fix.gs===3036?'-1290 -170':'0 0';/* üst kat planında şimşek çuvalın yanındaki açık göğe düşer */
const SIMSEK=t=>{let v=0;for(const a of [sA(94)+.9,sA(95)+2.6,sA(98)-.4,sA(100)+.5,t9k+.5])if(t>=a&&t<a+.6)v=Math.max(v,Math.exp(-(t-a)*7));return v*.8};
const ISKY=t=>t<t3o?easeIO(RP(t,ISK,ISK+.3)):0,FNV=t=>t>=FNY?easeIO(RP(t,FNY,FNY+.3)):0,YELK=t=>YLKA(t);
const EL7=(t,w,g=7)=>[w*128,-196-26*Q(t*g)];
const PENIC=t=>{if(t<t4){/* Elif hediyeyi açar: teleskop */const a=wA(40,1)-.1,k=easeIO(RP(t,a,a+.5)),g=back(RP(t,a+.3,a+.75)),ba=t>wA(40,5)-.1;
  return gW(700,420,1.05,0,CZR.hd('el'),1-RP(t,a,a+.35))+(t>a?gW(700,420,Math.max(.02,g)*1.15,0,`<g transform="translate(0 -112)">${CZR.teleskop()}</g>`):'')+gW(430,420,1.05,0,CZR.kisi('elif',{kid:'p',agiz:t<a?'gul':'acik',bak:t<wA(40,3)?[13,4]:[11,-9],iri:t>a,eL:t>a+.3?[-128,-190-14*Q(t*9)]:undefined,eR:[134,-130-40*k],sac:4*Q(t*3)}))+(t>a?`<g>${kiv(t,a+.3,700,600,14,['#FFE27A','#FFFFFF','#FF9EC4'],420,.7)}</g>`:'')}
 /* 11: teleskopla kızağı görür */const u=t-t11;return gW(640,420,1.15,0,`<g transform="translate(0 -112)">${CZR.teleskop()}</g>`)+gW(395,420,1.05,0,CZR.kisi('elif',{kid:'p',agiz:'acik',bak:[12,-10],iri:1,eR:[146,-150],eL:[-132,-232-22*Q(t*9)],sac:6*Q(t*5)}))};
const FIRIC=t=>{const d=t>=TRL[1],o=RP(t,TRL[0],TRL[0]+.45),z=d?Math.abs(Q((t-TRL[1])*6.2)):0,sal=d?Q((t-TRL[1])*6.2):0;
 return gW(770,250,1,0,CZR.hd('nu'),1-o)+(o>0&&!d?gW(770,250+34*Math.abs(Q(t*4)),back(o),0,`<g transform="translate(0 -24)">${[-34,34].map(x=>`<g transform="translate(${x} 0)"><ellipse rx="33" ry="18" fill="#FF8FB8" ${STR(8)}/><circle cx="-2" cy="-16" r="13" fill="#FFF" ${STR(6)}/></g>`).join('')}</g>`):'')
 +gW(500+sal*70,250+z*34,1.18,sal*7,CZR.kisi('nuri',{kid:'f',terlik:d?1:0,goz:d?1:t<TRL[0]?.34:1,agiz:d?'acik':t<TRL[0]?'duz':t<TRL[0]+1?'o':'gul',bak:d?[6*sal,0]:[12,4],eL:d?[-140,-190-40*Q((t-TRL[1])*6.2)]:undefined,eR:d?[140,-190+40*Q((t-TRL[1])*6.2)]:t>TRL[0]-.3?[132,-150]:undefined,ayak:d?[14*Math.max(0,sal),14*Math.max(0,-sal)]:undefined,kas:t<TRL[0]?-.4:0}))+kiv(t,TRL[0]+.05,770,360,14,['#FFE27A','#FFFFFF','#FF8FB8'],420,.7)};
const YUSP=t=>{/* fener penceresinde Yusuf Dede */if(t<t9l)return '';const el=t>wA(106,1)-.4&&t<t10m;const PE='M-86 0 V-150 A86 92 0 0 1 86 -150 V0Z';return `<g transform="translate(0 -610)"><path d="${PE}" ${STR(52)}/><path d="${PE}" fill="#FFE9A8" ${STR(30,'#FFF3DF')}/><path d="${PE}" fill="#FFDF8C" ${STR(9)}/><clipPath id="ypen"><path d="${PE}"/></clipPath><g clip-path="url(#ypen)"><g transform="translate(0 26) scale(.56)">${CZR.kisi('yusuf',{kid:'y',golge:0,agiz:el?'acik':'gul',bak:[-9,8],eL:el?[-112+12*Q(t*9),-236-14*Math.abs(Q(t*9))]:[-118,-104],eR:[112,-112],elOn:1})}<g transform="translate(112 -70) scale(.7)">${CZR.fenerL(1)}</g></g></g><path d="M-112 4 H112" ${STR(44)}/><path d="M-110 3 H110" ${STR(26,'#FFF3DF')}/></g>`};
/* ---------- yerdeki / uçan eşya ---------- */
const CUVY=t=>{/* bahçede çuval */if(!IC(t,[CRP+.2,t2]))return '';const b=KNOK(CRP+.2,-712,686),u=RP(t,CRP+.2,CRP+1.15),p=ZPB(t,CRP+.2,.95,b[0],b[1],CUV1,0,430),s=t>CRP+1.15?Math.exp(-(t-CRP-1.15)*5)*Q((t-CRP-1.15)*18):0;return `<g transform="translate(${p[0]} ${Yw(p[1])}) rotate(${360*easeIO(u)} ) scale(${1+.12*s} ${1-.16*s})">${CZR.cuval({})}</g>`};
const KAR1=t=>/* kardan adam: kızak burnu çarpınca dağılır */t<CRP+.27?gW(330,0,1,0,CZR.kardan({a:3*Q(t*3)})):N_(3,i=>{const a=CRP+.27,d=.85+.12*i,x1=[120,470,-60][i],p=ZPB(t,a,d,330,[96,262,392][i],x1,0,[120,260,420][i]),k=RP(t,a,a+d),s=1-.45*k;return k<1?`<circle cx="${p[0]}" cy="${Yw(p[1]+40)}" r="${[96,76,60][i]*s}" fill="url(#crKr)" ${STR(10)}/>`:`<path transform="translate(${x1} ${Yw(-2)}) scale(${.9-.14*i})" d="M-92 8 Q-84 -40 -36 -46 Q0 -76 44 -46 Q88 -40 94 8 Q0 24 -92 8Z" fill="url(#crKr)" ${STR(9,'#7F9BDC')}/>`});
const YIG=t=>{/* Noel Baba'nın altından çıktığı kar yığını */if(t<CRP+.35||t>=t2)return '';const k=back(RP(t,CRP+.35,CRP+.95)),kp=IC(t,[eA(1)-.6,CKT])?Math.max(0,Q((t-eA(1))*17))*(.35+.65*RP(t,eA(1),CKT)):0,y=easeIO(RP(t,CKT,CKT+.22));return gW(655,-4,1,2.4*kp*Q(t*40),`<g transform="scale(${Math.max(.02,k)*(1+.03*kp+.1*y)} ${Math.max(.02,k)*(1+.1*kp)*lerp(1,.27,y)})">${ST.yigin()}</g>`)};
const KRBN=t=>{/* kurabiye: Dino'nun eli → baca */if(!IC(t,[t3,t3o])||t>KRB+.62)return '';const p=track('N',t),h=[p.x-118,p.y+84];if(t<KRB)return !vis_('N',t)?'':gW(h[0],h[1],.95,0,CZR.kurabiye());const q=ZPB(t,KRB,.6,h[0],h[1],560,400,330);return gW(q[0],q[1],.95,-RP(t,KRB,KRB+.6)*420,CZR.kurabiye())};
/* ---------- KARABAŞ ---------- */
const KBBP=(t)=>{const d=(a,b)=>easeIO(RP(t,a,b));if(t<KBU){const n=Q(t*2.2);return {goz:0,ac:0,kas:-.2,kuy:0,bas:[0,8*n,0,1],uyku:1}}
 if(t<t5c){const k=d(KBU,KBU+.15);return {goz:k,ac:0,kas:.9*k,kuy:0,bas:[0,-26*back(RP(t,KBU,KBU+.3)),0,1],kul:1*k,bak:[-8,4],uyku:1}}
 if(t<t5g){const hv=t<t5d?Math.max(0,...[t5c+.28,t5c+.95,sA(52)+1.5,sA(52)+2.6].map(a=>t>=a&&t<a+.34?Q((t-a)/.34*DI):0)):0,mut=d(TPV+.2,TPV+1.1),ag=sA(57),uz=IC(t,[ag,eA(57)+.95])?d(ag,ag+.5)*(1-d(eA(57)+.2,eA(57)+.95)):0;
  return {goz:1,ac:Math.max(hv*.95,t<t5d?.2:0,mut*.34*(1-uz)*(.85+.15*Q(t*9))),kas:lerp(1,uz?-.9*uz:-.35,mut),kuy:mut*(1-.75*uz)*24*Q(t*11),bas:[lerp(-16,0,mut),-18*hv+4*Q(t*2.4)+14*uz,lerp(0,5*Q(t*2.2),mut),1],kul:lerp(.5,.1+.25*Math.abs(Q(t*3)),mut)*(1-uz),dil:mut*(1-uz),bak:t<TPV?[-12,10]:uz?[-9,13]:t<sA(55)?[-9,12]:[-13,3],agla:uz>.4?(t*.7)%1:0}}
 return {goz:1,ac:.38+.06*Q(t*9),kas:-.4,kuy:26*Q(t*11),bas:[0,5*Q(t*3),5*Q(t*2.1),1],kul:.15+.25*Math.abs(Q(t*3.1)),dil:1,bak:[-12,4],kurd:1,pati:0}};
const KBCZ=t=>{const p=KBBP(t),h=CZR.karabas({...p,kid:'a'});if(t<t5c){return `<clipPath id="klbK"><path d="M${1930-226} ${Yw(70-14)} V${Yw(70+250)} A226 196 0 0 1 ${1930+226} ${Yw(70+250)} V${Yw(70-14)}Z"/></clipPath><g clip-path="url(#klbK)">${gW(1930,-330,.86,0,h)}</g>`}
 return gW(t<t5g?KBX:330,0,1,0,h)};
/* ---------- çuvaldan dökülen hediyeler ---------- */
const DKLM=t=>{if(!IC(t,[t5e,t6k])||t<DKL)return '';return [['nu',0,-160],['yu',.34,90]].map(([c,g,dx])=>{const u=t-DKL-g,b=KNOK(DKL+g,-712,968);if(u<0||u>2.4)return '';return gW(b[0]+dx*u,b[1]-20-90*u-760*u*u,.2+.8*easeIO(RP(u,0,.2)),200*u+180,`<g transform="translate(0 60)">${CZR.hd(c)}</g>`)}).join('')};
const KTDU=t=>{if(!IC(t,[KTD,t6k]))return '';const b=KNOK(KTD,-622,92),u=t-KTD;const k=KTDP(t);return gW(k[0],k[1],1,k[2],KUTC(t))};
/* ---------- kaydıraktaki kutu, tutulan kutu ---------- */
const KUTZ=t=>{if(t>=t2&&KUTK(t))return '';const k=KUTP(t);return k?gW(k[0],k[1],k[3],k[2],KUTC(t)):''};
const DKUY=t=>{/* Dino'nun rampa kuyruğu */if(!IC(t,[t7d,t7e]))return '';const s=back(RP(t,t7d+.05,t7d+.55)),e=t>UCK[0]?Math.exp(-(t-UCK[0])*4)*Q((t-UCK[0])*20)*18:0,x1=lerp(560,322,s),y=x=>Math.max(4,(x-322)*.55+e*(x-322)/240);
 const a=[x1,4],b=[lerp(600,440,s),y(440)],c=[604,y(604)*.86];return `<path d="M${c[0]+30} ${Yw(c[1]+26)} Q${b[0]+40} ${Yw(b[1]+20)} ${b[0]} ${Yw(b[1])} Q${(a[0]+b[0])/2} ${Yw((a[1]+b[1])/2-4)} ${a[0]} ${Yw(a[1])} Q${a[0]-22} ${Yw(-8)} ${a[0]+6} ${Yw(-14)} Q${b[0]} ${Yw(b[1]-62)} ${c[0]+10} ${Yw(4)}Z" fill="#8CE07A" ${STR(10)}/>${[.3,.55,.8].map((k,i)=>{const x=lerp(a[0]+24,b[0]+70,k);return `<ellipse cx="${x}" cy="${Yw(y(x)-26-14*k)}" rx="${10+8*k}" ry="${7+5*k}" fill="#5FC06A" opacity=".75"/>`}).join('')}`};
/* ---------- tramvay ---------- */
const TRMX=t=>t<t7t?lerp(1500,560,RP(t,t7y,t7p+.2))+0:500+260*(t-t7t),TRMA=-70;
const TRMV_=t=>IC(t,[t7y,t7p])||IC(t,[t7t,t7d]);
/* ---------- havai fişek ---------- */
const HVFL=[[0,760,1340,'#FF6F91',380],[.45,1700,1300,'#7FD0F5',380],[.95,1180,1290,'#FFD23F',340],[1.5,2200,1180,'#8EF0A8',340],[2.05,1950,1140,'#C9A8FF',330],[2.6,740,1180,'#FF9A3D',300],[3.15,1260,1400,'#FF6F91',430],[3.8,60,1200,'#7FD0F5',380],[4.5,1700,1320,'#FFD23F',420]];
const HVF=t=>{let h='';HVFL.forEach(([g,x,a,c,R],i)=>{const t0=SIF+g,y=t-t0+.42;if(y>0&&y<.42){const u=y/.42;h+=`<path d="M${x-30*(1-u)} ${Yw(a*u-120*(1-u)+120*u*(1-u))} l-8 70" ${STR(9,'#FFF3B0')} opacity="${.9}"/>`}const u=(t-t0)/1.5;if(u<0||u>1)return;const k=1-Math.pow(1-u,3),o=1-Math.pow(u,3);h+=N_(16,j=>{const an=j/16*2*PI_+i,r1=R*k*(j%2?1:.74),r0=r1*lerp(.3,.82,u),dy=-90*u*u,X=q=>x+CS(an)*q,Y=q=>Yw(a+Q(an)*q+dy);return `<path d="M${X(r0)} ${Y(r0)} L${X(r1)} ${Y(r1)}" ${STR(15*(1-u*.6),c)} opacity="${o}"/><circle cx="${X(r1)}" cy="${Y(r1)}" r="${13*(1-u*.5)}" fill="#FFF" opacity="${o}"/>`})+(u<.1?`<circle cx="${x}" cy="${Yw(a)}" r="${34*(1-u/.1)+6}" fill="#FFFBE0"/>`:'')});return h};
/* ---------- uzaktan geçen kızak (pencere ve bahçe planlarında) ---------- */
const UZK=(t,a,b,x0,x1,y)=>{const u=RP(t,a,b),x=lerp(x0,x1,u),yy=y+40*Q(u*DI)+8*Q(t*5);return N_(16,i=>{const q=i/16,X=x-60-q*520;return `<circle cx="${X}" cy="${Yw(yy+16-30*q+10*Q(i*3+t*6))}" r="${(1-q)*9+2}" fill="${i%2?'#FFF3B0':'#FFD23F'}" opacity="${(1-q)*.9}"/>`})+gW(x,yy,.15,-4,CZR.kizakArka(t,{ates:0})+CZR.kizakOn(t,{v:[1,1,1,1,1,1],sal:1})+CZR.kosum([690,-330],[1090,-96])+`<g transform="translate(1150 -70)"><ellipse rx="96" ry="76" fill="#FFCF5E" ${STR(18)}/><circle cx="60" cy="-90" r="66" fill="#FFCF5E" ${STR(18)}/></g><g transform="translate(470 -430)"><circle r="150" fill="#E4394C" ${STR(18)}/><circle cy="-120" r="86" fill="#FFF" ${STR(16)}/></g>`)};
/* ---------- 5. hediye ---------- */
const HDB=1.15;
const HD5=t=>{if(!IC(t,[t11b,t12]))return '';const k=easeIO(RP(t,ACL[0],ACL[1])),z=back(RP(t,ACL[0]+.25,ACL[1]+.15));let h='';
 if(t<t11d)return '';const sl=t<ACL[0]+.2&&t>ACL[0]-.25?1.6*Q(t*46):0;
 if(t>ACL[0]+.2)h+=`<circle cx="${HDY}" cy="${Yw(120)}" r="${Math.max(0,330*RP(t,ACL[0]+.2,ACL[1])+14*Q(t*3))}" fill="url(#crI)" opacity="${.85-.4*RP(t,ACL[1]+1,ACL[1]+3)}"/>`;
 if(t<ACL[0]+1.5)h+=gW(HDY,0,HDB,sl,ST.evPaket(easeIO(RP(t,ACL[0]+.24,ACL[0]+.55)),Math.max(0,t-ACL[0]-.2),.5+.3*Q(t*4)));
 if(t>ACL[0]+.28)h+=gW(HDY,6+172*Math.pow(1-clamp(z),1.5),Math.max(.02,z)*1.05,0,ST.adKizak(t>=wA(140,0)-.2?1:.0));return h};
/* ---------- 3-2-1 ---------- */
const SAYI=t=>[[sA(144),'3','#7FD0F5'],[sA(145),'2','#FFD23F'],[sA(146),'1','#FF6F91']].map(([a,s,c],i,A)=>{const b=i<2?A[i+1][0]-.06:SIF-.03;if(t<a-.02||t>=b)return '';const k=back(RP(t,a-.02,a+.22))*(1-.96*RP(t,b-.12,b));return `<g transform="translate(900 ${Yw(1130)}) scale(${Math.max(.02,k)})" text-anchor="middle"><text y="150" font-family="LG" font-size="470" fill="${c}" stroke="#1A1440" stroke-width="72" paint-order="stroke" stroke-linejoin="round">${s}</text></g>`}).join('');
/* ---------- bahçede kalan çuval ---------- */
const CUV2=t=>{if(t<SCD)return '';if(t<t12){const b=KNOK(SCD,-712,686),p=ZPB(t,SCD,.85,b[0],b[1],160,0,90),u=RP(t,SCD,SCD+.85),s=u>=1?Math.exp(-(t-SCD-.85)*5)*Q((t-SCD-.85)*18):0;return `<g transform="translate(${p[0]} ${Yw(p[1])}) rotate(${-14*Q(u*DI)}) scale(${1+.12*s} ${1-.16*s})">${CZR.cuval({})}</g>`}
 const q=t<CHP-.9?.35*Math.max(0,Q((t-t12)*2.1))*Q(t*22):t<CHP?RP(t,CHP-.9,CHP)*Q(t*34):Q((t-CHP)*26)*1.9*Math.exp(-(t-CHP)*2.6)+(t>KPI-.3?.5*Q(t*20)*RP(t,KPI-.3,KPI):.3*Math.max(0,Q(t*1.7))*Q(t*21)),sis=t<CHP?.14*easeIO(RP(t,CHP-.9,CHP)):.14*Math.exp(-(t-CHP)*5)*Math.cos((t-CHP)*24);
 return `<g transform="translate(160 ${Yw(0)}) scale(${1.16+sis} ${1.16+sis*1.2})">${CZR.cuval({kip:q})}<g transform="skewX(${q*4})">${SKGZ(t-KPI,easeIO(RP(t,KPI-.05,KPI+.3)))}</g></g>`};
/* ---------- çekimler ---------- */
const HWx={PA:172,PH:205,PN:232,T:150,D:84,N:92,C:92,B:138},GSC=1768,WIN=[],WK_={};
const GEN2=(i,t)=>{let l=HWx[i],r=HWx[i];if(i==='PH'&&IC(t,[t7t,t8]))r=270;if(i==='T'&&IC(t,[KGA,t10m],[t10n,t11]))r=250;if(i==='N'&&IC(t,[t7d,t7e]))l=330;return [l,r]};
/* ---- 2. YARI ---- */
const mkShot=(k,t)=>{const b=blkAt(t+1e-3),tq=t+.4;if(k==='W'||k.W){const bw=k.W||b.W,ik=L.some(l=>l.s<t+1.2&&l.e>t+.05&&l.caps.some(c=>c[2].includes('|')));return {t,fix:{push:.02,...bw,gs:bw.gs-(ik?48:0)},show:null,k:'W'+b.t+bw.z}};
 const pos=ALLC.filter(i=>!YOK(i,tq)),ext=i=>{const p=trs2(i,tq),g=GEN2(i,tq),q=SCL(i,tq);return [p.x-g[0]*q,p.x+g[1]*q,p.y]};
 if(typeof k==='object'){const f={push:.02,...k};if(f.gs>=1730&&f.gs<=1805&&L.some(l=>l.s<t+1.2&&l.e>t+.05&&l.caps.some(c=>c[2].includes('|'))))f.gs-=46;delete f.show;if(k.who){f.x=trs2(k.who,tq).x+(k.dx||0);delete f.who;delete f.dx}const hf=960/f.z,l=f.x-hf,r=f.x+hf;return {t,fix:f,show:k.show||pos.filter(i=>{const e=ext(i);return e[0]+14>=l&&e[1]-14<=r}).filter((i,_,z)=>!(i==='C'&&t>=t12-.01&&!z.includes('PA'))),k:'o'+f.x+k.z+k.gs}}
 const tk=k.split(' '),ids=tk.filter(i=>CAST[i]),wn=tk.filter(i=>WK_[i]).map(i=>WK_[i]),solo=ids.length===1&&!wn.length;let l=1e9,r=-1e9,y=0,top=0;for(const i of ids){const e=ext(i);l=Math.min(l,e[0]);r=Math.max(r,e[1]);y+=e[2]/ids.length}for(const w of wn){l=Math.min(l,w.x-w.w/2-16);r=Math.max(r,w.x+w.w/2+16);top=Math.max(top,w.y+w.h/2+36)}
 if(!ids.length)y=0;
 const cz=()=>Math.min(solo?1.75:wn.length?1.3:1.5,1920/(r-l+90),top?(GSC-852)/top:9);let z=cz(),x=(l+r)/2;
 for(let it=0;it<9;it++){z=cz();x=(l+r)/2;const hf=960/z,sl=Math.max(0,hf-(r-l)/2-30);let sol=0,sag=0,ek=null;
  for(const i of pos){const e=ext(i),w=e[1]-e[0];if(Math.abs(e[2]-y)>250||e[0]>=l-1&&e[1]<=r+1)continue;const c=(Math.min(e[1],x+hf)-Math.max(e[0],x-hf))/w;if(c<.12)continue;const sola=e[0]<l,g=sola?e[1]-(x-hf):(x+hf)-e[0];if(sola)sol=Math.max(sol,g);else sag=Math.max(sag,g);if(e[1]>l+8&&e[0]<r-8||c>.5){if(!ek||c>ek[1])ek=[i,c]}}
  if(!sol&&!sag)break;if(!sag&&sol<=sl){x+=sol;break}if(!sol&&sag<=sl){x-=sag;break}
  if(ek){const e=ext(ek[0]);l=Math.min(l,e[0]);r=Math.max(r,e[1]);continue}
  x+=sag<sol?Math.min(sl,sol):-Math.min(sl,sag);break}
 z=cz();{const m=(l+r)/2,q=solo?160:210;x=clamp(x,m-q,m+q)}const hf=960/z,show=pos.filter(i=>{const e=ext(i);return e[0]+12>=x-hf&&e[1]-12<=x+hf});
 const iki=L.some(l=>l.s<t+1.2&&l.e>t+.05&&l.caps.some(c=>c[2].includes('|')));return {t,fix:{x,z,gs:(wn.length?GSC:GSC+y*z)-(iki?48:0),push:.025},show,k:k+Math.round(x)}};
/* kızak planları: iki kat arası 450; ya hepsi (UW) ya yalnız üst kat ya da alt kat + üst kat birlikte */
const UB={x:520,z:.75,gs:1978},UA={x:-60,z:.78,gs:1950},UU={x:137,z:1.3,gs:3036}/* üst kat */,UBU={x:470,z:.66,gs:1840},UGN={x:500,z:.4,gs:1690}/* takla: bütün tur kadrajda */,UTU={x:620,z:1.3,gs:1840}/* baş aşağı üst kat */,UTA={x:262,z:1.42,gs:2590,show:['PA','PN','T','B','PH']}/* baş aşağı alt kat */;
const SHX={1:{x:1475,z:1.29,gs:1768},2:{x:1690,z:1.45,gs:1768},3:{x:838,z:1.3,gs:1768},4:{x:616,z:1.68,gs:1766},5:{x:616,z:1.68,gs:1766},6:{x:1020,z:1.5,gs:1768},7:{x:2510,z:1.25,gs:1768},8:{x:2330,z:1.5,gs:1768},9:{x:838,z:1.15,gs:1768},10:{x:1690,z:1.3,gs:1768},11:'W',12:{x:1122,z:1.31,gs:1768},13:{x:838,z:1.3,gs:1768},14:{x:1516,z:1.3,gs:1768},15:{x:872,z:1.38,gs:1768},16:{x:2510,z:1.25,gs:1768},17:{x:1177,z:1.41,gs:1768},
 18:{x:1790,z:1.35,gs:1768},19:{x:-1040,z:.92,gs:1790},20:'W',21:'W',22:{x:360,z:.84,gs:1790},23:'W',24:'W',25:UB,
 26:'W',27:{x:170,z:1.1,gs:1768},28:'W',29:{x:1400,z:1.2,gs:1768},30:{x:540,z:1.18,gs:1790},31:{x:540,z:1.18,gs:1790},32:{x:1725,z:1.34,gs:1768},33:{x:-905,z:1.35,gs:1768},34:{x:960,z:1.1,gs:1768},
 35:'W',36:{x:1900,z:1.0,gs:1700},37:{x:478,z:1.35,gs:1768},38:{x:870,z:1.2,gs:1768},39:{x:672,z:1.6,gs:1768},40:'W',41:{x:-440,z:1.35,gs:1768},42:'W',43:UU,44:UB,45:'W',
 46:'W',47:{x:-1590,z:1.3,gs:1768},48:{x:-2230,z:1.04,gs:1768},49:{x:855,z:1.5,gs:1768},50:{x:530,z:1.0,gs:1768},51:{x:855,z:1.47,gs:1768},52:'W',53:'W',54:'W',55:{x:344,z:1.45,gs:1768},56:{x:344,z:1.45,gs:1768},57:{x:1455,z:1.04,gs:1764},58:'W',59:UU,60:UB,
 61:UBU,62:UB,63:'W',64:UU,65:UB,66:UGN,67:UTU,68:UTA,69:UTA,70:'W',71:UGN,72:{x:540,z:1.4,gs:2440},73:'W',74:'W',75:{x:866,z:1.3,gs:1768},76:'W',77:'W',78:'W',79:'W',80:{x:1480,z:1.15,gs:1790},81:{x:1316,z:1.4,gs:1768},82:{x:1725,z:1.33,gs:1768},83:{x:120,z:1.4,gs:1768},84:'W',
 85:'W',86:{x:1374,z:1.35,gs:1768},87:'W',88:'W',89:'W',90:'W',91:{x:1400,z:1.25,gs:1768},92:'W',93:UB,94:UU,95:UU,96:UB,97:'W',98:{x:520,z:.715,gs:1917},99:{x:520,z:.715,gs:1917},100:UU,101:'W',102:UB,103:'W',
 104:'W',105:{x:1848,z:1.35,gs:1768},106:{x:1560,z:1.7,gs:2735},107:{x:-198,z:.95,gs:1768},108:{x:485,z:1.3,gs:1768},109:{x:485,z:1.3,gs:1768},110:{x:190,z:1.55,gs:1768},111:{x:1151,z:1.32,gs:1768},112:{x:1310,z:1.5,gs:1768},113:{x:2085,z:1.42,gs:1768},114:{x:1151,z:1.32,gs:1768},115:{x:2010,z:1.35,gs:1768},116:{x:1310,z:1.4,gs:1768},117:{x:485,z:1.3,gs:1768},118:{x:596,z:1.55,gs:1768},119:{x:485,z:1.3,gs:1768},
 120:'W',121:'W',122:{x:1310,z:1.45,gs:1768},123:{x:470,z:1.27,gs:1768},124:{x:2085,z:1.42,gs:1768},125:{x:470,z:1.27,gs:1768},126:{x:598,z:1.5,gs:1768},127:'W',128:{x:510,z:1.25,gs:1768},129:{x:1480,z:1.25,gs:1768},130:{x:20,z:1.7,gs:1768},131:{x:485,z:1.3,gs:1768},132:{x:2010,z:1.35,gs:1768},133:'W',134:'W',
 135:'W',136:{x:820,z:1.5,gs:1768},137:{x:960,z:1.1,gs:1768},138:{x:1130,z:1.6,gs:1768},139:{x:700,z:1.0,gs:1768},140:{x:848,z:1.7,gs:1768},141:{x:352,z:1.45,gs:1756},142:'W',143:{x:1880,z:1.5,gs:1768},144:{x:1340,z:.6,gs:1745},145:{x:1340,z:.6,gs:1745},146:{x:1340,z:.6,gs:1745},147:{x:1340,z:.6,gs:1745},148:{x:-556,z:1.12,gs:1768},149:'W',
 150:{x:1066,z:1.35,gs:1768},151:{x:1800,z:1.25,gs:1768},152:{x:390,z:1.35,gs:1768},153:{x:986,z:1.5,gs:1768},154:{x:390,z:1.35,gs:1768}};
const SHOTS=[];{let last=null;const X=[];L.forEach((l,j)=>{const n=j+1;X.push([n===1?wA(1,2)-.12:kS(n),SHX[n]||'W'])});X.push([0,'W']);
 for(const b of BLK)if(b.t>0)X.push([b.t,b.sh||'W']);
 X.push([KYM+.2,{x:1475,z:1.29,gs:1768}],[wA(1,2)-.12,{x:530,z:.56,gs:1745}],[wA(2,3)-.12,{x:800,z:1.3,gs:1768}],[CKT-.14,{x:800,z:1.3,gs:1768}],[sA(11)+2.9,'W'],[wA(12,5)-.12,{x:1326,z:1.8,gs:1768}],[wA(13,4)-.1,{x:1122,z:1.31,gs:1768}],
 [LNC-.25,'W'],[BAC-.5,'W'],[sA(28)-.2,'W'],[BAC2-.3,{x:400,z:1.1,gs:1768}],[ISK-.15,{x:1835,z:1.16,gs:1768}],[sA(34)-.15,{x:960,z:1.1,gs:1768}],[KRB-.1,'W'],
 [DUS-.05,'W'],[DUS+2.03,{x:1200,z:1.3,gs:1768}],[wA(35,5)-.1,{x:-470,z:1.9,gs:2661}],[ELI-.1,{x:1900,z:.95,gs:1715}],[wA(36,3)-.1,{x:760,z:.62,gs:1745}],[wA(40,1)-.1,{x:560,z:1.5,gs:2420}],[MHR[0]-.5,{x:-560,z:1.5,gs:2100}],
 [HAP+.15,{x:700,z:.66,gs:1745}],[KBU-.1,{x:1930,z:1.25,gs:1768}],[wA(54,2)-.1,{x:1560,z:1.05,gs:1790}],[wA(57,8)-.1,{x:1630,z:1.6,gs:2110}],[wA(58,4)-.1,'W'],[wA(58,7)-.1,{x:-772,z:1.38,gs:1768}],[MHR[1]-.35,{x:-560,z:1.5,gs:2100}],
 [DGM-.45,UB],[TRB-.02,UGN],[wA(5,7)-.1,{x:838,z:1.3,gs:1720}],[wA(56,3)-.1,{x:395,z:1.68,gs:1766,show:['PN']}],[wA(56,9)-.1,{x:1650,z:1.5,gs:2230,show:[]}],[wA(87,6)-.1,{x:600,z:1.45,gs:2041,show:[]}],[sA(121)-.1,{x:775,z:1.8,gs:1873}],[wA(71,7)-.12,{x:640,z:1.25,gs:2215,show:['PA','T','PN','PH','B']}],[wA(77,2)-.1,{x:-440,z:.86,gs:1790}],[UCK[0]-.35,{x:1190,z:.96,gs:1755}],[NIN[0]-.1,{x:866,z:1.05,gs:1768}],[MHR[2]-.4,{x:-905,z:1.5,gs:1768}],[FSL[0]-.1,{x:-905,z:1.5,gs:1768}],
 [KRP-.1,UU],[YAK-.4,'W'],[FNY-1.05,{x:2300,z:.72,gs:1745}],[MHR[3]-.35,{x:1165,z:1.28,gs:1768}],[KTA[0]-.3,{x:1151,z:1.32,gs:1768}],[KGT[0]-.1,{x:727,z:1.285,gs:1722,push:0}],[YNI(0)-.15,{x:-945,z:1.0,gs:1768}],[YNS,'W'],[MHR[4]-.4,{x:842,z:1.5,gs:1768}],
 [ACL[0]-.15,{x:700,z:1.0,gs:1768}],[wA(141,8)-.1,{x:700,z:1.0,gs:1768}],[sA(144)-.1,{x:1340,z:.6,gs:1745}],[SIF-.05,{x:1340,z:.6,gs:1745}],[SIF+1.6,{x:1560,z:.74,gs:1745}],[GID-.1,'W'],
 [CHP-.75,{x:186,z:1.6,gs:1768}],[sA(152)-.12,{x:390,z:1.35,gs:1768}],[eA(154)+.15,{x:186,z:1.6,gs:1768}]);
 X.sort((a,b)=>a[0]-b[0]);X.forEach(([t0,k])=>{const t=KR(t0);if(t>=D)return;const s=mkShot(k,t);if(last&&t-last.t<.3){const B_=q=>BLK.some(b=>Math.abs(KR(b.t)-q)<1e-6);if(!B_(t))return;/* sahne değişmeden hemen önceki kısa plan atılır */if(t>last.t&&!B_(last.t)&&SHOTS.length>1){SHOTS.pop();last=SHOTS[SHOTS.length-1]}}if(last&&blkAt(t+1e-3)===blkAt(last.t+1e-3)&&(s.k===last.k||Math.abs(s.fix.x-last.fix.x)<40&&Math.abs(s.fix.z/last.fix.z-1)<.07&&Math.abs(s.fix.gs-last.fix.gs)<60&&(s.show||ALLC).join()===(last.show||ALLC).join())){last.fix.gs=Math.min(last.fix.gs,s.fix.gs);return}if(last&&t===last.t)SHOTS.pop();SHOTS.push(s);last=s});SHOTS.forEach((s,i)=>{s.shot='two';s.on=['PA'];if(i)s.tr='cut';if(s.fix&&s.fix.gs===3036&&s.show)s.show=s.show.filter(k=>k!=='PA'&&k!=='T'&&k!=='PN')/* üst kat planında alttan yarım şapka görünmesin */})}
function SHN(t){let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t-1e-6)s=q;else break;return s}
/* ---------- eller ---------- */
const PTN=(who,hand,t0,t1,p,i=.22,o=.25)=>({who,hand,t0,t1,p:typeof p==='function'?p:()=>p,in:i,out:o});
const PK_=(id,dx,dy)=>t=>{const p=track(id,t);return [p.x+dx,p.y+dy]};
const BUY=(a,b,s=1)=>(t,h)=>`<g transform="scale(${s*Math.max(.02,Math.min(back(RP(t,a,a+.3)),b?1-easeIO(RP(t,b-.25,b)):1))})">${h}</g>`;
const PUT=wA(35,4)+.18,PUT0=wA(35,1)-.1;/* kırmızı hediye ağacın altına */
const HDEL=t=>{const p=track('PN',t),k=easeIO(RP(t,PUT0,PUT));return [lerp(p.x+176,1330,k),lerp(126,0,k)+60*4*k*(1-k)*.5]};
const YHV=t=>{/* ışıldayan yeşil hediye: Hoppo'nun elinden Fıstık'ın ağzına */const a=ELW('PH',1,YAK),d=track('D',t),u=RP(t,YAK,YAK+.42);return [lerp(a[0],d.x+68,u),lerp(a[1]+54,d.y+92,u)+4*170*u*(1-u),u]};
const SKL_=t=>{/* sakal çekme */const k=SAK.map(a=>IC(t,[a,a+.34])?Q((t-a)/.34*DI):0);return [838+26*Math.max(...k),196]};
const POINTS=[
 PTN('T',1,KGT[1]-.5,KGT[1]+.45,PK_('T',186,168),.44,.1),/* mektubu almak için el önceden uzanır */
 PTN('T',0,SAK[0]-.35,SAK[1]+.55,SKL_,.28,.25),
 PTN('T',1,DGM-.5,DGM+.45,t=>{const p=KNK_(t,690,486-10*RP(t,DGM-.08,DGM));return p},.35,.3),
 PTN('T',1,KTA[0]-.35,KTA[1]-.05,t=>{const k=easeIO(RP(t,KTA[0],KTA[1]));const q=CZR.kapakN(k,-132,1,16);return [KUTA+q[0],-q[1]]},.3,.3),
 PTN('PA',1,TBL[0]-.45,TBL[1]+.05,t=>[-620-236*Math.max(.3,Math.abs(CS(easeIO(RP(t,TBL[0],TBL[1]))*DI))),262],.35,.3),
 ...[0,1].map(h=>PTN('PN',h,UCK[1]-.35,t7e-.0005,t=>{const k=KUTP(Math.max(t,UCK[1]+.001));return [k[0]+(h?74:-74),k[1]+14]},.3,.01)),
 PTN('D',1,0,0,()=>[0,0])].filter(p=>p.who!=='D');
function KNK_(t,dx,dy){return KNOK(t,dx,dy)}
const USTA={size:30,obj:()=>[0,0,0],holds:[],points:POINTS,noBlink:[[KTA[0]-.3,KTA[1]+1],[CHP-.1,CHP+1.2],[UCK[1]-.45,UCK[1]+.6],[ACL[0]-.1,ACL[1]+.8],[SIF-.3,SIF+1]],tut:[
 {id:'PA',h:1,a:sA(25)-.45,b:eA(25)+.35,w:PK_('PA',164,196),g:t=>BUY(sA(25)-.45,eA(25)+.35)(t,CZR.harita()),s:.56,gx:-30,gy:86},
 {id:'PA',h:1,a:sA(92)-.45,b:eA(92)+.35,w:PK_('PA',164,196),g:t=>BUY(sA(92)-.45,eA(92)+.35)(t,CZR.harita()),s:.56,gx:-30,gy:86},
 {id:'PN',h:1,a:DUS+.02,b:PUT,w:HDEL,g:()=>CZR.hd('el'),s:1,gx:0,gy:0},
 ...[[t5,t5b],[t5b,t5c],[t5c,t5d],[t5d,t5g]].map(([a,b])=>({id:'PN',h:0,a,b,kes:1,w:PK_('PN',-150,96),g:()=>CZR.hd('ka'),s:.66,gx:0,gy:0})),
 {id:'PN',h:1,a:sA(55)-.45,b:eA(56)+.35,w:PK_('PN',212,150),g:t=>BUY(sA(55)-.45,eA(56)+.35)(t,CZR.liste()),s:.74,gx:30,gy:30},
 {id:'PH',h:1,a:t7t,b:t7d,kes:1,w:PK_('PH',188,214),g:()=>CZR.hd('yu'),s:.74,gx:0,gy:0},
 {id:'PH',h:1,a:t7e,b:t8,kes:1,w:PK_('PH',190,150),g:()=>CZR.hd('yu'),s:.74,gx:0,gy:0},
 {id:'B',h:1,a:t7e,b:t8,kes:1,hz:1,l:[196,-288],g:()=>CZR.hd('nu'),s:.7,gx:0,gy:0},
 {id:'PH',h:1,a:KRP-.1,b:YAK,w:PK_('PH',186,214),g:t=>BUY(KRP-.1,0)(t,`<g transform="rotate(${9*Q(t*13)*IC2(t,KRP+.5,eA(101))})">${CZR.hd('yu',{isik:.9*RP(t,KRP+.6,KRP+1.6),yes:1})}</g>`),s:.72,gx:0,gy:0},
 {id:'T',h:1,a:KGT[1],b:t10m,kes:1,w:PK_('T',186,168),g:()=>CZR.kagit(),s:1,gx:-52,gy:10},
 {id:'T',h:1,a:t10n,b:YNI(0)+.02,w:PK_('T',186,168),g:t=>BUY(t10n-9,YNI(0)+.02)(t,CZR.kagit()),s:1,gx:-52,gy:10},
 {id:'PN',h:0,a:sA(130)-.5,b:t11,kes:1,w:PK_('PN',-194,286),g:t=>BUY(sA(130)-.5,0)(t,ST.evResim()),s:1.2,gx:90,gy:74},
 ...[0,1].map(h=>({id:'B',h,a:t7s-.001,b:t7t,kes:1,hz:1,max:620,w:t=>{const a=YLKA(t)*DI/180,r=.875+(h?1:-1)*.07*Math.tanh((YLKA(t)-364)/5);return [540+Q(a)*322*r,560+CS(a)*322*r]},g:()=>'',s:1,gx:0,gy:0})),
 {id:'PA',h:1,a:t12-.001,b:D+1,hz:1,kes:1,w:()=>[1070,56],g:()=>'',s:1,gx:0,gy:0}]};
function IC2(t,a,b){return RP(t,a,a+.2)*(1-RP(t,b,b+.3))}
/* ---------- küçük efektler ---------- */
const TOZK=(t,ids)=>ids.map(id=>{if(!vis_(id,t)||KOSW(id,t)<.3)return '';const p=track(id,t),y=-1;return N_(3,k=>{const u=(t*3.1+k/3+RND0(id.charCodeAt(0)))%1;return `<circle cx="${p.x+y*(90+u*110)}" cy="${Yw(8+u*46+k*6)}" r="${(10+24*u)*(1-u*.4)}" fill="#F4E9D8" ${STR(4,'#B8906A')} opacity="${(1-u)*.85}"/>`})}).join('');
const RENKZ=t=>({PH:[['#3EC7B6','#38A9C4'],['#2DA594','#2B86A3'],['stroke-width="13"','stroke-width="21"']]});
const PARL=(t,x,a,n,R,c=['#FFE27A','#FFFFFF','#FFC83A'])=>N_(n,k=>{const u=(t*.7+R_(k*3+1))%1,an=R_(k+9)*2*DI,r=R*(.35+.65*R_(k+4)),s=Q(u*DI);return `<path transform="translate(${x+CS(an)*r} ${Yw(a+Q(an)*r+40*u)}) scale(${s*(.7+.6*R_(k))}) rotate(${u*90})" d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z" fill="${c[k%c.length]}" ${STR(3,'#E79A22')}/>`});
/* kızağın arkasında sihirli iz */const SIHIR=t=>{const v=KZT(t);if(!v||!KZRID(t)||v.a<40)return '';const g=Math.max(...CANV(t));if(g<.06)return '';return N_(18,k=>{const u=(t*1.1+k/18)%1,p=KNOK(t,-1180,120+150*R_(k));return `<path transform="translate(${p[0]-u*900} ${Yw(p[1]-30*u+30*Q(k+t*3))}) scale(${(1-u)*(.8+.7*R_(k+2))*Math.min(1,g+.25)}) rotate(${u*200+k*30})" d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="${['#FFE27A','#FFFFFF','#8EE6FF'][k%3]}" ${STR(3,'#E79A22')} opacity="${(1-u)*.95}"/>`})};
/* kar bulutu */const KARB=(t,t0,x,a,n,R,d=1)=>{const u=(t-t0)/d;if(u<0||u>1)return '';const ac=easeIO(RP(u,0,.16)),C=N_(n,i=>{const g=Math.min(1,u*1.25+.25*R_(i+3)),dx=(R_(i)-.5)*2*(140+330*easeIO(u)),dy=(40+190*R_(i+7))*Math.sin(Math.min(1,u*1.2)*DI*.62);return `<circle cx="${x+dx}" cy="${Yw(a+dy)}" r="${Math.max(0,R*(.45+.5*R_(i+5))*Q(Math.min(1,g)*DI)*ac)}"/>`});return `<g fill="#A9C0EE" ${STR(14,'#A9C0EE')}>${C}</g><g fill="#FFFFFF">${C}</g>`};
/* kızağın yerde kaydığı anlarda kar */const KARSP=t=>{const hz=(KZT(t)&&KZT(t).a<60&&!(t>=t10&&t<t11))?Math.abs((KZT(t).x-(KZT(t-.03)||KZT(t)).x)/.03):0;if(hz<220||hz>9000)return '';const k=KZT(t);return N_(12,i=>{const u=(t*2.6+i/12)%1,x=k.x+760-i*130-u*190;return `<circle cx="${x}" cy="${Yw(6+u*130*(1-u*.4))}" r="${(16+44*u)*(1-.45*u)*Math.min(1,hz/900+.4)}" fill="#FFFFFF" ${STR(5,'#A9C0EE')} opacity="${(1-u)*.95}"/>`})};
/* yakın planda kar taneleri */const KARG=(t,n=26,hz=1,yan=0)=>{const c=cam(t),hw=960/c.z,x0=c.x-hw-100,w=hw*2+200,y1=(c.gs-840)/c.z,y0=(c.gs-1920)/c.z;return N_(n,k=>{const u=(t*hz*(.07+.05*R_(k))+R_(k+2))%1,x=x0+((R_(k+5)*w+Q(t*.7+k)*50-yan*t*(500+300*R_(k)))%w+w)%w;return `<circle cx="${x}" cy="${Yw(lerp(y1+30,y0-30,u))}" r="${(4+R_(k+1)*6)/Math.pow(c.z,.6)}" fill="#FFFFFF" opacity="${.75+.25*R_(k)}"/>`})};
const MUHF=(t,i,ark)=>{/* mühür açılınca parıltı patlaması */const a=MHR[i]+.05;if(!IC(t,[a,a+1]))return '';const k=KUTK(t)||IC(t,[t11c,t11d])?KNOK(t,-622+(-104+52*i),170):(q=>q?[q[0]+(-104+52*i)*q[3],q[1]+78*q[3]]:null)(KUTP(t));return k?(ark?halka(t,a,k[0],k[1],'#FFF3B0',210,.6):kiv(t,a,k[0],k[1],18,['#FFE27A','#FFFFFF','#FF8AA0'],430,.8)):''};
/* ---------- saat rozeti: gece yarısına kalan zaman ---------- */
const SATK=[[0,1320],[8,1320],[sA(18),1332],[t3,1345],[t5,1357],[t7s,1370],[t7t,1389],[t8,1397],[t9,1405],[t10,1422],[sA(113),1430],[sA(129),1435],[t11b,1437],[t11s,1438.2],[sA(143)-1,1439],[sA(147)-.05,1440]];
const SAAT_=t=>{const m=Math.floor(KF(SATK,t,LIN)+1e-6),h=Math.floor(m/60)%24;return String(h).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const ROZV=t=>t<sA(8)-.1||t>=sA(144)-.1135||IC(t,[LNC-.1,sA(24)-.1],[kS(19),kS(20)],[t10m,t10n],[t7s,t7t])?0:1;
const ROZ=t=>{if(!ROZV(t))return '';const g=back(RP(t,sA(8)-.1,sA(8)+.25))*[[LNC-.25,sA(24)-.1]].reduce((k,[a,b])=>t>=a&&t<b+.25?k*Math.max(1-easeIO(RP(t,a,a+.15)),t>=b?back(RP(t,b-.02,b+.24)):0):k,1),s=SAAT_(t),f=SATK.some(q=>q[0]>9&&t>=q[0]&&t<q[0]+.5)?.06*Q((t%1)*DI):0;return `<g transform="translate(1352 912) scale(${Math.max(.02,g)*(1+f)})"><path d="M-128 -46 H128 Q142 -46 142 -32 V32 Q142 46 128 46 H-128 Q-142 46 -142 32 V-32 Q-142 -46 -128 -46Z" fill="#26235C" ${STR(8,'#FFD65A')}/><g transform="translate(-92 0)"><circle r="28" fill="#FFF6DC" ${STR(6,'#FFD65A')}/><path d="M0 0 L${18*Q(((KF(SATK,t,LIN)%60)/60)*2*DI)} ${-18*CS(((KF(SATK,t,LIN)%60)/60)*2*DI)}" ${STR(5,'#26235C')}/><path d="M0 0 L${12*Q(((KF(SATK,t,LIN)%720)/720)*2*DI)} ${-12*CS(((KF(SATK,t,LIN)%720)/720)*2*DI)}" ${STR(7,'#E4394C')}/></g><text x="36" y="21" text-anchor="middle" font-family="LG" font-size="58" fill="#FFFFFF">${s}</text></g>`};
/* kadraj kenarında yarım kalacak duran şey o planda çizilmez */const KNR=(t,x,w)=>{const f=SHN(t).fix,h=960/f.z;return Math.abs(x-f.x)+w>h-6?0:1};
const YAZ=(s,y,fs,c,k,x=540,st=34)=>k>0?`<g transform="translate(${x} ${y}) scale(${k})" text-anchor="middle"><text font-family="LG" font-size="${fs}" fill="${c}" stroke="#1A1440" stroke-width="${st}" paint-order="stroke" stroke-linejoin="round">${s}</text></g>`:'';
/* ---------- SAHNE ---------- */
const HLK=(t,ad,x,o={})=>gW(x,0,1,0,CZR.kisi(ad,{kid:'h'+Math.round(Math.abs(x)),agiz:'acik',bak:o.bak||[0,-10],eL:o.l?[-136,-236-30*Q(t*8+x)]:undefined,eR:o.r===0?undefined:[136,-236-30*Q(t*9+x)],...o.p}));
/* anı sahnesindeki çocuk: el=1 yalnız eller (masanın önünde) */const COCUK=(t,el)=>{const y=t<sA(121)?1:0,ex=34+9*Q(t*9)*y,ey=-98+4*Q(t*13)*y;return {kid:'n',golge:0,agiz:y?'gul':'duz',bak:t<sA(121)+.2?[3,12]:[4,-12],kas:y?0:-.5,eR:[ex,ey],eL:[-96,-94],elYok:!el,yalnizEl:!!el,ek:el?`<path d="M${ex+22} ${ey-34} L${ex-16} ${ey+20}" ${STR(17)}/><path d="M${ex+22} ${ey-34} L${ex-12} ${ey+14}" ${STR(8,'#FFC83A')}/><circle cx="${ex}" cy="${ey}" r="23" fill="#FFD9B8" ${STR(9)}/>`:''}};
const SCENE={
 back:t=>'',
 room:t=>{let h='';const A=setAt(t)[1],rid=KZRID(t),kz=!!KZT(t);
  if(t>=SIF-.45&&t<tSON&&t<t12+4)h+=HVF(t);if(t>=t12)h+=puf(t,CHP+.02,160,410,96,'#FFFFFF','#CFE0FF');
  if(IC(t,[t11,t11a]))h+='';
  if(IC(t,[t11a,t11c])){const hv=Math.max(0,...[.12,.5,.95,1.35].map(a=>{const q=t-t11a-a;return q>=0&&q<.3?Q(q/.3*DI):0}));h+=UZK(t,t11a-.3,t11c+.3,420,2100,870)+gW(480,-16,1,0,ST.tabela(1))+gW(1130,0,1,0,CZR.karabas({goz:1,ac:Math.max(.25,hv*.95),kas:-.4,kuy:26*Q(t*11),bas:[0,-14*hv+4*Q(t*3),-4+3*Q(t*2.1),1],kul:.15+.25*Math.abs(Q(t*3.1)),dil:hv<.3?1:0,bak:[lerp(-9,11,RP(t,t11a,t11c)),-12],kid:'z'}))+gW(1560,24,1,t*40,CZR.top())}
  if(IC(t,[t9k,t9l]))h+=gW(FNR_X,120,1,0,ST.fener()+ST.fenerUst(FNV(t)));
  if(t<t1b||t<t2)h+=KAR1(t);
  if(IC(t,[t6k,t7]))h+=N_(6,i=>{const u=((t*(.55+.12*(i%3))+i*.37)%1+1)%1;return ST.bulut([-60,1150,130,960,-180,1290][i],lerp(2250,50,u),[1.1,1.25,.8,.9,1.35,1][i])})+N_(8,i=>{const u=((t*1.7+i*.29)%1+1)%1,x=-20+i*158;return Math.abs(x-540)<190?'':`<path d="M${x} ${lerp(1950,50,u)} v150" ${STR(7,'#E6DCFF')} opacity=".55"/>`});
  if(IC(t,[UCK[1],UCK[1]+.5]))h+=halka(t,UCK[1],1480,620,'#FFF3B0',330,.45);
  if(kz)h+=SIHIR(t)+KZAR(t)+(rid?'':KZON(t));
  h+=CUVY(t)+CUV2(t);
  if(IC(t,[wA(35,5)-.15,ELI])){const t1=wA(35,8)-.06,q=easeIO(RP(t,wA(35,5),t1)),q2=RP(t,t1,t1+.3)**2,x=lerp(110,-200,q),a=lerp(690,632,q)+60*Q(q*Math.PI)-160*q2;if(q2<1)h+=`<clipPath id="corK"><rect x="-900" y="${Yw(1400)}" width="2400" height="${1400-532}"/></clipPath><g clip-path="url(#corK)"><g transform="translate(${(x+10*Q(t*9)*(1-q)).toFixed(2)} ${Yw(a).toFixed(2)}) rotate(${(9*Q(t*7)*(1-q2)).toFixed(2)}) scale(${(1.1*(1-.3*q2)).toFixed(3)})"><path d="M0 44 C-66 -4 -44 -58 0 -26 C44 -58 66 -4 0 44Z" fill="#FF5A7A" ${STR(9)}/><path d="M-26 -18 q3 -12 14 -12" fill="none" ${STR(7,'#FFF')}/></g></g>`;h+=kiv(t,t1+.26,-200,560,14,['#FF9BB0','#FFE27A','#FFFFFF'],220,.55)}
  if(IC(t,[t3o,t3p])){const e=ELIP(t);h+=ST.trabzan()+(t>=PUT?gW(1330,0,1,0,CZR.hd('el')):'')+(t>ELI-.2?gW(e[0],e[1]-230,.9,0,CZR.kisi('elif',{kid:'m',golge:0,goz:t<sA(38)?.5:.34,agiz:t<sA(37)?'esne':t<sA(38)?'duz':'gul',bak:[-11,5],eL:t<sA(37)?[-46,-182]:undefined,ayak:(u=>u>0&&u<6?[u%2<1?26*Q(u%1*DI):0,u%2<1?0:26*Q(u%1*DI)]:undefined)(ELA(t))})):'')}
  if(IC(t,[t5,t5e])){h+=(A==='kopek'&&t<t5c?ZZZ(t,t5,KBU+.18,1850,330):'')+KBCZ(t)+gW(IC(t,[t5b,t5g])?-1800:-620,-16,1,0,ST.tabela(easeIO(RP(t,TBL[0],TBL[1]))));if(t>=t5g)h+=gW(0,0,.72,0,CZR.hd('ka'))}
  h+=DKUY(t)+(IC(t,[t7d,t7e])&&t>=UCK[1]?'':KUTZ(t))+DKLM(t)+KTDU(t);
  if(IC(t,[t7m,t7y]))h+=gW(-652,583,1,0,CZR.hd('nu',{isik:.35+.25*Q(t*4)}));
  if(IC(t,[t7s,t7t])){const q=YLKU(t),a=YLKA(t)*DI/180;h+=`<path d="M${540-Q(a)*58} ${Yw(560-CS(a)*58)} L${q[0]} ${Yw(q[1])}" ${STR(46)}/><path d="M${540-Q(a)*58} ${Yw(560-CS(a)*58)} L${q[0]} ${Yw(q[1])}" ${STR(24,'#E8485A')}/><circle cx="540" cy="${Yw(560)}" r="30" fill="#FFD23F" ${STR(11)}/>`}
  if(IC(t,[t7s,t7t]))h+=gW(930,22,1,0,CZR.hd('nu',{isik:.3+.2*Q(t*4)}));
  for(let i=0;i<5;i++)h+=MUHF(t,i,1);
  for(const a of FSL)if(IC(t,[a,a+1.8])){const k=KUTP(t);if(k)h+=SESD(t,a,a+1.6,k[0]+120*k[3],k[1]+110,1)}
  if(TRMV_(t))h+=gW(TRMX(t),TRMA,1,0,ST.tramArka(t)+(t<t7t?`<g transform="translate(-60 -572)">${CZR.hd('yu',{isik:.35+.25*Q(t*4),yes:1})}</g>`:''));
  if(IC(t,[t10,t10m],[t10n,t11]))h+=gW(CUVA,0,1,0,CZR.cuval({kip:.25*Q(t*1.9)}));
  if(IC(t,[t10m,t10n]))h+=gW(560,0,1,0,ST.tabure())+gW(560,112,1.2,0,CZR.kisi('noelc',COCUK(t,0)));
  if(IC(t,[t11c,t11u]))h+=[['kiz',-560,{l:1}],['amca',-250,{}],['teyze',60,{l:1}],['cocuk',330,{}],['nuri',640,{l:1,p:{terlik:1}}],['kiz',930,{l:1}],['amca',1230,{}],['teyze',1560,{l:1}]].map(q=>HLK(t,...q)).join('');
  h+=HD5(t);
  if(t>=t12-.001&&t<tSON)h+='';
  return h},
 props:(t,o)=>{let h='';
  if(t<t2)h+=YIG(t);
  if(KZT(t)&&KZRID(t))h+=KZON(t);
  if(IC(t,[t3,t3o]))h+=KRBN(t)+ST.bacaOn();
  if(IC(t,[t7d,t7e])&&t>=UCK[1])h+=KUTZ(t);
  if(TRMV_(t))h+=gW(TRMX(t),TRMA,1,0,ST.tramOn(t));
  if(IC(t,[t5c,t5g])&&t>=TPV){const u=RP(t,TPV,TPV+.95),d=track('D',t<t5d?t:t5d-.02),x=lerp(t5d>TPV?-850+78:1092+78,KBX-286,YVS(u));h+=gW(x,30+70*Math.abs(Q(u*9))*Math.pow(1-u,1.5),1,(x-200)*1.2,CZR.top())}
  if(IC(t,[YAK,YAK+.42])&&t<t9k){const p=YHV(t);h+=gW(p[0],p[1],lerp(.72,.3,p[2]),p[2]*360,`<g transform="translate(0 75)">${CZR.hd('yu',{isik:.9,yes:1})}</g>`)}
  if(IC(t,[t9k,t9l]))h+=KYL.map((x,i)=>ST.engel(x,i)).join('');
  if(IC(t,[KGT[0],KGT[1]])){const p=ZRFP(t);h+=`<circle cx="${p[0]}" cy="${Yw(p[1])}" r="${150*RP(t,KGT[0],KGT[0]+.5)*(1-RP(t,KGT[1]-.4,KGT[1]))}" fill="url(#crI)" opacity=".9"/>`+gW(p[0],p[1],RP(t,KGT[0],KGT[0]+.3),8*Q(t*3)*(1-RP(t,KGT[1]-.5,KGT[1])),`<g transform="translate(${52*easeIO(RP(t,KGT[1]-.55,KGT[1]))} ${-10*easeIO(RP(t,KGT[1]-.55,KGT[1]))})">${CZR.kagit()}</g>`)}
  if(IC(t,[t10m,t10n]))h+=ST.masa(t)+gW(560,112,1.2,0,CZR.kisi('noelc',COCUK(t,1)));
  if(IC(t,[t11c,t11u]))h+='';
  return `<g transform="${LTf(t)}">${h}${TOZK(t,['PA','T','PH','PN'])}</g>`+TUTCIZ(t)},
 fx:t=>{let w='';const A=setAt(t)[1];
  if(['bahce(0)','bahce(2)','kalkis','cati','kopek','sehir','pist','ada'].includes(A))w+=KARG(t,22);if(A==='ucus(1)'||A==='kayalik')w+=KARG(t,44,3,1.6);
  w+=KARSP(t);
  if(t<t1b+.4)w+=puf(t,CRP+.02,-330,70,250,'#FFFFFF','#CFE0FF')+kiv(t,CRP,-300,90,26,['#FFFFFF','#DCE9FF','#FFE27A'],980,.9)+puf(t,CRP+.27,330,250,230,'#FFFFFF','#CFE0FF')+kiv(t,CRP+.28,330,260,22,['#FFFFFF','#DCE9FF'],820,.9)+puf(t,CRP+1.14,CUV1,10,120,'#FFFFFF','#CFE0FF')+puf(t,CRP+1.12,KUT1,6,110,'#FFFFFF','#CFE0FF');
  if(t<t2)w+=puf(t,CKT+.04,655,70,210,'#FFFFFF','#CFE0FF')+kiv(t,CKT+.03,655,120,24,['#FFFFFF','#DCE9FF'],760,.9);
  if(t>=SPK0&&t<SPK0+2.4)for(const id of ['T','PA','PH','B'])w+=kiv(t,SAPT[id]+.2,track(id,t).x,{T:330,PA:345,PH:350,B:340}[id],10,['#8EF0A8','#FFE27A','#FFFFFF'],340,.6);
  if(IC(t,[LNC,t2c]))w+=KARB(t,LNC-.02,KNOK(LNC,-700,0)[0],20,14,150,1.1);
  if(IC(t,[t3,t3o]))w+=kiv(t,BAC+.58,540,318,26,['#FFFFFF','#E4EEFF','#FFFFFF'],520,.7)+kiv(t,BAC2+.56,404,318,22,['#FFFFFF','#E4EEFF','#FFFFFF'],480,.7)+kiv(t,KRB+.6,540,330,14,['#FFE46B','#E8B06A','#FFFFFF'],420,.7)+duman(t,KAY+.45,540,330,16,190,'#5A5068',1.1,220);
  if(IC(t,[t3o,t3p]))w+=[[0,1],[.42,.8],[.82,.8],[1.3,1]].map(([g,k])=>duman(t,DUS+g-.02,-470,90,12,170*k,'#6A6078',.9,60)).join('')+(t>PUT?PARL(t,1330,90,7,110):'')+kiv(t,PUT,1330,70,12,['#FFE27A','#FFFFFF'],300,.6);
  if(IC(t,[t5b,t5c])){w+=puf(t,HAP+.12,960+230,210,110,'#FFFFFF','#CFE0FF')+SESD(t,HAP+.1,HAP+.75,1180,200,1)+YAZ('HAPŞUUU!',Yw(455),120,'#FFE05A',t>=HAP+.05?back(RP(t,HAP+.05,HAP+.3))*(t<KBU-.102?1:0):0,1005,30)}
  if(IC(t,[t5c,t5g])){for(const a of [t5c+.28,t5c+.95,sA(52)+1.5,sA(52)+2.6])if(t<t5d)w+=SESD(t,a,a+.42,1390,470,-1)}
  if(IC(t,[t5g,t5e]))w+=kiv(t,TBL[1]-.05,-620,360,18,['#FFE27A','#FFFFFF','#FF9EC4'],460,.8)+(t>TBL[1]?N_(4,k=>{const u=(t*.45+k/4)%1;return `<path transform="translate(${330+60*Q(k*2+t)} ${Yw(760+u*170)}) scale(${.8*Q(u*DI)})" d="M0 12 C-34 -18 -20 -44 0 -22 C20 -44 34 -18 0 12Z" fill="#FF6F91" ${STR(7)}/>`}):'');
  for(let i=0;i<5;i++)w+=MUHF(t,i);
  if(IC(t,[TRB,TRB+1]))w+=(p=>puf(t,TRB,p[0],p[1],200,'#FFE27A','#FF8A3D'))(KNOK(t,-960,186));
  if(IC(t,[t7d,t7e]))w+=kiv(t,UCK[0],470,70,14,['#8EF0A8','#FFE27A','#FFFFFF'],420,.6);
  if(IC(t,[t7e,t8])){const k=Math.max(.01,back(RP(t,NIN[0],NIN[0]+.4))*(1-RP(t,NIN[1]-.2,NIN[1])));if(IC(t,[NIN[0],NIN[1]]))w+=gW(1210,660,1,0,ST.balon(520,380,`<g transform="scale(.95)">${ST.inek()}</g>`,k))}
  if(IC(t,[t9,t9k])){w+=kiv(t,KRP+1.2,track('PH',t).x+150,track('PH',t).y+300,16,['#8EF0A8','#FFFFFF','#CFF7A8'],420,.8)+kiv(t,YAK+.42,track('D',Math.min(t,YAK+.42)).x+62,track('D',Math.min(t,YAK+.42)).y+96,12,['#8EF0A8','#FFFFFF'],380,.6)}
  if(IC(t,[t9k,t9l]))w+=halka(t,FNY,FNR_X,1000,'#FFF3B0',900,.7)+kiv(t,FNY,FNR_X,1000,26,['#FFE27A','#FFFFFF'],900,.9);
  if(IC(t,[t10,t10m]))w+=kiv(t,KTA[1]-.1,KUTA,230,24,['#FFE27A','#FFFFFF','#FFC83A'],620,.9);
  if(IC(t,[t10n,t11]))w+=[0,1,2,3,4,5].map(i=>{const p=KNOK(t,-370+i*160,200);return halka(t,YNI(i)+.02,p[0],p[1],'#FFF3B0',170,.5)+kiv(t,YNI(i)+.03,p[0],p[1],12,['#FFE27A','#FFFFFF'],380,.7)}).join('')+(t>YNS?PARL(t,KZA,360,26,1050):'');
  if(IC(t,[t11b,t12]))w+=kiv(t,ACL[1]-.2,HDY,220,30,['#FFE27A','#FFFFFF','#FF8AA0','#7FD0F5'],820,1)+(t>ACL[1]&&t<t12g?PARL(t,HDY,170,9,330):'')+kiv(t,SCD+.84,160,24,16,['#FFFFFF','#E4EEFF'],430,.6)+SAYI(t)+GOZY(t,'PN',wA(142,3),eA(142)+.6)+kiv(t,t11s+.35,490,420,12,['#FF8AA0','#FF6F91','#FFFFFF'],300,.9);
  if(t>=t12)w+=kiv(t,CHP+.02,200,340,18,['#FFE27A','#FFFFFF','#8EF0A8'],560,.8)+YAZ('HAPŞUU!',Yw(462),84,'#FFE05A',t>=CHP?back(RP(t,CHP,CHP+.25))*(1-RP(t,CHP+1.0,CHP+1.2)):0,-130,24);
  return `<g transform="${LTf(t)}">${w}</g>`},
 front:t=>'',
 overlay:(T,t)=>{let h=ROZ(t);
  if(IC(t,[t2c+.04,sA(24)-.06])){const u=t-t2c-.04,b=sA(24)-.06,c=1-.97*easeIO(RP(t,b-.16,b)),k=YAY(RP(u,.0,.3))*c,k2=YAY(RP(u,.14,.44))*c;h+=`<g text-anchor="middle" font-family="LG" stroke="#1A1440" paint-order="stroke" stroke-linejoin="round"><g transform="translate(540 985) rotate(-2) scale(${Math.max(.01,k)})"><text font-size="146" stroke-width="46" fill="#FFFFFF">NOEL BABA'NIN</text></g><g transform="translate(540 1142) rotate(-2) scale(${Math.max(.01,k2)})"><text font-size="186" stroke-width="52" fill="#FFC83A">ÇIRAKLARI</text></g></g>`}
  if(t>=tSON){const u=t-tSON;h+=`<rect x="-430" y="830" width="1940" height="1100" fill="#141640"/>`+N_(44,k=>{const y=(R_(k+30)*1100+u*(26+30*R_(k)))%1100;return `<circle cx="${-400+R_(k)*1880+Q(u+k)*14}" cy="${840+y}" r="${3+R_(k+7)*6}" fill="#E6EEFF" opacity="${.55+.35*R_(k+3)}"/>`});
   const ac=easeIO(RP(u,.35,.8)),nb=1+.02*Q(u*4);h+=`<g transform="translate(540 1420) scale(${YAY(RP(u,.05,.4))*1.28*nb})"><circle cy="-170" r="300" fill="url(#crI)" opacity=".8"/>${CZR.cuval({kip:.4*Q(u*9)*Math.max(0,Q(u*1.9))})}${SKGZ(u,ac)}</g>`;
   h+=YAZ('ÇUVALIN İÇİNDE KİM VAR?',1590,104,'#FFFFFF',YAY(RP(u,1.0,1.35)))+((k)=>k>0?`<g transform="translate(540 1706) scale(${k})" text-anchor="middle"><rect x="-262" y="-58" width="524" height="92" rx="28" fill="#FFD23F"/><text y="7" font-family="PP" font-size="50" fill="#2A1450">DEVAM EDECEK</text></g>`:'')(YAY(RP(u,1.7,2.05)))+((k)=>k>0?`<g transform="translate(540 1836) scale(${k})" text-anchor="middle"><text font-family="PP" font-size="44" fill="#FFFFFF">Abone ol, tahminini yoruma yaz!</text></g>`:'')(YAY(RP(u,2.5,2.85)))}
  return h},
 noCap:t=>t>=tSON,shakes:[[CRP,20],[CRP+.27,12],[CKT,10],[LNC+.1,8],[HAP+.1,10],[t5c+.28,14],[t5c+.95,12],[TRB,18],[UCK[1],8],[t9k+.5,8],[KYS[0]+.5,14],[KTA[1],8],[ACL[1]-.1,10],[SIF,10],[CHP,12]],qaAllow:(t,id,k)=>true};
/* çuvalın ağzındaki gözler (son an ve kapanış kartı) */
function SKGZ(u,ac){if(ac<=0)return '';const kp=(u>2.15&&u<2.27)||(u>3.6&&u<3.72)?.08:1,r=Math.min(1,ac/.22);return `<g transform="translate(0 -252) scale(${.9+.1*r} ${Math.max(.02,r)}) translate(0 -60)"><path d="M-46 60 L${-46-44*ac} 4 H${46+44*ac} L46 60Z" fill="#96623F" ${STR(10)}/><ellipse rx="${46+46*ac}" ry="${10+50*ac}" fill="#A9714A" ${STR(10)}/><ellipse cy="2" rx="${34+42*ac}" ry="${4+42*ac}" fill="#22102A" ${STR(7)}/>${[-1,1].map(q=>`<g transform="translate(${q*27} ${6}) scale(1 ${Math.max(.05,ac*kp)})"><ellipse rx="19" ry="23" fill="#FFF3B0"/><circle cx="${Q(u*1.2)*6}" cy="3" r="10.5" fill="#1B1B1F"/><circle cx="${Q(u*1.2)*6+4}" cy="-2" r="3.4" fill="#FFF"/></g>`).join('')}</g>`}

/* ---------- küçük oyunlar: Noel Baba, Fıstık, Mırmır ---------- */
const HOY=[[sA(3),1.5],[wA(41,8)-.1,.9],[sA(69),1.6],[wA(84,5),1],[sA(128),1.7],[wA(148,7)-.05,1.8],[eA(141)+.3,.8]];
const NOELX=(t,q)=>{const sk=SRKT(t);if(t>TRS&&t<t6k){const n0=easeIO(RP(t,TRS,TRS+.3));/* 360° dönüşten sonra da külah düz durur *//* baş aşağı: külah ve çanı yüze değil, başının ötesine sarkar */const ayar=(ad,f)=>{let v_;Object.defineProperty(q,ad,{configurable:true,enumerable:true,get:()=>v_,set:v=>{v_=f(v)}})};/* noel.js bu iki değeri sonra yazar */ayar('kulah',v=>[lerp(lerp(v[0],3*Q(t*1.9),n0),-80+5*Q(t*2.3),sk),lerp(lerp(v[1],2*Q(t*1.9+.8),n0),-30+3*Q(t*1.9+.6),sk)]);ayar('cana',v=>lerp(lerp(v,6*Q(t*2.7),n0),180+9*Q(t*2.7),sk))}q.gul=Math.max(0,...HOY.map(([a,d])=>IC(t,[a-.1,a+d+.3])?Math.min(RP(t,a-.1,a+.1),1-RP(t,a+d,a+d+.3)):0));
 const c=CANV(t);q.can=c.length?c.reduce((a,b)=>a+b,0)/c.length:1;
 q.kar=t<t2?1-.55*RP(t,t1b,t1b+4)-.45*RP(t,sA(13),sA(15)):0;q.is=t>=KAY+.3&&t<t5?1-.6*RP(t,t3p,t4):0;q.bur=Math.max(t<t2?.7-.5*RP(t,t1b,t2):0,t>=t10&&t<t10n+20?.45:0);
 q.yas=t>=sA(119)&&t<t10m?RP(t,sA(119)+.6,sA(119)+1.4):t>=sA(141)&&t<t11g?RP(t,wA(141,8),wA(141,8)+.9)*(1-RP(t,t11s+.5,t11s+1.4)):0};
const HAVT=[wA(53,2)-.35,sA(78)-.5,YAK-.35,t11+1.2];
const FISTIK=(t,p,d)=>{const k=d.S||1;let e='';const bx=p.bas.x,by=-183+p.bas.y-3*(p.nef||0);
 if(t>=t2)e+=`<g transform="translate(${bx} ${by}) rotate(${p.bas.rot}) translate(${p.bas.yaw*9} -66) scale(.74)">${CZR.boynuz()}</g>`;
 const ag=h=>`<g transform="translate(${bx} ${by}) rotate(${p.bas.rot}) translate(${14+p.bas.yaw*16} 62)">${h}</g>`;
 if(t>=t5c&&t<TPV){p.agiz='w';p.dil=0;e+=ag(`<g transform="scale(${.74/k})">${CZR.top()}</g>`)}
 if(t>=YAK+.42&&t<t9l){p.agiz='w';p.dil=0;e+=ag(`<g transform="translate(8 113) scale(${.3/k})">${CZR.hd('yu',{isik:.9,yes:1})}</g>`)}
 for(const a of HAVT)if(IC(t,[a,a+.3])){p.agiz='hav';p.ag=Q((t-a)/.3*DI);p.bas.y-=8*p.ag}
 if(IC(t,[sA(18)+.2,sA(18)+1.2])){const u=FST.dalga(t,sA(18)+.2,22,5);p.bas.rot+=12*u;p.kul[0][0]+=22*u;p.kul[1][0]-=22*u}
 p.ek=(p.ek||'')+e};
const KSES=[CRP+.3,CKT,SPK0,LNC,BAC,KAY,DUS,HAP,TRB,UCK[1],YAK,KYS[0],KTA[1],ACL[1],SIF,CHP];
const MIRMIR=(t,p,c)=>{const N=MRM.nefes(t),Ng=MRM.nefes(t-.22),D=MRM.dalga;p.nef=N;p.bas.y+=2-2.5*(Ng-.5);p.bas.rot+=1.3*Q(t*.9);p.kul=[4*Ng,4*Ng];for(const a of KSES){const q=D(t,a,34,8.5)*24;p.kul[0]+=q;p.kul[1]-=q*.6;p.bas.y-=Math.abs(D(t,a,12,9))*5;p.bas.rot+=D(t,a+.03,20,7)*2.6}
 if(p.goz[0]<.1){const [b,pa]=MRM.bal(t,KSES);p.bal=b;p.pat=pa;p.agiz='o';p.ag=1-N}
 p.kuy=MRM.kuyruk(t,{A:.5,w:1.7,v:KSES.map(a=>[a+.02,.25])});
 if(t>=t12){p.agiz='gul';p.bal=0}};
