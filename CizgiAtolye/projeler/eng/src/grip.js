/* =====================================================================
   ÇİZGİ ATÖLYE — GE (Grip Engine) v1
   El–nesne etkileşimi, tutma kütüphanesi, deterministik fizik,
   bağlama duyarlı ortam tepkisi, aksiyona göre kadraj, otomatik QA.
   Tüm fonksiyonlar t'nin saf fonksiyonudur (kare atlamalı render uyumlu).
   ===================================================================== */
const GE={};
/* ---- 1. Tutma pozu kütüphanesi ---- */
GE.GRIPS={
 power :{hands:1,front:true ,squash:.82,arc:40},   /* şişe gövdesi, kupa */
 pinch :{hands:1,front:true ,squash:.9 ,arc:30},   /* küçük nesne, yiyecek, anahtar */
 side  :{hands:1,front:true ,squash:.84,arc:50},   /* kumanda, telefon */
 two   :{hands:2,front:true ,squash:.86,arc:40},   /* kutu, saat çerçevesi */
 bottom:{hands:2,front:false,squash:.9 ,arc:30},   /* alttan destek: tepsi, büyük kutu */
 handle:{hands:1,front:true ,squash:.82,arc:45}};  /* alet sapı, çanta */
/* ---- 2. Nesne tanımları: boyut, tutma noktaları, kütle, sekme, sürtünme ---- */
GE.PROPS={
 remote:{grip:'side',len:170,half:12,mass:.2,rest:.38,fric:.55,gp:{R:[42,0],L:[-42,0]},btn:[-46,0],
  draw:(st)=>`<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="-85" y="-24" width="170" height="48" rx="22" fill="#3A3F4A"/><rect x="-74" y="-14" width="40" height="28" rx="8" fill="#2A2E36" stroke-width="3"/><circle cx="-46" cy="0" r="${st.press?9:12}" fill="${st.press?'#B02E28':'#E8413C'}" stroke-width="4"/>${[0,22,44].map(x=>`<circle cx="${x}" cy="-8" r="6" fill="#C9CED8" stroke-width="3"/><circle cx="${x}" cy="9" r="6" fill="#C9CED8" stroke-width="3"/>`).join('')}<rect x="66" y="-6" width="10" height="12" rx="3" fill="#5BC0FF" stroke-width="2"/></g>`},
 box   :{grip:'two'   ,len:180,half:70,mass:1.2,rest:.15,fric:.7,gp:{L:[-95,0],R:[95,0]}},
 bottle:{grip:'power' ,len:150,half:20,mass:.5,rest:.3,fric:.5,gp:{R:[-20,0]},neck:{R:[55,0]}},
 clock :{grip:'two'   ,len:160,half:60,mass:.6,rest:.25,fric:.6,gp:{L:[-80,0],R:[80,0]}},
 tool  :{grip:'handle',len:200,half:14,mass:.7,rest:.2,fric:.6,gp:{R:[-60,0]}},
 food  :{grip:'pinch' ,len:60 ,half:20,mass:.1,rest:.2,fric:.8,gp:{R:[0,-10]}}};
/* ---- 3. Etkileşim örnekleri ----
   GE.add({id,type,owner,at:[X,Y,Z],ang,ev:[[t,'REACH',{hand,dur}],[t,'GRASP'],[t,'MOVE',{keys:[[t,X,Y,Z,ang],...]}],
            [t,'PRESS',{hand,dur}],[t,'RELEASE',{imp:[vx,vy,vz],av}]]}) */
GE.items={};GE.surfaces=[];GE.walls={x0:-1290,x1:1290,z1:2190};GE.impacts=[];
GE.add=o=>{o.def=GE.PROPS[o.type];o.g=GE.GRIPS[o.def.grip];GE.items[o.id]=o;o.ev.sort((a,b)=>a[0]-b[0]);
 const E=n=>o.ev.find(e=>e[1]===n);o.E=E;o.tGrasp=(E('GRASP')||[1e9])[0];o.tRel=(E('RELEASE')||[1e9])[0];
 const mv=E('MOVE');o.keys=mv?mv[2].keys:[];if(o.tRel<1e9)GE.simulate(o);return o};
/* ---- 4. Taşıma yolu (MOVE anahtarları; easeIO + yay) ---- */
GE.pathAt=(o,t)=>{const K=[[o.tGrasp,...o.at,o.ang]].concat(o.keys);if(t<=K[0][0])return K[0].slice(1);
 for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<b[0]){const k=easeIO((t-a[0])/(b[0]-a[0]));const r=[1,2,3,4].map(j=>lerp(a[j],b[j],k));r[1]+=Math.sin(k*Math.PI)*30;return r}}
 return K[K.length-1].slice(1)};
/* ---- 5. Deterministik fizik: yerçekimi, çarpışma, sekme, sürtünme, dönme, oturma ---- */
GE.G=2400;
GE.support=(X,Z)=>{let top=0,sid='floor';for(const s of GE.surfaces)if(X>s.x0&&X<s.x1&&Z>s.z0&&Z<s.z1&&s.top>top){top=s.top;sid=s.id}return [top,sid]};
GE.simulate=o=>{const d=o.def,dt=1/240,tr=o.tRel;const p0=GE.pathAt(o,tr),p1=GE.pathAt(o,tr-1/60);const rel=o.E('RELEASE')[2]||{};const imp=rel.imp||[0,0,0];
 let [X,Y,Z,A]=p0;let vx=(p0[0]-p1[0])*60+imp[0],vy=(p0[1]-p1[1])*60+imp[1],vz=(p0[2]-p1[2])*60+imp[2],av=rel.av||((p0[3]-p1[3])*60*Math.PI/180);A=A*Math.PI/180;
 const tr_=[];let t=tr,rest=0,settled=false,ground=false;
 for(let n=0;n<240*8&&!settled;n++){
  if(!ground){vy-=GE.G*dt}
  const [top,sid]=GE.support(X,Z);
  X+=vx*dt;Y+=vy*dt;Z+=vz*dt;A+=av*dt;
  /* duvarlar */
  if(X<GE.walls.x0){X=GE.walls.x0;vx=-vx*.4;GE.impacts.push({t,X,Y,Z,e:Math.abs(vx)*d.mass,id:o.id,on:'wall'})}
  if(X>GE.walls.x1){X=GE.walls.x1;vx=-vx*.4;GE.impacts.push({t,X,Y,Z,e:Math.abs(vx)*d.mass,id:o.id,on:'wall'})}
  if(Z>GE.walls.z1){Z=GE.walls.z1;vz=-vz*.4}
  /* yüzey (masa üstü / zemin) */
  const [top2,sid2]=GE.support(X,Z);
  if(Y-d.half<top2){
   if(vy<-60){const e=Math.abs(vy)*d.mass;GE.impacts.push({t,X,Y:top2,Z,e,id:o.id,on:sid2});vy=-vy*d.rest;vx*=d.fric;vz*=d.fric;av=av*.45-vx*.006}
   else{vy=0;ground=true}
   Y=top2+d.half}
  if(ground){/* sürtünme + düz yatma (açı en yakın 0/π'ye yaylanır) */const f=Math.pow(.02,dt);vx*=f;vz*=f;const tgt=Math.round(A/Math.PI)*Math.PI;av+=(tgt-A)*220*dt-av*26*dt;
   if(X<GE.support(X,Z)[0]&&0){}const [tp]=GE.support(X,Z);if(Y-d.half>tp+1)ground=false;/* kenardan düşme */
   if(Math.hypot(vx,vz)<8&&Math.abs(tgt-A)<.01){rest+=dt;if(rest>.25)settled=true}}
  tr_.push([t,X,Y,Z,A,ground?1:0]);t+=dt}
 o.sim=tr_;o.tSettle=t;o.final=tr_[tr_.length-1]};
GE.simAt=(o,t)=>{const s=o.sim;const i=Math.min(s.length-1,Math.max(0,Math.floor((t-o.tRel)*240)));return s[i]};
/* ---- 6. Durum makinesi: IDLE, REACHING, CONTACT, GRASPING, HOLDING, MOVING_OBJECT, RELEASING, DROPPING, RECOVERING ---- */
GE.state=(o,t)=>{const R=o.E('REACH');if(R&&inR(t,R[0],R[0]+R[2].dur))return 'REACHING';
 if(inR(t,o.tGrasp,o.tGrasp+.1))return 'CONTACT';if(inR(t,o.tGrasp+.1,o.tGrasp+.25))return 'GRASPING';
 if(inR(t,o.tGrasp+.25,o.tRel)){const k=o.keys;return k.length&&inR(t,k[0][0]-.5,k[k.length-1][0])?'MOVING_OBJECT':'HOLDING'}
 if(inR(t,o.tRel,o.tRel+.08))return 'RELEASING';if(t>=o.tRel)return t<o.tSettle?'DROPPING':'IDLE';return 'IDLE'};
/* nesnenin dünya pozu: {X,Y,Z,ang(rad),held,flat} */
GE.pose=(o,t)=>{if(t<o.tGrasp){const [X,Y,Z,a]=[...o.at,o.ang];return {X,Y,Z,ang:a*Math.PI/180,held:false,flat:1}}
 if(t<o.tRel){const p=GE.pathAt(o,t);const lift=ramp(t,o.tGrasp+.25,o.tGrasp+.7);return {X:p[0],Y:p[1],Z:p[2],ang:p[3]*Math.PI/180,held:true,flat:1-lift}}
 const s=GE.simAt(o,t);const land=s[5]?1:0;return {X:s[1],Y:s[2],Z:s[3],ang:s[4],held:false,flat:land?ramp(t,o.tSettle-.5,o.tSettle):.15}};
/* tutma noktasının dünya-ekran konumu */
GE.gripW=(o,t,hand,pt)=>{const q=GE.pose(o,t);const l=pt||o.def.gp[hand]||[0,0];const c=Math.cos(q.ang),s=Math.sin(q.ang);const p=P3(q.X,q.Y,q.Z);const sy=lerp(1,.5,q.flat);
 return [p[0]+(l[0]*c-l[1]*sy*s)*p[2],p[1]+(l[0]*s+l[1]*sy*c)*p[2]]};
/* ---- 7. El hedefleri (IK'ya verilir) ---- */
GE.hands=(owner,t)=>{const r={};for(const id in GE.items){const o=GE.items[id];if(o.owner!==owner)continue;
 const R=o.E('REACH');const gh=R?R[2].hand:'R';
 if(R&&t>=R[0]&&t<o.tRel+.02){const k=t<o.tGrasp?easeIO(ramp(t,R[0],R[0]+R[2].dur)):1;r[gh]={w:GE.gripW(o,t,gh),k,arc:o.g.arc}}
 if(o.g.hands===2&&R&&t>=R[0]&&t<o.tRel+.02){const oh=gh==='R'?'L':'R';const k=t<o.tGrasp?easeIO(ramp(t,R[0],R[0]+R[2].dur)):1;r[oh]={w:GE.gripW(o,t,oh),k,arc:o.g.arc}}
 const Pp=o.E('PRESS');if(Pp&&t>=Pp[0]&&t<Pp[0]+Pp[2].dur&&t<o.tRel){const u=(t-Pp[0])/Pp[2].dur;const k=u<.45?easeIO(u/.45):(u<.6?1:1-easeIO((u-.6)/.4));r[Pp[2].hand]={w:GE.gripW(o,t,Pp[2].hand,o.def.btn),k,arc:20}}}
 return r};
GE.pressed=(o,t)=>{const P=o.E('PRESS');if(!P)return false;const u=(t-P[0])/P[2].dur;return u>.45&&u<.62};
GE.pressT=o=>{const P=o.E('PRESS');return P?P[0]+P[2].dur*.45:1e9};
/* kavrama anında el sıkışması */
GE.handSquash=(owner,t,hand)=>{for(const id in GE.items){const o=GE.items[id];if(o.owner!==owner)continue;const R=o.E('REACH');if(!R)continue;const gh=R[2].hand;
 if((hand===gh||o.g.hands===2)&&inR(t,o.tGrasp,o.tGrasp+.25)){const u=(t-o.tGrasp)/.25;return 1-(1-o.g.squash)*Math.sin(u*Math.PI)}
 const P=o.E('PRESS');if(P&&hand===P[2].hand&&GE.pressed(o,t))return .88}return 1};
/* ---- 8. Çizim: elde iken eller ön katmanda (doğru örtüşme) ---- */
GE.svg=(o,t,front)=>{const q=GE.pose(o,t);const p=P3(q.X,q.Y,q.Z);const sy=lerp(1,.5,q.flat);
 return `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(q.ang*180/Math.PI).toFixed(2)}) scale(${p[2]} ${p[2]*sy})">${o.def.draw({press:GE.pressed(o,t)})}</g>`};
/* ---- 9. Bağlama duyarlı ortam tepkisi: çarpma enerjisi × mesafe ---- */
GE.shake=(t,X,Z,{rad=500,k=1,f=22,damp=5}={})=>{let a=0;for(const m of GE.impacts){if(t<m.t)continue;const dd=Math.hypot(m.X-X,m.Z-Z);if(dd>rad)continue;const w=(1-dd/rad)*m.e/400*k;a+=w*Math.exp(-(t-m.t)*damp)*Math.sin((t-m.t)*f)}return clamp(a,-1,1)};
GE.heard=(t,X,Z,thr=150,rad=1600)=>GE.impacts.some(m=>m.t<=t&&m.e*(1-Math.min(1,Math.hypot(m.X-X,m.Z-Z)/rad))>thr);
GE.firstHeard=(X,Z,thr=150,rad=1600)=>{const m=GE.impacts.find(m=>m.e*(1-Math.min(1,Math.hypot(m.X-X,m.Z-Z)/rad))>thr);return m?m.t:1e9};
/* ---- 10. Aksiyona göre kadraj: verilen dünya noktalarını kapsayan çekim ---- */
GE.frame=(pts,minW=760,pad=1.35)=>{let x0=1e9,x1=-1e9,z=0;for(const p of pts){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z+=p[2]}z/=pts.length;return fr((x0+x1)/2,z,Math.max(minW,(x1-x0)*pad+300))};
/* ---- 11. Otomatik QA (her karede çağrılabilir) ---- */
GE.qa=(t)=>{const out=[];for(const id in GE.items){const o=GE.items[id];const q=GE.pose(o,t);const st=GE.state(o,t);
 /* tutma kayması: el merkezi ↔ tutma noktası */
 if(['HOLDING','MOVING_OBJECT','GRASPING'].includes(st)){const R=o.E('REACH');const h=R[2].hand;const el=$((o.owner==='P'?'Phand':'Thand')+h);const hc=[+el.getAttribute('cx'),+el.getAttribute('cy')];const g=GE.gripW(o,t,h);const d=Math.hypot(hc[0]-g[0],hc[1]-g[1]);if(d>6)out.push(`${id}:grip-drift ${d.toFixed(1)}px`)}
 {const P=o.E('PRESS');if(P&&GE.pressed(o,t)){const el=$((o.owner==='P'?'Phand':'Thand')+P[2].hand);const d=Math.hypot(+el.getAttribute('cx')-GE.gripW(o,t,P[2].hand,o.def.btn)[0],+el.getAttribute('cy')-GE.gripW(o,t,P[2].hand,o.def.btn)[1]);if(d>8)out.push(`${id}:press-miss ${d.toFixed(1)}px`)}}
 /* havada durma / içine girme */
 if(!q.held&&(st==='IDLE')){const [top]=GE.support(q.X,q.Z);if(q.Y-o.def.half>top+2)out.push(`${id}:floating`);if(q.Y-o.def.half<top-2)out.push(`${id}:clip`)}
 /* ışınlanma */
 const q2=GE.pose(o,t-1/60);const jump=Math.hypot(q.X-q2.X,q.Y-q2.Y,q.Z-q2.Z);if(jump>60)out.push(`${id}:teleport ${jump.toFixed(0)}`)}
 return out};
