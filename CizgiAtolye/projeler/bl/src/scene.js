/* ===== BALON — 10 sn sessiz test ===== */
const MAT=1588,TXA=1000,PX=290,PGY=1760,LANE=1810,DX=1330,NX=1820,NY=1700,CX0=1580,CY0=1700;
const PUFF=[.3,1.25,2.2,3.15,4.1,5.0],RB=[34,70,106,142,178,212,240];
const POP=5.85,FLY1=7.25,BNC1=7.8,NEWB=8.6;
function balR(t){if(t>=POP&&t<NEWB)return 0;if(t>=NEWB)return 30+4*easeOut(ramp(t,NEWB+.4,NEWB+.9));
 let r=RB[0];for(let i=0;i<PUFF.length;i++){const k=easeOut(ramp(t,PUFF[i]+.12,PUFF[i]+.55));if(t>=PUFF[i])r=lerp(RB[i],RB[i+1],k)}
 if(t>POP-.25)r+=Math.sin(t*90)*3;return r}
function inhale(t){for(const p of PUFF){if(inR(t,p-.25,p+.1))return Math.sin(ramp(t,p-.25,p+.1)*Math.PI)}return 0}
function POS(t){const o={};o.P={b:[PX,PGY]};
 let y=MAT;if(inR(t,POP,FLY1)){const k=ramp(t,POP,FLY1);y=MAT-4*k*(1-k)*720}else if(inR(t,FLY1,BNC1)){const k=ramp(t,FLY1,BNC1);y=MAT-4*k*(1-k)*120}
 o.T={b:[TXA,y]};
 let dy=0;if(inR(t,POP,POP+.5)){const k=ramp(t,POP,POP+.5);dy=-4*k*(1-k)*70}
 o.D={b:[DX,LANE+dy],yaw:-.4,run:false,gy:LANE};
 let cy=CY0,pose='loaf',walk=false;if(inR(t,POP+.05,POP+.75)){const k=ramp(t,POP+.05,POP+.75);cy=CY0-4*k*(1-k)*150;pose='walk';walk=true}
 o.C={b:[CX0,cy],pose,walk,key:CY0};
 let ny=NY;if(inR(t,POP,POP+.45)){const k=ramp(t,POP,POP+.45);ny=NY-4*k*(1-k)*60}
 o.N={x:NX,y:ny,key:NY};return o}
let QM=[TXA-10,1514];
function balC(t){const r=balR(t);return [QM[0]-r*1.02,QM[1]-r*.18,r]}
function faceOf(o,k){if(k==='P')return [o.P.b[0],o.P.b[1]-250];if(k==='T')return [o.T.b[0],o.T.b[1]-200];if(k==='D')return [o.D.b[0],o.D.b[1]-110];if(k==='C')return [o.C.b[0],o.C.b[1]-60];
 if(k==='N')return [o.N.x,o.N.y-210*.5];if(k==='BAL'){const c=balC(TNOW_C);return c[2]>0?[c[0],c[1]]:[TXA-200,1300]}if(k==='CAM')return null;return k}
/* ===== POFI ===== */
const PS_=.9,TS_=.74;
function PS(t,o){const b=o.P.b;const c={S:PS_,px:b[0],py:b[1]+28*PS_,rot:0,sx:1,sy:1,yaw:.25};
 let lk='BAL',eyes='open',wide=false,lid=0,brow=0,tilt=0,closed='flat',H={m:'rest'},sweat=false;
 if(t<2.0){lk='T'}
 if(inR(t,2.0,POP)){wide=t>3.3;brow=t>3.3?-10:0;sweat=t>4.2;H=t>4.2?{m:'head'}:{m:'rest'};closed=t>3.3?'sad':'flat'}
 if(inR(t,POP,POP+.7)){wide=true;brow=-14;H={m:'up'};sweat=true;lk='T'}
 if(inR(t,POP+.7,NEWB)){lk='T';wide=t<FLY1;brow=-6}
 if(t>=NEWB){lk='BAL';lid=.5;brow=8;H={m:'hips'};closed='flat'}
 const tg=faceOf(o,lk);if(tg)c.yaw=clamp((tg[0]-b[0])/600,-1,1)*.32;
 if(eyes==='open'&&!wide&&lid===0){const ph=(t+.7)%3.4;if(ph<.13)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ===== PITIR ===== */
function TS(t,o){const T=o.T;const c={S:TS_,px:T.b[0],py:T.b[1]+28*TS_,rot:0,sx:1,sy:1,yaw:-.25,glint:true};
 let lk='BAL',eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},alpha=1;
 const bc=balC(t);
 if(t<POP||t>=NEWB){const ih=inhale(t);c.sy=1+.07*ih;c.sx=1-.05*ih;H={m:'pointL',tg:[QM[0]-6,QM[1]+4],len:170};if(t>4.1&&t<POP)wide=true}
 if(inR(t,POP,FLY1)){c.yaw=-.25+easeIO(ramp(t,POP,POP+1.1))*2*Math.PI;H={m:'up'};wide=true;brow=-10;lk='P'}
 if(inR(t,POP-.04,POP+.1)){const k=ramp(t,POP-.04,POP+.1);c.sy=1-.18*Math.sin(k*Math.PI);c.sx=1+.12*Math.sin(k*Math.PI)}
 if(inR(t,FLY1,NEWB)){lk='P';wide=t<BNC1;H={m:t<BNC1?'up':'rest'};c.yaw=-.2}
 if(inR(t,BNC1,NEWB)){eyes=t>BNC1+.25?'happy':'open'}
 if(eyes==='open'&&!wide){const ph=(t+2.1)%3.1;if(ph<.13)eyes='blink'}
 const tg=faceOf(o,lk);c.look=pupil(toW(c,[400,395]),tg,24);
 Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha});return c}
/* ===== DOG ===== */
function DS(t,o){const b=o.D.b;const S_=DSc;const d={S:S_,px:b[0],py:b[1]-130*S_,rot:0,sy:1,yaw:o.D.yaw,tail:Math.sin(t*8)*14,earL:0,earR:0,eyes:'open',pup:[0,0],ps:1,mouth:'w'};
 const lt=k=>{const f=faceOf(o,k)||[d.px,d.py+300];const dx=f[0]-d.px,dy=f[1]-(d.py-40*S_);const L_=Math.hypot(dx,dy)||1;return [dx/L_*11,dy/L_*9]};
 d.pup=lt('BAL');
 if(inR(t,4.0,POP)){d.earL=-22;d.earR=22;d.eyes=t>4.6?'closed':'open';d.tail=0;d.sy=.94}
 if(inR(t,POP,POP+.7)){d.mouth='open';d.earL=30;d.earR=-30;d.pup=lt('T')}
 if(t>=POP+.7){d.pup=lt('T');d.tail=Math.sin(t*16)*24}
 if(d.eyes==='open'){const ph=(t+.4)%2.9;if(ph<.12)d.eyes='closed'}
 return d}
/* ===== CAT ===== */
function CS(t,o){const b=o.C.b;const c={x:b[0],y:b[1],sc:.5,pose:o.C.pose,yaw:0,tilt:0,eyes:'closed',look:[0,0],mouth:'w',tail:Math.sin(t*2.2)*14,crown:false,lid:0,sy:.9};
 const lt=k=>{const f=faceOf(o,k);const dx=f[0]-c.x,dy=f[1]-(c.y-60);const L_=Math.hypot(dx,dy)||1;return [dx/L_*16,dy/L_*12]};
 if(t>=POP){c.eyes='open';c.zzOff=true;c.lid=t>POP+1.2?.4:0;c.look=lt('T');c.sy=1}
 if(inR(t,POP,POP+.8))c.mouth='meow';
 if(o.C.walk){c.yaw=.2}
 return c}
/* ===== DINO ===== */
function dinoSVG(st){const K=INK,g='#8ED67A',gl='#CFEFB8',gs='#C6EFA6';
 const eye=(x)=>st.eyes==='happy'?`<path d="M${x-18} -226 Q${x} -246 ${x+18} -226" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:`<circle cx="${x}" cy="-228" r="26" fill="#FFF" stroke="${K}" stroke-width="6"/><circle cx="${x+st.look[0]}" cy="${-226+st.look[1]}" r="15" fill="${K}"/><circle cx="${x+st.look[0]+5}" cy="${-232+st.look[1]}" r="6" fill="#FFF"/>`;
 const mouth=st.mouth==='open'?`<path d="M-22 -172 Q0 -140 22 -172 Z" fill="#C0384A" stroke="${K}" stroke-width="6"/>`:`<path d="M-18 -170 Q0 -156 18 -170" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 return `<g stroke-linejoin="round" transform="rotate(${st.rot} 0 -100)">
 <path d="M-50 -70 Q-120 -60 -170 -${110+st.tail} Q-130 -50 -40 -30Z" fill="${g}" stroke="${K}" stroke-width="7"/>
 <ellipse cx="-38" cy="-12" rx="32" ry="15" fill="${g}" stroke="${K}" stroke-width="7"/><ellipse cx="38" cy="-12" rx="32" ry="15" fill="${g}" stroke="${K}" stroke-width="7"/>
 <ellipse cx="0" cy="-95" rx="74" ry="84" fill="${g}" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-88" rx="46" ry="60" fill="${gl}"/><path d="M-34 -110 H34 M-40 -86 H40 M-34 -62 H34" stroke="#A9D98F" stroke-width="5"/>
 <ellipse cx="-70" cy="-112" rx="14" ry="26" fill="${g}" stroke="${K}" stroke-width="6" transform="rotate(${st.arm} -70 -112)"/><ellipse cx="70" cy="-112" rx="14" ry="26" fill="${g}" stroke="${K}" stroke-width="6" transform="rotate(${-st.arm} 70 -112)"/>
 <path d="M-36 -282 L-28 -312 L-14 -290Z M-10 -292 L0 -324 L12 -292Z M16 -290 L30 -312 L38 -282Z" fill="${gs}" stroke="${K}" stroke-width="6"/>
 <ellipse cx="0" cy="-215" rx="92" ry="80" fill="${g}" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-174" rx="54" ry="32" fill="#A5E08F"/><circle cx="-12" cy="-184" r="4" fill="${K}"/><circle cx="12" cy="-184" r="4" fill="${K}"/>
 <ellipse cx="-62" cy="-190" rx="15" ry="10" fill="#FF9BB5" opacity=".8"/><ellipse cx="62" cy="-190" rx="15" ry="10" fill="#FF9BB5" opacity=".8"/>
 ${eye(-36)}${eye(36)}${mouth}</g>`}
function NSv(t,o){const n=o.N;const tg=faceOf(o,t<POP?'BAL':'T');const lk=[clamp((tg[0]-n.x)/40,-9,9),clamp((tg[1]-(n.y-115))/60,-8,6)];
 let st={eyes:'open',look:lk,mouth:'smile',arm:0,tail:Math.sin(t*5)*10,rot:0};
 if(inR(t,4.3,POP)){st.eyes='happy';st.arm=-150;st.rot=Math.sin(t*30)*2}
 if(inR(t,POP,POP+.8)){st.mouth='open';st.arm=-60+Math.sin(t*20)*20;st.rot=Math.sin(t*25)*5}
 return st}
/* ===== props / fx ===== */
const PR={},FXT={};
function setupProps(){const fx=$('fx');
 PR.dino=el('g',{id:'slotN'},$('stageChars'));
 PR.nsh=el('ellipse',{rx:60,ry:10,fill:'url(#shadowG)'},$('fxBack'));
 PR.bal=el('g',{id:'balG'},$('slotT'));
 PR.ring=el('ellipse',{fill:'none',stroke:'#FFFFFF','stroke-width':10},fx);PR.ring.dataset.qaok='1';
 PR.flash=el('circle',{fill:'#FFF6D6'},fx);PR.flash.dataset.qaok='1';
 PR.shred=[];for(let i=0;i<9;i++){const p=el('path',{d:'M-16 -8 Q0 -20 16 -8 L10 10 Q0 2 -10 10 Z',fill:i%2?'#FF5C8A':'#FF8FB0',stroke:INK,'stroke-width':4},fx);p.dataset.qaok='1';PR.shred.push(p)}
 PR.mat=[];FXT.pat=mkTxt('PAT!','#FFE14D',120);FXT.hav=mkTxt('HAV!','#FFE14D',58);FXT.miy=mkTxt('MİYAV!','#C9A8FF',52);FXT.boing=mkTxt('BOİNG!','#5BE3FF',66);FXT.fuu=mkTxt('FUUU!','#FF9EC4',50);
 let f='';for(let x=-1180;x<3000;x+=70)f+=`<rect x="${x}" y="1380" width="40" height="150" rx="6"/><path d="M${x} 1380 L${x+20} 1356 L${x+40} 1380 Z"/>`;$('fence').innerHTML=f;
 for(let i=0;i<5;i++){const g=$('sc1').cloneNode(true);g.id='sc'+(i+2);$('skyClouds').appendChild(g)}}
function drawBalloon(t){const [cx,cy,r]=balC(t);const g=PR.bal;if(r<=0){g.innerHTML='';return}
 const sq=r<40?.8:.92;const rot=-8+Math.sin(t*3)*2;
 g.innerHTML=`<g transform="translate(${cx} ${cy}) rotate(${rot})"><ellipse rx="${r}" ry="${r*sq}" fill="#FF5C8A" stroke="${INK}" stroke-width="8"/>
 <ellipse cx="${-r*.38}" cy="${-r*.36}" rx="${r*.22}" ry="${r*.12}" fill="#FFFFFF" opacity=".55" transform="rotate(-30 ${-r*.38} ${-r*.36})"/>
 <ellipse cx="${r*.2}" cy="${r*.35}" rx="${r*.55}" ry="${r*.3}" fill="#D63A6A" opacity=".25"/></g>
 <path d="M${QM[0]-r*.1-14} ${QM[1]-14} L${QM[0]-2} ${QM[1]-4} L${QM[0]-r*.1-14} ${QM[1]+10} Z" fill="#FF5C8A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`}
function drawScene(t,o){
 [...$('skyClouds').children].forEach((g,i)=>{const bx=[-600,900,1900,200,1400,-300][i],by=[200,-300,-900,-1300,-1600,-500][i];g.setAttribute('transform',`translate(${bx+t*6*(i%2?1:-1)} ${by}) scale(${1+i%2*.3})`)});
 let dip=0;[[POP,60],[FLY1,110],[BNC1,40]].forEach(([lt,a])=>{const k=t-lt;if(k>=-.08&&k<.35){const v=a*Math.sin(clamp((k+.08)/.43)*Math.PI);if(v>dip)dip=v}});
 $('matDip').setAttribute('cx',TXA);$('matDip').setAttribute('rx',dip>1?120+dip:0);$('matDip').setAttribute('ry',dip>1?18+dip*.25:0);$('mat').setAttribute('ry',48+dip*.15)}
function drawProps(t,o){
 drawBalloon(t);
 const n=o.N,st=NSv(t,o);PR.dino.innerHTML=`<g transform="translate(${n.x} ${n.y}) scale(.5)">${dinoSVG(st)}</g>`;PR.nsh.setAttribute('cx',n.x);PR.nsh.setAttribute('cy',NY+4);
 const pc=[QM[0]-RB[6]*1.02,QM[1]-RB[6]*.18];
 const on=inR(t,POP,POP+.5);show2(PR.ring,on);show2(PR.flash,inR(t,POP,POP+.18));
 if(on){const k=ramp(t,POP,POP+.5);PR.ring.setAttribute('cx',pc[0]);PR.ring.setAttribute('cy',pc[1]);PR.ring.setAttribute('rx',120+k*420);PR.ring.setAttribute('ry',120+k*420);PR.ring.setAttribute('opacity',1-k)}
 if(inR(t,POP,POP+.18)){const k=ramp(t,POP,POP+.18);PR.flash.setAttribute('cx',pc[0]);PR.flash.setAttribute('cy',pc[1]);PR.flash.setAttribute('r',RB[6]*(1+k*.6));PR.flash.setAttribute('opacity',1-k)}
 PR.shred.forEach((p,i)=>{const k=ramp(t,POP,POP+1.3);const v=inR(t,POP,POP+1.3);show2(p,v);if(!v)return;const a=i/9*2*Math.PI+.3;
  const x=pc[0]+Math.cos(a)*(80+k*380),y=pc[1]+Math.sin(a)*(80+k*300)+k*k*420;p.setAttribute('transform',`translate(${x} ${y}) rotate(${k*720*(i%2?1:-1)}) scale(${1.2-k*.4})`);p.setAttribute('opacity',1-ramp(k,.7,1))});
 popT(FXT.pat,inR(t,POP,POP+.9),pc[0],pc[1]-40,POP,1,-8);
 popT(FXT.hav,inR(t,POP+.1,POP+.8),DX-40,1560,POP+.1,.9,8);
 popT(FXT.miy,inR(t,POP+.15,POP+.9),CX0+20,1470,POP+.15,.9,-6);
 popT(FXT.boing,inR(t,FLY1,FLY1+.7),TXA+150,1420,FLY1,.9,8);
 popT(FXT.fuu,inR(t,PUFF[4],PUFF[4]+.7),QM[0]-120,QM[1]-330,PUFF[3],.9,6)}
function SHAKE(t){return B(t,POP,26,30,7)+B(t,FLY1,8,24,7)}
/* ===== camera ===== */
function boxOf(o,k){const P=o.P.b,T=o.T.b,Dd=o.D.b,C=o.C.b,N=o.N;
 if(k==='P')return [P[0]-200,P[1]-470,P[0]+200,P[1]];if(k==='T')return [T[0]-165,T[1]-420,T[0]+165,T[1]];
 if(k==='D')return [Dd[0]-80,Dd[1]-150,Dd[0]+80,Dd[1]];if(k==='C')return [C[0]-80,C[1]-130,C[0]+80,C[1]];
 if(k==='N')return [N.x-100,N.y-170,N.x+100,N.y];
 if(k==='BAL'){const c=balC(TNOW_C);const r=Math.max(c[2],60);return [c[0]-r,c[1]-r,c[0]+r,c[1]+r]}return k}
const SHOTS=[[0,o=>frame0(o,['T','BAL'],1.45,1400),'cut'],
 [1.9,o=>frameOf(o,['P','T','BAL'],1.2,1480)],
 [3.5,o=>{const v=frame0(o,['D','C','N'],1.15,1520);return v},'cut'],
 [4.5,o=>frameOf(o,['P','T','BAL'],1.2,1470),'cut'],
 [POP+.05,o=>frameOf(o,['T','P'],.95,1400)],
 [BNC1-.2,o=>frameOf(o,['P','T'],1.2,1480),'cut'],
 [NEWB-.1,o=>frameOf(o,['P','T','BAL'],1.25,1480),'cut']];
/* ===== layering ===== */
function order(o){const seq=[['slotC',o.C.key],['slotP',PGY],['slotT',MAT],['slotD',o.D.gy],['slotN',o.N.key]];
 seq.sort((a,b)=>a[1]-b[1]);seq.forEach(([id,k])=>(k>1785?$('stageFront'):$('stageChars')).appendChild($(id)))}
/* ===== render ===== */
let TNOW=0,POSC=null;
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 const cm=camAt(t);$('world').setAttribute('transform',`translate(${540+cm.sh} ${960+cm.sh*.5}) scale(${cm.z}) translate(${-cm.cx} ${-cm.cy})`);
 drawScene(t,o);
 const d=DS(t,o);drawDog(d);
 const p=PS(t,o),q=TS(t,o);QM=toW(q,[400,540]);drawPofi(t,p,o);drawPitir(t,q,o);$('shT').setAttribute('cy',MAT+4);$('shT').style.display=o.T.b[1]>MAT-40?'':'none';
 const c=CS(t,o);drawCat(t,c);if(c.zzOff)[...$('zzz').children].forEach(z=>z.style.display='none');
 order(o);drawProps(t,o);
 const ir=t>D-1.1?lerp(1300,0,easeIn(ramp(t,D-1.1,D-.15))):(t<.3?lerp(0,1300,easeOut(ramp(t,0,.3))):2400);
 $('iris').setAttribute('d',ir>=2000?'':`M-10 -10 H1090 V1930 H-10 Z M${540-ir} 960 a${ir} ${ir} 0 1 0 ${2*ir} 0 a${ir} ${ir} 0 1 0 ${-2*ir} 0 Z`);
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();setupProps();
buildCam();render(0);
