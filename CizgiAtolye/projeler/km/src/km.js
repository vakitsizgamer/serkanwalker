/* ===================== KUMANDAYI KİM ALDI? (oturma odası dedektifliği) ===================== */
let TNOW=0,POSC=null;const END=D;const EV=DATA.EV;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const BIN=EV.BIN,SC1=EV.SCAN1,SOCK=EV.SOCK,SC2=EV.SCAN2,BAN=EV.BANANA,CRZ=EV.CRAZY,SPIN=EV.SPIN,CLK=EV.CLICK,PAN=EV.PAN,MEOW=EV.MEOW;
const TURN1=1.75;                       /* Pıtır kanepeden döner */
const GRAB=S('T5')+.1;                  /* kumandayı sırtından koparır */
const OUTRO=MEOW+.45;
const CLICKS=[CLK,CLK+.3,CLK+.6];
/* ---------- mekân ---------- */
const SOFA={X:-250,Z:1990,W:900,D:300};
const TVS={X:620,Z:2080,W:640,D:200,H:260};
const SHELF={X:-880,Y:640,Z:2150};
const LAMP={X:-1150,Z:1900},RUG={X:-100,Z:1560};
const SPOT={P:[-940,1420],T:[-200,1640],D:[-560,1380],N:[300,1230],B:[760,1660]};
function track(k,t){let X,Z,Y=0,walk=0,vis=true;
 if(k==='P'){X=SPOT.P[0];Z=SPOT.P[1];if(t<S('P1')){const u=easeIO(ramp(t,1.2,S('P1')));X=lerp(-1700,SPOT.P[0],u);if(u>0&&u<1)walk=1}}
 if(k==='T'){X=SPOT.T[0];Z=SPOT.T[1];
  if(t<TURN1)Y=Math.abs(Math.sin(t*9))*14;                       /* minder ararken zıplar */
  if(inR(t,SPIN,SPIN+1.7))Y=Math.abs(Math.sin((t-SPIN)*Math.PI*2.4))*30;
  if(iS(t,'T4',.05))Y=hop(t,S('T4')+.05,S('T4')+.45,0);
  if(inR(t,CLICKS[0]-.05,CLICKS[2]+.4)){/* kumandayı TV'ye doğrultup öne eğilir */}
 }
 if(k==='B'){X=SPOT.B[0];Z=SPOT.B[1];vis=t>=BIN;const u=easeIO(ramp(t,BIN,BIN+1.1));X=lerp(1650,SPOT.B[0],u);if(u>0&&u<1)walk=1;
  if(inR(t,CRZ,CRZ+.9))Y=Math.abs(Math.sin((t-CRZ)*Math.PI*6))*18}
 if(k==='D'){X=SPOT.D[0];Z=SPOT.D[1];if(inR(t,SOCK+.35,SOCK+.75))Y=hop(t,SOCK+.35,SOCK+.75,45);if(inR(t,MEOW,MEOW+.35))Y=hop(t,MEOW,MEOW+.35,30)}
 if(k==='N'){X=SPOT.N[0];Z=SPOT.N[1];if(inR(t,BAN,BAN+.4))Y=hop(t,BAN,BAN+.4,60)}
 if(k==='C'){X=SHELF.X;Z=SHELF.Z-40;Y=SHELF.Y}
 return {X,Y,Z,walk,vis}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
const KEYS=['P','T','B','D','N','C'];
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
const TCL=fr(-225,1560,1150,1560),RGT=fr(280,1550,1300,1570);
const CAMS=[
 [0,fr(-330,1680,1150,1560),60],
 [S('P1')-.05,fr(-600,1480,1300,1560),40],
 [BIN-.05,RGT,40],
 [SC1-.05,fr(-560,1430,1250,1560),40],
 [S('P2')-.05,fr(-640,1450,1300,1550),50],
 [SC2-.05,RGT,40],
 [S('P3')-.05,fr(280,1450,1200,1560),40],
 [CRZ-.05,fr(260,1600,1450,1570),40],
 [SPIN-.05,TCL,50],
 [S('P4')-.05,fr(-600,1520,1300,1560),40],
 [S('T5')-.05,TCL,40],
 [CLK-.25,fr(250,1600,1550,1580),40],
 [S('P5')-.05,fr(-580,1480,1300,1560),40],
 [PAN,fr(-880,2150,800,2050),30]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 const c={x:a[1].x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 let sh=0;if(inR(t,CRZ,CRZ+.5))sh=7*(1-(t-CRZ)/.5);
 c.x+=Math.sin(t*83)*sh;c.h+=Math.cos(t*71)*sh*.8;return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of KEYS){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*10))*14;
  const p=P3(w.X,yb,w.Z),g=P3(w.X,0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis&&w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
const TVC=[TVS.X,TVS.H+170,TVS.Z-30];
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];if(k==='TV')return wp(...TVC);if(k==='SOFA')return wp(SOFA.X,200,SOFA.Z);if(k==='SH')return wp(SHELF.X,SHELF.Y+60,SHELF.Z);
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function OBST(){return []}
function curLine(){return null}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l.who;return null}
/* dedektör kimi gösteriyor */
function scanTarget(t){if(inR(t,SC1,SOCK+.2))return 'D';if(inR(t,SC2,BAN+.2))return 'N';if(t>=CRZ+.9&&t<S('P4'))return 'T';return null}
function lookFor(k,t){const sp_=speaker(t);const st=scanTarget(t);
 if(t>=PAN-.3&&k!=='C')return 'SH';
 if(k==='P'){if(t<S('P1'))return 'T';if(st)return st;if(inR(t,CLK-.2,E('T6')))return 'TV';if(sp_&&sp_!=='P')return sp_;return 'T'}
 if(k==='T'){if(t<TURN1)return 'SOFA';if(inR(t,CLK-.2,E('T6')+.1))return 'TV';if(inR(t,S('T2')-.3,SOCK+.3))return 'D';if(inR(t,S('T3')-.3,BAN+.3))return 'N';if(sp_&&sp_!=='T')return sp_;return 'P'}
 if(k==='B'){if(st&&!inR(t,CRZ,CRZ+.9))return st;if(sp_==='B')return 'P';return sp_||'T'}
 if(k==='D'){if(t<SOCK+.3&&t>SC1)return 'B';return sp_||'T'}
 if(k==='N'){if(inR(t,SC2,BAN))return 'B';return sp_||'T'}
 return 'T'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('P',t));
 if(t<S('P1')){wide=true;closed='flat'}
 if(iS(t,'P1')){H={m:'chin'};lid=.2;closed='smile'}
 if(iS(t,'B1')){H={m:'hips'};lid=.15}
 if(iS(t,'T2')){H={m:'chin'};lid=.3;closed='flat'}
 if(iS(t,'P2',0,.2)){H={m:'point',tg:'D'};lid=.35;closed='flat'}
 if(iS(t,'T3')){H={m:'chin'};lid=.3;closed='flat'}
 if(iS(t,'P3',0,.2)){H={m:'point',tg:'N'};lid=.45;closed='flat';brow=-4}
 if(inR(t,CRZ,S('P4'))){wide=true;closed='flat';H={m:'rest'}}
 if(iS(t,'P4',0,.3)){H={m:'point',tg:headTop(o,'T')};lid=.45;closed='flat';brow=-6}
 if(iS(t,'T5')){H={m:'hips'};lid=.4;closed='flat'}
 if(inR(t,CLK-.2,E('T6'))){H={m:'rest'};lid=.2}
 if(iS(t,'P5',0,.6)){H={m:'shrug'};lid=.5;closed='flat';brow=-6}
 if(t>=PAN-.3){wide=true;closed='flat';lid=0;H={m:'rest'}}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});return c}
/* ---------- PITIR ---------- */
function pitYaw(t){
 if(t<TURN1-.3)return Math.PI;                                               /* sırtı kameraya: kumanda görünür */
 if(t<TURN1+.1){const u=easeIO(ramp(t,TURN1-.3,TURN1+.1));return lerp(Math.PI,0,u)}
 if(inR(t,SPIN,SPIN+1.7)){const u=easeIO(ramp(t,SPIN,SPIN+1.7));return u*Math.PI*4}  /* kuyruğunu kovalayan kedi gibi iki tur */
 if(iS(t,'P4',.6,.1)){const u=easeIO(ramp(t,S('P4')+.6,S('P4')+1.1)),v=easeIO(ramp(t,E('P4')-.3,E('P4')+.1));return (u-v)*Math.PI}  /* omzunun üstünden bakar */
 return null}
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};let tg=faceOf(o,lookFor('T',t));
 if(t<TURN1){H={m:'up'};wide=true;closed='flat';c.rot=Math.sin(t*14)*5}
 if(iS(t,'T1')&&t>=TURN1){H={m:'head'};wide=true;brow=8}
 if(iS(t,'P1')){H={m:'rest'};closed='flat';brow=6}
 if(iS(t,'B1')){H={m:'rest'};wide=true}
 if(iS(t,'T2',0,.2)){H={m:'point',tg:'D'};brow=-8;closed='flat'}
 if(inR(t,SOCK,E('P2'))){H={m:'rest'};lid=.15;closed='flat'}
 if(iS(t,'T3',0,.2)){H={m:'point',tg:'N'};brow=-8;wide=true}
 if(inR(t,BAN,E('P3'))){H={m:'rest'};closed='flat';lid=.1}
 if(inR(t,CRZ,SPIN)){wide=true;closed='flat';H={m:'rest'}}
 if(iS(t,'B2',1.4)){H={m:'head'};wide=true}
 if(inR(t,SPIN,SPIN+1.7)){H={m:'up'};wide=true;closed='flat'}
 if(iS(t,'T4',0,0)&&t>SPIN+1.7){H={m:'shrug'};wide=true;brow=8}
 if(iS(t,'P4',.6,.1)){H={m:'rest'};wide=true;closed='flat'}
 if(t>=GRAB){H={m:'holdUp'};closed='smile';lid=.15;brow=6}
 if(inR(t,CLK-.25,PAN)){H={m:'point',tg:'TV'};closed='flat';brow=-4;lid=0}
 if(iS(t,'T6')){H={m:'holdUp'};wide=true;brow=8}
 if(inR(t,S('P5')-.1,PAN)){H={m:'holdUp'};wide=true;closed='flat'}
 if(t>=PAN-.3){H={m:'rest'};wide=true;closed='flat'}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 const y=pitYaw(t);if(y!==null)c.yaw=y;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 if(inR(t,CLICKS[0],CLICKS[2]+.3)){const k=Math.min(...CLICKS.map(a=>Math.abs(t-a-.05)));c.sx=1+.04*Math.max(0,1-k/.08);c.sy=1-.03*Math.max(0,1-k/.08)}
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* arka görünümde kollar kaybolmasın: aynalı kol + el */
function backArms(q,t,o){const th=wrapA(q.yaw);const bk=Math.cos(th)<0;['TbArmLo','TbArmLi','TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',''));if(!bk)return;
 const [TL,TR]=handsW(q,'T',t,o);const tl=toL(q,TL),tr=toL(q,TR);const ml=[800-tr[0],tr[1]],mr=[800-tl[0],tl[1]];
 ['TbArmLo','TbArmLi'].forEach(i=>$(i).setAttribute('d',arm(212,470,ml,-25,30)));['TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',arm(588,470,mr,25,30)));
 const wl=toW(q,ml),wr=toW(q,mr);$('ThandL').setAttribute('cx',wl[0]);$('ThandL').setAttribute('cy',wl[1]);$('ThandR').setAttribute('cx',wr[0]);$('ThandR').setAttribute('cy',wr[1]);
 ['ThandL','ThandR'].forEach(i=>$(i).style.display='')}
/* ---------- kumanda ---------- */
function remoteSVG(backSide){const K=INK;
 if(backSide)return `<g><rect x="-30" y="-92" width="60" height="184" rx="20" fill="#3A3F4A" stroke="${K}" stroke-width="7"/><rect x="-20" y="-40" width="40" height="110" rx="6" fill="#1E2128" stroke="#8C93A8" stroke-width="4"/><path d="M-8 -30 V60 M8 -30 V60" stroke="#55606E" stroke-width="3" stroke-dasharray="6 6"/><text y="-56" font-size="20" text-anchor="middle" fill="#8C93A8">+ −</text></g>`;
 return `<g><rect x="-30" y="-92" width="60" height="184" rx="20" fill="#3A3F4A" stroke="${K}" stroke-width="7"/><circle cy="-62" r="12" fill="#E8413C" stroke="${K}" stroke-width="4"/>${[[-12,-26,'#FFD23F'],[12,-26,'#5FE3CF'],[-12,2,'#FF8FA3'],[12,2,'#8E7CF0'],[-12,30,'#DDE3EA'],[12,30,'#DDE3EA'],[-12,58,'#DDE3EA'],[12,58,'#DDE3EA']].map(b=>`<rect x="${b[0]-8}" y="${b[1]-7}" width="16" height="14" rx="5" fill="${b[2]}" stroke="${K}" stroke-width="3"/>`).join('')}<rect x="-18" y="-90" width="36" height="8" rx="4" fill="#FFF" opacity=".18"/></g>`}
function remoteItem(t,o,q){if(t>=PAN)return null;const f=o.T;
 if(t<GRAB){const th=q.yaw;const lx=150,lz=-200;const x=lx*Math.cos(th)+lz*Math.sin(th),z=-lx*Math.sin(th)+lz*Math.cos(th);
  const p=toW(q,[400+x,350]);const sx=.45+.55*Math.min(1,Math.abs(z)/200);const r=(x>0?22:-22);
  const tape=`<path d="M-40 -6 L40 6" stroke="#F4E3A8" stroke-width="18" opacity=".9"/>`;
  return [f.s+(z>0?1e-4:-1e-4),`<g transform="translate(${p[0]} ${p[1]}) rotate(${r}) scale(${q.S*1.05*sx} ${q.S*1.05})">${remoteSVG(false)}${z>0?tape:''}</g>`]}
 const h=$('ThandR');const hx=+h.getAttribute('cx'),hy=+h.getAttribute('cy');
 const bs=inR(t,S('P5')-.1,PAN);const pointing=inR(t,CLK-.25,S('T6'));const sc=q.S*(bs?1.5:1.05);
 const r=pointing?-60:(bs?0:-15);const dy=pointing?0:-40*q.S;
 return [f.s+1e-4,`<g transform="translate(${hx} ${hy+dy}) rotate(${r}) scale(${sc})">${remoteSVG(bs)}</g>`]}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const guilty=inR(t,SC1,SOCK);const happy=inR(t,SOCK,SOCK+1.2)||inR(t,MEOW,MEOW+.8);
 let mouth=t<SOCK?'w':(happy?'open':'pant');
 return {S:S_,px:f.x,py:f.y-130*S_,rot:guilty?Math.sin(t*3)*3:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(guilty?20:12))*(guilty?30:24),earL:guilty?18:(happy?-15:0),earR:guilty?-18:(happy?15:0),eyes:'open',pup:[clamp(dx/40,-11,11),guilty?-8:-4],ps:1,mouth}}
function sockSVG(){return `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-20 -70 H22 V20 Q24 50 60 52 Q80 54 78 74 Q76 92 50 90 L0 88 Q-22 86 -20 60Z" fill="#FFFFFF"/><path d="M-20 -40 H22 M-20 -16 H22" stroke="#E8413C" stroke-width="12"/><path d="M-20 -70 H22" stroke-width="10"/></g>`}
function sockItem(t,o){const f=o.D;const S_=.56*f.s;if(t>=PAN)return null;
 if(t<SOCK){const x=f.x+10*S_,y=f.y-130*S_+50*S_;return [f.s+1e-4,`<g transform="translate(${x} ${y}) rotate(${-20+Math.sin(t*3)*6}) scale(${S_*.9})">${sockSVG()}</g>`]}
 const u=easeIn(ramp(t,SOCK,SOCK+.3));const g=wp(SPOT.D[0]+70,0,SPOT.D[1]-40);const x=lerp(f.x+10*S_,g[0],u),y=lerp(f.y-80*S_,g[1]-30*S_,u);
 return [f.s+1e-4,`<g transform="translate(${x} ${y}) rotate(${lerp(-20,-80,u)}) scale(${S_*.9})">${sockSVG()}</g>`]}
function CS(t,o){const f=o.C;const pl=t>=PAN-.1;const aw=t>=MEOW;
 return {x:f.x,y:f.y,sc:.8*f.s,pose:'loaf',yaw:0,tilt:pl&&!aw?Math.sin(t*5)*4:0,eyes:aw||(pl&&!aw)?'open':'closed',look:aw?[-10,2]:[6,8],mouth:aw&&t<MEOW+.7?'meow':'w',tail:Math.sin(t*(pl?6:2))*(pl?24:14),crown:false,lid:aw?0:.4,sy:1+.02*Math.sin(t*2.2)}}
function battItem(t,o){if(t<PAN-.1)return null;const f=o.C;let h='';
 for(let i=0;i<2;i++){const ph=t*2.2+i*1.7;const X=SHELF.X+(i?150:-150)+Math.sin(ph)*40;const p=P3(X,SHELF.Y,SHELF.Z-110);const s=p[2];
  h+=`<g transform="translate(${p[0]} ${p[1]-14*s}) rotate(${Math.sin(ph)*160}) scale(${s})"><rect x="-34" y="-13" width="68" height="26" rx="8" fill="#FFD23F" stroke="${INK}" stroke-width="5"/><rect x="-34" y="-13" width="22" height="26" rx="6" fill="#2B2B33"/><rect x="34" y="-6" width="7" height="12" fill="#C9C9C9" stroke="${INK}" stroke-width="3"/></g>`}
 return [f.s+1e-4,h]}
function detector(t,o){/* Bıdık'ın iz bulucusu: sağ elde */const on=t>=BIN;if(!on)return '';const crazy=inR(t,CRZ,CRZ+.9);const bl=scanTarget(t)&&Math.floor(t*6)%2===0||crazy&&Math.floor(t*14)%2===0;
 return `<g transform="translate(205 -300) rotate(${crazy?Math.sin(t*30)*35:-20})" stroke="${INK}" stroke-linejoin="round"><rect x="-34" y="-50" width="68" height="96" rx="14" fill="#FFD23F" stroke-width="7"/><rect x="-22" y="-36" width="44" height="34" rx="6" fill="#1B2540" stroke-width="4"/><path d="M-16 -18 Q0 -34 16 -18" fill="none" stroke="#3DFF8A" stroke-width="4"/><line x1="0" y1="-50" x2="0" y2="-110" stroke-width="7"/><circle cy="-118" r="13" fill="${bl?'#FF4B4B':'#7A2A2A'}" stroke-width="5"/>${bl?`<circle cy="-118" r="30" fill="#FF4B4B" opacity=".35" stroke="none"/>`:''}</g>`}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 let hands=[[-170,-120,-150],[205,-300,150]],mouth='smile',brow=0,worry=false,wide=false,sweat=false;
 if(iS(t,'B1')){brow=-6;mouth='smile'}
 if(inR(t,SOCK,E('P2'))||inR(t,BAN,E('P3'))){worry=true;mouth='wavy';sweat=true}
 if(inR(t,CRZ,CRZ+.9)){wide=true;mouth='flat'}
 if(iS(t,'B2')){brow=-6;mouth='smile'}
 if(t>=S('P4')){mouth='smile'}
 const amp_=amp('B',t);
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide,brow,worry,amp:amp_,mouth:amp_>.12?'open':mouth,prop:t*3,hands,sweat,front:false,held:''})+detector(t,o);
 return {x:f.x,y:f.y,s,svg}}
function bananaSVG(peeled){return `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-10 60 Q-60 0 -20 -70 Q-6 -80 4 -72 Q-26 -10 18 52Z" fill="#FFE14D"/><path d="M-20 -70 l-6 -14 l12 -2z" fill="#6B4A2A"/>${peeled?`<path d="M14 50 q20 -8 30 10 M-6 58 q-10 18 -28 14" fill="#FFE14D"/>`:''}</g>`}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));const show_=t>=BAN;const nerv=inR(t,SC2,BAN);
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:show_&&t<BAN+.6?'open':'smile',flash:false,arm:show_?-150:(nerv?40:20),eyes:'open',tail:Math.sin(t*(nerv?14:6))*12,rot:nerv?Math.sin(t*9)*3:0};
 const back_=`<g transform="translate(96 -70) rotate(30) scale(.8)">${bananaSVG(false)}</g>`;   /* arkasında saklı, ucu görünür */
 const front_=`<g transform="translate(92 -205) rotate(-10) scale(.85)">${bananaSVG(t>S('P3')+.6)}</g>`;
 return {x:f.x,y:f.y,s,svg:(show_?'':back_)+dinoSVG(st)+(show_?front_:'')}}
/* ---------- eşyalar ---------- */
const CUSH=[{dx:-260,c:'#FFD23F',t0:.15,to:[-1500,700,900]},{dx:0,c:'#5FE3CF',t0:.55,to:[1300,900,950]},{dx:260,c:'#FF8FA3',t0:.95,to:[-200,1700,700]}];
function cushionSVG(c){return `<rect x="-120" y="-55" width="240" height="110" rx="40" fill="${c}" stroke="${INK}" stroke-width="8"/><path d="M-80 -20 Q0 -40 80 -20" stroke="#FFF" stroke-width="10" fill="none" opacity=".35"/>`}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 r.push([z(SHELF.Z),cub(SHELF.X+80,SHELF.Z,880,110,24,'#E8B07A','#C98C52','#A86E3C',SHELF.Y-24)]);
 /* kanepe */
 {const S_=SOFA;let h=cub(S_.X,S_.Z+120,S_.W,60,480,'#3FA79A','#2F8C80','#25746A');
  h+=cub(S_.X,S_.Z,S_.W-120,S_.D,200,'#55C2B4','#3FA79A','#2F8C80');
  h+=cub(S_.X-S_.W/2+45,S_.Z,90,S_.D,320,'#55C2B4','#3FA79A','#2F8C80')+cub(S_.X+S_.W/2-45,S_.Z,90,S_.D,320,'#55C2B4','#3FA79A','#2F8C80');
  for(const c of CUSH)if(t<c.t0)h+=cub(S_.X+c.dx,S_.Z-10,240,200,80,c.c,mixC(c.c,'#000000',.15),mixC(c.c,'#000000',.3),200);
  r.push([z(S_.Z+150),h])}
 /* uçan minderler: arkaya, kameraya doğru savrulur */
 for(const c of CUSH){if(t<c.t0||t>c.t0+1.0)continue;const u=(t-c.t0)/1.0;const a=[SOFA.X+c.dx,240,SOFA.Z-20];const X=lerp(a[0],c.to[0],u),Z=lerp(a[2],c.to[2],u),Y=lerp(a[1],c.to[1],u)+Math.sin(u*Math.PI)*700;
  if(Z-CAM.z<250)continue;r.push([z(Z),bill(X,Y,Z,`<g transform="rotate(${u*540*(c.dx>0?1:-1)})">${cushionSVG(c.c)}</g>`)])}
 /* TV ünitesi + TV (kapalı) */
 {let h=cub(TVS.X,TVS.Z,TVS.W,TVS.D,TVS.H,'#E8B07A','#C98C52','#A86E3C');
  h+=cub(TVS.X,TVS.Z+20,520,40,330,'#2B2B33','#1E1E24','#141418',TVS.H+10);
  h+=rectW(TVS.X-240,TVS.H+30,TVS.X+240,TVS.H+320,TVS.Z-1,'#0E1016')+poly([[TVS.X-200,TVS.H+300,TVS.Z-1.5],[TVS.X-120,TVS.H+300,TVS.Z-1.5],[TVS.X-230,TVS.H+120,TVS.Z-1.5],[TVS.X-230,TVS.H+200,TVS.Z-1.5]],'#FFFFFF','opacity=".08"');
  const led=inR(t,CLK,CLK+.9)&&Math.floor((t-CLK)*10)%3===0;const p=P3(TVS.X+230,TVS.H+22,TVS.Z-2);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${8*p[2]}" fill="${led?'#FF4B4B':'#7A2A2A'}"/>`;
  r.push([z(TVS.Z),h])}
 const q=TS(t,o);const ri=remoteItem(t,o,{...q,yaw:q.yaw});if(ri)r.push(ri);
 const si=sockItem(t,o);if(si)r.push(si);const bi=battItem(t,o);if(bi)r.push(bi);
 return r}
/* ---------- ATMOSFER ---------- */
function lightsSVG(t){let h='';{const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".6"/>`}
 {const p=P3(600,2600,RZ-10);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${700*p[2]}" fill="url(#haloG)" opacity=".35"/>`}
 return h}
/* ---------- ekran üstü ---------- */
function ring(o,k,col){const f=o[k];if(!f.vis)return '';const c=[f.x,f.y-HGT[k]*.5*f.s];return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${HGT[k]*.75*f.s}" ry="${HGT[k]*.7*f.s}" fill="none" stroke="${col}" stroke-width="10" stroke-dasharray="26 16" opacity=".9"/>`}
function overlay(t,o){let h='';
 /* kanca: minder sesleri */
 h+=word(clamp(o.T.x-120,200,880),clamp(o.T.y-420*o.T.s,600,1400),'FIRT!',(t-.2)/.7,'#FFD23F',-8,90);
 h+=word(clamp(o.T.x+150,200,880),clamp(o.T.y-470*o.T.s,600,1400),'FIRT!',(t-.95)/.7,'#5FE3CF',7,90);
 /* dedektör bip */
 const st=scanTarget(t);if(st&&o[st].vis&&!inR(t,CRZ,CRZ+.9)){const ht=headTop(o,st);h+=ring(o,st,'#FF4B4B');if(Math.floor(t*3)%2===0)h+=word(clamp(ht[0],200,880),clamp(ht[1]-90,640,1500),'BİP!',.3,'#FF4B4B',-6,72)}
 if(inR(t,CRZ,CRZ+.9)&&o.B.vis){const ht=headTop(o,'B');h+=word(clamp(ht[0]-40,200,880),clamp(ht[1]-40,640,1500),'BİP BİP BİP!',(t-CRZ)/.9,'#FF4B4B',Math.sin(t*30)*6,66)}
 /* çorap / muz */
 if(o.D.vis)h+=word(clamp(o.D.x+140*o.D.s,200,880),clamp(o.D.y-330*o.D.s,700,1500),'ÇORAP?!',(t-SOCK-.1)/1.4,'#FFFFFF',-5,76);
 if(o.N.vis)h+=word(clamp(o.N.x,200,880),clamp(o.N.y-380*o.N.s,700,1500),'MUZ?!',(t-BAN-.1)/1.1,'#FFE14D',5,84);
 if(o.N.vis&&inR(t,S('P3')+.85,S('P3')+1.65))h+=word(clamp(o.N.x+80*o.N.s,200,880),clamp(o.N.y-300*o.N.s,700,1500),'HAM!',(t-S('P3')-.85)/.8,'#FFFFFF',-8,64);
 /* kumanda ortaya çıkar */
 if(iS(t,'P4',.9,0)&&o.T.vis){const ht=headTop(o,'T');h+=word(clamp(ht[0],300,780),clamp(ht[1]-60,640,1500),'KUMANDA!',(t-S('P4')-.9)/2.4,'#FFD23F',-4,92)}
 for(const a of CLICKS)h+=word(clamp(o.T.x+180*o.T.s,200,880),clamp(o.T.y-430*o.T.s,600,1500),'TIK',(t-a)/.35,'#FFFFFF',(a-CLK)*40-10,64);
 if(o.T.vis&&inR(t,S('P5')+.1,PAN))h+=word(clamp(o.T.x+100*o.T.s,200,880),clamp(o.T.y-560*o.T.s,600,1400),'BOŞ!',(t-S('P5')-.1)/1.1,'#FF4B4B',-6,84);
 if(t>=MEOW&&o.C.vis)h+=word(clamp(o.C.x+40,200,880),clamp(o.C.y-300*o.C.s,600,1300),'MİYAV!',(t-MEOW)/1.0,'#FFFFFF',-6,88);
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#2A1A10" opacity="${.85*k}"/><g transform="translate(540 760) scale(${s2})"><text y="0" font-size="120" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="18" paint-order="stroke">ÇİZGİ</text><text y="130" font-size="120" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="18" paint-order="stroke">ATÖLYE</text><g transform="translate(0 270)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g><g transform="translate(0 420)"><rect x="-430" y="-52" width="860" height="100" rx="50" fill="#3FA79A" stroke="${INK}" stroke-width="8"/><text y="16" font-size="44" text-anchor="middle" fill="#FFF">KUMANDAYI KAÇINCI SANİYEDE</text></g><g transform="translate(0 540)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#3FA79A" stroke="${INK}" stroke-width="8"/><text y="16" font-size="44" text-anchor="middle" fill="#FFF">GÖRDÜN?</text></g></g>`}
 return h}
/* ---------- kurulum ---------- */
function setupBackArms(){const bk=$('Tback');const mk=(id,src)=>{const e=$(src).cloneNode(false);e.id=id;e.setAttribute('d','');return e};
 const g=document.createElementNS(NS,'g');['TbArmLo','TbArmRo','TbArmLi','TbArmRi'].forEach((id,i)=>g.appendChild(mk(id,['TarmLo','TarmRo','TarmLi','TarmRi'][i])));bk.insertBefore(g,bk.firstChild)}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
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
setupBackArms();setupPofiTurn();setupPitirTurn([]);setupDog();setupCat();render(0);
