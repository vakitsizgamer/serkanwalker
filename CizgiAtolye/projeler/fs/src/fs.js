/* ===================== FİŞİ ÇEKME SAVAŞI ===================== */
let TNOW=0,POSC=null;const END=D;
const wt=(lb,pre)=>{const l=L.find(x=>x.lbl===lb);if(!l)return 0;const w=l.w.find(x=>x[2].toLowerCase().replace(/[^a-zçğıöşü]/g,'').startsWith(pre));return w?w[0]:l.s};
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
/* ---------- zaman ---------- */
const SNEAK=[S('T1')+.1,E('T1')-.2],UNPLUG=E('T1')+.25;
const PTAPE=[E('T2')+.05,S('P3')-.1],TAPED=S('P3')-.3,TVON=S('P3')-.25;
const TOFUSE=[S('T3')+.4,E('T3')-.2],FUSEJ=[E('T3')+.05,E('T3')+.45],FUSED=E('T3')+.4,FUSEON=S('P4')-.4;
const PBACK1=[E('P3')+.1,E('P3')+1.0],PBACK2=[E('P4')+.05,S('B1')+.6];
const BIN=[S('B1')-.7,S('B1')+.6],GIVE=wt('B1','teknik')-.1;
const W0=L.find(l=>l.lbl==='T4').w[0][0];const HEH=W0+2.06,ZAP=W0+2.91;const TWALK=[S('T4')+.3,HEH-.1];
const WIN=wt('P5','kazan');const PUTDOWN=E('P5')+.3;const CATGO=[E('T5')+.1,wt('P6','basma')+.2],CATSTEP=wt('P6','kaydet')+.05;
const POWERBACK=S('T6')-.5;
const PLUGGED=t=>t<UNPLUG||t>=TVON;
const POWER=t=>!(inR(t,FUSED,FUSEON)||inR(t,ZAP+.05,POWERBACK));
const TVLIVE=t=>PLUGGED(t)&&POWER(t)&&t<ZAP;
/* ---------- mekân ---------- */
const TV={X:-150,Y:1150,W:760,H:440},SHELF={X:-150,Y:860},SOCK={X:330,Y:170},FUSE={X:820,Y:640},TOOL={X:1050,Z:1800},LAMP={X:-1080,Z:1900};
const RUG={X:-150,Z:1500};
/* ---------- yörüngeler ---------- */
function seg2(t,K){return seg(t,K)}
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){const K=[[0,-150,1500,0],[PTAPE[0],-150,1500,0],[PTAPE[0]+.7,330,1720,0],[PBACK1[0],330,1720,0],[PBACK1[1],-150,1500,0],[FUSED+.25,-150,1500,0],[FUSED+.3,760,1740,0],[PBACK2[0],760,1740,0],[PBACK2[1],-150,1500,0]];[X,Z,Y]=seg(t,K);
  walk=inR(t,PTAPE[0],PTAPE[0]+.7)||inR(t,PBACK1[0],PBACK1[1])||inR(t,PBACK2[0],PBACK2[1])?1:0;
  if(inR(t,WIN,WIN+.6))Y=hop(t,WIN,WIN+.6,110)}
 if(k==='T'){const K=[[0,760,1520,0],[SNEAK[0],760,1520,0],[SNEAK[1],380,1940,0],[UNPLUG,380,1940,0],[UNPLUG+.35,470,1800,0],[PTAPE[0],470,1800,0],[PTAPE[0]+.6,780,1700,0],[TOFUSE[0],780,1700,0],[TOFUSE[1],820,1960,0],[FUSED+.2,820,1960,0],[FUSEON,980,1800,0],[TWALK[0],980,1800,0],[TWALK[1],250,1960,0],[ZAP,250,1960,0],[ZAP+.45,430,1760,0]];[X,Z,Y]=seg(t,K);
  if(inR(t,UNPLUG,UNPLUG+.35))Y=hop(t,UNPLUG,UNPLUG+.35,80);
  if(inR(t,FUSEJ[0],FUSEJ[1]))Y=hop(t,FUSEJ[0],FUSEJ[1],290);
  if(inR(t,ZAP+.05,ZAP+.45))Y=hop(t,ZAP+.05,ZAP+.45,160);
  walk=inR(t,SNEAK[0],SNEAK[1])||inR(t,TOFUSE[0],TOFUSE[1])||inR(t,TWALK[0],TWALK[1])||inR(t,PTAPE[0],PTAPE[0]+.6)?1:0}
 if(k==='B'){X=t<BIN[0]?-1700:lerp(-1700,-620,easeOut(ramp(t,BIN[0],BIN[1])));Z=1560;walk=inR(t,BIN[0],BIN[1])?1:0}
 if(k==='D'){X=520;Z=1640;if(inR(t,S('T2'),E('T2'))&&Math.sin(t*3)>.7)Y=hop(t%1,0,.3,30)}
 if(k==='N'){X=-830;Z=1640;if(inR(t,UNPLUG,UNPLUG+.5)||inR(t,FUSED,FUSED+.6)||inR(t,ZAP,ZAP+.6)||inR(t,WIN,WIN+.8))Y=Math.abs(Math.sin(t*12))*40}
 if(k==='C'){X=-560;Z=1460;if(t>=CATGO[0]){const u=ramp(t,CATGO[0],CATGO[1]);X=lerp(-560,-200,u);Z=lerp(1460,1330,u);walk=u<1?1:0}
  if(t>=CATSTEP-.3){const u=ramp(t,CATSTEP-.3,CATSTEP);X=lerp(-200,-150,u);Z=lerp(1330,1300,u);Y=hop(t,CATSTEP-.3,CATSTEP,70)}}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:150};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1660){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
const CAMS=[
 [0,fr(-150,1500,1150),70],
 [S('T1')-.1,fr(520,1520,1300),70,{k:'T',w:.55}],
 [S('P2')-.1,fr(-60,1500,1350),50],
 [S('T2')-.1,fr(470,1760,1050),50],
 [PTAPE[0]-.05,fr(160,1580,1500),70,{k:'P',w:.45}],
 [S('T3')-.1,fr(780,1850,1150),70],
 [S('P4')-.1,fr(780,1740,1100),50],
 [BIN[0]+.1,fr(-380,1520,1350),60],
 [S('T4')-.1,fr(90,1500,1500),60,{k:'T',w:.4}],
 [ZAP+.9,fr(-150,1500,1050),60],
 [S('T5')-.1,fr(440,1760,950),50],
 [CATGO[0]-.05,fr(-190,1420,1150),60],
 [S('T6')-.15,fr(120,1500,1450),60]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 let x=a[1].x;if(a[3]){const f=a[3];x+=(track(f.k,t).X-track(f.k,a[0]).X)*f.w}
 /* kesme sonrası yumuşak oturma (dolly settle) */const st=clamp((t-a[0])/.45);const sz=0;
 let c={x,y:a[1].y,z:a[1].z+a[2]*u+sz,h:a[1].h};
 /* HOOK: TV'deki boss'tan Pofi'ye hızlı geri çekilme */
 if(t<1.1){const k=easeIO(clamp(t/1.1));const H={x:TV.X,y:TV.Y,z:1300,h:1000};c={x:lerp(H.x,c.x,k),y:lerp(H.y,c.y,k),z:lerp(H.z,c.z,k),h:lerp(H.h,c.h,k)}}
 return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(k==='T'&&inR(t,SNEAK[0],SNEAK[1])?7:10)))*(k==='T'&&inR(t,SNEAK[0],SNEAK[1])?10:16);
  const p=P3(w.X,yb,w.Z),g=P3(w.X,0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='TV')return wp(TV.X,TV.Y,RZ-3);if(k==='SOCK')return wp(SOCK.X,SOCK.Y,RZ-3);if(k==='FUSE')return wp(FUSE.X,FUSE.Y,RZ-3);if(k==='CUT')return wp(260,330,RZ-3);if(k==='HH')return handheldPos(o);
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(k==='P'){if(t<S('T1')||inR(t,PBACK1[1],S('T3')))return 'TV';if(inR(t,ZAP+.5,PUTDOWN)||inR(t,GIVE+.3,S('T4')))return 'HH';if(inR(t,CATGO[0],END))return t<CATSTEP+.6?'C':'HH'}
 if(k==='T'&&inR(t,SNEAK[0],UNPLUG+.2))return 'SOCK';if(k==='T'&&inR(t,TOFUSE[0],FUSEJ[1]))return 'FUSE';if(k==='T'&&inR(t,TWALK[0],ZAP))return 'CUT';if(k==='T'&&t>=S('T6')+.2)return 'CAM';
 if(inR(t,ZAP-.05,ZAP+.6)&&k!=='T')return 'T';if(inR(t,CATSTEP-.4,CATSTEP+.6)&&k!=='C')return 'C';
 if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}
 return k==='P'?'TV':'P'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
const HOPS={P:()=>[[WIN,WIN+.6]],T:()=>[[UNPLUG,UNPLUG+.35],[FUSEJ[0],FUSEJ[1]],[ZAP+.05,ZAP+.45]]};
function post(k,t,c){let sx=1,sy=1;for(const [a,b] of HOPS[k]()){
  if(inR(t,a-.14,a)){const q=Math.sin((t-(a-.14))/.14*Math.PI/2);sy*=1-.15*q;sx*=1+.11*q}
  else if(inR(t,a,a+(b-a)*.45)){const q=Math.sin(ramp(t,a,a+(b-a)*.45)*Math.PI);sy*=1+.12*q;sx*=1-.08*q}
  else if(inR(t,b,b+.35)){const q=Math.exp(-(t-b)*9)*Math.cos((t-b)*26);sy*=1-.17*q;sx*=1+.13*q}}
 const w=track(k,t);if(w.walk){const v=(track(k,t+.05).X-track(k,t-.05).X)/.1;c.rot+=clamp(v/120,-6,6);const ph=Math.abs(Math.sin(t*(k==='T'&&inR(t,SNEAK[0],SNEAK[1])?7:10)));sy*=1-.05*(1-ph);sx*=1+.035*(1-ph)}
 c.sx*=sx;c.sy*=sy}
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'hold'},sweat=false;const tg=faceOf(o,lookFor('P',t));
 if(t<S('T1')){brow=-8;closed='flat';lid=.15}
 if(inR(t,UNPLUG,E('P2'))){wide=inR(t,UNPLUG,S('P2')+.6);brow=-12;closed='flat'}
 if(inR(t,PTAPE[0]+.5,PBACK1[0])){H={m:'point',tg:faceOf(o,'SOCK'),len:200};closed='smile';lid=.3}
 if(inR(t,FUSED+.3,PBACK2[0])){H={m:'holdUp'};lid=.3;closed='smile'}
 if(inR(t,GIVE-.2,GIVE+.1))H={m:'point',tg:faceOf(o,'B'),len:160};
 if(inR(t,ZAP+.05,ZAP+.7))wide=true;
 if(inR(t,WIN,PUTDOWN+.4)){H={m:'up'};closed='smile'}
 if(inR(t,PUTDOWN+.4,CATGO[0]))H={m:'rest'};
 if(inR(t,CATGO[0],CATSTEP+.2)){wide=true;closed='flat';H={m:'point',tg:faceOf(o,'C'),len:170};sweat=true}
 if(t>=CATSTEP+.2){wide=true;closed='flat';H={m:'head'};brow=-10}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 post('P',t,c);c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(inR(t,SNEAK[0],UNPLUG)){H={m:'cup'};lid=.35;c.rot=-6}
 if(inR(t,UNPLUG-.2,UNPLUG+.1))H={m:'point',tg:faceOf(o,'SOCK'),len:200};
 if(inR(t,UNPLUG+.1,PTAPE[0]+.6)){H={m:'hide'};closed='smile';lid=.2}
 if(inR(t,S('T2'),E('T2')))H={m:'pointL',tg:faceOf(o,'D'),len:170};
 if(inR(t,S('T3'),TOFUSE[1])){H={m:'cup'};lid=.35}
 if(inR(t,FUSEJ[0],FUSEJ[1]+.1))H={m:'up'};
 if(inR(t,FUSEON,S('B1')+2)){closed='flat';brow=-10;lid=.25}
 if(inR(t,S('T4'),ZAP)){H={m:'point',tg:faceOf(o,'CUT'),len:200};lid=.3;closed='smile'}
 if(inR(t,ZAP,ZAP+1.4)){wide=true;closed='flat';H={m:'up'};c.rot=Math.sin(t*60)*6}
 if(inR(t,ZAP+1.4,S('T6')-.3)){closed='flat';lid=.35;c.rot=Math.sin(t*3)*6}
 if(t>=S('T6'))H={m:'cup'};
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 post('T',t,c);c.look=inR(t,ZAP+1.4,S('T6')-.3)?[Math.cos(t*9)*16,Math.sin(t*9)*12]:pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* ---------- diğerleri ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));const dx=tg[0]-f.x;const conf=inR(t,S('T2')+1,E('T2')+.5);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:conf?-10:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(conf?3:12))*24,earL:conf?-20:0,earR:0,eyes:'open',pup:[clamp(dx/40,-11,11),-6],ps:1,mouth:conf?'w':'pant'}}
function CS(t,o){const f=o.C;const sleep=t<CATGO[0]-.5;return {x:f.x,y:f.y,sc:.5*f.s,pose:sleep?'loaf':'sit',yaw:0,tilt:0,eyes:sleep?'closed':'open',look:[8,4],mouth:'w',tail:Math.sin(t*2)*14,crown:false,lid:sleep?0:.4,sy:1}}
function handheldSVG(on,win){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="-120" y="-60" width="240" height="120" rx="40" fill="#8E7CF0"/><rect x="-62" y="-42" width="124" height="84" rx="10" fill="${on?'#2A2350':'#14121E'}"/>${on?(win?`<text y="8" font-size="24" text-anchor="middle" fill="#FFE14D" stroke="none">KAZANDIN!</text>`:`<circle cx="18" cy="-4" r="22" fill="#B48CF0" stroke-width="4"/><path d="M4 -26 l6 -12 l8 10 l8 -10 l6 12z" fill="#FFD23F" stroke-width="3"/><circle cx="-30" cy="18" r="8" fill="#5FE3CF" stroke-width="3"/>`):''}<circle cx="-90" cy="0" r="14" fill="#5A4BC0"/><circle cx="88" cy="-12" r="9" fill="#FF6B6B"/><circle cx="96" cy="12" r="9" fill="#FFD23F"/></g>`}
function handheldPos(o){const f=o.P;return [f.x,f.y-150*f.s]}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 const holding=t<GIVE;let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}const sh=inR(t,ZAP,ZAP+.8);
 return {x:f.x,y:f.y,s,svg:bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:sh,brow:sh?-10:0,worry:sh,amp:amp('B',t),mouth:sh?'wavy':'smile',prop:t*(t<BIN[1]?30:3),hands:holding?[[-110,-110,-150],[90,-110,150]]:[[-170,-120,-150],[170,-120,150]],sweat:false,front:holding,held:holding?`<g transform="translate(-10 -110) scale(.8)">${handheldSVG(true,false)}</g>`:''})}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));const ex=inR(t,UNPLUG,UNPLUG+.6)||inR(t,FUSED,FUSED+.8)||inR(t,ZAP,ZAP+.8)||inR(t,WIN,WIN+1);
 const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`;
 const st={eyes:ex&&Math.sin(t*8)>.2?'happy':'open',look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:ex||Math.sin(t*6)>.7?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,bowl+'</g>')}}
/* ---------- SET (referans paleti: nane çizgili duvar, teal lambri, ahşap zemin, mor halı) ---------- */
function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
function setBack(t){let h='';const lit=POWER(t);
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#CDEFE6"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,RY,-600],[RX,RY,-600],[RX,RY,RZ],[-RX,RY,RZ]],'#EAF8F3');
 /* yan duvarlar */
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#B4E0D5')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#ABDACE');
 for(let z=-500;z<RZ;z+=110){h+=poly([[-RX+1,320,z],[-RX+1,RY,z],[-RX+1,RY,z+55],[-RX+1,320,z+55]],'#C2E8DE')+poly([[RX-1,320,z],[RX-1,RY,z],[RX-1,RY,z+55],[RX-1,320,z+55]],'#B9E3D8')}
 /* arka duvar çizgili */
 h+=rectW(-RX,0,RX,RY,RZ,'#C4EBE1');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#D3F1E9');
 /* lambri */
 for(const [x0,x1,z,c1,c2] of [[-RX,RX,RZ-2,'#2F9E9B','#55C2BC']]){h+=rectW(x0,0,x1,300,z,c1)+rectW(x0,300,x1,330,z-1,c2)}
 h+=poly([[-RX+1,0,-600],[-RX+1,0,RZ],[-RX+1,300,RZ],[-RX+1,300,-600]],'#2A908D')+poly([[RX-1,0,-600],[RX-1,0,RZ],[RX-1,300,RZ],[RX-1,300,-600]],'#278783');
 h+=rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>'+rectW(-RX,40,RX,170,RZ-3.5,'url(#aoW)');
 /* tablo */
 h+=rectW(-1080,950,-760,1250,RZ-3,'#E8A35A',`stroke="${INK}" stroke-width="4"`)+rectW(-1055,975,-785,1225,RZ-4,'#FFE1B0');
 {const p=P3(-920,1100,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle cy="20" r="60" fill="#FF8FA3" stroke="${INK}" stroke-width="6"/><path d="M-30 -30 q30 -60 60 0" fill="#9BE15D" stroke="${INK}" stroke-width="6"/></g>`}
 /* raf + konsol */
 h+=rectW(SHELF.X-280,SHELF.Y-26,SHELF.X+280,SHELF.Y,RZ-3,'#8A5A3A',`stroke="${INK}" stroke-width="4"`);
 h+=rectW(SHELF.X-160,SHELF.Y,SHELF.X+70,SHELF.Y+60,RZ-4,'#F2F4F8',`stroke="${INK}" stroke-width="4"`);
 {const p=P3(SHELF.X+40,SHELF.Y+30,RZ-5);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${8*p[2]}" fill="${TVLIVE(t)?'#3DFF8A':'#5A6070'}"/>`}
 h+=rectW(SHELF.X+150,SHELF.Y,SHELF.X+230,SHELF.Y+60,RZ-4,'#E07A3C',`stroke="${INK}" stroke-width="3"`);
 {const p=P3(SHELF.X+190,SHELF.Y+60,RZ-5);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><path d="M-20 0 q-20 -50 0 -80 M0 0 q0 -60 20 -90 M10 0 q30 -40 40 -60" fill="none" stroke="#3E9E55" stroke-width="12" stroke-linecap="round"/></g>`}
 /* TV */
 h+=rectW(TV.X-TV.W/2-20,TV.Y-TV.H/2-20,TV.X+TV.W/2+20,TV.Y+TV.H/2+20,RZ-3,'#1B1B26',`stroke="${INK}" stroke-width="4"`);
 {const a=P3(TV.X-TV.W/2,TV.Y+TV.H/2,RZ-4),b=P3(TV.X+TV.W/2,TV.Y-TV.H/2,RZ-4);const w=b[0]-a[0],hh=b[1]-a[1],sc=a[2];
  h+=`<svg x="${a[0]}" y="${a[1]}" width="${w}" height="${hh}" viewBox="0 0 760 440" preserveAspectRatio="none">${TVLIVE(t)?gameSVG(t):`<rect width="760" height="440" fill="#14121E"/><path d="M60 40 L200 40 L80 160Z" fill="#FFFFFF" opacity=".06"/>`}</svg>`}
 /* priz + kablo */
 h+=rectW(SOCK.X-60,SOCK.Y-60,SOCK.X+60,SOCK.Y+60,RZ-3,'#F7F7FA',`stroke="${INK}" stroke-width="4"`);
 {const p=P3(SOCK.X,SOCK.Y,RZ-4);h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle r="34" fill="#E3E6EE" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="0" r="6" fill="${INK}"/><circle cx="12" cy="0" r="6" fill="${INK}"/>${t>=TAPED?`<g stroke="${INK}" stroke-width="4"><rect x="-70" y="-14" width="140" height="28" rx="4" fill="#C9A86A" transform="rotate(35)"/><rect x="-70" y="-14" width="140" height="28" rx="4" fill="#D8B878" transform="rotate(-35)"/></g>`:''}</g>`}
 h+=cableSVG(t);
 /* sigorta kutusu + boru */
 h+=rectW(FUSE.X-20,FUSE.Y+180,FUSE.X+20,RY,RZ-3,'#C9CED8',`stroke="${INK}" stroke-width="3"`);
 h+=rectW(FUSE.X-110,FUSE.Y-180,FUSE.X+110,FUSE.Y+180,RZ-3,'#D9DDE6',`stroke="${INK}" stroke-width="5"`);
 {const p=P3(FUSE.X,FUSE.Y,RZ-4);const down=inR(t,FUSED-.1,FUSEON)?1:0;const locked=t>=FUSEON;h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><path d="M0 -150 L36 -90 L-36 -90Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/><text y="-100" font-size="40" text-anchor="middle" fill="${INK}">!</text><rect x="-34" y="-50" width="68" height="170" rx="12" fill="#3A3F4A" stroke="${INK}" stroke-width="6"/><rect x="-22" y="${down?40:-40}" width="44" height="60" rx="8" fill="#E8413C" stroke="${INK}" stroke-width="6"/><circle cx="70" cy="-120" r="12" fill="${down?'#5A6070':'#3DFF8A'}" stroke="${INK}" stroke-width="4"/>${locked?`<g stroke="#8E97AE" stroke-width="10" fill="none"><path d="M-110 -40 L110 60 M-110 60 L110 -40"/></g><g transform="translate(0 20)"><path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" fill="none" stroke="${INK}" stroke-width="9"/><rect x="-34" y="-12" width="68" height="56" rx="10" fill="#FFD23F" stroke="${INK}" stroke-width="7"/><circle cy="12" r="7" fill="${INK}"/></g>`:''}</g>`}
 /* zemin */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A');
 h+=poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)')+poly([[-RX,1,-600],[-RX+260,1,-600],[-RX+260,1,RZ],[-RX,1,RZ]],'url(#aoL)')+poly([[RX-260,1,-600],[RX,1,-600],[RX,1,RZ],[RX-260,1,RZ]],'url(#aoR)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 for(let z=-500,i=0;z<RZ;z+=420,i++)for(let x=-RX+(i%2)*75;x<RX;x+=300)h+=line3([x,1,z],[x,1,z+1],'#C98E58',0);
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([RUG.X+Math.cos(u)*720,2,RUG.Z+Math.sin(u)*300]);b.push([RUG.X+Math.cos(u)*640,3,RUG.Z+Math.sin(u)*250])}h+=poly(a,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#C9BEFF" stroke-width="6" stroke-dasharray="18 14"`)}
 return h}
function gameSVG(t){const hp=t<S('T1')?clamp(.12+.05*Math.sin(t*3)):(t>=TVON?.08:.12);const hit=Math.sin(t*9)>.6;
 let g=`<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1E5C"/><stop offset="1" stop-color="#6A3FA0"/></linearGradient></defs><rect width="760" height="440" fill="url(#gsky)"/>`;
 for(let i=0;i<14;i++)g+=`<circle cx="${(RND2(i)*760)}" cy="${RND2(i+9)*200}" r="${1.5+RND2(i+3)*2}" fill="#FFF" opacity=".8"/>`;
 g+=`<path d="M0 330 L60 300 L90 320 L140 280 L190 310 L240 290 L300 320 L380 280 L460 310 L540 285 L620 315 L700 290 L760 310 V440 H0Z" fill="#3A2A70"/><rect y="360" width="760" height="80" fill="#4A3A86"/>`;
 g+=`<circle cx="120" cy="90" r="30" fill="#FFF3C4"/><circle cx="134" cy="82" r="28" fill="#2A1E5C"/>`;
 const bx=470+Math.sin(t*2)*20,by=230+Math.sin(t*3)*10;
 g+=`<g transform="translate(${bx} ${by}) ${hit?'scale(1.05)':''}"><path d="M-90 40 Q-100 -70 0 -80 Q100 -70 90 40 Q60 70 0 60 Q-60 70 -90 40Z" fill="${hit?'#E6D6FF':'#8E5BD9'}" stroke="#1B1B26" stroke-width="6"/><path d="M-70 -70 L-90 -130 L-40 -82Z M70 -70 L90 -130 L40 -82Z" fill="#8E5BD9" stroke="#1B1B26" stroke-width="6"/><path d="M-40 -84 L-30 -120 L-10 -96 L0 -126 L10 -96 L30 -120 L40 -84Z" fill="#FFD23F" stroke="#1B1B26" stroke-width="5"/><ellipse cx="-30" cy="-10" rx="18" ry="22" fill="#FFF"/><ellipse cx="30" cy="-10" rx="18" ry="22" fill="#FFF"/><circle cx="-26" cy="-6" r="9" fill="#1B1B26"/><circle cx="26" cy="-6" r="9" fill="#1B1B26"/><path d="M-30 30 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10" fill="none" stroke="#1B1B26" stroke-width="5"/></g>`;
 g+=`<g transform="translate(200 330)"><circle cy="-30" r="26" fill="#FFE14D" stroke="#1B1B26" stroke-width="5"/><path d="M-26 -50 L0 -80 L26 -50Z" fill="#3B7FE0" stroke="#1B1B26" stroke-width="4"/></g>`;
 if(((t*2)%1)<.5)g+=`<circle cx="${260+((t*600)%200)}" cy="300" r="12" fill="#FFB03A"/>`;
 g+=`<rect x="140" y="20" width="480" height="26" rx="8" fill="#1B1B26"/><rect x="146" y="25" width="${468*hp}" height="16" rx="6" fill="#E8413C"/><text x="380" y="72" font-size="26" text-anchor="middle" fill="#FFF" font-family="sans-serif" font-weight="bold">SON BÖLÜM</text>`;
 return g}
function cableSVG(t){const cs=P3(SHELF.X+60,SHELF.Y+20,RZ-4),sk=P3(SOCK.X,SOCK.Y,RZ-4);let h='';const w=10*cs[2];
 const cut=t>=ZAP;const mid=P3(260,330,RZ-4);
 if(!PLUGGED(t)){/* fiş Pıtır'ın elinde */const hx=+$('ThandR').getAttribute('cx'),hy=+$('ThandR').getAttribute('cy');const hide=inR(t,UNPLUG+.1,PTAPE[0]+.6);
  const end=hide?[hx,hy]:[hx,hy];h+=`<path d="M${cs[0]} ${cs[1]} Q${cs[0]+40} ${(cs[1]+end[1])/2+120} ${end[0]} ${end[1]}" fill="none" stroke="${INK}" stroke-width="${w+6}"/><path d="M${cs[0]} ${cs[1]} Q${cs[0]+40} ${(cs[1]+end[1])/2+120} ${end[0]} ${end[1]}" fill="none" stroke="#3A3F4A" stroke-width="${w}"/>`;
  plugInHand=[end[0],end[1]];return h}
 plugInHand=null;
 if(!cut){h+=`<path d="M${cs[0]} ${cs[1]} Q${cs[0]+20} ${mid[1]+40} ${mid[0]} ${mid[1]} T${sk[0]} ${sk[1]-30*sk[2]}" fill="none" stroke="${INK}" stroke-width="${w+6}"/><path d="M${cs[0]} ${cs[1]} Q${cs[0]+20} ${mid[1]+40} ${mid[0]} ${mid[1]} T${sk[0]} ${sk[1]-30*sk[2]}" fill="none" stroke="#3A3F4A" stroke-width="${w}"/>`}
 else{h+=`<path d="M${cs[0]} ${cs[1]} Q${cs[0]+20} ${mid[1]+40} ${mid[0]} ${mid[1]-20*sk[2]}" fill="none" stroke="#3A3F4A" stroke-width="${w}"/><path d="M${mid[0]+16*sk[2]} ${mid[1]+30*sk[2]} L${sk[0]} ${sk[1]-30*sk[2]}" fill="none" stroke="#3A3F4A" stroke-width="${w}"/>`;
  if(t<ZAP+2.5&&Math.sin(t*40)>0)h+=`<path d="M${mid[0]} ${mid[1]} l14 -10 l-8 -6 l16 -12" stroke="#FFE14D" stroke-width="${5*sk[2]}" fill="none"/>`}
 h+=`<rect x="${sk[0]-18*sk[2]}" y="${sk[1]-48*sk[2]}" width="${36*sk[2]}" height="34" rx="6" fill="#3A3F4A" stroke="${INK}" stroke-width="3"/>`;
 return h}
let plugInHand=null;
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 /* ayaklı lamba */
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="${POWER(t)?'#FFE3A0':'#B9A77A'}" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 /* alet kutusu */
 r.push([z(TOOL.Z),cub(TOOL.X,TOOL.Z,300,160,150,'#E8413C','#D0362F','#B02E28')+bill(TOOL.X,150,TOOL.Z,`<path d="M-60 0 V-40 H60 V0" fill="none" stroke="${INK}" stroke-width="12"/>`)]);
 /* yere bırakılan konsol */
 if(t>=PUTDOWN){const on=t<CATSTEP;r.push([z(RUG.Z-200),bill(RUG.X,8,RUG.Z-200,`<g transform="scale(1 .75)">${handheldSVG(on&&t<CATSTEP,t>=WIN)}</g>`,1.1)])}
 /* yere düşen makas */
 if(t>=ZAP+.2){r.push([z(1900),bill(280,10,1900,`<g transform="rotate(170)">${scissorSVG()}</g>`,.9)])}
 return r}
function scissorSVG(){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><path d="M0 0 L170 -20 L175 -8Z" fill="#D9DDE6"/><path d="M0 0 L170 20 L175 8Z" fill="#C9CED8"/><ellipse cx="-40" cy="-26" rx="34" ry="22" fill="none" stroke="#E8413C" stroke-width="16"/><ellipse cx="-40" cy="26" rx="34" ry="22" fill="none" stroke="#E8413C" stroke-width="16"/><circle r="9" fill="#5A6070"/></g>`}
/* elde tutulanlar */
function heldSVG(t,o,p,q){let h='';const P=o.P;
 const hl=[+$('PhandL').getAttribute('cx'),+$('PhandL').getAttribute('cy')],hr=[+$('PhandR').getAttribute('cx'),+$('PhandR').getAttribute('cy')];const mid=[(hl[0]+hr[0])/2,(hl[1]+hr[1])/2];
 const holdingCtrl=t<GIVE&&p.H.m==='hold';const holdingHH=t>=GIVE&&t<PUTDOWN&&!inR(t,WIN,PUTDOWN);
 if(holdingCtrl)h+=`<g transform="translate(${mid[0]} ${mid[1]-10*P.s}) scale(${P.s*.9})"><path d="M-110 -30 Q-130 50 -80 60 Q-50 64 -30 30 H30 Q50 64 80 60 Q130 50 110 -30 Q100 -50 60 -46 H-60 Q-100 -50 -110 -30Z" fill="#F2F4F8" stroke="${INK}" stroke-width="7"/><circle cx="-60" cy="-6" r="14" fill="#5A6070"/><circle cx="62" cy="-14" r="9" fill="#FF6B6B"/><circle cx="80" cy="4" r="9" fill="#5BC0FF"/></g>`;
 if(holdingHH)h+=`<g transform="translate(${mid[0]} ${mid[1]-14*P.s}) scale(${P.s*.85})">${handheldSVG(true,t>=WIN)}</g>`;
 if(inR(t,WIN,PUTDOWN))h+=`<g transform="translate(${hr[0]} ${hr[1]-40*P.s}) scale(${P.s*.8})">${handheldSVG(true,true)}</g>`;
 if(inR(t,FUSED+.3,PBACK2[0]))h+=`<g transform="translate(${hr[0]} ${hr[1]-30*P.s}) scale(${P.s})" stroke="${INK}" stroke-width="6"><circle r="20" fill="#FFD23F"/><circle r="7" fill="#E8B030"/><path d="M0 18 V70 M0 50 H16 M0 64 H12" stroke="#FFD23F" stroke-width="12"/><path d="M0 18 V70" stroke="${INK}" stroke-width="3" fill="none"/></g>`;
 if(inR(t,PTAPE[0]+.5,PBACK1[0]))h+=`<g transform="translate(${hl[0]} ${hl[1]}) scale(${P.s})"><circle r="26" fill="#D8B878" stroke="${INK}" stroke-width="6"/><circle r="11" fill="#FFF" stroke="${INK}" stroke-width="4"/></g>`;
 /* Pıtır: fiş / makas */
 const tr=[+$('ThandR').getAttribute('cx'),+$('ThandR').getAttribute('cy')];const T=o.T;
 if(plugInHand&&!inR(t,UNPLUG+.35,PTAPE[0]+.6))h+=`<g transform="translate(${plugInHand[0]} ${plugInHand[1]}) scale(${T.s})" stroke="${INK}" stroke-width="5"><rect x="-22" y="-30" width="44" height="40" rx="8" fill="#3A3F4A"/><rect x="-14" y="-52" width="8" height="24" fill="#C9CED8"/><rect x="6" y="-52" width="8" height="24" fill="#C9CED8"/></g>`;
 if(inR(t,S('T4'),ZAP+.2)){const cut=faceOf(o,'CUT');const ang=Math.atan2(cut[1]-tr[1],cut[0]-tr[0])*180/Math.PI;const snip=inR(t,HEH,ZAP)?Math.abs(Math.sin(t*14))*12:0;h+=`<g transform="translate(${tr[0]} ${tr[1]}) rotate(${ang}) scale(${T.s*.85})"><g transform="rotate(${-snip} 0 0)">${scissorSVG()}</g></g>`}
 return h}
/* elektrik çarpma, kurum, yıldızlar */
function zapFX(t,o){let h='';const T=o.T;if(!T.vis)return h;const c=[T.x,T.y-150*T.s];
 if(inR(t,ZAP,ZAP+1.0)){const fl=Math.sin(t*70)>0;if(fl)h+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${190*T.s}" ry="${190*T.s}" fill="#FFF6A0" opacity=".55"/>`;
  for(let i=0;i<8;i++){const a=i/8*6.283+t*9;let d=`M${c[0]+Math.cos(a)*120*T.s} ${c[1]+Math.sin(a)*120*T.s}`;for(let j=1;j<4;j++){const r=(120+j*35)*T.s;d+=` L${c[0]+Math.cos(a+(j%2?.2:-.2))*r} ${c[1]+Math.sin(a+(j%2?.2:-.2))*r}`}h+=`<path d="${d}" stroke="#FFE14D" stroke-width="${7*T.s}" fill="none" stroke-linejoin="round"/>`}}
 if(t>=ZAP+.3){const k=1-ramp(t,S('T6')+1,END);h+=`<g opacity="${k}">${[[-60,-190,34],[50,-120,26],[-20,-60,22],[70,-230,18]].map(([x,y,r])=>`<ellipse cx="${T.x+x*T.s}" cy="${T.y+y*T.s}" rx="${r*T.s}" ry="${r*.7*T.s}" fill="#2A2730" opacity=".7"/>`).join('')}</g>`;
  if(inR(t,ZAP+.4,S('T6')-.3)){for(let i=0;i<4;i++){const a=t*5+i*1.57;h+=`<path transform="translate(${T.x+Math.cos(a)*120*T.s} ${T.y-300*T.s+Math.sin(a)*30*T.s}) scale(${T.s})" d="M0 -18 L5 -5 L18 -5 L8 3 L12 16 L0 8 L-12 16 L-8 3 L-18 -5 L-5 -5Z" fill="#FFE14D" stroke="${INK}" stroke-width="4"/>`}}}
 return h}
/* ---------- ATMOSFER ---------- */
function cone(top,rT,rB,yB){const a=P3(top[0]-rT,top[1],top[2]),b=P3(top[0]+rT,top[1],top[2]),c=P3(top[0]+rB,yB,top[2]),d=P3(top[0]-rB,yB,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function pool(X,Z,r){const a=[];for(let i=0;i<30;i++){const u=i/30*6.283;const p=P3(X+Math.cos(u)*r,1,Z+Math.sin(u)*r*.6);a.push(p[0].toFixed(1)+','+p[1].toFixed(1))}return a.join(' ')}
function lightsSVG(t){let h='';if(POWER(t)){const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".6"/>`}
 if(TVLIVE(t)){const a=P3(TV.X,TV.Y,RZ-6);const fl=.85+.15*Math.sin(t*9);h+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${620*a[2]}" ry="${420*a[2]}" fill="url(#tvG)" opacity="${fl}"/><polygon points="${pool(TV.X,RZ-300,600)}" fill="url(#tvG)" opacity=".5"/>`}
 if(POWER(t))for(let i=0;i<18;i++){const ph=((t*.07+RND2(i))%1);const X=LAMP.X+(RND2(i+3)-.5)*500,Y=900-ph*900,Z=LAMP.Z+(RND2(i+9)-.5)*300;const p=P3(X,Y,Z);if(Z-CAM.z>150)h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${(3+RND2(i)*3)*p[2]}" fill="#FFF3C4" opacity="${.6*Math.sin(ph*Math.PI)}"/>`}
 return h}
function darkness(t,o){const dk=(inR(t,FUSED,FUSEON)?.78:0)+(inR(t,ZAP+.05,POWERBACK)?.74:0)+(inR(t,POWERBACK,POWERBACK+.5)?.74*(1-ramp(t,POWERBACK,POWERBACK+.5)):0);if(dk<=0)return '';
 let holes='';const P=o.P;
 if(inR(t,ZAP+.05,CATSTEP)&&P.vis){const hh=t<PUTDOWN?[P.x,P.y-150*P.s]:P3(RUG.X,30,RUG.Z-200);holes+=`<ellipse cx="${hh[0]}" cy="${hh[1]-60*P.s}" rx="${340*P.s}" ry="${300*P.s}" fill="black" opacity=".85"/>`}
 if(inR(t,ZAP,ZAP+1)&&o.T.vis)holes+=`<circle cx="${o.T.x}" cy="${o.T.y-150*o.T.s}" r="${260*o.T.s}" fill="black" opacity=".9"/>`;
 const l=curLine(t);if(l&&o[l.who]&&o[l.who].vis){const f=o[l.who];holes+=`<ellipse cx="${f.x}" cy="${f.y-HGT[l.who]*.55*f.s}" rx="${HGT[l.who]*.6*f.s}" ry="${HGT[l.who]*.55*f.s}" fill="black" opacity=".5"/>`}
 return `<defs><mask id="dkM" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1280" height="2120"><rect x="-100" y="-100" width="1280" height="2120" fill="white"/><g filter="url(#blurM)">${holes}</g></mask></defs><rect x="-100" y="-100" width="1280" height="2120" fill="#0A0F2E" opacity="${dk}" mask="url(#dkM)"/>`}
function hhGlow(t,o){if(!inR(t,ZAP+.05,CATSTEP))return '';const P=o.P;const hh=t<PUTDOWN?[P.x,P.y-150*P.s]:(()=>{const q=P3(RUG.X,30,RUG.Z-200);return [q[0],q[1]]})();return `<circle cx="${hh[0]}" cy="${hh[1]}" r="${260*P.s}" fill="url(#hhG)"/>`}
function overlay(t,o){let h='';
 h+=word(540,640,'PAT!',(t-UNPLUG)/0.8,'#FFFFFF',-6,130);
 h+=word(540,620,'ŞRAK!',(t-TAPED)/0.8,'#D8B878',5,110);
 h+=word(560,620,'KLAK!',(t-FUSED+.05)/0.8,'#E8413C',-5,120);
 h+=word(540,620,'KİLİT!',(t-FUSEON)/0.9,'#FFD23F',5,110);
 h+=word(540,600,'ZIIIRT!',(t-ZAP)/1.0,'#FFE14D',-6,140);
 h+=word(540,600,'KAZANDIN!',(t-WIN)/1.1,'#FFE14D',5,110);
 h+=word(540,620,'BİP!',(t-CATSTEP)/0.8,'#FFFFFF',-5,120);
 {const a=wt('T6','yorum');if(t>=a){const k=back(ramp(t,a,a+.4));h+=`<g transform="translate(540 1690) scale(${k})"><rect x="-420" y="-56" width="840" height="108" rx="54" fill="#8E7CF0" stroke="${INK}" stroke-width="8"/><text y="18" font-size="46" text-anchor="middle" fill="#FFF">SIRADAKİ PLAN NE? YAZ!</text></g>`}}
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
 /* tutulan eşyalar sahibinin hemen önünde */
 $('heldP').innerHTML=heldSVG(t,o,p,q);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t)+hhGlow(t,o);
 $('dark').innerHTML=darkness(t,o)+zapFX(t,o);
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.45,END));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
