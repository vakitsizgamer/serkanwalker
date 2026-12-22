'use strict';
// ---------------------------------------------------------------------------
// contact.js — opt-in contact-aware boxes (episode 26+): grip, carry, place, release, stack, topple.
// Old episodes never load this file. Everything is precomputed once (deterministic, 240 Hz), frames only look up.
//
//   const BX = boxWorld({ ground: LANE, T: T_END, boxes: [{ id, x, y, w, h, col, mat }],   // x = centre, y = BOTTOM
//     heads: [{ who: 'grim', t0, t1 }],              // characters' heads act as round supports / obstacles
//     wobble: [[t0, t1]],                            // cartoon tension: unstable boxes wobble instead of falling
//     script: [
//       { t, id, take: 'pip' },                      // both hands: the box sits between the hands (hands drawn over it)
//       { t, id, take: 'grim', hand: 0, grip: [-40, 0] },   // one hand: box centre = hand + grip (world px)
//       { t, id, put: true, v: [vx, vy] },           // release (v = extra throw): keeps the hand's velocity, gravity takes over
//       { t, ids: [...], topple: 1, w0: 1.5 },       // rigid column pivots about its leading bottom edge, then breaks up
//       { t, id, launch: [x, y, vx, vy, w] },        // throw a box (from off-screen, e.g. a rebound)
//     ] });
//   List boxes bottom-up: a box resting on a held or moving box is carried with it (slow drag = friction).
//   BX.at(id, t) → { x, y (centre), rot, w, h, mode: 'rest'|'fly'|'held'|'col', by, wob }
//   BX.events → [{ t, id, type: 'land'|'hit'|'take'|'put'|'topple', v, on }]   (cue sounds from these)
//   BX.hold(who, s, t, id) → wraps the state's hold() so a held box is drawn inside the rig, under the hands (visible grip)
//   BX.draw(t, filter) → draws the loose boxes; window.CONTACT_ISSUES → grip/release gaps for render/qa.js
// Materials: MAT.card (cardboard, low bounce), MAT.wood, MAT.rubber, MAT.ice (low friction).
// ---------------------------------------------------------------------------
const MAT = { card: { e: 0.2, mu: 0.75 }, wood: { e: 0.12, mu: 0.6 }, rubber: { e: 0.6, mu: 0.8 }, ice: { e: 0.1, mu: 0.04 } };
const CONTACT_ISSUES = []; window.CONTACT_ISSUES = CONTACT_ISSUES;

function boxWorld(o) {
  const g = o.g || (typeof PHYS !== 'undefined' ? PHYS.g : 3000), ground = o.ground, dt = 1 / 240, T = o.T || 60;
  const B = o.boxes.map(b => Object.assign({ mat: 'card', col: '#ff8a3d' }, b, { x: b.x, y: b.y - b.h / 2, vx: 0, vy: 0, rot: 0, w_: 0, mode: 'rest', by: null, sup: null, wob: 0, wobv: 0 }));
  const byId = {}; for (const b of B) byId[b.id] = b;
  const script = o.script.slice().sort((a, b) => a.t - b.t); let si = 0;
  const heads = o.heads || [], wobble = o.wobble || [];
  const n = Math.ceil(T / dt) + 2, rec = {}; for (const b of B) rec[b.id] = { f: new Float32Array(n * 6), by: [] };
  const events = [], groups = [];
  const ext = b => { const c = Math.abs(Math.cos(b.rot)), s = Math.abs(Math.sin(b.rot)); return [c * b.w / 2 + s * b.h / 2, s * b.w / 2 + c * b.h / 2]; };
  const handsAt = (who, t, hand) => hand == null ? (() => { const a = handWorld(who, t, 0), c = handWorld(who, t, 1); return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; })() : handWorld(who, t, hand);
  const headAt = (h, t) => { const s = evalChar(h.who, t); return s.hidden ? null : { x: s.x, y: s.y - s.R * (s.sy || 1), r: s.R }; };
  const inWobble = t => wobble.some(([a, b]) => t >= a && t <= b);
  for (let k = 0; k < n; k++) {
    const t = k * dt;
    while (si < script.length && script[si].t <= t + 1e-9) {
      const e = script[si++], b = e.id && byId[e.id];
      if (e.take) { const hp = handsAt(e.take, e.t, e.hand), gp = e.grip || [0, 0], gap = Math.hypot(hp[0] + gp[0] - b.x, hp[1] + gp[1] - b.y);
        if (gap > 30) CONTACT_ISSUES.push({ check: 'grip-gap', who: e.id, t: e.t, detail: `${e.take} grips ${e.id} from ${gap.toFixed(0)} px` });
        const r0 = ((b.rot + Math.PI) % TAU + TAU) % TAU - Math.PI; Object.assign(b, { mode: 'held', by: e.take, hand: e.hand, grip: gp, t0: e.t, from: [b.x, b.y, r0], hrot: e.keepRot === false ? 0 : Math.round(r0 / (Math.PI / 2)) * Math.PI / 2, sup: null }); events.push({ t: e.t, id: e.id, type: 'take' }); }
      if (e.put) { b.mode = 'fly'; b.w_ = e.spin || 0; if (e.v) { b.vx += e.v[0]; b.vy += e.v[1]; } events.push({ t: e.t, id: e.id, type: 'put' }); b.putT = e.t; }
      if (e.launch) { const [x, y, vx, vy, w] = e.launch; Object.assign(b, { x, y, vx, vy, w_: w || 0, mode: 'fly', sup: null }); }
      if (e.topple) { const ids = e.ids.map(i => byId[i]), base = ids[0], dir = e.topple, px = base.x + dir * base.w / 2, py = base.y + base.h / 2;
        for (const q of ids) Object.assign(q, { mode: 'col', rel: [q.x - px, q.y - py], sup: null });
        groups.push({ ids, px, py, th: 0, om: (e.w0 || 1) * dir, dir, drop: e.drop || 0, t0: e.t, L: ids.reduce((a, q) => a + q.h, 0) }); events.push({ t: e.t, id: base.id, type: 'topple' }); }
    }
    // rigid columns: pivot about the leading bottom edge (rod: θ'' = 3g/2L sin θ), then break into flying boxes
    for (const G of groups) { if (G.done) continue;
      G.om += G.dir * (3 * g / (2 * G.L)) * Math.sin(Math.abs(G.th)) * dt; G.th += G.om * dt;
      const fall = Math.min(G.drop, 0.5 * g * (t - G.t0) ** 2), py = G.py + fall, c = Math.cos(G.th), s = Math.sin(G.th);
      let hit = Math.abs(G.th) > 1.35;
      for (const q of G.ids) { const [rx, ry] = q.rel; q.x = G.px + rx * c - ry * s; q.y = py + rx * s + ry * c; q.rot = G.th;
        for (const h of heads) { if (t < h.t0 || t > h.t1) continue; const H = headAt(h, t); if (H && Math.hypot(q.x - H.x, q.y - H.y) < H.r + Math.min(q.w, q.h) / 2) hit = true; } }
      if (hit) { G.done = true; for (const q of G.ids) { const rx = q.x - G.px, ry = q.y - py; Object.assign(q, { mode: 'fly', vx: -G.om * ry, vy: G.om * rx, w_: G.om * 0.6 }); } }
    }
    for (const b of B) {
      if (b.mode === 'held') { const hp = handsAt(b.by, t, b.hand), k2 = Math.min(1, (t - b.t0) / 0.08), tx = hp[0] + b.grip[0], ty = hp[1] + b.grip[1];
        const nx = k2 < 1 ? lerp(b.from[0], tx, k2) : tx, ny = k2 < 1 ? lerp(b.from[1], ty, k2) : ty;
        b.vx = (nx - b.x) / dt; b.vy = (ny - b.y) / dt; b.vs = (b.vs || 0) * 0.92 + Math.hypot(b.vx, b.vy) * 0.08; b.dx = nx - b.x; b.x = nx; b.y = ny; b.rot = lerp(b.from[2], b.hrot, k2); continue; }
      if (b.mode === 'rest') {
        const [ex, ey] = ext(b), bot = b.y + ey; let lo = 1e9, hi = -1e9, any = false, onHead = null;
        if (Math.abs(bot - ground) < 2) { b.wob *= 0.98; continue; }
        let best = null, bo = 0;
        for (const r of B) { if (r === b || (r.mode !== 'rest' && r.mode !== 'held') || (r.mode === 'held' && r.vs > (o.slip || 450))) continue;   // a fast yank slides out (inertia); a slow drag carries (friction)
 const [rx, ry] = ext(r), top = r.y - ry;
          if (Math.abs(bot - top) < (r.mode === 'held' ? 10 : 4)) { const l = Math.max(b.x - ex, r.x - rx), h = Math.min(b.x + ex, r.x + rx); if (h - l > 4) { any = true; lo = Math.min(lo, l); hi = Math.max(hi, h); if (h - l > bo) { bo = h - l; best = r; } } } }
        if (best && best.dx) { b.x += best.dx; lo += best.dx; hi += best.dx; } if (best) b.y = best.y - ext(best)[1] - ey; b.dx = best ? best.dx || 0 : 0;
        for (const h of heads) { if (t < h.t0 || t > h.t1) continue; const H = headAt(h, t); if (H && (b.sup && b.sup.who === h.who ? Math.abs(b.x - H.x) < H.r * 1.2 : Math.abs(bot - (H.y - H.r)) < 8 && Math.abs(b.x - H.x) < H.r * 0.8)) { onHead = H; onHead.who = h.who; } }
        if (onHead) { if (!b.sup || b.sup.who !== onHead.who) b.sup = { x: b.x - onHead.x, who: onHead.who };   // glued to the head once it rests there
          const nx = onHead.x + b.sup.x, ny = onHead.y - onHead.r - ey; b.dx = nx - b.x; b.x = nx; b.y = ny; continue; }
        b.sup = null;
        if (any && b.x > lo + 2 && b.x < hi - 2) continue;
        if (any && inWobble(t)) { b.wob = Math.max(b.wob, 0.06); continue; }
        b.mode = 'fly'; if (any) { const side = Math.sign(b.x - (lo + hi) / 2) || 1; b.vx = side * 90; b.w_ = side * 2.5; } else { b.vx = (b.dx || 0) / dt; b.w_ = 0; }
      }
      if (b.mode !== 'fly') { if (b.mode !== 'rest') b.dx = 0; continue; } b.dx = 0;
      b.vy += g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.w_ * dt;
      const [ex, ey] = ext(b), M = MAT[b.mat];
      const land = (top, on) => { b.y = top - ey;
        if (b.vy > 260) { events.push({ t, id: b.id, type: 'land', v: b.vy, on }); b.vy = -b.vy * M.e; b.vx *= 1 - M.mu * 0.4; b.w_ = b.w_ * 0.5 - b.vx * 0.004; return; }
        const q = Math.round(b.rot / (Math.PI / 2)); b.rot = q * Math.PI / 2; const [, ey2] = ext(b); b.y = top - ey2;
        if (Math.abs(b.vy) > 60) events.push({ t, id: b.id, type: 'land', v: b.vy, on }); b.vy = 0; b.vx = 0; b.w_ = 0; b.mode = 'rest'; b.wob = 0.09; };
      if (b.y + ey >= ground) { land(ground, 'ground'); continue; }
      let done = false;
      for (const r of B) { if (r === b || (r.mode !== 'rest' && r.mode !== 'fly') || done) continue; const [rx, ry] = ext(r);
        if (Math.abs(b.x - r.x) < ex + rx - 2 && b.y + ey > r.y - ry && b.y - ey < r.y + ry) {
          const over = Math.min(b.x + ex, r.x + rx) - Math.max(b.x - ex, r.x - rx), above = b.y < r.y && (b.y + ey) - (r.y - ry) < Math.max(14, over * 0.5);
          if (r.mode === 'fly') { if (above) { b.y = r.y - ry - ey; b.vy = Math.min(b.vy, r.vy); b.vx = (b.vx + r.vx) / 2; } continue; }   // falling stack: ride on the box below
          if (above && b.vy >= 0) { land(r.y - ry, r.id); done = true; }
          else if (!above) { const sd = Math.sign(b.x - r.x) || 1; b.x = r.x + sd * (ex + rx); b.vx = sd * Math.abs(b.vx) * M.e; } } }
      if (done) continue;
      for (const h of heads) { if (t < h.t0 || t > h.t1) continue; const H = headAt(h, t); if (!H) continue;
        const cx = clamp(H.x, b.x - ex, b.x + ex), cy = clamp(H.y, b.y - ey, b.y + ey), d = Math.hypot(H.x - cx, H.y - cy);
        if (d < H.r) { const above = b.y < H.y - H.r * 0.5;
          if (above && Math.abs(b.x - H.x) < H.r * 0.7 && b.vy < 500) { land(H.y - H.r, h.who); }
          else { const nx = (cx - H.x) / (d || 1), ny = (cy - H.y) / (d || 1), vn = b.vx * nx + b.vy * ny; b.x += nx * (H.r - d); b.y += ny * (H.r - d);
            if (vn < 0) { b.vx -= 1.4 * vn * nx; b.vy -= 1.4 * vn * ny; b.w_ += nx * 3; events.push({ t, id: b.id, type: 'hit', v: -vn, on: h.who }); } } } }
    }
    for (const b of B) { b.wobv += (-b.wob * 300 - b.wobv * 9) * dt; b.wob += b.wobv * dt; if (b.mode === 'rest' && inWobble(t) === false && Math.abs(b.wob) < 0.002) b.wob = 0;
      const f = rec[b.id].f, i = k * 6; f[i] = b.x; f[i + 1] = b.y; f[i + 2] = b.rot; f[i + 3] = { rest: 0, fly: 1, held: 2, col: 3 }[b.mode]; f[i + 4] = b.wob; f[i + 5] = b.mode === 'held' ? 1 : 0;
      if (b.mode === 'held') rec[b.id].by[k] = b.by; }
  }
  // merge land events closer than 0.08 s per box (one bounce = one sound)
  const ev = []; for (const e of events.sort((a, b) => a.t - b.t)) { if ((e.type === 'land' || e.type === 'hit') && ev.some(q => q.id === e.id && q.type === e.type && e.t - q.t < (e.type === 'hit' ? 0.25 : 0.08))) continue; ev.push(e); }
  const MODES = ['rest', 'fly', 'held', 'col'];
  function at(id, t) { const b = byId[id], r = rec[id], k = clamp(Math.round(t / dt), 0, n - 1), f = r.f, i = k * 6, wobT = inWobble(t) ? Math.sin(t * 26) * 0.6 : 1;
    return { x: f[i], y: f[i + 1], rot: f[i + 2], mode: MODES[f[i + 3]], wob: f[i + 4] * (f[i + 3] === 0 ? wobT : 1), w: b.w, h: b.h, col: b.col, by: r.by[k] || null, id }; }
  function drawBox(s, t) { X.save(); X.translate(s.x, s.y + s.h / 2); X.rotate(s.wob); X.translate(0, -s.h / 2); X.rotate(s.rot);
    (o.drawBox || defaultBox)(s, t); X.restore(); }
  function draw(t, filter) { for (const b of B) { const s = at(b.id, t); if (s.mode === 'held' || (filter && !filter(s))) continue; drawBox(s, t); } }
  function hold(who, st, t, id) { const s = at(id, t); if (s.mode !== 'held' || s.by !== who || st.hidden) return st; const prev = st.hold;
    return Object.assign({}, st, { hold: (hp, R) => { if (prev) prev(hp, R); const lx = s.x - st.x, ly = s.y - (st.y - st.R), r = -(st.rot || 0), c = Math.cos(r), sn = Math.sin(r);
      X.save(); X.translate(lx * c - ly * sn, lx * sn + ly * c); X.rotate(r); X.translate(0, 0); X.rotate(s.rot); (o.drawBox || defaultBox)(Object.assign({}, s, { x: 0, y: 0, rot: 0 }), t); X.restore(); } }); }
  return { at, draw, drawBox, hold, events: ev, boxes: B.map(b => b.id) };
}
function defaultBox(s) { const w = s.w, h = s.h; rr(-w / 2, -h / 2, w, h, 8, s.col, 6); line(-w / 2 + 10, -h / 2 + 14, w / 2 - 10, -h / 2 + 14, 'rgba(255,255,255,.5)', 5); }
