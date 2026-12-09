/* ===================== PİKNİK ===================== */
let TNOW=0,POSC=null,TNOW_L=0;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
GE.walls={x0:-3000,x1:3000,z1:6000};
const MANGAL={X:-650,Z:1800},TREEB={X:-1150,Z:2180},BLK={x0:-430,x1:430,z0:1450,z1:1830},PLATE=[-20,1640],MELON=[220,1600];
PERF.EMO={P1:'happy',P2:'surprised',P3:'panicked',P4:'sighs',T1:'excited',T2:'shocked',T3:'shouting',T4:'whispering',B1:'confident',B2:'proud',B3:'nervous',B4:'thoughtful'};
/* ---------- zamanlar ---------- */
const CHOP=7.3,ANT_A=[9.0,12.2],ANT_A2=[12.2,15.2],SUGAR=[14.9,16.6],ANT_B=[15.3,16.9],ANT_C=[16.9,18.7],FAN_IN=[19.0,20.3],FAN_ON=22.6,
 WIND=[22.7,32.15],BTN=26.95,BLK_FLY=[28.9,31.3],MEL_ROLL=[30.4,32.6],FAN_TIP=32.15,KOFTE_GONE=27.4,P_GO=[32.6,33.4],REVEAL=39.4,ANT_E=[41.8,45.9],ENDC=45.6;
const windK=t=>t<WIND[0]?0:(t<WIND[0]+.5?ramp(t,WIND[0],WIND[0]+.5):(t<WIND[1]?1+(t>BTN?.35*ramp(t,BTN,BTN+.6):0):Math.max(0,1-(t-WIND[1])*4)));
/* ---------- karpuz yarıları (özel yuvarlanma) ---------- */
function melon(t,i){const sd=i?1:-1;let X=MELON[0],Z=MELON[1],ang=0,sep=0;
 if(t>=CHOP){const u=ramp(t,CHOP,CHOP+.35);sep=easeOut(u)*55;ang=sd*easeOut(u)*80}
 X+=sd*sep;if(t>=MEL_ROLL[0]+i*.15){const u=ramp(t,MEL_ROLL[0]+i*.15,MEL_ROLL[1]+i*.15);const d=1500*u*u*(1+i*.15);X-=d;Z-=i*60*u;ang+=sd*80-d/62*57.3}
 return {X,Y:46,Z,ang}}
/* ---------- karıncalar ---------- */
const NA=14;
function antPath(t){/* [X,Z] dizisi + taşıdığı */const L_=[];
 const A=[[PLATE[0],PLATE[1]],[-1200,1330]],B=[[PLATE[0],PLATE[1]],[660,1520]],E=[[-1300,1400],[1300,1420]];
 const along=(P,s)=>{const dx=P[1][0]-P[0][0],dz=P[1][1]-P[0][1],len=Math.hypot(dx,dz);const u=s/len;return [P[0][0]+dx*u,P[0][1]+dz*u,u]};
 for(let i=0;i<NA;i++){let p=null,carry=0;const off=i*46;
  if(inR(t,ANT_A[0],ANT_A2[0])){const s=(t-ANT_A[0])*330-off;if(s>0){p=along(A,s);carry=i<6?1:0}}
  else if(inR(t,ANT_B[0],ANT_B[1]+.01)){const s=(t-ANT_B[0])*520-off;if(s>0){const q=along(B,s);if(q[2]<1.05)p=q}}
  else if(inR(t,ANT_C[0],ANT_C[1])){const s=(ANT_C[1]-t)*700+off-300;const q=along(B,Math.max(0,s));if(s>-20&&s<720){p=q;carry=2}else if(s<=-20){const q2=along(A,-s);if(q2[2]<1)p=q2,carry=2}}
  else if(inR(t,ANT_E[0],ANT_E[1])){const s=(t-ANT_E[0])*520-off;if(s>0){const q=along(E,s);if(q[2]<1)p=q,carry=i%2?1:0}}
  if(p)L_.push([p[0],p[1],carry,i])}
 return L_}
function antSVG(c,t,i){const leg=Math.sin(t*30+i)*6;return `<g transform="scale(1.7)" stroke="${INK}" stroke-width="4"><path d="M-16 0 l-6 ${8+leg} M0 0 l0 ${9-leg} M14 0 l6 ${8+leg}" fill="none"/><circle cx="-14" cy="-6" r="9" fill="#2A1E1E"/><circle cx="2" cy="-6" r="8" fill="#2A1E1E"/><circle cx="17" cy="-8" r="8" fill="#2A1E1E"/><path d="M21 -14 q6 -10 12 -8 M18 -15 q2 -10 8 -12" fill="none" stroke-width="3"/>${c===1?`<path d="M-20 -18 L22 -18 L0 -48Z" fill="#FFE1A0" stroke-width="4"/><path d="M-14 -24 H16" stroke="#9BE15D" stroke-width="5"/>`:''}${c===2?`<rect x="-14" y="-40" width="26" height="24" rx="4" fill="#FFFFFF" stroke-width="4"/>`:''}</g>`}
/* ---------- GE: bardak/tabak/sepet rüzgârla uçar ---------- */
const FLY=[['cup1','cup',[120,36,1700],[-1300,380,-100],'#5BC0FF'],['cup2','cup',[-180,36,1560],[-1150,460,-60],'#FF8FC0'],['plate','plate',[PLATE[0],14,PLATE[1]],[-1000,300,-40],null],['bsk','basket',[330,57,1720],[-850,520,-80],null]];
const FLYO=FLY.map(([id,ty,at,imp,col],i)=>{const o=GE.add({id,type:ty,owner:'X',at,ang:0,ev:[[WIND[0]+.15+i*.12,'RELEASE',{imp,av:i%2?-9:8}]]});if(col)o.look=()=>({col});return o});
GE.surfaces.push({id:'mangal',x0:MANGAL.X-140,x1:MANGAL.X+140,z0:MANGAL.Z-40,z1:MANGAL.Z+40,top:287});
const CAT=[-1150,2010];
const KOF=[0,1,2,3].map(i=>{const x0=MANGAL.X-75+i*50,y0=300,z0=MANGAL.Z;const tx=CAT[0]+60+(i-1.5)*46,tz=CAT[1]-70+(i%2)*30;const tf=.85+i*.08;
 return GE.add({id:'k'+i,type:'kofte',owner:'X',at:[x0,y0,z0],ang:0,ev:[[KOFTE_GONE+i*.22,'RELEASE',{imp:[(tx-x0)/tf,GE.G*tf/2-(y0-13)/tf,(tz-z0)/tf],av:-8}]]})});
const KLAND=Math.min(...KOF.map(o=>(GE.impacts.find(m=>m.id===o.id)||{t:99}).t));
/* ---------- karakter yolları ---------- */
function track(k,t){let X,Z,Y=0,walk=0;const w=windK(t);
 if(k==='P'){const K=[[0,-300,1600,0],[P_GO[0],-300,1600,0],[P_GO[1],-430,1690,0]];[X,Z]=seg(t,K);X-=w*40;walk=inR(t,P_GO[0],P_GO[1])?1:0}
 if(k==='T'){const K=[[0,140,1540,0],[24.0,140,1540,0],[25.0,-60,1520,0],[30.4,-60,1520,0],[30.9,-180,1500,0]];[X,Z]=seg(t,K);if(inR(t,24.0,30.9))X+=Math.sin(t*9)*12*w;
  if(inR(t,CHOP-.45,CHOP-.05))Y=hop(t,CHOP-.45,CHOP-.05,60)}
 if(k==='B'){const K=[[0,640,1800,0],[SUGAR[0]-.4,640,1800,0],[SUGAR[0],80,1560,0],[SUGAR[1],620,1560,0],[17.6,640,1800,0],[FAN_IN[0],640,1800,0],[FAN_IN[1],660,1790,0]];[X,Z]=seg(t,K);X-=w*25;walk=inR(t,SUGAR[0]-.4,17.6)?1:0}
 if(k==='N'){X=-860;Z=1700;if(inR(t,CHOP,CHOP+.5))Y=Math.abs(Math.sin(t*14))*30}
 if(k==='C'){X=CAT[0];Z=CAT[1];Y=0}
 if(k==='D'){X=-60;Z=1330;if(t>=MEL_ROLL[0]+.2){const u=easeIO(ramp(t,MEL_ROLL[0]+.2,33.2));X=lerp(-60,-1000,u);Z=lerp(1330,1420,u);walk=u<1?2:0}if(t>=36.0){const u=easeIO(ramp(t,36.0,38.0));X=lerp(-1000,-620,u);Z=1420;walk=u<1?1:0}}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
/* ---------- fan ---------- */
const FAN={X:430,Z:1740};
function fanX(t){return t<FAN_IN[0]?1500:lerp(1500,FAN.X,easeOut(ramp(t,FAN_IN[0],FAN_IN[1])))}
function fanTip(t){return t<FAN_TIP?0:Math.min(90,ramp(t,FAN_TIP,FAN_TIP+.35)**2*90)-(t>FAN_TIP+.35?Math.exp(-(t-FAN_TIP-.35)*8)*Math.sin((t-FAN_TIP-.35)*25)*6:0)}
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
function frV(x,zf,ylo,yhi,minD=900){const d=Math.max(minD,(yhi-ylo)*1.3*1000/1700);return {x,y:(ylo+yhi)/2,z:zf-d,h:1000}}
const CAMS=[
 [0,{x:MANGAL.X,y:260,z:MANGAL.Z-640,h:1000},0],
 [2.2,fr(-80,1760,1950),60],
 [4.8,fr(120,1580,1100),40],
 [7.1,fr(210,1600,720,1500),30],
 [8.9,fr(-240,1450,760,1700),30,{ant:1,w:.35}],
 [12.1,fr(420,1720,1050),40],
 [15.25,fr(320,1600,1050,1700),30,{ant:1,w:.3}],
 [16.9,fr(200,1580,900,1700),30,{ant:1,w:.3}],
 [18.1,fr(640,1760,1150),40],
 [22.5,fr(-20,1760,1950),30],
 [23.8,fr(-300,1600,900),30],
 [26.0,fr(560,1770,950),30],
 [29.1,frV(-150,1720,0,1200,1550),30],
 [32.05,fr(420,1740,950),30],
 [33.3,fr(-470,1700,1000),40],
 [35.6,fr(640,1790,950),40],
 [REVEAL,fr(CAT[0]+40,1990,780),70],
 [42.55,fr(250,1640,1450,1650),30],
 [43.15,fr(80,1760,1950),60]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 let x=a[1].x;if(a[3]&&a[3].ant){const A=antPath(t);if(A.length){x+=(A[0][0]-PLATE[0])*a[3].w}}
 let c={x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 if(i===0){const W0=CAMS[1][1];const k=easeIO(ramp(t,1.1,2.2));c={x:lerp(a[1].x,W0.x,k),y:lerp(a[1].y,W0.y,k),z:lerp(a[1].z+40*ramp(t,0,1.1),W0.z,k),h:lerp(a[1].h,W0.h,k)}}
 if(inR(t,CHOP,CHOP+.4)){const k=Math.exp(-(t-CHOP)*9);c.z+=30*k;c.x+=Math.sin((t-CHOP)*60)*5*k}
 return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(w.walk===2?16:10)))*(w.walk===2?20:14);
  const p=P3(w.X,yb,w.Z),g=P3(w.X,0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='MANGAL')return wp(MANGAL.X,220,MANGAL.Z);if(k==='MEL')return wp(MELON[0],50,MELON[1]);if(k==='FAN')return wp(fanX(TNOW_L),300,FAN.Z);if(k==='BLK')return wp(0,0,1640);
 if(k==='ANT'){const A=antPath(TNOW_L);return A.length?wp(A[0][0],10,A[0][1]):wp(PLATE[0],10,PLATE[1])}if(k==='MELR'){const m=melon(TNOW_L,0);return wp(m.X,40,m.Z)}
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function talkLook(k,t){const l=curLine(t);if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}return null}
const PS_=.9,TS_=.74;
function post(k,t,c){let sx=1,sy=1;const w=track(k,t);if(w.walk){const v=(track(k,t+.05).X-track(k,t-.05).X)/.1;c.rot+=clamp(v/120,-6,6);const ph=Math.abs(Math.sin(t*(w.walk===2?16:10)));sy*=1-.06*(1-ph);sx*=1+.04*(1-ph)}
 const wk=windK(t);if(wk>0){c.rot+=wk*(9+Math.sin(t*13)*3);sx*=1-.05*wk;sy*=1+.03*wk}   /* rüzgâra karşı eğilme */
 c.sx*=sx;c.sy*=sy}
/* ---------- POFİ ---------- */
function PS(t,o){TNOW_L=t;const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1,yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',sweat=false,look=talkLook('P',t)||'T';let H={m:'rest'};
 if(t<4.6){H={m:t<2.2?'rest':'wave'};look=t<2.2?'MANGAL':'CAM'}
 if(inR(t,CHOP,CHOP+1.2)){wide=true;closed='flat';look='MEL'}
 if(inR(t,ANT_A[0],12.1)){look='ANT';wide=true;closed='flat';H={m:'cup'}}
 if(inR(t,12.1,22.6))look=t<15.25?'B':(t<18.7?'ANT':'B');
 if(inR(t,FAN_ON,WIND[1])){wide=true;closed='flat';H={m:'head'};look='FAN';sweat=true}
 if(inR(t,WIND[1],P_GO[0])){look='FAN';wide=true;closed='flat'}
 if(inR(t,P_GO[0],REVEAL)){look=t<35.6?'MANGAL':'B';H={m:t<35.3?'head':'hips'};wide=t<35.3;closed='flat'}
 if(inR(t,REVEAL,END)){look=t<43.1?'C':'CAM';H={m:t<43.1?'cup':'shrug'};closed='flat';lid=t>43.1?.4:0}
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;post('P',t,c);
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return PERF.apply('P',t,c)}
/* ---------- PITIR: karate kesişi ---------- */
function TS(t,o){TNOW_L=t;const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',look=talkLook('T',t)||'P';let H={m:'rest'};
 if(inR(t,4.8,CHOP-.5)){look='MEL';H={m:'hips'};brow=-6;lid=.2}
 if(inR(t,CHOP-.5,CHOP-.05)){H={m:'up'};brow=-12;lid=.3;c.rot-=6;c.sy*=1.06}   /* hazırlık */
 if(inR(t,CHOP-.05,CHOP+.5)){H={m:'pointDown'};brow=-12;c.rot+=10;const q=Math.exp(-(t-CHOP)*10);c.sy*=1-.14*q;c.sx*=1+.1*q}   /* vuruş + takip */
 if(inR(t,CHOP+.5,8.9)){H={m:'up'};closed='smile';look='CAM'}
 if(inR(t,8.9,12.1)){look='ANT';wide=true;closed='flat';H={m:'point',tg:'ANT',len:200}}
 if(inR(t,12.1,22.6))look=t<15.25?'B':(t<18.7?'ANT':'B');
 if(inR(t,FAN_ON,WIND[1])){wide=true;closed='flat';H={m:'cup'};look='FAN'}
 if(inR(t,29.1,32.6)){look='BLK';H={m:'point',tg:'MELR',len:200}}
 if(inR(t,32.6,REVEAL))look=t<35.6?'P':'B';
 if(inR(t,REVEAL,END)){look='C';wide=t<43.1;closed='flat';H={m:'cup'}}
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;post('T',t,c);
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return PERF.apply('T',t,c)}
/* ---------- BIDIK: şeker torbası, vantilatör ---------- */
function BS(t,o){const f=o.B;const s=f.s*BASE.B;TNOW_L=t;let look=talkLook('B',t)||'P';
 if(inR(t,SUGAR[0],18.7))look='ANT';if(inR(t,FAN_IN[0],22.6))look=t<20.3?'FAN':(talkLook('B',t)||'P');if(inR(t,FAN_ON,FAN_TIP+.6))look='FAN';if(t>=37.5)look='C';
 const tg=faceOf(o,look);const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}const sh=inR(t,BTN,FAN_TIP+1)||inR(t,16.9,18.2);
 let hands=[[-170,-120,-150],[170,-120,150]],extra='';
 if(inR(t,SUGAR[0]-.4,SUGAR[1]+.1)){hands=[[-170,-120,-150],[230,-230,150]];extra=`<g transform="translate(260 -260) rotate(${inR(t,SUGAR[0],SUGAR[1])?120:30})"><rect x="-40" y="-55" width="80" height="100" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/><text y="10" font-size="26" text-anchor="middle" fill="#E8413C" stroke="none">ŞEKER</text></g>`}
 if(inR(t,FAN_IN[0],FAN_IN[1]+.2))hands=[[-230,-200,-150],[-260,-140,150]];
 if(inR(t,20.3,22.85)){const w=Math.sin(t*10)*20;hands=[[-220,-380+w,-150],[-260,-220,150]]}
 if(inR(t,FAN_ON-.3,FAN_ON+.2)||inR(t,BTN-.35,BTN+1.6)){const pr=Math.sin(t*28)*10;hands=[[-150,-130,-150],[-250,-260+pr,150]]}
 if(inR(t,BTN+1.6,FAN_TIP))hands=[[-200,-300,-150],[200,-300,150]];
 if(inR(t,37.0,39.4))hands=[[-170,-120,-150],[-280,-300,150]];
 const pf=PERF.apply('B',t,{rot:0,sx:1,sy:1,wide:sh,brow:sh?-10:0,lid:0,sweat:sh});
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:pf.wide,brow:pf.brow,worry:sh,amp:amp('B',t),mouth:sh?'wavy':'smile',prop:t*(3+windK(t)*25),hands,sweat:pf.sweat,front:true,held:''});
 const wk=windK(t);const rot=(f.walk?Math.sin(t*10)*3:0)+wk*7+pf.rot;
 return {x:f.x,y:f.y,s,svg:`<g transform="rotate(${rot.toFixed(2)}) scale(${pf.sx.toFixed(3)} ${pf.sy.toFixed(3)})">${svg}${extra}</g>`}}
function DS(t,o){const f=o.D;const S_=.56*f.s;TNOW_L=t;const run=f.walk===2;const tg=faceOf(o,t>=MEL_ROLL[0]&&t<34?'MELR':(inR(t,ANT_A[0],18.7)?'ANT':(t>=REVEAL?'C':'T')));let dx=tg[0]-f.x;if(f.walk)dx=(track('D',t+.05).X-track('D',t-.05).X)*20;
 const wk=windK(t);return {S:S_,px:f.x,py:f.y-130*S_,rot:(run?Math.sin(t*16)*5:0)+wk*8,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(run?16:6))*24-wk*30,earL:-wk*30,earR:wk*10,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:run?'open':(t>=REVEAL?'sad':'pant')}}
function CS(t,o){const f=o.C;const tg=faceOf(o,t>=REVEAL?'CAM':'T');const awake=t>=KLAND+.15;const eat=t>=KLAND+.8;
 return {x:f.x,y:f.y,sc:.8*f.s,pose:awake?'sit':'loaf',yaw:0,tilt:0,eyes:!awake?'closed':(eat&&Math.sin(t*5)>.5?'happy':'open'),look:[clamp((tg[0]-f.x)/30,-10,10),2],mouth:eat&&Math.sin(t*10)>0?'open':'w',tail:Math.sin(t*3)*14,crown:false,lid:t>=REVEAL?.45:.2,sy:1}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;TNOW_L=t;const ex=inR(t,CHOP,CHOP+1)||inR(t,FAN_ON,FAN_ON+1);const tg=faceOf(o,t<REVEAL?'MANGAL':'C');
 const tongs=`<g transform="translate(70 -150) rotate(-30)"><path d="M0 0 L60 -70 M10 6 L72 -60" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
 const st={eyes:'open',look:[clamp((tg[0]-f.x)/40,-9,9),2],mouth:ex?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,tail:Math.sin(t*6)*12,rot:windK(t)*8};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,tongs+'</g>')}}
/* ---------- DIŞ MEKÂN SETİ ---------- */
function poly3(pts,fill,extra=''){return poly(pts,fill,extra)}
function setBack(t){let h='';const wk=windK(t);
 h+=`<defs><linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC8FF"/><stop offset=".7" stop-color="#BFE7FF"/><stop offset="1" stop-color="#E8F7FF"/></linearGradient></defs><rect x="-200" y="-200" width="1480" height="2400" fill="url(#pkSky)"/>`;
 /* güneş + bulutlar (çok uzak) */
 {const p=P3(-1800,3200,9000);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${260*p[2]*4}" fill="#FFF3B0" opacity=".5"/><circle cx="${p[0]}" cy="${p[1]}" r="${150*p[2]*4}" fill="#FFE14D" stroke="${INK}" stroke-width="6"/>`}
 for(let i=0;i<5;i++){const X=-3000+((RND2(i)*6000+t*(30+wk*400))%6000);const p=P3(X,2300+RND2(i+3)*900,8000);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]*5})"><path d="M-80 0 q-10 -40 30 -45 q20 -40 60 -10 q40 -10 50 30 q30 5 20 25Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/></g>`}
 h+=`<g filter="url(#dofF)">`;
 /* tepeler (paralaks) */
 const hill=(z,col,amp,ph)=>{const pts=[];for(let i=0;i<=24;i++){const X=-9000+i*750;pts.push([X,amp*(.6+.4*Math.sin(i*.9+ph)),z])}pts.push([9000,0,z],[-9000,0,z]);return poly(pts,col,`stroke="${INK}" stroke-width="4"`)};
 h+=hill(7000,'#9FDC8E',900,1)+hill(5200,'#7FCB6E',600,2.4);
 /* uzak ağaçlar */
 for(let i=0;i<9;i++){const X=-2600+i*650+RND2(i)*200,Z=3300+RND2(i+5)*500;const sw=Math.sin(t*1.5+i)*2+wk*8;h+=bill(X,0,Z,`<g transform="rotate(${sw} 0 0)"><rect x="-22" y="-180" width="44" height="180" fill="#8A5A3A" stroke="${INK}" stroke-width="6"/><circle cy="-260" r="130" fill="#4FB85A" stroke="${INK}" stroke-width="7"/><circle cx="-70" cy="-200" r="80" fill="#4FB85A" stroke="${INK}" stroke-width="7"/><circle cx="70" cy="-205" r="85" fill="#58C062" stroke="${INK}" stroke-width="7"/></g>`)}
 h+='</g>';
 /* çimen zemini + biçme şeritleri */
 h+=poly([[-6000,0,-600],[6000,0,-600],[6000,0,8000],[-6000,0,8000]],'#7CCB5E');
 for(let z=0;z<4000;z+=260)h+=poly([[-6000,1,z],[6000,1,z],[6000,1,z+130],[-6000,1,z+130]],'#86D468');
 /* yürüyüş yolu */
 h+=poly([[-6000,2,2300],[6000,2,2300],[6000,2,2420],[-6000,2,2420]],'#E8C98A',`stroke="${INK}" stroke-width="3"`);
 /* piknik örtüsü (kareli) — rüzgârda havalanır */
 if(t<BLK_FLY[1]+.2){const u=Math.sqrt(ramp(t,BLK_FLY[0],BLK_FLY[1]));const fl=(x,z)=>{const lift=u*u*1400*(1+(BLK.x1-x)/1600)+(t>=WIND[0]&&u===0?Math.sin(t*14+x*.01)*18*wk*(x-BLK.x0)/860:0);return [x-u*u*1600,2+lift+(u>0?Math.sin(t*12+x*.02)*60*u:0),z-u*200]};
  const N=6;for(let i=0;i<N;i++)for(let j=0;j<4;j++){const x0=lerp(BLK.x0,BLK.x1,i/N),x1=lerp(BLK.x0,BLK.x1,(i+1)/N),z0=lerp(BLK.z0,BLK.z1,j/4),z1=lerp(BLK.z0,BLK.z1,(j+1)/4);h+=poly([fl(x0,z0),fl(x1,z0),fl(x1,z1),fl(x0,z1)],(i+j)%2?'#FFFFFF':'#E8413C')}
  h+=poly([fl(BLK.x0,BLK.z0),fl(BLK.x1,BLK.z0),fl(BLK.x1,BLK.z1),fl(BLK.x0,BLK.z1)],'none',`stroke="${INK}" stroke-width="5"`)}
 /* şeker izi */
 if(t>=SUGAR[0]){for(let i=0;i<26;i++){const u=i/26;const ts=lerp(SUGAR[0],SUGAR[1],u);if(t<ts)continue;if(t>ANT_C[0]+u*.8)continue;const X=lerp(80,640,u)+(RND2(i)-.5)*20,Z=lerp(1600,1540,u)+(RND2(i+4)-.5)*20;h+=bill(X,3,Z,`<rect x="-7" y="-7" width="14" height="10" rx="2" fill="#FFF" stroke="${INK}" stroke-width="2"/>`)}}
 return h}
function shadowOf(q,half,w){const sp=P3(q.X,1,q.Z);const hgt=Math.max(0,q.Y-half);return `<ellipse cx="${sp[0]}" cy="${sp[1]}" rx="${w*sp[2]*clamp(1-hgt/700,.3,1)}" ry="${12*sp[2]}" fill="#000" opacity="${.22*clamp(1-hgt/600,.12,1)}"/>`}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);const wk=windK(t);
 /* büyük gölge ağacı */
 {const sw=Math.sin(t*1.3)*1.5+wk*(9+Math.sin(t*11)*3);const p=P3(TREEB.X,0,TREEB.Z);r.push([z(TREEB.Z),`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${420*p[2]}" ry="${60*p[2]}" fill="#000" opacity=".16"/>`+bill(TREEB.X,0,TREEB.Z,`<rect x="-45" y="-520" width="90" height="520" fill="#8A5A3A" stroke="${INK}" stroke-width="8"/><g transform="rotate(${-sw} 0 -500)"><circle cx="0" cy="-760" r="260" fill="#4FB85A" stroke="${INK}" stroke-width="9"/><circle cx="-210" cy="-600" r="170" fill="#45AD50" stroke="${INK}" stroke-width="9"/><circle cx="220" cy="-620" r="180" fill="#58C062" stroke="${INK}" stroke-width="9"/>${[[-120,-720],[90,-820],[180,-560],[-200,-560]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#E8413C" stroke="${INK}" stroke-width="5"/>`).join('')}</g>`)])}
 /* uçuşan yapraklar */
 if(wk>0)for(let i=0;i<14;i++){const ph=((t*(.8+RND2(i)*.6)+RND2(i+2))%1);const X=TREEB.X+200-ph*2600,Y=500+RND2(i+3)*500+Math.sin(t*5+i)*80,Zz=1500+RND2(i+6)*600;r.push([z(Zz),bill(X,Y,Zz,`<path d="M0 -14 Q16 0 0 14 Q-16 0 0 -14Z" fill="#58C062" stroke="${INK}" stroke-width="4" transform="rotate(${t*400+i*40})" opacity="${wk}"/>`)])}
 /* mangal + köfteler + duman */
 {const coal=.6+.4*Math.sin(t*7);r.push([z(MANGAL.Z),bill(MANGAL.X,0,MANGAL.Z,`<g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="M-110 -190 L-80 0 M110 -190 L80 0" stroke-width="12"/><path d="M-140 -260 H140 L110 -180 H-110Z" fill="#3A3F4A"/><rect x="-130" y="-270" width="260" height="16" rx="6" fill="#FF8A3D" opacity="${coal}" stroke-width="4"/>${[-80,-40,0,40,80].map(x=>`<path d="M${x} -272 V-262" stroke="#9AA6BE" stroke-width="5"/>`).join('')}${[-75,-25,25,75].map((x,i)=>t>=KOFTE_GONE+i*.22?'':`<ellipse cx="${x}" cy="-284" rx="24" ry="13" fill="#8A4A24" stroke-width="5"/>`).join('')}</g>`)]);
  for(let i=0;i<7;i++){const ph=((t*.5+i/7)%1);const X=MANGAL.X+(Math.sin(i*2.3+t)*30)-ph*wk*1100,Y=300+ph*(600-wk*350),Zz=MANGAL.Z;r.push([z(Zz)+.0001,bill(X,Y,Zz,`<circle r="${30+ph*60}" fill="#FFFFFF" opacity="${.55*(1-ph)*(t<KOFTE_GONE+3?1:.4)}"/>`)])}}
 /* karpuz (bütün / yarılar) */
 if(t<CHOP){r.push([z(MELON[1]),bill(MELON[0],0,MELON[1],`<g stroke="${INK}" stroke-width="7"><ellipse cy="-55" rx="80" ry="58" fill="#3DA34B"/>${[-50,-20,10,40].map(x=>`<path d="M${x} -108 Q${x+10} -55 ${x} -2" fill="none" stroke="#1F7A2E" stroke-width="8"/>`).join('')}</g>`)])}
 else for(let i=0;i<2;i++){const m=melon(t,i);const sd=i?1:-1;r.push([z(m.Z),shadowOf({X:m.X,Y:m.Y,Z:m.Z},46,70)+bill(m.X,m.Y,m.Z,`<g transform="rotate(${m.ang})"><path d="M0 -58 A58 58 0 0 ${i?1:0} 0 58Z" fill="#3DA34B" stroke="${INK}" stroke-width="7" transform="scale(${sd*-1} 1)"/><path d="M0 -50 A50 50 0 0 ${i?1:0} 0 50Z" fill="#FF5A6E" transform="scale(${sd*-1} 1)"/>${[-20,0,20].map(y=>`<ellipse cx="${-sd*18}" cy="${y}" rx="4" ry="7" fill="#1B1B26"/>`).join('')}<path d="M0 -58 V58" stroke="${INK}" stroke-width="6"/></g>`)])}
 /* sandviç tabağı üstündekiler (karıncalar alana dek) */
 if(t<ANT_A[0]+.4&&!GE.pose(GE.items.plate,t).held){const q=GE.pose(GE.items.plate,t);if(q.Y<20)r.push([z(PLATE[1])+.0002,bill(PLATE[0],20,PLATE[1],[-34,0,34].map((x,i)=>t<ANT_A[0]+i*.13?`<g transform="translate(${x} 0)"><path d="M-26 0 L26 0 L0 -40Z" fill="#FFE1A0" stroke="${INK}" stroke-width="5"/><path d="M-18 -8 H18" stroke="#9BE15D" stroke-width="6"/></g>`:'').join(''))])}
 /* vantilatör */
 if(t>=FAN_IN[0]){const on=t>=FAN_ON&&t<FAN_TIP+.3;const sp=on?t*(40+30*ramp(t,BTN,BTN+.6)):t*0;const tip=fanTip(t);const X=fanX(t);r.push([z(FAN.Z),bill(X,0,FAN.Z,`<g transform="rotate(${-tip} -60 0)" stroke="${INK}" stroke-width="8"><ellipse rx="90" ry="20" fill="#3A3F4A"/><rect x="-14" y="-360" width="28" height="360" fill="#9AA6BE"/><g transform="translate(0 -460)"><circle r="130" fill="#DFF6FF" fill-opacity=".6"/>${[0,1,2].map(i=>`<ellipse rx="${on?120:110}" ry="${on?30:34}" fill="#5BC0FF" opacity="${on?.55:1}" transform="rotate(${sp*57+i*120}) translate(55 0)"/>`).join('')}<circle r="26" fill="#E8413C"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0 0 L${Math.cos(i*.785)*130} ${Math.sin(i*.785)*130}" stroke-width="3" opacity=".5"/>`).join('')}<circle r="130" fill="none"/></g><rect x="40" y="-60" width="60" height="40" rx="8" fill="#FFD23F" stroke-width="5"/><circle cx="70" cy="-40" r="10" fill="${t>=BTN?'#E8413C':'#3DFF8A'}" stroke-width="3"/></g>`)])}
 /* karıncalar */
 for(const [X,Z,c,i] of antPath(t))r.push([z(Z)+.0003,bill(X,4,Z,antSVG(c,t,i))]);
 /* rüzgârla uçan GE nesneleri */
 for(const id in GE.items){const ob=GE.items[id];const q=GE.pose(ob,t);if(q.held)continue;if(ob.type==='kofte'&&t<ob.tRel)continue;r.push([z(q.Z)+.0004,shadowOf(q,ob.def.half,Math.min(90,ob.def.len*.45))+GE.svg(ob,t)])}
 return r}
/* katman: kedinin ağzındaki köfte, Dino'ya dolanan örtü */
function heldLayer(t,o){let h='';
 if(t>=KLAND+.8&&o.C.vis){const f=o.C;h+=`<ellipse cx="${f.x+4*f.s}" cy="${f.y-112*f.s}" rx="${30*f.s}" ry="${16*f.s}" fill="#8A4A24" stroke="${INK}" stroke-width="${5*f.s}"/>`}
 return h}
/* ---------- ışık / rüzgâr çizgileri ---------- */
function lightsSVG(t){let h='';const wk=windK(t);
 h+=`<rect width="1080" height="1920" fill="#FFF6D0" opacity=".06"/>`;
 if(wk>0){for(let i=0;i<16;i++){const ph=((t*1.6+RND2(i))%1);const y=300+RND2(i+3)*1400;const x=1180-ph*1500;h+=`<path d="M${x} ${y} q-60 ${-10+RND2(i)*20} -${160+RND2(i+1)*120} 0" fill="none" stroke="#FFFFFF" stroke-width="${4+RND2(i+2)*4}" stroke-linecap="round" opacity="${.6*wk}"/>`}}
 return h}
function overlay(t,o){let h='';
 h+=word(540,560,'HIYAAA!',(t-CHOP+.35)/0.9,'#FFD23F',-6,120);
 h+=word(540,780,'ÇAT!',(t-CHOP)/0.7,'#FFFFFF',5,140);
 h+=word(540,520,'VUUUUU!',(t-FAN_ON)/1.4,'#5FE3CF',-5,130);
 h+=word(540,540,'KÜT!',(t-FAN_TIP-.35)/0.7,'#FFFFFF',6,130);
 h+=word(540,560,'HOP!',(t-(KOFTE_GONE-.6))/0.5,'#FFFFFF',-4,0);
 for(const m of GE.impacts){if(m.e<60)continue;const p=P3(m.X,m.Y+40,m.Z);if(p[0]<0||p[0]>1080||p[1]<0||p[1]>1920)continue;const ob=GE.items[m.id];h+=word(clamp(p[0],200,880),clamp(p[1]-90,400,1500),ob.type==='cup'||ob.type==='plate'?'TIN!':'PAT!',(t-m.t)/0.5,'#FFFFFF',(m.t*97%10)-5,Math.min(100,60+m.e/7))}
 if(t>=ENDC){const k=back(ramp(t,ENDC,ENDC+.4));h+=`<g transform="translate(540 1680) scale(${k})"><rect x="-470" y="-62" width="940" height="120" rx="60" fill="#3DA34B" stroke="${INK}" stroke-width="8"/><text y="19" font-size="44" text-anchor="middle" fill="#FFF">PİKNİĞİ KİM MAHVETTİ? YAZ!</text></g>`}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{$('dofB').setAttribute('stdDeviation',1.2)}
 $('world').setAttribute('transform','');
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;TNOW_L=t;drawDog(d);drawCat(t,c);
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 const drape=t>=BLK_FLY[1]-.05?`<g transform="translate(${n.x} ${n.y}) scale(${n.s})"><path d="M-130 -40 Q-150 -260 0 -280 Q150 -260 130 -40 Q60 -10 0 -30 Q-60 -10 -130 -40Z" fill="#E8413C" stroke="${INK}" stroke-width="8"/>${[[-70,-200],[30,-230],[-20,-120],[80,-140],[-100,-90]].map(([x,y])=>`<rect x="${x}" y="${y}" width="40" height="40" fill="#FFF" opacity=".95"/>`).join('')}<ellipse cx="-30" cy="-170" rx="14" ry="18" fill="#FFF" stroke="${INK}" stroke-width="5"/><ellipse cx="25" cy="-170" rx="14" ry="18" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="-28" cy="-166" r="6" fill="${INK}"/><circle cx="27" cy="-166" r="6" fill="${INK}"/></g>`:'';
 $('slotN').innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`+drape;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML=heldLayer(t,o);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.45,END));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
