'use strict';
// ===========================================================================
//  Episode 11 — DOMINO TRAP (first episode on the upgraded engine: acting layer, run/tumble verbs,
//  dominoChain + simBodies physics, hit stop, impact frames, camera punch, directional shake).
//  Grim sets the last tile of a domino trap: a cupcake under a hanging bucket is the bait. Pip lifts the
//  cupcake → the string tips the first domino → dominoes → ball off a crate → seesaw launches a red ball
//  at the bucket → it overshoots, clangs off the post cap and ricochets onto Grim's spare red line →
//  the red line topples after Grim, who flees right under his own bucket → the last tile stops short of
//  the lever → Pip hops over him and flicks it: water, then the bucket on his head (twice), then the cap.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const T_END = 34.0; window.T_TOTAL = T_END;
const LANE = GAR.lane, FY = LANE + 40, BY = LANE - 24;          // front / back domino rows
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R, DH = 140;

// ------------------------------- the machine ----------------------------------
const PLATE = 900, POST = 760, CAP = [POST, 992], BUCK = [920, 1128], LEVER = 1092, LASTX = 1222;
const GRAB = 7.9, TA = GRAB + 0.3, A0X = 1480, AN = 10, ALAST = A0X + (AN - 1) * 58;
const CRATE = [ALAST + 36, ALAST + 156, FY - 80];                // x0, x1, top
const DA = dominoChain({ x0: A0X, n: AN, gap: 58, h: DH, t0: TA, fall: 0.42, speedup: 0.96 });
const HIT_A = DA.start[AN - 1] + DA.dur[AN - 1] * 0.46;
// ball A: knocked off the crate, flies onto the raised end of the seesaw (precomputed physics)
const SEE_A = 0.36, SEE_L = 200, SEE_PY = FY - SEE_L * Math.sin(SEE_A) - 9, SEE_TOP = SEE_PY - SEE_L * Math.sin(SEE_A) - 9;
const SIMA = simBodies({ ground: SEE_TOP, T: T_END, bodies: [{ id: 'a', x: ALAST + 91, y: CRATE[2] - 40, r: 40, e: 0.25, mu: 0.8, kicks: [[HIT_A, 500, -900]] }] });
const LANDA = SIMA.events.find(e => e.id === 'a');
const FLIP = LANDA.t, SEE_X = SIMA.at('a', FLIP).x + SEE_L * Math.cos(SEE_A) - 22;
const seeAng = t => t < FLIP ? -SEE_A : -SEE_A + 2 * SEE_A * E.i(seg(t, FLIP, FLIP + 0.11));
const seeEnd = (t, s) => { const a = seeAng(t); return [SEE_X + s * SEE_L * Math.cos(a), SEE_PY + s * SEE_L * Math.sin(a)]; };
// ball B (red): launched by the seesaw at the bucket, overshoots → post cap → ricochet onto the red line
const BB0 = (() => { const e = seeEnd(0, 1); return [e[0] - 34, e[1] - 9 - 46]; })();
const LAUNCH = FLIP + 0.06, CAPT = LAUNCH + 1.8, RIC1 = CAPT + 1.55;
const B0X = 2860;
const DB = dominoChain({ x0: B0X, n: 26, gap: 60, h: DH, t0: RIC1 + 0.03, dir: -1, fall: 0.45, speedup: 0.965 });
const BEND = DB.end, LASTTAP = BEND - 0.02;
const SIMB = simBodies({ ground: LANE + 10, T: T_END, bodies: [{ id: 'b', x: B0X - 30, y: BY - DH - 46, r: 46, e: 0.45, mu: 0.5, kicks: [[RIC1, 260, -700]] }] });
function ballB(t) {
  if (t < LAUNCH) { const e = seeEnd(t, 1); return { x: e[0] - 34, y: e[1] - 55, rot: 0 }; }
  if (t < CAPT) { const a = arc(t, LAUNCH, CAPT, BB0[0], BB0[1], CAP[0] + 66, CAP[1] + 6, 420); return { x: a.x, y: a.y, rot: -(t - LAUNCH) * 9 }; }
  if (t < RIC1) { const a = arc(t, CAPT, RIC1, CAP[0] + 66, CAP[1] + 6, B0X - 30, BY - DH - 46, 300); return { x: a.x, y: a.y, rot: (t - CAPT) * 7 }; }
  const s = SIMB.at('b', t); return { x: s.x, y: s.y, rot: s.rot, sq: s.sq };
}
function ballA(t) {
  if (t < FLIP) { const s = SIMA.at('a', t); return { x: s.x, y: s.y, rot: s.rot, sq: s.sq }; }
  const e = seeEnd(t, -1); return { x: e[0] + 40, y: e[1] - 9 - 40 + 6, rot: 0, sq: 0 };
}
// dominoes: front row (white, chain A), back row (red, chain B), the last red one alone by the lever
const FLICK = 23.0, LEVT = FLICK + 0.32;
function domA(i, t) {
  const d = DA.at(i, t); let a = d.angle;
  if (t > 0.95 && t < 2.3) a += 0.07 * Math.sin((t - 0.95) * 16 - (AN - 1 - i) * 0.55) * Math.exp(-(t - 0.95) * 2.6) * seg(t, 0.95, 1.1);
  return { x: d.x, a };
}
function lastDom(t) {
  let a = 0;
  if (t >= LASTTAP && t < FLICK) a = -0.09 * Math.sin((t - LASTTAP) * 14) * Math.exp(-(t - LASTTAP) * 3.2);
  if (t >= FLICK) a = -Math.min(1.08, 1.571 * Math.pow((t - FLICK) / 0.4, 2)) + (t > LEVT ? 0.04 * Math.exp(-(t - LEVT) * 9) * Math.sin((t - LEVT) * 40) : 0);
  return a;
}
const leverAng = t => t < LEVT ? 0.35 : 0.35 - 0.9 * E.o(seg(t, LEVT, LEVT + 0.1));
// bucket: hangs → tips (pour) → rope snaps → falls on Grim → thrown up → falls back on him
const TIP = LEVT + 0.05, POUR0 = TIP + 0.15, SPLASH = TIP + 0.32, SNAP = SPLASH + 1.0, BONK1 = SNAP + 0.38;
const THROW = BONK1 + 1.85, BONK2 = THROW + 1.25, WALK = BONK2 + 1.2, POSTHIT = WALK + 1.0, CAPHIT = POSTHIT + 0.62;

// ------------------------------- characters -----------------------------------
const UPH = [[-1.02, -0.68], [1.02, -0.68]];
const domHold = hp => { const [x, y] = hp[1]; dominoDraw(x, y + DH / 2, 0, '#fdf8ec', '#2a1638'); };
const G = track('grim', ALAST - 116, LANE, { expr: 'determined', set: { faceX: 0.3, hold: domHold, sweat: 0.6 } }).face(1).look([ALAST, FY - 60]);
G.hands([[-0.75, 0.42], [1.2, 0.12]], 0.01).hands([[-0.72, 0.46], [1.24, 0.6]], 0.8, 0.05).set({ noBreath: true }, 0);
G.at(0.92).set({ hold: undefined }).cue('tink', 0.5, 0.8).cue('domino', 0.5).hands([[-0.75, 0.42], [1.05, 0.3]], 0.35, 0.1);
G.at(1.05).expr('scared').vo('gasp', { pitch: 1.1 }).set({ sweat: 1 });
G.at(2.15).expr('evil').set({ sweat: undefined, noBreath: undefined }).vo('giggle').hands(null, 0.3);
G.at(2.7).look([2300, LANE - 200]).walkTo(2740, { gain: 0.18, sfx: 'tiptoe' }).face(-1).look([1500, LANE - 120]);
G.at(9.4).expr('evil').hands([[-0.32, 0.38], [0.32, 0.38]], 0.25);                                     // rubs hands
for (let t = 9.7; t < FLIP - 0.9; t += 0.36) G.at(t).hands([[-0.26, 0.34], [0.38, 0.42]], 0.17).hands([[-0.38, 0.42], [0.26, 0.34]], 0.17, 0.18);
G.at(FLIP - 0.5).hands(null, 0.2).look([SEE_X, LANE - 300]);
G.at(FLIP + 0.1).expr('excited').hands(UPH, 0.12).jumpTo(2740, LANE, { h: 110, antic: false }).vo('yay', { pitch: 0.9 });
G.at(LAUNCH + 0.9).hands(null, 0.3).expr('evil').look([1100, 900]);
G.at(CAPT + 0.02).expr('shock').vo('uhoh', { dt: 0.15 });
G.at(RIC1 - 0.55).expr('scared').look([B0X, LANE - 220]).hands([[-1.1, -0.4], [1.1, -0.4]], 0.15);
// the red line topples after him: he runs, trips, rolls, runs again — and stops right under the bucket
const RUN0 = RIC1 + 0.35;
G.at(RUN0).vo('scream', { d: 0.9 }).hands(null, 0.1).run(2400, { d: 0.6 }).tumble(-200, { d: 0.5 }).expr('scared').wait(0.25).run(BUCK[0], { d: 1.9 });
G.face(1).expr('scared').look([1500, LANE - 100]);
G.at(LASTTAP).expr('shock').set({ noBreath: true });
G.at(LASTTAP + 0.9).expr('happy').set({ noBreath: undefined }).vo('aww', { pitch: 1.2 });
G.at(LASTTAP + 1.6).expr('laugh').vo('laugh', { n: 4 }).hands(UPH, 0.15).set({ rot: -0.12 }).set({ rot: undefined }, LASTTAP + 3.1);
G.at(20.95).hands(null, 0.2).expr('confused').look('pip');
G.at(22.3).expr('shock').vo('gasp').hands([[-1.15, -0.55], [1.15, -0.55]], 0.15);
for (let t = 22.45; t < 22.95; t += 0.16) G.at(t).set({ rot: 0.1 }).set({ rot: -0.1 }, t + 0.08);
G.at(22.95).set({ rot: undefined }).look([1000, 1180]);
G.at(SPLASH).expr('shock').set({ wet: 1 }).hands(null, 0.1).impact(0.4).vo('oof', { dt: 0.05 });
G.at(SPLASH + 0.55).expr('angry').set({ steam: 0.7 }).look('pip');
G.at(BONK1).impact(0.45).expr('shock').set({ steam: undefined });
G.at(BONK1 + 0.6).expr('angry').vo('grr').set({ steam: 1 });
G.at(THROW - 0.25).hands(UPH, 0.12).set({ sy: 0.92 }).set({ sy: undefined }, THROW).hands(null, 0.4, 0.3).look([BUCK[0], 700]).expr('evil');
G.at(BONK2).impact(0.6).expr('shock').set({ steam: undefined, dizzy: 1 }).vo('oof', { pitch: 0.8 });
G.at(WALK).walkTo(POST + 80, { gain: 0.25, d: 0.95 });
G.at(POSTHIT).impact(0.3).set({ rot: 0.15 }).set({ rot: undefined }, POSTHIT + 0.3);
G.at(CAPHIT).impact(0.35).vo('aww', { pitch: 0.7, dt: 0.4 }).set({ dizzy: undefined }, CAPHIT + 1.6).expr('sad', 0.5);

const P = track('pip', 120, LANE, { expr: 'happy', set: { faceX: 0.3 } });
P.at(4.5).look([PLATE, LANE - 30]).hopTo(560, { n: 4, gain: 0.35 }).vo('hum');
P.at(5.85).expr('excited').look([PLATE, LANE - 40]).cue('sniff', 0.6, 1.1).vo('yay', { dt: 0.3 });
P.at(6.6).hopToReach(PLATE, { n: 2 });
const PH = P.frontIndex();
P.at(GRAB - 0.25).hands(P.handPose(PH, 1.25, 0.7), 0.15).set({ faceY: 0.25 });
P.at(GRAB).set({ hold: cupHold(PH) }).hands(P.handPose(PH, 0.95, -0.2), 0.2).set({ faceY: undefined }).expr('joy').cue('pop', 0.3, 1.3);
P.at(GRAB + 0.55).face(-1).expr('happy').hopTo(470, { n: 2 }).face(1);
P.set({ hold: cupHold(1, true) }).expr('chew').set({ sx: 1.05, sy: 0.95 });
for (let t = 10.0; t < 20.5; t += 0.55) if (Math.abs(t - CAPT) > 0.6) cue(t, 'munch', 0.35, 1.2 + 0.1 * Math.sin(t * 3));
P.at(CAPT + 0.05).expr('confused').look(CAP).at(CAPT + 0.8).expr('chew').look([700, LANE - 60]);
P.at(20.6).set({ hold: undefined, sx: undefined, sy: undefined }).hands(null, 0.35).expr('happy').look('grim').cue('ding', 0.3, 1.4);
P.at(21.0).jumpTo(LASTX + 140, LANE, { h: 330 }).face(-1).look([LASTX, BY - 110]);
P.at(22.25).expr('tongue').vo('giggle', { dt: 0.1 });
P.at(FLICK - 0.22).hands(P.handPose(P.frontIndex(), 1.05, -0.45), 0.14).hands(P.handPose(P.frontIndex(), 1.32, -0.62), 0.07, 0.16).cue('tap', 0.6, 1.3, 0.22).hands(null, 0.3, 0.5);
P.at(SPLASH + 0.2).expr('laugh').vo('laugh', { n: 3 }).look('grim');
P.at(BONK1 + 0.2).expr('laugh').vo('giggle', { pitch: 1.1 });
P.at(BONK2 + 0.15).expr('laugh').vo('laugh', { n: 4 }).set({ rot: 0.18 }).set({ rot: undefined }, BONK2 + 1.5);
P.at(CAPHIT + 0.25).expr('laugh').vo('laugh', { n: 5, pitch: 1.1 }).jumpTo(LASTX + 140, LANE, { h: 60, antic: false });
G.build(); P.build(); linkProps();

// ------------------------------- props / draw helpers -------------------------
function dominoDraw(x, y, a, col, dot, s = 1) {
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s);
  rr(-11, -DH, 22, DH, 5, col, 5); line(-8, -DH / 2, 8, -DH / 2, dot, 3);
  for (const yy of [-DH * 0.78, -DH * 0.26]) circ(0, yy, 3.6, dot, 0);
  X.restore();
}
function cupHold(i, munch = false) { return hp => { const [x, y] = hp[i]; cupcake(x + (munch ? -8 : 0), y - 6, 0.46, { bites: munch ? 1 : 0 }); }; }
function cupMunch(t) { return t < GRAB; }
function crateDraw() { const [x0, x1, top] = CRATE; rr(x0, top, x1 - x0, FY - top, 8, '#c98a4a', 6); line(x0 + 6, top + (FY - top) / 2, x1 - 6, top + (FY - top) / 2, '#8a5a2a', 4); line(x0 + 8, top + 6, x1 - 8, FY - 6, '#8a5a2a', 5); }
function seesawDraw(t) {
  poly([SEE_X - 44, FY, SEE_X + 44, FY, SEE_X, SEE_PY + 4], '#7a4a2a', 6);
  X.save(); X.translate(SEE_X, SEE_PY); X.rotate(seeAng(t)); rr(-SEE_L - 6, -9, SEE_L * 2 + 12, 18, 6, '#e8a040', 5); X.restore();
  circ(SEE_X, SEE_PY, 9, '#5a3a1a', 4);
}
function ballDraw(b, col, hi, r) { X.save(); X.translate(b.x, b.y); X.scale(1 + (b.sq || 0), 1 - (b.sq || 0)); X.rotate(b.rot); circ(0, 0, r, col, 6); X.beginPath(); X.arc(0, 0, r * 0.72, -0.6, 0.9); X.strokeStyle = hi; X.lineWidth = 6; X.stroke(); X.restore(); circ(b.x - r * 0.35, b.y - r * 0.4, r * 0.18, 'rgba(255,255,255,.7)', 0); }
function bucketPose(t) {
  const g = evalChar('grim', Math.min(t, T_END)), headY = g.y - g.R * 2 * (1 - (g.q || 0) * 0.6) + 10;
  if (t < TIP) return { x: BUCK[0], y: BUCK[1], a: 0, hang: true };
  if (t < SNAP) return { x: BUCK[0], y: BUCK[1], a: -2.1 * E.back(seg(t, TIP, TIP + 0.3)), hang: true };
  if (t < BONK1) { const k = seg(t, SNAP, BONK1); return { x: lerp(BUCK[0], g.x, k), y: lerp(BUCK[1] - 20, headY + 4, k * k), a: lerp(-2.1, -Math.PI, k) }; }
  if (t < THROW) return { x: g.x, y: headY + 4, a: -Math.PI, onHead: true };
  if (t < BONK2) { const a = arc(t, THROW, BONK2, g.x, headY, g.x, headY + 4, 1350); return { x: a.x, y: a.y, a: -Math.PI - TAU * 2 * E.sm(seg(t, THROW, BONK2)) }; }
  return { x: g.x, y: headY + 4, a: -Math.PI, onHead: true };
}
function bucketDraw(b, t, water) {
  X.save(); X.translate(b.x, b.y); X.rotate(b.a);
  // rope handle (pivot at the top centre)
  X.beginPath(); X.arc(0, 8, 72, Math.PI * 1.05, Math.PI * 1.95); X.strokeStyle = OL; X.lineWidth = 6; X.stroke();
  poly([-78, 0, 78, 0, 62, 118, -62, 118], '#4aa0e8', 6);
  for (const yy of [26, 92]) line(-74 + yy * 0.12, yy, 74 - yy * 0.12, yy, '#2a78c0', 5);
  if (water > 0) ell(0, 4, 74, 12, '#9fdcff', 4);
  X.restore();
}

// ------------------------------- camera ---------------------------------------
const frontA = t => { let i = 0; for (let j = 0; j < DA.n; j++) if (t >= DA.start[j]) i = j; return DA.at(i, t).x + 80; };
const frontB = t => { let i = 0; for (let j = 0; j < DB.n; j++) if (t >= DB.start[j]) i = j; return DB.at(i, t).x - 60; };
const SHOT = shots([
  { t: 0, on: ['grim'], pts: () => [[ALAST, FY - 70, 90]], size: 'close', push: 0.08, at: [0.5, 0.58] },
  { t: 2.5, on: ['grim'], pts: () => [[ALAST + 90, FY - 120, 100], [SEE_X, FY - 80, 120]], size: 'wide', follow: 0.4, ease: 1.1, curve: 'sm' },
  { t: 3.9, pts: () => [[POST, CAP[1], 60], [430, LANE - 60, 60], [PLATE + 80, FY - 40, 140], [BUCK[0], BUCK[1] + 60, 90]], size: 0.5, ease: 1.3, at: [0.5, 0.55] },
  { t: 6.4, on: ['pip'], pts: () => [[PLATE, LANE - 40, 80], [A0X, FY - 120, 60]], size: 'medium', follow: 0.3, ease: 0.7 },
  { t: TA + 0.25, pts: t => [[frontA(t), FY - 90, 130], [frontA(t) - 380, FY - 90, 60]], size: 0.42, follow: 0.2, lead: 0.25, ease: 1.0, at: [0.5, 0.6] },
  { t: HIT_A - 0.35, pts: () => [[ALAST + 80, FY - 120, 110], [SEE_X, SEE_PY - 60, 220]], size: 0.42, ease: 0.8 },
  { t: FLIP + 0.12, on: ['grim'], size: 'medium', at: [0.5, 0.6] },                                           // cut: Grim cheers
  { t: LAUNCH + 0.55, pts: t => [[ballB(t).x, ballB(t).y, 120], [ballB(t).x, LANE - 40, 40]], size: 0.36, follow: 0.18, lead: 0.2 },                     // cut: follow the ball
  { t: CAPT - 0.32, pts: () => [[CAP[0] + 40, CAP[1], 100], [BUCK[0], LANE - 40, 80]], on: ['pip'], size: 0.34 },                                                             // cut: the cap
  { t: CAPT + 0.35, pts: t => [[ballB(t).x, ballB(t).y, 120], [ballB(t).x, LANE - 40, 40]], size: 0.36, follow: 0.18, lead: 0.25, ease: 1.0 },
  { t: RIC1 - 0.5, on: ['grim'], pts: () => [[B0X, BY - 140, 120]], size: 'medium', ease: 0.7 },
  { t: RUN0 + 0.3, on: ['grim'], pts: t => [[frontB(t), BY - 90, 120]], size: 'wide', follow: 0.2, lead: 0.15, ease: 0.6 },
  { t: BEND - 0.25, on: ['grim'], pts: () => [[LASTX, BY - 120, 120], [BUCK[0], BUCK[1], 80]], size: 'medium', ease: 0.6 },
  { t: 20.8, on: ['grim', 'pip'], pts: () => [[BUCK[0], BUCK[1], 80]], size: 'wide', follow: 0.3, ease: 0.6 },
  { t: 22.2, on: ['pip'], pts: () => [[LASTX, BY - 110, 80], [LEVER, BY - 60, 60]], size: 'close', at: [0.5, 0.6] },   // cut: the flick
  { t: LEVT - 0.05, on: ['grim'], pts: () => [[BUCK[0], BUCK[1], 100], [LEVER, BY - 60, 60]], size: 'medium' },                                                            // cut: the bucket
  { t: SPLASH + 0.7, on: ['grim', 'pip'], pts: () => [[BUCK[0], BUCK[1] - 40, 80]], size: 'medium', ease: 0.6 },
  { t: THROW + 0.1, on: ['grim', 'pip'], pts: t => [[bucketPose(t).x, bucketPose(t).y, 100]], size: 'wide', follow: 0.12, ease: 0.4 },
  { t: BONK2 + 0.3, on: ['grim', 'pip'], size: 'medium', ease: 0.5 },
  { t: WALK + 0.2, on: ['grim', 'pip'], pts: () => [[CAP[0], CAP[1], 60]], size: 'medium', follow: 0.3, ease: 0.6 },
  { t: CAPHIT + 0.9, on: ['pip'], size: 'close', push: 0.06 },                                               // cut: Pip laughs
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- impacts / sound / music ------------------------
addShake(HIT_A, 5, 0.2); hitStop(CAPT, 0.09); impactFrame(CAPT, CAP[0] + 30, CAP[1], { r: 150 }); camPunch(CAPT, 0.08); addShake(CAPT, 22, 0.4, Math.PI);
hitStop(SPLASH, 0.07); addShake(SPLASH, 14, 0.35, Math.PI / 2);
hitStop(BONK1, 0.07); addShake(BONK1, 16, 0.35, Math.PI / 2); camPunch(BONK1, 0.05);
hitStop(BONK2, 0.1); impactFrame(BONK2, G.posAt(BONK2).x, LANE - GR * 2.1, { r: 170 }); camPunch(BONK2, 0.1); addShake(BONK2, 26, 0.45, Math.PI / 2);
addShake(POSTHIT, 10, 0.3, Math.PI); addShake(CAPHIT, 10, 0.3, Math.PI / 2);
for (let i = 0; i < DA.n; i++) cue(DA.start[i] + DA.dur[i] * 0.5, 'domino', 0.55, 1 + 0.02 * i);
for (let i = 0; i < DB.n; i++) cue(DB.start[i] + DB.dur[i] * 0.5, 'domino', 0.5, 0.85 + 0.012 * i);
cue(TA - 0.05, 'twang', 0.4, 1.6); cue(HIT_A, 'knock', 0.6, 1.2); cue(FLIP, 'clang', 0.4, 0.7); cue(FLIP, 'catapult', 0.8);
cue(LAUNCH + 0.05, 'whoosh_big', 0.7); cue(CAPT, 'clang', 1.0); cue(CAPT, 'bonk', 0.5, 1.3); cue(CAPT + 0.1, 'whoosh', 0.5, 0.8);
cue(RIC1, 'boing_small', 0.8); cue(RIC1 + 0.05, 'domino', 0.7, 0.8);
for (const e of SIMB.events) if (e.t > RIC1 + 0.05) cue(e.t, 'boing_small', clamp(e.v / 1500, 0.15, 0.5), 1.2);
cue(LASTTAP, 'tink', 0.5, 0.9); cue(BEND + 0.6, 'squeak', 0.3, 1.2);
cue(LEVT, 'click', 0.8); cue(LEVT, 'domino', 0.7, 1.1); cue(TIP, 'creak', 0.6); cue(POUR0, 'gush', 0.8); cue(SPLASH, 'splash_big', 0.9);
cue(SNAP, 'snap', 0.7); cue(SNAP + 0.05, 'whoosh_down', 0.5); cue(BONK1, 'clang', 0.9, 0.8); cue(BONK1, 'bonk', 0.6);
cue(THROW, 'whoosh_big', 0.7, 1.1); cue(BONK2 - 0.35, 'bomb_whistle', 0.4, 1.4); cue(BONK2, 'clang', 1.0, 0.7); cue(BONK2, 'bonk', 0.8, 0.8); cue(BONK2 + 0.1, 'dizzy', 0.6);
cue(POSTHIT, 'thud', 0.8); cue(POSTHIT + 0.08, 'boing_small', 0.5, 0.8); cue(CAPHIT - 0.3, 'whoosh_down', 0.4, 1.4); cue(CAPHIT, 'ting', 0.9); cue(CAPHIT + 0.05, 'clang', 0.5, 1.3);
const MUSIC = [
  { t0: 0, t1: 2.3, style: 'tension' }, { t0: 2.3, t1: TA - 0.2, style: 'sneaky' }, { t0: TA, t1: RIC1 - 0.6, style: 'build' },
  { t0: RIC1 + 0.3, t1: BEND, style: 'chase' }, { t0: BEND + 1.2, t1: FLICK - 0.6, style: 'sneaky' },
  { t0: SPLASH + 0.3, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [{ check: 'offscreen', who: 'pip', t0: 0, t1: 5.5 }, { check: 'frozen', who: 'pip', t0: 0, t1: 5 }] };

// ------------------------------- render ---------------------------------------
function machineBack(t) {
  // post, arm, cap
  rr(POST - 16, CAP[1] + 10, 32, BY - CAP[1] - 10, 6, '#9a6a3a', 6);
  rr(POST - 10, BUCK[1] - 108, BUCK[0] - POST + 40, 20, 6, '#9a6a3a', 6);
  const capOff = t >= CAPHIT - 0.62 && t >= POSTHIT;
  if (!capOff) { const sq = t >= CAPT && t < CAPT + 0.25 ? 0.2 * (1 - seg(t, CAPT, CAPT + 0.25)) : 0; ell(CAP[0], CAP[1], 30 * (1 + sq), 30 * (1 - sq), '#e8343a', 6); circ(CAP[0] - 9, CAP[1] - 10, 7, 'rgba(255,255,255,.7)', 0); }
  // lever box + paddle + rope to the bucket bottom
  rr(LEVER - 26, BY - 34, 52, 34, 6, '#7a5a3a', 5);
  const la = leverAng(t), px = LEVER + Math.sin(la) * 80, py = BY - 30 - Math.cos(la) * 80;
  line(LEVER, BY - 30, px, py, OL, 11); line(LEVER, BY - 30, px, py, '#e8a040', 6);
  const b = bucketPose(t);
  if (b.hang) { const bx = b.x + Math.cos(b.a + Math.PI / 2) * 118 + Math.cos(b.a) * 50, by = b.y + Math.sin(b.a + Math.PI / 2) * 118 + Math.sin(b.a) * 50; X.beginPath(); X.moveTo(px, py); X.quadraticCurveTo((px + bx) / 2 + 30, (py + by) / 2 + (t < LEVT ? 60 : 0), bx, by); X.strokeStyle = '#f2eee8'; X.lineWidth = 5; X.stroke(); }
  if (b.hang) line(BUCK[0], BUCK[1] - 96, b.x, b.y - 64 + 0 * t, '#f2eee8', 5);
  else if (t < SNAP + 0.4) line(BUCK[0], BUCK[1] - 96, BUCK[0] + 10, BUCK[1] - 40 + 40 * seg(t, SNAP, SNAP + 0.4), '#f2eee8', 5);
  // back row: the red spare line + the last tile
  for (let i = DB.n - 1; i >= 0; i--) { const d = DB.at(i, t); dominoDraw(d.x, BY, d.angle, '#d2454c', '#ffe8e8', 0.8); }
  dominoDraw(LASTX, BY, lastDom(t), '#e8343a', '#ffffff', 0.9);
}
function waterFx(t) {
  const b = bucketPose(t); const g = evalChar('grim', t);
  if (t >= POUR0 && t < SPLASH + 0.45) {
    const k = seg(t, POUR0, SPLASH + 0.45), mx = b.x - 92, my = b.y + 30, gy = g.y - g.R * 1.9, a = 1 - seg(t, SPLASH + 0.2, SPLASH + 0.45);
    withAlpha(a, () => { X.beginPath(); X.moveTo(mx - 40, my); X.quadraticCurveTo(mx - 10, my + 60, g.x - 70, gy); X.lineTo(g.x + 70, gy); X.quadraticCurveTo(mx + 40, my + 80, mx + 50, my + 10); X.closePath(); X.fillStyle = 'rgba(120,200,255,.85)'; X.fill(); X.strokeStyle = OL; X.lineWidth = 5; X.stroke(); });
    droplets(g.x, gy, POUR0 + 0.1, t, 18, 520, 5, 1.0, 2600, 1.1);
  }
  if (t >= SPLASH) { droplets(g.x, g.y - g.R, SPLASH, t, 22, 700, 9, 1.2, 2600, 1.2); ripples(g.x, LANE + 8, SPLASH + 0.1, t, 3, 260, 1.3); }
}
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyScreen(c); applyCam(c, t); gardenBack(t, c);
  machineBack(t);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  softShadow(p.x, LANE + 4, 110, 1, LANE - p.y); softShadow(g.x, LANE + 4, 110, 1, LANE - g.y);
  // Grim's hiding bush (behind him only until he leaves)
  const bushIn = t < RUN0;
  if (!bushIn) bushDraw(2800, LANE + 4);
  // the bait: cupcake on a plate, string to the first white domino
  ell(PLATE, LANE + 8, 70, 14, '#ffffff', 5);
  if (t < GRAB) cupcake(PLATE, LANE + 2, 0.46);
  const d0 = domA(0, t), top0 = [d0.x + Math.sin(d0.a) * DH, FY - Math.cos(d0.a) * DH];
  if (t < TA + 0.6) { const from = t < GRAB ? [PLATE + 20, LANE - 10] : handWorld('pip', t, PH, p); withAlpha(1 - seg(t, TA + 0.3, TA + 0.6), () => { X.beginPath(); X.moveTo(from[0], from[1]); X.quadraticCurveTo((from[0] + top0[0]) / 2, Math.max(from[1], top0[1]) + (t < GRAB ? 40 : 4), top0[0], top0[1]); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.stroke(); }); }
  if (t < 2.6) drawWhite(t);
  drawActor('grim', t, g);
  if (t >= BONK1 - 0.02 || t < SNAP) {}
  drawActor('pip', t, p);
  if (bushIn) bushDraw(2800, LANE + 4);
  const b = bucketPose(t);
  bucketDraw(b, t, t < POUR0 ? 1 : 0);
  waterFx(t);
  // front row: crate, ball A, seesaw, ball B, white line
  crateDraw(); seesawDraw(t);
  ballDraw(ballA(t), '#ffd24a', '#ffffff', 40);
  ballDraw(ballB(t), '#e8343a', '#ffb0b0', 46);
  if (t >= 2.6) drawWhite(t);
  // cap pops off when Grim walks into the post and lands on the bucket
  if (t >= POSTHIT && t < CAPHIT + 0.6) { const gg = evalChar('grim', CAPHIT), hy = gg.y - gg.R * 2 - 110; const k = seg(t, POSTHIT, CAPHIT); const a = arc(Math.min(t, CAPHIT), POSTHIT, CAPHIT, CAP[0], CAP[1], gg.x, hy, 160); const bnc = t > CAPHIT ? -Math.sin(seg(t, CAPHIT, CAPHIT + 0.6) * Math.PI) * 60 : 0; ell(a.x + (t > CAPHIT ? 40 * seg(t, CAPHIT, CAPHIT + 0.6) : 0), a.y + bnc, 30, 30, '#e8343a', 6); }
  else if (t >= CAPHIT + 0.6) { const gg = evalChar('grim', t); ell(gg.x + 40, gg.y - gg.R * 2 - 120, 30, 26, '#e8343a', 6); }
  // dust / FX
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8) dust(e.x, LANE, e.t, t, 5, 46);
  dust(G.posAt(RUN0 + 0.6).x, LANE, RUN0 + 0.6, t, 7, 55);
  impactBurst(CAP[0] + 30, CAP[1], CAPT, t, 140, '#fff36a');
  impactBurst(B0X - 20, BY - DH, RIC1, t, 90, '#ffffff');
  impactBurst(LASTX - 100, BY - 40, LEVT, t, 70, '#ffffff');
  if (t >= BONK1 && t < BONK1 + 0.5) impactRing(g.x, g.y - g.R * 2.2, BONK1, t, 180);
  if (t >= BONK2 && t < BONK2 + 0.6) impactRing(g.x, g.y - g.R * 2.2, BONK2, t, 260);
  if (t >= BONK2 + 0.1 && t < WALK + 2.8) { for (let i = 0; i < 4; i++) { const a = t * 6 + i * 1.57; star5(g.x + Math.cos(a) * 120, g.y - g.R * 2.5 + Math.sin(a) * 30, 18, '#ffe24a'); } }
  drawImpactFrames(t);
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.18);
  if (t < 0.1) flash(0.5 * (1 - t / 0.1));
}
function drawWhite(t) { for (let i = DA.n - 1; i >= 0; i--) { const d = domA(i, t); if (i === AN - 1 && t < 0.92) continue; dominoDraw(d.x, FY, d.a, '#fdf8ec', '#2a1638'); } }
function bushDraw(x, y) { for (const [dx, dy, r] of [[-90, -70, 80], [0, -110, 100], [95, -72, 82], [-40, -40, 70], [50, -40, 70]]) ell(x + dx, y + dy, r, r * 0.85, '#4aa244', 6); for (const [dx, dy, r] of [[-60, -95, 40], [30, -140, 46], [100, -95, 36]]) ell(x + dx, y + dy, r, r * 0.8, '#5fbe55', 0); }
function star5(x, y, r, col) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; p.push(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } X.beginPath(); X.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) X.lineTo(p[i], p[i + 1]); X.closePath(); X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = OL; X.stroke(); }
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ TA, HIT_A: +HIT_A.toFixed(2), FLIP: +FLIP.toFixed(2), SEE_X: Math.round(SEE_X), CAPT: +CAPT.toFixed(2), RIC1: +RIC1.toFixed(2), BEND: +BEND.toFixed(2), RUN0: +RUN0.toFixed(2), grimArrive: +G.t.toFixed(2), LEVT, SPLASH, BONK1, BONK2, CAPHIT, Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2) }));
window.ready = true;
