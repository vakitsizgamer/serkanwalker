'use strict';
// ===========================================================================
//  Episode 9 — SPRINKLER SHOWDOWN. Hot day in the garden.
//  Pip melts in the heat → Grim turns the sprinkler on for himself, but it showers Pip, not him → Grim twists
//  the head into a jet and blasts Pip across the lawn (twice) → Pip sneaks in to shut it off, the knob pops,
//  the sprinkler spins wild → Grim gets slapped by the jet, flees, slips on the wet grass and slides; Pip
//  slides after him → both lie flat, the sprinkler winds down and its last drop lands on Grim's face →
//  Grim glares, Pip laughs → the pressure swells the hose under them and a geyser launches both into the sky.
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const ACT_SET_SCALE = true;                     // set({ sx, sy }) holds after a move (melting, lying flat)
const T_END = 39.2; window.T_TOTAL = T_END;
const LANE = GAR.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
const SX = 1700, TAPX = 3150;                    // sprinkler · tap
const NOZ = (aim) => spkNozzle(SX, LANE, aim);

// ------------------------------- beats --------------------------------------
const ON = 3.35, PIPWET = 3.9, TWIST = 8.95, JET = 9.45, HIT1 = 9.55, PUSH0 = 11.25, HIT2 = 13.05, LETGO = 14.0;
const DASH = 15.3, KNOB0 = 16.6, POP = 17.65, W0 = 17.9, SLOW0 = 25.6, STOP = 28.6;
const DROP0 = 29.2, DROP1 = 30.4, GLARE = 31.0, LAUGH = 32.0, RUMB = 34.4, BURST = 35.9;

// ------------------------------- sprinkler aim ------------------------------
// wild spin: ω ramps up over 0.5 s, holds, then winds down to a stop; tuned so it stops aiming at Grim.
const W_UP = 0.5, W_D = STOP - SLOW0, W_SPAN = W_UP / 2 + (SLOW0 - W0 - W_UP) + W_D / 2, W_END = 0.95;
const OM = (W_END + 2 * Math.PI * Math.round(11 * W_SPAN / (2 * Math.PI))) / W_SPAN;
function wildPhi(t) {
  if (t <= W0) return 0;
  if (t < W0 + W_UP) { const u = t - W0; return OM * u * u / (2 * W_UP); }
  const p1 = OM * W_UP / 2; if (t < SLOW0) return p1 + OM * (t - W0 - W_UP);
  const p2 = p1 + OM * (SLOW0 - W0 - W_UP); if (t < STOP) { const u = t - SLOW0; return p2 + OM * (u - u * u / (2 * W_D)); }
  return p2 + OM * W_D / 2;
}
function nextHit(t0, target) {          // first time after t0 the wild jet points at `target` (radians from up)
  const k = Math.ceil((wildPhi(t0) - target) / (2 * Math.PI)), goal = target + 2 * Math.PI * k;
  for (let t = t0; t < STOP; t += 1 / 480) if (wildPhi(t) >= goal) return t;
  return STOP;
}
const aimTo = (x, y) => { const [hx, hy] = spkHeadPos(SX, LANE); return Math.atan2(x - hx, -(y - hy)); };

// wild-phase hit times (the characters' moves are timed to these)
const PJ = nextHit(19.05, -Math.PI / 2 + 0.05);             // low sweep: Pip jumps over it
const GSIT = 1900, G1 = nextHit(PJ + 0.55, aimTo(GSIT, LANE - GR));
const GX2 = GSIT + 230;
const DUCK = nextHit(G1 + 0.95, -Math.PI / 2 - 0.12);       // high sweep: Pip ducks
const G2 = nextHit(DUCK + 0.6, aimTo(GX2, LANE - GR));
const PFLEE = nextHit(G2 + 0.35, -Math.PI / 2) + 0.08;

// ------------------------------- Pip ------------------------------------------
const PX0 = 1200;
const P = track('pip', PX0, LANE, { expr: 'bored', set: { faceX: 0.2, sweat: 1, red: 0.35 } }).look([1500, 700]);
P.path(PIPWET, t => { const k = seg(t, 0, 3.6); return { x: PX0, y: LANE, sx: 1.08 + 0.1 * k, sy: 0.88 - 0.1 * k }; });
P.vo('aww', { dt: -PIPWET + 0.5, pitch: 0.9 }).expr('tongue', -PIPWET + 1.9).vo('hmph', { dt: -PIPWET + 2.6, pitch: 0.9, g: 0.5 });
P.set({ sweat: undefined, red: undefined, wet: 1 }).expr('shock');
P.path(0.32, t => { const k = E.o(seg(t, PIPWET, PIPWET + 0.32)); return { x: PX0, y: LANE - 50 * Math.sin(Math.PI * k), sx: lerp(1.18, 1, k), sy: lerp(0.78, 1, k), air: k > 0 && k < 1 }; });
P.impact(0.15).look([SX - 200, 1150]).at(4.35).expr('joy').vo('yay');
P.hopTo(1240, { n: 1, h: 60 }).hopTo(1170, { n: 1, h: 60 }).hopTo(1225, { n: 1, h: 90 });
const TW = P.t; P.path(0.6, t => ({ x: 1225, y: LANE, rot: TAU * E.io(seg(t, TW, TW + 0.6)) })).cue('whoosh', 0.4, 1.3, -0.5);
P.vo('hum', { g: 0.7 }).expr('happy').wait(1.0).expr('joy').hopTo(1190, { n: 1, h: 50 }).hopTo(1225, { n: 1, h: 50 }).face(1).look('grim');
P.at(HIT1).set({ wet: 1 }).knockback(600 - 1225, { h: 120, spin: 2, bounces: 2, d: 0.72, hitSfx: 'splash_small' }).vo('whoa', { dt: -0.62 });
P.expr('sad').look('grim').wait(0.1).expr('angry').vo('grr', { d: 0.4, pitch: 1.1 }).wait(0.25).expr('determined');
P.at(PUSH0).expr('strain').vo('strain', { d: 1.7 }).set({ noBreath: true });
P.path(HIT2 - PUSH0, t => { const k = seg(t, PUSH0, HIT2); return { x: 600 + 170 * E.sm(k) + Math.sin(t * 30) * 4, y: LANE, rot: 0.24 + Math.sin(t * 17) * 0.04, sx: 0.94, sy: 1.05 }; });
P.set({ noBreath: undefined }).knockback(-360, { h: 90, spin: 1, bounces: 1, d: 0.6, hitSfx: 'splash_small' });
P.expr('sad').vo('aww', { pitch: 1.1, g: 0.6 }).wait(0.4).expr('angry').look('grim').wait(0.45).expr('determined').vo('hmph');
P.at(DASH).hopTo(SX - 125, { n: 6, d: 1.15, h: 45 }).face(1).look([SX, LANE - 62]);
const PKNOB = P.handPose(P.frontIndex(), 1.32, 0.35), PKNOB2 = P.handPose(P.frontIndex(), 1.28, 0.2);
P.at(KNOB0).hands(PKNOB, 0.12).expr('strain').vo('strain', { d: 0.85 });
for (let i = 0; i < 3; i++) P.cue('knob', 0.7, 1 + i * 0.1, 0.2 + i * 0.3).hands(PKNOB2, 0.1, 0.32 + i * 0.3).hands(PKNOB, 0.1, 0.44 + i * 0.3);
P.at(POP).hands(null, 0.12).expr('shock').vo('gasp');
P.at(W0 - 0.1).expr('scared').vo('scream', { d: 0.5 }).jumpTo(1250, LANE, { h: 200 });
P.at(PJ - 0.36).jumpTo(1258, LANE, { h: 240, antic: false }).expr('scared');
P.at(DUCK - 0.28).expr('scared').pose({ sx: 1.22, sy: 0.68 }, 0.55).impact(0.1);
P.at(PFLEE).expr('scared').vo('scream', { d: 0.8 }).jumpTo(2060, LANE, { h: 330, big: true });
const PSLIP = P.t; P.expr('shock').vo('whoa').cue('squeak', 0.7, 1.2);
const PEND = 2790, PSL = 1.3;
P.set({ faceY: -0.5, faceX: 0 }).path(PSL, t => { const k = seg(t, PSLIP, PSLIP + PSL); return { x: lerp(2060, PEND, E.o(k)), y: LANE - 70 * Math.sin(Math.PI * Math.min(1, k * 4)) * (k < 0.25 ? 1 : 0), rot: -0.35 * Math.sin(Math.PI * Math.min(1, k * 3)) - 0.2 * k, sx: 1.06, sy: 0.92, air: k < 0.25 }; });
const CRASH = P.t;
P.impact(0.3).set({ rot: -0.2, sx: 1.06, sy: 0.92, dizzy: 1 }).expr('confused').vo('oof');
P.at(CRASH + 2.4).set({ dizzy: undefined }).expr('sad').look([2300, 1400]);
P.at(DROP0 - 0.3).expr('confused').look([SX, 1250]).at(DROP0 + 0.5).look([2450, 900]).at(DROP1 - 0.35).look([2960, 1400]);
P.at(DROP1 + 0.1).expr('shock').at(DROP1 + 0.9).look('grim').expr('happy');
P.at(GLARE + 0.6).expr('tongue').vo('giggle', { n: 4, g: 0.6 });
P.at(LAUGH).expr('laugh').vo('laugh', { n: 8 });
P.path(RUMB - LAUGH - 0.1, t => ({ x: PEND, y: LANE, rot: -0.2 + 0.28 * Math.sin((t - LAUGH) * 9), sx: 1.06, sy: 0.92 })).vo('laugh', { n: 6, dt: -1.0 });
P.at(RUMB + 0.1).expr('confused').look([2875, 1650]).at(RUMB + 0.8).expr('shock').vo('gasp');
const BX = 2875;
function gTop(t) {
  if (t < BURST) return LANE;
  const u = t - BURST;
  if (u < 0.7) return lerp(LANE, LANE - 1350, E.o(u / 0.7));
  if (u < 1.5) return lerp(LANE - 1350, LANE - 900, E.sm((u - 0.7) / 0.8));
  return LANE - 900 + 35 * Math.sin((u - 1.5) * 6);
}
P.at(BURST).set({ faceY: undefined, rot: undefined, sx: undefined, sy: undefined, faceX: 0.25 }).expr('shock').vo('whoa', { pitch: 1.2 });
P.path(T_END - BURST, t => { const k = E.o(seg(t, BURST, BURST + 0.5)), u = t - BURST; return { x: lerp(PEND, BX - 78, k) + Math.sin(u * 5) * 8, y: gTop(t) + 6 * Math.sin(u * 9), air: true, rot: 0.15 * Math.sin(u * 4) }; });
{ const b = BURST - T_END; P.expr('joy', b + 1.2).vo('yay', { dt: b + 1.2 }).expr('laugh', b + 2.0).vo('laugh', { n: 6, dt: b + 2.0 }); }

// ------------------------------- Grim -----------------------------------------
const GX0 = 2150, GXS = SX + 120;
const G = track('grim', GX0, LANE, { expr: 'bored', set: { faceX: -0.3, sweat: 1, red: 0.45 } }).face(-1).look([1500, 700]);
const FAN = [G.handPose(0, 0.95, -0.95), G.handPose(0, 1.25, -0.45)];
for (let i = 0; i < 6; i++) G.hands(FAN[i % 2], 0.1, 0.15 + i * 0.2);
G.cue('cloth', 0.3, 1.3, 0.2).wait(1.4).hands(null, 0.15).expr('confused').look([SX, LANE - 150]);
G.wait(0.25).expr('excited').vo('huh', { pitch: 1.1 }).wait(0.2).hopTo(GXS, { n: 3, d: 0.6 }).face(-1);
const GKNOB = G.handPose(0, 1.33, 0.31), GKNOB2 = G.handPose(0, 1.3, 0.15);
G.at(2.7).hands(GKNOB, 0.1).cue('knob', 0.7, 0.9, 0.1).hands(GKNOB2, 0.1, 0.25).hands(GKNOB, 0.1, 0.4).cue('knob', 0.7, 1.0, 0.4);
G.at(ON + 0.1).hands([[-1.45, -0.95], [1.45, -0.95]], 0.2).expr('joy').vo('hum', { g: 0.6 }).set({ sweat: undefined });
G.at(4.7).expr('confused').look('pip').hands(null, 0.25).at(5.3).expr('angry').set({ steam: 1, red: 0.7 }).vo('grr', { d: 0.7 });
G.at(6.2).hopTo(GXS + 30, { n: 1, h: 40 }).hopTo(GXS, { n: 1, h: 40 }).hopTo(GXS + 20, { n: 1, h: 30 }).face(-1).cue('stomp', 0.4);
G.at(7.4).expr('sad').set({ steam: undefined, red: 0.45, sweat: 1 }).vo('aww', { pitch: 0.85, g: 0.6 });
G.at(8.05).expr('evil').look([SX, LANE - 150]).vo('laugh', { n: 2, g: 0.7 }).hands([[-0.35, 0.1], [0.35, 0.1]], 0.15).hands([[-0.25, 0.15], [0.45, 0.05]], 0.08, 0.25).hands([[-0.4, 0.05], [0.3, 0.15]], 0.08, 0.4);
const GHEAD = [[-1.25, -0.42], [-0.95, -0.62]];
G.at(TWIST).hands(GHEAD, 0.12).set({ sweat: undefined }).cue('click', 0.7, 1, 0.15).cue('knob', 0.6, 0.8, 0.3);
G.at(JET + 0.4).expr('laugh').vo('laugh', { n: 7 }).look('pip');
G.at(12.2).expr('evil').at(12.55).expr('tongue').cue('raspberry', 0.6);
G.at(HIT2 + 0.2).expr('laugh').vo('laugh', { n: 6 });
G.at(LETGO).hands(null, 0.15).cue('boing_small', 0.5);
G.path(0.4, t => { const k = seg(t, LETGO, LETGO + 0.4); return { x: lerp(GXS, GSIT, k), y: LANE - 60 * Math.sin(Math.PI * k), rot: 0.6 * E.o(k), air: k < 1 }; }).impact(0.2).cue('thud', 0.5);
const ROLL0 = G.t; G.set({ faceY: -0.45, faceX: 0 }).vo('laugh', { n: 8 }).vo('laugh', { n: 7, dt: 1.6 });
G.path(POP - ROLL0, t => ({ x: GSIT, y: LANE, rot: 0.6 + 0.3 * Math.sin((t - ROLL0) * 9) }));
G.expr('shock').vo('gasp', { dt: 0.05 }).set({ faceY: undefined, faceX: -0.3 });
G.path(0.3, t => ({ x: GSIT, y: LANE, rot: 0.6 * (1 - E.o(seg(t, POP, POP + 0.3))) })).look([SX, LANE - 150]).expr('scared', 0.3);
G.at(G1).knockback(GX2 - GSIT, { h: 130, spin: 1, bounces: 1, d: 0.6, hitSfx: 'splash_small', dizzy: 0.8 }).vo('oof', { dt: -0.5 });
G.expr('sad').face(-1).wait(0.35).expr('angry').set({ steam: 1 }).vo('grr', { d: 0.5 }).look([SX, LANE - 150]);
G.at(G2).set({ steam: undefined }).impact(0.3).expr('shock').cue('splash_small', 0.8).vo('whoa');
G.wait(0.12).expr('scared').vo('scream', { d: 0.9 }).hopTo(GX2 + 170, { n: 2, d: 0.42 });
const GSLIP = G.t, GEND = 2920, GSL = 1.6; G.cue('squeak', 0.7, 0.9).expr('shock');
G.set({ faceY: -0.45, faceX: 0 }).path(GSL, t => { const k = seg(t, GSLIP, GSLIP + GSL); return { x: lerp(GX2 + 170, GEND, E.o(k)), y: LANE - 90 * Math.sin(Math.PI * Math.min(1, k * 4)) * (k < 0.25 ? 1 : 0), rot: 0.5 * Math.sin(Math.PI * Math.min(1, k * 3)) + 0.25 * k, sx: 1.06, sy: 0.92, air: k < 0.25 }; });
G.set({ rot: 0.25, sx: 1.06, sy: 0.92 }).impact(0.25).expr('sad').vo('aww', { pitch: 0.9, g: 0.6 });
const GBUMP = 40;
G.at(CRASH).impact(0.3).expr('shock').vo('oof').path(0.3, t => ({ x: GEND + GBUMP * E.o(seg(t, CRASH, CRASH + 0.3)), y: LANE, rot: 0.25 + 0.2 * Math.sin(seg(t, CRASH, CRASH + 0.3) * Math.PI) }));
const GL = GEND + GBUMP;
G.set({ dizzy: 1 }).expr('confused').at(CRASH + 2.2).set({ dizzy: undefined }).expr('sad').look([2300, 1400]);
G.at(DROP0).look([SX, 1250]).at(DROP0 + 0.4).expr('confused').look([2300, 900]).at(DROP0 + 0.8).expr('shock').vo('uhoh').look([GL - 60, 1300]);
G.at(DROP1).impact(0.15).expr('strain').set({ wet: 1 }).at(DROP1 + 0.55).expr('angry').set({ red: 1, steam: 1 });
G.at(GLARE).look('pip').set({ faceX: -0.15 }).vo('grr', { d: 1.1 });
G.at(LAUGH + 0.6).set({ red: 1, steam: 1 }).vo('grr', { d: 0.8, dt: 0.8 });
G.at(RUMB + 0.1).expr('confused').set({ steam: undefined, red: 0.4 }).look([2875, 1650]).at(RUMB + 0.8).expr('shock').vo('uhoh');
G.at(BURST).set({ faceY: undefined, rot: undefined, sx: undefined, sy: undefined, red: undefined, faceX: -0.25 }).expr('scared').vo('scream', { d: 1.2 });
G.path(T_END - BURST, t => { const k = E.o(seg(t, BURST, BURST + 0.5)), u = t - BURST; return { x: lerp(GL, BX + 80, k) + Math.sin(u * 4 + 1) * 8, y: gTop(t) + 6 * Math.sin(u * 8 + 2), air: true, rot: TAU * 2 * E.o(seg(t, BURST, BURST + 1.3)) + 0.12 * Math.sin(u * 5) }; });
{ const b = BURST - T_END; G.set({ steam: 1, red: 0.6, dizzy: 1 }, BURST + 1.5).expr('angry', b + 1.5).vo('grr', { d: 0.9, dt: b + 1.5 }); }

P.build(); G.build(); linkProps();
window.QA = { surfaces: [], ignore: [
  { check: 'floating', t0: BURST, t1: T_END }, { check: 'overlap', t0: CRASH - 0.6, t1: T_END }, { check: 'camera-jump', t0: BURST, t1: BURST + 1.6 }] };

// ------------------------------- sprinkler state ------------------------------
function aimAt(t) {
  if (t < ON) return -0.35;
  if (t < TWIST) return lerp(-0.35, -0.85, E.o(seg(t, ON, ON + 0.3))) + 0.05 * Math.sin(t * 3);
  const pipAim = tt => { const p = TRACKS.pip.posAt(tt); return aimTo(p.x, p.y - PR); };
  if (t < JET) return lerp(-0.85, pipAim(JET), E.io(seg(t, TWIST + 0.15, JET)));
  if (t < LETGO) return pipAim(t);
  if (t < W0) return lerp(pipAim(LETGO), 0, E.elas(seg(t, LETGO, LETGO + 0.6))) + 0.04 * Math.sin(t * 13) * (t > POP ? 3 : 1);
  return wildPhi(t);
}
function knobState(t) {        // the valve knob: on the pipe → pops off and lands on the lawn
  if (t < POP) return { on: true, rot: (t > 2.7 && t < 3.4 ? (t - 2.7) * 6 : t > 3.4 ? 4.2 : 0) + (t > KNOB0 ? -(t - KNOB0) * 4 : 0) };
  const a = arc(t, POP, POP + 0.9, SX, LANE - SPK.knobY, 1420, LANE - 10, 520); return { on: false, x: a.x, y: a.y, rot: (t - POP) * 14 * (1 - a.k * 0.9) };
}

// ------------------------------- camera ---------------------------------------
const HEAD = () => [[SX, LANE - 150, 90]];
const DROPP = t => { const a = arc(t, DROP0, DROP1, NOZ(W_END)[0], NOZ(W_END)[1], GL, LANE - 2 * GR + 15, 650); return { x: a.x, y: a.y }; };
const SHOT = shots([
  { t: 0, on: ['pip'], size: 'close', push: 0.08 },
  { t: 1.2, on: ['grim'], size: 'close', ease: 1.4 },
  { t: 2.6, on: ['grim'], pts: HEAD, size: 'medium', follow: 0.3, ease: 0.8 },
  { t: ON + 0.1, on: ['grim', 'pip'], pts: HEAD, size: 'medium', ease: 0.7 },
  { t: 4.4, on: ['pip'], size: 'close', follow: 0.25 },                                           // cut: Pip loves it
  { t: 5.25, on: ['grim'], size: 'close', push: 0.06 },                                            // cut: Grim fumes
  { t: 6.3, on: ['grim', 'pip'], pts: HEAD, size: 'medium', ease: 1.3 },
  { t: 7.8, on: ['grim'], pts: HEAD, size: 'close', ease: 1.0 },
  { t: JET - 0.05, on: ['pip', 'grim'], pts: HEAD, size: 'wide', follow: 0.2 },                                   // cut: the jet
  { t: 11.2, on: ['pip'], size: 'close', follow: 0.3 },                                            // cut: Pip strains into the jet
  { t: HIT2 - 0.1, on: ['pip', 'grim'], size: 'wide', follow: 0.2 },
  { t: LETGO + 0.1, on: ['grim'], pts: HEAD, size: 'medium', push: 0.05 },                        // cut: Grim rolls laughing
  { t: DASH + 0.1, on: ['pip'], pts: HEAD, size: 'medium', follow: 0.3, ease: 0.8 },
  { t: KNOB0 + 0.2, on: ['pip'], pts: HEAD, size: 'close', push: 0.08, ease: 0.5 },
  { t: W0, on: ['pip', 'grim'], pts: HEAD, size: 'medium', follow: 0.25 },                         // cut: chaos
  { t: G2 + 0.15, on: ['grim'], size: 'medium', follow: 0.18, ease: 0.9 },
  { t: PFLEE + 0.2, on: ['pip', 'grim'], size: 'medium', follow: 0.25, ease: 1.1 },
  { t: CRASH + 0.6, on: ['pip', 'grim'], size: 'medium', push: 0.05, ease: 1.0 },
  { t: DROP0 - 0.4, on: ['grim'], pts: t => [[SX, LANE - 150, 90], [DROPP(Math.min(t, DROP1)).x, DROPP(Math.min(t, DROP1)).y, 80]], size: 'wide', follow: 0.2 },  // cut: last drop
  { t: DROP1 - 0.25, on: ['grim'], size: 'close' },
  { t: GLARE + 0.5, on: ['pip', 'grim'], size: 'medium', ease: 0.6, push: 0.04 },
  { t: LAUGH + 0.1, on: ['pip'], size: 'close', push: 0.05 },                                      // cut: Pip laughing
  { t: RUMB, on: ['pip', 'grim'], size: 'medium', ease: 0.6 },
  { t: BURST - 0.05, on: ['pip', 'grim'], size: 'medium', follow: 0.12, ease: 0.3, at: [0.5, 0.5] },
], { end: T_END });
const CUTS = SHOT.cuts, cam = SHOT.cam;

// ------------------------------- sound / music --------------------------------
cue(0.2, 'sizzle', 0.35); cue(1.8, 'sizzle', 0.25);
cue(ON, 'gush', 0.6, 1.2); for (let t = ON + 0.2; t < TWIST; t += 0.9) cue(t, 'spray', 0.45, 1 + hash(t) * 0.1);
cue(PIPWET, 'splash_small', 0.7, 1.2);
cue(JET, 'gush', 0.9); for (let t = JET + 0.3; t < LETGO; t += 0.7) cue(t, 'spray', 0.6, 0.8);
cue(HIT1, 'splash_big', 0.6, 1.3); addShake(HIT1, 10); cue(HIT2, 'splash_big', 0.5, 1.4); addShake(HIT2, 8);
cue(LETGO + 0.15, 'spring_pop', 0.6); for (let t = LETGO + 0.2; t < POP; t += 0.8) cue(t, 'spray', 0.35, 1.2);
cue(POP, 'spring_pop', 0.9); cue(POP + 0.05, 'pop', 0.7); cue(POP + 0.9, 'plop', 0.5);
cue(W0, 'gush', 1, 0.9); cue(W0 + 0.1, 'rattle', 0.6); for (let t = W0 + 0.3; t < STOP - 0.4; t += 0.55) cue(t, 'spray', 0.6, 0.75 + 0.3 * seg(t, W0, SLOW0) - 0.3 * seg(t, SLOW0, STOP));
for (let t = W0 + 0.6; t < SLOW0; t += 1.4) cue(t, 'whoosh', 0.35, 1.4);
cue(G1, 'splash_big', 0.6, 1.3); addShake(G1, 8); cue(PSLIP, 'whoosh', 0.5); cue(GSLIP, 'whoosh', 0.5, 0.9);
cue(CRASH, 'bonk', 0.8); addShake(CRASH, 12);
cue(STOP - 0.2, 'powerdown', 0.5); cue(DROP0 - 0.15, 'drip', 0.6, 0.8); cue(DROP0, 'bloop', 0.5, 1.3); cue(DROP1, 'plop', 0.9);
cue(DROP1 + 0.6, 'sizzle', 0.5); 
cue(RUMB, 'rumble', 0.7); cue(RUMB + 0.6, 'creak', 0.5, 0.8); cue(RUMB + 1.1, 'squeak', 0.5, 0.7);
cue(BURST, 'boom', 0.7); cue(BURST, 'splash_big', 1); cue(BURST + 0.05, 'gush', 1, 0.8); addShake(BURST, 16);
for (let t = BURST + 0.6; t < T_END - 0.3; t += 0.8) cue(t, 'spray', 0.5, 0.8);
const MUSIC = [
  { t0: 0, t1: ON, style: 'lounge' }, { t0: ON, t1: 7.9, style: 'happy' }, { t0: 7.9, t1: JET, style: 'sneaky' },
  { t0: JET, t1: LETGO, style: 'chase' }, { t0: LETGO, t1: POP, style: 'sneaky' }, { t0: W0, t1: CRASH, style: 'frantic' },
  { t0: CRASH + 0.4, t1: DROP0 - 0.3, style: 'hang' }, { t0: GLARE, t1: RUMB, style: 'sneaky' }, { t0: RUMB, t1: BURST, style: 'build' },
  { t0: BURST + 0.2, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- render ---------------------------------------
function waterFx(t) {
  const aim = aimAt(t), [nx, ny] = NOZ(aim);
  // gentle shower over Pip (not over Grim)
  spkShower(nx, ny, LANE, -1, 420, 560, t, seg(t, ON, ON + 0.25) * (1 - seg(t, TWIST, TWIST + 0.25)));
  if (t >= JET && t < LETGO) { const p = TRACKS.pip.posAt(t), L = Math.min(1300, Math.hypot(p.x - nx, p.y - PR - ny)); spkJet(nx, ny, aim, L, t, 1, LANE); }
  if (t >= LETGO + 0.15 && t < POP) spkFountain(nx, ny, 380 + 30 * Math.sin(t * 7), t, seg(t, LETGO + 0.15, LETGO + 0.35));
  if (t >= W0 && t < STOP) spkJet(nx, ny, aim, 760, t, Math.min(seg(t, W0, W0 + 0.1), 1 - seg(t, STOP - 0.5, STOP)), LANE);
  if (t >= STOP - 0.5 && t < DROP0) spkFountain(nx, ny, 60, t, 0.6 * (1 - seg(t, STOP - 0.2, DROP0 - 0.2)));
}
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyScreen(c); applyCam(c, t); gardenBack(t, c);
  spkWetLawn(1000, 1450, LANE, seg(t, ON + 0.5, ON + 2));
  spkWetLawn(1450, 3050, LANE, seg(t, W0 + 0.5, W0 + 3));
  spkTap(TAPX, LANE - 20);
  const bulge = t >= RUMB && t < BURST ? { x: BX, r: 10 + 55 * E.i(seg(t, RUMB, BURST)) } : null;
  if (t < BURST) spkHose(SX + 30, LANE + 8, TAPX - 50, LANE - 175, t, bulge);
  else { spkHose(SX + 30, LANE + 8, BX - 120, LANE + 8, t); spkHose(BX + 120, LANE + 8, TAPX - 50, LANE - 175, t); }
  const p = evalChar('pip', t), g = evalChar('grim', t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  const k = knobState(t);
  spkDraw(SX, LANE, { aim: aimAt(t), knob: k.on ? 1 : 0, knobRot: k.rot, shake: t >= POP && t < STOP ? 1 - seg(t, SLOW0, STOP) : 0, t });
  if (!k.on) spkKnob(k.x, k.y, k.rot);
  spkGeyser(BX, LANE + 10, gTop(t), t, 200, t >= BURST ? 1 : 0);
  drawActor('grim', t, g);
  drawActor('pip', t, p);
  waterFx(t);
  // FX
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land' && Math.abs(e.y - LANE) < 2) dust(e.x, LANE, e.t, t, 4, 34);
  for (const [tt, id] of [[HIT1, 'pip'], [HIT2, 'pip'], [G1, 'grim'], [G2, 'grim']]) { const q = TRACKS[id].posAt(tt); droplets(q.x, q.y - 90, tt, t, 14, 700, tt * 7, 1.0); impactBurst(q.x, q.y - 90, tt, t, 120, '#bfeaff'); }
  droplets(SX, LANE - 150, POP, t, 10, 500, 3, 0.8);
  if (t >= PSLIP && t < CRASH) { const q = TRACKS.pip.posAt(t); puddleSpray(q.x - 60, t); }
  if (t >= GSLIP && t < GSLIP + GSL) { const q = TRACKS.grim.posAt(t); puddleSpray(q.x - 60, t); }
  impactBurst((PEND + GEND) / 2 + 10, LANE - 90, CRASH, t, 140, '#ffffff');
  if (t >= DROP0 && t < DROP1) { const d = DROPP(t); spkDrop(d.x, d.y, 1.3); }
  droplets(GL, LANE - 2 * GR + 10, DROP1, t, 10, 380, 11, 0.7);
  if (t >= BURST) { droplets(BX, LANE - 20, BURST, t, 24, 1300, 9, 1.6); impactBurst(BX, LANE - 40, BURST, t, 220, '#bfeaff'); }
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  spkHeat(t, 1 - seg(t, ON + 0.3, PIPWET + 0.4));
  grade(t, 0);
  if (t < 0.12) flash(0.6 * (1 - t / 0.12));
}
function puddleSpray(x, t) { for (let i = 0; i < 5; i++) { const k = (t * 5 + i / 5) % 1; circ(x - k * 90, LANE - 20 - 120 * k * (1 - k) * 2, 8 * (1 - k) + 3, 'rgba(160,220,255,.9)', 0); } }
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
