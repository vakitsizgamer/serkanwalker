'use strict';
// ===========================================================================
//  Episode 15 — GIANT CARROT (farm). Pip pops carrots out of his patch into a basket — then finds one with
//  giant leaves that won't budge. Grim bumps Pip into the hay and claims it: pulling fails, a rope tied to his
//  waist catapults him back into the leaves, so he reverses his tractor in and revs it to the max, spraying mud
//  on Pip. Pip quietly waters the soil. The carrot rips out, the tractor shoots into the mud pond, Grim flies
//  into the mud and the giant carrot lands on his head. Pip carries it home, plants it and crunches it with the
//  chicks; Grim's climb-out fails, the exhaust coughs soot on him, and he sinks with a bloop.
//  Look: 2D characters on a 2.5D farm (parallax hills, perspective soil rows), the redressed-room set look.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;
const T_END = 35.6; window.T_TOTAL = T_END;
const LANE = FM.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0; const CUR = {};
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };   // schedule looks/expressions at t without moving

// ------------------------------- places / beats --------------------------------
const BASKX = 600, HAYX = 790, C1X = 940, C2X = 1040, GC = 1320, GLEN = 380, CANX = 760, COILX = 1650, POND = 2600, TRX = 1900, MUDX = 2940;
const POP1 = 0.5, POP2 = 2.25, PGRAB = 3.9, PLETGO = 5.05, BUMP = 5.8, YANK = 9.95, TRIN = [13.2, 14.5], ROPEON = [14.6, 14.9];
const REV = [15.2, 19.5], MUD1 = 15.7, WATER = [18.35, 19.3], LAUNCH = 19.5, DIVE = 20.15, GLAND = 20.6, CLAND = 20.95, SOOT = 21.8;
const CGRAB = 23.6, PLANT = [25.4, 25.8], BITES = [26.1, 26.9, 27.7], CLIMB = [24.6, 25.45], TOSS = [30.9, 32.0], SINK = 34.6;
const TROPE = 630;

// ------------------------------- tractor state ------------------------------------
function tracState(t) {
  let x = TRX, nose = 0, wheel = 0, shake = 0, lever = 0;
  if (t < TRIN[0]) x = 3200; else if (t < TRIN[1]) { const k = E.o(seg(t, TRIN[0], TRIN[1])); x = lerp(3200, TRX, k); wheel = -(3200 - x) / 100; }
  else wheel = -(3200 - TRX) / 100;
  if (t > REV[0] && t < LAUNCH) { const k = seg(t, REV[0], LAUNCH); lever = Math.min(1, 0.4 + 0.6 * seg(t, 17.0, 18.5)); shake = 2 + 6 * k; wheel += (t - REV[0]) * (14 + 10 * k); }
  if (t >= LAUNCH) { lever = 1; wheel += (LAUNCH - REV[0]) * 20; const k = seg(t, LAUNCH, DIVE); x = lerp(TRX, POND - 60, E.i2(k)); wheel += (x - TRX) / 100;
    if (t > DIVE) { nose = 0.32 * E.back(seg(t, DIVE, DIVE + 0.35)); shake = 4 * (1 - seg(t, DIVE, DIVE + 0.6)); } }
  return { x, y: LANE + (t > DIVE ? 40 * E.o(seg(t, DIVE, DIVE + 0.35)) : 0), nose, wheel, shake, lever };
}

// ------------------------------- held props ---------------------------------------
function canHold(hp) { const [x, y] = hp[1], tilt = NOW > WATER[0] && NOW < WATER[1] + 0.05 ? 0.7 * E.io(seg(NOW, WATER[0], WATER[0] + 0.25)) : 0; fmCan(x - 10, y + 50, tilt, 0.85); }
function carryHold(hp) { return (hp =>  { const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2; const dir = Math.sign(CUR.pip && CUR.pip.faceX || 1); fmCarrot(x - dir * GLEN * 0.5, y - 40, GLEN, dir > 0 ? -Math.PI / 2 : Math.PI / 2, 1, NOW, { mud: 0.6 }); })(hp); }
function pipMud(t) { return (t > MUD1 ? 1 : 0) * (1 - 0.7 * E.io(seg(t, 16.2, 16.75))) * (1 - seg(t, 21.0, 22.2)); }

// ------------------------------- Pip ---------------------------------------------
const pullH = (dx) => [[dx - 0.15, 0.05], [dx + 0.15, -0.05]];
const P = track('pip', 860, LANE, { expr: 'strain' }).face(1).look([C1X, LANE - 60]);
P.hands(pullH(0.85), 0.01);
for (let t = 0.04; t < POP1; t += 0.1) P.set({ rot: 0.06 * Math.sin(t * 60) }, t);
// pop 1: falls on his bottom, the carrot flies back over his head into the basket
P.at(POP1).set({ rot: undefined }).path(0.45, t => { const k = seg(t, POP1, POP1 + 0.45); return { x: 860 - 40 * E.o(k), y: LANE, sy: 1 - 0.22 * Math.sin(k * Math.PI), sx: 1 + 0.15 * Math.sin(k * Math.PI), rot: -0.25 * Math.sin(k * Math.PI) }; });
P.at(1.35).hopTo(960, { n: 1, h: 50, d: 0.35, antic: false }).hands(pullH(0.85), 0.12);
for (let t = 1.8; t < POP2; t += 0.1) P.set({ rot: 0.05 * Math.sin(t * 60) }, t);
P.at(POP2).set({ rot: undefined }).hands([[-0.4, -1.4], [0.6, -1.5]], 0.1);
P.at(3.4).hopTo(GC - 120, { n: 1, h: 60, d: 0.4, antic: false });
AT(P, PGRAB - 0.15, p => p.hands([[0.55, -0.6], [0.95, -0.75]], 0.15));
for (let t = PGRAB + 0.05; t < PLETGO; t += 0.09) P.set({ rot: 0.07 * Math.sin(t * 55), sx: 1.06, sy: 0.95 }, t);
P.at(PLETGO).set({ rot: undefined, sx: undefined, sy: undefined }).hands(null, 0.15).path(0.35, t => { const k = seg(t, PLETGO, PLETGO + 0.35); return { x: GC - 120 - 30 * E.o(k), y: LANE, sy: 1 - 0.2 * Math.sin(k * Math.PI), sx: 1 + 0.12 * Math.sin(k * Math.PI) }; });
P.at(BUMP).knockback(-(GC - 150 - HAYX), { h: 200, d: 0.6, bounces: 1, spin: 1 });
P.at(14.9).hopTo(1150, { n: 2, h: 60, d: 0.5, antic: false });
P.at(16.95).hopTo(CANX + 110, { n: 1, h: 60, d: 0.4 });
P.at(17.85).hopTo(GC - 140, { n: 2, h: 50, d: 0.45, antic: false }).face(1);
P.at(22.4).hopTo(POND - 200, { n: 3, h: 60, d: 0.8 }).face(1);
P.at(24.2).hopTo(GC + 150, { n: 4, h: 45, d: 1.05, antic: false }).face(-1);
P.at(29.0).hopTo(GC + 150, { y: LANE, n: 1, h: 80, d: 0.4 }).wait(0.2).hopTo(GC + 150, { y: LANE, n: 1, h: 80, d: 0.4, antic: false });
P.at(TOSS[0] - 0.35).face(1).wait(0.35);
P.at(33.0).hopTo(GC + 150, { y: LANE, n: 1, h: 90, d: 0.42 });
P.at(34.9).hopTo(GC + 150, { y: LANE, n: 1, h: 70, d: 0.38, antic: false });
// looks, faces, hands, voices
AT(P, POP1, p => p.expr('shock').hands([[-0.9, -0.4], [0.9, -0.6]], 0.08).look([BASKX, LANE - 400]));
AT(P, 1.05, p => p.expr('laugh').vo('giggle', { n: 4 }).hands(null, 0.2));
AT(P, 1.65, p => p.expr('strain').look([C2X, LANE - 60]));
AT(P, POP2, p => p.expr('excited').look([BASKX, LANE - 300]).vo('yay', { dt: 0.05 }));
AT(P, 3.05, p => p.hands(null, 0.2).look([GC, LANE - 250]).expr('confused'));
AT(P, 3.25, p => p.expr('excited'));
AT(P, PGRAB, p => p.expr('strain').vo('strain', { d: 1.0 }));
AT(P, PLETGO + 0.05, p => p.expr('shock'));
AT(P, 5.4, p => p.expr('sad').look([GC, LANE - 300]));
AT(P, BUMP - 0.15, p => p.look([GC + 60, LANE - 120]));
AT(P, 6.55, p => p.expr('shock').look([GC + 120, LANE - 120]));
AT(P, 7.0, p => p.expr('angry').vo('grr', { pitch: 1.25 }));
for (let t = 7.1; t < 7.9; t += 0.2) AT(P, t, p => p.hands([[-0.3, -1.2], [0.6, -0.6]], 0.08).hands([[-0.3, -1.4], [0.6, -0.6]], 0.08, 0.1));
AT(P, 8.0, p => p.hands(null, 0.3).expr('bored'));
AT(P, 9.45, p => p.expr('confused').look([1900, LANE - 120]));
AT(P, 10.5, p => p.expr('laugh').vo('laugh', { n: 6 }).set({ rot: 0.12 }).set({ rot: -0.08 }, 10.8).set({ rot: 0.08 }, 11.1).set({ rot: undefined }, 11.4));
AT(P, 12.0, p => p.expr('happy').look([2600, LANE - 120]));
AT(P, 13.3, p => p.expr('shock').look([2600, LANE - 200]));
AT(P, 14.6, p => p.expr('angry'));
AT(P, MUD1, p => p.expr('shock').vo('whoa', { pitch: 1.2 }).impact(0.15));
AT(P, 16.2, p => p.hands([[-0.5, -0.4], [0.5, -0.4]], 0.15).expr('strain'));
for (let t = 16.3; t < 16.75; t += 0.13) AT(P, t, p => p.hands([[-0.35, -0.6], [0.45, -0.3]], 0.06).hands([[-0.5, -0.3], [0.35, -0.6]], 0.06, 0.065));
AT(P, 16.75, p => p.hands(null, 0.2).expr('evil').look([CANX, LANE - 40]).vo('giggle', { dt: 0.05, n: 4, pitch: 1.1 }));
AT(P, 17.5, p => p.hands(p.handPose(0, 1.0, 0.6), 0.12));
AT(P, 17.62, p => p.set({ hold: canHold }).cue('tap', 0.4, 1.2).hands([[-0.95, 0.05], [0.6, 0.2]], 0.15));
AT(P, WATER[0], p => p.expr('evil').look([GC, LANE - 20]).hands([[0.3, -0.7], [0.95, -0.35]], 0.2));
AT(P, WATER[1] + 0.05, p => p.hands([[-0.95, 0.05], [0.6, 0.2]], 0.2));
AT(P, LAUNCH + 0.05, p => p.expr('shock').look([2300, LANE - 300]).set({ hold: undefined }).hands([[-1.1, -0.8], [1.1, -0.8]], 0.08));
AT(P, 20.9, p => p.expr('laugh').vo('laugh', { n: 7 }).hands(null, 0.3).look([MUDX, LANE - 80]));
for (const t of [21.1, 21.5, 21.9]) AT(P, t, p => p.set({ rot: 0.1 }).set({ rot: -0.08 }, t + 0.2));
AT(P, 22.2, p => p.set({ rot: undefined }).expr('happy'));
AT(P, 23.3, p => p.hands([[0.5, -1.3], [1.1, -1.1]], 0.15).expr('strain'));
AT(P, CGRAB, p => p.set({ hold: carryHold }).hands([[-0.7, -1.5], [0.7, -1.5]], 0.2).expr('excited').vo('yay'));
AT(P, PLANT[0] - 0.1, p => p.set({ hold: undefined }).hands([[-1.2, -0.9], [-0.5, -1.1]], 0.2).expr('strain'));
AT(P, PLANT[1] + 0.1, p => p.hands(null, 0.25).expr('happy').look([GC, LANE - 200]));
for (const [i, tb] of BITES.entries()) AT(P, tb - 0.25, p => p.expr('bite').hands([[-0.9, -0.5], [-0.4, -0.2]], 0.1).at(tb + 0.05).expr('chew').hands(null, 0.3));
AT(P, 28.5, p => p.expr('joy').vo('hum', { pitch: 1.15 }));
AT(P, TOSS[0] - 0.3, p => p.look([MUDX, LANE - 80]).expr('evil').hands(p.handPose(1, 0.6, -1.3), 0.15));
AT(P, TOSS[0], p => p.hands(p.handPose(1, 1.2, -0.4), 0.08).cue('whoosh', 0.4, 1.4));
AT(P, TOSS[0] + 0.3, p => p.hands(null, 0.25).expr('happy'));
AT(P, 32.6, p => p.expr('laugh').vo('giggle', { n: 5 }));
AT(P, 34.0, p => p.look([GC + 150, LANE + 500]).expr('joy'));
AT(P, SINK, p => p.look([MUDX, LANE - 60]).expr('laugh').vo('laugh', { n: 4 }));
P.build();

// ------------------------------- Grim --------------------------------------------
const G = track('grim', 1950, LANE, { expr: 'bored' }).face(-1).look([1100, LANE - 100]);
G.hands([[0.35, 0.12], [-0.35, 0.18]], 0.01);
G.at(5.3).hopTo(GC - 20, { n: 2, h: 60, d: 0.5 });
G.at(6.0).hopTo(GC + 125, { n: 1, h: 50, d: 0.3, antic: false }).face(-1);
G.at(8.3).hopTo(COILX - 90, { n: 1, h: 50, d: 0.3 }).face(1);
G.at(8.8).hopTo(GC + 125, { n: 1, h: 50, d: 0.3, antic: false }).face(1);
G.at(9.35).run(GC + TROPE, { d: 0.55, antic: false });
G.at(YANK).path(0.55, t => { const k = seg(t, YANK, YANK + 0.55); const a = arc(t, YANK, YANK + 0.55, GC + TROPE, LANE, GC + 110, LANE - 150, 120); return { x: a.x, y: a.y, air: true, rot: -1.2 * k }; });
G.knockback(160, { h: 120, d: 0.35, bounces: 1, spin: 0 });
G.at(11.65).run(2250, { d: 0.35 }).jumpTo(2980, LANE, { h: 260, d: 0.6, antic: false }).run(3700, { d: 0.35, antic: false });
G.hide();
// rides the tractor seat from TRIN[0]
const seat = t => { const s = tracState(t); return fmTractorPts(s.x, s.y, s).seat; };
G.at(TRIN[0]).show().path(DIVE - TRIN[0], t => { const [x, y] = seat(t); return { x, y: y - 6, air: false }; });
G.path(GLAND - DIVE, t => { const [x0, y0] = seat(DIVE); const a = arc(t, DIVE, GLAND, x0, y0, MUDX, LANE + 28, 200); return { x: a.x, y: a.y, air: true, rot: 1.8 * seg(t, DIVE, GLAND) }; });
G.path(T_END + 0.5 - GLAND, t => {
  let y = LANE + 28; if (t > CLAND) y += 25 * E.back(seg(t, CLAND, CLAND + 0.3));
  if (t > CLIMB[0] && t < CLIMB[1] + 0.3) y -= 45 * Math.sin(Math.PI * seg(t, CLIMB[0], CLIMB[1] + 0.3)) * (t < CLIMB[1] ? 1 : 0.5);
  if (t > SINK) y += 70 * E.i2(seg(t, SINK, SINK + 0.6));
  return { x: MUDX, y, air: false, rot: t < GLAND + 0.2 ? 0 : 0 };
});
AT(G, 4.2, g => g.expr('evil').look([GC, LANE - 250]).vo('giggle', { dt: 0.1 }));
AT(G, BUMP - 0.1, g => g.expr('evil').impact(0.25).cue('bonk', 0.5, 1.3));
AT(G, 6.4, g => g.look([GC, LANE - 150]).expr('excited').vo('laugh', { n: 3 }));
AT(G, 6.55, g => g.hands([[-0.95, -0.6], [-0.6, -0.75]], 0.15));
AT(G, 6.7, g => g.expr('strain').vo('strain', { d: 1.1 }));
for (let t = 6.75; t < 7.85; t += 0.09) G.set({ rot: 0.07 * Math.sin(t * 55) }, t);
AT(G, 7.9, g => g.set({ rot: undefined, steam: 1 }).hands(null, 0.2).expr('angry').vo('grr', { d: 0.6 }));
AT(G, 8.3, g => g.set({ steam: undefined }).look([COILX, LANE - 220]).expr('evil'));
AT(G, 8.65, g => g.hands(g.handPose(1, 1.0, -1.2), 0.12).cue('tap', 0.4));
AT(G, 9.1, g => g.hands([[-0.6, 0.6], [0.6, 0.6]], 0.15).impact(0.1).cue('tap', 0.5, 0.8).expr('laugh').vo('laugh', { n: 3 }));
AT(G, 9.35, g => g.expr('excited').hands([[-1.1, -0.2], [1.1, -0.3]], 0.15));
AT(G, YANK, g => g.expr('shock').vo('whoa').hands([[-1.2, -0.9], [1.2, -0.9]], 0.06));
AT(G, 10.9, g => g.set({ dizzy: 1 }).expr('strain'));
AT(G, 11.3, g => g.set({ dizzy: undefined, steam: 1 }).expr('angry').vo('grr', { d: 0.5 }).hands([[-0.6, 0.6], [0.6, 0.6]], 0.15));
AT(G, 11.6, g => g.set({ steam: undefined }).hands(null, 0.15).expr('determined'));
AT(G, TRIN[0], g => g.face(-1).expr('evil').look([GC, LANE - 120]).hands([[-0.6, -0.4], [0.6, -0.4]], 0.01));
AT(G, ROPEON[0], g => g.hands([[-1.3, 0.2], [0.6, -0.4]], 0.15));
AT(G, ROPEON[1], g => g.hands([[-0.5, -0.5], [0.6, -0.4]], 0.15).face(1).look([2600, LANE - 120]).expr('laugh').vo('laugh', { n: 3 }));
AT(G, REV[0], g => g.expr('evil').hands([[-0.6, -0.5], [0.4, -0.6]], 0.15));
AT(G, 16.0, g => g.look([GC, LANE - 120]).expr('tongue').vo('giggle', { pitch: 1.05 }));
AT(G, 17.0, g => g.look([2600, LANE - 120]).expr('determined').hands([[-0.7, -0.4], [0.5, -0.4]], 0.15));
AT(G, 18.4, g => g.expr('strain').vo('strain', { d: 1.0 }).hands([[-0.75, -0.3], [0.6, -0.5]], 0.1));
AT(G, LAUNCH, g => g.expr('shock').vo('scream', { d: 1.0 }).hands([[-1.2, -0.9], [1.2, -0.9]], 0.06));
AT(G, GLAND, g => g.impact(0.3).expr('shock'));
AT(G, CLAND, g => g.impact(0.35).set({ dizzy: 1 }).expr('strain'));
AT(G, SOOT, g => g.set({ soot: 0.9, dizzy: undefined }).expr('shock').impact(0.1));
AT(G, 22.5, g => g.expr('sad').look([2200, LANE - 120]));
AT(G, CLIMB[0], g => g.expr('strain').hands([[-1.2, 0.1], [1.2, 0.1]], 0.15).vo('strain', { d: 0.8 }));
AT(G, CLIMB[1], g => g.expr('shock').hands([[-1.2, -0.9], [1.2, -0.9]], 0.08));
AT(G, 26.0, g => g.expr('sad').hands(null, 0.4).look([GC + 150, LANE - 150]));
AT(G, 28.5, g => g.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.6 }));
AT(G, 29.6, g => g.set({ steam: undefined }).expr('sad'));
AT(G, TOSS[1] - 0.25, g => g.expr('bite').look([MUDX - 200, LANE - 300]));
AT(G, TOSS[1], g => g.expr('chew').impact(0.1));
AT(G, 32.5, g => g.expr('joy').vo('hum', { pitch: 0.85 }));
AT(G, 33.6, g => g.expr('shock').look([MUDX, LANE + 100]));
AT(G, SINK, g => g.expr('scared').vo('uhoh', { pitch: 0.85 }));
G.build();
linkProps();

// ------------------------------- loose carrots / giant carrot ------------------------
const SMALL = [{ x: C1X, t0: POP1, t1: POP1 + 0.65, n: 1 }, { x: C2X, t0: POP2, t1: POP2 + 0.65, n: 2 }];
function basketN(t) { let n = 4; for (const s of SMALL) if (t > s.t1) n++; return n; }
function giantState(t) {
  const top = LANE - 12;
  if (t < LAUNCH) { let wig = 0, rise = 0;
    if (t > PGRAB && t < PLETGO) { wig = 0.5; rise = 8; } if (t > 6.7 && t < 7.85) { wig = 0.6; rise = 10; }
    if (t > 9.85 && t < 10.1) { wig = 1; rise = 22 * Math.sin(Math.PI * seg(t, 9.9, 10.1)); }
    if (t > REV[0]) { const k = seg(t, REV[0], LAUNCH); wig = 0.5 + k; rise = 6 + 26 * k + 6 * Math.sin(t * 50) * k; }
    return { x: GC, y: top - rise, rot: wig * 0.04 * Math.sin(t * 37), wig, buried: true };
  }
  const g = evalChar('grim', Math.min(t, T_END));
  const onHead = (tt) => { const gg = evalChar('grim', tt); return [gg.x + GLEN * 0.5, gg.y - 2 * GR - 85]; };
  if (t < CLAND) { const [hx, hy] = onHead(CLAND); const a = arc(t, LAUNCH, CLAND, GC, top, hx, hy, 380); return { x: a.x, y: a.y, rot: lerp(0, Math.PI / 2 + TAU, E.o(seg(t, LAUNCH, CLAND))), mud: 0.5 }; }
  if (t < CGRAB) { const [hx, hy] = onHead(t); return { x: hx, y: hy, rot: Math.PI / 2, mud: 0.6 }; }
  if (t < PLANT[0]) return null;                                               // carried by Pip (drawn in his hands)
  if (t < PLANT[1]) { const s = evalChar('pip', PLANT[0]); const k = E.io(seg(t, PLANT[0], PLANT[1])); return { x: lerp(s.x + GLEN * 0.5, GC, k), y: lerp(s.y - 2 * PR - 60, LANE - 0.62 * GLEN, k), rot: lerp(Math.PI / 2, 0, k), mud: 0.6, clip: k > 0.6 }; }
  let bite = 0; for (const tb of BITES) if (t > tb) bite += 0.34; return { x: GC, y: LANE - 0.62 * GLEN, rot: 0, mud: 0.6, bite: Math.min(1, bite), clip: true };
}
function drawGiant(t) {
  const s = giantState(t); if (!s) return;
  X.save(); if (s.buried || s.clip) { X.beginPath(); X.rect(s.x - 900, s.y - 1200, 1800, LANE + 8 - (s.y - 1200)); X.clip(); }
  fmCarrot(s.x, s.y, GLEN, s.rot, 1, t, { wig: s.wig || 0, mud: s.mud || 0, bite: s.bite || 0 }); X.restore();
}
function drawSmall(t) {
  for (const s of SMALL) { if (t < s.t0) { fmLeaves(s.x, LANE - 12, 0.75, t, t > s.t0 - 0.5 ? 0.6 : 0); continue; } if (t > s.t1) continue;
    const a = arc(t, s.t0, s.t1, s.x, LANE - 40, BASKX, LANE - 130, 380); fmCarrot(a.x, a.y, 90, t * 14, 1, t); }
  for (const x of [1120, 1460, 1530, 900]) fmLeaves(x, LANE - 12, 0.7, t);
}
// rope: coil on the fence → tied to Grim's waist → lying on the ground → to the tractor hitch → carrot in flight
function ropeEnds(t) {
  const gs = giantState(t); const top = gs ? [gs.x, gs.y + 6] : null;
  if (t < 8.65) return { coil: true };
  const g = evalChar('grim', t), waist = [g.x, g.y - GR * 0.7];
  if (t < 9.1) { const h = handWorld('grim', t, 1, g); return { coil: true, at: h }; }
  if (t < 11.55) return { a: top, b: waist, slack: t < 9.85 ? 140 * (1 - seg(t, 9.35, 9.9)) : t < 10.5 ? 0 : 60 };
  if (t < ROPEON[0]) return { a: top, b: [GC + 420, LANE], slack: 20 };
  const s = tracState(t), hitch = fmTractorPts(s.x, s.y, s).hitch;
  if (t < ROPEON[1]) { const k = E.io(seg(t, ROPEON[0], ROPEON[1])); return { a: top, b: [lerp(GC + 420, hitch[0], k), lerp(LANE, hitch[1], k) - 80 * Math.sin(k * Math.PI)], slack: 30 }; }
  if (t < CGRAB) return { a: top, b: hitch, slack: t < REV[0] ? 50 : t < LAUNCH ? 0 : 30 };
  return null;
}
function drawRope(t) {
  const r = ropeEnds(t); if (!r) return;
  if (r.coil) { const [x, y] = r.at || [COILX, 1350]; for (let i = 0; i < 3; i++) circ(x + i * 4, y + i * 3, 34 - i * 5, null, 9, '#e8c888'); circ(x, y, 34, null, 3); return; }
  if (r.a && r.b) fmRope(r.a[0], r.a[1], r.b[0], r.b[1], r.slack || 0);
}
// exhaust puffs, mud spray, water drops
function drawFx(t) {
  const s = tracState(t), pts = fmTractorPts(s.x, s.y, s);
  if (t > TRIN[0] && t < T_END) { const rate = t > REV[0] && t < LAUNCH ? 8 : 2.5; for (let i = 0; i < 4; i++) { const p = (t * rate / 4 + i / 4) % 1; puff(pts.pipe[0] - 20 * p, pts.pipe[1] - 120 * p, 18 + 30 * p, 0.6 * (1 - p), t > DIVE ? '#6a6a72' : '#dadae4'); } }
  if (t > REV[0] && t < LAUNCH) { const wx = s.x - 80, wy = LANE - 20; for (let i = 0; i < 10; i++) { const p = ((t - REV[0]) * 2.2 + i / 10) % 1; const a = arc(p, 0, 1, wx, wy, wx - 420 - 200 * hash(i), wy - 30, 220 + 120 * hash(i * 3)); circ(a.x, a.y, 9 + 6 * hash(i), i % 2 ? '#7a4418' : '#9a5a26', 3); } }
  if (t > WATER[0] + 0.15 && t < WATER[1]) { const g = evalChar('pip', t), h = handWorld('pip', t, 1, g); const sx = h[0] + 70, sy = h[1] - 30; for (let i = 0; i < 8; i++) { const p = (t * 3 + i / 8) % 1; circ(sx + 60 * p + 10 * Math.sin(i), sy + 140 * p * p + 20 * p, 7, '#8ad8ff', 3); } }
  if (t > SOOT - 0.4 && t < SOOT + 0.3) { const k = seg(t, SOOT - 0.4, SOOT); const g = evalChar('grim', SOOT); puff(lerp(pts.pipe[0], g.x, k), lerp(pts.pipe[1] - 40, g.y - GR, k), 50 + 30 * k, 0.9 * (1 - seg(t, SOOT, SOOT + 0.3)), '#2a2a30'); }
  // the tossed carrot piece into Grim's mouth
  if (t > TOSS[0] && t < TOSS[1]) { const p = evalChar('pip', TOSS[0]), g = evalChar('grim', TOSS[1]); const a = tossPos(t); fmCarrot(a.x, a.y, 70, t * 12, 1, t, { noLeaves: true }); }
}

// ------------------------------- chicks ----------------------------------------------
const CK = [{ x: 380, col: '#ffd23a' }, { x: 470, col: '#ff8ab0' }, { x: 2050, col: '#5ad1ff' }];
const CK_MOVES = [[0, 21.3, 1050, 0.9], [1, 21.4, 1140, 0.9], [2, 21.3, 1700, 0.6], [2, 25.9, 1500, 0.6]];
function chickState(i, t) {
  const c = CK[i]; let x = c.x, y = LANE, air = false, f = i === 2 ? -1 : 1;
  for (const [j, t0, x1, d] of CK_MOVES) { if (j !== i) continue; if (t < t0) break; const k = seg(t, t0, t0 + d); const xa = x; x = lerp(xa, x1, k); if (k < 1) { y = LANE - Math.abs(Math.sin(k * Math.PI * 4)) * 36; air = true; } f = Math.sign(x1 - xa) || f; }
  if (t > 26.0) f = i === 2 ? -1 : 1;
  const cheer = [POP1 + 0.6, POP2 + 0.6, 10.6, 20.9, 29.0].some(tc => t > tc && t < tc + 1.0), dance = t > 28.9;
  if (cheer || dance) y -= Math.abs(Math.sin(t * 9 + i)) * 26;
  const peck = BITES.some(tb => t > tb + 0.25 && t < tb + 0.55);
  let ex = 'happy'; if (cheer || dance) ex = 'cheer'; if (t > LAUNCH && t < 20.8) ex = 'shock'; if (peck) ex = 'love';
  return { x, y, f, ex, rot: peck ? 0.3 * f : dance ? 0.12 * Math.sin(t * 9 + i) : 0 };
}
function drawChicks(t) { for (let i = 0; i < CK.length; i++) { const s = chickState(i, t); lmChick(s.x, s.y, CK[i].col, { f: s.f, ex: s.ex, rot: s.rot, t, sy: 1 + 0.03 * Math.sin(t * 6 + i) }); } }

// ------------------------------- camera --------------------------------------------
const giantPts = r => t => { const s = giantState(t); return s ? [[s.x, s.y + GLEN * 0.3, r]] : []; };
const SHOT = shots([
  { t: 0, on: ['pip'], pts: () => [[C1X, LANE - 140, 80]], size: 'close', at: [0.5, 0.6], push: 0.06 },
  { t: POP1 + 0.05, on: ['pip'], pts: () => [[BASKX, LANE - 400, 80], [C1X, LANE - 60, 60]], size: 'medium', ease: 1.0, at: [0.5, 0.58] },
  { t: 1.3, on: ['pip'], pts: () => [[BASKX, LANE - 120, 80]], size: 'medium', ease: 0.6, follow: 0.3 },
  { t: 3.0, on: ['pip'], pts: () => [[GC, LANE - 330, 90]], size: 'medium', ease: 0.7, at: [0.5, 0.6] },
  { t: 4.15, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 5.25, on: ['pip', 'grim'], pts: () => [[GC, LANE - 330, 60]], size: 'medium', follow: 0.3, ease: 1.1 },
  { t: 6.45, on: ['grim'], pts: () => [[GC, LANE - 330, 80]], size: 'close', ease: 1.2, at: [0.5, 0.6] },
  { t: 8.2, on: ['grim'], pts: () => [[GC, LANE - 330, 60], [COILX, 1300, 60]], size: 'medium', ease: 0.6 },
  { t: 9.3, on: ['grim'], pts: () => [[GC, LANE - 330, 60]], size: 'medium', follow: 0.2, lead: 0.15, ease: 0.5 },
  { t: 10.45, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 11.5, pts: t => { const p = TRACKS.grim.posAt(Math.min(t, 12.6)); return [[Math.min(p.x, 2900), p.y - 120, 200]]; }, size: 'medium', follow: 0.7, ease: 1.0 },
  { t: 12.4, on: [], pts: () => [[2750, LANE - 200, 250]], size: 'medium', ease: 0.9 },
  { t: 13.1, on: [], pts: t => { const s = tracState(t); return [[s.x, LANE - 250, 260]]; }, size: 'medium', follow: 0.4 },
  { t: 14.3, on: ['grim'], pts: t => { const s = tracState(t); return [[GC, LANE - 330, 60], [s.x, LANE - 250, 200]]; }, size: 'wide', ease: 1.0 },
  { t: 15.0, on: ['pip', 'grim'], pts: () => [[GC, LANE - 330, 60]], size: 'medium', ease: 0.8, follow: 0.3 },
  { t: 16.8, on: ['pip'], pts: () => [[CANX, LANE - 60, 60], [GC, LANE - 330, 60]], size: 'medium', ease: 0.7, follow: 0.3 },
  { t: 18.3, on: ['pip'], pts: () => [[GC, LANE - 330, 60]], size: 'close', ease: 0.6, at: [0.5, 0.62] },
  { t: LAUNCH, on: ['grim'], pts: giantPts(80), size: 'medium', follow: 0.25, lead: 0.2 },
  { t: 21.0, on: ['grim'], pts: giantPts(60), size: 'close', ease: 0.7, at: [0.5, 0.58] },
  { t: 22.3, on: ['pip', 'grim'], size: 'medium', follow: 0.3, ease: 1.3 },
  { t: 24.1, on: ['pip'], pts: giantPts(120), size: 'medium', follow: 0.3, lead: 0.25, ease: 0.8 },
  { t: 24.6, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 25.5, on: ['pip'], pts: () => [[GC, LANE - 330, 80], [1150, LANE - 60, 60]], size: 'medium' },
  { t: 28.4, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 29.2, on: ['pip'], pts: () => [[GC, LANE - 330, 80]], size: 'medium' },
  { t: 30.5, on: ['pip'], size: 'close', at: [0.45, 0.6] },
  { t: TOSS[0] + 0.12, pts: t => { const a = tossPos(Math.min(t, TOSS[1])); return [[a.x, a.y + 60, 200]]; }, size: 'medium', follow: 0.15, ease: 0.45 },
  { t: 31.7, on: ['grim'], size: 'close', ease: 0.5, at: [0.5, 0.6] },
  { t: 33.2, on: ['pip'], pts: () => [[GC, LANE - 330, 80]], size: 'medium' },
  { t: 34.4, on: ['grim'], size: 'close', at: [0.5, 0.6], push: 0.06 },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- sound / music ------------------------------------
cue(0.05, 'squeak', 0.3, 1.4); cue(POP1, 'carrot_pop', 0.9); cue(POP1 + 0.02, 'boing_small', 0.5, 1.3); cue(POP1 + 0.05, 'whoosh', 0.4, 1.5); cue(SMALL[0].t1, 'thud', 0.4, 1.5); cue(POP1 + 0.35, 'thud', 0.4, 1.2);
cue(POP2, 'carrot_pop', 0.9, 1.1); cue(POP2 + 0.05, 'whoosh', 0.4, 1.6); cue(SMALL[1].t1, 'thud', 0.4, 1.6);
for (const tc of [POP1 + 0.6, POP2 + 0.6]) { cue(tc, 'chirp', 0.6, 1.1); cue(tc + 0.2, 'chirp', 0.5, 1.3); }
for (let t = PGRAB + 0.1; t < PLETGO; t += 0.3) cue(t, 'creak', 0.25, 0.8 + 0.1 * hash(t));
cue(PLETGO + 0.15, 'thud', 0.4, 1.3);
cue(BUMP, 'boing_big', 0.5, 1.2); cue(6.45, 'cloth', 0.6, 0.8); hitStop(BUMP, 0.06);
for (let t = 6.75; t < 7.8; t += 0.3) cue(t, 'creak', 0.3, 0.7);
cue(9.15, 'tap', 0.4, 0.9); cue(9.95, 'twang', 1.0, 0.8); hitStop(YANK, 0.07); addShake(YANK, 8, 0.25, 0); cue(10.5, 'cloth', 0.7, 0.7); cue(10.5, 'bonk', 0.6, 1.1); cue(10.95, 'dizzy', 0.4);
cue(10.6, 'chirp', 0.5, 1.2);
for (let t = TRIN[0]; t < TRIN[1]; t += 0.45) cue(t, 'beep', 0.35, 1.6);
for (let t = TRIN[0]; t < LAUNCH; t += 0.9) cue(t, 'tractor', t > REV[0] ? 0.55 : 0.35, t > REV[0] ? 1.1 + 0.4 * seg(t, REV[0], LAUNCH) : 0.9);
cue(ROPEON[1], 'tap', 0.5, 0.8);
cue(REV[0], 'rumble', 0.5, 1.2); cue(MUD1, 'mud_splat', 0.7, 1.4); cue(MUD1 + 0.05, 'squish', 0.4, 1.3);
for (let t = REV[0] + 0.3; t < LAUNCH; t += 0.6) cue(t, 'squish', 0.25, 1.4 + 0.2 * hash(t));
cue(WATER[0] + 0.15, 'pour', 0.6, 1.1); cue(18.4, 'rattle', 0.5, 0.8);
cue(LAUNCH, 'carrot_pop', 1.0, 0.7); cue(LAUNCH + 0.02, 'boom', 0.5, 1.4); hitStop(LAUNCH, 0.1); camPunch(LAUNCH, 0.07); addShake(LAUNCH, 14, 0.4, 0); impactFrame(LAUNCH, GC, LANE - 60, { r: 140, col: '#ffb060' });
cue(LAUNCH + 0.05, 'whoosh_big', 0.6, 1.0); cue(LAUNCH + 0.1, 'tractor', 0.6, 1.6);
cue(DIVE, 'mud_splat', 1.0, 0.8); cue(DIVE + 0.02, 'crash', 0.4, 1.2); addShake(DIVE, 12, 0.35, Math.PI / 2);
cue(GLAND, 'mud_splat', 0.9, 1.0); cue(CLAND, 'bonk', 1.0, 0.9); cue(CLAND + 0.03, 'squish', 0.6, 0.8); hitStop(CLAND, 0.07); camPunch(CLAND, 0.05); addShake(CLAND, 10, 0.3, Math.PI / 2);
cue(21.3, 'chirp', 0.6, 1.2); cue(21.5, 'chirp', 0.5, 1.4);
cue(SOOT - 0.45, 'powerdown', 0.4, 0.9); cue(SOOT - 0.1, 'crackle', 0.4, 0.8); cue(SOOT, 'pop', 0.5, 0.6);
cue(CGRAB, 'carrot_pop', 0.7, 0.9); cue(CGRAB + 0.03, 'squish', 0.6, 0.7);
cue(CLIMB[1], 'mud_splat', 0.7, 1.1);
cue(PLANT[1], 'thud', 0.8, 0.8); addShake(PLANT[1], 6, 0.2, Math.PI / 2);
for (const tb of BITES) { cue(tb, 'munch', 0.9, 0.7); cue(tb + 0.3, 'munch', 0.5, 1.4); cue(tb + 0.32, 'chirp', 0.4, 1.4); }
cue(29.0, 'cheer_chime', 0.5);
cue(TOSS[1], 'plop', 0.6, 1.2); cue(TOSS[1] + 0.1, 'munch', 0.6, 0.8);
cue(SINK + 0.05, 'mud_splat', 0.6, 0.9); cue(SINK + 0.5, 'bloop', 0.7, 0.8); cue(SINK + 0.62, 'pop', 0.5, 1.2);
const MUSIC = [
  { t0: 0, t1: 3.0, style: 'happy' }, { t0: 3.05, t1: 4.1, style: 'build' }, { t0: 4.15, t1: 5.7, style: 'sneaky' },
  { t0: 5.85, t1: 9.3, style: 'tension' }, { t0: 9.35, t1: 9.9, style: 'chase' }, { t0: 10.4, t1: 11.5, style: 'happy' },
  { t0: 11.55, t1: 15.1, style: 'sneaky' }, { t0: 15.2, t1: 18.2, style: 'chase' }, { t0: 18.3, t1: 19.4, style: 'tension' },
  { t0: LAUNCH + 0.2, t1: 21.0, style: 'frantic' }, { t0: 21.05, t1: 24.5, style: 'happy' }, { t0: 24.55, t1: 25.5, style: 'sad' },
  { t0: 25.55, t1: 28.4, style: 'happy' }, { t0: 28.45, t1: 28.95, style: 'tension' }, { t0: 29.0, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [
  { check: 'floating', who: 'grim', t0: TRIN[0], t1: T_END }, { check: 'sunk', who: 'grim', t0: GLAND - 0.2, t1: T_END },
  { check: 'offscreen', who: 'grim', t0: 0, t1: 4.1 },
] };

// ------------------------------- render -------------------------------------------
function drawScene(t) {
  NOW = t; const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#3aa8ff'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  fmBack(t, c); fmFloor(c);
  fmPatch(860, 1580, c, seg(t, WATER[0] + 0.2, WATER[1]) * (t < 23 ? 1 : 1), GC);
  fmPond(POND + 180, 760, c, t);
  fmHay(HAYX - 120, LANE - 40, 1.05); fmStrawBed(HAYX, LANE + 10);
  fmBasket(BASKX, LANE + 6, basketN(t), 1, t);
  if (t < 17.62) fmCan(CANX, LANE + 4, 0, 0.85);
  const p = evalChar('pip', t), g = evalChar('grim', t); CUR.pip = p; CUR.grim = g;
  drawGiant(t); drawSmall(t);
  const ts = tracState(t);
  if (t > TRIN[0]) fmTractor(ts.x, ts.y, ts, t);
  drawRope(t);
  drawChicks(t);
  const inMud = t > GLAND - 0.05;
  if (inMud) { X.save(); X.beginPath(); X.rect(MUDX - 400, -2000, 800, LANE + 10 + 2000); X.clip(); drawActor('grim', t, g); X.restore(); ell(MUDX, LANE + 20, 150, 22, '#7a4418', 5); }
  else drawActor('grim', t, g);
  drawActor('pip', t, p);
  if (t > BUMP + 0.75 && t < 15.2) fmStraw(HAYX, LANE + 8, t, t < 14.9 ? 1 : 1 - seg(t, 14.9, 15.2));
  // mud on faces: Pip after the spray, Grim once he is in the pond (drawn on top in world space)
  if (pipMud(t) > 0) { X.save(); X.translate(p.x, p.y - PR); fmMudFace(PR, pipMud(t), t); X.restore(); }
  if (inMud) { X.save(); X.translate(g.x, g.y - GR); fmMudFace(GR, 0.45, t); X.restore(); }
  if (t > CLAND && t < CGRAB) drawGiant(t);
  drawFx(t);
  for (const s of SMALL) fmDirt(s.x, LANE - 20, s.t0, t, 8, 0.8);
  fmDirt(GC, LANE - 20, LAUNCH, t, 16, 1.5); fmDirt(GC, LANE - 20, PLANT[1], t, 8, 0.8);
  fmSplash(POND, LANE, DIVE, t, 1.3); fmSplash(MUDX, LANE, GLAND, t, 0.9); fmSplash(MUDX, LANE, CLIMB[1], t, 0.6); fmSplash(MUDX, LANE, SINK + 0.1, t, 0.5);
  if (t > HAYX && false) {}
  if (t > BUMP + 0.6 && t < BUMP + 1.4) for (let i = 0; i < 10; i++) { const a = t - BUMP - 0.6; withAlpha(1 - a / 0.8, () => line(HAYX + (i - 5) * 26 + a * 80 * (i - 5), LANE - 120 - a * 300 + 500 * a * a, HAYX + (i - 5) * 26 + a * 80 * (i - 5) + 14, LANE - 110 - a * 300 + 500 * a * a, '#ffd24a', 6)); }
  if (t > SINK + 0.3 && t < SINK + 0.8) { const k = seg(t, SINK + 0.3, SINK + 0.62); if (t < SINK + 0.62) circ(MUDX + 20, LANE - 10 - 30 * k, 10 + 22 * k, null, 5, '#9a5a26'); else gmPopLite(MUDX + 20, LANE - 40, t - SINK - 0.62); }
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && e.y >= LANE - 2 && e.y <= LANE + 2) dust(e.x, LANE, e.t, t, 5, 46);
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.14);
  if (t < 0.08) flash(0.4 * (1 - t / 0.08));
}
function tossPos(t) { const p = evalChar('pip', TOSS[0]), g = evalChar('grim', TOSS[1]); return arc(t, TOSS[0], TOSS[1], p.x + 80, p.y - PR * 1.4, g.x + 10, g.y - GR + 0.4 * GR, 600); }
function gmPopLite(x, y, a) { withAlpha(1 - a / 0.2, () => { for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; circ(x + Math.cos(an) * 40 * a / 0.2, y + Math.sin(an) * 40 * a / 0.2, 6, '#9a5a26', 2); } }); }
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2), Pknock: P.events.filter(e => e.type === 'land').map(e => +e.t.toFixed(2)).slice(0, 8) }));
window.ready = true;
