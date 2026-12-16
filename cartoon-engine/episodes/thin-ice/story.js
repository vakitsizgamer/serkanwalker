'use strict';
// ===========================================================================
//  Episode 18 — GRIM VS THE THIN ICE (frozen pond at twilight). Pip glides with a mug of cocoa; Grim wants him in the water.
//  Curiosity line through the whole episode: "where will the ice break?" A crack creeps after Pip (ice pick), snowballs
//  crack it under him, Grim's pogo stick and its mega landing spider the whole pond, the giant mallet bounces back
//  onto Grim. Every time the ice creaks... and holds. Grim winds up for the final smash in the middle of all the
//  cracks; Pip points down; Grim freezes, holds his breath, the ice holds... and one marshmallow from Pip's cocoa
//  breaks it. Grim drops in, freezes into an ice block, is spat out over Pip, knocks the snowman's head onto
//  himself, sneezes free, gets offered cocoa (Pip drinks it) and falls through the ice once more.
//  Look: 2D characters on a 2.5D pond (parallax sky/hills/pines, perspective ice and front snowbank).
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;
const T_END = 36.2; window.T_TOTAL = T_END;
const LANE = IP.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };

// ------------------------------- beats / places -------------------------------------
const TAPS = [0.2, 0.45, 0.7, 2.0], THROWS = [5.0, 5.8, 6.6], HITS = [5.6, 6.4, 7.2], SBX = [1100, 850, 1050];
const MM1 = [8.7, 9.1], MOUNT = 9.4, CONT = [[9.65, 1950], [10.15, 1800], [10.65, 1650], [11.15, 1500], [12.65, 1300]], POGOOFF = 13.6;
const MALLET = 15.3, SWING = 16.5, SELFBONK = 16.85, LEAP = 17.6, RAISE = 20.1, WAIT = 20.5, LOOKDN = 20.9, MM2 = [22.9, 23.25], BREAK = 23.6;
const HX = 1300, HOLE_R = 170, POP = [25.6, 26.3], SLIDEB = [26.3, 27.5], SNX = 2330, BLOCKX = 2105, HEADF = [27.55, 27.95];
const ACHOO = 29.4, SHATTER = 29.6, OFFER = 30.2, SIP2 = 30.9, CREAK2 = 32.8, BREAK2 = 33.3, POPUP2 = 34.1, H2X = 2105, H2R = 130;
const CY = LANE + 6;

// ------------------------------- cracks ------------------------------------------------
const LINES = [   // x0, y0, x1, y1, t0, t1, seed
  [1900, CY + 6, 1300, CY, 0.15, 0.85, 1], [1262, CY, 1205, CY - 4, 2.0, 2.2, 2], [1205, CY - 4, 1030, CY, 2.5, 3.7, 3],
  [H2X + 160, CY, H2X, CY, CREAK2, CREAK2 + 0.4, 9],
];
const STARS = [   // x, y, r, t0, grow, seed, seep
  [SBX[0], CY, 140, HITS[0], 0.25, 4, 0], [SBX[1], CY - 3, 140, HITS[1], 0.25, 5, 0], [SBX[2], CY, 220, HITS[2], 0.5, 6, 0.35],
  [1800, CY, 110, CONT[1][0], 0.2, 11, 0], [1650, CY, 110, CONT[2][0], 0.2, 12, 0], [1500, CY, 120, CONT[3][0], 0.2, 13, 0],
  [HX, CY, 560, CONT[4][0], 0.45, 14, 0.4], [560, CY, 300, SWING, 0.3, 15, 0.2], [HX, CY, 680, 21.0, 1.4, 16, 0.85],
];
function drawCracks(t) {
  for (const [x0, y0, x1, y1, t0, t1, sd] of LINES) if (t > t0) { const k = E.o(seg(t, t0, t1)); ipCrack(x0, y0, x1, y1, k, sd, 10); if (t < t1 + 0.1) { const x = lerp(x0, x1, k), y = lerp(y0, y1, k); withAlpha(0.9, () => star(x, y, 22 + 6 * Math.sin(t * 40), '#ffffff', 0, t * 4, 4, 0.3)); } }
  for (const [x, y, r, t0, gr, sd, sp] of STARS) if (t > t0) { const k = E.o(seg(t, t0, t0 + gr)); ipStar(x, y, r, k, sd, 9, sp * k); }
}
// creak/teeter: how much the ice "sags" (dark tint) under a spot, for the hold-your-breath beats
const SAG = [[7.55, 0.8, 1300, SBX[2]], [12.65, 1.0, 1100, HX], [21.0, 1.0, 2600, HX]];
function drawSag(t) { for (const [t0, a, dur, x] of SAG) if (t > t0 && t < t0 + dur / 1000 && t < BREAK) { const k = seg(t, t0, t0 + dur / 1000); withAlpha(a * 0.45 * Math.sin(Math.PI * Math.min(1, k * 1.5)), () => ell(x, CY, 220, 50, 'rgba(10,50,120,.8)', 0)); } }

// ------------------------------- pogo ----------------------------------------------------
function pogoState(t) {   // tip on the ice + compression
  if (t < CONT[0][0]) return { x: 1950, y: LANE, comp: 0 };
  let comp = 0; for (const [tc] of CONT) if (Math.abs(t - tc) < 0.1) comp = Math.max(comp, 1 - Math.abs(t - tc) / 0.1);
  if (t > CONT[4][0]) comp = Math.max(comp, t < POGOOFF ? 0.85 + 0.15 * Math.sin(t * 30) * (t < 13.0 ? 1 : 0) : 0);
  for (let i = 0; i < CONT.length - 1; i++) { const [a, xa] = CONT[i], [b, xb] = CONT[i + 1]; if (t < b) { const h = i === CONT.length - 2 ? 1000 : 170; const r = arc(t, a + 0.05, b, xa, LANE, xb, LANE, h); return { x: t < a + 0.05 ? xa : r.x, y: t < a + 0.05 ? LANE : r.y, comp }; } }
  return { x: CONT[4][1], y: LANE, comp };
}
function pogoFly(t) { const a = arc(t, POGOOFF, POGOOFF + 0.8, HX, LANE, HX - 900, LANE - 200, 500); return { x: a.x, y: a.y, rot: -a.k * 9 }; }

// ------------------------------- Pip -----------------------------------------------------
const P = track('pip', 560, LANE, { expr: 'happy' }).face(1);
P.at(0).path(0.85, t => { const k = seg(t, 0, 0.85); return { x: lerp(560, 1250, E.o(k)), y: LANE - 60 * Math.sin(Math.PI * Math.min(1, k * 1.6)), rot: TAU * E.io(Math.min(1, k * 1.25)), air: k < 0.6, noLean: true }; });
P.at(2.3).hopTo(1030, { n: 3, h: 28, d: 1.25 });
P.at(5.62).hopTo(850, { n: 1, h: 70, d: 0.33, antic: false });
P.at(6.02).hopTo(1050, { n: 1, h: 70, d: 0.35, antic: false });
P.at(6.85).path(0.7, t => { const k = seg(t, 6.85, 7.55); return { x: 1050, y: LANE - 230 * Math.sin(Math.PI * k), air: k > 0.02 && k < 0.98 }; });
P.at(7.6).path(0.75, t => { const k = seg(t, 7.6, 8.35); return { x: 1050 + 6 * Math.sin(t * 9) * (1 - k), y: LANE, rot: 0.14 * Math.sin(t * 7) * (1 - k), noLean: true }; });
P.at(10.1).run(560, { d: 0.5 });
P.at(16.2).path(0.3, t => { const k = seg(t, 16.2, 16.5); return { x: lerp(560, 320, E.o(k)), y: LANE, rot: -0.15 * Math.sin(Math.PI * k), noLean: true }; });
P.at(LEAP).jumpTo(1650, LANE, { h: 320 });
P.at(25.75).path(0.45, t => { const k = seg(t, 25.75, 26.2); return { x: 1650, y: LANE, sx: 1 + 0.25 * Math.sin(Math.PI * k), sy: 1 - 0.35 * Math.sin(Math.PI * k), noLean: true }; });
P.at(28.0).path(0.55, t => { const k = seg(t, 28.0, 28.55); return { x: lerp(1650, 1880, E.o(k)), y: LANE, rot: 0.1 * Math.sin(Math.PI * k), noLean: true }; });
P.at(31.6).hopTo(1860, { n: 2, h: 110, d: 0.7, face: false });
P.at(34.4).hopTo(1830, { n: 2, h: 120, d: 0.7, face: false });
P.at(35.3).hopTo(1850, { n: 1, h: 90, d: 0.4, face: false });
// hold: the cocoa mug in the front hand (sips tilt it)
function pipHold(hp) { const tilt = sipTilt(NOW); ipMug(hp[1][0] + 4, hp[1][1] + 46, 0.42, tilt, 0, NOW, true, NOW > MM2[0] ? 2 : NOW > MM1[0] ? 2 : 3); }
const SIPS = [4.3, 22.75, SIP2, 35.7];
function sipTilt(t) { let a = 0; for (const s of SIPS) if (t > s && t < s + 0.7) a = -0.9 * Math.sin(Math.PI * seg(t, s, s + 0.7)); return a; }
const HSIP = [[-0.4, 0.3], [0.25, -0.35]], HHOLD = [[-0.55, 0.3], [0.85, 0.05]];
AT(P, 0, p => p.set({ hold: pipHold }).hands(HHOLD, 0.01).vo('hum', { pitch: 1.1 }));
AT(P, 0.85, p => p.expr('shock').look([1260, CY]).impact(0.2));
AT(P, 1.0, p => p.expr('scared').vo('gasp', { pitch: 1.2 }));
AT(P, 1.55, p => p.look([1950, LANE - 120]));
AT(P, 2.05, p => p.expr('shock').look([1210, CY]));
AT(P, 2.3, p => p.expr('scared'));
AT(P, 3.65, p => p.look([1200, CY]).expr('confused'));
AT(P, 4.0, p => p.expr('happy').vo('hum', { pitch: 0.9 }));
for (const s of SIPS) AT(P, s, p => p.hands(HSIP, 0.15).hands(HHOLD, 0.2, 0.55).cue('bloop', 0.4, 1.4));
AT(P, 5.2, p => p.look([1700, 1200]).expr('shock'));
AT(P, 6.1, p => p.expr('scared').vo('whoa', { pitch: 1.2 }));
AT(P, 6.85, p => p.expr('determined'));
AT(P, 7.6, p => p.expr('scared').look([1050, CY]).vo('uhoh', { pitch: 1.2 }));
AT(P, 8.35, p => p.expr('angry').look([1950, LANE - 100]));
AT(P, MM1[0] - 0.15, p => p.hands([[-0.55, 0.3], [0.9, -0.6]], 0.08).hands(HHOLD, 0.2, 0.3).cue('whoosh', 0.3, 1.6));
AT(P, 9.2, p => p.expr('evil').vo('giggle', { n: 3 }));
AT(P, 9.7, p => p.expr('shock').look([1800, LANE - 300]));
AT(P, 10.1, p => p.expr('scared').vo('scream', { d: 0.4, pitch: 1.3 }));
AT(P, 10.65, p => p.face(1).look([1500, LANE - 400]));
AT(P, 11.4, p => p.look([1300, 500]).expr('shock'));
AT(P, 12.7, p => p.look([HX, CY]).expr('scared'));
AT(P, 13.8, p => p.expr('laugh').vo('giggle', { n: 4 }).look([HX, LANE - 80]));
AT(P, 15.0, p => p.expr('shock').look([HX, LANE - 300]));
AT(P, 16.25, p => p.vo('whoa', { pitch: 1.3 }));
AT(P, SELFBONK + 0.05, p => p.expr('laugh').vo('laugh', { n: 4 }));
AT(P, 18.9, p => p.face(-1).expr('tongue').cue('raspberry', 0.5, 1.3).look([760, LANE - 100]));
AT(P, 19.5, p => p.expr('evil'));
AT(P, WAIT, p => p.expr('confused').hands([[-0.55, 0.3], [-1.05, -0.9]], 0.12));
AT(P, LOOKDN - 0.1, p => p.hands([[-0.55, 0.3], [-1.1, 0.25]], 0.15).look([HX, CY]));
AT(P, 21.8, p => p.hands(HHOLD, 0.3).expr('happy'));
AT(P, MM2[0], p => p.expr('shock').look([HX, CY]));
AT(P, BREAK, p => p.expr('shock').vo('gasp'));
AT(P, 24.2, p => p.expr('laugh').vo('laugh', { n: 5 }));
AT(P, 25.6, p => p.expr('scared').look([1650, 1200]));
AT(P, 26.3, p => p.expr('shock').look([2000, LANE - 100]));
AT(P, 27.6, p => p.expr('laugh').vo('giggle', { n: 4 }));
AT(P, 28.6, p => p.face(1).look([BLOCKX, LANE - 120]).expr('evil'));
AT(P, 28.7, p => p.hands([[-0.55, 0.3], [0.9, 0.05]], 0.08).hands([[-0.55, 0.3], [0.6, 0.05]], 0.08, 0.12).hands([[-0.55, 0.3], [0.9, 0.05]], 0.08, 0.24).hands(HHOLD, 0.1, 0.36).cue('tap', 0.6, 1.5));
AT(P, SHATTER + 0.05, p => p.expr('shock'));
AT(P, OFFER, p => p.expr('happy').hands([[-0.55, 0.3], [1.1, -0.1]], 0.2));
AT(P, SIP2 - 0.1, p => p.expr('evil'));
AT(P, 31.4, p => p.expr('laugh').vo('laugh', { n: 5 }));
AT(P, CREAK2, p => p.expr('shock').look([H2X, CY]));
AT(P, 33.6, p => p.expr('laugh').vo('laugh', { n: 7 }));
AT(P, 35.0, p => p.expr('joy').vo('yay', { pitch: 1.2 }));
P.build();

// ------------------------------- Grim ----------------------------------------------------
const POP0 = [HX, LANE + 70];
function grimMode(t) { return t < BREAK ? 'normal' : t < 25.1 ? 'water' : t < SHATTER ? 'block' : t < BREAK2 ? 'free' : 'water2'; }
const G = track('grim', 1950, LANE, { expr: 'evil' }).face(-1);
G.at(MOUNT).path(POGOOFF + 0.2 - MOUNT, t => {
  if (t < CONT[0][0]) { const k = seg(t, MOUNT, CONT[0][0]); return { x: 1950, y: LANE - 150 * E.o(k), air: true }; }
  if (t < POGOOFF) { const s = pogoState(t); return { x: s.x, y: s.y + ipPogoPegs(s.comp), air: true, noLean: true }; }
  const k = seg(t, POGOOFF, POGOOFF + 0.2); return { x: HX, y: lerp(LANE - 90, LANE, k * k), air: k < 1 };
});
G.at(15.8).run(760, { d: 0.55 });
G.at(19.2).walkTo(HX, { d: 0.85 });
G.at(BREAK).path(T_END + 0.5 - BREAK, t => {
  if (t < 23.9) { const k = seg(t, BREAK, 23.9); return { x: HX, y: LANE + 260 * k * k, air: true }; }
  if (t < 24.5) return { x: HX, y: LANE + 260, air: true };
  if (t < POP[0]) { const k = seg(t, 24.5, 24.75); return { x: HX, y: lerp(LANE + 260, LANE + 70, E.back(k)) + 4 * Math.sin(t * 25), air: true }; }
  if (t < POP[1]) { const a = arc(t, POP[0], POP[1], POP0[0], POP0[1], 1950, LANE, 380); return { x: a.x, y: a.y, air: true, rot: -a.k * TAU }; }
  if (t < SLIDEB[1]) { const k = seg(t, SLIDEB[0], SLIDEB[1]); return { x: lerp(1950, BLOCKX, E.o(k)) - (t > SLIDEB[1] - 0.05 ? 6 : 0), y: LANE }; }
  if (t < BREAK2) return { x: BLOCKX + (t > SHATTER && t < BREAK2 ? 3 * Math.sin(t * 40) : 0), y: LANE, noLean: true };
  if (t < 33.6) { const k = seg(t, BREAK2, 33.6); return { x: BLOCKX, y: LANE + 260 * k * k, air: true }; }
  if (t < POPUP2) return { x: BLOCKX, y: LANE + 260, air: true };
  const k = seg(t, POPUP2, POPUP2 + 0.3); return { x: BLOCKX, y: lerp(LANE + 260, LANE + 80, E.back(k)) + 4 * Math.sin(t * 5), air: true };
});
// mallet angle while held
function malletRot(t) {
  if (t < MALLET + 0.4) return 0.15;
  if (t < 16.35) return 0.35 + 0.05 * Math.sin(t * 9);
  if (t < SWING) return lerp(0.35, -1.8, E.i2(seg(t, 16.35, SWING)));
  if (t < 16.62) return -1.8;
  if (t < SELFBONK) return lerp(-1.8, 0.45, E.o(seg(t, 16.62, SELFBONK)));
  if (t < 18.0) return 0.45 + 0.08 * Math.sin(t * 6);
  if (t < RAISE) return 0.2 + 0.05 * Math.sin(t * 5);
  if (t < BREAK) return 0.25 + 0.03 * Math.sin(t * 40) * seg(t, LOOKDN, LOOKDN + 0.2);
  return 0.25;
}
function grimHold(hp) {
  const t = NOW;
  if (t < 4.6) { ipPick(hp[1][0], hp[1][1], 1.2 + (TAPS.some(a => t > a - 0.12 && t < a) ? -0.5 : 0), 0.7); return; }
  for (const th of THROWS) if (t > th - 0.45 && t < th) { snowBall(hp[1][0], hp[1][1] - 10, 30, t * 3); return; }
  if (t > MALLET && t < BREAK + 0.2) { const k = E.back(seg(t, MALLET, MALLET + 0.3)); ipMallet((hp[0][0] + hp[1][0]) / 2, (hp[0][1] + hp[1][1]) / 2, malletRot(t), 0.7 * k); }
}
const HPOGO = [[-0.6, -0.45], [0.6, -0.45]], HUP = [[-0.25, -1.2], [0.25, -1.25]];
AT(G, 0, g => g.set({ hold: grimHold }).hands([[-0.6, 0.3], [-0.9, 0.5]], 0.01));
for (const a of TAPS) AT(G, a - 0.12, g => g.hands([[-0.6, 0.2], [-0.95, 0.2]], 0.06).hands([[-0.6, 0.3], [-0.9, 0.55]], 0.05, 0.12).cue('knock', 0.5, 1.7));
AT(G, 1.55, g => g.expr('evil').look([1250, LANE - 100]).vo('giggle', { n: 3, pitch: 0.9 }));
AT(G, 3.9, g => g.expr('angry').look([1030, CY]));
AT(G, 4.6, g => g.expr('evil').hands(null, 0.2).look([2100, LANE]));
for (const [i, th] of THROWS.entries()) AT(G, th - 0.45, g => g.hands([[-0.4, 0.3], [0.9, 0.4]], 0.12).look([SBX[i], CY]).hands([[-0.4, 0.3], [1.0, -1.1]], 0.15, 0.2).hands([[-0.4, 0.3], [-1.1, -0.3]], 0.08, 0.42).vo('strain', { d: 0.15, pitch: 1.1 }));
AT(G, 7.3, g => g.hands(null, 0.3).expr('laugh').vo('laugh', { n: 4 }));
AT(G, 8.3, g => g.expr('shock').look([1050, CY]));
AT(G, MM1[1], g => g.impact(0.2).expr('angry').vo('grr', { d: 0.4 }).set({ steam: 1 }));
AT(G, MOUNT - 0.05, g => g.set({ steam: undefined }).expr('evil').hands(HPOGO, 0.12));
AT(G, 10.2, g => g.expr('laugh').vo('laugh', { n: 6 }));
AT(G, 11.15, g => g.expr('excited').vo('whoa', { pitch: 0.9 }));
AT(G, 12.65, g => g.impact(0.4).expr('strain'));
AT(G, 12.9, g => g.expr('shock').look([HX, CY]));
AT(G, 13.4, g => g.expr('laugh').vo('laugh', { n: 3 }));
AT(G, POGOOFF + 0.05, g => g.expr('shock').hands([[-1.1, -0.9], [1.1, -0.9]], 0.06).vo('oof'));
AT(G, POGOOFF + 0.25, g => g.hands(null, 0.2).set({ dizzy: 1 }).expr('strain'));
AT(G, 14.5, g => g.set({ dizzy: undefined, steam: 1 }).expr('angry').vo('grr', { d: 0.5 }).look([560, LANE - 100]));
AT(G, MALLET, g => g.set({ steam: undefined }).hands([[-0.3, -0.9], [0.3, -0.95]], 0.2).expr('evil').vo('laugh', { n: 3 }));
AT(G, 16.35, g => g.hands([[-1.0, 0.1], [-0.65, 0.2]], 0.12).expr('determined').vo('strain', { d: 0.2 }));
AT(G, SWING, g => g.impact(0.25));
AT(G, 16.62, g => g.hands([[-0.25, -0.75], [0.25, -0.8]], 0.2));
AT(G, SELFBONK, g => g.impact(0.4).expr('strain').vo('oof'));
AT(G, 17.0, g => g.set({ dizzy: 1 }));
AT(G, 18.0, g => g.set({ dizzy: undefined }).expr('angry').look([1650, LANE - 100]).set({ steam: 1 }));
AT(G, 19.1, g => g.set({ steam: undefined }).hands(HUP, 0.25).expr('evil').vo('grr', { d: 0.6 }));
AT(G, RAISE, g => g.hands([[-0.2, -1.35], [0.2, -1.4]], 0.3).vo('laugh', { n: 4 }));
AT(G, WAIT + 0.1, g => g.expr('confused').look([1650, LANE - 150]));
AT(G, LOOKDN, g => g.look([HX, CY]).expr('shock'));
AT(G, 21.3, g => g.expr('scared').vo('uhoh', { pitch: 0.9 }));
AT(G, 22.4, g => g.expr('happy').look([1650, LANE - 150]));
AT(G, MM2[1], g => g.expr('shock').look([HX + 10, CY]));
AT(G, BREAK, g => g.vo('scream', { d: 0.4 }).hands([[-1.1, -1.0], [1.1, -1.0]], 0.06));
AT(G, 24.55, g => g.hands(null, 0.2).expr('scared').vo('gasp', { pitch: 0.8 }).set({ wet: 1 }));
AT(G, 25.1, g => g.expr('shock'));
AT(G, 28.6, g => g.look([1880, LANE - 120]).expr('sad'));
AT(G, ACHOO - 0.3, g => g.expr('strain'));
AT(G, ACHOO, g => g.vo('achoo').impact(0.3));
AT(G, SHATTER, g => g.expr('scared').hands([[-0.5, -0.2], [0.5, -0.2]], 0.15));
AT(G, OFFER + 0.3, g => g.expr('touched').hands([[-1.0, -0.3], [0.5, -0.2]], 0.2).look([1880, LANE - 120]));
AT(G, SIP2 + 0.1, g => g.expr('sad').hands([[-0.5, -0.2], [0.5, -0.2]], 0.2).vo('aww', { pitch: 0.8 }));
AT(G, 31.9, g => g.expr('angry').set({ steam: 1 }));
AT(G, CREAK2, g => g.set({ steam: undefined }).expr('shock').look([H2X, CY]));
AT(G, BREAK2, g => g.vo('scream', { d: 0.4, pitch: 1.1 }));
AT(G, POPUP2, g => g.expr('sad').vo('aww', { pitch: 0.7 }).look([1830, LANE - 150]));
G.build();
linkProps();

// ------------------------------- props: snowballs, marshmallows, block, snowman -----------
function snowballPos(i, t) {
  const th = THROWS[i], hit = HITS[i]; if (t < th || t > hit) return null;
  const g = evalChar('grim', th), h = handWorld('grim', th, 1, g); const a = arc(t, th, hit, h[0], h[1], SBX[i], CY - 20, 260); return { x: a.x, y: a.y, rot: t * 8 };
}
function mmPos(t, [t0, t1], from, to, h) { if (t < t0) return null; if (t < t1) { const a = arc(t, t0, t1, from[0], from[1], to[0], to[1], h); return { x: a.x, y: a.y, rot: a.k * 9 }; } return { x: to[0], y: to[1], rot: 0.3 }; }
let MMF = null;
function mugTop(t) { const p = evalChar('pip', t), h = handWorld('pip', t, 1, p); return [h[0] + 4, h[1] + 46 - 120 * 0.42]; }
function mm1(t) { if (t > 9.6) return null; const fr = mugTop(MM1[0]); const r = mmPos(t, MM1, fr, [1950 - 40, LANE - 110], 200); if (r && t > MM1[1]) { const a = arc(t, MM1[1], MM1[1] + 0.5, 1910, LANE - 110, 1840, CY, 60); return { x: a.x, y: a.y, rot: a.k * 6 }; } return r; }
function mm2(t) { if (t > BREAK) return null; const fr = mugTop(MM2[0]); return mmPos(t, MM2, fr, [HX + 10, CY - 8], 150); }
function blockState(t) {   // ice block around Grim: grows in the hole, flies, slides; o.a alpha, o.h height
  if (t < 25.1 || t > SHATTER + 0.02) return null;
  const g = evalChar('grim', t), h = 240 * E.back(seg(t, 25.1, 25.45));
  return { x: g.x, y: g.y + 8, w: 230, h, rot: g.rot || 0, crack: t > ACHOO ? seg(t, ACHOO, SHATTER) : 0 };
}
function snowHead(t) {   // the snowman's head: on the snowman, falling onto the block, on Grim, floating
  const sm = snowman.headPos ? null : null; const base = [SNX, LANE - 115 - 105 - 7 - 82 - 62 + 12];
  if (t < HEADF[0]) return { x: base[0] + (t > SLIDEB[1] ? 6 * Math.sin((t - SLIDEB[1]) * 40) : 0), y: base[1], rot: 0, on: true };
  const g = evalChar('grim', Math.min(t, BREAK2)), top = [g.x + 6, (t < SHATTER ? g.y + 8 - 240 : g.y - 2 * GR + 10) - 56];
  if (t < HEADF[1]) { const a = arc(t, HEADF[0], HEADF[1], base[0], base[1], BLOCKX + 6, LANE + 8 - 240 - 56, 120); return { x: a.x, y: a.y, rot: -a.k * 2.4 }; }
  if (t < SHATTER) return { x: top[0], y: top[1], rot: -2.4 + 0.05 * Math.sin(t * 6) };
  if (t < SHATTER + 0.3) { const k = seg(t, SHATTER, SHATTER + 0.3); return { x: top[0], y: lerp(LANE + 8 - 240 - 56, top[1], E.o(k)), rot: -2.4 + 0.3 * k }; }
  if (t < BREAK2) return { x: top[0], y: top[1] + 3 * Math.sin(t * 30), rot: -2.1 };
  return { x: H2X + 60 + 10 * Math.sin(t * 2), y: CY - 30 + 6 * Math.sin(t * 3), rot: -2.1 + 0.1 * Math.sin(t * 2), float: true };
}
function drawSnowHead(h) { X.save(); X.translate(h.x, h.y); X.rotate(h.rot); snowBall(0, 0, 62, 2.1); coal(-20, -12, 8); coal(20, -12, 8); for (let i = 0; i < 5; i++) coal(-24 + i * 12, 22 + Math.sin(i / 4 * Math.PI) * 8, 5); carrot(0, 2, 0.15, 0.8); X.restore(); }

// ------------------------------- camera ----------------------------------------------------
const tipX = t => { const [x0, , x1, , t0, t1] = LINES[0]; return lerp(x0, x1, E.o(seg(t, t0, t1))); };
const gF = r => t => { const g = evalChar('grim', t); return [[g.x, Math.min(g.y, LANE) - 80, r]]; };
const SHOT = shots([
  { t: 0, on: ['pip'], size: 0.24, follow: 0.75, at: [0.42, 0.6], push: 0.04 },
  { t: 1.35, on: ['pip', 'grim'], size: 'medium', ease: 1.0 },
  { t: 2.25, on: ['pip'], pts: () => [[1150, CY, 60]], size: 'close', ease: 1.0, at: [0.5, 0.6] },
  { t: 4.55, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 5.25, on: ['pip'], pts: () => [[950, CY - 150, 200]], size: 'medium', follow: 0.1 },
  { t: 7.5, on: ['pip'], pts: () => [[1050, CY, 80]], size: 'close', ease: 0.4, push: 0.08, at: [0.5, 0.6] },
  { t: 8.55, on: ['pip', 'grim'], size: 'medium', ease: 1.3 },
  { t: 9.35, on: ['grim'], size: 'medium', follow: 0.12, at: [0.5, 0.55] },
  { t: 11.15, pts: () => [[1350, 950, 300]], size: 0.15 },
  { t: 12.6, on: ['grim', 'pip'], pts: () => [[HX, CY, 300]], size: 'medium', at: [0.5, 0.6] },
  { t: 14.45, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 15.7, on: ['grim', 'pip'], pts: () => [[560, CY - 100, 100]], size: 'medium' },
  { t: SELFBONK - 0.1, on: ['grim'], size: 'close', at: [0.5, 0.62] },
  { t: LEAP - 0.1, on: ['pip', 'grim'], size: 'medium', ease: 0.7, follow: 0.35 },
  { t: 19.15, on: ['grim', 'pip'], pts: () => [[HX, CY, 80]], size: 'medium', ease: 0.8, follow: 0.2 },
  { t: LOOKDN, pts: () => [[HX, CY - 100, 220]], size: 'close', ease: 0.5, push: 0.1, at: [0.5, 0.6] },
  { t: 22.7, on: ['pip', 'grim'], size: 'medium', ease: 0.5 },
  { t: MM2[1] - 0.05, pts: () => [[HX, CY - 60, 120]], size: 'close', at: [0.5, 0.62] },
  { t: 24.3, pts: () => [[HX, LANE - 40, 150]], size: 'close', ease: 0.5, at: [0.5, 0.6] },
  { t: 25.5, on: ['pip'], pts: () => [[HX, LANE - 100, 100], [BLOCKX + 60, LANE - 100, 120]], size: 'medium' },
  { t: 27.3, on: ['pip'], pts: () => [[BLOCKX, LANE - 150, 120], [SNX, LANE - 300, 80]], size: 'medium', ease: 0.6 },
  { t: ACHOO - 0.2, pts: () => [[BLOCKX, LANE - 120, 160]], size: 'close', at: [0.5, 0.6] },
  { t: 30.0, on: ['pip', 'grim'], size: 'medium', ease: 0.6 },
  { t: CREAK2, pts: () => [[H2X, CY - 80, 150]], size: 'close', at: [0.5, 0.6] },
  { t: 34.0, on: ['pip'], pts: () => [[H2X, LANE - 60, 120]], size: 'medium', ease: 0.7, push: 0.05, at: [0.5, 0.58] },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- sound / music --------------------------------------------
cue(0.0, 'slide_up', 0.4, 1.3); for (let t = 0.25; t < 1.0; t += 0.18) cue(t, 'creak', 0.45, 1.3 + t * 0.2); cue(0.85, 'tink', 0.6, 1.6);
cue(1.0, 'bass_hit', 0.4, 1.2); camPunch(0.85, 0.08); addShake(0.85, 10, 0.3, 0); hitStop(0.85, 0.06); cue(0.0, 'whoosh', 0.6, 1.3); cue(0.86, 'crunch', 0.6, 1.3); cue(2.02, 'creak', 0.5, 1.1);
for (let t = 2.5; t < 3.7; t += 0.3) cue(t, 'creak', 0.35, 1.4); cue(2.4, 'sneak', 0.4, 1.2);
for (const [i, th] of THROWS.entries()) { cue(th, 'whoosh', 0.5, 1.2); cue(HITS[i], 'crunch', 0.7, 1.0); cue(HITS[i] + 0.03, 'creak', 0.6, 1.0 + 0.1 * i); addShake(HITS[i], 5, 0.2, Math.PI / 2); }
cue(7.6, 'creak', 0.8, 0.8); cue(8.0, 'creak', 0.6, 0.7); hitStop(HITS[2], 0.05);
cue(MM1[1], 'boing_small', 0.6, 1.8);
cue(MOUNT, 'spring_pop', 0.5, 1.0); for (const [tc] of CONT.slice(0, 4)) { cue(tc, 'boing_big', 0.55, 1.2); cue(tc + 0.02, 'creak', 0.5, 1.0); addShake(tc, 6, 0.2, Math.PI / 2); }
cue(11.2, 'whoosh_big', 0.5, 0.8); cue(12.5, 'whoosh', 0.6, 0.7);
cue(CONT[4][0], 'crash', 0.8, 0.8); cue(CONT[4][0] + 0.02, 'bass_hit', 0.8); hitStop(CONT[4][0], 0.1); camPunch(CONT[4][0], 0.08); addShake(CONT[4][0], 18, 0.5, Math.PI / 2);
impactFrame(CONT[4][0], HX, CY, { r: 140, col: '#9ad8ff' });
for (let t = 12.8; t < 13.5; t += 0.35) cue(t, 'creak', 0.6, 0.7 + (t - 12.8) * 0.1);
cue(POGOOFF, 'spring_pop', 0.8, 0.8); cue(POGOOFF + 0.2, 'thud', 0.7, 0.9); cue(14.5, 'steam', 0.5);
cue(MALLET, 'pop', 0.6, 0.8); cue(MALLET + 0.05, 'magic_rise', 0.4, 1.0); cue(16.35, 'whoosh_big', 0.6, 1.0);
cue(SWING, 'crash', 0.9, 1.0); cue(SWING + 0.02, 'creak', 0.7, 0.9); hitStop(SWING, 0.08); camPunch(SWING, 0.06); addShake(SWING, 14, 0.35, Math.PI / 2);
cue(SELFBONK, 'bonk', 1.0, 0.8); cue(SELFBONK + 0.03, 'boing_big', 0.6, 0.9); hitStop(SELFBONK, 0.07); cue(17.0, 'dizzy', 0.5);
cue(LEAP + 0.2, 'whoosh', 0.5, 1.4); cue(18.75, 'creak', 0.4, 1.4);
for (let t = 19.3; t < 20.05; t += 0.21) { cue(t, 'thud', 0.5, 0.8); cue(t + 0.03, 'creak', 0.5, 0.9 + (t - 19.3) * 0.2); }
cue(RAISE, 'slide_up', 0.5, 0.8);
for (let t = 21.0; t < 22.3; t += 0.3) cue(t, 'creak', 0.6 + 0.1 * (t - 21), 0.8 - 0.05 * (t - 21));
cue(22.45, 'tink', 0.3, 1.2); cue(MM2[0] + 0.05, 'pop', 0.4, 1.8); cue(MM2[1], 'tink', 0.7, 2.0);
cue(BREAK, 'crash', 1.0, 0.8); cue(BREAK + 0.02, 'crunch', 0.8, 0.8); hitStop(BREAK, 0.1); camPunch(BREAK, 0.08); addShake(BREAK, 16, 0.45, Math.PI / 2);
cue(23.9, 'splash_small', 0.9, 0.8); cue(23.92, 'gush', 0.7, 0.9); cue(24.2, 'bloop', 0.5, 0.7); cue(24.35, 'bloop', 0.5, 0.9);
cue(24.55, 'splash_small', 0.6, 1.2); cue(25.1, 'crunch', 0.6, 1.4); cue(25.15, 'glitter', 0.5, 0.8); cue(25.2, 'tink', 0.5, 1.5);
cue(POP[0], 'spring_pop', 0.7, 0.8); cue(POP[0] + 0.02, 'splash_small', 0.6, 1.0); cue(POP[0] + 0.1, 'whoosh_big', 0.6, 1.0); cue(POP[1], 'thud', 0.8, 0.9); addShake(POP[1], 8, 0.25, Math.PI / 2);
cue(SLIDEB[0] + 0.05, 'scrape', 0.5, 1.4); cue(SLIDEB[1], 'bonk', 0.9, 0.9); cue(HEADF[1], 'crunch', 0.7, 1.2); cue(HEADF[1] + 0.02, 'boing_small', 0.5, 1.0);
cue(ACHOO + 0.08, 'crunch', 0.8, 1.1); cue(SHATTER, 'crash', 0.8, 1.4); hitStop(SHATTER, 0.06); camPunch(SHATTER, 0.05);
cue(SIP2 + 0.25, 'bloop', 0.4, 1.4); cue(CREAK2, 'creak', 0.8, 1.0); cue(CREAK2 + 0.3, 'creak', 0.7, 0.9);
cue(BREAK2, 'crash', 0.8, 1.0); hitStop(BREAK2, 0.06); cue(33.6, 'splash_small', 0.9, 0.9); cue(POPUP2, 'splash_small', 0.5, 1.3); cue(POPUP2 + 0.3, 'bloop', 0.5, 1.0);
cue(35.4, 'cheer_chime', 0.6, 1.2);
const MUSIC = [
  { t0: 0, t1: 1.3, style: 'tension' }, { t0: 1.35, t1: 4.0, style: 'sneaky' }, { t0: 4.1, t1: 4.55, style: 'sweet' },
  { t0: 4.6, t1: 8.5, style: 'chase' }, { t0: 8.55, t1: 9.3, style: 'sneaky' }, { t0: 9.35, t1: 12.6, style: 'frantic' },
  { t0: 13.4, t1: 15.2, style: 'happy' }, { t0: 15.3, t1: 18.8, style: 'chase' }, { t0: 18.9, t1: 20.9, style: 'build' },
  { t0: 21.0, t1: 23.55, style: 'tension' }, { t0: BREAK + 0.3, t1: 25.5, style: 'frantic' }, { t0: 25.6, t1: 29.3, style: 'happy' },
  { t0: 29.4, t1: CREAK2 - 0.05, style: 'sweet' }, { t0: BREAK2 + 0.2, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [
  { check: 'floating', who: 'grim', t0: MOUNT, t1: POGOOFF + 0.3 }, { check: 'floating', who: 'grim', t0: BREAK, t1: T_END },
  { check: 'sunk', who: 'grim', t0: BREAK, t1: T_END }, { check: 'cropped', who: 'grim', t0: BREAK, t1: T_END },
] };

// ------------------------------- drawing ----------------------------------------------------
function drawGrimClipped(t, g, waterY) { X.save(); X.beginPath(); X.rect(-5000, -5000, 12000, 5000 + waterY); X.clip(); drawActor('grim', t, g); X.restore(); }
function drawScene(t) {
  NOW = t; const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#2a1468'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  ipBack(t, c); ipFloor(c, t);
  drawCracks(t); drawSag(t);
  if (t > BREAK) { const k = E.back(seg(t, BREAK, BREAK + 0.2)); ipHole(HX, CY, HOLE_R * k, 'back', t); }
  if (t > BREAK2) { const k = E.back(seg(t, BREAK2, BREAK2 + 0.2)); ipHole(H2X, CY, H2R * k, 'back', t); }
  ipBank(c, t);
  // snowman (head separate once it falls)
  const sh = snowHead(t);
  snowman(SNX, LANE, t, { scarf: true, wob: t > SLIDEB[1] && t < SLIDEB[1] + 0.5 ? 6 : 1 }); if (sh.on) drawSnowHead(sh);
  if (t > 1.0 && t < 4.6) { snowBall(2120, LANE - 30, 34, 0.3); snowBall(2180, LANE - 26, 28, 1.1); snowBall(2150, LANE - 70, 26, 2); }
  else if (t >= 4.6 && t < 7.0) { const n = 3 - THROWS.filter(th => t > th - 0.45).length; for (let i = 0; i < n; i++) snowBall(2120 + i * 50, LANE - 30, 30, i); }
  const p = evalChar('pip', t), g = evalChar('grim', t), mode = grimMode(t);
  // pogo (behind Grim) or flying away
  if (t > MOUNT - 0.2 && t < POGOOFF) { const s = t < CONT[0][0] ? { x: 1950, y: LANE, comp: 0 } : pogoState(t); ipPogo(s.x, s.y, s.comp); }
  if (t >= POGOOFF && t < POGOOFF + 0.8) { const f = pogoFly(t); ipPogo(f.x, f.y, 0, f.rot); }
  // Grim
  if (mode === 'normal' || mode === 'free') drawActor('grim', t, g);
  else if (mode === 'water') { drawGrimClipped(t, g, CY + 2); }
  else if (mode === 'block') { const b = blockState(t), inHole = t < POP[0]; if (inHole) drawGrimClipped(t, g, CY + 2); else drawActor('grim', t, g); }
  else drawGrimClipped(t, g, CY + 2);
  if (mode === 'free') { const top = g.y - 2 * GR; ipIcicles(g.x, g.y - GR * 0.35, 120, 5, 0.9); }
  if (t > BREAK && t < 25.6) ipHole(HX, CY, HOLE_R * E.back(seg(t, BREAK, BREAK + 0.2)), 'front', t);
  if (t > BREAK2) ipHole(H2X, CY, H2R * E.back(seg(t, BREAK2, BREAK2 + 0.2)), 'front', t);
  if (t > 25.6 && t < T_END) ipHole(HX, CY, HOLE_R, 'front', t);
  const b = blockState(t);
  if (b) { X.save(); if (t < POP[0]) { X.beginPath(); X.rect(-5000, -5000, 12000, 5000 + CY + 2); X.clip(); } X.translate(b.x, b.y); X.rotate(b.rot); ipIceBlock(0, 0, b.w, b.h, { crack: b.crack }); X.restore(); }
  if (!sh.on) drawSnowHead(sh);
  // Pip
  drawActor('pip', t, p);
  // flying things
  for (let i = 0; i < 3; i++) { const s = snowballPos(i, t); if (s) snowBall(s.x, s.y, 30, s.rot); snowBurst(SBX[i], CY - 10, HITS[i], t, 14, 650, 20 + i, 1); }
  { const m = mm1(t); if (m) ipMarsh(m.x, m.y, 1, m.rot); const m2 = mm2(t); if (m2) ipMarsh(m2.x, m2.y, 1.1, m2.rot); }
  if (t < 1.0) { const k = E.o(seg(t, 0.15, 0.85)), x = lerp(1900, 1300, k); for (let i = 0; i < 4; i++) ipShards(x + i * 40, CY - 6, 0.15 + i * 0.15, t, 5, 50 + i, 380, 0.5); }
  ipShards(HX, CY - 10, BREAK, t, 16, 3, 800, 1.1); ipShards(HX, CY - 60, SWING, t, 8, 5, 500, 0.8); ipShards(BLOCKX, LANE - 120, SHATTER, t, 16, 7, 700, 1.0); ipShards(H2X, CY - 10, BREAK2, t, 10, 9, 600, 0.9);
  ipSplash(HX, CY, 23.9, t, 1.2); ipSplash(HX, CY, POP[0], t, 0.9); ipSplash(H2X, CY, 33.6, t, 1.0);
  snowBurst(CONT[4][1], CY - 10, CONT[4][0], t, 18, 800, 31, 1.2);
  for (const [tc, x] of CONT.slice(1, 4)) snowBurst(x, CY - 6, tc, t, 6, 400, 40 + x, 0.7);
  if (t > 24.0 && t < 24.6) for (let i = 0; i < 5; i++) { const k = ((t - 24.0) * 1.8 + i / 5) % 1; withAlpha(1 - k, () => circ(HX - 30 + i * 15, CY - k * 60, 8 + 6 * k, '#bfe8ff', 3, '#4a8ac8')); }
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && e.y >= LANE - 2 && e.y <= LANE + 2) dust(e.x, LANE, e.t, t, 5, 46);
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.14);
  if (t > BREAK && t < BREAK + 0.08) flash(0.35 * (1 - (t - BREAK) / 0.08), '210,240,255');
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2) }));
window.ready = true;
