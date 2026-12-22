/* KONTROLLÜ TEST: gör → bak → uzan → temas → kavra → kaldır → taşı → hizala → koy → bırak → tepki (14 sn) */
const CS=104,HF=52,GR=226,BX=330,CLA=790;/* CLA: kancadaki küpün merkez yüksekliği */
const AX=PAR_AX(),XA=AX-GR,GRB=252,XB=BX-GRB;function PAR_AX(){return -85}
const T1=.12,T2=11.3;
const CAST={P:{rig:'pofi',x:-310,amp:'P'},T:{rig:'pitir',x:650,amp:'T'},D:{rig:'dog',x:-560,y:462},N:{rig:'dino',x:-390,y:456},C:{rig:'cat',x:378,y:526}};
const trk=id=>{const o=id==='D'?0:170;return [{t:0,x:-560+o,dur:.01,move:'slide'},{t:.011,x:-560+o+46*14,dur:14,move:'lin'}]};
const TL={
 P:[{t:0,emo:'neutral',look:'T'},{t:.35,look:'SPK',emo:'surprise'},{t:.84,emo:'shock',act:'recoil'},{t:1.5,emo:'awe'},{t:2.0,emo:'excited',act:'nod'},{t:2.5,x:XA,dur:.7,move:'walk',emo:'happy'},{t:3.15,bend:9,emo:'focus'},{t:3.95,emo:'effort'},{t:4.2,bend:12},{t:4.35,bend:-4,act:'lift'},{t:4.95,emo:'happy',bend:-3},{t:5.05,x:XB,dur:1.45,move:'walk'},{t:6.5,emo:'focus',bend:3},{t:7.1,bend:7},{t:8.0,emo:'relief',bend:0},{t:8.35,x:XB-26,dur:.4,move:'walk'},{t:8.95,emo:'proud'},
  {t:10.55,emo:'curiosity'},{t:11.35,emo:'awe'},{t:11.62,emo:'shock'},{t:12.0,act:'flinch'},{t:12.5,emo:'excited',H:'up'},{t:12.6,act:'jump'},{t:13.25,act:'hop'}],
 T:[{t:0,emo:'neutral',look:'P'},{t:.35,look:'SPK',emo:'surprise'},{t:.88,act:'flinch',emo:'shock'},{t:1.6,emo:'curiosity'},{t:3.3,emo:'awe'},{t:4.8,emo:'happy'},{t:6.5,emo:'nervous'},{t:7.72,emo:'awe'},{t:8.42,emo:'surprise',act:'hop'},{t:8.95,emo:'excited',H:'up',act:'bounce'},{t:9.95,H:'rest',emo:'happy'},
  {t:10.6,emo:'curiosity'},{t:11.4,emo:'awe'},{t:11.66,emo:'shock'},{t:12.02,act:'flinch'},{t:12.45,emo:'excited',H:'up'},{t:12.55,act:'jump'},{t:13.2,act:'hop'}],
 C:[{t:0,emo:'curiosity'},{t:12.05,emo:'surprise',act:'hop'},{t:12.8,emo:'happy'}],
 D:[{t:0,emo:'happy'},{t:.8,emo:'surprise',act:'hop'},{t:2,emo:'happy'},{t:7.8,emo:'excited',act:'bounce'},{t:9,emo:'happy'},{t:12.02,emo:'surprise',act:'hop'},{t:12.7,emo:'excited',act:'bounce'}].concat(trk('D')),
 N:[{t:0,emo:'happy'},{t:.85,emo:'surprise',act:'flinch'},{t:2,emo:'happy'},{t:7.9,emo:'excited',act:'hop'},{t:9,emo:'happy'},{t:12.05,emo:'surprise',act:'flinch'},{t:12.75,emo:'excited',act:'hop'}].concat(trk('N'))};
const SHOTS=[{t:0,shot:'two',on:'P',fix:{x:-150,z:1.42,gs:1660,push:.03}},{t:1.4,shot:'close',on:'P',tr:'cut',fix:{x:-190,z:1.9,gs:1620,push:.03}},{t:2.42,shot:'medium',on:'P',tr:'cut',fix:{x:-95,z:1.5,gs:1650,push:0}},
 {t:3.2,shot:'close',on:'P',tr:'cut',fix:{x:AX-62,z:2.45,gs:1420,push:.03}},{t:4.62,shot:'track',on:'P',off:112,fix:{z:1.5,gs:1650,push:0}},{t:6.12,shot:'close',on:'P',tr:'cut',fix:{x:BX-122,z:1.98,gs:1560,push:.03}},
 {t:8.3,shot:'reaction',on:'T',tr:'cut',fix:{x:588,z:1.72,gs:1640,push:.02}},{t:9.5,shot:'two',on:['P','T'],tr:'cut',fix:{x:344,z:1.15,gs:1660,push:.03}}];
const clawX=t=>t<2?0:t<9.6?1400:kp([[9.6,1100],[10.9,BX]],t),clawA=t=>CLA+HF+(t<9.6?0:14*Math.exp(-Math.max(0,t-10.9)*4)*Math.sin((t-10.9)*13)*(t>10.9))+(t>T2?40*easeOut(clamp((t-T2-.2)/.6)):0)+(t<3&&t>.4?60*easeOut(clamp((t-.4)/.6)):0);
const USTA={size:CS,end:14.2,g:2400,par:{rest:.2},solids:[[-3000,3000,0,400]],
 bodies:()=>({A:{x:0,y:CLA,s:CS},B:{x:BX,y:HF,s:CS},E:{x:1100,y:CLA,s:CS}}),
 kin:()=>[{n:'P',r:140,p:t=>[track('P',t).x,150],on:t=>t<2.4||t>9}],
 holds:[{o:'A',who:null,look:-1,grab:-1,rel:T1,stay:2.9,da:.1,path:()=>[[0,0,CLA],[T1,0,CLA]]},
  {o:'A',who:'P',hand:'both',reach:3.25,grab:3.85,rel:8.0,out:.45,stay:1.9,da:.045,
   path:(S,s)=>[[4.3,s.x,s.y+.5],[4.85,s.x+4,142],[5.1,s.x+4,132],[5.5,BX-200,140],[5.92,BX-120,186],[6.5,BX-14,196],[6.85,BX-5,192],[7.1,BX+2,188],[7.62,BX+2,CS+HF+5],[8.0,BX+2,CS+HF+3.5]],xf:t=>t>5.08&&t<6.5?track('P',t).x+lerp(GR+4+AXS(),GRB-14,(t-5.08)/1.42):null,add:t=>t>5.05&&t<6.5?track('P',t).y*.9:0},
  {o:'E',who:null,look:10.0,grab:-1,rel:T2,stay:3,da:.03,path:()=>[[0,1100,CLA],[T2,BX,CLA]],xf:t=>t<9.6?1400:clawX(t),add:t=>clawA(t)-CLA-HF}],points:[]};
const AXS=()=>{const h=USTA.holds[1];return h.k?h.k[0][1]-AX:0};
const REACT=[[.84,1],[8.02,.4],[11.97,1]];
const Yw=a=>GY-a;
const CC={A:['#8CCBFF','#2F7BE4','daire'],B:['#FFE680','#F5AE22','ucgen'],E:['#FF8A7D','#E8434C','yildiz']};
const ICO={yildiz:'<path d="M0 -24 L7 -8 L24 -7 L11 4 L15 21 L0 12 L-15 21 L-11 4 L-24 -7 L-7 -8Z"/>',daire:'<circle r="20"/>',ucgen:'<path d="M0 -21 L22 17 H-22Z"/>'};
function cubeSVG(k,t){const [x,y,a]=FZ.at(k,t),c=CC[k],d=a*180/PI,h=HF-3.5;return `<g transform="translate(${x.toFixed(2)} ${Yw(y).toFixed(2)}) rotate(${d.toFixed(2)})"><rect x="${-h}" y="${-h}" width="${2*h}" height="${2*h}" rx="15" fill="${c[1]}" stroke="${INK}" stroke-width="7"/><rect x="${-h+6}" y="${-h+6}" width="${2*h-12}" height="${2*h-12}" rx="11" fill="${c[0]}"/><rect x="${-h+15}" y="${-h+15}" width="${2*h-30}" height="${2*h-30}" rx="9" fill="${c[1]}"/><g fill="#FFF" stroke="${INK}" stroke-width="4" stroke-linejoin="round" transform="rotate(${-Math.round(d/90)*90}) scale(1.05)">${ICO[c[2]]}</g></g>`}
/* temas gölgesi: altındaki yüzeye göre (zemin ya da başka küp) */
function cubeShadow(k,t){const [x,y]=FZ.at(k,t);let on=0;for(const j of ['A','B'])if(j!==k){const q=FZ.at(j,t);if(Math.abs(q[0]-x)<HF*1.3&&q[1]<y-HF&&q[1]+HF>on)on=q[1]+HF}const f=clamp(1-(y-HF-on)/720);return `<ellipse cx="${x}" cy="${Yw(on)+(on?1:4)}" rx="${HF*(on?.95:1.2)*(1.35-.35*f)}" ry="${on?6:12}" fill="#0A0C18" opacity="${(.36*f*f).toFixed(3)}"/>`}
function dust(t){let h='';FZ.ev.forEach((e,j)=>{const u=(t-e[0])/.45;if(u<0||u>1||e[3]<400)return;const m=clamp(e[3]/1200,.4,1);for(let i=0;i<8;i++){const d=(i%2?1:-1)*(1+(i>>1)*.5);const x=e[1]+d*(24+58*easeOut(u))*m,y=e[2]+(8+26*easeOut(u)*(.5+RND2(j*7+i)))*m;h+=`<circle cx="${x}" cy="${Yw(y)}" r="${16*m*(1-u*.75)}" fill="#FFF6E6" stroke="${INK}" stroke-width="3" opacity="${.95*(1-u)}"/>`}
  if(e[3]>900)for(let i=0;i<6;i++){const a=PI*(.08+.84*i/5),r0=62+60*u,r1=r0+30*(1-u);h+=`<path d="M${e[1]+Math.cos(a)*r0} ${Yw(e[2]+Math.sin(a)*r0)} L${e[1]+Math.cos(a)*r1} ${Yw(e[2]+Math.sin(a)*r1)}" stroke="#FFF" stroke-width="8" stroke-linecap="round" opacity="${1-u}"/>`}});return h}
const joy=t=>{const u=(t-12.5)/1.2;if(u<0||u>1)return '';let h='';for(let i=0;i<14;i++){const a=PI*(.14+.72*i/13),r=70+(i%2?300:210)*easeOut(u),x=BX+Math.cos(a)*r*.8,y=330+Math.sin(a)*r-160*u*u;h+=`<path transform="translate(${x} ${Yw(y)}) rotate(${u*200+i*30}) scale(${.8*(1-u*.5)})" d="M0 -24 L7 -8 L24 -7 L11 4 L15 21 L0 12 L-15 21 L-11 4 L-24 -7 L-7 -8Z" fill="${['#FFD23F','#6BD37A','#4FB6FF','#FF7BA5'][i%4]}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" opacity="${clamp((1-u)*3)}"/>`}return h};
const LTf=t=>{const c=cam(t);return `translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`};
const SCENE={room:t=>VT.room(t,cam(t).x,REACT),front:t=>VT.front(t,cam(t).x,REACT),noCap:()=>true,
 props:t=>{FZ.at('A',t);const op=t<2?clamp((t-T1+.05)/.12):clamp((t-T2+.05)/.12);const hold=t>=3.25&&t<8.45;
  return `<g transform="${LTf(t)}">${VT.wagon(t,0)}${VT.wagon(t,1)}${['B','A','E'].map(k=>cubeShadow(k,t)).join('')}${t<2.4||t>9.4?VT.claw(clawX(t),clawA(t),op,HF):''}${['B','A','E'].map(k=>cubeSVG(k,t)).join('')}</g>`+frontHands(t)},
 fx:t=>`<g transform="${LTf(t)}">${dust(t)}${joy(t)}</g>`,shakes:[[.84,8],[11.97,9]],qaAllow:()=>false};
