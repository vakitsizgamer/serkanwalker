'use strict';
// ===========================================================================
//  s4 · layer 6 the upper mantle (magma river, Grim's lava hot-tub) · layer 7 the diamond zone
//       (Grim's greedy sack breaks the floor) · layer 8 the lower mantle (convection "escalator").
// ===========================================================================
// hot particle burst (lava / sparks), own colours
function blobs(x, y, t0, t, n, spd, seed, cols = ['#ffd24a', '#ff8a1a', '#ff4a0a'], dur = 1.2, grav = 2400, sz = 1) {
  const a = t - t0; if (a < 0 || a > dur) return;
  for (let i = 0; i < n; i++) { const h1 = hash(seed * 31 + i), h2 = hash(seed * 7 + i * 3), ang = -Math.PI / 2 + (h1 - 0.5) * 2.2, v = spd * (0.5 + h2 * 0.7);
    const px = x + Math.cos(ang) * v * a, py = y + Math.sin(ang) * v * a + 0.5 * grav * a * a; if (py > y + 40 && a > 0.2) continue;
    withAlpha(1 - a / dur * 0.6, () => ell(px, py, (14 + h2 * 16) * sz, (11 + h1 * 12) * sz, cols[i % cols.length], 4)); }
}

// ------------------------------- layer 6: the upper mantle (magma) -------------------------------
const LV = L6 - 10, RIV = [-250, 650];          // lava river carved into the floor
const SALS = [];                                           // salamander keyframes per animal: [[t, x, y, flip, vis]]
const RAFT = new Kt(930, L6, { vis: 1 });
const T_A6 = T_ARR6;
card(T_A6 + 0.3, 6, 6); music(T_A6, T_A6 + 6, 'tension');
// the worm feels the heat: drops its riders, sweats, waves, goes home
{
  WORM.at(T_A6).set({ expr: 'shock', mouth: 0.3 }).wait(0.4).move(0.5, 880, L6 - 200, 'o').set({ mouth: 0 }).wait(1.2).set({ expr: 'happy' }).wait(0.9);
  WORM.set({ expr: 'joy' }).move(1.7, X_DIVE, dpTop(6) + 120, 'i2').move(1.6, X_DIVE, L5 + 200, 'lin').set({ vis: 0 });
  cue(T_A6 + 0.4, 'sizzle', 0.6); cue(T_A6 + 3.0, 'whoosh', 0.6); cue(T_A6 + 3.6, 'dig', 0.6, 0.7);
  P.at(T_A6).set({ on: undefined, noLean: undefined }).jumpTo(1150, L6, { h: 160, d: 0.6, antic: false }).expr('shock').vo('whoa');
  MOLE.at(Math.max(MOLE.t, T_A6 + 0.1)).set({ hands: 'up', expr: 'shock' }).hop(0.6, 1340, L6, 120).set({ hands: 'rest' });
  // it is HOT: Pip fans himself, the mole mops his brow
  P.at(T_A6 + 1.0).expr('strain').hands([[-0.35, -0.6], [1.25, -0.5]], 0.15).wait(0.25).hands([[-0.35, -0.6], [1.2, -1.0]], 0.12).wait(0.25).hands([[-0.35, -0.6], [1.25, -0.5]], 0.12).wait(0.25).hands([[-0.35, -0.6], [1.2, -1.0]], 0.12).wait(0.25).hands(null, 0.2);
  MOLE.at(T_A6 + 1.1).set({ hands: 'wave', expr: 'sad' }).wait(1.5).set({ hands: 'wave', expr: 'happy' });
  P.at(T_A6 + 2.6).expr('happy').look([900, L6 - 400]).hands([[-0.5, 0.2], [1.2, -1.2]], 0.2).wait(1.0).hands(null, 0.3).look(null);
  MOLE.wait(1.0).set({ hands: 'rest' });
  fx('sweat', T_A6 + 0.8, T_A6 + 3.2, { who: 'worm' });
}
// Grim hops out of his pod, dips a toe, and slides into the lava like a hot tub
const T_TUB = T_A6 + 7.6, GTUB = 150;
{
  G.at(Math.max(G.t, T_A6 + 2.8)).set({ on: undefined, noLean: undefined }).jumpTo(-470, L6, { h: 180 }).expr('happy').look([200, LV]);
  G.walkTo(-300, { d: 0.6 }).look(null).expr('excited').hands([[0.9, 0.1], [0.4, 0.3]], 0.15).cue('sizzle', 0.5).wait(0.5).hands(null, 0.2).expr('joy').vo('laugh');
  G.at(T_TUB).jumpTo(GTUB, LV + 75, { h: 280, on: 'lava', antic: true }).hands([[-1.0, -0.75], [1.0, -0.75]], 0.4).expr('touched');
  cue(T_TUB + 0.9, 'splash_big', 0.9, 0.8); cue(T_TUB + 1.0, 'sizzle', 0.8); fx('lavaSplash', G.t, G.t + 1.3, { x: GTUB, y: LV, n: 28, seed: 6 });
  G.vo('hum', { dt: 0.6, d: 1.2 }).expr('happy', 2.0);
  // salamanders climb out of the lava onto the boss
  const s0 = G.t + 1.0;
  SALS.push([[0, GTUB - 420, LV + 70, 1, 0], [s0, GTUB - 420, LV + 70, 1, 1], [s0 + 1.0, GTUB - 120, LV - 10, 1, 1], [s0 + 1.5, GTUB - 70, LV - 120, 1, 1]]);
  SALS.push([[0, GTUB + 420, LV + 70, -1, 0], [s0 + 0.6, GTUB + 420, LV + 70, -1, 1], [s0 + 1.6, GTUB + 120, LV - 10, -1, 1], [s0 + 2.1, GTUB + 70, LV - 120, -1, 1]]);
  SALS.push([[0, GTUB, LV + 70, 1, 0], [s0 + 1.4, GTUB + 10, LV + 70, 1, 1], [s0 + 2.4, GTUB + 5, LV - 230, 1, 1]]);
  for (const k of [0, 0.6, 1.4]) cue(s0 + k, 'plop', 0.5, 1.4);
  AT(G, s0 + 2.6, g => g.expr('laugh').vo('giggle'));
}
const T_SAL = G.t + 1.0;
// Pip and the mole find a basalt slab, push it in and paddle across
const T_PUSH = T_A6 + 9.2, T_SAIL = T_PUSH + 2.4;
{
  MOLE.at(Math.max(MOLE.t, T_PUSH - 1.4)).set({ hands: 'point', expr: 'excited' }).wait(0.8).set({ hands: 'rest', expr: 'determined' }).hop(0.6, 1120, L6, 40);
  P.at(T_PUSH - 1.0).expr('excited').look([930, L6 - 100]).wait(0.4).look(null).walkTo(1030, { d: 0.6 }).hands([[-1.15, -0.1], [-1.15, 0.25]], 0.15).expr('strain').vo('strain', { d: 0.8 });
  RAFT.at(T_PUSH).move(1.0, 780, L6, 'i').move(0.5, 520, LV + 26, 'o').shake(0.5, 5);
  P.at(T_PUSH).walkTo(870, { d: 1.0, stride: 60 }).hands(null, 0.2);
  MOLE.at(T_PUSH).hop(1.0, 980, L6, 20);
  cue(T_PUSH + 0.1, 'scrape', 0.7); cue(T_PUSH + 1.2, 'splash_big', 0.5, 1.3); cue(T_PUSH + 1.2, 'sizzle', 0.6);
  fx('lavaSplash', T_PUSH + 1.2, T_PUSH + 2.2, { x: 560, y: LV, n: 14, seed: 9 });
  P.at(T_PUSH + 1.6).jumpTo(560, LV - 30, { h: 160, on: 'raft' }).expr('joy');
  MOLE.at(T_PUSH + 1.7).hop(0.5, 460, LV - 30, 140).set({ hands: 'paddle', expr: 'happy', flip: -1 });
}
const RAFT_END = -180;
const T_BALL = T_SAIL + 3.2, T_BUB = T_SAIL + 6.2, T_POP = T_BUB + 2.6, T_DOCK = T_POP + 3.4;
{
  RAFT.at(T_SAIL).move(T_BALL - 1.4 - T_SAIL, 470, LV + 26, 'io').wait(T_POP + 0.5 - RAFT.t).move(T_DOCK - T_POP - 0.5, RAFT_END, LV + 26, 'io');
  ride(P.at(Math.max(P.t, T_SAIL)), RAFT, T_DOCK - P.t, 40, -56, { on: 'raft' });
  MOLE.at(Math.max(MOLE.t, T_SAIL)).path(T_DOCK - Math.max(MOLE.t, T_SAIL), t => { const r = RAFT.pos(t); return { x: r.x - 70, y: r.y - 56 + Math.sin(t * 5) * 4 }; });
  for (let t = T_SAIL; t < T_DOCK - 0.5; t += 0.8) cue(t, 'splash_big', 0.15, 1.6);
  AT(P, T_SAIL + 0.6, p => p.expr('happy').vo('hum', { d: 0.8 }));
  // Grim spots them: lava ball at the raft → the mole bats it back with his spade → splat on Grim
  AT(G, T_BALL - 1.6, g => g.expr('evil').look('pip').hands([[0.8, -0.1], [1.1, 0.1]], 0.2));
  AT(G, T_BALL - 0.5, g => g.hands([[0.6, -1.4], [1.0, -1.2]], 0.25).vo('hmph'));
  AT(G, T_BALL, g => g.hands([[-0.6, -0.6], [1.3, -0.3]], 0.1).cue('whoosh', 0.6));
  AT(G, T_BALL + 0.95, g => g.expr('shock').impact(0.3).cue('mud_splat', 0.9).cue('sizzle', 0.6).hands([[-1.0, -0.75], [1.0, -0.75]], 0.3));
  AT(G, T_BALL + 1.7, g => g.expr('angry').vo('grr', { d: 0.6 }));
  AT(MOLE, T_BALL + 0.35, m => m.set({ hands: 'fist', expr: 'determined' }).set({ hands: 'paddle', expr: 'laugh' }, 0.7));
  cue(T_BALL + 0.5, 'bonk', 0.9, 1.2);
  AT(P, T_BALL - 0.2, p => p.expr('scared'));
  AT(P, T_BALL + 1.1, p => p.expr('laugh').vo('giggle'));
  fx('lavaBall', T_BALL, T_BALL + 0.95, {});
  // the salamanders laugh at him; Grim puffs up to blow a wave… a huge bubble swells under HIM
  AT(G, T_BUB - 0.8, g => g.expr('evil').hands([[-0.4, 0.4], [0.4, 0.4]], 0.2).vo('strain', { d: 1.0 }));
  for (let k = 0; k < 4; k++) cue(T_BUB + k * 0.55, 'lava_blub', 0.6 + k * 0.15, 1.2 - k * 0.12);
  AT(G, T_BUB + 1.3, g => g.expr('confused').look([GTUB, LV + 100]));
  AT(G, T_BUB + 2.0, g => g.expr('shock').vo('uhoh'));
  AT(P, T_BUB + 1.6, p => p.expr('shock').look([GTUB, LV - 100]));
}
// POP: Grim is shot up into the ceiling and sticks there head first
const T_CEIL = T_POP + 0.55, CEIL_Y = dpTop(6) + 300;
{
  G.at(Math.max(G.t, T_BUB)).path(T_POP - G.t, t => ({ x: GTUB, y: LV + 75 - 200 * E.i2(seg(t, T_BUB, T_POP)), air: true }));
  G.path(T_CEIL - T_POP, t => { const k = seg(t, T_POP, T_CEIL); return { x: GTUB, y: lerp(LV - 120, CEIL_Y, E.o(k)), rot: Math.PI * E.o(k), air: true }; });
  G.vo('scream', { dt: -0.5, d: 0.7 }).expr('scared', -0.5);
  cue(T_POP, 'pop', 1.2, 0.6); cue(T_POP, 'boom', 0.6); addShake(T_POP, 12, 0.4); fx('lavaSplash', T_POP, T_POP + 1.4, { x: GTUB, y: LV - 40, n: 40, seed: 12, big: 1 });
  cue(T_CEIL, 'crash', 1); addShake(T_CEIL, 16, 0.5); fx('rocks', T_CEIL, T_CEIL + 1.2, { x: GTUB, y: CEIL_Y - 2 * GR });
  G.path(3.6, t => ({ x: GTUB + Math.sin((t - T_CEIL) * 9) * 6 * (1 - seg(t, T_CEIL, T_CEIL + 1.2)), y: CEIL_Y, rot: Math.PI, air: true })).expr('angry').vo('grr', { dt: -2.0, d: 0.6 });
  AT(G, T_CEIL + 1.2, g => g.hands([[-0.9, 0.6], [0.9, 0.6]], 0.15).cue('scramble', 0.6));
  AT(G, T_CEIL + 2.6, g => g.hands(null, 0.2).expr('shock'));
}
const T_DROP6 = G.t;
{
  // he drops back into the lava… right under the salamanders
  const t0 = T_DROP6;
  G.path(0.75, t => { const k = seg(t, t0, t0 + 0.75); return { x: GTUB, y: lerp(CEIL_Y, LV + 75, k * k), rot: Math.PI * (1 - E.io(k)), air: k < 1 }; });
  cue(G.t, 'splash_big', 1, 0.8); cue(G.t, 'sizzle', 0.8); fx('lavaSplash', G.t, G.t + 1.3, { x: GTUB, y: LV, n: 30, seed: 15 }); addShake(G.t, 10, 0.3);
  G.expr('confused').set({ dizzy: 1 }).wait(1.4).set({ dizzy: undefined }).expr('angry');
  // salamanders: thrown in the pop, then land back on his head
  const s1 = T_POP;
  SALS[0].push([s1, GTUB - 70, LV - 120, 1, 1], [s1 + 0.8, GTUB - 300, LV + 40, 1, 1], [G.t + 0.6, GTUB - 130, LV - 10, 1, 1], [G.t + 1.1, GTUB - 70, LV - 120, 1, 1]);
  SALS[1].push([s1, GTUB + 70, LV - 120, -1, 1], [s1 + 0.8, GTUB + 330, LV + 40, -1, 1], [G.t + 0.9, GTUB + 130, LV - 10, -1, 1], [G.t + 1.4, GTUB + 70, LV - 120, -1, 1]);
  SALS[2].push([s1, GTUB + 5, LV - 230, 1, 1], [s1 + 0.9, GTUB + 60, LV + 50, 1, 1], [T_DROP6 + 0.75, GTUB + 60, LV + 50, 1, 1], [T_DROP6 + 1.1, GTUB + 5, LV - 230, 1, 1]);
}
const T_OUT6 = G.t + 0.5;
{
  P.at(Math.max(P.t, T_DOCK)).set({ on: undefined, noLean: undefined }).jumpTo(-460, L6, { h: 150 }).expr('laugh').vo('laugh', { dt: 0.3 });
  MOLE.at(Math.max(MOLE.t, T_DOCK + 0.1)).set({ hands: 'rest', flip: -1 }).hop(0.6, -620, L6, 140).set({ expr: 'laugh', hands: 'cheer' });
  AT(P, T_CEIL + 0.3, p => p.expr('shock').look([GTUB, CEIL_Y - 100]));
  AT(P, T_CEIL + 1.2, p => p.expr('laugh').vo('laugh').look(null));
  AT(MOLE, T_CEIL + 1.2, m => m.set({ expr: 'laugh', hands: 'cheer' }));
  // Grim wades out, angry, the salamanders still on his head; beeps for his pod
  G.at(T_OUT6).set({ on: undefined }).jumpTo(-320, L6, { h: 200 }).expr('angry').set({ wet: 1 });
  G.cue('beep', 0.8, 1.6).hands([[-0.25, -0.1], [0.3, -0.15]], 0.15).wait(0.4).hands(null, 0.2);
  POD.at(Math.max(POD.t, G.t)).set({ spin: 1 }).hop(0.6, -460, L6 - POD_SEAT, 160).set({ spin: 0 });
  G.at(POD.t - 0.45).jumpTo(-460, L6 - POD_SEAT, { h: 120, d: 0.45, on: 'pod' });
  for (const [i, dx] of [[0, -160], [1, 160], [2, 260]]) SALS[i].push([G.t - 0.45, G.x + (i === 2 ? 5 : i ? 70 : -70), LV - (i === 2 ? 230 : 120), i ? -1 : 1, 1], [G.t + 0.2, -320 + dx, L6 + 10, i ? -1 : 1, 1], [G.t + 1.2, GTUB + dx * 0.6, LV + 70, i ? -1 : 1, 1], [G.t + 1.25, GTUB + dx * 0.6, LV + 70, 1, 0]);
  // ugh — the salamanders ride on his head when he jumps: hop off instead
}
const tIn6 = G.t;
const tLand7 = podDescend(tIn6 + 0.4, 6, -460, 300, 3.2);
gRide(tIn6, tLand7);
MOLE.at(Math.max(MOLE.t, tIn6 - 0.8)).set({ expr: 'determined', hands: 'rest' }).hop(0.6, -1350, L6, 120);
P.at(Math.max(P.t, tIn6 - 0.2)).jumpTo(-1350, L6 - 230, { h: 140, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15).expr('excited');
const T_DIG7 = P.t + 0.05;
music(T_TUB - 1, T_SAIL, 'lounge'); music(T_SAIL, T_POP + 0.5, 'sneaky'); music(T_POP + 0.5, T_DIG7, 'happy');

// ------------------------------- layer 7: the diamond zone ----------------------------------------
const L7 = LN[7];
const tM7 = moleDescend(T_DIG7, 6, -1350, 3.4);
tailRide(P, tM7 - P.t);
P.set({ on: undefined, noLean: undefined }).fall(-1150, L7).hands(null, 0.2).expr('touched');
const T_A7 = P.t;
gauge(T_DIG7, T_A7 + 3); music(T_DIG7, T_A7, 'build');
card(T_A7 + 0.3, 7, 7); music(T_A7, T_A7 + 5, 'night');
const GEMS7 = [[600, 0], [1500, 0], [2100, 0]];             // Grim's three grabs (time filled below)
let SACKK = [[0, 0]];
SACK = t => kf(t, SACKK);
const T_GRAB = T_A7 + 3.6;
{
  cue(T_A7 + 0.4, 'glitter', 0.8); cue(T_A7 + 1.6, 'cheer_chime', 0.5);
  P.at(T_A7 + 0.5).vo('gasp', { pitch: 1.2 }).look([-500, L7 - 300]).wait(1.2).look([600, L7 - 200]).expr('joy');
  MOLE.at(T_A7 + 0.5).set({ expr: 'joy', hands: 'up' }).wait(1.6).set({ expr: 'happy', hands: 'rest' });
  // Grim: out of the pod, a sack, and grab-grab-grab
  G.at(Math.max(G.t, T_A7 + 1.2)).set({ on: undefined, noLean: undefined }).jumpTo(480, L7, { h: 160 }).expr('excited').vo('laugh');
  item(GITEM, T_A7 + 2.4, 'sack'); cue(T_A7 + 2.4, 'cloth', 0.7);
  G.at(T_GRAB - 0.6).expr('evil');
  let s = 0;
  for (const g of GEMS7) {
    G.run(g[0] - 140, { d: Math.max(0.45, Math.abs(g[0] - 140 - G.x) / 1300) }).hands([[1.1, 0.4], [0.5, 0.6]], 0.12).cue('scramble', 0.6);
    g[1] = G.t; for (let k = 0; k < 3; k++) cue(G.t + 0.15 + k * 0.22, 'tink', 0.6, 1 + k * 0.15);
    SACKK.push([G.t, s], [G.t + 0.8, s + 0.3, E.back]); s += 0.3;
    G.wait(0.8).hands(null, 0.15).expr('laugh').vo('giggle', { pitch: 0.9 }).wait(0.3);
  }
  SACKK.push([G.t + 0.4, 1.0, E.back]);
}
const T_FULL = G.t;
// Pip finds a little diamond and gives it to the mole
const T_GIFT = T_A7 + 6.2;
const MOLE_GEM = [[0, 0]];                                 // 1 = the mole holds his diamond
{
  P.at(T_A7 + 3.0).walkTo(-850, { d: 1.0 }).look([-760, L7]).expr('excited').hands([[0.9, 0.9], [0.5, 1.0]], 0.2).cue('tink', 0.8, 1.5).wait(0.4);
  item(PITEM, P.t, 'diamond'); P.hands([[0.4, -0.4], [1.1, -0.6]], 0.2).expr('joy').wait(0.5).hands(null, 0.2);
  MOLE.at(T_A7 + 3.5).hop(0.7, -620, L7, 30).set({ flip: -1 });
  P.at(Math.max(P.t, T_GIFT)).walkTo(-740, { d: 0.5 }).hands([[0.5, -0.1], [1.25, -0.2]], 0.2).expr('happy').wait(0.4);
  item(PITEM, P.t, null); MOLE_GEM.push([P.t, 1]); cue(P.t, 'cheer_chime', 0.7);
  MOLE.at(Math.max(MOLE.t, P.t)).set({ hands: 'hold', expr: 'touched' }); fx('hearts2', P.t + 0.2, P.t + 2.0, { x: -620, y: L7 - 300 });
  P.hands(null, 0.2).expr('happy').vo('giggle').wait(0.6);
}
// greedy Grim swipes the mole's diamond too
const T_SWIPE = Math.max(T_FULL + 1.7, MOLE.t + 1.6);
{
  G.at(T_SWIPE - 1.6).expr('evil').look('pip').wait(0.3).run(-420, { d: 1.0 }).hands([[-1.2, -0.2], [0.6, 0.5]], 0.1).cue('whoosh', 0.8);
  MOLE_GEM.push([G.t, 0]); cue(G.t, 'pop', 0.6, 1.4);
  G.expr('laugh').vo('laugh').hands(null, 0.2).run(700, { d: 1.0 });
  SACKK.push([G.t - 1.0, 1.0], [G.t - 0.7, 1.08, E.back]);
  AT(MOLE, T_SWIPE - 0.6, m => m.set({ hands: 'up', expr: 'shock' }));
  AT(MOLE, T_SWIPE + 0.4, m => m.set({ hands: 'rest', expr: 'sad' }));
  AT(P, T_SWIPE - 0.6, p => p.expr('shock').look('grim'));
  AT(P, T_SWIPE + 0.5, p => p.expr('angry').vo('hmph'));
  // the sack is so heavy he can barely walk
  G.expr('strain').vo('strain', { d: 1.2 }).walkTo(1150, { d: 2.4, stride: 50 });
}
const HX = 1500;                                            // the floor gives way here
const T_TOSS = G.t + 0.4, T_CRACK = T_TOSS + 0.9, T_BREAK = T_CRACK + 1.4;
{
  // Pip's idea: one more tiny diamond for the greedy one
  P.at(Math.max(P.t, T_SWIPE + 1.2)).look(null).expr('evil').vo('hum', { pitch: 1.2 }).hands([[0.6, 0.9], [0.5, 1.0]], 0.2).wait(0.3);
  item(PITEM, P.t, 'diamond'); P.hands(null, 0.2).run(700, { d: 0.9 });
  G.walkTo(HX - 60, { d: 1.0, stride: 45 }).expr('strain');
  P.at(Math.max(P.t, T_TOSS - 0.3)).hands([[-0.4, 0.2], [1.2, -1.0]], 0.12).cue('whoosh', 0.5);
  item(PITEM, T_TOSS, null); fx('tossGem', T_TOSS, T_TOSS + 0.6, { x0: P.x + 100, y0: L7 - 250 });
  cue(T_TOSS + 0.6, 'tink', 0.9, 1.6);
  cue(T_CRACK, 'creak', 0.9); cue(T_CRACK + 0.5, 'crunch', 0.8); cue(T_CRACK + 1.0, 'crunch', 1);
  fx('crack', T_CRACK, T_BREAK + 0.2, { x: HX });
  G.at(Math.max(G.t, T_CRACK)).expr('confused').look([HX, L7 + 50]).wait(0.8).expr('shock').look(null).vo('uhoh');
  P.at(Math.max(P.t, T_CRACK)).hands(null, 0.2).expr('happy').wait(0.6).expr('laugh');
}
// the floor breaks — down he goes, sack and all; the mole's diamond pops out to Pip
const CX = 300, CY = 23700, CRX = 1250, CRY = 1500, NPL = 12, W8 = -0.16;   // mantle convection cell
let PL_T0 = 0;                                                  // set below: plate 0 is under the hole when Grim lands
const plTheta = (k, t) => -0.3 + (TAU * k) / NPL + W8 * (t - PL_T0);
const plate = (k, t) => { const a = plTheta(k, t); return [CX + CRX * Math.cos(a), CY + CRY * Math.sin(a)]; };
const PTOP = 44;                                                // plate top above its centre
const T_GLAND8 = T_BREAK + Math.sqrt(2 * (plate(0, 0)[1] - L7) / 2600) + 0.02;
PL_T0 = T_GLAND8;
{
  G.at(T_BREAK).set({ on: undefined }).path(T_GLAND8 - T_BREAK, t => { const k = seg(t, T_BREAK, T_GLAND8), p = plate(0, T_GLAND8); return { x: lerp(HX - 60, p[0], k), y: L7 + (p[1] - PTOP - L7) * k * k, air: true, rot: Math.sin(k * 8) * 0.3 }; });
  G.vo('scream', { dt: -T_GLAND8 + T_BREAK + 0.05, d: 1.0 }).expr('scared', -T_GLAND8 + T_BREAK);
  cue(T_BREAK, 'crash', 1.1); cue(T_BREAK, 'shatter', 0.6); addShake(T_BREAK, 14, 0.5);
  AT(P, T_BREAK + 0.1, p => p.expr('shock').vo('gasp'));
  MOLE_GEM.push([T_BREAK + 1.3, 1]); fx('gemBack', T_BREAK + 0.2, T_BREAK + 1.3, { x0: HX, y0: L7 - 100 });
  AT(MOLE, T_BREAK + 1.3, m => m.set({ hands: 'hold', expr: 'joy' }));
  cue(T_BREAK + 1.3, 'cheer_chime', 0.8); fx('hearts2', T_BREAK + 1.4, T_BREAK + 3.0, { x: MOLE.pos(T_BREAK + 1.3).x, y: L7 - 300 });
  AT(P, T_BREAK + 1.5, p => p.expr('laugh').vo('laugh'));
}

// ------------------------------- layer 8: the lower mantle (convection escalator) ---------------
const onPlate = (k, dx = 0) => t => { const p = plate(k, t); return { x: p[0] + dx, y: p[1] - PTOP, air: false }; };
const T_A8 = T_GLAND8;
card(T_A8 + 0.8, 8, 8);
// Grim rides plate 0 — it goes UP. He hops down to the next plate… which also goes up. Escalator!
const GHOPS = [];
{
  G.set({ on: 'plate', noLean: true }).path(1.6, onPlate(0, 40)).expr('confused').look([CX, CY - CRY - 300]);
  AT(G, T_A8 + 0.9, g => g.expr('shock').vo('uhoh'));
  let k = 0;
  for (let n = 0; n < 4; n++) {
    k++; const d = 0.55 + n * 0.05, tl = G.t + d, q = plate(k, tl);
    G.set({ noLean: undefined }).look(null).expr('determined').jumpTo(q[0] + 40, q[1] - PTOP, { h: 110, d, on: 'plate' }).expr(n < 2 ? 'strain' : 'angry');
    G.set({ noLean: true }).path(1.5 - n * 0.1, onPlate(k, 40)); GHOPS.push(tl);
    if (n === 1) G.vo('grr', { dt: -0.8, d: 0.5 });
  }
  // drop diamonds to get lighter … still going up; then throw the whole sack away
  G.path(2.6, onPlate(k, 40)).expr('strain');
  AT(G, G.t - 2.4, g => g.hands([[1.1, -0.6], [0.4, 0.3]], 0.15));
  for (let i = 0; i < 4; i++) { const tt = G.t - 2.2 + i * 0.5; cue(tt, 'tink', 0.6, 1.3 - i * 0.1); fx('gemDrop', tt, tt + 1.4, { seed: i, k }); }
  SACKK.push([G.t - 2.4, 1.08], [G.t, 0.8]);
  G.hands([[-0.3, -1.5], [1.0, -1.5]], 0.2).expr('angry').vo('strain', { d: 0.7 }).path(0.8, onPlate(k, 40));
  G.hands([[0.6, -0.6], [1.4, -0.2]], 0.1).cue('whoosh_big', 0.8).vo('hmph');
  item(GITEM, G.t, null); fx('sackFall', G.t, G.t + 2.4, { k });
  G.path(1.0, onPlate(k, 40)).hands(null, 0.3).expr('shock').look([plate(k, G.t)[0] + 300, CY + CRY + 400]);
}
// …then he jumps after the sack, all the way down through the bottom of the mantle
const T_GJUMP8 = G.t;
const L8 = LN[8], GX8 = 1700;
{
  const p0 = plate(GHOPS.length, T_GJUMP8), y0 = p0[1] - PTOP, x0 = p0[0] + 40;
  const tf = Math.sqrt(2 * (L8 - y0) / 2600) * 1.1;
  G.set({ noLean: undefined }).vo('scream', { d: 1.4 }).path(tf, t => { const k = seg(t, T_GJUMP8, T_GJUMP8 + tf); return { x: lerp(x0, GX8, k), y: y0 - 120 * Math.sin(Math.PI * Math.min(1, k * 2.5)) * (k < 0.4 ? 1 : 0) + (L8 - y0) * k * k, rot: k * 4 * TAU, air: k < 1 }; });
  G.set({ on: undefined }).expr('angry').set({ dizzy: 1 }, 0);
  dpTunnel(GX8, CY + 600, dpTop(8) + 80, T_GJUMP8 + tf * 0.6, T_GJUMP8 + tf * 0.85, 300);
  cue(G.t, 'thud', 1.1); addShake(G.t, 14, 0.4);
}
const T_G8 = G.t;
// the pod follows him down the hole and the gap (it lands next to him)
{
  POD.at(Math.max(POD.t, T_BREAK + 1.8)).set({ spin: 1, lights: 1 }).hop(0.7, HX, L7 - POD_SEAT, 220).move(0.6, HX, L7 + 600, 'i');
  POD.set({ vis: 0 }).move(Math.max(0.1, T_G8 - 0.8 - POD.t - 0.01), GX8 - 220, dpTop(8) - 300, 'lin').set({ vis: 1 }).fall(GX8 - 220, L8 - POD_SEAT).shake(0.3, 6).set({ spin: 0 });
}
// Pip and the mole dig down too and land on a plate that goes DOWN: a lazy ride with a snack
const DIGX7 = 760;
const T_DIG8 = Math.max(P.t, MOLE.t, T_BREAK + 3.2);
const KP = 0;                                                  // their plate
{
  MOLE.at(T_DIG8 - 1.4).set({ hands: 'rest', expr: 'determined' }).hop(0.7, DIGX7, L7, 60);
  P.at(T_DIG8 - 1.2).expr('excited').run(DIGX7 - 60, { d: 0.5 }).jumpTo(DIGX7, L7 - 230, { h: 130, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15);
  const t0 = Math.max(MOLE.t, P.t) + 0.05;
  MOLE.at(t0).set({ hands: 'dig', expr: 'determined' }).move(0.35, DIGX7, L7 - 30, 'o', Math.PI).move(2.0, DIGX7, dpBot(7) + 120, 'lin', Math.PI);
  dpTunnel(DIGX7, L7 + 10, dpBot(7) + 200, t0 + 0.3, t0 + 2.35, 270);
  for (let k = 0; k < 2; k += 0.5) cue(t0 + 0.3 + k, 'dig', 0.5, 1);
  tailRide(P, MOLE.t - P.t);
  // drop onto plate KP
  const tl = MOLE.t + 0.7, q = plate(KP, tl);
  MOLE.set({ hands: 'up', expr: 'joy' }).hop(0.7, q[0] + 60, q[1] - PTOP, 40, TAU).set({ hands: 'rest' }).move(0.01, q[0] + 60, q[1] - PTOP, 'lin', 0);
  P.set({ on: undefined, noLean: undefined }).jumpTo(q[0] - 70, q[1] - PTOP, { h: 60, d: 0.7, antic: false, on: 'plate' }).expr('happy');
}
const T_RIDE8 = P.t;
const T_DIG9 = T_RIDE8 + 18;
{
  P.set({ noLean: true }).path(T_DIG9 - T_RIDE8, onPlate(KP, -70));
  MOLE.path(T_DIG9 - MOLE.t, t => { const p = onPlate(KP, 60)(t); return { x: p.x, y: p.y }; });
  // a snack on the way down: the mole shares a carrot
  AT(MOLE, T_RIDE8 + 1.4, m => m.set({ hands: 'hold', expr: 'happy' }));
  item(PITEM, T_RIDE8 + 2.2, 'carrot'); cue(T_RIDE8 + 2.2, 'carrot_pop', 0.7);
  AT(MOLE, T_RIDE8 + 2.2, m => m.set({ hands: 'rest' }));
  AT(P, T_RIDE8 + 2.0, p => p.expr('joy').hands([[0.2, -0.2], [1.0, 0.1]], 0.2));
  for (let k = 0; k < 4; k++) { const tt = T_RIDE8 + 3.2 + k * 0.8; AT(P, tt, p => p.expr('chew').cue('munch', 0.6)); }
  AT(P, T_RIDE8 + 6.6, p => p.expr('happy').hands(null, 0.3));
  item(PITEM, T_RIDE8 + 6.6, null);
  // they wave across at Grim on the up-escalator
  AT(P, T_RIDE8 + 7.4, p => p.look('grim').hands([[-0.5, 0.2], [1.2, -1.2]], 0.2).vo('giggle'));
  AT(P, T_RIDE8 + 8.8, p => p.hands(null, 0.3).look(null).expr('laugh'));
  AT(MOLE, T_RIDE8 + 7.5, m => m.set({ hands: 'wave', expr: 'laugh' }).set({ hands: 'rest', expr: 'happy' }, 1.6));
  AT(P, T_RIDE8 + 11.5, p => p.expr('touched').vo('hum', { d: 1.0 }));
}
music(T_BREAK, T_DIG9, 'hang');
gauge(T_BREAK, T_DIG9 + 1);

// ------------------------------- s4 drawing ------------------------------------------------------
// lava river (trough behind, surface in front so riders and Grim sink into it)
BACK.push((t, c) => {
  if (!near(6, c)) return;
  rr(RIV[0], L6 - 30, RIV[1] - RIV[0], 360, 40, '#2a0806', 7);
  // salamander rock on the far bank
  ell(RIV[1] + 140, L6 - 30, 120, 50, '#4a1a14', 6);
});
FRONT.push((t, c) => {
  if (!near(6, c)) return;
  dpLiquid(RIV[0] + 10, RIV[1] - 10, LV, t, ['#ffe27a', '#ff8a1a', '#c02a08'], { amp: 9, sp: 1.6, glow: '255,140,40', bubbles: 4, bubCol: '#ffd24a', rim: '#ffe89a' });
  // the basalt raft
  if (RAFT.get('vis', t)) { const r = RAFT.pos(t); rr(r.x - 170, r.y - 56, 340, 70, 24, '#3a2e34', 7); for (let k = -2; k <= 2; k++) poly([r.x + k * 66 - 26, r.y - 50, r.x + k * 66 + 26, r.y - 50, r.x + k * 66 + 14, r.y - 20, r.x + k * 66 - 14, r.y - 20], '#4a3e48', 3); }
  // the big bubble under Grim
  const b = seg(t, T_BUB, T_POP);
  if (b > 0 && t < T_POP) { const r = 60 + 280 * E.i2(b); ell(GTUB, LV + 10 - r * 0.45, r * 1.1, r * 0.7, rgrad(GTUB - r * 0.3, LV - r * 0.7, r * 1.2, ['#fff6b0', '#ffb030', '#ff5a10']), 7); ell(GTUB - r * 0.4, LV - r * 0.65, r * 0.25, r * 0.12, 'rgba(255,255,255,.55)', 0); }
  // salamanders
  for (const S of SALS) { let i = 0; while (i < S.length - 1 && S[i + 1][0] <= t) i++; const a = S[i], b2 = S[Math.min(i + 1, S.length - 1)]; if (!a[4]) continue;
    const k = b2[0] > a[0] ? E.io(seg(t, a[0], b2[0])) : 0, x = lerp(a[1], b2[1], k), y = lerp(a[2], b2[2], k) - 50 * Math.sin(Math.PI * k);
    const onG = t > T_TUB + 1 && t < T_OUT6 + 3 && Math.abs(y - (LV - 120)) < 130 && Math.abs(x - GTUB) < 200;
    const gp = TRACKS.grim.posAt(t), dx = onG ? gp.x - GTUB : 0, dy = onG ? gp.y - (LV + 75) : 0;
    if (t > T_POP && t < T_OUT6 && Math.abs(dy) > 400) continue;
    dpSalamander(x + dx, y + dy, 0.75, t, a[3], S === SALS[2] ? 1 : 0); }
});
// worm sweat
FXD.sweat = (f, t, a) => { const p = wormPt(t, WN - 1); for (let i = 0; i < 3; i++) { const q = (a * 1.2 + i / 3) % 1; withAlpha(1 - q, () => ell(p[0] + (i - 1) * 90, p[1] - 140 + q * 200, 14, 22, '#8fd8ff', 4)); } };
FXD.lavaSplash = (f, t) => blobs(f.x, f.y, f.t0, t, f.n || 20, f.big ? 1600 : 1100, f.seed || 1, undefined, 1.3, 2600, f.big ? 1.4 : 1);
FXD.lavaBall = (f, t, a, k) => {
  // up from Grim's hand to the raft, batted back down onto Grim's face
  const gx = GTUB + 60, gy = LV - 240, r = RAFT.pos(f.t0 + 0.4), mx = r.x - 60, my = LV - 260;
  const p = k < 0.42 ? arc(k, 0, 0.42, gx, gy, mx, my, 260) : arc(k, 0.42, 1, mx, my, GTUB, LV - 140, 120);
  ell(p.x, p.y, 34, 30, rgrad(p.x - 10, p.y - 10, 34, ['#fff6b0', '#ff9a20', '#e04a08']), 5);
  if (k > 0.98) blobs(GTUB, LV - 140, f.t1, t, 12, 500, 4);
};
FXD.rocks = (f, t, a) => { for (let i = 0; i < 9; i++) { const h1 = hash(i * 13 + 2), x = f.x + (h1 - 0.5) * 300 + (h1 - 0.5) * 300 * a, y = f.y + 900 * a * a + i * 4; X.save(); X.translate(x, y); X.rotate(a * 6 + i); poly([-22, -14, 18, -20, 24, 12, -10, 20], '#4a1a14', 4); X.restore(); } dust(f.x, f.y, f.t0, t, 6, 70, '#a8706a'); };
FXD.hearts2 = (f, t) => hearts(f.x, f.y, f.t0, t, 5);
FXD.tossGem = (f, t, a, k) => { const p = arc(k, 0, 1, f.x0, f.y0, HX - 60, L7 - 480, 260); dpDiamond(p.x, p.y, 18, t, 1); };
FXD.gemBack = (f, t, a, k) => { const m = MOLE.pos(f.t1), p = arc(k, 0, 1, f.x0, f.y0, m.x + 60, m.y - 130, 520); dpDiamond(p.x, p.y, 22, t, 1); sparkles(p.x, p.y, f.t0, t, 5, 80); };
FXD.crack = (f, t, a) => { const k = E.o(clamp(a / 1.4)); X.save(); X.strokeStyle = '#140806'; X.lineWidth = 10; X.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const ang = Math.PI * (0.1 + 0.8 * i / 5), l = 260 * k * (0.6 + 0.4 * hash(i)); X.beginPath(); X.moveTo(f.x, L7 + 8); X.lineTo(f.x + Math.cos(ang) * l * 0.5, L7 + 8 + Math.sin(ang) * l * 0.15); X.lineTo(f.x + Math.cos(ang) * l, L7 + 8 + Math.sin(ang) * l * 0.25); X.stroke(); }
  X.restore(); if (t > T_BREAK) { const b = seg(t, T_BREAK, T_BREAK + 0.3); ell(f.x, L7 + 30, 260 * b, 90 * b, '#140806', 0); } };
FXD.gemDrop = (f, t, a) => { const g = TRACKS.grim.posAt(f.t0); dpDiamond(g.x + 120 + f.seed * 20, g.y - 160 + 1300 * a * a, 16, t, f.seed); };
FXD.sackFall = (f, t, a) => { const g = TRACKS.grim.posAt(f.t0); const x = g.x + 140 + 260 * a, y = g.y - 200 + 1200 * a * a; X.save(); X.translate(x, y); X.rotate(a * 5); ell(0, 0, 150, 140, '#c8a070', 7); line(0, -140, 0, -200, '#8a6a3a', 8); for (let k = 0; k < 4; k++) dpDiamond((k - 1.5) * 50, -130, 20, t, k); X.restore(); };
// the mole's diamond
CAST_FRONT.push((t) => { if (stepv(MOLE_GEM, t) !== 1) return; const m = moleAt(t); if (!m.vis || Math.abs(m.rot) > 0.3) return; dpDiamond(m.x + (m.flip || 1) * 0, m.y - 150, 24, t, 1); });
// the mantle: a huge glowing cavity with the convection plates
BACK.push((t, c) => {
  const vh = H / c.z; if (c.y + vh / 2 < CY - CRY - 700 || c.y - vh / 2 > CY + CRY + 900) return;
  X.save(); X.beginPath(); X.ellipse(CX, CY, CRX + 560, CRY + 520, 0, 0, TAU); X.fillStyle = rgrad(CX, CY, CRX + 600, ['#ffb84a', '#ff7a1a', '#c8400a', '#6a1a08']); X.fill();
  X.strokeStyle = 'rgba(20,6,4,.85)'; X.lineWidth = 36; X.stroke(); X.clip();
  // slow flowing streaks (the rock "flows")
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU + W8 * t * 0.7, r1 = 0.35 + 0.6 * hash(i * 5); X.beginPath(); X.ellipse(CX, CY, CRX * r1 + 200, CRY * r1 + 220, 0, a, a + 0.5); X.strokeStyle = `rgba(255,220,140,${0.12 + 0.12 * hash(i)})`; X.lineWidth = 18 + 20 * hash(i * 3); X.stroke(); }
  // the arrows of the flow (big, soft)
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6, x = CX + CRX * 0.55 * Math.cos(a), y = CY + CRY * 0.55 * Math.sin(a), d = a - Math.PI / 2; X.save(); X.translate(x, y); X.rotate(d); poly([-60, -26, 30, -26, 30, -56, 90, 0, 30, 56, 30, 26, -60, 26], 'rgba(255,240,200,.25)', 0); X.restore(); }
  // rock blobs drifting with the flow, glowing veins, rising plume bubbles
  for (let i = 0; i < 46; i++) { const rf = 0.12 + 0.95 * hash(i * 3 + 1), a = hash(i * 7) * TAU + W8 * t * (0.6 + 0.6 * hash(i)), x = CX + (CRX + 300) * rf * Math.cos(a), y = CY + (CRY + 300) * rf * Math.sin(a), s = 34 + 70 * hash(i * 11);
    ell(x, y, s, s * 0.72, i % 3 ? '#b8461a' : '#8a2a10', 6, a); ell(x - s * 0.3, y - s * 0.3, s * 0.3, s * 0.14, 'rgba(255,220,160,.35)', 0, a); }
  for (let i = 0; i < 10; i++) { const x0 = CX - CRX + hash(i * 5) * 2 * CRX, ph = (t * 0.08 + hash(i)) % 1; X.beginPath(); X.moveTo(x0, CY + CRY); X.bezierCurveTo(x0 + 120, CY + 400, x0 - 160, CY - 300, x0 + 60 * Math.sin(i), CY - CRY); X.strokeStyle = 'rgba(255,240,150,.18)'; X.lineWidth = 14; X.setLineDash([120, 90]); X.lineDashOffset = -ph * 420; X.stroke(); X.setLineDash([]); }
  for (let i = 0; i < 14; i++) { const q = (t * 0.06 + hash(i * 9)) % 1, x = CX + (hash(i * 4) - 0.5) * 2 * CRX * 0.8 + Math.sin(t + i) * 30, y = CY + CRY - q * 2 * CRY; withAlpha(Math.sin(Math.PI * q), () => { circ(x, y, 26 + 30 * hash(i), 'rgba(255,236,170,.55)', 5); }); }
  dpGlowDot(CX, CY, 1500, '255,200,120', 0.35);
  X.restore();
  // plates
  for (let k = 0; k < NPL; k++) { const [x, y] = plate(k, t); rr(x - 190, y - PTOP, 380, 110, 34, '#4a2e2e', 8); rr(x - 176, y - PTOP + 6, 352, 28, 14, '#7a5050', 0); for (let j = -1; j <= 1; j++) { circ(x + j * 110, y + 24, 12, '#2a1616', 0); } poly([x - 190, y + 40, x - 120, y + 120, x - 40, y + 66, x + 40, y + 140, x + 130, y + 70, x + 190, y + 40], '#4a2e2e', 7); dpGlowDot(x, y + 60, 160, '255,140,40', 0.4); }
});
// shots
{
  fol(T_A6 - 0.2, t => [wormPt(t, WN - 1).concat(300), ...pipPt(260)(t)], { size: 0.5, follow: 0.3, ease: 0.6 });
  fol(T_A6 + 2.4, t => [...pipPt(260)(t), ...molePt(240)(t)], { size: 0.36, follow: 0.3, ease: 0.7 });
  fol(T_A6 + 4.6, t => [...grimPt(260)(t), [GTUB, LV, 260]], { size: 0.36, follow: 0.3, ease: 0.8 });
  fol(T_TUB + 1.4, grimPt(240), { size: 0.27, follow: 0.3, ease: 0.6 });
  fol(T_SAL + 0.5, t => [...pipPt(220)(t), ...molePt(220)(t), [900, L6 - 60, 200]], { size: 0.42, follow: 0.3, ease: 0.7 });
  fol(T_SAIL + 0.4, t => [...pipPt(220)(t), ...grimPt(220)(t)], { size: 0.45, follow: 0.3, ease: 0.8 });
  fol(T_BUB + 0.6, t => [[GTUB, LV - 160, 380], ...pipPt(200)(t)], { size: 0.45, follow: 0.2, ease: 0.6 });
  shot(T_POP - 0.1, { x: GTUB, y: (LV + CEIL_Y) / 2 - 40, z: 0.5, ease: 0.25 });
  fol(T_CEIL + 1.4, t => [[GTUB, CEIL_Y - 150, 260], ...pipPt(220)(t)], { size: 0.5, follow: 0.2, ease: 0.7 });
  fol(T_DROP6 + 0.2, t => [[GTUB, LV - 100, 300], ...pipPt(220)(t)], { size: 0.45, follow: 0.2, ease: 0.5 });
  fol(T_OUT6, t => [...podPt(300)(t), ...molePt(260)(t)], { size: 0.5, follow: 0.3, ease: 0.8 });
  fol(T_DIG7 + 0.4, t => [...molePt(300)(t), ...podPt(300)(t)], { size: 0.5, follow: 0.4, ease: 0.6 });
  fol(T_A7 - 0.4, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.4, follow: 0.3, ease: 0.6 });
  shot(T_A7 + 2.0, { x: 300, y: L7 - 420, z: 0.62, ease: 0.8 });
  fol(T_GRAB, grimPt(320), { size: 0.36, follow: 0.4, ease: 0.6 });
  fol(T_GIFT - 0.4, t => [...pipPt(240)(t), ...molePt(240)(t)], { size: 0.34, follow: 0.3, ease: 0.6 });
  fol(T_SWIPE - 1.6, t => [...grimPt(260)(t), ...molePt(240)(t)], { size: 0.45, follow: 0.35, ease: 0.6 });
  fol(T_SWIPE + 1.2, t => [...grimPt(280)(t), ...pipPt(240)(t)], { size: 0.45, follow: 0.35, ease: 0.7 });
  fol(T_CRACK - 0.2, t => [[HX, L7 - 140, 340], ...pipPt(220)(t)], { size: 0.4, follow: 0.25, ease: 0.5 });
  fol(T_BREAK + 0.2, t => [...grimPt(260)(t)], { size: 0.3, follow: 0.5, ease: 0.3 });
  fol(T_A8 + 0.6, t => [...grimPt(300)(t), [CX + CRX, CY - 400, 300]], { size: 0.5, follow: 0.4, ease: 0.6 });
  fol(T_DIG8 - 1.0, t => [...molePt(300)(t), ...pipPt(260)(t)], { size: 0.45, follow: 0.35, ease: 0.6 });
  fol(T_RIDE8 + 0.5, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.36, follow: 0.4, ease: 0.6 });
  fol(T_RIDE8 + 6.8, t => [...pipPt(260)(t), ...grimPt(260)(t)], { size: 0.62, follow: 0.4, ease: 0.8 });
  fol(T_GJUMP8 - 0.3, grimPt(300), { size: 0.34, follow: 0.6, ease: 0.4 });
  fol(T_G8 + 1.0, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.45, follow: 0.4, ease: 0.7 });
}
QA_IGNORE.push({ check: 'floating', who: 'pip', t0: T_A6 - 0.5, t1: T_A6 + 1 }, { check: 'floating', who: 'pip', t0: T_PUSH + 1.5, t1: T_DOCK + 0.8 }, { check: 'sunk', who: 'grim', t0: T_TUB, t1: T_OUT6 + 0.8 },
  { check: 'floating', who: 'grim', t0: T_BUB, t1: T_OUT6 + 0.8 }, { check: 'floating', who: 'grim', t0: T_BREAK - 0.2, t1: T_G8 + 0.2 }, { check: 'floating', who: 'pip', t0: T_DIG8, t1: T_DIG9 + 4 }, { check: 'sunk', who: 'pip', t0: T_DIG8, t1: T_DIG9 + 4 });
