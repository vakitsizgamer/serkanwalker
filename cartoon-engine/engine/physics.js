'use strict';
// ---------------------------------------------------------------------------
// physics.js — deterministic cartoon physics, precomputed once so every frame is a pure lookup.
//
//   const SIM = simBodies({ ground: LANE, walls: [0, 4000], T: T_END, bodies: [
//     { id: 'ball', x: 900, y: 1500, r: 40, e: 0.6, mu: 0.4, t0: 3.2, kicks: [[3.2, 900, -1400]] },
//     { id: 'crate', x: 1500, y: 1520, r: 80, mass: 4 } ] });
//   SIM.at('ball', t) → { x, y, rot, sq, vx, vy, active }     sq = impact squash 0..0.4 (springy)
//   SIM.events → [{ t, type: 'bounce' | 'hit', id, other, v }]  (cue sounds / impacts from these)
//   Bodies wait at their start position until t0 (or the first kick). Circles collide with each other
//   (restitution e, mass), bounce on the ground with friction mu and roll (rot = distance / r).
//
//   const DOM = dominoChain({ x0: 900, n: 12, gap: 70, h: 150, t0: 4, dir: 1 });
//   DOM.at(i, t) → { x, angle, falling }   (pivot on the ground; angle 0 = upright, ±π/2 = flat)
//   DOM.hits → times each domino strikes the next (chain speeds up), DOM.end → last one lands
// ---------------------------------------------------------------------------
function simBodies(o) {
  const g = o.g != null ? o.g : 2800, ground = o.ground, walls = o.walls || null, dt = 1 / 240, T = o.T || 60;
  const B = o.bodies.map(b => Object.assign({ vx: 0, vy: 0, e: 0.55, mu: 0.5, mass: 1, t0: 0, kicks: [], rot: 0, sq: 0, sqv: 0, fixed: false }, b, { kicks: (b.kicks || []).slice().sort((p, q) => p[0] - q[0]) }));
  for (const b of B) { b.ki = 0; b.on = b.kicks.length ? Math.min(b.t0, b.kicks[0][0]) : b.t0; b.wake = b.kicks.length ? b.kicks[0][0] : b.t0; }
  const n = Math.ceil(T / dt) + 2, rec = {}; for (const b of B) rec[b.id] = new Float32Array(n * 6);
  const events = [];
  for (let s = 0; s < n; s++) {
    const t = s * dt;
    for (const b of B) {
      while (b.ki < b.kicks.length && b.kicks[b.ki][0] <= t) { const k = b.kicks[b.ki++]; b.vx = k[1]; b.vy = k[2]; if (k[3] != null) b.y = k[3]; }
      if (b.fixed || t < b.wake) continue;
      b.vy += g * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (ground != null && b.y + b.r > ground) {
        b.y = ground - b.r;
        if (b.vy > 0) { if (b.vy > 160) { events.push({ t, type: 'bounce', id: b.id, v: b.vy }); b.sqv += Math.min(0.4, b.vy / 4000) * 12; } b.vy = b.vy > 160 ? -b.vy * b.e : 0; b.vx *= 1 - b.mu * (b.vy === 0 ? 3 * dt : 0.15); }
      }
      if (walls) for (const [wx, sgn] of [[walls[0], 1], [walls[1], -1]]) if ((b.x - wx) * sgn < b.r) { b.x = wx + sgn * b.r; if (b.vx * sgn < 0) { events.push({ t, type: 'bounce', id: b.id, v: Math.abs(b.vx) }); b.vx = -b.vx * b.e; } }
      b.rot += b.vx * dt / b.r;
    }
    // circle–circle collisions (impulse with restitution, positional correction)
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], c = B[j]; if (t < a.on || t < c.on) continue;
      const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy), m = a.r + c.r; if (d >= m || d < 1e-6) continue;
      const nx = dx / d, ny = dy / d, ia = a.fixed ? 0 : 1 / a.mass, ic = c.fixed ? 0 : 1 / c.mass; if (ia + ic === 0) continue;
      const pen = m - d; a.x -= nx * pen * ia / (ia + ic); a.y -= ny * pen * ia / (ia + ic); c.x += nx * pen * ic / (ia + ic); c.y += ny * pen * ic / (ia + ic);
      const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny; if (rv >= 0) continue;
      const e = Math.min(a.e, c.e), jimp = -(1 + e) * rv / (ia + ic);
      a.vx -= jimp * nx * ia; a.vy -= jimp * ny * ia; c.vx += jimp * nx * ic; c.vy += jimp * ny * ic;
      if (t < a.wake) a.wake = t; if (t < c.wake) c.wake = t;
      if (-rv > 120) { events.push({ t, type: 'hit', id: a.id, other: c.id, v: -rv }); a.sqv += Math.min(0.3, -rv / 5000) * 12; c.sqv += Math.min(0.3, -rv / 5000) * 12; }
    }
    for (const b of B) {             // squash spring
      b.sqv += (-b.sq * 420 - b.sqv * 14) * dt; b.sq += b.sqv * dt;
      const r = rec[b.id], q = s * 6; r[q] = b.x; r[q + 1] = b.y; r[q + 2] = b.rot; r[q + 3] = b.sq; r[q + 4] = b.vx; r[q + 5] = b.vy;
    }
  }
  return {
    events: events.filter((e, i) => !events.slice(Math.max(0, i - 8), i).some(p => p.id === e.id && p.type === e.type && e.t - p.t < 0.06)),
    at(id, t) { const r = rec[id], f = clamp(t / dt, 0, n - 2), i = Math.floor(f), k = f - i, q = i * 6, w = q + 6;
      const L = j => r[q + j] + (r[w + j] - r[q + j]) * k; const b = B.find(z => z.id === id);
      return { x: L(0), y: L(1), rot: L(2), sq: clamp(L(3), -0.3, 0.4), vx: L(4), vy: L(5), active: t >= b.on }; },
  };
}

function dominoChain(o) {
  const n = o.n, gap = o.gap, h = o.h, dir = o.dir || 1, T0 = o.fall || 0.42, speed = o.speedup || 0.965;
  const thHit = Math.asin(clamp(gap / h, 0, 1)), thMax = Math.PI / 2;
  const start = [o.t0], dur = [];
  for (let i = 0; i < n; i++) { dur.push(T0 * Math.pow(speed, i)); if (i < n - 1) start.push(start[i] + dur[i] * Math.sqrt(thHit / thMax)); }
  const hits = start.slice(1);
  const rest = i => i < n - 1 ? Math.min(thMax, thHit + (o.lean != null ? o.lean : 0.3)) : thMax;   // each leans on the next, the last lies flat
  return {
    n, hits, start, dur, end: start[n - 1] + dur[n - 1],
    at(i, t) {
      const x = o.x0 + i * gap * dir, a = t - start[i];
      if (a <= 0) return { x, angle: 0, falling: false };
      const th = Math.min(rest(i), thMax * Math.pow(a / dur[i], 2));
      const bounce = a > dur[i] ? 0.05 * Math.exp(-(a - dur[i]) * 10) * Math.sin((a - dur[i]) * 40) : 0;
      return { x, angle: dir * (th - bounce), falling: a < dur[i] };
    },
  };
}
