/* ===================== ATMOSFER TESTİ: Yağmurlu sokak ===================== */
let TNOW=0,POSC=null;const END=D;
const GY=1500;                 /* zemin çizgisi */
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* kamera: yatay kaydırma + finalde yaklaşma */
const GS=1430;
function cam(t){let a=0;for(let i=-4;i<=4;i++){const tt=Math.max(0,t+i*.08);a+=(wx('P',tt)+wx('T',tt))/2}const x=a/9+20;const z=1.22+.16*easeIO(ramp(t,7.2,10.3));return {x,z}}
/* zaman */
const HOP=[2.35,2.95],SPL=2.95,FIS=[4.6,6.2],TURN=6.6;
/* karakter dünya konumları (x dünya, ekran y=GY) */
function wx(k,t){if(k==='P')return (t<3.6?lerp(150,380,easeIO(clamp(t/2.2))):lerp(380,1000,easeIO(ramp(t,3.6,6.6))))+(t>SPL&&t<SPL+.35?-30*Math.sin((t-SPL)/.35*Math.PI):0);
 if(k==='T'){if(t<HOP[0])return lerp(420,590,clamp(t/HOP[0]));if(t<HOP[1])return lerp(590,700,(t-HOP[0])/(HOP[1]-HOP[0]));return lerp(700,1400,easeIO(ramp(t,3.6,6.4)))}
 if(k==='D')return t<FIS[0]?-600:lerp(300,1200,easeOut(ramp(t,FIS[0],FIS[1])));return 0}
const PUD=700;                 /* su birikintisi dünya x */
const SHOP=1250;               /* fırın vitrini merkezi */
const LAMPS=[-250,420,1500];
function scr(xw,t){const c=cam(t);return 540+(xw-c.x)*c.z}
function POS(t){const c=cam(t);const o={};
 for(const k of ['P','T','D']){const x=scr(wx(k,t),t);let y=GS;let air=false;
  if(k==='T'&&inR(t,HOP[0],HOP[1])){y-=Math.sin((t-HOP[0])/(HOP[1]-HOP[0])*Math.PI)*230*c.z;air=true}
  if(k==='P'||k==='T'){const walking=(k==='P'?(t<2.2||inR(t,3.6,6.6)):(t<HOP[0]||inR(t,3.6,6.4)));if(walking&&!air)y-=Math.abs(Math.sin(t*(k==='P'?7:9)))*14*c.z}
  if(k==='D'&&inR(t,FIS[0],FIS[1]))y-=Math.abs(Math.sin(t*12))*20*c.z;
  o[k]={x,y,b:[x,y],s:c.z,air,vis:x>-300&&x<1400}}
 o.C={x:-999,y:0,sc:.5,vis:false};return o}
function faceOf(o,k){if(k==='SHOP')return [scr(SHOP,TNOW),GS-300];if(k==='PUD')return [scr(PUD,TNOW),GS];if(k==='CAM')return [540,1000];const f=o[k];return f?[f.x,f.y-200*f.s]:[540,1000]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
/* ---------- karakter durumları ---------- */
const PS_=.72,TS_=.6;
function PS(t,o){const f=o.P;const c={S:PS_*f.s,px:f.x,py:f.y,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:.15};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},sweat=false;let tg=faceOf(o,'T');
 if(t<HOP[0])tg=faceOf(o,'T');
 if(inR(t,SPL,SPL+1.4)){wide=true;closed='flat';brow=-8;H={m:'head'};c.sy=.94}
 if(inR(t,SPL+1.4,TURN)){closed='smile';H={m:'point',tg:faceOf(o,'T'),len:140}}
 if(t>=TURN){tg=faceOf(o,'SHOP');H={m:'rest'};c.yaw=.35;if(t>TURN+1.2)H={m:'up'}}
 if(t>=TURN+1.6)eyes=(t%1.6)<.1?'blink':'open';else{const ph=(t+.7)%3.1;if(ph<.11&&!wide)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y,rot:Math.sin(t*1.3)*1.5,sx:1,sy:1,yaw:.2,glint:true};
 let eyes='open',wide=false,brow=0,closed='smile',H={m:'rest'};let tg=faceOf(o,t<HOP[0]?'PUD':'P');
 if(inR(t,HOP[0]-.25,HOP[0])){c.sy=.86;c.sx=1.1}
 if(inR(t,HOP[0],HOP[1])){c.sy=1.12;c.sx=.92;H={m:'up'}}
 if(inR(t,HOP[1],HOP[1]+.18)){c.sy=.82;c.sx=1.16}
 if(inR(t,HOP[1]+.2,3.6)){H={m:'up'};closed='smile'}
 if(t>=TURN){tg=faceOf(o,'SHOP');c.yaw=.3}
 {const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid:0,brow,closed,H,alpha:1});return c}
function DS(t,o){const f=o.D;const S_=.42*f.s;const sh=inR(t,FIS[1]-.1,FIS[1]+.7);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:sh?Math.sin(t*60)*9:0,sy:1,yaw:.3,tail:Math.sin(t*16)*24,earL:sh?Math.sin(t*60)*20:0,earR:sh?-Math.sin(t*60)*20:0,eyes:t>TURN?'happy':'open',pup:[10,-4],ps:1,mouth:'pant'}}
/* ---------- katmanlar ---------- */
function layer(t,f){const c=cam(t);return `translate(${540-c.x*f*c.z} ${GS-GY*c.z}) scale(${c.z})`}
function sky(t){return `<rect x="-100" y="-100" width="1280" height="2120" fill="url(#skyG)"/>`+[[200,300,140],[620,200,180],[960,340,120]].map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="${r*2.2}" ry="${r*.5}" fill="#3A4466" opacity=".55" transform="translate(${-(t*8)%60} 0)"/>`).join('')}
function farCity(){let h='';for(let i=0;i<26;i++){const x=-600+i*150+RND2(i)*40,w=110+RND2(i+3)*60,hh=380+RND2(i+7)*420;h+=`<rect x="${x}" y="${1250-hh}" width="${w}" height="${hh+200}" fill="#2E3757"/>`;
  for(let r=0;r<hh/60;r++)for(let c2=0;c2<Math.floor(w/34);c2++)if(RND2(i*97+r*13+c2)>.72)h+=`<rect x="${x+10+c2*34}" y="${1250-hh+20+r*60}" width="16" height="24" fill="#FFD27A" opacity="${.35+RND2(i+r+c2)*.4}"/>`}
 return h}
function midStreet(t){let h='';const K=INK;
 /* bina cepheleri */
 const B=[[-700,520,'#4A3F5E'],[-180,560,'#3F4C6B'],[380,520,'#5A4560'],[900,700,'#3E4A66'],[1600,560,'#4F425F'],[2160,600,'#3A4765']];
 B.forEach(([x,w,col],i)=>{const top=420+RND2(i+20)*160;h+=`<rect x="${x}" y="${top}" width="${w}" height="${GY-top}" fill="${col}"/><rect x="${x}" y="${top}" width="${w}" height="26" fill="#2A2F45"/>`;
  for(let y=top+60;y<GY-420;y+=150)for(let xx=x+50;xx<x+w-90;xx+=140){const lit=RND2(xx*.1+y)>.45;h+=`<rect x="${xx}" y="${y}" width="80" height="100" rx="6" fill="${lit?'#FFC96B':'#273049'}" stroke="#1E2336" stroke-width="6"/>${lit?`<rect x="${xx}" y="${y}" width="80" height="100" rx="6" fill="url(#winG)"/>`:''}<rect x="${xx-8}" y="${y+100}" width="96" height="12" fill="#2A2F45"/>`}
  for(let y=top+40;y<GY;y+=38)h+=`<line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#000" stroke-opacity=".08" stroke-width="3"/>`});
 /* fırın */
 const sx=SHOP-330;h+=`<g><rect x="${sx}" y="${GY-560}" width="660" height="560" fill="#7A4A3A"/><rect x="${sx+40}" y="${GY-440}" width="380" height="300" rx="14" fill="#FFD98A" stroke="#3A2620" stroke-width="10"/><rect x="${sx+40}" y="${GY-440}" width="380" height="300" rx="14" fill="url(#shopG)"/>
 ${[0,1,2].map(i=>`<ellipse cx="${sx+120+i*110}" cy="${GY-210}" rx="44" ry="26" fill="#C9813A" stroke="#3A2620" stroke-width="6"/><path d="M${sx+92+i*110} ${GY-214} q28 -14 56 0" stroke="#F3C07A" stroke-width="6" fill="none"/>`).join('')}
 <rect x="${sx+470}" y="${GY-420}" width="150" height="420" rx="10" fill="#5A3428" stroke="#3A2620" stroke-width="8"/><circle cx="${sx+600}" cy="${GY-210}" r="9" fill="#FFD23F"/>
 <path d="M${sx-20} ${GY-560} h700 l-30 90 h-640z" fill="#E8574A" stroke="#3A2620" stroke-width="8"/>${[0,1,2,3,4,5].map(i=>`<path d="M${sx-20+i*117} ${GY-470} q58 40 117 0" fill="${i%2?'#FFF3E0':'#E8574A'}" stroke="#3A2620" stroke-width="6"/>`).join('')}
 <rect x="${sx+120}" y="${GY-640}" width="420" height="70" rx="14" fill="#2A1C18" stroke="#FFD23F" stroke-width="6"/><text x="${SHOP}" y="${GY-593}" font-size="44" text-anchor="middle" fill="#FFD98A">FIRIN</text></g>`;
 /* buhar */
 for(let i=0;i<3;i++){const ph=((t*.35+i*.33)%1);h+=`<circle cx="${sx+560+Math.sin(t*2+i)*14}" cy="${GY-660-ph*220}" r="${26+ph*30}" fill="#FFFFFF" opacity="${.22*(1-ph)}"/>`}
 /* kaldırım + yol */
 h+=`<rect x="-1200" y="${GY}" width="4400" height="120" fill="#5C6680"/><rect x="-1200" y="${GY}" width="4400" height="16" fill="#7D88A3"/>`;
 for(let x=-1200;x<3200;x+=180)h+=`<line x1="${x}" y1="${GY}" x2="${x-30}" y2="${GY+120}" stroke="#4A5370" stroke-width="5"/>`;
 h+=`<rect x="-1200" y="${GY+120}" width="4400" height="30" fill="#8E97AE"/><rect x="-1200" y="${GY+150}" width="4400" height="600" fill="#30374F"/>`;
 for(let x=-1100;x<3200;x+=320)h+=`<rect x="${x}" y="${GY+380}" width="160" height="18" rx="6" fill="#C9CED8" opacity=".55"/>`;
 return h}
function lampsSVG(t){let h='';LAMPS.forEach((x,i)=>{const fl=.92+.08*Math.sin(t*13+i*3)*(RND2(Math.floor(t*8)+i)>.85?1:0);
 h+=`<rect x="${x-10}" y="${GY-620}" width="20" height="620" fill="#232838"/><path d="M${x} ${GY-620} q0 -60 70 -60" fill="none" stroke="#232838" stroke-width="16"/><path d="M${x+40} ${GY-690} h90 l-14 34 h-62z" fill="#232838"/><ellipse cx="${x+85}" cy="${GY-652}" rx="30" ry="12" fill="#FFF1B8" opacity="${fl}"/>`});return h}
function lightsScreen(t){let h='';/* ekran karışımı: ışık konileri, haleler, vitrin taşması */
 LAMPS.forEach((x,i)=>{const fl=.92+.08*Math.sin(t*13+i*3);h+=`<path d="M${x+60} ${GY-650} L${x+300} ${GY+60} L${x-130} ${GY+60} L${x+110} ${GY-650}Z" fill="url(#coneG)" opacity="${.55*fl}"/><circle cx="${x+85}" cy="${GY-650}" r="120" fill="url(#haloG)" opacity="${fl}"/><ellipse cx="${x+85}" cy="${GY+40}" rx="230" ry="40" fill="url(#haloG)" opacity=".55"/>`});
 const sx=SHOP-330;h+=`<rect x="${sx+20}" y="${GY-460}" width="420" height="340" rx="20" fill="url(#haloG)" opacity=".7"/><path d="M${sx+40} ${GY-140} L${sx+420} ${GY-140} L${sx+620} ${GY+160} L${sx-160} ${GY+160}Z" fill="url(#spillG)" opacity=".75"/>`;
 return h}
function puddles(t){let h='';const P=[[PUD,170],[-500,120],[1700,150]];P.forEach(([x,w],i)=>{h+=`<ellipse cx="${x}" cy="${GY+70}" rx="${w}" ry="22" fill="#3E4A6A" stroke="#7D88A3" stroke-width="4"/><ellipse cx="${x}" cy="${GY+70}" rx="${w*.8}" ry="16" fill="url(#pudG)" opacity=".8"/>`;
  for(let j=0;j<2;j++){const ph=((t*1.3+j*.5+i*.3)%1);h+=`<ellipse cx="${x+(RND2(Math.floor(t*1.3+j*.5)+i*9)-.5)*w}" cy="${GY+70}" rx="${8+ph*40}" ry="${2+ph*8}" fill="none" stroke="#C9D6F0" stroke-width="3" opacity="${.8*(1-ph)}"/>`}});return h}
function splashFX(t){if(!inR(t,SPL,SPL+1.3))return '';const u=(t-SPL)/1.3;let h='';
 for(let i=0;i<22;i++){const a=-Math.PI*(.1+.8*RND2(i)),v=420+RND2(i+5)*520;const x=PUD+Math.cos(a)*v*u*1.2,y=GY+60+Math.sin(a)*v*u+1400*u*u;if(y<GY+90)h+=`<ellipse cx="${x}" cy="${y}" rx="${10+RND2(i)*8}" ry="${14+RND2(i)*10}" fill="#9FD3FF" stroke="#2A3550" stroke-width="3" opacity="${1-u*.7}"/>`}
 h+=`<ellipse cx="${PUD}" cy="${GY+70}" rx="${60+u*260}" ry="${12+u*40}" fill="none" stroke="#C9E6FF" stroke-width="${8*(1-u)}"/>`;return h}
function rain(t,front){let h='';const n=front?70:140;const len=front?70:42,sp=front?2600:1900,w=front?4:2;
 for(let i=0;i<n;i++){const x0=RND2(i+(front?500:0))*1400-100;const ph=((t*sp/2000)+RND2(i*3+(front?7:1)))%1;const y=-100+ph*2100;const x=x0-ph*260;h+=`<line x1="${x}" y1="${y}" x2="${x-len*.18}" y2="${y+len}" stroke="#C9D6F0" stroke-width="${w}" opacity="${front?.55:.35}" stroke-linecap="round"/>`}return h}
function wetDrops(t,o){if(!inR(t,SPL,SPL+3.2))return '';const f=o.P;let h='';const k=1-ramp(t,SPL+2.4,SPL+3.2);
 for(let i=0;i<5;i++){const ph=((t*.8+i*.21)%1);const x=f.x+(i-2)*45*f.s;const y=f.y-(300-ph*260)*f.s;h+=`<path d="M${x} ${y-12} q9 14 0 20 q-9 -6 0 -20Z" fill="#9FD3FF" stroke="#1B1B1F" stroke-width="3" opacity="${k}"/>`}return h}
function fgSil(t){return `<path d="M-200 ${GY+520} Q100 ${GY+380} 300 ${GY+470} T800 ${GY+440} T1400 ${GY+500} V2200 H-200Z" fill="#141826"/>`+[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${-150+i*260}" y="${GY+330}" width="18" height="300" fill="#141826"/>`).join('')+`<rect x="-200" y="${GY+360}" width="2600" height="14" fill="#141826"/>`}
function word2(x,y,txt,k,col,rot,fs){return word(x,y,txt,k,col,rot,fs)}
function overlay(t,o){let h='';h+=word2(scr(PUD,t),GS-380,'ŞAP!',(t-SPL)/.9,'#9FD3FF',-6,130);h+=word2(o.D.x,o.D.y-260,'SİLK SİLK!',(t-FIS[1]+.1)/1,'#FFD98A',5,70);return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 $('L0').innerHTML=sky(t);$('L1').setAttribute('transform',layer(t,.25));if(!$('L1').dataset.done){$('L1').innerHTML=farCity();$('L1').dataset.done=1}
 $('L2').setAttribute('transform',layer(t,1));$('L2').innerHTML=midStreet(t)+lampsSVG(t)+puddles(t);
 $('LS').setAttribute('transform',layer(t,1));$('LS').innerHTML=lightsScreen(t);
 $('rainB').innerHTML=rain(t,false);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);drawDog(d);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/.9);$('shP').setAttribute('cy',GS+4);$('shT').setAttribute('rx',140*q.S/.74);$('shT').setAttribute('cy',GS+4);$('shT').style.display=o.T.air?'none':'';$('shD').setAttribute('cy',GS+4);$('shD').setAttribute('rx',70*o.D.s);
 $('slotD').style.display=o.D.vis?'':'none';
 /* sıcaklık: vitrine yaklaştıkça sıcak kenar ışığı */
 const warm=ramp(t,5.6,8.2);$('rimW').setAttribute('flood-opacity',(.25+warm*.6).toFixed(2));
 $('L3').setAttribute('transform',layer(t,1));$('L3').innerHTML=splashFX(t);
 $('rainF').innerHTML=rain(t,true)+wetDrops(t,o);
 $('FG').setAttribute('transform',layer(t,1.35));$('FG').innerHTML=fgSil(t);
 $('grade').setAttribute('opacity',(.32-warm*.12).toFixed(2));
 $('ttl').innerHTML=overlay(t,o);
 {const k=ramp(t,9.6,10.5);$('fade').setAttribute('opacity',k)}}
setupPofiTurn();setupPitirTurn();setupDog();render(0);
