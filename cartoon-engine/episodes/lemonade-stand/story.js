'use strict';
// ===========================================================================
//  Episode 13 — LEMONADE STAND. Pip runs a lemonade stand on a sunny street with a queue of chick customers.
//  Grim's juice machine next door has none. While Pip ducks under the counter for lemons, Grim swaps Pip's
//  sugar jar for a salt shaker and sweetens his own tank. Pip's salty lemonade makes a chick spit; the queue
//  hops to Grim. Pip tops it with a sparkler super-glass; Grim pulls a lever → his machine grows into the MEGA
//  machine (party lights, cups for everyone), then he greedily cranks it to the red: the safety valve blasts
//  him with lemonade. Pip bounces on drenched Grim and sells the squirts as "Grim-ade". Thirsty Grim chugs
//  Pip's salty pitcher (his own salt) → spit-take; the broken valve gives him one last blast.
//  Look: 2D characters on a 2.5D street (parallax rooftops, perspective sidewalk), the redressed-room set look.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;
const T_END = 40.4; window.T_TOTAL = T_END;
const LANE = LM.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0;

// ------------------------------- places / beats --------------------------------
const PX = 660, PY = 1500, PDUCK = LANE, DUCKX = 720, PJAR = 800;           // Pip behind the counter (on a step), ducking, by the jar
const PIT = { x: 770, y: STAND.top, s: 0.68 }, CUPX = 845, JARX = 895, COINJ = 612;
const GX = 1930, MX = MACH.x, GEND = 2160, GTOP = LANE - 2 * GR, PEND = 2420, GFIN = 2590;
const QP = [1060, 1165, 1270, 1375], QG = [1555, 1450, 1345, 1240], SERVE = 905;
const SQ0 = 0.15, POUR0 = 1.0, POUR1 = 1.6, TAKE1 = 1.85, SIP1 = 1.95, LOVE1 = 2.5, COIN1 = [2.65, 3.1];
const DUCK0 = 5.15, POP = 7.75, SWAP = 7.35, LDROP = [8.2, 8.3], SALT0 = 9.0, SHAKE = [9.2, 9.75], SALT1 = 9.98;
const CUP2 = 10.2, POUR2 = [10.7, 11.25], TAKE2 = 11.4, SIP2 = 11.5, SOUR = 12.0, SPIT = 12.35, RUN = 12.75;
const TASTE = [13.15, 14.25], GSERVE = 14.6, GSIP = 15.2, GLOVE = 15.65, GCOIN = [15.75, 16.15];
const REAL = 16.3, MOCK = 17.4, JARTOSS = [18.0, 18.45];
const DLX0 = 19.1, DLXPOP = 19.55, DLXDOWN = 22.0, LEVER0 = 20.9, MEGA = [21.0, 21.9], CUPPOP = 22.0;
const PULLS = [23.0, 23.6, 24.2], RED = 24.4, FLEE = 24.6, BLAST = 25.2, BURST = 25.5, SLICE1 = 26.4, JETEND = 26.6;
const LAUGH = 26.8, GRABP = 27.95, OVER = 28.1, BOUNCE = [30.7, 31.2, 31.7], PCOIN = 32.0, OFF = 32.95;
const OFFER = 33.8, GTAKE = 34.1, CHUG = [34.3, 35.0], PUFF = 35.1, SPITG = 35.4, GREAL = 36.3, PDROP = 37.0;
const LAST = 37.6, SLICE2 = 38.8;

// ------------------------------- held-prop drawers ----------------------------------
const lemonsHold = hp => { const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2; if (NOW < LDROP[0]) lmLemon(x - 24, y - 12, 20, 0.3); if (NOW < LDROP[1]) { lmLemon(x + 22, y - 14, 20, -0.4); lmLemon(x, y - 34, 20, 0.1); } };
const lemonHook = hp => { const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2, sq = Math.max(0, Math.sin(seg(NOW, SQ0, SQ0 + 0.45) * TAU)) * 0.9; lmLemon(x, y - 6, 28, 0.2, sq); };
const saltHold = i => hp => { const [x, y] = hp[i]; lmSalt(x, y + 20, 0.8, NOW > SHAKE[0] - 0.1 && NOW < SHAKE[1] + 0.05 ? Math.PI * 0.85 + Math.sin(NOW * 40) * 0.25 : 0); };
const sugarHold = i => hp => { const [x, y] = hp[i]; lmSugar(x, y + 26, 0.75, NOW > MOCK && NOW < JARTOSS[0] ? Math.sin(NOW * 22) * 0.3 : 0); };
const deluxeHold = hp => { const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2; lsDeluxe(x, y + 6, NOW, 1); };
// Pip carries the pitcher by its handle (handle at the hand, the jug in front)
function pitcherAtHand(hx, hy, f, level, rot = 0) { X.save(); X.translate(hx, hy); X.scale(f, 1); X.rotate(-f * 0 + rot); X.translate(66, 42); X.scale(-1, 1); lmPitcher(0, 0, level, 0, PIT.s); X.restore(); }
const pitchHoldP = hp => { const i = NOW < PFLIP ? 1 : 0, f = i ? 1 : -1; pitcherAtHand(hp[i][0], hp[i][1], f, pitLevel(NOW)); };
const pitchHoldG = hp => { const chug = seg(NOW, CHUG[0] - 0.05, CHUG[0] + 0.2) * (1 - seg(NOW, CHUG[1], CHUG[1] + 0.2)); pitcherAtHand(hp[1][0], hp[1][1], 1, pitLevel(NOW), -0.9 * chug); };

// the super glass: tall glass, umbrella, fruit, sparkler (on = sparks)
function lsDeluxe(x, y, t, on = 1, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  poly([-44, -170, 44, -170, 30, 0, -30, 0], 'rgba(225,248,255,.55)', 6);
  X.save(); X.beginPath(); X.moveTo(-44, -170); X.lineTo(44, -170); X.lineTo(30, 0); X.lineTo(-30, 0); X.closePath(); X.clip();
  X.fillStyle = lgrad(0, -150, 0, 0, ['#fff27a', '#ffb81a']); X.fillRect(-50, -150, 100, 150);
  for (let i = 0; i < 6; i++) circ(-24 + (i * 19) % 48, -20 - ((t * 60 + i * 30) % 120), 5, 'rgba(255,255,255,.7)', 0); X.restore();
  poly([-44, -170, 44, -170, 30, 0, -30, 0], null, 6);
  lmSlice(-38, -160, 26, 0.3); circ(30, -178, 16, '#ff3a4a', 5); line(30, -192, 40, -214, '#3a8a2a', 4);
  X.save(); X.translate(-6, -170); X.rotate(-0.35); line(0, 0, 0, -120, OL, 6); X.beginPath(); X.moveTo(-70, -110); X.quadraticCurveTo(0, -170, 70, -110); X.closePath(); sty('#ff5aa0', 5); X.fill(); X.stroke();
  for (const d of [-35, 0, 35]) line(0, -142, d * 2, -110, '#ffffff', 4); X.restore();
  if (on > 0) { X.save(); X.translate(14, -170); line(0, 0, 18, -110, '#9a9a9a', 6); const sx = 18, sy = -110;
    for (let i = 0; i < 14; i++) { const a = hash(i + Math.floor(t * 20)) * TAU, r = 20 + 60 * hash(i * 7 + Math.floor(t * 20)); line(sx, sy, sx + Math.cos(a) * r, sy + Math.sin(a) * r, i % 2 ? '#fff6a0' : '#ffb040', 3); }
    circ(sx, sy, 10, '#ffffff', 0); X.restore(); }
  X.restore();
}

// ------------------------------- Grim -------------------------------------------
const G = track('grim', GX, LANE, { expr: 'bored' }).face(-1).look([QP[0], LANE - 60]);
G.hands([[0.35, 0.12], [-0.35, 0.18]], 0.01);                                     // arms crossed, no customers
for (let t = 3.55; t < 4.6; t += 0.26) { G.impact(0.06, t - G.t); cue(t, 'tap', 0.35, 0.9); }
G.at(4.2).expr('angry').vo('hmph', { pitch: 0.95 });
G.at(4.6).expr('evil').look([JARX, STAND.top - 40]).vo('giggle', { dt: 0.1 });
G.at(4.85).hands([[-0.9, -0.5], [-0.35, 0.18]], 0.12).set({ hold: saltHold(0) }).cue('pop', 0.5, 1.2);
G.at(5.1).hands([[-0.95, -0.42], [-0.55, -0.62]], 0.25).walkTo(975, { sfx: 'tiptoe', gain: 0.25, d: 1.75 });
G.at(6.9).face(1).look([QP[0], LANE - 60]).hands([[-0.95, -0.42], [0.22, 0.28]], 0.15).expr('happy').cue('sniff', 0.2, 1.6);
G.at(7.2).face(-1).look([JARX, STAND.top - 40]).expr('evil').hands([[-1.0, -0.58], [-0.55, -0.62]], 0.12);
G.at(SWAP).set({ hold: sugarHold(0) }).impact(0.08);
G.at(7.45).hands([[-0.95, -0.42], [-0.55, -0.62]], 0.15).vo('giggle', { dt: 0.02, pitch: 1.05 });
G.at(7.5).walkTo(GX, { sfx: 'tiptoe', gain: 0.25, d: 1.6, face: false });
G.at(9.15).look([MX, 1180]).hands([[-0.75, -1.35], [-0.55, -0.62]], 0.18);
G.at(9.35).hands([[-0.35, -1.55], [-0.55, -0.62]], 0.08).cue('whoosh', 0.4, 1.4).hands([[-0.75, -1.2], [-0.55, -0.62]], 0.2, 0.12);
G.at(10.1).hands([[0.35, 0.12], [-0.35, 0.18]], 0.25).expr('joy').look([QP[0], LANE - 60]).wait(0.2).vo('hum', { pitch: 0.85 });
G.at(12.45).expr('shock').at(12.75).expr('excited').vo('giggle', { dt: 0.2 });
for (let t = 12.9; t < 13.8; t += 0.22) G.at(t).hands([[-0.3, 0.05], [0.3, 0.18]], 0.1).hands([[-0.3, 0.18], [0.3, 0.05]], 0.1, 0.11);
G.at(13.9).hands([[0.35, 0.12], [-0.35, 0.18]], 0.2).expr('evil');
G.at(15.8).expr('laugh').vo('laugh', { n: 4 }).at(16.6).expr('joy');
G.at(MOCK - 0.1).expr('tongue').look([PX, PY - 100]).hands([[-0.75, -1.35], [-0.35, 0.18]], 0.15).vo('giggle', { dt: 0.15, pitch: 1.1 });
for (let t = MOCK + 0.05; t < JARTOSS[0] - 0.1; t += 0.14) G.at(t).hands([[-0.6, -1.4], [-0.35, 0.18]], 0.06).hands([[-0.85, -1.3], [-0.35, 0.18]], 0.06, 0.07);
G.at(JARTOSS[0] - 0.08).hands([[0.5, -1.5], [-0.35, 0.18]], 0.1).cue('whoosh', 0.4, 1.2).at(JARTOSS[0]).set({ hold: undefined });
G.at(18.3).hands(null, 0.25).expr('joy');
G.at(19.95).expr('shock').look([PX, PY - 200]).vo('gasp');
G.at(20.35).expr('angry').vo('grr', { dt: 0.05 });
G.at(20.6).hands([[-0.85, -1.0], [-0.55, 0.1]], 0.2);
G.at(LEVER0).hands([[-0.95, 0.25], [-0.55, 0.1]], 0.12).cue('click', 0.9, 0.8).cue('button', 0.6, 0.8);
G.at(21.1).hands(null, 0.25).expr('excited').look([MX, 1050]);
G.at(21.9).expr('laugh').vo('laugh', { n: 5 });
for (let t = 22.6; t < 22.85; t += 0.2) G.set({ rot: 0.08 * Math.sin(t * 20) }, t);
G.at(22.8).expr('evil').hands([[-0.85, -1.0], [-0.55, 0.1]], 0.15).set({ rot: undefined });
for (const [i, tp] of PULLS.entries()) { G.at(tp - 0.12).hands([[-0.85, -1.0], [-0.55, 0.1]], 0.1).at(tp).hands([[-0.95, 0.25], [-0.55, 0.1]], 0.1).cue('click', 0.8, 0.85 + 0.1 * i).impact(0.08); if (i === 1) G.expr('excited', 0.05); if (i === 2) G.expr('laugh', 0.05).vo('giggle', { dt: 0.1 }); }
G.at(24.35).hands(null, 0.2);
G.at(RED).expr('shock').look([lmValve(MX, LANE, { mega: 1 })[0], LANE - 75]).vo('gasp');
for (let t = RED + 0.15; t < BLAST - 0.05; t += 0.08) G.set({ rot: (Math.round(t / 0.08) % 2 ? 1 : -1) * 0.04 }, t);
G.at(24.85).expr('scared').hands([[-1.15, -0.55], [1.15, -0.55]], 0.12);
G.at(BLAST).set({ rot: undefined }).impact(0.35).expr('shock').hands([[-1.2, -0.85], [1.2, -0.85]], 0.08).slide(GEND, { backwards: true, d: 0.7, lean: 0.35 });
G.at(26.0).expr('strain').hands(null, 0.4).vo('oof', { pitch: 0.85 });
G.at(27.2).expr('angry').look([PX, PY - 100]);
G.at(29.4).look([1900, LANE - 300]).expr('confused');
G.at(30.49).impact(0.4).expr('shock').vo('oof', { pitch: 0.9 }).look([GEND, GTOP - 160]);
for (const tb of BOUNCE) G.at(tb).impact(0.38).expr('strain', 0).set({ sx: 1.12, sy: 0.86 }, tb).set({ sx: undefined, sy: undefined }, tb + 0.22);
G.at(32.0).expr('angry').vo('grr', { d: 0.5 });
G.at(33.3).face(1).look([PEND, PY - 120]);
G.at(33.85).expr('strain').vo('huh', { pitch: 0.85 });
G.at(GTAKE - 0.15).hands([[-1.12, 0.32], [1.0, -0.1]], 0.12).at(GTAKE).set({ hold: pitchHoldG }).cue('tap', 0.4);
G.at(CHUG[0] - 0.05).hands([[-1.12, 0.32], [0.62, -0.55]], 0.2).expr('joy', 0.1);
G.at(PUFF).expr('shock').set({ sx: 1.15, sy: 0.9 }).impact(0.1);
G.at(SPITG).expr('bite').set({ sx: undefined, sy: undefined }).impact(-0.25).hands([[-1.12, 0.32], [1.0, 0.05]], 0.2);
G.at(35.9).expr('confused').look([GEND + 90, LANE - 100]);
G.at(GREAL).expr('shock').vo('gasp', { pitch: 0.9 }).look([PEND, PY - 120]);
G.at(36.8).expr('angry').set({ steam: 1 }).vo('grr', { d: 0.6 });
G.at(PDROP).hands(null, 0.2).set({ hold: undefined });
G.at(LAST).impact(0.3).expr('shock').set({ steam: undefined }).hands([[-1.2, -0.9], [1.2, -0.9]], 0.08).slide(GFIN, { d: 0.7, lean: 0.4 });
G.at(38.35).set({ dizzy: 1 }).expr('sad').hands(null, 0.3);
G.build();

// ------------------------------- Pip --------------------------------------------
const POURH = [[0.4, 0.42], [1.15, 0.15]], POURUP = [[0.4, 0.15], [1.15, -0.12]];
const P = track('pip', PX, PY, { lane: LANE, expr: 'happy' }).face(1).look([PIT.x + 10, 1300]);
P.hands([[0.8, -0.95], [1.45, -1.0]], 0.01).set({ hold: lemonHook });
P.at(SQ0).expr('strain', 0.02).hands([[0.98, -0.95], [1.28, -1.0]], 0.12).hands([[0.8, -0.95], [1.45, -1.0]], 0.12, 0.22).hands([[0.98, -0.95], [1.28, -1.0]], 0.1, 0.36);
P.at(0.62).expr('joy').set({ hold: undefined }).hands([[0.1, -1.4], [1.3, -0.9]], 0.08);
P.at(0.8).hands(POURH, 0.18).look([CUPX, STAND.top - 40]).expr('happy');
P.at(POUR0).hands(POURUP, 0.2).at(POUR1 - 0.22).hands(POURH, 0.2).at(POUR1 + 0.1).hands(null, 0.25);
P.at(1.75).look([SERVE, LANE - 80]).at(LOVE1).expr('joy').wait(0.15).vo('hum', { pitch: 1.1 });
P.at(3.3).expr('happy').look([QP[1], LANE - 60]);
P.at(5.0).look([PX + 40, 1700]).expr('neutral');
P.at(DUCK0).path(POP + 0.25 - DUCK0, t => {
  const k1 = seg(t, DUCK0, DUCK0 + 0.28), k2 = seg(t, POP, POP + 0.25); let y = lerp(PY, PDUCK, E.i2(k1)), sq = 0.25 * E.o(k1) * (1 - E.o(k2));
  if (t > DUCK0 + 0.28 && t < POP) y -= Math.abs(Math.sin((t - DUCK0) * 7.5)) * 12;
  y = lerp(y, PY, E.o(k2)); return { x: lerp(lerp(PX, DUCKX, E.io(k1)), PX, E.io(k2)), y, sy: 1 - sq, sx: 1 + sq * 0.3, air: k2 > 0 && k2 < 1 };
});
P.set({ hold: lemonsHold }, POP - 0.02).hands([[0.55, -0.95], [1.25, -0.95]], 0.1).expr('excited').vo('yay', { dt: 0.05 });
P.at(LDROP[0] - 0.12).hands([[0.6, -0.85], [1.2, -0.85]], 0.1).at(LDROP[1] + 0.12).set({ hold: undefined }).hands(null, 0.2).expr('happy');
P.at(8.5).hopTo(PJAR, { y: PY, n: 1, h: 40, d: 0.3, antic: false }).face(1).look([JARX, STAND.top - 40]);
P.at(8.85).hands(P.handPose(1, 0.9, 0.47), 0.15).at(SALT0).set({ hold: saltHold(1) }).cue('tap', 0.4);
P.at(SALT0 + 0.08).hands([[-1.12, 0.32], [-0.55, -1.2]], 0.15).look([PIT.x, PIT.y - 110]);
for (let t = SHAKE[0]; t < SHAKE[1]; t += 0.11) P.at(t).hands([[-1.12, 0.32], [-0.52, -1.28]], 0.05).hands([[-1.12, 0.32], [-0.58, -1.12]], 0.05, 0.055);
P.at(9.85).hands(P.handPose(1, 0.9, 0.47), 0.13).at(SALT1).set({ hold: undefined }).cue('tap', 0.4, 0.9);
P.at(10.1).hands(null, 0.2).hopTo(PX, { y: PY, n: 1, h: 40, d: 0.3, antic: false }).face(1).look([CUPX, STAND.top - 40]);
P.at(10.55).hands(POURH, 0.15).at(POUR2[0]).hands(POURUP, 0.2).at(POUR2[1] - 0.22).hands(POURH, 0.2).at(POUR2[1] + 0.1).hands(null, 0.25);
P.at(11.45).look([SERVE, LANE - 80]).expr('happy');
P.at(SPIT + 0.05).expr('shock').set({ wet: 1 }).vo('gasp', { pitch: 1.15 });
P.at(12.9).expr('confused').look([1300, LANE - 60]).set({ wet: undefined });
P.at(13.0).hands(POURH, 0.15).look([PIT.x, PIT.y - 100]);
P.at(TASTE[0]).hands([[0.1, -0.5], [0.8, -0.35]], 0.25).expr('bite', 0.15);
P.at(13.65).expr('strain').set({ sx: 1.08, sy: 0.92 });
for (let t = 13.7; t < 14.15; t += 0.08) P.set({ rot: (Math.round(t / 0.08) % 2 ? 1 : -1) * 0.06 }, t);
P.at(TASTE[1] - 0.1).set({ rot: undefined, sx: undefined, sy: undefined }).hands(POURH, 0.2).at(14.4).hands(null, 0.25).expr('confused').look([1300, LANE - 100]);
P.at(REAL).hopTo(PJAR, { y: PY, n: 1, h: 40, d: 0.3, antic: false }).face(1).look([JARX, STAND.top - 40]);
P.at(16.62).hands(P.handPose(1, 0.9, 0.47), 0.15).at(16.8).set({ hold: saltHold(1) }).cue('tap', 0.4);
P.at(16.85).hands(P.handPose(1, 0.6, -0.55), 0.2).look([PJAR + 60, PY - 160]).expr('confused');
P.at(17.1).expr('shock').vo('gasp');
P.at(17.3).look([GX, LANE - 120]);
P.at(18.05).expr('angry').set({ steam: 1 }).vo('grr', { pitch: 1.2 });
P.at(18.5).set({ steam: undefined }).hands(P.handPose(1, 0.9, 0.47), 0.15).at(18.62).set({ hold: undefined }).cue('tap', 0.4, 0.9);
P.at(18.75).hands(null, 0.2).hopTo(PX, { y: PY, n: 1, h: 40, d: 0.3, antic: false }).face(1);
P.at(DLX0).expr('determined').path(DLXPOP + 0.25 - DLX0, t => {
  const k1 = seg(t, DLX0, DLX0 + 0.22), k2 = seg(t, DLXPOP, DLXPOP + 0.25); let y = lerp(PY, PDUCK, E.i2(k1)), sq = 0.25 * E.o(k1) * (1 - E.o(k2));
  if (t > DLX0 + 0.22 && t < DLXPOP) y -= Math.abs(Math.sin((t - DLX0) * 9)) * 12;
  y = lerp(y, PY - 20, E.back(k2)); return { x: lerp(lerp(PX, DUCKX, E.io(k1)), PX, E.io(k2)), y, sy: 1 - sq, sx: 1 + sq * 0.3, air: k2 > 0 };
});
P.set({ hold: deluxeHold }, DLXPOP).hands([[-0.45, -1.4], [0.45, -1.4]], 0.12).expr('excited').look([QP[0], LANE - 120]).vo('yay', { dt: 0.25 });
P.at(20.4).path(0.3, t => ({ x: PX, y: lerp(PY - 20, PY, E.io(seg(t, 20.4, 20.7))) }));
P.at(20.95).expr('confused').look([GX, LANE - 200]);
P.at(21.55).expr('sad').wait(0.1).vo('aww', { pitch: 1.2 });
P.at(DLXDOWN - 0.3).hands([[0.55, 0.05], [1.2, 0.05]], 0.25).at(DLXDOWN).set({ hold: undefined }).cue('tap', 0.4).at(DLXDOWN + 0.1).hands(null, 0.25);
P.at(23.2).expr('bored');
P.at(24.6).expr('confused').look([MX, 1300]);
P.at(BLAST + 0.05).expr('shock').look([GEND, LANE - 100]);
P.at(LAUGH).expr('laugh').vo('laugh', { n: 5 }).set({ rot: 0.1 }).set({ rot: -0.06 }, 27.2).set({ rot: undefined }, 27.5);
P.at(27.6).expr('excited').look([PIT.x, PIT.y - 60]).hands(POURH, 0.2);
P.at(GRABP).set({ hold: pitchHoldP }).hands([[-1.12, 0.32], [0.95, -0.3]], 0.12);
P.at(OVER).jumpTo(1100, LANE, { h: 80 }).hands([[-1.12, 0.32], [0.95, -0.3]], 0.05);
P.hopTo(1700, { n: 3 });
P.jumpTo(GEND, GTOP, { h: 200, on: 'grim' });
const PB = P.t; P.at(PB).path(BOUNCE[2] - PB, t => {
  let y = GTOP, air = false; const lands = [PB, ...BOUNCE];
  for (let i = 1; i < lands.length; i++) if (t > lands[i - 1] + 0.05 && t < lands[i]) { const k = seg(t, lands[i - 1] + 0.05, lands[i]); y = GTOP - Math.sin(k * Math.PI) * 120; air = true; }
  return { x: GEND, y, air };
});
P.set({ on: 'grim' }).expr('joy');
for (const tb of BOUNCE) P.impact(0.15, tb - P.t);
P.at(31.9).expr('happy').look([1900, LANE - 80]);
P.at(OFF).jumpTo(PEND, LANE, { h: 160 }).face(-1).look([GEND, LANE - 140]);
P.at(OFFER).hands(P.handPose(0, 1.0, -0.1), 0.2).expr('happy');
P.at(GTAKE + 0.05).set({ hold: undefined }).hands(null, 0.25, 0.1);
P.at(35.6).expr('laugh').vo('giggle', { n: 7 });
P.at(36.4).expr('tongue');
P.at(LAST + 0.02).expr('shock').jumpTo(PEND, LANE, { h: 300, antic: false }).expr('laugh').vo('laugh', { n: 5 });
P.at(39.6).look([PEND, LANE - 600]).expr('joy').hopTo(PEND + 30, { n: 1, h: 60 });
P.build(); linkProps();
const PFLIP = (P.events.filter(e => e.type === 'land' && e.t > OFF)[0] || { t: OFF + 0.8 }).t;

// ------------------------------- pitcher ------------------------------------------
function pitLevel(t) { let v = 0.55 + 0.15 * seg(t, SQ0, 0.7) - 0.14 * seg(t, POUR0 + 0.15, POUR1 - 0.1) + 0.06 * seg(t, LDROP[0], LDROP[1] + 0.2) - 0.14 * seg(t, POUR2[0] + 0.15, POUR2[1] - 0.1) - 0.06 * seg(t, 13.3, 13.6); return v - 0.42 * seg(t, CHUG[0], CHUG[1]); }
function pitTable(t) { // on the table: lift + tilt while pouring, tasting tilts the rim toward Pip
  let lift = 0, rot = 0, dx = 0;
  for (const [a, b] of [[POUR0, POUR1], POUR2]) { const k = E.io(seg(t, a, a + 0.25)) * (1 - E.io(seg(t, b - 0.25, b))); lift += 25 * k; rot += -0.45 * k; }
  const k = E.io(seg(t, TASTE[0], TASTE[0] + 0.3)) * (1 - E.io(seg(t, TASTE[1] - 0.3, TASTE[1]))); lift += 60 * k; rot += 0.55 * k; dx -= 40 * k;
  return { x: PIT.x + dx, y: PIT.y - lift, rot };
}
function pitSpout(p) { const px = -70, py = -128, c = Math.cos(p.rot), s = Math.sin(p.rot); return [p.x - PIT.s * (px * c - py * s), p.y + PIT.s * (px * s + py * c)]; }
function drawPitcherTable(t) { const p = pitTable(t); X.save(); X.translate(p.x, p.y); X.scale(-1, 1); lmPitcher(0, 0, pitLevel(t), p.rot, PIT.s); X.restore(); }

// ------------------------------- chicks -------------------------------------------
const CCOL = ['#5ad1ff', '#ff7ab0', '#ffa64a', '#b48aff'];
const CK = CCOL.map((col, i) => ({ i, col, x: QP[i], mv: [], f: [[-99, -1]], ex: [[-99, 'neutral']], cup: [[-99, null]], sip: [], dance: [], shiver: [], slice: [[-99, false]] }));
const keyAt = (l, t) => { let v = l[0][1]; for (const [tk, vk] of l) { if (tk > t) break; v = vk; } return v; };
function cMove(c, t0, x1, d, o = {}) { const xa = c.x, n = o.n || Math.max(1, Math.round(Math.abs(x1 - xa) / 85)); c.mv.push({ t0, t1: t0 + d, xa, x1, n, h: o.h || 34 }); c.x = x1; if (o.face !== false) c.f.push([t0, Math.sign(x1 - xa) || 1]); if (o.end) c.f.push([t0 + d, o.end]); for (let k = 1; k <= n; k++) cue(t0 + d * k / n, 'tap', 0.12, 1.4 + 0.2 * hash(c.i + k)); }
const cEx = (c, t, e) => c.ex.push([t, e]), cCup = (c, t, v) => c.cup.push([t, v]), cFace = (c, t, f) => c.f.push([t, f]);
function chickState(c, t) {
  let x = QP[c.i], y = LANE, air = false;
  for (const m of c.mv) { if (t >= m.t1) x = m.x1; else if (t >= m.t0) { const k = seg(t, m.t0, m.t1); x = lerp(m.xa, m.x1, k); y = LANE - Math.abs(Math.sin(k * m.n * Math.PI)) * m.h; air = true; break; } else break; }
  let rot = 0, sy = 1 + 0.035 * Math.sin(t * 6.5 + c.i * 1.7), sx = 1 / Math.sqrt(sy);
  for (const [a, b] of c.dance) if (t > a && t < b) { y -= Math.abs(Math.sin((t - a) * 8 + c.i)) * 24; rot = 0.14 * Math.sin((t - a) * 8 + c.i); }
  for (const [a, b] of c.shiver) if (t > a && t < b) rot = 0.08 * Math.sin(t * 60);
  const sip = c.sip.some(([a, b]) => t > a && t < b);
  return { x, y, air, f: keyAt(c.f, t), ex: keyAt(c.ex, t), cup: keyAt(c.cup, t), sip, rot, sx, sy, slice: keyAt(c.slice, t) };
}
const cupAt = (c, t) => { const s = chickState(c, t); return [s.x + s.f * (CHICK.r * 0.85 + 10), s.y - CHICK.r + CHICK.r * 0.25 + 30]; };
const [C0, C1, C2, C3] = CK;
// hook: c0 buys the first cup and loves it, then joins the back of the queue
cMove(C0, 1.5, SERVE, 0.3, { n: 1, h: 50 }); cCup(C0, TAKE1, 1); C0.sip.push([SIP1, SIP1 + 0.5]); cCup(C0, SIP1 + 0.5, 0.15); cEx(C0, LOVE1, 'love'); cEx(C0, 3.3, 'happy');
cMove(C0, 3.05, QP[3], 0.9, { end: -1 }); cCup(C0, 3.4, null); cMove(C1, 3.2, QP[0], 0.35); cMove(C2, 3.3, QP[1], 0.35); cMove(C3, 3.4, QP[2], 0.35);
for (const c of [C1, C2, C3]) cFace(c, 3.9, -1);
cEx(C1, 6.95, 'shock'); cEx(C1, 7.3, 'neutral');
// salty cup: c1 spits, everyone hops over to Grim
cMove(C1, 11.1, SERVE, 0.3, { n: 1, h: 50 }); cCup(C1, TAKE2, 1); C1.sip.push([SIP2, SIP2 + 0.45]); cCup(C1, SIP2 + 0.45, 0.6); cEx(C1, SOUR, 'sour'); C1.shiver.push([SOUR, SPIT]); cCup(C1, SPIT, 0.1);
for (const c of [C0, C2, C3]) cEx(c, SPIT + 0.06, 'shock'); cEx(C1, SPIT + 0.4, 'shock');
cMove(C1, RUN, QG[0], 1.0, { end: 1 }); cMove(C2, RUN + 0.05, QG[1], 0.95, { end: 1 }); cMove(C3, RUN + 0.1, QG[2], 0.9, { end: 1 }); cMove(C0, RUN + 0.15, QG[3], 0.85, { end: 1 });
for (const c of CK) cEx(c, 13.9, 'neutral');
cCup(C1, GSERVE, 0.1); C1.fillA = [GSERVE, GSERVE + 0.5]; C1.sip.push([GSIP, GSIP + 0.4]); cCup(C1, GSIP + 0.4, 0.35); cEx(C1, GLOVE, 'love'); cEx(C1, 16.4, 'happy');
// the super glass pulls them toward Pip; the MEGA machine pulls them back (and gives everyone a cup)
for (const c of CK) cEx(c, 19.85, 'love');
cMove(C1, 20.2, 1320, 0.55, { end: -1 }); cMove(C2, 20.25, 1215, 0.55, { end: -1 }); cMove(C3, 20.3, 1110, 0.55, { end: -1 }); cMove(C0, 20.35, 1005, 0.55, { end: -1 });
for (const c of CK) { cEx(c, 21.05, 'shock'); cEx(c, 21.6, 'cheer'); }
cMove(C1, 21.2, QG[0], 0.65, { end: 1 }); cMove(C2, 21.25, QG[1], 0.65, { end: 1 }); cMove(C3, 21.3, QG[2], 0.65, { end: 1 }); cMove(C0, 21.35, QG[3], 0.65, { end: 1 });
const CUPFLY = [[C1, 22.0], [C2, 22.15], [C3, 22.3], [C0, 22.45]];
for (const [c, t0] of CUPFLY) cCup(c, t0 + 0.35, 0);
for (const c of CK) { c.dance.push([22.6, 24.3]); cEx(c, 24.45, 'shock'); }
cMove(C1, FLEE, 1300, 0.5, { end: 1 }); cMove(C2, FLEE + 0.05, 1190, 0.5, { end: 1 }); cMove(C3, FLEE + 0.1, 1080, 0.5, { end: 1 }); cMove(C0, FLEE + 0.15, 970, 0.5, { end: 1 });
for (const c of CK) cEx(c, 26.2, 'cheer');
// Grim-ade: they gather round drenched Grim with their cups
const SQ = { [C1.i]: [1980, 1], [C2.i]: [1830, 1], [C3.i]: [2340, -1], [C0.i]: [2490, -1] };
cMove(C1, 28.6, 1980, 0.8); cMove(C2, 28.7, 1830, 0.8); cMove(C3, 28.75, 2340, 1.0, { end: -1 }); cMove(C0, 28.8, 2490, 1.05, { end: -1 });
cFace(C1, 29.4, 1); cFace(C2, 29.5, 1);
for (const c of CK) cEx(c, 29.6, 'happy');
const SQUIRT = [[BOUNCE[0], [C1, C3]], [BOUNCE[1], [C2, C0]], [BOUNCE[2], [C1, C2, C3, C0]]];
const FILLS = {}; for (const [tb, cs] of SQUIRT) for (const c of cs) (FILLS[c.i] = FILLS[c.i] || []).push(tb);
for (const c of CK) { cEx(c, 31.9, 'love'); c.slice.push([31.85, true]); }
const PCOINS = [[C1, PCOIN], [C3, PCOIN + 0.1], [C2, PCOIN + 0.2], [C0, PCOIN + 0.3]];
cMove(C1, 32.9, 1650, 0.55, { end: 1 }); cMove(C2, 32.95, 1540, 0.55, { end: 1 }); cMove(C3, 33.0, 2780, 0.55, { end: -1 }); cMove(C0, 33.05, 2890, 0.55, { end: -1 });
for (const c of CK) { cEx(c, 33.7, 'happy'); cEx(c, 35.65, 'cheer'); cEx(c, 36.6, 'happy'); cEx(c, 37.75, 'shock'); cEx(c, 38.7, 'cheer'); c.dance.push([35.7, 36.5], [38.8, T_END]); }
for (const c of CK) for (const k of ['f', 'ex', 'cup', 'slice']) c[k].sort((a, b) => a[0] - b[0]);
function chickCup(c, t) { // cup fill level (null = no cup)
  let v = chickState(c, t).cup; if (v == null) return null;
  if (c === C1 && t > GSERVE && t < GSIP) v = lerp(0.1, 1, seg(t, GSERVE + 0.05, GSERVE + 0.45));
  if (t > 29.0 && FILLS[c.i]) { v = 0; for (const tb of FILLS[c.i]) v += 0.5 * seg(t, tb, tb + 0.3); v = Math.min(1, v); }
  return v;
}
function drawChick(c, t) { const s = chickState(c, t); lmChick(s.x, s.y, c.col, { f: s.f, ex: s.ex, sx: s.sx, sy: s.sy, rot: s.rot, cup: chickCup(c, t), sip: s.sip, t, slice: s.slice }); }

// ------------------------------- loose props in flight ------------------------------
// free cups: the poured cup on the counter until the chick takes it
function counterCup(t) {
  if (t < TAKE1 + 0.15) { const k = E.io(seg(t, TAKE1 - 0.1, TAKE1 + 0.15)); const [cx, cy] = cupAt(C0, TAKE1 + 0.15); return { x: lerp(CUPX, cx, k), y: lerp(STAND.top, cy, k), fill: seg(t, POUR0 + 0.2, POUR1 - 0.15), s: lerp(0.9, 0.62, k), done: k >= 1 }; }
  if (t > CUP2 && t < TAKE2 + 0.15) { const rise = E.o(seg(t, CUP2, CUP2 + 0.25)), k = E.io(seg(t, TAKE2 - 0.1, TAKE2 + 0.15)); const [cx, cy] = cupAt(C1, TAKE2 + 0.15); return { x: lerp(CUPX, cx, k), y: lerp(lerp(STAND.top + 80, STAND.top, rise), cy, k), fill: seg(t, POUR2[0] + 0.2, POUR2[1] - 0.15), s: lerp(0.9, 0.62, k), rise: rise < 1, done: k >= 1 }; }
  return null;
}
const COINS = [{ t0: COIN1[0], t1: COIN1[1], from: () => cupAt(C0, COIN1[0]), to: [COINJ, STAND.top - 70], h: 260 }, { t0: GCOIN[0], t1: GCOIN[1], from: () => cupAt(C1, GCOIN[0]), to: [MX + 32, LANE - 250 + 172], h: 160 }];
for (const [c, t0] of PCOINS) COINS.push({ t0, t1: t0 + 0.45, from: () => cupAt(c, t0), to: () => { const s = evalChar('pip', t0 + 0.45), h = handWorld('pip', t0 + 0.45, 1, s); return [h[0] + 82, h[1] + 20]; }, h: 200 });
function drawCoins(t) { for (const c of COINS) { if (t < c.t0 || t > c.t1) continue; const [x0, y0] = c.from(), [x1, y1] = typeof c.to === 'function' ? c.to() : c.to; const a = arc(t, c.t0, c.t1, x0, y0 - 40, x1, y1, c.h); lmCoin(a.x, a.y, t * 18, 1.1); } }
// sugar cubes Grim throws into his tank
const CUBES = [9.4, 9.5, 9.6].map((t0, i) => ({ t0, t1: t0 + 0.45 }));
function tankTop(t) { return lmMachineTop(MX, LANE, machState(t)); }
// flying cups from the MEGA machine
function drawCupFly(t) { for (const [c, t0] of CUPFLY) { if (t < t0 || t > t0 + 0.35) continue; const [x1, y1] = cupAt(c, t0 + 0.35); const a = arc(t, t0, t0 + 0.35, MX, tankTop(t) - 40, x1, y1, 260); lmCup(a.x, a.y, 0, 0.62, t * 14, { straw: false }); } }
// hopper burst: lemons fly out and rain down; one slice lands on Grim's head
const RAIN = Array.from({ length: 9 }, (_, i) => ({ t0: BURST + i * 0.05, d: 0.9 + 0.2 * hash(i + 3), x1: 1450 + i * 120 + 60 * hash(i), h: 260 + 160 * hash(i * 5) }));
function drawRain(t) { for (const [i, r] of RAIN.entries()) { if (t < r.t0) continue; const k = seg(t, r.t0, r.t0 + r.d); if (k >= 1) { withAlpha(1 - seg(t, r.t0 + r.d, r.t0 + r.d + 1.5), () => lmLemon(r.x1, LANE + 8 - 18, 18, i)); continue; } const a = arc(t, r.t0, r.t0 + r.d, MX, tankTop(BURST) - 120, r.x1, LANE - 10, r.h); lmLemon(a.x, a.y, 20, t * 9 + i); } }
function sliceOnGrim(t, g) { // the slice falls onto Grim's head, flies off at the final blast, lands on him again at the end
  if (t < BLAST + 0.3) return;
  const top = [g.x - 8, g.y - 2 * g.R * (g.sy || 1)];
  if (t < SLICE1) { const a = arc(t, BLAST + 0.3, SLICE1, MX, tankTop(BURST) - 120, top[0], top[1], 220); lmLemonSlice(a.x, a.y, 34, t * 10); return; }
  if (t < LAST) { lmLemonSlice(top[0], top[1] + 6, 34, -0.15); return; }
  if (t < SLICE2) { const a = arc(t, LAST, SLICE2, GEND, GTOP - 10, top[0], top[1], 420); lmLemonSlice(a.x, a.y, 34, t * 12); return; }
  lmLemonSlice(top[0], top[1] + 6, 34, 0.12);
}

// ------------------------------- Grim's machine state ---------------------------------
function machState(t) {
  const mega = t < MEGA[0] ? 0 : E.back(seg(t, MEGA[0], MEGA[1]));
  let level = 0.5 + 0.08 * seg(t, 9.8, 10.1) - 0.08 * seg(t, GSERVE, GSERVE + 0.5) + 0.35 * seg(t, MEGA[0], MEGA[1]) - 0.85 * seg(t, BLAST, JETEND);
  let gauge = 0.15 + 0.2 * seg(t, MEGA[0], MEGA[1]); for (const [i, tp] of PULLS.entries()) gauge += 0.2 * E.back(seg(t, tp, tp + 0.25)); gauge += 0.05 * seg(t, RED - 0.2, RED);
  if (t >= BLAST) gauge = lerp(gauge, 0.02, E.o(seg(t, BLAST, BLAST + 0.4)));
  let shake = 0; for (const [i, tp] of PULLS.entries()) if (t > tp) shake = 2 + i * 2.5; if (t > RED) shake = 8 + 6 * seg(t, RED, BLAST); if (t >= BLAST) shake = 10 * (1 - seg(t, BLAST, BLAST + 0.8)); if (t > MEGA[0] && t < MEGA[1]) shake = 5;
  let pump = 0; if (t > MEGA[0]) pump = (t - MEGA[0]) * 1.1 + Math.max(0, t - PULLS[0]) * 0.8 + Math.max(0, t - PULLS[2]) * 1.2; if (t > BLAST) pump = (BLAST - MEGA[0]) * 1.1 + (BLAST - PULLS[0]) * 0.8 + (BLAST - PULLS[2]) * 1.2;
  let lever = null;
  if ((t > 20.55 && t < LEVER0 + 0.2) || (t > 22.75 && t < 24.4)) { const s = evalChar('grim', t); lever = handWorld('grim', t, 0, s); }
  return { mega, level, gauge, shake, pump, lever, lights: t > MEGA[0] && t < BLAST, valve: t >= BLAST ? 1 : 0, burst: t >= BURST ? 1 : 0, bulge: seg(t, PULLS[0], BLAST) * (t < BLAST ? 1 : 0) };
}

// ------------------------------- camera -----------------------------------------
const ck = (c, dy = -60) => t => { const s = chickState(c, t); return [[s.x, s.y + dy, 70]]; };
const SHOT = shots([
  { t: 0, on: ['pip'], pts: () => [[PIT.x + 40, 1360, 90]], size: 'close', at: [0.5, 0.56] },
  { t: 1.35, on: ['pip'], pts: ck(C0), size: 'medium', ease: 0.7, at: [0.5, 0.56] },
  { t: 3.35, on: ['grim'], pts: () => [[MX, 1300, 110]], size: 'medium', ease: 1.1, curve: 'io' },
  { t: 5.05, on: ['pip'], pts: () => [[1000, LANE - 80, 80], [PX, PY - 140, 90]], size: 'medium' },
  { t: 6.75, on: ['grim'], pts: () => [[JARX, STAND.top - 60, 70], [QP[0], LANE - 80, 60]], size: 'medium', ease: 0.7 },
  { t: 7.6, on: ['pip', 'grim'], size: 'wide', ease: 0.6 },
  { t: 8.45, on: ['pip'], pts: () => [[PIT.x, PIT.y - 120, 90]], size: 'close', at: [0.5, 0.6] },
  { t: 10.45, on: ['pip'], pts: ck(C1), size: 'medium', ease: 0.7, at: [0.5, 0.58] },
  { t: 12.55, pts: t => CK.map(c => ck(c)(t)[0]), size: 'wide', follow: 0.4, lead: 0.2, ease: 0.6 },
  { t: 13.05, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 14.4, on: ['grim'], pts: () => { const [x, y] = lmTap(MX, LANE, {}); return [[x, y, 80], [QG[0], LANE - 60, 60]]; }, size: 'medium', at: [0.5, 0.6] },
  { t: 16.25, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 17.32, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 18.05, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 19.5, on: ['pip'], pts: () => [[PX, PY - 560, 90], [PX + 150, PY, 60]], size: 'medium', ease: 0.5, at: [0.5, 0.66] },
  { t: 20.75, on: ['grim'], pts: () => [[MX, LANE - 800, 120], [1350, LANE - 80, 80]], size: 'wide', ease: 1.1 },
  { t: 22.6, on: ['grim'], pts: () => [[MX, LANE - 820, 100]], size: 'medium', ease: 0.9, push: 0.05 },
  { t: 24.4, on: ['grim'], pts: () => [[lmValve(MX, LANE, { mega: 1 })[0], LANE - 75, 80]], size: 'close', at: [0.5, 0.6] },
  { t: BLAST, on: ['grim'], pts: () => [[MX, LANE - 820, 140], [GEND + 80, LANE - 100, 100]], size: 'wide' },
  { t: LAUGH, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 28.05, on: ['pip'], size: 'medium', follow: 0.4, lead: 0.3, ease: 0.6 },
  { t: 29.6, on: ['pip', 'grim'], pts: t => CK.map(c => ck(c)(t)[0]), size: 'wide', ease: 0.8 },
  { t: 32.85, on: ['pip', 'grim'], size: 'medium', ease: 0.9 },
  { t: 34.2, on: ['grim'], size: 'close', ease: 0.8, at: [0.5, 0.6] },
  { t: 35.55, on: ['grim', 'pip'], size: 'medium', ease: 0.6 },
  { t: 37.3, on: ['grim', 'pip'], pts: () => [[lmValve(MX, LANE, { mega: 1 })[0], LANE - 75, 80], [GFIN, LANE - 100, 100]], size: 'wide', ease: 0.6 },
  { t: 38.6, on: ['grim', 'pip'], size: 'medium', ease: 1.0, push: 0.05 },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- impacts / sound / music --------------------------
cue(SQ0 + 0.02, 'squish', 0.8); cue(SQ0 + 0.38, 'squish', 0.6, 1.2); cue(0.65, 'whoosh', 0.3, 1.6);
cue(POUR0 + 0.2, 'pour', 0.7); cue(1.55, 'chirp', 0.6); cue(SIP1, 'slurp', 0.7); cue(LOVE1, 'chirp', 0.8, 1.1); cue(LOVE1 + 0.05, 'sparkle', 0.4);
cue(COIN1[1], 'coin', 0.8); cue(3.0, 'chirp', 0.4, 0.9);
cue(DUCK0 + 0.25, 'thud', 0.3, 1.4); for (let t = 5.6; t < POP - 0.2; t += 0.55) cue(t, 'rattle', 0.25, 1.3);
cue(SWAP, 'whoosh', 0.35, 1.8); cue(SWAP, 'pop', 0.4, 1.4);
cue(LDROP[0] + 0.08, 'plop', 0.6); cue(LDROP[1] + 0.08, 'plop', 0.6, 1.15);
for (let t = SHAKE[0]; t < SHAKE[1]; t += 0.22) cue(t, 'shake', 0.35, 1.5);
cue(9.85, 'plop', 0.4, 1.3); cue(9.95, 'plop', 0.35, 1.1); cue(10.0, 'glitter', 0.3);
cue(CUP2 + 0.05, 'pop', 0.3, 1.3); cue(POUR2[0] + 0.2, 'pour', 0.7, 1.05); cue(11.05, 'chirp', 0.6, 1.1); cue(SIP2, 'slurp', 0.7, 1.1);
cue(SOUR, 'squish', 0.5, 0.7); cue(SPIT, 'spit', 0.9); addShake(SPIT, 6, 0.25, Math.PI);
cue(RUN, 'chirp', 0.6); cue(RUN + 0.1, 'chirp', 0.5, 1.2);
cue(13.4, 'slurp', 0.6, 0.9); cue(13.65, 'squish', 0.4, 0.6);
cue(GSERVE, 'pour', 0.7, 0.95); cue(GSIP, 'slurp', 0.6, 1.1); cue(GLOVE, 'chirp', 0.8); cue(GCOIN[1], 'coin', 0.8, 0.9);
cue(DLX0 + 0.2, 'rattle', 0.3, 1.2); cue(DLXPOP, 'magic_rise', 0.6); cue(DLXPOP + 0.1, 'crackle', 0.5); cue(DLXPOP + 1.0, 'crackle', 0.35); cue(19.9, 'chirp', 0.7, 1.2);
cue(JARTOSS[1], 'thud', 0.4, 1.2);
cue(MEGA[0], 'rumble', 0.8); cue(MEGA[0] + 0.1, 'lights_on', 0.7); cue(MEGA[1] - 0.1, 'bass_hit', 0.6); addShake(MEGA[0] + 0.1, 8, 0.8);
for (const [c, t0] of CUPFLY) { cue(t0, 'pop', 0.5, 1.2); cue(t0 + 0.35, 'tap', 0.4, 1.3); }
for (const [i, tp] of PULLS.entries()) { cue(tp + 0.05, 'rattle', 0.4 + 0.15 * i, 0.9 - 0.05 * i); addShake(tp + 0.05, 3 + 2 * i, 0.25); }
cue(RED, 'steam', 0.8, 1.3); cue(RED + 0.2, 'bomb_whistle', 0.5, 1.2); cue(RED + 0.1, 'rattle', 0.7, 0.8);
cue(BLAST, 'pop', 1.0, 0.7); cue(BLAST, 'gush', 1.0); cue(BLAST + 0.02, 'spray', 0.8); hitStop(BLAST, 0.1); impactFrame(BLAST, lmValve(MX, LANE, { mega: 1 })[0] + 40, LANE - 90, { r: 240, col: '#fff27a' }); camPunch(BLAST, 0.08); addShake(BLAST, 18, 0.45, 0);
cue(BURST, 'boom', 0.6, 1.3); for (let i = 0; i < 5; i++) cue(BURST + 0.95 + i * 0.12, 'plop', 0.35, 0.9 + 0.1 * i);
cue(SLICE1, 'plop', 0.7, 1.2);
cue(OVER + 0.2, 'whoosh', 0.4, 1.3);
for (const [tb, cs] of SQUIRT) { cue(tb, 'squish', 0.9, 0.9); cue(tb + 0.03, 'spray', 0.45, 1.3); cue(tb + 0.1, 'pour', 0.35, 1.2); addShake(tb, 5, 0.2, Math.PI / 2); }
for (const [c, t0] of PCOINS) cue(t0 + 0.45, 'coin', 0.6, 1 + 0.06 * c.i);
cue(31.95, 'cheer_chime', 0.5);
cue(CHUG[0] + 0.05, 'slurp', 0.7, 0.85); cue(CHUG[0] + 0.4, 'slurp', 0.6, 0.8); cue(PUFF, 'squish', 0.5, 0.6);
cue(SPITG, 'spit', 1.0, 0.9); addShake(SPITG, 8, 0.3, -Math.PI / 2);
cue(LAST - 0.05, 'pop', 0.6, 1.4); cue(LAST, 'gush', 0.8, 1.2); cue(LAST + 0.02, 'spray', 0.6); hitStop(LAST, 0.06); camPunch(LAST, 0.05); addShake(LAST, 12, 0.35, 0);
cue(SLICE2, 'plop', 0.8, 1.2); cue(SLICE2 + 0.05, 'boing_small', 0.5, 1.3); cue(38.4, 'dizzy', 0.5);
for (const t of [35.7, 38.85]) { cue(t, 'chirp', 0.6, 1.1); cue(t + 0.2, 'chirp', 0.5, 1.3); }
const MUSIC = [
  { t0: 0, t1: 3.3, style: 'happy' }, { t0: 3.35, t1: 4.55, style: 'lounge' }, { t0: 4.6, t1: 9.2, style: 'sneaky' },
  { t0: 9.25, t1: 11.9, style: 'sweet' }, { t0: 11.95, t1: 12.7, style: 'tension' }, { t0: 12.75, t1: 13.6, style: 'frantic' },
  { t0: 13.65, t1: 14.35, style: 'sad' }, { t0: 14.4, t1: 16.25, style: 'lounge' }, { t0: 16.3, t1: 17.3, style: 'tension' },
  { t0: 17.35, t1: 18.0, style: 'sneaky' }, { t0: 18.05, t1: 19.05, style: 'tension' }, { t0: 19.5, t1: 20.85, style: 'build' },
  { t0: 21.0, t1: RED, style: 'party' }, { t0: RED, t1: BLAST - 0.05, style: 'build' }, { t0: BLAST + 0.3, t1: 26.7, style: 'tension' },
  { t0: LAUGH, t1: 29.6, style: 'happy' }, { t0: 29.65, t1: 32.9, style: 'party' }, { t0: 33.0, t1: 35.35, style: 'sneaky' },
  { t0: 35.45, t1: 37.5, style: 'happy' }, { t0: 37.65, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [{ x0: 560, x1: 900, y: PY, name: 'step behind the counter' }], ignore: [
  { check: 'sunk', who: 'pip', t0: DUCK0, t1: POP + 0.3 }, { check: 'sunk', who: 'pip', t0: DLX0, t1: DLXPOP + 0.3 },
  { check: 'floating', who: 'pip', t0: 30.0, t1: OFF + 0.1 }, { check: 'floating', who: 'pip', t0: DUCK0, t1: POP + 0.3 }, { check: 'floating', who: 'pip', t0: DLX0, t1: DLXPOP }, { check: 'floating', who: 'pip', t0: DLXPOP, t1: 20.75 },
  { check: 'offscreen', who: 'grim', t0: 0, t1: 3.6 }, { check: 'offscreen', who: 'pip', t0: 3.4, t1: 5.0 },
] };

// ------------------------------- render ------------------------------------------
function drawScene(t) {
  NOW = t; const c = cam(t), m = machState(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#4ab8ff'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  lmBack(t, c); lmFloor(c);
  lmMat(STAND.x0 + 140, 420, '#ff4a5a', c); lmMat(MX + 80, 460, '#7a3ae0', c);
  if (t > JARTOSS[1]) lmSugar(2320, LANE + 6, 0.75, 1.4);
  lmStandBack(t);
  const p = evalChar('pip', t), g = evalChar('grim', t), pipFront = t > OVER + 0.25;
  if (!pipFront) drawActor('pip', t, p);
  lmStandTable();
  lmCoinJar(COINJ, STAND.top, t > COIN1[1] ? 1 : 0);
  // jar on the table: sugar until the swap, then the salt shaker (except while someone holds it)
  const saltHeld = (t > SALT0 && t < SALT1) || (t > 16.8 && t < 18.62) || (t > 4.85 && t < SWAP);
  if (t < SWAP) lmSugar(JARX, STAND.top, 0.8); else if (!saltHeld) lmSalt(JARX, STAND.top, 0.8);
  if (t < GRABP) drawPitcherTable(t);
  if (t > DLXDOWN) lsDeluxe(CUPX + 20, STAND.top, t, 1 - seg(t, DLXDOWN, DLXDOWN + 2), 0.8);
  const cc = counterCup(t); if (cc && !cc.done) { X.save(); if (cc.rise) { X.beginPath(); X.rect(STAND.x0 - 40, 0, 400, STAND.top + 4); X.clip(); } lmCup(cc.x, cc.y, cc.fill, cc.s); X.restore(); }
  // pours from the pitcher
  for (const [a, b] of [[POUR0, POUR1], POUR2]) { const k = seg(t, a + 0.2, b - 0.2); if (k > 0 && k < 1) { const sp = pitSpout(pitTable(t)); lmPour(sp[0], sp[1], CUPX, STAND.top - 40, t, 12); } }
  // squeeze drips / lemons dropping / salt grains
  if (t > SQ0 && t < 0.75) for (let i = 0; i < 4; i++) { const k = ((t - SQ0) * 3 + i / 4) % 1; circ(PIT.x + 6 + Math.sin(i * 3) * 8, 1320 + k * 70, 6, LM.juice, 3); }
  for (const [i, td] of LDROP.entries()) if (t > td && t < td + 0.25) lmLemon(PIT.x + (i ? 20 : -20), 1330 + 70 * E.i2(seg(t, td, td + 0.25)), 20, i);
  for (const td of LDROP) droplets(PIT.x, PIT.y - 110, td + 0.2, t, 6, 500, 11 + td * 10, 0.6, 2600, 0.6);
  if (t > SHAKE[0] && t < SHAKE[1] + 0.1) { const h = handWorld('pip', t, 1, p); lmGrains(h[0], h[1] - 30, t, 1, 110); }
  // Grim's machine + its streams
  lmMachine(MX, LANE, t, m);
  if (t > GSERVE && t < GSERVE + 0.5) { const [tx, ty] = lmTap(MX, LANE, m), [cx, cy] = cupAt(C1, t); lmPour(tx, ty + 30, cx, cy - 40, t, 10); }
  // characters
  const gs = Object.assign({}, g);
  drawActor('grim', t, gs);
  const gc = [g.x, g.y - g.R * (g.sy || 1)];
  if (t >= BLAST) lmDrench(gc[0], gc[1], g.R, E.o(seg(t, BLAST, BLAST + 0.6)), t);
  if ((t > 26.0 && t < 27.2) || (t > PUFF && t < GREAL)) withAlpha(0.32, () => circ(gc[0], gc[1], g.R * 0.98, '#7adf3a', 0));
  sliceOnGrim(t, g);
  if (pipFront) drawActor('pip', t, p);
  for (const ch of CK) drawChick(ch, t);
  // sugar cubes into the tank
  for (const cb of CUBES) if (t > cb.t0 && t < cb.t1) { const a = arc(t, cb.t0, cb.t1, GX - 70, 1340, MX + (cb.t0 - 9.5) * 120, tankTop(t) + 20, 160); rr(a.x - 10, a.y - 10, 20, 20, 4, '#ffffff', 3); }
  sparkles(MX, tankTop(t) + 30, 9.95, t, 7, 110, 0.7);
  // the jar Grim tosses away
  if (t > JARTOSS[0] && t < JARTOSS[1]) { const a = arc(t, JARTOSS[0], JARTOSS[1], g.x - 40, 1300, 2320, LANE + 6, 220); lmSugar(a.x, a.y, 0.75, t * 10); }
  drawCupFly(t); drawCoins(t);
  // chick 0 love + hearts, chick 1 spit, Grim's customer
  hearts(SERVE, LANE - 140, LOVE1, t, 3, 1.2);
  if (t > SPIT && t < SPIT + 0.7) { const k = seg(t, SPIT, SPIT + 0.7); withAlpha(1 - k, () => { for (let i = 0; i < 9; i++) { const a = Math.PI + (hash(i) - 0.5) * 0.9, r = 60 + k * (260 + 120 * hash(i * 3)); circ(SERVE - 40 + Math.cos(a) * r, LANE - 70 + Math.sin(a) * r + 300 * k * k, 9, LM.juice, 3); } }); }
  hearts(QG[0], LANE - 150, GLOVE, t, 3, 1.2);
  if (t > DLXPOP && t < 21.0) { const s = evalChar('pip', t); sparkles(s.x, s.y - 380, DLXPOP + 0.05, t, 9, 220, 1.0, '#fff6a0'); }
  for (const ch of CK) hearts(chickState(ch, t).x, LANE - 140, 19.9 + ch.i * 0.05, t, 2, 1.1);
  // MEGA transform burst + lights
  if (t > MEGA[0] && t < MEGA[1] + 0.3) sparkles(MX, LANE - 500, MEGA[0] + 0.2, t, 12, 380, 1.0, '#ffe23a');
  if (m.lights) withAlpha(0.18, () => { for (let i = 0; i < 4; i++) { const a = t * 2 + i * 1.6; X.beginPath(); X.moveTo(MX, m.mega ? tankTop(t) - 60 : 1200); X.lineTo(MX + Math.cos(a) * 1300 - 200, 2200); X.lineTo(MX + Math.cos(a + 0.15) * 1300 - 200, 2200); X.closePath(); X.fillStyle = ['#ff5aa0', '#6ae0ff', '#ffe23a', '#9aff6a'][i]; X.fill(); } });
  // steam from the over-pressured pipes
  if (t > RED - 0.4 && t < BLAST) { const k = seg(t, RED - 0.4, BLAST); for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; puff(MX + (i % 2 ? 170 : -170), tankTop(t) + 120 - q * 160, 24 + q * 30, k * (1 - q), '#ffffff'); } }
  // the jet from the safety valve
  const [vx, vy] = lmValve(MX, LANE, { mega: 1 });
  if (t > BLAST && t < JETEND) { const a = 1 - seg(t, JETEND - 0.4, JETEND); lmJet(vx, vy, g.x - g.R * 0.7, g.y - g.R, t, 54 * (0.4 + 0.6 * (1 - seg(t, 25.8, JETEND))), a); }
  if (t > LAST - 0.05 && t < LAST + 0.45) lmJet(vx, vy, Math.max(vx + 30, g.x - g.R * 0.7), g.y - g.R, t, 40, 1 - seg(t, LAST + 0.25, LAST + 0.45));
  if (t > JETEND && t < LAST) { const q = (t * 0.7) % 1; puff(vx + 20 + q * 60, vy - q * 80, 18 + q * 20, 0.5 * (1 - q), '#ffffff'); }
  drawRain(t);
  impactRing(vx + 30, vy, BLAST, t, 220, '#fff27a');
  // Grim-ade squirts from drenched Grim into the cups
  for (const [tb, cs] of SQUIRT) { if (t < tb || t > tb + 0.4) continue; const k = seg(t, tb, tb + 0.4); for (const ch of cs) { const [cx, cy] = cupAt(ch, t), sd = Math.sign(cx - g.x); const x0 = g.x + sd * g.R * 0.9, y0 = g.y - g.R * 0.7; withAlpha(1 - seg(k, 0.7, 1), () => { X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + cx) / 2, y0 - 160, cx, cy - 40); X.strokeStyle = OL; X.lineWidth = 19; X.stroke(); X.strokeStyle = LM.juice; X.lineWidth = 12; X.stroke(); }); } }
  for (const tb of BOUNCE) if (t > tb && t < tb + 0.5) droplets(g.x, g.y - g.R * 1.6, tb, t, 8, 520, 31 + tb, 0.5, 2600, 0.7);
  for (const ch of CK) if (FILLS[ch.i]) hearts(chickState(ch, t).x, LANE - 150, 31.9 + ch.i * 0.06, t, 2, 1.2);
  // Grim's spit-take fountain
  if (t > SPITG && t < SPITG + 0.9) { const k = seg(t, SPITG, SPITG + 0.9); for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (hash(i * 3) - 0.5) * 1.2, v = 700 + 400 * hash(i), tt = k * 0.9; withAlpha(1 - k * k, () => circ(g.x + 30 + Math.cos(a) * v * tt, g.y - g.R * 0.6 + Math.sin(a) * v * tt + 1500 * tt * tt, 10, LM.juice, 3)); } }
  if (t > PDROP) { const k = E.i2(seg(t, PDROP, PDROP + 0.3)); X.save(); X.translate(lerp(GEND + 90, GEND + 120, k), lerp(LANE - 100, LANE, k)); X.rotate(lerp(-0.4, -1.45, k)); lmPitcher(0, 0, 0, 0, 0.7); X.restore(); }
  // dust on landings
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && e.y >= LANE - 2) dust(e.x, LANE, e.t, t, 5, 46);
  for (const tr of [G]) for (const e of tr.events) if (e.type === 'slide' && t > e.t0 && t < e.t1 + 0.4) dust(lerp(e.x0, e.x1, seg(t, e.t0, e.t1)), LANE, Math.max(e.t0, t - 0.3), t, 3, 40, '#fff2c0');
  drawImpactFrames(t);
  lmFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  lmGrade(); grade(t, 0); vignette(0.16);
  if (t < 0.08) flash(0.4 * (1 - t / 0.08));
  if (t >= BLAST && t < BLAST + 0.1) flash(0.3 * (1 - (t - BLAST) / 0.1), '255,245,180');
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ PB, PFLIP, Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2), Pland: P.events.filter(e => e.type === 'land').map(e => +e.t.toFixed(2)) }));
window.ready = true;
