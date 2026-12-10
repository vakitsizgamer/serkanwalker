'use strict';
// ---------------------------------------------------------------------------
// lighting.js — opt-in light and depth helpers (load after camera.js).
//   softShadow(x, y, w, a)       two-layer contact shadow: wide soft penumbra + tight dark core
//   lightPass(x, y, r, col, a)   warm/cool light pool in world space ('soft-light' blend)
//   rimGlow(x, y, r, col, a)     thin coloured rim on a character's lit side (call after drawing it)
//   vignette(a)                  screen-space edge darkening, stronger than grade()'s
// ---------------------------------------------------------------------------
function softShadow(x, y, w, a = 1, lift = 0) {
  const k = clamp(1 - lift / 900), ww = w * (0.6 + 0.4 * k);
  X.save();
  X.globalAlpha = 0.18 * a * k; X.beginPath(); X.ellipse(x, y + 4, ww * 1.25, ww * 0.2, 0, 0, TAU); X.fillStyle = '#1a0a18'; X.fill();
  X.globalAlpha = 0.32 * a * k; X.beginPath(); X.ellipse(x, y + 3, ww * 0.7, ww * 0.1, 0, 0, TAU); X.fill();
  X.restore();
}
function lightPass(x, y, r, col = '255,220,150', a = 0.5) {
  X.save(); X.globalCompositeOperation = 'soft-light';
  const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
  X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2); X.restore();
}
function rimGlow(x, y, r, col = '255,240,200', a = 0.6, ang = -0.8) {
  X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.arc(x, y, r * 0.97, ang - 0.9, ang + 0.9);
  X.strokeStyle = `rgba(${col},${a})`; X.lineWidth = r * 0.06; X.stroke(); X.restore();
}
function vignette(a = 0.35) {
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  const g = X.createRadialGradient(W / 2, H * 0.52, H * 0.22, W / 2, H * 0.52, H * 0.72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(20,6,26,${a})`);
  X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
}
