/* ===== helpers ===== */
const NS='http://www.w3.org/2000/svg',$=id=>document.getElementById(id);
const el=(tag,a,p)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,easeIO=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,easeOut=k=>1-(1-k)*(1-k),easeIn=k=>k*k;
const back=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
const show=(id,v)=>{$(id).style.display=v?'':'none'};const show2=(o,v)=>{o.style.display=v?'':'none'};const inR=(t,a,b)=>t>=a&&t<b;
const ramp=(t,a,b)=>clamp((t-a)/(b-a));
const B=(t,t0,amp,f=16,d=5)=>t>=t0?amp*Math.exp(-(t-t0)*d)*Math.sin((t-t0)*f):0;
const L=DATA.L,AMP=DATA.AMP,D=DATA.D;const LB={};L.forEach(l=>LB[l.lbl]=l);
const S=k=>LB[k].s,E=k=>LB[k].e;
const W=(k,w)=>{const x=LB[k].w.find(q=>q[2].toLowerCase().replace(/[^a-zçğıöşüi̇]/g,'').startsWith(w));return x?x[0]:LB[k].s};
let amp=(w,t)=>AMP[w][Math.round(t*30)]||0;
const INK='#1B1B1F';
function toW(c,l){const r=c.rot*Math.PI/180,co=Math.cos(r),n=Math.sin(r),dx=(l[0]-400)*c.S*c.sx,dy=(l[1]-668)*c.S*c.sy;return [c.px+dx*co-dy*n,c.py+dx*n+dy*co]}
function toL(c,w){const r=c.rot*Math.PI/180,co=Math.cos(r),n=Math.sin(r),dx=w[0]-c.px,dy=w[1]-c.py;return [400+(dx*co+dy*n)/(c.S*c.sx),668+(-dx*n+dy*co)/(c.S*c.sy)]}
const arm=(sx,sy,h,bx,by)=>`M${sx} ${sy} Q${(sx+h[0])/2+bx} ${(sy+h[1])/2+by} ${h[0]} ${h[1]}`;
const wrapA=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI};
function kp(K,t){if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<b[0]){const k=easeIO((t-a[0])/(b[0]-a[0]));return lerp(a[1],b[1],k)}}return K[K.length-1][1]}
const kv=(K,t)=>(kp(K,t+.03)-kp(K,t-.03))/.06;
const arc=(a,b,k,h)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)-Math.sin(k*Math.PI)*h];
function pupil(eye,tgt,mx){if(!tgt)return [0,2];const dx=tgt[0]-eye[0],dy=tgt[1]-eye[1];const d=Math.hypot(dx,dy)||1;const f=Math.min(1,d/160);return [dx/d*mx*f,dy/d*mx*.8*f]}
/* ===== hand poses ===== */
function handsLocal(c,kind,t,o){const P=kind==='P';const sh=P?[[232,450],[572,450]]:[[212,470],[588,470]];
 const rest=P?[[180,545],[620,545]]:[[195,580],[605,580]];const H=c.H;
 const toTg=(i,tg,len)=>{const w=faceOf(o,tg)||tg;const l=toL(c,w);const s=sh[i];const dx=l[0]-s[0],dy=l[1]-s[1];const d=Math.hypot(dx,dy)||1;const L_=Math.max(40,Math.min(len,d-170));return [s[0]+dx/d*L_,s[1]+dy/d*L_]};
 const toR=(i,tg,len)=>{const w=faceOf(o,tg);const l=toL(c,w);const s0=sh[i];const dx=l[0]-s0[0],dy=l[1]-s0[1];const d=Math.hypot(dx,dy)||1;const L_=Math.max(40,Math.min(len,d-20));return [s0[0]+dx/d*L_,s0[1]+dy/d*L_]};
 switch(H.m){
  case 'reach':return [rest[0],toR(1,H.tg,H.len||340)];
  case 'reachL':return [toR(0,H.tg,H.len||340),rest[1]];
  case 'both':return [toR(0,H.tg,H.len||340),toR(1,H.tg,H.len||340)];
  case 'point':return [rest[0],toTg(1,H.tg,H.len||(P?270:250))];
  case 'pointL':return [toTg(0,H.tg,H.len||(P?270:250)),rest[1]];
  case 'pointDown':return [rest[0],[P?660:640,P?690:690]];
  case 'up':return [[150,290+Math.sin(t*14)*40],[650,290-Math.sin(t*14)*40]];
  case 'head':return P?[[210,300],[590,300]]:[[230,330],[570,330]];
  case 'hips':return P?[[175,610],[625,610]]:[[185,620],[615,620]];
  case 'shrug':return [[120,430],[680,430]];
  case 'wave':return [rest[0],[P?690:670,(P?330:340)+Math.sin(t*14)*45]];
  case 'salute':return [rest[0],[530,300]];
  case 'grip':return [[175,640],[625,640]];
  case 'run':return [[200+Math.sin(t*11)*40,520],[600-Math.sin(t*11)*40,520]];
  case 'dismiss':return [rest[0],[640+Math.sin(t*12)*45,400]];
  case 'catch':{const w=ramp(t,H.w0||99,(H.w0||99)+.45);return [[332-40*w,108-40*w],[468-40*w,108-40*w]]}
  case 'fling':return [[540,190],[700,250]];
  case 'cup':return P?[[140,390],[660,390]]:[[160,400],[640,400]];
  case 'relax':return [[150,250],[650,250]];
  case 'wave2':return [[110,330-Math.sin(t*14)*45],[690,330+Math.sin(t*14)*45]];
  case 'throw':{const k=clamp((t-H.t0)/.35);return [rest[0],[lerp(560,700,k),lerp(250,380,k)]]}
  case 'hide':return [[230,620],[570,620]];
  case 'count':return [rest[0],[640,330+Math.abs(Math.sin(t*8))*30]];
 }return rest}
const HB={P:{prev:null,cur:null,t0:0,key:''},T:{prev:null,cur:null,t0:0,key:''}};
function handsHL(c,kind,t,o,dp=0){/* 60 kare ızgarasında kesin poz değişim anı; önceki geçiş yarımsa o anki yarım yerden devam eder */
 const now=handsLocal(c,kind,t,o),tr=.22,F=1/60,id=kind==='P'?(typeof CUR!=='undefined'?CUR:'P'):(typeof CURT!=='undefined'?CURT:'T');
 const st=u=>kind==='P'?PS(u,POS(u)):TS(u,POS(u)),HS=u=>JSON.stringify(typeof handOf==='function'?handOf(id,u):st(u).H),key=HS(t);
 let j=1;while(j<14&&HS(t-j*F+1e-4)===key)j++;if(j>13)return {l:now,k:1};
 const t0=t-(j-1)*F;if(typeof BLKT==='function'&&t0<=BLKT(t)+F)return {l:now,k:1};/* sahne kesmesinden önceki poz yeni sahneye sarkmaz */const k=easeIO(clamp((t-t0+F)/tr));if(k>=1)return {l:now,k:1};
 const tp=t0-F+1e-4,c2=st(tp);let prev=null;if(dp<4){const q=handsHL(c2,kind,tp,POS(tp),dp+1);if(q.k<1)prev=q.l}
 if(!prev){c2.px=c.px;c2.py=c.py;c2.rot=c.rot;c2.sx=c.sx;c2.sy=c.sy;prev=handsLocal(c2,kind,t,o)}
 return {l:[0,1].map(q=>[lerp(prev[q][0],now[q][0],k),lerp(prev[q][1],now[q][1],k)]),k}}
function handsW(c,kind,t,o){return handsHL(c,kind,t,o).l.map(l=>toW(c,l))}
/* ===== draw characters ===== */
function tf(c){return `translate(${c.px} ${c.py}) rotate(${c.rot}) scale(${c.S*c.sx} ${c.S*c.sy}) translate(-400 -668)`}
function drawPofi(t,p,o){$('Ppofi').setAttribute('transform',tf(p));
 show('PeyesOpen',p.eyes==='open');show('PeyesClosed',p.eyes==='blink'||p.eyes==='closed');show('PeyesHappy',p.eyes==='happy');
 const wn=+p.wide||0,es=1+.12*wn,ps=1-.4*wn;
 $('PeyeL').setAttribute('transform',`translate(340 360) scale(${es}) translate(-340 -360)`);$('PeyeR').setAttribute('transform',`translate(460 352) scale(${es}) translate(-460 -352)`);
 $('PpupL').setAttribute('transform',`translate(${p.look[0]} ${p.look[1]}) translate(340 362) scale(${ps}) translate(-340 -362)`);$('PpupR').setAttribute('transform',`translate(${p.look[0]} ${p.look[1]}) translate(460 354) scale(${ps}) translate(-460 -354)`);
 const lh=(id,v,top,full)=>{const h=v*full;$(id).setAttribute('height',h);$(id+'l').setAttribute('y1',top+h);$(id+'l').setAttribute('y2',top+h);$(id+'l').style.display=v>.02?'':'none'};
 lh('PlidL',p.lid,294,130);lh('PlidR',p.lid,280,144);
 $('PbrowL').setAttribute('transform',`translate(0 ${p.brow}) rotate(${p.tilt} 332 268)`);$('PbrowR').setAttribute('transform',`translate(0 ${p.brow}) rotate(${-p.tilt} 466 246)`);
 const ap=amp('P',t),po=ap>.1;show('PmOpen',po);show('PmSmile',!po&&p.closed!=='flat');show('PmFlat',!po&&p.closed==='flat');$('PmSmile').setAttribute('transform',p.closed==='sad'?'translate(405 508) scale(.8 -.8) translate(-405 -500)':'');
 if(po){const ry=8+44*ap,rx=34+12*ap;$('PmoE').setAttribute('rx',rx);$('PmoE').setAttribute('ry',ry);$('PmoE').setAttribute('cy',500+ry*.25);$('PmoT').setAttribute('rx',rx*.55);$('PmoT').setAttribute('ry',Math.max(3,ry*.35));$('PmoT').setAttribute('cy',500+ry*.8)}
 if(po&&typeof applyVisPofi==='function')applyVisPofi(t);
 show('Psweat',!!p.sweat);show('Pdrool',false);
 let [PL,PR]=handsW(p,'P',t,o);if(typeof HG!=='undefined')[PL,PR]=HG.guard(p,'P',[PL,PR],typeof OBST==='function'?OBST(t,'P'):[]);const pl=toL(p,PL),pr=toL(p,PR);
 ['ParmLo','ParmLi'].forEach(i=>$(i).setAttribute('d',arm(232,450,pl,-30,30)));['ParmRo','ParmRi'].forEach(i=>$(i).setAttribute('d',arm(572,450,pr,30,30)));
 $('PhandL').setAttribute('cx',PL[0]);$('PhandL').setAttribute('cy',PL[1]);$('PhandR').setAttribute('cx',PR[0]);$('PhandR').setAttribute('cy',PR[1]);
 ['PhandL','PhandR'].forEach(i=>$(i).setAttribute('r',26*PS_/.9));
 applyPofiYaw(p,p.yaw,PL,PR);
 $('shP').setAttribute('cx',p.px);$('shP').setAttribute('cy',o.P.b[1]+4)}
function drawPitir(t,q,o){const th=wrapA(q.yaw);const front=Math.cos(th)>=0;
 $('slotT').style.display=q.alpha>0?'':'none';
 $('pitir').setAttribute('transform',tf(q));
 show('Tfront',front);show('Tback',!front);
 const thF=front?th:(th>0?th-Math.PI:th+Math.PI);
 show('TeyeO',q.eyes==='open');show('TeyeC',q.eyes==='blink'||q.eyes==='closed');show('TeyeH',q.eyes==='happy');
 const wq=+q.wide||0;$('TeyeS').setAttribute('transform',wq?`translate(400 395) scale(${1+.1*wq}) translate(-400 -395)`:'');
 $('Tpup').setAttribute('transform',`translate(${q.look[0]} ${q.look[1]}) translate(400 400) scale(${1-.38*wq}) translate(-400 -400)`);show('Tglint',true);
 {const h=q.lid*176;$('Tlid').setAttribute('height',h);$('Tlidl').setAttribute('y1',306+h);$('Tlidl').setAttribute('y2',306+h);$('Tlidl').style.display=q.lid>.02?'':'none'}
 $('TbrowL').setAttribute('transform',`translate(0 ${q.brow*.6}) rotate(${q.brow<0?12:(q.brow>0?-10:0)} 353 290)`);$('TbrowR').setAttribute('transform',`translate(0 ${q.brow*.6}) rotate(${q.brow<0?-12:(q.brow>0?10:0)} 447 288)`);
 const ao=amp('T',t),to=ao>.12;show('TmOpen',to);show('TmSmile',!to&&q.closed==='smile');show('TmFlat',!to&&q.closed==='flat');show('TmSad',!to&&q.closed==='sad');
 if(to){const ry=8+38*ao,rx=30+10*ao,cy=540+ry*.2;$('TmE').setAttribute('rx',rx);$('TmE').setAttribute('ry',ry);$('TmE').setAttribute('cy',cy);$('TmClipE').setAttribute('rx',rx-4);$('TmClipE').setAttribute('ry',ry-4);$('TmClipE').setAttribute('cy',cy);$('TmT').setAttribute('cy',cy+ry*.7);$('TmT').setAttribute('rx',rx*.55);$('TmT').setAttribute('ry',Math.max(3,ry*.35));$('Tteeth').setAttribute('y',cy-ry)}
 if(to&&typeof applyVisPitir==='function')applyVisPitir(t);
 show('Ttear',false);show('Tcrumb',false);
 q.sx=Math.max(q.sx,.02);q.sy=Math.max(q.sy,.02);let [TL,TR]=handsW(q,'T',t,o);if(typeof HG!=='undefined')[TL,TR]=HG.guard(q,'T',[TL,TR],typeof OBST==='function'?OBST(t,'T'):[]);const tl=toL(q,TL),tr=toL(q,TR);
 ['TarmLo','TarmLi'].forEach(i=>$(i).setAttribute('d',arm(212,470,tl,-25,30)));['TarmRo','TarmRi'].forEach(i=>$(i).setAttribute('d',arm(588,470,tr,25,30)));
 $('ThandL').setAttribute('cx',TL[0]);$('ThandL').setAttribute('cy',TL[1]);$('ThandR').setAttribute('cx',TR[0]);$('ThandR').setAttribute('cy',TR[1]);
 const hsc=Math.min(q.sx,q.sy);['ThandL','ThandR'].forEach(i=>{$(i).setAttribute('r',21*hsc);$(i).style.display=q.alpha>0&&hsc>.15?'':'none'});
 const aw=Math.sin(t*3)*6;$('TantL').setAttribute('transform',`rotate(${aw-4} 345 268)`);$('TantR').setAttribute('transform',`rotate(${-aw+4} 455 268)`);
 if(front)applyPitirYaw(q,thF,TL,TR,t);
 else{['TarmLo','TarmLi','TarmRo','TarmRi'].forEach(i=>$(i).setAttribute('d',''));['ThandL','ThandR'].forEach(i=>$(i).style.display='none')}
 $('shT').setAttribute('cx',q.px);$('shT').setAttribute('cy',(o[typeof CURT!=='undefined'?CURT:'T']||o.T).b[1]+4)}
const DSc=.56;let DF=null;
function setupDog(){const Rf=sph(200,255,122,127);DF=[['Dew0',160,232],['Deh0',160,232],['Dec0',160,236],['Dew1',240,232],['Deh1',240,232],['Dec1',240,236],['Dnose',200,276],['Dmouth',200,300],['Dmuz',200,288],['DchkL',126,280],['DchkR',274,280],['Dtag',200,360]].map(([id,bx,by])=>mkFeat(wrapEl($(id)),bx,by,Rf,200))}
function drawDog(d){const g=$('dog');
 g.setAttribute('transform',`translate(${d.px} ${d.py}) rotate(${d.rot}) scale(${d.S} ${d.S*d.sy}) translate(-200 -255)`);
 [0,1].forEach(i=>{const cx=i?240:160;
  show('Dew'+i,d.eyes==='open');show('Deh'+i,d.eyes==='happy');show('Dec'+i,d.eyes==='closed');show('Dheart'+i,false);
  $('Dpup'+i).setAttribute('transform',`translate(${d.pup[0]} ${d.pup[1]}) translate(${cx} 236) scale(${d.ps}) translate(${-cx} -236)`);
  show('Dgl'+i,false);show('Dwet'+i,false);$('Dlid'+i).setAttribute('d','');show('Dbrow'+i,false)});
 ['w','open','pant','O','sad','wavy','growl','sleep'].forEach(m=>show('Dm_'+m,d.mouth===m));
 $('Dtint').setAttribute('opacity',0);$('Dtag').setAttribute('transform',`rotate(${Math.sin(TNOW*3)*6} 200 343)`);
 const th=wrapA(d.yaw);DF.forEach(f=>applyFeat(f,th));const cs=Math.cos(th),sn=Math.sin(th);
 $('Dcurl').setAttribute('transform',th?`translate(202 0) scale(${(Math.sign(cs)||1)*Math.max(.45,Math.abs(cs))} 1) translate(-202 0)`:'');
 [['DearL',-1.04,d.earL,125],['DearR',1.04,d.earR,275]].forEach(([id,ph,ang,base])=>{const x=200+122*Math.sin(ph+th);$(id).setAttribute('transform',`translate(${x-base} 0) rotate(${ang} ${base} 168)`)});
 const tx=200+122*Math.sin(1.9+th);$('Dtail').setAttribute('transform',`translate(${tx-305} 0) rotate(${d.tail} 300 320)`);
 const tailFront=Math.cos(1.9+th)>.2;const tl=$('Dtail');if(tailFront&&tl.nextSibling)g.appendChild(tl);else if(!tailFront&&g.firstChild!==tl)g.insertBefore(tl,g.firstChild);
 $('shD').setAttribute('cx',d.px);$('shD').setAttribute('cy',POSC.D.b[1]+6);$('shD').style.display=POSC.D.air?'none':''}
const CR=80;let CF=null;const ZZ=[];
function setupCat(){CF=[['cEyeL',-32,-12],['cEyeR',32,-12],['cMuz',0,26],['cNose',0,16],['cMouth',0,32],['cCheekL',-50,18],['cCheekR',50,18],['cStripes',0,-66]].map(([id,bx,by])=>{const R=Math.max(10,Math.sqrt(Math.max(0,CR*CR-by*by))*.96);return {g:$(id),bx,R,phi:Math.asin(clamp(bx/R,-1,1))}});
 for(let i=0;i<3;i++){const z=el('text',{'font-size':40,'text-anchor':'middle'},$('zzz'));z.textContent='z';ZZ.push(z)}}
function drawCat(t,c){const g=$('cat');
 g.setAttribute('transform',`translate(${c.x} ${c.y}) scale(${c.sc})`);
 const th=wrapA(c.yaw),cs=Math.cos(th),sn=Math.sin(th);
 $('catBody').setAttribute('transform',`scale(1 ${c.sy})`);
 const headY=c.pose==='loaf'?-118:-170;const hx=sn*20;
 $('catHead').setAttribute('transform',`translate(${hx} ${headY}) rotate(${c.tilt})`);
 CF.forEach(f=>{const p=f.phi+th,x=f.R*Math.sin(p),d=Math.cos(p);f.g.setAttribute('transform',`translate(${x.toFixed(1)} 0) scale(${Math.max(.3,d).toFixed(3)} 1) translate(${-f.bx} 0)`);f.g.style.display=d<.05?'none':''});
 $('cWhisk').style.display=cs>.15?'':'none';$('cWhisk').setAttribute('transform',`translate(${sn*40} 0) scale(${Math.max(.3,cs)} 1)`);
 $('cEarL').setAttribute('transform',`translate(${80*Math.sin(-.62+th)} -54) rotate(${-14+Math.sin(t*1.7)*3})`);$('cEarR').setAttribute('transform',`translate(${80*Math.sin(.62+th)} -54) rotate(${14-Math.sin(t*1.7+1)*3})`);
 $('cBelly').setAttribute('transform',`translate(${sn*18} 0) scale(${Math.max(.2,cs)} 1)`);$('cBelly').style.display=cs>.1?'':'none';
 ['cEyeL','cEyeR'].forEach(id=>{const e0=$(id);e0.querySelector('.eo').style.display=c.eyes==='open'?'':'none';e0.querySelector('.ec').style.display=c.eyes==='closed'?'':'none';e0.querySelector('.eh').style.display=c.eyes==='happy'?'':'none';e0.querySelector('.pp').setAttribute('transform',`translate(${c.look[0]*.5} ${c.look[1]*.5})`);
  const cx=id==='cEyeL'?-32:32;const ly=-35+c.lid*46;e0.querySelector('.lid').setAttribute('d',c.lid>0&&c.eyes==='open'?`M${cx-21} -38 L${cx+21} -38 L${cx+21} ${ly} L${cx-21} ${ly} Z`:'')});
 const m=$('cMouth');m.querySelector('.mw').style.display=c.mouth==='w'?'':'none';m.querySelector('.mo').style.display=c.mouth==='open'?'':'none';m.querySelector('.my').style.display=(c.mouth==='yawn'||c.mouth==='meow')?'':'none';m.querySelector('.mt').style.display='none';
 m.querySelector('.my').setAttribute('transform',c.mouth==='meow'?'translate(0 26) scale(.6) translate(0 -26)':'');
 show('crown',c.crown);if(c.crown){const k=clamp((t-(c.crownT||0))/.35);$('crown').setAttribute('transform',`translate(${sn*20} ${(1-back(k))*-90})`)}
 const ta=c.tail*Math.PI/180;const tx0=50,ty0=-30;const tx1=tx0+70*Math.cos(-.4+ta),ty1=ty0-60*Math.sin(.9+ta);const tx2=tx1+20*Math.cos(1.8+ta*1.4),ty2=ty1-60;
 const tp=c.pose==='loaf'?`M40 -20 Q120 -10 110 -50 Q100 -70 80 -60`:`M${tx0} ${ty0} Q${tx0+90} ${ty0+10} ${tx1} ${ty1} Q${tx1+10} ${ty1-40} ${tx2} ${ty2}`;
 ['cTail','cTail2'].forEach(i=>$(i).setAttribute('d',tp));$('cTailTip').setAttribute('d',c.pose==='loaf'?'M90 -62 L80 -60':`M${tx2+2} ${ty2+14} L${tx2} ${ty2}`);
 ['cTail','cTail2','cTailTip'].forEach(i=>$(i).setAttribute('transform',`translate(${sn*-30} 0) scale(${cs>=0?1:-1} 1)`));
 $('cPawL').setAttribute('transform',`translate(${sn*10} 0)`);$('cPawR').setAttribute('transform',c.paw?`translate(${sn*10+14} -40) rotate(-40 30 -60)`:`translate(${sn*10} 0)`);
 
 ZZ.forEach((z,i)=>{const on=c.pose==='loaf'&&c.eyes==='closed';z.style.display=on?'':'none';if(on){const ph=((t*.6+i/3)%1);z.setAttribute('x',70+ph*60);z.setAttribute('y',-160-ph*120);z.setAttribute('font-size',36+ph*30);z.setAttribute('opacity',Math.sin(ph*Math.PI))}})}
function mkTxt(txt,col,fs){const g=el('g',{},$('fx'));const tt=el('text',{'font-size':fs,fill:col,stroke:INK,'stroke-width':fs*.18,'paint-order':'stroke','stroke-linejoin':'round','text-anchor':'middle'},g);tt.textContent=txt;g.dataset.qaok='1';return g}
function popT(g,on,x,y,t0,sc=1,rot=-8){g.style.display=on?'':'none';if(on){const k=TNOW-t0;g.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${(k<.15?back(clamp(k/.15)):1)*sc})`)}}
function frame0(o,ks,zmax,ty){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ks.forEach(k=>{const b=boxOf(o,k);x0=Math.min(x0,b[0]);y0=Math.min(y0,b[1]);x1=Math.max(x1,b[2]);y1=Math.max(y1,b[3])});
 let z=Math.min(zmax,1000/(x1-x0+90),1300/(y1-y0+120));const cx=(x0+x1)/2;let cy=(y0+y1)/2-(ty-960)/z;
 const topS=960+(y0-cy)*z;if(topS<430)cy-=(430-topS)/z;return [cx,cy,z]}
function frameOf(o,ks,zmax=1.5,ty=1330){ks=ks.slice();let v;
 for(let it=0;it<4;it++){v=frame0(o,ks,zmax,ty);let add=null;
  for(const k of ['P','T','D','C']){if(ks.includes(k))continue;const f=faceOf(o,k);const b=boxOf(o,k);const sx0=540+(b[0]-v[0])*v[2],sx1=540+(b[2]-v[0])*v[2];const sy=960+(f[1]-v[1])*v[2];
   const fx=540+(f[0]-v[0])*v[2],fr=(k==='P'?150:(k==='T'?110:70))*v[2];if(sy>350&&sy<1900&&fx+fr>0&&fx-fr<1080&&!(fx-fr>=8&&fx+fr<=1072)){add=k;break}}
  if(!add)break;ks.push(add)}
 return v}
let TNOW_C=0;let CAMA=null;
function shotIdx(t){let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k][0])i=k;return i}
function buildCam(){const N=Math.ceil(D*30)+2;const raw=[],cut=[];let prev=-1;
 for(let f=0;f<N;f++){const t=f/30;TNOW_C=t;const o=POS(t);const i=shotIdx(t);const v=SHOTS[i][1](o);
  v[0]=clamp(v[0],-650+540/v[2],3250-540/v[2]);raw.push(v);cut.push(i!==prev&&SHOTS[i][2]==='cut');prev=i}
 /* smoothing: forward-backward exponential, reset at cuts */
 const a=.16;const out=raw.map(v=>v.slice());
 for(let f=1;f<N;f++){if(cut[f])continue;for(let j=0;j<3;j++)out[f][j]=out[f-1][j]+(raw[f][j]-out[f-1][j])*a}
 const o2=out.map(v=>v.slice());
 for(let f=N-2;f>=0;f--){if(cut[f+1])continue;for(let j=0;j<3;j++)o2[f][j]=o2[f+1][j]+(out[f][j]-o2[f+1][j])*a}
 /* blend: start of each shot uses forward only to keep cuts crisp */
 CAMA=o2.map((v,f)=>v.map((x,j)=>(x+out[f][j])/2))}
function camAt(t){const f=Math.min(CAMA.length-1,Math.max(0,Math.round(t*30)));const v=CAMA[f];
 let sh=SHAKE(t);
 return {cx:v[0]+Math.sin(t*.23)*4,cy:v[1]+Math.sin(t*.31)*3,z:v[2]*(1+.005*Math.sin(t*.17)),sh}}
/* ===== captions ===== */
function drawCap(t){
 let cp=null;for(const l of L)for(const c of l.caps)if(t>=c[0]&&t<c[1])cp=[c[0],c[1],c[2],l.who];
 const cg=$('cap');if(!cp){cg.style.display='none';return}cg.style.display='';
 const [l1,l2]=cp[2].split('|');$('capA').textContent=l1;$('capB').textContent=l2||'';
 const two=!!l2,yA=two?262:282;$('capA').setAttribute('y',yA);$('capB').setAttribute('y',yA+64);
 const w=Math.max($('capA').getComputedTextLength(),two?$('capB').getComputedTextLength():0)+70;const h=two?160:96,top=yA-62;
 $('capBox').setAttribute('x',540-w/2);$('capBox').setAttribute('y',top);$('capBox').setAttribute('width',w);$('capBox').setAttribute('height',h);
 const PW='PQR'.includes(cp[3]);const nm=PW?'POFİ':(cp[3]==='B'?'BIDIK':'PITIR'),col=PW?'#5FE3CF':(cp[3]==='B'?'#C9A8FF':'#FF9EC4');$('capName').textContent=nm;const nw=nm.length*19+34;
 $('capPill').setAttribute('x',540-w/2+24);$('capPill').setAttribute('y',top-22);$('capPill').setAttribute('width',nw);$('capPill').setAttribute('fill',col);$('capName').setAttribute('x',540-w/2+24+nw/2);$('capName').setAttribute('y',top+7);
 const k=clamp((t-cp[0])/.12);cg.setAttribute('transform',`translate(540 ${top+h/2}) scale(${.88+.12*easeOut(k)}) translate(-540 ${-(top+h/2)})`);cg.setAttribute('opacity',k)}