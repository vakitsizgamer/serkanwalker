/* ===================== YILBAŞI AĞACI SAVAŞI ===================== */
let TNOW=0,POSC=null,TNOW_L=0;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
const TREE={X:-30,Z:1950,H:870,PV:340},SOFA={X:-650,Z:2110},LAMP={X:1080,Z:1500},RUG={X:-60,Z:1600},SEAT=190;
const PPOS0=[420,1580],PPOS1=[360,1560];
/* ---------- zamanlar ---------- */
const SN=[4.55,5.0],HOPS=[[8.55,8.95,120],[9.05,9.5,170],[9.65,10.3,300]],CH_RUN=[10.55,11.05],CH_PUSH=[11.05,11.9],CH_UP=[12.0,12.45],RAISE=[12.6,13.0],WOBB=[13.9,16.55],TIP=16.55,PFALL=[16.55,17.25];
const BENT=[23.9,24.9],DR_UP=25.2,HOOK=27.5,WILD=[30.0,33.6],DASH=[33.6,35.95],DROP=35.95,ONTOP=36.2,CRASH=36.3;
const CAT_WALK=[39.6,40.1],CAT_CLIMB=[40.1,41.1],SWAY=[43.5,46.1],FALLT=[46.1,47.0],CAT_LEAP=[46.55,47.15],ENDC=49.9;
/* ---------- ağaç dönüşü (tabandan, +X yönüne devrilir) ---------- */
function treeAng(t){let a=0;if(inR(t,SWAY[0],FALLT[0]))a=Math.sin((t-SWAY[0])*7)*ramp(t,SWAY[0],FALLT[0])*4;
 if(t>=FALLT[0]){const u=ramp(t,FALLT[0],FALLT[1]);a=lerp(Math.sin((FALLT[0]-SWAY[0])*7)*4,90,u*u);if(t>=FALLT[1]){const v=t-FALLT[1];a=90+Math.exp(-v*7)*Math.sin(v*22)*-5}}return a*Math.PI/180}
function treeW(lx,ly,t,dz=0){const a=treeAng(t);const x=lx-TREE.PV;return [TREE.X+TREE.PV+x*Math.cos(a)+ly*Math.sin(a),-x*Math.sin(a)+ly*Math.cos(a),TREE.Z+dz]}
/* ---------- sandalye ---------- */
const CH0=[-650,1700];
function chairX(t){return t<CH_PUSH[0]?CH0[0]:lerp(CH0[0],-300,easeIO(ramp(t,CH_PUSH[0],CH_PUSH[1])))}
function chairRot(t){if(inR(t,WOBB[0],TIP))return Math.sin((t-WOBB[0])*9)*ramp(t,WOBB[0],TIP)*9;if(t>=TIP){const u=ramp(t,TIP,TIP+.45);return lerp(0,-90,u*u)+(t>TIP+.45?Math.exp(-(t-TIP-.45)*8)*Math.sin((t-TIP-.45)*25)*6:0)}return 0}
/* ---------- Pıtır ---------- */
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){const K=[[0,...PPOS0,0],[17.4,...PPOS0,0],[18.2,...PPOS1,0]];[X,Z]=seg(t,K);walk=inR(t,17.4,18.2)?1:0;
  if(inR(t,32.2,32.6))Y=-0;}
 if(k==='T'){const K=[[0,110,1520,0],[6.9,110,1520,0],[7.5,-260,1720,0],[CH_RUN[0],-260,1720,0],[CH_RUN[1],CH0[0]-170,1700,0],[CH_PUSH[0],CH0[0]-170,1700,0],[CH_PUSH[1],-470,1700,0],[CH_UP[0],-470,1700,0],[CH_UP[1],-300,1690,0]];[X,Z]=seg(t,K);
  for(const [a,b,h] of HOPS)if(inR(t,a,b))Y=hop(t,a,b,h);
  if(inR(t,CH_UP[0],CH_UP[1]))Y=lerp(0,230,ramp(t,CH_UP[0],CH_UP[1]))+Math.sin(ramp(t,CH_UP[0],CH_UP[1])*Math.PI)*120;
  if(inR(t,CH_UP[1],TIP)){const r=chairRot(t)*Math.PI/180;X=-300+Math.sin(r)*230;Y=230*Math.cos(r)}
  if(t>=TIP){const u=ramp(t,PFALL[0],PFALL[1]);X=lerp(-300,20,u);Z=lerp(1690,1830,u);Y=lerp(230,0,u*u)+Math.sin(u*Math.PI)*160}
  walk=inR(t,6.9,7.5)||inR(t,CH_RUN[0],CH_PUSH[1])?2:0}
 if(k==='B'){X=t<BENT[0]?-1500:lerp(-1500,-520,easeOut(ramp(t,BENT[0],BENT[1])));Z=1640;walk=inR(t,BENT[0],BENT[1])?1:0}
 if(k==='N'){X=-480;Z=2040;Y=SEAT;if(inR(t,CRASH,CRASH+.7)||inR(t,FALLT[1],FALLT[1]+.8))Y+=Math.abs(Math.sin(t*14))*35}
 if(k==='C'){const c=catPos(t);[X,Y,Z]=c;walk=inR(t,CAT_WALK[0],CAT_WALK[1])?1:0}
 if(k==='D'){X=700;Z=1430;if(t>=47.2){const u=easeIO(ramp(t,47.2,49.8));X=lerp(700,-520,u);Z=lerp(1430,1330,u);walk=u<1?2:0}}
 return {X,Y,Z,walk}}
function catPos(t){const s=[-900,SEAT,2040];if(t<CAT_WALK[0])return s;
 const base=[60,0,1860];if(t<CAT_WALK[1]){const u=ramp(t,CAT_WALK[0],CAT_WALK[1]);return [lerp(s[0],base[0],u),lerp(SEAT,0,u)+Math.sin(u*Math.PI)*120,lerp(s[2],base[2],u)]}
 const top=[70,720];if(t<CAT_CLIMB[1]){const u=ramp(t,CAT_CLIMB[0],CAT_CLIMB[1]);const lx=lerp(base[0]-TREE.X,top[0],u)+Math.sin(u*Math.PI*3)*120*(1-u),ly=lerp(0,top[1],u);const w=treeW(lx,ly,t,-80);return w}
 if(t<CAT_LEAP[0])return treeW(top[0],top[1],t,-80);
 const from=treeW(top[0],top[1],CAT_LEAP[0],-80);const P=track('P',t);const to=[P.X+10,455,P.Z-5];
 if(t<CAT_LEAP[1]){const u=ramp(t,CAT_LEAP[0],CAT_LEAP[1]);return [lerp(from[0],to[0],u),lerp(from[1],to[1],u)+Math.sin(u*Math.PI)*220,lerp(from[2],to[2],u)]}
 const bob=track('P',t);return [bob.X+10,455+(bob.walk?Math.abs(Math.sin(t*10))*14:0),bob.Z-5]}
/* ---------- yıldız (el değiştirir, düşer, dronla taşınır, ağaca oturur) ---------- */
function pofiHold(t){const P=track('P',t);return [P.X-175,250,P.Z-60]}
const STAR=GE.add({id:'star',type:'star',owner:'T',at:[...pofiHold(0)],ang:0,ev:[[SN[0],'REACH',{hand:'R',dur:SN[1]-SN[0]}],[SN[1],'GRASP'],[TIP+.05,'RELEASE',{imp:[-420,520,-120],av:-7}]]});
STAR.hook=t=>{const ph=pofiHold(t);if(t<SN[1])return [...ph,Math.sin(t*2)*6,true];const T=track('T',t);let lift=400+(inR(t,RAISE[0],TIP)?70*easeOut(ramp(t,RAISE[0],RAISE[1])):0);
 let ov=[T.X,T.Y+lift,T.Z-30];const u=easeOut(ramp(t,SN[1],SN[1]+.35));return [lerp(ph[0],ov[0],u),lerp(ph[1],ov[1],u),lerp(ph[2],ov[2],u),0,true]};
GE.impacts=GE.impacts.filter(m=>m.id!=='star');GE.simulate(STAR);const SF=STAR.final;
/* dron yolu */
function droneP(t){const K=[[0,-500,30,1560],[DR_UP,-500,30,1560],[26.2,-500,420,1560],[26.9,SF[1],300,SF[3]],[HOOK-.1,SF[1],SF[2]+120,SF[3]],[HOOK+.1,SF[1],SF[2]+120,SF[3]],[28.4,-250,650,1700],[WILD[0],0,720,1750]];
 if(t<WILD[0]){const r=seg(t,K.map(k=>[k[0],k[1],k[2],k[3]]));const y=(()=>{for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){return lerp(K[i][2],K[i+1][2],easeIO((t-K[i][0])/(K[i+1][0]-K[i][0])))}return K[K.length-1][2]})();
  let x=0,z=0;for(let i=0;i<K.length-1;i++)if(t>=K[i][0]&&t<K[i+1][0]){const u=easeIO((t-K[i][0])/(K[i+1][0]-K[i][0]));x=lerp(K[i][1],K[i+1][1],u);z=lerp(K[i][3],K[i+1][3],u);break}if(t>=K[K.length-1][0]){x=K[K.length-1][1];z=K[K.length-1][3]}
  return [x,y,z]}
 const w=tt=>{const v=tt-WILD[0];return [0+520*Math.sin(v*2.6),720+150*Math.sin(v*4.1),1750+140*Math.sin(v*1.7)]};
 if(t<WILD[1])return w(t);
 const A=w(WILD[1]),B1=[620,950,1880],C=[TREE.X,TREE.H+150,TREE.Z],E=[-420,1080,2160];
 if(t<35.0){const u=easeIO(ramp(t,WILD[1],35.0));return [lerp(A[0],B1[0],u),lerp(A[1],B1[1],u),lerp(A[2],B1[2],u)]}
 if(t<DROP){const u=easeIO(ramp(t,35.0,DROP));return [lerp(B1[0],C[0],u),lerp(B1[1],C[1],u),lerp(B1[2],C[2],u)]}
 const u=ramp(t,DROP,CRASH);return [lerp(C[0],E[0],u),lerp(C[1],E[1],u)+Math.sin(u*Math.PI)*60,lerp(C[2],E[2],u)]}
const DRN=GE.add({id:'drone',type:'drone',owner:'B',at:[-500,30,1560],ang:0,ev:[[CRASH,'RELEASE',{imp:[-150,-100,60],av:6}]]});
DRN.hook=t=>{const p=droneP(t);const v=droneP(t+.05);const tilt=clamp((v[0]-p[0])*1.2,-25,25)+(inR(t,WILD[0],WILD[1])?Math.sin(t*9)*12:0);return [p[0],p[1],p[2],tilt,false,0]};
GE.impacts=GE.impacts.filter(m=>m.id!=='drone');GE.simulate(DRN);
DRN.look=t=>({spin:t*(t<DR_UP||t>=CRASH+.4?0:60),led:t>=DR_UP&&t<CRASH});
STAR.after=t=>{if(t<DROP){const d=droneP(t);return [d[0],d[1]-115,d[2]-5,Math.sin(t*6)*8]}
 const top=treeW(0,TREE.H+40,t,-6);if(t<ONTOP){const d=droneP(DROP);const u=ramp(t,DROP,ONTOP)**2;return [lerp(d[0],top[0],u),lerp(d[1]-115,top[1],u),lerp(d[2]-5,top[2],u),0]}
 return [top[0],top[1],top[2],treeAng(t)*180/Math.PI]};STAR.tAfter=HOOK;
/* ---------- süsler: ağaç devrilince kopar, fizikle sekip yuvarlanır ---------- */
const ORN=[[-210,140,'#E8413C'],[180,190,'#5BC0FF'],[-60,300,'#FFD23F'],[120,420,'#FF8FC0'],[-130,520,'#8E7CF0'],[60,650,'#E8413C'],[200,160,'#FFD23F']];
const ORNREL=FALLT[0]+.5;
const ORNS=ORN.map(([lx,ly,col],i)=>{const o=GE.add({id:'o'+i,type:'orn',owner:'X',at:treeW(lx,ly,0,-150),ang:0,ev:[[ORNREL+i*.03,'RELEASE',{imp:i===2?[-1100,150,-260]:[(RND2(i)-.3)*500,250+RND2(i+4)*300,-200-RND2(i+2)*250],av:4}]]});
 o.hook=t=>[...treeW(lx,ly,t,-150),0,false,0];o.look=()=>({col});GE.impacts=GE.impacts.filter(m=>m.id!==o.id);GE.simulate(o);return o});
/* ---------- kamera ---------- */
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
function frV(x,zf,ylo,yhi,minD=900){const d=Math.max(minD,(yhi-ylo)*1.3*1000/1700);return {x,y:(ylo+yhi)/2,z:zf-d,h:1000}}
const CAMS=[
 [0,{x:TREE.X,y:TREE.H-40,z:TREE.Z-780,h:900},0],
 [2.0,fr(-60,1760,1800),60],
 [3.9,fr(290,1560,1000),50],
 [6.9,frV(-120,1800,0,1000,1150),40],
 [10.55,fr(-480,1680,1200),40,{k:'T',w:.5}],
 [11.95,frV(-200,1760,0,1000,1150),40],
 [13.85,fr(30,1680,1300),40],
 [16.45,frV(-120,1790,0,950,1200),30],
 [17.55,fr(-60,1800,850),40],
 [21.2,fr(160,1700,1150),40],
 [23.85,fr(-430,1680,1150),40],
 [26.3,frV(-350,1700,0,850,1200),30,{prop:'drone',w:.35}],
 [29.9,frV(-80,1720,0,1050,1450),30,{prop:'drone',w:.3}],
 [33.9,frV(150,1850,0,1100,1300),30,{prop:'drone',w:.25}],
 [36.0,{x:TREE.X,y:TREE.H,z:TREE.Z-850,h:960},40],
 [37.55,fr(340,1560,900),40],
 [39.55,frV(0,1880,0,1000,1200),30],
 [41.15,frV(-80,1760,0,1000,1250),30],
 [43.45,frV(120,1820,0,1050,1500),40],
 [46.0,fr(250,1760,2000),20],
 [47.6,frV(250,1620,0,700,1250),50]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 let x=a[1].x;if(a[3]&&a[3].k){x+=(track(a[3].k,t).X-track(a[3].k,a[0]).X)*a[3].w}if(a[3]&&a[3].prop){const o=GE.items[a[3].prop];x+=(GE.pose(o,t).X-GE.pose(o,a[0]).X)*a[3].w}
 let c={x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 if(i===0){const W0=CAMS[1][1];const k=easeIO(ramp(t,.9,2.0));c={x:lerp(a[1].x,W0.x,k),y:lerp(a[1].y,W0.y,k),z:lerp(a[1].z+60*ramp(t,0,.9),W0.z,k),h:lerp(a[1].h,W0.h,k)}}
 return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(w.walk===2?16:10)))*(w.walk===2?20:14);
  const gY=k==='N'?SEAT:(k==='C'?w.Y:(k==='T'&&inR(t,CH_UP[1],TIP)?w.Y:0));const p=P3(w.X,yb,w.Z),g=P3(w.X,gY,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>gY+5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='TOP')return wp(...treeW(0,TREE.H,TNOW_L));
 if(k==='STAR'){const q=GE.pose(STAR,TNOW_L);return wp(q.X,q.Y,q.Z)}if(k==='DR'){const q=GE.pose(DRN,TNOW_L);return wp(q.X,q.Y,q.Z)}if(k==='O2'){const q=GE.pose(ORNS[2],TNOW_L);return wp(q.X,q.Y,q.Z)}
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function talkLook(k,t){const l=curLine(t);if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}return null}
const PS_=.9,TS_=.74;
function post(k,t,c){let sx=1,sy=1;const w=track(k,t);if(w.walk){const v=(track(k,t+.05).X-track(k,t-.05).X)/.1;c.rot+=clamp(v/120,-6,6);const ph=Math.abs(Math.sin(t*(w.walk===2?16:10)));sy*=1-.06*(1-ph);sx*=1+.04*(1-ph)}
 if(k==='T'){for(const [a,b] of [...HOPS,CH_UP]){if(inR(t,a-.14,a)){const q=Math.sin(ramp(t,a-.14,a)*Math.PI/2);sy*=1-.16*q;sx*=1+.12*q}if(inR(t,a,a+.18)){sy*=1.12;sx*=.92}if(inR(t,b,b+.35)){const q=Math.exp(-(t-b)*9)*Math.cos((t-b)*26);sy*=1-.17*q;sx*=1+.13*q}}
  if(inR(t,PFALL[1],PFALL[1]+.4)){const q=Math.exp(-(t-PFALL[1])*9)*Math.cos((t-PFALL[1])*26);sy*=1-.2*q;sx*=1+.15*q}}
 c.sx*=sx;c.sy*=sy}
/* ---------- POFİ ---------- */
function PS(t,o){TNOW_L=t;const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1,yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',sweat=false,look=talkLook('P',t)||'T';let H={m:'rest'};
 if(t<SN[1]+.05){H={m:'ik',R:{w:[0,0],k:0},L:{w:GE.gripW(STAR,t,'L'),k:1}};look=t<3.9?'TOP':'T'}
 if(inR(t,SN[1],SN[1]+1.2)){wide=true;closed='flat';H={m:'shrug'}}
 if(inR(t,6.9,13.85)){look='T';H={m:'hips'};lid=.2}
 if(inR(t,13.85,TIP)){look='T';wide=true;closed='flat';H={m:'cup'};sweat=true;c.rot+=Math.sin(t*9)*2}
 if(inR(t,TIP,21.0)){look='T';wide=true;closed='flat';H={m:'head'}}
 if(inR(t,21.0,23.9)){look='T';H={m:'point',tg:'T',len:200};brow=-6}
 if(inR(t,23.9,33.9)){look=t<26.2?'B':'DR';if(inR(t,WILD[0],WILD[1])){wide=true;closed='flat';H={m:'head'};const dd=GE.pose(DRN,t);if(Math.abs(dd.X-track('P',t).X)<250&&dd.Y<820){c.sy*=.86;c.sx*=1.08}}}
 if(inR(t,33.9,DROP+.3)){look='DR';wide=true;closed='flat';H={m:'point',tg:'DR',len:220}}
 if(inR(t,DROP+.3,39.6)){look='TOP';H={m:'up'};closed='smile'}
 if(inR(t,39.6,FALLT[0])){look=t<41.15?'C':'TOP';wide=t>=41.15;closed='flat';H={m:'head'}}
 if(inR(t,FALLT[0],END)){look=t<CAT_LEAP[1]?'C':'CAM';wide=t<47.5;closed='flat';H={m:t<CAT_LEAP[1]?'cup':'shrug'};lid=t>47.5?.4:0}
 if(inR(t,CAT_LEAP[1],CAT_LEAP[1]+.4)){const q=Math.exp(-(t-CAT_LEAP[1])*9)*Math.cos((t-CAT_LEAP[1])*26);c.sy*=1-.12*q;c.sx*=1+.09*q}
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;post('P',t,c);
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){TNOW_L=t;const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',look=talkLook('T',t)||'P';let H={m:'rest'};
 if(t<SN[0])look='STAR';
 if(inR(t,SN[0],TIP+.02)){const hh=GE.hands('T',t);H={m:'ik',L:hh.L||{w:[0,0],k:0},R:hh.R||{w:[0,0],k:0}};look=t<6.9?'P':'TOP';brow=-4}
 if(inR(t,HOPS[2][0],HOPS[2][1]+.3)){brow=-10;lid=.3}
 if(inR(t,CH_UP[1],TIP)){look='TOP';brow=-8;if(t>=WOBB[0]){wide=true;closed='flat'}c.rot+=chairRot(t)}
 if(inR(t,TIP,PFALL[1])){wide=true;closed='flat';c.rot+=(t-TIP)*-520}
 if(t>=PFALL[1]){H={m:'grip'};c.rot+=Math.sin(t*2.5)*5;look=talkLook('T',t)||'P';if(inR(t,17.6,21.2)){wide=true;closed='flat'}}
 if(inR(t,23.9,33.9))look=t<26.2?'B':'DR';if(inR(t,33.9,37.0))look='DR';if(inR(t,37.0,39.6))look='TOP';
 if(inR(t,39.6,46.1))look=t<43.4?'C':'TOP';if(t>=46.1){look=t<CAT_LEAP[1]?'C':'P';wide=t<48;closed='flat'}
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(f.walk){c.yaw=clamp((track('T',t+.05).X-track('T',t-.05).X)/40,-1,1)*.4}
 post('T',t,c);if(inR(t,CH_PUSH[0],CH_PUSH[1]))c.rot+=8;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* ---------- BIDIK: kumandayı iki eliyle tutar ---------- */
function BS(t,o){const f=o.B;const s=f.s*BASE.B;TNOW_L=t;let look=talkLook('B',t)||'DR';if(t>=CRASH)look=t<39?'DR':(t<46?'C':'TOP');
 const tg=faceOf(o,look);const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}const sh=inR(t,WILD[0],CRASH+1)||inR(t,FALLT[0],48);
 const jx=inR(t,DR_UP,CRASH)?Math.sin(t*(inR(t,WILD[0],WILD[1])?13:5))*14:0;
 const hands=t<CRASH+.8?[[-62+jx,-112,-150],[62-jx,-112,150]]:[[-210,-250,-150],[210,-250,150]];
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:sh,brow:sh?-10:0,worry:sh,amp:amp('B',t),mouth:sh?'wavy':'smile',prop:t*3,hands,sweat:inR(t,WILD[0],CRASH+1),front:true,held:''});
 const ctl=t<CRASH+.8?`<g transform="translate(0 -112)"><rect x="-80" y="-30" width="160" height="60" rx="26" fill="#3A3F4A" stroke="${INK}" stroke-width="8"/><circle cx="-38" cy="0" r="13" fill="#9AA6BE" stroke="${INK}" stroke-width="4" transform="translate(${jx*.4} 0)"/><circle cx="38" cy="0" r="13" fill="#9AA6BE" stroke="${INK}" stroke-width="4" transform="translate(${-jx*.4} 0)"/><circle cx="0" cy="-14" r="6" fill="#3DFF8A"/></g>${hands.map(h=>`<circle cx="${h[0]}" cy="${h[1]}" r="22" fill="#B68CF2" stroke="${INK}" stroke-width="8"/>`).join('')}`:'';
 const rot=f.walk?Math.sin(t*10)*3:0;
 return {x:f.x,y:f.y,s,svg:`<g transform="rotate(${rot})">${svg}${ctl}</g>`}}
function DS(t,o){const f=o.D;const S_=.56*f.s;TNOW_L=t;const run=f.walk===2;const tg=t>=46.9?faceOf(o,'O2'):faceOf(o,t>=CAT_WALK[0]?'C':(t>=DR_UP&&t<CRASH+.6?'DR':(talkLook('D',t)||'T')));let dx=tg[0]-f.x;if(run)dx=(track('D',t+.05).X-track('D',t-.05).X)*20;
 return {S:S_,px:f.x,py:f.y-130*S_,rot:run?Math.sin(t*16)*5:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(t>=46.9?16:6))*24,earL:inR(t,FALLT[1],47.6)?-15:0,earR:inR(t,FALLT[1],47.6)?15:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:run?'open':(t>=46.9?'pant':'w')}}
function CS(t,o){const f=o.C;const awake=t>=CRASH+.4;const tg=faceOf(o,t<39.6?'DR':(t<CAT_LEAP[1]?'TOP':'CAM'));
 const pose=t<CAT_WALK[0]&&!awake?'loaf':'sit';
 return {x:f.x,y:f.y,sc:.8*f.s,pose,yaw:0,tilt:0,eyes:awake?'open':'closed',look:[clamp((tg[0]-f.x)/30,-10,10),2],mouth:inR(t,CRASH+.4,CRASH+1)?'meow':'w',tail:Math.sin(t*(awake?4:2))*14,crown:false,lid:t>=CAT_LEAP[1]?.45:(awake?.3:0),sy:1}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;TNOW_L=t;const ex=inR(t,CRASH,CRASH+1)||inR(t,FALLT[1],FALLT[1]+1);const tg=faceOf(o,t>=DR_UP&&t<CRASH+1?'DR':(t>=39.6?'TOP':(talkLook('N',t)||'T')));
 const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`;
 const hat=`<g transform="translate(-10 -250) rotate(-12)"><path d="M-55 0 Q0 -110 60 -10Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><rect x="-62" y="-6" width="124" height="24" rx="12" fill="#FFF" stroke="${INK}" stroke-width="6"/><circle cx="62" cy="-14" r="16" fill="#FFF" stroke="${INK}" stroke-width="6"/></g>`;
 const st={eyes:'open',look:[clamp((tg[0]-f.x)/40,-9,9),-2],mouth:ex||Math.sin(t*6)>.6?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,bowl+hat+'</g>')}}
/* ---------- SET ---------- */
function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#CDEFE6"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#B4E0D5')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#ABDACE');
 for(let z=-500;z<RZ;z+=110){h+=poly([[-RX+1,320,z],[-RX+1,RY,z],[-RX+1,RY,z+55],[-RX+1,320,z+55]],'#C2E8DE')+poly([[RX-1,320,z],[RX-1,RY,z],[RX-1,RY,z+55],[RX-1,320,z+55]],'#B9E3D8')}
 h+=rectW(-RX,0,RX,RY,RZ,'#C4EBE1');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#D3F1E9');
 h+=rectW(-RX,0,RX,300,RZ-2,'#2F9E9B')+rectW(-RX,300,RX,330,RZ-3,'#55C2BC');
 h+=poly([[-RX+1,0,-600],[-RX+1,0,RZ],[-RX+1,300,RZ],[-RX+1,300,-600]],'#2A908D')+poly([[RX-1,0,-600],[RX-1,0,RZ],[RX-1,300,RZ],[RX-1,300,-600]],'#278783');
 h+=rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>'+rectW(-RX,40,RX,170,RZ-3.5,'url(#aoW)');
 /* gece penceresi + kar */
 h+=rectW(-1150,1000,-650,1650,RZ-3,'#FFFFFF',`stroke="${INK}" stroke-width="4"`)+rectW(-1120,1030,-680,1620,RZ-4,'#2A3A7A')+rectW(-905,1030,-895,1620,RZ-5,'#FFFFFF');
 for(let i=0;i<16;i++){const ph=((t*.12+RND2(i))%1);const x=-1110+RND2(i+5)*420,y=1610-ph*570;h+=bill(x,y,RZ-4.5,`<circle r="${5+RND2(i+8)*4}" fill="#FFFFFF" opacity=".9"/>`)}
 h+=poly([[-1200,1700,RZ-6],[-1060,1700,RZ-6],[-1060+Math.sin(t*1.1)*5,950,RZ-6],[-1200,950,RZ-6]],'#E8413C',`stroke="${INK}" stroke-width="4"`)+poly([[-740,1700,RZ-6],[-600,1700,RZ-6],[-600,950,RZ-6],[-740,950,RZ-6]],'#E8413C',`stroke="${INK}" stroke-width="4"`);
 /* duvar süsü: yılbaşı kuşağı */
 {let pts=[];for(let i=0;i<=24;i++){const x=-RX+i*(2*RX/24);pts.push([x,1950-Math.abs(Math.sin(i*Math.PI/4))*90])}h+=pts.slice(0,-1).map((p,i)=>{const a=P3(p[0],p[1],RZ-5),b=P3(pts[i+1][0],pts[i+1][1],RZ-5);return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2FA35A" stroke-width="${14*a[2]}" stroke-linecap="round"/>`}).join('');
  pts.forEach((p,i)=>{const on=(Math.floor(t*3)+i)%3===0;h+=bill(p[0],p[1]-20,RZ-5.5,`<circle r="13" fill="${['#FFD23F','#E8413C','#5BC0FF'][i%3]}" opacity="${on?1:.45}" stroke="${INK}" stroke-width="4"/>`)})}
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A');
 h+=poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)')+poly([[-RX,1,-600],[-RX+260,1,-600],[-RX+260,1,RZ],[-RX,1,RZ]],'url(#aoL)')+poly([[RX-260,1,-600],[RX,1,-600],[RX,1,RZ],[RX-260,1,RZ]],'url(#aoR)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([RUG.X+Math.cos(u)*760,2,RUG.Z+Math.sin(u)*330]);b.push([RUG.X+Math.cos(u)*680,3,RUG.Z+Math.sin(u)*280])}h+=poly(a,'#E8413C',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#FFFFFF" stroke-width="6" stroke-dasharray="18 14"`)}
 return h}
/* ağaç (yerel: taban orijin, yukarı -y) */
function treeSVG(t){const on=i=>((Math.floor(t*4)+i)%3)!==0;const cols=['#FFD23F','#E8413C','#5BC0FF','#FF8FC0'];
 let g=`<g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><rect x="-38" y="-95" width="76" height="95" fill="#8A5A3A"/><rect x="-90" y="-40" width="180" height="60" rx="10" fill="#E8413C" transform="translate(0 0)"/>`;
 g+=`<path d="M-340 -90 L340 -90 L0 -430Z" fill="#2E9E55"/><path d="M-270 -330 L270 -330 L0 -650Z" fill="#35AE5E"/><path d="M-200 -560 L200 -560 L0 -${TREE.H}Z" fill="#3DBE68"/>`;
 /* ışık zinciri: Pıtır düştükten sonra bir kısmı onunla gider */
 const gar=[[-300,-120,250,-210],[-230,-360,200,-450],[-170,-590,140,-680]];
 gar.forEach(([x1,y1,x2,y2],j)=>{if(j===0&&t>=TIP+.2)return;g+=`<path d="M${x1} ${y1} Q${(x1+x2)/2} ${Math.max(y1,y2)+50} ${x2} ${y2}" fill="none" stroke="#1B1B26" stroke-width="5"/>`;for(let i=0;i<7;i++){const u=i/6;const x=lerp(x1,x2,u),y=lerp(y1,y2,u)+Math.sin(u*Math.PI)*36;g+=`<circle cx="${x}" cy="${y}" r="13" fill="${cols[(i+j)%4]}" opacity="${on(i+j)?1:.4}" stroke-width="4"/>`}});
 ORN.forEach(([lx,ly,col],i)=>{if(t<ORNREL+i*.03)g+=`<g transform="translate(${lx} ${-ly})"><circle r="28" fill="${col}"/><rect x="-9" y="-38" width="18" height="12" rx="3" fill="#FFD23F" stroke-width="4"/></g>`});
 return g+'</g>'}
function chairSVG(){return `<g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><rect x="-90" y="-480" width="180" height="250" rx="18" fill="#C98C52"/><rect x="-60" y="-450" width="120" height="190" rx="12" fill="#E8A35A" stroke-width="5"/><rect x="-110" y="-250" width="220" height="40" rx="10" fill="#B07A4E"/><path d="M-95 -210 V0 M95 -210 V0" stroke-width="16"/><path d="M-95 -210 V0 M95 -210 V0" stroke="#8A5A3A" stroke-width="8"/></g>`}
function shadowOf(q,half,w){const [top]=GE.support(q.X,q.Z);const sp=P3(q.X,top+1,q.Z);const hgt=Math.max(0,q.Y-half-top);return `<ellipse cx="${sp[0]}" cy="${sp[1]}" rx="${w*sp[2]*clamp(1-hgt/700,.3,1)}" ry="${12*sp[2]}" fill="#000" opacity="${.26*clamp(1-hgt/600,.12,1)}"/>`}
GE.surfaces.push({id:'sofa',x0:SOFA.X-410,x1:SOFA.X+410,z0:SOFA.Z-105,z1:SOFA.Z+65,top:SEAT});
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,820,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,820,170,SEAT,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')]);
 /* ağaç */
 {const p=P3(TREE.X,0,TREE.Z);const a=treeAng(t)*180/Math.PI;r.push([z(TREE.Z),`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${360*p[2]}" ry="${40*p[2]}" fill="#000" opacity=".18"/><g transform="translate(${p[0]} ${p[1]}) scale(${p[2]}) rotate(${a} ${TREE.PV} 0)">${treeSVG(t)}</g>`])}
 /* hediye kutuları */
 [[-120,1800,'#8E7CF0',110],[430,1830,'#E8413C',90]].forEach(([x,zz,col,w])=>{const k=GE.shake(t,x,zz,{rad:600,k:3,f:24,damp:7});r.push([z(zz),bill(x,0,zz,`<g transform="rotate(${k*8})"><rect x="${-w/2}" y="${-w}" width="${w}" height="${w}" rx="6" fill="${col}" stroke="${INK}" stroke-width="7"/><rect x="-10" y="${-w}" width="20" height="${w}" fill="#FFD23F" stroke="${INK}" stroke-width="4"/><path d="M0 ${-w} q-30 -36 -40 -6 q20 6 40 6 q30 -36 40 -6 q-20 6 -40 6" fill="#FFD23F" stroke="${INK}" stroke-width="5"/></g>`)])});
 /* sandalye: itilir, sallanır, devrilir (sol arka ayak pivot) */
 {const cx=chairX(t);const rr=chairRot(t);const piv=rr<0?-95:95;const p=P3(cx,0,1740);r.push([z(1745),`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><g transform="translate(${t>=TIP?-95:0} 0) rotate(${rr}) translate(${t>=TIP?95:0} 0)">${chairSVG()}</g></g>`])}
 /* serbest nesneler */
 for(const id in GE.items){const ob=GE.items[id];const q=GE.pose(ob,t);if(q.held&&!(id==='star'&&t>=ONTOP))continue;if(ob.type==='orn'&&t<ob.tRel)continue;if(id==='drone'&&t<24.9)continue;if(id==='drone'&&t<DR_UP-.5){}
  const half=ob.def.half;r.push([z(q.Z)+.0004,(q.held?'':shadowOf(q,half,Math.min(100,ob.def.len*.45)))+GE.svg(ob,t)])}
 return r}
/* elde/ havada taşınan + Pıtır'a dolanan ışıklar */
function heldLayer(t,o){let h='';
 const q=GE.pose(STAR,t);if(q.held&&!(t>=HOOK&&t>=ONTOP)){h+=GE.svg(STAR,t);
  if(t>=SN[1]-.05&&t<TIP){for(const hd of ['L','R']){const e=$('Thand'+hd);h+=`<circle cx="${e.getAttribute('cx')}" cy="${e.getAttribute('cy')}" r="${e.getAttribute('r')}" fill="#FF9EC4" stroke="${INK}" stroke-width="${e.getAttribute('stroke-width')}"/>`}}
  else if(t<SN[1]-.05){const e=$('PhandL');h+=`<circle cx="${e.getAttribute('cx')}" cy="${e.getAttribute('cy')}" r="${e.getAttribute('r')}" fill="#3EC7B6" stroke="${INK}" stroke-width="${e.getAttribute('stroke-width')}"/>`}}
 if(t>=TIP+.2&&o.T.vis){const f=o.T,s=f.s;const cx=f.x,cy=f.y-150*s;const cols=['#FFD23F','#E8413C','#5BC0FF','#FF8FC0'];
  const tw=P3(...treeW(-300,120,t,-40));h+=`<path d="M${tw[0]} ${tw[1]} Q${(tw[0]+cx)/2} ${Math.max(tw[1],cy)+80*s} ${cx-120*s} ${cy+40*s}" fill="none" stroke="#1B1B26" stroke-width="${5*s}"/>`;
  [-70,0,70].forEach((dy,j)=>{h+=`<ellipse cx="${cx}" cy="${cy+dy*s}" rx="${170*s}" ry="${34*s}" fill="none" stroke="#1B1B26" stroke-width="${6*s}" transform="rotate(${-8+j*8} ${cx} ${cy+dy*s})"/>`;
   for(let i=0;i<6;i++){const a=i/6*Math.PI+.2;const x=cx+Math.cos(a)*170*s,y=cy+dy*s+Math.sin(a)*34*s;const on=((Math.floor(t*4)+i+j)%2)===0;h+=`<circle cx="${x}" cy="${y}" r="${13*s}" fill="${cols[(i+j)%4]}" opacity="${on?1:.35}" stroke="${INK}" stroke-width="${4*s}"/>`}});
  if(inR(t,21.2,24)){const on=Math.floor(t*4)%2===0;h+=`<circle cx="${cx}" cy="${cy}" r="${260*s}" fill="${on?'#FFD23F':'#5BC0FF'}" opacity=".18"/>`}}
 return h}
/* ---------- ışık ---------- */
function cone(top,rT,rB,yB){const a=P3(top[0]-rT,top[1],top[2]),b=P3(top[0]+rT,top[1],top[2]),c=P3(top[0]+rB,yB,top[2]),d=P3(top[0]-rB,yB,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function lightsSVG(t){let h='';const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".4"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/>`;
 const tp=P3(...treeW(0,450,t));h+=`<circle cx="${tp[0]}" cy="${tp[1]}" r="${600*tp[2]}" fill="url(#haloG)" opacity="${.5+.15*Math.sin(t*4)}"/>`;
 if(t>=ONTOP){const s=P3(...treeW(0,TREE.H+40,t));const k=ramp(t,ONTOP,ONTOP+.4);h+=`<circle cx="${s[0]}" cy="${s[1]}" r="${(220+60*Math.sin(t*5))*s[2]*k}" fill="url(#haloG)"/>`}
 return h}
/* ---------- ekran yazıları ---------- */
function overlay(t,o){let h='';
 for(const m of GE.impacts){if(m.e<60)continue;const p=P3(m.X,m.Y+40,m.Z);if(p[0]<0||p[0]>1080||p[1]<0||p[1]>1920)continue;const ob=GE.items[m.id];
  h+=word(clamp(p[0],200,880),clamp(p[1]-90,400,1500),ob.type==='orn'?'TIN!':(ob.type==='drone'?'KÜT!':'TAK!'),(t-m.t)/0.55,'#FFFFFF',(m.t*97%10)-5,Math.min(110,60+m.e/7))}
 h+=word(540,560,'HOP!',(t-HOPS[0][0])/0.6,'#FFFFFF',-6,90)+word(540,560,'HOP!',(t-HOPS[1][0])/0.6,'#FFFFFF',5,105)+word(540,520,'HOOOP!',(t-HOPS[2][0])/0.8,'#FFD23F',-4,130);
 h+=word(540,540,'GACIRT!',(t-WOBB[0]-.6)/0.9,'#FFFFFF',4,100);
 h+=word(540,560,'ÇAT PAT!',(t-PFALL[1]+.1)/0.9,'#FFE14D',-6,130);
 h+=word(540,480,'VIZZZ!',(t-WILD[0])/1.2,'#5FE3CF',5,120);
 h+=word(540,560,'TIK!',(t-ONTOP)/0.8,'#FFD23F',-5,140);
 h+=word(540,520,'GÜM!',(t-FALLT[1])/0.9,'#FFFFFF',6,150);
 if(t>=ENDC){const k=back(ramp(t,ENDC,ENDC+.4));h+=`<g transform="translate(540 1660) scale(${k})"><rect x="-430" y="-110" width="860" height="200" rx="40" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="-20" font-size="62" text-anchor="middle" fill="#FFF">MUTLU YILLAR!</text><text y="55" font-size="40" text-anchor="middle" fill="#FFD23F">SENCE SUÇLU KİM? YAZ!</text></g>`}
 return h}
/* kar taneleri (ön plan, çok hafif) */
function snowFG(t){if(t<ENDC-1)return '';let h='';for(let i=0;i<30;i++){const ph=((t*.25+RND2(i))%1);h+=`<circle cx="${RND2(i+1)*1080+Math.sin(t+i)*20}" cy="${ph*1920}" r="${4+RND2(i+3)*6}" fill="#FFF" opacity=".85"/>`}return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;TNOW_L=t;drawDog(d);drawCat(t,c);
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_*GE.handSquash('P',t,i.slice(-1));e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_*GE.handSquash('T',t,i.slice(-1));e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s+(k==='C'&&t>=CAT_LEAP[1]?.05:0),$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML=heldLayer(t,o);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o)+snowFG(t);$('fade').setAttribute('opacity',ramp(t,END-.45,END));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
