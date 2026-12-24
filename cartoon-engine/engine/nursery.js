'use strict';
// ---------------------------------------------------------------------------
// nursery.js — the cosmic nursery (episode 32, Super Squad part 3), lane 1600. Prefix nb. Needs space.js, heroes.js, herobase.js.
//   nbRoom(c, t, o)      giant nursery seen from inside a playpen.  o = { lit: 0..1, baby: fn drawn behind the rail }
//   nbBaby(x, y, R, t, o) the starry baby.  o = { ex: smile|joy|wow|sad|cry|sleep|pout, lx, ly, rot, eyes: true = only the eyes, body }
//   nbArm(x0,y0,x1,y1,t,o) arm over the rail, o = { grip, point }     nbFingers(x, y, R) fingers in front of something held
//   nbLamp(x, y, t, o)   night lamp with a star socket and a shard socket, o = { star, shard, lit }
//   nbSaw nbBlock nbBonnet nbDummy nbHalfMoon nbPlaster   props      nbCot(c, t) nbQuilt(c, t)  bedtime set
// ---------------------------------------------------------------------------
const NB = { colors: ['#7af0d4', '#ff7fc4'] };
const NB_EDGE = '#9af0ff';
function nbPlanet(x, y, r, a, b, ring) { circ(x, y, r, rgrad(x, y, r, ['#ffffff', a, b]), 7); if (ring) { X.beginPath(); X.ellipse(x, y, r * 1.7, r * 0.36, -0.3, 0.2, Math.PI - 0.2); X.strokeStyle = OL; X.lineWidth = 24; X.stroke(); X.strokeStyle = ring; X.lineWidth = 13; X.stroke(); } }
function nbBack(c, t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = lgrad(0, 0, 0, H * 0.8, ['#3a1c9c', '#6a2cc0', '#c0409c']); X.fillRect(0, 0, W, H);
  spPar(c, t, 0.35, () => {
    const x0 = c.x * 0.35 - 760, x1 = x0 + 1520; for (let i = Math.floor(x0 / 150); i * 150 < x1; i++) { if (i % 2) { X.fillStyle = 'rgba(255,140,230,.13)'; X.fillRect(i * 150, -400, 150, 2200); } for (let j = 0; j < 7; j++) star(i * 150 + 75, 60 + j * 190 + (i % 2) * 95, 17 + 4 * Math.sin(t * 2 + i * 3 + j), ['#ffe27a', '#ff9ae0', '#8af0ff'][((i + j) % 3 + 3) % 3], 0, 0.2 * i); }
    // round window with a galaxy
    const wx = 40, wy = 610; circ(wx, wy, 262, '#ffd23f', 9); X.save(); X.beginPath(); X.arc(wx, wy, 226, 0, TAU); X.fillStyle = lgrad(0, wy - 230, 0, wy + 230, ['#120640', '#3a1488', '#a02c9c']); X.fill(); X.clip(); glowDot(wx + 30, wy, 250, '#ff6ad0', 0.6); for (let j = 0; j < 3; j++) { X.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.2 + j * 2.1 + t * 0.25, r = i * 5.4; X.lineTo(wx + 20 + Math.cos(a) * r, wy + Math.sin(a) * r * 0.55); } X.strokeStyle = ['#8af0ff', '#ffb0f0', '#ffe98a'][j]; X.lineWidth = 13; X.lineCap = 'round'; X.stroke(); } const R = rng(6); for (let i = 0; i < 50; i++) circ(wx - 226 + R() * 452, wy - 226 + R() * 452, 2 + R() * 4, '#ffffff', 0); nbPlanet(wx - 120, wy + 100, 48, '#ffb04a', '#d0402a', '#ffe9b0'); X.restore(); line(wx, wy - 226, wx, wy + 226, OL, 22); line(wx, wy - 226, wx, wy + 226, '#ffd23f', 11); line(wx - 226, wy, wx + 226, wy, OL, 22); line(wx - 226, wy, wx + 226, wy, '#ffd23f', 11); X.beginPath(); X.arc(wx, wy, 226, 0, TAU); X.strokeStyle = OL; X.lineWidth = 9; X.stroke();
    // shelf of giant toys
    rr(400, 820, 620, 34, 10, '#ff9a3d', 8); for (const x of [470, 940]) poly([x, 854, x + 50, 854, x, 910], '#d86a1a', 6);
    { const x = 505, y = 820; circ(x - 42, y - 176, 28, '#ffb87a', 7); circ(x + 42, y - 176, 28, '#ffb87a', 7); ell(x, y - 52, 66, 58, '#ffb87a', 7); circ(x, y - 132, 62, '#ffb87a', 7); ell(x, y - 116, 28, 21, '#ffe9c8', 5); circ(x - 24, y - 146, 7, OL, 0); circ(x + 24, y - 146, 7, OL, 0); ell(x, y - 124, 9, 7, OL, 0); heart(x, y - 48, 0.42, '#ff4a8a'); }
    { const x = 690, y = 820; for (const d of [-1, 1]) poly([x + d * 34, y - 80, x + d * 84, y - 4, x + d * 30, y - 24], '#ff5a6a', 6); X.beginPath(); X.moveTo(x - 42, y - 20); X.quadraticCurveTo(x - 66, y - 150, x, y - 246); X.quadraticCurveTo(x + 66, y - 150, x + 42, y - 20); X.closePath(); sty('#f4f8ff', 8); X.fill(); X.stroke(); circ(x, y - 128, 26, '#5ae0ff', 7); rr(x - 34, y - 26, 68, 22, 6, '#ffd23f', 6); }
    circ(860, 756, 64, rgrad(860, 756, 64, ['#ffffff', '#5ae0ff', '#1a70d0']), 7); X.beginPath(); X.ellipse(860, 756, 64, 20, 0.4, 0, TAU); X.strokeStyle = '#ffe14a'; X.lineWidth = 12; X.stroke();
    // garland of moons and stars
    X.beginPath(); X.moveTo(x0, 250); for (let x = Math.floor(x0 / 260) * 260; x < x1; x += 260) X.quadraticCurveTo(x + 130, 350, x + 260, 250); X.strokeStyle = OL; X.lineWidth = 6; X.stroke(); for (let i = Math.floor(x0 / 87); i * 87 < x1; i++) { const u = ((i * 87) % 260 + 260) % 260 / 260, y = 250 + 200 * u * (1 - u), q = ['#ffe14a', '#8af0ff', '#ff9ae0', '#8af07a'][((i % 4) + 4) % 4]; glowDot(i * 87, y + 22, 60, q, 0.4 + 0.2 * Math.sin(t * 3 + i)); if (i % 2) star(i * 87, y + 22, 25, q, 5, 0.1); else circ(i * 87, y + 22, 19, q, 5); }
  });
}
function nbRail(c, t) {
  const x0 = c.x * SP.f0 - 950, x1 = x0 + 1900, top = 1300, bot = SP.horizon + (SP.ground - SP.horizon) * SP.f0;
  for (let i = Math.floor(x0 / 104); i * 104 < x1; i++) { const q = ['#ffd23f', '#5ae0ff', '#ff8ac4', '#8af07a'][((i % 4) + 4) % 4]; rr(i * 104, top, 40, bot - top, 14, q, 7); line(i * 104 + 11, top + 40, i * 104 + 11, bot - 46, 'rgba(255,255,255,.6)', 7); }
  rr(x0 - 20, bot - 48, x1 - x0 + 40, 50, 12, '#ff9a3d', 8); rr(x0 - 20, top - 30, x1 - x0 + 40, 66, 32, lgrad(0, top - 30, 0, top + 36, ['#ffffff', '#ffc0e4', '#ff7abf']), 8); for (let i = Math.floor(x0 / 130); i * 130 < x1; i++) star(i * 130 + 65, top + 3, 19, '#ffe14a', 4, 0.1);
  // toys in front of the rail
  const near = x => Math.abs(x - c.x * SP.f0) < 1000; if (near(330)) { const x = 330; rr(x - 100, bot - 22, 200, 26, 10, '#ffd23f', 7); for (let i = 0; i < 5; i++) rr(x - 88 + i * 13, bot - 66 - i * 42, 176 - i * 26, 42, 21, ['#ff5a6a', '#ff9a3d', '#ffe14a', '#5ddc5a', '#4ab0ff'][i], 7); circ(x, bot - 256, 24, '#b07cff', 7); }
  if (near(1330)) { nbBlock(1330, bot, 128, 0); nbBlock(1455, bot, 118, 1); nbBlock(1385, bot - 128, 112, 2); } if (near(1700)) circ(1680, bot - 84, 84, rgrad(1680, bot - 84, 84, ['#fff', '#ff6a8a', '#c0204a']), 8);
}
function nbBlock(x, y, s, k) { const q = [['#ff6a7a', '#ffe14a'], ['#4ab8ff', '#ffffff'], ['#ffc83a', '#ff5aa8'], ['#6ad86a', '#ffe14a'], ['#a878ff', '#8af0ff']][k % 5]; rr(x - s / 2, y - s, s, s, s * 0.12, q[0], 8); rr(x - s * 0.36, y - s * 0.86, s * 0.72, s * 0.72, s * 0.08, 'rgba(255,255,255,.35)', 5); if (k % 3 === 0) star(x, y - s * 0.5, s * 0.27, q[1], 6, 0); else if (k % 3 === 1) heart(x, y - s * 0.5, s / 190, q[1]); else circ(x, y - s * 0.5, s * 0.22, q[1], 6); }
function nbRoom(c, t, o = {}) {
  nbBack(c, t); applyCam(c, t); if (o.baby) o.baby(); spPar(c, t, SP.f0, () => nbRail(c, t)); applyCam(c, t);
  spGrid(c, spFloorWorld, NB.colors[0], NB.colors[1], y => y > c.y + H / (2 * c.z) + 120);
  const lit = o.lit == null ? 1 : o.lit; if (lit < 1) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(10,4,48,${0.94 * (1 - lit)})`; X.fillRect(0, 0, W, H); X.restore(); }
}
// ---- the baby
function nbEye(x, y, R, o, t) {
  ell(x, y, R * 0.225, R * 0.27, '#ffffff', 9, 0, '#120a4a'); const ix = x + (o.lx || 0) * R * 0.075, iy = y + (o.ly || 0) * R * 0.09; X.save(); X.beginPath(); X.ellipse(x, y, R * 0.21, R * 0.255, 0, 0, TAU); X.clip();
  circ(ix, iy, R * 0.175, rgrad(ix, iy, R * 0.175, ['#8affff', '#3a7aff', '#6a1ad0']), 0); circ(ix, iy, R * 0.105, '#0c0430', 0); star(ix - R * 0.055, iy - R * 0.075, R * 0.062, '#ffffff', 0, 0.2, 4, 0.4); circ(ix + R * 0.06, iy + R * 0.06, R * 0.026, '#ffd0ff', 0);
  if (o.lid) { X.fillStyle = '#4a5ae0'; X.fillRect(x - R * 0.3, y - R * 0.3, R * 0.6, R * 0.57 * o.lid); } X.restore(); }
function nbBaby(x, y, R, t, o = {}) {
  const ex = o.ex || 'smile', bl = ((t + 0.6) % 2.9) < 0.13 && !o.noBlink; X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(1 + (o.sq || 0), 1 - (o.sq || 0)); const ey = -R * 0.02, exx = R * 0.36;
  if (!o.eyes) {
    if (o.body !== false) { ell(0, R * 1.42, R * 0.98, R * 0.95, lgrad(0, R * 0.6, 0, R * 2, ['#ffe98a', '#ffb03a']), 10); for (const [a, b] of [[-0.5, 1.15], [0.05, 1.3], [0.5, 1.12], [-0.7, 1.5], [0.72, 1.5]]) star(a * R, b * R, R * 0.09, '#ff6ab0', 5, a); ell(0, R * 0.86, R * 0.5, R * 0.15, '#ffffff', 8); }
    glowDot(0, 0, R * 1.7, '#7a6aff', 0.5); for (const d of [-1, 1]) circ(d * R * 1.02, R * 0.08, R * 0.17, '#2a3ab8', 10, NB_EDGE);
    ell(0, 0, R * 1.07, R, rgrad(0, 0, R * 1.1, ['#8a9aff', '#3a48d0', '#1c1078']), 11, 0, NB_EDGE); X.save(); X.beginPath(); X.ellipse(0, 0, R * 1.05, R * 0.98, 0, 0, TAU); X.clip(); glowDot(-R * 0.5, -R * 0.6, R * 0.7, '#c050ff', 0.5); glowDot(R * 0.7, R * 0.5, R * 0.6, '#30c8ff', 0.45); const Q = rng(31); for (let i = 0; i < 54; i++) { const a = Q() * TAU, r = (0.55 + Q() * 0.45) * R; circ(Math.cos(a) * r, Math.sin(a) * r, (2 + Q() * 6) * (0.75 + 0.35 * Math.sin(t * 4 + i)), i % 4 ? '#ffffff' : '#ffe98a', 0); } X.restore();
    for (const d of [-1, 1]) { glowDot(d * R * 0.68, R * 0.3, R * 0.3, '#ff7ad8', 0.75); ell(d * R * 0.68, R * 0.3, R * 0.15, R * 0.1, '#ff8ae0', 0); }
    X.beginPath(); X.moveTo(0, -R * 0.96); X.bezierCurveTo(-R * 0.1, -R * 1.3, R * 0.32, -R * 1.42, R * 0.24, -R * 1.18); X.strokeStyle = NB_EDGE; X.lineWidth = R * 0.11; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#2a3ab8'; X.lineWidth = R * 0.065; X.stroke(); glowDot(R * 0.24, -R * 1.16, R * 0.3, '#ffe98a', 0.6); star(R * 0.24, -R * 1.16, R * 0.11, '#ffe14a', 6, t * 0.7);
  }
  const shut = ex === 'joy' || ex === 'cry' || ex === 'sleep' || bl; for (const d of [-1, 1]) { const px = d * exx;
    if (shut) { X.beginPath(); if (ex === 'joy') X.arc(px, ey + R * 0.1, R * 0.18, Math.PI * 1.12, Math.PI * 1.88); else if (ex === 'cry') { X.moveTo(px + d * R * 0.18, ey - R * 0.12); X.lineTo(px - d * R * 0.13, ey + R * 0.02); X.lineTo(px + d * R * 0.18, ey + R * 0.14); } else X.arc(px, ey - R * 0.05, R * 0.19, Math.PI * 0.15, Math.PI * 0.85); X.strokeStyle = '#0c0430'; X.lineWidth = R * 0.085; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#d8f8ff'; X.lineWidth = R * 0.045; X.stroke(); }
    else nbEye(px, ey, R * (ex === 'wow' ? 1.18 : 1), Object.assign({}, o, { lid: o.lid || (ex === 'pout' ? 0.3 : 0) }), t);
    if (!o.eyes) { const by = ey - R * (ex === 'wow' ? 0.44 : 0.37), k = ex === 'sad' || ex === 'cry' ? 0.09 : ex === 'pout' ? -0.08 : 0; X.beginPath(); X.moveTo(px - d * R * 0.13, by - k * R); X.quadraticCurveTo(px, by - R * 0.06, px + d * R * 0.13, by + k * R); X.strokeStyle = NB_EDGE; X.lineWidth = R * 0.05; X.lineCap = 'round'; X.stroke(); } }
  if (!o.eyes) { const my = R * 0.42; X.beginPath();
    if (ex === 'joy' || ex === 'smile') { const w = ex === 'joy' ? 0.34 : 0.24, hh = ex === 'joy' ? 0.36 + 0.05 * Math.sin(t * 18) : 0.2; X.moveTo(-w * R, my - R * 0.06); X.quadraticCurveTo(0, my + R * 0.02, w * R, my - R * 0.06); X.quadraticCurveTo(w * R * 0.8, my + hh * R, 0, my + hh * R); X.quadraticCurveTo(-w * R * 0.8, my + hh * R, -w * R, my - R * 0.06); X.closePath(); sty('#5a0a4a', 9); X.fill(); X.stroke(); X.save(); X.clip(); ell(0, my + hh * R, w * R * 0.6, R * 0.12, '#ff6ab0', 0); X.restore(); rr(-R * 0.055, my - R * 0.03, R * 0.11, R * 0.09, 8, '#ffffff', 5); }
    else if (ex === 'cry') { const q = 1 + 0.06 * Math.sin(t * 26); ell(0, my + R * 0.13, R * 0.31 * q, R * 0.27 / q, '#5a0a4a', 9); X.save(); X.beginPath(); X.ellipse(0, my + R * 0.13, R * 0.29, R * 0.25, 0, 0, TAU); X.clip(); ell(0, my + R * 0.36, R * 0.2, R * 0.15, '#ff6ab0', 0); X.restore(); rr(-R * 0.055, my - R * 0.11, R * 0.11, R * 0.09, 8, '#ffffff', 5); }
    else if (ex === 'wow') ell(0, my + R * 0.06, R * 0.12, R * 0.16, '#5a0a4a', 9);
    else if (ex === 'sleep') ell(0, my, R * (0.07 + 0.03 * Math.sin(t * 2.6)), R * (0.08 + 0.03 * Math.sin(t * 2.6)), '#5a0a4a', 7);
    else { const w = 0.16 * (1 + 0.1 * Math.sin(t * 30) * (ex === 'sad' ? 1 : 0)); X.moveTo(-w * R, my + R * 0.1); X.quadraticCurveTo(0, my - R * 0.09, w * R, my + R * 0.1); X.strokeStyle = '#0c0430'; X.lineWidth = R * 0.075; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#d8f8ff'; X.lineWidth = R * 0.035; X.stroke(); } }
  X.restore();
}
function nbArm(x0, y0, x1, y1, t, o = {}) {   // sleeve rests on the rail at x0, y0; palm at x1, y1
  const lift = o.lift == null ? 190 : o.lift, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - lift * 0.5; for (const [q, w] of [[NB_EDGE, 128], ['#2f3cc4', 106]]) { X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo(mx, my, x1, y1 - 30); X.strokeStyle = q; X.lineWidth = w; X.lineCap = 'round'; X.stroke(); }
  for (let i = 1; i < 9; i++) { const k = i / 9, a = (1 - k) * (1 - k), b = 2 * k * (1 - k), d = k * k; circ(a * x0 + b * mx + d * x1 + 26 * Math.sin(i * 2.4), a * y0 + b * my + d * (y1 - 30) + 18 * Math.cos(i * 3.1), 4 + 2 * Math.sin(t * 5 + i), i % 3 ? '#ffffff' : '#ffe98a', 0); }
  if (o.sleeve !== false) { circ(x0, y0 + 4, 92, rgrad(x0, y0, 92, ['#fff0a0', '#ffc84a', '#f09a2a']), 9); star(x0, y0 + 6, 34, '#ff6ab0', 5, 0.2); }
  if (!o.grip) { X.save(); X.translate(x1, y1); X.rotate(o.rot || 0); for (let i = 0; i < 4; i++) { const a = (i - 1.5) * 0.52 + 0.06 * Math.sin((o.t2 || t) * 14 + i * 1.6) * (o.wiggle || 0), L = 104; for (const [q, w] of [[NB_EDGE, 58], [i % 2 ? '#4452e0' : '#2f3cc4', 41]]) line(Math.sin(a) * 40, Math.cos(a) * 40, Math.sin(a) * L * (1 - 0.35 * (o.pinch || 0)), Math.cos(a) * L, q, w); } X.restore(); }
  circ(x1, y1, 80, rgrad(x1, y1, 80, ['#7a88ff', '#3a48d0', '#1c1078']), 9, NB_EDGE); star(x1, y1, 26, '#ff8ae0', 0, t, 4, 0.35);
}
function nbFingers(x, y, R, sq = 0) {   // from a palm above the head: two fingers down each side, a short one in the middle
  const k = 1 - sq * 0.22; for (const [bx, kx, ky, tx, ty] of [[-0.42, -1.5, -0.95, -0.84, 0.5], [0.42, 1.5, -0.95, 0.84, 0.5], [-0.24, -0.86, -1.1, -0.66, -0.5], [0.24, 0.86, -1.1, 0.66, -0.5]]) for (const [q, w] of [[NB_EDGE, R * 0.42], [Math.abs(bx) > 0.3 ? '#3a48d0' : '#4f5ee8', R * 0.27]]) { X.beginPath(); X.moveTo(x + bx * R, y - R * 1.2); X.quadraticCurveTo(x + kx * R * k, y + ky * R, x + tx * R * k, y + ty * R); X.strokeStyle = q; X.lineWidth = w; X.lineCap = 'round'; X.stroke(); }
}
// ---- night lamp
const nbSock = { star: [-52, 2], shard: [54, 4] };
function nbShardPath(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(0.2); X.beginPath(); for (const [a, b] of [[0, -62], [26, -18], [18, 42], [-14, 50], [-28, -10]]) X.lineTo(a, b); X.closePath(); X.restore(); }
function nbLamp(x, y, t, o = {}) {
  const k = o.lit || 0, half = o.half || 0, g = Math.max(k, half); line(x, y - 2400, x, y - 150, OL, 16); line(x, y - 2400, x, y - 150, '#ffd23f', 7); if (g > 0) { glowDot(x, y, 700 * g, '#ffe98a', 0.6 * g); if (k > 0) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.4; withAlpha(0.22 * k, () => poly([x, y, x + Math.cos(a) * 1200, y + Math.sin(a) * 1200, x + Math.cos(a + 0.22) * 1200, y + Math.sin(a + 0.22) * 1200], ['#fff0a0', '#ffb0f0', '#a0f4ff'][i % 3], 0)); } }
  for (let i = -2; i <= 2; i++) { const yy = y + 190 + (i % 2 ? 0 : 46) + 6 * Math.sin(t * 3 + i); if (i === 0 && o.noMid) continue; line(x + i * 58, y + 90, x + i * 58, yy, OL, 5); star(x + i * 58, yy, 25, g > 0.3 ? ['#ffe14a', '#8af0ff', '#ff9ae0'][(i + 3) % 3] : '#8a86c8', 6, 0.15 * Math.sin(t * 2 + i)); }
  const on = (a, b) => g > 0.3 ? a : b; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.13; poly([x + Math.cos(a - 0.13) * 128, y + Math.sin(a - 0.13) * 128, x + Math.cos(a) * 178, y + Math.sin(a) * 178, x + Math.cos(a + 0.13) * 128, y + Math.sin(a + 0.13) * 128], on('#ffb03a', '#7a74c0'), 7); }
  circ(x, y, 134, rgrad(x, y, 134, g > 0.3 ? ['#fffbe0', '#ffe27a', '#ffb03a'] : ['#d8d4ff', '#a09ae0', '#6a62b4']), 9); circ(x, y - 146, 20, '#ffd23f', 6);
  const [sx, sy] = nbSock.star, [hx, hy] = nbSock.shard; star(x + sx, y + sy, 50, '#241460', 6, 0); if (o.star) { glowDot(x + sx, y + sy, 120, '#ffe98a', 0.6 * g); star(x + sx, y + sy, 45, '#ffd42a', 6, 0); star(x + sx, y + sy, 23, '#fffbe0', 0, 0); }
  nbShardPath(x + hx, y + hy, 1.12); sty('#241460', 6); X.fill(); X.stroke(); if (o.pulse) { nbShardPath(x + hx, y + hy, 1.12 + 0.1 * Math.sin(t * 12)); X.strokeStyle = `rgba(230,120,255,${o.pulse})`; X.lineWidth = 12; X.stroke(); } if (o.shard) { glowDot(x + hx, y + hy, 130, '#ff8af0', 0.8 * k); nbShardPath(x + hx, y + hy, 1); sty(k > 0.3 ? '#ff9af4' : '#7a2ad0', 6); X.fill(); X.stroke(); }
}
// ---- props
const nbSawEnd = (d, a) => [760 + d * 165 * Math.cos(a), SP.ground - 96 + d * 165 * Math.sin(a) - 14];
function nbSaw(a) { const y = SP.ground; poly([700, y, 820, y, 772, y - 92, 748, y - 92], '#ff6a7a', 8); circ(760, y - 40, 15, '#ffe14a', 5); X.save(); X.translate(760, y - 96); X.rotate(a); rr(-200, -14, 400, 28, 10, '#ffd23f', 8); for (let i = 1; i < 16; i++) line(-200 + i * 25, -10, -200 + i * 25, i % 4 ? -2 : 4, '#8a5a10', 5); X.restore(); circ(760, y - 96, 13, '#ffffff', 5); }
function nbBonnet(R, t) { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i / 8 * 0.96); circ(Math.cos(a) * R * 1.05, Math.sin(a) * R * 1.03 + R * 0.04, R * 0.17, '#ffffff', 5); } X.beginPath(); X.arc(0, 0, R * 1.06, Math.PI * 1.04, Math.PI * 1.96); X.quadraticCurveTo(0, -R * 0.86, -R * 1.05, -R * 0.13); X.closePath(); sty(lgrad(0, -R, 0, 0, ['#ff9ad4', '#ff5fae']), 6); X.fill(); X.stroke(); for (const d of [-1, 1]) poly([0, R * 0.98, d * R * 0.36, R * 0.8, d * R * 0.36, R * 1.16], '#ff5fae', 5); circ(0, R * 0.98, R * 0.09, '#ffe14a', 4); star(0, -R * 0.96, R * 0.13, '#ffe14a', 4, 0); }
function nbDummy(x, y, s, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); circ(0, 34, 25, null, 17, OL); circ(0, 34, 25, null, 8, '#ffe14a'); ell(0, 0, 50, 34, '#4ad0ff', 7); circ(0, 0, 17, '#ffffff', 5); star(0, 0, 11, '#ff6ab0', 0, 0); X.restore(); }
function nbHalfMoon(x, y, r) { X.save(); X.beginPath(); const u = x + 5; X.moveTo(u - 40, y - 300); X.quadraticCurveTo(u + 60, y, u - 40, y + 300); X.lineTo(u + 300, y + 300); X.lineTo(u + 300, y - 300); X.closePath(); X.clip(); circ(x, y, r, rgrad(x, y, r, ['#fffdf0', '#ffeaa0', '#f0c060']), 7); for (const [a, b, q] of [[34, 26, 28], [56, -44, 13]]) circ(x + a, y + b, q, 'rgba(214,160,70,.5)', 0); X.restore(); }
function nbPlaster(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-74, -24, 148, 48, 24, '#ff9ac8', 7); rr(-26, -22, 52, 44, 8, '#ffe0f0', 5); star(0, 0, 14, '#ff4a8a', 0, 0); X.restore(); }
// ---- bedtime
function nbCot(c, t) { nbBack(c, t); applyCam(c, t); const x0 = c.x - 900; for (let i = 0; i < 18; i++) { const x = Math.floor(x0 / 110) * 110 + i * 110; rr(x, 1000, 34, 640, 14, ['#ffd23f', '#5ae0ff', '#ff8ac4'][(((x / 110) % 3) + 3) % 3], 7); } rr(x0, 965, 1800, 62, 30, lgrad(0, 965, 0, 1027, ['#ffffff', '#ffc0e4', '#ff7abf']), 8);
  X.beginPath(); X.ellipse(800, 1450, 480, 190, -0.08, 0, TAU); sty(lgrad(0, 1260, 0, 1640, ['#ffffff', '#d8e4ff']), 9); X.fill(); X.stroke(); for (let i = 0; i < 6; i++) star(450 + i * 150, 1440 + 60 * Math.sin(i * 2), 19, '#8ac8ff', 0, i); }
function nbQuilt(c, t) { const y = 1596, x0 = Math.floor((c.x - 800) / 150) * 150; X.save(); X.beginPath(); X.moveTo(x0, y); X.lineTo(x0 + 1800, y); X.lineTo(x0 + 1800, 2600); X.lineTo(x0, 2600); X.closePath(); X.fillStyle = '#5a48e0'; X.fill(); X.clip(); for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++) { const x = x0 + i * 150, yy = y + 46 + j * 150, k = (((x / 150) + j * 2) % 5 + 5) % 5; rr(x + 5, yy + 5, 140, 140, 16, ['#ff7ab8', '#ffc83a', '#4ad0d8', '#8a6af8', '#ff8a5a'][k], 0); X.setLineDash([12, 10]); X.beginPath(); X.roundRect(x + 14, yy + 14, 122, 122, 12); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 4; X.stroke(); X.setLineDash([]); if (k % 2) star(x + 75, yy + 75, 34, '#ffffff', 0, 0.2); else circ(x + 75, yy + 75, 24, 'rgba(255,255,255,.75)', 0); } X.restore(); rr(x0 - 50, y - 6, 1900, 50, 22, '#fff6d8', 8); }
