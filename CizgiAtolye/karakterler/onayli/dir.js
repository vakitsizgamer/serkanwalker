/* =====================================================================
   DIR — Çizgi Atölye yönetmen katmanı (motor2d)
   Sahne yalnızca VERİ yazar: CAST (oyuncular), TL (zaman çizelgesi), SHOTS (çekimler), SCENE (set kancaları).
   Bu dosya: karakter kimliği (DNA), duygu→yüz, bakış, göz kırpma, beden oyunculuğu, kamera yönetmeni,
   çoklu Pofi çizimi ve QA ölçümleri. Her şey zamanın saf fonksiyonu (deterministik, kare atlamaz).
   Rig'lere (pofi.svg, pitir.svg…) ve onaylı kol sistemine (handsLocal/handsW) DOKUNMAZ.
   ===================================================================== */
let TNOW=0,POSC=null,CUR=null,CURT='T';/* CURT: o an çizilen Pıtır (birden çok Pıtır için; tek Pıtır'da hep 'T') */
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const YT=typeof YATAY!=='undefined',VX0=YT?-420:0,VX1=YT?1500:1080,VW_=VX1-VX0;/* YATAY: uzun video, viewBox -420 840 1920 1080 */
const GY=1500;const gsOf=z=>Math.min(1765,1650+(z-1)*170);const PS_=.9,TS_=.74;
/* ---------- 1. KARAKTER DNA (kimlik sabitleri; tasarım rig dosyalarında, burada yalnız ölçüler) ----------
   hw: dünyada yarım genişlik, h: boy, eye: göz hizasının yerden yüksekliği, eyes: göz sayısı (değişmez) */
const DNA={
 pofi:{eyes:2,hw:180,h:345,eye:206,base:.66,pupil:16,yawK:.35,yawD:700,eyeL:[400,356]},
 pitir:{eyes:1,hw:150,h:310,eye:147,base:.55,pupil:22,yawK:.45,yawD:600,eyeL:[400,400]},
 bidik:{eyes:2,hw:128,h:330,eye:157,base:.6},
 dog:{eyes:2,hw:72,h:160,eye:60,base:.4},
 dino:{eyes:2,hw:72,h:175,eye:125,base:.55},
 cat:{eyes:2,hw:52,h:120,eye:45,base:.42}};
const MAINRIG={pofi:1,pitir:1,bidik:1};const STAR={pofi:1,pitir:1};/* wide çekimde varsayılan kapsam */
/* ---------- 2. DUYGU KÜTÜPHANESİ (yüz + beden) ----------
   brow: kaş yüksekliği (-yukarı), tilt: kaş açısı (+kızgın, -üzgün/endişeli), lid: göz kapağı 0..1, wide: göz açıklığı 0..1,
   asym: tek kaş kalkık, mouth: smile|flat|sad, body: lean (° bakılan yöne), sy, bob, bobF, shake, tilt (baş yatırma) */
const EMO={
 neutral:{brow:0,tilt:0,lid:0,wide:0,mouth:'smile'},
 happy:{brow:-6,tilt:-4,lid:.08,mouth:'smile',body:{lean:2,bob:.012,bobF:5}},
 excited:{brow:-12,tilt:-4,wide:.5,mouth:'smile',body:{lean:3,bob:.03,bobF:8}},
 sad:{brow:4,tilt:-10,lid:.35,mouth:'sad',body:{lean:3,sy:.96}},
 disappointed:{brow:2,tilt:-6,lid:.45,mouth:'flat',body:{sy:.95,lean:2}},
 surprise:{brow:-16,tilt:-2,wide:1,mouth:'flat',body:{lean:-5,sy:1.04}},
 fear:{brow:-10,tilt:-10,wide:1,mouth:'flat',sweat:1,body:{lean:-6,sy:.95,sx:1.02,shake:1.4}},
 anger:{brow:7,tilt:12,lid:.18,mouth:'flat',body:{lean:5,sy:.97}},
 confusion:{brow:-4,tilt:0,asym:12,lid:.1,mouth:'flat',body:{tilt:6}},
 curiosity:{brow:-8,tilt:-2,wide:.3,mouth:'smile',body:{lean:5}},
 suspicion:{brow:4,tilt:9,lid:.42,asym:5,mouth:'flat',body:{lean:3}},
 relief:{brow:-4,tilt:-6,lid:.3,mouth:'smile',body:{sy:.97}},
 nervous:{brow:-6,tilt:-10,wide:.25,mouth:'flat',sweat:1,body:{shake:.6,sy:.98}},
 sleep:{brow:2,lid:1,mouth:'smile',body:{sy:1}}};
const EMO_T=.22;/* duygu geçiş süresi (sn) */
/* ---------- 3. BEDEN OYUNCULUĞU kalıpları (hazırlık → hareket → yerleşme) ---------- */
const sn_=Math.sin,PI=Math.PI;
const ACTS={
 jump:{d:.65,f:u=>{if(u<.2){const a=easeOut(u/.2);return {sy:1-.12*a,sx:1+.08*a}}if(u<.7){const b=(u-.2)/.5,q=easeIO(clamp(b/.22));return {dy:sn_(b*PI)*95,sy:lerp(.88,1+.1*(1-b),q),sx:lerp(1.08,1-.05*(1-b),q)}}const c=(u-.7)/.3;return {sy:1-.1*sn_(c*PI),sx:1+.07*sn_(c*PI)}}},
 hop:{d:.4,f:u=>{if(u<.2)return {sy:1-.07*sn_(u/.2*PI/2)};const b=(u-.2)/.8;return {dy:sn_(b*PI)*38,sy:1+.05*sn_(b*PI)-.07*(1-easeIO(clamp(b/.25)))}}},
 flinch:{d:.4,f:(u,s)=>({dx:-s*20*sn_(u*PI),sy:1-.08*sn_(u*PI),sx:1+.05*sn_(u*PI),rot:-s*5*sn_(u*PI)})},
 nod:{d:.55,f:u=>({sy:1-.045*Math.abs(sn_(u*2*PI)),dy:-4*Math.abs(sn_(u*2*PI))})},
 shakeNo:{d:.6,f:u=>({yaw:.32*sn_(u*4*PI)*(1-u)})},
 sigh:{d:1.0,f:u=>({sy:u<.4?1+.04*sn_(u/.4*PI/2):1.04-.09*sn_((u-.4)/.6*PI/2)+(u>.9?.05*(u-.9)/.1:0)})},
 shiver:{d:.8,f:(u,s,t)=>({dx:sn_(t*70)*5*(1-u)})},
 stomp:{d:.45,f:u=>({dy:u<.36?sn_(u/.36*PI/2)*22:u<.5?22*(1-((u-.36)/.14)**2):0,sy:u>.5?1-.08*sn_((u-.5)*2*PI):1})},
 bounce:{d:.9,f:u=>({dy:Math.abs(sn_(u*3*PI))*30*(1-u),sy:1-.05*Math.abs(Math.cos(u*3*PI))*(1-u)*clamp(u/.08)})},
 land:{d:.45,f:u=>({sy:1-.2*sn_(u*PI)*(1-u*.5),sx:1+.14*sn_(u*PI)*(1-u*.5)})},
 wobble:{d:1.2,f:u=>({rot:9*sn_(u*5*PI)*(1-u)})},
 lookAround:{d:1.0,f:u=>({yaw:.5*sn_(u*2*PI)})}};
/* ---------- zaman çizelgesi okuyucu ---------- */
const _kc={};
function tkeys(id,f){const k=id+'.'+f;if(_kc[k])return _kc[k];return _kc[k]=(TL[id]||[]).filter(e=>e[f]!==undefined).sort((a,b)=>a.t-b.t)}
/* aynı ana yazılmış iki anahtar (kendiliğinden gelen + elle yazılan) TEK anahtardır: önceki duygu/bakış kaybolmaz, geçiş tek karede atlamaz */
function tkv(id,f,t,def){let cur=null,prev=null,an=false;for(const e of tkeys(id,f)){if(e.t<=t){const ay=cur&&Math.abs(e.t-cur.t)<1e-6;if(!ay)prev=cur;an=ay?an||!!e.ani:!!e.ani;cur=e}else break}if(cur&&an&&f==='emo')return {v:cur.emo,pv:cur.emo,t0:-1e9,e:cur};/* ani: kesmeyle beliren yüz geçişsiz başlar */return {v:cur?cur[f]:def,pv:prev?prev[f]:def,t0:cur?cur.t:-1e9,e:cur}}
/* ---------- konum (x, y) ve yürüme/zıplama geçişleri: {t, x, dur, move:'walk'|'hop'|'slide'} ---------- */
function moveAxis(id,f,t,base){let v=base,pv=base,t0=-1e9,dur=0,mv='walk';for(const e of tkeys(id,f)){if(e.t<=t){pv=v;v=e[f];t0=e.t;dur=e.dur||.5;mv=e.move||(f==='y'?'slide':'walk')}else break}
 const u=clamp((t-t0)/Math.max(dur,1e-6));if(u>=1)return {v,dy:0,u:1,dir:0};
 let dy=0;if(mv==='hop')dy=sn_(u*PI)*(e_hop(id));if(mv==='walk'){const n=Math.max(1,Math.min(Math.round(Math.abs(v-pv)/70),Math.round(dur*7)));dy=Math.abs(sn_(u*PI*n))*12}
 return {v:lerp(pv,v,mv==='lin'?u:mv==='fall'?u*u:(mv==='rise'?easeOut(u):easeIO(u))),dy,u,dir:Math.sign(v-pv),mv}}
const e_hop=id=>CAST[id].hopH||140;
function track(id,t){const c=CAST[id];const mx=moveAxis(id,'x',t,c.x),my=moveAxis(id,'y',t,c.y||0);return {x:mx.v,y:my.v+mx.dy+my.dy,mvx:mx,mvy:my}}
/* ---------- kamera yönetmeni ---------- */
const SH_=[];let _shReady=false;
function actorSpan(id,t,pad=1){const d=DNA[CAST[id].rig];const hv=tkv(id,'H',t,'rest').v;const k=(CAST[id].scale||1)*pad*(hv==='rest'||!hv?1:1.15);const w=track(id,t);return [w.x-d.hw*k,w.x+d.hw*k,w.y,w.y+d.h*k]}
const hiddenAt=(id,t)=>!!(CAST[id].hidden&&CAST[id].hidden(t));
function planShot(sh,t0,t1){if(YT&&sh.fix)return {x:sh.fix.x,z:sh.fix.z,sc:0,off:[]};const all=Object.keys(CAST);let ids=sh.on?[].concat(sh.on):all.filter(i=>STAR[CAST[i].rig]&&!hiddenAt(i,t0+.05));
 const ts=[t0+.04,(t0+t1)/2,Math.max(t0+.05,t1-.04)];let L=1e9,R=-1e9,H=0;
 for(const t of ts)for(const id of ids){const s=actorSpan(id,t);L=Math.min(L,s[0]);R=Math.max(R,s[1]);H=Math.max(H,s[3]-Math.min(0,s[2]))}
 const m=sh.margin??(sh.shot==='wide'||!sh.shot?14:40);let zd;
 if(sh.shot==='close'||sh.shot==='reaction')zd=Math.min(2.8,.33*1920/H);else if(sh.shot==='medium')zd=Math.min(2.2,.24*1920/H);else zd=Math.min(sh.zmax||1.9,(1080-2*m)/(R-L));
 if(sh.z)zd=sh.z;const xd=sh.x??(L+R)/2;let best=null;
 const score=(x,z,list)=>{let sc=0;const off=new Set();for(const t of ts)for(const zz of [z,z*1.025]){for(const id of all){if(hiddenAt(id,t))continue;const s=actorSpan(id,t,1.06);const a=540+(s[0]-x)*zz,b=540+(s[1]-x)*zz;
   if(ids.includes(id)){if(a<m*.5||b>1080-m*.5)sc+=1000}else if(b>0&&a<1080&&(a<0||b>1080)&&!(sh.allowCut||[]).includes(id)){sc+=600;off.add(id)}}}return [sc,off]};
 for(let z=zd*.78;z<=zd*2.0;z+=zd*.015)for(let dx=-480;dx<=480;dx+=6){const x=xd+dx;let [sc]=score(x,z);sc+=Math.abs(z-zd)/zd*160+Math.abs(dx)*.06;if(!best||sc<best.sc)best={x,z,sc}}
 best.off=[...score(best.x,best.z)[1]];
 if(best.sc>=600&&!sh._re&&best.off.length){const nb=planShot({...sh,on:ids.concat(best.off),shot:sh.shot==='wide'?'wide':'two',z:undefined,x:undefined,_re:1},t0,t1);if(nb.sc<best.sc)return nb}
 if(best.sc>=600)console.warn('KADRAJ: çekim',sh.t,'temiz çözülemedi',JSON.stringify(best));
 return best}
function layoutCheck(){const ids=Object.keys(CAST).filter(i=>!(CAST[i].y>0)).sort((a,b)=>CAST[a].x-CAST[b].x);for(let i=1;i<ids.length;i++){const a=actorSpan(ids[i-1],0),b=actorSpan(ids[i],0);if(b[0]<a[1])console.warn('YERLEŞİM: '+ids[i-1]+' ile '+ids[i]+' çok yakın ('+Math.round(a[1]-b[0])+' birim çakışma)')}}
function initShots(){if(_shReady)return;layoutCheck();const end=typeof END!=='undefined'?END:D;
 SHOTS.forEach((sh,i)=>{const t1=i+1<SHOTS.length?SHOTS[i+1].t:end;const b=planShot(sh,sh.t,t1);SH_.push({...sh,x:b.x,z:b.z,t1,sc:b.sc})});_shReady=true}
function shotIdx(t){let i=0;for(let j=0;j<SH_.length;j++)if(t>=SH_[j].t)i=j;return i}
const TRD={cut:0,ease:.45,whip:.22,zoom:.3};
function shotXZ(s,t){let x=s.x;if(s.shot==='track'){const on=[].concat(s.on)[0];x=track(on,t).x+(s.off||0)}return [x,s.z]}
function cam0(t){initShots();const i=shotIdx(t);const a=SH_[i],p=SH_[Math.max(0,i-1)];const tr=a.tr||'ease';const d=TRD[tr]??.45;
 const k=i===0||d===0?1:easeIO(clamp((t-a.t)/d));const [ax,az]=shotXZ(a,t),[px,pz]=shotXZ(p,t);
 const push=1+(a.push??.02)*clamp((t-a.t-d)/Math.max(1,a.t1-a.t-d));let z=lerp(pz,az,k)*push;
 if(tr==='zoom')z*=1+.08*(1-easeOut(clamp((t-a.t)/.3)));if(d===0&&i>0)z=az*push;
 return {x:d===0&&i>0?ax:lerp(px,ax,k),z,gs:gsOf(z),i}}
function shake(t){let s=0;for(const [t0,a,f,d] of (SCENE.shakes||[]))s+=B(t,t0,a,f||45,d||6);return s}
function cam(t){const c=cam0(t);const s=shake(t);return {x:c.x+sn_(t*61)*s/c.z,z:c.z,gs:c.gs+Math.cos(t*53)*s,i:c.i}}
function scr(xw,yw,t){const c=cam(t);return [540+(xw-c.x)*c.z,c.gs-yw*c.z]}
function camMoving(t){initShots();const i=shotIdx(t);const s=SH_[i];if(i===0)return false;const d=TRD[s.tr||'ease']??.45;return t-s.t<d+.03}
function camCut(t){initShots();const i=shotIdx(t);const s=SH_[i];return (s.tr==='cut'&&t-s.t<1/60+1e-6)||(s.tr==='whip'&&t-s.t<TRD.whip+.02)}
/* ---------- konumlar ---------- */
let BASE={};
function POS(t){const c=cam(t);const o={t};
 for(const id in CAST){const w=track(id,t);const p=scr(w.x,w.y,t);o[id]={x:p[0],y:p[1],b:p,s:c.z,gy:c.gs,air:w.y>4,walk:0,vis:p[0]>VX0-500&&p[0]<VX1+500&&!hiddenAt(id,t),wy:w.y,wx:w.x}}
 if(CUR)o.P=o[CUR];if(o.T===undefined&&CAST.T)o.T=o.T;return o}
function faceOf(o,k){if(Array.isArray(k))return k;const t=o&&o.t!==undefined?o.t:TNOW;
 if(k==='CAM')return [540,820];if(typeof OBJ!=='undefined'&&OBJ[k])return scr(OBJ[k][0],OBJ[k][1],t);
 if(k==='P'&&CUR)k=CUR;const f=o[k];if(!f||!CAST[k])return [540,1000];const d=DNA[CAST[k].rig];return [f.x,f.y-d.eye*(CAST[k].scale||1)*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
/* ---------- konuşma ---------- */
const SPK={};for(const id in CAST)if(CAST[id].amp)SPK[CAST[id].amp]=id;
function speakerAt(t){for(const l of L)if(t>=l.s-.12&&t<l.e+.08)return SPK[l.who];return null}
const _ampBase=amp;
amp=(w,t)=>_ampBase(w==='P'&&CUR?CAST[CUR].amp:w==='T'&&CURT!=='T'?CAST[CURT].amp:w,t);
if(typeof visAt==='function'){const _v=visAt;visAt=(w,t)=>_v(w==='P'&&CUR?CAST[CUR].amp:w==='T'&&CURT!=='T'?CAST[CURT].amp:w,t)}
const ampOf=(id,t)=>CAST[id].amp?_ampBase(CAST[id].amp,t):0;
const talking=(id,t)=>Math.max(ampOf(id,t),ampOf(id,t-.1),ampOf(id,t+.1))>.02;
/* ---------- 4. BAKIŞ MOTORU ---------- */
function nearestMain(id,t){let best=null,bd=1e9;const x=track(id,t).x;for(const j in CAST){if(j===id||!MAINRIG[CAST[j].rig]||hiddenAt(j,t))continue;const d=Math.abs(track(j,t).x-x);if(d<bd){bd=d;best=j}}return best}
function autoLook(id,t){const s=speakerAt(t);if(s&&s!==id)return s;
 let last=null;for(const l of L){if(l.s>t)break;const a=SPK[l.who];if(a&&a!==id)last=a}
 if(s===id)return last||nearestMain(id,t);return last||nearestMain(id,t)}
function autoSwitch(t){let tc=-1e9;for(const l of L){for(const b of [l.s-.12,l.e+.08])if(b<=t&&b>tc)tc=b}return tc}
function tgtPoint(id,v,t,o){if(v==null||v==='SPK')v=autoLook(id,t);if(v==null)return [540,820];if(Array.isArray(v))return scr(v[0],v[1],t);return faceOf(o,v)}
function gazeRaw(id,t,o,dp){const k=tkv(id,'look',t,'SPK');let cur=tgtPoint(id,k.v,t,o);let t0=k.t0,pv=k.pv;
 if(k.v==='SPK'||k.v==null){const tc=autoSwitch(t);if(tc>t0){t0=tc;pv='__auto'}}
 const u=easeOut(clamp((t-t0)/.14));if(u<1){let prev=pv==='__auto'?tgtPoint(id,autoLook(id,t0-1e-3),t,o):tgtPoint(id,pv,t,o);if(dp<4){const q=gazeRaw(id,t0-1e-4,o,dp+1);if(q[2]<1)prev=q}cur=[lerp(prev[0],cur[0],u),lerp(prev[1],cur[1],u)]}
 return [cur[0],cur[1],u]}
/* bakış 5 kareye yayılır: kendiliğinden hedef değişiminde (konuşan, olay) göz ve gövde tek karede sıçramaz */
const GZM=new WeakMap();
function gazeAt(id,t,o){let m=GZM.get(o);if(!m)GZM.set(o,m={});const kk=id+t.toFixed(5);if(m[kk])return m[kk];const cur=[0,0];for(let k=0;k<5;k++){const hk='r'+id+(t-k/60).toFixed(5),q=m[hk]||(m[hk]=gazeRaw(id,t-k/60,o,0));cur[0]+=q[0]/5;cur[1]+=q[1]/5}

 /* mikro-sakkad: canlılık */const n=Math.floor(t/.8),sk=easeIO(clamp((t/.8-n)/.1)),ic=id.charCodeAt(0)+(id.charCodeAt(1)||0);const h=lerp(RND2((n-1)*7+ic),RND2(n*7+ic),sk),h2=lerp(RND2((n-1)*3+5),RND2(n*3+5),sk);
 return m[kk]=[cur[0]+(h-.5)*30,cur[1]+(h2-.5)*20]}
/* ---------- 5. DUYGU ---------- */
/* kesintisiz geçiş: önceki duygu yarımken yenisi gelirse, o anki YARIM halden devam eder (tek karelik zıplama olmaz) */
const EMOB=s=>({...s,body:{lean:s.lean,sy:s.sy,sx:s.sx,bob:s.bob,bobF:s.bobF,shake:s.shake,tilt:s.htilt}});
function emoAt(id,t,dp=0){const k=tkv(id,'emo',t,CAST[id].emo||'neutral');const u=easeIO(clamp((t-k.t0)/EMO_T));const a=EMO[k.v]||EMO.neutral;let b=EMO[k.pv]||EMO.neutral;if(u<1&&dp<5){const p=tkv(id,'emo',k.t0-1e-4,CAST[id].emo||'neutral');if(k.t0-1e-4-p.t0<EMO_T)b=EMOB(emoAt(id,k.t0-1e-4,dp+1))}
 const n=f=>lerp(b[f]||0,a[f]||0,u);const bd=(f,def)=>lerp((b.body||{})[f]??def,(a.body||{})[f]??def,u);const pick=u>.5?a:b;
 return {name:k.v,brow:n('brow'),tilt:n('tilt'),lid:n('lid'),wide:n('wide'),asym:n('asym'),sweat:!!pick.sweat,mouth:pick.mouth||'smile',
  lean:bd('lean',0),sy:bd('sy',1),sx:bd('sx',1),bob:bd('bob',0),bobF:(a.body||{}).bobF||6,shake:bd('shake',0),htilt:bd('tilt',0)}}
/* ---------- göz kırpma: deterministik, konuşurken/şaşkınken/korkarken YOK; büyük bakış değişiminde bir kez ---------- */
function blinkAt(id,t,e){if(e.wide>.45||e.lid>.9)return false;if(talking(id,t))return false;
 const sd=(id.charCodeAt(0)*13+(id.charCodeAt(1)||3)*7)%97;let tb=.5+RND2(sd)*1.6,n=0;while(tb<=t){if(t<tb+.13)return true;tb+=2.4+RND2(sd+(++n))*2.6}
 const k=tkv(id,'look',t,'SPK');if(k.v!==k.pv&&t-k.t0>.02&&t-k.t0<.14)return true;return false}
/* ---------- aktif kalıplar ---------- */
function actsAt(id,t,dir){const r={dx:0,dy:0,sx:1,sy:1,rot:0,yaw:0};for(const e of tkeys(id,'act')){const A=ACTS[e.act];if(!A)continue;const u=(t-e.t)/(e.dur||A.d);if(u<0||u>=1)continue;const q=A.f(u,dir||1,t);
 r.dx+=q.dx||0;r.dy+=q.dy||0;r.sx*=q.sx||1;r.sy*=q.sy||1;r.rot+=q.rot||0;r.yaw+=q.yaw||0}return r}
function handOf(id,t){const v=tkv(id,'H',t,'rest').v;return typeof v==='string'?{m:v}:v}
function faceOverride(id,t){return tkv(id,'face',t,null).v}
/* ---------- karakter durumları ---------- */
function bodyCommon(id,t,o,d){const f=o[id];const e=emoAt(id,t);const g=gazeAt(id,t,o);const sgn=clamp((g[0]-f.x)/90,-1,1);/* bakış gövdenin önünden geçerken gövde tek karede ters eğilmesin */const ac=actsAt(id,t,sgn);
 const tk=talking(id,t)?1:0;const k=CAST[id].scale||1;const S=d.base*k*f.s;
 const bob=Math.abs(sn_(t*e.bobF))*e.bob*d.h*(1-tk);const sh=sn_(t*47)*e.shake*3;
 return {f,e,g,sgn,ac,S,px:f.x+(ac.dx+sh)*f.s*k,py:f.y-(ac.dy+bob)*f.s*k,rot:e.lean*sgn+ac.rot+e.htilt,sx:e.sx*ac.sx,sy:e.sy*ac.sy*(1+.01*sn_(t*2.6+id.length))}}
function yawFrom(id,t,o,d,base){let s=0;for(let k=0;k<6;k++)s+=yawRaw(id,t-k/60,o,d,base);return s/6}/* dönüş 0,1 sn'ye yayılır */
function yawRaw(id,t,o,d,base){const fo=faceOverride(id,t);if(fo==='L')return -d.yawK*1.3;if(fo==='R')return d.yawK*1.3;if(fo==='F')return 0;if(fo==='B')return PI;
 const gl=gazeAt(id,t-.1,o);return clamp((gl[0]-o[id].x)/d.yawD,-1,1)*d.yawK}
function PS(t,o){const id=CUR;const d=DNA.pofi;const b=bodyCommon(id,t,o,d);const e=b.e;
 const c={S:b.S,px:b.px,py:b.py,rot:b.rot,sx:b.sx,sy:b.sy,yaw:yawFrom(id,t,o,d)+b.ac.yaw};
 let eyes=tkv(id,'eyes',t,'open').v;if(eyes==='happy'&&talking(id,t))eyes='open';if(eyes==='open'&&blinkAt(id,t,e))eyes='blink';
 Object.assign(c,{eyes,wide:e.wide,lid:e.lid,brow:e.brow,tilt:e.tilt,asym:e.asym,closed:e.mouth,H:handOf(id,t),sweat:e.sweat});
 c.look=pupil(toW(c,d.eyeL),b.g,d.pupil);return c}
function TS(t,o){const id=CURT;const d=DNA.pitir;const b=bodyCommon(id,t,o,d);const e=b.e;
 const c={S:b.S,px:b.px,py:b.py,rot:b.rot+sn_(t*1.3)*1.2,sx:b.sx,sy:b.sy,yaw:yawFrom(id,t,o,d)+b.ac.yaw,glint:true,alpha:1};
 let eyes=tkv(id,'eyes',t,'open').v;if(eyes==='happy'&&talking(id,t))eyes='open';if(eyes==='open'&&blinkAt(id,t,e))eyes='blink';
 /* Pıtır kaşı: brow<0 kalkık, >0 çatık */
 Object.assign(c,{eyes,wide:e.wide,lid:e.lid,brow:e.tilt>6?6:(e.brow<-3?-8:(e.tilt<-6?4:0)),closed:e.mouth,H:handOf(id,t)});
 c.look=pupil(toW(c,d.eyeL),b.g,d.pupil);return c}
function BS(id,t,o){const d=DNA.bidik;const b=bodyCommon(id,t,o,d);const e=b.e;const s=b.S;
 const ex=[b.px,b.py-262*s];let look;{const dx=b.g[0]-ex[0],dy=b.g[1]-ex[1];const L_=Math.hypot(dx,dy)||1;const m=Math.min(1,L_/150);look=[dx/L_*22*m,dy/L_*16*m]}
 const Hv=tkv(id,'H',t,'rest').v;const u=sn_(t*5);
 const HP={rest:[[-110,-100,-150],[110,-100,150]],up:[[-130,-230,-150],[130,-230,150]],gesture:[[-120,-120+u*20,-150],[200,-170-u*25,150]],pointR:[[-110,-100,-150],[230,-170,150]],pointL:[[-230,-170,-150],[110,-100,150]],hips:[[-150,-60,-150],[150,-60,150]]};
 const HPv=v=>Array.isArray(v)?v:(HP[v]||HP.rest);let hands=[0,1].map(i=>[0,1,2].map(j=>{let q=0;for(let k=0;k<12;k++)q+=HPv(tkv(id,'H',t-k/60,'rest').v)[i][j];return q/12}));/* el pozu 0,2 sn'de akar, tek karede sıçramaz */if(typeof BIDIK_EL==='function')hands=BIDIK_EL(id,t,hands,{x:b.px,y:b.py,s,rot:b.rot,sx:b.sx,sy:b.sy});let eyes='open';if(blinkAt(id,t,e))eyes='blink';
 return {x:b.px,y:b.py,s,rot:b.rot,sx:b.sx,sy:b.sy,hands,svg:bidikSVG({look,eyes,wide:e.wide>.5,brow:0,worry:e.tilt<-5,amp:ampOf(id,t),mouth:e.mouth==='sad'?'wavy':'smile',prop:t*3,hands,sweat:e.sweat,front:true,held:(SCENE.bidikHeld&&SCENE.bidikHeld(t))||''})}}
function DS(t,o){const id='D';const d=DNA.dog;const b=bodyCommon(id,t,o,d);const e=b.e;const dx=b.g[0]-b.px;
 const sleep=e.name==='sleep';const happy=e.name==='happy'||e.name==='excited';const fo=faceOverride(id,t);
 let wS=0,wH=0;for(let k=0;k<14;k++){const n=emoAt(id,t-k/60).name;if(n==='sleep')wS+=1/14;else if(n==='happy'||n==='excited')wH+=1/14}/* kuyruk hızı duygu değişince sıçramadan karışır */let yaw=0;for(let k=0;k<8;k++){const tk=t-k/60,fk=faceOverride(id,tk);yaw+=(fk==='L'?-.6:fk==='R'?.6:clamp((gazeAt(id,tk,o)[0]-b.px)/70,-1,1)*.5)/8}/* köpek de tek karede dönmez */yaw+=b.ac.yaw;
 const mouth=tkv(id,'mouth',t,null).v||(sleep?'sleep':e.name==='surprise'||e.name==='fear'?'O':e.name==='sad'?'sad':'pant');
 return {S:b.S,px:b.px,py:b.py-130*b.S,rot:b.rot,sy:b.sy*(sleep?1+.03*sn_(t*2):1),yaw,tail:(wS*sn_(t*2)+wH*sn_(t*16)+(1-wS-wH)*sn_(t*8))*24,earL:0,earR:0,
  eyes:sleep?'closed':(tkv(id,'eyes',t,'open').v),pup:[clamp(dx/40,-11,11),clamp((b.g[1]-b.py)/60,-6,6)],ps:e.wide>.5?.8:1,mouth}}
function DinoS(id,t,o){const d=DNA.dino;const b=bodyCommon(id,t,o,d);const e=b.e;const dx=b.g[0]-b.px;
 const open=talking(id,t)||['surprise','excited','fear'].includes(e.name)||tkv(id,'mouth',t,null).v==='open';
 return {x:b.px,y:b.py,s:b.S,svg:dinoSVG({eyes:e.lid>.9?'happy':'open',look:[clamp(dx/40,-9,9),clamp((b.g[1]-b.py+125*b.S)/40,-6,6)],mouth:open?'open':'smile',flash:false,arm:-30,tail:sn_(t*6+id.length)*12,rot:b.rot})}}
function CSt(t,o){const id='C';const d=DNA.cat;const f=o[id];const e=emoAt(id,t);const ac=actsAt(id,t,1);const hiss=e.name==='anger'||e.name==='fear';
 return {x:f.x+ac.dx*f.s,y:f.y-ac.dy*f.s,sc:d.base*f.s,pose:e.name==='sleep'?'loaf':'sit',yaw:0,tilt:ac.rot,eyes:e.name==='sleep'?'closed':'open',look:[clamp((gazeAt(id,t,o)[0]-f.x)/60,-5,5),2],
  mouth:hiss?'meow':'w',tail:hiss?-40:sn_(t*2)*18,crown:false,lid:0,sy:(hiss?1.08:1+.02*sn_(t*2))*ac.sy}}
/* ---------- 6. çizim ---------- */
const POFIS=Object.keys(CAST).filter(i=>CAST[i].rig==='pofi'),PITIS=Object.keys(CAST).filter(i=>CAST[i].rig==='pitir'&&i!=='T'),PITEL={},DINOS=Object.keys(CAST).filter(i=>CAST[i].rig==='dino'),BIDIKS=Object.keys(CAST).filter(i=>CAST[i].rig==='bidik');
const LAST={};
function initSlots(){const sc=$('stageChars');const after=$('slotP');let ref=after.nextSibling;
 for(const id of POFIS){if($('slot_'+id))continue;let g=el('g',{id:'slot_'+id});if(CAST[id].clipTop){const cp=el('clipPath',{id:'clip_'+id},$('stage').querySelector('defs'));el('rect',{id:'clipR_'+id,x:-3000,y:-3000,width:8000,height:6000},cp);const w=el('g',{'clip-path':`url(#clip_${id})`});w.appendChild(g);g=w}sc.insertBefore(g,ref)}
 for(const id of PITIS)if(!$('slot_'+id)){const g=el('g',{id:'slot_'+id});$('slotT').parentNode.insertBefore(g,$('slotT'))}
 $('shP').setAttribute('class','shd');$('shT').setAttribute('class','shd');$('shD').setAttribute('class','shd')}
function postPofi(p){if(p.asym){const tl=p.tilt;$('PbrowL').setAttribute('transform',`translate(0 ${p.brow-p.asym}) rotate(${tl} 332 268)`)}}
function render(T){initShots();initSlots();const t=SCENE.storyT?SCENE.storyT(T):T;TNOW=t;TNOW_C=t;const c=cam(t);CUR=POFIS[0]||null;const o=POS(t);POSC=o;
 const LT=`translate(${540-c.x*c.z} ${c.gs-GY*c.z}) scale(${c.z})`;
 $('L2').setAttribute('transform',LT);$('L2').innerHTML=SCENE.room?SCENE.room(t):'';
 $('LT').setAttribute('transform',LT);$('LT').innerHTML=SCENE.back?SCENE.back(t,o):'';
 $('LS').setAttribute('transform',LT);$('LS').innerHTML=SCENE.lights?SCENE.lights(t):'';
 const gs=c.gs;$('slotP').style.display='';
 for(const id of POFIS){CUR=id;const oo=POS(t);const p=PS(t,oo);drawPofi(t,p,oo);postPofi(p);LAST[id]={eyes:p.eyes,wide:p.wide};
  ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/.9;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
  $('shP').setAttribute('rx',170*p.S/.9);$('shP').setAttribute('cy',gs+4);$('shP').setAttribute('cx',oo[id].x);$('shP').setAttribute('opacity',.45*(1-clamp(oo[id].wy/400)));$('shP').style.display=CAST[id].noShadow?'none':'';
  $('slot_'+id).innerHTML=$('slotP').innerHTML.replace(/ id="[^"]*"/g,'');$('slot_'+id).style.display=oo[id].vis?'':'none';
  if(CAST[id].clipTop){const y=scr(0,CAST[id].clipTop,t)[1];$('clipR_'+id).setAttribute('y',-3000);$('clipR_'+id).setAttribute('height',3000+y)}}
 CUR=POFIS[0]||null;$('slotP').style.display='none';
 /* ikinci Pıtır: aynı rig'le çizilir, kopyası kendi yuvasına konur; PITEK(id,t,q,svg) kopyaya ek yapabilir */for(const id of PITIS){const g=$('slot_'+id);if(!o[id].vis){g.style.display='none';continue}g.style.display='';CURT=id;const q=TS(t,o);drawPitir(t,q,o);LAST[id]={eyes:q.eyes,wide:q.wide};['ThandL','ThandR'].forEach(i=>$(i).setAttribute('r',21*q.S/.74));['ThandL','ThandR'].forEach(i=>$(i).setAttribute('stroke-width',Math.min(8,21*q.S/.74*.36)));
  PITEL[id]=['ThandL','ThandR'].map(i=>({h:$(i).outerHTML.replace(/ id="[^"]*"/,''),p:[+$(i).getAttribute('cx'),+$(i).getAttribute('cy')]}));let h=[...$('slotT').childNodes].filter(e=>e.id!=='shT').map(e=>e.outerHTML||'').join('');if(typeof PITEK==='function')h=PITEK(id,t,q,h);g.innerHTML=`<ellipse class="shd" cx="${o[id].x}" cy="${gs+4}" rx="${140*q.S/.74}" ry="20" fill="#0A0C18" opacity=".45"/>`+h.replace(/ id="[^"]*"/g,'');CURT='T'}
 if(CAST.T){const q=TS(t,o);drawPitir(t,q,o);LAST.T={eyes:q.eyes,wide:q.wide};['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/.74;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
  $('shT').setAttribute('rx',140*q.S/.74);$('shT').setAttribute('cy',gs+4);$('shT').setAttribute('cx',o.T.x);$('shT').setAttribute('opacity',.45*(1-clamp(o.T.wy/300)));$('slotT').style.display=o.T.vis?'':'none'}else $('slotT').style.display='none';
 if(CAST.D){const d=DS(t,o);drawDog(d);$('shD').setAttribute('cy',gs+4);$('shD').setAttribute('cx',o.D.x);$('shD').setAttribute('rx',70*o.D.s*(1-clamp(o.D.wy/500)));$('slotD').style.display=o.D.vis?'':'none'}else $('slotD').style.display='none';
 if(CAST.C){drawCat(t,CSt(t,o));$('slotC').style.display=o.C.vis?'':'none'}else $('slotC').style.display='none';
 let hb='';for(const id of BIDIKS){if(!o[id].vis)continue;const b=BS(id,t,o);LAST[id]={eyes:'open'};hb+=`<g data-a="${id}"><ellipse class="shd" cx="${o[id].x}" cy="${gs+4}" rx="${150*b.s}" ry="${20*b.s}" fill="#0A0C18" opacity=".3"/><g transform="translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${b.s*b.sx} ${b.s*b.sy})">${b.svg}</g></g>`}$('slotB').innerHTML=hb;
 let hn='';for(const id of DINOS){if(!o[id].vis)continue;const n=DinoS(id,t,o);if(n.s<=0)continue;hn+=`<g data-a="${id}"><ellipse class="shd" cx="${o[id].x}" cy="${gs+4}" rx="${90*n.s*(1-clamp(o[id].wy/300))}" ry="${14*n.s}" fill="#0A0C18" opacity=".3"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g></g>`}$('slotN').innerHTML=hn;
 $('PR').innerHTML=SCENE.props?SCENE.props(t,o):'';$('fx').innerHTML=(SCENE.fx?SCENE.fx(t,o):'')+whipFX(t);
 $('stageFront').setAttribute('transform',LT);$('stageFront').innerHTML=SCENE.front?SCENE.front(t):'';
 $('SCRV').innerHTML=SCENE.screen?SCENE.screen(T,t,o):'';
 $('ttl').innerHTML=SCENE.overlay?SCENE.overlay(T,t,o):'';$('fade').setAttribute('opacity',SCENE.fade?SCENE.fade(T):0);
 if(!SCENE.noCap||!SCENE.noCap(T))drawCap(T);else $('cap').style.display='none'}
function whipFX(t){const i=shotIdx(t);const s=SH_[i];if(!s||s.tr!=='whip'||i===0)return '';const k=clamp((t-s.t)/(TRD.whip+.12));if(k>=1)return '';
 const dir=Math.sign(s.x-SH_[i-1].x)||1;let h='';for(let j=0;j<9;j++){const y=450+j*150+RND2(j)*50;h+=`<path d="M${dir>0?1280-k*1600:-200+k*1600} ${y} h${dir*-(220+RND2(j)*220)}" stroke="#FFFFFF" stroke-width="${8+RND2(j+1)*8}" stroke-linecap="round" opacity="${.75*(1-k)}"/>`}return h}
/* ---------- 7. QA ölçümü (qa2d.py çağırır) ---------- */
function actorEl(id){const r=CAST[id].rig;if(r==='pofi')return $('slot_'+id);if(r==='pitir')return id==='T'?$('slotT'):$('slot_'+id);if(r==='dog')return $('slotD');if(r==='cat')return $('slotC');return document.querySelector(`[data-a="${id}"]`)}
DIR_QA=function(T){render(T);const t=SCENE.storyT?SCENE.storyT(T):T;const sh=[...document.querySelectorAll('.shd')];sh.forEach(e=>e.dataset.d=e.style.display,e=>0);sh.forEach(e=>e.style.visibility='hidden');
 const R={};for(const id in CAST){const e=actorEl(id);if(!e)continue;const disp=e.closest('[style*="display: none"]');if(disp||e.style.display==='none'||hiddenAt(id,t))continue;const b=e.getBoundingClientRect();if(b.width<2)continue;R[id]=[b.left,b.top,b.right,b.bottom]}
 sh.forEach(e=>e.style.visibility='');const out=[];const allow=(id,k)=>SCENE.qaAllow&&SCENE.qaAllow(t,id,k);
 for(const id in R){const [l,tp,r,bt]=R[id];if(r<0||l>VW_)continue;
  if(((l<-3&&r>10)||(r>VW_+3&&l<VW_-10))&&!camMoving(t)&&!allow(id,'cut'))out.push(['kesik',id]);
  if(MAINRIG[CAST[id].rig]&&bt-tp<(YT?170:230)&&l>0&&r<VW_&&!allow(id,'small'))out.push(['küçük',id,Math.round(bt-tp)])}
 const ids=Object.keys(R);for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=R[ids[i]],b=R[ids[j]];const w=Math.min(a[2],b[2])-Math.max(a[0],b[0]),h=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(w<=0||h<=0)continue;
  const ar=Math.min((a[2]-a[0])*(a[3]-a[1]),(b[2]-b[0])*(b[3]-b[1]));if(w*h/ar>.12&&!allow(ids[i]+'+'+ids[j],'overlap'))out.push(['çakışma',ids[i]+'+'+ids[j],Math.round(w*h/ar*100)+'%'])}
 const s=speakerAt(t);if(s){if(!R[s]||R[s][2]<0||R[s][0]>VW_){if(!allow(s,'offscreen'))out.push(['konuşan_kadraj_dışı',s])}
  if(LAST[s]&&LAST[s].eyes!=='open'&&ampOf(s,t)>.1)out.push(['konuşurken_göz_kapalı',s])}
 const cg=$('cap');if(cg.style.display!=='none'){const cb=$('capBox').getBoundingClientRect();for(const id in R){if(!MAINRIG[CAST[id].rig])continue;const [l,tp,r,bt]=R[id];const fb=tp+(bt-tp)*.55;if(cb.right>l&&cb.left<r&&cb.bottom>tp&&cb.top<fb)out.push(['altyazı_yüzde',id])}}
 const ctr={};for(const id in R)ctr[id]=[(R[id][0]+R[id][2])/2,(R[id][1]+R[id][3])/2];
 return {out,ctr,cut:camCut(t)||camMoving(t)}};
