'use strict';
// ===========================================================================
//  Episode 26 — GRIM VS THE BOX TOWER (supermarket aisle, engine/market.js + contact-aware boxes engine/contact.js)
//  Every box is simulated (engine/contact.js): gripped between the hands, carried, released, stacked, dragged, toppled.
//  0.0  HOOK: Pip leaps with a box and sets it on top of a 6-box tower at the top of his jump; it lands, wobbles, holds.
//  2.3  Grim rolls in with a shopping cart and eyes the tower.  4.6 he charges.  Pip kicks over the mop bucket: wet floor.
//  5.7  Grim slips and slides on his back; the cart rolls on alone and Pip stops it with one hand.
//  7.6  Pip pushes the cart back across the wet floor: it scoops up Grim and slams into the fruit stand: oranges rain.
//  12.6 Grim tiptoes over (ripples), checks Pip is busy, YANKS the bottom box: the tower drops straight down, intact
//       (fast pull = inertia). Again: it works again.  19.3 Greedy third pull is SLOW: friction drags the whole tower with
//       the box; he stops and yanks: the tower's momentum topples it onto him (rigid pivot about its leading edge).
//  21.0 Pip turns.  Pip leaps and sets a box on dizzy Grim's head (callback to the hook).  Grim sneaks off with it,
//       slips on the wet floor, spins away: CRASH.  The box flies back and Pip catches it overhead.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true; PHYS.g = 3000;
const LANE = MK.ground, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const TX = 900, BW = 110, BH = 95, PX0 = TX + 190, PUD = [1350, 2000], STAND = 2350, BUCKET = 1240;
const T_END = 35.0; window.T_TOTAL = T_END;
// ---- cart timeline (pure function of t) ----------------------------------------------------------------
const G0 = 2300, CART_OFF = 262, RUN0 = 4.6, SLIP = 5.7, STOP = 6.48, PUSH = 7.6, SCOOP = 7.93, CRASH = 8.57;
const grimRunX = t => G0 - 250 * (t - RUN0) ** 2;
function cartX(t) {
  if (t < 3.2) return lerp(2650, G0, E.io(seg(t, 2.3, 3.2))) - CART_OFF;
  if (t < RUN0) return G0 - CART_OFF;
  if (t < SLIP) return grimRunX(t) - CART_OFF;
  if (t < STOP) { const d = t - SLIP; return grimRunX(SLIP) - CART_OFF - (550 * d - 125 * d * d) * 0.991; }
  if (t < PUSH) return 1387;
  if (t < SCOOP) { const d = t - PUSH; return 1387 + (d < 0.15 ? 3000 * d * d : 67.5 + 900 * (d - 0.15)); }
  if (t < CRASH) return 1618 + 700 * (t - SCOOP);
  return 2068 - 30 * E.o(seg(t, CRASH, CRASH + 0.25));
}
const GA = 1053;
const PICK = 22.9, B3X = 1036, B3TOP = LANE - BH, PLACE0 = 25.0, SNEAK = 26.8, SLIP2 = 28.05, GONE = 29.3, BACK = 29.6, CATCH = 30.35, FIN0 = 32.9;
// ------------------------------- Pip ---------------------------------------------------------------
const OVER = [[-0.6, -1.75], [0.6, -1.75]], SIDE = [[-2.55, -0.3], [-1.45, -0.3]], LOW = [[-2.55, 0.5], [-1.45, 0.5]];
const P = track('pip', PX0, LANE, { expr: 'determined', set: { faceLook: true } });
P.face(-1);
const JUMP1 = 0.3; P.at(JUMP1).jumpTo(PX0, LANE, { h: 415, antic: false });
const P_LAND1 = P.t;
P.at(4.85).face(1);
P.at(5.0).hopTo(1150, { n: 1, h: 30, d: 0.3 }).face(1);
P.at(6.48).path(0.25, t => ({ x: 1150 - 26 * E.o(seg(t, 6.48, 6.73)), y: LANE }));
P.at(7.3).path(0.3, t => ({ x: 1124 + 26 * E.io(seg(t, 7.3, 7.6)), y: LANE }));
P.at(10.9).hopTo(680, { n: 3, h: 34, d: 0.9 }).face(-1);
P.at(21.1).face(1);
P.at(21.6).hopTo(829, { n: 2, h: 30, d: 0.7 }).face(1);
P.at(23.75).jumpTo(B3X, B3TOP, { h: 120 }).face(1);
P.at(PLACE0).jumpTo(B3X, B3TOP, { h: 150, antic: false });
const P_APEX2 = PLACE0 + (P.t - PLACE0) / 2;
P.at(25.75).jumpTo(860, LANE, { h: 110 }).face(1);
P.at(31.1).jumpTo(860, LANE, { h: 70 });
P.at(32.1).hopTo(812, { n: 1, h: 24, d: 0.35 }).face(1);
P.at(FIN0).jumpTo(812, LANE, { h: 95, antic: false });
const P_APEX3 = FIN0 + (P.t - FIN0) / 2;
// ------------------------------- Grim --------------------------------------------------------------------
const G = track('grim', 2650, LANE, { expr: 'evil', set: { faceLook: true } });
G.face(-1);
G.at(2.3).path(0.9, t => ({ x: lerp(2650, G0, E.io(seg(t, 2.3, 3.2))), y: LANE - Math.abs(Math.sin(t * 9)) * 6, air: true }));
G.at(RUN0).path(SLIP - RUN0, t => ({ x: grimRunX(t), y: LANE - Math.abs(Math.sin(t * 16)) * 10, rot: -0.15, air: true }));
G.path(0.25, t => { const k = seg(t, SLIP, SLIP + 0.25); return { x: grimRunX(SLIP) - 200 * (t - SLIP), y: LANE - Math.sin(k * Math.PI) * 70, rot: -0.15 + 1.72 * E.o(k), air: true, noFeet: k > 0.3 }; });
G.path(6.6 - G.t, t => { const d = t - SLIP - 0.25; return { x: grimRunX(SLIP) - 50 - (420 * d - 300 * d * d), y: LANE, rot: 1.57 + d * 2, noFeet: true }; });
const LIEX = grimRunX(SLIP) - 50 - (420 * 0.65 - 300 * 0.65 * 0.65);
G.path(SCOOP - G.t, t => ({ x: LIEX, y: LANE, rot: 1.57 + 0.65 * 2 + Math.sin(t * 5) * 0.05, noFeet: true }));
G.path(0.3, t => { const k = seg(t, SCOOP, SCOOP + 0.3), a = arc(t, SCOOP, SCOOP + 0.3, LIEX, LANE, cartX(SCOOP + 0.3) + 10, LANE - 55, 120); return { x: a.x, y: a.y, rot: lerp(3.0, TAU, E.o(k)), air: true, noFeet: true }; });
G.path(10.6 - G.t, t => ({ x: cartX(t) + 10, y: LANE - 55, noFeet: true, rot: t > CRASH && t < CRASH + 0.4 ? Math.sin((t - CRASH) * 40) * 0.12 : 0 }));
G.jumpTo(1950, LANE, { h: 170 }).face(-1);
G.at(12.6).hopTo(GA, { n: 7, h: 16, d: 1.8 }).face(-1);
const PULL1 = 16.0, PULL2 = 17.95, GRAB3 = 19.6, DRAG = [19.65, 20.45], YANK3 = 20.45;
G.at(PULL1 + 0.04).path(0.16, t => ({ x: GA + 40 * E.o(seg(t, PULL1 + 0.04, PULL1 + 0.2)), y: LANE, rot: 0.12 }));
G.at(16.5).hopTo(GA, { n: 1, h: 14, d: 0.3 });
G.at(PULL2 + 0.04).path(0.16, t => ({ x: GA + 40 * E.o(seg(t, PULL2 + 0.04, PULL2 + 0.2)), y: LANE, rot: 0.12 }));
G.at(18.6).hopTo(GA, { n: 1, h: 14, d: 0.3 });
G.at(DRAG[0]).path(DRAG[1] - DRAG[0], t => ({ x: GA + 120 * seg(t, DRAG[0], DRAG[1]), y: LANE, rot: 0.1 }));
G.path(0.16, t => ({ x: GA + 120 + 30 * E.o(seg(t, YANK3, YANK3 + 0.16)), y: LANE, rot: 0.1 }));
const GB = GA + 150;   // Grim under the falling tower
// --- ending: Pip stands on the fallen box b3, sets b4 on the two boxes on Grim's head; Grim sneaks off, slips, spins away ---
G.at(SNEAK).hopTo(PUD[0] + 60, { n: 3, h: 14, d: 1.2 }).face(1);
G.path(GONE - G.t, t => { const k = seg(t, SLIP2, GONE); return { x: PUD[0] + 60 + 1100 * k * k + 200 * k, y: LANE, rot: -TAU * 3 * k, noFeet: true }; });
G.hide();
// ------------------------------- boxes ------------------------------------------------------------------
const BOXCOL = ['#ff5a5f', '#ffb703', '#1982c4', '#8ac926', '#ff7eb6', '#7b2cbf'];
const boxes = []; for (let i = 0; i < 6; i++) boxes.push({ id: 'b' + i, x: i < 5 ? TX : PX0, y: i < 5 ? LANE - i * BH : LANE - 214, w: BW, h: BH, col: BOXCOL[i] });
// ---- Pip's hands (build before the box sim: the sim reads the hands) ----
AT(P, 0, p => p.hands(OVER, 0.01, -0.05));
AT(P, JUMP1 + 0.12, p => p.hands(SIDE, 0.3));
AT(P, JUMP1 + 0.6, p => p.hands(null, 0.25));
AT(P, 5.3, p => p.hands(p.handPose(1, 1.1, 0.2), 0.12));
AT(P, 5.55, p => p.hands(p.handPose(1, 1.3, -0.1), 0.25));
AT(P, 7.3, p => p.hands(p.handPose(1, 0.9, -0.1), 0.2));
AT(P, 7.6, p => p.hands(p.handPose(1, 1.7, -0.2), 0.08));
AT(P, 8.0, p => p.hands(null, 0.3));
for (let t = 11.9; t < 20.8; t += 0.7) AT(P, t, p => p.hands([[-1.3, -1.2 - 0.2 * Math.sin(t * 3)], [-0.9 + 0.1 * Math.sin(t * 5), -0.6]], 0.3));
AT(P, 21.1, p => p.hands(null, 0.2));
AT(P, 22.5, p => p.hands([[1.47, -0.58], [2.53, -0.58]], 0.4));
AT(P, PICK + 0.2, p => p.hands(OVER, 0.45));
AT(P, 24.55, p => p.hands([[1.22, -0.3], [2.32, -0.3]], 0.35));
AT(P, P_APEX2 + 0.02, p => p.hands(null, 0.25));
AT(P, CATCH - 0.5, p => p.hands(OVER, 0.3));
AT(P, FIN0 - 0.35, p => p.hands(SIDE.map(h => [-h[0], h[1]]), 0.3));
AT(P, P_APEX3 + 0.02, p => p.hands(null, 0.25));
// ---- Grim's hands: on the cart handle, then reach, grip, yank, toss ----
AT(G, 2.0, g => g.hands([[-1.2, -1.07], REST_HANDS[1]], 0.05));
AT(G, SLIP, g => g.hands([[-1.0, -1.6], [1.0, -1.6]], 0.12));
AT(G, SLIP + 0.5, g => g.hands(null, 0.3));
const REACH = [-1.2, 0.45], YANK = [1.0, -1.1];
function pull(t0, grab, yank, toss) {
  AT(G, t0, g => g.hands([REACH, REST_HANDS[1]], grab - t0));
  if (yank) AT(G, yank, g => g.hands([YANK, REST_HANDS[1]], 0.1));
  if (toss) AT(G, toss, g => g.hands(null, 0.25));
}
pull(15.5, PULL1, PULL1 + 0.04, PULL1 + 0.3);
pull(17.45, PULL2, PULL2 + 0.04, PULL2 + 0.3);
pull(19.1, GRAB3, null, null);
AT(G, YANK3, g => g.hands([YANK, REST_HANDS[1]], 0.1));
AT(G, YANK3 + 0.3, g => g.hands([[-0.9, -1.3], [0.9, -1.3]], 0.12));
AT(G, 22.0, g => g.hands(null, 0.3));
// ------------------------------- acting ------------------------------------------------------------------
AT(P, 0, p => p.look([TX, LANE - 520]));
AT(P, 1.0, p => p.expr('excited'));
AT(P, P_LAND1 + 0.25, p => p.expr('joy').vo('yay', { pitch: 1.3 }));
AT(P, 2.4, p => p.expr('happy').look([TX, LANE - 300]));
AT(P, 4.6, p => p.look('grim').expr('shock').vo('uhoh', { pitch: 1.3 }));
AT(P, 4.95, p => p.expr('excited').cue('ding', 0.6, 1.4).look([BUCKET, LANE - 100]));
AT(P, 5.6, p => p.look('grim').expr('determined'));
AT(P, 6.48, p => p.impact(0.25).expr('strain').vo('strain', { d: 0.4, pitch: 1.3 }));
AT(P, 6.9, p => p.expr('evil').look([LIEX, LANE - 60]));
AT(P, 7.6, p => p.impact(0.15).vo('hmph', { pitch: 1.3 }));
AT(P, 8.6, p => p.expr('laugh').vo('laugh', { n: 4, pitch: 1.3 }));
AT(P, 10.2, p => p.expr('happy').look([TX, LANE - 250]));
AT(P, 11.9, p => p.expr('happy').look([300, LANE - 500]).vo('hum', { pitch: 1.25 }));
AT(P, 15.0, p => p.vo('hum', { pitch: 1.3 }));
AT(P, 18.2, p => p.vo('hum', { pitch: 1.2 }));
AT(P, 20.95, p => p.expr('shock').look('grim').vo('uhoh', { pitch: 1.35 }));
AT(P, 22.3, p => p.expr('determined').look([1019, LANE - 150]));
AT(P, 24.2, p => p.expr('evil').look([1204, LANE - 300]));
AT(P, P_APEX2 + 0.3, p => p.expr('laugh').vo('giggle', { n: 3, pitch: 1.3 }).look('grim'));
AT(P, SLIP2 + 0.1, p => p.expr('shock').look('grim'));
AT(P, GONE + 0.3, p => p.expr('confused').look([1500, LANE - 200]));
AT(P, BACK + 0.2, p => p.expr('shock').look([1300, LANE - 520]));
AT(P, CATCH, p => p.impact(0.3).expr('joy').vo('yay', { pitch: 1.3 }));
AT(P, FIN0 - 0.4, p => p.expr('determined').look([B3X, B3TOP - 60]));
AT(P, P_APEX3 + 0.35, p => p.expr('laugh').vo('laugh', { n: 3, pitch: 1.3 }).look([400, 900]));
AT(G, 2.3, g => g.look([TX, LANE - 400]).expr('evil'));
AT(G, 3.4, g => g.expr('laugh').vo('giggle', { n: 3 }));
AT(G, 4.2, g => g.look('pip').expr('determined'));
AT(G, RUN0, g => g.vo('scream', { d: 0.9, pitch: 1.2 }).expr('angry'));
AT(G, SLIP, g => g.expr('shock'));
AT(G, SLIP + 0.27, g => g.impact(0.35).set({ dizzy: 1 }));
AT(G, SCOOP, g => g.set({ dizzy: undefined }).expr('scared').vo('uhoh', { pitch: 1.1 }));
AT(G, CRASH, g => g.impact(0.4).expr('shock'));
AT(G, 9.0, g => g.set({ dizzy: 1 }));
AT(G, 10.4, g => g.set({ dizzy: undefined }).expr('angry').look('pip'));
AT(G, 11.0, g => g.set({ steam: 1 }).vo('grr', { d: 0.6 }));
AT(G, 12.3, g => g.set({ steam: undefined }).expr('evil').look([TX, LANE - 50]));
AT(G, 14.5, g => g.look('pip').expr('evil'));
AT(G, 15.1, g => g.look([TX, LANE - 50]).expr('evil'));
AT(G, PULL1 + 0.04, g => g.cue('whoosh', 0.6, 1.4));
AT(G, 16.5, g => g.look([TX, LANE - 250]).expr('shock'));
AT(G, 16.95, g => g.expr('laugh').vo('giggle', { n: 3 }));
AT(G, 17.4, g => g.look([TX, LANE - 50]).expr('evil'));
AT(G, PULL2 + 0.04, g => g.cue('whoosh', 0.6, 1.5));
AT(G, 18.35, g => g.look('pip').expr('laugh').vo('laugh', { n: 3 }));
AT(G, 19.05, g => g.look([TX, LANE - 50]).expr('determined'));
AT(G, DRAG[0], g => g.vo('strain', { d: 0.7 }));
AT(G, YANK3, g => g.cue('whoosh', 0.6, 1.2));
AT(G, YANK3 + 0.15, g => g.look([TX + 200, LANE - 330]).expr('shock'));
AT(G, 22.0, g => g.set({ dizzy: 1 }));
AT(G, P_APEX2 + 0.15, g => g.impact(0.15).set({ dizzy: undefined }).expr('confused').look([GB - 150, LANE - 420]));
AT(G, 26.1, g => g.look('pip').expr('angry').vo('grr', { d: 0.5 }));
AT(G, SNEAK - 0.3, g => g.look([PUD[0] + 200, LANE]).expr('evil'));
AT(G, SLIP2, g => g.expr('shock').vo('scream', { d: 1.1, pitch: 1.2 }));
P.build(); G.build(); linkProps();
// ------------------------------- box simulation -----------------------------------------------------------
const BX = boxWorld({ ground: LANE, T: T_END + 0.5, boxes, heads: [{ who: 'grim', t0: 20.0, t1: T_END }],
  script: [
    { t: 0, id: 'b5', take: 'pip' }, { t: JUMP1 + 0.5, id: 'b5', put: true },
    { t: PULL1, id: 'b0', take: 'grim', hand: 0, grip: [-45, 0] }, { t: PULL1 + 0.22, id: 'b0', put: true, v: [520, -420] },
    { t: PULL2, id: 'b1', take: 'grim', hand: 0, grip: [-45, 0] }, { t: PULL2 + 0.22, id: 'b1', put: true, v: [300, -520] },
    { t: GRAB3, id: 'b2', take: 'grim', hand: 0, grip: [-45, 15] }, { t: YANK3 + 0.2, id: 'b2', put: true, v: [380, -300] },
    { t: YANK3 + 0.02, ids: ['b3', 'b4', 'b5'], topple: 1, w0: 1.2, drop: BH },
    { t: PICK, id: 'b4', take: 'pip' }, { t: P_APEX2, id: 'b4', put: true },
    { t: BACK, id: 'b4', launch: [1720, LANE - 500, (860 - 1720) / 0.75, (LANE - 95 - 166 - (LANE - 500) - 1500 * 0.5625) / 0.75, TAU / 0.75] },
    { t: CATCH, id: 'b4', take: 'pip' }, { t: P_APEX3, id: 'b4', put: true },
  ] });
window.BX = BX;
// ------------------------------- oranges ------------------------------------------------------------------
const OR = []; for (let i = 0; i < 9; i++) OR.push({ id: 'o' + i, x: STAND - 150 + i * 34, y: LANE - 610, r: 24, e: 0.5, mu: 0.4, kicks: [[CRASH + 0.05 + i * 0.04, -260 - (i % 3) * 90, -700 - (i % 4) * 120]] });
OR.push({ id: 'gh', x: 2078, y: LANE - 55 - GR, r: GR, fixed: true, mass: 50 });
const OSIM = simBodies({ ground: LANE, T: T_END, bodies: OR });
// ------------------------------- sound / camera ---------------------------------------------------------
for (const e of BX.events) { if (e.type === 'land' && e.t > 0.3) cue(e.t, e.v > 700 ? 'thud' : 'knock', clamp(e.v / 1400, 0.35, 0.9), 1.1 + (e.id.charCodeAt(1) % 3) * 0.1); if (e.type === 'hit') cue(e.t, 'bonk', 0.8, 1.0); }
for (const e of OSIM.events.filter(e => e.type === 'hit' || (e.type === 'bounce' && e.v > 500)).slice(0, 10)) cue(e.t, e.other === 'gh' ? 'bonk' : 'knock', 0.5, 1.5);
cue(2.3, 'rattle', 0.5, 1.0); cue(RUN0, 'rails', 0.6, 1.3); cue(5.42, 'clang', 0.6, 1.3); cue(5.55, 'squish', 0.8, 0.7);
cue(SLIP, 'slide_up', 0.7, 1.2); cue(SLIP + 0.27, 'thud', 0.8, 1.0); addShake(SLIP + 0.27, 12, 0.3); cue(STOP, 'clang', 0.8, 1.0); hitStop(STOP, 0.06);
cue(PUSH, 'rails', 0.7, 1.5); cue(SCOOP, 'boing_big', 0.6, 1.2); cue(CRASH, 'crash', 1.0, 1.0); addShake(CRASH, 22, 0.4); hitStop(CRASH, 0.08); camPunch(CRASH, 0.07);
cue(YANK3 + 0.55, 'crash', 0.6, 1.4); cue(GONE, 'crash', 1.0, 0.9); addShake(GONE, 18, 0.4); cue(BACK, 'whoosh', 0.6, 1.3); cue(CATCH, 'pop', 0.8, 1.1); cue(T_END - 0.5, 'ding', 0.6, 1.5);
const MUSIC = [{ t0: 0, t1: 2.2, style: 'happy' }, { t0: 2.3, t1: RUN0, style: 'evil' }, { t0: RUN0, t1: 10.5, style: 'chase' }, { t0: 12.4, t1: 20.4, style: 'evil' },
  { t0: 21.2, t1: SLIP2, style: 'tension' }, { t0: SLIP2, t1: T_END - 0.2, style: 'party' }];
window.CUES = CUES; window.MUSIC = MUSIC;
const topPt = t => [[TX, LANE - 560]];
const SHOT = shots([
  { t: 0, on: ['pip'], pts: topPt, size: 'medium', follow: true }, { t: 2.3, on: ['grim'], size: 'medium', follow: true },
  { t: 4.55, on: ['pip'], size: 'close' }, { t: 5.15, on: ['pip'], size: 'medium', follow: true }, { t: 5.62, on: ['grim'], pts: t => [[cartX(t), LANE - 150]], size: 'medium', follow: true },
  { t: 6.3, on: ['pip'], pts: t => [[cartX(t), LANE - 150]], size: 'medium', follow: true }, { t: 7.85, on: ['grim'], pts: t => [[cartX(t), LANE - 150]], size: 'medium', follow: true },
  { t: 9.6, on: ['pip'], size: 'close' }, { t: 10.2, on: ['grim'], size: 'medium', follow: true }, { t: 14.4, on: ['pip'], size: 'close' },
  { t: 15.0, on: ['grim', 'pip'], pts: t => [[TX, LANE - 480]], size: 'medium', follow: true }, { t: 16.7, on: ['grim'], size: 'close' },
  { t: 17.3, on: ['grim', 'pip'], pts: t => [[TX, LANE - 380]], size: 'medium', follow: true }, { t: 18.3, on: ['pip'], size: 'close' },
  { t: 18.9, on: ['grim', 'pip'], pts: t => [[TX, LANE - 300]], size: 'medium', follow: true }, { t: 20.9, on: ['pip'], size: 'close' },
  { t: 21.5, on: ['pip', 'grim'], size: 'medium', follow: true },
  { t: SLIP2 - 0.1, on: ['grim'], size: 'medium', follow: true }, { t: GONE, on: ['pip'], size: 'medium', follow: true },
], { end: T_END });
const CUTS = SHOT.cuts; const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 });
// floor_check: the puddle grows and ripples (an animated decal on the floor), and the see-through cart
window.FLOOR_MASK = t => [[PUD[0] - 40, LANE - 40, PUD[1] + 40, LANE + 50], [cartX(t) - 110, LANE - 160, cartX(t) + 140, LANE + 15]];
window.QA = { strict: true, // grim's hand jumps once at 2.0 s while he is still off-screen (cart grip pose)
  surfaces: [{ name: 'b3', y: LANE - BH, x0: 981, x1: 1091, t0: 23.5, t1: 26.2 }], ignore: [{ check: 'floating', who: 'grim', t0: SCOOP, t1: 10.8 }, { check: 'gaze-none', who: 'grim', t0: 0, t1: 2.3 }, { check: 'hand-jitter', who: 'grim', t0: 1.9, t1: 2.1 }, ...[[PULL1, PULL1 + 0.35], [PULL2, PULL2 + 0.35], [YANK3, YANK3 + 0.5]].map(([t0, t1]) => ({ check: 'hand-jitter', who: 'grim', t0, t1 })), { check: 'hand-jitter', who: 'pip', t0: P_APEX3, t1: P_APEX3 + 0.3 }, { check: 'overlap', t0: 21, t1: 23 }] };
// ------------------------------- render ---------------------------------------------------------------------
const pudK = t => E.o(seg(t, 5.5, 5.95));
function drawScene(t) {
  const c = cam(t); let p = evalChar('pip', t), g = evalChar('grim', t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  mkBack(c, t); mkShelves(c, t); applyCam(c, t); mkFloor(c, t);
  mkStand(STAND, t); mkSign(PUD[1] + 140, LANE);
  mkPuddle(PUD[0], PUD[1], pudK(t), t);
  for (const e of G.events) if (e.type === 'land' && e.x > PUD[0] && e.x < PUD[1]) mkRipple(e.x, e.t, t);
  const tip = E.back(seg(t, 5.42, 5.62)); mkBucket(BUCKET, LANE, tip);
  if (tip > 0) withAlpha(1 - seg(t, 5.6, 6.0), () => { for (let i = 0; i < 6; i++) { const k = seg(t, 5.45 + i * 0.03, 5.85); ell(BUCKET + 90 + k * (120 + i * 60), LANE - 60 - 120 * Math.sin(k * Math.PI) + i * 6, 16, 10, '#8fdcff', 3); } });
  for (const s of [p, g]) if (!s.hidden) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  for (const id of BX.boxes) { p = BX.hold('pip', p, t, id); g = BX.hold('grim', g, t, id); }
  const inCart = t > SCOOP + 0.2 && t < 10.62;
  if (inCart) drawActor('grim', t, g);
  X.save(); X.translate(cartX(t), LANE); X.scale(0.7, 0.7); mkCart(0, 0, 0, t); X.restore();
  if (!inCart) drawActor('grim', t, g);
  drawActor('pip', t, p);
  BX.draw(t);
  for (const o of OR) if (o.id !== 'gh') { const s = OSIM.at(o.id, t); circ(s.x, s.y, 24, '#ff9a1a', 5); ell(s.x - 8, s.y - 8, 7, 5, 'rgba(255,255,255,.6)', 0); }
  drawImpactFrames(t);
  for (const e of P.events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 44);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
