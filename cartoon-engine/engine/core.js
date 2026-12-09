'use strict';
// ---------------------------------------------------------------------------
// core.js — math, easing, keyframes and drawing primitives shared by the engine
// ---------------------------------------------------------------------------
const W = (typeof window !== 'undefined' && window.FRAME_W) || 1080, H = (typeof window !== 'undefined' && window.FRAME_H) || 1920, FPS = 60; // FRAME_W/H: set before core.js for 16:9 (1920x1080)
// all motion is a function of time, so FPS only sets sampling density
const OL = '#2a1420';            // universal outline colour
let X = null;                     // active 2D context
function setCtx(c) { X = c; }

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const TAU = Math.PI * 2;

const E = {
  lin: k => k,
  sm: k => k * k * (3 - 2 * k),
  io: k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  o: k => 1 - Math.pow(1 - k, 3),
  o2: k => 1 - (1 - k) * (1 - k),
  i: k => k * k * k,
  i2: k => k * k,
  back: k => { const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  backIn: k => { const c = 1.70158; return (c + 1) * k * k * k - c * k * k; },
  elas: k => (k <= 0 ? 0 : k >= 1 ? 1 : Math.pow(2, -10 * k) * Math.sin((k * 10 - 0.75) * 2.0944) + 1),
};

// Keyframes: [[t, value, ease?], ...]; value may be number or array. Equal times = hard cut.
function kf(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t < keys[i][0]) {
      const [t0, v0] = keys[i - 1], [t1, v1, e] = keys[i];
      const f = (typeof e === 'function' ? e : E[e || 'sm'])((t - t0) / (t1 - t0));
      return Array.isArray(v0) ? v0.map((v, j) => lerp(v, v1[j], f)) : lerp(v0, v1, f);
    }
  }
  return keys[keys.length - 1][1];
}
// Discrete timeline: [[t, value], ...] → value of last key with key.t <= t
function step(t, keys) { let v = keys[0][1]; for (const k of keys) if (t >= k[0]) v = k[1]; return v; }

// Parabolic arc from p0 to p1 with apex height h above the straight line
function arc(t, t0, t1, x0, y0, x1, y1, h, ex = 'lin') {
  const k = seg(t, t0, t1), kx = E[ex](k);
  return { x: lerp(x0, x1, kx), y: lerp(y0, y1, k) - 4 * h * k * (1 - k), k };
}
// Hopping locomotion. Returns position and whether airborne.
function hops(t, s) {
  const k = seg(t, s.t0, s.t1), u = (k * s.n) % 1;
  const air = k > 0 && k < 1 && u > 0.04 && u < 0.96;
  return { x: lerp(s.x0, s.x1, (s.e ? E[s.e] : E.lin)(k)), y: lerp(s.y0, s.y1, k) - s.h * 4 * u * (1 - u), air, u };
}
function hopLandings(s, amt = 0.22) { const r = []; for (let i = 1; i <= s.n; i++) r.push([s.t0 + (i / s.n) * (s.t1 - s.t0), amt]); return r; }

function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647, (s - 1) / 2147483646); }
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const noise1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; };

// --------------------------- drawing primitives ---------------------------
function sty(fill, lw = 7, stroke = OL) { if (fill) X.fillStyle = fill; X.lineWidth = lw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.lineCap = 'round'; }
function ell(x, y, rx, ry, fill, lw = 7, rot = 0, stroke = OL) {
  X.beginPath(); X.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU);
  sty(fill, lw, stroke); if (fill) X.fill(); if (lw) X.stroke();
}
function circ(x, y, r, fill, lw = 7, stroke = OL) { ell(x, y, r, r, fill, lw, 0, stroke); }
function poly(p, fill, lw = 7, close = true, stroke = OL) {
  X.beginPath(); X.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) X.lineTo(p[i], p[i + 1]);
  if (close) X.closePath(); sty(fill, lw, stroke); if (fill) X.fill(); if (lw) X.stroke();
}
function rr(x, y, w, h, r, fill, lw = 7, stroke = OL) { X.beginPath(); X.roundRect(x, y, w, h, r); sty(fill, lw, stroke); if (fill) X.fill(); if (lw) X.stroke(); }
function line(x1, y1, x2, y2, col = OL, lw = 7) { X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.strokeStyle = col; X.lineWidth = lw; X.lineCap = 'round'; X.stroke(); }
function lgrad(x0, y0, x1, y1, cols) { const g = X.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => g.addColorStop(Array.isArray(c) ? c[0] : i / (cols.length - 1), Array.isArray(c) ? c[1] : c)); return g; }
function rgrad(x, y, r, cols, ox = -0.35, oy = -0.4) {
  const g = X.createRadialGradient(x + r * ox, y + r * oy, r * 0.05, x, y, r);
  cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); return g;
}
function withAlpha(a, fn) { if (a <= 0) return; X.save(); X.globalAlpha *= clamp(a); fn(); X.restore(); }
function star(x, y, r, fill, lw = 4, rot = 0, pts = 5, inner = 0.45) {
  const p = []; for (let i = 0; i < pts * 2; i++) { const a = rot - Math.PI / 2 + i * Math.PI / pts, rr2 = i % 2 ? r * inner : r; p.push(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
  poly(p, fill, lw);
}
function heart(x, y, s, fill) {
  X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, 12);
  X.bezierCurveTo(-30, -8, -18, -34, 0, -18); X.bezierCurveTo(18, -34, 30, -8, 0, 12); sty(fill, 4); X.fill(); X.stroke(); X.restore();
}
