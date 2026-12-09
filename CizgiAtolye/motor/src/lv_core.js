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
