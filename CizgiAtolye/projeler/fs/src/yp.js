/* ===================== YAPIŞTIRICI ===================== */
let TNOW=0,POSC=null;
const wt=(lb,pre)=>{const l=L.find(x=>x.lbl===lb);if(!l)return 0;const w=l.w.find(x=>x[2].toLowerCase().replace(/[^a-zçğıöşü]/g,'').startsWith(pre));return w?w[0]:l.s};
const END=D;
/* ---------- zaman ---------- */
const SPLAT=wt('P1','ay')-.12;
const GRAB=S('T2')+.1,PULL=[wt('T2','bir'),wt('T2','eyma')-.1],STUCKT=wt('T2','eyma')-.1;
const TRIP=E('B1')+.2,LANDB=S('B2')+.75;
const LICK=wt('P2','yalama')+.25;
const CATJ=[wt('T3','mırmır')-.45,wt('T3','mırmır')+.25],CHAIR=wt('T3','sandalye'),LAMP=wt('T3','lamba');
const ROCK=wt('T3','kocaman'),ROLL=[S('P3')-.1,E('P3')+.05],CRASH=E('P3')+.05;
const DWALK=[CRASH+.55,CRASH+1.45],READ=[CRASH+1.35,S('B3')+.9];
const GUN=wt('B3','bu')-.2,SPRAY=[E('B3')+.1,E('B3')+1.25],POP=E('B3')+1.25;
const CATRUN=[S('T4')-.2,S('T4')+.9],CATSTUCK=S('T4')+.9;
const DRIP2=E('T5')+.15;
const POFH=[SPLAT+.1,POP];
/* ---------- oda ---------- */
const RX=1300,RZ=2600,RY=1500;
const POF0=[220,1250];
const TUBEP=[-160,1020];
const PUD=[640,1060];
const SOFA={X:-450,Z:2350};
/* küme (yumak) */
function rollDX(t){if(t<ROLL[0])return 0;if(t<CRASH)return 600*easeIn(ramp(t,ROLL[0],CRASH));return 600}
function rollAng(t){if(inR(t,ROCK,ROLL[0]))return Math.sin((t-ROCK)*7)*9*ramp(t,ROCK,ROCK+.4);
 if(inR(t,ROLL[0],CRASH))return 360*easeIn(ramp(t,ROLL[0],CRASH));if(inR(t,CRASH,CRASH+.5))return 360-14*Math.sin((t-CRASH)/.5*Math.PI);return 0}
const CL=(t)=>[POF0[0]+rollDX(t),POF0[1]];
/* yörüngeler */
function track(k,t){const c=CL(t);let X,Z,Y=0,walk=0,rot=0;
 if(k==='P'){X=c[0];Z=c[1];if(t>=POP){X=POF0[0]+600;Y=hop(t,POP,POP+.5,140)}}
 if(k==='T'){const K=[[0,-260,1180,0],[GRAB-.05,-260,1180,0],[GRAB+.45,POF0[0]-360,1235,0]];[X,Z,Y]=seg(t,K);
  if(inR(t,PULL[0],STUCKT))X-=Math.abs(Math.sin((t-PULL[0])*2.2))*55;
  if(t>=STUCKT-.05){X=c[0]-290;Z=c[1]-10;Y=0}
  if(t>=POP){const u=ramp(t,POP,POP+.7);X=lerp(c[0]-290,260,easeOut(u));Z=lerp(c[1]-10,1050,u);Y=hop(t,POP,POP+.7,320)}
  walk=inR(t,GRAB-.05,GRAB+.45)?1:0}
 if(k==='B'){const K=[[0,1500,1050,0],[S('B1')-1.1,1500,1050,0],[S('B1')+.3,PUD[0]+260,1050,0],[TRIP,PUD[0]+120,1050,0],[LANDB,c[0]+300,c[1]-20,0]];[X,Z,Y]=seg(t,K);
  if(inR(t,TRIP,LANDB))Y=hop(t,TRIP,LANDB,380);
  if(t>=LANDB){X=c[0]+300;Z=c[1]-20;Y=0}
  if(t>=POP){const u=ramp(t,POP,POP+.7);X=lerp(c[0]+300,1080,easeOut(u));Z=lerp(c[1]-20,950,u);Y=hop(t,POP,POP+.7,280)}
  walk=inR(t,S('B1')-1.1,S('B1')+.3)||inR(t,E('B1')-.4,TRIP)?1:0}
 if(k==='D'){const K=[[0,560,1050,0],[S('P2')-.2,560,1050,0],[S('P2')+.5,c[0]+80,980,0]];[X,Z,Y]=seg(t,K);
  if(t>=S('P2')+.5&&t<POP){X=c[0]+70;Z=c[1]-250}
  if(t>=POP){const u=ramp(t,POP,POP+.6);X=lerp(c[0]+70,500,easeOut(u));Z=lerp(c[1]-250,800,u);Y=hop(t,POP,POP+.6,240)}
  walk=inR(t,S('P2')-.2,S('P2')+.5)?1:0}
 if(k==='N'){const K=[[0,-640,1600,0],[DWALK[0],-640,1600,0],[DWALK[1],TUBEP[0]-260,TUBEP[1]+20,0]];[X,Z,Y]=seg(t,K);walk=inR(t,DWALK[0],DWALK[1])?1:0}
 if(k==='C'){const K=[[0,SOFA.X+180,SOFA.Z-60,230],[CATJ[0],SOFA.X+180,SOFA.Z-60,230]];[X,Z,Y]=seg(t,K);
  if(inR(t,CATJ[0],CATJ[1])){const u=ramp(t,CATJ[0],CATJ[1]);X=lerp(SOFA.X+180,c[0],u);Z=lerp(SOFA.Z-60,c[1]+5,u);Y=lerp(230,400,u)+Math.sin(u*Math.PI)*420}
  if(t>=CATJ[1]&&t<POP){X=c[0];Z=c[1]+5;Y=400}
  if(t>=POP){const K2=[[POP,c[0],c[1]+5,400],[POP+.6,250,1350,0],[CATRUN[0],250,1350,0],[CATRUN[1]-.35,TUBEP[0]+150,TUBEP[1]+40,0],[CATRUN[1],TUBEP[0],TUBEP[1]-20,95]];[X,Z,Y]=seg(t,K2);
   if(inR(t,POP,POP+.6))Y+=hop(t,POP,POP+.6,380);if(inR(t,CATRUN[1]-.35,CATRUN[1]))Y+=hop(t,CATRUN[1]-.35,CATRUN[1],120);if(t>=CATRUN[1]){X=TUBEP[0];Z=TUBEP[1]-20;Y=95}}
  walk=inR(t,CATRUN[0],CATRUN[1]-.35)?1:0}
 return {X,Y,Z,walk,rot}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:150};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
const HW={P:230,T:170,B:190,D:140,N:150,C:100};
/* ---------- kamera ---------- */
const SH=[];const shot=(t,sp)=>SH.push({t,sp});
const WIDE={x:0,y:720,z:-1050,h:1000};
shot(0,{cam:{x:-40,y:520,z:-250,h:1120},push:120});
shot(S('P1')-.1,{keys:['P','T'],tight:1});
shot(SPLAT+.25,{keys:['P'],tight:1});
shot(S('T2')-.1,{keys:['T','P']});
shot(S('B1')-.15,{keys:['B','P'],pts:[[PUD[0],PUD[1]]]});
shot(TRIP-.05,{keys:['B','P','T']});
shot(S('P2')-.15,{keys:['P','D','T','B']});
shot(CATJ[0]-.2,{keys:['P','T','B','C']});
shot(ROCK-.1,{keys:['P','T','B','D'],extra:300});
shot(ROLL[0]-.05,{follow:1});
shot(CRASH-.05,{cam:{x:720,y:560,z:-300,h:1100},push:60});
shot(CRASH+.95,{keys:['N'],pts:[[TUBEP[0],TUBEP[1]]],tight:1});
shot(S('B3')-.15,{keys:['N'],pts:[[TUBEP[0],TUBEP[1]]],tight:1});
shot(SPRAY[0]-.1,{cam:{x:200,y:640,z:-700,h:1050},push:90});
shot(S('P4')-.15,{keys:['P','B','T','D'],extra:200});
shot(S('T4')-.25,{keys:['C','T'],pts:[[TUBEP[0],TUBEP[1]]]});
shot(S('T5')-.15,{keys:['T','C','P','B'],extra:40});
function fitCam(sp,tm){if(sp.cam)return sp.cam;const xs=[],zs=[];
 for(const k of sp.keys||[]){const w=track(k,tm);xs.push(w.X-HW[k],w.X+HW[k]);zs.push(w.Z)}
 for(const p of sp.pts||[]){xs.push(p[0]-150,p[0]+150);zs.push(p[1])}
 const x0=Math.min(...xs),x1=Math.max(...xs);const W=x1-x0+(sp.extra||0);const d=Math.max(W*1.1,sp.tight?820:1000);const z=Math.min(...zs)-d+100;const s=FOC/(Math.min(...zs)-z);const y=430;
 return {x:(x0+x1)/2,y,z,h:1440-y*s}}
const FC=[];
function camAt3(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j].t)i=j;const a=SH[i];const t1=SH[i+1]?SH[i+1].t:END;
 if(a.sp.follow){const c=CL(t);return {x:c[0]+60,y:500,z:c[1]-1250,h:1080}}
 if(!FC[i]){const tm=a.t+Math.min(1.2,(t1-a.t)/2);FC[i]=fitCam(a.sp,tm)}const c=FC[i];const u=easeIO(clamp((t-a.t)/Math.max(.5,t1-a.t)));
 return {x:c.x,y:c.y,z:c.z+(a.sp.push||50)*u,h:c.h}}
/* ---------- konum ---------- */
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;const p=P3(w.X,w.Y,w.Z),g=P3(w.X,0,w.Z);
  o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
const WP={TUBE:[TUBEP[0],60,TUBEP[1]],PUD:[PUD[0],0,PUD[1]],HEAD:null,WALL:[1300,500,1250]};
function faceOf(o,k){if(typeof k!=='string')return k;const f=o[k];if(f){const h=HGT[k]||200;return [f.x,f.y-h*.62*f.s]}
 if(k==='HEAD'){const f=o.P;return [f.x,f.y-HGT.P*1.0*f.s]}
 if(WP[k]){const p=P3(...WP[k]);return [p[0],p[1]]}if(k==='CAM')return [540,1050];return null}
function boxOf(o,k){const f=o[k];const h=HGT[k]*f.s,w=h*.5;return [f.x-w,f.y-h,f.x+w,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(inR(t,ROLL[0],CRASH+.6))return 'CAM';
 if(inR(t,DWALK[0],SPRAY[0])&&k!=='N')return 'N';
 if(inR(t,SPRAY[0],POP))return 'N';
 if(inR(t,CATRUN[0],CATSTUCK+.5)&&k!=='C')return 'C';
 if(k==='T'&&t>=S('T5')+.3)return 'CAM';
 if(inR(t,DRIP2-.2,END)&&k!=='P')return 'P';
 if(k==='P'&&inR(t,SPLAT-.4,SPLAT+.8))return 'HEAD';
 if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}
 return k==='P'?'T':'P'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,tilt=0,closed='smile',H={m:'rest'},sweat=false;
 const lk=lookFor('P',t);const tg=faceOf(o,lk);
 if(inR(t,S('P1'),SPLAT)){brow=-6;closed='flat';H={m:'dismiss'}}
 if(inR(t,SPLAT,POP)){H={m:'head'};brow=-8;closed='flat';sweat=true}
 if(inR(t,SPLAT,SPLAT+.6)||inR(t,LANDB-.1,LANDB+.5)||inR(t,LICK,LICK+.5)||inR(t,CRASH,CRASH+.8)||inR(t,POP,POP+.6))wide=true;
 if(inR(t,ROLL[0],CRASH)){wide=true;c.sy=1}
 if(inR(t,CRASH,CRASH+1.2)){eyes='dizzy'}
 if(inR(t,POP+.5,DRIP2)){closed='smile';brow=0;H=inR(t,S('P4'),E('P4'))?{m:'up'}:{m:'rest'};sweat=false}
 if(t>=DRIP2+.25){wide=true;closed='flat';H={m:'head'};brow=-10}
 if(eyes==='dizzy')eyes='open';
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.12)eyes='blink'}
 c.look=inR(t,CRASH,CRASH+1.2)?[Math.cos(t*14)*14,Math.sin(t*14)*10]:pupil(toW(c,[400,356]),tg,16);
 Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3+2)*1.2,sx:1,sy:1+.015*Math.sin(t*2.9+1),yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},alpha=1;
 const lk=lookFor('T',t);const tg=faceOf(o,lk);
 if(t<STUCKT){H={m:'point',tg:faceOf(o,t<S('T1')+2.5?'CAM':'P'),len:200}}
 if(inR(t,S('T1'),S('T1')+2.4))H={m:'up'};
 if(inR(t,GRAB+.4,STUCKT)){H={m:'point',tg:faceOf(o,'P'),len:150};c.rot=-8-Math.abs(Math.sin((t-PULL[0])*2.2))*6;brow=-10;closed='flat'}
 if(inR(t,STUCKT,POP)){H={m:'up'};wide=inR(t,STUCKT,STUCKT+.8);closed=inR(t,S('T3'),E('T3'))?'smile':'flat'}
 if(inR(t,ROLL[0],CRASH+.6)){wide=true;closed='flat'}
 if(t>=POP){H={m:'rest'};closed='smile'}
 if(inR(t,S('T4'),E('T4')))H={m:'point',tg:faceOf(o,'C'),len:180};
 if(t>=S('T5')+.3&&t<DRIP2){H={m:'cup'}}
 if(t>=DRIP2+.2){wide=true;closed='flat';H={m:'head'}}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.12)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha});return c}
/* ---------- FISTIK ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const stuck=inR(t,LICK,POP);
 const d={S:S_,px:f.x,py:f.y-130*S_,rot:stuck?Math.sin(t*9)*4:0,sy:1+.02*Math.sin(t*3),yaw:0,tail:Math.sin(t*(stuck?18:12))*22,earL:stuck?-15:0,earR:stuck?-15:0,eyes:'open',pup:[0,6],ps:stuck?.75:1,mouth:stuck?'O':'pant'};
 const tg=faceOf(o,stuck?'P':lookFor('D',t));if(tg){const dx=tg[0]-d.px,dy=tg[1]-(d.py-40*S_);const L_=Math.hypot(dx,dy)||1;d.pup=[dx/L_*11,dy/L_*9];d.yaw=clamp(dx/800,-1,1)*.35}
 if(t>=POP+.6&&t<DRIP2){d.eyes='happy';d.mouth='pant'}
 return d}
/* ---------- MIRMIR ---------- */
function CS(t,o){const f=o.C;const sleep=t<CATJ[0]-.3;const angry=t>=CATSTUCK||inR(t,CATJ[1],POP);
 return {x:f.x,y:f.y,sc:.5*f.s,pose:sleep?'loaf':'sit',yaw:0,tilt:angry?-8:0,eyes:sleep?'closed':(angry?'open':'open'),look:[0,4],mouth:'w',tail:Math.sin(t*(angry?9:2))*18,crown:false,lid:angry?.45:0,sy:1+.02*Math.sin(t*2)}}
/* ---------- BIDIK ---------- */
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tk=amp('B',t);
 const lk=lookFor('B',t);const tg=faceOf(o,lk);const ex=[f.x,f.y-262*s];let look=[0,0];if(tg){const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-170,-120,-150],[170,-120,150]];let mouth='smile',worry=false,wide=false,rot=0;
 if(inR(t,S('B1')-.3,TRIP))hands=[[-170,-120,-150],[200,-300,150]];
 if(inR(t,TRIP,LANDB)){hands=[[-220,-380,-150],[220,-380,150]];wide=true;mouth='wavy';rot=-(t-TRIP)/(LANDB-TRIP)*360}
 if(inR(t,LANDB,POP)){hands=[[-150,-300,-150],[-200,-200,150]];worry=true;mouth='flat'}
 if(inR(t,S('B2')+.9,E('B2'))){mouth='wavy'}
 if(inR(t,S('B3'),E('B3')+.3)){wide=true}
 if(inR(t,ROLL[0],CRASH+.6)){wide=true;mouth='wavy'}
 if(t>=POP+.6){hands=[[-200,-330,-150],[200,-330,150]];mouth='smile';worry=false}
 if(t>=DRIP2+.2){wide=true;mouth='flat'}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.12&&!wide)eyes='blink'}
 const st={look,eyes,wide,brow:wide?-10:0,worry,amp:tk,mouth,prop:t*(t<TRIP?10:3),hands,sweat:inR(t,LANDB,POP)};
 return {x:f.x,y:f.y,s,rot,sy:1+.012*Math.sin(t*2.3),svg:bidikSVG(st)}}
/* ---------- DİNO ---------- */
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const happy=t>=POP;
 const tg=faceOf(o,inR(t,READ[0],READ[1])?'TUBE':(inR(t,SPRAY[0]-.5,POP+.3)?'P':lookFor('N',t)));let look=[0,4];if(tg){const dx=tg[0]-f.x;look=[clamp(dx/40,-9,9),inR(t,READ[0],READ[1])?9:4]}
 const st={eyes:happy&&Math.sin(t*6)>.6?'happy':'open',look,mouth:happy||inR(t,GUN,POP)?'open':'smile',flash:false,arm:inR(t,GUN,POP)?-60:(f.walk?Math.sin(t*12)*20:0),tail:Math.sin(t*6)*12,rot:f.walk?Math.sin(t*12)*4:0};
 let extra='';
 if(t>=GUN&&t<POP+1.5){extra=`<g transform="translate(60 -120)"><path d="M0 -24 H110 Q130 -24 130 -6 V8 Q130 18 112 18 H40 L30 56 H8 L14 18 H0Z" fill="#4CC2FF" stroke="${INK}" stroke-width="7"/><rect x="40" y="-56" width="46" height="34" rx="10" fill="#FF8A3D" stroke="${INK}" stroke-width="6"/><rect x="128" y="-12" width="22" height="16" rx="4" fill="#FFD23F" stroke="${INK}" stroke-width="5"/></g>`}
 if(inR(t,DWALK[1]-.1,GUN)){extra=`<g transform="translate(40 -150) rotate(-20)">${tubeSVG(0)}</g>`}
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,extra+'</g>')}}
/* ---------- nesneler ---------- */
function tubeSVG(sq){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><path d="M-70 -40 L60 -46 Q80 -46 80 -26 V26 Q80 46 60 46 L-70 40 L-92 22 V-22Z" fill="#FFF4D6"/><rect x="78" y="-22" width="44" height="44" rx="8" fill="#E8413C"/><path d="M-60 -20 H50 V20 H-60Z" fill="#FFD23F" stroke-width="5"/><text x="-5" y="12" font-size="30" text-anchor="middle" fill="#B0182E" stroke="none">SÜPER</text></g>`}
function chairSVG(){return `<g stroke="${INK}" stroke-width="9" stroke-linejoin="round"><rect x="-110" y="-420" width="220" height="200" rx="20" fill="#E07A3C"/><rect x="-130" y="-230" width="260" height="50" rx="12" fill="#F29A5A"/><path d="M-110 -180 V0 M110 -180 V0 M-80 -180 V-10 M80 -180 V-10" fill="none" stroke-width="16"/></g>`}
function lampSVG(){return `<g stroke="${INK}" stroke-width="9" stroke-linejoin="round"><path d="M-90 -600 L90 -600 L130 -470 L-130 -470Z" fill="#FFD9A0"/><path d="M0 -470 V-20" stroke-width="14"/><ellipse cx="0" cy="-10" rx="80" ry="20" fill="#6A6F80"/></g>`}
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#F6E7C8"/>`;
 h+=poly([[-RX,RY,-600],[RX,RY,-600],[RX,RY,RZ],[-RX,RY,RZ]],'#FFF6E6');
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#A8DCC8')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#9AD3BE');
 h+=poly([[-RX,0,RZ],[RX,0,RZ],[RX,RY,RZ],[-RX,RY,RZ]],'#B9E6D4');
 for(let x=-1150;x<RX;x+=230)h+=line3([x,0,RZ-1],[x,RY,RZ-1],'#A6DCC6',30);
 for(let z=-500;z<RZ;z+=300){h+=line3([RX-1,0,z],[RX-1,RY,z],'#8CC9B2',10)}
 h+=poly([[-RX,0,RZ-2],[RX,0,RZ-2],[RX,110,RZ-2],[-RX,110,RZ-2]],'#FFFFFF',`stroke="${INK}" stroke-width="2"`);
 /* pencere */
 h+=poly([[300,650,RZ-3],[1000,650,RZ-3],[1000,1250,RZ-3],[300,1250,RZ-3]],'#FFFFFF',`stroke="${INK}" stroke-width="4"`)+poly([[330,680,RZ-4],[970,680,RZ-4],[970,1220,RZ-4],[330,1220,RZ-4]],'#9ED8FF');
 {const p=P3(820,1080,RZ-5);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${60*p[2]}" fill="#FFE14D"/>`;const q=P3(500+((t*15)%300),930,RZ-5);h+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${100*q[2]}" ry="${34*q[2]}" fill="#FFF"/>`}
 h+=line3([650,680,RZ-6],[650,1220,RZ-6],'#FFFFFF',16)+line3([330,950,RZ-6],[970,950,RZ-6],'#FFFFFF',16);
 /* tablo */
 h+=poly([[-1000,800,RZ-3],[-500,800,RZ-3],[-500,1200,RZ-3],[-1000,1200,RZ-3]],'#C28B3C',`stroke="${INK}" stroke-width="4"`)+poly([[-970,830,RZ-4],[-530,830,RZ-4],[-530,1170,RZ-4],[-970,1170,RZ-4]],'#FFE9B8');
 {const p=P3(-750,1000,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle r="110" fill="#5FE3CF" stroke="${INK}" stroke-width="8"/><circle cx="-36" cy="-14" r="16" fill="#1B1B1F"/><circle cx="36" cy="-14" r="16" fill="#1B1B1F"/><path d="M-40 34 Q0 64 40 34" fill="none" stroke="${INK}" stroke-width="8"/></g>`}
 /* zemin */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E3A86A');
 for(let x=-RX;x<=RX;x+=170)h+=line3([x,1,-600],[x,1,RZ],'#CF9258',5);
 /* halı */
 {const a=[];for(let i=0;i<40;i++){const u=i/40*6.283;a.push([60+Math.cos(u)*900,2,1350+Math.sin(u)*520])}h+=poly(a,'#FF9EC4',`stroke="${INK}" stroke-width="5"`);const b=[];for(let i=0;i<40;i++){const u=i/40*6.283;b.push([60+Math.cos(u)*700,3,1350+Math.sin(u)*380])}h+=poly(b,'#FFC4DC')}
 return h}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);const c=CL(t);
 /* kanepe */
 r.push([z(SOFA.Z+120),cub(SOFA.X,SOFA.Z+130,1100,140,520,'#7FA8F0','#6A93E0','#557CC8')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z,1100,320,230,'#9DBEF6','#7FA8F0','#6A93E0')]);
 for(const dx of [-600,600])r.push([z(SOFA.Z-5),cub(SOFA.X+dx,SOFA.Z-5,140,340,330,'#6A93E0','#7FA8F0','#557CC8')]);
 /* dino oyuncak blokları */
 if(true)for(const [x,zz,col,y0] of [[-860,1650,'#FF6B6B',0],[-860,1650,'#FFD23F',90],[-450,1700,'#5BC0FF',0]])r.push([z(zz),cub(x,zz,90,90,90,col,col,col,y0)]);
 /* yapışkan birikinti */
 if(t>=SPLAT-.2){const k=ramp(t,SPLAT-.2,SPLAT+.2);r.push([z(PUD[1]+60),bill(PUD[0],0,PUD[1],`<ellipse rx="${170*k}" ry="${45*k}" fill="#FFF4C2" stroke="${INK}" stroke-width="7"/><ellipse cx="-50" cy="-8" rx="${40*k}" ry="${10*k}" fill="#FFF" opacity=".8"/>`)])}
 /* tüp */
 {let tx,ty,tz,ang=0,show=true;
  if(t<STUCKT){show=false}else if(t<DWALK[1]-.1){const u=ramp(t,STUCKT,STUCKT+.45);tx=lerp(c[0]-200,TUBEP[0],u);tz=TUBEP[1];ty=Math.max(0,180*(1-u))+hop(t,STUCKT,STUCKT+.45,90)+30;ang=u*200}
  else if(t<POP+1.2)show=false;else{tx=TUBEP[0];tz=TUBEP[1];ty=30;ang=0}
  if(t>=POP+1.2&&t<CATRUN[1]-.3){tx=TUBEP[0];tz=TUBEP[1];ty=30}
  if(show){const sq=t>=CATSTUCK?Math.min(1,(t-CATSTUCK)/1.5):0;r.push([z(tz-10),bill(tx,ty,tz,`<g transform="rotate(${ang}) scale(${1+sq*.15} ${1-sq*.3})">${tubeSVG(sq)}</g>`,1.2)])}}
 /* sandalye */
 {const c0=[-950,1650];let X=c0[0],Y=0,Zz=c0[1],ang=0;
  if(t>=CHAIR){const u=ramp(t,CHAIR,CHAIR+.5);X=lerp(c0[0],c[0]-330,u);Zz=lerp(c0[1],c[1]+40,u);Y=lerp(0,320,u)+Math.sin(u*Math.PI)*300;ang=lerp(0,-40,u)}
  if(t>=POP){const u=ramp(t,POP,POP+.7);X=lerp(c[0]-330,450,u);Zz=lerp(c[1]+40,1750,u);Y=Math.max(0,lerp(320,0,u)+Math.sin(u*Math.PI)*350);ang=lerp(-40,-90,u)}
  if(t<CHAIR||t>=POP)r.push([z(Zz),bill(X,Y,Zz,`<g transform="rotate(${ang})">${chairSVG()}</g>`)]);else r.push([z(c[1]+40),{clu:1,svg:bill(X,Y,Zz,`<g transform="rotate(${ang})">${chairSVG()}</g>`)}])}
 /* lamba */
 {const c0=[1000,1950];let X=c0[0],Y=0,Zz=c0[1],ang=0;
  if(t>=LAMP){const u=ramp(t,LAMP,LAMP+.5);X=lerp(c0[0],c[0]+330,u);Zz=lerp(c0[1],c[1]+60,u);Y=lerp(0,260,u)+Math.sin(u*Math.PI)*300;ang=lerp(0,35,u)}
  if(t>=POP){const u=ramp(t,POP,POP+.7);X=lerp(c[0]+330,1100,u);Zz=lerp(c[1]+60,1800,u);Y=Math.max(0,lerp(260,0,u)+Math.sin(u*Math.PI)*300);ang=lerp(35,80,u)}
  const sv=bill(X,Y,Zz,`<g transform="rotate(${ang})">${lampSVG()}</g>`,.8);if(t<LAMP||t>=POP)r.push([z(Zz),sv]);else r.push([z(c[1]+60),{clu:1,svg:sv}])}
 return r}
/* yapışkan iplikler / damlalar */
function gooSVG(t,o){let h='';const blob=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.75}" fill="#FFF4C2" stroke="${INK}" stroke-width="${Math.max(2,r*.16)}"/><ellipse cx="${x-r*.3}" cy="${y-r*.25}" rx="${r*.3}" ry="${r*.15}" fill="#FFF"/>`;
 const P=o.P;if(!P.vis)return '';const ps=P.s;
 if(inR(t,SPLAT,POP)||t>=DRIP2+.15){h+=blob(P.x,P.y-HGT.P*.98*ps,56*ps);h+=`<path d="M${P.x-30*ps} ${P.y-HGT.P*.95*ps} q-6 40 0 ${60*ps+Math.sin(t*3)*10*ps}" stroke="#FFF4C2" stroke-width="${18*ps}" stroke-linecap="round" fill="none"/>`}
 if(inR(t,STUCKT,POP)){const T=o.T;h+=blob((P.x+T.x)/2+20*ps,P.y-180*ps,38*ps)}
 if(inR(t,LANDB,POP)){const B=o.B;h+=blob((P.x+B.x)/2-10*ps,P.y-220*ps,40*ps)}
 if(inR(t,LICK,POP)){const Dg=o.D;const mx=Dg.x,my=Dg.y-95*Dg.s;const px=P.x+40*ps,py=P.y-120*ps;h+=`<path d="M${mx} ${my} Q${(mx+px)/2} ${(my+py)/2+40*ps} ${px} ${py}" stroke="#FF6F91" stroke-width="${26*ps}" stroke-linecap="round" fill="none"/><path d="M${mx} ${my} Q${(mx+px)/2} ${(my+py)/2+40*ps} ${px} ${py}" stroke="${INK}" stroke-width="${32*ps}" stroke-linecap="round" fill="none" opacity="0"/>`+blob(px,py,22*ps)}
 return h}
function wetSVG(t,o){if(t<POP||t>=DRIP2+1)return '';let h='';const k=1-ramp(t,POP+6,POP+9);if(k<=0)return '';
 for(const kk of ['P','T','B','D']){const f=o[kk];if(!f.vis)continue;for(let i=0;i<3;i++){const ph=((t*.9+i*.37+kk.charCodeAt(0)*.1)%1);const x=f.x+(i-1)*HGT[kk]*.3*f.s;const y=f.y-HGT[kk]*(.7-ph*.6)*f.s;h+=`<path d="M${x} ${y-14*f.s} q${10*f.s} ${16*f.s} 0 ${22*f.s} q${-10*f.s} ${-6*f.s} 0 ${-22*f.s}Z" fill="#7FD3FF" stroke="${INK}" stroke-width="${3*f.s}" opacity="${k*(1-ph*.5)}"/>`}}
 return h}
/* su akışı */
function waterSVG(t,o){if(!inR(t,SPRAY[0],POP+.2))return '';const N=o.N;const gx=N.x+190*N.s*BASE.N,gy=N.y-130*N.s*BASE.N;const P=o.P;const tx=P.x,ty=P.y-200*P.s;let h='';
 const u=clamp((t-SPRAY[0])/.25);const ex=lerp(gx,tx,u),ey=lerp(gy,ty,u);
 h+=`<path d="M${gx} ${gy} Q${(gx+ex)/2} ${Math.min(gy,ey)-160} ${ex} ${ey}" stroke="#4CC2FF" stroke-width="30" fill="none" stroke-linecap="round" opacity=".9"/><path d="M${gx} ${gy} Q${(gx+ex)/2} ${Math.min(gy,ey)-160} ${ex} ${ey}" stroke="#C8EEFF" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 if(u>=1)for(let i=0;i<10;i++){const a=i/10*6.283+t*5;const r=60+((t*300+i*40)%120);h+=`<circle cx="${tx+Math.cos(a)*r}" cy="${ty+Math.sin(a)*r*.7}" r="10" fill="#7FD3FF" stroke="${INK}" stroke-width="3"/>`}
 return h}
/* ---------- overlay ---------- */
function stars(x,y,s,t){let h='';for(let i=0;i<5;i++){const a=t*5+i*1.256;h+=`<path transform="translate(${x+Math.cos(a)*170*s} ${y+Math.sin(a)*50*s}) scale(${s})" d="M0 -22 L6 -6 L22 -6 L9 4 L14 20 L0 10 L-14 20 L-9 4 L-22 -6 L-6 -6Z" fill="#FFE14D" stroke="${INK}" stroke-width="5"/>`}return h}
function overlay(t,o){let h='';
 if(inR(t,0,2.8)){const k=back(clamp(t/.4))*clamp((2.8-t)*3);h+=`<g transform="translate(540 1650) scale(${k})"><rect x="-470" y="-62" width="940" height="118" rx="59" fill="#FFD23F" stroke="${INK}" stroke-width="8"/><text y="15" font-size="40" text-anchor="middle" fill="#1B1B1F">DÜNYANIN EN GÜÇLÜ YAPIŞTIRICISI!</text></g>`}
 const P=o.P;
 h+=word(540,620,'ŞLAP!',(t-SPLAT)/1,'#FFF4C2',-6,120);
 h+=word(540,640,'ÇIT!',(t-STUCKT)/0.9,'#FF9EC4',6,120);
 h+=word(620,600,'YAPIŞ!',(t-LANDB)/0.9,'#C9A8FF',-5,110);
 h+=word(540,640,'ŞLURP!',(t-LICK)/0.9,'#FF6F91',4,110);
 h+=word(540,600,'BÜMMM!',(t-CRASH)/1.0,'#FF8A3D',-6,140);
 h+=word(540,600,'FIŞŞŞ!',(t-SPRAY[0]-.1)/1.0,'#4CC2FF',5,120);
 h+=word(540,620,'POP!',(t-POP)/0.9,'#FFFFFF',-4,160);
 h+=word(540,620,'MİYAAV!',(t-CATSTUCK)/1.0,'#FFB05C',5,110);
 h+=word(540,640,'ŞLAP!',(t-DRIP2-.2)/1.0,'#FFF4C2',-6,120);
 if(inR(t,DRIP2-.7,DRIP2)){const a=P3(TUBEP[0]+90,90,TUBEP[1]),b=P3(POF0[0]+600,HGT.P*.98,POF0[1]);const u=(t-DRIP2+.7)/.7;const x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u)-Math.sin(u*Math.PI)*420;h+=`<ellipse cx="${x}" cy="${y}" rx="26" ry="32" fill="#FFF4C2" stroke="${INK}" stroke-width="6"/>`}
 if(inR(t,CRASH,CRASH+1.3))h+=stars(P.x,P.y-HGT.P*1.05*P.s,P.s,t);
 if(inR(t,READ[0],READ[1])){const k=back(ramp(t,READ[0],READ[0]+.35))*clamp((READ[1]-t)*4);h+=`<g transform="translate(540 1500) scale(${k})"><rect x="-300" y="-120" width="600" height="230" rx="28" fill="#FFF4D6" stroke="${INK}" stroke-width="9"/><text y="-50" font-size="40" text-anchor="middle" fill="#B0182E">KULLANIM</text><circle cx="-130" cy="30" r="46" fill="#4CC2FF" stroke="${INK}" stroke-width="7"/><path d="M-130 -4 q22 30 0 52 q-22 -22 0 -52Z" fill="#C8EEFF"/><text x="-50" y="48" font-size="64" fill="#1B1B1F">=</text><text x="110" y="46" font-size="54" text-anchor="middle" fill="#2E9E4F">ÇÖZER</text></g>`}
 {const a=wt('T5','yorumlara');if(t>=a){const k=back(ramp(t,a,a+.4));h+=`<g transform="translate(540 1640) scale(${k})"><rect x="-400" y="-56" width="800" height="108" rx="54" fill="#FF3B5C" stroke="${INK}" stroke-width="8"/><text y="18" font-size="50" text-anchor="middle" fill="#FFF">KİME YAPIŞIR? YORUMA YAZ!</text></g>`}}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 $('world').setAttribute('transform','');
 $('bg').innerHTML=setBack(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);
 const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;drawDog(d);drawCat(t,c);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);
 $('shP').style.display=o.P.air?'none':'';$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=o.B.vis?`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*o.B.s}" ry="${20*o.B.s}" fill="url(#shadowG)" style="display:${o.B.air?'none':''}"/><g transform="translate(${b.x} ${b.y}) rotate(${b.rot} 0 ${-230*b.s}) scale(${b.s} ${b.s*b.sy})">${b.svg}</g>`:'';
 $('slotN').innerHTML=o.N.vis?`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${90*o.N.s}" ry="${14*o.N.s}" fill="url(#shadowG)"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`:'';
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis)$(vis[k]).style.display=o[k].vis?'':'none';
 /* Pıtır'ın elindeki tüp */
 if(t<STUCKT){const hx=+$('ThandR').getAttribute('cx'),hy=+$('ThandR').getAttribute('cy');$('flash').innerHTML=`<g transform="translate(${hx} ${hy}) rotate(${t<S('T1')+2.4?-60:-10}) scale(${q.S/TS_*.9})">${tubeSVG(0)}</g>`}else $('flash').innerHTML='';
 /* yumak dönüşü */
 const ang=rollAng(t);const inCl=(k)=>{if(k==='P')return t<POP;if(k==='T')return inR(t,STUCKT,POP);if(k==='B')return inR(t,LANDB,POP);if(k==='D')return inR(t,LICK,POP);if(k==='C')return inR(t,CATJ[1],POP);return false};
 const cc=[o.P.x,o.P.y-HGT.P*.5*o.P.s];const rot=`rotate(${ang.toFixed(2)} ${cc[0].toFixed(1)} ${cc[1].toFixed(1)})`;
 for(const k in vis)$(vis[k]).setAttribute('transform',inCl(k)&&ang!==0?rot:'');
 /* derinlik */
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');let s2=sv;if(typeof sv==='object'){s2=sv.svg;if(ang!==0)g.setAttribute('transform',rot)}g.innerHTML=s2;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('flashL').appendChild($('flash'));
 $('dark').innerHTML=`<g transform="${ang!==0?rot:''}">${gooSVG(t,o)}</g>`+wetSVG(t,o)+waterSVG(t,o);
 $('glow').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);
 $('fade').setAttribute('opacity',0);
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
