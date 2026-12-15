/* ===================== BİR DAMLA YETER! (çiftlik / hasat) ===================== */
let TNOW=0,POSC=null;const END=D;const EV=DATA.EV;
const RX=2600,RZ=2600,RY=4200;
const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const DR1=EV.DRIP1,DR2=EV.DRIP2,MEL=EV.MELON,POUR=EV.POUR,CAR=EV.CARROT,DINO=EV.DINO,LAND=EV.LAND,CAT=EV.CAT,FLW=EV.FLOWER;
const OUTRO=E('B3')+.3;
const TOM0=.3,TOMHIT=.78;                       /* domates fırlar, Pofi'nin suratına çarpar */
const WALK1=S('T3')+.2,WALK2=S('T3')+1.2;       /* Pıtır tarhın üstüne yürür */
const TOSS=POUR+.9,TOSSL=POUR+1.5;              /* şişeyi kasaların üstüne atar */
const CARUP=CAR+1.05,CARH=820;                  /* havuç yükselir */
const DJ0=DINO,DJ1=DINO+.45,CH1=LAND-.05;       /* Dino atlar, kemirir */
const BOT0=CAT+.15,BOT1=CAT+.7;                 /* şişe Pofi'nin kafasına düşer */
/* ---------- mekân ---------- */
const BED={X:40,Z:1560};                        /* ekim tarhı */
const HAY={X:200,Z:2090,W:330,D:170,H:300};      /* arkada saman balyaları; Dino üstünde */
const CRATE={X:-430,Z:2300,H:400};              /* kasa yığını; Mırmır üstünde */
const FSTEP={X:205,Z:2060,Y:300};
const SPOT={P:[-670,1600],T:[-210,1680],B:[525,1700],N:[HAY.X-170,HAY.Z-20],D:[FSTEP.X,FSTEP.Z]};
function carH(t){if(t<CAR)return 0;if(t<CARUP)return CARH*back(ramp(t,CAR,CARUP))/1.0;if(t<DJ1)return CARH;if(t<CH1){const u=ramp(t,DJ1,CH1);return CARH*(1-u)-Math.abs(Math.sin(u*40))*8}return 0}
const RET0=S('P2')+1.2,RET1=RET0+1.2,HOP1=RET1+.4,GONE=RET1+2.2;
function melon(t){/* karpuz: [X,Z,r,rot] */if(t<MEL||t>GONE)return null;const r=150*back(clamp((t-MEL)/.4));
 const A=[BED.X,BED.Z],B_=[420,2030],C=[1700,2060],Dd=[300,2000],Ee=[1700,2060];let X=A[0],Z=A[1];
 if(t>=MEL+.5&&t<MEL+1.6){const u=easeIn(ramp(t,MEL+.5,MEL+1.6));X=lerp(A[0],B_[0],u);Z=lerp(A[1],B_[1],u)}
 else if(t>=MEL+1.6&&t<RET0){const u=ramp(t,MEL+1.6,MEL+2.8);X=lerp(B_[0],C[0],u);Z=lerp(B_[1],C[1],u)}
 else if(t>=RET0&&t<RET1){const u=easeOut(ramp(t,RET0,RET1));X=lerp(C[0],Dd[0],u);Z=lerp(C[1],Dd[1],u)}
 else if(t>=RET1){const u=easeIn(ramp(t,RET1+.3,GONE));X=lerp(Dd[0],Ee[0],u);Z=lerp(Dd[1],Ee[1],u)}
 return [X,Z,r,(BED.X-X)/r*57]}
const Dd_X=()=>300;
function track(k,t){let X,Z,Y=0,walk=0,vis=true;
 if(k==='P'){X=SPOT.P[0];Z=SPOT.P[1];if(inR(t,TOMHIT,TOMHIT+.3))X-=25*Math.sin(ramp(t,TOMHIT,TOMHIT+.3)*Math.PI);
  if(iS(t,'P3',0,.6)){const u=easeIO(ramp(t,S('P3'),S('P3')+.6));X=lerp(SPOT.P[0],-470,u);if(u>0&&u<1)walk=1}
  if(t>=E('P3')+.6&&t<DINO+.3){X=-470}
  if(t>=DINO+.3){const u=easeIO(ramp(t,DINO+.3,DINO+.9));X=lerp(-470,SPOT.P[0],u);if(u>0&&u<1)walk=1}
  if(inR(t,BOT1,BOT1+.25))Y=0}
 if(k==='T'){X=SPOT.T[0];Z=SPOT.T[1];
  if(t>=WALK1){const u=easeIO(ramp(t,WALK1,WALK2));X=lerp(SPOT.T[0],BED.X,u);Z=lerp(SPOT.T[1],BED.Z,u);if(u>0&&u<1)walk=1}
  if(t>=WALK2)Y=40+carH(t);                    /* tarhın tepesinde, sonra havucun üstünde */
  if(t>=LAND){const u=ramp(t,LAND,LAND+.7);X=lerp(BED.X,SPOT.T[0],easeIO(u));Y=(1-u)*40+Math.sin(u*Math.PI)*90;if(u>=1)Y=0}
  if(iS(t,'T1',.1,-1))Y=Math.max(Y,hop(t,S('T1')+.1,S('T1')+.5,30))}
 if(k==='B'){X=SPOT.B[0];Z=SPOT.B[1];const u=easeIO(ramp(t,.4,1.6));X=lerp(1250,SPOT.B[0],u);if(u>0&&u<1)walk=1;
  if(iS(t,'B2',0,-1.5))Y=hop(t,S('B2'),S('B2')+.4,30)}
 if(k==='N'){X=SPOT.N[0];Z=SPOT.N[1];Y=HAY.H;
  if(t>=CAR+.6){const u=ramp(t,CAR+.6,CAR+1.1);X=lerp(SPOT.N[0],-110,easeIO(u));Z=lerp(SPOT.N[1],1520,easeIO(u));Y=lerp(HAY.H,0,u)+Math.sin(u*Math.PI)*180;if(u>=1)Y=hop(t,DJ0,DJ1,70)}
  if(t>=CH1-.25){const u=ramp(t,CH1-.25,CH1+.3);X=lerp(-110,SPOT.N[0],easeIO(u));Z=lerp(1520,SPOT.N[1],easeIO(u));Y=lerp(0,HAY.H,u)+Math.sin(u*Math.PI)*200}
  }
 if(k==='D'){X=SPOT.D[0];Z=SPOT.D[1];const m=melon(t);
  Y=FSTEP.Y;
  if(t>=MEL+1.0&&t<RET0){const u=ramp(t,MEL+1.0,MEL+2.2);X=lerp(FSTEP.X,1800,easeIn(u));Z=lerp(FSTEP.Z,2060,u);Y=lerp(FSTEP.Y,0,clamp(u*4))+hop(t,MEL+1.0,MEL+1.3,60);walk=u<1?1:0;if(u>=1)vis=false}
  else if(t>=RET0&&t<RET1&&m){X=m[0];Z=m[1]-10;Y=m[2]*2-8}
  else if(t>=RET1&&t<HOP1){const u=ramp(t,RET1,HOP1);X=lerp(Dd_X(),FSTEP.X,u);Z=lerp(1990,FSTEP.Z,u);Y=lerp(292,FSTEP.Y,u)+Math.sin(u*Math.PI)*120}
  const G=[295,1840];
  if(t>=CAR&&t<LAND+.7){let u;if(t<CAR+.5){u=ramp(t,CAR,CAR+.5);X=lerp(FSTEP.X,G[0],u);Z=lerp(FSTEP.Z,G[1],u);Y=lerp(FSTEP.Y,0,u)+Math.sin(u*Math.PI)*120}
   else if(t<LAND+.2){X=G[0];Z=G[1];Y=0}else{u=ramp(t,LAND+.2,LAND+.7);X=lerp(G[0],FSTEP.X,u);Z=lerp(G[1],FSTEP.Z,u);Y=lerp(0,FSTEP.Y,u)+Math.sin(u*Math.PI)*120}}}
 if(k==='C'){X=CRATE.X;Z=CRATE.Z-30;Y=CRATE.H}
 return {X,Y,Z,walk,vis}}
const HGT={P:430,T:312,B:470,D:220,N:300,C:240};
const BASE={P:.92,T:.8,B:.82,D:.56,N:.7,C:.5};
const KEYS=['P','T','B','D','N','C'];
/* ---------- kamera: SABİT 3B kadraj + 2B yakınlaşma (paralaks yok) ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=760;return {x,y,z,h:fy-y*sF}}
const CAMFIX=fr(-150,1650,1650,1470);
function camAt3(t){return {x:CAMFIX.x,y:CAMFIX.y,z:CAMFIX.z,h:CAMFIX.h}}
const SW=[0,1130,1150],SL=[20,880,1090],SR_=[338,1080,1060];
const CAM2=[[0,SL,0],[S('B1')-.3,SW,.5],[S('T1')-.3,SL,.5],[MEL-.1,SW,.35],[S('P2')-.3,SL,.5],[RET0-.2,SW,.5],[WALK1-.1,SW,.5],[LAND+.3,SL,.5],[S('B3')-.3,SW,.5]];
function cam2(t){let i=0;for(let j=0;j<CAM2.length;j++)if(t>=CAM2[j][0])i=j;let v=CAM2[i][1];
 if(i>0&&t<CAM2[i][0]+CAM2[i][2]){const u=easeIO((t-CAM2[i][0])/CAM2[i][2]);const p=CAM2[i-1][1];v=v.map((x,k)=>lerp(p[k],x,u))}
 let s=1080/(v[1]-v[0]);let cx=(v[0]+v[1])/2,yc=v[2];
 for(const a of [TOMHIT,MEL,CAR,BOT1]){const k=clamp(1-Math.abs(t-a-.05)/.18);s*=1+.035*k}
 const hw=540/s;cx=clamp(cx,hw,1080-hw);
 let sh=0;if(inR(t,CAR,CARUP))sh=7;if(inR(t,CH1,CH1+.3))sh=6*(1-(t-CH1)/.3);if(inR(t,DJ1,DJ1+.2))sh=4;
 return `translate(${540+Math.sin(t*83)*sh} ${yc+Math.cos(t*71)*sh*.8}) scale(${s}) translate(${-cx} -1255)`}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of KEYS){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*10))*14;
  const gY=k==='N'&&(t<CAR+1.1||t>=CH1+.3)?HAY.H:(k==='C'?CRATE.H:(k==='T'&&t>=WALK2&&t<LAND?40+carH(t):(k==='D'?(inR(t,RET0,RET1)?w.Y:(w.Y>=FSTEP.Y-1&&!w.walk?FSTEP.Y:0)):0)));
  const p=P3(w.X,yb,w.Z),g=P3(w.X,gY,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis&&w.Z-CAM.z>200,air:w.Y>gY+5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];if(k==='BED')return wp(BED.X,40,BED.Z);if(k==='MEL'){const m=melon(TNOW);return m?wp(m[0],m[2],m[1]):wp(BED.X,40,BED.Z)}
 if(k==='CARTOP')return wp(BED.X,carH(TNOW)+40,BED.Z);if(k==='BOT')return wp(CRATE.X+90,CRATE.H+40,CRATE.Z-40);if(k==='PHEAD')return headTop(o,'P');
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function OBST(){return []}
function curLine(){return null}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l.who;return null}
function lookFor(k,t){const sp_=speaker(t);
 if(t<TOMHIT&&k!=='T')return 'BED';
 if(inR(t,MEL-.1,MEL+2.6)&&k!=='D')return 'MEL';
 if(inR(t,CAR,DJ0)&&k!=='T')return 'CARTOP';
 if(inR(t,DJ0,LAND)&&k!=='N'&&k!=='T')return 'N';
 if(inR(t,CAT-.1,BOT1)&&k!=='C')return 'BOT';
 if(inR(t,FLW,S('P4'))&&k!=='P')return 'PHEAD';
 if(k==='P'){if(sp_&&sp_!=='P')return sp_;return 'T'}
 if(k==='T'){if(t<TOMHIT+.2)return 'BED';if(inR(t,DR2-.4,MEL+.3)||inR(t,POUR-.3,TOSS))return 'BED';if(inR(t,CAR,LAND))return sp_==='T'?'P':(sp_||'P');if(sp_&&sp_!=='T')return sp_;return 'P'}
 if(k==='B'){if(sp_==='B')return iS(t,'B3')?'P':'T';return sp_||'T'}
 if(k==='N'){if(inR(t,DJ1,LAND))return 'CARTOP';return sp_||'T'}
 if(k==='C'){if(inR(t,CAT-.6,BOT1))return 'BOT';return sp_||'P'}
 return sp_||'T'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='flat',H={m:'rest'};const tg=faceOf(o,lookFor('P',t));
 if(t<TOMHIT){wide=true}
 if(inR(t,TOMHIT,S('B1'))){H={m:'hold'};lid=.25;brow=-4;if(t<TOMHIT+.3){c.rot=-8*Math.sin(ramp(t,TOMHIT,TOMHIT+.3)*Math.PI);eyes='blink'}}
 if(iS(t,'B1')){H={m:'hold'};lid=.4;brow=-6}
 if(iS(t,'T1')){H={m:'hold'};wide=true}
 if(inR(t,MEL,S('P2'))){wide=true;H={m:'rest'}}
 if(iS(t,'P2',0,.3)){H={m:'hips'};lid=.4;brow=-8}
 if(iS(t,'T3')){H={m:'point',tg:'T',len:110};wide=true;brow=8}
 if(inR(t,POUR,CAR)){wide=true;H={m:'head'};brow=10}
 if(inR(t,CAR,S('P3'))){wide=true;H={m:'head'};brow=10}
 if(t>=S('P3')&&t<LAND){H={m:'up'};wide=true;brow=8}
 if(inR(t,LAND,CAT)){lid=.2}
 if(inR(t,BOT1-.05,BOT1+.4)){eyes='blink';c.sy*=1-.06*Math.sin(ramp(t,BOT1-.05,BOT1+.35)*Math.PI)}
 if(inR(t,FLW,S('P4'))){wide=true;H={m:'rest'}}
 if(iS(t,'P4',0,.2)){H={m:'rest'};lid=.55;brow=-6}
 if(iS(t,'B3')){lid=.55;brow=-8}
 if(t>E('B3')){lid=.6;brow=-8;H={m:'hips'}}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});return c}
/* ---------- PITIR ---------- */
function bedTg(c,lift=0){const b=wp(BED.X,60+lift,BED.Z);const sh=toW(c,[600,470]);const dx=b[0]-sh[0],dy=b[1]-sh[1];const d=Math.hypot(dx,dy)||1;return [b[0]+dx/d*170*c.S,b[1]+dy/d*170*c.S]}
function TS(t,o){const f=o.T;const c={S:TS_*f.s*BASE.T/.74,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};let tg=faceOf(o,lookFor('T',t));
 const over=(len,lift)=>{const p=bedTg(c,lift);const sh=toW(c,[600,470]);const full=Math.hypot(p[0]-sh[0],p[1]-sh[1])/c.S;return {m:'point',tg:p,len:Math.min(250,(full-170)*len)}};
 if(t<TOMHIT+.4){H=over(.8,160);wide=t>TOM0;closed=t>TOM0?'flat':'smile'}
 if(inR(t,TOMHIT+.4,S('B1'))){H={m:'holdUp'};closed='smile';lid=.1}
 if(iS(t,'B1')){H={m:'holdUp'};wide=true}
 if(iS(t,'T1',0,.4)){H={m:'holdUp'};wide=true;brow=8}
 if(inR(t,DR2-.4,MEL+.2)){H=over(.8,160);closed='smile'}
 if(inR(t,MEL+.2,S('P2'))){H={m:'up'};wide=true;closed='smile'}
 if(iS(t,'T2')){H={m:'point',tg:'D',len:200};wide=true}
 if(iS(t,'P2')){H={m:'holdUp'};lid=.15;closed='flat'}
 if(iS(t,'T3')){H={m:'holdUp'};closed='smile';lid=.1;brow=6}
 if(inR(t,POUR-.3,TOSS)){H={m:'holdUp'};wide=true;closed='smile'}
 if(inR(t,TOSS,TOSSL)){H={m:'pointL',tg:'BOT',len:200};wide=true}
 if(inR(t,TOSSL,CAR)){H={m:'rest'};closed='smile'}
 if(inR(t,CAR,LAND)){H={m:'up'};wide=true;closed='flat';c.rot=Math.sin(t*9)*(t<CARUP?8:4)}
 if(iS(t,'T4')){H={m:'up'};wide=true;closed='flat'}
 if(inR(t,LAND,LAND+.8)){H={m:'up'};wide=true}
 if(inR(t,LAND+.8,FLW)){H={m:'rest'};closed='smile'}
 if(inR(t,FLW,OUTRO)){H={m:'chin'};closed='smile';lid=.1}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(o.T.walk)c.yaw=.35;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
function backArms(q,t,o){['TbArmLo','TbArmLi','TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',''))}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const run=o.D.walk;const ride=inR(t,RET0,RET1);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:ride?Math.sin(t*5)*8:(run?-8:0),sy:1,yaw:run?.9:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(ride?16:10))*24,earL:run?-30:0,earR:run?30:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:run?'O':(ride?'pant':'w')}}
function CS(t,o){const f=o.C;const push=inR(t,CAT-.1,CAT+.35);
 return {x:f.x,y:f.y,sc:.8*f.s,pose:'loaf',yaw:push?.3:0,tilt:push?-10:0,eyes:t<TOSSL?'closed':(inR(t,BOT1,BOT1+1.2)?'happy':'open'),look:[-8,6],mouth:inR(t,BOT1,BOT1+.7)?'meow':'w',tail:Math.sin(t*2)*14,crown:false,lid:t<TOSSL?.4:0,sy:1+.02*Math.sin(t*2.2),paw:push}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 let hands=[[-170,-120,-150],[170,-120,150]],mouth='smile',brow=0,worry=false,wide=false,sweat=false;
 if(t<1.6)hands=[[-200,-90+Math.sin(t*10)*20,-150],[200,-90-Math.sin(t*10)*20,150]];
 if(iS(t,'B1',0,.2)){brow=-6;hands=[[-150,-380,-150],[200,-150,150]]}
 if(inR(t,MEL,S('P2'))){wide=true;mouth='flat'}
 if(inR(t,POUR-.2,CAR)){worry=true;mouth='wavy';hands=[[-250,-360,-150],[250,-360,150]]}
 if(inR(t,CAR,LAND)){wide=true;worry=true;mouth='flat';sweat=true;hands=[[-230,-300,-150],[230,-300,150]]}
 if(inR(t,FLW,S('B3'))){wide=true;mouth='flat'}
 if(iS(t,'B3')){brow=4;mouth='flat';hands=[[-150,-300,-150],[170,-120,150]]}
 const amp_=amp('B',t);
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide,brow,worry,amp:amp_,mouth:amp_>.12?'open':mouth,prop:t*3,hands,sweat,front:false,held:''});
 return {x:f.x,y:f.y,s,svg}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));
 const chew=inR(t,DJ1,CH1);const happy=inR(t,CH1,CH1+1.3);
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),clamp((tg[1]-(f.y-200*s))/40,-6,8)],mouth:chew?(Math.floor(t*9)%2?'open':'smile'):(happy?'open':'smile'),flash:false,arm:chew?-40:(happy?-120:10),eyes:happy?'happy':'open',tail:Math.sin(t*(chew?12:6))*12,rot:chew?Math.sin(t*18)*4:0};
 return {x:f.x,y:f.y,s:s*(happy?1+.06*Math.sin(ramp(t,CH1,CH1+.5)*Math.PI):1),svg:dinoSVG(st)}}
/* ---------- eşyalar ---------- */
const z_=(Z)=>FOC/Math.max(30,Z-CAM.z);
function bottleSVG(full){return `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-30 -10 Q-34 60 0 64 Q34 60 30 -10 L14 -30 V-58 H-14 V-30Z" fill="#E8FFF0" opacity=".95"/><path d="M-28 ${full?0:40} Q-30 58 0 60 Q30 58 28 ${full?0:40}Z" fill="#3DD66B" stroke="none"/><rect x="-18" y="-74" width="36" height="20" rx="6" fill="#A86E3C"/><path d="M-16 6 H16" stroke="#FFFFFF" stroke-width="6" opacity=".6"/></g>`}
function tomatoSVG(){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><ellipse rx="62" ry="54" fill="#E8413C"/><ellipse cx="-22" cy="-20" rx="16" ry="9" fill="#FFF" opacity=".5" stroke="none"/><path d="M-26 -50 L0 -38 L26 -50 L14 -58 L0 -52 L-14 -58Z" fill="#3DB84A"/></g>`}
function melonSVG(rot){return `<g stroke="${INK}" stroke-width="8"><circle r="100" fill="#3DB84A"/><g transform="rotate(${rot})" clip-path="url(#melC)">${[-70,-35,0,35,70].map(x=>`<path d="M${x} -100 Q${x+24} 0 ${x} 100" fill="none" stroke="#1F7A30" stroke-width="16"/>`).join('')}</g><circle r="100" fill="none"/><ellipse cx="-38" cy="-46" rx="22" ry="12" fill="#FFF" opacity=".35" stroke="none"/></g>`}
function sunflowerSVG(k){const h=230*k;return `<g stroke="${INK}" stroke-linejoin="round"><path d="M0 0 Q10 ${-h*.5} 0 ${-h}" fill="none" stroke="#2F9A3E" stroke-width="12"/>${k>.4?`<path d="M0 ${-h*.45} q40 -30 60 0 q-30 16 -60 0Z" fill="#3DB84A" stroke-width="5"/>`:''}<g transform="translate(0 ${-h}) scale(${back(clamp((k-.5)/.5))})">${[...Array(12)].map((_,i)=>`<ellipse cx="0" cy="-48" rx="16" ry="34" fill="#FFD23F" stroke-width="5" transform="rotate(${i*30})"/>`).join('')}<circle r="36" fill="#7A4A20" stroke-width="6"/><circle cx="-10" cy="-8" r="5" fill="${INK}" stroke="none"/><circle cx="10" cy="-8" r="5" fill="${INK}" stroke="none"/><path d="M-12 8 Q0 18 12 8" fill="none" stroke-width="4"/></g></g>`}
function items(t,o){const r=[];
 /* arka: saman balyaları (Dino), kasa yığını (Mırmır) */
 {let h=cub(HAY.X,HAY.Z,HAY.W,HAY.D,HAY.H/2,'#F2D36B','#E0B94A','#C99D33')+cub(HAY.X,HAY.Z+10,HAY.W-10,HAY.D-30,HAY.H/2,'#F2D36B','#E0B94A','#C99D33',HAY.H/2);
  for(let i=0;i<5;i++){const x=HAY.X-HAY.W/2+30+i*65;h+=line3([x,10,HAY.Z-HAY.D/2-1],[x+18,HAY.H/2-10,HAY.Z-HAY.D/2-1],'#C99D33',5)}
  r.push([z_(HAY.Z+HAY.D/2),h])}
 {let h=cub(CRATE.X,CRATE.Z,260,200,200,'#C98C52','#A86E3C','#8A5A2E')+cub(CRATE.X-10,CRATE.Z+10,230,180,200,'#D9A066','#B97E48','#8A5A2E',200);
  for(const y of [60,140,260,340])h+=line3([CRATE.X-125,y,CRATE.Z-101],[CRATE.X+125,y,CRATE.Z-101],'#8A5A2E',8);
  r.push([z_(CRATE.Z+100),h])}
 /* tarh + filiz */
 {let h='';const a=[];for(let i=0;i<30;i++){const u=i/30*6.283;a.push([BED.X+Math.cos(u)*190,2,BED.Z+Math.sin(u)*110])}h+=poly(a,'#7A4A20',`stroke="${INK}" stroke-width="5"`);
  const b=[];for(let i=0;i<30;i++){const u=i/30*6.283;b.push([BED.X+Math.cos(u)*150,3+Math.max(0,Math.sin(u))*0,BED.Z+Math.sin(u)*80])}h+=poly(b,'#8F5A2A');
  for(const dx of [-90,0,90])h+=bill(BED.X+dx,4,BED.Z-60+Math.abs(dx)*.3,`<path d="M0 0 Q-4 -26 -18 -34 M0 0 Q4 -24 18 -30" fill="none" stroke="#3DB84A" stroke-width="7" stroke-linecap="round"/>`);
  r.push([z_(BED.Z+120),h])}
 /* havuç */
 const H_=carH(t);if(H_>4){const w0=95,w1=125;const pts=[[BED.X-w0,0,BED.Z],[BED.X+w0,0,BED.Z],[BED.X+w1,H_,BED.Z],[BED.X-w1,H_,BED.Z]];let h=poly(pts,'#FF8A2A',`stroke="${INK}" stroke-width="8"`);
  for(let y=80;y<H_-30;y+=110)h+=line3([BED.X-w0-(w1-w0)*y/H_+10,y,BED.Z-1],[BED.X-30,y+18,BED.Z-1],'#C9621A',6);
  const tp=P3(BED.X,H_,BED.Z);h+=`<ellipse cx="${tp[0]}" cy="${tp[1]}" rx="${w1*tp[2]}" ry="${28*tp[2]}" fill="#FF9F4A" stroke="${INK}" stroke-width="${6*tp[2]}"/>`;
  if(inR(t,DJ1,CH1)){for(let i=0;i<4;i++){const ph=((t*3+i*.25)%1);const p=P3(BED.X+110+ph*120,40+ph*80-ph*ph*200,BED.Z-60);h+=`<rect x="${p[0]}" y="${p[1]}" width="${16*p[2]}" height="${12*p[2]}" fill="#FF8A2A" stroke="${INK}" stroke-width="3" transform="rotate(${ph*300} ${p[0]} ${p[1]})"/>`}}
  r.push([z_(BED.Z)+2e-4,h]);
  const lv=bill(BED.X,H_,BED.Z+20,`<g stroke="${INK}" stroke-width="7" fill="#3DB84A">${[-50,-20,10,40].map((a,i)=>`<path transform="rotate(${a+Math.sin(t*4+i)*6})" d="M0 0 Q-26 -90 0 -170 Q26 -90 0 0Z"/>`).join('')}</g>`);r.push([z_(BED.Z+20),lv])}
 /* domates: tarhtan fırlar, Pofi'nin suratına çarpar, eline düşer */
 if(t>=TOM0&&t<S('T1')+.4){let x,y,sc;const p0=wp(BED.X,40,BED.Z),f=o.P,face=[f.x+20*f.s,f.y-250*f.s];
  if(t<TOMHIT){const u=ramp(t,TOM0,TOMHIT);x=lerp(p0[0],face[0],u);y=lerp(p0[1],face[1],u)-Math.sin(u*Math.PI)*260;sc=f.s*(.4+.6*clamp(u*2))}
  else{const h=$('PhandR');const hx=+h.getAttribute('cx'),hy=+h.getAttribute('cy');const u=easeOut(ramp(t,TOMHIT,TOMHIT+.35));x=lerp(face[0],hx,u);y=lerp(face[1],hy-40*f.s,u);sc=f.s}
  r.push([o.P.s+2e-4,`<g transform="translate(${x} ${y}) scale(${sc*.9}) rotate(${t*200})">${tomatoSVG()}</g>`])}
 if(inR(t,TOMHIT,S('B1')+1.2)){const f=o.P;const k=1-ramp(t,S('B1'),S('B1')+1.2);r.push([o.P.s+1e-4,`<g opacity="${k}" transform="translate(${f.x+30*f.s} ${f.y-250*f.s}) scale(${f.s})"><path d="M-40 -10 Q-20 -46 10 -30 Q46 -40 40 0 Q50 30 14 30 Q-10 50 -30 24 Q-58 16 -40 -10Z" fill="#E8413C" opacity=".85"/><circle cx="52" cy="-30" r="8" fill="#E8413C"/></g>`])}
 /* karpuz */
 const m=melon(t);if(m){const p=P3(m[0],m[2],m[1]);r.push([z_(m[1]),`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]*m[2]/100})">${melonSVG(m[3])}</g>`])}
 /* şişe: Pıtır'ın elinde → kasaların üstüne → Pofi'nin kafasına */
 {let x,y,sc,rot=0,full=t<POUR;const f=o.T;
  if(t<TOSS){const h=$('ThandR');x=+h.getAttribute('cx');y=+h.getAttribute('cy')-30*f.s;sc=f.s*.9;
   const pouring=inR(t,DR1-.1,TOM0)||inR(t,DR2-.15,MEL)||inR(t,POUR-.1,TOSS-.1);rot=pouring?(inR(t,POUR-.1,TOSS)?160:120):0;
   if(pouring){const n=inR(t,POUR,TOSS)?6:(t<TOM0?1:2);for(let i=0;i<n;i++){const ph=((t*2.2+i/n)%1);const bx=x+30*f.s,by=y+40*f.s+ph*120*f.s;r.push([f.s+3e-4,`<path transform="translate(${bx} ${by}) scale(${f.s})" d="M0 -14 q12 20 0 28 q-12 -8 0 -28Z" fill="#3DD66B" stroke="${INK}" stroke-width="4"/>`])}}}
  else if(t<TOSSL){const u=ramp(t,TOSS,TOSSL);const a=wp(BED.X-120,420,BED.Z),b=wp(CRATE.X+90,CRATE.H+40,CRATE.Z-40);x=lerp(a[0],b[0],u);y=lerp(a[1],b[1],u)-Math.sin(u*Math.PI)*300;sc=lerp(f.s,z_(CRATE.Z),u)*.9;rot=u*720}
  else if(t<BOT0){const b=wp(CRATE.X+90,CRATE.H+40,CRATE.Z-40);x=b[0];y=b[1];sc=z_(CRATE.Z)*.9;rot=inR(t,CAT-.1,BOT0)?20:0}
  else if(t<BOT1){const u=ramp(t,BOT0,BOT1);const b=wp(CRATE.X+90,CRATE.H+40,CRATE.Z-40);const hd=headTop(o,'P');x=lerp(b[0],hd[0],u);y=lerp(b[1],hd[1]-40,easeIn(u))-Math.sin(u*Math.PI)*120;sc=lerp(z_(CRATE.Z),o.P.s,u)*.9;rot=u*540}
  else if(t<BOT1+.6){const u=ramp(t,BOT1,BOT1+.6);const hd=headTop(o,'P');x=hd[0]-u*180*o.P.s;y=hd[1]-40+(-Math.sin(u*Math.PI)*160+u*420)*o.P.s;sc=o.P.s*.9;rot=540+u*400}
  if(x!==undefined&&t<BOT1+.6){const dep=t<TOSS?f.s+2e-4:(t<BOT0?z_(CRATE.Z-120):o.P.s+3e-4);r.push([dep,`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${bottleSVG(full)}</g>`])}}
 /* Pofi'nin kafasında ayçiçeği */
 if(t>=FLW){const hd=headTop(o,'P');const k=easeOut(ramp(t,FLW,FLW+.8));r.push([o.P.s+1e-4,`<g transform="translate(${hd[0]+6*o.P.s} ${hd[1]+30*o.P.s}) scale(${o.P.s}) rotate(${Math.sin(t*2)*4})">${sunflowerSVG(k)}</g>`])}
 return r}
/* ---------- dış mekân arka planı ---------- */
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="url(#farmSky)"/>`;
 {const p=P3(900,2600,9000);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="120" fill="#FFF3B0" opacity=".55"/><circle cx="${p[0]}" cy="${p[1]}" r="78" fill="#FFE066"/>`}
 for(const [x,y,s,sp] of [[-500,2300,1,14],[600,2700,.8,10],[1500,2200,1.1,8]]){const p=P3(x+((t*sp)%800),y,9000);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${s})" fill="#FFFFFF" opacity=".92"><ellipse rx="90" ry="34"/><ellipse cx="-50" cy="8" rx="56" ry="28"/><ellipse cx="54" cy="6" rx="60" ry="30"/><ellipse cx="10" cy="-22" rx="54" ry="34"/></g>`}
 /* uzak tepeler */
 {const a=[];for(let i=0;i<=40;i++){const x=-9000+i*450;a.push([x,250+Math.sin(i*.7)*160+Math.sin(i*1.9)*60,8000])}a.push([9000,0,8000],[-9000,0,8000]);h+=poly(a,'#8CCB72')}
 {const a=[];for(let i=0;i<=40;i++){const x=-7000+i*350;a.push([x,120+Math.sin(i*.9+2)*110,5600])}a.push([7000,0,5600],[-7000,0,5600]);h+=poly(a,'#72B95A')}
 /* zemin: çimen + tarla sıraları */
 h+=poly([[-9000,0,CAM.z+150],[9000,0,CAM.z+150],[9000,0,9000],[-9000,0,9000]],'#86C95E');
 for(let z=3000;z<5400;z+=160)h+=poly([[-2600,1,z],[2600,1,z],[2600,1,z+70],[-2600,1,z+70]],'#6E9A3E');
 for(let z=3000;z<5400;z+=160)for(let x=-2400;x<2400;x+=260){const p=P3(x+((z/160)%2)*130,2,z+35);h+=`<ellipse cx="${p[0]}" cy="${p[1]-10*p[2]}" rx="${34*p[2]}" ry="${22*p[2]}" fill="#4FA84A"/>`}
 /* ahır */
 {const X=1100,Z=3400;h+=cub(X,Z,700,500,420,'#D9534A','#C2453D','#A23A33');h+=poly([[X-380,420,Z-260],[X+380,420,Z-260],[X,700,Z-260]],'#8A2E28',`stroke="${INK}" stroke-width="3"`);
  h+=rectW(X-110,0,X+110,260,Z-251,'#FFF6E0')+rectW(X-90,10,X+90,240,Z-252,'#A23A33')+line3([X-90,10,Z-253],[X+90,240,Z-253],'#FFF6E0',10)+line3([X+90,10,Z-253],[X-90,240,Z-253],'#FFF6E0',10)}
 /* ağaçlar */
 for(const [X,Z] of [[-1500,3300],[-1100,3700],[-1900,2900]]){h+=line3([X,0,Z],[X,320,Z],'#8A5A2E',50);const p=P3(X,480,Z);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${200*p[2]}" fill="#4FA84A" stroke="${INK}" stroke-width="${5*p[2]}"/><circle cx="${p[0]-60*p[2]}" cy="${p[1]-70*p[2]}" r="${120*p[2]}" fill="#5FBF58"/>`}
 /* çit */
 for(let x=-1800;x<=1800;x+=220)h+=cub(x,2620,30,30,230,'#E8D3A6','#C9A86E','#A88A55');
 h+=poly([[-1800,150,2605],[1800,150,2605],[1800,180,2605],[-1800,180,2605]],'#E8D3A6',`stroke="${INK}" stroke-width="2"`)+poly([[-1800,70,2605],[1800,70,2605],[1800,100,2605],[-1800,100,2605]],'#E8D3A6',`stroke="${INK}" stroke-width="2"`);
 /* ön çimen tutamları */
 for(let i=0;i<26;i++){const X=-1300+(i*397)%2600,Z=1200+(i*211)%1300;const p=P3(X,0,Z);h+=`<path transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" d="M-20 0 L-12 -34 L-4 0 L4 -44 L12 0 L20 -30 L26 0Z" fill="#5FAE45"/>`}
 return h}
function lightsSVG(t){const p=P3(900,2600,9000);return `<circle cx="${p[0]}" cy="${p[1]}" r="230" fill="#FFF0B0" opacity=".25"/>`}
/* ---------- ekran üstü ---------- */
function overlay(t,o){let h='',w='';
 const bd=wp(BED.X,60,BED.Z);
 w+=word(bd[0]+20,bd[1]-260,'BOİNG!',(t-TOM0)/.6,'#FFE14D',-8,70);
 if(o.P.vis){const f=o.P;w+=word(f.x+60*f.s,f.y-470*f.s,'ŞAP!',(t-TOMHIT)/.7,'#E8413C',8,80)}
 w+=word(bd[0],bd[1]-330,'POF!',(t-MEL)/.7,'#3DD66B',6,90);
 if(inR(t,CAR,CAR+1.4))w+=word(bd[0]-260,bd[1]-470,'GÜM GÜM!',(t-CAR)/1.4,'#FF8A2A',Math.sin(t*30)*4,74);
 if(inR(t,DJ1,CH1)){const n=Math.floor((t-DJ1)*3);if(n%2===0){const p=wp(BED.X-250,260,BED.Z-60);w+=word(p[0],p[1]-((t-DJ1)*3%1)*40,'KITIR!',((t-DJ1)*3%1),'#FFFFFF',-6,54)}}
 if(o.P.vis)w+=word(headTop(o,'P')[0],headTop(o,'P')[1]-60,'TONK!',(t-BOT1)/.6,'#FFFFFF',-6,66);
 if(t>=BOT1&&t<BOT1+1.1&&o.C.vis)w+=word(o.C.x+30,o.C.y-260*o.C.s,'MİYAV!',(t-BOT1)/1.1,'#FFFFFF',6,64);
 h+=`<g transform="${cam2(t)}">${w}</g>`;
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#10220E" opacity="${.8*k}"/><g transform="translate(540 650) scale(${s2})"><text y="0" font-size="90" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="16" paint-order="stroke">SEN HANGİ</text><text y="110" font-size="90" text-anchor="middle" fill="#FF8A2A" stroke="${INK}" stroke-width="16" paint-order="stroke">SEBZEYİ</text><text y="220" font-size="90" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="16" paint-order="stroke">BÜYÜTÜRDÜN?</text><g transform="translate(0 360) scale(.9)">${tomatoSVG()}</g><g transform="translate(-150 370) scale(.5)">${melonSVG(0)}</g><g transform="translate(150 360) scale(.7)">${bottleSVG(true)}</g><g transform="translate(0 520)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g></g>`}
 return h}
/* ---------- kurulum ---------- */
function setupBackArms(){const bk=$('Tback');const mk=(id,src)=>{const e=$(src).cloneNode(false);e.id=id;e.setAttribute('d','');return e};
 const g=document.createElementNS(NS,'g');['TbArmLo','TbArmRo','TbArmLi','TbArmRi'].forEach((id,i)=>g.appendChild(mk(id,['TarmLo','TarmRo','TarmLi','TarmRi'][i])));bk.insertBefore(g,bk.firstChild)}
function setupDefs(){document.querySelectorAll('rect').forEach(r=>{const f=r.getAttribute('fill')||'';if(f.includes('vigG')||f==='#1A2250')r.setAttribute('opacity',0);if(f==='url(#vig)')r.setAttribute('opacity',.35)});document.querySelector('defs').insertAdjacentHTML('beforeend','<clipPath id="melC"><circle r="96"/></clipPath><linearGradient id="farmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB8F5"/><stop offset=".6" stop-color="#A8DCFA"/><stop offset="1" stop-color="#E6F6FF"/></linearGradient>')}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;$('dofB').setAttribute('stdDeviation',0);
 const CT=cam2(t);$('world').setAttribute('transform',CT);$('LS').setAttribute('transform',CT);
 const lst=[];
 const p=PS(t,o);drawPofi(t,p,o);if(amp('P',t)>.1)applyVisPofi(t);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').setAttribute('cx',o.P.x);$('shP').style.display=o.P.air?'none':'';
 const q=TS(t,o);drawPitir(t,q,o);backArms(q,t,o);
 if(amp('T',t)>.12){const s=visShape('T',t);if(s){$('TmE').setAttribute('rx',s.rx*.9);$('TmE').setAttribute('ry',Math.max(4,s.ry*.85));$('TmE').setAttribute('cy',540+s.ry*.2)}}
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').setAttribute('cx',o.T.x);$('shT').style.display=o.T.air?'none':'';
 const d=DS(t,o);drawDog(d);
 const c=CS(t,o);drawCat(t,c);
 $('bg').innerHTML=setBack(t);$('fxBack').innerHTML='';
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)" style="display:${o.B.air?'none':''}"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${110*n.s}" ry="${16*n.s}" fill="url(#shadowG)" style="display:${o.N.air?'none':''}"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML='';
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',0);$('glow').innerHTML='';
 drawCap(t)}
setupBackArms();setupDefs();setupPofiTurn();setupPitirTurn([]);setupDog();setupCat();render(0);
