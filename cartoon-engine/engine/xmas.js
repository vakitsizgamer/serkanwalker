'use strict';
// =============================================================================
//  CHRISTMAS LIVING ROOM (night, warm interior) + gift-box props
//  Lane (where characters stand) = 1500; the back wall meets the floor at WB = 1440.
// =============================================================================
const XM = {
  floor: 1500, wb: 1440,
  tree: { x: 1010, base: 1470, top: 640, w: 520 },
  fire: { x0: 380, x1: 700, mantel: 1100 },
  win: { x0: 70, x1: 320, y0: 660, y1: 1060 },
  plant: 300, sack: 1345, socket: [1440, 1395],
};
const XCOL = ['#ff4a5a', '#ffd23f', '#5ad1ff', '#7dff7a', '#ff8af0', '#ffffff'];

// small character emblems used on tags, stockings and the sack
function emblem(who, x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  if (who === 'pip') { circ(0, 0, 16, '#ffd23f', 4); circ(-5, -3, 3, OL, 0); circ(5, -3, 3, OL, 0); X.beginPath(); X.arc(0, 3, 6, 0.2, Math.PI - 0.2); X.strokeStyle = OL; X.lineWidth = 2.5; X.stroke(); }
  else { poly([-14, -6, -10, -24, -4, -12], '#3a0a14', 3); poly([4, -12, 10, -24, 14, -6], '#3a0a14', 3); circ(0, 0, 16, '#3a0a14', 4); circ(-5, -2, 3, '#ffb020', 0); circ(5, -2, 3, '#ffb020', 0); }
  X.restore();
}
function bow(x, y, s = 1, rot = 0, col = '#e8203a') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  for (const sg of [-1, 1]) poly([sg * 4, 0, sg * 30, 42, sg * 14, 48], col, 5);
  for (const sg of [-1, 1]) { ell(sg * 28, -8, 30, 19, col, 6, sg * 0.35); ell(sg * 26, -12, 10, 5, 'rgba(255,255,255,.45)', 0, sg * 0.35); }
  circ(0, -5, 13, col, 6);
  X.restore();
}
function glowDot(x, y, r, col, a = 1) {
  if (a <= 0.02) return;
  X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha *= a;
  const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore();
}
function bulb(x, y, col, t, i, on = 1) {
  const tw = on * (0.62 + 0.38 * Math.sin(t * 3.2 + i * 1.9));
  glowDot(x, y, 38, col, tw * 0.75);
  ell(x, y, 7, 10, on > 0.05 ? col : '#5a5a6a', 3);
  if (on > 0.05) ell(x - 2, y - 3, 2.5, 3.5, 'rgba(255,255,255,.8)', 0);
}

// ------------------------------- room --------------------------------------
function roomBack(t, cam, light = 0) {
  const WB = XM.wb;
  X.fillStyle = lgrad(0, 0, 0, WB, ['#6a2230', '#7c2a38', '#5a1c2a']); X.fillRect(-900, -800, 3400, WB + 800);
  for (let x = -900; x < 2500; x += 96) { X.fillStyle = 'rgba(255,220,180,.045)'; X.fillRect(x, -800, 42, WB + 800); }
  for (let r = 0; r < 12; r++) for (let x = -900 + (r % 2) * 48; x < 2500; x += 96) star(x + 21, 120 + r * 100, 8, 'rgba(255,215,140,.16)', 0, 0, 4, 0.4);
  rr(-900, 170, 3400, 36, 0, '#f0dcc0', 6);
  // wainscot
  X.fillStyle = lgrad(0, 1230, 0, WB, ['#8a5634', '#6a3d22']); X.fillRect(-900, 1230, 3400, WB - 1230);
  for (let x = -860; x < 2500; x += 230) rr(x, 1262, 190, 150, 10, 'rgba(0,0,0,0)', 4, 'rgba(60,25,10,.45)');
  rr(-900, 1214, 3400, 24, 4, '#a8704a', 6);
  windowNight(t);
  wreath(540, 800, t, light);
  fireplace(t, light);
  // wall socket
  const [sx, sy] = XM.socket; rr(sx - 24, sy - 34, 48, 68, 8, '#f3e8d8', 5); line(sx - 7, sy - 12, sx - 7, sy + 2, OL, 5); line(sx + 7, sy - 12, sx + 7, sy + 2, OL, 5);
}
function windowNight(t) {
  const { x0, x1, y0, y1 } = XM.win, w = x1 - x0, h = y1 - y0;
  X.save(); X.beginPath(); X.rect(x0, y0, w, h); X.clip();
  X.fillStyle = lgrad(0, y0, 0, y1, ['#0c1640', '#22407a', '#3a5c98']); X.fillRect(x0, y0, w, h);
  circ(x0 + w * 0.7, y0 + 85, 34, '#fff4d0', 0); glowDot(x0 + w * 0.7, y0 + 85, 90, 'rgba(255,240,200,.5)');
  for (let i = 0; i < 4; i++) { const px = x0 + 20 + i * 70, ph = 70 + 30 * hash(i); poly([px - 34, y1 - 40, px, y1 - 40 - ph, px + 34, y1 - 40], '#1c3a5a', 0); }
  X.fillStyle = '#dde8f6'; X.beginPath(); X.moveTo(x0, y1 - 50); X.quadraticCurveTo(x0 + w / 2, y1 - 95, x1, y1 - 55); X.lineTo(x1, y1); X.lineTo(x0, y1); X.fill();
  for (let i = 0; i < 46; i++) { const x = x0 + ((hash(i) * w + t * 18 * (0.5 + hash(i + 9))) % w); const y = y0 + ((hash(i * 7.7) * h + t * 55 * (0.6 + hash(i + 3))) % h); circ(x, y, 2 + hash(i + 5) * 3, 'rgba(255,255,255,.9)', 0); }
  X.restore();
  rr(x0 - 14, y0 - 14, w + 28, h + 28, 10, null, 28, OL); rr(x0 - 14, y0 - 14, w + 28, h + 28, 10, null, 16, '#f0dcc0');
  line(x0 + w / 2, y0, x0 + w / 2, y1, '#f0dcc0', 12); line(x0, y0 + h / 2, x1, y0 + h / 2, '#f0dcc0', 12);
  rr(x0 - 34, y1 + 12, w + 68, 26, 6, '#f0dcc0', 6);
  // curtains
  for (const s of [-1, 1]) {
    const out = s < 0 ? x0 - 70 : x1 + 70, inn = s < 0 ? x0 + 34 : x1 - 34;
    X.beginPath(); X.moveTo(out, y0 - 60); X.lineTo(inn, y0 - 60);
    X.quadraticCurveTo(inn - s * 6, y0 + h * 0.4, out + s * 6, y0 + h * 0.62);
    X.quadraticCurveTo(out - s * 4, y1 + 120, out + s * 20, y1 + 230);
    X.lineTo(out - s * 46, y1 + 230); X.lineTo(out - s * 46, y0 - 60); X.closePath();
    sty(lgrad(Math.min(out, inn) - 50, 0, Math.max(out, inn) + 10, 0, ['#1a5a3a', '#2f8a5a', '#1a5a3a']), 7); X.fill(); X.stroke();
    ell(out + s * 2, y0 + h * 0.62, 26, 13, '#ffd23f', 5);
  }
  rr(x0 - 140, y0 - 80, w + 280, 22, 10, '#c89a5a', 6);
}
function wreath(x, y, t, light) {
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; ell(x + Math.cos(a) * 72, y + Math.sin(a) * 72, 34, 24, i % 2 ? '#2f8a4a' : '#22703a', 5, a + 1.4); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.3; circ(x + Math.cos(a) * 74, y + Math.sin(a) * 74, 9, '#ff3a4a', 4); }
  bow(x, y + 78, 0.9, 0);
}
function fire(cx, by, t, k = 1) {
  X.save(); X.globalCompositeOperation = 'lighter';
  const fl = 0.85 + 0.15 * noise1(t * 9);
  const g = X.createRadialGradient(cx, by, 10, cx, by, 300); g.addColorStop(0, `rgba(255,150,40,${0.5 * k * fl})`); g.addColorStop(1, 'rgba(255,110,20,0)');
  X.fillStyle = g; X.fillRect(cx - 300, by - 300, 600, 600); X.restore();
  for (const [col, sc] of [['#ff5a1e', 1], ['#ffa41e', 0.72], ['#fff07a', 0.42]]) {
    X.beginPath(); X.moveTo(cx - 70 * sc, by);
    for (let i = 0; i <= 10; i++) { const u = i / 10, x = cx - 70 * sc + u * 140 * sc; const h = (80 + 80 * Math.sin(u * Math.PI)) * sc * (0.75 + 0.4 * noise1(t * 7 + i * 1.7 + sc * 10)); X.lineTo(x, by - h * (i % 2 ? 0.55 : 1)); }
    X.lineTo(cx + 70 * sc, by); X.closePath(); X.fillStyle = col; X.fill();
  }
}
function fireplace(t, light) {
  const { x0, x1, mantel } = XM.fire, WB = XM.wb, w = x1 - x0;
  rr(x0, mantel, w, WB - mantel, 6, lgrad(0, mantel, 0, WB, ['#dcc6aa', '#b89c7e']), 7);
  for (let r = 0; r < 5; r++) for (let c = -1; c < 6; c++) { const bw = w / 5, bx = x0 + c * bw + (r % 2) * bw / 2, by = mantel + 24 + r * 64; const a = Math.max(x0 + 6, bx + 4), b = Math.min(x1 - 6, bx + bw - 4); if (b - a < 20) continue; rr(a, by, b - a, 56, 6, 'rgba(0,0,0,0)', 3, 'rgba(90,60,40,.35)'); }
  const ox0 = x0 + 62, ox1 = x1 - 62, oy = 1240, cx = (ox0 + ox1) / 2;
  X.beginPath(); X.moveTo(ox0, WB); X.lineTo(ox0, oy + 50); X.quadraticCurveTo(cx, oy - 40, ox1, oy + 50); X.lineTo(ox1, WB); X.closePath(); sty('#1a0a0a', 7); X.fill(); X.stroke();
  X.save(); X.clip();
  fire(cx, WB - 34, t, 1);
  X.restore();
  ell(cx - 30, WB - 22, 70, 18, '#6a3a1e', 6, 0.12); ell(cx + 34, WB - 22, 66, 17, '#7a4424', 6, -0.15);
  glowDot(cx, WB + 40, 420, 'rgba(255,140,50,.28)', 0.85 + 0.15 * noise1(t * 8));
  rr(x0 - 34, mantel - 34, w + 68, 42, 8, lgrad(0, mantel - 34, 0, mantel + 8, ['#a8704a', '#7a4a2a']), 7);
  // candles
  for (const cxn of [x0 + 10, x1 - 10]) { rr(cxn - 10, mantel - 100, 20, 66, 4, '#fff4e0', 5); const fl = noise1(t * 11 + cxn) * 2; ell(cxn + fl, mantel - 114, 6, 12, '#ffd23f', 3); glowDot(cxn, mantel - 112, 60, 'rgba(255,200,90,.7)'); }
  garland(x0 - 34, x1 + 34, mantel - 14, t, 1);
  stocking(x0 + 78, mantel + 14, '#e8394a', 'pip', t);
  stocking(x1 - 70, mantel + 14, '#2a2a3a', 'grim', t);
}
function garland(x0, x1, y, t, on) {
  const yy = x => y + 26 * Math.abs(Math.sin((x - x0) / (x1 - x0) * Math.PI * 3));
  X.beginPath(); for (let x = x0; x <= x1; x += 8) X.lineTo(x, yy(x)); X.strokeStyle = '#1e5a32'; X.lineWidth = 24; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#2f8a4a'; X.lineWidth = 12; X.stroke();
  for (let i = 0; i < 9; i++) { const x = x0 + (i + 0.5) / 9 * (x1 - x0); bulb(x, yy(x) + 12, XCOL[i % 5], t, i, on); }
}
function stocking(x, y, col, who, t) {
  X.save(); X.translate(x, y); X.rotate(Math.sin(t * 1.3 + x) * 0.04);
  X.beginPath(); X.moveTo(-30, 0); X.lineTo(30, 0); X.lineTo(30, 120); X.quadraticCurveTo(32, 160, -6, 162); X.lineTo(-58, 162); X.quadraticCurveTo(-84, 132, -52, 112); X.lineTo(-30, 108); X.closePath(); sty(col, 6); X.fill(); X.stroke();
  rr(-40, -8, 80, 32, 12, '#ffffff', 6);
  emblem(who, 0, 66, 0.95);
  X.restore();
}
function roomFloor(t) {
  const WB = XM.wb;
  X.fillStyle = lgrad(0, WB, 0, WB + 1000, ['#9a5f36', '#b8794a', '#8a5230']); X.fillRect(-900, WB, 3400, 1500);
  for (let i = 0; i < 12; i++) { const y = WB + 18 + i * 34 + i * i * 7; line(-900, y, 2500, y, 'rgba(70,35,15,.32)', 3); for (let x = -900 + (i % 2) * 170; x < 2500; x += 340) line(x, y, x, y + 34 + i * 14, 'rgba(70,35,15,.22)', 3); }
  rr(-900, WB - 22, 3400, 26, 4, '#5a3018', 6);
  // rug under the action
  ell(820, 1545, 660, 105, '#a8283a', 7); ell(820, 1545, 600, 88, 'rgba(0,0,0,0)', 5, 0, '#ffd23f'); ell(820, 1545, 530, 72, '#8a1e30', 0);
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; star(820 + Math.cos(a) * 566, 1545 + Math.sin(a) * 80, 8, '#ffd23f', 0, 0, 4, 0.4); }
}

// ------------------------------- tree --------------------------------------
function treeTop(wob = 0) { const { x, base, top } = XM.tree, py = base - 110, L = py - top; return [x + Math.sin(wob) * L, py - Math.cos(wob) * L]; }
function xmasTree(t, o = {}) {
  const { x, base, top, w } = XM.tree, lights = o.lights || 0, wob = o.wob || 0;
  rr(x - 18, base - 140, 36, 80, 6, '#7a4a22', 6);
  rr(x - 72, base - 74, 144, 84, 10, lgrad(0, base - 74, 0, base + 10, ['#e8394a', '#a81e30']), 7); rr(x - 84, base - 84, 168, 22, 8, '#ffd23f', 6);
  const py = base - 110;
  X.save(); X.translate(x, py); X.rotate(wob); X.translate(-x, -py);
  const H = py - top, tiers = 4, tierBox = [];
  for (let i = 0; i < tiers; i++) {
    const yTop = top + H * (i / tiers) * 0.88, yBot = top + H * ((i + 1) / tiers), half = w / 2 * (0.4 + 0.6 * (i + 1) / tiers);
    tierBox.push([yTop, yBot, half]);
  }
  for (let i = tiers - 1; i >= 0; i--) {
    const [yTop, yBot, half] = tierBox[i];
    X.beginPath(); X.moveTo(x, yTop);
    X.quadraticCurveTo(x + half * 0.45, yTop + (yBot - yTop) * 0.45, x + half, yBot);
    const n = 6, sgw = 2 * half / n;
    for (let j = 0; j < n; j++) X.quadraticCurveTo(x + half - (j + 0.5) * sgw, yBot + 30, x + half - (j + 1) * sgw, yBot);
    X.quadraticCurveTo(x - half * 0.45, yTop + (yBot - yTop) * 0.45, x, yTop);
    X.closePath(); sty(lgrad(x - half, 0, x + half, 0, ['#1a5a34', '#2f9a52', '#1e6a3a']), 7); X.fill(); X.stroke();
    // tinsel
    X.beginPath(); X.moveTo(x - half * 0.7, yBot - 40); X.quadraticCurveTo(x, yBot - 10, x + half * 0.75, yBot - 60); X.strokeStyle = 'rgba(255,215,80,.85)'; X.lineWidth = 6; X.stroke();
  }
  // ornaments & lights (fixed positions inside the silhouette)
  const R = rng(17);
  for (let i = 0; i < tiers; i++) {
    const [yTop, yBot, half] = tierBox[i];
    for (let j = 0; j < 3 + i; j++) { const u = (j + 0.5) / (3 + i) * 2 - 1, oy = yBot - 34 - R() * 50, ox = x + u * half * 0.78 * (oy - yTop) / (yBot - yTop + 1); const c = XCOL[(i * 3 + j) % 5]; line(ox, oy - 22, ox, oy - 14, '#ccc', 3); circ(ox, oy, 15, rgrad(ox, oy, 16, ['#ffffff', c, c]), 4); }
    for (let j = 0; j < 5 + i * 2; j++) { const u = (j + 0.5) / (5 + i * 2) * 2 - 1, oy = yTop + (yBot - yTop) * (0.55 + 0.3 * Math.sin(j * 2.1)), ox = x + u * half * 0.85 * (oy - yTop) / (yBot - yTop + 1); bulb(ox, oy, XCOL[(j + i) % 6], t, i * 10 + j, lights); }
  }
  if (o.star !== false) { glowDot(x, top - 20, 120, 'rgba(255,220,90,.8)', 0.6 + 0.2 * Math.sin(t * 3)); star(x, top - 22, 54, lgrad(0, top - 76, 0, top + 30, ['#fff27a', '#ffc21a', '#f59a0c']), 6); }
  X.restore();
}
function treeStar(x, y, s, rot, t) { glowDot(x, y, 110 * s, 'rgba(255,220,90,.8)', 0.7); X.save(); X.translate(x, y); X.rotate(rot); star(0, 0, 54 * s, lgrad(0, -54 * s, 0, 54 * s, ['#fff27a', '#ffc21a', '#f59a0c']), 6); X.restore(); }
function poinsettia(x, gy, t, wob = 0) {
  X.save(); X.translate(x, gy); X.rotate(wob);
  poly([-62, 0, -74, -96, 74, -96, 62, 0], lgrad(0, -96, 0, 0, ['#e8b04a', '#b8782a']), 7); rr(-82, -112, 164, 26, 8, '#d89a3a', 6);
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.36, L = 130 + (i % 2) * 30; X.save(); X.translate(0, -110); X.rotate(a + Math.PI / 2 + Math.sin(t * 1.5 + i) * 0.03); ell(0, -L / 2, 34, L / 2, i % 2 ? '#2f8a4a' : '#e8203a', 6); X.restore(); }
  for (let i = 0; i < 5; i++) circ(-20 + i * 10, -128 - (i % 2) * 8, 7, '#ffd23f', 3);
  X.restore();
}

// ------------------------------- gift props ---------------------------------
// gift box: (x, gy) = bottom centre. o.lid = {dx, dy, rot} offset of the lid from its closed place, or null = closed.
function giftBox(x, gy, w, h, o = {}) {
  const { col = ['#4ab06a', '#2f8a4a'], rib = '#ffd23f', lid = null, lidOn = true, tag = null, sq = 0, rot = 0, bowS = 1, inside = null, shake = 0, t = 0, body = true } = o;
  X.save(); X.translate(x + Math.sin(t * 60) * shake * 4, gy); X.rotate(rot); X.scale(1 + sq, 1 - sq);
  if (inside) inside(-h);                                   // things coming out of the box, drawn behind the front
  if (body) {
    rr(-w / 2, -h, w, h, 8, lgrad(-w / 2, 0, w / 2, 0, col), 7);
    rr(-w * 0.08, -h, w * 0.16, h, 0, rib, 5);
    ell(-w * 0.28, -h * 0.75, w * 0.08, h * 0.05, 'rgba(255,255,255,.3)', 0, -0.4);
  }
  if (tag && body) { line(w / 2 - 12, -h + 14, w / 2 + 16, -h + 46, OL, 3); X.save(); X.translate(w / 2 + 22, -h + 60); X.rotate(0.28); rr(-24, -16, 48, 32, 6, '#fff8e8', 4); emblem(tag, 0, 0, 0.62); X.restore(); }
  if (lidOn) {
    const L = lid || { dx: 0, dy: 0, rot: 0 }, lh = Math.max(24, h * 0.22);
    X.save(); X.translate(L.dx, -h + L.dy); X.rotate(L.rot || 0);
    rr(-w / 2 - 10, -lh, w + 20, lh, 8, lgrad(0, -lh, 0, 0, [col[0], col[1]]), 7); rr(-w * 0.08, -lh, w * 0.16, lh, 0, rib, 5);
    if (bowS > 0) bow(0, -lh, (w / 170) * bowS, 0, rib);
    X.restore();
  }
  X.restore();
}
function springGlove(x, y, len, ang, s = 1, col = '#e8203a') {
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  if (len > 2) {
    const n = 8; X.beginPath(); X.moveTo(0, 0); for (let i = 1; i <= n * 2; i++) X.lineTo(i / (n * 2) * len, (i % 2 ? 1 : -1) * 15); X.lineTo(len, 0);
    X.lineJoin = 'round'; X.strokeStyle = OL; X.lineWidth = 11; X.stroke(); X.strokeStyle = '#cfd6de'; X.lineWidth = 5; X.stroke();
  }
  X.translate(len, 0);
  rr(-12, -26, 22, 52, 6, '#ffffff', 6);
  ell(34, 0, 38, 33, rgrad(34, 0, 42, ['#ff8a8a', col, '#a8102a']), 7);
  ell(22, -30, 15, 12, rgrad(22, -30, 15, ['#ff8a8a', col]), 6, 0.4);
  ell(42, -12, 11, 6, 'rgba(255,255,255,.55)', 0, -0.4);
  X.restore();
}
function crank(x, y, ang) { circ(x, y, 13, '#ffd23f', 5); const hx = x + Math.cos(ang) * 46, hy = y + Math.sin(ang) * 46; line(x, y, hx, hy, OL, 13); line(x, y, hx, hy, '#ffd23f', 6); circ(hx, hy, 13, '#e8203a', 5); return [hx, hy]; }
function sack(x, gy, t, o = {}) {
  const { wig = 0, open = false } = o, k = wig * Math.sin(t * 26);
  X.save(); X.translate(x, gy); X.rotate(k * 0.07); X.scale(1 + 0.06 * k, 1 - 0.06 * k);
  X.beginPath(); X.moveTo(-72, 0); X.quadraticCurveTo(-118, -92, -54, -165); X.lineTo(54, -165); X.quadraticCurveTo(118, -92, 72, 0); X.closePath();
  sty(lgrad(-100, 0, 100, 0, ['#2a1e2a', '#4a3444', '#2a1e2a']), 7); X.fill(); X.stroke();
  if (open) ell(0, -165, 56, 16, '#140c14', 6);
  else { poly([-54, -165, -32, -205, 32, -205, 54, -165], '#3a2a3a', 7); line(-44, -174, 44, -174, '#e8203a', 9); }
  emblem('grim', 0, -78, 1.7);
  X.restore();
}
function sackRim(x, gy) { return gy - 165; }
function jar(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-26, -60, 52, 66, 12, 'rgba(210,235,255,.65)', 5); rr(-22, -60 + 18, 44, 44, 8, 'rgba(255,120,220,.7)', 0); for (let i = 0; i < 8; i++) circ(-14 + (i % 4) * 9, -32 + Math.floor(i / 4) * 14, 3, XCOL[i % 5], 0); rr(-28, -72, 56, 16, 5, '#e8b04a', 5); X.restore(); }
function plug(x, y, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-14, -12, 28, 24, 5, '#f3e8d8', 4); line(14, -6, 26, -6, '#c8c8d0', 4); line(14, 6, 26, 6, '#c8c8d0', 4); X.restore(); }
function cord(t, end) { const x0 = XM.tree.x + 60, y0 = XM.tree.base - 30; X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + end[0]) / 2, Math.max(y0, end[1]) + 40, end[0] - 14, end[1]); X.strokeStyle = '#1e3a22'; X.lineWidth = 6; X.lineCap = 'round'; X.stroke(); }

// ------------------------------- effects ------------------------------------
function glitterCoat(R, t, k) {
  withAlpha(k, () => {
    X.save(); X.beginPath(); X.arc(0, 0, R * 0.98, 0, TAU); X.clip();
    X.fillStyle = 'rgba(255,110,220,.16)'; X.fillRect(-R, -R, 2 * R, 2 * R);
    const r = rng(5);
    for (let i = 0; i < 70; i++) { const a = r() * TAU, d = Math.sqrt(r()) * R, x = Math.cos(a) * d, y = Math.sin(a) * d, c = XCOL[i % 6], sz = 2.5 + 2.5 * r(); if (Math.abs(x) < R * 0.62 && y > -R * 0.5 && y < R * 0.45) continue; circ(x, y, sz, c, 0); }
    X.restore();
    for (let i = 0; i < 6; i++) { const tw = Math.sin(t * 7 + i * 2.3); if (tw > 0.4) star(Math.cos(i * 2.1) * R * 0.85, Math.sin(i * 1.7) * R * 0.85, 14 * tw, '#ffffff', 0, 0, 4, 0.3); }
  });
}
function glitterBurst(x, y, t0, t, n = 70, seed = 1, spd = 800, dur = 2.2, up = 1) {
  const a = t - t0; if (a < 0 || a > dur) return;
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 * up + (r() - 0.5) * 2.8, v = spd * (0.3 + r() * 0.8), c = XCOL[i % 6], ph = r() * 6;
    const px = x + Math.cos(ang) * v * (1 - Math.exp(-a * 3)) / 3 + Math.sin(a * 5 + ph) * 14, py = y + Math.sin(ang) * v * (1 - Math.exp(-a * 3)) / 3 + 120 * a * a;
    withAlpha(1 - a / dur, () => { if (i % 3 === 0) star(px, py, 9, c, 0, a * 6 + i, 4, 0.35); else { X.save(); X.translate(px, py); X.rotate(a * 9 + i); X.fillStyle = c; X.fillRect(-6, -3, 12, 6); X.restore(); } });
  }
}
function paperSwirl(x, y, w, h, k, t) { // wrapping-paper ribbons spinning around a box (k: 0..1 progress)
  if (k <= 0 || k >= 1) return;
  const a = Math.sin(k * Math.PI);
  for (let i = 0; i < 3; i++) {
    const ph = t * 14 + i * 2.1;
    withAlpha(a, () => { X.beginPath(); for (let j = 0; j <= 24; j++) { const u = j / 24, ang = ph + u * 4; X.lineTo(x + Math.cos(ang) * (w * 0.75), y - h * u * 1.1 + Math.sin(ang) * 18); } X.strokeStyle = ['#8a4ad8', '#ff3a4a', '#ffd23f'][i]; X.lineWidth = 16; X.lineCap = 'round'; X.stroke(); });
  }
}
function frontDOF(t, cam) { // blurred foreground decorations for depth (screen space, parallax faster than the set)
  const px = -(cam.x - 800) * 0.5 * cam.z, py = -(cam.y - 1200) * 0.25 * cam.z;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'blur(6px)';
  // gift box corner, bottom-left
  X.save(); X.translate(-30 + px * 0.6, 1960 + py); X.rotate(-0.1); rr(-60, -170, 240, 190, 10, lgrad(-60, 0, 180, 0, ['#e8394a', '#a81e30']), 8); rr(40, -170, 40, 190, 0, '#ffd23f', 6); rr(-60, -100, 240, 34, 0, '#ffd23f', 6); bow(60, -172, 1.3, 0.1, '#ffd23f'); X.restore();
  // bauble hanging from the top-right
  const sw = Math.sin(t * 1.4) * 0.05;
  X.save(); X.translate(1010 + px * 1.1, -40 + py * 0.5); X.rotate(sw); line(0, 0, 0, 170, '#d8c890', 4); X.translate(0, 230); circ(0, 0, 62, rgrad(0, 0, 66, ['#ffffff', '#5ad1ff', '#2a6ab8']), 6); rr(-18, -76, 36, 22, 5, '#d8c890', 5); X.restore();
  X.restore();
}
function lightRays(cx, cy, r, a, t) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = a; for (let i = 0; i < 14; i++) { const ang = t * 0.2 + i / 14 * TAU; X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, r, ang, ang + 0.12); X.closePath(); const g = X.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,230,150,.35)'); g.addColorStop(1, 'rgba(255,230,150,0)'); X.fillStyle = g; X.fill(); } X.restore(); }
