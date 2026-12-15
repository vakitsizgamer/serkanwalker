/* ===================== POFİ & PITIR KAPADOKYA'DA KAYBOLDU — ÇEKİRDEK ===================== */
let TNOW=0,POSC=null,CATSCR=null;const EV=DATA.EV;
const iS=(t,k,a=0,b=0)=>inR(t,S(k)+a,E(k)+b);
const KEYS=['P','T','B','D','N','C'];
const HGT={P:430,T:312,B:470,D:220,N:300,C:240};
const BASE={P:.92,T:.8,B:.82,D:.56,N:.62,C:.5};
const PS_=.9,TS_=.74;
/* ---------- sahneler ---------- */
const SCN=[['FIELD',0],['SKY',EV.SKY],['HOLE',EV.HOLE],['UG',EV.UG],['UGK',EV.WALK+2.2],['TUN',EV.TUN],['UG2',EV.UG2],['CHASE',EV.ROLL+1.3],['NARROW',EV.SQUEEZE+.5],['VIL',EV.VIL],['VILB',EV.DUSK],['FLY',EV.FLY],['FIN',EV.FIN]];
function scn(t){let r=SCN[0];for(const s of SCN)if(t>=s[1]-1e-6)r=s;return r[0]}
function scn0(t){let r=SCN[0];for(const s of SCN)if(t>=s[1]-1e-6)r=s;return r[1]}
/* geçiş türleri (sahne başlangıcında) */
const TRANS={SKY:'cloud',HOLE:'whip',UG:'iris',UGK:'dark',TUN:'iris',UG2:'iris',CHASE:'whip',NARROW:'dark',VIL:'flash',VILB:'whip',FLY:'cloud',FIN:'cloud'};
/* ---------- yardımcılar ---------- */
function kf(t,K){/* K:[[t,v...],...] -> easeIO ara değer dizisi */if(t<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i];const u=easeIO((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>lerp(v,b[j+1],u))}return K[K.length-1].slice(1)}
function kfl(t,K){if(t<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i];const u=(t-a[0])/(b[0]-a[0]);return a.slice(1).map((v,j)=>lerp(v,b[j+1],u))}return K[K.length-1].slice(1)}
function moving(t,K){const a=kf(t-.04,K),b=kf(t+.04,K);return Math.hypot(a[0]-b[0],(a[1]||0)-(b[1]||0))>4}
function arcY(t,t0,t1,h){return t>t0&&t<t1?Math.sin((t-t0)/(t1-t0)*Math.PI)*h:0}
function speaker(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.12)return l.who;return null}
function curLine(t){for(const l of L)if(t>=l.s-.05&&t<l.e+.12)return l;return null}
function lastSpk(t,not){let r=null;for(const l of L){if(l.s>t)break;if(l.who!==not)r=l.who}return r}
function nextSpk(t,not){for(const l of L)if(l.s>t&&l.who!==not)return l.who;return null}
/* ---------- 2B kamera ---------- */
/* shot: [t, {cx,cy,s}, geçiş süresi] ; dönüşüm tüm görüntüye uygulanır (paralaks yok) */
function cam2v(t){const sc=scn(t);const SH=SHOTS[sc]||[[0,{cx:960,cy:540,s:1},0]];let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;let v=SH[i][1];
 if(i>0&&t<SH[i][0]+SH[i][2]){const u=easeIO((t-SH[i][0])/SH[i][2]);const p=SH[i-1][1];v={cx:lerp(p.cx,v.cx,u),cy:lerp(p.cy,v.cy,u),s:lerp(p.s,v.s,u)}}
 return v}
function cam2(t){const v=cam2v(t);let s=v.s;for(const a of PUNCH){const k=clamp(1-Math.abs(t-a-.05)/.18);s*=1+.03*k}
 let cx=v.cx,cy=v.cy;if(!FREECAM[scn(t)]){const hw=960/s,hh=540/s;cx=clamp(cx,hw,1920-hw);cy=clamp(cy,hh,1080-hh)}
 let sh=0;for(const [a,amp,d] of SHAKES)if(inR(t,a,a+d))sh=Math.max(sh,amp*(1-ramp(t,a,a+d)));
 return `translate(${960+Math.sin(t*83)*sh} ${540+Math.cos(t*71)*sh*.8}) scale(${s}) translate(${-cx} ${-cy})`}
/* ---------- konum ---------- */
function POS(t){const sc=scn(t);CAM=camFor(sc);const o={_sc:sc,_3:{}};
 for(const k of KEYS){const w=TRACK[sc](k,t);o._3[k]=w;
  if(w.scr){o[k]={x:w.x,y:w.y,s:w.s,gy:w.y,vis:w.vis!==false,air:true,walk:w.walk||0,b:[w.x,w.y],z:w.z||w.s};continue}
  let yb=w.Y||0;if(w.walk)yb+=Math.abs(Math.sin(t*(w.run?15:11)))*(w.run?26:14);
  const gY=w.gY||0;const p=P3(w.X,yb,w.Z),g=P3(w.X,gY,w.Z);
  o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.vis!==false&&w.Z-CAM.z>200,air:(w.Y||0)>gY+5||w.noSh,walk:w.walk||0,z:p[2]}}
 return o}
function wp(X,Y,Z){const p=P3(X,Y,Z);return [p[0],p[1]]}
function catHead(o){if(CATSCR)return CATSCR;const f=o.C;return [f.x,f.y-150*f.s]}
function faceOf(o,k){if(Array.isArray(k))return k;if(k==='CAM')return [960,520];if(k==='CAT')return catHead(o);
 if(typeof k==='string'&&TGT[k])return TGT[k](o);const f=o[k];if(!f)return [960,520];return [f.x,f.y-HGT[k]*.62*f.s*(BASE[k]/.8)]}
function headTop(o,k){const f=o[k];return [f.x,f.y-HGT[k]*1.05*f.s*(BASE[k]/.8)]}
const TGT={};
function OBST(){return []}
/* ---------- bakış (konuşana/olaya) ---------- */
function lookFor(k,t,o){const sc=o._sc;const ov=LOOKS[sc]&&LOOKS[sc](k,t,o);if(ov)return ov;const sp=speaker(t);
 if(sp&&sp!==k&&o[sp]&&o[sp].vis)return sp;
 if(sp===k){const ls=nextSpk(t,k)||lastSpk(t,k);if(ls&&o[ls]&&o[ls].vis)return ls;for(const q of ['P','T','B'])if(q!==k&&o[q].vis)return q}
 const ls=lastSpk(t,k);if(ls&&o[ls]&&o[ls].vis)return ls;return 'CAM'}
/* ---------- konuşma jesti (repliğe göre) ---------- */
function talkGesture(k,t,o){const l=curLine(t);if(!l||l.who!==k)return null;const txt=LINES_TXT[l.lbl]||'';const u=(t-l.s)/(l.e-l.s);const tgt=lookFor(k,t,o);
 const h=hsh(l.s*7);if(u>.75)return null;
 if(txt.endsWith('?'))return {m:'shrug'};
 if(/!/.test(txt))return h<.5?{m:'point',tg:tgt,len:200}:{m:'wave'};
 if(h<.33)return {m:'cup'};if(h<.66)return {m:'point',tg:tgt,len:170};return null}
const LINES_TXT={};
/* ---------- POFİ ---------- */
function PS(t,o){const f=o.P;const c={S:f.s*BASE.P,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,lid=0,brow=0,closed='smile',H={m:'rest'};const tg=faceOf(o,lookFor('P',t,o));
 const g=talkGesture('P',t,o);if(g)H=g;
 Object.assign(c,{eyes,wide,lid,brow,tilt:0,closed,H,sweat:false});
 if(tg)c.yaw=clamp((tg[0]-f.x)/900,-1,1)*.32;
 if(f.walk){c.H={m:'run'};const w=o._3.P;if(w.dir)c.yaw=w.dir*.42}
 ACTP[o._sc]&&ACTP[o._sc](t,c,o);
 if(!c.wide&&c.eyes==='open'){const ph=(t+.7)%3.6;if(ph<.11)c.eyes='blink'}
 c.look=pupil(toW(c,[400,356]),c.tgOverride||tg,16);return c}
/* ---------- PITIR ---------- */
function TS(t,o){const f=o.T;const c={S:f.s*BASE.T,px:f.x,py:f.y+28*TS_*f.s,rot:0,sx:1,sy:1,yaw:0,glint:true,alpha:1};
 let H={m:'rest'};const tg=faceOf(o,lookFor('T',t,o));const g=talkGesture('T',t,o);if(g)H=g;
 Object.assign(c,{eyes:'open',wide:false,lid:0,brow:0,closed:'smile',H});
 if(tg)c.yaw=clamp((tg[0]-f.x)/900,-1,1)*.3;
 if(f.walk){c.H={m:'run'};const w=o._3.T;if(w.dir)c.yaw=w.dir*.4}
 ACTT[o._sc]&&ACTT[o._sc](t,c,o);
 if(!c.wide&&c.eyes==='open'){const ph=(t+1.9)%3.3;if(ph<.11)c.eyes='blink'}
 c.look=pupil(toW(c,[400,400]),c.tgOverride||tg,22);return c}
function backArms(q,t,o){['TbArmLo','TbArmLi','TbArmRo','TbArmRi'].forEach(i=>$(i).setAttribute('d',''))}
/* ---------- FISTIK ---------- */
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,lookFor('D',t,o));let dx=tg[0]-f.x;
 const d={S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*8)*24,earL:0,earR:0,eyes:'open',pup:[clamp(dx/40,-11,11),clamp((tg[1]-f.y+150*S_)/50,-6,8)],ps:1,mouth:'pant'};
 if(f.walk){d.yaw=(o._3.D.dir||1)*.45;d.tail=Math.sin(t*16)*30}
 ACTD[o._sc]&&ACTD[o._sc](t,d,o);return d}
/* ---------- MIRMIR ---------- */
function CS(t,o){const f=o.C;CATSCR=null;const c={x:f.x,y:f.y,sc:.8*f.s,pose:'loaf',yaw:0,tilt:0,eyes:'closed',look:[0,0],mouth:'w',tail:Math.sin(t*2)*14,crown:false,lid:0,sy:1+.03*Math.sin(t*2.2),paw:false};
 ACTC[o._sc]&&ACTC[o._sc](t,c,o);return c}
/* ---------- BIDIK ---------- */
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,lookFor('B',t,o));const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 const b={eyes,wide:false,brow:0,worry:false,mouth:'smile',sweat:false,hands:[[-170,-120,-150],[170,-150,150]],rot:0,prop:t*3,held:''};
 const l=curLine(t);if(l&&l.who==='B'){const u=(t-l.s)/(l.e-l.s);if(u<.7)b.hands=hsh(l.s)>.5?[[-150,-380,-150],[190,-190,150]]:[[-200,-250,-150],[200,-250,150]]}
 if(o._3.B.fly)b.prop=t*28;
 ACTB[o._sc]&&ACTB[o._sc](t,b,o);
 const a_=amp('B',t);
 b.svg=bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes:b.eyes,wide:b.wide,brow:b.brow,worry:b.worry,amp:a_,mouth:a_>.12?'open':b.mouth,prop:b.prop,hands:b.hands,sweat:b.sweat,front:false,held:b.held});
 return {x:f.x,y:f.y,s,svg:b.svg,hands:b.hands,rot:b.rot}}
/* ---------- DİNO ---------- */
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,lookFor('N',t,o));
 const n={look:[clamp((tg[0]-f.x)/40,-9,9),clamp((tg[1]-(f.y-200*s))/40,-6,8)],mouth:'smile',flash:false,arm:10,eyes:'open',tail:Math.sin(t*6)*14,rot:0,sx:1};
 if(f.walk){n.tail=Math.sin(t*14)*20;n.rot=Math.sin(t*15)*5;n.sx=o._3.N.dir||1}
 ACTN[o._sc]&&ACTN[o._sc](t,n,o);
 return {x:f.x,y:f.y,s,svg:dinoSVG(n),sx:n.sx}}
const ACTP={},ACTT={},ACTD={},ACTC={},ACTB={},ACTN={},LOOKS={},TRACK={},SHOTS={},FREECAM={},BACKS={},ITEMS={},FXS={};
const PUNCH=[],SHAKES=[];
/* ---------- geçiş katmanı ---------- */
function transSVG(t){let h='';for(const [nm,t0] of SCN){if(!t0)continue;const ty=TRANS[nm];const d=t-t0;if(d<-.45||d>.45)continue;
 const k=1-Math.abs(d)/.45;/* 1 = tam kapalı (sınırda) */
 if(ty==='cloud'){const u=d<0?(d+.45)/.45:1+d/.45;/* 0..2 */let g='';for(let i=0;i<9;i++){const y=60+i*125,x=lerp(2600,-700,u/2)+((i%3)-1)*180;g+=`<g transform="translate(${x} ${y}) scale(${3.6+(i%2)*.8})">${blob(0,0,[[0,0,60],[-62,14,42],[64,12,46],[22,-30,46],[-28,-22,38],[110,20,40],[-110,22,40]],'#FFFFFF',3)}</g>`}h+=g;
  if(k>.75)h+=`<rect width="1920" height="1080" fill="#FFFFFF" opacity="${(k-.75)/.25}"/>`}
 if(ty==='iris'){const r=d<0?lerp(1200,0,easeIn((d+.45)/.45)):lerp(0,1200,easeOut(d/.45));h+=`<path d="M0 0 H1920 V1080 H0Z M${960-r} 540 a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0Z" fill="#000" fill-rule="evenodd"/>`}
 if(ty==='dark')h+=`<rect width="1920" height="1080" fill="#000" opacity="${easeIO(k)}"/>`;
 if(ty==='flash')h+=`<rect width="1920" height="1080" fill="#FFF8E0" opacity="${easeIO(k)}"/>`;
 if(ty==='whip'){const u=d<0?(d+.45)/.45:1+d/.45;let g='';for(let i=0;i<30;i++){const y=hsh(i*3.1)*1080;g+=`<rect x="0" y="${y}" width="1920" height="${8+hsh(i)*30}" fill="#3A2618" opacity="${.6*k}"/>`}h+=`<rect width="1920" height="1080" fill="#2A1A10" opacity="${k}"/>`+g}}
 return h}
