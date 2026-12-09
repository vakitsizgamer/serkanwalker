/* ===================== UZUN VİDEO: OYUNUN İÇİNE DÜŞTÜLER — ÇEKİRDEK ===================== */
let TNOW=0,POSC=null,TNOW_L=0;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
PERF.EMO={};
/* ---- bölüm zamanları (ses satırlarından otomatik) ---- */
const CHT=2.6;
const T_TITLE10=[E('P1')+.15,S('B1')-.1];
const T_LOBBY=S('P5')-.35;
const CH=[['T6','DÜNYA 1','ZIPLAMA DÜNYASI','#FFD23F'],['P12','DÜNYA 2','LABİRENT','#5FE3CF'],['T15','DÜNYA 3','BÜYÜK YARIŞ','#FF6B6B'],['P21','DÜNYA 4','BUZ DÜNYASI','#8FD3FF'],['P26','FİNAL','TAÇLI MOR CANAVAR','#C9A8FF']].map(([l,a,b,c])=>({t0:S(l)-CHT,t1:S(l)-.1,a,b,c}));
const T_PLAT=CH[0].t1,T_MAZE=CH[1].t1,T_RACE=CH[2].t1,T_ICE=CH[3].t1,T_BOSS=CH[4].t1;
const T_EXIT=E('B19')+.15,T_ROOM2=T_EXIT+.7,T_STORYEND=E('P33')+.6;
const T_BONUS=T_STORYEND+.6,T_BPLAY=T_BONUS+2.8,T_BEND=END-5;
function sceneAt(t){if(t<T_LOBBY)return 'room';if(t<T_PLAT)return 'lobby';if(t<T_MAZE)return 'plat';if(t<T_RACE)return 'maze';if(t<T_ICE)return 'race';if(t<T_BOSS)return 'ice';if(t<T_EXIT)return 'boss';if(t<T_STORYEND)return 'room2';return 'bonus'}
function titleAt(t){for(const c of CH)if(inR(t,c.t0,c.t1))return c;return null}
/* ---- kalpler (hak) ---- */
function hearts(t){let h=3;if(t>=E('B8')+.25)h=2;if(t>=W('P25','ama'))h=1;if(t>=T_EXIT)h=3;return h}
/* ---- yardımcılar ---- */
const HG2={P:430,T:310,B:460,D:220,N:250,C:240};
function wordsOf(l,pre){return LB[l].w.filter(w=>w[2].toLowerCase().replace(/[^a-zçğıöşüi̇]/g,'').startsWith(pre)).map(w=>w[0])}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.15)return l;return null}
function talkLook(k,t){const l=curLine(t);if(l){if(l.who===k)return k==='P'?'T':'P';return l.who}return null}
/* ---- 2B dünya kamerası ---- */
let C2={x:0,y:0,k:1,rot:0};
const GY=880;
/* ---- 2.5D: oyun dünyaları gerçek perspektifli zeminde (Z=0 şeridi eski S2 ile birebir) ---- */
let EL=440,CAMLOCK=0;
function syncCAM(){if(CAMLOCK)return;CAM={x:C2.x,y:C2.y+EL,z:-FOC/C2.k,h:GY-EL*C2.k}}
function S2(X,Y){syncCAM();const p=P3(X,Y,0);return [p[0],p[1]]}
function S3(X,Y,Z){syncCAM();return P3(X,Y,Z)}
const _pp=(a)=>a.map(q=>{const p=P3(q[0],q[1],q[2]);return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ');
function shade(c,k){const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)));return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
/* kutu: x∈[X,X+w], y∈[Y,Y+h], z∈[Z,Z+d] */
function box3(X,Y,Z,w,h,d,front,top,side,sw=5){syncCAM();if(Z-CAM.z<40)return '';const x1=X+w,y1=Y+h,z1=Z+d;let s='';const st=`stroke="${INK}" stroke-width="${(sw*FOC/(Z-CAM.z)).toFixed(2)}" stroke-linejoin="round"`;
 side=side||shade(front,.72);top=top||shade(front,1.22);
 if(CAM.x<X)s+=`<polygon points="${_pp([[X,Y,Z],[X,Y,z1],[X,y1,z1],[X,y1,Z]])}" fill="${side}" ${st}/>`;
 else if(CAM.x>x1)s+=`<polygon points="${_pp([[x1,Y,Z],[x1,Y,z1],[x1,y1,z1],[x1,y1,Z]])}" fill="${side}" ${st}/>`;
 if(CAM.y>y1)s+=`<polygon points="${_pp([[X,y1,Z],[x1,y1,Z],[x1,y1,z1],[X,y1,z1]])}" fill="${top}" ${st}/>`;
 else if(CAM.y<Y)s+=`<polygon points="${_pp([[X,Y,Z],[x1,Y,Z],[x1,Y,z1],[X,Y,z1]])}" fill="${shade(front,.6)}" ${st}/>`;
 s+=`<polygon points="${_pp([[X,Y,Z],[x1,Y,Z],[x1,y1,Z],[X,y1,Z]])}" fill="${front}" ${st}/>`;return s}
/* perspektifli zemin levhası: üst yüz ızgaralı, ön yüz toprak; gaps=[[a,b],...] boşluk */
function slab3(xa,xb,zn,zf,topC,frontC,gaps=[],tile=120,depth=240,lineC){syncCAM();let s='';lineC=lineC||shade(topC,.85);
 let segs=[[xa,xb]];for(const g of gaps){const n=[];for(const [a,b] of segs){if(g[1]<=a||g[0]>=b){n.push([a,b]);continue}if(g[0]>a)n.push([a,g[0]]);if(g[1]<b)n.push([g[1],b])}segs=n}
 for(const [a,b] of segs){s+=`<polygon points="${_pp([[a,0,zn],[b,0,zn],[b,0,zf],[a,0,zf]])}" fill="${topC}"/>`;
  for(let x=Math.ceil(a/tile)*tile;x<=b;x+=tile)s+=`<polyline points="${_pp([[x,0,zn],[x,0,zf]])}" fill="none" stroke="${lineC}" stroke-width="3"/>`;
  for(let z=zn+tile;z<zf;z+=tile)s+=`<polyline points="${_pp([[a,0,z],[b,0,z]])}" fill="none" stroke="${lineC}" stroke-width="2.5"/>`;
  s+=`<polygon points="${_pp([[a,-depth,zn],[b,-depth,zn],[b,0,zn],[a,0,zn]])}" fill="${frontC}" stroke="${INK}" stroke-width="5"/>`;
  for(let x=Math.ceil(a/tile)*tile;x<b;x+=tile)s+=`<polyline points="${_pp([[x,-depth,zn],[x,0,zn]])}" fill="none" stroke="${shade(frontC,.8)}" stroke-width="3"/>`;
  s+=`<polyline points="${_pp([[a,0,zn],[b,0,zn]])}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  /* boşluk kenarlarında yan duvar */
  if(CAM.x>b)s+=`<polygon points="${_pp([[b,-depth,zn],[b,-depth,zf],[b,0,zf],[b,0,zn]])}" fill="${shade(frontC,.7)}" stroke="${INK}" stroke-width="4"/>`;
  if(CAM.x<a)s+=`<polygon points="${_pp([[a,-depth,zn],[a,-depth,zf],[a,0,zf],[a,0,zn]])}" fill="${shade(frontC,.7)}" stroke="${INK}" stroke-width="4"/>`}
 return s}
/* uzak bloklu tepe (voxel basamak) */
function hill3(X,Z,steps,col,u=160){let s='';for(let q=0;q<steps;q++){const w=(steps-q)*u*2;s+=box3(X-w/2,q*u*.7,Z+q*u*.5,w,u*.7,u*3-q*u*.5,q%2?col:shade(col,.92),shade(col,1.15))}return s}
function shadow3(X,Z,r,Y=0){syncCAM();const p=P3(X,Y,Z);return `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${r*p[2]}" ry="${r*.22*p[2]}" fill="#000" opacity=".18"/>`}
/* ---- oyunculuk zaman çizelgesi: [t0,t1,{özellikler}] ---- */
function actAt(list,t){const r={};for(const a of list)if(t>=a[0]&&t<a[1])Object.assign(r,a[2]);return r}
/* ---- ortak: karakter durumundan rig parametresi ---- */
const PS_=.9,TS_=.74;
let SC=null;   /* aktif sahne çıktısı */
function POS(t){const sc=sceneOut(t);const o={_3:{},TG:sc.TG||{}};
 for(const k of ['P','T','B','D','N','C']){const a=sc.A[k];if(!a){o[k]={b:[-9999,0],x:-9999,y:0,s:.01,gy:0,vis:false,air:false,walk:0};continue}
  o[k]={b:[a.x,a.y],x:a.x,y:a.y,s:a.s,gy:a.gy===undefined?a.y:a.gy,vis:a.vis!==false,air:!!a.air,walk:a.walk||0,flip:a.flip||0,a}}
 o.sc=sc;return o}
function faceOf(o,k){if(!k)return [960,540];if(k==='CAM')return [960,500];if(o.TG&&o.TG[k])return o.TG[k];const f=o[k];if(!f||!f.vis)return [960,500];return [f.x,f.y-HG2[k]*.62*f.s]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HG2[k]*1.05*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
function PS(t,o){TNOW_L=t;const f=o.P;const a=(o.sc.act&&o.sc.act.P)||{};const c={S:PS_*f.s,px:f.x,py:f.y+28*PS_*f.s,rot:(a.rot||0)+(f.walk?Math.sin(t*10)*3:0),sx:a.sx||1,sy:(a.sy||1)*(f.walk?1-.04*(1-Math.abs(Math.sin(t*10))):1),yaw:0};
 const look=a.look||talkLook('P',t)||'T';const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/900,-1,1)*.3;
 let eyes='open';if(!a.wide){const ph=(t+.7)%3.6;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),tg,16);Object.assign(c,{eyes,wide:!!a.wide,lid:a.lid||0,brow:a.brow||0,tilt:0,closed:a.closed||'smile',H:a.H||{m:'rest'},sweat:!!a.sweat});
 return PERF.apply('P',t,c)}
function TS(t,o){TNOW_L=t;const f=o.T;const a=(o.sc.act&&o.sc.act.T)||{};const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:(a.rot||0)+Math.sin(t*1.3)*1.2+(f.walk?Math.sin(t*16)*4:0),sx:a.sx||1,sy:(a.sy||1)*(f.walk?1-.05*(1-Math.abs(Math.sin(t*16))):1),yaw:0,glint:true};
 const look=a.look||talkLook('T',t)||'P';const tg=faceOf(o,look);c.yaw=clamp((tg[0]-f.x)/900,-1,1)*.28;
 let eyes='open';if(!a.wide){const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=a.dizzy?[Math.cos(t*9)*16,Math.sin(t*9)*12]:pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide:!!a.wide,lid:a.lid||0,brow:a.brow||0,closed:a.closed||'smile',H:a.H||{m:'rest'},alpha:1});
 return PERF.apply('T',t,c)}
function DS(t,o){const f=o.D;const a=(o.sc.act&&o.sc.act.D)||{};const S_=.56*f.s;const tg=faceOf(o,a.look||'P');const dx=tg[0]-f.x;
 return {S:S_,px:f.x,py:f.y-130*S_,rot:(f.walk?Math.sin(t*16)*5:0)+(a.rot||0),sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*(a.wag?16:6))*24,earL:a.ears||0,earR:-(a.ears||0),eyes:'open',pup:[clamp(dx/40,-11,11),-4],ps:1,mouth:a.mouth||(f.walk?'open':'pant')}}
function CS(t,o){const f=o.C;const a=(o.sc.act&&o.sc.act.C)||{};const tg=faceOf(o,a.look||'CAM');
 return {x:f.x,y:f.y,sc:.8*f.s,pose:a.pose||'sit',yaw:0,tilt:a.tilt||0,eyes:a.eyes||'open',look:[clamp((tg[0]-f.x)/30,-10,10),2],mouth:a.mouth||'w',tail:Math.sin(t*(a.tailF||3))*14,crown:false,lid:a.lid===undefined?.2:a.lid,sy:a.sy||1}}
function BSVG(t,o,a,tg,f,s){const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}const pf=PERF.apply('B',t,{rot:0,sx:1,sy:1,wide:!!a.wide,brow:a.wide?-10:0,lid:0,sweat:!!a.sweat});
 return `<g transform="rotate(${pf.rot.toFixed(2)}) scale(${pf.sx.toFixed(3)} ${pf.sy.toFixed(3)})">${bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:pf.wide,brow:pf.brow,worry:!!a.wide,amp:amp('B',t),mouth:a.wide?'wavy':'smile',prop:t*3,hands:a.hands||[[-170,-120,-150],[170,-120,150]],sweat:pf.sweat,front:true,held:''})}${a.extra||''}</g>`}
function NSVG(t,o,a){const f=o.N;const tg=faceOf(o,a.look||'P');const ex=!!a.ex;
 const st={eyes:'open',look:[clamp((tg[0]-f.x)/40,-9,9),-2],mouth:ex||Math.sin(t*6)>.6?'open':'smile',flash:false,arm:ex?-80+Math.sin(t*16)*25:-40,tail:Math.sin(t*6)*12,rot:0};
 const bowl=`<g transform="translate(0 -95)"><path d="M-70 -20 H70 L50 40 H-50Z" fill="#E8413C" stroke="${INK}" stroke-width="7"/><path d="M-70 -20 H70" stroke="#FFF" stroke-width="10"/>${[-46,-20,8,34,52,-30,20].map((x,i)=>`<circle cx="${x}" cy="${-28-(i>4?16:0)}" r="15" fill="#FFF6D6" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`;
 return dinoSVG(st).replace(/<\/g>$/,bowl+'</g>')}
/* ---- PIP: oyun içindeyken dışarıdaki Bıdık ---- */
function pipOn(t){if(['room','room2','bonus'].includes(sceneAt(t)))return 0;let k=0;for(const l of L){if(l.who!=='B')continue;k=Math.max(k,ramp(t,l.s-.45,l.s-.15)*(1-ramp(t,l.e+.3,l.e+.6)))}
 if(inR(t,S('B12')-.5,E('B13')+.6))k=Math.max(k,ramp(t,S('B12')-.5,S('B12')-.2)*(1-ramp(t,E('B13')+.3,E('B13')+.6)));return k}
function pipSVG(t){const k=pipOn(t);if(k<=0)return '';const x0=1440,y0=40,w=430,h=300;const sc=.88+.12*easeOut(k);
 const cat=inR(t,S('B12')-.5,E('B13')+.6);
 const tg=[x0+w/2+(cat?120:0),y0+h];const f={x:x0+w/2-(cat?50:0),y:y0+h+40};const s=.62;
 const hands=cat?[[-200,-300+Math.sin(t*12)*20,-150],[230,-150,150]]:[[-62,-112,-150],[62,-112,150]];
 const ctl=cat?'':`<g transform="translate(0 -112)"><rect x="-80" y="-30" width="160" height="60" rx="26" fill="#3A3F4A" stroke="${INK}" stroke-width="8"/><circle cx="-38" r="13" fill="#9AA6BE" stroke="${INK}" stroke-width="4"/><circle cx="38" r="13" fill="#E8413C" stroke="${INK}" stroke-width="4"/></g><circle cx="-62" cy="-112" r="22" fill="#B68CF2" stroke="${INK}" stroke-width="8"/><circle cx="62" cy="-112" r="22" fill="#B68CF2" stroke="${INK}" stroke-width="8"/>`;
 const plug=inR(t,S('B18')-.2,E('B18')+.3)?`<g transform="translate(150 -230) rotate(-20)"><rect x="-30" y="-40" width="60" height="80" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/><path d="M-12 -40 V-70 M12 -40 V-70" stroke="${INK}" stroke-width="9"/><path d="M0 40 Q30 120 120 140" fill="none" stroke="${INK}" stroke-width="9"/></g>`:'';
 const a={wide:inR(t,S('B17')-.2,E('B18')+.2)||cat,hands:inR(t,S('B18')-.2,E('B18')+.3)?[[-170,-120,-150],[150,-230,150]]:hands,extra:ctl+plug,sweat:cat};
 const o={P:{x:0,y:0,s:1,vis:false}};
 let catSVG='';if(cat){catSVG=`<g transform="translate(${x0+w/2+130} ${y0+h-28})"><rect x="-90" y="-24" width="180" height="48" rx="20" fill="#3A3F4A" stroke="${INK}" stroke-width="6"/></g>`}
 const b=BSVG(t,o,a,tg,f,s);
 return `<g transform="translate(${x0+w/2} ${y0+h/2}) scale(${sc}) translate(${-x0-w/2} ${-y0-h/2})" opacity="${k}"><clipPath id="pipC"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="28"/></clipPath><g clip-path="url(#pipC)"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#C4EBE1"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${x0+i*60}" y="${y0}" width="30" height="${h}" fill="#D3F1E9"/>`).join('')}<rect x="${x0}" y="${y0+h-70}" width="${w}" height="70" fill="#2F9E9B"/>${catSVG}<g transform="translate(${f.x} ${f.y}) scale(${s})">${b}</g>${cat?`<g transform="translate(${x0+w/2+130} ${y0+h-40}) scale(.42)">${CATMINI(t)}</g>`:''}</g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="28" fill="none" stroke="${INK}" stroke-width="8"/><rect x="${x0+18}" y="${y0-18}" width="170" height="40" rx="20" fill="#C9A8FF" stroke="${INK}" stroke-width="5"/><text x="${x0+103}" y="${y0+11}" font-size="24" text-anchor="middle" fill="#1B1B1F">DIŞARIDA</text></g>`}
/* küçük uyuyan kedi (PIP için) */
function CATMINI(t){return `<g stroke="${INK}" stroke-width="8"><ellipse cx="0" cy="-60" rx="120" ry="70" fill="#B9BEC9"/><circle cx="-90" cy="-110" r="58" fill="#B9BEC9"/><path d="M-130 -150 L-120 -195 L-95 -160Z M-70 -158 L-55 -200 L-40 -158Z" fill="#B9BEC9"/><path d="M-112 -112 q10 8 20 0 M-82 -112 q10 8 20 0" fill="none" stroke-width="6"/><text x="-10" y="-190" font-size="56" fill="#5A6070" stroke="none">z</text><text x="30" y="-235" font-size="44" fill="#5A6070" stroke="none" opacity="${.5+.5*Math.sin(t*3)}">z</text></g>`}
/* ---- HUD ---- */
function hudSVG(t){const sc=sceneAt(t);if(!['lobby','plat','maze','race','ice','boss'].includes(sc))return '';const h=hearts(t);let s='';
 for(let i=0;i<3;i++){const on=i<h;const lostAt=i===2?E('B8')+.25:(i===1?W('P25','ama'):-9);const pop=on?1:1+Math.max(0,1-(t-lostAt)/.5)*.6;const flash=(i===0&&h===1&&inR(t,S('B17'),E('B17')+1.5))?(Math.sin(t*14)>0?1:.4):1;
  s+=`<g transform="translate(${70+i*80} 70) scale(${pop})" opacity="${on?flash:(t-lostAt<.6?1-(t-lostAt)/.6:.25)}"><path d="M0 18 C-40 -14 -26 -40 0 -22 C26 -40 40 -14 0 18Z" fill="${on?'#FF4D6D':'#555'}" stroke="${INK}" stroke-width="6"/></g>`}
 const nm={lobby:'BAŞLANGIÇ',plat:'DÜNYA 1',maze:'DÜNYA 2',race:'DÜNYA 3',ice:'DÜNYA 4',boss:'FİNAL'}[sc];
 s+=`<g transform="translate(320 70)"><rect x="0" y="-28" width="${nm.length*22+40}" height="56" rx="16" fill="#1B1B26" opacity=".8"/><text x="20" y="12" font-size="34" fill="#FFD23F" font-family="monospace" font-weight="bold">${nm}</text></g>`;
 return s}
/* ---- bölüm başlık kartı (piksel geçiş) ---- */
function titleSVG(t){const c=titleAt(t);if(!c)return '';const u=(t-c.t0)/(c.t1-c.t0);let s='';const N=16,M=9;
 const cover=u<.25?u/.25:(u>.8?(1-u)/.2:1);
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const d=RND2(i*31+j*7)*.6;const k=clamp((cover-d)/.4);if(k<=0)continue;const sz=120*k;s+=`<rect x="${i*120+60-sz/2}" y="${j*120+60-sz/2}" width="${sz}" height="${sz}" fill="#1B1B26"/>`}
 const tk=clamp((u-.2)/.15)*(1-clamp((u-.78)/.12));if(tk>0){const sc=back(Math.min(1,tk));s+=`<g transform="translate(960 470) scale(${sc})" opacity="${tk}"><text y="-40" font-size="70" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-weight="bold">${c.a}</text><text y="70" font-size="110" text-anchor="middle" fill="${c.c}" stroke="${INK}" stroke-width="14" paint-order="stroke" font-weight="bold">${c.b}</text>${[0,1,2].map(i=>`<path transform="translate(${-90+i*90} 170) scale(${i<hearts(t)?1.2:1})" d="M0 18 C-40 -14 -26 -40 0 -22 C26 -40 40 -14 0 18Z" fill="${i<hearts(t)?'#FF4D6D':'#555'}" stroke="#FFF" stroke-width="5"/>`).join('')}</g>`}
 return s}
/* ===================== ODA (3B) — giriş ve dönüş ===================== */
const RX=1500,RZ=2200,RY=4200;const TVR={X:0,Y:720,W:900,H:520};const SOFA={X:-750,Z:2110};const SEAT=190;
function frL(x,zf,W,fy=925){const d=Math.max(W/1.92,560);const z=zf-d;const sF=FOC/d;const y=380;return {x,y,z,h:fy-y*sF}}
function rectW(x0,y0,x1,y1,z,fill,extra=''){return poly([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],fill,extra)}
const SUCK_T=[E('B3')+.05,E('B3')+1.55],DIVE_T=[E('P4')+.05,E('P4')+1.55],CATSUCK=[E('P32')+.05,E('P32')+1.5];
const ROOMCAMS=[[0,frL(-80,2000,1500,1040),40],[T_TITLE10[1],frL(0,1800,2700),60],[S('P2')-.1,frL(-80,1600,1750),40],[S('B2')-.1,frL(260,1700,1950,870),40],[S('T2')-.1,frL(150,1620,1850),40],
 [S('P3')-.1,frL(120,1620,2050),40],[S('T3')-.1,frL(180,1650,2050),40],[S('B3')-.1,frL(220,1700,2050),30],[SUCK_T[0],frL(150,1900,2500),30],[S('P4')-.1,frL(-100,1600,1750),40],[DIVE_T[0],frL(0,1900,2500),30],
 [T_ROOM2,frL(0,1800,2700),40],[S('T30')-.1,frL(100,1650,1850),40],[S('B20')-.1,frL(230,1700,2050),40],[S('P32')-.1,frL(250,1750,1950),40],[CATSUCK[0],frL(150,1900,2400),30],[S('T31')-.1,frL(0,1650,1950),40],[S('P33')-.1,frL(-100,1600,1750),50]];
function roomCam(t){let i=0;for(let j=0;j<ROOMCAMS.length;j++)if(t>=ROOMCAMS[j][0])i=j;const a=ROOMCAMS[i],t1=ROOMCAMS[i+1]?ROOMCAMS[i+1][0]:t+5;const u=easeIO(clamp((t-a[0])/(t1-a[0])));return {x:a[1].x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h}}
function tvScreenPts(){const a=P3(TVR.X-TVR.W/2,TVR.Y+TVR.H/2,RZ-4),b=P3(TVR.X+TVR.W/2,TVR.Y-TVR.H/2,RZ-4);return [a[0],a[1],b[0],b[1]]}
function swirl(t,cx,cy,r,col='#8E7CF0'){let s='';for(let i=0;i<5;i++){const a=t*4+i*1.256;s+=`<path d="M${cx} ${cy} q${Math.cos(a)*r*.6} ${Math.sin(a)*r*.6} ${Math.cos(a+1.2)*r} ${Math.sin(a+1.2)*r}" stroke="${['#FFD23F','#5FE3CF','#FF8FC0','#C9A8FF','#FFFFFF'][i]}" stroke-width="${r*.08}" fill="none" stroke-linecap="round"/>`}return s}
function roomTV(t){const [x0,y0,x1,y1]=tvScreenPts();const w=x1-x0,h=y1-y0;let g=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#2A1E5C"/>`;
 const cx=(x0+x1)/2,cy=(y0+y1)/2;const suck=t<T_TITLE10[0]||inR(t,SUCK_T[0]-.3,DIVE_T[1]+.3)||inR(t,CATSUCK[0]-.3,CATSUCK[1]+.3);
 if(suck)g+=`<circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)*.45}" fill="#5A2E9C"/>`+swirl(t,cx,cy,Math.min(w,h)*.45);
 else if(t>=S('T31')-.3){/* Mırmır oyunda, canavara biniyor */g+=`<rect x="${x0}" y="${y1-h*.25}" width="${w}" height="${h*.25}" fill="#3DA34B"/>`+`<g transform="translate(${cx+Math.sin(t*2)*w*.2} ${y1-h*.25}) scale(${h/1400})">${monSVG(t,{crown:false,cute:1})}<g transform="translate(-20 -560) scale(1.6)">${CATMINI(t).replace(/<text[^>]*>z<\/text>/g,'')}</g></g>`}
 else{g+=`<text x="${cx}" y="${cy-h*.08}" font-size="${h*.16}" text-anchor="middle" fill="#FFD23F" font-family="monospace" font-weight="bold">CANAVAR OYUNU</text><text x="${cx}" y="${cy+h*.15}" font-size="${h*.08}" text-anchor="middle" fill="#FFF" font-family="monospace" opacity="${.5+.5*Math.sin(t*5)}">BAŞLAMAK İÇİN GÖZLÜĞÜ TAK</text>`}
 return g}
function roomBg(t){let h='';
 h+=`<rect x="-200" y="-200" width="2400" height="1500" fill="#CDEFE6"/><g filter="url(#dofF)">`;
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#B4E0D5')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#ABDACE');
 h+=rectW(-RX,0,RX,RY,RZ,'#C4EBE1');for(let x=-RX;x<RX;x+=110)h+=rectW(x,320,x+55,RY,RZ-1,'#D3F1E9');
 h+=rectW(-RX,0,RX,300,RZ-2,'#2F9E9B')+rectW(-RX,300,RX,330,RZ-3,'#55C2BC')+rectW(-RX,0,RX,40,RZ-3,'#F4F1EA')+'</g>';
 h+=rectW(-1300,1000,-950,1350,RZ-3,'#E8A35A',`stroke="${INK}" stroke-width="4"`)+rectW(-1275,1025,-975,1325,RZ-4,'#FFE1B0');
 h+=rectW(950,1050,1300,1330,RZ-3,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+rectW(975,1075,1275,1305,RZ-4,'#2A1E5C');
 /* TV */h+=rectW(TVR.X-TVR.W/2-24,TVR.Y-TVR.H/2-24,TVR.X+TVR.W/2+24,TVR.Y+TVR.H/2+24,RZ-3,'#1B1B26',`stroke="${INK}" stroke-width="4"`)+roomTV(t);
 h+=rectW(-260,0,260,TVR.Y-TVR.H/2-24,RZ-3,'#8A5A3A',`stroke="${INK}" stroke-width="4"`);
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#E8B07A')+poly([[-RX,1,RZ-320],[RX,1,RZ-320],[RX,1,RZ],[-RX,1,RZ]],'url(#aoF)');
 for(let x=-RX;x<=RX;x+=150){const a=P3(x,1,Math.max(CAM.z+120,-600)),b=P3(x,1,RZ);h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#D39A62" stroke-width="3"/>`}
 {const a=[],b=[];for(let i=0;i<44;i++){const u=i/44*6.283;a.push([Math.cos(u)*900,2,1650+Math.sin(u)*360]);b.push([Math.cos(u)*820,3,1650+Math.sin(u)*310])}h+=poly(a,'#8E7CF0',`stroke="${INK}" stroke-width="4"`)+poly(b,'none',`stroke="#C9BEFF" stroke-width="6" stroke-dasharray="18 14"`)}
 /* TV ışığı */{const [x0,y0,x1,y1]=tvScreenPts();h+=`<ellipse cx="${(x0+x1)/2}" cy="${(y0+y1)/2}" rx="${(x1-x0)*.9}" ry="${(y1-y0)*.9}" fill="url(#tvG)" opacity=".7"/>`}
 return h}
function roomItems(t){const r=[];const z=Z=>FOC/Math.max(30,Z-CAM.z);
 r.push([z(SOFA.Z+60),cub(SOFA.X,SOFA.Z+55,860,90,420,'#F7A27A','#F28C5A','#D9764A')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z-20,860,170,SEAT,'#FFB892','#F28C5A','#D9764A')+cub(SOFA.X-470,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')+cub(SOFA.X+470,SOFA.Z-20,90,200,290,'#FFB892','#E87F4E','#D06E40')]);
 /* masa (gözlük için) */r.push([z(1880),cub(760,1880,340,180,240,'#C98C52','#A86E3C','#8E5A30')]);
 if(inR(t,T_ROOM2,CATSUCK[0]-.2)&&!inR(t,S('P32')-.4,CATSUCK[0]))r.push([z(1880)+.001,bill(760,240,1860,GOG(0))]);
 return r}
/* sanal gözlük */
function GOG(on){return `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="-95" y="-42" width="190" height="84" rx="30" fill="#3A3F4A"/><rect x="-80" y="-30" width="72" height="56" rx="18" fill="${on?'#5FE3CF':'#2A2E36'}"/><rect x="8" y="-30" width="72" height="56" rx="18" fill="${on?'#FF8FC0':'#2A2E36'}"/><path d="M-95 0 H-130 M95 0 H130" stroke-width="12"/></g>`}
function roomScene(t){CAM=roomCam(t);const A={},act={P:{},T:{},D:{},C:{}};const st=(k,X,Y,Z,extra={})=>{const p=P3(X,Y,Z),g=P3(X,extra.gyY||0,Z);A[k]=Object.assign({x:p[0],y:p[1],s:p[2],gy:g[1],vis:Z-CAM.z>150},extra)};
 const cold=t<T_TITLE10[0];
 /* Pofi */let PX=-320,PZ=1560;
 if(cold){PX=-330;PZ=1950}
 if(inR(t,DIVE_T[0],DIVE_T[1])){const u=ramp(t,DIVE_T[0],DIVE_T[1]);const ux=easeIn(u);st('P',lerp(-320,0,ux),lerp(0,TVR.Y-60,ux)+Math.sin(u*Math.PI)*200,lerp(1560,RZ-30,ux),{air:1});A.P.s*=1-u*.85;act.P={rot:u*720,wide:1,closed:'flat',H:{m:'up'}}}
 else if(t>=DIVE_T[1]&&t<T_ROOM2)A.P={vis:false,x:-9999,y:0,s:.01};
 else if(t>=T_ROOM2){const u=ramp(t,T_ROOM2,T_ROOM2+.6);st('P',lerp(0,-320,u),Math.sin(u*Math.PI)*260,lerp(RZ-60,1560,u),{air:u<1})}
 else st('P',PX,0,PZ);
 /* Pıtır */let TX=150,TZ=1520,TY=0;
 if(cold){st('T',0,lerp(320,380,ramp(t,0,3)),RZ-80,{air:1});act.T={rot:Math.sin(t*20)*12,sy:1.2+.1*Math.sin(t*14),wide:1,closed:'flat',H:{m:'up'}}}
 else if(inR(t,S('T2')+.4,SUCK_T[0])){const u=easeIO(ramp(t,S('T2')+.4,E('T2')));TX=lerp(150,270,u);TZ=lerp(1520,1560,u);if(inR(t,S('T2'),E('T2')))TY=Math.abs(Math.sin(t*12))*40;st('T',TX,TY,TZ,{walk:u>0&&u<1?2:0})}
 else if(inR(t,SUCK_T[0],SUCK_T[1])){const u=ramp(t,SUCK_T[0],SUCK_T[1]),ux=u*u;st('T',lerp(270,0,ux),lerp(0,TVR.Y-60,ux)+Math.sin(u*Math.PI)*120,lerp(1560,RZ-30,ux),{air:1});A.T.s*=1-u*.85;act.T={rot:u*900,wide:1,closed:'flat',H:{m:'up'},sy:1+u*.4}}
 else if(t>=SUCK_T[1]&&t<T_ROOM2)A.T={vis:false,x:-9999,y:0,s:.01};
 else if(t>=T_ROOM2){const u=ramp(t,T_ROOM2+.15,T_ROOM2+.75);st('T',lerp(0,150,u),Math.sin(u*Math.PI)*220,lerp(RZ-60,1520,u),{air:u<1})}
 else st('T',t<S('T2')+.4?150:380,0,t<S('T2')+.4?1520:1620);
 /* Bıdık */st('B',650,0,1720);
 /* Fıstık, Mırmır, Dino */st('D',-820,0,1380);st('N',-560,SEAT,2040,{gyY:SEAT});
 let CX=-950,CY=SEAT,CZ=2040;if(t>=T_ROOM2){if(t<S('B20')+.3){CX=-950}else if(t<CATSUCK[0]){const u=easeIO(ramp(t,S('B20')+.3,S('P32')));CX=lerp(-950,760,u);CY=lerp(SEAT,240,u)+Math.sin(u*Math.PI)*260;CZ=lerp(2040,1860,u)}
  else{const u=ramp(t,CATSUCK[0],CATSUCK[1]),ux=u*u;CX=lerp(760,0,ux);CY=lerp(240,TVR.Y-60,ux)+Math.sin(u*Math.PI)*150;CZ=lerp(1860,RZ-30,ux)}}
 if(t>=CATSUCK[1])A.C={vis:false,x:-9999,y:0,s:.01};else st('C',CX,CY,CZ,{gyY:CY>=SEAT-1&&CX<-500?SEAT:0});if(A.C.vis&&t>=CATSUCK[0])A.C.s*=1-ramp(t,CATSUCK[0],CATSUCK[1])*.85;
 /* oyunculuk */
 if(!cold&&t<T_LOBBY){
  if(inR(t,S('P2'),E('P2')+.3))act.P={look:'B',lid:.35,H:{m:'hips'}};
  if(inR(t,S('P3'),E('P3')+.2))act.P={look:'T',H:{m:'point',tg:'T',len:200},wide:t>W('P3','tabii')};
  if(inR(t,S('T2'),E('T2')))act.T={look:'B',H:{m:'up'}};
  if(inR(t,S('T3'),SUCK_T[0]))act.T={look:'CAM',H:{m:'up'},wide:1};
  if(inR(t,SUCK_T[0],S('P4')))act.P={look:'T',wide:1,closed:'flat',H:{m:'cup'}};
  if(inR(t,S('P4'),DIVE_T[0]))act.P={look:'CAM',H:{m:'hips'},brow:-6}}
 if(cold)act.P={look:'T',wide:1,closed:'flat',H:{m:'point',tg:'T',len:260},rot:6+Math.sin(t*18)*4};
 if(t>=T_ROOM2){if(t<S('T30'))act.P={look:'CAM',H:{m:'up'}};if(inR(t,S('P32'),T_STORYEND))act.P={look:t<S('P33')?'C':'CAM',wide:t<S('P33'),closed:t<S('P33')?'flat':'smile',H:{m:t<S('P33')?'cup':'wave'}};if(inR(t,S('T30'),S('B20')))act.T={look:'B',H:{m:'shrug'}};if(t>=S('P32'))act.T={look:t<S('P33')?'C':'P',wide:1,closed:'flat',H:{m:'cup'}}}
 act.C={pose:t<T_ROOM2?'loaf':'sit',eyes:t<S('B20')?'closed':'open',look:t>=S('P32')?'CAM':'P',lid:.3};
 act.D={look:t<T_LOBBY?'T':'P',wag:t>=T_ROOM2&&t<T_ROOM2+2};
 /* Bıdık eli/gözlük */
 let bh=[[-170,-120,-150],[170,-120,150]],bx='';
 if(t<S('T2')+.6&&!cold){bh=[[-120,-330,-150],[120,-330,150]];bx=`<g transform="translate(0 -360)">${GOG(1)}</g>`}
 if(inR(t,SUCK_T[0],T_ROOM2))bh=[[-210,-300,-150],[210,-300,150]];
 const bwide=inR(t,S('B3'),DIVE_T[1]+.4)||inR(t,CATSUCK[0],CATSUCK[1]+.5);
 const TG={TV:(()=>{const s=tvScreenPts();return [(s[0]+s[2])/2,(s[1]+s[3])/2]})()};
 const bLook=t<S('T2')?(curLine(t)&&curLine(t).who==='B'?'P':'B'):(bwide?'TV':(talkLook('B',t)||'T'));
 return {A,act,TG,mode:'3d',bg:roomBg(t),items:roomItems(t),B:{a:{hands:bh,extra:bx,wide:bwide},look:bLook},N:{a:{ex:bwide}},
  fg:(o)=>{let s='';/* gözlük Pıtır'ın yüzünde */if(o.T.vis&&inR(t,E('T2')-.1,SUCK_T[1])){const e=$('TeyeO').getBoundingClientRect();if(e.width>4){const cx=e.left+e.width/2,cy=e.top+e.height/2,rw=e.width*.78,rh=e.height*.66,sw=Math.max(4,e.width*.07),sl=e.width*.28;s+=`<g stroke-linecap="round"><path d="M${cx-rw-sl} ${cy+rh*.15} L${cx-rw} ${cy} M${cx+rw} ${cy} L${cx+rw+sl} ${cy+rh*.15}" stroke="${INK}" stroke-width="${sw*2.2}"/><path d="M${cx-rw-sl} ${cy+rh*.15} L${cx-rw} ${cy} M${cx+rw} ${cy} L${cx+rw+sl} ${cy+rh*.15}" stroke="#3A3F4A" stroke-width="${sw*1.2}"/><rect x="${cx-rw}" y="${cy-rh}" width="${2*rw}" height="${2*rh}" rx="${rh*.8}" fill="#5FE3CF" fill-opacity=".38" stroke="#3A3F4A" stroke-width="${sw*1.6}"/><rect x="${cx-rw}" y="${cy-rh}" width="${2*rw}" height="${2*rh}" rx="${rh*.8}" fill="none" stroke="${INK}" stroke-width="${sw*.5}"/><path d="M${cx-rw*.6} ${cy-rh*.45} Q${cx-rw*.2} ${cy-rh*.75} ${cx+rw*.1} ${cy-rh*.6}" fill="none" stroke="#FFF" stroke-width="${sw*.9}" opacity=".8"/></g>`}}
   if(o.C.vis&&inR(t,S('P32')+.6,CATSUCK[1])){const f=[o.C.x,o.C.y-150*o.C.s];s+=`<g transform="translate(${f[0]} ${f[1]}) scale(${o.C.s*.55})">${GOG(1)}</g>`}
   return s},
  clipT:cold?(()=>{const [x0,y0,x1,y1]=tvScreenPts();return `M-100 -100 H2100 V1200 H-100Z M${x0} ${y0} V${y1} H${x1} V${y0}Z`})():null}}
/* ===================== OYUN DÜNYALARI (2B) ===================== */
const kpx=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const u=easeIO((t-K[i][0])/(K[i+1][0]-K[i][0]));return lerp(K[i][1],K[i+1][1],u)}return K[K.length-1][1]};
const isMov=(t,K)=>{for(let i=0;i<K.length-1;i++)if(t>=K[i][0]&&t<K[i+1][0]&&K[i][1]!==K[i+1][1])return 1;return 0};
function act2(o){return o}
/* dünya → ekran aktör */
function A2(X,Y,scl=1,extra={}){const p=S2(X,Y),g=S2(X,extra.gyY||0);return Object.assign({x:p[0],y:p[1],s:C2.k*scl,gy:g[1],vis:p[0]>-400&&p[0]<2320},extra)}
/* ---- piksel/blok çizim yardımcıları ---- */
function blk(X,Y,s,fill,top){return box3(X,Y,-s/2,s,s,s,fill,top||shade(fill,1.2))}
function coin(X,Y,t,i){const [x,y]=S2(X,Y);const sq=Math.abs(Math.cos(t*4+i));return `<ellipse cx="${x}" cy="${y}" rx="${26*C2.k*Math.max(.15,sq)}" ry="${30*C2.k}" fill="#FFD23F" stroke="${INK}" stroke-width="${5*C2.k}"/>`}
function sky(c1,c2){return `<defs><linearGradient id="skyL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="-300" y="-300" width="2600" height="1700" fill="url(#skyL)"/>`}
function pixCloud(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h40 v-20 h40 v-20 h60 v20 h40 v20 h40 v40 h-220Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/></g>`}
/* ---- taçlı mor canavar ---- */
function monSVG(t,o={}){const cute=o.cute||0,cry=o.cry||0;const by=Math.sin(t*3)*8;return `<g stroke="${INK}" stroke-width="10" stroke-linejoin="round"><path d="M-260 0 Q-300 -420 0 -460 Q300 -420 260 0Z" fill="#7B3FC4" transform="translate(0 ${by})"/><path d="M-260 0 L-200 -60 L-140 0 L-80 -60 L-20 0 L40 -60 L100 0 L160 -60 L220 0Z" fill="#7B3FC4" stroke-width="8"/><ellipse cx="-90" cy="${-300+by}" rx="${cute?62:52}" ry="${cute?70:46}" fill="#FFF"/><ellipse cx="90" cy="${-300+by}" rx="${cute?62:52}" ry="${cute?70:46}" fill="#FFF"/><circle cx="-80" cy="${-292+by}" r="${cute?34:22}" fill="#1B1B26"/><circle cx="100" cy="${-292+by}" r="${cute?34:22}" fill="#1B1B26"/>${cute?`<circle cx="-70" cy="${-305+by}" r="10" fill="#FFF" stroke="none"/><circle cx="110" cy="${-305+by}" r="10" fill="#FFF" stroke="none"/>`:''}${cute?'':`<path d="M-150 ${-370+by} L-40 ${-330+by} M150 ${-370+by} L40 ${-330+by}" stroke-width="16"/>`}<path d="${cute?`M-70 ${-180+by} Q0 ${-140+by} 70 ${-180+by}`:`M-140 ${-190+by} Q0 ${-80+by} 140 ${-190+by} Z`}" fill="${cute?'none':'#3A1060'}"/>${cute?'':[-100,-50,0,50,100].map(x=>`<path d="M${x-18} ${-185+by} l18 34 l18 -34z" fill="#FFF" stroke-width="5"/>`).join('')}${cry?[-90,90].map(x=>`<path d="M${x} ${-250+by} q-14 ${60+40*Math.abs(Math.sin(t*4))} 0 ${90+40*Math.abs(Math.sin(t*4))} q14 -30 0 -90Z" fill="#8FD3FF" stroke-width="5"/>`).join(''):''}${o.crown!==false?`<g transform="translate(0 ${-470+by+(o.crownY||0)}) rotate(${o.crownR||0})"><path d="M-120 0 L-120 -90 L-60 -40 L0 -110 L60 -40 L120 -90 L120 0Z" fill="#FFD23F" stroke-width="9"/><circle cx="0" cy="-30" r="16" fill="#E8413C" stroke-width="5"/>${o.glow?`<circle r="${150+20*Math.sin(t*20)}" cy="-50" fill="#FFF" opacity="${o.glow}" stroke="none"/>`:''}</g>`:''}</g>`}
/* ---- kare eller (oyun içinde "ellerim kare kare") ---- */
function squareHands(o){let s='';for(const [pre,k,col] of [['Phand','P','#3EC7B6'],['Thand','T','#FF9EC4']]){if(!o[k].vis)continue;for(const h of ['L','R']){const e=$(pre+h);const r=+e.getAttribute('r');s+=`<rect x="${+e.getAttribute('cx')-r}" y="${+e.getAttribute('cy')-r}" width="${2*r}" height="${2*r}" fill="${col}" stroke="${INK}" stroke-width="${e.getAttribute('stroke-width')}"/>`}}return s}
/* ===== LOBİ ===== */
function lobbyScene(t){C2={x:0,y:0,k:1,rot:0};const t0=T_LOBBY;
 const fall=(d)=>{const u=ramp(t,t0+d,t0+d+.7);return u<1?(1-u*u)*900:0};
 const A={P:A2(-280,fall(0),1,{air:t<t0+.7}),T:A2(220,fall(.25),1,{air:t<t0+.95})};
 let bg=sky('#1B1B40','#5A2E9C');for(let i=0;i<40;i++){const x=(RND2(i)*2200+t*40*(1+RND2(i+3)))%2200-140,y=RND2(i+7)*800;bg+=`<rect x="${x}" y="${y}" width="${20+RND2(i)*30}" height="${20+RND2(i)*30}" fill="${['#FFD23F','#5FE3CF','#FF8FC0','#8FD3FF'][i%4]}" opacity=".7" transform="rotate(${t*30+i*20} ${x} ${y})"/>`}
 bg+=slab3(-2400,2400,-320,1600,'#8E7CF0','#3B2A7A');for(const X of [-1300,1100])bg+=box3(X,0,500,240,240,240,'#5A3FC0','#8E7CF0');
 bg+=`<text x="960" y="200" font-size="64" text-anchor="middle" fill="#FFD23F" font-family="monospace" font-weight="bold" opacity="${clamp((t-t0-1)/.5)}">OYUNA HOŞ GELDİNİZ</text>`;
 const act={P:{look:t<S('B4')?'T':'CAM'},T:{look:t<S('B4')?'P':'CAM'}};
 if(inR(t,S('P5'),E('P5')))act.P={H:{m:'cup'},dizzy:1,look:'T'};
 if(inR(t,S('T4'),E('T4')+.2))act.T={wide:1,closed:'flat',look:'CAM',H:{m:'cup'}};
 if(inR(t,S('B5'),E('P6')))act.P={wide:1,closed:'flat',H:{m:'head'}};
 if(inR(t,S('T5'),T_PLAT))act.T={H:{m:'up'},look:'CAM'};
 return {A,act,bg,mode:'2d',fg:o=>squareHands(o)}}
/* ===== DÜNYA 1: ZIPLAMA ===== */
const PL_COINS=[];for(let i=0;i<10;i++)PL_COINS.push([700+i*70,230+Math.sin(i*.8)*60]);
for(let i=0;i<6;i++)PL_COINS.push([1900+i*110,320]);
const FLAGX=3000;
function platScene(t){const t0=T_PLAT;
 const hopsT=wordsOf('T7','hop'),bonk=W('P8','kafama'),bonk2=W('P10','zengin');
 const TK=[[t0,300],[S('T6'),300],[E('T6')+.3,1450],[S('T10')+.6,1450],[S('T10')+2.4,FLAGX-120]];
 const PK=[[t0,0],[S('P7'),0],[E('P7'),500],[bonk-.6,500],[bonk-.2,820],[bonk2-.7,820],[bonk2-.3,1150],[S('T10')+.6,1150],[S('T10')+2.6,FLAGX-330]];
 let TX=kpx(t,TK),PX=kpx(t,PK),TY=0,PY=0;
 for(const h of hopsT)if(inR(t,h-.05,h+.42))TY=hop(t,h-.05,h+.42,170+hopsT.indexOf(h)*60);
 if(inR(t,S('T6'),E('T6')+.3))TY=Math.abs(Math.sin((t-S('T6'))*6))*90;
 if(inR(t,bonk2-.45,bonk2+.05))PY=hop(t,bonk2-.45,bonk2+.15,200);
 const flip=inR(t,W('T9','baş')-.1,E('B8')+.25);const fk=clamp(ramp(t,W('T9','baş')-.1,W('T9','baş')+.3))*(1-ramp(t,E('B8'),E('B8')+.25));
 if(flip){TY+=Math.abs(Math.sin(t*7))*120;PY+=Math.abs(Math.sin(t*7+1))*100}
 if(inR(t,E('B8'),E('B8')+.5)){const u=ramp(t,E('B8'),E('B8')+.5);TY=(1-u)*200;PY=(1-u)*200}
 C2={x:(PX+TX)/2+40,y:0,k:1,rot:fk*180};
 if(inR(t,bonk-.8,E('P9')))C2={x:PX+150,y:40,k:1.25,rot:0};
 if(inR(t,S('T10')+2.2,T_MAZE))C2={x:FLAGX-200,y:0,k:.95,rot:0};
 const A={P:A2(PX,PY,1,{air:PY>5,walk:isMov(t,PK)}),T:A2(TX,TY,1,{air:TY>5,walk:isMov(t,TK)&&TY<5?2:0})};
 /* arka plan */
 let bg=sky('#5BC0FF','#CFF2FF');
 for(let i=0;i<8;i++){const x=((i*420-C2.x*.2)%3400+3400)%3400-500;bg+=pixCloud(x,90+RND2(i)*160,1+RND2(i+2))}
 for(let i=0;i<9;i++)bg+=hill3(i*900-1400,2200,3+(i%3),i%2?'#5FCB6E':'#4FB85A',150);
 bg+=slab3(-1600,FLAGX+1600,-320,1500,'#5FCB6E','#C98C52');
 /* yüzen bloklar + ! blok */
 for(let i=0;i<5;i++)bg+=blk(1600+i*120,360,120,'#E8A35A');
 const bb=inR(t,bonk2-.1,bonk2+.25)?Math.sin(ramp(t,bonk2-.1,bonk2+.25)*Math.PI)*30:0;
 {bg+=box3(1100,520+bb,-60,120,120,120,t<bonk2?'#FFD23F':'#A86E3C',t<bonk2?'#FFE97A':'#C98C52');if(t<bonk2){const q=S3(1160,520+bb+28,-60);bg+=`<text x="${q[0]}" y="${q[1]}" font-size="${84*q[2]}" text-anchor="middle" fill="#E8413C" stroke="${INK}" stroke-width="${5*q[2]}" paint-order="stroke" font-weight="bold">!</text>`}}
 /* paralar (Pıtır geçince toplanır) */
 PL_COINS.forEach(([X,Y],i)=>{const got=TX>X-30&&t<S('T10');const tg=got?(PL_COINS[i].g=PL_COINS[i].g||t):0;if(!got||t-PL_COINS[i].g<.3){const up=got?(t-PL_COINS[i].g)*600:0;bg+=coin(X,Y+up,t,i)}});
 /* bayrak */{const [x,y]=S2(FLAGX,0);const ph=S2(FLAGX,700);const fl=t>=S('T10')+2.4?Math.min(1,(t-S('T10')-2.4)/.8):0;bg+=`<rect x="${x-8}" y="${ph[1]}" width="16" height="${y-ph[1]}" fill="#EDEFF5" stroke="${INK}" stroke-width="5"/><path d="M${x+8} ${lerp(ph[1]+20,y-160,fl)} l160 50 l-160 50Z" fill="#3DA34B" stroke="${INK}" stroke-width="5"/>`}
 /* düşen blok (Pofi'nin kafasına) */
 let fg='';if(inR(t,bonk-.5,bonk+.8)){const u=ramp(t,bonk-.5,bonk);const Y=u<1?lerp(900,430,u*u):430+Math.sin((t-bonk)*12)*30*Math.exp(-(t-bonk)*5)+(t-bonk)*-600;const [x,y]=S2(PX-60,Y+120);fg+=`<rect x="${x}" y="${y}" width="${120*C2.k}" height="${120*C2.k}" fill="#E8A35A" stroke="${INK}" stroke-width="5" transform="rotate(${t>bonk?(t-bonk)*200:0} ${x+60*C2.k} ${y+60*C2.k})"/>`}
 if(t>=bonk&&t<bonk+1.2){const u=(t-bonk)/1.2;fg+=coin(PX,430+u*500,t,1)}
 if(t>=bonk2&&t<bonk2+1.2){const u=(t-bonk2)/1.2;fg+=coin(1100,640+u*400,t,2)}
 /* gölge (T10) */const sw=W('T10','ama');if(inR(t,sw-.2,sw+1.6)){const u=ramp(t,sw-.2,sw+1.6);fg+=`<ellipse cx="${2400-u*3200}" cy="540" rx="900" ry="700" fill="#000" opacity="${.45*Math.sin(u*Math.PI)}"/>`}
 /* oyunculuk */
 const act={P:{},T:{}};
 if(inR(t,S('T6'),E('T7')))act.T={look:'CAM',H:{m:'up'}};
 if(inR(t,S('P7'),E('P7')))act.P={look:'T',H:{m:'shrug'},lid:.2};
 if(inR(t,bonk-.1,E('P9')+.2))act.P={wide:t<bonk+1,closed:'flat',H:{m:'head'},dizzy:1,sy:t<bonk+.3?1-.25*Math.exp(-(t-bonk)*8):1,brow:-8};
 if(inR(t,S('T8'),E('T8')))act.T={look:'P',wide:1,H:{m:'point',tg:'P',len:200}};
 if(inR(t,S('P10'),E('P10')))act.P={look:'CAM',H:{m:'up'}};
 if(flip){act.P={wide:1,closed:'flat',H:{m:'up'}};act.T={wide:1,closed:'flat',H:{m:'up'}}}
 if(inR(t,E('B8')+.3,E('P11')))act.P={dizzy:1,closed:'flat',lid:.4,H:{m:'head'}};
 if(inR(t,S('T10'),T_MAZE))act.T={look:t<W('T10','ama')?'CAM':'SHD',wide:t>W('T10','ama'),H:{m:t<W('T10','ama')?'up':'cup'}};
 return {A,act,bg,mode:'2d',fg:o=>fg+squareHands(o),TG:{SHD:[400,300]}}}
/* ===== DÜNYA 2: LABİRENT (üstten) ===== */
const MZ=["###############","#.....#.......#","#.##.##.####..#","#.#.......#...#","#.#.###.#.#.#.#","#...#...#...#.#","#.#...#.###...E","###############"];
const MC=112,MO=[120,92];
const mzc=(c,r)=>[MO[0]+c*MC+MC/2,MO[1]+r*MC+MC/2];
const MPATH=[[1,1],[1,5],[3,5],[3,6],[5,6],[5,5],[7,5],[7,3],[9,3],[9,5],[11,5],[11,6],[13,6]].map(([c,r])=>mzc(c,r));
function pathAt(u){let L_=0;const seg=[];for(let i=0;i<MPATH.length-1;i++){const d=Math.hypot(MPATH[i+1][0]-MPATH[i][0],MPATH[i+1][1]-MPATH[i][1]);seg.push(d);L_+=d}let d=clamp(u)*L_;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const k=d/seg[i];return [lerp(MPATH[i][0],MPATH[i+1][0],k),lerp(MPATH[i][1],MPATH[i+1][1],k)]}d-=seg[i]}return MPATH[MPATH.length-1]}
const BIGDOT=mzc(9,4);
function mazeScene(t){C2={x:0,y:0,k:1,rot:0};const t0=T_MAZE;const eat=W('T13','yedim');
 CAMLOCK=1;CAM={x:0,y:2100,z:-1500,h:-470};const MS=200;
 const m3=(x,y)=>{const c=(x-MO[0])/MC-.5,r=(y-MO[1])/MC-.5;return [(c-7)*MS,(7-r)*MS+MS/2]};/* satır 7 en yakın */
 const UK=[[t0,.1],[S('P14')-.2,.12],[E('T12'),.5],[eat,.62],[E('P15'),.85],[S('T14')+.5,.97],[T_RACE,.97]];
 const u=kpx(t,UK);const tp=pathAt(u),pp=pathAt(Math.max(0,u-.085));let jx=0;if(inR(t,S('T12'),E('T12')))jx=Math.sin(t*9)*30;
 const tw=m3(tp[0]+jx,tp[1]),pw=m3(pp[0],pp[1]);const tq=P3(tw[0],0,tw[1]),pq=P3(pw[0],0,pw[1]);const rs=MS/112;
 const A={T:{x:tq[0],y:tq[1],s:.56*rs*tq[2],gy:tq[1],vis:true,walk:isMov(t,UK)?2:0},P:{x:pq[0],y:pq[1],s:.51*rs*pq[2],gy:pq[1],vis:true,walk:isMov(t,UK)?1:0}};
 const zk={P:-pw[1]+1,T:-tw[1]+2};
 let bg=sky('#16301C','#3E7A46');
 /* uzak orman çizgisi */for(let i=0;i<16;i++){const X=-3200+i*420;bg+=box3(X,0,2600,300,300+RND2(i)*400,300,'#2F7A3C','#3DA34B')}
 /* zemin */bg+=`<polygon points="${_pp([[-7.5*MS-80,0,0],[7.5*MS+80,0,0],[7.5*MS+80,0,8*MS+80],[-7.5*MS-80,0,8*MS+80]])}" fill="#D9B87A" stroke="${INK}" stroke-width="5"/>`;
 for(let c=0;c<=15;c++)bg+=`<polyline points="${_pp([[(c-7.5)*MS,0,0],[(c-7.5)*MS,0,8*MS]])}" fill="none" stroke="#C9A566" stroke-width="2"/>`;
 for(let r=0;r<=8;r++)bg+=`<polyline points="${_pp([[-7.5*MS,0,r*MS],[7.5*MS,0,r*MS]])}" fill="none" stroke="#C9A566" stroke-width="2"/>`;
 bg+=`<polygon points="${_pp([[-7.5*MS-80,-120,0],[7.5*MS+80,-120,0],[7.5*MS+80,0,0],[-7.5*MS-80,0,0]])}" fill="#8A6A3A" stroke="${INK}" stroke-width="5"/>`;
 /* noktalar (zeminde) */
 MZ.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch!=='.')return;const [x,y]=mzc(c,r);const isBig=x===BIGDOT[0]&&y===BIGDOT[1];
  let eaten=false;for(let k=0;k<=40;k++){const q=pathAt(u*k/40);if(Math.hypot(q[0]-x,q[1]-y)<30){eaten=true;break}}
  if(eaten)return;const w=m3(x,y);const q=P3(w[0],isBig?40+6*Math.sin(t*8):18,w[1]);bg+=shadow3(w[0],w[1],isBig?40:14)+`<circle cx="${q[0]}" cy="${q[1]}" r="${(isBig?34:14)*q[2]}" fill="#FFE14D" stroke="${INK}" stroke-width="${(isBig?6:3)*q[2]}"/>`}));
 /* duvarlar: uzaktan yakına, öğe olarak sıralı */
 const items=[];
 MZ.forEach((row,r)=>[...row].forEach((ch,c)=>{const X=(c-7.5)*MS,Z=(7-r)*MS;
  if(ch==='#'){items.push([-Z-MS*.5,box3(X+6,0,Z+6,MS-12,120,MS-12,'#3DA34B','#6FD67B','#2E8A3C',6)])}
  if(ch==='E'){const op=t>=S('T14')?ramp(t,S('T14'),S('T14')+.6):0;items.push([-Z-MS*.5,box3(X+20,0,Z+20,MS-40,220,40,op?'#FFF3B0':'#8A5A3A',op?'#FFFFFF':'#A87A4A')+(op?(()=>{const q=P3(X+MS/2,110,Z+20);return `<circle cx="${q[0]}" cy="${q[1]}" r="${(260+60*Math.sin(t*6))*q[2]}" fill="#FFF3B0" opacity="${.35*op}"/>`})():'')])}}));
 /* hayalet Fıstık */let fg='';const gIn=S('P13')-.6;if(t>=gIn){const fle=t>=eat;let gx,gy;
  if(!fle){const lag=pathAt(Math.max(0,u-.16));const a=ramp(t,gIn,gIn+1.2);gx=lerp(mzc(13,1)[0],lag[0],a);gy=lerp(mzc(13,1)[1],lag[1],a)}else{const v=ramp(t,eat,eat+3);const s0=pathAt(Math.max(0,kpx(eat,UK)-.16));gx=lerp(s0[0],mzc(13,1)[0]+200,v);gy=lerp(s0[1],mzc(13,1)[1]-60,v)}
  const col=fle?(Math.sin(t*16)>0?'#5B8CFF':'#FFFFFF'):'#FFFFFF';const gw=m3(gx,gy);const q=P3(gw[0],90+Math.sin(t*6)*14,gw[1]);items.push([-gw[1]+3,`<g transform="translate(${q[0]} ${q[1]}) scale(${1.6*q[2]})" opacity=".92"><path d="M-60 40 L-60 -20 Q-60 -80 0 -80 Q60 -80 60 -20 L60 40 L40 25 L20 40 L0 25 L-20 40 L-40 25Z" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M-60 -50 q-30 10 -24 60 q20 -10 30 -36Z M60 -50 q30 10 24 60 q-20 -10 -30 -36Z" fill="#C98C52" stroke="${INK}" stroke-width="6"/><circle cx="-20" cy="-30" r="12" fill="${fle?'#FFF':'#1B1B26'}"/><circle cx="20" cy="-30" r="12" fill="${fle?'#FFF':'#1B1B26'}"/><ellipse cx="0" cy="-8" rx="12" ry="8" fill="#1B1B26"/>${fle?`<path d="M-24 14 l8 -6 l8 6 l8 -6 l8 6 l8 -6" fill="none" stroke-width="5"/>`:''}</g>`])}
 const act={P:{look:'T'},T:{look:'P'}};
 if(inR(t,S('T11'),E('T11')))act.T={look:'GH',H:{m:'cup'},lid:.2};
 if(inR(t,S('P13'),eat))act.P={look:'GH',wide:1,closed:'flat',H:{m:'cup'}},act.T=Object.assign(act.T,{wide:1,closed:'flat'});
 if(inR(t,eat,E('P15')))act.T={look:'GH',H:{m:'up'}},act.P={look:'GH',H:{m:'up'}};
 const gh=P3(5*MS,100,5*MS);
 return {A,act,bg,mode:'2d',items,zk,fg:o=>fg+squareHands(o),TG:{GH:[gh[0],gh[1]]}}}
/* ===== DÜNYA 3: YARIŞ ===== */
function carSVG(col,x,y,s,rot,spin){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g stroke="${INK}" stroke-width="8" stroke-linejoin="round"><path d="M-230 -40 Q-230 -120 -150 -130 L150 -130 Q230 -120 240 -40 L240 30 L-230 30Z" fill="${col}"/><rect x="-170" y="-160" width="40" height="40" fill="#EDEFF5"/><circle cx="-140" cy="40" r="${52}" fill="#2A2E36"/><circle cx="150" cy="40" r="52" fill="#2A2E36"/><circle cx="-140" cy="40" r="20" fill="#9AA6BE"/><circle cx="150" cy="40" r="20" fill="#9AA6BE"/><path d="M${-140+Math.cos(spin)*40} ${40+Math.sin(spin)*40} L${-140-Math.cos(spin)*40} ${40-Math.sin(spin)*40} M${150+Math.cos(spin)*40} ${40+Math.sin(spin)*40} L${150-Math.cos(spin)*40} ${40-Math.sin(spin)*40}" stroke-width="6"/><circle cx="215" cy="-30" r="16" fill="#FFE14D"/></g></g>`}
function raceScene(t){const t0=T_RACE;const curve=S('T17');
 const RK=[[t0,0],[S('T16'),0],[curve,2200],[curve+1.6,1900],[S('T18'),-700],[T_ICE,-700]];
 const BK=[[t0,-380],[S('P17'),-380],[S('P18'),-560],[S('P19'),-620],[S('T18'),-700],[T_ICE,-700]];
 const TX=kpx(t,RK),PX=kpx(t,BK);const vx=(kpx(t+.05,RK)-kpx(t-.05,RK))*10;
 const spin=inR(t,curve,curve+1.6)?(t-curve)*700:0;const spinP=inR(t,S('P19')-.4,S('T18'))?Math.sin(t*6)*20:0;
 if(t<S('T16')||t>=S('P19')-.5)C2={x:(PX+TX)/2+150,y:-210,k:.8,rot:0};else if(t<S('P17'))C2={x:TX+200,y:-210,k:.85,rot:0};else C2={x:(PX+TX)/2+150,y:-230,k:Math.max(.45,Math.min(.8,1500/(Math.abs(TX-PX)+900))),rot:0};
 const LZ={T:120,P:-200};
 const sh=(k,X)=>{const q=S3(X,0,LZ[k]);return q};
 const tq=sh('T',TX),pq=sh('P',PX);const [tx,ty]=tq,[px,py]=pq;
 const A={T:{x:tx,y:ty-110*tq[2],s:tq[2]*.82,gy:ty,vis:true,air:true},P:{x:px,y:py-120*pq[2],s:pq[2]*.78,gy:py,vis:true,air:true}};
 const zk={T:-LZ.T+1,P:-LZ.P+1};
 let bg=sky('#FFB86B','#FFE9C4');
 /* şehir: gerçek kutular, uzak sıra + yakın sıra */
 for(let i=0;i<22;i++){const X=i*520-3600,Z=2200+RND2(i+9)*400,h=500+RND2(i)*700,col=['#8E7CF0','#5FE3CF','#FF8FC0','#FFB03A'][i%4];bg+=box3(X,0,Z,380,h,380,col,shade(col,1.15));for(let w=0;w<3;w++)for(let v=0;v<Math.floor(h/220);v++)bg+=`<polygon points="${_pp([[X+60+w*110,120+v*200,Z],[X+120+w*110,120+v*200,Z],[X+120+w*110,200+v*200,Z],[X+60+w*110,200+v*200,Z]])}" fill="#FFF3B0" stroke="${INK}" stroke-width="2"/>`}
 /* kaldırım + yol */
 bg+=slab3(-6000,6000,420,1400,'#C9CED8','#9AA6BE',[],160,30);
 bg+=slab3(-6000,6000,-480,420,'#4A4F5C','#3A3E48',[],1e5,240,'#4A4F5C');
 for(let X=-6000;X<6000;X+=300){const x0=Math.max(X,C2.x-3000);if(X<C2.x-3000||X>C2.x+3000)continue;bg+=`<polygon points="${_pp([[X,1,-50],[X+150,1,-50],[X+150,1,-20],[X,1,-20]])}" fill="#FFE14D"/>`}
 for(const zz of [-470,410])bg+=`<polygon points="${_pp([[-6000,1,zz],[6000,1,zz],[6000,1,zz+14],[-6000,1,zz+14]])}" fill="#FFFFFF"/>`;
 for(const [X,txt,col] of [[0,'BAŞLA','#FFFFFF'],[-700,'BİTİŞ','#FFD23F']]){for(const zz of [-470,420])bg+=box3(X-10,0,zz,20,620,20,'#EDEFF5');bg+=box3(X-12,560,-470,24,40,890,'#EDEFF5');const q=S3(X,640,-25);bg+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-200" y="-50" width="400" height="100" rx="10" fill="${col}" stroke="${INK}" stroke-width="7"/><text y="26" font-size="66" text-anchor="middle" fill="#1B1B26" font-weight="bold">${txt}</text></g>`;for(let zq=-480;zq<420;zq+=90)bg+=`<polygon points="${_pp([[X-45,2,zq],[X,2,zq],[X,2,zq+45],[X-45,2,zq+45]])}" fill="#1B1B26"/><polygon points="${_pp([[X,2,zq+45],[X+45,2,zq+45],[X+45,2,zq+90],[X,2,zq+90]])}" fill="#1B1B26"/>`}
 {const q=S3(2300,0,520);bg+=`<g transform="translate(${q[0]} ${q[1]-300*q[2]}) scale(${q[2]})"><rect x="-8" y="0" width="16" height="300" fill="#9AA6BE"/><path d="M-90 -120 H90 V0 H-90Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/><path d="M-50 -30 Q0 -110 50 -60" fill="none" stroke="${INK}" stroke-width="12"/><path d="M40 -80 l20 20 l-30 6Z" fill="${INK}"/></g>`}
 /* araba gövdeleri: sıralı öğe olarak */
 const items=[[zk.P-.5,shadow3(PX,LZ.P,260)+carSVG('#5B8CFF',px,py-30*pq[2],pq[2]*.9,spinP,t*(-14))],[zk.T-.5,shadow3(TX,LZ.T,260)+carSVG('#E8413C',tx,ty-30*tq[2],tq[2]*.95,spin+(vx>0?-3:0),t*(vx/8))]];
 let fg='';if(Math.abs(vx)>40){for(let i=0;i<10;i++){const y=200+RND2(i)*600;const x=((t*2400+RND2(i+2)*2000)%2400)-200;fg+=`<path d="M${vx>0?2000-x:x} ${y} h${vx>0?-200:200}" stroke="#FFF" stroke-width="6" opacity=".6"/>`}}
 if(t>=S('T19')){for(let i=0;i<40;i++){const ph=((t*.3+RND2(i))%1);fg+=`<circle cx="${RND2(i+1)*1920+Math.sin(t+i)*30}" cy="${ph*1080}" r="${4+RND2(i+2)*6}" fill="#FFF"/>`}}
 const act={P:{H:{m:'grip'}},T:{H:{m:'grip'}}};
 if(inR(t,S('T15'),E('T15')))act.T={H:{m:'up'},look:'CAM'};
 if(inR(t,S('P16'),E('P16')))act.P={H:{m:'cup'},wide:1,closed:'flat',look:'CAM'};
 if(inR(t,S('T16'),curve))act.T={H:{m:'grip'},look:'CAM',rot:-6};
 if(inR(t,S('P17'),S('P19')))act.P={H:{m:'head'},wide:1,closed:'flat',look:'CAM'};
 if(inR(t,curve,curve+1.6))act.T={wide:1,closed:'flat',H:{m:'up'},dizzy:1};
 if(inR(t,S('P19'),S('T18')))act.P={H:{m:'point',tg:'T',len:240}},act.T={H:{m:'point',tg:'P',len:200},wide:1};
 if(inR(t,S('T18'),S('T19')))act.P={H:{m:'up'},look:'CAM'},act.T={H:{m:'up'},look:'CAM'};
 if(t>=S('T19'))act.T={look:'CAM',wide:1,H:{m:'cup'}},act.P={rot:Math.sin(t*30)*2,H:{m:'cup'}};
 return {A,act,bg,mode:'2d',items,zk,fg:o=>fg,TG:{}}}
const lerp3=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
/* ===== DÜNYA 4: BUZ ===== */
const CHASM=[2600,3100];
function iceScene(t){const t0=T_ICE;const sledIn=S('T22')-.9,ride=S('T22')+.6,jump=W('T23','hop')-.2,land=jump+1.0;
 const SLK=[[t0,0],[ride,0],[jump,CHASM[0]-50],[land,CHASM[1]+250],[land+1.2,CHASM[1]+650],[T_BOSS,CHASM[1]+650]];
 let sx=kpx(t,SLK),sy=0;if(t<sledIn)sy=99999;else if(t<sledIn+.7){const u=ramp(t,sledIn,sledIn+.7);sy=(1-u*u)*900}
 if(inR(t,jump,land))sy=hop(t,jump,land,420);
 const onSled=t>=ride-.3;
 const PK=[[t0,-150],[S('T20'),-150],[E('T20'),200],[S('P22'),200],[E('P22')+.2,600],[ride-.5,600],[ride-.2,-40]];
 const TK=[[t0,150],[S('T20'),150],[E('T20'),900],[ride-.5,900],[ride-.2,90]];
 let PX=kpx(t,PK),TX=kpx(t,TK),PY=0,TY=0;if(onSled){PX=sx-140;TX=sx+150;PY=sy+40;TY=sy+40}
 if(inR(t,ride-.5,ride-.2)){PY=hop(t,ride-.5,ride-.2,120);TY=PY}
 C2={x:(PX+TX)/2+200,y:-50,k:.9,rot:0};if(inR(t,S('T24')-.2,T_BOSS))C2={x:CHASM[1]+1100,y:-20,k:.8,rot:0};
 const A={P:A2(PX,PY,1,{air:PY>5,walk:0}),T:A2(TX,TY,1,{air:TY>5,walk:0})};
 let bg=sky('#9FD8FF','#EAF7FF');
 for(let i=0;i<7;i++){const X=i*1500-2600,Z=3200+RND2(i)*900,H=1300+RND2(i+4)*900,W=1100+RND2(i+2)*500;const ap=[X,H,Z+400];const c=(p,k)=>[lerp(ap[0],p[0],k),lerp(ap[1],p[1],k),lerp(ap[2],p[2],k)];const bl=[X-W,0,Z],bm=[X+W*.15,0,Z-500],br=[X+W,0,Z+200];
  bg+=`<polygon points="${_pp([bl,ap,bm])}" fill="#CFE6F7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><polygon points="${_pp([bm,ap,br])}" fill="#9CC6E8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><polygon points="${_pp([c(bl,.32),ap,c(bm,.32),c(lerp3(bl,bm,.5),.42)])}" fill="#FFFFFF"/><polygon points="${_pp([c(bm,.32),ap,c(br,.3),c(lerp3(bm,br,.5),.38)])}" fill="#E4F2FF"/>`}
 {syncCAM();bg+=`<polygon points="${_pp([[CHASM[0],0,-320],[CHASM[1],0,-320],[CHASM[1],0,1300],[CHASM[0],0,1300]])}" fill="#1E3A66"/>`;bg+=slab3(-1800,CHASM[1]+3800,-320,1300,'#F4FBFF','#BFE8FF',[CHASM],120,260,'#D6ECFA')}
 for(const [X,Zt] of [[1300,1150],[-200,1100],[4000,1100],[700,900],[3600,700],[-600,600],[1800,500],[4300,450]]){const q=S3(X,0,Zt);bg+=shadow3(X,Zt,110)+`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-16" y="-60" width="32" height="60" fill="#8A5A3A" stroke="${INK}" stroke-width="5"/><path d="M-110 -60 L0 -340 L110 -60Z" fill="#2E8F5A" stroke="${INK}" stroke-width="6"/><path d="M-80 -150 L0 -340 L80 -150 Z" fill="#FFF" opacity=".85"/></g>`}
 /* kapı + ayak izleri */{const [x,y]=S2(CHASM[1]+1300,0);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})"><path d="M-170 0 V-380 Q0 -520 170 -380 V0Z" fill="#3A1060" stroke="${INK}" stroke-width="8"/><path d="M-60 -520 L-60 -600 L-20 -560 L0 -620 L20 -560 L60 -600 L60 -520Z" fill="#FFD23F" stroke="${INK}" stroke-width="6"/></g>`;for(let i=0;i<4;i++){const [fx,fy]=S2(CHASM[1]+400+i*220,-10);bg+=`<ellipse cx="${fx}" cy="${fy}" rx="${70*C2.k}" ry="${22*C2.k}" fill="#7BA8D6" opacity=".8"/>`}}
 let fg='';/* kızak */if(t>=sledIn){const [x,y]=S2(sx,sy);fg+=`<g transform="translate(${x} ${y}) scale(${C2.k*1.55} ${C2.k})"><path d="M-220 -10 H200 Q250 -10 250 -60" fill="none" stroke="${INK}" stroke-width="14"/><path d="M-220 -10 H200 Q250 -10 250 -60" fill="none" stroke="#9AA6BE" stroke-width="7"/><rect x="-200" y="-70" width="400" height="44" rx="12" fill="#E8413C" stroke="${INK}" stroke-width="7"/></g>`}
 /* kar topu Pofi */const snow=inR(t,W('P22','pıtır'),land);if(snow&&A.P.vis){const k=clamp((t-W('P22','pıtır'))/.6);const r=165*A.P.s*k;fg+=`<circle cx="${A.P.x}" cy="${A.P.y-150*A.P.s}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="6" opacity=".95"/><circle cx="${A.P.x-50*A.P.s}" cy="${A.P.y-200*A.P.s}" r="${16*A.P.s}" fill="${INK}"/><circle cx="${A.P.x+50*A.P.s}" cy="${A.P.y-200*A.P.s}" r="${16*A.P.s}" fill="${INK}"/>`}
 for(let i=0;i<50;i++){const ph=((t*.25+RND2(i))%1);fg+=`<circle cx="${(RND2(i+1)*2100+Math.sin(t+i)*30-t*20)%2100}" cy="${ph*1080}" r="${4+RND2(i+2)*6}" fill="#FFF"/>`}
 if(inR(t,t0,S('P22')))for(let k of ['P','T']){const a=A[k];const ph=(t*1.2+(k==='P'?0:.5))%1;fg+=`<circle cx="${a.x+40*a.s+ph*60}" cy="${a.y-260*a.s-ph*60}" r="${(20+ph*40)*a.s}" fill="#FFF" opacity="${.7*(1-ph)}"/>`}
 const act={P:{},T:{}};
 if(inR(t,S('P21'),E('P21')))act.P={rot:Math.sin(t*40)*3,closed:'flat',H:{m:'cup'},look:'CAM'};
 if(inR(t,S('T20'),E('T20')))act.T={H:{m:'up'},rot:-8,look:'CAM'};
 if(inR(t,S('P22'),E('P23')))act.P={wide:1,closed:'flat',H:{m:'up'}};
 if(inR(t,S('T21'),E('T21')))act.T={look:'P',H:{m:'point',tg:'P',len:200}};
 if(inR(t,ride,land))act.P={wide:1,closed:'flat',H:{m:'up'},rot:-10},act.T={H:{m:'point',tg:'CAM',len:200},rot:-10};
 if(inR(t,land,S('T24')))act.P={H:{m:'up'},look:'CAM'};
 if(t>=S('T24'))act.T={look:'DOOR',wide:1,H:{m:'point',tg:'DOOR',len:220}},act.P={look:'DOOR',wide:1,closed:'flat',H:{m:'cup'}};
 return {A,act,bg,mode:'2d',fg:o=>fg+squareHands(o),TG:{DOOR:S2(CHASM[1]+1300,300)}}}
/* ===== FİNAL: CANAVAR ===== */
function bossScene(t){const t0=T_BOSS;const t1=W('P28','tacına'),t2=W('T27','ben'),t3=S('P30')+.15;
 let MX=500,MY=0,mrot=0;if(inR(t,S('T26'),t1-.8)){MX=500+Math.sin((t-S('T26'))*2.2)*180;MY=Math.abs(Math.sin((t-S('T26'))*4.4))*60}
 const crownOff=t>=t3+.1;const cry=t>=S('T29');
 const PK=[[t0,-600],[S('P28')-.2,-600],[t1-.5,MX-90],[t1+.8,MX-90],[t1+1.4,-380],[S('T28'),-380],[t3-.4,-380],[t3,MX-60],[t3+.9,-450]];
 const TK=[[t0,-330],[S('T26'),-330],[S('T26')+.5,-100],[t2-.6,-100],[t2-.1,MX+80],[t2+.6,MX+80],[t2+1.3,-180],[t3-.4,-180],[t3,MX+60],[t3+.9,-200]];
 let PX=kpx(t,PK),TX=kpx(t,TK),PY=0,TY=0;
 if(inR(t,t1-.5,t1+1.4))PY=t<t1?hop(t,t1-.5,t1+.1,620)+lerp(0,520,ramp(t,t1-.5,t1)):(t<t1+.8?560:hop(t,t1+.8,t1+1.4,100)*0+lerp(560,0,ramp(t,t1+.8,t1+1.4)));
 if(inR(t,t2-.6,t2+1.3))TY=t<t2?lerp(0,560,ramp(t,t2-.6,t2-.1)):(t<t2+.6?560:lerp(560,0,ramp(t,t2+.6,t2+1.3)));
 if(inR(t,t3-.4,t3+.9)){const u=ramp(t,t3-.4,t3+.9);const y=Math.sin(u*Math.PI)*640;PY=y;TY=y}
 if(inR(t,S('T26'),t2-.6))TX+=Math.sin(t*5)*120;
 C2={x:0,y:-40,k:.8,rot:0};if(inR(t,t1-.6,t3+1.2))C2={x:MX-100,y:60,k:.72,rot:0};
 const shake=inR(t,S('T26'),t1-.8)&&Math.abs(Math.sin((t-S('T26'))*4.4))<.15?10:0;C2.x+=Math.sin(t*60)*shake;
 const A={P:A2(PX,PY,1,{air:PY>5}),T:A2(TX,TY,1,{air:TY>5})};
 let bg=sky('#2A1040','#6A3FA0');
 for(let i=0;i<9;i++){const X=-1800+i*450,Z=1500;bg+=box3(X,0,Z,300,1000,300,'#3B2A7A','#5A48A0','#2A1E5C');for(const dx of [0,220])bg+=box3(X+dx,1000,Z,80,70,80,'#3B2A7A','#5A48A0','#2A1E5C');const q=S3(X+150,620,Z);bg+=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><rect x="-40" y="-90" width="80" height="140" rx="40" fill="#FFB03A" stroke="${INK}" stroke-width="6" opacity="${.75+.25*Math.sin(t*7+i)}"/></g>`}
 bg+=slab3(-2800,2800,-320,1500,'#6A5AB0','#4A3A86',[],150,260,'#5A4AA0');for(const X of [-1900,1700])bg+=box3(X,0,300,200,200,200,'#4A3A86','#7A6AC0');
 /* canavar */const [mx,my]=S2(MX,MY);const glow=[t1,t2,t3].reduce((g,tt)=>Math.max(g,inR(t,tt,tt+.4)?.6*(1-(t-tt)/.4):0),0);
 const crownY=crownOff?Math.min(600,(t-t3-.1)*900):0;
 const mon=`<g transform="translate(${mx} ${my}) scale(${C2.k*1.35})">${monSVG(t,{cute:cry?1:0,cry:cry?1:0,crown:!crownOff,glow})}</g>`+(crownOff?`<g transform="translate(${mx+ (t-t3)*300*C2.k} ${my-630*C2.k*1.35+crownY*C2.k*1.35}) rotate(${(t-t3)*400}) scale(${C2.k*1.35})"><path d="M-120 0 L-120 -90 L-60 -40 L0 -110 L60 -40 L120 -90 L120 0Z" fill="#FFD23F" stroke="${INK}" stroke-width="9"/></g>`:'');
 const items=[[A.P.s-.0002,mon]];
 let fg='';const cnt=[[t1,'1'],[t2,'2'],[t3,'3']];for(const [tt,n] of cnt)fg+=word(960,300,n,(t-tt)/0.9,'#FFD23F',0,220);
 if(t>=S('B19')){const b19=LB['B19'].w;const ws=b19.filter(w=>/^(üç|iki|bir)/i.test(w[2]));ws.forEach((w,i)=>{fg+=word(1500,380,['3','2','1'][i],(t-w[0])/0.7,'#FFFFFF',0,260)})}
 if(t>=T_EXIT-.5)fg+=`<rect width="1920" height="1080" fill="#FFF" opacity="${ramp(t,T_EXIT-.5,T_EXIT)}"/>`;
 const act={P:{look:'MON'},T:{look:'MON'}};
 if(inR(t,S('P26'),E('T25')))act.P={look:'MON',wide:1,closed:'flat',H:{m:'cup'}},act.T={look:'MON',wide:1,closed:'flat',H:{m:'cup'}};
 if(inR(t,S('P27'),E('P27')))act.P={look:'T',H:{m:'point',tg:'MON',len:220}};
 if(inR(t,S('T26'),t2-.6))act.T={look:'MON',H:{m:'wave2'}};
 if(inR(t,t1-.5,t1+1.4))act.P={H:{m:'up'},look:'MON'};if(inR(t,t2-.6,t2+1.3))act.T={H:{m:'up'},look:'MON'};
 if(inR(t,S('P29'),E('B18')+.2))act.P={wide:1,closed:'flat',H:{m:'head'},look:'CAM'};
 if(inR(t,t3-.4,t3+.9))act.P={H:{m:'up'}},act.T={H:{m:'up'}};
 if(t>=S('T29'))act.T={look:'MON',H:{m:'up'}},act.P={look:'MON',H:{m:'hips'}};
 const crownS=S2(MX,MY+600*1.35);
 return {A,act,bg,mode:'2d',items,fg:o=>fg+squareHands(o),TG:{MON:[mx,my-420*C2.k*1.35]}}}
/* ===================== BONUS: MIRMIR'IN BLOK MACERASI (diyalogsuz mini oyun) ===================== */
const BV=300,BX0=0,BSEG=1000,BTYPES=['fish','enemy','pit','bang','stairs','enemy','fish','pit','bang','enemy2'];
const BLEN=Math.floor((T_BEND-T_BPLAY-6)*BV/BSEG);
const BEND_X=BX0+600+BLEN*BSEG+600;
const SEGS=[];for(let s=0;s<BLEN;s++)SEGS.push({X0:BX0+600+s*BSEG,ty:BTYPES[s%BTYPES.length]});
function bCatX(t){return Math.min(BEND_X-200,BX0+(t-T_BPLAY)*BV)}
function groundH(X){for(const g of SEGS){if(g.ty==='pit'&&X>g.X0+320&&X<g.X0+620)return -9999;if(g.ty==='stairs'){const d=X-g.X0;if(d>200&&d<800){const st=Math.min(3,Math.floor((d-200)/120)+1,Math.floor((800-d)/120)+1);return Math.max(0,st)*120}}}return 0}
/* zıplamalar: [kalkışX, inişX, yükseklik, tür] */
const JUMPS=[];for(const g of SEGS){const X=g.X0;
 if(g.ty==='fish')JUMPS.push([X+150,X+600,300,'f']);
 if(g.ty==='enemy'||g.ty==='enemy2'){JUMPS.push([X+380,X+600,220,'e']);JUMPS.push([X+600,X+900,200,'b'])}
 if(g.ty==='pit')JUMPS.push([X+180,X+760,260,'p']);
 if(g.ty==='bang')JUMPS.push([X+400,X+620,250,'h']);
 if(g.ty==='stairs'){for(let i=0;i<3;i++)JUMPS.push([X+140+i*120,X+260+i*120,140,'s']);for(let i=0;i<3;i++)JUMPS.push([X+500+i*120,X+620+i*120,90,'s'])}}
function bCatY(X){for(const j of JUMPS)if(X>=j[0]&&X<j[1]){const u=(X-j[0])/(j[1]-j[0]);const h0=Math.max(0,groundH(j[0]-1)),h1=Math.max(0,groundH(j[1]+1));let top=j[2];if(j[3]==='h')top=Math.min(top,360-240+(u<.5?0:0));return lerp(h0,h1,u)+Math.sin(u*Math.PI)*top}return Math.max(0,groundH(X))}
function stomped(g,X){return (g.ty==='enemy'||g.ty==='enemy2')&&X>=g.X0+600}
function bonusScene(t){const X=bCatX(t),Y=bCatY(X);const done=X>=BEND_X-220;
 C2={x:X+380,y:-40,k:.82,rot:0};
 const A={C:A2(X,Y,1.15,{air:Y>groundH(X)+5,gyY:Math.max(0,groundH(X))})};
 let bg=sky('#7CC8FF','#D8F2FF');
 for(let i=0;i<10;i++){const x=((i*480-C2.x*.15)%4800+4800)%4800-400;bg+=pixCloud(x,80+RND2(i)*200,1.2+RND2(i+3))}
 for(let i=0;i<30;i++){const Xh=i*1100-600;if(Math.abs(Xh-C2.x)>5000)continue;bg+=hill3(Xh,2400,2+Math.floor(RND2(i)*3),i%2?'#5FCB6E':'#4FB85A',170)}
 /* zemin blokları (voxel) */
 const x0=Math.floor((C2.x-1700)/120)*120,x1=C2.x+1700;
 const pits=SEGS.filter(g=>g.ty==='pit').map(g=>[g.X0+320,g.X0+620]);
 syncCAM();for(const [a,b] of pits)if(b>x0&&a<x1)bg+=`<polygon points="${_pp([[a,0,-320],[b,0,-320],[b,0,1100],[a,0,1100]])}" fill="#2A1E14"/>`;
 bg+=slab3(x0-600,x1+600,-320,1100,'#5FCB6E','#8A5A3A',pits,120,260,'#4FB85A');
 const BX=[];
 for(let Xb=x0;Xb<x1;Xb+=120){const h=groundH(Xb+60);if(h<=0)continue;for(let y=0;y<h;y+=120)BX.push([Xb,y,-150,120,120,300,y+120>=h?'#8A5A3A':'#7A4C30',y+120>=h?'#5FCB6E':null])}
 for(let i=0;i<BLEN;i+=2){const Xt=SEGS[i].X0+60;if(Xt<x0-200||Xt>x1)continue;for(let q=0;q<3;q++)BX.push([Xt,q*120,380,120,120,120,'#8A5A3A']);for(let a=-1;a<=1;a++)for(let b=0;b<2;b++)for(let c=-1;c<=1;c++)BX.push([Xt+a*120,360+b*120,380+c*120,120,120,120,'#3DA34B','#6FD67B'])}
 BX.sort((p,q)=>(q[2]-p[2])||(Math.abs(q[0]+60-CAM.x)-Math.abs(p[0]+60-CAM.x))||(p[1]-q[1]));for(const b of BX)bg+=box3(...b);
 let fish=0,score=0;let items=[],fg='';
 for(const g of SEGS){if(g.X0>x1+400||g.X0<x0-1200){if(g.X0<X){if(g.ty==='fish')fish+=5;if(g.ty==='bang')fish+=1;if(stomped(g,X))score+=100}continue}
  if(g.ty==='fish')for(let i=0;i<5;i++){const fx=g.X0+250+i*70,fy=200+Math.sin(i/4*Math.PI)*140;const got=X>fx;if(got)fish++;if(!got||X-fx<120){const up=got?(X-fx)*2:0;const [x,y]=S2(fx,fy+up);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})" opacity="${got?1-(X-fx)/120:1}"><path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0Z M30 0 l22 -16 v32Z" fill="#FFB03A" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-4" r="4" fill="${INK}"/></g>`}}
  if(g.ty==='bang'){const hit=X>=g.X0+510;if(hit)fish++;const bb=inR(X,g.X0+510,g.X0+560)?20:0;bg+=box3(g.X0+450,360+bb,-60,120,120,120,hit?'#A86E3C':'#FFD23F');if(!hit){const [x,y]=S2(g.X0+510,420);bg+=`<text x="${x}" y="${y+30*C2.k}" font-size="${80*C2.k}" text-anchor="middle" fill="#E8413C" font-weight="bold">!</text>`}else if(X-g.X0-510<200){const [x,y]=S2(g.X0+510,520+(X-g.X0-510)*1.5);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})"><path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0Z M30 0 l22 -16 v32Z" fill="#FFB03A" stroke="${INK}" stroke-width="5"/></g>`}}
  if(g.ty==='enemy'||g.ty==='enemy2'){const ex=g.X0+600+(g.ty==='enemy2'?Math.sin(t*2)*40:0);const st=stomped(g,X);if(st)score+=100;const flat=st?Math.min(1,(X-g.X0-600)/60):0;const gone=st&&X-g.X0-600>260;if(!gone){const [x,y]=S2(ex,0);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k} ${C2.k*(1-flat*.75)})"><rect x="-60" y="-120" width="120" height="120" rx="10" fill="#B07A4E" stroke="${INK}" stroke-width="7"/><rect x="-60" y="-120" width="120" height="30" fill="#8A5A3A"/><path d="M-36 -70 l22 10 M36 -70 l-22 10" stroke="${INK}" stroke-width="8"/><circle cx="-22" cy="-52" r="8" fill="${INK}"/><circle cx="22" cy="-52" r="8" fill="${INK}"/><path d="M-20 -22 q20 -14 40 0" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-50" y="0" width="34" height="${st?0:20+Math.abs(Math.sin(t*8))*8}" fill="${INK}"/><rect x="16" y="0" width="34" height="${st?0:20+Math.abs(Math.cos(t*8))*8}" fill="${INK}"/></g>`;if(st&&X-g.X0-600<220)fg+=word(x,y-200*C2.k,'+100',(X-g.X0-600)/220,'#FFFFFF',0,60)}}}
 /* bitiş kulesi + bayrak */for(let q=0;q<5;q++)bg+=box3(BEND_X-180,q*120,0,360,120,300,q%2?'#9AA6BE':'#C9CED8');{const [x,y]=S2(BEND_X,0);bg+=`<g transform="translate(${x} ${y}) scale(${C2.k})"><path d="M-180 -600 h60 v-60 h60 v60 h60 v-60 h60 v60 h60 v-60 h60 v60" fill="#C9CED8" stroke="${INK}" stroke-width="6"/><rect x="-6" y="-1000" width="12" height="340" fill="#EDEFF5" stroke="${INK}" stroke-width="4"/><path d="M6 -1000 l150 50 l-150 50Z" fill="#FF8FC0" stroke="${INK}" stroke-width="5"/><path d="M50 -965 q20 -10 30 6" fill="none" stroke="${INK}" stroke-width="5"/></g>`}
 /* evcil canavar (küçük) */{const mx=X-300,my=Math.max(0,groundH(mx))+Math.abs(Math.sin(t*6))*40;const [x,y]=S2(mx,my);items.push([A.C.s-.01,`<g transform="translate(${x} ${y}) scale(${C2.k*.32})">${monSVG(t,{cute:1})}</g>`])}
 if(done){for(let i=0;i<6;i++){const tt=(t*1.3+i/6)%1;const cx=500+RND2(i)*900,cy=250+RND2(i+3)*250;for(let k=0;k<10;k++){const a=k/10*6.283;fg+=`<circle cx="${cx+Math.cos(a)*tt*160}" cy="${cy+Math.sin(a)*tt*160+tt*tt*60}" r="8" fill="${['#FFD23F','#FF8FC0','#5FE3CF','#C9A8FF'][(i+k)%4]}" opacity="${1-tt}"/>`}}}
 const act={C:{pose:'sit',look:'CAM',eyes:Y>5?'open':'happy',lid:0,mouth:Y>5?'open':'w',tailF:8}};
 const hud=`<g font-family="monospace" font-weight="bold"><rect x="40" y="30" width="300" height="70" rx="16" fill="#1B1B26" opacity=".8"/><path transform="translate(90 65)" d="M-30 0 Q0 -26 30 0 Q0 26 -30 0Z M30 0 l22 -16 v32Z" fill="#FFB03A" stroke="#FFF" stroke-width="3"/><text x="160" y="80" font-size="44" fill="#FFF">x ${fish}</text><rect x="1500" y="30" width="380" height="70" rx="16" fill="#1B1B26" opacity=".8"/><text x="1530" y="80" font-size="40" fill="#FFD23F">PUAN ${String(score*1+fish*10).padStart(5,'0')}</text></g>`;
 return {A,act,bg,mode:'2d',items,fg:o=>fg,hud:done?hud+word(960,330,'SEVİYE TAMAMLANDI!',Math.min(.5,(t-(T_BPLAY+(BEND_X-220-BX0)/BV))/4),'#FFD23F',0,110):hud,TG:{}}}
/* ===================== SAHNE SEÇİCİ + ÇİZİM ===================== */
const _cache={};
function sceneOut(t){const key=t.toFixed(4);if(_cache.k===key)return _cache.v;const s=sceneAt(t);let v;CAMLOCK=0;EL=440;
 if(s==='room'||s==='room2')v=roomScene(t);else if(s==='lobby')v=lobbyScene(t);else if(s==='plat')v=platScene(t);else if(s==='maze')v=mazeScene(t);else if(s==='race')v=raceScene(t);else if(s==='ice')v=iceScene(t);else if(s==='boss')v=bossScene(t);else v=bonusScene(t);
 if(s!=='room'&&s!=='room2'&&s!=='maze'&&!v.zk&&v.A&&v.A.P&&v.A.T&&v.A.P.vis!==false&&v.A.T.vis!==false){const P=v.A.P,T=v.A.T;const need=(v.sep||470)*(P.s+T.s)/2;const d=Math.abs(P.x-T.x);if(d<need){const sg=P.x<=T.x?-1:1;const m=(need-d)/2;P.x+=sg*m;T.x-=sg*m}}
 v.name=s;v.C2=Object.assign({},C2);_cache.k=key;_cache.v=v;return v}
function bonusTitle(t){if(!inR(t,T_BONUS-.2,T_BPLAY+.3))return '';const u=ramp(t,T_BONUS-.2,T_BONUS+.3)*(1-ramp(t,T_BPLAY,T_BPLAY+.3));const k=back(ramp(t,T_BONUS+.1,T_BONUS+.6));
 return `<rect width="1920" height="1080" fill="#1B1B26" opacity="${u}"/><g transform="translate(960 470) scale(${k})" opacity="${u}"><text y="-60" font-size="80" text-anchor="middle" fill="#FFD23F" font-family="monospace" font-weight="bold">★ BONUS ★</text><text y="70" font-size="96" text-anchor="middle" fill="#FF8FC0" stroke="${INK}" stroke-width="12" paint-order="stroke" font-weight="bold">MIRMIR'IN BLOK MACERASI</text></g>`}
function endCard(t){if(t<T_BEND)return '';const k=back(ramp(t,T_BEND,T_BEND+.5));return `<rect width="1920" height="1080" fill="#1B1B26" opacity="${.75*ramp(t,T_BEND,T_BEND+.4)}"/><g transform="translate(960 470) scale(${k})"><text y="-40" font-size="64" text-anchor="middle" fill="#FFF" font-weight="bold">Mırmır'ı kurtarma macerası yakında!</text><g transform="translate(0 90)"><rect x="-230" y="-60" width="460" height="120" rx="60" fill="#E8413C" stroke="#FFF" stroke-width="8"/><text y="22" font-size="60" text-anchor="middle" fill="#FFF" font-weight="bold">ABONE OL</text></g></g>`}
function tenAgo(t){if(!inR(t,T_TITLE10[0],T_TITLE10[1]))return '';const u=ramp(t,T_TITLE10[0],T_TITLE10[1]);const op=u<.2?u/.2:(u>.85?(1-u)/.15:1);
 return `<rect width="1920" height="1080" fill="#1B1B26" opacity="${op}"/><g transform="translate(960 540) scale(${back(Math.min(1,u*4))})" opacity="${op}"><text y="0" font-size="120" text-anchor="middle" fill="#FFD23F" stroke="${INK}" stroke-width="10" paint-order="stroke" font-weight="bold">10 DAKİKA ÖNCE...</text></g>`}
function subBtn(t){if(!inR(t,W('P33','abone')-.1,T_STORYEND+.3))return '';const k=back(ramp(t,W('P33','abone')-.1,W('P33','abone')+.3));return `<g transform="translate(1500 820) scale(${k})"><rect x="-200" y="-55" width="400" height="110" rx="55" fill="#E8413C" stroke="#FFF" stroke-width="8"/><text y="20" font-size="54" text-anchor="middle" fill="#FFF" font-weight="bold">ABONE OL</text></g>`}
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;const sc=o.sc;const is3d=sc.mode==='3d';
 $('dofB')&&$('dofB').setAttribute('stdDeviation',is3d?1.2:0);
 const C2s=sc.C2;$('world').setAttribute('transform',C2s&&C2s.rot&&!is3d?`rotate(${C2s.rot} 960 540)`:'');
 if(is3d)CAM=roomCam(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;if(is3d)CAM=roomCam(t);TNOW_L=t;drawDog(d);drawCat(t,c);
 if(!is3d){C2=Object.assign({},sc.C2)}
 $('bg').innerHTML=sc.bg;
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);$('shD').style.display=o.D.air?'none':'';
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shP').style.display=o.P.air?'none':'';
 $('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 if(o.B.vis&&sc.B){const s=o.B.s*.82;const tg=faceOf(o,sc.B.look);$('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*s}" ry="${20*s}" fill="url(#shadowG)"/><g transform="translate(${o.B.x} ${o.B.y}) scale(${s})">${BSVG(t,o,sc.B.a,tg,o.B,s)}</g>`}else $('slotB').innerHTML='';
 if(o.N.vis&&sc.N){const s=o.N.s*.8;$('slotN').innerHTML=`<g transform="translate(${o.N.x} ${o.N.y}) scale(${s})">${NSVG(t,o,sc.N.a)}</g>`}else $('slotN').innerHTML='';
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 if(sc.clipT){$('slotT').setAttribute('clip-path','url(#tvClip)');let cp=document.getElementById('tvClip');if(!cp){cp=document.createElementNS(NS,'clipPath');cp.setAttribute('id','tvClip');cp.innerHTML='<path clip-rule="evenodd"/>';$('stage').appendChild(cp)}cp.firstChild.setAttribute('d',sc.clipT)}else $('slotT').removeAttribute('clip-path');
 const sg=$('stageChars');const lst=[];for(const k in vis)lst.push([sc.zk?(sc.zk[k]!=null?sc.zk[k]:1e9):o[k].s,$(vis[k])]);
 (sc.items||[]).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sg.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sg.appendChild(e));
 $('heldP').innerHTML='';sg.appendChild($('heldP'));
 $('stageFront').innerHTML=sc.fg?sc.fg(o):'';
 $('LS').innerHTML='';$('dark').innerHTML='';
 $('ttl').innerHTML=(sc.hud||hudSVG(t))+pipSVG(t)+titleSVG(t)+tenAgo(t)+subBtn(t)+bonusTitle(t)+endCard(t);
 $('fade').setAttribute('opacity',Math.max(ramp(t,END-.5,END),inR(t,T_STORYEND-.1,T_BONUS+.1)?1-Math.abs((t-(T_STORYEND+T_BONUS)/2)/((T_BONUS-T_STORYEND)/2+.1)):0));$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
