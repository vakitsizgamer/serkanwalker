/* KARDAN ADAMIN BURNU — konuşmasız. Fıstık havuç burnu kapar (×2) → Pofi acı biber takar → Fıstık ateş püskürtür, kardan adam erir →
   saçaktaki kar gevşeyip Pofi'nin üstüne iner → yeni kardan adam Pofi olur → Fıstık yine buruna bakar (döngü). */
const SX=530,NA=352,NX=SX+14,DX=724,TX=962,BKX=418;/* kardan adam x, burun yüksekliği, burun merkezi, köpek, Pıtır, sepet */
const FIRE=[17.0,19.0],FALL=21.35,HITS=21.72;
const CAST={P:{rig:'pofi',x:205,amp:'P'},T:{rig:'pitir',x:TX,amp:'T'},D:{rig:'dog',x:DX},N:{rig:'dino',x:950,y:410,hidden:t=>t>22.6&&t<26.95},C:{rig:'cat',x:530,y:604}};
/* köpek kapışı: hazırlık → sıçra → kap → in. j = kapma anı, X = kapmadaki köpek x'i, H = yükseklik */
const snatch=(j,X,H,X1)=>[{t:j-.55,act:'nod',mouth:'pant'},{t:j-.24,x:X,dur:.24,move:'lin',y:H,mouth:'open',face:'L'},{t:j+.03,x:X1,dur:.3,move:'lin'},{t:j+.34,act:'land'}];
const sy=(j,H)=>[{t:j-.24,y:H,dur:.24,move:'rise'},{t:j+.03,y:0,dur:.3,move:'fall'}];
const sn=(j,X,H,X1)=>[...snatch(j,X,H,X1).map(e=>{const q={...e};delete q.y;return q}),...sy(j,H)];
const J1=.52,J2=7.15,J3=13.75,J4=29.35,DH=305;
const chew=(a,b)=>{const r=[];for(let t=a,i=0;t<b;t+=.16,i++)r.push({t:+t.toFixed(2),mouth:i%2?'w':'growl'});return r};
const TL={
 P:[{t:0,emo:'proud',x:205},{t:.5,emo:'shock',act:'recoil'},{t:1.35,emo:'confusion'},{t:2.9,emo:'anger',look:'D'},{t:3.25,look:'SPK',emo:'focus'},{t:3.5,x:238,dur:.4},{t:3.45,bend:8},{t:4.1,bend:0},{t:5.35,emo:'happy',act:'nod'},{t:5.6,x:205,dur:.4},
  {t:6.2,emo:'excited',look:'T',H:'up'},{t:7.22,look:'SPK',emo:'shock',H:'rest',act:'flinch'},{t:8.1,emo:'anger',look:'D',act:'stomp'},{t:8.6,act:'stomp'},{t:9.1,emo:'suspicion',look:'SPK'},{t:9.3,bend:8},{t:9.95,bend:0},{t:10.1,emo:'mischief'},{t:10.95,x:238,dur:.4},{t:12.35,emo:'mischief',x:205,dur:.4},{t:12.75,look:[330,820],emo:'curiosity'},
  {t:13.8,look:'SPK',emo:'mischief'},{t:15.9,emo:'happy'},{t:17.05,emo:'shock',act:'flinch',look:'SM'},{t:17.6,emo:'fear',x:186,dur:.4},{t:19.3,x:205,dur:.4,emo:'surprise',look:'PUD'},{t:19.95,emo:'sad',act:'sigh'},{t:20.72,look:[215,800],emo:'curiosity'},{t:21.36,emo:'shock'},{t:HITS,act:'land'},{t:22.2,emo:'deadpan',look:'CAM'},{t:23.2,look:'SPK',emo:'confusion'},{t:24.52,act:'land',emo:'surprise'},{t:25.0,emo:'suspicion'},{t:26.3,act:'flinch',emo:'deadpan'},{t:26.7,look:'CAM'},{t:27.75,look:'D',emo:'suspicion'},{t:28.3,emo:'nervous'},{t:28.85,emo:'fear'},{t:J4,emo:'shock'}],
 T:[{t:0,emo:'happy',H:'up'},{t:.55,emo:'surprise',H:'rest',act:'hop'},{t:1.7,emo:'curiosity'},{t:2.2,emo:'happy',act:'bounce'},{t:6.2,emo:'excited',look:'P',act:'bounce',H:'up'},{t:7.2,look:'SPK',emo:'surprise',H:'rest'},{t:8.1,emo:'nervous',look:'P'},{t:9.2,look:'SPK',emo:'curiosity'},{t:14.5,emo:'curiosity'},{t:15.75,emo:'awe',look:'D'},{t:16.15,emo:'fear',x:976,dur:.4,act:'flinch'},{t:17.05,emo:'shock'},{t:19.0,emo:'awe',look:'SM'},{t:19.4,look:'P'},
  {t:22.58,x:700,dur:.01,move:'slide',emo:'surprise',look:'P'},{t:22.95,emo:'mischief'},{t:23.2,look:'SPK',emo:'focus'},{t:23.95,act:'windup'},{t:24.5,emo:'excited',act:'hop'},{t:24.85,x:600,dur:.45,emo:'focus'},{t:26.35,emo:'excited',look:'P',H:'up',act:'bounce'},{t:26.95,x:930,dur:.01,move:'slide'},{t:27.0,H:'rest',emo:'happy',look:'D'},{t:28.6,emo:'nervous'},{t:J4,emo:'surprise',look:'SPK'}],
 D:[{t:0,emo:'happy',y:0,face:'L'},...sn(J1,640,DH,DX),{t:1.35,emo:'happy',face:'F'},...chew(1.5,2.6),{t:2.62,mouth:'pant',act:'bounce'},{t:3.0,face:'L'},...sn(J2,640,DH,DX),{t:7.6,face:'F'},...chew(7.7,8.5),{t:8.52,mouth:'pant',act:'bounce'},{t:9.2,face:'L'},{t:12.95,act:'bounce',emo:'excited'},...sn(J3,640,DH,DX),{t:14.35,face:'F',emo:'happy'},...chew(14.5,15.3),{t:15.32,mouth:'wavy',emo:'neutral'},{t:15.75,emo:'surprise',mouth:'O'},{t:16.1,act:'shiver',dur:.9},{t:16.75,mouth:'wavy',act:'windup'},{t:16.97,face:'L',mouth:'open',emo:'fear'},{t:19.05,mouth:'pant',emo:'relief',act:'sigh'},{t:19.6,face:'L',emo:'surprise',mouth:'O'},
  {t:22.5,x:1030,dur:.01,move:'slide'},{t:22.1,emo:'happy',mouth:'pant'},{t:26.95,x:560,dur:.01,move:'slide'},{t:26.96,x:510,dur:.75,emo:'excited'},{t:27.8,act:'bounce',dur:.8},...sn(J4,362,105,470)],
 N:[{t:0,emo:'happy'},{t:.6,emo:'surprise',act:'hop'},{t:1.6,emo:'happy'},{t:7.2,emo:'surprise',act:'hop'},{t:8.4,emo:'happy'},{t:16.2,emo:'surprise'},{t:17.1,emo:'fear',act:'flinch'},{t:19.2,emo:'surprise'},{t:20.5,emo:'happy'},{t:24.5,emo:'excited',act:'bounce'},{t:26.4,act:'bounce'},{t:27.6,emo:'happy'}],
 C:[{t:0,emo:'curiosity'},{t:3,emo:'neutral'},{t:17.0,emo:'surprise',act:'hop'},{t:18.2,emo:'happy'},{t:HITS,emo:'surprise',act:'hop'},{t:23,emo:'happy'}]};
const OBJ={SM:[SX,330],PUD:[SX,20]};
/* pencereler: A=Pofi+kardan adam, C=Fıstık+Pıtır, W=hepsi. Kenarlar karakter aralarına denk gelir */
const A={x:315,z:1.63,gs:1640,push:.015},C={x:874,z:2.02,gs:1600,push:.02},Wd={x:549,z:.92,gs:1620,push:.02};
const SHOTS=[{t:0,shot:'wide',fix:Wd},{t:1.4,shot:'two',tr:'cut',fix:C},{t:2.85,shot:'two',tr:'cut',fix:A},{t:6.1,shot:'wide',tr:'cut',fix:Wd},{t:9.0,shot:'close',on:'P',tr:'cut',fix:{x:240,z:2.05,gs:1560,push:.03}},{t:10.85,shot:'two',tr:'cut',fix:A},{t:12.85,shot:'wide',tr:'cut',fix:Wd},{t:14.4,shot:'two',tr:'cut',fix:C},{t:16.9,shot:'wide',tr:'cut',fix:Wd},{t:19.3,shot:'two',tr:'cut',fix:{...A,push:0}},{t:22.6,shot:'two',tr:'cut',fix:{x:432,z:1.25,gs:1640,push:0}},{t:26.95,shot:'two',tr:'cut',fix:{x:303,z:1.7,gs:1640,push:.03}}];
const Hd=(k,p)=>({o:k,who:null,k:1,...p});
const USTA={size:34,obj:(k,t)=>OPOS(k,t),noBlink:[[3,3.6],[6.9,7.8],[13.2,14.3],[16.9,19.2],[21,22.6],[28.4,30]],holds:[Hd('K1',{look:-1,rel:2.6,stay:.2}),
 {o:'K2',who:'P',hand:1,grip:'left',reach:3.45,grab:3.9,rel:5.2,out:.4,stay:.6,k:1},Hd('K2',{look:J2-.6,rel:8.4,stay:.1}),
 {o:'K3',who:'P',hand:1,grip:'left',reach:9.3,grab:9.75,rel:12.1,out:.4,stay:.5,k:1},Hd('K3',{look:12.9,rel:15.2,stay:.2}),
 {o:'H',who:'T',hand:0,grip:'top',reach:23.15,grab:23.55,rel:24.1,out:.35,stay:.3,k:1,toss:{T:.42}},
 {o:'K4',who:'T',hand:0,grip:'right',reach:25.2,grab:25.55,rel:26.3,out:.35,stay:.3,k:1}],points:[]};
/* ---- nesnelerin yolu (zamanın saf fonksiyonu) ---- */
const HEAD=t=>{const p=track('P',t),a=actsAt('P',t,1);return {x:p.x+a.dx,y:p.y+a.dy,sy:a.sy}};
const muz=(t)=>{const d=track('D',t),a=actsAt('D',t,-1),f=tkv('D','face',t,'F').v;return [d.x+a.dx+(f==='L'?-46:0),d.y+a.dy+46]};
const inMouth=(t,j)=>{const m=muz(t);const f=tkv('D','face',t,'F').v;return [m[0]-(f==='L'?20:0),m[1],f==='L'?.12:0]};
const PTH=(K,t)=>FZ.path(K,t);
function OPOS(k,t){const bk=[BKX,84];
 if(k==='K1')return t<J1?[NX,NA,.06]:inMouth(t,J1);
 if(k==='K2'){if(t<3.9)return [bk[0]-10,bk[1],-1.1];if(t<J2){const p=PTH([[3.9,bk[0]-10,bk[1]],[4.35,440,215],[4.85,478,NA+16],[5.1,NX,NA],[5.2,NX,NA]],t);return [...p,lerp(-1.1,.06,easeIO(clamp((t-3.95)/.6)))]}return inMouth(t,J2)}
 if(k==='K3'){if(t<9.75)return [bk[0]+10,bk[1],-1.25];if(t<J3){const p=PTH([[9.75,bk[0]+10,bk[1]],[10.25,440,205],[10.85,440,212],[11.35,470,NA+16],[11.8,NX,NA],[12.1,NX,NA]],t);return [...p,lerp(-1.25,.06,easeIO(clamp((t-10.9)/.6)))+(t>10.2&&t<10.85?.12*Math.sin((t-10.2)*20):0)]}return inMouth(t,J3)}
 if(k==='K4'){if(t<25.55)return [bk[0]-2,bk[1],-1.15];const h=HEAD(Math.max(t,26.3)),q=[h.x+8,h.y+150*h.sy];if(t<26.3){const p=PTH([[25.55,bk[0]-2,bk[1]],[25.85,410,190],[26.18,q[0]+22,152],[26.3,q[0],q[1]]],t);return [...p,lerp(-1.15,.05,easeIO(clamp((t-25.6)/.45)))]}return t<J4?[...q,.05]:inMouth(t,J4)}
 if(k==='H'){const top0=NA+72;if(t<17.7)return [SX-4,top0,-.05+snm(t)];if(t<23.55){const m=meltK(t);return [SX-4,lerp(top0,34,m),-.05-.12*m]}
  const T0=24.1,T=.42;const hs=[528,160];if(t<T0){const p=PTH([[23.55,SX-4,34],[23.9,540,96],[T0,hs[0],hs[1]]],t);return [...p,-.17+.3*clamp((t-23.55)/.5)]}
  const h=HEAD(Math.max(t,T0+T)),e=[h.x-2,h.y+349*h.sy+20];if(t<T0+T){const u=(t-T0)/T,g=2600;return [lerp(hs[0],e[0],u),lerp(hs[1],e[1],u)+.5*g*T*T*u*(1-u),-6.283*easeOut(u)*1+.1]}return [...e,.06]}
 return [0,0,0]}
const snm=t=>[J1,J2,J3].reduce((s,j)=>s+(t>=j?.09*Math.exp(-(t-j)*4)*Math.sin((t-j)*20):0),0);
const meltK=t=>easeIO(clamp((t-17.35)/1.65));
const LTf=t=>{const c=cam(t);return `translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`};
const Yw=a=>GY-a;
/* ---- çizimler ---- */
const LEAF={K1:-1,K2:4.95,K3:11.7,K4:26.15};const carrot=(k,t,s=1)=>{const [x,a,r]=OPOS(k,t),lf=t<LEAF[k];return `<g transform="translate(${x} ${Yw(a)}) rotate(${r*180/PI}) scale(${s})" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${k==='K3'?`${lf?'<path d="M-26 0 q-16 -4 -20 -20" fill="none" stroke-width="13"/><path d="M-26 0 q-16 -4 -20 -20" fill="none" stroke="#3FB35A" stroke-width="6"/>':''}<path d="M-28 -17 Q-6 -26 18 -18 Q52 -8 74 14 Q40 24 4 18 Q-22 16 -30 6Z" fill="url(#kBb)"/><path d="M-14 -11 Q12 -16 32 -6" stroke="#FFB0A5" stroke-width="5" fill="none"/>`:`${lf?'<path d="M-26 -4 q-20 -16 -30 -10 M-26 0 h-26 M-26 5 q-18 12 -28 8" stroke-width="11" fill="none"/><path d="M-26 -4 q-20 -16 -30 -10 M-26 0 h-26 M-26 5 q-18 12 -28 8" stroke="#4FC26A" stroke-width="5.5" fill="none"/>':''}<path d="M-28 -16 Q-8 -22 10 -16 L70 -2 Q76 2 70 5 L10 17 Q-10 22 -28 15 Q-34 0 -28 -16Z" fill="url(#kHv)"/><path d="M-10 -17 q5 9 0 15 M18 -13 q4 6 1 11 M38 -8 q3 4 0 8" stroke-width="3.5" fill="none"/>`}</g>`};
const hat=(t)=>{const [x,a,r]=OPOS('H',t);return `<g transform="translate(${x} ${Yw(a)}) rotate(${r*180/PI})" stroke="${INK}" stroke-width="7" stroke-linejoin="round"><path d="M-46 -42 Q0 -52 46 -42 L40 22 H-40Z" fill="url(#kHt)"/><path d="M-42 4 L42 4 L40 24 H-40Z" fill="#FF5A5A" stroke-width="5"/><rect x="-72" y="20" width="144" height="17" rx="8" fill="url(#kHt)"/><path d="M-30 -32 V-6" stroke="#7D84A8" stroke-width="7" stroke-linecap="round"/></g>`};
const scarf=(x,a,w,t)=>`<g transform="translate(${x} ${Yw(a)})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M${w*.35} 6 q${16+4*Math.sin(t*3)} 34 ${8+7*Math.sin(t*3)} 74 l30 -6 q4 -40 -10 -70Z" fill="#4FA8FF"/><path d="M${-w} -12 Q0 10 ${w} -12 L${w} 12 Q0 36 ${-w} 12Z" fill="#4FA8FF"/><path d="M${-w*.5} 0 v22 M0 4 v22 M${w*.5} 0 v22" stroke="#FFD23F" stroke-width="9"/></g>`;
function snowman(t){const m=meltK(t),w=snm(t)*180/PI,lean=w*.7;let h='';const pd=clamp((t-17.6)/1.5);
 if(pd>0)h+=`<ellipse cx="${SX}" cy="${Yw(2)}" rx="${132*easeOut(pd)}" ry="${23*easeOut(pd)}" fill="#7CC8F5" stroke="${INK}" stroke-width="6"/><path d="M${SX-70*pd} ${Yw(8)} q40 -10 80 -4" stroke="#FFF" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 else h+=`<ellipse cx="${SX}" cy="${Yw(-4)}" rx="118" ry="18" fill="#0A0C18" opacity=".28"/>`;
 if(m<.985){const q=1-m,b=(cy,r,j)=>{const wob=m>0&&m<1?Math.sin(t*22+j)*3:0;return `<ellipse cx="${SX+wob}" cy="${Yw(cy*lerp(1,.12,m))}" rx="${r*lerp(1,1.12,sn_(m*PI))*lerp(1,.55,m*m)}" ry="${r*.95*q+3}" fill="url(#kSn)" stroke="${INK}" stroke-width="7"/>`};
  h+=`<g transform="rotate(${lean} ${SX} ${Yw(0)})">`+b(92,104,1);
  if(m<.7)h+=`<g opacity="${1}">${[-1,1].map(s=>`<path d="M${SX+s*70} ${Yw(235*lerp(1,.2,m))} q${s*34} -30 ${s*62} -34 m${s*-22} 6 l${s*8} -26" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M${SX+s*70} ${Yw(235*lerp(1,.2,m))} q${s*34} -30 ${s*62} -34 m${s*-22} 6 l${s*8} -26" stroke="#A9632F" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  h+=b(228,78,2);if(m<.75){const k=lerp(1,.15,m);h+=[256,218].map(a=>`<circle cx="${SX+4}" cy="${Yw(a*k)}" r="9" fill="#2B2F45" stroke="${INK}" stroke-width="3"/>`).join('')}
  h+=b(350,66,3);{const k=lerp(1,.12,m),a=350*k;const sad=t>17.05;h+=`<circle cx="${SX-20}" cy="${Yw(a+24*(1-m))}" r="${sad?11:9}" fill="${INK}"/><circle cx="${SX+30}" cy="${Yw(a+24*(1-m))}" r="${sad?11:9}" fill="${INK}"/><circle cx="${SX-23}" cy="${Yw(a+28*(1-m))}" r="3.4" fill="#FFF"/><circle cx="${SX+27}" cy="${Yw(a+28*(1-m))}" r="3.4" fill="#FFF"/>`;h+=sad?`<ellipse cx="${SX+6}" cy="${Yw(a-28*(1-m))}" rx="10" ry="${11*(1-m)+2}" fill="${INK}"/>`:`<path d="M${SX-20} ${Yw(326)} q26 22 52 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  h+=`</g>`}
 h+=t<17.4?`<g transform="rotate(${lean} ${SX} ${Yw(0)})">${scarf(SX+2,292,58,t)}</g>`:'';
 if(t>=17.4)h+=scarf(SX+lerp(2,46,m),lerp(292,16,m),lerp(58,44,m),m>.98?0:t);
 return h}
const basket=t=>{const bump=[3.9,9.75,25.55].reduce((s,j)=>s+B(t,j,4,30,7),0);return `<g transform="translate(${BKX} ${Yw(-14)}) rotate(${bump})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"><ellipse cx="0" cy="4" rx="58" ry="10" fill="#0A0C18" opacity=".25" stroke="none"/>`};
const basketF=`<path d="M-46 -72 H46 L36 0 H-36Z" fill="url(#kBs)"/><path d="M-42 -48 H42 M-39 -24 H39 M-18 -70 L-14 -2 M4 -70 L4 -2 M26 -70 L22 -2" stroke="#8A5526" stroke-width="4"/><rect x="-54" y="-82" width="108" height="17" rx="8" fill="url(#kBs)"/></g>`;
const chewS=(t,a,b)=>t<a?1:Math.max(0,1-Math.floor((t-a)/((b-a)/4)+.2)*.25);
function fire(t){const u=clamp((t-FIRE[0])/.18)*(1-clamp((t-FIRE[1]+.2)/.2));if(u<=0)return '';const [x,a]=muz(t);const N=17,P_=[];for(let i=0;i<N;i++){const v=(t*2.1+i/N)%1,x1=x-14-v*265*u,y1=Yw(a+6+v*120+Math.sin(i*5.3+t*7)*30*v),q=(13+50*Math.pow(v,.8))*(1-.45*Math.pow(v,5))*(v>.8?1-(v-.8)*3:1);P_.push([x1,y1,q,-158+Math.sin(t*11+i*2)*16+(i%3-1)*14*v])}
 const tear=(p,k,o)=>{const q=p[2]*k+o;return `<path transform="translate(${p[0]} ${p[1]}) rotate(${p[3]})" d="M${2.3*p[2]*k+o*1.6} 0 Q${q*1.0} ${-q*.95} 0 ${-q} A${q} ${q} 0 1 0 0 ${q} Q${q*1.0} ${q*.95} ${2.3*p[2]*k+o*1.6} 0Z"/>`};
 let h='';for(const [k,o,c] of [[1,6,INK],[1,0,'#FF4F26'],[.74,0,'#FF9428'],[.46,0,'#FFE05A']])h+=`<g fill="${c}">${P_.map(p=>tear(p,k,o)).join('')}</g>`;
 h+=`<g fill="${INK}"><circle cx="${x-10}" cy="${Yw(a+2)}" r="19"/></g><circle cx="${x-10}" cy="${Yw(a+2)}" r="13" fill="#FFF3B0"/>`;return h}
const steam=(x,a,t,t0,t1,n,c)=>{let h='';for(let i=0;i<n;i++){const s=t0+i*(t1-t0)/n,u=(t-s)/.8;if(u<=0||u>=1)continue;const d=i%2?1:-1;h+=`<circle cx="${x+d*(c+u*62)}" cy="${Yw(a+u*70)}" r="${(9+u*22)}" fill="#FFF" stroke="${INK}" stroke-width="4" opacity="${1-u}"/>`}return h};
const puff=(t,t0,x,a,n,R,d=.6)=>{const u=(t-t0)/d;if(u<0||u>1)return '';let p1='',p2='';for(let i=0;i<n;i++){const an=(i*2.4)%(2*PI),r=R*easeOut(u)*(.35+.75*RND2(i+3)),q=R*(.2+.16*RND2(i+8))*(1-u*.7),c=`cx="${x+Math.cos(an)*r}" cy="${Yw(a+Math.sin(an)*r*.62+u*(1-u)*50)}"`;p1+=`<circle ${c} r="${q+4}"/>`;p2+=`<circle ${c} r="${q}"/>`}return `<g opacity="${clamp((1-u)*2.2)}"><g fill="#8FBBE8">${p1}</g><g fill="#FFF">${p2}</g></g>`};
const star=(t,t0,x,a)=>{const u=(t-t0)/.35;if(u<0||u>1)return '';let h='';for(let i=0;i<7;i++){const an=i/7*2*PI,r0=34+60*easeOut(u),r1=r0+30*(1-u);h+=`<path d="M${x+Math.cos(an)*r0} ${Yw(a+Math.sin(an)*r0)} L${x+Math.cos(an)*r1} ${Yw(a+Math.sin(an)*r1)}" stroke="#FFD23F" stroke-width="9" stroke-linecap="round" opacity="${1-u*u}"/>`}return h};
const crumbs=(t,a,b,col)=>{let h='';for(let i=0;i<14;i++){const s=a+i*(b-a)/14,u=(t-s)/.5;if(u<0||u>1)continue;const d=RND2(i)*2-1;const m=muz(s);h+=`<rect x="${m[0]+d*70*u-5}" y="${Yw(m[1]+60*u-150*u*u)}" width="10" height="9" rx="3" transform="rotate(${u*200} ${m[0]+d*70*u} ${Yw(m[1]+60*u-150*u*u)})" fill="${col}" stroke="${INK}" stroke-width="3"/>`}return h};
/* Pofi kar altında: yalnız renk karla kaplanır; göz/ağız/oran rig'in kendisi */
function snowPofi(t){const e=$('slot_P');if(t<HITS)return '';e.innerHTML=e.innerHTML.replace(/#3EC7B6/gi,'#F4FAFF').replace(/#2DA594/gi,'#BFDcf5');return ''}
const snowCap=t=>{if(t<HITS)return '';const h=HEAD(t),e=emoAt('P',t);return `<g transform="translate(${h.x} ${Yw(h.y)}) rotate(${e.lean*Math.sign(gazeAt('P',t,POSC)[0]-540||1)*0}) scale(1 ${h.sy})" stroke="${INK}" stroke-width="7" stroke-linejoin="round"><path d="M-112 -268 Q-96 -372 6 -374 Q104 -372 118 -264 Q96 -238 76 -262 Q52 -286 30 -268 Q4 -250 -20 -272 Q-46 -290 -64 -262 Q-88 -240 -112 -268Z" fill="url(#kSn)"/><path d="M-60 -330 Q-30 -352 10 -350" stroke="#FFF" stroke-width="10" fill="none" stroke-linecap="round"/></g>`};
const slabY=t=>t<20.3?0:t<FALL?(6*easeIO(clamp((t-20.3)/1))+(t>20.9?3*Math.sin(t*60):0)):.5*7000*(t-FALL)**2+6;
const drops=t=>{let h='';for(const s of [19.75,20.1,20.45,20.8,21.05]){const u=t-s;if(u<0||u>.42)continue;const y=Math.min(470,.5*5200*u*u);h+=`<path transform="translate(${215+(s*37%5)*5} ${Yw(808)+y})" d="M0 -14 Q11 3 0 9 Q-11 3 0 -14Z" fill="#7CC8F5" stroke="${INK}" stroke-width="4"/>`}return h};
const SCENE={noCap:()=>true,
 room:t=>KAR.room(t,cam(t).x,{slab:t<FALL?slabY(t):null})+snowman(t),
 props:t=>{const dg=$('slotD'),r=clamp((t-15.7)/.7)*(1-clamp((t-19.0)/.8));dg.style.filter=r>.01?`hue-rotate(${-38*r}deg) saturate(${1+.9*r})`:'';snowPofi(t);{const sc=$('stageChars'),T_=$('slotT');if(t>26.95){if(sc.lastChild!==dg)sc.appendChild(dg)}else if(dg.nextSibling!==T_)sc.insertBefore(dg,T_)}
  const inS=(k,a,b)=>t>=a&&t<b;let o='';
  let bk=basket(t)+`</g>`;const inB=[];if(t<3.9)inB.push('K2');if(t<9.75)inB.push('K3');if(t<25.55)inB.push('K4');
  o+=(t<17.7||t<24.52?hat(t):'');
  if(t<2.7)o+=carrot('K1',t,chewS(t,1.6,2.6));if(t>=3.9&&t<8.6)o+=carrot('K2',t,chewS(t,7.8,8.5));if(t>=9.75&&t<15.35)o+=carrot('K3',t,chewS(t,14.6,15.3));
  o+=snowCap(t)+(t>=24.52?hat(t):'')+(t>=25.55?carrot('K4',t,.95):'');
  o+=inB.map(k=>carrot(k,t)).join('')+basket(t)+basketF;if(t>=FALL&&t<HITS)o+=KAR.slab(slabY(t));
  return `<g transform="${LTf(t)}">${o}</g>`+frontHands(t)},
 fx:t=>`<g transform="${LTf(t)}">${fire(t)}${steam(track('D',t).x,150,t,15.9,17.0,10,38)}${steam(SX,90,t,17.5,20.0,14,30)}${steam(DX-40,60,t,19.0,20.2,5,10)}${[J1,J2,J3].map(j=>star(t,j,NX+44,NA)+puff(t,j,SX,NA+20,6,70,.4)).join('')}${[J1,J2,J3].map(j=>puff(t,j+.33,DX,4,7,70,.4)).join('')}${crumbs(t,1.55,2.6,'#FF9A3C')}${crumbs(t,7.75,8.5,'#FF9A3C')}${crumbs(t,14.55,15.3,'#E8313A')}${drops(t)}${puff(t,HITS,210,190,16,250,.75)}${puff(t,HITS+.05,210,30,12,260,.6)}${puff(t,24.52,205,370,8,80,.4)}${star(t,26.3,240,150)}${star(t,J4,290,150)}</g>${KAR.flakes(t)}`,
 front:t=>KAR.front(t,cam(t).x),shakes:[[J1,5],[J2,5],[J3,5],[HITS,16],[17.05,7]],
 qaAllow:(t,id,k)=>k==='overlap'&&(id.includes('C')||id.includes('N'))};
