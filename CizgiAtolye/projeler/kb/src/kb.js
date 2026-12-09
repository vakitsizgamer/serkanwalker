/* ===================== SON KURABİYE ===================== */
let TNOW=0,POSC=null,TNOW_L=0;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
const CAB={X:200,Z:2020,w:380,d:200,h:620},SOFA={X:-650,Z:2110},LAMP={X:1050,Z:1950},RUG={X:-80,Z:1580},JAR0=[200,690,2000];
const SEAT=190;
/* ---------- zamanlar ---------- */
const S1=7.75,S2=8.85,S3=9.95,CLIMB=[11.25,11.7],WOB=[12.1,12.95],COLL=12.95,FALL=[12.95,13.55];
const PW1=[17.35,18.15],BR_RE=18.2,PW2=[19.1,20.4],POKES=[21.95,22.35,23.05,23.45,23.85],THROW=25.75,PSTEP=[26.0,26.8];
const BW=[25.6,27.0],REACHC=[29.6,31.6],GRAB=31.7,LOWER=[32.9,34.8],PRESSB=37.9,REL_J=38.0;
const PT_RUN=[39.3,40.3],DOG_GO=[42.7,43.15],CAT_L1=[43.0,43.35],CAT_L2=[43.65,44.15],EAT=[45.0,47.6],ENDC=50.0;
/* ---------- yüzeyler ---------- */
GE.surfaces.push({id:'cab',x0:CAB.X-CAB.w/2,x1:CAB.X+CAB.w/2,z0:CAB.Z-CAB.d/2,z1:CAB.Z+CAB.d/2,top:CAB.h});
GE.surfaces.push({id:'sofa',x0:SOFA.X-410,x1:SOFA.X+410,z0:SOFA.Z-105,z1:SOFA.Z+65,top:SEAT});
/* ---------- kutular (Pıtır, iki el) ---------- */
const STK={X:200,Z:1780},STN=[315,1640];
function boxCycle(id,src,dstY,s,col,imp,av){return GE.add({id,type:'box',owner:'T',at:src,ang:0,ev:[[s,'REACH',{hand:'R',dur:.22}],[s+.22,'GRASP'],
 [s+.3,'MOVE',{keys:[[s+.45,src[0],450,src[2],0],[s+.65,STK.X,Math.max(450,dstY+70),STK.Z,0],[s+.95,STK.X,dstY,STK.Z,0]]}],[s+.95,'PLACE'],[COLL,'RELEASE',{imp,av}]]})}
const BXC=boxCycle('bC',[430,195,1780],65,S1,'#D9A066',[80,0,-60],0);
const BXA=boxCycle('bA',[430,65,1780],195,S2,'#C98C52',[260,200,-160],-3);
const BXB=boxCycle('bB',[570,65,1830],325,S3,'#E8B07A',[560,380,-90],-6);
for(const b of [BXC,BXA,BXB]){const k=b===BXC?.3:(b===BXA?.65:1);b.wob=t=>inR(t,WOB[0]-.4,COLL)?Math.sin(t*9)*ramp(t,WOB[0]-.4,COLL)*.07*k:0;b.look=()=>({col:b===BXC?'#D9A066':(b===BXA?'#C98C52':'#E8B07A')})}
/* ---------- süpürge (Pofi, sap tutuşu) ---------- */
const BRM0={id:'brm',type:'broom',owner:'P',at:[-80,280,2140],ang:-82,ev:[[BR_RE,'REACH',{hand:'L',dur:.4}],[BR_RE+.4,'GRASP'],
 [BR_RE+.45,'MOVE',{keys:[[19.0,-80,300,1930,-78],[PW2[1],-100,300,1740,-75],[21.6,32,386,1740,-65],
  [21.95,32,420,1740,-65],[22.15,32,380,1740,-65],[22.35,32,420,1740,-65],[22.6,32,380,1740,-65],[23.05,32,425,1740,-65],[23.25,32,380,1740,-65],[23.45,32,428,1740,-65],[23.65,32,380,1740,-65],[23.85,32,430,1740,-65],[24.2,32,386,1740,-65],
  [25.3,60,300,1740,-75],[25.75,140,380,1740,-30]]}],[THROW,'RELEASE',{imp:[650,350,-180],av:7}]]};const BRM=GE.add(BRM0);BRM.lean=true;
/* ---------- kıskaç (Bıdık) + kavanoz + kurabiye ---------- */
function bTrack(t){return t<BW[0]?-1400:lerp(-1400,-200,easeOut(ramp(t,BW[0],BW[1])))}
const BZ=1820;
function clawAng(t){let a=-80;if(t>=REACHC[0])a=lerp(-80,-62.6,easeIO(ramp(t,REACHC[0],REACHC[1])));if(t>=LOWER[0])a=lerp(-62.6,-48,easeIO(ramp(t,LOWER[0],LOWER[1])));
 if(t>=PRESSB+.1)a=lerp(-48,-110,easeIO(ramp(t,PRESSB+.1,PRESSB+.45)));if(t>=PRESSB+.6)a=lerp(-110,-85,easeOut(ramp(t,PRESSB+.6,PRESSB+1.3)));return a}
function clawH(t){const x=bTrack(t);return [x+110,lerp(80,130,ramp(t,REACHC[0],REACHC[1]))-lerp(0,40,ramp(t,LOWER[0],LOWER[1])),BZ-60]}
function clawPose(t){const H=clawH(t),a=clawAng(t)*Math.PI/180;const dx=Math.cos(a),dy=-Math.sin(a);return [H[0]+270*dx,H[1]+270*dy,H[2],clawAng(t),true]}
function clawTip(t){const H=clawH(t),a=clawAng(t)*Math.PI/180;return [H[0]+630*Math.cos(a),H[1]-630*Math.sin(a),H[2]]}
const CLAW=GE.add({id:'claw',type:'claw',owner:'B',at:[-1400,300,BZ],ang:-80,ev:[[0,'GRASP']]});CLAW.hook=t=>clawPose(t);
CLAW.look=t=>({open:t<GRAB-.2?1:(t<PRESSB+.1?1-ramp(t,GRAB-.2,GRAB+.1):ramp(t,PRESSB+.1,PRESSB+.2)),press:inR(t,PRESSB-.05,PRESSB+.12)});
const POKEW=t=>{let a=0;for(const p of POKES)if(t>=p)a+=Math.exp(-(t-p)*4)*Math.sin((t-p)*16)*(.10+.04*POKES.indexOf(p));return a};
const JOFF=(()=>{const tp=clawTip(GRAB);return [JAR0[0]-tp[0],JAR0[1]-tp[1]]})();
const JAR=GE.add({id:'jar',type:'jar',owner:'B',at:JAR0,ang:0,ev:[[REL_J,'RELEASE',{imp:[-344,1500,-161],av:9}]]});JAR.def=Object.assign({},JAR.def,{rest:.5});
JAR.hook=t=>{if(t<GRAB)return [JAR0[0],JAR0[1],JAR0[2],POKEW(t)*180/Math.PI,false,0];const tp=clawTip(t);const k=ramp(t,LOWER[0],LOWER[1]);
 return [tp[0]+JOFF[0]*(1-k*.6),tp[1]+JOFF[1]*(1-k*.6),lerp(JAR0[2],BZ-70,easeIO(k)),Math.sin((t-GRAB)*5)*4*(1-k)+0,false,0]};
GE.impacts=GE.impacts.filter(m=>m.id!=='jar');GE.simulate(JAR);
const JIMP=GE.impacts.filter(m=>m.id==='jar');const J1=JIMP.find(m=>m.on==='floor')||JIMP[0];
const CKT=[-330,1380];
const CK=(()=>{const _=0;const tf=.65;const X=J1.X,Y=J1.Y+40,Z=J1.Z;return GE.add({id:'ck',type:'cookie',owner:'C',at:[X,Y,Z],ang:0,ev:[[J1.t,'RELEASE',{imp:[(CKT[0]-X)/tf,GE.G*tf/2-(Y-10)/tf,(CKT[1]-Z)/tf],av:8}]]})})();
JAR.look=t=>({cookie:t<J1.t,lid:t<J1.t});CK.hidden=t=>t<J1.t;
/* ---------- karakter yörüngeleri ---------- */
function catPos(t){const s=[-900,SEAT,2040];const c=GE.final?null:null;const ck=CK.final;const g=[ck[1]+40,0,ck[3]+10];
 if(t<CAT_L1[0])return s;if(t<CAT_L1[1]){const u=ramp(t,CAT_L1[0],CAT_L1[1]);return [lerp(s[0],g[0],u),lerp(s[1],0,u)+Math.sin(u*Math.PI)*260,lerp(s[2],g[2],u)]}
 if(t<CAT_L2[0])return g;if(t<CAT_L2[1]){const u=ramp(t,CAT_L2[0],CAT_L2[1]);return [lerp(g[0],s[0],u),lerp(0,SEAT,u)+Math.sin(u*Math.PI)*260,lerp(g[2],s[2],u)]}return s}
CK.after=t=>{const c=catPos(t);return [c[0]-28,c[1]+42,c[2]-40,0]};CK.tAfter=CAT_L1[1];
CK.look=t=>({bite:t<EAT[0]?1:clamp(1-(t-EAT[0])/(EAT[1]-EAT[0])*.85,.15,1)});
const PIT_FALL_END=[330,1600];
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){const K=[[0,-250,1500,0],[5.6,-250,1500,0],[6.4,-130,1860,0],[PW1[0],-130,1860,0],[PW1[1],-230,1990,0],[PW2[0],-230,1990,0],[PW2[1],-250,1800,0],[PSTEP[0],-250,1800,0],[PSTEP[1],300,1700,0],[41.3,300,1700,0],[41.7,150,1600,0]];[X,Z]=seg(t,K);
  walk=inR(t,5.6,6.4)||inR(t,PW1[0],PW1[1])||inR(t,PW2[0],PW2[1])||inR(t,PSTEP[0],PSTEP[1])||inR(t,41.3,41.7)?1:0}
 if(k==='T'){const K=[[0,80,1450,0],[6.9,80,1450,0],[7.6,STN[0],STN[1],0],[9.75,STN[0],STN[1],0],[9.95,450,1660,0],[10.3,450,1660,0],[10.55,STN[0],STN[1],0],[CLIMB[0],STN[0],STN[1],0],[CLIMB[1],STK.X,1775,0],[FALL[0],STK.X,1775,0],[FALL[1],PIT_FALL_END[0],PIT_FALL_END[1],0],[17.0,PIT_FALL_END[0],PIT_FALL_END[1],0],[17.8,600,1620,0],[PT_RUN[0],600,1620,0],[PT_RUN[1],-60,1500,0]];[X,Z]=seg(t,K);
  if(inR(t,CLIMB[0],CLIMB[1]))Y=lerp(0,390,ramp(t,CLIMB[0],CLIMB[1]))+Math.sin(ramp(t,CLIMB[0],CLIMB[1])*Math.PI)*120;
  if(inR(t,CLIMB[1],FALL[0]))Y=390;
  if(inR(t,FALL[0],FALL[1])){const u=ramp(t,FALL[0],FALL[1]);Y=lerp(390,0,u*u)+Math.sin(u*Math.PI)*80}
  walk=inR(t,6.9,7.6)||inR(t,17.0,17.8)||inR(t,9.75,9.95)||inR(t,10.3,10.55)||inR(t,PT_RUN[0],PT_RUN[1])?2:0}
 if(k==='B'){X=bTrack(t);Z=BZ;walk=inR(t,BW[0],BW[1])?1:0}
 if(k==='N'){X=-520;Z=2040;Y=SEAT;if(inR(t,COLL,COLL+.6)||inR(t,REL_J,REL_J+.8))Y+=Math.abs(Math.sin(t*14))*35}
 if(k==='C'){[X,Y,Z]=catPos(t)}
 if(k==='D'){X=-480;Z=1350;if(inR(t,DOG_GO[0],CAT_L1[1]+.2)){const u=easeIO(ramp(t,DOG_GO[0],DOG_GO[1]));X=lerp(-480,-420,u)}if(t>=CAT_L1[1]+.2)X=-420;
  if(inR(t,CAT_L1[1],CAT_L1[1]+.35))Y=hop(t,CAT_L1[1],CAT_L1[1]+.35,50)}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
function frV(x,zf,ylo,yhi,minD=900){const d=Math.max(minD,(yhi-ylo)*1.3*1000/1700);return {x,y:(ylo+yhi)/2,z:zf-d,h:1000}}
const CAMS=[
 [0,{x:200,y:690,z:2000-760,h:930},0],
 [2.6,fr(150,1760,1900),60],
 [3.1,fr(-80,1480,1100),50],
 [5.5,fr(80,1450,850),40],
 [6.85,fr(380,1720,1200),60],
 [11.1,frV(250,1780,0,980,1050),40],
 [13.45,fr(330,1600,900),50],
 [17.1,fr(-160,1800,1250),40,{k:'P',w:.5}],
 [21.5,frV(60,1850,0,900,1000),40],
 [25.55,fr(-250,1800,1800),50],
 [27.1,fr(-40,1800,1250),40],
 [29.5,frV(-30,1900,0,860,1100),40],
 [32.85,fr(-60,1720,1200),50],
 [35.45,fr(-120,1800,850),50],
 [REL_J-.05,frV(-80,1650,0,1200,1300),30,{prop:'jar',w:.4}],
 [J1.t+.1,fr(-330,1420,1050),40],
 [41.55,fr(-200,1480,1250),40],
 [42.95,fr(-560,1700,1450),30],
 [44.55,fr(-60,1480,850),40],
 [45.9,fr(-880,2040,780),40],
 [47.3,fr(-300,1720,1650),60]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 let x=a[1].x;if(a[3]&&a[3].k){x+=(track(a[3].k,t).X-track(a[3].k,a[0]).X)*a[3].w}if(a[3]&&a[3].prop){const o=GE.items[a[3].prop];x+=(GE.pose(o,t).X-GE.pose(o,a[0]).X)*a[3].w}
 let c={x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 if(i===0){/* HOOK: kavanozdaki tek kurabiye → geri çekilme */const W0=CAMS[1][1];const k=easeIO(ramp(t,1.25,2.6));c={x:lerp(a[1].x,W0.x,k),y:lerp(a[1].y,W0.y,k),z:lerp(a[1].z+60*ramp(t,0,1.25),W0.z,k),h:lerp(a[1].h,W0.h,k)}}
 return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(w.walk===2?16:10)))*(w.walk===2?20:14);
  const gY=(k==='N'||(k==='C'&&w.Y>=SEAT-1&&w.X<-500))?SEAT:0;const p=P3(w.X,yb,w.Z),g=P3(w.X,gY,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>gY+5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='JAR'){const q=GE.pose(JAR,TNOW_L);return wp(q.X,q.Y,q.Z)}if(k==='CK'){const q=GE.pose(CK,TNOW_L);return wp(q.X,q.Y,q.Z)}if(k==='BRM'){const q=GE.pose(BRM,TNOW_L);return wp(q.X,q.Y,q.Z)}
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function talkLook(k,t){const l=curLine(t);if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}return null}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function post(k,t,c){let sx=1,sy=1;const w=track(k,t);if(w.walk){const v=(track(k,t+.05).X-track(k,t-.05).X)/.1;c.rot+=clamp(v/120,-6,6);const ph=Math.abs(Math.sin(t*(w.walk===2?16:10)));sy*=1-.06*(1-ph);sx*=1+.04*(1-ph)}
 if(k==='T'){if(inR(t,CLIMB[0]-.15,CLIMB[0])){const q=Math.sin(ramp(t,CLIMB[0]-.15,CLIMB[0])*Math.PI/2);sy*=1-.16*q;sx*=1+.12*q}
  if(inR(t,CLIMB[0],CLIMB[0]+.2)){sy*=1.12;sx*=.92}
  for(const T0 of [CLIMB[1],FALL[1]])if(inR(t,T0,T0+.4)){const q=Math.exp(-(t-T0)*9)*Math.cos((t-T0)*26);sy*=1-.18*q;sx*=1+.14*q}}
 c.sx*=sx;c.sy*=sy}
function PS(t,o){TNOW_L=t;const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1,yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',sweat=false,look=talkLook('P',t)||'T';let H={m:'rest'};
 if(t<3.1)look='JAR';
 if(inR(t,3.2,5.4)){H={m:'point',tg:'JAR',len:200};brow=-6}
 if(inR(t,6.85,13.0))look='T';if(inR(t,COLL,COLL+1.2)){wide=true;closed='flat'}
 if(inR(t,PW1[0],REL_J))look=t<BR_RE+.6?'BRM':'JAR';
 if(inR(t,BR_RE,THROW+.02)){const hh=GE.hands('P',t);H={m:'ik',L:hh.L||{w:[0,0],k:0},R:hh.R||{w:[0,0],k:0}};lid=.2}
 if(inR(t,21.6,25.3)){const pk=POKES.some(p=>inR(t,p-.05,p+.15));brow=-8;lid=.3;c.rot+=pk?-3:0;c.sy*=pk?1.03:1}
 if(inR(t,23.5,25.4)){wide=true;closed='flat';sweat=true}
 if(inR(t,THROW-.3,THROW))c.rot+=4*Math.sin(ramp(t,THROW-.3,THROW)*Math.PI);
 if(inR(t,PSTEP[1],32.9)){look='B';H={m:'hips'}}
 if(inR(t,32.9,35.3)){look='B';H={m:'up'};closed='smile'}
 if(inR(t,35.3,REL_J))look='B';
 if(inR(t,REL_J,J1.t+.6)){look='JAR';wide=true;closed='flat';H={m:'cup'}}
 if(inR(t,J1.t+.6,CAT_L1[0]))look='CK';
 if(inR(t,41.55,43.2)){H={m:'point',tg:'D',len:220};wide=true;closed='flat';look='D'}
 if(inR(t,CAT_L1[0],46.0)){look='C';wide=true;closed='flat';H={m:'head'}}
 if(t>=47.2){look=t<49?'CAM':'C';H={m:'shrug'};lid=.3;closed='flat'}
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;post('P',t,c);
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){TNOW_L=t;const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',look=talkLook('T',t)||'P';let H={m:'rest'};
 if(t<3.1){H={m:'point',tg:'JAR',len:200};look='JAR';wide=t<1.2}
 if(inR(t,5.6,6.9)){H={m:'wave'};lid=.2}
 if(inR(t,S1,S3+.95)){const hh=GE.hands('T',t);H={m:'ik',L:hh.L||{w:[0,0],k:0},R:hh.R||{w:[0,0],k:0}};lid=.25;brow=-4;look='JAR'}
 if(inR(t,CLIMB[1],COLL)){H={m:'up'};look='JAR';brow=-8;c.rot+=Math.sin(t*9)*ramp(t,WOB[0]-.4,COLL)*9}
 if(inR(t,COLL,FALL[1])){wide=true;closed='flat';H={m:'up'};c.rot+=(t-COLL)*500}
 if(inR(t,FALL[1],16.9)){closed='flat';lid=.35;c.rot=Math.sin(t*3)*6}
 if(inR(t,17.0,PT_RUN[0]))look=t<25.5?'P':(t<35.4?'B':'JAR');
 if(inR(t,REL_J,PT_RUN[1]+.6)){wide=true;closed='flat';H={m:PT_RUN[0]<=t&&t<PT_RUN[1]?'run':'up'};look='JAR'}
 if(inR(t,J1.t+.6,CAT_L1[0]))look='CK';
 if(inR(t,CAT_L1[0],47.2)){look='C';wide=true;closed='flat';H={m:'cup'}}
 if(t>=47.2){look='C';closed='flat';lid=.3;H={m:'hips'}}
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(f.walk){c.yaw=clamp((track('T',t+.05).X-track('T',t-.05).X)/40,-1,1)*.4}
 post('T',t,c);
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=inR(t,FALL[1],16.9)?[Math.cos(t*9)*16,Math.sin(t*9)*12]:pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* ---------- BIDIK: kıskacı iki eliyle tutar (yerel el hedefleri) ---------- */
function BS(t,o){const f=o.B;const s=f.s*BASE.B;TNOW_L=t;let look=talkLook('B',t)||'JAR';if(t<REACHC[0]&&!curLine(t))look='P';if(inR(t,LOWER[0],PRESSB))look=inR(t,36.9,PRESSB+.1)?'CLB':'JAR';if(t>=REL_J)look='JAR';if(t>=CAT_L1[0])look='C';
 const tg=look==='CLB'?GE.gripW(CLAW,t,'L',CLAW.def.btn):faceOf(o,look);const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}const sh=inR(t,PRESSB+.1,REL_J+1.4)||inR(t,CAT_L1[0],45);
 const loc=w=>[(w[0]-f.x)/s,(w[1]-f.y)/s];let hands=[[-170,-120,-150],[170,-120,150]];
 if(t>=BW[0]-.1){const R=loc(GE.gripW(CLAW,t,'R'));let Lh=loc(GE.gripW(CLAW,t,'L'));
  if(inR(t,PRESSB-.6,PRESSB+.25)){const u=ramp(t,PRESSB-.6,PRESSB-.1)*(1-ramp(t,PRESSB+.1,PRESSB+.25));const B_=loc(GE.gripW(CLAW,t,'L',CLAW.def.btn));Lh=[lerp(Lh[0],B_[0],u),lerp(Lh[1],B_[1],u)]}
  hands=[[Lh[0],Lh[1],-150],[R[0],R[1],150]]}
 if(t>=REL_J+.8&&t<CAT_L1[0])hands=[[-210,-250,-150],[...loc(GE.gripW(CLAW,t,'R')),150]];
 const svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:sh,brow:sh?-10:0,worry:sh,amp:amp('B',t),mouth:sh?'wavy':'smile',prop:t*3,hands,sweat:inR(t,REL_J,REL_J+2),front:t>=BW[0]-.1,held:''});
 const rot=f.walk?Math.sin(t*10)*3:0;
 return {x:f.x,y:f.y,s,svg:`<g transform="rotate(${rot})">${svg}</g>`}}
function DS(t,o){const f=o.D;const S_=.56*f.s;TNOW_L=t;const ckOn=t>=J1.t&&t<CAT_L1[1];const tg=ckOn?faceOf(o,'CK'):(t>=CAT_L1[1]?faceOf(o,'C'):faceOf(o,talkLook('D',t)||'T'));const dx=tg[0]-f.x;
 const shock=inR(t,CAT_L1[1],CAT_L1[1]+1.2),sad=inR(t,CAT_L1[1]+1.2,END);const going=inR(t,DOG_GO[0],CAT_L1[1]);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:going?10:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(ckOn?16:(sad?2:6)))*24,earL:sad?-25:(shock?-15:0),earR:sad?25:(shock?15:0),eyes:'open',pup:[clamp(dx/40,-11,11),ckOn?6:-4],ps:shock?.7:1,mouth:going?'open':(shock?'O':(sad?'sad':(ckOn?'pant':'w')))}}
function CS(t,o){const f=o.C;const awake=t>=CAT_L1[0]-.6;const tg=faceOf(o,t<CAT_L1[0]?'CK':'T');const eating=inR(t,EAT[0],EAT[1]);
 return {x:f.x,y:f.y,sc:.8*f.s,pose:awake?'sit':'loaf',yaw:0,tilt:0,eyes:inR(t,41.0,CAT_L1[0]-.6)?'open':(awake?(eating&&Math.sin(t*6)>.3?'happy':'open'):'closed'),look:[clamp((tg[0]-f.x)/30,-10,10),4],mouth:eating&&Math.sin(t*12)>0?'open':'w',tail:Math.sin(t*(awake?4:2))*14,crown:false,lid:inR(t,41.0,CAT_L1[0]-.6)?.7:(t>=EAT[1]?.45:.2),sy:1}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;TNOW_L=t;const ex=inR(t,COLL,COLL+1)||inR(t,REL_J,REL_J+1.2)||inR(t,CAT_L1[0],CAT_L1[0]+1);const tg=faceOf(o,t>=REL_J&&t<J1.t+.5?'JAR':(t>=CAT_L1[0]?'C':(talkLook('N',t)||'T')));
 const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`;
 const st={eyes:'open',look:[clamp((tg[0]-f.x)/40,-9,9),-2],mouth:ex||Math.sin(t*6)>.6?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,bowl+'</g>')}}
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
 /* pencere + perde (olaylara tepki) */
 h+=rectW(-1150,1000,-650,1650,RZ-3,'#FFFFFF',`stroke="${INK}" stroke-width="4"`)+rectW(-1120,1030,-680,1620,RZ-4,'#9FDCFF')+rectW(-905,1030,-895,1620,RZ-5,'#FFFFFF');
 {const sw=Math.sin(t*1.1)*5+GE.shake(t,-900,2100,{rad:3500,k:6,f:8,damp:2})*25;h+=poly([[-1200,1700,RZ-6],[-1060,1700,RZ-6],[-1060+sw,950,RZ-6],[-1200,950,RZ-6]],'#F7A27A',`stroke="${INK}" stroke-width="4"`)+poly([[-740,1700,RZ-6],[-600,1700,RZ-6],[-600,950,RZ-6],[-740-sw,950,RZ-6]],'#F7A27A',`stroke="${INK}" stroke-width="4"`)}
 h+=rectW(760,1050,1080,1330,RZ-3,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+rectW(785,1075,1055,1305,RZ-4,'#2A1E5C');
 {const p=P3(920,1190,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><path d="M0 -60 L18 -18 L62 -18 L26 8 L40 52 L0 26 L-40 52 L-26 8 L-62 -18 L-18 -18Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g>`}
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A');
 h+=poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)')+poly([[-RX,1,-600],[-RX+260,1,-600],[-RX+260,1,RZ],[-RX,1,RZ]],'url(#aoL)')+poly([[RX-260,1,-600],[RX,1,-600],[RX,1,RZ],[RX-260,1,RZ]],'url(#aoR)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([RUG.X+Math.cos(u)*700,2,RUG.Z+Math.sin(u)*320]);b.push([RUG.X+Math.cos(u)*620,3,RUG.Z+Math.sin(u)*270])}h+=poly(a,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#C9BEFF" stroke-width="6" stroke-dasharray="18 14"`)}
 return h}
function shadowOf(q,half,w){const [top]=GE.support(q.X,q.Z);const sp=P3(q.X,top+1,q.Z);const hgt=Math.max(0,q.Y-half-top);return `<ellipse cx="${sp[0]}" cy="${sp[1]}" rx="${w*sp[2]*clamp(1-hgt/700,.3,1)}" ry="${12*sp[2]}" fill="#000" opacity="${.26*clamp(1-hgt/600,.12,1)}"/>`}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 const ls=GE.shake(t,LAMP.X,LAMP.Z,{rad:1500,k:5,f:7,damp:2.2})*8;
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<g transform="rotate(${ls})"><path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/></g>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,820,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,820,170,SEAT,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')]);
 /* dolap (kavanozun yeri): darbede sarsılır */
 {const j=GE.shake(t,CAB.X,CAB.Z,{rad:500,k:2,f:26,damp:8})*3+(POKES.some(p=>inR(t,p,p+.15))?2:0);
  r.push([z(CAB.Z-CAB.d/2),cub(CAB.X,CAB.Z,CAB.w,CAB.d,CAB.h,'#B07A4E','#E8A35A','#C98C52')+rectW(CAB.X-CAB.w/2+20,40,CAB.X-6,CAB.h-30,CAB.Z-CAB.d/2-1,'#F0B56E',`stroke="${INK}" stroke-width="4"`)+rectW(CAB.X+6,40,CAB.X+CAB.w/2-20,CAB.h-30,CAB.Z-CAB.d/2-1,'#F0B56E',`stroke="${INK}" stroke-width="4"`)+
   bill(CAB.X-26,330,CAB.Z-CAB.d/2-2,`<circle r="12" fill="#8A5A3A" stroke="${INK}" stroke-width="4"/>`)+bill(CAB.X+26,330,CAB.Z-CAB.d/2-2,`<circle r="12" fill="#8A5A3A" stroke="${INK}" stroke-width="4"/>`)+bill(CAB.X-130,CAB.h+j,CAB.Z,`<path d="M-30 0 q0 -60 30 -80 q30 20 30 80z" fill="#9BE15D" stroke="${INK}" stroke-width="6"/><rect x="-26" y="-6" width="52" height="30" rx="6" fill="#E85D9A" stroke="${INK}" stroke-width="6" transform="translate(0 6)"/>`)])}
 /* serbest/yerleştirilmiş/uçan nesneler (elde olmayanlar + sahibinin arkasındakiler) */
 if(t>=BW[0]-.2)r.push([z(BZ-60),GE.svg(CLAW,t)]);
 for(const id in GE.items){const ob=GE.items[id];const q=GE.pose(ob,t);if(id==='claw')continue;if(id==='ck'&&t<J1.t)continue;
  const own=ob.owner==='P'?track('P',t):(ob.owner==='T'?track('T',t):null);const behind=q.held&&own&&q.Z>own.Z+30;
  if(q.held&&!behind)continue;const half=ob.def.half;const w=ob.def.len*.5;
  r.push([z(q.Z)+.0004,(q.held?'':shadowOf(q,half,Math.min(110,w)))+GE.svg(ob,t)])}
 return r}
function heldLayer(t){let h='';for(const id in GE.items){const ob=GE.items[id];const q=GE.pose(ob,t);if(!q.held)continue;
  const own=ob.owner==='P'?track('P',t):(ob.owner==='T'?track('T',t):null);if(own&&q.Z>own.Z+30)continue;if(id==='ck')continue;
  if(id==='claw')continue;
  h+=GE.svg(ob,t);if(ob.g.front&&own){const pre=ob.owner==='P'?'Phand':'Thand';const hs=ob.g.hands===2?['L','R']:[ob.E('REACH')[2].hand];
   for(const hd of hs){const e=$(pre+hd);h+=`<circle cx="${e.getAttribute('cx')}" cy="${e.getAttribute('cy')}" r="${e.getAttribute('r')}" fill="${ob.owner==='P'?'#3EC7B6':'#FF9EC4'}" stroke="${INK}" stroke-width="${e.getAttribute('stroke-width')}"/>`}}}
 /* kedinin ağzındaki kurabiye */
 if(t>=CAT_L1[1])h+=GE.svg(CK,t);
 return h}
/* ---------- ışık ---------- */
function cone(top,rT,rB,yB){const a=P3(top[0]-rT,top[1],top[2]),b=P3(top[0]+rT,top[1],top[2]),c=P3(top[0]+rB,yB,top[2]),d=P3(top[0]-rB,yB,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function lightsSVG(t){let h='';const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".4"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/>`;
 const w=P3(-900,1320,RZ-6);h+=`<ellipse cx="${w[0]}" cy="${w[1]}" rx="${420*w[2]}" ry="${380*w[2]}" fill="url(#haloG)" opacity=".7"/>`;
 /* kavanoza vuran spot (kancası) */
 if(t<GRAB){const q=P3(JAR0[0],JAR0[1],JAR0[2]);h+=`<circle cx="${q[0]}" cy="${q[1]}" r="${170*q[2]}" fill="url(#haloG)" opacity="${.55+.1*Math.sin(t*3)}"/>`}
 for(let i=0;i<16;i++){const ph=((t*.06+RND2(i))%1);const X=-900+(RND2(i+3)-.5)*600,Y=1600-ph*1500,Z=2000+(RND2(i+9)-.5)*200;const pp=P3(X,Y,Z);if(Z-CAM.z>150)h+=`<circle cx="${pp[0]}" cy="${pp[1]}" r="${(3+RND2(i)*3)*pp[2]}" fill="#FFF3C4" opacity="${.55*Math.sin(ph*Math.PI)}"/>`}
 return h}
/* ---------- ekran yazıları / efektler ---------- */
function dizzy(t,o){if(!inR(t,FALL[1],16.9))return '';const ht=headTop(o,'T');const s=o.T.s;let h='';for(let i=0;i<4;i++){const a=t*5+i*1.57;h+=`<path transform="translate(${ht[0]+Math.cos(a)*110*s} ${ht[1]+20*s+Math.sin(a)*26*s}) scale(${s*1.2})" d="M0 -18 L5 -5 L18 -5 L8 3 L12 16 L0 8 L-12 16 L-8 3 L-18 -5 L-5 -5Z" fill="#FFE14D" stroke="${INK}" stroke-width="4"/>`}return h}
function crumbs(t,o){if(!inR(t,EAT[0],EAT[1]+.5)||!o.C.vis)return '';const c=catPos(t);let h='';for(let i=0;i<6;i++){const ph=((t*1.5+i/6)%1);const p=P3(c[0]-30+(RND2(i)-.5)*80,c[1]+40-ph*60,c[2]-45);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${6*p[2]}" fill="#D9963F" stroke="${INK}" stroke-width="2" opacity="${1-ph}"/>`}return h}
function overlay(t,o){let h='';
 for(const m of GE.impacts){if(m.e<70)continue;const p=P3(m.X,m.Y+40,m.Z);if(p[0]<0||p[0]>1080||p[1]<0||p[1]>1920)continue;const wds={box:'BAM!',jar:'TONK!',brm:'TAK!',ck:'TIK!'};const ob=GE.items[m.id];const w=wds[ob.type]||(ob.type==='broom'?'TAK!':'TAK!');
  h+=word(clamp(p[0],200,880),clamp(p[1]-90,400,1500),ob.type==='box'?'BAM!':(ob.type==='jar'?'TONK!':(ob.type==='cookie'?'TIK!':'TAK!')),(t-m.t)/0.55,'#FFFFFF',(m.t*97%10)-5,Math.min(115,60+m.e/7))}
 h+=word(540,560,'ÇAT!',(t-COLL)/0.8,'#FFE14D',-6,140);
 h+=word(540,520,'ÇIT!',(t-GRAB)/0.7,'#5FE3CF',5,110);
 h+=word(540,520,'BOİNG!',(t-PRESSB-.1)/0.9,'#FFD23F',-5,130);
 h+=word(540,600,'HAP!',(t-CAT_L1[1])/0.8,'#FFFFFF',6,140);
 for(const p of POKES)h+=word(620,460,'TOK!',(t-p)/0.45,'#FFFFFF',(p*31%10)-5,80);
 h+=dizzy(t,o)+crumbs(t,o);
 if(t>=ENDC){const k=back(ramp(t,ENDC,ENDC+.4));h+=`<g transform="translate(540 1700) scale(${k})"><rect x="-450" y="-58" width="900" height="112" rx="56" fill="#8E7CF0" stroke="${INK}" stroke-width="8"/><text y="19" font-size="46" text-anchor="middle" fill="#FFF">KURABİYE KİMİN HAKKIYDI?</text></g>`}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;TNOW_L=t;drawDog(d);drawCat(t,c);
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_*GE.handSquash('P',t,i.slice(-1));e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_*GE.handSquash('T',t,i.slice(-1));e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',P3(track('T',t).X,o._3.T.Y>=389&&o._3.T.Y<=391?390:0,track('T',t).Z)[1]+4);$('shT').style.display=(o.T.air&&!(o._3.T.Y>=389&&o._3.T.Y<=391))?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML=heldLayer(t);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.45,END));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
