'use strict';
// ---------------------------------------------------------------------------
// backgrounds.js — layered environments (world coordinates, drawn under camera)
// Every set is a pure function of (t, cam) so it stays identical across cuts.
// ---------------------------------------------------------------------------

// ============================== KITCHEN ======================================
const KIT = { floor: 1500, counterTop: 1150, fridge: { x0: 1250, x1: 1620, top: 495 }, door: { x0: 1840, x1: 2140, top: 760 } };

function kitchenBack(t, cam) {
  // wall
  X.fillStyle = lgrad(0, -600, 0, 1500, ['#ffeccc', '#ffdcae']); X.fillRect(-800, -800, 3800, 2300);
  for (let x = -800; x < 3000; x += 90) { X.fillStyle = 'rgba(255,255,255,.18)'; X.fillRect(x, -800, 34, 2300); }
  // little wallpaper motifs
  for (let i = 0; i < 60; i++) { const x = -700 + (i % 12) * 300 + (Math.floor(i / 12) % 2) * 150, y = -500 + Math.floor(i / 12) * 260; withAlpha(0.18, () => star(x, y, 16, '#ff9a6a', 0, 0.3)); }
  // window
  const wx0 = 260, wx1 = 700, wy0 = 330, wy1 = 760;
  rr(wx0 - 26, wy0 - 26, wx1 - wx0 + 52, wy1 - wy0 + 52, 18, '#fff7ec', 7);
  X.save(); X.beginPath(); X.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); X.clip();
  X.fillStyle = lgrad(0, wy0, 0, wy1, ['#6fd0ff', '#c6f0ff']); X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  for (let i = 0; i < 3; i++) { const cx = wx0 + ((i * 210 + t * 14) % 620) - 80, cy = wy0 + 80 + i * 70; cloud(cx, cy, 0.55 + i * 0.1); }
  ell(470, wy1 + 70, 360, 150, '#7fd068', 0); ell(300, wy1 + 40, 160, 120, '#5fbf58', 0);
  X.restore();
  line((wx0 + wx1) / 2, wy0, (wx0 + wx1) / 2, wy1, '#fff7ec', 16); line(wx0, (wy0 + wy1) / 2, wx1, (wy0 + wy1) / 2, '#fff7ec', 16);
  X.strokeStyle = OL; X.lineWidth = 6; X.strokeRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  // curtains
  for (const sgn of [-1, 1]) { const cx = sgn < 0 ? wx0 - 40 : wx1 + 40; X.beginPath(); X.moveTo(cx - 60 * sgn * -1, wy0 - 60); X.lineTo(cx + 70 * sgn * -1, wy0 - 60); X.quadraticCurveTo(cx + 20 * sgn * -1 + Math.sin(t * 1.3) * 6, wy0 + 250, cx + 50 * sgn * -1, wy1 + 60); X.lineTo(cx - 60 * sgn * -1, wy1 + 60); X.closePath(); sty(lgrad(cx - 60, 0, cx + 60, 0, ['#ff6a6a', '#ff9a8a', '#e84a5a']), 6); X.fill(); X.stroke(); }
  rr(wx0 - 120, wy0 - 80, wx1 - wx0 + 240, 24, 12, '#b07a4a', 6);
  // shelf with jars
  rr(800, 260, 360, 22, 6, '#c08850', 6);
  const jars = [[840, '#ffcf6a'], [920, '#9ad86a'], [1000, '#ff8a8a'], [1085, '#8ad0ff']];
  for (const [jx, c] of jars) { rr(jx - 30, 170, 60, 90, 14, 'rgba(255,255,255,.55)', 6); rr(jx - 26, 205, 52, 52, 10, c, 0); rr(jx - 34, 158, 68, 18, 6, '#d08a4a', 5); ell(jx - 12, 200, 6, 22, 'rgba(255,255,255,.6)', 0); }
  // wall clock
  circ(1050, 40, 70, '#fff', 7); circ(1050, 40, 58, '#fff6e0', 3);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(1050 + Math.cos(a) * 48, 40 + Math.sin(a) * 48, 1050 + Math.cos(a) * 54, 40 + Math.sin(a) * 54, OL, 4); }
  line(1050, 40, 1050 + Math.cos(t * 0.6 - 1.6) * 30, 40 + Math.sin(t * 0.6 - 1.6) * 30, OL, 7); line(1050, 40, 1050 + Math.cos(t * 6 - 1.6) * 44, 40 + Math.sin(t * 6 - 1.6) * 44, '#e8203a', 4);
  // backsplash tiles
  X.fillStyle = '#d8f2f6'; X.fillRect(-800, 880, 2000, 250);
  for (let x = -800; x < 1200; x += 62) line(x, 880, x, 1130, 'rgba(90,150,170,.35)', 3);
  for (let y = 880; y < 1130; y += 62) line(-800, y, 1200, y, 'rgba(90,150,170,.35)', 3);
  line(-800, 880, 1200, 880, OL, 6);
  // door (open, leading to garden)
  const d = KIT.door;
  rr(d.x0 - 30, d.top - 30, d.x1 - d.x0 + 60, 1500 - d.top + 30, 10, '#c88a4a', 7);
  X.save(); X.beginPath(); X.rect(d.x0, d.top, d.x1 - d.x0, 1500 - d.top); X.clip();
  X.fillStyle = lgrad(0, d.top, 0, 1500, ['#7fd8ff', '#d8f6ff']); X.fillRect(d.x0, d.top, d.x1 - d.x0, 740);
  ell(d.x0 + 150, 1500, 400, 260, '#79cc62', 0); ell(d.x0 + 40, 1330, 120, 90, '#5fb852', 0);
  for (let i = 0; i < 6; i++) { const px = d.x0 + 20 + i * 55; line(px, 1390, px, 1500, '#fff', 14); }
  X.fillStyle = 'rgba(255,255,220,.25)'; X.fillRect(d.x0, d.top, d.x1 - d.x0, 740);
  X.restore();
  X.strokeStyle = OL; X.lineWidth = 6; X.strokeRect(d.x0, d.top, d.x1 - d.x0, 1500 - d.top);
  // swung-open door leaf
  poly([d.x1, d.top, d.x1 + 120, d.top + 50, d.x1 + 120, 1530, d.x1, 1500], lgrad(d.x1, 0, d.x1 + 120, 0, ['#8a5a3a', '#b07a4a']), 7);
  circ(d.x1 + 95, 1140, 12, '#ffd24a', 5);
  // potted plant by door
  plant(1720, 1500, 1);
  // fridge
  fridge();
  // counter
  X.fillStyle = '#4fb3a9'; X.fillRect(-800, 1165, 1980, 335);
  for (let x = -760; x < 1170; x += 260) { rr(x, 1190, 236, 270, 14, lgrad(0, 1190, 0, 1460, ['#64c8bd', '#44a398']), 6); rr(x + 100, 1220, 36, 12, 6, '#e8e0d0', 4); }
  X.fillStyle = '#2a5a56'; X.fillRect(-800, 1470, 1980, 30); line(1180, 1165, 1180, 1500, OL, 7);
  rr(-820, 1128, 2010, 40, 10, lgrad(0, 1128, 0, 1168, ['#ffffff', '#e4dcd2']), 7);
  // counter-top items
  flourBag(120, 1132); mixingBowl(300, 1132, t);
  // floor (perspective tiles)
  kitchenFloor();
  // light shafts from window
  withAlpha(0.13 + 0.02 * Math.sin(t * 2), () => { X.fillStyle = lgrad(400, 400, 900, 1500, ['rgba(255,255,230,1)', 'rgba(255,255,230,0)']); X.beginPath(); X.moveTo(wx0, wy0); X.lineTo(wx1, wy0); X.lineTo(1200, 1500); X.lineTo(560, 1500); X.closePath(); X.fill(); });
}

function kitchenFloor() {
  const vpx = 1000, vpy = 600, y0 = 1500;
  X.fillStyle = '#f2c98e'; X.fillRect(-1200, y0, 4400, 1600);
  const rows = []; let y = y0, h = 26; while (y < 3200) { rows.push([y, y + h]); y += h; h *= 1.28; }
  for (let r = 0; r < rows.length; r++) {
    const [ya, yb] = rows[r];
    for (let c = -30; c < 30; c++) {
      if ((r + c) & 1) continue;
      const xa = c * 170, xb = (c + 1) * 170;
      const f = yy => (yy - vpy) / (y0 - vpy);
      const p = [vpx + (xa - vpx) * f(ya), ya, vpx + (xb - vpx) * f(ya), ya, vpx + (xb - vpx) * f(yb), yb, vpx + (xa - vpx) * f(yb), yb];
      poly(p, '#e7b273', 0);
    }
  }
  X.fillStyle = lgrad(0, y0, 0, y0 + 140, ['rgba(80,40,20,.25)', 'rgba(80,40,20,0)']); X.fillRect(-1200, y0, 4400, 140);
  line(-1200, y0, 3200, y0, OL, 6);
}

function fridge() {
  const f = KIT.fridge, w = f.x1 - f.x0;
  ell((f.x0 + f.x1) / 2 + 40, 1500, w * 0.6, 26, 'rgba(60,30,10,.2)', 0);
  rr(f.x0, f.top, w, 1500 - f.top, 40, lgrad(f.x0, 0, f.x1, 0, ['#f2fffc', '#cdeee8', '#a8d8d0']), 7);
  line(f.x0 + 4, 830, f.x1 - 4, 830, OL, 6);
  rr(f.x0 + 30, 620, 22, 160, 10, '#e0e6ea', 5); rr(f.x0 + 30, 880, 22, 260, 10, '#e0e6ea', 5);
  ell(f.x0 + 90, 600, 30, 90, 'rgba(255,255,255,.55)', 0);
  // magnets + kid drawing
  rr(f.x0 + 150, 900, 150, 130, 6, '#fff', 5); circ(f.x0 + 200, 950, 26, '#ffd42a', 4); circ(f.x0 + 260, 975, 22, '#5a1a26', 4);
  circ(f.x0 + 225, 895, 10, '#ff5a6a', 4); circ(f.x0 + 120, 700, 14, '#4fc3f7', 4); circ(f.x0 + 300, 660, 14, '#9ad86a', 4);
}
function plant(x, y, s) {
  X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; X.beginPath(); X.moveTo(0, -110); X.quadraticCurveTo(Math.cos(a) * 80, -110 + Math.sin(a) * 120, Math.cos(a) * 140, -110 + Math.sin(a) * 160); X.quadraticCurveTo(Math.cos(a) * 40, -110 + Math.sin(a) * 70, 0, -110); sty(i % 2 ? '#4fb84a' : '#6ad05a', 5); X.fill(); X.stroke(); }
  poly([-70, -120, 70, -120, 52, 0, -52, 0], '#e8784a', 7); rr(-80, -135, 160, 30, 8, '#ff9a6a', 6);
  X.restore();
}
function flourBag(x, y) { X.save(); X.translate(x, y); poly([-60, 0, 60, 0, 52, -150, 38, -178, -38, -178, -52, -150], '#f6eee0', 7); circ(0, -80, 32, '#ffcf6a', 4); X.restore(); }
function mixingBowl(x, y, t) {
  X.save(); X.translate(x, y);
  line(30, -90, 90, -200, OL, 12); line(30, -90, 90, -200, '#c0c8d0', 6);
  X.beginPath(); X.moveTo(-110, -90); X.quadraticCurveTo(-100, 0, 0, 0); X.quadraticCurveTo(100, 0, 110, -90); X.closePath(); sty(lgrad(0, -90, 0, 0, ['#9ad8ff', '#4aa8e8']), 7); X.fill(); X.stroke();
  ell(0, -90, 110, 22, '#ffe6f0', 7); ell(-40, -95, 30, 8, 'rgba(255,255,255,.8)', 0);
  X.restore();
}
function cloud(x, y, s, a = 1) {
  withAlpha(a, () => { X.save(); X.translate(x, y); X.scale(s, s);
    X.fillStyle = 'rgba(190,220,240,.9)'; for (const [cx, cy, r] of [[-90, 20, 60], [0, 10, 80], [90, 24, 58], [40, -30, 70], [-40, -20, 60]]) { X.beginPath(); X.arc(cx + 6, cy + 12, r, 0, TAU); X.fill(); }
    X.fillStyle = '#ffffff'; for (const [cx, cy, r] of [[-90, 20, 60], [0, 10, 80], [90, 24, 58], [40, -30, 70], [-40, -20, 60]]) { X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.fill(); }
    X.restore(); });
}

// ============================== GARDEN =======================================
const GAR = { lane: 1600, pool: { cx: 3950, far: 1500, near: 1790, x0f: 3330, x1f: 4570, x0n: 3230, x1n: 4670, water: 1645 }, tramp: 2500, bin: 4850 };

function skyScreen(cam) {
  // drawn in screen space before the world transform
  const alt = clamp((1200 - cam.y) / 3600);
  X.fillStyle = lgrad(0, 0, 0, H, [lerp3('#48b6ff', '#2a74e0', alt), lerp3('#8fd8ff', '#56a8f4', alt), lerp3('#d6f4ff', '#a8dcff', alt)]);
  X.fillRect(0, 0, W, H);
  // sun with glow (very slow parallax)
  const sx = 820 - (cam.x - 2500) * 0.02, sy = 330 + (cam.y - 1200) * 0.03;
  const g = X.createRadialGradient(sx, sy, 20, sx, sy, 420); g.addColorStop(0, 'rgba(255,250,210,.9)'); g.addColorStop(1, 'rgba(255,250,210,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  circ(sx, sy, 80, '#fff6b0', 0);
}
function lerp3(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = Math.round(lerp(pa >> 16, pb >> 16, k)), gg = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, k)), bb = Math.round(lerp(pa & 255, pb & 255, k)); return `rgb(${r},${gg},${bb})`; }

function parallax(cam, p, fn) { X.save(); X.translate(cam.x * (1 - p), cam.y * (1 - p) * 0.6); fn(); X.restore(); }

function gardenBack(t, cam) {
  // clouds (parallax .25) — scattered through the whole sky column
  parallax(cam, 0.25, () => { const R = rng(7); for (let i = 0; i < 46; i++) { const x = -1000 + R() * 6500 + t * 12 * (0.5 + R()), y = -3200 + R() * 3700; cloud(x, y, 0.8 + R() * 1.1, 0.95); } });
  // distant hills (parallax .45)
  parallax(cam, 0.45, () => {
    X.fillStyle = '#a8e08a'; X.beginPath(); X.moveTo(-2000, 1500); for (let x = -2000; x <= 7000; x += 100) X.lineTo(x, 1150 - 120 * Math.sin(x * 0.0021) - 60 * Math.sin(x * 0.0057)); X.lineTo(7000, 2400); X.lineTo(-2000, 2400); X.fill();
    X.fillStyle = '#8fd270'; X.beginPath(); X.moveTo(-2000, 1500); for (let x = -2000; x <= 7000; x += 100) X.lineTo(x, 1260 - 80 * Math.sin(x * 0.0031 + 2) - 40 * Math.sin(x * 0.008)); X.lineTo(7000, 2400); X.lineTo(-2000, 2400); X.fill();
    for (let i = 0; i < 18; i++) { const x = -1500 + i * 480 + (i * 137 % 200); bgTree(x, 1290 - 40 * Math.sin(i), 0.55, '#5fb84f'); }
  });
  // big trees behind fence
  for (const [x, s] of [[1150, 1.1], [3050, 1.25], [5350, 1.05], [-300, 1]]) bgTree(x, 1420, s, '#4aa84a', true);
  // hedge + picket fence
  for (let x = 200; x < 6000; x += 150) ell(x, 1330, 110, 90, x % 300 ? '#55b04c' : '#4aa244', 0);
  for (let x = 260; x < 6000; x += 64) { poly([x, 1440, x, 1260, x + 22, 1236, x + 44, 1260, x + 44, 1440], '#ffffff', 5); }
  rr(240, 1290, 5760, 22, 6, '#f2eee8', 5); rr(240, 1380, 5760, 22, 6, '#f2eee8', 5);
  // lawn
  X.fillStyle = lgrad(0, 1430, 0, 2600, ['#8ad866', '#6cc04e', '#56a83e']); X.fillRect(-1500, 1430, 8500, 1800);
  for (let i = -10; i < 70; i++) { X.fillStyle = 'rgba(255,255,255,.07)'; X.beginPath(); const x = i * 220; X.moveTo(x, 1430); X.lineTo(x + 110, 1430); X.lineTo(x + 110 + 300, 2600); X.lineTo(x + 300, 2600); X.fill(); }
  line(-1500, 1432, 7000, 1432, 'rgba(40,90,30,.35)', 5);
  // stepping-stone path
  for (let i = 0; i < 24; i++) { const x = 300 + i * 125; if (x > 3150) break; ell(x, 1640 + Math.sin(i) * 8, 50, 16, '#e8dcc8', 5); }
  // house (left) — a set file can replace it with GARDEN_HOUSE(t)
  if (typeof GARDEN_HOUSE === 'function') GARDEN_HOUSE(t); else house(t);
  // pool
  pool(t);
}
function bgTree(x, y, s, col, full = false) {
  X.save(); X.translate(x, y); X.scale(s, s);
  if (full) { rr(-26, -260, 52, 260, 14, '#8a5a32', 6); }
  else rr(-12, -120, 24, 120, 8, '#6a4a2a', 0);
  const lw = full ? 7 : 0;
  for (const [cx, cy, r] of full ? [[-90, -300, 110], [80, -310, 120], [0, -420, 140], [-40, -230, 90], [70, -220, 90]] : [[0, -170, 90], [-50, -130, 60], [50, -130, 60]]) ell(cx, cy, r, r * 0.9, col, lw);
  if (full) for (const [cx, cy, r] of [[-60, -440, 40], [40, -360, 30], [-120, -330, 30]]) ell(cx, cy, r, r * 0.6, 'rgba(255,255,255,.18)', 0);
  X.restore();
}
function house(t) {
  X.fillStyle = lgrad(-900, 0, 260, 0, ['#ffd9a8', '#ffc98a']); X.fillRect(-1200, 500, 1460, 1100);
  line(260, 500, 260, 1600, OL, 7);
  poly([-1300, 520, 320, 520, 100, 280, -1100, 280], '#e2604a', 7);
  // window
  rr(-420, 760, 300, 260, 14, '#bfeeff', 7); line(-270, 760, -270, 1020, '#fff', 12); line(-420, 890, -120, 890, '#fff', 12);
  // door (open)
  rr(10, 1150, 220, 450, 10, '#3a2a3a', 7);
  X.fillStyle = 'rgba(255,220,160,.3)'; X.fillRect(18, 1160, 204, 440);
  poly([10, 1150, -80, 1120, -80, 1630, 10, 1600], lgrad(-80, 0, 10, 0, ['#3a64b8', '#5a8ae0']), 7);
  circ(-55, 1380, 10, '#ffd24a', 4);
  rr(-20, 1590, 280, 26, 8, '#c8b8a0', 6);
}
function pool(t) {
  const p = GAR.pool;
  // coping (outer stone rim)
  poly([p.x0f - 40, p.far - 22, p.x1f + 40, p.far - 22, p.x1n + 50, p.near + 26, p.x0n - 50, p.near + 26], '#f4efe6', 7);
  // inner far wall
  poly([p.x0f, p.far, p.x1f, p.far, p.x1f - 6, p.far + 40, p.x0f + 6, p.far + 40], '#6ab8d8', 0);
  for (let x = p.x0f; x < p.x1f; x += 52) line(x, p.far, x, p.far + 40, 'rgba(255,255,255,.35)', 2);
  // water
  X.save(); poolPath(); X.clip();
  X.fillStyle = lgrad(0, p.far + 30, 0, p.near, ['#7fe0ff', '#3ab8f0', '#1a8ad8']); X.fillRect(p.x0n - 100, p.far, p.x1n - p.x0n + 200, p.near - p.far + 40);
  for (let i = 0; i < 26; i++) { const yy = p.far + 50 + (i % 7) * 38, xx = p.x0n + ((i * 173 + t * 30 * (1 + i % 3)) % (p.x1n - p.x0n)); X.beginPath(); X.moveTo(xx - 40, yy); X.quadraticCurveTo(xx - 20, yy - 8, xx, yy); X.quadraticCurveTo(xx + 20, yy + 8, xx + 40, yy); X.strokeStyle = 'rgba(255,255,255,.45)'; X.lineWidth = 4; X.stroke(); }
  X.restore();
  X.beginPath(); poolPath(); X.strokeStyle = OL; X.lineWidth = 6; X.stroke();
}
function poolPath() { const p = GAR.pool; X.beginPath(); X.moveTo(p.x0f, p.far + 30); X.lineTo(p.x1f, p.far + 30); X.lineTo(p.x1n, p.near); X.lineTo(p.x0n, p.near); X.closePath(); }
// translucent water over anything below the water plane line (submerged parts)
function waterOver(yLine, a = 0.55) {
  const p = GAR.pool; X.save(); poolPath(); X.clip();
  X.fillStyle = `rgba(40,170,235,${a})`; X.fillRect(p.x0n - 100, yLine, p.x1n - p.x0n + 200, p.near - yLine + 50);
  X.restore();
}
function gardenFront(t, cam) {
  // foreground flowers & grass tufts (parallax 1.25 → in front of camera plane)
  parallax(cam, 1.25, () => {
    const R = rng(21);
    for (let i = 0; i < 60; i++) {
      const x = -800 + i * 120 + R() * 60, y = 2050 + R() * 200;
      for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * 0.25 + Math.sin(t * 2 + i) * 0.05; line(x, y, x + Math.cos(a) * 70, y + Math.sin(a) * 90, j % 2 ? '#3f9a36' : '#4fae42', 9); }
      if (i % 3 === 0) { const fx = x + 20, fy = y - 95; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + t * 0.3; ell(fx + Math.cos(a) * 18, fy + Math.sin(a) * 18, 14, 14, ['#ff6aa0', '#ffd24a', '#ffffff', '#b98aff'][i % 4], 4); } circ(fx, fy, 11, '#ffb020', 4); }
    }
  });
}
// soft contact shadow
function shadow(x, gy, h, w = 110, a = 0.28) { const k = clamp(1 - h / 900); withAlpha(a * k, () => ell(x, gy, w * (0.45 + 0.55 * k), w * 0.22 * (0.45 + 0.55 * k), '#1a3010', 0)); }
