'use strict';
// ---------------------------------------------------------------------------
// acting.js — opt-in character acting layer (RIG.acting = true). Old episodes don't load it.
//   * irregular blinks (plus a blink on every expression change and on hard impacts)
//   * eyes dart to a new target with a small overshoot, and drift in tiny saccades when idle
//   * "takes": the body reacts when the expression changes (shock stretches up, anger squashes and
//     shakes, laughter bounces, sadness droops, confusion tilts the head)
//   * weight: leans against acceleration (starts / stops), leans into a run, stretches when fast
//     on the ground, shifts its weight when standing still
// Everything is still a pure function of t (it only samples base(t) at other times).
// ---------------------------------------------------------------------------
const ACT = { blink: true, eyes: true, takes: true, lean: true, idle: true, groundStretch: true };

function _actHash(a, b) { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }

// blink schedule per character (cached): irregular intervals, some double blinks, expression changes, impacts
function actBlinks(id, C) {
  if (C._blinks) return C._blinks;
  const seed = id === 'pip' ? 3 : 11, T = (typeof T_TOTAL !== 'undefined' ? T_TOTAL : window.T_TOTAL) || 120, out = [];
  let t = 0.6 + _actHash(seed, 0) * 1.2, i = 1;
  while (t < T + 1) { out.push(t); if (_actHash(seed, i * 3) < 0.22) out.push(t + 0.24); t += 1.8 + _actHash(seed, i) * 2.8; i++; }
  for (let j = 1; j < C.exprTL.length; j++) out.push(C.exprTL[j][0] + 0.02);
  for (const [ti, amt] of C.impacts) if (amt >= 0.25) out.push(ti + 0.01);
  out.sort((a, b) => a - b);
  return (C._blinks = out);
}
function actBlinkAt(id, C, t) {
  let v = 0; const L = actBlinks(id, C);
  for (const b of L) { if (b > t) break; const a = t - b; if (a < 0.15) v = Math.max(v, Math.sin(a / 0.15 * Math.PI)); }
  return v;
}
// raw look direction at time u (same formula as evalChar)
function actLook(C, R, u) {
  const s = C.base(u); if (!s || !s.look) return null;
  const ex = s.x + (s.faceX || 0) * R * 0.3, ey = s.y - R, dx = s.look[0] - ex, dy = s.look[1] - ey, L = Math.max(1, Math.hypot(dx, dy));
  return [clamp(dx / L * Math.min(1, L / 120), -1, 1), clamp(dy / L * Math.min(1, L / 120), -1, 1)];
}
// posture each expression settles into (sx/sy multipliers, head tilt, face offset)
const POSTURE = {
  sad: { sy: 0.95, sx: 1.03, rot: 0.05, fy: 0.12 }, confused: { rot: 0.14, fy: 0 }, evil: { rot: -0.05, fy: -0.04 },
  scared: { sy: 0.96, sx: 1.02, fy: 0.04 }, bored: { sy: 0.96, sx: 1.03, fy: 0.1, rot: 0.04 }, angry: { sy: 0.97, sx: 1.03, fy: 0.03 },
  determined: { rot: -0.04, fy: 0.02 }, excited: { sy: 1.03, sx: 0.98, fy: -0.06 }, touched: { rot: 0.08, fy: -0.04 },
};
// one-shot body reaction when an expression starts: returns { sx, sy, rot, fy } deltas
function actTake(name, a, side) {
  const a2 = a - 0.06, sp = a < 0.06 ? -0.35 * Math.sin(a / 0.06 * Math.PI / 2) : a2 < 0.07 ? lerp(-0.35, 1, E.sm(a2 / 0.07)) : Math.exp(-(a2 - 0.07) * 6.5) * Math.cos((a2 - 0.07) * 17);   // tiny anticipation, smooth pop, spring
  switch (name) {
    case 'shock': case 'scared': return { sy: 0.2 * sp, sx: -0.12 * sp, rot: 0, fy: -0.12 * sp };
    case 'angry': return { sy: -0.12 * sp, sx: 0.1 * sp, rot: a < 0.45 ? 0.035 * Math.sin(a * 70) : 0, fy: 0.05 * sp };
    case 'laugh': case 'joy': case 'happy': case 'excited': return { sy: 0.1 * sp, sx: -0.06 * sp, rot: 0, fy: -0.05 * sp };
    case 'sad': return { sy: -0.08 * sp, sx: 0.05 * sp, rot: 0, fy: 0.05 * sp };
    case 'confused': return { sy: 0.04 * sp, sx: 0, rot: 0.1 * sp * side, fy: 0 };
    case 'evil': case 'determined': case 'tongue': return { sy: -0.06 * sp, sx: 0.05 * sp, rot: 0, fy: 0 };
    default: return { sy: 0.05 * sp, sx: -0.03 * sp, rot: 0, fy: 0 };
  }
}
// smooth follow-through for the hands: velocity changes filtered through a half-sine kernel (0.25 s), so hands
// lag and settle instead of snapping a full hand-width in one frame on every hop landing (the base rig's drag
// is raw acceleration clamped to ±0.45 R)
const ACT_DRAG = { win: 0.25, n: 15, gx: 0.0006, gy: 0.00022, max: 0.32 };
function actDrag(C, t) {
  const { win, n, gx, gy, max } = ACT_DRAG, h = win / n, xs = [];
  for (let i = 0; i <= n + 1; i++) { const p = C.base(t - i * h); if (p.hidden) return null; xs.push(p); }
  let dx = 0, dy = 0;
  for (let i = 0; i < n; i++) {
    const v0x = (xs[i].x - xs[i + 1].x) / h, v1x = (xs[i + 1].x - xs[i + 2].x) / h, v0y = (xs[i].y - xs[i + 1].y) / h, v1y = (xs[i + 1].y - xs[i + 2].y) / h;
    const k = Math.sin(Math.PI * (i + 0.5) / n);
    dx += (v0x - v1x) * k; dy += (v0y - v1y) * k;
  }
  return [-max * Math.tanh(dx * gx / max), -max * Math.tanh(dy * gy / max)];
}
function actPass(id, t, b, C) {
  const R = b.R, side = (b.faceX || 0) < 0 ? -1 : 1;
  if (ACT.drag !== false) { const d = actDrag(C, t); if (d) b.drag = d; }
  // squash/stretch without one-frame pops: landing squash gets a 2–3 frame attack, the airborne stretch fades
  // in and out over ~0.06 s around take-off and landing
  if (ACT.soft !== false) {
    let q = 0; for (const [ti, amt] of C.impacts) { const a = t - ti; if (a >= 0 && a < 0.6) q += amt * (1 - Math.exp(-a * 55)) * Math.exp(-a * 9) * Math.cos(a * 24); }
    b.q = q;
    if (!b.noStretch) { let n = 0, m = 0; for (let i = -3; i <= 3; i++) { const p = C.base(t + i / 60); m++; if (p.air) n++; } b.st = Math.min(0.16, clamp(Math.hypot(b.vx || 0, b.vy || 0) / 5200, 0, 0.3) * E.sm(n / m)); const p0 = C.base(t - 0.04), p1 = C.base(t + 0.04); b.dir = Math.atan2(p1.y - p0.y, p1.x - p0.x); }
  }
  if (ACT.blink) b.blink = actBlinkAt(id, C, t);
  // eyes: ease toward the target with an overshoot; small idle saccades
  if (ACT.eyes && b.look && !b.noLookLag) {
    const s0 = actLook(C, R, t), s1 = actLook(C, R, t - 0.05), s2 = actLook(C, R, t - 0.1);
    if (s0 && s1 && s2) {
      const ox = (s0[0] - s2[0]) * 0.25, oy = (s0[1] - s2[1]) * 0.25;
      b.lx = clamp(s0[0] * 0.6 + s1[0] * 0.4 + ox, -1, 1); b.ly = clamp(s0[1] * 0.6 + s1[1] * 0.4 + oy, -1, 1);
    }
    const seed = id === 'pip' ? 5 : 9, k = Math.floor(t / 0.85 + seed * 0.37), f = (t / 0.85 + seed * 0.37) - k, e = E.sm(clamp(f / 0.12));
    const j0 = [(_actHash(seed, k - 1) - 0.5) * 0.22, (_actHash(seed + 1, k - 1) - 0.5) * 0.16], j1 = [(_actHash(seed, k) - 0.5) * 0.22, (_actHash(seed + 1, k) - 0.5) * 0.16];
    b.lx = clamp((b.lx || 0) + lerp(j0[0], j1[0], e), -1, 1); b.ly = clamp((b.ly || 0) + lerp(j0[1], j1[1], e), -1, 1);
  }
  let sx = 1, sy = 1, rot = 0, fy = 0;
  // takes + postures
  if (ACT.takes && !b.noTake) {
    const tl = C.exprTL; let i = 0; for (let j = 0; j < tl.length; j++) if (t >= tl[j][0]) i = j;
    const cur = tl[i][1], prev = i > 0 ? tl[i - 1][1] : cur, k = i > 0 ? E.sm(clamp((t - tl[i][0]) / 0.25)) : 1;
    const pc = POSTURE[cur] || {}, pp = POSTURE[prev] || {};
    sx *= lerp(pp.sx || 1, pc.sx || 1, k); sy *= lerp(pp.sy || 1, pc.sy || 1, k); rot += lerp(pp.rot || 0, pc.rot || 0, k) * side; fy += lerp(pp.fy || 0, pc.fy || 0, k);
    if (i > 0) { const a = t - tl[i][0]; if (a < 0.8) { const d = actTake(cur, a, side); sx *= 1 + d.sx; sy *= 1 + d.sy; rot += d.rot; fy += d.fy; } }
    if ((cur === 'laugh' || cur === 'joy') && !b.air) { const w = Math.abs(Math.sin(t * 11)); sy *= 1 + 0.05 * w; sx *= 1 - 0.03 * w; }
  }
  // weight: lean against acceleration, into the run; stretch when fast on the ground
  const spd = Math.hypot(b.vx || 0, b.vy || 0);
  if (ACT.lean && !b.noLean) {
    const p0 = C.base(t - 0.14), p1 = C.base(t - 0.1), ax = ((b.vx || 0) - (p1.x - p0.x) / 0.04) / 0.12;
    rot += clamp(-ax * 0.000016, -0.16, 0.16) + clamp((b.vx || 0) * 0.00005, -0.1, 0.1) * (b.air ? 0.4 : 1);
  }
  if (ACT.groundStretch && !b.air && !b.noStretch && spd > 900) { b.st = Math.max(b.st || 0, clamp((spd - 900) / 9000, 0, 0.14)); b.dir = Math.atan2(b.vy || 0, b.vx || 0); }
  // idle: slow weight shift when standing still
  if (ACT.idle && !b.air && spd < 15) {
    const q = C.base(t - 0.6); if (q && Math.hypot(q.x - b.x, q.y - b.y) < 2) { rot += 0.022 * Math.sin(t * 1.25 + (id === 'pip' ? 0 : 2)); fy += 0.02 * Math.sin(t * 0.9 + 1); }
  }
  b.sx = (b.sx || 1) * sx; b.sy = (b.sy || 1) * sy; b.rot = (b.rot || 0) + rot; b.faceY = (b.faceY || 0) + fy;
}
