'use strict';
// ---------------------------------------------------------------------------
// depths_chars.js — creatures, vehicles, liquids and the layer HUD for the depths world (prefix dp).
// New characters (never Pip or Grim): the mole (helmet lamp, round glasses, spade hands), the giant worm,
// earthworms, bats, glowing cave fish, lava salamanders. The info card and depth gauge are screen-space UI
// (the user asked for an on-screen layer display in this long episode).
// ---------------------------------------------------------------------------

// ------------------------------- the mole ------------------------------------------------
// (x, y) = feet on the ground. o: { s, rot (about the body centre), expr, hands: rest|dig|wave|up|point|cheer|hold|paddle,
//   flip, lamp, sx, sy, look }
function dpMole(x, y, t, o = {}) {
  const s = o.s || 1, R = 112, ex = o.expr || 'happy', fl = o.flip || 1, ph = t * 18;
  X.save(); X.translate(x, y); X.scale(s * fl, s); X.translate(0, -R); X.rotate((o.rot || 0) * fl); X.scale(o.sx || 1, o.sy || 1);
  // tail + feet
  X.beginPath(); X.moveTo(-70, 70); X.quadraticCurveTo(-130, 80, -140, 40 + Math.sin(t * 6) * 8); X.strokeStyle = OL; X.lineWidth = 18; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ffa0b0'; X.lineWidth = 10; X.stroke();
  for (const sx of [-1, 1]) ell(sx * 48, R - 8, 40, 20, '#ffa0b0', 6);
  // hands behind the body for some poses
  const hp = dpMoleHands(o.hands || 'rest', t, ph);
  // body
  ell(0, 0, R * 0.98, R * 1.06, rgrad(0, 0, R * 1.06, ['#a8887a', '#6e4c3e', '#3e2820']), 7);
  ell(0, 38, R * 0.62, R * 0.62, rgrad(0, 38, R * 0.62, ['#f4d8b8', '#d0a080']), 0);
  ell(-40, -60, 26, 14, 'rgba(255,255,255,.22)', 0, -0.5);
  // helmet + lamp
  X.beginPath(); X.moveTo(-92, -58); X.quadraticCurveTo(0, -178, 92, -58); X.closePath(); sty(lgrad(0, -150, 0, -58, ['#ffe46a', '#f0b018']), 7); X.fill(); X.stroke();
  rr(-104, -66, 208, 20, 9, '#f0b018', 6); rr(-26, -132, 52, 40, 12, '#c8c8d0', 5); circ(0, -112, 15, o.lamp === 0 ? '#a0a0a8' : '#fffbd0', 4);
  // glasses + eyes
  const look = (o.look || 0) * 6, eyeH = ex === 'shock' ? 13 : 9;
  for (const sx of [-1, 1]) { circ(sx * 38, -20, 27, 'rgba(220,240,255,.55)', 6); line(sx * 12, -20, -sx * 12, -20, OL, 5);
    if (ex === 'joy' || ex === 'laugh' || ex === 'sleep') { X.beginPath(); X.arc(sx * 38, ex === 'sleep' ? -24 : -16, 11, ex === 'sleep' ? 0.2 : Math.PI + 0.3, ex === 'sleep' ? Math.PI - 0.2 : TAU - 0.3); sty(null, 5); X.stroke(); }
    else { ell(sx * 38 + look, -20, 7, eyeH, '#1a1020', 0); circ(sx * 38 + look + 3, -24, 2.6, '#fff', 0); } }
  if (ex === 'angry' || ex === 'determined') for (const sx of [-1, 1]) line(sx * 62, -58, sx * 16, -46, OL, 8);
  if (ex === 'shock' || ex === 'scared') for (const sx of [-1, 1]) line(sx * 60, -62, sx * 18, -64, OL, 7);
  // nose + whiskers + mouth
  for (const sx of [-1, 1]) for (const k of [-1, 0, 1]) line(sx * 34, 26 + k * 8, sx * 96, 16 + k * 18, 'rgba(40,20,20,.7)', 3);
  circ(0, 22, 30, rgrad(0, 22, 30, ['#ffd0dc', '#ff7a98']), 6); ell(-8, 12, 10, 6, 'rgba(255,255,255,.7)', 0);
  if (ex === 'angry') { rr(-26, 56, 52, 16, 5, '#fff', 4); line(-26, 64, 26, 64, OL, 3); }
  else if (ex === 'shock' || ex === 'scared') ell(0, 68, 14, 18, '#5a1a2a', 5);
  else { X.beginPath(); X.moveTo(-30, 54); X.quadraticCurveTo(0, ex === 'joy' || ex === 'laugh' ? 92 : 74, 30, 54); X.closePath(); sty('#5a1a2a', 5); X.fill(); X.stroke(); rr(-12, 54, 11, 15, 3, '#fff', 3); rr(1, 54, 11, 15, 3, '#fff', 3); }
  // spade hands
  for (const [hx, hy, ha] of hp) dpSpade(hx, hy, ha);
  X.restore();
}
function dpMoleHands(m, t, ph) {
  switch (m) {
    case 'dig': return [[-70 + Math.sin(ph) * 30, 90 + Math.cos(ph) * 30, Math.PI * 0.5], [70 - Math.sin(ph) * 30, 90 - Math.cos(ph) * 30, Math.PI * 0.5]];
    case 'wave': return [[-110, 30, 0.3], [130, -150 + Math.sin(t * 14) * 20, -0.4 + Math.sin(t * 14) * 0.4]];
    case 'up': return [[-130, -150, -0.4], [130, -150, 0.4]];
    case 'cheer': return [[-130, -150 + Math.sin(t * 12) * 20, -0.4], [130, -150 - Math.sin(t * 12) * 20, 0.4]];
    case 'point': return [[-110, 30, 0.3], [150, -40, -1.4]];
    case 'hold': return [[-60, -10, 0.6], [60, -10, -0.6]];
    case 'paddle': return [[-110, 30, 0.3], [140 + Math.sin(t * 5) * 30, 40, -0.8]];
    case 'fist': return [[-120, -20 + Math.sin(t * 16) * 14, 0.2], [120, -20 - Math.sin(t * 16) * 14, -0.2]];
    default: return [[-112, 34, 0.35], [112, 34, -0.35]];
  }
}
function dpSpade(x, y, a) {
  X.save(); X.translate(x, y); X.rotate(a);
  ell(0, 0, 34, 30, '#ffb0bc', 6); for (let k = -1.5; k <= 1.5; k++) { poly([k * 16 - 7, -22, k * 16 + 7, -22, k * 16, -52], '#fff4e0', 4); }
  X.restore();
}

// ------------------------------- the giant worm -------------------------------------------
// pts: spine points from tail to head (world). o: { mouth 0..1, expr: happy|shock|sleep|chew, look: [x, y], r }
function dpWorm(pts, t, o = {}) {
  const n = pts.length, R = o.r || 130;
  const rad = i => R * (0.62 + 0.38 * Math.min(1, i / (n * 0.5)));
  for (let i = 0; i < n; i++) circ(pts[i][0], pts[i][1], rad(i) + 7, OL, 0);
  for (let i = 0; i < n; i++) { const [x, y] = pts[i]; circ(x, y, rad(i), i % 3 === 0 ? '#ec6a8a' : '#ff93ad', 0); ell(x - rad(i) * 0.25, y - rad(i) * 0.45, rad(i) * 0.35, rad(i) * 0.15, 'rgba(255,255,255,.28)', 0); }
  const [hx, hy] = pts[n - 1], [px, py] = pts[Math.max(0, n - 3)], a = Math.atan2(hy - py, hx - px), r = rad(n - 1);
  X.save(); X.translate(hx, hy);
  // face: eyes on top, mouth along the travel direction
  const fx = Math.cos(a) * r * 0.35, fy = Math.sin(a) * r * 0.35 - r * 0.2;
  const mo = o.mouth || 0, ex = o.expr || 'happy';
  for (const sx of [-1, 1]) { const ex0 = fx + sx * r * 0.36, ey0 = fy - r * 0.18;
    if (ex === 'sleep' || ex === 'joy') { X.beginPath(); X.arc(ex0, ey0, r * 0.14, ex === 'joy' ? Math.PI + 0.3 : 0.2, ex === 'joy' ? TAU - 0.3 : Math.PI - 0.2); sty(null, 7); X.stroke(); continue; }
    ell(ex0, ey0, r * 0.2, r * (ex === 'shock' ? 0.27 : 0.23), '#fff', 6);
    let lx = 0, ly = 0; if (o.look) { const d = Math.hypot(o.look[0] - hx, o.look[1] - hy) || 1; lx = (o.look[0] - hx) / d; ly = (o.look[1] - hy) / d; }
    circ(ex0 + lx * r * 0.08, ey0 + ly * r * 0.08, r * (ex === 'shock' ? 0.07 : 0.11), '#1a1020', 0); circ(ex0 + lx * r * 0.08 + 5, ey0 + ly * r * 0.08 - 6, r * 0.035, '#fff', 0);
    line(ex0 - sx * r * 0.05, ey0 - r * 0.26, ex0 + sx * r * 0.15, ey0 - r * 0.34, OL, 5); }
  for (const sx of [-1, 1]) ell(fx + sx * r * 0.55, fy + r * 0.2, r * 0.13, r * 0.08, 'rgba(255,60,100,.45)', 0);
  if (mo > 0.05) { ell(fx, fy + r * 0.32, r * (0.2 + 0.25 * mo), r * (0.08 + 0.3 * mo), '#5a0a22', 6); ell(fx, fy + r * 0.32 + r * 0.18 * mo, r * 0.16 * mo, r * 0.1 * mo, '#ff6a8a', 0); }
  else { X.beginPath(); X.moveTo(fx - r * 0.25, fy + r * 0.28); X.quadraticCurveTo(fx, fy + r * 0.48, fx + r * 0.25, fy + r * 0.28); sty(null, 6); X.stroke(); }
  X.restore();
}
// a smooth spine of n points along a function (u from 0 tail to 1 head)
function dpSpine(fn, n = 16) { const p = []; for (let i = 0; i < n; i++) p.push(fn(i / (n - 1))); return p; }

// ------------------------------- small creatures ------------------------------------------
function dpBat(x, y, s, t, o = {}) {
  X.save(); X.translate(x, y); X.scale(s, s);
  if (o.hang) { X.rotate(Math.PI); ell(0, 0, 40, 50, '#5a3a8a', 6); for (const sx of [-1, 1]) poly([sx * 30, -20, sx * 54, -50, sx * 40, 30], '#3a2266', 5); line(0, 50, 0, 70, OL, 4);
    X.rotate(Math.PI); for (const sx of [-1, 1]) { X.beginPath(); X.arc(sx * 14, 4, 7, o.awake ? 0 : 0.2, o.awake ? TAU : Math.PI - 0.2); sty(o.awake ? '#fff' : null, 4); if (o.awake) X.fill(); X.stroke(); } X.restore(); return; }
  const f = Math.sin(t * 22 + (o.ph || 0)) ;
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * 20, -8); X.quadraticCurveTo(sx * 70, -60 * f - 10, sx * 110, -20 * f); X.quadraticCurveTo(sx * 80, 0, sx * 70, 20); X.quadraticCurveTo(sx * 50, 4, sx * 20, 14); X.closePath(); sty('#3a2266', 5); X.fill(); X.stroke(); }
  ell(0, 0, 36, 40, '#6a4a9a', 6); for (const sx of [-1, 1]) poly([sx * 12, -30, sx * 30, -66, sx * 34, -24], '#6a4a9a', 5);
  for (const sx of [-1, 1]) { circ(sx * 13, -6, 10, '#fff', 4); circ(sx * 13 + (o.lx || 0) * 3, -5, 5, '#1a1020', 0); }
  poly([-8, 14, -4, 24, 0, 14], '#fff', 2); poly([0, 14, 4, 24, 8, 14], '#fff', 2);
  X.restore();
}
function dpFish(x, y, s, dir, t, col = '#5af0d8', ph = 0) {
  dpGlowDot(x, y, 90 * s, col === '#5af0d8' ? '90,240,216' : '255,200,90', 0.6);
  X.save(); X.translate(x, y); X.scale(s * dir, s); X.rotate(Math.sin(t * 6 + ph) * 0.12);
  poly([-40, 0, -72, -26 + Math.sin(t * 12 + ph) * 8, -72, 26 + Math.sin(t * 12 + ph) * 8], col, 5);
  ell(0, 0, 48, 30, col, 6); ell(-6, 8, 30, 12, 'rgba(255,255,255,.35)', 0); circ(24, -8, 10, '#fff', 3); circ(27, -8, 5, '#1a1020', 0);
  line(6, -30, 30, -52, OL, 4); circ(32, -56, 9, '#fffbd0', 4);
  X.restore();
}
function dpSalamander(x, y, s, t, fl = 1, ph = 0) {
  X.save(); X.translate(x, y); X.scale(s * fl, s);
  const w = Math.sin(t * 8 + ph);
  X.beginPath(); X.moveTo(-50, -20); X.quadraticCurveTo(-110, -20 + w * 20, -150, 0 - w * 10); X.strokeStyle = OL; X.lineWidth = 30; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff5a1a'; X.lineWidth = 20; X.stroke();
  for (const [lx, a] of [[-40, w], [30, -w]]) { line(lx, -14, lx - 14 + a * 10, 0, OL, 12); line(lx, -14, lx - 14 + a * 10, 0, '#ff7a2a', 6); }
  ell(0, -30, 60, 28, '#ff6a1a', 6); for (const dx of [-30, 0, 30]) circ(dx, -40, 7, '#ffe04a', 0);
  ell(64, -40, 34, 28, '#ff7a2a', 6); circ(74, -52, 9, '#fff', 3); circ(77, -52, 4, '#1a1020', 0); X.beginPath(); X.arc(80, -34, 12, 0.2, 1.4); sty(null, 4); X.stroke();
  X.restore();
}

// ------------------------------- dinosaur skeleton ----------------------------------------
// bones relative to (x, L): [kind, x, y, rot, len]
const DP_TREX = (() => {
  const b = [];
  for (let k = 0; k < 16; k++) { const u = k / 15, x = lerp(-760, 300, u), y = -420 - 260 * Math.sin(u * 1.9) - (u > 0.8 ? (u - 0.8) * 500 : 0); b.push(['vert', x, y, 0.2 - u * 0.4, 52 - k * (k < 8 ? -1 : 1.2)]); }
  for (let k = 0; k < 6; k++) b.push(['rib', -260 + k * 70, -560 - k * 10, 0.15, 190 - Math.abs(k - 2.5) * 24]);
  b.push(['leg', -330, -400, 0.12, 300], ['leg', -330, -130, -0.08, 260], ['leg', -150, -400, -0.12, 300], ['leg', -150, -130, 0.1, 260], ['arm', 230, -560, 0.6, 90], ['arm', 280, -540, 0.9, 80]);
  return b;
})();
// o: { k: collapse 0..1, heap: [x, y] target, skull: draw the skull (false once it sits on Grim), jaw 0..1, ribHit: index lit, t }
function dpTrex(x, L, t, o = {}) {
  const k = o.k || 0;
  if (k === 0) { line(x - 330, L - 640, x - 330, L, '#8a6a4a', 8); line(x + 120, L - 760, x + 120, L, '#8a6a4a', 8); rr(x - 420, L - 20, 600, 22, 8, '#a8805a', 5); }
  DP_TREX.forEach(([kind, bx, by, rot, len], i) => {
    let px = x + bx, py = L + by, pr = rot;
    if (k > 0) { const d = 0.25 * hash(i), q = clamp((k - d) / (1 - d)); const [hx, hy] = o.heap || [x, L]; const tx = hx + (hash(i * 3) - 0.5) * 520, ty = hy - 20 - hash(i * 5) * 120; const a = arc(q, 0, 1, px, py, tx, ty, 260 * hash(i * 7)); px = a.x; py = a.y; pr = lerp(rot, rot + (hash(i * 9) - 0.5) * 8, q); }
    X.save(); X.translate(px, py); X.rotate(pr);
    const lit = o.ribHit === i - 16 ? 1 : 0, col = lit ? '#fffbd0' : '#f4e6c8';
    if (kind === 'vert') { rr(-len / 2, -22, len, 44, 14, col, 6); line(0, -22, 0, -48, OL, 9); line(0, -22, 0, -48, col, 4); }
    else if (kind === 'rib') { X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(-60, len * 0.5, 0, len); X.strokeStyle = OL; X.lineWidth = 22; X.stroke(); X.strokeStyle = col; X.lineWidth = 12; X.stroke(); if (lit) dpGlowDot(-20, len * 0.5, 120, '255,240,160', 0.8); }
    else { const w = kind === 'arm' ? 16 : 30; rr(-w / 2, 0, w, len, w / 2, col, 6); circ(0, 0, w * 0.8, col, 6); circ(0, len, w * 0.8, col, 6); if (kind === 'leg' && by > -200) poly([-20, len, 60, len + 20, -20, len + 30], col, 5); }
    X.restore();
  });
  if (o.skull !== false) { const sx = k > 0 && o.skullAt ? o.skullAt[0] : x + 420, sy = k > 0 && o.skullAt ? o.skullAt[1] : L - 760; dpSkull(sx, sy, 1, o.skullRot || -0.1, o.jaw || 0); }
}
// dinosaur skull (also worn by Grim as a helmet, s ≈ 0.55)
function dpSkull(x, y, s, rot, jaw = 0, flip = 1) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * flip, s);
  X.save(); X.translate(-120, 40); X.rotate(jaw * 0.5); poly([0, 0, 260, 10, 250, 50, 20, 60], '#f4e6c8', 7); for (let k = 0; k < 6; k++) poly([40 + k * 36, 10, 56 + k * 36, 10, 48 + k * 36, -14], '#fff', 3); X.restore();
  X.beginPath(); X.moveTo(-170, -40); X.quadraticCurveTo(-150, -130, -20, -120); X.quadraticCurveTo(140, -110, 170, -20); X.lineTo(160, 40); X.lineTo(-150, 46); X.closePath(); sty('#f4e6c8', 7); X.fill(); X.stroke();
  ell(-80, -50, 40, 34, '#3a2a1a', 5); ell(40, -30, 24, 18, '#3a2a1a', 4); ell(130, -40, 12, 10, '#3a2a1a', 3);
  for (let k = 0; k < 7; k++) poly([-130 + k * 40, 40, -114 + k * 40, 40, -122 + k * 40, 68], '#fff', 3);
  X.restore();
}

// ------------------------------- vehicles ------------------------------------------------
// Grim's drill pod. (x, y) = Grim's seat (his contact point). part 'back' before Grim, 'front' after.
function dpPod(x, y, t, part, o = {}) {
  const spin = o.spin || 0, s = o.s || 1;
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(s, s);
  if (part === 'back') {
    ell(0, -100, 150, 150, 'rgba(40,20,40,.55)', 0);
    if (o.flame) for (let k = 0; k < 3; k++) { const q = (t * 3 + k / 3) % 1; puff(-170 - q * 60, 60 + q * 40, 20 + q * 30, (1 - q) * 0.7, '#9a9aa8'); }
    X.restore(); return;
  }
  // landing legs
  for (const sx of [-1, 1]) { line(sx * 120, 120, sx * 200, 300, OL, 16); line(sx * 120, 120, sx * 200, 300, '#b8b8c8', 8); ell(sx * 205, 300, 40, 12, '#6a6a7a', 5); }
  // drill cone
  X.save(); X.beginPath(); X.moveTo(-120, 160); X.lineTo(120, 160); X.lineTo(0, 330); X.closePath(); sty('#c8c8d8', 7); X.fill(); X.save(); X.clip();
  for (let k = -6; k < 8; k++) { const yy = 160 + ((k * 40 + spin * 160) % 280 + 280) % 280 - 40; poly([-140, yy, 140, yy - 50, 140, yy - 30, -140, yy + 20], '#7a7a8a', 0); }
  X.restore(); X.stroke(); X.restore();
  // body capsule
  rr(-150, -10, 300, 180, 60, lgrad(-150, 0, 150, 0, ['#4a0e18', '#a8303c', '#4a0e18']), 8);
  rr(-150, 60, 300, 36, 10, '#ffc21a', 6); for (let k = -2; k <= 2; k++) circ(k * 56, 78, 7, '#a86a00', 0);
  for (const sx of [-1, 1]) { poly([sx * 140, 20, sx * 210, 0, sx * 200, 120, sx * 140, 140], '#6e1a26', 7); circ(sx * 175, 50, 14, o.lights ? (Math.sin(t * 10 + sx) > 0 ? '#ff4a4a' : '#ffd24a') : '#6a6a7a', 4); }
  if (o.dmg) for (let k = 0; k < 3; k++) { const q = (t * 1.5 + k / 3) % 1; puff(60 + k * 30, -10 - q * 160, 20 + q * 30, (1 - q) * 0.6 * o.dmg, '#6a6a70'); }
  // dome glass rim + highlight (Grim sits inside)
  X.beginPath(); X.arc(0, -100, 150, Math.PI * 0.95, Math.PI * 2.05); X.strokeStyle = OL; X.lineWidth = 9; X.stroke(); X.strokeStyle = 'rgba(190,230,255,.7)'; X.lineWidth = 4; X.stroke();
  X.beginPath(); X.arc(0, -100, 130, Math.PI * 1.15, Math.PI * 1.45); X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 12; X.stroke();
  rr(-160, -14, 320, 30, 14, '#3a0a12', 6);
  X.restore();
}
// mine cart at the rail point (x, y), tilted rot. part: 'back' | 'front'
function dpCart(x, y, rot, part, col = '#c0392b') {
  X.save(); X.translate(x, y); X.rotate(rot);
  if (part === 'back') { poly([-150, -190, 150, -190, 120, -40, -120, -40], '#5a1a14', 6); X.restore(); return; }
  for (const wx of [-85, 85]) { circ(wx, -22, 30, '#4a4a5a', 6); circ(wx, -22, 10, '#b8b8c8', 3); }
  poly([-160, -170, 160, -170, 125, -40, -125, -40], col, 7); rr(-170, -186, 340, 24, 8, '#8a8a9a', 6); for (const rx of [-100, 0, 100]) line(rx, -160, rx * 0.85, -48, 'rgba(0,0,0,.25)', 5);
  X.restore();
}
function dpRails(pts, w = 22) {
  X.beginPath(); pts.forEach(([x, y], i) => (i ? X.lineTo(x, y) : X.moveTo(x, y))); X.strokeStyle = '#5a3a1a'; X.lineWidth = 36; X.lineJoin = 'round'; X.stroke();
  for (let i = 0; i < pts.length; i += 2) { const [x, y] = pts[i]; rr(x - 10, y - 4, 20, 34, 4, '#8a5a2a', 3); }
  X.beginPath(); pts.forEach(([x, y], i) => (i ? X.lineTo(x, y) : X.moveTo(x, y))); X.strokeStyle = '#c8c8d8'; X.lineWidth = 10; X.stroke();
}

// ------------------------------- treasure, map, picnic ----------------------------------------
function dpGem(x, y, s, t, glow = 1) {
  dpGlowDot(x, y, 260 * s, '255,190,80', glow * (0.8 + 0.2 * Math.sin(t * 4)));
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 1.5) * 0.08);
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t * 0.6; X.save(); X.rotate(a); poly([0, -6, 220, -14, 220, 14, 0, 6], 'rgba(255,230,140,.25)', 0); X.restore(); }
  const P = [[0, -80], [56, -40], [56, 30], [0, 80], [-56, 30], [-56, -40]];
  poly(P.flat(), lgrad(-56, -80, 56, 80, ['#fff6b0', '#ffb020', '#ff6a1a']), 7);
  poly([0, -80, 56, -40, 0, -10, -56, -40], 'rgba(255,255,255,.45)', 0); poly([0, -10, 56, 30, 0, 80], 'rgba(160,40,0,.25)', 0);
  line(-30, -44, -10, -64, '#fff', 6);
  X.restore();
}
function dpMap(x, y, s, open, rot = 0, t = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const w = 30 + 230 * open;
  rr(-w, -150, 2 * w, 300, 16, '#f4e0b0', 6);
  if (open > 0.6) { X.save(); X.globalAlpha = (open - 0.6) / 0.4; X.beginPath(); X.rect(-w + 10, -140, 2 * w - 20, 280); X.clip();
    for (const [r, c] of [[120, '#5ec04a'], [110, '#a8683a'], [86, '#ff6a2a'], [50, '#ffb020'], [26, '#fff0a0']]) circ(0, 10, r, c, 4);
    X.setLineDash([10, 10]); line(0, -110, 0, 6, '#3a1a10', 5); X.setLineDash([]); line(-14, -4, 14, 24, '#e8203a', 8); line(14, -4, -14, 24, '#e8203a', 8); dpGlowDot(0, 10, 50, '255,220,120', 0.6 + 0.3 * Math.sin(t * 5));
    X.restore(); }
  for (const sx of [-1, 1]) { rr(sx * w - 16, -170, 32, 340, 16, '#c8a070', 6); }
  X.restore();
}
function dpSandwich(x, y, s = 1, rot = 0, bites = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([-70, 20, 70, 20, 0, -60], '#f4c070', 6); poly([-74, 8, 74, 8, 64, 20, -64, 20], '#6ad04a', 4); poly([-70, 0, 70, 0, 60, 10, -60, 10], '#ff5a4a', 4);
  if (bites) circ(40, -10, 26, '#00000000', 0);
  X.restore();
}
function dpPicnic(x, L, t) {
  X.save(); X.translate(x, L + 40); X.scale(1, 0.32); rr(-300, -240, 600, 480, 20, '#ff4a5a', 7); X.beginPath(); X.rect(-300, -240, 600, 480); X.clip();
  for (let k = -6; k <= 6; k++) { X.fillStyle = 'rgba(255,255,255,.55)'; X.fillRect(k * 100 - 25, -240, 50, 480); X.fillRect(-300, k * 100 - 25, 600, 50); }
  X.restore();
  rr(x + 150, L - 90, 140, 100, 20, '#d8a05a', 6); X.beginPath(); X.arc(x + 220, L - 90, 60, Math.PI, TAU); sty(null, 8); X.stroke(); for (let k = 0; k < 4; k++) line(x + 160, L - 70 + k * 22, x + 280, L - 70 + k * 22, '#a87030', 4);
  circ(x - 200, L + 10, 26, '#e8343a', 5); line(x - 200, L - 14, x - 196, L - 30, '#5a3a1a', 4);
}

// ------------------------------- liquids -------------------------------------------------
function dpLiquid(x0, x1, y, t, cols, o = {}) {
  X.beginPath(); X.moveTo(x0, y + 600); for (let x = x0; x <= x1; x += 40) X.lineTo(x, y + Math.sin(x * 0.012 + t * (o.sp || 2)) * (o.amp || 10) + Math.sin(x * 0.031 - t * 3) * (o.amp || 10) * 0.4); X.lineTo(x1, y + 600); X.closePath();
  X.fillStyle = lgrad(0, y - 10, 0, y + 400, cols); X.fill(); X.strokeStyle = o.rim || 'rgba(255,255,255,.6)'; X.lineWidth = 8; X.stroke();
  if (o.glow) dpGlowDot((x0 + x1) / 2, y + 100, (x1 - x0) * 0.6, o.glow, 0.45);
  if (o.bubbles) for (let k = 0; k < o.bubbles; k++) { const q = (t * 0.7 + hash(k)) % 1, bx = lerp(x0 + 60, x1 - 60, hash(k * 7)); if (q < 0.7) ell(bx, y + 6, 20 + 40 * q, 14 + 26 * q, o.bubCol || '#ffd24a', 5); else withAlpha(1 - (q - 0.7) / 0.3, () => { for (let j = 0; j < 5; j++) circ(bx + Math.cos(j * 1.3) * 60 * (q - 0.7) * 3, y - 40 * (q - 0.7) * 3 - j * 6, 8, o.bubCol || '#ffd24a', 0); }); }
}

// ------------------------------- HUD: layer card + depth gauge (screen space) --------------
const DP_FONT = { title: 'Lucky', body: 'Fredoka' };
function dpText(s, x, y, size, fill, font, lw = 0, align = 'left', stroke = '#1a0a20') { X.font = `${size}px ${font}`; X.textAlign = align; X.textBaseline = 'middle'; X.lineJoin = 'round'; if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.strokeText(s, x, y); } X.fillStyle = fill; X.fillText(s, x, y); }
// k: 0 → 1 in, stays at 1, 1 → 2 out (pass seg-style progress); n: layer number shown (0 = none)
function dpCard(li, k, t, n) {
  if (k <= 0 || k >= 2) return;
  const L = DP_LAYERS[li], inK = k < 1 ? E.back(clamp(k)) : 1, outK = k > 1 ? E.backIn(clamp(k - 1)) : 0;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  const pw = 900, ph = 232, px = lerp(-pw - 60, 48, inK) - outK * (pw + 120), py = 44;
  X.globalAlpha = 1;
  rr(px + 10, py + 12, pw, ph, 36, 'rgba(0,0,0,.35)', 0);
  rr(px, py, pw, ph, 36, 'rgba(24,12,40,.92)', 8, '#ffffff');
  rr(px + 14, py + 14, 18, ph - 28, 9, L.col, 0);
  // mini earth cross-section with the layer marked
  const ex = px + 150, ey = py + ph / 2, er = 92;
  X.save(); X.beginPath(); X.arc(ex, ey, er + 6, 0, TAU); X.fillStyle = '#ffffff'; X.fill();
  const rings = [[1, '#5ec04a'], [0.97, '#a8683a'], [0.9, '#ff6a2a'], [0.55, '#ffb020'], [0.19, '#fff0a0']];
  for (const [r, c] of rings) circ(ex, ey, er * r, c, 3);
  const fr = 1 - Math.min(1, Math.log10(L.m + 1) / Math.log10(6371001)) * 0.98, mr = Math.max(4, er * (L.m >= 6371000 ? 0 : fr));
  X.setLineDash([8, 7]); line(ex, ey - er, ex, ey - mr, '#1a0a20', 5); X.setLineDash([]);
  const pulse = 1 + 0.25 * Math.sin(t * 8);
  circ(ex, ey - mr, 15 * pulse, '#ffffff', 5, '#1a0a20'); circ(ex, ey - mr, 7 * pulse, '#e8203a', 0);
  X.restore();
  const tx = px + 270;
  if (n) dpText('LAYER ' + n, tx, py + 46, 34, L.col, DP_FONT.body);
  dpText(L.name, tx, py + (n ? 104 : 86), L.name.length > 15 ? 54 : 64, '#ffffff', DP_FONT.title, 0);
  const dw = (() => { X.font = `46px ${DP_FONT.title}`; return X.measureText(L.label).width; })();
  dpText(L.label, tx, py + (n ? 160 : 146), 46, L.col, DP_FONT.title);
  dpText('DOWN', tx + dw + 16, py + (n ? 162 : 148), 30, 'rgba(255,255,255,.75)', DP_FONT.body);
  dpText(L.fact, tx, py + (n ? 206 : 196), 27, 'rgba(255,255,255,.92)', DP_FONT.body);
  X.restore();
}
// vertical depth gauge at the right edge (log scale), a: alpha
function dpGauge(m, a, t) {
  if (a <= 0.01) return;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = a;
  const gx = W - 92, gy0 = 150, gy1 = 870, gw = 46;
  rr(gx - 70, gy0 - 76, 140, gy1 - gy0 + 200, 30, 'rgba(24,12,40,.85)', 6, '#ffffff');
  dpText('DEPTH', gx, gy0 - 40, 28, '#ffffff', DP_FONT.body, 0, 'center');
  const pos = mm => gy0 + (gy1 - gy0) * Math.min(1, Math.log10(mm + 1) / Math.log10(6371001));
  for (let i = 0; i < DP_LAYERS.length; i++) { const y0 = pos(DP_LAYERS[i].m), y1 = i + 1 < DP_LAYERS.length ? pos(DP_LAYERS[i + 1].m) : gy1; if (y1 - y0 < 1) continue; X.fillStyle = DP_LAYERS[i].col; X.fillRect(gx - gw / 2, y0, gw, y1 - y0 + 1); }
  rr(gx - gw / 2, gy0, gw, gy1 - gy0, 12, 'rgba(0,0,0,0)', 5, '#ffffff');
  const y = pos(m); poly([gx - gw / 2 - 30, y - 18, gx - gw / 2 - 4, y, gx - gw / 2 - 30, y + 18], '#ffffff', 4, true, '#1a0a20');
  line(gx - gw / 2, y, gx + gw / 2, y, '#ffffff', 6);
  dpText(dpFmt(m), gx, gy1 + 64, m >= 1e6 ? 30 : 34, '#ffffff', DP_FONT.title, 0, 'center');
  X.restore();
}
