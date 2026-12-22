'use strict';
// ---------------------------------------------------------------------------
// market.js — bright supermarket aisle (episode 26), lane 1600. Prefix mk. Own palette: teal wall, coral/orange
// sign band, warm products, cream/mint checker floor. Parallax planes only (no screen-edge foreground).
//   mkBack(c, t)  screen-space wall + ceiling lights (f 0.35)      mkShelves(c, t)  shelving units (f 0.75)
//   mkFloor(c, t) world-locked perspective checker floor (ground plane, see MKF)                       mkStand(x, t)    fruit stand (world)
//   mkCart(x, y, rot, t, load)  shopping cart, (x, y) = between the wheels on the floor, faces left
//   mkBucket(x, y, tip)  mop bucket (tip 0..1 tips it over to the right)   mkPuddle(x0, x1, k, t)  wet floor
//   mkSign(x, y)  yellow wet-floor A-frame (slipping icon, no text)
// ---------------------------------------------------------------------------
const MK = { ground: 1600, prod: ['#ff5a5f', '#ffb703', '#8ac926', '#1982c4', '#ff7eb6', '#f77f00', '#7b2cbf', '#06d6a0', '#ef476f', '#ffd166'] };
function mkPar(c, t, f, fn) { X.save(); applyCam(c, t); X.translate(c.x * (1 - f), (c.y - 1150) * (1 - f)); fn(); X.restore(); }
function mkBack(c, t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#137a76'; X.fillRect(0, 0, W, H);
  mkPar(c, t, 0.35, () => {
    const x0 = c.x - 3200, x1 = c.x + 3200;
    X.fillStyle = '#fff1d0'; X.fillRect(x0, -1400, x1 - x0, 1700);   // ceiling
    for (let x = Math.floor(x0 / 90) * 90; x < x1; x += 90) { X.fillStyle = (x / 90) % 2 ? '#15847f' : '#1a948e'; X.fillRect(x, 300, 90, 1500); }
    X.fillStyle = '#ff6b4a'; X.fillRect(x0, 240, x1 - x0, 150); X.fillStyle = '#ffd166'; X.fillRect(x0, 380, x1 - x0, 14);
    for (let x = Math.floor(x0 / 240) * 240; x < x1; x += 240) { const k = Math.abs(Math.round(x / 240)) % 4;   // icon band: apple, can, carrot, milk (shapes only)
      if (k === 0) { circ(x + 120, 318, 42, '#ff3b3b', 5); line(x + 120, 278, x + 128, 258, '#5a3a1a', 6); ell(x + 140, 266, 16, 8, '#5ad84a', 4, -0.5); }
      if (k === 1) { rr(x + 92, 272, 56, 92, 10, '#ffd23f', 5); rr(x + 92, 300, 56, 34, 0, '#1982c4', 0); }
      if (k === 2) { poly([x + 96, 292, x + 150, 284, x + 122, 362], '#ff8a1a', 5); poly([x + 112, 290, x + 106, 262, x + 124, 286, x + 132, 260, x + 136, 288], '#5ad84a', 4); }
      if (k === 3) { poly([x + 100, 300, x + 120, 272, x + 140, 300, x + 140, 362, x + 100, 362], '#ffffff', 5); rr(x + 100, 316, 40, 22, 0, '#4cc9f0', 0); } }
    for (let x = Math.floor(x0 / 520) * 520; x < x1; x += 520) { rr(x + 60, 40, 400, 46, 20, '#ffffff', 5); withAlpha(0.35 + 0.05 * Math.sin(t * 3 + x), () => glowDot(x + 260, 70, 260, '#fffbe0', 0.5)); line(x + 120, -200, x + 120, 40, '#7a8a9a', 5); line(x + 400, -200, x + 400, 40, '#7a8a9a', 5); }
  });
}
function mkProduct(x, y, k, R) {   // one product standing on a shelf at (x, y = shelf top)
  const col = MK.prod[k % MK.prod.length], c2 = MK.prod[(k + 3) % MK.prod.length], v = Math.floor(R() * 4);
  if (v === 0) { rr(x - 22, y - 64, 44, 64, 8, col, 4); rr(x - 22, y - 46, 44, 24, 0, c2, 0); rr(x - 22, y - 64, 44, 64, 8, null, 4); }       // can
  else if (v === 1) { rr(x - 30, y - 110, 60, 110, 6, col, 4); circ(x, y - 62, 18, c2, 4); rr(x - 22, y - 100, 44, 14, 4, '#ffffff', 0); }  // cereal box
  else if (v === 2) { rr(x - 18, y - 96, 36, 96, 14, col, 4); rr(x - 9, y - 118, 18, 24, 5, c2, 4); rr(x - 18, y - 60, 36, 22, 0, '#ffffff', 0); } // bottle
  else { rr(x - 26, y - 70, 52, 70, 14, col, 4); rr(x - 28, y - 82, 56, 16, 6, c2, 4); }                                                 // jar
}
function mkShelves(c, t) {
  mkPar(c, t, 0.75, () => {
    const u0 = Math.floor((c.x - 2400) / 620), u1 = Math.ceil((c.x + 2400) / 620);
    for (let u = u0; u <= u1; u++) { const x = u * 620, R = rng(1000 + u * 7 + 5000);
      rr(x + 14, 560, 592, 950, 12, '#2f4e74', 7); rr(x + 34, 590, 552, 880, 6, '#f6f0e6', 0);
      for (let s = 0; s < 4; s++) { const y = 800 + s * 205;
        let px = x + 70; while (px < x + 560) { mkProduct(px, y, Math.floor(R() * 40), R); px += 52 + R() * 26; }
        rr(x + 30, y, 560, 26, 4, '#c9d6e3', 5); rr(x + 30, y + 26, 560, 22, 0, '#ffd23f', 0);
        for (let p = 0; p < 4; p++) rr(x + 70 + p * 130, y + 30, 46, 14, 3, MK.prod[(u * 3 + s + p) & 7], 0); }
      rr(x + 14, 1420, 592, 90, 10, '#e63946', 7); }
  });
}
// ---- world-locked perspective floor (ground plane) --------------------------------------------------------
// A floor point has a lateral world coordinate L and a parallax factor f (1 / depth; f = 1 at the characters' lane,
// f = 0.75 at the shelves' base, which moves with the 0.75 shelf plane, so the seam never slides). Its world position
// for camera c is mkFloorWorld(c, L, f); applyCam() then maps it to the screen, so shake and zoom stay consistent.
// The tile grid (rows uniform in depth, columns every MKF.w in L, checker parity from (column + row)) is built once
// and never depends on the camera: tiles keep their place, size and colour in every frame.
const MKF = { w: 150, horizon: 1240, f0: 0.75, colors: ['#fff4d6', '#9ee6c8'] };
const MKF_ROWS = (() => { const r = []; for (let d = 1 / MKF.f0; d > 0.16; d -= 0.11) r.push(1 / d); for (let d = r.length ? 1 / r[r.length - 1] - 0.03 : 0.1; d > 0.015; d -= 0.03) r.push(1 / d); return r; })();   // the second loop: rows reach the screen bottom at any zoom
function mkFloorWorld(c, L, f) { return [c.x + f * (L - c.x), MKF.horizon + (MK.ground - MKF.horizon) * f + (c.y - 1150) * (1 - f)]; }
function mkFloor(c, t) {
  const halfW = W / (2 * c.z) + 60, bottom = c.y + H / (2 * c.z) + 120;
  const fl = MKF_ROWS[MKF_ROWS.length - 1];
  const p = [mkFloorWorld(c, c.x - 4 * halfW / MKF.f0, MKF.f0), mkFloorWorld(c, c.x + 4 * halfW / MKF.f0, MKF.f0), mkFloorWorld(c, c.x + 4 * halfW / MKF.f0, fl), mkFloorWorld(c, c.x - 4 * halfW / MKF.f0, fl)];
  poly(p.flat(), MKF.colors[0], 0);
  X.fillStyle = MKF.colors[1]; X.beginPath();
  for (let k = 0; k < MKF_ROWS.length - 1; k++) {
    const f0 = MKF_ROWS[k], f1 = MKF_ROWS[k + 1];
    if (mkFloorWorld(c, c.x, f0)[1] > bottom) break;
    const j0 = Math.floor((c.x - halfW / f0) / MKF.w) - 1, j1 = Math.ceil((c.x + halfW / f0) / MKF.w) + 1;
    for (let j = j0; j <= j1; j++) { if (((j % 2) + 2 + k) % 2) continue;
      const L0 = j * MKF.w, L1 = L0 + MKF.w, q = [mkFloorWorld(c, L0, f0), mkFloorWorld(c, L1, f0), mkFloorWorld(c, L1, f1), mkFloorWorld(c, L0, f1)];
      X.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) X.lineTo(q[i][0], q[i][1]); X.closePath(); }
  }
  X.fill();
}
// for render/floor_check: how a floor point moves on screen (same transform as the drawing)
window.FLOOR_MODEL = { colors: MKF.colors, world: mkFloorWorld, fRange: [MKF.f0, MKF_ROWS[MKF_ROWS.length - 1]],
  rows: MKF_ROWS.slice(0, -1).map((f, k) => 2 / (1 / f + 1 / MKF_ROWS[k + 1])), edges: MKF_ROWS };   // tile-row centres (in depth)
function mkStand(x, t) {   // fruit stand: three crates, apples, bananas, oranges
  const g = MK.ground;
  rr(x - 170, g - 260, 340, 260, 12, '#c98a4a', 7); for (const yy of [-200, -130, -60]) line(x - 164, g + yy, x + 164, g + yy, '#8a5a2a', 5);
  rr(x - 190, g - 300, 380, 50, 10, '#ff6b4a', 6); for (let i = 0; i < 6; i++) poly([x - 190 + i * 64, g - 250, x - 158 + i * 64, g - 222, x - 126 + i * 64, g - 250], i % 2 ? '#ffffff' : '#ffd166', 4);
  const R = rng(77);
  for (let i = 0; i < 7; i++) circ(x - 150 + i * 22 + R() * 6, g - 318 - R() * 10, 22, '#ff3b3b', 4);
  for (let i = 0; i < 3; i++) { X.save(); X.translate(x + 30 + i * 34, g - 320); X.rotate(-0.4 + i * 0.2); ell(0, 0, 40, 14, '#ffe14a', 4); X.restore(); }
  line(x - 140, g - 300, x - 140, g - 560, '#8a5a2a', 9); line(x + 140, g - 300, x + 140, g - 560, '#8a5a2a', 9);
  rr(x - 180, g - 600, 360, 60, 14, '#ffd23f', 6); for (let i = 0; i < 5; i++) circ(x - 120 + i * 60, g - 570, 16, '#ff8a1a', 4);
}
function mkCart(x, y, rot, t, load) {
  X.save(); X.translate(x, y); X.rotate(rot || 0);
  for (const dx of [-120, 110]) { circ(dx, -22, 22, OL, 0); circ(dx, -22, 9, '#c9d6e3', 0); }
  line(-130, -46, 120, -46, '#9aa8b8', 10); line(-110, -46, -150, -230, '#9aa8b8', 10); line(120, -46, 150, -230, '#9aa8b8', 10);
  poly([-160, -240, 160, -240, 130, -70, -130, -70], 'rgba(200,215,230,.35)', 7);
  for (let i = 1; i < 8; i++) line(-160 + i * 40 - (i - 4) * 4, -236, -130 + i * 32 - (i - 4) * 2, -74, 'rgba(120,140,160,.8)', 4);
  for (let j = 1; j < 4; j++) line(-160 + j * 8, -240 + j * 42, 160 - j * 8, -240 + j * 42, 'rgba(120,140,160,.8)', 4);
  line(150, -230, 215, -265, '#9aa8b8', 10); rr(200, -282, 40, 30, 8, '#ff3d7f', 5);
  if (load) load();
  X.restore();
}
function mkBucket(x, y, tip) {
  X.save(); X.translate(x + 60 * tip, y); X.rotate(tip * 1.45);
  poly([-60, -120, 60, -120, 48, 0, -48, 0], '#ffd23f', 7); rr(-66, -132, 132, 22, 8, '#f4a300', 6); line(-50, -66, 50, -66, 'rgba(0,0,0,.15)', 6);
  if (tip < 0.5) { ell(0, -124, 52, 9, '#7fd8ff', 0); }
  line(-20, -126, -70, -300, '#b07a4a', 10); for (let i = 0; i < 6; i++) line(-20, -120, -40 + i * 9, -96, '#f6f0e6', 7);
  X.restore();
}
function mkPuddle(x0, x1, k, t) {
  if (k <= 0) return; const g = MK.ground, cx = (x0 + x1) / 2, w = (x1 - x0) / 2 * k;
  withAlpha(0.75, () => ell(cx, g + 8, w, 26 * Math.min(1, k * 1.5), '#8fdcff', 0));
  withAlpha(0.9, () => ell(cx - w * 0.3, g + 2, w * 0.4, 6, '#ffffff', 0));
  for (let i = 0; i < 4; i++) glowDot(cx - w * 0.8 + i * w * 0.5, g + 4, 26, '#ffffff', 0.5 + 0.4 * Math.sin(t * 5 + i * 2));
}
function mkRipple(x, t0, t) { const k = (t - t0) / 0.6; if (k <= 0 || k >= 1) return; withAlpha(1 - k, () => { X.beginPath(); X.ellipse(x, MK.ground + 8, 30 + 90 * k, 6 + 14 * k, 0, 0, TAU); X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.stroke(); }); }
function mkSign(x, y) { poly([x - 60, y, x - 34, y - 190, x + 34, y - 190, x + 60, y], '#ffd23f', 7); poly([x - 6, y - 160, x + 24, y - 120, x - 2, y - 86, x + 22, y - 50], null, 8); circ(x - 10, y - 166, 12, OL, 0); ell(x, y - 30, 30, 6, '#7fd8ff', 0); }
