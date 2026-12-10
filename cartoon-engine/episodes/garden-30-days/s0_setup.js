'use strict';
// ===========================================================================
//  Long episode (16:9, ~10 min) — 30 DAYS LOCKED OUT IN THE GARDEN.
//  Day 1: Grim locks Pip out of the house and taunts him through the window. Pip survives in the garden:
//  a cardboard box (ruined by rain), then a treehouse in the apple tree. Grim attacks again and again —
//  hose, leaf blower, robot vacuum, a night raid with a saw, a climb up the rope ladder — and every scheme
//  backfires. Day 30: a storm floods the house, the water washes Grim out, he climbs the tree and knocks
//  at Pip's door (this is the cold open). Pip lets him in. Next morning Pip finds the lost house key,
//  goes inside and locks the door. Grim is out in the garden now.
//  Files: s0 setup · s1 days 1–6 · s2 attacks days 7–20 · s3 days 21–31 · s9 render. One timeline; time
//  stamps are absolute seconds. The cold open replays 0–HOOK_LEN from the storm scene (see s9).
// ===========================================================================
RIG.aura = true; RIG.breath = true; const ACT_SET_SCALE = true;
const LANE = Y30.lane, PL = Y30.plat, LAD = Y30.lad, DOORX = 120, WINX = -290, INY = Y30.inY, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
let NOW = 0;                                   // render time, for held-prop wobble
// world state timelines (kf keys, pushed in time order by the scene files)
const CLOCK = [[0, 8]];                         // hour counter: day d hh:00 = (d - 1) * 24 + hh
const ST = { door: [[0, 0]], light: [[0, 1]], tv: [[0, 0]], curt: [[0, 0]], water: [[0, 0]], gush: [[0, 0]], rain: [[0, 0]], storm: [[0, 0]], flood: [[0, 1720]],
  plat: [[0, 0]], walls: [[0, 0]], roof: [[0, 0]], ladder: [[0, 0]], deco: [[0, 0]], lamp: [[0, 0]], thDoor: [[0, 0]], fire: [[0, 0]], veg: [[0, 0]], swing: [[0, 0]],
  boxX: [[0, Y30.box]], boxSag: [[0, 0]], boxDeco: [[0, 0]], boxWet: [[0, 0]], wood: [[0, 9]], apples: [[0, 1]], rainbow: [[0, 0]], tally: [[0, 0]], patch: [[0, 0]] };
const key = (name, t, v, e) => { ST[name].push([t, v, e]); };
const hold2 = (name, t0, v0, t1, v1, e) => { key(name, t0, v0); key(name, t1, v1, e); };
const stv = (name, t) => kf(t, ST[name]);
const hourAt = t => kf(t, CLOCK);
const clockTo = (t0, t1, h1, e = 'io') => { CLOCK.push([t0, kf(t0, CLOCK)]); CLOCK.push([t1, h1, e]); };
const LIGHTNING = [], BOLTS = [];               // flash times · [t, x]
const SH = [];                                  // shot list (framing.js)
const shot = (t, o) => SH.push(Object.assign({ t }, o));
const wide = (t, x, y, z, o = {}) => shot(t, Object.assign({ x, y, z }, o));
const MUSIC = []; const music = (t0, t1, style) => MUSIC.push({ t0, t1, style });

// ------------------------------- held props (drawn in the hand, character space) ----
const HOLD = {
  can: (i, tilt) => hp => can30(hp[i][0] + (i ? 24 : -24), hp[i][1] - 16, typeof tilt === 'function' ? tilt(NOW) : tilt || 0),
  key: i => hp => { const [x, y] = hp[i], a = Math.sin(NOW * 5) * 0.35; line(x, y, x + Math.sin(a) * 40, y + Math.cos(a) * 40, '#e8e0c8', 3); key30(x + Math.sin(a) * 54, y + Math.cos(a) * 54, Math.PI / 2 - a, 0.8); },
  cookie: i => hp => { circ(hp[i][0], hp[i][1] - 10, 26, '#d8a05a', 5); for (let k = 0; k < 4; k++) circ(hp[i][0] - 10 + (k % 2) * 16, hp[i][1] - 18 + (k >> 1) * 14, 4, '#5a3a1a', 0); },
  stone: i => hp => ell(hp[i][0], hp[i][1] - 6, 18, 13, '#a8a8b8', 4),
  plank: () => hp => plank30((hp[0][0] + hp[1][0]) / 2, Math.min(hp[0][1], hp[1][1]) - 20, 0, 230),
  hammer: i => hp => hammer30(hp[i][0], hp[i][1], -0.6 + Math.sin(NOW * 16) * 0.5),
  nozzle: (i, rot) => hp => nozzle30(hp[i][0], hp[i][1], typeof rot === 'function' ? rot(NOW) : rot || 0),
  umbrella: (i, tilt = 0) => hp => { const [x, y] = hp[i]; X.save(); X.translate(x, y); X.rotate(typeof tilt === 'function' ? tilt(NOW) : tilt); line(0, 20, 0, -170, '#6a4a2a', 7); X.beginPath(); X.moveTo(-130, -150); X.quadraticCurveTo(0, -290, 130, -150); for (let k = 0; k < 4; k++) X.quadraticCurveTo(100 - k * 65, -170, 65 - k * 65, -150); X.closePath(); sty('#ff5a7a', 6); X.fill(); X.stroke(); line(0, -265, 0, -150, 'rgba(255,255,255,.4)', 4); X.restore(); },
  stick: (i, food, roast) => hp => stick30(hp[i][0], hp[i][1], i ? -0.35 : Math.PI + 0.35, food, typeof roast === 'function' ? roast(NOW) : roast || 0),
  blower: (i, on) => hp => blower30(hp[i][0] + (i ? 10 : -10), hp[i][1] + 10, i ? 1 : -1, typeof on === 'function' ? on(NOW) : on || 0, NOW),
  saw: i => hp => saw30(hp[i][0], hp[i][1], i ? Math.sin(NOW * 18) * 0.15 : Math.PI + Math.sin(NOW * 18) * 0.15),
  towel: () => (hp, R) => { X.save(); X.translate(0, -R * 0.75); towel30(0, 0, 1.1); X.restore(); },
  bucketHead: () => (hp, R) => { X.save(); X.translate(0, -R * 0.35); X.scale(1.6, 1.6); bucket30(0, 0, Math.PI, 0); X.restore(); },
  apple: i => hp => { circ(hp[i][0], hp[i][1] - 12, 22, '#e8343a', 5); line(hp[i][0], hp[i][1] - 32, hp[i][0] + 4, hp[i][1] - 44, '#5a3a1a', 4); },
  seed: i => hp => circ(hp[i][0], hp[i][1] - 6, 9, '#8a6a3a', 3),
  rope: i => hp => { line(hp[i][0], hp[i][1], hp[i][0] - 30, hp[i][1] + 120, '#d8c098', 7); },
  lamp: i => hp => { const [x, y] = hp[i]; line(x, y, x, y + 26, OL, 4); rr(x - 22, y + 26, 44, 56, 10, '#ffd890', 5); glow30(x, y + 54, 160, '255,210,130', 0.8); },
};
const SIDE = tr => (tr.dir > 0 ? 1 : 0);

// ------------------------------- tracks -------------------------------------------
// Pip starts inside the house, Grim inside too (both hidden until day 1 starts)
const P = track('pip', DOORX, LANE, { expr: 'happy', set: { faceX: 0.35, hidden: true } });
const G = track('grim', DOORX + 30, LANE, { expr: 'evil', set: { faceX: 0.35, hidden: true } });
// helpers: go inside the house (hidden, then seen through the window) / come out of the door
function intoHouse(tr) { tr.hide().set({ inside: true }).teleport(WINX, INY); return tr; }
function outOfHouse(tr, x = DOORX + 20) { tr.set({ inside: undefined }).teleport(x, LANE).show(); return tr; }
function climbUp(tr, d = 1.6) { const t0 = tr.t, x = LAD; tr.set({ on: 'ladder' }); tr.path(d, t => { const k = seg(t, t0, t0 + d); return { x: x + Math.sin(k * 18) * 6, y: lerp(LANE, PL, E.sm(k)), rot: Math.sin(k * 18) * 0.06 }; }); tr.set({ on: 'plat' }); return tr; }
function climbDown(tr, d = 1.4) { const t0 = tr.t, x = LAD; tr.set({ on: 'ladder' }); tr.path(d, t => { const k = seg(t, t0, t0 + d); return { x: x + Math.sin(k * 16) * 6, y: lerp(PL, LANE, E.sm(k)) }; }); tr.set({ on: undefined }); return tr; }
function shiver(tr, d, amt = 0.05) { const t0 = tr.t, x = tr.x, y = tr.y; tr.path(d, t => ({ x: x + Math.sin(t * 60) * 3, y, rot: Math.sin(t * 47) * amt })); return tr; }
function knock(tr, n = 3, gap = 0.25, g = 0.9) { const t0 = tr.t, i = SIDE(tr); for (let k = 0; k < n; k++) { tr.hands(tr.handPose(i, 1.45, -0.55), 0.06, k * gap); tr.hands(tr.handPose(i, 1.15, -0.45), 0.06, k * gap + gap * 0.5); tr.cue('knock', g, 0.95 + 0.1 * hash(t0 + k), k * gap + 0.05); } tr.wait(n * gap + 0.1).hands(null, 0.15); return tr; }
function hammerOn(tr, d, rate = 0.32) { const i = SIDE(tr); tr.set({ hold: HOLD.hammer(i) }).hands(tr.handPose(i, 1.3, -0.6), 0.1); for (let k = 0.1; k < d; k += rate) tr.cue('hammer', 0.7, 0.9 + 0.2 * hash(tr.t + k), k); tr.wait(d).hands(null, 0.15).set({ hold: undefined }); return tr; }
