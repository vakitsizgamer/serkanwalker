/* ===================== SESSİZ SİNEMA 2: FİL (diyalogsuz) ===================== */
let TNOW=0,POSC=null;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
/* ---------- zaman çizelgesi ---------- */
const A1=[3.0,6.0],BUB1=4.2,X1=5.3;
const A2=[6.2,9.4],BUB2=7.3,X2=8.4;
const A3=[9.6,12.6],BUB3=10.5,X3=11.6;
const SQ=[12.6,13.6],EGG=13.6,HOPOFF=[13.6,14.0];
const ALERT=14.45,CHASE=[14.9,18.9];
const WAKE=19.7,BUBC=20.3,DING=21.1;
const STARE=23.6,BUBS=24.0,HIDE=[24.7,25.7];
const CATW=[25.8,27.4],SLEEP=27.6,ENDC=27.5,OUTRO=29.4,CARD2=22.9;
/* ---------- mekân ---------- */
const TV={X:80,Y:1250,W:760,H:440},LAMP={X:-950,Z:1480},EGGP={X:-1150,Z:1420},CUSH={X:300,Z:2150,Y:1490},SOFA={X:-470,Z:2110};
const RUG={X:60,Z:1560};
/* ---------- Pıtır yolu ---------- */
const TPATH=[[0,80,1500],[13.6,80,1500],[14.0,240,1460],[CHASE[0],240,1460],[16.0,-200,1250],[17.4,560,1250],[18.9,80,1420],[HIDE[0],80,1420],[HIDE[1],-950,1545]];
function tXZ(t){const r=seg(t,TPATH.map(k=>[k[0],k[1],k[2],0]));return [r[0],r[1]]}
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){X=-650;Z=1750}
 if(k==='T'){[X,Z]=tXZ(t);
  if(inR(t,A1[0],A1[1]))Y=Math.abs(Math.sin((t-A1[0])*Math.PI*1.33))*70;
  if(inR(t,A3[0],A3[1])){Y=Math.abs(Math.sin((t-A3[0])*Math.PI*2.67))*55;X+=Math.sin((t-A3[0])*2.4)*90}
  
  walk=inR(t,HIDE[0],HIDE[1])?2:(inR(t,CHASE[0],CHASE[1])?1:0);if(inR(t,CHASE[0],CHASE[1]))Y=Math.abs(Math.sin((t-CHASE[0])*Math.PI*2))*28;
}
 if(k==='B'){X=860;Z=1980}
 if(k==='N'){X=-420;Z=1950;if(t>=19.3){const u=easeIO(ramp(t,19.3,20.9));X=lerp(-420,500,u);if(u<1)walk=1}if(inR(t,BUB1+.4,X1)||inR(t,DING,DING+1.2))Y=Math.abs(Math.sin(t*12))*40}
 if(k==='D'){X=560;Z=1500;
  if(inR(t,CHASE[0],18.6)){const tt=t-.7;if(tt<CHASE[0]){const u=ramp(t,CHASE[0],CHASE[0]+.7);const q=tXZ(CHASE[0]);X=lerp(560,q[0],u);Z=lerp(1500,q[1]+60,u)}else{const q=tXZ(tt);X=q[0];Z=q[1]+60}walk=1}
  else if(inR(t,18.6,19.8)){const q=tXZ(18.6-.7);const u=easeIO(ramp(t,18.6,19.8));X=lerp(q[0],560,u);Z=lerp(q[1]+60,1500,u);walk=1}
  if(inR(t,ALERT,CHASE[0]))Y=hop(t,ALERT,ALERT+.3,40)}
 if(k==='C'){X=CUSH.X;Z=CUSH.Z;Y=CUSH.Y+14;const J=CATW[0]+.55;
  if(inR(t,CATW[0],J)){const u=ramp(t,CATW[0],J);X=lerp(CUSH.X,150,u);Z=lerp(CUSH.Z,1900,u);Y=lerp(CUSH.Y+14,0,u*u)+Math.sin(u*Math.PI)*220}
  if(t>=J){const u=easeIO(ramp(t,J,CATW[1]));X=lerp(150,EGGP.X,u);Z=lerp(1900,EGGP.Z,u);Y=u<1?Math.abs(Math.sin(t*9))*14:0;walk=u<1?1:0}}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
const CAMS=[
 [0,fr(80,1500,760),60],
 [2.2,fr(120,1760,2050),80],
 [3.4,fr(-240,1620,1250),50],
 [6.1,fr(420,1700,1300),50],
 [9.5,fr(250,1600,1200),50],
 [12.5,fr(80,1500,800),90],
 [13.95,fr(100,1750,1650),40],
 [14.8,fr(60,1420,1250),30,{k:'T',w:.75}],
 [19.3,fr(260,2150,900,3030),70],
 [21.6,fr(130,1720,2100),60],
 [23.5,fr(190,1700,1300,1660),50],
 [24.55,fr(-300,1650,1500),40,{k:'T',w:.35}],
 [25.9,fr(-420,1520,1400),40,{k:'C',w:.45}],
 [27.3,fr(-760,1520,1350),70]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 let x=a[1].x;if(a[3]){const f=a[3];x+=(track(f.k,t).X-track(f.k,a[0]).X)*f.w}
 const c={x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 if(t<.9){const k=easeIO(t/.9);c.z+=380*(1-k);c.x+=60*(1-k);c.h-=260*(1-k)}
 let sh=0;if(inR(t,A1[0]+.3,A1[1])){const u=((t-A1[0])%.75);sh=Math.exp(-u*14)*14}if(inR(t,EGG,EGG+1))sh=18*(1-(t-EGG));c.x+=Math.sin(t*83)*sh;c.h+=Math.cos(t*71)*sh*.8;
 return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(w.walk===2?16:10)))*(w.walk===2?22:14);
  const p=P3(w.X,yb,w.Z),g=P3(w.X,0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];if(k==='TV')return wp(TV.X,TV.Y,RZ-3);if(k==='EGG')return wp(EGGP.X,30,EGGP.Z);
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(){return null}
function vx(k,t){return track(k,t+.05).X-track(k,t-.05).X}
function lookFor(k,t){
 if(inR(t,SQ[0],EGG+.9))return k==='T'?'CAM':'T';
 if(inR(t,WAKE,STARE)&&k!=='C')return t<DING+.3?'C':(k==='T'?'C':'C');
 if(inR(t,STARE-.7,HIDE[1])&&k!=='C')return k==='T'?(t<STARE+.7?'CAM':'C'):'T';
 if(t>=HIDE[1])return k==='P'?'C':'C';
 if(k==='T')return t<A1[0]?'CAM':(inR(t,A1[0],A2[0])?'P':inR(t,A2[0],A3[0])?'B':'D');
 return 'T'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function post(k,t,c){let sx=1,sy=1;
 if(k==='T'){for(const [A,w] of [[A1,1.33]])if(inR(t,A[0],A[1])){const ph=(t-A[0])*Math.PI*w;const q=1-Math.abs(Math.sin(ph));sy*=1+.09*Math.abs(Math.cos(ph))*(1-Math.pow(q,6))-.17*Math.pow(q,6);sx*=1-.06*Math.abs(Math.cos(ph))*(1-Math.pow(q,6))+.13*Math.pow(q,6)}
  if(inR(t,HOPOFF[0],HOPOFF[0]+.2)){sy*=1.12;sx*=.92}
  if(inR(t,HOPOFF[1],HOPOFF[1]+.35)){const q=Math.exp(-(t-HOPOFF[1])*9)*Math.cos((t-HOPOFF[1])*26);sy*=1-.17*q;sx*=1+.13*q}
  for(const T0 of [CHASE[1],HIDE[1]])if(inR(t,T0,T0+.35)){const q=Math.exp(-(t-T0)*9)*Math.cos((t-T0)*24);c.rot+=q*-8*Math.sign(track('T',T0-.1).X-track('T',T0-.3).X)}}
 if(k==='P'&&inR(t,EGG,EGG+.5)){const q=Math.exp(-(t-EGG)*8);sy*=1-.08*q;sx*=1+.06*q;c.rot-=q*6}
 const w=track(k,t);if(w.walk){const ph=Math.abs(Math.sin(t*(w.walk===2?16:10)));sy*=1-.06*(1-ph);sx*=1+.04*(1-ph)}
 c.sx*=sx;c.sy*=sy}
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},sweat=false;const tg=faceOf(o,lookFor('P',t));
 if(inR(t,BUB1-.5,X1)){H={m:'chin'};lid=.25;brow=-4}
 if(inR(t,X1,X1+.8)){H={m:'shrug'};closed='flat'}
 if(inR(t,EGG,EGG+1.2)){wide=true;H={m:'head'};closed='flat';lid=0;brow=-10}
 if(inR(t,CHASE[0],CHASE[1])){H={m:'chin'};lid=.3;closed='smile';brow=-3}
 if(inR(t,DING,DING+2.2)){H={m:'up'};closed='smile'}
 if(inR(t,HIDE[0],END)){H={m:'shrug'};lid=.3;closed='flat'}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 post('P',t,c);c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
const shake=(t,x)=>inR(t,x,x+.65)?Math.sin((t-x)*34)*.45*(1-(t-x)/.65):null;
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(t<2.2){H={m:'holdUp'};lid=.2}
 if(inR(t,2.2,A1[0])){H={m:'hide'};lid=.3}
 if(inR(t,A1[0],A1[1])){H={m:'hips'};brow=-8;lid=.2;closed='flat'}
 if(inR(t,A2[0],A2[1])){const ph=(t-A2[0])*5.2;H={m:'point',tg:[f.x+Math.sin(ph)*260*f.s,f.y-40*f.s+Math.cos(ph*2)*30*f.s],len:300};c.rot=Math.sin(ph)*8;lid=.15}
 if(inR(t,A3[0],A3[1])){H={m:'wave2'};c.rot=Math.sin((t-A3[0])*5)*10;brow=-4;closed='open'}
 if(inR(t,SQ[0],SQ[1])){const k=easeOut(ramp(t,SQ[0],SQ[1]));c.sx=1+.2*k;c.sy=1+.1*k;H={m:'hips'};brow=-6;closed='flat';lid=.1}
 if(inR(t,EGG,EGG+.9)){wide=true;closed='open';H={m:'up'};const q=Math.sin((t-EGG)*60)*(1-(t-EGG)/.9);c.rot=q*4;c.sy=1.12;c.sx=.92}
 if(inR(t,EGG+.9,ALERT)){H={m:'hips'};closed='smile';lid=.25}
 if(inR(t,ALERT,CHASE[0])){closed='smile';H={m:'up'}}
 if(inR(t,CHASE[0],CHASE[1])){closed='smile';H={m:'wave2'};c.rot=Math.sin(t*8)*6;lid=.2}
 if(inR(t,CHASE[1],WAKE)){H={m:'hips'};closed='smile';lid=.25}
 if(inR(t,DING,DING+1.4)){H={m:'up'};closed='smile'}
 if(inR(t,CARD2,STARE+.7)){H={m:'holdUp'};closed='smile';lid=.2}
 if(inR(t,STARE+.7,HIDE[0])){wide=true;closed='flat';H={m:'cup'};brow=-8}
 if(inR(t,HIDE[0],HIDE[1])){wide=true;closed='flat';H={m:'run'}}
 if(t>=HIDE[1]){wide=true;closed='flat';H={m:'cup'};c.rot=Math.sin(t*30)*1.5}
 for(const x of [X1,X2,X3]){if(inR(t,x,x+.8)){closed='flat';brow=-10}}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(inR(t,CHASE[0],CHASE[1])||inR(t,HIDE[0],HIDE[1]))c.yaw=clamp(vx('T',t)/40,-1,1)*.45;
 for(const x of [X1,X2,X3]){const s=shake(t,x);if(s!==null)c.yaw=s}
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 post('T',t,c);c.look=pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const run=f.walk>=1;if(run)dx=vx('D',t)*20;const sad=inR(t,X3,X3+1.2);const sniff=false;const tired=inR(t,19.3,23.0);
 let mouth='pant';if(run||inR(t,ALERT,CHASE[0]))mouth='open';if(sad)mouth='sad';if(tired)mouth='pant';if(sniff)mouth='w';
 return {S:S_,px:f.x,py:f.y-130*S_,rot:sniff?8+Math.sin(t*10)*3:(run?Math.sin(t*16)*5:0),sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(sad?3:14))*24,earL:sad?-25:(run?-15:0),earR:sad?25:0,eyes:'open',pup:[clamp(dx/40,-11,11),sniff?8:-6],ps:1,mouth}}
function CS(t,o){const f=o.C;const sleep=t<WAKE;const tg=faceOf(o,'T');const lk=[clamp((tg[0]-f.x)/30,-10,10),4];
 let pose=sleep?'loaf':'sit';if(inR(t,CATW[0],CATW[1]))pose='sit';if(t>=CATW[1])pose='sit';
 let lid=.4,mouth='w';if(inR(t,WAKE,DING))lid=.55;if(t>=STARE)lid=.15;if(inR(t,DING-.3,DING+.5))mouth='meow';
 return {x:f.x,y:f.y,sc:.8*f.s,pose,yaw:0,tilt:0,eyes:sleep?'closed':'open',look:lk,mouth,tail:Math.sin(t*(t>=STARE?6:2))*14,crown:false,lid,sy:1}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}const sh=inR(t,EGG,EGG+1.2)||inR(t,CHASE[0],CHASE[1]);const blast=inR(t,EGG,EGG+1.0);
 let hands=[[-170,-120,-150],[170,-120,150]],mouth=sh?'wavy':'smile';
 if(inR(t,BUB2-.5,X2))hands=[[-170,-120,-150],[60,-175,150]];
 if(inR(t,X2,X2+.9)){hands=[[-215,-250,-150],[215,-250,150]];mouth='flat'}
 if(blast){hands=[[-150,-330,-150],[150,-330,150]];mouth='wavy'}
 if(inR(t,DING,DING+2.2)){const w=Math.sin(t*14)*30;hands=[[-200,-420+w,-150],[200,-420-w,150]];mouth='smile'}
 return {x:f.x,y:f.y,s,svg:bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:sh,brow:sh?-10:0,worry:sh,amp:0,mouth,prop:t*(blast?30:3),hands,sweat:false,front:false,held:''})}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));const ex=inR(t,BUB1+.4,X1)||inR(t,DING,DING+1.4);const sadN=inR(t,X1,X1+1.3);const scared=inR(t,EGG,EGG+.9);
 const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`;
 const chew=Math.sin(t*6)>.6&&!ex;
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:ex||chew||scared?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:(sadN?10:-40),eyes:scared?'open':(inR(t,BUB1+.4,X1)?'happy':'open'),tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,bowl+'</g>')}}
/* ---------- ikonlar ---------- */
const IC={
 chicken:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-30 50 v30 m-10 0 h20 M20 50 v30 m-10 0 h20" stroke="#F29A2E" stroke-width="8" fill="none"/><ellipse cx="-6" cy="14" rx="64" ry="50" fill="#FFFFFF"/><path d="M-60 0 q-40 -30 -24 -56 q14 26 30 30z" fill="#FFFFFF"/><path d="M-20 10 q22 -14 40 6 q-20 18 -40 -6z" fill="#EDEFF5"/><circle cx="40" cy="-42" r="32" fill="#FFFFFF"/><path d="M22 -70 q4 -24 16 -8 q6 -22 18 -2 q12 -14 12 10z" fill="#E8413C"/><path d="M70 -46 l24 8 l-24 8z" fill="#F29A2E"/><path d="M66 -26 q10 22 -4 24 q-8 -12 4 -24z" fill="#E8413C"/><circle cx="48" cy="-48" r="6" fill="${INK}" stroke="none"/></g>`,
 bird:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><ellipse rx="56" ry="38" fill="#5BC0FF"/><path d="M-50 4 l-40 -18 l10 30z" fill="#3B9FE0"/><circle cx="42" cy="-28" r="28" fill="#5BC0FF"/><path d="M66 -32 l26 6 l-26 8z" fill="#FFB03A"/><circle cx="48" cy="-34" r="6" fill="${INK}" stroke="none"/><path d="M-20 -6 q-26 -54 -64 -28 q34 12 64 28z" fill="#3B9FE0"/></g>`,
 plane:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-10 -10 L-40 -70 L-14 -70 L30 -10z M-10 10 L-40 70 L-14 70 L30 10z" fill="#9AA6BE"/><path d="M-90 0 Q-90 -22 -60 -22 H60 Q96 -22 96 0 Q96 22 60 22 H-60 Q-90 22 -90 0z" fill="#F2F4F8"/><path d="M-90 -6 L-100 -44 L-78 -44 L-62 -18z" fill="#3B7FE0"/>${[-30,-6,18,42].map(x=>`<circle cx="${x}" cy="-4" r="7" fill="#8FD3FF" stroke-width="4"/>`).join('')}<g transform="translate(70 52)"><circle r="20" fill="#FFD23F"/>${[0,1,2,3,4,5].map(i=>`<rect x="-6" y="-30" width="12" height="14" fill="#FFD23F" transform="rotate(${i*60})"/>`).join('')}<circle r="7" fill="#FFF"/></g></g>`,
 ball:()=>`<g stroke="${INK}" stroke-width="6"><circle r="52" fill="#E8413C"/><path d="M-50 -10 Q0 30 50 -10" fill="none" stroke="#FFF" stroke-width="12"/><path d="M-50 -10 Q0 30 50 -10" fill="none" stroke-width="3"/><circle cx="-18" cy="-24" r="10" fill="#FFF" opacity=".7" stroke="none"/></g>`,
 dino:()=>`<g transform="translate(0 70) scale(.5)">${dinoSVG({eyes:'happy',look:[0,0],mouth:'open',flash:false,arm:-80,tail:10,rot:0})}</g>`,
 vac:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M30 -10 Q70 -70 20 -80 L-40 -80" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M30 -10 Q70 -70 20 -80 L-40 -80" fill="none" stroke="#6B7280" stroke-width="8" stroke-linecap="round"/><rect x="-6" y="-30" width="84" height="64" rx="20" fill="#E8413C"/><circle cx="16" cy="38" r="14" fill="#3A3F4A"/><circle cx="62" cy="38" r="14" fill="#3A3F4A"/><path d="M-40 -80 L-56 54" stroke-width="12" stroke-linecap="round"/><path d="M-96 54 H-20 Q-14 70 -26 74 H-92 Q-104 70 -96 54z" fill="#3A3F4A"/></g>`,
 fly:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M0 0 Q-80 -110 -96 -30 Q-90 10 0 0z" fill="#FF8FC0"/><path d="M0 0 Q80 -110 96 -30 Q90 10 0 0z" fill="#FF8FC0"/><path d="M0 4 Q-70 80 -40 84 Q-10 70 0 4z" fill="#FFD23F"/><path d="M0 4 Q70 80 40 84 Q10 70 0 4z" fill="#FFD23F"/><ellipse rx="12" ry="46" cy="10" fill="#5A3E8A"/><path d="M-4 -34 q-14 -30 -30 -34 M4 -34 q14 -30 30 -34" fill="none" stroke-width="5"/><circle cx="-54" cy="-44" r="12" fill="#FFF" stroke="none" opacity=".8"/><circle cx="54" cy="-44" r="12" fill="#FFF" stroke="none" opacity=".8"/></g>`,
 ele:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-70 50 v34 h28 v-34 M24 50 v34 h28 v-34" fill="#9AA6BE"/><ellipse cx="-14" cy="20" rx="78" ry="54" fill="#AEB8CC"/><path d="M-92 10 q-20 -4 -18 14" fill="none"/><circle cx="56" cy="-24" r="44" fill="#AEB8CC"/><path d="M30 -54 Q-30 -80 -24 -14 Q-6 20 34 0z" fill="#9AA6BE"/><path d="M92 -16 Q112 40 86 70 Q78 76 74 66 Q92 36 74 0z" fill="#AEB8CC"/><circle cx="70" cy="-36" r="7" fill="${INK}" stroke="none"/><path d="M84 0 q-10 14 -24 10" fill="#FFF" stroke-width="4"/></g>`,
 mouse:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M-60 20 Q-120 30 -110 -20" fill="none" stroke="#FF8FA3" stroke-width="8" stroke-linecap="round"/><path d="M-66 30 Q-60 -50 20 -40 Q80 -30 84 20 Z" fill="#C9CED8"/><circle cx="6" cy="-50" r="26" fill="#C9CED8"/><circle cx="6" cy="-50" r="13" fill="#FF8FA3" stroke="none"/><circle cx="60" cy="-6" r="6" fill="${INK}" stroke="none"/><circle cx="88" cy="14" r="8" fill="#FF6B8A"/><path d="M80 18 l30 -6 M80 22 l30 6" stroke-width="3"/></g>`,
 leg:()=>`<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M14 22 L56 64" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M14 22 L56 64" stroke="#FFF6D6" stroke-width="14" stroke-linecap="round"/><circle cx="62" cy="58" r="12" fill="#FFF6D6"/><circle cx="52" cy="72" r="12" fill="#FFF6D6"/><path d="M-62 -8 Q-60 -64 -6 -64 Q46 -60 34 -6 Q24 34 -20 36 Q-60 34 -62 -8z" fill="#D9822B"/><path d="M-40 -30 q14 -14 30 -12" stroke="#F6B35A" stroke-width="10" fill="none" stroke-linecap="round"/></g>`};
function bubble(x,y,from,icon,k,stampK){if(k<=0||k>=1)return '';const t=k;const sc=t<.12?back(t/.12):1;const op=t>.88?(1-t)/.12:1;
 const cx=clamp(x,180,900),cy=clamp(y,430,1500);let h=`<g opacity="${op}">`;
 for(let i=0;i<3;i++){const u=(i+1)/4;const px=lerp(from[0],cx,u),py=lerp(from[1],cy+90,u);h+=`<circle cx="${px}" cy="${py}" r="${8+i*7}" fill="#FFF" stroke="${INK}" stroke-width="5"/>`}
 const C=[[0,0,95],[-90,10,62],[90,10,62],[-55,-55,58],[55,-55,58],[-50,55,55],[50,55,55]];
 h+=`<g transform="translate(${cx} ${cy}) scale(${sc})">`+C.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r+6}" fill="${INK}"/>`).join('')+C.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#FFF"/>`).join('')+`<g transform="scale(1.05)">${IC[icon]()}</g>`;
 if(stampK>0){const s2=stampK<.15?back(stampK/.15)*1:1;h+=`<g transform="translate(78 70) scale(${s2*.42}) rotate(-8)"><circle r="118" fill="#FFF" stroke="${INK}" stroke-width="14"/><path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke="${INK}" stroke-width="50" stroke-linecap="round"/><path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke="#E8413C" stroke-width="32" stroke-linecap="round"/></g>`}
 return h+'</g></g>'}
function cardBack(){return `<g stroke="${INK}" stroke-width="7"><rect x="-110" y="-140" width="220" height="280" rx="22" fill="#8E7CF0"/><rect x="-92" y="-122" width="184" height="244" rx="14" fill="#A898FF" stroke-width="4"/>${[-60,0,60].map(y=>[-50,0,50].map(x=>`<circle cx="${x}" cy="${y}" r="8" fill="#C9BEFF" stroke="none"/>`).join('')).join('')}<text y="48" font-size="150" text-anchor="middle" fill="#FFD23F" stroke-width="8" paint-order="stroke">?</text></g>`}
function cardSVG(icon='ele',word='FİL',col='#E8413C'){return `<g stroke="${INK}" stroke-width="7"><rect x="-110" y="-140" width="220" height="280" rx="22" fill="#FFF6E0"/><rect x="-92" y="-122" width="184" height="186" rx="14" fill="#FFE1B0" stroke-width="4"/><g transform="translate(-4 -34) scale(.9)">${IC[icon]()}</g><text y="118" font-size="52" text-anchor="middle" fill="${col}" stroke="none">${word}</text></g>`}
/* ---------- SET (nane çizgili duvar, teal lambri, ahşap zemin, mor halı) ---------- */
function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#CDEFE6"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#B4E0D5')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#ABDACE');
 for(let z=-500;z<RZ;z+=110){h+=poly([[-RX+1,320,z],[-RX+1,RY,z],[-RX+1,RY,z+55],[-RX+1,320,z+55]],'#C2E8DE')+poly([[RX-1,320,z],[RX-1,RY,z],[RX-1,RY,z+55],[RX-1,320,z+55]],'#B9E3D8')}
 h+=rectW(-RX,0,RX,RY,RZ,'#C4EBE1');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#D3F1E9');
 h+=rectW(-RX,0,RX,300,RZ-2,'#2F9E9B')+rectW(-RX,300,RX,330,RZ-3,'#55C2BC');
 h+=poly([[-RX+1,0,-600],[-RX+1,0,RZ],[-RX+1,300,RZ],[-RX+1,300,-600]],'#2A908D')+poly([[RX-1,0,-600],[RX-1,0,RZ],[RX-1,300,RZ],[RX-1,300,-600]],'#278783');
 h+=rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>'+rectW(-RX,40,RX,170,RZ-3.5,'url(#aoW)');
 /* tablolar */
 h+=rectW(-1080,1000,-760,1300,RZ-3,'#E8A35A',`stroke="${INK}" stroke-width="4"`)+rectW(-1055,1025,-785,1275,RZ-4,'#FFE1B0');
 {const p=P3(-920,1150,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle cy="20" r="60" fill="#FF8FA3" stroke="${INK}" stroke-width="6"/><path d="M-30 -30 q30 -60 60 0" fill="#9BE15D" stroke="${INK}" stroke-width="6"/></g>`}
 h+=rectW(760,1050,1080,1330,RZ-3,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+rectW(785,1075,1055,1305,RZ-4,'#2A1E5C');
 {const p=P3(920,1190,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><path d="M0 -60 L18 -18 L62 -18 L26 8 L40 52 L0 26 L-40 52 L-26 8 L-62 -18 L-18 -18Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g>`}
 /* TV */
 h+=rectW(TV.X-TV.W/2-20,TV.Y-TV.H/2-20,TV.X+TV.W/2+20,TV.Y+TV.H/2+20,RZ-3,'#1B1B26',`stroke="${INK}" stroke-width="4"`);
 {const a=P3(TV.X-TV.W/2,TV.Y+TV.H/2,RZ-4),b=P3(TV.X+TV.W/2,TV.Y-TV.H/2,RZ-4);h+=`<svg x="${a[0]}" y="${a[1]}" width="${b[0]-a[0]}" height="${b[1]-a[1]}" viewBox="0 0 760 440" preserveAspectRatio="none">${tvSVG(t)}</svg>`}
 /* zemin */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A');
 h+=poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)')+poly([[-RX,1,-600],[-RX+260,1,-600],[-RX+260,1,RZ],[-RX,1,RZ]],'url(#aoL)')+poly([[RX-260,1,-600],[RX,1,-600],[RX,1,RZ],[RX-260,1,RZ]],'url(#aoR)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([RUG.X+Math.cos(u)*760,2,RUG.Z+Math.sin(u)*330]);b.push([RUG.X+Math.cos(u)*680,3,RUG.Z+Math.sin(u)*280])}h+=poly(a,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#C9BEFF" stroke-width="6" stroke-dasharray="18 14"`)}
 return h}
function tvSVG(t){let g=`<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1E5C"/><stop offset="1" stop-color="#6A3FA0"/></linearGradient></defs><rect width="760" height="440" fill="url(#gsky)"/>`;
 for(let i=0;i<14;i++)g+=`<circle cx="${(RND2(i)*760)}" cy="${RND2(i+9)*440}" r="${1.5+RND2(i+3)*2}" fill="#FFF" opacity=".6"/>`;
 if(t<DING){const n=Math.max(1,Math.round(30-Math.max(0,t-1.6)*2.1));const red=n<=5;const fl=red&&Math.sin(t*14)>0;
  g+=`<text x="380" y="80" font-size="44" text-anchor="middle" fill="#FFD23F" font-weight="bold">SESSİZ SİNEMA</text>`;
  g+=`<circle cx="380" cy="260" r="130" fill="#1B1B26" stroke="${red?'#E8413C':'#5FE3CF'}" stroke-width="16"/><path d="M380 260 L380 ${260-118} A118 118 0 ${n>15?1:0} 1 ${380+118*Math.sin(n/30*6.283)} ${260-118*Math.cos(n/30*6.283)}Z" fill="${red?'#E8413C':'#5FE3CF'}" opacity=".35"/>`;
  g+=`<text x="380" y="300" font-size="120" text-anchor="middle" fill="${fl?'#FFFFFF':(red?'#FF6B6B':'#FFFFFF')}" font-weight="bold">${n}</text>`}
 else{const k=back(clamp((t-DING)/.4));g+=`<g transform="translate(300 225) scale(${k*1.35})">${IC.ele()}</g><g transform="translate(560 225) scale(${k})"><circle r="100" fill="#3DFF8A" stroke="#1B1B26" stroke-width="10"/><path d="M-50 0 L-12 40 L55 -40" fill="none" stroke="#1B1B26" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  for(let i=0;i<6;i++){const a=i/6*6.283+t*2;g+=`<path transform="translate(${380+Math.cos(a)*300} ${230+Math.sin(a)*150}) scale(.8)" d="M0 -18 L5 -5 L18 -5 L8 3 L12 16 L0 8 L-12 16 L-8 3 L-18 -5 L-5 -5Z" fill="#FFE14D"/>`}}
 return g}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 /* kanepe */
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,820,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,820,170,190,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')]);
 /* minder (kedi) */
 r.push([z(CUSH.Z+10),bill(CUSH.X,CUSH.Y,CUSH.Z+5,`<g transform="scale(1 .45)"><ellipse rx="150" ry="110" fill="#E85D9A" stroke="${INK}" stroke-width="10"/><ellipse rx="100" ry="66" fill="#FF8FC0"/></g>`)]);
 return r}
/* hortum + kulak aksesuarları */
const TRUNK=[A2[0]-.15,WAKE];
function propsSVG(t,o,q){const T=o.T;if(!T.vis)return '';let h='';const s=T.s*BASE.T/.74;const fx=T.x+(q.yaw||0)*60*s,fy=T.y-HGT.T*.17*T.s;
 if(inR(t,TRUNK[0],TRUNK[1])){const pk=back(clamp((t-TRUNK[0])/.3));let ang=Math.sin(t*5.2)*28;
  if(inR(t,SQ[0],EGG))ang=-40*easeOut(ramp(t,SQ[0],SQ[1]));if(inR(t,EGG,EGG+1))ang=-118+Math.sin(t*40)*6;if(inR(t,EGG+1,TRUNK[1]))ang=-95+Math.sin(t*6)*25;
  if(!inR(t,A2[0]-.15,EGG+1)&&!inR(t,CHASE[0],TRUNK[1]))ang=Math.sin(t*2)*10;
  const L=125,k=ang*Math.PI/180;const ex=Math.sin(k)*L,ey=Math.cos(k)*L;const cx=ex*.35+Math.sin(t*5)*18,cy=ey*.65;
  h+=`<g transform="translate(${fx} ${fy}) scale(${s*pk})"><path d="M0 0 Q${cx} ${cy} ${ex} ${ey}" fill="none" stroke="${INK}" stroke-width="58" stroke-linecap="round"/><path d="M0 0 Q${cx} ${cy} ${ex} ${ey}" fill="none" stroke="#AEB8CC" stroke-width="44" stroke-linecap="round"/>${[.35,.55,.75].map(u=>{const x=2*(1-u)*u*cx+u*u*ex,y=2*(1-u)*u*cy+u*u*ey;return `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#8D97AC" stroke-width="5"/>`}).join('')}<ellipse cx="${ex}" cy="${ey}" rx="26" ry="20" fill="#9AA6BE" stroke="${INK}" stroke-width="6" transform="rotate(${-ang} ${ex} ${ey})"/></g>`}
 if(inR(t,A3[0]-.1,A3[1]+.15)){const pk=back(clamp((t-A3[0]+.1)/.25))*(1-ramp(t,A3[1],A3[1]+.15));for(const id of ['ThandL','ThandR']){const e=$(id);const x=+e.getAttribute('cx'),y=+e.getAttribute('cy');const sd=id==='ThandL'?-1:1;
  h+=`<g transform="translate(${x} ${y}) scale(${s*pk*sd} ${s*pk}) rotate(${Math.sin(t*14)*15})"><path d="M0 -20 C80 -140 200 -80 190 30 C180 140 60 150 0 60Z" fill="#AEB8CC" stroke="${INK}" stroke-width="8"/><path d="M30 -10 C90 -80 160 -40 150 30 C140 100 70 100 30 50Z" fill="#F4B8C8"/></g>`}}
 return h}
/* elde tutulan kart */
function heldSVG(t,o,p,q){let h='';const T=o.T;
 const tr=[+$('ThandR').getAttribute('cx'),+$('ThandR').getAttribute('cy')];
 if(t<2.2){const fl=t<.4?back(t/.4):1;h+=`<g transform="translate(${tr[0]} ${tr[1]-80*T.s}) scale(${T.s*.95*fl} ${T.s*.95}) rotate(${-6+Math.sin(t*3)*3})">${cardBack()}</g>`}
 h+=propsSVG(t,o,q);
 if(inR(t,CARD2,STARE+.75)){const fl=back(clamp((t-CARD2)/.35));const out=ramp(t,STARE+.55,STARE+.75);h+=`<g opacity="${1-out}" transform="translate(${tr[0]} ${tr[1]-80*T.s-out*120}) scale(${T.s*.95*fl}) rotate(${6+Math.sin(t*3)*3+out*40})">${cardSVG('mouse','FARE','#8E7CF0')}</g>`}
 return h}
/* ---------- ATMOSFER ---------- */
function cone(top,rT,rB,yB){const a=P3(top[0]-rT,top[1],top[2]),b=P3(top[0]+rT,top[1],top[2]),c=P3(top[0]+rB,yB,top[2]),d=P3(top[0]-rB,yB,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function pool(X,Z,r){const a=[];for(let i=0;i<30;i++){const u=i/30*6.283;const p=P3(X+Math.cos(u)*r,1,Z+Math.sin(u)*r*.6);a.push(p[0].toFixed(1)+','+p[1].toFixed(1))}return a.join(' ')}
function lightsSVG(t){let h='';{const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".6"/>`}
 {const a=P3(TV.X,TV.Y,RZ-6);const fl=.85+.15*Math.sin(t*9);const ding=t>=DING&&t<DING+3;h+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${620*a[2]}" ry="${420*a[2]}" fill="url(#tvG)" opacity="${ding?1:fl}"/><polygon points="${pool(TV.X,RZ-300,600)}" fill="url(#tvG)" opacity=".5"/>`}
 for(let i=0;i<18;i++){const ph=((t*.07+RND2(i))%1);const X=LAMP.X+(RND2(i+3)-.5)*500,Y=900-ph*900,Z=LAMP.Z+(RND2(i+9)-.5)*300;const p=P3(X,Y,Z);if(Z-CAM.z>150)h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${(3+RND2(i)*3)*p[2]}" fill="#FFF3C4" opacity="${.6*Math.sin(ph*Math.PI)}"/>`}
 return h}
/* ---------- ekran üstü katman ---------- */
function steam(t,o){const T=o.T;const f=faceOf(o,'T');let h='';
 if(inR(t,SQ[0]+.1,EGG)){for(let i=0;i<8;i++){const a=i/8*6.283+.3;const ph=((t*1.8+RND2(i))%1);const r0=(320-ph*230)*T.s*1.4;h+=`<path d="M${f[0]+Math.cos(a)*r0} ${f[1]+Math.sin(a)*r0} L${f[0]+Math.cos(a)*(r0+70)} ${f[1]+Math.sin(a)*(r0+70)}" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="${.85*Math.sin(ph*Math.PI)}"/>`}}
 if(inR(t,EGG,EGG+1.1)){for(let i=0;i<3;i++){const k=clamp((t-EGG-i*.18)/.8);if(k<=0||k>=1)continue;h+=`<circle cx="${f[0]}" cy="${f[1]}" r="${80+k*900}" fill="none" stroke="#FFF6D6" stroke-width="${26*(1-k)+4}" opacity="${.8*(1-k)}"/>`}}
 return h}
function confetti(t){if(!inR(t,DING,DING+2.4))return '';let h='';const k=t-DING;const cols=['#FFD23F','#5FE3CF','#FF8FA3','#8E7CF0','#3DFF8A','#FF6B6B'];
 for(let i=0;i<46;i++){const x=RND2(i)*1080+Math.sin(k*3+i)*30,y=-40+k*(500+RND2(i+5)*400)+RND2(i+2)*-300;if(y<-30||y>1960)continue;h+=`<rect x="${x}" y="${y}" width="22" height="12" rx="3" fill="${cols[i%6]}" transform="rotate(${k*300*(RND2(i+7)-.5)+i*20} ${x+11} ${y+6})" opacity="${1-ramp(t,DING+1.9,DING+2.4)}"/>`}return h}
function sweatD(o,k,t){const f=o[k];if(!f.vis)return '';const ht=headTop(o,k);let h='';for(let i=0;i<2;i++){const ph=((t*2+i*.5)%1);h+=`<path transform="translate(${ht[0]+(i?1:-1)*120*f.s} ${ht[1]+60*f.s+ph*60}) scale(${f.s*1.4})" d="M0 -18 q12 22 0 32 q-12 -10 0 -32Z" fill="#8FD3FF" stroke="${INK}" stroke-width="4" opacity="${1-ph}"/>`}return h}
function overlay(t,o){let h='';
 /* başlık */
 if(inR(t,2.25,4.2)){const k=back(clamp((t-2.25)/.35));const o2=1-ramp(t,3.8,4.2);h+=`<g opacity="${o2}" transform="translate(540 330) scale(${k}) rotate(-3)"><rect x="-330" y="-62" width="660" height="110" rx="55" fill="#FFD23F" stroke="${INK}" stroke-width="8"/><text y="18" font-size="54" text-anchor="middle" fill="${INK}">SEN DE TAHMİN ET!</text></g>`}
 if(t<2.3){const ws=['SESSİZ','SİNEMA!'];ws.forEach((w,i)=>{const t0=.15+i*.12;const k=clamp((t-t0)/.8);const e=1-Math.pow(1-k,4);const ko=ramp(t,1.9,2.25);const ei=Math.pow(ko,4);const x=540+130*(1-e)-260*ei;h+=`<text x="${x}" y="${640+i*115}" font-size="96" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="16" paint-order="stroke" opacity="${k>0?1-ko:0}">${w}</text>`})}
 const onS=k=>o[k].vis&&o[k].x>40&&o[k].x<1040;const bub=(k,t0,icon,xs)=>{const f=o[k];if(!onS(k))return '';const ht=headTop(o,k);return bubble(ht[0]+(k==='B'?-60:60),ht[1]-170,[ht[0],ht[1]-10],icon,(t-t0)/1.75,(xs&&t>=xs)?(t-xs)+.001:0)};
 h+=bub('P',BUB1,'dino',X1);h+=bub('B',BUB2,'vac',X2);h+=bub('D',BUB3,'fly',X3);
 if(onS('C')){const ht=headTop(o,'C');h+=bubble(ht[0]+60,ht[1]-200,[ht[0]+20,ht[1]],'ele',(t-BUBC)/(DING+.9-BUBC),0)}
 if(onS('C')){const ht=headTop(o,'C');h+=bubble(ht[0]+40,ht[1]-260,[ht[0]+20,ht[1]],'mouse',(t-BUBS)/1.3,0);
  if(inR(t,BUBS+.3,BUBS+1.5)){const hk=ramp(t,BUBS+.3,BUBS+1.5);h+=`<path transform="translate(${clamp(ht[0]+40,180,900)+80} ${clamp(ht[1]-260,430,1500)-90-hk*80}) scale(${1.2})" d="M0 10 C-20 -10 -40 10 0 34 C40 10 20 -10 0 10Z" fill="#FF6B8A" stroke="${INK}" stroke-width="5" opacity="${1-hk}"/>`}}
 h+=steam(t,o);
 if(inR(t,ALERT,HIDE[1]+3)&&!inR(t,CHASE[1]+.6,STARE))h+=sweatD(o,'T',t);
 h+=word(540,520,'PÖÖÖT!',(t-EGG)/1.0,'#FFFFFF',-6,140);h+=word(540,520,'GÜM!',(t-(A1[0]+.75))/.5,'#FFD23F',-4,110);h+=word(540,520,'GÜM!',(t-(A1[0]+2.25))/.5,'#FFD23F',5,120);
 if(o.D.vis)h+=word(clamp(o.D.x,260,820),clamp(o.D.y-260*o.D.s,420,1400),'HAV HAV!',(t-ALERT)/0.9,'#FFD23F',6,90);
 h+=word(540,620,'DOĞRU!',(t-DING)/1.3,'#3DFF8A',-5,150);h+=word(540,780,'FİL!',(t-DING-.25)/1.1,'#FFFFFF',4,120);
 {const ht=headTop(o,'T');h+=word(clamp(ht[0],260,820),clamp(ht[1]-110,420,1200),'GLUK!',(t-(BUBS+.5))/0.8,'#8FD3FF',5,90)}
 h+=confetti(t);
 if(t>=ENDC){const k=back(ramp(t,ENDC,ENDC+.4));h+=`<g transform="translate(540 1700) scale(${k})"><rect x="-430" y="-58" width="860" height="112" rx="56" fill="#8E7CF0" stroke="${INK}" stroke-width="8"/><text y="19" font-size="48" text-anchor="middle" fill="#FFF">SEN BİLDİN Mİ? YAZ!</text></g>`}
if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.35);const s2=back(ramp(t,OUTRO+.1,OUTRO+.55));h+=`<rect width="1080" height="1920" fill="#1A1440" opacity="${.85*k}"/><g transform="translate(540 900) scale(${s2})"><text y="0" font-size="120" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="18" paint-order="stroke">ÇİZGİ</text><text y="130" font-size="120" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="18" paint-order="stroke">ATÖLYE</text><g transform="translate(0 270)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g></g>`}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;drawDog(d);drawCat(t,c);
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';$('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${90*n.s}" ry="${14*n.s}" fill="url(#shadowG)"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML=heldSVG(t,o,p,q);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t);
 $('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.45,END));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
