'use strict';
// ===========================================================================
//  Episode 16 — MYSTERY EGG (starry attic). A glowing egg shoots in through the window and lands in Pip's cradle.
//  Grim snatches it with an extending grabber arm; Pip's jump bounces off Grim; Pip pulls the rug and catches the
//  egg. Grim unveils a vortex cannon with a mini black hole that sucks the attic in; Pip clings to the post,
//  catches the sliding beanbag and throws it into the funnel. The plugged cannon swells, spins round and blasts
//  everything back at Grim, burying him. The egg finally hatches: a tiny star baby. It flies to the cannon and
//  presses the button: Grim is sucked into the jar and spins there.
//  Curiosity line: what is inside the egg? (knocks, cracks, glow; revealed only at 28.8 s)
//  Look: 2D characters on a 2.5D attic (perspective ceiling and plank floor, parallax night window).
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;
const T_END = 37.6; window.T_TOTAL = T_END;
const LANE = OB.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };

// ------------------------------- places / beats --------------------------------
const CRX = 820, POST = OB.post, RUG0 = 1820, RUG1 = 1560, LAMPX = 1120, CN0 = 2330, CNX = 2150, PILEX = 2720, FRAMEX = 1450, POTX = 1640;
const LAND = 1.3, KNOCK = [2.4, 2.75], PICK = 3.15, GPICK = 4.5, EXT = [5.6, 6.1], RET = 6.6, RAISE = [9.0, 9.35], LOWER = [10.8, 11.2];
const YANK = 13.2, DROP = 13.25, CATCH = 14.2, PLACE = 16.25, SHEET = 16.9, PUSH = [17.3, 18.2], LEVER = 19.0, MAX = 22.0;
const BBCATCH = 22.8, BBTHROW = 23.5, PLUG = 24.0, SPIN = [24.4, 24.9], BLAST = 25.0, CRACKS = [26.3, 27.3, 27.9], HATCH = 28.8;
const BABYFLY = [30.2, 30.7], BABYGO = [31.9, 32.8], PRESS = 33.3, SUCK = [33.4, 34.4], PRESSED = 36.6;

// ------------------------------- egg helpers ---------------------------------------
const hug = d => [[d * 0.3, 0.25], [d * 1.15, 0.1]];
function eggAtPip(t) { const s = evalChar('pip', t), d = (s.faceX || 0) < 0 ? -1 : 1; return [s.x + d * 0.72 * PR, s.y - PR + 58]; }   // world bottom of the held egg
const EGG_HELD = 0.6, EGG_CR = 0.82;
function eggWhere(t) {
  if (t < LAND) return 'fly'; if (t < PICK) return 'cradle'; if (t < EXT[1]) return 'pip'; if (t < DROP) return 'claw';
  if (t < CATCH) return 'arc'; if (t < PLACE) return 'pip'; if (t < HATCH) return 'cradle'; return 'hatched';
}
const cradleRock = t => (t > LEVER && t < PLUG ? 0.05 * Math.sin(t * 13) * (0.6 + 0.4 * seg(t, MAX, MAX + 0.4)) : 0) + (t < LAND + 0.6 && t > LAND ? 0.08 * Math.sin((t - LAND) * 18) * (1 - seg(t, LAND, LAND + 0.6)) : 0) + (t > HATCH - 0.6 && t < HATCH ? 0.05 * Math.sin(t * 40) : 0);
function eggCrack(t) { let c = 0; for (const [i, tc] of CRACKS.entries()) if (t > tc) c = (i + 1) * 0.3; return Math.min(1, c + (t > HATCH - 0.5 ? 0.1 : 0)); }
function eggWiggle(t) { let w = 0; for (const tk of KNOCK) if (t > tk && t < tk + 0.25) w += 0.18 * Math.sin((t - tk) * 50) * (1 - (t - tk) / 0.25); for (const tc of CRACKS) if (t > tc && t < tc + 0.3) w += 0.2 * Math.sin((t - tc) * 45) * (1 - (t - tc) / 0.3); if (t > HATCH - 0.6 && t < HATCH) w += 0.15 * Math.sin(t * 55); if (t > LEVER && t < PLUG) w += 0.1 * Math.sin(t * 21); return w; }
function eggCradlePos(t) { const r = cradleRock(t); return [CRX + Math.sin(r) * 80, LANE - 78]; }

// ------------------------------- grabber --------------------------------------------
const CLAWT = (() => null)();   // computed lazily (needs tracks)
let EGT = null;
function grabberTip(t, g) {
  const h = handWorld('grim', t, 0, g), rest = [h[0] - 150, h[1] - 40];
  if (!EGT) { const e = eggAtPip(EXT[1]); EGT = [e[0], e[1] - 95]; }
  if (t < EXT[0]) return [h[0] - 110, h[1]];
  if (t < EXT[1]) { const k = E.o(seg(t, EXT[0], EXT[1])); return [lerp(h[0] - 110, EGT[0], k), lerp(h[1], EGT[1], k)]; }
  if (t < RET) { const k = E.io(seg(t, EXT[1], RET)); return [lerp(EGT[0], rest[0], k), lerp(EGT[1], rest[1], k)]; }
  if (t < RAISE[0]) return [rest[0], rest[1] + 6 * Math.sin(t * 5)];
  const up = [h[0] - 90, h[1] - 600];
  if (t < RAISE[1]) { const k = E.o(seg(t, RAISE[0], RAISE[1])); return [lerp(rest[0], up[0], k), lerp(rest[1], up[1], k)]; }
  if (t < LOWER[0]) return [up[0] + 10 * Math.sin(t * 6), up[1]];
  if (t < LOWER[1]) { const k = E.io(seg(t, LOWER[0], LOWER[1])); return [lerp(up[0], rest[0], k), lerp(up[1], rest[1], k)]; }
  return [rest[0], rest[1] + 6 * Math.sin(t * 5)];
}
const grabOpen = t => t > EXT[0] && t < EXT[1] ? 1 : t > DROP && t < DROP + 0.3 ? 1 : 0.15;
const GRAB_FLOOR = [1850, LANE - 22];
function grabberLoose(t) {   // after Grim drops it in the flip
  const g = evalChar('grim', DROP), h = handWorld('grim', DROP, 0, g), tip = grabberTip(DROP, g), c0 = [(h[0] + tip[0]) / 2, (h[1] + tip[1]) / 2];
  const k = seg(t, DROP, DROP + 0.5), a = arc(t, DROP, DROP + 0.5, c0[0], c0[1], GRAB_FLOOR[0], GRAB_FLOOR[1], 80); return { x: a.x, y: a.y, rot: lerp(Math.atan2(tip[1] - h[1], tip[0] - h[0]), 0, k) };
}

// ------------------------------- cannon ----------------------------------------------
function cnState(t) {
  let x = CN0, face = -1, power = 0, bulge = 0, red = 0, shake = 0, lever = 0, sheet = t < SHEET ? 1 : 0, button = false;
  if (t > PUSH[0]) x = lerp(CN0, CNX, E.io(seg(t, PUSH[0], PUSH[1])));
  if (t > LEVER) { lever = t < MAX ? 0.5 : 1; power = 0.6 * E.o(seg(t, LEVER, LEVER + 0.6)) + 0.4 * seg(t, MAX, MAX + 0.4); shake = 2 + 4 * power; }
  if (t > PLUG) { power *= 1 - 0.85 * seg(t, PLUG, PLUG + 0.3); bulge = E.i2(seg(t, PLUG, BLAST)); red = seg(t, SPIN[0], BLAST); shake = 4 + 10 * bulge; }
  if (t > SPIN[0]) face = -Math.cos(Math.PI * E.io(seg(t, SPIN[0], SPIN[1])));
  if (t > BLAST) { bulge = 1 - seg(t, BLAST, BLAST + 0.15); red = 1 - seg(t, BLAST, BLAST + 0.3); power = 0.6 * (1 - seg(t, BLAST, BLAST + 0.6)); shake = 14 * (1 - seg(t, BLAST, BLAST + 0.5)); x = CNX - 60 * Math.sin(Math.PI * seg(t, BLAST, BLAST + 0.4)); }
  if (t > PRESS) { button = t < PRESS + 0.3; power = E.o(seg(t, PRESS, PRESS + 0.4)); shake = 3; }
  return { x, y: LANE, face, power, bulge, red, shake, lever, sheet, button };
}
const mouthAt = t => { const s = cnState(t); return obCannonMouth(s.x, s.y, s.face < 0 ? -1 : 1); };

// ------------------------------- sucked items -----------------------------------------
const ITEMS = [
  { id: 'slipper', kind: 'slipper', x: 1700, y: LANE - 22, t0: 19.45, slot: [2820, LANE - 6, 0.2] },
  { id: 'grabber', kind: 'grabber', x: GRAB_FLOOR[0], y: GRAB_FLOOR[1], t0: 19.8, slot: [2880, LANE - 24, -0.2] },
  { id: 'book0', kind: 'book', x: 157, y: 930, t0: 20.1, slot: [2615, LANE - 10, 1.4] },
  { id: 'frame', kind: 'frame', x: FRAMEX, y: 1060, t0: 20.45, slot: [2815, LANE - 70, -0.25] },
  { id: 'planet', kind: 'planet', x: 2080, y: 810, t0: 20.8, slot: [2550, LANE - 42, 0] },
  { id: 'shade', kind: 'shade', x: LAMPX, y: LANE - 420, t0: 21.3, slot: [2905, LANE - 42, 0.35] },
  { id: 'rocket', kind: 'rocket', x: 450, y: 920, t0: 21.7, slot: [2770, LANE - 58, 1.2] },
  { id: 'pot', kind: 'pot', x: POTX, y: LANE - 30, t0: 22.3, slot: null },
  { id: 'book2', kind: 'book2', x: 191, y: 930, t0: 22.6, slot: [2690, LANE - 64, -0.6] },
];
for (const it of ITEMS) { it.d = 0.5 + Math.hypot(it.x - 1900, it.y - 1350) / 3200; it.tb = BLAST + 0.06 + ITEMS.indexOf(it) * 0.08; }
const gone = id => { const it = ITEMS.find(i => i.id === id); return it && NOW > it.t0; };
function potHead(t) { const g = evalChar('grim', t); return [g.x + 10, g.y - 2 * GR - 18]; }
function itemState(it, t) {
  if (t < it.t0) return { x: it.x, y: it.y, s: 1, rot: 0, rest: true };
  const M = [1900, 1350];
  if (t < it.t0 + it.d) { const k = seg(t, it.t0, it.t0 + it.d), e = E.i2(k), dx = M[0] - it.x, dy = M[1] - it.y, L = Math.hypot(dx, dy), sw = Math.sin(k * Math.PI) * Math.min(160, L * 0.2) * Math.sin(k * 9 + it.t0);
    return { x: lerp(it.x, M[0], e) - dy / L * sw, y: lerp(it.y, M[1], e) + dx / L * sw, s: 1 - 0.75 * k * k * k, rot: k * 9 }; }
  if (t < it.tb) return null;   // inside the jar
  const m = mouthAt(it.tb);
  const slot = it.slot || [...potHead(it.tb + 0.4), 0.25];
  if (t < it.tb + 0.4) { const a = arc(t, it.tb, it.tb + 0.4, m[0], m[1], slot[0], slot[1], 120); return { x: a.x, y: a.y, s: 0.4 + 0.6 * seg(t, it.tb, it.tb + 0.15), rot: (1 - a.k) * 8 + slot[2] * a.k }; }
  if (!it.slot) { if (t < SUCK[0]) { const [hx, hy] = potHead(t); return { x: hx, y: hy, s: 1, rot: 0.25 + 0.05 * Math.sin(t * 3) }; } const [hx, hy] = potHead(SUCK[0]); const k = seg(t, SUCK[0], SUCK[0] + 0.35); return { x: lerp(hx, hx + 60, k), y: lerp(hy, LANE - 30, E.i2(k)), s: 1, rot: lerp(0.25, 1.4, k) }; }
  return { x: slot[0], y: slot[1], s: 1, rot: slot[2] };
}

// ------------------------------- beanbag ------------------------------------------------
const BB0 = 600;
function bbState(t) {
  if (t < 19.6) return { x: BB0, y: LANE + 10, rot: 0, sq: 0 };
  if (t < BBCATCH) { const k = seg(t, 19.6, BBCATCH), e = k * k * (0.4 + 0.6 * k); return { x: lerp(BB0, 1440, e), y: LANE + 10 - 12 * Math.abs(Math.sin(t * 9)) * k, rot: 0.1 * Math.sin(t * 11), sq: 0.05 * Math.sin(t * 15) }; }
  const p = evalChar('pip', Math.min(t, BBTHROW)), h = handWorld('pip', Math.min(t, BBTHROW), 1, p), held = [h[0] + 70, h[1] + 70];
  if (t < BBTHROW) return { x: held[0] + 8 * Math.sin(t * 25), y: held[1], rot: 0.2 + 0.1 * Math.sin(t * 19), sq: 0.1 * Math.sin(t * 17), s: 0.85 };
  const m0 = obCannonMouth(CNX, LANE, -1);
  if (t < PLUG) { const a = arc(t, BBTHROW, PLUG, held[0], held[1], m0[0] - 40, m0[1] + 60, 220); return { x: a.x, y: a.y, rot: a.k * 5, sq: 0, s: 0.85 - 0.15 * a.k }; }
  if (t < BLAST) { const m = mouthAt(t), s = cnState(t), f = s.face < 0 ? -1 : 1; return { x: m[0] + f * 20, y: m[1] + 60, rot: f * 1.57, sq: 0.25 + 0.08 * Math.sin(t * 30), s: 0.7 }; }
  const m = mouthAt(BLAST), g = evalChar('grim', BLAST + 0.12);
  if (t < BLAST + 0.12) { const k = seg(t, BLAST, BLAST + 0.12); return { x: lerp(m[0], g.x - 30, k), y: lerp(m[1] + 60, g.y - 20, k), rot: 1.57, sq: -0.2, s: 0.8 }; }
  const a = arc(t, BLAST + 0.12, BLAST + 0.6, g.x - 30, g.y - 20, 2500, LANE + 12, 160); return { x: a.x, y: a.y, rot: lerp(1.57, 0, a.k), sq: a.k > 0.95 ? 0.15 : 0, s: 0.8 };
}

// ------------------------------- baby ------------------------------------------------------
function babyState(t) {
  if (t < HATCH) return null;
  const base = eggCradlePos(t); const bx = base[0], by = base[1] - 10;
  if (t < BABYFLY[0]) { const k = E.back(seg(t, HATCH, HATCH + 0.4)); const ex = t < 29.5 ? 'wow' : t < 29.7 ? 'blink' : 'happy'; return { x: bx, y: by - 70 * k, s: 0.4 + 0.6 * k, ex, wing: t < 29.8 ? 0 : undefined, f: 1, sq: t > 29.8 && t < 30.1 ? 0.12 * Math.sin((t - 29.8) * 30) : 0 }; }
  const p = evalChar('pip', t), head = [p.x + 10, p.y - 2 * PR + 8];
  if (t < BABYFLY[1]) { const a = arc(t, BABYFLY[0], BABYFLY[1], bx, by - 70, head[0], head[1], 120); return { x: a.x, y: a.y, s: 1, ex: 'happy', f: 1 }; }
  const jarTop = [CNX, LANE + OBC.jarY - OBC.jarR - 26];
  if (t < BABYGO[0]) return { x: head[0], y: head[1] + 4 * Math.sin(t * 8), s: 1, ex: t < 31.5 ? 'giggle' : 'wow', f: t < 31.5 ? -1 : 1, wing: t < 31.5 ? 0.2 : undefined, rot: t < 31.5 ? 0.15 * Math.sin(t * 6) : 0 };
  if (t < BABYGO[1]) { const a = arc(t, BABYGO[0], BABYGO[1], head[0], head[1], jarTop[0], jarTop[1], 260); return { x: a.x, y: a.y, s: 1, ex: 'happy', f: 1 }; }
  const btn = [CNX + 60, LANE - 160];
  if (t < PRESS) { const a = arc(t, 33.0, PRESS, jarTop[0], jarTop[1], btn[0], btn[1], 80); return t < 33.0 ? { x: jarTop[0], y: jarTop[1], s: 1, ex: 'giggle', f: 1, wing: 0.1 } : { x: a.x, y: a.y, s: 1, ex: 'happy', f: 1, wing: 0.1 }; }
  if (t < 34.0) return { x: btn[0], y: btn[1], s: 1, ex: 'wow', f: -1, sq: t < PRESS + 0.2 ? 0.2 * (1 - seg(t, PRESS, PRESS + 0.2)) : 0 };
  if (t < 34.5) { const a = arc(t, 34.0, 34.5, btn[0], btn[1], CNX - 60, jarTop[1] + 40, 120); return { x: a.x, y: a.y, s: 1, ex: 'happy', f: 1 }; }
  const hop = t > 36.7 ? Math.abs(Math.sin((t - 36.7) * 7)) * 50 : 0, flip = t > 36.75 && t < 37.2 ? TAU * E.io(seg(t, 36.75, 37.2)) : 0;
  return { x: CNX - 60, y: jarTop[1] + 40 - hop + 6 * Math.sin(t * 6), s: 1, ex: 'giggle', f: 1, rot: flip };
}

// ------------------------------- Pip -----------------------------------------------------
const P = track('pip', 600, LANE, { expr: 'sleep' }).face(1);
P.at(1.55).hopTo(1010, { n: 1, h: 170, d: 0.5 });
P.at(6.35).hopTo(1180, { n: 1, h: 50, d: 0.35, antic: false });
P.at(8.4).run(1540, { d: 0.45, antic: false });
P.at(8.95).jumpTo(1560, LANE, { h: 300, d: 0.75 });
P.knockback(-300, { h: 110, d: 0.55, bounces: 1 });
P.at(11.9).hopTo(1420, { n: 1, h: 50, d: 0.35 });
P.at(YANK).path(0.3, t => { const k = seg(t, YANK, YANK + 0.3); return { x: lerp(1420, 1300, E.o(k)), y: LANE, rot: -0.2 * Math.sin(k * Math.PI), sx: 1 + 0.1 * Math.sin(k * Math.PI) }; });
P.at(13.6).hopTo(1390, { n: 1, h: 50, d: 0.3, antic: false }).face(1);
P.at(15.55).hopTo(1010, { n: 2, h: 60, d: 0.55 });
P.at(17.3).hopTo(1400, { n: 2, h: 60, d: 0.5 });
P.at(19.1).path(4.9, t => {
  const a = seg(t, 19.1, 19.5) * (1 - seg(t, 23.82, 24.0)), p = 0.6 + 0.4 * seg(t, MAX, MAX + 0.4);
  return { x: 1400 + 4 * a * p * Math.sin(t * 7), y: LANE - 30 * a * p - 6 * a * Math.abs(Math.sin(t * 9)), rot: a * (0.1 + 0.06 * p) + 0.04 * a * Math.sin(t * 19), sx: 1 + 0.15 * a * p, sy: 1 - 0.08 * a * p, air: false, noLean: a > 0.05 };
});
P.at(26.35).hopTo(1010, { n: 2, h: 60, d: 0.55 });
P.at(33.4).hopTo(1850, { n: 4, h: 60, d: 0.9 });
P.at(35.5).hopTo(1862, { n: 1, h: 90, d: 0.4 });
P.at(36.6).hopTo(1850, { n: 1, h: 110, d: 0.45, antic: false });
// acting
AT(P, 0.1, p => p.vo('hum', { pitch: 0.7, dt: 0.05 }));
AT(P, 0.8, p => p.expr('shock').impact(0.2).look([1200, LANE - 100]).vo('gasp'));
AT(P, 1.2, p => p.expr('confused').look([CRX, LANE - 100]));
AT(P, 2.2, p => p.look([CRX, LANE - 120]).expr('confused').hands([[-0.9, 0.0], [0.6, 0.3]], 0.2));
AT(P, KNOCK[0], p => p.expr('shock').impact(0.1));
AT(P, 2.85, p => p.expr('excited').vo('huh', { pitch: 1.2 }));
AT(P, PICK - 0.25, p => p.hands([[-1.3, 0.5], [-0.8, 0.6]], 0.2));
AT(P, PICK, p => p.set({ hold: eggHold }).hands(hug(1), 0.25).expr('joy').vo('aww', { dt: 0.15 }));
AT(P, 3.9, p => p.vo('hum', { pitch: 1.1 }));
AT(P, 5.0, p => p.expr('happy'));
AT(P, EXT[1] - 0.15, p => p.expr('shock').look([1700, LANE - 200]));
AT(P, EXT[1], p => p.set({ hold: undefined }).hands([[0.6, -0.9], [1.25, -0.6]], 0.08).vo('whoa'));
AT(P, 6.9, p => p.hands(null, 0.3).expr('sad').look([1700, LANE - 220]));
AT(P, 7.7, p => p.expr('angry').vo('grr', { pitch: 1.2 }).impact(0.15));
AT(P, 8.95, p => p.expr('determined').hands([[0.6, -1.3], [1.1, -1.4]], 0.15));
AT(P, 9.85, p => p.expr('shock').hands(null, 0.2).vo('oof'));
AT(P, 10.35, p => p.set({ dizzy: 1 }).expr('strain'));
AT(P, 11.2, p => p.set({ dizzy: undefined }).expr('angry').look([RUG0 - 300, LANE + 20]));
AT(P, 11.55, p => p.expr('evil').vo('giggle', { n: 4 }));
AT(P, 12.4, p => p.hands([[0.4, 0.7], [1.15, 0.85]], 0.15).expr('strain'));
AT(P, YANK, p => p.hands([[-0.2, 0.4], [0.7, 0.5]], 0.08).vo('strain', { d: 0.3 }));
AT(P, 13.55, p => p.hands(hug(1), 0.2).expr('excited').look([1700, LANE - 400]));
AT(P, CATCH, p => p.set({ hold: eggHold }).expr('joy').impact(0.2).vo('yay'));
AT(P, 15.3, p => p.look([2500, LANE - 120]).expr('confused'));
AT(P, 15.5, p => p.hands(hug(-1), 0.2));
AT(P, PLACE - 0.2, p => p.hands([[-1.3, 0.55], [-0.6, 0.6]], 0.15));
AT(P, PLACE, p => p.set({ hold: undefined }).hands(null, 0.3).expr('happy'));
AT(P, SHEET + 0.1, p => p.expr('shock').look([2400, LANE - 250]));
AT(P, 17.9, p => p.expr('determined').look([2150, LANE - 250]));
AT(P, LEVER + 0.15, p => p.expr('shock').hands([[-1.25, -0.5], [1.15, -0.6]], 0.15).vo('whoa'));
for (let t = 19.5; t < BBCATCH - 0.1; t += 0.24) AT(P, t, pp => pp.hands([[-1.25, -0.5], [1.2, -0.75]], 0.1).hands([[-1.25, -0.5], [1.1, -0.45]], 0.1, 0.12));
AT(P, 19.6, p => p.expr('strain').vo('strain', { d: 1.2 }));
AT(P, 21.2, p => p.expr('scared').look([CRX, LANE - 100]));
AT(P, MAX + 0.2, p => p.expr('strain').vo('scream', { d: 0.6, pitch: 1.2 }));
AT(P, 22.6, p => p.look([1200, LANE - 40]).expr('shock'));
AT(P, BBCATCH, p => p.hands([[-1.25, -0.5], [1.15, -0.1]], 0.1).impact(0.2).expr('strain'));
AT(P, 23.1, p => p.look([1900, 1350]).expr('evil').vo('giggle', { n: 3 }));
AT(P, BBTHROW, p => p.hands([[-1.25, -0.5], [1.2, -1.2]], 0.08).cue('whoosh', 0.5, 1.2));
AT(P, PLUG, p => p.hands(null, 0.25).expr('happy').impact(0.25));
AT(P, 24.5, p => p.expr('scared').hands([[-0.45, -0.75], [0.45, -0.75]], 0.15));
AT(P, 25.6, p => p.hands(null, 0.25).expr('laugh').vo('laugh', { n: 5 }).look([PILEX, LANE - 150]));
AT(P, 26.2, p => p.look([CRX, LANE - 100]).expr('shock'));
AT(P, 27.1, p => p.expr('excited').look([CRX, LANE - 120]));
AT(P, CRACKS[2], p => p.expr('shock').impact(0.1));
AT(P, 28.3, p => p.expr('excited').hands([[-0.6, -0.4], [0.3, -0.5]], 0.15));
AT(P, HATCH + 0.05, p => p.expr('shock').impact(0.25).vo('gasp'));
AT(P, 29.7, p => p.expr('touched').hands(null, 0.3).vo('aww'));
AT(P, BABYFLY[1], p => p.expr('joy').impact(0.15).look([1010, LANE - 400]).vo('giggle', { n: 5 }));
AT(P, 31.6, p => p.look([PILEX, LANE - 150]).expr('confused'));
AT(P, 32.3, p => p.look([CNX, LANE - 300]));
AT(P, PRESS + 0.1, p => p.expr('shock'));
AT(P, 34.6, p => p.expr('laugh').vo('laugh', { n: 7 }).look([CNX, LANE - 250]));
AT(P, 35.9, p => p.expr('joy').hands([[-0.7, -1.3], [0.7, -1.3]], 0.15));
AT(P, 36.4, p => p.hands(null, 0.3));
AT(P, 37.1, p => p.expr('laugh').vo('giggle', { n: 4 }));
P.build();

// ------------------------------- Grim ----------------------------------------------------
const G = track('grim', 2620, LANE, { expr: 'bored' }).face(1).look([2700, 1150]);
G.at(4.75).hopTo(1700, { n: 3, h: 60, d: 0.75 });
G.at(YANK).path(1.0, t => { const k = seg(t, YANK, YANK + 1.0), a = arc(t, YANK, YANK + 1.0, 1700, LANE, 1950, LANE, 230); return { x: a.x, y: a.y, air: k > 0.02 && k < 0.98, rot: -TAU * E.io(k) }; });
G.impact(0.4);
G.at(15.6).run(2560, { d: 0.5, antic: false });
G.at(PUSH[0]).walkTo(2380, { d: PUSH[1] - PUSH[0] });
G.at(24.45).hopTo(2470, { n: 1, h: 40, d: 0.3, antic: false, face: false });
G.at(BLAST).knockback(PILEX - 2470, { h: 80, d: 0.5, bounces: 0 });
G.at(SUCK[0]).path(SUCK[1] - SUCK[0], t => { const k = seg(t, SUCK[0], SUCK[1]), m = mouthAt(SUCK[0] + 0.2); return { x: lerp(PILEX, m[0], E.i2(k)), y: lerp(LANE, m[1] + GR * 0.4, E.i2(k)), air: true, rot: k * 6 }; });
G.path(T_END + 0.5 - SUCK[1], t => ({ x: CNX, y: LANE + OBC.jarY + GR, air: true }));
// acting
AT(G, 0.2, g => g.hands([[0.9, -0.5], [1.2, -0.3]], 0.2));
for (let t = 0.5; t < 3.4; t += 0.35) AT(G, t, g => g.hands([[0.95, -0.55], [1.25, -0.25]], 0.08).hands([[0.85, -0.45], [1.15, -0.4]], 0.08, 0.16).cue('tap', 0.18, 1.3 + 0.2 * hash(t)));
AT(G, 3.6, g => g.hands(null, 0.2).face(-1).look([1010, LANE - 120]).expr('confused'));
AT(G, 4.0, g => g.expr('evil').vo('giggle', { dt: 0.05 }));
AT(G, GPICK - 0.2, g => g.face(1).hands([[0.5, -0.3], [1.2, -0.5]], 0.15));
AT(G, GPICK, g => g.face(-1).hands([[-1.05, -0.15], [0.6, 0.2]], 0.15).cue('click', 0.5));
AT(G, EXT[0] - 0.1, g => g.expr('evil').look([1010, LANE - 120]).cue('slide_up', 0.6, 1.2));
AT(G, RET, g => g.expr('laugh').vo('laugh', { n: 4 }).look([1550, LANE - 150]));
AT(G, 7.5, g => g.expr('tongue').cue('raspberry', 0.6));
AT(G, 8.3, g => g.expr('evil').look([1300, LANE - 100]));
AT(G, RAISE[0], g => g.hands([[-0.8, -0.85], [0.6, 0.2]], 0.15).expr('excited'));
AT(G, 9.8, g => g.impact(0.35).expr('laugh').vo('laugh', { n: 5 }));
AT(G, LOWER[0], g => g.hands([[-1.05, -0.15], [0.6, 0.2]], 0.2).expr('evil'));
AT(G, 11.6, g => g.look([1700, LANE - 300]).expr('happy').vo('hum', { pitch: 0.8 }));
AT(G, YANK, g => g.expr('shock').vo('whoa').hands([[-1.2, -0.9], [1.2, -0.9]], 0.06));
AT(G, 14.25, g => g.set({ dizzy: 1 }).expr('strain').hands(null, 0.3));
AT(G, 15.1, g => g.set({ dizzy: undefined, steam: 1 }).expr('angry').vo('grr', { d: 0.6 }));
AT(G, 15.6, g => g.set({ steam: undefined }));
AT(G, 16.6, g => g.face(-1).expr('evil').hands([[-0.8, -1.1], [0.2, -1.2]], 0.15));
AT(G, SHEET, g => g.hands([[0.6, -1.3], [1.2, -1.0]], 0.1).vo('laugh', { n: 3 }));
AT(G, PUSH[0] - 0.1, g => g.hands([[-1.1, -0.1], [-0.7, 0.1]], 0.15).expr('strain'));
AT(G, PUSH[1], g => g.hands(null, 0.2).expr('evil').look([1335, LANE - 120]).vo('giggle', { n: 4 }));
AT(G, LEVER - 0.3, g => g.hands([[-1.1, -0.6], [0.6, 0.1]], 0.15));
AT(G, LEVER, g => g.hands([[-0.9, -0.2], [0.6, 0.1]], 0.1).expr('excited').impact(0.1));
AT(G, 19.8, g => g.expr('laugh').vo('laugh', { n: 8 }));
AT(G, MAX - 0.3, g => g.hands([[-1.1, -0.5], [0.6, 0.1]], 0.12).expr('evil'));
AT(G, MAX, g => g.hands([[-0.75, 0.05], [0.6, 0.1]], 0.1).impact(0.15).vo('laugh', { n: 6, pitch: 0.9 }));
AT(G, PLUG + 0.1, g => g.hands(null, 0.2).expr('confused').look([2000, 1350]));
AT(G, 24.45, g => g.expr('shock').vo('uhoh'));
AT(G, 24.75, g => g.face(-1).expr('scared').hands([[-0.6, -0.8], [0.6, -0.8]], 0.1));
AT(G, BLAST, g => g.vo('scream', { d: 0.7 }).hands([[-1.2, -0.9], [1.2, -0.9]], 0.06));
AT(G, 25.55, g => g.hands(null, 0.3).set({ dizzy: 1 }).expr('strain'));
AT(G, 26.6, g => g.set({ dizzy: undefined }).expr('sad').look([1000, LANE - 150]));
AT(G, HATCH, g => g.expr('shock'));
AT(G, 29.4, g => g.expr('confused'));
AT(G, 31.4, g => g.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.6 }));
AT(G, 32.2, g => g.set({ steam: undefined }).expr('confused').look([CNX, LANE - 300]));
AT(G, PRESS, g => g.expr('shock').vo('uhoh', { pitch: 0.9 }));
AT(G, SUCK[0], g => g.vo('scream', { d: 0.9 }));
AT(G, 35.0, g => g.set({ dizzy: 1 }).expr('strain'));
AT(G, PRESSED, g => g.set({ dizzy: undefined }).expr('sad').vo('aww', { pitch: 0.8 }));
G.build();
linkProps();

// ------------------------------- held egg ---------------------------------------------------
function eggHold(hp) {
  const x = (hp[0][0] + hp[1][0]) / 2, y = Math.max(hp[0][1], hp[1][1]) + 0.35 * PR;
  obEgg(x, y, EGG_HELD, eggWiggle(NOW) + 0.05 * Math.sin(NOW * 3), NOW, { glow: 0.5 + 0.2 * Math.sin(NOW * 5) });
}

// ------------------------------- camera ----------------------------------------------------
const babyPts = r => t => { const b = babyState(t); return b ? [[b.x, b.y - 40, r]] : [[CRX, LANE - 100, r]]; };
const SHOT = shots([
  { t: 0, pts: t => { const e = eggFly(Math.min(t, 0.75)); return [[e.x, e.y - 60, 150]]; }, size: 'medium', follow: 0.1 },
  { t: 0.95, on: ['pip'], pts: () => [[CRX, LANE - 120, 90]], size: 'medium', ease: 1.25, follow: 0.2 },
  { t: 2.25, on: ['pip'], pts: () => [[CRX, LANE - 120, 80]], size: 'close', ease: 0.7, at: [0.5, 0.6], push: 0.05 },
  { t: 3.55, on: ['grim'], pts: () => [[2650, 1150, 60]], size: 'close', at: [0.45, 0.6] },
  { t: 4.6, on: ['grim', 'pip'], size: 'medium', follow: 0.35, ease: 1.4 },
  { t: 6.75, on: ['grim'], pts: t => { const g = evalChar('grim', t); return [grabberTip(t, g).concat(80)]; }, size: 'close', ease: 0.7, at: [0.5, 0.6] },
  { t: 8.3, on: ['pip', 'grim'], size: 'medium', follow: 0.3, ease: 0.9 },
  { t: 10.35, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 11.3, on: ['pip', 'grim'], pts: () => [[RUG0 - 320, LANE, 60]], size: 'medium', follow: 0.3, ease: 0.9 },
  { t: 15.05, on: ['grim'], pts: () => [[CN0, LANE - 250, 150]], size: 'medium', follow: 0.3, ease: 0.8 },
  { t: 15.85, on: ['pip'], pts: () => [[CRX, LANE - 100, 80]], size: 'close', at: [0.5, 0.6] },
  { t: 16.7, on: ['grim'], pts: t => [[cnState(t).x, LANE - 250, 200]], size: 'medium', at: [0.5, 0.6] },
  { t: 18.3, on: ['pip', 'grim'], pts: () => [[CNX, LANE - 250, 150], [POST - 60, LANE - 200, 60]], size: 'wide', ease: 0.9 },
  { t: 20.6, on: ['pip'], pts: () => [[1750, LANE - 100, 80], [POST - 60, LANE - 150, 60]], size: 'medium', ease: 1.0, at: [0.5, 0.6] },
  { t: 21.75, on: ['grim'], pts: () => [[2000, 1350, 80]], size: 'close', at: [0.5, 0.6] },
  { t: 22.5, on: ['pip'], pts: t => { const b = bbState(t); return [[b.x, b.y - 60, 100], [1900, 1350, 60]]; }, size: 'medium', ease: 0.6, follow: 0.2 },
  { t: 24.15, on: ['grim'], pts: t => [[cnState(t).x, LANE - 250, 200]], size: 'medium', ease: 0.7, at: [0.5, 0.6] },
  { t: BLAST, on: ['grim'], pts: () => [[CNX, LANE - 250, 150], [PILEX + 100, LANE, 80]], size: 'medium' },
  { t: 26.0, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 26.5, on: ['pip'], pts: () => [[CRX, LANE - 120, 90]], size: 'medium', ease: 0.8, follow: 0.3 },
  { t: 27.2, pts: () => [[CRX, LANE - 110, 120]], on: ['pip'], size: 'close', ease: 1.0, push: 0.12, at: [0.5, 0.6] },
  { t: 29.9, on: ['pip'], pts: babyPts(60), size: 'close', ease: 0.6, follow: 0.2, at: [0.5, 0.6] },
  { t: 31.3, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 31.85, pts: babyPts(150), size: 'medium', follow: 0.1 },
  { t: 33.2, on: ['grim'], pts: () => [[CNX, LANE - 250, 150]], size: 'medium', ease: 0.7 },
  { t: 34.5, on: ['pip'], pts: () => [[CNX, LANE - 250, 150]], size: 'medium', ease: 0.9, at: [0.5, 0.6] },
  { t: 36.0, pts: () => [[CNX, LANE - 250, 130], [CNX - 60, LANE - 380, 60]], size: 'close', ease: 0.7, push: 0.08, at: [0.5, 0.55] },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- sound / music --------------------------------------------
cue(0.0, 'magic_rise', 0.6, 1.2); cue(0.05, 'whoosh_big', 0.7, 0.9); cue(0.1, 'snore', 0.4, 1.3); cue(0.12, 'door_slam', 0.4, 1.4);
cue(0.75, 'boing_big', 0.6, 1.3); cue(0.77, 'tink', 0.5, 1.2); cue(LAND, 'boing_small', 0.6, 1.1); cue(LAND + 0.02, 'sparkle', 0.5);
for (const tk of KNOCK) { cue(tk, 'knock', 0.8, 1.6); cue(tk + 0.02, 'sparkle', 0.25, 1.4); }
cue(PICK, 'glitter', 0.4); cue(4.2, 'sneak', 0.5);
cue(EXT[0], 'scrape', 0.5, 1.6); cue(EXT[1], 'click', 0.8, 0.9); cue(EXT[1] + 0.03, 'whoosh', 0.5, 1.3); cue(RET, 'clap', 0.3, 1.5);
cue(RAISE[0], 'slide_up', 0.6, 1.0); cue(9.8, 'boing_big', 0.7, 1.2); hitStop(9.8, 0.06); cue(10.45, 'dizzy', 0.4);
cue(YANK, 'yank', 0.9); cue(YANK + 0.02, 'cloth', 0.6, 0.8); hitStop(YANK, 0.07); cue(YANK + 0.1, 'whoosh', 0.5, 0.9); cue(DROP + 0.5, 'clap', 0.4, 0.8);
cue(CATCH, 'glitter', 0.6, 1.1); cue(CATCH + 0.05, 'pop', 0.4, 1.4); cue(14.25, 'thud', 0.6, 0.9); addShake(14.25, 8, 0.25, Math.PI / 2); cue(14.4, 'dizzy', 0.4);
cue(15.15, 'steam', 0.5);
cue(PLACE, 'tap', 0.4, 1.3); cue(SHEET, 'cloth', 0.9, 1.0); cue(SHEET + 0.05, 'magic_rise', 0.7, 0.8); cue(SHEET + 0.1, 'bass_hit', 0.6);
for (let t = PUSH[0]; t < PUSH[1]; t += 0.3) cue(t, 'creak', 0.3, 0.9);
cue(LEVER, 'lights_on', 0.6, 0.9); cue(LEVER + 0.05, 'powerdown', 0.01);
for (let t = LEVER; t < PLUG + 0.2; t += 0.95) cue(t, 'vortex', 0.55 + 0.25 * seg(t, MAX, MAX + 0.5), 0.9 + 0.3 * seg(t, MAX, MAX + 0.5));
cue(LEVER + 0.1, 'wind', 0.5); cue(MAX, 'wind', 0.6, 1.2); cue(MAX, 'click', 0.6, 0.7); camPunch(MAX, 0.05);
for (const it of ITEMS) { cue(it.t0, 'whoosh', 0.45, 1.1 + 0.4 * hash(it.t0)); cue(it.t0 + it.d, 'suck', 0.4, 1.3); }
cue(BBCATCH, 'squish', 0.5, 1.0); cue(PLUG, 'plug', 1.0, 0.8); cue(PLUG + 0.02, 'squish', 0.7, 0.7); hitStop(PLUG, 0.06);
cue(PLUG + 0.15, 'deflate', 0.4, 0.5); cue(24.3, 'rattle', 0.6, 0.9); cue(SPIN[0], 'whoosh', 0.6, 0.7); cue(24.6, 'beep', 0.4, 1.6); cue(24.8, 'beep', 0.5, 1.8);
cue(BLAST, 'boom', 1.0, 1.0); cue(BLAST + 0.01, 'whoosh_big', 0.8, 1.3); hitStop(BLAST, 0.1); camPunch(BLAST, 0.08); addShake(BLAST, 16, 0.45, 0); impactFrame(BLAST, 2420, 1360, { r: 140, col: '#c08aff' }); cue(BLAST + 0.05, 'bonk', 0.7, 1.0);
for (const it of ITEMS) cue(it.tb + 0.4, it.kind === 'pot' ? 'bonk' : 'thud', it.kind === 'pot' ? 0.9 : 0.35, 1.0 + 0.4 * hash(it.tb));
cue(BLAST + 0.55, 'squish', 0.6, 0.8); cue(25.6, 'dizzy', 0.4);
cue(CRACKS[0], 'egg_crack', 0.8, 1.1); cue(CRACKS[1], 'egg_crack', 0.9, 1.0); cue(CRACKS[2], 'egg_crack', 1.0, 0.9); cue(HATCH - 0.6, 'rattle', 0.4, 1.4);
cue(HATCH, 'egg_crack', 1.0, 0.8); cue(HATCH + 0.02, 'spring_pop', 0.7, 1.4); cue(HATCH + 0.05, 'cheer_chime', 0.7); hitStop(HATCH, 0.05); camPunch(HATCH, 0.05);
cue(29.6, 'tink', 0.4, 1.8); cue(29.85, 'chirp', 0.8, 1.6); cue(30.05, 'chirp', 0.7, 1.8); cue(BABYFLY[0], 'whoosh', 0.3, 1.8); cue(BABYFLY[1], 'boing_small', 0.4, 1.8); cue(BABYFLY[1] + 0.1, 'sparkle', 0.5);
cue(BABYGO[0], 'whoosh', 0.4, 1.6); cue(BABYGO[1], 'tink', 0.4, 1.6); cue(33.0, 'chirp', 0.6, 1.9); cue(PRESS, 'button', 0.9); cue(PRESS + 0.05, 'lights_on', 0.5, 1.1);
for (let t = PRESS + 0.1; t < T_END - 0.3; t += 0.95) cue(t, 'vortex', 0.45, 1.1);
cue(SUCK[0], 'whoosh_big', 0.7, 1.1); cue(SUCK[0] + 0.3, 'pop', 0.4, 0.8); cue(SUCK[1], 'suck', 0.8, 0.8); cue(SUCK[1] + 0.02, 'bloop', 0.6, 1.0); hitStop(SUCK[1], 0.05);
cue(35.0, 'dizzy', 0.4); cue(35.3, 'chirp', 0.5, 2.0); cue(PRESSED, 'squeak', 0.5, 0.8); cue(37.25, 'bloop', 0.7, 1.3); cue(36.8, 'cheer_chime', 0.5, 1.2);
const MUSIC = [
  { t0: 0, t1: 1.2, style: 'build' }, { t0: 1.3, t1: 3.5, style: 'sweet' }, { t0: 3.55, t1: 5.5, style: 'sneaky' },
  { t0: 5.55, t1: 8.3, style: 'tension' }, { t0: 8.35, t1: 11.2, style: 'chase' }, { t0: 11.3, t1: 13.15, style: 'sneaky' },
  { t0: 13.25, t1: 15.0, style: 'happy' }, { t0: 15.05, t1: 18.9, style: 'tension' }, { t0: LEVER, t1: PLUG, style: 'storm' },
  { t0: PLUG + 0.1, t1: BLAST - 0.05, style: 'build' }, { t0: BLAST + 0.3, t1: 26.2, style: 'frantic' },
  { t0: 26.3, t1: HATCH - 0.05, style: 'night' }, { t0: HATCH + 0.1, t1: 31.3, style: 'sweet' }, { t0: 31.35, t1: 33.2, style: 'sneaky' },
  { t0: 33.3, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [
  { check: 'floating', who: 'grim', t0: SUCK[0], t1: T_END }, { check: 'floating', who: 'pip', t0: 19.1, t1: 24.0 },
  { check: 'offscreen', who: 'grim', t0: SUCK[1], t1: T_END }, { check: 'teleport', who: 'grim', t0: SUCK[1] - 0.1, t1: SUCK[1] + 0.1 }, { check: 'cropped', who: 'grim', t0: SUCK[1], t1: T_END },
] };

// ------------------------------- drawing ----------------------------------------------------
function eggFly(t) { const kk = seg(t, 0, 0.75); return { x: lerp(1650, 1150, kk), y: lerp(900, LANE, E.i2(kk)), s: lerp(0.25, EGG_CR, E.i2(kk)) }; }
function drawEgg(t) {
  const w = eggWhere(t);
  if (w === 'fly') {
    const k = seg(t, 0, LAND);
    let x, y, s;
    if (t < 0.75) ({ x, y, s } = eggFly(t));
    else { const a = arc(t, 0.75, LAND, 1150, LANE, CRX, LANE - 78, 160); x = a.x; y = a.y; s = EGG_CR; }
    if (t < 0.75) for (let i = 1; i < 6; i++) { const tt = t - i * 0.04; if (tt < 0) break; const kk = seg(tt, 0, 0.75); withAlpha(0.3 * (1 - i / 6), () => circ(lerp(1650, 1150, kk), lerp(900, LANE, E.i2(kk)) - 70 * lerp(0.25, EGG_CR, E.i2(kk)), 40 * lerp(0.25, EGG_CR, E.i2(kk)), '#c8f4ff', 0)); }
    obEgg(x, y, s, t * 10 * (1 - k), t, { glow: 1 }); return;
  }
  if (w === 'cradle') { const [x, y] = eggCradlePos(t); obEgg(x, y, EGG_CR, eggWiggle(t) + cradleRock(t), t, { crack: eggCrack(t), glow: t > 26 ? 0.8 + 0.2 * Math.sin(t * 9) : undefined }); return; }
  if (w === 'claw') { const g = evalChar('grim', t), tip = grabberTip(t, g); obEgg(tip[0], tip[1] + 95, EGG_HELD, eggWiggle(t) + 0.08 * Math.sin(t * 7), t); return; }
  if (w === 'arc') { const g = evalChar('grim', DROP), tip = grabberTip(DROP, g), to = eggAtPip(CATCH); const a = arc(t, DROP, CATCH, tip[0], tip[1] + 95, to[0], to[1], 260); obEgg(a.x, a.y, EGG_HELD, a.k * TAU, t, { glow: 0.9 }); }
}
function drawGrabber(t, g) {
  if (t < GPICK) { obGrabberIdle(2620, 1128, 0); return; }
  if (t < DROP) { const h = handWorld('grim', t, 0, g), tip = grabberTip(t, g); obGrabber(h[0], h[1], tip[0], tip[1], grabOpen(t)); return; }
  const it = ITEMS.find(i => i.id === 'grabber');
  if (t < it.t0) { const s = grabberLoose(t); obGrabberIdle(s.x, s.y, s.rot); }
}
function drawItems(t, mode) {   // mode: false = resting in the room, 'pileback' = settled behind Grim, true = flying / in front
  for (const it of ITEMS) {
    if (it.id === 'grabber' && t < it.t0) continue;
    const s = itemState(it, t); if (!s) continue;
    if (s.rest) { if (!mode && (it.id === 'frame' || it.id === 'pot' || it.id === 'slipper')) obItem(it.kind, s.x, s.y, 1, 0); continue; }   // books, rocket, planet, shade: drawn by their furniture
    const settled = it.slot && t > it.tb + 0.4, low = it.id === 'book0' || it.id === 'slipper' || it.id === 'grabber';
    const want = settled && !low ? 'pileback' : true;
    if (mode !== want) continue;
    obItem(it.kind, s.x, s.y, s.s, s.rot);
  }
}
function drawStreaks(t) {
  const on = t > LEVER + 0.2 && t < PLUG ? cnState(t).power : t > PRESS + 0.1 && t < T_END ? 0.6 : 0; if (on <= 0) return;
  const m = mouthAt(t), f = cnState(t).face < 0 ? -1 : 1;
  for (let i = 0; i < 14; i++) { const p = (t * 1.6 + i / 14) % 1, y0 = m[1] - 420 + hash(i * 7) * 840, x0 = m[0] + f * (900 + 500 * hash(i)), x = lerp(x0, m[0], p), y = lerp(y0, m[1], p * p);
    withAlpha(0.45 * on * Math.sin(p * Math.PI), () => line(x, y, x - f * 70, y + (m[1] - y0) * 0.06, '#ffffff', 5)); }
}
function drawJarGrim(t) {   // tiny Grim spinning inside the jar
  if (t < SUCK[1]) return;
  const g = evalChar('grim', t), pressed = t > PRESSED && t < 37.2;
  const a = pressed ? 0 : (t - SUCK[1]) * 7, r = pressed ? 0 : 52, sc = pressed ? 0.42 + 0.08 * seg(t, PRESSED, PRESSED + 0.15) : 0.32;
  X.save(); X.translate(Math.cos(a) * r, Math.sin(a) * r * 0.8 + (pressed ? 10 : 0)); X.rotate(pressed ? 0 : a * 1.3); X.scale(sc * (pressed ? 1.25 : 1), sc * (pressed ? 0.85 : 1)); X.translate(-g.x, -(g.y - GR)); drawActor('grim', t, g); X.restore();
}
function drawScene(t) {
  NOW = t; const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#2a2a8a'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  obBack(t, c, { gone, windowOpen: t < 0.12 ? seg(t, 0, 0.1) : 1 - seg(t, 0.6, 1.4) });
  obFloor(c);
  const rugX = t < YANK ? RUG0 : lerp(RUG0, RUG1, E.o(seg(t, YANK, YANK + 0.3)));
  obRug(rugX, 640, c, t, t > LEVER && t < PLUG ? 0.6 * cnState(t).power : 0);
  obMobile(t, 1900, 700, gone('planet')); obLamp(t, LAMPX, LANE - 60, !gone('shade'));
  drawItems(t, false);
  obCradle(CRX, LANE, cradleRock(t), false);
  if (eggWhere(t) === 'cradle' || eggWhere(t) === 'hatched') { if (eggWhere(t) === 'cradle') drawEgg(t); }
  const bb = babyState(t);
  if (eggWhere(t) === 'hatched') { const [x, y] = eggCradlePos(t); if (bb && t < 29.4) obBaby(bb.x, bb.y, bb.s, t, bb); obShellBottom(x, y, EGG_CR); }
  obCradle(CRX, LANE, cradleRock(t), true);
  const cs = cnState(t);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  if (t < BBCATCH) { const b = bbState(t); obBeanbag(b.x, b.y, 1, b.rot, b.sq); }
  obCannon(cs.x, cs.y, Object.assign({}, cs, { inside: () => drawJarGrim(t) }), t);
  if (t > SHEET && t < SHEET + 1) obSheetFly(CN0, LANE, seg(t, SHEET, SHEET + 0.9));
  drawItems(t, 'pileback');
  // Grim: normal, shrinking into the funnel, or in the jar (drawn by the cannon)
  if (t < SUCK[0]) drawActor('grim', t, g);
  else if (t < SUCK[1]) { const k = seg(t, SUCK[0], SUCK[1]), sc = 1 - 0.7 * k * k; X.save(); X.translate(g.x, g.y - GR); X.scale(sc * (1 + 0.4 * Math.sin(k * Math.PI)), sc * (1 - 0.2 * Math.sin(k * Math.PI))); X.translate(-g.x, -(g.y - GR)); drawActor('grim', t, g); X.restore(); }
  drawGrabber(t, g);
  if (eggWhere(t) !== 'cradle' && eggWhere(t) !== 'hatched' && eggWhere(t) !== 'pip') drawEgg(t);
  drawActor('pip', t, p);
  if (t >= BBCATCH) { const b = bbState(t); obBeanbag(b.x, b.y, b.s || 0.85, b.rot, b.sq); }
  drawItems(t, true);
  if (bb && t >= 29.4) obBaby(bb.x, bb.y, bb.s, t, bb);
  if (t > HATCH && t < HATCH + 0.9) { const [x, y] = eggCradlePos(HATCH); const a = arc(t, HATCH, HATCH + 0.9, x, y - 70, x + 260, LANE - 20, 340); obShellTop(a.x, a.y, EGG_CR, a.k * 9); }
  if (t > HATCH + 0.9) obShellTop(CRX + 260, LANE - 20, EGG_CR, 9 % TAU);
  // effects
  drawStreaks(t);
  { const [x, y] = eggCradlePos(HATCH); obSparkles(x, y - 90, HATCH, t, 12, 200); }
  obSparkles(1150, LANE - 60, 0.75, t, 8, 120); obSparkles(eggAtPip(CATCH)[0], eggAtPip(CATCH)[1] - 50, CATCH, t, 8, 110);
  if (t > BABYFLY[1] && t < 31.8) for (let i = 0; i < 3; i++) { const k = ((t - BABYFLY[1]) * 0.8 + i / 3) % 1; withAlpha(Math.sin(k * Math.PI), () => obHeart(p.x - 60 + i * 60, p.y - 2 * PR - 60 - k * 140, 1.2)); }
  if (t > BLAST && t < BLAST + 0.7) { const m = mouthAt(BLAST); for (let i = 0; i < 6; i++) puff(m[0] + 40 + i * 45 * seg(t, BLAST, BLAST + 0.7), m[1] + (i - 3) * 25, 40 + 40 * seg(t, BLAST, BLAST + 0.7), 0.7 * (1 - seg(t, BLAST, BLAST + 0.7)), '#d8c0ff'); }
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && e.y >= LANE - 2 && e.y <= LANE + 2) dust(e.x, LANE, e.t, t, 5, 46);
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.14);
  if (t < 0.08) flash(0.5 * (1 - t / 0.08));
  if (t > BLAST && t < BLAST + 0.1) flash(0.35 * (1 - (t - BLAST) / 0.1), '230,200,255');
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2) }));
window.ready = true;
