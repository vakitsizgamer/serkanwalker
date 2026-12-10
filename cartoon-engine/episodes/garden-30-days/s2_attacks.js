'use strict';
// ===========================================================================
//  DAYS 7–20: Grim attacks the treehouse, and every scheme backfires.
//  Day 7 the hose · day 10 the leaf blower · day 14 the robot vacuum · day 17 the tire swing · day 20 the night saw
// ===========================================================================
const TH = 1680;                                                     // treehouse door (Pip hides here)
const MAT = [1720, 1900];                                            // dark doormat at the foot of the ladder (day 14 on)
const door = (t, open, d = 0.3) => hold2('door', t, open ? 0 : 1, t + d, open ? 1 : 0, open ? 'o' : 'i');
const thDoorA = (t, open, d = 0.3) => hold2('thDoor', t, open ? 0 : 1, t + d, open ? 1 : 0);
function timeOfHour(h, t0) { for (let t = t0; t < t0 + 300; t += 0.01) if (hourAt(t) >= h) return t; return null; }
// time-lapse to hour h1 (wide shot); if a new day starts during it, cut to the tally board as the mark appears
function dayLapse(t0, d, h1, o = {}) {
  d *= 1.6;                                                          // long-form pacing: let the time-lapses breathe
  clockTo(t0, t0 + d, h1, 'io'); music(t0, t0 + d, 'hang');
  shot(t0, { x: 1250, y: 1160, z: 0.68, ease: o.ease != null ? o.ease : 1.2 });
  const hx = Math.floor((h1 - 6) / 24) * 24 + 6, tc = h1 - hx < 6 && o.board !== false ? timeOfHour(hx, t0) : null;
  if (tc) { shot(tc - 0.8, { x: 1560, y: 1395, z: 1.75 }); cue(tc, 'scratch', 0.6); }
  return t0 + d;
}
function pipOut(t, x) { thDoorA(t, true); P.at(t + 0.2).show(); if (x != null && Math.abs(x - TH) > 1) P.hopTo(x, { n: 1, d: 0.45, y: PL, on: 'plat' }); thDoorA(P.t + 0.1, false); return P; }
function pipIn() { P.hopTo(TH, { n: 1, d: 0.45, y: PL, on: 'plat' }); thDoorA(P.t - 0.1, true); P.wait(0.2).hide(); thDoorA(P.t + 0.1, false); return P; }
function grimOut(t) { door(t, true); G.at(t + 0.25); outOfHouse(G, DOORX + 70); G.face(1); door(t + 1.3, false); return G; }
function grimHome(o = {}) { G.hopTo(DOORX + 70, o); const t = G.t; door(t - 0.2, true); G.wait(0.25).hide(); intoHouse(G); door(G.t + 0.2, false); return G; }
function bob(tr, x0, d, y = 1700) { const t0 = tr.t; tr.path(d, t => ({ x: x0 + Math.sin((t - t0) * 2) * 10, y: y + Math.sin((t - t0) * 3.2) * 6, rot: Math.sin((t - t0) * 2.3) * 0.08 })); return tr; }
// world props drawn by s9
const HOSE = { vis: [[0, 0]], amt: [[0, 0]], tgt: [[0, 'pip']], loose: [[0, 0]] };
const hk = (n, t, v, e) => HOSE[n].push([t, v, e]);
const VAC = { vis: [[0, 0]], x: [[0, 120]], dir: [[0, 1]], mood: [[0, 'calm']], eyes: [[0, 0]], shake: [[0, 0]], turbo: [[0, 0]], sq: [] };
const vk = (n, t, v, e) => VAC[n].push([t, v, e]);
const UMB_STAND = [];                                                // [t0, t1, x]: a closed umbrella planted in the lawn
const MARSH = [];                                                    // flying marshmallow: [t0, t1, x0, y0, x1, y1]
const BUCKET = { hang: [[0, 0]], fall: null };                       // rain bucket hanging under the platform
const PLANKS = [];                                                   // [t, x]: woodpile avalanche onto x
const APPLES = [];                                                   // [t0, t1, x0, y0, x1, y1]: falling apples
const BIRD = [];                                                     // [t0, t1, fn(t) → {x, y, flap}]
let SWING_FN = null;                                                 // tire swing angle during Grim's ride

// ------------------------------- DAY 7 (the hose) ------------------------------------
const D7 = dayLapse(END3 - 0.8, 4.4, 152);
key('lamp', D7 - 0.5, 0);
pipOut(D7 + 0.3, 1560); P.face(-1).expr('happy').cue('yawn', 0.6, 1.1).pose({ sy: 1.12, sx: 0.92 }, 0.6).vo('hum', { g: 0.6, dt: 0.2 }).wait(0.8);
P.hopTo(1420, { n: 1, d: 0.45, y: PL, on: 'plat' }).face(-1).expr('sleep').set({ sy: 0.94, sx: 1.04 }).vo('hum', { g: 0.5, dt: 0.6 });
const G7 = D7 + 2.6;
grimOut(G7); G.expr('evil').set({ hold: HOLD.nozzle(1, -0.15) }).hands(G.handPose(1, 1.2, -0.2), 0.2);
hk('vis', G7 + 0.25, 1);
G.vo('laugh', { n: 2, g: 0.35, dt: 0.4 }).walkTo(880, { d: 2.8 }).look('pip');
const AIM7 = G.t + 0.3;
G.at(AIM7).hands(G.handPose(1, 1.3, -0.8), 0.15).set({ hold: HOLD.nozzle(1, -0.55) }).expr('evil').vo('laugh', { n: 2, g: 0.4 });
const SP1 = AIM7 + 0.7;
hk('amt', SP1, 0); hk('amt', SP1 + 0.15, 1); cue(SP1, 'spray', 0.9);
P.at(SP1 + 0.25).set({ sy: undefined, sx: undefined }).expr('shock').set({ wet: 1 }).impact(0.3).vo('whoa', { pitch: 1.1 }).wait(0.5).expr('scared').vo('scream', { d: 0.5 });
P.hopTo(TH, { n: 2, d: 0.6, y: PL, on: 'plat' }); thDoorA(P.t - 0.15, true); P.wait(0.1).hide().set({ wet: undefined }); thDoorA(P.t + 0.1, false);
const IN7 = P.t;
G.at(SP1 + 0.6).expr('laugh').vo('laugh', { n: 8, dt: 0.2 });
hk('tgt', IN7, [1470, 890]); hk('amt', IN7 + 1.6, 1); hk('amt', IN7 + 1.9, 0);
G.at(IN7 + 2.0).expr('happy').vo('hmph', { pitch: 1.1 }).hands(G.handPose(1, 1.2, -0.2), 0.2).set({ hold: HOLD.nozzle(1, -0.15) }).wait(0.3).face(-1).walkTo(830, { d: 0.5 });
const UM1 = IN7 + 2.6;
thDoorA(UM1, true); P.at(UM1 + 0.2).show().face(-1).expr('evil').set({ hold: HOLD.umbrella(0, -0.45) }).hands(P.handPose(0, 1.0, -0.9), 0.15).cue('pop', 0.6).hopTo(1430, { n: 2, d: 0.6, y: PL, on: 'plat' });
thDoorA(UM1 + 0.9, false);
P.wait(0.2).expr('tongue').cue('raspberry', 0.6).wait(0.6);
const SP2 = P.t + 0.5;
G.at(Math.max(G.t, SP2 - 0.9)).face(1).expr('angry').vo('grr', { d: 0.5 }).hands(G.handPose(1, 1.3, -0.8), 0.15).set({ hold: HOLD.nozzle(1, -0.55) });
hk('tgt', SP2, 'umb'); hk('amt', SP2, 0); hk('amt', SP2 + 0.15, 1); cue(SP2, 'spray', 0.9);
P.at(SP2 + 0.3).expr('happy').vo('giggle', { n: 6 }).wait(1.6).expr('excited').cue('ding', 0.6).wait(0.5);
const SHOWER = P.t;
P.set({ hold: undefined }).hands(null, 0.2).cue('pop', 0.5).set({ wet: 1 }).expr('joy').vo('hum', { g: 0.7 }).vo('hum', { g: 0.7, dt: 1.3 });
hk('tgt', SHOWER, 'pip');
fx('bubbles', SHOWER + 0.2, SHOWER + 5.2, { who: 'pip' });
for (let k = 0; k < 6; k++) cue(SHOWER + 0.5 + k * 0.7, 'pop', 0.3, 1.3 + 0.2 * hash(k));
P.path(4.2, t => ({ x: 1430 + Math.sin((t - SHOWER) * 5) * 14, y: PL, rot: Math.sin((t - SHOWER) * 5) * 0.16 })).set({ on: 'plat' });
G.at(SHOWER + 0.6).expr('confused').look('pip').wait(1.2).expr('angry').set({ rage: 1 }).vo('grr', { d: 0.9 }).wait(0.6);
G.jumpTo(880, LANE, { h: 70, face: false }).jumpTo(880, LANE, { h: 70, face: false });
const KINK = G.t;
hk('amt', KINK, 1); hk('amt', KINK + 0.4, 0, 'o'); cue(KINK, 'squish', 0.8); cue(KINK + 0.1, 'drip', 0.6);
P.at(Math.max(P.t, KINK + 0.4)).expr('confused').set({ wet: undefined }).look('grim');
G.at(KINK + 0.2).set({ rage: undefined }).expr('confused').look([980, 1400]).hands(G.handPose(1, 1.25, -0.5), 0.15)
  .set({ hold: HOLD.nozzle(1, t => -0.3 + Math.sin(t * 22) * 0.3) }).cue('rattle', 0.5).wait(1.1);
G.hands(G.handPose(1, 0.95, -1.2), 0.2).set({ hold: HOLD.nozzle(1, Math.PI - 0.5) }).look([960, 1440]).wait(1.4).vo('huh', { pitch: 0.9 }).wait(0.4);
G.hopTo(830, { n: 1, d: 0.35, face: false, h: 40 });
const BLAST = G.t;
hk('tgt', BLAST, 'face'); hk('amt', BLAST, 0); hk('amt', BLAST + 0.08, 1); cue(BLAST, 'spray', 1.1, 0.8); addShake(BLAST, 10);
G.set({ hold: undefined, wet: 1 }).hands(null, 0.1).knockback(-470, { h: 140, d: 0.7 }).set({ steam: 1 }).expr('sad');
const LOOSE7 = BLAST + 0.1;
hk('loose', LOOSE7, 1); hk('tgt', LOOSE7, 'grim');
G.vo('oof', { dt: 0.4 }).vo('oof', { dt: 1.1 }).vo('oof', { dt: 1.9 }).impact(0.2, 0.4).impact(0.2, 1.1).impact(0.2, 1.9).wait(2.6).set({ dizzy: 1 });
hk('amt', BLAST + 3.0, 1); hk('amt', BLAST + 3.4, 0);
P.at(BLAST + 0.4).expr('laugh').vo('laugh', { n: 9 }).wait(2.2).expr('joy').wait(0.6); pipIn();
G.wait(0.8).set({ dizzy: undefined, steam: 0.5 }).expr('angry').vo('grr', { d: 0.6 }).wait(0.4).expr('sad');
grimHome({ n: 3, d: 1.2 }); G.set({ wet: undefined, steam: undefined });
const END7 = G.t;
shot(D7, { on: ['pip'], size: 'medium', ease: 1.0, follow: 0.4 });
shot(G7 - 0.1, { on: ['grim'], size: 'medium', follow: 0.5 });
shot(AIM7 - 0.2, { on: ['pip', 'grim'], size: 'wide', ease: 0.9 });
shot(IN7 + 1.9, { on: ['grim'], size: 'medium', ease: 0.6 });
shot(UM1, { on: ['pip'], size: 'medium' });
shot(SP2 - 0.8, { on: ['pip', 'grim'], size: 'wide', ease: 0.6 });
shot(SHOWER - 0.4, { on: ['pip'], size: 'close', ease: 0.6 });
shot(SHOWER + 1.8, { on: ['grim'], size: 'medium' });
shot(KINK + 0.6, { on: ['grim'], size: 'close', ease: 0.5 });
shot(BLAST - 0.05, { on: ['grim'], size: 'medium', follow: 0.25, ease: 0.3 });
shot(BLAST + 2.6, { on: ['pip'], size: 'close' });
shot(BLAST + 3.9, { on: ['grim'], size: 'medium', follow: 0.4 });
music(D7, G7, 'sweet'); music(G7, SP1, 'sneaky'); music(SP1, IN7 + 2, 'chase'); music(IN7 + 2, SP2, 'tension'); music(SP2, KINK, 'happy');
music(KINK, BLAST, 'tension'); music(BLAST + 0.3, END7, 'happy');

// ------------------------------- DAY 10 (campfire · leaf blower) ---------------------
hk('vis', END7 + 0.2, 0); hk('loose', END7 + 0.2, 0);
const D10 = dayLapse(END7 + 0.3, 4.6, 234.5);
pipOut(D10 + 0.2, LAD); P.face(1).set({ hold: HOLD.stick(1, 'marsh', 0) }); climbDown(P, 1.3); P.hopTo(1935, { n: 1, d: 0.45 }).face(1);
UMB_STAND.push([D10 - 1, 0, 1880]);
const FIRE0 = P.t + 0.5;
P.at(FIRE0 - 0.3).hands(P.handPose(0, 1.3, 0.4), 0.15).wait(0.4).hands(null, 0.2);
hold2('fire', FIRE0, 0, FIRE0 + 0.5, 1, 'o'); cue(FIRE0, 'whoosh', 0.6); cue(FIRE0 + 0.1, 'crackle', 0.6);
const ROAST0 = FIRE0 + 0.8;
P.at(ROAST0).expr('happy').set({ hold: HOLD.stick(1, 'marsh', t => clamp((t - ROAST0) / 8) * 0.7), sy: 0.93, sx: 1.04 }).hands(P.handPose(1, 1.25, -0.35), 0.25).vo('hum', { g: 0.6, dt: 0.4 }).wait(1.8).expr('sleep').vo('hum', { g: 0.5 });
const GR10 = ROAST0 + 3.2;
G.at(GR10).set({ inside: undefined }).teleport(2760, LANE).show().face(-1).expr('evil').set({ hold: HOLD.blower(0, 0) }).hands(G.handPose(0, 1.2, -0.1), 0.15);
G.walkTo(2330, { d: 2.2 }).look('pip').wait(0.3).vo('laugh', { n: 3, g: 0.4 });
const BLOW = G.t + 0.4;
const ON10 = t => (t < BLOW ? 0 : 1);
G.at(BLOW - 0.1).set({ hold: HOLD.blower(0, ON10) }).cue('blower', 0.8);
hold2('fire', BLOW + 0.1, 1, BLOW + 0.4, 0); cue(BLOW + 0.2, 'whoosh', 0.8); fx('smoke', BLOW + 0.2, BLOW + 2.2, { x: 2150, y: 1540 });
MARSH.push([BLOW + 0.15, BLOW + 3.0]);
P.at(BLOW + 0.15).set({ hold: HOLD.stick(1, 'none', 0), sy: undefined, sx: undefined }).expr('shock').vo('whoa', { pitch: 1.1 }).impact(0.25);
P.path(0.45, t => { const k = E.o(seg(t, BLOW + 0.15, BLOW + 0.6)); return { x: lerp(1935, 1880, k), y: LANE, rot: -0.3 * Math.sin(Math.PI * k) }; });
const GRAB10 = P.t;
UMB_STAND[UMB_STAND.length - 1][1] = GRAB10;
P.face(1).set({ hold: HOLD.umbrella(1, t => -0.35 + Math.sin(t * 4) * 0.12) }).hands(P.handPose(1, 0.4, -1.5), 0.08).cue('pop', 0.7).cue('whoosh', 0.6, 1.2, 0.1);
const FLY10 = GRAB10 + 0.15;
P.at(FLY10).expr('excited').vo('whoa').path(2.2, t => { const a = arc(t, FLY10, FLY10 + 2.2, 1880, LANE, 1470, PL, 380, 'sm'); return { x: a.x + Math.sin((t - FLY10) * 5) * 18, y: a.y, air: t < FLY10 + 2.2, rot: Math.sin((t - FLY10) * 4) * 0.15 }; });
P.set({ on: 'plat' }).impact(0.2).cue('land_small', 0.6).expr('happy').face(1).vo('giggle', { n: 5 });
const LAND10 = P.t;
MARSH[0].push(LAND10 + 0.9);
P.at(LAND10 + 0.5).hands(P.handPose(0, 1.0, -1.0), 0.15).wait(0.4).set({ hold: HOLD.umbrella(1, 0.5) }).impact(0.08).cue('pop', 0.5).expr('excited');
G.at(BLOW + 0.4).expr('laugh').vo('laugh', { n: 4, g: 0.6 }).wait(1.2).expr('shock').look('pip').wait(1.6).expr('angry').vo('grr', { d: 0.8 });
const TURBO = Math.max(G.t + 0.3, LAND10 + 1.6);
const ON10b = t => (t < TURBO ? 1 : 1.8);
G.at(TURBO).set({ hold: (hp) => { X.save(); X.translate(hp[0][0], hp[0][1] + 10); X.rotate(0.55 + Math.sin(NOW * 50) * 0.04); blower30(0, 0, -1, ON10b(NOW), NOW); X.restore(); }, rot: 0.12 })
  .hands(G.handPose(0, 1.0, -0.7), 0.15).expr('strain').vo('strain', { d: 1.6 }).cue('vac_turbo', 0.8, 1.3);
fx('leaves', TURBO + 0.2, TURBO + 2.2, { x: 1560, y: 820 });
P.at(TURBO + 0.3).set({ hold: HOLD.umbrella(1, t => 0.5 + Math.sin(t * 30) * 0.08) }).hands(P.handPose(1, 0.9, -1.1), 0.15).expr('determined').wait(1.2).expr('happy').vo('hmph', { pitch: 1.2 });
const REC = TURBO + 2.0;
G.at(REC).set({ hold: undefined, rot: undefined }).hands(null, 0.1).expr('scared').vo('scream', { d: 1.4 }).impact(0.3).cue('whoosh', 1);
G.path(1.7, t => { const a = arc(t, REC, REC + 1.7, 2330, LANE, 3650, 1700, 480); return { x: a.x, y: a.y, air: t < REC + 1.7, rot: TAU * 2 * E.o(seg(t, REC, REC + 1.7)) }; });
const SPL10 = G.t;
fx('blowerFly', REC, SPL10 + 0.2, { x0: 2330, x1: 3820 });
G.set({ on: 'water' }).impact(0.3).expr('shock').cue('splash_big', 1); addShake(SPL10, 10);
fx('splash', SPL10, SPL10 + 1.6, { x: 3650, y: 1650 }); fx('sparks', SPL10 + 0.25, SPL10 + 1.6, { x: 3820, y: 1650 }); cue(SPL10 + 0.25, 'glitch', 0.7); cue(SPL10 + 0.3, 'sizzle', 0.6);
bob(G, 3650, 1.4); G.expr('sad').set({ steam: 1 }); bob(G, 3650, 1.6);
const OUT10 = G.t;
G.set({ on: undefined, steam: undefined, wet: 1 }).path(0.7, t => { const a = arc(t, OUT10, OUT10 + 0.7, 3650, 1700, 3180, LANE, 170); return { x: a.x, y: a.y, air: t < OUT10 + 0.7 }; }).impact(0.2).cue('squish', 0.6);
P.at(Math.max(P.t, SPL10 + 0.3)).expr('laugh').vo('laugh', { n: 8 }).wait(1.6).hands(P.handPose(0, 0.55, -0.45), 0.2).expr('chew').cue('munch', 0.6).cue('munch', 0.6, 1.1, 0.45);
MARSH[0].push(P.t + 0.3);
P.wait(1.0).hands(null, 0.2).expr('joy').vo('hum', { g: 0.6 }).wait(1.0).set({ hold: undefined }); pipIn();
G.wait(0.3).cue('shake', 0.6).pose({ rot: 0.15 }, 0.1).pose({ rot: -0.15 }, 0.1).pose({ rot: 0.1 }, 0.1).expr('sad');
const HOME10 = G.t + 0.4;
G.at(HOME10); grimHome({ n: 14, d: 5.2, sfx: 'squish', gain: 0.3 }); G.set({ wet: undefined });
const END10 = G.t;
shot(D10, { on: ['pip'], size: 'medium', follow: 0.4, ease: 1.0 });
shot(FIRE0 - 0.4, { on: ['pip'], pts: () => [[2150, 1500, 120]], size: 'medium' });
shot(GR10 + 0.02, { on: ['grim'], size: 'medium', follow: 0.5 });
shot(BLOW - 0.3, { on: ['pip', 'grim'], size: 'wide', ease: 0.5 });
shot(FLY10 + 0.2, { on: ['pip'], size: 'medium', follow: 0.35, ease: 0.6 });
shot(LAND10 + 1.2, { on: ['grim'], size: 'medium', ease: 0.8 });
shot(TURBO + 0.2, { on: ['pip', 'grim'], size: 'wide', ease: 0.5 });
shot(REC - 0.05, { on: ['grim'], size: 'medium', follow: 0.2, ease: 0.3 });
shot(SPL10 + 1.4, { on: ['pip'], size: 'close' });
shot(SPL10 + 3.6, { on: ['grim'], size: 'medium', follow: 0.4 });
shot(HOME10 + 0.5, { x: 1700, y: 1250, z: 0.6, ease: 1.5 });
music(D10, GR10, 'sweet'); music(GR10, BLOW, 'sneaky'); music(BLOW, LAND10 + 1.2, 'chase'); music(LAND10 + 1.2, REC, 'tension'); music(REC, SPL10, 'frantic'); music(SPL10 + 0.3, END10, 'happy');

// ------------------------------- DAY 12 (the bush disguise) --------------------------
const D12 = dayLapse(END10, 4.8, 274);
pipOut(D12 + 0.2, 1400); P.face(1).set({ hold: HOLD.can(1, t => (t > D12 + 1.6 && t < D12 + 4.6 ? 0.7 : 0)) }).hands(P.handPose(1, 1.25, -0.1), 0.2).expr('happy').vo('hum', { g: 0.6, dt: 0.8 });
fx('water', D12 + 1.8, D12 + 4.5, { who: 'pip' });
const BUSH = (hp, R) => { for (const [x, y, r, c] of [[-0.7, 0.55, 0.62, '#3f9a3a'], [0.7, 0.55, 0.62, '#3f9a3a'], [0, 0.75, 0.7, '#4aa84a'], [-0.45, 0.2, 0.5, '#55b04c'], [0.45, 0.22, 0.5, '#55b04c']]) ell(x * R, y * R, r * R, r * R * 0.85, c, 6); circ(-0.3 * R, 0.4 * R, 7, '#ff6aa0', 3); circ(0.4 * R, 0.6 * R, 7, '#ffd24a', 3); };
const G12 = D12 + 2.4;
grimOut(G12); G.set({ hold: BUSH }).expr('evil').look('pip').cue('cloth', 0.5);
const bushHop = x => G.hopTo(x, { n: 2, d: 0.7, h: 30, sfx: 'cloth', gain: 0.25 });
bushHop(560); G.wait(0.4); bushHop(840); 
const FREEZE1 = G.t + 0.1;
P.at(Math.max(P.t, FREEZE1)).face(-1).expr('confused').look('grim').wait(1.4).face(1).expr('happy');
G.at(FREEZE1).expr('scared').wait(1.6).expr('evil');
bushHop(1150); bushHop(1380);
const FREEZE2 = G.t + 0.1;
P.at(Math.max(P.t, FREEZE2)).face(-1).look('grim').expr('confused').wait(0.9).expr('evil').vo('giggle', { n: 4, g: 0.6 }).wait(0.4);
G.at(FREEZE2).expr('scared').set({ sy: 0.94, sx: 1.04 });
const POUR = P.t + 0.2;
P.at(POUR).hands(P.handPose(0, 1.0, -0.2), 0.2).set({ hold: HOLD.can(0, -1.3) });
fx('pour', POUR + 0.3, POUR + 2.4, { who: 'pip' }); cue(POUR + 0.4, 'drip', 0.7); cue(POUR + 0.8, 'drip', 0.7, 1.1);
G.at(POUR + 0.8).set({ sy: undefined, sx: undefined, wet: 1, steam: 1 }).expr('shock').impact(0.2).cue('sizzle', 0.9).vo('whoa', { g: 0.7 }).wait(1.6).expr('angry');
P.at(POUR + 2.5).set({ hold: undefined }).hands(null, 0.2).expr('laugh').vo('laugh', { n: 6 });
const PECK = POUR + 3.0;
BIRD.push([PECK - 1.4, PECK + 2.6, t => { const g = TRACKS.grim.posAt(t), k = seg(t, PECK - 1.4, PECK), out = seg(t, PECK + 1.9, PECK + 2.6); return { x: lerp(2200, g.x + 10, E.o(k)) + out * 900, y: lerp(700, g.y - GR * 2 - 18, E.sm(k)) - out * 700 + (k >= 1 && out <= 0 ? -Math.abs(Math.sin((t - PECK) * 9)) * 16 : 0), flap: k < 1 || out > 0 }; }]);
cue(PECK, 'chirp', 0.6); for (let k = 0; k < 4; k++) { cue(PECK + 0.3 + k * 0.35, 'tap', 0.6, 1.2); }
G.at(Math.max(G.t, PECK)).look([1380, 1350]).expr('confused');
for (let k = 0; k < 4; k++) G.impact(0.1, 0.3 + k * 0.35 + (PECK - G.t));
G.wait(1.8).expr('angry').vo('grr', { d: 0.7 }).set({ hold: undefined, steam: undefined }).cue('whoosh', 0.7);
fx('bushFly', G.t, G.t + 1.0, { x: 1380 });
G.wait(0.4).face(-1).expr('sad'); grimHome({ n: 6, d: 2.2 }); G.set({ wet: undefined });
P.at(Math.max(P.t, PECK + 2.4)).expr('joy').wait(0.6); pipIn();
const END12 = Math.max(G.t, P.t) + 0.2;
shot(D12, { on: ['pip'], size: 'medium', ease: 1 });
shot(G12, { on: ['grim'], size: 'medium', follow: 0.5 });
shot(FREEZE1 - 0.2, { on: ['pip', 'grim'], size: 'wide', ease: 0.5 });
shot(FREEZE1 + 1.8, { on: ['grim'], size: 'medium', follow: 0.4, ease: 0.6 });
shot(FREEZE2 - 0.2, { on: ['pip', 'grim'], size: 'medium', ease: 0.5 });
shot(PECK - 0.6, { on: ['grim'], size: 'close', ease: 0.5 });
shot(PECK + 2.0, { on: ['grim'], size: 'medium', follow: 0.4, ease: 0.6 });
music(D12, G12, 'sweet'); music(G12, POUR, 'sneaky'); music(POUR, PECK + 2, 'happy'); music(PECK + 2, END12, 'sneaky');

// ------------------------------- DAY 14 (the robot vacuum) ---------------------------
const D14 = dayLapse(END12, 4.8, 320.5);
// Pip lays a dark doormat at the foot of the ladder, then plants seeds
pipOut(D14 + 0.2, LAD); P.face(1).set({ hold: hp => { const [x, y] = hp[1]; rr(x - 20, y - 70, 40, 90, 14, '#1c1a2e', 5); } }); climbDown(P, 1.3);
P.hopTo(1960, { n: 1, d: 0.4 }).face(-1).set({ hold: hp => { const [x, y] = hp[0]; rr(x - 20, y - 70, 40, 90, 14, '#1c1a2e', 5); } }).hands(P.handPose(0, 1.3, 0.6), 0.15).cue('cloth', 0.6).wait(0.35).set({ hold: undefined }).hands(null, 0.2);
const MAT0 = P.t - 0.1;
P.hopTo(2330, { n: 3, d: 1.0 }).face(1).expr('happy');
const SEED = P.t + 0.2;
for (let k = 0; k < 3; k++) P.at(SEED + k * 0.6).hands(P.handPose(1, 1.3, 0.7), 0.12).cue('pop', 0.4, 1.3, 0.12).hands(null, 0.15, 0.3);
hold2('veg', SEED + 0.3, 0, SEED + 2.0, 0.12, 'lin');
P.at(SEED + 1.9).set({ hold: HOLD.can(1, 0.7) }).hands(P.handPose(1, 1.3, -0.15), 0.2).vo('hum', { g: 0.6 }); fx('water', SEED + 2.1, SEED + 4.0, { who: 'pip' });
P.wait(2.2).set({ hold: undefined }).hands(null, 0.2);
const VOUT = SEED + 3.4;
door(VOUT, true); vk('vis', VOUT, 1); vk('eyes', VOUT, 0); vk('eyes', VOUT + 0.4, 1); vk('x', VOUT, 120); vk('x', VOUT + 1.2, 470, 'o'); cue(VOUT + 0.2, 'beep', 0.6); cue(VOUT + 0.3, 'vac_run', 0.4);
G.at(VOUT + 0.5); outOfHouse(G, DOORX + 40); G.face(1).expr('evil').set({ hold: hp => { const [x, y] = hp[1]; rr(x - 16, y - 34, 32, 50, 8, '#3a3a46', 4); circ(x, y - 18, 7, '#ff4a4a', 0); line(x + 8, y - 34, x + 16, y - 60, OL, 3); } }).hands(G.handPose(1, 1.1, -0.3), 0.15);
door(VOUT + 1.8, false);
G.wait(0.6).vo('laugh', { n: 3, g: 0.5 }).hopTo(330, { n: 2, d: 0.6 }).wait(0.4).hands(G.handPose(1, 1.3, -0.7), 0.1).cue('click', 0.7).wait(0.3).hands(G.handPose(1, 1.1, -0.3), 0.15);
const CHG = G.t + 0.1;
vk('mood', CHG, 'angry'); vk('turbo', CHG, 1); vk('shake', CHG, 1); vk('shake', CHG + 0.6, 0); cue(CHG, 'beep', 0.7, 0.8); cue(CHG + 0.05, 'vac_turbo', 0.8);
const STOP14 = CHG + 2.4, VSTOP = MAT[0] - VC.w / 2 - 6;
vk('x', CHG + 0.5, 470); vk('x', STOP14, VSTOP, 'i'); VAC.sq.push(STOP14); cue(STOP14, 'record_stop', 0.6);
for (let t = CHG + 0.6; t < STOP14; t += 0.6) cue(t, 'vac_run', 0.6, 1.3);
vk('mood', STOP14 + 0.2, 'swirl'); vk('turbo', STOP14 + 0.2, 0); cue(STOP14 + 0.4, 'glitch', 0.4); cue(STOP14 + 1.1, 'beep', 0.4, 0.7);
G.vo('laugh', { n: 6, dt: 0.2 }).look([1200, 1500]);
P.at(Math.max(P.t, CHG + 0.5)).face(-1).expr('shock').look([1200, 1550]).vo('gasp').wait(0.5).expr('scared').set({ sy: 0.88, sx: 1.08 });
P.at(STOP14 + 0.7).set({ sy: undefined, sx: undefined }).expr('confused').wait(0.8).expr('happy').vo('giggle', { n: 6 }).wait(1.0).expr('tongue').cue('raspberry', 0.6);
G.at(STOP14 + 0.6).expr('shock').wait(0.8).expr('angry').set({ hold: undefined, rage: 1 }).hands(null, 0.15).vo('grr', { d: 0.8 });
G.hopTo(VSTOP - VC.w / 2 - GR * 0.95, { n: 6, d: 2.0 }).face(1).set({ rage: undefined });
const PUSH14 = G.t + 0.2, PUSH14b = PUSH14 + 0.8;
G.at(PUSH14 - 0.1).hands([[1.0, -0.05], [1.18, 0.28]], 0.12).set({ rot: 0.2, noBreath: true }).expr('strain').vo('strain', { d: 0.7 });
G.path(PUSH14b - PUSH14 + 0.1, t => ({ x: kf(t, VAC.x) - VC.w / 2 - GR * 0.95, y: LANE, sx: 1.04, sy: 0.96 }));
vk('x', PUSH14, VSTOP); vk('x', PUSH14b, VSTOP + 90, 'lin');
for (let t = PUSH14 + 0.1; t < PUSH14b; t += 0.35) cue(t, 'scrape', 0.4);
const REV14 = PUSH14b + 0.35, PIN14 = REV14 + 1.5, WALLX = 262 + GR * 0.55;
vk('mood', PUSH14b, 'swirl'); vk('shake', PUSH14b, 1); cue(PUSH14b, 'glitch', 0.7); cue(PUSH14b + 0.05, 'beep', 0.6, 1.3); cue(PUSH14b + 0.2, 'beep', 0.6, 1.3);
G.set({ rot: undefined, noBreath: undefined }).hands(null, 0.15).expr('evil').vo('laugh', { n: 2 }).at(REV14 - 0.2).expr('shock').vo('uhoh');
vk('x', REV14, VSTOP + 90); vk('x', PIN14, WALLX + GR * 0.55 + VC.w / 2, 'i'); vk('turbo', REV14, 1); cue(REV14, 'vac_turbo', 0.9, 1.1); cue(REV14 + 0.6, 'vac_run', 0.7, 1.4);
G.at(REV14).expr('scared').set({ on: 'robot' }).vo('scream', { d: 1.4 });
G.path(PIN14 - REV14, t => ({ x: kf(t, VAC.x) - VC.w / 2 - GR * lerp(0.95, 0.55, seg(t, REV14, REV14 + 0.3)), y: LANE - 8, sx: 0.84, sy: 1.08, rot: 0.15 + Math.sin(t * 19) * 0.05, noBreath: true }));
G.set({ on: undefined });
const SLAM14 = G.t;
G.path(1.4, t => ({ x: WALLX, y: LANE, sx: 0.55, sy: 1.22, noBreath: true })).impact(0.3, -1.4);
cue(SLAM14, 'crash', 0.9); cue(SLAM14 + 0.05, 'bonk', 0.8); addShake(SLAM14, 16); VAC.sq.push(SLAM14);
vk('shake', SLAM14, 0); vk('turbo', SLAM14, 0); vk('mood', SLAM14 + 0.5, 'calm');
G.expr('shock', SLAM14 - G.t).expr('sad', SLAM14 + 0.3 - G.t).set({ dizzy: 1 }, SLAM14 + 0.3);
// the robot calms down and goes to Pip — it is Pip's now
const BACK14 = SLAM14 + 1.6, AT14 = BACK14 + 2.6;
vk('dir', BACK14, 1); vk('x', BACK14, WALLX + GR * 0.55 + VC.w / 2); vk('x', AT14, 2150, 'io'); cue(BACK14 + 0.3, 'vac_run', 0.4, 0.9); cue(BACK14 + 1.3, 'vac_run', 0.4, 0.9);
G.at(SLAM14 + 1.4).path(0.5, t => ({ x: WALLX, y: LANE, sx: lerp(0.55, 1, seg(t, SLAM14 + 1.4, SLAM14 + 1.9)), sy: lerp(1.22, 1, seg(t, SLAM14 + 1.4, SLAM14 + 1.9)) })).impact(0.2).cue('thud', 0.6);
P.at(Math.max(P.t, AT14 - 1.0)).expr('confused').look([2150, 1550]).wait(0.6).expr('happy').hopTo(2150 + VC.w / 2 + PR * 1.15, { n: 1, d: 0.4 }).face(-1);
const PAT14 = AT14 + 0.4;
for (let i = 0; i < 3; i++) P.at(PAT14 + i * 0.32).hands(P.handPose(0, 1.55, -0.55), 0.1).cue('bloop', 0.45, 1.2 + i * 0.1, 0.1).hands(P.handPose(0, 1.45, -0.25), 0.1, 0.16);
P.at(PAT14 + 1.0).hands(null, 0.2).expr('joy').vo('hum', { g: 0.6 });
vk('mood', AT14 + 0.6, 'happy'); cue(AT14 + 0.7, 'cheer_chime', 0.4); fx('hearts', AT14 + 0.7, AT14 + 2.6, { vac: 1 });
G.at(AT14 + 0.6).set({ dizzy: undefined }).expr('angry').set({ hold: hp => { const [x, y] = hp[1]; rr(x - 16, y - 34, 32, 50, 8, '#3a3a46', 4); circ(x, y - 18, 7, '#ff4a4a', 0); } }).hands(G.handPose(1, 1.3, -0.7), 0.15).cue('click', 0.7).cue('click', 0.7, 1.1, 0.25).wait(0.6);
vk('mood', AT14 + 1.6, 'angry'); vk('dir', AT14 + 1.5, -1); cue(AT14 + 1.6, 'beep', 0.7, 0.7); vk('shake', AT14 + 1.6, 1); vk('shake', AT14 + 2.0, 0);
G.at(AT14 + 1.8).expr('shock').vo('gasp').wait(0.3).set({ hold: undefined }).hands(null, 0.1).expr('scared');
door(G.t, true); G.hopTo(DOORX + 60, { n: 1, d: 0.3 }).hide(); intoHouse(G); door(G.t + 0.15, false); cue(G.t + 0.2, 'door_slam', 0.9);
vk('mood', AT14 + 3.0, 'happy'); vk('dir', AT14 + 3.6, 1);
const PARK = AT14 + 4.0, PARKX = (MAT[0] + MAT[1]) / 2;
P.at(Math.max(P.t, AT14 + 3.0)).expr('laugh').vo('laugh', { n: 6 }).wait(1.2).expr('happy').hopTo(LAD, { n: 2, d: 0.8, h: 130 }); climbUp(P, 1.6); pipIn();
vk('dir', PARK, -1); vk('x', PARK, 2150); vk('x', PARK + 1.6, PARKX, 'io'); vk('mood', PARK + 1.8, 'calm'); vk('eyes', PARK + 2.2, 1); vk('eyes', PARK + 3.0, 0.25);
const END14 = Math.max(PARK + 3.2, P.t + 0.5);
shot(D14, { on: ['pip'], size: 'medium', follow: 0.4, ease: 1 });
shot(SEED - 0.2, { on: ['pip'], size: 'medium' });
shot(VOUT - 0.1, { on: ['grim'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'medium', follow: 0.4 });
shot(CHG + 0.5, { on: ['pip'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'medium', follow: 0.2, ease: 0.6 });
shot(STOP14 + 1.6, { on: ['grim'], size: 'medium', follow: 0.3, ease: 0.8 });
shot(PUSH14 - 0.3, { on: ['grim'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'medium' });
shot(REV14, { on: ['grim'], size: 0.19, follow: 0.08, ease: 0.4, at: [0.42, 0.6] });
shot(SLAM14 + 0.9, { on: ['pip'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'medium', follow: 0.3 });
shot(AT14 + 1.0, { on: ['pip', 'grim'], size: 'wide', ease: 0.7 });
shot(PARK, { on: ['pip'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'medium', follow: 0.4, ease: 1 });
music(D14, VOUT, 'sweet'); music(VOUT, CHG, 'sneaky'); music(CHG, STOP14, 'chase'); music(STOP14, STOP14 + 1.6, 'none'); music(STOP14 + 1.6, PUSH14b, 'sneaky');
music(PUSH14b, SLAM14, 'frantic'); music(SLAM14 + 0.4, AT14 + 1.5, 'happy'); music(AT14 + 1.5, AT14 + 2.6, 'tension'); music(AT14 + 2.6, END14, 'happy');

// ------------------------------- DAY 17 (the tire swing) -----------------------------
const D17 = dayLapse(END14, 4.6, 399);
pipOut(D17 + 0.2, 1440); P.face(-1).set({ hold: HOLD.apple(0), sy: 0.94, sx: 1.04 }).hands(P.handPose(0, 0.9, -0.5), 0.2).expr('happy');
for (let k = 0; k < 3; k++) P.cue('munch', 0.5, 1 + 0.1 * k, 0.9 + k * 1.1).expr('chew', 0.8 + k * 1.1).expr('happy', 1.2 + k * 1.1);
const G17 = D17 + 1.6;
grimOut(G17); G.expr('evil').look([1560, 900]).hopTo(900, { n: 4, d: 1.4 }).look([LAD, 1300]).wait(0.5).expr('confused').look([PARKX, 1540]).wait(0.8).expr('angry').vo('hmph');
G.wait(0.4).look([1260, 1360]).wait(0.5).expr('evil').cue('ding', 0.6).vo('laugh', { n: 3 });
G.hopTo(1100, { n: 1, d: 0.4 }).jumpTo(1260, 1338, { on: 'tire', h: 160 });
const S0 = G.t + 0.2, OMG = 2.7, AMP = tt => 0.08 + 0.075 * tt;
const swingA = t => AMP(t - S0) * Math.sin(OMG * (t - S0) - Math.PI / 2 + Math.PI / 2);   // starts at 0 moving right
let SMK = S0 + 1; for (let t = S0 + 1.5; t < S0 + 12; t += 0.005) if (swingA(t) > 0.33) { SMK = t; break; }
SWING_FN = t => (t < S0 ? 0 : t < SMK ? swingA(t) : 0.33 * Math.cos(OMG * (t - SMK)) * Math.exp(-(t - SMK) * 0.45));
const tire = a => [1260 + Math.sin(a) * 640, 720 + Math.cos(a) * 640];
G.at(S0).expr('excited').path(SMK - S0, t => { const [x, y] = tire(SWING_FN(t)); return { x, y: y - 22, rot: SWING_FN(t) * 0.6 }; });
for (let t = S0 + 0.4; t < SMK - 0.4; t += Math.PI / OMG) cue(t, 'creak', 0.35, 1.1);
G.vo('whoa', { dt: -1.5, g: 0.6 }).vo('laugh', { n: 4, dt: -0.9 });
const STUCK = SMK, TRUNKX = 1478 - GR * 0.42;
G.set({ on: undefined }).path(1.0, t => ({ x: TRUNKX, y: tire(0.33)[1] - 22, sx: 0.5, sy: 1.25, noBreath: true, air: true })).impact(0.35, -1.0);
cue(STUCK, 'bonk', 1); cue(STUCK + 0.02, 'squish', 0.8); addShake(STUCK, 14);
G.expr('shock', STUCK - G.t);
const SLIDE = G.t, Y0s = tire(0.33)[1] - 22;
G.path(1.3, t => ({ x: TRUNKX, y: lerp(Y0s, LANE, E.i(seg(t, SLIDE, SLIDE + 1.3))), sx: 0.55, sy: 1.22, noBreath: true, air: t < SLIDE + 1.3 })).impact(0.3).cue('thud', 0.6);
cue(SLIDE + 0.1, 'scrape', 0.6, 1.4); cue(SLIDE + 0.6, 'scrape', 0.6, 1.3);
G.expr('sad').set({ dizzy: 1 });
const AP = G.t + 0.4;
for (let k = 0; k < 3; k++) { const ta = AP + k * 0.75; APPLES.push([ta, ta + 0.5, TRUNKX - 40 + k * 30, 520 + k * 40, TRUNKX, LANE - GR * 2]); cue(ta + 0.5, 'bonk', 0.8, 1.3 + k * 0.12); G.impact(0.25, ta + 0.5 - G.t); key('apples', ta, 1 - k * 0.07); }
G.at(AP + 0.5).expr('shock').at(AP + 1.25).expr('angry').at(AP + 2.0).expr('sad');
P.at(Math.max(P.t, STUCK + 0.3)).set({ sy: undefined, sx: undefined }).expr('shock').look('grim').wait(1.6).expr('laugh').vo('laugh', { n: 8 }).wait(2.2).expr('happy');
const CORE = Math.max(P.t + 0.3, AP + 2.9);
P.at(CORE).hopTo(1380, { n: 1, d: 0.4, y: PL, on: 'plat' }).face(-1).hands(P.handPose(0, 1.2, 0.2), 0.15).wait(0.2).set({ hold: undefined }).hands(null, 0.2).cue('whoosh', 0.4, 1.4);
APPLES.push([CORE + 0.6, CORE + 1.2, 1380 - 110, PL - 60, TRUNKX, LANE - GR * 2, 'core']); cue(CORE + 1.2, 'bonk', 0.6, 1.6);
G.at(Math.max(G.t, CORE + 1.2)).impact(0.2).expr('shock').wait(0.5).expr('sad').cue('sad_trombone', 0.5).wait(1.6);
P.at(CORE + 1.4).expr('tongue').vo('giggle', { n: 5 }).wait(1.4).expr('happy'); pipIn();
G.set({ dizzy: undefined }); grimHome({ n: 6, d: 2.4 });
const END17 = G.t;
shot(D17, { on: ['pip'], size: 'medium', follow: 0.4, ease: 1 });
shot(G17, { on: ['grim'], size: 'medium', follow: 0.4 });
shot(S0 - 0.6, { on: ['grim'], pts: () => [[1260, 1000, 300], [1560, 1200, 100]], size: 'medium', ease: 0.8 });
shot(SLIDE + 0.2, { on: ['grim'], size: 'medium', follow: 0.3 });
shot(AP - 0.1, { on: ['grim'], pts: () => [[TRUNKX, 900, 80]], size: 'medium' });
shot(AP + 2.3, { on: ['pip'], size: 'close' });
shot(CORE + 0.4, { on: ['pip', 'grim'], size: 'wide', ease: 0.6 });
shot(CORE + 2.0, { on: ['grim'], size: 'medium', follow: 0.4 });
music(D17, G17, 'sweet'); music(G17, S0, 'sneaky'); music(S0, STUCK, 'build'); music(STUCK + 0.4, AP + 2.3, 'tension'); music(AP + 2.3, END17, 'happy');

// ------------------------------- DAY 20 (the night saw) ------------------------------
BUCKET.hang = [[0, 0], [D7, 1]];
const D20 = dayLapse(END17, 4.6, 478.5);
hold2('lamp', D20 - 2, 1, D20 + 1.2, 0, 'lin'); cue(D20 + 1.2, 'click', 0.4); cue(D20 + 2.4, 'snore', 0.35); cue(D20 + 4.4, 'snore', 0.35);
const G20 = D20 + 1.8;
grimOut(G20); G.expr('evil').set({ hold: HOLD.saw(1) }).hands(G.handPose(1, 1.1, -0.2), 0.2).vo('laugh', { n: 2, g: 0.3, dt: 0.5 });
G.walkTo(1360, { d: 3.6 }).look([1360, 1230]).wait(0.3).expr('happy');
const SAW0 = G.t + 0.2;
G.at(SAW0).hands(G.handPose(1, 0.45, -2.0), 0.2).set({ hold: hp => saw30(hp[1][0], hp[1][1], -1.35 + Math.sin(NOW * 18) * 0.12) }).expr('strain');
for (let k = 0; k < 6; k++) cue(SAW0 + 0.3 + k * 0.32, 'saw', 0.6, 0.95 + 0.1 * hash(k));
const SNAP = SAW0 + 2.3;
BUCKET.fall = [SNAP, SNAP + 0.22];
G.at(SNAP).expr('shock').wait(0.22).set({ hold: HOLD.bucketHead(), wet: 1, steam: 1 }).hands(null, 0.1).impact(0.35).cue('clang', 1).cue('sizzle', 0.6, 1, 0.05);
fx('splash', SNAP + 0.22, SNAP + 1.4, { x: 1360, y: LANE - GR * 2 }); addShake(SNAP + 0.22, 10);
G.vo('grr', { d: 0.6, dt: 0.5, g: 0.5 }).wait(1.0);
// blind stumbling: right, then back left into the sleeping robot
const wob = (x, d) => G.hopTo(x, { n: Math.max(2, Math.round(d * 2.6)), d, h: 40, gain: 0.3 });
wob(1700, 1.4); G.wait(0.2); wob(1560, 0.6); wob(2250, 2.0); G.wait(0.3);
G.hopTo(PARKX + VC.w / 2 + GR * 0.9, { n: 2, d: 0.8, h: 40 });
const BUMP = G.t;
G.impact(0.25).cue('bonk', 0.5, 1.3).knockback(60, { h: 40, d: 0.3, bounces: 0, expr: false, spin: 0, hitSfx: 'pop' });
vk('eyes', BUMP + 0.3, 0.25); vk('eyes', BUMP + 0.6, 1); vk('mood', BUMP + 0.4, 'angry'); vk('dir', BUMP + 0.4, 1); vk('shake', BUMP + 0.6, 1); vk('shake', BUMP + 1.2, 0);
cue(BUMP + 0.6, 'beep', 0.7, 0.8); cue(BUMP + 0.85, 'beep', 0.7, 0.8);
G.wait(0.4).vo('uhoh').wait(0.5);
const RUN20 = G.t, CRASH20 = RUN20 + 1.9, PILE = Y30.wood - 140;
G.vo('scream', { d: 1.6 }).hopTo(PILE, { n: 7, d: CRASH20 - RUN20, h: 50 });
vk('turbo', RUN20, 1); vk('x', RUN20, PARKX); vk('x', CRASH20 + 0.2, PILE - GR - VC.w / 2 - 60, 'io'); cue(RUN20, 'vac_turbo', 0.7); cue(RUN20 + 0.7, 'vac_run', 0.6, 1.3);
G.impact(0.4).cue('crash', 1); addShake(CRASH20, 16);
PLANKS.push([CRASH20, PILE]); key('wood', CRASH20, 6); key('wood', CRASH20 + 0.01, 0);
for (let k = 0; k < 6; k++) cue(CRASH20 + 0.35 + k * 0.12, 'thud', 0.5, 1 + 0.1 * k);
G.wait(0.45).hide().set({ hold: undefined, wet: undefined, steam: undefined });
vk('turbo', CRASH20 + 0.3, 0); vk('mood', CRASH20 + 0.6, 'happy'); VAC.sq.push(CRASH20 + 0.2); cue(CRASH20 + 0.8, 'cheer_chime', 0.3);
const HOMEV = CRASH20 + 1.6; vk('dir', HOMEV, -1); vk('x', HOMEV, PILE - GR - VC.w / 2 - 60); vk('x', HOMEV + 2.4, PARKX, 'io'); vk('mood', HOMEV + 2.6, 'calm'); vk('eyes', HOMEV + 3.0, 0.25);
// Pip wakes, peeks out — nothing to see
const PEEK = CRASH20 + 1.0;
hold2('lamp', PEEK, 0, PEEK + 0.2, 1); cue(PEEK, 'click', 0.5);
P.at(Math.max(P.t, PEEK + 0.6)); pipOut(PEEK + 0.6, TH); P.face(1).expr('confused').look([2600, 1500]).wait(0.8).look([900, 1500]).face(-1).wait(0.8).vo('huh', { pitch: 1.05 }).cue('yawn', 0.6, 1.1, 0.6).wait(1.3);
thDoorA(P.t - 0.25, true); P.hide(); thDoorA(P.t + 0.1, false); hold2('lamp', P.t + 0.6, 1, P.t + 0.8, 0); cue(P.t + 0.6, 'click', 0.4);
const POP20 = P.t + 1.6;
fx('bucketPeek', POP20, POP20 + 3.2, { x: PILE });
cue(POP20 + 0.4, 'pop', 0.5, 0.8); cue(POP20 + 1.1, 'sad_trombone', 0.55);
const END20 = POP20 + 3.4;
shot(D20, { x: 1450, y: 1120, z: 0.8, ease: 0.8 });
shot(G20, { on: ['grim'], size: 'medium', follow: 0.4 });
shot(SAW0 - 0.2, { on: ['grim'], pts: () => [[1360, 1240, 120]], size: 'medium', ease: 0.6 });
shot(SNAP + 1.4, { on: ['grim'], size: 'medium', follow: 0.4, ease: 0.5 });
shot(BUMP - 0.3, { on: ['grim'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'medium', follow: 0.2, ease: 0.4 });
shot(RUN20 + 0.2, { on: ['grim'], pts: t => [[kf(t, VAC.x), LANE - 40, 140]], size: 'wide', follow: 0.2, ease: 0.5 });
shot(PEEK + 0.4, { on: ['pip'], size: 'medium' });
shot(POP20 - 0.2, { pts: () => [[PILE, LANE - 80, 200]], size: 'medium' });
music(D20, G20, 'night'); music(G20, SNAP, 'sneaky'); music(SNAP + 0.3, BUMP, 'tension'); music(BUMP + 0.5, CRASH20, 'frantic'); music(CRASH20 + 0.4, END20, 'night');
