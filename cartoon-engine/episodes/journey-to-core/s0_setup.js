'use strict';
// ===========================================================================
//  Long episode (16:9, ~9 min) — PIP & GRIM DIG TO THE CENTRE OF THE EARTH.
//  Grim bursts up under Pip's picnic with a treasure map (a glowing gem at the Earth's centre) and drills
//  down. Pip follows with a mole whose home Grim wrecked. Layer by layer (a card names each one): topsoil,
//  fossils, crystal caves, the deep mine, the worm tunnels, the magma, the diamonds, the long mantle fall,
//  the liquid iron core, the inner core and the centre, where everything floats. Each of Grim's schemes
//  backfires. At the centre Grim grabs the gem — it was a plug — and a geyser shoots everyone back up
//  through every layer to the garden. Pip keeps the gem as a garden lamp.
//  Files: s0 setup · s1 surface + topsoil · s2 fossils + caves · s3 mine + worm · s4 magma + diamonds +
//  mantle fall · s5 core, centre, geyser, ending · s9 render. One timeline, absolute seconds.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const LN = DP_LN, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const MUSIC = []; const music = (t0, t1, style) => MUSIC.push({ t0, t1, style });
const SH = []; const shot = (t, o) => SH.push(Object.assign({ t }, o));
const CARDS = []; const card = (t, li, n = 0) => CARDS.push([t, li, n]);
const GAUGE = []; const gauge = (t0, t1) => GAUGE.push([t0, t1]);
let NOW = 0;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); return tr; };
const FX = []; const fx = (type, t0, t1, o = {}) => FX.push(Object.assign({ type, t0, t1 }, o));
const POD_SEAT = 310;
const FXD = {};                                               // fx drawers by type: (f, t, a = t - t0, k = 0..1) → draw
const BACK = [], FRONT = [], CAST_BACK = [], CAST_MID = [], CAST_FRONT = [], QA_IGNORE = [];                                  // scene drawers: (t, c) before / after the characters
const near = (i, c) => { const vh = H / c.z; return c.y + vh / 2 > dpTop(i) - 300 && c.y - vh / 2 < dpBot(i) + 300; };                                        // pod seat above the floor when landed

// ------------------------------- keyed tracks for the extra characters and vehicles ---------
// Kt: segments of motion (like action tracks) + stepped state. pos(t) → { x, y, rot }.
class Kt {
  constructor(x, y, st = {}) { this.t = 0; this.x = x; this.y = y; this.rot = 0; this.segs = []; this.st = {}; for (const k in st) this.st[k] = [[-1e9, st[k]]]; }
  at(t) { if (t < this.t - 1e-6) throw new Error(`Kt at(${t}) goes back from ${this.t.toFixed(2)}`); this.t = t; return this; }
  wait(d) { this.t += d; return this; }
  set(o, dt = 0) { for (const k in o) (this.st[k] = this.st[k] || [[-1e9, undefined]]).push([this.t + dt, o[k]]); return this; }
  get(k, t) { const l = this.st[k]; if (!l) return undefined; let v = l[0][1], bt = -Infinity; for (const [tt, vv] of l) if (t >= tt && tt >= bt) { v = vv; bt = tt; } return v; }
  path(d, f) { const t0 = this.t, e = f(t0 + d); this.segs.push({ t0, t1: t0 + d, f }); this.t = t0 + d; this.x = e.x; this.y = e.y; this.rot = e.rot || 0; return this; }
  move(d, x1, y1, ease = 'io', rot1) { const t0 = this.t, x0 = this.x, y0 = this.y, r0 = this.rot, r1 = rot1 == null ? r0 : rot1; return this.path(d, t => { const k = (E[ease] || E.io)(seg(t, t0, t0 + d)); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k), rot: lerp(r0, r1, k) }; }); }
  hop(d, x1, y1 = this.y, h = 160, rot1) { const t0 = this.t, x0 = this.x, y0 = this.y, r0 = this.rot, r1 = rot1 == null ? r0 : rot1; return this.path(d, t => { const a = arc(t, t0, t0 + d, x0, y0, x1, y1, h); return { x: a.x, y: a.y, rot: lerp(r0, r1, seg(t, t0, t0 + d)) }; }); }
  fall(x1, y1, rot1) { const d = Math.max(0.25, Math.sqrt(2 * Math.max(10, y1 - this.y) / 2600)), t0 = this.t, x0 = this.x, y0 = this.y, r0 = this.rot, r1 = rot1 == null ? r0 : rot1; return this.path(d, t => { const k = seg(t, t0, t0 + d); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k * k), rot: lerp(r0, r1, k) }; }); }
  shake(d, amt = 8) { const t0 = this.t, x0 = this.x, y0 = this.y, r = this.rot; return this.path(d, t => ({ x: x0 + Math.sin(t * 70) * amt * (1 - seg(t, t0, t0 + d) * 0.5), y: y0, rot: r })); }
  pos(t) { let s = null; for (const g of this.segs) { if (g.t0 <= t) s = g; else break; } if (!s) return { x: this.segs.length ? this.segs[0].f(this.segs[0].t0).x : this.x, y: this.segs.length ? this.segs[0].f(this.segs[0].t0).y : this.y, rot: 0 }; const p = s.f(Math.min(t, s.t1)); return { x: p.x, y: p.y, rot: p.rot || 0 }; }
}
// sorted segments are required by pos(): every Kt is built in time order (at() enforces it)

// ------------------------------- the cast outside the rig ------------------------------------
const MOLE = new Kt(-700, LN[0] + 260, { expr: 'angry', hands: 'rest', flip: 1, vis: 0, lamp: 1, sx: 1 });
const POD = new Kt(150, LN[0] + 700, { vis: 0, spin: 0, lights: 1, dmg: 0, goo: 0 });   // seat position (Grim's contact point)
const WORM = new Kt(-600, LN[5] - 700, { vis: 0, mouth: 0, expr: 'happy', look: null });
const CARTP = new Kt(1850, LN[4] - 40, { vis: 1 }), CARTG = new Kt(1450, LN[4] - 40, { vis: 1 });
function moleAt(t) { const p = MOLE.pos(t); return { x: p.x, y: p.y, rot: p.rot, expr: MOLE.get('expr', t), hands: MOLE.get('hands', t), flip: MOLE.get('flip', t), vis: MOLE.get('vis', t), lamp: MOLE.get('lamp', t), sx: MOLE.get('sx', t) || 1 }; }

// ------------------------------- held items and hats (drawn in character space) --------------
const PITEM = [[0, 'sandwich']], GITEM = [[0, null]], GHAT = [[0, null]];
const item = (l, t, v) => l.push([t, v]);
const stepv = (l, t) => { let v = l[0][1]; for (const [tt, vv] of l) { if (t >= tt) v = vv; else break; } return v; };
function drawItem(kind, hp, R, side, t) {
  const [x, y] = hp[side];
  switch (kind) {
    case 'sandwich': dpSandwich(x, y - 22, 0.5, side ? 0.2 : -0.2); break;
    case 'map': dpMap(x + (side ? 40 : -40), y - 60, 0.42, MAPOPEN(t), side ? 0.1 : -0.1, t); break;
    case 'cake': rr(x - 34, y - 60, 68, 50, 10, '#ff9ac8', 5); rr(x - 34, y - 70, 68, 16, 8, '#fff', 4); circ(x, y - 80, 10, '#e8203a', 3); break;
    case 'carrot': poly([x - 10, y - 10, x + 10, y - 10, x, y + 50], '#ff8a2a', 4); break;
    case 'rope': X.beginPath(); X.ellipse(x + 50, y - 120, 60, 40, 0.3, 0, TAU); X.strokeStyle = '#d8b878'; X.lineWidth = 10; X.stroke(); line(x, y, x + 20, y - 90, '#d8b878', 10); break;
    case 'sack': { const s = SACK(t); ell(x + (side ? 1 : -1) * (40 + 60 * s), y - 30 - 50 * s, 50 + 140 * s, 50 + 130 * s, '#c8a070', 7); line(x, y, x + (side ? 1 : -1) * 40, y - 70 - 110 * s, '#8a6a3a', 8); for (let k = 0; k < 4; k++) dpDiamond(x + (side ? 1 : -1) * (40 + 60 * s) + (k - 1.5) * 40 * s, y - 70 - 150 * s, 14 + 10 * s, t, k); break; }
    case 'magnet': { X.save(); X.translate(x, y - 40); X.rotate(side ? 0.4 : -0.4); X.beginPath(); X.arc(0, 0, 70, Math.PI, TAU); X.strokeStyle = OL; X.lineWidth = 50; X.stroke(); X.strokeStyle = '#e8303a'; X.lineWidth = 36; X.stroke(); for (const sx of [-1, 1]) rr(sx * 70 - 18, 0, 36, 46, 4, '#d8d8e0', 5); X.restore(); break; }
    case 'gem': dpGem(x, y - 70, 0.55, t, 0.8); break;
    case 'diamond': dpDiamond(x, y - 30, 18, t, 1); break;
    case 'pan': { X.save(); X.translate(x, y); X.rotate(side ? -0.5 : 0.5); rr(-8, -90, 16, 90, 6, '#5a3a1a', 4); ell(0, -150, 70, 66, '#3a3a44', 7); ell(-14, -166, 30, 18, 'rgba(255,255,255,.3)', 0); X.restore(); break; }
    case 'bone': { X.save(); X.translate(x, y - 30); X.rotate(side ? -0.7 : 0.7); rr(-14, -60, 28, 120, 14, '#f4e6c8', 5); circ(0, -60, 20, '#f4e6c8', 5); circ(0, 60, 20, '#f4e6c8', 5); X.restore(); break; }
    case 'fishmouth': { X.save(); X.translate(R * 0.05, R * 0.42); X.rotate(-0.25 + Math.sin(t * 14) * 0.25); dpFish(0, 0, 0.55, 1, t); X.restore(); break; }
    case 'popsicle': rr(x - 18, y - 90, 36, 70, 14, '#7ad8ff', 5); line(x, y - 20, x, y + 10, '#d8a05a', 7); break;
    case 'fish': X.save(); X.translate(x, y - 20); X.rotate(-0.6); dpFish(0, 0, 0.5, 1, t); X.restore(); break;
  }
}
function drawHat(kind, R, t) {
  if (kind === 'skull') dpSkull(R * 0.05, -R * 0.78, 0.5, -0.05, 0.1 + 0.08 * Math.sin(t * 3));
  if (kind === 'cart') { X.save(); X.translate(0, -R * 0.55); X.rotate(Math.PI); dpCart(0, -110, 0, 'front', '#8a8a9a'); X.restore(); }
}
let MAPOPEN = t => 1, SACK = t => 0;
const PIP_HOLD = (hp, R) => { const k = stepv(PITEM, NOW); if (k) drawItem(k, hp, R, 1, NOW); };
const GRIM_HOLD = (hp, R) => { const k = stepv(GITEM, NOW); if (k) drawItem(k, hp, R, 1, NOW); const h = stepv(GHAT, NOW); if (h) drawHat(h, R, NOW); };
const GOO = [[0, 0]];                                       // goo coat on Grim (0..1)

// ------------------------------- tracks -----------------------------------------------------
const P = track('pip', -260, LN[0], { expr: 'happy', set: { faceX: 0.35, hold: PIP_HOLD } });
const G = track('grim', 150, LN[0] + 700, { expr: 'evil', set: { faceX: -0.35, hold: GRIM_HOLD, hidden: true, on: 'pod' } });

// ride helpers: follow a Kt (the rider's contact point = vehicle point + offset)
function ride(tr, kt, d, dx = 0, dy = 0, o = {}) { tr.set({ on: o.on || 'ride', noLean: true }); tr.path(d, t => { const p = kt.pos(t), r = o.rot ? p.rot : 0; return { x: p.x + dx * Math.cos(r) - dy * Math.sin(r), y: p.y + dx * Math.sin(r) + dy * Math.cos(r), rot: o.rot ? p.rot : (o.r || 0), air: o.air || false }; }); return tr; }
// Pip holds the mole's tail while the mole digs head-down (mole rot = π): Pip hangs above
function tailRide(tr, d) { tr.set({ on: 'ride', noLean: true }); tr.path(d, t => { const m = MOLE.pos(t); return { x: m.x + Math.sin(t * 9) * 6, y: m.y - 300 + Math.cos(t * 7) * 6, air: true }; }); return tr; }
// pod drill down from chamber i (seat on its floor) into chamber i + 1 and land
function podDescend(t0, i, x0, x1 = x0, dDrill = 3.2) {
  const yS = LN[i] - POD_SEAT, yIn = dpTop(i + 1) + 260;
  POD.at(t0).set({ spin: 1 }).move(0.5, x0, yS + 80, 'i').move(dDrill, x0, yIn, 'lin').set({ spin: 0.3 }).fall(x1, LN[i + 1] - POD_SEAT).shake(0.3, 6).set({ spin: 0 });
  dpTunnel(x0, LN[i] + 10, dpTop(i + 1) + 80, t0 + 0.3, t0 + 0.5 + dDrill, 330);
  for (let k = 0; k < dDrill; k += 1) cue(t0 + 0.2 + k, 'drill', 0.55);
  return POD.t;
}
// mole digs down (head first) from chamber i into chamber i + 1, Pip on the tail; returns arrival time
function moleDescend(t0, i, x, dDig = 3.4) {
  const L = LN[i];
  MOLE.at(t0).set({ hands: 'dig', expr: 'determined' }).move(0.35, x, L - 30, 'o', Math.PI).move(dDig, x, dpTop(i + 1) + 60, 'lin', Math.PI);
  const tl = MOLE.t; MOLE.set({ hands: 'up', expr: 'joy' }).fall(x, LN[i + 1], TAU).set({ hands: 'rest' }).move(0.01, x, LN[i + 1], 'lin', 0);
  dpTunnel(x, L + 10, dpTop(i + 1) + 80, t0 + 0.3, t0 + 0.35 + dDig, 270);
  for (let k = 0; k < dDig; k += 0.5) cue(t0 + 0.3 + k, 'dig', 0.5, 0.9 + 0.2 * hash(k));
  return tl;
}
