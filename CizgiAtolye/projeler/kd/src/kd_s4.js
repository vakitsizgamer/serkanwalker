/* ===================== SAHNE 4: AVANOS ÇÖMLEKÇİ KÖYÜ ===================== */
const CAMV={x:0,y:500,z:350,h:480};
const VIL=EV.VIL,BPOP=EV.BPOP,WHEEL=EV.WHEEL,SPIN=EV.SPIN,SPLAT=EV.SPLAT,DJUMP=EV.DJUMP,CLAY=EV.CLAY,DSHAKE=EV.DSHAKE,DUSK=EV.DUSK,TRY1=EV.TRY1,PATCH=EV.PATCH,INFLATE=EV.INFLATE,LEAK=EV.LEAK,PEPPER=EV.PEPPER,BOARD=EV.BOARD,SNIFF2=EV.SNIFF2,ACHOO=EV.ACHOO;
const WHL={X:-250,Z:1900},TUB={X:650,Z:2150},CAVE={X:-1500,Z:2700};
/* ---------- ortak köy dekoru ---------- */
function villageBack(t,dusk){let h='';const sk=dusk?['#4A2E78','#F08A4A','#FFD08A']:['#4A9BEA','#9FD3FF','#FFF0D0'];
 h+=`<rect x="-2000" y="-2000" width="5920" height="2600" fill="${lg(sk[0],sk[1])}"/><rect x="-2000" y="300" width="5920" height="300" fill="${lg(sk[1],sk[2])}"/>`;
 h+=dusk?sun(1500,330,90,t):sun(1650,130,60,t);
 h+=cloud2(300+((t*8)%300),120,.9)+cloud2(1200+((t*5)%200),70,.6);
 for(const b of FARB.slice(0,dusk?8:4))h+=farBalloon(b.x,b.y-40,b.s*.5,b.c[0],b.c[1],0,t);
 h+=erciyes(1450,430,.8);
 h+=ridge(450,70,21,dusk?'#C98A7A':'#E8C0A8',dusk?'#A86A5A':'#D0A088',-400,2400,false);
 /* peribacaları uzakta */
 for(const [x,y,hh,w,sd] of [[150,470,260,90,31],[330,470,330,110,32],[1700,470,300,100,33],[1850,470,240,80,34],[-40,470,200,80,35]])h+=chimney(x,y,hh,w,sd);
 /* nehir (Kızılırmak) + köprü */
 const r1=P3(-6000,0,5200),r2=P3(6000,0,5200),r3=P3(6000,0,4700),r4=P3(-6000,0,4700);
 h+=`<polygon points="${f1(r1[0])},${f1(r1[1])} ${f1(r2[0])},${f1(r2[1])} ${f1(r3[0])},${f1(r3[1])} ${f1(r4[0])},${f1(r4[1])}" fill="${lg(dusk?'#C0705A':'#D9763E','#A8502A')}"/>`;
 h+=poly([[-6000,0,1000],[6000,0,1000],[6000,0,4700],[-6000,0,4700]],lg(dusk?'#D9A87A':'#EBCB9C',dusk?'#B8845A':'#D4A472'));
 {const a=P3(1200,0,5000);h+=`<g transform="translate(${f1(a[0])} ${f1(a[1])}) scale(${a[2].toFixed(3)})"><path d="M-900 -60 Q0 -260 900 -60" stroke="#8A5A30" stroke-width="40" fill="none"/><path d="M-900 -60 Q0 -260 900 -60" stroke="${INK}" stroke-width="6" fill="none"/>${[...Array(13)].map((_,i)=>{const x=-840+i*140;return `<path d="M${x} ${-60-Math.sin((i/12)*Math.PI)*190} v-80" stroke="#6A4422" stroke-width="10"/>`}).join('')}</g>`}
 /* evler */
 for(const [X,Z,w,hh,bal,door] of [[-2300,4200,620,520,1,'#2E6FB0'],[-1550,4400,700,620,0,'#B03A2E'],[-600,4500,640,560,1,'#2E8A5A'],[700,4400,700,600,1,'#2E6FB0'],[1600,4200,620,540,0,'#8A3A6E'],[2500,4000,640,600,1,'#2E6FB0']]){const p=P3(X,0,Z);h+=stoneHouse(p[0],p[1],w,hh,p[2],{balcony:bal,door})}
 /* kilimler, biber dizileri, nazar ağacı */
 {const p=P3(-1550,520,4390);h+=kilim(p[0]-120*p[2],p[1],240,150,p[2])}
 {const p=P3(700,420,4390);h+=kilim(p[0]-130*p[2],p[1],260,160,p[2],['#2E6FB0','#B03A2E','#FFFFFF'])}
 for(const X of [-2450,-2150,550,850,2350,2650]){const p=P3(X,520,4000+(X>0?0:200));h+=pepperString(p[0],p[1],170*p[2]*3,p[2]*1.2,t)}
 {const p=P3(1900,0,3500);h+=nazarTree(p[0],p[1],p[2]*2.2,t)}
 for(const [X,Z,s] of [[-2600,3400,1],[2700,3200,1.1]]){const p=P3(X,0,Z);h+=poplar(p[0],p[1],900*p[2]*s,1)}
 return h}
/* sokak çömlekleri / raflar (arka plan, zemine oturur) */
function potRack(X,Z,t){const p=P3(X,0,Z);const s=p[2];let h=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${s.toFixed(4)})"><rect x="-420" y="-360" width="840" height="24" fill="#8A5A30" stroke="${INK}" stroke-width="6"/><rect x="-420" y="-180" width="840" height="24" fill="#8A5A30" stroke="${INK}" stroke-width="6"/><rect x="-420" y="-360" width="24" height="360" fill="#6A4422"/><rect x="396" y="-360" width="24" height="360" fill="#6A4422"/>`;
 const C=['#C2693E','#B85A2E','#D98A4E','#A8562E','#2E6FB0'];for(let i=0;i<6;i++)h+=`<g transform="translate(${-340+i*135} -360)">${potSVG(i%3?'small':'testi',.9,C[i%5])}</g>`;for(let i=0;i<5;i++)h+=`<g transform="translate(${-300+i*150} -180)">${potSVG(i%2?'testi':'small',1,C[(i+2)%5])}</g>`;
 return h+'</g>'}
function caveDoor(){const p=P3(CAVE.X,0,CAVE.Z);return `<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><path d="M-520 0 C-560 -500 -380 -900 -120 -980 C120 -1000 380 -760 460 0Z" fill="${lg('#F3D6B4','#D7A77E')}" stroke="${INK}" stroke-width="9"/>${archway(0,0,300,460,'#1A0E08','#B8875E')}<path d="M-380 -400 C-300 -600 -200 -760 -60 -820" stroke="#FFF" stroke-width="18" fill="none" opacity=".3"/></g>`}
/* ---------- KÖY A: tezgâh avlusu ---------- */
function wheelSpin(t){if(t<WHEEL)return 0;if(t<SPIN)return (t-WHEEL)*4;return (SPIN-WHEEL)*4+(t-SPIN)*40*(1-ramp(t,SPLAT+1,SPLAT+3))}
function clayD(t){return inR(t,CLAY-.3,DSHAKE+.25)}
TRACK.VIL=function(k,t){const t0=VIL;
 const out=(x1,z1,d)=>{const K=[[t0+d,CAVE.X+60,CAVE.Z-150],[t0+d+2.4,x1,z1]];const [X,Z]=kf(t,K);return {X,Z,walk:moving(t,K)?1:0,dir:1}};
 if(k==='P'){const r=out(230,1700,0);if(inR(t,SPLAT,SPLAT+.25)){r.X-=60*Math.sin(ramp(t,SPLAT,SPLAT+.25)*Math.PI)}return {...r,Y:0}}
 if(k==='T'){const r=out(-120,1720,.3);if(t>WHEEL-.2){const K=[[WHEEL-.2,-120,1720],[WHEEL+.9,WHL.X-260,WHL.Z-60]];[r.X,r.Z]=kf(t,K);r.walk=moving(t,K)?1:0;r.dir=-1}
  if(t>DSHAKE+1.2){const K=[[DSHAKE+1.2,WHL.X-260,WHL.Z-60],[DSHAKE+2.4,-480,1700]];[r.X,r.Z]=kf(t,K);r.walk=moving(t,K)?1:0;r.dir=1}return {...r,Y:0}}
 if(k==='D'){const r=out(560,1660,.6);let Y=0;if(t>DJUMP-.1){const u=ramp(t,DJUMP-.1,DJUMP+.5);r.X=lerp(560,TUB.X,u);r.Z=lerp(1660,TUB.Z,u);Y=Math.sin(u*Math.PI)*300+u*120;r.walk=0}
  if(t>DSHAKE+.4){const u=ramp(t,DSHAKE+.4,DSHAKE+1.1);r.X=lerp(TUB.X,560,u);r.Z=lerp(TUB.Z,1660,u);Y=Math.sin(u*Math.PI)*220+(1-u)*120}return {...r,Y,gY:t>DJUMP+.5&&t<DSHAKE+.4?120:0,noSh:t>DJUMP&&t<DSHAKE+1.1}}
 if(k==='C'){const K=[[t0+1.0,CAVE.X+60,CAVE.Z-150],[t0+3.2,-1050,2150],[t0+3.6,-1050,2150]];const [X,Z]=kf(t,K);const m=moving(t,K);const Y=t>t0+3.2?arcY(t,t0+3.2,t0+3.7,140)+(t>t0+3.45?120:0):0;return {X,Y:t>t0+3.7?120:Y,Z,walk:m?1:0,dir:1,gY:t>t0+3.6?120:0}}
 if(k==='B'){const K=[[BPOP-.1,2100,1900],[BPOP+.9,1060,1900]];const [X,Z]=kf(t,K);const Y=300+Math.sin(t*2.4)*18;return {X,Y,Z,fly:1,vis:t>BPOP-.1,noSh:1}}
 if(k==='N'){const K=[[BPOP+.2,2200,1600],[BPOP+1.8,950,1600]];const [X,Z]=kf(t,K);return {X,Y:0,Z,walk:moving(t,K)?1:0,run:1,dir:-1,vis:t>BPOP}}
 return {X:0,Y:0,Z:3000,vis:false}};
TGT.WHL=o=>wp(WHL.X,330,WHL.Z);TGT.TUB=o=>wp(TUB.X,150,TUB.Z);
LOOKS.VIL=(k,t,o)=>{if(inR(t,BPOP-.1,BPOP+1)&&k!=='C'&&k!=='B')return 'B';if(iS(t,'T50')&&k==='T')return 'WHL';if(inR(t,SPIN,SPLAT+.2)&&k!=='C')return k==='T'?'WHL':'WHL';
 if(inR(t,SPLAT+.2,S('T53'))&&k!=='C'&&k!=='P')return 'P';if(inR(t,S('T53'),CLAY+.6)&&k!=='C'&&k!=='D')return 'TUB';if(inR(t,CLAY+.6,DSHAKE+1)&&k!=='C'&&k!=='D')return 'D';if(iS(t,'T55')&&k!=='C')return 'CAT';return null};
ACTP.VIL=(t,c,o)=>{if(iS(t,'P49')){c.wide=true;c.H={m:'wave2'}}if(iS(t,'P51'))c.H={m:'point',tg:'WHL',len:200};if(iS(t,'P52')){c.H={m:'hold'};c.brow=6}
 if(inR(t,SPIN,SPLAT)){c.wide=true;c.closed='flat';c.H={m:'cover'}}
 if(inR(t,SPLAT,SPLAT+.3)){const q=sqz(t,[[SPLAT,.25]]);c.sy*=1-q;c.sx*=1+q;c.rot=-8}
 if(inR(t,SPLAT,DSHAKE)){c.closed='flat';c.lid=.5;c.brow=-4;c.H={m:'hips'}}
 if(iS(t,'P53')){c.lid=.55;c.closed='flat'}if(inR(t,DSHAKE,DSHAKE+.6)){c.wide=true;c.H={m:'cover'}}if(iS(t,'P54')){c.lid=.5;c.closed='flat';c.H={m:'shrug'}}};
ACTT.VIL=(t,c,o)=>{if(iS(t,'T49')){c.H={m:'point',tg:'D',len:180}}if(iS(t,'T50')){c.wide=true;c.H={m:'point',tg:'WHL',len:220}}
 if(inR(t,WHEEL+1,SPLAT+.4)&&t>S('T51')-.1){c.H={m:'push'};c.yaw=.35}if(inR(t,SPIN,SPLAT)){c.wide=true;c.closed='flat'}
 if(inR(t,SPLAT+.3,S('T53')-.1)){c.closed='smile';c.H={m:'cover'};c.sy*=1+.04*Math.sin(t*20)}if(iS(t,'T52'))c.H={m:'point',tg:'P',len:180};
 if(iS(t,'T53',-.2,.3)){c.wide=true;c.closed='flat';c.H={m:'up'}}if(iS(t,'T54')){c.wide=true;c.H={m:'point',tg:'D',len:200}}if(iS(t,'T55')){c.wide=true;c.H={m:'point',tg:'CAT',len:200}}
 if(inR(t,DSHAKE,DSHAKE+.6)){c.wide=true;c.H={m:'cover'}}};
ACTD.VIL=(t,d,o)=>{if(inR(t,DJUMP-.4,DJUMP)){d.mouth='O';d.eyes='open'}if(clayD(t)){d.tail=0;d.mouth='w';d.eyes=t<DSHAKE-.5?'open':'open';d.ps=.8}
 if(inR(t,DSHAKE-.2,DSHAKE+.4)){d.rot=Math.sin(t*60)*14;d.yaw=Math.sin(t*50)*.5}};
ACTC.VIL=(t,c,o)=>{c.eyes=t>VIL+3.7&&!iS(t,'T55')?'closed':'open';if(iS(t,'T55')){c.eyes='open';c.lid=.4;c.tilt=8}};
ACTB.VIL=(t,b,o)=>{if(iS(t,'B11')){b.brow=-6;b.hands=[[-150,-420,-150],[200,-420,150]]}if(iS(t,'B12')){b.brow=-8;b.hands=[[-180,-180,-150],[170,-140,150]]}if(iS(t,'B13')){b.mouth='smile';b.brow=-4;b.hands=[[-200,-260,-150],[180,-330,150]]}
 if(inR(t,DSHAKE,DSHAKE+.6)){b.wide=true;b.worry=true;b.mouth='flat'}};
ACTN.VIL=(t,n,o)=>{if(t>DSHAKE&&t<DSHAKE+.8){n.eyes='happy';n.mouth='open'}if(iS(t,'B13'))n.mouth='open'};
SHOTS.VIL=[[VIL,{cx:760,cy:540,s:1.05},0],[BPOP-.2,{cx:1080,cy:540,s:1.0},.7],[WHEEL+.4,{cx:700,cy:560,s:1.3},.8],[SPLAT-.05,{cx:820,cy:520,s:1.45},.25],[S('T53')-.3,{cx:1100,cy:580,s:1.25},.6],[S('B13')-.2,{cx:1180,cy:540,s:1.1},.6],[DSHAKE-.2,{cx:960,cy:540,s:1},.4],[S('T55'),{cx:700,cy:560,s:1.15},.6]];
PUNCH.push(SPLAT,DJUMP+.5,CLAY,DSHAKE);SHAKES.push([DJUMP+.5,6,.3]);
function vilBack(t){let h=villageBack(t,false);h+=caveDoor();h+=potRack(-200,3300,t)+potRack(900,3400,t);
 /* tandır başında ekmek yapan teyze + koşan çocuklar */
 {const p=P3(1500,0,3000);h+=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(3)})"><path d="M-130 0 C-140 -140 140 -140 130 0Z" fill="${lg('#D9A87A','#9A6A3A')}" stroke="${INK}" stroke-width="7"/><ellipse cy="-110" rx="70" ry="16" fill="#2A1A10"/><path d="M-20 -130 q10 -40 0 -80 q-10 -30 0 -60" stroke="#E8E2D8" stroke-width="10" fill="none" opacity=".5"/></g>`;
  const q=P3(1250,0,3000);h+=human({x:q[0],y:q[1],s:q[2]*1.1,kind:'vest',hair:'scarf',dress:'#B03A2E',shirt:'#E8B23A',vestC:'#1F3A6E',face:.4,act:'knead',prop:'bread',mouth:'smile',seed:4},t)}
 /* çocuklar: sabit, top oynuyor (vilItems) */
 return h}
function vilItems(t,o){const r=[];
 /* iki çocuk: yerinde top atıp tutuyor (yürüme döngüsü yok) */
 {const bp=(t*.8)%2,u=bp<1?bp:2-bp;for(let i=0;i<2;i++){const X=-1450+i*360,Z=2850;const p=P3(X,0,Z);r.push([p[2],human({x:p[0],y:p[1],s:p[2]*.75,kind:'vest',hair:i?'long':'short',shirt:i?'#FF8FA3':'#3DB84A',pants:'#3A3F52',vestC:i?'#FFD23F':'#E8413C',face:i?-.5:.5,flip:!!i,act:(i?u>.85:u<.15)?'clap':'cheer',mouth:'laugh',seed:20+i},t)])}
  const p0=P3(-1450,0,2850),p1=P3(-1090,0,2850);const bx=lerp(p0[0],p1[0],u),by=lerp(p0[1],p1[1],u)-p0[2]*(520+Math.sin(u*Math.PI)*260);
  r.push([p0[2]+.001,`<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(p0[2]*40)}" fill="${rg('#FF6A5A','#C0392B')}" stroke="${INK}" stroke-width="${f1(p0[2]*7)}"/>`])}
 /* tezgâh */{const p=P3(WHL.X,0,WHL.Z);const cl=t<SPLAT?1:0;r.push([p[2],`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*1.4).toFixed(4)})">${wheelSVG(wheelSpin(t),cl,'#B9774A')}</g>`])}
 /* çömlekçi usta (tezgâhın arkasında, oturuyor) */{const p=P3(WHL.X-60,0,WHL.Z+400);r.push([p[2],human({x:p[0],y:p[1],s:p[2]*1.15,kind:'potter',hair:'cap',mustache:true,shirt:'#E8E0D0',pants:'#4A3A2A',face:t>SPLAT&&t<SPLAT+3?0:.3,mouth:inR(t,SPLAT+.2,SPLAT+3)?'laugh':(inR(t,SPIN,SPLAT)?'o':'smile'),act:inR(t,SPIN,SPLAT)?'cheer':(t>SPLAT+3?'clap':'talk'),seed:3},t)])}
 /* çamur teknesi */{const p=P3(TUB.X,0,TUB.Z);const s=p[2];const back=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${s.toFixed(4)})"><ellipse cy="-150" rx="300" ry="70" fill="#7A4A2A" stroke="${INK}" stroke-width="8"/><ellipse cy="-146" rx="270" ry="56" fill="${lg('#A8653A','#7A4422')}"/></g>`;
  const front=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${s.toFixed(4)})"><path d="M-300 -150 C-300 -40 -260 0 -220 0 L220 0 C260 0 300 -40 300 -150 C300 -100 -300 -100 -300 -150Z" fill="${lg('#C9A26A','#8A6A3A',0)}" stroke="${INK}" stroke-width="8"/>${[...Array(5)].map((_,i)=>`<path d="M${-240+i*120} -108 V-8" stroke="#6A4A2A" stroke-width="5"/>`).join('')}<path d="M-260 -120 Q0 -90 260 -120" stroke="#FFF" stroke-width="8" fill="none" opacity=".3"/></g>`;
  r.push([s-.003,back],[s+.003,front])}
 /* kedi için alçak taş seki */{const p=P3(-1050,0,2150);r.push([p[2]-.002,`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><rect x="-220" y="-120" width="440" height="120" rx="14" fill="${lg('#E8C9A0','#B89068')}" stroke="${INK}" stroke-width="8"/><path d="M-200 -60 H200 M-60 -120 V-60 M80 -60 V0" stroke="#9A7454" stroke-width="5"/></g>`])}
 /* ön plan: çömlekler + kırmızı toprak */
 for(const [X,Z,kd,s,col] of [[-1350,1250,'testi',1.1,'#B85A2E'],[-1150,1200,'small',1.2,'#C2693E'],[1350,1250,'small',1.1,'#2E6FB0'],[1550,1300,'testi',1.2,'#C2693E']]){const p=P3(X,0,Z);r.push([p[2]+2,`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*s).toFixed(4)})">${potSVG(kd,1,col)}</g>`])}
 return r}
BACKS.VIL=vilBack;ITEMS.VIL=vilItems;
/* çamur fırlaması / maske / lekeler (dünya fx) */
FXS.VIL=function(t,o){let h='';const w=wp(WHL.X,330,WHL.Z);
 if(inR(t,SPIN,SPLAT+.2))for(let i=0;i<8;i++){const a=t*14+i*.8;h+=`<circle cx="${w[0]+Math.cos(a)*90}" cy="${w[1]-10+Math.sin(a)*20}" r="${6+i%3*3}" fill="#9A5A30" stroke="${INK}" stroke-width="2"/>`}
 if(inR(t,SPLAT-.35,SPLAT)&&o.P.vis){const u=ramp(t,SPLAT-.35,SPLAT);const f=faceOf(o,'P');const x=lerp(w[0],f[0],u),y=lerp(w[1]-40,f[1],u)-Math.sin(u*Math.PI)*120;h+=`<g transform="translate(${x} ${y}) rotate(${t*900})">${blob(0,0,[[0,0,40],[30,10,24],[-26,14,22]],'#A8653A',5)}</g>`}
 if(o.P.vis&&t>=SPLAT&&t<DSHAKE+.2)h+=clayMask(o,t);
 if(t>=SPLAT)h+=dropsFX(faceOf(o,'P')[0],faceOf(o,'P')[1],SPLAT,t,8,260,7,'#9A5A30',.7,2200,.6);
 if(t>=DJUMP+.45){const p=wp(TUB.X,150,TUB.Z);h+=dropsFX(p[0],p[1],DJUMP+.45,t,10,340,3,'#8A4A2A',.8,2400,.7)}
 if(t>=DSHAKE){const d=o.D;h+=dropsFX(d.x,d.y-120*d.s,DSHAKE,t,18,600,11,'#9A5A30',.9,2000,.8)}
 if(t>DSHAKE+.35&&t<DUSK+.5){for(const k of ['P','T','B','N'])if(o[k].vis)h+=spots(o,k,t)}
 return h};
function clayMask(o,t){const f=o.P;const ht=headTop(o,'P');const s=f.s*BASE.P;const k=t>DSHAKE?1-ramp(t,DSHAKE,DSHAKE+.2):1;
 return `<g transform="translate(${ht[0]} ${ht[1]+40*s}) scale(${s*k})" opacity="${k}"><path d="M-180 -10 C-170 -80 -60 -110 10 -100 C110 -100 190 -60 190 10 C170 40 150 20 140 70 C120 100 110 40 90 50 C60 60 40 110 20 60 C0 30 -40 90 -60 50 C-90 20 -120 80 -140 40 C-160 20 -190 40 -180 -10Z" fill="${lg('#B8743E','#8A4A22')}" stroke="${INK}" stroke-width="7"/><ellipse cx="-60" cy="-60" rx="40" ry="14" fill="#FFF" opacity=".25"/></g>`}
function spots(o,k,t){const f=o[k];const c=faceOf(o,k);let h='';for(let i=0;i<4;i++){const dx=(hsh(i*7.1+k.charCodeAt(0))-.5)*260*f.s,dy=(hsh(i*3.3+k.charCodeAt(0))-.3)*220*f.s;h+=`<ellipse cx="${c[0]+dx}" cy="${c[1]+dy}" rx="${(14+i*4)*f.s*1.4}" ry="${(10+i*3)*f.s*1.4}" fill="#9A5A30" stroke="${INK}" stroke-width="2"/>`}return h}
/* ---------- KÖY B: fırın avlusu (gün batımı) ---------- */
const KUP={X:250,Z:2400,k:1.6},KILN={X:-650,Z:2500};const KH=345*KUP.k;/* küp = uçuştaki geniş ağızlı küp (flyPot) */
function kupLift(t){let y=0,r=0;if(inR(t,TRY1+.6,S('P59'))){y=Math.max(0,Math.sin((t-TRY1)*9))*14;r=Math.sin(t*11)*2.5}
 if(inR(t,INFLATE+1.2,LEAK+.6)){y=lerp(0,90,easeOut(ramp(t,INFLATE+1.2,INFLATE+2.6)));r=Math.sin(t*3)*2}if(inR(t,LEAK+.6,LEAK+1.1))y=lerp(90,0,easeIn(ramp(t,LEAK+.6,LEAK+1.1)));
 if(t>ACHOO){y+=easeIn(ramp(t,ACHOO,ACHOO+1.8))*3200;r=Math.sin(t*8)*3}return {y,r}}
function envState(t){/* 0 sönük yerde, 1 dolu */if(t<INFLATE)return 0;if(t<LEAK)return easeOut(ramp(t,INFLATE,INFLATE+2.2));if(t<LEAK+2.2)return lerp(1,.35,ramp(t,LEAK,LEAK+1.8));if(t<BOARD-1)return .35;return lerp(.35,.85,ramp(t,BOARD-1,BOARD+1.5))}
const INK_={};
const KSPOT={P:[235,KH-70,12],T:[-235,KH-70,12],N:[0,KH-40,24],D:[-420,KH-6,-14],B:[820,KH+380,0]};
TRACK.VILB=function(k,t){const t0=DUSK;const L_=kupLift(t);
 const home={P:[-240,1720],T:[-740,1680],D:[-1090,1760],B:[560,1950],N:[980,1650]}[k];
 if(k==='C')return {X:KUP.X+420,Y:KH-6+L_.y,Z:KUP.Z-14,gY:KH-6+L_.y};
 if(!home)return {X:0,Y:0,Z:3000,vis:false};let [X,Z]=home;let Y=0,walk=0,dir=0,fly=0,noSh=0;
 if(t<t0+1.2){X-=300*(1-easeOut(ramp(t,t0,t0+1.2)))}
 if(k==='B'){Y=0;if(inR(t,S('B14')+.4,PATCH)){const u=ramp(t,S('B14')+.4,TRY1);const rim=[KUP.X+40,KH+260,KUP.Z];X=lerp(home[0],rim[0],easeIO(u));Z=lerp(home[1],rim[2]-10,u);Y=lerp(0,rim[1],easeIO(u));fly=1;
   if(t>TRY1)Y=rim[1]+Math.abs(Math.sin(t*9))*30*(t<S('B17')?1:.2)-(t>S('B17')?ramp(t,S('B17'),E('B17'))*120:0)}
  if(inR(t,PATCH,PATCH+1.2)){const u=ramp(t,PATCH,PATCH+1.2);X=lerp(KUP.X+40,home[0],easeIO(u));Z=lerp(KUP.Z-10,home[1],u);Y=lerp(KH+140,0,easeIO(u));fly=1}}
 if(k==='T'&&inR(t,PATCH-1.2,INFLATE+.5)){const K=[[PATCH-1.2,home[0],home[1]],[PATCH-.1,1250,2450],[INFLATE-.3,1250,2450],[INFLATE+.5,home[0],home[1]]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0;dir=X>(kf(t-.05,K)[0])?1:-1}
 if(k==='N'&&inR(t,PEPPER-1.4,PEPPER+1.2)){const K=[[PEPPER-1.4,home[0],home[1]],[PEPPER-.3,1180,1900],[PEPPER+.6,1180,1900],[PEPPER+1.2,home[0],home[1]]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0;dir=1}
 if(t>BOARD-.2){const sp=KSPOT[k];const d={P:0,T:.15,D:.3,B:.45,N:.6}[k];const u=ramp(t,BOARD-.2+d,BOARD+.5+d);X=lerp(home[0],KUP.X+sp[0],easeIO(u));Z=lerp(home[1],KUP.Z+sp[2],u);Y=lerp(0,sp[1],easeIO(u))+Math.sin(u*Math.PI)*260+(u>=1?L_.y:0);walk=0;noSh=1;fly=k==='B'}
 return {X,Y,Z,walk,dir,fly,noSh:noSh||fly,gY:t>BOARD+.5+({P:0,T:.15,D:.3,B:.45,N:.6}[k])?KSPOT[k][1]+L_.y:0}};
TGT.KUP=o=>wp(KUP.X,KH*.8+kupLift(TNOW).y,KUP.Z);TGT.KILN=o=>wp(KILN.X,350,KILN.Z);TGT.ENV=o=>wp(KUP.X,KH+700*envState(TNOW)+200+kupLift(TNOW).y,KUP.Z+40);TGT.PEP=o=>wp(1300,330,2000);
LOOKS.VILB=(k,t,o)=>{if(k==='C')return null;if(iS(t,'T56')||iS(t,'P57'))return k==='T'?'KUP':(k==='P'?'KUP':null);if(inR(t,TRY1,PATCH)&&k!=='B')return 'B';if(iS(t,'P60'))return k==='P'?'KILN':null;
 if(inR(t,INFLATE,LEAK+2))return 'ENV';if(inR(t,PEPPER-.4,PEPPER+1)&&k!=='N')return 'N';if(t>SNIFF2-.3&&t<ACHOO+.5&&k!=='N')return 'N';if(t>ACHOO+.5)return 'CAM';return null};
ACTP.VILB=(t,c,o)=>{if(iS(t,'P55')){c.brow=6;c.H={m:'point',tg:[1500,330],len:200}}if(iS(t,'P56'))c.H={m:'shrug'};if(iS(t,'P57'))c.closed='smile';if(iS(t,'P58')){c.brow=8;c.H={m:'chin'}}
 if(iS(t,'P59')){c.lid=.4;c.closed='flat'}if(iS(t,'P60'))c.H={m:'point',tg:'KILN',len:220};if(iS(t,'P61')){c.closed='sad';c.brow=-6}if(iS(t,'P62',0,.4)){c.wide=true;c.H={m:'up'}}if(iS(t,'P63'))c.H={m:'point',tg:'KUP',len:200};
 if(inR(t,LEAK,LEAK+1)){c.wide=true;c.closed='flat'}if(t>BOARD){c.H={m:'grip'}}if(t>ACHOO){c.wide=true;c.closed='flat';c.H={m:'up'}}};
ACTT.VILB=(t,c,o)=>{if(iS(t,'T56')){c.wide=true;c.H={m:'point',tg:'KUP',len:220}}if(inR(t,PATCH-.1,INFLATE-.3)){c.H={m:'push'};c.yaw=.4}if(iS(t,'T57')){c.closed='smile'}
 if(iS(t,'T58')){c.wide=true;c.H={m:'wave2'}}if(iS(t,'T59')){c.wide=true;c.closed='flat';c.H={m:'head'}}if(iS(t,'T60'))c.closed='smile';if(iS(t,'T61')){c.wide=true;c.H={m:'point',tg:'KUP',len:200}}
 if(t>BOARD+.6)c.H={m:'grip'};if(iS(t,'T62')){c.wide=true;c.closed='flat'}if(t>ACHOO){c.wide=true;c.closed='smile';c.H={m:'wave2'}}};
ACTB.VILB=(t,b,o)=>{if(iS(t,'B14')){b.brow=-6;b.hands=[[-150,-420,-150],[200,-420,150]]}
 if(inR(t,TRY1,PATCH)){b.prop=t*(t<S('B17')?60:6);b.hands=[[-120,-40,-150],[120,-40,150]];b.sweat=t<S('B17');b.worry=t>S('B16')}if(iS(t,'B15')){b.brow=6;b.mouth='flat'}if(iS(t,'B17')){b.brow=-10;b.mouth='flat'}
 if(iS(t,'B18')){b.brow=8;b.mouth='flat'}if(iS(t,'B19'))b.hands=[[-160,-470,-150],[160,-470,150]];if(t>ACHOO){b.wide=true;b.worry=true;b.mouth='flat'}};
ACTN.VILB=(t,n,o)=>{if(inR(t,PEPPER-.3,PEPPER+.6)){n.rot=t<PEPPER?-10*ramp(t,PEPPER-.3,PEPPER):16;n.mouth='open';n.eyes=t<PEPPER?'happy':'open'}
 if(inR(t,SNIFF2,ACHOO)){n.rot=-14*ramp(t,SNIFF2,ACHOO-.1);n.eyes='happy';n.mouth='open'}if(inR(t,ACHOO,ACHOO+.6)){n.rot=20;n.mouth='open'}};
ACTD.VILB=(t,d,o)=>{if(t>ACHOO)d.mouth='O'};ACTC.VILB=(t,c,o)=>{c.eyes='closed';if(inR(t,TRY1+.6,S('P59'))||inR(t,LEAK+.6,LEAK+1.6)){c.eyes='open';c.lid=.5}};
SHOTS.VILB=[[DUSK,{cx:960,cy:540,s:1},0],[S('B14')-.2,{cx:980,cy:470,s:1.15},.6],[S('P59')-.2,{cx:960,cy:540,s:1},.5],[PATCH-.4,{cx:1150,cy:520,s:1.1},.6],[INFLATE-.2,{cx:860,cy:440,s:1.05},.8],[PEPPER-1.5,{cx:1250,cy:560,s:1.2},.6],[S('B19')-.2,{cx:960,cy:540,s:1},.6],[BOARD-.3,{cx:960,cy:520,s:1.05},.5],[ACHOO-.3,{cx:960,cy:420,s:1},1.6]];
FREECAM.VILB=true;
PUNCH.push(TRY1,LEAK,PEPPER,ACHOO);SHAKES.push([LEAK+1.1,8,.35],[ACHOO,14,.6]);
function vilbBack(t){let h=villageBack(t,true);h+=potRack(1300,3300,t);
 /* köylüler: el sallayan usta, alkışlayan çocuklar */
 {const p=P3(-1500,0,2900);h+=human({x:p[0],y:p[1],s:p[2]*1.1,kind:'potter',hair:'cap',mustache:true,shirt:'#E8E0D0',pants:'#4A3A2A',face:.4,act:t>ACHOO?'wave':(inR(t,LEAK,LEAK+2)?'cheer':'talk'),mouth:t>ACHOO?'laugh':(inR(t,INFLATE,LEAK)?'o':'smile'),seed:3},t)}
 for(let i=0;i<3;i++){const p=P3(1500+i*260,0,2900+i*120);const cl=t>ACHOO||inR(t,INFLATE+1,LEAK);h+=human({x:p[0],y:p[1],s:p[2]*.78,kind:'vest',hair:['short','long','cap'][i],shirt:['#3DB84A','#FF8FA3','#3B7FE0'][i],vestC:['#E8413C','#FFD23F','#FF8A2A'][i],face:-.4,act:cl?(i==1?'cheer':'clap'):(i==2?'point':'hold'),mouth:cl?'laugh':'smile',seed:30+i},t)}
 return h}
function vilbItems(t,o){const r=[];const L_=kupLift(t);
 /* fırın */{const p=P3(KILN.X,0,KILN.Z);r.push([p[2],kiln(p[0],p[1],p[2]*1.6,t,inR(t,P60S(),LEAK+3)||t>BOARD-1?1:0)])}
 /* balon zarfı: önce yerde serili, sonra küpün üstünde şişer */
 {const e=envState(t);const p=P3(KUP.X,KH+L_.y,KUP.Z+30);const s=p[2]*1.25;
  if(e<.02){const q=P3(950,0,2600);r.push([q[2]-.01,`<g transform="translate(${f1(q[0])} ${f1(q[1])}) scale(${q[2].toFixed(4)})"><path d="M-500 0 C-480 -110 -200 -150 100 -130 C350 -120 520 -60 540 0Z" fill="#E8413C" stroke="${INK}" stroke-width="8"/><path d="M-420 -40 C-250 -110 50 -120 300 -80" stroke="#FFD23F" stroke-width="34" fill="none"/><path d="M-200 -30 C-40 -70 160 -70 360 -30" stroke="#1F3A6E" stroke-width="20" fill="none"/>${t>PATCH+.3?`<g transform="translate(-60 -95)"><ellipse rx="70" ry="30" fill="#9A5A30" stroke="${INK}" stroke-width="5"/><path d="M-70 -20 L70 20 M-70 20 L70 -20" stroke="#E8E0D0" stroke-width="14"/></g>`:''}</g>`])}
  else{const e2=balloonEnv({R:290,cols:['#E8413C','#FFD23F','#1F3A6E'],ropeY:510,deflate:1-e});
   const patch=(t<LEAK+.2)?`<g transform="translate(60 ${-560-600*e})"><ellipse rx="60" ry="26" fill="#9A5A30" stroke="${INK}" stroke-width="5"/><path d="M-60 -18 L60 18 M-60 18 L60 -18" stroke="#E8E0D0" stroke-width="12"/></g>`:'';
   const bk=[-1,1].map(q=>`<path d="M${q*215*(.4+.6*e)} ${-600+(1-e)*80} L${q*262} ${FRIM-24}" stroke="${shade(INK,.25)}" stroke-width="7"/>`).join('');
   const fr=[-1,1].map(q=>`<path d="M${q*250*(.4+.6*e)} ${-600+(1-e)*80} Q${q*296} -470 ${q*302} ${FRIM+70}" stroke="${INK}" stroke-width="11" fill="none"/><path d="M${q*250*(.4+.6*e)} ${-600+(1-e)*80} Q${q*296} -470 ${q*302} ${FRIM+70}" stroke="#C9A26A" stroke-width="5" fill="none"/><circle cx="${q*302}" cy="${FRIM+70}" r="10" fill="#8A6A3A" stroke="${INK}" stroke-width="4"/>`).join('');
   const pk=P3(KUP.X,L_.y,KUP.Z),ks=pk[2]*KUP.k,trk=`translate(${f1(pk[0])} ${f1(pk[1])}) rotate(${L_.r}) scale(${ks.toFixed(4)})`;
   r.push([pk[2]-.012,`<g transform="${trk}">${e2.svg}${patch}${bk}</g>`],[pk[2]+.004,`<g transform="${trk}">${fr}</g>`])}}
 /* dev küp */{const p=P3(KUP.X,L_.y,KUP.Z);const tk=`translate(${f1(p[0])} ${f1(p[1])}) rotate(${L_.r}) scale(${(p[2]*KUP.k).toFixed(4)})`;r.push([p[2]-.011,`<g transform="${tk}">${flyPot(false)}</g>`],[p[2],`<g transform="${tk}">${flyPot(true)}</g>`]);
  if(t>BOARD){const q=P3(KUP.X+40,KH-10+L_.y,KUP.Z-12);r.push([q[2],pepperString(q[0],q[1],90*q[2]*2,q[2]*1.3,t)])}}
 /* biber dizisi asılı direk (Dino'nun burnu) */{const p=P3(1300,0,2000);r.push([p[2],`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><rect x="-12" y="-520" width="24" height="520" fill="#8A5A30" stroke="${INK}" stroke-width="5"/><rect x="-160" y="-530" width="200" height="20" fill="#8A5A30" stroke="${INK}" stroke-width="5"/>${pepperString(-130,-510,200,1,t)}${pepperString(-70,-510,240,1,t+1)}</g>`])}
 /* ön plan */
 for(const [X,Z,kd,s,col] of [[-1300,1250,'testi',1.1,'#B85A2E'],[1450,1250,'small',1.2,'#C2693E'],[-1100,1180,'small',1,'#2E6FB0']]){const p=P3(X,0,Z);r.push([p[2]+2,`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*s).toFixed(4)})">${potSVG(kd,1,col)}</g>`])}
 return r}
function P60S(){return S('P60')}
BACKS.VILB=vilbBack;ITEMS.VILB=vilbItems;
FXS.VILB=function(t,o){let h='';const base=wp(KUP.X,kupLift(t).y,KUP.Z);
 /* fırından sıcak hava küpün üstündeki zarfa */
 if(inR(t,INFLATE-.3,LEAK)||inR(t,BOARD-1,ACHOO)){const a=wp(KILN.X,560,KILN.Z),b=wp(KUP.X,KH+260+kupLift(t).y,KUP.Z);for(let i=0;i<5;i++){const k=((t*.9+i/5)%1);const x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k)-Math.sin(k*Math.PI)*120;h+=`<circle cx="${x}" cy="${y}" r="${14+k*26}" fill="#FFF4E0" opacity="${.35*(1-k)}"/>`}}
 /* kaçak: yama fırlar + hava fışkırır */
 if(inR(t,LEAK,LEAK+2.2)){const e=wp(KUP.X+60,KH+700*envState(t)+150,KUP.Z+30);const k=ramp(t,LEAK,LEAK+.8);h+=`<g transform="translate(${e[0]+k*500} ${e[1]-Math.sin(k*Math.PI)*260}) rotate(${k*700})"><ellipse rx="40" ry="18" fill="#9A5A30" stroke="${INK}" stroke-width="4"/></g>`;
  for(let i=0;i<6;i++){const q=((t*3+i/6)%1);h+=`<path d="M${e[0]+20+q*200} ${e[1]-10+Math.sin(i)*30} h${40+q*40}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="${.8*(1-q)}"/>`}}
 /* hapşırık 1 (biber) */
 if(t>=PEPPER){const n=o.N;h+=puffBurst(n.x+80*n.s,n.y-170*n.s,PEPPER,t,1)}
 /* hapşırık 2: küpün altından dev bulut, fırlatma */
 if(t>=ACHOO){h+=burstFX(base[0],base[1],ACHOO,t,260,'#FFE14D')+puffBurst(base[0],base[1],ACHOO,t,2.4)+ringFX(base[0],base[1],ACHOO,t,420);
  const g=wp(KUP.X,0,KUP.Z);h+=dustFX(g[0],g[1],ACHOO,t,10,60)}
 return h};
function puffBurst(x,y,t0,t,k){const d=t-t0;if(d<0||d>1.4)return '';let h='';for(let i=0;i<9;i++){const a=i/9*6.283;const r=(40+d*260)*k;h+=`<circle cx="${x+Math.cos(a)*r}" cy="${y+Math.sin(a)*r*.5}" r="${(30+d*40)*k}" fill="#F4EDE2" stroke="${INK}" stroke-width="3" opacity="${1-d/1.4}"/>`}return h}
