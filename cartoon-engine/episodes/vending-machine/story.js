'use strict';
// ===========================================================================
//  Episode 17 — GRIM VS THE VENDING MACHINE (neon arcade). Pip's donut hangs on the edge of a vending-machine coil.
//  Curiosity line through the whole episode: "will the donut fall?" It teeters again and again (coil stop, taps,
//  Grim's pounding, the tilt, the rebound, Grim's own coin, a kick, Grim's fall, Pip's taps) and drops only at 27.6 s.
//  Grim hip-bumps Pip away, pounds the glass, tilts the machine (it rebounds onto him), steals Pip's coin, then
//  squeezes in through the flap and climbs the empty column to grab the donut. Pip finds a coin and presses
//  Grim's own coil: Grim tumbles to the bin; the donut lands on the edge again. A tiny hip bump drops it on
//  Grim's head and out into Pip's arms. Tag: a coin from the return hits Grim's forehead, a soda can sprays him.
//  Look: 2D characters on a 2.5D arcade (perspective ceiling and carpet, the machine has a side depth face).
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;
const T_END = 36.4; window.T_TOTAL = T_END;
const LANE = AC.lane, MX = 1500;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const L2W = (lx, ly) => [MX + lx, LANE + ly], W2L = (x, y) => [x - MX, y - LANE];

// ------------------------------- beats -------------------------------------------
const STOP = 0.55, TAPS = [1.65, 2.05], INS1 = 3.25, BUMP = 5.9, POUND = [6.5, 7.0, 7.5];
const TILT = [8.6, 10.0], LETGO = 10.2, SLAM = 10.65, COINOUT = 10.7, GRAB1 = 12.6, INS2 = 13.85, PRESS1 = 14.3, KICK = 15.75;
const DIVE = [16.8, 17.3], GRABD = 19.6, PICK2 = 20.8, INS3 = 22.22, PRESS2 = 22.7, FALL = 23.55, BIN = 24.55, FACE = 24.95;
const PTAPS = [25.8, 26.4], HIPB = 27.55, DROP = 27.6, HEAD = 27.95, CATCH = 28.55, BITES = [29.25, 29.85, 34.75];
const COINB = [31.0, 31.25], CAN = [32.0, 32.25], SPRAY = [32.45, 33.7], SPRAY2 = [35.45, 36.4];

// ------------------------------- machine state ---------------------------------------
function mTilt(t) {
  if (t < TILT[0]) return 0;
  if (t < TILT[1]) return -0.3 * E.io(seg(t, TILT[0], TILT[1]));
  if (t < LETGO) return -0.3 + 0.012 * Math.sin(t * 30);
  if (t < SLAM) { const k = seg(t, LETGO, SLAM); return lerp(-0.3, 0.14, k * k); }
  if (t < 11.0) return lerp(0.14, -0.04, E.o(seg(t, SLAM, 11.0)));
  if (t < 11.5) return lerp(-0.04, 0, E.io(seg(t, 11.0, 11.5)));
  return 0;
}
const JOLTS = [[TAPS[0], 3], [TAPS[1], 3], [POUND[0], 12], [POUND[1], 14], [POUND[2], 18], [SLAM, 26], [KICK, 16], [16.9, 8], [FALL + 0.2, 6], [BIN, 12], [PTAPS[0], 4], [PTAPS[1], 5], [HIPB, 14], [COINB[0], 6], [CAN[0], 10]];
function mShake(t) { let s = 0; for (const [t0, a] of JOLTS) if (t > t0 && t < t0 + 0.35) s += a * (1 - (t - t0) / 0.35); if (t > 8.7 && t < LETGO) s += 3; return s; }
const flapOpen = t => (t > 16.6 && t < 17.45 ? Math.sin(Math.PI * seg(t, 16.6, 17.45)) : 0) + (t > FACE - 0.2 ? 0.9 * E.back(seg(t, FACE - 0.2, FACE + 0.1)) : 0);
const btnLit = t => (t > PRESS1 && t < PRESS1 + 0.35 ? 1 : t > PRESS2 && t < PRESS2 + 0.35 ? 0 : -1);
const vending = t => (t < STOP) || (t > PRESS1 + 0.1 && t < 15.0) || (t > PRESS2 + 0.1 && t < 23.4);

// ------------------------------- snacks ------------------------------------------------
const SN = [   // r,c, kind, colour, drop time (col 0 is knocked down by Grim's pounding -> becomes his ladder)
  [0, 0, 'chips', '#ff3a3a', POUND[2] + 0.08], [0, 2, 'can', '#3a8aff'],
  [1, 0, 'bar', '#3ac85a', POUND[2]], [1, 1, 'cookie'], [1, 2, 'chips', '#ff8a2a'],
  [2, 0, 'can', '#ff5ab4', POUND[1]], [2, 1, 'candy', '#ffd23a'], [2, 2, 'bar', '#b46aff'],
  [3, 0, 'candy', '#3ae0ff', POUND[0]], [3, 1, 'chips', '#b46aff'],
];
const BIN_Y = -55;
const SN_BIN = { 0: [-110, 0.25], 2: [-160, -0.2], 5: [-40, 0.3], 8: [-200, 0] };
function snackLocal(i, t) {
  const [r, c, kind, col, td] = SN[i], x0 = VM.cols[c], y0 = VM.rows[r];
  if (td == null || t < td) return { x: x0, y: y0, rot: 0 };
  const [bx, br] = SN_BIN[i], d = 0.32 + r * 0.04, k = seg(t, td, td + d);
  if (k < 1) return { x: lerp(x0, bx, k), y: lerp(y0, BIN_Y, k * k), rot: br * k * 3 };
  return { x: bx, y: BIN_Y, rot: br };
}
const coilRot = (r, c, t) => r === 0 && c === 1 ? -TAU * seg(t, 0, STOP) - TAU * 0.5 * seg(t, PRESS1 + 0.15, 15.0)
  : r === 0 && c === 0 ? -TAU * 0.7 * seg(t, PRESS2 + 0.1, 23.4) : 0;

// ------------------------------- donut -------------------------------------------------
const DS = 0.9, DR = 54 * DS;
const TEETER = [[STOP, 0.45, 1.3], [TAPS[0], 0.25, 0.5], [TAPS[1], 0.32, 0.6], [POUND[0], 0.35, 0.5], [POUND[1], 0.42, 0.5], [POUND[2], 0.5, 0.7],
  [11.0, 0.65, 1.2], [15.0, 0.75, 1.2], [KICK, 0.55, 0.8], [24.1, 0.55, 1.1], [PTAPS[0] + 0.05, 0.4, 0.6], [PTAPS[1] + 0.05, 0.6, 0.9]];
function teeter(t) { let w = 0; for (const [t0, a, d] of TEETER) if (t > t0 && t < t0 + d) { const k = (t - t0) / d; w += a * Math.sin((t - t0) * 15) * Math.pow(1 - k, 1.4); } return w; }
function donutEdge(t) { if (t < STOP) return -0.4 + 0.7 * E.o(seg(t, 0, STOP)); if (t < 11.0) return 0.3; if (t < PRESS1) return 0.5; return lerp(0.5, 0.78, seg(t, PRESS1 + 0.15, 15.0)); }
function donutOnShelf(c, r, t, e) {   // local centre + rot while resting on a shelf edge
  const a = mTilt(t), tw = teeter(t) + (t > TILT[0] && t < SLAM ? -a * 1.3 + 0.22 * Math.sin(t * 17) * Math.abs(a) / 0.3 : 0);
  const hop = t > SLAM && t < 11.0 ? 70 * Math.sin(Math.PI * seg(t, SLAM, 11.0)) : 0;
  const rot = 0.45 * e + tw, px = VM.cols[c] + 30 * e - (c === 2 ? 48 : 0), py = VM.rows[r] + 26 * Math.max(0, e);
  return { x: px + Math.sin(rot) * DR, y: py - Math.cos(rot) * DR - hop, rot, s: DS * (0.94 + 0.06 * seg(e, -0.4, 0.3)) };
}
let FLY0 = null;
function grimInHand(t) {   // world point of Grim's front hand while he is drawn scaled inside the glass
  const g = evalChar('grim', t), h = handWorld('grim', t, 1, g), k = grimScale(t); return [g.x + (h[0] - g.x) * k, g.y + (h[1] - g.y) * k];
}
function donutWhere(t) { return t < GRABD ? 'shelf' : t < FALL ? 'grim' : t < 24.1 ? 'fly' : t < DROP ? 'shelf3' : t < HEAD ? 'fall' : t < CATCH ? 'out' : 'pip'; }
function donutLocal(t) {
  const w = donutWhere(t);
  if (w === 'shelf') return donutOnShelf(1, 0, t, donutEdge(t));
  if (w === 'fly') { if (!FLY0) FLY0 = W2L(...grimInHand(FALL)); const to = donutOnShelf(2, 3, 24.1, 0.7); const a = arc(t, FALL, 24.1, FLY0[0], FLY0[1], to.x, to.y, 200); return { x: a.x, y: a.y, rot: a.k * 8, s: DS }; }
  if (w === 'shelf3') return donutOnShelf(2, 3, t, 0.7);
  if (w === 'fall') { const s0 = donutOnShelf(2, 3, DROP, 0.7), k = seg(t, DROP, HEAD); return { x: lerp(s0.x, -60, k), y: lerp(s0.y, -190, k * k), rot: s0.rot + k * 4, s: DS }; }
  return null;
}
function donutOutWorld(t) {
  const p = evalChar('pip', CATCH), to = [p.x - 0.7 * PR, p.y - PR + 8], fr = L2W(-60, -190);
  return arc(t, HEAD, CATCH, fr[0], fr[1], to[0], to[1], 170);
}
const bitesAt = t => BITES.filter(b => t > b + 0.12).length;

// ------------------------------- coins --------------------------------------------------
const RET = L2W(VM.ret[0], VM.ret[1] - 6), SLOT = L2W(VM.slot[0], VM.slot[1]), CY = LANE - 24;
function coin1(t) {   // Pip's first coin: rejected, rolls under the machine, shot out by the slam
  if (t < INS1 + 0.2) return null;
  if (t < 3.5) return { x: RET[0], y: lerp(SLOT[1], RET[1], seg(t, INS1 + 0.2, 3.5)), spin: t * 20, hidden: true };
  if (t < 3.8) { const a = arc(t, 3.5, 3.8, RET[0], RET[1], 1650, CY, 60); return { x: a.x, y: a.y, spin: t * 20 }; }
  if (t < 4.2) return { x: lerp(1650, 1560, E.o(seg(t, 3.8, 4.2))), y: CY, spin: t * 14, under: true };
  if (t < COINOUT) return { x: 1560, y: CY + 4, spin: Math.PI / 2 - 0.15, under: true };
  if (t < 11.15) { const a = arc(t, COINOUT, 11.15, 1560, CY, 1300, CY, 230); return { x: a.x, y: a.y, spin: t * 25 }; }
  if (t < 11.6) return { x: lerp(1300, 1268, E.o(seg(t, 11.15, 11.6))), y: CY, spin: t * 30 * (1 - seg(t, 11.15, 11.6)) };
  if (t < GRAB1) return { x: 1268, y: CY, spin: 0.2 * Math.sin(t * 9) };
  return null;   // in Grim's hand, then in the slot
}
function coin2(t) {   // jolted out of the return as Grim squeezes in; Pip uses it
  if (t < 16.95 || t > PICK2) return null;
  if (t < 17.25) { const a = arc(t, 16.95, 17.25, RET[0], RET[1], 1640, CY, 80); return { x: a.x, y: a.y, spin: t * 20 }; }
  if (t < 17.9) return { x: lerp(1640, 1262, E.o(seg(t, 17.25, 17.9))), y: CY, spin: t * 18 * (1 - seg(t, 17.25, 17.9)) };
  return { x: 1262, y: CY, spin: 0.15 * Math.sin(t * 7) };
}
function coin3(t) {   // the tag: shot out of the return onto Grim's forehead
  if (t < COINB[0]) return null;
  const head = L2W(-62, -120);
  if (t < COINB[1]) { const k = seg(t, COINB[0], COINB[1]); return { x: lerp(RET[0], head[0], k), y: lerp(RET[1], head[1], k) - 40 * Math.sin(Math.PI * k), spin: t * 30 }; }
  if (t < 31.7) { const a = arc(t, COINB[1], 31.7, head[0], head[1], 1720, CY, 90); return { x: a.x, y: a.y, spin: t * 25 }; }
  return { x: lerp(1720, 1780, E.o(seg(t, 31.7, 32.1))), y: CY, spin: 0.1 };
}

// ------------------------------- Pip -----------------------------------------------------
const P = track('pip', 1430, LANE, { expr: 'excited' }).face(1).look([1430, 700]);
P.at(2.5).hopTo(1610, { n: 1, h: 60, d: 0.4 });
P.at(3.0).path(0.5, t => { const k = seg(t, 3.0, 3.5); return { x: 1610, y: LANE - 150 * Math.sin(Math.PI * k), air: k > 0.02 && k < 0.98 }; });
P.at(4.3).hopTo(1430, { n: 2, h: 50, d: 0.5 });
P.at(BUMP).knockback(-360, { h: 120, d: 0.55, bounces: 1 });
P.at(9.05).run(640, { d: 0.55 });
P.at(11.6).run(1180, { d: 0.6, antic: false });
P.at(21.35).hopTo(1610, { n: 2, h: 60, d: 0.55 });
P.at(21.98).path(0.5, t => { const k = seg(t, 21.98, 22.48); return { x: 1610, y: LANE - 150 * Math.sin(Math.PI * k), air: k > 0.02 && k < 0.98 }; });
P.at(24.7).hopTo(1700, { n: 1, h: 50, d: 0.35 }).face(-1);
P.at(HIPB - 0.2).path(0.45, t => { const k = seg(t, HIPB - 0.2, HIPB + 0.25); return { x: 1700 - 45 * Math.sin(Math.PI * k), y: LANE, rot: 0.25 * Math.sin(Math.PI * k), noLean: true }; });
P.at(30.35).hopTo(1860, { n: 2, h: 70, d: 0.6, face: false });
P.at(32.55).hopTo(1890, { n: 3, h: 90, d: 0.9, face: false });
P.at(33.6).hopTo(1860, { n: 3, h: 110, d: 0.95, face: false });
P.at(35.25).path(0.6, t => { const k = seg(t, 35.25, 35.85); return { x: 1860, y: LANE - 190 * Math.sin(Math.PI * k), rot: -TAU * E.io(k), air: k > 0.02 && k < 0.98 }; });
P.at(35.95).hopTo(1860, { n: 1, h: 70, d: 0.35, antic: false, face: false });
// hold: a coin or the donut
function pipHold(hp) {
  if (NOW < INS1 || (NOW > PICK2 && NOW < INS3)) { acCoin(hp[1][0], hp[1][1] - 6, 0.9, NOW * 3); return; }
  if (NOW >= CATCH) { const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2 - 8; acDonut(x, y, 0.8, -0.3 + 0.05 * Math.sin(NOW * 4), bitesAt(NOW)); }
}
const HUP = [[0.25, -0.5], [0.9, -1.35]], HTAP = [[-0.3, -1.3], [0.3, -1.35]], HOLD = [[-1.0, -0.05], [-0.4, 0.1]], HBITE = [[-0.55, -0.25], [-0.1, -0.2]];
AT(P, 0, p => p.hands(HTAP, 0.01).set({ hold: pipHold }));
AT(P, 0.35, p => p.vo('gasp', { pitch: 1.2 }));
AT(P, STOP + 0.1, p => p.expr('shock').impact(0.15));
AT(P, 1.15, p => p.expr('touched').vo('aww', { pitch: 1.1 }));
for (const tt of TAPS) AT(P, tt - 0.12, p => p.hands([[-0.25, -1.1], [0.35, -1.0]], 0.06).hands(HTAP, 0.06, 0.12));
AT(P, 2.3, p => p.hands([[-0.6, 0.2], [0.9, -0.6]], 0.15).expr('determined').look([SLOT[0], SLOT[1]]));
AT(P, 3.0, p => p.hands(HUP, 0.12));
AT(P, INS1, p => p.impact(0.1).expr('happy'));
AT(P, 3.55, p => p.hands(null, 0.2).expr('shock').look([RET[0], RET[1]]));
AT(P, 3.85, p => p.look([1550, LANE]).expr('sad').vo('aww', { pitch: 0.8 }));
AT(P, 4.9, p => p.hands(HTAP, 0.2).expr('touched').look([1430, 700]));
AT(P, 5.6, p => p.expr('shock').look([1700, LANE - 150]).hands(null, 0.1));
AT(P, BUMP, p => p.vo('whoa'));
AT(P, 6.55, p => p.set({ dizzy: 1 }).expr('strain'));
AT(P, 7.3, p => p.set({ dizzy: undefined }).expr('angry').look([1560, LANE - 120]).vo('grr', { pitch: 1.2 }));
AT(P, 8.7, p => p.look([1100, 600]).expr('shock'));
AT(P, 9.0, p => p.expr('scared').vo('scream', { d: 0.5, pitch: 1.3 }).hands([[-0.45, -0.75], [0.45, -0.75]], 0.12));
AT(P, 9.7, p => p.face(1).look([1200, 700]));
AT(P, SLAM + 0.05, p => p.hands(null, 0.25).expr('shock'));
AT(P, 11.25, p => p.look([1290, LANE]).expr('excited').vo('huh', { pitch: 1.2 }));
AT(P, 12.15, p => p.hands([[0.3, 0.5], [1.0, 0.75]], 0.12).expr('determined'));
AT(P, GRAB1, p => p.expr('shock').hands(null, 0.15).look([1330, LANE - 150]));
AT(P, 13.0, p => p.expr('angry').vo('hmph'));
AT(P, 13.8, p => p.look([1640, LANE - 300]).expr('scared'));
AT(P, 15.1, p => p.look([1430, 700]).expr('shock').vo('gasp'));
AT(P, 15.9, p => p.expr('happy').vo('giggle', { n: 3 }));
AT(P, 16.9, p => p.expr('confused').look([1430, LANE - 120]));
AT(P, 17.7, p => p.look([1310, 1200]).expr('shock'));
AT(P, 18.9, p => p.look([1310, 760]).expr('scared'));
AT(P, GRABD + 0.1, p => p.expr('sad').vo('aww', { pitch: 0.9 }));
AT(P, 20.5, p => p.look([1262, LANE]).expr('confused'));
AT(P, 20.65, p => p.hands([[0.3, 0.5], [1.0, 0.75]], 0.12));
AT(P, PICK2, p => p.hands([[-0.4, 0.1], [0.75, -0.25]], 0.15).expr('evil').vo('giggle', { n: 3 }).look([1310, 760]));
AT(P, 21.98, p => p.hands(HUP, 0.12).look([SLOT[0], SLOT[1]]).expr('determined'));
AT(P, INS3, p => p.impact(0.1));
AT(P, 22.5, p => p.hands([[-0.3, 0.2], [0.55, -1.25]], 0.12).look([1650, 1330]));
AT(P, PRESS2, p => p.impact(0.1).expr('evil'));
AT(P, 22.95, p => p.hands(null, 0.2).look([1310, 760]));
AT(P, FALL, p => p.expr('laugh').vo('laugh', { n: 5 }));
AT(P, 24.25, p => p.expr('shock').look([1550, 1290]));
AT(P, 25.2, p => p.expr('touched').look([1550, 1290]));
for (const tt of PTAPS) AT(P, tt - 0.12, p => p.hands([[-0.75, -1.25], [-0.2, -0.6]], 0.06).hands([[-0.55, -1.05], [-0.1, -0.5]], 0.06, 0.12));
AT(P, PTAPS[1] + 0.3, p => p.hands(null, 0.2).expr('confused').vo('huh'));
AT(P, 27.0, p => p.expr('evil').look([1430, 1480]));
AT(P, HIPB, p => p.impact(0.2));
AT(P, DROP + 0.05, p => p.expr('shock').look([1550, 1340]));
AT(P, HEAD + 0.05, p => p.expr('excited').hands(HOLD, 0.2).look([1450, 1450]));
AT(P, CATCH, p => p.expr('joy').impact(0.2).vo('yay'));
for (const b of BITES) AT(P, b - 0.25, p => p.hands(HBITE, 0.12).hands(HOLD, 0.2, 0.3).expr('happy'));
AT(P, 30.0, p => p.expr('joy').vo('hum', { pitch: 1.2 }));
AT(P, 30.3, p => p.look([1430, 1470]));
AT(P, COINB[1] + 0.05, p => p.expr('shock'));
AT(P, 31.5, p => p.expr('laugh').vo('giggle', { n: 4 }));
AT(P, SPRAY[0] + 0.2, p => p.expr('laugh').vo('laugh', { n: 7 }));
AT(P, 34.3, p => p.expr('joy').look([1430, 1470]).hands([[-0.7, -1.3], [0.7, -1.3]], 0.15).hands(HOLD, 0.2, 0.5));
AT(P, 35.25, p => p.expr('joy').vo('yay', { pitch: 1.2 }));
AT(P, 35.9, p => p.expr('laugh').look([1430, 1470]).vo('giggle', { n: 3 }));
P.build();

// ------------------------------- Grim ----------------------------------------------------
function grimScale(t) { return t < DIVE[0] ? 1 : t < DIVE[1] ? lerp(0.9, 0.6, seg(t, DIVE[0], DIVE[1])) : t < BIN ? 0.6 : 0.75; }
function grimMode(t) { return t < DIVE[0] ? 'out' : t < DIVE[1] ? 'dive' : t < BIN ? 'inside' : 'face'; }
const IN_X = 1310, IN_ROW = r => LANE + VM.rows[r];
function grimInside(t) {
  if (t < 17.65) { const a = arc(t, DIVE[1], 17.65, 1430, 1555, IN_X, IN_ROW(3), 260); return { x: a.x, y: a.y, air: true }; }
  if (t < 17.9) return { x: IN_X, y: IN_ROW(3) };
  if (t < 18.25) { const a = arc(t, 17.9, 18.25, IN_X, IN_ROW(3), IN_X, IN_ROW(2), 260); return { x: a.x, y: a.y, air: true }; }
  if (t < 18.45) return { x: IN_X, y: IN_ROW(2) };
  if (t < 18.8) { const a = arc(t, 18.45, 18.8, IN_X, IN_ROW(2), IN_X, IN_ROW(1), 260); return { x: a.x, y: a.y, air: true }; }
  if (t < 19.0) return { x: IN_X, y: IN_ROW(1) };
  if (t < 19.35) { const a = arc(t, 19.0, 19.35, IN_X, IN_ROW(1), IN_X, IN_ROW(0), 260); return { x: a.x, y: a.y, air: true }; }
  if (t < 22.85) return { x: IN_X, y: IN_ROW(0) };
  if (t < FALL) { const k = seg(t, 22.85, FALL); return { x: IN_X + 22 * E.o(k), y: IN_ROW(0), rot: 0.5 * Math.sin((t - 22.85) * 16) * (0.4 + 0.6 * k), noLean: true }; }
  // tumble down the front of the shelves, bonking each lip
  const K = [[FALL, IN_ROW(0)], [23.78, IN_ROW(1)], [24.03, IN_ROW(2)], [24.28, IN_ROW(3)], [BIN, 1555]];
  for (let i = 0; i < 4; i++) if (t < K[i + 1][0]) { const k = seg(t, K[i][0], K[i + 1][0]); return { x: lerp(IN_X + 22, 1430, seg(t, FALL, BIN)), y: lerp(K[i][1], K[i + 1][1], k * k) - 40 * Math.sin(Math.PI * Math.min(1, k * 2)) * (i > 0 ? 1 : 0), rot: (t - FALL) * 9, air: true }; }
  return { x: 1430, y: 1555 };
}
const G = track('grim', 2800, LANE, { expr: 'happy' }).face(-1);
G.at(4.3).run(1950, { d: 0.6 });
G.at(5.4).hopTo(1560, { n: 1, h: 80, d: 0.42 });
G.at(8.0).walkTo(1880, { d: 0.5 }).face(-1);
G.at(SLAM).knockback(320, { h: 120, d: 0.6, bounces: 1 });
G.at(11.6).jumpTo(1330, LANE, { h: 240 });
G.at(13.05).hopTo(1640, { n: 1, h: 50, d: 0.4 }).face(1);
G.at(13.6).path(0.5, t => { const k = seg(t, 13.6, 14.1); return { x: 1640, y: LANE - 140 * Math.sin(Math.PI * k), air: k > 0.02 && k < 0.98 }; });
G.at(KICK - 0.15).path(0.4, t => { const k = seg(t, KICK - 0.15, KICK + 0.25); return { x: 1640 + 30 * Math.sin(Math.PI * k), y: LANE, rot: -0.3 * Math.sin(Math.PI * k), noLean: true }; });
G.at(16.1).walkTo(1430, { d: 0.4 });
G.at(16.5).path(0.3, t => { const k = seg(t, 16.5, 16.8); return { x: 1430, y: LANE, sx: 1 + 0.18 * k, sy: 1 - 0.22 * k, noLean: true }; });
G.at(DIVE[0]).path(DIVE[1] - DIVE[0], t => { const k = seg(t, DIVE[0], DIVE[1]); return { x: 1430, y: lerp(LANE, 1555, k), rot: -0.3 * Math.sin(Math.PI * k), air: true }; });
G.path(T_END + 0.5 - DIVE[1], grimInside);
// hold: the stolen coin, then the donut (drawn larger: Grim is drawn at 0.6 inside the machine)
function grimHold(hp) {
  if (NOW > GRAB1 && NOW < INS2) acCoin(hp[1][0], hp[1][1] - 6, 0.9, NOW * 3);
  if (NOW > GRABD && NOW < FALL) acDonut(hp[1][0] + 30, hp[1][1] - 20, DS / 0.6, 0.2 * Math.sin(NOW * 3));
}
AT(G, 0, g => g.set({ hold: grimHold }));
AT(G, 4.95, g => g.look([1430, 700]).expr('excited'));
AT(G, 5.15, g => g.expr('evil').vo('giggle', { n: 3 }));
AT(G, BUMP - 0.1, g => g.hands([[-1.1, 0.1], [0.6, 0.2]], 0.08).impact(0.25).cue('bonk', 0.5, 1.2));
AT(G, 6.2, g => g.hands([[-0.6, -1.35], [0.2, -1.4]], 0.15).look([1430, 700]).expr('determined'));
for (const pt of POUND) AT(G, pt - 0.15, g => g.hands([[-0.6, -1.7], [0.2, -1.75]], 0.08).hands([[-0.6, -1.3], [0.2, -1.35]], 0.06, 0.15).impact(0.1).vo('strain', { d: 0.2, pitch: 1.1 }));
AT(G, 7.75, g => g.hands(null, 0.2).expr('angry').set({ steam: 1 }).vo('grr', { d: 0.5 }));
AT(G, 8.3, g => g.set({ steam: undefined }));
AT(G, 8.5, g => g.hands([[-1.05, -0.9], [-0.95, -0.3]], 0.12).expr('strain').vo('strain', { d: 1.4 }).look([1400, 600]));
AT(G, 9.9, g => g.expr('laugh').vo('laugh', { n: 4 }));
AT(G, LETGO, g => g.hands([[-0.5, -1.3], [0.5, -1.3]], 0.1));
AT(G, LETGO + 0.15, g => g.expr('shock').vo('uhoh').look([1700, 700]));
AT(G, SLAM, g => g.vo('oof').hands([[-1.2, -0.9], [1.2, -0.9]], 0.06));
AT(G, 11.3, g => g.hands(null, 0.2).set({ dizzy: 1 }).expr('strain'));
AT(G, 11.5, g => g.set({ dizzy: undefined }).expr('excited').look([1268, LANE]));
AT(G, GRAB1 - 0.15, g => g.hands([[-1.1, 0.55], [-0.5, 0.75]], 0.1));
AT(G, GRAB1, g => g.hands([[-0.3, 0.2], [0.75, -0.3]], 0.15).expr('tongue').cue('raspberry', 0.6).look([1180, LANE - 100]));
AT(G, 13.0, g => g.expr('evil'));
AT(G, 13.6, g => g.hands([[0.25, -0.5], [0.6, -1.45]], 0.12).look([SLOT[0], SLOT[1]]));
AT(G, 14.1, g => g.hands([[-0.3, 0.2], [0.55, -1.25]], 0.12).look([1690, 1330]));
AT(G, PRESS1, g => g.impact(0.1).expr('excited'));
AT(G, 14.5, g => g.hands(null, 0.2).look([1430, 700]).vo('laugh', { n: 3 }));
AT(G, 15.1, g => g.expr('shock'));
AT(G, 15.35, g => g.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.4 }));
AT(G, KICK, g => g.impact(0.2).vo('oof', { pitch: 1.1 }));
AT(G, 16.0, g => g.set({ steam: undefined }).expr('evil').look([1430, 1480]));
AT(G, 16.5, g => g.hands([[-0.9, 0.3], [0.9, 0.3]], 0.15).vo('strain', { d: 0.5 }));
AT(G, DIVE[1], g => g.hands([[-0.9, -0.6], [0.9, -0.6]], 0.1).expr('determined').look([1310, 700]));
AT(G, 19.35, g => g.face(1).look([1430, 700]).expr('excited').hands(null, 0.15));
AT(G, GRABD - 0.15, g => g.hands([[-0.3, 0.1], [1.1, -0.3]], 0.12));
AT(G, GRABD, g => g.hands([[-0.3, 0.1], [0.8, -0.4]], 0.15).impact(0.15).expr('laugh').vo('laugh', { n: 4 }));
AT(G, 20.3, g => g.face(-1).expr('tongue').cue('raspberry', 0.7).look([1180, 1400]));
AT(G, 21.0, g => g.expr('evil').face(1).vo('hum', { pitch: 0.8 }));
AT(G, 22.85, g => g.expr('shock').vo('uhoh').look([1310, 760]));
AT(G, 23.05, g => g.expr('scared').hands([[-1.1, -1.0], [1.1, -1.1]], 0.08).vo('whoa'));
AT(G, FALL, g => g.vo('scream', { d: 0.9 }));
AT(G, BIN + 0.05, g => g.hands(null, 0.2).set({ dizzy: 1 }).expr('strain'));
AT(G, FACE, g => g.set({ dizzy: undefined }).expr('angry').look([1700, 1300]).vo('grr', { d: 0.4 }));
AT(G, 26.0, g => g.expr('evil').vo('giggle', { n: 2 }));
AT(G, DROP, g => g.expr('shock').look([1550, 1340]));
AT(G, HEAD, g => g.impact(0.3).set({ dizzy: 1 }).expr('strain'));
AT(G, 29.0, g => g.set({ dizzy: undefined }).expr('sad').look([1700, 1380]));
AT(G, 29.9, g => g.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.5 }));
AT(G, 30.6, g => g.set({ steam: undefined }).expr('confused').look([RET[0], RET[1]]));
AT(G, COINB[1], g => g.impact(0.25).expr('shock').vo('oof'));
AT(G, 31.6, g => g.expr('angry'));
AT(G, CAN[1], g => g.impact(0.3).expr('strain').vo('oof', { pitch: 0.9 }));
AT(G, SPRAY[0], g => g.expr('shock').vo('scream', { d: 0.6, pitch: 1.1 }).set({ wet: 1 }));
AT(G, 34.0, g => g.expr('sad').look([1960, 1350]).vo('aww', { pitch: 0.7 }));
AT(G, 35.0, g => g.expr('angry').set({ steam: 1 }));
AT(G, SPRAY2[0], g => g.set({ steam: undefined }).expr('shock').impact(0.2).vo('scream', { d: 0.5, pitch: 1.2 }));
G.build();
linkProps();

// ------------------------------- camera ----------------------------------------------------
const DON = t => { const d = donutLocal(t); if (d) return L2W(d.x, d.y); if (donutWhere(t) === 'grim') return grimInHand(t); const p = evalChar('pip', t); return [p.x - 60, p.y - PR]; };
const gIn = r => t => { const g = evalChar('grim', t), k = grimScale(t); return [[g.x, g.y - GR * k, r]]; };
const coinPt = (f, r) => t => { const c = f(t) || f(t - 0.3) || { x: 1268, y: CY }; return [[c.x, c.y, r]]; };
const SHOT = shots([
  { t: 0, pts: t => [[...DON(t), 120]], size: 'close', at: [0.5, 0.42], push: 0.12 },
  { t: 1.0, on: ['pip'], pts: t => [[...DON(t), 70]], size: 0.17, ease: 1.1, at: [0.5, 0.5] },
  { t: 2.4, on: ['pip'], pts: () => [[SLOT[0], SLOT[1], 60]], size: 'close', ease: 0.6, follow: 0.3, at: [0.5, 0.55] },
  { t: 3.6, on: ['pip'], pts: coinPt(coin1, 90), size: 'medium', ease: 0.5, follow: 0.2 },
  { t: 4.35, on: ['grim', 'pip'], size: 'medium', ease: 1.0, follow: 0.35 },
  { t: 6.25, on: ['grim'], pts: t => [[...DON(t), 80]], size: 'medium', ease: 0.7, at: [0.5, 0.5] },
  { t: 8.1, on: ['pip', 'grim'], pts: t => [L2W(0, -1000).concat(60), [...DON(t), 60]], size: 0.095, ease: 0.9 },
  { t: 10.55, on: ['grim'], size: 'medium', follow: 0.2 },
  { t: 11.4, pts: () => [[1268, CY - 120, 300]], size: 'medium' },
  { t: 13.0, on: ['grim'], pts: () => [[SLOT[0], SLOT[1], 80]], size: 'medium', ease: 0.6, follow: 0.3 },
  { t: 14.45, pts: t => [[...DON(t), 110]], size: 'close', at: [0.5, 0.45] },
  { t: 15.3, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 16.05, on: ['grim'], pts: () => [L2W(-70, -120).concat(100)], size: 'medium', ease: 0.6, follow: 0.2 },
  { t: 17.4, pts: () => [[1360, 990, 120]], size: 0.25, ease: 0.7 },
  { t: 19.85, pts: gIn(130), size: 'close', at: [0.5, 0.45] },
  { t: 20.45, on: ['pip'], pts: () => [[1262, CY, 60]], size: 'close', at: [0.5, 0.6] },
  { t: 21.3, on: ['pip'], pts: t => gIn(60)(t), size: 'medium', ease: 0.8, follow: 0.3 },
  { t: 22.8, pts: gIn(140), size: 'close', at: [0.5, 0.45] },
  { t: FALL + 0.1, pts: () => [[1380, 1060, 120]], size: 0.25 },
  { t: 24.6, on: ['pip'], pts: t => [L2W(-70, -110).concat(70), [...DON(t), 60]], size: 'medium', ease: 0.8, at: [0.5, 0.55] },
  { t: 26.9, on: ['pip'], pts: t => [L2W(-70, -110).concat(60), [...DON(t), 60]], size: 'close', ease: 0.6, push: 0.06, at: [0.5, 0.55] },
  { t: CATCH + 0.1, on: ['pip'], size: 'close', ease: 0.5, at: [0.5, 0.6] },
  { t: 30.3, on: ['pip'], pts: () => [L2W(-70, -110).concat(80)], size: 'medium', ease: 0.7, follow: 0.3 },
  { t: COINB[0] - 0.1, pts: () => [L2W(-20, -110).concat(150)], size: 'close', at: [0.5, 0.55] },
  { t: 32.0, on: ['pip'], pts: () => [L2W(-70, -160).concat(140)], size: 0.17, ease: 0.9 },
  { t: 34.3, on: ['pip'], pts: () => [L2W(-70, -110).concat(70)], size: 0.17, ease: 0.8, push: 0.04, at: [0.5, 0.58] },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- sound / music --------------------------------------------
cue(0.0, 'button', 0.5, 1.2); cue(0.05, 'lights_on', 0.4, 1.3); for (let t = 0.05; t < STOP; t += 0.1) cue(t, 'click', 0.3, 1.6);
cue(STOP, 'tink', 0.6, 1.2); cue(STOP + 0.05, 'squeak', 0.4, 1.6); cue(0.8, 'squeak', 0.3, 1.8);
for (const tt of TAPS) { cue(tt, 'tap', 0.7, 1.4); cue(tt + 0.08, 'squeak', 0.25, 1.7); }
cue(2.6, 'coin', 0.4, 1.4); cue(INS1, 'coin', 0.8); cue(INS1 + 0.1, 'beep', 0.4, 0.7); cue(3.5, 'ting', 0.7, 1.1); cue(3.62, 'tink', 0.5, 1.3); cue(3.8, 'tink', 0.4, 1.5); cue(3.9, 'sneak', 0.3, 1.6);
cue(4.3, 'whoosh', 0.4, 1.0); cue(BUMP, 'boing_big', 0.6, 1.1); hitStop(BUMP, 0.05);
for (const pt of POUND) { cue(pt, 'knock', 1.0, 0.8); cue(pt + 0.02, 'rattle', 0.4, 1.0); addShake(pt, 6, 0.25, 0); }
cue(POUND[0] + 0.35, 'thud', 0.5, 1.2); cue(POUND[1] + 0.4, 'thud', 0.5, 1.1); cue(POUND[2] + 0.45, 'thud', 0.6, 1.0); cue(POUND[2] + 0.55, 'thud', 0.5, 1.2);
for (let t = TILT[0]; t < LETGO; t += 0.35) cue(t, 'creak', 0.45, 0.8 + 0.1 * seg(t, TILT[0], LETGO));
cue(LETGO + 0.1, 'whoosh_big', 0.6, 0.7); cue(SLAM, 'crash', 0.9, 0.9); cue(SLAM + 0.02, 'bonk', 0.9, 0.9); hitStop(SLAM, 0.09); camPunch(SLAM, 0.07); addShake(SLAM, 18, 0.45, 0);
impactFrame(SLAM, 1860, 1450, { r: 130, col: '#ff3a8a' }); cue(COINOUT, 'boing_small', 0.6, 1.6); cue(11.15, 'ting', 0.6, 1.2); cue(11.35, 'dizzy', 0.4);
cue(11.6, 'whoosh', 0.5, 1.2); cue(GRAB1, 'coin', 0.6, 1.2); cue(GRAB1 + 0.05, 'yank', 0.5, 1.3);
cue(INS2, 'coin', 0.8); cue(PRESS1, 'button', 0.9); cue(PRESS1 + 0.05, 'lights_on', 0.5, 1.2); for (let t = PRESS1 + 0.15; t < 15.0; t += 0.1) cue(t, 'click', 0.3, 1.5);
cue(15.0, 'squeak', 0.5, 1.5); cue(15.05, 'tink', 0.5, 1.6); cue(15.35, 'steam', 0.5); cue(KICK, 'bonk', 0.8, 0.8); cue(KICK + 0.02, 'rattle', 0.5, 1.0); addShake(KICK, 8, 0.25, 0); cue(KICK + 0.1, 'squeak', 0.4, 1.7);
cue(16.5, 'squish', 0.5, 0.8); cue(DIVE[0] + 0.1, 'squeak', 0.5, 1.0); cue(16.95, 'ting', 0.5, 1.2); cue(17.3, 'pop', 0.6, 1.0); cue(17.4, 'tink', 0.4, 1.4);
for (const t of [17.65, 18.25, 18.8, 19.35]) cue(t, 'boing_small', 0.45, 1.5);
cue(GRABD, 'glitter', 0.5); cue(GRABD + 0.05, 'pop', 0.4, 1.4);
cue(PICK2, 'coin', 0.6, 1.3); cue(PICK2 + 0.05, 'sparkle', 0.4); cue(INS3, 'coin', 0.8); cue(PRESS2, 'button', 0.9); cue(PRESS2 + 0.05, 'lights_on', 0.5, 1.2);
for (let t = PRESS2 + 0.15; t < 23.4; t += 0.1) cue(t, 'click', 0.3, 1.5);
cue(23.1, 'squeak', 0.4, 1.3); cue(FALL, 'whoosh', 0.6, 0.9);
for (const t of [23.78, 24.03, 24.28]) { cue(t, 'bonk', 0.7, 1.0 + 0.15 * (t - 23.78)); addShake(t, 5, 0.2, Math.PI / 2); }
cue(BIN, 'crash', 0.6, 1.2); cue(BIN + 0.02, 'thud', 0.8, 0.9); hitStop(BIN, 0.06); addShake(BIN, 10, 0.3, Math.PI / 2); cue(24.1, 'tink', 0.6, 1.3); cue(24.15, 'squeak', 0.4, 1.6);
cue(FACE, 'squish', 0.7, 0.9); cue(FACE + 0.05, 'creak', 0.4, 1.3);
for (const tt of PTAPS) { cue(tt, 'tap', 0.7, 1.4); cue(tt + 0.1, 'squeak', 0.35, 1.7); }
cue(HIPB, 'boing_small', 0.7, 1.1); cue(HIPB + 0.02, 'rattle', 0.5, 1.1); cue(DROP, 'whoosh', 0.4, 1.6);
cue(HEAD, 'bonk', 1.0, 1.2); hitStop(HEAD, 0.07); camPunch(HEAD, 0.05); impactFrame(HEAD, 1440, 1430, { r: 55, col: '#ff6ab4' }); cue(HEAD + 0.05, 'boing_big', 0.5, 1.6); cue(28.1, 'dizzy', 0.4);
cue(CATCH, 'pop', 0.6, 1.2); cue(CATCH + 0.03, 'cheer_chime', 0.6, 1.1); cue(CATCH + 0.05, 'sparkle', 0.5);
for (const b of BITES) { cue(b, 'munch', 0.9); cue(b + 0.2, 'crunch', 0.4, 1.3); }
cue(29.95, 'steam', 0.5);
cue(COINB[0], 'beep', 0.5, 1.6); cue(COINB[0] + 0.02, 'spring_pop', 0.6, 1.3); cue(COINB[1], 'bonk', 0.9, 1.4); cue(COINB[1] + 0.02, 'ting', 0.6, 1.0); hitStop(COINB[1], 0.05);
cue(31.75, 'tink', 0.4, 1.4);
cue(CAN[0], 'beep', 0.5, 1.2); cue(CAN[0] + 0.05, 'whoosh', 0.4, 1.5); cue(CAN[1], 'bonk', 1.0, 0.9); hitStop(CAN[1], 0.06); addShake(CAN[1], 8, 0.25, Math.PI / 2);
cue(SPRAY[0] - 0.08, 'pop', 0.7, 0.8); cue(SPRAY[0], 'spray', 0.9, 1.0); cue(SPRAY[0] + 0.5, 'gush', 0.6, 1.1);
cue(35.25, 'whoosh', 0.5, 1.4); cue(35.5, 'sparkle', 0.4); cue(SPRAY2[0] - 0.05, 'pop', 0.7, 0.9); cue(SPRAY2[0], 'spray', 1.0, 1.1); camPunch(SPRAY2[0], 0.06); addShake(SPRAY2[0], 8, 0.3, 0); cue(36.0, 'cheer_chime', 0.6, 1.2);
camPunch(STOP, 0.06); addShake(STOP, 6, 0.2, 0);
const MUSIC = [
  { t0: 0, t1: 1.5, style: 'tension' }, { t0: 1.55, t1: 4.2, style: 'sweet' }, { t0: 4.3, t1: 6.2, style: 'sneaky' },
  { t0: 6.25, t1: 8.0, style: 'tension' }, { t0: 8.05, t1: SLAM - 0.05, style: 'storm' }, { t0: SLAM + 0.3, t1: 13.0, style: 'chase' },
  { t0: 13.05, t1: 16.0, style: 'sneaky' }, { t0: 16.05, t1: 19.5, style: 'tension' }, { t0: 19.6, t1: 20.6, style: 'sneaky' },
  { t0: 20.7, t1: 22.7, style: 'build' }, { t0: 22.8, t1: BIN + 0.4, style: 'frantic' }, { t0: BIN + 0.5, t1: 27.4, style: 'tension' },
  { t0: 27.5, t1: CATCH - 0.05, style: 'build' }, { t0: CATCH, t1: 30.9, style: 'happy' }, { t0: 31.0, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [
  { check: 'offscreen', who: 'grim', t0: 0, t1: 4.7 }, { check: 'cropped', who: 'grim', t0: 0, t1: 4.7 },
  { check: 'floating', who: 'grim', t0: DIVE[0], t1: T_END }, { check: 'cropped', who: 'grim', t0: DIVE[0], t1: T_END },
  { check: 'offscreen', who: 'grim', t0: DIVE[0], t1: T_END }, { check: 'overlap', who: 'grim', t0: DIVE[0], t1: T_END },
  { check: 'teleport', who: 'grim', t0: DIVE[1] - 0.1, t1: DIVE[1] + 0.1 },
] };

// ------------------------------- drawing ----------------------------------------------------
function drawGrimScaled(t, g, k) { X.save(); X.translate(g.x, g.y); X.scale(k, k); X.translate(-g.x, -g.y); drawActor('grim', t, g); X.restore(); }
function glassContent(t, g) {   // local coordinates, clipped to the glass
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) acCoil(VM.cols[c], VM.rows[r], coilRot(r, c, t));
  for (let i = 0; i < SN.length; i++) { const s = snackLocal(i, t); if (s.y > -235 && SN[i][4] != null && t > SN[i][4]) { if (s.y > -200) continue; } const [r, c, kind, col] = SN[i]; acSnack(kind, s.x, s.y, 1, s.rot, col); }
  const d = donutLocal(t);
  if (d && donutWhere(t) !== 'fall') { if (Math.abs(teeter(t)) > 0.15) for (const sd of [-1, 1]) withAlpha(0.7 * Math.min(1, Math.abs(teeter(t))), () => { line(d.x + sd * 70, d.y - 30, d.x + sd * 84, d.y - 50, '#ffffff', 5); line(d.x + sd * 74, d.y, d.x + sd * 92, d.y - 6, '#ffffff', 5); }); acDonut(d.x, d.y, d.s, d.rot); }
  const m = grimMode(t);
  if (m === 'inside') { X.save(); X.translate(-MX, -LANE); drawGrimScaled(t, g, grimScale(t)); X.restore(); }
  if (donutWhere(t) === 'fall') acDonut(d.x, d.y, d.s, d.rot);
}
function binContent(t, g) {   // local coordinates, clipped to the flap opening
  for (let i = 0; i < SN.length; i++) { if (SN[i][4] == null || t < SN[i][4]) continue; const s = snackLocal(i, t), [r, c, kind, col] = SN[i]; acSnack(kind, s.x, s.y, 1, s.rot, col); }
  if (t > CAN[0]) { let x = -150, y = BIN_Y, rot = 0.3; if (t < CAN[1]) { const k = seg(t, CAN[0], CAN[1]); x = -80; y = lerp(-260, -165, k * k); rot = k * 2; } else if (t < CAN[1] + 0.25) { const a = arc(t, CAN[1], CAN[1] + 0.25, -80, -165, -150, BIN_Y, 50); x = a.x; y = a.y; rot = 2 + a.k * 1.6; } else rot = 1.57 + 0.1 * Math.sin(t * 20) * seg(t, SPRAY[0], SPRAY[0] + 0.1) * (1 - seg(t, SPRAY[1] - 0.2, SPRAY[1])); acSnack('can', x, y, 1, rot, '#3ae0ff'); }
  const m = grimMode(t);
  if (m !== 'out') { X.save(); X.translate(-MX, -LANE); if (m === 'dive') withAlpha(1 - 0.6 * seg(t, DIVE[1] - 0.15, DIVE[1]), () => drawGrimScaled(t, g, grimScale(t))); else drawGrimScaled(t, g, grimScale(t)); X.restore(); }
  if (donutWhere(t) === 'fall') { const d = donutLocal(t); acDonut(d.x, d.y, d.s, d.rot); }
}
function drawCoin(c, t) { if (c && !c.hidden) acCoin(c.x, c.y, 1, c.spin); }
function drawSpray(t) { drawSprayW(t, SPRAY); drawSprayW(t, SPRAY2); }
function drawSprayW(t, SPRAY) {
  if (t < SPRAY[0] || t > SPRAY[1]) return;
  const k = seg(t, SPRAY[0], SPRAY[1]), src = L2W(-150, -70), amp = Math.sin(Math.PI * k);
  for (let i = 0; i < 26; i++) { const p = (t * 2.4 + i / 26) % 1, ang = -1.2 + 0.9 * hash(i * 5) + 0.25 * Math.sin(t * 9 + i), sp = 520 * (0.6 + 0.4 * hash(i)), x = src[0] + Math.cos(ang) * sp * p * 0.8 + 120 * p, y = src[1] + Math.sin(ang) * sp * p + 700 * p * p;
    withAlpha(amp * (1 - p), () => circ(x, y, 9 + 10 * p, i % 3 ? '#bff4ff' : '#ffffff', 0)); }
  withAlpha(0.8 * amp, () => { X.beginPath(); X.moveTo(src[0] - 10, src[1]); X.quadraticCurveTo(src[0] + 40, src[1] - 220, src[0] + 140, src[1] - 120); X.strokeStyle = '#dff8ff'; X.lineWidth = 22; X.stroke(); });
}
function drawScene(t) {
  NOW = t; const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#4a1070'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  acBack(t, c); acFloor(c); acRug(MX, 900, c, t);
  const p = evalChar('pip', t), g = evalChar('grim', t), c1 = coin1(t);
  if (c1 && c1.under) drawCoin(c1, t);
  acMachine(MX, LANE, { a: mTilt(t), shake: mShake(t), light: vending(t) ? 1 : 0, btnLit: btnLit(t), flap: flapOpen(t),
    snacks: () => glassContent(t, g), bin: () => binContent(t, g) }, t);
  if (c1 && !c1.under) drawCoin(c1, t); drawCoin(coin2(t), t); drawCoin(coin3(t), t);
  if (grimMode(t) === 'out') drawActor('grim', t, g);
  drawActor('pip', t, p);
  if (donutWhere(t) === 'out') { const a = donutOutWorld(t); acDonut(a.x, a.y, 0.8, a.k * 9); }
  drawSpray(t);
  // effects
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && e.y >= LANE - 2 && e.y <= LANE + 2) dust(e.x, LANE, e.t, t, 5, 46);
  if (t > SLAM && t < SLAM + 0.8) dust(1800, LANE, SLAM, t, 7, 60);
  if (t > CATCH && t < CATCH + 0.9) for (let i = 0; i < 8; i++) { const k = seg(t, CATCH, CATCH + 0.9), a = i / 8 * TAU; withAlpha(1 - k, () => acStar(p.x - 60 + Math.cos(a) * 130 * E.o(k), p.y - PR + Math.sin(a) * 100 * E.o(k), 14, AC_COL[i % 7], 3)); }
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.14);
  if (t > SLAM && t < SLAM + 0.08) flash(0.3 * (1 - (t - SLAM) / 0.08), '255,200,240');
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2) }));
window.ready = true;
