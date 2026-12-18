/* ===================== POFİ'NİN İKİZİ — Çizgi Atölye kulübesi ===================== */
let TNOW=0,POSC=null,CUR='PA';const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const GY=1500;const gsOf=z=>Math.min(1765,1650+(z-1)*170);const PS_=.9,TS_=.74;
const XA=520,XT=900,XB=1340,XK=1590,SOCK=1700,COP=[1740,2020],XCP=1880,COPH=330,XN=2160,XMINI=2060,XC=XCP;
const DOG0=240,DOG1=722,DOG2=1108;
/* ---------- zaman ---------- */
const TURN=[E('T1')+.25,E('T1')+.5];
const DG=E('P3')+.05,JUMP0=[DG+.05,DG+.5],LICKA=DG+.85,JUMP=[DG+1.15,DG+1.6],LICKB=DG+1.7,SPIN=[DG+2.05,S('P4')-.15];
const HOP=[E('B1')+.25,E('B1')+.85],BONK=E('B1')+.55,MINI=[BONK+.15,BONK+.55],HISS=BONK+.5,CATJ=[BONK+.9,BONK+1.3];
const REACH=E('Q5')-.1,UNPLUG=E('Q5')+.3,CRISE=[S('R6')-.6,S('R6')-.15];
const OFF=UNPLUG;
/* ---------- yörüngeler ---------- */
function track(k,t){let x=0,y=0;
 if(k==='PA')x=XA;if(k==='PB')x=XB;if(k==='T')x=XT;if(k==='B')x=XK;if(k==='N')x=XN;
 if(k==='PC'){x=XC;y=lerp(-330,215,easeOut(ramp(t,CRISE[0],CRISE[1])))+(t>CRISE[1]?Math.sin((t-CRISE[1])*3)*6:0)}
 if(k==='T'&&inR(t,JUMP[0],JUMP[1]))y=-Math.sin(ramp(t,JUMP[0],JUMP[1])*Math.PI)*25;
 if(k==='D'){x=DOG0;if(t>=JUMP0[0]){const u=ramp(t,JUMP0[0],JUMP0[1]);x=lerp(DOG0,DOG1,easeIO(u));y=Math.sin(u*Math.PI)*430}if(t>=JUMP[0]){const u=ramp(t,JUMP[0],JUMP[1]);x=lerp(DOG1,DOG2,easeIO(u));y=Math.sin(u*Math.PI)*400}}
 if(k==='N'&&inR(t,HOP[0],HOP[1])){const u=ramp(t,HOP[0],HOP[1]);x=lerp(XN,2095,Math.sin(u*Math.PI));y=Math.sin(u*Math.PI)*170}
 if(k==='M'){x=XMINI;y=0}
 if(k==='C'){x=1810;y=COPH;if(t>=CATJ[0]){const u=ramp(t,CATJ[0],CATJ[1]);x=lerp(1810,1250,u);y=COPH+Math.sin(u*Math.PI)*260+u*300}}
 return {x,y}}
/* ---------- kamera ---------- */
const SH=[[0,710,1.45],[TURN[0]+.05,1120,1.48],[S('P1')-.2,930,.95],[S('T4')-.1,900,2.5],[S('P3')-.2,930,.95],[S('P4')-.15,700,1.6],
 [S('B1')-.15,1890,1.35],[S('Q5')-.15,1390,1.45],[CRISE[0]-.25,1890,1.35],[S('T5')-.15,1120,1.48],[E('T5')+.15,1890,1.35]];
function cam0(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;const a=SH[i],p=SH[Math.max(0,i-1)];
 const whip=a[0]===SH[1][0];const dur=whip?.22:.45;const k=i===0?1:easeIO(clamp((t-a[0])/dur));
 const hold=SH[i+1]?SH[i+1][0]-a[0]:3;const zz=1+.02*clamp((t-a[0]-.45)/Math.max(1,hold));
 const z=lerp(p[2],a[2],k)*zz;return {x:lerp(p[1],a[1],k),z,gs:gsOf(z)}}
function shake(t){let s=0;s+=B(t,BONK,10,45,7);s+=B(t,UNPLUG,14,45,6);s+=B(t,E('T5')-.9,6,40,6);return s}
function cam(t){const c=cam0(t);const s=shake(t);return {x:c.x+Math.sin(t*61)*s/c.z,z:c.z,gs:c.gs+Math.cos(t*53)*s}}
function scr(xw,yw,t){const c=cam(t);return [540+(xw-c.x)*c.z,c.gs-yw*c.z]}
const BASE={P:.66,T:.55,B:.6,D:.4,N:.55,C:.42,M:.28};
function POS(t){const c=cam(t);const o={t};
 for(const k of ['PA','PB','PC','T','B','D','N','C','M']){const w=track(k,t);const p=scr(w.x,w.y,t);o[k]={x:p[0],y:p[1],b:p,s:c.z,gy:c.gs,air:w.y>4,walk:0,vis:p[0]>-450&&p[0]<1530,wy:w.y}}
 o.P=o[CUR];return o}
const HH={P:430,T:310,B:330,D:180,N:200,C:120,M:200};
function faceOf(o,k){if(Array.isArray(k))return k;const t=o&&o.t!==undefined?o.t:TNOW;
 if(k==='CAM')return [540,800];if(k==='SOCK')return scr(SOCK,70,t);if(k==='COPY')return scr(XCP,COPH,t);
 const f=o[k];if(!f)return [540,1050];const bk=k[0]==='P'?'P':k;const h=HH[bk]*BASE[bk]/.6;return [f.x,f.y-h*.6*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
/* kim nereye bakar */
function lookFor(k,t){
 if(k==='T'){if(t<TURN[0]+.05)return 'PA';if(t<S('P1'))return 'PB';if(inR(t,S('P1'),E('P1')+.1))return 'PA';if(inR(t,S('Q2'),E('Q2')+.1))return 'PB';
  if(inR(t,S('T3'),E('T4')))return Math.floor(t*2.2)%2?'PA':'PB';if(inR(t,DG,SPIN[1]+.1))return 'D';if(inR(t,S('P4'),E('P4')))return 'PA';if(t>=S('T5')-.2)return 'CAM';return Math.floor(t*1.3)%2?'PA':'PB'}
 if(k==='PA'||k==='PB'){const me=k,other=k==='PA'?'PB':'PA';
  if(t<TURN[0]+.05)return k==='PA'?'T':'CAM';
  if(inR(t,S('P1'),E('Q2')+.2))return other;
  if(inR(t,DG,SPIN[1]))return 'D';
  if(t>=S('P4'))return 'B';
  return 'T'}
 if(k==='PC')return 'CAM';
 if(k==='B'){if(t<S('B1')-.2)return 'PB';if(inR(t,REACH,UNPLUG+.3))return 'SOCK';if(t>=CRISE[0])return 'PC';if(inR(t,HOP[0],CATJ[1]))return 'N';if(inR(t,S('Q5'),REACH))return 'PB';return 'CAM'}
 return 'CAM'}
/* ---------- Pofiler ---------- */
const AMPK={PA:'P',PB:'Q',PC:'R'};
amp=(w,t)=>AMP[w==='P'?AMPK[CUR]:w][Math.round(t*30)]||0;
function PS(t,o){const id=CUR;const f=o[id];const c={S:BASE.P*f.s,px:f.x,py:f.y,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6+(id==='PB'?.0:0)),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},sweat=false,tilt=0;const tg=faceOf(o,lookFor(id,t));
 if(id==='PA'&&t<TURN[0])H={m:'wave'};
 if(id==='PB'&&inR(t,TURN[1],TURN[1]+1.1))H={m:'wave'};
 if(id==='PA'&&inR(t,S('P1'),E('P1')+.2)){H={m:'hips'};brow=-8}
 if(id==='PB'&&inR(t,S('P1'),S('Q2'))){brow=-8;closed='flat'}
 if(id==='PB'&&inR(t,S('Q2'),E('Q2')+.2)){H={m:'point',tg:'PA'};brow=-10}
 if(id==='PA'&&inR(t,S('Q2'),E('Q2')+.2)){brow=-8;closed='flat'}
 if(inR(t,S('P3')-.1,E('P3')+.25)&&id!=='PC'){H={m:'up'};wide=true}
 if(id==='PA'&&inR(t,LICKA,LICKA+.4)&&amp('P',t)<.1)eyes='happy';
 if(id==='PB'&&inR(t,LICKB,LICKB+.4)&&amp('P',t)<.1)eyes='happy';
 if(id==='PA'&&inR(t,S('P4'),E('P4')+.2)){H={m:'hips'};brow=-10}
 if(inR(t,BONK,S('Q5'))&&id!=='PC'){wide=true;closed='flat'}
 if(id==='PB'&&inR(t,S('Q5'),UNPLUG)){H={m:'point',tg:'B'};brow=-12;sweat=true}
 if(id==='PC'){H={m:'wave'};tilt=Math.sin(t*3)*4}
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.35;
 if(!wide&&eyes==='open'&&amp('P',t)<.02&&amp('P',t-.15)<.02){const ph=(t+(id==='PB'?.9:id==='PC'?2:0))%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ---------- Pıtır ---------- */
function TS(t,o){const f=o.T;const c={S:BASE.T*f.s,px:f.x,py:f.y,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(t<TURN[0])H={m:'wave'};
 if(inR(t,TURN[0],TURN[1])){const u=ramp(t,TURN[0],TURN[1]);c.sx=1-.08*Math.sin(u*Math.PI);c.rot+=Math.sin(u*Math.PI)*-8}
 if(inR(t,TURN[1],E('T2')+.3)){wide=true;closed='flat';H={m:'up'};brow=-6}
 if(inR(t,S('T3'),E('T3')+.2))H={m:'shrug'};
 if(inR(t,S('T4'),E('T4')+.2)){H={m:'hips'};brow=-6}
 if(inR(t,JUMP[0],JUMP[1]+.2)){wide=true;closed='flat';c.sy=1-.12*Math.sin(ramp(t,JUMP[0],JUMP[1]+.2)*Math.PI);c.sx=1+.06*Math.sin(ramp(t,JUMP[0],JUMP[1]+.2)*Math.PI)}
 if(inR(t,BONK,S('Q5'))){wide=true;closed='flat'}
 if(t>=S('T5')-.25){wide=true;closed='flat';H={m:'head'};brow=-8}
 c.yaw=t<TURN[0]?-.45:(inR(t,TURN[0],TURN[1])?lerp(-.45,.45,easeIO(ramp(t,TURN[0],TURN[1]))):clamp((tg[0]-f.x)/600,-1,1)*.45);
 if(!wide&&eyes==='open'&&amp('T',t)<.02){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid:0,brow,closed,H,alpha:1});return c}
/* ---------- Fıstık / Mırmır / Bıdık / Dino ---------- */
function DS(t,o){const f=o.D;const S_=BASE.D*f.s;const tg=faceOf(o,lookFor('D',t));
 let tgt=t<JUMP0[1]?null:(t<JUMP[0]?'PA':(t<SPIN[0]?'PB':null));const tp=tgt?faceOf(o,tgt):[f.x,f.y];const dx=tp[0]-f.x;
 const sleep=t<DG;const lk=inR(t,LICKA-.05,LICKA+.4)||inR(t,LICKB-.05,LICKB+.4);const spin=inR(t,SPIN[0],SPIN[1]);
 const yaw=spin?(t-SPIN[0])*14:(tgt?(dx<0?-.6:.6):(t>=DG?.6:0));
 return {S:S_,px:f.x,py:f.y-130*S_,rot:inR(t,JUMP[0],JUMP[1])?lerp(-20,20,ramp(t,JUMP[0],JUMP[1])):(inR(t,JUMP0[0],JUMP0[1])?lerp(-20,20,ramp(t,JUMP0[0],JUMP0[1])):0),sy:sleep?1+.03*Math.sin(t*2):1,yaw,tail:Math.sin(t*(sleep?2:14))*24,earL:0,earR:0,
  eyes:sleep?'closed':(lk?'happy':'open'),pup:spin?[Math.sin(t*20)*9,0]:[clamp(dx/40,-11,11),-4],ps:1,mouth:sleep?'sleep':(lk?'open':'pant')}}
function CS(t,o){const f=o.C;const air=inR(t,CATJ[0],CATJ[1]);const hs=inR(t,HISS-.05,CATJ[1]);
 return {x:f.x,y:f.y,sc:BASE.C*f.s,pose:t<BONK-.1?'loaf':'sit',yaw:0,tilt:air?Math.sin(t*10)*12:0,eyes:t<BONK-.1?'closed':'open',look:[4,2],mouth:hs?'meow':'w',tail:hs?-40:Math.sin(t*2)*18,crown:false,lid:0,sy:hs?1.08:1+.02*Math.sin(t*2)}}
function BS(t,o){const f=o.B;const s=BASE.B*f.s;const tk=amp('B',t);
 const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];let look=[0,0];{const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-110,-100,-150],[110,-100,150]];let mouth='smile',wide=false,worry=false,sweat=false;
 if(inR(t,S('B1'),E('B1'))){const u=Math.sin((t-S('B1'))*5);hands=[[-120,-120+u*20,-150],[200,-170-u*25,150]]}
 if(inR(t,BONK,S('Q5'))){wide=true;worry=true}
 if(inR(t,S('Q5'),UNPLUG)){worry=true;sweat=true}
 if(inR(t,REACH,UNPLUG+.1)){const u=easeOut(ramp(t,REACH,UNPLUG));hands=[[-110,-100,-150],[lerp(110,200,u),lerp(-100,-20,u),150]]}
 if(inR(t,UNPLUG,CRISE[0])){const u=ramp(t,UNPLUG,UNPLUG+.25);hands=[[-160,-260,-150],[lerp(200,130,u),lerp(-20,-250,u),150]];wide=t<UNPLUG+.5}
 if(t>=CRISE[0]){wide=true;worry=true;hands=[[-130,-230,-150],[130,-230,150]]}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11&&!wide&&tk<.02)eyes='blink'}
 return {x:f.x,y:f.y,s,svg:bidikSVG({look,eyes,wide,brow:0,worry,amp:tk,mouth,prop:t*3,hands,sweat,front:true,held:inR(t,UNPLUG,CRISE[0])?`<g transform="translate(${lerp(200,130,ramp(t,UNPLUG,UNPLUG+.25))} ${lerp(-20,-250,ramp(t,UNPLUG,UNPLUG+.25))})"><rect x="-16" y="-22" width="32" height="40" rx="8" fill="#3A3A48" stroke="${INK}" stroke-width="6"/><path d="M-8 -22 v-18 M8 -22 v-18" stroke="#D9DEE8" stroke-width="7"/></g>`:''})}}
function NS_(t,o){const f=o.N;const s=BASE.N*f.s;const tg=faceOf(o,'M');const hop=inR(t,HOP[0],HOP[1]);const sur=inR(t,MINI[0],S('Q5'));
 return {x:f.x,y:f.y,s,svg:dinoSVG({eyes:'open',look:t>=MINI[0]?[-9,4]:[-6,-6],mouth:sur||hop?'open':'smile',flash:false,arm:-30,tail:Math.sin(t*6)*12,rot:hop?-12*Math.sin(ramp(t,HOP[0],HOP[1])*Math.PI):0})}}
function MS(t,o){const f=o.M;const k=easeOut(ramp(t,MINI[0],MINI[1]));const s=BASE.M*f.s*(k>0?1:0);
 return {x:f.x,y:f.y,s,svg:dinoSVG({eyes:'open',look:[9,4],mouth:inR(t,MINI[1],MINI[1]+1)?'open':'smile',flash:false,arm:-30,tail:Math.sin(t*7+1)*12,rot:0})}}
/* ---------- KULÜBE ---------- */
function gradBox(x,y,w,h,c1,c2,K,r=10){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c1}" stroke="${K}" stroke-width="7"/><rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h*.35}" rx="${r*.6}" fill="${c2}" opacity=".45"/>`}
function pine(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-10" width="16" height="30" fill="#7A4A2A"/><path d="M0 -150 L45 -60 L22 -60 L55 0 L-55 0 L-22 -60 L-45 -60Z" fill="${c}" stroke="#2E5A34" stroke-width="5" stroke-linejoin="round"/></g>`}
function windowScene(t,x,y,w,h,id){/* gökyüzü, tepeler, çamlar, bulutlar */let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#daySky)"/>`;
 s+=`<circle cx="${x+w*.75}" cy="${y+h*.25}" r="${w*.12}" fill="#FFE97A"/><circle cx="${x+w*.75}" cy="${y+h*.25}" r="${w*.17}" fill="#FFF3B0" opacity=".4"/>`;
 for(let i=0;i<3;i++){const cx=x+((i*w*.45+t*18+id*90)%(w+200))-100;s+=blobC(cx,y+h*(.18+i*.12),w*.07,'#FFFFFF','#DCEBFA')}
 s+=`<path d="M${x} ${y+h*.72} Q${x+w*.3} ${y+h*.52} ${x+w*.6} ${y+h*.68} T${x+w} ${y+h*.62} V${y+h} H${x}Z" fill="#8ED67A"/><path d="M${x} ${y+h*.84} Q${x+w*.5} ${y+h*.72} ${x+w} ${y+h*.82} V${y+h} H${x}Z" fill="#5FB85A"/>`;
 for(let i=0;i<5;i++)s+=pine(x+w*(.1+i*.2)+RND2(i+id)*20,y+h*(.86+RND2(i*3)*.06),.5+RND2(i+7)*.35,['#3E9A55','#4FAF5E','#2F8A4A'][i%3]);
 for(let i=0;i<2;i++){const bx=x+((t*60+i*170+id*40)%(w+80))-40,by=y+h*.3+i*30+Math.sin(t*3+i)*6;s+=`<path d="M${bx-10} ${by} q5 -7 10 0 q5 -7 10 0" fill="none" stroke="#3A3A48" stroke-width="3"/>`}
 return s}
function logWall(K){let h='';/* yatay kütükler */
 for(let i=0;i<34;i++){const y=1500-(i+1)*62;const c=i%2?'#C98A4E':'#D49A5C';
  h+=`<rect x="-900" y="${y}" width="4200" height="62" fill="${c}"/><rect x="-900" y="${y+4}" width="4200" height="14" fill="#E8B57A" opacity=".55"/><rect x="-900" y="${y+52}" width="4200" height="10" fill="#8A5530" opacity=".6"/>`;
  for(let j=0;j<6;j++){const gx=-800+((i*317+j*733)%4000);h+=`<ellipse cx="${gx}" cy="${y+31}" rx="${18+(j%3)*8}" ry="6" fill="none" stroke="#9A6236" stroke-width="3" opacity=".5"/>`}}
 /* köşe kütük uçları */
 for(const cx of [-120,2560])for(let i=0;i<30;i++){const y=1500-(i+.5)*62;h+=`<circle cx="${cx}" cy="${y}" r="30" fill="#E0AE73" stroke="#8A5530" stroke-width="5"/><circle cx="${cx}" cy="${y}" r="16" fill="none" stroke="#B57A44" stroke-width="3"/><circle cx="${cx}" cy="${y}" r="5" fill="#B57A44"/>`}
 return h}
function sign(t,K){/* ÇİZGİ ATÖLYE tabelası */const x=600,y=320,w=680,hh=170;let h=`<g>`;
 h+=`<path d="M${x+60} ${y} L${x+40} ${y-130} M${x+w-60} ${y} L${x+w-40} ${y-130}" stroke="#6B4430" stroke-width="8"/>`;
 h+=`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="26" fill="#8A5530" stroke="${K}" stroke-width="10"/><rect x="${x+16}" y="${y+16}" width="${w-32}" height="${hh-32}" rx="18" fill="#B57A44" stroke="#6B4430" stroke-width="5"/>`;
 for(let i=0;i<3;i++)h+=`<path d="M${x+30} ${y+50+i*38} Q${x+w/2} ${y+40+i*38} ${x+w-30} ${y+54+i*38}" fill="none" stroke="#9A6236" stroke-width="3" opacity=".6"/>`;
 const L1='ÇIZGI',L2='ATÖLYE',cols=['#FF5A7A','#FFB23F','#FFE14D','#5FE3CF','#5AA8FF','#B68CF2'];let s='';
 [...L1].forEach((ch,i)=>{const yy=y+112+Math.sin(t*2+i)*3;s+=`<text x="${x+90+i*56}" y="${yy}" font-size="76" text-anchor="middle" fill="${cols[i%6]}" stroke="${K}" stroke-width="9" paint-order="stroke">${ch}</text>`;if(ch==='I')s+=`<circle cx="${x+90+i*56}" cy="${yy-70}" r="9" fill="${cols[i%6]}" stroke="${K}" stroke-width="4"/>`});
 [...L2].forEach((ch,i)=>{s+=`<text x="${x+390+i*52}" y="${y+112+Math.sin(t*2+i+5)*3}" font-size="76" text-anchor="middle" fill="${cols[(i+3)%6]}" stroke="${K}" stroke-width="9" paint-order="stroke">${ch}</text>`});
 h+=s;/* kalem süsü + yıldızlar */
 h+=`<g transform="translate(${x-30} ${y+70}) rotate(-30)"><rect x="-14" y="-70" width="28" height="120" fill="#FFD23F" stroke="${K}" stroke-width="6"/><path d="M-14 50 L0 82 L14 50Z" fill="#F4D6A6" stroke="${K}" stroke-width="6"/><path d="M-5 70 L0 82 L5 70Z" fill="${K}"/><rect x="-14" y="-90" width="28" height="22" rx="6" fill="#FF8FAB" stroke="${K}" stroke-width="6"/></g>`;
 for(let i=0;i<4;i++){const sx=x+[40,w-40,w+40,-60][i],sy=y+[-30,-20,140,150][i],sc=.8+.25*Math.sin(t*4+i*2);h+=`<path transform="translate(${sx} ${sy}) scale(${sc})" d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6Z" fill="#FFE97A" stroke="${K}" stroke-width="4"/>`}
 h+=`<text x="${x+w/2}" y="${y+hh+52}" font-size="38" text-anchor="middle" fill="#FFF6E0" stroke="${K}" stroke-width="7" paint-order="stroke">KULÜBESI</text><circle cx="${x+w/2+90}" cy="${y+hh+12}" r="5" fill="#FFF6E0" stroke="${K}" stroke-width="2.5"/>`;
 return h+'</g>'}
function frame(x,y,w,h,inner,col,K){return `<g><rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="10" fill="${col}" stroke="${K}" stroke-width="7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFF8EC" stroke="${K}" stroke-width="5"/>${inner}</g>`}
function miniPofi(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="38" fill="#3EC7B6" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="9" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-8" r="10" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="-11" cy="-5" r="4" fill="${INK}"/><circle cx="13" cy="-7" r="4" fill="${INK}"/><path d="M-10 14 Q0 22 10 14" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function miniPitir(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -34 L-20 -58 M12 -34 L20 -58" stroke="${INK}" stroke-width="4"/><circle cx="-20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><circle cx="20" cy="-60" r="6" fill="#FF6B9A" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="0" rx="40" ry="36" fill="#FF9EC4" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-6" r="15" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-5" r="7" fill="${INK}"/><path d="M-10 16 Q0 24 10 16" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function jar(x,y,c,K){return `<g><rect x="${x-26}" y="${y-60}" width="52" height="60" rx="10" fill="${c}" stroke="${K}" stroke-width="6"/><rect x="${x-30}" y="${y-74}" width="60" height="18" rx="6" fill="#FFF" stroke="${K}" stroke-width="6"/><rect x="${x-18}" y="${y-50}" width="10" height="34" rx="5" fill="#FFF" opacity=".5"/></g>`}
function shelf(x0,x1,y,K){return `<rect x="${x0}" y="${y}" width="${x1-x0}" height="22" rx="6" fill="#8A5530" stroke="${K}" stroke-width="7"/><path d="M${x0+30} ${y+22} l0 34 l34 -34Z M${x1-30} ${y+22} l0 34 l-34 -34Z" fill="#6B4430" stroke="${K}" stroke-width="5"/>`}
function room(t){const K=INK;let h='';
 h+=logWall(K);
 /* tavan kirişleri */
 h+=`<rect x="-900" y="-760" width="4200" height="90" fill="#6B4430" stroke="${K}" stroke-width="8"/>`;
 for(let i=0;i<7;i++){const bx=-500+i*480;h+=`<path d="M${bx} -680 L${bx+60} -680 L${bx+140} -60 L${bx+80} -60Z" fill="#7A4E32" stroke="${K}" stroke-width="7" opacity=".9"/>`}
 /* yuvarlak pencere (sol) */
 {const cx=230,cy=860,r=170;h+=`<defs><clipPath id="rwC"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${r+30}" fill="#8A5530" stroke="${K}" stroke-width="10"/><g clip-path="url(#rwC)">${windowScene(t,cx-r,cy-r,2*r,2*r,1)}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K}" stroke-width="8"/><path d="M${cx-r} ${cy} H${cx+r} M${cx} ${cy-r} V${cy+r}" stroke="#8A5530" stroke-width="16"/><path d="M${cx-r} ${cy} H${cx+r} M${cx} ${cy-r} V${cy+r}" stroke="${K}" stroke-width="4" opacity=".4"/>`;
  h+=`<path d="M${cx-110} ${cy-110} L${cx-60} ${cy-140} L${cx+20} ${cy-60} L${cx-30} ${cy-30}Z" fill="#FFF" opacity=".28"/>`;
  /* saksı pencere önünde */h+=`<rect x="${cx-210}" y="${cy+r+24}" width="420" height="24" rx="8" fill="#8A5530" stroke="${K}" stroke-width="7"/>`;
  [[-130,'#FF8FAB'],[0,'#FFB23F'],[130,'#5AA8FF']].forEach(([dx,c],i)=>{const sw=Math.sin(t*1.6+i)*5;h+=`<g transform="translate(${cx+dx} ${cy+r+24})"><path d="M0 -40 Q${-20+sw} -90 ${-10+sw} -110 M0 -40 Q${18+sw} -80 ${26+sw} -104" stroke="#3E9A55" stroke-width="7" fill="none"/><circle cx="${-10+sw}" cy="-112" r="16" fill="${c}" stroke="${K}" stroke-width="5"/><circle cx="${26+sw}" cy="-106" r="13" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-30 -44 L30 -44 L22 0 L-22 0Z" fill="#E8574A" stroke="${K}" stroke-width="6"/></g>`})}
 /* çerçeveli resimler */
 h+=frame(430,690,200,150,miniPofi(530,775,1.4),'#FFB23F',K);
 h+=frame(450,920,160,120,miniPitir(530,990,1.1),'#5AA8FF',K);
 /* çizim tahtası (orta) */
 h+=`<rect x="770" y="700" width="340" height="300" rx="16" fill="#3E7A5A" stroke="#8A5530" stroke-width="18"/><rect x="770" y="700" width="340" height="300" rx="16" fill="none" stroke="${K}" stroke-width="6"/>`;
 h+=`<g stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"><circle cx="860" cy="820" r="48"/><circle cx="845" cy="810" r="9"/><circle cx="875" cy="806" r="10"/><path d="M845 840 Q860 852 876 840"/><text x="940" y="835" font-size="60" fill="#FFF" stroke="none">=</text><circle cx="1030" cy="820" r="48"/><circle cx="1015" cy="810" r="9"/><circle cx="1045" cy="806" r="10"/><path d="M1015 840 Q1030 852 1046 840"/><text x="940" y="960" font-size="70" fill="#FFE97A" stroke="none" text-anchor="middle">?</text></g>`;
 h+=`<rect x="800" y="1000" width="280" height="18" rx="6" fill="#8A5530" stroke="${K}" stroke-width="5"/><rect x="830" y="988" width="40" height="14" rx="4" fill="#FFF" stroke="${K}" stroke-width="3"/><rect x="900" y="988" width="40" height="14" rx="4" fill="#FF8FAB" stroke="${K}" stroke-width="3"/>`;
 /* raflar + boya kavanozları */
 h+=shelf(1150,1440,800,K)+shelf(1150,1440,1010,K);
 ['#FF5A7A','#FFB23F','#5FE3CF','#5AA8FF'].forEach((c,i)=>h+=jar(1190+i*72,800,c,K));
 h+=`<rect x="1180" y="940" width="70" height="70" rx="10" fill="#B68CF2" stroke="${K}" stroke-width="6"/>`;[0,1,2,3,4].forEach(i=>h+=`<rect x="${1190+i*12}" y="${890+(i%2)*8}" width="8" height="60" fill="${['#FF5A7A','#FFE14D','#5AA8FF','#5FE3CF','#FFB23F'][i]}" stroke="${K}" stroke-width="3"/>`);
 [['#E8574A',60],['#3E9A55',50],['#5AA8FF',66],['#FFB23F',54]].forEach(([c,hh],i)=>h+=`<rect x="${1290+i*34}" y="${1010-hh}" width="30" height="${hh}" rx="4" fill="${c}" stroke="${K}" stroke-width="5"/>`);
 /* kedi rafı + kalem saat */
 h+=shelf(1290,1560,800-0,K).replace('1290','1290');
 {const cx=1500,cy=600;h+=`<g transform="translate(${cx} ${cy})"><circle r="82" fill="#FFF8EC" stroke="${K}" stroke-width="9"/><circle r="70" fill="none" stroke="#FFD23F" stroke-width="10"/>`;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;h+=`<circle cx="${Math.cos(a)*56}" cy="${Math.sin(a)*56}" r="4" fill="${K}"/>`}
  const a1=t*.5,a2=t*6;h+=`<path d="M0 0 L${Math.sin(a1)*34} ${-Math.cos(a1)*34}" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${Math.sin(a2)*50} ${-Math.cos(a2)*50}" stroke="#FF5A7A" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="${K}"/></g>`}
 /* Bıdık atölye panosu */
 h+=`<rect x="1700" y="640" width="320" height="380" rx="14" fill="#E9D3A8" stroke="#8A5530" stroke-width="14"/>`;for(let i=0;i<8;i++)for(let j=0;j<9;j++)h+=`<circle cx="${1730+i*38}" cy="${670+j*40}" r="4" fill="#B08A5A"/>`;
 h+=`<g stroke="${K}" stroke-width="6"><path d="M1760 700 l0 120" stroke="#8C96A8" stroke-width="16" stroke-linecap="round"/><circle cx="1760" cy="700" r="20" fill="none" stroke="#8C96A8" stroke-width="12"/><rect x="1820" y="690" width="70" height="26" rx="8" fill="#E8574A"/><rect x="1846" y="716" width="18" height="90" fill="#8C96A8"/></g>`;
 {const gr=(x,y,r,a,c)=>{let p='';for(let i=0;i<8;i++){const q=a+i/8*Math.PI*2;p+=`${i?'L':'M'}${x+Math.cos(q)*r*1.25} ${y+Math.sin(q)*r*1.25} L${x+Math.cos(q+.2)*r} ${y+Math.sin(q+.2)*r} L${x+Math.cos(q+.58)*r} ${y+Math.sin(q+.58)*r} `}return `<path d="${p}Z" fill="${c}" stroke="${K}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r*.35}" fill="#E9D3A8" stroke="${K}" stroke-width="4"/>`};
  const on=t<OFF?1:0;h+=gr(1950,760,42,t*on*1.5,'#FFB23F')+gr(1890,850,30,-t*on*2,'#5AA8FF')+gr(1960,900,26,t*on*2.4,'#B68CF2')}
 h+=`<path d="M1760 900 q30 -60 70 -20 t70 30" fill="none" stroke="#5AA8FF" stroke-width="6"/><rect x="1740" y="940" width="90" height="56" rx="8" fill="#FFF" stroke="${K}" stroke-width="5"/><path d="M1752 960 h60 M1752 976 h40" stroke="#5AA8FF" stroke-width="5"/>`;
 /* uyarı lambası */
 {const on=t<OFF;const bl=on&&Math.sin(t*9)>0;h+=`<rect x="1830" y="560" width="60" height="24" rx="6" fill="#5A6070" stroke="${K}" stroke-width="6"/><path d="M1835 560 Q1860 500 1885 560Z" fill="${bl?'#FF4B5C':'#8A3A44'}" stroke="${K}" stroke-width="6"/>`}
 /* sağ pencere */
 {const x=2090,y=640,w=300,hh=380;h+=`<rect x="${x-24}" y="${y-24}" width="${w+48}" height="${hh+48}" rx="14" fill="#8A5530" stroke="${K}" stroke-width="9"/>`+`<g><clipPath id="swC"><rect x="${x}" y="${y}" width="${w}" height="${hh}"/></clipPath></g><g clip-path="url(#swC)">${windowScene(t,x,y,w,hh,2)}</g><path d="M${x+w/2} ${y} V${y+hh} M${x} ${y+hh/2} H${x+w}" stroke="#8A5530" stroke-width="16"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="none" stroke="${K}" stroke-width="6"/><path d="M${x+20} ${y+30} L${x+80} ${y+20} L${x+30} ${y+150}Z" fill="#FFF" opacity=".3"/>`;
  h+=`<path d="M${x-60} ${y-50} Q${x-20} ${y+200} ${x-50} ${y+hh+40} L${x+30} ${y+hh+40} Q${x+40} ${y+150} ${x+50} ${y-50}Z" fill="#FF6B6B" stroke="${K}" stroke-width="7"/><path d="M${x+w+60} ${y-50} Q${x+w+20} ${y+200} ${x+w+50} ${y+hh+40} L${x+w-30} ${y+hh+40} Q${x+w-40} ${y+150} ${x+w-50} ${y-50}Z" fill="#FF6B6B" stroke="${K}" stroke-width="7"/><rect x="${x-80}" y="${y-64}" width="${w+160}" height="20" rx="10" fill="#6B4430" stroke="${K}" stroke-width="6"/>`}
 /* çizim bayrakları (ip üzerinde kâğıtlar) */
 {let d='M330 560';const pts=[];for(let i=0;i<=16;i++){const x=330+i*100,y=560+Math.sin(i/16*Math.PI)*90;pts.push([x,y]);d+=` L${x} ${y}`}
  h+=`<path d="${d}" fill="none" stroke="#6B4430" stroke-width="4"/>`;
  pts.slice(0,-1).forEach(([x,y],i)=>{if(x>590&&x<1290)return;const sw=Math.sin(t*2+i)*4;const c=['#FFF8EC','#FFF1F5','#F0FBFF'][i%3];h+=`<g transform="translate(${x+50} ${y+4}) rotate(${sw})"><rect x="-30" y="0" width="60" height="76" fill="${c}" stroke="${K}" stroke-width="4"/><rect x="-6" y="-6" width="12" height="14" fill="#FFD23F" stroke="${K}" stroke-width="3"/>`+
   [`<circle cy="38" r="16" fill="#3EC7B6" stroke="${K}" stroke-width="3"/>`,`<circle cy="38" r="16" fill="#FF9EC4" stroke="${K}" stroke-width="3"/>`,`<path d="M-16 50 L0 18 L16 50Z" fill="#FFE14D" stroke="${K}" stroke-width="3"/>`,`<path d="M-14 30 h28 M-14 40 h20 M-14 50 h24" stroke="#5AA8FF" stroke-width="4"/>`,`<circle cy="38" r="14" fill="#B68CF2" stroke="${K}" stroke-width="3"/>`][i%5]+`</g>`})}
 /* ip ışıkları */
 {let d='M-400 170';const pts=[];for(let i=0;i<=30;i++){const x=-400+i*100,y=170+Math.abs(Math.sin(i/5*Math.PI))*70;pts.push([x,y]);d+=` L${x} ${y}`}h+=`<path d="${d}" fill="none" stroke="#3A3A48" stroke-width="4"/>`;
  pts.forEach(([x,y],i)=>{const c=['#FF5A7A','#FFE14D','#5FE3CF','#5AA8FF','#FFB23F'][i%5];const on=.7+.3*Math.sin(t*3+i*1.7);h+=`<rect x="${x-4}" y="${y}" width="8" height="10" fill="#3A3A48"/><ellipse cx="${x}" cy="${y+24}" rx="11" ry="16" fill="${c}" stroke="${K}" stroke-width="4" opacity="${on}"/><ellipse cx="${x-3}" cy="${y+18}" rx="3" ry="5" fill="#FFF" opacity=".7"/>`})}
 h+=sign(t,K);
 /* asılı lambalar */
 for(const lx of [380,1500]){h+=`<path d="M${lx} -680 V160" stroke="#3A3A48" stroke-width="5"/><path d="M${lx-70} 230 Q${lx} 130 ${lx+70} 230Z" fill="#FFB23F" stroke="${K}" stroke-width="7"/><ellipse cx="${lx}" cy="236" rx="26" ry="14" fill="#FFF6C8" stroke="${K}" stroke-width="5"/>`}
 /* priz + kablo */
 h+=`<rect x="${SOCK-30}" y="1380" width="60" height="76" rx="10" fill="#F4F0E6" stroke="${K}" stroke-width="6"/><circle cx="${SOCK-10}" cy="1418" r="6" fill="${K}"/><circle cx="${SOCK+10}" cy="1418" r="6" fill="${K}"/>`;
 /* süpürgelik */
 h+=`<rect x="-900" y="1470" width="4200" height="30" fill="#6B4430"/>`;
 /* zemin: perspektif tahtalar */
 h+=`<rect x="-1500" y="1500" width="5400" height="1400" fill="#C98A4E"/>`;
 for(let i=-30;i<=30;i++){const xb=1000+i*120;h+=`<path d="M${1000+i*60} 1500 L${1000+i*190} 2900" stroke="#9A6236" stroke-width="4"/>`}
 for(let j=0;j<12;j++){const y=1500+Math.pow(j/11,1.6)*1400;h+=`<path d="M-1500 ${y} H3900" stroke="#A86E3C" stroke-width="${2+j*.6}" opacity=".6"/>`}
 h+=`<rect x="-1500" y="1500" width="5400" height="26" fill="#8A5530" opacity=".25"/>`;
 /* halı */
 h+=`<ellipse cx="940" cy="1600" rx="720" ry="90" fill="#FF8FAB" stroke="${K}" stroke-width="8"/><ellipse cx="940" cy="1600" rx="600" ry="70" fill="#FFE14D"/><ellipse cx="940" cy="1600" rx="480" ry="54" fill="#5FE3CF"/><ellipse cx="940" cy="1600" rx="360" ry="38" fill="#B68CF2"/><ellipse cx="940" cy="1600" rx="240" ry="24" fill="#FFF6E0"/>`;
 return h}
/* sahne önü ve arkası eşyalar (karakterlerin arkasında, zemin üstünde) */
function copier(t){const K=INK;const x0=COP[0],x1=COP[1],top=GY-COPH,on=t<OFF;let h=`<g stroke-linejoin="round">`;
 /* kablo */
 const cab=t<UNPLUG?`M${x0+10} ${GY-30} Q${(x0+SOCK)/2} ${GY+10} ${SOCK} ${1418}`:`M${x0+10} ${GY-30} Q${x0-40} ${GY+20} ${SOCK-40} ${GY-10}`;
 h+=`<path d="${cab}" fill="none" stroke="${K}" stroke-width="12"/><path d="${cab}" fill="none" stroke="#5A6070" stroke-width="6"/>`;
 if(t<UNPLUG)h+=`<rect x="${SOCK-16}" y="1404" width="32" height="40" rx="8" fill="#3A3A48" stroke="${K}" stroke-width="5"/>`;
 /* gövde */
 h+=`<rect x="${x0}" y="${top+60}" width="${x1-x0}" height="${COPH-60}" rx="18" fill="url(#copG)" stroke="${K}" stroke-width="9"/>`;
 h+=`<rect x="${x0+20}" y="${top+170}" width="${x1-x0-40}" height="60" rx="10" fill="#C9D3E6" stroke="${K}" stroke-width="6"/><rect x="${x0+20}" y="${top+240}" width="${x1-x0-40}" height="60" rx="10" fill="#C9D3E6" stroke="${K}" stroke-width="6"/><rect x="${(x0+x1)/2-30}" y="${top+192}" width="60" height="14" rx="7" fill="#5A6070"/><rect x="${(x0+x1)/2-30}" y="${top+262}" width="60" height="14" rx="7" fill="#5A6070"/>`;
 /* üst kapak + tarama ışığı */
 const sc=on?((t*.6)%1):-1;
 h+=`<rect x="${x0-10}" y="${top+40}" width="${x1-x0+20}" height="34" rx="10" fill="#7FE3FF" stroke="${K}" stroke-width="7"/>`;
 if(on&&sc>=0){const sx=x0+sc*(x1-x0);h+=`<rect x="${sx-14}" y="${top+44}" width="28" height="26" fill="#EFFFF0" opacity=".95"/><rect x="${sx-40}" y="${top+44}" width="80" height="26" fill="#B8FFC8" opacity=".5"/>`}
 h+=`<rect x="${x0-14}" y="${top}" width="${x1-x0+28}" height="46" rx="14" fill="#5A6680" stroke="${K}" stroke-width="8"/><rect x="${x0+6}" y="${top+8}" width="${x1-x0-60}" height="10" rx="5" fill="#FFF" opacity=".3"/>`;
 /* kontrol paneli */
 h+=`<rect x="${x0+20}" y="${top+90}" width="${x1-x0-40}" height="64" rx="12" fill="#3A3F52" stroke="${K}" stroke-width="6"/><rect x="${x0+34}" y="${top+102}" width="110" height="40" rx="8" fill="${on?'#9BFFB0':'#2A2E3A'}" stroke="${K}" stroke-width="4"/>`;
 if(on)h+=`<text x="${x0+89}" y="${top+133}" font-size="28" text-anchor="middle" fill="#1F7A3A">x${t>=BONK?99:2}</text>`;
 [['#FF4B5C',0],['#FFE14D',1],['#5AA8FF',2]].forEach(([c,i])=>{const pr=i===0&&inR(t,BONK,BONK+.2);h+=`<circle cx="${x0+175+i*32}" cy="${top+122+(pr?4:0)}" r="${i?11:16}" fill="${c}" stroke="${K}" stroke-width="5"/>`});
 h+=`<circle cx="${x1-28}" cy="${top+108}" r="7" fill="${on&&Math.sin(t*12)>0?'#9BFFB0':'#2A2E3A'}" stroke="${K}" stroke-width="3"/>`;
 /* çıkış tepsisi + kâğıtlar */
 h+=`<path d="M${x1-4} ${top+150} L${x1+60} ${top+130} L${x1+64} ${top+150} L${x1-4} ${top+180}Z" fill="#C9D3E6" stroke="${K}" stroke-width="6"/>`;
 for(let i=0;i<3;i++)h+=`<path d="M${x1} ${top+144-i*7} L${x1+54} ${top+126-i*7}" stroke="#FFF" stroke-width="8"/>`;
 h+=`<text x="${(x0+x1)/2}" y="${GY-24}" font-size="26" text-anchor="middle" fill="#3A3F52">KOPYA-3000</text>`;
 /* kopyalama flaşı */
 const fl=Math.max(t<.35?1-t/.35:0,inR(t,BONK,BONK+.45)?1-ramp(t,BONK,BONK+.45):0);
 if(fl>0)h+=`<rect x="${x0-10}" y="${top+38}" width="${x1-x0+20}" height="38" fill="#FFFFFF" opacity="${fl}"/>`;
 return h+'</g>'}
function sideProps(t){const K=INK;let h='';
 /* şövale (sol) */
 h+=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><path d="M10 ${GY} L80 1060 L150 ${GY} M80 1060 L80 ${GY-20}" stroke="#8A5530" stroke-width="16" fill="none"/><rect x="-20" y="1080" width="200" height="230" rx="8" fill="#FFF8EC"/><rect x="-24" y="1310" width="208" height="18" rx="6" fill="#8A5530"/></g>`;
 h+=`<g transform="translate(80 1190)"><circle r="56" fill="#FFE14D" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${Math.cos(i*.785)*64} ${Math.sin(i*.785)*64} L${Math.cos(i*.785)*86} ${Math.sin(i*.785)*86}" stroke="#FFB23F" stroke-width="8" stroke-linecap="round"/>`).join('')}<circle cx="-18" cy="-8" r="7" fill="${K}"/><circle cx="18" cy="-8" r="7" fill="${K}"/><path d="M-18 16 Q0 30 18 16" fill="none" stroke="${K}" stroke-width="5"/></g>`;
 /* kitaplık (en sol) */
 h+=`<rect x="-420" y="900" width="320" height="600" rx="10" fill="#8A5530" stroke="${K}" stroke-width="9"/>`;for(let r=0;r<4;r++){h+=`<rect x="-400" y="${920+r*145}" width="280" height="125" fill="#6B4430"/>`;for(let b=0;b<7;b++){const hh=80+((r*7+b)*37%40);h+=`<rect x="${-392+b*38}" y="${1045+r*145-hh}" width="32" height="${hh}" rx="4" fill="${['#FF5A7A','#FFB23F','#5FE3CF','#5AA8FF','#B68CF2','#FFE14D','#7CCF6B'][(b+r)%7]}" stroke="${K}" stroke-width="4"/>`}}
 /* saksı bitkisi (sağ) */
 {const x=2300;h+=`<g><path d="M${x-60} ${GY-130} L${x+60} ${GY-130} L${x+44} ${GY} L${x-44} ${GY}Z" fill="#E8574A" stroke="${K}" stroke-width="8"/><rect x="${x-70}" y="${GY-150}" width="140" height="28" rx="8" fill="#FF7A6B" stroke="${K}" stroke-width="7"/>`;
  for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.38+Math.sin(t*1.2+i)*.05;const L_=170+(i%3)*40;const ex=x+Math.cos(a)*L_,ey=GY-150+Math.sin(a)*L_;h+=`<path d="M${x} ${GY-150} Q${(x+ex)/2+(i-3)*14} ${(GY-150+ey)/2} ${ex} ${ey} Q${(x+ex)/2+(i-3)*30} ${(GY-150+ey)/2+30} ${x} ${GY-150}Z" fill="${i%2?'#4FAF5E':'#6CC76A'}" stroke="${K}" stroke-width="6"/>`}h+='</g>'}
 /* boya kovaları zeminde */
 h+=`<g><path d="M1220 ${GY-90} L1310 ${GY-90} L410 ${GY} L340 ${GY}Z" fill="#5AA8FF" stroke="${K}" stroke-width="7"/><ellipse cx="1265" cy="${GY-90}" rx="46" ry="12" fill="#2E7AD0" stroke="${K}" stroke-width="6"/><path d="M1252 ${GY-88} q-4 30 2 46" stroke="#2E7AD0" stroke-width="12" stroke-linecap="round"/></g>`;
 return h}
/* ön plan (kamera önü, zemin altı) */
function front(t){const K=INK;let h='';
 const items=[[120,1730,'pen','#FF5A7A',-20],[300,1760,'paper',0,8],[1500,1740,'pen','#5AA8FF',25],[1700,1770,'tube','#FFE14D',-10],[-120,1750,'paper',0,-6],[2050,1740,'pen','#7CCF6B',-35],[800,1785,'tube','#FF8FAB',12],[1150,1770,'paper',0,-12]];
 for(const [x,y,k,c,r] of items){if(k==='pen')h+=`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-80" y="-12" width="140" height="24" rx="6" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M60 -12 L92 0 L60 12Z" fill="#F4D6A6" stroke="${K}" stroke-width="6"/><path d="M80 -4 L92 0 L80 4Z" fill="${K}"/></g>`;
  if(k==='paper')h+=`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-80 -40 L80 -46 L84 40 L-76 46Z" fill="#FFF" stroke="${K}" stroke-width="5"/><circle cx="-20" cy="0" r="20" fill="none" stroke="#3EC7B6" stroke-width="6"/><circle cx="30" cy="2" r="18" fill="none" stroke="#FF9EC4" stroke-width="6"/></g>`;
  if(k==='tube')h+=`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-60" y="-20" width="110" height="40" rx="10" fill="#FFF" stroke="${K}" stroke-width="6"/><rect x="-40" y="-20" width="50" height="40" fill="${c}" stroke="${K}" stroke-width="5"/><rect x="50" y="-10" width="22" height="20" rx="4" fill="#5A6070" stroke="${K}" stroke-width="5"/><circle cx="84" cy="0" r="9" fill="${c}"/></g>`}
 return h}
function lights(t){let h='';/* pencereden güneş hüzmesi + toz */
 h+=`<path d="M100 700 L360 700 L760 1480 L380 1480Z" fill="url(#sunG)" opacity="${.32+.05*Math.sin(t*1.3)}"/><path d="M2110 680 L2370 680 L2200 1480 L1960 1480Z" fill="url(#sunG)" opacity=".22"/>`;
 for(let i=0;i<16;i++){const ph=((t*.06+RND2(i))%1);const x=180+RND2(i+3)*480+Math.sin(t*.7+i)*30;const y=1450-ph*700;h+=`<circle cx="${x}" cy="${y}" r="${2+RND2(i)*3}" fill="#FFF8D6" opacity="${.8*Math.sin(ph*Math.PI)}"/>`}
 /* ip ışığı haleleri */
 for(let i=0;i<=30;i++){const x=-400+i*100,y=170+Math.abs(Math.sin(i/5*Math.PI))*70+24;const c=['#FF5A7A','#FFE14D','#5FE3CF','#5AA8FF','#FFB23F'][i%5];h+=`<circle cx="${x}" cy="${y}" r="34" fill="${c}" opacity="${.18+.1*Math.sin(t*3+i*1.7)}"/>`}
 for(const lx of [380,1500])h+=`<path d="M${lx-40} 240 L${lx+40} 240 L${lx+170} 620 L${lx-170} 620Z" fill="url(#sunG)" opacity=".25"/>`;
 /* fotokopi parıltısı */
 if(t<OFF)h+=`<ellipse cx="${XCP}" cy="${GY-COPH+56}" rx="200" ry="50" fill="#9BFFB0" opacity="${.25+.12*Math.sin(t*6)}"/>`;
 return h}
/* efektler (ekran) */
function fx(t,o){let h='';const K=INK;
 /* kâğıt fırtınası (Dino kopyası) */
 if(inR(t,BONK,BONK+1.6)){for(let i=0;i<10;i++){const u=t-BONK-RND2(i)*.2;if(u<0)continue;const w=[COP[1]+20+u*(200+RND2(i+2)*300)*(RND2(i+5)>.5?1:-.6),GY-COPH+80+u*260-u*u*90*0+Math.sin(u*8+i)*20-u*(160*RND2(i+9))];
  const p=scr(w[0],GY-w[1],t);const z=cam(t).z;h+=`<g transform="translate(${p[0]} ${p[1]}) rotate(${u*300*(i%2?1:-1)}) scale(${z*.8})" opacity="${1-ramp(u,1.1,1.4)}"><rect x="-26" y="-34" width="52" height="68" fill="#FFF" stroke="${K}" stroke-width="4"/><circle cy="-4" r="12" fill="#8ED67A" stroke="${K}" stroke-width="3"/></g>`}}
 /* yıldız patlaması: Dino kafa vuruşu */
 if(inR(t,BONK,BONK+.4)){const p=scr(COP[1]-30,COPH-40,t);const k=ramp(t,BONK,BONK+.4);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;h+=`<path transform="translate(${p[0]+Math.cos(a)*90*k} ${p[1]+Math.sin(a)*90*k}) scale(${(1-k)*1.2})" d="M0 -16 L5 -5 L16 0 L5 5 L0 16 L-5 5 L-16 0 L-5 -5Z" fill="#FFE97A" stroke="${K}" stroke-width="3"/>`}}
 /* kıvılcım: fiş çekilince */
 if(inR(t,UNPLUG,UNPLUG+.5)){const p=scr(SOCK,80,t);const k=ramp(t,UNPLUG,UNPLUG+.5);for(let i=0;i<10;i++){const a=-Math.PI/2+(RND2(i)-.5)*2.6;const r=40+k*140*RND2(i+3);h+=`<path d="M${p[0]+Math.cos(a)*r*.5} ${p[1]+Math.sin(a)*r*.5} L${p[0]+Math.cos(a)*r} ${p[1]+Math.sin(a)*r}" stroke="#FFE14D" stroke-width="${7*(1-k)+1}" stroke-linecap="round"/>`}h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${60*(1-k)}" fill="#FFF6C8" opacity="${1-k}"/>`}
 /* Pıtır dönüşünde hız çizgileri */
 if(inR(t,TURN[0],TURN[1]+.15)){const k=ramp(t,TURN[0],TURN[1]+.15);for(let i=0;i<9;i++){const y=500+i*140+RND2(i)*40;h+=`<path d="M${-200+k*1400} ${y} h${200+RND2(i)*200}" stroke="#FFFFFF" stroke-width="${8+RND2(i+1)*8}" stroke-linecap="round" opacity="${.7*(1-k)}"/>`}}
 /* Fıstık başı dönüyor: yıldızlar */
 if(inR(t,SPIN[0]+.2,SPIN[1]+.8)){const p=faceOf(o,'D');for(let i=0;i<3;i++){const a=t*5+i*2.1;h+=`<path transform="translate(${p[0]+Math.cos(a)*60*o.D.s} ${p[1]-60*o.D.s+Math.sin(a)*18*o.D.s}) scale(${o.D.s})" d="M0 -12 L4 -4 L12 0 L4 4 L0 12 L-4 4 L-12 0 L-4 -4Z" fill="#FFE14D" stroke="${K}" stroke-width="3"/>`}}
 /* PC çıkarken parıltı */
 if(inR(t,CRISE[0],CRISE[1]+.6)){const p=scr(XC,COPH+40,t);for(let i=0;i<9;i++){const u=ramp(t,CRISE[0]+i*.05,CRISE[1]+.6);if(u<=0||u>=1)continue;const a=RND2(i)*Math.PI*2;h+=`<path transform="translate(${p[0]+Math.cos(a)*140*u} ${p[1]-80*u+Math.sin(a)*60*u}) scale(${(1-u)*1.3})" d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" fill="#9BFFB0" stroke="${K}" stroke-width="3"/>`}}
 return h}
function overlay(T,t,o){let h='';const at=(x,y)=>scr(x,y,t);const cl=x=>clamp(x,170,910);
 {const p=at(XT,330);h+=word(cl(p[0]),p[1]-30,'?!',(t-TURN[1])/0.9,'#FFE14D',-8,140)}
 {const p=at(DOG1-80,340);h+=word(cl(p[0]),p[1],'ŞLAP!',(t-LICKA)/0.7,'#9BE7FF',-8,90)}
 {const p=at(DOG2+90,340);h+=word(cl(p[0]),p[1],'ŞLAP!',(t-LICKB)/0.7,'#9BE7FF',8,90)}
 {const p=at(COP[1]-20,COPH+130);h+=word(cl(p[0]),p[1],'BONK!',(t-BONK)/0.8,'#FFE14D',-6,100)}
 {const p=at(1790,COPH+260);h+=word(cl(p[0]),p[1],'TISSS!',(t-HISS)/0.8,'#D9C7FF',5,86)}
 {const p=at(SOCK,260);h+=word(cl(p[0]),p[1],'ÇAT!',(t-UNPLUG)/0.8,'#FFE14D',6,110)}
 if(T>=E('T5')+.2){const k=back(ramp(T,E('T5')+.2,E('T5')+.6));h+=`<g transform="translate(540 1560) scale(${k})"><rect x="-400" y="-56" width="800" height="108" rx="54" fill="#FF3B5C" stroke="${INK}" stroke-width="8"/><text y="18" font-size="46" text-anchor="middle" fill="#FFF">SENCE HANGİSİ GERÇEK?</text></g>`}
 return h}
/* ---------- çizim ---------- */
function cpPofi(id){$('slot'+id).innerHTML=$('slotP').innerHTML.replace(/ id="[^"]*"/g,'')}
function render(T){const t=T;TNOW=t;TNOW_C=t;const c=cam(t);CUR='PA';const o=POS(t);POSC=o;
 const LT=`translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`;
 $('L2').setAttribute('transform',LT);$('L2').innerHTML=room(t);
 $('LT').setAttribute('transform',LT);$('LT').innerHTML=sideProps(t)+copier(t);
 $('LS').setAttribute('transform',LT);$('LS').innerHTML=lights(t);
 $('slotP').style.display='';
 for(const id of ['PA','PB','PC']){CUR=id;const oo=POS(t);oo.P=oo[id];const p=PS(t,oo);drawPofi(t,p,oo);
  ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
  $('shP').setAttribute('rx',170*p.S/.9);$('shP').setAttribute('cy',oo[id].gy+4);$('shP').setAttribute('cx',oo[id].x);$('shP').style.display=id==='PC'?'none':'';
  cpPofi(id);$('slot'+id).style.display=oo[id].vis&&(id!=='PC'||t>=CRISE[0])?'':'none'}
 CUR='PA';$('slotP').style.display='none';
 const q=TS(t,o),d=DS(t,o),cs=CS(t,o);drawPitir(t,q,o);drawDog(d);drawCat(t,cs);
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 const gs=c.gs;$('shT').setAttribute('rx',140*q.S/.74);$('shT').setAttribute('cy',gs+4);$('shT').setAttribute('cx',o.T.x);
 $('shD').setAttribute('cy',gs+4);$('shD').setAttribute('cx',o.D.x);$('shD').setAttribute('rx',70*o.D.s*(1-clamp(o.D.wy/500)));
 const b=BS(t,o),n=NS_(t,o),m=MS(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${gs+4}" rx="${150*b.s}" ry="${20*b.s}" fill="#0A0C18" opacity=".3"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${gs+4}" rx="${90*n.s*(1-clamp(o.N.wy/300))}" ry="${14*n.s}" fill="#0A0C18" opacity=".3"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`+(m.s>0?`<ellipse cx="${o.M.x}" cy="${gs+4}" rx="${50*m.s/.28*.4}" ry="8" fill="#0A0C18" opacity=".3"/><g transform="translate(${m.x} ${m.y}) scale(${m.s})">${m.svg}</g>`:'');
 for(const [k,id] of [['T','slotT'],['D','slotD'],['C','slotC'],['B','slotB'],['N','slotN']])$(id).style.display=o[k].vis?'':'none';
 if(t>=CATJ[1])$('slotC').style.display='none';
 /* PC fotokopinin arkasından çıkıyor: kopya makinesinin üst kenarında kırp */
 {const top=scr(XCP,COPH,t)[1];$('cClipR').setAttribute('y',-2000);$('cClipR').setAttribute('height',2000+top)}
 $('PR').innerHTML='';$('fx').innerHTML=fx(t,o);
 $('stageFront').setAttribute('transform',LT);$('stageFront').innerHTML=front(t);
 $('SCRV').innerHTML='';
 $('ttl').innerHTML=overlay(T,t,o);$('fade').setAttribute('opacity',0);
 drawCap(T)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
