'use strict';
// ===========================================================================
//  Episode 7 — THE ROBOT VACUUM CAME BACK (part 2). Dusk garden, one long chase with a travelling camera.
//  The red-eyed robot bursts out of the house after Pip and Grim → Grim trips Pip into its path, Pip
//  vaults over it and it goes after Grim → cornered at the pool, Grim lures it to the edge: it brakes
//  (cliff sensor), nudges, Grim falls in → it hunts Pip, who stands on the dark doormat: to the robot a
//  dark mat is a cliff, it can't come on → Grim shoves the robot onto the mat: cliff panic, full reverse,
//  Grim pinned to its back all the way to the pool → calm again, it purrs for Pip → Grim climbs out
//  dripping, the "clean-up" robot comes for the puddle, Grim dives back in → the robot slurps the whole
//  pool and burps the last gulp onto Grim's flame.
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 38.5; window.T_TOTAL = T_END;
const LANE = GAR.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R, HW = VC.w / 2;
const EDGE = 3290, WATER_Y = 1700, MAT = [120, 520];                       // pool edge on the lane · Grim in the water · doormat

// ------------------------------- the robot ------------------------------------
const T_TURN = 11.8, T_MAT = 15.4, PUSH0 = 19.4, PUSH1 = 20.2, REV0 = 20.9, REV1 = 22.6, BACK0 = 23.6, BACK1 = 25.6, CLEAN0 = 28.8, CLEAN1 = 30.9, SLURP0 = 31.6, SLURP1 = 34.0, BURP = 34.3;
const VXK = [[0, -60], [0.45, 150, 'o'], [3.4, 860, 'lin'], [4.2, 1250, 'lin'], [7.0, 2750, 'sm'], [8.3, 2750], [8.9, 3020, 'o'], [9.9, 3020], [10.1, 3070, 'io'],
  [12.4, 3070], [T_MAT, 650, 'io'], [PUSH0, 650], [PUSH1, 560, 'lin'], [REV0, 560], [REV1, EDGE - HW - 10, 'io'], [BACK0, EDGE - HW - 10], [BACK1, 650, 'io'],
  [CLEAN0, 650], [CLEAN1, 3060, 'io']];
const DIRK = [[0, 1], [T_TURN, -1], [CLEAN0 - 0.2, 1]];
function vac(t) {
  const x = kf(t, VXK), dir = step(t, DIRK);
  let mood = 'angry', turbo = 1, eyes = 1, look = 0, shake = 0, tilt = 0, sq = 0, suck = 0, puff = 0;
  const v = (kf(t + 0.03, VXK) - kf(t - 0.03, VXK)) / 0.06;
  if (Math.abs(v) > 300) { shake = 0.3; tilt = -Math.sign(v) * 0.05; }
  for (const tb of [8.9, T_MAT, REV1, CLEAN1]) if (t >= tb) sq += 0.2 * Math.exp(-(t - tb) * 8) * Math.cos((t - tb) * 30);
  if (t >= 7.4 && t < 8.3) shake = 1;                                                 // revs before the charge
  if (t >= T_TURN && t < T_TURN + 0.6) look = Math.sin((t - T_TURN) * 12);
  if (t >= T_MAT + 0.2 && t < PUSH0) { mood = 'swirl'; look = Math.sin(t * 5); }        // dark mat = cliff: confused
  if (t >= PUSH1 && t < REV0) { mood = 'swirl'; shake = 1; }                          // cliff panic
  if (t >= BACK0) { mood = 'calm'; turbo = 0; }
  if (t >= BACK1 + 0.6 && t < CLEAN0 - 0.3) mood = 'happy';
  if (t >= CLEAN0 - 0.3) { mood = 'calm'; suck = t < CLEAN1 ? 0.6 : 0; }
  if (t >= SLURP0) { suck = t < SLURP1 ? 1 : 0; puff = 0.3 * E.o(seg(t, SLURP0, SLURP1)) * (1 - E.o(seg(t, BURP, BURP + 0.25))); shake = t < SLURP1 ? 0.5 : 0; }
  if (t >= BURP + 0.3) mood = 'happy';
  return { x, dir, eyes, mood, look, suck, turbo, shake, tilt, sq, puff, t };
}

// ------------------------------- Pip ------------------------------------------
const P = track('pip', 420, LANE, { expr: 'scared', set: { faceX: 0.3 } }).look([0, 1450]);
P.vo('scream', { d: 0.9 }).hopTo(1300, { n: 7, d: 2.4, h: 55 }).look('grim');
const SHOVE = 2.75;
P.at(SHOVE).expr('shock').vo('oof').knockback(-160, { h: 70, spin: 0, bounces: 1, hitSfx: 'pop' }).look([800, 1500]).vo('gasp');
P.at(3.68).expr('determined').jumpTo(640, LANE, { h: 300, antic: false, big: true }).expr('confused').look('grim').vo('whoa', { dt: -0.75, g: 0.7 });
P.at(5.2).expr('laugh').vo('giggle', { n: 5 }).wait(0.8).expr('happy').hopTo(2300, { n: 8, d: 1.8 }).look('grim');
P.at(11.3).expr('laugh').vo('giggle', { n: 7 });
P.at(T_TURN + 0.2).expr('shock').look([3000, 1500]).vo('gasp').wait(0.3).expr('scared').vo('scream', { d: 0.8, pitch: 1.05 }).hopTo(300, { n: 10, d: 2.1 }).face(1).look([900, 1500]);
P.at(T_MAT + 0.5).expr('happy').vo('huh').at(16.6).expr('evil').vo('giggle', { n: 5 }).wait(0.7).expr('tongue');
P.at(PUSH1 + 0.05).expr('shock').vo('gasp').at(REV0 + 0.5).expr('laugh').vo('laugh', { n: 5 });
P.at(BACK1 - 0.7).expr('shock').at(BACK1 + 0.4).expr('confused').at(BACK1 + 0.7).expr('happy').vo('huh', { pitch: 1.1 }).hopTo(430, { n: 1 });
const PAT0 = P.t + 0.1;
for (let i = 0; i < 3; i++) P.at(PAT0 + i * 0.32).hands(P.handPose(1, 1.6, -0.55), 0.1).cue('bloop', 0.45, 1.2 + i * 0.1, 0.1).hands(P.handPose(1, 1.5, -0.25), 0.1, 0.16);
P.at(PAT0 + 1.0).hands(null, 0.2).expr('joy').vo('hum', { g: 0.6 }).wait(0.6).hopTo(300, { n: 1 }).face(1).expr('happy').look([3000, 1550]);
P.at(SLURP0 + 0.5).expr('shock').at(BURP + 0.6).expr('laugh').vo('laugh', { n: 7 }).wait(1.4).expr('joy');

// ------------------------------- Grim -----------------------------------------
const G = track('grim', 650, LANE, { expr: 'scared', set: { faceX: 0.3 } }).look([0, 1450]);
G.vo('scream', { d: 0.8 }).hopTo(1550, { n: 6, d: 2.3, h: 50 }).face(-1).look('pip');
G.at(SHOVE - 0.2).expr('evil').hands(G.handPose(0, 1.45, -0.1), 0.1).set({ rot: -0.18 }).wait(0.3).set({ rot: undefined }).hands(null, 0.2).vo('laugh', { n: 3, dt: 0.1 }).expr('laugh');
G.at(3.85).expr('shock').look([1100, 1500]).vo('uhoh').wait(0.35).expr('scared').vo('scream', { d: 1.0 }).hopTo(3170, { n: 9, d: 2.75 });
G.expr('shock').look([3600, 1650]).vo('uhoh', { pitch: 0.95 }).wait(0.45).face(-1).look([2700, 1500]).expr('evil').wait(0.25).expr('tongue').cue('raspberry', 0.6);
G.at(8.3).expr('evil').vo('laugh', { n: 2 }).jumpTo(3205, LANE, { h: 220 }).expr('laugh').vo('laugh', { n: 5 });
const NUDGE = 10.1;
G.at(NUDGE).impact(0.15).expr('shock').vo('whoa', { g: 1 });
G.path(0.7, t => { const k = seg(t, NUDGE, NUDGE + 0.7); return { x: 3205 + Math.sin(t * 22) * 6, y: LANE, rot: Math.sin(t * 16) * 0.35 * (0.4 + k) + 0.3 * k }; });
for (let i = 0; i < 4; i++) G.hands(i % 2 ? [[-1.3, -1.0], [1.2, 0.3]] : [[-1.2, 0.3], [1.3, -1.0]], 0.08, -0.7 + i * 0.17);
const FALL1 = G.t; G.vo('scream', { d: 0.4 });
const inPool = (t0, x0, y0, x1, h, d) => G.path(d, t => { const a = arc(t, t0, t0 + d, x0, y0, x1, WATER_Y, h); return { x: a.x, y: a.y, air: t < t0 + d, rot: 1.5 * seg(t, t0, t0 + d) }; });
inPool(FALL1, 3205, LANE, 3480, 120, 0.4); const SPL1 = G.t;
G.hands(null, 0.1).set({ rot: undefined }).impact(0.3);
const bob = (x0, d) => { const t0 = G.t; G.path(d, t => ({ x: x0 + Math.sin((t - t0) * 2) * 10, y: WATER_Y + Math.sin((t - t0) * 3.2) * 6, rot: Math.sin((t - t0) * 2.3) * 0.08 })); };
G.expr('shock').set({ on: 'water' }); bob(3480, 1.3); G.expr('angry').vo('grr', { d: 0.6, dt: -0.4 }); bob(3480, 0.9);
const OUT1 = G.t; G.set({ on: undefined }).path(0.6, t => { const a = arc(t, OUT1, OUT1 + 0.6, 3480, WATER_Y, 3160, LANE, 150); return { x: a.x, y: a.y, air: t < OUT1 + 0.6 }; }).impact(0.2).cue('squish', 0.6);
const DRIP0 = OUT1;
G.expr('sad').wait(0.2).cue('shake', 0.6).pose({ rot: 0.15 }, 0.1).pose({ rot: -0.15 }, 0.1).pose({ rot: 0.12 }, 0.1).pose({ rot: -0.1 }, 0.1);
G.at(15.5).expr('angry').look('pip').set({ steam: 1 }).vo('grr', { d: 0.7 }).at(16.2).hopTo(650 + HW + GR * 0.95, { n: 8, d: 2.6, sfx: 'squish', gain: 0.35 }).set({ steam: undefined }).face(-1).expr('evil').look([650, 1500]);
G.at(PUSH0 - 0.15).hands([[-1.0, -0.05], [-1.18, 0.28]], 0.12).set({ rot: -0.2, noBreath: true }).expr('strain').vo('strain', { d: 0.75 });
G.path(PUSH1 - PUSH0, t => ({ x: kf(t, VXK) + HW + GR * 0.95, y: LANE, sx: 1.04, sy: 0.96 }));
G.set({ rot: undefined, noBreath: undefined }).hands(null, 0.15).expr('evil').vo('laugh', { n: 2 }).at(REV0 - 0.15).expr('shock').vo('uhoh');
G.at(REV0).expr('scared').set({ on: 'robot' }).vo('scream', { d: 1.5 });
G.path(REV1 - REV0, t => ({ x: kf(t, VXK) + HW + GR * 0.8, y: LANE - 8, sx: 0.84, sy: 1.08, rot: -0.15 + Math.sin(t * 19) * 0.05, noBreath: true }));
const FL2 = G.t; G.set({ on: undefined });
inPool(FL2, G.x, LANE - 8, 3600, 260, 0.55); const SPL2 = G.t;
G.impact(0.3).expr('shock').set({ on: 'water' }); bob(3600, 1.2); G.expr('angry').set({ steam: 0.6 }).vo('grr', { d: 0.5, dt: -0.6 }); bob(3600, 2.3); G.set({ steam: undefined }).expr('sad'); bob(3600, 0.8);
const OUT2 = G.t; G.set({ on: undefined }).path(0.7, t => { const a = arc(t, OUT2, OUT2 + 0.7, 3600, WATER_Y, 3180, LANE, 170); return { x: a.x, y: a.y, air: t < OUT2 + 0.7 }; }).impact(0.2).cue('squish', 0.6);
const DRIP1 = OUT2;
G.wait(0.15).cue('shake', 0.6).pose({ rot: 0.15 }, 0.1).pose({ rot: -0.15 }, 0.1).pose({ rot: 0.12 }, 0.1).expr('happy');
G.at(29.3).expr('shock').look([1500, 1500]).vo('uhoh').wait(0.5).expr('scared').vo('scream', { d: 0.5 });
const DIVE = G.t + 0.1; G.at(DIVE).set({ on: undefined }); inPool(DIVE, 3180, LANE, 3520, 200, 0.6); const SPL3 = G.t;
G.impact(0.3).set({ on: 'water' }); bob(3520, 0.5); G.expr('tongue').cue('raspberry', 0.6); bob(3520, SLURP0 - G.t);
const DRAIN = t => E.sm(seg(t, SLURP0 + 0.2, SLURP1));
G.expr('shock').vo('gasp').path(SLURP1 - SLURP0, t => ({ x: 3520, y: WATER_Y + 6 * Math.sin(t * 3) * (1 - DRAIN(t)) })).expr('sad').vo('aww', { pitch: 0.9 });
const SPLAT = BURP + 0.45;
G.at(SPLAT).impact(0.25).expr('shock').set({ steam: 1 }).wait(0.4).expr('sad');
P.build(); G.build(); linkProps();
window.QA = { surfaces: [], ignore: [
  { check: 'sunk', who: 'grim', t0: SPL1 - 0.3, t1: OUT1 + 0.6 }, { check: 'sunk', who: 'grim', t0: SPL2 - 0.4, t1: OUT2 + 0.7 }, { check: 'sunk', who: 'grim', t0: SPL3 - 0.4, t1: T_END },
  { check: 'floating', who: 'grim', t0: REV0, t1: REV1 }, { check: 'overlap', t0: SHOVE - 0.3, t1: SHOVE + 0.3 }, { check: 'camera-jump', t0: REV0, t1: REV1 }] };   // deliberate whip-follow

// ------------------------------- camera: one travelling shot, few cuts --------
const VP = t => [[kf(t, VXK), LANE - 50, 140]];
const SHOT = shots([
  { t: 0, on: ['pip', 'grim'], pts: VP, size: 'medium', follow: 0.25 },
  { t: 4.3, on: ['grim'], pts: VP, size: 'medium', follow: 0.15, ease: 0.9, at: [0.42, 0.62] },
  { t: 7.1, on: ['grim'], pts: VP, size: 0.24, ease: 0.7, push: 0.05 },
  { t: NUDGE - 0.3, on: ['grim'], size: 'close', ease: 0.8 },
  { t: SPL1 - 0.3, on: ['grim'], pts: VP, size: 'medium', ease: 0.7 },
  { t: T_TURN + 0.3, on: ['pip'], pts: VP, size: 'medium', follow: 0.15, ease: 0.8, at: [0.58, 0.62] },
  { t: T_MAT + 0.1, on: ['pip'], pts: VP, size: 0.23, ease: 0.6, push: 0.05 },
  { t: 16.1, on: ['grim'], size: 0.22, follow: 0.2 },                                            // cut: Grim stomps back
  { t: 18.6, on: ['pip', 'grim'], pts: VP, size: 'medium', ease: 0.8 },
  { t: REV0 + 0.05, on: ['grim'], pts: VP, size: 0.2, follow: 0.08, ease: 0.5, at: [0.42, 0.62] },                 // whip along with the reversing robot
  { t: BACK0, on: ['pip'], size: 'close', push: 0.04 },                                           // cut: Pip relaxing on the mat
  { t: BACK1 - 1.8, on: ['pip'], pts: VP, size: 'medium', ease: 1.6, follow: 0.3 },
  { t: OUT2 - 0.2, on: ['grim'], size: 'medium', follow: 0.25 },                                                 // cut: Grim climbs out
  { t: CLEAN0 + 0.2, on: ['grim'], pts: VP, size: 'medium', follow: 0.3, ease: 1.8 },
  { t: SLURP0, on: ['grim'], pts: t => [[3060, LANE - 60, 160]], size: 'medium', push: 0.06, ease: 0.5 },
  { t: BURP + 1.3, on: ['pip'], size: 'close', push: 0.05 },                                       // cut: Pip laughs
  { t: BURP + 2.4, on: ['grim'], pts: t => [[3060, LANE - 60, 160]], size: 'medium', push: 0.06 }, // cut: Grim steaming, robot purring
], { end: T_END, at: [0.5, 0.62] });
const CUTS = SHOT.cuts, cam = SHOT.cam;

// ------------------------------- sound / music --------------------------------
cue(0.2, 'crash', 0.6); cue(0.3, 'beep', 0.6, 0.8); addShake(0.35, 14);
for (let t = 0.4; t < 8.9; t += 0.9) cue(t, 'vac_run', 0.5, 1.25);
cue(7.4, 'vac_turbo', 0.6); cue(8.9, 'record_stop', 0.5); cue(8.9, 'block', 0.5); cue(NUDGE, 'beep', 0.5);
cue(SPL1, 'splash_big', 0.9); addShake(SPL1, 10);
cue(T_TURN, 'beep', 0.6, 0.8); for (let t = 12.4; t < T_MAT; t += 0.9) cue(t, 'vac_run', 0.55, 1.3);
cue(T_MAT, 'record_stop', 0.5); cue(T_MAT + 0.3, 'glitch', 0.4); cue(T_MAT + 1.2, 'beep', 0.4, 0.7);
cue(PUSH1, 'glitch', 0.6); cue(PUSH1 + 0.05, 'beep', 0.6, 1.3); cue(PUSH1 + 0.25, 'beep', 0.6, 1.3); cue(PUSH1 + 0.45, 'beep', 0.6, 1.3);
cue(REV0, 'vac_turbo', 0.8, 1.1); cue(REV0 + 0.8, 'vac_run', 0.6, 1.4); cue(REV1, 'record_stop', 0.5);
cue(SPL2, 'splash_big', 1); addShake(SPL2, 12);
cue(BACK0 + 0.5, 'vac_run', 0.35, 0.9); cue(BACK1, 'beep', 0.5, 1.2); cue(BACK1 + 0.6, 'cheer_chime', 0.4);
cue(CLEAN0, 'beep', 0.5); for (let t = CLEAN0 + 0.2; t < CLEAN1; t += 0.9) cue(t, 'vac_run', 0.5, 1.1);
cue(SPL3, 'splash_big', 0.8);
cue(SLURP0, 'vac_turbo', 0.7, 0.8); for (let t = SLURP0 + 0.3; t < SLURP1; t += 0.45) cue(t, 'suck', 0.6, 0.7 + hash(t) * 0.3);
cue(BURP, 'burp', 1, 0.8); cue(SPLAT, 'splash_big', 0.5, 1.4); cue(SPLAT + 0.05, 'sizzle', 0.7); addShake(SPLAT, 8);
cue(BURP + 1.0, 'sad_trombone', 0.5);
const MUSIC = [
  { t0: 0, t1: 7.0, style: 'chase' }, { t0: 7.0, t1: 8.3, style: 'sneaky' }, { t0: 8.3, t1: SPL1, style: 'tension' }, { t0: SPL1, t1: T_TURN, style: 'happy' },
  { t0: T_TURN, t1: T_MAT, style: 'chase' }, { t0: T_MAT, t1: 16.1, style: 'none' }, { t0: 16.1, t1: PUSH1, style: 'sneaky' }, { t0: PUSH1, t1: SPL2, style: 'frantic' },
  { t0: SPL2, t1: CLEAN0, style: 'happy' }, { t0: CLEAN0, t1: SLURP0, style: 'chase' }, { t0: SLURP0, t1: BURP, style: 'tension' }, { t0: BURP + 0.5, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- render ---------------------------------------
function inWater(t) { return [[SPL1 - 0.05, OUT1 + 0.3], [SPL2 - 0.05, OUT2 + 0.35], [SPL3 - 0.05, SLURP0 + 0.6]].some(([a, b]) => t >= a && t < b); }
function drips(x, y, t0, t, dur = 3) { if (t < t0 || t > t0 + dur) return; withAlpha(1 - seg(t, t0 + dur - 0.6, t0 + dur), () => { for (let i = 0; i < 5; i++) { const k = ((t - t0) * 1.6 + i / 5) % 1; ell(x + (i - 2) * 26, y - GR * 1.2 + k * GR * 1.3, 6, 10, '#7fd8ff', 3); } }); }
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyDusk(c); applyCam(c, t); gardenBack(t, c);
  poolDrain(DRAIN(t), t);
  doorMat(MAT[0], MAT[1], LANE + 6);
  fireflies(t, 300, 3200, 1360);
  const v = vac(t), p = evalChar('pip', t), g = evalChar('grim', t);
  shadow(p.x, LANE + 4, Math.max(0, LANE - p.y), 110, 0.25); if (!inWater(t)) shadow(g.x, LANE + 4, Math.max(0, LANE - g.y), 110, 0.25);
  vcDraw(v.x, LANE, v);
  const [ix, iy] = vcIntake(v.x, LANE, v.dir);
  vcSuction(ix, iy, v.dir, v.suck, t, t >= SLURP0 ? 700 : 380);
  drawActor('grim', t, g);
  if (inWater(t) && DRAIN(t) < 0.9) waterOver(1655 + DRAIN(t) * 120, 0.5 * (1 - DRAIN(t)));
  drawActor('pip', t, p);
  // FX
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land' && Math.abs(e.y - LANE) < 2) dust(e.x, LANE, e.t, t, 4, 36);
  for (const ts of [SPL1, SPL2, SPL3]) { splashColumn(g.x, 1650, ts, t, 700, 220); ripples(g.x, 1660, ts, t, 3, 300); }
  drips(g.x, g.y, DRIP0, t); drips(g.x, g.y, DRIP1, t);
  if (t >= T_MAT && t < PUSH0) withAlpha(0.8, () => { for (let i = 0; i < 2; i++) { const k = ((t - T_MAT) * 0.8 + i / 2) % 1; X.save(); X.translate(v.x + 10 * i, LANE - 170 - k * 60); X.globalAlpha *= 1 - k; circ(0, 0, 22, '#ffd23a', 5); X.restore(); } });
  if (t >= PUSH1 && t < REV0) for (let i = 0; i < 3; i++) zigzag(v.x - 50 + i * 50, LANE - 130, v.x - 30 + i * 50 + Math.sin(t * 40 + i) * 15, LANE - 220, t, 1, '#ff5a5a');
  if (t >= BACK1 + 0.6 && t < CLEAN0 - 0.5) hearts(v.x, LANE - 140, BACK1 + 0.6, t, 4);
  if (t >= BURP && t < SPLAT) { const k = seg(t, BURP, SPLAT), a = arc(t, BURP, SPLAT, ix - 10, iy - 20, 3520, WATER_Y - GR * 2, 260); ell(a.x, a.y, 44 - 10 * k, 38 + 6 * k, 'rgba(110,200,255,.9)', 5); }
  if (t >= SPLAT) droplets(3520, WATER_Y - GR * 2, SPLAT, t, 14, 520, 9);
  impactBurst(3520, WATER_Y - GR * 2, SPLAT, t, 130, '#ffffff');
  impactBurst(1330, LANE - 100, SHOVE, t, 90, '#ffffff');
  impactBurst(EDGE - 60, LANE - 120, NUDGE, t, 80, '#ffffff');
  if (t >= REV0 && t < REV1) speedLinesScreen(t, 0.35, 0);
  if (t >= 0 && t < 0.6) { const k = seg(t, 0.15, 0.6); for (let i = 0; i < 6; i++) withAlpha(1 - k, () => rr(60 + (hash(i) - 0.5) * 300 * k + 50, 1250 + hash(i + 5) * 300 - 200 * k, 40, 24, 6, '#c88a4a', 4)); }
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  duskGrade(1);
  grade(t, 0);
  if (t < 0.12) flash(0.6 * (1 - t / 0.12));
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
