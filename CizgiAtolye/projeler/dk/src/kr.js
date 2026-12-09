/* ===================== TAVAN ARASI (korku) ===================== */
let TNOW=0,POSC=null;
const W2=(k,w)=>{try{return W(k,w)}catch(e){return S(k)}};
/* ---------- zaman ---------- */
const HOPEN=[.2,1.5];                 /* kapak açılır */
const PUP=[S('P1')+.15,S('P1')+.7];   /* Pofi'nin kafası çıkar */
const CLIMB=[E('P1')+.15,E('P1')+1.0];/* Pofi çıkar */
const WALK=[E('P1')+.9,S('P2')-.3];
const SHADOW=S('B2')-.55;             /* gölge belirir */
const RUN=[S('T2')+.25,S('T2')+1.05];
const HIDE=[RUN[1],S('P3')-.25];
const POFOUT=S('P3')-.25;
const REVEAL=E('P3')+.15;
const BIDOUT=S('B3')-.35;
const LIGHTON=E('B3')+.15;
const PITOUT=S('T3')-.35;
const SLAM=E('T3')+.45,DARK2=SLAM+.35,EYES2=SLAM+1.1;
const END=D;
/* ---------- 3B ---------- */
const FOC=1000;let CAM={x:0,y:600,z:-500,h:1000};
const dep=(Z)=>Z-CAM.z;
function P3(X,Y,Z){const d=Math.max(30,Z-CAM.z),s=FOC/d;return [540+(X-CAM.x)*s,CAM.h+(CAM.y-Y)*s,s]}
const pt=(p)=>{const q=P3(p[0],p[1],p[2]);return q[0].toFixed(1)+','+q[1].toFixed(1)};
const poly=(a,fill,extra='')=>`<polygon points="${a.map(pt).join(' ')}" fill="${fill}" ${extra}/>`;
const line3=(a,b,col,w,extra='')=>{const p=P3(...a),q=P3(...b);return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${col}" stroke-width="${(w*(p[2]+q[2])/2).toFixed(2)}" ${extra}/>`};
const bill=(X,Y,Z,svg,sc=1)=>{const p=P3(X,Y,Z);if(Z-CAM.z<60)return '';return `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${(p[2]*sc).toFixed(4)})">${svg}</g>`};
function cub(X,Z,w,d,h,top,front,side,Y0=0){const x0=X-w/2,x1=X+w/2,z0=Z-d/2,z1=Z+d/2,y1=Y0+h;let s='';
 const sideX=CAM.x<x0?x0:(CAM.x>x1?x1:null);
 if(sideX!==null)s+=poly([[sideX,Y0,z0],[sideX,Y0,z1],[sideX,y1,z1],[sideX,y1,z0]],side);
 if(CAM.y>y1)s+=poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],top);
 s+=poly([[x0,Y0,z0],[x1,Y0,z0],[x1,y1,z0],[x0,y1,z0]],front);return s}
/* ---------- kamera çekimleri ---------- */
const SH=[];const shot=(t,c,push=60)=>SH.push({t,c,push});
shot(0,{x:340,y:420,z:-520,h:1150},90);
shot(S('T1')-.12,{x:340,y:330,z:-330,h:1170},50);
shot(S('P1')-.12,{x:340,y:360,z:-420,h:1160},60);
shot(CLIMB[0]+.1,{x:0,y:780,z:-800,h:980},140);
shot(S('P2')-.15,{x:-190,y:470,z:-330,h:1130},60);
shot(SHADOW-.25,{x:-60,y:650,z:-700,h:1030},160);
shot(W2('B2','iki')-.15,{x:480,y:760,z:700,h:980},80);
shot(S('T2')-.05,{x:-190,y:470,z:-330,h:1130},0);
shot(RUN[0]+.35,{x:-450,y:560,z:-650,h:1080},60);
shot(POFOUT-.05,{x:-330,y:400,z:-450,h:1150},60);
shot(REVEAL-.1,{x:420,y:440,z:450,h:1090},70);
shot(S('B3')-.15,{x:-80,y:430,z:-620,h:1140},60);
shot(S('T3')-.15,{x:-600,y:330,z:-480,h:1170},50);
shot(SLAM-.35,{x:340,y:360,z:-250,h:1150},40);
shot(SLAM+.6,{x:-230,y:650,z:-800,h:1010},160);
shot(S('P4')-.15,{x:-360,y:420,z:-720,h:1130},70);
shot(S('T4')-.15,{x:-470,y:350,z:-620,h:1160},60);
function camAt3(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j].t)i=j;const a=SH[i],b=SH[i+1];const t1=b?b.t:END;const u=easeIO(clamp((t-a.t)/Math.max(.5,t1-a.t)));
 return {x:a.c.x,y:a.c.y,z:a.c.z+a.push*u,h:a.c.h}}
/* ---------- konum (dünya) ---------- */
const HX=[40,640],HZ=[300,620],HC=[340,460];   /* kapak deliği */
const BOX={X:430,Z:1350,w:420,d:300,h:320};
const BLK=[-650,500];                            /* battaniye */
function seg(t,K){/* K=[[t,X,Z,Y],...] */if(t<=K[0][0])return K[0].slice(1);for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<b[0]){const k=easeIO((t-a[0])/(b[0]-a[0]));return [lerp(a[1],b[1],k),lerp(a[2],b[2],k),lerp(a[3]||0,b[3]||0,k)]}}return K[K.length-1].slice(1)}
const hop=(t,a,b,h)=>t>a&&t<b?Math.sin((t-a)/(b-a)*Math.PI)*h:0;
const TRK={
 P:[[0,340,560,-520],[PUP[0],340,560,-520],[PUP[1],340,560,-210],[CLIMB[0],340,560,-210],[CLIMB[1],320,700,0],[WALK[1],150,980,0],[RUN[0],150,980,0],[RUN[1],BLK[0]+60,BLK[1]+60,0],[POFOUT,BLK[0]+60,BLK[1]+60,0],[POFOUT+.5,-280,420,0]],
 T:[[0,520,470,-500],[HOPEN[1]+.6,520,470,-500],[HOPEN[1]+1.1,520,470,-170],[CLIMB[1]-.1,520,470,-170],[CLIMB[1]+.6,420,560,0],[WALK[1],-230,830,0],[RUN[0],-230,830,0],[RUN[1],BLK[0]-80,BLK[1]+20,0],[PITOUT,BLK[0]-80,BLK[1]+20,0],[PITOUT+.4,-700,340,0]],
 B:[[0,150,470,-560],[HOPEN[1]+.3,150,470,-560],[HOPEN[1]+.8,150,470,-200],[CLIMB[1]+.2,150,470,-200],[CLIMB[1]+.9,120,600,0],[WALK[1]+.3,-560,780,0],[RUN[0],-560,780,0],[RUN[1],BLK[0]+20,BLK[1]+80,0],[BIDOUT,BLK[0]+20,BLK[1]+80,0],[BIDOUT+.45,140,600,0]],
 D:[[0,340,520,-400],[CLIMB[1]+.5,340,520,-400],[CLIMB[1]+1.0,340,520,0],[WALK[1]+.2,-40,640,0],[RUN[0],-40,640,0],[RUN[1]-.1,BLK[0]+40,BLK[1]+10,0],[LIGHTON+.3,BLK[0]+40,BLK[1]+10,0],[LIGHTON+.8,-480,260,0]],
 N:[[0,BOX.X,BOX.Z+190,0],[REVEAL,BOX.X,BOX.Z+190,0],[REVEAL+.35,BOX.X+40,BOX.Z+190,230]],
 C:[[0,BOX.X+40,BOX.Z+260,0],[REVEAL+.9,BOX.X+40,BOX.Z+260,0],[REVEAL+1.35,BOX.X+60,BOX.Z-40,BOX.h]]};
function W3(k,t){let [X,Z,Y]=seg(t,TRK[k]);
 if(k==='P'&&inR(t,CLIMB[0],CLIMB[1]))Y+=hop(t,CLIMB[0],CLIMB[1],120);
 if(k==='T'&&inR(t,CLIMB[1]-.1,CLIMB[1]+.6))Y+=hop(t,CLIMB[1]-.1,CLIMB[1]+.6,140);
 if(k==='B'&&inR(t,CLIMB[1]+.2,CLIMB[1]+.9))Y+=hop(t,CLIMB[1]+.2,CLIMB[1]+.9,120);
 if(k==='D'&&inR(t,CLIMB[1]+.5,CLIMB[1]+1.0))Y+=hop(t,CLIMB[1]+.5,CLIMB[1]+1.0,160);
 if(k==='C'&&inR(t,REVEAL+.9,REVEAL+1.35))Y+=hop(t,REVEAL+.9,REVEAL+1.35,120);
 if(['P','T','B'].includes(k)&&inR(t,RUN[0],RUN[1]))Y+=Math.abs(Math.sin((t-RUN[0])*14))*30;
 const walk=(['P','T','B','D'].includes(k)&&(inR(t,WALK[0],WALK[1]+.3)||inR(t,RUN[0],RUN[1])))?1:0;
 return {X,Y,Z,walk}}
const HID=(k,t)=>{if(!inR(t,HIDE[0]-.12,END))return false;if(k==='P')return t<POFOUT;if(k==='B')return t<BIDOUT;if(k==='T')return t<PITOUT;if(k==='D')return t<LIGHTON+.3;return false};
const HGT={P:430,T:310,B:460,D:220,N:250,C:150};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=W3(k,t);o._3[k]=w;const p=P3(w.X,w.Y,w.Z),g=P3(w.X,0,w.Z);
  o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>220&&!HID(k,t),air:w.Y>5,walk:w.walk}}
 return o}
/* ---------- bakış ---------- */
const WP={WALL:[BOX.X+80,820,1790],BOX:[BOX.X,360,BOX.Z],HATCH:[HC[0],0,HC[1]],EYES:[-640,260,1660],BLK:[BLK[0],120,BLK[1]],UP:[0,1000,900],BULB:[0,1000,900]};
function faceOf(o,k){if(typeof k!=='string')return k;const f=o[k];if(f){const h=HGT[k]||200;return [f.x,f.y-h*.62*f.s]}
 if(WP[k]){const p=P3(...WP[k]);return [p[0],p[1]]}if(k==='CAM')return null;return null}
function boxOf(o,k){const f=o[k];const h=HGT[k]*f.s,w=h*.5;return [f.x-w,f.y-h,f.x+w,f.y]}
function OBST(){return []}
/* ---------- konuşma bağlamı ---------- */
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function lookFor(k,t){const l=curLine(t);
 if(inR(t,SHADOW+.1,S('T2')+.2))return k==='B'&&t<W2('B2','duvara')?'WALL':'WALL';
 if(inR(t,RUN[0],RUN[1]))return 'CAM';
 if(inR(t,REVEAL,S('B3')+.6))return 'BOX';
 if(inR(t,SLAM-.1,SLAM+.6))return 'HATCH';
 if(inR(t,EYES2,E('P4')+.2))return 'EYES';
 if(k==='T'&&t>=S('T4'))return 'CAM';
 if(inR(t,WALK[0],S('P2')-.2))return k==='P'?'BOX':'P';
 if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}
 return k==='P'?'T':'P'}
/* korku seviyesi: 0 sakin, 1 tedirgin, 2 korkmuş */
function fear(k,t){if(inR(t,SHADOW,HIDE[1]))return 2;if(inR(t,LIGHTON+.3,SLAM))return k==='T'?1:0;if(t>=SLAM)return 2;return 1}
/* ---------- POFİ ---------- */
const PS_=.9,TS_=.74;
function aimLight(t){/* fener hedefi (dünya) */
 if(t<CLIMB[1])return null;
 if(inR(t,CLIMB[1],WALK[1]))return [lerp(-700,700,(Math.sin((t-CLIMB[1])*1.2-1.2)+1)/2),200,1500];
 if(inR(t,WALK[1],SHADOW))return [-500,250,1500];
 if(inR(t,SHADOW,RUN[0]))return [BOX.X+120,500,1795];
 if(inR(t,RUN[0],POFOUT+.2))return null;
 if(inR(t,POFOUT+.2,REVEAL-.3))return [lerp(-300,BOX.X,ramp(t,POFOUT+.2,REVEAL-.4)),300,BOX.Z];
 if(inR(t,REVEAL-.3,LIGHTON))return [BOX.X,380,BOX.Z];
 if(inR(t,LIGHTON,DARK2))return null;
 if(t>=DARK2)return inR(t,EYES2,S('T4'))?[-640,260,1660]:[-200,150,900];
 return null}
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9*1.0,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 const fr=fear('P',t);let eyes='open',wide=fr>=2,lid=0,brow=fr?(fr>1?-12:-6):0,tilt=fr?-10:0,closed=fr?'flat':'smile',H={m:'rest'},sweat=fr>=2;
 const lk=lookFor('P',t);const tg=faceOf(o,lk);
 const aim=aimLight(t);if(aim&&t>=CLIMB[1]-.1){const a=P3(...aim);H={m:'point',tg:[a[0],a[1]],len:200}}
 if(inR(t,RUN[0],RUN[1]))H={m:'up'};
 if(inR(t,SHADOW+.2,RUN[0])&&!aim)H={m:'head'};
 if(inR(t,LIGHTON+.2,SLAM)){H={m:'shrug'};brow=0;tilt=0}
 const lt=aim&&lookFor('P',t)!=='CAM'&&t<SHADOW?(()=>{const a=P3(...aim);return [a[0],a[1]]})():tg;
 if(lt)c.yaw=clamp((lt[0]-f.x)/700,-1,1)*.3;
 if(!wide&&eyes==='open'){const ph=(t+.7)%3.6;if(ph<.12)eyes='blink'}
 if(fr>=2)c.rot=Math.sin(t*30)*1.2;
 c.look=pupil(toW(c,[400,356]),lt,16);Object.assign(c,{eyes,wide,lid,brow,tilt,closed,H,sweat});return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3+2)*1.2,sx:1,sy:1+.015*Math.sin(t*2.9+1),yaw:0,glint:true};
 const fr=fear('T',t);let eyes='open',wide=fr>=2,lid=0,brow=fr?-8:0,closed=fr?(fr>1?'sad':'flat'):'smile',H={m:'rest'},alpha=1;
 const lk=lookFor('T',t);const tg=faceOf(o,lk);
 if(inR(t,S('T1'),E('T1')))H={m:'point',tg:faceOf(o,'P'),len:150};
 if(inR(t,S('P1')+1.2,CLIMB[0]))H={m:'point',tg:faceOf(o,'P'),len:170};
 if(inR(t,RUN[0]-.2,RUN[1]))H={m:'up'};
 if(inR(t,SHADOW+.2,RUN[0]))H={m:'head'};
 if(inR(t,S('T3'),E('T3')+.2)){H={m:'shrug'};c.rot=Math.sin(t*34)*2.5;closed='flat'}
 if(t>=S('T4')){H={m:'cup'};brow=-6;closed='flat'}
 if(fr>=2)c.rot+=Math.sin(t*31)*1.5;
 if(tg)c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;
 if(!wide&&eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.12)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide,lid,brow,closed,H,alpha});return c}
/* ---------- FISTIK ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const fr=fear('D',t);
 const d={S:S_,px:f.x,py:f.y-130*S_,rot:fr>=2||inR(t,WALK[0],SHADOW)?Math.sin(t*38)*3:0,sy:1+.02*Math.sin(t*3),yaw:0,tail:fr?Math.sin(t*6)*6:Math.sin(t*14)*20,earL:fr?-20:0,earR:fr?-20:0,eyes:'open',pup:[0,6],ps:fr>=2?.7:1,mouth:fr>=2?'wavy':(fr?'w':'pant')};
 const tg=faceOf(o,lookFor('D',t)==='CAM'?'CAM':lookFor('D',t));if(tg){const dx=tg[0]-d.px,dy=tg[1]-(d.py-40*S_);const L_=Math.hypot(dx,dy)||1;d.pup=[dx/L_*11,dy/L_*9];d.yaw=clamp(dx/800,-1,1)*.35}
 if(inR(t,LIGHTON+.3,SLAM)){d.mouth='pant';d.eyes='happy';d.tail=Math.sin(t*16)*22}
 return d}
/* ---------- MIRMIR ---------- */
function CS(t,o){const f=o.C;const on=t>=REVEAL+1.35;
 return {x:f.x,y:f.y,sc:.5*f.s,pose:on&&t<SLAM?'sit':'sit',yaw:on?-.2:0,tilt:on?-6:0,eyes:(inR(t,REVEAL+1.4,SLAM)?'closed':'open'),look:[-8,4],mouth:'w',tail:Math.sin(t*2.2)*14,crown:false,lid:.2,sy:1+.02*Math.sin(t*2)}}
/* ---------- BIDIK (yeniden çizim) ---------- */
function bidikSVG(st){const K=INK,bc='#B68CF2',bl='#D9C3FF';const o=st;
 const eyeY=-262,ex=58,er=50;const lk=o.look;
 const eye=(x)=>o.eyes==='blink'||o.eyes==='closed'?`<path d="M${x-30} ${eyeY+4} Q${x} ${eyeY+18} ${x+30} ${eyeY+4}" fill="none" stroke="${K}" stroke-width="8"/>`:
  `<circle cx="${x+lk[0]}" cy="${eyeY+lk[1]}" r="${o.wide?12:17}" fill="#3A3A48"/><circle cx="${x+lk[0]+6}" cy="${eyeY+lk[1]-6}" r="5" fill="#FFF"/>`;
 const by=o.brow;const brow=(x,s)=>`<path d="M${x-34} ${eyeY-64+by+(o.worry?s*10:0)} Q${x} ${eyeY-78+by} ${x+34} ${eyeY-64+by-(o.worry?s*10:0)}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`;
 const a=o.amp;const mouth=a>.1?`<ellipse cx="0" cy="${-180+a*6}" rx="${18+a*10}" ry="${8+a*26}" fill="#C0384A" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="${-180+a*20}" rx="${10+a*5}" ry="${3+a*7}" fill="#FF8FA3"/>`:
  (o.mouth==='smile'?`<path d="M-24 -184 Q0 -164 24 -184" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`:(o.mouth==='wavy'?`<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M-20 -178 H20" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`));
 const pr=o.prop;const bladeW=Math.abs(Math.cos(pr))*58+6;
 const hands=o.hands.map(h=>`<path d="M${h[2]} -200 Q${(h[2]+h[0])/2} ${(-200+h[1])/2+30} ${h[0]} ${h[1]}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M${h[2]} -200 Q${(h[2]+h[0])/2} ${(-200+h[1])/2+30} ${h[0]} ${h[1]}" fill="none" stroke="${bc}" stroke-width="7" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="22" fill="${bc}" stroke="${K}" stroke-width="7"/>`).join('');
 return `<g stroke-linejoin="round">${hands}
 <path d="M0 -470 C120 -470 175 -300 175 -190 C175 -60 100 0 0 0 C-100 0 -175 -60 -175 -190 C-175 -300 -120 -470 0 -470Z" fill="${bc}" stroke="${K}" stroke-width="10"/>
 <ellipse cx="-80" cy="-360" rx="34" ry="52" fill="#FFF" opacity=".28" transform="rotate(20 -80 -360)"/>
 <ellipse cx="0" cy="-120" rx="118" ry="98" fill="${bl}"/>
 <ellipse cx="-118" cy="-200" rx="24" ry="15" fill="#FF9BB5" opacity=".8"/><ellipse cx="118" cy="-200" rx="24" ry="15" fill="#FF9BB5" opacity=".8"/>
 <circle cx="${-ex}" cy="${eyeY}" r="${er}" fill="#FFF" stroke="${K}" stroke-width="9"/><circle cx="${ex}" cy="${eyeY}" r="${er}" fill="#FFF" stroke="${K}" stroke-width="9"/>
 <path d="M${-ex+er-4} ${eyeY-6} Q0 ${eyeY-20} ${ex-er+4} ${eyeY-6}" fill="none" stroke="${K}" stroke-width="7"/>
 ${eye(-ex)}${eye(ex)}${brow(-ex,1)}${brow(ex,-1)}${mouth}
 <path d="M-4 -98 L-44 -120 L-44 -76Z M4 -98 L44 -120 L44 -76Z" fill="#FFD23F" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-98" r="10" fill="#E0A31E" stroke="${K}" stroke-width="5"/>
 <path d="M-128 -400 Q-118 -505 0 -510 Q120 -505 132 -398 Z" fill="#3B7FE0" stroke="${K}" stroke-width="9"/>
 <path d="M60 -408 Q160 -420 205 -392 Q150 -380 70 -386Z" fill="#2F66C0" stroke="${K}" stroke-width="8"/>
 <line x1="0" y1="-510" x2="0" y2="-548" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-552" rx="${bladeW}" ry="11" fill="#FFD23F" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-552" r="8" fill="#E0566A" stroke="${K}" stroke-width="4"/>
 ${o.sweat?`<path d="M150 -330 q12 22 0 32 q-12 -10 0 -32Z" fill="#8FD3FF" stroke="${K}" stroke-width="4"/>`:''}</g>`}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const fr=fear('B',t);const tk=amp('B',t);
 const lk=lookFor('B',t);const tg=faceOf(o,lk);const ex=[f.x,f.y-262*s];let look=[0,0];if(tg){const dx=tg[0]-ex[0],dy=tg[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 let hands=[[-170,-120,-150],[170,-120,150]];
 if(inR(t,W2('B2','duvara')-.2,E('B2')))hands=[[-170,-120,-150],[tg?clamp((tg[0]-f.x)/s,140,280):230,-330,150]];
 if(inR(t,SHADOW+.2,RUN[0])&&!inR(t,W2('B2','duvara')-.2,E('B2')))hands=[[-120,-430,-150],[120,-430,150]];
 if(inR(t,RUN[0],RUN[1]))hands=[[-200,-380,-150],[200,-380,150]];
 if(inR(t,S('B3'),E('B3')))hands=[[-200,-260,-150],[200,-260,150]];
 if(inR(t,S('B1'),E('B1')))hands=[[-110,-200,-150],[110,-200,150]];
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.12&&fr<2)eyes='blink'}
 const mouth=inR(t,LIGHTON,SLAM)?'smile':(fr>=2?'wavy':'flat');
 const st={look,eyes,wide:fr>=2,brow:fr>=2?-10:0,worry:fr>=1&&!inR(t,LIGHTON,SLAM),amp:tk,mouth,prop:t*(inR(t,LIGHTON,SLAM)?9:3),hands,sweat:fr>=2};
 const rot=fr>=2?Math.sin(t*29)*1.5:0;
 return {x:f.x,y:f.y,s,rot,sy:1+.012*Math.sin(t*2.3),svg:bidikSVG(st)}}
/* ---------- DİNO (yeniden çizim) ---------- */
function dinoSVG(st){const K=INK,g='#8ED67A',gl='#CFEFB8',gs='#C6EFA6';
 const eye=(x)=>st.eyes==='happy'?`<path d="M${x-18} -226 Q${x} -246 ${x+18} -226" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:`<circle cx="${x}" cy="-228" r="26" fill="#FFF" stroke="${K}" stroke-width="6"/><circle cx="${x+st.look[0]}" cy="${-226+st.look[1]}" r="15" fill="${K}"/><circle cx="${x+st.look[0]+5}" cy="${-232+st.look[1]}" r="6" fill="#FFF"/>`;
 const mouth=st.mouth==='open'?`<path d="M-22 -172 Q0 -140 22 -172 Z" fill="#C0384A" stroke="${K}" stroke-width="6"/>`:`<path d="M-18 -170 Q0 -156 18 -170" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 const fl=st.flash?`<g transform="translate(46 -120) rotate(-70)"><rect x="-14" y="-10" width="70" height="28" rx="6" fill="#5A6070" stroke="${K}" stroke-width="6"/><rect x="50" y="-16" width="16" height="40" rx="4" fill="#FFE97A" stroke="${K}" stroke-width="6"/></g>`:'';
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
 ${eye(-36)}${eye(36)}${mouth}${fl}</g>`}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const gig=inR(t,REVEAL+.3,S('B3')+1.2);
 const tg=faceOf(o,inR(t,REVEAL,LIGHTON)?'BLK':'P');let look=[0,4];if(tg){const dx=tg[0]-f.x;look=[clamp(dx/40,-9,9),4]}
 const st={eyes:gig&&Math.sin(t*8)>.3?'happy':'open',look,mouth:gig?'open':'smile',flash:t<LIGHTON+.4,arm:gig?Math.sin(t*20)*20:0,tail:Math.sin(t*6)*12,rot:gig?Math.sin(t*16)*5:0};
 return {x:f.x,y:f.y,s,svg:dinoSVG(st)}}
/* ---------- SET ---------- */
const RX=1000,RZ=1800,KN=420,RIDGE=1250;
function roofY(X){return KN+(RIDGE-KN)*(1-Math.abs(X)/RX)}
function setBack(t){let h='';const lit=LIT(t);
 const wood=mixC('#3A2A22','#B88A5E',lit),wood2=mixC('#2C2019','#9E7148',lit),wall=mixC('#2B2530','#D9B98C',lit),roof=mixC('#221B1E','#8C6A4C',lit),beam=mixC('#1A1412','#6B4A30',lit);
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="${mixC('#0D0B12','#5A4232',lit)}"/>`;
 /* çatı eğimleri */
 h+=poly([[-RX,KN,-400],[0,RIDGE,-400],[0,RIDGE,RZ],[-RX,KN,RZ]],roof,`stroke="${INK}" stroke-width="3"`)+poly([[RX,KN,-400],[0,RIDGE,-400],[0,RIDGE,RZ],[RX,KN,RZ]],mixC('#1E181B','#7E5E43',lit),`stroke="${INK}" stroke-width="3"`);
 for(let z=-300;z<RZ;z+=300){h+=line3([-RX,KN,z],[0,RIDGE,z],beam,26)+line3([RX,KN,z],[0,RIDGE,z],beam,26)}
 h+=line3([0,RIDGE,-400],[0,RIDGE,RZ],beam,34);
 /* diz duvarları */
 h+=poly([[-RX,0,-400],[-RX,0,RZ],[-RX,KN,RZ],[-RX,KN,-400]],wall)+poly([[RX,0,-400],[RX,0,RZ],[RX,KN,RZ],[RX,KN,-400]],mixC('#262029','#CDAE82',lit));
 /* arka üçgen duvar */
 h+=poly([[-RX,0,RZ],[RX,0,RZ],[RX,KN,RZ],[0,RIDGE,RZ],[-RX,KN,RZ]],wall,`stroke="${INK}" stroke-width="3"`);
 for(let x=-900;x<RX;x+=150)h+=line3([x,0,RZ-1],[x,Math.min(roofY(x),1200),RZ-1],mixC('#241E28','#C9A87C',lit),6);
 /* ay penceresi */
 {const p=P3(0,760,RZ-2);const r=120*p[2];h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${r+10*p[2]}" fill="${beam}" stroke="${INK}" stroke-width="${4*p[2]}"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${mixC('#2C4A8C','#9FD3FF',lit)}"/><circle cx="${p[0]+r*.35}" cy="${p[1]-r*.3}" r="${r*.32}" fill="#FFF6C8" opacity="${1-lit*.6}"/><path d="M${p[0]-r} ${p[1]} H${p[0]+r} M${p[0]} ${p[1]-r} V${p[1]+r}" stroke="${beam}" stroke-width="${16*p[2]}"/>`}
 /* zemin */
 h+=poly([[-RX,0,-400],[RX,0,-400],[RX,0,RZ],[-RX,0,RZ]],wood);
 for(let x=-RX;x<=RX;x+=160)h+=line3([x,0,-400],[x,0,RZ],wood2,4);
 /* örümcek ağları */
 for(const sx of [-1,1]){const p=P3(sx*RX*.92,KN+60,RZ-10);const s=p[2];h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${sx*s} ${s})" stroke="#CFCFD8" stroke-width="3" fill="none" opacity="${.55-lit*.25}"><path d="M0 0 L160 -40 M0 0 L120 90 M0 0 L170 30"/><path d="M40 -10 Q45 20 30 22 M80 -20 Q90 15 60 45 M120 -30 Q135 20 90 68"/></g>`}
 return h}
function mixC(a,b,k){if(k<=0)return a;if(k>=1)return b;const A=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),Bc=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return '#'+A.map((v,i)=>Math.round(lerp(v,Bc[i],k)).toString(16).padStart(2,'0')).join('')}
/* ışık seviyesi: 0 karanlık, 1 lamba açık */
function LIT(t){if(t<LIGHTON)return 0;if(t<LIGHTON+.5){const u=(t-LIGHTON)/.5;return [0,1,.2,1,.4,1][Math.floor(u*6)]||1}
 if(t<SLAM+.1)return 1;if(t<DARK2){const u=(t-SLAM-.1)/(DARK2-SLAM-.1);return [1,.2,.8,0,.5,0][Math.floor(u*6)]||0}return 0}
/* ---------- eşyalar (derinliğe göre) ---------- */
function items(t,o){const r=[];const lit=LIT(t);const z=(Z)=>FOC/Math.max(30,Z-CAM.z);
 /* kutu */
 r.push([z(BOX.Z),cub(BOX.X,BOX.Z,BOX.w,BOX.d,BOX.h,mixC('#5A4330','#E2B37A',lit),mixC('#4A3626','#C9965C',lit),mixC('#3A2A1E','#A87A48',lit))+bill(BOX.X,170,BOX.Z-BOX.d/2-1,`<rect x="-120" y="-22" width="240" height="44" fill="${mixC('#6A5040','#EED3A6',lit)}" opacity=".8"/><text y="12" font-size="32" text-anchor="middle" fill="${mixC('#2A2018','#8A5A35',lit)}">ESKİ OYUNCAKLAR</text>`)]);
 r.push([z(BOX.Z+60)-.0001,cub(BOX.X-190,BOX.Z+40,200,180,150,mixC('#4E3A2A','#D8A86E',lit),mixC('#403020','#BE8A52',lit),mixC('#33261A','#9E6E40',lit),BOX.h)]);
 /* sallanan sandalye (örtülü) */
 {const X=-620,Z=1500;r.push([z(Z),bill(X,0,Z,`<g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="M-150 0 Q-170 -260 -110 -330 Q-60 -420 0 -420 Q60 -420 110 -330 Q170 -260 150 0 Q120 -30 80 -10 Q40 -40 0 -12 Q-40 -40 -80 -10 Q-120 -30 -150 0Z" fill="${mixC('#3A3A48','#ECEAF2',lit)}"/><path d="M-60 -300 Q-40 -200 -70 -60 M50 -320 Q70 -200 40 -50" fill="none" stroke="${mixC('#2A2A36','#C9C6D6',lit)}" stroke-width="6"/></g>`)])}
 /* sandık */
 {r.push([z(1150),cub(-760,1150,320,200,180,mixC('#4A2E22','#A0603C',lit),mixC('#3E261C','#8A4E30',lit),mixC('#301E16','#6E3E26',lit))])}
 /* ampul */
 {const b=P3(0,1000,900),top=P3(0,RIDGE-20,900);r.push([z(900),`<line x1="${top[0]}" y1="${top[1]}" x2="${b[0]}" y2="${b[1]-30*b[2]}" stroke="${INK}" stroke-width="${5*b[2]}"/><g transform="translate(${b[0]} ${b[1]}) scale(${b[2]})"><circle r="${lit>.5?90:0}" fill="#FFE97A" opacity=".35"/><rect x="-16" y="-62" width="32" height="30" rx="5" fill="#8A8F9E" stroke="${INK}" stroke-width="6"/><circle cy="-6" r="32" fill="${lit>.5?'#FFF3A6':'#C8C8D0'}" stroke="${INK}" stroke-width="6" opacity=".95"/></g>`])}
 /* kapak deliği + kapak */
 {const [x0,x1]=HX,[z0,z1]=HZ;const op=openK(t);
  r.push([z(z1+400),poly([[x0,1,z0],[x1,1,z0],[x1,1,z1],[x0,1,z1]],t<CLIMB[1]+1.2?'url(#holeG)':'#120C0A',`stroke="${INK}" stroke-width="4"`)+line3([x0+60,-300,z1-20],[x0+60,0,z1-20],'#6A4A30',20)+line3([x1-60,-300,z1-20],[x1-60,0,z1-20],'#6A4A30',20)]);
  /* kapak: menteşe arka kenarda, açılınca dikey */
  const ang=op*Math.PI*.96;const ww=(x1-x0)*.5;const tx=x0-Math.cos(Math.PI-ang)*0+(-Math.cos(ang))*0;const ex=x0+Math.cos(ang)*ww,ey=Math.sin(ang)*ww;
  r.push([z((z0+z1)/2)-.001,poly([[x0,1,z0],[ex,ey+1,z0],[ex,ey+1,z1],[x0,1,z1]],mixC('#2A1E18','#8A6440',lit),`stroke="${INK}" stroke-width="5"`)])}
 /* battaniye yığını */
 {const hid=inR(t,HIDE[0]-.1,LIGHTON+.4);const k=hid?1:0;const X=BLK[0],Z=BLK[1];
  if(t>=RUN[1]-.2){const tr=hid?Math.sin(t*34)*4:0;const hgt=hid?260:(t<PITOUT+.4?120:60);
   r.push([z(Z-80),bill(X,0,Z-80,`<g transform="translate(${tr} 0)" stroke="${INK}" stroke-width="9" stroke-linejoin="round"><path d="M-300 0 Q-320 -${hgt*.7} -200 -${hgt} Q-60 -${hgt+60} 60 -${hgt+20} Q220 -${hgt+10} 290 -${hgt*.5} Q330 -20 300 0 Q150 14 0 6 Q-150 14 -300 0Z" fill="${mixC('#4A4060','#B9A6E0',lit)}"/><path d="M-200 -${hgt*.6} Q-120 -${hgt*.4} -40 -${hgt*.62} M40 -${hgt*.5} Q140 -${hgt*.3} 220 -${hgt*.45}" fill="none" stroke="${mixC('#3A3050','#9A86C8',lit)}" stroke-width="7"/>
   ${hid?`<g stroke="none">${peekEyes(t)}</g>`:''}</g>`)])}}
 return r}
function openK(t){if(t<HOPEN[0])return 0;if(t<SLAM)return easeOut(ramp(t,HOPEN[0],HOPEN[1]));return 1-easeIn(ramp(t,SLAM,SLAM+.18))}
function peekEyes(t){const bl=(off)=>((t+off)%2.7)<.12;const e=(x,y,r)=>bl(x*.01)?`<path d="M${x-r} ${y} H${x+r}" stroke="${INK}" stroke-width="6"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="${x+Math.sin(t*3)*4}" cy="${y+2}" r="${r*.45}" fill="${INK}"/>`;
 return e(-170,-30,20)+e(-130,-34,22)+e(-10,-36,30)+e(140,-30,20)+e(178,-28,20)+e(250,-18,12)+e(272,-18,12)}
/* ---------- karanlık maske ---------- */
function darkness(t,o,pofiHand){const lit=LIT(t);const dk=(1-lit)*.76;if(dk<=0.01)return '';
 let holes='';
 /* ay ışığı */
 {const p=P3(0,760,RZ-2);holes+=`<circle cx="${p[0]}" cy="${p[1]}" r="${170*p[2]}" fill="black" opacity=".7"/>`}
 /* aşağıdan gelen ışık (kapak) */
 {const hk=openK(t)*(1-ramp(t,CLIMB[1],CLIMB[1]+1.2));if(hk>.05){const [x0,x1]=HX,[z0,z1]=HZ;holes+=poly([[x0+40,0,z0],[x1-40,0,z0],[x1-80,380,z1],[x0+80,380,z1]],'black',`opacity="${.6*hk}"`)}}
 /* fener */
 const aim=aimLight(t);
 if(aim&&pofiHand&&o.P.vis){const a=P3(...aim);const hx=pofiHand[0],hy=pofiHand[1];const dx=a[0]-hx,dy=a[1]-hy,L_=Math.hypot(dx,dy)||1,nx=-dy/L_,ny=dx/L_;const w=160*a[2]+60;
  holes+=`<polygon points="${hx+nx*14},${hy+ny*14} ${a[0]+nx*w},${a[1]+ny*w} ${a[0]-nx*w},${a[1]-ny*w} ${hx-nx*14},${hy-ny*14}" fill="black" opacity=".55"/><ellipse cx="${a[0]}" cy="${a[1]}" rx="${w*1.1}" ry="${w*.8}" fill="black" opacity=".9"/>`}
 /* dino feneri: duvar çemberi */
 if(inR(t,SHADOW,LIGHTON)){const k=clamp((t-SHADOW)/.4);const p=P3(BOX.X+80,820,RZ-3);holes+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${520*p[2]}" ry="${470*p[2]}" fill="black" opacity="${.92*k}"/>`;
  if(t>=REVEAL){const q=P3(BOX.X,BOX.h+180,BOX.Z+190);holes+=`<circle cx="${q[0]}" cy="${q[1]}" r="${260*q[2]}" fill="black" opacity=".85"/>`}}
 /* karakterlere hafif dolgu ışığı */
 for(const k of ['P','T','B','D']){const f=o[k];if(!f.vis)continue;holes+=`<ellipse cx="${f.x}" cy="${f.y-HGT[k]*.5*f.s}" rx="${HGT[k]*.75*f.s}" ry="${HGT[k]*.7*f.s}" fill="black" opacity=".38"/>`}
 {const l=curLine(t);if(l&&o[l.who]&&o[l.who].vis){const f=o[l.who];holes+=`<ellipse cx="${f.x}" cy="${f.y-HGT[l.who]*.6*f.s}" rx="${HGT[l.who]*.6*f.s}" ry="${HGT[l.who]*.55*f.s}" fill="black" opacity=".55"/>`}}
 return `<defs><mask id="dkM" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1280" height="2120"><rect x="-100" y="-100" width="1280" height="2120" fill="white"/><g filter="url(#blurM)">${holes}</g></mask></defs><rect x="-100" y="-100" width="1280" height="2120" fill="#05040C" opacity="${dk}" mask="url(#dkM)"/>`}
/* ---------- gölge canavar ---------- */
function shadowMonster(t){if(!inR(t,SHADOW,LIGHTON+.1))return '';const k=clamp((t-SHADOW)/.5)*(1-ramp(t,REVEAL+.9,REVEAL+1.2));const p=P3(BOX.X+80,560,RZ-4);const s=p[2]*1.25;const br=1+.03*Math.sin(t*2.4);const tw=Math.sin(t*1.6)*10;
 return `<g transform="translate(${p[0]} ${p[1]}) scale(${s} ${s*br})" opacity="${k*.92}" fill="#0B0910"><path d="M-190 260 Q-230 40 -150 -60 Q-90 -120 0 -110 Q90 -120 150 -60 Q230 40 190 260Z"/><circle cx="0" cy="-210" r="150"/><path d="M-140 -260 L-110 -470 L-30 -330Z M140 -260 L110 -470 L30 -330Z"/><path d="M170 220 Q330 ${200+tw} 300 ${40+tw} Q290 -40 340 -80" fill="none" stroke="#0B0910" stroke-width="44" stroke-linecap="round"/></g>`}
function glowEyes(t){let h='';
 if(inR(t,SHADOW+.35,REVEAL+.95)){const p=P3(BOX.X+80,560,RZ-4);const s=p[2]*1.25;const bl=((t-SHADOW)%2.9)>2.75;const k=clamp((t-SHADOW-.35)/.3);
  if(!bl)h+=`<g transform="translate(${p[0]} ${p[1]-210*s}) scale(${s})" opacity="${k}"><ellipse cx="-62" cy="0" rx="44" ry="28" fill="#FFE14D" filter="url(#glowF)"/><ellipse cx="62" cy="0" rx="44" ry="28" fill="#FFE14D" filter="url(#glowF)"/><ellipse cx="-62" cy="0" rx="10" ry="24" fill="#1B1B1F"/><ellipse cx="62" cy="0" rx="10" ry="24" fill="#1B1B1F"/></g>`}
 if(t>=EYES2){const p=P3(-640,260,1660);const k=clamp((t-EYES2)/.6);const ph=(t-EYES2)%3.1;const bl=ph>2.95||(ph>.0&&ph<.1&&t-EYES2>3);const sq=bl?.08:1;const s=p[2];
  h+=`<g transform="translate(${p[0]} ${p[1]}) scale(${s})" opacity="${k}"><g transform="scale(1 ${sq})"><ellipse cx="-50" cy="0" rx="36" ry="20" fill="#FF3B30" filter="url(#glowF)"/><ellipse cx="50" cy="0" rx="36" ry="20" fill="#FF3B30" filter="url(#glowF)"/><ellipse cx="-50" cy="0" rx="16" ry="12" fill="#FFE14D"/><ellipse cx="50" cy="0" rx="16" ry="12" fill="#FFE14D"/></g></g>`}
 return h}
/* ---------- overlay ---------- */
function word(x,y,txt,k,col,rot,fs){if(k<0||k>1)return '';const sc=k<.15?back(k/.15):1;const op=k>.8?(1-k)/.2:1;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" opacity="${op}"><text font-size="${fs}" text-anchor="middle" fill="${col}" stroke="${INK}" stroke-width="${fs*.18}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`}
function overlay(t,o){let h='';
 h+=word(760,560,'tık... tık...',(t-.4)/1.4,'#C9C6D6',6,54);
 h+=word(250,640,'GIIICK',(t-HOPEN[0])/1.2,'#E8D3A6',-6,64);
 h+=word(540,700,'AAAAA!',(t-S('T2')-.05)/1.0,'#FF3B5C',-5,120);
 h+=word(540,620,'mırrr...',(t-E('P3')+.9)/1.2,'#D9C7FF',4,70);
 h+=word(540,640,'KIKIKI!',(t-REVEAL-.35)/1.1,'#9BE15D',-6,92);
 h+=word(540,700,'GÜM!',(t-SLAM)/0.9,'#FFFFFF',-4,140);
 if(t>=W2('T4','yorumlara')){const k=back(ramp(t,W2('T4','yorumlara'),W2('T4','yorumlara')+.4));h+=`<g transform="translate(540 1600) scale(${k})"><rect x="-380" y="-56" width="760" height="108" rx="54" fill="#B0182E" stroke="${INK}" stroke-width="8"/><text y="18" font-size="50" text-anchor="middle" fill="#FFF">KİM VAR? YORUMA YAZ!</text></g>`}
 if(inR(t,.1,2.2)){const k=clamp((t-.1)/.3)*clamp((2.2-t)*3);h+=`<g opacity="${k}" transform="translate(540 1810)"><rect x="-290" y="-58" width="580" height="106" rx="53" fill="#0B0A14" fill-opacity=".85" stroke="#B0182E" stroke-width="6"/><text y="16" font-size="48" text-anchor="middle" fill="#FFFFFF">🕯️ GECE YARISI</text></g>`}
 return h}
/* ---------- çizim ---------- */
function drawBidik(st){const g=$('slotB');if(!st){g.innerHTML='';return}g.innerHTML=`<g transform="translate(${st.x} ${st.y}) rotate(${st.rot}) scale(${st.s} ${st.s*st.sy})">${st.svg}</g>`}
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 $('world').setAttribute('transform','');
 $('bg').innerHTML=setBack(t)+shadowMonster(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);
 const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;drawDog(d);drawCat(t,c);$('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);
 /* el boyutları ölçek */
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);
 $('shP').style.display=o._3.P.Y<-5?'none':'';$('shT').style.display=o._3.T.Y<-5?'none':'';
 const b=BS(t,o),n=NS_(t,o);drawBidik(o.B.vis?b:null);$('slotN').innerHTML=o.N.vis?`<g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`:'';
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis)$(vis[k]).style.display=o[k].vis?'':'none';
 /* fener */
 let hand=null;const aim=aimLight(t);
 if(aim&&o.P.vis){hand=[+$('PhandR').getAttribute('cx'),+$('PhandR').getAttribute('cy')];const a=P3(...aim);const ang=Math.atan2(a[1]-hand[1],a[0]-hand[0])*180/Math.PI;const sc=p.S/PS_;
  $('flash').innerHTML=`<g transform="translate(${hand[0]} ${hand[1]}) rotate(${ang}) scale(${sc})"><rect x="-10" y="-15" width="80" height="30" rx="7" fill="#5A6070" stroke="${INK}" stroke-width="7"/><rect x="62" y="-22" width="22" height="44" rx="5" fill="#FFE97A" stroke="${INK}" stroke-width="7"/></g>`}else $('flash').innerHTML='';
 /* deliğe girmiş karakterleri kırp */
 const nearY=P3(HC[0],0,HZ[0])[1];
 for(const k of ['P','T','B','D']){const id=vis[k];const inHole=o._3[k].Y<-2;$(id).setAttribute('clip-path',inHole?'url(#cl'+k+')':'');$('cl'+k+'r').setAttribute('height',Math.max(0,nearY+3000));}
 /* derinlik sıralaması */
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s,$(vis[k])]);
 items(t,o).forEach(([k,svg])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=svg;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('flashL').appendChild($('flash'));
 $('dark').innerHTML=darkness(t,o,hand);
 $('glow').innerHTML=glowEyes(t);
 $('ttl').innerHTML=overlay(t,o);
{const fk=ramp(t,END-.6,END-.1);$('fade').setAttribute('opacity',fk)}
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
