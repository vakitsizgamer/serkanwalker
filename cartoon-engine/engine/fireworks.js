'use strict';
// ---------------------------------------------------------------------------
// fireworks.js — snowy town square on New Year's night (episode 33), lane 1600. Prefix fw. Needs space.js (floor), xmas.js (glowDot), icepond.js, winter.js.
//   fwTown(c, t, { clock })         sky (any height), houses, clock tower, market plane, tiled plaza.  clock: 0..1, 1 = midnight
//   fwRocket(x, y, a, t, o)         giant rocket round its axle, a = nose angle (0 = up), o = { glow: spark behind the window, flame, crop }
//   fwStand(x, part) fwTarp(k, t)   launch stand ('back' | 'front'), the cover (k = 0 on .. 1 gone)
//   fwMini(x, y, a, t)              small runaway rocket            fwSpark(x, y, s, t) burning end of a fuse
//   fwFlower(x, y, t0, t, o)        firework burst                  fwFaceBurst(x, y, R, t0, t) Grim's face made of fireworks
//   fwBrolly fwBucket fwSnips fwMuffs fwMatch fwMallow              hand props
// ---------------------------------------------------------------------------
const FW = { colors: ['#38b6ff', '#5a55e8'], px: 1230, py: 1330, nose: 300, tail: 250 };
const FW_COL = ['#ff4a7a', '#ffd23a', '#3ae8ff', '#7dff6a', '#ff8af0', '#ff9a3a', '#b08aff'];
function fwSky(c, t) {
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const up = clamp((900 - c.y) / 5200);
  X.fillStyle = lgrad(0, 0, 0, H, [spMix('#2a1078', '#0a0a48', up), spMix('#7a22b0', '#241a90', up), spMix('#ff5a90', '#5a2ac0', up)]); X.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const x = hash(i * 3.1) * W, y = ((hash(i * 7.7) * (H + 80) - c.y * 0.12 * c.z) % (H + 80) + H + 80) % (H + 80) - 40; withAlpha((0.45 + 0.55 * Math.sin(t * 2.5 + i)) * (y < H * 0.62 ? 1 : 0.3), () => circ(x, y, 2 + 3.5 * hash(i), '#fff6c8', 0)); }
  X.restore();
}
const spMix = (a, b, k) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
function fwCloud(x, y, s, col = '#c8a8ff') { X.save(); X.translate(x, y); X.scale(s, s); for (const q of [OL, col]) for (const [a, b, r] of [[-150, 10, 60], [-70, -30, 85], [40, -45, 100], [140, 0, 70], [0, 20, 80]]) circ(a, b, r + (q === OL ? 8 : 0), q, 0); for (const [a, b, r] of [[-70, -44, 50], [40, -64, 62]]) circ(a, b, r, 'rgba(255,255,255,.45)', 0); X.restore(); }
function fwMoon(x, y, r, t, awake) {
  glowDot(x, y, r * 2.2, '#fff0a0', 0.5); circ(x, y, r, rgrad(x, y, r, ['#fffde0', '#ffe680', '#f0b040']), 8); for (const [a, b, q] of [[-0.55, -0.45, 0.13], [0.6, 0.4, 0.16], [0.35, -0.65, 0.09]]) circ(x + a * r, y + b * r, q * r, '#f5c860', 0);
  for (const d of [-1, 1]) { X.beginPath(); if (awake) { ell(x + d * r * 0.3, y - r * 0.05, r * 0.13, r * 0.18, '#fff', 6); circ(x + d * r * 0.3 + r * 0.05, y - r * 0.03, r * 0.06, OL, 0); } else { X.arc(x + d * r * 0.3, y - r * 0.05, r * 0.14, 0.2, Math.PI - 0.2); X.strokeStyle = OL; X.lineWidth = 8; X.lineCap = 'round'; X.stroke(); } ell(x + d * r * 0.5, y + r * 0.2, r * 0.12, r * 0.07, 'rgba(255,110,90,.5)', 0); }
  if (awake) ell(x, y + r * 0.32, r * 0.09, r * 0.13, '#7a2030', 6); else { X.beginPath(); X.arc(x, y + r * 0.18, r * 0.16, 0.3, Math.PI - 0.3); X.strokeStyle = OL; X.lineWidth = 7; X.stroke(); }
  X.beginPath(); X.moveTo(x - r * 0.86, y - r * 0.5); X.quadraticCurveTo(x - r * 0.1, y - r * 2.0, x + r * 1.15, y - r * 0.75); X.quadraticCurveTo(x + r * 0.7, y - r * 0.95, x + r * 0.72, y - r * 0.68); X.quadraticCurveTo(x, y - r * 1.0, x - r * 0.86, y - r * 0.5); X.closePath(); sty('#5a6aff', 8); X.fill(); X.stroke(); circ(x + r * 1.17, y - r * 0.7, r * 0.14, '#ffffff', 7);
}
function fwHouse(x, y, w, h, i, t) {   // (x, y) = bottom centre
  const col = ['#ff6a4a', '#2ac0b0', '#ffb02a', '#e8509a', '#4a80f0', '#8ad040'][((i % 6) + 6) % 6], rf = ['#7a2ab0', '#c03060', '#2a50b0'][((i % 3) + 3) % 3];
  rr(x - w / 2, y - h, w, h, 8, col, 7); for (let j = 0; j < 3; j++) rr(x - w / 2 + 8, y - h + 30 + j * h * 0.3, w - 16, 9, 3, 'rgba(255,255,255,.25)', 0);
  const rh = 120 + 40 * hash(i); poly([x - w / 2 - 26, y - h + 6, x, y - h - rh, x + w / 2 + 26, y - h + 6], rf, 7); rr(x + w * 0.18, y - h - rh * 0.8, 38, 80, 5, '#b04a3a', 6); rr(x + w * 0.18 - 8, y - h - rh * 0.8 - 14, 54, 24, 10, '#ffffff', 5);
  X.beginPath(); X.moveTo(x - w / 2 - 32, y - h + 12); X.lineTo(x, y - h - rh - 14); X.lineTo(x + w / 2 + 32, y - h + 12); for (let k = 0; k < 6; k++) { const a = x + w / 2 + 32 - (k + 0.5) * (w + 64) / 6, e = x + w / 2 + 32 - (k + 1) * (w + 64) / 6, m = 1 - Math.abs((a - x) / (w / 2 + 32)); X.quadraticCurveTo(a, y - h + 44 - m * rh * 0.92 + 14, e, y - h + 18 - (1 - Math.abs((e - x) / (w / 2 + 32))) * rh * 0.92); } X.closePath(); sty('#f4faff', 6); X.fill(); X.stroke();
  for (let a = 0; a < 2; a++) for (let b = 0; b < Math.floor(h / 140); b++) { const wx = x + (a ? 1 : -1) * w * 0.23, wy = y - h + 86 + b * 130, on = hash(i * 7 + a * 3 + b) > 0.2; if (on) glowDot(wx, wy, 70, '#ffe07a', 0.35); rr(wx - 27, wy - 36, 54, 70, 12, on ? '#ffe98a' : '#4a3a90', 6); line(wx, wy - 34, wx, wy + 32, OL, 5); line(wx - 25, wy, wx + 25, wy, OL, 5); rr(wx - 34, wy + 30, 68, 14, 7, '#ffffff', 4); }
}
function fwClock(x, y, k, t) {   // tower; k = 1: both hands at the top
  const W2 = 130, h = 860; rr(x - W2, y - h, 2 * W2, h, 10, lgrad(x - W2, 0, x + W2, 0, ['#ffcf5a', '#f08a3a']), 8); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) rr(x - W2 + 16 + i * 78 + (j % 2) * 20, y - h + 330 + j * 60, 44, 22, 5, 'rgba(160,60,40,.35)', 0);
  poly([x - W2 - 40, y - h + 6, x, y - h - 250, x + W2 + 40, y - h + 6], '#d02a6a', 8); poly([x - W2 - 40, y - h + 6, x - 60, y - h - 130, x - 20, y - h - 96, x + 20, y - h - 136, x + 70, y - h - 110, x + W2 + 40, y - h + 6, x + 60, y - h - 16, x, y - h + 12, x - 60, y - h - 14], '#ffffff', 6); star(x, y - h - 270, 46, '#ffe14a', 6);
  const cy = y - h + 160; glowDot(x, cy, 230, '#fff0a0', 0.55); circ(x, cy, 118, '#ffffff', 9); circ(x, cy, 98, '#fff8d8', 5); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(x + Math.sin(a) * 82, cy - Math.cos(a) * 82, i % 3 ? 5 : 10, i ? '#5a2ab0' : '#ff3a6a', 0); }
  const m = -(1 - k) * 1.9; line(x, cy, x + Math.sin(m / 12) * 48, cy - Math.cos(m / 12) * 48, OL, 15); line(x, cy, x + Math.sin(m) * 74, cy - Math.cos(m) * 74, '#d02050', 9); circ(x, cy, 11, '#ffd23a', 5);
}
function fwTown(c, t, o = {}) {
  fwSky(c, t); const near = c.y > -4500, low = c.y > -1300;
  if (!near || c.y < 600) for (let i = 0; i < 9; i++) spPar(c, t, 0.9, () => fwCloud((i % 2 ? 1 : -1) * (300 + 120 * hash(i)) + 120, -900 - i * 620, 0.9 + 0.5 * hash(i * 3), i > 4 ? '#8a9aff' : '#d8a8ff'));
  if (near) {
    spPar(c, t, 0.4, () => { circ(130, 330, 80, '#fff2b0', 7); for (const [x, y, s] of [[-260, 420, 0.8], [420, 250, 0.9], [800, 520, 0.7], [90, 40, 0.7], [560, -120, 0.8]]) fwCloud(x + 14 * Math.sin(t * 0.3 + x), y, s, '#9a6ae0'); for (let i = -4; i < 9; i++) { const x = i * 210, y = 1120 + 30 * Math.sin(i * 2); ell(x, y + 160, 240, 200, i % 2 ? '#a88af0' : '#8f70e0', 0); pine(x + 60, y - 20, 0.42, true, '#3a5aa0'); } });
    spPar(c, t, 0.55, () => { const x0 = c.x * 0.55; for (let i = Math.floor((x0 - 900) / 232); i * 232 < x0 + 900; i++) if (i !== 1) fwHouse(i * 232 + 60, 1440, 214, 330 + 170 * hash(i * 5 + 2), i, t); fwClock(300, 1440, o.clock || 0, t); });
    if (low) spPar(c, t, SP.f0, () => {
      const bot = SP.horizon + (SP.ground - SP.horizon) * SP.f0, x0 = c.x * SP.f0 - 950, x1 = x0 + 1900; rr(x0, bot - 60, x1 - x0, 64, 0, '#eef4ff', 0);
      for (let i = Math.floor(x0 / 74); i * 74 < x1; i++) { rr(i * 74, bot - 190, 38, 160, 8, i % 2 ? '#ff5a5a' : '#ffffff', 6); ell(i * 74 + 19, bot - 190, 25, 12, '#ffffff', 4); } rr(x0, bot - 142, x1 - x0, 24, 8, '#ffd23a', 6);
      ipStall(t, 1560, bot - 10); X.save(); X.translate(130, bot - 10); X.scale(0.95, 0.95); ipTree(t, 0, 0); X.restore();
      for (const x of [700, 1230, 1960, -300]) ipLantern(t, x, bot);
      for (let a = Math.floor(x0 / 405) * 405 + 15; a < x1; a += 405) { X.beginPath(); X.moveTo(a, 930); X.quadraticCurveTo(a + 202, 1050, a + 405, 930); X.strokeStyle = OL; X.lineWidth = 6; X.stroke(); for (let i = 1; i < 8; i++) { const u = i / 8, x = a + 405 * u, y = 930 + 240 * u * (1 - u), q = FW_COL[(i + Math.abs(a)) % 7]; glowDot(x, y + 14, 52, q, 0.45 + 0.25 * Math.sin(t * 5 + i * 2)); if (i % 2) circ(x, y + 14, 15, q, 5); else star(x, y + 16, 22, q, 5); } }
      for (let a = Math.floor(x0 / 520) * 520; a < x1; a += 520) { X.beginPath(); X.moveTo(a, 470); X.quadraticCurveTo(a + 260, 660, a + 520, 470); X.strokeStyle = OL; X.lineWidth = 6; X.stroke(); for (let i = 1; i < 6; i++) { const u = i / 6, x = a + 520 * u, y = 474 + 380 * u * (1 - u), q = FW_COL[(i * 2 + Math.abs(a / 520)) % 7]; glowDot(x, y + 46, 105, q, 0.4 + 0.12 * Math.sin(t * 3 + i * 2)); line(x, y, x, y + 14, OL, 6); if (i % 2) { ell(x, y + 48, 40, 34, q, 7); ell(x, y + 48, 17, 34, 'rgba(255,255,255,.35)', 0); rr(x - 17, y + 10, 34, 12, 4, '#ffe14a', 5); rr(x - 17, y + 76, 34, 12, 4, '#ffe14a', 5); } else star(x, y + 48, 40, q, 7, 0.1 * Math.sin(t * 2 + i)); } }
      for (const [x, w] of [[720, 150], [980, 120], [1300, 160], [340, 130]]) { X.beginPath(); X.moveTo(x - w, bot + 6); X.quadraticCurveTo(x - w * 0.5, bot - 66, x, bot - 52); X.quadraticCurveTo(x + w * 0.6, bot - 60, x + w, bot + 6); X.closePath(); sty('#ffffff', 6); X.fill(); X.stroke(); }
      const gift = (x, s, a, b) => { rr(x - s / 2, bot - s - 4, s, s, 8, a, 6); rr(x - s * 0.1, bot - s - 4, s * 0.2, s, 0, b, 4); rr(x - s * 0.58, bot - s - 14, s * 1.16, s * 0.24, 6, a, 6); for (const d of [-1, 1]) ell(x + d * s * 0.18, bot - s - 26, s * 0.18, s * 0.11, b, 5, d * 0.5); }; gift(560, 96, '#3ad0c0', '#ffe14a'); gift(640, 70, '#ff6aa8', '#ffffff'); gift(1330, 90, '#8a6aff', '#ffb03a');
    });
    applyCam(c, t); if (low) spGrid(c, spFloorWorld, FW.colors[0], FW.colors[1], y => y > c.y + H / (2 * c.z) + 120);
  }
  applyCam(c, t);
}
// ------------------------------- the rocket ------------------------------------------------------------
function fwRocket(x, y, a, t, o = {}) {
  X.save(); X.translate(x, y); X.rotate(a); const w = 98, n = FW.nose, b = FW.tail;
  if (o.flame) for (const [q, s] of [['#ff5a2a', 1], ['#ffb02a', 0.72], ['#fff6b0', 0.42]]) { const L = (300 + 60 * Math.sin(t * 70 + s)) * o.flame * s; X.beginPath(); X.moveTo(-62 * s, b); X.quadraticCurveTo(-96 * s, b + L * 0.5, 0, b + L); X.quadraticCurveTo(96 * s, b + L * 0.5, 62 * s, b); sty(q, s === 1 ? 7 : 0); X.fill(); if (s === 1) X.stroke(); }
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(d * w * 0.8, 70); X.quadraticCurveTo(d * 190, 120, d * 178, b); X.lineTo(d * w * 0.7, b - 40); X.closePath(); sty('#3a6aff', 8); X.fill(); X.stroke(); }
  poly([-60, b - 40, 60, b - 40, 72, b, -72, b], '#7a7a98', 7);
  const hull = new Path2D(`M${-w * 0.72} ${b - 34}Q${-w * 1.12} 40 ${-w} -120L${w} -120Q${w * 1.12} 40 ${w * 0.72} ${b - 34}Z`); sty(lgrad(-w, 0, w, 0, ['#ff7a8a', '#ff3a5a', '#b81a4a']), 8); X.fill(hull); X.save(); X.clip(hull); for (let i = -4; i < 6; i++) { X.beginPath(); X.moveTo(-130, i * 84 + 20); X.lineTo(130, i * 84 - 60); X.lineTo(130, i * 84 - 20); X.lineTo(-130, i * 84 + 60); X.fillStyle = '#ffe14a'; X.fill(); } X.fillStyle = 'rgba(255,255,255,.28)'; X.fillRect(-w * 0.72, -130, 26, 400); X.restore(); sty(null, 8); X.stroke(hull);
  X.beginPath(); X.moveTo(-w - 10, -116); X.quadraticCurveTo(-w * 0.8, -240, 0, -n); X.quadraticCurveTo(w * 0.8, -240, w + 10, -116); X.closePath(); sty(lgrad(-w, 0, w, 0, ['#8af6ff', '#2ac0f0', '#1a70d0']), 8); X.fill(); X.stroke(); rr(-w - 16, -132, 2 * w + 32, 30, 12, '#ffffff', 7); star(-34, -186, 24, '#ffffff', 0, 0.2);
  circ(0, 0, 62, '#ffd23a', 8); circ(0, 0, 45, rgrad(0, 0, 45, ['#5a4aa0', '#2a1a60']), 6); if (o.glow) { X.save(); X.beginPath(); X.arc(0, 0, 42, 0, TAU); X.clip(); glowDot(0, 0, 60, '#ff9a3a', 0.6 * o.glow); fwSpark(26 * Math.sin(t * 6), 18 * Math.cos(t * 9), 0.55 * o.glow, t); X.restore(); } ell(-14, -18, 14, 8, 'rgba(255,255,255,.6)', 0, -0.6);
  X.restore();
}
function fwStand(x, y1, y0 = FW.py) { for (const d of [-1, 1]) { line(x, y0 + 6, x + d * 130, y1, OL, 40); line(x, y0 + 6, x + d * 130, y1, '#8a5aff', 25); } rr(x - 100, y1 - 90, 200, 26, 9, '#ffb03a', 7); rr(x - 170, y1 - 18, 340, 26, 10, '#5a3ac0', 7); }
function fwTarp(k, t) {   // cover pulled off to the right
  if (k >= 1) return; X.save(); X.translate(FW.px + 620 * E.i2(k), 1604 - 260 * Math.sin(Math.PI * k)); X.rotate(0.9 * k); X.scale(1 - 0.35 * k, 1 - 0.4 * k); const w = Math.sin(t * 3) * 6;
  X.beginPath(); X.moveTo(-215, 0); X.quadraticCurveTo(-150, -200, -120, -380); X.quadraticCurveTo(-90, -540, 0, -600); X.quadraticCurveTo(90, -540, 120, -380); X.quadraticCurveTo(150 + w, -200, 215, 0); for (let i = 0; i < 6; i++) X.quadraticCurveTo(215 - (i + 0.5) * 72, i % 2 ? 22 : -26, 215 - (i + 1) * 72, 0); X.closePath(); sty(lgrad(-215, 0, 215, 0, ['#4ae0b0', '#1a9a90', '#0e6a70']), 9); X.fill(); X.stroke(); X.save(); X.clip(); for (let i = 0; i < 14; i++) star(-170 + (i * 97) % 350, -60 - i * 41, 24, '#ffe98a', 0, i); X.restore(); for (const x of [-90, 0, 90]) { X.beginPath(); X.moveTo(x * 0.6, -400); X.quadraticCurveTo(x * 0.9 + w, -200, x * 1.4, -24); X.strokeStyle = 'rgba(10,60,70,.55)'; X.lineWidth = 8; X.stroke(); } X.restore();
}
function fwMini(x, y, a, t) { X.save(); X.translate(x, y); X.rotate(a); for (const d of [-1, 1]) poly([-60, d * 24, -112, d * 60, -96, d * 8], '#3a6aff', 6); rr(-104, -32, 176, 64, 18, '#ff4a6a', 7); for (const q of [-70, -20, 30]) rr(q, -29, 22, 58, 0, '#ffe14a', 0); poly([66, -42, 130, 0, 66, 42], '#2ac0f0', 7); poly([-106, -20, -170 - 30 * Math.sin(t * 60), 0, -106, 20], '#ffb02a', 5); X.restore(); }
function fwSpark(x, y, s, t) {
  if (s <= 0.02) return; glowDot(x, y, 130 * s, '#ffb03a', 0.75); for (let i = 0; i < 9; i++) { const k = (t * 3.1 + hash(i * 3)) % 1, a = hash(i + Math.floor(t * 3.1 + hash(i * 3)) * 5) * TAU, r = 95 * s * k; withAlpha(1 - k, () => star(x + Math.cos(a) * r, y + Math.sin(a) * r - 20 * k * s, 13 * s, i % 2 ? '#ffffff' : '#ffe14a', 0, a, 4, 0.35)); }
  star(x, y, (38 + 8 * Math.sin(t * 47)) * s, '#ff7a2a', 5 * Math.min(1, s), t * 9, 7, 0.55); star(x, y, 22 * s, '#fff6b0', 0, -t * 7, 6, 0.5);
}
// ------------------------------- bursts ----------------------------------------------------------------
function fwFlower(x, y, t0, t, o = {}) {
  const dur = o.dur || 1.5, k = (t - t0) / dur; if (k <= 0 || k >= 1) return; const R = o.r || 260, col = o.col || FW_COL[Math.floor(hash(t0 * 9) * 7)], n = o.n || 16, e = 1 - Math.pow(1 - k, 4), a = 1 - Math.pow(k, 3);
  if (k < 0.3) glowDot(x, y, R * 1.6, col, 0.7 * (1 - k / 0.3)); withAlpha(a, () => { for (let q = 0; q < 3; q++) for (let i = 0; i < n; i++) { const an = i / n * TAU + q * 0.2 + t0, r = R * e * (1 - q * 0.3), px = x + Math.cos(an) * r, py = y + Math.sin(an) * r + 90 * k * k, r1 = r * Math.max(0, 0.72 - k * 0.3); line(x + Math.cos(an) * r1, y + Math.sin(an) * r1 + 40 * k * k, px, py, q === 1 ? '#ffffff' : col, 7 - 4 * k); if (q !== 1) star(px, py, 15 * (1 - k * 0.5), q ? '#fff6b0' : col, 0, i + t * 5, 4, 0.4); } });
}
const FW_FACE = (() => { const p = [], add = (x, y, c, s = 1) => p.push([x, y, c, s]), ln = (a, b, n, c, s) => { for (let i = 0; i < n; i++) add(lerp(a[0], b[0], i / (n - 1)), lerp(a[1], b[1], i / (n - 1)), c, s); };
  for (let i = 0; i < 46; i++) { const a = i / 46 * TAU; add(Math.cos(a), Math.sin(a), '#ff3a5a', 1.1); }
  for (const d of [-1, 1]) { ln([d * 0.42, -0.94], [d * 0.78, -1.38], 5, '#ff7a3a', 1); ln([d * 0.78, -1.38], [d * 0.8, -0.66], 6, '#ff7a3a', 1); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; add(d * 0.34 + Math.cos(a) * 0.2, -0.1 + Math.sin(a) * 0.25, '#ffffff', 0.9); } add(d * 0.3, -0.06, '#ffd23a', 2); ln([d * 0.62, -0.62], [d * 0.12, -0.38], 7, '#ffb02a', 1.3); }
  ln([-0.1, -1.0], [0.02, -1.5], 4, '#ff7a3a', 1); ln([0.02, -1.5], [0.2, -0.98], 4, '#ff7a3a', 1); ln([-0.46, 0.38], [0.46, 0.38], 10, '#3ae8ff', 1); ln([-0.46, 0.66], [0.46, 0.66], 10, '#3ae8ff', 1); for (const x of [-0.46, -0.15, 0.15, 0.46]) ln([x, 0.38], [x, 0.66], 4, '#3ae8ff', 1); return p; })();
function fwFaceBurst(x, y, R, t0, t, dur = 2.9) {
  const u = t - t0; if (u <= 0 || u >= dur) return; const e = E.back(seg(u, 0, 0.55)), f = seg(u, dur - 0.9, dur), sh = u > 0.7 && u < 1.9 ? 12 * Math.sin(u * 40) : 0;
  withAlpha(1 - f, () => { glowDot(x, y, R * 1.7, '#ff4a7a', 0.42); for (const [i, [a, b, c, s]] of FW_FACE.entries()) { const px = x + sh + a * R * e, py = y + b * R * e + 420 * f * f * (0.6 + 0.8 * hash(i)); if (u < 0.5) line(lerp(x, px, 0.6), lerp(y, py, 0.6), px, py, c, 6); circ(px, py, 22 * s, c, 0); glowDot(px, py, 44 * s, c, 0.5); star(px, py, (17 + 6 * Math.sin(t * 19 + i * 2)) * s, '#ffffff', 0, i, 4, 0.42); } });
}
// ------------------------------- hand props -------------------------------------------------------------
function fwBrolly(x, y, a, k) { X.save(); X.translate(x, y); X.rotate(a); line(0, 40, 0, -150, OL, 15); line(0, 40, 0, -150, '#ffd23a', 7); const w = 40 + 135 * k, h = 60 + 65 * k; X.beginPath(); X.moveTo(-w, -120); X.quadraticCurveTo(-w * 0.9, -120 - h, 0, -128 - h); X.quadraticCurveTo(w * 0.9, -120 - h, w, -120); for (let i = 0; i < 4; i++) X.quadraticCurveTo(w - (i + 0.5) * w / 2, -146, w - (i + 1) * w / 2, -120); X.closePath(); sty('#9a3aff', 8); X.fill(); X.stroke(); X.save(); X.clip(); for (const d of [-0.62, 0.38]) { X.beginPath(); X.moveTo(0, -128 - h); X.lineTo(d * w - 10, -100); X.lineTo(d * w + w * 0.42, -100); X.closePath(); X.fillStyle = '#ff8af0'; X.fill(); } X.restore(); circ(0, -132 - h, 9, '#ffd23a', 5); X.restore(); }
function fwBucket(x, y, a, full, s = 1) { X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.beginPath(); X.arc(0, -78, 52, Math.PI, 0); X.strokeStyle = OL; X.lineWidth = 9; X.stroke(); poly([-58, -80, 58, -80, 44, 0, -44, 0], lgrad(-50, 0, 50, 0, ['#ffe98a', '#ffb02a', '#d0701a']), 7); rr(-55, -56, 110, 14, 4, '#ff5a6a', 5); ell(0, -80, 58, 15, full ? '#5ad8ff' : '#8a4a1a', 6); if (full) ell(-14, -83, 20, 5, '#ffffff', 0); X.restore(); }
function fwSnips(x, y, a, k) { X.save(); X.translate(x, y); X.rotate(a); for (const d of [-1, 1]) { X.save(); X.rotate(d * 0.42 * k); poly([-6, 0, 118, -d * 4, 100, d * 20, -4, d * 14], '#e8f2ff', 6); circ(-52, -d * 26, 25, null, 22); circ(-52, -d * 26, 25, null, 11, '#ff5a8a'); line(-30, -d * 14, 4, 0, OL, 20); line(-30, -d * 14, 4, 0, '#ff5a8a', 10); X.restore(); } circ(0, 0, 8, '#ffd23a', 4); X.restore(); }
function fwMuffs(R, k = 1) { withAlpha(k, () => { X.beginPath(); X.arc(0, 0, R * 1.07, Math.PI * 1.06, Math.PI * 1.94); X.strokeStyle = OL; X.lineWidth = 22; X.stroke(); X.strokeStyle = '#ff5aa8'; X.lineWidth = 11; X.stroke(); for (const d of [-1, 1]) { ell(d * R * 1.02, -R * 0.06, R * 0.2, R * 0.3, '#ff8ac8', 7); ell(d * R * 1.06, -R * 0.12, R * 0.08, R * 0.12, 'rgba(255,255,255,.5)', 0); } }); }
function fwMatch(x, y, a, t, lit = 1) { X.save(); X.translate(x, y); X.rotate(a); line(0, 14, 0, -72, OL, 15); line(0, 14, 0, -72, '#ffe0a0', 7); circ(0, -74, 10, '#ff4a4a', 5); if (lit) { glowDot(0, -100, 90, '#ffb03a', 0.6); X.beginPath(); X.moveTo(-15, -80); X.quadraticCurveTo(-18, -106, 4 * Math.sin(t * 30), -136); X.quadraticCurveTo(20, -104, 15, -80); X.closePath(); sty('#ffb02a', 5); X.fill(); X.stroke(); ell(0, -90, 6, 12, '#fff6b0', 0); } X.restore(); }
function fwMallow(x, y, a, toast = 0) { X.save(); X.translate(x, y); X.rotate(a); rr(-34, -28, 68, 56, 19, spMix('#ffffff', '#e8a050', toast), 7); ell(-10, -14, 14, 6, 'rgba(255,255,255,.7)', 0); X.restore(); }
