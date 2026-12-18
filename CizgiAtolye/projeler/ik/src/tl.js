/* ===================== TELEFONUN İÇİNDE (cam + arayüz, renkli mutfak) ===================== */
let TNOW=0,POSC=null;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const GY=1500;const gsOf=z=>Math.min(1765,1650+(z-1)*170);const PS_=.9,TS_=.74;
const OVEN=[330,590],OVC=460,OVH=360,TBL=[920,1300],TCX=1110,TH=150,PEND=1100,WIN=[600,960],FRIDGE=[2080,2380];
const DOOR1=[1e9,1e9],DOOR2=[1e9,1e9],SHK=1e9,BURST=1e9;
const XP=790,XT=1340,XD=1760,XN=1900,XB=200,XC=2010,CY=330;
/* ---------- zaman ---------- */
const KN=[.2,.5,.8];const UIR=wt0('P2','telefonun');
function wt0(lb,pre){const l=L.find(x=>x.lbl===lb);const w=l.w.find(x=>x[2].toLowerCase().replace(/[^a-zçğıöşü]/g,'').startsWith(pre));return w?w[0]:l.s}
const LICK=E('P2')+.15,FOG=LICK+.6,CLAW=FOG+.55;
const PULL=[E('T2')-.1,E('T2')+.45],FF=[E('T2')+.45,S('P3')-.1];
const ZIN=[E('B1')+.05,E('B1')+.55],ZOUT=[E('B1')+.8,E('B1')+1.3],ZBACK=[E('B1')+1.55,S('T3')-.05];
const PRESS=E('T3')+.1,HEARTS=[PRESS,PRESS+1.8],CRACK=PRESS+.9;
const REW=[E('P4')+.25,END];
/* ---------- yörüngeler ---------- */
function ffj(t,k){if(!inR(t,FF[0],FF[1]))return 0;const u=t-FF[0];return Math.sin(u*(k==='P'?26:k==='T'?31:23))*({P:110,T:80,B:90,D:120,N:100,C:0}[k])}
function track(k,t){let x={P:XP,T:XT,B:XB,D:XD,N:XN,C:XC}[k],y=k==='C'?CY:0;x+=ffj(t,k);
 if(k==='T'&&inR(t,PRESS-.5,PRESS))y+=Math.sin(ramp(t,PRESS-.5,PRESS)*Math.PI)*60;
 if(inR(t,FF[0],FF[1])&&k!=='C')y+=Math.abs(Math.sin((t-FF[0])*28))*30;
 if(inR(t,CRACK,CRACK+.4)&&k!=='C')y+=Math.sin(ramp(t,CRACK,CRACK+.4)*Math.PI)*50;
 return {x,y,walk:0}}
/* ---------- kamera ---------- */
const SH=[[0,XT,3.0,1650],[S('T1')+.7,XT,2.2],[S('P1')-.1,1100,1.18],[UIR-.2,1100,1.08],[LICK-.25,1840,1.75],[S('T2')-.15,XT,1.9],[FF[0],1060,.9],[S('P3')-.1,795,1.9],
 [S('B1')-.15,300,1.6],[ZIN[0],XB,4.5,1680],[ZOUT[0],1100,.55],[ZBACK[0],1100,1.18],[S('T3')-.1,XT,1.9],[CRACK+.5,1100,1.18],[S('P4')+.1,800,1.9]];
function cam0(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;const a=SH[i],p=SH[Math.max(0,i-1)];
 const dur=(a[0]===ZIN[0]||a[0]===ZOUT[0])?.35:.45;const k=i===0?1:easeIO(clamp((t-a[0])/dur));
 let x=lerp(p[1],a[1],k),z=lerp(p[2],a[2],k);const gp=p[3]!==undefined?p[3]:gsOf(p[2]),ga=a[3]!==undefined?a[3]:gsOf(a[2]);
 const hold=SH[i+1]?SH[i+1][0]-a[0]:3;const zz=1+.025*clamp((t-a[0]-.45)/Math.max(1,hold));
 return {x,z:z*zz,gs:lerp(gp,ga,k)}}
function shake(t){let s=0;for(const k of KN)s+=B(t,k,8,50,9);s+=B(t,CRACK,22,40,5);s+=B(t,PRESS,8,40,8);return s}
function cam(t){const c=cam0(t);const s=shake(t);return {x:c.x+Math.sin(t*61)*s/c.z,z:c.z,gs:c.gs+Math.cos(t*53)*s}}
function scr(xw,yw,t){const c=cam(t);return [540+(xw-c.x)*c.z,c.gs-yw*c.z]}
const BASE={P:.66,T:.55,B:.6,D:.4,N:.55,C:.42};
function POS(t){const c=cam(t);const o={t};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);const p=scr(w.x,w.y,t);o[k]={x:p[0],y:p[1],b:p,s:c.z,gy:c.gs,air:w.y>4,walk:0,vis:p[0]>-450&&p[0]<1530}}
 return o}
const UIX=975,HEARTY=1380;
function faceOf(o,k){if(Array.isArray(k))return k;const t=o&&o.t!==undefined?o.t:TNOW;
 if(k==='CAM')return [540,800];if(k==='GLASS')return [540,1100];if(k==='BAR')return [lerp(330,760,ramp(t,PULL[0],PULL[1])),1850];if(k==='HEART')return [UIX,HEARTY];
 const f=o[k];if(!f)return [540,1050];const h={P:430,T:310,B:330,D:180,N:200,C:120}[k]*BASE[k]/.6;return [f.x,f.y-h*.6*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(t<S('P1'))return k==='T'?'CAM':'T';
 if(inR(t,UIR,LICK)&&k!=='T')return 'CAM';
 if(inR(t,S('T2'),PULL[1]))return k==='T'?'BAR':'T';
 if(inR(t,FF[0],FF[1]))return 'CAM';
 if(inR(t,ZIN[0],ZBACK[1]))return 'CAM';
 if(inR(t,S('T3'),CRACK+.3))return 'HEART';
 if(inR(t,CRACK,S('P4')))return 'GLASS';
 if(k==='D'||k==='N'||k==='C')return 'CAM';
 if(l){if(l.who===k)return k==='P'?'T':(k==='B'?'P':'P');return l.who}
 return k==='P'?'T':'P'}
/* ---------- karakterler ---------- */
function PS(t,o){const f=o.P;const c={S:BASE.P*f.s,px:f.x,py:f.y,rot:inR(t,FF[0],FF[1])?Math.sin(t*30)*10:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:.1};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'},sweat=false;const tg=faceOf(o,lookFor('P',t));
 if(inR(t,S('P1'),E('P1')))H={m:'point',tg:'T'};
 if(inR(t,S('P2'),E('P2')+.6)){wide=true;closed='flat';H={m:'head'}}
 if(inR(t,FF[0],FF[1])){wide=true;closed='flat';H={m:'up'}}
 if(inR(t,S('P3'),E('P3'))){H={m:'point',tg:'T'};brow=-10;sweat=true;wide=true}
 if(inR(t,ZOUT[0],ZBACK[1])){wide=true;closed='flat';H={m:'up'}}
 if(inR(t,CRACK,S('P4'))){wide=true;closed='flat';H={m:'hide'}}
 if(inR(t,S('P4'),END)){closed='sad';lid=.3;H={m:'shrug'}}
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat});return c}
function TS(t,o){const f=o.T;const c={S:BASE.T*f.s,px:f.x,py:f.y,rot:Math.sin(t*1.3)*1.2+(inR(t,FF[0],FF[1])?Math.sin(t*34)*14:0),sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',wide=false,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('T',t));
 if(t<S('T1')+.2){H={m:'reach',tg:[600,1080],len:360};for(const k of KN){const u=ramp(t,k-.12,k+.12);if(u>0&&u<1){c.sx=1+.08*Math.sin(u*Math.PI);c.sy=1-.06*Math.sin(u*Math.PI)}}}
 if(inR(t,S('T1')+.2,E('T1')))H={m:'wave'};
 if(inR(t,S('T2'),PULL[1]))H={m:'reach',tg:'BAR',len:380};
 if(inR(t,FF[0],FF[1])){wide=true;closed='flat';H={m:'up'}}
 if(inR(t,S('T3'),PRESS+.3))H={m:'reach',tg:'HEART',len:640};
 if(inR(t,CRACK,S('P4'))){wide=true;closed='flat';H={m:'hide'}}
 if(t>=S('P4'))H={m:'shrug'};
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid:0,brow,closed,H,alpha:1});return c}
function DS(t,o){const f=o.D;const S_=BASE.D*f.s;const tg=faceOf(o,lookFor('D',t));const dx=tg[0]-f.x;const lk=inR(t,LICK,LICK+.5);
 return {S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw:clamp(dx/700,-1,1)*.3,tail:Math.sin(t*12)*24,earL:0,earR:0,eyes:lk?'happy':'open',pup:[clamp(dx/40,-11,11),-6],ps:1,mouth:lk?'open':'pant'}}
function CS(t,o){const f=o.C;const cl=inR(t,CLAW-.1,CLAW+.4);
 return {x:f.x,y:f.y,sc:BASE.C*f.s,pose:'sit',yaw:0,tilt:cl?-10:0,eyes:'open',look:[0,4],mouth:cl?'meow':'w',tail:Math.sin(t*2)*18,crown:false,lid:0,sy:1,paw:cl}}
function BS(t,o){const f=o.B;const s=BASE.B*f.s;const tk=amp('B',t);
 const tg=faceOf(o,lookFor('B',t));const ex=[f.x,f.y-262*s];let look=[0,0];{const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-110,-100,-150],[60,-95,150]];let mouth='smile',wide=false;
 if(inR(t,E('B1')-.6,ZBACK[0])){const u=Math.abs(Math.sin((t-E('B1'))*4));hands=[[-130-u*60,-160,-150],[130+u*60,-160,150]];wide=true}
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11&&!wide)eyes='blink'}
 return {x:f.x,y:f.y,s,svg:bidikSVG({look,eyes,wide,brow:0,worry:false,amp:tk,mouth,prop:t*(inR(t,FF[0],FF[1])?12:3),hands,sweat:false,front:true,held:''})}}
function NS_(t,o){const f=o.N;const s=BASE.N*f.s;const fg=inR(t,FOG-.2,FOG+.5);const tg=faceOf(o,lookFor('N',t));
 return {x:f.x,y:f.y,s,svg:dinoSVG({eyes:'open',look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:fg?'open':'smile',flash:false,arm:-30,tail:Math.sin(t*6)*12,rot:0})}}
/* ---------- masa (pizza) ---------- */
function tableSVG(t){const K=INK;const x0=TBL[0],x1=TBL[1],ty=GY-TH;let h=`<g stroke="${K}" stroke-width="8" stroke-linejoin="round">`;
 h+=`<rect x="${x0+24}" y="${ty+20}" width="26" height="${TH-20}" fill="#6B4430"/><rect x="${x1-50}" y="${ty+20}" width="26" height="${TH-20}" fill="#6B4430"/>`;
 h+=`<path d="M${x0+20} ${ty-60} L${x1-20} ${ty-60} L${x1} ${ty} L${x0} ${ty}Z" fill="#F4F0E6"/><path d="M${x0} ${ty} L${x1} ${ty} L${x1-6} ${ty+40} Q${TCX} ${ty+52} ${x0+6} ${ty+40}Z" fill="#E8574A"/>`;
 for(let i=0;i<6;i++)h+=`<path d="M${x0+30+i*75} ${ty+6} l0 36" stroke="#F4F0E6" stroke-width="16" opacity=".8"/>`;
 h+=`<ellipse cx="${TCX}" cy="${ty-30}" rx="130" ry="26" fill="#E7B36A"/><ellipse cx="${TCX}" cy="${ty-34}" rx="112" ry="20" fill="#E8463A" stroke-width="5"/>`;
 for(let i=0;i<9;i++)h+=`<circle cx="${TCX-80+RND2(i)*160}" cy="${ty-36+(RND2(i+4)-.5)*20}" r="7" fill="${i%3?'#FFD84A':'#C93C32'}" stroke-width="3"/>`;
 h+=`<rect x="${x1-110}" y="${ty-80}" width="60" height="70" rx="10" fill="#FFF"/><rect x="${x1-104}" y="${ty-50}" width="48" height="36" rx="6" fill="#FFB052" stroke="none"/>`;
 return h+'</g>'}
/* ---------- telefon arayüzü (ekran sabit) ---------- */
function heartP(s,fill){return `<path d="M0 ${28*s} C${-60*s} ${-14*s} ${-30*s} ${-52*s} 0 ${-24*s} C${30*s} ${-52*s} ${60*s} ${-14*s} 0 ${28*s}Z" fill="${fill}" stroke="${INK}" stroke-width="${6*s/1.4}"/>`}
function ui(T,t){const a=T>=REW[0]?1:ramp(t,UIR,UIR+.4);if(a<=0)return '';let h=`<g opacity="${a}">`;
 const pr=heartPress(t);const liked=t>=PRESS;const sc=1+.35*Math.sin(clamp((t-PRESS)/.3)*Math.PI);
 h+=`<g transform="translate(${UIX} ${HEARTY}) scale(${sc})"><circle r="62" fill="#14121E" fill-opacity=".45"/>${heartP(1.25,liked?'#FF2D6F':'#FFFFFF')}</g><text x="${UIX}" y="${HEARTY+92}" font-size="34" text-anchor="middle" fill="#FFF" stroke="${INK}" stroke-width="2">${liked?fmtK(Math.floor(lerp(12,999,easeOut(ramp(t,PRESS,PRESS+1.2)))))+'B':'12'}</text>`;
 h+=`<g transform="translate(${UIX} ${HEARTY+190})"><circle r="56" fill="#14121E" fill-opacity=".45"/><path d="M-30 -22 H30 Q38 -22 38 -14 V12 Q38 20 30 20 H-6 L-22 34 V20 H-30 Q-38 20 -38 12 V-14 Q-38 -22 -30 -22Z" fill="#FFF" stroke="${INK}" stroke-width="5"/></g>`;
 h+=`<g transform="translate(${UIX} ${HEARTY+330})"><circle r="56" fill="#14121E" fill-opacity=".45"/><path d="M-28 20 Q-20 -14 12 -14 V-32 L40 -4 L12 24 V8 Q-12 6 -28 20Z" fill="#FFF" stroke="${INK}" stroke-width="5"/></g>`;
 h+=`<g transform="translate(${UIX} ${HEARTY-170})"><circle r="52" fill="#3EC7B6" stroke="#FFF" stroke-width="6"/><circle cx="-14" cy="-6" r="7" fill="${INK}"/><circle cx="14" cy="-8" r="7" fill="${INK}"/><path d="M-14 14 Q0 24 14 14" fill="none" stroke="${INK}" stroke-width="5"/><circle cy="50" r="18" fill="#FF2D6F"/><path d="M-8 50 H8 M0 42 V58" stroke="#FFF" stroke-width="5"/></g>`;
 /* ilerleme çubuğu */
 const pv=progress(T,t);h+=`<rect x="0" y="1846" width="1080" height="10" fill="#FFF" fill-opacity=".35"/><rect x="0" y="1846" width="${pv*1080}" height="10" fill="#FF2D55"/><circle cx="${pv*1080}" cy="1851" r="${inR(t,PULL[0],FF[1])?20:13}" fill="#FF2D55" stroke="#FFF" stroke-width="4"/>`;
 if(inR(t,FF[0],FF[1]))h+=`<g transform="translate(540 760) scale(${1+.08*Math.sin(t*20)})"><rect x="-150" y="-62" width="300" height="124" rx="30" fill="#14121E" fill-opacity=".7"/><path d="M-110 -34 L-50 0 L-110 34Z M-50 -34 L10 0 L-50 34Z" fill="#FFF"/><text x="80" y="22" font-size="64" text-anchor="middle" fill="#FFE14D">x8</text></g>`;
 return h+'</g>'}
function fmtK(n){return n>=1000?(n/1000).toFixed(1):String(n)}
function heartPress(t){return t>=PRESS}
function progress(T,t){if(T>=REW[0])return lerp(REW[0]/END,0,easeIn(ramp(T,REW[0],REW[1])));let p=T/END;if(inR(t,PULL[0],FF[0]))p=lerp(PULL[0]/END,.72,easeIn(ramp(t,PULL[0],FF[0])));if(inR(t,FF[0],FF[1]))p=.72+.2*ramp(t,FF[0],FF[1]);if(inR(t,FF[1],FF[1]+.6))p=lerp(.92,T/END,ramp(t,FF[1],FF[1]+.6));return clamp(p)}
/* ---------- cam katmanı (ekran sabit) ---------- */
function glass(T,t){let h='';if(T>=REW[1]-.25)return h;const wipe=T>=REW[0]?1-ramp(T,REW[0],REW[0]+.5):1;if(wipe<=0)return '';h+=`<g opacity="${wipe}">`;
 /* parmak/yüz izleri */
 KN.forEach((k,i)=>{if(t<k)return;const x=[520,640,580][i],y=[1040,1010,1110][i];h+=`<g opacity=".55"><ellipse cx="${x}" cy="${y}" rx="44" ry="54" fill="#FFFFFF" fill-opacity=".35"/>${[0,1,2,3].map(j=>`<ellipse cx="${x}" cy="${y}" rx="${36-j*9}" ry="${46-j*11}" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="3"/>`).join('')}</g>`});
 const mk=1-ramp(t,S('T2')-.5,S('T2')-.1);if(mk>0){h+=`<g opacity="${mk}">`;
 /* yalama izi */
 if(t>=LICK){const u=ramp(t,LICK,LICK+.45);const x0=PSL[0],y0=PSL[1];h+=`<path d="M${x0-90} ${y0+40} Q${x0} ${y0-40-u*160} ${x0+80} ${y0-200*u}" fill="none" stroke="#DFF7FF" stroke-opacity=".75" stroke-width="70" stroke-linecap="round"/><path d="M${x0-90} ${y0+40} Q${x0} ${y0-40-u*160} ${x0+80} ${y0-200*u}" fill="none" stroke="#FFFFFF" stroke-opacity=".8" stroke-width="10" stroke-linecap="round"/>`}
 /* buğu + kalp */
 if(t>=FOG-.1){const k=ramp(t,FOG-.1,FOG+.2),d=ramp(t,FOG+.25,FOG+.7);const [x,y]=PSF;h+=`<circle cx="${x}" cy="${y}" r="${110*k}" fill="#FFFFFF" fill-opacity=".55"/>`;if(d>0)h+=`<g transform="translate(${x} ${y}) scale(1.6)"><path d="M0 28 C-60 -14 -30 -52 0 -24 C30 -52 60 -14 0 28" fill="none" stroke="#FF6B9A" stroke-width="8" stroke-linecap="round" stroke-dasharray="${300*d} 400"/></g>`}
 /* pençe izi */
 if(t>=CLAW){const u=ramp(t,CLAW,CLAW+.25);const [x,y]=PSC;for(let i=0;i<3;i++)h+=`<path d="M${x-40+i*30} ${y-60} l${30*u} ${120*u}" stroke="#FFFFFF" stroke-opacity=".85" stroke-width="9" stroke-linecap="round"/>`}
 h+='</g>'}
 /* çatlak */
 if(t>=CRACK){const u=easeOut(ramp(t,CRACK,CRACK+.3));const cx=UIX-60,cy=HEARTY-40;let d='';for(let i=0;i<11;i++){const a=i/11*Math.PI*2+RND2(i)*.3;let x=cx,y=cy;d+=`M${x} ${y}`;for(let j=1;j<=4;j++){x=cx+Math.cos(a+(RND2(i*5+j)-.5)*.5)*j*170*u;y=cy+Math.sin(a+(RND2(i*5+j)-.5)*.5)*j*170*u;d+=` L${x} ${y}`}}
  for(let r=1;r<=3;r++){d+=` M${cx+r*110*u} ${cy}`;for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;d+=` L${cx+Math.cos(a)*r*110*u*(1+RND2(i*r)*.2)} ${cy+Math.sin(a)*r*110*u*(1+RND2(i+r)*.2)}`}}
  h+=`<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#5A6070" stroke-width="2.5" stroke-linejoin="round" transform="translate(3 3)"/>`}
 /* köşe yansıması */
 h+=`<path d="M0 0 L260 0 L0 300Z" fill="#FFFFFF" fill-opacity=".10"/><path d="M300 0 L360 0 L0 420 L0 350Z" fill="#FFFFFF" fill-opacity=".08"/>`;
 return h+'</g>'}
let PSL=[540,1300],PSF=[700,1200],PSC=[900,1000];
/* ---------- uçan kalpler ---------- */
function hearts(t){if(!inR(t,HEARTS[0],HEARTS[1]+1))return '';let h='';for(let i=0;i<40;i++){const st=HEARTS[0]+RND2(i)*1.4;if(t<st)continue;const u=t-st;if(u>1.4)continue;const x=UIX+(RND2(i+3)-.7)*u*900+Math.sin(u*6+i)*30,y=HEARTY-u*(700+RND2(i+9)*600);const s=.5+RND2(i+5)*.9;h+=`<g transform="translate(${x} ${y}) rotate(${Math.sin(u*5+i)*20}) scale(${s})" opacity="${1-u/1.4}">${heartP(1,['#FF2D6F','#FF6B9A','#FF9EC4','#FFD23F'][i%4])}</g>`}return h}
/* ---------- yazılar ---------- */
function overlay(T,t,o){let h='';
 KN.forEach((k,i)=>{h+=word([470,660,560][i],[880,840,960][i],'TAK!',(t-k)/0.55,'#FFE14D',[-8,6,-3][i],110)});
 h+=word(540,620,'ŞAP ŞUP!',(t-LICK)/0.8,'#9BE7FF',-6,100);
 h+=word(PSC[0],PSC[1]-120,'CIRT!',(t-CLAW)/0.7,'#D9C7FF',5,90);
 h+=word(540,560,'VIIIN!',(t-PULL[1])/0.8,'#FF2D55',-5,120);
 h+=word(540,520,'ÇITTT!',(t-CRACK)/0.9,'#FFFFFF',6,140);
 if(inR(T,REW[0],REW[1])){const k=ramp(T,REW[0],REW[1]);for(let i=0;i<14;i++){const y=((i*140+T*2600)%1920);h+=`<rect x="0" y="${y}" width="1080" height="${10+RND2(i)*16}" fill="#FFF" opacity=".18"/>`}
  h+=`<g transform="translate(540 960)" opacity="${Math.sin(k*Math.PI)*1.2}"><circle r="130" fill="#14121E" fill-opacity=".7"/><path d="M-10 -60 L-90 0 L-10 60Z M80 -60 L0 0 L80 60Z" fill="#FFF"/></g>`}
 return h}
function zoomFX(t){if(!inR(t,ZIN[0],ZBACK[1]))return '';let h='';const a=inR(t,ZIN[0],ZIN[1]+.25)?1:(inR(t,ZOUT[0],ZOUT[1]+.25)?1:0);if(!a)return '';
 for(let i=0;i<24;i++){const ang=i/24*Math.PI*2;const r0=520+RND2(i)*120;h+=`<line x1="${540+Math.cos(ang)*r0}" y1="${960+Math.sin(ang)*r0}" x2="${540+Math.cos(ang)*1400}" y2="${960+Math.sin(ang)*1400}" stroke="#FFFFFF" stroke-width="${6+RND2(i+2)*8}" opacity=".5"/>`}
 /* iki parmak işareti */
 const sp=inR(t,ZIN[0],ZIN[1]+.25)?ramp(t,ZIN[0],ZIN[1])*260:260-ramp(t,ZOUT[0],ZOUT[1])*200;for(const s of [-1,1])h+=`<circle cx="${540+s*(60+sp)}" cy="${960+s*(40+sp*.6)}" r="44" fill="#FFFFFF" fill-opacity=".45" stroke="#FFFFFF" stroke-width="5"/>`;
 return h}
function lights(t){let h='';h+=`<path d="M${WIN[0]} 470 L${WIN[1]} 470 L${WIN[1]+520} ${GY-340} L${WIN[0]+180} ${GY-340}Z" fill="url(#sunG)" opacity="${.35+.05*Math.sin(t*1.3)}"/>`;
 for(let i=0;i<14;i++){const ph=((t*.06+RND2(i))%1);const x=WIN[0]+120+RND2(i+3)*600+Math.sin(t*.7+i)*30;const y=GY-360-ph*700;h+=`<circle cx="${x}" cy="${y}" r="${2+RND2(i)*3}" fill="#FFF8D6" opacity="${.7*Math.sin(ph*Math.PI)}"/>`}
 return h}
/* ---------- çizim ---------- */
function storyT(T){if(T>=REW[0])return lerp(REW[0],0,easeIn(ramp(T,REW[0],REW[1]-.05)));return T}
function render(T){const t=storyT(T);const tv=inR(t,FF[0],FF[1])?FF[0]+(t-FF[0])*8:t;TNOW=t;TNOW_C=t;const c=cam(t);const o=POS(t);POSC=o;
 const LT=`translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`;
 $('L2').setAttribute('transform',LT);$('L2').innerHTML=room(tv);
 $('LT').setAttribute('transform',LT);$('LT').innerHTML=ovenSVG(t)+tableSVG(t);
 $('LS').setAttribute('transform',LT);$('LS').innerHTML=lights(tv);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),cs=CS(t,o);drawPofi(t,p,o);drawPitir(t,q,o);drawDog(d);drawCat(t,cs);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 const gs=c.gs;$('shP').setAttribute('rx',170*p.S/.9);$('shP').setAttribute('cy',gs+4);$('shP').setAttribute('cx',o.P.x);$('shT').setAttribute('rx',140*q.S/.74);$('shT').setAttribute('cy',gs+4);$('shT').style.display=o.T.air?'none':'';$('shD').setAttribute('cy',gs+4);$('shD').setAttribute('rx',70*o.D.s);
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${gs+4}" rx="${150*b.s}" ry="${20*b.s}" fill="#0A0C18" opacity=".3"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${gs+4}" rx="${90*n.s}" ry="${14*n.s}" fill="#0A0C18" opacity=".3"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 for(const [k,id] of [['P','slotP'],['T','slotT'],['D','slotD'],['C','slotC'],['B','slotB'],['N','slotN']])$(id).style.display=o[k].vis?'':'none';
 {const sc=$('stageChars');sc.appendChild($('slotC'))}
 /* cam izlerinin yeri: olay anındaki ekran konumu (sonra camda sabit kalır) */
 {const cl=cam0(LICK+.2);const f=(x,y)=>[540+(x-cl.x)*cl.z,cl.gs-y*cl.z];PSL=f(XD,130);PSF=f(XN,250);PSC=f(XC,CY+120)}
 $('PR').innerHTML=hearts(t);$('stageFront').innerHTML='';
 $('SCRV').innerHTML=zoomFX(t)+glass(T,t)+ui(T,t);
 $('ttl').innerHTML=overlay(T,t,o);$('fade').setAttribute('opacity',0);
 if(T<REW[0])drawCap(T);else $('cap').style.display='none'}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
