'use strict';
// ===========================================================================
//  s6 · the geyser ride home: a jet from the centre carries everyone up through every layer
//       (a stop and a small gag in each), stalls in the mantle (the plates carry them up), bursts out
//       in the garden. Ending: Pip keeps the gem as a garden lamp; the worm loves Grim. Then a recap.
// ===========================================================================
const JX = 400;                                                // the geyser column
const JK = [[T_JET, S0.y + 40]];                                // jet head keyframes [t, y, ease]
const JOFF = [];                                                // [t0, t1] the column is off
const gz = k => 0.35 * k + 0.65 * E.io(k);
const jetTo = (d, y, e = gz) => { const t = JK[JK.length - 1][0] + d; JK.push([t, y, e]); return t; };
const jetHold = d => { const l = JK[JK.length - 1]; JK.push([l[0] + d, l[1], E.lin]); return l[0] + d; };
const jh = t => kf(t, JK);
// stops (head y) with dwell times; each leg ~1.9 s
const STOP = {};
STOP.c9 = jetTo(2.2, L9 - 450); jetHold(3.0);
STOP.c8 = jetTo(1.9, L8 - 450); jetHold(5.2);
STOP.c7m = jetTo(1.9, CY - 200);                                // the mantle: the jet stalls here
// riders sit on the dome on top of the column
const DOME = { g: [10, -30], p: [-150, 30], m: [160, 30] };
const onJet = (dx, dy, sw = 1) => t => ({ x: JX + dx + Math.sin(t * 3 + dx) * 10 * sw, y: jh(t) + dy + Math.sin(t * 5) * 6, air: true });
const blendTo = (x0, y0, f, t0, d) => t => { const k = E.io(seg(t, t0, t0 + d)), p = f(t); return { x: lerp(x0, p.x, k), y: lerp(y0, p.y, k), rot: p.rot || 0, air: true }; };
{
  // the jet erupts under Grim first; Pip and the mole are swept onto the dome
  cue(T_JET, 'geyser', 1.3); cue(T_JET, 'boom', 0.8); addShake(T_JET, 18, 0.8); camPunch(T_JET, 0.1);
  G.at(Math.max(G.t, T_JET)).set({ on: 'jet', noLean: true }).expr('scared').vo('scream', { d: 1.0 });
  G.path(STOP.c7m + 1.6 - G.t, blendTo(G.x, G.y, onJet(...DOME.g), G.t, 0.6));
  P.at(Math.max(P.t, T_JET + 0.2)).set({ on: 'jet', noLean: true }).expr('shock').vo('whoa');
  P.path(STOP.c7m + 1.6 - P.t, blendTo(P.x, P.y, onJet(...DOME.p), P.t, 1.0));
  MOLE.at(Math.max(MOLE.t, T_JET + 0.3)).set({ expr: 'shock', hands: 'up' }); { const s = MOLE.t, q = MOLE.pos(s), f = onJet(...DOME.m); MOLE.path(STOP.c7m + 1.6 - s, t => { const k = E.io(seg(t, s, s + 1.0)), p = f(t); return { x: lerp(q.x, p.x, k), y: lerp(q.y, p.y, k), rot: lerp(q.rot, Math.round(q.rot / TAU) * TAU, k) }; }); }
  AT(P, T_JET + 1.6, p => p.expr('excited').hands([[-1.3, -0.9], [1.3, -0.9]], 0.2).vo('yay'));
  AT(MOLE, T_JET + 1.7, m => m.set({ expr: 'joy', hands: 'cheer' }));
  AT(G, T_JET + 1.8, g => g.expr('happy').hands([[0.2, -1.5], [0.6, -1.4]], 0.2));
  // inner core: steam; outer core: Grim shows off the gem, the magnet pillar grabs the mole's helmet again
  AT(G, STOP.c9 + 0.5, g => g.expr('laugh').vo('laugh'));
  AT(P, STOP.c9 + 1.2, p => p.expr('bored').look('grim'));
  AT(P, STOP.c9 + 2.4, p => p.look(null).expr('happy'));
  AT(MOLE, STOP.c8 + 0.6, m => m.set({ expr: 'shock', hands: 'up' }));
  AT(P, STOP.c8 + 0.8, p => p.expr('shock').hands([[1.4, 0.1], [1.4, -0.2]], 0.15).vo('strain', { d: 0.8 }));
  AT(P, STOP.c8 + 3.4, p => p.expr('laugh').hands(null, 0.3));
  AT(MOLE, STOP.c8 + 3.3, m => m.set({ expr: 'laugh', hands: 'rest' }));
  cue(STOP.c8 + 0.6, 'magnet', 0.8); cue(STOP.c8 + 3.2, 'pop', 0.7);
  fx('helmetPull', STOP.c8 + 0.6, STOP.c8 + 3.3, {});
  gauge(T_JET, 9e9);
  music(T_JET, STOP.c7m, 'chase');
}
// ------------------------------- the mantle: the jet stalls; everyone drops onto the plates --------
const T_ST = STOP.c7m, T_SPUT = T_ST + 1.6;
JK.push([T_ST + 0.8, CY - 160, E.io], [T_SPUT, CY - 220, E.io], [T_SPUT + 1.4, CY + CRY + 400, E.i]);
JOFF.push([T_SPUT + 1.4, 9e9]);                                // re-opened below
const nearestPlate = (x, y, t, skip = -1) => { let best = 0, bd = 1e9; for (let k = 0; k < NPL; k++) { if (k === skip) continue; const p = plate(k, t), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = k; } } return best; };
const T_PL = T_SPUT + 1.0;                                      // they land on the bottom plates
const KPP = nearestPlate(JX - 60, CY + CRY, T_PL), KPG = nearestPlate(JX - 650, CY + CRY - 100, T_PL + 0.2, KPP);
{
  AT(G, T_ST + 0.6, g => g.expr('confused').look([JX, CY + 200]));
  cue(T_ST + 0.8, 'deflate', 0.9); cue(T_SPUT, 'steam', 0.8, 0.7);
  AT(P, T_ST + 0.9, p => p.expr('confused')); AT(MOLE, T_ST + 0.9, m => m.set({ expr: 'confused', hands: 'rest' }));
  AT(G, T_SPUT - 0.3, g => g.expr('shock').vo('uhoh'));
  AT(P, T_SPUT - 0.2, p => p.expr('scared').vo('gasp'));
  const q1 = plate(KPP, T_PL), q2 = plate(KPG, T_PL + 0.2);
  P.set({ noLean: undefined }).fall(q1[0] - 70, q1[1] - PTOP, { landSfx: 'thud' }).set({ on: 'plate' });
  { const s = MOLE.t, q = MOLE.pos(s); MOLE.fall(q1[0] + 60, q1[1] - PTOP, Math.round(q.rot / TAU) * TAU).set({ expr: 'confused', hands: 'rest' }); }
  G.set({ noLean: undefined }).fall(q2[0] + 40, q2[1] - PTOP, { landSfx: 'thud' }).set({ on: 'plate' }).expr('angry');
}
// the plates carry them up the rising side (Grim's escalator, but now it helps): Pip one plate ahead of Grim
const thP = k => t => plTheta(k, t);
const tAt = (k, th) => { // time when plate k reaches angle th (mod 2π, after T_PL)
  let a = plTheta(k, T_PL), dth = a - th; while (dth < 0) dth += TAU; while (dth > TAU) dth -= TAU; return T_PL + dth / -W8;
};
const T_TOP = tAt(KPP, -Math.PI / 2 + 0.06);                    // Pip's plate passes under the jet hole at the top
{
  const s = P.t; P.set({ noLean: true }).path(T_TOP - s, onPlate(KPP, -70));
  MOLE.path(T_TOP - MOLE.t, t => { const p = onPlate(KPP, 60)(t); return { x: p.x, y: p.y }; });
  // lazy ride: lie back, yawn, a wave to Grim who's stuck on the plate behind and getting angrier
  AT(P, s + 1.0, p => p.expr('happy').vo('hum', { d: 1.2 }));
  AT(MOLE, s + 1.2, m => m.set({ expr: 'sleep', hands: 'rest' }));
  cue(s + 1.6, 'yawn', 0.6);
  AT(P, s + 5.0, p => p.look('grim').hands([[-0.5, 0.2], [1.2, -1.2]], 0.2).vo('giggle').hands(null, 0.3, 1.4));
  AT(P, s + 9.0, p => p.look(null).expr('touched'));
  AT(MOLE, s + 10.0, m => m.set({ expr: 'happy', hands: 'rest' }));
  AT(P, T_TOP - 2.2, p => p.expr('excited').look([JX, CY - CRY - 300]));
  AT(MOLE, T_TOP - 2.0, m => m.set({ expr: 'excited', hands: 'point' }));
  // Grim: shows the gem off, then realises the jet will leave without him and hops forward plate to plate
  G.set({ noLean: true }).path(4.0, onPlate(KPG, 40));
  AT(G, G.t - 3.0, g => g.expr('evil').hands([[0.2, -1.5], [0.6, -1.4]], 0.2).vo('laugh'));
  AT(G, G.t - 1.0, g => g.hands(null, 0.3));
  const tj = T_TOP - 1.4;
  G.path(tj - 0.9 - G.t, onPlate(KPG, 40));
  AT(G, tj - 3.0, g => g.expr('shock').look([JX, CY - CRY - 300]).vo('uhoh'));
  G.set({ noLean: undefined }).expr('determined'); { const q = plate(KPP, tj); G.jumpTo(q[0] + 10, q[1] - PTOP, { h: 260, d: 0.9, on: 'plate' }); }
  G.set({ noLean: true }).path(T_TOP - G.t, onPlate(KPP, 10)).expr('laugh');
  music(T_ST, T_PL, 'tension'); music(T_PL, T_TOP - 2.5, 'lounge'); music(T_TOP - 2.5, T_TOP, 'build');
}
// the jet re-erupts from below and carries them off again
const T_RE = T_TOP;
{
  JOFF[JOFF.length - 1][1] = T_RE - 0.5;
  const yTop = plate(KPP, T_RE)[1] - PTOP;
  JK.push([T_RE - 0.5, CY + CRY + 600, E.lin], [T_RE, yTop + 30, E.i]);
  cue(T_RE - 0.4, 'geyser', 1.2); cue(T_RE, 'boom', 0.8); addShake(T_RE, 16, 0.6); camPunch(T_RE, 0.08);
}
STOP.c7 = jetTo(2.0, L7 - 450); jetHold(4.0);
STOP.c6 = jetTo(1.9, L6 - 450); jetHold(6.0);
STOP.c5 = jetTo(1.9, L5 - 450); jetHold(8.4);
STOP.c4 = jetTo(1.9, L4 - 450); jetHold(4.0);
STOP.c3 = jetTo(1.9, L3 - 450); jetHold(7.0);
STOP.c2 = jetTo(1.9, L2 - 450); jetHold(5.2);
STOP.c1 = jetTo(1.9, L1 - 450); jetHold(7.0);
const T_SURF = jetTo(1.6, L0 - 120, E.i) + 0, T_PEAK = jetTo(0.9, L0 - 1000, E.o);
JK.push([T_PEAK + 0.6, L0 - 1000, E.lin], [T_PEAK + 3.4, L0 - 60, E.io]); JOFF.push([T_PEAK + 3.4, 9e9]);
{
  const gF = onJet(...DOME.g), pF = onJet(...DOME.p), mF = onJet(...DOME.m);
  G.at(T_RE).set({ on: 'jet' }); G.path(T_SURF + 0.3 - G.t, blendTo(G.x, G.y, gF, T_RE, 0.5));
  P.at(T_RE).set({ on: 'jet' }); P.path(STOP.c1 + 2.0 - P.t, blendTo(P.x, P.y, pF, T_RE, 0.5));
  { const s = T_RE, q = MOLE.pos(s); MOLE.at(s).path(STOP.c1 + 1.2 - s, t => { const k = E.io(seg(t, s, s + 0.5)), p = mF(t); return { x: lerp(q.x, p.x, k), y: lerp(q.y, p.y, k) }; }); }
  AT(P, T_RE + 0.2, p => p.expr('joy').vo('yay').hands([[-1.3, -0.9], [1.3, -0.9]], 0.2));
  AT(G, T_RE + 0.3, g => g.expr('scared').vo('whoa'));
  AT(G, T_RE + 1.6, g => g.expr('happy'));
  AT(P, T_RE + 1.6, p => p.hands(null, 0.3));
  music(T_RE, STOP.c6, 'chase');
}
// diamonds: high five
{
  const s = STOP.c7;
  AT(P, s + 0.6, p => p.look([JX + 160, L7 - 600]).expr('excited').hands([[0.9, -1.3], [0.4, -0.4]], 0.2));
  AT(MOLE, s + 0.6, m => m.set({ hands: 'up', expr: 'joy' }));
  cue(s + 0.95, 'clap', 1); fx('sparkleAt', s + 0.95, s + 1.8, { dx: 0, dy: -260 });
  AT(P, s + 1.6, p => p.hands(null, 0.3).expr('happy'));
  AT(MOLE, s + 1.6, m => m.set({ hands: 'hold', expr: 'happy' }));
  AT(G, s + 1.0, g => g.expr('bored'));
}
// magma: the salamanders wave from the bank; one leaps onto Grim's head (again)
const T_SALJ = STOP.c6 + 1.6;
{
  const s = STOP.c6;
  AT(P, s + 0.5, p => p.look([-600, L6]).hands([[-0.5, 0.2], [1.2, -1.2]], 0.2).vo('giggle').hands(null, 0.3, 1.4));
  AT(MOLE, s + 0.6, m => m.set({ hands: 'wave', expr: 'happy' }).set({ hands: 'hold' }, 1.6));
  fx('salJump', T_SALJ, T_SALJ + 0.8, {}); cue(T_SALJ, 'plop', 0.6, 1.4); cue(T_SALJ + 0.8, 'squish', 0.7);
  AT(G, T_SALJ + 0.8, g => g.expr('angry').impact(0.2).vo('grr', { d: 0.6 }));
  AT(G, T_SALJ + 2.4, g => g.expr('sad'));
  AT(P, T_SALJ + 1.0, p => p.expr('laugh').vo('laugh'));
}
// the worm: pops out of its hole, gives Pip his sandwich back — and licks Grim
const WHOLE = [DP_HOLES5[2][0], L5 + DP_HOLES5[2][1]];
const T_WIN = STOP.c5 + 0.4, T_SAND = T_WIN + 2.6, T_LICK = T_SAND + 2.2, T_WOUT = STOP.c5 + 8.2;
{
  WEMERGE.push([T_WIN, WHOLE[0], WHOLE[1]]);
  WORM.at(Math.max(WORM.t, T_WIN)).move(0.001, WHOLE[0], WHOLE[1]).set({ vis: 1, expr: 'joy', mouth: 0, look: 'pip' });
  WORM.move(1.4, JX - 420, L5 - 520, 'o').move(1.0, JX - 380, L5 - 560, 'io');
  cue(T_WIN, 'dig', 0.8, 0.8); cue(T_WIN + 0.4, 'aww', 0.6);
  AT(P, T_WIN + 0.6, p => p.look([JX - 400, L5 - 520]).expr('joy').vo('yay'));
  // sandwich: from the worm's mouth to Pip
  fx('sandFly2', T_SAND, T_SAND + 0.7, {}); item(PITEM, T_SAND + 0.7, 'sandwich'); cue(T_SAND, 'pop', 0.7); cue(T_SAND + 0.7, 'tink', 0.6);
  AT(P, T_SAND + 0.7, p => p.hands([[0.4, -0.3], [1.1, -0.2]], 0.15).expr('touched').hands(null, 0.3, 1.0));
  fx('hearts2', T_SAND + 0.9, T_SAND + 2.6, { x: JX - 150, y: L5 - 800 });
  // the lick: the worm leans in to Grim
  WORM.set({ look: 'grim' }).move(0.8, JX + 30, L5 - 600, 'io').set({ mouth: 0.8 }).wait(0.25).set({ mouth: 0 }).move(0.6, JX - 300, L5 - 560, 'io');
  fx('lick', T_LICK + 0.75, T_LICK + 1.1, {}); cue(T_LICK + 0.8, 'slurp', 1); cue(T_LICK + 0.95, 'squish', 0.6);
  AT(G, T_LICK + 0.9, g => g.expr('shock').impact(0.3).vo('scream', { d: 0.5 }));
  AT(G, T_LICK + 2.0, g => g.expr('sad').cue('spit', 0.6));
  AT(P, T_LICK + 1.2, p => p.expr('laugh').vo('laugh')); AT(MOLE, T_LICK + 1.2, m => m.set({ expr: 'laugh', hands: 'cheer' }).set({ hands: 'hold' }, 1.4));
  WORM.at(Math.max(WORM.t, T_WOUT - 1.6)).set({ look: null }).move(1.4, WHOLE[0], WHOLE[1] + 60, 'i').set({ vis: 0 });
}
// the mine: a runaway cart whizzes past on the rails; Grim ducks
{
  const s = STOP.c4;
  fx('cartBy', s + 0.4, s + 2.4, {}); cue(s + 0.5, 'rails', 0.8); cue(s + 1.3, 'whoosh', 0.8);
  AT(G, s + 0.6, g => g.expr('shock').look([JX - 800, L4 - 200]));
  AT(G, s + 1.6, g => g.expr('happy').look(null));
  AT(P, s + 1.0, p => p.look([JX + 600, L4 - 100]).expr('excited')); AT(P, s + 2.4, p => p.look(null));
}
// the crystal caves: the bats swarm out, lift the salamander off Grim's head and take it home
const T_BATS = STOP.c3 + 0.6;
{
  cue(T_BATS, 'flaps', 1); cue(T_BATS + 1.4, 'flaps', 1); cue(T_BATS + 2.8, 'flaps', 0.8);
  fx('batSwarm', T_BATS, T_BATS + 6.0, {});
  AT(G, T_BATS + 0.4, g => g.expr('scared').vo('uhoh').hands([[-0.8, -1.2], [0.6, -1.4]], 0.2));
  AT(G, T_BATS + 3.0, g => g.expr('touched').hands(null, 0.3));
  AT(G, T_BATS + 4.4, g => g.expr('happy').vo('hum'));
  AT(P, T_BATS + 1.0, p => p.expr('shock')); AT(P, T_BATS + 3.4, p => p.expr('happy').vo('giggle'));
}
// the fossils: Pip makes a T-rex growl — Grim jumps out of his skin
{
  const s = STOP.c2;
  AT(P, s + 0.4, p => p.look('grim').expr('evil').hands([[0.6, -0.3], [1.0, -0.3]], 0.2));
  cue(s + 0.9, 'growl', 1.1, 0.9);
  AT(G, s + 1.0, g => g.expr('scared').impact(0.5).vo('scream', { d: 0.5 }));
  AT(P, s + 1.4, p => p.hands(null, 0.2).expr('laugh').vo('laugh'));
  AT(MOLE, s + 1.5, m => m.set({ expr: 'laugh', hands: 'cheer' }).set({ hands: 'hold' }, 1.2));
  AT(G, s + 2.8, g => g.expr('angry').vo('hmph'));
}
// topsoil: the mole is home. He hops off, waves goodbye, Pip waves back
const T_HOME = STOP.c1 + 1.2;
{
  AT(MOLE, STOP.c1 + 0.3, m => m.set({ expr: 'touched', hands: 'hold' }));
  MOLE.set({ hands: 'up', expr: 'joy' }).hop(0.9, -560, L1, 260).set({ hands: 'wave', flip: 1 });
  MOLE.wait(4.4).set({ hands: 'rest', expr: 'happy' }).hop(0.8, -1000, L1, 60).set({ vis: 0 });
  cue(T_HOME + 0.9, 'thud', 0.6);
  AT(P, T_HOME + 1.0, p => p.look([-560, L1 - 200]).expr('touched').hands([[-0.5, 0.2], [1.2, -1.2]], 0.2).vo('aww'));
  AT(P, T_HOME + 4.6, p => p.hands(null, 0.3).look(null).expr('excited'));
  fx('hearts2', T_HOME + 1.2, T_HOME + 3.2, { x: -560, y: L1 - 420 });
}
// the garden: BURST — everyone is shot up into the sky
const L0e = LN[0], POSTX = -620, PICX = -300;
const T_PL0 = T_PEAK + 1.5, T_GPOND = T_PEAK + 2.0, T_CATCH = T_PEAK + 2.6;
{
  cue(T_SURF, 'crash', 1.2); cue(T_SURF, 'geyser', 1.2); addShake(T_SURF, 20, 0.6); fx('burstUp', T_SURF, T_SURF + 1.6, { x: JX, y: L0e });
  P.path(T_SURF + 0.2 - P.t, onJet(...DOME.p));
  P.set({ noLean: undefined }).expr('joy').vo('yay'); { const s = P.t, x0 = P.x, y0 = P.y; P.path(T_PL0 - s, t => { const k = seg(t, s, T_PL0); const a = arc(t, s, T_PL0, x0, y0, PICX + 140, L0e, 900); return { x: a.x, y: a.y, rot: -TAU * E.io(k), air: k < 1 }; }); }
  P.set({ on: undefined, noLean: undefined }).impact(0.3).cue('thud', 0.6).expr('happy');
  G.set({ noLean: undefined }).expr('scared').vo('scream', { d: 1.0 }); { const s = G.t, x0 = G.x, y0 = G.y; G.path(T_GPOND - s, t => { const k = seg(t, s, T_GPOND); const a = arc(t, s, T_GPOND, x0, y0, 1250, L0e + 70, 1100); return { x: a.x, y: a.y, rot: TAU * 1.5 * k, air: k < 1 }; }); }
  G.set({ on: 'water' }).expr('shock'); cue(T_GPOND, 'splash_big', 1.2); fx('splash', T_GPOND, T_GPOND + 1.4, { x: 1250, y: L0e + 40 });
  item(GITEM, T_PEAK + 0.6, null); fx('gemFly', T_PEAK + 0.6, T_CATCH, { x0: JX + 60, y0: L0e - 1250 });
  item(PITEM, T_CATCH, 'gem'); cue(T_CATCH, 'cheer_chime', 1);
  music(STOP.c1 + 1.0, T_SURF, 'build'); music(T_SURF, T_CATCH + 4, 'happy');
}
// ending: the gem becomes a garden lamp; Grim sneaks for it; the worm finds Grim and loves him to bits
let T_PLACE = 9e9; const T_LAMP = T_CATCH + 4.6, T_SNEAK = T_CATCH + 5.4, T_WORM2 = T_SNEAK + 5.6, T_MOLE2 = T_WORM2 + 5.0, T_BITE = T_MOLE2 + 3.4;
{
  P.at(T_CATCH).hands([[0.3, -0.6], [1.0, -0.8]], 0.2).expr('touched').vo('aww', { dt: 0.4 }).wait(1.6).hands(null, 0.3);
  P.walkTo(POSTX + 120, { d: 1.2 }).expr('happy').hands([[0.4, -1.2], [0.9, -1.5]], 0.25).wait(0.5);
  item(PITEM, P.t, null); const tl = P.t; T_PLACE = tl; cue(tl, 'tink', 0.8); cue(tl + 0.2, 'lights_on', 0.9); fx('sparkleAt2', tl, tl + 1.2, { x: POSTX, y: L0e - 440 });
  P.hands(null, 0.3).expr('joy').vo('yay').wait(0.8).walkTo(PICX + 60, { d: 1.0 }).expr('happy');
  item(PITEM, P.t + 0.3, 'sandwich'); P.wait(0.3).hands([[0.4, -0.4], [1.0, -0.4]], 0.2).expr('excited');
  // Grim crawls out of the pond, dripping, and tiptoes to the lamp
  G.at(T_GPOND + 1.4).expr('angry').cue('spit', 0.8).wait(0.4).set({ on: undefined }).jumpTo(1050, L0e, { h: 180 }).set({ wet: 1 });
  G.at(Math.max(G.t, T_SNEAK)).look([POSTX, L0e - 440]).expr('evil').wait(0.6).look(null).walkTo(POSTX + 160, { d: 4.4, h: 10, stride: 50, gain: 0.1 });
  for (let k = 0; k < 6; k++) cue(T_SNEAK + 0.8 + k * 0.7, 'tiptoe', 0.5);
  G.hands([[-0.7, -1.4], [-0.4, -1.5]], 0.3).expr('excited');
  AT(P, T_SNEAK + 2.6, p => p.look('grim').expr('angry'));
}
// the worm bursts out under Grim, lifts him up, licks him, and carries him off happily
{
  const hx = POSTX + 160, hy = L0e + 180;
  WEMERGE.push([T_WORM2, hx, hy]);
  WORM.at(Math.max(WORM.t, T_WORM2)).move(0.001, hx, hy).set({ vis: 1, expr: 'joy', mouth: 0, look: 'grim' });
  WORM.move(0.7, hx, L0e - 330, 'o').wait(0.6).set({ mouth: 0.8 }).wait(0.3).set({ mouth: 0 }).wait(0.5).set({ mouth: 0.8 }).wait(0.3).set({ mouth: 0 });
  WORM.move(1.4, hx + 900, L0e - 420, 'io').move(1.3, 2100, L0e - 380, 'io').move(0.8, 2300, L0e + 200, 'i').set({ vis: 0 });
  fx('burstUp', T_WORM2, T_WORM2 + 1.2, { x: hx, y: L0e, small: 1 }); cue(T_WORM2, 'crash', 0.9); cue(T_WORM2, 'dig', 0.8, 0.8); addShake(T_WORM2, 12, 0.4);
  G.at(Math.max(G.t, T_WORM2)).set({ on: 'worm', noLean: true }).expr('shock').vo('scream', { d: 0.8 });
  G.path(WORM.t - 0.6 - G.t, t => { const p = wormPt(t, WN - 1); return { x: p[0], y: p[1] - 110, air: true, rot: Math.sin(t * 6) * 0.15 }; });
  for (const dt of [1.6, 2.4]) { fx('lick2', T_WORM2 + dt, T_WORM2 + dt + 0.35, {}); cue(T_WORM2 + dt, 'slurp', 0.9); }
  AT(G, T_WORM2 + 1.7, g => g.expr('sad')); AT(G, T_WORM2 + 2.5, g => g.expr('shock').vo('grr', { d: 0.4 }));
  fx('hearts2', T_WORM2 + 2.0, T_WORM2 + 4.0, { x: hx + 200, y: L0e - 700 });
  G.set({ hidden: true });
  AT(P, T_WORM2 + 0.4, p => p.expr('shock')); AT(P, T_WORM2 + 1.8, p => p.expr('laugh').vo('laugh'));
}
// the mole pops up from a molehill by the picnic; they share the sandwich — Pip finally takes his bite
{
  fx('molehill', T_MOLE2, 9e9, { x: PICX - 260, y: L0e }); cue(T_MOLE2, 'dig', 0.8);
  MOLE.at(Math.max(MOLE.t, T_MOLE2 + 0.2)).move(0.01, PICX - 260, L0e + 120, 'lin', 0).set({ vis: 1, expr: 'joy', hands: 'wave', flip: 1 }).hop(0.6, PICX - 260, L0e - 40, 80);
  P.at(Math.max(P.t, T_MOLE2 + 0.6)).look([PICX - 260, L0e - 200]).expr('joy').vo('yay'); AT(P, T_MOLE2 + 1.8, p => p.look(null));
  P.at(Math.max(P.t, T_BITE - 1.2)).hands([[0.4, -0.3], [1.0, -0.6]], 0.2).expr('excited').wait(0.6).hands([[0.2, -0.5], [0.7, -0.7]], 0.2);
  P.at(Math.max(P.t, T_BITE)).expr('bite').cue('munch', 1).wait(0.35).expr('chew').cue('munch', 0.7).wait(0.5).expr('chew').cue('munch', 0.6).wait(0.5).expr('happy').vo('hum', { d: 1.0 }).hands(null, 0.4);
  MOLE.at(Math.max(MOLE.t, T_BITE - 0.4)).set({ hands: 'hold', expr: 'happy' }).wait(1.2).set({ expr: 'laugh', hands: 'cheer' });
  cue(T_BITE + 2.4, 'cheer_chime', 0.6);
  music(T_SNEAK, T_WORM2, 'sneaky'); music(T_WORM2, T_BITE + 5, 'happy');
}
// epilogue: Grim comes back, slimy and sulking; Pip shares the sandwich; Grim grabs it all… the worm is back for one more lick
const T_EP = T_BITE + 3.8;
{
  G.at(Math.max(G.t, T_EP)).teleport(2250, L0e).show().set({ on: undefined, noLean: undefined, wet: 1 }).expr('sad').walkTo(PICX + 420, { d: 2.6, stride: 70, gain: 0.1 }).expr('bored');
  cue(T_EP + 0.3, 'squish', 0.5); cue(T_EP + 1.3, 'squish', 0.5);
  AT(P, T_EP + 1.0, p => p.look('grim').expr('confused'));
  AT(MOLE, T_EP + 1.2, m => m.set({ expr: 'confused', hands: 'rest' }));
  const tOffer = T_EP + 3.4;
  P.at(Math.max(P.t, tOffer)).expr('touched').hands([[0.5, -0.1], [1.3, -0.2]], 0.25).vo('hum', { pitch: 1.2 });
  G.at(Math.max(G.t, tOffer + 0.4)).look('pip').expr('touched').wait(0.6).hands([[-1.2, -0.2], [-0.5, 0.3]], 0.15);
  const tTake = G.t; item(PITEM, tTake, null); item(GITEM, tTake, 'sandwich'); cue(tTake, 'whoosh', 0.6);
  G.hands(null, 0.2).expr('evil').vo('laugh').wait(0.6).expr('tongue').cue('raspberry', 0.9).wait(0.8);
  AT(P, tTake + 0.2, p => p.hands(null, 0.3).expr('shock'));
  AT(P, tTake + 1.0, p => p.expr('angry').vo('hmph'));
  // the worm pops up right behind him
  const T_W3 = tTake + 1.8, wx = PICX + 640;
  WEMERGE.push([T_W3, wx, L0e + 180]);
  WORM.at(Math.max(WORM.t, T_W3)).move(0.001, wx, L0e + 180).set({ vis: 1, expr: 'joy', mouth: 0, look: 'grim' }).move(0.7, wx + 40, L0e - 300, 'o').set({ mouth: 0.8 }).wait(0.3).set({ mouth: 0 }).wait(0.8);
  fx('burstUp', T_W3, T_W3 + 1.2, { x: wx, y: L0e, small: 1 }); cue(T_W3, 'dig', 0.9, 0.8); cue(T_W3 + 0.2, 'crash', 0.6);
  fx('lick2', T_W3 + 0.75, T_W3 + 1.1, {}); cue(T_W3 + 0.8, 'slurp', 1); fx('hearts2', T_W3 + 1.0, T_W3 + 2.8, { x: wx, y: L0e - 650 });
  G.at(Math.max(G.t, T_W3 + 0.9)).expr('shock').impact(0.4).vo('scream', { d: 0.8 });
  item(GITEM, G.t + 0.1, null); fx('sandBack', G.t + 0.1, G.t + 0.8, { x0: G.x, y0: L0e - 260 }); item(PITEM, G.t + 0.8, 'sandwich'); cue(G.t + 0.8, 'tink', 0.6);
  G.wait(0.2).run(2500, { d: 1.6 }).hide();
  WORM.move(1.7, 2400, L0e - 300, 'io').move(0.6, 2500, L0e + 200, 'i').set({ vis: 0 });
  AT(P, T_W3 + 1.9, p => p.hands([[0.4, -0.4], [1.0, -0.4]], 0.2).expr('laugh').vo('laugh'));
  AT(MOLE, T_W3 + 1.9, m => m.set({ expr: 'laugh', hands: 'cheer' }));
  const tB = T_W3 + 4.2;
  AT(P, tB, p => p.expr('bite').cue('munch', 1).wait(0.4).expr('chew').cue('munch', 0.7).wait(0.5).expr('happy').hands(null, 0.4));
  AT(MOLE, tB + 0.6, m => m.set({ expr: 'happy', hands: 'wave' }));
  cue(tB + 1.2, 'cheer_chime', 0.8);
  music(T_EP, T_W3, 'sad'); music(T_W3, tB + 5, 'happy');
  shot(T_EP + 0.6, { x: PICX + 500, y: L0e - 380, z: 0.56, ease: 0.8 });
  fol(tOffer, t => [...pipPt(240)(t), ...grimPt(240)(t)], { size: 0.4, follow: 0.3, ease: 0.6 });
  fol(T_W3 - 0.2, t => [...grimPt(260)(t), wormPt(Math.max(t, T_W3 + 0.02), WN - 1).concat(260), ...pipPt(220)(t)], { size: 0.6, follow: 0.3, ease: 0.4 });
  fol(tB - 0.8, t => [...pipPt(240)(t), ...molePt(240)(t)], { size: 0.34, follow: 0.3, ease: 0.7 });
  var T_STORY_END = tB + 4.8;
}
FXD.sandBack = (f, t, a, k) => { const p = TRACKS.pip.posAt(f.t1), q = arc(k, 0, 1, f.x0, f.y0, p.x + 80, p.y - PR * 1.2, 300); dpSandwich(q.x, q.y, 0.5, k * 8); };

// ------------------------------- s6 drawing ------------------------------------------------------
const jetOn = t => t >= T_JET && !JOFF.some(([a, b]) => t >= a && t < b);
BACK.push((t, c) => {
  if (!jetOn(t)) return;
  const top = jh(t), base = Math.min(S0.y + 60, top + 9000), vh = H / c.z;
  if (top > c.y + vh / 2 + 400 || base < c.y - vh / 2 - 400) return;
  const y0 = Math.max(top, c.y - vh / 2 - 300), y1 = Math.min(base, c.y + vh / 2 + 300), w = 170 + 20 * Math.sin(t * 9);
  X.fillStyle = lgrad(JX - w, 0, JX + w, 0, ['rgba(255,170,80,.9)', '#fff6dc', '#ffffff', '#fff6dc', 'rgba(255,170,80,.9)']); X.fillRect(JX - w, y0, 2 * w, y1 - y0);
  X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 8; line(JX - w, y0, JX - w, y1, 'rgba(255,140,60,.8)', 8); line(JX + w, y0, JX + w, y1, 'rgba(255,140,60,.8)', 8);
  for (let y = Math.floor(y0 / 140) * 140; y < y1; y += 140) { const q = ((y - t * 2600) % 140 + 140) % 140; ell(JX + Math.sin(y * 0.03) * 70, y + q - 70, 30, 46, 'rgba(255,255,255,.6)', 0); }
  if (top >= y0 - 10) { for (let k = 0; k < 7; k++) { const a = Math.PI * (k / 6), r = 90 + 20 * Math.sin(t * 8 + k); puff(JX + Math.cos(a) * 200, top + 20 - Math.sin(a) * 70, r, 0.95); } ell(JX, top + 30, 230, 70, '#ffffff', 0); dpGlowDot(JX, top, 420, '255,240,200', 0.6); }
});
// the little hot spring left in the garden, and the gem lamp on its post
BACK.push((t, c) => {
  if (!near(0, c)) return;
  rr(POSTX - 18, L0e - 400, 36, 400, 10, '#8a5a2a', 6); rr(POSTX - 50, L0e - 430, 100, 36, 10, '#a8703a', 6);
  if (t >= T_PLACE) dpGem(POSTX, L0e - 500, 0.55, t, 1.0);
  if (t > T_PEAK + 3.4) { ell(JX, L0e + 10, 150, 30, '#3a2a1a', 6); for (let k = 0; k < 4; k++) { const q = (t * 1.6 + k / 4) % 1; puff(JX + (hash(k) - 0.5) * 80, L0e - 20 - q * 160, 24 + q * 30, (1 - q) * 0.7); } }
});
FXD.helmetPull = (f, t, a) => { const m = moleAt(t); for (let i = 0; i < 4; i++) { const q = (a * 1.5 + i / 4) % 1; withAlpha(1 - q, () => { X.beginPath(); X.arc(m.x + 200 + q * 500, m.y - 260, 50 + q * 120, Math.PI * 0.6, Math.PI * 1.4); X.strokeStyle = i % 2 ? '#e8303a' : '#7ad8ff'; X.lineWidth = 12; X.stroke(); }); } };
FXD.sparkleAt = (f, t) => { const p = TRACKS.pip.posAt(f.t0); sparkles(p.x + 120, p.y + f.dy, f.t0, t, 8, 160); };
FXD.sparkleAt2 = (f, t) => sparkles(f.x, f.y, f.t0, t, 9, 200);
FXD.salJump = (f, t, a, k) => { const g = TRACKS.grim.posAt(f.t1), p = arc(k, 0, 1, -300, L6 - 30, g.x, g.y - GR * 2 - 10, 500); dpSalamander(p.x, p.y, 0.7, t, 1, 0); };
// the salamander rides on Grim's head from the magma stop until the bats take it
CAST_FRONT.push((t, gs) => { if (t < T_SALJ + 0.8 || t > T_BATS + 2.2 || gs.hidden) return; const k = seg(t, T_BATS + 1.4, T_BATS + 2.2); dpSalamander(gs.x + 10, gs.y - GR * 2 + 4 - 500 * E.i(k), 0.62, t, 1, 0); });
FXD.sandFly2 = (f, t, a, k) => { const w = wormPt(f.t0, WN - 1), p = TRACKS.pip.posAt(f.t1), q = arc(k, 0, 1, w[0] + 60, w[1] - 20, p.x + 80, p.y - PR * 1.2, 220); dpSandwich(q.x, q.y, 0.5, k * 6); };
FXD.lick = (f, t, a, k) => { const w = wormPt(t, WN - 1), g = TRACKS.grim.posAt(t); const tx = lerp(w[0] + 40, g.x, Math.sin(Math.PI * k)), ty = lerp(w[1] + 30, g.y - GR, Math.sin(Math.PI * k)); line(w[0] + 30, w[1] + 30, tx, ty, OL, 40); line(w[0] + 30, w[1] + 30, tx, ty, '#ff6a8a', 28); };
FXD.lick2 = (f, t, a, k) => { const w = wormPt(t, WN - 1); const tx = w[0] + 10, ty = w[1] - 60 - 120 * Math.sin(Math.PI * k); line(w[0] + 20, w[1] - 20, tx, ty, OL, 40); line(w[0] + 20, w[1] - 20, tx, ty, '#ff6a8a', 28); };
FXD.cartBy = (f, t, a, k) => { const x = lerp(JX + 1800, JX - 1900, k), y = L4 - 40; dpCart(x, y, 0, 'back', '#e8a030'); dpCart(x, y, 0, 'front', '#e8a030'); for (let i = 0; i < 5; i++) line(x + 220 + i * 10, y - 200 + i * 40, x + 480 + i * 30, y - 200 + i * 40, 'rgba(255,255,255,.7)', 8); };
FXD.batSwarm = (f, t, a, k) => { const g = TRACKS.grim.posAt(t), out = seg(t, f.t0 + 2.2, f.t1); for (let i = 0; i < 10; i++) { const ph = i * 0.63, r = 260 + 60 * Math.sin(t * 3 + i), sx = g.x + Math.cos(t * 5 + ph) * r * (1 - out * 0.3), sy = g.y - GR * 1.4 + Math.sin(t * 7 + ph * 2) * r * 0.4 - out * 1400 * (0.5 + hash(i)); const e = E.o(clamp(a / 0.8)); dpBat(lerp(JX - 700 + i * 140, sx, e), lerp(L3 - 1000, sy, e), 0.7, t, { ph }); } };
FXD.burstUp = (f, t, a) => { const s = f.small ? 0.6 : 1; blobs(f.x, f.y, f.t0, t, f.small ? 16 : 30, 1600 * s, 33 + (f.small ? 5 : 0), ['#8a5a2a', '#6a3a1a', '#5ec04a'], 1.5, 2400, 1.3 * s); dust(f.x, f.y, f.t0, t, 8, 120 * s, '#c8a070'); };
FXD.gemFly = (f, t, a, k) => { const p = TRACKS.pip.posAt(f.t1), q = arc(k, 0, 1, f.x0, f.y0, p.x + 90, p.y - PR * 1.6, 500); dpGem(q.x, q.y, 0.5, t, 1); };
// shots
{
  shot(T_JET - 0.2, { x: S0.x, y: S0.y - 120, z: 0.5, ease: 0.3 });
  fol(T_JET + 0.6, t => [[JX, jh(t) - 100, 460]], { size: 0.5, follow: 0.85, ease: 0.4 });
  fol(STOP.c8 - 0.4, t => [[JX, jh(t) - 100, 420], ...molePt(260)(t)], { size: 0.5, follow: 0.6, ease: 0.5 });
  fol(T_ST - 0.3, t => [[JX, jh(t) - 100, 420]], { size: 0.5, follow: 0.6, ease: 0.5 });
  fol(T_SPUT + 0.2, t => [...pipPt(300)(t), ...grimPt(300)(t)], { size: 0.6, follow: 0.5, ease: 0.5 });
  fol(T_PL + 1.2, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.38, follow: 0.4, ease: 0.8 });
  fol(T_PL + 4.4, t => [...pipPt(260)(t), ...grimPt(260)(t)], { size: 0.62, follow: 0.4, ease: 0.8 });
  fol(T_TOP - 4.0, t => [...grimPt(280)(t), ...pipPt(260)(t)], { size: 0.5, follow: 0.4, ease: 0.7 });
  fol(T_RE - 0.2, t => [[JX, jh(t) - 100, 460]], { size: 0.5, follow: 0.85, ease: 0.4 });
  fol(STOP.c6 + 0.6, t => [[JX, jh(t) - 100, 420], [-400, L6 - 100, 200]], { size: 0.6, follow: 0.6, ease: 0.6 });
  fol(T_SALJ + 0.6, t => [[JX, jh(t) - 100, 420]], { size: 0.45, follow: 0.6, ease: 0.6 });
  fol(T_WIN, t => [[JX, jh(t) - 100, 420], wormPt(Math.max(t, T_WIN + 0.02), WN - 1).concat(260)], { size: 0.5, follow: 0.6, ease: 0.6 });
  fol(T_WOUT - 0.4, t => [[JX, jh(t) - 100, 460]], { size: 0.5, follow: 0.85, ease: 0.6 });
  fol(T_BATS, t => [[JX, jh(t) - 100, 520]], { size: 0.55, follow: 0.6, ease: 0.5 });
  fol(STOP.c2 - 0.6, t => [[JX, jh(t) - 100, 400]], { size: 0.42, follow: 0.6, ease: 0.6 });
  fol(STOP.c1 - 0.4, t => [[JX, jh(t) - 100, 400], ...molePt(260)(t)], { size: 0.55, follow: 0.6, ease: 0.6 });
  fol(STOP.c1 + 6.4, t => [[JX, jh(t) - 100, 460]], { size: 0.5, follow: 0.85, ease: 0.5 });
  shot(T_SURF + 0.3, { x: 450, y: L0e - 900, z: 0.42, ease: 0.6 });
  shot(T_PEAK + 1.0, { x: 400, y: L0e - 520, z: 0.48, ease: 1.0 });
  fol(T_CATCH - 0.2, pipPt(260), { size: 0.3, follow: 0.3, ease: 0.6 });
  fol(T_CATCH + 2.0, t => [...pipPt(260)(t), [POSTX, L0e - 400, 220]], { size: 0.42, follow: 0.3, ease: 0.7 });
  fol(T_SNEAK, t => [...grimPt(260)(t), ...pipPt(240)(t), [POSTX, L0e - 400, 220]], { size: 0.62, follow: 0.3, ease: 0.8 });
  fol(T_WORM2 - 0.2, t => [wormPt(Math.max(t, T_WORM2 + 0.02), WN - 1).concat(380), ...pipPt(240)(t)], { size: 0.62, follow: 0.4, ease: 0.4 });
  fol(T_MOLE2 - 0.4, t => [...pipPt(260)(t), ...molePt(260)(t), [POSTX, L0e - 450, 200]], { size: 0.5, follow: 0.3, ease: 0.8 });
  fol(T_BITE - 0.6, t => [...pipPt(240)(t), ...molePt(240)(t)], { size: 0.34, follow: 0.3, ease: 0.8 });
}
QA_IGNORE.push({ check: 'floating', who: 'pip', t0: T_JET - 0.5, t1: T_PL0 + 0.2 }, { check: 'floating', who: 'grim', t0: T_JET - 0.5, t1: T_GPOND + 2 }, { check: 'sunk', who: 'grim', t0: T_GPOND - 0.2, t1: T_GPOND + 2 },
  { check: 'floating', who: 'grim', t0: T_WORM2 - 0.2, t1: T_STORY_END + 1 }, { check: 'sunk', who: 'pip', t0: T_JET - 0.5, t1: T_PL0 + 0.2 }, { check: 'sunk', who: 'grim', t0: T_JET - 0.5, t1: T_GPOND });
