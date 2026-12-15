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
function bidikSVG(st){/* Bıdık v2 (karakterler_referans.png): lila yumurta, ince gözlük, küçük pervaneli şapka, arkadan çıkan ince kollar */
 const K=INK,bc='#B48CFF',bl='#D9C4FF',cap='#3F8FE0',capD='#2F6FC4';const o=st;
 const eyeY=-307,ex=63,er=60,lk=o.look;
 const pupil=(x)=>o.eyes==='blink'||o.eyes==='closed'?`<path d="M${x-26} ${eyeY+6} Q${x} ${eyeY+20} ${x+26} ${eyeY+6}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:
  `<circle cx="${x+lk[0]*1.1}" cy="${eyeY+lk[1]}" r="${o.wide?13:19}" fill="#3A3A48"/><circle cx="${x+lk[0]*1.1+6}" cy="${eyeY+lk[1]-6}" r="${o.wide?4:6}" fill="#FFF"/>`;
 const by=o.brow||0;const brow=(x,sg)=>`<path d="M${x-40} ${eyeY-72+by+(o.worry?sg*10:0)} Q${x} ${eyeY-86+by} ${x+40} ${eyeY-72+by-(o.worry?sg*10:0)}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 const a=o.amp||0;const mouth=a>.1?`<ellipse cx="0" cy="${-208+a*6}" rx="${16+a*10}" ry="${7+a*22}" fill="#C0384A" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="${-206+a*18}" rx="${9+a*5}" ry="${3+a*6}" fill="#FF8FA3"/>`:
  (o.mouth==='wavy'?`<path d="M-26 -208 q6.5 -8 13 0 t13 0 t13 0 t13 0" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`:(o.mouth==='flat'?`<path d="M-20 -210 H20" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M-28 -216 Q0 -196 28 -216" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`));
 const bladeW=Math.abs(Math.cos(o.prop||0))*30+5;
 const H=(o.hands||[[-170,-120,-150],[170,-120,150]]).map(h=>{const sg=h[0]<0?-1:1;let x=h[0],y=h[1];if(y>-170&&Math.abs(x)<200){x=sg*193;y=-140}return [x,y,sg]});
 const arms=H.map(([x,y,sg])=>{const sx=sg*196,sy=-262;const d=`M${sx} ${sy} Q${(sx+x)/2+sg*14} ${(sy+y)/2} ${x} ${y}`;return `<path d="${d}" fill="none" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${bc}" stroke-width="7" stroke-linecap="round"/>`}).join('');
 const hands=H.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="27" fill="${bc}" stroke="${K}" stroke-width="7"/>`).join('');
 return `<g stroke-linejoin="round">
 <path d="M0 -565 C140 -565 205 -335 205 -190 C205 -60 115 0 0 0 C-115 0 -205 -60 -205 -190 C-205 -335 -140 -565 0 -565Z" fill="${bc}" stroke="${K}" stroke-width="9"/>
 <ellipse cx="-92" cy="-410" rx="34" ry="62" fill="#FFF" opacity=".25" transform="rotate(18 -92 -410)"/>${arms}
 <ellipse cx="0" cy="-128" rx="138" ry="110" fill="${bl}"/>
 <ellipse cx="-133" cy="-236" rx="28" ry="17" fill="#FF9BB5" opacity=".75"/><ellipse cx="133" cy="-236" rx="28" ry="17" fill="#FF9BB5" opacity=".75"/>
 <circle cx="${-ex}" cy="${eyeY}" r="${er}" fill="#E6E6EE" stroke="${K}" stroke-width="7"/><circle cx="${ex}" cy="${eyeY}" r="${er}" fill="#E6E6EE" stroke="${K}" stroke-width="7"/>
 <path d="M-4 ${eyeY-4} Q0 ${eyeY-10} 4 ${eyeY-4}" fill="none" stroke="${K}" stroke-width="6"/>
 ${pupil(-ex)}${pupil(ex)}${brow(-ex,1)}${brow(ex,-1)}${mouth}
 <path d="M-4 -118 L-48 -142 L-48 -94Z M4 -118 L48 -142 L48 -94Z" fill="#FFD23F" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-118" r="10" fill="#E0A31E" stroke="${K}" stroke-width="5"/>
 <path d="M-152 -470 Q-150 -592 0 -594 Q150 -592 154 -470 Z" fill="${cap}" stroke="${K}" stroke-width="8"/>
 <path d="M68 -480 Q170 -490 238 -464 Q165 -446 76 -452 Z" fill="${capD}" stroke="${K}" stroke-width="7"/>
 <line x1="0" y1="-594" x2="0" y2="-628" stroke="${K}" stroke-width="7"/>
 <ellipse cx="0" cy="-636" rx="${bladeW}" ry="8" fill="#FFD23F" stroke="${K}" stroke-width="5"/><circle cx="0" cy="-636" r="7" fill="#E0566A" stroke="${K}" stroke-width="4"/>
 ${o.sweat?`<path d="M178 -380 q12 22 0 32 q-12 -10 0 -32Z" fill="#8FD3FF" stroke="${K}" stroke-width="4"/>`:''}${hands}</g>`}
function dinoSVG(st){const K=INK,g='#8ED67A',gl='#CFEFB8',gs='#C6EFA6';
 const eye=(x)=>st.eyes==='happy'?`<path d="M${x-18} -226 Q${x} -246 ${x+18} -226" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:`<circle cx="${x}" cy="-228" r="26" fill="#FFF" stroke="${K}" stroke-width="6"/><circle cx="${x+st.look[0]}" cy="${-226+st.look[1]}" r="15" fill="${K}"/><circle cx="${x+st.look[0]+5}" cy="${-232+st.look[1]}" r="6" fill="#FFF"/>`;
 const mouth=st.mouth==='open'?`<path d="M-22 -172 Q0 -140 22 -172 Z" fill="#C0384A" stroke="${K}" stroke-width="6"/>`:`<path d="M-18 -170 Q0 -156 18 -170" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 const fl=st.flash?`<g transform="translate(46 -120) rotate(-70)"><rect x="-14" y="-10" width="70" height="28" rx="6" fill="#5A6070" stroke="${K}" stroke-width="6"/><rect x="50" y="-16" width="16" height="40" rx="4" fill="#FFE97A" stroke="${K}" stroke-width="6"/></g>`:'';
 return `<g stroke-linejoin="round" transform="rotate(${st.rot} 0 -100)">
 <path d="M-50 -70 Q-120 -60 -170 -${110+st.tail} Q-130 -50 -40 -30Z" fill="${g}" stroke="${K}" stroke-width="7"/>
 <ellipse cx="-38" cy="-12" rx="32" ry="15" fill="${g}" stroke="${K}" stroke-width="7"/><ellipse cx="38" cy="-12" rx="32" ry="15" fill="${g}" stroke="${K}" stroke-width="7"/>
 <ellipse cx="0" cy="-95" rx="74" ry="84" fill="${g}" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-88" rx="46" ry="60" fill="${gl}"/><path d="M-34 -110 H34 M-40 -86 H40 M-34 -62 H34" stroke="#A9D98F" stroke-width="5"/>
 <ellipse cx="-70" cy="-112" rx="14" ry="26" fill="${g}" stroke="${K}" stroke-width="6" transform="rotate(${st.arm} -70 -112)"/><ellipse cx="70" cy="-112" rx="14" ry="26" fill="${g}" stroke="${K}" stroke-width="6" transform="rotate(${-st.arm} 70 -112)"/>
 <path d="M-36 -282 L-28 -312 L-14 -290Z M-10 -292 L0 -324 L12 -292Z M16 -290 L30 -312 L38 -282Z" fill="${gs}" stroke="${K}" stroke-width="6"/>
 <ellipse cx="0" cy="-215" rx="92" ry="80" fill="${g}" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-174" rx="54" ry="32" fill="#A5E08F"/><circle cx="-12" cy="-184" r="4" fill="${K}"/><circle cx="12" cy="-184" r="4" fill="${K}"/>
 <ellipse cx="-62" cy="-190" rx="15" ry="10" fill="#FF9BB5" opacity=".8"/><ellipse cx="62" cy="-190" rx="15" ry="10" fill="#FF9BB5" opacity=".8"/>
 ${eye(-36)}${eye(36)}${mouth}${fl}</g>`}
function mixC(a,b,k){if(k<=0)return a;if(k>=1)return b;const A=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),Bc=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return '#'+A.map((v,i)=>Math.round(lerp(v,Bc[i],k)).toString(16).padStart(2,'0')).join('')}
function word(x,y,txt,k,col,rot,fs){if(k<0||k>1)return '';const sc=k<.15?back(k/.15):1;const op=k>.8?(1-k)/.2:1;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" opacity="${op}"><text font-size="${fs}" text-anchor="middle" fill="${col}" stroke="${INK}" stroke-width="${fs*.18}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`}
function drawBidik(st){const g=$('slotB');if(!st){g.innerHTML='';return}g.innerHTML=`<g transform="translate(${st.x} ${st.y}) rotate(${st.rot}) scale(${st.s} ${st.s*st.sy})">${st.svg}</g>`}
