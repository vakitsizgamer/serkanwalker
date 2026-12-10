'use strict';
// ===========================================================================
//  Episode 5 — WET PAINT. First episode written with action tracks + props.
//  Hook: Pip paints his fence blue, a red blob splats right next to his stroke.
//  Grim flicks paint → Pip flicks back and misses → Grim throws a whole bucket (Pip jumps, the fence
//  gets it) → Pip throws his bucket, Grim catches it and lands it on Pip's head → Grim rolls in a paint
//  cannon and aims with his eyes closed → Pip lifts the bucket and quietly turns the cannon round →
//  Grim fires into his own face, flies, comes out bright red → Pip paints black dots: Grim the ladybug →
//  Pip adds spring antennae; one droops.
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 44.0; window.T_TOTAL = T_END;
const LANE = GAR.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });

// ------------------------------- set & props ----------------------------------
const FN = { x0: 300, n: 7, pw: 100, base: 1575, h: 320 };          // fence segment (planks 0..6)
const FTOP = FN.base - FN.h;
const CAN = { x: 1215 };                                              // black paint can
const BR = 18;                                                        // blob radius
defineProp('roller', { x: 760, y: LANE, h: 30, draw: () => ptRoller(150, PAINT.blue), rot: 0 });
defineProp('brushG', { x: 1400, y: LANE, h: 24, heldRot: -0.35, draw: () => ptBrush(110, PAINT.red), landSfx: 'tink' });
for (const id of ['g1', 'g2']) defineProp(id, { x: 1400, y: LANE, r: BR, grip: [0, 112], heldRot: -0.35, draw: () => ptBlob(BR, PAINT.red), landSfx: null, spin: 0 });
defineProp('p1', { x: 700, y: LANE, r: BR, grip: [0, 150], draw: () => ptBlob(BR, PAINT.blue), landSfx: null, spin: 0 });
defineProp('rb1', { x: 1600, y: LANE, w: 86, h: 90, grip: [0, -80], draw: (x, y, r, t) => ptBucket(PAINT.red, t < 9 ? 1 : 0), landSfx: 'crash', bounce: 0.35 });
defineProp('rb2', { x: 1720, y: LANE, w: 86, h: 90, grip: [0, -80], draw: (x, y, r, t) => ptBucket(PAINT.red, t < 21.6 ? 1 : 0), landSfx: 'tink', bounce: 0.3 });
defineProp('pb', { x: 380, y: LANE, w: 86, h: 90, grip: [0, -80], draw: (x, y, r, t) => ptBucket(PAINT.blue, t < 15 ? 1 : 0), landSfx: 'tink', bounce: 0.3 });
defineProp('cannon', { x: 2150, y: LANE, w: 300, h: 212, draw: (x, y, r, t, s) => ptCannon(cannonDir(t), t, { roll: -s.x / 26, full: cannonFull(t), squash: cannonRumble(t) }), landSfx: null });
defineProp('remote', { x: 1500, y: LANE, h: 60, draw: (x, y, r, t) => remote(0, 0, 1.1, seg(t, 30.45, 30.55) * (1 - seg(t, 30.7, 30.8))) });
defineProp('kb', { x: CAN.x - 70, y: LANE, h: 22, rot: -1.45, heldRot: 0.25, draw: () => ptBrush(90, PAINT.black, 1) });
defineProp('ant', { x: 0, y: LANE, h: 40, draw: (x, y, r, t) => ptAntennae(52, t, 1e9) });

// ------------------------------- characters (action tracks) ---------------------
const P = track('pip', 640, LANE, { expr: 'happy', set: { faceX: 0.25 } });
const G = track('grim', 1230, LANE, { expr: 'evil', set: { faceX: -0.3 } }).look('pip');
P.holding('roller', { hand: 1 }).holding('p1', { hand: 1 }).look([770, 1300]);
G.holding('brushG').holding('g1').holding('g2');
// hook: rolling strokes up and down the plank
for (let i = 0; i < 4; i++) P.hands(P.handPose(1, 1.0, i % 2 ? -0.55 : -1.25), 0.3, i * 0.35);
const ROLL_END = 1.4;
// --- Grim flick #1 hits the fence right next to Pip's fresh stroke
G.at(0.75).throw('g1', [880, 1355], { d: 0.4, h: 70, bounces: 0, after: G.handPose(0, 1.12, 0.32) });
const HIT_F = G.ev('throw').t + 0.4;
P.at(HIT_F).hands(P.handPose(1, 1.0, -1.25), 0.1).expr('shock').look([880, 1340]);
G.at(HIT_F + 0.2).expr('laugh').wait(0.9).expr('evil');
// --- flick #2 into Pip's face
G.at(2.95).throw('g2', [640, LANE - 95 + BR], { d: 0.38, h: 50, bounces: 0 });
const HIT_P = G.ev('throw').t + 0.38;
P.at(HIT_P).impact(0.32).expr('shock').look('grim').pose({ rot: -0.18 }, 0.3).expr('angry');
// --- Pip flicks back with the roller and misses: Grim hops aside
P.at(HIT_P + 0.75).throw('p1', [1230, LANE], { d: 0.5, h: 90, bounces: 0 });
const MISS = P.ev('throw').t + 0.5;
G.at(MISS - 0.42).expr('happy').hopTo(1390, { n: 1, h: 150 }).expr('tongue');
P.at(MISS + 0.1).expr('confused').wait(0.8).expr('angry');
// --- escalation: Grim throws a whole bucket; Pip jumps, the fence takes it
G.at(MISS + 1.5).drop('brushG', { dx: 50 }).expr('evil').hopToReach(1600).grab('rb1').hopTo(1150, { n: 2 });
G.wait(0.15).throw('rb1', [700, LANE], { d: 0.6, h: 130, bounces: 1, spin: 1.25 });
const B1 = G.ev('throw').t, SPLASH = B1 + 0.6;
P.at(B1 - 0.05).expr('shock').jumpTo(640, LANE, { h: 300, d: 0.8, antic: false });
P.expr('sad', -0.1).wait(0.5).look([700, 1450]).wait(0.6).expr('angry').look('grim').set({ steam: 1 }).wait(0.5).set({ steam: undefined });
G.at(SPLASH + 0.1).expr('laugh').wait(1.2).expr('evil');
// --- Pip throws his blue bucket: Grim catches it and caps Pip with it
P.drop('roller', { dx: 70 }).hopToReach(380, { n: 2 }).grab('pb').hopTo(800, { n: 2 }).expr('determined').throw('pb', { char: 'grim' });
const PB_T = P.ev('throw').t;
G.at(PB_T + 0.75).catch('pb').expr('evil').wait(0.45).throw('pb', [800, 1430 + 45], { d: 0.6, h: 150, spin: 0.5, bounces: 0 });
const HAT = G.ev('throw').t + 0.6;
P.at(PB_T + 0.6).expr('shock').at(HAT).impact(0.35).expr('scared');
P.wait(0.5).hopTo(730, { n: 1, h: 40 }).wait(0.35).hopTo(880, { n: 1, h: 40 }).wait(0.3).hopTo(800, { n: 1, h: 30 });
G.at(HAT + 0.05).expr('laugh').cue('laugh_hits', 0.8).wait(1.0).expr('evil');
// --- Grim rolls in the paint cannon
G.hopTo(2392, { n: 4 });
const CANNON_IN = G.t + 0.1;
G.at(CANNON_IN).expr('strain').push('cannon', 1542, { d: 2.4 }).expr('evil');
G.wait(0.3).hopToReach(1720, { n: 1 }).grab('rb2');
G.face(-1).hands(G.handPose(1, 1.05, -1.05), 0.3).set({ rot: -0.12 });
const POUR = G.t + 0.3; G.wait(1.3).set({ rot: undefined }).drop('rb2', { dx: -110 });
G.wait(0.3).holding('remote', { hand: 0, pose: [1.1, -0.15] }).cue('pop', 0.5).expr('evil');
const AIM = G.t + 0.4;
G.at(AIM).set({ closedEyes: true }).expr('evil');
// --- Pip lifts the bucket, sees the cannon, turns it round, tiptoes back
const LIFT = Math.max(AIM + 2.4, P.t + 0.5);
P.at(LIFT).hands([[-0.75, -1.05], [0.75, -1.05]], 0.2).wait(0.25).holding('pb', { hand: 1 }).throw('pb', [470, LANE], { d: 0.55, h: 160, spin: 0.75, bounces: 1 });
P.expr('shock').look([1300, 1480]).wait(0.25).pose({ rot: 0.12 }, 0.1).pose({ rot: -0.12 }, 0.1).cue('shake', 0.4, 1, -0.2).wait(0.1).expr('determined');
P.walkTo(1030, { d: 1.2, sfx: 'tiptoe', gain: 0.25 });
const SPIN = P.t + 0.1;
P.hands([[1.0, 0.1], [1.3, 0.25]], 0.1).wait(0.55).hands(null, 0.15).expr('evil').hopTo(640, { n: 2, d: 0.85 }).face(1).expr('evil');
// --- Grim fires into his own face
const PRESS = P.t + 0.5, BOOM = PRESS + 0.5;
for (let i = 0; G.t + 0.55 < PRESS - 0.4; i++) G.pose({ rot: i % 2 ? 0.06 : -0.06 }, 0.55);   // smug aiming sway
G.at(PRESS - 0.35).set({ closedEyes: undefined }).look([1450, 1560]).at(PRESS).impact(0.06);
G.at(PRESS + 0.18).expr('shock').look([1450, 1490]).wait(0.08).drop('remote', { dx: 40, h: 20, d: 0.3 });
G.at(BOOM).set({ red: 2.2 }).knockback(480, { h: 270, dizzy: 2.1, expr: 'shock', hitSfx: 'boom' });
P.at(BOOM + 0.05).expr('shock').wait(0.5).expr('laugh').cue('laugh_hits', 0.7).wait(1.2).expr('happy');
// --- payoff: ladybug dots, then spring antennae
const GX = G.x; // where Grim came to rest
P.wait(0.2).hopToReach(CAN.x - 70, { n: 3 }).grab('kb').expr('evil').hopTo(GX - 205, { n: 3 });
const DOT0 = P.t + 0.3, DOT_N = 6, DOT_DT = 0.5;
for (let i = 0; i < DOT_N; i++) { const [, dy] = LADY_DOTS[i]; P.at(DOT0 + i * DOT_DT).hands(P.handPose(1, 1.55, -1 + dy * 0.9), 0.14).cue('bloop', 0.6, 1 + i * 0.06, 0.14).hands(null, 0.2, 0.3); }
G.at(DOT0 - 0.2).expr('angry').look([GX - 205, 1500]).at(DOT0 + 1.5).set({ steam: 1 }).look([GX, 1700]);
P.at(DOT0 + DOT_N * DOT_DT).expr('joy').hopTo(GX - 330, { n: 1 }).drop('kb', { dx: -40 });
const ANT_T = DOT0 + DOT_N * DOT_DT + 1.9;
P.at(ANT_T - 0.6).holding('ant', { hand: 1, pose: [1.1, -0.4] }).cue('pop', 0.5).expr('evil').hopTo(GX - 205, { n: 1 });
P.hands(P.handPose(1, 1.2, -1.45), 0.2).wait(0.35);
const ANT_ON = P.t;
P.hands(null, 0.25).wait(0.2).hopTo(GX - 360, { n: 1 }).expr('laugh').cue('laugh_hits', 0.8).wait(2.0).expr('joy');
G.at(ANT_ON).impact(0.12).set({ steam: undefined }).expr('shock').cue('boing_small', 0.7).wait(0.6).expr('confused').look([GX, 1200]);
const DROOP = ANT_ON + 2.6;
G.at(DROOP - 0.6).expr('angry').set({ steam: 1, rage: 1 }).at(DROOP).cue('droop', 0.8).wait(0.4).expr('sad').set({ rage: undefined, steam: undefined });
P.build(); G.build();
// prop visibility: blobs live only while flying; caught bucket hidden while it is Pip's hat
PROPS.g1.hidden.push([0, G.events.find(e => e.prop === 'g1' && e.type === 'throw').t], [HIT_F, 1e9]);
PROPS.g2.hidden.push([0, G.events.find(e => e.prop === 'g2' && e.type === 'throw').t], [HIT_P, 1e9]);
PROPS.p1.hidden.push([0, P.events.find(e => e.prop === 'p1' && e.type === 'throw').t], [MISS, 1e9]);
PROPS.pb.hidden.push([HAT, LIFT + 0.25]);
PROPS.ant.hidden.push([0, ANT_T - 0.6], [ANT_ON, 1e9]);
PROPS.remote.hidden.push([0, AIM - 0.4]);
linkProps();
function cannonDir(t) { const k = E.io(seg(t, SPIN, SPIN + 0.45)); return Math.cos(k * Math.PI); } // +1 muzzle left, -1 right
function cannonFull(t) { return seg(t, POUR, POUR + 1.0) * (1 - seg(t, BOOM, BOOM + 0.05)); }
function cannonRumble(t) { return t > PRESS && t < BOOM ? 0.05 * Math.sin((t - PRESS) * 60) * seg(t, PRESS, BOOM) : t >= BOOM && t < BOOM + 0.4 ? -0.12 * Math.exp(-(t - BOOM) * 9) * Math.cos((t - BOOM) * 30) : 0; }
window.QA = { surfaces: [], ignore: [{ check: 'overlap', t0: DOT0 - 0.5, t1: ANT_ON + 0.5 }] };

// ------------------------------- camera -------------------------------------
const SHOTS = [
  [0, 690, 1400, 1.6, 1.68],            // Pip painting
  [2.0, 1230, 1420, 1.75, 1.8],         // Grim reveal with the brush
  [3.0, 985, 1345, 1.08, 1.12],          // two-shot: flick, miss
  [MISS + 1.4, 1420, 1400, 1.3, 1.35],  // Grim fetches the bucket
  [B1 - 0.35, 880, 1345, 1.1, 1.14],    // bucket throw, fence splash, Pip's bucket, caught, capped
  [HAT + 0.7, 820, 1400, 1.7, 1.75],    // Pip blind under the bucket
  [CANNON_IN, 1760, 1335, 0.98, 1.02],  // cannon rolls in
  [POUR - 0.6, 1470, 1400, 1.35, 1.4],  // loading
  [AIM, 1580, 1430, 1.75, 1.9],         // Grim aims, eyes closed, smug
  [LIFT, 1140, 1330, 0.92, 0.95],        // Pip lifts the bucket, turns the cannon
  [PRESS - 0.4, 1520, 1420, 1.85, 1.95],// press… muzzle in the face
  [BOOM, 1780, 1330, 0.92, 0.95],       // blast, Grim flies
  [BOOM + 1.9, 1420, 1345, 1.0, 1.15],  // Pip fetches the black brush (camera drifts right)
  [DOT0 - 0.4, GX - 100, 1420, 1.5, 1.62], // ladybug dots
  [ANT_T - 0.9, GX - 150, 1410, 1.35, 1.55], // antennae, droop
];
const CUTS = SHOTS.slice(1).map(s => s[0]);
function cam(t) {
  let i = 0; for (let j = 0; j < SHOTS.length; j++) if (t >= SHOTS[j][0]) i = j;
  const [t0, x, y, z0, z1] = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : T_END, k = E.sm(seg(t, t0, t1));
  let cx = x, cy = y;
  if (i === 12) { cx = lerp(1150, GX - 120, E.io(seg(t, t0, t1))); }   // follow Pip toward Grim
  if (i === 2 || i === 4 || i === 9) { const p = TRACKS.pip.posAt(t), g = TRACKS.grim.posAt(t); cx = lerp(x, (p.x + g.x) / 2, 0.35); }
  return { x: cx, y: cy, z: lerp(z0, z1, k), r: 0 };
}

// ------------------------------- shakes / sound / music ---------------------
cue(HIT_F, 'squish', 0.8); cue(HIT_P, 'squish', 1); cue(HIT_P + 0.1, 'gasp', 0.5); cue(MISS, 'squish', 0.6, 0.85);
cue(SPLASH, 'splash_big', 0.6); addShake(SPLASH, 12);
cue(HAT, 'bonk', 0.9); addShake(HAT, 8);
cue(CANNON_IN - 0.3, 'whoosh', 0.4);
for (let i = 0; i < 4; i++) cue(POUR + 0.1 + i * 0.25, 'bloop', 0.5, 0.8 + i * 0.1);
cue(AIM + 0.2, 'sneak', 0.5);
cue(SPIN, 'whoosh', 0.6); cue(SPIN + 0.1, 'creak', 0.6);
cue(PRESS, 'click', 0.8); cue(PRESS + 0.05, 'rumble', 0.8); addShake(PRESS + 0.1, 5, 0.4);
cue(BOOM, 'splash_big', 1); cue(BOOM + 0.05, 'whoosh_big', 0.7); addShake(BOOM, 34, 0.6);
cue(BOOM + 1.2, 'dizzy', 0.6);
cue(DROOP + 0.5, 'sad_trombone', 0.6);
const MUSIC = [
  { t0: 0, t1: 2.0, style: 'happy' }, { t0: 2.0, t1: MISS + 1.4, style: 'sneaky' }, { t0: MISS + 1.4, t1: HAT + 0.7, style: 'chase' },
  { t0: HAT + 0.7, t1: AIM, style: 'sneaky' }, { t0: AIM, t1: PRESS - 0.4, style: 'tension' }, { t0: PRESS - 0.4, t1: BOOM, style: 'none' },
  { t0: BOOM, t1: DOT0 - 0.4, style: 'frantic' }, { t0: DOT0 - 0.4, t1: T_END - 0.3, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- character overlays ---------------------------
function pipFront(R, t) {
  if (t >= HIT_P) ptSplat(R * 0.42, R * 0.12, R * 0.2, PAINT.red, seg(t, HIT_P, HIT_P + 0.12), 4, seg(t, HIT_P, HIT_P + 1.5));
  if (t >= HAT) withAlpha(1 - seg(t, LIFT + 0.9, LIFT + 1.3), () => { // blue drips on the forehead, shaken off after the bucket comes off
    const k = seg(t, HAT, HAT + 1.2); X.save(); X.beginPath(); X.arc(0, 0, R - 2, 0, TAU); X.clip();
    X.beginPath(); X.ellipse(0, -R * 0.95, R * 0.95, R * 0.32, 0, 0, TAU); X.fillStyle = PAINT.blue; X.fill();
    for (const [x, l] of [[-0.55, 0.12], [-0.2, 0.2], [0.15, 0.1], [0.5, 0.16]]) { rr(x * R - R * 0.05, -R * 0.7, R * 0.1, R * l * k + R * 0.05, R * 0.05, PAINT.blue, 0); ell(x * R, -R * 0.65 + R * l * k, R * 0.07, R * 0.07, PAINT.blue, 0); }
    X.restore(); });
  if (t >= HAT && t < LIFT + 0.25) { const lift = seg(t, LIFT, LIFT + 0.2); X.save(); X.translate(0, -R * 0.42 - lift * R * 0.5); X.rotate(Math.PI + Math.sin(t * 3) * 0.04); X.scale(1.25, 1.1); ptBucket(PAINT.blue, 0); X.restore(); }
}
function grimFront(R, t) {
  if (t >= DOT0) ptLadyDots(R, (t - DOT0) / DOT_DT + 0.0001);
  if (t >= ANT_ON) ptAntennae(R, t, ANT_ON, E.o(seg(t, DROOP, DROOP + 0.35)));
  if (t >= BOOM && t < DOT0) withAlpha(1 - seg(t, BOOM + 2, BOOM + 3), () => { for (let i = 0; i < 4; i++) { const yy = R * 0.4 + ((t * 0.7 + i * 0.27) % 1) * R * 0.6; ell(Math.sin(i * 2.4) * R * 0.6, yy, R * 0.05, R * 0.09, PAINT.red, 0); } });
}

// ------------------------------- render -------------------------------------
const FLYERS = ['g1', 'g2', 'p1', 'rb1', 'rb2', 'pb', 'remote', 'brushG'];
function fencePaint(t) { return i => (i < 5 ? 1 : i === 5 ? lerp(0.35, 0.92, E.sm(seg(t, 0, ROLL_END))) : 0); }
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyScreen(c); applyCam(c, t); gardenBack(t, c);
  ptFence(FN.x0, FN.n, FN.pw, FN.base, FN.h, t, fencePaint(t), () => {
    if (t >= HIT_F) ptSplat(880, 1355, 34, PAINT.red, seg(t, HIT_F, HIT_F + 0.12), 2, seg(t, HIT_F, HIT_F + 2));
    if (t >= SPLASH) ptSplat(690, 1430, 92, PAINT.red, seg(t, SPLASH, SPLASH + 0.15), 7, seg(t, SPLASH, SPLASH + 2.5)); for (const [sx, sy, sr, sd] of [[560, 1330, 26, 3], [820, 1380, 34, 5], [610, 1500, 30, 8], [760, 1290, 18, 9]]) ptSplat(sx, sy, sr, PAINT.red, seg(t, SPLASH + 0.03, SPLASH + 0.15), sd, seg(t, SPLASH, SPLASH + 2));
  });
  ptCan(CAN.x, LANE - 8);
  // ground puddles
  if (t >= MISS) ptPuddle(1230, LANE + 6, 60, PAINT.blue, seg(t, MISS, MISS + 0.2));
  if (t >= SPLASH) ptPuddle(700, LANE + 8, 150, PAINT.red, seg(t, SPLASH, SPLASH + 0.4));
  if (t >= BOOM) ptPuddle(G.events.find(e => e.type === 'hit').x + 60, LANE + 8, 110, PAINT.red, seg(t, BOOM, BOOM + 0.3));
  const p = evalChar('pip', t), g = evalChar('grim', t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  const ground = Object.keys(PROPS).filter(id => propState(id, t).mode !== 'flight');
  drawProps(t, ground, { shadow: LANE });
  p.front = (R) => pipFront(R, t); g.front = (R) => grimFront(R, t);
  drawActor('grim', t, g); drawActor('pip', t, p);
  drawProps(t, FLYERS.filter(id => propState(id, t).mode === 'flight'), { shadow: LANE });
  // FX
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 36);
  impactBurst(880, 1355, HIT_F, t, 90, '#ffe36a'); impactBurst(640, LANE - 95, HIT_P, t, 110, '#ffe36a');
  impactBurst(690, 1450, SPLASH, t, 120, '#ffe36a'); impactBurst(800, 1430, HAT, t, 120, '#ffffff');
  if (t >= BOOM && t < BOOM + 0.9) { const k = seg(t, BOOM, BOOM + 0.9), gx = G.events.find(e => e.type === 'hit').x; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (hash(i) - 0.5) * 2.6, v = 500 + hash(i + 9) * 700; withAlpha(1 - k, () => ell(gx - 60 + Math.cos(a) * v * k, LANE - 120 + Math.sin(a) * v * k + 1600 * k * k, 16, 13, PAINT.red, 4)); } impactBurst(gx - 80, LANE - 110, BOOM, t, 280, '#ffe36a', 0.4); }
  if (t >= SPIN && t < SPIN + 0.5) withAlpha(1 - seg(t, SPIN, SPIN + 0.5), () => { for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(1300, LANE - 110, 170 + i * 20, -2.4 + i * 0.3, -0.8 + i * 0.3); X.strokeStyle = '#ffffff'; X.lineWidth = 8; X.stroke(); } });
  if (t >= POUR && t < POUR + 1.0) { const h = handWorld('grim', t, 1); ptStream(h[0] - 30, h[1] + 20, 1392, LANE - 172, t); }
  sparkles(GX, LANE - 120, DOT0 + DOT_N * DOT_DT, t, 8, 170);
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  flash(t >= BOOM ? 0.55 * (1 - seg(t, BOOM, BOOM + 0.25)) : 0, '255,240,240');
  if (t >= PRESS - 0.4 && t < BOOM) focusLines(t, 0.5 * seg(t, PRESS + 0.15, PRESS + 0.3));
  grade(t, 0);
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
