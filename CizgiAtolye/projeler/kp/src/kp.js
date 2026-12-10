/* ===================== HANGİSİ GERÇEK PITIR? (kopya makinesi) ===================== */
let TNOW=0,POSC=null;const END=D;const EV=DATA.EV;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const FL=EV.FLASH,TIMF=EV.TIMF,HANDS=EV.HANDS,BARK=EV.BARK,ANT=EV.ANT,DING=EV.DING,P2E=EV.POFI2;
const OUT=[S('B2')+.6,S('B2')+2.6];            /* kopyalar sağdan çıkar */
const CATS=E('P10')+.15;                         /* son kare: beş kedi */
const OUTRO=CATS+1.0;
/* ---------- kim hangi satırı söyler ---------- */
const OWN={T1:'TM',T2:'TA',T3:'T',T4:'TM',T5:'TA',T6:'T',P9:'Q'};
function lineOwner(w,t){for(const l of L)if(l.who===w&&t>=l.s-.05&&t<l.e+.1)return OWN[l.lbl]||w;return null}
let CURT='T',CURP='P';
{const _a=amp;amp=function(w,t){if(w==='T'&&lineOwner('T',t)!==CURT)return 0;if(w==='P'&&(lineOwner('P',t)||'P')!==CURP)return 0;return _a(w,t)}}
/* ---------- mekân ---------- */
const M={X:0,Z:2060,W:560,D:240,H:760};const MF=M.Z-M.D/2;
const SPOT={TM:[-345,1500],T:[0,1500],TA:[345,1500]};
const SHELF={X:-880,Y:640,Z:2150};
const CATX=[-700,-840,-560,-980,-420];
function popOut(k,t){/* makineden fırlayıp yerine kon */const sp=SPOT[k];const u=ramp(t,FL+.08,FL+.75);return {X:lerp(0,sp[0],easeOut(u)),Z:lerp(M.Z-M.D/2-40,sp[1],u),Y:Math.sin(u*Math.PI)*260,walk:0}}
function track(k,t){let X,Z,Y=0,walk=0,vis=true;
 if(k==='P'){X=-960;Z=1450}
 if(k==='Q'){vis=t>=P2E;const u=easeIO(ramp(t,P2E,P2E+1.1));X=lerp(0,330,u);Z=lerp(MF-40,1450,u);if(inR(t,P2E,P2E+1.1))walk=1;if(iS(t,'P9'))Y=0}
 if(k==='T'){if(t<FL){const u=ramp(t,0,FL-.02);X=lerp(-330,0,u);Z=lerp(1560,MF-30,u);Y=Math.sin(u*Math.PI)*300+20}
  else{const p=popOut('T',t);X=p.X;Z=p.Z;Y=p.Y}
  if(iS(t,'T3'))Y=Math.abs(Math.sin((t-S('T3'))*Math.PI*3))*40;
  if(iS(t,'T6',1.2))Y=hop(t,S('T6')+1.2,S('T6')+1.7,70);
  if(t>OUT[1]){const u=easeIO(ramp(t,OUT[1],OUT[1]+.6));X=lerp(X,-90,u)}}
 if(k==='TM'||k==='TA'){vis=t>=FL;const p=popOut(k,t);X=p.X;Z=p.Z;Y=p.Y;
  const ln=k==='TM'?['T1','T4']:['T2','T5'];if(iS(t,ln[0]))Y=Math.abs(Math.sin((t-S(ln[0]))*Math.PI*3))*40;
  if(k==='TA'&&inR(t,ANT,ANT+.5))Y=hop(t,ANT,ANT+.5,40);
  if(t>=OUT[0]){const u=ramp(t,OUT[0],OUT[1]);walk=u<1?2:0;
   if(k==='TA'){X=lerp(SPOT.TA[0],1900,easeIn(u))}
   else{const a=ramp(t,OUT[0],OUT[0]+.6),b=ramp(t,OUT[0]+.6,OUT[1]+.4);X=lerp(SPOT.TM[0],-60,a);Z=lerp(1500,1880,a);if(b>0)X=lerp(-60,1900,easeIn(b));walk=b<1?2:0}
   if(t>OUT[1]+.5)vis=false}}
 if(k==='B'){if(t<DING){X=930;Z=1760;return {X,Y,Z,walk,vis}}const u=easeIO(ramp(t,DING+.1,DING+1.1));X=lerp(930,1060,u);Z=lerp(1760,2000,u);if(inR(t,DING+.1,DING+1.1))walk=1}
 if(k==='D'){X=-640;Z=1080;if(inR(t,BARK,BARK+.35))Y=hop(t,BARK,BARK+.35,50);if(inR(t,BARK+.4,BARK+.75))Y=hop(t,BARK+.4,BARK+.75,35)}
 if(k==='N'){X=-1160;Z=SHELF.Z-40;/* kopya olmak için makineye zıplar */
  for(const a of [S('P5')+.5,S('T5')+.3,S('B2')+.5,S('P8')+.6])if(inR(t,a,a+.5))Y=hop(t,a,a+.5,90);
  if(inR(t,DING,DING+.45))Y=hop(t,DING,DING+.45,110);Y=SHELF.Y+Y*.5}
 if(k==='C'){X=SHELF.X;Z=SHELF.Z-40;Y=SHELF.Y}
 return {X,Y,Z,walk,vis}}
const HGT={P:430,Q:430,T:310,TM:310,TA:310,B:460,D:220,N:250,C:240};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
const KEYS=['P','Q','T','TM','TA','B','D','N','C'];
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
const LINE=fr(0,1500,1200,1620),WIDE=fr(-60,1480,2050,1640),PSH=fr(-340,1480,1750,1640);
const CAMS=[
 [0,fr(-160,1650,1050,1600),50],
 [FL+.06,LINE,50],
 [S('P1')-.05,PSH,40],
 [S('B1')-.05,fr(280,1540,1750,1640),40],
 [S('P2')-.05,PSH,40],
 [TIMF[0],fr(0,1500,1250,1620),40],
 [S('P3')-.05,PSH,40],
 [HANDS-.05,LINE,40],
 [S('P4')-.05,PSH,40],
 [S('T4')-.05,fr(0,1500,1250,1610),50],
 [S('P5')-.05,PSH,40],
 [ANT-.05,LINE,40],
 [S('P6')-.05,PSH,40],
 [S('T5')-.05,fr(0,1500,1250,1610),50],
 [S('P7')-.05,LINE,40],
 [S('T6')-.05,fr(0,1500,1150,1600),90],
 [S('B2')-.05,fr(300,1580,1800,1640),50],
 [S('P8')-.05,fr(-840,1350,1000,1600),50],
 [DING-.05,fr(0,1800,1500,1640),40],
 [S('B3')+.9,fr(820,1740,1150,1640),40],
 [P2E-.05,fr(-280,1450,1750,1640),50],
 [S('P10')-.05,fr(-840,1460,1150,1620),40],
 [CATS,fr(-830,2130,900,1700),30]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 const c={x:a[1].x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 let sh=0;if(inR(t,FL,FL+.4))sh=16*(1-(t-FL)/.4);if(inR(t,DING,DING+.3))sh=8*(1-(t-DING)/.3);if(iS(t,'P10'))sh=12;
 c.x+=Math.sin(t*83)*sh;c.h+=Math.cos(t*71)*sh*.8;return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of KEYS){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(w.walk===2?16:10)))*(w.walk===2?22:14);
  const p=P3(w.X,yb,w.Z),g=P3(w.X,0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis&&w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];if(k==='M')return wp(M.X,470,MF);
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function OBST(){return []}
function curLine(){return null}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return OWN[l.lbl]||l.who;return null}
/* Pofi'nin kime soru sorduğu */
function pofiTarget(t){if(iS(t,'P4',0,.3)||iS(t,'T4'))return 'TM';if(iS(t,'P6',0,.3)||iS(t,'T5'))return 'TA';if(iS(t,'P7',0,.3)||iS(t,'T6'))return 'T';
 if(iS(t,'P1')||t>=S('B1')&&t<E('B1')+.2)return 'B';if(t>=S('B2')&&t<S('P8'))return 'B';if(t>=DING-.2&&t<P2E)return 'M';if(t>=P2E)return 'Q';return 'T'}
function lookFor(k,t){const sp_=speaker(t);
 if(t<FL+.8)return k==='P'||k==='B'||k==='D'||k==='N'?'M':'CAM';
 if(inR(t,DING,DING+.6)&&k!=='Q')return 'M';
 if(k==='P'){if(iS(t,'P8'))return 'CAM';if(sp_&&sp_!=='P')return sp_;return pofiTarget(t)}
 if(k==='Q'){return iS(t,'P9')?'P':'P'}
 if(k==='T'||k==='TM'||k==='TA'){if(inR(t,TIMF[0],TIMF[1]))return 'CAM';if(sp_===k)return 'P';if(sp_)return sp_==='P'&&t>=P2E?'Q':sp_;return 'P'}
 if(k==='B'){if(sp_==='B')return t<S('B2')?'P':(t>=S('B3')?'CAM':'P');return sp_||'T'}
 if(k==='D'){if(inR(t,BARK-.2,BARK+1))return 'TM';return sp_||'T'}
 if(k==='N')return 'M';
 return 'T'}
/* ---------- POFİ (asıl P, kopya Q) ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const K=CURP,f=o[K];const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor(K,t));
 if(K==='P'){
  if(t<FL+.8){wide=true;closed='flat';H={m:'cup'}}
  if(iS(t,'P1')){H={m:'shrug'};brow=-6;closed='flat'}
  if(iS(t,'T1',0,0)||iS(t,'T2')||iS(t,'T3')){wide=true;closed='flat';H={m:'head'}}
  if(iS(t,'P2')){H={m:'shrug'};lid=.15}
  if(inR(t,TIMF[0],TIMF[1])){H={m:'chin'};lid=.25}
  if(iS(t,'P3',.4)){H={m:'pointL',tg:[f.x-80,f.y-900*f.s]}}
  if(iS(t,'P4',0,.2)){H={m:'point',tg:'TM'};lid=.3;brow=-6}
  if(iS(t,'T4')){H={m:'hips'};lid=.35;closed='flat'}
  if(iS(t,'P5')){H={m:'wave2'}}
  if(iS(t,'P6')){H={m:'point',tg:'TA'};wide=true;closed='flat'}
  if(iS(t,'P7',0,.3)){H={m:'point',tg:'T'};closed='smile'}
  if(iS(t,'T6')){H={m:'hips'};closed='smile'}
  if(iS(t,'P8',0,.4)){H={m:'wave'};closed='smile'}
  if(t>=P2E){wide=true;closed='flat';H={m:'cup'}}
  if(iS(t,'P9',.3)){H={m:'point',tg:'Q'};wide=false;brow=-10;lid=.3}
  if(t>=S('P10')){H={m:'up'};wide=true;brow=-12}}
 else{H={m:'point',tg:'P'};brow=-10;lid=.25;closed='flat';if(t<P2E+1.1)H={m:'wave'};if(t>=S('P10'))H={m:'hips'}}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide){const ph=(t+(K==='Q'?2.1:.7))%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});return c}
/* ---------- PITIR (T gerçek, TM ayna, TA üç antenli) ---------- */
function TS(t,o){const K=CURT,f=o[K];const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3+(K==='TA'?1:K==='TM'?2:0))*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};let tg=faceOf(o,lookFor(K,t));
 const mine=['T1','T2','T3','T4','T5','T6'].filter(l=>OWN[l]===K);
 if(t<FL){H={m:'up'};wide=true}
 if(inR(t,FL,S('P1'))){H={m:'rest'};if(mine.some(l=>iS(t,l))){H={m:'up'};brow=8}}
 if(iS(t,'P1')||iS(t,'B1')){H={m:'rest'};lid=.15}
 if(inR(t,TIMF[0],TIMF[1])){H={m:'rest'};closed='smile';c.rot=Math.sin(t*2+(K==='TA'?1:0))*2}
 if(inR(t,HANDS,E('P4')+.2)){H={m:'pointL',tg:[f.x-188*TS_*f.s,f.y-1500*f.s]}}
 if(K==='TM'&&iS(t,'T4')){H={m:'head'};closed='flat';brow=-8;lid=.2}
 if(K!=='TM'&&iS(t,'T4')){H={m:'hips'};closed='smile'}
 if(inR(t,ANT,E('P6'))){H={m:'rest'};c.rot=Math.sin(t*16)*4}
 if(K==='TA'&&iS(t,'T5')){H={m:'point',tg:[f.x+30,f.y-1200*f.s]};closed='smile';brow=6}
 if(K==='T'&&iS(t,'P7',0,.3)){wide=true;H={m:'up'}}
 if(K==='T'&&iS(t,'T6')){H={m:'pointL',tg:[f.x-200,f.y-160*f.s]};closed='smile';if(t>S('T6')+1.2)H={m:'up'}}
 if(K!=='T'&&inR(t,S('P7'),OUT[0])){closed='flat';lid=.3;H={m:'rest'}}
 if(K!=='T'&&t>=OUT[0]){H={m:'run'};closed='smile';tg=[f.x+400,f.y-100]}
 if(K==='T'&&t>=P2E){wide=true;closed='flat';H={m:'cup'}}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(K!=='T'&&t>=OUT[0])c.yaw=.45;
 if(K==='T'&&t<FL)c.yaw=.35;
 if(!wide){const ph=(t+(K==='TA'?.8:K==='TM'?2.4:1.9))%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 if(K==='T'&&inR(t,FL-.08,FL)){c.sx=c.sy=Math.max(.05,1-(t-FL+.08)/.08)}
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const bark=inR(t,BARK,BARK+1.0)||inR(t,FL,FL+.6);let mouth=bark?'open':'pant';
 return {S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*12)*24,earL:bark?-15:0,earR:bark?15:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth}}
function CS(t,o,i=0){const f=o.C;
 return {x:f.x,y:f.y,sc:.8*f.s,pose:'loaf',yaw:0,tilt:0,eyes:'closed',look:[0,4],mouth:'w',tail:Math.sin(t*2+i)*14,crown:false,lid:.4,sy:1+.02*Math.sin(t*2.2+i*1.7)}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 let hands=[[-170,-120,-150],[170,-120,150]],mouth='smile',brow=0,worry=false,wide=false,sweat=false;
 if(t<FL+.8){wide=true;hands=[[-215,-300,-150],[215,-300,150]];mouth='flat'}
 if(iS(t,'B1')){worry=true;sweat=true;brow=-8;hands=[[-190,-200,-150],[190,-200,150]]}
 if(iS(t,'B2')){hands=[[-150,-90,-150],[200,-280,150]];brow=-4}
 if(iS(t,'B3')){worry=true;sweat=true;brow=-10;hands=[[-170,-230,-150],[170,-230,150]]}
 if(t>=P2E){wide=true;worry=true;sweat=true;hands=[[-200,-300,-150],[200,-300,150]];mouth='flat'}
 const amp_=amp('B',t);
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide,brow,worry,amp:amp_,mouth:amp_>.12?'open':mouth,prop:t*3,hands,sweat,front:false,held:''});
 return {x:f.x,y:f.y,s,svg}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));const ex=o._3.N.Y>SHELF.Y+5||inR(t,FL,FL+.6);
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:ex?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,eyes:'open',tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- KOPYA MAKİNESİ ---------- */
const pitIcon=(x,y,sc,col='#FF9EC4')=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-14 -34 L-24 -56 M14 -34 L24 -56" stroke="${INK}" stroke-width="5"/><circle cx="-24" cy="-58" r="7" fill="#FF6FA3" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="-58" r="7" fill="#FF6FA3" stroke="${INK}" stroke-width="3"/><circle r="40" fill="${col}" stroke="${INK}" stroke-width="6"/><circle cy="-6" r="15" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cy="-4" r="7" fill="${INK}"/></g>`;
const pofIcon=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})"><circle r="44" fill="#3EC7B6" stroke="${INK}" stroke-width="6"/><circle cx="-14" cy="-8" r="11" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cx="14" cy="-9" r="12" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cx="-13" cy="-6" r="5" fill="${INK}"/><circle cx="15" cy="-7" r="5" fill="${INK}"/></g>`;
function screenSVG(t){let g=`<rect x="-180" y="-70" width="360" height="140" rx="16" fill="#14233A"/>`;
 for(let i=0;i<4;i++)g+=`<rect x="-180" y="${-70+i*35}" width="360" height="3" fill="#FFF" opacity=".06"/>`;
 if(t<FL)g+=pitIcon(0,10,1.1);
 else if(t<DING){g+=pitIcon(-110,12,.9)+pitIcon(0,12,.9)+pitIcon(110,12,.9)}
 else{const bl=Math.sin(t*14)>0;g+=pofIcon(-60,8,1)+pofIcon(60,8,1)+(bl?`<rect x="-180" y="-70" width="360" height="140" rx="16" fill="#FF4B4B" opacity=".25"/>`:'')}
 return g}
function machineSVG(t){/* ön panel, (0,0)=zemin */const zap=inR(t,FL-.15,FL+.35)||inR(t,DING-.1,DING+.35);const wob=zap?Math.sin(t*60)*3:0;
 let g=`<g transform="rotate(${wob*.4})">`;
 g+=`<rect x="-280" y="-760" width="560" height="760" rx="44" fill="#4FB3E8" stroke="${INK}" stroke-width="12"/>`;
 g+=`<rect x="-250" y="-735" width="500" height="170" rx="22" fill="#2C7FB8" stroke="${INK}" stroke-width="7"/>`;
 g+=`<g transform="translate(0 -650)">${screenSVG(t)}</g>`;
 /* kapsül kapı */
 const glow=zap?1:.25+.1*Math.sin(t*4);
 g+=`<path d="M-170 -40 L-170 -360 A170 170 0 0 1 170 -360 L170 -40Z" fill="#1B2540" stroke="${INK}" stroke-width="10"/>`;
 g+=`<path d="M-150 -50 L-150 -360 A150 150 0 0 1 150 -360 L150 -50Z" fill="#9FE8FF" opacity="${glow}"/>`;
 g+=`<path d="M-110 -330 Q-120 -200 -100 -80" stroke="#FFF" stroke-width="14" stroke-linecap="round" fill="none" opacity=".55"/>`;
 for(let i=0;i<5;i++)g+=`<circle cx="${-230+i*0}" cy="${-500+i*95}" r="0"/>`;
 [-225,225].forEach(x=>{for(let i=0;i<4;i++){const on=zap?Math.sin(t*30+i)>0:(Math.floor(t*3)+i)%4===0;g+=`<circle cx="${x}" cy="${-480+i*100}" r="20" fill="${on?['#FFD23F','#FF6FA3','#3DFF8A','#FFF'][i]:'#22364F'}" stroke="${INK}" stroke-width="5"/>`}});
 g+=`<rect x="-200" y="-30" width="400" height="30" rx="10" fill="#2C7FB8" stroke="${INK}" stroke-width="6"/>`;
 /* tepe: iki çatal anten + şimşek */
 g+=`<path d="M-160 -760 L-200 -880 M160 -760 L200 -880" stroke="${INK}" stroke-width="10"/><circle cx="-200" cy="-890" r="22" fill="${zap?'#FFF':'#FFD23F'}" stroke="${INK}" stroke-width="6"/><circle cx="200" cy="-890" r="22" fill="${zap?'#FFF':'#FFD23F'}" stroke="${INK}" stroke-width="6"/>`;
 if(zap)g+=`<path d="M-180 -890 L-90 -860 L-40 -910 L40 -860 L90 -910 L180 -890" stroke="#FFF36B" stroke-width="12" fill="none" stroke-linejoin="round"/>`;
 return g+'</g>'}

/* ---------- arka duvar: laboratuvar süsleri ---------- */
function machineWall(t){let h='';const Z=RZ-3.2;
 /* plan panosu (Pıtır -> x3) */
 h+=rectW(-330,1020,330,1520,Z,'#1E4F86',`stroke="${INK}" stroke-width="5"`)+rectW(-305,1045,305,1495,Z-.2,'#2A66A8');
 {const p=P3(0,1270,Z-.4);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" fill="none" stroke="#CFE8FF" stroke-width="5" opacity=".9">${[-240,-120,0,120,240].map(x=>`<path d="M${x} -220 V220"/>`).join('')}${[-160,-80,0,80,160].map(y=>`<path d="M-290 ${y} H290" opacity=".35"/>`).join('')}
  <circle cx="-150" cy="0" r="70" stroke-width="8"/><circle cx="-150" cy="-10" r="26" stroke-width="6"/><path d="M-60 0 H40 M20 -20 L40 0 L20 20" stroke-width="8"/>${[-110,0,110].map((y,i)=>`<circle cx="150" cy="${y*0.9}" r="34" stroke-width="6"/>`).join('')}</g>`}
 /* duvar saati */
 {const p=P3(700,1480,Z-.4);const a=t*.6;h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle r="120" fill="#FFF6E0" stroke="${INK}" stroke-width="12"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M0 -98 v14" stroke="${INK}" stroke-width="6" transform="rotate(${i*30})"/>`).join('')}<path d="M0 0 L0 -60" stroke="${INK}" stroke-width="10" stroke-linecap="round" transform="rotate(${a*6})"/><path d="M0 0 L0 -85" stroke="#E8413C" stroke-width="6" stroke-linecap="round" transform="rotate(${a*72})"/><circle r="10" fill="${INK}"/></g>`}
 /* tavana yakın boru hattı + ampuller */
 h+=rectW(-RX,1780,RX,1840,Z,'#8C93A8',`stroke="${INK}" stroke-width="4"`)+rectW(-RX,1795,RX,1805,Z-.1,'#B9C0D2');
 for(const x of [-700,-350,350,700]){const p=P3(x,1700,Z-.5);const on=Math.sin(t*3+x)>-.2;h+=line3([x,1780,Z-.4],[x,1720,Z-.4],INK,6)+`<circle cx="${p[0]}" cy="${p[1]}" r="${26*p[2]}" fill="${on?'#FFE58A':'#B8A86A'}" stroke="${INK}" stroke-width="${4*p[2]}"/>`+(on?`<circle cx="${p[0]}" cy="${p[1]}" r="${90*p[2]}" fill="url(#haloG)" opacity=".7"/>`:'')}
 /* makineden duvara kablolar */
 h+=line3([-200,880,Z-.5],[-200,1000,Z-.5],'#3A3F4A',14)+line3([200,880,Z-.5],[200,1000,Z-.5],'#3A3F4A',14);
 return h}
/* ---------- sahne eşyaları ---------- */
const LAMP={X:-1150,Z:1900},RUG={X:0,Z:1560};
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 if(t<CATS)r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 /* duvar rafı (kediler) */
 r.push([z(SHELF.Z),cub(SHELF.X+80,SHELF.Z,880,110,24,'#E8B07A','#C98C52','#A86E3C',SHELF.Y-24)]);
 /* sağda tezgâh + aletler */
 r.push([z(2080),cub(1000,2080,420,200,300,'#B9A7FF','#8E7CF0','#6A58D8')+bill(920,300,2060,`<g stroke="${INK}" stroke-width="6"><rect x="-30" y="-90" width="60" height="90" rx="10" fill="#FF8FA3"/><rect x="40" y="-60" width="80" height="60" rx="8" fill="#FFD23F"/><path d="M-80 0 v-110 M-100 -110 h40" stroke-width="10"/></g>`)]);
 /* makine */
 r.push([z(M.Z),cub(M.X,M.Z,M.W,M.D,M.H-20,'#7CCBF2','#4FB3E8','#2C7FB8')+bill(M.X,0,MF-2,machineSVG(t))]);
 /* yerdeki numaralar */
 if(inR(t,FL+.7,OUT[0])){['TM','T','TA'].forEach((k,i)=>{const sp=SPOT[k];const a=[];for(let j=0;j<24;j++){const u=j/24*6.283;a.push([sp[0]+Math.cos(u)*150,1,sp[1]+Math.sin(u)*70])}
  r.push([z(sp[1]+200),poly(a,'#FFD23F',`stroke="${INK}" stroke-width="5" opacity=".9"`)])})}
 return r}
/* ---------- ATMOSFER ---------- */
function lightsSVG(t){let h='';if(t<CATS){const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".6"/>`}
 {const a=P3(M.X,380,MF-6);const zap=inR(t,FL-.15,FL+.5)||inR(t,DING-.1,DING+.5);const fl=zap?1:.55+.1*Math.sin(t*4);
  h+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${560*a[2]}" ry="${520*a[2]}" fill="url(#hhG)" opacity="${fl}"/><polygon points="${pool(M.X,MF-300,560)}" fill="url(#hhG)" opacity="${.35*fl}"/>`}
 return h}
/* ---------- ekran üstü ---------- */
function timerSVG(t,T){if(!inR(t,T[0]-.1,T[1]+.25))return '';const d=T[1]-T[0];const u=clamp((t-T[0])/d);const n=Math.max(1,Math.ceil(3*(1-u)));
 const k=back(clamp((t-T[0]+.1)/.3));const out=1-ramp(t,T[1],T[1]+.25);const pulse=1+.08*Math.max(0,1-((t-T[0])%(d/3))/(d/3)*4);
 return `<g opacity="${out}" transform="translate(540 430) scale(${k})"><text y="-170" font-size="66" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="12" paint-order="stroke">SEN DE BUL!</text>
 <g transform="scale(${pulse})"><circle r="120" fill="#1B1B26" stroke="${INK}" stroke-width="12"/><circle r="104" fill="none" stroke="#FFD23F" stroke-width="18" stroke-dasharray="${653*(1-u)} 653" transform="rotate(-90)"/>
 <text y="52" font-size="150" text-anchor="middle" fill="#FFFFFF">${n}</text></g></g>`}
function tagNum(o,k,n){const f=o[k];if(!f.vis)return '';const ht=headTop(o,k);return `<g transform="translate(${ht[0]} ${ht[1]-70*f.s}) scale(${f.s*1.1})"><circle r="44" fill="#FFD23F" stroke="${INK}" stroke-width="8"/><text y="22" font-size="62" text-anchor="middle" fill="${INK}">${n}</text></g>`}
function flashFX(t){let h='';for(const T of [FL,DING]){const k=t-T;if(k>=0&&k<.25)h+=`<rect width="1080" height="1920" fill="#FFF" opacity="${(1-k/.25)*(T===FL?1:.7)}"/>`}return h}
function sparkles(t,o){if(!inR(t,FL,FL+.9))return '';let h='';const c=wp(M.X,250,MF-20);const k=t-FL;
 for(let i=0;i<16;i++){const a=i/16*6.283+RND2(i);const r=(80+k*700*(.5+RND2(i+3)))*o.T.s;h+=`<path transform="translate(${c[0]+Math.cos(a)*r} ${c[1]+Math.sin(a)*r*.7}) rotate(${k*200+i*20}) scale(${1-k/.9})" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" fill="${i%2?'#FFF36B':'#9FE8FF'}" stroke="${INK}" stroke-width="3"/>`}return h}
function overlay(t,o){let h='';
 h+=flashFX(t)+sparkles(t,o);
 /* kanca başlığı */
 if(inR(t,FL+.1,S('P2'))){const ws=['HANGİSİ','GERÇEK?'];ws.forEach((w,i)=>{const t0=FL+.2+i*.12;const k=clamp((t-t0)/.45);const e=back(k);const ko=ramp(t,S('P2')-.5,S('P2'));const y=600+i*120;h+=`<text x="540" y="${y}" font-size="112" text-anchor="middle" fill="${i?'#FF6FA3':'#FFD23F'}" stroke="${INK}" stroke-width="18" paint-order="stroke" opacity="${k>0?1-ko:0}" transform="translate(540 ${y-40}) scale(${e}) translate(-540 ${-(y-40)})">${w}</text>`})}
 /* 1-2-3 numaraları */
 if(inR(t,FL+.75,S('P3'))||inR(t,TIMF[0],TIMF[1])){h+=tagNum(o,'TM',1)+tagNum(o,'T',2)+tagNum(o,'TA',3)}
 h+=timerSVG(t,TIMF);
 /* el kaldırma okları */
 if(inR(t,S('P4')+.2,E('T4')+.2)&&o.TM.vis){const ht=headTop(o,'TM');h+=word(clamp(ht[0]+150*o.TM.s,200,880),clamp(ht[1]-40,640,1500),'SOL EL!',(t-S('P4')-.2)/3.0,'#FF4B4B',6,84)}
 if(o.D.vis)h+=word(clamp(o.D.x+40,200,880),clamp(o.D.y-260*o.D.s,700,1500),'HAV! HAV!',(t-BARK)/1.0,'#FFFFFF',-6,70);
 if(inR(t,ANT,E('T5'))&&o.TA.vis){const ht=headTop(o,'TA');h+=word(clamp(ht[0],220,860),clamp(ht[1]-110,640,1500),'ÜÇ ANTEN!',(t-S('P6'))/2.4,'#FFD23F',-5,84)}
 /* cevap: 2 */
 h+=word(540,650,'CEVAP: 2',(t-S('T6')-.2)/2.8,'#3DFF8A',-3,110);
 if(iS(t,'T6',.2,.2)&&o.T.vis){const f=o.T;const c=toW({S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1},[262,500]);const k=back(clamp((t-S('T6')-.2)/.4));
  h+=`<circle cx="${c[0]}" cy="${c[1]}" r="${95*f.s*k}" fill="none" stroke="#3DFF8A" stroke-width="12" stroke-dasharray="26 14"/>`}
 h+=word(540,700,'DIT!',(t-DING)/.9,'#9FE8FF',-6,130);
 if(iS(t,'P10'))h+=word(540,700,'BIDIIIK!',(t-S('P10'))/1.2,'#FF4B4B',4,120);
 if(t>=CATS){h+=word(540,620,'×5',(t-CATS)/1.4,'#FFD23F',-4,150)}
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#1A1440" opacity="${.85*k}"/><g transform="translate(540 820) scale(${s2})"><text y="0" font-size="120" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="18" paint-order="stroke">ÇİZGİ</text><text y="130" font-size="120" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="18" paint-order="stroke">ATÖLYE</text><g transform="translate(0 270)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g><g transform="translate(0 420)"><rect x="-410" y="-52" width="820" height="100" rx="50" fill="#8E7CF0" stroke="${INK}" stroke-width="8"/><text y="16" font-size="46" text-anchor="middle" fill="#FFF">KAÇINCI SANİYEDE BULDUN?</text></g></g>`}
 return h}
/* ---------- kopyalama yardımcıları ---------- */
function stripIds(n){n.removeAttribute('id');n.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return n}
function snap(slot,id,mirrorX){const cl=stripIds($(slot).cloneNode(true));cl.style.display='';cl.setAttribute('class','itm');cl.id=id;
 if(mirrorX!==undefined)cl.setAttribute('transform',`translate(${2*mirrorX} 0) scale(-1 1)`);return cl}
window.QA_SLOTS={Q:'slotQ',TM:'slotTM',TA:'slotTA'};
function setupExtras(){const fr_=$('Tfront');const ref=fr_.querySelector('[clip-path="url(#Tbclip)"]');
 const a3=document.createElementNS(NS,'g');a3.setAttribute('id','Tant3');a3.innerHTML=`<line id="Ta3l" x1="400" y1="262" x2="400" y2="232" stroke="#1B1B1F" stroke-width="12" stroke-linecap="round"/><circle id="Ta3c" cx="400" cy="226" r="22" fill="#FF6FA3" stroke="#1B1B1F" stroke-width="10"/>`;fr_.insertBefore(a3,ref);
 const bd=document.createElementNS(NS,'g');bd.setAttribute('id','Tband');bd.innerHTML=`<g transform="rotate(-30 262 500)"><rect x="222" y="484" width="80" height="34" rx="15" fill="#FFE9C9" stroke="#1B1B1F" stroke-width="6"/><rect x="249" y="488" width="26" height="26" rx="4" fill="#E8B988"/><circle cx="233" cy="495" r="3" fill="#C99A68"/><circle cx="233" cy="507" r="3" fill="#C99A68"/><circle cx="291" cy="495" r="3" fill="#C99A68"/><circle cx="291" cy="507" r="3" fill="#C99A68"/></g>`;fr_.insertBefore(bd,$('Ttear'));return bd}
function pitirExtras(k,t){show('Tant3',k==='TA');if(k==='TA'){const e=t<ANT?0:Math.min(1,(t-ANT)/.25);const tip=232-e*110+(e>0?MK.settle(t,ANT+.25,10,18,6):0);$('Ta3l').setAttribute('y2',tip+6);$('Ta3c').setAttribute('cy',tip)}}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
 const lst=[];const camKeep=CAM;
 /* Pofi'ler: önce kopya (Q), sonra asıl (P) slotta kalır */
 for(const k of ['Q','P']){if(!o[k].vis&&k==='Q')continue;CURP=k;const p=PS(t,o);const oo=Object.assign({},o,{P:o[k]});drawPofi(t,p,oo);if(amp('P',t)>.1)applyVisPofi(t);CAM=camKeep;
  ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
  $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o[k].gy+4);$('shP').setAttribute('cx',o[k].x);$('shP').style.display=o[k].air?'none':'';
  if(k==='Q')lst.push([o.Q.s,snap('slotP','slotQ')])}
 CURP='P';
 /* Pıtır'lar */
 for(const k of ['TA','TM','T']){if(!o[k].vis)continue;CURT=k;pitirExtras(k,t);const q=TS(t,o);const oo=Object.assign({},o,{T:o[k]});drawPitir(t,q,oo);
  if(amp('T',t)>.12){const s=visShape('T',t);if(s){$('TmE').setAttribute('rx',s.rx*.9);$('TmE').setAttribute('ry',Math.max(4,s.ry*.85));$('TmE').setAttribute('cy',540+s.ry*.2)}}CAM=camKeep;
  ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
  $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o[k].gy+4);$('shT').style.display=o[k].air?'none':'';
  if(k!=='T')lst.push([o[k].s,snap('slotT','slot'+k,k==='TM'?o[k].x:undefined)])}
 CURT='T';
 const d=DS(t,o);drawDog(d);
 /* kediler: son karede beş tane */
 const nc=t>=S('P9')?5:1;for(let i=nc-1;i>=0;i--){const oc=Object.assign({},o.C);const p=P3(CATX[i],SHELF.Y,SHELF.Z-40);Object.assign(oc,{x:p[0],y:p[1],s:p[2]});const c=CS(t,{C:oc},i);drawCat(t,c);if(i>0)lst.push([oc.s,snap('slotC','slotC'+i)])}
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${110*n.s}" ry="${16*n.s}" fill="url(#shadowG)" style="display:${o.N.air?'none':''}"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML='';
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',0);$('glow').innerHTML='';
 drawCap(t)}
const BD=setupExtras();setupPofiTurn();setupPitirTurn([{el:BD,bx:262,by:500}]);setupDog();setupCat();render(0);
