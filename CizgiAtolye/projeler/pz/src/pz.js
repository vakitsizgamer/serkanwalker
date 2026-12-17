/* ===================== MİNİ PİZZA (gece mutfağı, yakın kadraj, kenar ışığı yok) ===================== */
let TNOW=0,POSC=null;const END=D;
const wt=(lb,pre,n=0)=>{const l=L.find(x=>x.lbl===lb);if(!l)return 0;const ws=l.w.filter(x=>x[2].toLowerCase().replace(/[^a-zçğıöşü]/g,'').startsWith(pre));const w=ws[Math.min(n,ws.length-1)];return w?w[0]:l.s};
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const GY=1500;
const gsOf=z=>Math.min(1765,1650+(z-1)*170);
/* ---------- mekân (dünya x) ---------- */
const OVEN=[330,590],OVC=460,OVH=360,TBL=[920,1300],TCX=1110,TH=150,PEND=1100,WIN=[600,960],FRIDGE=[2080,2380];
const XP=790,XT=1410,XD=1720,XN=1950,XB=200;
const SLX=1050,SRX=1170,BOWLX=1245,PLATEX=1250;
/* ---------- zaman ---------- */
const HOOKE=1.2,REWE=1.8;
const BREAD1=wt('P2','tepsiye'),BREAD2=BREAD1+.45;
const SAUCE=[wt('P3','domates'),E('P3')+.1];
const KETCH=E('P3')+.25,SPLAT=KETCH+.4,LICK=KETCH+1.05;
const CH1=wt('P4','bir',1);
const BOWLG=S('T1')+.15;const HANDS=[S('T2')+.15,S('T2')+.95,S('T2')+1.75];const DUMP=S('T3')-.15;
const TCORN=wt('P6','mısır'),TOLIV=wt('P6','zeytin');const STEAL0=S('P6')+.2,GRAB=STEAL0+1.15,STEAL1=GRAB+1.4;
const BIN=S('P7')+.5;const PRESS=S('B1')+.1,DOOR1=[PRESS+.2,PRESS+.5],TRAYF=[PRESS+.45,PRESS+1.35],DOOR2=[PRESS+1.4,PRESS+1.7];
const SHK=S('B2'),BURST=E('B2')+.35;
const FLY1=[BURST+.05,BURST+.8],FLY2=[E('P8')+.05,E('P8')+.8];
const CATJ=[BURST+.15,BURST+1.05],EAT=[BURST+1.35,S('P8')+.4];
const PICK=FLY2[1],BITE=PICK+.45,YANK=BITE+.75,SNAP=YANK+.45,FRUN=[YANK+.15,YANK+.9];
const wEv={BREAD1,KETCH,CH1,DUMP,GRAB,PRESS,BURST,EAT0:EAT[0],YANK,SNAP};
/* ---------- yörüngeler ---------- */
function track(k,t){let x=0,y=0,walk=0,face=1;
 if(k==='P'){x=XP;if(inR(t,BURST,BURST+.45))y=Math.sin(ramp(t,BURST,BURST+.45)*Math.PI)*70}
 if(k==='T'){x=XT;if(inR(t,BURST,BURST+.45))y=Math.sin(ramp(t,BURST,BURST+.45)*Math.PI)*80;
  if(inR(t,S('T1')-.1,S('T1')+.4))y=Math.sin(ramp(t,S('T1')-.1,S('T1')+.4)*Math.PI)*40;
  if(inR(t,SNAP,SNAP+.3))y=-Math.sin(ramp(t,SNAP,SNAP+.3)*Math.PI)*0}
 if(k==='D'){x=XD;
  if(inR(t,STEAL0,GRAB-.35)){x=lerp(XD,1215,easeIO(ramp(t,STEAL0,GRAB-.35)));walk=1}
  if(inR(t,GRAB-.35,GRAB+.25)){x=1215;y=Math.sin(ramp(t,GRAB-.35,GRAB+.25)*Math.PI)*120}
  if(inR(t,GRAB+.25,STEAL1)){x=lerp(1215,XD,easeIO(ramp(t,GRAB+.25,STEAL1)));walk=1}
  if(inR(t,YANK-.35,YANK+.1)){const u=ramp(t,YANK-.35,YANK+.1);x=lerp(XD,1590,easeOut(u));y=Math.sin(u*Math.PI*.5)*150}
  if(inR(t,YANK+.1,FRUN[1])){const u=ramp(t,YANK+.1,FRUN[1]);x=lerp(1590,2150,u);y=Math.max(0,150*(1-u*2.2));walk=u>.25?1:0}
  if(t>=FRUN[1])x=2150}
 if(k==='N'){x=XN;if(inR(t,BURST,BURST+.5))y=Math.sin(ramp(t,BURST,BURST+.5)*Math.PI)*60}
 if(k==='C'){x=OVC+10;y=OVH;
  if(inR(t,BURST,CATJ[0]))y=OVH+Math.sin(ramp(t,BURST,CATJ[0])*Math.PI)*40;
  if(inR(t,CATJ[0],CATJ[1])){const u=ramp(t,CATJ[0],CATJ[1]);x=lerp(OVC+10,SLX-70,u);y=lerp(OVH,TH,u)+Math.sin(u*Math.PI)*330}
  if(t>=CATJ[1]){x=SLX-70;y=TH}}
 if(k==='B'){x=XB;if(t<BIN)x=-250;else if(t<BIN+1)x=lerp(-250,XB,easeOut(ramp(t,BIN,BIN+1)));walk=inR(t,BIN,BIN+1)?1:0;
  if(t>=BURST){const u=ramp(t,BURST,BURST+.5);x=lerp(XB,-420,easeOut(u));y=Math.sin(u*Math.PI)*160}}
 return {x,y,walk,face}}
/* ---------- kamera (2B: tüm görüntü birlikte) ---------- */
const SH=[[0,760,1.1],[REWE,1100,1.18],[S('P2')-.15,940,1.75],[KETCH-.2,1840,1.75],[S('P4')-.15,800,2.0],[S('T1')-.15,1260,1.75],[S('P5')-.1,1100,1.18],[S('T3')-.15,1260,1.75],
 [E('T3')+.15,800,2.0],[TCORN-.25,1100,1.18],[S('T4')-.1,1260,1.75],[E('T4')+.1,1840,1.75],[S('P7')-.15,520,1.25],[S('B1')+1.6,560,1.6],[SHK-.1,520,1.25],[BURST-.12,760,1.1],[EAT[0]-.2,950,1.6],[S('P8')-.1,800,2.0],[E('P8')+.15,1520,1.5],[S('T5')-.2,1420,1.8]];
function cam0(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;const a=SH[i],p=SH[Math.max(0,i-1)];
 const k=i===0?1:easeIO(clamp((t-a[0])/.45));let x=lerp(p[1],a[1],k),z=lerp(p[2],a[2],k);
 const hold=SH[i+1]?SH[i+1][0]-a[0]:3;z*=1+.025*clamp((t-a[0]-.45)/Math.max(1,hold));
 return {x,z}}
function shake(t){let s=0;if(inR(t,SHK,BURST))s+=ramp(t,SHK,BURST)*7;s+=B(t,BURST,26,40,5);s+=B(t,DUMP+.35,10,40,7);s+=B(t,FLY1[1],6,40,8);return s}
function cam(t){const c=cam0(t);const s=shake(t);return {x:c.x+Math.sin(t*61)*s,z:c.z,gs:gsOf(c.z)+Math.cos(t*53)*s}}
function scr(xw,yw,t){const c=cam(t);return [540+(xw-c.x)*c.z,c.gs-yw*c.z]}
const BASE={P:.66,T:.55,B:.6,D:.4,N:.55,C:.42};
function POS(t){const c=cam(t);const o={t};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);let yb=w.y;if(w.walk&&yb<2)yb+=Math.abs(Math.sin(t*(k==='D'?14:8)))*14;
  const p=scr(w.x,yb,t);o[k]={x:p[0],y:p[1],b:p,s:c.z,gy:c.gs,air:w.y>4,walk:w.walk,vis:p[0]>-350&&p[0]<1430}}
 return o}
const WP={SL:[SLX,TH+20],SR:[SRX,TH+20],BOWL:[BOWLX,TH+40],PLATE:[PLATEX,TH+20],OVEN:[OVC,200],TABLE:[TCX,TH+30],TRAY:[TCX,TH+20]};
function faceOf(o,k){if(Array.isArray(k))return k;const t=o&&o.t!==undefined?o.t:TNOW;
 if(k==='CAM')return [540,900];if(WP[k])return scr(WP[k][0],WP[k][1],t);
 if(k==='CATF'){const c=track('C',t);return scr(c.x,c.y+60,t)}
 if(k==='TSL'){return slicePos('R',t)}
 if(k==='TMOUTH'){const f=o.T;return [f.x+95*f.s,f.y-120*f.s]}
 const f=o[k];if(!f)return [540,1050];const h={P:430,T:310,B:330,D:180,N:200,C:120}[k]*BASE[k]/.6;return [f.x,f.y-h*.6*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(t>=BURST&&t<BURST+.9)return 'OVEN';
 if(inR(t,CATJ[1],EAT[1]+.2)&&(k==='P'||k==='T'))return 'CATF';
 if(inR(t,KETCH,LICK+.3)&&(k==='T'))return 'D';
 if(k==='D'&&inR(t,KETCH-.6,LICK+.2))return 'N';
 if(k==='N'&&inR(t,KETCH-.6,LICK))return 'D';
 if(inR(t,STEAL0,STEAL1)&&k==='D')return 'PLATE';
 if(k==='T'&&inR(t,S('T4'),E('T4')+.4))return Math.sin((t-S('T4'))*4)>0?'PLATE':'CAM';
 if(inR(t,E('T4')+.2,S('P7'))&&k!=='D')return 'D';
 if(inR(t,TRAYF[0],DOOR2[1])&&k!=='B')return 'OVEN';
 if(inR(t,SHK,BURST)&&k!=='B')return 'OVEN';
 if(inR(t,YANK-.4,SNAP+.6)&&k!=='D')return k==='T'?'D':'T';
 if(k==='T'&&t>=S('T5')+.1)return 'CAM';
 if(k==='P'&&inR(t,S('P1'),E('P1')))return 'CAM';
 if(k==='P'&&inR(t,S('P2'),E('P3')))return t<BREAD2?'TRAY':'SL';
 if(k==='P'&&inR(t,S('P4'),S('T1')))return 'SL';
 if(k==='P'&&inR(t,S('P6'),E('P6')))return 'SL';
 if(k==='T'&&inR(t,S('T2'),E('T3')+.6)&&!(l&&l.who==='P'))return 'SR';
 if(k==='D'||k==='N')return t<BURST?'TABLE':'T';
 if(l){if(l.who===k)return k==='P'?'T':(k==='B'?'P':'P');return l.who}
 return k==='P'?'T':'P'}
const PS_=.9,TS_=.74;
/* ---------- POFİ ---------- */
function PS(t,o){const f=o.P;const c={S:BASE.P*f.s,px:f.x,py:f.y,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:.15};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},sweat=false;
 const tg=faceOf(o,lookFor('P',t));
 if(inR(t,S('P1'),E('P1')))H={m:'wave'};
 if(inR(t,BREAD1-.35,BREAD2+.3))H={m:'reach',tg:t<BREAD1+.1?'TRAY':'SL'};
 if(inR(t,SAUCE[0]-.2,SAUCE[1]))H={m:'reach',tg:Math.sin(t*9)>0?'SL':'SR'};
 if(inR(t,CH1-.35,CH1+.6))H={m:'reach',tg:'SL'};
 if(inR(t,S('P5'),E('P5'))){H={m:'point',tg:'T'};brow=-12;closed='flat';wide=true}
 if(inR(t,E('T3')+.05,S('P6')-.2)){H={m:'head'};closed='sad';brow=6}
 if(inR(t,TCORN-.3,GRAB+.4))H={m:'reach',tg:'SL'};
 if(inR(t,S('P7'),E('P7')))H={m:'point',tg:'OVEN'};
 if(inR(t,SHK,BURST)){wide=true;closed='flat';sweat=true;H={m:'hide'}}
 if(inR(t,BURST,BURST+.9)){wide=true;closed='flat';H={m:'up'}}
 if(inR(t,EAT[0],E('P8'))){wide=true;closed='sad';brow=10}
 if(inR(t,S('P8'),E('P8'))){H={m:'point',tg:'CATF'};brow=-10;wide=true;closed='flat'}
 if(inR(t,E('P8'),END)){closed='sad';brow=8;H={m:'hips'}}
 if(t>=S('P1')&&tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.32;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:BASE.T*f.s,px:f.x,py:f.y,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:-.2,glint:true};
 let eyes='open',wide=false,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(inR(t,S('P1'),E('P1')))H={m:'wave2'};
 if(inR(t,S('T1'),HANDS[0]-.1)){wide=true;H={m:'reachL',tg:'BOWL'}}
 if(inR(t,HANDS[0]-.1,E('T2')+.1)){H={m:'reachL',tg:'SR'};const ph=(t-HANDS[0]+.1)%.8;if(ph<.3)H={m:'reachL',tg:'BOWL'}}
 if(inR(t,S('P5'),E('P5'))){closed='flat';wide=true;H={m:'hide'}}
 if(inR(t,DUMP-.2,DUMP+.6))H={m:'both',tg:'SR'};
 if(inR(t,S('T3'),E('T3')+.6)){H={m:'up'};closed='smile'}
 if(inR(t,S('T4'),E('T4')+.2)){H={m:'shrug'};brow=6}
 if(inR(t,SHK,BURST)){wide=true;closed='flat';H={m:'hide'}}
 if(inR(t,BURST,BURST+.9)){wide=true;closed='flat';H={m:'up'}}
 if(inR(t,FLY2[1]-.35,PICK+.2)){H={m:'cup'};wide=true}
 if(inR(t,PICK+.2,YANK+.1))H={m:'reach',tg:'TMOUTH'};
 if(inR(t,YANK+.1,SNAP)){wide=true;closed='flat';H={m:'reach',tg:'TSL'}}
 if(inR(t,SNAP,SNAP+.5)){wide=true;closed='flat';c.sy=.9;c.sx=1.08;H={m:'shrug'}}
 if(t>=SNAP+.5){closed='smile';H={m:'wave'}}
 if(t>=S('T1')&&tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid:0,brow,closed,H,alpha:1});return c}
/* ---------- FISTIK / MIRMIR ---------- */
function DS(t,o){const f=o.D;const S_=BASE.D*f.s;const tg=faceOf(o,lookFor('D',t));const dx=tg[0]-f.x;
 const munch=inR(t,STEAL1,S('P7')+.3)||t>=FRUN[1];const red=inR(t,SPLAT,LICK+.25);
 let mouth=munch?(Math.sin(t*16)>0?'O':'w'):'pant';if(inR(t,SPLAT,SPLAT+.6))mouth='O';if(inR(t,LICK,LICK+.3))mouth='open';
 let yaw=clamp(dx/700,-1,1)*.4;if(track('D',t).walk)yaw=(inR(t,STEAL0,GRAB)||inR(t,YANK,FRUN[1]))?(t<GRAB+.3&&t<YANK-1?-.9:.9):.9;
 if(inR(t,STEAL0,GRAB))yaw=-.9;
 return {S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw,tail:Math.sin(t*(munch?14:9))*24,earL:0,earR:0,eyes:munch&&Math.sin(t*2)>.6?'happy':'open',pup:[clamp(dx/40,-11,11),-6],ps:1,mouth}}
function CS(t,o){const f=o.C;const sleep=t<SHK+.6;const air=inR(t,BURST,CATJ[1]);const eat=t>=EAT[0];
 let mouth='w';if(eat&&t<EAT[1])mouth=Math.sin(t*18)>0?'open':'w';if(inR(t,BURST,BURST+.6))mouth='meow';
 return {x:f.x,y:f.y,sc:BASE.C*f.s,pose:sleep?'loaf':'sit',yaw:air?.5:(eat?.35:0),tilt:air?Math.sin(t*10)*14:0,eyes:sleep?'closed':(eat&&t>EAT[1]?'happy':'open'),look:[eat?14:0,eat?8:4],mouth,tail:Math.sin(t*(air?10:2))*18,crown:false,lid:0,sy:1+.02*Math.sin(t*2)}}
/* ---------- BIDIK + kumanda ---------- */
function remoteSVG(t){const blink=Math.sin(t*9)>0;return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><line x1="40" y1="-60" x2="70" y2="-150"/><circle cx="70" cy="-150" r="10" fill="${blink?'#FF3B5C':'#7A1A2A'}"/><rect x="-60" y="-70" width="140" height="80" rx="16" fill="#5A6070"/><circle cx="-20" cy="-30" r="22" fill="#FF3B30"/><rect x="20" y="-46" width="40" height="12" rx="5" fill="#9BE15D"/><rect x="20" y="-24" width="40" height="12" rx="5" fill="#FFD23F"/></g>`}
function BS(t,o){const f=o.B;const s=BASE.B*f.s;const tk=amp('B',t);
 const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];let look=[0,0];{const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-110,-100,-150],[60,-95,150]];let mouth='smile',worry=false,wide=false;
 if(inR(t,PRESS-.15,PRESS+.15)||inR(t,TRAYF[0],TRAYF[1]))hands=[[-110,-100,-150],[-60,-140,150]];
 if(inR(t,SHK,BURST+1)){wide=true;mouth='wavy';worry=true}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11&&!wide)eyes='blink'}
 const st={look,eyes,wide,brow:wide?-10:0,worry,amp:tk,mouth,prop:t*3,hands,sweat:inR(t,SHK,BURST),front:true,held:`<g transform="translate(-40 -110)">${remoteSVG(t)}</g>`};
 return {x:f.x,y:f.y,s,rot:t>=BURST?-ramp(t,BURST,BURST+.5)*200:0,svg:bidikSVG(st)}}
/* ---------- DİNO ---------- */
function NS_(t,o){const f=o.N;const s=BASE.N*f.s;const sq=inR(t,KETCH-.1,SPLAT);
 const tg=faceOf(o,lookFor('N',t));const st={eyes:inR(t,SPLAT,LICK+.6)?'happy':'open',look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:(inR(t,SPLAT,LICK+.6)||inR(t,BURST,BURST+.6))?'open':'smile',flash:false,arm:sq?-80:-30,tail:Math.sin(t*6)*12,rot:sq?-6:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- yemek parçaları ---------- */
const INKS=INK;
function breadSVG(st){/* st: sauce 0..1, cheese 0..1, pile px, corn, olive, bite, eaten */
 const K=INKS;let h=`<path d="M-70 -6 Q-78 -34 -52 -40 Q-40 -62 0 -60 Q40 -62 52 -40 Q78 -34 70 -6 Q0 6 -70 -6Z" fill="#E7B36A" stroke="${K}" stroke-width="7"/><path d="M-58 -10 Q-62 -30 -44 -34 Q-32 -50 0 -48 Q32 -50 44 -34 Q62 -30 58 -10 Q0 -2 -58 -10Z" fill="#FFE2A8"/>`;
 if(st.sauce>0){const k=st.sauce;h+=`<ellipse cx="0" cy="-26" rx="${52*k}" ry="${16*k}" fill="#E8463A"/>`}
 if(st.cheese>0){const k=st.cheese;for(let i=0;i<9;i++){const a=i*.7;h+=`<path d="M${Math.cos(a)*38*k-8} ${-26+Math.sin(a)*11*k} l16 -4" stroke="#FFD84A" stroke-width="8" stroke-linecap="round"/>`}}
 if(st.corn)for(let i=0;i<5;i++)h+=`<circle cx="${-36+i*18}" cy="${-30+(i%2)*10}" r="6" fill="#FFE14D" stroke="${K}" stroke-width="3"/>`;
 if(st.olive)for(let i=0;i<3;i++)h+=`<circle cx="${-24+i*24}" cy="${-22-(i%2)*10}" r="7" fill="none" stroke="#1B1B1F" stroke-width="5"/>`;
 if(st.pile>0){const p=st.pile;h+=`<path d="M-62 -24 Q${-40} ${-24-p*.6} ${-14} ${-24-p} Q0 ${-30-p*1.08} 14 ${-24-p} Q40 ${-24-p*.6} 62 -24Z" fill="#FFD84A" stroke="${K}" stroke-width="7"/>`;
  for(let i=0;i<Math.min(10,p/12);i++)h+=`<path d="M${-40+RND2(i)*80} ${-30-RND2(i+5)*p*.8} l14 -5" stroke="#FFF1A0" stroke-width="6" stroke-linecap="round"/>`}
 return h}
function sliceState(side,t){if(side==='L')return {sauce:clamp((t-SAUCE[0])/(SAUCE[1]-SAUCE[0])*1.3),cheese:ramp(t,CH1,CH1+.45),pile:0,corn:t>=TCORN,olive:t>=TOLIV};
 let pile=0;HANDS.forEach((h,i)=>{if(t>=h)pile=Math.max(pile,(i+1)*16*easeOut(ramp(t,h,h+.25)))});if(t>=DUMP+.2)pile=lerp(48,150,back(ramp(t,DUMP+.2,DUMP+.55)));
 return {sauce:clamp((t-SAUCE[0])/(SAUCE[1]-SAUCE[0])*1.3-.3),cheese:0,pile,corn:false,olive:false}}
/* dünya konumu (masada / fırında / uçarken) */
function sliceWorld(side,t){const x0=side==='L'?SLX:SRX;const tray=trayWorld(t);
 if(t<TRAYF[0])return {x:x0,y:TH+12,on:t>=(side==='L'?BREAD1:BREAD2),r:0,s:1};
 if(t<BURST)return {x:tray.x+(side==='L'?-80:80),y:tray.y+12,on:true,r:tray.r,s:tray.s};
 if(side==='R'){if(t<FLY1[1]+.1){const u=ramp(t,BURST+.1,FLY1[1]+.1);return {x:lerp(OVC+80,SRX,u),y:lerp(140,TH+12,u)+Math.sin(u*Math.PI)*460,on:true,r:(1-u)*-720,s:1}}
  const u=ramp(t,FLY2[0],FLY2[1]);return {x:lerp(SRX,XT+110,u),y:lerp(TH+12,190,u)+Math.sin(u*Math.PI)*120,on:true,r:0,s:1}}
 const fl=FLY1;const u=ramp(t,fl[0],fl[1]);const st=[OVC+40,140];
 return {x:lerp(st[0],x0,u),y:lerp(st[1],TH+12,u)+Math.sin(u*Math.PI)*(side==='L'?360:460),on:true,r:(1-u)*(side==='L'?540:-720),s:1}}
function trayWorld(t){if(t<TRAYF[0])return {x:TCX,y:TH,r:0,s:1,on:true};const u=ramp(t,TRAYF[0],TRAYF[1]);
 if(t<BURST)return {x:lerp(TCX,OVC,easeIO(u)),y:lerp(TH,150,u)+Math.sin(u*Math.PI)*260,r:Math.sin(u*Math.PI)*-12,s:lerp(1,.6,ramp(t,TRAYF[1]-.25,TRAYF[1])),on:t<TRAYF[1]};
 const v=ramp(t,BURST,BURST+.8);return {x:lerp(OVC,-200,v),y:150+Math.sin(v*Math.PI)*300,r:v*600,s:1,on:v<1}}
function slicePos(side,t){const c=cam(t);const w=sliceWorld(side,t);if(side==='R'&&t>=PICK){const h=pitHand(t);if(h)return h}return scr(w.x,w.y+30,t)}
let PH=null;function pitHand(t){return PH}
function trayTop(x,y,r,s,K){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-150 0 L150 0 L132 16 L-132 16Z" fill="#9AA3B5" stroke="${K}" stroke-width="7"/><path d="M-150 0 L150 0" stroke="#D8DEE8" stroke-width="6"/></g>`}
/* ---------- SET: gece mutfağı ---------- */
function blobC(cx,cy,r,fill,K){return `<g stroke="${K}" stroke-width="6"><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8}" fill="${fill}"/></g><g><circle cx="${cx-r*.7}" cy="${cy+r*.15}" r="${r*.6-3}" fill="${fill}"/><circle cx="${cx+r*.7}" cy="${cy+r*.2}" r="${r*.55-3}" fill="${fill}"/><circle cx="${cx}" cy="${cy-r*.2}" r="${r*.8-3}" fill="${fill}"/></g>`}
function room(t){const K=INK;let h='';
 /* duvar kâğıdı */
 h+=`<rect x="-900" y="-1200" width="4200" height="${GY+1200}" fill="url(#wallDay)"/>`;
 for(let x=-880;x<3300;x+=120)for(let y=-1160;y<GY-560;y+=120){const o=(Math.round(y/120)%2)?60:0;h+=`<g transform="translate(${x+o} ${y})" opacity=".55"><circle r="9" fill="#FFC3A0"/><circle cx="0" cy="-14" r="6" fill="#FFB0B8"/><circle cx="13" cy="0" r="6" fill="#FFB0B8"/><circle cx="0" cy="14" r="6" fill="#FFB0B8"/><circle cx="-13" cy="0" r="6" fill="#FFB0B8"/></g>`}
 h+=`<rect x="-900" y="${GY-580}" width="4200" height="22" fill="#E59A6A" stroke="${K}" stroke-width="5"/>`;
 /* süs bayrakları */
 for(let s=0;s<3;s++){const x0=-300+s*900,x1=x0+900;h+=`<path d="M${x0} 300 Q${(x0+x1)/2} 420 ${x1} 300" fill="none" stroke="${K}" stroke-width="5"/>`;
  for(let i=1;i<9;i++){const u=i/9;const x=lerp(x0,x1,u),y=300+Math.sin(u*Math.PI)*120*.83;const c=['#FF6B6B','#FFD23F','#5BC0FF','#9BE15D','#C9A8FF'][(i+s)%5];const sw=Math.sin(t*2+i+s)*4;h+=`<path d="M${x-28} ${y-4} L${x+28} ${y-4} L${x+sw} ${y+56}Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}}
 /* fayans (tezgâh arkası) */
 h+=`<rect x="-900" y="${GY-560}" width="4200" height="560" fill="#E8F6F2"/>`;
 for(let y=GY-556,r=0;y<GY;y+=44,r++)for(let x=-900+(r%2)*45;x<3300;x+=90)h+=`<rect x="${x+3}" y="${y+3}" width="84" height="38" rx="7" fill="${(r+Math.floor(x/90))%5===0?'#BFE8DE':'#F7FFFC'}" stroke="#B8D8D0" stroke-width="3"/>`;
 /* pencere: gündüz */
 const W0=WIN[0],W1=WIN[1],wy0=470,wy1=960;
 h+=`<rect x="${W0}" y="${wy0}" width="${W1-W0}" height="${wy1-wy0}" fill="url(#daySky)"/>`;
 h+=`<circle cx="${W1-90}" cy="${wy0+90}" r="48" fill="#FFE14D" stroke="#FFB52E" stroke-width="6"/>`;
 for(let i=0;i<3;i++){const cx=W0+((i*170+t*18)%(W1-W0+200))-100;h+=`<g clip-path="url(#winClip)">${blobC(cx,wy0+80+i*70,34+i*6,'#FFFFFF','#9CC9E8')}</g>`}
 h+=`<path d="M${W0} ${wy1-120} Q${W0+120} ${wy1-210} ${W0+240} ${wy1-140} Q${W0+320} ${wy1-200} ${W1} ${wy1-150} L${W1} ${wy1} L${W0} ${wy1}Z" fill="#7CCF6B"/><path d="M${W0} ${wy1-70} Q${W0+200} ${wy1-130} ${W1} ${wy1-80} L${W1} ${wy1} L${W0} ${wy1}Z" fill="#5DB85A"/>`;
 for(const [tx,ts] of [[W0+80,1],[W0+300,.8]])h+=`<rect x="${tx-8}" y="${wy1-150*ts}" width="16" height="${80*ts}" fill="#8A5A3C"/><circle cx="${tx}" cy="${wy1-170*ts}" r="${50*ts}" fill="#4FAF4A" stroke="#2E7D32" stroke-width="5"/><circle cx="${tx-14}" cy="${wy1-182*ts}" r="${12*ts}" fill="#FF6B6B"/>`;
 {const bx=W0+((t*60)%(W1-W0+100))-50;h+=`<path d="M${bx} ${wy0+180} q12 -12 24 0 q12 -12 24 0" fill="none" stroke="#2A2F45" stroke-width="5"/>`}
 h+=`<rect x="${W0}" y="${wy0}" width="${W1-W0}" height="${wy1-wy0}" fill="none" stroke="#FFFFFF" stroke-width="22"/><rect x="${W0-11}" y="${wy0-11}" width="${W1-W0+22}" height="${wy1-wy0+22}" fill="none" stroke="${K}" stroke-width="6"/>`;
 h+=`<line x1="${(W0+W1)/2}" y1="${wy0}" x2="${(W0+W1)/2}" y2="${wy1}" stroke="#FFFFFF" stroke-width="14"/><line x1="${W0}" y1="${(wy0+wy1)/2}" x2="${W1}" y2="${(wy0+wy1)/2}" stroke="#FFFFFF" stroke-width="14"/>`;
 /* perdeler + kornişte saçak */
 h+=`<path d="M${W0-70} ${wy0-40} Q${W0-40} ${wy0+300} ${W0-90} ${wy1+40} L${W0+30} ${wy1+40} Q${W0+50} ${wy0+300} ${W0+40} ${wy0-40}Z" fill="#FF8A8A" stroke="${K}" stroke-width="6"/><path d="M${W1+70} ${wy0-40} Q${W1+40} ${wy0+300} ${W1+90} ${wy1+40} L${W1-30} ${wy1+40} Q${W1-50} ${wy0+300} ${W1-40} ${wy0-40}Z" fill="#FF8A8A" stroke="${K}" stroke-width="6"/>`;
 for(let i=0;i<10;i++)h+=`<circle cx="${W0-60+i*(W1-W0+120)/9}" cy="${wy0+60}" r="7" fill="#FFF" opacity=".8"/>`;
 h+=`<path d="M${W0-100} ${wy0-50} ${Array.from({length:9},(_,i)=>{const x=W0-100+(i+1)*(W1-W0+200)/9;return `Q${x-(W1-W0+200)/18} ${wy0+20} ${x} ${wy0-50}`}).join(' ')}Z" fill="#FFD23F" stroke="${K}" stroke-width="6"/><rect x="${W0-110}" y="${wy0-66}" width="${W1-W0+220}" height="20" rx="10" fill="#8A5A3C" stroke="${K}" stroke-width="5"/>`;
 /* pervaz + saksılar */
 h+=`<rect x="${W0-40}" y="${wy1}" width="${W1-W0+80}" height="24" rx="8" fill="#FFFFFF" stroke="${K}" stroke-width="6"/>`;
 for(const [px,c] of [[W0+40,'#E07A3C'],[W0+180,'#5BC0FF'],[W1-60,'#C9A8FF']])h+=`<g stroke="${K}" stroke-width="5"><path d="M${px} ${wy1} q-30 -50 -10 -90 M${px+6} ${wy1} q20 -60 40 -70 M${px+3} ${wy1} q0 -70 4 -100" fill="none" stroke="#3E9A45" stroke-width="12"/><circle cx="${px+7}" cy="${wy1-102}" r="12" fill="#FF6B6B"/><path d="M${px-26} ${wy1-40} L${px+34} ${wy1-40} L${px+26} ${wy1} L${px-18} ${wy1}Z" fill="${c}"/></g>`;
 /* sol açık raf: tabak/fincan/kitap */
 h+=`<g stroke="${K}" stroke-width="6">`;for(const sy of [620,820]){h+=`<rect x="-160" y="${sy}" width="460" height="20" rx="6" fill="#C98C52"/><path d="M-120 ${sy+20} l20 30 M260 ${sy+20} l-20 30" stroke-width="8"/>`}
 for(let i=0;i<4;i++)h+=`<ellipse cx="${-110+i*36}" cy="${578}" rx="16" ry="42" fill="${['#FFFFFF','#BFE8DE','#FFD3A6','#FFFFFF'][i]}"/>`;
 for(let i=0;i<3;i++){const x=60+i*70;h+=`<path d="M${x-26} ${580} L${x+26} ${580} L${x+20} ${620} L${x-20} ${620}Z" fill="${['#FF6B6B','#5BC0FF','#FFD23F'][i]}"/><path d="M${x+24} 588 q18 4 6 22" fill="none" stroke-width="6"/>`}
 for(let i=0;i<5;i++)h+=`<rect x="${-130+i*34}" y="${820-110+i%2*10}" width="30" height="${110-i%2*10}" rx="4" fill="${['#E8574A','#5BC0FF','#9BE15D','#FFD23F','#C9A8FF'][i]}"/>`;
 h+=`<path d="M60 820 q0 -60 40 -70 q40 10 40 70Z" fill="#F2F2F6"/><path d="M84 770 q16 -30 36 0" fill="none"/><rect x="180" y="760" width="70" height="60" rx="10" fill="#E07A3C"/><path d="M190 760 q20 -60 60 -40" fill="none" stroke="#3E9A45" stroke-width="10"/></g>`;
 /* üst dolaplar (camlı, tabaklı) */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><rect x="1190" y="${GY-1040}" width="780" height="40" rx="10" fill="#5FB8A8"/>`;
 for(let i=0;i<4;i++){const x=1200+i*190;h+=`<rect x="${x}" y="${GY-1000}" width="180" height="300" rx="12" fill="#7FD4C4"/><rect x="${x+22}" y="${GY-978}" width="136" height="200" rx="8" fill="#DFF7FF" stroke-width="5"/><line x1="${x+22}" y1="${GY-880}" x2="${x+158}" y2="${GY-880}" stroke-width="5"/>`;
  for(let j=0;j<3;j++)h+=`<ellipse cx="${x+50+j*40}" cy="${GY-910}" rx="15" ry="26" fill="${['#FFFFFF','#FFD3A6','#FF9EC4'][(i+j)%3]}" stroke-width="4"/>`;
  for(let j=0;j<2;j++)h+=`<rect x="${x+44+j*56}" y="${GY-860}" width="36" height="62" rx="6" fill="${['#FFD23F','#9BE15D','#5BC0FF','#E8574A'][(i+j)%4]}" stroke-width="4"/>`;
  h+=`<circle cx="${x+(i%2?28:152)}" cy="${GY-740}" r="10" fill="#FFD23F" stroke-width="5"/>`}h+='</g>';
 /* askı rayı: kepçe, spatula, tavalar */
 h+=`<rect x="1220" y="${GY-680}" width="720" height="14" rx="7" fill="#9AA3B5" stroke="${K}" stroke-width="5"/>`;
 const hang=[['pan',1270],['ladle',1380],['spat',1460],['pan2',1560],['whisk',1660],['ladle',1740],['pan',1850]];
 for(const [k,x] of hang){const sw=Math.sin(t*1.5+x)*3;let g=`<line x1="0" y1="0" x2="0" y2="24" stroke="${K}" stroke-width="5"/>`;
  if(k==='pan'||k==='pan2'){const r=k==='pan'?46:38;g+=`<rect x="-7" y="20" width="14" height="60" rx="6" fill="#5A3A2E" stroke="${K}" stroke-width="5"/><circle cx="0" cy="${80+r}" r="${r}" fill="${k==='pan'?'#E8574A':'#5BC0FF'}" stroke="${K}" stroke-width="7"/><circle cx="0" cy="${80+r}" r="${r-14}" fill="${k==='pan'?'#C93C32':'#3A9AD6'}"/>`}
  if(k==='ladle')g+=`<rect x="-5" y="20" width="10" height="90" rx="5" fill="#C9D0DC" stroke="${K}" stroke-width="4"/><path d="M-26 108 Q0 150 26 108Z" fill="#C9D0DC" stroke="${K}" stroke-width="5"/>`;
  if(k==='spat')g+=`<rect x="-5" y="20" width="10" height="80" rx="5" fill="#FFD23F" stroke="${K}" stroke-width="4"/><rect x="-20" y="98" width="40" height="50" rx="8" fill="#FFD23F" stroke="${K}" stroke-width="5"/>`;
  if(k==='whisk')g+=`<rect x="-6" y="20" width="12" height="50" rx="5" fill="#9BE15D" stroke="${K}" stroke-width="4"/><path d="M0 70 q-30 40 0 80 q30 -40 0 -80 M0 70 q-12 40 0 80 q12 -40 0 -80" fill="none" stroke="#9AA3B5" stroke-width="4"/>`;
  h+=`<g transform="translate(${x} ${GY-676}) rotate(${sw})">${g}</g>`}
 /* davlumbaz */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><path d="M${OVEN[0]-10} ${GY-600} L${OVEN[1]+10} ${GY-600} L${OVEN[1]-50} ${GY-760} L${OVEN[0]+50} ${GY-760}Z" fill="#D8DEE8"/><rect x="${OVEN[0]+80}" y="${GY-1060}" width="${OVEN[1]-OVEN[0]-160}" height="300" fill="#C9D0DC"/><rect x="${OVEN[0]-10}" y="${GY-616}" width="${OVEN[1]-OVEN[0]+20}" height="20" rx="6" fill="#9AA3B5"/></g>`;
 /* tablolar + saat */
 h+=`<g stroke="${K}" stroke-width="7"><rect x="-120" y="250" width="170" height="210" rx="8" fill="#C28B3C"/><rect x="-100" y="270" width="130" height="170" fill="#FFF1DC"/><circle cx="-35" cy="355" r="46" fill="#3EC7B6"/><circle cx="-50" cy="348" r="7" fill="${K}"/><circle cx="-20" cy="348" r="7" fill="${K}"/><path d="M-50 374 Q-35 386 -20 374" fill="none" stroke-width="5"/>`;
 h+=`<rect x="140" y="300" width="160" height="190" rx="8" fill="#C28B3C"/><rect x="160" y="320" width="120" height="150" fill="#FFF1DC"/><circle cx="220" cy="400" r="40" fill="#FF9EC4"/><circle cx="220" cy="394" r="14" fill="#FFF"/><circle cx="220" cy="396" r="7" fill="${K}"/><path d="M206 360 l-8 -22 M234 360 l8 -22" fill="none" stroke-width="5"/></g>`;
 {const a=t*.6;h+=`<g transform="translate(1100 520)"><circle r="74" fill="#FFF7E0" stroke="${K}" stroke-width="9"/><circle r="74" fill="none" stroke="#FF8A8A" stroke-width="10" transform="scale(.86)"/>${[0,1,2,3].map(i=>`<circle cx="${Math.sin(i*Math.PI/2)*52}" cy="${-Math.cos(i*Math.PI/2)*52}" r="6" fill="${K}"/>`).join('')}<line x1="0" y1="0" x2="${Math.sin(a)*48}" y2="${-Math.cos(a)*48}" stroke="${K}" stroke-width="7" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(a/12)*30}" y2="${-Math.cos(a/12)*30}" stroke="${K}" stroke-width="8" stroke-linecap="round"/><circle r="8" fill="#E8574A"/></g>`}
 /* arka tezgâh (alt dolaplar) */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><rect x="-200" y="${GY-330}" width="2280" height="34" rx="8" fill="#F4E3C8"/><rect x="-190" y="${GY-296}" width="2260" height="260" fill="#E8B878"/>`;
 for(let x=-170;x<2040;x+=200)h+=`<rect x="${x}" y="${GY-276}" width="180" height="220" rx="10" fill="#F6D29A" stroke-width="5"/><rect x="${x+70}" y="${GY-250}" width="40" height="10" rx="5" fill="#FFD23F" stroke-width="4"/>`;
 h+=`<rect x="-190" y="${GY-36}" width="2260" height="36" fill="#B07A44"/></g>`;
 /* tezgâh üstü eşyalar */
 h+=`<g stroke="${K}" stroke-width="6" stroke-linejoin="round">`;
 h+=`<rect x="-120" y="${GY-420}" width="110" height="90" rx="22" fill="#FF8A8A"/><rect x="-100" y="${GY-436}" width="30" height="20" rx="4" fill="#3A3F4E"/><rect x="-60" y="${GY-436}" width="30" height="20" rx="4" fill="#3A3F4E"/><rect x="-20" y="${GY-400}" width="20" height="10" rx="4" fill="#9AA3B5"/>`;
 h+=`<path d="M900 ${GY-330} Q960 ${GY-300} 1020 ${GY-330}Z" fill="#FFF"/><circle cx="930" cy="${GY-346}" r="18" fill="#FF6B6B"/><circle cx="960" cy="${GY-352}" r="18" fill="#FFD23F"/><circle cx="990" cy="${GY-346}" r="18" fill="#9BE15D"/><path d="M960 ${GY-370} q4 -14 14 -16" fill="none"/>`;
 for(let i=0;i<3;i++)h+=`<rect x="${1100+i*56}" y="${GY-330-70-i*14}" width="44" height="${70+i*14}" rx="10" fill="#DDEFFF"/><rect x="${1104+i*56}" y="${GY-330-40-i*8}" width="36" height="${36+i*8}" rx="6" fill="${['#FFD23F','#E8A060','#C9813A'][i]}"/><rect x="${1096+i*56}" y="${GY-330-82-i*14}" width="52" height="16" rx="5" fill="#E8574A"/>`;
 h+=`<rect x="1555" y="${GY-470}" width="90" height="140" rx="20" fill="#C9A8FF"/><rect x="1575" y="${GY-450}" width="50" height="40" rx="10" fill="#DFF7FF"/><circle cx="1600" cy="${GY-370}" r="12" fill="#FFD23F"/>`;
 h+=``;
 h+=`<path d="M1720 ${GY-330} l-14 -70 l60 0 l-14 70Z" fill="#E07A3C"/><path d="M1736 ${GY-400} q-30 -60 0 -100 M1746 ${GY-400} q30 -70 50 -60 M1740 ${GY-400} q0 -80 10 -110" fill="none" stroke="#3E9A45" stroke-width="12"/>`;
 h+=`<rect x="1860" y="${GY-460}" width="70" height="130" rx="12" fill="#5BC0FF"/><rect x="1870" y="${GY-480}" width="50" height="24" rx="6" fill="#3A3F4E"/><rect x="1950" y="${GY-400}" width="60" height="70" rx="10" fill="#FFF"/><path d="M2010 ${GY-385} q22 10 0 34" fill="none"/>`;
 h+='</g>';
 /* buzdolabı */
 h+=`<g stroke="${K}" stroke-width="9" stroke-linejoin="round"><rect x="${FRIDGE[0]}" y="${GY-900}" width="${FRIDGE[1]-FRIDGE[0]}" height="880" rx="30" fill="#FFFFFF"/><line x1="${FRIDGE[0]}" y1="${GY-600}" x2="${FRIDGE[1]}" y2="${GY-600}"/><rect x="${FRIDGE[0]+24}" y="${GY-840}" width="16" height="160" rx="8" fill="#9AA3B5"/><rect x="${FRIDGE[0]+24}" y="${GY-560}" width="16" height="220" rx="8" fill="#9AA3B5"/>`;
 h+=`<rect x="${FRIDGE[0]+100}" y="${GY-840}" width="110" height="90" rx="6" fill="#FFF7E0" stroke-width="5" transform="rotate(-6 ${FRIDGE[0]+155} ${GY-795})"/><circle cx="${FRIDGE[0]+140}" cy="${GY-800}" r="22" fill="#3EC7B6" stroke-width="4"/><circle cx="${FRIDGE[0]+180}" cy="${GY-790}" r="18" fill="#FF9EC4" stroke-width="4"/><circle cx="${FRIDGE[0]+155}" cy="${GY-844}" r="10" fill="#E8574A" stroke-width="4"/>`;
 h+=`<circle cx="${FRIDGE[0]+220}" cy="${GY-520}" r="22" fill="#FFD23F" stroke-width="5"/><rect x="${FRIDGE[0]+100}" y="${GY-480}" width="80" height="60" rx="6" fill="#9BE15D" stroke-width="5"/><path d="M${FRIDGE[0]+200} ${GY-430} l20 -30 l20 30Z" fill="#5BC0FF" stroke-width="5"/></g>`;
 /* sarkıt lamba */
 h+=`<line x1="${PEND}" y1="-600" x2="${PEND}" y2="230" stroke="#5A3A2E" stroke-width="10"/><path d="M${PEND-120} 330 Q${PEND} 200 ${PEND+120} 330Z" fill="#FFD23F" stroke="${K}" stroke-width="8"/><ellipse cx="${PEND}" cy="332" rx="44" ry="14" fill="#FFF7D0" stroke="${K}" stroke-width="5"/>`;
 /* zemin: sıcak dama karo, perspektif */
 h+=`<rect x="-900" y="${GY}" width="4200" height="700" fill="#E9C9A0"/>`;
 const rows=[0,22,50,86,132,190,262,350];for(let r=0;r<rows.length-1;r++){const y0=GY+rows[r],y1=GY+rows[r+1];const sc=1+rows[r]/220,sc1=1+rows[r+1]/220;
  for(let i=-14;i<22;i++){const X=TCX+i*130;const a0=TCX+(X-TCX)*sc,a1=TCX+(X+130-TCX)*sc,b0=TCX+(X-TCX)*sc1,b1=TCX+(X+130-TCX)*sc1;
   h+=`<path d="M${a0} ${y0} L${a1} ${y0} L${b1} ${y1} L${b0} ${y1}Z" fill="${(i+r)%2?'#FFF4E2':'#F0A878'}"/>`}}
 h+=`<ellipse cx="${TCX}" cy="${GY+70}" rx="560" ry="56" fill="#FFB08A" stroke="${K}" stroke-width="6" opacity=".95"/><ellipse cx="${TCX}" cy="${GY+70}" rx="500" ry="42" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 14"/>`;
 return h}
function ovenSVG(t){const K=INK;const x0=OVEN[0],x1=OVEN[1],top=GY-OVH;
 const on=t>=DOOR2[0]&&t<BURST;const sh=inR(t,SHK,BURST)?Math.sin(t*60)*ramp(t,SHK,BURST)*6:0;
 let dOpen=0;if(inR(t,DOOR1[0],DOOR2[1]))dOpen=Math.min(easeOut(ramp(t,DOOR1[0],DOOR1[1])),1-easeIO(ramp(t,DOOR2[0],DOOR2[1])));if(t>=BURST)dOpen=1;
 let h=`<g transform="translate(${sh} 0)" stroke="${K}" stroke-width="9" stroke-linejoin="round">`;
 h+=`<path d="M${x0} ${top} L${x0+30} ${top-40} L${x1+30} ${top-40} L${x1} ${top}Z" fill="#D8DEE8"/>`;
 for(const bx of [x0+70,x0+190])h+=`<ellipse cx="${bx+15}" cy="${top-20}" rx="44" ry="11" fill="#3A3F4E" stroke-width="5"/>`;
 h+=`<path d="M${x1} ${top} L${x1+30} ${top-40} L${x1+30} ${GY-40} L${x1} ${GY}Z" fill="#9AA3B5"/>`;
 h+=`<rect x="${x0}" y="${top}" width="${x1-x0}" height="${OVH}" rx="14" fill="#C9D0DC"/><rect x="${x0}" y="${top}" width="${x1-x0}" height="66" rx="12" fill="#5A6070"/>`;
 for(let i=0;i<3;i++)h+=`<circle cx="${x0+40+i*50}" cy="${top+33}" r="16" fill="#E9EEF6" stroke-width="5"/><line x1="${x0+40+i*50}" y1="${top+33}" x2="${x0+40+i*50+Math.sin(i+(on?t*0:0))*10}" y2="${top+20}" stroke-width="5"/>`;
 const disp=on?`8:0${Math.max(0,Math.floor(9-(t-DOOR2[0])*2.6))%10}`:(t>=BURST?'!!!':'0:00');
 h+=`<rect x="${x1-100}" y="${top+14}" width="84" height="38" rx="6" fill="#10141E" stroke-width="5"/><text x="${x1-58}" y="${top+44}" font-size="28" text-anchor="middle" fill="${on||t>=BURST?'#FF5A3C':'#3A7A6A'}" stroke="none">${disp}</text>`;
 const dy=top+90,dh=OVH-110;
 if(dOpen<.99){const k=1-dOpen;h+=`<g transform="translate(0 ${GY-20}) scale(1 ${k}) translate(0 ${-(GY-20)})"><rect x="${x0+18}" y="${dy}" width="${x1-x0-36}" height="${dh}" rx="12" fill="#E9EEF6"/><rect x="${x0+44}" y="${dy+40}" width="${x1-x0-88}" height="${dh-80}" rx="10" fill="${on?'#FF8A3C':'#2A2F45'}"/>`;
  if(on)h+=`<rect x="${x0+44}" y="${dy+40}" width="${x1-x0-88}" height="${dh-80}" rx="10" fill="#FFE14D" opacity="${.25+.2*Math.sin(t*12)}" stroke="none"/>`;
  if(inR(t,SHK,BURST)){const g=ramp(t,SHK,BURST);h+=`<path d="M${x0+60} ${dy+dh-40} Q${x0+130} ${dy+dh-40-g*120} ${x1-60} ${dy+dh-40}Z" fill="#FFD84A" stroke-width="6"/>`}
  h+=`<rect x="${x0+60}" y="${dy+14}" width="${x1-x0-120}" height="16" rx="8" fill="#9AA3B5" stroke-width="6"/></g>`}
 else h+=`<rect x="${x0+18}" y="${dy}" width="${x1-x0-36}" height="${dh}" rx="12" fill="#1A1E2A"/><path d="M${x0+18} ${GY-20} L${x1-18} ${GY-20} L${x1+60} ${GY+30} L${x0-60} ${GY+30}Z" fill="#E9EEF6"/>`;
 if(on)h+=`<circle cx="${x1-58}" cy="${top+33}" r="0"/>`;
 h+='</g>';
 if(inR(t,SHK,BURST))for(let i=0;i<4;i++){const ph=((t*1.6+i*.25)%1);h+=`<circle cx="${x0+60+i*50+Math.sin(t*5+i)*10}" cy="${top-60-ph*160}" r="${16+ph*26}" fill="#C9CED8" opacity="${.55*(1-ph)}"/>`}
 return h}
function tableSVG(t){const K=INK;const x0=TBL[0],x1=TBL[1],ty=GY-TH;let h=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round">`;
 h+=`<rect x="${x0+24}" y="${ty+20}" width="26" height="${TH-20}" fill="#6B4430"/><rect x="${x1-50}" y="${ty+20}" width="26" height="${TH-20}" fill="#6B4430"/>`;
 h+=`<path d="M${x0+20} ${ty-60} L${x1-20} ${ty-60} L${x1} ${ty} L${x0} ${ty}Z" fill="#F4F0E6"/>`;
 for(let i=0;i<8;i++)for(let j=0;j<2;j++)if((i+j)%2){const ax=x0+20+i*(x1-x0-40)/8,bx=x0+20+(i+1)*(x1-x0-40)/8;const k0=j*.5,k1=(j+1)*.5;const f=(x,k)=>lerp(x,TCX+(x-TCX)*(x1-x0)/(x1-x0-40),k);h+=`<path d="M${f(ax,k0)} ${ty-60+60*k0} L${f(bx,k0)} ${ty-60+60*k0} L${f(bx,k1)} ${ty-60+60*k1} L${f(ax,k1)} ${ty-60+60*k1}Z" fill="#E8574A" stroke="none" opacity=".85"/>`}
 h+=`<path d="M${x0+20} ${ty-60} L${x1-20} ${ty-60} L${x1} ${ty} L${x0} ${ty}Z" fill="none"/><path d="M${x0} ${ty} L${x1} ${ty} L${x1-6} ${ty+40} Q${TCX} ${ty+52} ${x0+6} ${ty+40}Z" fill="#E8574A"/>`;
 for(let i=0;i<6;i++)h+=`<path d="M${x0+30+i*75} ${ty+6} l0 36" stroke="#F4F0E6" stroke-width="16" opacity=".8"/>`;
 h+=`</g>`;
 /* ekmek poşeti */
 h+=`<g stroke="${K}" stroke-width="6"><path d="M${x0+20} ${ty-10} L${x0+28} ${ty-90} Q${x0+60} ${ty-104} ${x0+92} ${ty-90} L${x0+100} ${ty-10}Z" fill="#F6E7C8" opacity=".95"/><rect x="${x0+40}" y="${ty-60}" width="40" height="30" rx="8" fill="#E7B36A"/></g>`;
 /* tabak (sosis) */
 const sausN=t<GRAB?4:0;h+=`<g stroke="${K}" stroke-width="6"><ellipse cx="${PLATEX}" cy="${ty-28}" rx="62" ry="15" fill="#F2F2F6"/>`;for(let i=0;i<sausN;i++)h+=`<rect x="${PLATEX-48+i*24}" y="${ty-48}" width="22" height="34" rx="11" fill="#E98A8A" transform="rotate(${-20+i*12} ${PLATEX-37+i*24} ${ty-31})"/>`;h+='</g>';
 /* peynir kâsesi (Pıtır alana kadar) */
 if(t<BOWLG)h+=bowlSVG(BOWLX,ty-50,1);
 /* mısır/zeytin kâsesi */
 h+=`<g stroke="${K}" stroke-width="6"><path d="M${x0+110} ${ty-50} Q${x0+140} ${ty-14} ${x0+170} ${ty-50}Z" fill="#7FC4B8"/><circle cx="${x0+128}" cy="${ty-52}" r="7" fill="#FFE14D" stroke-width="3"/><circle cx="${x0+150}" cy="${ty-54}" r="7" fill="#1B1B1F" stroke-width="3"/></g>`;
 /* tepsi + dilimler */
 const tr=trayWorld(t);if(t<TRAYF[0])h+=trayTop(TCX,ty-22,0,1,K);
 for(const sd of ['L','R']){const w=sliceWorld(sd,t);if(!w.on||t>=TRAYF[0])continue;h+=`<g transform="translate(${w.x} ${GY-w.y}) rotate(${w.r})">${breadSVG(sliceState(sd,t))}</g>`}
 return h}
function bowlSVG(x,y,s,tip=0){const K=INK;return `<g transform="translate(${x} ${y}) rotate(${tip}) scale(${s})" stroke="${K}" stroke-width="7" stroke-linejoin="round"><path d="M-56 -10 Q-40 -18 0 -16 Q40 -18 56 -10 Q46 30 0 34 Q-46 30 -56 -10Z" fill="#FFF" /><path d="M-48 -12 Q-20 -40 0 -30 Q24 -44 48 -12Z" fill="#FFD84A"/><path d="M-56 -10 Q0 4 56 -10" fill="none" stroke-width="5"/><path d="M-40 4 Q0 14 40 4" fill="none" stroke="#7FC4B8" stroke-width="8"/></g>`}
/* uçan/elde tutulan nesneler (karakterlerin önünde) */
function props(t,o,p,q){let h='';const K=INK;
 /* tepsi uçuşu + dilimler */
 if(t>=TRAYF[0]){const tr=trayWorld(t);if(tr.on){const a=scr(tr.x,tr.y,t),z=cam(t).z;h+=trayTop(a[0],a[1],tr.r,tr.s*z,K);
   if(t<BURST)for(const sd of ['L','R']){const w=sliceWorld(sd,t);const b=scr(w.x,w.y,t);h+=`<g transform="translate(${b[0]} ${b[1]}) rotate(${w.r}) scale(${z*tr.s})">${breadSVG(sliceState(sd,t))}</g>`}}}
 if(t>=BURST){const z=cam(t).z;
  /* Pofi'nin dilimi (kedi yiyor) */
  {const w=sliceWorld('L',t);const b=scr(w.x,w.y,t);let st=sliceState('L',t);let sc=1;if(t>=EAT[0])sc=Math.max(0,1-ramp(t,EAT[0],EAT[1]));
   if(sc>.02){let cut='';if(t>=EAT[0])cut=`<g>${[0,1,2].map(i=>`<circle cx="${-70+sc*140+i*0}" cy="${-30+i*14}" r="${22}" fill="#000"/>`).join('')}</g>`;
    h+=`<g transform="translate(${b[0]} ${b[1]}) rotate(${w.r}) scale(${z})"><clipPath id="eatC"><rect x="${-80}" y="-140" width="${160*sc}" height="160"/></clipPath><g clip-path="url(#eatC)">${breadSVG(st)}</g></g>`}
   if(inR(t,EAT[0],EAT[1]))for(let i=0;i<5;i++){const ph=((t*2+i*.2)%1);h+=`<circle cx="${b[0]+(-40+RND2(i)*80)*z}" cy="${b[1]-ph*90*z}" r="${5*z}" fill="#E7B36A" stroke="${K}" stroke-width="2" opacity="${1-ph}"/>`}}
  /* Pıtır'ın dağ dilimi */
  {let pos=null,r=0;const w=sliceWorld('R',t);if(t<PICK||!PH){pos=scr(w.x,w.y,t);r=w.r}
   if(t>=PICK&&PH){if(t<YANK){const u=ramp(t,PICK,PICK+.25);const a=scr(w.x,w.y,t);pos=[lerp(a[0],PH[0],u),lerp(a[1],PH[1]-10*z,u)]}
    else{const d=o.D;const dm=[d.x+(d.x>o.T.x?-40:40)*d.s,d.y-150*d.s];pos=dm;r=-20}}
   let st=sliceState('R',t);if(t>=BITE)st={...st,pile:st.pile*.75};
   /* peynir ipi */
   if(inR(t,BITE,SNAP)){const m=toW(q,[400,520]);const k=1-.25*ramp(t,YANK,SNAP);h+=`<path d="M${m[0]} ${m[1]} Q${(m[0]+pos[0])/2} ${Math.max(m[1],pos[1])+60*z*k} ${pos[0]} ${pos[1]-40*z}" fill="none" stroke="#FFD84A" stroke-width="${16*z*k}" stroke-linecap="round"/><path d="M${m[0]} ${m[1]} Q${(m[0]+pos[0])/2} ${Math.max(m[1],pos[1])+60*z*k} ${pos[0]} ${pos[1]-40*z}" fill="none" stroke="${K}" stroke-width="${3*z}" opacity=".5"/>`}
   if(!(t>=FRUN[1]+.6))h+=`<g transform="translate(${pos[0]} ${pos[1]}) rotate(${r}) scale(${z*(t>=PICK?.85:1)})">${breadSVG(st)}</g>`}}
 /* peynir avucu: Pofi */
 if(inR(t,CH1-.05,CH1+.5)){const hx=+$('PhandR').getAttribute('cx'),hy=+$('PhandR').getAttribute('cy');const z=cam(t).z;for(let i=0;i<8;i++){const ph=((t-CH1)*2.4+i/8)%1;h+=`<path d="M${hx+(RND2(i)-.5)*40*z} ${hy+ph*70*z} l${10*z} ${-3*z}" stroke="#FFD84A" stroke-width="${6*z}" stroke-linecap="round"/>`}}
 /* malzemeler: mısır/zeytin elde */
 /* Pıtır kâse elinde */
 if(t>=BOWLG&&t<DUMP+.7){const hl=[+$('ThandL').getAttribute('cx'),+$('ThandL').getAttribute('cy')];const z=cam(t).z;let tip=0,x=hl[0]+20*z,y=hl[1]-10*z;
  if(t>=DUMP-.2){const u=ramp(t,DUMP-.2,DUMP+.3);tip=-130*easeIO(u);const sr=slicePos('R',t);x=lerp(x,sr[0]+30*z,u);y=lerp(y,sr[1]-150*z,u)}
  h+=bowlSVG(x,y,z*.85,tip);
  HANDS.forEach(hh=>{if(inR(t,hh-.05,hh+.4)){const hr=[+$('ThandL').getAttribute('cx'),+$('ThandL').getAttribute('cy')];for(let i=0;i<9;i++){const ph=((t-hh)*2.6+i/9)%1;h+=`<path d="M${hr[0]+(RND2(i+hh)-.5)*50*z} ${hr[1]+ph*80*z} l${10*z} ${-3*z}" stroke="#FFD84A" stroke-width="${6*z}" stroke-linecap="round"/>`}}});
  if(inR(t,DUMP+.05,DUMP+.5)){const sr=slicePos('R',t);for(let i=0;i<16;i++){const ph=((t-DUMP)*2.2+i/16)%1;h+=`<path d="M${sr[0]+(RND2(i)-.5)*90*z} ${sr[1]-140*z+ph*110*z} l${12*z} ${-4*z}" stroke="#FFD84A" stroke-width="${7*z}" stroke-linecap="round"/>`}}}
 /* Dino ketçap */
 if(inR(t,KETCH-.7,LICK+.4)){const n=o.N;const s=BASE.N*n.s;const hx=n.x-70*s,hy=n.y-112*s;const z=cam(t).z;
  h+=`<g transform="translate(${hx} ${hy}) rotate(-75) scale(${z*.9})" stroke="${K}" stroke-width="6"><rect x="-18" y="-60" width="36" height="70" rx="12" fill="#E8463A"/><path d="M-8 -60 L-4 -80 L4 -80 L8 -60Z" fill="#FFF"/><rect x="-14" y="-40" width="28" height="22" rx="4" fill="#FFF" stroke-width="3"/></g>`;
  if(inR(t,KETCH,SPLAT+.05)){const d=o.D;const ds=BASE.D*d.s;const nose=[d.x+0*ds,d.y-130*ds+21*ds];const u=ramp(t,KETCH,SPLAT);const sx=hx-60*z,sy=hy-10*z;const ex=lerp(sx,nose[0],u),ey=lerp(sy,nose[1],u)-Math.sin(u*Math.PI)*40*z;h+=`<path d="M${sx} ${sy} Q${(sx+ex)/2} ${Math.min(sy,ey)-50*z} ${ex} ${ey}" fill="none" stroke="#E8463A" stroke-width="${12*z}" stroke-linecap="round"/>`}}
 /* Fıstık'ın kırmızı burnu */
 if(inR(t,SPLAT,LICK+.25)){const d=o.D;const ds=BASE.D*d.s;const nx=d.x,ny=d.y-130*ds+16*ds;h+=`<ellipse cx="${nx}" cy="${ny}" rx="${34*ds}" ry="${24*ds}" fill="#E8463A" stroke="${K}" stroke-width="${4*ds}" opacity="${1-ramp(t,LICK,LICK+.25)}"/>`;
  if(inR(t,LICK,LICK+.3))h+=`<path d="M${nx-10*ds} ${ny+40*ds} Q${nx+20*ds} ${ny-30*ds} ${nx+30*ds} ${ny}" stroke="#FF7FA0" stroke-width="${22*ds}" fill="none" stroke-linecap="round"/>`}
 /* Fıstık ağzında sosisler */
 if(t>=GRAB&&t<S('P7')+.3){const d=o.D;const ds=BASE.D*d.s;const mx=d.x,my=d.y-130*ds+50*ds;const munch=t>=STEAL1;const n=munch?Math.max(1,3-Math.floor((t-STEAL1)/1.2)):3;for(let i=0;i<n;i++)h+=`<rect x="${mx-60*ds+i*40*ds}" y="${my-14*ds}" width="${60*ds}" height="${28*ds}" rx="${14*ds}" fill="#E98A8A" stroke="${K}" stroke-width="${4*ds}" transform="rotate(${-10+i*10} ${mx} ${my})"/>`}
 /* Pıtır'ın başındaki peynir */
 if(t>=SNAP-.05){const u=ramp(t,SNAP-.05,SNAP+.25);const top=toW(q,[400,262]);const z=q.S/.55;const yy=top[1]-lerp(200,0,easeOut(u))*z;
  h+=`<g transform="translate(${top[0]} ${yy}) rotate(${q.rot}) scale(${z*(.5+.25*back(u))} ${z*(.38+.17*back(u))})" stroke="${K}" stroke-width="7"><path d="M-120 20 Q-110 -40 -40 -50 Q0 -70 40 -50 Q110 -40 120 20 Q110 70 96 90 Q84 60 70 40 Q50 80 30 100 Q20 50 0 40 Q-20 70 -40 90 Q-50 50 -70 40 Q-90 70 -100 80 Q-110 50 -120 20Z" fill="#FFD84A"/><path d="M-60 -30 l20 -6 M20 -36 l24 -4" stroke="#FFF1A0" stroke-width="8" stroke-linecap="round"/></g>`}
 return h}
/* peynir seli (ön plan) */
function flood(t){if(t<BURST)return '';const K=INK;const u=ramp(t,BURST,BURST+1.3);const xr=lerp(OVEN[1],2300,easeOut(u));const lv=lerp(14,28,u);let d=`M${OVEN[0]-200} ${GY+60} L${OVEN[0]-200} ${GY-lv}`;
 for(let x=OVEN[0]-200;x<=xr;x+=40){d+=` L${x} ${GY-lv-Math.sin(x*.03+t*5)*8-(x>xr-160?(xr-x)/160*30:0)}`}d+=` Q${xr+40} ${GY-10} ${xr+20} ${GY+60}Z`;
 let h=`<path d="${d}" fill="#FFD84A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`;
 for(let i=0;i<10;i++){const x=OVEN[0]+i*170;if(x>xr-60)break;h+=`<path d="M${x} ${GY-lv+14} q30 -10 60 0" stroke="#FFF1A0" stroke-width="7" fill="none" stroke-linecap="round"/>`}
 if(t<BURST+.8){const k=ramp(t,BURST,BURST+.8);for(let i=0;i<10;i++){const a=-Math.PI/2+(RND2(i)-.5)*2.4;const r=k*(300+RND2(i+9)*300);h+=`<circle cx="${OVC+Math.cos(a)*r}" cy="${GY-200+Math.sin(a)*r+k*k*300}" r="${22*(1-k*.5)}" fill="#FFD84A" stroke="${K}" stroke-width="6"/>`}}
 return h}
function fgSil(t){return ''}
/* ---------- yazılar ---------- */
function overlay(t,o){let h='';
 const at=(x,y)=>scr(x,y,t);
 {const p=at(1180,330);h+=word(p[0],p[1],'TAK!',(t-BREAD1)/0.7,'#FFE14D',-6,90);}
 {const d=o.D;h+=word(clamp(d.x,200,880),d.y-260*d.s,'FIŞŞ!',(t-SPLAT)/0.8,'#FF6A5C',6,110)}
 {const p=at(1200,420);h+=word(p[0],p[1],'FLOP!',(t-DUMP-.2)/0.9,'#FFE14D',-5,130)}
 {const d=o.D;h+=word(clamp(d.x,200,880),d.y-280*d.s,'HAM!',(t-GRAB)/0.7,'#FF9EC4',-6,100)}
 {const p=at(OVC,560);h+=word(clamp(p[0],220,860),p[1],'BİİP!',(t-PRESS)/0.8,'#9BE15D',5,100)}
 h+=word(540,700,'KABUUM!',(t-BURST)/1.0,'#FFE14D',-6,150);
 {const c=o.C;if(inR(t,BURST+.1,BURST+1.1))h+=word(clamp(c.x,200,880),c.y-200*c.s,'MİYAAAV!',(t-BURST-.1)/1.0,'#D9C7FF',-4,80)}
 {const c=o.C;h+=word(clamp(c.x+60,200,880),c.y-220*c.s,'HAM HUM!',(t-EAT[0]-.2)/1.0,'#FF9EC4',5,80)}
 h+=word(540,760,'ŞLAP!',(t-SNAP)/0.8,'#FFE14D',-5,130);
 /* geri sarma */
 if(inR(t,HOOKE,REWE)){const k=ramp(t,HOOKE,REWE);for(let i=0;i<14;i++){const y=((i*140+t*2600)%1920);h+=`<rect x="0" y="${y}" width="1080" height="${10+RND2(i)*16}" fill="#FFF" opacity=".18"/>`}
  h+=`<g transform="translate(540 960)" opacity="${Math.sin(k*Math.PI)*1.2}"><circle r="130" fill="#14121E" fill-opacity=".7"/><path d="M-10 -60 L-90 0 L-10 60Z M80 -60 L0 0 L80 60Z" fill="#FFF"/></g>`}
 {const a=S('T5');if(t>=a){const k=back(ramp(t,a,a+.4));h+=`<g transform="translate(540 470) scale(${k})"><rect x="-430" y="-56" width="860" height="108" rx="54" fill="#FF3B5C" stroke="${INK}" stroke-width="8"/><text y="18" font-size="44" text-anchor="middle" fill="#FFF">SIRADAKİ TARİF NE OLSUN?</text></g>`}}
 return h}
/* ---------- çizim ---------- */
function storyT(t){if(t<HOOKE)return BURST-.2+t*.95;if(t<REWE){const k=ramp(t,HOOKE,REWE);return lerp(BURST-.2+HOOKE*.95,REWE,easeIn(k))}return t}
function render(T){const t=storyT(T);TNOW=t;TNOW_C=t;let c=cam(t);
 if(T<REWE&&T>=HOOKE){/* geri sararken kadraj sabit */}
 const o=POS(t);POSC=o;
 const LT=`translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`;
 $('L2').setAttribute('transform',LT);$('L2').innerHTML=room(t);
 $('LT').setAttribute('transform',LT);$('LT').innerHTML=ovenSVG(t)+tableSVG(t);
 $('LS').setAttribute('transform',LT);$('LS').innerHTML=lights(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),cs=CS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);drawDog(d);drawCat(t,cs);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 PH=[+$('ThandR').getAttribute('cx'),+$('ThandR').getAttribute('cy')];
 const gs=c.gs;
 $('shP').setAttribute('rx',170*p.S/.9);$('shP').setAttribute('cy',gs+4);$('shP').setAttribute('cx',o.P.x);$('shT').setAttribute('rx',140*q.S/.74);$('shT').setAttribute('cy',gs+4);$('shT').style.display=o.T.air?'none':'';$('shD').setAttribute('cy',gs+4);$('shD').setAttribute('rx',70*o.D.s);$('shD').style.display=o.D.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`${o.B.air?'':`<ellipse cx="${o.B.x}" cy="${gs+4}" rx="${150*b.s}" ry="${20*b.s}" fill="#0A0C18" opacity=".45"/>`}<g transform="translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${gs+4}" rx="${90*n.s}" ry="${14*n.s}" fill="#0A0C18" opacity=".45"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 for(const [k,id] of [['P','slotP'],['T','slotT'],['D','slotD'],['C','slotC'],['B','slotB'],['N','slotN']])$(id).style.display=o[k].vis?'':'none';
 $('PR').innerHTML=props(t,o,p,q);
 $('stageFront').setAttribute('transform',LT);$('stageFront').innerHTML=flood(t);
 {const sc=$('stageChars');if(t>=CATJ[0])sc.appendChild($('slotC'));else sc.insertBefore($('slotC'),sc.firstChild)}
 $('ttl').innerHTML=overlay(T,o);$('fade').setAttribute('opacity',Math.max(ramp(T,END-.4,END),inR(T,HOOKE-.05,HOOKE+.05)?.5:0));
 if(T>=REWE||T<HOOKE)drawCap(T);else $('cap').style.display='none'}
function lights(t){let h='';
 h+=`<path d="M${WIN[0]} 470 L${WIN[1]} 470 L${WIN[1]+520} ${GY-340} L${WIN[0]+180} ${GY-340}Z" fill="url(#sunG)" opacity="${.35+.05*Math.sin(t*1.3)}"/>`;
 for(let i=0;i<14;i++){const ph=((t*.06+RND2(i))%1);const x=WIN[0]+120+RND2(i+3)*600+Math.sin(t*.7+i)*30;const y=GY-360-ph*700;h+=`<circle cx="${x}" cy="${y}" r="${2+RND2(i)*3}" fill="#FFF8D6" opacity="${.7*Math.sin(ph*Math.PI)}"/>`}
 if(t>=DOOR2[0]&&t<BURST)h+=`<circle cx="${OVC}" cy="${GY-130}" r="${220+20*Math.sin(t*10)}" fill="url(#haloG)" opacity=".6"/>`;
 return h}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
