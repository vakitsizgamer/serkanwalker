/* ===== ZİNCİRLEME TOP — 30s wordless test ===== */
const MAT=1588,PX=330,PGY=1760,TXA=1000,LANE=1810,BR=34;
const BUMP=3.2,RAMP0=5.8,RAMP1=6.15,LANDM=7.05,APX=8.15,HANG1=8.65,CATCH=9.25;
const WIND=12.9,THROW=13.4,DRET0=16.2,DROP=19.0,ROLL2=19.4,ROLLE=21.2,CJ0=21.6,CJ1=22.1,BAN=22.4,ENDT=26;
const HOLD=[PX,PGY+28*.9+(92-668)*.9];
function BALLP(t){const r={x:2200,y:LANE-45-BR+0,key:1765,vis:true};r.y=1765-BR;
 if(t<BUMP){}
 else if(t<RAMP0){r.x=lerp(2200,1480,ramp(t,BUMP,RAMP0))}
 else if(t<RAMP1){const k=ramp(t,RAMP0,RAMP1);r.x=lerp(1480,1300,k);r.y=lerp(1765-BR,1690-BR,k)}
 else if(t<LANDM){const k=ramp(t,RAMP1,LANDM);[r.x,r.y]=arc([1300,1656],[780,MAT-BR],k,520);r.key=1700}
 else if(t<APX){const k=ramp(t,LANDM,APX);r.x=lerp(780,520,k);r.y=lerp(MAT-BR,650,easeOut(k));r.key=1700}
 else if(t<HANG1){const k=ramp(t,APX,HANG1);r.x=lerp(520,490,k);r.y=650+Math.sin(k*Math.PI)*-8;r.key=1700}
 else if(t<CATCH){const k=ramp(t,HANG1,CATCH);r.x=lerp(490,HOLD[0],k);r.y=lerp(650,HOLD[1],easeIn(k));r.key=1700}
 else if(t<THROW){const w=ramp(t,WIND,WIND+.45);r.x=HOLD[0]-36*w;r.y=HOLD[1]-36*w;r.held=true}
 else if(t<THROW+1.4){const k=ramp(t,THROW,THROW+1.4);const s=[HOLD[0]-36,HOLD[1]-36];[r.x,r.y]=arc(s,[2900,1200],k,700);r.key=1700}
 else if(t<DRET0){r.vis=false}
 else if(t<DROP){r.mouth=true}
 else if(t<ROLL2){const k=ramp(t,DROP,ROLL2);r.x=575;r.y=lerp(DMOUTH(t)[1],1850-BR,easeIn(Math.min(1,k*1.6)))-(k>.62?Math.sin(ramp(k,.62,1)*Math.PI)*40:0);r.key=1850}
 else{const k=easeOut(ramp(t,ROLL2,ROLLE));r.x=lerp(575,40,k);r.y=1850-BR;r.key=1850}
 if(r.mouth){const m=DMOUTH(t);r.x=m[0];r.y=m[1];r.key=LANE+.5}
 r.rot=-(r.x/BR)*57.3;return r}
function DMOUTH(t){const [x,yaw,run]=dogX(t);const y=LANE-(run?Math.abs(Math.sin(t*13))*22:0);const py=y-130*DSc;return [x+118*Math.sin(yaw)*DSc,py+86*DSc]}
function dogX(t){
 if(t<2.9)return [2380,-.3,0];
 if(t<BUMP)return [lerp(2380,2290,easeIn(ramp(t,2.9,BUMP))),-.35,0];
 if(t<3.45)return [lerp(2290,2330,easeOut(ramp(t,BUMP,3.45))),-.35,0];
 if(t<5.4)return [lerp(2330,1750,easeIO(ramp(t,3.45,5.4))),-.5,1];
 if(t<9.8)return [1750,-.4,0];
 if(t<12)return [lerp(1750,620,easeIO(ramp(t,9.8,12))),-.5,1];
 if(t<THROW)return [620,-.3,0];
 if(t<THROW+.3)return [620,lerp(-.3,.55,easeIO(ramp(t,THROW,THROW+.3))),0];
 if(t<15.6)return [lerp(620,2600,easeIn(ramp(t,THROW+.3,15.6))),.55,1];
 if(t<DRET0)return [2600,-.5,0];
 if(t<DROP)return [lerp(2600,620,easeOut(ramp(t,DRET0,DROP))),-.5,t<DROP-.5?1:0];
 return [620,-.3,0]}
function POS(t){const o={};o.P={b:[PX,PGY]};
 {let y=MAT;if(inR(t,LANDM,8.5)){const k=ramp(t,LANDM,8.5);y=MAT-4*k*(1-k)*620}else if(inR(t,8.5,9.2)){const k=ramp(t,8.5,9.2);y=MAT-4*k*(1-k)*90}
  o.T={b:[TXA,y],onT:true}}
 {const [x,yaw,run]=dogX(t);let y=LANE;if(run)y-=Math.abs(Math.sin(t*13))*22;o.D={b:[x,y],yaw,run,air:!!run,gy:LANE}}
 {let x=0,y=1700,pose='loaf',walk=false,key=1700;
  if(inR(t,CJ0,CJ1)){const k=easeIO(ramp(t,CJ0,CJ1));[x,y]=arc([0,1700],[40,1850-2*BR],k,110);pose='walk';walk=true;key=1851}
  else if(t>=CJ1){x=40;y=1850-2*BR;key=1851;if(t<CJ1+.3)y+=Math.sin(ramp(t,CJ1,CJ1+.3)*Math.PI)*10}
  o.C={b:[x,y],pose,walk,key}}
 o.B=BALLP(t);return o}
function faceOf(o,k){if(k==='P')return [o.P.b[0],o.P.b[1]-250];if(k==='T')return [o.T.b[0],o.T.b[1]-200];if(k==='D')return [o.D.b[0],o.D.b[1]-110];if(k==='C')return [o.C.b[0],o.C.b[1]-60];
 if(k==='BALL'){const b=o.B;return b.vis===false?[2700,1100]:(b.mouth?[o.D.b[0],o.D.b[1]-80]:[b.x,b.y])}
 if(k==='RIGHT')return [2600,1300];if(k==='CAM')return null;return k}
/* ===== POFI ===== */
const PS_=.9,TS_=.74;
function PS(t,o){const b=o.P.b;const c={S:PS_,px:b[0],py:b[1]+28*PS_,rot:0,sx:1,sy:1,yaw:.25};
 let lk='BALL',eyes='open',wide=false,lid=0,brow=0,tilt=0,closed='smile',H={m:'rest'},sweat=false;
 if(inR(t,LANDM,CATCH)){wide=true;brow=-10;H=t<HANG1-.3?{m:'cup'}:{m:'catch'}}
 if(t>=CATCH&&t<THROW){H={m:'catch',w0:WIND};if(t<CATCH+.9){eyes='happy'}else if(t<WIND)lk=t<11.2?'T':'D'}
 if(inR(t,CATCH,CATCH+.25))c.sy=1-.06*Math.sin(ramp(t,CATCH,CATCH+.25)*Math.PI);
 if(inR(t,THROW,THROW+.6)){H={m:'fling'};lk='BALL'}
 if(inR(t,THROW+.6,DRET0)){lk='RIGHT';H={m:'hips'};if(t>15)brow=6}
 if(inR(t,DRET0,DROP)){lk='D';eyes=t>17.5?'happy':'open'}
 if(inR(t,DROP,CJ1)){lk='BALL';wide=t>ROLL2}
 if(t>=CJ1){lk='C';if(t>CJ1+.5){eyes='happy';H={m:'wave'}}else wide=true}
 if(t>=ENDT){lk='CAM';eyes='happy';H={m:'wave'}}
 const tg=faceOf(o,lk);if(tg)c.yaw=clamp((tg[0]-b[0])/600,-1,1)*.32;
 if(eyes==='open'&&!wide){const ph=(t+.7)%3.4;if(ph<.13)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ===== PITIR ===== */
function TS(t,o){const T=o.T;const c={S:TS_,px:T.b[0],py:T.b[1]+28*TS_,rot:0,sx:1,sy:1,yaw:-.2,glint:true};
 let lk='BALL',eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},alpha=1;
 if(inR(t,RAMP0,LANDM)){wide=true;brow=-8}
 if(inR(t,LANDM,8.5)){c.yaw=easeIO(ramp(t,LANDM,LANDM+1.1))*2*Math.PI;H={m:'up'};wide=true}
 if(inR(t,LANDM-.05,LANDM+.12)){const k=ramp(t,LANDM-.05,LANDM+.12);c.sy=1-.2*Math.sin(k*Math.PI);c.sx=1+.12*Math.sin(k*Math.PI)}
 if(inR(t,8.5,CATCH)){lk='BALL';wide=true}
 if(inR(t,CATCH,10.6)){lk='P';eyes='happy';H={m:'up'}}
 if(inR(t,10.6,THROW)){lk=t<12.2?'D':'P'}
 if(inR(t,THROW,DRET0)){lk='RIGHT';H=t<THROW+1.2?{m:'up'}:{m:'rest'}}
 if(inR(t,DRET0,DROP)){lk='D'}
 if(inR(t,DROP,CJ1)){lk='BALL'}
 if(t>=CJ1){lk='C';eyes=t>CJ1+.4?'happy':'open';wide=t<CJ1+.4;H=t>CJ1+.4?{m:'wave2'}:{m:'rest'}}
 if(t>=ENDT){lk='CAM';H={m:'wave'}}
 if(eyes==='open'&&!wide){const ph=(t+2.1)%3.1;if(ph<.13)eyes='blink'}
 const tg=faceOf(o,lk);c.look=pupil(toW(c,[400,395]),tg,24);
 if(tg&&!inR(t,LANDM,8.5))c.yaw=clamp((tg[0]-c.px)/500,-1,1)*.3;
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha});return c}
/* ===== DOG ===== */
function DS(t,o){const b=o.D.b;const S_=DSc;const d={S:S_,px:b[0],py:b[1]-130*S_,rot:0,sy:1,yaw:o.D.yaw,tail:Math.sin(t*14)*20,earL:0,earR:0,eyes:'open',pup:[0,0],ps:1,mouth:'w'};
 const lt=k=>{const f=faceOf(o,k)||[d.px,d.py+300];const dx=f[0]-d.px,dy=f[1]-(d.py-40*S_);const L_=Math.hypot(dx,dy)||1;return [dx/L_*11,dy/L_*9]};
 d.pup=lt('BALL');
 if(o.D.run){d.earL=28;d.earR=-28;d.mouth='pant';d.tail=Math.sin(t*24)*28}
 if(inR(t,5.4,6.0)||inR(t,12.2,12.8)){d.mouth='open';d.earL=-15;d.earR=15}
 if(inR(t,DRET0,DROP)){d.mouth='w';d.pup=lt('P')}
 if(inR(t,THROW+.3,15.6))d.pup=lt('BALL');
 if(t>=CJ1){d.pup=lt('C');d.eyes=t>CJ1+.5?'happy':'open';d.tail=Math.sin(t*20)*26}
 if(t>=ENDT){d.pup=[0,2]}
 if(d.eyes==='open'){const ph=(t+.4)%2.9;if(ph<.12)d.eyes='closed'}
 return d}
/* ===== CAT ===== */
function CS(t,o){const b=o.C.b;const c={x:b[0],y:b[1],sc:.5,pose:o.C.pose,yaw:0,tilt:0,eyes:'closed',look:[0,0],mouth:'w',tail:Math.sin(t*2.2)*14,crown:false,lid:0,sy:.9};
 const lt=k=>{const f=faceOf(o,k);const dx=f[0]-c.x,dy=f[1]-(c.y-60);const L_=Math.hypot(dx,dy)||1;return [dx/L_*16,dy/L_*12]};
 if(t>=CATCH){c.eyes='open';c.lid=t<CATCH+.6?0:.35;c.look=lt(t<11?'P':(t<DROP?'D':'BALL'));c.zzOff=true}
 if(inR(t,10,10.8)){c.mouth='yawn';c.eyes='closed'}
 if(inR(t,THROW,DRET0))c.look=[16,-4];
 if(o.C.walk){c.eyes='open';c.lid=0;c.yaw=.4;c.sy=1;c.look=[10,10]}
 if(t>=CJ1){c.eyes=t>CJ1+.35?'happy':'open';c.lid=0;c.crown=true;c.crownT=CJ1;c.look=[0,4]}
 if(t>=ENDT&&t<ENDT+.9)c.mouth='meow';
 return c}
/* ===== props / fx ===== */
const PR={},FXT={};
function setupProps(){const fx=$('fx');
 $('fxBack').innerHTML=`<g stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"><rect x="1285" y="1715" width="70" height="52" fill="#C65D3B"/><path d="M1270 1700 L1500 1760 L1500 1772 L1266 1712 Z" fill="#D9A066"/></g>`;
 const g=el('g',{id:'slotB'},$('stageChars'));PR.ball=el('g',{id:'ballG'},g);
 PR.ball.innerHTML=`<circle r="${BR}" fill="#FF3B5C" stroke="#1B1B1F" stroke-width="7"/><path d="M${-BR+4} -6 Q0 -22 ${BR-4} -6 L${BR-3} 8 Q0 -8 ${-BR+3} 8 Z" fill="#FFFFFF"/><circle cx="-10" cy="-16" r="6" fill="#FFFFFF" opacity=".8"/>`;
 PR.bsh=el('ellipse',{rx:36,ry:8,fill:'url(#shadowG)'},$('fxBack'));
 PR.ring=[];for(let i=0;i<3;i++){const c=el('ellipse',{fill:'none',stroke:'#FFFFFF','stroke-width':8},fx);c.dataset.qaok='1';PR.ring.push(c)}
 PR.spd=[];for(let i=0;i<4;i++){const c=el('path',{stroke:'#FFFFFF','stroke-width':7,'stroke-linecap':'round',opacity:.8},fx);PR.spd.push(c)}
 FXT.tik=mkTxt('TIK!','#FFE14D',54);FXT.boing=mkTxt('BOİNG!','#FFE14D',66);FXT.hop=mkTxt('HOP!','#5BE3FF',62);FXT.hav=mkTxt('HAV!','#FFE14D',58);FXT.hav2=mkTxt('HAV HAV!','#FFE14D',56);FXT.vus=mkTxt('VUUŞ!','#5BE3FF',62);FXT.pat=mkTxt('PAT!','#FF6FA5',54);
 let f='';for(let x=-1180;x<3000;x+=70)f+=`<rect x="${x}" y="1380" width="40" height="150" rx="6"/><path d="M${x} 1380 L${x+20} 1356 L${x+40} 1380 Z"/>`;$('fence').innerHTML=f;
 for(let i=0;i<5;i++){const g=$('sc1').cloneNode(true);g.id='sc'+(i+2);$('skyClouds').appendChild(g)}
 /* title + banner (waterfall entry) */
 const tt=$('ttl');const W1=[['ZİNCİRLEME','#FFE14D',104,330],['TOP!','#FF3B5C',150,480]];PR.tw=W1.map(([s,col,fs,y])=>{const g=el('g',{},tt);const x=el('text',{x:540,y,'font-size':fs,fill:col,stroke:INK,'stroke-width':fs*.16,'paint-order':'stroke','stroke-linejoin':'round','text-anchor':'middle'},g);x.textContent=s;return g});
 const W2=[['KRALİÇE','#FFE14D',96,330],['MIRMIR! 👑','#FF9EC4',96,450]];PR.bw=W2.map(([s,col,fs,y])=>{const g=el('g',{},tt);const x=el('text',{x:540,y,'font-size':fs,fill:col,stroke:INK,'stroke-width':fs*.16,'paint-order':'stroke','stroke-linejoin':'round','text-anchor':'middle'},g);x.textContent=s;return g})}
const p4o=k=>1-Math.pow(1-k,4),p4i=k=>Math.pow(k,4);
/* waterfall: enter from right (current = LEFT), exit left; cut-the-curve partial travel 130px */
function wf(gs,t,t0,t1){gs.forEach((g,i)=>{const a=t0+i*.12,ke=ramp(t,a,a+.8),kx=ramp(t,t1+i*.08,t1+i*.08+.55);
 const on=t>=a&&t<t1+i*.08+.55;g.style.display=on?'':'none';if(!on)return;
 const x=130*(1-p4o(ke))-130*p4i(kx);g.setAttribute('transform',`translate(${x} 0)`);g.setAttribute('opacity',Math.min(clamp(ke*3),1-ramp(kx,.6,1)))})}
function drawScene(t,o){
 [...$('skyClouds').children].forEach((g,i)=>{const bx=[-600,900,1900,200,1400,-300][i],by=[200,-300,-900,-1300,-1600,-500][i];g.setAttribute('transform',`translate(${bx} ${by}) scale(${1+i%2*.3})`)});
 let dip=0,dx=900;const lands=[[LANDM,110,780],[8.5,90,TXA],[9.2,30,TXA]];
 lands.forEach(([lt,a,x])=>{const k=t-lt;if(k>=-.08&&k<.35){const v=a*Math.sin(clamp((k+.08)/.43)*Math.PI);if(v>dip){dip=v;dx=x}}});
 $('matDip').setAttribute('cx',dx);$('matDip').setAttribute('rx',dip>1?120+dip:0);$('matDip').setAttribute('ry',dip>1?18+dip*.25:0);$('mat').setAttribute('ry',48+dip*.15)}
function drawProps(t,o,p,q,d){const b=o.B;
 show2(PR.ball,b.vis!==false);PR.ball.setAttribute('transform',`translate(${b.x} ${b.y}) rotate(${b.rot})`);
 const gy=b.key>=1840?1852:(b.key===1765?1767:null);show2(PR.bsh,gy&&b.vis!==false);if(gy){PR.bsh.setAttribute('cx',b.x);PR.bsh.setAttribute('cy',gy)}
 PR.ring.forEach((r,i)=>{const ev=[LANDM,8.5,CJ1][i];const on=inR(t,ev,ev+.5);show2(r,on);if(!on)return;const k=ramp(t,ev,ev+.5);r.setAttribute('cx',[780,TXA,40][i]);r.setAttribute('cy',[MAT+6,MAT+6,1852][i]);r.setAttribute('rx',60+k*260);r.setAttribute('ry',12+k*40);r.setAttribute('opacity',1-k)});
 const sp=inR(t,THROW,THROW+1);PR.spd.forEach((s,i)=>{show2(s,sp);if(!sp)return;const dir=t<THROW?1:-1;const L_=60+i*18;s.setAttribute('d',`M${b.x+dir*(BR+20)} ${b.y-24+i*16} l${dir*L_} 0`)});
 popT(FXT.tik,inR(t,BUMP,BUMP+.6),2230,1560,BUMP,.8,-8);
 popT(FXT.hav,inR(t,5.4,6.1),1750,1560,5.4,.8,8);
 popT(FXT.boing,inR(t,LANDM,LANDM+.8),700,1400,LANDM,.85,-8);
 popT(FXT.hop,inR(t,CATCH,CATCH+.8),HOLD[0]+170,HOLD[1]-90,CATCH,.85,8);
 popT(FXT.hav2,inR(t,12.2,12.9),700,1560,12.2,.8,8);
 popT(FXT.vus,inR(t,THROW,THROW+.8),760,1080,THROW,.85,-8);
 popT(FXT.pat,inR(t,CJ1,CJ1+.7),60,1590,CJ1,.85,-8);
 wf(PR.tw,t,.3,2.95);wf(PR.bw,t,BAN,ENDT-.5)}
function SHAKE(t){return B(t,LANDM,8,24,6)+B(t,CJ1,6,24,7)}
/* ===== camera ===== */
function boxOf(o,k){const P=o.P.b,T=o.T.b,Dd=o.D.b,C=o.C.b;
 if(k==='P')return [P[0]-200,P[1]-470,P[0]+200,P[1]];if(k==='T')return [T[0]-165,T[1]-420,T[0]+165,T[1]];
 if(k==='D')return [Dd[0]-80,Dd[1]-150,Dd[0]+80,Dd[1]];if(k==='C')return [C[0]-80,C[1]-130,C[0]+80,C[1]];
 if(k==='TR')return [560,1500,1240,1770];if(k==='RAMP')return [1266,1690,1500,1772];
 if(k==='BALL'){const f=faceOf(o,'BALL');return [f[0]-40,f[1]-40,f[0]+40,f[1]+40]}return k}
const SHOTS=[[0,o=>frame0(o,['D','BALL'],1.8,1300),'cut'],
 [BUMP+.1,o=>{const v=frame0(o,['BALL'],1.25,1350);v[0]-=160;return v}],
 [RAMP0-.4,o=>frame0(o,['BALL','T','RAMP'],1.15,1300)],
 [LANDM,o=>frameOf(o,['T','P','BALL'],1.0)],
 [CATCH,o=>frameOf(o,['P','C','BALL'],1.5)],
 [9.9,o=>frameOf(o,['P','D'],1.05)],
 [THROW,o=>{const v=frame0(o,['BALL'],.95,1250);v[0]+=120;return v}],
 [THROW+1.3,o=>frameOf(o,['P','C','T'],1.0)],
 [DRET0,o=>{const v=frame0(o,['D'],1.1,1300);v[0]-=140;return v},'cut'],
 [DROP-.6,o=>frameOf(o,['P','D','BALL'],1.1)],
 [ROLLE-.6,o=>{const v=frame0(o,["C","BALL"],1.9,1350);v[0]=Math.min(v[0],-110);return v}],
 [CJ1,o=>frame0(o,['C','P','D'],1.3,1350)]];
/* ===== layering ===== */
function order(o){const B_=o.B;const seq=[['slotC',o.C.key],['slotP',PGY],['slotT',MAT],['slotD',o.D.gy]];
 if(!B_.held)seq.push(['slotB',B_.key]);
 seq.sort((a,b)=>a[1]-b[1]);seq.forEach(([id,k])=>(k>1785?$('stageFront'):$('stageChars')).appendChild($(id)));
 if(B_.held)$('slotP').insertBefore($('slotB'),$('PhF'))}
/* ===== render ===== */
let TNOW=0,POSC=null;
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 const cm=camAt(t);$('world').setAttribute('transform',`translate(${540+cm.sh} ${960+cm.sh*.5}) scale(${cm.z}) translate(${-cm.cx} ${-cm.cy})`);
 drawScene(t,o);
 const d=DS(t,o);drawDog(d);o.B=BALLP(t);
 const p=PS(t,o),q=TS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);$('shT').setAttribute('cy',MAT+4);$('shT').style.display=o.T.b[1]>MAT-40?'':'none';
 const c=CS(t,o);drawCat(t,c);if(c.zzOff)[...$('zzz').children].forEach(z=>z.style.display='none');
 order(o);drawProps(t,o,p,q,d);
 const ek=ramp(t,ENDT,ENDT+.4);$('endC').setAttribute('opacity',ek);if(ek>0)$('endC').setAttribute('transform',`translate(${540+130*(1-p4o(ek))} 400) scale(1.15)`);
 const ir=t>D-1.1?lerp(1300,0,easeIn(ramp(t,D-1.1,D-.15))):(t<.35?lerp(0,1300,easeOut(ramp(t,0,.35))):2400);
 $('iris').setAttribute('d',ir>=2000?'':`M-10 -10 H1090 V1930 H-10 Z M${540-ir} 960 a${ir} ${ir} 0 1 0 ${2*ir} 0 a${ir} ${ir} 0 1 0 ${-2*ir} 0 Z`);
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();setupProps();
buildCam();render(0);
