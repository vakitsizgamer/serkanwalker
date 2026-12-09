'use strict';
// ---------------------------------------------------------------------------
// winter.js — snowy backyard diorama + snow props (snowballs, snowman, fort,
// catapult, seesaw, flag, carrot, remote, splats, puddle, falling snow)
// ---------------------------------------------------------------------------
const SNOW = ['#ffffff', '#f1f7fc', '#cfe0f0'];
const WIN = { lane: 1470, horizon: 1300, house: { x0: 730, eave: [690, 905], slope: 0.6 } };

function snowBall(x, y, r, rot = 0, o = {}) {
  X.save(); X.translate(x, y);
  ell(0, 0, r, r, rgrad(0, 0, r * 1.1, SNOW, -0.3, -0.4), Math.min(7, 3 + r * 0.05));
  X.save(); X.beginPath(); X.arc(0, 0, r - 2, 0, TAU); X.clip();
  // rotating surface lumps so rolling reads
  for (let i = 0; i < 7; i++) { const a = rot + i * 0.9, rr2 = r * (0.25 + 0.55 * hash(i * 7.1)); const lx = Math.cos(a) * rr2, ly = Math.sin(a) * rr2 * 0.95; withAlpha(0.35, () => ell(lx, ly, r * 0.16, r * 0.1, '#b8cde4', 0, a)); }
  ell(r * 0.1, r * 0.55, r * 0.95, r * 0.5, 'rgba(120,150,200,.22)', 0);
  X.restore();
  ell(-r * 0.36, -r * 0.42, r * 0.26, r * 0.14, 'rgba(255,255,255,.95)', 0, -0.6);
  if (o.grim) o.grim(r);
  X.restore();
}
function snowLumps(x, y, w, h, seed = 1) { // irregular snow pile
  const R = rng(seed); X.beginPath(); X.moveTo(x - w, y);
  for (let i = 0; i <= 10; i++) { const k = i / 10; X.lineTo(x - w + 2 * w * k, y - h * Math.sin(k * Math.PI) * (0.8 + 0.3 * R())); }
  X.closePath(); sty(lgrad(0, y - h, 0, y, SNOW), 6); X.fill(); X.stroke();
}
function splat(x, y, s = 1, rot = 0, seed = 3) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); const R = rng(seed);
  const p = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = (i % 2 ? 26 : 40) * (0.8 + 0.4 * R()); p.push(Math.cos(a) * r, Math.sin(a) * r * 0.7); }
  poly(p, '#ffffff', 4); for (let i = 0; i < 4; i++) { const a = R() * TAU; ell(Math.cos(a) * 58, Math.sin(a) * 40, 7, 6, '#ffffff', 3); }
  X.restore();
}
function carrot(x, y, ang = 0, s = 1) { // (x,y) = thick end
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  for (const a of [-0.5, 0, 0.5]) { X.save(); X.rotate(Math.PI + a); poly([0, -4, 26, -10, 30, 0, 26, 10, 0, 4], '#5fb84a', 4); X.restore(); }
  poly([0, -15, 78, -3, 82, 0, 78, 3, 0, 15], lgrad(0, -15, 0, 15, ['#ffb054', '#ff7a1a', '#e2580a']), 5);
  for (const xx of [22, 42, 60]) line(xx, -12 + xx * 0.13, xx + 4, -5 + xx * 0.05, 'rgba(150,60,0,.6)', 3);
  X.restore();
}
function coal(x, y, r = 8) { ell(x, y, r, r * 0.9, '#2a2430', 3); ell(x - r * 0.3, y - r * 0.35, r * 0.25, r * 0.2, 'rgba(255,255,255,.5)', 0); }
// snowman: o.head = false | {r, rot} ; o.headFn draws custom head; splat decal on body
function snowman(x, gy, t, o = {}) {
  const b = [x, gy - 115, 115], m = [x, gy - 115 - 105 - 7, 82];
  // twig arms
  for (const sg of [-1, 1]) { X.save(); X.translate(m[0] + sg * 70, m[1] - 10); X.rotate(sg * -0.45 + Math.sin(t * 2 + sg) * 0.03 * (o.wob || 1)); line(0, 0, sg * 120, -10, OL, 12); line(0, 0, sg * 120, -10, '#7a4a22', 6); line(sg * 80, -6, sg * 105, -38, OL, 9); line(sg * 80, -6, sg * 105, -38, '#7a4a22', 4); X.restore(); }
  snowBall(b[0], b[1], b[2], 0.4); snowBall(m[0], m[1], m[2], 1.3);
  for (const yy of [-30, 0, 30]) coal(m[0] + 2, m[1] + yy, 8);
  if (o.decal) withAlpha(o.decal, () => splat(m[0] + 30, m[1] + 5, 0.8, 0.3, 9));
  if (o.scarf) { X.save(); X.translate(m[0], m[1] - 72); ell(0, 0, 70, 18, '#e8394a', 6); rr(20, 0, 26, 80, 8, '#e8394a', 6); line(24, 60, 42, 60, '#ffd84a', 5); X.restore(); }
  if (o.head) {
    const h = o.head; const hx = x + (h.dx || 0), hy = m[1] - 82 - h.r + 12 + (h.dy || 0);
    X.save(); X.translate(hx, hy); X.rotate(h.rot || 0); X.scale(1 + (h.sq || 0), 1 - (h.sq || 0));
    if (h.fn) h.fn(h.r); else { snowBall(0, 0, h.r, 2.1); coal(-20, -12, 8); coal(20, -12, 8); for (let i = 0; i < 5; i++) coal(-24 + i * 12, 22 + Math.sin(i / 4 * Math.PI) * 8, 5); }
    X.restore();
  }
  return { mid: m, headPos: (r) => [x, m[1] - 82 - r + 12] };
}
function snowBlock(x, y, w, h, k = 1) { if (k <= 0) return; X.save(); X.translate(x + w / 2, y + h); X.scale(E.back(clamp(k)), E.back(clamp(k))); rr(-w / 2, -h, w, h, 10, lgrad(0, -h, 0, 0, SNOW), 6); line(-w / 2 + 10, -h + 10, w / 2 - 16, -h + 10, 'rgba(255,255,255,.9)', 5); X.restore(); }
function fortWall(x0, base, rows, t, rowTimes) {
  const bw = 74, bh = 62;
  for (let r = 0; r < 4; r++) {
    const k = r === 0 ? 1 : seg(t, rowTimes[r - 1], rowTimes[r - 1] + 0.22); if (k <= 0) continue;
    for (let c = 0; c < 3; c++) { const off = r % 2 ? -bw / 2 : 0; for (let cc = c; cc <= c + (r % 2 && c === 2 ? 1 : 0); cc++) { const xx = x0 + cc * bw + off; if (xx < x0 - 1 || xx > x0 + 2 * bw + 1) continue; snowBlock(xx, base - (r + 1) * bh, bw, bh, k); } }
  }
}
function flag(x, y, s = 1, rot = 0, t = 0) { // (x,y) = pole bottom
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  line(0, 0, 0, -170, OL, 10); line(0, 0, 0, -170, '#c8a06a', 5); circ(0, -172, 7, '#ffd84a', 4);
  X.beginPath(); X.moveTo(3, -165);
  for (let i = 0; i <= 8; i++) { const k = i / 8; X.lineTo(3 + k * 110, -165 + Math.sin(k * 5 - t * 9) * 8 * k); }
  for (let i = 8; i >= 0; i--) { const k = i / 8; X.lineTo(3 + k * 110, -100 + Math.sin(k * 5 - t * 9) * 8 * k); }
  X.closePath(); sty('#1a0a12', 6); X.fill(); X.stroke();
  const fx = 55, fy = -132 + Math.sin(2.5 - t * 9) * 4; ell(fx, fy, 20, 20, '#2a0a14', 3, 0, '#ff3a4a'); ell(fx - 7, fy - 3, 4, 4, '#ff3a4a', 0); ell(fx + 7, fy - 3, 4, 4, '#ff3a4a', 0); line(fx - 7, fy + 8, fx + 7, fy + 6, '#ff3a4a', 3);
  X.restore();
}
function remote(x, y, s = 1, press = 0) { X.save(); X.translate(x, y); X.scale(s, s); line(10, -30, 18, -62, OL, 5); circ(18, -64, 5, '#ff3a4a', 3); rr(-18, -34, 40, 58, 8, '#3a3a4a', 5); circ(2, -14, 10 - press * 3, '#ff3a4a', 4); X.restore(); }
function catapult(x, gy, theta, o = {}) {
  const { tremble = 0, t = 0, ball = null, ballR = 34 } = o, px = x, py = gy - 140;
  X.save(); X.translate(Math.sin(t * 70) * tremble * 4, 0);
  // base
  rr(x - 120, gy - 70, 240, 40, 8, lgrad(0, gy - 70, 0, gy - 30, ['#b07a46', '#8a5a2e']), 6);
  for (const wx of [-85, 85]) { circ(x + wx, gy - 26, 26, '#6a4a2a', 6); circ(x + wx, gy - 26, 8, '#c8a06a', 4); }
  poly([x - 40, gy - 70, x - 8, py, x + 8, py, x + 40, gy - 70], '#a0703e', 6);
  // spring coil
  X.beginPath(); for (let i = 0; i <= 20; i++) { const yy = gy - 70 - i * 3; X.lineTo(x + 50 + Math.sin(i * 1.6) * 10, yy); } X.strokeStyle = '#9aa8b4'; X.lineWidth = 5; X.stroke();
  // arm
  const L = 200, cx = px + Math.cos(theta) * L, cy = py + Math.sin(theta) * L;
  line(px, py, cx, cy, OL, 20); line(px, py, cx, cy, '#c8925a', 12);
  X.save(); X.translate(cx, cy); X.rotate(theta + Math.PI / 2);
  X.beginPath(); X.arc(0, 0, 40, 0, Math.PI, true); X.closePath(); sty('#a0703e', 6); X.fill(); X.stroke();
  X.restore();
  if (ball) ball(cx + Math.cos(theta - Math.PI / 2) * (ballR - 6), cy + Math.sin(theta - Math.PI / 2) * (ballR - 6));
  circ(px, py, 14, '#ffd84a', 5);
  X.restore();
  return { cx, cy };
}
function seesaw(px, py, theta) {
  // log pivot
  ell(px, py + 10, 46, 34, lgrad(px - 40, 0, px + 40, 0, ['#8a5a2e', '#b07a46', '#7a4a22']), 6); ell(px + 22, py + 10, 14, 26, '#d8b080', 4);
  X.save(); X.translate(px, py - 22); X.rotate(theta);
  rr(-190, -14, 380, 28, 10, lgrad(0, -14, 0, 14, ['#d8a066', '#a8743e']), 6);
  for (const xx of [-120, 0, 120]) line(xx, -10, xx, 10, 'rgba(90,50,20,.4)', 3);
  rr(-190, -26, 380, 14, 8, lgrad(0, -26, 0, -12, SNOW), 4);
  X.restore();
}
function seesawEnd(px, py, theta, side) { const d = side * 180; return [px + Math.cos(theta) * d, py - 22 + Math.sin(theta) * d - 26]; }
function puddle(x, y, r, t) { if (r <= 1) return; ell(x, y, r, r * 0.22, 'rgba(120,170,220,.75)', 4, 0, 'rgba(60,100,150,.6)'); ell(x - r * 0.3, y - r * 0.04, r * 0.3, r * 0.05, 'rgba(255,255,255,.7)', 0); ripplesFlat(x, y, r, t); }
function ripplesFlat(x, y, r, t) { for (let i = 0; i < 2; i++) { const k = (t * 0.8 + i * 0.5) % 1; withAlpha(1 - k, () => { X.beginPath(); X.ellipse(x, y, r * k, r * 0.22 * k, 0, 0, TAU); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 3; X.stroke(); }); } }

// ------------------------------- the set -----------------------------------
function winterSky(cam) {
  X.fillStyle = lgrad(0, 0, 0, H, ['#9ccff0', '#cfe8f7', '#f2f7fb']); X.fillRect(0, 0, W, H);
  const sx = 230 - (cam.x - 540) * 0.05, sy = 330 - (cam.y - 1100) * 0.05;
  const g = X.createRadialGradient(sx, sy, 10, sx, sy, 380); g.addColorStop(0, 'rgba(255,252,225,.95)'); g.addColorStop(1, 'rgba(255,252,225,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  circ(sx, sy, 70, '#fffbe8', 0);
}
function pine(x, y, s, snowy = true, dark = '#2f7a5a') {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-16, -60, 32, 70, 6, '#6a4228', 6);
  for (let i = 0; i < 4; i++) { const w = 170 - i * 34, yy = -40 - i * 95; poly([-w, yy, 0, yy - 170, w, yy], lgrad(-w, 0, w, 0, [dark, '#3f9a6e', dark]), 7); if (snowy) { X.beginPath(); X.moveTo(-w * 0.75, yy - 30); X.quadraticCurveTo(-w * 0.3, yy - 60, 0, yy - 165); X.quadraticCurveTo(w * 0.3, yy - 70, w * 0.8, yy - 24); X.quadraticCurveTo(w * 0.3, yy - 40, 0, yy - 50); X.quadraticCurveTo(-w * 0.4, yy - 40, -w * 0.75, yy - 30); sty('#ffffff', 4); X.fill(); X.stroke(); } }
  X.restore();
}
function winterBack(t, cam) {
  // far hills (parallax)
  X.save(); X.translate(cam.x * 0.55, cam.y * 0.3);
  X.fillStyle = '#dceaf6'; X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 2500; x += 60) X.lineTo(x, 1040 - 90 * Math.sin(x * 0.004) - 50 * Math.sin(x * 0.011)); X.lineTo(2500, 2000); X.lineTo(-1500, 2000); X.fill();
  for (let i = 0; i < 16; i++) pine(-1200 + i * 230 + (i * 97 % 80), 1150 + 25 * Math.sin(i), 0.35, true, '#7fae9e');
  X.restore();
  // mid trees
  pine(70, 1305, 1.05); pine(560, 1300, 0.55);
  // fence with snow caps
  for (let x = -100; x < 740; x += 62) { rr(x, 1140, 40, 170, 6, lgrad(x, 0, x + 40, 0, ['#c08a56', '#a8743e']), 6); ell(x + 20, 1140, 26, 12, '#fff', 5); }
  rr(-120, 1185, 860, 22, 6, '#b07a46', 6); rr(-120, 1255, 860, 22, 6, '#b07a46', 6); X.fillStyle = '#fff'; X.fillRect(-118, 1180, 856, 8);
  winterHouse(t);
  // snow ground
  X.fillStyle = lgrad(0, 1295, 0, 2400, ['#e8f1fa', '#ffffff', '#f2f7fc', '#dde9f5']); X.fillRect(-1200, 1295, 3600, 1300);
  line(-1200, 1297, 2400, 1297, 'rgba(120,150,190,.5)', 5);
  for (let i = 0; i < 14; i++) { const x = -200 + i * 130, y = 1600 + (i * 53 % 260); withAlpha(0.5, () => ell(x, y, 90, 14, '#d6e4f2', 0)); }
  // sparkles in snow
  for (let i = 0; i < 26; i++) { const x = (i * 211) % 1400 - 150, y = 1330 + (i * 97) % 560, k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); if (k > 0.8) withAlpha((k - 0.8) * 5, () => star(x, y, 9, '#ffffff', 0, 0, 4, 0.3)); }
}
function roofY(x) { const h = WIN.house; return h.eave[1] - h.slope * (x - h.eave[0]); }
function winterHouse(t) {
  const h = WIN.house;
  X.fillStyle = lgrad(h.x0, 0, 1500, 0, ['#e2a77a', '#d48f62']); X.fillRect(h.x0, 880, 900, 430); line(h.x0, 900, h.x0, 1310, OL, 7);
  for (let y = 930; y < 1310; y += 46) line(h.x0, y, 1600, y, 'rgba(120,60,30,.18)', 4);
  // window (warm)
  rr(870, 1010, 170, 150, 10, '#8a5a3a', 7); X.save(); X.beginPath(); X.rect(884, 1024, 142, 122); X.clip();
  X.fillStyle = lgrad(0, 1024, 0, 1146, ['#ffe9a8', '#ffc66a']); X.fillRect(884, 1024, 142, 122); withAlpha(0.25 + 0.05 * Math.sin(t * 7), () => ell(955, 1085, 80, 60, '#fff6c0', 0)); X.restore();
  line(955, 1024, 955, 1146, '#8a5a3a', 10); line(884, 1085, 1026, 1085, '#8a5a3a', 10); rr(860, 1004, 190, 18, 6, '#ffffff', 5);
  // roof
  const ex = h.eave[0], ey = h.eave[1];
  poly([ex - 30, ey + 10, ex, ey - 10, 1600, roofY(1600) - 10, 1600, roofY(1600) + 40], '#7a3a3a', 7);
  // chimney + smoke
  rr(1150, roofY(1150) - 150, 70, 170, 6, '#b05a4a', 7); rr(1140, roofY(1150) - 165, 90, 24, 6, '#fff', 5);
  for (let i = 0; i < 4; i++) { const k = (t * 0.35 + i / 4) % 1; puff(1185 + Math.sin(k * 5 + i) * 30 + k * 60, roofY(1150) - 190 - k * 320, 26 + k * 40, 0.7 * (1 - k), '#f4f6fa'); }
}
function roofSnow(t, k = 0) { // snow layer on roof; k = how much slid off (unused when 0)
  const h = WIN.house, ex = h.eave[0];
  X.beginPath(); X.moveTo(ex - 40, roofY(ex - 40) + 4);
  for (let x = ex - 40; x <= 1600; x += 40) X.lineTo(x, roofY(x) - 52 - 8 * Math.sin(x * 0.05));
  X.lineTo(1600, roofY(1600) - 4); X.closePath(); sty(lgrad(0, 400, 0, 950, SNOW), 6); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { const ix = ex - 20 + i * 26, L = 40 + 22 * Math.sin(i * 2.1); poly([ix - 8, roofY(ix) + 4, ix + 8, roofY(ix) + 2, ix, roofY(ix) + L], '#dff2ff', 3); }
}
function winterFront(t, cam) {
  X.save(); X.translate(-cam.x * 0.2, -cam.y * 0.1);
  const R = rng(5);
  for (let i = 0; i < 9; i++) { const x = -200 + i * 190 + R() * 60, y = 2050 + R() * 60; snowLumps(x, y, 130 + R() * 60, 70 + R() * 40, i + 3); if (i % 3 === 1) { line(x + 30, y - 60, x + 50, y - 150, '#6a4228', 7); line(x + 45, y - 120, x + 80, y - 140, '#6a4228', 5); } }
  X.restore();
}
// screen-space falling snow, 3 depth layers, parallax with the camera
function snowfall(t, cam, layer) {
  const cfg = [[60, 3, 40, 0.25, 0.55], [40, 5, 70, 0.6, 0.8], [14, 10, 120, 1.3, 0.9]][layer];
  const [n, sz, spd, par, a] = cfg, R = rng(100 + layer);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) {
    const x0 = R() * W, y0 = R() * H, ph = R() * 6;
    const x = ((x0 + Math.sin(t * 0.8 + ph) * 30 - cam.x * par * cam.z * 0.3) % W + W) % W;
    const y = ((y0 + t * spd - cam.y * par * cam.z * 0.3) % H + H) % H;
    withAlpha(a, () => { X.beginPath(); X.arc(x, y, sz * (layer === 2 ? cam.z * 0.8 : 1), 0, TAU); X.fillStyle = '#ffffff'; X.fill(); });
  }
  X.restore();
}
function snowBurst(x, y, t0, t, n = 14, spd = 600, seed = 1, size = 1, dur = 0.9) { // flying snow chunks
  const a = t - t0; if (a <= 0 || a > dur) return; const R = rng(seed);
  for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (R() - 0.5) * 3, v = spd * (0.4 + R() * 0.8), r = (8 + R() * 16) * size;
    const px = x + Math.cos(ang) * v * a, py = y + Math.sin(ang) * v * a + 1800 * a * a; withAlpha(1 - Math.pow(a / dur, 3), () => ell(px, py, r, r * 0.85, '#ffffff', 3, 0, '#9ab4d0')); }
}
