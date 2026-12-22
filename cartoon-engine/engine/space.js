'use strict';
// ---------------------------------------------------------------------------
// space.js — colourful space station room (episode 27, "Space Station" parts 1–3), lane 1600. Prefix sp.
// A real room box: wall plane at depth factor SP.f0, floor and ceiling are ground planes locked to that wall (see mkFloor).
//   spRoom(c, t, o)     space outside, wall, window, floor, ceiling.  o = { out: fn(cx, cy, t) drawn behind the window glass, zg: 0..1 }
//   spPedestal(x, press, col, t)  big button on its stand      spDome(x, y, rot, wob)  glass dome (r SP.dome, centre x, y)
//   spTable(x) spLocker(x, shake) spMallet(rot) spPlunger(x0,y0,x1,y1) spDonut(x,y,rot,s,bites) spMug spCan spPot  props
//   spEye(cx, cy, o)    the giant visitor's eye (open, gx, gy, pupil, smile)
// ---------------------------------------------------------------------------
const SP = { ground: 1600, ceil: 760, horizon: 1180, f0: 0.8, w: 170, dome: 108, winX: 1500, wx: 1200, winY: 1150, winRX: 330, winRY: 235, colors: ['#35c9e8', '#2a86dd'] };
const SP_ROWS = (() => { const r = []; let d = 1 / SP.f0; for (; d > 0.16; d -= 0.12) r.push(1 / d); for (; d > 0.02; d -= 0.03) r.push(1 / d); return r; })();
const spPlane = lane => (c, L, f) => [c.x + f * (L - c.x), SP.horizon + (lane - SP.horizon) * f + (c.y - 1150) * (1 - f)];
const spFloorWorld = spPlane(SP.ground), spCeilWorld = spPlane(SP.ceil);
window.FLOOR_MODEL = { colors: SP.colors, world: spFloorWorld, fRange: [SP.f0, SP_ROWS[SP_ROWS.length - 1]], rows: SP_ROWS.slice(0, -1).map((f, k) => 2 / (1 / f + 1 / SP_ROWS[k + 1])), edges: SP_ROWS };
function spGrid(c, world, c0, c1, past) {
  const hw = W / (2 * c.z) + 60, fl = SP_ROWS[SP_ROWS.length - 1], far = 4 * hw / SP.f0;
  poly([world(c, c.x - far, SP.f0), world(c, c.x + far, SP.f0), world(c, c.x + far, fl), world(c, c.x - far, fl)].flat(), c0, 0);
  X.fillStyle = c1; X.beginPath();
  for (let k = 0; k < SP_ROWS.length - 1; k++) { const a = SP_ROWS[k], b = SP_ROWS[k + 1]; if (past(world(c, c.x, a)[1])) break;
    for (let j = Math.floor((c.x - hw / a) / SP.w) - 1; j <= Math.ceil((c.x + hw / a) / SP.w) + 1; j++) { if (((j + k) % 2 + 2) % 2) continue;
      const q = [world(c, j * SP.w, a), world(c, (j + 1) * SP.w, a), world(c, (j + 1) * SP.w, b), world(c, j * SP.w, b)];
      X.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) X.lineTo(q[i][0], q[i][1]); X.closePath(); } }
  X.fill();
}
function spPar(c, t, f, fn) { X.save(); applyCam(c, t); X.translate(c.x * (1 - f), (c.y - 1150) * (1 - f)); fn(); X.restore(); }
function spDisc(c, L, f, rl, col, lw = 0) { const p = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p.push(...spFloorWorld(c, L + Math.cos(a) * rl, 1 / (1 / f + Math.sin(a) * rl / 1250))); } poly(p, col, lw); }
function spScreen(x, y, w, h, k, t) {   // little animated monitor
  rr(x, y, w, h, 12, '#101a3c', 6); X.save(); X.beginPath(); X.rect(x + 6, y + 6, w - 12, h - 12); X.clip();
  if (k === 0) { X.beginPath(); for (let i = 0; i <= 24; i++) X.lineTo(x + i / 24 * w, y + h / 2 + Math.sin(i * 0.9 + t * 5) * h * 0.24 * Math.sin(i * 0.35)); X.strokeStyle = '#5dffb0'; X.lineWidth = 6; X.stroke(); }
  else if (k === 1) for (let i = 0; i < 6; i++) { const q = h * (0.25 + 0.5 * Math.abs(Math.sin(t * 1.7 + i * 1.3))); X.fillStyle = ['#ff5a8a', '#ffd23f', '#4cc9f0'][i % 3]; X.fillRect(x + 14 + i * (w - 24) / 6, y + h - 8 - q, (w - 24) / 6 - 6, q); }
  else { circ(x + w / 2, y + h / 2, h * 0.32, null, 4, '#4cc9f0'); circ(x + w / 2, y + h / 2, h * 0.16, null, 4, '#4cc9f0'); line(x + w / 2, y + h / 2, x + w / 2 + Math.cos(t * 2) * h * 0.32, y + h / 2 + Math.sin(t * 2) * h * 0.32, '#5dffb0', 5); }
  X.restore();
}
function spWindowPath() { X.beginPath(); X.roundRect(SP.wx - SP.winRX, SP.winY - SP.winRY, SP.winRX * 2, SP.winRY * 2, 200); }
function spOutside(t) {   // stars, nebula and a ringed planet (wall coordinates, clipped by the window)
  const x = SP.wx, y = SP.winY; X.fillStyle = lgrad(0, y - 240, 0, y + 240, ['#140a3e', '#2c1470', '#6a1f8a']); X.fillRect(x - 340, y - 250, 680, 500);
  glowDot(x - 120, y + 120, 260, '#ff5ad0', 0.45); glowDot(x + 180, y - 90, 220, '#3ad0ff', 0.4);
  const R = rng(91); for (let i = 0; i < 70; i++) { const sx = x - 340 + ((R() * 680 + t * 6) % 680), sy = y - 240 + R() * 480; circ(sx, sy, (1.5 + R() * 3.5) * (0.75 + 0.25 * Math.sin(t * 3 + i)), i % 5 ? '#ffffff' : '#ffe98a', 0); }
  X.save(); X.translate(x + 175, y - 85); X.rotate(-0.35); circ(0, 0, 66, rgrad(0, 0, 66, ['#ffd98a', '#ff8a4a', '#c4417a']), 5); X.beginPath(); X.ellipse(0, 0, 118, 24, 0, 0.15, Math.PI - 0.15); X.strokeStyle = '#ffe9b0'; X.lineWidth = 13; X.stroke(); X.restore();
}
function spWall(c, t, zg, out, hk = 0) {   // hk: 0..1 = airlock (the hatch at wall x 60) open
  const x0 = c.x - 1700, x1 = c.x + 1700, top = SP.horizon + (SP.ceil - SP.horizon) * SP.f0, bot = SP.horizon + (SP.ground - SP.horizon) * SP.f0;
  for (let i = Math.floor(x0 / 220); i * 220 < x1; i++) { const x = i * 220; X.fillStyle = i % 2 ? '#5b36c4' : '#6d45dc'; X.fillRect(x, top, 221, bot - top); line(x, top, x, bot - 110, '#3c2190', 7);
    for (const yy of [top + 74, bot - 140]) { circ(x + 24, yy, 6, '#b79cff', 0); circ(x + 196, yy, 6, '#b79cff', 0); }
    rr(x + 40, top + 84, 140, 22, 11, i % 3 ? '#ff7ac6' : '#ffd23f', 0); }
  X.fillStyle = '#ff8a3d'; X.fillRect(x0, bot - 110, x1 - x0, 110); X.fillStyle = '#ffd23f'; X.fillRect(x0, bot - 124, x1 - x0, 18);
  for (let i = Math.floor(x0 / 90); i * 90 < x1; i++) poly([i * 90, bot - 24, i * 90 + 45, bot - 24, i * 90 + 25, bot, i * 90 - 20, bot], '#2a1c5a', 0);
  line(x0, bot - 110, x1, bot - 110, OL, 6); line(x0, bot, x1, bot, OL, 8);
  for (let i = Math.floor(x0 / 260); i * 260 < x1; i++) { const x = i * 260 + 130; for (let j = 0; j < 3; j++) circ(x - 40 + j * 40, bot - 66, 13, Math.sin(t * 4 + i * 2 + j * 1.7) > 0 ? ['#5dffb0', '#fff36a', '#ff5a8a'][j] : '#7a3412', 5); }
  // pipes under the ceiling
  for (const [yy, col, wd] of [[top + 22, '#2ee6a8', 26], [top + 54, '#ff5a8a', 18]]) { line(x0, yy, x1, yy, OL, wd + 10); line(x0, yy, x1, yy, col, wd); line(x0, yy - wd * 0.22, x1, yy - wd * 0.22, 'rgba(255,255,255,.45)', 4); for (let i = Math.floor(x0 / 420); i * 420 < x1; i++) rr(i * 420 + 60, yy - wd * 0.8, 34, wd * 1.6, 6, '#ffd23f', 5); }
  // consoles, porthole, plants, posters, lockers: fixed places
  const con = (x, k) => { rr(x - 170, 1240, 340, 170, 18, '#23c4a8', 7); poly([x - 190, 1310, x + 190, 1310, x + 160, 1250, x - 160, 1250], '#ffe27a', 6); for (let i = 0; i < 7; i++) circ(x - 126 + i * 42, 1282, 13, Math.sin(t * 5 + i * 2.1 + k) > -0.2 ? ['#ff4a5a', '#5dffb0', '#4cc9f0'][i % 3] : '#8a7a4a', 4);
    spScreen(x - 165, 1010, 158, 200, k % 3, t); spScreen(x + 8, 1010, 158, 92, (k + 1) % 3, t); spScreen(x + 8, 1118, 158, 92, (k + 2) % 3, t + 3); for (let i = 0; i < 3; i++) rr(x - 130 + i * 95, 1340, 70, 44, 8, ['#ff8a3d', '#ff5a8a', '#4cc9f0'][i], 5); };
  const tube = x => { rr(x - 62, 1000, 124, 400, 50, 'rgba(150,255,240,.35)', 6); rr(x - 70, 1350, 140, 60, 12, '#ff5a8a', 6); rr(x - 70, 985, 140, 40, 12, '#ff5a8a', 6); const s = Math.sin(t * 1.4 + x) * 8;
    X.beginPath(); X.moveTo(x, 1350); X.quadraticCurveTo(x + s * 2, 1240, x + s, 1120); X.strokeStyle = '#2f9a4a'; X.lineWidth = 12; X.stroke(); for (let i = 0; i < 4; i++) ell(x + (i % 2 ? 26 : -26) + s * 0.6, 1300 - i * 46, 27, 12, '#5ddc5a', 5, i % 2 ? -0.5 : 0.5); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; circ(x + s + Math.cos(a) * 22, 1112 + Math.sin(a) * 22, 14, '#ff8ae0', 4); } circ(x + s, 1112, 13, '#ffe14a', 4); for (let i = 0; i < 4; i++) circ(x - 30 + i * 20, 1340 - ((t * 40 + i * 77) % 300), 5, 'rgba(255,255,255,.8)', 0); };
  const poster = (x, y, k) => { X.save(); X.translate(x, y); X.rotate(k % 2 ? 0.04 : -0.05); rr(-70, -90, 140, 180, 8, k % 2 ? '#ffe9c0' : '#c8f4ff', 6); if (k % 2) { poly([0, -70, 26, -10, 26, 40, -26, 40, -26, -10], '#ff5a5a', 5); circ(0, -14, 13, '#8fdcff', 4); poly([-12, 42, 12, 42, 0, 74], '#ffb03a', 4); } else { circ(0, 0, 42, '#ff9a4a', 5); ell(0, 0, 66, 14, null, 7, -0.3); star(-40, -60, 14, '#ffd23f', 3); star(44, 58, 14, '#ff5a8a', 3); } X.restore(); };
  const hatch = x => { circ(x, 1210, 200, '#ffd23f', 8);
    if (x === 60 && hk > 0) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; circ(x + Math.cos(a) * 184, 1210 + Math.sin(a) * 184, 9, '#c4761a', 0); } X.save(); X.beginPath(); X.arc(x, 1210, 168, 0, TAU); X.clip(); X.translate(x - SP.wx, 1210 - SP.winY); spOutside(t * 3); X.translate(SP.wx - x - 344 * hk, SP.winY - 1210); circ(x, 1210, 168, '#23a8c4', 7); circ(x, 1210, 60, '#ff5a8a', 7); X.restore(); circ(x, 1210, 168, null, 9, OL); return; }
    circ(x, 1210, 168, '#23a8c4', 7); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; circ(x + Math.cos(a) * 184, 1210 + Math.sin(a) * 184, 9, '#c4761a', 0); } circ(x, 1210, 60, '#ff5a8a', 7); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + 0.5; line(x, 1210, x + Math.cos(a) * 88, 1210 + Math.sin(a) * 88, OL, 24); line(x, 1210, x + Math.cos(a) * 88, 1210 + Math.sin(a) * 88, '#ffe9c0', 12); } };
  const shelf = x => { for (const yy of [1080, 1220, 1360]) { rr(x - 150, yy, 300, 20, 6, '#ffd23f', 5); const R = rng(x + yy); for (let i = 0; i < 5; i++) { const px = x - 120 + i * 60, col = ['#ff5a5a', '#4cc9f0', '#5ddc5a', '#ff9a3d', '#ff8ae0'][Math.floor(R() * 5)]; if (R() < 0.5) { rr(px - 20, yy - 66, 40, 64, 10, col, 5); rr(px - 14, yy - 78, 28, 14, 4, '#ffffff', 4); } else { circ(px, yy - 26, 24, col, 5); circ(px - 7, yy - 34, 6, 'rgba(255,255,255,.7)', 0); } } } };
  const items = [[-640, 'shelf'], [-330, 'con', 1], [60, 'hatch'], [500, 'con', 0], [768, 'poster', 1], [1640, 'tube'], [1790, 'poster', 0], [2040, 'con', 2], [2290, 'tube'], [2560, 'hatch'], [2900, 'shelf'], [3300, 'con', 1]];
  for (const [x, k, a] of items) if (Math.abs(x - c.x * SP.f0) < 1100) ({ con: () => con(x, a), tube: () => tube(x), poster: () => poster(x, 1120, a), hatch: () => hatch(x), shelf: () => shelf(x) })[k]();
  // the big window
  X.save(); spWindowPath(); X.clip(); spOutside(t); if (out) out(SP.wx, SP.winY, t); X.restore();
  X.save(); spWindowPath(); X.lineWidth = 58; X.strokeStyle = OL; X.stroke(); X.lineWidth = 44; X.strokeStyle = '#ffd23f'; X.stroke(); X.lineWidth = 10; X.strokeStyle = '#ff8a3d'; X.stroke(); X.restore();
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + 0.2, cx = clamp(Math.cos(a) * 420, -130, 130), q = [SP.wx + cx + Math.cos(a) * 200, SP.winY + Math.sin(a) * 235]; circ(q[0], q[1], 8, '#c4761a', 0); }
  withAlpha(0.3, () => { X.save(); spWindowPath(); X.clip(); poly([SP.wx - 250, SP.winY + 240, SP.wx - 90, SP.winY - 240, SP.wx - 20, SP.winY - 240, SP.wx - 180, SP.winY + 240], '#ffffff', 0); X.restore(); });
}
function spRoom(c, t, o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#3c2190'; X.fillRect(0, 0, W, H);
  spPar(c, t, SP.f0, () => spWall(c, t, o.zg || 0, o.out, o.hatch || 0));
  applyCam(c, t); spGrid(c, spFloorWorld, SP.colors[0], SP.colors[1], y => y > c.y + H / (2 * c.z) + 120);
  spDisc(c, SP.winX, 1.02, 330, '#ff5a8a', 6); spDisc(c, SP.winX, 1.02, 282, '#ffd23f', 0); spDisc(c, SP.winX, 1.02, 236, '#7a4af0', 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; spDisc(c, SP.winX + Math.cos(a) * 190, 1 / (1 / 1.02 + Math.sin(a) * 190 / 1250), 20, '#ffffff', 0); }
  spGrid(c, spCeilWorld, '#5a35cc', '#4524a4', y => y < c.y - H / (2 * c.z) - 120);
  for (let i = Math.floor((c.x - 1100) / 240); i * 240 < c.x + 1100; i++) { const L = i * 240 + 180, a = spCeilWorld(c, L, SP.f0), b = spCeilWorld(c, L + 26, SP.f0), d = spCeilWorld(c, L + 26, 7), e = spCeilWorld(c, L, 7); poly([a, b, d, e].flat(), ['#2ee6e6', '#ff6ac0', '#ffd23f'][((i % 3) + 3) % 3], 5); }
  for (const [fa, fb] of [[1.55, 2.3], [3.1, 5]]) for (let i = Math.floor((c.x - 1100) / 480); i * 480 < c.x + 1100; i++) { const L = i * 480 + 60; poly([spCeilWorld(c, L, fa), spCeilWorld(c, L + 100, fa), spCeilWorld(c, L + 100, fb), spCeilWorld(c, L, fb)].flat(), i % 2 ? '#ff8a3d' : '#23c4a8', 6); for (let k = 1; k < 4; k++) { const f = lerp(fa, fb, k / 4), q = spCeilWorld(c, L + 14, f), w = spCeilWorld(c, L + 86, f); line(q[0], q[1], w[0], w[1], '#2a1c5a', 9); } }
  for (let i = Math.floor((c.x - 1100) / 480); i * 480 < c.x + 1100; i++) { const L = i * 480 + 60, q = [spCeilWorld(c, L, 0.92), spCeilWorld(c, L + 260, 0.92), spCeilWorld(c, L + 260, 1.25), spCeilWorld(c, L, 1.25)], on = 1 - (o.zg || 0) * (0.5 + 0.5 * Math.sin(t * 7 + i * 2)) * 0.7;
    poly(q.flat(), '#ffffff', 7); poly(q.flat(), o.zg > 0.5 ? `rgba(255,90,210,${0.4 + 0.5 * on})` : '#d8fbff', 0); glowDot((q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, 300, o.zg > 0.5 ? '#ff6ae0' : '#d8fbff', 0.35 * on); }
}
// ------------------------------- props (world space) -----------------------------------------------------------
function spPedestal(x, press, col, t) {
  const g = SP.ground; poly([x - 120, g, x + 120, g, x + 84, g - 60, x - 84, g - 60], '#ffd23f', 7);
  poly([x - 76, g - 58, x + 76, g - 58, x + 92, g - 140, x - 92, g - 140], '#e8ecff', 7);
  for (let i = 0; i < 4; i++) { const u = x - 78 + i * 42; poly([u, g - 80, u + 20, g - 80, u + 30, g - 116, u + 10, g - 116], '#2a1c5a', 0); }
  rr(x - 112, g - 172, 224, 38, 14, '#ff8a3d', 7);
  const y = g - 172, h = 44 * (1 - 0.6 * press); glowDot(x, y - 20, 170, col, 0.35 + 0.15 * Math.sin(t * 6));
  X.beginPath(); X.moveTo(x - 66, y); X.bezierCurveTo(x - 66, y - h * 1.35, x + 66, y - h * 1.35, x + 66, y); X.closePath(); sty(col, 7); X.fill(); X.stroke(); ell(x - 26, y - h * 0.68, 20, 7 * (1 - 0.4 * press), 'rgba(255,255,255,.75)', 0, -0.2);
}
function spDome(x, y, rot = 0, wob = 0, k = 1) {
  const r = SP.dome; X.save(); X.translate(x, y); X.rotate(rot); X.scale(k * (1 + wob), k * (1 - wob));
  X.beginPath(); X.arc(0, 0, r, 2.62, Math.PI * 2 + 0.52); X.closePath(); X.fillStyle = 'rgba(190,240,255,.1)'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#eafcff'; X.stroke(); X.lineWidth = 2.5; X.strokeStyle = OL; X.beginPath(); X.arc(0, 0, r + 4, 2.62, Math.PI * 2 + 0.52); X.stroke();
  X.beginPath(); X.arc(0, 0, r * 0.8, 3.5, 4.4); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 11; X.lineCap = 'round'; X.stroke(); circ(0, -r - 10, 12, '#ffd23f', 5);
  rr(-r * 0.92, r * 0.43, r * 1.84, 20, 9, '#9fb4d8', 5); X.restore();
}
function spTable(x) { const g = SP.ground; line(x, g - 120, x, g - 10, OL, 38); line(x, g - 120, x, g - 10, '#ff8ae0', 24); ell(x, g - 6, 84, 16, '#ff8ae0', 6); rr(x - 170, g - 142, 340, 30, 14, '#ffffff', 7); rr(x - 160, g - 122, 320, 10, 5, '#c8d4ff', 0); }
function spLocker(x, sh = 0) { const g = SP.ground; X.save(); X.translate(x, g); X.rotate(sh); rr(-110, -430, 220, 430, 16, '#ff5a5a', 8); rr(-94, -412, 188, 280, 10, '#ff8a7a', 6); for (let i = 0; i < 4; i++) line(-56, -380 + i * 24, 56, -380 + i * 24, '#a82a3a', 8); circ(64, -250, 13, '#ffd23f', 5); star(0, -210, 40, '#ffd23f', 6); rr(-94, -116, 188, 96, 10, '#ff8a7a', 6); rr(-34, -82, 68, 20, 8, '#ffd23f', 5); X.restore(); }
function spMallet(x, y, rot) {   // (x, y) = grip, head 150 px up the handle
  X.save(); X.translate(x, y); X.rotate(rot); line(0, 40, 0, -130, OL, 28); line(0, 40, 0, -130, '#ffb35a', 16); rr(-74, -196, 148, 92, 20, '#4cc9f0', 7); rr(-74, -196, 30, 92, 10, '#ffd23f', 6); rr(44, -196, 30, 92, 10, '#ffd23f', 6); rr(-36, -184, 70, 14, 7, 'rgba(255,255,255,.6)', 0); X.restore();
}
function spPlunger(x0, y0, x1, y1) {   // cup at (x0, y0), end of the stick at (x1, y1)
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); X.save(); X.translate(x0, y0); X.rotate(a); line(34, 0, L, 0, OL, 22); line(34, 0, L, 0, '#ffd9a0', 11);
  X.beginPath(); X.moveTo(0, -40); X.quadraticCurveTo(38, -34, 46, 0); X.quadraticCurveTo(38, 34, 0, 40); X.closePath(); sty('#ff4a5a', 7); X.fill(); X.stroke(); X.restore();
}
function spDonut(x, y, rot = 0, s = 1, bites = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.arc(0, 0, 42, bites ? 0.2 : 0, bites ? TAU - 0.75 : TAU); if (bites) X.lineTo(16, -8); X.arc(0, 0, 14, bites ? TAU - 0.75 : TAU, bites ? 0.2 : 0, true); X.closePath(); sty('#e8a04a', 6); X.fill(); X.stroke();
  X.beginPath(); X.arc(0, 0, 34, bites ? 0.35 : 0, bites ? TAU - 0.9 : TAU); X.strokeStyle = '#ff6ac0'; X.lineWidth = 0; X.arc(0, 0, 18, bites ? TAU - 0.9 : TAU, bites ? 0.35 : 0, true); X.closePath(); X.fillStyle = '#ff6ac0'; X.fill();
  for (let i = 0; i < 10; i++) { const a = 0.5 + i * 0.51, r = 22 + (i % 3) * 4; X.save(); X.translate(Math.cos(a) * r, Math.sin(a) * r); X.rotate(i * 1.9); rr(-5, -2, 10, 4, 2, ['#fff', '#ffe14a', '#4cc9f0'][i % 3], 0); X.restore(); } X.restore();
}
function spMug(x, y, rot) { X.save(); X.translate(x, y); X.rotate(rot); circ(34, 0, 17, null, 9, OL); circ(34, 0, 17, null, 5, '#5ddc5a'); rr(-32, -34, 64, 68, 10, '#5ddc5a', 6); star(0, 2, 17, '#ffffff', 0); X.restore(); }
function spCan(x, y, rot) { X.save(); X.translate(x, y); X.rotate(rot); rr(-26, -44, 52, 88, 12, '#ff4a5a', 6); poly([-26, 8, 26, -16, 26, 6, -26, 30], '#ffffff', 0); rr(-18, -52, 36, 12, 5, '#dfe6ff', 5); rr(-18, -36, 9, 60, 4, 'rgba(255,255,255,.5)', 0); X.restore(); }
function spPot(x, y, rot, t) { X.save(); X.translate(x, y); X.rotate(rot); for (let i = -2; i <= 2; i++) { X.save(); X.rotate(i * 0.42 + Math.sin(t * 2 + i) * 0.05); ell(0, -66, 13, 40, i % 2 ? '#3fbf5a' : '#6be07a', 5); X.restore(); } poly([-38, -28, 38, -28, 28, 38, -28, 38], '#ff8a3d', 6); rr(-44, -40, 88, 20, 7, '#ffab5a', 6); X.restore(); }
// ------------------------------- the visitor ----------------------------------------------------------------------
function spEye(cx, cy, o) {   // o.bare: no skin behind the eye
  if (!o.bare) {
  X.fillStyle = lgrad(0, cy - 240, 0, cy + 240, ['#12806a', '#1fb08a', '#0f6a60']); X.fillRect(cx - 345, cy - 250, 690, 500);
  const R = rng(17); for (let i = 0; i < 26; i++) circ(cx - 330 + R() * 660, cy - 230 + R() * 460, 8 + R() * 18, i % 2 ? '#2fd0a0' : '#0f7a68', 0); }
  const op = clamp(o.open), rx = 262, ry = 176;
  X.save(); X.beginPath(); X.moveTo(cx - rx, cy); X.quadraticCurveTo(cx, cy - ry * 2 * op - 2, cx + rx, cy); X.quadraticCurveTo(cx, cy + ry * 2 * op * (1 - 0.75 * (o.smile || 0)) + 2, cx - rx, cy); X.closePath(); X.save(); X.clip();
  X.fillStyle = rgrad(cx, cy, 270, ['#fffbd8', '#fff3a0', '#ffd06a'], 0, 0); X.fillRect(cx - 270, cy - 200, 540, 400);
  const ex = cx + (o.gx || 0) * 100, ey = cy + (o.gy || 0) * 60; circ(ex, ey, 128, rgrad(ex, ey, 128, ['#ff9af0', '#d03ae0', '#5a1a9a'], 0, 0), 7);
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; line(ex + Math.cos(a) * 82, ey + Math.sin(a) * 82, ex + Math.cos(a) * 114, ey + Math.sin(a) * 114, 'rgba(255,220,255,.55)', 6); }
  circ(ex, ey, 74 * (o.pupil || 1), '#12041e', 0); circ(ex - 40, ey - 44, 27, '#ffffff', 0); circ(ex + 36, ey + 36, 13, '#ffffff', 0); X.restore();
  X.lineWidth = 15; X.strokeStyle = '#063a34'; X.stroke(); X.restore();
}
// the visitor's baby: (x, y) = feet, r = body radius.  o = { mouth 0..1, gx, gy, lid 0..1 (1 = shut), sq squash, rot, t, glow, flap, tongue }
function spBlip(x, y, r, o = {}) {
  const t = o.t || 0, m = clamp(o.mouth || 0), q = o.sq || 0, k = r / 100, fl = (o.flap || 0) * Math.sin(t * 60);
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(k * (1 + q * 0.8), k * (1 - q) * (1 + 0.22 * m));
  for (const d of [-1, 1]) { const sw = Math.sin(t * 7 + d) * 8 + fl * 14; X.beginPath(); X.moveTo(d * 38, -170); X.quadraticCurveTo(d * 48, -226, d * 72 + sw, -238); X.strokeStyle = OL; X.lineWidth = 22; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#1fb08a'; X.lineWidth = 11; X.stroke(); circ(d * 72 + sw, -240, 19, o.glow ? '#ff5a5a' : '#ff8ae0', 6); ell(d * 46, -8, 36, 17, '#12806a', 7); }
  if (o.glow) glowDot(0, -90, 260, '#ff3a4a', o.glow);
  X.beginPath(); X.moveTo(-104, -70); X.bezierCurveTo(-112 - fl * 8, -230, 112 + fl * 8, -230, 104, -70); X.bezierCurveTo(100, 14, -100, 14, -104, -70); X.closePath(); X.fillStyle = rgrad(0, -100, 130, ['#7af5c8', '#2fd0a0', '#148a70']); X.fill();
  X.save(); X.clip(); for (const [a, b, c] of [[-78, -128, 15], [-88, -90, 9], [80, -136, 12], [88, -52, 16], [-64, -26, 11]]) circ(a, b, c, '#149a7c', 0); if (o.glow) withAlpha(o.glow, () => { circ(0, -46, 62, '#ff4a4a', 0); circ(0, -46, 34, '#ffd0a0', 0); }); X.restore();
  X.lineWidth = 8; X.strokeStyle = OL; X.stroke();
  // mouth
  const my = -46, mw = lerp(26, 86, m), mh = lerp(3, 58, m);
  if (m > 0.05) { ell(0, my, mw, mh, '#4a0f2e', 7); X.save(); X.beginPath(); X.ellipse(0, my, mw, mh, 0, 0, TAU); X.clip(); ell(0, my + mh * 0.7, mw * 0.65, mh * 0.55, '#ff6a9a', 0); for (const d of [-1, 1]) poly([d * mw * 0.5 - 13, my - mh, d * mw * 0.5 + 13, my - mh, d * mw * 0.5, my - mh * 0.35], '#ffffff', 0); X.restore(); }
  else { X.beginPath(); X.moveTo(-26, my - 4); X.quadraticCurveTo(0, my + 20, 26, my - 4); X.stroke(); poly([8, my + 5, 20, my + 1, 15, my + 15], '#ffffff', 3); if (o.tongue) { ell(24, my + 12, 13, 19 * o.tongue, '#ff6a9a', 5, -0.4); } }
  for (const d of [-1, 1]) ell(d * 72, -72, 14, 9, 'rgba(255,130,170,.75)', 0);
  // the eye
  const ey = -122 - 22 * m, lid = clamp(o.lid || 0); if (lid > 0.85) { X.beginPath(); X.arc(0, ey - 12, 46, 0.35, Math.PI - 0.35); X.lineWidth = 9; X.stroke(); }
  else { ell(0, ey, 58, 54 * (1 - lid), '#fff3a0', 7); X.save(); X.beginPath(); X.ellipse(0, ey, 55, 51 * (1 - lid), 0, 0, TAU); X.clip(); const gx = (o.gx || 0) * 20, gy = (o.gy || 0) * 16; circ(gx, ey + gy, 36, '#d03ae0', 5); circ(gx, ey + gy, 23, '#12041e', 0); circ(gx - 12, ey + gy - 13, 11, '#ffffff', 0); circ(gx + 11, ey + gy + 11, 5, '#ffffff', 0); X.restore(); }
  X.restore();
}
function spLever(x, a) {   // floor lever, a = lean (rad); returns the ball position
  const g = SP.ground, L = 230, hx = x + Math.sin(a) * L, hy = g - 60 - Math.cos(a) * L; line(x, g - 50, hx, hy, OL, 30); line(x, g - 50, hx, hy, '#dfe6ff', 17); circ(hx, hy, 34, '#ff3a4a', 7); circ(hx - 11, hy - 12, 9, 'rgba(255,255,255,.8)', 0); return [hx, hy];
}
function spLeverBase(x) { const g = SP.ground; poly([x - 82, g, x + 82, g, x + 54, g - 62, x - 54, g - 62], '#ffd23f', 7); for (let i = 0; i < 3; i++) poly([x - 48 + i * 34, g - 12, x - 32 + i * 34, g - 12, x - 22 + i * 34, g - 44, x - 38 + i * 34, g - 44], '#2a1c5a', 0); }
function spStation(x, y, s, t, fire) {   // the whole station from outside, nose to the right
  X.save(); X.translate(x, y); X.scale(s, s);
  for (const yy of [-70, 70]) { const L = fire * (170 + 40 * Math.sin(t * 50 + yy)); poly([-250, yy - 34, -250 - L, yy, -250, yy + 34], '#ff8a3d', 6); poly([-250, yy - 18, -250 - L * 0.6, yy, -250, yy + 18], '#fff36a', 0); rr(-268, yy - 40, 60, 80, 10, '#9fb4d8', 7); }
  for (const d of [-1, 1]) { rr(-30, d * 215 - 60, 130, 120, 10, '#2a86dd', 7); for (let i = 1; i < 4; i++) line(-30 + i * 32, d * 215 - 56, -30 + i * 32, d * 215 + 56, '#8fe0ff', 5); line(35, d * 120, 35, d * 156, OL, 20); }
  rr(-220, -125, 470, 250, 120, '#6d45dc', 9); rr(-150, 60, 330, 36, 16, '#ff8a3d', 6); rr(-60, -72, 210, 116, 56, '#ffd23f', 7); rr(-44, -58, 178, 88, 42, '#ff9adf', 6); circ(-135, -14, 36, '#23c4a8', 7); ell(20, -98, 130, 9, 'rgba(255,255,255,.4)', 0); X.restore();
}
// the visitor's mum: (x, y) = body centre, s = scale (1 = 1520 px wide).  o = { open, gx, gy, pupil, smile, mouth 0..1, chew, t, lump: [x, y] | null }
function spMum(x, y, s, o = {}) {
  const t = o.t || 0, m = o.mouth || 0, ch = (o.chew || 0) * Math.sin(t * 13); X.save(); X.translate(x, y); X.scale(s * (1 + 0.02 * ch), s * (1 - 0.02 * ch));
  for (const d of [-1, 1]) { const sw = Math.sin(t * 2 + d) * 16 + ch * 14; X.beginPath(); X.moveTo(d * 200, -890); X.quadraticCurveTo(d * 250, -1090, d * 350 + sw, -1150); X.strokeStyle = OL; X.lineWidth = 70; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#1fb08a'; X.lineWidth = 48; X.stroke(); circ(d * 350 + sw, -1160, 66, '#ff8ae0', 10); }
  if (o.lump) circ(o.lump[0], o.lump[1], 130, '#1fa888', 14, '#063a34');
  X.beginPath(); X.ellipse(0, 0, 760, 1010, 0, 0, TAU); X.fillStyle = lgrad(0, -1010, 0, 550, ['#3ae0b0', '#1fa888', '#0f5a58']); X.fill(); X.lineWidth = 16; X.strokeStyle = '#063a34'; X.stroke();
  if (o.lump) { X.save(); X.beginPath(); X.ellipse(0, 0, 752, 1002, 0, 0, TAU); X.clip(); circ(o.lump[0], o.lump[1], 122, '#1fa888', 0); X.restore(); }
  const Q = rng(17); for (let i = 0; i < 26; i++) { const a = Q() * TAU, r = 0.55 + Q() * 0.38; circ(Math.cos(a) * 760 * r, Math.sin(a) * 1010 * r, 16 + Q() * 34, i % 2 ? '#2fd0a0' : '#0f7a68', 0); }
  for (const d of [-1, 1]) ell(d * 440, -330, 84, 52, 'rgba(255,130,170,.55)', 0);
  X.save(); X.translate(0, -640 - 70 * m); X.scale(1.22, 1.22); spEye(0, 0, Object.assign({ bare: true, open: 1 }, o)); X.restore();
  const my = -150 - 40 * m; if (m > 0.04) { const w = 400 * m, h = 310 * m; ell(0, my, w, h, '#4a0f2e', 14); X.save(); X.beginPath(); X.ellipse(0, my, w, h, 0, 0, TAU); X.clip(); ell(0, my + h * 0.75, w * 0.7, h * 0.5, '#ff6a9a', 0); for (let i = -2; i <= 2; i++) poly([i * w * 0.36 - 58 * m, my - h, i * w * 0.36 + 58 * m, my - h, i * w * 0.36, my - h * 0.5], '#ffffff', 6); X.restore(); }
  else { X.beginPath(); X.moveTo(-170, -120 + ch * 12); X.quadraticCurveTo(0, -60 + 40 * (o.happy || 0) - ch * 22, 170, -120 + ch * 12); X.lineWidth = 16; X.strokeStyle = '#063a34'; X.stroke(); }
  X.restore();
}
// inside the mum's mouth, looking at the throat; (cx) = middle, tongue surface at SP.ground.  o = { t, ua uvula angle, wob, wind -1..1 }
const SP_UV = { y: 740, L: 330 };
const spUvulaEnd = (cx, a) => [cx + Math.sin(a) * SP_UV.L, SP_UV.y + Math.cos(a) * SP_UV.L];
function spMouthRoom(c, o) {
  const t = o.t, cx = o.cx, g = SP.ground, w = o.wob || 0; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#5a1236'; X.fillRect(0, 0, W, H); applyCam(c, t);
  for (let i = 6; i >= 0; i--) { const k = i / 6, b = 1 + 0.03 * Math.sin(t * 5 + i) * (1 + 4 * w); ell(cx, 1180 + 40 * k, lerp(190, 940, k) * b, lerp(210, 1050, k) * b, ['#22041a', '#4a0f38', '#7a1a4e', '#a82a62', '#c83c74', '#e0508a', '#f0689c'][i], i ? 9 : 0); }
  for (let i = 0; i < 9; i++) { const a = -2.75 + i * 0.3; line(cx + Math.cos(a) * 560, 1200 + Math.sin(a) * 620, cx + Math.cos(a) * 700, 1200 + Math.sin(a) * 790, 'rgba(255,190,215,.55)', 16); }
  const e = spUvulaEnd(cx, o.ua || 0); X.beginPath(); X.moveTo(cx - 90, SP_UV.y - 70); X.quadraticCurveTo(cx - 20, SP_UV.y + 60, e[0] - 24, e[1] - 30); X.lineTo(e[0] + 24, e[1] - 30); X.quadraticCurveTo(cx + 20, SP_UV.y + 60, cx + 90, SP_UV.y - 70); X.closePath(); sty('#ff7aa8', 9); X.fill(); X.stroke(); circ(e[0], e[1] - 12, 46, '#ff94ba', 9); circ(e[0] - 14, e[1] - 26, 11, 'rgba(255,255,255,.7)', 0);
  // tongue
  X.beginPath(); X.moveTo(cx - 640, g + 700); X.bezierCurveTo(cx - 720, g - 60, cx - 300, g - 60 - 30 * w * Math.sin(t * 20), cx, g - 34); X.bezierCurveTo(cx + 300, g - 60 + 30 * w * Math.sin(t * 20), cx + 720, g - 60, cx + 640, g + 700); X.closePath(); X.fillStyle = lgrad(0, g - 60, 0, g + 420, ['#ff8ab4', '#ff5a92', '#c4306c']); X.fill(); X.lineWidth = 10; X.strokeStyle = OL; X.stroke();
  line(cx, g + 40, cx, g + 420, '#d03a78', 16); const R = rng(8); for (let i = 0; i < 40; i++) ell(cx - 520 + R() * 1040, g + 30 + R() * 380, 15, 8, 'rgba(255,190,215,.65)', 0);
}
function spMolar(x, y, up) {   // y = biting edge; up = grows upward (from above) or downward
  X.save(); X.translate(x, y); X.scale(1, up ? 1 : -1); X.beginPath(); X.moveTo(-118, -900); X.lineTo(-128, -70); X.quadraticCurveTo(-120, 6, -62, 2); X.quadraticCurveTo(0, -34, 62, 2); X.quadraticCurveTo(120, 6, 128, -70); X.lineTo(118, -900); X.closePath(); sty('#fffbe8', 10); X.fill(); X.stroke(); rr(-92, -330, 26, 250, 13, 'rgba(255,255,255,.95)', 0); rr(66, -400, 34, 330, 16, '#e6dcc0', 0); X.restore();
}
function spGlaze(R, k = 1) {   // pink icing + sprinkles on a ball of radius R centred at (0, 0)
  X.save(); X.globalAlpha *= k; X.beginPath(); X.arc(0, 0, R * 1.02, Math.PI * 1.02, Math.PI * 1.98); const n = 6; for (let i = 0; i < n; i++) { const a = lerp(0.98, -0.98, (i + 0.5) / n), b = lerp(0.98, -0.98, (i + 1) / n); X.quadraticCurveTo(a * R, -R * (i % 2 ? 0.28 : 0.42), b * R, -R * 0.5 * (1 - b * b * 0.8)); } X.closePath(); sty('#ff7ac6', 6); X.fill(); X.stroke();
  const S = rng(4); for (let i = 0; i < 13; i++) { const a = Math.PI * (1.12 + 0.76 * S()), r = R * (0.62 + 0.3 * S()); X.save(); X.translate(Math.cos(a) * r, Math.sin(a) * r); X.rotate(S() * 3); rr(-10, -4, 20, 8, 4, ['#ffffff', '#ffe14a', '#4cc9f0', '#5ddc5a'][i % 4], 3); X.restore(); } X.restore();
}
function spBigDonut(x, y, r, rot, t) {   // the giant donut, hole radius 0.36 r (a character fits in it)
  const h = r * 0.36; X.save(); X.translate(x, y); X.rotate(rot); const ring = (a, b, col, lw) => { X.beginPath(); X.arc(0, 0, a, 0, TAU); X.moveTo(b, 0); X.arc(0, 0, b, 0, TAU, true); sty(col, lw); X.fill('evenodd'); if (lw) X.stroke(); };
  ring(r, h, '#e8a04a', 9); X.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, q = r * (0.86 + 0.05 * Math.sin(a * 7) + 0.02 * Math.sin(a * 11 + 1)); X.lineTo(Math.cos(a) * q, Math.sin(a) * q); } X.moveTo(h * 1.2, 0); X.arc(0, 0, h * 1.2, 0, TAU, true); sty('#ff6ac0', 6, '#c43a8a'); X.fill('evenodd'); X.stroke();
  X.beginPath(); X.arc(0, 0, r * 0.74, 3.5, 4.6); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = r * 0.06; X.lineCap = 'round'; X.stroke();
  const R = rng(9); for (let i = 0; i < 34; i++) { const a = i / 34 * TAU * 5.17, q = r * (0.5 + 0.3 * R()); X.save(); X.translate(Math.cos(a) * q, Math.sin(a) * q); X.rotate(R() * 6); rr(-17, -6, 34, 12, 6, ['#ffffff', '#ffe14a', '#4cc9f0', '#5ddc5a'][i % 4], 4); X.restore(); } X.restore();
}
