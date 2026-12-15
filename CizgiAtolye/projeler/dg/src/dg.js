/* ===================== BU DÜĞMEYE ASLA BASMA! ===================== */
let TNOW=0,POSC=null;const END=D;const EV=DATA.EV;
const RX=1300,RZ=2400,RY=4200;
const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const C1=EV.CLICK1,C2=EV.CLICK2,C3=EV.CLICK3,GRN=EV.GREEN,CATJ=EV.CATJ,CATP=EV.CATP,FISH=EV.FISH;
const OUTRO=E('T5')+.3;
const LAND=CATJ+.75;                     /* kedi düğmenin üstüne iner */
/* ---------- mekân ---------- */
const BTN={X:40,Z:1680,W:160,H:140};      /* kaide; düğme üstünde */
const CAB={X:40,Z:2090,W:330,D:170,H:300};/* arkada makine dolabı; Dino üstünde, yeşil düğme sağında */
const GB={X:150,Y:CAB.H,Z:CAB.Z-30};
const SOFA={X:-330,Z:2160,W:820,D:280};
const SHELF={X:-430,Y:640,Z:2300};
const LAMP={X:-1100,Z:2000},RUG={X:-100,Z:1640};
const SPOT={P:[-670,1600],T:[-210,1680],B:[430,1700],N:[CAB.X-50,CAB.Z-20],D:[-330,SOFA.Z+110]};
const GOFF=(t)=>clamp(ramp(t,C2+.05,C2+1.0))*(t<C3?1:0);           /* yerçekimi kapalı oranı */
function fall(t,h){/* C3 sonrası düşüş */const u=ramp(t,C3+.02,C3+.42);return u<1?h*(1-easeIn(u)):0}
function floatY(k,t){const base={P:160,T:300,B:190,N:110,D:260,C:70}[k];const ph={P:0,T:1.3,B:2.1,N:.7,D:2.9,C:1.9}[k];
 if(t<C2)return 0;if(t<C3)return GOFF(t)*(base+Math.sin(t*1.6+ph)*35);return fall(t,base+Math.sin(C3*1.6+ph)*35)}
function track(k,t){let X,Z,Y=0,walk=0,vis=true;
 if(k==='P'){X=SPOT.P[0];Z=SPOT.P[1];Y=floatY('P',t);}
 if(k==='T'){X=SPOT.T[0];Z=SPOT.T[1];Y=floatY('T',t);X+=floatY('T',t)*.1;
  if(inR(t,C1+.4,C2-.2))Y=Math.abs(Math.sin((t-C1)*Math.PI*2.2))*28;          /* disko dansı */
  if(inR(t,C3-1.3,C3+.02)){const u=easeIO(ramp(t,C3-1.3,C3-.05));X=lerp(X,BTN.X,u);Y=lerp(floatY('T',C3-1.3),BTN.H+36,u)}  /* süzülüp düğmeye oturur */
  if(inR(t,C3+.02,C3+.5)){const u=ramp(t,C3+.02,C3+.5);X=lerp(BTN.X,SPOT.T[0],easeIO(u));Y=lerp(BTN.H+36,0,easeIn(u))+Math.sin(u*Math.PI)*60}
  if(iS(t,'T4',.05))Y=hop(t,S('T4')+.05,S('T4')+.45,30)}
 if(k==='B'){X=SPOT.B[0];Z=SPOT.B[1];const u=easeIO(ramp(t,.35,1.45));X=lerp(1250,SPOT.B[0],u);if(u>0&&u<1)walk=1;Y=Math.max(Y,floatY('B',t));
  if(inR(t,C1+.4,C2-.2))Y=Math.abs(Math.sin((t-C1)*Math.PI*2.2+1))*20}
 if(k==='N'){X=SPOT.N[0];Z=SPOT.N[1];Y=CAB.H+floatY('N',t);X+=floatY('N',t)*2.6;
  if(inR(t,GRN-.55,GRN+.25)){X=lerp(SPOT.N[0],GB.X-70,easeIO(ramp(t,GRN-.55,GRN-.15)))}
  if(inR(t,GRN+.25,GRN+.8))X=lerp(GB.X-70,SPOT.N[0],easeIO(ramp(t,GRN+.25,GRN+.8)));
  if(inR(t,C1+.4,C2-.2))Y+=Math.abs(Math.sin((t-C1)*Math.PI*2.2+2))*24;
  if(inR(t,FISH+.4,FISH+.8))Y+=hop(t,FISH+.4,FISH+.8,40)}
 if(k==='D'){X=SPOT.D[0];Z=SPOT.D[1];Y=480+floatY('D',t);if(inR(t,C1+.4,C2-.2))Y+=Math.abs(Math.sin((t-C1)*Math.PI*2.2+.5))*20}
 if(k==='C'){X=SHELF.X;Z=SHELF.Z-40;Y=SHELF.Y+floatY('C',t);
  if(t>=CATJ){const u=ramp(t,CATJ,LAND);X=lerp(SHELF.X,BTN.X,easeIO(u));Z=lerp(SHELF.Z-40,BTN.Z,easeIO(u));Y=lerp(SHELF.Y,BTN.H+30,u)+Math.sin(u*Math.PI)*260;if(t>=LAND)Y=BTN.H+30-(inR(t,CATP,CATP+.25)?12:0)}}
 return {X,Y,Z,walk,vis}}
const HGT={P:430,T:312,B:470,D:220,N:300,C:240};
const BASE={P:.92,T:.8,B:.82,D:.56,N:.7,C:.5};
const KEYS=['P','T','B','D','N','C'];
/* ---------- kamera: tek oda, KESME YOK, hep yumuşak kayma ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=760;return {x,y,z,h:fy-y*sF}}
const FL=fr(-365,1650,1220,1500),FR=fr(120,1690,1200,1500),FW=fr(-130,1650,1700,1450),FWF=fr(-140,1650,1700,1560);
/* [başlangıç, hedef kadraj, geçiş süresi, itme] */
/* Kullanıcı isteği: kamera SABİT, kayma/pan/zoom yok (gerekmedikçe 3B kamera hareketi kullanma) */
const CAMFIX=fr(-150,1650,1650,1470);
function camAt3(t){return {x:CAMFIX.x,y:CAMFIX.y,z:CAMFIX.z,h:CAMFIX.h}}
/* 2B kamera: sahne SABİT 3B kadrajda çizilir, sonra tüm görüntü birlikte yakınlaşır/uzaklaşır (paralaks yok, kimse kaymaz) */
const SW=[0,1080,1255],SL=[0,780,1180],SR_=[338,1080,1180];
const CAM2=[[0,SR_,0],[S('P1')-.3,SL,.5],[C1,SW,.3],[S('P2')-.3,SL,.5],[C2+.2,SW,.6],[S('P4')-.2,SL,.3],[S('B2')-.3,SR_,.5],[CATJ-.25,SW,.4],[S('B3')-.3,SR_,.5],[S('P5')-.3,SL,.5],[S('T5')-.3,SR_,.5]];
function cam2(t){let i=0;for(let j=0;j<CAM2.length;j++)if(t>=CAM2[j][0])i=j;let v=CAM2[i][1];
 if(i>0&&t<CAM2[i][0]+CAM2[i][2]){const u=easeIO((t-CAM2[i][0])/CAM2[i][2]);const p=CAM2[i-1][1];v=v.map((x,k)=>lerp(p[k],x,u))}
 const t1=CAM2[i+1]?CAM2[i+1][0]:END;const push=0*easeIO(clamp((t-CAM2[i][0])/(t1-CAM2[i][0])));    /* yavaş itme */
 let s=1080/(v[1]-v[0])*(1+push);let cx=(v[0]+v[1])/2,yc=v[2];
 for(const a of [C1,C2,C3,GRN,CATP]){const k=clamp(1-Math.abs(t-a-.05)/.18);s*=1+.035*k}          /* basışta küçük vuruş */
 const hw=540/s;cx=clamp(cx,hw,1080-hw);
 let sh=0;if(inR(t,C3+.4,C3+.7))sh=8*(1-(t-C3-.4)/.3);if(inR(t,CATP,CATP+.25))sh=5*(1-(t-CATP)/.25);
 return `translate(${540+Math.sin(t*83)*sh} ${yc+Math.cos(t*71)*sh*.8}) scale(${s}) translate(${-cx} -1255)`}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of KEYS){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*10))*14;
  const p=P3(w.X,yb,w.Z),g=P3(w.X,(k==='N'?CAB.H:(k==='D'?480:(k==='C'?(t<CATJ?SHELF.Y:(t>=LAND?BTN.H+30:0)):0))),w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis&&w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
const BTOP=()=>wp(BTN.X,BTN.H+30,BTN.Z);
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];if(k==='BTN')return BTOP();if(k==='GB')return wp(GB.X,GB.Y+20,GB.Z);if(k==='UP')return wp(BTN.X,1400,BTN.Z);
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function OBST(){return []}
function curLine(){return null}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l.who;return null}
function lookFor(k,t){const sp_=speaker(t);
 if(inR(t,CATJ,CATP+.3)&&k!=='C')return 'C';
 if(inR(t,FISH-.1,FISH+.6)&&k!=='C')return 'UP';
 if(inR(t,GRN-.6,GRN+.6)&&k!=='N')return 'N';
 if(k==='P'){if(t<S('P1'))return 'T';if(inR(t,C1-.3,C1+.5)||inR(t,C2-.3,C2+.4)||inR(t,C3-.8,C3+.3))return 'BTN';if(sp_&&sp_!=='P')return sp_;return 'T'}
 if(k==='T'){if(t<S('P1')-.1)return 'BTN';if(iS(t,'T5',.4))return 'BTN';if(inR(t,C1-.3,C1+.4)||inR(t,C2-.3,C2+.3)||inR(t,C3-.8,C3+.2))return 'BTN';if(sp_&&sp_!=='T')return sp_;return 'P'}
 if(k==='B'){if(iS(t,'B1',0,-1.5))return 'BTN';if(sp_==='B')return 'T';return sp_||'T'}
 if(k==='N'){if(inR(t,GRN-.6,GRN+.3))return 'GB';return sp_||'T'}
 return sp_||'T'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='flat',H={m:'rest'};const tg=faceOf(o,lookFor('P',t));
 if(t<S('B1')){wide=true}
 if(iS(t,'B1')){lid=.2;brow=-4}
 if(iS(t,'P1',0,.3)){H={m:'point',tg:'T',len:120};lid=.35;brow=-6}
 if(iS(t,'T1')){H={m:'hips'};lid=.4;brow=-6}
 if(t>=C1&&t<C2){H={m:'hips'};lid=.45;brow=-8;closed='flat'}
 if(iS(t,'P2',0,.2)){H={m:'point',tg:'BTN',len:120};wide=true;lid=0;brow=8}
 if(t>=C2&&t<C3){H={m:'wave2'};wide=true;brow=8;c.rot=Math.sin(t*1.3)*8*GOFF(t)}
 if(iS(t,'P3',0,0)){H={m:'point',tg:'T',len:120};wide=false;lid=.3;brow=-6}
 if(inR(t,C3,S('P4'))){wide=true;H={m:'rest'}}
 if(iS(t,'P4',0,.3)){H={m:'head'};wide=true;brow=10}
 if(iS(t,'T4')){H={m:'shrug'};lid=.3}
 if(iS(t,'B2',0,.2)){H={m:'rest'};lid=.2}
 if(inR(t,GRN,GRN+.7)){wide=true}
 if(inR(t,CATJ,S('B3'))){wide=true;H={m:'head'};brow=10}
 if(iS(t,'B3',.5)){H={m:'hips'};lid=.45}
 if(iS(t,'P5',0,.3)){H={m:'shrug'};lid=.55;brow=-6}
 if(iS(t,'T5',0,1)){H={m:'hips'};lid=.5;brow=-8}
 if(t>=OUTRO-.3&&t>E('T5')){H={m:'hips'};lid=.3;brow=-8}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});return c}
/* ---------- PITIR ---------- */
function pressTg(c,t){/* kol düğmeye ulaşsın: hedefi omuzdan 170 birim öteye uzat */const b=BTOP();const sh=toW(c,[600,470]);const dx=b[0]-sh[0],dy=b[1]-sh[1];const d=Math.hypot(dx,dy)||1;return [b[0]+dx/d*170*c.S,b[1]+dy/d*170*c.S]}
function pressAmt(t){/* düğmeye basış: 0 yukarı, 1 basılı */let k=0;for(const a of [C1,C2,S('T5')+1.9]){k=Math.max(k,clamp(1-Math.abs(t-a)/.14))}return k}
function TS(t,o){const f=o.T;const c={S:TS_*f.s*BASE.T/.74,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};let tg=faceOf(o,lookFor('T',t));
 const hover=(len)=>{const p=pressTg(c,t);const b=BTOP();const sh=toW(c,[600,470]);const full=Math.hypot(p[0]-sh[0],p[1]-sh[1])/c.S;return {m:'point',tg:p,len:Math.min(250,(full-170)*len)}};
 if(t<S('P1')){H=hover(.55+.25*easeIO(ramp(t,0,.9))-.1*easeIO(ramp(t,1.0,1.6)));wide=true;closed='flat';lid=0;brow=6}
 if(iS(t,'B1')){wide=true;closed='flat';brow=8}
 if(iS(t,'P1')){H=hover(.7);closed='flat';brow=6}
 if(iS(t,'T1')||inR(t,E('T1'),C1)){H=hover(.85);closed='smile';lid=.1;brow=6}
 if(inR(t,C1-.25,C1+.3)){H=hover(.85+.15*clamp(1-Math.abs(t-C1)/.2)+.05)}
 if(inR(t,C1+.3,C2-.4)){H={m:'up'};wide=true;closed='smile'}
 if(iS(t,'T2')){H={m:'up'};wide=true;closed='smile'}
 if(iS(t,'P2')){H=hover(.9);closed='smile';lid=.1}
 if(inR(t,C2-.25,C2+.3)){H=hover(.9+.1*clamp(1-Math.abs(t-C2)/.2)+.05)}
 if(inR(t,C2+.3,C3-1.3)){H={m:iS(t,'T3',.3,-.6)?'head':'relax'};wide=true;closed='smile';c.rot=Math.sin((t-C2)*2.2)*22*GOFF(t)}
 if(iS(t,'P3')){H={m:'relax'};closed='smile';lid=.15}
 if(inR(t,C3-1.3,C3+.5)){H={m:'up'};wide=true;closed='smile'}
 if(inR(t,C3+.5,S('P4'))){wide=true;closed='flat'}
 if(iS(t,'P4')){H={m:'rest'};wide=true;closed='flat'}
 if(iS(t,'T4',0,.2)){H={m:'head'};wide=true;brow=8}
 if(iS(t,'B2',0,.2)){H={m:'rest'};wide=true;closed='flat'}
 if(inR(t,GRN,GRN+.6)){wide=true}
 if(inR(t,CATJ,S('B3'))){H={m:'head'};wide=true;closed='flat'}
 if(iS(t,'B3',.3)){H={m:'rest'};closed='flat';lid=.1}
 if(iS(t,'P5')){H={m:'rest'};lid=.15;closed='flat'}
 if(iS(t,'T5')){const u=ramp(t,S('T5')+.6,S('T5')+1.6);H=u>0?hover(.6+.3*easeIO(u)):{m:'shrug'};closed='smile';lid=.2;brow=6}
 if(t>=E('T5')){H=hover(.95);closed='smile';lid=.1}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
function backArms(q,t,o){['TbArmLo','TbArmLi','TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',''))}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const fl=inR(t,C2+.3,C3);const dis=inR(t,C1+.4,C2-.2);const scared=inR(t,CATJ,FISH+.5);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:fl?Math.sin(t*9)*14:(dis?Math.sin(t*Math.PI*2.2)*6:0),sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(fl?18:12))*24,earL:fl?-30+Math.sin(t*9)*15:0,earR:fl?30-Math.sin(t*9)*15:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:fl||dis?'pant':(scared?'O':'w')}}
function CS(t,o){const f=o.C;const air=inR(t,CATJ,LAND);const eat=t>=FISH+.45;const fl=inR(t,C2+.2,C3+.4);
 return {x:f.x,y:f.y,sc:.8*f.s,pose:(air||fl)?'sit':'loaf',yaw:t>=CATJ&&t<LAND?.5:0,tilt:fl?Math.sin(t*2)*12:0,eyes:eat&&t<FISH+1.6?'happy':(t<C1&&!fl?'closed':'open'),look:[-6,6],mouth:inR(t,FISH+.45,FISH+1.1)?'meow':'w',tail:Math.sin(t*(eat?8:2))*(eat?26:14),crown:false,lid:t<C1?.4:0,sy:1+.02*Math.sin(t*2.2),paw:inR(t,CATP-.15,CATP+.3)}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 let hands=[[-170,-120,-150],[170,-120,150]],mouth='smile',brow=0,worry=false,wide=false,sweat=false;
 if(t<1.45)hands=[[-200,-90+Math.sin(t*10)*20,-150],[200,-90-Math.sin(t*10)*20,150]];
 if(iS(t,'B1',0,.2)){brow=-6;mouth='flat';hands=[[-250,-330,-150],[170,-120,150]];if(t>S('B1')+2.6)hands=[[-150,-420,-150],[150,-420,150]]}
 if(inR(t,C1,C3+.5)){worry=true;mouth='wavy';sweat=inR(t,C2,C3)}
 if(inR(t,C2,C3)){hands=[[-240,-360+Math.sin(t*6)*30,-150],[240,-360-Math.sin(t*6)*30,150]]}
 if(iS(t,'B2')){brow=-8;hands=[[-230,-250,-150],[230,-250,150]];worry=true}
 if(inR(t,E('B2'),GRN)){hands=[[-110,-330,-150],[200,-150,150]];worry=true;mouth='flat'}
 if(inR(t,GRN,GRN+1)){wide=true;mouth='flat';hands=[[-170,-120,-150],[170,-120,150]]}
 if(inR(t,CATJ,S('B3'))){wide=true;mouth='flat';hands=[[-120,-440,-150],[120,-440,150]]}
 if(iS(t,'B3')){brow=4;worry=false;mouth='flat';hands=[[-150,-300,-150],[170,-120,150]]}
 if(t>E('B3')){mouth='flat'}
 const amp_=amp('B',t);
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide,brow,worry,amp:amp_,mouth:amp_>.12?'open':mouth,prop:t*(inR(t,C2,C3)?14:3),hands,sweat,front:false,held:''});
 return {x:f.x,y:f.y,s,svg}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));
 const press=inR(t,GRN-.25,GRN+.25);const happy=inR(t,GRN+.1,GRN+1.2)||inR(t,FISH+.4,FISH+1.2);const dis=inR(t,C1+.4,C2-.2);
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),clamp((tg[1]-(f.y-200*s))/40,-6,8)],mouth:happy||dis?'open':'smile',flash:false,arm:press?-140:(dis?Math.sin(t*14)*50:(inR(t,C2,C3)?-60+Math.sin(t*5)*30:10)),eyes:happy?'happy':'open',tail:Math.sin(t*6)*12,rot:inR(t,C2,C3)?Math.sin(t*1.4)*20:(dis?Math.sin(t*Math.PI*2.2)*8:0)};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- eşyalar ---------- */
function buttonSVG(k,glow){const dy=k*22;return `<g stroke="${INK}" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="92" ry="30" fill="#3A3F4A" stroke-width="8"/><path d="M-70 ${-4+dy} Q-70 ${-62+dy*1.6} 0 ${-66+dy*1.7} Q70 ${-62+dy*1.6} 70 ${-4+dy}Z" fill="#E8413C" stroke-width="8"/><ellipse cx="-24" cy="${-44+dy*1.4}" rx="20" ry="9" fill="#FFF" opacity=".45" stroke="none"/>${glow?`<ellipse cx="0" cy="-30" rx="130" ry="80" fill="#FF4B4B" opacity=".25" stroke="none"/>`:''}</g>`}
function fishSVG(){return `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-60 0 Q-20 -36 30 -14 L62 -34 L58 0 L62 34 L30 14 Q-20 36 -60 0Z" fill="#8FD3FF"/><circle cx="-34" cy="-6" r="6" fill="${INK}" stroke="none"/><path d="M-6 -16 Q2 0 -6 16" fill="none" stroke-width="4"/></g>`}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 r.push([z(SHELF.Z),cub(SHELF.X,SHELF.Z,560,120,24,'#E8B07A','#C98C52','#A86E3C',SHELF.Y-24)]);
 /* kanepe (Fıstık arkalığın üstünde) */
 {const S_=SOFA;let h=cub(S_.X,S_.Z+110,S_.W,60,480,'#3FA79A','#2F8C80','#25746A');
  h+=cub(S_.X,S_.Z,S_.W-120,S_.D,200,'#55C2B4','#3FA79A','#2F8C80');
  h+=cub(S_.X-S_.W/2+45,S_.Z,90,S_.D,320,'#55C2B4','#3FA79A','#2F8C80')+cub(S_.X+S_.W/2-45,S_.Z,90,S_.D,320,'#55C2B4','#3FA79A','#2F8C80');
  r.push([z(S_.Z+150),h])}
 /* makine dolabı + boru + yeşil düğme */
 {let h=cub(CAB.X,CAB.Z,CAB.W,CAB.D,CAB.H,'#9AA3B5','#7C8597','#5F6778');
  h+=line3([CAB.X-120,CAB.H,CAB.Z+40],[CAB.X-120,820,CAB.Z+40],'#7C8597',38)+line3([CAB.X-120,CAB.H,CAB.Z+40],[CAB.X-120,820,CAB.Z+40],'#9AA3B5',22);
  {const p=P3(CAB.X-60,170,CAB.Z-CAB.D/2-1);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle r="46" fill="#FFF6E0" stroke="${INK}" stroke-width="7"/><path d="M0 0 L${Math.cos(t*(inR(t,C1,GRN)?9:1.2))*34} ${Math.sin(t*(inR(t,C1,GRN)?9:1.2))*34}" stroke="#E8413C" stroke-width="7" stroke-linecap="round"/><rect x="70" y="-30" width="110" height="60" rx="10" fill="#1B2540" stroke="${INK}" stroke-width="6"/><circle cx="100" cy="0" r="10" fill="${Math.floor(t*3)%2?'#3DFF8A':'#1E6B40'}"/><circle cx="150" cy="0" r="10" fill="${Math.floor(t*3+1)%2?'#FFD23F':'#6B5A1E'}"/></g>`}
  const gk=clamp(1-Math.abs(t-GRN)/.15)*.6;const gp=P3(GB.X,GB.Y,GB.Z);h+=`<g transform="translate(${gp[0]} ${gp[1]}) scale(${gp[2]*.5})"><ellipse rx="70" ry="24" fill="#3A3F4A" stroke="${INK}" stroke-width="8"/><path d="M-52 ${-3+gk*20} Q-52 ${-46+gk*30} 0 ${-50+gk*32} Q52 ${-46+gk*30} 52 ${-3+gk*20}Z" fill="#3DD66B" stroke="${INK}" stroke-width="8"/></g>`;
  r.push([z(CAB.Z+CAB.D/2),h])}
 /* kaide + büyük kırmızı düğme */
 {let h=cub(BTN.X,BTN.Z,BTN.W,BTN.W,BTN.H,'#4A4F5C','#3A3F4A','#2B2F38');
  for(let i=0;i<4;i++){const x0=BTN.X-BTN.W/2+i*40;h+=poly([[x0,20,BTN.Z-BTN.W/2-1],[x0+20,20,BTN.Z-BTN.W/2-1],[x0+40,50,BTN.Z-BTN.W/2-1],[x0+20,50,BTN.Z-BTN.W/2-1]],'#FFD23F')}
  {const p=P3(BTN.X,95,BTN.Z-BTN.W/2-1);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><text y="14" font-size="40" text-anchor="middle" fill="#FFD23F">BASMA!</text></g>`}
  const cat=t>=LAND&&t<FISH+3?0.25:0;const k=Math.max(pressAmt(t),clamp(1-Math.abs(t-(C3))/.16),clamp(1-Math.abs(t-CATP)/.16),cat);
  h+=bill(BTN.X,BTN.H,BTN.Z,buttonSVG(k,t<C1&&Math.floor(t*2)%2===0));
  r.push([z(BTN.Z+BTN.W/2),h])}
 /* uçan minderler (yerçekimi kapalı) */
 if(inR(t,C2,C3+.5)){[[-560,'#FFD23F',0],[-120,'#FF8FA3',1.4],[260,'#8E7CF0',2.5]].forEach(([X,c,ph])=>{const Y=200+GOFF(t)*(820+Math.sin(t*1.2+ph)*60)+(t>C3?-fall(t,0):0);const Yy=t<C3?Y:lerp(Y,200,ramp(t,C3,C3+.4));
  r.push([z(SOFA.Z-40),bill(SOFA.X+X*.8,Yy,SOFA.Z-40,`<g transform="rotate(${t*40+ph*60})"><rect x="-100" y="-46" width="200" height="92" rx="36" fill="${c}" stroke="${INK}" stroke-width="8"/></g>`)])})}
 /* balık: tavandaki kapaktan düşer */
 if(t>=FISH&&t<FISH+.6){const u=ramp(t,FISH,FISH+.45);const Y=lerp(1500,BTN.H+60,easeIn(u));r.push([z(BTN.Z-60),bill(BTN.X-40,Y,BTN.Z-60,`<g transform="rotate(${u*200})">${fishSVG()}</g>`)])}
 if(t>=FISH+.45&&t<FISH+1.2){const u=ramp(t,FISH+.45,FISH+1.2);r.push([z(BTN.Z-60),bill(BTN.X-30,BTN.H+60,BTN.Z-60,`<g transform="scale(${1-u})">${fishSVG()}</g>`)])}
 return r}
/* ---------- ATMOSFER ---------- */
const DISCO=t=>inR(t,C1+.05,C2);
function lightsSVG(t){let h='';{const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".6"/>`}
 {const p=P3(BTN.X,BTN.H+60,BTN.Z);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${(DISCO(t)?0:220)*p[2]}" fill="#FF4B4B" opacity="${.15+.08*Math.sin(t*4)}"/>`}
 return h}
function discoBack(t){if(!DISCO(t))return '';let h='';const cols=['#FF4B9E','#4BD8FF','#FFE14D','#7CFF6B','#B48CFF'];
 for(let i=0;i<14;i++){const X=-900+((i*397+t*260*(i%2?1:-1))%1800+1800)%1800;const Z=1300+(i*211)%900;const p=P3(X,2,Z);h+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${120*p[2]}" ry="${40*p[2]}" fill="${cols[i%5]}" opacity=".55"/>`}
 return h}
function discoFront(t){if(!DISCO(t))return '';const k=ramp(t,C1+.05,C1+.4);let h=`<rect width="1080" height="1920" fill="#160A35" opacity="${.5*k}" style="mix-blend-mode:multiply"/>`;
 const bx=540,by=lerp(-120,330,easeOut(ramp(t,C1+.05,C1+.6)));const cols=['#FF4B9E','#4BD8FF','#FFE14D','#7CFF6B','#B48CFF'];
 let beams='';for(let i=0;i<6;i++){const a=t*1.6*(i%2?1:-1)+i*1.05;const ex=bx+Math.sin(a)*900,ey=by+1500+Math.cos(a*1.3)*200;beams+=`<polygon points="${bx},${by} ${ex-140},${ey} ${ex+140},${ey}" fill="${cols[i%5]}" opacity="${.22*k}"/>`}
 h+=`<g style="mix-blend-mode:screen">${beams}</g><line x1="${bx}" y1="-10" x2="${bx}" y2="${by-70}" stroke="${INK}" stroke-width="6"/><g transform="translate(${bx} ${by}) rotate(${t*90})"><circle r="70" fill="#C9D2E0" stroke="${INK}" stroke-width="7"/>${[...Array(10)].map((_,j)=>`<rect x="${-60+(j%4)*30}" y="${-50+Math.floor(j/4)*30}" width="24" height="24" fill="${cols[(j+Math.floor(t*6))%5]}" opacity=".85"/>`).join('')}</g>`;
 return h}
/* ---------- ekran üstü ---------- */
function overlay(t,o){let h=discoFront(t);let w='';
 const b=BTOP();
 for(const [a,c] of [[C1,'#FFFFFF'],[C2,'#FFFFFF'],[C3,'#FFFFFF'],[CATP,'#FFFFFF']])w+=word(b[0]+110,b[1]-170,'TIK!',(t-a)/.5,c,-8,70);
 if(inR(t,C1+.1,C1+1.2))h+=word(540,560,'DİSKO!',(t-C1-.1)/1.1,'#FFE14D',-6,110);
 if(inR(t,C2+.2,C2+1.4))h+=word(540,560,'YERÇEKİMİ: KAPALI',(t-C2-.2)/1.2,'#8FD3FF',4,72);
 if(inR(t,C3+.05,C3+.6)){const k=1-ramp(t,C3+.05,C3+.6);h+=`<rect width="1080" height="1920" fill="#FFFFFF" opacity="${k*.7}"/>`}
 if(inR(t,GRN,GRN+.45)){const k=1-ramp(t,GRN,GRN+.45);h+=`<rect width="1080" height="1920" fill="#3DD66B" opacity="${k*.55}"/>`}
 if(inR(t,GRN+.05,GRN+1.1)){const g=faceOf(o,'GB');w+=word(g[0]+60,g[1]-130,'ÇIT!',(t-GRN-.05)/1.0,'#3DD66B',6,64)}
 if(inR(t,FISH+.45,FISH+1.5)&&o.C.vis)w+=word(o.C.x+40,o.C.y-260*o.C.s,'MİYAV!',(t-FISH-.45)/1.05,'#FFFFFF',-6,84);
 h+=`<g transform="${cam2(t)}">${w}</g>`;
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#1A0E10" opacity="${.8*k}"/><g transform="translate(540 700) scale(${s2})"><text y="0" font-size="104" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="18" paint-order="stroke">SEN</text><text y="120" font-size="104" text-anchor="middle" fill="#FF6B6B" stroke="${INK}" stroke-width="18" paint-order="stroke">BASAR</text><text y="240" font-size="104" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="18" paint-order="stroke">MIYDIN?</text><g transform="translate(0 340)">${buttonSVG(Math.floor(t*3)%2?0:.6,false).replace('<g ','<g transform="scale(1.3)" ')}</g><g transform="translate(0 500)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g></g>`}
 return h}
/* ---------- kurulum ---------- */
function setupBackArms(){const bk=$('Tback');const mk=(id,src)=>{const e=$(src).cloneNode(false);e.id=id;e.setAttribute('d','');return e};
 const g=document.createElementNS(NS,'g');['TbArmLo','TbArmRo','TbArmLi','TbArmRi'].forEach((id,i)=>g.appendChild(mk(id,['TarmLo','TarmRo','TarmLi','TarmRi'][i])));bk.insertBefore(g,bk.firstChild)}
function setupHue(){const d=document.querySelector('defs');d.insertAdjacentHTML('beforeend','<filter id="hueP" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="155"/></filter><filter id="hueT" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="-160"/></filter>')}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 const CT=cam2(t);$('world').setAttribute('transform',CT);$('LS').setAttribute('transform',CT);
 const lst=[];
 const p=PS(t,o);drawPofi(t,p,o);if(amp('P',t)>.1)applyVisPofi(t);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').setAttribute('cx',o.P.x);$('shP').style.display=o.P.air?'none':'';
 const q=TS(t,o);drawPitir(t,q,o);backArms(q,t,o);
 if(amp('T',t)>.12){const s=visShape('T',t);if(s){$('TmE').setAttribute('rx',s.rx*.9);$('TmE').setAttribute('ry',Math.max(4,s.ry*.85));$('TmE').setAttribute('cy',540+s.ry*.2)}}
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 const d=DS(t,o);drawDog(d);
 const c=CS(t,o);drawCat(t,c);
 $('bg').innerHTML=setBack(t);$('fxBack').innerHTML=discoBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)" style="display:${o.B.air?'none':''}"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${110*n.s}" ry="${16*n.s}" fill="url(#shadowG)" style="display:${o.N.air?'none':''}"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const swap=inR(t,C3+.05,GRN);$('slotP').setAttribute('filter',swap?'url(#hueP)':'');$('slotT').setAttribute('filter',swap?'url(#hueT)':'');
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML='';
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',0);$('glow').innerHTML='';
 drawCap(t)}
setupBackArms();setupHue();setupPofiTurn();setupPitirTurn([]);setupDog();setupCat();render(0);
