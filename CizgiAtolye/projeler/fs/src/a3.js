/* ===================== 3B + ATMOSFER TESTİ (akşam salonu) ===================== */
let TNOW=0,POSC=null;const END=D;
const RND2=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const RX=1300,RZ=2600,RY=1500;
const SOFA={X:-350,Z:2250};const LAMP={X:-1050,Z:2050};const PEND={X:250,Y:1150,Z:1500};const WIN=[350,1050];
const HOP=[3.0,3.7],BNC=[3.7,5.6];
function track(k,t){let X,Z,Y=0,walk=0;
 if(k==='P'){X=220;Z=1350}
 if(k==='T'){X=-120;Z=1300;if(t>=2.4&&t<HOP[0]){const u=ramp(t,2.4,HOP[0]);X=lerp(-120,-300,u);Z=lerp(1300,1900,u);walk=1}
  if(inR(t,HOP[0],HOP[1])){const u=ramp(t,HOP[0],HOP[1]);X=-300;Z=lerp(1900,2160,u);Y=lerp(0,230,u)+Math.sin(u*Math.PI)*260}
  if(inR(t,BNC[0],BNC[1])){X=-300;Z=2160;Y=230+Math.abs(Math.sin((t-BNC[0])*Math.PI/0.475))*170}
  if(t>=BNC[1]){const u=ramp(t,BNC[1],BNC[1]+.7);X=lerp(-300,-200,u);Z=lerp(2160,1320,u);Y=lerp(230,0,u)+Math.sin(u*Math.PI)*200}}
 if(k==='D'){X=520;Z=1150;if(inR(t,HOP[0],BNC[1]))Y=Math.abs(Math.sin(t*6))*30}
 if(k==='C'){X=SOFA.X+330;Z=SOFA.Z-60;Y=230;if(inR(t,BNC[0]+.4,BNC[0]+1.0)){const u=ramp(t,BNC[0]+.4,BNC[0]+1);Y=230+Math.sin(u*Math.PI)*220}}
 if(k==='B'){X=760;Z=1700}
 if(k==='N'){X=-760;Z=1550}
 return {X,Y,Z,walk}}
const HGT={P:430,T:310,B:460,D:220,N:250,C:150};
const BASE={P:.92,T:.74,B:.82,D:.56,N:.8,C:.5};
const SH=[[0,{x:0,y:760,z:-1000,h:1000},180],[2.3,{x:-130,y:560,z:80,h:1100},90],[6.3,{x:20,y:440,z:330,h:1170},70]];
function camAt3(t){let i=0;for(let j=0;j<SH.length;j++)if(t>=SH[j][0])i=j;const a=SH[i],t1=SH[i+1]?SH[i+1][0]:END;const u=easeIO(clamp((t-a[0])/(t1-a[0])));return {x:a[1].x,y:a[1].y,z:a[1].z+a[2]*u,h:a[1].h}}
function POS(t){CAM=camAt3(t);const o={_3:{}};
 for(const k of ['P','T','B','D','N','C']){const w=track(k,t);o._3[k]=w;let yb=w.Y;if(w.walk)yb+=Math.abs(Math.sin(t*10))*16;const p=P3(w.X,yb,w.Z),g=P3(w.X,(k==='C'||(k==='T'&&w.Z>2000))?230:0,w.Z);
  o[k]={b:[p[0],p[1]],x:p[0],y:p[1],s:p[2],gy:g[1],vis:w.Z-CAM.z>200,air:w.Y>(k==='C'?235:5),walk:w.walk}}
 return o}
function faceOf(o,k){if(k==='CAM')return [540,1050];if(k==='LAMP'){const p=P3(PEND.X,PEND.Y,PEND.Z);return [p[0],p[1]]}const f=o[k];if(!f)return [540,1050];return [f.x,f.y-HGT[k]*.62*f.s]}
function boxOf(o,k){const f=o[k];return [f.x-150,f.y-300,f.x+150,f.y]}
function OBST(){return []}
const PS_=.9,TS_=.74;
function PS(t,o){const f=o.P;const c={S:PS_*f.s*BASE.P/.9,px:f.x,py:f.y+28*PS_*f.s,rot:0,sx:1,sy:1+.012*Math.sin(t*2.6),yaw:0};
 let eyes='open',wide=false,closed='smile',H={m:'rest'};const tg=faceOf(o,t<2.4||t>6?'T':'T');
 if(inR(t,BNC[0],BNC[1])){H={m:'up'};closed='smile'}
 if(t>6.6)H={m:'wave'};
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.3;{const ph=(t+.7)%3.4;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,356]),t>8.2?[540,1050]:tg,16);Object.assign(c,{eyes,wide,lid:0,brow:0,tilt:0,closed,H,sweat:false});return c}
function TS(t,o){const f=o.T;const c={S:TS_*f.s,px:f.x,py:f.y+28*TS_*f.s,rot:Math.sin(t*1.3)*1.2,sx:1,sy:1,yaw:0,glint:true};
 let eyes='open',closed='smile',H={m:'rest'};const tg=faceOf(o,t>8.2?'CAM':'P');
 if(t<2.3)H={m:'wave'};
 if(inR(t,HOP[0],BNC[1]+.7)){H={m:'up'};const ph=((t-BNC[0])%0.475)/0.475;if(t>=BNC[0]&&ph<.12){c.sy=.86;c.sx=1.12}}
 c.yaw=clamp((tg[0]-f.x)/700,-1,1)*.28;{const ph=(t+1.9)%3.3;if(ph<.11)eyes='blink'}
 c.look=pupil(toW(c,[400,400]),tg,22);Object.assign(c,{eyes,wide:false,lid:0,brow:0,closed,H,alpha:1});return c}
function DS(t,o){const f=o.D;const S_=.56*f.s;const tg=faceOf(o,'T');const dx=tg[0]-f.x;
 return {S:S_,px:f.x,py:f.y-130*S_,rot:0,sy:1,yaw:clamp(dx/700,-1,1)*.35,tail:Math.sin(t*14)*24,earL:0,earR:0,eyes:inR(t,HOP[0],BNC[1])?'happy':'open',pup:[clamp(dx/40,-11,11),-6],ps:1,mouth:'pant'}}
function CS(t,o){const f=o.C;const awake=t>=BNC[0]+.4;return {x:f.x,y:f.y,sc:.5*f.s,pose:awake?'sit':'loaf',yaw:0,tilt:0,eyes:awake?'open':'closed',look:[-6,4],mouth:'w',tail:Math.sin(t*2)*14,crown:false,lid:awake?.5:0,sy:1}}
function BS(t,o){const f=o.B;const s=f.s*BASE.B;const tg=faceOf(o,t>8.2?'CAM':'T');const ex=[f.x,f.y-262*s];const dx=tg[0]-ex[0],dy=tg[1]-ex[1],L_=Math.hypot(dx,dy)||1,m=Math.min(1,L_/150);
 let eyes='open';{const ph=(t+.4)%3.9;if(ph<.11)eyes='blink'}
 return {x:f.x,y:f.y,s,svg:bidikSVG({look:[dx/L_*22*m,dy/L_*16*m],eyes,wide:false,brow:0,worry:false,amp:0,mouth:'smile',prop:t*3,hands:[[-170,-120,-150],[170,-120,150]],sweat:false})}}
function NS_(t,o){const f=o.N;const s=f.s*BASE.N;const tg=faceOf(o,'T');return {x:f.x,y:f.y,s,svg:dinoSVG({eyes:inR(t,BNC[0],BNC[1])&&Math.sin(t*6)>.3?'happy':'open',look:[clamp((tg[0]-f.x)/40,-9,9),4],mouth:'smile',flash:false,arm:inR(t,BNC[0],BNC[1])?-60+Math.sin(t*14)*20:0,tail:Math.sin(t*6)*12,rot:0})}}
/* ---------- 3B oda (akşam) ---------- */
function setBack(t){let h='';
 h+=`<rect x="-200" y="-200" width="1480" height="2400" fill="#2A3150"/>`;
 h+=poly([[-RX,RY,-600],[RX,RY,-600],[RX,RY,RZ],[-RX,RY,RZ]],'#3A4366');
 h+=poly([[-RX,0,-600],[-RX,0,RZ],[-RX,RY,RZ],[-RX,RY,-600]],'#4A5A86')+poly([[RX,0,-600],[RX,0,RZ],[RX,RY,RZ],[RX,RY,-600]],'#43527C');
 h+=poly([[-RX,0,RZ],[RX,0,RZ],[RX,RY,RZ],[-RX,RY,RZ]],'#53649A');
 for(let x=-1150;x<RX;x+=230)h+=line3([x,0,RZ-1],[x,RY,RZ-1],'#4D5E92',26);
 for(let z=-500;z<RZ;z+=230){h+=line3([RX-1,0,z],[RX-1,RY,z],'#3E4C74',8)+line3([-RX+1,0,z],[-RX+1,RY,z],'#45548A',8)}
 h+=poly([[-RX,0,RZ-2],[RX,0,RZ-2],[RX,120,RZ-2],[-RX,120,RZ-2]],'#2E3656');
 /* pencere: gece */
 h+=poly([[WIN[0],600,RZ-3],[WIN[1],600,RZ-3],[WIN[1],1250,RZ-3],[WIN[0],1250,RZ-3]],'#2A2F45',`stroke="${INK}" stroke-width="4"`)+poly([[WIN[0]+30,630,RZ-4],[WIN[1]-30,630,RZ-4],[WIN[1]-30,1220,RZ-4],[WIN[0]+30,1220,RZ-4]],'url(#nightG)');
 for(let i=0;i<8;i++){const x=WIN[0]+50+i*80,hh=150+RND2(i)*250;h+=poly([[x,630,RZ-5],[x+64,630,RZ-5],[x+64,630+hh,RZ-5],[x,630+hh,RZ-5]],'#1C2340');for(let r=0;r<hh/50;r++)if(RND2(i*7+r)>.6){h+=poly([[x+20,650+r*50,RZ-6],[x+36,650+r*50,RZ-6],[x+36,670+r*50,RZ-6],[x+20,670+r*50,RZ-6]],'#FFD27A')}}
 {const p=P3(WIN[1]-140,1120,RZ-6);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${46*p[2]}" fill="#FFF3C4"/>`}
 h+=line3([(WIN[0]+WIN[1])/2,630,RZ-7],[(WIN[0]+WIN[1])/2,1220,RZ-7],'#2A2F45',16)+line3([WIN[0]+30,920,RZ-7],[WIN[1]-30,920,RZ-7],'#2A2F45',16);
 /* perdeler */
 for(const x of [WIN[0]-60,WIN[1]-10])h+=poly([[x,560,RZ-8],[x+70,560,RZ-8],[x+90,0,RZ-8],[x-20,0,RZ-8]],'#8A3F4E',`stroke="${INK}" stroke-width="3"`);
 /* tablolar */
 h+=poly([[-1000,800,RZ-3],[-600,800,RZ-3],[-600,1150,RZ-3],[-1000,1150,RZ-3]],'#C28B3C',`stroke="${INK}" stroke-width="4"`)+poly([[-970,830,RZ-4],[-630,830,RZ-4],[-630,1120,RZ-4],[-970,1120,RZ-4]],'#FF9EC4');
 /* zemin: ahşap */
 h+=poly([[-RX,0,-600],[RX,0,-600],[RX,0,RZ],[-RX,0,RZ]],'#6E4630');
 for(let x=-RX;x<=RX;x+=170)h+=line3([x,1,-600],[x,1,RZ],'#5A3826',5);
 {const a=[],b=[];for(let i=0;i<40;i++){const u=i/40*6.283;a.push([60+Math.cos(u)*820,2,1450+Math.sin(u)*480]);b.push([60+Math.cos(u)*680,3,1450+Math.sin(u)*380])}h+=poly(a,'#7A3F5E',`stroke="${INK}" stroke-width="4"`)+poly(b,'#8E4A6E')}
 return h}
function items(t,o){const r=[];const z=(Z)=>FOC/Math.max(30,Z-CAM.z);const sq=inR(t,BNC[0],BNC[1])?(Math.abs(Math.cos((t-BNC[0])*Math.PI/0.475))<.25?.9:1):1;
 r.push([z(SOFA.Z+120),cub(SOFA.X,SOFA.Z+130,1100,140,520,'#B24A40','#C2564A','#9E4038')]);
 r.push([z(SOFA.Z),cub(SOFA.X,SOFA.Z,1100,320,230*sq,'#D4685A','#C2564A','#A84A3E')]);
 for(const dx of [-600,600])r.push([z(SOFA.Z-5),cub(SOFA.X+dx,SOFA.Z-5,140,340,330,'#A84A3E','#B24A40','#8E3E34')]);
 r.push([z(SOFA.Z+20),bill(SOFA.X-300,230*sq,SOFA.Z+60,`<rect x="-90" y="-150" width="180" height="150" rx="40" fill="#FFD27A" stroke="${INK}" stroke-width="8"/>`)]);
 /* ayaklı lamba */
 r.push([z(LAMP.Z),line3([LAMP.X,0,LAMP.Z],[LAMP.X,900,LAMP.Z],'#232838',22)+bill(LAMP.X,900,LAMP.Z,`<path d="M-110 0 L110 0 L80 -170 L-80 -170Z" fill="#FFE3A0" stroke="${INK}" stroke-width="8"/>`)+bill(LAMP.X,0,LAMP.Z,`<ellipse rx="90" ry="22" fill="#232838"/>`)]);
 /* sarkıt lamba */
 {const top=P3(PEND.X,RY,PEND.Z),b=P3(PEND.X,PEND.Y,PEND.Z);r.push([z(PEND.Z),`<line x1="${top[0]}" y1="${top[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#232838" stroke-width="${8*b[2]}"/>`+bill(PEND.X,PEND.Y,PEND.Z,`<path d="M-130 40 Q0 -100 130 40Z" fill="#E8574A" stroke="${INK}" stroke-width="8"/><ellipse cx="0" cy="42" rx="46" ry="14" fill="#FFF3C4"/>`)])}
 /* kitaplık */
 r.push([z(2300),cub(1000,2300,420,240,1000,'#6B4430','#5A3826','#4A2E20')]);
 for(let rr=0;rr<3;rr++)r.push([z(2179),bill(1000,250+rr*300,2179,`<g stroke="${INK}" stroke-width="5">${[0,1,2,3,4,5].map(i=>RND2(rr*7+i)>.2?`<rect x="${-170+i*56}" y="${-170-RND2(i+rr)*40}" width="44" height="${170+RND2(i+rr)*40}" rx="4" fill="${['#E8574A','#5BC0FF','#FFD23F','#9BE15D','#C9A8FF'][Math.floor(RND2(rr*5+i*3)*5)]}"/>`:'').join('')}</g>`)]);
 /* bitki */
 r.push([z(800),cub(-1050,800,170,170,170,'#E07A3C','#C96A30','#B05A26')+bill(-1050,170,800,`<g stroke="${INK}" stroke-width="6">${[-50,0,50,-25,25].map((x,i)=>`<ellipse cx="${x}" cy="${-70-i*28}" rx="36" ry="76" fill="${i%2?'#5DBB63':'#4CAF50'}" transform="rotate(${x*.6} ${x} ${-70-i*28})"/>`).join('')}</g>`)]);
 return r}
/* ---------- ATMOSFER katmanı (ekran karışımı) ---------- */
function cone(top,rTop,rBot,yBot){/* dikey ışık konisi: üst nokta, taban yarıçapı (dünya) */const a=P3(top[0]-rTop,top[1],top[2]),b=P3(top[0]+rTop,top[1],top[2]),c=P3(top[0]+rBot,yBot,top[2]),d=P3(top[0]-rBot,yBot,top[2]);return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`}
function pool(X,Z,r){const a=[];for(let i=0;i<30;i++){const u=i/30*6.283;const p=P3(X+Math.cos(u)*r,1,Z+Math.sin(u)*r*.8);a.push(p[0].toFixed(1)+','+p[1].toFixed(1))}return a.join(' ')}
function lightsSVG(t){let h='';const fl=.95+.05*Math.sin(t*11);
 /* ayaklı lamba */
 {const p=P3(LAMP.X,990,LAMP.Z);h+=`<polygon points="${cone([LAMP.X,880,LAMP.Z],80,420,0)}" fill="url(#coneG)" opacity="${.5*fl}"/><circle cx="${p[0]}" cy="${p[1]}" r="${300*p[2]}" fill="url(#haloG)" opacity="${fl}"/><polygon points="${pool(LAMP.X,LAMP.Z,520)}" fill="url(#poolG)" opacity=".7"/>`}
 /* sarkıt */
 {const p=P3(PEND.X,PEND.Y,PEND.Z);h+=`<polygon points="${cone([PEND.X,PEND.Y-40,PEND.Z],90,620,0)}" fill="url(#coneG)" opacity="${.45*fl}"/><circle cx="${p[0]}" cy="${p[1]+20*p[2]}" r="${340*p[2]}" fill="url(#haloG)" opacity="${fl}"/><polygon points="${pool(PEND.X,PEND.Z,640)}" fill="url(#poolG)" opacity=".75"/>`}
 /* ay ışığı */
 {const a=P3(WIN[0],1220,RZ-5),b=P3(WIN[1],600,RZ-5);h+=`<rect x="${a[0]}" y="${a[1]}" width="${b[0]-a[0]}" height="${b[1]-a[1]}" fill="url(#moonG)" opacity=".55"/>`}
 /* toz zerreleri */
 for(let i=0;i<34;i++){const L=i%2?PEND:{X:LAMP.X,Y:880,Z:LAMP.Z};const ph=((t*.07+RND2(i))%1);const X=L.X+(RND2(i+3)-.5)*600+Math.sin(t*.6+i)*30,Y=(L.Y||880)-ph*(L.Y||880),Zz=L.Z+(RND2(i+9)-.5)*400;const p=P3(X,Y,Zz);if(Zz-CAM.z>150)h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${(3+RND2(i)*4)*p[2]}" fill="#FFF3C4" opacity="${.7*Math.sin(ph*Math.PI)}"/>`}
 return h}
function overlay(t,o){let h='';h+=word(540,640,'BOİNG!',(t-BNC[0])/0.8,'#FFE14D',-6,110);h+=word(540,600,'BOİNG!',(t-BNC[0]-.95)/0.8,'#FFE14D',6,110);return h}
function render(t){TNOW=t;TNOW_C=t;const o=POS(t);POSC=o;
 $('world').setAttribute('transform','');$('bg').innerHTML=setBack(t);
 const p=PS(t,o),q=TS(t,o),d=DS(t,o),c=CS(t,o);const camKeep=CAM;drawPofi(t,p,o);drawPitir(t,q,o);CAM=camKeep;drawDog(d);drawCat(t,c);
 $('shD').setAttribute('cy',o.D.gy+4);$('shD').setAttribute('rx',90*o.D.s);$('shD').setAttribute('ry',14*o.D.s);
 ['PhandL','PhandR'].forEach(i=>{const e=$(i);const r=26*p.S/PS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(9,r*.36))});
 ['ThandL','ThandR'].forEach(i=>{const e=$(i);const r=21*q.S/TS_;e.setAttribute('r',r);e.setAttribute('stroke-width',Math.min(8,r*.36))});
 $('shP').setAttribute('rx',170*p.S/PS_);$('shP').setAttribute('ry',22*p.S/PS_);$('shP').setAttribute('cy',o.P.gy+4);$('shT').setAttribute('rx',140*q.S/TS_);$('shT').setAttribute('ry',20*q.S/TS_);$('shT').setAttribute('cy',o.T.gy+4);$('shT').style.display=o.T.air?'none':'';
 const b=BS(t,o),n=NS_(t,o);
 $('slotB').innerHTML=`<ellipse cx="${o.B.x}" cy="${o.B.gy+4}" rx="${150*o.B.s}" ry="${20*o.B.s}" fill="url(#shadowG)"/><g transform="translate(${b.x} ${b.y}) scale(${b.s})">${b.svg}</g>`;
 $('slotN').innerHTML=`<ellipse cx="${o.N.x}" cy="${o.N.gy+4}" rx="${90*o.N.s}" ry="${14*o.N.s}" fill="url(#shadowG)"/><g transform="translate(${n.x} ${n.y}) scale(${n.s})">${n.svg}</g>`;
 const vis={P:'slotP',T:'slotT',D:'slotD',C:'slotC',B:'slotB',N:'slotN'};for(const k in vis){$(vis[k]).style.display=o[k].vis?'':'none';$(vis[k]).setAttribute('transform','')}
 const sc=$('stageChars');const lst=[];for(const k in vis)lst.push([o[k].s+(k==='T'&&o._3.T.Z>2000?.0001:0),$(vis[k])]);
 items(t,o).forEach(([k,sv])=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','itm');g.innerHTML=sv;lst.push([k,g])});
 [...sc.querySelectorAll('.itm')].forEach(e=>e.remove());lst.sort((a,b)=>a[0]-b[0]);lst.forEach(([k,e])=>sc.appendChild(e));
 $('LS').innerHTML=lightsSVG(t);
 $('ttl').innerHTML=overlay(t,o);$('fade').setAttribute('opacity',ramp(t,END-.5,END));$('dark').innerHTML='';$('glow').innerHTML='';
 drawCap(t)}
setupPofiTurn();setupPitirTurn();setupDog();setupCat();render(0);
