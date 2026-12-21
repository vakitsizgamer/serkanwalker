/* =====================================================================
   USTA KATMANI (deneme) — dir.js'den SONRA yüklenir (build.py'de adın başına + koy: +matter.js +usta.js)
   1) duygu/beden ekleri  2) FİZİK (Matter.js, sabit adım, deterministik)  3) TUTMA MOTORU
   4) sabit kadraj + dikey kamera  5) olay kaydı (ses senkronu) ve QA ölçümü
   Rig'lere dokunmaz. Sahne `USTA` nesnesiyle yalnız veri verir.
   ===================================================================== */
Object.assign(EMO,{
 shock:{brow:-20,tilt:-6,wide:1,mouth:'flat',body:{lean:-8,sy:1.07,sx:.97}},
 focus:{brow:4,tilt:5,lid:.22,mouth:'flat',body:{lean:4,sy:.985}},
 mischief:{brow:2,tilt:8,lid:.3,asym:8,mouth:'smile',body:{lean:4,bob:.01,bobF:7}},
 deadpan:{brow:3,tilt:0,lid:.5,mouth:'flat',body:{sy:.98}}});
Object.assign(ACTS,{
 lift:{d:.6,f:u=>u<.4?{sy:1-.09*sn_(u/.4*PI/2),sx:1+.05*sn_(u/.4*PI/2)}:{sy:1-.09*Math.cos((u-.4)/.6*PI/2)+.035*sn_((u-.4)/.6*PI),sx:1+.05*Math.cos((u-.4)/.6*PI/2)}},
 recoil:{d:.55,f:(u,s)=>({dx:-s*26*Math.exp(-u*3)*sn_(u*PI),rot:-s*7*Math.exp(-u*2.5)*sn_(u*1.6*PI),sy:1-.06*sn_(u*PI)})},
 windup:{d:.5,f:(u,s)=>({rot:u<.6?9*s*sn_(u/.6*PI/2):9*s*Math.cos((u-.6)/.4*PI/2)-8*s*sn_((u-.6)/.4*PI),sy:u<.6?1-.05*u/.6:.95+.09*(u-.6)/.4})}});
/* ---------- 2. FİZİK: dünya birimi, yükseklik yukarı (+). g birim/sn² ---------- */
const FZ={H:240,g:USTA.g||2300,tr:{},ev:[],ready:false};
FZ.run=function(P){P=P||USTA.par||{};const M=Matter,{Engine,Bodies,Body,Composite,Events}=M;M.Common._seed=0;M.Common._nextId=0;
 const en=Engine.create({positionIterations:14,velocityIterations:10});en.gravity.y=1;en.gravity.scale=FZ.g/1e6;
 const st={isStatic:true,friction:.8,restitution:.05};
 for(const [x0,x1,top,h] of USTA.solids){const b=Bodies.rectangle((x0+x1)/2,-top+h/2,x1-x0,h,st);b.lab='z';Composite.add(en.world,b)}
 const B={},ob=USTA.bodies(P);for(const k in ob){const q=ob[k];B[k]=Bodies.rectangle(q.x,-q.y,q.s,q.s,{restitution:P.rest??.28,friction:.7,frictionStatic:1.1,frictionAir:.002,density:.001*(q.m||1),chamfer:{radius:8}});B[k].lab=k;B[k].s=q.s;FZ.tr[k]=[];Composite.add(en.world,B[k])}
 const kin=(USTA.kin?USTA.kin(P):[]).map(q=>{const b=q.r?Bodies.circle(0,9999,q.r,{isStatic:true,friction:.25,restitution:.2}):Bodies.rectangle(0,9999,q.w,q.h,{isStatic:true,friction:.1});b.lab=q.n;Composite.add(en.world,b);return [q,b]});
 FZ.ev=[];let t=0;const S={};const last={};
 Events.on(en,'collisionStart',e=>{for(const p of e.pairs){const a=p.bodyA,b=p.bodyB;const v=Math.hypot(a.velocity.x-b.velocity.x,a.velocity.y-b.velocity.y)*60;const k=(B[a.lab]?a.lab:b.lab);if(v<110||t-(last[k]||-9)<.07)continue;last[k]=t;const c=p.collision.supports[0]||b.position;FZ.ev.push([+t.toFixed(3),Math.round(c.x),Math.round(-c.y),Math.round(v),a.lab,b.lab])}});
 const N=Math.ceil((USTA.end||D)*FZ.H),dt=1/FZ.H,holds=USTA.holds;holds.forEach(h=>{h.k=null});
 for(let i=0;i<=N;i++){t=i*dt;for(const k in B)S[k]={x:B[k].position.x,y:-B[k].position.y,a:B[k].angle,s:B[k].s};
  for(const [q,b] of kin){const p=q.p(t),on=!q.on||q.on(t);const nx=on?p[0]:0,ny=on?-p[1]:9999;const was=b.position.y<9000;b.deltaTime=1000/FZ.H;Body.setVelocity(b,on&&was?{x:(nx-b.position.x)/dt/60,y:(ny-b.position.y)/dt/60}:{x:0,y:0});Body.setPosition(b,{x:nx,y:ny})}
  for(const h of holds){const b=B[h.o];
   if(t>=h.grab&&!h.k){Body.setStatic(b,true);const s=S[h.o];const a1=Math.round(s.a/(PI/2))*PI/2;h.a0=s.a;h.a1=a1;h.k=[[h.grab,s.x,s.y],...h.path(S,s).map(p=>p.length>3?p:[p[0],p[1],p[2]])]}
   if(h.k&&t<h.rel){const p=FZ.path(h.k,t),q=FZ.path(h.k,t+.02),r=FZ.path(h.k,t-.02);const ax=(q[0]-2*p[0]+r[0])/.0004;if(h.xf&&h.xf(t)!=null)p[0]=h.xf(t);if(h.add)p[1]+=h.add(t);const sw=(h.da||0)*easeIO(clamp((t-h.rel+.5)/.3))+clamp(-ax/9000,-.16,.16)*sn_(clamp((t-h.grab)/(h.rel-h.grab))*PI);Body.setPosition(b,{x:p[0],y:-p[1]});Body.setAngle(b,lerp(h.a0,h.a1,easeIO(clamp((t-h.grab)/.35)))+sw)}
   if(h.k&&!h.done_&&t>=h.rel){h.done_=1;Body.setStatic(b,false);b.deltaTime=1000/FZ.H;Body.setAngularVelocity(b,0);if(h.toss){const to=h.toss.to,T=h.toss.T,p=b.position;b.frictionAir=0;Body.setVelocity(b,{x:(to[0]-p.x)/T/60,y:-((to[1]+p.y)/T+.5*FZ.g*T)/60});Body.setAngularVelocity(b,-(h.toss.spin??PI/2)/T/60)}else Body.setVelocity(b,{x:0,y:0})}}
  Engine.update(en,1000/FZ.H);for(const k in B)FZ.tr[k].push([B[k].position.x,-B[k].position.y,B[k].angle])}
 holds.forEach(h=>delete h.done_);FZ.ready=true;return S};
/* yumuşak yol: Hermite; uçlarda hız 0, arada akıcı (robotik duraklama yok) */
FZ.path=function(K,t){if(t<=K[0][0])return [K[0][1],K[0][2]];const n=K.length-1;if(t>=K[n][0])return [K[n][1],K[n][2]];let i=0;while(t>=K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=(t-a[0])/h;
 const m=(j,c)=>j===0||j===n?0:(()=>{const d0=(K[j][c]-K[j-1][c])/(K[j][0]-K[j-1][0]),d1=(K[j+1][c]-K[j][c])/(K[j+1][0]-K[j][0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)})();
 return [1,2].map(c=>(2*u**3-3*u*u+1)*a[c]+(u**3-2*u*u+u)*h*m(i,c)+(-2*u**3+3*u*u)*b[c]+(u**3-u*u)*h*m(i+1,c))};
FZ.at=function(k,t){if(!FZ.ready)FZ.run();const T=FZ.tr[k],f=clamp(t*FZ.H,0,T.length-1),i=Math.floor(f),a=T[i],b=T[Math.min(i+1,T.length-1)],u=f-i;return [lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)]};
/* ---------- 3. TUTMA MOTORU: bak → uzan → temas → kavra → taşı → bırak → doğal poz ---------- */
const HR=16;
function gripPt(h,t,i){const p=FZ.at(h.o,t),s=USTA.size/2+HR*(h.hand==='both'?.3:.45);if(h.hand==='both'){const a=-p[2]+Math.round(p[2]/(PI/2))*PI/2,q=i?1:-1,dy=-USTA.size*.12;return [p[0]+q*s*Math.cos(a)-dy*Math.sin(a),p[1]+q*s*Math.sin(a)+dy*Math.cos(a)]}const g=h.grip||'top';return g==='top'?[p[0],p[1]+s]:g==='left'?[p[0]-s,p[1]]:[p[0]+s,p[1]]}
function handGoal(id,i,t){let w=0,p=null,held=null;
 for(const h of USTA.holds){if(h.who!==id||(h.hand!==i&&h.hand!=='both'))continue;const side=h.hand==='both'?(i?1:-1):0;const out=h.out||.35;if(t<h.reach||t>h.rel+out)continue;
  if(t<h.grab){w=easeIO((t-h.reach)/(h.grab-h.reach));p=gripPt(h,h.grab,i);const op=sn_(clamp((t-h.reach)/(h.grab-h.reach))*PI);p=[p[0]+side*(side>0?22:34)*op,p[1]+(side>0?USTA.size*1.05*op:side?-30*op:30*(1-w))]}else if(t<h.rel){w=1;p=gripPt(h,t,i);held=h}
  else{const u=(t-h.rel)/out;w=1-easeIO(u);p=h.k?(()=>{const g=gripPt(h,h.rel,i);return [g[0]+(side<0?-6*u:side?side*46*easeOut(u):-(h.toss?0:10*u)),g[1]+(side<0?-120:side?8:h.toss?20:26)*u]})():null}return {w,p,held}}
 for(const h of USTA.points||[]){if(h.who!==id||h.hand!==i||t<h.t0||t>h.t1)continue;const a=h.in??.25,b=h.out??.3;w=Math.min(easeIO(clamp((t-h.t0)/a)),easeIO(clamp((h.t1-t)/b)));return {w,p:h.p(t),held:h.hold?h:null}}
 return null}
const _handsW=handsW;const HANDQ={};
handsW=function(c,kind,t,o){const id=kind==='P'?CUR:'T';const base=_handsW(c,kind,t,o);const sh=kind==='P'?[[232,450],[572,450]]:[[212,470],[588,470]];
 return base.map((w,i)=>{const g=handGoal(id,i,t);if(!g||!g.p)return w;let q=scr(g.p[0],g.p[1],t);const l=toL(c,q),both=g.held&&g.held.hand==='both'&&i===0,S0=both?HCOL[id][1]:sh[i],d=Math.hypot(l[0]-S0[0],l[1]-S0[1]);if(g.held)HANDQ[id+i]={t,arm:d,want:q};
  return [lerp(w[0],q[0],g.w),lerp(w[1],q[1],g.w)]})};
/* hedefi olan el gövde korumasından muaf: iki elle taşımada yakın kol gövdenin önünden geçer */
const _guard=HG.guard;HG.guard=(c,kind,hands,obs)=>{const id=kind==='P'?CUR:'T';const g=_guard(c,kind,hands,obs);return hands.map((h,i)=>{const q=handGoal(id,i,TNOW);return q&&q.w>.02&&USTA.holds.some(x=>x.who===id&&x.hand==='both'&&TNOW>=x.reach&&TNOW<=x.rel+(x.out||.35))?[lerp(g[i][0],h[0],clamp(q.w*3)),lerp(g[i][1],h[1],clamp(q.w*3))]:g[i]})};
/* kapanan avuç: el dairesi yüzeye yaslanır, eldiven gibi nesnenin ÖNÜNE sarılır (parmak uydurulmaz, renk/kontur rig'den) */
function mitten(x,y,z,rot,side,k,col){const r=HR*1.12*z,sw=Math.min(9,r*.34);const palm=`<ellipse cx="${side*r*.22}" cy="0" rx="${r*(1-.2*k)}" ry="${r*(1+.2*k)}"/>`;const fl=k>.03?`<path d="M${side*r*.1} ${-r*.62} H${-side*r*1.55*k} a${r*.5} ${r*.5} 0 0 ${side>0?0:1} 0 ${r*1.0} H${side*r*.1}Z"/>`:'';
 return `<g transform="translate(${x} ${y}) rotate(${rot})" stroke-linejoin="round"><g fill="${INK}" stroke="${INK}" stroke-width="${sw*2}">${palm}${fl}</g><g fill="${col}">${palm}${fl}</g>${k>.6?`<path d="M${-side*r*1.35*k} ${-r*.1} h${side*r*.7}" stroke="${INK}" stroke-width="${sw*.55}" stroke-linecap="round" opacity=".55"/>`:''}</g>`}
const HCOL={P:['#3EC7B6',[452,604],40,22],T:['#FF9EC4',[448,606],36,19]};
function frontHands(t){let h='';const z=cam(t).z;
 for(const [id,r] of [['P','P'],['T','T']]){if(!CAST[id])continue;const bh=USTA.holds.find(x=>x.who===id&&x.hand==='both'&&t>=x.reach&&t<=x.rel+(x.out||.35));
  for(const i of [0,1]){const g=handGoal(id,i,t);if(!g||!g.w)continue;const e=$(r+'hand'+'LR'[i]);const X=+e.getAttribute('cx'),Y=+e.getAttribute('cy');
   if(bh){const [col,s0,w0,w1]=HCOL[id];const c=LAST_C[id];const k=t<bh.grab?0:t<bh.rel?easeOut(clamp((t-bh.grab)/.16)):1-easeOut(clamp((t-bh.rel)/.14));const pa=FZ.at(bh.o,t)[2];const rot=t>=bh.grab&&t<bh.rel?(pa-Math.round(pa/(PI/2))*PI/2)*180/PI:0;
    /* yakın kol gövdenin önünden iner */if(i===0&&c&&g.w>.05){/* omuz, kol öne geldikçe gövde yüzeyinde yandan öne kayar */const s=toW(c,[lerp(222,s0[0],easeIO(g.w)),lerp(540,s0[1],easeOut(g.w))]),q=c.S;/* dirsek gövdenin dışına-aşağı kırılır: kol ağzı/yüzü kapatmaz */const mx=X>s[0]?lerp(s[0],X,.86):(s[0]+X)/2,my=Math.max(s[1],Y)+16*q;const d=`M${s[0]} ${s[1]} Q${mx} ${my} ${X} ${Y}`;h+=`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w0*q}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w1*q}" stroke-linecap="round"/>`}
    /* uzak el uzanırken/çekilirken nesnenin ARKASINDA kalır */if(i===1&&(t<bh.grab-.12||t>bh.rel+.14))continue;h+=mitten(X,Y,z,rot,i?1:-1,k,col);
    const u=(t-bh.grab)/.22;if(u>0&&u<1)for(const a of [-50,0,50]){const A=(a+(i?0:180))*PI/180,r0=(26+16*u)*z,r1=r0+13*z*(1-u);h+=`<path d="M${X+Math.cos(A)*r0} ${Y+Math.sin(A)*r0} L${X+Math.cos(A)*r1} ${Y+Math.sin(A)*r1}" stroke="#FFF" stroke-width="${4*z}" stroke-linecap="round"/>`}}
   else if(g.w>.55)h+=e.outerHTML.replace(/ id="[^"]*"/,'')}}return h}
/* ---------- 4. KAMERA: fix:{x,z,gs} — gs zemin çizgisinin ekran y'si (raf çekimi için aşağı iner) ---------- */
const _initShots=initShots;initShots=function(){if(_shReady)return;_initShots();SH_.forEach(s=>{if(s.fix)Object.assign(s,s.fix)})};
const _cam0=cam0;cam0=function(t){const c=_cam0(t);const i=c.i,a=SH_[i],p=SH_[Math.max(0,i-1)];if(a.gs===undefined&&p.gs===undefined)return c;const d=TRD[a.tr||'ease']??.45;const k=i===0||d===0?1:easeIO(clamp((t-a.t)/d));const G=s=>s.gs??gsOf(s.z);return {...c,gs:lerp(G(p),G(a),k)}};
/* ---------- 5. QA ---------- */
window.ustaQA=function(){const r=[];if(!FZ.ready)FZ.run();const ks=Object.keys(FZ.tr);
 for(let t=0;t<D;t+=1/30){render(t);for(const k in HANDQ){const q=HANDQ[k];if(Math.abs(q.t-t)>1e-6)continue;const e=$(k[0]+'hand'+'LR'[k[1]]);const dd=Math.hypot(e.getAttribute('cx')-q.want[0],e.getAttribute('cy')-q.want[1])/cam(t).z;const g=handGoal(k[0],+k[1],t);if(g&&g.held&&g.w>.99&&dd>6)r.push([+t.toFixed(2),k,'el-nesne ayrik',Math.round(dd)]);if(q.arm>470)r.push([+t.toFixed(2),k,'kol uzun',Math.round(q.arm)])}
  for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=FZ.at(ks[i],t),b=FZ.at(ks[j],t);const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<USTA.size*.93)r.push([+t.toFixed(2),ks[i]+ks[j],'ic ice',Math.round(d)])}
  for(const k of ks)if(FZ.at(k,t)[1]<USTA.size*.44)r.push([+t.toFixed(2),k,'zemine girdi'])}
 return r};
/* açılışta (ilk 1,2 sn) göz kırpma yok: ilk kare kancadır */
const _blinkAt=blinkAt;blinkAt=function(id,t,e){return t<1.2||USTA.holds.some(h=>h.who===id&&t>h.reach&&t<h.rel+.3)?false:_blinkAt(id,t,e)};

/* ---------- 6. YÜZ: her duygunun kendi ağzı (konuşma yokken). Şekiller onaylı konuşma ağızlarıyla aynı elips ---------- */
Object.assign(EMO.surprise,{mouth:'O'});Object.assign(EMO.shock,{mouth:'OO'});Object.assign(EMO.fear,{mouth:'sad'});Object.assign(EMO.excited,{mouth:'joy'});Object.assign(EMO.focus,{mouth:'purse'});Object.assign(EMO.curiosity,{mouth:'o'});Object.assign(EMO.happy,{mouth:'grin'});
EMO.effort={brow:7,tilt:9,lid:.38,mouth:'purse',body:{lean:2,sy:.97,shake:.35}};EMO.proud={brow:-10,tilt:-3,lid:.18,mouth:'grin',body:{lean:-3,sy:1.03}};EMO.awe={brow:-15,tilt:-6,wide:.75,mouth:'o',body:{lean:3,sy:1.03}};
const MSH={O:{rx:23,ry:26},OO:{rx:28,ry:37},o:{rx:14,ry:12},joy:{rx:46,ry:34}};let FACE_ID=null;const LAST_C={};
const _visShape=visShape;visShape=function(w,t){const v=_visShape(w,t);if(v||!FACE_ID)return v;const k=tkv(FACE_ID,'emo',t,CAST[FACE_ID].emo||'neutral');const a=MSH[(EMO[k.v]||{}).mouth],b=MSH[(EMO[k.pv]||{}).mouth];if(!a)return v;const u=back(clamp((t-k.t0)/.2));const f=b||{rx:a.rx*.7,ry:4};const br=k.v==='excited'?1+.12*Math.sin(t*15):1;return {rx:lerp(f.rx,a.rx,u),ry:Math.max(4,lerp(f.ry,a.ry,u)*br)}};
const mouthLine=(el,m,cx,cy)=>{if(m==='grin')el.setAttribute('transform',`translate(${cx} ${cy}) scale(1.16 1.4) translate(${-cx} ${-cy})`);else if(m==='purse')el.setAttribute('transform',`translate(${cx} ${cy+4}) scale(.5 1) translate(${-cx} ${-cy})`);else return false;return true};
const _dP=drawPofi;drawPofi=function(t,p,o){const m=p.closed;FACE_ID=CUR;LAST_C.P=p;p.closed=m==='purse'?'flat':m;_dP(t,p,o);p.closed=m;FACE_ID=null;$('PmFlat').removeAttribute('transform');mouthLine($(m==='purse'?'PmFlat':'PmSmile'),m,405,505)};
const _dT=drawPitir;drawPitir=function(t,q,o){const m=q.closed;FACE_ID='T';LAST_C.T=q;q.closed=m==='purse'?'flat':m==='grin'?'smile':m;_dT(t,q,o);q.closed=m;FACE_ID=null;['TmFlat','TmSmile'].forEach(i=>$(i).removeAttribute('transform'));mouthLine($(m==='purse'?'TmFlat':'TmSmile'),m,400,540);
 /* tek göze sürekli kaş ifadesi (eskiden yalnız 3 konum vardı) */const e=emoAt('T',t);$('TbrowL').setAttribute('transform',`translate(0 ${e.brow}) rotate(${e.tilt} 353 290)`);$('TbrowR').setAttribute('transform',`translate(0 ${e.brow-e.asym}) rotate(${-e.tilt} 447 288)`)};
/* ---------- 7. BEDEN: eğilme (bend °, bakılan yöne) ve yürürken paytak salınım + ağırlık ---------- */
const _bc=bodyCommon;bodyCommon=function(id,t,o,d){const b=_bc(id,t,o,d);const k=tkv(id,'bend',t,0);const u=easeIO(clamp((t-k.t0)/.38));const v=lerp(k.pv,k.v,u);b.rot+=v*b.sgn;b.sy*=1-Math.abs(v)*.006;b.sx*=1+Math.abs(v)*.004;
 const m=track(id,t).mvx;if(m.u<1&&m.mv==='walk'&&m.dir){const n=Math.max(1,Math.round(Math.abs(m.v-CAST[id].x)/70));const ph=t*11;b.rot+=4.5*Math.sin(ph)*sn_(m.u*PI);b.sy*=1+.03*Math.sin(ph*2)*sn_(m.u*PI)}return b};
/* ---------- 8. DİKKAT: konuşan yoksa herkes o an hareket eden/tutulan nesneye bakar ---------- */
function eventAt(t){let best=null;for(const h of USTA.holds){const a=h.who?h.reach-.7:h.look??h.rel,b=(h.toss?h.rel+h.toss.T:h.rel)+(h.stay??1.2);if(t>=a&&t<b&&(!best||a>best.a))best={a,b,o:h.o}}return best}
const _al=autoLook;autoLook=function(id,t){if(!speakerAt(t)){const e=eventAt(t);if(e){const p=FZ.at(e.o,t);return [p[0],p[1]]}}return _al(id,t)};
const _as=autoSwitch;autoSwitch=function(t){let c=_as(t);const e=eventAt(t);if(e&&e.a>c)c=e.a;for(const h of USTA.holds){const b=(h.toss?h.rel+h.toss.T:h.rel)+(h.stay??1.2);if(b<=t&&b>c)c=b}return c};
