/* ===================== SAHNE 3: DELİK + YERALTI ŞEHRİ ===================== */
const CAMU={x:0,y:450,z:350,h:470};
const HOLE=EV.HOLE,DSNIFF=EV.DINOSNIFF,DJMP=EV.DINOJUMP,UG=EV.UG,STANDUP=EV.STANDUP,EYES=EV.EYES,BLINK1=EV.BLINK1,BLINK2=EV.BLINK2,SLEEP=EV.SLEEP,LICK=EV.LICK,WALK=EV.WALK,ECHO1=EV.ECHO1,ECHO2=EV.ECHO2,TUN=EV.TUN,SNEEZE1=EV.SNEEZE1,UG2=EV.UG2,PUSH=EV.PUSH,ROLL=EV.ROLL,SQUEEZE=EV.SQUEEZE,SNIFF=EV.SNIFF,FOLLOW=EV.FOLLOW,EXIT=EV.EXIT;
const UGK=WALK+2.2,CHASE=ROLL+1.3,NARROW=SQUEEZE+.5;
const HOLEP={X:150,Z:2350};
/* ---------- DELİK (Bıdık + Dino) ---------- */
function holeBack(t){let h=fieldBackPlain(t);return h}
function fieldBackPlain(t){let h=`<rect x="-200" y="-200" width="2320" height="800" fill="${lg('#5FA8F0','#FFE6C0')}"/>`+sun(1600,160,70,t)+cloud2(500+((t*6)%200),140,1)+cloud2(1300,90,.7);
 for(const b of FARB.slice(0,10))h+=farBalloon(b.x,b.y-60,b.s*.6,b.c[0],b.c[1],0,t);
 h+=ridge(440,60,9,'#E0B8A8','#C99A8A',-400,2400,false)+ridge(480,70,4,'#F3D2B4','#DDA882',-400,2400);
 h+=poly([[-6000,0,1000],[6000,0,1000],[6000,0,12000],[-6000,0,12000]],lg('#EBC898','#C9925E'));
 for(const [X,Z,H,W,sd] of [[-2300,3300,1500,620,11],[-1500,4200,2000,760,12],[-3000,4800,1700,700,13],[1700,3500,1400,600,14],[2500,4500,2100,820,15],[900,5600,1500,600,16],[-600,6200,1800,700,17],[3300,3200,1200,520,18]]){const p=P3(X,0,Z);h+=chimney(p[0],p[1],H*p[2],W*p[2],sd)}
 /* çoban + koyunlar */
 const cx=2600-((t-HOLE)*40),p=P3(cx,0,5200);for(let i=0;i<6;i++){const q=P3(cx-200-i*160,0,5100+(i%2)*200);h+=`<g transform="translate(${f1(q[0])} ${f1(q[1])}) scale(${q[2].toFixed(3)})">${blob(0,-90,[[0,0,70],[-50,10,50],[50,10,50],[0,-30,50]],'#F4F0E6',5)}<circle cx="-80" cy="-80" r="34" fill="#3A3030" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-40" width="16" height="40" fill="${INK}"/><rect x="24" y="-40" width="16" height="40" fill="${INK}"/></g>`}
 h+=human({x:p[0],y:p[1],s:p[2]*1.05,kind:'vest',hair:'cap',shirt:'#8A6A4A',pants:'#4A3A2A',vestC:'#5A3A22',mustache:true,walk:t*7,flip:true,face:-.4,aR:160,bR:-20,seed:12},t);
 return h}
TRACK.HOLE=function(k,t){if(k==='B'){let X,Y,Z;const K=[[HOLE,-1700,1900,700],[HOLE+1.4,-420,1900,0]];[X,Z,Y]=kf(t,K);let fly=t<HOLE+1.4;
  if(t>DJMP+.8){const u=ramp(t,DJMP+.8,DJMP+1.5);X=lerp(-420,HOLEP.X,u);Z=lerp(1900,HOLEP.Z,u);Y=Math.sin(u*Math.PI)*260-u*u*400;fly=1}return {X,Y,Z,fly,vis:Y>-250,noSh:fly}}
 if(k==='N'){let X,Z;const K=[[HOLE+.2,-1900,1800],[HOLE+1.8,-760,1820],[DSNIFF,-760,1820],[DSNIFF+1.2,HOLEP.X-300,HOLEP.Z-120]];[X,Z]=kf(t,K);let Y=0,walk=moving(t,K)?1:0;
  if(t>DJMP){const u=ramp(t,DJMP,DJMP+.7);X=lerp(HOLEP.X-300,HOLEP.X,u);Z=lerp(HOLEP.Z-120,HOLEP.Z,u);Y=Math.sin(u*Math.PI)*220-u*u*350;walk=0}
  return {X,Y,Z,walk,run:1,dir:1,vis:Y>-200}}
 return {X:0,Y:0,Z:3000,vis:false}};
TGT.HOLEP=o=>wp(HOLEP.X,0,HOLEP.Z);
LOOKS.HOLE=(k,t,o)=>{if(k==='N'&&t>DSNIFF)return 'HOLEP';if(k==='B'&&(iS(t,'B5')||t>DJMP))return 'HOLEP';if(k==='B'&&iS(t,'B6'))return 'N';return null};
ACTB.HOLE=(t,b,o)=>{if(t<HOLE+1.4)b.prop=t*40;if(iS(t,'B4')){b.brow=6;b.hands=[[-200,-260,-150],[200,-260,150]]}if(iS(t,'B5')){b.wide=true;b.hands=[[-150,-200,-150],[200,-120,150]]}if(t>DJMP){b.wide=true;b.worry=true;b.mouth='flat'}};
ACTN.HOLE=(t,n,o)=>{if(inR(t,DSNIFF,DJMP)){n.rot=12+Math.sin(t*20)*3;n.mouth='smile'}if(t>DJMP){n.mouth='open';n.eyes='happy'}};
SHOTS.HOLE=[[HOLE,{cx:860,cy:560,s:1.15},0],[DSNIFF+.4,{cx:1000,cy:600,s:1.3},.8]];
function holeItems(t,o){const p=P3(HOLEP.X,0,HOLEP.Z);const r=[];
 r.push([p[2]-.002,`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><ellipse rx="330" ry="90" fill="#6A4A30" stroke="${INK}" stroke-width="9"/><ellipse cy="6" rx="290" ry="70" fill="#120A06"/><path d="M-330 -10 Q-200 -60 -40 -40" stroke="#9A7454" stroke-width="16" fill="none"/></g>`]);
 r.push([p[2]+.02,`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><path d="M100 -20 C160 -80 300 -70 360 0 C300 30 160 40 100 -20Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M140 -30 C200 -60 280 -50 330 -10" stroke="#FFD23F" stroke-width="18" fill="none"/><path d="M60 -10 Q20 -50 -40 -60" stroke="#8A6A3A" stroke-width="7" fill="none"/></g>`]);
 for(const [X,Z,s] of [[-1300,1300,1],[1300,1250,.9],[-500,1150,.7]]){const q=P3(X,0,Z);r.push([q[2]+5,`<g transform="translate(${f1(q[0])} ${f1(q[1])}) scale(${(q[2]*s).toFixed(4)})"><ellipse cx="0" cy="-30" rx="130" ry="70" fill="${lg('#D8B08A','#A87A54')}" stroke="${INK}" stroke-width="7"/><ellipse cx="-30" cy="-60" rx="50" ry="18" fill="#FFF" opacity=".25"/>${[...Array(5)].map((_,i)=>`<path d="M${-90+i*40} -70 q-10 -60 ${-20+i*10} -110" stroke="#7A9A4A" stroke-width="7" fill="none"/>`).join('')}</g>`])}
 return r}
BACKS.HOLE=holeBack;ITEMS.HOLE=holeItems;
/* ---------- YERALTI: ortak oda ---------- */
function caveRoom(t,o){/* opt: X0,X1,Z0,Z1,YC (tavan), back color */const {X0,X1,Z1,YC}=o;let h='';
 h+=`<rect x="-400" y="-400" width="2720" height="1900" fill="#1A100A"/>`;
 h+=poly([[X0,YC,400],[X1,YC,400],[X1,YC,Z1],[X0,YC,Z1]],lg('#3A281C','#24180F'));
 h+=poly([[X0,0,400],[X0,0,Z1],[X0,YC,Z1],[X0,YC,400]],lg('#4A3424','#6A4C36',0))+poly([[X1,0,400],[X1,0,Z1],[X1,YC,Z1],[X1,YC,400]],lg('#6A4C36','#4A3424',0));
 const a=P3(X0,YC,Z1),b=P3(X1,0,Z1);h+=`<svg x="${f1(a[0])}" y="${f1(a[1])}" width="${f1(b[0]-a[0])}" height="${f1(b[1]-a[1])}" viewBox="0 0 1000 500" preserveAspectRatio="none">${rockWall(0,0,1000,500,o.seed||3,o.c1||'#7A5840',o.c2||'#4A3222')}</svg>`;
 h+=poly([[X0,0,400],[X1,0,400],[X1,0,Z1],[X0,0,Z1]],lg('#5A4030','#7A5A40'));
 for(let i=0;i<30;i++){const X=X0+hsh(i*2.3+(o.seed||0))*(X1-X0),Z=600+hsh(i*5.1)*(Z1-700);const p=P3(X,0,Z);h+=`<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${f1(40*p[2])}" ry="${f1(10*p[2])}" fill="#3A281C" opacity=".5"/>`}
 h+=poly([[X0,1,Z1-400],[X1,1,Z1-400],[X1,1,Z1],[X0,1,Z1]],'url(#aoF)');
 return h}
function archW(X,Z,w,hh,dark){const p=P3(X,0,Z);return `<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})">${archway(0,0,w,hh,dark||'#0C0604')}</g>`}
function lampW(X,Y,Z,t){const p=P3(X,Y,Z);return oilLamp(p[0],p[1],p[2]*1.2,t)}
/* karanlık aralıkları */
function DARK(t){return inR(t,BLINK1,E('P33')+.15)||inR(t,BLINK2,LICK+.3)}
/* ---------- İNİŞ ODASI ---------- */
const PILE={X:380,Z:2350};
TRACK.UG=function(k,t){const sq=t<STANDUP;
 if(k==='P'){let X=120,Z=1750,walk=0;if(t>WALK){const K=[[WALK,120,1750],[WALK+2.2,-1300,2100]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0}return {X,Y:0,Z,walk,dir:-1}}
 if(k==='T'){let X=120,Z=1740,Y=sq?175:0;if(t>STANDUP){const u=ramp(t,STANDUP,STANDUP+.6);X=lerp(120,-330,easeIO(u));Y=Math.sin(u*Math.PI)*160+(1-u)*175;}
  if(inR(t,S('T30')-.2,S('T30')+.5))Y+=arcY(t,S('T30')-.2,S('T30')+.4,120);let walk=0;if(t>WALK+.2){const K=[[WALK+.2,-330,1700],[WALK+2.2,-1500,2000]];[X]=kf(t,K);walk=moving(t,K)?1:0}
  return {X,Y,Z:1700,walk,dir:-1,gY:sq?175:0}}
 if(k==='D'){let X=620,Z=1680,walk=0;const K=[[LICK-.7,620,1680],[LICK-.1,PILE.X+150,PILE.Z-200]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0;
  if(t>WALK+.4){const K2=[[WALK+.4,PILE.X+150,PILE.Z-200],[WALK+2.2,-800,2000]];[X,Z]=kf(t,K2);walk=moving(t,K2)?1:0}return {X,Y:0,Z,walk,dir:t>WALK?-1:-1}}
 if(k==='C'){let X=PILE.X,Z=PILE.Z,Y=70,walk=0;if(t>WALK-.3){const K=[[WALK-.3,PILE.X,PILE.Z],[WALK+1.6,-1100,2150]];[X,Z]=kf(t,K);Y=lerp(70,0,ramp(t,WALK-.3,WALK+.1));walk=moving(t,K)?1:0}return {X,Y,Z,walk,dir:-1,gY:Y}}
 return {X:0,Y:0,Z:3000,vis:false}};
TGT.ARCH=o=>wp(-1150,350,2900);TGT.PILE=o=>wp(PILE.X,100,PILE.Z);TGT.CEIL=o=>wp(380,1000,2300);
LOOKS.UG=(k,t,o)=>{if(t<UG+1.6&&k!=='C')return 'CEIL';if(iS(t,'P29')||iS(t,'P30'))return k==='P'?'ARCH':null;if(inR(t,EYES,S('P31'))&&k!=='C')return 'CAT';if(t>WALK)return 'ARCH';return null};
ACTP.UG=(t,c,o)=>{if(t<STANDUP){c.sy*=.55;c.sx*=1.25;c.closed='flat';c.eyes=t<UG+1.4?'blink':'open';c.brow=-8;c.H={m:'hips'};c.lid=.3}
 {const q=sqz(t,[[STANDUP+.05,.22]]);c.sy*=1+q;c.sx*=1-q*.6}
 if(iS(t,'P29')||iS(t,'P30')){c.H={m:'point',tg:'ARCH',len:200}}if(iS(t,'P31'))c.H={m:'cup'};if(iS(t,'P32'))c.H={m:'point',tg:'ARCH',len:180};
 if(iS(t,'P34')){c.brow=8;c.closed='flat'}if(iS(t,'P35',-.3,.3)){c.eyes='blink';c.H={m:'head'}}if(iS(t,'P36'))c.closed='smile'};
ACTT.UG=(t,c,o)=>{if(t<STANDUP){c.closed='smile';c.wide=false;c.H={m:'hips'}}if(iS(t,'T25',-.5,0)){c.wide=true;c.closed='flat';c.H={m:'cup'}}if(iS(t,'T26')){c.closed='flat';c.brow=-4}
 if(iS(t,'T27')){c.wide=true;c.closed='flat';c.H={m:'hold'}}if(iS(t,'T28'))c.H={m:'shrug'};if(iS(t,'T30',-.2,.2)){c.wide=true;c.closed='flat';c.H={m:'up'}}if(iS(t,'T31')){c.wide=true;c.H={m:'wave2'}}
 if(iS(t,'T34')){c.closed='flat';c.H={m:'head'}}};
ACTD.UG=(t,d,o)=>{if(inR(t,LICK-.1,LICK+.5)){d.mouth=Math.floor(t*10)%2?'O':'w';d.yaw=.3}};
ACTC.UG=(t,c,o)=>{c.eyes=t>EYES&&!inR(t,SLEEP,LICK)?'open':'closed';if(inR(t,LICK,LICK+.4)){c.eyes='open';c.tilt=-10}if(t>WALK-.3)c.eyes='open'};
SHOTS.UG=[[UG,{cx:960,cy:560,s:1.1},0],[S('T27')-.2,{cx:960,cy:560,s:1},.8],[EYES,{cx:1120,cy:520,s:1.35},.5],[S('P32')-.3,{cx:960,cy:560,s:1},.6]];
function ugBack(t){let h=caveRoom(t,{X0:-1600,X1:1600,Z1:3200,YC:1050,seed:3});
 h+=archW(-1150,3195,300,520)+archW(1100,3195,260,460);
 for(const [X,Y] of [[-500,520],[500,560]]){const p=P3(X,Y,3195);h+=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(3)})"><path d="M-80 40 V-40 A80 60 0 0 1 80 -40 V40Z" fill="#2A1A10" stroke="${INK}" stroke-width="5"/><g transform="translate(-30 30)">${potSVG('small',.4)}</g><g transform="translate(35 30)">${potSVG('testi',.35,'#A8562E')}</g></g>`}
 /* tavandaki delikten ışık hüzmesi (arka plan) */
 const a=P3(PILE.X-120,1050,PILE.Z-60),b=P3(PILE.X+120,1050,PILE.Z+60),c=P3(PILE.X+330,0,PILE.Z),d=P3(PILE.X-330,0,PILE.Z);
 h+=`<polygon points="${f1(a[0])},${f1(a[1])} ${f1(b[0])},${f1(b[1])} ${f1(c[0])},${f1(c[1])} ${f1(d[0])},${f1(d[1])}" fill="#FFE9A8" opacity=".22"/><ellipse cx="${f1((a[0]+b[0])/2)}" cy="${f1(a[1])}" rx="${f1((b[0]-a[0])*.7)}" ry="${f1(20*a[2])}" fill="#FFF4C8" opacity=".8"/>`;
 h+=`<ellipse cx="${f1((c[0]+d[0])/2)}" cy="${f1(c[1])}" rx="${f1((c[0]-d[0])/2)}" ry="${f1(60*c[2])}" fill="#FFE9A8" opacity=".25"/>`;
 h+=catBeam(t);return h}
function catBeam(t){if(!POSC||!POSC.C||!POSC.C.vis||DARK(t))return '';const sc=scn(t);const on=(sc==='UG'&&t>EYES&&!inR(t,SLEEP,LICK))||sc==='UGK'||sc==='UG2'||sc==='CHASE'||sc==='NARROW';if(!on)return '';
 const c=catHead(POSC);const dir=POSC._3.C.dir||(sc==='UGK'?-1:-1);const L=520,W=260;return `<polygon points="${f1(c[0])},${f1(c[1])} ${f1(c[0]+dir*L)},${f1(c[1]-W*.5)} ${f1(c[0]+dir*L)},${f1(c[1]+W*.7)}" fill="#C8FF9A" opacity=".13"/><ellipse cx="${f1(c[0]+dir*L)}" cy="${f1(c[1]+W*.1)}" rx="${W*.35}" ry="${W*.6}" fill="#D8FFB0" opacity=".12"/>`}
function ugItems(t,o){const r=[];const p=P3(PILE.X,0,PILE.Z);
 r.push([p[2],`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><path d="M-320 0 C-300 -90 -120 -140 40 -120 C200 -110 330 -60 340 0Z" fill="#E8413C" stroke="${INK}" stroke-width="8"/><path d="M-260 -30 C-160 -100 0 -110 180 -70" stroke="#FFD23F" stroke-width="30" fill="none"/><path d="M-60 -20 C20 -60 160 -60 240 -20" stroke="#1F3A6E" stroke-width="18" fill="none"/>
 <g transform="translate(-200 10) rotate(-18)"><path d="M-110 -80 L110 -80 L100 0 L-100 0Z" fill="${lg('#C08A54','#8A5A30')}" stroke="${INK}" stroke-width="7"/><path d="M-60 -80 L-40 -20 L-90 -40" stroke="#1A100A" stroke-width="10" fill="none"/></g></g>`]);
 return r}
BACKS.UG=ugBack;ITEMS.UG=ugItems;
/* ---------- MUTFAK ---------- */
TRACK.UGK=function(k,t){const t0=UGK;
 if(k==='P'){const K=[[t0,1500,1800],[t0+2.0,350,1750],[S('P40')-.6,350,1750],[S('P40')-.1,120,1900]];const [X,Z]=kf(t,K);return {X,Y:0,Z,walk:moving(t,K)?1:0,dir:-1}}
 if(k==='T'){const K=[[t0+.2,1700,1700],[t0+2.2,-180,1680],[S('T36')-.4,-180,1680],[S('T36')-.1,-330,1720]];const [X,Z]=kf(t,K);let Y=arcY(t,S('T37'),S('T37')+.4,80)+arcY(t,S('T39'),S('T39')+.4,80);return {X,Y,Z,walk:moving(t,K)?1:0,dir:-1}}
 if(k==='D'){const K=[[t0+.4,1900,1650],[t0+2.4,-760,1600]];const [X,Z]=kf(t,K);return {X,Y:0,Z,walk:moving(t,K)?1:0,dir:-1}}
 if(k==='C'){const K=[[t0,1200,2100],[t0+1.8,-560,2200]];const [X,Z]=kf(t,K);return {X,Y:0,Z,walk:moving(t,K)?1:0,dir:-1}}
 return {X:0,Y:0,Z:3000,vis:false}};
TGT.KARCH=o=>wp(-900,380,3050);TGT.TANDIR=o=>wp(250,0,2500);
LOOKS.UGK=(k,t,o)=>{if(inR(t,S('T36'),E('P40'))&&k!=='C'&&!(speaker(t)==='P'&&k==='T')&&!iS(t,'P38'))return 'KARCH';if(iS(t,'P37')&&k!=='C')return 'TANDIR';return null};
ACTT.UGK=(t,c,o)=>{if(iS(t,'T35'))c.H={m:'point',tg:'TANDIR',len:200};if(iS(t,'T36')){c.H={m:'cup'};c.wide=true}if(iS(t,'T37')){c.wide=true;c.H={m:'wave2'}}if(iS(t,'T38')){c.H={m:'cup'};c.closed='smile'}if(iS(t,'T39')){c.wide=true;c.H={m:'up'}}};
ACTP.UGK=(t,c,o)=>{if(iS(t,'P37')){c.wide=true;c.closed='smile'}if(iS(t,'P38')){c.lid=.25;c.closed='smile'}if(iS(t,'P39')){c.wide=true;c.H={m:'point',tg:'KARCH',len:200}}if(iS(t,'P40')){c.H={m:'cup'}}};
ACTC.UGK=(t,c,o)=>{c.eyes='open'};
SHOTS.UGK=[[UGK,{cx:960,cy:560,s:1},0],[S('T36')-.3,{cx:820,cy:520,s:1.2},.7],[S('B7')-.3,{cx:700,cy:480,s:1.3},.6],[S('T39')-.2,{cx:960,cy:560,s:1.05},.6]];
function ugkBack(t){let h=caveRoom(t,{X0:-1600,X1:1600,Z1:3100,YC:1000,seed:8,c1:'#7A5A42',c2:'#4A3424'});
 h+=archW(-900,3095,300,540);
 for(const [X,Y,kd] of [[-300,500,'testi'],[250,520,'small'],[750,480,'kup']]){const p=P3(X,Y,3095);h+=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(3)})"><path d="M-110 60 V-60 A110 80 0 0 1 110 -60 V60Z" fill="#2A1A10" stroke="${INK}" stroke-width="6"/><g transform="translate(0 56)">${potSVG(kd,kd==='kup'?.36:.55)}</g></g>`}
 /* tavanda is izi */
 const s1=P3(250,1000,2500);h+=`<ellipse cx="${f1(s1[0])}" cy="${f1(s1[1])}" rx="${f1(500*s1[2])}" ry="${f1(90*s1[2])}" fill="#0A0604" opacity=".6"/>`;
 h+=catBeam(t);
 /* yankı dalgaları */
 const ar=faceOf(POSC||{},'KARCH');for(const a of [ECHO1,ECHO2,S('B7')]){for(let i=0;i<3;i++){const k=(t-a-i*.25)/.9;if(k>0&&k<1)h+=`<path d="M${ar[0]-60-k*200} ${ar[1]-40-k*60} Q${ar[0]-k*230} ${ar[1]} ${ar[0]-60-k*200} ${ar[1]+40+k*60}" stroke="#E8D8C0" stroke-width="5" fill="none" opacity="${.6*(1-k)}"/>`}}
 return h}
function ugkItems(t,o){const r=[];const p=P3(250,0,2500);
 r.push([p[2],`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><ellipse rx="230" ry="70" fill="${lg('#B87A50','#7A4A2A')}" stroke="${INK}" stroke-width="9"/><ellipse rx="160" ry="44" fill="#120A06"/><ellipse cy="-4" rx="110" ry="26" fill="#3A1A0A" opacity=".8"/></g>`]);
 for(const [X,Z,kd,s] of [[900,2600,'kup',.9],[1150,2450,'testi',1],[-1200,2400,'kup',.8],[-1000,2650,'small',1]]){const q=P3(X,0,Z);r.push([q[2],`<g transform="translate(${f1(q[0])} ${f1(q[1])}) scale(${(q[2]*s).toFixed(4)})">${potSVG(kd,1,'#A8562E')}</g>`])}
 const q=P3(-500,0,2650);r.push([q[2],`<g transform="translate(${f1(q[0])} ${f1(q[1])}) scale(${q[2].toFixed(4)})"><ellipse cy="-40" rx="160" ry="44" fill="${lg('#A89884','#6A5A4A')}" stroke="${INK}" stroke-width="8"/><rect x="-160" y="-40" width="320" height="40" fill="#7A6A58" stroke="${INK}" stroke-width="7"/><circle cy="-44" r="16" fill="#2A1A10"/></g>`]);
 return r}
BACKS.UGK=ugkBack;ITEMS.UGK=ugkItems;
/* ---------- BIDIK'IN TÜNELİ ---------- */
TRACK.TUN=function(k,t){const t0=TUN;
 if(k==='B'){let X=-250,Z=1750,rot=0;const K=[[t0,-1000,1800],[t0+1.6,-250,1750],[SNEEZE1,-250,1750],[SNEEZE1+.6,-700,1780]];[X,Z]=kf(t,K);return {X,Y:arcY(t,SNEEZE1,SNEEZE1+.6,120),Z,fly:t<t0+1.6}}
 if(k==='N'){const K=[[t0+.3,-1300,1700],[t0+2.0,360,1680]];const [X,Z]=kf(t,K);return {X,Y:0,Z,walk:moving(t,K)?1:0,dir:1}}
 return {X:0,Y:0,Z:3000,vis:false}};
TGT.TR=o=>wp(800,300,2800);TGT.TL=o=>wp(-800,300,2800);
LOOKS.TUN=(k,t,o)=>{if(k==='B'&&iS(t,'B8'))return t<(S('B8')+E('B8'))/2?'TR':'TL';if(k==='N'&&iS(t,'B8'))return 'B';return null};
ACTB.TUN=(t,b,o)=>{if(iS(t,'B8')){const r=t<(S('B8')+E('B8'))/2;b.hands=r?[[-170,-120,-150],[260,-300,150]]:[[-260,-300,-150],[170,-120,150]]}
 if(iS(t,'B9')){b.brow=-6;b.mouth='smile'}if(inR(t,SNEEZE1,SNEEZE1+.8)){b.rot=ramp(t,SNEEZE1,SNEEZE1+.7)*360;b.wide=true;b.worry=true}if(iS(t,'B10')){b.brow=6;b.hands=[[-170,-430,-150],[170,-430,150]]}};
ACTN.TUN=(t,n,o)=>{if(inR(t,SNEEZE1-.6,SNEEZE1)){n.eyes='happy';n.mouth='open';n.rot=-10*ramp(t,SNEEZE1-.6,SNEEZE1)}if(inR(t,SNEEZE1,SNEEZE1+.4)){n.mouth='open';n.rot=14;n.eyes='happy'}};
SHOTS.TUN=[[TUN,{cx:960,cy:560,s:1.1},0],[SNEEZE1-.5,{cx:900,cy:560,s:1.25},.5]];
function tunBack(t){let h=caveRoom(t,{X0:-1300,X1:1300,Z1:2900,YC:900,seed:5,c1:'#6A4A36',c2:'#3A2618'});
 h+=archW(-800,2895,300,520)+archW(800,2895,300,520);
 /* Bıdık'ın şapka lambası */
 if(POSC&&POSC.B&&POSC.B.vis){const ht=headTop(POSC,'B');const dir=lookFor('B',t,POSC)==='TL'?-1:1;h+=`<polygon points="${ht[0]},${ht[1]+30} ${ht[0]+dir*700},${ht[1]-160} ${ht[0]+dir*700},${ht[1]+260}" fill="#FFF2B0" opacity=".14"/>`}
 return h}
BACKS.TUN=tunBack;ITEMS.TUN=(t,o)=>[];
/* ---------- TAŞ KAPI KORİDORU ---------- */
const DOOR={X:700,Z:2350,R:330};
function doorPos(t){if(t<PUSH)return {X:DOOR.X,rot:0,vis:1};if(t<ROLL)return {X:DOOR.X-Math.sin((t-PUSH)*20)*8*ramp(t,PUSH,ROLL),rot:Math.sin((t-PUSH)*20)*2,vis:1};const X=DOOR.X-easeIn(ramp(t,ROLL,ROLL+1.6))*1500;return {X,rot:-(DOOR.X-X)/DOOR.R*57.3,vis:1}}
TRACK.UG2=function(k,t){const t0=UG2;
 const run=(x0,z0,x1,z1,d)=>{const K=[[t0+d,x0,z0],[t0+2.2+d,x1,z1]];let [X,Z]=kf(t,K);let w=moving(t,K)?1:0;let dir=1;if(t>ROLL+.15){const K2=[[ROLL+.15,x1,z1],[CHASE+.1,x1-1700,z1]];[X,Z]=kf(t,K2);w=1;dir=-1}return {X,Y:0,Z,walk:w,run:t>ROLL,dir}};
 if(k==='P')return run(-1700,1750,-420,1750,0);
 if(k==='T'){const r=run(-1800,1680,160,1700,.2);if(inR(t,PUSH-.4,ROLL)){r.X=lerp(160,DOOR.X-DOOR.R-170,ramp(t,PUSH-.4,PUSH))}if(t>ROLL+.15){r.X=lerp(DOOR.X-DOOR.R-170,-1900,easeIn(ramp(t,ROLL+.15,CHASE+.1)))}return r}
 if(k==='D')return run(-1900,1620,-850,1640,.4);
 if(k==='C')return run(-1500,2050,-1050,2100,.1);
 return {X:0,Y:0,Z:3000,vis:false}};
TGT.DOOR=o=>wp(doorPos(TNOW).X,DOOR.R,DOOR.Z);
LOOKS.UG2=(k,t,o)=>{if(k!=='C'&&(iS(t,'T40')||iS(t,'P41')))return k==='P'&&iS(t,'P41')?'T':'DOOR';if(t>ROLL-.2&&k!=='C')return 'DOOR';return null};
ACTT.UG2=(t,c,o)=>{if(iS(t,'T40'))c.H={m:'point',tg:'DOOR',len:200};if(iS(t,'T41'))c.closed='smile';if(inR(t,PUSH-.4,ROLL)){c.H={m:'push'};c.yaw=.4;c.sy*=.96}if(t>ROLL){c.wide=true;c.closed='flat';c.H={m:'run'}}};
ACTP.UG2=(t,c,o)=>{if(iS(t,'P41'))c.H={m:'point',tg:'DOOR',len:180};if(iS(t,'P42')){c.wide=true;c.H={m:'wave'};c.closed='flat'}if(t>ROLL){c.wide=true;c.closed='flat'}};
ACTD.UG2=(t,d,o)=>{if(t>ROLL){d.mouth='O';d.earL=-30;d.earR=30}};ACTC.UG2=(t,c,o)=>{c.eyes='open'};
SHOTS.UG2=[[UG2,{cx:900,cy:560,s:1.05},0],[S('T41')-.3,{cx:1080,cy:540,s:1.25},.6],[ROLL-.1,{cx:960,cy:560,s:1},.4]];
function ug2Back(t){let h=caveRoom(t,{X0:-2000,X1:1800,Z1:2800,YC:950,seed:11,c1:'#7A5A42',c2:'#4A3424'});
 const p=P3(DOOR.X,0,DOOR.Z+40);h+=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><rect x="-380" y="-700" width="760" height="700" rx="40" fill="#2A1A10" stroke="${INK}" stroke-width="8"/><path d="M-380 -700 L-380 0 M380 -700 L380 0" stroke="#6A4A34" stroke-width="30"/></g>`;
 h+=archW(-1400,2795,320,520);h+=catBeam(t);return h}
function ug2Items(t,o){const d=doorPos(t);const p=P3(d.X,DOOR.R,DOOR.Z);return [[P3(d.X,0,DOOR.Z)[2],millstone(p[0],p[1],DOOR.R*p[2],d.rot)]]}
BACKS.UG2=ug2Back;ITEMS.UG2=ug2Items;
/* ---------- KOVALAMACA (kavşak) ---------- */
function cdoor(t){const K=[[CHASE,2300],[CHASE+3.2,1250],[SQUEEZE-.9,500],[SQUEEZE+.35,0]];const X=kfl(t,K)[0];const Z=t<SQUEEZE-.9?2150:lerp(2150,2560,ramp(t,SQUEEZE-.9,SQUEEZE+.35));return {X,Z,rot:-(2300-X)/300*57.3}}
TRACK.CHASE=function(k,t){const t0=CHASE;const off={P:0,T:-160,D:200,C:-300}[k];if(off===undefined)return {X:0,Y:0,Z:3000,vis:false};
 const zz={P:1750,T:1700,D:1640,C:1950}[k];
 const K=[[t0,1700+off,zz],[t0+2.0,-700+off,zz],[t0+2.25,-700+off,zz],[t0+3.4,250+off,zz],[t0+3.6,250+off,zz],[SQUEEZE-.9,-250+off*.3,zz],[SQUEEZE-.05,0,2640]];
 const [X,Z]=kf(t,K);const a=kf(t-.05,K)[0];const dir=X<a?-1:1;return {X,Y:0,Z,walk:moving(t,K)?1:0,run:1,dir,vis:!(t>SQUEEZE-.15&&Z>2580)}};
TGT.CDOOR=o=>{const d=cdoor(TNOW);return wp(d.X,300,d.Z)};
LOOKS.CHASE=(k,t,o)=>k!=='C'?'CDOOR':null;
ACTP.CHASE=(t,c,o)=>{c.wide=true;c.closed='flat';if(iS(t,'P43'))c.H={m:t<(S('P43')+E('P43'))/2?'point':'pointL',tg:t<(S('P43')+E('P43'))/2?[1900,500]:[0,500],len:220}};
ACTT.CHASE=(t,c,o)=>{c.wide=true;c.closed='flat';if(iS(t,'T43'))c.H={m:'shrug'}};ACTD.CHASE=(t,d,o)=>{d.mouth='O';d.earL=-30;d.earR=30};ACTC.CHASE=(t,c,o)=>{c.eyes='open'};
SHOTS.CHASE=[[CHASE,{cx:960,cy:560,s:1},0]];
function chaseBack(t){let h=caveRoom(t,{X0:-1900,X1:1900,Z1:2900,YC:950,seed:17});h+=archW(-1100,2895,330,560)+archW(1100,2895,330,560);
 const p=P3(0,0,2700);h+=`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})">${archway(0,0,220,330,'#0C0604')}</g>`;h+=catBeam(t);return h}
function chaseItems(t,o){const d=cdoor(t);const p=P3(d.X,300,d.Z);const r=[[P3(d.X,0,d.Z)[2],millstone(p[0],p[1],300*p[2],d.rot)]];
 const dp=P3(d.X,0,d.Z);if(t<SQUEEZE)r.push([dp[2]+.001,dustFX(dp[0]+260*dp[2],dp[1],Math.floor(t*4)/4,t,3,30)]);return r}
BACKS.CHASE=chaseBack;ITEMS.CHASE=chaseItems;
/* ---------- DAR TÜNEL ---------- */
TRACK.NARROW=function(k,t){const t0=NARROW;const base={P:[250,1750],T:[-120,1700],D:[-520,1640],C:[560,2000]}[k];if(!base)return {X:0,Y:0,Z:3000,vis:false};
 let [X,Z]=base;let walk=0;if(t<t0+.8){X+=400*(1-easeOut(ramp(t,t0,t0+.8)))}
 if(k==='D'&&t>SNIFF){const K=[[SNIFF,X,Z],[SNIFF+1.2,X-250,Z]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0}
 if(t>FOLLOW){const K=[[FOLLOW+({P:.4,T:.2,D:0,C:.6}[k]),X,Z],[EXIT,X-900,Z+900]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0}
 return {X,Y:0,Z,walk,dir:-1}};
TGT.LIGHT=o=>wp(-1000,500,3200);TGT.DOORN=o=>wp(1500,300,2100);
LOOKS.NARROW=(k,t,o)=>{if(iS(t,'T44')&&k!=='C')return 'DOORN';if(inR(t,SNIFF,S('P47'))&&k!=='D'&&k!=='C')return 'D';if(t>S('P47')||k==='D'&&t>SNIFF)return 'LIGHT';return null};
ACTP.NARROW=(t,c,o)=>{if(t<NARROW+1.5){c.sy*=1+.04*Math.sin(t*14);c.closed='flat';c.lid=.2}if(iS(t,'P46')){c.closed='sad';c.brow=-6}if(iS(t,'P47'))c.H={m:'point',tg:'LIGHT',len:220};if(iS(t,'P48')){c.wide=true;c.H={m:'point',tg:'LIGHT',len:220}}};
ACTT.NARROW=(t,c,o)=>{if(t<NARROW+1.5){c.sy*=1+.05*Math.sin(t*15);c.closed='flat'}if(iS(t,'T45'))c.closed='smile';if(iS(t,'T46'))c.H={m:'point',tg:'D',len:180};if(iS(t,'T47')){c.closed='smile';c.lid=.3;c.H={m:'cup'}}};
ACTD.NARROW=(t,d,o)=>{if(inR(t,SNIFF,FOLLOW)){d.rot=-10+Math.sin(t*24)*3;d.mouth='w';d.eyes='open'}};ACTC.NARROW=(t,c,o)=>{c.eyes='open'};
SHOTS.NARROW=[[NARROW,{cx:960,cy:560,s:1.1},0],[SNIFF-.2,{cx:760,cy:580,s:1.25},.6],[FOLLOW,{cx:800,cy:540,s:1},.8]];
function narrowBack(t){let h=caveRoom(t,{X0:-1300,X1:1500,Z1:3300,YC:820,seed:21,c1:'#6A4A36',c2:'#3A2618'});
 /* sağda taş kapıyla kapanmış ağız */
 const p=P3(1500,300,2100);h+=millstone(p[0]-40,p[1],300*p[2],20)+`<path d="M${p[0]-40-300*p[2]} ${p[1]} a${300*p[2]} ${300*p[2]} 0 0 1 ${600*p[2]} 0" stroke="#FFE9A8" stroke-width="4" fill="none" opacity=".4"/>`;
 /* solda ışıklı merdiven */
 const a=P3(-1000,0,3290);const w=300*a[2],hh=520*a[2];h+=`<path d="M${a[0]-w/2} ${a[1]} V${a[1]-hh+w/2} A${w/2} ${w/2} 0 0 1 ${a[0]+w/2} ${a[1]-hh+w/2} V${a[1]}Z" fill="${lg('#FFF6D8','#FFD88A')}" stroke="${INK}" stroke-width="5"/>`;
 for(let i=0;i<5;i++)h+=`<rect x="${a[0]-w/2+8}" y="${a[1]-i*hh*.12-hh*.1}" width="${w-16}" height="${hh*.06}" fill="#D8B888" opacity=".8"/>`;
 h+=`<polygon points="${a[0]-w/2},${a[1]-hh*.8} ${a[0]+w/2},${a[1]-hh*.8} ${a[0]+w*2.5},${a[1]+200} ${a[0]-w*1.5},${a[1]+200}" fill="#FFF0C0" opacity=".14"/>`;
 h+=catBeam(t);return h}
BACKS.NARROW=narrowBack;ITEMS.NARROW=(t,o)=>[];
