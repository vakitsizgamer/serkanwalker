'use strict';
// ===========================================================================
//  Episode 20 — GRIM VS THE HOOP SHOT (candy playroom, toy hoop on a sliding wall rail).
//  Open question through the whole episode: "will Pip ever score?"
//  Also the first episode on the engine upgrades A–E (kept permanently after this episode): PHYS.g (one gravity for every jump),
//  faceLook (the face turns with the eyes), look('prop:ball') (eyes follow the ball), smoothCam, acting audit in QA.
//
//  t      beat
//  0.0    HOOK: Pip dribbles in at full speed, jump shot.  Grim leaps in and SWATS it (hit stop); the ball spikes
//         the floor and bounces onto Pip's head (bonk, dizzy).  Grim laughs, tongue.
//  ~3.6   Pip takes the ball back, head-fakes; Grim jumps for nothing; Pip runs under him, shoots from the right.
//         Grim yanks the hoop's pull cord and drags the whole hoop along the rail: the ball drops through empty air.
//  ~8.3   Pip catches the rebound, sees the toy trampoline: pushes it under the hoop, bounces higher and higher
//         (rule of three).  Grim sneaks to the big fan, tilts it up and switches it on at Pip's dunk apex:
//         Pip is blown across the room; the ball hangs in the air, drops onto the trampoline...
//  ~15.5  ...and Grim snatches it.  Grim's greed: his own bounces, higher and higher, the third hits the ceiling
//         (bonk) and he drops INTO the rim, wedged.  The ball pops out to Pip.
//  ~22    Pip looks at stuck Grim, then at the fan: idea.  Fan on, ball tossed into the air stream, it floats over
//         the hoop and hovers above Grim.  Pip clicks the fan off: the ball drops on Grim's head, Grim squeezes
//         through the rim, the ball follows through the net: SWISH (first score!).  Grim lands on the trampoline,
//         BOING, shoots back up and is wedged in the rim again.
//  end    Pip spins the ball on a finger, then throws it over his shoulder without looking: CLONK on Grim, swish.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
PHYS.g = 3000;                                        // PHYS.g: one gravity for jumps, knockbacks, falls
const GB = PHYS.g;                                    // the ball uses the same gravity
const LANE = GM.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R, BR = 36, FLOOR = LANE - BR;
let NOW = 0, HAT_T = 1e9;   // HAT_T: when the ball settles on Grim's head (set below)
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const HX0 = 1560, RIMY = HP.rimY, FANX = 2200, SWX = FANX + 62;
const MAT = LANE - HP.trampH + 11;                    // feet on the trampoline mat
const hopH = { pip: 1.1, grim: 0.85 };
const jd = h => Math.sqrt(8 * h / GB);                // jump duration for a real apex height h
// hand estimate (feet x, y, facing, pose in R units) for planning ball paths; the real hand is blended in later
const handEst = (fx, fy, dir, hx, hy, R) => [fx + dir * (Math.abs(hx) + 0.04) * R, fy + (hy - 1) * R];

// ------------------------------- ball flight helpers -----------------------------------------
// legs: { to:[x,y], h } lob (apex h above the higher end) · { to, d } lob solved for duration d ·
//       { line: [x,y], d } straight fast move · { fall: y, v:[vx,vy] } ballistic from a velocity ·
//       { roll: x, d } along the floor · { fn: t => [x,y], d } custom
function lob(p0, p1, h) {
  const ya = Math.min(p0[1], p1[1]) - h, tu = Math.sqrt(2 * (p0[1] - ya) / GB), td = Math.sqrt(2 * (p1[1] - ya) / GB);
  return { d: tu + td, at: u => [lerp(p0[0], p1[0], u / (tu + td)), p0[1] - GB * tu * u + 0.5 * GB * u * u], v1: [(p1[0] - p0[0]) / (tu + td), GB * td] };
}
function lobD(p0, p1, d) { let a = 0, b = 3000; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (lob(p0, p1, m).d < d) a = m; else b = m; } return lob(p0, p1, (a + b) / 2); }
const CHAINS = [];
function chain(t0, from, legs, o = {}) {
  let t = t0, p = from.slice(); const L = [];
  for (const g of legs) {
    let l; const ts = t;
    if (g.arrive != null) l = lobD(p, g.to, Math.max(0.2, g.arrive - ts));
    else if (g.h != null && g.to) l = lob(p, g.to, g.h);
    else if (g.to && g.d) l = lobD(p, g.to, g.d);
    else if (g.line) { const a = p, b = g.line; l = { d: g.d, at: u => { const k = u / g.d; return [lerp(a[0], b[0], k), lerp(a[1], b[1], g.ease ? E.i2(k) : k)]; } }; }
    else if (g.fall != null) { const a = p, [vx, vy] = g.v, dy = g.fall - a[1], d = (-vy + Math.sqrt(vy * vy + 2 * GB * dy)) / GB; l = { d, at: u => [a[0] + vx * u, a[1] + vy * u + 0.5 * GB * u * u] }; }
    else if (g.roll != null) { const a = p, b = g.roll; l = { d: g.d, at: u => [lerp(a[0], b, E.o(u / g.d)), a[1]] }; }
    else if (g.fn) l = { d: g.d, at: u => g.fn(ts + u) };
    else if (g.hold) { const a = p; l = { d: g.hold, at: () => a }; }
    l.t0 = ts; l.t1 = ts + l.d; l.snd = g.snd; L.push(l); t = l.t1; p = l.at(l.d);
    if (g.snd) cue(t, g.snd, g.g || 0.6, g.p || 1);
    if (g.land !== false && !g.line) PROP_EVENTS.push({ t, prop: 'ball', type: 'land', x: p[0], y: p[1] + BR });
  }
  const c = { t0, t1: t, from, legs: L, end: p, blend: o.blend !== false };
  CHAINS.push(c);
  return c;
}
function chainAt(c, t) {
  const l = c.legs.find(q => t < q.t1) || c.legs[c.legs.length - 1];
  let [x, y] = l.at(clamp(t - l.t0, 0, l.d));
  if (c.blend) { if (!c.off) { const s = propState('ball', c.t0 - 1e-4); c.off = [s.x - c.from[0], s.y - c.from[1]]; } const k = 1 - E.o(seg(t, c.t0, c.t0 + 0.14)); x += c.off[0] * k; y += c.off[1] * k; }
  return [x, y];
}
function regChain(c, o = {}) { propPath('ball', c.t0, c.t1, (k, t) => { const [x, y] = chainAt(c, t); return { x, y, rot: (o.spin || 1) * x / BR }; }); return c; }

// ------------------------------- props -------------------------------------------------------
let SPINW = [0, 0];
defineProp('ball', { x: 700, y: LANE, r: BR, landSfx: null, draw: (x, y, r, t, st) => hpBall(0, 0, BR, st && st.mode === 'held' && t > SPINW[0] && t < SPINW[1] ? t * 25 : 0) });
const TR0 = 700;
defineProp('tramp', { x: TR0, y: LANE, w: 300, h: HP.trampH, landSfx: null, draw: (x, y, r, t) => hpTramp(0, HP.trampH / 2, trampComp(t), t) });

// =============================== B1: HOOK — dribble, shot, swat =================================
const P = track('pip', 520, LANE, { expr: 'determined', set: { faceX: 0.35, faceLook: true } });
const G = track('grim', 1950, LANE, { expr: 'evil', set: { faceX: -0.35, faceLook: true } }).face(-1);
const PX1 = 1100;
P.run(PX1, { d: 0.95, n: 5, antic: false });
const T_DRIB1 = 0.95;
// dribble: ball under the front hand, bounces on the floor every 0.24 s
regChain(chain(0, [520 + 0.9 * PR, LANE - 120], [{ fn: t => { const p = P.posAt(t), u = Math.abs(Math.sin(Math.PI * t / 0.24)); return [p.x + 1.15 * PR, FLOOR - (FLOOR - (LANE - 125)) * u]; }, d: T_DRIB1 }], { blend: false }));
for (let t = 0.24; t < T_DRIB1; t += 0.24) cue(t, 'thud', 0.35, 1.7);
const SHOT = [0.55, -1.6];
AT(P, T_DRIB1, p => p.holding('ball', { pose: SHOT, ramp: 0.12 }));
P.at(T_DRIB1).jumpTo(PX1, LANE, { h: 300 / hopH.pip, face: false });
const J1 = { t1: P.t, d: jd(300) }; J1.apex = J1.t1 - J1.d / 2;
const REL1 = handEst(PX1, LANE - 300, 1, ...SHOT, PR);
const LOB1 = lob(REL1, [HX0, RIMY - 25], 90);
const SWAT = J1.apex + 0.12, SW = LOB1.at(0.12);
// Grim: runs in to guard, then leaps so his front hand is at the ball at SWAT (his apex)
const GSW = [0.9, -1.1], GX1 = SW[0] + (GSW[0] + 0.04) * GR + 18, GH1 = LANE - (SW[1] - 10) + (GSW[1] - 1) * GR;
G.at(0.15).hopTo(GX1, { n: 3, h: 60, d: 0.6 }).face(-1);
const GJ1d = jd(GH1);
G.at(SWAT - GJ1d / 2 - 0.14).jumpTo(GX1, LANE, { h: GH1 / hopH.grim, face: false });
const G1LAND = G.t;
// the ball: release at the apex, swat, spike, bounce onto Pip's head, off to the left
const HEAD1 = [PX1 + 8, LANE - 2 * PR - BR + 6];
const C1 = regChain(chain(J1.apex, REL1, [
  { fn: t => LOB1.at(t - J1.apex), d: 0.12, land: false },
  { line: [SW[0] - 90, FLOOR], d: 0.17, snd: 'thud', g: 0.9, p: 1.2 },
  { to: HEAD1, d: 0.62, snd: 'bonk', g: 1.0, p: 1.3 },
  { to: [880, FLOOR], h: 120, snd: 'thud', g: 0.45, p: 1.6 },
  { to: [800, FLOOR], h: 40, snd: 'thud', g: 0.25, p: 1.8 },
  { roll: 760, d: 0.5, land: false },
]));
const BONK1 = C1.legs[2].t1;
// Pip: shot, landing, looks up at the ball (prop gaze), bonk, dizzy
AT(P, 0, p => p.look('prop:ball').hands(p.handPose(1, 0.95, -0.15), 0.01).vo('hum', { pitch: 1.2 }));
AT(P, J1.apex - 0.15, p => p.look([HX0, RIMY]).expr('excited'));
AT(P, J1.apex, p => p.hands(p.handPose(1, 1.2, -1.9), 0.06).hands(null, 0.3, 0.2).cue('whoosh', 0.5, 1.5));
AT(P, SWAT + 0.02, p => p.expr('shock').look('prop:ball'));
AT(P, BONK1, p => p.impact(0.35).expr('strain').vo('oof', { pitch: 1.3 }));
AT(P, BONK1 + 0.25, p => p.set({ dizzy: 1 }).expr('confused'));
AT(P, BONK1 + 1.0, p => p.set({ dizzy: undefined }).expr('angry').look('grim'));
AT(G, 0, g => g.look('prop:ball').hands([[-1.4, -0.4], [1.4, -0.4]], 0.01));
AT(G, SWAT - 0.32, g => g.hands(g.handPose(0, 0.5, -1.9), 0.18).expr('determined'));
AT(G, SWAT - 0.06, g => g.hands(g.handPose(0, 1.3, -0.3), 0.12).impact(0.25, 0.06).cue('bonk', 0.6, 1.6, 0.06).vo('grr', { d: 0.2, pitch: 1.1 }));
AT(G, SWAT + 0.25, g => g.hands(null, 0.3).expr('laugh').vo('laugh', { n: 4 }));
AT(G, G1LAND + 0.4, g => g.look('pip').expr('tongue').cue('raspberry', 0.6, 1.1));
hitStop(SWAT, 0.09); camPunch(SWAT, 0.08); addShake(SWAT, 12, 0.3, Math.PI * 0.7); impactFrame(SWAT, SW[0], SW[1], { r: 80 });
addShake(C1.legs[1].t1, 8, 0.25, Math.PI / 2); cue(SWAT, 'bass_hit', 0.5, 1.3); cue(BONK1 + 0.3, 'dizzy', 0.5);
cue(C1.legs[1].t1, 'boing_small', 0.4, 0.8);

// =============================== B2: head fake + sliding hoop =====================================
const T2 = BONK1 + 1.15;
P.at(T2).hopToReach(760, { n: 2, h: 40 }).grab('ball', { reach: [1.3, 0.55], carry: [0.9, -0.2] });
const PF = P.x;                                                       // ≈ 893, facing left
P.face(1);
G.at(T2 + 0.2).hopTo(PF + 330, { n: 2, h: 50, d: 0.5 }).face(-1);
const GF = G.x;
const FAKE = P.t + 0.35;
AT(P, FAKE - 0.1, p => p.expr('evil').look('grim'));
AT(P, FAKE, p => p.hands(p.handPose(0, 0.6, -1.6), 0.15).hands(p.handPose(0, 0.9, -0.2), 0.18, 0.22).impact(-0.1));
AT(G, FAKE + 0.02, g => g.expr('shock').hands([[-0.4, -1.5], [0.4, -1.5]], 0.2));
G.at(FAKE + 0.06).jumpTo(GF, LANE, { h: 420 / hopH.grim, face: false });
const G2LAND = G.t;
cue(FAKE + 0.2, 'whoosh_big', 0.5, 1.2);
P.at(FAKE + 0.3).run(1850, { d: 0.62 }).face(-1).wait(0.4);
P.jumpTo(1850, LANE, { h: 250 / hopH.pip, face: false });
const J2 = { t1: P.t, d: jd(250) }; J2.apex = J2.t1 - J2.d / 2;
AT(P, J2.apex - J2.d / 2 - 0.15, p => p.hands(p.handPose(0, ...SHOT), 0.15).look([HX0, RIMY]).expr('excited'));
AT(P, J2.apex, p => p.hands(p.handPose(0, 1.2, -1.9), 0.06).hands(null, 0.3, 0.2).cue('whoosh', 0.5, 1.5).expr('happy'));
const REL2 = handEst(1850, LANE - 250, -1, ...SHOT, PR);
const LOB2 = lob(REL2, [HX0, RIMY - 20], 80);
const GONE = J2.apex + LOB2.d;                                        // the ball reaches the old rim spot
// Grim lands, turns, grabs the hoop's cord and drags the hoop left
const CORD0 = hpCordEnd(HX0);
const GPULLX = CORD0[0] - 0.9 * GR;                                   // facing right, hand up at the handle
G.at(G2LAND + 0.1).hopTo(GPULLX, { n: 2, h: 50, d: 0.3, antic: false }).face(1);
const YANK = Math.max(G.t + 0.12, GONE - 0.75), DRAG = 330, DRAG_D = 0.45, LETGO = GONE + 0.55;
const GHAND_UP = [0.9, -1.55];
AT(G, G2LAND + 0.05, g => g.look('prop:ball').expr('shock'));
AT(G, YANK - 0.2, g => g.hands(g.handPose(1, ...GHAND_UP), 0.15).expr('evil'));
G.at(YANK).path(DRAG_D, t => { const k = E.io(seg(t, YANK, YANK + DRAG_D)); return { x: GPULLX - DRAG * k, y: LANE, rot: -0.25 * Math.sin(Math.PI * Math.min(1, k * 1.3)), noLean: true }; });
AT(G, YANK, g => g.vo('strain', { d: 0.4 }).cue('yank', 0.7).cue('rails', 0.6, 1.2).look('prop:ball'));
AT(G, GONE + 0.05, g => g.expr('laugh').vo('laugh', { n: 4 }));
AT(G, LETGO, g => g.hands(null, 0.2));
function hoopX(t) {
  if (t < YANK) return HX0;
  if (t < LETGO) return HX0 - DRAG * E.io(seg(t, YANK, YANK + DRAG_D));
  return HX0 - DRAG * (1 - elasticOut(seg(t, LETGO, LETGO + 0.8)));
}
function elasticOut(k) { return k <= 0 ? 0 : k >= 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 9 - 0.75) * 2.094) + 1; }
cue(LETGO, 'twang', 0.6, 1.0); cue(LETGO + 0.05, 'rails', 0.5, 1.5); cue(LETGO + 0.35, 'clang', 0.45, 1.3);
// the ball: past the empty rim spot, floor, high bounce right into Pip's hands
const PCATCH = [0.95, -0.35];
const PHAND2 = handEst(1850, LANE, -1, ...PCATCH, PR);
const C2a = regChain(chain(J2.apex, REL2, [
  { fn: t => LOB2.at(t - J2.apex), d: LOB2.d, land: false },
  { fall: FLOOR, v: LOB2.v1, snd: 'thud', g: 0.6, p: 1.5 },
  { to: PHAND2, d: 0.78 },
]));
const CATCH2T = C2a.t1;
AT(P, GONE - 0.1, p => p.expr('shock').look([HX0, RIMY]));
AT(P, GONE + 0.3, p => p.expr('angry').look('grim').vo('hmph', { pitch: 1.2 }));
AT(P, CATCH2T - 0.45, p => p.look('prop:ball'));
P.at(CATCH2T).catch('ball', { pose: PCATCH, hand: 0 });

// =============================== B3: trampoline + fan =================================================
const IDEA = CATCH2T + 0.35;
AT(P, IDEA, p => p.look([TR0, LANE - 80]).expr('confused'));
AT(P, IDEA + 0.35, p => p.expr('excited').look([HX0, RIMY]).cue('ding', 0.5, 1.3).vo('yay', { pitch: 1.3 }));
// Pip runs to the trampoline with the ball, sets it on the mat, pushes the trampoline under the hoop
P.at(IDEA + 0.75).run(TR0 + 150 + PR + 30, { d: 0.75 }).face(-1);
P.place('ball', TR0 + 60, MAT);
P.jumpTo(TR0 - 150 - PR + 10, LANE, { h: 230 / hopH.pip });
const PUSH0 = P.t + 0.05;
P.at(PUSH0).push('tramp', HX0 - 150 - PR + 10, { speed: 760, sfx: 'scrape' });
const PUSH1 = P.t, TDX = HX0 - TR0;
AT(P, PUSH0 - 0.22, p => p.face(1).hands([[1.0, -0.05], [1.18, 0.28]], 0.2));
AT(P, PUSH0, p => p.expr('strain').vo('strain', { d: 0.6, pitch: 1.2 }).look([HX0, RIMY]));
// the ball rides on the mat while the trampoline moves
const BALL_ON_MAT = t => [propState('tramp', t).x + 60, MAT - BR];
// Pip climbs on, picks up the ball, bounces three times higher (the third is the dunk)
P.at(PUSH1 + 0.25).jumpTo(HX0 - 40, MAT, { h: 120 / hopH.pip, on: 'tramp' });
P.grab('ball', { reach: [1.2, 0.5], carry: SHOT });
const PB = [];
for (const h of [260, 430]) { P.jumpTo(HX0 - 40, MAT, { h: h / hopH.pip, antic: false, on: 'tramp', landSfx: 'boing_small' }); PB.push(P.t); }
const H3 = 760;
const B3T0 = P.t, B3APEX = B3T0 + jd(H3) / 2;
// third bounce: rise to the apex, then the fan blows Pip up-left across the room
const BLOWX = 780;
P.path(B3APEX - B3T0, t => { const a = arc(t, B3T0, B3T0 + jd(H3), HX0 - 40, MAT, HX0 - 40, MAT, H3); return { x: a.x, y: a.y, air: true }; });
const BLOW0 = P.t, BLOW1 = BLOW0 + 1.0;
P.path(BLOW1 - BLOW0, t => { const k = seg(t, BLOW0, BLOW1); return { x: lerp(HX0 - 40, BLOWX, E.o2 ? E.o2(k) : E.o(k)), y: lerp(MAT - H3, LANE, k * k) - 120 * Math.sin(Math.PI * k) * (1 - k), air: k < 1, rot: -TAU * 1.5 * E.o(k), noLean: true }; }, { land: 0.35 });
cue(BLOW1, 'thud', 0.8, 1.2);
P.tumble(-160, { d: 0.6, turns: 1 });
const PDOWN = P.t;
AT(P, PB[0] - 0.1, p => p.expr('happy').look([HX0, RIMY]));
AT(P, PB[1] - 0.1, p => p.expr('excited').vo('whoa', { pitch: 1.3 }));
AT(P, B3T0 + 0.2, p => p.hands(p.handPose(1, 0.4, -1.9), 0.2).expr('joy'));
AT(P, BLOW0, p => p.expr('shock').vo('scream', { d: 0.5, pitch: 1.3 }).hands([[-1.3, -0.8], [1.3, -0.8]], 0.08));
AT(P, BLOW1, p => p.hands(null, 0.3).expr('strain'));
AT(P, PDOWN, p => p.set({ dizzy: 1 }).expr('confused'));
// trampoline mat sag
const TRAMP_HITS = [];
function trampComp(t) { let c = 0; for (const [th, a] of TRAMP_HITS) { const u = t - th; if (u > -0.08 && u < 0.35) c = Math.max(c, a * (u < 0 ? 1 + u / 0.08 : Math.exp(-u * 9) * Math.cos(u * 30))); } return c; }
TRAMP_HITS.push([PB[0] - jd(260), 0.0]);
// (filled below once every landing is known)

// Grim sneaks to the fan, tilts it up, switches it on at Pip's apex
const FANANG = 0.8;
G.at(LETGO + 0.4).hopTo(SWX + 60, { n: 6, h: 60, d: 1.6 }).face(-1);
const TILT0 = Math.max(G.t + 0.3, B3T0 - 1.6), TILT1 = TILT0 + 0.7, FAN_ON1 = BLOW0 - 0.12;
AT(G, LETGO + 0.4, g => g.expr('evil').vo('giggle', { n: 3, pitch: 0.9 }).look([FANX, LANE - 250]));
AT(G, TILT0 - 0.25, g => g.hands(g.handPose(0, 1.2, -2.2), 0.25).vo('strain', { d: 0.5 }));
AT(G, TILT1, g => g.hands(null, 0.2).look('pip').expr('evil'));
AT(G, FAN_ON1 - 0.2, g => g.hands(g.handPose(0, 0.75, 0.5), 0.12).hands(null, 0.2, 0.3));
AT(G, BLOW0 + 0.1, g => g.expr('laugh').vo('laugh', { n: 5 }));
cue(TILT0, 'creak', 0.6, 1.0); cue(TILT0 + 0.35, 'creak', 0.5, 1.2); cue(FAN_ON1, 'click', 0.7); cue(FAN_ON1 + 0.02, 'fan_whir', 0.8); cue(FAN_ON1 + 0.1, 'wind', 0.7);
// the ball stays behind in the air (cartoon hang), drops on the trampoline, bounces into Grim's hands
const HANG = handEst(HX0 - 40, MAT - H3, 1, 0.4, -1.9, PR);
const FAN_OFF1 = BLOW0 + 0.75;
G.at(FAN_OFF1 + 0.25).run(HX0 + 300, { d: 0.45 }).face(-1);
G.jumpTo(HX0 + 40, MAT, { h: 200 / hopH.grim, on: 'tramp', landSfx: 'boing_small' });
const GCATCH = G.t;
AT(G, FAN_OFF1 - 0.2, g => g.hands(g.handPose(0, 0.75, 0.5), 0.1).hands(null, 0.2, 0.25).look('prop:ball').expr('excited'));
cue(FAN_OFF1, 'click', 0.7); cue(FAN_OFF1 + 0.02, 'powerdown', 0.5, 1.2);
const GH_CATCH = handEst(HX0 + 40, MAT, -1, 1.2, -0.15, GR);
const C3 = regChain(chain(BLOW0 + 0.05, HANG, [
  { fn: t => [HANG[0] + 6 * Math.sin(t * 40) * (1 - seg(t, BLOW0, BLOW0 + 0.5)), HANG[1]], d: 0.5, land: false },
  { fall: MAT - BR, v: [0, 0], snd: 'boing_small', g: 0.6, p: 1.6 },
  { to: GH_CATCH, arrive: GCATCH },
]));
G.at(GCATCH).catch('ball', { pose: [1.2, -0.15], hand: 0 });

// =============================== B4: Grim's greedy bounces -> ceiling -> wedged =============================
const GB_H = [300, 470];
for (const h of GB_H) G.jumpTo(HX0, MAT, { h: h / hopH.grim, antic: false, on: 'tramp', landSfx: 'boing_small' });
const GB3 = G.t, CEIL_FEET = GM.ceil + 2 * GR + 6, CEILT = GB3 + 0.42;
const WEDGE_FEET = RIMY + 0.55 * GR, WEDGE = CEILT + 0.1 + 0.55;
G.path(WEDGE - GB3, t => {
  if (t < CEILT) { const k = seg(t, GB3, CEILT); return { x: HX0, y: lerp(MAT, CEIL_FEET, 1 - (1 - k) * (1 - k)), air: true, sx: 0.88, sy: 1.15 }; }
  if (t < CEILT + 0.1) return { x: HX0, y: CEIL_FEET, air: true, sx: 1.25, sy: 0.75, noLean: true };
  const k = seg(t, CEILT + 0.1, WEDGE); return { x: HX0, y: lerp(CEIL_FEET, WEDGE_FEET, k * k), air: true, sx: 0.95, sy: 1.08 };
});
const WEDGE1 = WEDGE;
AT(G, GCATCH + 0.1, g => g.expr('laugh').vo('laugh', { n: 3 }).look([HX0, RIMY]).hands(g.handPose(0, 0.5, -1.7), 0.2));
AT(G, GB3 - 0.05, g => g.expr('excited').vo('whoa', { pitch: 0.9 }));
AT(G, CEILT, g => g.impact(0.45).expr('strain').vo('oof'));
AT(G, CEILT + 0.15, g => g.expr('shock').look([HX0, RIMY + 200]).hands([[-1.1, -1.2], [1.1, -1.2]], 0.1));
AT(G, WEDGE1, g => g.impact(0.3).expr('scared').vo('uhoh', { pitch: 0.9 }));
hitStop(CEILT, 0.1); camPunch(CEILT, 0.08); addShake(CEILT, 16, 0.4, -Math.PI / 2); impactFrame(CEILT, HX0 + 130, GM.ceil + 20, { r: 70 });
cue(CEILT, 'bonk', 1.0, 0.85); cue(CEILT + 0.02, 'crash', 0.5, 1.4); cue(CEILT + 0.2, 'dizzy', 0.4);
cue(WEDGE1, 'squish', 0.8, 0.9); cue(WEDGE1 + 0.02, 'clang', 0.6, 0.9); addShake(WEDGE1, 8, 0.3, Math.PI / 2);
TRAMP_HITS.length = 0;
for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(e.y - MAT) < 2) TRAMP_HITS.push([e.t, 1]);
TRAMP_HITS.push([GB3, 1], [B3T0, 1]);
// ball pops out of Grim's hands when he hits the ceiling, lands on the trampoline, bounces to Pip
P.at(PDOWN + 1.2).set({ dizzy: undefined }).expr('angry');
P.at(Math.max(P.t, WEDGE1 - 0.9)).run(HX0 - 330, { d: 0.6 }).face(1);
const PIPC = P.x, PIPC_T = WEDGE1 + 0.95;
const PH4 = handEst(PIPC, LANE, 1, 1.2, -0.15, PR);
const C4 = regChain(chain(CEILT, handEst(HX0, CEIL_FEET, -1, 0.5, -1.7, GR), [
  { to: [HX0 + 90, MAT - BR], h: 40, snd: 'boing_small', g: 0.6, p: 1.4 },
  { to: PH4, arrive: PIPC_T },
]));
P.at(PIPC_T).catch('ball', { pose: [1.2, -0.15], hand: 1 });
AT(P, CEILT, p => p.look('prop:ball').expr('shock'));
AT(P, WEDGE1 + 0.2, p => p.expr('confused'));

// =============================== B5: the fan trick ===================================================
const LOOK1 = PIPC_T + 0.35, LOOK2 = LOOK1 + 0.7;
AT(P, LOOK1, p => p.look('grim').expr('laugh').vo('giggle', { n: 3, pitch: 1.2 }));
AT(P, LOOK2, p => p.look([FANX, LANE - 300]).expr('confused'));
AT(P, LOOK2 + 0.45, p => p.expr('evil').cue('ding', 0.5, 1.5).vo('hmph', { pitch: 1.3 }));
AT(G, WEDGE1 + 0.5, g => g.expr('angry').vo('grr', { d: 0.6 }).look('pip').set({ steam: 1 }));
AT(G, WEDGE1 + 1.6, g => g.set({ steam: undefined }).expr('strain').vo('strain', { d: 0.5 }));
P.at(LOOK2 + 0.8).run(SWX + 70, { d: 0.7 }).face(-1);
const SWITCH2 = P.t + 0.15;
AT(P, SWITCH2 - 0.1, p => p.hands(p.handPose(0, 0.75, 0.5), 0.1).hands(null, 0.2, 0.25));
cue(SWITCH2, 'click', 0.7); cue(SWITCH2 + 0.02, 'fan_whir', 0.8); cue(SWITCH2 + 0.1, 'wind', 0.7, 1.1);
const TOSS = SWITCH2 + 0.6, ENTRY = [FANX - 140, LANE - 360];
AT(P, TOSS - 0.32, p => p.hands([REST_HANDS[0], [0.1, -1.95]], 0.28).hands(null, 0.3, 0.25).cue('whoosh', 0.4, 1.6));
const HOVER = [HX0, WEDGE_FEET - 2 * GR - 150], FLOAT_D = 1.6, HOVER_D = 1.2;
const C5 = chain(TOSS, handEst(SWX + 70, LANE, -1, 0.6, -1.6, PR), [{ to: ENTRY, h: 160, land: false }]);
const FL0 = C5.t1;
C5.legs.push({ t0: FL0, t1: FL0 + FLOAT_D + HOVER_D, d: FLOAT_D + HOVER_D, at: u => { const k = clamp(u / FLOAT_D), e = E.io(k), b = Math.sin(u * 7) * 14 * clamp(u / 0.5);
  return [lerp(ENTRY[0], HOVER[0], e) + Math.sin(u * 5) * 10, lerp(ENTRY[1], HOVER[1], e) - 90 * Math.sin(Math.PI * k) + b]; } });
C5.t1 = FL0 + FLOAT_D + HOVER_D; regChain(C5, { spin: 2 });
const OFF2 = C5.t1;
AT(P, TOSS + 0.1, p => p.look('prop:ball').expr('happy'));
AT(P, FL0 + FLOAT_D, p => p.look('grim').expr('evil'));
AT(P, OFF2 - 0.2, p => p.hands(p.handPose(0, 0.75, 0.5), 0.1).hands(null, 0.2, 0.25));
cue(OFF2, 'click', 0.8); cue(OFF2 + 0.02, 'powerdown', 0.6, 1.0);
AT(G, FL0 + 0.4, g => g.set({ steam: undefined }).look('prop:ball').expr('confused'));
AT(G, FL0 + FLOAT_D + 0.2, g => g.expr('scared').vo('uhoh', { pitch: 0.85 }));
// fan off: ball drops on Grim's head, Grim squeezes through the rim, the ball follows: SWISH
const HEADG = [HX0, WEDGE_FEET - 2 * GR - BR + 10];
const C6 = chain(OFF2, HOVER, [{ fall: HEADG[1], v: [0, 0], snd: 'bonk', g: 1.0, p: 1.1 }]);
const BONK2 = C6.t1;
const THROUGH = BONK2 + 0.35;                                        // Grim pops through the rim
const GDROP1 = THROUGH + Math.sqrt(2 * (MAT - WEDGE_FEET - 30) / GB);   // lands on the trampoline
C6.legs.push({ t0: BONK2, t1: THROUGH, d: THROUGH - BONK2, at: u => [HX0 + 3 * Math.sin(u * 50), HEADG[1] + 40 * (u / (THROUGH - BONK2)) ** 2] });
const BH = [HX0, HEADG[1] + 40], HEAD_ON_TR = MAT - 2 * GR * 0.8 - BR;
C6.legs.push({ t0: THROUGH, t1: THROUGH + 0.1, d: 0.1, at: () => BH });
const FD = Math.sqrt(2 * (HEAD_ON_TR - BH[1]) / GB);
C6.legs.push({ t0: THROUGH + 0.1, t1: THROUGH + 0.1 + FD, d: FD, at: u => [HX0 + 8 * u, BH[1] + 0.5 * GB * u * u] });
const SWISH1 = THROUGH + 0.1 + Math.sqrt(2 * (RIMY - BH[1]) / GB);
const B6P = [HX0 + 8 * FD, HEAD_ON_TR];
C6.t1 = THROUGH + 0.1 + FD; regChain(C6);
cue(C6.t1, 'bonk', 0.6, 1.6);
cue(BONK2, 'bonk', 0.9, 0.9); hitStop(BONK2, 0.08); camPunch(BONK2, 0.06);
cue(THROUGH, 'squish', 0.8, 1.2); cue(THROUGH + 0.02, 'pop', 0.8, 0.9); cue(SWISH1, 'swish', 1.0); cue(SWISH1 + 0.25, 'cheer_chime', 0.6, 1.2);
cue(GDROP1, 'boing_big', 0.9, 1.0); addShake(GDROP1, 8, 0.25, Math.PI / 2);
AT(G, BONK2, g => g.impact(0.35).expr('strain').vo('oof', { pitch: 0.9 }));
AT(G, THROUGH, g => g.expr('shock').vo('scream', { d: 0.3 }).hands([[-1.2, -1.3], [1.2, -1.3]], 0.06));
// Grim's track: through the rim, down onto the trampoline, BOING back up, wedged again
G.segs.push({ t0: WEDGE1, t1: THROUGH, f: t => { const k = seg(t, WEDGE1, WEDGE1 + 0.3), sq = t > BONK2 ? 0.15 * Math.sin(Math.PI * seg(t, BONK2, THROUGH)) : 0;
  return { x: HX0 + 3 * Math.sin(t * 13) * (t > WEDGE1 + 0.6 && t < BONK2 ? 1 : 0), y: WEDGE_FEET + (t > BONK2 ? 30 * seg(t, BONK2, THROUGH) : 0), air: true, sx: 1 + 0.18 * Math.sin(Math.PI * k) - sq, sy: 1 - 0.18 * Math.sin(Math.PI * k) + sq, noLean: true }; } });
G.t = THROUGH;
const REB_H = 520, REB_UP = Math.sqrt(2 * (MAT - (WEDGE_FEET - 140)) / GB);
const WEDGE2 = GDROP1 + 0.12 + REB_UP + 0.45;
G.path(WEDGE2 + 9 - THROUGH, t => {
  if (t < GDROP1) { const u = t - THROUGH; return { x: HX0, y: Math.min(MAT, WEDGE_FEET + 30 + 0.5 * GB * u * u), air: true, sx: 0.9, sy: 1.12 }; }
  if (t < GDROP1 + 0.12) { const k = seg(t, GDROP1, GDROP1 + 0.12); return { x: HX0, y: MAT + 30 * Math.sin(Math.PI * k), sx: 1 + 0.3 * Math.sin(Math.PI * k), sy: 1 - 0.3 * Math.sin(Math.PI * k), noLean: true }; }
  const t2 = GDROP1 + 0.12;
  if (t < t2 + REB_UP) { const u = t2 + REB_UP - t; return { x: HX0, y: WEDGE_FEET - 140 + 0.5 * GB * u * u, air: true, sx: 0.88, sy: 1.15 }; }
  if (t < WEDGE2) { const k = seg(t, t2 + REB_UP, WEDGE2); return { x: HX0, y: WEDGE_FEET - 140 + 140 * k * k, air: true }; }
  const k = seg(t, WEDGE2, WEDGE2 + 0.3), wig = t > HAT_T + 0.15 ? 9 * Math.sin(t * 34) : 2 * Math.sin(t * 11) * (t > WEDGE2 + 0.8 ? 1 : 0); return { x: HX0 + wig, y: WEDGE_FEET, air: true, sx: 1 + 0.18 * Math.sin(Math.PI * k), sy: 1 - 0.18 * Math.sin(Math.PI * k), noLean: true };
});
TRAMP_HITS.push([GDROP1, 1.3]);
AT(G, GDROP1, g => g.expr('shock').vo('whoa', { pitch: 1.0 }));
AT(G, WEDGE2, g => g.impact(0.3).expr('sad').vo('aww', { pitch: 0.8 }).hands(null, 0.2));
cue(WEDGE2, 'squish', 0.7, 1.0); cue(WEDGE2 + 0.02, 'clang', 0.5, 1.0);
// the ball bounces off the floor and rolls to Pip at the fan
const PIPE = P.x;
const PH6 = handEst(PIPE, LANE, -1, 1.2, -0.15, PR);
const C7 = regChain(chain(C6.t1, B6P, [
  { to: [HX0 + 360, FLOOR], h: 230, snd: 'thud', g: 0.5, p: 1.5 },
  { to: PH6, h: 90 },
]));
const CATCH7 = C7.t1;
AT(P, OFF2 + 0.1, p => p.look('prop:ball'));
AT(P, SWISH1, p => p.expr('joy').vo('yay', { pitch: 1.3 }));
P.at(Math.max(P.t, CATCH7)).catch('ball', { pose: [1.2, -0.15], hand: 0 });

// =============================== B6: finger spin + no-look shot ===================================
const SPIN0 = CATCH7 + 0.3, SPIN1 = SPIN0 + 0.8; SPINW = [SPIN0, SPIN1 + 0.1];
AT(P, SPIN0 - 0.15, p => p.hands(p.handPose(0, 0.5, -1.7), 0.15).expr('happy').look([HX0, WEDGE_FEET - GR]).vo('hum', { pitch: 1.2 }));
AT(P, SPIN1 - 0.25, p => p.face(1).look([PIPE + 400, LANE - 500]).expr('evil').hands([[0.5, -1.7], REST_HANDS[1]], 0.2));
const NOLOOK = SPIN1 + 0.25;
AT(P, NOLOOK - 0.18, p => p.hands([[-0.6, -1.9], REST_HANDS[1]], 0.1).hands(null, 0.3, 0.25).cue('whoosh', 0.5, 1.3));
const HEADG2 = [HX0 + 10, WEDGE_FEET - 2 * GR - BR + 8];
const C8 = chain(NOLOOK, handEst(PIPE, LANE, -1, 0.6, -1.9, PR), [
  { to: HEADG2, h: 260, snd: 'bonk', g: 1.0, p: 1.3 },
  { to: [HX0 + 2, HEADG2[1]], h: 150, snd: 'boing_small', g: 0.5, p: 1.5 },
  { to: [HX0, HEADG2[1]], h: 25, snd: 'tink', g: 0.4, p: 1.4 },
  { fn: t => [G.posAt(t).x, HEADG2[1] - 4 * Math.abs(Math.sin(t * 34)) * (t > HAT_T + 0.15 ? 1 : 0)], d: 1.5, land: false },
]);
regChain(C8, { spin: 2 });
const CLONK = C8.legs[0].t1, SWISH2 = -10, HAT = C8.legs[2].t1; HAT_T = HAT;   // ending: the ball settles on Grim's head like a hat
cue(CLONK + 0.02, 'clang', 0.5, 1.5); hitStop(CLONK, 0.07); camPunch(CLONK, 0.07); cue(CLONK + 0.3, 'dizzy', 0.5); cue(HAT + 0.1, 'cheer_chime', 0.5, 1.4);
AT(G, CLONK, g => g.impact(0.3).set({ dizzy: 1 }).expr('strain').vo('oof', { pitch: 0.8 }));
AT(P, CLONK + 0.1, p => p.expr('laugh').vo('laugh', { n: 4, pitch: 1.2 }));
AT(G, HAT + 0.15, g => g.set({ dizzy: undefined, steam: 1 }).expr('angry').vo('grr', { d: 0.6 }).look('prop:ball'));
cue(HAT + 0.15, 'steam', 0.5); cue(HAT + 0.2, 'rattle', 0.5, 1.2);
const T_END = HAT + 0.95; window.T_TOTAL = T_END;
G.segs.sort((a, b) => a.t0 - b.t0);
P.build(); G.build();
linkProps();
// the ball rides on the mat while it is pushed: placed at PUSH0-ish, follows the trampoline until Pip grabs it
{ const pl = PROP_EVENTS.find(e => e.prop === 'ball' && e.type === 'land' && Math.abs(e.y - MAT) < 3 && e.t > IDEA && e.t < PUSH1);
  const gr = PROP_EVENTS.find(e => e.prop === 'ball' && e.type === 'grab' && e.t > PUSH0);
  if (pl && gr) propPath('ball', pl.t + 0.01, gr.t, (k, t) => { const [x, y] = BALL_ON_MAT(t); return { x, y, rot: x / BR }; }); }

// ------------------------------- fan state --------------------------------------------------------
const FAN_ON = [[FAN_ON1, FAN_OFF1], [SWITCH2, OFF2]];
const fanOn = t => FAN_ON.some(([a, b]) => t >= a && t < b) ? 1 : 0;
const fanAng = t => FANANG * E.io(seg(t, TILT0, TILT1));
const SPINTAB = (() => { const n = Math.ceil(T_END * 120) + 2, a = new Float64Array(n); let s = 0, v = 0; for (let i = 0; i < n; i++) { const t = i / 120; v += ((fanOn(t) ? 28 : 0) - v) * (fanOn(t) ? 0.04 : 0.02); s += v / 120; a[i] = s; } return a; })();
const fanSpin = t => SPINTAB[clamp(Math.round(t * 120), 0, SPINTAB.length - 1)];
const windA = t => { let a = 0; for (const [on, off] of FAN_ON) a = Math.max(a, seg(t, on, on + 0.3) * (1 - seg(t, off, off + 0.4))); return a; };

// ------------------------------- camera --------------------------------------------------------
const SH = shots([
  { t: 0, on: ['pip'], props: ['ball'], size: 0.2, follow: 0.6, lead: 0.15, at: [0.45, 0.6] },
  { t: J1.apex - 0.55, on: ['pip', 'grim'], props: ['ball'], size: 'medium', ease: 0.45, follow: 0.3 },
  { t: BONK1 - 0.15, on: ['pip'], size: 'close', at: [0.5, 0.62] },
  { t: BONK1 + 0.9, on: ['pip', 'grim'], size: 'medium', ease: 0.6 },
  { t: FAKE + 0.3, on: ['pip', 'grim'], pts: () => [[HX0, RIMY, 120]], size: 'medium', ease: 0.6, follow: 0.25 },
  { t: GONE + 0.35, on: ['pip'], props: ['ball'], size: 'medium', ease: 0.5, follow: 0.4 },
  { t: IDEA + 0.6, on: ['pip'], props: ['tramp'], size: 'medium', ease: 0.6, follow: 0.4 },
  { t: PUSH1 + 0.2, on: ['pip'], pts: () => [[HX0, RIMY, 140]], size: 'medium', ease: 0.6, follow: 0.3 },
  { t: TILT0 - 0.1, on: ['grim'], pts: () => [[FANX, LANE - 330, 200]], size: 'medium', ease: 0.5 },
  { t: B3T0 - 0.6, on: ['pip'], props: ['ball'], pts: () => [[HX0, RIMY, 120]], size: 'medium', ease: 0.4, follow: 0.5 },
  { t: FAN_ON1 - 0.3, on: ['grim'], pts: () => [[FANX, LANE - 300, 160]], size: 'close', at: [0.5, 0.6] },
  { t: BLOW0 + 0.05, on: ['pip'], size: 'medium', follow: 0.7, ease: 0.25 },
  { t: BLOW1 + 0.3, on: ['grim'], props: ['ball'], size: 'medium', follow: 0.3 },
  { t: GB3 - 0.2, on: ['grim'], pts: () => [[HX0, GM.ceil, 140]], size: 'medium', ease: 0.35, follow: 0.4 },
  { t: WEDGE1 + 0.3, on: ['grim', 'pip'], size: 'medium', ease: 0.6 },
  { t: LOOK2 + 0.6, on: ['pip'], size: 'medium', ease: 0.5, follow: 0.5 },
  { t: TOSS - 0.3, on: ['pip'], props: ['ball'], pts: () => [[FANX, LANE - 330, 160]], size: 'medium', ease: 0.4, follow: 0.4 },
  { t: FL0 + 0.5, on: ['grim'], props: ['ball'], size: 'close', ease: 0.8, at: [0.5, 0.55] },
  { t: OFF2 - 0.55, on: ['pip'], pts: () => [[FANX, LANE - 200, 120]], size: 'close', at: [0.5, 0.6] },
  { t: OFF2 + 0.12, on: ['grim'], props: ['ball'], size: 'close', at: [0.5, 0.5] },
  { t: THROUGH - 0.05, on: ['grim'], props: ['ball'], pts: () => [[HX0, MAT, 150]], size: 'medium', ease: 0.3, follow: 0.4 },
  { t: WEDGE2 + 0.1, on: [], props: ['ball'], size: 'medium', ease: 0.4, follow: 0.6 },
  { t: CATCH7 - 0.1, on: ['pip'], props: ['ball'], size: 'close', ease: 0.4, at: [0.5, 0.6] },
  { t: NOLOOK + 0.3, pts: () => [[HX0, WEDGE_FEET - GR, 170]], size: 'close', at: [0.5, 0.55] },
], { end: T_END });
const CUTS = SH.cuts;
const cam = smoothCam(SH.cam, CUTS, { end: T_END, maxPx: 90 });   // smoothCam: rate-limited camera

// ------------------------------- music / QA -------------------------------------------------------
const MUSIC = [
  { t0: 0, t1: SWAT - 0.05, style: 'chase' }, { t0: SWAT + 0.3, t1: FAKE - 0.2, style: 'sneaky' },
  { t0: FAKE, t1: GONE + 0.4, style: 'frantic' }, { t0: IDEA + 0.3, t1: B3T0 - 0.1, style: 'build' },
  { t0: BLOW0 + 0.3, t1: GB3 - 0.3, style: 'chase' }, { t0: WEDGE1 + 0.3, t1: FL0 + 0.3, style: 'sneaky' },
  { t0: FL0 + 0.3, t1: OFF2 - 0.05, style: 'tension' }, { t0: SWISH1 + 0.1, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [{ name: 'tramp', y: MAT, x0: HX0 - 160, x1: HX0 + 160, t0: PUSH1 }], ignore: [
  { check: 'floating', who: 'grim', t0: WEDGE1 - 0.6, t1: T_END }, { check: 'floating', who: 'pip', t0: B3T0, t1: BLOW1 },
  { check: 'floating', who: 'pip', t0: PUSH1, t1: BLOW0 }, { check: 'floating', who: 'grim', t0: GCATCH - 0.5, t1: WEDGE1 }, { check: 'prop-floating', who: 'ball', t0: PUSH0 - 1.2, t1: PUSH1 + 1.5 },
] };

// ------------------------------- drawing --------------------------------------------------------
function inHoopLayer(t) { return t > WEDGE1 - 0.3; }
function ballInHoop(t) { return (t > THROUGH - 0.1 && t < THROUGH + 0.6) || (t > SWISH2 - 0.35 && t < SWISH2 + 0.25); }
function drawScene(t) {
  NOW = t; const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  applyCam(c, t);
  gmBack(t, c); gmFloor(c); gmRug(1500, 1500, c);
  const hx = hoopX(t), held = t > YANK - 0.05 && t < LETGO;
  hpRail();
  const sw = Math.max(seg(t, SWISH1 - 0.05, SWISH1) * (1 - seg(t, SWISH1, SWISH1 + 0.9)), seg(t, SWISH2 - 0.05, SWISH2) * (1 - seg(t, SWISH2, SWISH2 + 0.9)));
  hpBoard(hx, t, { pull: held ? 1 : 0, end: held ? handWorld('grim', t, 1) : null, wob: t > LETGO && t < LETGO + 0.8 ? 1 - seg(t, LETGO, LETGO + 0.8) : 0, sway: t > LETGO && t < LETGO + 1.2 ? Math.sin((t - LETGO) * 12) * (1 - seg(t, LETGO, LETGO + 1.2)) : 0 });
  const p = evalChar('pip', t), g = evalChar('grim', t);
  const tr = propState('tramp', t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.22);
  // fan + trampoline (behind the characters)
  hpFan(FANX, LANE, fanAng(t), fanSpin(t), fanOn(t), 1);
  hpTramp(tr.x, LANE, trampComp(t), t);
  hpRimBack(hx);
  if (inHoopLayer(t)) drawActor('grim', t, g);
  if (ballInHoop(t)) drawProps(t, ['ball']);
  const stretch = (t > WEDGE1 - 0.05 && t < THROUGH) || t > WEDGE2 - 0.05 ? 0.6 : t > THROUGH && t < THROUGH + 0.25 ? 1 - seg(t, THROUGH, THROUGH + 0.25) : 0;
  hpNet(hx, t, { sw: Math.max(sw, t > LETGO && t < LETGO + 1 ? 1 - seg(t, LETGO, LETGO + 1) : 0), stretch });
  hpRimFront(hx);
  if (!inHoopLayer(t)) drawActor('grim', t, g);
  drawActor('pip', t, p);
  if (!ballInHoop(t)) drawProps(t, ['ball'], { shadow: LANE });
  hpWind(FANX, LANE, fanAng(t), t, windA(t));
  // fx
  for (const T of [P, G]) for (const e of T.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && Math.abs(e.y - LANE) < 3) dust(e.x, LANE, e.t, t, 5, 46);
  if (t > CEILT && t < CEILT + 1.6) for (let i = 0; i < 4; i++) { const a = t * 6 + i * 1.57; star(g.x + Math.cos(a) * 100, g.y - 2 * GR - 20 + Math.sin(a) * 30, 16, '#ffe24a', 3, t * 4); }
  if (t > SWISH1 && t < SWISH1 + 0.6) { const k = seg(t, SWISH1, SWISH1 + 0.6); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; withAlpha(1 - k, () => star(hx + Math.cos(a) * 200 * E.o(k), RIMY + 60 + Math.sin(a) * 120 * E.o(k), 18, GM_BALL[i % 7], 3, a)); } }
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.12);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ T_END: +T_END.toFixed(2), SWAT: +SWAT.toFixed(2), BONK1: +BONK1.toFixed(2), GONE: +GONE.toFixed(2), CATCH2T: +CATCH2T.toFixed(2), PUSH1: +PUSH1.toFixed(2), B3T0: +B3T0.toFixed(2), BLOW0: +BLOW0.toFixed(2), GCATCH: +GCATCH.toFixed(2), CEILT: +CEILT.toFixed(2), WEDGE1: +WEDGE1.toFixed(2), TOSS: +TOSS.toFixed(2), OFF2: +OFF2.toFixed(2), SWISH1: +SWISH1.toFixed(2), WEDGE2: +WEDGE2.toFixed(2), CLONK: +CLONK.toFixed(2), Pend: +P.t.toFixed(2), Gend: +G.t.toFixed(2) }));
window.ready = true;
