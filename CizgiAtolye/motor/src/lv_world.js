/* ===================== OYUN DÜNYALARI (2B) ===================== */
const kpx=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const u=easeIO((t-K[i][0])/(K[i+1][0]-K[i][0]));return lerp(K[i][1],K[i+1][1],u)}return K[K.length-1][1]};
const isMov=(t,K)=>{for(let i=0;i<K.length-1;i++)if(t>=K[i][0]&&t<K[i+1][0]&&K[i][1]!==K[i+1][1])return 1;return 0};
function act2(o){return o}
/* dünya → ekran aktör */
function A2(X,Y,scl=1,extra={}){const p=S2(X,Y),g=S2(X,extra.gyY||0);return Object.assign({x:p[0],y:p[1],s:C2.k*scl,gy:g[1],vis:p[0]>-400&&p[0]<2320},extra)}
/* ---- piksel/blok çizim yardımcıları ---- */
function blk(X,Y,s,fill,top){return box3(X,Y,-s/2,s,s,s,fill,top||shade(fill,1.2))}
function coin(X,Y,t,i){const [x,y]=S2(X,Y);const sq=Math.abs(Math.cos(t*4+i));return `<ellipse cx="${x}" cy="${y}" rx="${26*C2.k*Math.max(.15,sq)}" ry="${30*C2.k}" fill="#FFD23F" stroke="${INK}" stroke-width="${5*C2.k}"/>`}
function sky(c1,c2){return `<defs><linearGradient id="skyL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-300" y="-300" width="2600" height="1700" fill="url(#skyL)"/>`}
function pixCloud(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h40 v-20 h40 v-20 h60 v20 h40 v20 h40 v40 h-220Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/></g>`}
/* ---- taçlı mor canavar ---- */
function monSVG(t,o={}){const cute=o.cute||0,cry=o.cry||0;const by=Math.sin(t*3)*8;return `<g stroke="${INK}" stroke-width="10" stroke-linejoin="round"><path d="M-260 0 Q-300 -420 0 -460 Q300 -420 260 0Z" fill="#7B3FC4" transform="translate(0 ${by})"/><path d="M-260 0 L-200 -60 L-140 0 L-80 -60 L-20 0 L40 -60 L100 0 L160 -60 L220 0Z" fill="#7B3FC4" stroke-width="8"/><ellipse cx="-90" cy="${-300+by}" rx="${cute?62:52}" ry="${cute?70:46}" fill="#FFF"/><ellipse cx="90" cy="${-300+by}" rx="${cute?62:52}" ry="${cute?70:46}" fill="#FFF"/><circle cx="-80" cy="${-292+by}" r="${cute?34:22}" fill="#1B1B26"/><circle cx="100" cy="${-292+by}" r="${cute?34:22}" fill="#1B1B26"/>${cute?`<circle cx="-70" cy="${-305+by}" r="10" fill="#FFF" stroke="none"/><circle cx="110" cy="${-305+by}" r="10" fill="#FFF" stroke="none"/>`:''}${cute?'':`<path d="M-150 ${-370+by} L-40 ${-330+by} M150 ${-370+by} L40 ${-330+by}" stroke-width="16"/>`}<path d="${cute?`M-70 ${-180+by} Q0 ${-140+by} 70 ${-180+by}`:`M-140 ${-190+by} Q0 ${-80+by} 140 ${-190+by} Z`}" fill="${cute?'none':'#3A1060'}"/>${cute?'':[-100,-50,0,50,100].map(x=>`<path d="M${x-18} ${-185+by} l18 34 l18 -34z" fill="#FFF" stroke-width="5"/>`).join('')}${cry?[-90,90].map(x=>`<path d="M${x} ${-250+by} q-14 ${60+40*Math.abs(Math.sin(t*4))} 0 ${90+40*Math.abs(Math.sin(t*4))} q14 -30 0 -90Z" fill="#8FD3FF" stroke-width="5"/>`).join(''):''}${o.crown!==false?`<g transform="translate(0 ${-470+by+(o.crownY||0)}) rotate(${o.crownR||0})"><path d="M-120 0 L-120 -90 L-60 -40 L0 -110 L60 -40 L120 -90 L120 0Z" fill="#FFD23F" stroke-width="9"/><circle cx="0" cy="-30" r="16" fill="#E8413C" stroke-width="5"/>${o.glow?`<circle r="${150+20*Math.sin(t*20)}" cy="-50" fill="#FFF" opacity="${o.glow}" stroke="none"/>`:''}</g>`:''}</g>`}
/* ---- kare eller (oyun içinde "ellerim kare kare") ---- */
function squareHands(o){let s='';for(const [pre,k,col] of [['Phand','P','#3EC7B6'],['Thand','T','#FF9EC4']]){if(!o[k].vis)continue;for(const h of ['L','R']){const e=$(pre+h);const r=+e.getAttribute('r');s+=`<rect x="${+e.getAttribute('cx')-r}" y="${+e.getAttribute('cy')-r}" width="${2*r}" height="${2*r}" fill="${col}" stroke="${INK}" stroke-width="${e.getAttribute('stroke-width')}"/>`}}return s}
/* ===== LOBİ ===== */
function lobbyScene(t){C2={x:0,y:0,k:1,rot:0};const t0=T_LOBBY;
 const fall=(d)=>{const u=ramp(t,t0+d,t0+d+.7);return u<1?(1-u*u)*900:0};
 const A={P:A2(-280,fall(0),1,{air:t<t0+.7}),T:A2(220,fall(.25),1,{air:t<t0+.95})};
 let bg=sky('#1B1B40','#5A2E9C');for(let i=0;i<40;i++){const x=(RND2(i)*2200+t*40*(1+RND2(i+3)))%2200-140,y=RND2(i+7)*800;bg+=`<rect x="${x}" y="${y}" width="${20+RND2(i)*30}" height="${20+RND2(i)*30}" fill="${['#FFD23F','#5FE3CF','#FF8FC0','#8FD3FF'][i%4]}" opacity=".7" transform="rotate(${t*30+i*20} ${x} ${y})"/>`}
 bg+=slab3(-2400,2400,-320,1600,'#8E7CF0','#3B2A7A');for(const X of [-1300,1100])bg+=box3(X,0,500,240,240,240,'#5A3FC0','#8E7CF0');
 bg+=`<text x="960" y="200" font-size="64" text-anchor="middle" fill="#FFD23F" font-family="monospace" font-weight="bold" opacity="${clamp((t-t0-1)/.5)}">OYUNA HOŞ GELDİNİZ</text>`;
 const act={P:{look:t<S('B4')?'T':'CAM'},T:{look:t<S('B4')?'P':'CAM'}};
 if(inR(t,S('P5'),E('P5')))act.P={H:{m:'cup'},dizzy:1,look:'T'};
 if(inR(t,S('T4'),E('T4')+.2))act.T={wide:1,closed:'flat',look:'CAM',H:{m:'cup'}};
 if(inR(t,S('B5'),E('P6')))act.P={wide:1,closed:'flat',H:{m:'head'}};
 if(inR(t,S('T5'),T_PLAT))act.T={H:{m:'up'},look:'CAM'};
 return {A,act,bg,mode:'2d',fg:o=>squareHands(o)}}
/* ===== DÜNYA 1: ZIPLAMA ===== */
const PL_COINS=[];for(let i=0;i<10;i++)PL_COINS.push([700+i*70,230+Math.sin(i*.8)*60]);
for(let i=0;i<6;i++)PL_COINS.push([1900+i*110,320]);
const FLAGX=3000;
function platScene(t){const t0=T_PLAT;
 const hopsT=wordsOf('T7','hop'),bonk=W('P8','kafama'),bonk2=W('P10','zengin');
 const TK=[[t0,300],[S('T6'),300],[E('T6')+.3,1450],[S('T10')+.6,1450],[S('T10')+2.4,FLAGX-120]];
 const PK=[[t0,0],[S('P7'),0],[E('P7'),500],[bonk-.6,500],[bonk-.2,820],[bonk2-.7,820],[bonk2-.3,1150],[S('T10')+.6,1150],[S('T10')+2.6,FLAGX-330]];
 let TX=kpx(t,TK),PX=kpx(t,PK),TY=0,PY=0;
 for(const h of hopsT)if(inR(t,h-.05,h+.42))TY=hop(t,h-.05,h+.42,170+hopsT.indexOf(h)*60);
 if(inR(t,S('T6'),E('T6')+.3))TY=Math.abs(Math.sin((t-S('T6'))*6))*90;
 if(inR(t,bonk2-.45,bonk2+.05))PY=hop(t,bonk2-.45,bonk2+.15,200);
 const flip=inR(t,W('T9','baş')-.1,E('B8')+.25);const fk=clamp(ramp(t,W('T9','baş')-.1,W('T9','baş')+.3))*(1-ramp(t,E('B8'),E('B8')+.25));
 if(flip){TY+=Math.abs(Math.sin(t*7))*120;PY+=Math.abs(Math.sin(t*7+1))*100}
 if(inR(t,E('B8'),E('B8')+.5)){const u=ramp(t,E('B8'),E('B8')+.5);TY=(1-u)*200;PY=(1-u)*200}
 C2={x:(PX+TX)/2+40,y:0,k:1,rot:fk*180};
 if(inR(t,bonk-.8,E('P9')))C2={x:PX+150,y:40,k:1.25,rot:0};
 if(inR(t,S('T10')+2.2,T_MAZE))C2={x:FLAGX-200,y:0,k:.95,rot:0};
 const A={P:A2(PX,PY,1,{air:PY>5,walk:isMov(t,PK)}),T:A2(TX,TY,1,{air:TY>5,walk:isMov(t,TK)&&TY<5?2:0})};
 /* arka plan */
 let bg=sky('#5BC0FF','#CFF2FF');
 for(let i=0;i<8;i++){const x=((i*420-C2.x*.2)%3400+3400)%3400-500;bg+=pixCloud(x,90+RND2(i)*160,1+RND2(i+2))}
 for(let i=0;i<9;i++)bg+=hill3(i*900-1400,2200,3+(i%3),i%2?'#5FCB6E':'#4FB85A',150);
 bg+=slab3(-1600,FLAGX+1600,-320,1500,'#5FCB6E','#C98C52');
 /* yüzen bloklar + ! blok */
 for(let i=0;i<5;i++)bg+=blk(1600+i*120,360,120,'#E8A35A');
 const bb=inR(t,bonk2-.1,bonk2+.25)?Math.sin(ramp(t,bonk2-.1,bonk2+.25)*Math.PI)*30:0;
 {bg+=box3(1100,520+bb,-60,120,120,120,t<bonk2?'#FFD23F':'#A86E3C',t<bonk2?'#FFE97A':'#C98C52');if(t<bonk2){const q=S3(1160,520+bb+28,-60);bg+=`<text x="${q[0]}" y="${q[1]}" font-size="${84*q[2]}" text-anchor="middle" fill="#E8413C" stroke="${INK}" stroke-width="${5*q[2]}" paint-order="stroke" font-weight="bold">!</text>`}}
 /* paralar (Pıtır geçince toplanır) */
 PL_COINS.forEach(([X,Y],i)=>{const got=TX>X-30&&t<S('T10');const tg=got?(PL_COINS[i].g=PL_COINS[i].g||t):0;if(!got||t-PL_COINS[i].g<.3){const up=got?(t-PL_COINS[i].g)*600:0;bg+=coin(X,Y+up,t,i)}});
 /* bayrak */{const [x,y]=S2(FLAGX,0);const ph=S2(FLAGX,700);const fl=t>=S('T10')+2.4?Math.min(1,(t-S('T10')-2.4)/.8):0;bg+=`<rect x="${x-8}" y="${ph[1]}" width="16" height="${y-ph[1]}" fill="#EDEFF5" stroke="${INK}" stroke-width="5"/><path d="M${x+8} ${lerp(ph[1]+20,y-160,fl)} l160 50 l-160 50Z" fill="#3DA34B" stroke="${INK}" stroke-width="5"/>`}
 /* düşen blok (Pofi'nin kafasına) */
 let fg='';if(inR(t,bonk-.5,bonk+.8)){const u=ramp(t,bonk-.5,bonk);const Y=u<1?lerp(900,430,u*u):430+Math.sin((t-bonk)*12)*30*Math.exp(-(t-bonk)*5)+(t-bonk)*-600;const [x,y]=S2(PX-60,Y+120);fg+=`<rect x="${x}" y="${y}" width="${120*C2.k}" height="${120*C2.k}" fill="#E8A35A" stroke="${INK}" stroke-width="5" transform="rotate(${t>bonk?(t-bonk)*200:0} ${x+60*C2.k} ${y+60*C2.k})"/>`}
 if(t>=bonk&&t<bonk+1.2){const u=(t-bonk)/1.2;fg+=coin(PX,430+u*500,t,1)}
 if(t>=bonk2&&t<bonk2+1.2){const u=(t-bonk2)/1.2;fg+=coin(1100,640+u*400,t,2)}
 /* gölge (T10) */const sw=W('T10','ama');if(inR(t,sw-.2,sw+1.6)){const u=ramp(t,sw-.2,sw+1.6);fg+=`<ellipse cx="${2400-u*3200}" cy="540" rx="900" ry="700" fill="#000" opacity="${.45*Math.sin(u*Math.PI)}"/>`}
 /* oyunculuk */
 const act={P:{},T:{}};
 if(inR(t,S('T6'),E('T7')))act.T={look:'CAM',H:{m:'up'}};
 if(inR(t,S('P7'),E('P7')))act.P={look:'T',H:{m:'shrug'},lid:.2};
 if(inR(t,bonk-.1,E('P9')+.2))act.P={wide:t<bonk+1,closed:'flat',H:{m:'head'},dizzy:1,sy:t<bonk+.3?1-.25*Math.exp(-(t-bonk)*8):1,brow:-8};
 if(inR(t,S('T8'),E('T8')))act.T={look:'P',wide:1,H:{m:'point',tg:'P',len:200}};
 if(inR(t,S('P10'),E('P10')))act.P={look:'CAM',H:{m:'up'}};
 if(flip){act.P={wide:1,closed:'flat',H:{m:'up'}};act.T={wide:1,closed:'flat',H:{m:'up'}}}
 if(inR(t,E('B8')+.3,E('P11')))act.P={dizzy:1,closed:'flat',lid:.4,H:{m:'head'}};
 if(inR(t,S('T10'),T_MAZE))act.T={look:t<W('T10','ama')?'CAM':'SHD',wide:t>W('T10','ama'),H:{m:t<W('T10','ama')?'up':'cup'}};
 return {A,act,bg,mode:'2d',fg:o=>fg+squareHands(o),TG:{SHD:[400,300]}}}
/* ===== DÜNYA 2: LABİRENT (üstten) ===== */
const MZ=["###############","#.....#.......#","#.##.##.####..#","#.#.......#...#","#.#.###.#.#.#.#","#...#...#...#.#","#.#...#.###...E","###############"];
const MC=112,MO=[120,92];
const mzc=(c,r)=>[MO[0]+c*MC+MC/2,MO[1]+r*MC+MC/2];
const MPATH=[[1,1],[1,5],[3,5],[3,6],[5,6],[5,5],[7,5],[7,3],[9,3],[9,5],[11,5],[11,6],[13,6]].map(([c,r])=>mzc(c,r));
function pathAt(u){let L_=0;const seg=[];for(let i=0;i<MPATH.length-1;i++){const d=Math.hypot(MPATH[i+1][0]-MPATH[i][0],MPATH[i+1][1]-MPATH[i][1]);seg.push(d);L_+=d}let d=clamp(u)*L_;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const k=d/seg[i];return [lerp(MPATH[i][0],MPATH[i+1][0],k),lerp(MPATH[i][1],MPATH[i+1][1],k)]}d-=seg[i]}return MPATH[MPATH.length-1]}
const BIGDOT=mzc(9,4);
function mazeScene(t){C2={x:0,y:0,k:1,rot:0};const t0=T_MAZE;const eat=W('T13','yedim');
 CAMLOCK=1;CAM={x:0,y:2100,z:-1500,h:-470};const MS=200;
 const m3=(x,y)=>{const c=(x-MO[0])/MC-.5,r=(y-MO[1])/MC-.5;return [(c-7)*MS,(7-r)*MS+MS/2]};/* satır 7 en yakın */
 const UK=[[t0,.1],[S('P14')-.2,.12],[E('T12'),.5],[eat,.62],[E('P15'),.85],[S('T14')+.5,.97],[T_RACE,.97]];
 const u=kpx(t,UK);const tp=pathAt(u),pp=pathAt(Math.max(0,u-.085));let jx=0;if(inR(t,S('T12'),E('T12')))jx=Math.sin(t*9)*30;
 const tw=m3(tp[0]+jx,tp[1]),pw=m3(pp[0],pp[1]);const tq=P3(tw[0],0,tw[1]),pq=P3(pw[0],0,pw[1]);const rs=MS/112;
 const A={T:{x:tq[0],y:tq[1],s:.56*rs*tq[2],gy:tq[1],vis:true,walk:isMov(t,UK)?2:0},P:{x:pq[0],y:pq[1],s:.51*rs*pq[2],gy:pq[1],vis:true,walk:isMov(t,UK)?1:0}};
 const zk={P:-pw[1]+1,T:-tw[1]+2};
 let bg=sky('#16301C','#3E7A46');
 /* uzak orman çizgisi */for(let i=0;i<16;i++){const X=-3200+i*420;bg+=box3(X,0,2600,300,300+RND2(i)*400,300,'#2F7A3C','#3DA34B')}
 /* zemin */bg+=`<polygon points="${_pp([[-7.5*MS-80,0,0],[7.5*MS+80,0,0],[7.5*MS+80,0,8*MS+80],[-7.5*MS-80,0,8*MS+80]])}" fill="#D9B87A" stroke="${INK}" stroke-width="5"/>`;
 for(let c=0;c<=15;c++)bg+=`<polyline points="${_pp([[(c-7.5)*MS,0,0],[(c-7.5)*MS,0,8*MS]])}" fill="none" stroke="#C9A566" stroke-width="2"/>`;
 for(let r=0;r<=8;r++)bg+=`<polyline points="${_pp([[-7.5*MS,0,r*MS],[7.5*MS,0,r*MS]])}" fill="none" stroke="#C9A566" stroke-width="2"/>`;
 bg+=`<polygon points="${_pp([[-7.5*MS-80,-120,0],[7.5*MS+80,-120,0],[7.5*MS+80,0,0],[-7.5*MS-80,0,0]])}" fill="#8A6A3A" stroke="${INK}" stroke-width="5"/>`;
 /* noktalar (zeminde) */
 MZ.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch!=='.')return;const [x,y]=mzc(c,r);const isBig=x===BIGDOT[0]&&y===BIGDOT[1];
  let eaten=false;for(let k=0;k<=40;k++){const q=pathAt(u*k/40);if(Math.hypot(q[0]-x,q[1]-y)<30){eaten=true;break}}
  if(eaten)return;const w=m3(x,y);const q=P3(w[0],isBig?40+6*Math.sin(t*8):18,w[1]);bg+=shadow3(w[0],w[1],isBig?40:14)+`<circle cx="${q[0]}" cy="${q[1]}" r="${(isBig?34:14)*q[2]}" fill="#FFE14D" stroke="${INK}" stroke-width="${(isBig?6:3)*q[2]}"/>`}));
 /* duvarlar: uzaktan yakına, öğe olarak sıralı */
 const items=[];
 MZ.forEach((row,r)=>[...row].forEach((ch,c)=>{const X=(c-7.5)*MS,Z=(7-r)*MS;
  if(ch==='#'){items.push([-Z-MS*.5,box3(X+6,0,Z+6,MS-12,120,MS-12,'#3DA34B','#6FD67B','#2E8A3C',6)])}
  if(ch==='E'){const op=t>=S('T14')?ramp(t,S('T14'),S('T14')+.6):0;items.push([-Z-MS*.5,box3(X+20,0,Z+20,MS-40,220,40,op?'#FFF3B0':'#8A5A3A',op?'#FFFFFF':'#A87A4A')+(op?(()=>{const q=P3(X+MS/2,110,Z+20);return `<circle cx="${q[0]}" cy="${q[1]}" r="${(260+60*Math.sin(t*6))*q[2]}" fill="#FFF3B0" opacity="${.35*op}"/>`})():'')])}}));
 /* hayalet Fıstık */let fg='';const gIn=S('P13')-.6;if(t>=gIn){const fle=t>=eat;let gx,gy;
  if(!fle){const lag=pathAt(Math.max(0,u-.16));const a=ramp(t,gIn,gIn+1.2);gx=lerp(mzc(13,1)[0],lag[0],a);gy=lerp(mzc(13,1)[1],lag[1],a)}else{const v=ramp(t,eat,eat+3);const s0=pathAt(Math.max(0,kpx(eat,UK)-.16));gx=lerp(s0[0],mzc(13,1)[0]+200,v);gy=lerp(s0[1],mzc(13,1)[1]-60,v)}
  const col=fle?(Math.sin(t*16)>0?'#5B8CFF':'#FFFFFF'):'#FFFFFF';const gw=m3(gx,gy);const q=P3(gw[0],90+Math.sin(t*6)*14,gw[1]);items.push([-gw[1]+3,`<g transform="translate(${q[0]} ${q[1]}) scale(${1.6*q[2]})" opacity=".92"><path d="M-60 40 L-60 -20 Q-60 -80 0 -80 Q60 -80 60 -20 L60 40 L40 25 L20 40 L0 25 L-20 40 L-40 25Z" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M-60 -50 q-30 10 -24 60 q20 -10 30 -36Z M60 -50 q30 10 24 60 q-20 -10 -30 -36Z" fill="#C98C52" stroke="${INK}" stroke-width="6"/><circle cx="-20" cy="-30" r="12" fill="${fle?'#FFF':'#1B1B26'}"/><circle cx="20" cy="-30" r="12" fill="${fle?'#FFF':'#1B1B26'}"/><ellipse cx="0" cy="-8" rx="12" ry="8" fill="#1B1B26"/>${fle?`<path d="M-24 14 l8 -6 l8 6 l8 -6 l8 6 l8 -6" fill="none" stroke-width="5"/>`:''}</g>`])}
 const act={P:{look:'T'},T:{look:'P'}};
 if(inR(t,S('T11'),E('T11')))act.T={look:'GH',H:{m:'cup'},lid:.2};
 if(inR(t,S('P13'),eat))act.P={look:'GH',wide:1,closed:'flat',H:{m:'cup'}},act.T=Object.assign(act.T,{wide:1,closed:'flat'});
 if(inR(t,eat,E('P15')))act.T={look:'GH',H:{m:'up'}},act.P={look:'GH',H:{m:'up'}};
 const gh=P3(5*MS,100,5*MS);
 return {A,act,bg,mode:'2d',items,zk,fg:o=>fg+squareHands(o),TG:{GH:[gh[0],gh[1]]}}}
/* ===== DÜNYA 3: YARIŞ ===== */
function carSVG(col,x,y,s,rot,spin){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="M-230 -40 Q-230 -120 -150 -130 L150 -130 Q230 -120 240 -40 L240 30 L-230 30Z" fill="${col}"/><rect x="-170" y="-160" width="40" height="40" fill="#EDEFF5"/><circle cx="-140" cy="40" r="${52}" fill="#2A2E36"/><circle cx="150" cy="40" r="52" fill="#2A2E36"/><circle cx="-140" cy="40" r="20" fill="#9AA6BE"/><circle cx="150" cy="40" r="20" fill="#9AA6BE"/><path d="M${-140+Math.cos(spin)*40} ${40+Math.sin(spin)*40} L${-140-Math.cos(spin)*40} ${40-Math.sin(spin)*40} M${150+Math.cos(spin)*40} ${40+Math.sin(spin)*40} L${150-Math.cos(spin)*40} ${40-Math.sin(spin)*40}" stroke-width="6"/><circle cx="215" cy="-30" r="16" fill="#FFE14D"/></g></g>`}
function raceScene(t){const t0=T_RACE;const curve=S('T17');
 const RK=[[t0,0],[S('T16'),0],[curve,2200],[curve+1.6,1900],[S('T18'),-700],[T_ICE,-700]];
 const BK=[[t0,-380],[S('P17'),-380],[S('P18'),-560],[S('P19'),-620],[S('T18'),-700],[T_ICE,-700]];
 const TX=kpx(t,RK),PX=kpx(t,BK);const vx=(kpx(t+.05,RK)-kpx(t-.05,RK))*10;
 const spin=inR(t,curve,curve+1.6)?(t-curve)*700:0;const spinP=inR(t,S('P19')-.4,S('T18'))?Math.sin(t*6)*20:0;
 if(t<S('T16')||t>=S('P19')-.5)C2={x:(PX+TX)/2+150,y:-210,k:.8,rot:0};else if(t<S('P17'))C2={x:TX+200,y:-210,k:.85,rot:0};else C2={x:(PX+TX)/2+150,y:-230,k:Math.max(.45,Math.min(.8,1500/(Math.abs(TX-PX)+900))),rot:0};
 const LZ={T:120,P:-200};
 const sh=(k,X)=>{const q=S3(X,0,LZ[k]);return q};
 const tq=sh('T',TX),pq=sh('P',PX);const [tx,ty]=tq,[px,py]=pq;
 const A={T:{x:tx,y:ty-110*tq[2],s:tq[2]*.82,gy:ty,vis:true,air:true},P:{x:px,y:py-120*pq[2],s:pq[2]*.78,gy:py,vis:true,air:true}};
 const zk={T:-LZ.T+1,P:-LZ.P+1};
 let bg=sky('#FFB86B','#FFE9C4');
 /* şehir: gerçek kutular, uzak sıra + yakın sıra */
 for(let i=0;i<22;i++){const X=i*520-3600,Z=2200+RND2(i+9)*400,h=500+RND2(i)*700,col=['#8E7CF0','#5FE3CF','#FF8FC0','#FFB03A'][i%4];bg+=box3(X,0,Z,380,h,380,col,shade(col,1.15));for(let w=0;w<3;w++)for(let v=0;v<Math.floor(h/220);v++)bg+=`<polygon points="${_pp([[X+60+w*110,120+v*200,Z],[X+120+w*110,120+v*200,Z],[X+120+w*110,200+v*200,Z],[X+60+w*110,200+v*200,Z]])}" fill="#FFF3B0" stroke="${INK}" stroke-width="2"/>`}
 /* kaldırım + yol */
 bg+=slab3(-6000,6000,420,1400,'#C9CED8','#9AA6BE',[],160,30);
 bg+=slab3(-6000,6000,-480,420,'#4A4F5C','#3A3E48',[],1e5,240,'#4A4F5C');
 for(let X=-6000;X<6000;X+=300){const x0=Math.max(X,C2.x-3000);if(X<C2.x-3000||X>C2.x+3000)continue;bg+=`<polygon points="${_pp([[X,1,-50],[X+150,1,-50],[X+150,1,-20],[X,1,-20]])}" fill="#FFE14D"/>`}
 for(const zz of [-470,410])bg+=`<polygon points="${_pp([[-6000,1,zz],[6000,1,zz],[6000,1,zz+14],[-6000,1,zz+14]])}" fill="#FFFFFF"/>`;
 for(const [X,txt,col] of [[0,'BAŞLA','#FFFFFF'],[-700,'BİTİŞ','#FFD23F']]){for(const zz of [-470,420])bg+=box3(X-10,0,zz,20,620,20,'#EDEFF5');bg+=box3(X-12,560,-470,24,40,890,'#EDEFF5');const q=S3(X,640,-25);bg+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-200" y="-50" width="400" height="100" rx="10" fill="${col}" stroke="${INK}" stroke-width="7"/><text y="26" font-size="66" text-anchor="middle" fill="#1B1B26" font-weight="bold">${txt}</text></g>`;for(let zq=-480;zq<420;zq+=90)bg+=`<polygon points="${_pp([[X-45,2,zq],[X,2,zq],[X,2,zq+45],[X-45,2,zq+45]])}" fill="#1B1B26"/><polygon points="${_pp([[X,2,zq+45],[X+45,2,zq+45],[X+45,2,zq+90],[X,2,zq+90]])}" fill="#1B1B26"/>`}
 {const q=S3(2300,0,520);bg+=`<g transform="translate(${q[0]} ${q[1]-300*q[2]}) scale(${q[2]})"><rect x="-8" y="0" width="16" height="300" fill="#9AA6BE"/><path d="M-90 -120 H90 V0 H-90Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/><path d="M-50 -30 Q0 -110 50 -60" fill="none" stroke="${INK}" stroke-width="12"/><path d="M40 -80 l20 20 l-30 6Z" fill="${INK}"/></g>`}
 /* araba gövdeleri: sıralı öğe olarak */
 const items=[[zk.P-.5,shadow3(PX,LZ.P,260)+carSVG('#5B8CFF',px,py-30*pq[2],pq[2]*.9,spinP,t*(-14))],[zk.T-.5,shadow3(TX,LZ.T,260)+carSVG('#E8413C',tx,ty-30*tq[2],tq[2]*.95,spin+(vx>0?-3:0),t*(vx/8))]];
 let fg='';if(Math.abs(vx)>40){for(let i=0;i<10;i++){const y=200+RND2(i)*600;const x=((t*2400+RND2(i+2)*2000)%2400)-200;fg+=`<path d="M${vx>0?2000-x:x} ${y} h${vx>0?-200:200}" stroke="#FFF" stroke-width="6" opacity=".6"/>`}}
 if(t>=S('T19')){for(let i=0;i<40;i++){const ph=((t*.3+RND2(i))%1);fg+=`<circle cx="${RND2(i+1)*1920+Math.sin(t+i)*30}" cy="${ph*1080}" r="${4+RND2(i+2)*6}" fill="#FFF"/>`}}
 const act={P:{H:{m:'grip'}},T:{H:{m:'grip'}}};
 if(inR(t,S('T15'),E('T15')))act.T={H:{m:'up'},look:'CAM'};
 if(inR(t,S('P16'),E('P16')))act.P={H:{m:'cup'},wide:1,closed:'flat',look:'CAM'};
 if(inR(t,S('T16'),curve))act.T={H:{m:'grip'},look:'CAM',rot:-6};
 if(inR(t,S('P17'),S('P19')))act.P={H:{m:'head'},wide:1,closed:'flat',look:'CAM'};
 if(inR(t,curve,curve+1.6))act.T={wide:1,closed:'flat',H:{m:'up'},dizzy:1};
 if(inR(t,S('P19'),S('T18')))act.P={H:{m:'point',tg:'T',len:240}},act.T={H:{m:'point',tg:'P',len:200},wide:1};
 if(inR(t,S('T18'),S('T19')))act.P={H:{m:'up'},look:'CAM'},act.T={H:{m:'up'},look:'CAM'};
 if(t>=S('T19'))act.T={look:'CAM',wide:1,H:{m:'cup'}},act.P={rot:Math.sin(t*30)*2,H:{m:'cup'}};
 return {A,act,bg,mode:'2d',items,zk,fg:o=>fg,TG:{}}}
