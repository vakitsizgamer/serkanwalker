/* ===================== BIDIK'IN ZEKA MAKİNESİ (test / bilgi yarışması) ===================== */
let TNOW=0,POSC=null;const END=D;const EV=DATA.EV;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2200,RY=4200;
/* ---------- zaman çizelgesi (ses dosyalarından) ---------- */
const REV=EV.REVEAL+.35,BAN=EV.BANNER,TIM1=EV.TIM1,TIM2=EV.TIM2,TIM3=EV.TIM3,BZ1=EV.BUZZ1,BZ2=EV.BUZZ2,BOOM=EV.BOOM;
const sp=k=>[S(k),E(k)];const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const ENTER=[S('T1')-.55,S('T1')+.25];             /* Pıtır koşarak gelir */
const HOT=[S('B2')+.9,S('B2')+2.3];                /* Bıdık sıcak koltuğa yürür */
const OUTRO=E('P9')+.05;
/* ---------- mekân ---------- */
const M={X:250,Z:2030,W:560,D:240,H:720};const MF=M.Z-M.D/2;   /* makine, ön yüz Z */
const LAMP={X:-1150,Z:2000},SOFA={X:-470,Z:2110},RUG={X:-60,Z:1560};
const SPOT={T:[-220,1480],B0:[900,1850],B1:[730,1560]};
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){X=-760;Z=1700}
 if(k==='T'){const u=easeOut(ramp(t,ENTER[0],ENTER[1]));X=lerp(-1500,SPOT.T[0],u);Z=SPOT.T[1];if(inR(t,ENTER[0],ENTER[1]-.05))walk=2;
  if(iS(t,'T1'))Y=Math.abs(Math.sin((t-S('T1'))*Math.PI*3))*55;
  if(inR(t,S('T2')+1.6,E('T2')))Y=hop(t,S('T2')+1.6,S('T2')+2.1,70);
  if(iS(t,'T7'))Y=Math.abs(Math.sin((t-S('T7'))*Math.PI*2.6))*30}
 if(k==='B'){const u=easeIO(ramp(t,HOT[0],HOT[1]));X=lerp(SPOT.B0[0],SPOT.B1[0],u);Z=lerp(SPOT.B0[1],SPOT.B1[1],u);if(inR(t,HOT[0],HOT[1]))walk=1;
  if(inR(t,BOOM,BOOM+.6))Y=hop(t,BOOM,BOOM+.6,160)}
 if(k==='N'){X=M.X+110;Z=M.Z-110;Y=M.H;if(t>=BOOM){const u=ramp(t,BOOM,BOOM+1.0);X=lerp(M.X+110,350,easeOut(u));Z=lerp(M.Z-110,1650,u);Y=lerp(M.H,0,u)+Math.sin(u*Math.PI)*600}}
 if(k==='D'){X=-500;Z=1300;if(inR(t,BZ1,BZ1+.3)||inR(t,BZ2,BZ2+.3))Y=hop(t,Math.floor(t)>=BZ2?BZ2:BZ1,(Math.floor(t)>=BZ2?BZ2:BZ1)+.3,40);
}
 if(k==='C'){X=M.X-140;Z=M.Z-110;Y=M.H;
  if(t>=BOOM){const u=ramp(t,BOOM,BOOM+1.1);X=lerp(M.X-140,1150,easeOut(u));Z=lerp(M.Z-110,1700,u);Y=lerp(M.H,0,u)+Math.sin(u*Math.PI)*700;
   if(t>=BOOM+1.1){X=1150;Z=1700;Y=0}}}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:240};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
/* ---------- kamera ---------- */
function fr(x,zf,W,fy=1560){const d=Math.max(W*.88,700);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
const CAMS=[
 [0,fr(560,1900,1250,1500),60],
 [ENTER[0]-.1,fr(-250,1650,1450,1640),50],
 [S('P2')-.1,fr(-300,1600,1300,1640),60],
 [TIM1[0],fr(20,1520,900,1560),70],
 [S('T2')+1.5,fr(60,1560,1050,1640),40],
 [S('P3')-.05,fr(-300,1600,1300,1640),40],
 [S('P4')-.05,fr(-300,1600,1300,1640),40],
 [TIM2[0],fr(20,1520,900,1560),70],
 [E('T3')-.2,fr(60,1560,1050,1640),40],
 [S('P5')-.05,fr(-300,1600,1300,1640),40],
 [S('T4')-.05,fr(40,1520,1000,1580),40],
 [S('B2')-.05,fr(480,1700,1300,1640),40],
 [S('P8')-.05,fr(520,1600,1200,1640),60],
 [TIM3[0],fr(620,1560,850,1560),60],
 [S('B3')-.05,fr(480,1640,1200,1640),140],
 [BOOM,fr(100,1700,1700,1660),40],
 [S('T7')+.3,fr(250,1600,1500,1640),50],
 [S('P9')-.05,fr(-420,1600,1300,1640),60]];
function camAt3(t){let i=0;for(let j=0;j<CAMS.length;j++)if(t>=CAMS[j][0])i=j;const a=CAMS[i],t1=CAMS[i+1]?CAMS[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));
 const c={x:a[1].x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h};
 let sh=0;if(inR(t,BZ1,BZ1+.4))sh=10*(1-(t-BZ1)/.4);if(inR(t,BZ2,BZ2+.4))sh=10*(1-(t-BZ2)/.4);
 if(inR(t,S('B3')+2.5,BOOM))sh=4+8*ramp(t,S('B3')+2.5,BOOM);if(inR(t,BOOM,BOOM+1))sh=26*(1-(t-BOOM));
 c.x+=Math.sin(t*83)*sh;c.h+=Math.cos(t*71)*sh*.8;return c}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*(w.walk===2?16:10)))*(w.walk===2?22:14);
  const p=P3(w.X,yb,w.Z),g=P3(w.X,0,w.Z);o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>5,walk:w.walk}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [540,1050];if(k==='M')return wp(M.X,470,MF);
 const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(){return null}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l.who;return null}
/* kim nereye bakar: konuşana; konuşan dinleyene; soru/sayaçta makineye */
function lookFor(k,t){const sp_=speaker(t);
 if(t>=BOOM&&t<BOOM+1.2)return 'M';
 if(iS(t,'P9'))return k==='P'?'CAM':'P';
 if(k==='P'){if(sp_==='P')return t>S('B2')?'B':'T';return sp_==='B'?'B':(sp_==='T'?'T':'M')}
 if(k==='T'){if(inR(t,TIM1[0],TIM1[1])||inR(t,TIM2[0],TIM2[1]))return 'M';if(iS(t,'T4'))return 'CAM';if(sp_==='T')return t>S('B2')?'B':'P';return sp_||'M'}
 if(k==='B'){if(t<S('T1'))return 'CAM';if(inR(t,TIM3[0],E('B3')))return 'M';if(sp_==='B')return 'P';return sp_||'T'}
 if(k==='D'||k==='N'){return sp_||'M'}
 return 'T'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('P',t));
 if(iS(t,'P2',0,.2)||iS(t,'P4',0,.2)||iS(t,'P8',0,.2))H={m:'holdUp'};
 if(iS(t,'P3')){H={m:'point',tg:'M'};lid=.25}
 if(iS(t,'P5')){H={m:'shrug'};lid=.3;closed='flat'}
 if(iS(t,'T4',.2,.4)){H={m:'chin'};lid=.35;brow=-6;closed='flat'}
 if(inR(t,TIM1[0],TIM1[1])||inR(t,TIM2[0],TIM2[1])||inR(t,TIM3[0],TIM3[1])){H={m:'chin'};lid=.2}
 if(inR(t,BOOM,BOOM+1.4)){wide=true;H={m:'head'};closed='flat'}
 if(iS(t,'T7')){H={m:'hips'};closed='smile'}
 if(iS(t,'P9',0,1)){H={m:'wave'};closed='smile'}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(inR(t,BOOM,BOOM+.5)){const q=Math.exp(-(t-BOOM)*8);c.sy*=1-.1*q;c.sx=1+.08*q}
 if(!wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(inR(t,ENTER[0],E('T1')+.2)){H={m:'up'};wide=true}
 if(iS(t,'P2')||iS(t,'P4')){H={m:'hips'};lid=.15}
 for(const T of [TIM1,TIM2])if(inR(t,T[0],T[1])){H={m:'chin'};lid=.35;brow=-10;closed='flat';c.rot=Math.sin(t*3)*4}
 if(iS(t,'T2')){H={m:'count'};brow=-6;closed='flat';if(t>S('T2')+1.55){H={m:'up'};closed='smile';wide=true;brow=0}}
 if(iS(t,'T3')){H={m:'point',tg:[f.x+60,f.y-900*f.s]};closed='smile';lid=.1}
 for(const B of [BZ1,BZ2])if(inR(t,B,B+.7)){wide=true;closed='flat';H={m:'cup'};const q=Math.exp(-(t-B)*7);c.sy=1-.12*q;c.sx=1+.1*q}
 if(inR(t,BZ1+.7,E('P3')+.2)){H={m:'shrug'};closed='flat';lid=.35;brow=-8}
 if(inR(t,BZ2+.7,S('T4'))){wide=true;closed='flat';H={m:'cup'}}
 if(iS(t,'T4')){H={m:'fling'};wide=true;brow=8;closed='flat';c.rot=Math.sin(t*6)*5}
 if(inR(t,S('B2'),BOOM)){H={m:'hips'};lid=.25;closed='smile'}
 if(inR(t,TIM3[0],BOOM)){H={m:'chin'};lid=.1;closed='smile'}
 if(inR(t,BOOM,BOOM+.6)){wide=true;closed='flat';H={m:'cup'}}
 if(t>=BOOM+.6){H={m:'hips'};closed='smile';c.sy=1+.05*Math.abs(Math.sin(t*14))}
 if(iS(t,'P9',0,1)){H={m:'wave'};closed='smile'}
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(inR(t,ENTER[0],ENTER[1]))c.yaw=.45;
 if(!wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha:1});return c}
/* ---------- köpek, kedi, Bıdık, Dino ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t));let dx=tg[0]-f.x;
 const bark=inR(t,BZ1,BZ1+.6)||inR(t,BZ2,BZ2+.6);const hide=t>=BOOM;
 let mouth=bark?'open':'pant';if(hide)mouth='sad';
 return {S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(hide?3:12))*24,earL:hide?-25:0,earR:hide?25:0,eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth}}
function CS(t,o){const f=o.C;const sleep=t<S('B3')+1.5;const flying=inR(t,BOOM,BOOM+1.1);
 let lid=.4,mouth='w';if(inR(t,S('B3')+1.5,BOOM))lid=.55;if(flying){mouth='meow';lid=0}
 const tg=faceOf(o,'M');
 return {x:f.x,y:f.y,sc:.8*f.s,pose:sleep?'loaf':'sit',yaw:0,tilt:flying?Math.sin(t*20)*20:0,eyes:sleep?'closed':'open',look:[clamp((tg[0]-f.x)/30,-10,10),4],mouth,tail:Math.sin(t*(flying?12:2))*14,crown:false,lid,sy:1}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 const nerv=inR(t,TIM3[0],BOOM);const after=t>=BOOM;
 let hands=[[-170,-120,-150],[170,-120,150]],mouth='smile',brow=0,worry=false,wide=false;
 if(t<REV+.2){hands=[[-170,-120,-150],[200,-330,150]]}
 if(iS(t,'B1')){const w=Math.sin(t*6)*20;hands=[[-215,-260+w,-150],[215,-260-w,150]]}
 if(iS(t,'B2')){hands=[[-150,-90,-150],[150,-90,150]];mouth='smile';brow=-6}
 if(nerv){worry=true;mouth='wavy';brow=-10;hands=[[-190,-160+Math.sin(t*30)*8,-150],[190,-160-Math.sin(t*30)*8,150]]}
 if(inR(t,S('B3')+2.8,BOOM)){wide=true;hands=[[-215,-300,-150],[215,-300,150]]}
 if(after){wide=true;worry=true;mouth='flat';hands=[[-200,-140,-150],[200,-140,150]]}
 const amp_=amp('B',t);
 let svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes:after&&t>BOOM+.8?eyes:(after?'open':eyes),wide,brow,worry,amp:amp_,mouth:amp_>.12?'open':mouth,prop:t*(after?(t<BOOM+2?40:1):(nerv?14:3)),hands,sweat:nerv,front:false,held:''});
 if(after){/* is ve kabarmış tüyler */svg+=`<g opacity="${.75}">${[[-60,-300,38],[40,-250,30],[-10,-180,26],[70,-340,22],[-90,-220,20]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A3346"/>`).join('')}</g>`+
  [0,1,2,3,4,5,6].map(i=>{const a=-2.6+i*.35;return `<path d="M${Math.cos(a)*120} ${-330+Math.sin(a)*120} l${Math.cos(a)*40} ${Math.sin(a)*40}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`}).join('')}
 return {x:f.x,y:f.y,s,svg}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t));const ex=inR(t,BOOM,BOOM+1.2)||inR(t,BZ1,BZ1+.5)||inR(t,BZ2,BZ2+.5);
 const pop=t<BOOM;const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${pop?[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join(''):''}</g>`;
 const chew=Math.sin(t*6)>.6&&!ex;
 const st={look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:ex||chew?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,eyes:'open',tail:Math.sin(t*6)*12,rot:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st).replace(/<\/g>$/,bowl+'</g>')}}
/* ---------- MAKİNE ---------- */
const sheep=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})" stroke="${INK}" stroke-width="5"><circle cx="-26" cy="0" r="24" fill="#FFF"/><circle cx="0" cy="-12" r="26" fill="#FFF"/><circle cx="26" cy="0" r="24" fill="#FFF"/><circle cx="0" cy="12" r="24" fill="#FFF"/><ellipse cx="44" cy="-14" rx="16" ry="20" fill="#3A3346"/><path d="M-20 30 v18 M14 30 v18" stroke-width="7"/></g>`;
const calendar=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})" stroke="${INK}" stroke-width="6"><rect x="-70" y="-60" width="140" height="130" rx="14" fill="#FFF"/><rect x="-70" y="-60" width="140" height="38" rx="14" fill="#E8413C"/><circle cx="-36" cy="-64" r="8" fill="#FFF"/><circle cx="36" cy="-64" r="8" fill="#FFF"/><text y="50" font-size="64" text-anchor="middle" fill="${INK}" stroke="none">28</text></g>`;
const cotton=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})" stroke="${INK}" stroke-width="5"><circle cx="-22" cy="4" r="30" fill="#FFF"/><circle cx="18" cy="-10" r="32" fill="#FFF"/><circle cx="26" cy="20" r="26" fill="#FFF"/><circle cx="-6" cy="26" r="24" fill="#FFF"/><text y="92" font-size="38" text-anchor="middle" fill="#FFD23F" stroke="none">1 KG</text></g>`;
const iron=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})" stroke="${INK}" stroke-width="5"><path d="M-20 -40 a20 20 0 0 1 40 0" fill="none" stroke-width="10"/><path d="M-44 50 L-30 -30 H30 L44 50Z" fill="#6B7280"/><text y="92" font-size="38" text-anchor="middle" fill="#FFD23F" stroke="none">1 KG</text></g>`;
const XMARK=(k)=>`<g transform="scale(${back(clamp(k/.15))})"><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="#FF4B4B" stroke-width="30" stroke-linecap="round"/></g>`;
function screenSVG(t){/* 420x260 ekran içeriği (merkez 0,0) */let g='';const W=420,H=260;
 const hot=inR(t,S('B3')+1.2,BOOM);g+=`<rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="18" fill="${hot&&Math.sin(t*20)>0?'#5A1020':'#14233A'}"/>`;
 for(let i=0;i<8;i++)g+=`<rect x="${-W/2}" y="${-H/2+i*34}" width="${W}" height="3" fill="#FFF" opacity=".05"/>`;
 const T=(txt,y,fs,col)=>`<text y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}">${txt}</text>`;
 if(t<S('P2')){g+=T('ZEKA ÖLÇER',-10,56,'#5FE3CF')+T('3000',58,62,'#FFD23F')}
 else if(t<BZ1){g+=sheep(-60,-20,1.3)+T('×17',20,70,'#FFFFFF').replace('y="20"','x="100" y="10"');if(t>TIM1[0])g+=T('?',105,60,'#FFD23F')}
 else if(t<S('P4')){if(t<BZ1+.55)g+=XMARK(t-BZ1);else g+=sheep(-70,-10,1.1)+T('9',40,120,'#3DFF8A').replace('y="40"','x="80" y="40"')}
 else if(t<BZ2){g+=calendar(0,-10,1.2)+T('?',0,90,'#FFD23F').replace('y="0"','x="150" y="20"')}
 else if(t<S('B2')){if(t<BZ2+.55)g+=XMARK(t-BZ2);else g+=T('HEPSİNDE',20,74,'#3DFF8A')+T('12 AY ✓',90,44,'#FFFFFF')}
 else if(t<S('P8')){g+=T('SIRADAKİ:',-20,48,'#5FE3CF')+T('BIDIK',50,72,'#FFD23F')}
 else if(t<S('B3')+1.2){g+=cotton(-110,-30,1.1)+iron(110,-30,1.1)+T('?',0,80,'#FFFFFF')}
 else if(t<BOOM){const f=Math.sin(t*25)>0;g+=T('HATA!',-10,90,f?'#FF4B4B':'#FFD23F')+T('DEMİR?!',70,50,'#FFFFFF');g+=`<rect x="${-W/2}" y="${-30+Math.sin(t*40)*90}" width="${W}" height="14" fill="#FFF" opacity=".3"/>`}
 else{g+=`<rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="18" fill="#111"/><path d="M-60 -130 L-20 -30 L-80 40 L-30 130 M-20 -30 L80 -10 L150 -90 M80 -10 L120 90" stroke="#DDD" stroke-width="5" fill="none"/>`}
 return g}
function machineSVG(t){/* ön panel, merkez alt (0,0) = zemin, birimler dünya */const burnt=t>=BOOM;const wob=inR(t,S('B3')+1.2,BOOM)?Math.sin(t*50)*(2+6*ramp(t,S('B3')+1.2,BOOM)):0;
 const swell=inR(t,S('B3')+3,BOOM)?1+.06*ramp(t,S('B3')+3,BOOM):1;
 let g=`<g transform="rotate(${wob*.4}) scale(${swell} ${1/swell*1.02})">`;
 g+=`<rect x="-280" y="-720" width="560" height="720" rx="40" fill="${burnt?'#4A4458':'#8E7CF0'}" stroke="${INK}" stroke-width="12"/>`;
 g+=`<rect x="-250" y="-690" width="500" height="80" rx="20" fill="${burnt?'#2E2A38':'#6A58D8'}" stroke="${INK}" stroke-width="6"/>`;
 for(let i=0;i<7;i++){const on=burnt?false:(inR(t,S('B3')+1.2,BOOM)?Math.sin(t*20+i)>0:((Math.floor(t*4)+i)%3===0));const red=(inR(t,BZ1,BZ1+.6)||inR(t,BZ2,BZ2+.6)||inR(t,S('B3')+1.2,BOOM));
  g+=`<circle cx="${-210+i*70}" cy="-650" r="22" fill="${on?(red?'#FF4B4B':['#FFD23F','#5FE3CF','#FF8FC0'][i%3]):'#3A3346'}" stroke="${INK}" stroke-width="5"/>`}
 g+=`<rect x="-232" y="-590" width="464" height="300" rx="26" fill="#1B1B26" stroke="${INK}" stroke-width="8"/>`;
 g+=`<g transform="translate(0 -440)">${screenSVG(t)}</g>`;
 /* gösterge + kollar */
 const needle=burnt?80:(inR(t,TIM3[0],BOOM)?-60+150*ramp(t,TIM3[0],BOOM)+Math.sin(t*30)*6:-60+Math.sin(t*1.5)*20);
 g+=`<g transform="translate(-150 -170)"><path d="M-70 0 A70 70 0 0 1 70 0Z" fill="#FFF6E0" stroke="${INK}" stroke-width="6"/><path d="M30 -60 A70 70 0 0 1 70 0 L0 0Z" fill="#FF6B6B" opacity=".8"/><path d="M0 0 L${Math.sin(needle*Math.PI/180)*60} ${-Math.cos(needle*Math.PI/180)*60}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`;
 g+=`<g transform="translate(60 -170)">${[0,1,2].map(i=>`<rect x="${i*55-10}" y="-50" width="36" height="70" rx="10" fill="${['#FFD23F','#5FE3CF','#FF8FC0'][i]}" stroke="${INK}" stroke-width="6"/>`).join('')}</g>`;
 g+=`<rect x="-200" y="-90" width="400" height="40" rx="14" fill="${burnt?'#2E2A38':'#6A58D8'}" stroke="${INK}" stroke-width="6"/>`;
 /* tepedeki kırmızı buzzer lambası + anten */
 const flash=(inR(t,BZ1,BZ1+.6)||inR(t,BZ2,BZ2+.6))&&Math.sin(t*30)>0;
 g+=`<path d="M-60 -720 a60 50 0 0 1 120 0Z" fill="${flash?'#FF4B4B':(burnt?'#3A3346':'#B33A3A')}" stroke="${INK}" stroke-width="8"/>`;
 g+=`<path d="M200 -720 L240 -${burnt?780:860}" stroke="${INK}" stroke-width="8"/><circle cx="240" cy="-${burnt?780:860}" r="18" fill="${burnt?'#3A3346':'#FFD23F'}" stroke="${INK}" stroke-width="6"/>`;
 if(burnt){g+=[[-200,-500],[180,-300],[-120,-120],[150,-620]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="40" fill="#1B1B26" opacity=".55"/>`).join('');
  g+=`<path d="M240 -720 q30 -40 0 -80 q-30 -40 10 -90" stroke="${INK}" stroke-width="10" fill="none"/>`}
 return g+'</g>'}
function clothSVG(t){if(t>REV+.9)return '';const k=easeIn(clamp((t-REV)/.9));
 return `<g transform="translate(${k*300} ${-k*1400}) rotate(${k*40})"><path d="M-320 0 Q-330 -500 -260 -760 Q0 -860 260 -760 Q330 -500 320 0 Q160 -40 0 0 Q-160 -40 -320 0Z" fill="#E85D9A" stroke="${INK}" stroke-width="12"/><path d="M-150 -700 Q-180 -350 -200 -40 M60 -780 Q80 -400 90 -30" stroke="#C94784" stroke-width="10" fill="none"/><text y="-330" font-size="200" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="10" paint-order="stroke">?</text></g>`}
function machineWall(t){return ''}
/* ---------- sahne eşyaları ---------- */
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,950,LAMP.Z],'#3A3F4A',20)+bill(LAMP.X,950,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#3A3F4A"/>`)]);
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,820,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,820,170,190,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+450,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')]);
 /* makine: yan kutu + ön panel */
 const burnt=t>=BOOM;
 r.push([z(M.Z),cub(M.X,M.Z,M.W,M.D,M.H-20,burnt?'#4A4458':'#A898FF',burnt?'#4A4458':'#8E7CF0',burnt?'#3A3346':'#6A58D8')+bill(M.X,0,MF-2,machineSVG(t))+bill(M.X,0,MF-4,clothSVG(t))]);
 /* patlama sonrası saçılan vida/yay */
 if(t>=BOOM){for(let i=0;i<10;i++){const u=clamp((t-BOOM)/1.2);const X=M.X+(RND2(i)-.5)*1400*u,Z=MF-200-RND2(i+3)*500*u,Y=Math.max(0,M.H*.7+900*u-1500*u*u*(1+RND2(i+5)));r.push([z(Z),bill(X,Y,Z,i%2?`<circle r="18" fill="#9AA6BE" stroke="${INK}" stroke-width="5"/><path d="M-10 0 h20" stroke="${INK}" stroke-width="4"/>`:`<path d="M-24 0 q6 -14 12 0 q6 14 12 0 q6 -14 12 0" stroke="${INK}" stroke-width="6" fill="none"/>`)])}}
 return r}
/* Pofi'nin soru kartı */
function heldSVG(t,o,p,q){let h='';const P=o.P;
 if(p.H.m==='holdUp'){const tr=[+$('PhandR').getAttribute('cx'),+$('PhandR').getAttribute('cy')];
  h+=`<g transform="translate(${tr[0]} ${tr[1]-70*P.s}) scale(${P.s*.8}) rotate(${-8+Math.sin(t*2)*2})"><rect x="-90" y="-120" width="180" height="230" rx="18" fill="#FFF6E0" stroke="${INK}" stroke-width="8"/><text y="40" font-size="150" text-anchor="middle" fill="#8E7CF0">?</text></g>`}
 return h}
/* ---------- ATMOSFER ---------- */
function lightsSVG(t){let h='';{const p=P3(LAMP.X,1020,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,900,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".6"/>`}
 {const a=P3(M.X,440,MF-6);const hot=inR(t,S('B3')+1.2,BOOM);const fl=t>=BOOM?0:(hot?.6+.4*Math.sin(t*20):.75+.1*Math.sin(t*5));
  h+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${520*a[2]}" ry="${420*a[2]}" fill="${hot?'url(#haloG)':'url(#tvG)'}" opacity="${fl}"/><polygon points="${pool(M.X,MF-250,520)}" fill="url(#tvG)" opacity="${.45*fl}"/>`}
 return h}
/* ---------- ekran üstü katman ---------- */
function timerSVG(t,T){if(!inR(t,T[0]-.1,T[1]+.25))return '';const d=T[1]-T[0];const u=clamp((t-T[0])/d);const n=Math.max(1,Math.ceil(3*(1-u)));
 const k=back(clamp((t-T[0]+.1)/.3));const out=1-ramp(t,T[1],T[1]+.25);const pulse=1+.08*Math.max(0,1-((t-T[0])%(d/3))/(d/3)*4);
 return `<g opacity="${out}" transform="translate(540 430) scale(${k})"><text y="-170" font-size="62" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="12" paint-order="stroke">SEN DE CEVAPLA!</text>
 <g transform="scale(${pulse})"><circle r="120" fill="#1B1B26" stroke="${INK}" stroke-width="12"/><circle r="104" fill="none" stroke="#FFD23F" stroke-width="18" stroke-dasharray="${653*(1-u)} 653" transform="rotate(-90)"/>
 <text y="52" font-size="150" text-anchor="middle" fill="#FFFFFF">${n}</text></g></g>`}
function smoke(t,o){let h='';const top=wp(M.X,M.H,M.Z-100);const s=o.C?P3(M.X,0,MF)[2]:1;
 if(inR(t,S('B3')+1.8,BOOM)){for(let i=0;i<6;i++){const ph=((t*1.4+i/6)%1);h+=`<circle cx="${top[0]+(RND2(i)-.5)*200*s+Math.sin(t*3+i)*20}" cy="${top[1]-ph*300*s}" r="${(30+ph*60)*s}" fill="#DDD" opacity="${.7*(1-ph)}" stroke="${INK}" stroke-width="3"/>`}}
 if(inR(t,BOOM,BOOM+1.6)){const k=t-BOOM;const c=wp(M.X,M.H*.55,MF);
  if(k<.12)h+=`<rect width="1080" height="1920" fill="#FFF" opacity="${1-k/.12}"/>`;
  for(let i=0;i<14;i++){const a=i/14*6.283;const r=(140+k*380*(.6+RND2(i)*.6))*s;const op=Math.max(0,.85-k/1.5);h+=`<circle cx="${c[0]+Math.cos(a)*r}" cy="${c[1]+Math.sin(a)*r*.7-k*120*s}" r="${(110+k*90)*s}" fill="${i%3?'#7A7488':'#9C96A8'}" opacity="${op}"/>`}
  if(k<.5)h+=`<circle cx="${c[0]}" cy="${c[1]}" r="${(120+k*900)*s}" fill="none" stroke="#FFD23F" stroke-width="${30*(1-k/.5)}" opacity="${1-k/.5}"/>`}
 return h}
function sweatT(t,o){const f=o.T;if(!f.vis)return '';let h='';for(const T of [TIM1,TIM2]){if(!inR(t,T[0],T[1]))continue;const ht=headTop(o,'T');
  for(let i=0;i<3;i++){const ph=((t*1.2+i/3)%1);h+=`<circle cx="${ht[0]+(i-1)*70*f.s}" cy="${ht[1]-30-ph*120}" r="${(14+ph*20)}" fill="#FFF" stroke="${INK}" stroke-width="3" opacity="${.85*(1-ph)}"/>`}}return h}
function confetti2(t,t0){if(!inR(t,t0,t0+2.4))return '';let h='';const k=t-t0;const cols=['#FFD23F','#5FE3CF','#FF8FA3','#8E7CF0','#3DFF8A','#FF6B6B'];
 for(let i=0;i<40;i++){const x=RND2(i)*1080+Math.sin(k*3+i)*30,y=-40+k*(500+RND2(i+5)*400)+RND2(i+2)*-300;if(y<-30||y>1960)continue;h+=`<rect x="${x}" y="${y}" width="22" height="12" rx="3" fill="${cols[i%6]}" transform="rotate(${k*300*(RND2(i+7)-.5)+i*20} ${x+11} ${y+6})" opacity="${1-ramp(t,t0+1.9,t0+2.4)}"/>`}return h}
function overlay(t,o){let h='';
 /* kanca: başlık */
 if(t<4.4){const ws=['ZEKA','TESTİ!'];ws.forEach((w,i)=>{const t0=REV+.1+i*.12;const k=clamp((t-t0)/.5);const e=back(k);const ko=ramp(t,3.9,4.4);h+=`<text x="540" y="${1720+i*120}" font-size="118" text-anchor="middle" fill="${i?'#5FE3CF':'#FFD23F'}" stroke="${INK}" stroke-width="18" paint-order="stroke" opacity="${k>0?1-ko:0}" transform="translate(540 ${1680+i*120}) scale(${e}) translate(-540 ${-(1680+i*120)})">${w}</text>`})}
 if(inR(t,BAN,S('P2')+2.2)){const k=back(clamp((t-BAN)/.35));const o2=1-ramp(t,S('P2')+1.8,S('P2')+2.2);h+=`<g opacity="${o2}" transform="translate(540 640) scale(${k}) rotate(-3)"><rect x="-360" y="-66" width="720" height="118" rx="59" fill="#FFD23F" stroke="${INK}" stroke-width="8"/><text y="20" font-size="56" text-anchor="middle" fill="${INK}">SEN DE CEVAPLA! ⏱</text></g>`}
 h+=timerSVG(t,TIM1)+timerSVG(t,TIM2)+timerSVG(t,TIM3);
 h+=sweatT(t,o);if(inR(t,TIM3[0],BOOM)&&o.B.vis)h+=sweatD(o,'B',t);
 h+=smoke(t,o);
 /* efekt yazıları (altyazıdan uzak, ekran ortası) */
 for(const B of [BZ1,BZ2])h+=word(540,720,'BIIIP!',(t-B)/.8,'#FF4B4B',-5,120);
 h+=word(540,620,'CEVAP: 9',(t-BZ1-.6)/2.0,'#3DFF8A',3,100);
 h+=word(540,620,'CEVAP: HEPSİNDE',(t-BZ2-.6)/2.0,'#3DFF8A',3,84);
 h+=word(540,640,'KABUUM!',(t-BOOM)/1.2,'#FFD23F',-6,160);
 if(o.C.vis)h+=word(clamp(o.C.x,220,860),clamp(o.C.y-240*o.C.s,700,1400),'MİYAV!',(t-BOOM-.15)/.9,'#FFFFFF',8,90);
 h+=word(540,620,'1 KG = 1 KG',(t-S('T7')-.2)/2.4,'#3DFF8A',-3,96);
 h+=confetti2(t,S('T7')+1.4);
 if(t>=S('P9')){const k=back(ramp(t,S('P9'),S('P9')+.4));h+=`<g transform="translate(540 1810) scale(${k})"><rect x="-440" y="-58" width="880" height="112" rx="56" fill="#8E7CF0" stroke="${INK}" stroke-width="8"/><text y="19" font-size="48" text-anchor="middle" fill="#FFF">KAÇINI BİLDİN? YORUMA YAZ!</text></g>`}
 if(t>=OUTRO){const k=ramp(t,OUTRO,OUTRO+.3);const s2=back(ramp(t,OUTRO,OUTRO+.4));h+=`<rect width="1080" height="1920" fill="#1A1440" opacity="${.85*k}"/><g transform="translate(540 900) scale(${s2})"><text y="0" font-size="120" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="18" paint-order="stroke">ÇİZGİ</text><text y="130" font-size="120" text-anchor="middle" fill="#5FE3CF" stroke="${INK}" stroke-width="18" paint-order="stroke">ATÖLYE</text><g transform="translate(0 270)"><rect x="-230" y="-52" width="460" height="100" rx="50" fill="#E8413C" stroke="${INK}" stroke-width="8"/><text y="16" font-size="48" text-anchor="middle" fill="#FFF">ABONE OL</text></g></g>`}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;{const dd=1500-CAM.z;$('dofB').setAttribute('stdDeviation',clamp((1350-dd)/220,0,2.6).toFixed(2))}
 $('world').setAttribute('transform','');
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);if(amp('P',t)>.1)applyVisPofi(t);drawPitir(t,q,o);if(amp('T',t)>.12){const s=visShape('T',t);if(s){$('TmE').setAttribute('rx',s.rx*.9);$('TmE').setAttribute('ry',Math.max(4,s.ry*.85));$('TmE').setAttribute('cy',540+s.ry*.2)}}CAM=camKeep;drawDog(d);drawCat(t,c);
 $('bg').innerHTML=setBack(t);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';$('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*b.s}" ry="${20*b.s}" fill="url(#shadowG)" style="display:${o.B.air?'none':''}"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('heldP').innerHTML=heldSVG(t,o,p,q);sc.appendChild($('heldP'));
 $('LS').innerHTML=lightsSVG(t);
 $('dark').innerHTML='';
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',0);$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
