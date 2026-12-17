'use strict';
// ===========================================================================
//  s1 · the garden (hook: the drill bursts up under the picnic) and layer 1, the mole's burrow.
// ===========================================================================
const fol = (t, fn, o = {}) => shot(t, Object.assign({ pts: fn, size: 0.3, follow: 0.2 }, o));
const podPt = (r = 340) => t => { const p = POD.pos(t); return [[p.x, p.y - 40, r]]; };
const molePt = (r = 360) => t => { const m = MOLE.pos(t); return [[m.x, m.y - 120, r]]; };
const pipPt = (r = 260) => t => { const s = TRACKS.pip.posAt(t); return [[s.x, s.y - PR, r]]; };
const grimPt = (r = 260) => t => { const s = TRACKS.grim.posAt(t); return [[s.x, s.y - GR, r]]; };
const both = (...fs) => t => fs.flatMap(f => f(t));

// ------------------------------- 0 · the garden --------------------------------------------
const L0 = LN[0], BURST = 0.55, HOLE_X = 150; let tLand1;
function gRide(t0, t1) { const s = G.t; G.t = t0; ride(G, POD, t1 - t0, 0, 0, { on: 'pod' }); G.t = Math.max(s, G.t); }
const T_MOLE0 = 9.8, T_DIG1 = 14.8;
{
  // Pip: about to bite his sandwich → knocked back by the burst, catches the sandwich
  P.at(0).hands([[-1.1, 0.3], [0.55, 0.05]], 0.25).expr('happy').vo('hum', { pitch: 1.05 });
  P.at(0.32).expr('confused').hands(null, 0.15);
  P.at(BURST + 0.05).knockback(-330, { h: 280, y: L0, spin: 1, expr: 'shock' });
  item(PITEM, BURST + 0.05, null); item(PITEM, P.t + 0.15, 'sandwich');
  fx('sandFly', BURST + 0.05, P.t + 0.15, { x0: -200, y0: L0 - 160, h: 520 });
  P.expr('confused').wait(0.35).expr('shock').vo('gasp');
  // Grim's pod bursts out of the ground
  POD.at(BURST).set({ vis: 1, spin: 1 }).move(0.38, HOLE_X, L0 - POD_SEAT - 260, 'o').fall(HOLE_X, L0 - POD_SEAT).shake(0.25, 7).set({ spin: 0 });
  G.at(BURST).show(); G.at(BURST + 1.0).expr('evil').vo('laugh', { n: 6 }).hands([[-1.0, -0.3], [1.15, -0.65]], 0.2);
  item(GITEM, BURST, 'map'); MAPOPEN = t => E.back(seg(t, 2.0, 2.6));
  fx('burst', BURST, BURST + 1.2, { x: HOLE_X, y: L0 }); cue(0, 'rumble', 0.7); cue(0.3, 'rumble', 0.9); cue(BURST, 'crash', 1); cue(BURST + 0.05, 'drill', 0.8);
  addShake(BURST, 26, 0.5); camPunch(BURST, 0.09); addShake(0.1, 6, 0.5);
  // the map: Grim shows it off, Pip wants the treasure too
  G.at(2.0).hands([[-0.6, -0.9], [0.9, -0.9]], 0.25).cue('paper_rustle', 0.8);
  P.at(3.0).expr('excited').vo('gasp', { pitch: 1.2 }).hopTo(-260, { h: 60 }).hands([[-0.5, -1.0], [0.6, -1.1]], 0.2);
  G.at(4.25).hands([[-1.15, 0.2], [-0.4, 0.6]], 0.12).expr('tongue').cue('raspberry', 0.9).cue('whoosh', 0.6);
  item(GITEM, 4.4, null);
  P.at(4.45).hands(null, 0.2).expr('angry').vo('hmph');
  G.at(5.1).hands(null, 0.2).expr('evil').vo('laugh', { n: 4 });
  // drill down; a boulder corks the hole behind him
  tLand1 = podDescend(5.2, 0, HOLE_X, 700, 3.2);
  fx('cork', 6.6, 9e9, { x: HOLE_X, y: L0 + 150 }); cue(7.0, 'thud', 0.9); cue(6.4, 'whoosh_down', 0.6);
  card(6.2, 0, 0); gauge(5.4, 9.5);
  P.at(6.9).hopTo(HOLE_X - 40, { h: 120 }).expr('determined').wait(0.15).jumpTo(HOLE_X, L0 + 150 - 0, { h: 120, on: 'cork' });
  P.cue('bonk', 0.7).impact(0.25).expr('sad').vo('aww').wait(0.6).jumpTo(-120, L0, { h: 150 }).expr('sad');
}
// the mole pops up out of a molehill — his home was wrecked by the drill
{
  MOLE.at(T_MOLE0).set({ vis: 1, expr: 'angry', hands: 'fist', flip: 1 }).move(0.45, -760, L0, 'back').shake(0.9, 6);
  cue(T_MOLE0, 'pop', 0.9); fx('molehill', T_MOLE0 - 0.2, T_DIG1 + 0.4, { x: -760, y: L0 }); fx('steam', T_MOLE0 + 0.5, T_MOLE0 + 2.0, { k: 'mole' }); cue(T_MOLE0 + 0.5, 'steam', 0.6); cue(T_MOLE0 + 0.6, 'growl', 0.6, 1.5);
  P.at(T_MOLE0 + 0.1).expr('shock').look([-760, L0 - 150]);
  MOLE.at(T_MOLE0 + 1.5).set({ hands: 'point', expr: 'angry' }).wait(1.2).set({ hands: 'rest', expr: 'confused' });
  P.at(T_MOLE0 + 1.9).look(null).hopTo(-520, { h: 80 }).expr('determined').hands([[-0.6, 0.9], [0.9, 0.6]], 0.2).wait(0.5).hands([[-1.1, 0.3], [1.1, -0.9]], 0.2).vo('huh', { pitch: 1.1 }).wait(0.6).hands(null, 0.2);
  MOLE.at(T_MOLE0 + 3.4).set({ expr: 'joy', hands: 'cheer' }).wait(0.8).set({ expr: 'determined', hands: 'wave' }).wait(0.5).set({ hands: 'rest' });
  cue(T_MOLE0 + 3.5, 'cheer_chime', 0.5);
  P.at(T_MOLE0 + 3.6).expr('joy').vo('yay').hopTo(-560, { h: 50 });
  P.at(T_DIG1 - 0.6).jumpTo(-760, L0 - 300, { h: 120, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15).expr('excited');
}
// ------------------------------- descent 1 → topsoil ----------------------------------------
const L1 = LN[1], PIPX1 = -560;
const tM1 = moleDescend(T_DIG1, 0, -760, 3.3);
fx('molehillHole', T_DIG1, 9e9, { x: -760, y: L0 });
tailRide(P, tM1 - P.t).expr('excited', -1).vo('whoa', { dt: 0.3 });
P.set({ on: undefined, noLean: undefined }).fall(PIPX1, L1).hands(null, 0.2).expr('happy');
gauge(T_DIG1, P.t + 4); music(T_DIG1, P.t, 'build');
// Grim already wrecked the burrow while Pip was still upstairs: pod hops around knocking jars, eats the cake
const T_ARR1 = P.t;
{
  const G1 = LN[1] - POD_SEAT;
  POD.at(tLand1 + 0.2).set({ spin: 1 }).hop(0.6, 350, G1, 200).set({ spin: 0 }).wait(0.4).set({ spin: 1 }).hop(0.6, 900, G1, 240).set({ spin: 0 })
    .wait(0.6).set({ spin: 1 }).hop(0.5, 1100, G1, 180).hop(0.5, 800, G1, 160).set({ spin: 0 });
  // keep riding until the charge
  for (const [t, x] of [[T_ARR1 + 1.2, 700], [T_ARR1 + 2.4, 1000]]) POD.at(Math.max(POD.t, t)).set({ spin: 1 }).hop(0.55, x, G1, 200).set({ spin: 0 });
  fx('jar', T_ARR1 + 1.6, T_ARR1 + 2.3, { x: 1010, y0: L1 - 800, col: '#6ad06a' }); fx('jar', T_ARR1 + 2.9, T_ARR1 + 3.5, { x: 1120, y0: L1 - 800, col: '#ffd24a' });
  cue(T_ARR1 + 2.3, 'shatter', 0.6); cue(T_ARR1 + 3.5, 'shatter', 0.6);
}
card(T_ARR1 + 0.3, 1, 1); music(T_ARR1, T_ARR1 + 6, 'happy');
const T_CHARGE = T_ARR1 + 7.6;
{
  // the mole shows off his home… and sees Grim
  MOLE.at(T_ARR1 + 0.4).set({ expr: 'joy', hands: 'up' }).wait(1.1).set({ expr: 'shock', hands: 'rest' });
  cue(T_ARR1 + 0.5, 'chirp', 0.6);
  P.at(T_ARR1 + 0.5).expr('happy').hands([[-1.1, -0.6], [1.1, -0.6]], 0.2).wait(0.9).hands(null, 0.2).expr('shock').look([900, L1 - 400]);
  // Grim gulps the mole's dinner cake
  G.at(T_ARR1 + 3.6).expr('happy'); item(GITEM, T_ARR1 + 3.6, 'cake');
  G.hands([[-1.0, 0.2], [0.4, -0.1]], 0.2).wait(0.45).expr('chew').cue('munch', 0.8).wait(0.5).cue('munch', 0.7);
  item(GITEM, T_ARR1 + 4.9, null); G.at(T_ARR1 + 5.0).hands(null, 0.2).expr('happy').cue('burp', 1).impact(0.2);
  MOLE.at(T_ARR1 + 5.2).set({ expr: 'angry', hands: 'fist' }).shake(0.95, 8).set({ hands: 'rest' });
  fx('steam', T_ARR1 + 5.2, T_ARR1 + 6.8, { k: 'mole' }); cue(T_ARR1 + 5.3, 'steam', 0.8);
  P.at(T_ARR1 + 5.5).look(null).expr('angry').vo('grr', { d: 0.5 });
  // he revs the pod and charges at them — they jump, the pod smashes the pantry door
  G.at(T_ARR1 + 6.6).expr('evil').vo('laugh', { n: 3 });
  POD.at(T_ARR1 + 6.7).set({ spin: 1, lights: 2 }).shake(0.9, 5).move(1.2, -1130, LN[1] - POD_SEAT, 'lin').shake(0.4, 10).set({ spin: 0, dmg: 1, lights: 0 });
  cue(T_ARR1 + 6.7, 'vac_turbo', 0.9); addShake(T_CHARGE + 1.2, 30, 0.5); camPunch(T_CHARGE + 1.2, 0.1);
  cue(T_CHARGE + 1.2, 'crash', 1); cue(T_CHARGE + 1.35, 'rumble', 0.9);
}
// Pip and the mole stand in front of the pantry door, jump over the charging pod
P.at(T_ARR1 + 6.2).walkTo(-800).face(1);
MOLE.at(T_ARR1 + 6.2).hop(0.4, -1010, LN[1], 40).set({ flip: 1 });
P.at(T_CHARGE + 0.6).jumpTo(-560, LN[1], { h: 470, d: 0.75, antic: false }).expr('joy');
MOLE.at(T_CHARGE + 0.7).set({ hands: 'up', expr: 'shock' }).hop(0.78, -760, LN[1], 440).set({ hands: 'rest', expr: 'happy' });
// avalanche of vegetables from the pantry buries the pod
const T_AVA = T_CHARGE + 1.25;
fx('door', T_AVA, 9e9, { x: -1150 }); fx('veggies', T_AVA, 9e9, { x: -1150 });
{
  const G1 = LN[1] - POD_SEAT;
  G.at(T_AVA).expr('shock').vo('scream', { d: 0.6 });
  G.at(T_AVA + 1.4).set({ dizzy: 1 }); item(GITEM, T_AVA + 1.4, 'carrot'); G.set({ dizzy: undefined }, T_AVA + 3.4);
  MOLE.at(T_AVA + 2.4).set({ expr: 'laugh', hands: 'cheer' }); P.at(T_AVA + 2.3).expr('laugh').vo('laugh');
  fx('worms', T_AVA + 2.2, T_AVA + 5.4); cue(T_AVA + 2.4, 'giggle_soft', 0.7); cue(T_AVA + 3.2, 'giggle_soft', 0.6, 1.2);
  // potato fight: Grim throws, Pip blocks with the mole's frying pan, the third one bounces back
  const TP = T_AVA + 4.2;
  item(GITEM, TP, null); G.at(TP).expr('angry').vo('grr', { d: 0.5 });
  for (const [k, dt] of [[0, 0.4], [1, 1.8], [2, 3.0]]) { G.at(TP + dt).hands([[-1.1, 0.3], [1.1, -0.95]], 0.12).wait(0.18).hands([[-1.1, 0.3], [1.25, -0.2]], 0.1).cue('whoosh', 0.6).wait(0.3).hands(null, 0.2); }
  fx('potato', TP + 0.6, TP + 1.25, { x0: -1100, y0: G1 - 260, x1: -640, y1: LN[1] - 20, h: 260, end: 'floor' });
  P.at(TP + 0.9).expr('shock').hopTo(-470, { h: 70 }).face(-1);
  MOLE.at(TP + 1.2).set({ hands: 'hold', expr: 'determined' }).wait(0.4).set({ hands: 'rest' });
  item(PITEM, TP + 1.55, 'pan'); P.at(TP + 1.5).expr('determined').hands([[-1.1, 0.3], [0.9, -0.5]], 0.15);
  fx('potato', TP + 2.0, TP + 2.55, { x0: -1100, y0: G1 - 260, x1: -590, y1: LN[1] - 230, h: 220, end: 'up' }); cue(TP + 2.55, 'clang', 0.9);
  fx('potato', TP + 3.2, TP + 3.75, { x0: -1100, y0: G1 - 260, x1: -590, y1: LN[1] - 230, h: 220, end: 'back', x2: -1130, y2: G1 - 140 });
  P.at(TP + 3.55).hands([[-1.1, 0.3], [1.15, -0.2]], 0.08).cue('clang', 1, 1.2).wait(0.3).hands(null, 0.3).expr('joy');
  G.at(TP + 4.0).expr('shock').impact(0.35).cue('bonk', 1).set({ dizzy: 1 }).vo('oof'); G.set({ dizzy: undefined }, TP + 5.2);
  addShake(TP + 4.0, 12, 0.3); MOLE.at(TP + 4.2).set({ expr: 'joy', hands: 'cheer' });
  P.at(TP + 4.6).vo('giggle').wait(0.6); item(PITEM, TP + 5.6, 'sandwich');
  MOLE.at(TP + 5.4).set({ hands: 'up', expr: 'happy' }); P.at(TP + 5.4).hands([[-0.6, -1.1], [-0.2, -1.1]], 0.15).cue('clap', 0.8, 1, 0.15).wait(0.4).hands(null, 0.2);
}
// Grim drills out of the pile; Pip and the mole follow
const T_GO1 = T_AVA + 10.4;
const tLand2 = podDescend(T_GO1 - 0.6, 1, -1130, -1050, 3.0);
gRide(BURST, tLand2);
AT(G, T_GO1 - 0.5, g => g.expr('angry').vo('hmph'));
P.at(T_GO1 + 0.5).jumpTo(-560, LN[1] - 300, { h: 120, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15);
MOLE.at(T_GO1 + 0.3).set({ expr: 'determined' }).hop(0.5, -560, LN[1], 120);
const T_DIG2 = P.t + 0.05;
music(T_ARR1 + 6, T_GO1, 'chase');

// ------------------------------- camera (s1) ---------------------------------------------------
shot(0, { x: -230, y: L0 - 240, z: 1.45 });
shot(BURST - 0.02, { x: -60, y: L0 - 380, z: 0.82 });
shot(2.0, { x: 170, y: L0 - 560, z: 1.25, ease: 0.6 });
shot(3.0, { on: ['pip'], size: 'close', at: [0.45, 0.58] });
shot(4.0, { x: -60, y: L0 - 380, z: 0.95 });
fol(5.2, podPt(380), { size: 0.42, follow: 0.25, ease: 0.8 });
shot(6.9, { x: 0, y: L0 - 160, z: 1.0 });
shot(T_MOLE0 - 0.2, { x: -450, y: L0 - 260, z: 1.05, ease: 0.8 });
fol(T_DIG1 - 0.6, both(molePt(320), pipPt(200)), { size: 0.5, follow: 0.25, ease: 0.6 });
shot(T_ARR1 - 0.35, { x: -100, y: L1 - 470, z: 0.62, ease: 0.7 });
fol(T_ARR1 + 1.2, both(molePt(260), pipPt(220)), { size: 0.34, follow: false });
shot(T_ARR1 + 3.4, { on: ['grim'], size: 'medium', follow: 0.2 });
fol(T_ARR1 + 5.1, both(molePt(260), pipPt(220)), { size: 0.36, follow: false });
shot(T_ARR1 + 6.55, { on: ['grim'], size: 'close', follow: 0.2 });
shot(T_CHARGE + 0.2, { x: -300, y: L1 - 420, z: 0.7 });
shot(T_AVA + 1.2, { x: -1000, y: L1 - 420, z: 1.0, ease: 0.8 });
shot(T_AVA + 2.2, { x: -720, y: L1 - 430, z: 0.8, ease: 0.6 });
shot(T_AVA + 4.2, { x: -900, y: L1 - 380, z: 0.95 });
shot(T_AVA + 7.2, { x: -880, y: L1 - 380, z: 1.12, ease: 0.5 });
fol(T_GO1 - 0.5, t => [...podPt(300)(t), ...molePt(300)(t)], { size: 0.55, follow: 0.25, ease: 0.8 });

// ------------------------------- s1 drawing ------------------------------------------------------
BACK.push((t, c) => { if (near(0, c)) { dpPicnic(-300, L0, t); if (t >= BURST) { ell(HOLE_X, L0 + 14, 170, 34, '#2a1208', 6); } } });
FXD.sandFly = (f, t, a, k) => { const sp = TRACKS.pip.posAt(f.t1), p = arc(t, f.t0, f.t1, f.x0, f.y0, sp.x + 60, sp.y - 150, f.h); dpSandwich(p.x, p.y, 0.5, a * 9); };
FXD.burst = (f, t, a) => { droplets(f.x, f.y, f.t0, t, 22, 900, 5, 1.2, 2600, 1.6); for (let i = 0; i < 9; i++) { const q = clamp(a / 1.1), h = hash(i * 3); withAlpha(1 - q, () => circ(f.x + (h - 0.5) * 700 * q, f.y - 500 * q * (1 - q) * 3 * hash(i), 18 + 12 * h, '#7a4a22', 4)); } dust(f.x, f.y, f.t0, t, 8, 90, '#c89a6a'); };
FXD.cork = (f, t, a) => { const y = f.y - 600 * (1 - E.o(clamp(a / 0.4))); ell(f.x, y, 150, 110, '#8a8a9a', 7); ell(f.x - 40, y - 40, 40, 22, 'rgba(255,255,255,.3)', 0); for (let k = 0; k < 4; k++) circ(f.x - 70 + k * 46, y + 20 - (k % 2) * 30, 14, '#6a6a7a', 0); };
FXD.molehill = (f, t, a) => { const k = E.back(clamp(a / 0.4)); X.beginPath(); X.ellipse(f.x, f.y + 4, 160 * k, 90 * k, 0, Math.PI, TAU); sty('#8a5a2a', 6); X.fill(); X.stroke(); for (let i = 0; i < 6; i++) circ(f.x - 110 + i * 44, f.y - 20 - Math.abs(i - 2.5) * -6 - 30 * k, 12 * k, '#6a3a1a', 0); };
FXD.molehillHole = (f, t) => { ell(f.x, f.y + 8, 140, 28, '#1a0a04', 6); };
FXD.steam = (f, t, a) => { const m = f.k === 'mole' ? moleAt(t) : null, s = f.k === 'grim' ? evalChar('grim', t) : null, x = m ? m.x : s.x, y = m ? m.y - 260 : s.y - GR * 2.2; for (let i = 0; i < 4; i++) { const q = (a * 1.6 + i / 4) % 1; puff(x + (i % 2 ? 50 : -50) + Math.sin(q * 6) * 10, y - q * 160, 22 + q * 30, 0.8 * (1 - q), '#f4f4f8'); } };
FXD.jar = (f, t, a, k) => { const y = lerp(f.y0, L1 - 40, k * k); if (k < 0.97) { X.save(); X.translate(f.x, y); X.rotate(k * 5); rr(-30, -45, 60, 90, 14, 'rgba(220,240,255,.85)', 5); rr(-24, -10, 48, 46, 10, f.col, 0); X.restore(); } };
FXD.door = (f, t, a) => { const q = clamp(a / 0.8); for (let i = 0; i < 5; i++) { const ar = arc(q, 0, 1, f.x - 80 + i * 40, L1 - 330, f.x + 200 + i * 90, L1 - 30, 160 + 60 * i); X.save(); X.translate(ar.x, ar.y); X.rotate(q * (3 + i)); rr(-22, -80, 44, 160, 10, '#c8783a', 5); X.restore(); } };
FXD.veggies = (f, t, a) => {
  const k = E.o(clamp(a / 1.3)), x = f.x, L = L1;
  // the mound (in front of the pod)
  X.beginPath(); X.ellipse(x, L + 6, 340 * (0.4 + 0.6 * k), 280 * k, 0, Math.PI, TAU); sty('#8a5a2a', 7); X.fill(); X.stroke();
  for (let i = 0; i < 26; i++) { const h1 = hash(i * 3.1), h2 = hash(i * 7.3), ang = Math.PI + h1 * Math.PI, rr2 = (0.2 + 0.75 * h2), px = x + Math.cos(ang) * 320 * rr2 * (0.4 + 0.6 * k), py = L + Math.sin(ang) * 260 * rr2 * k; if (py > L) continue;
    if (i % 3 === 0) { X.save(); X.translate(px, py); X.rotate(h1 * 6); poly([-14, -10, 14, -10, 0, 50], '#ff8a2a', 4); X.restore(); } else if (i % 3 === 1) ell(px, py, 26, 20, '#c8945a', 4, h1 * 3); else circ(px, py, 22, '#b04ac8', 4); }
  // falling ones
  for (let i = 0; i < 16; i++) { const q = clamp((a - i * 0.06) / 0.7); if (q <= 0 || q >= 1) continue; const ar = arc(q, 0, 1, x - 60 + hash(i) * 120, L - 360, x - 260 + hash(i * 5) * 520, L - 60 - hash(i + 2) * 120, 120); if (i % 2) { X.save(); X.translate(ar.x, ar.y); X.rotate(q * 8); poly([-14, -10, 14, -10, 0, 50], '#ff8a2a', 4); X.restore(); } else ell(ar.x, ar.y, 26, 20, '#c8945a', 4, q * 6); }
};
FXD.worms = (f, t, a, k) => { const q = Math.sin(Math.PI * k); for (const [x, y, ph] of [[-1350, L1 - 640, 0], [-300, L1 - 900, 1], [200, L1 - 560, 2], [1250, L1 - 880, 3], [-650, L1 - 980, 4]]) { X.save(); X.beginPath(); X.rect(x - 200, y - 100, 400, 200); X.clip(); dpWormlet(x - 90 + 80 * q, y, t, 1, ph); X.restore(); ell(x - 60, y, 26, 34, '#3a1808', 0); } };
FXD.potato = (f, t, a, k) => {
  let x, y, r = a * 10;
  if (f.end === 'back' && k >= 1) return;
  const p = arc(t, f.t0, f.t1, f.x0, f.y0, f.x1, f.y1, f.h); x = p.x; y = p.y;
  ell(x, y, 26, 20, '#c8945a', 4, r);
};
// potato after-flights (bounce up off the pan, or back into Grim's face, or rolling on the floor)
FX.filter(f => f.type === 'potato').forEach(f => { if (f.end === 'up') fx('potato2', f.t1, f.t1 + 0.8, { x0: f.x1, y0: f.y1, x1: f.x1 + 300, y1: L1 - 30, h: 380 }); if (f.end === 'back') fx('potato2', f.t1, f.t1 + 0.45, { x0: f.x1, y0: f.y1, x1: f.x2, y1: f.y2, h: 140 }); if (f.end === 'floor') fx('potato2', f.t1, f.t1 + 1.2, { x0: f.x1, y0: f.y1, x1: f.x1 + 120, y1: f.y1, h: 30 }); });
FXD.potato2 = (f, t, a) => { const p = arc(t, f.t0, f.t1, f.x0, f.y0, f.x1, f.y1, f.h); ell(p.x, p.y, 26, 20, '#c8945a', 4, a * 12); };
QA_IGNORE.push({ check: 'floating', who: 'pip', t0: 6.9, t1: 9.0 }, { check: 'sunk', who: 'pip', t0: 6.9, t1: 9.0 });
QA_IGNORE.push({ check: 'teleport', who: 'grim', t0: BURST - 0.1, t1: BURST + 0.3 }); // Grim bursts out of the ground in his pod
