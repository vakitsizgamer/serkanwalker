'use strict';
// ---------------------------------------------------------------------------
// actions.js — chainable action tracks that compile to a pure base(t).
//
//   const P = track('pip', 300, LANE)          // start position (contact point)
//     .wait(0.5).hopTo(700).expr('happy')
//     .grab('ball').wait(0.3).throw('ball', { char: 'grim' })
//     .jumpTo(1200, 1300, { on: 'crate' })
//     .build();                                // → defineChar('pip', base, expr, impacts)
//
// Every action starts where the previous one ended, so a character can never
// teleport by accident. Moves get automatic anticipation (crouch), landing
// squash (impacts), facing, and default sound cues. Grab / throw / catch /
// drop / place only record events: engine/objects.js turns them into prop
// motion, so characters never depend on props.
// Units: x/y in world px; hand poses in R units from the body centre (rig).
// ---------------------------------------------------------------------------

// Per-character motion feel (hook for later motion profiles).
const PROFILES = {
  _: { hopH: 1, speed: 1, antic: 0.11, crouch: 0.14, land: 0.24, hopLand: 0.14, heavy: false },
  pip: { hopH: 1.1, speed: 1.08, antic: 0.1, crouch: 0.13, land: 0.24, hopLand: 0.13 },
  grim: { hopH: 0.85, speed: 0.92, antic: 0.14, crouch: 0.17, land: 0.3, hopLand: 0.17, heavy: true },
};
const TRACKS = {};
const REST_HANDS = [[-1.12, 0.32], [1.12, 0.32]];
// Nonverbal voices for Track.vo(): [dt, d, vowel, f0 start, f0 end (× speaker pitch), amp?, fx?]
const VOWEL_MOUTH = { a: 'open', o: 'o', u: 'o', h: 'o', e: 'grin', i: 'grin', m: 'smile' };
const VOICES = {
  hum: [[0, 0.26, 'm', 1, 1.12], [0.3, 0.26, 'm', 1.25, 1.25], [0.6, 0.42, 'm', 1.12, 1.0]],
  yay: [[0, 0.16, 'e', 1.05, 1.2], [0.14, 0.4, 'a', 1.3, 1.55]],
  huh: [[0, 0.28, 'a', 0.92, 1.4, 0.8]],
  uhoh: [[0, 0.2, 'a', 1.2, 1.25], [0.28, 0.36, 'o', 0.98, 0.82]],
  gasp: [[0, 0.24, 'h', 1.4, 1.6, 1]],
  hmph: [[0, 0.2, 'm', 1.1, 0.82, 1]],
  laugh: o => Array.from({ length: o.n || 5 }, (_, i) => [i * 0.16, 0.12, 'a', 1.3 - i * 0.05, 1.2 - i * 0.05]),
  giggle: o => Array.from({ length: o.n || 6 }, (_, i) => [i * 0.11, 0.08, 'i', 1.5 - i * 0.03, 1.45 - i * 0.03, 0.8]),
  strain: o => [[0, o.d || 1.0, 'e', 1.0, 1.15, 0.9, 'shake']],
  scream: o => [[0, o.d || 1.0, 'a', 1.7, 1.9, 1, 'wave']],
  grr: o => [[0, o.d || 0.6, 'u', 0.85, 0.78, 1, 'shake']],
  whoa: [[0, 0.5, 'o', 1.0, 1.5, 1]],
  oof: [[0, 0.16, 'u', 1.2, 0.8, 1]],
  achoo: [[0, 0.28, 'a', 1.0, 1.3, 0.7], [0.45, 0.32, 'a', 1.15, 1.5, 0.85], [0.95, 0.2, 'u', 1.7, 1.0, 1]],
  aww: [[0, 0.6, 'a', 1.2, 0.85, 0.8]],
};

// prop gaze (engine upgrade A): where to look at a prop. A held prop is aimed at the holder's front hand from the holder's raw position
// (never evalChar: two characters looking at each other's props would recurse forever).
function propGaze(id, t) {
  if (typeof PROPS === 'undefined' || !PROPS[id]) return null;
  const P = PROPS[id]; let m = P.modes[0]; for (const q of P.modes) if (q.t <= t) m = q;
  if (P.hidden.some(([a, b]) => t >= a && t < b)) return null;
  if (m.mode === 'held') { const tr = TRACKS[m.by]; if (!tr) return null; const p = tr.posAt(t), st = tr.stateAt(t), d = (st.faceX || 0) < 0 ? -1 : 1; return [p.x + d * tr.R * 1.2, p.y - tr.R * 0.7]; }
  const q = propState(id, t); return [q.x, q.y];
}
// PHYS.g (engine upgrade C): one gravity for jumps, knockbacks and falls when an episode sets PHYS.g (px/s²); null = old timing
const PHYS = { g: null };
function track(id, x, y, opts = {}) { return new Track(id, x, y, opts); }

class Track {
  constructor(id, x, y, opts) {
    this.id = id; this.prof = Object.assign({}, PROFILES._, PROFILES[id] || {}, opts.profile || {});
    this.R = (SPEC[id] ? SPEC[id].R : 90) * (opts.scale || 1);
    this.t = opts.t0 || 0; this.x = this.x0 = x; this.y = this.y0 = y; this.lane = opts.lane != null ? opts.lane : y;
    this.segs = [];                                  // {t0,t1,f(t)→{x,y,air,sx,sy,rot}}
    this.sets = [[-1e9, Object.assign({ faceX: 0 }, opts.set || {})]];
    this.exprs = [[0, opts.expr || 'neutral']];
    this.imps = []; this.handKeys = []; this.events = []; this.cues = []; this.marks = {}; this.held = {}; this.syls = [];
    this.sfx = opts.sfx !== false; this.dir = ((opts.set && opts.set.faceX) || opts.faceX || 0) < 0 ? -1 : 1;
  }
  // ---- cursor ------------------------------------------------------------
  at(t) { if (t < this.t - 1e-6) throw new Error(`track ${this.id}: at(${t}) goes back from ${this.t.toFixed(2)}`); this.t = t; return this; }
  wait(d) { this.t += d; return this; }
  mark(name) { this.marks[name] = this.t; return this; }
  ev(type, n = -1) { const l = this.events.filter(e => e.type === type); return l[n < 0 ? l.length + n : n]; } // e.g. P.ev('throw').t
  // ---- state -------------------------------------------------------------
  set(o, t = this.t) { this.sets.push([t, o]); return this; }
  pose(o, d) { const off = {}; for (const k in o) off[k] = undefined; this.set(o); this.set(off, this.t + d); this.t += d; return this; }
  expr(name, dt = 0) { this.exprs.push([this.t + dt, name]); return this; }
  look(target) { return this.set({ lookAt: target }); }
  face(dir) { this.dir = dir; return this.set({ faceX: 0.35 * dir }); }
  hide() { return this.set({ hidden: true }); }
  show() { return this.set({ hidden: undefined }); }
  impact(amt = 0.2, dt = 0) { this.imps.push([this.t + dt, amt]); return this; }
  // acting mode: keys in time order, each pose blends from where the hands actually are (no snap when a key
  // interrupts a running blend), ease-in-out
  _handsSmooth(t) {
    if (!this._hk) {
      this._hk = this.handKeys.map((k, i) => [k[0], k[1], k[2], i]).sort((a, b) => a[0] - b[0] || a[3] - b[3]);
      this._hs = []; let cur = null;
      for (let i = 0; i < this._hk.length; i++) { this._hs.push(cur); cur = this._blend(i, this._hk[i + 1] ? this._hk[i + 1][0] : 1e9); }
    }
    let i = -1; for (let j = 0; j < this._hk.length; j++) if (this._hk[j][0] <= t) i = j;
    return i < 0 ? null : this._blend(i, t);
  }
  _blend(i, t) {
    const [t1, h1, ramp] = this._hk[i], a = this._hs[i] || REST_HANDS, b = h1 || REST_HANDS, k = E.sm(clamp((t - t1) / Math.max(1 / 30, ramp)));
    if (k >= 1 && !h1) return null;
    return a.map((p, j) => [lerp(p[0], b[j][0], k), lerp(p[1], b[j][1], k)]);
  }
  cue(n, g = 1, p = 1, dt = 0) { this.cues.push([this.t + dt, n, g, p]); return this; }
  _cue(t, n, g = 1, p = 1) { if (this.sfx) this.cues.push([t, n, g, p]); }
  // hand pose keyframe (null = rest). ramp = blend time from the previous pose.
  hands(h, ramp = 0.15, dt = 0) { this.handKeys.push([this.t + dt, h, ramp]); return this; }
  // front hand (the one on the facing side) to [x, y] in R units, other hand at rest
  frontHand(px, py) { const s = this.dir, h = REST_HANDS.map(a => a.slice()); h[s > 0 ? 1 : 0] = [s * Math.abs(px), py]; return h; }
  frontIndex() { return this.dir > 0 ? 1 : 0; }
  // hand i to [x, y] (x mirrored to the facing side), the other hand at rest
  handPose(i, px, py) { const h = REST_HANDS.map(a => a.slice()); h[i] = [this.dir * Math.abs(px), py]; return h; }
  _hand(propId, o) { return o.hand != null ? o.hand : this.held[propId] != null ? this.held[propId] : this.frontIndex(); }
  // ---- moves -------------------------------------------------------------
  _seg(t0, t1, f, x1, y1) { this.segs.push({ t0, t1, f }); this.t = t1; this.x = x1; this.y = y1; }
  _facing(dx, o) { if (o.face !== false && Math.abs(dx) > 1) this.face(Math.sign(dx)); }
  _antic(depth = this.prof.crouch, d = this.prof.antic) {
    const x = this.x, y = this.y, t0 = this.t;
    this._seg(t0, t0 + d, t => { const k = E.o(seg(t, t0, t0 + d)); return { x, y, sy: 1 - depth * k, sx: 1 + depth * 0.7 * k }; }, x, y);
  }
  _land(o, amt) { this.imps.push([this.t, amt]); this.events.push({ type: 'land', t: this.t, x: this.x, y: this.y }); this.set({ on: o.on || undefined }); }
  // small fast hops along the ground (also used for walking)
  hopTo(x1, o = {}) {
    const x0 = this.x, y0 = this.y, dx = x1 - x0, dist = Math.abs(dx); if (dist < 1) return this;
    this._facing(dx, o);
    const y1 = o.y != null ? o.y : y0;
    const n = o.n || Math.max(1, Math.round(dist / (o.stride || 170)));
    const d = o.d || Math.max(0.3, dist / (900 * this.prof.speed));
    const h = (o.h != null ? o.h : 70) * this.prof.hopH;
    if (o.antic !== false) this._antic(this.prof.crouch * 0.6, this.prof.antic * 0.7);
    const t0 = this.t, t1 = t0 + d, s = { t0, t1, x0, x1, n, h, y0, y1, e: o.ease || 'sm' };
    this._seg(t0, t1, t => { const q = hops(t, s); return { x: q.x, y: q.y, air: q.air }; }, x1, y1);
    for (let i = 1; i <= n; i++) { const tl = t0 + i / n * d; this.imps.push([tl, i === n ? this.prof.hopLand * 1.3 : this.prof.hopLand]); this._cue(tl, o.sfx || 'step', o.gain || 0.45, 0.9 + 0.2 * hash(tl)); }
    this.events.push({ type: 'land', t: t1, x: x1, y: y1 }); this.set({ on: o.on || undefined }, t1);
    return this;
  }
  // hop to where the front hand reaches an object at world x px (arrives facing it)
  hopToReach(px, o = {}) { const s = Math.sign(px - this.x) || this.dir; return this.hopTo(px - s * (o.reach || 1.4) * this.R, o); }
  walkTo(x1, o = {}) { return this.hopTo(x1, Object.assign({ stride: 95, h: 18, antic: false, gain: 0.3 }, o, { d: o.d || Math.abs(x1 - this.x) / (520 * this.prof.speed) })); }
  // one big jump to (x1, y1); o.on names the surface landed on (for QA / props)
  jumpTo(x1, y1, o = {}) {
    const x0 = this.x, y0 = this.y; this._facing(x1 - x0, o);
    if (o.antic !== false) this._antic(this.prof.crouch * (o.big ? 1.4 : 1), this.prof.antic * (o.big ? 1.6 : 1));
    const h = (o.h != null ? o.h : Math.max(160, y0 - y1 + 140)) * this.prof.hopH;
    const d = o.d || (PHYS.g ? Math.sqrt(8 * h / PHYS.g) : 0.42 + Math.sqrt(h) * 0.018 + Math.abs(x1 - x0) / 4000);   // PHYS.g → same gravity for every jump
    const t0 = this.t, t1 = t0 + d;
    this._cue(t0, 'jump', 0.6);
    this._seg(t0, t1, t => { const a = arc(t, t0, t1, x0, y0, x1, y1, h); return { x: a.x, y: a.y, air: t < t1 }; }, x1, y1);
    this._cue(t1, o.landSfx || (this.prof.heavy ? 'thud' : 'land_small'), 0.7);
    this._land(o, this.prof.land * (o.big ? 1.4 : 1));
    return this;
  }
  // thrown back by a hit: dx > 0 flies right. Tumbles (whole turns), bounces, settles.
  knockback(dx, o = {}) {
    const x0 = this.x, y0 = this.y, s = Math.sign(dx) || 1, y1 = o.y != null ? o.y : this.lane;
    const h = o.h != null ? o.h : 170, d = o.d || 0.62, b = o.bounces != null ? o.bounces : 2;
    const legs = [{ f: 0.72, h, d }]; if (b > 0) legs.push({ f: 0.2, h: h * 0.28, d: d * 0.42 }); if (b > 1) legs.push({ f: 0.08, h: h * 0.09, d: d * 0.26 });
    if (PHYS.g && o.d == null) for (const l of legs) l.d = Math.sqrt(8 * l.h / PHYS.g);   // PHYS.g
    const tot = legs.reduce((a, l) => a + l.f, 0); legs.forEach(l => (l.f /= tot));
    const turns = o.spin != null ? o.spin : Math.max(1, Math.round(Math.abs(dx) / (this.R * TAU)));
    const T0 = this.t, T1 = T0 + legs.reduce((a, l) => a + l.d, 0);
    this.imps.push([T0, 0.32]); this.events.push({ type: 'hit', t: T0, x: x0, y: y0 });
    if (o.expr !== false) this.exprs.push([T0, o.expr || 'shock']);
    this._cue(T0, o.hitSfx || 'bonk', 0.9);
    let t = T0, x = x0, yy = y0;
    for (const [i, l] of legs.entries()) {
      const xa = x, xb = x + dx * l.f, ya = yy, yb = y1, ta = t, tb = t + l.d;
      this._seg(ta, tb, tt => { const a = arc(tt, ta, tb, xa, ya, xb, yb, l.h); const kk = seg(tt, T0, T1); return { x: a.x, y: a.y, air: tt < tb, rot: s * turns * TAU * E.o(kk) }; }, xb, yb);
      this.imps.push([tb, i === 0 ? 0.36 : 0.18]); this._cue(tb, i === 0 ? 'thud' : 'land_small', i === 0 ? 0.8 : 0.4);
      t = tb; x = xb; yy = yb;
    }
    this.events.push({ type: 'land', t: T1, x, y: y1 }); this.set({ on: undefined }, T1);
    if (o.dizzy) { this.set({ dizzy: 1 }, T1); this.set({ dizzy: undefined }, T1 + o.dizzy); }
    return this;
  }
  // lean into something and shove it to x1 (prop follows via objects.js)
  push(propId, x1, o = {}) {
    const x0 = this.x, y = this.y, dx = x1 - x0, s = Math.sign(dx) || this.dir; this.face(s);
    const d = o.d || Math.abs(dx) / (o.speed || 230), t0 = this.t, t1 = t0 + d;
    this.hands([[s * 1.0, -0.05], [s * 1.18, 0.28]], 0.12);
    this.set({ rot: s * 0.2, noBreath: true });
    this.events.push({ type: 'push', prop: propId, t0, t1, x0, x1, dir: s });
    this._seg(t0, t1, t => { const k = seg(t, t0, t1), j = 0.012 * Math.sin(t * 34); return { x: lerp(x0, x1, k + j * (k > 0 && k < 1 ? 1 : 0)), y, sx: 1.04, sy: 0.96 }; }, x1, y);
    this.set({ rot: undefined, noBreath: undefined }); this.hands(null, 0.2);
    for (let tt = t0 + 0.15; tt < t1 - 0.1; tt += 0.42) this._cue(tt, o.sfx || 'scrape', 0.4);
    return this;
  }
  // ---- verbs added with the acting upgrade (opt-in: old tracks never call them) ----
  // fast run: longer, flatter strides than hopTo
  run(x1, o = {}) { return this.hopTo(x1, Object.assign({ stride: 135, h: 26, gain: 0.4 }, o, { d: o.d || Math.max(0.25, Math.abs(x1 - this.x) / (1350 * this.prof.speed)) })); }
  // decelerating slide on the ground (after a run, a slip, a shove): leans back, squashed, scrape cues
  slide(x1, o = {}) {
    const x0 = this.x, y = this.y, dx = x1 - x0, s = Math.sign(dx) || this.dir, t0 = this.t;
    const d = o.d || Math.max(0.35, Math.abs(dx) / 900), t1 = t0 + d;
    if (o.face !== false) this.face(o.backwards ? -s : s);
    this._seg(t0, t1, t => { const k = seg(t, t0, t1), e = E.o(k), v = 1 - k;
      return { x: x0 + dx * e, y, rot: -s * (o.lean != null ? o.lean : 0.28) * v * (o.backwards ? -1 : 1), sx: 1 + 0.12 * v, sy: 1 - 0.1 * v }; }, x1, y);
    this.events.push({ type: 'slide', t0, t1, x0, x1, y });
    this._cue(t0, o.sfx || 'scrape', 0.5); this.imps.push([t1, 0.12]);
    return this;
  }
  // drop under gravity from the current spot to (x1, y1) (off a ledge, out of a bucket…)
  fall(x1, y1, o = {}) {
    const x0 = this.x, y0 = this.y, t0 = this.t, g = o.g || PHYS.g || 2800;
    const d = o.d || Math.max(0.2, Math.sqrt(2 * Math.max(1, y1 - y0) / g)), t1 = t0 + d;
    this._seg(t0, t1, t => { const k = seg(t, t0, t1); return { x: lerp(x0, x1, k), y: y0 + (y1 - y0) * k * k, air: t < t1, sx: 1 - 0.08 * k, sy: 1 + 0.12 * k }; }, x1, y1);
    this._cue(t1, o.landSfx || (this.prof.heavy ? 'thud' : 'land_small'), 0.8);
    this._land(o, o.land || this.prof.land * 1.3);
    return this;
  }
  // roll along the ground dx (whole body turns), small bounces, slows down
  tumble(dx, o = {}) {
    const x0 = this.x, y = this.y, t0 = this.t, s = Math.sign(dx) || 1;
    const d = o.d || Math.max(0.4, Math.abs(dx) / 1100), t1 = t0 + d, n = o.bounces || 3, R = this.R, turns = o.turns || Math.max(1, Math.round(Math.abs(dx) / (R * TAU)));
    this._seg(t0, t1, t => { const k = seg(t, t0, t1), e = E.o2(k); const b = Math.abs(Math.sin(e * n * Math.PI)) * (o.h || 50) * (1 - k);
      return { x: x0 + dx * e, y: y - b, air: b > 4, noStretch: true, rot: s * turns * TAU * e }; }, x0 + dx, y);
    for (let i = 1; i <= n; i++) { const tb = t0 + d * (1 - Math.pow(1 - i / n, 0.5)); this._cue(tb, 'land_small', 0.4 * (1 - i / (n + 1))); this.imps.push([tb, 0.15]); }
    return this;
  }
  // custom motion for d seconds: fn(t) → {x, y, air?, rot?, sx?, sy?} in absolute time (e.g. riding a vehicle,
  // hanging on to something, being sucked along a curve). The track continues from fn(t0 + d).
  path(d, fn, o = {}) { const t0 = this.t, t1 = t0 + d, e = fn(t1); this._seg(t0, t1, fn, e.x, e.y); if (o.land) this._land(o, o.land); return this; }
  // put a held prop at (x, y) at time t without moving the cursor (e.g. at the top of a jump just built)
  placeAt(propId, t, x, y, o = {}) {
    const i = this._hand(propId, o); delete this.held[propId];
    this.handKeys.push([t - 0.16, this.handPose(i, ...(o.pose || [1.35, -0.6])), 0.14], [t + 0.12, null, 0.2]);
    this.events.push({ type: 'place', prop: propId, t, x, y, d: o.d || 0.12 }); return this;
  }
  // instant move, only at a camera cut or while hidden (QA flags it otherwise)
  teleport(x, y = this.y) { const t0 = this.t; this.segs.push({ t0, t1: t0 + 1e-4, f: () => ({ x, y }) }); this.t = t0 + 1e-4; this.x = x; this.y = y; return this; }
  // nonverbal voice: syllables drive the mouth (lip sync) and become one 'voice' cue for synth.py.
  // kind: a VOICES name or a syllable list [[dt, d, vowel, f0a, f0b, amp?, fx?]]. o.d stretches held sounds,
  // o.wait advances the cursor by the voice length.
  vo(kind, o = {}) {
    let syl = typeof kind === 'string' ? VOICES[kind] : kind; if (!syl) throw new Error(`vo: unknown voice ${kind}`);
    if (typeof syl === 'function') syl = syl(o);
    const t0 = this.t + (o.dt || 0), p = o.pitch || 1;
    syl = syl.map(s => { const r = s.slice(); r[3] *= p; r[4] *= p; return r; });
    for (const s of syl) this.syls.push({ t0: t0 + s[0], t1: t0 + s[0] + s[1], v: s[2], a: s[5] != null ? s[5] : 1, fx: s[6] });
    this.cues.push([t0, 'voice', o.g || 0.8, 1, { who: this.id, syl }]);
    if (o.wait) this.t = Math.max(this.t, t0 + Math.max(...syl.map(s => s[0] + s[1])));
    return this;
  }
  _mouth(t) {
    for (const s of this.syls) if (t >= s.t0 && t < s.t1) {
      const k = (t - s.t0) / (s.t1 - s.t0); let e = Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.4)), 0.6) * s.a;
      if (s.fx === 'shake') e *= 0.8 + 0.2 * Math.sin(t * 80);
      return { mouth: VOWEL_MOUTH[s.v] || 'open', mouthAmt: s.v === 'm' ? 1 : 0.45 + 0.85 * e };
    }
    return null;
  }
  // ---- prop interaction (events only; objects.js animates the prop) ------
  grab(propId, o = {}) {
    const i = o.hand != null ? o.hand : this.frontIndex();
    this.hands(this.handPose(i, ...(o.reach || [1.4, 0.55])), 0.16);
    this.t += 0.18; this.events.push({ type: 'grab', prop: propId, t: this.t, hand: i }); this._cue(this.t, o.sfx || 'pop', 0.5);
    this.imps.push([this.t, 0.08]); this.held[propId] = i;
    this.hands(this.handPose(i, ...(o.carry || [1.15, 0.0])), 0.18); this.t += 0.16;
    return this;
  }
  // throw a held prop. to = [x, y] world point or { char, hand? } to be caught.
  throw(propId, to, o = {}) {
    const i = this._hand(propId, o), s = this.dir, wind = o.wind || 0.26; delete this.held[propId];
    this.hands(this.handPose(i, 0.75, -0.95), wind * 0.8); this.set({ rot: -s * 0.14 });
    this.imps.push([this.t, -0.06]);
    this.t += wind;
    this.hands(this.handPose(i, 1.35, -0.25), 0.07); this.set({ rot: s * 0.1 });
    this.events.push({ type: 'throw', prop: propId, t: this.t, hand: i, to, d: o.d, h: o.h, spin: o.spin, bounces: o.bounces });
    this._cue(this.t, 'whoosh', 0.7); this.imps.push([this.t, 0.12]);
    this.t += 0.2; this.set({ rot: undefined }); this.hands(o.after !== undefined ? o.after : null, 0.22);
    return this;
  }
  // hand ready shortly before, prop arrives exactly now (the thrower's throw names this char)
  catch(propId, o = {}) {
    const i = o.hand != null ? o.hand : this.frontIndex();
    this.hands(this.handPose(i, ...(o.pose || [1.2, -0.15])), 0.16, -0.22);
    this.events.push({ type: 'catch', prop: propId, t: this.t, hand: i }); this.imps.push([this.t, 0.14]); this._cue(this.t, o.sfx || 'pop', 0.6);
    this.held[propId] = i; this.t += 0.1; return this;
  }
  // already holding a prop from now on (no reach, no sound) — e.g. at the start of a scene
  holding(propId, o = {}) {
    const i = o.hand != null ? o.hand : this.frontIndex();
    this.events.push({ type: 'catch', prop: propId, t: this.t, hand: i }); this.held[propId] = i;
    if (o.pose) this.hands(this.handPose(i, ...o.pose), o.ramp || 0.15);
    return this;
  }
  // let go: the prop falls from the hand to the ground (or y) with small bounces
  drop(propId, o = {}) { delete this.held[propId]; this.events.push({ type: 'throw', prop: propId, t: this.t, to: [this.x + this.dir * (o.dx || 60), o.y != null ? o.y : this.lane], d: o.d || 0.35, h: o.h || 10, spin: o.spin || 0.3, bounces: o.bounces != null ? o.bounces : 2 }); this.hands(null, 0.2); this.t += 0.1; return this; }
  // set a held prop down at (x, y) gently
  place(propId, x, y, o = {}) { const i = this._hand(propId, o); delete this.held[propId]; this.hands(this.handPose(i, 1.35, 0.6), 0.18); this.t += 0.2; this.events.push({ type: 'place', prop: propId, t: this.t, x, y, d: 0.12 }); this.hands(null, 0.2); this.t += 0.15; return this; }

  // ---- compile -------------------------------------------------------------
  posAt(t) { // raw position (no look/sets) — safe to call from other characters
    let p = null;
    for (const sg of this.segs) { if (t < sg.t0) break; p = sg; if (t < sg.t1) return sg.f(t); }
    if (!p) return { x: this.x0, y: this.y0 };
    return Object.assign(p.f(p.t1), { air: false, rot: undefined, sx: undefined, sy: undefined });
  }
  stateAt(t) { const r = {}; for (const [ts, o] of this.sets) { if (ts > t) break; for (const k in o) { if (o[k] === undefined) delete r[k]; else r[k] = o[k]; } } return r; }
  handsAt(t) {
    if (RIG.acting) return this._handsSmooth(t);
    let i = -1; for (let j = 0; j < this.handKeys.length; j++) if (this.handKeys[j][0] <= t) i = j;
    if (i < 0) return null;
    const [t1, h1, ramp] = this.handKeys[i], h0 = i > 0 ? this.handKeys[i - 1][1] : null, k = E.sm(clamp((t - t1) / Math.max(1e-3, ramp)));
    const a = h0 || REST_HANDS, b = h1 || REST_HANDS;
    if (k >= 1 && !h1) return null;
    return a.map((p, j) => [lerp(p[0], b[j][0], k), lerp(p[1], b[j][1], k)]);
  }
  // faceLook (engine upgrade B): face direction from the look target, averaged over the last 0.2 s so turns ease instead of flipping
  _lookX(u) { const st = this.stateAt(u), L = st.lookAt; if (typeof L === 'string' && TRACKS[L]) return TRACKS[L].posAt(u).x;
    if (Array.isArray(L)) return L[0]; if (typeof L === 'string' && L.startsWith('prop:')) { const q = propGaze(L.slice(5), u); return q ? q[0] : null; } return null; }
  _faceFromLook(t) { let a = 0, n = 0; for (let i = 0; i < 6; i++) { const u = t - i * 0.04, lx = this._lookX(u); if (lx == null) continue; const px = this.posAt(u).x; a += clamp((lx - px) / 140, -1, 1); n++; }
    return n ? 0.35 * a / n : (this.stateAt(t).faceX || 0); }
  build() {
    const self = this;
    this.segs.sort((a, b) => a.t0 - b.t0); this.sets.sort((a, b) => a[0] - b[0]); this.handKeys.sort((a, b) => a[0] - b[0]);
    this.exprs.sort((a, b) => a[0] - b[0]); this.imps.sort((a, b) => a[0] - b[0]);
    this.tEnd = this.t;
    function base(t) {
      const p = self.posAt(t), st = self.stateAt(t), b = Object.assign({}, st, p);
      if (st.rot != null && p.rot == null) b.rot = st.rot; else if (st.rot != null) b.rot = p.rot + st.rot;
      if (typeof ACT_SET_SCALE !== 'undefined' && ACT_SET_SCALE) for (const k of ['sx', 'sy']) if (st[k] != null && p[k] == null) b[k] = st[k];   // opt-in: set({ sx, sy }) survives a finished move
      const h = self.handsAt(t); if (h) b.hands = h;
      const m = self._mouth(t); if (m && !st.mouth) Object.assign(b, m);
      const L = st.lookAt;
      if (typeof L === 'string' && TRACKS[L]) { const q = TRACKS[L].posAt(t); b.look = [q.x, q.y - TRACKS[L].R]; }
      else if (Array.isArray(L)) b.look = L;
      else if (typeof L === 'string' && L.startsWith('prop:')) { const q = propGaze(L.slice(5), t); if (q) b.look = q; }   // prop gaze: eyes follow a moving prop
      if (st.faceLook && b.look) b.faceX = self._faceFromLook(t);   // faceLook: the face turns with the eyes (smoothed)
      delete b.lookAt;
      b.track = self.id;
      return b;
    }
    defineChar(this.id, base, this.exprs, this.imps);
    TRACKS[this.id] = this;
    try { if (typeof CUES !== 'undefined') for (const [t, n, g, p, v] of this.cues) CUES.push(v ? { t: +t.toFixed(3), n, g, p, v } : { t: +t.toFixed(3), n, g, p }); } catch (e) { /* CUES declared later: call trackCues() */ }
    return this;
  }
}
