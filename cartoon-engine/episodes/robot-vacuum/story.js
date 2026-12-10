'use strict';
// ===========================================================================
//  Episode 6 — ROBOT VACUUM. First episode with voices (lip-synced nonverbal sounds),
//  auto-framed shots (engine/framing.js) and scripted prop paths (suction).
//  Pip finishes his block tower → Grim, up on the counter, wakes the robot vacuum with a remote →
//  Pip guards the tower, hops on the robot to stop it, gets spun off → TURBO: the tower is sucked up
//  block by block, Pip hangs on a cabinet knob → Grim leans in to gloat, the remote gets sucked in →
//  the glitched robot turns on Grim, sucks him off the counter and races round the kitchen with him →
//  Pip puts one block in its path: it stops dead, Grim flies → the robot burps the blocks back up,
//  they stack on Grim's head, the remote bonks him → Pip adds the top block → Grim sneezes, it all
//  comes down on him → the robot's eyes switch back on, red… (part 2 hook)
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 40.6; window.T_TOTAL = T_END;
const LANE = KIT.floor, CT = 1132;                         // floor · counter-top surface
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;

// ------------------------------- the robot (pure function of t) ---------------
const DOCK = 1560, STOPX = 925, BLOCK_X = 760;             // robot stops when its bumper hits the block at BLOCK_X
const T_GO = 2.9, T_AT = 4.3, SPIN0 = 6.45, SPIN1 = 7.2, TURBO = 8.6, REM_T = 12.9, GULP = 13.3, GLITCH1 = 14.2, YANK = 15.0, RIDE0 = 15.4;
const RACE0 = 15.6, CHARGE = 22.4, STOP = 23.3, BURP = 25.5, WAKE = 37.4;
const VXK = [[0, DOCK], [T_GO, DOCK], [T_AT, 900, 'io'], [RACE0, 900], [16.5, 1650, 'io'], [17.6, 700, 'io'], [18.3, 700], [19.2, 1500, 'io'], [20.0, 1100, 'io'], [20.8, 1700, 'io'], [CHARGE, 1700], [STOP, STOPX, 'i'], [WAKE + 1.6, STOPX], [WAKE + 2.4, STOPX - 60, 'io']];
const DIRK = [[0, -1], [RACE0, 1], [16.5, -1], [18.3, 1], [19.2, -1], [20.0, 1], [20.8, -1]];
function vacDirS(t) { let v = -1; for (const [tc, d] of DIRK) { if (t < tc) break; v = lerp(v, d, E.sm(seg(t, tc, tc + 0.3))); } return v; }
function vac(t) {
  const x = kf(t, VXK), dir = step(t, DIRK);
  let eyes = t < 1.9 ? 0 : 1, mood = 'calm', look = 0, suck = 0, turbo = 0, shake = 0, tilt = 0, sq = 0;
  if (t >= 1.9 && t < 2.2) eyes = Math.floor((t - 1.9) * 20) % 2;                       // flicker on
  if (t >= T_AT && t < SPIN0 - 0.2) suck = seg(t, T_AT, T_AT + 0.3) * 0.7;
  if (t >= SPIN0 && t < SPIN1) { look = Math.sin((t - SPIN0) * 40); shake = 1; tilt = 0.06 * Math.sin((t - SPIN0) * 50); }
  if (t >= TURBO) { mood = 'angry'; turbo = 1; }
  if (t >= TURBO && t < GULP) { suck = seg(t, TURBO + 0.2, TURBO + 0.5); shake = 0.5; }
  if (t >= GULP && t < GLITCH1) { mood = 'swirl'; shake = 1; suck = 0; eyes = 0.4 + 0.6 * Math.abs(Math.sin(t * 30)); }
  if (t >= GLITCH1 && t < YANK + 0.3) { look = 0.6; suck = 1; shake = 0.4; }
  if (t >= RACE0 && t < STOP) { shake = 0.25; tilt = -dir * 0.05; }
  if (t >= CHARGE - 1.5 && t < CHARGE) { shake = 1; look = 0.5 * Math.sin(t * 6); }
  if (t >= STOP) { sq = 0.2 * Math.exp(-(t - STOP) * 8) * Math.cos((t - STOP) * 30); eyes = 1 - seg(t, STOP + 0.3, STOP + 0.9); mood = 'swirl'; turbo = 0; }
  if (t >= BURP && t < BURP + 2.6) { eyes = 0.5; mood = 'swirl'; const h = (t - BURP) % 0.5; sq = h < 0.18 ? -0.14 * Math.sin(h / 0.18 * Math.PI) : 0; }
  if (t >= BURP + 2.6) eyes = 0;
  if (t >= WAKE) { const f = t - WAKE; eyes = f < 0.8 ? Math.floor(f * 12) % 2 : 1; mood = 'angry'; turbo = 1; look = f > 0.8 ? -0.3 + 0.5 * E.sm(seg(f, 0.8, 1.2)) : 0; shake = f > 1.5 ? 0.8 : 0; }
  return { x, y: LANE, dir, eyes, mood, look, suck, turbo, shake, tilt, sq, t };
}
const INT = t => { const v = vac(t); return vcIntake(v.x, LANE, v.dir); };

// ------------------------------- props --------------------------------------
const TX = 560, BW = 80, BH = 66;
const STACK0 = LANE - 2 * GR, GX = STOPX + 55 - 420;   // where Grim lands after the stop (checked below)                          // Grim's head top when sitting at GX
for (let i = 0; i < 4; i++) defineProp('b' + i, { x: i < 3 ? TX : 0, y: LANE - i * BH, w: BW, h: BH, draw: () => tbBlock(i, BW, BH), landSfx: 'knock' });
defineProp('sp', { x: 170, y: LANE, w: BW, h: BH, grip: [0, 8], draw: () => tbBlock(4, BW, BH), landSfx: 'knock' });
defineProp('remote', { x: 0, y: CT, h: 60, draw: (x, y, r, t) => remote(0, 0, 1.15, seg(t, 2.62, 2.7) * (1 - seg(t, 2.8, 2.9)) + seg(t, TURBO - 0.25, TURBO - 0.17) * (1 - seg(t, TURBO, TURBO + 0.1))), landSfx: 'tink' });

// ------------------------------- Pip ------------------------------------------
const P = track('pip', 420, LANE, { expr: 'happy', set: { faceX: 0.25 } });
P.holding('b3', { hand: 1, pose: [1.1, -0.9] }).look([TX, 1300]).vo('hum', { g: 0.6 });
const PLACE_T = 0.95; P.placeAt('b3', PLACE_T, TX, LANE - 3 * BH, { pose: [1.47, -1.43] });
P.at(1.2).expr('joy').vo('yay').jumpTo(420, LANE, { h: 110, antic: false });
P.at(3.25).expr('confused').look([1300, 1440]).vo('huh').wait(0.45).expr('determined').hopTo(650, { n: 2 }).look([900, 1440]);
P.hands([[-1.35, -0.7], [1.35, -0.7]], 0.15);                                           // guards the tower
P.at(T_AT + 0.1).expr('strain').vo('strain', { d: 1.0 });
const SL0 = P.t; P.path(0.9, t => { const k = seg(t, SL0, SL0 + 0.9); return { x: lerp(650, 705, E.io(k)) + Math.sin(t * 60) * 2, y: LANE, rot: -0.22 + 0.03 * Math.sin(t * 25), sx: 1.06, sy: 0.96 }; });
P.hands(null, 0.15).expr('determined').vo('hmph', { g: 0.7 }).jumpTo(960, LANE - VC.h, { on: 'robot', h: 190 });
P.at(SPIN0 - 0.25).hands([[-0.5, 0.75], [0.5, 0.75]], 0.1).cue('button', 0.6).at(SPIN0).expr('shock').vo('whoa', { g: 0.9 });
P.path(SPIN1 - SPIN0, t => { const k = seg(t, SPIN0, SPIN1); return { x: 960 + Math.sin(t * 40) * 10 * k, y: LANE - VC.h, rot: TAU * 1.5 * E.i(k), air: false }; }).set({ on: undefined });
P.hands(null, 0.1).knockback(-620, { h: 260, spin: 1, dizzy: 1.0, expr: 'shock', hitSfx: 'boing_big' });
const FLUNG = P.ev('hit').t, PIPX = P.x;
P.at(TURBO + 0.35).expr('shock').look([TX, 1300]).vo('gasp');
const SUCK_T = [9.3, 9.9, 10.5]; // b3, b2, b1 · b0 at 11.1
P.at(10.0).expr('sad').at(10.6).vo('aww', { g: 0.7 }).at(11.15).expr('strain').vo('strain', { d: 0.8, g: 0.7 });
const KNOB = [398, 1226], HX = KNOB[0] + 1.35 * PR, HY = KNOB[1] + PR;
const PU0 = P.t; P.path(0.5, t => { const k = seg(t, PU0, PU0 + 0.5); return { x: lerp(PIPX, PIPX + 32, E.io(k)), y: LANE, rot: -0.25, sx: 1.08, sy: 0.95 }; });
const HG0 = P.t; P.hands([[-0.2, -1.4], [0.2, -1.4]], 0.2).set({ on: 'knob' });
P.path(0.3, t => { const k = E.o(seg(t, HG0, HG0 + 0.3)); return { x: lerp(PIPX + 32, HX, k), y: lerp(LANE, HY, k) - Math.sin(Math.PI * k) * 40, rot: lerp(-0.25, -Math.PI / 2, k), air: k < 1 }; });
const HANG = P.t; P.expr('scared');
P.path(GULP + 0.3 - HANG, t => ({ x: HX + Math.sin(t * 9) * 7, y: HY + Math.sin(t * 13) * 5, rot: -Math.PI / 2 + Math.sin(t * 7) * 0.08 + Math.sin(t * 31) * 0.03, air: false }));
const DROP = P.t; P.set({ on: undefined }).expr('shock');
P.path(0.4, t => { const k = seg(t, DROP, DROP + 0.4); return { x: HX, y: lerp(HY, LANE, k * k), rot: lerp(-Math.PI / 2, 0, E.o(k)), air: k < 1 }; });
P.hands(null, 0.15).impact(0.3).cue('thud', 0.7).vo('oof').expr('confused').look('grim');
P.at(YANK + 0.05).expr('shock').at(RACE0 + 0.9).expr('laugh').vo('giggle', { n: 6 });
P.at(17.0).expr('happy').hopTo(340, { n: 2 }).hopToReach(170, { n: 1 }).grab('sp').expr('evil').look([1200, 1440]);
P.at(20.85).expr('determined').hopToReach(BLOCK_X, { n: 2 }).place('sp', BLOCK_X, LANE).hopTo(180, { n: 3 }).face(1).expr('evil').look([1400, 1440]);
const CATCH = STOP + 0.55;
P.at(STOP + 0.05).expr('shock').at(CATCH - 0.25).hands(P.handPose(1, 1.2, -0.35), 0.12).at(CATCH).holding('sp', { hand: 1 }).impact(0.12).cue('pop', 0.6).wait(0.25).hands(P.handPose(1, 1.1, 0.0), 0.2);
P.expr('happy').look([GX, 1300]).at(BURP + 2.8).expr('laugh').vo('giggle', { n: 8 }).wait(1.0).expr('evil');
P.hopTo(GX - 270, { n: 1 });
const J0 = P.t + P.prof.antic; P.jumpTo(GX - 235, LANE, { h: 330 });
const APEX = (J0 + P.t) / 2;
P.placeAt('sp', APEX, GX, STACK0 - 4 * BH, { pose: [2.0, -0.3], d: 0.15 });
P.expr('joy').vo('yay').wait(0.5).hopTo(200, { n: 1 }).face(1).expr('happy').look([GX, 1200]);
const ACHOO = Math.max(P.t + 0.6, 32.0), SNZ = ACHOO + 0.95;
P.at(SNZ).expr('shock').at(SNZ + 0.75).expr('laugh').vo('giggle', { n: 9 }).wait(1.6).expr('happy');
P.at(WAKE + 0.9).expr('shock').look([STOPX, 1400]).vo('gasp');
P.at(WAKE + 1.9).expr('scared');

// ------------------------------- Grim -----------------------------------------
const GX0 = 860;
const G = track('grim', GX0, CT, { expr: 'evil', lane: LANE, set: { faceX: -0.3, on: 'counter' } }).look('pip');
G.holding('remote', { hand: 0, pose: [1.1, -0.2] });
G.at(2.5).hands(G.handPose(0, 1.3, -0.4), 0.1).at(2.66).impact(0.06).cue('click', 0.8).wait(0.1).vo('laugh', { n: 3, pitch: 0.9, g: 0.7 }).look([1300, 1440]);
G.hands(G.handPose(0, 1.1, -0.2), 0.2).at(T_AT).look('pip');
G.at(FLUNG + 0.1).expr('laugh').vo('laugh', { n: 6 }).wait(0.8).expr('evil');
G.at(TURBO - 0.4).hands(G.handPose(0, 1.35, -0.6), 0.12).at(TURBO - 0.2).impact(0.08).cue('click', 0.9).expr('evil');
G.wait(0.4).hands(G.handPose(0, 1.1, -0.2), 0.2).vo('laugh', { n: 3, pitch: 0.85, g: 0.7 }).look([TX, 1300]);
G.at(TURBO + 0.8).expr('happy');
for (let i = 0; G.t + 0.5 < 12.1; i++) G.pose({ rot: i % 2 ? 0.06 : -0.06 }, 0.5);
G.at(12.15).expr('laugh').set({ rot: -0.32 }).hands(G.handPose(0, 1.45, 0.35), 0.15).look('pip').vo('laugh', { n: 4 });
G.at(REM_T + 0.08).expr('shock').vo('gasp').hands(G.handPose(0, 1.7, 0.7), 0.08).wait(0.4).set({ rot: undefined }).hands(null, 0.2);
G.at(GULP + 0.6).expr('scared').look([900, 1420]).vo('uhoh');
G.at(GLITCH1 + 0.05).expr('strain').set({ rot: 0.42, sx: 0.88, sy: 1.15 }).hands([[-0.75, 0.9], [0.75, 0.9]], 0.1).vo('strain', { d: 0.7 });
G.at(YANK).set({ rot: undefined, sx: undefined, sy: undefined, on: undefined }).hands([[-1.3, -0.8], [1.3, -0.8]], 0.1).expr('scared').vo('scream', { d: 0.5 });
const riderX = t => vac(t).x + vacDirS(t) * -55;
G.path(RIDE0 - YANK, t => { const a = arc(t, YANK, RIDE0, GX0, CT, riderX(RIDE0), LANE - VC.h, 120); return { x: a.x, y: a.y, air: t < RIDE0, rot: -1.2 * seg(t, YANK, RIDE0) }; });
G.impact(0.3).cue('thud', 0.8).set({ on: 'robot' });
const gr = G.t;   // voices during the ride are placed before the long ride path (the cursor never goes back)
G.vo('scream', { d: 1.1, dt: RACE0 + 0.1 - gr }).vo('whoa', { dt: 17.7 - gr }).vo('scream', { d: 0.9, dt: 19.2 - gr })
  .expr('shock', 21.1 - gr).set({ lookAt: [BLOCK_X, 1450] }, 21.1).vo('uhoh', { dt: 21.1 - gr }).expr('scared', CHARGE + 0.05 - gr).vo('scream', { d: 0.85, dt: CHARGE + 0.05 - gr });
G.path(STOP - RIDE0, t => { const v0 = kf(t - 0.05, VXK), v1 = kf(t + 0.05, VXK), acc = (v1 - v0) / 0.1; return { x: riderX(t), y: LANE - VC.h, rot: clamp(-acc / 6000, -0.5, 0.5) + Math.sin(t * 17) * 0.05, sx: 1.12, sy: 0.88, noBreath: true }; });
G.at(STOP).set({ on: undefined }).hands(null, 0.1).knockback(-420, { h: 240, spin: 1, dizzy: 1.4, expr: 'shock', hitSfx: 'crash' });
if (Math.abs(G.x - GX) > 1) throw new Error('GX mismatch ' + G.x);
G.set({ noBreath: true }).at(BURP - 0.2).expr('confused').look([GX, 1000]);
G.at(BURP + 2.5).expr('angry').set({ steam: 1 }).vo('grr', { d: 0.7 });
G.at(BURP + 4.2).set({ steam: undefined }).expr('bored').look('pip');
G.at(ACHOO - 0.1).expr('strain').vo('achoo', { g: 1 });
G.at(SNZ).impact(0.22).expr('shock').set({ closedEyes: undefined });
const BONK = SNZ + 0.65;
G.at(BONK).impact(0.12).set({ dizzy: 1 }).expr('sad').wait(1.6).set({ dizzy: undefined, noBreath: undefined }).expr('angry').look('pip');
G.at(WAKE + 0.9).expr('shock').look([STOPX, 1400]).at(WAKE + 1.3).vo('uhoh', { pitch: 1.1 });
P.build(); G.build();

// ------------------------------- prop paths (suction, burps, topple) ----------
const IX = (t) => INT(t);
const suckPath = (id, t0, from) => propPath(id, t0, t0 + 0.55, (k, t) => { const [ix, iy] = IX(t); const e = E.i(k); return { x: lerp(from[0], ix, e), y: lerp(from[1], iy, e) - Math.sin(Math.PI * k) * 80, rot: k * 5, scale: 1 - 0.8 * e }; }, { rest: false });
suckPath('b3', SUCK_T[0], [TX, LANE - 3.5 * BH]); suckPath('b2', SUCK_T[1], [TX, LANE - 2.5 * BH]);
suckPath('b1', SUCK_T[2], [TX, LANE - 1.5 * BH]); suckPath('b0', 11.1, [TX, LANE - 0.5 * BH]);
const SUCKS = [...SUCK_T, 11.1].map(t => t + 0.55);
const REM_FROM = () => { const s = propState('remote', REM_T - 1e-3); return [s.x, s.y]; };
let _rf = null; propPath('remote', REM_T, GULP, (k, t) => { _rf = _rf || REM_FROM(); const [ix, iy] = IX(t); const e = E.i2(k); return { x: lerp(_rf[0], ix, e), y: lerp(_rf[1], iy, e) - Math.sin(Math.PI * k) * 50, rot: k * 6, scale: 1 - 0.75 * e }; }, { rest: false });
// spare block: knocked off the bumper into Pip's hand
let _sp = null; propPath('sp', STOP, CATCH, (k, t) => { const h = handWorld('pip', CATCH, 1); const a = arc(t, STOP, CATCH, BLOCK_X, LANE - BH / 2, h[0] - 0, h[1] - 8, 260); return { x: a.x, y: a.y, rot: -TAU * E.o(k) }; });
// burps: blocks fly out of the intake and stack on Grim's head
const BURPS = [0, 1, 2, 3].map(i => BURP + 0.05 + i * 0.5);
BURPS.forEach((t0, i) => propPath('b' + i, t0, t0 + 0.45, (k, t) => { const [ix, iy] = INT(t0); const a = arc(t0 + k * 0.45, t0, t0 + 0.45, ix - 10, iy - 10, GX, STACK0 - i * BH - BH / 2, 260 + i * 40); return { x: a.x, y: a.y, rot: TAU * (1 - E.o(k)) * (i % 2 ? 1 : -1), scale: 0.4 + 0.6 * E.o(Math.min(1, k * 3)) }; }, { land: 'knock', g: 0.6 }));
const RBONK = BURP + 2.5, RTOP = STACK0 - 4 * BH;
propPath('remote', BURP + 2.1, RBONK + 0.55, (k, t) => { const [ix, iy] = INT(BURP + 2.1); if (t < RBONK) { const a = arc(t, BURP + 2.1, RBONK, ix, iy - 10, GX + 10, RTOP - 30, 380); return { x: a.x, y: a.y, rot: 8 * k }; } const a = arc(t, RBONK, RBONK + 0.55, GX + 10, RTOP - 30, 640, LANE - 30, 160); return { x: a.x, y: a.y, rot: 3 + 6 * seg(t, RBONK, RBONK + 0.55) }; }, { land: 'tink' });
// sneeze: the stack topples; the top block comes back down on Grim's head
const TOPPLE = [[GX + 95, 1.4, 0.6], [GX - 200, -1.6, 0.55], [GX + 160, 1.1, 0.72], [GX - 125, 0.5, 0.66]];
TOPPLE.forEach(([x1, r, d], i) => { const y0 = STACK0 - i * BH - BH / 2, t0 = SNZ + 0.05 + i * 0.04; propPath('b' + i, t0, t0 + d, (k, t) => { const a = arc(t, t0, t0 + d, GX + (i % 2 ? -12 : 12), y0, x1, LANE - BH / 2, 80 + i * 50); return { x: a.x, y: a.y, rot: r * E.o(k) * (1 + i * 0.3) }; }, { land: 'knock', g: 0.5 }); });
propPath('sp', SNZ + 0.05, BONK + 0.5, (k, t) => { const y0 = STACK0 - 4 * BH - BH / 2; if (t < BONK) { const a = arc(t, SNZ + 0.05, BONK, GX, y0, GX + 5, STACK0 - BH / 2, 300); return { x: a.x, y: a.y, rot: 2 * seg(t, SNZ, BONK) }; } const a = arc(t, BONK, BONK + 0.5, GX + 5, STACK0 - BH / 2, GX + 230, LANE - BH / 2, 130); return { x: a.x, y: a.y, rot: 2 + 2 * seg(t, BONK, BONK + 0.5) }; }, { land: 'knock' });
linkProps();

window.QA = {
  surfaces: [{ x0: -800, x1: 1180, y: CT, name: 'counter' }, ...[1, 2, 3].map(i => ({ x0: TX - 45, x1: TX + 45, y: LANE - i * BH, name: 'tower' })),
    ...[0, 1, 2, 3, 4].map(i => ({ x0: GX - 50, x1: GX + 50, y: STACK0 - i * BH, name: 'head stack' }))],
  ignore: [{ check: 'overlap', t0: SPIN0 - 1.4, t1: SPIN1 }, { check: 'floating', who: 'pip', t0: HG0, t1: DROP + 0.4 }],
};

// ------------------------------- camera (auto-framed shot list) ---------------
const vacPt = (dy = 0) => t => [[vac(t).x, LANE - 50 + dy, 140]];
const STACK_PT = t => [[GX, STACK0 - 5 * BH, 70], [STOPX, LANE - 40, 130]];
const SHOT = shots([
  { t: 0, on: ['pip'], props: ['b0', 'b1', 'b2'], size: 0.25, at: [0.5, 0.6], push: 0.05 },
  { t: 1.85, x: DOCK, y: 1405, z: 2.5, push: 0.06 },                                               // the robot wakes
  { t: 2.35, on: ['grim'], size: 'close', push: 0.05 },                                           // Grim on the counter, remote
  { t: 3.15, on: ['pip'], props: ['b0', 'b1', 'b2', 'b3'], pts: vacPt(), size: 'medium', follow: 0.35 },
  { t: SPIN0 - 0.9, on: ['pip'], pts: vacPt(), size: 'medium', follow: 0.3 },                     // Pip rides the robot
  { t: FLUNG + 0.08, on: ['grim'], size: 'close', push: 0.05 },                                    // Grim laughs, TURBO
  { t: TURBO, x: 900, y: 1405, z: 2.35, push: 0.1 },                                               // red eyes
  { t: TURBO + 0.6, on: ['pip'], props: ['b0'], pts: vacPt(), size: 'medium', at: [0.5, 0.58] },   // tower sucked up
  { t: 11.75, on: ['pip', 'grim'], pts: vacPt(), size: 'medium' },                                 // hanging on, remote sucked in
  { t: GULP + 0.05, x: 900, y: 1405, z: 2.3, push: 0.08 },                                         // glitch
  { t: GLITCH1, on: ['grim'], pts: vacPt(), size: 'medium' },                                      // pulled off the counter
  { t: RACE0, on: ['grim'], size: 0.2, follow: 0.18, at: [0.5, 0.58] },                             // the ride
  { t: 20.85, on: ['pip'], props: ['sp'], size: 'medium', follow: 0.3 },                           // Pip sets the block
  { t: CHARGE, on: ['grim'], size: 0.2, follow: 0.15 },                                              // charge
  { t: STOP - 0.12, on: ['pip'], pts: t => [[STOPX, LANE - 50, 140], [GX, LANE - 120, 100]], size: 'wide' }, // stop dead, Grim flies
  { t: BURP - 0.3, on: ['grim'], pts: STACK_PT, size: 'medium', push: 0.04 },                      // blocks stack on his head
  { t: RBONK + 0.9, on: ['pip', 'grim'], pts: t => [[GX, STACK0 - 5 * BH - 20, 60]], size: 'medium' }, // Pip adds the top block
  { t: ACHOO - 0.2, on: ['grim'], pts: t => [[GX, STACK0 - 5 * BH, 60]], size: 'medium', push: 0.08 }, // ah… ah…
  { t: SNZ + 0.02, on: ['pip', 'grim'], pts: t => [[GX, STACK0 - 4 * BH, 60]], size: 'medium' },   // CHOO, topple
  { t: WAKE - 0.2, on: ['pip', 'grim'], pts: vacPt(), size: 'medium' },                            // …the eyes come back on
  { t: WAKE + 1.5, x: STOPX - 20, y: 1400, z: 2.0, push: 0.45 },                                   // push in on the red eyes
], { end: T_END });
const CUTS = SHOT.cuts;
const cam = SHOT.cam;

// ------------------------------- sound / music --------------------------------
cue(1.9, 'beep', 0.6); cue(T_GO, 'vac_run', 0.5); cue(T_GO + 0.9, 'vac_run', 0.45);
for (let t = T_AT; t < SPIN0 - 0.3; t += 0.9) cue(t, 'vac_run', 0.4, 0.95);
cue(SPIN0, 'vac_turbo', 0.5, 1.3); cue(SPIN0 + 0.05, 'shake', 0.5);
cue(TURBO - 0.05, 'beep', 0.6, 0.8); cue(TURBO + 0.05, 'vac_turbo', 0.8); for (let t = TURBO + 1.5; t < GULP; t += 0.95) cue(t, 'vac_run', 0.55, 1.25);
for (const t of SUCKS) cue(t - 0.05, 'suck', 0.8, 1 + hash(t) * 0.2);
cue(GULP - 0.05, 'suck', 0.9, 0.8); cue(GULP + 0.05, 'glitch', 0.8); cue(GULP + 0.1, 'zap', 0.5); addShake(GULP, 10);
cue(GLITCH1, 'vac_turbo', 0.6, 0.8); cue(YANK, 'whoosh', 0.7);
for (let t = RACE0; t < STOP; t += 0.9) cue(t, 'vac_run', 0.6, 1.3);
for (const t of [16.5, 17.6, 19.2, 20.0, 20.8]) cue(t, 'bonk', 0.4, 0.7);
cue(CHARGE - 1.4, 'vac_turbo', 0.6, 1.1); cue(CHARGE, 'whoosh_big', 0.6);
cue(STOP, 'block', 0.9); cue(STOP + 0.02, 'record_stop', 0.4); cue(STOP + 0.3, 'powerdown', 0.6); addShake(STOP, 26, 0.5);
for (let i = 0; i < 4; i++) cue(BURPS[i] - 0.02, 'burp', 0.7, 1 + i * 0.08);
cue(BURP + 2.1, 'burp', 0.8, 0.85); cue(RBONK, 'bonk', 0.9); addShake(RBONK, 6);
cue(SNZ, 'whoosh', 0.6); addShake(SNZ, 14); cue(BONK, 'bonk', 1, 0.9); addShake(BONK, 8);
cue(BONK + 1.3, 'sad_trombone', 0.55);
cue(WAKE, 'zap', 0.4); cue(WAKE + 0.85, 'beep', 0.7, 0.75); cue(WAKE + 1.5, 'vac_turbo', 0.8, 0.9); cue(WAKE + 2.4, 'bass_hit', 0.8);
addShake(FLUNG, 8); addShake(G.ev('hit').t, 12);
const MUSIC = [
  { t0: 0, t1: 1.85, style: 'happy' }, { t0: 1.85, t1: 2.35, style: 'none' }, { t0: 2.35, t1: T_AT, style: 'sneaky' },
  { t0: T_AT, t1: FLUNG, style: 'tension' }, { t0: FLUNG, t1: TURBO, style: 'sneaky' }, { t0: TURBO, t1: GULP, style: 'frantic' },
  { t0: GULP, t1: RACE0, style: 'tension' }, { t0: RACE0, t1: STOP, style: 'chase' }, { t0: STOP, t1: BURP, style: 'none' },
  { t0: BURP, t1: ACHOO - 0.2, style: 'happy' }, { t0: ACHOO - 0.2, t1: BONK, style: 'none' }, { t0: BONK + 1.9, t1: WAKE, style: 'happy' },
  { t0: WAKE, t1: T_END - 0.2, style: 'tension' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- render ---------------------------------------
const FRONT_PROPS = ['b0', 'b1', 'b2', 'b3', 'sp', 'remote'];
function drawDock(x) { rr(x - 70, LANE - 120, 140, 120, 18, lgrad(0, LANE - 120, 0, LANE, ['#eef3f6', '#b8c6d0']), 6); circ(x, LANE - 82, 10, '#6aff8a', 4); rr(x - 90, LANE - 10, 180, 14, 6, '#8a96a2', 5); }
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  applyCam(c, t); kitchenBack(t, c);
  drawDock(DOCK + 150);
  const v = vac(t), p = evalChar('pip', t), g = evalChar('grim', t);
  shadow(p.x, LANE + 4, Math.max(0, LANE - p.y), 110, 0.25); if (g.y > CT + 40) shadow(g.x, LANE + 4, Math.max(0, LANE - g.y), 110, 0.25);
  vcDraw(v.x, LANE, v);
  const [ix, iy] = vcIntake(v.x, LANE, v.dir);
  vcSuction(ix, iy, v.dir, v.suck * (v.turbo ? 1 : 0.6), t, v.turbo ? 640 : 420);
  if (t >= GLITCH1 && t < YANK + 0.3) vcSuction(ix, iy - 20, v.dir, 1, t, 380);
  drawProps(t, FRONT_PROPS.filter(id => !['path', 'flight'].includes(propState(id, t).mode)), { shadow: LANE });
  drawActor('grim', t, g); drawActor('pip', t, p);
  drawProps(t, FRONT_PROPS.filter(id => ['path', 'flight'].includes(propState(id, t).mode)));
  // FX
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land' && e.y >= LANE - 2) dust(e.x, LANE, e.t, t, 4, 36);
  if (t >= GULP && t < GLITCH1) { for (let i = 0; i < 3; i++) zigzag(v.x - 60 + i * 60, LANE - 130, v.x - 40 + i * 60 + Math.sin(t * 40 + i) * 20, LANE - 230, t, 1); }
  if (t >= RACE0 && t < STOP) { const sp = Math.abs(kf(t + 0.03, VXK) - kf(t - 0.03, VXK)) / 0.06; if (sp > 600) withAlpha(clamp((sp - 600) / 800), () => { for (let i = 0; i < 6; i++) line(v.x - v.dir * (150 + i * 14), LANE - 20 - i * 30, v.x - v.dir * (260 + hash(i + Math.floor(t * 20)) * 120), LANE - 20 - i * 30, 'rgba(255,255,255,.85)', 6); }); }
  for (const tt of [16.5, 17.6, 19.2, 20.0, 20.8]) impactBurst(v.x + v.dir * 0, LANE - 60, tt, t, 110, '#ffffff');
  impactBurst(BLOCK_X + 40, LANE - 40, STOP, t, 200, '#ffe36a', 0.35);
  impactBurst(GX + 10, RTOP - 30, RBONK, t, 120, '#ffffff'); impactBurst(GX, STACK0 - 30, BONK, t, 140, '#ffffff');
  for (const tb of BURPS) puff(ix, iy - 10, 30 * (1 + seg(t, tb, tb + 0.4)), 0.7 * (1 - seg(t, tb, tb + 0.4)) * (t >= tb ? 1 : 0), '#e8dcc8');
  if (t >= SNZ && t < SNZ + 0.8) { const k = seg(t, SNZ, SNZ + 0.8); for (let i = 0; i < 6; i++) withAlpha(1 - k, () => puff(GX - 60 - k * 260 * (0.6 + hash(i) * 0.6), LANE - GR + (hash(i + 4) - 0.5) * 80 * k, 18 + 24 * k, 1, '#ffffff')); }
  if (t >= BURP && t < BURP + 2.6) sparkles(GX, STACK0 - 2 * BH, BURP + 2.0, t, 6, 160);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t >= STOP && t < STOP + 0.2) flash(0.35 * (1 - seg(t, STOP, STOP + 0.2)));
  if (t >= CHARGE && t < STOP) speedLinesScreen(t, 0.35, 0);
  if (t >= WAKE + 1.5) focusLines(t, 0.45 * seg(t, WAKE + 1.6, WAKE + 2.0));
  grade(t, 0);
  if (t > T_END - 0.75) { const k = seg(t, T_END - 0.75, T_END - 0.1); const ex = W / 2 + (STOPX - 20 - c.x) * c.z, ey = H / 2 + (LANE - 110 - c.y) * c.z; iris(ex, ey, (1 - E.i(k)) * 1300); }
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
