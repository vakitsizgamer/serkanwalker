'use strict';
// ---------------------------------------------------------------------------
// timing.js — comic timing on top of the pure-time engine (opt-in).
//   hitStop(t, d, catchup)  freeze the picture for d s at an impact, then catch up over d·catchup s,
//                           so everything after the window (and the sound) stays in sync.
//   impactFrame(t, x, y)    1–2 frames of graphic punch at a world point (white burst + radial lines).
//   warpTime(t)             story time for frame time t → use in renderFrame:
//                           renderBlurred(tt => drawScene(warpTime(tt)), t, CUTS, n)
// ---------------------------------------------------------------------------
const HITSTOPS = [], IMPACT_FRAMES = [];
function hitStop(t, d = 0.08, catchup = 3) { HITSTOPS.push([t, d, catchup]); }
function warpTime(t) {
  for (const [t0, d, c] of HITSTOPS) {
    const t1 = t0 + d, t2 = t1 + d * c;
    if (t >= t0 && t < t1) return t0;
    if (t >= t1 && t < t2) return t0 + (t - t1) * (t2 - t0) / (t2 - t1);
  }
  return t;
}
function impactFrame(t, x, y, o = {}) { IMPACT_FRAMES.push({ t, x, y, r: o.r || 260, col: o.col || '#ffffff', d: o.d || 2 / 60 }); }
// draw in world space after the scene (inside the camera transform); t = frame time (not warped)
function drawImpactFrames(t) {
  for (const f of IMPACT_FRAMES) {
    const a = t - f.t; if (a < 0 || a >= f.d + 0.12) continue;
    const k = a / (f.d + 0.12), hard = a < f.d;
    X.save(); X.globalAlpha = hard ? 1 : 1 - k;
    if (hard) { X.beginPath(); for (let i = 0; i < 16; i++) { const ang = i / 16 * TAU, rr2 = i % 2 ? f.r * 0.45 : f.r; X.lineTo(f.x + Math.cos(ang) * rr2, f.y + Math.sin(ang) * rr2); } X.closePath(); X.fillStyle = f.col; X.fill(); X.lineWidth = 8; X.strokeStyle = OL; X.stroke(); }
    for (let i = 0; i < 14; i++) { const ang = i / 14 * TAU + 0.2, r0 = f.r * (0.8 + k * 0.8), r1 = r0 + f.r * 0.9; line(f.x + Math.cos(ang) * r0, f.y + Math.sin(ang) * r0, f.x + Math.cos(ang) * r1, f.y + Math.sin(ang) * r1, '#ffffff', 10 * (1 - k) + 2); }
    X.restore();
  }
}
