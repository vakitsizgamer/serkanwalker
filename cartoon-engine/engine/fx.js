'use strict';
// ---------------------------------------------------------------------------
// fx.js — deterministic particle & graphic effects (pure functions of time)
// ---------------------------------------------------------------------------
function dust(x, y, t0, t, n = 6, sz = 60, col = '#fffaf0') {
  const k = (t - t0) / 0.7; if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const d = i - (n - 1) / 2; puff(x + d * sz * 0.8 * (0.4 + E.o(k)), y - k * 30 - Math.abs(d) * 4, sz * (0.5 + k * 0.6), 0.9 * (1 - k), col); }
}
function sparkles(x, y, t0, t, n = 7, rad = 140, dur = 0.8, col = '#fff6a0') {
  const k = (t - t0) / dur; if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t0, r = rad * E.o(k) * (0.6 + 0.4 * hash(i + t0)); const s = Math.sin(k * Math.PI) * (0.6 + 0.5 * hash(i * 3 + t0)); star(x + Math.cos(a) * r, y + Math.sin(a) * r, 26 * s, col, 4, k * 3, 4, 0.35); }
}
// water droplets flung from a point (gravity), seeded
function droplets(x, y, t0, t, n, spd, seed, dur = 1.4, grav = 2600, size = 1, upBias = 1) {
  const a = t - t0; if (a <= 0 || a > dur) return; const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + (R() - 0.5) * 2.4 / upBias, v = spd * (0.4 + R() * 0.8);
    const px = x + Math.cos(ang) * v * a, py = y + Math.sin(ang) * v * a + grav * a * a * 0.5;
    const r = (10 + R() * 16) * size * (1 - a / dur * 0.5);
    withAlpha(1 - Math.pow(a / dur, 3), () => { ell(px, py, r * 0.8, r, '#9fe6ff', 4); ell(px - r * 0.25, py - r * 0.3, r * 0.25, r * 0.3, '#fff', 0); });
  }
}
// slow-motion floating droplets around a centre
function floatDrops(cx, cy, t, n, seed, spread = 300) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) { const x = cx + (R() - 0.5) * spread * 2 + t * 20 * (R() - 0.5), y = cy + (R() - 0.5) * spread + t * 15 * (R() - 0.3); const r = 8 + R() * 14; ell(x, y, r * 0.8, r, '#9fe6ff', 4); ell(x - r * 0.25, y - r * 0.3, r * 0.25, r * 0.3, '#fff', 0); }
}
// big splash column
function splashColumn(x, y, t0, t, hmax = 1500, w = 260) {
  const a = t - t0; if (a <= 0 || a > 1.6) return;
  const rise = a < 0.45 ? E.o(a / 0.45) : 1 - E.i2((a - 0.45) / 1.15);
  const h = hmax * rise, wd = w * (0.7 + a * 0.5);
  withAlpha(a < 1.2 ? 1 : 1 - (a - 1.2) / 0.4, () => {
    X.beginPath(); X.moveTo(x - wd, y);
    for (let i = 0; i <= 16; i++) { const k = i / 16, xx = lerp(x - wd, x + wd, k), bump = Math.sin(k * Math.PI); X.lineTo(xx + Math.sin(i * 2.3 + a * 8) * 20, y - h * Math.pow(bump, 0.6) - Math.sin(i * 3.1 + a * 6) * 40 * bump); }
    X.lineTo(x + wd, y); X.closePath(); sty(lgrad(0, y - h, 0, y, ['#e6fbff', '#8fe0ff', '#4ac0f0']), 7); X.fill(); X.stroke();
    for (let i = 0; i < 5; i++) ell(x + (i - 2) * wd * 0.35, y - h * 0.55 * Math.sin((i + 1) / 6 * Math.PI), 16, h * 0.18, 'rgba(255,255,255,.55)', 0);
  });
}
// ripple rings on a horizontal water plane (perspective ellipses)
function ripples(x, y, t0, t, n = 3, rmax = 260, dur = 1.2) {
  for (let i = 0; i < n; i++) { const k = (t - t0 - i * 0.18) / dur; if (k <= 0 || k >= 1) continue; withAlpha(1 - k, () => { X.beginPath(); X.ellipse(x, y, rmax * E.o(k), rmax * 0.28 * E.o(k), 0, 0, TAU); X.strokeStyle = '#ffffff'; X.lineWidth = 8 * (1 - k) + 2; X.stroke(); }); }
}
function impactRing(x, y, t0, t, rmax = 220, col = '#ffffff', dur = 0.35) { const k = (t - t0) / dur; if (k <= 0 || k >= 1) return; withAlpha(1 - k, () => { X.beginPath(); X.arc(x, y, E.o(k) * rmax, 0, TAU); X.strokeStyle = col; X.lineWidth = 24 * (1 - k) + 3; X.stroke(); }); }
// comic impact star burst (no text)
function impactBurst(x, y, t0, t, r = 160, col = '#fff36a', dur = 0.3) {
  const k = (t - t0) / dur; if (k <= 0 || k >= 1) return;
  const s = k < 0.3 ? E.back(k / 0.3) : 1;
  withAlpha(1 - Math.pow(k, 2), () => { X.save(); X.translate(x, y); X.rotate(t0 * 3); X.scale(s, s); const p = []; for (let i = 0; i < 20; i++) { const rr2 = i % 2 ? r * 0.45 : r * (0.9 + 0.2 * hash(i + t0)); const a = i / 20 * TAU; p.push(Math.cos(a) * rr2, Math.sin(a) * rr2); } poly(p, col, 6); X.restore(); });
}
function crumbs(x, y, t0, t, n = 8, seed = 3) {
  const a = t - t0; if (a <= 0 || a > 0.7) return; const R = rng(seed);
  for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (R() - 0.5) * 2.6, v = 200 + R() * 260; const px = x + Math.cos(ang) * v * a, py = y + Math.sin(ang) * v * a + 1400 * a * a; withAlpha(1 - a / 0.7, () => rr(px - 6, py - 5, 12, 10, 3, i % 3 ? '#ffd9ea' : '#e8a24a', 3)); }
}
function hearts(x, y, t0, t, n = 4, dur = 1.6) {
  for (let i = 0; i < n; i++) { const k = (t - t0 - i * 0.3) / dur; if (k <= 0 || k >= 1) continue; withAlpha(Math.sin(k * Math.PI), () => heart(x + Math.sin(k * 6 + i * 2) * 40 + (i - n / 2) * 30, y - k * 260, 1 + k * 0.6, '#ff5a8a')); }
}
// screen-space speed lines radiating or directional
function speedLinesScreen(t, a, dir = Math.PI / 2, n = 22) {
  if (a <= 0) return; const R = rng(Math.floor(t * 20) + 5);
  withAlpha(a, () => { for (let i = 0; i < n; i++) { const x = R() * W, y = R() * H, l = 200 + R() * 500; line(x, y, x - Math.cos(dir) * l, y - Math.sin(dir) * l, 'rgba(255,255,255,.75)', 4 + R() * 6); } });
}
function focusLines(t, a, cx = W / 2, cy = H / 2) {
  if (a <= 0) return; const R = rng(Math.floor(t * 15) + 9);
  withAlpha(a, () => { for (let i = 0; i < 48; i++) { const ang = R() * TAU, r0 = 520 + R() * 260; X.beginPath(); X.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0); X.lineTo(cx + Math.cos(ang + 0.02) * 1500, cy + Math.sin(ang + 0.02) * 1500); X.lineTo(cx + Math.cos(ang - 0.02) * 1500, cy + Math.sin(ang - 0.02) * 1500); X.closePath(); X.fillStyle = 'rgba(255,255,255,.55)'; X.fill(); } });
}
function zigzag(x0, y0, x1, y1, t, a = 1, col = '#ffe84a') {
  withAlpha(a, () => { X.beginPath(); const n = 9; for (let i = 0; i <= n; i++) { const k = i / n, off = (i % 2 ? 1 : -1) * 22 * (i > 0 && i < n ? 1 : 0) * (0.6 + 0.4 * Math.sin(t * 40 + i)); const nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny); X.lineTo(lerp(x0, x1, k) + nx / L * off, lerp(y0, y1, k) + ny / L * off); } X.strokeStyle = OL; X.lineWidth = 16; X.stroke(); X.strokeStyle = col; X.lineWidth = 8; X.stroke(); });
}
// jet puffs from deflating valve
function jetPuffs(x, y, ang, t, a = 1) { for (let i = 0; i < 5; i++) { const k = (t * 4 + i / 5) % 1; puff(x + Math.cos(ang) * k * 160, y + Math.sin(ang) * k * 160, 16 + k * 30, a * (1 - k), '#ffffff'); } }
