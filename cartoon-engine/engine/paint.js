'use strict';
// ---------------------------------------------------------------------------
// paint.js — "Wet Paint" props: fence being painted, roller, brushes, buckets,
// paint blobs and splats, paint cannon, ladybug dots and spring antennae.
// All drawn at the origin of the current transform unless noted (objects.js style).
// ---------------------------------------------------------------------------
const PAINT = { blue: '#4cc3ff', blueD: '#1f8fd6', red: '#ff3346', redD: '#c0122a', black: '#1c1418', wood: '#e2b27a', woodD: '#b57d45' };

// wooden fence segment: planks from x0, n planks of width pw, bottom at base, height h.
// paint(i) → painted fraction 0..1 of plank i (bottom-up); decals(clip) draws splats clipped to the planks.
function ptFence(x0, n, pw, base, h, t, paint, decals) {
  const top = base - h;
  rr(x0 - 10, top + h * 0.22, n * pw + 20, 26, 6, PAINT.woodD, 6);
  rr(x0 - 10, top + h * 0.7, n * pw + 20, 26, 6, PAINT.woodD, 6);
  X.save(); X.beginPath();
  for (let i = 0; i < n; i++) { const x = x0 + i * pw + 6, w = pw - 12; X.moveTo(x, base); X.lineTo(x, top + 24); X.lineTo(x + w / 2, top); X.lineTo(x + w, top + 24); X.lineTo(x + w, base); X.closePath(); }
  X.fillStyle = PAINT.wood; X.fill(); X.clip();
  for (let i = 0; i < n; i++) {
    const x = x0 + i * pw, k = clamp(paint(i));
    for (let j = 0; j < 3; j++) line(x + 22 + j * 24, top + 40, x + 20 + j * 26, base - 10, 'rgba(150,90,40,.25)', 3); // wood grain
    if (k > 0) {
      const y = base - (h + 10) * k;
      X.fillStyle = lgrad(x, 0, x + pw, 0, [PAINT.blueD, PAINT.blue, '#9ee2ff', PAINT.blue]); X.fillRect(x, y, pw, base - y);
      if (k < 1) for (let d = 0; d < 3; d++) { const dx = x + 20 + d * 28, dl = 18 + 14 * Math.sin(d * 2.3 + i); ell(dx, y + dl * 0.5, 7, dl * 0.6, PAINT.blue, 0); } // wet edge drips
      withAlpha(0.35, () => line(x + 26, y + 10, x + 26, base - 12, '#ffffff', 6)); // wet sheen
    }
  }
  if (decals) decals();
  X.restore();
  X.save(); X.beginPath();
  for (let i = 0; i < n; i++) { const x = x0 + i * pw + 6, w = pw - 12; X.moveTo(x, base); X.lineTo(x, top + 24); X.lineTo(x + w / 2, top); X.lineTo(x + w, top + 24); X.lineTo(x + w, base); X.closePath(); }
  sty(null, 6); X.stroke(); X.restore();
}
// paint roller: grip at the origin, handle goes up, roller head on top (length L)
function ptRoller(L = 150, wet = PAINT.blue) {
  line(0, 0, 0, -L + 20, OL, 13); line(0, 0, 0, -L + 20, '#f3e6c8', 7);
  rr(-8, -22, 16, 42, 6, '#ff8a3a', 5);
  line(0, -L + 20, 34, -L + 20, OL, 9); line(0, -L + 20, 34, -L + 20, '#c8ccd6', 4);
  rr(-48, -L - 14, 96, 34, 14, wet, 6);
  withAlpha(0.5, () => line(-36, -L - 4, 30, -L - 4, '#ffffff', 5));
}
// paint brush: grip at origin, bristles at the top (tip at y = -L)
function ptBrush(L = 110, col = PAINT.red, s = 1) {
  X.save(); X.scale(s, s);
  rr(-7, -L * 0.55, 14, L * 0.6, 6, '#a86a3a', 5);
  rr(-12, -L * 0.72, 24, L * 0.2, 4, '#c8ccd6', 5);
  X.beginPath(); X.moveTo(-14, -L * 0.72); X.quadraticCurveTo(-16, -L, 0, -L - 6); X.quadraticCurveTo(16, -L, 14, -L * 0.72); X.closePath(); sty(col, 5); X.fill(); X.stroke();
  X.restore();
}
// paint bucket centred at origin (h ≈ 90): paint colour, optional handle swing
function ptBucket(col = PAINT.red, full = 1, w = 86, h = 90) {
  X.beginPath(); X.moveTo(-w / 2, -h / 2); X.lineTo(w / 2, -h / 2); X.lineTo(w * 0.4, h / 2); X.lineTo(-w * 0.4, h / 2); X.closePath();
  sty(lgrad(-w / 2, 0, w / 2, 0, ['#9aa4b4', '#e6ebf2', '#aab4c2']), 6); X.fill(); X.stroke();
  if (full > 0) { ell(0, -h / 2, w / 2 - 3, 11, col, 5); for (let i = 0; i < 3; i++) ell(-w * 0.3 + i * w * 0.3, -h / 2 + 12 + 8 * (i % 2), 7, 16, col, 0); }
  else ell(0, -h / 2, w / 2 - 3, 11, '#5a6270', 5);
  X.beginPath(); X.arc(0, -h / 2 + 6, w * 0.5, Math.PI * 1.05, Math.PI * 1.95); sty(null, 5); X.stroke();
  line(-w * 0.3, -h * 0.05, w * 0.3, -h * 0.05, 'rgba(255,255,255,.5)', 4);
}
// flying paint blob (r) — stretched along travel when rot is given
function ptBlob(r, col = PAINT.red) {
  ell(0, 0, r * 1.15, r * 0.9, col, 5);
  ell(-r * 0.35, -r * 0.3, r * 0.3, r * 0.18, 'rgba(255,255,255,.7)', 0, -0.5);
}
// splat decal (world space); k = grow 0..1, seed changes the shape
function ptSplat(x, y, r, col, k = 1, seed = 1, drip = 0) {
  if (k <= 0) return; const R = rng(seed * 97 + 13), s = E.back(clamp(k));
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); const n = 14;
  for (let i = 0; i <= n; i++) { const a = i / n * TAU, rr2 = r * (0.7 + R() * 0.45) * (i % 2 ? 0.8 : 1); X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.9); }
  X.closePath(); sty(col, 0); X.fill();
  for (let i = 0; i < 6; i++) { const a = R() * TAU, d = r * (1.15 + R() * 0.5); ell(Math.cos(a) * d, Math.sin(a) * d, r * (0.08 + R() * 0.12), r * (0.08 + R() * 0.1), col, 0); }
  if (drip > 0) for (let i = 0; i < 3; i++) { const dx = (i - 1) * r * 0.5, L = r * (0.6 + 0.6 * R()) * drip; rr(dx - r * 0.09, 0, r * 0.18, r * 0.6 + L, r * 0.09, col, 0); ell(dx, r * 0.6 + L, r * 0.13, r * 0.13, col, 0); }
  ell(-r * 0.25, -r * 0.25, r * 0.22, r * 0.12, 'rgba(255,255,255,.45)', 0, -0.5);
  X.restore();
}
// ground puddle (flat ellipse)
function ptPuddle(x, y, r, col, k = 1) { if (k <= 0) return; const s = E.o(clamp(k)); ell(x, y, r * s, r * 0.22 * s, col, 5); ell(x - r * 0.3 * s, y - r * 0.05, r * 0.25 * s, r * 0.05 * s, 'rgba(255,255,255,.55)', 0); }

// paint cannon on a little cart, centred at origin (h ≈ 200). dir: -1 muzzle left, +1 right (fractions flip it)
function ptCannon(dir, t, o = {}) {
  const sq = o.squash || 0;
  // cart + wheels (do not flip)
  rr(-120, 30, 240, 44, 14, '#8a4a2a', 6);
  for (const wx of [-80, 80]) { X.save(); X.translate(wx, 80); X.rotate((o.roll || 0)); circ(0, 0, 26, '#6a3a20', 6); for (let i = 0; i < 4; i++) { X.rotate(Math.PI / 4); line(-20, 0, 20, 0, '#c88a5a', 4); } circ(0, 0, 7, '#ffd23a', 4); X.restore(); }
  X.save(); X.scale(dir, 1); X.scale(1 + sq * 0.4, 1 - sq);
  // barrel: thick at the back (x>0), muzzle at x = -150
  poly([110, -40, 110, 40, -120, 36, -120, -36], lgrad(0, -40, 0, 40, ['#ff6a7a', '#e0203a', '#8a0a1e']), 7);
  poly([-120, -40, -175, -62, -175, 62, -120, 40], '#ffd23a', 7);  // flared muzzle
  ell(-176, 0, 16, 56, '#3a0a14', 6); ell(-174, 0, 8, 40, '#14030a', 0);
  for (const bx of [-40, 50]) rr(bx - 10, -44, 20, 88, 6, '#ffd23a', 5); // bands
  // loading hatch + paint gauge on the back
  rr(70, -72, 44, 34, 8, '#c8ccd6', 6);
  if (o.full) withAlpha(o.full, () => ell(92, -70, 14, 6, PAINT.red, 3));
  ell(-40, -18, 60, 8, 'rgba(255,255,255,.35)', 0);
  X.restore();
}
// paint stream (from a tipped bucket into the hatch)
function ptStream(x0, y0, x1, y1, t, col = PAINT.red, w = 16) {
  X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo(x0 + (x1 - x0) * 0.2, y0 + (y1 - y0) * 0.6, x1, y1);
  X.strokeStyle = OL; X.lineWidth = w + 10; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col; X.lineWidth = w; X.stroke();
  for (let i = 0; i < 3; i++) { const k = (t * 3 + i / 3) % 1; ell(lerp(x0, x1, k) + 6, lerp(y0, y1, k * k), 6, 9, col, 0); }
}
// spring antennae on a headband, drawn in character space (R units, before the face is fine)
function ptAntennae(R, t, t0, droop = 0) {
  rr(-R * 0.62, -R * 0.98, R * 1.24, R * 0.16, R * 0.08, PAINT.black, 4);
  for (const sgn of [-1, 1]) {
    const a = t - t0, wob = a > 0 ? Math.exp(-a * 3) * Math.sin(a * 22) * 0.4 : 0, dr = sgn === 1 ? droop : 0;
    X.save(); X.translate(sgn * R * 0.38, -R * 0.94); X.rotate(sgn * 0.35 + wob * sgn + dr * 1.6 * sgn);
    X.beginPath(); for (let i = 0; i <= 14; i++) { const y = -i / 14 * R * 0.75, x = Math.sin(i * 1.6) * R * 0.07; X.lineTo(x, y); }
    X.strokeStyle = OL; X.lineWidth = 7; X.stroke(); X.strokeStyle = '#444'; X.lineWidth = 3; X.stroke();
    circ(0, -R * 0.8, R * 0.13, PAINT.black, 4); ell(-R * 0.04, -R * 0.85, R * 0.04, R * 0.03, 'rgba(255,255,255,.7)', 0);
    X.restore();
  }
}
// ladybug dots in character space; n = how many are painted so far (fractional = growing)
const LADY_DOTS = [[-0.76, -0.42], [0.76, -0.42], [-0.66, 0.5], [0.66, 0.5], [0, -0.74], [0, 0.78]];
function ptLadyDots(R, n) {
  for (let i = 0; i < LADY_DOTS.length; i++) { const k = clamp(n - i); if (k <= 0) continue; const [x, y] = LADY_DOTS[i]; circ(x * R, y * R, R * 0.15 * E.back(k), PAINT.black, 0); ell(x * R - R * 0.04, y * R - R * 0.05, R * 0.04, R * 0.025, 'rgba(255,255,255,.5)', 0); }
}
// small can of black paint with a brush in it (world, bottom at y)
function ptCan(x, y, brush = true) {
  X.save(); X.translate(x, y);
  rr(-40, -64, 80, 64, 10, lgrad(-40, 0, 40, 0, ['#9aa4b4', '#e6ebf2', '#aab4c2']), 6);
  ell(0, -64, 38, 9, PAINT.black, 5); rr(-40, -44, 80, 24, 2, '#ffd23a', 4);
  for (let i = 0; i < 6; i++) circ(-26 + i * 10.5, -32, 3.5, PAINT.black, 0);
  X.restore();
}
