/* ===================== TERSİNE SARMA KUMANDASI (atmosfer standardı) ===================== */
let TNOW=0,POSC=null;const END=D;
const wt=(lb,pre)=>{const l=L.find(x=>x.lbl===lb);if(!l)return 0;const w=l.w.find(x=>x[2].toLowerCase().replace(/[^a-zçğıöşü]/g,'').startsWith(pre));return w?w[0]:l.s};
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const GY=1500,GS=1460;
/* ---------- zaman ---------- */
const HOOK=[0,.6];
const RUNB=[S('T2')+.2,E('T2')];const CEIL=[E('T2')+.05,E('T2')+.85];
const PIN=[S('P1')-.2,S('P1')+1.0];const HIT=wt('P1','aaa')-.25;const MILK=[HIT+.05,HIT+.75];
const PRESS=E('B2')+.15;const CHAOS=[PRESS+.2,wt('B3','ters')+.7];
const WHACK=wt('B3','vurur')-.05;const NORM=WHACK+.35;const ZAP=E('B3')+.35;
const CRAWL=wt('P3','neden')-.1;
/* ---------- mekân (dünya x) ---------- */
const TABLE=1300,SOFA=[420,1000],WIN=[1000,1420],LAMP=230,PEND=1250,SHELF=[1720,2080];
/* ---------- yörüngeler: x, y(yükseklik) ---------- */
function track(k,t){let x=0,y=0,face=1,walk=0;
 if(k==='T'){if(t<HOOK[1]){const u=t/HOOK[1];x=lerp(1120,960,u);y=Math.sin(u*Math.PI)*120+lerp(160,0,u)}else x=960;
  if(inR(t,RUNB[0],RUNB[1])){x=lerp(960,780,ramp(t,RUNB[0],RUNB[1]));walk=1;face=1}
  if(t>=RUNB[1])x=780;
  if(inR(t,CEIL[0],CEIL[1])){const u=ramp(t,CEIL[0],CEIL[1]);x=lerp(780,720,u);y=Math.sin(u*Math.PI)*760}
  if(t>=CEIL[1])x=720;
  if(inR(t,HIT-.35,HIT)){const u=ramp(t,HIT-.35,HIT);x=lerp(720,600,u);y=Math.sin(u*Math.PI)*120}
  if(inR(t,HIT,HIT+.5)){const u=ramp(t,HIT,HIT+.5);x=lerp(600,760,easeOut(u));y=Math.sin(u*Math.PI)*90}
  if(t>=HIT+.5)x=760;
  if(inR(t,CHAOS[0],NORM)){y=Math.abs(Math.sin((t-CHAOS[0])*5))*110;x=760-Math.sin((t-CHAOS[0])*2.5)*40}}
 if(k==='P'){x=t<PIN[0]?-200:lerp(-200,440,easeOut(ramp(t,PIN[0],PIN[1])));walk=inR(t,PIN[0],PIN[1])?1:0;
  if(inR(t,HIT,HIT+.3))x-=Math.sin((t-HIT)/.3*Math.PI)*30;
  if(t>=CRAWL)x=440-lerp(0,300,ramp(t,CRAWL,END))}
 if(k==='B'){x=t<S('B1')-.4?2100:lerp(2000,1560,easeOut(ramp(t,S('B1')-.4,S('B1')+.8)));walk=inR(t,S('B1')-.4,S('B1')+.8)?1:0}
 if(k==='N'){x=TABLE+150;if(inR(t,CHAOS[0],NORM))y=Math.abs(Math.sin((t-CHAOS[0])*7))*30}
 if(k==='D'){x=TABLE-170;if(inR(t,CHAOS[0]+.6,NORM)){const ph=((t-CHAOS[0]-.6)%1.1)/1.1;y=Math.sin(Math.min(1,ph*1.6)*Math.PI)*200;x=TABLE-170+Math.sin((t-CHAOS[0])*1.7)*90}}
 if(k==='C'){x=SOFA[0]+260;y=225;if(t>=CHAOS[0]){const u=ramp(t,CHAOS[0],CHAOS[0]+.6);y=lerp(225,0,u)+Math.sin(u*Math.PI)*60;if(t>=CHAOS[0]+.6){const v=(t-CHAOS[0]-.6);x=SOFA[0]+260-Math.min(v,NORM-CHAOS[0]-.6)*170+Math.sin(v*2.2)*60}}}
 return {x,y,face,walk}}
/* ---------- kamera çekimleri ---------- */
const SH=[[0,1080,1.38,-40],[S('B1')-.45,1320,1.08,40],[S('T2')-.1,880,1.27,-30],[CEIL[0]-.05,760,0.99,0],[PIN[0],600,1.21,20],[S('P2')-.1,520,1.4,0],[S('B2')-.1,1480,1.32,0],[PRESS-.1,860,0.9,-20],
 [S('T3')+2.4,1150,1.13,30],[S('B3')-.1,1500,1.32,0],[ZAP-.25,980,0.9,0],[S('P3')-.1,'P',1.3,0],[S('B4')-.1,1520,1.38,0],[S('T4')-.1,'TP',1.08,0]];
function cam(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;const a=SH[i],t1=SH[i+1]?SH[i+1][0]:END;const u=easeIO(clamp((t-a[0])/Math.max(.6,t1-a[0])));
 let x=a[1];if(x==='P')x=track('P',t).x+80;if(x==='TP')x=(track('P',t).x+track('T',t).x)/2;
 return {x:x+a[3]*u,z:a[2]*(1+.05*u)}}
function scr(xw,yw,t){const c=cam(t);return [540+(xw-c.x)*c.z,GS-yw*c.z]}
const BASE={P:.66,T:.55,B:.6,D:.4,N:.55,C:.42};
function POS(t){const c=cam(t);const o={};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);let yb=w.y;if(w.walk&&yb<2)yb+=Math.abs(Math.sin(t*(k==='T'?11:8)))*16;
  const p=scr(w.x,yb,t);o[k]={x:p[0],y:p[1],b:p,s:c.z,gy:GS,air:w.y>4,walk:w.walk,vis:p[0]>-350&&p[0]<1430}}
 return o}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='TABLE')return scr(TABLE,150,TNOW);if(k==='CEIL')return [o.T.x,200];
 const f=o[k];if(!f)return [540,1050];const h={P:430,T:310,B:330,D:180,N:200,C:120}[k]*BASE[k]/.6;return [f.x,f.y-h*.6*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(inR(t,CHAOS[0],NORM)&&k!=='C')return k==='B'?'P':'C';
 if(inR(t,ZAP-.1,ZAP+.6)&&k!=='P')return 'P';
 if(k==='T'&&t>=S('T4')+.2)return 'CAM';if(k==='B'&&inR(t,S('B4')+.4,E('B4')+.3))return 'CAM';
 if(k==='T'&&t<HOOK[1]+.4)return 'TABLE';
 if(l){if(l.who===k)return k==='P'?'T':(k==='T'?(t<S('P1')?'B':'P'):'P');return l.who}
 return k==='P'?'T':'P'}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:BASE.P*f.s,px:f.x,py:f.y,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:.15};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'point',tg:[f.x+260*f.s,f.y-230*f.s],len:110},sweat=false;
 const tg=faceOf(o,lookFor('P',t));
 if(inR(t,HIT,HIT+1.2)){wide=true;closed='flat'}
 if(inR(t,S('P2'),E('P2'))){wide=true;brow=-10;closed='flat';sweat=true}
 if(inR(t,CHAOS[0],NORM)){wide=true;closed='flat'}
 if(inR(t,ZAP,ZAP+.6)){wide=true;c.rot=Math.sin(t*50)*4}
 if(inR(t,S('P3'),CRAWL)){closed='smile';brow=0;H={m:'up'}}
 if(t>=CRAWL){c.rot=24;H={m:'run'};wide=true;closed='flat';c.py+=Math.abs(Math.sin(t*6))*-10*f.s}
 if(t>=E('P2')&&t<S('P3')&&!inR(t,CHAOS[0],NORM))H={m:'rest'};
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:BASE.T*f.s,px:f.x,py:f.y,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:.2,glint:true};
 let eyes='open',wide=false,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(t<HOOK[1]+.2){wide=true;closed='flat';H={m:'up'};c.rot=-12}
 if(inR(t,S('T1'),E('T1'))){wide=true;closed='flat';H={m:'cup'}}
 if(inR(t,RUNB[0],RUNB[1])){H={m:'run'};c.rot=10;closed='flat';brow=-8}
 if(inR(t,CEIL[0],CEIL[1])){H={m:'up'};wide=true;c.sy=1.1;c.sx=.93}
 if(inR(t,HIT-.35,HIT+.5)){H={m:'up'};wide=true}
 if(inR(t,CHAOS[0],NORM)){H={m:'up'};closed='smile'}
 if(inR(t,S('T3'),E('T3'))){closed='smile';H={m:'point',tg:faceOf(o,t<wt('T3','dino')?'C':'N'),len:180}}
 if(t>=S('T4'))H={m:'cup'};
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid:0,brow,closed,H,alpha:1});return c}
/* ---------- FISTIK / MIRMIR ---------- */
function DS(t,o){const f=o.D;const S_=BASE.D*f.s;const ch=inR(t,CHAOS[0]+.6,NORM);
 const tg=faceOf(o,ch?'N':lookFor('D',t));const dx=tg[0]-f.x;
 return {S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(ch?18:9))*24,earL:0,earR:0,eyes:'open',pup:[clamp(dx/40,-11,11),-6],ps:1,mouth:ch?'O':'pant'}}
function CS(t,o){const f=o.C;const sleep=t<CHAOS[0];const sk=inR(t,CHAOS[0]+.6,NORM);
 return {x:f.x,y:f.y,sc:BASE.C*f.s,pose:sleep?'loaf':'sit',yaw:sk?-.4:0,tilt:sk?Math.sin(t*6)*12:0,eyes:sleep?'closed':(t>=NORM?'open':'open'),look:[0,4],mouth:'w',tail:Math.sin(t*(sk?10:2))*18,crown:false,lid:t>=NORM?.45:0,sy:1+.02*Math.sin(t*2)}}
/* ---------- BIDIK + kumanda ---------- */
function remoteSVG(t){const smoke=[0,1,2].map(i=>{const ph=((t*.7+i*.33)%1);return `<circle cx="${30+Math.sin(t*3+i)*10}" cy="${-130-ph*120}" r="${14+ph*18}" fill="#C9CED8" opacity="${.5*(1-ph)}"/>`}).join('');
 const blink=Math.sin(t*9)>0;return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round">${smoke}<line x1="40" y1="-60" x2="70" y2="-150" stroke-width="7"/><circle cx="70" cy="-150" r="10" fill="${blink?'#FF3B5C':'#7A1A2A'}"/><rect x="-60" y="-70" width="140" height="80" rx="16" fill="#5A6070"/><circle cx="-20" cy="-30" r="22" fill="#FF3B30"/><rect x="20" y="-46" width="40" height="12" rx="5" fill="#9BE15D"/><rect x="20" y="-24" width="40" height="12" rx="5" fill="#FFD23F"/></g>`}
function BS(t,o){const f=o.B;const s=BASE.B*f.s;const tk=amp('B',t);
 const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];let look=[0,0];{const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-110,-100,-150],[60,-95,150]];let mouth='smile',worry=false,wide=false,front=true,rot=0;
 let remote=`<g transform="translate(-40 -110)">${remoteSVG(t)}</g>`;
 if(inR(t,PRESS-.15,PRESS+.15))hands=[[-110,-100,-150],[-60,-140,150]];
 if(inR(t,CHAOS[0],NORM)){wide=true;mouth='wavy';worry=true}
 if(inR(t,WHACK-.5,WHACK+.3)){const u=ramp(t,WHACK-.5,WHACK);remote=`<g transform="translate(-40 ${-110-Math.sin(u*Math.PI)*60}) rotate(${180*u})">${remoteSVG(t)}</g>`;hands=[[-120,-110-Math.sin(u*Math.PI)*60,-150],[150,-200+u*90,150]]}
 if(inR(t,S('B4')+.3,E('B4')+.4)){hands=[[-110,-100,-150],[40,-300,150]];mouth='smile'}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11&&!wide)eyes='blink'}
 const st={look,eyes,wide,brow:wide?-10:0,worry,amp:tk,mouth,prop:t*3,hands,sweat:inR(t,CHAOS[0],NORM),front,held:remote};
 return {x:f.x,y:f.y,s,svg:bidikSVG(st)}}
/* ---------- DİNO ---------- */
function NS_(t,o){const f=o.N;const s=BASE.N*f.s;const ch=inR(t,CHAOS[0],NORM);const sp=ch&&((t-CHAOS[0])%.55)<.18;
 const tg=faceOf(o,ch?'CAM':(t<CHAOS[0]?'TABLE':lookFor('N',t)));const st={eyes:t>=NORM&&t<ZAP?'happy':'open',look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:sp?'open':(t<CHAOS[0]?(Math.sin(t*8)>0?'open':'smile'):'smile'),flash:false,arm:ch?-60:-30,tail:Math.sin(t*6)*12,rot:sp?-10:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- SET (iç mekân, akşam) ---------- */
function room(t){const K=INK;let h='';
 h+=`<rect x="-800" y="-900" width="4000" height="${GY+900}" fill="url(#wallG)"/><rect x="-800" y="-900" width="4000" height="960" fill="#232A44"/><rect x="-800" y="40" width="4000" height="24" fill="#56658A"/>`;
 h+=`<rect x="-800" y="${GY-420}" width="4000" height="420" fill="#3A4560"/>`;for(let x=-760;x<3200;x+=240)h+=`<rect x="${x}" y="${GY-380}" width="200" height="330" rx="10" fill="none" stroke="#2C3550" stroke-width="8"/>`;
 h+=`<rect x="-800" y="${GY-430}" width="4000" height="20" fill="#56658A"/><rect x="-800" y="${GY-40}" width="4000" height="40" fill="#2A3148"/>`;
 /* pencere */
 h+=`<rect x="${WIN[0]}" y="420" width="${WIN[1]-WIN[0]}" height="560" rx="12" fill="url(#nightG)" stroke="#2A2F45" stroke-width="16"/>`;
 for(let i=0;i<7;i++){const x=WIN[0]+30+i*58;const hh=120+RND2(i)*200;h+=`<rect x="${x}" y="${980-hh}" width="50" height="${hh}" fill="#1E2540"/>`;for(let r=0;r<hh/40;r++)if(RND2(i*7+r)>.6)h+=`<rect x="${x+14}" y="${990-hh+r*40}" width="10" height="14" fill="#FFD27A" opacity=".7"/>`}
 h+=`<circle cx="${WIN[1]-90}" cy="520" r="44" fill="#FFF3C4"/><circle cx="${WIN[1]-74}" cy="508" r="40" fill="url(#nightG)"/>`;
 h+=`<line x1="${(WIN[0]+WIN[1])/2}" y1="420" x2="${(WIN[0]+WIN[1])/2}" y2="980" stroke="#2A2F45" stroke-width="14"/><line x1="${WIN[0]}" y1="680" x2="${WIN[1]}" y2="680" stroke="#2A2F45" stroke-width="14"/>`;
 h+=`<path d="M${WIN[0]-70} 380 Q${WIN[0]-40} 700 ${WIN[0]-90} 1020 L${WIN[0]+20} 1020 Q${WIN[0]+40} 700 ${WIN[0]+30} 380Z" fill="#8A3F4E" stroke="${K}" stroke-width="6"/><path d="M${WIN[1]+70} 380 Q${WIN[1]+40} 700 ${WIN[1]+90} 1020 L${WIN[1]-20} 1020 Q${WIN[1]-40} 700 ${WIN[1]-30} 380Z" fill="#8A3F4E" stroke="${K}" stroke-width="6"/><rect x="${WIN[0]-100}" y="360" width="${WIN[1]-WIN[0]+200}" height="26" rx="12" fill="#5A3A2E"/>`;
 /* tablolar */
 h+=`<rect x="140" y="560" width="200" height="250" rx="8" fill="#C28B3C" stroke="${K}" stroke-width="7"/><rect x="164" y="584" width="152" height="202" fill="#5FE3CF"/><circle cx="240" cy="680" r="52" fill="#3EC7B6" stroke="${K}" stroke-width="6"/><circle cx="222" cy="670" r="8" fill="${K}"/><circle cx="258" cy="670" r="8" fill="${K}"/>`;
 h+=`<rect x="560" y="620" width="260" height="190" rx="8" fill="#C28B3C" stroke="${K}" stroke-width="7"/><rect x="582" y="642" width="216" height="146" fill="#FF9EC4"/><path d="M582 760 L650 700 L700 740 L760 680 L798 720 V788 H582Z" fill="#B85C8A"/>`;
 /* kanepe */
 h+=`<g stroke="${K}" stroke-width="9" stroke-linejoin="round"><rect x="${SOFA[0]}" y="${GY-420}" width="${SOFA[1]-SOFA[0]}" height="200" rx="40" fill="#C2564A"/><rect x="${SOFA[0]-40}" y="${GY-260}" width="${SOFA[1]-SOFA[0]+80}" height="150" rx="34" fill="#D4685A"/><rect x="${SOFA[0]-70}" y="${GY-330}" width="90" height="240" rx="36" fill="#B24A40"/><rect x="${SOFA[1]-20}" y="${GY-330}" width="90" height="240" rx="36" fill="#B24A40"/><rect x="${SOFA[0]+20}" y="${GY-110}" width="26" height="80" fill="#5A3A2E"/><rect x="${SOFA[1]-46}" y="${GY-110}" width="26" height="80" fill="#5A3A2E"/><rect x="${SOFA[0]+40}" y="${GY-330}" width="160" height="110" rx="30" fill="#FFD27A"/></g>`;
 /* raf */
 h+=`<g stroke="${K}" stroke-width="8"><rect x="${SHELF[0]}" y="${GY-900}" width="${SHELF[1]-SHELF[0]}" height="860" rx="10" fill="#6B4430"/>${[0,1,2,3].map(i=>`<rect x="${SHELF[0]+20}" y="${GY-880+i*210}" width="${SHELF[1]-SHELF[0]-40}" height="190" fill="#4A2E20"/>`).join('')}</g>`;
 for(let r=0;r<3;r++)for(let i=0;i<7;i++){if(RND2(r*9+i)<.25)continue;const c=['#E8574A','#5BC0FF','#FFD23F','#9BE15D','#C9A8FF'][Math.floor(RND2(r*5+i*3)*5)];const hh=110+RND2(i+r)*60;h+=`<rect x="${SHELF[0]+30+i*44}" y="${GY-880+r*210+190-hh}" width="38" height="${hh}" rx="4" fill="${c}" stroke="${K}" stroke-width="5"/>`}
 h+=`<g stroke="${K}" stroke-width="6"><path d="M${SHELF[0]+120} ${GY-250} q-40 -90 -10 -150 M${SHELF[0]+140} ${GY-250} q30 -100 70 -120 M${SHELF[0]+130} ${GY-250} q0 -110 10 -170" fill="none" stroke="#4CAF50" stroke-width="16"/><rect x="${SHELF[0]+90}" y="${GY-260}" width="80" height="70" rx="10" fill="#E07A3C"/></g>`;
 /* ayaklı lamba */
 h+=`<g stroke="${K}" stroke-width="8"><rect x="${LAMP-8}" y="${GY-760}" width="16" height="740" fill="#2A2F45"/><ellipse cx="${LAMP}" cy="${GY-20}" rx="70" ry="18" fill="#2A2F45"/><path d="M${LAMP-90} ${GY-760} L${LAMP+90} ${GY-760} L${LAMP+60} ${GY-900} L${LAMP-60} ${GY-900}Z" fill="#FFE3A0"/></g>`;
 /* sarkıt lamba */
 h+=`<line x1="${PEND}" y1="0" x2="${PEND}" y2="300" stroke="#2A2F45" stroke-width="10"/><path d="M${PEND-110} 380 Q${PEND} 260 ${PEND+110} 380Z" fill="#E8574A" stroke="${K}" stroke-width="8"/><ellipse cx="${PEND}" cy="382" rx="40" ry="14" fill="#FFF3C4"/>`;
 /* zemin */
 h+=`<rect x="-800" y="${GY}" width="4000" height="700" fill="url(#floorG)"/>`;for(let y=GY+40,i=0;y<GY+700;y+=46+i*6,i++)h+=`<line x1="-800" y1="${y}" x2="3200" y2="${y}" stroke="#4A2E20" stroke-width="5" opacity=".6"/>`;
 h+=`<ellipse cx="${TABLE-100}" cy="${GY+60}" rx="700" ry="70" fill="#7A3F5E" opacity=".9"/><ellipse cx="${TABLE-100}" cy="${GY+60}" rx="620" ry="52" fill="none" stroke="#FFD27A" stroke-width="6" opacity=".6"/>`;
 return h}
function tableSVG(t){const K=INK;let h=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round"><rect x="${TABLE-180}" y="${GY-150}" width="360" height="34" rx="10" fill="#8A5A3A"/><rect x="${TABLE-160}" y="${GY-118}" width="26" height="118" fill="#6B4430"/><rect x="${TABLE+134}" y="${GY-118}" width="26" height="118" fill="#6B4430"/>`;
 /* pizza kutusu */
 const lid=t<HOOK[1]-.05?Math.max(0,1-t/.5)*60:0;h+=`<rect x="${TABLE-160}" y="${GY-196}" width="170" height="46" fill="#E8C48A"/><path d="M${TABLE-160} ${GY-196} L${TABLE+10} ${GY-196} L${TABLE+10-Math.cos(lid*Math.PI/180)*0} ${GY-196}" fill="none"/><g transform="rotate(${-lid} ${TABLE-160} ${GY-196})"><rect x="${TABLE-160}" y="${GY-206}" width="170" height="12" fill="#F2D49E"/></g><text x="${TABLE-75}" y="${GY-164}" font-size="22" text-anchor="middle" fill="#B0182E" stroke="none">PİZZA</text>`;
 /* kurabiye tabağı */
 h+=`<ellipse cx="${TABLE+90}" cy="${GY-154}" rx="70" ry="14" fill="#F2F2F6"/>`;const left=inR(t,CHAOS[0],NORM)?Math.max(0,4-Math.floor((t-CHAOS[0])/.55)):4;for(let i=0;i<left;i++)h+=`<circle cx="${TABLE+50+i*26}" cy="${GY-166}" r="15" fill="#C9813A"/>`;
 return h+'</g>'}
/* uçan pizza, kurabiye, süt */
function props(t,o,p){let h='';
 if(t<HOOK[1]){const u=easeIn(t/HOOK[1]);const m=toW(TS(t,o),[400,470]);const box=scr(TABLE-75,180,t);const x=lerp(m[0],box[0],u),y=lerp(m[1],box[1],u)-Math.sin(u*Math.PI)*80;
  h+=`<g transform="translate(${x} ${y}) rotate(${-u*300}) scale(${o.T.s})"><path d="M0 -40 L42 34 Q0 46 -42 34Z" fill="#FFD27A" stroke="${INK}" stroke-width="7"/><circle cx="-6" cy="10" r="9" fill="#E8574A"/><circle cx="14" cy="22" r="8" fill="#E8574A"/></g>`}
 if(inR(t,CHAOS[0],NORM)){const N=o.N;for(let i=0;i<6;i++){const t0=CHAOS[0]+.15+i*.55;if(t<t0||t>t0+1.4)continue;const u=(t-t0)/1.4;const mx=N.x,my=N.y-180*N.s*BASE.N/.55;const x=mx-u*(220+i*30)*N.s,y=my-Math.sin(Math.min(u*1.3,1)*Math.PI)*380*N.s+u*u*200*N.s;h+=`<circle cx="${x}" cy="${y}" r="${15*N.s}" fill="#C9813A" stroke="${INK}" stroke-width="${5*N.s}"/>`}}
 /* süt bardağı Pofi'nin sağ elinde */
 if(t>=PIN[0]&&t<CRAWL){const hx=+$('PhandR').getAttribute('cx'),hy=+$('PhandR').getAttribute('cy');const s=o.P.s*.9;let sp='';
  if(inR(t,MILK[0],MILK[1])){const u=(t-MILK[0])/(MILK[1]-MILK[0]);const up=u<.5?u*2:(1-u)*2;for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.25;sp+=`<ellipse cx="${Math.cos(a)*up*120}" cy="${-70+Math.sin(a)*up*160}" rx="14" ry="18" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`}sp+=`<path d="M-30 -70 Q0 ${-70-up*160} 30 -70Z" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`}
  const lvl=inR(t,MILK[0],MILK[1])?.3+.6*Math.abs(((t-MILK[0])/(MILK[1]-MILK[0]))-.5)*2:.85;
  h+=`<g transform="translate(${hx+10*s} ${hy-10*s}) scale(${s})">${sp}<path d="M-34 -70 L34 -70 L28 20 L-28 20Z" fill="#DDEFFF" opacity=".55" stroke="${INK}" stroke-width="6"/><path d="M${-34+6*(1-lvl)} ${20-90*lvl} L${34-6*(1-lvl)} ${20-90*lvl} L28 20 L-28 20Z" fill="#FFFFFF"/></g>`}
 /* süt bıyığı */
 if(t>=MILK[1]-.1&&o.P.vis){const m=toW(p,[405+(p.yaw||0)*80,455]);const s=p.S;h+=`<g transform="translate(${m[0]} ${m[1]}) rotate(${p.rot}) scale(${s})"><path d="M-110 0 Q-80 -40 -20 -18 Q0 -34 20 -18 Q80 -40 110 0 Q80 26 40 8 Q0 30 -40 8 Q-80 26 -110 0Z" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/></g>`}
 return h}
/* ışık katmanı (screen) */
function lights(t){let h='';const fl=.95+.05*Math.sin(t*11);
 h+=`<path d="M${LAMP-70} ${GY-770} L${LAMP+70} ${GY-770} L${LAMP+330} ${GY+40} L${LAMP-330} ${GY+40}Z" fill="url(#coneG)" opacity="${.45*fl}"/><circle cx="${LAMP}" cy="${GY-830}" r="200" fill="url(#haloG)" opacity="${fl}"/><ellipse cx="${LAMP}" cy="${GY+40}" rx="320" ry="60" fill="url(#haloG)" opacity=".6"/>`;
 h+=`<path d="M${PEND-90} 385 L${PEND+90} 385 L${PEND+420} ${GY+40} L${PEND-420} ${GY+40}Z" fill="url(#coneG)" opacity="${.4*fl}"/><circle cx="${PEND}" cy="380" r="220" fill="url(#haloG)" opacity="${fl}"/><ellipse cx="${PEND}" cy="${GY+50}" rx="420" ry="70" fill="url(#haloG)" opacity=".55"/>`;
 h+=`<rect x="${WIN[0]}" y="420" width="${WIN[1]-WIN[0]}" height="560" fill="url(#moonG)" opacity=".5"/>`;
 /* toz zerreleri */
 for(let i=0;i<26;i++){const cx=i<13?LAMP:PEND;const ph=((t*.08+RND2(i))%1);const x=cx+(RND2(i+3)-.5)*500+Math.sin(t*.7+i)*30;const y=GY-100-ph*900;h+=`<circle cx="${x}" cy="${y}" r="${2+RND2(i)*3}" fill="#FFF3C4" opacity="${.6*Math.sin(ph*Math.PI)}"/>`}
 /* kumanda ışınları */
 if(inR(t,PRESS,PRESS+1.2)){const b=track('B',t);const u=(t-PRESS)/1.2;for(let i=0;i<3;i++){const r=(u*1400+i*220)%1400;h+=`<circle cx="${b.x-80}" cy="${GY-180}" r="${r}" fill="none" stroke="#FF6AD5" stroke-width="${30*(1-r/1400)}" opacity="${.7*(1-r/1400)}"/>`}}
 if(inR(t,ZAP,ZAP+.6)){const b=track('B',t),p=track('P',t);const u=(t-ZAP)/.6;h+=`<line x1="${b.x-80}" y1="${GY-270}" x2="${lerp(b.x-80,p.x,Math.min(1,u*3))}" y2="${lerp(GY-270,GY-200,Math.min(1,u*3))}" stroke="#FF6AD5" stroke-width="40" stroke-linecap="round" opacity="${1-u*.5}"/>${u>.33?`<circle cx="${p.x}" cy="${GY-200}" r="${200*(u-.33)*2}" fill="#FF6AD5" opacity="${.8*(1-u)}"/>`:''}`}
 return h}
function fgSil(t){return `<g fill="#120E18"><path d="M-260 1950 Q-200 1500 -120 1300 Q-60 1500 -90 1950Z"/><path d="M-160 1950 Q-60 1450 60 1340 Q40 1600 -20 1950Z"/><path d="M-60 1950 Q0 1650 120 1560 Q110 1800 60 1950Z"/></g>`}
function overlay(t,o){let h='';
 h+=word(540,620,'VUUUP!',t/0.9,'#FF6AD5',-6,120);
 h+=word(o.T.x,400,'BOİNG!',(t-CEIL[0]-.3)/0.8,'#FFE14D',6,110);
 h+=word(540,640,'ŞAPŞ!',(t-HIT)/0.9,'#FFFFFF',-5,120);
 h+=word(540,600,'BİİİP!',(t-PRESS)/0.9,'#FF6AD5',5,120);
 h+=word(540,620,'POF!',(t-WHACK)/0.8,'#FFE14D',-6,130);
 h+=word(540,620,'ZAP!',(t-ZAP)/0.8,'#FF6AD5',5,140);
 if(inR(t,CHAOS[0]+.3,NORM)){const C=o.C;h+=word(clamp(C.x,180,900),C.y+90,'MİYAAAV!',((t-CHAOS[0]-.3)%2)/2,'#D9C7FF',-4,70)}
 {const a=wt('T4','yorumlara');if(t>=a){const k=back(ramp(t,a,a+.4));h+=`<g transform="translate(540 1690) scale(${k})"><rect x="-420" y="-56" width="840" height="108" rx="54" fill="#FF3B5C" stroke="${INK}" stroke-width="8"/><text y="18" font-size="46" text-anchor="middle" fill="#FFF">YENİ TUŞ NE YAPSIN? YAZ!</text></g>`}}
 return h}
/* ---------- çizim ---------- */
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;const c=cam(t);
 const LT=`translate(${540-c.x*c.z} ${GS-GY*c.z}) scale(${c.z})`;
 $('L2').setAttribute('transform',LT);$('L2').innerHTML=room(t);
 $('LT').setAttribute('transform',LT);$('LT').innerHTML=tableSVG(t);
 $('LS').setAttribute('transform',LT);$('LS').innerHTML=lights(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),cs=CS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);drawDog(d);drawCat(t,cs);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/.9);$('shP').setAttribute('cy',GS+4);$('shP').setAttribute('cx',o.P.x);$('shT').setAttribute('rx',140*q.S/.74);$('shT').setAttribute('cy',GS+4);$('shT').style.display=o.T.air?'none':'';$('shD').setAttribute('cy',GS+4);$('shD').setAttribute('rx',70*o.D.s);$('shD').style.display=o.D.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${GS+4}" rx="${150*b.s}" ry="${20*b.s}" fill="#0A0C18" opacity=".45"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${GS+4}" rx="${90*n.s}" ry="${14*n.s}" fill="#0A0C18" opacity=".45"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 for(const [k,id] of [['P','slotP'],['T','slotT'],['D','slotD'],['C','slotC'],['B','slotB'],['N','slotN']])$(id).style.display=o[k].vis?'':'none';
 $('PR').innerHTML=props(t,o,p);
 {const sc=$('stageChars');if(t>=CHAOS[0])sc.appendChild($('slotC'));else sc.insertBefore($('slotC'),sc.firstChild)}
 const warm=.35+.25*Math.sin(t*.3);$('rimW').setAttribute('flood-opacity',warm.toFixed(2));
 $('FG').setAttribute('transform',`translate(${540-c.x*c.z*1.3} ${GS-GY*c.z}) scale(${c.z})`);$('FG').innerHTML=fgSil(t);
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.5,END));
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
