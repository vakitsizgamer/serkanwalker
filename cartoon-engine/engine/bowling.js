'use strict';
// ---------------------------------------------------------------------------
// bowling.js — neon bowling alley for episode 22, built on engine/deep.js (full 2.5D: every piece has a depth z).
// Floor y = 1500. Our lane boards x 330..750 (centre 540); gutters 270..330 / 750..810; right divider 810..870;
// left lane −390..30, right lane 870..1290. Foul line z = 0, pins z 2000..2300, pin deck to 2480, pit behind,
// pinsetter wall z 2560, back wall z 2700. Ball return hood between the left lane and ours (x 110..250, z −420..−40).
// ---------------------------------------------------------------------------
const BW = {
  floor: 1500, lane: [330, 750], cx: 540, gut: 60, foul: 0, pinZ: 2000, deck: 2480, wall: 2560, back: 2700,
  lanes: [-180, 540, 1080], ceil: 260, sweepZ: 1950,
  rack: [180, 1318, -40], dryer: [-40, -40],
};
const BW_NEON = ['#ff3ad8', '#3af2ff', '#ffe23a', '#7dff5a', '#ff7a2a', '#a06aff'];
// pin positions (x, z) of the 10-pin triangle on a lane centred at cx
function bwPinSpots(cx) { const r = []; for (let row = 0; row < 4; row++) for (let i = 0; i <= row; i++) r.push([cx + (i - row / 2) * 120, BW.pinZ + row * 100]); return r; }

function bwPin(x, y, rot = 0, a = 1) {   // (x, y) = base centre on its depth card; height 150
  X.save(); X.translate(x, y); X.rotate(rot); if (a < 1) X.globalAlpha *= a;
  X.beginPath(); X.moveTo(-14, 0); X.bezierCurveTo(-30, -40, -28, -70, -12, -95); X.bezierCurveTo(-8, -102, -12, -118, -14, -128);
  X.bezierCurveTo(-16, -152, 16, -152, 14, -128); X.bezierCurveTo(12, -118, 8, -102, 12, -95); X.bezierCurveTo(28, -70, 30, -40, 14, 0); X.closePath();
  sty(lgrad(-30, 0, 30, 0, ['#d8d8e8', '#ffffff', '#e0e0ec']), 5); X.fill(); X.stroke();
  for (const yy of [-106, -96]) { X.beginPath(); X.moveTo(-11, yy); X.quadraticCurveTo(0, yy + 4, 11, yy); X.strokeStyle = '#e8203a'; X.lineWidth = 5; X.stroke(); }
  ell(-8, -60, 5, 18, 'rgba(255,255,255,.9)', 0, 0.1);
  X.restore();
}
// bowling ball: (x, y) centre, roll = rolling angle (holes travel over the top), spin = in-plane rotation
function bwBall(x, y, r, col = ['#7ad8ff', '#2a6ae8', '#123a9a'], roll = 0, spin = 0, stars = true) {
  X.save(); X.translate(x, y); X.rotate(spin);
  circ(0, 0, r, rgrad(0, 0, r, col), 6);
  if (stars) for (let i = 0; i < 4; i++) star(Math.cos(i * 1.7 + 1) * r * 0.55, Math.sin(i * 2.3) * r * 0.5, r * 0.12, 'rgba(255,255,255,.55)', 0);
  const cr = Math.cos(roll), sr = Math.sin(roll);
  if (cr > 0) for (const [hx, hy] of [[-0.22, -0.1], [0.22, -0.1], [0, 0.22]]) { const yy = (hy * cr - 0.5 * sr) * r; ell(hx * r, yy, r * 0.1, r * 0.1 * cr, '#0a0a1a', 0); }
  ell(-r * 0.35, -r * 0.42, r * 0.22, r * 0.12, 'rgba(255,255,255,.6)', 0, -0.5);
  X.restore();
}
// ------------------------------- room -------------------------------------------------
function bwBackWall(c, t) {
  const Z = BW.back;
  if (!dTo(c, Z, t)) return;
  X.fillStyle = lgrad(0, -600, 0, 1500, ['#1a0a3a', '#3a1470', '#2a0e58']); X.fillRect(-3000, -1200, 7200, 2800);
  for (let i = 0; i < 40; i++) { const x = -2400 + hash(i) * 6000, y = -600 + hash(i * 3.3) * 1400; star(x, y, 10 + 12 * hash(i + 1), BW_NEON[i % 6], 0, t * 0.3 + i, 4, 0.4); }
  // big neon planets and lightning bolts
  for (const [x, y, r, k] of [[-1500, 200, 160, 0], [2600, 120, 190, 2], [540, -300, 120, 4]]) { glowDot(x, y, r * 2, BW_NEON[k], 0.5); circ(x, y, r, lgrad(x - r, y - r, x + r, y + r, [BW_NEON[k], BW_NEON[(k + 1) % 6]]), 8); X.beginPath(); X.ellipse(x, y, r * 1.6, r * 0.35, -0.3, 0, TAU); X.strokeStyle = BW_NEON[(k + 2) % 6]; X.lineWidth = 14; X.stroke(); }
}
function bwPinsetterWall(c, t, strikeK = 0) {
  const Z = BW.wall;
  if (!dTo(c, Z, t)) return;
  // masks over each lane: colourful arched panels with a big pin + stars, dark deck openings below
  for (const [i, cx] of BW.lanes.entries()) {
    const x0 = cx - 290, x1 = cx + 290;
    rr(x0, 1110, x1 - x0, 400, 0, '#0c0618', 0);
    X.beginPath(); X.moveTo(x0, 1120); X.lineTo(x0, 640); X.quadraticCurveTo(cx, 520, x1, 640); X.lineTo(x1, 1120); X.closePath();
    sty(lgrad(x0, 0, x1, 0, [BW_NEON[(i * 2) % 6], BW_NEON[(i * 2 + 1) % 6], BW_NEON[(i * 2 + 3) % 6]]), 10); X.fill(); X.stroke();
    for (let k = 0; k < 6; k++) star(x0 + 60 + k * 92, 700 + (k % 2) * 40, 18, '#ffffff', 4, t + k, 5, 0.45);
    bwPin(cx - 70, 1060, -0.25); bwPin(cx + 70, 1060, 0.25); bwBall(cx, 940, 70, ['#ffffff', BW_NEON[(i + 4) % 6], '#2a0a4a'], 0.8, t * 2, false);
    if (cx === BW.cx && strikeK > 0) withAlpha(strikeK, () => { glowDot(cx, 860, 520, '#fff6a0', 0.9); star(cx, 860, 230 * (0.9 + 0.1 * Math.sin(t * 20)), '#ffe23a', 10, t * 2, 8, 0.5); });
  }
  // columns between lanes
  for (const x of [180, 900]) rr(x - 70, 600, 140, 920, 14, lgrad(x - 70, 0, x + 70, 0, ['#2a2a4a', '#5a5a8a', '#2a2a4a']), 8);
}
function bwCeiling(c, t) {
  const y = BW.ceil;
  dQuad(c, [[-1800, y, -1200], [2900, y, -1200], [2900, y, BW.back], [-1800, y, BW.back]], P => lgrad(0, P[0][1], 0, P[2][1], ['#0e0626', '#22104a']));
  for (const [i, x] of [-1100, -500, 160, 900, 1600, 2300].entries()) { const col = BW_NEON[i % 6]; dLine(c, [x, y + 6, -1200], [x, y + 6, BW.back], col, 14); dLine(c, [x, y + 6, -1200], [x, y + 6, BW.back], '#ffffff', 4); }
  for (let z = -600; z < BW.back; z += 500) dLine(c, [-1800, y + 4, z], [2900, y + 4, z], 'rgba(160,120,255,.35)', 4);
}
function bwSideWalls(c, t) {
  for (const [s, x] of [[-1, -1700], [1, 2800]]) {
    dQuad(c, [[x, BW.ceil, -1200], [x, BW.ceil, BW.back], [x, BW.floor, BW.back], [x, BW.floor, -1200]], P => lgrad(P[0][0], 0, P[1][0], 0, ['#5a1a8a', '#2a0a5a']));
    for (let k = 0; k < 6; k++) { const z0 = -800 + k * 520, z1 = z0 + 300; dQuad(c, [[x, 600, z0], [x, 600, z1], [x, 1050, z1], [x, 1050, z0]], BW_NEON[(k + (s > 0 ? 3 : 0)) % 6], 6); }
    dLine(c, [x, 1180, -1200], [x, 1180, BW.back], '#3af2ff', 10);
  }
}
function bwFloor(c, t, o = {}) {
  const F = BW.floor;
  // carpet (approach back) and wood approach
  dFloor(c, -1700, 2800, -1300, -420, '#1a0a3a', F);
  for (let i = 0; i < 26; i++) { const x = -1600 + hash(i) * 4300, z = -1250 + hash(i * 2.7) * 800, w = 50 + 40 * hash(i + 3); dQuad(c, [[x, F, z], [x + w, F, z], [x + w * 0.5, F, z + w]], BW_NEON[i % 6]); }
  dFloor(c, -1700, 2800, -420, 0, P => lgrad(0, P[2][1], 0, P[0][1], ['#c8843e', '#e8a85a']), F);
  for (let x = -1660; x < 2800; x += 70) dLine(c, [x, F, -420], [x, F, 0], 'rgba(120,60,20,.35)', 2);
  // lanes, gutters, dividers out to the pit
  for (const cx of BW.lanes) {
    const x0 = cx - 210, x1 = cx + 210;
    dFloor(c, x0 - BW.gut, x0, 0, BW.deck, '#3a3a5a', F); dFloor(c, x1, x1 + BW.gut, 0, BW.deck, '#3a3a5a', F);
    dFloor(c, x0, x1, 0, BW.deck, P => lgrad(0, P[2][1], 0, P[0][1], ['#e8b868', '#ffd89a', '#f2c07a']), F);
    for (let x = x0 + 30; x < x1; x += 30) dLine(c, [x, F, 0], [x, F, BW.deck], 'rgba(150,90,30,.28)', 2);
    for (let i = 0; i < 7; i++) { const ax = x0 + 45 + i * 55, az = 520 + Math.abs(i - 3) * 60; dQuad(c, [[ax - 12, F, az], [ax + 12, F, az], [ax, F, az + 70]], '#e8203a'); }
    for (let i = 0; i < 5; i++) { const ax = x0 + 90 + i * 60; dQuad(c, [[ax - 8, F, 200], [ax + 8, F, 200], [ax + 8, F, 216], [ax - 8, F, 216]], '#3a1a0a'); }
    dFloor(c, x0 - BW.gut, x1 + BW.gut, BW.pinZ - 90, BW.deck, 'rgba(255,240,220,.25)', F);
  }
  for (const x of [-450 - 120, 90, 810, 1350]) { dFloor(c, x, x + (x === 90 ? 180 : 60), 0, BW.deck, '#5a2a8a', F); dLine(c, [x, F, 0], [x, F, BW.deck], '#3af2ff', 4); }
  dFloor(c, -1700, 2800, BW.deck, BW.wall, '#06030e', F);
  // foul line
  dFloor(c, -1700, 2800, -6, 6, '#e8203a', F);
}
// ------------------------------- machines and props ----------------------------------------------
function bwHood(c, t, rumble = 0) {   // ball return: hood box toward the lane (z rz+30 … rz+300), rack rails toward the bowler; call via dPush at rz+300
  const [rx, ry, rz] = BW.rack, j = rumble ? Math.sin(t * 50) * 5 * rumble : 0, F = BW.floor;
  const zf = rz + 30, zb = rz + 300, x0 = rx - 75, x1 = rx + 75, top = 1215 + j;
  if (rz - 120 - c.cz < DEEP.near * 2) return;                      // behind the camera
  dScreen(c, t);
  dQuad(c, [[x0, top, zb], [x1, top, zb], [x1, top, zf], [x0, top, zf]], '#ff7ae8', 6);                                     // top
  if (c.x > x1) dQuad(c, [[x1, top, zf], [x1, top, zb], [x1, F, zb], [x1, F, zf]], '#6a1a9a', 6);                          // side
  if (c.x < x0) dQuad(c, [[x0, top, zf], [x0, top, zb], [x0, F, zb], [x0, F, zf]], '#6a1a9a', 6);
  dQuad(c, [[x0, top, zf], [x1, top, zf], [x1, F, zf], [x0, F, zf]], P => lgrad(P[0][0], 0, P[1][0], 0, ['#a02ac8', '#ff5ae8', '#a02ac8']), 6);  // front
  if (!dTo(c, zf, t)) return;
  for (let i = 0; i < 4; i++) star(x0 + 22 + i * 36, top + 30, 9, BW_NEON[i % 6], 0);
  X.beginPath(); X.moveTo(rx - 58, 1430); X.lineTo(rx - 58, 1330 + j); X.quadraticCurveTo(rx, 1266 + j, rx + 58, 1330 + j); X.lineTo(rx + 58, 1430); X.closePath(); sty('#0a0418', 6); X.fill(); X.stroke();
  dScreen(c, t);
  dQuad(c, [[rx - 56, 1372, rz - 120], [rx + 56, 1372, rz - 120], [rx + 56, 1420, rz - 120], [rx - 56, 1420, rz - 120]], '#c43ad8', 5);   // rack end plate
  for (const dx of [-46, 46]) dLine(c, [rx + dx, 1420, rz - 120], [rx + dx, F, rz - 120], '#6a1a9a', 10);
  for (const dx of [-40, 40]) dLine(c, [rx + dx, 1372, zf], [rx + dx, 1372, rz - 120], '#d8d8f0', 9);
}
function bwDryer(c, t, on = 0) {   // hand dryer post with a vent on top (warm air streaks when on)
  const [x, z] = BW.dryer;
  if (!dTo(c, z, t)) return;
  rr(x - 22, 1260, 44, 240, 8, '#4a4a6a', 6); rr(x - 60, 1220, 120, 50, 14, '#3af2ff', 6);
  for (let i = 0; i < 5; i++) line(x - 40 + i * 20, 1232, x - 40 + i * 20, 1258, '#0a3a4a', 4);
  if (on) for (let i = 0; i < 6; i++) { const k = (t * 1.8 + i / 6) % 1; withAlpha(on * (1 - k) * 0.7, () => { X.beginPath(); X.moveTo(x - 40 + i * 16, 1215 - k * 160); X.quadraticCurveTo(x - 30 + i * 16 + Math.sin(k * 8 + i) * 16, 1180 - k * 200, x - 40 + i * 16, 1150 - k * 240); X.strokeStyle = '#fff0c8'; X.lineWidth = 6; X.stroke(); }); }
}
function bwSweep(c, t, drop) {   // pinsetter sweep bar across our lane at z sweepZ; drop 0 up … 1 down; push = extra z
  const z = BW.sweepZ + (drop.push || 0);
  if (!dTo(c, z, t)) return;
  const y = lerp(1060, 1395, drop.k);
  for (const x of [BW.lane[0] - 50, BW.lane[1] + 50]) { line(x, 1000, x, y, '#9a9ab8', 14); line(x, 1000, x, y, '#d8d8f0', 6); }
  rr(BW.lane[0] - 70, y, 560, 90, 12, lgrad(0, y, 0, y + 90, ['#ffe23a', '#ff9a2a']), 8);
  for (let i = 0; i < 7; i++) poly([BW.lane[0] - 40 + i * 80, y + 90, BW.lane[0] + i * 80, y, BW.lane[0] + 30 + i * 80, y, BW.lane[0] - 10 + i * 80, y + 90], '#1a1a2a', 0);
}
function bwRamp(c, t, x, z) {   // toy ramp on the lane: low end toward the camera
  dScreen(c, t);
  const F = BW.floor, w = 80, L = 160, h = 90;
  dQuad(c, [[x - w, F, z], [x + w, F, z], [x + w, F - h, z + L], [x - w, F - h, z + L]], P => lgrad(0, P[2][1], 0, P[0][1], ['#ff7a2a', '#ffe23a']), 6);
  for (const s of [-1, 1]) dQuad(c, [[x + s * w, F, z], [x + s * w, F - h, z + L], [x + s * w, F, z + L]], '#c84a1a', 5);
  for (let i = 1; i < 4; i++) dLine(c, [x - w, F - h * i / 4, z + L * i / 4], [x + w, F - h * i / 4, z + L * i / 4], '#e8203a', 5);
}
function bwBumpers(c, t, k) {   // kids' bumper rails rising out of both gutters (k 0..1)
  if (k <= 0) return;
  dScreen(c, t);
  const F = BW.floor, h = 55 * k;
  for (const x of [BW.lane[0] - 30, BW.lane[1] + 30]) {
    dQuad(c, [[x, F, 0], [x, F - h, 0], [x, F - h, BW.pinZ - 100], [x, F, BW.pinZ - 100]], P => lgrad(P[0][0], 0, P[2][0], 0, ['#7dff5a', '#3af2ff']), 5);
    dLine(c, [x, F - h, 0], [x, F - h, BW.pinZ - 100], '#ffffff', 5);
  }
}
function bwMonitor(c, t, z, pinsUp, flash = 0) {   // overhead screen: pin icons (standing / knocked), no text
  if (z - c.cz < 750) return;                                        // too close to the lens: it would fill the frame
  if (!dTo(c, z, t)) return;
  const x = BW.cx, y = 470;
  line(x - 120, BW.ceil, x - 120, y - 120, '#6a6a8a', 10); line(x + 120, BW.ceil, x + 120, y - 120, '#6a6a8a', 10);
  rr(x - 230, y - 130, 460, 260, 22, '#1a1a2e', 10); rr(x - 205, y - 108, 410, 216, 14, flash > 0 ? `rgba(255,${200 + 55 * flash | 0},90,1)` : '#0e2a4a', 0);
  const sp = bwPinSpots(x).map(([px, pz]) => [px, y - 70 + (pz - BW.pinZ) * 0.5]);
  for (const [i, [px, py]] of sp.entries()) { const up = pinsUp[i]; circ(px - (px - x) * 0.45, py, 15, up ? '#ffffff' : 'rgba(255,255,255,.15)', 3, up ? OL : 'rgba(255,255,255,.3)'); }
}
