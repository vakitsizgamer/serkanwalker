'use strict';
// ===========================================================================
//  Episode 28 — THE RED BUTTON, PART 2 (space station, engine/space.js).  Open question: what happens if it eats the button?
//  0.0  HOOK: a vent cover crashes down, a HUGE shadow grows on the floor, Pip and Grim scream... PLOP: a tiny one-eyed baby.
//  3.1  Pip gives it his donut: gulp, it grows.   5.4 it bounces to Grim, he swings the mallet: CHOMP, it eats the mallet.
//  8.4  It eats the pot and the whole table and keeps growing.
//  11.2 Grim's plan: a jumbo donut from the locker as bait, a chase to the airlock, the lever: space sucks everything out.
//  18.4 The baby does not care. It eats the LEVER Grim is holding on to: Grim flies out.   22.9 SPLAT on the outside of the window.
//  25.3 The baby (now giant) finds the red button.  "No no no."  27.5 GULP.  Silence.  Click, in its belly.  The station takes off.
//  31.7 Outside: the station flies away, Grim is alone.  Behind him the real giant eye opens: it is the baby's mum.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true; PHYS.g = 3000;
const LANE = SP.ground, PR = SPEC.pip.R, GR = SPEC.grim.R, BTN = SP.winX, BTOP = LANE - 196;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const T_END = 38.8; window.T_TOTAL = T_END;
const VENT = 0.4, PLOP = 0.95, FEED = 4.15, SWING = 7.0, STICK = 7.85, POTE = 9.65, TABE = 10.5, BAIT = 12.3, TOSS = 15.3, EAT4 = 16.0, OPEN = 17.0, CLEV = 20.3, FLY = 20.85, OUT = 21.4, SHUT = 21.75,
  SPLATW = 22.9, BOOM = 25.3, GULP = 27.5, CLICKB = 28.5, LAUNCH = 29.7, EXT = 31.7, RISE = 34.5, EYE = 35.6, MOUTH = 37.75, SNAP = 38.5, DBONK = 34.0;
const LEV = 440, HX = 129, HY = 1242, SX = 5000;   // lever, airlock centre (world, for the camera at x 330), exterior scene
const swim = t => E.sm(seg(t, 32.2, 32.6)) * (1 - E.sm(seg(t, 33.5, 33.8)));   // Grim paddles after the station
const bez = (k, a, b, c) => (1 - k) * (1 - k) * a + 2 * k * (1 - k) * b + k * k * c;
// ------------------------------- the baby (pure function of t) -----------------------------------------
const BHOPS = [[1.25, 1.5, 1190, 60], [3.05, 3.3, 1160, 40], [4.75, 4.98, 1160, 60], [5.35, 5.98, 1560, 330], [6.1, 6.42, 1640, 90], [8.4, 8.9, 1450, 200], [9.0, 9.55, 1060, 330], [9.95, 10.35, 850, 110], [11.0, 11.25, 850, 60],
  [14.45, 14.85, 700, 130], [15.3, EAT4, 110, 340], [18.3, 19.0, 630, 330], [24.65, BOOM, 1000, 380], [26.85, GULP, BTN, 430]];
const BR = [[0, 46], [FEED + 0.1, 46], [FEED + 0.35, 66, 'back'], [SWING + 0.1, 66], [SWING + 0.4, 88, 'back'], [STICK + 0.1, 88], [STICK + 0.3, 94, 'back'], [POTE + 0.1, 94], [POTE + 0.3, 108, 'back'], [TABE + 0.15, 108], [TABE + 0.5, 132, 'back'], [EAT4 + 0.1, 132], [EAT4 + 0.45, 150, 'back'], [CLEV + 0.1, 150], [CLEV + 0.4, 160, 'back'], [22, 160], [24, 172], [GULP + 0.05, 172], [GULP + 0.45, 200, 'back']];
const CHOMPS = [[FEED, 0.3], [SWING, 0.35], [STICK, 0.2], [POTE, 0.25], [TABE, 0.3], [EAT4, 0.55], [CLEV, 0.35], [GULP, 0.5]];
function blip(t) {
  let x = 1190, y = LANE, sq = 0;
  if (t < PLOP) y = lerp(560, LANE, seg(t, PLOP - 0.5, PLOP) ** 1.6);
  const land = [PLOP]; for (const [a, b, x1, h] of BHOPS) { if (t >= b) { x = x1; land.push(b); } else if (t >= a) { const q = arc(t, a, b, x, LANE, x1, LANE, h); x = q.x; y = q.y; sq = -0.12 * Math.sin(Math.PI * q.k); break; } else { if (a - t < 0.12) sq = 0.2 * (1 - (a - t) / 0.12); break; } }
  for (const tl of land) { const q = t - tl; if (q >= 0 && q < 0.6) sq += 0.3 * Math.exp(-q * 9) * Math.cos(q * 26); }
  let mouth = 0; for (const [tc, w] of CHOMPS) { if (t > tc - w && t < tc) mouth = Math.max(mouth, E.back(seg(t, tc - w, tc - w + 0.14))); else if (t >= tc && t < tc + 0.9) { mouth = Math.max(mouth, 1 - seg(t, tc, tc + 0.07)); if (t > tc + 0.12) sq += 0.05 * Math.sin((t - tc) * 32); } }
  for (const [a, b] of [[17.3, 18.15], [29.0, 29.25], [LAUNCH + 0.15, 31.6]]) mouth = Math.max(mouth, 0.55 * Math.min(seg(t, a, a + 0.12), 1 - seg(t, b - 0.12, b)));
  if (t > LAUNCH && t < EXT) x -= 26 * E.o(seg(t, LAUNCH, LAUNCH + 0.4));
  const r = kf(t, BR) * (t > CLICKB - 0.02 && t < CLICKB + 0.4 ? 1 + 0.05 * Math.sin((t - CLICKB) * 40) : 1);
  return { x, y, r, sq, mouth };
}
const BGAZE = [[0, 0, 0], [1.6, 0, 0], [1.7, 0.9, -0.2], [3.2, 0.9, 0.2], [4.3, 0, -0.3], [4.6, 0.9, 0], [7.2, 0, 0], [7.4, 0.9, -0.2], [8.2, 0.9, -0.2], [8.5, -0.9, 0], [10.8, 0, 0], [11.1, -0.6, 0], [13.6, 0.9, -0.3], [14.3, -0.9, -0.5], [16.2, 0, 0], [16.7, 0.9, 0], [17.2, -0.4, 0], [18.3, 0.9, 0], [19.1, -0.9, -0.2], [20.6, -0.9, 0.1], [21.4, -0.7, 0], [24.6, 0.9, 0], [27.6, 0, 0.2], [28.2, 0, 0.9], [29.4, 0, 0], [29.9, 0.9, 0]];
const blidK = t => Math.max(0, ...[1.62, 2.0, 3.5, 5.2, 8.1, 11.6, 19.6, 21.6, 25.9, 27.95].map(b => 1 - Math.abs(t - b) / 0.09), Math.min(seg(t, 4.45, 4.55), 1 - seg(t, 5.0, 5.1)), Math.min(seg(t, 10.75, 10.85), 1 - seg(t, 11.3, 11.4)));
function drawBlip(t) { if (t < PLOP - 0.42) return; const b = blip(t), wind = seg(t, OPEN + 0.1, OPEN + 0.4) * (1 - seg(t, SHUT, SHUT + 0.2)); const gl = t < CLICKB ? 0 : 0.45 + 0.4 * Math.sin((t - CLICKB) * 9) ** 2;
  shadow(b.x, LANE + 4, LANE - b.y, b.r * 1.15, 0.28); spBlip(b.x, b.y, b.r, { t, mouth: b.mouth, sq: b.sq, lid: blidK(t), gx: kf(t, BGAZE.map(k => [k[0], k[1]])), gy: kf(t, BGAZE.map(k => [k[0], k[2]])), glow: gl, flap: wind, tongue: Math.max(Math.min(seg(t, 3.4, 3.6), 1 - seg(t, 3.8, 3.9)), Math.min(seg(t, 13.7, 13.9), 1 - seg(t, 15.3, 15.4)), Math.min(seg(t, 19.2, 19.4), 1 - seg(t, 19.8, 19.95)), Math.min(seg(t, 25.8, 26), 1 - seg(t, 26.9, 27))), rot: wind * (t < 18.3 ? -0.05 : 0.03) + (t > LAUNCH && t < EXT ? -0.1 * seg(t, LAUNCH, LAUNCH + 0.2) : 0) }); }
const bMouth = t => { const b = blip(t); return [b.x, b.y - b.r * 0.55]; };
PROPS.blip = { modes: [{ t: -1, mode: 'path' }], hidden: [], w: 80, h: 80, ground: LANE };
const _ps = propState; propState = (id, t) => { if (id !== 'blip') return _ps(id, t); const b = blip(t); return { x: b.x, y: b.y - b.r, rot: 0, mode: 'path' }; };
// ------------------------------- Pip ---------------------------------------------------------------
const P = track('pip', 1752, LANE - 178, { expr: 'scared', set: { faceLook: true }, lane: LANE });
P.path(2.2, t => ({ x: 1752 + 3 * Math.sin(t * 44) * (1 - seg(t, 1.0, 1.4)), y: LANE - 178, air: true }));
P.jumpTo(1590, LANE, { h: 90 }).face(-1); P.at(2.85).hopTo(1330, { n: 2, h: 44, d: 0.5 });
P.at(5.5).jumpTo(1330, LANE, { h: 40, antic: false }); P.at(9.15).jumpTo(1380, LANE, { h: 60, face: false });
P.at(13.55).jumpTo(1400, LANE, { h: 230, antic: false, face: false }); P.at(14.6).hopTo(1250, { n: 1, h: 36 });
const CLX = 1262; P.at(OPEN + 0.15).hopTo(1290, { n: 1, h: 30, d: 0.25 }).face(1);
P.path(SHUT - P.t, t => { const k = seg(t, OPEN + 0.5, OPEN + 0.8); return { x: lerp(1290, CLX, k) + 5 * Math.sin(t * 31) * k, y: LANE - 95 * E.sm(k) + 9 * Math.sin(t * 23) * k, rot: -0.35 * k + 0.05 * Math.sin(t * 27) * k, air: k > 0, noBreath: true }; }); P.fall(CLX, LANE);
P.at(22.25).hopTo(1300, { n: 1, h: 30 }).face(1); P.at(BOOM).jumpTo(1300, LANE, { h: 130, antic: false, face: false }); P.at(26.9).jumpTo(1190, LANE, { h: 60, antic: false, face: false });
P.at(LAUNCH).path(0.7, t => ({ x: lerp(1190, 1130, E.o(seg(t, LAUNCH, LAUNCH + 0.7))), y: LANE, rot: -0.3 * E.o(seg(t, LAUNCH, LAUNCH + 0.2)) })); P.path(EXT - P.t, t => ({ x: 1130, y: LANE, rot: -0.3 + 0.03 * Math.sin(t * 40) }));
// ------------------------------- Grim --------------------------------------------------------------------
const G = track('grim', 1752, LANE, { expr: 'scared', set: { faceLook: true } });
G.at(5.0).hopTo(1860, { n: 1, h: 20, d: 0.3 }).face(-1);
G.at(SWING + 0.02).path(0.3, t => ({ x: 1860 + 26 * E.o(seg(t, SWING, SWING + 0.3)), y: LANE })); G.at(8.15).hopTo(1930, { n: 1, h: 50, d: 0.3, face: false }).face(-1);
G.at(11.75).hopTo(2020, { n: 1, h: 20, d: 0.3 }).face(1); G.at(12.85).face(-1).run(1010, { d: 1.05 });
G.jumpTo(620, LANE, { h: 330, antic: false }); G.run(345, { d: 0.3 }).face(-1);
const G0 = 16.35; G.at(G0).face(1);
G.at(OPEN + 0.12).path(CLEV - OPEN - 0.12, t => { const k = E.sm(seg(t, OPEN + 0.12, OPEN + 0.45)); return { x: lerp(345, 322, k) + 6 * Math.sin(t * 29) * k, y: LANE - 118 * k + 10 * Math.sin(t * 21) * k, rot: (-0.55 + 0.06 * Math.sin(t * 25)) * k, air: k > 0, noBreath: true }; });
G.path(FLY - CLEV, t => ({ x: 322, y: LANE - 118 - 14 * Math.sin(seg(t, CLEV, FLY) * Math.PI), rot: lerp(-0.55, 0, E.o(seg(t, CLEV, CLEV + 0.15))), air: true, noBreath: true }));
G.path(OUT - FLY, t => { const k = E.i2(seg(t, FLY, OUT)), s = lerp(1, 0.3, k); return { x: lerp(322, HX, k), y: lerp(LANE - 118, HY + 26, k) - 80 * Math.sin(k * Math.PI), rot: -TAU * 1.5 * k, sx: s, sy: s, air: true, noStretch: true }; });
G.hide(); G.teleport(2310, 780); G.set({ hidden: undefined }, 22.2);
G.path(SPLATW - G.t, t => { const k = seg(t, 21.45, SPLATW); return { x: lerp(2310, 1580, k), y: lerp(780, 1215, k), rot: 1.6 * (k - 1), air: true, noStretch: true }; });
G.path(LAUNCH + 0.35 - G.t, t => { const q = t - SPLATW, sl = 40 * E.io(seg(t, 23.1, 24.4)), w = Math.exp(-q * 5) * Math.cos(q * 26); return { x: 1580, y: 1200 + sl - 45 * seg(t, 24.9, 25.3), sx: 1 + 0.16 * seg(q, 0, 0.05) + 0.12 * w, sy: 1 - 0.07 * seg(q, 0, 0.05) - 0.12 * w, air: true, noBreath: true }; });
G.path(0.5, t => { const k = E.i2(seg(t, LAUNCH + 0.35, LAUNCH + 0.85)); return { x: 1580 - 760 * k, y: 1195 - 60 * k, rot: -2.5 * k, air: true, noStretch: true }; });
G.hide(); G.teleport(SX - 330, 1330); G.set({ hidden: undefined }, EXT);
G.path(T_END + 0.2 - G.t, t => ({ x: SX - 330 + 330 * E.o2(seg(t, 30.6, 33.6)) + 5 * Math.sin(t * 2) + swim(t) * 42 * Math.sin((t - 32.3) * 9.7) - 34 * Math.exp(-Math.max(0, t - DBONK) * 2.2) * E.o(seg(t, DBONK, DBONK + 0.15)), y: 1330 + 130 * E.sm(seg(t, EXT, 33.6)) + 10 * Math.sin(t * 1.7) + 50 * E.i2(seg(t, MOUTH + 0.1, T_END)), rot: TAU * E.sm(seg(t, 30.4, 32.6)) + 0.3 * swim(t) - 0.35 * Math.exp(-Math.max(0, t - DBONK) * 3) * E.o(seg(t, DBONK, DBONK + 0.12)) + 0.08 * Math.sin(t * 1.3) * (1 - seg(t, 36.4, 36.8)), air: true, noStretch: true, noBreath: true }));
// ------------------------------- hands ------------------------------------------------------------------
const DH = [-1.2, 0.05];
AT(P, 0, p => p.hands([[-1.25, -0.35], [0.75, 0.25]], 0.02, -0.05)); AT(P, 2.7, p => p.hands([DH, [1.12, 0.32]], 0.25)); AT(P, 3.55, p => p.hands([[-1.55, 0.25], [1.12, 0.32]], 0.3)); AT(P, FEED + 0.06, p => p.hands([[-1.05, -0.75], [1.05, -0.75]], 0.22)); AT(P, 4.6, p => p.hands([[-0.6, 0.45], [0.6, 0.45]], 0.3)); AT(P, 5.4, p => p.hands(null, 0.3));
AT(P, SWING + 0.1, p => p.hands([[-1.0, -0.8], [1.0, -0.8]], 0.25)); AT(P, 8.3, p => p.hands(null, 0.3)); AT(P, POTE + 0.1, p => p.hands([[-0.85, -0.6], [0.85, -0.6]], 0.25)); AT(P, 11.4, p => p.hands(null, 0.3)); AT(P, 13.5, p => p.hands([[-1.1, -1.1], [1.1, -1.1]], 0.2)); AT(P, 14.4, p => p.hands(null, 0.3));
AT(P, OPEN + 0.42, p => p.hands([[0.75, 0.3], [1.35, 0.35]], 0.2)); AT(P, SHUT, p => p.hands(null, 0.3));
for (let i = 0; i < 6; i++) AT(P, 23.55 + i * 0.2, p => p.hands([[-1.12, 0.32], [i % 2 ? 1.35 : 0.95, -1.05]], 0.19)); AT(P, 24.8, p => p.hands(null, 0.25)); AT(P, BOOM + 0.05, p => p.hands([[-1.1, -1.0], [1.1, -1.0]], 0.2));
for (let i = 0; i < 5; i++) AT(P, 25.9 + i * 0.2, p => p.hands(i % 2 ? [[-1.45, -0.35], [0.75, -0.7]] : [[-0.75, -0.7], [1.45, -0.35]], 0.19)); AT(P, 26.95, p => p.hands([[-1.0, -1.1], [1.0, -1.1]], 0.2)); AT(P, 28.0, p => p.hands([[-0.55, 0.45], [0.55, 0.45]], 0.3)); AT(P, LAUNCH + 0.05, p => p.hands([[-1.25, -0.8], [1.25, -0.8]], 0.2));
const MSH = [[-0.95, -0.25], [-0.55, 0.15]];
AT(G, 0, g => g.hands([[-0.7, -1.15], [0.7, -1.15]], 0.02, -0.05)); AT(G, 2.3, g => g.hands(null, 0.3)); AT(G, 5.35, g => g.hands(MSH, 0.3)); AT(G, 6.35, g => g.hands([[-0.35, -1.2], [0.1, -1.0]], 0.3)); AT(G, SWING - 0.12, g => g.hands([[-1.25, -0.35], [-0.85, 0.0]], 0.14)); AT(G, SWING + 0.45, g => g.hands([[-1.1, -0.35], [1.12, 0.32]], 0.3)); AT(G, STICK + 0.05, g => g.hands([[-1.05, -0.8], [1.05, -0.8]], 0.25)); AT(G, 8.6, g => g.hands(null, 0.3));
for (let i = 0; i < 4; i++) AT(G, 11.0 + i * 0.17, g => g.hands([[-0.35 + (i % 2) * 0.18, 0.3], [0.18 + (i % 2) * 0.18, 0.4]], 0.16)); AT(G, BAIT - 0.2, g => g.hands([[-1.12, 0.32], [1.5, -0.5]], 0.2)); AT(G, BAIT + 0.15, g => g.hands([[-0.6, -1.4], [0.6, -1.4]], 0.3));
AT(G, TOSS - 0.2, g => g.hands([[0.3, -1.45], [1.0, -1.1]], 0.16)); AT(G, TOSS - 0.06, g => g.hands([[-1.35, -0.6], [0.5, -0.7]], 0.2)); AT(G, TOSS + 0.3, g => g.hands(null, 0.3));
AT(G, 16.45, g => g.hands([[0.75, -0.6], [1.2, -0.85]], 0.25)); AT(G, OPEN - 0.12, g => g.hands([[0.45, -0.35], [0.8, -0.5]], 0.13)); AT(G, OPEN + 0.2, g => g.hands([[0.9, 0.25], [1.3, 0.15]], 0.25));
AT(G, CLEV + 0.12, g => g.hands([[0.45, 0.15], [0.95, -0.15]], 0.25)); AT(G, FLY, g => g.hands([[-1.1, -1.0], [1.1, -1.0]], 0.2));
AT(G, SPLATW - 0.1, g => g.hands([[-1.25, -0.75], [1.25, -0.75]], 0.12)); for (let i = 0; i < 6; i++) AT(G, 23.75 + i * 0.18, g => g.hands([[i % 2 ? -1.0 : -1.25, i % 2 ? -0.9 : -0.55], [i % 2 ? 1.25 : 1.0, i % 2 ? -0.55 : -0.9]], 0.16)); for (let i = 0; i < 6; i++) AT(G, 25.7 + i * 0.2, g => g.hands(i % 2 ? [[-1.35, -0.7], [0.7, -0.85]] : [[-0.7, -0.85], [1.35, -0.7]], 0.19)); AT(G, GULP, g => g.hands([[-0.75, -0.45], [0.75, -0.45]], 0.25)); AT(G, LAUNCH + 0.3, g => g.hands([[-1.2, -0.9], [1.2, -0.9]], 0.2));
for (let i = 0; i < 8; i++) AT(G, 32.25 + i * 0.16, g => g.hands(i % 2 ? [[-1.25, 0.3], [1.35, -0.45]] : [[-0.75, -0.55], [0.85, 0.45]], 0.16)); AT(G, DBONK + 0.05, g => g.hands([[-1.1, -0.7], [1.1, -0.7]], 0.22)); AT(G, 34.5, g => g.hands([[-1.0, 0.6], [1.0, 0.6]], 0.4)); AT(G, 36.0, g => g.hands([[-0.9, -0.2], [0.9, -0.2]], 0.3)); for (let i = 0; i < 4; i++) AT(G, 36.95 + i * 0.18, g => g.hands([[-0.9, 0.3], [i % 2 ? 1.2 : 0.9, -0.85]], 0.17)); AT(G, MOUTH + 0.1, g => g.hands([[-1.15, -1.15], [1.15, -1.15]], 0.22));
// ------------------------------- acting ------------------------------------------------------------------
const WINP = [1580, 1110];
AT(P, 0, p => p.look([1190, 900]).vo('scream', { d: 0.85, pitch: 1.35 })); AT(P, PLOP, p => p.look('prop:blip').expr('shock')); AT(P, 1.5, p => p.expr('confused').vo('huh', { pitch: 1.3 })); AT(P, 2.2, p => p.expr('excited')); AT(P, 3.0, p => p.expr('happy').vo('aww', { pitch: 1.35 })); AT(P, FEED + 0.05, p => p.expr('shock').vo('gasp', { pitch: 1.3 })); AT(P, 4.6, p => p.expr('joy').vo('giggle', { n: 5, pitch: 1.3 }));
AT(P, SWING + 0.1, p => p.expr('shock')); AT(P, 7.95, p => p.expr('laugh').vo('laugh', { n: 3, pitch: 1.35 })); AT(P, POTE + 0.05, p => p.expr('shock').vo('gasp', { pitch: 1.35 })); AT(P, TABE + 0.15, p => p.expr('scared').vo('uhoh', { pitch: 1.35 })); AT(P, 12.9, p => p.look('grim').expr('confused')); AT(P, 13.5, p => p.expr('shock').vo('whoa', { pitch: 1.35 })); AT(P, 14.6, p => p.look('prop:blip').expr('scared'));
AT(P, OPEN + 0.2, p => p.expr('shock').look([HX, HY])); AT(P, OPEN + 0.7, p => p.expr('strain').vo('strain', { d: 1.0, pitch: 1.35 })); AT(P, SHUT + 0.2, p => p.expr('confused')); AT(P, 22.3, p => p.look(WINP)); AT(P, SPLATW, p => p.expr('shock').vo('gasp', { pitch: 1.35 })); AT(P, 23.5, p => p.expr('happy').vo('yay', { pitch: 1.35 }));
AT(P, BOOM + 0.05, p => p.look('prop:blip').expr('shock')); AT(P, 25.85, p => p.expr('scared').vo([[0, 0.12, 'e', 1.3, 1.2], [0.2, 0.12, 'e', 1.3, 1.2], [0.4, 0.2, 'e', 1.2, 1.0]], { pitch: 1.3 })); AT(P, GULP + 0.05, p => p.expr('shock')); AT(P, 28.05, p => p.expr('scared')); AT(P, 29.1, p => p.expr('confused').vo('huh', { pitch: 1.3 })); AT(P, LAUNCH, p => p.expr('shock').vo('scream', { d: 1.6, pitch: 1.35 }));
AT(G, 0, g => g.look([1190, 900]).vo('scream', { d: 0.85 })); AT(G, PLOP, g => g.look('prop:blip').expr('shock')); AT(G, 1.5, g => g.expr('confused')); AT(G, 2.0, g => g.expr('laugh').vo('laugh', { n: 6 })); AT(G, 3.6, g => g.expr('bored')); AT(G, FEED + 0.1, g => g.expr('shock')); AT(G, 5.3, g => g.expr('angry').vo('grr', { d: 0.5 })); AT(G, 6.35, g => g.expr('evil').vo('giggle', { n: 3 }));
AT(G, SWING + 0.12, g => g.expr('shock').look([1720, LANE - 170])); AT(G, STICK + 0.05, g => g.expr('scared').look('prop:blip').vo('gasp')); AT(G, 10.9, g => g.expr('evil').look([2150, LANE - 250]).vo('laugh', { n: 4 })); AT(G, BAIT, g => g.expr('excited')); AT(G, 12.8, g => g.look('prop:blip').expr('evil').vo('yay')); AT(G, 13.8, g => g.expr('scared').vo('whoa'));
AT(G, 14.9, g => g.look([HX, HY]).expr('determined')); AT(G, EAT4, g => g.look('prop:blip').expr('evil').vo('giggle', { n: 4 })); AT(G, 16.45, g => g.look([LEV, LANE - 280])); AT(G, OPEN - 0.05, g => g.vo('hmph')); AT(G, OPEN + 0.2, g => g.expr('strain').vo('strain', { d: 0.9 })); AT(G, 18.35, g => g.look('prop:blip').expr('shock').vo('whoa')); AT(G, 19.5, g => g.expr('scared').vo('uhoh')); 
AT(G, CLEV + 0.05, g => g.expr('shock').look([LEV - 40, LANE - 240])); AT(G, CLEV + 0.32, g => g.expr('sad')); AT(G, FLY, g => g.expr('shock').vo('scream', { d: 0.8, pitch: 1.1 })); AT(G, SPLATW, g => g.expr('strain').vo('oof').look('pip')); AT(G, 23.6, g => g.expr('angry').vo('grr', { d: 0.8, g: 0.45 })); AT(G, 25.4, g => g.expr('shock').look('prop:blip')); AT(G, 26.2, g => g.expr('scared').vo('uhoh', { g: 0.45 })); AT(G, LAUNCH + 0.2, g => g.expr('shock').vo('scream', { d: 0.8, g: 0.5 }));
AT(G, EXT, g => g.look([SX + 500, 700]).expr('shock').vo('whoa')); AT(G, 32.5, g => g.vo([[0, 0.5, 'a', 1.5, 1.2]], { pitch: 1.1 }).expr('scared')); AT(G, 32.45, g => g.expr('strain')); AT(G, 33.6, g => g.expr('sad').vo('aww')); AT(G, DBONK, g => g.expr('shock').vo('oof').impact(0.25)); AT(G, 34.5, g => g.expr('bored')); AT(G, RISE + 0.55, g => g.expr('confused').look([SX - 300, 1500])); AT(G, 36.05, g => g.expr('scared').look([SX, 1000]).vo('gasp')); AT(G, 36.9, g => g.expr('happy').vo('giggle', { n: 4, pitch: 1.2 })); AT(G, MOUTH + 0.08, g => g.expr('shock').vo('scream', { d: 0.9, pitch: 1.2 }));
P.build(); G.build(); linkProps();
CHARS.grim.impacts.push([SPLATW, 0.3]); CHARS.pip.impacts.push([BOOM, 0.25]);
// ------------------------------- props -------------------------------------------------------------------
// something being eaten: from its place into the mouth, shrinking
const eaten = (t, tc, x, y, fn) => { if (t >= tc + 0.02) return; const k = E.i2(seg(t, tc - 0.18, tc + 0.02)), m = bMouth(Math.min(t, tc)); X.save(); X.translate(lerp(x, m[0], k), lerp(y, m[1], k)); X.scale(1 - 0.75 * k, 1 - 0.75 * k); X.rotate(-0.5 * k); fn(); X.restore(); };
const mAng = t => kf(t, [[5.35, 0.4], [6.3, 0.75], [SWING - 0.14, 1.0], [SWING, -1.15, 'i2']]);
const JD = 1.7, jd0 = handWorld('grim', TOSS, 0);
const levA = t => kf(t, [[16.6, 0.25], [OPEN - 0.1, 0.25], [OPEN, -0.42, 'i2']]) + (t > OPEN + 0.2 ? 0.05 * Math.sin(t * 29) : 0);
const hatchK = t => E.o(seg(t, OPEN + 0.03, OPEN + 0.25)) * (1 - E.i2(seg(t, SHUT - 0.2, SHUT)));
const SUCK = [['book', 1640, 17.5, 1.3, 260], ['plunger', 1930, 17.35, 1.75, 330], ['dome', 1990, 18.6, 1.6, 380]];
function sucked(t, i) { const [, x0, t0, d, h] = SUCK[i], y0 = LANE - (i === 2 ? 58 : 24), k = seg(t, t0, t0 + d), e = k * k * (1.6 - 0.6 * k); if (k >= 1) return null; return [lerp(x0, HX, e), bez(k, y0, LANE - h * 1.7, HY), i === 1 ? k * 9 : k * 7, 1 - 0.65 * seg(k, 0.75, 1)]; }
// ------------------------------- sound / hits ---------------------------------------------------------
cue(0.02, 'crash', 0.6, 1.3); cue(0.05, 'whoosh_down', 0.8, 0.8); cue(VENT, 'clang', 0.9, 0.9); addShake(VENT, 16, 0.3); cue(PLOP, 'plop', 1, 1.4); cue(PLOP + 0.05, 'squeak', 0.7, 1.3); addShake(PLOP, 5, 0.15); cue(1.65, 'chirp', 0.8, 1.1); cue(3.35, 'chirp', 0.7, 1.3); cue(3.6, 'sniff', 0.6, 1.4);
const BP = [1.5, 1.25, 1.2, 1.1, 1, 0.9, 0.85, 0.75]; CHOMPS.forEach(([tc], i) => { cue(tc, 'munch', 1, BP[i]); cue(tc, 'crunch', 0.8, BP[i]); cue(tc + 0.12, 'pop', 0.7, BP[i] * 0.8); addShake(tc, 7 + i * 2, 0.22); if (i !== 2) hitStop(tc, 0.05); camPunch(tc, 0.04 + i * 0.005); });
cue(4.75, 'burp', 0.7, 1.6); cue(5.05, 'chirp', 0.7, 1.2); BHOPS.forEach(([a, b], i) => { cue(a, 'boing_small', 0.55, 1.5 - i * 0.05); if (b < BOOM - 0.1) { cue(b, i > 5 ? 'thud' : 'land_small', 0.6, 1.3 - i * 0.04); if (i > 6) addShake(b, 4 + i * 0.6, 0.2); } });
cue(5.4, 'pop', 0.6, 0.9); cue(SWING - 0.2, 'whoosh', 0.9, 1); cue(STICK - 0.1, 'slurp', 0.7, 1.3); cue(11.1, 'giggle_soft', 0.7, 1.2); cue(BAIT - 0.25, 'creak', 0.6, 1.4); cue(BAIT, 'ding', 0.8, 1.2); cue(BAIT, 'sparkle', 0.5, 1); cue(13.7, 'chirp', 0.8, 1); cue(TOSS, 'whoosh', 0.8, 1.1);
cue(OPEN, 'lock', 1, 0.8); cue(OPEN + 0.05, 'vent', 1, 0.8); cue(OPEN + 0.1, 'wind', 1, 1); cue(OPEN + 0.2, 'suck', 0.7, 0.7); cue(18.9, 'wind', 0.9, 1.1); cue(20.4, 'wind', 0.7, 1.2); addShake(OPEN + 0.05, 14, 0.5); for (let i = 0; i < 7; i++) addShake(OPEN + 0.6 + i * 0.45, 4, 0.45); cue(19.3, 'slurp', 0.7, 0.9);
cue(FLY, 'whoosh_big', 1, 1.1); cue(OUT, 'pop', 0.8, 0.7); cue(SHUT, 'door_slam', 1, 0.9); addShake(SHUT, 12, 0.25); cue(21.9, 'burp', 0.7, 0.9); cue(22.3, 'slide_up', 0.4, 0.9); cue(SPLATW, 'snow_splat', 1, 0.8); cue(SPLATW, 'bonk', 0.8, 1); addShake(SPLATW, 14, 0.3); hitStop(SPLATW, 0.06); cue(23.15, 'squeak', 0.8, 0.6); cue(23.6, 'squeak', 0.6, 0.55); for (let i = 0; i < 6; i++) cue(23.75 + i * 0.18, 'knock', 0.5, 1.1);
cue(BOOM, 'stomp', 1, 0.7); cue(BOOM, 'boom', 0.6, 1); addShake(BOOM, 24, 0.45, Math.PI / 2); cue(25.95, 'sparkle', 0.7, 1); cue(26.1, 'slurp', 0.8, 0.8); cue(GULP + 0.02, 'boom', 0.7, 0.8); addShake(GULP, 22, 0.4, Math.PI / 2); cue(CLICKB, 'click', 1, 0.6); cue(CLICKB + 0.02, 'button', 0.8, 0.7); cue(29.0, 'burp', 1, 0.7); for (let i = 0; i < 4; i++) cue(29.2 + i * 0.6, 'beep', 0.8, i % 2 ? 1.1 : 0.8);
cue(29.3, 'rumble', 0.8, 0.8); cue(LAUNCH, 'boom', 1, 0.8); cue(LAUNCH + 0.02, 'whoosh_big', 1, 0.8); cue(LAUNCH + 0.5, 'rumble', 0.9, 1); addShake(29.25, 6, 0.5); for (let i = 0; i < 8; i++) addShake(LAUNCH + i * 0.25, 16, 0.3);
cue(EXT, 'whoosh_big', 1, 0.9); cue(33.45, 'twinkle', 0.5, 1); for (let i = 0; i < 5; i++) cue(32.3 + i * 0.3, 'swish', 0.6, 1.2); cue(DBONK, 'bonk', 0.9, 1.3); addShake(DBONK, 8, 0.2); hitStop(DBONK, 0.05); cue(RISE, 'rumble', 0.7, 0.5); cue(EYE - 0.05, 'squish', 0.8, 0.5); cue(EYE + 0.15, 'bass_hit', 1, 0.8); addShake(EYE + 0.15, 12, 0.4); cue(36.7, 'squish', 0.5, 0.6); cue(MOUTH, 'growl', 0.9, 0.7); cue(MOUTH + 0.05, 'boom', 0.8, 0.7); addShake(MOUTH + 0.05, 18, 0.9); cue(SNAP - 0.2, 'whoosh_big', 1, 0.7); cue(SNAP, 'crunch', 1, 0.6); cue(SNAP, 'boom', 1, 0.8); addShake(SNAP, 20, 0.3);
window.CUES = CUES; window.MUSIC = [{ t0: 0, t1: PLOP - 0.05, style: 'tension' }, { t0: 2.6, t1: SWING - 0.2, style: 'party' }, { t0: 8.2, t1: 10.9, style: 'chase' }, { t0: 11.0, t1: 12.7, style: 'sneaky' }, { t0: 12.8, t1: 16.0, style: 'chase' }, { t0: OPEN + 0.2, t1: CLEV - 0.1, style: 'chase' }, { t0: 23.4, t1: 25.2, style: 'lounge' }, { t0: 25.7, t1: GULP - 0.1, style: 'build' }, { t0: LAUNCH, t1: 32.8, style: 'chase' }, { t0: RISE, t1: MOUTH, style: 'tension' }];
// ------------------------------- camera ---------------------------------------------------------------------
const bpt = t => { const b = blip(t); return [[b.x, b.y - b.r, b.r * 1.15]]; };
const SHOT = shots([
  { t: 0, x: 1478, y: 1310, z: 1.29, push: 0.05 }, { t: 1.153, x: 1205, y: 1430, z: 1.9, push: 0.05 }, { t: 1.95, x: 1560, y: 1330, z: 1.4 }, { t: 2.95, x: 1220, y: 1400, z: 1.55, push: 0.05 }, { t: 5.303, x: 1835, y: 1370, z: 1.5 },
  { t: 8.353, on: ['pip'], pts: bpt, size: 'medium', follow: true }, { t: 9.7, x: 1040, y: 1330, z: 1.12, ease: 0.35 }, { t: 10.853, on: ['grim'], size: 'close', follow: true }, { t: BAIT - 0.35, x: 2030, y: 1330, z: 1.35 }, { t: 12.9, on: ['grim'], size: 'medium', follow: true, at: [0.56, 0.62] },
  { t: 15.05, x: 345, y: 1310, z: 1.29, ease: 0.3 }, { t: 17.703, x: 1330, y: 1370, z: 1.5 }, { t: 18.303, x: 345, y: 1310, z: 1.29, push: 0.04 }, { t: CLEV + 0.053, on: ['grim'], size: 'close' }, { t: FLY + 0.003, x: 345, y: 1310, z: 1.29 },
  { t: 22.103, x: 1440, y: 1300, z: 1.29 }, { t: 24.7, x: 1290, y: 1300, z: 1.267, ease: 0.4, push: 0.03 }, { t: 27.0, x: 1420, y: 1300, z: 1.267, ease: 0.4 }, { t: 27.95, x: 1460, y: 1330, z: 1.3, ease: 0.6 }, { t: LAUNCH - 0.1, x: 1410, y: 1300, z: 1.267, ease: 0.2 },
  { t: EXT, x: SX - 60, y: 1230, z: 1.29 }, { t: 32.3, x: SX, y: 1290, z: 1.42, ease: 0.8 }, { t: EYE - 0.5, x: SX, y: 1230, z: 1.267, ease: 0.7, push: 0.04 }, { t: 38.0, x: SX, y: 1440, z: 1.75, ease: 0.55 },
], { end: T_END, at: [0.5, 0.66] });
const CUTS = SHOT.cuts; const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 });
window.QA = { strict: true, surfaces: [{ name: 'grimhands', y: LANE - 178, x0: 1700, x1: 1800, t0: 0, t1: 2.4 }], ignore: [] };
window.FLOOR_MASK = t => { if (t >= EXT - 0.05) return [[SX - 2000, 0, SX + 2000, 3000]]; const b = blip(t), r = [[b.x - b.r * 1.7, b.y - b.r * 3, b.x + b.r * 1.7, LANE + 60], [BTN - 340, LANE - 200, BTN + 340, LANE + 340], [LEV - 260, 1100, LEV + 200, LANE + 30], [540, 1300, 900, LANE + 40], [900, 1380, 1230, LANE + 40], [1820, 1300, 2300, LANE + 40]]; for (let i = 0; i < 3; i++) { const q = sucked(t, i); if (q) r.push([q[0] - 210, q[1] - 210, q[0] + 210, q[1] + 210]); } if (t < 1.4) r.push([900, 700, 1400, 1800]); if (t > OPEN && t < SHUT + 0.3) r.push([-600, 900, 1400, 1640]); return r; };
// ------------------------------- draw ---------------------------------------------------------------------------
const flying = t => seg(t, LAUNCH, LAUNCH + 0.4), gOut = t => t >= 22.2 && t < EXT;
function outside(cx, cy, t) {   // behind the window glass (wall coordinates)
  const f = flying(t); if (f > 0) { const R = rng(33); for (let i = 0; i < 46; i++) { const y = cy - 235 + R() * 470, L = (60 + R() * 260) * f, x = cx + 380 - ((R() * 900 + (t - LAUNCH) * (1500 + R() * 900)) % 1000); line(x, y, x + L, y, i % 4 ? '#ffffff' : '#ffe98a', 3 + R() * 4); } }
  if (t < 1.0) { X.save(); X.translate(900 * E.i2(seg(t, 0.25, 0.95)), 0); spEye(cx, cy, { open: 1, gx: 0.4, gy: 0.5, pupil: 1.1 }); X.restore(); }
  if (gOut(t)) { const c = cam(t), g = evalChar('grim', t); X.save(); X.translate(-c.x * (1 - SP.f0), -(c.y - 1150) * (1 - SP.f0)); if (t > SPLATW && t < LAUNCH + 0.35) withAlpha(0.35, () => { ell(g.x, g.y - GR, GR * 1.45, GR * 1.3, '#d8f4ff', 0); }); if (t > SPLATW + 0.2 && t < LAUNCH + 0.3) withAlpha(0.3, () => rr(g.x - 70, 1010, 140, g.y - 1040, 50, '#e8faff', 0)); drawActor('grim', t, g); X.restore(); }
}
const book = () => { rr(-58, -20, 116, 40, 6, '#7a4af0', 6); rr(-50, -10, 104, 20, 3, '#fff8e0', 0); };
function exterior(t) {
  const c = cam(t); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = lgrad(0, 0, 0, H, ['#140a3e', '#32177a', '#7a2296']); X.fillRect(0, 0, W, H);
  X.save(); X.translate(W / 2, H / 2); X.scale(0.6 + 0.4 * c.z, 0.6 + 0.4 * c.z); X.translate(-W / 2, -H / 2);
  glowDot(200, 1500, 620, '#ff5ad0', 0.5); glowDot(900, 500, 560, '#3ad0ff', 0.4); const R = rng(7), f = 1 - seg(t, EXT, EXT + 1.2);
  for (let i = 0; i < 190; i++) { const x = ((R() * 1500 - t * (4 + 10 * R())) % 1500 + 1500) % 1500 - 200, y = R() * 2200 - 140, r = 1.5 + R() * 4.5; if (f > 0.02) line(x, y, x + 160 * f * f, y - 60 * f * f, '#ffffff', r); circ(x, y, r * (0.8 + 0.3 * Math.sin(t * 3 + i)), i % 6 ? '#ffffff' : '#ffe98a', 0); }
  X.save(); X.translate(190, 420); X.rotate(-0.35); circ(0, 0, 120, rgrad(0, 0, 120, ['#ffd98a', '#ff8a4a', '#c4417a']), 6); X.beginPath(); X.ellipse(0, 0, 210, 42, 0, 0.15, Math.PI - 0.15); X.strokeStyle = '#ffe9b0'; X.lineWidth = 22; X.stroke(); X.restore(); circ(930, 1640, 70, rgrad(930, 1640, 70, ['#a0fff0', '#3ac4e0', '#2a5ac0']), 5); X.restore();
  applyCam(c, t); const k = seg(t, EXT, 33.9), sc = lerp(1.0, 0.05, E.o(k)); if (k < 1) { X.save(); X.translate(SX - 60 + 370 * E.o(k), 1080 - 400 * E.o(k)); X.rotate(-0.4); for (let i = 0; i < 12; i++) { const q = (t * 2.2 + i / 12) % 1; withAlpha(0.6 * (1 - q) * (1 - k), () => circ(-300 * sc - q * 620, Math.sin(i * 4 + t * 9) * 50 * q, (24 + 70 * q) * (0.3 + sc), i % 2 ? '#ffffff' : '#ffd0a0', 0)); } spStation(0, 0, sc, t, 1); X.restore(); } else if (t < 34.15) star(SX + 310, 680, 46 * (1 - Math.abs(t - 34.0) / 0.15), '#ffffff', 0);
  // the mother rises behind him
  const rs = E.io(seg(t, RISE, EYE - 0.1)); if (rs > 0) { X.save(); X.translate(0, 1500 * (1 - rs)); const mo = E.back(seg(t, MOUTH, MOUTH + 0.35)), by = 1500 - 40 * mo;
    for (const d of [-1, 1]) { const sw = Math.sin(t * 2 + d) * 16; X.beginPath(); X.moveTo(SX + d * 200, 760); X.quadraticCurveTo(SX + d * 250, 560, SX + d * 350 + sw, 500); X.strokeStyle = OL; X.lineWidth = 70; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#1fb08a'; X.lineWidth = 48; X.stroke(); circ(SX + d * 350 + sw, 490, 66, '#ff8ae0', 10); }
    X.beginPath(); X.ellipse(SX, 1650, 760, 1010, 0, 0, TAU); X.fillStyle = lgrad(0, 640, 0, 2200, ['#3ae0b0', '#1fa888', '#0f5a58']); X.fill(); X.lineWidth = 16; X.strokeStyle = '#063a34'; X.stroke(); const Q = rng(17); for (let i = 0; i < 26; i++) { const a = Q() * TAU, r = 0.55 + Q() * 0.38; circ(SX + Math.cos(a) * 760 * r, 1650 + Math.sin(a) * 1010 * r, 16 + Q() * 34, i % 2 ? '#2fd0a0' : '#0f7a68', 0); }
    X.save(); X.translate(SX, 1010 - 70 * mo); X.scale(1.22, 1.22); const bl = Math.max(0, 1 - Math.abs(t - 36.72) / 0.11); spEye(0, 0, { bare: true, open: E.back(seg(t, EYE, EYE + 0.3)) * (1 - bl), gx: kf(t, [[EYE + 0.3, 0], [36.2, -0.5], [36.4, 0]]), gy: kf(t, [[EYE + 0.3, 0], [36.2, 0], [36.45, 0.95]]), pupil: kf(t, [[EYE + 0.3, 0.5], [36.1, 0.8], [37.0, 0.8], [37.4, 1.3]]) }); X.restore();
    if (t > MOUTH) { const w = 390 * mo + 60 * seg(t, MOUTH + 0.4, T_END), h = 300 * mo + 60 * seg(t, MOUTH + 0.4, T_END); ell(SX, by, w, h, '#4a0f2e', 14); X.save(); X.beginPath(); X.ellipse(SX, by, w, h, 0, 0, TAU); X.clip(); ell(SX, by + h * 0.75, w * 0.7, h * 0.5, '#ff6a9a', 0); for (let i = -2; i <= 2; i++) poly([SX + i * w * 0.36 - 58, by - h, SX + i * w * 0.36 + 58, by - h, SX + i * w * 0.36, by - h * (0.45 - 0.06 * Math.abs(i))], '#ffffff', 6); X.restore(); }
    else { X.beginPath(); X.moveTo(SX - 170, 1530); X.quadraticCurveTo(SX, 1590, SX + 170, 1530); X.lineWidth = 16; X.strokeStyle = '#063a34'; X.stroke(); }
    X.restore(); }
  drawActor('grim', t, evalChar('grim', t));
  { const hy = 1460 - 2 * GR + 6, d = t < DBONK ? (() => { const k = seg(t, DBONK - 1.15, DBONK); return [lerp(SX + 560, SX + 62, k), lerp(900, hy, k), -k * 7]; })() : [SX + 62 + 330 * (t - DBONK), hy - 260 * (t - DBONK) + 0, -7 + (t - DBONK) * 6]; if (t > DBONK - 1.15 && t < DBONK + 2) spDonut(d[0], d[1], d[2], 1.15, 1); impactBurst(SX + 50, hy, DBONK, t, 110); }
  grade(t, 0);
  const j = E.i2(seg(t, SNAP - 0.2, SNAP)); if (j > 0) { X.setTransform(1, 0, 0, 1, 0, 0); const hh = (H / 2 + 90) * j; for (const d of [-1, 1]) { X.save(); X.translate(0, d < 0 ? 0 : H); X.scale(1, -d); X.fillStyle = '#4a0f2e'; X.fillRect(0, 0, W, hh - 180); X.fillStyle = '#ff6a9a'; X.fillRect(0, Math.max(0, hh - 250), W, 80); for (let i = -1; i < 5; i++) { const x = i * 240 + (d < 0 ? 0 : 120); poly([x, hh - 180, x + 240, hh - 180, x + 120, hh], '#ffffff', 12); } line(0, hh - 180, W, hh - 180, OL, 12); X.restore(); } }
}
function drawScene(t) {
  X.globalAlpha = 1; if (t >= EXT) return exterior(t);
  const c = cam(t), p = evalChar('pip', t), g = evalChar('grim', t); spRoom(c, t, { out: outside, hatch: hatchK(t) });
  // the open vent and its falling cover
  { const q = [spCeilWorld(c, 1100, 0.88), spCeilWorld(c, 1280, 0.88), spCeilWorld(c, 1280, 1.12), spCeilWorld(c, 1100, 1.12)]; poly(q.flat(), '#180a3a', 9); }
  if (t < 40) { const a = t < VENT ? [1140, lerp(1000, LANE - 14, seg(t, -0.1, VENT) ** 2), 1.4 * (1 - seg(t, 0, VENT))] : (() => { const q = arc(t, VENT, VENT + 0.35, 1140, LANE - 14, 985, LANE - 14, 70); return [q.x, q.y, 0.5 * Math.sin(q.k * Math.PI)]; })(); if (t < 9.6) { X.save(); X.translate(a[0], a[1]); X.rotate(a[2]); rr(-95, -13, 190, 26, 6, '#23c4a8', 6); for (let i = 0; i < 5; i++) line(-66 + i * 33, -6, -66 + i * 33, 6, '#2a1c5a', 7); X.restore(); } }
  if (t < PLOP) { const k = seg(t, 0, PLOP - 0.12), z = 1 - seg(t, PLOP - 0.12, PLOP); withAlpha(0.55, () => { X.save(); X.translate(1190, LANE + 30); ell(0, 0, 320 * E.o(k) * z + 40, 95 * E.o(k) * z + 10, '#140632', 0); for (const d of [-1, 1]) ell(d * 200 * k * z, 90 * k * z, 60 * k * z, 24 * k * z, '#140632', 0); X.restore(); }); }
  // table with the snack things, pot, locker
  if (t < TABE + 0.02) eaten(t, TABE, 720, LANE, () => { X.translate(-720, -LANE); spTable(720); spMug(640, LANE - 176, 0); spCan(740, LANE - 186, 0); }); eaten(t, POTE, 960, LANE - 66, () => spPot(0, 0, 0, t));
  const lo = Math.min(seg(t, BAIT - 0.3, BAIT - 0.1), 1 - seg(t, 12.75, 12.95)); spLocker(2150, 0); if (lo > 0) { rr(2060, LANE - 408, 180, 270, 8, '#3a1248', 6); for (let i = 0; i < 3; i++) if (!(i === 1 && t > BAIT)) spDonut(2150, LANE - 350 + i * 72, 0, 0.8); poly([2240, LANE - 412, 2240 + 100 * lo, LANE - 440, 2240 + 100 * lo, LANE - 110, 2240, LANE - 134], '#ff8a7a', 7); }
  if (t < GULP - 0.01) { const mq = seg(t, GULP - 0.1, GULP); X.save(); X.translate(BTN, LANE); X.scale(1, 1 - 0.6 * mq); X.translate(-BTN, -LANE); spPedestal(BTN, 0, '#ff2a3f', t); X.restore(); }
  spLeverBase(LEV); if (t < CLEV) spLever(LEV, levA(t));
  if (t < 5.4) spMallet(1925, LANE - 46, Math.PI / 2);
  for (let i = 0; i < 3; i++) { const q = sucked(t, i); if (!q) continue; X.save(); X.translate(q[0], q[1]); X.scale(q[3], q[3]); X.rotate(-q[2]); if (i === 0) book(); else if (i === 1) spPlunger(-75, 0, 75, 0); else spDome(0, 0); X.restore(); }
  // wind
  const wd = hatchK(t); if (wd > 0) { const R = rng(12); for (let i = 0; i < 34; i++) { const s0 = R(), y0 = 900 + R() * 800, k = (t * (1.1 + R() * 0.8) + s0) % 1, x = lerp(1900, HX, E.i(k) * 0.4 + 0.6 * k), y = lerp(y0, HY, k * k), L = 60 + 170 * k; withAlpha(0.75 * wd * Math.sin(Math.PI * Math.min(1, k * 1.05)), () => line(x, y, x + L, y + (y0 - HY) * 0.12, '#ffffff', 5)); } }
  for (const [s, id] of [[p, 0], [g, 1]]) if (!(id && (gOut(t) || (t > OUT && t < EXT)))) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  const mh = t >= 5.4 && t < SWING, stick = t >= SWING && t < STICK, jh = t >= BAIT && t < TOSS;
  g.hold = hp => { if (mh) spMallet(hp[0][0], hp[0][1], mAng(t) - (g.rot || 0)); if (stick) { X.save(); X.translate(hp[0][0], hp[0][1]); X.rotate(kf(t, [[SWING, -1.15], [SWING + 0.5, -0.1]])); line(0, 40, 0, -78, OL, 28); line(0, 40, 0, -78, '#ffb35a', 16); poly([-13, -72, -7, -92, 0, -76, 7, -94, 13, -72], '#ffd9a0', 5); X.restore(); } if (jh) spDonut(t < BAIT + 0.3 ? lerp(hp[1][0], (hp[0][0] + hp[1][0]) / 2, seg(t, BAIT, BAIT + 0.3)) : (hp[0][0] + hp[1][0]) / 2, Math.min(hp[0][1], hp[1][1]) - 26, 0, JD); if (t >= CLEV && t < FLY + 0.1) { X.save(); X.translate(hp[1][0], hp[1][1]); X.rotate(0.3 - (g.rot || 0)); line(0, -34, 0, 34, OL, 28); line(0, -34, 0, 34, '#dfe6ff', 16); X.restore(); } };
  p.hold = hp => { if (t < FEED - 0.12) spDonut(hp[0][0], hp[0][1], 0, 1, 1); };
  const showG = !gOut(t) && !(t > OUT && t < 22.2), front = t < 2.2 || (t > EAT4 - 0.7 && t < SHUT);
  if (!front) drawBlip(t); if (showG) drawActor('grim', t, g); if (t > 27.4) { drawBlip(t); } drawActor('pip', t, p); if (front) drawBlip(t);
  if (t >= FEED - 0.12 && t < FEED) { const h = handWorld('pip', FEED - 0.12, 0), m = bMouth(t), k = seg(t, FEED - 0.12, FEED); spDonut(lerp(h[0], m[0], k), lerp(h[1], m[1], k), k, 1 - 0.5 * k, 1); }
  if (t >= TOSS && t < EAT4) { const m = bMouth(EAT4), a = arc(t, TOSS, EAT4, jd0[0], jd0[1] - 20, m[0], m[1], 120); spDonut(a.x, a.y, a.k * 7, JD * (1 - 0.5 * seg(a.k, 0.85, 1))); }
  for (const [tc] of CHOMPS) { const m = bMouth(tc); crumbs(m[0], m[1], tc, t); } sparkles(...bMouth(Math.max(FEED, Math.min(t, 5))), FEED + 0.3, t, 6, 110); sparkles(BTN, LANE - 230, 25.95, t, 8, 150); sparkles(2150, LANE - 300, BAIT, t, 7, 120);
  impactBurst(1140, LANE - 30, VENT, t, 120); impactBurst(1690, LANE - 190, SWING, t, 130); impactRing(HX, HY, OPEN + 0.05, t, 420, '#ffffff', 0.5); impactRing(BTN, LANE - 110, CLICKB, t, 420, '#ff8a8a', 0.6);
  dust(1190, LANE, PLOP, t, 4, 34); BHOPS.forEach(([, b, x], i) => dust(x, LANE, b, t, i > 6 ? 8 : 4, 30 + i * 5)); for (const e of [...P.events, ...G.events]) if (e.type === 'land' && e.y === LANE) dust(e.x, LANE, e.t, t, 4, 44);
  if (t > 29.0 && t < 29.9) { const m = bMouth(29.1); for (let i = 0; i < 5; i++) { const k = seg(t, 29.0 + i * 0.05, 29.7 + i * 0.05); if (k > 0 && k < 1) withAlpha(1 - k, () => circ(m[0] + 60 + k * 190, m[1] - 30 - k * 130 - i * 12, 18 + 34 * k, '#ffb0c0', 5)); } }
  X.setTransform(1, 0, 0, 1, 0, 0); if (t > 29.2) { X.save(); X.globalCompositeOperation = 'soft-light'; X.fillStyle = `rgba(255,40,60,${0.32 * Math.sin((t - 29.2) * 5.2) ** 2})`; X.fillRect(0, 0, W, H); X.restore(); } grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
