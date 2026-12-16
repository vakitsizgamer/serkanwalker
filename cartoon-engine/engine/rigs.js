// Bıdık ve Dino: orijinal rig'ler (CizgiAtolye/motor/src/lib3d.js) birebir; canvas'a canlı çizilir
const INK = '#1B1B1F';
function bidikSVG(st){const K=INK,bc='#B68CF2',bl='#D9C3FF';const o=st;
 const eyeY=-262,ex=58,er=50;const lk=o.look;
 const eye=(x)=>o.eyes==='blink'||o.eyes==='closed'?`<path d="M${x-30} ${eyeY+4} Q${x} ${eyeY+18} ${x+30} ${eyeY+4}" fill="none" stroke="${K}" stroke-width="8"/>`:
  `<circle cx="${x+lk[0]}" cy="${eyeY+lk[1]}" r="${o.wide?12:17}" fill="#3A3A48"/><circle cx="${x+lk[0]+6}" cy="${eyeY+lk[1]-6}" r="5" fill="#FFF"/>`;
 const by=o.brow;const brow=(x,s)=>`<path d="M${x-34} ${eyeY-64+by+(o.worry?s*10:0)} Q${x} ${eyeY-78+by} ${x+34} ${eyeY-64+by-(o.worry?s*10:0)}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`;
 const a=o.amp;const mouth=a>.1?`<ellipse cx="0" cy="${-180+a*6}" rx="${18+a*10}" ry="${8+a*26}" fill="#C0384A" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="${-180+a*20}" rx="${10+a*5}" ry="${3+a*7}" fill="#FF8FA3"/>`:
  (o.mouth==='smile'?`<path d="M-24 -184 Q0 -164 24 -184" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`:(o.mouth==='wavy'?`<path d="M-28 -178 q7 -9 14 0 t14 0 t14 0 t14 0" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M-20 -178 H20" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`));
 const pr=o.prop;const bladeW=Math.abs(Math.cos(pr))*58+6;
 const hands=o.hands.map(h=>`<path d="M${h[2]} -200 Q${(h[2]+h[0])/2} ${(-200+h[1])/2+30} ${h[0]} ${h[1]}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M${h[2]} -200 Q${(h[2]+h[0])/2} ${(-200+h[1])/2+30} ${h[0]} ${h[1]}" fill="none" stroke="${bc}" stroke-width="7" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="22" fill="${bc}" stroke="${K}" stroke-width="7"/>`).join('');
 const handsF=hands+o.hands.map(h=>`<circle cx="${h[0]}" cy="${h[1]}" r="22" fill="${bc}" stroke="${K}" stroke-width="8"/>`).join('');
 return `<g stroke-linejoin="round">${o.front?'':handsF}
 <path d="M0 -470 C120 -470 175 -300 175 -190 C175 -60 100 0 0 0 C-100 0 -175 -60 -175 -190 C-175 -300 -120 -470 0 -470Z" fill="${bc}" stroke="${K}" stroke-width="10"/>
 <ellipse cx="-80" cy="-360" rx="34" ry="52" fill="#FFF" opacity=".28" transform="rotate(20 -80 -360)"/>
 <ellipse cx="0" cy="-120" rx="118" ry="98" fill="${bl}"/>
 <ellipse cx="-118" cy="-200" rx="24" ry="15" fill="#FF9BB5" opacity=".8"/><ellipse cx="118" cy="-200" rx="24" ry="15" fill="#FF9BB5" opacity=".8"/>
 <circle cx="${-ex}" cy="${eyeY}" r="${er}" fill="#FFF" stroke="${K}" stroke-width="9"/><circle cx="${ex}" cy="${eyeY}" r="${er}" fill="#FFF" stroke="${K}" stroke-width="9"/>
 <path d="M${-ex+er-4} ${eyeY-6} Q0 ${eyeY-20} ${ex-er+4} ${eyeY-6}" fill="none" stroke="${K}" stroke-width="7"/>
 ${eye(-ex)}${eye(ex)}${brow(-ex,1)}${brow(ex,-1)}${mouth}
 <path d="M-4 -98 L-44 -120 L-44 -76Z M4 -98 L44 -120 L44 -76Z" fill="#FFD23F" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-98" r="10" fill="#E0A31E" stroke="${K}" stroke-width="5"/>
 <path d="M-128 -400 Q-118 -505 0 -510 Q120 -505 132 -398 Z" fill="#3B7FE0" stroke="${K}" stroke-width="9"/>
 <path d="M60 -408 Q160 -420 205 -392 Q150 -380 70 -386Z" fill="#2F66C0" stroke="${K}" stroke-width="8"/>
 <line x1="0" y1="-510" x2="0" y2="-548" stroke="${K}" stroke-width="8"/>
 <ellipse cx="0" cy="-552" rx="${bladeW}" ry="11" fill="#FFD23F" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-552" r="8" fill="#E0566A" stroke="${K}" stroke-width="4"/>
 ${o.sweat?`<path d="M150 -330 q12 22 0 32 q-12 -10 0 -32Z" fill="#8FD3FF" stroke="${K}" stroke-width="4"/>`:''}${o.front?handsF:''}</g>`}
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
// --- küçük SVG→canvas çizici (path/ellipse/circle/line/rect/g transform, fill/stroke/opacity)
const _svgCache = new Map();
function _svgParse(str) {
  let d = _svgCache.get(str); if (d) return d;
  d = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${str}</svg>`, 'image/svg+xml').documentElement;
  if (_svgCache.size > 400) _svgCache.clear(); _svgCache.set(str, d); return d;
}
function _svgTf(tf) {
  const re = /(translate|rotate|scale)\(([^)]*)\)/g; let m;
  while ((m = re.exec(tf))) { const a = m[2].split(/[\s,]+/).filter(Boolean).map(Number);
    if (m[1] === 'translate') X.translate(a[0], a[1] || 0);
    else if (m[1] === 'scale') X.scale(a[0], a.length > 1 ? a[1] : a[0]);
    else { if (a.length > 1) X.translate(a[1], a[2]); X.rotate(a[0] * Math.PI / 180); if (a.length > 1) X.translate(-a[1], -a[2]); } }
}
function _svgNode(n, inh) {
  if (n.nodeType !== 1) return;
  const at = k => n.getAttribute(k);
  const st = Object.assign({}, inh);
  for (const k of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin']) if (at(k) != null) st[k] = at(k);
  X.save(); if (at('opacity') != null) X.globalAlpha *= +at('opacity'); if (at('transform')) _svgTf(at('transform'));
  const tag = n.tagName; let p = null;
  if (tag === 'g' || tag === 'svg') { for (const c of n.childNodes) _svgNode(c, st); }
  else if (tag === 'path') p = new Path2D(at('d'));
  else if (tag === 'ellipse' || tag === 'circle') { p = new Path2D(); const rx = +(at('rx') ?? at('r')), ry = +(at('ry') ?? at('r')); p.ellipse(+at('cx') || 0, +at('cy') || 0, Math.abs(rx), Math.abs(ry), 0, 0, TAU); }
  else if (tag === 'line') { p = new Path2D(); p.moveTo(+at('x1'), +at('y1')); p.lineTo(+at('x2'), +at('y2')); }
  else if (tag === 'rect') { p = new Path2D(); p.roundRect(+at('x') || 0, +at('y') || 0, +at('width'), +at('height'), +(at('rx') || 0)); }
  if (p) {
    const f = st.fill == null ? '#000' : st.fill;
    if (f !== 'none' && tag !== 'line') { X.fillStyle = f; X.fill(p); }
    if (st.stroke && st.stroke !== 'none') { X.strokeStyle = st.stroke; X.lineWidth = +(st['stroke-width'] || 1); X.lineCap = st['stroke-linecap'] || 'butt'; X.lineJoin = st['stroke-linejoin'] || 'miter'; X.stroke(p); }
  }
  X.restore();
}
function drawSVG(str, x, y, s = 1, rot = 0, sx = 1, sy = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * sx, s * sy); _svgNode(_svgParse(str), {}); X.restore(); }
