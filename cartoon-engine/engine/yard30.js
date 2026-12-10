'use strict';
// ---------------------------------------------------------------------------
// yard30.js — "30 days in the garden" set, built on the garden in backgrounds.js.
//   Clock: the story gives an hour counter (day 1 08:00 = 8, day 2 08:00 = 32 ...); sky30 / night30 turn it
//   into sky colour, sun and moon, stars and a night grade. Storm amount darkens it and adds rain.
//   house30(t, o): the house with a closed door and a window you can see into; o.inside(t) draws whoever is
//   inside (clipped to the window). tree30(t, b): the big apple tree with the treehouse built in stages.
//   Small pieces: tally board, cardboard box, woodpile, campfire, hose stream, rope bucket, tire swing,
//   vegetable patch, bird, rain, lightning, flood water, rainbow.
// ---------------------------------------------------------------------------
const Y30 = {
  lane: 1600, door: [10, 230, 1150], win: [-480, -100, 720, 1060], inY: 1090,       // house: door x0, x1, top · window x0, x1, y0, y1 · inside floor
  tx: 1560, plat: 1030, px0: 1330, px1: 1790, lad: 1800, thDoor: [1640, 1720],       // tree trunk x · platform top · ladder x · treehouse door
  board: [1496, 1624, 1340, 1450], box: 2480, wood: 2900, fire: 2150, bush: 600, veg: [2300, 2700], reel: 320,
};

// ------------------------------- clock / sky -----------------------------------
function dayOf(H) { return Math.floor(H / 24) + 1; }
function daylight(H) { const h = ((H % 24) + 24) % 24; return E.sm(seg(h, 5.5, 7.5)) * (1 - E.sm(seg(h, 18, 20))); }
function duskAmt(H) { const h = ((H % 24) + 24) % 24; return Math.max(Math.exp(-Math.pow((h - 6.5) / 0.9, 2)), Math.exp(-Math.pow((h - 19) / 0.9, 2))); }
function sky30(cam, hc, storm = 0) {
  const dl = daylight(hc), du = duskAmt(hc) * (1 - storm * 0.8);
  X.fillStyle = lgrad(0, 0, 0, H, ['#070b24', '#141c48', '#25306a']); X.fillRect(0, 0, W, H);
  withAlpha(du, () => { X.fillStyle = lgrad(0, 0, 0, H, ['#3a2a6a', '#8a4a8a', '#ff8a6a', '#ffc68a']); X.fillRect(0, 0, W, H); });
  withAlpha(dl * (1 - du * 0.7), () => { X.fillStyle = lgrad(0, 0, 0, H, ['#3aa8f8', '#8fd8ff', '#d6f4ff']); X.fillRect(0, 0, W, H); });
  const night = 1 - dl;
  // stars
  withAlpha(night * (1 - storm), () => { for (let i = 0; i < 70; i++) { const x = (i * 263 + 40) % W, y = (i * 131) % (H * 0.55); withAlpha(0.4 + 0.6 * Math.abs(Math.sin(i * 7.3 + hc * 2)), () => circ(x, y, 1.5 + (i % 3), '#fff8e0', 0)); } });
  // sun: rises 6h on the left, sets 18h on the right (screen space, slow)
  const h = ((hc % 24) + 24) % 24;
  if (h > 5 && h < 19.5) { const k = seg(h, 5.5, 19), sx = W * (0.08 + 0.84 * k), sy = H * (0.62 - 0.5 * Math.sin(Math.PI * k));
    withAlpha((1 - storm) * clamp(Math.sin(Math.PI * k) * 3), () => { const g = X.createRadialGradient(sx, sy, 10, sx, sy, 260); g.addColorStop(0, 'rgba(255,245,200,.9)'); g.addColorStop(1, 'rgba(255,230,160,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); circ(sx, sy, 58, du > 0.4 ? '#ffd07a' : '#fff4b0', 0); }); }
  // moon
  const hm = (h + 24 - 19) % 24;
  if (hm < 11) { const k = hm / 11, mx = W * (0.1 + 0.8 * k), my = H * (0.6 - 0.48 * Math.sin(Math.PI * k));
    withAlpha(night * (1 - storm * 0.9), () => { X.save(); X.shadowColor = 'rgba(255,250,220,.8)'; X.shadowBlur = 40; circ(mx, my, 44, '#fff6d8', 0); X.restore(); circ(mx - 12, my - 8, 8, 'rgba(200,190,160,.5)', 0); circ(mx + 14, my + 12, 6, 'rgba(200,190,160,.5)', 0); }); }
  // storm clouds
  if (storm > 0) withAlpha(storm, () => { X.fillStyle = 'rgba(40,44,60,.85)'; X.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const x = ((i * 300 + cam.x * 0.05 + hc * 30) % (W + 600)) - 300, y = 60 + (i % 3) * 90; for (let j = 0; j < 4; j++) ell(x + j * 90, y + Math.sin(i + j) * 20, 130, 70, j % 2 ? '#3a3e52' : '#4a4e64', 0); } });
}
// whole-frame night grade (screen space); lights are added afterwards with glow30
function night30(hc, storm = 0) {
  const n = clamp((1 - daylight(hc)) * 0.78 + storm * 0.35, 0, 0.85); if (n <= 0.01) return;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgb(${Math.round(255 - 190 * n)},${Math.round(255 - 170 * n)},${Math.round(255 - 95 * n)})`; X.fillRect(0, 0, W, H);
  X.restore();
}
// warm light glow in world space (after night30, re-apply the camera first)
function glow30(x, y, r, col = '255,200,120', a = 1) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2); X.restore(); }

// ------------------------------- house -----------------------------------------
// o: { door 0..1 (open), light 0..1, tv 0..1, curtain 0..1, water 0..1, gush 0..1, inside(t) }
function house30(t, o = {}) {
  const [wx0, wx1, wy0, wy1] = Y30.win, [dx0, dx1, dTop] = Y30.door;
  X.fillStyle = lgrad(-900, 0, 260, 0, ['#ffd9a8', '#ffc98a']); X.fillRect(-1200, 500, 1460, 1100);
  for (let y = 560; y < 1600; y += 70) line(-1200, y, 260, y, 'rgba(200,140,80,.18)', 3);
  line(260, 500, 260, 1600, OL, 7);
  poly([-1300, 520, 320, 520, 100, 280, -1100, 280], '#e2604a', 7);
  for (let x = -1150; x < 250; x += 90) line(x, 300, x - 60, 515, 'rgba(120,30,20,.25)', 4);
  rr(-760, 180, 120, 160, 8, '#c8584a', 7);                                    // chimney
  // window interior
  X.save(); X.beginPath(); X.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); X.clip();
  const lit = o.light != null ? o.light : 1;
  X.fillStyle = lgrad(0, wy0, 0, wy1, [lerp3('#3a3048', '#ffe7b8', lit), lerp3('#2a2238', '#ffd49a', lit)]); X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  for (let x = wx0 + 20; x < wx1; x += 46) line(x, wy0, x, wy1, `rgba(200,120,60,${0.15 * lit + 0.05})`, 8);     // wallpaper
  rr(wx0 + 30, wy0 + 40, 90, 70, 6, '#b8885a', 5); rr(wx0 + 40, wy0 + 50, 70, 50, 4, '#8ac8e8', 0);              // picture
  if (o.tv > 0) withAlpha(o.tv * (0.6 + 0.4 * Math.sin(t * 23) * Math.sin(t * 7.1)), () => { X.fillStyle = 'rgba(150,200,255,.55)'; X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0); });
  if (o.inside) o.inside(t);
  // flood water inside the room (fills the window like a fish tank)
  if (o.water > 0) { const yl = wy1 + 40 - (wy1 - wy0 + 60) * o.water; X.fillStyle = 'rgba(40,140,220,.62)'; X.fillRect(wx0, yl, wx1 - wx0, wy1 - yl + 50);
    X.beginPath(); for (let x = wx0; x <= wx1; x += 12) X.lineTo(x, yl + Math.sin(x * 0.05 + t * 5) * 6); X.strokeStyle = '#d8f4ff'; X.lineWidth = 5; X.stroke();
    for (let i = 0; i < 6; i++) { const k = (t * 0.7 + i / 6) % 1; circ(wx0 + 40 + i * 60, wy1 + 20 - k * (wy1 + 40 - yl), 6, 'rgba(220,245,255,.7)', 2); } }
  X.restore();
  // glass glare, curtains, frame
  withAlpha(0.25, () => poly([wx0 + 40, wy0, wx0 + 120, wy0, wx0 + 20, wy1, wx0 - 60, wy1].map((v, i) => i % 2 ? v : clamp(v, wx0, wx1)), '#ffffff', 0));
  const cu = o.curtain || 0, cw = (wx1 - wx0) / 2;
  for (const sd of [-1, 1]) { const w0 = 40 + (cw - 40) * cu, x0 = sd < 0 ? wx0 : wx1 - w0;
    X.save(); X.beginPath(); X.rect(x0, wy0, w0, wy1 - wy0); sty('#c84a6a', 5); X.fill(); X.stroke(); for (let x = x0 + 14; x < x0 + w0; x += 26) line(x, wy0 + 4, x, wy1 - 4, 'rgba(120,20,50,.35)', 5); X.restore(); }
  rr(wx0, wy0, wx1 - wx0, wy1 - wy0, 10, null, 9); line((wx0 + wx1) / 2, wy0, (wx0 + wx1) / 2, wy1, '#fff', cu > 0.9 ? 0 : 10);
  rr(wx0 - 24, wy1, wx1 - wx0 + 48, 26, 6, '#f2e6d4', 6);
  // door (swings out to the left, like the old house)
  const d = clamp(o.door || 0);
  rr(dx0, dTop, dx1 - dx0, 1600 - dTop, 10, '#3a2a3a', 7);
  X.fillStyle = `rgba(255,220,160,${0.35 * lit})`; X.fillRect(dx0 + 8, dTop + 10, dx1 - dx0 - 16, 1590 - dTop);
  const ex = lerp(dx1, dx0 - 90, d), top = lerp(dTop, dTop - 30, d), bot = lerp(1600, 1630, d);
  poly([dx0, dTop, ex, top, ex, bot, dx0, 1600], lgrad(dx0, 0, ex, 0, ['#3a64b8', '#5a8ae0']), 7);
  if (d < 0.5) { rr(dx0 + 30, dTop + 40, dx1 - dx0 - 60, 140, 8, 'rgba(255,255,255,.12)', 4); rr(dx0 + 30, dTop + 220, dx1 - dx0 - 60, 160, 8, 'rgba(255,255,255,.12)', 4); circ(dx1 - 34, 1390, 12, '#ffd24a', 4); rr(dx1 - 40, 1412, 12, 22, 4, '#2a1420', 0); }
  else circ(ex + 30, 1390, 10, '#ffd24a', 4);
  if (o.gush > 0) withAlpha(o.gush, () => { for (let i = 0; i < 5; i++) { const k = (t * 1.5 + i / 5) % 1; ell(dx1 + k * 500, 1560 - Math.sin(k * Math.PI) * 120, 90 + k * 60, 40, 'rgba(90,180,240,.7)', 0); } });
  rr(-20, 1590, 280, 26, 8, '#c8b8a0', 6);
  rr(Y30.reel - 40, 1500, 80, 100, 12, '#5aa05a', 6); circ(Y30.reel, 1540, 30, '#3a7a3a', 5);          // hose reel
}

// ------------------------------- tree + treehouse ------------------------------
// b: { plat, walls, roof, ladder, deco } 0..1 build stages · apples 0..1 · lamp 0..1 · thDoor 0..1 (open) · shingle (falling) · swing angle
function treeBack30(t, b = {}) {
  const x = Y30.tx;
  // trunk + branches
  poly([x - 80, 1610, x - 60, 1200, x - 70, 760, x + 70, 760, x + 60, 1200, x + 90, 1610], lgrad(x - 80, 0, x + 80, 0, ['#7a4a26', '#9a6236', '#7a4a26']), 7);
  for (const [a, b2, c, d] of [[x - 40, 860, x - 330, 700], [x + 40, 840, x + 330, 690], [x - 20, 780, x - 120, 560], [x + 20, 790, x + 180, 560]]) { X.beginPath(); X.moveTo(a, b2); X.quadraticCurveTo((a + c) / 2, b2 - 60, c, d); X.strokeStyle = OL; X.lineWidth = 46; X.stroke(); X.strokeStyle = '#8a5630'; X.lineWidth = 34; X.stroke(); }
  line(x - 20, 1300, x - 10, 1500, 'rgba(60,30,10,.3)', 6); line(x + 30, 1000, x + 25, 1180, 'rgba(60,30,10,.3)', 6);
  // crown (back)
  for (const [cx, cy, r] of [[x - 360, 620, 200], [x + 360, 610, 210], [x - 160, 470, 230], [x + 180, 460, 240], [x, 360, 230], [x - 420, 760, 140], [x + 430, 760, 150]]) ell(cx, cy, r, r * 0.82, '#4aa84a', 7);
  for (const [cx, cy, r] of [[x - 200, 420, 70], [x + 120, 380, 80], [x + 360, 540, 60]]) ell(cx, cy, r, r * 0.6, 'rgba(255,255,255,.16)', 0);
  // apples
  const n = Math.round(16 * (b.apples != null ? b.apples : 1));
  for (let i = 0; i < n; i++) { const ax = x - 480 + (i * 271) % 960, ay = 380 + ((i * 157) % 420); circ(ax, ay, 20, '#e8343a', 5); line(ax, ay - 18, ax + 4, ay - 30, '#5a3a1a', 4); }
  // tire swing (left branch)
  if (b.swing != null) { const px = x - 300, py = 720, L = 640, a = b.swing, tx = px + Math.sin(a) * L, ty = py + Math.cos(a) * L; line(px, py, tx, ty - 50, '#d8c098', 6); ell(tx, ty, 70, 26, null, 18); ell(tx, ty, 70, 26, null, 0); X.beginPath(); X.ellipse(tx, ty, 70, 26, 0, 0, TAU); X.strokeStyle = '#2a2a30'; X.lineWidth = 22; X.stroke(); }
}
function treehouse30(t, b = {}) {
  const { px0, px1, plat } = Y30, k = b.plat != null ? b.plat : 1, kw = b.walls != null ? b.walls : 1, kr = b.roof != null ? b.roof : 1, kl = b.ladder != null ? b.ladder : 1;
  // supports
  if (k > 0) { line(Y30.tx - 40, 1230, px0 + 60, plat + 30, '#6a4022', 22); line(Y30.tx + 40, 1230, px1 - 60, plat + 30, '#6a4022', 22); }
  // platform planks pop in left → right
  const np = 11, w = (px1 - px0) / np;
  for (let i = 0; i < np; i++) { const kk = clamp(k * np - i); if (kk <= 0) continue; const yy = plat - 40 * (1 - E.back(kk)); rr(px0 + i * w, yy, w - 2, 32, 4, i % 2 ? '#c88a4a' : '#b87a3c', 5); }
  // walls: horizontal planks bottom → top
  const wx0 = px0 + 60, wx1 = px1 - 70, wTop = 770, nw = 8, hw = (plat - wTop) / nw;
  for (let i = 0; i < nw; i++) { const kk = clamp(kw * nw - i); if (kk <= 0) continue; const y = plat - (i + 1) * hw; X.save(); X.globalAlpha = kk; rr(wx0, y - 18 * (1 - kk), wx1 - wx0, hw - 2, 4, i % 2 ? '#e0a860' : '#d09650', 5); X.restore(); }
  if (kw >= 1) {
    // round window with glow + flower box, door
    const lamp = b.lamp || 0;
    circ(1470, 880, 48, lamp > 0 ? lerp3('#6a5a40', '#ffd890', lamp) : '#5a8ab0', 7); line(1422, 880, 1518, 880, OL, 5); line(1470, 832, 1470, 928, OL, 5);
    if ((b.deco || 0) > 0) { rr(1420, 930, 100, 26, 6, '#b06a3a', 5); for (let i = 0; i < 4; i++) { circ(1435 + i * 24, 922, 11, ['#ff6aa0', '#ffd24a', '#ffffff', '#b98aff'][i], 4); } }
    const [d0, d1] = Y30.thDoor, dd = clamp(b.thDoor || 0);
    rr(d0, 870, d1 - d0, plat - 870, 8, '#3a2a2a', 6);
    if (lamp > 0) { X.fillStyle = `rgba(255,210,130,${0.6 * lamp})`; X.fillRect(d0 + 6, 876, d1 - d0 - 12, plat - 882); }
    const ex = lerp(d1, d0 - 60, dd); poly([d0, 870, ex, 860 - 10 * dd, ex, plat + 6 * dd, d0, plat], '#9a5a2a', 6); circ(lerp(d1 - 14, ex + 16, dd), 955, 7, '#ffd24a', 3);
  }
  // roof
  if (kr > 0) { X.save(); X.globalAlpha = clamp(kr * 3); const ry = 770 - 150 * E.o(clamp(kr * 1.2)); poly([px0 + 20, 780, (px0 + px1) / 2 - 10, ry, px1 - 20, 780], '#c8584a', 7); for (let i = 1; i < 5; i++) line(px0 + 20 + i * 25, 780 - i * 30 * (770 - ry) / 150, px1 - 20 - i * 25, 780 - i * 30 * (770 - ry) / 150, 'rgba(120,30,20,.35)', 4); X.restore(); }
  if (b.patch) { rr(1600, 700, 70, 22, 4, '#b07a3a', 4); rr(1480, 740, 60, 20, 4, '#b07a3a', 4); }
  // rope ladder
  if (kl > 0) { const y1 = plat + (Y30.lane - plat) * kl; line(Y30.lad - 26, plat, Y30.lad - 26, y1, '#d8c098', 7); line(Y30.lad + 26, plat, Y30.lad + 26, y1, '#d8c098', 7); for (let y = plat + 50; y < y1; y += 70) line(Y30.lad - 26, y, Y30.lad + 26, y, '#a07a48', 9); }
}
function treeFront30(t, b = {}) {
  const x = Y30.tx;
  for (const [cx, cy, r] of [[x - 520, 840, 110], [x + 540, 830, 120]]) ell(cx, cy, r, r * 0.8, '#55b04c', 7);
}
// tally board on the trunk: n marks in groups of five
function tally30(n, t, scratchT = -1) {
  const [x0, x1, y0, y1] = Y30.board;
  rr(x0, y0, x1 - x0, y1 - y0, 6, '#d8b888', 6); circ(x0 + 10, y0 + 10, 4, '#6a6a7a', 0); circ(x1 - 10, y0 + 10, 4, '#6a6a7a', 0);
  const full = Math.floor(n), part = n - full;
  for (let i = 0; i < Math.ceil(n); i++) {
    const g = Math.floor(i / 5), j = i % 5, row = Math.floor(g / 3), col = g % 3, gx = x0 + 14 + col * 38, gy = y0 + 18 + row * 30, k = i < full ? 1 : part;
    if (j < 4) line(gx + j * 7, gy, gx + j * 7, gy + 22 * k, '#4a2a18', 4);
    else line(gx - 4, gy + 18, gx - 4 + 34 * k, gy + 18 - 16 * k, '#4a2a18', 4);
  }
}
// ------------------------------- small props -----------------------------------
function box30(x, gy, o = {}) {           // cardboard box on its side, opening to camera. o.sag 0..1 soggy, o.wet
  const s = o.sag || 0, w = 320, h = 230 * (1 - 0.6 * s);
  X.save(); X.translate(x, gy);
  const col = lerp3('#d8a868', '#9a7448', clamp(o.wet || s));
  poly([-w / 2, 0, -w / 2 + 14 * s, -h, -w / 2 + 40, -h - 20 + 30 * s, w / 2 + 40, -h - 20 + 30 * s, w / 2 - 14 * s, -h + 40 * s, w / 2, 0], col, 7);
  poly([-w / 2 + 24, -10, -w / 2 + 34, -h + 20, w / 2 - 30, -h + 20 + 30 * s, w / 2 - 24, -10], '#5a3a20', 5);
  if (o.deco) { circ(w / 2 - 60, -h + 10, 18, '#ff6aa0', 4); line(-w / 2 + 40, -h - 10, -w / 2 + 120, -h - 10, '#4aa84a', 6); }
  if (s > 0.5) for (let i = 0; i < 3; i++) line(-w / 2 + 40 + i * 90, -h + 20, -w / 2 + 60 + i * 90, -h + 60, 'rgba(60,40,20,.4)', 4);
  X.restore();
}
function plank30(x, y, rot = 0, L = 200) { X.save(); X.translate(x, y); X.rotate(rot); rr(-L / 2, -14, L, 28, 4, '#c88a4a', 5); line(-L / 2 + 20, -4, L / 2 - 30, -4, 'rgba(120,60,20,.35)', 3); X.restore(); }
function woodpile30(x, gy, n) { for (let i = 0; i < n; i++) { const row = Math.floor(i / 3), c = i % 3; plank30(x - 110 + c * 110 + row * 20, gy - 18 - row * 30, 0, 200); } }
function fire30(x, gy, amt, t) {
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI; ell(x + Math.cos(a) * 80, gy - 6 + Math.sin(a) * 6, 24, 16, '#9a9aa8', 5); }
  line(x - 50, gy - 10, x + 50, gy - 30, '#6a4022', 16); line(x - 50, gy - 30, x + 50, gy - 10, '#6a4022', 16);
  if (amt <= 0) return;
  X.save(); X.translate(x, gy - 20); X.scale(amt, amt);
  for (const [c, s] of [['#ff5a2a', 1], ['#ffb02a', 0.7], ['#fff2a0', 0.4]]) { X.beginPath(); X.moveTo(-50 * s, 0); for (let i = 0; i <= 6; i++) { const xx = -50 * s + i * 100 * s / 6, hh = (i % 2 ? 150 : 70) * s * (0.85 + 0.15 * Math.sin(t * 13 + i * 2)); X.lineTo(xx, -hh); } X.lineTo(50 * s, 0); X.closePath(); X.fillStyle = c; X.fill(); }
  X.restore();
}
function hoseStream30(x0, y0, x1, y1, t, amt = 1, h = 200) {
  if (amt <= 0) return;
  X.save(); X.globalAlpha = amt; X.beginPath(); for (let i = 0; i <= 20; i++) { const k = i / 20; X.lineTo(lerp(x0, x1, k), lerp(y0, y1, k) - 4 * h * k * (1 - k) + Math.sin(k * 20 - t * 30) * 4); }
  X.strokeStyle = 'rgba(140,210,255,.85)'; X.lineWidth = 18; X.stroke(); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 6; X.stroke();
  for (let i = 0; i < 8; i++) { const k = (t * 3 + i / 8) % 1; circ(x1 + Math.cos(i * 2.3) * 60 * k, y1 - Math.sin(i * 1.7) * 50 * k + 120 * k * k, 8 * (1 - k) + 2, 'rgba(160,220,255,.9)', 0); }
  X.restore();
}
function hoseLine30(x0, y0, x1, y1) { X.beginPath(); X.moveTo(x0, y0); X.bezierCurveTo(x0 + 80, y0 + 120, x1 - 160, 1640, x1, y1); X.strokeStyle = OL; X.lineWidth = 20; X.stroke(); X.strokeStyle = '#4aa04a'; X.lineWidth = 12; X.stroke(); }
function nozzle30(x, y, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-10, -12, 70, 24, 8, '#e8c040', 5); rr(50, -9, 20, 18, 4, '#7a7a8a', 4); X.restore(); }
function blower30(x, y, dir = 1, on = 0, t = 0) {
  X.save(); X.translate(x, y); X.scale(dir, 1);
  rr(-40, -40, 90, 70, 18, '#e84a3a', 6); rr(-30, -60, 50, 24, 8, '#3a3a46', 5); poly([40, -20, 170, -14, 170, 10, 40, 16], '#ff8a3a', 6); ell(172, -2, 8, 14, '#3a3a46', 4);
  if (on) for (let i = 0; i < 6; i++) { const k = (t * 4 + i / 6) % 1; line(190 + k * 260, -2 + (i - 3) * 14 * k, 230 + k * 300, -2 + (i - 3) * 18 * k, `rgba(255,255,255,${0.7 * (1 - k) * on})`, 5); }
  X.restore();
}
function saw30(x, y, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-30, -20, 50, 40, 10, '#b8583a', 5); poly([18, -14, 170, -6, 170, 14, 18, 14], '#c8d0da', 5); for (let i = 0; i < 9; i++) poly([24 + i * 16, 14, 32 + i * 16, 24, 40 + i * 16, 14], '#c8d0da', 3); X.restore(); }
function bucket30(x, y, rot = 0, water = 0) { X.save(); X.translate(x, y); X.rotate(rot); poly([-46, -50, 46, -50, 36, 40, -36, 40], lgrad(-46, 0, 46, 0, ['#8a9aaa', '#c8d4de', '#8a9aaa']), 6); ell(0, -50, 46, 12, water ? '#5ab8f0' : '#4a5a6a', 5); X.beginPath(); X.arc(0, -50, 46, Math.PI, 0); X.strokeStyle = OL; X.lineWidth = 5; X.stroke(); X.restore(); }
function key30(x, y, rot = 0, s = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); circ(0, 0, 16, '#ffd24a', 5); circ(0, 0, 6, '#2a1420', 0); rr(12, -5, 46, 10, 3, '#ffd24a', 4); rr(44, 2, 8, 12, 2, '#ffd24a', 3); rr(30, 2, 8, 9, 2, '#ffd24a', 3); X.restore(); }
function can30(x, y, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-36, -40, 72, 70, 12, '#5ab0e0', 6); poly([30, -20, 90, -60, 98, -50, 36, 0], '#5ab0e0', 5); X.beginPath(); X.arc(-40, -10, 26, Math.PI * 0.5, Math.PI * 1.5); X.strokeStyle = OL; X.lineWidth = 8; X.stroke(); X.restore(); }
function hammer30(x, y, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-6, -10, 12, 90, 4, '#b8783a', 4); rr(-30, -26, 60, 24, 5, '#7a8290', 5); X.restore(); }
function stick30(x, y, rot = 0, food = 'marsh', roast = 0) { X.save(); X.translate(x, y); X.rotate(rot); line(0, 0, 160, 0, '#8a5a2a', 8); if (food === 'none') {} else if (food === 'apple') circ(176, 0, 22, lerp3('#e8343a', '#7a2a1a', roast), 5); else rr(160, -16, 40, 32, 10, lerp3('#fffaf0', '#c88a3a', roast), 5); X.restore(); }
function towel30(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-60, -30, 120, 60, 10, '#8ad0f0', 5); for (let i = 0; i < 4; i++) line(-50 + i * 32, -26, -50 + i * 32, 26, 'rgba(255,255,255,.6)', 5); X.restore(); }
function bird30(x, y, t, flap = 0, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 26, 20, '#5ab8f0', 5); circ(18, -14, 14, '#5ab8f0', 5); circ(22, -17, 3, '#1a1020', 0); poly([30, -14, 44, -10, 30, -8], '#ffb020', 3); const a = flap ? Math.sin(t * 40) * 0.8 : 0.2; X.save(); X.translate(-4, -6); X.rotate(-a); ell(-10, -6, 20, 10, '#3a90d0', 4); X.restore(); line(-6, 18, -6, 28, OL, 3); line(6, 18, 6, 28, OL, 3); X.restore(); }
function vegPatch30(k, t) {
  const [x0, x1] = Y30.veg; rr(x0, 1560, x1 - x0, 50, 14, '#7a5030', 6);
  for (let i = 0; i < 6; i++) { const x = x0 + 40 + i * (x1 - x0 - 80) / 5, g = clamp(k * 6 - i * 0.6); if (g <= 0) continue;
    for (const s of [-1, 1]) { X.save(); X.translate(x, 1565); X.rotate(s * 0.5 + Math.sin(t * 2 + i) * 0.05); ell(0, -40 * g, 14 * g, 38 * g, '#4ab04a', 4); X.restore(); }
    if (g > 0.8) { const c = i % 2 ? '#ff7a2a' : '#e83a4a'; circ(x, 1560 - 70 * g, 22 * (g - 0.8) * 5, c, 4); } }
}
// ------------------------------- weather ---------------------------------------
function rain30(t, amt, wind = 0.25) {
  if (amt <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,220,255,${0.55 * amt})`; X.lineWidth = 3;
  const n = Math.round(260 * amt); X.beginPath();
  for (let i = 0; i < n; i++) { const sp = 1800 + (i % 5) * 300, x = ((hash(i) * (W + 400) + t * sp * wind) % (W + 400)) - 200, y = ((hash(i + 99) * H + t * sp) % (H + 100)) - 50; X.moveTo(x, y); X.lineTo(x - 40 * wind - 6, y - 60); }
  X.stroke(); X.restore();
}
function lightning30(t, times) { let a = 0; for (const t0 of times) { const d = t - t0; if (d >= 0 && d < 0.5) a = Math.max(a, (d < 0.08 ? 1 : d < 0.16 ? 0.2 : d < 0.24 ? 0.8 : 0) * (1 - d / 0.5)); } return a; }
function bolt30(x, y0, y1, seed) { const R = rng(seed); X.beginPath(); X.moveTo(x, y0); let xx = x; for (let y = y0; y < y1; y += 60) { xx += (R() - 0.5) * 120; X.lineTo(xx, y); } X.strokeStyle = '#fffbe0'; X.lineWidth = 10; X.stroke(); X.strokeStyle = 'rgba(180,200,255,.6)'; X.lineWidth = 24; X.stroke(); }
// flood water across the lawn: top surface at y (world), over everything drawn before it
function flood30(y, t, x0 = -1500, x1 = 5200) {
  if (y >= 1700) return;
  X.save(); X.beginPath(); X.moveTo(x0, 2600); for (let x = x0; x <= x1; x += 30) X.lineTo(x, y + Math.sin(x * 0.01 + t * 3) * 10 + Math.sin(x * 0.023 - t * 2) * 6); X.lineTo(x1, 2600); X.closePath();
  X.fillStyle = 'rgba(70,130,190,.62)'; X.fill(); X.strokeStyle = 'rgba(220,240,255,.8)'; X.lineWidth = 6; X.stroke(); X.restore();
}
function puddle30(x, gy, w, a = 1) { withAlpha(a, () => { ell(x, gy + 6, w, w * 0.16, 'rgba(90,150,210,.7)', 4); ell(x - w * 0.3, gy + 2, w * 0.25, w * 0.04, 'rgba(255,255,255,.5)', 0); }); }
function rainbow30(a) { if (a <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = a * 0.55; const cols = ['#ff4a4a', '#ff9a2a', '#ffe84a', '#5ad85a', '#4aa8ff', '#8a5aff']; cols.forEach((c, i) => { X.beginPath(); X.arc(W * 0.62, H * 0.95, H * 0.85 - i * 26, Math.PI, 0); X.strokeStyle = c; X.lineWidth = 26; X.stroke(); }); X.restore(); }
