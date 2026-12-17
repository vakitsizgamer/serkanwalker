'use strict';
// ===========================================================================
//  s2 · layer 2, fossils (bone xylophone, Grim hides in the T-rex skull, the skeleton collapses on him)
//       and layer 3, crystal caves (Grim's echo wakes the bats, they carry HIM off and drop him in the lake).
// ===========================================================================
// ------------------------------- descent 2 → fossils ----------------------------------------
const L2 = LN[2], TREX_X = 700, SKULL = [TREX_X + 420, L2 - 760];
const tM2 = moleDescend(T_DIG2, 1, -560, 3.2);
tailRide(P, tM2 - P.t);
P.set({ on: undefined, noLean: undefined }).fall(-360, L2).hands(null, 0.2).expr('happy');
const T_ARR2 = P.t;
gauge(T_DIG2, T_ARR2 + 3); music(T_DIG2, T_ARR2, 'build');
card(T_ARR2 + 0.3, 2, 2);
// Grim lands first, leaves the pod and sneaks up the skeleton's spine into the skull
const spineAt = u => [TREX_X + lerp(-760, 300, u), L2 - 420 - 260 * Math.sin(u * 1.9) - (u > 0.8 ? (u - 0.8) * 500 : 0) - 26];
{
  const [tx, ty] = spineAt(0);
  G.at(tLand2 + 0.4).set({ on: undefined, noLean: undefined }).expr('evil').jumpTo(tx, ty, { h: 320, on: 'spine' });
  const t0 = G.t, d = 2.8; G.set({ on: 'spine', noLean: true }).path(d, t => { const k = seg(t, t0, t0 + d), [x, y] = spineAt(0.93 * E.sm(k)); return { x, y: y + Math.abs(Math.sin(k * 30)) * -8 }; });
  G.set({ noLean: undefined }).jumpTo(SKULL[0] - 30, SKULL[1] + 40, { h: 90, on: 'skull' }).hide();
}
const T_HID = G.t;
POD.at(Math.max(POD.t, tLand2 + 0.3)).set({ lights: 0 });
// Pip finds the skeleton and plays its ribs like a xylophone
const RIBX = i => TREX_X - 260 + i * 70;
{
  P.at(T_ARR2 + 0.7).expr('excited').vo('gasp', { pitch: 1.15 }).look([TREX_X, L2 - 600]);
  MOLE.at(T_ARR2 + 0.8).set({ expr: 'joy', hands: 'up' });
  P.at(T_ARR2 + 1.5).look(null).hopTo(RIBX(0) - 30, { h: 80 });
  const notes = [1, 1.12, 1.26, 1.33, 1.5, 1.68];
  for (let i = 0; i < 6; i++) { P.hopTo(RIBX(i) - 30 + 6, { h: 230, d: 0.46, antic: false }); const tap = P.t - 0.23; AT(P, tap - 0.05, p => p.hands([[-0.4, -1.3], [0.4, -1.4]], 0.06).hands(null, 0.12, 0.18)); cue(tap, 'xylo', 0.9, notes[i]); fx('rib', tap, tap + 0.35, { i }); }
  P.expr('joy').wait(0.2).vo('yay').hands([[-1.1, -0.7], [1.1, -0.7]], 0.2).wait(0.6).hands(null, 0.2);
  MOLE.at(T_ARR2 + 2.0).set({ hands: 'cheer', expr: 'laugh' }).wait(3.6).set({ hands: 'rest', expr: 'happy' });
  music(T_ARR2, T_ARR2 + 6, 'happy');
}
const T_ROAR = Math.max(P.t + 0.3, T_HID + 0.4);
// the skull "comes alive" — Grim works the jaw and growls; they hide, then Pip spots the flame tuft
{
  cue(T_ROAR, 'growl', 1, 0.62); cue(T_ROAR + 0.6, 'growl', 0.9, 0.55); addShake(T_ROAR, 10, 0.8);
  P.at(T_ROAR + 0.1).expr('scared').vo('scream', { d: 0.6 }).run(-480, { h: 30 }).face(1).expr('scared');
  MOLE.at(T_ROAR + 0.15).set({ expr: 'scared', hands: 'up' }).hop(0.5, -640, L2, 60).set({ flip: 1 }).shake(1.6, 4);
  AT(G, T_ROAR + 1.4, g => g.vo('laugh', { n: 5, pitch: 0.9 }));
  P.at(T_ROAR + 2.6).expr('confused').look([SKULL[0], SKULL[1] - 120]).wait(0.8).expr('determined').look(null);
  music(T_ROAR - 0.5, T_ROAR + 2.5, 'tension');
}
// Pip sneaks to the tail and pulls the last bone: the whole skeleton collapses on Grim
const T_PULL = T_ROAR + 6.2;
{
  P.at(T_ROAR + 3.6).walkTo(-60, { d: 1.4, gain: 0.15 }).face(1);
  const [tx] = spineAt(0);
  P.at(T_PULL - 1.0).jumpTo(tx - 10, L2, { h: 220, d: 0.5 }).hands([[-0.25, -1.45], [0.25, -1.45]], 0.1).expr('strain').vo('strain', { d: 0.6 });
  AT(P, T_PULL - 0.5, p => p.path(0.45, t => ({ x: tx - 10 - Math.sin(t * 60) * 4, y: L2 })));
  P.at(T_PULL).knockback(-220, { h: 90, y: L2, spin: 0, expr: 'shock', bounces: 1 }).hands(null, 0.3);
  item(PITEM, T_PULL, 'bone'); cue(T_PULL, 'pop', 1); cue(T_PULL + 0.25, 'rattle', 1); cue(T_PULL + 0.6, 'crash', 0.8); addShake(T_PULL + 0.6, 18, 0.6);
  // Grim falls out of the skull into the bone heap, the skull lands on his head
  G.at(T_PULL + 0.3).teleport(SKULL[0] - 30, SKULL[1] + 40).show().set({ on: undefined }).expr('shock').vo('scream', { d: 0.7 });
  G.fall(1000, L2).set({ dizzy: 1 }); G.set({ dizzy: undefined }, G.t + 2.2);
  GHAT.push([T_PULL + 1.35, 'skull']); cue(T_PULL + 1.35, 'bonk', 1); cue(T_PULL + 0.95, 'thud', 1);
  P.at(T_PULL + 1.6).expr('laugh').vo('laugh'); MOLE.at(Math.max(MOLE.t, T_PULL + 1.7)).set({ expr: 'laugh', hands: 'cheer' });
  music(T_PULL - 2.6, T_PULL + 6, 'sneaky');
}
const TREXK = t => E.i2(seg(t, T_PULL + 0.15, T_PULL + 1.3));
// Grim whistles for his pod, it hops over, he jumps in and drills down; Pip and the mole follow
const T_WH2 = T_PULL + 4.0;
{
  G.at(T_WH2 - 0.6).expr('angry').vo('grr', { d: 0.5 }).hands([[-0.25, -0.1], [0.3, -0.15]], 0.15).cue('beep', 0.8, 1.6).wait(0.5).hands(null, 0.2);
  POD.at(T_WH2).set({ lights: 1, spin: 1 }).hop(0.55, -350, L2 - POD_SEAT, 220).hop(0.55, 380, L2 - POD_SEAT, 220).hop(0.55, 1000, L2 - POD_SEAT, 200).set({ spin: 0 });
  for (let k = 0; k < 3; k++) cue(T_WH2 + 0.55 * (k + 1), 'thud', 0.6);
  G.at(T_WH2 + 1.15).jumpTo(1000, L2 - POD_SEAT, { h: 140, d: 0.5, on: 'pod' });
}
const tIn2 = G.t, tLand3 = podDescend(T_WH2 + 2.1, 2, 1000, 1000, 3.0);
gRide(tIn2, tLand3);
P.at(T_PULL + 3.4).wait(0.1); item(PITEM, T_WH2 + 0.6, 'sandwich');
P.at(T_WH2 + 0.4).expr('happy').hands([[-1.1, 0.3], [1.2, -0.6]], 0.15).cue('whoosh', 0.5).wait(0.3).hands(null, 0.2);
fx('boneToss', T_WH2 + 0.55, T_WH2 + 1.3, {});
MOLE.at(Math.max(MOLE.t, T_WH2 + 1.0)).set({ expr: 'determined', hands: 'rest' }).hop(0.5, -200, L2, 100);
P.at(T_WH2 + 1.6).jumpTo(-200, L2 - 300, { h: 120, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15).expr('excited');
const T_DIG3 = P.t + 0.05;

// ------------------------------- descent 3 → crystal caves -----------------------------------
const L3 = LN[3], LAKE = [-1500, -330], BATS = 12;
const tM3 = moleDescend(T_DIG3, 2, -200, 3.2);
tailRide(P, tM3 - P.t);
P.set({ on: undefined, noLean: undefined }).fall(0, L3).hands(null, 0.2).expr('touched');
const T_ARR3 = P.t;
gauge(T_DIG3, T_ARR3 + 3); music(T_DIG3, T_ARR3, 'build');
card(T_ARR3 + 0.3, 3, 3); music(T_ARR3, T_ARR3 + 4.5, 'night');
const T_ECHO = T_ARR3 + 4.6, T_LIFT = T_ECHO + 4.0, T_DROP = T_LIFT + 3.3;
{
  // awe, then tiptoe under the sleeping bats
  MOLE.at(T_ARR3 + 0.4).set({ expr: 'joy', hands: 'up' }).wait(1.2).set({ expr: 'happy', hands: 'hold' });
  P.at(T_ARR3 + 0.6).vo('gasp', { pitch: 1.2 }).look([-700, L3 - 300]).wait(1.0).look([200, dpTop(3) + 150]).expr('happy');
  P.at(T_ARR3 + 2.4).look(null).walkTo(220, { d: 1.6, gain: 0.12 }); MOLE.at(T_ARR3 + 2.5).hop(1.5, 20, L3, 20);
  // Grim (skull helmet) cups his hands and roars to wake the bats on Pip
  G.at(Math.max(G.t, tLand3 + 0.4)).expr('evil');
  AT(G, T_ECHO - 0.9, g => g.expr('evil').hands([[-0.55, 0.25], [0.55, 0.25]], 0.25));
  AT(G, T_ECHO, g => g.expr('angry').impact(0.2).hands(null, 0.3, 1.0)); cue(T_ECHO, 'echo_grr', 1.2, 0.8); fx('echo', T_ECHO, T_ECHO + 1.6, { x: 1000, y: L3 - POD_SEAT - GR });
  P.at(T_ECHO + 0.1).expr('shock').look([200, dpTop(3) + 100]); MOLE.at(T_ECHO + 0.1).set({ expr: 'shock', hands: 'rest' });
  cue(T_ECHO + 1.0, 'flaps', 1); cue(T_ECHO + 2.2, 'flaps', 1); cue(T_ECHO + 3.4, 'flaps', 1);
  P.at(T_ECHO + 1.4).expr('scared').vo('uhoh').impact(0.25); MOLE.at(T_ECHO + 1.4).set({ expr: 'scared', hands: 'up' }).shake(1.4, 4);
  // …but the bats love Grim's skull helmet: they swarm him and lift him out of the pod
  P.at(T_ECHO + 3.2).expr('confused').look([1000, L3 - 500]); MOLE.at(T_ECHO + 3.2).set({ expr: 'confused', hands: 'rest' });
  AT(G, T_ECHO + 2.6, g => g.expr('shock').vo('whoa'));
}
// Grim: pod → carried off by the bats → dropped into the lake → spits out a fish → climbs out
{
  const g0 = [1000, L3 - POD_SEAT];
  G.at(T_LIFT).set({ on: 'bats', noLean: true });
  const t0 = T_LIFT; G.path(3.3, t => { const k = seg(t, t0, t0 + 3.3); const x = lerp(g0[0], -900, E.io(seg(k, 0.25, 1))), y = g0[1] - 620 * E.o(seg(k, 0, 0.3)) + Math.sin(k * 20) * 18 - 80 * Math.sin(Math.PI * seg(k, 0.3, 1)); return { x, y, air: true, rot: Math.sin(t * 9) * 0.15 }; });
  G.vo('scream', { d: 1.4, dt: -2.6 }).expr('scared', -3.0);
  G.set({ on: 'water', noLean: undefined }).fall(-900, L3 + 150, { land: 0.4, landSfx: 'splash_big' });
  fx('splash', G.t, G.t + 1.4, { x: -900, y: L3 + 30 }); addShake(G.t, 10, 0.4);
  GITEM.push([G.t + 1.4, 'fishmouth']); cue(G.t + 1.4, 'squish', 0.7);
  G.expr('shock').wait(1.0).expr('confused').wait(0.8).expr('shock').cue('slurp', 0.7).wait(1.0).expr('angry').cue('spit', 1).impact(0.2);
  GITEM.push([G.t, null]); fx('fishFly', G.t, G.t + 0.9, { x: -900, y: L3 - 120 });
}
const T_OUT3 = G.t + 0.4;
{
  P.at(T_DROP + 0.8).expr('laugh').vo('laugh'); MOLE.at(T_DROP + 0.9).set({ expr: 'laugh', hands: 'cheer' });
  // Grim wades out, dripping, whistles for the pod again
  G.at(T_OUT3).set({ on: undefined }).jumpTo(-260, L3, { h: 160 }).set({ wet: 1 }).expr('angry');
  G.cue('beep', 0.8, 1.6).hands([[-0.25, -0.1], [0.3, -0.15]], 0.15).wait(0.5).hands(null, 0.2);
  POD.at(G.t).set({ spin: 1 }).hop(0.6, 400, L3 - POD_SEAT, 220).hop(0.6, -260, L3 - POD_SEAT, 220).set({ spin: 0 });
  G.at(POD.t - 0.45).jumpTo(-260, L3 - POD_SEAT, { h: 120, d: 0.45, on: 'pod' });
}
const tLand4 = podDescend(POD.t + 0.3, 3, -260, -400, 3.0);
gRide(G.t, tLand4);
MOLE.at(Math.max(MOLE.t, T_OUT3 + 0.6)).set({ expr: 'determined', hands: 'rest' }).hop(0.5, 420, L3, 100);
P.at(Math.max(P.t, T_OUT3 + 0.8)).jumpTo(420, L3 - 300, { h: 120, on: 'ride' }).hands([[-0.45, 1.05], [0.45, 1.05]], 0.15).expr('excited');
const T_DIG4 = P.t + 0.05;

// ------------------------------- bats -------------------------------------------------------
const BAT_HANG = i => [-260 + i * 105 + (i % 2) * 30, dpTop(3) + 120 + (i % 3) * 30];
function batAt(i, t) {
  const h = BAT_HANG(i), ph = i * 0.52;
  if (t < T_ECHO + 0.9 + i * 0.05) return { x: h[0], y: h[1], hang: true, awake: t > T_ECHO + 0.4 };
  const gs = TRACKS.grim.posAt(Math.min(t, T_DROP)), gx = gs.x, gy = gs.y - GR * 2;
  const swirl = (cx, cy, r) => [cx + Math.cos(t * 5 + ph * 2) * r, cy + Math.sin(t * 7 + ph * 3) * r * 0.45];
  const a = T_ECHO + 0.9 + i * 0.05, b = T_ECHO + 3.2, c = T_LIFT, d = T_DROP, e = T_DROP + 2.2;
  if (t < b) { const k = E.io(seg(t, a, a + 1.2)), s = swirl(220, L3 - 380, 320); return { x: lerp(h[0], s[0], k), y: lerp(h[1], s[1], k) }; }
  if (t < c) { const k = E.io(seg(t, b, b + 0.8)), s0 = swirl(220, L3 - 380, 320), s1 = [gx + Math.cos(ph * 5) * 130, gy - 40 + Math.sin(ph * 5) * 60]; return { x: lerp(s0[0], s1[0], k), y: lerp(s0[1], s1[1], k) }; }
  if (t < d) return { x: gx + Math.cos(ph * 5) * 130 + Math.sin(t * 9 + i) * 10, y: gy - 60 + Math.sin(ph * 5) * 50 - 30 };
  const k = E.io(seg(t, d, e)), s1 = [gx + Math.cos(ph * 5) * 130, gy - 90]; if (k >= 1) return { x: h[0], y: h[1], hang: true };
  return { x: lerp(s1[0], h[0], k), y: lerp(s1[1], h[1], k) - Math.sin(Math.PI * k) * 300 };
}

// ------------------------------- s2 drawing --------------------------------------------------
BACK.push((t, c) => {
  if (near(2, c)) {
    const k = TREXK(t), gs = TRACKS.grim.posAt(t);
    let skullAt = null, skullRot = -0.1; const qs = seg(t, T_PULL + 0.4, T_PULL + 1.35);
    if (qs > 0) { const a = arc(qs, 0, 1, SKULL[0], SKULL[1], 1000, L2 - GR * 1.9, 120); skullAt = [a.x, a.y]; skullRot = -0.1 + qs * 6.2; }
    const live = t >= T_HID && t < T_PULL + 0.3, jaw = live && t > T_ROAR - 0.3 ? Math.abs(Math.sin((t - T_ROAR) * 9)) * (t < T_ROAR + 1.4 ? 1 : 0.2) : 0;
    dpTrex(TREX_X, L2, t, { k, heap: [1000, L2], skull: t < T_PULL + 1.35, skullAt, skullRot, jaw, ribHit: RIBHIT(t), tailGone: t >= T_PULL });
    if (live) { for (const sx of [-1, 1]) dpGlowDot(SKULL[0] - 80 + sx * 0, SKULL[1] - 50, 60, '255,60,60', 0.8); if (t > T_ROAR + 2.2) { X.save(); X.translate(SKULL[0] - 40, SKULL[1] - 110 + Math.sin(t * 6) * 4); X.rotate(Math.sin(t * 5) * 0.2); X.beginPath(); X.moveTo(-16, 8); X.quadraticCurveTo(-22, -28, 2, -42); X.quadraticCurveTo(-6, -22, 12, -24); X.quadraticCurveTo(10, -10, 18, 6); X.closePath(); sty('#5a1420', 5); X.fill(); X.stroke(); X.restore(); } }
  }
  if (near(3, c)) { for (let i = 0; i < BATS; i++) { const b = batAt(i, t); if (b.hang) dpBat(b.x, b.y, 0.85, t, { hang: true, awake: b.awake }); } }
});
FRONT.push((t, c) => {
  if (!near(3, c)) return;
  for (let i = 0; i < BATS; i++) { const b = batAt(i, t); if (!b.hang) dpBat(b.x, b.y, 0.85, t, { ph: i }); }
  dpLiquid(LAKE[0] - 200, LAKE[1], L3 + 30, t, ['rgba(80,200,255,.78)', 'rgba(30,60,170,.92)'], { amp: 6, glow: '90,220,255' });
  const gs = TRACKS.grim.posAt(t), inLake = t > T_DROP && t < T_OUT3;
  for (let k = 0; k < 7; k++) { const a = t * 0.9 + k * 0.9, r = inLake ? 160 + 40 * Math.sin(t * 2 + k) : 380, cx = inLake ? gs.x : -900 + Math.sin(t * 0.3 + k) * 300, cy = L3 + 150 + (inLake ? 0 : k * 20); dpFish(cx + Math.cos(a) * r, cy + Math.sin(a) * 50 + (k % 3) * 30, 0.7, Math.sin(a) > 0 ? -1 : 1, t, k % 2 ? '#5af0d8' : '#ffd25a', k); }
});
const RIBHIT = t => { for (const f of FX) if (f.type === 'rib' && t >= f.t0 && t < f.t1) return f.i; return -1; };
FXD.rib = () => {};
FXD.boneToss = (f, t, a, k) => { const ar = arc(k, 0, 1, -330, L2 - 200, -1100, L2 - 20, 300); X.save(); X.translate(ar.x, ar.y); X.rotate(k * 12); rr(-60, -14, 120, 28, 14, '#f4e6c8', 5); circ(-60, 0, 20, '#f4e6c8', 5); circ(60, 0, 20, '#f4e6c8', 5); X.restore(); };
FXD.echo = (f, t, a) => { for (let i = 0; i < 4; i++) impactRing(f.x - 60, f.y, f.t0 + i * 0.3, t, 900, '#c8a8ff', 0.9); };
FXD.splash = (f, t, a) => { droplets(f.x, f.y, f.t0, t, 26, 900, 11, 1.3, 2600, 1.4); ripples(f.x, f.y + 6, f.t0, t, 3, 320); };
FXD.fishFly = (f, t, a, k) => { const ar = arc(k, 0, 1, f.x + 40, f.y, f.x - 400, L3 + 60, 300); X.save(); X.translate(ar.x, ar.y); X.rotate(k * 10); dpFish(0, 0, 0.6, 1, t); X.restore(); };
QA_IGNORE.push({ check: 'floating', who: 'grim', t0: T_ARR2 - 3, t1: T_PULL + 0.5 }, { check: 'floating', who: 'grim', t0: T_LIFT - 0.2, t1: T_OUT3 + 0.2 }, { check: 'sunk', who: 'grim', t0: T_DROP, t1: T_OUT3 + 0.2 });

// ------------------------------- camera (s2) -------------------------------------------------
fol(T_DIG2 - 0.3, t => [...molePt(300)(t), ...pipPt(200)(t)], { size: 0.5, follow: 0.25, ease: 0.6 });
fol(tLand2 - 0.1, grimPt(240), { size: 0.36, follow: 0.3 });
shot(T_ARR2 - 0.25, { x: 250, y: L2 - 470, z: 0.66 });
fol(T_ARR2 + 1.3, t => [...pipPt(220)(t), [TREX_X - 60, L2 - 520, 120]], { size: 0.42, follow: 0.4, ease: 0.8 });
shot(T_ARR2 + 3.2, { x: 470, y: L2 - 520, z: 0.92, ease: 1.0 });
shot(T_ROAR - 0.35, { x: SKULL[0] - 60, y: SKULL[1] - 20, z: 1.45 });
shot(T_ROAR + 0.8, { x: 100, y: L2 - 420, z: 0.78 });
fol(T_ROAR + 2.6, both(pipPt(220), () => [[SKULL[0] - 40, SKULL[1] - 120, 100]]), { size: 0.5, follow: false, ease: 0.8 });
fol(T_ROAR + 3.6, pipPt(240), { size: 0.36, follow: 0.4, ease: 0.6 });
shot(T_PULL + 0.2, { x: 450, y: L2 - 470, z: 0.72 });
fol(T_PULL + 1.6, both(grimPt(230), pipPt(200)), { size: 0.5, follow: false, ease: 0.6 });
fol(T_WH2 - 0.6, t => [...podPt(300)(t), ...grimPt(220)(t)], { size: 0.5, follow: 0.3, ease: 0.6 });
fol(T_WH2 + 2.0, t => [...podPt(300)(t), ...molePt(300)(t)], { size: 0.58, follow: 0.3, ease: 0.8 });
fol(T_DIG3 + 0.5, t => [...molePt(300)(t), ...pipPt(200)(t)], { size: 0.5, follow: 0.25, ease: 0.8 });
shot(T_ARR3 - 0.25, { x: -150, y: L3 - 480, z: 0.62 });
fol(T_ARR3 + 2.2, both(pipPt(230), molePt(230)), { size: 0.4, follow: 0.5, ease: 0.8 });
shot(T_ECHO - 1.0, { on: ['grim'], size: 'close', follow: 0.2 });
shot(T_ECHO + 0.9, { x: 480, y: L3 - 520, z: 0.72 });
fol(T_LIFT - 0.4, grimPt(330), { size: 0.4, follow: 0.35, ease: 0.6 });
shot(T_DROP + 0.05, { x: -650, y: L3 - 280, z: 0.95 });
fol(T_DROP + 2.2, grimPt(220), { size: 0.4, follow: false, ease: 0.6 });
shot(T_DROP + 4.6, { x: -200, y: L3 - 380, z: 0.8, ease: 0.6 });
fol(T_OUT3 + 1.0, t => [...podPt(300)(t), ...molePt(300)(t)], { size: 0.58, follow: 0.3, ease: 0.8 });
