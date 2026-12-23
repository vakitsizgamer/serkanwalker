'use strict';
// ---------------------------------------------------------------------------
// heroes.js — "Super Squad" (episode 30+): night-city rooftop and three original hero characters, lane 1600. Prefix hq. Needs space.js (floor grid helpers).
//   SPEC.volt (speed), SPEC.mochi (strength), SPEC.bloop (bubbles): normal rig characters, use track('volt', …)
//   hqSuit(id, s, t, o)        puts cape, mask, hat and emblem on an evaluated state (o.k 0..1 cape size, o.bad = Grim's colours)
//   hqRoof(c, t, o)            sky, moon, skyline, props, parapet, floor.  o = { slice: 0..1 moon cut, hole: bool, giant: fn drawn behind the parapet, beam: 0..1 }
//   hqMoon(c) → world [x, y]   hqTower(x, ang, cut, t, patched)   hqStar(x, y, r, t)   hqShard(x, y, s, t, k)   hqMeteor hqShell hqLaser hqWater hqBubble
// ---------------------------------------------------------------------------
Object.assign(SPEC, {
  volt: { R: 92, body: ['#d8f6ff', '#3fb8ff', '#1478e0', '#0a3f9a'], lid: '#2a9cf0', rim: 'rgba(200,250,255,.8)', hand: ['#fff6a0', '#ffc81e'], foot: ['#ffd23f', '#f08a1a'], cheek: 'rgba(255,120,160,.45)', eyeRx: 0.25, eyeRy: 0.31, eyeX: 0.33, eyeY: -0.1, iris: '#1a3a8a', brow: '#0a2a6a', browW: 0.06, mouthY: 0.36 },
  mochi: { R: 150, body: ['#ffffff', '#ffc4de', '#ff8fc0', '#d8588f'], lid: '#ffa8cc', rim: 'rgba(255,255,255,.8)', hand: ['#ffffff', '#ffa8cc'], foot: ['#b07cff', '#6a35d0'], cheek: 'rgba(255,70,120,.5)', eyeRx: 0.19, eyeRy: 0.24, eyeX: 0.3, eyeY: -0.08, iris: '#5a1a5a', brow: '#a03a70', browW: 0.05, mouthY: 0.32 },
  bloop: { R: 92, body: ['#eafff6', '#7ff2c8', '#2cc79a', '#0f7a68'], lid: '#4fdcb0', rim: 'rgba(230,255,245,.8)', hand: ['#ffd9a0', '#ff8a3d'], foot: ['#ff9a4a', '#d8501a'], cheek: 'rgba(255,120,120,.5)', eyeRx: 0.26, eyeRy: 0.32, eyeX: 0.33, eyeY: -0.08, iris: '#0a5a4a', brow: '#0f6a58', browW: 0.055, mouthY: 0.38 },
});
SPEC.giant = SPEC.grim;
Object.assign(PROFILES, { mochi: Object.assign({}, PROFILES._, { heavy: true }) });
const HQ_DULL = {};   // drained versions of the heroes (grey)
for (const id of ['volt', 'mochi', 'bloop']) HQ_DULL[id] = Object.assign({}, SPEC[id], { body: ['#f4f4fa', '#b4b6c8', '#84879e', '#54576c'], lid: '#9a9db2', hand: ['#e6e6f0', '#9a9db2'], foot: ['#8a8da2', '#5a5d72'], cheek: null });
const HQ = { wallTop: 1290, wallBot: SP.horizon + (SP.ground - SP.horizon) * SP.f0, colors: ['#ff9a56', '#e2603c'] };
window.FLOOR_MODEL = Object.assign({}, window.FLOOR_MODEL, { colors: HQ.colors });
// ---- costumes
const _hqFace = drawFace;
drawFace = function (id, sp, s, ex, R, fx, fy, t) {
  if (s.mask) { X.save(); X.translate(fx * R * 0.34, fy * R * 0.25 + sp.eyeY * R); X.beginPath(); X.moveTo(-R * 0.86, -R * 0.2); X.quadraticCurveTo(-R * 0.4, -R * 0.46, 0, -R * 0.24); X.quadraticCurveTo(R * 0.4, -R * 0.46, R * 0.86, -R * 0.2); X.quadraticCurveTo(R * 0.72, R * 0.4, R * 0.3, R * 0.38); X.quadraticCurveTo(R * 0.08, R * 0.34, 0, R * 0.16); X.quadraticCurveTo(-R * 0.08, R * 0.34, -R * 0.3, R * 0.38); X.quadraticCurveTo(-R * 0.72, R * 0.4, -R * 0.86, -R * 0.2); X.closePath(); sty(s.mask, 6); X.fill(); X.stroke(); X.restore(); }
  _hqFace(id, sp, s, ex, R, fx, fy, t);
};
function hqCape(R, s, t, col, col2, k = 1) {
  const sw = clamp(-(s.vx || 0) * 0.0011, -1.1, 1.1) + 0.06 * Math.sin(t * 5), up = clamp((s.vy || 0) * 0.0009, -0.35, 1.3), y1 = R * (0.98 - up * 1.3) * k, w = (d, i) => Math.sin(t * 9 + i * 1.7 + d) * R * 0.06;
  X.beginPath(); X.moveTo(-R * 0.55, -R * 0.72); X.quadraticCurveTo(-R * (1.25 - sw * 0.3) * k, -R * 0.1, -R * (1.32 - sw) * k, y1 + w(0, 0));
  for (let i = 1; i <= 4; i++) { const x = lerp(-R * (1.32 - sw), R * (1.32 + sw), i / 4) * k; X.quadraticCurveTo(x - R * 0.33 * k, y1 + R * 0.2 + w(1, i), x, y1 + w(0, i)); }
  X.quadraticCurveTo(R * (1.25 + sw * 0.3) * k, -R * 0.1, R * 0.55, -R * 0.72); X.closePath(); sty(lgrad(0, -R, 0, R * 1.2, [col, col2]), 7); X.fill(); X.stroke();
}
function hqSuit(id, s, t, o = {}) {
  if (!s || s.hidden) return s; const k = o.k == null ? 1 : o.k; if (k <= 0.03) return s;
  const S = { pip: ['#2ec8e8', '#1468c8', '#7a3af0'], grim: ['#a048ff', '#4a1290', '#ffd23f'], volt: ['#ffe14a', '#ff8a1a', '#ffd21e'], mochi: ['#a070ff', '#5a28c8', '#8a4af0'], bloop: ['#ffb04a', '#f0601a', '#ff8a2a'] }[id].slice(); if (o.dull) { S[0] = '#8a8da6'; S[1] = '#5a5d74'; S[2] = '#6e7188'; }
  s.mask = k > 0.5 ? S[2] : null; const pb = s.behind; s.behind = R => { hqCape(R, s, t, S[0], S[1], k); if (id === 'volt' && !o.dull) for (const d of [-1, 1]) { X.save(); X.scale(d, 1); poly([R * 0.72, -R * 0.62, R * 1.42, -R * 1.08, R * 1.16, -R * 0.68, R * 1.5, -R * 0.62, R * 0.92, -R * 0.24], '#ffe14a', 6); X.restore(); } if (pb) pb(R); };
  s.front = (R) => { const em = R * 0.2; X.save(); X.translate((s.faceX || 0) * R * 0.3, R * 0.76);
    if (id === 'volt') poly([-em * 0.1, -em, em * 0.7, -em, em * 0.2, -em * 0.2, em * 0.8, -em * 0.2, -em * 0.4, em, -em * 0.05, em * 0.1, -em * 0.6, em * 0.1], o.dull ? '#c8cada' : '#ffe14a', 4);
    else if (id === 'mochi') { X.scale(R / 95 * 0.62, R / 95 * 0.62); heart(0, 0, 1, o.dull ? '#c8cada' : '#ff4a8a'); }
    else if (id === 'bloop') { circ(0, 0, em * 0.7, o.dull ? '#c8cada' : '#c8f4ff', 4); circ(-em * 0.2, -em * 0.2, em * 0.2, '#ffffff', 0); }
    else if (!o.noStar) star(0, 0, em * (1 + 0.12 * Math.sin(t * 8)), id === 'grim' ? '#ff5a6a' : '#fff36a', 4, 0);
    X.restore();
    if (id === 'mochi') { X.save(); X.translate(0, -R * 0.98); for (const d of [-1, 1]) { X.save(); X.scale(d, 1); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(R * 0.2, -R * 0.36, R * 0.46, -R * 0.22); X.quadraticCurveTo(R * 0.52, R * 0.06, R * 0.4, R * 0.16); X.quadraticCurveTo(R * 0.2, R * 0.16, 0, 0); X.closePath(); sty(S[2], 6); X.fill(); X.stroke(); X.restore(); } circ(0, 0, R * 0.11, S[0], 6); X.restore(); }
    if (id === 'bloop') { X.beginPath(); X.arc(0, 0, R * 1.03, Math.PI * 1.17, Math.PI * 1.83); X.quadraticCurveTo(0, -R * 0.36, -Math.cos(Math.PI * 0.17) * R * 1.03, -Math.sin(Math.PI * 0.17) * R * 1.03); X.closePath(); sty(S[2], 6); X.fill(); X.stroke(); poly([-R * 0.12, -R * 0.98, R * 0.02, -R * 1.5, R * 0.3, -R * 0.94], S[0], 6); }
    if (id === 'volt') { X.beginPath(); X.arc(0, 0, R * 1.03, Math.PI * 1.2, Math.PI * 1.8); X.quadraticCurveTo(0, -R * 0.46, -Math.cos(Math.PI * 0.2) * R * 1.03, -Math.sin(Math.PI * 0.2) * R * 1.03); X.closePath(); sty(o.dull ? '#6e7188' : '#1454c8', 6); X.fill(); X.stroke(); circ(0, -R * 0.82, R * 0.1, S[0], 4); }
  };
  return s;
}
// ---- sky and city
const HQ_MOON = { x: 330, y: 720, r: 118, f: 0.06 };
const hqMoon = c => [HQ_MOON.x + c.x * (1 - HQ_MOON.f), HQ_MOON.y + (c.y - 1150) * (1 - HQ_MOON.f)];
function hqBlock(x, w, top, base, col, side, seed, t, lit) {
  X.fillStyle = col; X.fillRect(x, top, w, base - top); X.fillStyle = side; X.fillRect(x + w * 0.8, top, w * 0.2, base - top); X.lineWidth = 5; X.strokeStyle = '#1c0f48'; X.strokeRect(x, top, w, base - top);
  const R = rng(seed * 97 + 13), nx = Math.max(2, Math.floor(w / 44)), dx = w / nx; for (let j = 0; top + 34 + j * 52 < base - 20; j++) for (let i = 0; i < nx; i++) { const on = R() < lit, c2 = R(); X.fillStyle = on ? (c2 < 0.6 ? '#ffe27a' : c2 < 0.8 ? '#ff9ad0' : '#8af0ff') : 'rgba(20,8,60,.45)'; X.fillRect(x + i * dx + dx * 0.24, top + 30 + j * 52, dx * 0.52, 28); }
}
function hqSkyline(c, t, f, base, seed, cols, hmin, hmax, wmin, wmax, lit) {
  spPar(c, t, f, () => { const R = rng(seed), span = 2600; let x = -900; const lo = c.x * f - 800, hi = c.x * f + 800; for (let i = 0; x < span; i++) { const w = wmin + R() * (wmax - wmin), h = hmin + R() * (hmax - hmin), k = Math.floor(R() * cols.length), top = R(); if (x + w > lo && x < hi) { const y = base - h;
    if (top < 0.25) poly([x + w * 0.1, y, x + w * 0.5, y - 90, x + w * 0.9, y], cols[k][1], 5); else if (top < 0.5) { line(x + w / 2, y, x + w / 2, y - 110, '#1c0f48', 9); circ(x + w / 2, y - 112, 9, Math.sin(t * 4 + i) > 0 ? '#ff5a6a' : '#7a2040', 4); } else if (top < 0.75) { X.beginPath(); X.arc(x + w / 2, y, w * 0.36, Math.PI, 0); sty(cols[k][1], 5); X.fill(); X.stroke(); } else rr(x + w * 0.2, y - 42, w * 0.6, 46, 6, cols[k][1], 5);
    hqBlock(x, w, y, base, cols[k][0], cols[k][1], seed + i, t, lit); } x += w + 6; } });
}
function hqSky(c, t, o) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = lgrad(0, 0, 0, H * 0.75, ['#1b1064', '#5a1f9c', '#c8388e', '#ff8a5a']); X.fillRect(0, 0, W, H);
  spPar(c, t, 0.06, () => { const R = rng(5); for (let i = 0; i < 90; i++) { const x = -700 + R() * 1500, y = 260 + R() * 700; circ(x, y, (1.5 + R() * 3.5) * (0.75 + 0.3 * Math.sin(t * 3 + i)), i % 4 ? '#ffffff' : '#ffe98a', 0); }
    const { x, y, r } = HQ_MOON, k = o.slice || 0; glowDot(x, y, 330, '#fff2b0', 0.55);
    const face = () => { circ(x, y, r, rgrad(x, y, r, ['#fffdf0', '#ffeaa0', '#f0c060']), 7); for (const [a, b, q] of [[-40, -30, 22], [34, 26, 28], [-18, 50, 15], [56, -44, 13], [-70, 22, 12]]) circ(x + a, y + b, q, 'rgba(214,160,70,.5)', 0); };
    if (k <= 0) face(); else { const cut = x + 5; X.save(); X.beginPath(); X.moveTo(cut - 190, y - 300); X.lineTo(cut - 40, y - 300); X.quadraticCurveTo(cut + 60, y, cut - 40, y + 300); X.lineTo(cut - 190, y + 300); X.closePath(); X.clip(); face(); X.restore(); X.save(); X.beginPath(); X.arc(x, y, r, 0, TAU); X.clip(); X.beginPath(); X.moveTo(cut - 40, y - 300); X.quadraticCurveTo(cut + 60, y, cut - 40, y + 300); X.lineWidth = 9; X.strokeStyle = k < 1 ? '#ff6a4a' : OL; X.stroke(); X.restore();
      if (k < 1) { X.save(); X.translate(120 * k, 900 * k * k); X.translate(x, y); X.rotate(k * 1.6); X.translate(-x, -y); X.beginPath(); X.moveTo(cut - 40, y - 300); X.quadraticCurveTo(cut + 60, y, cut - 40, y + 300); X.lineTo(cut + 300, y + 300); X.lineTo(cut + 300, y - 300); X.closePath(); X.clip(); face(); X.restore(); } } });
  spPar(c, t, 0.1, () => { for (const [x, y, s] of [[-330, 700, 1], [560, 930, 1.2], [40, 1010, 0.9], [900, 640, 1]]) { const q = x + 30 * Math.sin(t * 0.2 + x); withAlpha(0.6, () => { for (const [a, b, r] of [[-70, 0, 44], [-20, -26, 60], [50, -8, 50], [100, 8, 34]]) ell(q + a * s, y + b * s, r * s * 1.2, r * s * 0.7, '#ff9ac8', 0); }); } });
  hqSkyline(c, t, 0.16, 1420, 21, [['#5a2a9e', '#46208a'], ['#6a32b0', '#50249a'], ['#7a3ab8', '#5c2aa0']], 250, 620, 90, 170, 0.4);
  if (o.beam) { const b = o.beam; spPar(c, t, 0.35, () => { const x0 = 110, y0 = 1060, a = -1.15 + 0.1 * Math.sin(t * 0.9), L = 640; withAlpha(0.36 * b, () => poly([x0, y0, x0 + Math.cos(a - 0.1) * L, y0 + Math.sin(a - 0.1) * L, x0 + Math.cos(a + 0.1) * L, y0 + Math.sin(a + 0.1) * L], '#fff6b0', 0)); withAlpha(0.9 * b, () => { const q = [x0 + Math.cos(a) * L, y0 + Math.sin(a) * L]; circ(q[0], q[1], 86, 'rgba(255,246,176,.75)', 0); star(q[0], q[1], 60, '#ff9a2a', 0, 0); }); }); }
  hqSkyline(c, t, 0.36, 1460, 44, [['#2f58d8', '#2040b0'], ['#8a34c8', '#6a22a4'], ['#1f8fc0', '#146c9c'], ['#d83a8a', '#a82470']], 160, 440, 120, 230, 0.55);
}
function hqCupcake(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); poly([-60, 10, 60, 10, 42, 90, -42, 90], '#4cc9f0', 6); for (let i = -2; i <= 2; i++) line(i * 22, 14, i * 16, 86, '#1f8fc0', 6); circ(-34, 0, 34, '#ff8ac4', 6); circ(34, 0, 34, '#ff8ac4', 6); circ(0, -28, 44, '#ff8ac4', 6); ell(0, 0, 50, 24, '#ff8ac4', 0); circ(0, -80, 17, '#ff3a4a', 5); for (const [a, b, q] of [[-26, -18, '#fff'], [18, -44, '#ffe14a'], [36, 0, '#fff'], [-6, -10, '#5ddc5a']]) rr(a - 8, b - 3, 16, 7, 3, q, 0); X.restore(); }
function hqProps(c, t, o) {   // things standing behind the parapet, wall-plane coordinates
  const near = x => Math.abs(x - c.x * SP.f0) < 900, wt = HQ.wallTop;
  if (near(420)) { // squad headquarters dome with the star lamp
    rr(230, 1010, 380, 290, 16, '#23b8c4', 8); for (let i = 0; i < 5; i++) rr(250 + i * 72, 1040, 52, 60, 10, i % 2 ? '#ffe27a' : '#c8f8ff', 6); X.beginPath(); X.arc(420, 1010, 170, Math.PI, 0); X.closePath(); sty(lgrad(0, 830, 0, 1010, ['#ff6aa8', '#c8307a']), 8); X.fill(); X.stroke(); star(420, 935, 56, '#ffe14a', 7, 0); rr(210, 1000, 420, 26, 10, '#ffd23f', 7); }
  if (near(150)) { X.save(); X.translate(140, wt); line(-40, 0, 0, -420, OL, 18); line(40, 0, 0, -420, OL, 18); line(-40, 0, 0, -420, '#ff6a4a', 9); line(40, 0, 0, -420, '#ff6a4a', 9); for (let i = 1; i < 6; i++) line(-40 + i * 6.7, -i * 70, 40 - i * 6.7, -i * 70, '#ffd9c0', 8); circ(0, -430, 18, Math.sin(t * 6) > 0 ? '#ff3a4a' : '#7a1a2a', 6); X.restore(); }
  if (near(990)) { // cupcake billboard
    for (const x of [850, 1130]) { line(x, wt, x, 1080, OL, 26); line(x, wt, x, 1080, '#8a9ad8', 14); } rr(780, 800, 420, 300, 18, '#ffd23f', 9); rr(800, 820, 380, 260, 10, lgrad(0, 820, 0, 1080, ['#ff7a4a', '#ffc23f']), 6); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * 0.2; X.save(); X.beginPath(); X.rect(803, 823, 374, 254); X.clip(); withAlpha(0.35, () => poly([990, 950, 990 + Math.cos(a) * 320, 950 + Math.sin(a) * 320, 990 + Math.cos(a + 0.3) * 320, 950 + Math.sin(a + 0.3) * 320], '#fff6b0', 0)); X.restore(); }
    hqCupcake(990, 950, 1.15); for (let i = 0; i < 14; i++) circ(795 + i * 30, 800, 9, (i + Math.floor(t * 6)) % 3 ? '#fff6c0' : '#ff5a8a', 4); for (let i = 0; i < 14; i++) circ(795 + i * 30, 1100, 9, (i + Math.floor(t * 6)) % 3 ? '#fff6c0' : '#ff5a8a', 4);
    if (o.hole) { X.save(); X.translate(...(o.holeAt || [990, 950])); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.3; line(Math.cos(a) * 80, Math.sin(a) * 80, Math.cos(a + 0.12) * 135, Math.sin(a + 0.12) * 125, OL, 6); } for (const d of [-1, 1]) { X.save(); X.rotate(d * 0.6); poly([-16, -76, 0, -122, 16, -76], '#5a1f9c', 7); X.restore(); circ(d * 94, 22, 19, '#5a1f9c', 7); } circ(0, 0, 84, '#5a1f9c', 8); circ(0, 0, 79, lgrad(0, -80, 0, 80, ['#3a1884', '#a02c90']), 0); for (const [a, b] of [[-30, -20], [26, 12], [6, -46]]) circ(a, b, 4, '#ffffff', 0); X.restore(); } }
  if (near(1620)) { // air-conditioning units and vents
    rr(1460, 1150, 190, 150, 12, '#9ad8e8', 7); circ(1555, 1222, 54, '#2a5a8a', 6); X.save(); X.translate(1555, 1222); X.rotate(t * 9); for (let i = 0; i < 4; i++) { X.rotate(TAU / 4); ell(24, 0, 24, 11, '#e8f8ff', 4); } X.restore(); rr(1680, 1190, 130, 110, 12, '#ffb04a', 7); for (let i = 0; i < 4; i++) line(1696, 1212 + i * 22, 1794, 1212 + i * 22, '#a85a10', 7); rr(1720, 1080, 50, 112, 8, '#c8d4ff', 7); X.beginPath(); X.arc(1745, 1080, 44, Math.PI, 0); X.closePath(); sty('#ff5a8a', 7); X.fill(); X.stroke(); }
  if (near(2050)) { line(1860, wt, 1860, 990, OL, 18); line(2260, wt, 2260, 990, OL, 18); line(1860, wt, 1860, 990, '#ffd23f', 9); line(2260, wt, 2260, 990, '#ffd23f', 9); X.beginPath(); X.moveTo(1860, 1000); X.quadraticCurveTo(2060, 1050, 2260, 1000); X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.stroke(); [['#ff5a6a', 1910], ['#ffe14a', 2010], ['#4cc9f0', 2110], ['#5ddc5a', 2200]].forEach(([q, x], i) => { const s = 12 * Math.sin(t * 2.4 + i); poly([x - 30, 1022, x + 30, 1022, x + 46 + s, 1150, x + s, 1134, x - 46 + s, 1150], q, 6); }); }
  // string lights on poles
  for (let i = Math.floor((c.x * SP.f0 - 800) / 420); i * 420 < c.x * SP.f0 + 800; i++) { const x = i * 420; line(x, wt, x, 1140, OL, 16); line(x, wt, x, 1140, '#5ddcc0', 8); X.beginPath(); X.moveTo(x, 1146); X.quadraticCurveTo(x + 210, 1256, x + 420, 1146); X.strokeStyle = '#2a1060'; X.lineWidth = 6; X.stroke(); for (let j = 1; j < 9; j++) { const k = j / 9, y = 1146 + 2 * k * (1 - k) * 110, q = ['#ffe14a', '#ff6ab0', '#6ae8ff', '#8af07a'][(j + i * 3 & 3)]; circ(x + 420 * k, y + 15, 12, q, 4); glowDot(x + 420 * k, y + 15, 34, q, 0.35 + 0.2 * Math.sin(t * 4 + j)); } }
}
function hqParapet(c, t) {
  const wt = HQ.wallTop, wb = HQ.wallBot, x0 = c.x * SP.f0 - 900, x1 = x0 + 1800; X.fillStyle = '#1f9fb0'; X.fillRect(x0, wt, x1 - x0, wb - wt);
  for (let r = 0; r < 4; r++) for (let i = Math.floor(x0 / 110) - 1; i * 110 < x1; i++) { const h = (wb - wt - 60) / 4; rr(i * 110 + (r % 2 ? 55 : 0) + 4, wt + 34 + r * h, 102, h - 7, 7, ['#2ab8c4', '#23a8ba', '#34c8cc'][((i * 7 + r * 5) % 3 + 3) % 3], 0); }
  X.fillStyle = '#7a35d8'; X.fillRect(x0, wb - 34, x1 - x0, 34); line(x0, wb - 34, x1, wb - 34, OL, 6); line(x0, wb, x1, wb, OL, 8);
  for (let i = Math.floor(x0 / 600) - 1; i * 600 < x1 + 200; i++) { const x = i * 600; star(x + 140, wt + 110, 44, '#ffe14a', 6, 0.1); rr(x + 330, wt + 66, 120, 92, 10, '#5a3ac0', 6); for (let j = 0; j < 4; j++) line(x + 344, wt + 84 + j * 19, x + 436, wt + 84 + j * 19, '#b8a0ff', 6); }
  rr(x0 - 20, wt - 16, x1 - x0 + 40, 42, 8, '#ffd23f', 7); for (let i = Math.floor(x0 / 90); i * 90 < x1; i++) line(i * 90, wt - 10, i * 90, wt + 20, '#e89a1a', 5);
  for (let i = Math.floor(x0 / 480) - 1; i * 480 < x1 + 200; i++) { const x = i * 480 + 250; rr(x - 80, wt - 52, 160, 42, 8, '#ff6a4a', 6); for (let j = 0; j < 6; j++) { const fx = x - 64 + j * 26, s = 4 * Math.sin(t * 2 + j + i); line(fx, wt - 50, fx + s, wt - 80, '#3ab04a', 7); circ(fx + s, wt - 86, 13, ['#ff8ae0', '#ffe14a', '#ffffff'][(j + i * 2 + 60) % 3], 4); } }
}
function hqRoof(c, t, o = {}) {
  hqSky(c, t, o); spPar(c, t, SP.f0, () => hqProps(c, t, o)); applyCam(c, t); if (o.giant) o.giant(); spPar(c, t, SP.f0, () => hqParapet(c, t));
  applyCam(c, t); spGrid(c, spFloorWorld, HQ.colors[0], HQ.colors[1], y => y > c.y + H / (2 * c.z) + 120);
  spDisc(c, 1160, 1.02, 380, '#3a2a9e', 6); spDisc(c, 1160, 1.02, 336, '#ffe14a', 0); spDisc(c, 1160, 1.02, 288, '#4a35c8', 0);   // landing pad with a star
  { const p = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 105 : 240; p.push(...spFloorWorld(c, 1160 + Math.cos(a) * r, 1 / (1 / 1.02 + Math.sin(a) * r / 1250))); } poly(p, '#ff6ab0', 0); }
}
// ---- story props
function hqStar(x, y, r, t) { glowDot(x, y, r * 3.4, '#ffe98a', 0.75); X.save(); X.translate(x, y); X.rotate(t * 1.6); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35, Math.cos(a) * r * (1.7 + 0.2 * Math.sin(t * 9 + i)), Math.sin(a) * r * (1.7 + 0.2 * Math.sin(t * 9 + i)), '#fff6c0', 7); } X.restore(); star(x, y, r, '#ffd42a', 7, 0.12 * Math.sin(t * 5)); star(x, y, r * 0.55, '#fffbe0', 0, 0.12 * Math.sin(t * 5)); }
function hqShard(x, y, s, t, k = 1) { glowDot(x, y, 170 * s * (0.7 + 0.5 * k), '#b030ff', 0.35 + 0.45 * k); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(0.2); poly([0, -62, 26, -18, 18, 42, -14, 50, -28, -10], '#4a1a8a', 7); poly([0, -62, 26, -18, 2, -8], '#b86aff', 0); poly([2, -8, 26, -18, 18, 42], '#7a2ad0', 0); line(0, -62, 2, -8, '#f0c8ff', 4); X.restore(); }
function hqMeteor(x, y, r, rot, t, crack = 0) { X.save(); X.translate(x, y); X.rotate(rot); circ(0, 0, r, rgrad(0, 0, r, ['#a878d8', '#5a3a9a', '#2a1650']), 8); for (const [a, b, q] of [[-40, -30, 24], [34, 28, 30], [44, -44, 15], [-30, 50, 17]]) ell(a * r / 110, b * r / 110, q * r / 110, q * 0.8 * r / 110, '#321a62', 5); if (crack > 0) { const n = [[-1.05, 0], [-0.6, -0.16], [-0.3, 0.12], [0.02, -0.14], [0.34, 0.14], [0.7, -0.1], [1.05, 0.02]].slice(0, 2 + Math.round(5 * crack)); X.beginPath(); n.forEach(([a, b]) => X.lineTo(a * r, b * r)); X.strokeStyle = '#ffe98a'; X.lineWidth = 16; X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.stroke(); } X.restore(); }
function hqShell(x, y, r, rot, dark) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); X.arc(0, 0, r, 0, Math.PI); X.closePath(); sty(rgrad(0, 0, r, ['#8a60c8', '#5a3a9a', '#2a1650']), 8); X.fill(); X.stroke(); ell(0, 0, r, r * 0.3, dark ? '#1a0838' : '#ffcf6a', 7); ell(0, 5, r * 0.72, r * 0.17, dark ? '#5a1aa0' : '#fff2b0', 0); X.restore(); }
function hqLaser(x0, y0, x1, y1, t, k) { if (k <= 0) return; const w = 1 + 0.2 * Math.sin(t * 70); glowDot(x0, y0, 90, '#ff3a3a', 0.8 * k); for (const [q, col] of [[44, 'rgba(255,60,60,.35)'], [26, '#ff3a3a'], [11, '#fff0e0']]) line(x0, y0, x1, y1, col, q * k * w); glowDot(x1, y1, 120, '#ff8a4a', 0.8 * k); star(x1, y1, 46 * k * w, '#fff36a', 5, t * 20, 7); }
const HQ_TW = { x: 1840, leg: 90, cy: 600, r: 150 };   // tower centre, half leg spacing, tank centre height, tank radius
function hqTower(ang, cut, t, patch = 0, part = 'all') {   // part (opt-in): 'legs' = only the stumps, 'top' = only the cut-off tower   // tips over its left foot
  const { x, leg } = HQ_TW, g = SP.ground, L = 118; X.save();
  if (cut >= 1 && part !== 'top') for (const d of [-1, 1]) { rr(x + d * leg - 15, g - L, 30, L, 5, '#c86a2a', 7); ell(x + d * leg, g - L, 15, 6, ang ? '#ff9a3a' : '#7a3412', 4); rr(x + d * leg - 26, g - 14, 52, 18, 6, '#ffd23f', 6); }
  if (part === 'legs') { X.restore(); return; }
  X.translate(x - leg, g - (cut >= 1 ? L : 0)); X.rotate(ang); X.translate(-(x - leg), -g + (cut >= 1 ? L : 0));
  const b = cut >= 1 ? g - L : g; for (const d of [-1, 1]) { line(x + d * leg, b, x + d * leg * 0.8, g - 420, OL, 40); line(x + d * leg, b, x + d * leg * 0.8, g - 420, '#e0803a', 26); } for (const [y0, y1] of [[g - 400, g - 270], [g - 270, g - 140]]) { line(x - leg * 0.85, y0, x + leg * 0.92, y1, '#a8501a', 11); line(x + leg * 0.85, y0, x - leg * 0.92, y1, '#a8501a', 11); }
  if (cut < 1) for (const d of [-1, 1]) rr(x + d * leg - 26, g - 14, 52, 18, 6, '#ffd23f', 6);
  rr(x - 170, g - 440, 340, 30, 8, '#ffd23f', 7); rr(x - 150, g - 760, 300, 326, 14, lgrad(x - 150, 0, x + 150, 0, ['#ff7a8a', '#f0405a', '#a81a40']), 8); for (const y of [g - 720, g - 590, g - 480]) rr(x - 156, y, 312, 20, 6, '#ffe9c0', 6); for (let i = -2; i <= 2; i++) line(x + i * 52, g - 700, x + i * 52, g - 594, 'rgba(90,0,30,.35)', 5);
  circ(x, g - 655 + 0, 50, '#fff6e0', 6); X.beginPath(); X.moveTo(x, g - 692); X.quadraticCurveTo(x + 32, g - 646, x, g - 626); X.quadraticCurveTo(x - 32, g - 646, x, g - 692); sty('#3ab8ff', 5); X.fill(); X.stroke();
  poly([x - 172, g - 756, x + 172, g - 756, x, g - 880], '#4a5ae8', 8); circ(x, g - 886, 17, '#ffd23f', 6); X.restore();
  if (patch > 0) for (const d of [-1, 1]) hqBubble(x + d * leg, g - L, 46 * patch, t);
}
function hqBubble(x, y, r, t, a = 1) { if (r <= 0) return; withAlpha(a, () => { const w = 1 + 0.03 * Math.sin(t * 7); ell(x, y, r * w, r / w, 'rgba(150,240,255,.28)', 6, 0, '#e8fdff'); X.beginPath(); X.arc(x, y, r * 0.78, 3.6, 4.6); X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineWidth = Math.max(4, r * 0.09); X.stroke(); circ(x + r * 0.42, y + r * 0.46, r * 0.09, 'rgba(255,170,230,.9)', 0); }); }
function hqWater(x, y, r, t) { X.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, q = r * (1 + 0.07 * Math.sin(a * 3 + t * 9) + 0.05 * Math.sin(a * 5 - t * 7)); X.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } X.closePath(); sty(rgrad(x, y, r, ['#d8f8ff', '#4ac0ff', '#1a78e0']), 7); X.fill(); X.stroke(); ell(x - r * 0.35, y - r * 0.4, r * 0.24, r * 0.13, 'rgba(255,255,255,.8)', 0, -0.5); }
function hqFlow(x0, y0, x1, y1, t, col, k, n = 16) { if (k <= 0) return; const nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1; for (let i = 0; i < n; i++) { const q = (t * 1.5 + i / n) % 1, w = Math.sin(q * 9 + t * 6 + (i % 3) * 2) * 46 * Math.sin(Math.PI * q); withAlpha(k * Math.sin(Math.PI * q), () => { const x = lerp(x0, x1, q) + nx / L * w, y = lerp(y0, y1, q) + ny / L * w; glowDot(x, y, 60, col, 0.7); circ(x, y, 17 * (1 - 0.5 * q), i % 3 ? col : '#ffffff', 5); }); } }
