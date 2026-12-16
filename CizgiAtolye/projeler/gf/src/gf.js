/* ===================== DOKTOR POFİ: GICIRDAYAN FISTIK (konuşmasız slapstick) ===================== */
let TNOW=0,POSC=null,CATSCR=null;const END=D;
const RX=1250,RZ=2800,RY=1500;
/* ---------- zaman çizelgesi (sn) ---------- */
const SQF=[.15,1.5,4.0];                          /* Fıstık gıcırdar */
const BIG=7.6,BIGL=8.55;                          /* sırt sıvazlama sonrası dev zıplama */
const WALK0=2.5,WALK1=3.1,STE0=3.2,STE1=5.3;      /* Pofi masaya gelir, steteskop */
const PAT0=5.6,PATS=[5.85,6.35,6.85,7.35];        /* sırt sıvazlama */
const FTH0=9.3,LOOP0=10.2,LOOP1=12.45,FTH1=12.7;  /* tüy: gıdıklama → gıcırtı döngüsü */
const LOOPQ=[];for(let x=LOOP0;x<LOOP1;x+=.25)LOOPQ.push(+x.toFixed(2));
const PIT0=12.8,PIT1=13.75;                       /* Pıtır elektrik süpürgesiyle girer */
const VAC=14.4,POP=16.4,SWELL=16.7,BOOM=18.0;     /* süpürge: emme → oyuncak fırlar → tıkanır → patlar */
const BONKC=19.55,GULP=20.65;                     /* oyuncak Mırmır'ın kafasına, sonra Dino'nun ağzına */
const SQN=[22.0,22.8],HAV1=23.4;                  /* Dino gıcırdar; Fıstık normal havlar */
const FACE=23.0,AGAIN=24.0,NOPE=24.7,PUF=25.3;    /* Pofi yüzünü kapatır; Pıtır tekrar dener; süpürge püf */
const DUET=[26.0,26.4,26.8],DUETB=[26.2,26.6,27.0];
const CATJ=28.0,CATL=28.6,MEOW=29.0;              /* Mırmır Pofi'nin kafasına atlar */
const OUTRO=31.2,SUB=D-2;
const SQD=[...SQF,BIG,...LOOPQ];                  /* Fıstık'ın bütün gıcırtıları */
const SQALL=[...SQD,...SQN,...DUET,CATJ-.05];     /* herkesi uyandıran gıcırtılar */
/* ---------- mekân ---------- */
const TBL={X:-150,Z:1760,W:380,D:230,H:280};      /* muayene masası; Fıstık üstünde */
const TVC={X:480,Z:2640,W:900,D:150,H:250};       /* TV dolabı; Mırmır üstünde uyur */
const TVS={x0:300,x1:700,y0:300,y1:590,Z:2560};
const STOOL={X:560,Z:2330,H:150};                 /* bekleme taburesi; Dino */
const CAN0={X:400,Z:1720};                        /* süpürge gövdesi (Pıtır'ın yanında) */
const SPOT={P:[-520,1640],T:[230,1660],D:[TBL.X,TBL.Z-20],C:[235,TVC.Z-20],N:[65,TVC.Z-30]};
const PX1=-440;
/* yardımcılar */
function hopSum(t,L,d,h){let y=0;for(const a of L){if(t>=a&&t<a+d){const u=(t-a)/d;y=Math.max(y,4*u*(1-u)*h)}}return y}
function since(t,L){let b=1e9;for(const a of L)if(t>=a)b=Math.min(b,t-a);return b}
/* ---------- izler ---------- */
function track(k,t){let X,Z,Y=0,walk=0,vis=true;
 if(k==='P'){X=SPOT.P[0];Z=SPOT.P[1];
  if(t>=WALK0){const u=easeIO(ramp(t,WALK0,WALK1));X=lerp(SPOT.P[0],PX1,u);if(u>0&&u<1)walk=1}
  if(inR(t,BIG,BIG+.5))Y=-0;                      /* eğilme gövde ölçeğinde */
  if(t>=BOOM){const u=easeOut(ramp(t,BOOM,BOOM+.5));X=lerp(PX1,-600,u);Y=Math.sin(u*Math.PI)*70}
  if(t>=21.0){const u=easeIO(ramp(t,21.0,21.8));X=lerp(-600,-480,u);if(u>0&&u<1)walk=1}
  }
 if(k==='T'){X=SPOT.T[0];Z=SPOT.T[1];if(t<PIT0)vis=false;
  if(inR(t,PIT0,PIT1)){const u=easeOut(ramp(t,PIT0,PIT1));X=lerp(1400,SPOT.T[0],u);walk=u<1?1:0}
  if(inR(t,VAC,POP))X+=Math.sin(t*40)*4;
  if(t>=BOOM){const u=easeOut(ramp(t,BOOM,BOOM+.5));X=lerp(SPOT.T[0],330,u);Y=Math.sin(u*Math.PI)*60}}
 if(k==='D'){X=SPOT.D[0];Z=SPOT.D[1];Y=TBL.H;
  Y+=hopSum(t,SQF,.4,70)+hopSum(t,LOOPQ,.22,38)+hopSum(t,DUETB,.3,40)+hopSum(t,[HAV1],.3,30);
  if(inR(t,BIG,BIGL)){const u=(t-BIG)/(BIGL-BIG);Y=TBL.H+4*u*(1-u)*330}
  if(inR(t,VAC,POP)){const u=easeIn(ramp(t,VAC,POP-.2));X=lerp(SPOT.D[0],-20,u)+Math.sin(t*50)*5*u}
  if(inR(t,POP,POP+.5)){const u=back(ramp(t,POP,POP+.5));X=lerp(-20,SPOT.D[0],u)}}
 if(k==='C'){X=SPOT.C[0];Z=SPOT.C[1];Y=TVC.H;
  Y+=hopSum(t,[BIG],.45,60)+hopSum(t,[BOOM],.6,140)}
 if(k==='N'){X=SPOT.N[0];Z=SPOT.N[1];Y=TVC.H;
  Y+=hopSum(t,SQN,.4,60)+hopSum(t,DUET,.35,50)+hopSum(t,[CATJ-.05],.4,70)+hopSum(t,[BOOM],.5,60)}
 if(k==='B'){X=1500;Z=2000;vis=false}
 return {X,Y,Z,walk,vis}}
const HGT={P:430,T:312,B:470,D:220,N:300,C:240};
const BASE={P:.92,T:.8,B:.82,D:.56,N:.7,C:.5};
const KEYS=['P','T','B','D','N','C'];
/* ---------- kamera: sabit 3B kadraj + 2B çerçeveler ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=760;return {x,y,z,h:fy-y*sF}}
const CAMFIX=fr(-120,1650,1650,1470);
function camAt3(t){return {x:CAMFIX.x,y:CAMFIX.y,z:CAMFIX.z,h:CAMFIX.h}}
/* [x0,x1,yc]: x0..x1 ekran genişliği, yc dikey merkez */
const SW=[10,1070,1120],ST=[90,810,1150],SF=[390,740,1230],SA=[140,1040,1140];
const CAM2=[[0,SF,0],[1.0,ST,.6],[BIG-.1,SW,.4],[BIGL+.2,ST,.6],[PIT0-.2,SW,.5],[VAC-.1,SA,.3],[BOOM+1.2,SW,.6],[GULP+.4,SA,.6]];
const PUNCH=[...SQF,BIG,POP,BOOM,GULP,SQN[0],CATL];
function cam2(t){let i=0;for(let j=0;j<CAM2.length;j++)if(t>=CAM2[j][0])i=j;let v=CAM2[i][1];
 if(i>0&&t<CAM2[i][0]+CAM2[i][2]){const u=easeIO((t-CAM2[i][0])/CAM2[i][2]);const p=CAM2[i-1][1];v=v.map((x,k)=>lerp(p[k],x,u))}
 let s=1080/(v[1]-v[0]);let cx=(v[0]+v[1])/2,yc=v[2];
 for(const a of PUNCH){const k=clamp(1-Math.abs(t-a-.05)/.18);s*=1+.035*k}
 const hw=540/s;cx=clamp(cx,hw,1080-hw);
 let sh=0;if(inR(t,VAC,POP))sh=2.5;if(inR(t,SWELL,BOOM))sh=2+4*ramp(t,SWELL,BOOM);if(inR(t,BOOM,BOOM+.9))sh=12*(1-ramp(t,BOOM,BOOM+.9));if(inR(t,CATL,CATL+.3))sh=5*(1-ramp(t,CATL,CATL+.3));
 return `translate(${540+Math.sin(t*83)*sh} ${yc+Math.cos(t*71)*sh*.8}) scale(${s}) translate(${-cx} -1255)`}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of KEYS){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*12))*14;
  const gY=k==='C'?TVC.H:(k==='N'?TVC.H:(k==='D'?TBL.H:0));
  const p=P3(w.X,yb,w.Z),g=P3(w.X,gY,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis&&w.Z-CAM.z>200,air:w.Y>gY+5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function catHead(o){if(CATSCR)return CATSCR;const f=o.C;return [f.x,f.y-150*f.s]}
function dMouth(o){const f=o.D;return [f.x+70*f.s,f.y-120*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];
 if(k==='CAT')return catHead(o);if(k==='DMOUTH')return dMouth(o);
 if(k==='DBELLY'){const f=o.D;return [f.x-10*f.s,f.y-70*f.s]}
 if(k==='DBACK'){const f=o.D;const ph=((TNOW-PAT0)%.5)/.5;return [f.x-20*f.s,f.y-(150-60*Math.sin(ph*Math.PI))*f.s]}
 if(k==='DTICK'){const f=o.D;return [f.x-30*f.s+Math.sin(TNOW*20)*40*f.s,f.y-60*f.s+Math.cos(TNOW*17)*20*f.s]}
 if(k==='TOY'){const q=toyPos(TNOW,o);return q?[q[0],q[1]]:dMouth(o)}
 if(k==='CAN')return wp(CAN0.X+(TNOW<PIT1?0:0),120,CAN0.Z);
 if(k==='NOZUP'){const f=o.T;return [f.x-420*f.s,f.y-520*f.s]}
 if(k==='NOZDN'){const f=o.T;return [f.x-300*f.s,f.y+40*f.s]}
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function OBST(){return []}
function curLine(){return null}
function speaker(){return null}
function lookFor(k,t){
 if(inR(t,BOOM-.05,BOOM+.6))return 'CAM';
 if(inR(t,BOOM+.6,GULP+.1)&&k!=='T'&&k!=='P')return 'TOY';
 if(inR(t,BOOM+.6,GULP+.1))return 'TOY';
 if(inR(t,GULP+.1,AGAIN)&&k!=='N')return 'N';
 if(inR(t,CATJ-.2,CATL+.3)&&k!=='C')return 'CAT';
 if(k==='P'){if(inR(t,FACE,AGAIN))return 'CAM';if(inR(t,AGAIN,PUF+.6))return 'T';if(inR(t,DUET[0],CATJ))return 'N';if(t>=CATL+.3)return 'CAM';if(inR(t,PIT0,PIT1+.3))return 'T';return 'D'}
 if(k==='T'){if(inR(t,VAC,BOOM))return 'D';if(inR(t,AGAIN,PUF+.6))return 'N';if(t>=CATL+.3)return 'P';return 'D'}
 if(k==='D'){if(inR(t,VAC,POP))return 'T';if(inR(t,AGAIN,CATJ))return 'N';return 'P'}
 if(k==='C'){return 'D'}
 if(k==='N'){if(t>=CATJ)return 'P';return 'D'}
 return 'D'}
/* ---------- POFİ (doktor) ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='flat',H={m:'rest'};const tg=faceOf(o,lookFor('P',t));
 if(t<WALK0){brow=6;wide=since(t,SQF)<.8;H={m:'chin'}}
 if(inR(t,STE0,STE1)){H={m:'point',tg:'DBELLY',len:240};lid=.25;brow=4}
 if(inR(t,SQF[2],SQF[2]+1.0)){wide=true;brow=14;c.rot=-7*Math.sin(ramp(t,SQF[2],SQF[2]+.5)*Math.PI)}
 if(inR(t,PAT0,BIG)){H={m:'point',tg:'DBACK',len:240};lid=.3;brow=-2}
 if(inR(t,BIG,BIGL+.3)){H={m:'head'};wide=true;brow=12}
 if(inR(t,BIGL+.3,FTH0)){lid=.35;brow=-6}
 if(inR(t,FTH0,FTH1)){H={m:'point',tg:'DTICK',len:250};lid=t<LOOP0?.2:0;wide=t>=LOOP0;brow=t>=LOOP0?10:0}
 if(inR(t,FTH1,VAC)){wide=true;brow=8}
 if(inR(t,VAC,BOOM)){H={m:'head'};wide=true;brow=12}
 if(inR(t,BOOM,BOOM+1.4)){H={m:'up'};eyes=inR(t,BOOM,BOOM+.5)?'blink':'open';wide=t>BOOM+.5}
 if(inR(t,BOOM+1.4,GULP+.3)){wide=true}
 if(inR(t,GULP+.3,FACE)){wide=true;brow=10}
 if(inR(t,FACE,AGAIN)){H={m:'head'};lid=.6;brow=-8}
 if(inR(t,AGAIN,PUF+.5)){wide=true;brow=12;H={m:'up'};c.yaw=Math.sin((t-AGAIN)*16)*.35}
 if(inR(t,PUF+.5,DUET[0])){lid=.4;brow=-6;H={m:'hips'}}
 if(inR(t,DUET[0],CATJ)){lid=.5+.1*ramp(t,DUET[0],CATJ);brow=-8;H={m:'hips'}}
 if(t>=CATJ){H={m:'rest'};lid=.55;brow=-8}
 if(inR(t,CATL,CATL+.35))eyes='blink';
 if(tg&&!inR(t,AGAIN,PUF+.5))c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);
 {const q=sqz(t,[[SQF[2],.12],[BIG+.1,.14],[BOOM,.18],[CATL,.2],[WALK1,.05]]);c.sy*=1-q;c.sx*=1+q*.8}
 if(inR(t,BIG,BIGL)){const k=Math.sin(ramp(t,BIG,BIGL)*Math.PI);c.sy*=1-.12*k;c.sx*=1+.06*k}
 if(t>=DUET[0]&&t<CATJ){c.sy*=1-.05*ramp(t,DUET[0],DUET[0]+.6)}
 Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:inR(t,VAC,BOOM)});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:TS_*f.s*BASE.T/.74,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'pointL',tg:'NOZUP',len:200};let tg=faceOf(o,lookFor('T',t));
 if(inR(t,PIT0,VAC)){wide=true;brow=8}
 if(inR(t,VAC-.3,BOOM)){H={m:'pointL',tg:'DMOUTH',len:230};closed=t<SWELL?'smile':'flat';wide=t>=SWELL;c.rot=Math.sin(t*36)*(t<POP?2.5:4)}
 if(inR(t,BOOM,AGAIN)){H={m:'pointL',tg:'NOZDN',len:180};closed='flat';wide=t<BOOM+1.4;eyes=inR(t,BOOM,BOOM+.5)?'blink':'open';lid=t>BOOM+1.4?.25:0}
 if(inR(t,AGAIN,PUF)){H={m:'pointL',tg:'NOZUP',len:220};closed='smile';brow=8}
 if(inR(t,PUF,DUET[0])){H={m:'pointL',tg:'NOZDN',len:180};closed='flat';lid=.35;brow=-4}
 if(t>=DUET[0]){H={m:'pointL',tg:'NOZDN',len:180};closed='smile';lid=.1}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(o.T.walk)c.yaw=-.35;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 {const q=sqz(t,[[PIT1,.12],[BOOM,.16],[PUF,.08]]);c.sy*=1-q;c.sx*=1+q*.8}
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
function backArms(q,t,o){['TbArmLo','TbArmLi','TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',''))}
/* ---------- Fıstık, Mırmır, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const sq=since(t,SQD)<.3;const vac=inR(t,VAC,POP);const happy=t>=POP+.6;
 let mouth=sq?'O':(happy?'pant':'w'),eyes=sq?'closed':(happy&&inR(t,HAV1,HAV1+.5)?'happy':'open'),rot=0,sy=1,earL=0,earR=0,tail=Math.sin(t*(happy?14:8))*24;
 if(inR(t,BIG,BIGL)){rot=(t-BIG)/(BIGL-BIG)*360;mouth='O';eyes='open'}
 if(vac){const u=ramp(t,VAC,POP);mouth='O';rot=-10-8*u;sy=1-.18*u;earL=-40;earR=-40;dx=-300}
 if(inR(t,POP,POP+.2)){mouth='O';sy=1.15}
 if(inR(t,HAV1,HAV1+.4)||since(t,DUETB)<.3){mouth='open';eyes='happy'}
 {const q=sqz(t,[...SQF.map(a=>[a+.38,.15]),[BIGL,.25],[POP+.4,.2]]);sy*=1-q}
 return {S:S_,px:f.x,py:f.y-130*S_,rot,sy,yaw:clamp(dx/700,-1,1)*.35,tail,earL:sq?-30:earL,earR:sq?30:earR,eyes,pup:[clamp(dx/40,-11,11),-4],ps:1,mouth}}
function CS(t,o){const f=o.C;let x=f.x,y=f.y,sc=.8*f.s,tilt=0,yaw=0,eyes='closed',mouth='w',lid=0,sy=1+.02*Math.sin(t*2.2),paw=false;CATSCR=null;
 const s=since(t,SQALL);const n=SQALL.filter(a=>a<=t).length;
 if(s<.9){eyes='open';lid=Math.min(.55,.1+n*.03)}
 if(inR(t,LOOP0,FTH1+.6)){eyes='open';lid=.45;tilt=Math.sin(t*18)*6;paw=true}
 if(inR(t,BOOM,BONKC)){eyes='open';lid=0}
 if(inR(t,BONKC,BONKC+.35)){eyes='closed';sy*=.82}
 if(t>=BONKC+.35){eyes='open';lid=.5}
 if(inR(t,DUET[0],CATJ)){tilt=Math.sin(t*20)*5;paw=true;lid=.6}
 if(t>=CATJ){const hd=headTop(o,'P');const P=o.P;const u=ramp(t,CATJ,CATL);const e=easeIO(u);
  const hs=.8*P.s*1.05;x=lerp(f.x,hd[0]+10*P.s,e);y=lerp(f.y,hd[1]+30*P.s,e)-Math.sin(u*Math.PI)*260;sc=lerp(sc,hs,e);eyes='open';lid=u<1?0:.55;
  if(u>=1){const q=sqz(t,[[CATL,.25]]);sy*=1-q}CATSCR=[x,y-150*sc/.8]}
 if(inR(t,MEOW,MEOW+.6))mouth='meow';
 return {x,y,sc,pose:'loaf',yaw,tilt,eyes,look:[-6,4],mouth,tail:Math.sin(t*2)*14,crown:false,lid,sy,paw}}
function BS(t,o){const f=o.B;return {x:f.x,y:f.y,s:f.s*BASE.B,svg:''}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));
 const sq=since(t,[...SQN,...DUET,CATJ-.05])<.35;const want=inR(t,BONKC,GULP);const gulp=inR(t,GULP,GULP+.5);
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),clamp((tg[1]-(f.y-200*s))/40,-6,8)],mouth:want||sq?'open':'smile',flash:false,arm:sq?-120:(want?-90:10),eyes:inR(t,SQN[1],SQN[1]+.6)||since(t,DUET)<.35?'happy':'open',tail:Math.sin(t*(sq?14:6))*14,rot:sq?Math.sin(t*20)*8:0};
 let k=1;if(gulp)k=1+.1*Math.sin(ramp(t,GULP,GULP+.5)*Math.PI);
 return {x:f.x,y:f.y,s:s*k,svg:dinoSVG(st)}}
/* ---------- eşyalar ---------- */
const z_=(Z)=>FOC/Math.max(30,Z-CAM.z);
function duckSVG(){return `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><ellipse cx="0" cy="10" rx="46" ry="32" fill="#FFD23F"/><circle cx="-18" cy="-26" r="24" fill="#FFD23F"/><path d="M-40 -28 L-64 -20 L-40 -14Z" fill="#FF8A2A"/><circle cx="-22" cy="-32" r="5" fill="${INK}" stroke="none"/><path d="M8 0 Q30 -14 40 6" fill="none" stroke-width="5"/><ellipse cx="-4" cy="-2" rx="10" ry="6" fill="#FFF" stroke="none" opacity=".6"/></g>`}
function featherSVG(){return `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M0 0 Q-30 -70 -10 -150 Q30 -90 0 0Z" fill="#FF8FA3"/><path d="M0 0 Q-6 -70 -10 -150" fill="none" stroke-width="3"/><path d="M-4 -40 L-22 -52 M-6 -70 L-24 -84 M-3 -60 L12 -72 M-5 -95 L10 -108" stroke-width="3"/></g>`}
function chestSVG(){return `<g stroke="${INK}" stroke-width="6"><circle r="22" fill="#C9CED8"/><circle r="11" fill="#8C99A6"/></g>`}
/* oyuncak yolu → [x,y,ölçek,dönüş] (ekran) */
function toyPos(t,o){
 if(inR(t,POP,POP+.2)){const a=dMouth(o),b=nozzle(o);const u=ramp(t,POP,POP+.2);return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)-Math.sin(u*Math.PI)*30,o.D.s,u*300]}
 if(inR(t,BOOM,BONKC)){const a=nozzle(o);const c=catHead(o);const u=ramp(t,BOOM,BONKC);return [lerp(a[0],c[0],u),lerp(a[1],c[1]-40*o.C.s,u)-Math.sin(u*Math.PI)*900,lerp(o.T.s,o.C.s,u),u*900]}
 if(inR(t,BONKC,GULP)){const c=catHead(o);const f=o.N;const m=[f.x+10*f.s,f.y-150*f.s];const u=ramp(t,BONKC,GULP);return [lerp(c[0],m[0],u),lerp(c[1]-40*o.C.s,m[1],u)-Math.sin(u*Math.PI)*260,lerp(o.C.s,f.s,u),900+u*500]}
 return null}
function nozzle(o){const h=$('ThandL');return [+h.getAttribute('cx'),+h.getAttribute('cy')]}
function canW(t){const X=(t<PIT1?track('T',t).X:SPOT.T[0])-250;const p=P3(X,0,1600);return [p[0],p[1],p[2]]}
function canK(t){if(t<SWELL)return 1;if(t<BOOM)return 1+.55*easeIn(ramp(t,SWELL,BOOM))+.04*Math.sin(t*60);return 0}
function items(t,o){const r=[];
 /* TV dolabı + TV (sakin kanal) */
 {let h=cub(TVC.X,TVC.Z,TVC.W,TVC.D,TVC.H,'#F2E6D6','url(#cabG2)','#C9B49A');
  for(const dx of [-120,120])h+=rectW(TVC.X+dx-110,30,TVC.X+dx+110,TVC.H-30,TVC.Z-TVC.D/2-1,'none',`stroke="#C9B49A" stroke-width="4"`);
  h+=cub(TVC.X,TVC.Z+10,TVS.x1-TVS.x0+60,70,40,'#3A3F52','#2A2E3C','#22252F',TVC.H);
  h+=rectW(TVS.x0-30,TVS.y0-30,TVS.x1+30,TVS.y1+30,TVS.Z,'#2A2E3C',`stroke="${INK}" stroke-width="6" stroke-linejoin="round"`);
  const a=P3(TVS.x0,TVS.y1,TVS.Z-1),b=P3(TVS.x1,TVS.y0,TVS.Z-1);
  h+=`<svg x="${a[0]}" y="${a[1]}" width="${b[0]-a[0]}" height="${b[1]-a[1]}" viewBox="-205 -150 410 300" preserveAspectRatio="none"><rect x="-205" y="-150" width="410" height="300" fill="#BFF0FF"/><rect x="-205" y="60" width="410" height="90" fill="#7CCF6B"/><circle cx="${-120+((t*30)%260)}" cy="-60" r="40" fill="#FFF" opacity=".9"/><path d="M-60 60 Q0 ${10+Math.sin(t*3)*10} 60 60Z" fill="#5FAE45"/></svg>`;
  h+=rectW(TVS.x0,TVS.y0,TVS.x1,TVS.y1,TVS.Z-1.5,'none',`stroke="${INK}" stroke-width="4"`);
  r.push([z_(TVC.Z+TVC.D/2),h])}
 /* muayene masası */
 {let h='';for(const dx of [-150,150])for(const dz of [-80,80])h+=cub(TBL.X+dx,TBL.Z+dz,26,26,TBL.H-40,'#9AA6B2','#8C99A6','#7E8A96');
  h+=cub(TBL.X,TBL.Z,TBL.W,TBL.D,40,'#8FE0D0','url(#padG)','#4FB8A6',TBL.H-40);
  h+=cub(TBL.X,TBL.Z,TBL.W-120,TBL.D-20,4,'#FFFFFF','#E8EEF2','#DCE2EA',TBL.H);
  h+=cub(TBL.X,TBL.Z,TBL.W-30,TBL.D-40,20,'#C9CED8','#B8BEC8','#A6ACB8',40);
  r.push([z_(TBL.Z+TBL.D/2),h])}
 /* steteskop göğüs parçası: Pofi'nin elinde, boynundaki steteskoba hortumla bağlı */
 if(inR(t,STE0,STE1)){const h=$('PhandR');const x=+h.getAttribute('cx'),y=+h.getAttribute('cy');const p=o.P;const nk=[p.x+60*p.s,p.y-150*p.s];
  r.push([o.P.s+2e-4,`<path d="M${nk[0]} ${nk[1]} Q${(nk[0]+x)/2} ${Math.max(nk[1],y)+60*p.s} ${x} ${y}" fill="none" stroke="${INK}" stroke-width="${14*p.s}" stroke-linecap="round"/><path d="M${nk[0]} ${nk[1]} Q${(nk[0]+x)/2} ${Math.max(nk[1],y)+60*p.s} ${x} ${y}" fill="none" stroke="#4A5BD9" stroke-width="${7*p.s}" stroke-linecap="round"/><g transform="translate(${x+16*p.s} ${y}) scale(${p.s*1.2})">${chestSVG()}</g>`])}
 /* tüy */
 if(inR(t,FTH0,FTH1)){const h=$('PhandR');const x=+h.getAttribute('cx'),y=+h.getAttribute('cy');const k=back(clamp((t-FTH0)/.25))*(1-ramp(t,FTH1-.2,FTH1));
  r.push([o.P.s+2e-4,`<g transform="translate(${x} ${y}) rotate(${60+Math.sin(t*26)*25}) scale(${o.P.s*1.3*k})">${featherSVG()}</g>`])}
 /* elektrik süpürgesi: gövde + hortum + ağız */
 if(o.T.vis){const T=o.T;const cw=canW(t);const cx=cw[0],cy=cw[1];const s=cw[2];const k=canK(t);const n=nozzle(o);const broke=t>=BOOM;
  const top=[cx-40*s,cy-150*s*(broke?.7:k)];let h='';
  /* hortum */
  const hp=`M${top[0]} ${top[1]} C${top[0]-60*s} ${top[1]-180*s} ${n[0]+160*s} ${n[1]+180*s} ${n[0]+30*s} ${n[1]+10*s}`;
  h+=`<path d="${hp}" fill="none" stroke="${INK}" stroke-width="${30*s}" stroke-linecap="round"/><path d="${hp}" fill="none" stroke="#3B7FE0" stroke-width="${18*s}" stroke-linecap="round"/><path d="${hp}" fill="none" stroke="#7FB4FF" stroke-width="${4*s}" stroke-dasharray="${10*s} ${14*s}"/>`;
  /* gövde */
  if(!broke){h+=`<g transform="translate(${cx} ${cy}) scale(${s*k} ${s*(1+(k-1)*1.2)})"><ellipse cx="0" cy="4" rx="120" ry="18" fill="#000" opacity=".18"/><rect x="-110" y="-150" width="220" height="140" rx="60" fill="#E8413C" stroke="${INK}" stroke-width="8"/><rect x="-80" y="-176" width="120" height="40" rx="16" fill="#3A3F52" stroke="${INK}" stroke-width="7"/><circle cx="-70" cy="-10" r="24" fill="#3A3F52" stroke="${INK}" stroke-width="7"/><circle cx="70" cy="-10" r="24" fill="#3A3F52" stroke="${INK}" stroke-width="7"/><ellipse cx="-40" cy="-110" rx="40" ry="14" fill="#FFF" opacity=".45"/><circle cx="60" cy="-90" r="14" fill="${inR(t,VAC,BOOM)?'#3DD66B':'#FFD23F'}" stroke="${INK}" stroke-width="5"/></g>`}
  else{h+=`<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cx="0" cy="4" rx="120" ry="18" fill="#000" opacity=".18"/><path d="M-110 -10 L-110 -80 L-80 -60 L-60 -110 L-30 -70 L0 -120 L30 -70 L60 -105 L80 -60 L110 -85 L110 -10Z" fill="#E8413C" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="-70" cy="-10" r="24" fill="#3A3F52" stroke="${INK}" stroke-width="7"/><circle cx="70" cy="-10" r="24" fill="#3A3F52" stroke="${INK}" stroke-width="7"/></g>`}
  r.push([T.s+1e-4,h]);
  /* ağız (elde) */
  const tgp=inR(t,VAC-.3,BOOM)?dMouth(o):faceOf(o,t<VAC?'NOZUP':(inR(t,AGAIN,PUF)?'NOZUP':'NOZDN'));const ang=Math.atan2(tgp[1]-n[1],tgp[0]-n[0])*180/Math.PI;
  r.push([T.s+3e-4,`<g transform="translate(${n[0]} ${n[1]}) rotate(${ang}) scale(${s*1.35})"><path d="M-10 -16 L70 -30 L70 30 L-10 16Z" fill="#E8413C" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="62" y="-34" width="16" height="68" rx="6" fill="#5A6070" stroke="${INK}" stroke-width="6"/></g>`])}
 /* oyuncak ördek */
 {const q=toyPos(t,o);if(q)r.push([Math.max(o.D.s,o.T.s)+5e-4,`<g transform="translate(${q[0]} ${q[1]}) rotate(${q[3]}) scale(${q[2]*.9})">${duckSVG()}</g>`])}
 return r}
/* ---------- efektler ---------- */
function fxWorld(t,o){let h='';
 const D_=o.D;const dh=[D_.x,D_.y-200*D_.s];
 /* Fıstık gıcırdar */
 for(const a of SQD){const big=a===BIG;h+=burstFX(dh[0]+30,dh[1]-20,a,t,big?110:70,'#FFF36A',.25)}
 h+=dustFX(D_.x,o.D.gy,BIGL,t,6,30);
 for(const a of PATS)if(t>a&&t<a+.3)h+=puffS(D_.x-30*D_.s,D_.y-150*D_.s,(18+((t-a)/.3)*30)*D_.s,.7*(1-(t-a)/.3));
 /* steteskop: kulağa gıcırtı */
 if(o.P.vis){const hd=headTop(o,'P');h+=ringFX(hd[0],hd[1]+60,SQF[2],t,200,.4,'#FFF36A')+sparkFX(hd[0],hd[1]+20,SQF[2],t,8,190,.7)}
 /* gıdıklama kahkaha parıltıları */
 if(inR(t,LOOP0,LOOP1+.3))for(const a of LOOPQ)h+=sparkFX(dh[0],dh[1],a,t,4,90,.4,'#FFD23F');
 /* Pıtır koşarak girer */
 if(o.T.vis&&inR(t,PIT0,PIT1+.3))for(let i=0;i<3;i++){const ph=((t*5+i/3)%1);h+=puffS(o.T.x+(60+ph*90)*o.T.s,o.T.gy-ph*20,(12+ph*18)*o.T.s*1.4,.55*(1-ph))}
 /* emme: toz ve kâğıtlar ağza akar */
 if(inR(t,VAC,BOOM)&&o.T.vis){const n=nozzle(o);for(let i=0;i<10;i++){const ph=((t*1.6+i/10)%1);const a=hsh(i)*6.28;const r0=(260+hsh(i*7)*200)*o.T.s;const x=n[0]-40+Math.cos(a)*r0*(1-ph),y=n[1]+Math.sin(a)*r0*.6*(1-ph);
   h+=i%3?`<path d="M${x} ${y} L${x+(n[0]-x)*.12} ${y+(n[1]-y)*.12}" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${.8*Math.sin(ph*Math.PI)}"/>`:`<rect x="${x}" y="${y}" width="16" height="20" fill="#FFF" stroke="${INK}" stroke-width="2" opacity="${Math.sin(ph*Math.PI)}" transform="rotate(${t*400+i*40} ${x} ${y})"/>`}}
 /* PÖP: oyuncak çıkar */
 {const m=dMouth(o);h+=burstFX(m[0],m[1],POP,t,80,'#FFFFFF',.25)}
 /* BOOM */
 if(o.T.vis){const T=o.T;const cw=canW(t);const cx=cw[0],cy=cw[1]-90*cw[2];h+=burstFX(cx,cy,BOOM,t,300,'#FFD23F',.45)+ringFX(cx,cy,BOOM,t,520,.5);
  if(inR(t,BOOM,BOOM+1.6)){const k=ramp(t,BOOM,BOOM+1.6);for(let i=0;i<16;i++){const a=hsh(i+3)*6.28,d=(120+hsh(i*5)*520)*(.3+.7*Math.pow(k,.4));h+=puffS(cx-140+Math.cos(a)*d,cy-60+Math.sin(a)*d*.55-k*60,(60+hsh(i*9)*70)*(1+k*.6),(1-k)*.95,'#E9E2D6')}}
  if(inR(t,PUF,PUF+.8)){const k=ramp(t,PUF,PUF+.8);h+=puffS(cx+10,cy-40-k*80,(20+k*40),(1-k)*.9,'#CFC8BC')}}
 /* Mırmır'a bonk, Dino yutar */
 {const c=catHead(o);h+=sparkFX(c[0],c[1]-40,BONKC,t,6,100,.6)}
 /* Dino gıcırdar */
 if(o.N.vis){const f=o.N;for(const a of [...SQN,...DUET,CATJ-.05])h+=burstFX(f.x+20,f.y-260*f.s,a,t,60,'#FFF36A',.22)}
 /* Mırmır Pofi'ye iner */
 if(o.P.vis){const hd=headTop(o,'P');h+=dustFX(hd[0],hd[1]+30,CATL,t,4,22)}
 return h}
function overlay(t,o){let h='',w='';
 const D_=o.D;const dh=[D_.x,D_.y-260*D_.s];
 for(const [i,a] of SQF.entries())w+=word(dh[0]+80+i*10,dh[1]-30,'GIK!',(t-a)/.6,'#FFD23F',-8+i*8,i===2?96:70);
 w+=word(dh[0],dh[1]-120,'GIIIK!',(t-BIG)/.8,'#FFD23F',6,100);
 for(const [i,a] of LOOPQ.entries())if(i%2===0)w+=word(dh[0]+(i%4?-110:110),dh[1]-40-(i%3)*30,'GIK',(t-a)/.45,i%4?'#FFD23F':'#FF8FA3',i%4?-10:10,58);
 for(const a of PATS)w+=word(D_.x-140*D_.s,D_.y-220*D_.s,'pat',(t-a)/.4,'#FFFFFF',-6,44);
 if(o.T.vis&&inR(t,VAC,BOOM)){const n=nozzle(o);w+=word(n[0]+60,n[1]-150,'VIRRRR',(t-VAC)/(BOOM-VAC),'#6FD0FF',Math.sin(t*30)*3,62)}
 {const m=dMouth(o);w+=word(m[0]-20,m[1]-110,'PÖP!',(t-POP)/.6,'#FFFFFF',-8,84)}
 w+=word(560,820,'KABUM!',(t-BOOM)/1.1,'#FF8A2A',Math.sin(t*30)*4,130);
 {const c=catHead(o);w+=word(c[0]+70,c[1]-70,'TONK!',(t-BONKC)/.6,'#FFFFFF',8,58)}
 if(o.N.vis){const f=o.N;const top=[f.x,f.y-330*f.s];w+=word(top[0]-30,top[1]-10,'GULP!',(t-GULP)/.7,'#3DD66B',-6,62);
  for(const [i,a] of [...SQN,...DUET].entries())w+=word(top[0]+(i%2?-60:60),top[1]-40,'GIK!',(t-a)/.5,'#FFD23F',i%2?-10:10,64);
  w+=word(top[0],top[1]-60,'GIIIK!',(t-CATJ+.05)/.7,'#FFD23F',0,80)}
 w+=word(dh[0]+40,dh[1]-40,'HAV!',(t-HAV1)/.6,'#FFFFFF',-8,66);
 for(const a of DUETB)w+=word(dh[0]-60,dh[1]-30,'HAV!',(t-a)/.4,'#FFFFFF',8,52);
 if(o.T.vis){const cw=canW(t);w+=word(cw[0],cw[1]-230*cw[2],'pöf',(t-PUF)/.7,'#CFC8BC',-6,52)}
 {const c=catHead(o);w+=word(c[0]+90,c[1]-60,'MIYAV!',(t-MEOW)/.8,'#FFFFFF',6,58)}
 h+=`<g transform="${cam2(t)}">${fxWorld(t,o)}${w}</g>`;
 {const fa=inR(t,VAC,BOOM)?.6*Math.min(1,(t-VAC)/.3):0;if(fa>0&&o.T.vis){const n=nozzle(o);h+=focusFX(t,fa*.6,540,900)}
  for(const [t0,a0] of [[BOOM,.55],[BIG,.15],[POP,.2],[CATL,.15]]){const k=(t-t0)/.12;if(k>0&&k<1)h+=`<rect width="1080" height="1920" fill="#FFFFFF" opacity="${a0*(1-k)}"/>`}}
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#0E2A3A" opacity="${.78*k}"/><g transform="translate(540 600) scale(${s2})"><text y="0" font-size="96" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="16" paint-order="stroke">DOKTOR POFİ</text><text y="120" font-size="80" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="16" paint-order="stroke">SIRADAKİ HASTA</text><text y="225" font-size="80" text-anchor="middle" fill="#FF8FA3" stroke="${INK}" stroke-width="16" paint-order="stroke">KİM OLSUN?</text></g>`;
  if(t>=SUB){const k2=back(ramp(t,SUB,SUB+.35));h+=`<g transform="translate(540 1320) scale(${k2})"><rect x="-260" y="-70" width="520" height="140" rx="70" fill="#E8413C" stroke="${INK}" stroke-width="10"/><text y="26" font-size="72" text-anchor="middle" fill="#FFFFFF">ABONE OL!</text></g>`}}
 return h}
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#E6F6F2"/>`;
 /* tavan */
 h+=poly([[-RX,RY,-600],[RX,RY,-600],[RX,RY,RZ],[-RX,RY,RZ]],'url(#ceilG)');
 for(let z=200;z<RZ;z+=300)h+=line3([-RX,RY-1,z],[RX,RY-1,z],'#D8E2E6',3);
 /* yan duvarlar */
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'url(#sideG)')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'url(#sideG)');
 h+=poly([[-RX+1,0,-600],[-RX+1,0,RZ],[-RX+1,420,RZ],[-RX+1,420,-600]],'#FFFFFF')+poly([[RX-1,0,-600],[RX-1,0,RZ],[RX-1,420,RZ],[RX-1,420,-600]],'#F4F8FA');
 /* arka duvar: üst pastel, alt beyaz fayans */
 h+=rectW(-RX,0,RX,RY,RZ,'url(#wallG)');
 for(let x=-RX;x<RX;x+=120)h+=rectW(x,430,x+60,RY,RZ-1,'#FFFFFF','opacity=".22"');
 h+=rectW(-RX,0,RX,420,RZ-1,'#FFFFFF');for(let x=-RX;x<=RX;x+=90)h+=line3([x,0,RZ-1.5],[x,420,RZ-1.5],'#D5E6EC',3);for(let y=90;y<420;y+=90)h+=line3([-RX,y,RZ-1.5],[RX,y,RZ-1.5],'#D5E6EC',3);
 h+=rectW(-RX,410,RX,445,RZ-2,'#4FB8A6',`stroke="${INK}" stroke-width="3"`)+rectW(-RX,0,RX,30,RZ-2,'#3E9C8E');
 /* pencere */
 {const x0=-960,x1=-520,y0=640,y1=1120,Z=RZ-3;h+=rectW(x0-24,y0-24,x1+24,y1+24,Z,'#FFFFFF',`stroke="${INK}" stroke-width="5"`)+rectW(x0,y0,x1,y1,Z-.2,'url(#skyW)');
  const a=P3(x0,y1,Z-.3),b=P3(x1,y0,Z-.3);h+=`<svg x="${a[0]}" y="${a[1]}" width="${b[0]-a[0]}" height="${b[1]-a[1]}" viewBox="0 0 440 480" preserveAspectRatio="none">${cloud2(120+((t*10)%300),110,.6)}${cloud2(330,190,.45)}<ellipse cx="220" cy="520" rx="320" ry="150" fill="#7CCF6B" stroke="${INK}" stroke-width="4"/>${blob(90,330,[[0,0,70],[-50,20,50],[50,18,52],[10,-50,50]],'url(#leafG2)',4,'#B8F08A')}</svg>`;
  h+=rectW((x0+x1)/2-8,y0,(x0+x1)/2+8,y1,Z-.4,'#FFFFFF',`stroke="${INK}" stroke-width="2"`)+rectW(x0,(y0+y1)/2-8,x1,(y0+y1)/2+8,Z-.4,'#FFFFFF',`stroke="${INK}" stroke-width="2"`);
  for(const s of [-1,1]){const cx=s<0?x0-40:x1+40;h+=poly([[cx-70,y1+70,Z-.6],[cx+70,y1+70,Z-.6],[cx+40+Math.sin(t*1.3)*6,y0-40,Z-.6],[cx-50,y0-40,Z-.6]],'url(#curG)',`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)}
  h+=rectW(x0-130,y1+64,x1+130,y1+90,Z-.7,'#B07A4A',`stroke="${INK}" stroke-width="4"`)}
 /* göz tablosu */
 {const p=P3(-170,900,RZ-3);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><rect x="-150" y="-230" width="300" height="440" rx="14" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/><rect x="-150" y="-230" width="300" height="60" rx="14" fill="#E8413C" stroke="${INK}" stroke-width="8"/><path d="M-14 -214 h28 v-0 M0 -226 v36 M-18 -200 h36" stroke="#FFF" stroke-width="10"/>${[['E',110,-110],['F P',72,-20],['T O Z',52,50],['L P E D',38,110],['P E C F D',28,160]].map(([s,f,y])=>`<text y="${y}" font-size="${f}" text-anchor="middle" fill="${INK}">${s}</text>`).join('')}</g>`}
 /* saat */
 {const p=P3(-170,1300,RZ-3);const s=p[2];h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${s})"><circle r="90" fill="#FFFFFF" stroke="${INK}" stroke-width="10"/><circle r="76" fill="#FFF6E0"/>${[...Array(12)].map((_,i)=>`<rect x="-4" y="-70" width="8" height="16" fill="${INK}" transform="rotate(${i*30})"/>`).join('')}<path d="M0 0 L0 -46" stroke="${INK}" stroke-width="10" stroke-linecap="round" transform="rotate(${t*6})"/><path d="M0 0 L0 -62" stroke="#E8413C" stroke-width="5" stroke-linecap="round" transform="rotate(${t*120})"/><circle r="9" fill="${INK}"/></g>`}
 /* ilaç dolabı */
 {const x0=780,x1=1120,y0=520,y1=1180,Z=RZ-3;h+=rectW(x0,y0,x1,y1,Z,'url(#cabG2)',`stroke="${INK}" stroke-width="6"`);
  for(const [yy,cols] of [[620,['#E8413C','#3DB84A','#3B7FE0','#FFD23F']],[820,['#9D7CFF','#FF8A2A','#4FB8A6','#E8413C']],[1020,['#3B7FE0','#FFD23F','#FF6FA8','#3DB84A']]]){h+=rectW(x0+16,yy-20,x1-16,yy-6,Z-.3,'#C9B49A');
   cols.forEach((c,i)=>{const p=P3(x0+60+i*75,yy,Z-.5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><rect x="-24" y="-90" width="48" height="84" rx="12" fill="${c}" stroke="${INK}" stroke-width="6"/><rect x="-28" y="-106" width="56" height="20" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/><rect x="-16" y="-66" width="32" height="30" fill="#FFFFFF" opacity=".85"/><rect x="-16" y="-84" width="8" height="60" rx="4" fill="#FFF" opacity=".4"/></g>`})}
  h+=rectW(x0+8,y0+8,(x0+x1)/2-4,y1-8,Z-.7,'#BFE8FF','opacity=".25" stroke="'+INK+'" stroke-width="4"')+rectW((x0+x1)/2+4,y0+8,x1-8,y1-8,Z-.7,'#BFE8FF','opacity=".25" stroke="'+INK+'" stroke-width="4"');
  {const p=P3((x0+x1)/2,y1+90,Z-.5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><rect x="-60" y="-60" width="120" height="120" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/><path d="M-16 -42 h32 v26 h26 v32 h-26 v26 h-32 v-26 h-26 v-32 h26z" fill="#E8413C" stroke="${INK}" stroke-width="5"/></g>`}}
 /* poster: diş */
 {const p=P3(440,980,RZ-3);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><rect x="-150" y="-170" width="300" height="300" rx="16" fill="#FFE0A8" stroke="${INK}" stroke-width="8"/><path d="M-70 -110 Q-100 -40 -60 40 Q-50 90 -30 90 Q-14 40 0 30 Q14 40 30 90 Q50 90 60 40 Q100 -40 70 -110 Q40 -140 0 -110 Q-40 -140 -70 -110Z" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/><circle cx="-26" cy="-50" r="9" fill="${INK}"/><circle cx="26" cy="-50" r="9" fill="${INK}"/><path d="M-20 -20 Q0 0 20 -20" fill="none" stroke="${INK}" stroke-width="7"/>${[-120,120].map(x=>`<path transform="translate(${x} -120) rotate(${t*60})" d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" fill="#FFF" stroke="${INK}" stroke-width="3"/>`).join('')}</g>`}
 /* tavan lambaları */
 for(const [X,Z] of [[-500,1500],[400,1700]]){const a=P3(X,RY,Z),b=P3(X,RY-120,Z);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="${5*b[2]}"/><path transform="translate(${b[0]} ${b[1]}) scale(${b[2]})" d="M-90 60 Q-80 -10 0 -10 Q80 -10 90 60Z" fill="url(#lampG)" stroke="${INK}" stroke-width="7"/><ellipse cx="${b[0]}" cy="${b[1]+62*b[2]}" rx="${50*b[2]}" ry="${14*b[2]}" fill="#FFF6C8"/>`}
 /* zemin: dama fayans */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#EAF4F8');
 for(let z=200,j=0;z<RZ;z+=200,j++)for(let x=-RX,i=0;x<RX;x+=200,i++)if((i+j)%2)h+=poly([[x,1,z],[x+200,1,z],[x+200,1,z+200],[x,1,z+200]],'#BFE3EC');
 h+=poly([[-RX,2,RZ-420],[RX,2,RZ-420],[RX,2,RZ],[-RX,2,RZ]],'url(#aoF2)');
 /* ön plan: halı + alet arabası + bitki */
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([-120+Math.cos(u)*620,3,1700+Math.sin(u)*260]);b.push([-120+Math.cos(u)*540,4,1700+Math.sin(u)*210])}h+=poly(a,'#FF8FA3',`stroke="${INK}" stroke-width="5"`)+poly(b,'none',`stroke="#FFFFFF" stroke-width="7" stroke-dasharray="20 14"`)}
 {const X=-470,Z=1150;h+=cub(X,Z,300,170,16,'#E6EEF4','#C9CED8','#A6ACB8',150)+cub(X,Z,300,170,14,'#E6EEF4','#C9CED8','#A6ACB8',20);for(const dx of [-130,130])h+=line3([X+dx,20,Z-70],[X+dx,166,Z-70],'#8C99A6',10);
  for(const dx of [-120,120]){const q=P3(X+dx,10,Z-80);h+=`<circle cx="${q[0]}" cy="${q[1]}" r="${16*q[2]}" fill="#3A3F52" stroke="${INK}" stroke-width="${4*q[2]}"/>`}
  {const q=P3(X-60,166,Z-20);h+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-34" y="-90" width="68" height="90" rx="14" fill="#BFE8FF" stroke="${INK}" stroke-width="6" opacity=".95"/><ellipse cy="-90" rx="34" ry="10" fill="#FFF" stroke="${INK}" stroke-width="5"/>${[-14,6,-2].map((x,i)=>`<circle cx="${x}" cy="${-30-i*18}" r="16" fill="#FFFFFF" stroke="#C9CED8" stroke-width="3"/>`).join('')}</g>`}
  {const q=P3(X+70,166,Z-30);h+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-60" y="-16" width="120" height="16" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/><rect x="40" y="-16" width="20" height="16" rx="4" fill="#E8413C" stroke="${INK}" stroke-width="4"/><circle cx="-10" cy="-40" r="26" fill="#FFF6E0" stroke="${INK}" stroke-width="5"/><circle cx="-10" cy="-40" r="10" fill="#E8D3A6"/></g>`}}
 {const p=P3(380,0,1150);const s=p[2];h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${s})"><path d="M-70 0 L-84 -130 H84 L70 0Z" fill="url(#potG)" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-96" y="-150" width="192" height="30" rx="10" fill="#E8735A" stroke="${INK}" stroke-width="7"/>${[[-70,-280,-30],[60,-300,25],[0,-340,0],[-110,-210,-55],[110,-220,55]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a+Math.sin(t*1.6+x)*3})"><path d="M0 0 Q-60 -40 0 -110 Q60 -40 0 0Z" fill="url(#leafG2)" stroke="${INK}" stroke-width="6"/><path d="M0 -6 V-96" stroke="#2E7A3A" stroke-width="5"/></g>`).join('')}${[[-70,-280],[60,-300],[0,-340],[-110,-210],[110,-220]].map(([x,y])=>`<path d="M0 -150 Q${x*.4} ${(y-150)/2} ${x} ${y}" stroke="#2E7A3A" stroke-width="8" fill="none"/>`).join('')}</g>`}
 return h}
function lightsSVG(t){return ''}
function blob(cx,cy,parts,fill,sw,hl){let o='',f='';for(const [x,y,r] of parts){o+=`<circle cx="${cx+x}" cy="${cy+y}" r="${r}" fill="${INK}" stroke="${INK}" stroke-width="${sw*2}"/>`;f+=`<circle cx="${cx+x}" cy="${cy+y}" r="${r}" fill="${fill}"/>`}
 if(hl)for(const [x,y,r] of parts.slice(0,3))f+=`<circle cx="${cx+x-r*.3}" cy="${cy+y-r*.35}" r="${r*.45}" fill="${hl}" opacity=".55"/>`;return o+f}
function cloud2(x,y,s){const P=[[0,0,60],[-62,14,42],[64,12,46],[22,-30,46],[-28,-22,38]];return `<g transform="translate(${x} ${y}) scale(${s})">${blob(0,0,P,'#FFFFFF',3)}<ellipse cx="0" cy="38" rx="96" ry="14" fill="#D8ECFA" opacity=".9"/></g>`}
function sqz(t,L){let q=0;for(const [t0,a] of L){const d=t-t0;if(d>0&&d<.9)q+=a*Math.exp(-d*7)*Math.cos(d*24)}return q}
function hsh(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function puffS(x,y,r,a,col='#FFFAF0'){return `<g opacity="${a}"><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#C8B89A" stroke-width="${Math.max(1.5,r*.08)}"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#FFFFFF" opacity=".8"/></g>`}
function dustFX(x,y,t0,t,n=6,sz=40,col){const k=(t-t0)/.7;if(k<=0||k>=1)return '';let h='';const eo=1-Math.pow(1-k,3);
 for(let i=0;i<n;i++){const d=i-(n-1)/2;h+=puffS(x+d*sz*.9*(.4+eo),y-k*26-Math.abs(d)*4,sz*(.5+k*.6),.9*(1-k),col)}return h}
function burstFX(x,y,t0,t,r=110,col='#FFF36A',dur=.3){const k=(t-t0)/dur;if(k<=0||k>=1)return '';const sc=k<.3?back(k/.3):1;const pts=[];
 for(let i=0;i<20;i++){const rr=i%2?r*.45:r*(.9+.2*hsh(i+t0));const a=i/20*6.2832;pts.push((Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1))}
 return `<g opacity="${1-k*k}" transform="translate(${x} ${y}) rotate(${t0*170}) scale(${sc})"><polygon points="${pts.join(' ')}" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`}
function ringFX(x,y,t0,t,rmax=170,dur=.35,col='#FFFFFF'){const k=(t-t0)/dur;if(k<=0||k>=1)return '';return `<circle cx="${x}" cy="${y}" r="${(1-Math.pow(1-k,3))*rmax}" fill="none" stroke="${col}" stroke-width="${20*(1-k)+3}" opacity="${1-k}"/>`}
function dropsFX(x,y,t0,t,n,spd,seed,col='#9FE6FF',dur=1,grav=2400,size=1){const a=t-t0;if(a<=0||a>dur)return '';let h='';
 for(let i=0;i<n;i++){const R1=hsh(seed+i),R2=hsh(seed+i*7.3),R3=hsh(seed+i*3.1);const ang=-Math.PI/2+(R1-.5)*2.4,v=spd*(.4+R2*.8);const px=x+Math.cos(ang)*v*a,py=y+Math.sin(ang)*v*a+grav*a*a*.5;const r=(8+R3*12)*size*(1-a/dur*.5);
  h+=`<g opacity="${1-Math.pow(a/dur,3)}"><ellipse cx="${px}" cy="${py}" rx="${r*.8}" ry="${r}" fill="${col}" stroke="${INK}" stroke-width="3"/><ellipse cx="${px-r*.25}" cy="${py-r*.3}" rx="${r*.25}" ry="${r*.3}" fill="#FFF"/></g>`}return h}
function clodsFX(x,y,t0,t,n,seed,dur=.9){const a=t-t0;if(a<=0||a>dur)return '';let h='';
 for(let i=0;i<n;i++){const R1=hsh(seed+i),R2=hsh(seed+i*5.7);const ang=-Math.PI/2+(R1-.5)*2.8,v=380+R2*420;const px=x+Math.cos(ang)*v*a,py=y+Math.sin(ang)*v*a+2200*a*a;const r=8+R2*10;
  h+=`<rect x="${px-r}" y="${py-r*.8}" width="${2*r}" height="${1.6*r}" rx="${r*.4}" fill="${i%3?'#8A5A30':'#5FAE45'}" stroke="${INK}" stroke-width="3" opacity="${1-a/dur}" transform="rotate(${a*400+i*40} ${px} ${py})"/>`}return h}
function sparkFX(x,y,t0,t,n=7,rad=110,dur=.8,col='#FFF6A0'){const k=(t-t0)/dur;if(k<=0||k>=1)return '';let h='';
 for(let i=0;i<n;i++){const a=i/n*6.2832+t0,r=rad*(1-Math.pow(1-k,3))*(.6+.4*hsh(i+t0));const sc=Math.sin(k*Math.PI)*(.6+.5*hsh(i*3+t0));const cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r;
  h+=`<path transform="translate(${cx} ${cy}) rotate(${k*170}) scale(${sc})" d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z" fill="${col}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`}return h}
function focusFX(t,a,cx=540,cy=900){if(a<=0)return '';let h='';const sd=Math.floor(t*15);for(let i=0;i<44;i++){const ang=hsh(sd*53+i)*6.2832,r0=480+hsh(sd*17+i)*240;
  h+=`<polygon points="${cx+Math.cos(ang)*r0},${cy+Math.sin(ang)*r0} ${cx+Math.cos(ang+.02)*1600},${cy+Math.sin(ang+.02)*1600} ${cx+Math.cos(ang-.02)*1600},${cy+Math.sin(ang-.02)*1600}"/>`}
 return `<g fill="#FFFFFF" opacity="${.55*a}">${h}</g>`}
/* ---------- kurulum ---------- */
function setupBackArms(){const bk=$('Tback');const mk=(id,src)=>{const e=$(src).cloneNode(false);e.id=id;e.setAttribute('d','');return e};
 const g=document.createElementNS(NS,'g');['TbArmLo','TbArmRo','TbArmLi','TbArmRi'].forEach((id,i)=>g.appendChild(mk(id,['TarmLo','TarmRo','TarmLi','TarmRi'][i])));bk.insertBefore(g,bk.firstChild)}
function setupDefs(){document.querySelectorAll('rect').forEach(r=>{const f=r.getAttribute('fill')||'';if(f.includes('vigG')||f==='#1A2250')r.setAttribute('opacity',0);if(f==='url(#vig)')r.setAttribute('opacity',0)});
 const G=(id,v,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!==undefined?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
 document.querySelector('defs').insertAdjacentHTML('beforeend',G('wallG',1,[[0,'#BFEDE2'],[1,'#E4F7F1']])+G('sideG',0,[[0,'#CFEFE6'],[1,'#B5E3D7']])+G('ceilG',1,[[0,'#F4FAFA'],[1,'#E2EEF0']])+G('skyW',1,[[0,'#5DB8F5'],[1,'#CDEEFF']])+G('curG',0,[[0,'#FF8FA3'],[.5,'#FFB3C1'],[1,'#E8737F']])+G('cabG2',1,[[0,'#FFFFFF'],[1,'#E2E8EC']])+G('padG',1,[[0,'#7AD8C6'],[1,'#3EA894']])+G('xrG',1,[[0,'#1E3A6E'],[1,'#0E1E3E']])+G('woodG',1,[[0,'#D9A066'],[1,'#A86E3C']])+G('potG',0,[[0,'#F2905A'],[1,'#C9582E']])+G('lampG',1,[[0,'#FFE58A'],[1,'#F0A830']])+G('aoF2',1,[[0,'#3E6A72',.18],[1,'#3E6A72',0]])+'<radialGradient id="leafG2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8ED46A"/><stop offset="1" stop-color="#3E9A3E"/></radialGradient>')}
function setupCoat(){const P=$('Ppofi');const NSs='http://www.w3.org/2000/svg';const clip=P.querySelector('g[clip-path]');
 const coat=document.createElementNS(NSs,'g');coat.setAttribute('id','Pcoat');
 coat.innerHTML=`<g clip-path="url(#Pbclip)"><path d="M150 560 Q400 540 650 560 V700 H150Z" fill="#FFFFFF"/><path d="M150 560 Q400 540 650 560" fill="none" stroke="#D5DCE4" stroke-width="10"/><path d="M300 548 L400 650 L500 548" fill="#F0F3F7" stroke="#1B1B1F" stroke-width="9" stroke-linejoin="round"/><rect x="470" y="590" width="70" height="50" rx="8" fill="#F0F3F7" stroke="#1B1B1F" stroke-width="7"/><rect x="482" y="566" width="12" height="36" rx="5" fill="#E8413C" stroke="#1B1B1F" stroke-width="4"/><rect x="502" y="572" width="12" height="30" rx="5" fill="#3B7FE0" stroke="#1B1B1F" stroke-width="4"/><path d="M150 560 Q400 540 650 560" fill="none" stroke="#1B1B1F" stroke-width="8"/></g>`;
 clip.after(coat);
 const st=document.createElementNS(NSs,'g');st.setAttribute('id','Psteth');
 st.innerHTML=`<path d="M262 548 Q300 600 330 610 M538 548 Q500 600 470 610" fill="none" stroke="#1B1B1F" stroke-width="20" stroke-linecap="round"/><path d="M262 548 Q300 600 330 610 M538 548 Q500 600 470 610" fill="none" stroke="#4A5BD9" stroke-width="10" stroke-linecap="round"/><path d="M330 610 Q400 640 470 610" fill="none" stroke="#1B1B1F" stroke-width="20"/><path d="M330 610 Q400 640 470 610" fill="none" stroke="#4A5BD9" stroke-width="10"/><circle cx="352" cy="625" r="20" fill="#C9CED8" stroke="#1B1B1F" stroke-width="7"/>`;
 coat.after(st);
 const mr=document.createElementNS(NSs,'g');mr.setAttribute('id','Pmirror');
 mr.innerHTML=`<path d="M215 300 Q400 150 585 300" fill="none" stroke="#1B1B1F" stroke-width="26" stroke-linecap="round"/><path d="M215 300 Q400 150 585 300" fill="none" stroke="#F2F2F6" stroke-width="14" stroke-linecap="round"/><circle cx="385" cy="205" r="38" fill="#CFE9FF" stroke="#1B1B1F" stroke-width="9"/><circle cx="385" cy="205" r="12" fill="#1B1B1F"/><ellipse cx="372" cy="192" rx="9" ry="5" fill="#FFF"/>`;
 P.appendChild(mr)}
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
setupBackArms();setupDefs();setupCoat();setupPofiTurn();setupPitirTurn([]);setupDog();setupCat();render(0);
