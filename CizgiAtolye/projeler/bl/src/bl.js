/* BALON YARIŞMASI — motor2d + kulübe seti */
const XP=720,XT=1220,XB=1640,XN=300,XD=110,XN2=970,POP=24.7,FALL=.45,LIFT=200;
const CAST={P:{rig:'pofi',x:XP,amp:'P'},T:{rig:'pitir',x:XT,amp:'T'},B:{rig:'bidik',x:XB,amp:'B'},
 D:{rig:'dog',x:XD},N:{rig:'dino',x:XN},C:{rig:'cat',x:1880,y:330,emo:'sleep'}};
/* yüzme: hafif dalgalı y anahtarları */
function floatKeys(t0,t1,h,ph){const a=[{t:t0,y:h,dur:1.1,move:'rise'}];for(let t=t0+1.2,i=0;t<t1;t+=.6,i++)a.push({t,y:h+((i+ph)%2?-14:10),dur:.6});return a}
const ESC=[[1000,190],[880,900],[320,1120],[170,520],[720,320],[200,0]];const ESC0=5.9,ESC1=7.7;
const TL={
 P:[{t:0,emo:'happy',look:'T'},{t:.9,look:'SPK'},{t:3.6,emo:'relief',H:'cup',look:'T'},{t:5.95,emo:'surprise',look:ESC[1]},{t:6.4,look:ESC[2]},{t:6.8,look:ESC[3]},{t:7.2,look:ESC[4]},{t:7.6,look:'D'},
  {t:8.15,emo:'happy',look:'T'},{t:9.7,emo:'suspicion',H:'rest'},{t:11.3,emo:'anger',H:'cup'},{t:12.4,act:'shiver'},{t:13.2,act:'shiver'},{t:14.2,emo:'relief',H:'rest'},
  {t:14.7,look:'B',emo:'curiosity'},{t:17.8,emo:'surprise',H:'cup'},{t:19.4,emo:'fear',H:'up'},...floatKeys(19.0,POP,LIFT,0),
  {t:23.3,look:'N',emo:'surprise'},{t:POP,y:0,dur:FALL,move:'fall',emo:'fear',H:'rest'},{t:POP,x:660,dur:FALL,move:'slide'},{t:POP+FALL,act:'land'},{t:25.5,emo:'confusion',look:'N'},
  {t:26.5,look:'SPK'},{t:28.0,emo:'disappointed',look:'N'},{t:29.0,look:'T'},{t:30.6,act:'sigh'}],
 T:[{t:0,emo:'excited',look:'P'},{t:.9,look:'SPK'},{t:3.6,emo:'excited',H:'cup',look:'P'},{t:5.9,emo:'surprise',H:'up',look:ESC[1],act:'flinch'},{t:6.4,look:ESC[2]},{t:6.8,look:ESC[3]},{t:7.2,look:ESC[4]},{t:7.6,look:'D'},
  {t:7.9,emo:'disappointed',H:'rest'},{t:8.2,look:'P'},{t:9.7,emo:'excited',H:'pointDown',look:'P'},{t:14.2,emo:'happy',H:'rest'},
  {t:14.7,look:'B'},{t:17.8,emo:'surprise',H:'cup'},{t:19.4,emo:'excited',H:'up'},...floatKeys(19.0,POP,LIFT,1),{t:21.9,look:'P'},
  {t:23.3,look:'N',emo:'surprise'},{t:POP,y:0,dur:FALL,move:'fall',emo:'fear',H:'rest'},{t:POP+FALL,act:'land'},{t:25.5,emo:'confusion',look:'N'},
  {t:26.5,look:'SPK'},{t:28.0,emo:'surprise',look:'N'},{t:29.0,emo:'disappointed',look:'P'}],
 B:[{t:0,emo:'excited',H:'up',look:'T'},{t:.9,emo:'happy',H:'gesture',look:'SPK'},{t:3.7,H:'rest',emo:'curiosity'},{t:14.6,emo:'excited',H:'gesture'},
  {t:17.7,H:'pointL',look:'T'},{t:18.8,H:'rest',emo:'happy',look:'SPK'},{t:POP,emo:'surprise',act:'flinch',look:'N'},{t:25.6,emo:'curiosity'},
  {t:26.5,emo:'happy',H:'gesture'},{t:27.8,H:'pointL',emo:'excited',look:'N'},{t:29.0,H:'rest',look:'P'}],
 N:[{t:0,emo:'happy',look:'SPK'},{t:5.95,emo:'surprise',look:ESC[1]},{t:6.4,look:ESC[2]},{t:6.8,look:ESC[3]},{t:7.2,look:ESC[4]},{t:7.8,emo:'happy',look:'SPK'},
  {t:22.2,emo:'excited',look:'P'},{t:23.3,x:XN2,dur:.9,move:'walk',act:'bounce'},{t:24.25,y:480,dur:.45,move:'rise',look:'T'},{t:POP,y:0,dur:.45,move:'fall'},{t:POP+.45,act:'land'},
  {t:25.4,emo:'happy',look:'CAM'},{t:27.9,emo:'excited',act:'hop'},{t:28.5,look:'SPK'}],
 D:[{t:0,emo:'happy',look:'SPK'},{t:5.95,emo:'excited',act:'jump',look:ESC[1]},{t:6.4,look:ESC[2],act:'hop'},{t:6.8,look:ESC[3],act:'jump'},{t:7.2,look:ESC[4]},{t:7.6,look:ESC[5],act:'hop'},{t:8.1,emo:'happy',look:'SPK'},
  {t:POP,emo:'surprise',act:'jump',look:'N'},{t:25.6,emo:'happy',look:'SPK'}],
 C:[{t:0,emo:'sleep'},{t:POP,emo:'surprise',act:'jump',look:'N'},{t:25.6,emo:'neutral',look:'SPK'}]};
const SHOTS=[{t:0,shot:'wide',on:['P','T','B']},{t:3.6,shot:'two',on:['P','T'],tr:'ease'},{t:5.85,shot:'wide',on:['D','N','P'],tr:'ease'},
 {t:8.05,shot:'two',on:['N','P'],tr:'cut'},{t:9.7,shot:'two',on:['P','T'],tr:'cut'},{t:12.3,shot:'two',on:['N','P'],tr:'cut'},{t:13.6,shot:'two',on:['P','T'],tr:'cut'},
 {t:14.6,shot:'two',on:['T','B'],tr:'cut'},{t:17.75,shot:'wide',on:['P','T','B','C'],tr:'ease'},{t:19.9,shot:'two',on:['P','T'],tr:'ease'},
 {t:23.2,shot:'wide',on:['N','P','T'],tr:'ease'},{t:25.5,shot:'two',on:['P','N'],tr:'cut'},{t:26.2,shot:'wide',on:['N','P','T','B','C'],tr:'ease'},
 {t:28.9,shot:'two',on:['P','N'],tr:'cut'},{t:30.5,shot:'wide',on:['N','P','T','B','C'],tr:'ease'}];
/* ---- balon durumları ---- */
const sm=(a,b,t)=>easeIO(ramp(t,a,b));
function rP(t){if(t<3.7)return 0;let r=lerp(14,72,sm(3.7,8.1,t));r+=lerp(0,18,sm(8.3,9.4,t));r+=lerp(0,42,sm(11.3,14.0,t));r+=lerp(0,85,sm(17.9,19.4,t));return r+Math.max(0,Math.sin(t*5))*(t<14?3:0)}
function rT(t){if(t<3.7)return 0;if(t<ESC0)return lerp(14,118,easeOut(ramp(t,3.8,5.7)));if(t<10.2)return 0;return lerp(14,132,sm(10.2,13.9,t))+lerp(0,85,sm(17.9,19.4,t))}
function upK(t){return sm(18.9,19.9,t)}/* 0: ağızda, 1: başın üstünde */
const POFC='#FF5A6E',PITC='#FFC83D';
function balloon(cx,cy,r,col,nx,ny,s){if(r<=1)return '';const K=INK;const kx=cx+(nx-cx)*r/Math.hypot(nx-cx,ny-cy||1)*.98,ky=cy+(ny-cy)*r/Math.hypot(nx-cx,ny-cy||1)*.98;
 return `<g stroke-linejoin="round"><path d="M${kx} ${ky} L${nx} ${ny}" stroke="${K}" stroke-width="${4*s}" fill="none"/><ellipse cx="${cx}" cy="${cy}" rx="${r*.94}" ry="${r}" fill="${col}" stroke="${K}" stroke-width="${Math.max(4,7*s)}"/>
 <ellipse cx="${cx-r*.32}" cy="${cy-r*.38}" rx="${r*.2}" ry="${r*.3}" fill="#FFF" opacity=".55" transform="rotate(-25 ${cx-r*.32} ${cy-r*.38})"/><circle cx="${kx}" cy="${ky}" r="${Math.max(5,r*.09)}" fill="${col}" stroke="${K}" stroke-width="${3.5*s}"/></g>`}
function mouthPt(o,id,dir){const f=faceOf(o,id);const s=o[id].s;const d=DNA[CAST[id].rig];return [f[0]+dir*(id==='P'?120:105)*s,o[id].y-(id==='P'?150:118)*s]}
function heldBall(o,id,dir,r,col,t){const s=o[id].s;const m=mouthPt(o,id,dir);const u=upK(t);
 const held=[m[0]+dir*(r*.95+10*s)*s/s,m[1]-r*.15];const up=[o[id].x+dir*190*s,o[id].y-(345+40)*s-r];
 const c=[lerp(held[0],up[0],u),lerp(held[1],up[1],u)];const n=u>0?[lerp(m[0],o[id].x+dir*60*s,u),lerp(m[1],o[id].y-300*s,u)]:m;
 return balloon(c[0],c[1],r*s*(1-.06*Math.sin(t*3)),col,n[0],n[1],s)}
function pump(o,t){if(!inR(t,9.9,14.4))return '';const s=o.T.s;const k=ramp(t,9.9,10.2)*(1-ramp(t,14.1,14.4));const x=o.T.x-185*s,y=o.T.y;const h=Math.sin(t*14)>0?1:0;const pu=Math.abs(Math.sin(t*7));const K=INK;
 const hy=y-(200+40*pu)*s;const m=mouthPt(o,'T',-1);
 return `<g opacity="${k}" stroke-linejoin="round"><path d="M${x} ${y-20*s} Q${x-60*s} ${y+10*s} ${m[0]-10*s} ${m[1]+40*s}" stroke="${K}" stroke-width="${16*s}" fill="none"/><path d="M${x} ${y-20*s} Q${x-60*s} ${y+10*s} ${m[0]-10*s} ${m[1]+40*s}" stroke="#4FA8E8" stroke-width="${9*s}" fill="none"/>
 <rect x="${x-24*s}" y="${y-170*s}" width="${48*s}" height="${170*s}" rx="${10*s}" fill="#3B7BE0" stroke="${K}" stroke-width="${6*s}"/><rect x="${x-14*s}" y="${y-160*s}" width="${12*s}" height="${140*s}" rx="${6*s}" fill="#FFF" opacity=".4"/>
 <rect x="${x-50*s}" y="${y-14*s}" width="${100*s}" height="${18*s}" rx="${8*s}" fill="#2A5DB0" stroke="${K}" stroke-width="${5*s}"/><path d="M${x} ${y-170*s} L${x} ${hy}" stroke="${K}" stroke-width="${8*s}"/>
 <rect x="${x-55*s}" y="${hy-14*s}" width="${110*s}" height="${22*s}" rx="${10*s}" fill="#FF8A3D" stroke="${K}" stroke-width="${6*s}"/></g>`}
function hoses(o,t){if(!inR(t,17.85,POP))return '';const K=INK;const a=scr(1760,180,t);let h='';const k=ramp(t,17.85,18.3);
 for(const [id,dir] of [['P',1],['T',-1]]){const m=mouthPt(o,id,dir);const u=upK(t);const e=[lerp(m[0],o[id].x+dir*60*o[id].s,u),lerp(m[1],o[id].y-300*o[id].s,u)];if(u>=1)continue;
  const mx=(a[0]+e[0])/2,my=Math.max(a[1],e[1])+160*o[id].s;const pth=`M${a[0]} ${a[1]} Q${mx} ${my} ${e[0]} ${e[1]}`;const op=k*(1-ramp(t,19.6,19.9));
  h+=`<path d="${pth}" stroke="${K}" stroke-width="${18*o[id].s}" fill="none" opacity="${op}"/><path d="${pth}" stroke="#7BE07B" stroke-width="${10*o[id].s}" fill="none" stroke-dasharray="${20*o[id].s} ${14*o[id].s}" stroke-dashoffset="${-t*300}" opacity="${op}"/>`}
 return h}
/* kaçan balon */
function escaped(t){if(!inR(t,ESC0,ESC1+1.2))return '';const u=clamp((t-ESC0)/(ESC1-ESC0));const n=ESC.length-1;const i=Math.min(n-1,Math.floor(u*n)),f=u*n-i;
 const a=ESC[i],b=ESC[i+1];const w=[lerp(a[0],b[0],easeIO(f)),lerp(a[1],b[1],easeIO(f))];const p=scr(w[0],w[1]+(u<1?60:0),t);const c=cam(t);
 const r=lerp(118,26,u)*c.z;const ang=Math.atan2(b[1]-a[1],-(b[0]-a[0]))*180/PI;let h='';
 if(u<1){for(let k=1;k<5;k++)h+=`<circle cx="${p[0]-Math.cos(ang*PI/180)*(r+k*22)}" cy="${p[1]+Math.sin(ang*PI/180)*(r+k*22)}" r="${(6-k)*3}" fill="#FFF" stroke="${INK}" stroke-width="3" opacity="${.9-k*.18}"/>`;
  h+=word(p[0],p[1]-r-30,'FIIIZZ!',(t-ESC0)/1.9,'#FFE14D',-8,64)}
 return h+`<g transform="translate(${p[0]} ${p[1]}) rotate(${u<1?-ang+90+Math.sin(t*40)*15:70}) scale(${u<1?1:.8} ${u<1?1.2:.55})">${balloon(0,0,r,PITC,0,r+12,c.z)}</g>`}
/* dino'nun minik balon köpeği */
function balloonDog(o,t){if(t<25.55)return '';const s=o.N.s;const x=o.N.x+95*s,y=o.N.y-120*s;const g=ramp(t,25.55,26.15);const K=INK;const C='#B68CF2';
 if(g<1)return balloon(x,y,(10+30*g)*s,C,x-40*s,y+10*s,s);
 const e=(cx,cy,rx,ry,rot)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx*s}" ry="${ry*s}" transform="rotate(${rot} ${cx} ${cy})" fill="${C}" stroke="${K}" stroke-width="${4*s}"/>`;const b=1+B(t,26.15,.25,18,5);
 return `<g transform="translate(${x} ${y}) scale(${b}) translate(${-x} ${-y})">${e(x,y,34,16,0)}${e(x-22*s,y+26*s,8,18,10)}${e(x+20*s,y+26*s,8,18,-10)}${e(x+38*s,y-20*s,16,14,0)}${e(x+48*s,y-38*s,6,14,20)}${e(x-40*s,y-16*s,6,16,-30)}<circle cx="${x+44*s}" cy="${y-22*s}" r="${3*s}" fill="${K}"/></g>`}
function crown(o,t){if(t<27.85)return '';const s=o.N.s;const f=faceOf(o,'N');const d=easeOut(ramp(t,27.85,28.15));const x=f[0],y=f[1]-62*s-(1-d)*260;const K=INK;
 return `<g transform="translate(${x} ${y}) scale(${s*1.1}) rotate(-8)"><path d="M-40 0 L-46 -46 L-20 -22 L0 -56 L20 -22 L46 -46 L40 0Z" fill="#FFD23F" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-14" r="8" fill="#FF4B5C" stroke="${K}" stroke-width="4"/><rect x="-36" y="-6" width="72" height="8" fill="#FFF" opacity=".4"/></g>`}
function cheeks(o,t){if(!inR(t,11.6,14.2))return '';const k=ramp(t,11.6,12.4)*(1-ramp(t,13.9,14.2));const f=faceOf(o,'P');const s=o.P.s;
 return `<g opacity="${.75*k}"><ellipse cx="${f[0]-70*s}" cy="${f[1]+50*s}" rx="${34*s}" ry="${22*s}" fill="#FF3B4A"/><ellipse cx="${f[0]+40*s}" cy="${f[1]+52*s}" rx="${30*s}" ry="${20*s}" fill="#FF3B4A"/></g>`+
 [0,1].map(i=>{const q=((t-11.6)*1.3+i*.5)%1;return `<path d="M${f[0]+(i?-120:110)*s} ${f[1]-40*s+q*60*s} q${8*s} ${14*s} 0 ${22*s} q${-8*s} ${-8*s} 0 ${-22*s}Z" fill="#7FD3FF" stroke="${INK}" stroke-width="3" opacity="${k*(1-q)}"/>`}).join('')}
function popFX(o,t){if(!inR(t,POP,POP+2.2))return '';const c=cam(t);const p=scr(XN2,700,t);let h='';const u=t-POP;
 const R=(i)=>RND2(i*13+7);const cols=['#FF5A6E','#FFC83D','#5AA8FF','#7BE07B','#B68CF2','#FF9EC4'];
 for(let i=0;i<60;i++){const a=R(i)*2*PI,v=(300+R(i+99)*700)*c.z;const x=p[0]+Math.cos(a)*v*u*.9,y=p[1]+Math.sin(a)*v*u*.6+520*u*u*c.z;const rot=u*600*(R(i+5)-.5);
  h+=`<rect x="${x-9}" y="${y-5}" width="18" height="10" fill="${cols[i%6]}" stroke="${INK}" stroke-width="2" transform="rotate(${rot} ${x} ${y})" opacity="${1-ramp(u,1.6,2.2)}"/>`}
 if(u<.5){const k=u/.5;for(let i=0;i<10;i++){const a=i/10*2*PI;h+=`<path d="M${p[0]+Math.cos(a)*90*k} ${p[1]+Math.sin(a)*90*k} L${p[0]+Math.cos(a)*(150+260*k)} ${p[1]+Math.sin(a)*(150+260*k)}" stroke="#FFF6B0" stroke-width="${14*(1-k)}" stroke-linecap="round"/>`}}
 return h+word(p[0],p[1]+40,'BUUM!',u/1.2,'#FF5A6E',-10,150)}
function confetti2(t){if(t<27.9)return '';const u=t-27.9;let h='';const cols=['#FF5A6E','#FFC83D','#5AA8FF','#7BE07B','#B68CF2'];
 for(let i=0;i<40;i++){const x=(RND2(i*5+1)*1080),y=-40+u*(260+RND2(i*3)*200)+Math.sin(u*3+i)*20;if(y>1950)continue;h+=`<rect x="${x}" y="${y}" width="16" height="9" fill="${cols[i%5]}" transform="rotate(${u*300*(RND2(i)-.5)} ${x} ${y})"/>`}return h}
/* skor tablosu */
function miniDino(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -36 l6 -14 l6 12 l6 -16 l6 14 l6 -10 l4 14" fill="#7BD66A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="42" ry="38" fill="#8FE07A" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="9" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="-6" r="9" fill="#FFF" stroke="${INK}" stroke-width="3"/><circle cx="-11" cy="-5" r="4" fill="${INK}"/><circle cx="13" cy="-5" r="4" fill="${INK}"/><path d="M-10 14 Q0 22 10 14" fill="none" stroke="${INK}" stroke-width="4"/></g>`}
function board(T,t){const K=INK;const d=easeOut(ramp(T,0,.45));const y=128-(1-d)*300+B(T,.45,10,14,6);const sP=t>=9.0?(t>=13.9?1:1):0,sT=t>=13.9?1:0;const dn=t>=27.95;
 const bp=(t0)=>1+B(t,t0,.35,16,5);const tur=t<9?1:(t<14.6?2:3);let h=`<g transform="translate(540 ${y})">`;
 h+=`<rect x="-300" y="-86" width="600" height="160" rx="40" fill="#2B2350" stroke="${K}" stroke-width="9"/><rect x="-282" y="-70" width="564" height="44" rx="22" fill="#FFF" opacity=".1"/>`;
 if(!dn){h+=miniPofi(-200,0,1.15)+miniPitir(200,8,1.05);
  h+=`<g transform="translate(-80 26) scale(${bp(9.0)})"><text font-size="96" text-anchor="middle" fill="#FFE14D" stroke="${K}" stroke-width="10" paint-order="stroke">${sP}</text></g><text x="0" y="16" font-size="70" text-anchor="middle" fill="#FFF">-</text><g transform="translate(80 26) scale(${bp(13.9)})"><text font-size="96" text-anchor="middle" fill="#FFE14D" stroke="${K}" stroke-width="10" paint-order="stroke">${sT}</text></g>`;
}
 else{const b=bp(27.95);h+=`<g transform="scale(${b})">${miniDino(-150,0,1.2)}<path d="M-190 -56 L-194 -84 L-172 -68 L-150 -92 L-128 -68 L-106 -84 L-110 -56Z" fill="#FFD23F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text x="60" y="28" font-size="78" text-anchor="middle" fill="#FFE14D" stroke="${K}" stroke-width="10" paint-order="stroke">KAZANDI</text></g>`}
 return h+'</g>'}
function endCard(T){if(T<30.5)return '';const k=easeOut(ramp(T,30.5,30.85));const a=ramp(T,31.0,31.3);const K=INK;
 return `<g transform="translate(540 ${560}) scale(${k})"><rect x="-430" y="-62" width="860" height="124" rx="62" fill="#FFF" stroke="${K}" stroke-width="9"/><text y="20" font-size="58" text-anchor="middle" fill="${K}">Sence kim kazanmalıydı?</text></g>`+
 `<g transform="translate(540 700) scale(${easeOut(a)})" opacity="${a}"><rect x="-170" y="-44" width="340" height="88" rx="44" fill="#FF2D2D" stroke="${K}" stroke-width="7"/><text y="16" font-size="46" text-anchor="middle" fill="#FFF">ABONE OL</text></g>`}
function whistle(T){return (T<1.4?word(760,560,'DÜÜT!',T/1.3,'#FFE14D',8,110):'')+word(540,860,'2. TUR!',(T-9.7)/1.3,'#FF8A3D',-6,120)+word(540,860,'3. TUR!',(T-17.75)/1.3,'#7BE07B',-6,120)}
const SCENE={room:t=>room(t),back:t=>sideProps(t)+copier(t),lights:t=>lights(t),front:t=>front(t),
 qaAllow:(t,id,k)=>(k==='overlap'&&inR(t,23.3,25.3))||(k==='small'&&id!=='P'),
 shakes:[[POP,12],[POP+FALL,7],[17.8,5]],
 props:(t,o)=>{let h=hoses(o,t)+pump(o,t);if(t<POP){h+=heldBall(o,'P',1,rP(t),POFC,t);if(t<ESC0||t>=10.2)h+=heldBall(o,'T',-1,rT(t),PITC,t)}
  return h+cheeks(o,t)+escaped(t)+balloonDog(o,t)+crown(o,t)},
 fx:(t,o)=>popFX(o,t)+confetti2(t),
 overlay:(T,t,o)=>board(T,t)+whistle(T)+endCard(T)};
