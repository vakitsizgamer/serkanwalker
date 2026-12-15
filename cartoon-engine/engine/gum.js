'use strict';
// ---------------------------------------------------------------------------
// gum.js — candy playroom for "Bubble Gum" (episode 14).
//   Same set look as heatwave.js (the standing reference): a saturated raspberry wall with a candy pattern,
//   a mint wainscot, dense colourful props at several heights, a perspective ceiling and checker floor (2.5D).
//   No blurred foreground plane (the user found it tiring).
//   Selective 3D: gmFan() projects the ceiling-fan blades from a real angle (they turn in a horizontal plane),
//   so a character stuck to a blade circles in front of and behind the hub.
// Room: ceiling y = GM.ceil, wall base GM.wallBase, lane 1600; gumball machine, fan, switch positions are set
// by the episode.
// ---------------------------------------------------------------------------
const GM = { lane: 1600, wallBase: 1450, ceil: 440, left: -900, right: 3400, gum: '#ff6aa8', gumD: '#e0407e', gumL: '#ffb0d0' };
const GM_BALL = ['#ff4a5a', '#ffd23a', '#4ad8ff', '#7dff7a', '#ff8af0', '#ff9a3a', '#b48aff', '#ffffff'];

// ------------------------------- back plane ----------------------------------
function gmBack(t, cam) {
  const L = GM.left - 1500, WD = GM.right - GM.left + 3000, C = GM.ceil, WB = GM.wallBase, BAND = 1240;
  // ceiling: warm cream boards converging toward the camera (2.5D, mirror of the floor)
  X.fillStyle = lgrad(0, -900, 0, C, ['#c85a9e', '#e07ab4', '#f09ac8']); X.fillRect(L, -1700, WD, C + 1700);
  for (let x = GM.left - 1400; x < GM.right + 1400; x += 170) { const xf = x + (x - cam.x) * 0.5; X.beginPath(); X.moveTo(x, C); X.lineTo(xf, -900); X.strokeStyle = 'rgba(150,50,100,.3)'; X.lineWidth = 4; X.stroke(); }
  for (const [yy, a] of [[C - 60, 0.25], [C - 160, 0.22], [C - 320, 0.2]]) line(L, yy, L + WD, yy, `rgba(150,50,100,${a})`, 3);
  // wall: deep raspberry with candy stripes and swirl dots
  X.fillStyle = lgrad(0, C, 0, BAND, ['#b81e6a', '#c8287a', '#b01c64']); X.fillRect(L, C, WD, BAND - C);
  for (let x = L; x < GM.right + 1500; x += 140) { X.fillStyle = 'rgba(255,255,255,.07)'; X.fillRect(x, C, 60, BAND - C); }
  for (let r = 0; r < 8; r++) for (let x = L + 70 + (r % 2) * 70; x < GM.right + 1500; x += 140) { const y = C + 70 + r * 92; circ(x, y, 15, 'rgba(255,220,240,.16)', 0); X.beginPath(); X.arc(x, y, 8, 0, 4.5); X.strokeStyle = 'rgba(184,30,106,.35)'; X.lineWidth = 3; X.stroke(); }
  // crown moulding (wall meets ceiling)
  rr(L, C - 10, WD, 34, 0, '#fff0f6', 6); for (let x = L + 20; x < GM.right + 1500; x += 50) rr(x, C + 24, 26, 18, 4, '#ffd0e4', 4);
  // bunting of little wrapped candies
  const BC = ['#ffd23a', '#4ad8ff', '#7dff7a', '#ff9a3a', '#ffffff', '#b48aff'];
  for (let x0 = -700; x0 < 3700; x0 += 600) {
    const x1 = x0 + 600, yA = 640, sag = 70; X.beginPath(); X.moveTo(x0, yA); X.quadraticCurveTo((x0 + x1) / 2, yA + sag * 2, x1, yA); X.strokeStyle = OL; X.lineWidth = 5; X.stroke();
    for (let i = 1; i < 7; i++) { const u = i / 7, px = lerp(x0, x1, u), py = yA + sag * 4 * u * (1 - u) + 22, c = BC[(i + Math.abs(Math.round(x0 / 600))) % 6]; X.save(); X.translate(px, py); X.rotate(Math.sin(t * 2 + i + x0) * 0.08); gmCandy(0, 0, 1, c); X.restore(); }
  }
  // big round window with a pastel town (parallax 0.35)
  gmWindow(t, cam, 2620, 860, 190);
  // shelves of candy jars (left of the fan) and a toy shelf (right)
  gmShelf(t, 1060, 980, 420, 1); gmShelf(t, 2020, 940, 360, 2);
  // pictures: a cupcake and a lollipop
  X.save(); X.translate(240, 860); rr(-110, -130, 220, 250, 10, '#ffd23a', 7); rr(-88, -108, 176, 206, 4, '#8fe0ff', 5); X.translate(0, 20);
  poly([-50, 0, 50, 0, 38, 60, -38, 60], '#ff8a3a', 5); for (const dx of [-36, 0, 36]) circ(dx, -10, 30, '#ffb0d0', 5); circ(0, -46, 18, '#ff3a4a', 5); X.restore();
  X.save(); X.translate(1560, 800); rr(-80, -100, 160, 190, 10, '#4ad8ff', 7); rr(-62, -82, 124, 154, 4, '#fff0a0', 5); line(0, 10, 0, 60, OL, 7); line(0, 10, 0, 60, '#ffffff', 3);
  circ(0, -20, 40, '#ff6aa8', 5); X.beginPath(); for (let a = 0; a < 12; a += 0.2) X.lineTo(Math.cos(a) * a * 3, -20 + Math.sin(a) * a * 3); X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.stroke(); X.restore();
  // candy clock
  X.save(); X.translate(3080, 820); for (let i = 0; i < 12; i++) { X.save(); X.rotate(i * TAU / 12); circ(0, -78, 14, GM_BALL[i % 7], 4); X.restore(); } circ(0, 0, 64, '#fff6fa', 6); line(0, 0, 0, -40, OL, 7); line(0, 0, 28, 14, OL, 7); circ(0, 0, 7, OL, 0); X.restore();
  // wainscot: mint panels with a candy-cane rail
  X.fillStyle = lgrad(0, BAND, 0, WB, ['#1aa88c', '#14907a']); X.fillRect(L, BAND, WD, WB - BAND);
  for (let x = L + 30; x < GM.right + 1500; x += 200) rr(x, BAND + 30, 160, WB - BAND - 80, 10, null, 4, 'rgba(0,60,50,.4)');
  X.save(); X.beginPath(); X.rect(L, BAND - 16, WD, 28); X.clip(); X.fillStyle = '#ffffff'; X.fillRect(L, BAND - 16, WD, 28); for (let x = L; x < GM.right + 1500; x += 44) poly([x, BAND - 16, x + 22, BAND - 16, x + 2, BAND + 12, x - 20, BAND + 12], '#ff3a5a', 0); X.restore();
  line(L, BAND - 16, L + WD, BAND - 16, OL, 5); line(L, BAND + 12, L + WD, BAND + 12, OL, 5);
  // things standing against the wall: toy chest, giant lollipop plant, teddy, sofa, lamp
  gmChest(-60, WB); gmPotLolly(t, 330, WB); gmSofa(2380, WB); gmLamp(t, 2980, WB); gmTeddy(3260, WB);
  // baseboard
  X.fillStyle = '#fff0f6'; X.fillRect(L, WB - 36, WD, 36); line(L, WB - 36, L + WD, WB - 36, OL, 5);
}
function gmCandy(x, y, s, c) { X.save(); X.translate(x, y); X.scale(s, s); poly([-34, -12, -20, 0, -34, 12], c, 4); poly([34, -12, 20, 0, 34, 12], c, 4); ell(0, 0, 22, 15, c, 4); line(-8, -12, 4, 12, 'rgba(255,255,255,.6)', 4); X.restore(); }
function gmWindow(t, cam, x, y, r) {
  X.save(); X.beginPath(); X.arc(x, y, r, 0, TAU); X.clip();
  X.fillStyle = lgrad(0, y - r, 0, y + r, ['#3ab0ff', '#8ad8ff', '#d4f2ff']); X.fillRect(x - r, y - r, 2 * r, 2 * r);
  X.save(); X.translate((cam.x - x) * 0.65, (cam.y - 1100) * 0.65 * 0.6);
  circ(x + 70, y - 90, 40, '#fff3a0', 5);
  for (let i = 0; i < 4; i++) { const cx = x - 260 + ((t * 20 + i * 180) % 520), cy = y - 40 - (i % 2) * 60; for (const [dx, rr2] of [[-30, 26], [0, 36], [32, 26]]) circ(cx + dx, cy, rr2, '#ffffff', 0); }
  const R = rng(9), COL = ['#ffb0c8', '#ffe08a', '#b0ffd0', '#c8b0ff', '#ffc890'];
  for (let i = 0; i < 9; i++) { const bx = x - 330 + i * 80 + R() * 20, bh = 70 + R() * 110; rr(bx, y + r - bh, 66, bh + 30, 4, COL[i % 5], 4); poly([bx - 6, y + r - bh, bx + 33, y + r - bh - 36, bx + 72, y + r - bh], ['#ff5a6a', '#5a8aff', '#ff9a3a'][i % 3], 4); }
  X.restore(); X.restore();
  circ(x, y, r, null, 22, '#fff0f6'); circ(x, y, r + 11, null, 6); circ(x, y, r - 11, null, 5); line(x - r, y, x + r, y, '#fff0f6', 14); line(x, y - r, x, y + r, '#fff0f6', 14);
  // curtains tied back
  for (const sd of [-1, 1]) { const xa = x + sd * (r + 30); X.save(); X.translate(xa, y - r - 40); X.beginPath(); X.moveTo(-50, 0); X.lineTo(50, 0); X.quadraticCurveTo(10 * sd + Math.sin(t * 1.3) * 5, r + 40, 30 * sd, 2 * r + 60); X.lineTo(-20 * sd, 2 * r + 60); X.quadraticCurveTo(-30 * sd, r, -50, 0); X.closePath(); sty('#ffd23a', 6); X.fill(); X.save(); X.clip(); for (let i = -3; i < 4; i++) { X.fillStyle = '#ff9a3a'; X.fillRect(i * 34, 0, 16, 2 * r + 80); } X.restore(); X.stroke(); X.restore(); }
  rr(x - r - 100, y - r - 50, 2 * r + 200, 18, 9, '#c8783a', 5);
}
function gmShelf(t, x, y, w, seed) {
  rr(x - w / 2, y, w, 22, 6, '#ffffff', 6); for (const bx of [x - w / 2 + 40, x + w / 2 - 40]) poly([bx - 14, y + 22, bx + 14, y + 22, bx, y + 60], '#ffffff', 5);
  const R = rng(seed * 31 + 7);
  for (let i = 0, xx = x - w / 2 + 50; xx < x + w / 2 - 30; i++) {
    const kind = (i + seed) % 3;
    if (kind === 0) { // candy jar
      rr(xx - 34, y - 96, 68, 96, 14, 'rgba(220,248,255,.75)', 5); rr(xx - 26, y - 110, 52, 16, 5, GM_BALL[(i + seed) % 7], 4);
      for (let k = 0; k < 7; k++) circ(xx - 18 + (k % 3) * 18, y - 16 - Math.floor(k / 3) * 20 - (k % 2) * 4, 9, GM_BALL[Math.floor(R() * 7)], 2);
      ell(xx - 18, y - 70, 6, 16, 'rgba(255,255,255,.7)', 0); xx += 84;
    } else if (kind === 1) { // lollipop bunch in a cup
      rr(xx - 26, y - 50, 52, 50, 8, '#7a3ae0', 5); for (let k = 0; k < 3; k++) { const a = -0.4 + k * 0.4; line(xx, y - 40, xx + Math.sin(a) * 70, y - 40 - Math.cos(a) * 70, '#ffffff', 5); circ(xx + Math.sin(a) * 80, y - 40 - Math.cos(a) * 80, 20, GM_BALL[(k + i) % 7], 4); } xx += 74;
    } else { // stack of wrapped bars
      for (let k = 0; k < 3; k++) rr(xx - 34 + k * 4, y - 22 - k * 22, 64, 22, 5, GM_BALL[(k * 2 + i) % 7], 4); xx += 80;
    }
  }
}
function gmChest(x, y) { X.save(); X.translate(x, y); rr(-130, -170, 260, 170, 16, '#4a8aff', 7); rr(-140, -200, 280, 54, 18, '#ffd23a', 7); for (const dx of [-80, 0, 80]) star(dx, -90, 24, ['#ff4a5a', '#ffffff', '#7dff7a'][(dx / 80 + 1) | 0], 4); rr(-20, -160, 40, 30, 6, '#ff8a3a', 5);
  circ(-60, -226, 30, '#ff4a5a', 5); line(-60, -256, -60, -246, OL, 4); rr(30, -250, 60, 50, 6, '#7dff7a', 5); X.restore(); }
function gmPotLolly(t, x, y) { X.save(); X.translate(x, y); poly([-60, -100, 60, -100, 46, 0, -46, 0], '#ff8a3a', 6); rr(-68, -112, 136, 22, 8, '#ffb060', 5);
  for (const [dx, h, c, s] of [[-30, 300, '#ff4a8a', 46], [20, 380, '#4ad8ff', 54], [48, 240, '#ffd23a', 40]]) { line(dx, -100, dx, -h, '#ffffff', 10); line(dx, -100, dx, -h, OL, 3); X.save(); X.translate(dx, -h - s * 0.8); X.rotate(t * 0.3 + dx); circ(0, 0, s, c, 6); X.beginPath(); for (let a = 0; a < 14; a += 0.2) X.lineTo(Math.cos(a) * a * s / 15, Math.sin(a) * a * s / 15); X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.stroke(); X.restore(); }
  X.restore(); }
function gmSofa(x, y) { X.save(); X.translate(x, y + 20); rr(-260, -300, 520, 200, 50, '#7a3ae0', 7); for (const dx of [-120, 0, 120]) rr(dx - 56, -270, 112, 140, 30, '#9a5af0', 5);
  rr(-290, -170, 580, 120, 30, '#8a48ea', 7); rr(-320, -230, 90, 200, 40, '#7a3ae0', 7); rr(230, -230, 90, 200, 40, '#7a3ae0', 7);
  rr(-150, -250, 110, 90, 26, '#ffd23a', 6); circ(-95, -205, 18, '#ff4a5a', 0); rr(60, -240, 100, 80, 24, '#4ad8ff', 6); for (const dx of [-250, 250]) rr(dx - 14, -50, 28, 40, 6, '#c8783a', 5); X.restore(); }
function gmLamp(t, x, y) { X.save(); X.translate(x, y); rr(-50, -24, 100, 24, 8, '#ffd23a', 5); line(0, -24, 0, -470, OL, 14); line(0, -24, 0, -470, '#ff6aa8', 7);
  withAlpha(0.35, () => { const g = X.createRadialGradient(0, -470, 10, 0, -470, 200); g.addColorStop(0, 'rgba(255,250,200,1)'); g.addColorStop(1, 'rgba(255,250,200,0)'); X.fillStyle = g; X.fillRect(-200, -670, 400, 400); });
  poly([-90, -440, 90, -440, 56, -560, -56, -560], '#7dff7a', 6); for (let i = -2; i <= 2; i++) circ(i * 34, -440, 10, '#ff4a8a', 3); X.restore(); }
function gmTeddy(x, y) { X.save(); X.translate(x, y); ell(0, -70, 70, 72, '#c8783a', 6); for (const dx of [-60, 60]) circ(dx, -16, 28, '#c8783a', 5); circ(0, -180, 58, '#c8783a', 6); for (const dx of [-44, 44]) circ(dx, -228, 22, '#c8783a', 5);
  ell(0, -164, 26, 18, '#f6d0a0', 4); circ(0, -172, 8, OL, 0); circ(-20, -192, 7, OL, 0); circ(20, -192, 7, OL, 0); rr(-30, -132, 60, 18, 8, '#ff4a5a', 4); X.restore(); }

// ------------------------------- floor ----------------------------------------
function gmFloor(cam) {
  const y0 = GM.wallBase, yk = 1830, y1 = 2700, k = 0.5;
  X.fillStyle = lgrad(0, y0, 0, yk, ['#ffe6a0', '#ffd27a']); X.fillRect(GM.left - 1500, y0, GM.right - GM.left + 3000, 1400);
  const rows = [y0, 1505, 1575, 1665, 1775, yk];
  for (let r = 0; r < rows.length - 1; r++) {
    const ya = rows[r], yb = rows[r + 1], ka = k * (ya - y0) / (y1 - y0), kb = k * (yb - y0) / (y1 - y0);
    for (let x = GM.left - 1400, i = 0; x < GM.right + 1400; x += 150, i++) {
      if ((i + r) % 2) continue;
      const xa0 = x + (x - cam.x) * ka, xa1 = x + 150 + (x + 150 - cam.x) * ka, xb0 = x + (x - cam.x) * kb, xb1 = x + 150 + (x + 150 - cam.x) * kb;
      X.beginPath(); X.moveTo(xa0, ya); X.lineTo(xa1, ya); X.lineTo(xb1, yb); X.lineTo(xb0, yb); X.closePath(); X.fillStyle = r % 2 ? '#3ac8b0' : '#ff8ab8'; X.fill();
    }
  }
  for (const yy of rows) line(GM.left - 1500, yy, GM.right + 1500, yy, 'rgba(120,40,60,.3)', 3);
  line(GM.left - 1500, y0, GM.right + 1500, y0, OL, 5);
}
// round rug in perspective: rings of colour
function gmRug(x, w, cam) {
  const yc = GM.lane + 5, ry = 62, k = 0.5 * (yc - GM.wallBase) / (2700 - GM.wallBase), cx = x + (x - cam.x) * k * 0.5;
  for (const [f, c] of [[1, '#7a3ae0'], [0.8, '#ffd23a'], [0.6, '#ff4a8a'], [0.4, '#4ad8ff'], [0.2, '#ffffff']]) ell(cx, yc, w / 2 * f, ry * f, c, f === 1 ? 6 : 0);
}

// ------------------------------- gumball machine -------------------------------
// (x, y) = floor point; o: shake (px), crank (angle), globe (false = removed), fill 0..1
const GMM = { globeR: 100 };
function gmGlobe(x, y, fill, t, s = 1, rot = 0, o2 = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); const r = GMM.globeR;
  circ(0, 0, r, 'rgba(225,248,255,.55)', 7);
  if (fill > 0) { X.save(); X.beginPath(); X.arc(0, 0, r - 5, 0, TAU); X.clip(); const top = r - 2 * r * fill; const R = rng(4);
    for (let row = 0; row < 12; row++) for (let i = 0; i < 9; i++) { const bx = -r + 14 + i * 26 + (row % 2) * 13, by = r - 12 - row * 22; if (by < top) continue; circ(bx, by, 13, GM_BALL[Math.floor(R() * 8)], 3); } X.restore(); }
  circ(0, 0, r, null, 7); ell(-r * 0.42, -r * 0.45, r * 0.22, r * 0.12, 'rgba(255,255,255,.8)', 0, -0.7); ell(r * 0.5, r * 0.3, r * 0.08, r * 0.18, 'rgba(255,255,255,.4)', 0, 0.3);
  if (!o2.noCap) { rr(-44, -r - 26, 88, 32, 10, '#ff3a4a', 6); circ(0, -r - 34, 14, '#ff3a4a', 5); }
  X.restore();
}
function gmMachine(x, y, o = {}, t = 0) {
  const sh = o.shake || 0, dx = Math.sin(t * 60) * sh, rot = Math.sin(t * 47) * sh * 0.004;
  X.save(); X.translate(x + dx, y); X.rotate(rot);
  // pedestal
  poly([-104, 0, 104, 0, 70, -120, -70, -120], '#ff3a4a', 7); rr(-124, -16, 248, 22, 10, '#c81e3a', 6);
  for (const yy of [-50, -86]) line(-60, yy, 60, yy, 'rgba(255,255,255,.35)', 5);
  // head box with coin slot, chute (front left) and crank (right side)
  rr(-104, -212, 208, 104, 22, '#ff3a4a', 7); rr(-104, -224, 208, 26, 12, '#ffd23a', 6);
  rr(8, -196, 64, 44, 10, '#e8e8f0', 5); rr(34, -188, 12, 28, 4, OL, 0);
  rr(-92, -152, 60, 40, 10, '#e8e8f0', 5); X.beginPath(); X.arc(-62, -124, 18, 0, Math.PI); X.fillStyle = '#3a1020'; X.fill();
  X.save(); X.translate(112, -165); rr(-14, -12, 24, 24, 6, '#e8e8f0', 5); X.rotate(o.crank || 0); line(0, 0, 0, -40, OL, 14); line(0, 0, 0, -40, '#e8e8f0', 8); circ(0, -44, 14, '#ffd23a', 5); circ(0, 0, 14, '#e8e8f0', 5); X.restore();
  X.restore();
  if (o.globe !== false) gmGlobe(x + dx, y - 224 - GMM.globeR + 8, o.fill == null ? 1 : o.fill, t, 1, rot);
}
const gmChute = x => [x - 62, GM.lane - 124];
const gmGlobePos = x => [x, GM.lane - 224 - GMM.globeR + 8];
const gmCrank = (x, a) => [x + 112 + Math.sin(a) * 44, GM.lane - 165 - Math.cos(a) * 44];
function gmBall(x, y, r = 18, c = GM.gum, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); circ(0, 0, r, c, 4); ell(-r * 0.35, -r * 0.4, r * 0.32, r * 0.18, 'rgba(255,255,255,.75)', 0, -0.5); X.restore(); }

// ------------------------------- gum -------------------------------------------
// bubble: centre, radius, wobble 0..1
function gmBubble(x, y, r, t, wob = 0.3) {
  if (r <= 1) return;
  const a = 1 + wob * 0.04 * Math.sin(t * 13), b = 1 - wob * 0.04 * Math.sin(t * 13);
  X.save(); X.translate(x, y); X.scale(a, b);
  const g = X.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r); g.addColorStop(0, '#ffd0e6'); g.addColorStop(0.55, '#ff86b8'); g.addColorStop(1, '#f2589a');
  withAlpha(0.93, () => circ(0, 0, r, g, Math.min(7, 3 + r * 0.03)));
  ell(-r * 0.4, -r * 0.42, r * 0.28, r * 0.14, 'rgba(255,255,255,.85)', 0, -0.6); ell(r * 0.45, r * 0.4, r * 0.08, r * 0.05, 'rgba(255,255,255,.5)', 0, -0.6);
  X.restore();
}
// pop: shreds of gum flying out from (x, y)
function gmPop(x, y, r, t0, t, n = 10) {
  const a = t - t0; if (a < 0 || a > 0.6) return;
  withAlpha(1 - a / 0.6, () => { for (let i = 0; i < n; i++) { const ang = i / n * TAU + hash(i) * 0.5, v = r * (2.2 + hash(i * 7)); X.save(); X.translate(x + Math.cos(ang) * v * a, y + Math.sin(ang) * v * a + 600 * a * a); X.rotate(ang + a * 8); ell(0, 0, r * 0.18, r * 0.08, GM.gum, 3); X.restore(); } });
  if (a < 0.12) star(x, y, r * 0.9 * (1 - a / 0.12) + 10, '#fff6fa', 5, 0.3, 8, 0.5);
}
// pink gum splat on a face, character-local coordinates (body centre 0,0): cap over the top, strands, drips
function gmGoo(R, k, t) {
  if (k <= 0) return;
  withAlpha(Math.min(1, k * 1.6), () => {
    const a0 = Math.PI + 0.25, a1 = TAU - 0.25, rr2 = R * 1.04; X.beginPath();
    for (let i = 0; i <= 14; i++) { const a = a0 + i / 14 * (a1 - a0); X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
    for (let i = 14; i >= 0; i--) { const u = i / 14, xx = lerp(Math.cos(a0) * rr2, Math.cos(a1) * rr2, u), dl = R * (0.12 + 0.22 * Math.max(0, Math.sin(u * 11 + 1))) * (0.85 + 0.15 * Math.sin(t * 3 + i)); X.lineTo(xx, -R * 0.12 + dl * k); }
    X.closePath(); sty(GM.gum, 5); X.fill(); X.stroke();
    ell(-R * 0.4, -R * 0.62, R * 0.25, R * 0.09, 'rgba(255,255,255,.65)', 0, -0.5);
    for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * R * 0.95, -R * 0.2); X.quadraticCurveTo(sd * R * 1.25, R * 0.3, sd * R * 1.05, R * 0.7); X.strokeStyle = OL; X.lineWidth = 10; X.stroke(); X.strokeStyle = GM.gum; X.lineWidth = 5; X.stroke(); }
  });
}
// stretchy gum strand between two points (thins as it stretches)
function gmStrand(x0, y0, x1, y1, w = 14) {
  const d = Math.hypot(x1 - x0, y1 - y0), lw = Math.max(5, w * Math.min(1, 160 / Math.max(1, d)) + 4);
  X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + x1) / 2 + 6, (y0 + y1) / 2, x1, y1); X.strokeStyle = OL; X.lineWidth = lw + 8; X.lineCap = 'round'; X.stroke(); X.strokeStyle = GM.gum; X.lineWidth = lw; X.stroke();
  X.beginPath(); X.moveTo(x0 - lw * 0.2, y0); X.quadraticCurveTo((x0 + x1) / 2 - lw * 0.15, (y0 + y1) / 2, x1 - lw * 0.2, y1); X.strokeStyle = 'rgba(255,255,255,.45)'; X.lineWidth = Math.max(2, lw * 0.25); X.stroke();
  circ(x0, y0, lw * 0.9, GM.gum, 4);
}

// ------------------------------- ceiling fan (selective 3D) ----------------------
// (x, yc) = ceiling mount; theta = blade angle; o: spin (0..1 speed for the blur), wob
const FAN = { rod: 130, L: 320 };
function gmFanBlades(x, y, theta, spin, front) {
  for (let k = 0; k < 4; k++) {
    const a = theta + k * Math.PI / 2, s = Math.sin(a), c = Math.cos(a);
    if ((s >= 0) !== front) continue;
    const tipX = x + c * FAN.L, tipY = y + s * FAN.L * 0.16, w = 26 + 10 * Math.abs(s), sc = 1 + 0.08 * s;
    withAlpha(1 - 0.55 * spin, () => { X.beginPath(); X.moveTo(x + c * 40, y - 8 + s * 6); X.lineTo(tipX, tipY - w * 0.5 * sc); X.quadraticCurveTo(tipX + c * 26, tipY, tipX, tipY + w * 0.5 * sc); X.lineTo(x + c * 40, y + 8 + s * 6); X.closePath(); sty(k % 2 ? '#ffd23a' : '#ff8ab8', 5); X.fill(); X.stroke(); });
  }
}
function gmFan(x, yc, theta, o = {}) {
  const y = yc + FAN.rod, spin = o.spin || 0, wob = o.wob || 0;
  X.save(); X.translate(x, yc); X.rotate(wob * 0.06); X.translate(-x, -yc);
  rr(x - 40, yc - 4, 80, 24, 8, '#ffffff', 5); line(x, yc + 18, x, y - 20, OL, 14); line(x, yc + 18, x, y - 20, '#e8e8f0', 7);
  if (!o.front) {
    if (spin > 0.2) withAlpha(0.3 * spin, () => ell(x, y, FAN.L + 20, FAN.L * 0.17, '#ffd0e6', 0));
    gmFanBlades(x, y, theta, spin, false);
    rr(x - 56, y - 30, 112, 56, 26, '#ff3a8a', 6); ell(x, y + 34, 40, 26, '#fff3a0', 5); for (let i = -1; i <= 1; i++) circ(x + i * 32, y - 4, 6, '#ffd23a', 0);
  } else gmFanBlades(x, y, theta, spin, true);
  X.restore();
}
const gmBladeTip = (x, yc, theta) => [x + Math.cos(theta) * FAN.L, yc + FAN.rod + Math.sin(theta) * FAN.L * 0.16];

// ------------------------------- small props -----------------------------------
function gmPin(x, y, rot = 0, s = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); line(0, 0, 0, -36, '#c8c8d8', 5); line(0, 0, 0, -36, OL, 1.5); rr(-20, -52, 40, 18, 7, '#ff3a4a', 4); rr(-10, -70, 20, 20, 5, '#ff3a4a', 4); rr(-22, -76, 44, 10, 5, '#ff6a6a', 4); X.restore(); }
// broom: (x, y) = bristle end, rot = lean; pin on the handle end
function gmBroom(x, y, rot = 0, pin = false, s = 1) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  line(0, -60, 0, -460, OL, 16); line(0, -60, 0, -460, '#c8783a', 9);
  poly([-40, 0, 40, 0, 20, -70, -20, -70], '#ffd23a', 6); for (let i = -3; i <= 3; i++) line(i * 10, -6, i * 6, -60, '#d8a81a', 3); rr(-24, -86, 48, 22, 6, '#4ad8ff', 5);
  if (pin) gmPin(0, -500, 0, 0.9); else circ(0, -462, 9, '#ff3a4a', 4);
  X.restore();
}
function gmSwitch(x, y, on) { rr(x - 34, y - 50, 68, 100, 12, '#fff6fa', 6); rr(x - 12, y - 30, 24, 60, 8, '#e8e8f0', 4); rr(x - 10, on ? y - 28 : y, 20, 28, 6, on ? '#7dff7a' : '#ff4a5a', 4); }
// pink gum splats on a body (character-local), not over the eyes
function gmSplats(R, k, t) {
  if (k <= 0) return;
  withAlpha(Math.min(1, k * 1.5), () => {
    for (const [x, y, r, a] of [[-0.82, 0.3, 0.3, 0.4], [0.86, 0.45, 0.26, -0.3], [0.1, 0.86, 0.34, 0], [-0.5, -0.78, 0.22, 0.7], [0.62, -0.66, 0.2, -0.6]]) ell(x * R, y * R, r * R, r * R * 0.7, GM.gum, 4, a);
    for (const [x, y] of [[-0.82, 0.55], [0.86, 0.66], [0.1, 1.1]]) { const p = (t * 0.9 + x) % 1; line(x * R, y * R, x * R, y * R + R * 0.25 * p, GM.gum, 8); }
  });
}
