/* ===================== SAHNE 1: BALON ALANI (şafak) + FİNAL (gün batımı) ===================== */
const CAMG={x:0,y:500,z:350,h:480};
function camFor(sc){return (sc==='VIL'||sc==='VILB')?CAMV:(sc==='UG'||sc==='UGK'||sc==='TUN'||sc==='UG2'||sc==='CHASE'||sc==='NARROW')?CAMU:CAMG}
const BAL={X:350,Z:2150,k:1.9,R:300};const BW=BAL.R*1.3*BAL.k,BH=BAL.R*.3*BAL.k;/* dünya birimi */
const LIFT=EV.LIFT,PGRAB=EV.PGRAB,UNTIE=EV.UNTIE,BFLY=EV.BFLY,FSTIN=EV.FSTIN,PJUMP=EV.PJUMP,PILOTGO=EV.PILOTGO;
function LIFTY(t){if(t<LIFT)return 0;if(t<PGRAB)return 1000*easeIn(ramp(t,LIFT,PGRAB));return 1000+120*(t-PGRAB)}
function balFlame(t){if(t<1.6)return t<.15?0:1;if(inR(t,LIFT-.3,PGRAB+1.5))return 1;for(const a of [12,24,40])if(inR(t,a,a+.9))return .7;return 0}
/* dünya -> ekran: balon gövdesini dünya ölçeğinde çiz */
function balWorld(X,Y,Z,k,o,t){const p=P3(X,Y,Z);return `<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*k).toFixed(4)})">${balloonSVG(o,t)}</g>`}
const FARB=[...Array(22)].map((_,i)=>({x:hsh(i*3.1)*2200-140,y:90+hsh(i*5.7)*340,s:.18+hsh(i*1.3)*.32,c:[['#E8413C','#FFD23F'],['#3B7FE0','#FFFFFF'],['#3DB84A','#FFD23F'],['#9D7CFF','#FF8FA3'],['#FF8A2A','#1F3A6E'],['#E30A17','#FFFFFF']][i%6],v:4+hsh(i)*8}));
function fieldBack(t,sunset){let h='';const sk=sunset?['#3A2A6E','#E8604A','#FFC46B']:['#3A5BB0','#F7A86B','#FFE0B0'];
 h+=`<rect x="-2000" y="-3600" width="5920" height="4400" fill="${lg(sk[0],sk[1])}"/><rect x="-2000" y="300" width="5920" height="260" fill="${lg(sk[1],sk[2])}"/>`;
 h+=sun(sunset?420:1480,sunset?400:420,sunset?90:70,t);
 for(const b of FARB){if(sunset&&b.y<200)continue;const y=sunset?b.y+150:b.y-t*b.v*b.s*.5;if(y<-3000)continue;h+=farBalloon(b.x,y,b.s*.75,b.c[0],b.c[1],(Math.sin(t*1.3+b.x)>.6)?1:0,t)}
 h+=`<g opacity=".9">${cloud2(400+((t*6)%300),180,1)}${cloud2(1500-((t*4)%300),120,.8)}</g>`;
 h+=ridge(470,60,2,'#C99A92','#B07C78',-400,2400,false);
 h+=castleRock(250,500,.42,t);
 h+=ridge(500,70,5,'#F1CDB0','#DDA882',-400,2400);
 for(let i=0;i<14;i++){const x=-60+i*150+hsh(i)*60;h+=chimney(x,520+hsh(i*2)*10,90+hsh(i*7)*90,55+hsh(i*3)*30,i+3,{doors:false})}
 for(let i=0;i<22;i++)h+=poplar(-80+i*95+hsh(i*9)*40,535,60+hsh(i*4)*40,1);
 /* yer düzlemi */
 h+=poly([[-6000,0,1000],[6000,0,1000],[6000,0,12000],[-6000,0,12000]],lg(sunset?'#D9A26E':'#E9C08E',sunset?'#B07848':'#C9925E'));
 for(let i=0;i<40;i++){const X=-3000+hsh(i*1.7)*6000,Z=2600+hsh(i*2.9)*6000;const p=P3(X,0,Z);h+=`<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${f1(60*p[2])}" ry="${f1(14*p[2])}" fill="#A8B860" opacity=".6"/>`}
 /* orta plan peri bacaları (dünya) */
 for(const [X,Z,H,W,sd] of [[-2900,5200,1500,700,1],[-2300,6200,1900,800,2],[-1700,4800,1100,520,3],[2500,5600,1700,720,4],[3100,4900,1300,600,5],[1900,6800,2200,900,6],[3600,6600,1800,760,7]]){const p=P3(X,0,Z);h+=chimney(p[0],p[1],H*p[2],W*p[2],sd)}
 return h}
/* figüranlar (balon alanı) */
function fieldHumans(t,sunset){const r=[];const add=(X,Z,o)=>{const p=P3(X,0,Z);o.x=p[0];o.y=p[1];o.s=p[2]*1.05;r.push([p[2],human(o,t)])};
 /* pilot: sepetin yanında -> çaycıya gider */
 if(!sunset){let X=800,Z=1950,walk=null,face=-.4,flip=true,aR=10,bR=0,prop='',mouth='smile',aL=10;
  if(t>PILOTGO){const u=ramp(t,PILOTGO,PILOTGO+3.4);X=lerp(800,1260,easeIO(u));Z=lerp(1950,2480,easeIO(u));if(u<1){walk=t*9;flip=false;face=.4}else{face=.5;flip=false}}
  let act=null;if(t>PILOTGO+3.6){prop='tea';act='drink'}
  if(t>LIFT+.3){face=-.6;flip=true;mouth='o';prop='tea';act='point'}
  add(X,Z,{kind:'pilot',hair:'pilotcap',shirt:'#1F3A6E',pants:'#2A3550',mustache:true,face,flip,walk,aR,bR,aL,act,prop,mouth,seed:1,look:[flip?-1:1,0]});
  add(1520,2540,{kind:'vest',hair:'short',shirt:'#FFFFFF',pants:'#3A3F52',vestC:'#7A2230',mustache:true,prop:'tray',act:'hold',face:-.5,flip:true,seed:2,mouth:t>LIFT+.5?'o':'smile'});}
 else{add(1300,2500,{kind:'pilot',hair:'pilotcap',shirt:'#1F3A6E',pants:'#2A3550',mustache:true,prop:'tea',act:'drink',face:-.5,flip:true,seed:1,mouth:t>EV.FIN+1?'o':'smile'})}
 /* turistler */
 const fl=(a)=>{let f=0;for(const q of a){const k=(t-q)/.25;if(k>0&&k<1)f=1-k}return f};
 add(-2550,3500,{kind:'tourist',hair:'sunhat',shirt:'#FF8FA3',pants:'#E8EEF2',prop:'camera',act:'photo',face:.4,skin:'#F6D0B0',hairC:'#7A4A22',flash:fl([6,19,LIFT+.4,BFLY+.6]),seed:3,mouth:t>LIFT?'o':'smile'});
 add(-2250,3650,{kind:'tourist',hair:'short',shirt:'#3DB84A',pants:'#C9925E',prop:'camera',act:'photo',face:.5,hairC:'#E8C060',skin:'#F8DCC4',flash:fl([11,33,PGRAB+.5]),seed:4});
 add(-1500,3900,{kind:'vest',hair:'cap',shirt:'#E8EEF2',pants:'#3A3F52',vestC:'#E8413C',act:t>LIFT?'cheer':'talk',face:.2,seed:5,mustache:true});
 add(2100,4300,{hair:'scarf',hairC:'#1F3A6E',dress:true,shirt:'#FF8A2A',pants:'#5A3A6E',act:'wave',face:-.2,seed:6});
 return r}
function fieldItems(t,o,sunset){const r=[];const ly=sunset?0:LIFTY(t);
 /* bizim balon */
 if(!sunset){r.push([P3(BAL.X,0,BAL.Z)[2],balWorld(BAL.X,ly,BAL.Z,BAL.k,{R:BAL.R,bw:BAL.R*1.3,bh:BAL.R*.3,cols:['#E8413C','#FFD23F','#1F3A6E'],flame:balFlame(t),flag:true},t)]);
  /* sepet ön yüzü (içindekilerin önünde) */
  r.push([P3(BAL.X,0,BAL.Z-200)[2],`<g>${(()=>{const p=P3(BAL.X,ly,BAL.Z-60);return `<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*BAL.k).toFixed(4)})">${basketSVG(BAL.R*1.3,BAL.R*.3)}<g transform="translate(${BAL.R*.65-6} ${-BAL.R*.3+10})"><path d="M0 0 V70" stroke="${INK}" stroke-width="5"/><g transform="translate(0 2) scale(.9)">${flagTR(70,.5,t)}</g></g></g>`})()}</g>`]);
  /* bağlama halatı */
  const ex=BAL.X+BW/2-20;if(t<UNTIE){r.push([P3(ex,0,BAL.Z)[2]+.001,line3([ex,ly+BH*.6,BAL.Z-40],[1080,30,2050],'#8A6A3A',6)+bill(1080,0,2050,`<g><rect x="-14" y="-90" width="28" height="100" rx="5" fill="#8A5A30" stroke="${INK}" stroke-width="6"/><path d="M-16 -70 Q0 -80 16 -70" stroke="#8A6A3A" stroke-width="10" fill="none"/></g>`)])}
  else{const sw=Math.sin(t*3)*60*Math.exp(-Math.max(0,t-UNTIE)*.3);const tip=[ex+sw,ly+BH*.6-600,BAL.Z-40];const pk=t>PGRAB-.05;
   r.push([P3(ex,0,BAL.Z)[2]+.001,line3([ex,ly+BH*.6,BAL.Z-40],pk?[o._3.P.X+10,o._3.P.Y+430,BAL.Z-40]:tip,'#8A6A3A',6)]);
   if(t<UNTIE+.8){r.push([.9,''])}
   r.push([P3(1080,0,2050)[2],bill(1080,0,2050,`<rect x="-14" y="-90" width="28" height="100" rx="5" fill="#8A5A30" stroke="${INK}" stroke-width="6"/>`)])}}
 else{/* final: küp-balon yerde, sönük */
  const p=P3(FPOT.X,0,FPOT.Z);{const tk=`translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*1.6).toFixed(4)})`;r.push([p[2]-.008,`<g transform="${tk}">${flyPot(false)}</g>`],[p[2],`<g transform="${tk}">${flyPot(true)}</g>`])}
  r.push([p[2]-.01,`<g transform="translate(${f1(p[0]+700*p[2])} ${f1(p[1])}) scale(${(p[2]*1.3).toFixed(4)})"><path d="M-260 0 C-240 -120 120 -160 260 -40 C280 -10 200 0 -260 0Z" fill="#E8413C" stroke="${INK}" stroke-width="8"/><path d="M-200 -30 C-120 -90 60 -110 180 -50" stroke="#FFD23F" stroke-width="26" fill="none"/></g>`]);
  /* yere inmiş diğer balonlar */
  for(const [X,Z,c] of [[-1900,3600,['#3B7FE0','#FFFFFF']],[2200,4200,['#3DB84A','#FFD23F']]])r.push([P3(X,0,Z)[2],balWorld(X,0,Z,1.3,{R:300,cols:[c[0],c[1],null],deflate:.55,flame:0},t)]);
  for(const hz of HORSES(t))r.push(hz)}
 /* ikinci, üçüncü balon (şişiriliyor/kalkıyor) */
 if(!sunset){r.push([P3(-1500,0,4100)[2],balWorld(-1500,0,4100,1.5,{R:300,cols:['#3B7FE0','#FFFFFF','#E8413C'],flame:Math.sin(t*1.7)>.3?1:0},t)]);
  r.push([P3(1900,0,4600)[2],balWorld(1900,Math.max(0,(t-10)*40),4600,1.5,{R:300,cols:['#3DB84A','#FFD23F',null],flame:Math.sin(t*1.3+1)>.2?1:0},t)]);
  /* minibüs */
  const p=P3(2500,0,3300);r.push([p[2],`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${p[2].toFixed(4)})"><rect x="-300" y="-260" width="600" height="220" rx="40" fill="${lg('#FFFFFF','#D8DEE6')}" stroke="${INK}" stroke-width="9"/><rect x="-260" y="-230" width="420" height="80" rx="12" fill="#6FB8E8" stroke="${INK}" stroke-width="6"/><path d="M180 -230 L260 -230 L290 -150 L180 -150Z" fill="#6FB8E8" stroke="${INK}" stroke-width="6"/><path d="M-300 -120 H300" stroke="#E8413C" stroke-width="18"/><circle cx="-180" cy="-40" r="46" fill="#2A2E3C" stroke="${INK}" stroke-width="8"/><circle cx="180" cy="-40" r="46" fill="#2A2E3C" stroke="${INK}" stroke-width="8"/><circle cx="-180" cy="-40" r="18" fill="#C9CED8"/><circle cx="180" cy="-40" r="18" fill="#C9CED8"/></g>`])}
 /* ön plan: gelincik + ot */
 for(const [X,Z,s] of [[-1150,1180,1],[-1350,1250,.8],[1180,1150,1],[1420,1260,.9],[-200,1100,.7],[620,1120,.8]]){const p=P3(X,0,Z);let g='';for(let i=0;i<6;i++){const a=-30+i*12;g+=`<path d="M0 0 Q${a*.6} -50 ${a} ${-80-i*6}" stroke="#5E8A3A" stroke-width="6" fill="none"/>`}
  for(let i=0;i<3;i++)g+=`<g transform="translate(${-30+i*30} ${-90-i*10+Math.sin(t*2+i)*3})"><circle r="16" fill="#E8241C" stroke="${INK}" stroke-width="4"/><circle r="5" fill="${INK}"/></g>`;
  g+=`<ellipse cx="0" cy="4" rx="70" ry="18" fill="#8A7A6A" stroke="${INK}" stroke-width="5"/>`;r.push([p[2]+5,`<g transform="translate(${f1(p[0])} ${f1(p[1])}) scale(${(p[2]*s).toFixed(4)})">${g}</g>`])}
 return r.concat(fieldHumans(t,sunset))}
/* ---------- FIELD konumları ---------- */
TRACK.FIELD=function(k,t){const ly=LIFTY(t);
 if(k==='P'){let X=-420,Z=1650,Y=0,walk=0,dir=0,run=0;
  if(t>S('P7')-.2){const K=[[S('P7')-.2,-420,1650],[S('P7')+1.1,60,1800]];[X,Z]=kf(t,K);if(moving(t,K)){walk=1;run=1;dir=1}}
  if(t>LIFT){const K=[[LIFT,60,1800],[PGRAB-.4,BAL.X+BW/2-40,BAL.Z-40]];[X,Z]=kf(t,K);if(moving(t,K)){walk=1;run=1;dir=1}}
  if(t>PGRAB-.4){Y=Math.max(arcY(t,PGRAB-.4,PGRAB,120),0);if(t>PGRAB){Y=ly-1030;X=BAL.X+BW/2-40+Math.sin(t*2.4)*30}walk=0}
  return {X,Y,Z,walk,run,dir,noSh:t>PGRAB}}
 if(k==='T'){let X=-100,Z=1650,Y=0,walk=0,dir=0;
  Y=arcY(t,S('T1')+.05,S('T1')+.55,90)+arcY(t,S('T1')+.6,S('T1')+1.05,60)+arcY(t,S('T3')+.2,S('T3')+.6,50);
  if(t>PJUMP){const u=ramp(t,PJUMP,PJUMP+.8);X=lerp(-100,BAL.X+190,easeIO(u));Z=lerp(1650,BAL.Z,easeIO(u));Y=lerp(0,60,u)+Math.sin(u*Math.PI)*380;if(u>=1)Y=60+ly}
  return {X,Y,Z,walk,dir,gY:t>PJUMP+.8?60+ly:0}}
 if(k==='D'){let X=130,Z=1600,Y=0;
  if(t>FSTIN){const u=ramp(t,FSTIN,FSTIN+.7);X=lerp(130,BAL.X+20,easeIO(u));Z=lerp(1600,BAL.Z,easeIO(u));Y=lerp(0,40,u)+Math.sin(u*Math.PI)*330;if(u>=1)Y=40+ly}
  return {X,Y,Z,gY:t>FSTIN+.7?40+ly:0}}
 if(k==='C')return {X:BAL.X-BW/2+90,Y:BH+ly-10,Z:BAL.Z-30,gY:BH+ly-10};
 if(k==='B'){let X=-820,Z=1800,Y=0,fly=0;if(t>BFLY){const u=ramp(t,BFLY,BFLY+3.6);X=lerp(-820,250,easeIO(u));Y=easeIn(u)*2300;Z=lerp(1800,1950,u);fly=1}
  return {X,Y,Z,fly,noSh:fly}}
 if(k==='N'){let X=-1060,Z=1720,walk=0,dir=0;if(t>BFLY+.3){const K=[[BFLY+.3,-1060,1720],[BFLY+3.8,1900,1900]];[X,Z]=kf(t,K);walk=moving(t,K)?1:0;dir=1}
  return {X,Y:0,Z,walk,run:1,dir}}};
TGT.BAL=o=>wp(BAL.X,LIFTY(TNOW)+BH+700,BAL.Z);TGT.KNOT=o=>wp(BAL.X+BW/2-20,LIFTY(TNOW)+BH*.6,BAL.Z-40);TGT.PROP=o=>headTop(o,'B');TGT.UP=o=>[o.P.x,o.P.y-900];
LOOKS.FIELD=(k,t,o)=>{if(t<2.4&&k!=='C')return 'BAL';if(iS(t,'P2'))return k==='P'?'BAL':(k==='T'?'BAL':null);
 if(inR(t,S('T6'),UNTIE+.6)&&(k==='T'))return 'KNOT';if(inR(t,LIFT,PGRAB)&&k!=='P')return k==='T'||k==='D'?'P':'BAL';if(t>PGRAB&&k==='B')return 'P';
 if(t>PGRAB&&(k==='T'||k==='D'))return 'P';if(t>PGRAB&&k==='P')return 'T';if(t>BFLY&&k==='N')return 'BAL';return null};
ACTP.FIELD=(t,c,o)=>{if(t<2.6){c.wide=true;c.closed='smile';c.H={m:'cup'}}
 if(iS(t,'P2',0,-.5))c.H={m:'point',tg:'BAL',len:230};if(iS(t,'P4',0,-.3))c.H={m:'point',tg:'PROP',len:200};
 if(iS(t,'P5')){c.lid=.4;c.brow=-5;c.closed='flat';c.H={m:'hips'}}
 if(iS(t,'P6')){c.brow=8;c.H={m:'point',tg:'T',len:160}}
 if(inR(t,S('P7')-.2,PGRAB+.3)){c.wide=true;c.closed='flat';c.brow=12}
 if(iS(t,'P8')){c.H={m:'head'}}
 if(t>PGRAB-.2){c.H={m:'hang'};c.rot=Math.sin(t*2.4)*6;c.closed='flat';c.wide=t<PGRAB+1.2}
 if(iS(t,'P10')){c.lid=.35;c.wide=false;c.brow=-6}};
ACTT.FIELD=(t,c,o)=>{if(t<2.6){c.wide=true;c.H={m:'cup'}}
 if(iS(t,'T1',0,.4)){c.wide=true;c.H={m:'wave2'};c.closed='smile'}
 if(iS(t,'T2'))c.H={m:'point',tg:'BAL',len:220};
 if(iS(t,'T3')){c.H={m:'wave2'};c.wide=true}
 if(iS(t,'T4',-.3,0)){c.wide=true;c.closed='flat';c.H={m:'point',tg:'D',len:220}}
 if(inR(t,PJUMP,PJUMP+.8)){c.H={m:'up'};c.wide=true}
 if(inR(t,S('T6'),UNTIE+.3)){c.H={m:'push'};c.yaw=.35;c.tgOverride=faceOf(o,'KNOT')}
 if(iS(t,'T8',-.1,.4)){c.wide=true;c.closed='flat';c.H={m:'cover'}}
 if(inR(t,LIFT,PGRAB+.6)){c.wide=true;c.closed='flat';c.H={m:'head'}}
 if(iS(t,'T10')){c.wide=true;c.H={m:'wave2'};c.closed='smile'}
 if(t>PJUMP+.8){c.sy*=1;}};
ACTD.FIELD=(t,d,o)=>{if(inR(t,FSTIN-.3,FSTIN+.9)){d.mouth='O';d.earL=-25;d.earR=25}if(inR(t,LIFT,PGRAB+1)){d.mouth='O';d.earL=-30;d.earR=30;d.tail=Math.sin(t*20)*30}};
ACTC.FIELD=(t,c,o)=>{c.eyes='closed';c.mouth='w';if(inR(t,FSTIN+.6,FSTIN+1.2))c.lid=0};
ACTB.FIELD=(t,b,o)=>{if(iS(t,'B2'))b.hands=[[-190,-260,-150],[200,-330,150]];if(inR(t,LIFT,BFLY)){b.wide=true;b.worry=true;b.mouth='flat'}if(t>BFLY){b.prop=t*40;b.hands=[[-200,-300,-150],[200,-300,150]];b.wide=true}};
ACTN.FIELD=(t,n,o)=>{if(inR(t,LIFT,BFLY+.3)){n.mouth='open';n.arm=-120+Math.sin(t*16)*30}if(t>BFLY+.3){n.mouth='open';n.arm=-130}};
SHOTS.FIELD=[[0,{cx:1150,cy:330,s:2.4},0],[.35,{cx:1150,cy:330,s:2.4},0],[.5,{cx:960,cy:540,s:1},2.0],
 [S('T2')-.3,{cx:820,cy:610,s:1.22},.6],[S('B1')-.3,{cx:640,cy:620,s:1.2},.6],[S('T4')-.4,{cx:960,cy:540,s:1},.6],
 [S('T6')-.3,{cx:1060,cy:560,s:1.3},.6],[LIFT-.2,{cx:960,cy:540,s:1},.6],[PGRAB+.3,{cx:1050,cy:280,s:1.02},1.6],[BFLY-.4,{cx:960,cy:-120,s:1},2.4],[BFLY+2.4,{cx:960,cy:-420,s:1},2.6]];
FREECAM.FIELD=true;
BACKS.FIELD=t=>fieldBack(t,false);ITEMS.FIELD=(t,o)=>fieldItems(t,o,false);
/* ---------- FİNAL (aynı alan, gün batımı) ---------- */
const FPOT={X:250,Z:2300};const HORSE=EV.HORSE,GALLOP=EV.GALLOP,FIN=EV.FIN;
const TJUMPH=E('T69')+.1;
function horseX(t){if(t<HORSE)return 2600;if(t<GALLOP)return lerp(2600,1000,easeOut(ramp(t,HORSE,HORSE+2.2)));return 1000+easeIn(ramp(t,GALLOP,GALLOP+2.4))*2600}
function HORSES(t){const r=[];const X=horseX(t);const gal=t>GALLOP||inR(t,HORSE,HORSE+2.2)?t*(t>GALLOP?16:9):null;
 const p=P3(X,0,1980);r.push([p[2],horseSVG({x:p[0],y:p[1],s:p[2]*.95,col:'#A0623A',gallop:gal,dir:t>GALLOP?1:-1},t)]);
 const p2=P3(X+700,0,2250);r.push([p2[2],horseSVG({x:p2[0],y:p2[1],s:p2[2]*.95,col:'#E8E0D0',gallop:gal,dir:t>GALLOP?1:-1},t)]);
 /* rehber */
 const gx=t<GALLOP?X+260:lerp(X+260,X-200,ramp(t,GALLOP,GALLOP+.5));const p3=P3(t<GALLOP?X+350:1300+Math.max(0,t-GALLOP-.6)*500,0,2120);
 r.push([p3[2],human({x:p3[0],y:p3[1],s:p3[2]*1.05,kind:'vest',hair:'cap',shirt:'#FFFFFF',pants:'#3A3F52',vestC:'#2E6FB0',mustache:true,face:t<GALLOP?-.5:.5,flip:t<GALLOP,walk:(inR(t,HORSE,HORSE+2.2)||t>GALLOP+.6)?t*10:null,act:t>GALLOP?'wave':null,mouth:t>GALLOP?'o':'smile',seed:9},t)]);return r}
TRACK.FIN=function(k,t){const t0=FIN;
 if(k==='P'){let X=-380,Z=1650,Y=0,walk=0,dir=0,run=0;const K=[[t0,FPOT.X-80,FPOT.Z],[t0+1.2,-380,1650]];[X,Z]=kf(t,K);Y=t<t0+1.2?arcY(t,t0,t0+1.2,300):0;
  if(t>E('T69')+.3){const K2=[[E('T69')+.3,-380,1650],[GALLOP-.1,horseX(GALLOP)-420,1960]];[X,Z]=kf(t,K2);if(moving(t,K2)){walk=1;run=1;dir=1}}
  if(t>GALLOP){X=horseX(t)-480;Z=1960;Y=40+Math.abs(Math.sin(t*16))*40;walk=0}return {X,Y,Z,walk,run,dir,noSh:t>GALLOP}}
 if(k==='T'){let X=-20,Z=1650,Y=0;const K=[[t0+.3,FPOT.X,FPOT.Z],[t0+1.5,-20,1650]];[X,Z]=kf(t,K);Y=t<t0+1.5?arcY(t,t0+.3,t0+1.5,340)+(t<t0+.3?200:0):0;
  if(t>TJUMPH){const u=ramp(t,TJUMPH,TJUMPH+.7);const hx=horseX(t);X=lerp(-20,hx,easeIO(u));Z=lerp(1650,1975,u);Y=Math.sin(u*Math.PI)*380+u*330;if(u>=1){X=hx-20;Y=330+(t>GALLOP?Math.abs(Math.sin(t*16))*30:0)}}
  return {X,Y,Z,noSh:t>TJUMPH,gY:t>TJUMPH+.7?330:0}}
 if(k==='D'){let X=260,Z=1600;const K=[[t0+.5,FPOT.X+80,FPOT.Z],[t0+1.6,260,1600]];[X,Z]=kf(t,K);let Y=t<t0+1.6?arcY(t,t0+.5,t0+1.6,300):0;if(t>GALLOP+.2){const K2=[[GALLOP+.2,260,1600],[GALLOP+2.8,2200,1800]];[X,Z]=kf(t,K2);return {X,Y:0,Z,walk:1,run:1,dir:1}}return {X,Y,Z}}
 if(k==='C')return {X:FPOT.X+300,Y:345*1.6-6,Z:FPOT.Z-14,gY:345*1.6-6};
 if(k==='B'){const K=[[t0+.2,FPOT.X+150,FPOT.Z],[t0+1.6,-760,1760]];const [X,Z]=kf(t,K);return {X,Y:t<t0+1.6?arcY(t,t0+.2,t0+1.6,500):0,Z,fly:t<t0+1.6}}
 if(k==='N'){const K=[[t0+.7,FPOT.X+100,FPOT.Z],[t0+1.9,-1020,1700]];const [X,Z]=kf(t,K);return {X,Y:t<t0+1.9?arcY(t,t0+.7,t0+1.9,350):0,Z}}};
TGT.HORSE=o=>wp(horseX(TNOW),420,1980);TGT.POT=o=>wp(FPOT.X,450,FPOT.Z);
LOOKS.FIN=(k,t,o)=>{if(t>HORSE&&t<GALLOP&&k!=='P'&&k!=='T'&&k!=='C')return 'HORSE';if(iS(t,'T69')&&k==='T')return 'HORSE';if(t>GALLOP&&k!=='C')return k==='P'?'T':'HORSE';return null};
ACTP.FIN=(t,c,o)=>{if(iS(t,'P67')||iS(t,'P68')){c.lid=.3;c.closed='smile'}if(iS(t,'P69')){c.brow=10;c.H={m:'point',tg:'T',len:180}}
 if(t>E('T69')){c.wide=true;c.closed='flat';c.brow=12}if(t>GALLOP){c.H={m:'pull'};c.rot=-22;c.yaw=.4}};
ACTT.FIN=(t,c,o)=>{if(iS(t,'T67')||iS(t,'T68')){c.H={m:'salute'};c.closed='smile'}if(iS(t,'T69')){c.wide=true;c.H={m:'point',tg:'HORSE',len:220}}if(t>TJUMPH){c.H={m:'wave2'};c.closed='smile';c.wide=true}};
ACTC.FIN=(t,c,o)=>{c.eyes='closed';if(inR(t,EV.END-.4,EV.END+1.4)){c.mouth='yawn'}};
ACTD.FIN=(t,d,o)=>{if(t>GALLOP)d.mouth='pant'};
ACTN.FIN=(t,n,o)=>{if(t>GALLOP){n.mouth='open';n.arm=-120}};
ACTB.FIN=(t,b,o)=>{if(t>GALLOP){b.wide=true;b.worry=true;b.mouth='flat'}};
SHOTS.FIN=[[FIN,{cx:960,cy:540,s:1},0],[S('P68')-.2,{cx:760,cy:600,s:1.25},.6],[HORSE-.2,{cx:960,cy:540,s:1},.6],[GALLOP+.4,{cx:1300,cy:560,s:1.12},.8],[EV.END-.6,{cx:FPOTSX(),cy:520,s:1.7},.7]];
function FPOTSX(){const c={...CAM};CAM=CAMG;const p=P3(FPOT.X,0,FPOT.Z);CAM=c;return p[0]}
BACKS.FIN=t=>fieldBack(t,true);ITEMS.FIN=(t,o)=>fieldItems(t,o,true);
