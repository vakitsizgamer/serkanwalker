/* ===================== DOKTOR POFİ MIRMIR'IN RÖNTGENİNİ ÇEKTİ ===================== */
let TNOW=0,POSC=null,CATSCR=null;const END=D;const EV=DATA.EV;
const RX=1250,RZ=2800,RY=1500;
const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const PURR=[EV.PURR1,EV.PURR2,EV.PURR2+.7],RUNIN=EV.RUNIN,XRAY=EV.XRAY,REVEAL=EV.REVEAL,SHAKE=EV.SHAKE,DANCE=EV.DANCE,MAG=EV.MAG,STICK=EV.STICK,AIM=EV.AIM,YAWN=EV.YAWN,OFF=EV.OFF;
const OUTRO=E('P3')+.45;
const PUP=SHAKE-.45;                              /* röntgen paneli yukarı */
const TK0=S('T2')-.3,TK1=DANCE+.2;                 /* gıdıklama: kanallar çıldırır */
const BIN0=S('B1')-1.5,BIN1=S('B1')-.25;           /* Bıdık içeri girer */
const MAG0=MAG-.7;                                 /* mıknatıs iner */
/* ---------- mekân ---------- */
const TBL={X:-150,Z:1760,W:380,D:230,H:280};      /* muayene masası; Mırmır üstünde */
const TVC={X:480,Z:2640,W:900,D:150,H:250};        /* TV dolabı */
const TVS={x0:300,x1:700,y0:300,y1:590,Z:2560};    /* ekran */
const BENCH={X:-760,Z:2380,W:440,D:150,H:170};     /* bekleme bankı; Fıstık */
const PANEL={X:-140,Z:1585,W:330,Ytop:1130,Ybot:250};
const MAGA={X:-330,Y:RY};                          /* mıknatıs zinciri tavana bağlı */
const HANGY=330;
const SPOT={P:[-520,1640],T:[120,1660],B:[610,2100],N:[480,TVS.Z+25],D:[-90,1250]};
/* ---------- zamanlamalar ---------- */
function panelK(t){if(t<XRAY)return 0;if(t<XRAY+.5)return easeOut(ramp(t,XRAY,XRAY+.5));if(t<PUP)return 1;return 1-easeIn(ramp(t,PUP,PUP+.35))}
function magPos(t){/* mıknatıs ucu [X,Y] */if(t<MAG0)return null;const yTop=RY-60;
 if(t<STICK-.25){const u=back(ramp(t,MAG0,MAG));return [lerp(-150,-150,u),lerp(yTop,880,u)]}
 const u=easeOut(ramp(t,STICK-.25,STICK+.1));const sw=t>STICK+.1?Math.sin((t-STICK)*3)*Math.exp(-(t-STICK)*.8)*14:0;
 return [lerp(-150,SPOT.P[0],u)+sw,lerp(880,HANGY+470,u)]}
function track(k,t){let X,Z,Y=0,walk=0,vis=true;
 if(k==='P'){X=SPOT.P[0];Z=SPOT.P[1];
  if(t>=STICK-.25){const m=magPos(t);const u=easeIn(ramp(t,STICK-.25,STICK));X=m[0];Y=lerp(0,HANGY,u);if(u<1)Y+=Math.sin(u*Math.PI)*60;else Y=m[1]-470}}
 if(k==='T'){X=SPOT.T[0];Z=SPOT.T[1];
  if(t<RUNIN)vis=false;
  if(inR(t,RUNIN,RUNIN+.7)){const u=easeOut(ramp(t,RUNIN,RUNIN+.7));X=lerp(1350,SPOT.T[0],u);walk=1}
  if(iS(t,'T1',.2,-.6))Y=hop(t,S('T1')+.2,S('T1')+.6,26);
  if(inR(t,AIM-.5,AIM))X=SPOT.T[0]}
 if(k==='B'){X=SPOT.B[0];Z=SPOT.B[1];if(t<BIN0)vis=false;
  if(inR(t,BIN0,BIN1)){const u=easeOut(ramp(t,BIN0,BIN1));X=lerp(1400,SPOT.B[0],u);if(u<1)walk=1}}
 if(k==='N'){X=SPOT.N[0];Z=SPOT.N[1];Y=TVS.y1+30;
  if(inR(t,SHAKE,SHAKE+.45))Y+=hop(t,SHAKE,SHAKE+.45,70);
  if(inR(t,DANCE,S('B1')+.2))Y+=Math.abs(Math.sin((t-DANCE)*Math.PI*2.4))*55}
 if(k==='D'){X=SPOT.D[0];Z=SPOT.D[1];Y=0;
  if(inR(t,SHAKE,SHAKE+.45))Y+=hop(t,SHAKE,SHAKE+.45,60);
  if(inR(t,STICK,STICK+.4))Y+=hop(t,STICK,STICK+.4,50)}
 if(k==='C'){X=TBL.X;Z=TBL.Z-20;Y=TBL.H}
 return {X,Y,Z,walk,vis}}
const HGT={P:430,T:312,B:470,D:220,N:300,C:240};
const BASE={P:.92,T:.8,B:.82,D:.56,N:.7,C:.5};
const KEYS=['P','T','B','D','N','C'];
/* ---------- kamera: SABİT 3B kadraj + 2B yakınlaşma ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=760;return {x,y,z,h:fy-y*sF}}
const CAMFIX=fr(-120,1650,1650,1470);
function camAt3(t){return {x:CAMFIX.x,y:CAMFIX.y,z:CAMFIX.z,h:CAMFIX.h}}
const SW=[10,1070,1120],SC=[100,960,1090],SE=[70,1010,1090];
const CAM2=[[0,SW,0],[XRAY+.3,SC,.5],[PUP,SW,.45]];
function cam2(t){let i=0;for(let j=0;j<CAM2.length;j++)if(t>=CAM2[j][0])i=j;let v=CAM2[i][1];
 if(i>0&&t<CAM2[i][0]+CAM2[i][2]){const u=easeIO((t-CAM2[i][0])/CAM2[i][2]);const p=CAM2[i-1][1];v=v.map((x,k)=>lerp(p[k],x,u))}
 let s=1080/(v[1]-v[0]);let cx=(v[0]+v[1])/2,yc=v[2];
 for(const a of [REVEAL,SHAKE,STICK,OFF]){const k=clamp(1-Math.abs(t-a-.05)/.18);s*=1+.03*k}
 const hw=540/s;cx=clamp(cx,hw,1080-hw);
 let sh=0;if(inR(t,SHAKE,SHAKE+1.2))sh=6*(1-ramp(t,SHAKE,SHAKE+1.2));if(inR(t,STICK,STICK+.35))sh=7*(1-ramp(t,STICK,STICK+.35));
 return `translate(${540+Math.sin(t*83)*sh} ${yc+Math.cos(t*71)*sh*.8}) scale(${s}) translate(${-cx} -1255)`}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of KEYS){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*12))*14;
  const gY=k==='C'?TBL.H:(k==='N'?TVS.y1+30:0);
  const p=P3(w.X,yb,w.Z),g=P3(w.X,gY,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis&&w.Z-CAM.z>200,air:w.Y>gY+5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function catHead(o){if(CATSCR)return CATSCR;const f=o.C;return [f.x,f.y-150*f.s]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];
 if(k==='TV')return wp(TVC.X,450,TVS.Z);if(k==='CAT')return catHead(o);if(k==='PANEL')return wp(PANEL.X,560,PANEL.Z);
 if(k==='MAG'){const m=magPos(TNOW)||[-150,RY-60];return wp(m[0],m[1],SPOT.P[1])}
 if(k==='PHEAD')return headTop(o,'P');
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function OBST(){return []}
function curLine(){return null}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l.who;return null}
function lookFor(k,t){const sp_=speaker(t);
 if(t<RUNIN&&k!=='C')return inR(t,PURR[0],PURR[0]+.5)||inR(t,PURR[1],PURR[1]+.5)?'TV':'CAT';
 if(inR(t,XRAY,PUP)&&k!=='T'&&k!=='C'&&!(sp_&&sp_!==k&&k!=='P'))return 'PANEL';
 if(inR(t,SHAKE,SHAKE+1.6)&&k!=='C')return 'TV';
 if(inR(t,TK0,TK1)&&k!=='C'&&k!=='T')return k==='N'?'TV':'CAT';
 if(inR(t,DANCE,S('B1'))&&k!=='N')return 'N';
 if(inR(t,MAG0,STICK+.3)&&k!=='C')return 'MAG';
 if(inR(t,AIM,OFF+.3)&&k!=='P')return k==='C'?'TV':'TV';
 if(k==='P'){if(sp_&&sp_!=='P')return sp_;if(t>STICK)return 'CAM';return 'CAT'}
 if(k==='T'){if(iS(t,'T1'))return t<S('T1')+1.1?'TV':'P';if(sp_&&sp_!=='T')return sp_;return 'CAT'}
 if(k==='B'){if(sp_==='B')return 'P';return sp_||'P'}
 if(k==='N'){return 'TV'}
 if(k==='C'){return 'TV'}
 return sp_||'P'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='flat',H={m:'rest'};const tg=faceOf(o,lookFor('P',t));
 if(t<RUNIN){brow=6;lid=.1;H={m:'chin'}}
 if(inR(t,XRAY-.35,XRAY+.4)){H={m:'up'}}
 if(inR(t,REVEAL-.1,PUP)){wide=true;brow=10;H={m:'point',tg:'PANEL',len:150}}
 if(inR(t,SHAKE-.2,SHAKE+.25)){H={m:'point',tg:'CAT',len:230}}
 if(inR(t,SHAKE+.25,SHAKE+1.6)){wide=true;brow=12;H={m:'head'}}
 if(inR(t,TK0,BIN0)){lid=.3;brow=-4;H={m:'hips'}}
 if(inR(t,BIN0,MAG0)){lid=.15;H={m:'rest'}}
 if(inR(t,MAG0,STICK-.25)){wide=true;brow=10}
 if(t>=STICK-.25){H={m:'up'};c.rot=Math.sin((t-STICK)*3)*Math.exp(-Math.max(0,t-STICK)*.6)*8+Math.sin(t*1.7)*2}
 if(inR(t,STICK-.25,STICK+.4)){eyes='blink'}
 if(iS(t,'P2')){lid=.45;brow=-8}
 if(inR(t,E('P2'),S('P3'))){lid=.3}
 if(iS(t,'P3',0,2)){lid=.55;brow=-6}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);{const q=sqz(t,[[STICK,.16],[SHAKE+.25,.08]]);c.sy*=1-q;c.sx*=1+q*.8}
 if(inR(t,STICK-.25,STICK)){c.sy*=1.1;c.sx*=.92}
 Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:TS_*f.s*BASE.T/.74,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};let tg=faceOf(o,lookFor('T',t));
 if(inR(t,RUNIN,S('T1'))){H={m:'up'};wide=true;closed='flat'}
 if(iS(t,'T1',0,.3)){H={m:'head'};wide=true;closed='flat';brow=10}
 if(inR(t,REVEAL,PUP)){wide=true;closed='flat'}
 if(inR(t,SHAKE+.25,SHAKE+1.6)){wide=true;closed='flat';H={m:'head'}}
 if(inR(t,TK0,TK1)){H={m:'pointL',tg:'CAT',len:210};closed='smile';c.rot=Math.sin(t*14)*3}
 if(inR(t,TK1,MAG0)){H={m:'rest'};closed='smile'}
 if(inR(t,MAG0,STICK+.5)){wide=true;closed='flat';H={m:'head'}}
 if(inR(t,STICK+.5,AIM-.6)){closed='flat';lid=.1}
 if(inR(t,AIM-.6,OFF)){H={m:'up'};closed='smile';c.yaw=.3}
 if(inR(t,OFF,OUTRO)){H={m:'up'};closed='flat';lid=.35;brow=-6}
 if(tg&&!inR(t,AIM-.6,OUTRO))c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(o.T.walk)c.yaw=-.35;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 {const q=sqz(t,[[RUNIN+.7,.12],[SHAKE+.25,.1],[OFF,.08]]);c.sy*=1-q;c.sx*=1+q*.8}
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
function backArms(q,t,o){['TbArmLo','TbArmLi','TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',''))}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const bark=inR(t,STICK,STICK+.6);const scared=inR(t,SHAKE,SHAKE+1.2);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:bark?-6:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(bark?16:8))*24,earL:scared||bark?-30:0,earR:scared||bark?30:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:bark?(Math.floor(t*8)%2?'O':'w'):(scared?'O':'w')}}
function CS(t,o){const f=o.C;let x=f.x,y=f.y,sc=.8*f.s,tilt=0,yaw=0,eyes='closed',mouth='w',lid=0,sy=1+.02*Math.sin(t*2.2);CATSCR=null;
 for(const p of PURR){if(inR(t,p,p+.4))sy*=1+.05*Math.sin(ramp(t,p,p+.4)*Math.PI*3)}
 if(t>=XRAY){eyes='open'}
 if(inR(t,SHAKE,SHAKE+1.6)){tilt=Math.sin(t*30)*14*(1-ramp(t,SHAKE,SHAKE+1.6));eyes='open'}
 if(inR(t,TK0,TK1)){eyes='happy';mouth='open';tilt=Math.sin(t*22)*9;sy*=1+.04*Math.sin(t*30)}
 if(inR(t,TK1,AIM-.6)){eyes='open'}
 if(t>=AIM-.6){const T=o.T;const hd=headTop(o,'T');const hs=.8*T.s*1.3;
  const u=easeIO(ramp(t,AIM-.6,AIM));
  x=lerp(f.x,hd[0],u);y=lerp(f.y,hd[1]+20*T.s,u)-Math.sin(u*Math.PI)*60;sc=lerp(sc,hs,u);yaw=.35*u;eyes='open';CATSCR=[x,y-150*sc/.8]}
 if(inR(t,YAWN,OFF+.2)){mouth='yawn';eyes='closed'}
 if(t>=OFF+.2){eyes='closed';mouth='w'}
 return {x,y,sc,pose:'loaf',yaw,tilt,eyes,look:[6,-2],mouth,tail:Math.sin(t*2)*14,crown:false,lid,sy,paw:false}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 let hands=[[-170,-120,-150],[170,-150,150]],mouth='smile',brow=0,worry=false,wide=false,sweat=false;
 if(t<BIN1)hands=[[-200,-90+Math.sin(t*10)*20,-150],[180,-170,150]];
 if(iS(t,'B1',0,.2)){brow=-6;hands=[[-150,-380,-150],[190,-190,150]]}
 if(inR(t,MAG0-.25,MAG0+.15)){hands=[[-170,-120,-150],[160,-250,150]]}
 if(inR(t,STICK,OUTRO)){wide=true;worry=true;mouth='flat';sweat=inR(t,STICK,AIM)}
 const amp_=amp('B',t);
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide,brow,worry,amp:amp_,mouth:amp_>.12?'open':mouth,prop:t*3,hands,sweat,front:false,held:''});
 return {x:f.x,y:f.y,s,svg,hands}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));
 const dance=inR(t,DANCE,S('B1')+.2);const sad=t>=OFF+.1;
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),clamp((tg[1]-(f.y-200*s))/40,-6,8)],mouth:dance?'open':(inR(t,SHAKE,SHAKE+1)?'open':'smile'),flash:false,arm:dance?(Math.sin(t*15)>0?-130:-60):10,eyes:dance?'happy':'open',tail:Math.sin(t*(dance?14:6))*14,rot:dance?Math.sin((t-DANCE)*Math.PI*2.4)*10:(sad?-4:0)};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- eşyalar ---------- */
const z_=(Z)=>FOC/Math.max(30,Z-CAM.z);
function remoteSVG(glow){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="-26" y="-80" width="52" height="160" rx="18" fill="${glow?'#FFFFFF':'#3A3F52'}"/>${glow?'':`<circle cx="0" cy="-52" r="12" fill="#E8413C" stroke-width="4"/>${[-14,14].map(x=>[-10,16,42].map(y=>`<circle cx="${x}" cy="${y}" r="7" fill="#9AA3B8" stroke-width="3"/>`).join('')).join('')}`}</g>`}
function bidikRemote(){return `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><rect x="-38" y="-52" width="76" height="104" rx="14" fill="#FFD23F"/><circle cx="0" cy="-8" r="24" fill="#E8413C"/><ellipse cx="-7" cy="-15" rx="8" ry="5" fill="#FFF" stroke="none" opacity=".6"/><path d="M-10 -52 L-16 -92" stroke-width="7"/><circle cx="-17" cy="-96" r="8" fill="#E8413C" stroke-width="4"/></g>`}
function xrayPic(k){/* panel içi: kedi iskeleti + karında gizem / kumanda */
 const sk='#CFEFFF';return `<g fill="none" stroke="${sk}" stroke-width="7" stroke-linecap="round" opacity=".95">
 <circle cx="0" cy="-150" r="62"/><path d="M-46 -196 L-62 -250 L-20 -206 M46 -196 L62 -250 L20 -206"/><circle cx="-22" cy="-154" r="12" fill="${sk}"/><circle cx="22" cy="-154" r="12" fill="${sk}"/>
 <path d="M0 -88 V90"/>${[-60,-30,0,30,60].map(y=>`<path d="M-70 ${y} Q-40 ${y-18} 0 ${y-10} Q40 ${y-18} 70 ${y}"/>`).join('')}
 <path d="M-50 90 L-60 150 M50 90 L60 150 M0 90 Q60 110 110 40 Q130 0 150 20"/></g>
 <g transform="translate(0 10) rotate(${-12+ (1-k)*12})" opacity="${.35+.65*k}">${k<1?`<ellipse rx="${46+20*(1-k)}" ry="${70+20*(1-k)}" fill="#FFFFFF" opacity="${.5*(1-k)}"/>`:''}<g opacity="${k}">${remoteSVG(false)}</g></g>
 ${k<.99?`<text y="30" font-size="${100}" text-anchor="middle" fill="#FFFFFF" opacity="${1-k}" stroke="${INK}" stroke-width="10" paint-order="stroke">?</text>`:''}`}
function tvContent(t){/* TV ekranı içeriği (yerel koordinat: 410x300, merkez 0,0) */
 if(t>=OFF){const k=ramp(t,OFF,OFF+.25);if(k>=1)return `<rect x="-205" y="-150" width="410" height="300" fill="#15171F"/><ellipse cx="-110" cy="-90" rx="60" ry="22" fill="#FFF" opacity=".08"/>`;
  return `<rect x="-205" y="-150" width="410" height="300" fill="#15171F"/><rect x="${-205*(1-k*.98)}" y="${-150*(1-k)*.1-2}" width="${410*(1-k*.98)}" height="${4+300*(1-k)*.2}" fill="#FFFFFF"/>`}
 let ch=0;const flips=[PURR[0],PURR[1],PURR[2]];for(const f of flips)if(t>=f)ch++;
 if(t>=SHAKE&&t<TK0)ch=9;if(inR(t,TK0,DANCE))ch=10+Math.floor(t*9);if(t>=DANCE)ch=-1;
 if(ch===9){const k=Math.sin(t*40);return `<rect x="-205" y="-150" width="410" height="300" fill="#2A2E6E"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${-170+i*44}" y="${80-(i+1)*26*(.8+.2*k)}" width="30" height="${(i+1)*26*(.8+.2*k)}" fill="${i<5?'#3DD66B':(i<7?'#FFD23F':'#E8413C')}" stroke="${INK}" stroke-width="3"/>`).join('')}<path d="M-180 -110 h40 l30 -30 v80 l-30 -30 h-40z" fill="#FFF" stroke="${INK}" stroke-width="4"/>`}
 const C=[['#6FD0FF',`<path d="M-40 0 q40 -40 80 0 q-40 40 -80 0z M40 0 l30 -24 v48z" fill="#FF8A2A" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="6" fill="${INK}"/>`],
  ['#FFE0A8',`<ellipse rx="90" ry="26" fill="#5A5A66" stroke="${INK}" stroke-width="6"/><path d="M80 -4 h80" stroke="${INK}" stroke-width="14"/><ellipse cy="-6" rx="34" ry="14" fill="#FFD23F" stroke="${INK}" stroke-width="4"/>`],
  ['#3E9A3E',`<circle r="60" fill="#FFF" stroke="${INK}" stroke-width="6"/><path d="M0 -26 l25 18 -10 30 h-30 l-10 -30z" fill="${INK}"/>`],
  ['#8E7CF0',`<path d="M0 -70 L18 -22 L70 -22 L28 10 L44 62 L0 30 L-44 62 L-28 10 L-70 -22 L-18 -22Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/>`],
  ['#FF8FA3',`<path d="M0 40 C-80 -20 -40 -80 0 -40 C40 -80 80 -20 0 40Z" fill="#E8413C" stroke="${INK}" stroke-width="6"/>`]];
 if(ch===-1){const b=Math.abs(Math.sin(t*7.5))*20;return `<rect x="-205" y="-150" width="410" height="300" fill="#BFF0FF"/><rect x="-205" y="60" width="410" height="90" fill="#7CCF6B"/><g transform="translate(0 ${40-b}) rotate(${Math.sin(t*7.5)*10}) scale(.5)">${dinoSVG({look:[0,0],mouth:'open',flash:false,arm:Math.sin(t*15)>0?-130:-60,eyes:'happy',tail:Math.sin(t*14)*14,rot:0})}</g>${[-150,150].map(x=>`<path transform="translate(${x} -90) rotate(${t*90})" d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5Z" fill="#FFD23F" stroke="${INK}" stroke-width="3"/>`).join('')}`}
 const c=C[((ch%5)+5)%5];return `<rect x="-205" y="-150" width="410" height="300" fill="${c[0]}"/>${c[1]}`}
function tvStatic(t){for(const f of [...PURR,SHAKE]){if(inR(t,f,f+.12))return true}if(inR(t,TK0,DANCE)&&((t*9)%1)<.25)return true;return false}
function items(t,o){const r=[];
 /* TV dolabı + TV */
 {let h=cub(TVC.X,TVC.Z,TVC.W,TVC.D,TVC.H,'#F2E6D6','url(#cabG2)','#C9B49A');
  for(const dx of [-120,120]){const q=P3(TVC.X+dx,TVC.H/2,TVC.Z-TVC.D/2-1);h+=rectW(TVC.X+dx-110,30,TVC.X+dx+110,TVC.H-30,TVC.Z-TVC.D/2-1,'none',`stroke="#C9B49A" stroke-width="4"`)+`<circle cx="${q[0]+(dx<0?60:-60)*q[2]}" cy="${q[1]}" r="${9*q[2]}" fill="#B08A5A" stroke="${INK}" stroke-width="${3*q[2]}"/>`}
  h+=cub(TVC.X,TVC.Z+10,TVS.x1-TVS.x0+60,70,40,'#3A3F52','#2A2E3C','#22252F',TVC.H);
  h+=rectW(TVS.x0-30,TVS.y0-30+0,TVS.x1+30,TVS.y1+30,TVS.Z,'#2A2E3C',`stroke="${INK}" stroke-width="6" stroke-linejoin="round"`);
  const a=P3(TVS.x0,TVS.y1,TVS.Z-1),b=P3(TVS.x1,TVS.y0,TVS.Z-1);const w=b[0]-a[0],hh=b[1]-a[1];
  h+=`<svg x="${a[0]}" y="${a[1]}" width="${w}" height="${hh}" viewBox="-205 -150 410 300" preserveAspectRatio="none">${tvContent(t)}${tvStatic(t)&&t<OFF?[...Array(30)].map((_,i)=>`<rect x="${-205+hsh(i+Math.floor(t*30))*400}" y="${-150+hsh(i*3.3+Math.floor(t*30))*300}" width="${20+hsh(i*7)*50}" height="6" fill="#FFF" opacity=".7"/>`).join(''):''}<path d="M-205 -150 L-60 -150 L-205 40Z" fill="#FFF" opacity=".08"/></svg>`;
  h+=rectW(TVS.x0,TVS.y0,TVS.x1,TVS.y1,TVS.Z-1.5,'none',`stroke="${INK}" stroke-width="4"`);
  {const q=P3(TVS.x1+12,TVS.y0-14,TVS.Z-1);h+=`<circle cx="${q[0]}" cy="${q[1]}" r="${7*q[2]}" fill="${t<OFF?'#3DD66B':'#E8413C'}"/>`}
  r.push([z_(TVC.Z+TVC.D/2),h])}
 /* muayene masası */
 {let h='';for(const dx of [-150,150])for(const dz of [-80,80])h+=cub(TBL.X+dx,TBL.Z+dz,26,26,TBL.H-40,'#9AA6B2','#8C99A6','#7E8A96');
  h+=cub(TBL.X,TBL.Z,TBL.W,TBL.D,40,'#8FE0D0','url(#padG)','#4FB8A6',TBL.H-40);
  h+=cub(TBL.X,TBL.Z,TBL.W-120,TBL.D-20,4,'#FFFFFF','#E8EEF2','#DCE2EA',TBL.H);
  h+=cub(TBL.X,TBL.Z,TBL.W-30,TBL.D-40,20,'#C9CED8','#B8BEC8','#A6ACB8',40);
  r.push([z_(TBL.Z+TBL.D/2),h])}
 /* röntgen paneli: tavandaki rulodan iner */
 {const k=panelK(t);const yb=lerp(PANEL.Ytop-20,PANEL.Ybot,k);let h='';
  const x0=PANEL.X-PANEL.W/2,x1=PANEL.X+PANEL.W/2;
  h+=cub(PANEL.X,PANEL.Z,PANEL.W+60,50,50,'#E8EEF2','#C9CED8','#A6ACB8',PANEL.Ytop);
  if(k>0.01){h+=rectW(x0,yb,x1,PANEL.Ytop,PANEL.Z-1,'url(#xrG)',`stroke="${INK}" stroke-width="5"`);
   const a=P3(x0,PANEL.Ytop,PANEL.Z-2),b=P3(x1,yb,PANEL.Z-2);const ww=b[0]-a[0],hh=b[1]-a[1];const full=P3(x0,PANEL.Ybot,PANEL.Z-2);const H_=full[1]-a[1];
   if(k>.7){const rk=t<REVEAL?0:easeOut(ramp(t,REVEAL,REVEAL+.4));h+=`<svg x="${a[0]}" y="${a[1]}" width="${ww}" height="${hh}" viewBox="0 0 ${ww} ${hh}" preserveAspectRatio="xMidYMin slice"><g transform="translate(${ww/2} ${H_*.55}) scale(${ww/420})">${xrayPic(rk)}</g></svg>`;
    if(t>=REVEAL&&t<REVEAL+.5){const c=P3(PANEL.X,(PANEL.Ybot+PANEL.Ytop)/2-60,PANEL.Z-3);h+=`<circle cx="${c[0]}" cy="${c[1]}" r="${(60+ramp(t,REVEAL,REVEAL+.5)*120)*c[2]}" fill="none" stroke="#FFF" stroke-width="${8*c[2]}" opacity="${1-ramp(t,REVEAL,REVEAL+.5)}"/>`}}
   h+=line3([x0,yb,PANEL.Z-2],[x1,yb,PANEL.Z-2],'#8C99A6',14);
   h+=line3([PANEL.X,yb,PANEL.Z-2],[PANEL.X,yb-60,PANEL.Z-2],INK,4)+bill(PANEL.X,yb-70,PANEL.Z-2,`<circle r="10" fill="#E8413C" stroke="${INK}" stroke-width="4"/>`)}
  r.push([z_(PANEL.Z),h])}
 /* mıknatıs */
 {const m=magPos(t);if(m){const Z=SPOT.P[1]-30;let h='';const a=P3(MAGA.X,RY,Z+300),b=P3(m[0],m[1]+170,Z);
   h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="${16*b[2]}"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#9AA6B2" stroke-width="${8*b[2]}" stroke-dasharray="${14*b[2]} ${8*b[2]}"/>`;
   const ang=Math.atan2(b[0]-a[0],b[1]-a[1])*-57.3*.4;const on=t>=MAG-.1;
   h+=bill(m[0],m[1],Z,`<g transform="rotate(${ang} 0 -170)" stroke="${INK}" stroke-width="10" stroke-linejoin="round"><path d="M-150 0 V-90 A150 150 0 0 1 150 -90 V0 H80 V-90 A80 80 0 0 0 -80 -90 V0Z" fill="#E8413C"/><rect x="-150" y="-30" width="70" height="40" fill="#E6EEF4"/><rect x="80" y="-30" width="70" height="40" fill="#E6EEF4"/><path d="M-120 -150 Q-60 -215 0 -222" fill="none" stroke="#FFFFFF" stroke-width="12" opacity=".45"/><rect x="-22" y="-262" width="44" height="40" rx="8" fill="#5A5A66"/>
    ${on?[0,1,2].map(i=>{const ph=((t*2.4+i/3)%1);return `<path d="M${-115-ph*40} ${30+ph*60} q${-20} ${20} 0 ${40} M${115+ph*40} ${30+ph*60} q20 20 0 40" fill="none" stroke="#FFD23F" stroke-width="7" opacity="${1-ph}"/>`}).join(''):''}</g>`);
   r.push([z_(Z)+1e-3,h])}}
 /* Bıdık'ın kumandası */
 if(o.B.vis){const b=BS(t,o);const hd=b.hands[1];const x=b.x+hd[0]*b.s,y=b.y+hd[1]*b.s;r.push([o.B.s+2e-4,`<g transform="translate(${x} ${y-30*b.s}) scale(${b.s*1.05}) rotate(${inR(t,MAG0-.25,MAG0+.15)?-15:0})">${bidikRemote()}</g>`])}
 return r}
/* ---------- arka plan: muayenehane ---------- */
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
function fxWorld(t,o){let h='';const g=(X,Z,Y=0)=>wp(X,Y,Z);
 /* mırlama dalgaları kediden TV'ye */
 for(const p of PURR){const k=(t-p)/.6;if(k>0&&k<1){const c=catHead(o),tv=faceOf(o,'TV');for(let i=0;i<3;i++){const kk=clamp(k*1.4-i*.2);if(kk<=0||kk>=1)continue;const x=lerp(c[0],tv[0],kk),y=lerp(c[1],tv[1],kk)-Math.sin(kk*Math.PI)*60;h+=`<path transform="translate(${x} ${y}) rotate(${Math.atan2(tv[1]-c[1],tv[0]-c[0])*57.3})" d="M-10 -26 Q14 0 -10 26" fill="none" stroke="#FFD23F" stroke-width="8" stroke-linecap="round" opacity="${1-kk}"/>`}}}
 /* TV ses patlaması */
 {const tv=faceOf(o,'TV');for(let i=0;i<3;i++)h+=ringFX(tv[0],tv[1],SHAKE+i*.25,t,200,.45,'#FFD23F');h+=burstFX(tv[0],tv[1]-40,SHAKE,t,150,'#FFD23F',.35)}
 /* gıdıklama: kahkaha parıltıları */
 if(inR(t,TK0,TK1)){const c=catHead(o);for(let i=0;i<3;i++){const ph=((t*2+i/3)%1);h+=`<path transform="translate(${c[0]+(i-1)*70} ${c[1]-40-ph*120}) scale(${1-ph*.4})" d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" fill="#FFD23F" stroke="${INK}" stroke-width="3" opacity="${1-ph}"/>`}}
 /* Dino dansı: notalar */
 if(inR(t,DANCE,S('B1')+.2)&&o.N.vis){const f=o.N;for(let i=0;i<3;i++){const ph=((t*1.2+i/3)%1);h+=`<text x="${f.x+(i-1)*60*f.s+Math.sin(ph*6)*20}" y="${f.y-320*f.s-ph*160}" font-size="${54*f.s*1.3}" fill="#9D7CFF" stroke="${INK}" stroke-width="5" paint-order="stroke" opacity="${1-ph}" text-anchor="middle">♪</text>`}}
 /* mıknatıs: Pofi yapışır */
 if(o.P.vis){const hd=headTop(o,'P');h+=burstFX(hd[0],hd[1]+10,STICK,t,120,'#FFF36A')+ringFX(hd[0],hd[1],STICK,t,190)+sparkFX(hd[0],hd[1]+20,STICK+.05,t,6,150,.7)}
 /* Fıstık zıplar */
 {const f=o.D;h+=dustFX(f.x,f.gy,SHAKE+.45,t,4,20)+dustFX(f.x,f.gy,STICK+.4,t,4,20)}
 /* Pıtır koşarak girer */
 {const b=wp(SPOT.T[0],0,SPOT.T[1]);h+=dustFX(b[0]+50,b[1]+10,RUNIN+.7,t,5,30);if(inR(t,RUNIN,RUNIN+.7)&&o.T.vis){const f=o.T;for(let i=0;i<3;i++){const ph=((t*5+i/3)%1);h+=puffS(f.x+(60+ph*90)*f.s,f.gy-ph*20,(12+ph*16)*f.s*1.6,.6*(1-ph))}}}
 /* Bıdık girer */
 {const b=wp(SPOT.B[0],0,SPOT.B[1]);h+=dustFX(b[0]+40,b[1]+10,BIN1,t,4,24)}
 /* TV kapanınca küçük duman */
 {const tv=faceOf(o,'TV');h+=sparkFX(tv[0],tv[1],OFF,t,5,90,.5,'#FFFFFF')}
 return h}
function overlay(t,o){let h='',w='';
 const tv=faceOf(o,'TV');
 for(const p of PURR.slice(0,2))w+=word(tv[0]+150,tv[1]-150,'ZAP!',(t-p)/.55,'#6FD0FF',-6,62);
 {const c=catHead(o);for(const [i,p] of PURR.entries())w+=word(c[0]-80+i*40,c[1]-80,'mırr~',(t-p)/.7,'#FFFFFF',-8,44)}
 if(inR(t,SHAKE,SHAKE+1.3))w+=word(560,tv[1]-330,'GÜÜÜM!',(t-SHAKE)/1.3,'#FFD23F',Math.sin(t*30)*4,96);
 if(o.N.vis&&inR(t,SHAKE,SHAKE+1.0)){const f=o.N;w+=word(f.x,f.y-330*f.s,'!',(t-SHAKE)/1,'#E8413C',0,80)}
 {const m=magPos(t);if(m&&inR(t,MAG-.1,STICK)){const p=wp(m[0],m[1]+260,SPOT.P[1]);w+=word(p[0]+150,p[1],'VIZZZ',(t-MAG+.1)/(STICK-MAG+.1),'#FFD23F',-6,56)}}
 if(o.P.vis)w+=word(headTop(o,'P')[0]+170,headTop(o,'P')[1]+40,'TONK!',(t-STICK)/.7,'#FFFFFF',8,74);
 if(o.D.vis){const f=o.D;w+=word(f.x+40,f.y-240*f.s,'HAV!',(t-STICK-.05)/.6,'#FFD23F',-8,60)}
 w+=word(tv[0]+150,tv[1]-150,'PIT!',(t-OFF)/.6,'#FFFFFF',6,60);
 h+=`<g transform="${cam2(t)}">${fxWorld(t,o)}${w}</g>`;
 {for(const [t0,a0] of [[SHAKE,.25],[STICK,.3],[REVEAL,.2]]){const k=(t-t0)/.12;if(k>0&&k<1)h+=`<rect width="1080" height="1920" fill="#FFFFFF" opacity="${a0*(1-k)}"/>`}}
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#0E2A3A" opacity="${.8*k}"/><g transform="translate(540 640) scale(${s2})"><text y="0" font-size="84" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="16" paint-order="stroke">DOKTOR POFİ</text><text y="105" font-size="84" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="16" paint-order="stroke">SIRADA KİMİ</text><text y="210" font-size="84" text-anchor="middle" fill="#FF8FA3" stroke="${INK}" stroke-width="16" paint-order="stroke">MUAYENE ETSİN?</text><g transform="translate(0 370) scale(.7)">${remoteSVG(false)}</g><g transform="translate(0 560)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g></g>`}
 return h}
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
