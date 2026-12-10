'use strict';
// ---------------------------------------------------------------------------
// camera.js — cinematic camera: world→screen transform, shake, handheld drift,
// whip-pan motion smear, iris, grading. Story supplies cam(t) → {x,y,z,r}.
// ---------------------------------------------------------------------------
const SHAKES = []; // [t, amp(px), dur]
function addShake(t, amp, dur = 0.45, ang) { SHAKES.push(ang == null ? [t, amp, dur] : [t, amp, dur, ang]); }   // ang: directional shake (radians, the hit's direction)
// zoom kick on a big hit: camPunch(t, 0.08) → frame jumps 8 % closer and springs back
const PUNCHES = [];
function camPunch(t, amt = 0.07, dur = 0.35) { PUNCHES.push([t, amt, dur]); }
function punchAt(t) { let z = 1; for (const [t0, amt, dur] of PUNCHES) { const a = t - t0; if (a >= 0 && a < dur) z *= 1 + amt * Math.exp(-a / dur * 4) * Math.cos(a / dur * 3); } return z; }
function shakeAt(t) {
  let dx = 0, dy = 0, dr = 0;
  for (const [t0, amp, dur, ang] of SHAKES) { const a = t - t0; if (a > 0 && a < dur) { const k = Math.pow(1 - a / dur, 2) * amp;
    if (ang == null) { dx += Math.sin(a * 83) * k; dy += Math.cos(a * 67) * k; dr += Math.sin(a * 51) * k * 0.0006; }
    else { const v = Math.sin(a * 60) * k * 1.3, q = Math.sin(a * 97) * k * 0.25; dx += Math.cos(ang) * v - Math.sin(ang) * q; dy += Math.sin(ang) * v + Math.cos(ang) * q; dr += Math.sin(a * 51) * k * 0.0004; } } }
  // gentle handheld drift
  dx += noise1(t * 0.6) * 5; dy += noise1(t * 0.5 + 40) * 5;
  return { dx, dy, dr };
}
// Follow helper: lagged average of a target function (pure: samples the past)
function follow(fn, t, lag = 0.25, n = 8) { let sx = 0, sy = 0; for (let i = 0; i < n; i++) { const p = fn(t - lag * i / n); sx += p[0]; sy += p[1]; } return [sx / n, sy / n]; }

function applyCam(c, t) {
  const s = shakeAt(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.translate(W / 2 + s.dx, H / 2 + s.dy); X.rotate((c.r || 0) + s.dr); const z = PUNCHES.length ? c.z * punchAt(t) : c.z; X.scale(z, z); X.translate(-c.x, -c.y);
}
// directional smear of the current frame (whip pans / fast moves)
let _smear = null;
function smear(dx, dy, n = 6) {
  if (Math.abs(dx) + Math.abs(dy) < 1) return;
  if (!_smear) { _smear = document.createElement('canvas'); _smear.width = W; _smear.height = H; }
  const sc = _smear.getContext('2d'); sc.clearRect(0, 0, W, H); sc.drawImage(X.canvas, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 1; i <= n; i++) { X.globalAlpha = 0.5 / (i * 0.6 + 0.4); X.drawImage(_smear, dx * i / n, dy * i / n); X.globalAlpha = 0.5 / (i * 0.6 + 0.4); X.drawImage(_smear, -dx * i / n * 0.3, -dy * i / n * 0.3); }
  X.restore();
}
function iris(cx, cy, r) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(0, 0, W, H); X.arc(cx, cy, Math.max(0, r), 0, TAU, true); X.fillStyle = '#0a0508'; X.fill('evenodd'); X.restore(); }
function flash(a, col = '255,255,255') { if (a <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(${col},${clamp(a)})`; X.fillRect(0, 0, W, H); X.restore(); }
function grade(t, slowmo = 0) {
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  const g = X.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(30,10,40,${0.28 + slowmo * 0.25})`);
  X.fillStyle = g; X.fillRect(0, 0, W, H);
  if (slowmo > 0) { X.fillStyle = `rgba(60,120,200,${0.12 * slowmo})`; X.fillRect(0, 0, W, H); }
  X.fillStyle = 'rgba(255,200,120,.05)'; X.fillRect(0, 0, W, H);
  X.restore();
}
// world → screen point for a camera (for screen-space effects anchored to world)
function toScreen(c, wx, wy) { return [(wx - c.x) * c.z + W / 2, (wy - c.y) * c.z + H / 2]; }

// Motion blur: average n sub-frames inside the shutter window, never across a hard cut.
let _acc = null;
function renderBlurred(drawAt, t, cuts, n = 3, shutter = 0.5 / FPS) {
  const half = shutter / 2;
  const crosses = cuts.some(c => c > t - half - 1e-6 && c <= t + half + 1e-6);
  if (n <= 1 || crosses) { drawAt(t); return; }
  if (!_acc) { _acc = document.createElement('canvas'); _acc.width = W; _acc.height = H; }
  const ac = _acc.getContext('2d');
  for (let i = 0; i < n; i++) {
    const ts = t - half + shutter * (i + 0.5) / n;
    drawAt(ts);
    ac.globalAlpha = 1 / (i + 1); ac.drawImage(X.canvas, 0, 0);
  }
  ac.globalAlpha = 1; X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.drawImage(_acc, 0, 0);
}
