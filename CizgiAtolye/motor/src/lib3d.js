const CXS=960;
/* ---------- 3B ---------- */
const FOC=1000;let CAM={x:0,y:600,z:-500,h:1000};
const dep=(Z)=>Z-CAM.z;
function P3(X,Y,Z){const d=Math.max(30,Z-CAM.z),s=FOC/d;return [CXS+(X-CAM.x)*s,CAM.h+(CAM.y-Y)*s,s]}
const pt=(p)=>{const q=P3(p[0],p[1],p[2]);return q[0].toFixed(1)+','+q[1].toFixed(1)};
const poly=(a,fill,extra='')=>`<polygon points="${a.map(pt).join(' ')}" fill="${fill}" ${extra}/>`;
const line3=(a,b,col,w,extra='')=>{const p=P3(...a),q=P3(...b);return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${col}" stroke-width="${(w*(p[2]+q[2])/2).toFixed(2)}" ${extra}/>`};
const bill=(X,Y,Z,svg,sc=1)=>{const p=P3(X,Y,Z);if(Z-CAM.z<60)return '';return `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${(p[2]*sc).toFixed(4)})">${svg}</g>`};
function cub(X,Z,w,d,h,top,front,side,Y0=0){const x0=X-w/2,x1=X+w/2,z0=Z-d/2,z1=Z+d/2,y1=Y0+h;let s='';
 const sideX=CAM.x<x0?x0:(CAM.x>x1?x1:null);
 if(sideX!==null)s+=poly([[sideX,Y0,z0],[sideX,Y0,z1],[sideX,y1,z1],[sideX,y1,z0]],side);
 if(CAM.y>y1)s+=poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],top);
 s+=poly([[x0,Y0,z0],[x1,Y0,z0],[x1,y1,z0],[x0,y1,z0]],front);return s}
function seg(t,K){/* K=[[t,X,Z,Y],...] */if(t<=K[0][0])return K[0].slice(1);for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<b[0]){const k=easeIO((t-a[0])/(b[0]-a[0]));return [lerp(a[1],b[1],k),lerp(a[2],b[2],k),lerp(a[3]||0,b[3]||0,k)]}}return K[K.length-1].slice(1)}
const hop=(t,a,b,h)=>t>a&&t<b?Math.sin((t-a)/(b-a)*Math.PI)*h:0;
function bidikSVG(st){/* Bıdık — "Sakın Açma Kutusu" videosundaki eski tasarım: lila yumurta, kalın çerçeveli gözlük (lila iç halka),
   küçük mavi kubbe şapka + koyu bant, kırmızı/sarı pervane, yanlardan çıkan ince kollar, sarı papyon */
 const K=INK,bc='#B48CFF',bl='#D9C4FF',cap='#4A90E2';const o=st;
 const eyeY=-345,ex=66,er=50,lk=o.look||[0,0];
 const lens=(x)=>`<circle cx="${x}" cy="${eyeY}" r="${er}" fill="#F4F6FB" stroke="${K}" stroke-width="10"/><path d="M${x-er+12} ${eyeY+14} A${er-12} ${er-12} 0 0 0 ${x+er-12} ${eyeY+14}" fill="none" stroke="#C9B5F5" stroke-width="10" stroke-linecap="round"/>`;
 const pupil=(x)=>o.eyes==='blink'||o.eyes==='closed'?`<path d="M${x-28} ${eyeY+4} Q${x} ${eyeY+20} ${x+28} ${eyeY+4}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`:
  `<circle cx="${x+lk[0]*1.2}" cy="${eyeY-6+lk[1]}" r="${o.wide?15:21}" fill="#4A4F5C"/><circle cx="${x+lk[0]*1.2-6}" cy="${eyeY-13+lk[1]}" r="${o.wide?5:7}" fill="#FFF"/>`;
 const by=o.brow||0;const brow=(x,sg)=>`<path d="M${x-42} ${eyeY-88+by+(o.worry?sg*14:0)} Q${x} ${eyeY-100+by} ${x+42} ${eyeY-88+by-(o.worry?sg*14:0)}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`;
 const a=o.amp||0;const mouth=a>.1?`<ellipse cx="0" cy="${-206+a*8}" rx="${20+a*10}" ry="${10+a*26}" fill="#7A1E2E" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="${-200+a*24}" rx="${11+a*5}" ry="${4+a*7}" fill="#FF8FA3"/>`:
  (o.mouth==='wavy'?`<path d="M-30 -206 q7.5 -9 15 0 t15 0 t15 0 t15 0" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:(o.mouth==='flat'?`<path d="M-22 -206 H22" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`:`<path d="M-28 -214 Q0 -192 28 -214" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`));
 const pr=o.prop||0;const bl1=Math.abs(Math.cos(pr))*.75+.25;
 const H=(o.hands||[[-170,-120,-150],[170,-120,150]]).map(h=>{const sg=h[0]<0?-1:1;let x=h[0],y=h[1];if(y>-200&&Math.abs(x)<230){x=sg*232;y=-175}return [x,y,sg]});
 const arms=H.map(([x,y,sg])=>{const sx=sg*212,sy=-300;const d=`M${sx} ${sy} Q${(sx+x)/2+sg*26} ${(sy+y)/2+10} ${x} ${y}`;return `<path d="${d}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${bc}" stroke-width="10" stroke-linecap="round"/>`}).join('');
 const hands=H.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="28" fill="${bc}" stroke="${K}" stroke-width="8"/>`).join('');
 return `<g stroke-linejoin="round">${arms}
 <path d="M0 -610 C160 -610 228 -390 228 -210 C222 -70 125 0 0 0 C-125 0 -222 -70 -222 -210 C-228 -390 -160 -610 0 -610Z" fill="${bc}" stroke="${K}" stroke-width="11"/>
 <path d="M-150 -500 Q-175 -430 -180 -370" fill="none" stroke="#FFF" stroke-width="12" stroke-linecap="round" opacity=".35"/>
 <ellipse cx="0" cy="-122" rx="158" ry="118" fill="${bl}"/>
 <ellipse cx="-150" cy="-262" rx="26" ry="18" fill="#FF8FB0" opacity=".7"/><ellipse cx="150" cy="-262" rx="26" ry="18" fill="#FF8FB0" opacity=".7"/>
 ${lens(-ex)}${lens(ex)}<path d="M${-ex+er} ${eyeY-4} Q0 ${eyeY-16} ${ex-er} ${eyeY-4}" fill="none" stroke="${K}" stroke-width="8"/>
 ${pupil(-ex)}${pupil(ex)}${brow(-ex,1)}${brow(ex,-1)}${mouth}
 <path d="M-4 -100 L-42 -122 L-42 -78Z M4 -100 L42 -122 L42 -78Z" fill="#FFD23F" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-100" r="10" fill="#E0A31E" stroke="${K}" stroke-width="5"/>
 <path d="M-138 -585 Q-136 -712 0 -715 Q136 -712 138 -585 Z" fill="${cap}" stroke="${K}" stroke-width="10"/>
 <path d="M-92 -668 Q-70 -694 -36 -700" fill="none" stroke="#BFE0FF" stroke-width="10" stroke-linecap="round"/>
 <path d="M-148 -584 Q0 -598 148 -584" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/>
 <line x1="0" y1="-715" x2="0" y2="-768" stroke="${K}" stroke-width="9"/>
 <g transform="translate(0 -778) rotate(${-10+Math.sin(pr)*4})"><ellipse cx="${-80*bl1}" cy="0" rx="${80*bl1}" ry="9" fill="#E8413C" stroke="${K}" stroke-width="5"/><ellipse cx="${80*bl1}" cy="0" rx="${80*bl1}" ry="9" fill="#FFD23F" stroke="${K}" stroke-width="5"/></g>
 <circle cx="0" cy="-778" r="16" fill="${K}"/><circle cx="0" cy="-778" r="8" fill="#FFD23F"/>
 ${o.sweat?`<path d="M190 -430 q12 22 0 32 q-12 -10 0 -32Z" fill="#8FD3FF" stroke="${K}" stroke-width="4"/>`:''}${hands}</g>`}
function dinoSVG(st){/* Dino — eski tasarım: büyük yuvarlak kafa, iri parlak gözler, açık yeşil burun, sağa kıvrık kuyruk */
 const K=INK,g='#97DC85',gl='#DDF3CC',gm='#B8E8A4',gs='#C9EEB4';const lk=st.look||[0,0];
 const eye=(x)=>st.eyes==='happy'?`<path d="M${x-22} -226 Q${x} -250 ${x+22} -226" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`:
  `<circle cx="${x}" cy="-232" r="33" fill="#FFF" stroke="${K}" stroke-width="8"/><circle cx="${x+lk[0]*.9}" cy="${-226+lk[1]}" r="23" fill="${K}"/><circle cx="${x+lk[0]*.9-8}" cy="${-235+lk[1]}" r="9" fill="#FFF"/><circle cx="${x+lk[0]*.9+8}" cy="${-218+lk[1]}" r="4" fill="#FFF"/>`;
 const mouth=st.mouth==='open'?`<path d="M-20 -170 Q0 -140 20 -170 Z" fill="#C0384A" stroke="${K}" stroke-width="6"/>`:`<path d="M-20 -168 Q0 -152 20 -168" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 const fl=st.flash?`<g transform="translate(46 -120) rotate(-70)"><rect x="-14" y="-10" width="70" height="28" rx="6" fill="#5A6070" stroke="${K}" stroke-width="6"/><rect x="50" y="-16" width="16" height="40" rx="4" fill="#FFE97A" stroke="${K}" stroke-width="6"/></g>`:'';
 const tl=st.tail||0;
 return `<g stroke-linejoin="round" transform="rotate(${st.rot||0} 0 -100)">
 <path d="M50 -60 Q120 -58 150 -${105+tl} Q160 -125 140 -122 Q118 -80 40 -30Z" fill="${g}" stroke="${K}" stroke-width="7"/>
 <ellipse cx="0" cy="-82" rx="80" ry="80" fill="${g}" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-74" rx="52" ry="56" fill="${gl}"/><path d="M-30 -92 H30 M-36 -70 H36 M-30 -48 H30" stroke="#B7DFA3" stroke-width="5" stroke-linecap="round"/>
 <ellipse cx="-74" cy="-100" rx="15" ry="26" fill="${g}" stroke="${K}" stroke-width="6" transform="rotate(${st.arm||0} -74 -118)"/><ellipse cx="74" cy="-100" rx="15" ry="26" fill="${g}" stroke="${K}" stroke-width="6" transform="rotate(${-(st.arm||0)} 74 -118)"/>
 <ellipse cx="-42" cy="-10" rx="38" ry="17" fill="${g}" stroke="${K}" stroke-width="7"/><ellipse cx="42" cy="-10" rx="38" ry="17" fill="${g}" stroke="${K}" stroke-width="7"/>
 <path d="M-56 -4 v-10 M-42 -2 v-10 M-28 -4 v-10 M28 -4 v-10 M42 -2 v-10 M56 -4 v-10" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
 <path d="M-58 -288 q8 -24 22 -4 M-14 -300 q14 -30 28 0 M36 -292 q14 -20 22 4" fill="${gs}" stroke="${K}" stroke-width="6"/>
 <ellipse cx="0" cy="-212" rx="108" ry="92" fill="${g}" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-172" rx="62" ry="38" fill="${gm}"/><circle cx="-12" cy="-186" r="5" fill="${K}"/><circle cx="12" cy="-186" r="5" fill="${K}"/>
 <ellipse cx="-80" cy="-188" rx="18" ry="11" fill="#FF9BB5" opacity=".85"/><ellipse cx="80" cy="-188" rx="18" ry="11" fill="#FF9BB5" opacity=".85"/>
 ${eye(-44)}${eye(44)}${mouth}${fl}</g>`}
function mixC(a,b,k){if(k<=0)return a;if(k>=1)return b;const A=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),Bc=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return '#'+A.map((v,i)=>Math.round(lerp(v,Bc[i],k)).toString(16).padStart(2,'0')).join('')}
function word(x,y,txt,k,col,rot,fs){if(k<0||k>1)return '';const sc=k<.15?back(k/.15):1;const op=k>.8?(1-k)/.2:1;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" opacity="${op}"><text font-size="${fs}" text-anchor="middle" fill="${col}" stroke="${INK}" stroke-width="${fs*.18}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`}
function drawBidik(st){const g=$('slotB');if(!st){g.innerHTML='';return}g.innerHTML=`<g transform="translate(${st.x} ${st.y}) rotate(${st.rot}) scale(${st.s} ${st.s*st.sy})">${st.svg}</g>`}
