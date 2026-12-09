/* ===== key times ===== */
const MAT=1588,TX0=1430,PX=280,PGY=1760,DGY=1748;
const CLIMB0=E('P1')-1.0,CLIMB1=CLIMB0+.55;
const B1=W('T2','bir'),B2=W('T2','iki'),B3=W('T2','üç');
const APEX=S('T3')-.2,DOGJ=S('P3')+.3,DLAUNCH=S('T4')-.5,DLAND=S('P4')+.3;
const CLOUDIN=S('P4')+.9,POPUP=S('T5')-.1,FALL0=S('T6')+.1,LAND=S('P7')+.05,RELAUNCH=LAND+.45;
const DOGOFF=S('P5')+.4,CATW0=S('T6')+.2,CATW1=S('P6')-.3,END=E('P7')+.4;
const TXA=1000;/* Pitir x on trampoline */
/* bounce helper: lands list [[t,h]] => height above mat */
function bounceH(t,L){for(let i=0;i<L.length-1;i++){const a=L[i][0],b=L[i+1][0];if(t>=a&&t<b){const k=(t-a)/(b-a);return L[i][1]*4*k*(1-k)}}return 0}
function pitY(t){/* bottom y of Pitir */
 if(t<B1)return MAT;
 if(t<B3)return MAT-bounceH(t,[[B1-.5,60],[B1,150],[B2,300],[B3,0]]);
 if(t<APEX)return lerp(MAT,-900,easeOut(ramp(t,B3,APEX)));
 if(t<S('P4')-.1)return -900+Math.sin((t-APEX)*2)*25;
 if(t<CLOUDIN)return lerp(-900,-1900,easeIn(ramp(t,S('P4')-.1,CLOUDIN)));
 if(t<POPUP)return -1850;/* inside cloud */
 if(t<FALL0)return lerp(-1850,-2180,easeOut(ramp(t,POPUP,POPUP+.5)))+Math.sin(t*3)*6;
 if(t<LAND)return lerp(-2180,MAT,easeIn(ramp(t,FALL0,LAND)));
 if(t<RELAUNCH)return MAT+Math.sin(ramp(t,LAND,RELAUNCH)*Math.PI)*40;
 return lerp(MAT,-2600,easeIn(ramp(t,RELAUNCH,RELAUNCH+1.6)))}
function POS(t){const o={};
 o.P={b:[PX,PGY]};
 {let x=TX0,y=1765,onT=false;
  if(t<CLIMB0){x=TX0;y=1765}
  else if(t<CLIMB1){const k=easeIO(ramp(t,CLIMB0,CLIMB1));[x,y]=arc([TX0,1765],[TXA,MAT],k,140)}
  else{x=TXA;y=pitY(t);onT=true;if(inR(t,LAND-.6,RELAUNCH+1))x=lerp(TXA,1060,ramp(t,FALL0,LAND))}
  o.T={b:[x,y],onT}}
 {let x=1760,y=DGY,air=false;
  if(inR(t,DOGJ,DOGJ+.5)){const k=easeIO(ramp(t,DOGJ,DOGJ+.5));[x,y]=arc([1760,DGY],[760,MAT],k,200);air=true}
  else if(inR(t,DOGJ+.5,DOGOFF)){x=760;const L=[[DOGJ+.5,90],[DOGJ+1.1,160],[DOGJ+1.75,220],[DLAUNCH,0]];
   if(t<DLAUNCH)y=MAT-bounceH(t,L);else if(t<DLAND){const k=ramp(t,DLAUNCH,DLAND);y=MAT-Math.pow(Math.sin(k*Math.PI),.6)*1750}else y=MAT-bounceH(t,[[DLAND,100],[DLAND+.6,60],[DLAND+1.1,30],[DLAND+1.5,0]]);air=y<MAT-5}
  else if(inR(t,DOGOFF,DOGOFF+.5)){const k=easeIO(ramp(t,DOGOFF,DOGOFF+.5));[x,y]=arc([760,MAT],[1760,DGY],k,160);air=true}
  o.D={b:[x,y],sc:1,air,gy:y}}
 {let x=0,y=1700,pose='loaf',walk=false;
  if(inR(t,CATW0,CATW1)){const k=ramp(t,CATW0,CATW1);x=lerp(0,820,k);y=k<.85?lerp(1700,1720,k):lerp(1720,MAT,ramp(k,.85,1));walk=true;pose='walk'}
  else if(t>=CATW1){x=820;y=MAT;if(inR(t,LAND,LAND+.5))y-=Math.sin(ramp(t,LAND,LAND+.5)*Math.PI)*45}
  o.C={b:[x,y],pose,walk}}
 return o}
/* ===== look targets ===== */
function faceOf(o,k){if(k==='P')return [o.P.b[0],o.P.b[1]-250];if(k==='T')return [o.T.b[0],o.T.b[1]-200];if(k==='D')return [o.D.b[0],o.D.b[1]-110];if(k==='C')return [o.C.b[0],o.C.b[1]-90];
 if(k==='TR')return [900,1580];if(k==='BIRD')return BIRDP(TNOW_X);if(k==='UP')return [o.T.b[0],o.T.b[1]-900];if(k==='DOWN')return [o.T.b[0],o.T.b[1]+900];if(k==='CAM')return null;return k}
let TNOW_X=0;
const BIRDP=t=>{const k=ramp(t,APEX-1.2,APEX);const k2=ramp(t,E('T3')-.2,E('T3')+1.2);return [lerp(TXA+700,TXA+200,easeOut(k))+k2*800,-1010+Math.sin(t*3)*14-k2*200]};
/* ===== POFI ===== */
const PS_=.9,TS_=.74;
function PS(t,o){const b=o.P.b;const c={S:PS_,px:b[0],py:b[1]+28*PS_,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:.25};
 let lk='T',eyes='open',wide=false,lid=0,brow=0,tilt=0,closed='smile',H={m:'rest'},sweat=false;const tk=amp('P',t)>.1;
 const up=[o.T.b[0],Math.max(o.T.b[1]-200,b[1]-2200)];
 if(t<S('P1'))lk='T';
 if(inR(t,S('P1'),S('T2'))){lk=t<W('P1','trambolin')?'T':'TR';H=t<W('P1','trambolin')?{m:'rest'}:{m:'point',tg:[900,1250],len:120}}
 if(inR(t,S('T2'),S('P2'))){lk=up;eyes=tk?'open':'happy'}
 if(inR(t,S('P2'),S('T3'))){lk=up;wide=true;brow=-10;H={m:'head'}}
 if(inR(t,S('T3'),S('P3'))){lk=up;wide=true;H={m:'head'}}
 if(inR(t,S('P3'),S('T4'))){lk=t<W('P3','fıstık')?up:'D';brow=-8;tilt=-8;H=t<W('P3','fıstık')?{m:'cup'}:{m:'point',tg:'D',len:100};if(t>=W('P3','fıstık'))wide=true}
 if(inR(t,S('T4'),S('P4'))){lk=up;wide=true}
 if(inR(t,S('P4'),S('T5'))){lk=[b[0]+300,b[1]-1500];brow=-12;tilt=-12;closed='flat';H={m:'cup'};sweat=true}
 if(inR(t,S('T5'),S('P5'))){lk=[b[0]+300,b[1]-1500];eyes=tk?'open':'happy';H={m:'rest'}}
 if(inR(t,S('P5'),S('T6'))){lk=[b[0]+300,b[1]-1500];H={m:'cup'};brow=6;tilt=8}
 if(inR(t,S('T6'),S('P6'))){lk=up;wide=true;H={m:'head'}}
 if(inR(t,S('P6'),S('T7'))){lk='C';wide=true;brow=-12;tilt=-12;H={m:'point',tg:'C',len:100};sweat=true}
 if(inR(t,S('T7'),LAND)){lk=up;wide=true;H={m:'head'}}
 if(inR(t,LAND,S('P7')+1.2)){lk='C';wide=true}
 if(t>=S('P7')+1.2){lk=up;eyes=tk?'open':'happy';H=t>=W('P7','geri')?{m:'wave'}:{m:'rest'}}
 if(t>=END){eyes='happy';lk='CAM'}
 const tg=faceOf(o,lk);if(tg)c.yaw=clamp((tg[0]-b[0])/600,-1,1)*.32;
 if(eyes==='open'&&!wide&&lid<.3){const ph=(t+.7)%3.4;if(ph<.13)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ===== PITIR ===== */
function TS(t,o){const T=o.T;const c={S:TS_,px:T.b[0],py:T.b[1]+28*TS_,rot:Math.sin(t*1.3+2)*1.2,sx:1,sy:1+.015*Math.sin(t*2.9+1),yaw:-.2,glint:true};
 let lk='P',eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},alpha=1;const tk=amp('T',t)>.12;
 const air=T.onT&&T.b[1]<MAT-30;
 if(t<S('P1')){lk=t<W('T1','bahçeye')?'P':'TR';wide=true;H=t<W('T1','bahçeye')?{m:'wave'}:{m:'up'}}
 if(inR(t,S('P1'),S('T2'))){lk='P';if(inR(t,CLIMB0,CLIMB1))H={m:'up'}}
 if(inR(t,S('T2'),S('P2'))){lk='CAM';eyes=tk?'open':'happy';H=air?{m:'up'}:{m:'rest'}}
 if(t>=B3&&t<APEX){c.yaw=easeIO(ramp(t,B3,B3+.9))*2*Math.PI;H={m:'up'};wide=true}
 if(inR(t,S('P2'),S('T3'))){lk='DOWN';wide=true;H={m:'up'}}
 if(inR(t,S('T3'),S('P3'))){lk='BIRD';eyes=tk?'open':'happy';H=t>W('T3','kuşla')-.2?{m:'point',tg:'BIRD'}:{m:'up'}}
 if(inR(t,S('T4'),S('P4'))){lk='DOWN';wide=true;H={m:'wave'}}
 if(inR(t,S('T5'),S('T6'))){lk='CAM';eyes=tk?'open':'happy';H={m:'up'}}
 if(inR(t,S('T6'),LAND)){lk='DOWN';wide=true;brow=-10;closed='sad';H={m:'up'};c.yaw=(t-FALL0)*5}
 if(inR(t,LAND,RELAUNCH)){lk='C';wide=true;H={m:'up'};c.sy*=1-.25*Math.sin(ramp(t,LAND,RELAUNCH)*Math.PI);c.sx*=1+.15*Math.sin(ramp(t,LAND,RELAUNCH)*Math.PI)}
 if(t>=RELAUNCH){lk='P';eyes='happy';H={m:'up'};c.yaw=easeIO(ramp(t,RELAUNCH,RELAUNCH+.9))*2*Math.PI}
 if(inR(t,CLOUDIN,POPUP))alpha=0;
 if(eyes==='open'&&!wide&&lid<.3){const ph=(t+2.1)%3.1;if(ph<.13)eyes='blink'}
 const tg=faceOf(o,lk);c.look=pupil(toW(c,[400,395]),tg,24);
 if(tg&&Math.abs(wrapA(c.yaw))<.5&&!inR(t,B3,APEX)&&t<FALL0)c.yaw=clamp((tg[0]-c.px)/500,-1,1)*.3;
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha});return c}
/* ===== DOG ===== */
function DS(t,o){const b=o.D.b;const S_=DSc;const d={S:S_,px:b[0],py:b[1]-130*S_,rot:0,sy:1+.02*Math.sin(t*3),yaw:-.25,tail:Math.sin(t*14)*20,earL:0,earR:0,eyes:'open',pup:[0,0],ps:1,mouth:'pant'};
 const lt=k=>{const f=faceOf(o,k)||[d.px,d.py+300];const dx=f[0]-d.px,dy=f[1]-(d.py-40*S_);const L_=Math.hypot(dx,dy)||1;return [dx/L_*11,dy/L_*9]};
 d.pup=lt('T');
 if(o.D.air){d.earL=30;d.earR=-30;d.eyes=(Math.floor(t*3)%2)?'happy':'open';d.mouth='pant';d.tail=Math.sin(t*24)*28}
 if(inR(t,DLAUNCH,DLAND)){d.yaw=easeIO(ramp(t,DLAUNCH,DLAUNCH+1))*2*Math.PI;d.pup=lt('T')}
 if(t>=DOGOFF+.5){d.pup=lt(t<S('P6')?[o.T.b[0],o.T.b[1]]:'C')}
 if(d.eyes==='open'){const ph=(t+.4)%2.9;if(ph<.12)d.eyes='closed'}
 return d}
/* ===== CAT ===== */
function CS(t,o){const b=o.C.b;const c={x:b[0],y:b[1],sc:.5,pose:o.C.pose,yaw:0,tilt:0,eyes:'closed',look:[0,0],mouth:'w',tail:Math.sin(t*2.2)*14,crown:false,lid:0,sy:.85+.02*Math.sin(t*2)};
 if(o.C.walk){c.eyes='open';c.lid=.4;c.yaw=.5;c.sy=1;c.look=[10,0]}
 if(inR(t,LAND,LAND+1.6)){c.eyes='open';c.lid=.55;c.look=[14,-6];c.zzOff=true}
 if(t>=END&&t<END+.8){c.mouth='yawn'}
 return c}
/* ===== props / fx ===== */
const PR={},FXT={};
function setupProps(){const fx=$('fx');
 PR.bird=el('g',{},fx);PR.bird.innerHTML=`<g stroke="#1B1B1F" stroke-width="5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="34" ry="24" fill="#FFE14D"/><circle cx="22" cy="-16" r="18" fill="#FFE14D"/><circle cx="27" cy="-19" r="4" fill="#1B1B1F" stroke="none"/><path d="M38 -14 L56 -8 L38 -4 Z" fill="#FF8A3D"/><g class="wing"><path d="M-6 -6 Q-30 -46 -54 -20 Q-34 -14 -6 6 Z" fill="#FFC93C"/></g></g>`;PR.bird.dataset.qaok='1';
 PR.crumbs=[];for(let i=0;i<6;i++){const c=el('circle',{r:8,fill:'#FFFFFF',stroke:'#FFB3D2','stroke-width':3},fx);c.dataset.qaok='1';PR.crumbs.push(c)}
 PR.ring=[];for(let i=0;i<3;i++){const c=el('ellipse',{fill:'none',stroke:'#FFFFFF','stroke-width':8},fx);c.dataset.qaok='1';PR.ring.push(c)}
 FXT.boing=mkTxt('BOİNG!','#FFE14D',62);FXT.wow=mkTxt('VUUUŞ!','#5BE3FF',66);FXT.hav=mkTxt('HAV!','#FFE14D',58);FXT.mmm=mkTxt('MMM!','#FF6FA5',54);FXT.boing2=mkTxt('BOİİİNG!','#FFE14D',70);
 let f='';for(let x=-1180;x<3000;x+=70)f+=`<rect x="${x}" y="1380" width="40" height="150" rx="6"/><path d="M${x} 1380 L${x+20} 1356 L${x+40} 1380 Z"/>`;$('fence').innerHTML=f;
 for(let i=0;i<5;i++){const g=$('sc1').cloneNode(true);g.id='sc'+(i+2);$('skyClouds').appendChild(g)}}
function drawScene(t,o){
 [...$('skyClouds').children].forEach((g,i)=>{const bx=[-600,900,1900,200,1400,-300][i],by=[200,-300,-900,-1300,-1600,-500][i];g.setAttribute('transform',`translate(${bx+Math.sin(t*.2+i)*40} ${by}) scale(${1+i%2*.3})`)});
 $('fgCloud').setAttribute('transform',`translate(${Math.sin(t*.4)*20} 0)`);$('bgCloud').setAttribute('transform',`translate(${-Math.sin(t*.4)*20} 0)`);
 /* mat dip */
 let dip=0,dx=900;const lands=[[CLIMB1,40,TXA],[B1,50,TXA],[B2,70,TXA],[B3,110,TXA],[LAND,120,1060],[DOGJ+.5,40,760],[DOGJ+1.1,50,760],[DOGJ+1.75,60,760],[DLAUNCH,90,760],[DLAND,80,760]];
 lands.forEach(([lt,a,x])=>{const k=t-lt;if(k>=-.08&&k<.35){const v=a*Math.sin(clamp((k+.08)/.43)*Math.PI);if(v>dip){dip=v;dx=x}}});
 $('matDip').setAttribute('cx',dx);$('matDip').setAttribute('rx',dip>1?120+dip:0);$('matDip').setAttribute('ry',dip>1?18+dip*.25:0);$('mat').setAttribute('ry',48+dip*.15)}
function drawProps(t,o,p,q,d){
 const bp=BIRDP(t);const bon=inR(t,APEX-1.2,E('T3')+1.2);show2(PR.bird,bon);
 if(bon){PR.bird.setAttribute('transform',`translate(${bp[0]} ${bp[1]}) scale(${t>E('T3')-.2?1:-1} 1)`);PR.bird.querySelector('.wing').setAttribute('transform',`rotate(${Math.sin(t*16)*25} -6 -6)`)}
 /* cotton candy cloud bits near mouth */
 PR.crumbs.forEach((c,i)=>{const on=inR(t,POPUP+.3,FALL0);show2(c,on);if(!on)return;const ph=((t*1.2+i/6)%1);const m=toW(q,[400,560]);c.setAttribute('cx',m[0]+(i%2?1:-1)*(150+ph*60));c.setAttribute('cy',m[1]+40+ph*80);c.setAttribute('opacity',1-ph)});
 /* bounce rings */
 PR.ring.forEach((r,i)=>{const evs=[B3,LAND,RELAUNCH];const ev=evs[i];const on=inR(t,ev,ev+.5);show2(r,on);if(!on)return;const k=ramp(t,ev,ev+.5);r.setAttribute('cx',i?1060:TXA);r.setAttribute('cy',MAT+6);r.setAttribute('rx',60+k*260);r.setAttribute('ry',12+k*40);r.setAttribute('opacity',1-k)});
 popT(FXT.boing,inR(t,B2,B2+.6),TXA+250,MAT-330,B2,.8,8);
 popT(FXT.wow,inR(t,B3,B3+.9),TXA-260,MAT-420,B3,.9,-8);
 popT(FXT.hav,inR(t,DLAUNCH,DLAUNCH+.7),760+230,MAT-300,DLAUNCH,.8,8);
 popT(FXT.mmm,inR(t,POPUP+.6,POPUP+1.4),q.px+250,q.py-470,POPUP+.6,.8,8);
 popT(FXT.boing2,inR(t,LAND,LAND+.9),960,MAT-600,LAND,.85,8)}
function SHAKE(t){return B(t,B3,6,26,7)+B(t,LAND,14,24,5)}
/* ===== camera ===== */
function boxOf(o,k){const P=o.P.b,T=o.T.b,Dd=o.D.b,C=o.C.b;
 if(k==='P')return [P[0]-200,P[1]-470,P[0]+200,P[1]];if(k==='T')return [T[0]-165,T[1]-420,T[0]+165,T[1]];
 if(k==='D')return [Dd[0]-80,Dd[1]-150,Dd[0]+80,Dd[1]];if(k==='C')return [C[0]-80,C[1]-130,C[0]+80,C[1]];
 if(k==='TR')return [560,1500,1240,1770];if(k==='BIRD'){if(TNOW_C>E('T3')-.3)return boxOf(o,'T');const b=BIRDP(TNOW_C);return [b[0]-60,b[1]-50,b[0]+60,b[1]+30]}if(k==='CLOUD')return [T[0]-350,-2250,T[0]+350,-1900];if(k==='ROOF')return [-200,620,300,900];return k}
const SHOTS=[[0,o=>frameOf(o,['T'],1.35),'cut'],
 [S('P1')-.15,o=>frameOf(o,['P','TR'],1.0),'cut'],
 [S('T2')-.15,o=>frameOf(o,['T','TR'],1.2),'cut'],
 [B3+.1,o=>{const v=frame0(o,['T'],1.1,1050);v[0]+=130;return v},'cut'],
 [S('P2')-.15,o=>{const v=frame0(o,['T'],1.15,1100);v[0]+=130;return v},'cut'],
 [S('T3')-.15,o=>frame0(o,['T','BIRD'],1.35,1150),'cut'],
 [S('P3')-.15,o=>frame0(o,['C','P','TR'],1.0,1330),'cut'],
 [S('T4')-.15,o=>frame0(o,['T','D'],1.2,1080),'cut'],
 [S('P4')-.15,o=>frameOf(o,['P'],1.4),'cut'],
 [S('T5')-.25,o=>frame0(o,['CLOUD'],1.4,1000),'cut'],
 [S('P5')-.15,o=>frameOf(o,['P','D'],1.2),'cut'],
 [S('T6')-.15,o=>frame0(o,['T'],1.25,1050),'cut'],
 [S('P6')-.15,o=>frameOf(o,['P','C','TR'],1.1),'cut'],
 [S('T7')-.15,o=>frame0(o,['T'],1.2,1050),'cut'],[LAND-.4,o=>frameOf(o,['P','C','TR'],1.0),'cut'],
 
 [W('P7','ama')-.1,o=>frameOf(o,['P','C','TR'],.95)]];
/* ===== layering ===== */
function order(o){const seq=[['slotC',o.C.b[1]],['slotP',o.P.b[1]],['slotT',o.T.b[1]+(o.T.onT?0:0)],['slotD',o.D.gy]];seq.sort((a,b)=>a[1]-b[1]);const host=$('stageChars');seq.forEach(([id])=>host.appendChild($(id)))}
/* ===== render ===== */
let TNOW=0,POSC=null;
function render(t){TNOW=t;TNOW_X=t;const o=POS(t);POSC=o;
 const cm=camAt(t);$('world').setAttribute('transform',`translate(${540+cm.sh} ${960+cm.sh*.5}) scale(${cm.z}) translate(${-cm.cx} ${-cm.cy})`);
 drawScene(t,o);
 const p=PS(t,o),q=TS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);$('slotT').style.display=q.alpha>0?'':'none';$('shT').style.display=o.T.b[1]>MAT-40||!o.T.onT?'':'none';$('shT').setAttribute('cy',o.T.onT?MAT+4:o.T.b[1]+4);
 const d=DS(t,o);drawDog(d);const c=CS(t,o);drawCat(t,c);if(c.zzOff)[...$('zzz').children].forEach(z=>z.style.display='none');
 order(o);drawProps(t,o,p,q,d);
 const ek=ramp(t,END+.2,END+.6);$('endC').setAttribute('opacity',ek);if(ek>0)$('endC').setAttribute('transform',`translate(540 1580) scale(${(t<END+.6?back(ek):1)*(1+.04*Math.sin(t*6))})`);
 const ir=t>D-1.1?lerp(1300,0,easeIn(ramp(t,D-1.1,D-.15))):(t<.35?lerp(0,1300,easeOut(ramp(t,0,.35))):2400);
 $('iris').setAttribute('d',ir>=2000?'':`M-10 -10 H1090 V1930 H-10 Z M${540-ir} 960 a${ir} ${ir} 0 1 0 ${2*ir} 0 a${ir} ${ir} 0 1 0 ${-2*ir} 0 Z`);
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();setupProps();buildCam();render(0);
