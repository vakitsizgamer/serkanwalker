'use strict';
// ===========================================================================
//  s3 · layer 4, deep rock: a mine-cart chase (Grim throws the switch too early and loops himself off the
//       broken loop-the-loop, the cart lands on his head) and layer 5, the bottom of the crust: the giant
//       worm drags Grim through its holes, swallows and spits him out, then eats Pip's sandwich and gives
//       Pip and the mole a ride down.
// ===========================================================================
const WEMERGE = [];                                         // [t, x, y]: the body behind the head starts at this hole
let WBULGE = t => 0;
// ------------------------------- worm body (head history) ----------------------------------
const WLAG = 0.07, WN = 16;
const WSP = 78; let WCACHE = { t: null, pts: null };
function wormPts(t) {             // body points by arc length along the head's path (no bunching when the head slows)
  if (WCACHE.t === t) return WCACHE.pts;
  let e = null; for (const w of WEMERGE) if (w[0] <= t) e = w;
  const t0 = e ? e[0] : t - 8, pts = new Array(WN); let p = WORM.pos(t), px = p.x, py = p.y, d = 0, k = WN - 1; pts[k--] = [px, py];
  for (let tt = t - 1 / 120; k >= 0 && tt > t0; tt -= 1 / 120) { const q = WORM.pos(tt); const sd = Math.hypot(q.x - px, q.y - py);
    while (k >= 0 && d + sd >= (WN - 1 - k) * WSP) { const f = sd ? ((WN - 1 - k) * WSP - d) / sd : 0; pts[k--] = [lerp(px, q.x, f), lerp(py, q.y, f)]; }
    d += sd; px = q.x; py = q.y; }
  const end = e ? [e[1], e[2]] : [px, py]; while (k >= 0) pts[k--] = end;
  WCACHE = { t, pts }; return pts;
}
function wormPt(t, i) { return wormPts(t)[i]; }

// ------------------------------- descent 4 → deep rock (the mine) ----------------------------
const L4 = LN[4], RAIL = L4 - 40, LOOP = { x: 900, y: L4 - 440, r: 400 }, LEVER_X = 600, GAP = 0.8 * Math.PI;
const tM4 = moleDescend(T_DIG4, 3, 420, 3.2);
tailRide(P, tM4 - P.t);
P.set({ on: undefined, noLean: undefined }).fall(640, L4).hands(null, 0.2).expr('excited');
const T_ARR4 = P.t;
gauge(T_DIG4, T_ARR4 + 3); music(T_DIG4, T_ARR4, 'build');
card(T_ARR4 + 0.3, 4, 4); music(T_ARR4, T_ARR4 + 3.2, 'sneaky');
CARTG.x = -900; CARTG.y = RAIL; CARTP.x = -1250; CARTP.y = RAIL;
// gold everywhere; Pip bites a nugget like a pirate; Grim crashes in, jumps into a cart and races off
{
  MOLE.at(T_ARR4 + 0.4).set({ expr: 'joy', hands: 'point' }).wait(1.2).set({ hands: 'rest', expr: 'happy' });
  P.at(T_ARR4 + 0.5).look([700, L4 - 700]).vo('gasp', { pitch: 1.2 }).wait(0.9).look(null);
}
const T_GCART = Math.max(tLand4 + 0.5, T_ARR4 + 1.6);
{
  G.at(T_GCART).set({ on: undefined, noLean: undefined }).jumpTo(-640, L4, { h: 120 }).expr('evil').vo('laugh', { n: 3 }).run(-900).jumpTo(-900, RAIL - 130, { h: 140, on: 'cart' });
}
const T_GO_G = G.t + 0.3, T_JCT = T_GO_G + 3.1;
CARTG.at(T_GO_G).move(3.1, LOOP.x, RAIL, 'i2');
{ const t0 = CARTG.t, d = 0.9; CARTG.path(d, t => { const k = seg(t, t0, t0 + d), f = GAP * k; return { x: LOOP.x + LOOP.r * Math.sin(f), y: LOOP.y + LOOP.r * Math.cos(f), rot: -f }; }); }
const T_FLY = CARTG.t, FLY0 = [LOOP.x + LOOP.r * Math.sin(GAP), LOOP.y + LOOP.r * Math.cos(GAP)], VFLY = [-905, -656], T_GLAND = T_FLY + 1.06;
CARTG.path(1.2, t => { const a = Math.min(t, T_GLAND + 0.15) - T_FLY; return { x: FLY0[0] + VFLY[0] * a, y: Math.min(L4 - 40, FLY0[1] + VFLY[1] * a + 1300 * a * a), rot: -GAP - a * 9 }; });
// Grim rides it all: up the loop, off the gap, splat on the floor
{
  const t0 = T_GO_G - 0.3; ride(G, CARTG, T_FLY - t0, 0, -130, { rot: true, on: 'cart' });
  { const A = T_GLAND - T_FLY, dyE = L4 - (FLY0[1] + VFLY[1] * A + 1300 * A * A);
  G.set({ on: undefined, noLean: true }).path(A, t => { const a = t - T_FLY, k = E.sm(clamp(a / A)), r = -GAP - a * 7; return { x: FLY0[0] + VFLY[0] * a + 130 * Math.sin(r) * (1 - k), y: FLY0[1] + VFLY[1] * a + 1300 * a * a - 130 * Math.cos(r) * (1 - k) + dyE * k, rot: lerp(-GAP, -2 * Math.PI, k), air: true }; }); }
  G.set({ noLean: undefined }).teleport(FLY0[0] + VFLY[0] * (T_GLAND - T_FLY), L4).impact(0.45).cue('thud', 1).cue('crash', 0.9);
  GHAT.push([T_GLAND + 0.15, 'cart']); cue(T_GLAND + 0.15, 'clang', 1); addShake(T_GLAND, 22, 0.5); camPunch(T_GLAND, 0.08);
  AT(G, T_GO_G - 0.2, g => g.expr('evil').vo('laugh', { n: 4 }));
  AT(G, T_GO_G + 1.6, g => g.look([-1250, L4 - 200]).expr('evil'));
  AT(G, T_JCT - 0.45, g => g.look(null).hands([[-1.1, 0.3], [1.3, 0.1]], 0.12).cue('click', 0.8).hands(null, 0.2, 0.25));
  AT(G, T_JCT + 0.25, g => g.expr('shock').vo('whoa'));
  AT(G, T_FLY, g => g.expr('scared').vo('scream', { d: 0.9 }));
}
const LEVER = [[0, 0], [T_JCT - 0.4, 1, 'o']];
// Pip and the mole jump over Grim's cart, take the other one; the mole flips the switch back
{
  P.at(T_GCART + 0.4).expr('determined').run(-150);
  P.at(T_GO_G + 1.62).jumpTo(-150, L4, { h: 330, d: 0.75, antic: false }).expr('joy').run(-1200).jumpTo(-1200, RAIL - 130, { h: 120, on: 'cart', d: 0.4 });
  MOLE.at(T_GCART + 0.5).set({ hands: 'rest', expr: 'determined', flip: -1 }).hop(0.9, -320, L4, 30);
  MOLE.at(T_GO_G + 1.45).set({ hands: 'up' }).hop(0.8, -320, L4, 330).set({ hands: 'rest' }).hop(0.6, -1100, L4, 60).hop(0.4, -1310, RAIL - 130, 120);
}
const T_GO_P = Math.max(P.t, MOLE.t) + 0.1;
CARTP.at(T_GO_P).move(2.75, LEVER_X + 40, RAIL, 'i2').move(0.18, LEVER_X + 290, RAIL, 'lin').move(0.55, 1830, RAIL, 'lin');
const T_BUMP = CARTP.t;
LEVER.push([T_GO_P + 2.55, 0, 'o']);
{
  P.at(Math.max(P.t, T_GO_P - 0.05)); ride(P, CARTP, T_BUMP - P.t, 50, -130, { on: 'cart' });
  AT(P, T_GO_P + 0.4, p => p.expr('excited').vo('whoa'));
  P.set({ on: undefined, noLean: undefined }).jumpTo(2060, L4, { h: 260, d: 0.8, antic: false }).expr('joy').vo('yay');
  MOLE.at(T_GO_P - 0.05).set({ flip: 1, hands: 'cheer', expr: 'joy' }).path(T_BUMP - (T_GO_P - 0.05), t => { const c = CARTP.pos(t); return { x: c.x - 60, y: c.y - 130 }; });
  AT(MOLE, T_GO_P + 2.2, m => m.set({ hands: 'point', expr: 'determined' }).set({ hands: 'cheer', expr: 'joy' }, 0.6));
  MOLE.hop(0.8, 2200, L4, 240).set({ hands: 'rest' });
  cue(T_BUMP, 'crash', 0.8); cue(T_GO_P + 2.55, 'click', 0.8);
  for (let t = T_GO_G; t < T_FLY; t += 1) cue(t, 'rails', 0.6); for (let t = T_GO_P; t < T_BUMP; t += 1) cue(t, 'rails', 0.55, 1.1);
  music(T_GO_G - 0.5, T_BUMP + 1, 'chase');
}
// Grim stumbles around blind with the cart on his head, bonks the beams, then whistles for the pod
const T_BLIND = T_GLAND + 0.7;
{
  G.at(T_BLIND).set({ noLean: undefined }).walkTo(470, { d: 1.2 }).knockback(-160, { h: 60, y: L4, spin: 0, bounces: 0, hitSfx: 'bonk' }).walkTo(-30, { d: 1.2 }).knockback(140, { h: 60, y: L4, spin: 0, bounces: 0, hitSfx: 'bonk' });
  AT(P, T_BLIND + 1.4, p => p.expr('laugh').vo('laugh')); AT(MOLE, T_BLIND + 1.5, m => m.set({ expr: 'laugh', hands: 'cheer' }));
  G.hands([[-0.7, -1.4], [0.7, -1.4]], 0.2).wait(0.4).cue('whoosh', 0.7); GHAT.push([G.t, 'skull']); fx('cartToss', G.t, G.t + 1.0, { x: G.x, y: L4 - 300 }); G.hands(null, 0.2).set({ dizzy: 1 }).wait(1.0).set({ dizzy: undefined });
  G.expr('angry').cue('beep', 0.8, 1.6).wait(0.3);
  POD.at(G.t).set({ spin: 1, lights: 1 }).hop(0.6, -150, L4 - POD_SEAT, 220).hop(0.5, G.x, L4 - POD_SEAT, 160).set({ spin: 0 });
  G.at(POD.t - 0.45).jumpTo(G.x, L4 - POD_SEAT, { h: 120, d: 0.45, on: 'pod' });
}
const tIn4 = G.t, tLand5 = podDescend(POD.t + 0.3, 4, G.x, G.x, 3.0);
gRide(tIn4, tLand5);
MOLE.at(Math.max(MOLE.t, tIn4 - 0.6)).set({ expr: 'determined', hands: 'rest' });
P.at(Math.max(P.t, tIn4 - 0.3)).jumpTo(2200, L4 - 230, { h: 120, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15).expr('excited');
const T_DIG5 = P.t + 0.05;

// ------------------------------- descent 5 → the bottom of the crust (the giant worm) ------------
const L5 = LN[5];
const tM5 = moleDescend(T_DIG5, 4, 2200, 3.2);
tailRide(P, tM5 - P.t);
P.set({ on: undefined, noLean: undefined }).fall(1950, L5).hands(null, 0.2).expr('happy');
const T_ARR5 = P.t;
gauge(T_DIG5, T_ARR5 + 3); music(T_DIG5, T_ARR5, 'build');
card(T_ARR5 + 0.3, 5, 5); music(T_ARR5, T_ARR5 + 4, 'sneaky');
// worm head keys: emerges from a hole, travels, re-enters another hole (body slides in), and so on
const HOLE = i => [DP_HOLES5[i][0], L5 + DP_HOLES5[i][1]];
const T_WORM = T_ARR5 + 4.2;
{
  P.at(T_ARR5 + 0.6).look([1600, L5 - 700]).expr('confused'); MOLE.at(T_ARR5 + 0.6).set({ expr: 'happy', hands: 'wave' }).wait(1.4).set({ hands: 'rest' });
  fx('wormlet', T_ARR5 + 0.8, T_ARR5 + 3.4, { x: 2050, y: L5 - 950 }); cue(T_ARR5 + 1.0, 'giggle_soft', 0.6);
  cue(T_WORM - 1.4, 'rumble', 0.8); cue(T_WORM - 0.6, 'rumble', 1); addShake(T_WORM - 1.2, 8, 1.4);
  P.at(T_WORM - 1.2).look(null).expr('scared'); MOLE.at(T_WORM - 1.1).set({ expr: 'scared', hands: 'up' });
  // the worm bursts out of hole 3 and looks around
  const [hx, hy] = HOLE(3);
  WORM.x = hx; WORM.y = hy; WEMERGE.push([T_WORM, hx, hy]);
  WORM.at(T_WORM).set({ vis: 1, mouth: 0.8, expr: 'shock' }).move(0.9, 1050, L5 - 300, 'o').set({ mouth: 0, expr: 'happy' })
    .path(2.6, (t => { const t0 = T_WORM + 0.9; return t => { const k = seg(t, t0, t0 + 2.6); return { x: 1050 + Math.sin(k * 6) * 40, y: L5 - 300 - Math.abs(Math.sin(k * 9)) * 30 }; }; })());
  WORM.set({ look: 'grim' }, -2.6).set({ look: 'pip' }, -1.3).set({ look: null }, 0);
  cue(T_WORM, 'crash', 0.9); cue(T_WORM + 0.15, 'growl', 0.7, 1.3); cue(T_WORM + 2.0, 'sniff', 0.9); cue(T_WORM + 2.8, 'sniff', 0.9);
  P.at(T_WORM + 0.2).expr('shock').vo('gasp'); AT(G, Math.max(G.t, T_WORM + 0.2), g => g.expr('shock'));
}
// Grim lassoes the worm to ride it — the worm drags him through three holes and slams him down
const T_LASSO = T_WORM + 3.9;
const T_YANK = T_LASSO + 1.0;
{
  G.at(Math.max(G.t, tLand5 + 0.3)).set({ on: undefined, noLean: undefined }).jumpTo(G.x + 160, L5, { h: 120 }).expr('evil');
  item(GITEM, T_LASSO - 0.8, 'rope');
  AT(G, T_LASSO - 0.8, g => g.expr('evil').vo('laugh', { n: 3 }).hands([[-1.1, 0.3], [0.6, -1.4]], 0.2));
  AT(G, T_LASSO, g => g.hands([[-1.1, 0.3], [1.4, -0.2]], 0.1).cue('whoosh', 0.8));
  item(GITEM, T_LASSO + 0.05, null); fx('lasso', T_LASSO + 0.05, T_YANK, {});
  // worm: tug, then rush into hole 2, out of hole 1, into hole 0, out of hole 4, slam
  const h2 = HOLE(2), h1 = HOLE(1), h0 = HOLE(0), h4 = HOLE(4);
  WORM.at(T_YANK - 0.4).set({ expr: 'shock', mouth: 0.5 }).shake(0.4, 10).set({ expr: 'angry', mouth: 0 })
    .move(0.55, h2[0], h2[1], 'i2').wait(0.85).set({ vis: 0 });
  const tE1 = WORM.t + 0.35; WORM.at(tE1).move(0.001, h1[0], h1[1]).set({ vis: 1 }); WEMERGE.push([tE1, h1[0], h1[1]]);
  WORM.move(0.7, -800, L5 - 450, 'sm').move(0.55, h0[0], h0[1], 'i2').wait(0.85).set({ vis: 0 });
  const tE2 = WORM.t + 0.35; WORM.at(tE2).move(0.001, h4[0], h4[1]).set({ vis: 1 }); WEMERGE.push([tE2, h4[0], h4[1]]);
  WORM.move(0.6, 1150, L5 - 520, 'o').move(0.35, 700, L5 - 200, 'i2').set({ expr: 'happy' });
  const T_SLAM = WORM.t;
  // Grim on the rope behind the head (hidden while inside the rock)
  G.at(T_YANK); { const gx0 = G.x, gy0 = G.y; G.set({ on: 'rope', noLean: true }).path(T_SLAM - T_YANK, t => { const p = wormPt(t, 7), k = E.o(seg(t, T_YANK, T_YANK + 0.45)); return { x: lerp(gx0, p[0], k), y: lerp(gy0, p[1] + 60, k) - Math.sin(Math.PI * k) * 120, rot: Math.sin(t * 13) * 0.6 * k, air: true }; }); }
  for (const [a, b] of [[T_YANK + 1.11, tE1 + 0.56], [tE1 + 1.81, tE2 + 0.56]]) { G.set({ hidden: true }, a); G.set({ hidden: undefined }, b); }
  G.vo('scream', { d: 1.0, dt: -(T_SLAM - T_YANK) + 0.1 });
  G.set({ on: undefined, noLean: undefined }).fall(700, L5, { land: 0.5 }).expr('shock');
  addShake(G.t, 24, 0.5); camPunch(G.t, 0.08); cue(G.t, 'crash', 1); cue(T_YANK + 0.5, 'thud', 0.8); cue(tE1, 'crash', 0.8); cue(tE2, 'crash', 0.8);
  cue(T_YANK + 0.3, 'whoosh_big', 0.8); cue(tE1 + 0.1, 'whoosh_big', 0.8); cue(tE2 + 0.1, 'whoosh_big', 0.8);
  music(T_LASSO - 1, G.t + 0.5, 'frantic');
}
const T_GULP = G.t + 0.9;
// the worm swallows Grim, a bulge runs down its body, it spits him out covered in goo
{
  WORM.at(Math.max(WORM.t, T_GULP - 0.7)).set({ look: 'grim', expr: 'happy' }).move(0.6, 830, L5 - 160, 'sm').set({ mouth: 1 }).move(0.25, 720, L5 - 120, 'i2').set({ mouth: 0, expr: 'joy' })
    .move(0.6, 1000, L5 - 360, 'sm').shake(1.2, 6).set({ expr: 'shock', mouth: 0.4 }).move(0.4, 1080, L5 - 420, 'o').set({ mouth: 1 }).move(0.2, 1020, L5 - 360, 'o').set({ mouth: 0, expr: 'confused', look: null });
  G.at(T_GULP + 0.2).hide();
  const T_SPIT = T_GULP + 2.9;
  cue(T_GULP + 0.2, 'slurp', 1); cue(T_GULP + 1.0, 'squish', 0.8); cue(T_SPIT, 'spit', 1); cue(T_SPIT + 0.05, 'mud_splat', 0.9);
  G.at(T_SPIT).teleport(1080, L5 - 500).show().set({ goo: 1 }).expr('shock').jumpTo(300, L5, { h: 260, d: 0.9, antic: false }).set({ dizzy: 1 }).wait(1.4).set({ dizzy: undefined }).expr('sad').cue('drip', 0.7);
  GOO.push([T_SPIT, 1]);
  P.at(T_SPIT + 1.0).expr('laugh').vo('laugh'); MOLE.at(Math.max(MOLE.t, T_SPIT + 1.0)).set({ expr: 'laugh', hands: 'cheer' });
  WBULGE = t => seg(t, T_GULP + 0.3, T_SPIT - 0.4);
}
// the worm turns to Pip; Pip offers the sandwich; the worm loves it and gives them a ride down
const T_OFFER = T_GULP + 5.6;
{
  WORM.at(T_OFFER - 1.4).set({ look: 'pip', expr: 'happy' }).move(1.0, 1500, L5 - 240, 'sm');
  P.at(T_OFFER - 1.3).expr('scared'); MOLE.at(T_OFFER - 1.3).set({ expr: 'scared', hands: 'up' }).hop(0.5, 2180, L5, 60);
  P.at(T_OFFER - 0.3).expr('determined').hands([[-1.1, 0.3], [1.35, -0.25]], 0.25).vo('hum', { pitch: 1.1 });
  WORM.at(T_OFFER + 0.3).move(0.6, 1700, L5 - 200, 'sm').set({ mouth: 0.9 }).move(0.2, 1750, L5 - 200, 'i2').set({ mouth: 0, expr: 'joy' }).wait(0.2);
  item(PITEM, T_OFFER + 1.1, null); cue(T_OFFER + 1.1, 'munch', 1); cue(T_OFFER + 1.5, 'munch', 0.9); cue(T_OFFER + 2.0, 'cheer_chime', 0.8);
  fx('hearts', T_OFFER + 1.9, T_OFFER + 3.6, { k: 'worm' });
  P.at(T_OFFER + 1.2).hands(null, 0.2).expr('happy').vo('giggle', { dt: 0.6 }); MOLE.at(T_OFFER + 1.9).set({ expr: 'joy', hands: 'rest' });
  WORM.path(1.6, (() => { const t0 = WORM.t; return t => { const k = seg(t, t0, t0 + 1.6); return { x: 1750 - Math.sin(k * Math.PI * 2) * 40, y: L5 - 200 + Math.sin(k * Math.PI * 4) * 20 }; }; })());
  WORM.move(0.6, 1650, L5 - 120, 'sm');
}
const T_RIDE = WORM.t;
const wormRidePt = (t, dx) => { const p = wormPt(t, 13); return [p[0] + dx, p[1] - 115]; };
{
  P.at(T_RIDE - 0.1).jumpTo(wormRidePt(T_RIDE + 0.45, 20)[0], wormRidePt(T_RIDE + 0.45, 20)[1], { h: 140, d: 0.55, on: 'worm' }).expr('excited');
  MOLE.at(T_RIDE - 0.05).hop(0.55, wormRidePt(T_RIDE + 0.5, -80)[0], wormRidePt(T_RIDE + 0.5, -80)[1], 160);
}
// dive: down through the floor into the rock, all the way to the mantle
const T_DIVE = T_RIDE + 1.1, X_DIVE = 1300, L6 = LN[6];
{
  WORM.at(T_DIVE).move(0.6, 1500, L5 - 420, 'sm').move(0.5, X_DIVE, L5 + 40, 'i2').move(3.0, X_DIVE, dpTop(6) + 120, 'lin').move(0.8, 900, L6 - 300, 'o').set({ expr: 'joy' });
  dpTunnel(X_DIVE, L5 + 10, dpTop(6) + 80, T_DIVE + 1.0, T_DIVE + 4.1, 320);
  for (let k = 0; k < 3; k++) cue(T_DIVE + 1.2 + k, 'dig', 0.7, 0.7);
  cue(T_DIVE + 1.1, 'crash', 0.8); cue(T_DIVE + 4.1, 'crash', 1);
  P.set({ on: 'worm', noLean: true }).path(WORM.t + 0.3 - P.t, t => { const p = wormRidePt(t, 20); return { x: p[0], y: p[1], air: true }; });
  AT(P, T_DIVE + 0.3, p => p.expr('excited').vo('whoa').hands([[-1.2, -0.9], [1.2, -0.9]], 0.2));
  MOLE.path(WORM.t + 0.3 - MOLE.t, t => { const p = wormRidePt(t, -80); return { x: p[0], y: p[1] }; });
  AT(MOLE, T_DIVE + 0.3, m => m.set({ hands: 'cheer', expr: 'joy' }));
  gauge(T_DIVE + 0.8, WORM.t + 3); music(T_DIVE, WORM.t, 'chase');
}
const T_ARR6 = WORM.t + 0.3;
// Grim, covered in goo, drills after them
{
  G.at(Math.max(G.t, T_OFFER + 2.6)).expr('angry').cue('beep', 0.8, 1.6).wait(0.3);
  POD.at(Math.max(POD.t, G.t)).set({ spin: 1 }).hop(0.6, G.x, L5 - POD_SEAT, 200).set({ spin: 0 });
  G.at(POD.t - 0.45).jumpTo(G.x, L5 - POD_SEAT, { h: 120, d: 0.45, on: 'pod' });
}
const tIn5 = G.t, tLand6 = podDescend(Math.max(POD.t + 0.3, T_DIVE + 1.2), 5, G.x, -700, 3.0);
gRide(tIn5, tLand6);

// ------------------------------- s3 drawing ------------------------------------------------------
const railPts = (() => { const p = []; for (let x = DP.x0 + 40; x <= 1990; x += 60) p.push([x, RAIL]); return p; })();
const loopPts = (() => { const p = []; for (let f = -0.05; f <= GAP + 0.001; f += 0.08) p.push([LOOP.x + LOOP.r * Math.sin(f), LOOP.y + LOOP.r * Math.cos(f)]); return p; })();
const loopPts2 = (() => { const p = []; for (let f = 1.22 * Math.PI; f <= 2 * Math.PI + 0.05; f += 0.08) p.push([LOOP.x + LOOP.r * Math.sin(f), LOOP.y + LOOP.r * Math.cos(f)]); return p; })();
BACK.push((t, c) => {
  if (near(4, c)) {
    for (const [x, h] of [[LOOP.x - 330, 360], [LOOP.x + 330, 360], [LOOP.x, 860]]) dpSupportBeam(x, L4, h);
    dpRails(loopPts); dpRails(loopPts2); dpRails(railPts);
    rr(1990, L4 - 160, 60, 160, 10, '#e8303a', 6); line(1990, L4 - 120, 2050, L4 - 120, '#fff', 6);
    // the switch lever
    const a = kf(t, LEVER); X.save(); X.translate(LEVER_X, RAIL + 10); rr(-30, -20, 60, 30, 8, '#6a6a7a', 5); X.rotate(-0.6 + 1.2 * a); line(0, 0, 0, -170, OL, 14); line(0, 0, 0, -170, '#c8c8d8', 7); circ(0, -175, 20, '#e8303a', 5); X.restore();
    poly([LOOP.x - 60, RAIL - 6, LOOP.x + 70, RAIL - 6 - 40 * a, LOOP.x + 70, RAIL - 6], a > 0.5 ? '#ffd34a' : '#8a8a9a', 0);
  }
  if (near(5, c)) for (const [x, dy] of DP_HOLES5) { /* holes are drawn by the theme */ }
});
CAST_BACK.push((t, gs, ps) => {
  if (CARTG.get('vis', t) !== 0 && t < T_GLAND + 0.15) { const q = CARTG.pos(t); dpCart(q.x, q.y, q.rot, 'back', '#c0392b'); }
  { const q = CARTP.pos(t); dpCart(q.x, q.y, 0, 'back', '#3a8ae8'); }
  // the worm (drawn behind the riders)
  if (WORM.get('vis', t) && t >= T_WORM) {
    const pts = []; for (let i = 0; i < WN; i++) pts.push(wormPt(t, i));
    const b = WBULGE(t);
    dpWorm(pts, t, { mouth: WORM.get('mouth', t), expr: WORM.get('expr', t), look: lookPt(WORM.get('look', t), t), r: 125 });
    if (b > 0 && b < 1) { const i = Math.round((1 - b) * (WN - 3)); const [x, y] = pts[Math.max(0, i)]; circ(x, y, 150, '#ff93ad', 7); ell(x - 30, y - 50, 40, 16, 'rgba(255,255,255,.3)', 0); }
  }
});
const lookPt = (l, t) => { if (!l) return null; const s = TRACKS[l].posAt(t); return [s.x, s.y - 100]; };
CAST_FRONT.push((t, gs, ps) => {
  if (CARTG.get('vis', t) !== 0 && t < T_GLAND + 0.15) { const q = CARTG.pos(t); dpCart(q.x, q.y, q.rot, 'front', '#c0392b'); }
  { const q = CARTP.pos(t); dpCart(q.x, q.y, 0, 'front', '#3a8ae8'); }
  // goo drips on Grim
  if (gs.goo && !gs.hidden) { withAlpha(0.85, () => { for (let k = 0; k < 6; k++) { const x = gs.x - 70 + k * 28, y = gs.y - GR * 2 + 20 + (k % 2) * 30, l = 30 + 20 * Math.sin(t * 3 + k); ell(x, y, 16, 12, '#ff9ac0', 0); rr(x - 6, y, 12, l, 6, '#ff9ac0', 0); } }); }
});
FXD.cartToss = (f, t, a, k) => { const ar = arc(k, 0, 1, f.x, f.y, f.x - 500, L4 - 40, 300); X.save(); X.translate(ar.x, ar.y); X.rotate(k * 8); dpCart(0, 80, 0, 'front', '#c0392b'); X.restore(); };
FXD.wormlet = (f, t, a, k) => { const q = Math.sin(Math.PI * k); X.save(); X.beginPath(); X.arc(f.x, f.y, 140, 0, TAU); X.clip(); dpWormlet(f.x - 120 + 130 * q, f.y + 40, t, 1.1, 0); X.restore(); };
FXD.lasso = (f, t, a, k) => { const h = handWorld('grim', t, 1), p = wormPt(Math.min(t, f.t1), WN - 2), q = E.o(clamp(a / 0.35)); const x = lerp(h[0], p[0], q), y = lerp(h[1], p[1], q); X.beginPath(); X.moveTo(h[0], h[1]); X.quadraticCurveTo((h[0] + x) / 2, Math.min(h[1], y) - 120 * (1 - q), x, y); X.strokeStyle = '#d8b878'; X.lineWidth = 10; X.stroke(); X.beginPath(); X.ellipse(x, y, 70, 40, 0.2, 0, TAU); X.stroke(); };
FXD.hearts = (f, t) => { const p = wormPt(t, WN - 1); hearts(p[0], p[1] - 160, f.t0, t, 5); };
QA_IGNORE.push({ check: 'floating', who: 'grim', t0: T_GO_G - 0.5, t1: T_GLAND + 0.1 }, { check: 'floating', who: 'pip', t0: T_GO_P - 0.5, t1: T_BUMP + 0.2 }, { check: 'floating', who: 'grim', t0: T_YANK - 0.1, t1: T_GULP + 4.5 }, { check: 'floating', who: 'pip', t0: T_RIDE - 0.2, t1: T_ARR6 + 0.2 });

// ------------------------------- camera (s3) ---------------------------------------------------
fol(T_DIG4 + 0.5, t => [...molePt(300)(t), ...pipPt(200)(t)], { size: 0.5, follow: 0.25, ease: 0.8 });
shot(T_ARR4 - 0.25, { x: 300, y: L4 - 480, z: 0.62 });
fol(T_ARR4 + 0.8, both(pipPt(220), molePt(240)), { size: 0.36, follow: false, ease: 0.6 });
shot(T_GCART - 0.1, { x: -600, y: L4 - 380, z: 0.85 });
fol(T_GO_G, t => [[CARTG.pos(t).x + 300, RAIL - 160, 300]], { size: 0.4, follow: 0.2, ease: 0.6 });
fol(T_GO_P - 0.2, t => [[CARTP.pos(t).x + 150, RAIL - 160, 300], [CARTG.pos(Math.min(t, T_JCT)).x, RAIL - 160, 200]], { size: 0.5, follow: 0.2 });
shot(T_JCT - 0.6, { x: 820, y: L4 - 480, z: 0.68 });
shot(T_GLAND + 0.6, { x: 620, y: L4 - 400, z: 0.72 });
fol(T_BUMP - 0.6, both(pipPt(240), molePt(240)), { size: 0.4, follow: 0.3 });
shot(T_BLIND + 1.1, { x: 260, y: L4 - 360, z: 0.9 });
fol(T_BLIND + 4.2, both(grimPt(220), podPt(280)), { size: 0.45, follow: 0.3, ease: 0.6 });
fol(tIn4 + 0.4, t => [...podPt(300)(t), ...molePt(300)(t)], { size: 0.62, follow: 0.3, ease: 0.8 });
fol(T_DIG5 + 0.8, t => [...molePt(300)(t), ...pipPt(200)(t)], { size: 0.5, follow: 0.25, ease: 0.8 });
shot(T_ARR5 - 0.25, { x: 1500, y: L5 - 480, z: 0.72 });
shot(T_WORM - 1.0, { x: 900, y: L5 - 520, z: 0.55, ease: 1.0 });
fol(T_WORM + 1.2, t => [wormPt(t, WN - 1).concat(260)], { size: 0.36, follow: 0.3, ease: 0.6 });
shot(T_LASSO - 1.0, { x: 500, y: L5 - 420, z: 0.66, ease: 0.5 });
shot(T_YANK + 0.3, { x: 350, y: L5 - 600, z: 0.5 });
fol(T_GULP - 0.6, t => [wormPt(t, WN - 1).concat(240), [700, L5 - 100, 150]], { size: 0.45, follow: 0.3, ease: 0.5 });
shot(T_GULP + 3.0, { x: 700, y: L5 - 430, z: 0.6, ease: 0.6 });
fol(T_OFFER - 1.4, t => [wormPt(t, WN - 1).concat(220), ...pipPt(200)(t)], { size: 0.45, follow: 0.3, ease: 0.7 });
fol(T_DIVE + 0.4, t => [wormPt(t, WN - 1).concat(300), wormPt(t, WN - 6).concat(200)], { size: 0.5, follow: 0.25, ease: 0.6 });
