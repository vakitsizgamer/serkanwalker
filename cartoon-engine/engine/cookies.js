'use strict';
// ---------------------------------------------------------------------------
// cookies.js — props and extra dressing for "Christmas Cookies" (episode 21), drawn in the Christmas living room
// (engine/xmas.js, lane 1500). The episode moves the fireplace to the right (XM.fire) and fills the left wall with
// an armchair, a shelf of gingerbread jars and a gift pile; no blurred foreground plane.
//   ckTable / ckPlate / ckCookie (with bites) / ckMilk / ckDome (glass cake dome) / ckRod + ckLine + ckHook
//   (candy-cane fishing rod) / ckCracker (Christmas cracker, snaps in two) / ckCrown / ckCoal / ckBauble
//   ckFlare (fireplace flame burst), ckSoot (soot puffs), ckConfetti.
// ---------------------------------------------------------------------------
const CK = { tableX: 1400, tableTop: 1290 };

// ------------------------------- dressing -------------------------------------------
function ckArmchair(x, gy) {
  X.save(); X.translate(x, gy);
  rr(-170, -330, 340, 250, 70, lgrad(-170, 0, 170, 0, ['#1e6a46', '#2f9a62', '#1e6a46']), 7);        // back
  for (const dx of [-90, 0, 90]) line(dx, -300, dx, -120, 'rgba(10,60,30,.35)', 5);
  rr(-150, -150, 300, 90, 30, '#2a8a56', 7);                                                    // seat
  for (const s of [-1, 1]) rr(s * 165 - 45, -220, 90, 170, 40, '#24804e', 7);                    // arms
  for (const s of [-1, 1]) rr(s * 120 - 12, -60, 24, 60, 6, '#7a4a22', 5);                       // legs
  rr(-70, -250, 140, 90, 30, '#e8394a', 6); for (let i = 0; i < 3; i++) star(-40 + i * 40, -205, 12, '#ffd23f', 3);   // cushion
  // knitted blanket over the arm
  X.beginPath(); X.moveTo(110, -230); X.quadraticCurveTo(200, -200, 190, -60); X.lineTo(120, -60); X.quadraticCurveTo(140, -160, 90, -210); X.closePath(); sty('#fff4e0', 6); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) line(120 + i * 18, -200 + i * 30, 160 + i * 8, -190 + i * 34, '#e8394a', 6);
  X.restore();
}
function ckShelf(x, y, t) {
  rr(x - 190, y, 380, 26, 6, '#a8704a', 6); for (const s of [-1, 1]) poly([x + s * 150, y + 26, x + s * 150, y + 70, x + s * 120, y + 26], '#7a4a2a', 5);
  // gingerbread jar, candle, little snow globe, candy canes
  rr(x - 160, y - 110, 90, 110, 18, 'rgba(210,235,255,.6)', 5); for (let i = 0; i < 3; i++) ckMan(x - 115, y - 30 - i * 26, 0.32);
  rr(x - 170, y - 128, 110, 24, 8, '#e8394a', 5);
  circ(x - 10, y - 56, 52, 'rgba(200,235,255,.55)', 5); poly([x - 30, y - 40, x - 10, y - 84, x + 10, y - 40], '#2f8a4a', 4); rr(x - 46, y - 14, 72, 16, 6, '#ffd23f', 4);
  for (let i = 0; i < 7; i++) circ(x - 40 + hash(i) * 60, y - 90 + ((t * 30 + i * 13) % 70), 3, '#ffffff', 0);
  for (let i = 0; i < 3; i++) { const cx = x + 90 + i * 28; line(cx, y, cx, y - 100, OL, 14); line(cx, y, cx, y - 100, '#ffffff', 8); for (let k = 0; k < 4; k++) line(cx - 5, y - 12 - k * 24, cx + 5, y - 22 - k * 24, '#e8203a', 4); X.beginPath(); X.arc(cx + 14, y - 100, 14, Math.PI, TAU); X.strokeStyle = OL; X.lineWidth = 14; X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = 8; X.stroke(); }
}
function ckMan(x, y, s = 1, rot = 0) {   // little gingerbread man
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const c = '#c8783a'; circ(0, -46, 26, c, 5); ell(0, 8, 30, 40, c, 5);
  for (const sx of [-1, 1]) { ell(sx * 34, -6, 22, 11, c, 5, sx * 0.4); ell(sx * 18, 48, 12, 22, c, 5, -sx * 0.25); }
  circ(-9, -50, 4, OL, 0); circ(9, -50, 4, OL, 0); X.beginPath(); X.arc(0, -42, 9, 0.2, Math.PI - 0.2); X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.stroke();
  for (let i = 0; i < 3; i++) circ(0, -8 + i * 18, 5, ['#ff3a4a', '#7dff7a', '#ffd23f'][i], 2);
  X.restore();
}
function ckGiftPile(x, gy) {
  giftBox(x - 120, gy, 170, 130, { col: ['#5a8aff', '#3a5ad8'], rib: '#ffffff', bowS: 0.9 });
  giftBox(x + 60, gy, 140, 170, { col: ['#e8394a', '#a81e30'], rib: '#ffd23f', bowS: 0.9 });
  giftBox(x - 40, gy - 130, 120, 90, { col: ['#ffd23f', '#e8a81a'], rib: '#e8394a', bowS: 0.8 });
}
function ckClock(x, y, t) {
  rr(x - 60, y - 230, 120, 330, 30, lgrad(x - 60, 0, x + 60, 0, ['#7a4a2a', '#a8704a', '#7a4a2a']), 7);
  circ(x, y - 150, 48, '#fff4e0', 6); line(x, y - 150, x, y - 182, OL, 6); line(x, y - 150, x + 22, y - 140, OL, 6);
  const sw = Math.sin(t * 3.2) * 0.35; X.save(); X.translate(x, y - 90); X.rotate(sw); line(0, 0, 0, 120, '#ffd23f', 6); circ(0, 126, 20, '#ffd23f', 5); X.restore();
  bow(x, y - 236, 0.6, 0);
}

// ------------------------------- table, plate, food -----------------------------------
function ckTable(x, top) {
  rr(x - 18, top + 20, 36, CK_LANE() - top - 40, 6, '#7a4a22', 6); ell(x, CK_LANE() - 14, 80, 18, '#6a3a1a', 6);
  ell(x, top + 6, 150, 30, '#c8283a', 7);                                                          // cloth
  X.beginPath(); X.moveTo(x - 150, top + 6); X.quadraticCurveTo(x - 150, top + 80, x - 120, top + 96); X.lineTo(x + 120, top + 96); X.quadraticCurveTo(x + 150, top + 80, x + 150, top + 6); X.closePath(); sty('#c8283a', 7); X.fill(); X.stroke();
  for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9; star(x - 135 + u * 270, top + 84, 9, '#ffd23f', 0, 0, 4, 0.45); }
  ell(x, top - 2, 140, 24, '#e0384a', 0);
}
function CK_LANE() { return typeof XM !== 'undefined' ? XM.floor : 1500; }
function ckPlate(x, y) { ell(x, y + 4, 112, 20, '#d8e0ea', 6); ell(x, y, 96, 15, '#ffffff', 0); for (const dx of [-70, 70]) { ell(x + dx, y + 2, 12, 6, '#2f8a4a', 0, dx > 0 ? 0.5 : -0.5); circ(x + dx * 0.86, y + 2, 5, '#e8203a', 0); } }
// cookie: bites = list of [angle] cut out of the rim
function ckCookie(x, y, r = 30, rot = 0, bites = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  if (bites > 0) { X.beginPath(); X.rect(-r * 3, -r * 3, r * 6, r * 6); for (let i = 0; i < bites; i++) { const a = -0.4 + i * 1.25; X.moveTo(Math.cos(a) * r * 1.05 + r * 0.5, Math.sin(a) * r * 1.05); X.arc(Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05, r * 0.5, 0, TAU); } X.clip('evenodd'); }
  circ(0, 0, r, rgrad(0, 0, r, ['#f2c27a', '#d8943e', '#b8702a']), 5);
  for (let i = 0; i < 5; i++) { const a = i * 1.3 + 0.4, d = r * (0.25 + 0.45 * hash(i * 3.3)); ell(Math.cos(a) * d, Math.sin(a) * d, r * 0.13, r * 0.1, '#5a2a12', 0, a); }
  X.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, rr2 = i % 2 ? r * 0.18 : r * 0.42; X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 - r * 0.05); } X.closePath(); X.fillStyle = 'rgba(255,255,255,.92)'; X.fill();
  X.restore();
}
function ckMilk(x, y, level = 1, rot = 0) {   // (x, y) bottom centre
  X.save(); X.translate(x, y); X.rotate(rot);
  if (level > 0) { const h = 92 * level; rr(-24, -h - 4, 48, h, 8, '#fffaf2', 0); }
  rr(-28, -104, 56, 104, 12, 'rgba(220,240,255,.35)', 5); ell(-12, -70, 5, 22, 'rgba(255,255,255,.7)', 0);
  X.restore();
}
function ckDome(x, y, s = 1, rot = 0) {   // (x, y) rim centre at the bottom
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.moveTo(-130, 0); X.bezierCurveTo(-130, -150, 130, -150, 130, 0); X.closePath();
  X.fillStyle = 'rgba(200,235,255,.28)'; X.fill(); X.strokeStyle = OL; X.lineWidth = 6; X.stroke();
  X.beginPath(); X.moveTo(-96, -30); X.bezierCurveTo(-96, -92, -40, -112, -6, -112); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 9; X.stroke();
  ell(0, 2, 132, 12, 'rgba(0,0,0,0)', 5, 0, '#c8c8d8');
  rr(-10, -132, 20, 22, 5, '#c8c8d8', 5); circ(0, -142, 15, '#ffd23f', 5);
  X.restore();
}
function ckDomeKnob(x, y, s = 1) { return [x, y - 142 * s]; }

// ------------------------------- fishing rod ------------------------------------------
function ckRod(hx, hy, ang, len = 300) {
  const tx = hx + Math.cos(ang) * len, ty = hy + Math.sin(ang) * len;
  line(hx - Math.cos(ang) * 40, hy - Math.sin(ang) * 40, tx, ty, OL, 14); line(hx - Math.cos(ang) * 40, hy - Math.sin(ang) * 40, tx, ty, '#e8394a', 7);
  for (let i = 1; i < 6; i++) { const k = i / 6; circ(lerp(hx, tx, k), lerp(hy, ty, k), 5, '#ffffff', 0); }
  circ(hx + Math.cos(ang) * 30, hy + Math.sin(ang) * 30 + 8, 15, '#ffd23f', 5);                    // reel
  return [tx, ty];
}
function ckLine(tip, hook, slack = 0) {
  X.beginPath(); X.moveTo(tip[0], tip[1]); X.quadraticCurveTo((tip[0] + hook[0]) / 2 - slack * 40, (tip[1] + hook[1]) / 2 + slack * 120, hook[0], hook[1] - 26);
  X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 3; X.stroke();
}
function ckHook(x, y, rot = 0) {   // candy-cane hook; (x, y) = bottom of the curl (what it catches with)
  X.save(); X.translate(x, y); X.rotate(rot);
  X.beginPath(); X.moveTo(0, -28); X.lineTo(0, -4); X.arc(12, -4, 12, Math.PI, 0, true); X.lineTo(24, -12);
  X.strokeStyle = OL; X.lineWidth = 11; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.stroke();
  X.setLineDash([5, 6]); X.strokeStyle = '#e8203a'; X.stroke(); X.setLineDash([]);
  X.restore();
}

// ------------------------------- Christmas cracker, crown, coal, bauble ----------------
// cracker centred at (x, y), rot, open 0..1 (snapped halves fly apart by open * 140 px)
function ckCracker(x, y, rot = 0, open = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  for (const s of [-1, 1]) {
    X.save(); X.translate(s * open * 140, -open * 30); X.rotate(s * open * 0.6);
    const x0 = s < 0 ? -90 : 0, x1 = s < 0 ? 0 : 90;
    rr(Math.min(x0, x1), -24, 90, 48, 6, lgrad(0, -24, 0, 24, ['#ff5a6a', '#d8203a', '#a81428']), 6);
    for (let i = 0; i < 3; i++) line(x0 + 18 + i * 26, -24, x0 + 30 + i * 26, 24, '#ffd23f', 5);
    const e = s * 90; poly([e, -14, e + s * 26, -34, e + s * 40, -24, e + s * 40, 24, e + s * 26, 34, e, 14], '#ffd23f', 5);   // twisted end
    X.restore();
  }
  if (open > 0 && open < 0.6) withAlpha(1 - open / 0.6, () => star(0, 0, 60 + open * 200, '#fff6a0', 0, open * 3, 10, 0.45));
  X.restore();
}
function ckCrown(x, y, rot = 0, s = 1) {   // (x, y) = bottom centre (sits on a head)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([-56, 0, -56, -40, -34, -18, -16, -52, 0, -22, 16, -52, 34, -18, 56, -40, 56, 0], '#ffd23f', 5);
  for (const dx of [-30, 0, 30]) circ(dx, -10, 5, '#ff3a4a', 0);
  X.restore();
}
function ckCoal(x, y, r = 24, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); poly([-r, -r * 0.3, -r * 0.5, -r, r * 0.4, -r * 0.9, r, -r * 0.2, r * 0.7, r * 0.8, -r * 0.6, r * 0.8], '#2a2a32', 5); ell(-r * 0.3, -r * 0.4, r * 0.25, r * 0.12, 'rgba(255,255,255,.35)', 0, -0.5); X.restore(); }
function ckBauble(x, y, col = '#5ad1ff', r = 26) { rr(x - 8, y - r - 12, 16, 14, 3, '#c8c8d8', 3); circ(x, y, r, rgrad(x, y, r, ['#ffffff', col, col]), 5); }

// ------------------------------- fx ----------------------------------------------------
function ckFlare(cx, by, t, k) {   // fire burst out of the fireplace (k 0..1)
  if (k <= 0) return; X.save(); X.translate(cx, by); X.scale(1 + 0.4 * k, 1 + 2.6 * k); X.translate(-cx, -by); fire(cx, by, t, 1 + k); X.restore();
}
function ckSoot(x, y, t0, t, n = 8, spread = 160) {
  const a = t - t0; if (a < 0 || a > 1.6) return;
  for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (hash(i * 3.7) - 0.5) * 2.4, sp = spread * (0.6 + hash(i * 1.3)); const k = a / 1.6;
    withAlpha(0.75 * (1 - k), () => circ(x + Math.cos(ang) * sp * E.o(k), y + Math.sin(ang) * sp * E.o(k) - 60 * k, 30 + 50 * k, '#3a3238', 0)); }
}
function ckConfetti(x, y, t0, t, n = 40, seed = 1) {
  const a = t - t0; if (a < 0 || a > 2.2) return; const R = rng(seed);
  for (let i = 0; i < n; i++) { const ang = R() * TAU, sp = 300 + R() * 600, c = XCOL[i % 6];
    const px = x + Math.cos(ang) * sp * a * (1 - a * 0.25), py = y + Math.sin(ang) * sp * a + 420 * a * a;
    withAlpha(1 - a / 2.2, () => { X.save(); X.translate(px, py); X.rotate(a * 9 + i); X.scale(1, Math.cos(a * 12 + i)); rr(-9, -5, 18, 10, 2, c, 0); X.restore(); }); }
}
