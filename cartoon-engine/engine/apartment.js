'use strict';
// ---------------------------------------------------------------------------
// apartment.js — episode 4 set: a "dollhouse" cross-section of two flats that
// share one wall. Pip's quiet bedroom on the left, Grim's party room on the right.
// Everything is drawn from AP so the story only passes state (time, levels, k's).
// ---------------------------------------------------------------------------
const AP = {
  floor: 1500, back: 1440, front: 1640, ceil: 560,
  wall: [1080, 1130], vent: [1395, 1500],        // shared wall and the duct through it
  pipRoom: [-40, 1080], grimRoom: [1130, 2250],
  bed: { x0: 120, x1: 545, top: 1385 }, pic: [300, 950], win: [820, 1040, 740, 1060],
  amp: { x: 1330, w: 180, h: 200 }, knob: [1380, 1400], button: [1395, 1296], ball: [1500, 830],
  spk1: { x: 1790, w: 280, h: 560 }, spk2: { x: 2095, w: 300, h: 820 },
};
const APCOL = ['#ff4a6a', '#ffd23f', '#4ad8ff', '#7dff7a', '#ff8af0', '#ffffff'];

// ------------------------------- outside ------------------------------------
function apSky(t) {
  X.fillStyle = lgrad(0, -1500, 0, 1500, ['#05061a', '#141a48', '#2a2a68']); X.fillRect(-2500, -2500, 7200, 4100);
  const r = rng(77);
  for (let i = 0; i < 90; i++) { const x = -1200 + r() * 4600, y = -1400 + r() * 1700, s = 2 + r() * 3, tw = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); withAlpha(0.4 + 0.6 * tw, () => circ(x, y, s, '#fff8d0', 0)); }
  glowDot(-380, 60, 260, 'rgba(255,250,210,.35)'); circ(-380, 60, 90, '#fff6d8', 0); circ(-410, 40, 16, 'rgba(200,190,150,.5)', 0); circ(-350, 90, 11, 'rgba(200,190,150,.5)', 0);
  // ground under the house
  X.fillStyle = lgrad(0, AP.front + 40, 0, 3600, ['#4a3020', '#1a100a']); X.fillRect(-2500, AP.front + 40, 7200, 2400);
  X.fillStyle = '#2f6a3a'; X.fillRect(-2500, AP.front + 30, 7200, 30);
  const g = rng(9); for (let i = 0; i < 40; i++) { const x = -1200 + g() * 4600, y = AP.front + 140 + g() * 900; ell(x, y, 18 + g() * 30, 10 + g() * 14, 'rgba(90,60,40,.55)', 0, g()); }
}
function apShell(t) {
  // roof
  poly([-170, 560, 1105, 170, 2380, 560], lgrad(0, 170, 0, 560, ['#8a2a34', '#5a1820']), 8);
  for (let i = 1; i < 6; i++) { const y = 170 + i * 65, k = (y - 170) / 390; line(1105 - 1275 * k, y, 1105 + 1275 * k, y, 'rgba(0,0,0,.25)', 5); }
  rr(1500, 230, 110, 220, 6, '#7a3a2a', 7); rr(1485, 215, 140, 30, 6, '#5a2a1e', 6);
  // smoke from the chimney
  for (let i = 0; i < 4; i++) { const k = (t * 0.25 + i / 4) % 1; puff(1555 + k * 120 + Math.sin(k * 6) * 20, 200 - k * 360, 30 + k * 40, 0.35 * (1 - k), '#d8d8f0'); }
  // outer walls + ceiling slab + floor slab
  rr(-110, 540, 80, AP.front - 540, 4, '#c98a6a', 7); rr(2240, 540, 80, AP.front - 540, 4, '#c98a6a', 7);
  rr(-110, 520, 2430, 48, 4, '#e6d2b8', 7);
  rr(-110, AP.front, 2430, 50, 4, '#8a5a3a', 7);
}

// ------------------------------- rooms --------------------------------------
function apPipRoom(t) {
  const [x0, x1] = AP.pipRoom, c = AP.ceil, b = AP.back;
  X.fillStyle = lgrad(0, c, 0, b, ['#3a4a8a', '#4a5c9e']); X.fillRect(x0, c, x1 - x0, b - c);
  for (let i = 0; i < 26; i++) { const x = x0 + 40 + (i % 9) * 125 + (Math.floor(i / 9) % 2) * 60, y = c + 90 + Math.floor(i / 9) * 230; star(x, y, 9, 'rgba(255,240,180,.22)', 0, 0.3); }
  rr(x0, b - 40, x1 - x0, 40, 0, '#2e3a70', 0); line(x0, b - 40, x1, b - 40, OL, 5);
  // window with the moon
  const [wx0, wx1, wy0, wy1] = AP.win;
  rr(wx0 - 16, wy0 - 16, wx1 - wx0 + 32, wy1 - wy0 + 32, 8, '#e8dcc0', 7);
  X.save(); X.beginPath(); X.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); X.clip();
  X.fillStyle = lgrad(0, wy0, 0, wy1, ['#0c1238', '#24326e']); X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  circ(wx0 + 150, wy0 + 90, 46, '#fff6d8', 0); circ(wx0 + 135, wy0 + 80, 9, 'rgba(200,190,150,.5)', 0);
  for (let i = 0; i < 6; i++) circ(wx0 + 20 + i * 37, wy0 + 160 + Math.sin(i * 2.3) * 70, 3, '#fff8d0', 0);
  X.restore();
  line((wx0 + wx1) / 2, wy0, (wx0 + wx1) / 2, wy1, '#e8dcc0', 12); line(wx0, (wy0 + wy1) / 2, wx1, (wy0 + wy1) / 2, '#e8dcc0', 12);
  rr(wx0 - 16, wy0 - 16, wx1 - wx0 + 32, wy1 - wy0 + 32, 8, null, 7);
  // curtains
  for (const sg of [-1, 1]) { const cx = sg < 0 ? wx0 - 10 : wx1 + 10; X.beginPath(); X.moveTo(cx, wy0 - 30); X.quadraticCurveTo(cx - sg * 40, (wy0 + wy1) / 2, cx + sg * 10, wy1 + 40); X.lineTo(cx + sg * 70, wy1 + 40); X.quadraticCurveTo(cx + sg * 40, (wy0 + wy1) / 2, cx + sg * 70, wy0 - 30); X.closePath(); sty('#e86a8a', 6); X.fill(); X.stroke(); }
  rr(wx0 - 60, wy0 - 40, wx1 - wx0 + 120, 16, 8, '#a86a3a', 5);
}
function apGrimRoom(t, party) {
  const [x0, x1] = AP.grimRoom, c = AP.ceil, b = AP.back;
  X.fillStyle = lgrad(0, c, 0, b, ['#2a1030', '#3e1840']); X.fillRect(x0, c, x1 - x0, b - c);
  X.beginPath(); for (let i = 0; i <= 22; i++) X.lineTo(x0 + i * ((x1 - x0) / 22), c + 120 + (i % 2) * 40); X.strokeStyle = 'rgba(255,80,110,.25)'; X.lineWidth = 10; X.stroke();
  rr(x0, b - 40, x1 - x0, 40, 0, '#1e0a22', 0); line(x0, b - 40, x1, b - 40, OL, 5);
  // poster
  X.save(); X.translate(1640, 760); X.rotate(-0.06); rr(-80, -100, 160, 200, 6, '#ffd23f', 6); emblem('grim', 0, -10, 2.6); for (let i = 0; i < 3; i++) line(-50, 60 + i * 12, 50, 60 + i * 12, '#3a0a14', 5); X.restore();
  // party light string along the ceiling
  X.beginPath(); for (let i = 0; i <= 14; i++) { const x = x0 + 20 + i * 76, y = c + 30 + 26 * Math.sin(i / 14 * Math.PI * 3) ** 2; X.lineTo(x, y); } X.strokeStyle = '#1a1020'; X.lineWidth = 4; X.stroke();
  for (let i = 0; i < 14; i++) { const x = x0 + 58 + i * 76, y = c + 46 + 26 * Math.sin((i + 0.5) / 14 * Math.PI * 3) ** 2, on = party > 0.5 ? (Math.floor(t * 4) + i) % 3 !== 0 : 1; circ(x, y, 12, APCOL[i % 5], 4); glowDot(x, y, 60, APCOL[i % 5], 0.5 * on); }
}
// shared wall in cross-section, with the vent duct through it
function apWall(t, grate) {
  const [a, b] = AP.wall, [v0, v1] = AP.vent;
  rr(a, AP.ceil - 10, b - a, AP.front - AP.ceil + 10, 0, '#e6d2b8', 6);
  for (let y = AP.ceil + 30; y < v0 - 20; y += 50) line(a + 6, y, b - 6, y + 20, 'rgba(120,80,50,.35)', 4);
  rr(a - 6, v0, b - a + 12, v1 - v0, 4, '#1a1418', 5);
  for (const [x, k] of [[a - 8, grate[0]], [b + 2, grate[1]]]) { // grates: swing up when open
    if (k > 0.5) continue;
    X.save(); X.translate(x + 3, v0); rr(-3, 0, 12, v1 - v0, 3, '#c8ccd8', 4); for (let i = 1; i < 5; i++) line(-2, i * 20, 8, i * 20, '#8a8ea0', 3); X.restore();
  }
}
function apFloor() {
  X.fillStyle = lgrad(0, AP.back, 0, AP.front, ['#7a4a2a', '#a8703e']); X.fillRect(-40, AP.back, 1120, AP.front - AP.back);
  X.fillStyle = lgrad(0, AP.back, 0, AP.front, ['#3a1a2a', '#5a2a3a']); X.fillRect(1130, AP.back, 1120, AP.front - AP.back);
  for (let i = 0; i < 40; i++) { const x = -40 + i * 58; if (x > 1070 && x < 1140) continue; line(x, AP.back, x - 12, AP.front, 'rgba(0,0,0,.18)', 3); }
  ell(330, 1560, 330, 50, '#5a6ad8', 6); ell(330, 1560, 270, 36, '#7a8af0', 0);
  ell(1560, 1565, 330, 52, '#5a1a4a', 6); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; star(1560 + Math.cos(a) * 250, 1565 + Math.sin(a) * 34, 8, '#ff8ad8', 0); }
}

// ------------------------------- Pip's furniture ---------------------------
function apBedBack(t, bump) {
  const { x0, x1, top } = AP.bed;
  X.save(); X.translate(0, -bump * 18);
  rr(x0 - 30, 1110, 46, AP.floor - 1110, 14, '#b8784a', 7); circ(x0 - 7, 1110, 30, '#c88a58', 7);
  rr(x1 - 10, 1300, 40, AP.floor - 1300, 12, '#b8784a', 7);
  rr(x0, top, x1 - x0, 70, 16, '#f6f0ff', 7);
  ell(x0 + 70, top - 30, 75, 42, '#ffffff', 7, -0.15); ell(x0 + 55, top - 40, 30, 12, 'rgba(180,190,255,.5)', 0, -0.15);
  X.restore();
}
function apBedFront(t, bump, wrinkle = 0) {
  const { x0, x1 } = AP.bed;
  X.save(); X.translate(0, -bump * 18);
  X.beginPath(); X.moveTo(x0 + 40, 1440);
  X.lineTo(x0 + 40, 1350); X.quadraticCurveTo(x0 + 150, 1325 - wrinkle * 20, 300, 1338); X.quadraticCurveTo(400, 1350 + wrinkle * 10, x1 + 5, 1336);
  X.lineTo(x1 + 5, 1440); X.quadraticCurveTo(330, 1460, x0 + 40, 1440); X.closePath();
  sty(lgrad(0, 1330, 0, 1460, ['#ff9ab4', '#e86a8a']), 7); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) star(x0 + 90 + i * 100 + j * 50, 1370 + j * 40, 12, 'rgba(255,255,255,.65)', 0, 0.2);
  X.restore();
  // slippers
  ell(600, 1492, 34, 14, '#ff9ab4', 5); ell(650, 1496, 34, 14, '#ff9ab4', 5);
}
function apPicture(x, y, rot = 0, crashed = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  if (!crashed) { line(0, -110, -60, -78, '#5a3a20', 3); line(0, -110, 60, -78, '#5a3a20', 3); circ(0, -110, 5, '#8a8a90', 3); }
  rr(-100, -80, 200, 160, 6, '#d89a3a', 8);
  if (!crashed) {
    X.fillStyle = lgrad(0, -60, 0, 60, ['#8ad8ff', '#d8f4ff']); X.fillRect(-80, -60, 160, 120);
    circ(40, -25, 18, '#ffd23f', 3); ell(-30, 55, 80, 35, '#5ad86a', 0); ell(50, 60, 70, 28, '#3ab05a', 0);
  }
  rr(-80, -60, 160, 120, 2, null, 5);
  X.restore();
}
// bookshelf on legs (a gap underneath Pip can squash through); books[i] = 0 on shelf .. 1 gone
function apShelf(cx, t, gone = 0, shake = 0) {
  const w = 160, top = 950, bot = 1390;
  X.save(); X.translate(cx + shake * Math.sin(t * 70) * 5, 0);
  for (const sx of [-w / 2 + 12, w / 2 - 22]) rr(sx, bot, 12, AP.floor - bot, 3, '#8a5a30', 4);
  rr(-w / 2, top, w, bot - top, 6, '#c88a50', 7);
  for (const y of [top + 140, top + 290]) rr(-w / 2 + 8, y, w - 16, 12, 3, '#a8703e', 4);
  const r = rng(12), cols = ['#e8394a', '#4ab0ff', '#ffd23f', '#5ad86a', '#ff8af0', '#ff9a3a'];
  let k = 0;
  for (const yb of [top + 140, top + 430]) for (let x = -w / 2 + 14; x < w / 2 - 22; x += 20) {
    if (k / 14 >= 1 - gone) { k++; continue; }
    const h = 90 + r() * 35; rr(x, yb - h, 18, h, 3, cols[k % 6], 4); line(x + 4, yb - h + 18, x + 14, yb - h + 18, 'rgba(255,255,255,.6)', 3); k++;
  }
  X.restore();
}
function apLamp(x, y, on, t) {
  rr(x - 10, y - 70, 20, 70, 4, '#e8dcc0', 5); ell(x, y, 34, 10, '#c8a070', 5);
  poly([x - 50, y - 70, x - 30, y - 140, x + 30, y - 140, x + 50, y - 70], on ? '#ffe8a0' : '#d8c8a0', 6);
  if (on) glowDot(x, y - 100, 260, 'rgba(255,220,140,.55)');
}
// music box: wooden box, lid, a tiny spinning star and a crank
function musicBox(x, y, s = 1, open = 0, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-40, -40, 80, 40, 6, '#e88aa8', 5); rr(-40, -18, 80, 6, 0, '#ffd23f', 0);
  X.save(); X.translate(-40, -40); X.rotate(-open * 1.9); rr(0, -10, 80, 12, 4, '#f0a0bc', 5); X.restore();
  if (open > 0.5) { line(0, -42, 0, -60, '#ffd23f', 4); star(0, -70, 14, '#ffd23f', 3, t * 3); }
  line(40, -20, 52, -20, OL, 4); line(52, -20, 52, -32 + Math.sin(t * 5) * 6, OL, 4);
  X.restore();
}
function earmuffs(R, k = 1) {
  X.save(); X.globalAlpha *= k;
  X.beginPath(); X.arc(0, -R * 0.2, R * 1.02, Math.PI * 1.08, Math.PI * 1.92); X.strokeStyle = OL; X.lineWidth = R * 0.16; X.stroke();
  X.strokeStyle = '#ff6a9a'; X.lineWidth = R * 0.09; X.stroke();
  for (const sg of [-1, 1]) { const r2 = rng(sg + 5); X.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, rr2 = R * (0.3 + 0.04 * Math.sin(i * 3)); X.lineTo(sg * R * 0.98 + Math.cos(a) * rr2, -R * 0.15 + Math.sin(a) * rr2); } X.closePath(); sty('#ffffff', 6); X.fill(); X.stroke(); ell(sg * R * 0.95 - 8, -R * 0.24, R * 0.1, R * 0.06, 'rgba(255,200,230,.8)', 0); }
  X.restore();
}
function nightcap(R, t, sway = 0) {
  const tipx = R * (1.05 + 0.08 * Math.sin(t * 1.6)) + sway * R * 0.4, tipy = -R * 0.45 + sway * R * 0.2;
  X.beginPath(); X.moveTo(-R * 0.82, -R * 0.6); X.quadraticCurveTo(-R * 0.3, -R * 1.55, R * 0.4, -R * 1.25); X.quadraticCurveTo(tipx * 0.9, -R * 1.05, tipx, tipy);
  X.quadraticCurveTo(R * 0.5, -R * 0.95, R * 0.82, -R * 0.6); X.quadraticCurveTo(0, -R * 0.9, -R * 0.82, -R * 0.6); X.closePath();
  sty(lgrad(0, -R * 1.5, 0, -R * 0.6, ['#7ab0ff', '#4a7ae8']), 6); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) star(-R * 0.4 + i * R * 0.28, -R * (1.0 + 0.12 * Math.sin(i * 2)), R * 0.06, '#ffe14a', 0);
  X.beginPath(); X.moveTo(-R * 0.86, -R * 0.58); X.quadraticCurveTo(0, -R * 0.92, R * 0.86, -R * 0.58); X.strokeStyle = OL; X.lineWidth = R * 0.2; X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = R * 0.12; X.stroke();
  circ(tipx, tipy, R * 0.15, '#ffffff', 5);
}
// ------------------------------- Grim's gear -------------------------------
function partyHat(R, rot = 0.25) {
  X.save(); X.translate(R * 0.05, -R * 0.9); X.rotate(rot);
  poly([-R * 0.32, 0, 0, -R * 0.8, R * 0.32, 0], lgrad(0, -R * 0.8, 0, 0, ['#4ad8ff', '#2a8ad8']), 6);
  X.save(); X.beginPath(); X.moveTo(-R * 0.32, 0); X.lineTo(0, -R * 0.8); X.lineTo(R * 0.32, 0); X.closePath(); X.clip();
  for (let i = 0; i < 4; i++) line(-R * 0.4, -i * R * 0.22, R * 0.4, -i * R * 0.22 - R * 0.12, '#ffd23f', R * 0.07); X.restore();
  poly([-R * 0.32, 0, 0, -R * 0.8, R * 0.32, 0], null, 6);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; line(0, -R * 0.82, Math.cos(a) * R * 0.12, -R * 0.82 + Math.sin(a) * R * 0.12, APCOL[i % 5], 5); }
  X.restore();
}
function amp(t, level, pump, btn = 0) {
  const { x, w, h } = AP.amp, top = AP.floor - h;
  rr(x - w / 2, top, w, h, 12, lgrad(0, top, 0, AP.floor, ['#2a2030', '#120c18']), 7);
  rr(x - w / 2 + 14, top + 18, 40, h - 36, 6, '#05040a', 4);
  for (let i = 0; i < 8; i++) { const on = (i + 1) / 8 <= level * (0.75 + 0.25 * pump); rr(x - w / 2 + 20, AP.floor - 30 - i * 19, 28, 13, 3, on ? (i > 5 ? '#ff3a4a' : i > 3 ? '#ffd23f' : '#5aff7a') : '#2a2a34', 0); }
  const [kx, ky] = AP.knob, a = -2.4 + level * 3.6;
  circ(kx, ky, 40, '#3a3444', 6); for (let i = 0; i <= 8; i++) { const aa = -2.4 + i / 8 * 3.6 - Math.PI / 2; line(kx + Math.cos(aa) * 46, ky + Math.sin(aa) * 46, kx + Math.cos(aa) * 54, ky + Math.sin(aa) * 54, i > 6 ? '#ff3a4a' : '#d8d0e8', 4); }
  circ(kx, ky, 30, '#8a8494', 5); line(kx, ky, kx + Math.cos(a - Math.PI / 2) * 26, ky + Math.sin(a - Math.PI / 2) * 26, '#ff3a4a', 7);
  if (level > 1.05) for (let i = 0; i < 3; i++) { const k = (t * 3 + i / 3) % 1; star(kx + 40 + k * 40, ky - 40 - k * 30, 10 * (1 - k), '#ffe14a', 3, k * 4); }
  const [bx, by] = AP.button; rr(bx - 30, by - 2 + btn * 6, 60, 14, 6, '#e8203a', 5); rr(bx - 36, by + 8, 72, 10, 4, '#3a3444', 4);
}
function phone(x, y, rot = 0, t = 0, glow = 1) {
  X.save(); X.translate(x, y); X.rotate(rot); rr(-24, -46, 48, 46, 8, '#1a1420', 5);
  rr(-17, -40, 34, 34, 4, glow ? `hsl(${(t * 140) % 360},90%,62%)` : '#2a2a34', 0); if (glow) emblem('grim', 0, -23, 0.7);
  X.restore();
}
function speaker(cx, w, h, pump, t, o = {}) {
  const top = AP.floor - h, x0 = cx - w / 2;
  X.save(); X.translate(cx, AP.floor); X.scale(1 + pump * 0.03, 1 + pump * 0.04); X.translate(-cx, -AP.floor);
  rr(x0, top, w, h, 16, lgrad(x0, 0, x0 + w, 0, ['#2a2234', '#1a1222', '#0e0814']), 8);
  const cones = o.cones || [[0.2, 0.13], [0.48, 0.3], [0.78, 0.36]];
  for (const [fy, fr] of cones) {
    const cy = top + h * fy, r = w * fr, rp = r * (1 + pump * 0.12);
    circ(cx, cy, r + 10, '#3a3044', 6); circ(cx, cy, rp, rgrad(cx, cy, rp, ['#5a5068', '#2a2234', '#0a0610']), 5);
    circ(cx, cy, rp * 0.32, '#4a4058', 5); ell(cx - rp * 0.3, cy - rp * 0.35, rp * 0.18, rp * 0.08, 'rgba(255,255,255,.25)', 0, -0.6);
  }
  if (o.leds) for (let i = 0; i < 5; i++) circ(x0 + 30 + i * 24, top + 26, 6, APCOL[(i + Math.floor(t * 4)) % 5], 0);
  X.restore();
}
// dust sheet over the giant speaker; k = 0 covering .. 1 yanked away (flies left)
function sheet(cx, w, h, k, t) {
  if (k >= 1) return;
  const top = AP.floor - h, dx = -E.i2(k) * 900, dy = -Math.sin(k * Math.PI) * 300, rot = -k * 1.5;
  withAlpha(1 - E.i(k), () => {
    X.save(); X.translate(cx + dx, top + dy); X.rotate(rot);
    X.beginPath(); X.moveTo(-w / 2 - 20, h + 10); X.quadraticCurveTo(-w / 2 - 30, 40, -w / 2 + 10, 0); X.quadraticCurveTo(0, -40 + 10 * Math.sin(t * 3), w / 2 - 10, 0); X.quadraticCurveTo(w / 2 + 30, 40, w / 2 + 20, h + 10);
    for (let i = 6; i >= 0; i--) X.lineTo(-w / 2 - 20 + i * (w + 40) / 6, h + 10 + (i % 2) * 18);
    X.closePath(); sty(lgrad(0, 0, 0, h, ['#f2ecf8', '#c8c0d8']), 7); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(-w / 2 + 40 + i * 70, 20); X.quadraticCurveTo(-w / 2 + 30 + i * 74, h * 0.5, -w / 2 + 50 + i * 70, h); X.strokeStyle = 'rgba(80,60,110,.3)'; X.lineWidth = 5; X.stroke(); }
    X.restore();
  });
}
function discoBall(x, y, rot, t, o = {}) {
  if (!o.noString) line(x, AP.ceil, x, y - 60, '#c8c8d0', 4);
  X.save(); X.translate(x, y); X.rotate(o.tilt || 0);
  circ(0, 0, 60, '#8a8aa0', 6); X.save(); X.beginPath(); X.arc(0, 0, 57, 0, TAU); X.clip();
  for (let i = -4; i <= 4; i++) for (let j = -5; j <= 5; j++) { const u = ((j * 0.32 + rot) % 3.2 + 3.2) % 3.2 - 1.6, sx = Math.sin(u) * 60 * Math.cos(i * 0.32), sy = i * 14; if (Math.cos(u) < 0) continue; const b = 140 + 110 * hash(i * 13 + j + Math.floor(rot * 3)); X.fillStyle = `rgb(${b},${b},${b + 30})`; X.fillRect(sx - 6, sy - 6, 12 * Math.cos(u) + 1, 12); }
  X.restore(); circ(0, 0, 60, null, 6); ell(-22, -24, 14, 8, 'rgba(255,255,255,.85)', 0, -0.6);
  rr(-10, -70, 20, 14, 4, '#c8c8d0', 4);
  X.restore();
}
// coloured light spots the disco ball throws around Grim's room
function discoSpots(t, k, soft = 0) {
  if (k <= 0) return; const [x0, x1] = AP.grimRoom;
  X.save(); X.beginPath(); X.rect(x0, AP.ceil, x1 - x0, AP.front - AP.ceil); X.clip(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const a = i * 2.4 + t * (soft ? 0.3 : 0.9), r = 220 + 420 * hash(i * 7), x = AP.ball[0] + Math.cos(a) * r * 1.3, y = AP.ball[1] + 200 + Math.sin(a) * r * 0.75; X.globalAlpha = k * (soft ? 0.3 : 0.45); const c = soft ? ['#ff9ad8', '#9ad8ff'][i % 2] : APCOL[i % 5]; const g = X.createRadialGradient(x, y, 0, x, y, 40); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(x - 40, y - 40, 80, 80); }
  X.restore();
}
// spotlight cones from the ceiling corners (party)
function partyBeams(t, k, soft = 0) {
  if (k <= 0) return; const [x0, x1] = AP.grimRoom;
  X.save(); X.beginPath(); X.rect(x0, AP.ceil, x1 - x0, AP.front - AP.ceil); X.clip(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const sx = x0 + 120 + i * 480, a = Math.PI / 2 + Math.sin(t * (soft ? 0.5 : 1.6) + i * 2) * 0.55, L = 1100; X.globalAlpha = k * 0.16; X.beginPath(); X.moveTo(sx, AP.ceil + 20); X.lineTo(sx + Math.cos(a - 0.14) * L, AP.ceil + 20 + Math.sin(a - 0.14) * L); X.lineTo(sx + Math.cos(a + 0.14) * L, AP.ceil + 20 + Math.sin(a + 0.14) * L); X.closePath(); X.fillStyle = soft ? '#ffb0e0' : APCOL[i]; X.fill(); }
  X.restore();
}
// ------------------------------- sound & sleep FX --------------------------
// sound wave arcs travelling away from (x, y) in direction dir (+1 right, -1 left)
function soundWaves(x, y, t, dir, k, col = '#ff6a9a', period = 0.5, reach = 520) {
  if (k <= 0) return;
  for (let i = 0; i < 4; i++) { const u = ((t / period + i / 4) % 1); withAlpha(k * (1 - u), () => { X.beginPath(); X.arc(x, y, 40 + u * reach, dir > 0 ? -0.55 : Math.PI - 0.55, dir > 0 ? 0.55 : Math.PI + 0.55); X.strokeStyle = col; X.lineWidth = 16 * (1 - u) + 4; X.lineCap = 'round'; X.stroke(); }); }
}
function apNote(x, y, s, a, col = OL) { withAlpha(a, () => { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 13, 10, col, 3, -0.4); line(11, -2, 11, -44, col, 5); line(11, -44, 26, -30, col, 5); X.restore(); }); }
function zzz(x, y, t, a = 1, s = 1) { for (let i = 0; i < 3; i++) { const k = (t * 0.45 + i / 3) % 1, sz = (14 + k * 16) * s, px = x + k * 60 * s + Math.sin(k * 6 + i) * 10, py = y - k * 150 * s; withAlpha(a * Math.sin(k * Math.PI), () => { X.beginPath(); X.moveTo(px - sz, py - sz); X.lineTo(px + sz, py - sz); X.lineTo(px - sz, py + sz); X.lineTo(px + sz, py + sz); X.strokeStyle = OL; X.lineWidth = 11 * s; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#d8e8ff'; X.lineWidth = 5 * s; X.stroke(); }); } }
function snoreBubble(x, y, r) { if (r < 2) return; ell(x, y, r, r * 0.92, 'rgba(200,240,255,.45)', 4, 0, 'rgba(255,255,255,.9)'); ell(x - r * 0.35, y - r * 0.35, r * 0.2, r * 0.12, 'rgba(255,255,255,.9)', 0, -0.6); }
function book(x, y, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); rr(-26, -18, 52, 36, 4, col, 4); line(-20, -12, -20, 12, 'rgba(255,255,255,.6)', 4); X.restore(); }
