'use strict';
// ---------------------------------------------------------------------------
// toyshop.js — magic snow globe + toy shop on a snowy evening (episode 34), lane 1600. Prefix ts. Needs space.js (floor, spPar), xmas.js (glowDot, giftBox), winter.js (pine).
//   tsShop(c, t)                       endless toy shop: window wall, toy shelves, low cubbies, hanging toys, tiled floor (repeats every TS.mod)
//   tsToy(kind, x, y, s, t)            small toys, (x, y) = bottom centre; tsHorse / tsTeddy / tsDrum / tsSoldier / tsRamp / tsRack: big ones
//   tsInside(t, o)                     winter village inside the globe in its own world: centre (TS.cx, TS.cy), radius TS.R, ground = lane.
//                                      o = { back(), items(), storm 0..1, star 0..1 }.  Pure vector, so it can be drawn at any scale.
//   tsGlobe(x, y, r, rot, t, o)        the globe itself; o = { inside: tsInside options, base, star, turn, crack }
//   tsStar(x, y, r, rot, rot, t) / tsBeam(x0, y0, x1, y1, w, t, k)   the magic star button and its suction beam
// ---------------------------------------------------------------------------
const TS = { colors: ['#ff9a4a', '#ffc45e'], mod: 1300, cx: 6000, cy: 1186, R: 846 };
const TS_COL = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#6ada5a', '#b07aff', '#ff8a3a'];
// ------------------------------- toys ------------------------------------------------------------------
function tsToy(kind, x, y, s = 1, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s); const e = (a, b, r = 6) => { circ(a, b, r, OL, 0); circ(a + r * 0.3, b - r * 0.35, r * 0.35, '#fff', 0); };
  switch (kind) {
    case 'duck': ell(0, -34, 50, 34, '#ffd83a', 6); circ(26, -80, 30, '#ffd83a', 6); poly([50, -84, 78, -74, 50, -66], '#ff8a2a', 5); e(34, -88); ell(-12, -38, 22, 14, '#ffb92a', 4); break;
    case 'robot': rr(-34, -76, 68, 60, 10, '#8a9cff', 6); rr(-28, -130, 56, 48, 12, '#6adcff', 6); line(0, -130, 0, -150, OL, 5); circ(0, -154, 8, '#ff4a6a', 4); circ(-12, -108, 8, '#fff', 4); circ(12, -108, 8, '#fff', 4); rr(-26, -16, 20, 16, 4, '#ff4a6a', 5); rr(6, -16, 20, 16, 4, '#ff4a6a', 5); for (let i = 0; i < 3; i++) circ(-16 + i * 16, -46, 6, TS_COL[i], 3); break;
    case 'ball': circ(0, -48, 48, '#ffffff', 6); X.save(); X.beginPath(); X.arc(0, -48, 45, 0, TAU); X.clip(); for (let i = 0; i < 6; i += 2) { X.beginPath(); X.moveTo(0, -48); X.arc(0, -48, 60, i * TAU / 6 + 0.3, (i + 1) * TAU / 6 + 0.3); X.fillStyle = TS_COL[i / 2]; X.fill(); } X.restore(); circ(0, -48, 9, '#ffd23a', 4); break;
    case 'blocks': for (const [a, b, c] of [[-34, 0, 0], [34, 0, 2], [0, -62, 3]]) { rr(a - 31, b - 62, 62, 62, 8, TS_COL[c], 6); star(a, b - 30, 18, '#fff', 0); } break;
    case 'car': rr(-62, -48, 124, 34, 14, '#ff4a6a', 6); rr(-32, -80, 62, 38, 12, '#8ae8ff', 6); circ(-34, -14, 16, '#3a2a5a', 5); circ(34, -14, 16, '#3a2a5a', 5); break;
    case 'boat': poly([-62, -40, 62, -40, 40, 0, -40, 0], '#ff8a3a', 6); line(0, -40, 0, -130, OL, 8); poly([6, -128, 6, -52, 56, -52], '#fff', 6); poly([-6, -118, -6, -52, -44, -52], '#ff4a6a', 6); break;
    case 'bear': tsTeddy(0, 0, 0.62, '#c98aff'); break;
    case 'rocket': poly([-44, 0, -20, -50, -20, 0], '#ffd23a', 5); poly([44, 0, 20, -50, 20, 0], '#ffd23a', 5); X.beginPath(); X.moveTo(-28, -10); X.quadraticCurveTo(-34, -90, 0, -140); X.quadraticCurveTo(34, -90, 28, -10); X.closePath(); sty('#6ada5a', 6); X.fill(); X.stroke(); circ(0, -72, 13, '#fff', 5); break;
    case 'top': poly([-6, 0, 6, 0, 52, -50, -52, -50], '#3ac8ff', 6); ell(0, -52, 54, 16, '#ff4a6a', 6); line(0, -60, 0, -96, OL, 13); line(0, -60, 0, -96, '#ffd23a', 6); break;
    default: tsSoldier(0, 0, 0, 0.8);
  }
  X.restore();
}
function tsTeddy(x, y, s = 1, col = '#e08a4a', sq = 0) {   // sits, 190 tall
  X.save(); X.translate(x, y); X.scale(s * (1 + sq * 0.6), s * (1 - sq)); for (const d of [-1, 1]) { circ(d * 44, -164, 22, col, 6); circ(d * 44, -164, 10, '#ffd8b0', 0); ell(d * 56, -26, 34, 26, col, 6); circ(d * 62, -26, 13, '#ffd8b0', 0); }
  ell(0, -56, 62, 56, col, 6); ell(0, -50, 38, 36, '#ffd8b0', 0); for (const d of [-1, 1]) ell(d * 62, -76, 19, 32, col, 6, d * -0.5); circ(0, -128, 54, col, 6); ell(0, -112, 27, 21, '#ffe8cc', 5); ell(0, -121, 10, 7, OL, 0); for (const d of [-1, 1]) { circ(d * 23, -138, 7, OL, 0); circ(d * 23 + 2, -141, 2.5, '#fff', 0); }
  X.beginPath(); X.arc(0, -114, 9, 0.2, Math.PI - 0.2); sty(null, 4); X.stroke(); poly([0, -78, -30, -94, -30, -62], '#ff4a6a', 5); poly([0, -78, 30, -94, 30, -62], '#ff4a6a', 5); circ(0, -78, 8, '#ff4a6a', 5); X.restore();
}
function tsHorse(x, y, s = 1, rock = 0) {   // seat 150 above the floor, faces right
  X.save(); X.translate(x, y); X.scale(s, s); X.translate(0, -30); X.rotate(rock); X.translate(0, 30);
  X.beginPath(); X.moveTo(-130, -34); X.quadraticCurveTo(0, 22, 130, -34); X.strokeStyle = OL; X.lineWidth = 28; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ffd23a'; X.lineWidth = 15; X.stroke();
  for (const [a, b] of [[-62, -84], [58, 78]]) { line(a, -90, b, -20, OL, 32); line(a, -90, b, -20, '#ffffff', 19); }
  X.beginPath(); X.moveTo(-84, -120); X.quadraticCurveTo(-150, -130, -128, -58); sty(null, 22); X.stroke(); X.strokeStyle = '#ff6aa8'; X.lineWidth = 11; X.stroke();
  ell(0, -108, 92, 42, '#ffffff', 7); poly([40, -120, 74, -214, 118, -204, 100, -96], '#ffffff', 7); ell(112, -206, 46, 26, '#ffffff', 7, 0.35); poly([72, -226, 80, -256, 94, -226], '#ffffff', 6);
  for (let i = 0; i < 5; i++) circ(66 - i * 6, -216 + i * 22, 15, '#ff6aa8', 5); circ(108, -214, 6, OL, 0); circ(140, -200, 4, OL, 0); ell(-6, -146, 52, 15, '#3ac8ff', 6); rr(-28, -146, 48, 54, 8, '#3ac8ff', 6); star(-4, -118, 13, '#ffd23a', 0); for (const [a, b] of [[-62, -98], [44, -88], [-44, -126]]) circ(a, b, 8, '#ffc0d8', 0); X.restore();
}
function tsDrum(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-82, -104, 164, 96, 8, '#ff4a6a', 7); ell(0, -10, 82, 18, '#ff4a6a', 7); rr(-79, -60, 158, 48, 0, '#ff4a6a', 0); for (let i = 0; i < 5; i++) { line(-72 + i * 36, -92, -54 + i * 36, -18, '#ffe9a0', 5); line(-36 + i * 27, -92, -54 + i * 36, -18, '#ffe9a0', 5); } ell(0, -104, 86, 21, '#ffd23a', 7); ell(0, -106, 70, 14, '#fff8e6', 5); X.restore(); }
function tsSoldier(x, y, rot = 0, s = 1, i = 0) { X.save(); X.translate(x, y - 58 * s); X.rotate(rot); X.scale(s, s); rr(-20, 32, 17, 26, 5, '#3a3a8a', 5); rr(3, 32, 17, 26, 5, '#3a3a8a', 5); rr(-25, -14, 50, 50, 9, i % 2 ? '#3a8aff' : '#ff3a4a', 6); line(0, -10, 0, 32, '#ffd23a', 5); circ(0, -30, 20, '#ffd8b0', 6); rr(-19, -76, 38, 38, 8, '#2a2a4a', 6); rr(-19, -48, 38, 9, 2, '#ffd23a', 4); circ(-7, -28, 3, OL, 0); circ(7, -28, 3, OL, 0); line(-6, -19, 6, -19, OL, 3); X.restore(); }
function tsRamp(x0, x1, y, h) {   // open picture book as a ramp, high end right
  poly([x0, y, x1, y - h, x1 + 22, y - h + 6, x1 + 22, y], '#3a6ae0', 8); for (let i = 1; i < 5; i++) line(x0 + 40 * i, y - 5, x1 + 14, y - h + 8 + i * (h - 12) / 5, '#fff6e0', 5); poly([x0 - 14, y - 2, x1, y - h - 10, x1 + 4, y - h + 6, x0, y + 6], '#ff5a8a', 7);
}
function tsRack(x, y0, ball) {   // tall rack on the right with a plank sticking out to the left (the plank is at y0)
  const g = SP.ground; rr(x - 20, 200, 300, g - 200, 10, '#a860e8', 9); for (let i = 0; i < 6; i++) { const y = 330 + i * 235; rr(x + 8, y - 190, 244, 196, 10, i % 2 ? '#ffe2a0' : '#a8f0e8', 7); tsToy(['robot', 'duck', 'blocks', 'rocket', 'ball', 'car'][i], x + 130, y + 4, 1.1, 0); }
  poly([x - 10, y0 + 90, x - 10, y0 + 20, x - 80, y0 + 20], '#ffd23a', 7); rr(x - 135, y0, 145, 26, 9, '#ff5a8a', 8);
}
function tsBowl(x, y, r, rot) { circ(x, y, r, rgrad(x, y, r, ['#8a8aff', '#4a3ad0', '#2a1a8a']), 7); for (let i = 0; i < 3; i++) circ(x + Math.cos(rot + i * 0.7) * r * 0.45, y + Math.sin(rot + i * 0.7) * r * 0.45, r * 0.12, '#160a4a', 0); ell(x - r * 0.35, y - r * 0.5, r * 0.25, r * 0.12, 'rgba(255,255,255,.6)', 0, -0.6); }
// ------------------------------- shop --------------------------------------------------------------------
function tsWindow(x, y, w, h, t) {
  glowDot(x, y - h * 0.4, w * 1.2, '#8ac8ff', 0.35); const P = new Path2D(`M${x - w / 2} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2}V${y}Z`); X.save(); X.clip(P); X.fillStyle = lgrad(0, y - h, 0, y, ['#2a1a8a', '#6a3ad0', '#ff8ac0']); X.fillRect(x - w, y - h, 2 * w, h);
  circ(x + w * 0.22, y - h * 0.72, 40, '#fff2b0', 0); for (let i = 0; i < 9; i++) circ(x - w / 2 + hash(i * 3) * w, y - h + hash(i * 5) * h * 0.6, 3, '#fff', 0); ell(x - 60, y + 20, w * 0.6, 110, '#e8f0ff', 0); ell(x + 110, y + 30, w * 0.5, 90, '#ffffff', 0); pine(x - 90, y - 50, 0.32); pine(x + 100, y - 40, 0.42);
  for (let i = 0; i < 22; i++) { const v = (hash(i) + t * (0.1 + 0.08 * hash(i * 7))) % 1; circ(x - w / 2 + ((hash(i * 11) * w + 20 * Math.sin(t + i)) % w), y - h + v * h, 4 + 3 * hash(i * 2), '#fff', 0); } X.restore();
  X.lineWidth = 34; X.strokeStyle = OL; X.stroke(P); X.lineWidth = 20; X.strokeStyle = '#ffffff'; X.stroke(P); line(x, y, x, y - h, OL, 20); line(x, y, x, y - h, '#fff', 9); line(x - w / 2, y - h * 0.45, x + w / 2, y - h * 0.45, OL, 20); line(x - w / 2, y - h * 0.45, x + w / 2, y - h * 0.45, '#fff', 9); rr(x - w / 2 - 34, y - 6, w + 68, 34, 12, '#ffffff', 7);
}
function tsShop(c, t) {
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#12a8b4'; X.fillRect(0, 0, W, H); X.restore();
  spPar(c, t, SP.f0, () => {
    const bot = SP.horizon + (SP.ground - SP.horizon) * SP.f0, hw = 640 / c.z + 60, x0 = c.x * SP.f0 - hw, x1 = c.x * SP.f0 + hw, y0 = -700, M = TS.mod * SP.f0;
    X.fillStyle = lgrad(0, y0, 0, bot, ['#0a7aa8', '#14b0b8', '#3ad8c8']); X.fillRect(x0, y0, x1 - x0, bot - y0);
    for (let i = Math.floor(x0 / 130); i * 130 < x1; i++) { X.fillStyle = 'rgba(255,255,255,.10)'; X.fillRect(i * 130, y0, 65, bot - y0); if (c.z < 2) for (let j = 0; j < 9; j++) star(i * 130 + 97, 60 + j * 150 + (i % 2) * 75, 12, 'rgba(255,240,160,.55)', 0, i); }
    rr(x0 - 20, 1150, x1 - x0 + 40, bot - 1150, 0, '#ff86b8', 0); for (let i = Math.floor(x0 / 86); i * 86 < x1; i++) rr(i * 86 + 10, 1190, 66, bot - 1230, 14, '#ffa4cc', 4, 0, '#e85a98'); rr(x0 - 20, 1138, x1 - x0 + 40, 26, 0, '#ffffff', 7); rr(x0 - 20, bot - 26, x1 - x0 + 40, 30, 0, '#ffffff', 7);
    const K = ['duck', 'robot', 'ball', 'blocks', 'car', 'boat', 'bear', 'rocket', 'top', 'soldier'];
    for (let m = Math.floor((x0 - 60) / M); m * M < x1; m++) {
      const o = m * M, q = i => K[Math.floor(hash(m * 17 + i * 5.3) * 9.99)];
      if (o + 560 > x0 - 260 && o + 160 < x1 + 260) tsWindow(o + 330, 1030, 330, 520, t);
      // shelves
      for (const [k, y] of [[0, 480], [1, 745], [2, 1010]]) { const a = o + 575, w = 420; if (a > x1 || a + w < x0) continue; glowDot(a + w / 2, y - 90, 220, '#ffe9a0', 0.25); for (const d of [50, w - 50]) poly([a + d - 12, y + 18, a + d + 12, y + 18, a + d, y + 62], '#ffd23a', 6); for (let i = 0; i < 3; i++) tsToy(K[(m * 4 + k * 3 + i + 40) % 10], a + 75 + i * 135, y + 2, 1.02, t); rr(a - 10, y, w + 20, 26, 9, '#ff5a8a', 7); }
      // low cubbies
      for (const [a, n] of [[o + 40, 2], [o + 600, 2]]) { if (a > x1 || a + n * 180 < x0) continue; rr(a - 14, 1196, n * 180 + 28, bot - 1200, 14, '#ffffff', 8); for (let i = 0; i < n; i++) { rr(a + i * 180 + 6, 1216, 168, bot - 1250, 14, ['#7ae0ff', '#ffe27a', '#b8f08a', '#d0a8ff'][(m * 2 + i + (a > o + 300 ? 1 : 0) + 40) % 4], 6); tsToy(q(i + a), a + i * 180 + 90, bot - 38, 1.25, t); } }
      // hanging toys
      const sw = Math.sin(t * 1.3 + m * 2) * 0.05; for (const [x, L, k] of [[o + 70, 330, 0], [o + 545, 200, 1], [o + 800, 250, 2]]) { X.save(); X.translate(x, -500); X.rotate(sw * (k ? 1 : -1)); line(0, 0, 0, L + 500, OL, 5); X.translate(0, L + 500); if (k === 0) { ell(0, 40, 130, 24, '#ffd23a', 7); rr(-70, 16, 140, 48, 22, '#ff5a5a', 7); poly([-64, 22, -104, -20, -84, 40], '#ffd23a', 6); circ(80, 40, 12, '#fff', 5); ell(84, 40, 8, 46 * Math.abs(Math.sin(t * 30)) + 6, 'rgba(255,255,255,.7)', 3); } else if (k === 1) { glowDot(0, 40, 170, '#fff0a0', 0.6); poly([-60, 40, -30, -6, 30, -6, 60, 40], '#b07aff', 7); circ(0, 46, 24, '#fff6c0', 6); } else { circ(0, 50, 52, '#ffd8f0', 7); ell(0, 50, 86, 16, null, 14); X.beginPath(); X.ellipse(0, 50, 86, 16, 0.15, 0, TAU); X.strokeStyle = '#ffd23a'; X.lineWidth = 7; X.stroke(); } X.restore(); }
    }
    for (let a = Math.floor(x0 / 430) * 430; a < x1; a += 430) { X.beginPath(); X.moveTo(a, 90); X.quadraticCurveTo(a + 215, 250, a + 430, 90); X.strokeStyle = OL; X.lineWidth = 6; X.stroke(); for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6, x = a + 430 * u, y = 90 + 320 * u * (1 - u); poly([x - 28, y, x + 28, y, x, y + 56], TS_COL[(i + Math.abs(a / 430)) % 6], 6); } }
  });
  applyCam(c, t); spGrid(c, spFloorWorld, TS.colors[0], TS.colors[1], y => y > c.y + H / (2 * c.z) + 120);
}
// ------------------------------- the world inside --------------------------------------------------------
function tsHome(x, y, s, col, rf, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -150, 180, 150, 8, col, 8); poly([-124, -140, 0, -262, 124, -140], rf, 8); X.beginPath(); X.moveTo(-130, -138); X.lineTo(0, -272); X.lineTo(130, -138); X.quadraticCurveTo(100, -128, 78, -158); X.quadraticCurveTo(40, -150, 0, -206); X.quadraticCurveTo(-40, -150, -78, -158); X.quadraticCurveTo(-100, -128, -130, -138); X.closePath(); sty('#ffffff', 7); X.fill(); X.stroke(); glowDot(-40, -84, 80, '#ffe07a', 0.5); rr(-66, -112, 50, 54, 10, '#ffe98a', 6); line(-41, -112, -41, -58, OL, 5); rr(18, -96, 50, 96, 22, '#8a4a2a', 6); circ(56, -46, 5, '#ffd23a', 3); X.restore(); }
function tsInside(t, o = {}) {
  const { cx, cy, R } = TS, g = SP.ground; X.save(); X.beginPath(); X.arc(cx, cy, R, 0, TAU); X.clip();
  X.fillStyle = lgrad(0, cy - R, 0, g, ['#4a6af0', '#8a8aff', '#ffb0e0']); X.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  if (o.back) { o.back(); X.fillStyle = 'rgba(130,150,255,.20)'; X.fillRect(cx - R, cy - R, 2 * R, 2 * R); }
  for (const [x, y, k, v] of [[-420, -330, 0.75, 9], [330, -470, 0.6, 7], [560, -170, 0.8, 11], [-640, -60, 0.6, 8], [40, -90, 0.5, 10], [-120, -590, 0.5, 6]]) if (!o.back) { X.save(); X.translate(cx + x + 40 * Math.sin(t * 0.25 + v), cy + y); X.scale(k, k); for (const [a, b, r] of [[-110, 10, 52], [-40, -26, 74], [50, -16, 66], [120, 14, 46]]) circ(a, b, r, 'rgba(255,255,255,.55)', 0); X.restore(); }
  for (const [x, y, rx, ry, q] of [[-560, 460, 420, 260, '#b8c8ff'], [520, 470, 460, 270, '#c8d4ff'], [0, 520, 520, 210, '#d8e2ff']]) ell(cx + x, cy + y, rx, ry, q, 7);
  for (const [x, y, s] of [[-640, 250, 0.72], [-470, 262, 0.6], [-120, 300, 0.42], [150, 300, 0.36], [450, 262, 0.62], [690, 262, 0.76]]) pine(cx + x, cy + y + 30, s); tsHome(cx - 395, g - 66, 1.05, '#ff6a5a', '#b03a8a', t); tsHome(cx + 350, g - 66, 1.0, '#ffc23a', '#3a7ae0', t);
  X.beginPath(); X.moveTo(cx - R, g - 40); for (let i = 0; i <= 12; i++) X.quadraticCurveTo(cx - R + (i + 0.5) * R / 6, g - 62 + 14 * Math.sin(i * 2.1), cx - R + (i + 1) * R / 6, g - 44); X.lineTo(cx + R, cy + R); X.lineTo(cx - R, cy + R); X.closePath(); sty(lgrad(0, g - 60, 0, cy + R, ['#ffffff', '#dfeaff', '#a8c0f8']), 8); X.fill(); X.stroke();
  for (let i = 0; i < 9; i++) ell(cx - 640 + i * 160, g + 90 + 60 * hash(i), 60, 9, 'rgba(120,150,230,.35)', 0);
  tsStar(cx, cy - R + 40, 62, Math.PI, t, o.star == null ? 0.35 : o.star);
  if (o.items) o.items();
  const st = o.storm || 0; for (let i = 0; i < 70; i++) { const a = hash(i * 3) * TAU + t * (3 + 3 * hash(i)) , q = 0.25 + 0.7 * hash(i * 7), v = (hash(i * 5) + t * (0.05 + 0.06 * hash(i * 9))) % 1, x = lerp(cx - R + ((hash(i * 11) * 2 * R + 60 * Math.sin(t + i)) % (2 * R)), cx + Math.cos(a) * q * R, st), y = lerp(cy - R + v * 2 * R * 0.76, cy + Math.sin(a) * q * R, st); circ(x, y, (7 + 8 * hash(i * 2)) * (1 + 0.8 * st), '#ffffff', 0); }
  X.restore();
}
function tsSparks(x, y, t0, t, n = 10, rad = 180, dur = 0.8) { const k = (t - t0) / dur; if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + hash(i) * 0.8, r = rad * E.o(k) * (0.6 + 0.4 * hash(i * 3)); withAlpha(1 - k * k, () => { star(x + Math.cos(a) * r, y + Math.sin(a) * r, 22 * (1 - 0.6 * k), i % 2 ? '#ffffff' : '#ffe14a', 0, t * 4 + i, 4, 0.35); }); } }
function tsStar(x, y, r, rot, t, glow = 0.4) { if (glow > 0) glowDot(x, y, r * (2 + glow), '#ffe14a', Math.min(1, glow) * (0.8 + 0.2 * Math.sin(t * 8))); star(x, y, r, '#ffd21a', Math.max(3, r * 0.14), rot); star(x, y, r * 0.55, '#fff2a0', 0, rot); }
function tsGlass(x, y, r) { withAlpha(0.13, () => circ(x, y, r, '#8ae0ff', 0)); X.beginPath(); X.arc(x, y, r * 0.8, Math.PI * 1.08, Math.PI * 1.36); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = r * 0.09; X.lineCap = 'round'; X.stroke(); X.beginPath(); X.arc(x, y, r * 0.8, Math.PI * 1.42, Math.PI * 1.47); X.stroke(); X.beginPath(); X.arc(x, y, r * 0.86, 0.3, 1.2); X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = r * 0.05; X.stroke(); circ(x, y, r, null, 13); circ(x, y, r - 5, null, 5, '#d8f6ff'); }
function tsBase(r, turn = 0) { poly([-r * 0.72, r * 0.72, r * 0.72, r * 0.72, r * 0.92, r * 1.3, -r * 0.92, r * 1.3], '#8a4af0', 7); rr(-r * 0.8, r * 0.64, r * 1.6, r * 0.2, r * 0.08, '#ffd23a', 6); rr(-r * 0.98, r * 1.2, r * 1.96, r * 0.18, r * 0.08, '#ffd23a', 6); for (const d of [-0.45, 0, 0.45]) star(d * r, r * 1.02, r * 0.12, '#ff8ad0', 0); }
function tsGlobe(x, y, r, rot, t, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); if (o.base !== false) tsBase(r); if (o.star !== false) { rr(-r * 0.2, -r * 1.12, r * 0.4, r * 0.24, r * 0.06, '#8a4af0', 6); tsStar(0, -r * 1.24, r * 0.27 * (o.big || 1), (o.turn || 0), t, o.glow == null ? 0.4 : o.glow); }
  X.save(); X.rotate(-rot * (o.level || 0)); const k = r / TS.R; X.scale(k, k); X.translate(-TS.cx, -TS.cy); tsInside(t, o.inside || {}); X.restore(); X.restore(); tsGlass(x, y, r);
}
function tsBeam(x0, y0, x1, y1, w, t, k = 1) {   // cone of light from the star to the target, rings run back into the star
  if (k <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); X.save(); X.translate(x0, y0); X.rotate(a); withAlpha(k, () => {
    for (const [q, m] of [['rgba(255,120,220,.45)', 1.25], ['rgba(255,225,80,.6)', 0.95], ['rgba(255,255,230,.75)', 0.5]]) poly([0, -20, L, -w * m, L + w * 0.35 * m, 0, L, w * m, 0, 20], q, 0);
    for (let i = 0; i < 6; i++) { const u = 1 - (t * 3.2 + i / 6) % 1; X.beginPath(); X.ellipse(L * u, 0, 8 + w * 0.28 * u, 8 + w * u, 0, 0, TAU); X.strokeStyle = i % 2 ? '#ffffff' : '#ff6ad0'; X.lineWidth = 4 + 7 * u; X.stroke(); } for (let i = 0; i < 10; i++) { const u = 1 - (t * 2.6 + hash(i)) % 1; star(L * u, w * u * Math.sin(t * 9 + i * 2), 6 + 12 * u, i % 2 ? '#fff' : '#ffe14a', 0, t * 6 + i); } }); X.restore();
}
