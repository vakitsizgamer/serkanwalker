'use strict';
// ===========================================================================
//  s5 · layer 9 the outer core (liquid iron sea, Grim's giant magnet buries him in iron junk, a whirlpool)
//       · layer 10 the inner core (so hot: the popsicle melts) · layer 11 the centre (no gravity; Grim
//       burps his way to the gem… it was a plug).
// ===========================================================================
const SEA = L8 - 20, SEAX = [-300, 1400], WX = 560;            // liquid iron sea, whirlpool centre
const ISL = [new Kt(40, SEA, { vis: 1, bob: 1 }), new Kt(480, SEA, { vis: 1, bob: 1 }), new Kt(920, SEA, { vis: 1, bob: 1 })];
const islPos = (i, t) => { const p = ISL[i].pos(t), b = ISL[i].get('bob', t) ? Math.sin(t * 2.2 + i * 1.7) * 10 : 0; return { x: p.x, y: p.y + b, rot: p.rot + (ISL[i].get('bob', t) ? Math.sin(t * 1.6 + i) * 0.04 : 0) }; };
const onIsl = (i, dx) => t => { const p = islPos(i, t); return { x: p.x + dx, y: p.y - 34, air: false }; };
const HEAP = new Kt(1760, L8, { vis: 0 });
const COMPASS = [[0, 0]];
// ------------------------------- arrival ------------------------------------------------------
{
  const p0 = plate(KP, T_DIG9), x = p0[0] + 60, y0 = p0[1] - PTOP;
  MOLE.at(T_DIG9).set({ hands: 'dig', expr: 'determined' }).move(0.35, x, y0 + 40, 'o', Math.PI).move(1.8, x, dpTop(8) + 60, 'lin', Math.PI);
  dpTunnel(x, y0 + 60, dpTop(8) + 80, T_DIG9 + 0.3, T_DIG9 + 2.15, 270);
  for (let k = 0; k < 1.8; k += 0.5) cue(T_DIG9 + 0.3 + k, 'dig', 0.5, 1);
  P.at(T_DIG9).set({ noLean: undefined }).jumpTo(x, y0 - 230, { h: 90, d: 0.35, on: 'ride', antic: false }); tailRide(P, MOLE.t - P.t);
  MOLE.set({ hands: 'up', expr: 'joy' }).fall(x, L8, TAU).set({ hands: 'rest' }).move(0.01, x, L8, 'lin', 0);
  P.set({ on: undefined, noLean: undefined }).fall(x - 230, L8).hands(null, 0.2).expr('touched');
  // Grim on the far shore: dizzy, kicks his pod, hops on one foot
  G.at(Math.max(G.t, T_G8 + 1.3)).set({ dizzy: undefined }).expr('angry').wait(0.8).walkTo(1560, { d: 0.6 }).knockback(60, { h: 40, y: L8, spin: 0, bounces: 0, hitSfx: 'clang', expr: 'angry' });
  G.vo('oof').hopTo(1640, { h: 60, d: 0.5 }).hopTo(1700, { h: 60, d: 0.5 }).expr('sad').wait(0.6).expr('angry');
}
const T_A9 = P.t, ISLY = SEA - 34;
card(T_A9 + 0.3, 9, 9); gauge(T_DIG9, T_A9 + 3); music(T_DIG9, T_A9, 'build'); music(T_A9, T_A9 + 9, 'night');
const T_MAG = T_A9 + 10.2, T_YK = T_MAG + 1.5, T_BURY = T_YK + 2.3;
{
  const mx = MOLE.pos(T_A9).x;
  // awe; the mole's compass spins like mad; the field makes Pip's cowlick stand up
  P.at(T_A9 + 0.5).vo('gasp', { pitch: 1.2 }).look([500, L8 - 600]).wait(1.4).look(null).expr('happy');
  MOLE.at(Math.max(MOLE.t, T_A9 + 0.6)).set({ expr: 'joy', hands: 'up' }).wait(1.2).set({ expr: 'confused', hands: 'hold' });
  COMPASS.push([T_A9 + 1.8, 1], [T_A9 + 5.0, 0]); cue(T_A9 + 2.0, 'rattle', 0.6, 1.5); cue(T_A9 + 3.2, 'rattle', 0.5, 1.7);
  AT(P, T_A9 + 2.4, p => p.look([mx, L8 - 200]).expr('confused'));
  AT(P, T_A9 + 3.6, p => p.expr('laugh').vo('giggle').look(null));
  MOLE.at(T_A9 + 5.0).set({ expr: 'happy', hands: 'point' }).wait(1.0).set({ hands: 'rest', expr: 'determined' });
  // island hopping
  const h0 = T_A9 + 6.0, h1 = h0 + 1.9;
  P.at(h0).expr('excited').jumpTo(ISL[0].x - 50, ISLY + islPos(0, h0 + 0.7).y - SEA, { h: 200, d: 0.7, on: 'isl' });
  P.set({ noLean: true }).path(h1 - P.t, onIsl(0, -50)).set({ noLean: undefined });
  P.jumpTo(ISL[1].x - 60, ISLY + islPos(1, h1 + 0.7).y - SEA, { h: 200, d: 0.7, on: 'isl', antic: false });
  AT(P, h1 + 0.75, p => p.hands([[-1.3, -0.9], [1.3, -0.3]], 0.1).expr('scared').vo('whoa'));
  AT(P, h1 + 1.5, p => p.hands(null, 0.3).expr('happy'));
  MOLE.at(h0 + 0.3).hop(0.7, ISL[0].x + 60, islPos(0, h0 + 1.0).y - 34, 200);
  MOLE.path(h1 + 0.3 - MOLE.t, t => { const p = onIsl(0, 60)(t); return { x: p.x, y: p.y }; });
  MOLE.hop(0.7, ISL[1].x + 60, islPos(1, h1 + 1.0).y - 34, 200);
  for (const tt of [h0 + 0.7, h0 + 1.0, h1 + 0.7, h1 + 1.0]) cue(tt, 'clang', 0.5, 1.4);
  // Grim fetches the giant magnet from his pod
  G.at(Math.max(G.t, T_A9 + 4.5)).look('pip').expr('evil').walkTo(1520, { d: 0.7 }).hands([[-0.9, 0.3], [-0.6, 0.5]], 0.2).cue('clang', 0.7).wait(0.6);
  item(GITEM, G.t, 'magnet'); G.hands([[0.4, -0.6], [-0.9, -0.9]], 0.2).expr('laugh').vo('laugh').wait(0.8).hands(null, 0.3).walkTo(1760, { d: 0.6 }).look('pip').expr('evil');
}
// the magnet: it grabs the mole's helmet (Pip hangs on) — then EVERYTHING iron, Grim's pod included
{
  G.at(Math.max(G.t, T_MAG - 0.5)).hands([[-1.4, -0.2], [-1.25, 0.1]], 0.25).expr('evil');
  cue(T_MAG, 'magnet', 1); fx('magWaves', T_MAG, T_BURY + 0.2, {});
  const i1 = 1;
  MOLE.path(T_MAG + 0.4 - MOLE.t, t => { const p = onIsl(i1, 60)(t); return { x: p.x, y: p.y }; });
  MOLE.set({ expr: 'shock', hands: 'up' }).path(1.1, t => { const p = onIsl(i1, 60 + 90 * E.i(seg(t, T_MAG + 0.4, T_MAG + 1.5)))(t); return { x: p.x + Math.sin(t * 40) * 4, y: p.y }; });
  P.path(T_MAG + 0.6 - P.t, onIsl(i1, -60)).expr('shock').vo('gasp');
  P.hands([[1.3, 0.2], [1.3, -0.1]], 0.15).expr('strain').vo('strain', { d: 0.8 }).path(T_YK - P.t, t => { const p = onIsl(i1, -60 + 80 * E.i(seg(t, T_MAG + 0.6, T_YK)))(t); return p; });
  // yanked: the mole flies at Grim with Pip on his tail… and stalls in the air as the islands overtake
  const m0 = MOLE.pos(T_YK), stall = [1180, SEA - 380];
  MOLE.set({ expr: 'scared' }).path(T_BURY + 0.3 - T_YK, t => { const k = seg(t, T_YK, T_BURY + 0.3), a = E.o(clamp(k * 1.6)); return { x: lerp(m0.x, stall[0], a) + Math.sin(t * 30) * 5 * (k > 0.6 ? 1 : 0), y: lerp(m0.y, stall[1], a) - 60 * Math.sin(Math.PI * clamp(k * 1.6)) + 20 * Math.sin(t * 8) }; });
  P.set({ on: 'ride', noLean: true }).expr('scared').vo('scream', { d: 0.8 }).path(T_BURY + 0.3 - P.t, t => { const m = MOLE.pos(t); return { x: m.x - 190, y: m.y + 60 + Math.sin(t * 11) * 10, air: true, rot: -0.3 }; });
  const tgt = [[1640, L8 - 160], [1780, L8 - 240], [1700, L8 - 330]];
  for (const [i, dt] of [[2, 0.2], [0, 0.6], [1, 0.4]]) { const a = T_YK + dt, j = [2, 0, 1].indexOf(i); ISL[i].at(a).set({ bob: 0 }).move(0.25, ISL[i].x, SEA - 120, 'o').move(T_BURY - 0.2 * j - a - 0.25, tgt[j][0], tgt[j][1], 'i2', (j - 1) * 0.6); cue(a, 'whoosh', 0.6); cue(T_BURY - 0.2 * j, 'clang', 1, 0.8 + j * 0.1); }
  POD.at(Math.max(POD.t, T_YK + 0.6)).set({ spin: 0.5 }).move(T_BURY - 0.5 - POD.t, 1640, L8 - POD_SEAT, 'i2').set({ spin: 0 });
  fx('ironFly', T_YK, T_BURY, {});
  G.at(Math.max(G.t, T_YK + 0.8)).expr('shock').look([1300, SEA - 300]).vo('uhoh');
  G.at(T_BURY - 0.1).set({ buried: true }).expr('angry'); HEAP.at(T_BURY - 0.1).set({ vis: 1 });
  for (const s of ISL) s.at(Math.max(s.t, T_BURY + 0.05)).set({ vis: 0 }); POD.at(Math.max(POD.t, T_BURY)).set({ vis: 0 });
  cue(T_BURY, 'crash', 1.2); cue(T_BURY + 0.1, 'clang', 1); addShake(T_BURY, 18, 0.5); camPunch(T_BURY, 0.08);
  item(GITEM, T_BURY, null);
  // the mole and Pip drop onto the top of the pile
  MOLE.set({ expr: 'confused', hands: 'rest' }).hop(0.5, 1780, L8 - 470, 80);
  P.set({ on: undefined, noLean: undefined, rot: undefined }).jumpTo(1620, L8 - 470, { h: 80, d: 0.5, antic: false, on: 'heap' }).expr('confused');
}
const T_SLIDE = T_BURY + 4.4, T_WHIRL = T_SLIDE + 1.9, T_SINK = T_WHIRL + 4.6;
{
  // Grim's eyes peek out of the junk: mmph!
  AT(G, T_BURY + 0.8, g => g.expr('angry').cue('mmph', 0.9));
  AT(G, T_BURY + 2.4, g => g.expr('sad').vo('aww'));
  AT(P, T_BURY + 1.2, p => p.expr('laugh').vo('laugh'));
  AT(MOLE, T_BURY + 1.3, m => m.set({ expr: 'laugh', hands: 'cheer' }));
  AT(P, T_BURY + 2.6, p => p.hands([[0.5, 0.9], [0.9, 0.9]], 0.2).cue('knock', 0.7).hands(null, 0.3, 0.6));
  // the shore gives way: the whole pile slides into the iron sea… and a whirlpool takes it
  cue(T_SLIDE - 0.8, 'rumble', 0.9); cue(T_SLIDE - 0.2, 'crunch', 1); addShake(T_SLIDE - 0.6, 8, 1.0);
  AT(P, T_SLIDE - 0.6, p => p.expr('shock').vo('uhoh')); AT(MOLE, T_SLIDE - 0.6, m => m.set({ expr: 'shock', hands: 'up' }));
  HEAP.at(T_SLIDE).move(1.4, 1300, SEA + 60, 'i2', -0.35).shake(0.5, 6);
  cue(T_SLIDE + 1.4, 'splash_big', 1.1, 0.7); fx('ironSplash', T_SLIDE + 1.4, T_SLIDE + 2.6, { x: 1300, y: SEA });
  const spiral = t => { const k = seg(t, T_WHIRL, T_SINK), r = 740 * (1 - E.i(k)), a = -k * 5.2 * Math.PI; return { x: WX + r * Math.cos(a), y: SEA + 60 + 40 * Math.sin(a) + 40 * k, rot: a * 0.35 - 0.35 }; };
  HEAP.at(T_WHIRL).path(T_SINK - T_WHIRL, spiral).path(0.9, t => { const k = seg(t, T_SINK, T_SINK + 0.9); return { x: WX, y: SEA + 60 + 80 + 520 * k * k, rot: -5.2 * Math.PI * 0.35 - 0.35 - k * 3 }; });
  cue(T_WHIRL, 'vortex', 1); cue(T_SINK, 'suck', 1); cue(T_SINK + 0.4, 'whoosh_down', 1);
  // riders stay on the pile (Grim inside it)
  const hp = (dx, dy) => t => { const h = HEAP.pos(t), c = Math.cos(h.rot), s = Math.sin(h.rot); return { x: h.x + dx * c - dy * s, y: h.y + dx * s + dy * c, rot: h.rot * 0.5, air: true }; };
  P.at(T_SLIDE).set({ on: 'heap', noLean: true }).path(T_SINK + 0.6 - T_SLIDE, hp(-100, -470));
  MOLE.at(Math.max(MOLE.t, T_SLIDE)).path(T_SINK + 0.6 - Math.max(MOLE.t, T_SLIDE), t => { const p = hp(60, -470)(t); return { x: p.x, y: p.y, rot: p.rot }; });
  G.at(T_SLIDE).set({ on: 'heap', noLean: true }).path(T_SINK + 0.9 - T_SLIDE, hp(0, -10));
  AT(P, T_WHIRL + 0.4, p => p.expr('excited').vo('whoa').hands([[-1.2, -0.9], [1.2, -0.9]], 0.2));
  AT(MOLE, T_WHIRL + 0.5, m => m.set({ expr: 'joy', hands: 'cheer' }));
  AT(G, T_WHIRL + 0.6, g => g.expr('scared').vo('scream', { d: 1.2 }));
  music(T_MAG - 1.5, T_BURY, 'tension'); music(T_BURY, T_SLIDE - 1, 'happy'); music(T_SLIDE - 1, T_SINK + 1, 'chase');
}

// ------------------------------- layer 10: the inner core -----------------------------------------
const L9 = LN[9];
const T_FALL10 = T_SINK + 0.9, T_A10 = T_FALL10 + 1.9;
{
  dpTunnel(WX, SEA + 300, dpTop(9) + 80, T_SINK + 0.4, T_FALL10 + 0.6, 360);
  const pathDown = (x0, x1, y0, dy) => t => { const k = seg(t, T_FALL10 - 0.3, T_A10); return { x: lerp(x0, x1, E.io(k)), y: lerp(y0, L9 + dy, k * k), rot: k * 3, air: k < 1 }; };
  P.path(T_A10 - P.t, (() => { const s = P.t, x0 = P.x, y0 = P.y; return t => { const k = seg(t, s, T_A10); return { x: lerp(x0, 260, E.io(k)), y: lerp(y0, L9, k * k), rot: k * TAU, air: k < 1 }; }; })());
  P.set({ on: undefined, noLean: undefined, rot: undefined }).expr('confused');
  MOLE.path(T_A10 + 0.1 - MOLE.t, (() => { const s = MOLE.t, q = MOLE.pos(s); return t => { const k = seg(t, s, T_A10 + 0.1); return { x: lerp(q.x, 470, E.io(k)), y: lerp(q.y, L9, k * k), rot: k * TAU }; }; })()).move(0.01, 470, L9, 'lin', 0).set({ expr: 'confused', hands: 'rest' });
  G.path(T_A10 + 0.3 - G.t, (() => { const s = G.t, x0 = G.x, y0 = G.y; return t => { const k = seg(t, s, T_A10 + 0.3); return { x: lerp(x0, 860, E.io(k)), y: lerp(y0, L9, k * k), air: k < 1 }; }; })());
  HEAP.at(T_SINK + 0.9).path(T_A10 + 0.3 - HEAP.t, (() => { const s = HEAP.t, q = HEAP.pos(s); return t => { const k = seg(t, s, T_A10 + 0.3); return { x: lerp(q.x, 860, E.io(k)), y: lerp(q.y, L9, k * k), rot: lerp(q.rot, 0, k) }; }; })()).set({ vis: 0 });
  G.set({ buried: undefined, on: undefined, noLean: undefined }).expr('shock').impact(0.3);
  cue(T_A10 + 0.3, 'crash', 1.2); cue(T_A10 + 0.35, 'clang', 1); addShake(T_A10 + 0.3, 16, 0.4); fx('junkBurst', T_A10 + 0.3, T_A10 + 1.6, { x: 860, y: L9 });
  POD.at(Math.max(POD.t, T_A10 + 0.3)).move(0.01, 860, L9 - POD_SEAT - 40, 'lin').set({ vis: 1, spin: 1 }).hop(0.8, 1050, L9 - POD_SEAT, 260).set({ spin: 0 });
  for (const s of ISL) s.at(Math.max(s.t, T_A10 + 0.3)).set({ vis: 0 });
}
card(T_A10 + 0.4, 10, 10); gauge(T_SINK, T_A10 + 3); music(T_A10, T_A10 + 15, 'lounge');
// it's as hot as the Sun: Pip melts in sweat; the mole hands him a popsicle — gone in a second
const T_POPS = T_A10 + 3.4;
{
  P.at(T_A10 + 0.6).expr('shock').look([600, L9 - 500]).wait(1.0).expr('strain').look(null).vo('strain', { d: 0.8 });
  fx('pipSweat', T_A10 + 1.4, T_POPS + 5.5, {});
  P.hands([[-0.35, -0.6], [1.25, -0.5]], 0.15).wait(0.3).hands([[-0.35, -0.6], [1.2, -1.0]], 0.12).wait(0.3).hands(null, 0.2);
  MOLE.at(Math.max(MOLE.t, T_A10 + 1.0)).set({ expr: 'touched' }).wait(1.2).set({ hands: 'point', expr: 'happy' }).hop(0.5, 380, L9, 20).set({ hands: 'hold' });
  P.at(Math.max(P.t, T_POPS)).hands([[0.5, -0.1], [1.0, 0.0]], 0.2).expr('joy').vo('yay');
  item(PITEM, T_POPS, 'popsicle'); cue(T_POPS, 'tink', 0.7, 1.3); AT(MOLE, T_POPS + 0.1, m => m.set({ hands: 'rest' }));
  P.wait(0.5).hands([[0.2, -0.6], [0.6, -0.5]], 0.2).expr('happy');
  item(PITEM, P.t + 0.2, 'melt'); cue(P.t + 0.3, 'drip', 0.8); cue(P.t + 0.6, 'sizzle', 0.6); cue(P.t + 0.9, 'drip', 0.7, 0.8);
  P.wait(1.4).expr('shock').look([P.x + 70, L9 - 120]).wait(0.6).expr('sad').vo('aww').wait(0.8);
  item(PITEM, P.t, 'stick');
  P.hands(null, 0.3).wait(0.6); item(PITEM, P.t, null);
  AT(MOLE, T_POPS + 2.4, m => m.set({ expr: 'laugh', hands: 'cheer' }).set({ expr: 'happy', hands: 'rest' }, 1.4));
  // Grim pulls himself out of the junk, takes out the map: the X is below — the very centre
  G.at(Math.max(G.t, T_A10 + 1.2)).set({ dizzy: 1 }).wait(1.3).set({ dizzy: undefined }).expr('angry').vo('grr', { d: 0.5 });
  MAPOPEN = t => E.o(seg(t, T_POPS + 0.9, T_POPS + 1.6));
  G.at(Math.max(G.t, T_POPS + 0.6)).expr('excited'); item(GITEM, T_POPS + 0.8, 'map'); cue(T_POPS + 0.9, 'paper_rustle', 0.8);
  G.at(T_POPS + 2.2).look([860, L9 + 400]).expr('evil').vo('laugh').wait(1.4).look(null);
  item(GITEM, G.t, null); cue(G.t, 'paper_rustle', 0.6);
  G.cue('beep', 0.8, 1.6).wait(0.2).jumpTo(1050, L9 - POD_SEAT, { h: 160, on: 'pod' });
  AT(P, T_POPS + 4.0, p => p.look('grim').expr('angry'));
}
const tIn10 = G.t;
// Grim drills for the centre; the mole digs the last few km with Pip on his tail
const S0 = { x: 400, y: L9 + 1500, r: 860 };                    // the centre: a round hollow, no gravity
const tLandC = (() => {
  POD.at(Math.max(POD.t, tIn10 + 0.3)).set({ spin: 1 }).move(0.5, 1050, L9 - POD_SEAT + 80, 'i').move(2.8, 1050, S0.y - S0.r * 0.5, 'lin');
  dpTunnel(1050, L9 + 10, S0.y - S0.r * 0.45, tIn10 + 0.6, tIn10 + 3.6, 330);
  for (let k = 0; k < 2.8; k += 1) cue(tIn10 + 0.8 + k, 'drill', 0.55);
  return POD.t;
})();
gRide(tIn10, tLandC);
const T_DIGC = Math.max(P.t, tIn10 + 0.4);
{
  MOLE.at(Math.max(MOLE.t, T_DIGC - 1.0)).set({ expr: 'determined', hands: 'rest' }).hop(0.5, 300, L9, 60);
  P.at(T_DIGC).jumpTo(300, L9 - 230, { h: 120, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15).expr('excited');
  const t0 = Math.max(MOLE.t, P.t) + 0.05;
  MOLE.at(t0).set({ hands: 'dig', expr: 'determined' }).move(0.35, 300, L9 - 30, 'o', Math.PI).move(3.0, 300, S0.y - S0.r + 140, 'lin', Math.PI);
  dpTunnel(300, L9 + 10, S0.y - S0.r + 160, t0 + 0.3, t0 + 3.35, 270);
  for (let k = 0; k < 3; k += 0.5) cue(t0 + 0.3 + k, 'dig', 0.5, 0.9);
  tailRide(P, MOLE.t - P.t);
}
// ------------------------------- layer 11: the centre (everything floats) --------------------------
const T_AC = MOLE.t;
// float paths: ease from the current point to (x1, y1), a wobble that is zero at both ends, whole turns
const FL = (x0, y0, x1, y1, t0, t1, turns = 0, wob = 20, ease = E.io) => t => { const k = seg(t, t0, t1), e = ease(k), env = Math.sin(Math.PI * k); return { x: lerp(x0, x1, e) + Math.sin(t * 1.3) * wob * env, y: lerp(y0, y1, e) + Math.cos(t * 1.1) * wob * env, rot: turns * TAU * E.io(k), air: true }; };
const floatTo = (tr, d, x1, y1, turns = 0, wob = 20, ease) => { const s = tr.t; return tr.path(d, FL(tr.x, tr.y, x1, y1, s, s + d, turns, wob, ease)); };
const mFloat = (d, x1, y1, spin = 0, wob = 14, ease) => { const s = MOLE.t, q = MOLE.pos(s), f = FL(q.x, q.y, x1, y1, s, s + d, 0, wob, ease); return MOLE.path(d, t => { const p = f(t); return { x: p.x, y: p.y, rot: q.rot + spin * E.io(seg(t, s, s + d)) }; }); };
card(T_AC + 0.8, 11, 11); gauge(T_DIGC, T_AC + 4); music(T_DIGC, T_AC, 'build'); music(T_AC, T_AC + 12, 'slowmo');
{
  // out of the tunnel… and they don't fall: they drift
  MOLE.set({ expr: 'shock', hands: 'up' }); mFloat(4.0, 120, S0.y - 300, 0.6, 14, E.o);
  P.set({ on: undefined, noLean: true }).expr('shock').vo('whoa'); floatTo(P, 4.0, 360, S0.y - 380, -1, 14, E.o);
  AT(P, T_AC + 1.6, p => p.expr('excited').vo('yay').hands([[-1.3, -0.5], [1.3, -0.5]], 0.3));
  AT(MOLE, T_AC + 1.8, m => m.set({ expr: 'joy', hands: 'cheer' }));
  cue(T_AC + 0.6, 'magic_rise', 0.8);
  // Pip spins the mole like a top
  const a1 = P.t;
  P.hands([[1.2, 0.2], [1.3, -0.2]], 0.2); floatTo(P, 3.4, 260, S0.y - 260, 0, 14);
  MOLE.at(Math.max(MOLE.t, a1)); mFloat(3.4, 120, S0.y - 220, 9, 10);
  AT(P, a1 + 0.4, p => p.expr('laugh').vo('giggle').cue('whoosh', 0.6));
  AT(P, a1 + 1.4, p => p.hands(null, 0.3));
  AT(MOLE, a1 + 0.5, m => m.set({ expr: 'confused', hands: 'up' }).set({ expr: 'laugh', hands: 'cheer' }, 2.8));
  cue(a1 + 1.2, 'dizzy', 0.6);
  // a starfish float, then a floating carrot snack
  P.hands([[-1.4, -0.8], [1.4, -0.8]], 0.3).expr('touched'); floatTo(P, 3.0, 120, S0.y + 40, 1, 12);
  const a3 = P.t;
  P.hands([[0.4, -0.5], [1.1, -0.4]], 0.2).expr('excited').cue('munch', 0.7); floatTo(P, 2.6, -20, S0.y + 120, 0, 10);
  item(PITEM, a3, 'carrot');
  for (let k = 0; k < 3; k++) AT(P, a3 + 0.6 + k * 0.6, p => p.expr('chew').cue('munch', 0.5));
  AT(P, a3 + 2.4, p => p.expr('happy').hands(null, 0.3)); item(PITEM, a3 + 2.4, null);
  mFloat(Math.max(0.5, P.t - MOLE.t), 60, S0.y - 40, 0.8, 16);
}
// Grim's pod pops in; Grim tumbles out and floats; the gem glows in the middle
const T_GIN = Math.max(T_AC + 8.0, G.t);
{
  G.at(T_GIN).set({ on: undefined, noLean: true }).expr('shock').vo('whoa'); floatTo(G, 3.0, 900, S0.y - 120, 1, 12, E.o);
  POD.at(Math.max(POD.t, T_GIN)); { const s = POD.t, q = POD.pos(s); POD.path(40, t => { const k = seg(t, s, s + 40), r = clamp((t - s) / 2); return { x: lerp(q.x, 1050, E.o(k)) + Math.sin(t * 0.7) * 40 * r, y: lerp(q.y, S0.y + 380, E.o(k)) + Math.cos(t * 0.6) * 30 * r, rot: 0.15 * (t - s) }; }); }
  AT(G, T_GIN + 1.6, g => g.expr('confused'));
  AT(G, T_GIN + 3.0, g => g.look([S0.x, S0.y]).expr('excited').vo('gasp'));
}
// attempt 1: swim — he hardly moves; Pip glides by
const T_ATT1 = T_GIN + 4.0, T_ATT2 = T_ATT1 + 6.5, T_ATT3 = T_ATT2 + 6.4;
{
  G.at(T_ATT1).look(null).expr('determined').vo('strain', { d: 1.4 }); floatTo(G, 4.2, 810, S0.y - 120, 0, 6, E.lin);
  for (let k = 0; k < 8; k++) AT(G, T_ATT1 + k * 0.5, g => g.hands(k % 2 ? [[-1.3, -0.7], [1.3, -0.7]] : [[-1.0, 0.6], [1.0, 0.6]], 0.15));
  AT(G, T_ATT1 + 4.2, g => g.hands(null, 0.3).expr('angry').vo('grr', { d: 0.5 }));
  floatTo(G, T_ATT2 - G.t, 830, S0.y - 140, 0, 8);
  P.at(Math.max(P.t, T_ATT1)); floatTo(P, 4.4, 600, S0.y - 300, 0, 10);
  AT(P, T_ATT1 + 2.6, p => p.look('grim').hands([[-0.5, 0.2], [1.2, -1.2]], 0.2).vo('giggle').hands(null, 0.3, 1.2));
  MOLE.at(Math.max(MOLE.t, T_ATT1)); mFloat(T_ATT2 - MOLE.t, 140, S0.y + 60, 0.5, 14);
}
// attempt 2: throw the skull helmet back to push forward — wrong way: he shoots backwards into the wall
{
  G.at(T_ATT2).expr('evil').look([S0.x, S0.y]).hands([[-0.2, -1.4], [0.3, -1.5]], 0.25).wait(0.5);
  GHAT.push([G.t, null]); fx('skullThrow', G.t, G.t + 2.5, { x: G.x, y: G.y - GR * 1.6 });
  G.hands([[-1.3, -0.4], [-0.8, 0.0]], 0.08).cue('whoosh', 0.8).expr('shock');
  const xw = S0.x + S0.r * 0.86, yw = S0.y - 180;
  floatTo(G, 1.1, xw, yw, 1, 0, E.i2); G.cue('bonk', 1).impact(0.4).expr('angry').set({ dizzy: 1 });
  addShake(G.t, 10, 0.3); fx('stars', G.t, G.t + 1.6, { x: xw, y: yw - 100 });
  floatTo(G, T_ATT3 - G.t, xw - 260, yw + 40, 0, 20, E.o); G.set({ dizzy: undefined });
  AT(P, T_ATT2 + 1.8, p => p.expr('laugh').vo('laugh')); AT(MOLE, T_ATT2 + 1.9, m => m.set({ expr: 'laugh', hands: 'cheer' }));
  floatTo(P, T_ATT3 + 3 - P.t, 260, S0.y + 260, 0, 12);
  mFloat(T_ATT3 + 3 - MOLE.t, 80, S0.y + 300, 0.6, 12);
}
// attempt 3: a giant burp — rocket! He shoots straight across and grabs the gem
{
  G.at(T_ATT3).expr('evil').hands([[-0.4, 0.5], [0.4, 0.5]], 0.2).wait(0.8).expr('strain').vo('strain', { d: 0.6 }).wait(0.6);
  const s = G.t; cue(s, 'burp', 1.3, 0.75); fx('burpBlast', s, s + 1.2, { x: G.x + 120, y: G.y - GR });
  G.expr('excited'); floatTo(G, 1.1, S0.x + 60, S0.y + GR + 30, 0, 0, E.o); cue(s + 0.1, 'whoosh_big', 0.9);
  G.hands([[-1.1, -0.7], [-0.9, -0.95]], 0.1).cue('tink', 1).expr('laugh').vo('laugh');
  AT(P, s + 0.4, p => p.expr('shock').look('grim')); AT(MOLE, s + 0.4, m => m.set({ expr: 'shock', hands: 'up' }));
}
const T_GOT = G.t, T_GEM = T_GOT + 3.2, T_JET = T_GEM + 2.4;
{
  // he lifts the gem out of its socket in triumph …
  floatTo(G, T_GEM - G.t, S0.x + 60, S0.y + GR - 40, 0, 6, E.o);
  item(GITEM, T_GOT + 0.6, 'gem'); cue(T_GOT + 0.6, 'cheer_chime', 0.9);
  AT(G, T_GOT + 0.6, g => g.hands([[-0.3, -1.4], [0.4, -1.5]], 0.25).expr('joy'));
  // … but it was a plug: hiss, rumble, a jet
  cue(T_GEM, 'steam', 1); cue(T_GEM + 0.5, 'rumble', 1); addShake(T_GEM + 0.4, 10, 2.0);
  AT(G, T_GEM + 0.2, g => g.expr('confused').look([S0.x, S0.y + 120]));
  AT(G, T_GEM + 1.2, g => g.expr('shock').vo('uhoh'));
  AT(P, T_GEM + 0.3, p => p.expr('scared').vo('gasp'));
  AT(MOLE, T_GEM + 0.3, m => m.set({ expr: 'scared', hands: 'up' }));
  music(T_ATT1, T_ATT3, 'sneaky'); music(T_ATT3, T_GEM, 'happy'); music(T_GEM, T_JET, 'tension');
}

// ------------------------------- s5 drawing ------------------------------------------------------
// the liquid iron sea with islands
BACK.push((t, c) => {
  if (!near(8, c)) return;
  rr(SEAX[0], L8 - 40, SEAX[1] - SEAX[0], 380, 50, '#2a1a10', 7);
});
FRONT.push((t, c) => {
  if (!near(8, c)) return;
  dpLiquid(SEAX[0] + 10, SEAX[1] - 10, SEA, t, ['#eaf6ff', '#9ab8d8', '#4a5a80'], { amp: 12, sp: 1.2, glow: '190,230,255', bubbles: 4, bubCol: '#dff0ff', rim: '#ffffff' });
  for (let k = 0; k < 9; k++) { const x = SEAX[0] + 80 + ((k * 190 + t * 60) % (SEAX[1] - SEAX[0] - 160)); X.beginPath(); X.moveTo(x - 60, SEA + 60 + k % 3 * 50); X.quadraticCurveTo(x, SEA + 40 + k % 3 * 50, x + 60, SEA + 60 + k % 3 * 50); X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 6; X.stroke(); }
  // whirlpool
  const w = seg(t, T_WHIRL - 0.6, T_WHIRL + 0.8) * (1 - seg(t, T_SINK + 1.2, T_SINK + 2.4));
  if (w > 0) withAlpha(w, () => { for (let k = 0; k < 6; k++) { X.beginPath(); X.ellipse(WX, SEA + 30, 120 + k * 110, 26 + k * 16, 0, t * (5 - k * 0.5), t * (5 - k * 0.5) + 4.4); X.strokeStyle = k % 2 ? '#8a7a70' : '#ffffff'; X.lineWidth = 12; X.stroke(); } ell(WX, SEA + 34, 110, 24, '#2a1a10', 0); });
  for (let i = 0; i < 3; i++) { if (!ISL[i].get('vis', t)) continue; const p = islPos(i, t); X.save(); X.translate(p.x, p.y); X.rotate(p.rot); rr(-150, -34, 300, 70, 28, '#6a6a7a', 7); rr(-140, -30, 280, 20, 10, '#9a9aaa', 0); for (let k = -1; k <= 1; k++) circ(k * 90, 10, 9, '#3a3a4a', 0); X.restore(); }
});
// the junk heap (Grim inside; only his eyes peek out)
const drawHeap = (t, gs) => {
  const h = HEAP.pos(t); X.save(); X.translate(h.x, h.y); X.rotate(h.rot);
  poly([-330, 0, -280, -260, -160, -420, 0, -480, 170, -410, 300, -250, 340, 0], '#7a7a8a', 8);
  for (let i = 0; i < 16; i++) { const a = hash(i * 3) * Math.PI, r = 120 + hash(i * 7) * 220, x = Math.cos(a) * r * 0.95, y = -Math.sin(a) * r * 0.95; if (i % 3 === 0) rr(x - 70, y - 22, 140, 44, 18, '#5a5a6a', 5, hash(i)); else ell(x, y, 34 + hash(i) * 30, 26 + hash(i * 2) * 20, i % 2 ? '#9a9aaa' : '#6a6a7a', 5, hash(i)); }
  dpPod(-210, -90, t, 'front', { s: 0.6, rot: -0.7, lights: 1 });
  rr(160, -300, 220, 50, 20, '#6a6a7a', 6, 0.4);
  // Grim's peep-hole
  ell(0, -GR - 10, 120, 70, '#1a1018', 6);
  X.restore();
  X.save(); X.beginPath(); X.ellipse(h.x - Math.sin(h.rot) * (GR + 10), h.y - Math.cos(h.rot) * (GR + 10), 112, 62, h.rot, 0, TAU); X.clip(); drawActor('grim', t, gs); X.restore();
};
CAST_FRONT.push((t, gs) => { if (HEAP.get('vis', t) && t >= T_BURY - 0.1 && t < T_A10 + 0.3) drawHeap(t, gs); });
// the mole's compass
CAST_FRONT.push(t => { if (stepv(COMPASS, t) !== 1) return; const m = moleAt(t); const x = m.x, y = m.y - 150; circ(x, y, 46, '#d8a040', 6); circ(x, y, 36, '#fffbe8', 4); X.save(); X.translate(x, y); X.rotate(t * 22 + Math.sin(t * 7) * 3); poly([0, -32, 8, 0, -8, 0], '#e8303a', 3); poly([0, 32, 8, 0, -8, 0], '#8a8aa0', 3); X.restore(); circ(x, y, 6, OL, 0); });
FXD.magWaves = (f, t, a) => { const g = TRACKS.grim.posAt(Math.min(t, T_BURY)); for (let i = 0; i < 5; i++) { const q = (a * 1.4 + i / 5) % 1; withAlpha(1 - q, () => { X.beginPath(); X.arc(g.x - 230 - q * 900, g.y - 120, 60 + q * 260, Math.PI * 0.55, Math.PI * 1.45); X.strokeStyle = i % 2 ? '#e8303a' : '#7ad8ff'; X.lineWidth = 14; X.stroke(); }); } };
FXD.ironFly = (f, t, a) => { for (let i = 0; i < 14; i++) { const st = f.t0 + hash(i * 5) * 1.4, k = seg(t, st, f.t1); if (t < st) continue; const x0 = SEAX[0] + 100 + hash(i * 3) * 1300, p = arc(k, 0, 1, x0, SEA, 1650 + (hash(i) - 0.5) * 300, L8 - 200 - hash(i * 7) * 200, 300 + 300 * hash(i * 2)); X.save(); X.translate(p.x, p.y); X.rotate(k * 8 + i); if (i % 4 === 0) { circ(0, 0, 40, '#7a7a8a', 6); circ(0, 0, 14, '#3a3a4a', 4); } else ell(0, 0, 30, 22, '#c8c0b8', 5); X.restore(); } };
FXD.ironSplash = (f, t) => blobs(f.x, f.y, f.t0, t, 26, 1300, 21, ['#ffffff', '#c8c0b8', '#8a8a9a'], 1.2, 2600, 1.2);
FXD.junkBurst = (f, t, a) => { for (let i = 0; i < 18; i++) { const ang = -Math.PI * (0.1 + 0.8 * hash(i * 3)), v = 600 + 700 * hash(i * 5), x = f.x + Math.cos(ang) * v * a, y = f.y - 100 + Math.sin(ang) * v * a + 1300 * a * a; if (y > f.y + 20) continue; X.save(); X.translate(x, y); X.rotate(a * 10 + i); if (i % 3) ell(0, 0, 34, 24, i % 2 ? '#9a9aaa' : '#6a6a7a', 5); else rr(-60, -18, 120, 36, 14, '#5a5a6a', 5); X.restore(); } dust(f.x, f.y, f.t0, t, 8, 90, '#c8c0b8'); };
FXD.pipSweat = (f, t, a) => { const p = TRACKS.pip.posAt(t); for (let i = 0; i < 3; i++) { const q = (a * 1.6 + i / 3) % 1; withAlpha(1 - q, () => ell(p.x + (i - 1) * 70, p.y - PR * 2 - 10 + q * 120, 10, 16, '#8fd8ff', 4)); } };
FXD.stars = (f, t, a) => { for (let i = 0; i < 4; i++) { const ang = a * 6 + i * 1.57; star(f.x + Math.cos(ang) * 90, f.y + Math.sin(ang) * 30, 22, '#ffe24a', 4, a * 4); } };
FXD.skullThrow = (f, t, a) => { X.save(); X.translate(f.x - 900 * a, f.y - 120 * a); X.rotate(-a * 4); dpSkull(0, 0, 0.5, 0, 0.1); X.restore(); };
FXD.burpBlast = (f, t, a, k) => { for (let i = 0; i < 6; i++) { const q = clamp(k * 1.4 - i * 0.08); if (q <= 0) continue; puff(f.x - 220 * q * (1 + i * 0.3), f.y + (i - 2.5) * 30 * q, 40 + 60 * q, (1 - q) * 0.8, '#c8f0a0'); } impactRing(f.x - 60, f.y, f.t0, t, 260, '#c8f0a0', 0.4); };
// the centre: a round, glowing hollow with floating crystals, bits from every layer, and the gem in its socket
BACK.push((t, c) => {
  const vh = H / c.z; if (c.y + vh / 2 < S0.y - S0.r - 300 || c.y - vh / 2 > S0.y + S0.r + 300) return;
  X.save(); X.beginPath(); X.arc(S0.x, S0.y, S0.r, 0, TAU); X.fillStyle = rgrad(S0.x, S0.y, S0.r, ['#fffff0', '#fff0a0', '#ffc040', '#e07a10']); X.fill(); X.clip();
  for (let k = 0; k < 20; k++) { X.save(); X.translate(S0.x, S0.y); X.rotate(k / 20 * TAU + t * 0.04); poly([0, -30, 1000, -110, 1000, 110, 0, 30], 'rgba(255,255,255,.16)', 0); X.restore(); }
  // crystals growing inward from the shell
  for (let k = 0; k < 22; k++) { const a = k / 22 * TAU + 0.1, x = S0.x + Math.cos(a) * (S0.r + 20), y = S0.y + Math.sin(a) * (S0.r + 20); dpCrystal(x, y, 90 + 70 * hash(k), a - Math.PI / 2 + Math.PI, k % 2 ? '#fff6c0' : '#ffe680', t, 0.4); }
  // floating bits from every layer (no gravity)
  const bits = [['bone', -420, -420], ['carrot', 520, -560], ['shell', -560, 260], ['diamond', 560, 300], ['wheel', -260, 560], ['carrot', 300, 620], ['bone', 640, -120], ['diamond', -660, -120]];
  for (const [i, [k, dx, dy]] of bits.entries()) { const x = S0.x + dx + Math.sin(t * 0.5 + i) * 30, y = S0.y + dy + Math.cos(t * 0.4 + i * 2) * 30, r = t * 0.3 * (i % 2 ? 1 : -1) + i;
    X.save(); X.translate(x, y); X.rotate(r);
    if (k === 'bone') { rr(-60, -14, 120, 28, 14, '#f4e6c8', 5); circ(-60, 0, 20, '#f4e6c8', 5); circ(60, 0, 20, '#f4e6c8', 5); }
    else if (k === 'carrot') { poly([-14, -40, 14, -40, 0, 50], '#ff8a2a', 5); poly([-8, -40, -18, -70, 0, -46, 18, -70, 8, -40], '#5ec04a', 4); }
    else if (k === 'shell') dpFossilShell(0, 0, 44, 0);
    else if (k === 'diamond') dpDiamond(0, 0, 26, t, i);
    else { circ(0, 0, 44, '#7a7a8a', 6); circ(0, 0, 16, '#3a3a4a', 4); for (let s = 0; s < 6; s++) line(Math.cos(s) * 16, Math.sin(s) * 16, Math.cos(s) * 40, Math.sin(s) * 40, OL, 4); }
    X.restore(); }
  dpGlowDot(S0.x, S0.y, 700, '255,250,220', 0.5);
  X.restore();
  X.beginPath(); X.arc(S0.x, S0.y, S0.r, 0, TAU); X.strokeStyle = 'rgba(40,16,6,.9)'; X.lineWidth = 34; X.stroke(); X.strokeStyle = '#ffd24a'; X.lineWidth = 8; X.stroke();
  // the socket (a ring held by four crystal arms) and the gem in it
  const sx = S0.x, sy = S0.y + 60;
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2; line(sx + Math.cos(a) * 90, sy + Math.sin(a) * 60, sx + Math.cos(a) * 260, sy + Math.sin(a) * 200, '#fff6c0', 18); }
  X.beginPath(); X.ellipse(sx, sy, 110, 46, 0, 0, TAU); X.strokeStyle = OL; X.lineWidth = 34; X.stroke(); X.strokeStyle = '#d8a040'; X.lineWidth = 22; X.stroke();
  if (t < T_GOT + 0.6) dpGem(sx, sy - 40, 0.62, t, 1);
  else { ell(sx, sy, 90, 34, '#ff6a1a', 0); const h = seg(t, T_GEM, T_JET); if (h > 0) for (let k = 0; k < 6; k++) { const q = (t * 3 + k / 6) % 1; puff(sx + (hash(k) - 0.5) * 80, sy - 40 - q * 200 * h, 20 + 30 * q, (1 - q) * h, '#fff8ec'); } }
});
// item drawers for this file
{
  const base = drawItem;
  drawItem = function (kind, hp, R, side, t) {
    const [x, y] = hp[side];
    if (kind === 'melt') { const k = seg(t, stepT(PITEM, t), stepT(PITEM, t) + 1.4); rr(x - 18, y - 90 + 50 * k, 36, 70 - 50 * k, 14, '#7ad8ff', 5); line(x, y - 20, x, y + 10, '#d8a05a', 7); for (let i = 0; i < 3; i++) { const q = (t * 2 + i / 3) % 1; ell(x + (i - 1) * 10, y + 10 + q * 120, 7, 10, '#7ad8ff', 3); } return; }
    if (kind === 'stick') { line(x, y - 40, x, y + 10, '#d8a05a', 9); return; }
    return base(kind, hp, R, side, t);
  };
}
function stepT(l, t) { let v = l[0][0]; for (const [tt] of l) { if (t >= tt) v = tt; else break; } return v; }
// shots
{
  fol(T_DIG9 - 0.2, t => [...molePt(320)(t), ...pipPt(260)(t)], { size: 0.45, follow: 0.4, ease: 0.6 });
  fol(T_A9 - 0.5, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.36, follow: 0.3, ease: 0.6 });
  shot(T_A9 + 1.0, { x: 500, y: L8 - 430, z: 0.6, ease: 1.0 });
  fol(T_A9 + 2.2, t => [...molePt(300)(t), ...pipPt(240)(t)], { size: 0.28, follow: 0.3, ease: 0.6 });
  fol(T_A9 + 5.6, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.42, follow: 0.35, ease: 0.7 });
  fol(T_A9 + 8.0, t => [...grimPt(260)(t), [1520, L8 - 200, 200]], { size: 0.36, follow: 0.3, ease: 0.6 });
  fol(T_MAG - 0.4, t => [...grimPt(260)(t), ...pipPt(240)(t)], { size: 0.62, follow: 0.3, ease: 0.6 });
  shot(T_BURY - 0.4, { x: 1550, y: L8 - 380, z: 0.62, ease: 0.4 });
  fol(T_BURY + 0.6, t => [[HEAP.pos(t).x, HEAP.pos(t).y - 280, 360]], { size: 0.38, follow: 0.4, ease: 0.6 });
  fol(T_SLIDE - 0.2, t => [[HEAP.pos(t).x, HEAP.pos(t).y - 280, 380], [WX, SEA, 300]], { size: 0.55, follow: 0.4, ease: 0.6 });
  fol(T_SINK + 0.4, t => [...pipPt(300)(t), ...grimPt(300)(t)], { size: 0.45, follow: 0.6, ease: 0.3 });
  fol(T_A10 + 0.6, t => [...pipPt(260)(t), ...molePt(240)(t), ...grimPt(240)(t)], { size: 0.55, follow: 0.3, ease: 0.6 });
  fol(T_A10 + 2.2, t => [...pipPt(240)(t), ...molePt(240)(t)], { size: 0.32, follow: 0.3, ease: 0.6 });
  fol(T_POPS + 2.0, t => [...pipPt(220)(t)], { size: 0.26, follow: 0.3, ease: 0.5 });
  fol(T_POPS + 4.2, t => [...grimPt(260)(t), ...pipPt(240)(t)], { size: 0.5, follow: 0.3, ease: 0.6 });
  fol(T_DIGC + 0.2, t => [...molePt(320)(t), ...podPt(300)(t)], { size: 0.5, follow: 0.4, ease: 0.6 });
  shot(T_AC - 0.3, { x: S0.x, y: S0.y - 120, z: 0.56, ease: 0.8 });
  fol(T_AC + 3.6, t => [...pipPt(260)(t), ...molePt(260)(t)], { size: 0.4, follow: 0.3, ease: 0.8 });
  shot(T_GIN - 0.2, { x: S0.x + 100, y: S0.y - 80, z: 0.52, ease: 0.8 });
  fol(T_ATT1 + 0.4, t => [...grimPt(260)(t), ...pipPt(240)(t)], { size: 0.45, follow: 0.3, ease: 0.7 });
  fol(T_ATT2, t => [...grimPt(260)(t)], { size: 0.3, follow: 0.4, ease: 0.6 });
  shot(T_ATT2 + 0.7, { x: S0.x + 250, y: S0.y - 120, z: 0.5, ease: 0.4 });
  fol(T_ATT3, t => [...grimPt(260)(t), [S0.x, S0.y, 220]], { size: 0.45, follow: 0.3, ease: 0.6 });
  fol(T_GOT + 0.3, t => [...grimPt(300)(t)], { size: 0.32, follow: 0.3, ease: 0.6 });
  shot(T_GEM + 0.8, { x: S0.x, y: S0.y - 60, z: 0.55, ease: 0.6 });
}
QA_IGNORE.push({ check: 'floating', who: 'pip', t0: T_A9 + 5.8, t1: T_SINK + 3 }, { check: 'floating', who: 'grim', t0: T_SLIDE - 0.2, t1: T_A10 + 0.5 }, { check: 'sunk', who: 'pip', t0: T_A9 + 5.8, t1: T_SINK + 3 }, { check: 'sunk', who: 'grim', t0: T_SLIDE, t1: T_A10 + 0.5 },
  { check: 'floating', who: 'pip', t0: T_DIGC, t1: T_JET + 1 }, { check: 'floating', who: 'grim', t0: tIn10, t1: T_JET + 1 }, { check: 'sunk', who: 'pip', t0: T_DIGC, t1: T_JET + 1 }, { check: 'sunk', who: 'grim', t0: tIn10, t1: T_JET + 1 });
