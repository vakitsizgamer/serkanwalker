'use strict';
// ---------------------------------------------------------------------------
// dusk.js — evening look for the garden set, plus a few garden extras.
// skyDusk(cam): screen-space sunset sky (use instead of skyScreen). duskGrade(a): warm/purple wash after
// the world pass. doorMat(x0, x1, y): dark mat on the lawn. poolDrain(k, t): empties the pool (0 full → 1 dry).
// fireflies(t, cam): drifting lights near the hedge.
// ---------------------------------------------------------------------------
function skyDusk(cam) {
  X.fillStyle = lgrad(0, 0, 0, H, ['#3a2a6a', '#8a4a8a', '#ff8a6a', '#ffc68a']); X.fillRect(0, 0, W, H);
  const sx = 300 - (cam.x - 2000) * 0.02, sy = 1150 + (cam.y - 1300) * 0.05;
  const g = X.createRadialGradient(sx, sy, 30, sx, sy, 520); g.addColorStop(0, 'rgba(255,220,150,.95)'); g.addColorStop(1, 'rgba(255,170,120,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H); circ(sx, sy, 95, '#ffe6a0', 0);
  for (let i = 0; i < 30; i++) withAlpha(0.5 + 0.5 * Math.sin(i * 7.1), () => circ((i * 197) % W, (i * 89) % 600 + 40, 2.5, '#fff8e0', 0));
}
function duskGrade(a = 1) {
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgba(255,170,150,${0.35 * a})`; X.fillRect(0, 0, W, H);
  X.globalCompositeOperation = 'source-over'; X.fillStyle = lgrad(0, 0, 0, H, [`rgba(60,30,110,${0.18 * a})`, 'rgba(60,30,110,0)', `rgba(255,140,80,${0.08 * a})`]); X.fillRect(0, 0, W, H);
  X.restore();
}
function doorMat(x0, x1, y) {
  const c = (x0 + x1) / 2, w = (x1 - x0) / 2;
  ell(c, y + 4, w + 6, 34, 'rgba(20,10,30,.25)', 0);
  ell(c, y, w, 28, '#1c1a2e', 6); ell(c, y, w - 22, 16, null, 3, 0, '#3a3656');
}
function poolDrain(k, t) {
  if (k <= 0) return; const p = GAR.pool;
  X.save(); poolPath(); X.clip();
  withAlpha(k, () => {
    X.fillStyle = lgrad(0, p.far, 0, p.near, ['#bfe8f4', '#9ad6ea']); X.fillRect(p.x0n - 100, p.far, p.x1n - p.x0n + 200, p.near - p.far + 60);
    for (let x = p.x0n - 100; x < p.x1n + 100; x += 70) line(x, p.far, x + (x - 3950) * 0.25, p.near + 40, 'rgba(255,255,255,.5)', 3);
    for (let y = p.far + 40; y < p.near + 40; y += 45) line(p.x0n - 100, y, p.x1n + 100, y, 'rgba(255,255,255,.5)', 3);
  });
  if (k < 1) withAlpha(1 - k, () => { X.fillStyle = 'rgba(60,180,240,.6)'; X.fillRect(p.x0n - 100, lerp(p.far, p.near - 20, k), p.x1n - p.x0n + 200, 400); });
  X.restore();
}
function fireflies(t, x0, x1, y) { for (let i = 0; i < 14; i++) { const x = x0 + ((i * 331 + t * 20 * (0.5 + hash(i))) % (x1 - x0)), yy = y + Math.sin(t * (0.8 + hash(i + 3)) + i) * 60; withAlpha(0.5 + 0.5 * Math.sin(t * 3 + i * 2.1), () => { X.save(); X.shadowColor = '#fff27a'; X.shadowBlur = 14; circ(x, yy, 5, '#fff6a0', 0); X.restore(); }); } }
