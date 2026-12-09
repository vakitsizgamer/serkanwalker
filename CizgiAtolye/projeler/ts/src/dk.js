/* ===================== DOKTOR POFİ: KARINDAKİ ÇALAR SAAT ===================== */
let TNOW=0,POSC=null;
const wt=(lb,pre)=>{const l=L.find(x=>x.lbl===lb);if(!l)return 0;const w=l.w.find(x=>x[2].toLowerCase().replace(/[^a-zçğıöşü]/g,'').startsWith(pre));return w?w[0]:l.s};
const END=D;
/* ---------- zaman ---------- */
const RECOIL=wt('P1','ay')-.08;
const BIN=[S('B1')-1.2,S('B1')+.2];                /* Bıdık uçarak gelir */
const FIRE=wt('B2','çek')+.15;
const FLY=[FIRE+.1,FIRE+.9];                        /* eşyalar uçar */
const TWZ=wt('P3','cımbız');const PULLC=wt('P3','yakal')-.15;const STOPC=E('P3')+.35;
const REV=E('P4')+.15,REVF=[REV+.35,REV+1.15];
const RING=(t)=>t<STOPC;
const FAST=(t)=>inR(t,S('T2')+.3,PULLC)?2:1;
/* ---------- oda ---------- */
const RX=1200,RZ=2400,RY=1450;
const BED={X:-330,Z:1500,w:720,d:380,h:230};
const TABLE={X:420,Z:1850};
const CAB={X:880,Z:2150,h:560};
/* ---------- yörüngeler ---------- */
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='T'){X=BED.X;Z=BED.Z-40;Y=BED.h;if(RING(t)){Y+=Math.abs(Math.sin(t*(FAST(t)>1?26:15)))*(FAST(t)>1?26:14)}}
 if(k==='P'){const K=[[0,110,1250,0],[RECOIL,110,1250,0],[RECOIL+.5,230,1170,0],[TWZ-.3,230,1170,0],[TWZ+.4,20,1260,0]];[X,Z,Y]=seg(t,K);
  if(inR(t,RECOIL,RECOIL+.5))Y=hop(t,RECOIL,RECOIL+.5,150);
  if(inR(t,TWZ-.3,TWZ+.4))Y=Math.abs(Math.sin((t-TWZ+.3)*13))*22;
  walk=0}
 if(k==='B'){X=640;Z=1300;Y=0;if(t<BIN[1]){const u=ramp(t,BIN[0],BIN[1]);X=lerp(1300,640,u);Y=lerp(900,0,easeOut(u))+hop(t,BIN[0],BIN[1],120)}}
 if(k==='D'){X=-520;Z=1000;Y=0;if(RING(t)&&Math.sin(t*3.3)>.6)Y=hop(t%1,0,.4,40)}
 if(k==='C'){X=CAB.X;Z=CAB.Z-60;Y=CAB.h;if(t>=REVF[0]){const u=ramp(t,REVF[0],REVF[1]);X=lerp(CAB.X,640,u);Z=lerp(CAB.Z-60,1295,u);Y=lerp(CAB.h,470*.82,u)+Math.sin(u*Math.PI)*380}}
 if(k==='N'){X=-700;Z=2050;Y=0;if(t>=REVF[0]+.15){const u=ramp(t,REVF[0]+.15,REVF[1]+.15);X=lerp(-700,460,u);Z=lerp(2050,1260,u);Y=lerp(0,60,u)+Math.sin(u*Math.PI)*520}}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:150};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
const HW={P:230,T:170,B:190,D:140,N:150,C:100};
/* ---------- kamera ---------- */
const SH=[];const shot=(t,sp)=>SH.push({t,sp});
shot(0,{keys:['T','P'],tight:1,push:90});
shot(S('P1')-.1,{keys:['P','T'],tight:1});
shot(RECOIL-.05,{keys:['P','T'],extra:180});
shot(BIN[0]-.1,{keys:['B','P']});
shot(S('P2')-.15,{keys:['P','B']});
shot(S('B2')-.15,{keys:['B','P'],tight:1});
shot(FIRE-.1,{keys:['B','P','T'],pts:[[TABLE.X,TABLE.Z]],extra:150});
shot(S('T2')-.15,{keys:['B','P'],tight:1});
shot(wt('T2','ayy')-.15,{keys:['T','P'],tight:1});
shot(S('B3')-.15,{keys:['B'],tight:1});
shot(S('P3')-.15,{keys:['P','T'],tight:1});
shot(S('T3')-.15,{keys:['T','P'],tight:1});
shot(S('P4')-.15,{keys:['P','T']});
shot(REV-.05,{keys:['B'],pts:[[CAB.X,CAB.Z]],extra:100});
shot(S('B4')-.15,{keys:['B','N'],tight:1});
shot(S('T4')-.15,{keys:['T','P','D'],tight:1});
function fitCam(sp,tm){if(sp.cam)return sp.cam;const xs=[],zs=[];
 for(const k of sp.keys||[]){const w=track(k,tm);xs.push(w.X-HW[k],w.X+HW[k]);zs.push(w.Z)}
 for(const p of sp.pts||[]){xs.push(p[0]-150,p[0]+150);zs.push(p[1])}
 const x0=Math.min(...xs),x1=Math.max(...xs);const W=x1-x0+(sp.extra||0);const d=Math.max(W*1.1,sp.tight?820:1000);const zmin=Math.min(...zs);const z=zmin-d+100;const s=FOC/(zmin-z);const y=470;
 return {x:(x0+x1)/2,y,z,h:1440-y*s}}
const FC=[];
function camAt3(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j].t)i=j;const a=SH[i];const t1=SH[i+1]?SH[i+1].t:END;
 if(!FC[i]){const tm=a.t+Math.min(1.2,(t1-a.t)/2);FC[i]=fitCam(a.sp,tm)}const c=FC[i];const u=easeIO(clamp((t-a.t)/Math.max(.5,t1-a.t)));
 return {x:c.x,y:c.y,z:c.z+(a.sp.push||50)*u,h:c.h}}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;const p=P3(w.X,w.Y,w.Z),g=P3(w.X,(k==='T'?BED.h:(k==='C'&&t<REVF[0]?CAB.h:0)),w.Z);
  o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:(k==='T'?w.Y>BED.h+5:(k==='C'?false:w.Y>5)),walk:w.walk}}
 return o}
const WP={BELLY:null,TRAY:[TABLE.X,330,TABLE.Z],CLOCK:null};
function faceOf(o,k){if(typeof k!=='string')return k;const f=o[k];if(f){const h=HGT[k]||200;return [f.x,f.y-h*.62*f.s]}
 if(k==='BELLY'){const f=o.T;return [f.x,f.y-HGT.T*.3*f.s]}
 if(WP[k]){const p=P3(...WP[k]);return [p[0],p[1]]}if(k==='CAM')return [540,1050];return null}
function boxOf(o,k){const f=o[k];const h=HGT[k]*f.s,w=h*.5;return [f.x-w,f.y-h,f.x+w,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(inR(t,FIRE,FLY[1]+.3)&&k!=='B')return 'B';
 if(inR(t,REV,S('B4'))&&k!=='B')return 'B';
 if(k==='P'&&inR(t,TWZ,STOPC))return 'BELLY';
 if(k==='T'&&t>=S('T4')+.2)return 'CAM';
 if(k==='B'&&inR(t,S('B2'),FIRE+.2))return 'T';
 if(l){if(l.who===k)return k==='P'?'T':(k==='B'?'P':'P');return l.who}
 return k==='P'?'T':'P'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,tilt=0,closed='smile',H={m:'rest'},sweat=false;
 const lk=lookFor('P',t);const tg=faceOf(o,lk);
 if(inR(t,0,RECOIL))H={m:'point',tg:faceOf(o,'BELLY'),len:230};
 if(inR(t,RECOIL,RECOIL+1.6)){wide=true;H={m:'head'};closed='flat';brow=-8;c.rot=Math.sin((t-RECOIL)*30)*3*(1-ramp(t,RECOIL,RECOIL+1.6))}
 if(inR(t,S('P2'),E('P2'))){brow=-10;closed='flat';lid=.35;H={m:'hips'}}
 if(inR(t,FIRE,FLY[1]+.4))wide=true;
 if(inR(t,TWZ,STOPC))H={m:'point',tg:faceOf(o,'BELLY'),len:180};
 if(inR(t,S('P4'),E('P4'))){lid=.45;closed='flat';H={m:'shrug'}}
 if(inR(t,REVF[0],S('B4')+.5)){wide=true;closed='flat'}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.12)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const r=RING(t);const fr=FAST(t)>1?44:30;const v=r?Math.sin(t*fr):0;
 const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:r?Math.sin(t*fr*.5)*3:Math.sin(t*1.3)*1.2,sx:1+v*.05,sy:1-v*.05,yaw:0,glint:true};
 let eyes='open',wide=r&&!inR(t,S('T2'),E('T2')),lid=0,brow=r?-8:0,closed=r?'flat':'smile',H={m:'rest'},alpha=1;
 const lk=lookFor('T',t);const tg=faceOf(o,lk);
 if(inR(t,S('T1'),E('T1')))H={m:'cup'};
 if(inR(t,S('T2'),E('T2'))){closed='smile';wide=false;brow=0;H={m:'point',tg:faceOf(o,'B'),len:200}}
 if(inR(t,wt('T2','ayy')-.1,E('T2')))H={m:'cup'};
 if(inR(t,TWZ+.3,PULLC+.2)){closed='flat';wide=true}
 if(inR(t,STOPC,E('T3')+.4)){wide=false;closed='smile';brow=0;H={m:'point',tg:faceOf(o,'P'),len:180}}
 if(inR(t,E('T3')+.6,END))H={m:'point',tg:toW(c,[560,520]),len:120};
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.12)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha});return c}
/* ---------- FISTIK ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const bark=RING(t)&&Math.sin(t*3.3)>.6;
 const d={S:S_,px:f.x,py:f.y-130*S_,rot:bark?Math.sin(t*25)*4:0,sy:1+.02*Math.sin(t*3),yaw:.25,tail:Math.sin(t*(bark?20:10))*22,earL:bark?-15:0,earR:bark?-15:0,eyes:'open',pup:[10,-4],ps:1,mouth:bark&&Math.sin(t*14)>0?'O':'pant'};
 const tg=faceOf(o,inR(t,REV,S('B4')+1)?'B':'T');if(tg){const dx=tg[0]-d.px,dy=tg[1]-(d.py-40*S_);const L_=Math.hypot(dx,dy)||1;d.pup=[dx/L_*11,dy/L_*9];d.yaw=clamp(dx/800,-1,1)*.35}
 if(!RING(t))d.eyes=t>=STOPC+.3&&t<REV?'happy':'open';
 return d}
/* ---------- MIRMIR ---------- */
function CS(t,o){const f=o.C;const sleep=t<REV;const fl=inR(t,REVF[0],REVF[1]);
 return {x:f.x,y:f.y,sc:.5*f.s,pose:sleep?'loaf':'sit',yaw:0,tilt:fl?Math.sin(t*20)*20:(t>=REVF[1]?-6:0),eyes:sleep?'closed':'open',look:[0,4],mouth:'w',tail:Math.sin(t*(sleep?2:8))*16,crown:false,lid:t>=REVF[1]?.5:0,sy:1+.02*Math.sin(t*2)}}
/* ---------- BIDIK ---------- */
function magnetSVG(on){return `<g stroke="${INK}" stroke-width="9" stroke-linejoin="round"><path d="M-70 -90 A90 90 0 0 0 -70 90 L-20 90 L-20 50 L-70 50 A50 50 0 0 1 -70 -50 L-20 -50 L-20 -90Z" fill="#E8413C"/><rect x="-20" y="-90" width="44" height="40" fill="#D9DDE6"/><rect x="-20" y="50" width="44" height="40" fill="#D9DDE6"/>${on?`<path d="M40 -70 q30 70 0 140 M70 -90 q40 90 0 180" fill="none" stroke="#5BC0FF" stroke-width="8" opacity=".8"/>`:''}</g>`}
function stethSVG(){return `<g fill="none" stroke-linecap="round"><path d="M-80 0 Q-80 120 0 130 Q80 120 80 0" stroke="${INK}" stroke-width="22"/><path d="M-80 0 Q-80 120 0 130 Q80 120 80 0" stroke="#4A5BD9" stroke-width="12"/><path d="M0 130 V190" stroke="${INK}" stroke-width="22"/><path d="M0 130 V190" stroke="#4A5BD9" stroke-width="12"/><circle cx="0" cy="210" r="28" fill="#C9CED8" stroke="${INK}" stroke-width="8"/></g>`}
function mirrorSVG(){return `<g><rect x="-150" y="-14" width="300" height="28" rx="12" fill="#F2F2F6" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-46" r="46" fill="#CFE9FF" stroke="${INK}" stroke-width="8"/><circle cx="0" cy="-46" r="16" fill="#1B1B1F"/><ellipse cx="-16" cy="-62" rx="12" ry="7" fill="#FFF"/></g>`}
function traySVG(){return `<g><ellipse rx="170" ry="34" fill="#D9DDE6" stroke="${INK}" stroke-width="9"/><ellipse rx="130" ry="20" fill="#EEF1F6"/></g>`}
function clockSVG(r){const sh=r?Math.sin(TNOW*60)*6:0;return `<g transform="rotate(${sh})" stroke="${INK}" stroke-width="8"><circle cx="-46" cy="-62" r="24" fill="#FFD23F"/><circle cx="46" cy="-62" r="24" fill="#FFD23F"/><circle r="70" fill="#FF7EB6"/><circle r="52" fill="#FFF"/><path d="M0 0 V-34 M0 0 H24" stroke-width="7"/><path d="M-40 70 L-52 92 M40 70 L52 92" stroke-width="9"/></g>`}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tk=amp('B',t);
 const lk=lookFor('B',t);const tg=faceOf(o,lk);const ex=[f.x,f.y-262*s];let look=[0,0];if(tg){const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-100,-175,-150],[70,-170,150]];let front=t>=BIN[1]&&t<REV+.35;let mouth='smile',worry=false,wide=false,sy=1+.012*Math.sin(t*2.3);
 if(t<BIN[1])hands=[[-220,-380,-150],[220,-380,150]];
 if(inR(t,FIRE,FLY[1]+.3))wide=true;
 if(inR(t,FLY[1],REV)){worry=true;mouth=inR(t,S('T2'),E('T2'))?'flat':'wavy'}
 if(t>=REV+.35)front=false;
 if(inR(t,REVF[1]-.1,END)){sy=.8;worry=true;mouth='wavy';hands=[[-210,-140,-150],[210,-140,150]]}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.12&&!wide)eyes='blink'}
 const held=front?`<g transform="translate(-15 -172)"><rect x="-110" y="-16" width="200" height="32" rx="14" fill="#5A6070" stroke="${INK}" stroke-width="8"/><g transform="translate(-175 -10) scale(-.95 .95)">${magnetSVG(inR(t,FIRE-.05,FLY[1])||inR(t,REV,REV+.4))}</g></g>`:'';
 const st={look,eyes,wide,brow:wide?-10:0,worry,amp:tk,mouth,prop:t*(t<BIN[1]+.3?30:3),hands,sweat:inR(t,FLY[1],REV),front,held};
 let svg=bidikSVG(st);let extra='';
 if(inR(t,FLY[1],REV+.35)){extra+=`<g transform="translate(0 -560) rotate(-8)">${traySVG()}</g><g transform="translate(95 -430) rotate(20) scale(.6)">${mirrorSVG().replace('<rect','<rect opacity="0"')}</g><g transform="translate(0 -200) scale(.8)">${stethSVG()}</g>`}
 svg=svg.replace(/<\/g>$/,extra+'</g>');
 return {x:f.x,y:f.y,s,rot:0,sy,svg}}
/* ---------- DİNO ---------- */
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const fl=inR(t,REVF[0]+.15,REVF[1]+.15);const on=t>=REVF[1]+.15;
 const tg=faceOf(o,on?'CAM':'P');let look=[0,4];if(tg){look=[clamp((tg[0]-f.x)/40,-9,9),4]}
 const st={eyes:on&&Math.sin(t*5)>.5?'happy':'open',look,mouth:fl||on?'open':'smile',flash:false,arm:fl?-120:(on?-90:0),tail:Math.sin(t*6)*12,rot:fl?Math.sin(t*18)*25:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- set ---------- */
function wallTiles(x0,x1,z,y1){let h='';for(let x=x0;x<x1;x+=120)h+=line3([x,0,z],[x,y1,z],'#CFE9E2',3);for(let y=120;y<y1;y+=120)h+=line3([x0,y,z],[x1,y,z],'#CFE9E2',3);return h}
function setBack(t){let h='';const WALL='#C8EDE4',WALL2='#BCE6DC',TILE='#EAF8F4';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#DDF3EE"/>`;
 h+=poly([[-RX,RY,-600],[RX,RY,-600],[RX,RY,RZ],[-RX,RY,RZ]],'#FAFDFC');
 for(const z of [400,1200,2000])h+=poly([[-260,RY-1,z],[260,RY-1,z],[260,RY-1,z+260],[-260,RY-1,z+260]],'#FFFFFF',`stroke="#D8E4E1" stroke-width="4"`);
 /* yan duvarlar */
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],WALL2)+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],WALL2);
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,520,RZ],[-RX,520,-600]],TILE)+poly([[RX,0,-600],[RX,0,RZ],[RX,520,RZ],[RX,520,-600]],TILE);
 for(let z=-500;z<RZ;z+=120){h+=line3([-RX+1,0,z],[-RX+1,520,z],'#CFE9E2',3)+line3([RX-1,0,z],[RX-1,520,z],'#CFE9E2',3)}
 h+=line3([-RX+1,520,-600],[-RX+1,520,RZ],'#5FB3C8',22)+line3([RX-1,520,-600],[RX-1,520,RZ],'#5FB3C8',22);
 /* arka duvar */
 h+=poly([[-RX,0,RZ],[RX,0,RZ],[RX,RY,RZ],[-RX,RY,RZ]],WALL);
 h+=poly([[-RX,0,RZ-1],[RX,0,RZ-1],[RX,520,RZ-1],[-RX,520,RZ-1]],TILE)+wallTiles(-RX,RX,RZ-2,520);
 h+=line3([-RX,520,RZ-3],[RX,520,RZ-3],'#5FB3C8',22);
 /* ışık yumuşaklığı */
 {const p=P3(0,1250,RZ-4);h+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${1300*p[2]}" ry="${600*p[2]}" fill="#FFFFFF" opacity=".35"/>`}
 /* röntgen ışık kutusu */
 h+=poly([[-1080,700,RZ-4],[-620,700,RZ-4],[-620,1180,RZ-4],[-1080,1180,RZ-4]],'#DDE3EA',`stroke="${INK}" stroke-width="4"`)+poly([[-1050,730,RZ-5],[-650,730,RZ-5],[-650,1110,RZ-5],[-1050,1110,RZ-5]],'#1E2A3A');
 {const p=P3(-850,920,RZ-6);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" fill="none" stroke="#BFD6EA" stroke-width="10" stroke-linecap="round" opacity=".9"><circle cx="0" cy="-120" r="44"/><path d="M0 -76 V120"/>${[-40,0,40,80].map(y=>`<path d="M-10 ${y} Q-110 ${y-10} -120 ${y+40} M10 ${y} Q110 ${y-10} 120 ${y+40}"/>`).join('')}</g><text x="${p[0]}" y="${p[1]+150*p[2]}" font-size="${34*p[2]}" text-anchor="middle" fill="#1B1B1F">RÖNTGEN</text>`}
 /* kalp monitörü */
 h+=poly([[-480,820,RZ-4],[-180,820,RZ-4],[-180,1060,RZ-4],[-480,1060,RZ-4]],'#2A3340',`stroke="${INK}" stroke-width="5"`);
 {const a=P3(-460,940,RZ-5),b=P3(-200,940,RZ-5);const w=b[0]-a[0];const ph=(t*.6)%1;let d=`M${a[0]} ${a[1]}`;for(let i=0;i<=40;i++){const u=i/40;const q=((u-ph)%1+1)%1;const y=q>.45&&q<.5?-60:(q>=.5&&q<.55?40:(q>=.55&&q<.6?-20:0));d+=` L${a[0]+w*u} ${a[1]+y*a[2]}`}
  h+=`<path d="${d}" fill="none" stroke="#3DFF8A" stroke-width="${6*a[2]}"/><text x="${b[0]-10*a[2]}" y="${b[1]+90*a[2]}" font-size="${40*a[2]}" text-anchor="end" fill="#3DFF8A">${RING(t)?'120':'72'}</text>`}
 /* göz tablosu */
 h+=poly([[60,700,RZ-4],[330,700,RZ-4],[330,1180,RZ-4],[60,1180,RZ-4]],'#FFFFFF',`stroke="${INK}" stroke-width="4"`);
 {const p=P3(195,940,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" fill="#1B1B1F" text-anchor="middle"><text y="-140" font-size="100">E</text><text y="-40" font-size="64">F P</text><text y="30" font-size="44">T O Z</text><text y="86" font-size="32">L P E D</text><text y="132" font-size="24" fill="#E8413C">P E C F D</text></g>`}
 /* tabela */
 {const p=P3(-280,1300,RZ-4);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><rect x="-230" y="-60" width="460" height="120" rx="16" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/><path d="M-190 -24 h24 v-24 h24 v24 h24 v24 h-24 v24 h-24 v-24 h-24z" fill="#E8413C"/><text x="40" y="-4" font-size="46" text-anchor="middle" fill="#2E8FA8">DOKTOR</text><text x="40" y="40" font-size="30" text-anchor="middle" fill="#1B1B1F">MUAYENE</text></g>`}
 /* saat */
 {const p=P3(560,1300,RZ-4);const a=t*.5;h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle r="70" fill="#FFF" stroke="${INK}" stroke-width="8"/><path d="M0 0 L${Math.sin(a)*40} ${-Math.cos(a)*40} M0 0 L${Math.sin(a*12)*55} ${-Math.cos(a*12)*55}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`}
 /* pencere */
 h+=poly([[450,700,RZ-4],[1050,700,RZ-4],[1050,1180,RZ-4],[450,1180,RZ-4]],'#FFFFFF',`stroke="${INK}" stroke-width="4"`)+poly([[480,730,RZ-5],[1020,730,RZ-5],[1020,1150,RZ-5],[480,1150,RZ-5]],'#A8DBFF');
 h+=poly([[480,730,RZ-6],[1020,730,RZ-6],[1020,840,RZ-6],[480,840,RZ-6]],'#C9E9FF');
 {const a=[];for(let i=0;i<=20;i++){const x=480+i*27;a.push([x,800+Math.sin(i*.6)*40,RZ-6])}a.push([1020,730,RZ-6]);a.push([480,730,RZ-6]);}
 h+=poly([[480,730,RZ-6],[1020,730,RZ-6],[1020,820,RZ-6],[750,870,RZ-6],[480,820,RZ-6]],'#8FD47A');
 {const p=P3(900,1080,RZ-7);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${45*p[2]}" fill="#FFE14D"/>`}
 h+=line3([750,730,RZ-7],[750,1150,RZ-7],'#FFFFFF',14);
 /* zemin: dama karo */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#F4FAFB');
 for(let z=-600,i=0;z<RZ;z+=200,i++)for(let x=-RX,j=0;x<RX;x+=200,j++)if((i+j)%2)h+=poly([[x,0,z],[x+200,0,z],[x+200,0,z+200],[x,0,z+200]],'#D6ECF2');
 /* köşe gölgeleri */
 h+=poly([[-RX,0,RZ],[RX,0,RZ],[RX,0,RZ-120],[-RX,0,RZ-120]],'#9FC7CF',`opacity=".25"`);
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX+110,0,RZ],[-RX+110,0,-600]],'#9FC7CF',`opacity=".2"`)+poly([[RX,0,-600],[RX,0,RZ],[RX-110,0,RZ],[RX-110,0,-600]],'#9FC7CF',`opacity=".2"`);
 return h}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 /* muayene masası: metal ayaklar + yastık */
 {const {X,Z,w,d,h}=BED;let g='';for(const dx of [-w/2+40,w/2-40])for(const dz of [-d/2+30,d/2-30])g+=line3([X+dx,0,Z+dz],[X+dx,h-40,Z+dz],'#8E9AA8',22)+line3([X+dx,0,Z+dz],[X+dx,h-40,Z+dz],INK,0);
  g+=line3([X-w/2+40,70,Z-d/2+30],[X+w/2-40,70,Z-d/2+30],'#8E9AA8',14);
  g+=cub(X,Z,w,d,40,'#6EC6D6','#58B3C4','#4AA0B0',h-40)+cub(X,Z,w-60,d-20,6,'#FFFFFF','#FFFFFF','#F0F0F0',h);
  g+=cub(X-w/2+70,Z+10,120,d-40,60,'#7FD3E0','#6EC6D6','#58B3C4',h);r.push([z(Z),g])}
 /* tekerlekli tepsi arabası */
 {let g='';for(const dx of [-120,120])for(const dz of [-90,90])g+=line3([TABLE.X+dx,20,TABLE.Z+dz],[TABLE.X+dx,280,TABLE.Z+dz],'#8E9AA8',16);
  g+=cub(TABLE.X,TABLE.Z,300,220,16,'#E4E9F0','#C9CED8','#B4BAC6',280)+cub(TABLE.X,TABLE.Z,300,220,12,'#E4E9F0','#C9CED8','#B4BAC6',90);
  for(const dx of [-120,120])for(const dz of [-90,90]){const p=P3(TABLE.X+dx,12,TABLE.Z+dz);g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${14*p[2]}" fill="#3A3F4A"/>`}
  g+=bill(TABLE.X+90,300,TABLE.Z,`<rect x="-26" y="-60" width="52" height="60" rx="8" fill="#FFF" stroke="${INK}" stroke-width="6"/><rect x="-26" y="-44" width="52" height="16" fill="#5FB3C8"/>`);
  r.push([z(TABLE.Z),g]);
  if(t<FLY[0])r.push([z(TABLE.Z-1),bill(TABLE.X-40,300,TABLE.Z,`<g transform="scale(.7)">${traySVG()}</g>`)])}
 /* ilaç dolabı */
 {const C=CAB;let g=cub(C.X,C.Z,420,300,C.h,'#FFFFFF','#EEF4F7','#D8E2E8');
  g+=bill(C.X,C.h/2,C.Z-151,`<g stroke="${INK}" stroke-width="6"><rect x="-190" y="-${C.h/2-20}" width="180" height="${C.h-60}" rx="8" fill="#D6F0FA"/><rect x="10" y="-${C.h/2-20}" width="180" height="${C.h-60}" rx="8" fill="#D6F0FA"/><path d="M-190 -40 H-10 M10 -40 H190 M-190 100 H-10 M10 100 H190" stroke-width="5"/>${[[-150,-80,'#FF8FA3'],[-90,-80,'#FFD23F'],[60,-80,'#7FD3E0'],[130,-80,'#9BE15D'],[-140,60,'#C9A8FF'],[80,60,'#FF8FA3']].map(([x,y,c])=>`<rect x="${x-16}" y="${y-36}" width="32" height="36" rx="6" fill="${c}" stroke-width="4"/>`).join('')}<path d="M-14 -10 V20 M14 -10 V20" stroke-width="7"/></g>`);
  r.push([z(C.Z),g])}
 /* saksı bitkisi */
 {const X=-1030,Z=1700;r.push([z(Z),cub(X,Z,160,160,150,'#E07A3C','#C96A30','#B05A26')+bill(X,150,Z,`<g stroke="${INK}" stroke-width="6">${[-50,0,50,-25,25].map((x,i)=>`<ellipse cx="${x}" cy="${-60-i*25}" rx="34" ry="70" fill="${i%2?'#5DBB63':'#4CAF50'}" transform="rotate(${x*.6} ${x} ${-60-i*25})"/>`).join('')}</g>`)])}
 /* dino oyuncakları */
 for(const [x,zz,col,y0] of [[-860,2150,'#FF6B6B',0],[-860,2150,'#FFD23F',90],[-560,2200,'#5BC0FF',0]])r.push([z(zz),cub(x,zz,90,90,90,col,col,col,y0)]);
 return r}
/* Pofi'nin doktor eşyaları (çizilen Pofi üstüne) */
function pofiGear(t,o,p){$('Pmirror').style.display=t<FLY[0]?'':'none';$('Psteth').style.display=t<FLY[0]?'':'none';return '';let h='';const sc=p.S;const yaw=p.yaw||0;
 if(t<FLY[0]){const m=toW(p,[400+yaw*120,215]);h+=`<g transform="translate(${m[0]} ${m[1]}) rotate(${p.rot}) scale(${sc})">${mirrorSVG()}</g>`}
 if(t<FLY[0]){const s0=toW(p,[400+yaw*100,500]);h+=`<g transform="translate(${s0[0]} ${s0[1]}) rotate(${p.rot}) scale(${sc*.9})">${stethSVG()}</g>`}
 return h}
/* uçan eşyalar */
function flyers(t,o,p){if(!inR(t,FLY[0],FLY[1]))return '';let h='';const B=o.B;const bh=[B.x,B.y-330*B.s];
 const src=[[toW(p,[385,205]),mirrorSVG(),p.S*.8],[toW(p,[400,600]),stethSVG(),p.S*.8],[P3(TABLE.X,305,TABLE.Z),traySVG(),P3(TABLE.X,305,TABLE.Z)[2]*.8]];
 src.forEach(([a,svg,sc],i)=>{const t0=FLY[0]+i*.12;const u=easeIn(clamp((t-t0)/(FLY[1]-t0-.05)));const x=lerp(a[0],bh[0],u),y=lerp(a[1],bh[1]-i*40*B.s,u)-Math.sin(u*Math.PI)*120;h+=`<g transform="translate(${x} ${y}) rotate(${u*360*(i%2?1:-1)}) scale(${lerp(sc,B.s*.9,u)})">${svg}</g>`});
 return h}
function fallers(t,o){if(!inR(t,REV,REV+1.2))return '';const B=o.B;const u=(t-REV)/1.2;let h='';
 [[traySVG(),-260,-560],[stethSVG(),220,-330],[mirrorSVG(),-120,-300]].forEach(([svg,dx,dy],i)=>{const x=B.x+(dx*(1+u*1.2))*B.s,y=B.y+dy*B.s+(u*u*900-u*300)*B.s;h+=`<g transform="translate(${x} ${y}) rotate(${u*540*(i%2?1:-1)}) scale(${B.s*.9})" opacity="${1-ramp(u,.7,1)}">${svg}</g>`});
 return h}
function bellyFX(t,o,q){let h='';if(!o.T.vis)return h;const c=toW(q,[400,560]);const sc=q.S;
 if(RING(t)&&t<PULLC){const fr=FAST(t)>1?44:30;const k=(Math.sin(t*fr)+1)/2;h+=`<circle cx="${c[0]}" cy="${c[1]}" r="${(60+k*16)*sc}" fill="#FF7EB6" opacity="${.18+k*.15}"/>`;
  for(const sd of [-1,1])for(let i=0;i<2;i++)h+=`<path d="M${c[0]+sd*(230+i*40)*sc} ${c[1]-50*sc} q${sd*30*sc} ${50*sc} 0 ${100*sc}" fill="none" stroke="${INK}" stroke-width="${7*sc}" stroke-linecap="round" opacity="${.4+k*.5}"/>`}
 if(inR(t,TWZ+.3,END)){const P=o.P;const hx=+$('PhandL').getAttribute('cx'),hy=+$('PhandL').getAttribute('cy');const ps=P.s;
  const mouth=toW(q,[400,480]);let tg;if(t<PULLC)tg=mouth;else{const u=easeOut(ramp(t,PULLC,PULLC+.5));tg=[lerp(mouth[0],hx-40*ps,u),lerp(mouth[1],hy-300*ps,u)]}
  const dx=tg[0]-hx,dy=tg[1]-hy,Ln=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx)*180/Math.PI;const len=Math.min(Ln,170*ps);const tip=[hx+dx/Ln*len,hy+dy/Ln*len];
  const keep=t<E('T3')+.6;
  if(keep){h+=`<g transform="translate(${hx} ${hy}) rotate(${ang})"><path d="M0 -5 L${len} -3 M0 5 L${len} 3" stroke="${INK}" stroke-width="${14*ps}" stroke-linecap="round"/><path d="M0 -5 L${len} -3 M0 5 L${len} 3" stroke="#C9CED8" stroke-width="${7*ps}" stroke-linecap="round"/></g>`;
   if(t>=PULLC)h+=`<g transform="translate(${tip[0]} ${tip[1]-34*ps}) scale(${ps*.6})">${clockSVG(RING(t))}</g>`}
  else{const T=o.T;h+=`<g transform="translate(${T.x+150*T.s} ${T.y-80*T.s}) scale(${T.s*.75})">${clockSVG(false)}</g>`}}
 return h}
/* ---------- overlay ---------- */
function overlay(t,o){let h='';
 if(RING(t)&&!inR(t,RECOIL-.1,RECOIL+1.1)&&!inR(t,FIRE-.1,FLY[1]+1)&&!inR(t,PULLC-.2,PULLC+.9)){const fr=FAST(t)>1?1.4:2.6;const ph=(t%fr)/fr;if(ph<.45)h+=word(540+Math.sin(t*50)*6,640,'DIRRRR!',ph/.45,'#FF7EB6',-5,120)}
 if(inR(t,0,2.6)){const k=back(clamp(t/.35))*clamp((2.6-t)*3);h+=`<g transform="translate(540 1650) scale(${k})"><rect x="-380" y="-62" width="760" height="118" rx="59" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/><text y="16" font-size="46" text-anchor="middle" fill="#E8413C">ACİL VAKA!</text></g>`}
 h+=word(540,600,'ÇIIINN!',(t-RECOIL)/1.0,'#FFE14D',-6,130);
 h+=word(540,600,'VIIIZZ!',(t-FIRE)/0.9,'#5BC0FF',5,120);
 h+=word(560,560,'KLANG!',(t-FLY[1]+.05)/0.9,'#C9CED8',-6,130);
 h+=word(540,620,'ÇIT!',(t-PULLC-.15)/0.8,'#FFFFFF',4,120);
 h+=word(540,600,'VUUUM!',(t-REV-.2)/1.0,'#E8413C',-5,120);
 h+=word(560,620,'PAT! PAT!',(t-REVF[1]+.1)/1.0,'#FFE14D',5,110);
 {const a=wt('T4','yorumlara');if(t>=a){const k=back(ramp(t,a,a+.4));h+=`<g transform="translate(540 1640) scale(${k})"><rect x="-400" y="-56" width="800" height="108" rx="54" fill="#5B5BD6" stroke="${INK}" stroke-width="8"/><text y="18" font-size="48" text-anchor="middle" fill="#FFF">YENİ İCAT NE OLSUN? YAZ!</text></g>`}}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 $('world').setAttribute('transform','');$('bg').innerHTML=setBack(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);
 const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;drawDog(d);drawCat(t,c);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);
 $('shP').style.display=o.P.air?'none':'';$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=o.B.vis?`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*o.B.s}" ry="${20*o.B.s}" fill="url(#shadowG)" style="display:${o.B.air?'none':''}"/><g transform="translate(${b.x} ${b.y}) scale(${b.s} ${b.s*b.sy})">${b.svg}</g>`:'';
 $('slotN').innerHTML=o.N.vis?`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${90*o.N.s}" ry="${14*o.N.s}" fill="url(#shadowG)" style="display:${o._3.N.Y>5?'none':''}"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`:'';
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 $('flash').innerHTML=pofiGear(t,o,p);
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s+(k==='C'&&t>=REVF[1]?.002:0)+(k==='N'&&t>=REVF[1]?.001:0),$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 /* pofi eşyaları pofi'nin hemen üstünde */
 sc.insertBefore($('flash'),$('slotP').nextSibling);
 $('dark').innerHTML=bellyFX(t,o,q)+flyers(t,o,p)+fallers(t,o);
 $('glow').innerHTML='';$('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',0);
 drawCap(t)}
(function(){const P=$('Ppofi');const NSs='http://www.w3.org/2000/svg';const clip=P.querySelector('g[clip-path]');
 const coat=document.createElementNS(NSs,'g');coat.setAttribute('id','Pcoat');
 coat.innerHTML=`<g clip-path="url(#Pbclip)"><path d="M150 560 Q400 540 650 560 V700 H150Z" fill="#FFFFFF"/><path d="M150 560 Q400 540 650 560" fill="none" stroke="#D5DCE4" stroke-width="10"/><path d="M300 548 L400 650 L500 548" fill="#F0F3F7" stroke="#1B1B1F" stroke-width="9" stroke-linejoin="round"/><path d="M300 548 L400 650 L500 548" fill="none" stroke="#1B1B1F" stroke-width="9"/><rect x="470" y="590" width="70" height="50" rx="8" fill="#F0F3F7" stroke="#1B1B1F" stroke-width="7"/><rect x="482" y="566" width="12" height="36" rx="5" fill="#E8413C" stroke="#1B1B1F" stroke-width="4"/><rect x="502" y="572" width="12" height="30" rx="5" fill="#3B7FE0" stroke="#1B1B1F" stroke-width="4"/><path d="M150 560 Q400 540 650 560" fill="none" stroke="#1B1B1F" stroke-width="8"/></g>`;
 clip.after(coat);
 const st=document.createElementNS(NSs,'g');st.setAttribute('id','Psteth');
 st.innerHTML=`<path d="M262 548 Q300 600 330 610 M538 548 Q500 600 470 610" fill="none" stroke="#1B1B1F" stroke-width="20" stroke-linecap="round"/><path d="M262 548 Q300 600 330 610 M538 548 Q500 600 470 610" fill="none" stroke="#4A5BD9" stroke-width="10" stroke-linecap="round"/><path d="M330 610 Q400 640 470 610" fill="none" stroke="#1B1B1F" stroke-width="20"/><path d="M330 610 Q400 640 470 610" fill="none" stroke="#4A5BD9" stroke-width="10"/><circle cx="352" cy="625" r="20" fill="#C9CED8" stroke="#1B1B1F" stroke-width="7"/>`;
 coat.after(st);
 const mr=document.createElementNS(NSs,'g');mr.setAttribute('id','Pmirror');
 mr.innerHTML=`<path d="M215 300 Q400 150 585 300" fill="none" stroke="#1B1B1F" stroke-width="26" stroke-linecap="round"/><path d="M215 300 Q400 150 585 300" fill="none" stroke="#F2F2F6" stroke-width="14" stroke-linecap="round"/><circle cx="385" cy="205" r="38" fill="#CFE9FF" stroke="#1B1B1F" stroke-width="9"/><circle cx="385" cy="205" r="12" fill="#1B1B1F"/><ellipse cx="372" cy="192" rx="9" ry="5" fill="#FFF"/>`;
 P.appendChild(mr)})();
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
