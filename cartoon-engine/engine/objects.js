'use strict';
// ---------------------------------------------------------------------------
// objects.js — props with grip points and modes: world / held / flight / pushed.
// Props read characters (hand positions, track events); characters never read props.
//
//   defineProp('ball', { x: 900, y: LANE, r: 40, ground: LANE, draw: (x, y, rot, t, st) => ... });
//   ...build tracks...
//   linkProps();                       // turns grab/throw/catch/push/place events into prop motion
//   // drawScene: drawProps(t, ['crate']) · drawActor('pip', t, p) · drawProps(t, ['ball'])
//
// A prop's position is its centre. `grip` = offset from centre to the point the hand holds.
// `y` passed to defineProp / place / throw targets is the BOTTOM (resting surface) y.
// ---------------------------------------------------------------------------
const PROPS = {};
const PROP_EVENTS = []; // {t, prop, type:'land'|'grab'|'catch'|'throw'|'place', x, y} — for QA, FX and cues

function defineProp(id, o) {
  const h = o.h || (o.r ? o.r * 2 : 80), w = o.w || h;
  PROPS[id] = {
    id, draw: o.draw, w, h, grip: o.grip || [0, 0], heldRot: o.heldRot || 0, ground: o.ground != null ? o.ground : o.y,
    bounce: o.bounce != null ? o.bounce : 0.3, landSfx: o.landSfx === undefined ? 'land_small' : o.landSfx, spinDefault: o.spin || 1,
    modes: [{ t: -1e9, mode: 'world', x: o.x, y: o.y - h / 2, rot: o.rot || 0 }], hidden: o.hidden || [],
  };
  return PROPS[id];
}

// --- character hand in world space (replicates drawChar's transform) ------
function charToWorld(s, lx, ly) {
  const R = s.R;
  let x = lx, y = ly;
  if (s.st) { const d = s.dir, c = Math.cos(-d), n = Math.sin(-d); let ax = x * c - y * n, ay = x * n + y * c; ax *= 1 + s.st; ay /= 1 + s.st; const c2 = Math.cos(d), n2 = Math.sin(d); x = ax * c2 - ay * n2; y = ax * n2 + ay * c2; }
  const r = s.rot || 0, cr = Math.cos(r), sr = Math.sin(r); const rx = x * cr - y * sr, ry = x * sr + y * cr;
  const sqx = (s.sx || 1) * (1 + s.q * 0.85), sqy = (s.sy || 1) * (1 - s.q);
  return [s.x + rx * sqx, s.y + (ry - R) * sqy];
}
function handLocal(id, t, s, i) {
  const R = s.R, hands = s.hands || REST_HANDS, fx = s.faceX || 0;
  const bob = Math.sin(t * 4.2 + (id === 'pip' ? 0 : 2)) * 0.035;
  const [hx, hy] = hands[i];
  return [(hx + s.drag[0] + fx * 0.12) * R, (hy + s.drag[1] + bob * (i ? 1 : -1)) * R];
}
function handWorld(id, t, i, s = evalChar(id, t)) { if (s.hidden) return [s.x, s.y - 90]; const [lx, ly] = handLocal(id, t, s, i); return charToWorld(s, lx, ly); }

// --- build prop timelines from track events -------------------------------
function linkProps() {
  const evs = [];
  for (const id in TRACKS) for (const e of TRACKS[id].events) if (e.prop && PROPS[e.prop]) evs.push(Object.assign({ by: id }, e));
  evs.sort((a, b) => (a.t != null ? a.t : a.t0) - (b.t != null ? b.t : b.t0));
  for (const e of evs) {
    const P = PROPS[e.prop];
    if (e.type === 'grab' || e.type === 'catch') { P.modes.push({ t: e.t, mode: 'held', by: e.by, hand: e.hand, magnet: e.type === 'grab' ? 0.12 : 0 }); PROP_EVENTS.push({ t: e.t, prop: P.id, type: e.type, by: e.by }); }
    else if (e.type === 'throw') {
      let t1 = null, catcher = null, hand = 0;
      if (e.to && !Array.isArray(e.to)) { const c = evs.find(q => q.type === 'catch' && q.prop === e.prop && q.by === e.to.char && q.t > e.t); if (c) { t1 = c.t; catcher = c.by; hand = c.hand; } }
      P.modes.push({ t: e.t, mode: 'flight', to: e.to, t1, catcher, hand, d: e.d, h: e.h, spin: e.spin != null ? e.spin : P.spinDefault, bounces: e.bounces != null ? e.bounces : 2, by: e.by });
      PROP_EVENTS.push({ t: e.t, prop: P.id, type: 'throw', by: e.by });
    } else if (e.type === 'place') { P.modes.push({ t: e.t, mode: 'place', x: e.x, y: e.y - P.h / 2, d: e.d || 0.12 }); PROP_EVENTS.push({ t: e.t + (e.d || 0.12), prop: P.id, type: 'land', x: e.x, y: e.y }); }
    else if (e.type === 'push') { P.modes.push({ t: e.t0, mode: 'pushed', by: e.by, t1: e.t1, dir: e.dir }); }
  }
  for (const id in PROPS) { const P = PROPS[id]; P.modes.sort((a, b) => a.t - b.t); for (const m of P.modes) if (m.mode === 'flight') prepFlight(P, m); }
  try { if (typeof CUES !== 'undefined') for (const e of PROP_EVENTS) if (e.type === 'land' && e.sfx) CUES.push({ t: +e.t.toFixed(3), n: e.sfx, g: e.g || 0.5, p: 1 }); } catch (err) { /* ignore */ }
}
function prepFlight(P, m) {
  const s0 = propState(P.id, m.t - 1e-4), from = [s0.x, s0.y];
  m.from = from; m.rot0 = s0.rot;
  if (m.catcher) { m.d = m.t1 - m.t; m.legs = []; return; }
  const to = Array.isArray(m.to) ? [m.to[0], m.to[1] - P.h / 2] : [from[0] + 300, P.ground - P.h / 2];
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
  m.d = m.d || 0.4 + dist / 2600; m.h = m.h != null ? m.h : Math.max(60, dist * 0.22);
  m.legs = [{ t0: m.t, t1: m.t + m.d, x0: from[0], y0: from[1], x1: to[0], y1: to[1], h: m.h }];
  PROP_EVENTS.push({ t: m.t + m.d, prop: P.id, type: 'land', x: to[0], y: to[1] + P.h / 2, sfx: P.landSfx, g: 0.6 });
  const b = bounceLegs(P, from[0], to, m.t + m.d, m.h, m.d, m.bounces);
  for (const l of b.legs) { m.legs.push(l); PROP_EVENTS.push({ t: l.t1, prop: P.id, type: 'land', x: l.x1, y: to[1] + P.h / 2, sfx: P.landSfx, g: 0.25 }); }
  m.tEnd = b.t; m.end = [b.x, to[1]];
}
function bounceLegs(P, fromX, to, t, h, d, bounces) {
  const dirx = Math.sign(to[0] - fromX) || 1, legs = []; let x = to[0];
  for (let i = 0; i < bounces; i++) {
    h *= P.bounce * 0.9; d *= 0.5; if (h < 6) break; const xb = x + dirx * h * 0.8;
    legs.push({ t0: t, t1: t + d, x0: x, y0: to[1], x1: xb, y1: to[1], h }); t += d; x = xb;
  }
  return { legs, t, x };
}
// where (x) and when a prop thrown from fromX to [x, y] comes to rest — usable while building tracks
function predictRest(propId, fromX, to, o = {}) {
  const P = PROPS[propId], dist = Math.abs(to[0] - fromX), h = o.h != null ? o.h : Math.max(60, dist * 0.22), d = o.d || 0.4 + dist / 2600;
  const b = bounceLegs(P, fromX, to, d, h, d, o.bounces != null ? o.bounces : 2);
  return { x: b.x, dt: b.t };
}

// --- evaluate a prop at time t --------------------------------------------
function propState(id, t) {
  const P = PROPS[id]; let i = 0;
  for (let j = 0; j < P.modes.length; j++) if (P.modes[j].t <= t) i = j;
  const m = P.modes[i];
  const hidden = P.hidden.some(([a, b]) => t >= a && t < b);
  if (m.mode === 'world') return { x: m.x, y: m.y, rot: m.rot, mode: 'world', hidden };
  if (m.mode === 'held') {
    const s = evalChar(m.by, t), hw = handWorld(m.by, t, m.hand, s), g = P.grip, r = (s.rot || 0) + P.heldRot;
    let x = hw[0] - (g[0] * Math.cos(r) - g[1] * Math.sin(r)), y = hw[1] - (g[0] * Math.sin(r) + g[1] * Math.cos(r));
    let magnet = false;
    if (m.magnet && t - m.t < m.magnet) { const p0 = m.p0 || (m.p0 = propState(id, m.t - 1e-4)), k = E.o((t - m.t) / m.magnet); x = lerp(p0.x, x, k); y = lerp(p0.y, y, k); magnet = true; }
    return { x, y, rot: r, mode: 'held', by: m.by, hand: m.hand, hidden, magnet };
  }
  if (m.mode === 'flight') {
    if (m.catcher) {
      const k = seg(t, m.t, m.t1), tgt = handWorld(m.catcher, m.t1, m.hand), g = P.grip;
      const a = arc(t, m.t, m.t1, m.from[0], m.from[1], tgt[0] - g[0], tgt[1] - g[1], m.h != null ? m.h : 120);
      return { x: a.x, y: a.y, rot: m.rot0 + m.spin * TAU * k, mode: 'flight', air: true, hidden };
    }
    if (t >= m.tEnd) return { x: m.end[0], y: m.end[1], rot: m.rot0 + m.spin * TAU, mode: 'world', hidden, q: landQ(P, t) };
    const L = m.legs.find(l => t < l.t1) || m.legs[m.legs.length - 1];
    const a = arc(t, L.t0, L.t1, L.x0, L.y0, L.x1, L.y1, L.h);
    return { x: a.x, y: a.y, rot: m.rot0 + m.spin * TAU * E.o(seg(t, m.t, m.tEnd)), mode: 'flight', air: true, hidden, q: landQ(P, t) };
  }
  if (m.mode === 'place') { const p0 = m.p0 || (m.p0 = propState(id, m.t - 1e-4)), k = E.sm(seg(t, m.t, m.t + m.d)); return { x: lerp(p0.x, m.x, k), y: lerp(p0.y, m.y, k), rot: lerp(p0.rot, 0, k), mode: k < 1 ? 'placing' : 'world', hidden }; }
  if (m.mode === 'pushed') {
    const p0 = m.p0 || (m.p0 = propState(id, m.t - 1e-4)), c0 = m.c0 != null ? m.c0 : (m.c0 = TRACKS[m.by].posAt(m.t).x);
    const tt = Math.min(t, m.t1), x = p0.x + TRACKS[m.by].posAt(tt).x - c0;
    return { x, y: p0.y, rot: (t < m.t1 ? 0.01 * Math.sin(t * 30) : 0), mode: t < m.t1 ? 'pushed' : 'world', by: m.by, hidden };
  }
  if (m.mode === 'path') {
    const k = clamp((t - m.t) / Math.max(1e-6, m.t1 - m.t)), p = m.fn(k, t), done = t >= m.t1;
    return { x: p.x, y: p.y, rot: p.rot || 0, scale: p.scale, mode: done ? (m.rest === false ? 'gone' : 'world') : 'path', air: !done, hidden: hidden || (done && m.rest === false), q: landQ(P, t) };
  }
  return { x: 0, y: 0, rot: 0, mode: '?' };
}
// scripted prop motion (suction, being spat out, toppling): fn(k, t) → {x, y (centre), rot?, scale?} for k 0..1
// over [t0, t1]; afterwards the prop rests at fn(1). o.land adds a landing event (sound, squash, QA).
function propPath(id, t0, t1, fn, o = {}) {
  const P = PROPS[id]; P.modes.push({ t: t0, mode: 'path', t1, fn, rest: o.rest }); P.modes.sort((a, b) => a.t - b.t);
  if (o.land) PROP_EVENTS.push({ t: t1, prop: id, type: 'land', x: fn(1, t1).x, y: fn(1, t1).y + P.h / 2, sfx: o.land === true ? P.landSfx : o.land, g: o.g || 0.5 });
  return P;
}
function landQ(P, t) { let q = 0; for (const e of PROP_EVENTS) if (e.prop === P.id && e.type === 'land') { const a = t - e.t; if (a >= 0 && a < 0.5) q += 0.25 * Math.exp(-a * 10) * Math.cos(a * 26); } return q; }

// --- drawing ---------------------------------------------------------------
// draw world/flight/pushed props (held ones are drawn by drawActor inside the hand)
function drawProps(t, ids = Object.keys(PROPS), o = {}) {
  for (const id of ids) {
    const P = PROPS[id], s = propState(id, t); if (s.hidden || s.mode === 'held') continue;
    if (o.shadow != null && typeof shadow === 'function') shadow(s.x, o.shadow + 4, o.shadow - (s.y + P.h / 2), P.w * 0.9, 0.22);
    X.save(); X.translate(s.x, s.y); X.rotate(s.rot || 0); if (s.scale != null) X.scale(s.scale, s.scale); if (s.q) X.scale(1 + s.q * 0.8, 1 - s.q); P.draw(0, 0, 0, t, s); X.restore();
  }
}
// draw a character with every prop it holds placed in its hand (before the hand, so fingers overlap).
// A prop still flying to the hand (grab magnet) is drawn in world space on top.
function drawActor(id, t, s, layer) {
  if (!s || s.hidden) return;
  const inHand = [], loose = [];
  for (const pid in PROPS) { const m = propState(pid, t); if (m.hidden || m.mode !== 'held' || m.by !== id) continue; (m.magnet ? loose : inHand).push([PROPS[pid], m]); }
  if (inHand.length) {
    const prev = s.hold;
    s = Object.assign({}, s, { hold: (hp, R) => { if (prev) prev(hp, R); for (const [P, m] of inHand) { const h = hp[m.hand], g = P.grip; X.save(); X.translate(h[0], h[1]); X.rotate(P.heldRot); X.translate(-g[0], -g[1]); P.draw(0, 0, 0, t, m); X.restore(); } } });
  }
  drawChar(id, t, s, layer);
  for (const [P, m] of loose) { X.save(); X.translate(m.x, m.y); X.rotate(m.rot); P.draw(0, 0, 0, t, m); X.restore(); }
}
