/* ===================== MOTOR TESTİ: KUMANDA (GE grip/fizik/ortam doğrulaması) ===================== */
let TNOW=0,POSC=null;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
const TV={X:120,Y:1250,W:760,H:440},LAMP={X:1000,Z:1900},SOFA={X:-420,Z:2110},TBL={X:110,Z:1430,w:420,d:240,h:250},RUG={X:0,Z:1560};
/* ---- sahne nesneleri ---- */
GE.surfaces.push({id:'table',x0:TBL.X-TBL.w/2,x1:TBL.X+TBL.w/2,z0:TBL.Z-TBL.d/2,z1:TBL.Z+TBL.d/2,top:TBL.h});
const REM=GE.add({id:'r1',type:'remote',owner:'P',at:[40,TBL.h+12,1400],ang:0,ev:[
 [1.4,'REACH',{hand:'R',dur:.9}],[2.3,'GRASP'],
 [2.6,'MOVE',{keys:[[3.4,-190,215,1300,-22],[5.9,-190,215,1300,-22],[6.3,-250,300,1330,-60]]}],
 [3.9,'PRESS',{hand:'L',dur:.9}],
 [6.3,'RELEASE',{imp:[900,620,30],av:11}]]});
const PRESS=GE.pressT(REM),SCARE=6.15,REL=REM.tRel;
const FIN=REM.final;/* [t,X,Y,Z,A,g] — süreklilik: kumanda düştüğü yerde kalır */
const FLOOR1=(GE.impacts.find(m=>m.on==='floor')||{t:1e9}).t;const DOGHEAR=FLOOR1,CATHEAR=FLOOR1;
const DGO=[Math.max(8.2,REM.tSettle),Math.max(8.2,REM.tSettle)+1.4];
const DTG=[FIN[1]+70,1230];
/* ---- yörüngeler ---- */
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){X=-360;Z=1430;if(inR(t,SCARE+.08,SCARE+.45))Y=hop(t,SCARE+.08,SCARE+.45,70)}
 if(k==='T'||k==='B'){X=0;Z=-6000}
 if(k==='N'){X=-170;Z=2040;Y=190;if(inR(t,SCARE,SCARE+.6))Y+=Math.abs(Math.sin(t*14))*35}
 if(k==='C'){X=-650;Z=2040;Y=190}
 if(k==='D'){X=560;Z=1650;if(inR(t,DOGHEAR,DOGHEAR+.3))Y=hop(t,DOGHEAR,DOGHEAR+.3,45);
  if(t>=DGO[0]){const u=easeIO(ramp(t,DGO[0],DGO[1]));const W=[[560,1650],[560,1250],DTG];const s=u<.4?u/.4:(u-.4)/.6;const a=u<.4?W[0]:W[1],b=u<.4?W[1]:W[2];X=lerp(a[0],b[0],s);Z=lerp(a[1],b[1],s);walk=u<1?2:0}}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
/* ---- kamera: aksiyona göre ---- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
const CAMS=[
 [0,GE.frame([[-560,0,1500],[110,0,1430],[560,0,1650]],1500),60],
 [1.25,GE.frame([[-400,0,1430],[60,0,1400]],950),60],
 [2.1,fr(-150,1420,760,1500),40],
 [3.55,fr(-180,1520,1250),50],
 [SCARE-.05,fr(-320,1430,820),50],
 [REL+.12,fr(80,1480,1700),30,{prop:'r1',w:.25}],
 ...(CATHEAR<9?[[CATHEAR+.3,fr(-560,2040,820),40]]:[]),[CATHEAR+1.25,GE.frame([[FIN[1],0,FIN[3]],[560,0,1650]],900),40],
 [DGO[0]+.2,GE.frame([[-360,0,1430],[DTG[0],0,DTG[1]],[110,0,1430]],1300),60]];
CAMS.sort((a,b)=>a[0]-b[0]);
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 let x=a[1].x;if(a[3]&&a[3].prop){const o=GE.items[a[3].prop];x+=(GE.pose(o,t).X-GE.pose(o,a[0]).X)*a[3].w}
 return {x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h}}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*16))*18;
  const p=P3(w.X,yb,w.Z),g=P3(w.X,k==='N'||k==='C'?190:0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>5&&k!=='N'&&k!=='C',walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='TV')return wp(TV.X,TV.Y,RZ-3);if(k==='REM'){const q=GE.pose(REM,TNOW_L);return wp(q.X,q.Y,q.Z)}
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
let TNOW_L=0;
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(){return null}
/* ---- POFİ: beden + yüz koordinasyonu ---- */
const PS_=.9,TS_=.74;
function PS(t,o){TNOW_L=t;const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1,yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',sweat=false,look='TV';
 if(t>=.8)look='REM';if(inR(t,PRESS+.05,SCARE+.9))look='TV';if(t>=SCARE+.9)look='REM';if(t>=DGO[0])look='D';
 /* hazırlık → uzanma → kavrama → kaldırma */
 if(inR(t,1.1,1.4)){const k=Math.sin(ramp(t,1.1,1.4)*Math.PI);c.rot-=3*k;c.sy*=1+.03*k}
 if(inR(t,1.4,2.55)){const k=easeIO(ramp(t,1.4,2.3));c.rot+=9*k;c.sy*=1-.05*k;c.sx*=1+.03*k;lid=.15}
 if(inR(t,2.55,3.5)){const k=easeIO(ramp(t,2.55,3.4));c.rot+=9*(1-k);c.sy*=lerp(.95,1,k)+.04*Math.sin(k*Math.PI)}
 /* düğmeye basma: konsantrasyon */
 if(inR(t,3.9,PRESS+.05)){lid=.3;brow=-6;c.rot-=2}
 /* TV açıldı: mutluluk — gövde sallanır, yüz güler */
 if(inR(t,PRESS+.05,SCARE)){c.rot+=Math.sin((t-PRESS)*7)*3;c.sy*=1+.025*Math.abs(Math.sin((t-PRESS)*7));brow=-2}
 /* korku: gözler büyür, ağız açılır, gövde geri teper */
 if(inR(t,SCARE,SCARE+1.6)){wide=true;closed='flat';brow=-14;const u=t-SCARE;c.rot-=12*Math.exp(-u*3)*Math.cos(u*9);
  if(u<.08){c.sy*=1-.1*(u/.08);c.sx*=1+.08*(u/.08)}else if(u<.45){c.sy*=1.08;c.sx*=.94}else if(u<.8){const q=Math.exp(-(u-.45)*9)*Math.cos((u-.45)*26);c.sy*=1-.15*q;c.sx*=1+.11*q}}
 if(inR(t,SCARE+1.6,DGO[0])){closed='flat';lid=.35;sweat=true;brow=-8}
 if(t>=DGO[0]+.6){closed='smile';lid=.2}
 /* eller */
 let H={m:'rest'};
 if(inR(t,1.4,REL+.02)){const hh=GE.hands('P',t);H={m:'ik',L:hh.L||{w:[0,0],k:0},R:hh.R||{w:[0,0],k:0}}}
 if(inR(t,REL+.02,SCARE+1.4))H={m:'up'};
 if(inR(t,SCARE+1.6,DGO[0]))H={m:'head'};
 if(t>=DGO[0]+.6)H={m:'shrug'};
 const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
function TS(t,o){const f=o.T;return {S:TS_*f.s,px:f.x,py:f.y,rot:0,sx:1,sy:1,yaw:0,glint:true,eyes:'open',wide:false,lid:0,brow:0,closed:'smile',H:{m:'rest'},look:[0,0],alpha:1}}
function DS(t,o){const f=o.D;const S_=.56*f.s;const run=f.walk===2;const tg=t>=REL?(()=>{const q=GE.pose(REM,t);return wp(q.X,q.Y,q.Z)})():faceOf(o,'P');let dx=tg[0]-f.x;if(run)dx=(track('D',t+.05).X-track('D',t-.05).X)*20;
 const alert=t>=DOGHEAR&&t<DGO[0];return {S:S_,px:f.x,py:f.y-130*S_,rot:run?Math.sin(t*16)*5:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(t>=DGO[1]?16:8))*24,earL:alert?-15:0,earR:alert?15:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:inR(t,DOGHEAR,DOGHEAR+.6)?'open':(t>=DGO[1]?'pant':'w')}}
function CS(t,o){const f=o.C;const awake=t>=CATHEAR+.15;const q=GE.pose(REM,t);const tg=wp(q.X,q.Y,q.Z);
 return {x:f.x,y:f.y,sc:.8*f.s,pose:awake?'sit':'loaf',yaw:0,tilt:0,eyes:awake?'open':'closed',look:[clamp((tg[0]-f.x)/30,-10,10),4],mouth:inR(t,CATHEAR+.15,CATHEAR+.7)?'meow':'w',tail:Math.sin(t*(awake?5:2))*14,crown:false,lid:awake?.35:0,sy:1}}
function BS(t,o){return {x:-9999,y:0,s:.01,svg:''}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const ex=inR(t,SCARE,SCARE+1);const tg=faceOf(o,t<REL?'TV':'REM');
 const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`;
 const st={eyes:'open',look:[clamp((tg[0]-f.x)/40,-9,9),-4],mouth:ex||Math.sin(t*6)>.6?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,bowl+'</g>')}}
/* ---- SET ---- */
function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#CDEFE6"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#B4E0D5')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#ABDACE');
 for(let z=-500;z<RZ;z+=110){h+=poly([[-RX+1,320,z],[-RX+1,RY,z],[-RX+1,RY,z+55],[-RX+1,320,z+55]],'#C2E8DE')+poly([[RX-1,320,z],[RX-1,RY,z],[RX-1,RY,z+55],[RX-1,320,z+55]],'#B9E3D8')}
 h+=rectW(-RX,0,RX,RY,RZ,'#C4EBE1');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#D3F1E9');
 h+=rectW(-RX,0,RX,300,RZ-2,'#2F9E9B')+rectW(-RX,300,RX,330,RZ-3,'#55C2BC');
 h+=poly([[-RX+1,0,-600],[-RX+1,0,RZ],[-RX+1,300,RZ],[-RX+1,300,-600]],'#2A908D')+poly([[RX-1,0,-600],[RX-1,0,RZ],[RX-1,300,RZ],[RX-1,300,-600]],'#278783');
 h+=rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>'+rectW(-RX,40,RX,170,RZ-3.5,'url(#aoW)');
 /* perde: TV açılınca/korku anında hafif hareket */
 {const sw=Math.sin(t*1.3)*6+GE.shake(t,-1000,2150,{rad:3000,k:8,f:9,damp:2})*30;h+=poly([[-1180,600,RZ-4],[-880,600,RZ-4],[-880+sw,1900,RZ-4],[-1180,1900,RZ-4]],'#F7A27A',`stroke="${INK}" stroke-width="4"`)}
 h+=rectW(-1220,1880,-840,1920,RZ-5,'#8A5A3A');
 h+=rectW(760,1050,1080,1330,RZ-3,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+rectW(785,1075,1055,1305,RZ-4,'#2A1E5C');
 /* TV */
 h+=rectW(TV.X-TV.W/2-20,TV.Y-TV.H/2-20,TV.X+TV.W/2+20,TV.Y+TV.H/2+20,RZ-3,'#1B1B26',`stroke="${INK}" stroke-width="4"`);
 {const a=P3(TV.X-TV.W/2,TV.Y+TV.H/2,RZ-4),b=P3(TV.X+TV.W/2,TV.Y-TV.H/2,RZ-4);h+=`<svg x="${a[0]}" y="${a[1]}" width="${b[0]-a[0]}" height="${b[1]-a[1]}" viewBox="0 0 760 440" preserveAspectRatio="none">${tvSVG(t)}</svg>`}
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A');
 h+=poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)')+poly([[-RX,1,-600],[-RX+260,1,-600],[-RX+260,1,RZ],[-RX,1,RZ]],'url(#aoL)')+poly([[RX-260,1,-600],[RX,1,-600],[RX,1,RZ],[RX-260,1,RZ]],'url(#aoR)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([RUG.X+Math.cos(u)*760,2,RUG.Z+Math.sin(u)*330]);b.push([RUG.X+Math.cos(u)*680,3,RUG.Z+Math.sin(u)*280])}h+=poly(a,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#C9BEFF" stroke-width="6" stroke-dasharray="18 14"`)}
 return h}
const TVON=t=>t>=PRESS;
function tvSVG(t){if(!TVON(t))return `<rect width="760" height="440" fill="#14121E"/><path d="M60 40 L200 40 L80 160Z" fill="#FFF" opacity=".06"/>`;
 const k=clamp((t-PRESS)/.15);let g=`<rect width="760" height="440" fill="#2A1E5C"/>`;
 if(k<1)return g+`<rect y="${220-220*k}" width="760" height="${440*k}" fill="#FFFFFF" opacity="${1-k}"/>`;
 if(inR(t,SCARE,SCARE+.9)){const s=1+.15*Math.sin((t-SCARE)*40);return `<rect width="760" height="440" fill="#3A0A14"/><g transform="translate(380 230) scale(${s*(1+(t-SCARE)*.6)})"><circle r="150" fill="#6A1E3A" stroke="#1B1B26" stroke-width="8"/><ellipse cx="-55" cy="-30" rx="38" ry="46" fill="#FFE14D"/><ellipse cx="55" cy="-30" rx="38" ry="46" fill="#FFE14D"/><circle cx="-55" cy="-24" r="14" fill="#1B1B26"/><circle cx="55" cy="-24" r="14" fill="#1B1B26"/><path d="M-90 50 Q0 130 90 50 Z" fill="#1B1B26"/>${[-70,-40,-10,20,50].map(x=>`<path d="M${x} 54 l14 26 l14 -26z" fill="#FFF"/>`).join('')}</g><text x="380" y="420" font-size="70" text-anchor="middle" fill="#FF6B6B" font-family="sans-serif" font-weight="bold">BÖÖ!</text>`}
 g+=`<rect y="330" width="760" height="110" fill="#4A3A86"/>`;for(let i=0;i<12;i++)g+=`<circle cx="${RND2(i)*760}" cy="${RND2(i+9)*300}" r="2.5" fill="#FFF" opacity=".7"/>`;
 g+=`<text x="380" y="190" font-size="76" text-anchor="middle" fill="#FFD23F" stroke="#1B1B26" stroke-width="6" font-family="sans-serif" font-weight="bold">CANAVAR AVI</text><rect x="270" y="240" width="220" height="60" rx="14" fill="#5FE3CF"/><text x="380" y="282" font-size="34" text-anchor="middle" fill="#1B1B26" font-family="sans-serif" font-weight="bold">BAŞLA</text>`;
 return g}
function tableSVGs(t){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);const x0=TBL.X-TBL.w/2,x1=TBL.X+TBL.w/2,z0=TBL.Z-TBL.d/2,z1=TBL.Z+TBL.d/2;
 const legs=[[x0+30,z1-30],[x1-30,z1-30],[x0+30,z0+30],[x1-30,z0+30]];
 for(const [lx,lz] of legs)r.push([z(lz),cub(lx,lz,34,34,TBL.h-30,'#8A5A3A','#7A4C30','#6A4028')]);
 const jig=GE.shake(t,TBL.X,TBL.Z,{rad:400,k:3,f:30,damp:9})*4;
 r.push([z(z0+2),cub(TBL.X,TBL.Z,TBL.w,TBL.d,30,'#C98C52','#A86E3C','#8E5A30',TBL.h-30+jig)]);
 /* masa üstü: kupa ve kitaplar çarpmaya tepki verir */
 const cw=GE.shake(t,250,1400,{rad:300,k:2.5,f:24,damp:6});
 r.push([z(1400),bill(250,TBL.h+Math.max(0,cw)*10,1400,`<g transform="rotate(${cw*22} 0 0)"><path d="M-34 0 L-30 -70 H30 L34 0Z" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/><path d="M30 -54 q34 6 0 34" fill="none" stroke="${INK}" stroke-width="7"/><path d="M-28 -60 H28" stroke="#E8413C" stroke-width="10"/></g>`)]);
 const bw=GE.shake(t,-40,1470,{rad:300,k:2,f:20,damp:7});
 r.push([z(1470),bill(-40,TBL.h,1470,`<g transform="rotate(${bw*10} 0 0)"><rect x="-60" y="-26" width="120" height="26" rx="4" fill="#5BC0FF" stroke="${INK}" stroke-width="6"/><rect x="-52" y="-50" width="104" height="24" rx="4" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g>`)]);
 return r}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 const ls=GE.shake(t,LAMP.X,LAMP.Z,{rad:1500,k:6,f:7,damp:2.2})*8;const lt=P3(LAMP.X,950,LAMP.Z);
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<g transform="rotate(${ls})"><path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/></g>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 /* kanepe: oturanların ağırlığıyla minder çöküntüsü */
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,820,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,820,170,190,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+
  [[-170,2040],[-650,2040]].map(([x,zz])=>{const p=P3(x,189,zz);return `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${120*p[2]}" ry="${14*p[2]}" fill="#D9764A" opacity=".55"/>`}).join('')]);
 tableSVGs(t).forEach(x=>r.push(x));
 /* serbest kumanda (elde değilken) */
 const q=GE.pose(REM,t);if(!q.held){const [top]=GE.support(q.X,q.Z);const sp=P3(q.X,top+1,q.Z);const hgt=q.Y-REM.def.half-top;
  r.push([z(q.Z)+.0005,`<ellipse cx="${sp[0]}" cy="${sp[1]}" rx="${90*sp[2]*clamp(1-hgt/600,.3,1)}" ry="${12*sp[2]}" fill="#000" opacity="${.28*clamp(1-hgt/500,.15,1)}"/>`+GE.svg(REM,t)])}
 return r}
/* elde tutulan: nesne + önde kalan el (örtüşme doğru) */
function heldSVG(t,o){const q=GE.pose(REM,t);if(!q.held)return '';let h=GE.svg(REM,t);
 if(REM.g.front){const R=REM.E('REACH')[2].hand;const e=$('Phand'+R);h+=`<circle cx="${e.getAttribute('cx')}" cy="${e.getAttribute('cy')}" r="${e.getAttribute('r')}" fill="#3EC7B6" stroke="${INK}" stroke-width="${e.getAttribute('stroke-width')}"/>`;
  const P=REM.E('PRESS');if(P&&inR(t,P[0],P[0]+P[2].dur)){const L=P[2].hand;const e2=$('Phand'+L);h+=`<circle cx="${e2.getAttribute('cx')}" cy="${e2.getAttribute('cy')}" r="${e2.getAttribute('r')}" fill="#3EC7B6" stroke="${INK}" stroke-width="${e2.getAttribute('stroke-width')}"/>`}}
 return h}
/* ---- ışık ---- */
function cone(top,rT,rB,yB){const a=P3(top[0]-rT,top[1],top[2]),b=P3(top[0]+rT,top[1],top[2]),c=P3(top[0]+rB,yB,top[2]),d=P3(top[0]-rB,yB,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function pool(X,Z,r){const a=[];for(let i=0;i<30;i++){const u=i/30*6.283;const p=P3(X+Math.cos(u)*r,1,Z+Math.sin(u)*r*.6);a.push(p[0].toFixed(1)+','+p[1].toFixed(1))}return a.join(' ')}
function lightsSVG(t){let h='';{const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".4"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/>`}
 if(TVON(t)){const a=P3(TV.X,TV.Y,RZ-6);const sc=inR(t,SCARE,SCARE+.9);h+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${680*a[2]}" ry="${460*a[2]}" fill="${sc?'#FF4060':'url(#tvG)'}" opacity="${sc?.35+.2*Math.sin(t*40):.9}"/><polygon points="${pool(TV.X,RZ-300,650)}" fill="url(#tvG)" opacity=".5"/>`}
 return h}
/* ---- ekran yazıları ---- */
function overlay(t,o){let h='';
 h+=word(540,560,'KLİK!',(t-PRESS)/0.7,'#FFFFFF',-6,110);
 h+=word(540,520,'AAA!',(t-SCARE-.05)/0.9,'#FFE14D',6,150);
 for(const m of GE.impacts){if(m.e<60)continue;const p=P3(m.X,m.Y+40,m.Z);if(p[0]<0||p[0]>1080)continue;h+=word(clamp(p[0],200,880),clamp(p[1]-80,400,1500),m.on==='floor'?'TAK!':'TIK!',(t-m.t)/0.55,'#FFFFFF',(m.t*97%10)-5,Math.min(110,60+m.e/8))}
 if(o.D.vis&&o.D.x>40&&o.D.x<1040)h+=word(clamp(o.D.x,240,840),clamp(o.D.y-260*o.D.s,420,1500),'HAV!',(t-DOGHEAR-.05)/0.7,'#FFD23F',5,90);
 return h}
/* ---- çizim ---- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;TNOW_L=t;drawDog(d);drawCat(t,c);
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_*GE.handSquash('P',t,i.slice(-1));e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';
 const n=NS_(t,o);$('slotB').innerHTML='';
 $('slotN').innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML=heldSVG(t,o);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t);$('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.4,END));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
