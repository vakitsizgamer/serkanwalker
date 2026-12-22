'use strict';
// ===========================================================================
//  Episode 27 — THE RED BUTTON, PART 1 (space station, engine/space.js).  Open question: what does the red button do?
//  0.0  HOOK: Grim is already in the air, diving at the big red button; Pip rams him in mid-air: BONK, into the locker.
//  2.3  Pip claps: a glass dome drops over the button.  He wags a finger at Grim, goes back to his donut.
//  4.8  Grim swings a mallet at the dome: it bounces back onto his own head.   8.3 innocent whistling.
//  9.2  Plunger: he pulls, the stick stretches, POP: the dome flies off and lands on his own head (fishbowl).
//  13.3 The button is bare: he butt-slams it.  CLICK.  Silence.  Nothing.  (a big shadow slides past the window)
//  16.9 Pip's donut floats out of his hand: gravity is OFF.  Everything rises.
//  19.6 Grim steals the donut but the fishbowl is in the way: bonk, bonk.  He throws the mallet at Pip: the recoil
//       pinballs him around the room.  25.0 Pip rides a shaken soda can to the button and presses it: CLICK.
//  28.5 Gravity is back: Grim drops, then everything lands on him, the dome last.  The donut lands in Pip's hand.
//  32.4 TAP TAP on the window.  "Not me."  TAP TAP.  A giant eye opens outside.  Pip jumps into Grim's arms.  Lights out.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true; PHYS.g = 3000;
const LANE = SP.ground, PR = SPEC.pip.R, GR = SPEC.grim.R, BTN = SP.winX, DOMEY = LANE - 212, BTOP = LANE - 196;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const T_END = 39.4; window.T_TOTAL = T_END;
const HIT = 0.5, CLAP = 2.75, DOWN = 3.1, SMASH = 6.65, SELF = 6.88, PULL = 9.6, POP = 10.9, HEAD = 11.55, JUMPB = 13.45, CLICK1 = 14.0, ZG = 16.9, STEAL = 19.9, TOSS = 21.6,
  GRABM = 22.0, THROW = 22.55, WALL = 23.05, CEIL1 = 23.4, FLOOR1 = 23.85, CEIL2 = 24.3, GRABC = 25.2, JET = 26.2, ARR = 27.4, PRESS = 28.45, DROP = 28.9, SPLAT = 29.55, CATCH = 31.1, TAP1 = 32.5, TAP2 = 33.6, EYE = 35.0, HUG = 36.9, DARK = 38.55;
const zpath = (tr, keys, extra = {}) => { const t1 = keys[keys.length - 1][0], ks = i => keys.map(k => [k[0], k[i], k[4] || 'sm']); const X_ = ks(1), Y_ = ks(2), R_ = ks(3);
  return tr.path(t1 - tr.t, t => ({ x: kf(t, X_), y: kf(t, Y_) , rot: kf(t, R_), air: true, noBreath: true, ...extra })); };
// ------------------------------- Pip ---------------------------------------------------------------
const PH = 900;   // Pip's snack spot (table at 720)
const P = track('pip', 1180, LANE, { expr: 'determined', set: { faceLook: true } });
P.face(1).path(HIT, t => { const a = arc(t, -0.05, HIT, 1180, LANE, 1468, LANE - 290, 90); return { x: a.x, y: a.y, air: true }; });
P.path(0.62, t => { const a = arc(t, HIT, HIT + 0.62, 1468, LANE - 290, 1270, LANE, 60); return { x: a.x, y: a.y, air: t < HIT + 0.62 }; }, { land: 0.25 });
P.at(4.35).hopTo(PH, { n: 3, h: 34, d: 0.85 }).face(-1);
P.at(14.3).face(1);
P.at(ZG + 0.75); zpath(P, [[P.t, PH, LANE, 0], [18.9, 830, 1370, 0.22], [20.6, 770, 1290, -0.12], [THROW, 760, 1290, -0.05, 'lin'], [THROW + 0.2, 750, 1455, -0.2, 'o'], [24.3, 800, 1330, 0.12], [JET, 820, 1330, 0]]);
zpath(P, [[P.t, 820, 1330, 0], [JET + 0.35, 1010, 1150, 0.5, 'i2'], [JET + 0.7, 1230, 1120, 0.35, 'lin'], [ARR, 1352, 1424, 0, 'o2'], [PRESS + 0.05, 1352, 1420, 0]]);
P.jumpTo(1235, LANE, { h: 60, antic: false }).face(1);
P.at(HUG).jumpTo(1752, LANE - 178, { h: 210 }).face(-1);
// ------------------------------- Grim --------------------------------------------------------------------
const GX = 1700, GEND = 1760;
const G = track('grim', 1980, LANE, { expr: 'evil', set: { faceLook: true } });
G.face(-1).path(HIT, t => { const a = arc(t, -0.08, HIT, 1990, LANE, 1652, LANE - 300, 100); return { x: a.x, y: a.y, air: true, rot: -0.3 }; });
G.knockback(395, { h: 90, y: LANE, bounces: 1, spin: 1, dizzy: 0.9 }); const LOCKHIT = HIT + Math.sqrt(8 * 90 / 3000);
G.at(4.9).face(-1).hopTo(GX, { n: 3, h: 16, d: 0.9 });
G.at(SELF).path(0.4, t => ({ x: GX + 60 * E.o(seg(t, SELF, SELF + 0.4)), y: LANE, rot: 0.12 * Math.sin(seg(t, SELF, SELF + 0.4) * Math.PI) }));
G.at(9.0).hopTo(1725, { n: 1, h: 14, d: 0.25, face: false }).face(-1);
G.at(PULL).path(POP - PULL, t => { const k = seg(t, PULL, POP); return { x: 1725 + 95 * E.o2(k) + 5 * Math.sin(t * 40) * k, y: LANE, rot: 0.3 * k }; });
G.path(0.65, t => { const a = arc(t, POP, HEAD, 1820, LANE, 1990, LANE, 150); return { x: a.x, y: a.y, rot: lerp(0.3, TAU, seg(t, POP, HEAD)), air: t < HEAD, noStretch: true }; }, { land: 0.3 });
G.at(12.9).hopTo(1790, { n: 2, h: 40, d: 0.4 }).face(-1);
G.at(JUMPB - 0.02).path(CLICK1 - G.t, t => { const a = arc(t, JUMPB + 0.02, CLICK1, 1790, LANE, BTN, BTOP + 22, 140); return { x: a.x, y: a.y, air: true }; }, { land: 0.3, on: 'button' });
for (const tb of [14.95, 15.35]) G.at(tb).path(0.3, t => ({ x: BTN, y: BTOP + 22 - 50 * 4 * seg(t, tb, tb + 0.3) * (1 - seg(t, tb, tb + 0.3)), air: true }), { land: 0.2, on: 'button' });
G.at(ZG + 0.35); zpath(G, [[G.t, BTN, BTOP + 22, 0], [18.5, 1500, 1270, 0.25], [STEAL, 1240, 1230, -0.2], [TOSS, 1270, 1210, 0.1], [GRABM, 1300, 1200, -0.05], [THROW, 1310, 1200, 0.35, 'o']]);
zpath(G, [[G.t, 1310, 1200, 0.35], [WALL, 1945, 1240, TAU, 'lin'], [CEIL1, 1790, 945, TAU * 1.6, 'lin'], [FLOOR1, 1600, LANE, TAU * 2.4, 'lin'], [CEIL2, 1420, 945, TAU * 3.2, 'lin'], [25.4, 1740, 985, TAU * 4, 'o2'], [27.4, GEND, 1010, TAU * 4 + 0.15], [DROP, GEND, 1000, TAU * 4]], { noStretch: true });
G.path(SPLAT - DROP, t => { const k = seg(t, DROP, SPLAT); return { x: GEND, y: 1000 + 600 * k * k, air: k < 1 }; }, { land: 0.55 });
// ------------------------------- hands ------------------------------------------------------------------
AT(P, 0, p => p.hands([[-0.9, -0.5], [1.25, -0.2]], 0.02, -0.05)); AT(P, HIT + 0.1, p => p.hands(null, 0.25));
AT(P, CLAP - 0.3, p => p.hands([[-1.0, -1.35], [1.0, -1.35]], 0.22)); AT(P, CLAP - 0.03, p => p.hands([[-0.2, -1.4], [0.2, -1.4]], 0.08)); AT(P, CLAP + 0.15, p => p.hands(null, 0.25));
for (let i = 0; i < 4; i++) AT(P, 3.35 + i * 0.2, p => p.hands([REST_HANDS[0], [1.15 + (i % 2 ? 0.3 : -0.1), -0.75]], 0.17)); AT(P, 4.2, p => p.hands(null, 0.2));
const EAT = [[-0.35, 0.35], [1.12, 0.32]], HOLD = [[-1.3, 0.0], [1.12, 0.32]];
AT(P, 5.6, p => p.hands(HOLD, 0.3)); for (const tb of [6.1, 7.4, 8.5, 9.9, 11.4, 12.7]) { AT(P, tb, p => p.hands(EAT, 0.22)); AT(P, tb + 0.4, p => p.hands(HOLD, 0.25)); }
AT(P, 14.25, p => p.hands([[-1.3, -0.4], [1.2, -0.5]], 0.15)); AT(P, 15.6, p => p.hands([[-1.3, 0.05], [1.12, 0.32]], 0.3));
AT(P, ZG + 0.2, p => p.hands([[-1.3, -0.7], [1.12, 0.32]], 0.4));
for (let t = 18.1; t < 22.3; t += 0.6) { const s = Math.round((t - 18.1) / 0.6) % 2; AT(P, t, p => p.hands([[-1.2, s ? -0.9 : 0.4], [1.2, s ? 0.4 : -0.9]], 0.5)); }
AT(P, THROW - 0.05, p => p.hands([[-0.5, -1.15], [0.5, -1.15]], 0.15)); AT(P, 23.3, p => p.hands(null, 0.4));
AT(P, GRABC - 0.35, p => p.hands([[-1.35, -0.1], [1.12, 0.32]], 0.3));
for (let i = 0; i < 7; i++) AT(P, GRABC + 0.15 + i * 0.12, p => p.hands([[-1.3, i % 2 ? 0.35 : -0.45], [1.12, 0.32]], 0.11));
AT(P, JET - 0.1, p => p.hands([[-1.4, 0.3], [1.15, -0.4]], 0.12)); AT(P, ARR - 0.1, p => p.hands([[-1.2, 0.3], [1.5, 0.05]], 0.25));
AT(P, PRESS - 0.3, p => p.hands([[-1.2, 0.3], [1.5, -0.35]], 0.2)); AT(P, PRESS - 0.06, p => p.hands([[-1.2, 0.3], [1.5, 0.33]], 0.06)); AT(P, PRESS + 0.25, p => p.hands(null, 0.25));
AT(P, CATCH - 0.55, p => p.hands([[-1.12, 0.32], [1.25, -0.75]], 0.35)); AT(P, CATCH + 0.45, p => p.hands([[-1.12, 0.32], [0.4, 0.35]], 0.22)); AT(P, CATCH + 0.85, p => p.hands([[-1.12, 0.32], [1.3, 0.05]], 0.25));
AT(P, EYE + 0.5, p => p.hands([[-0.55, 0.5], [0.55, 0.5]], 0.25)); AT(P, HUG + 0.4, p => p.hands([[-0.75, 0.25], [0.75, 0.25]], 0.25));
AT(G, 0, g => g.hands([[-1.45, -0.1], [-0.6, -0.95]], 0.02, -0.05)); AT(G, HIT, g => g.hands([[-0.9, -1.2], [0.9, -1.2]], 0.1)); AT(G, 1.6, g => g.hands(null, 0.3));
const SHOULDER = [[-0.95, -0.25], [-0.55, 0.15]];
AT(G, 4.6, g => g.hands(SHOULDER, 0.3)); AT(G, 6.0, g => g.hands([[-0.35, -1.2], [0.1, -1.0]], 0.35)); AT(G, SMASH - 0.12, g => g.hands([[-0.95, -0.65], [-0.55, -0.3]], 0.11)); AT(G, SMASH + 0.03, g => g.hands([[-0.75, -1.05], [-0.4, -0.8]], 0.18)); AT(G, SELF + 0.25, g => g.hands(null, 0.3));
AT(G, 8.2, g => g.hands([[-0.55, 0.75], [0.55, 0.75]], 0.2)); AT(G, 9.15, g => g.hands([[-1.25, -0.35], [-0.95, 0.0]], 0.25)); AT(G, POP, g => g.hands([[-1.1, -1.1], [1.1, -1.1]], 0.24)); AT(G, HEAD + 0.1, g => g.hands(null, 0.3));
for (let i = 0; i < 3; i++) { AT(G, 11.95 + i * 0.26, g => g.hands([[-1.4, -0.2], [1.4, -0.2]], 0.12)); AT(G, 12.08 + i * 0.26, g => g.hands([[-1.24, -0.15], [1.24, -0.15]], 0.1)); }
AT(G, 12.75, g => g.hands(null, 0.2)); AT(G, JUMPB, g => g.hands([[-1.1, -1.2], [1.1, -1.2]], 0.15)); AT(G, CLICK1 + 0.1, g => g.hands(null, 0.3));
AT(G, 16.0, g => g.hands([[-1.35, -0.3], [1.35, -0.3]], 0.25)); AT(G, 16.6, g => g.hands(null, 0.25)); AT(G, ZG + 0.5, g => g.hands([[-1.25, -0.9], [1.25, -0.9]], 0.3));
for (let t = 18.0; t < STEAL - 0.5; t += 0.55) { const s = Math.round((t - 18) / 0.55) % 2; AT(G, t, g => g.hands(s ? [[-1.5, -0.1], [1.5, -0.1]] : [[-0.75, -0.85], [0.75, -0.85]], 0.45)); }
AT(G, STEAL - 0.3, g => g.hands([[-1.55, -0.1], [1.12, 0.32]], 0.25)); for (let i = 0; i < 3; i++) { AT(G, STEAL + 0.4 + i * 0.32, g => g.hands([[-1.32, 0.0], [1.12, 0.32]], 0.1)); AT(G, STEAL + 0.54 + i * 0.32, g => g.hands([[-1.75, -0.1], [1.12, 0.32]], 0.14)); }
AT(G, TOSS - 0.1, g => g.hands(null, 0.2)); AT(G, GRABM - 0.2, g => g.hands([[-1.12, 0.32], [1.35, -0.5]], 0.18)); AT(G, THROW - 0.16, g => g.hands([[-1.5, -0.5], [-0.6, -1.3]], 0.14)); AT(G, THROW + 0.1, g => g.hands([[-1.1, -0.9], [1.1, -0.9]], 0.25)); AT(G, 25.2, g => g.hands(null, 0.4));
for (let i = 0; i < 5; i++) AT(G, 27.5 + i * 0.18, g => g.hands([[-1.2 + (i % 2) * 0.4, -0.7], [1.2 - (i % 2) * 0.4, -0.7]], 0.16)); AT(G, PRESS + 0.05, g => g.hands([[-1.15, 0.1], [1.15, 0.1]], 0.15));
AT(G, DROP, g => g.hands([[-1.0, -1.35], [1.0, -1.35]], 0.12)); AT(G, SPLAT + 0.05, g => g.hands([[-1.35, 0.7], [1.35, 0.7]], 0.24));
AT(G, 31.75, g => g.hands([[-0.95, -0.95], [0.95, -0.95]], 0.25)); AT(G, 32.1, g => g.hands([[-0.6, -1.5], [1.35, -1.3]], 0.12)); AT(G, 32.4, g => g.hands(null, 0.3));
AT(G, 33.0, g => g.hands([[-1.3, -0.5], [1.3, -0.5]], 0.18)); AT(G, 34.1, g => g.hands(null, 0.3)); AT(G, HUG + 0.15, g => g.hands([[-0.7, -1.15], [0.7, -1.15]], 0.3));
// ------------------------------- acting ------------------------------------------------------------------
const WINP = [BTN, SP.winY + 30], BL = [BTN, LANE - 200];
AT(P, 0, p => p.look('grim')); AT(P, 1.25, p => p.expr('angry').vo('hmph', { pitch: 1.3 })); AT(P, 2.3, p => p.look([BTN, LANE - 700]).expr('determined')); AT(P, DOWN + 0.1, p => p.expr('happy').look(BL));
AT(P, 3.35, p => p.look('grim').expr('determined').vo([[0, 0.12, 'e', 1.3, 1.2], [0.22, 0.12, 'e', 1.3, 1.2], [0.44, 0.16, 'e', 1.15, 1.0]], { pitch: 1.2 }));
AT(P, 4.35, p => p.expr('happy').look([720, LANE - 150])); for (const tb of [6.25, 7.55, 8.65, 10.05, 11.55, 12.85]) { AT(P, tb, p => p.expr('bite').cue('munch', 0.5, 1.2)); AT(P, tb + 0.2, p => p.expr('chew')); AT(P, tb + 0.75, p => p.expr('happy')); }
AT(P, 8.35, p => p.look('grim')); AT(P, 9.4, p => p.look([720, LANE - 150]));
AT(P, 14.25, p => p.expr('shock').look('grim').vo('gasp', { pitch: 1.3 })); AT(P, 15.2, p => p.expr('scared')); AT(P, 16.3, p => p.expr('confused').look([PH - 130, LANE - 100]).vo('huh', { pitch: 1.3 }));
AT(P, ZG + 0.1, p => p.expr('shock').look('prop:donutG')); AT(P, ZG + 0.8, p => p.expr('scared').vo('whoa', { pitch: 1.35 }).look([PH, LANE + 100])); AT(P, 18.9, p => p.expr('excited').look('grim').vo('giggle', { n: 4, pitch: 1.3 })); AT(P, STEAL + 0.1, p => p.expr('angry').vo('grr', { d: 0.5, pitch: 1.4 })); AT(P, STEAL + 0.75, p => p.expr('laugh').vo('laugh', { n: 4, pitch: 1.35 }));
AT(P, GRABM + 0.1, p => p.expr('shock').look('grim').vo('uhoh', { pitch: 1.4 })); AT(P, WALL + 0.2, p => p.expr('laugh').vo('laugh', { n: 4, pitch: 1.35 })); AT(P, 24.6, p => p.expr('excited').look([690, 1290])); AT(P, GRABC + 0.1, p => p.expr('evil').look([690, 1290]));
AT(P, JET, p => p.expr('joy').vo('yay', { pitch: 1.35 }).look(BL)); AT(P, ARR + 0.05, p => p.expr('evil').look('grim')); AT(P, PRESS - 0.35, p => p.look(BL).expr('determined')); AT(P, PRESS + 0.1, p => p.look('grim').expr('evil'));
AT(P, 29.6, p => p.expr('laugh').vo('laugh', { n: 5, pitch: 1.35 })); AT(P, CATCH - 0.6, p => p.expr('excited').look([1370, 1000])); AT(P, CATCH + 0.55, p => p.expr('bite').cue('munch', 0.7, 1.2).look('grim')); AT(P, CATCH + 0.75, p => p.expr('chew'));
AT(P, TAP1 + 0.12, p => p.expr('confused').look('grim').vo('huh', { pitch: 1.3 })); AT(P, TAP2 + 0.15, p => p.expr('shock').look([BTN, LANE - 150])); AT(P, 34.2, p => p.look(WINP).expr('scared')); AT(P, EYE + 0.25, p => p.expr('shock').vo('gasp', { pitch: 1.4 })); AT(P, HUG, p => p.expr('scared').vo('scream', { d: 0.8, pitch: 1.35 })); 
AT(G, 0, g => g.look(BL).vo('laugh', { n: 3 })); AT(G, 1.7, g => g.expr('angry').look('pip').vo('grr', { d: 0.6 })); AT(G, 2.3, g => g.look([BTN, LANE - 500])); AT(G, DOWN + 0.15, g => g.expr('shock').look(BL)); AT(G, 3.8, g => g.expr('bored').look('pip'));
AT(G, 4.5, g => g.expr('evil').look(BL).vo('giggle', { n: 3 })); AT(G, 6.0, g => g.expr('determined').vo('strain', { d: 0.5 })); AT(G, SMASH + 0.05, g => g.expr('shock')); AT(G, SELF, g => g.impact(0.5).vo('oof').set({ dizzy: 1 }));
AT(G, 8.15, g => g.set({ dizzy: undefined }).expr('neutral').look([1900, LANE - 600]).vo('hum', { pitch: 1.0 })); AT(G, 9.0, g => g.expr('evil').look(BL)); AT(G, PULL, g => g.expr('strain').vo('strain', { d: 1.2 })); AT(G, POP, g => g.expr('shock').vo('whoa'));
AT(G, HEAD, g => g.cue('clang', 0.6, 1.6).expr('confused').look([1880, LANE - 200])); AT(G, 11.95, g => g.expr('scared')); AT(G, 12.7, g => g.look(BL).expr('evil').vo('giggle', { n: 5 })); AT(G, JUMPB, g => g.expr('excited').vo('yay', { pitch: 0.95 }));
AT(G, CLICK1 + 0.45, g => g.expr('confused').look([BTN - 300, LANE - 500])); AT(G, 14.75, g => g.look([BTN + 300, LANE - 500])); AT(G, 15.7, g => g.expr('bored').look('pip').vo('hmph')); AT(G, ZG + 0.25, g => g.expr('confused').look([BTN, LANE + 100]));
AT(G, ZG + 0.75, g => g.expr('shock').vo('whoa', { pitch: 1.1 })); AT(G, 18.2, g => g.expr('joy').vo('laugh', { n: 4 })); AT(G, 19.1, g => g.expr('evil').look('prop:donutG')); AT(G, STEAL + 0.15, g => g.expr('bite')); AT(G, STEAL + 0.95, g => g.expr('confused')); AT(G, TOSS - 0.15, g => g.expr('angry').look('pip').vo('grr', { d: 0.5 }));
AT(G, GRABM + 0.05, g => g.expr('evil')); AT(G, THROW, g => g.vo('hmph')); AT(G, THROW + 0.12, g => g.expr('shock').vo('scream', { d: 1.6, pitch: 1.15 })); AT(G, 24.4, g => g.set({ dizzy: 1 })); AT(G, 26.6, g => g.set({ dizzy: undefined }).expr('confused').look('pip'));
AT(G, ARR + 0.05, g => g.expr('scared').vo('uhoh', { pitch: 1.1 })); AT(G, PRESS + 0.05, g => g.expr('shock').look([GEND, LANE])); AT(G, DROP, g => g.expr('scared').vo('scream', { d: 0.6, pitch: 1.2 })); AT(G, SPLAT, g => g.expr('strain').vo('oof')); AT(G, 30.45, g => g.set({ dizzy: 1 }).expr('sad'));
AT(G, 31.7, g => g.set({ dizzy: undefined }).expr('angry').look([GEND, LANE - 400])); AT(G, 32.2, g => g.look('pip').vo('grr', { d: 0.4 })); AT(G, TAP1 + 0.15, g => g.expr('confused').look([BTN, LANE - 150])); AT(G, 33.0, g => g.expr('scared').look('pip').vo('uhoh')); AT(G, TAP2 + 0.15, g => g.expr('shock').look([BTN, LANE - 150])); AT(G, 34.25, g => g.look(WINP).expr('scared')); AT(G, EYE + 0.3, g => g.expr('shock').vo('gasp')); AT(G, HUG + 0.7, g => g.impact(0.25).expr('scared').vo('scream', { d: 0.8 }));
// ------------------------------- props: keys while floating, gravity after `fall` ----------------------------------
const FL = {};   // id → { keys: [[t,x,y,rot,ease]], fall: { t, y, x, h, rx } }
const bobf = (t, i) => [14 * Math.sin(t * 1.1 + i * 2), 18 * Math.sin(t * 0.9 + i * 1.7)];
function flo(id, t) { const o = FL[id], i = o.i, K = o.keys, f = o.fall; const at = u => { const env = seg(u, ZG + 0.3, ZG + 1.6), b = bobf(u, i); return [kf(u, K.map(k => [k[0], k[1], k[4]])) + b[0] * env, kf(u, K.map(k => [k[0], k[2], k[4]])) + b[1] * env, kf(u, K.map(k => [k[0], k[3], k[4]]))]; };
  if (!f || t < f.t) return at(t); const p = at(f.t), d1 = Math.sqrt(Math.max(1, f.y - p[1]) / 1500), t1 = f.t + d1, x1 = f.x != null ? f.x : p[0];
  if (t < t1) return [lerp(p[0], x1, seg(t, f.t, t1)), p[1] + 1500 * (t - f.t) ** 2, p[2] + (t - f.t) * 1.5]; const r1 = p[2] + d1 * 1.5, h = f.h || 40, dy = f.gy - f.y, d2 = 0.3 + h / 700 + Math.max(0, dy) / 1600, a = arc(t, t1, t1 + d2, x1, f.y, f.rx, f.gy, h);
  return [a.x, a.y, lerp(r1, Math.round(r1 / TAU) * TAU + (f.rr || 0), E.o2(a.k))]; }
const fallHit = id => { const f = FL[id].fall, p = flo(id, f.t - 1e-6); return f.t + Math.sqrt(Math.max(1, f.y - p[1]) / 1500); };
const GHEAD = LANE - 2 * GR;
Object.assign(FL, {
  mug: { i: 1, keys: [[ZG + 0.2, 640, LANE - 176, 0], [18.8, 700, 1040, 0.8], [23, 1100, 1010, 2.4], [28, 1590, 1040, 5.4]], fall: { t: SPLAT + 0.02, y: GHEAD - 30, x: GEND + 10, rx: 1985, gy: LANE - 34, h: 70 } },
  pot: { i: 2, keys: [[ZG + 0.25, 820, LANE - 180, 0], [19, 1010, 1330, -0.6], [23, 1180, 1060, -1.6], [28, 1330, 935, -TAU + 0.4]], fall: { t: PRESS + 0.2, y: LANE - 40, x: 1050, rx: 1020, gy: LANE - 38, h: 30 } },
  can: { i: 3, keys: [[ZG + 0.3, 730, LANE - 186, 0], [19, 640, 1200, 0.7], [23, 650, 1330, 1.2], [GRABC, 690, 1290, 0.2]] },
  plunger: { i: 4, keys: [[HEAD, 1830, LANE - 26, 0], [ZG + 0.3, 1830, LANE - 26, 0], [19, 1850, 1240, 0.9], [23, 1960, 1100, 2], [28, 1880, 900, 3.4]], fall: { t: SPLAT + 0.75, y: LANE - 26, x: 1930, rx: 1950, gy: LANE - 26, h: 40, rr: Math.PI } },
  book: { i: 5, keys: [[ZG + 0.2, 560, LANE - 22, 0], [19, 900, 1120, 1], [24, 1420, 1240, 2.2], [28, 1560, 900, 4]], fall: { t: SPLAT + 0.2, y: GHEAD - 14, x: GEND - 30, rx: 1600, gy: LANE - 14, h: 80 } },
});
const handsIn = (id, t, i) => handWorld(id, t, i);
// gaze target for the floating donut: a plain approximate path (never the real one: it depends on the hands → recursion)
PROPS.donutG = { modes: [{ t: -1, mode: 'path' }], hidden: [], w: 80, h: 80, ground: LANE };
const _ps = propState; propState = (id, t) => id !== 'donutG' ? _ps(id, t) : { x: kf(t, [[ZG + 0.35, 790], [18.4, 960], [STEAL, 1100]]), y: kf(t, [[ZG + 0.35, 1460], [18.4, 1230], [STEAL, 1130]]), rot: 0, mode: 'path' };
P.build(); G.build(); linkProps();
// donut: Pip's hand → floats → Grim's hand → floats → falls into Pip's hand
const dn0 = handsIn('pip', ZG + 0.35, 0), dn1 = handsIn('grim', STEAL, 0), dn2 = handsIn('grim', TOSS - 0.1, 0), dn3 = handsIn('pip', CATCH, 1);
function donut(t) {
  if (t < 5.5) return [720 + 60, LANE - 172, 0]; if (t < ZG + 0.35) return handsIn('pip', t, 0).concat(0);
  if (t < STEAL) { const k = seg(t, ZG + 0.35, STEAL); return [kf(t, [[ZG + 0.35, dn0[0]], [18.4, 960], [STEAL, dn1[0]]]), kf(t, [[ZG + 0.35, dn0[1]], [18.4, 1230], [STEAL, dn1[1]]]), k * 2]; }
  if (t < TOSS - 0.1) return handsIn('grim', t, 0).concat(2);
  const tf = CATCH - Math.sqrt((dn3[1] - 900) / 1500); if (t < tf) return [kf(t, [[TOSS - 0.1, dn2[0]], [23.4, 1060], [27.5, dn3[0]]]), kf(t, [[TOSS - 0.1, dn2[1]], [23.4, 1120], [27.5, 900]]), 2 + (t - TOSS) * 0.9];
  if (t < CATCH) return [dn3[0], 900 + 1500 * (t - tf) ** 2, 2 + (tf - TOSS) * 0.9]; return handsIn('pip', t, 1).concat(0); }
// mallet: held by Grim, dropped after the bonk, floats to him, thrown, comes back, lands on his head
const mAng = t => kf(t, [[5.9, 0.7], [6.35, 1.0], [SMASH, -0.62, 'i2'], [SELF, 1.5, 'o2'], [SELF + 0.12, 1.3]]);
const ml0 = handsIn('grim', SELF + 0.12, 0), ml1 = handsIn('grim', GRABM, 1), ml2 = handsIn('grim', THROW, 0);
const malletHeld = t => (t > 4.55 && t < SELF + 0.12) || (t >= GRABM && t < THROW);
function mallet(t) {
  if (t < 4.55) return [2075, LANE - 40, 0.12]; if (t < SELF + 0.12) return handsIn('grim', t, 0).concat(mAng(t));
  if (t < ZG + 0.3) { const a = arc(t, SELF + 0.12, SELF + 0.6, ml0[0], ml0[1], 1900, LANE - 46, 60); return [a.x, a.y, lerp(1.3, Math.PI / 2, a.k)]; }
  if (t < GRABM) return [kf(t, [[ZG + 0.3, 1900], [19, 1800], [GRABM, ml1[0]]]), kf(t, [[ZG + 0.3, LANE - 46], [19, 1330], [GRABM, ml1[1]]]), kf(t, [[ZG + 0.3, Math.PI / 2], [GRABM, TAU + 0.4]])];
  if (t < THROW) return handsIn('grim', t, t < THROW - 0.1 ? 1 : 0).concat(kf(t, [[GRABM, 0.4], [THROW - 0.2, 1.1], [THROW, -1.0, 'i2']]));
  const hw = THROW + 0.34; if (t < SPLAT - 0.1) return [kf(t, [[THROW, ml2[0]], [hw, 440, 'lin'], [25, 900], [28.2, GEND + 215], [SPLAT - 0.1, GEND + 40]]), kf(t, [[THROW, ml2[1]], [hw, 1130, 'lin'], [25, 1000], [28.2, 905]]), kf(t, [[THROW, -1.0], [hw, -7, 'lin'], [28.2, -7 + 9.5, 'o2']])];
  const t0 = SPLAT - 0.1, y1 = GHEAD - 60, d = Math.sqrt((y1 - 905) / 1500); if (t < t0 + d) return [GEND + 40, 905 + 1500 * (t - t0) ** 2, 2.5 + (Math.PI - 2.5) * seg(t, t0, t0 + d)]; const a = arc(t, t0 + d, t0 + d + 0.62, GEND + 40, y1, 2120, LANE - 46, 120); return [a.x, a.y, lerp(Math.PI, Math.PI * 2.5, a.k)]; }
const MHIT = SPLAT - 0.1 + Math.sqrt((GHEAD - 60 - 905) / 1500);
// dome: lowers on an arm, on the button, flies to Grim's head, pops off, falls back on him, ends on the floor
const onG = t => { const s = evalChar('grim', t), q = charToWorld(s, 0, -GR * 0.12); return [q[0], q[1], s.rot || 0]; };
const DT = SPLAT + 0.15, dm1 = onG(HEAD), dm2 = onG(WALL), dm3 = [GEND, LANE - GR * 1.12], DHIT = DT + Math.sqrt((dm3[1] - 790) / 1500), OFF = 32.1;
function dome(t) {
  if (t < DOWN) return [BTN, lerp(420, DOMEY, E.i2(seg(t, CLAP + 0.05, DOWN))), 0];
  if (t < POP) return [BTN, DOMEY, t > PULL ? 0.05 * Math.sin(t * 45) * seg(t, PULL, POP) : 0];
  if (t < HEAD) { const a = arc(t, POP, HEAD, BTN, DOMEY, dm1[0], dm1[1], 330); return [a.x, a.y, lerp(0, TAU, a.k)]; }
  if (t < WALL) return onG(t);
  if (t < DT) return [kf(t, [[WALL, dm2[0]], [24.2, 1900, 'o2'], [28.4, 1960], [DT, GEND]]), kf(t, [[WALL, dm2[1]], [24.2, 960, 'o2'], [28.4, 830], [DT, 790]]), kf(t, [[WALL, 0], [28.4, TAU]])];
  if (t < DHIT) return [GEND, 790 + 1500 * (t - DT) ** 2, 0]; if (t < OFF) return onG(t);
  const q = onG(OFF), a = arc(t, OFF, OFF + 0.6, q[0], q[1], 1990, LANE - 58, 130); return [a.x, a.y, lerp(0, TAU, a.k)]; }
const domeWob = t => { let w = 0; for (const [ti, a] of [[DOWN, 0.1], [SMASH, 0.2], [HEAD, 0.15], [DHIT, 0.15], [STEAL + 0.45, 0.07], [STEAL + 0.77, 0.07], [STEAL + 1.09, 0.07]]) { const q = t - ti; if (q > 0 && q < 0.7) w += a * Math.exp(-q * 7) * Math.cos(q * 38); } return w; };
const jetOn = t => t >= JET && t < ARR - 0.12;
// ------------------------------- sound / hits ---------------------------------------------------------
cue(0.02, 'whoosh', 0.7, 1.2); cue(HIT, 'bonk', 1, 1); addShake(HIT, 18, 0.35, 0); hitStop(HIT, 0.08); camPunch(HIT, 0.07); impactFrame(HIT, 1560, LANE - 385, { r: 200 }); cue(LOCKHIT, 'clang', 0.8, 0.9); addShake(LOCKHIT, 14, 0.3);
cue(CLAP, 'clap', 0.9, 1.2); cue(CLAP + 0.08, 'whoosh_down', 0.6, 1); cue(DOWN, 'clang', 0.8, 1.3); cue(DOWN + 0.12, 'lock', 0.6, 1.2); addShake(DOWN, 9, 0.25);
cue(4.55, 'swish', 0.6, 0.9); cue(6.45, 'whoosh', 0.8, 1); cue(SMASH, 'boing_big', 1, 1.2); addShake(SMASH, 14, 0.3); hitStop(SMASH, 0.05); cue(SELF, 'bonk', 1, 0.9); hitStop(SELF, 0.07); addShake(SELF, 14, 0.3); camPunch(SELF, 0.06); cue(SELF + 0.6, 'thud', 0.6, 1.1); cue(SELF + 0.3, 'dizzy', 0.5);
cue(9.4, 'squish', 0.8, 1); cue(PULL + 0.2, 'creak', 0.6, 1.2); cue(PULL + 0.75, 'creak', 0.7, 1.5); cue(POP, 'pop', 1, 0.8); cue(POP + 0.02, 'spring_pop', 0.7, 1); addShake(POP, 16, 0.35); camPunch(POP, 0.06); cue(POP + 0.05, 'slide_up', 0.5, 1.2); for (let i = 0; i < 3; i++) cue(12.08 + i * 0.26, 'tink', 0.6, 1);
cue(CLICK1, 'button', 0.9, 1); cue(CLICK1, 'click', 1, 0.8); addShake(CLICK1, 8, 0.2); cue(15.25, 'click', 0.9, 1); cue(15.65, 'click', 0.9, 1.1); cue(14.9, 'rumble', 0.35, 0.6); cue(ZG, 'powerdown', 1, 1); cue(ZG + 0.3, 'magic_rise', 0.7, 0.9); cue(ZG + 0.8, 'slide_up', 0.4, 0.8);
cue(STEAL, 'pop', 0.7, 1.3); for (let i = 0; i < 3; i++) cue(STEAL + 0.45 + i * 0.32, 'tink', 0.9, 0.9 + i * 0.08); cue(GRABM, 'pop', 0.6, 0.9); cue(THROW, 'whoosh_big', 0.9, 1.1); cue(THROW + 0.34, 'clang', 0.7, 1.2);
for (const [t, s, a] of [[WALL, 'clang', 20], [CEIL1, 'boing_big', 14], [FLOOR1, 'boing_big', 14], [CEIL2, 'bonk', 14]]) { cue(t, s, 0.9, 1); addShake(t, a, 0.28); AT(G, t, g => 0); } hitStop(WALL, 0.06); camPunch(WALL, 0.06);
cue(GRABC, 'pop', 0.7, 1.4); for (let i = 0; i < 6; i++) cue(GRABC + 0.2 + i * 0.12, 'shake', 0.35, 1.3); cue(JET, 'spray', 1, 1); cue(JET, 'pop', 0.9, 1.2); cue(JET + 0.4, 'whoosh_big', 0.6, 1.2); cue(PRESS, 'button', 0.9, 1.1); cue(PRESS, 'click', 1, 0.8); cue(PRESS + 0.05, 'lights_on', 0.8, 1);
cue(DROP, 'whoosh_down', 0.8, 1); cue(SPLAT, 'crash', 1, 1); addShake(SPLAT, 26, 0.45, Math.PI / 2); hitStop(SPLAT, 0.07); camPunch(SPLAT, 0.08);
const MUGH = fallHit('mug'), BKH = fallHit('book'); cue(MUGH, 'bonk', 0.7, 1.4); cue(MHIT, 'bonk', 1, 0.9); cue(BKH, 'thud', 0.7, 1.3); cue(DHIT, 'clang', 0.9, 1.4); cue(fallHit('pot'), 'thud', 0.6, 1.2); cue(CATCH, 'pop', 0.9, 1.2); cue(CATCH + 0.02, 'ding', 0.6, 1.2); cue(OFF, 'pop', 0.8, 0.9); cue(OFF + 0.6, 'tink', 0.8, 0.8);
for (const T0 of [TAP1, TAP2]) for (let i = 0; i < 3; i++) cue(T0 + i * 0.17, 'knock', 1, 0.8); cue(34.1, 'rumble', 0.6, 0.6); cue(EYE - 0.05, 'squish', 0.8, 0.6); cue(EYE + 0.2, 'bass_hit', 1, 0.9); addShake(EYE + 0.2, 12, 0.4); cue(36.35, 'squeak', 0.3, 0.7); cue(HUG + 0.75, 'boing_small', 0.7, 1); cue(37.95, 'beep', 0.9, 1); cue(38.25, 'beep', 0.9, 1.3); cue(DARK, 'powerdown', 0.9, 0.8); cue(39.05, 'plop', 0.8, 0.7);
{ const GI = CHARS.grim.impacts; GI.push([WALL, 0.35], [CEIL1, 0.3], [FLOOR1, 0.35], [CEIL2, 0.3], [MUGH, 0.2], [MHIT, 0.4], [BKH, 0.2], [DHIT, 0.3]); }
window.CUES = CUES; window.MUSIC = [{ t0: 0, t1: 2.2, style: 'chase' }, { t0: 4.4, t1: SMASH - 0.2, style: 'sneaky' }, { t0: 8.2, t1: POP, style: 'sneaky' }, { t0: 12.7, t1: CLICK1, style: 'build' }, { t0: 17.6, t1: THROW, style: 'lounge' }, { t0: THROW, t1: PRESS, style: 'chase' }, { t0: 29.7, t1: 32.3, style: 'party' }, { t0: 34.1, t1: DARK, style: 'tension' }];
// ------------------------------- camera ---------------------------------------------------------------------
const bp = t => [[BTN, LANE - 230, 90]];
const SHOT = shots([
  { t: 0, x: 1560, y: 1310, z: 1.32, push: 0.06 }, { t: 0.95, on: ['grim'], size: 'medium', follow: true }, { t: 2.3, on: ['pip'], pts: bp, size: 'medium' }, { t: 4.45, on: ['grim'], size: 'close', follow: true }, { t: 5.75, on: ['grim'], pts: bp, size: 'medium' },
  { t: 7.353, on: ['pip'], size: 'close' }, { t: 8.153, on: ['grim'], size: 'close' }, { t: 9.05, on: ['grim'], pts: bp, size: 'medium', follow: true }, { t: 11.2, on: ['grim'], size: 'medium', follow: true, ease: 0.3 }, { t: 12.95, on: ['grim'], pts: bp, size: 'medium', follow: true },
  { t: 14.25, on: ['pip'], size: 'close' }, { t: 14.803, x: BTN, y: 1290, z: 1.42, push: 0.05 }, { t: 16.3, on: ['pip'], size: 'medium', follow: true }, { t: 17.75, on: ['grim'], size: 'medium', follow: true }, { t: 19.4, on: ['grim'], pts: t => { const d = donut(t); return [[d[0], d[1], 60]]; }, size: 'medium', follow: true },
  { t: THROW + 0.03, on: ['pip'], size: 'medium', follow: false }, { t: WALL - 0.1, x: 1683, y: 1260, z: 1.31 }, { t: 24.75, on: ['pip'], size: 'medium', follow: 0.2 }, { t: ARR + 0.15, on: ['grim'], size: 'medium', at: [0.5, 0.4] }, { t: PRESS - 0.42, on: ['pip'], pts: bp, size: 'medium', dx: -95 },
  { t: PRESS + 0.12, on: ['grim'], size: 'medium', follow: 0.12, at: [0.5, 0.5] },  { t: SPLAT + 0.05, on: ['grim'], size: 'medium', at: [0.5, 0.68], ease: 0.25 }, { t: CATCH - 0.45, on: ['pip'], size: 'medium', follow: true }, { t: CATCH + 0.733, on: ['grim'], size: 'medium' }, { t: TAP1 - 0.08, x: BTN, y: 1290, z: 1.3 }, { t: 33.05, on: ['grim'], size: 'close' }, { t: TAP2 - 0.05, x: BTN, y: 1280, z: 1.28, push: 0.1 }, 
  { t: 36.75, x: 1580, y: 1270, z: 1.25, ease: 0.5, push: 0.08 },
], { end: T_END, at: [0.5, 0.66] });
const CUTS = SHOT.cuts; const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 });
window.QA = { strict: true, surfaces: [{ name: 'button', y: BTOP + 22, x0: BTN - 80, x1: BTN + 80, t0: 13.9, t1: 17.4 }, { name: 'grimhands', y: LANE - 178, x0: 1700, x1: 1800, t0: HUG, t1: T_END }], ignore: [] };
window.FLOOR_MASK = t => { const r = []; for (const p of [...Object.keys(FL).map(i => flo(i, t)), donut(t), mallet(t), dome(t)]) r.push([p[0] - 210, p[1] - 210, p[0] + 210, p[1] + 210]); r.push([BTN - 340, LANE - 200, BTN + 340, LANE + 340]); return r; };
// ------------------------------- draw ---------------------------------------------------------------------------
const zgK = t => seg(t, ZG, ZG + 0.35) * (1 - seg(t, PRESS, PRESS + 0.2)), dark = t => E.sm(seg(t, DARK, DARK + 0.08));
const press = t => { let k = 0; for (const [a, b] of [[CLICK1, 14.98], [15.25, 15.38], [15.65, 17.5], [PRESS - 0.01, PRESS + 0.3]]) k = Math.max(k, Math.min(seg(t, a, a + 0.04), 1 - seg(t, b, b + 0.1))); return k; };
const blink = t => 1 - Math.max(0, ...[36.3, 37.35].map(b => { const q = Math.abs(t - b) / 0.11; return q < 1 ? 1 - q : 0; }));
function outside(cx, cy, t) {
  const s = seg(t, 14.75, 16.4); if (s > 0 && s < 1) { const x = cx + lerp(-620, 620, s), y = cy + 40 + Math.sin(t * 3) * 14; X.fillStyle = '#07031c'; X.beginPath(); X.ellipse(x, y, 230, 150, 0, 0, TAU); X.fill(); for (const d of [-1, 1]) { X.beginPath(); X.moveTo(x + d * 70, y - 120); X.quadraticCurveTo(x + d * 110, y - 210, x + d * 150, y - 190); X.strokeStyle = '#07031c'; X.lineWidth = 22; X.stroke(); circ(x + d * 150, y - 190, 24, '#07031c', 0); } }
  for (const T0 of [TAP1, TAP2]) for (let i = 0; i < 3; i++) { const tt = T0 + i * 0.17, k = 1 - Math.abs(t - tt) / 0.09; if (k > 0) { const y = cy + 210 - 90 * k; X.beginPath(); X.moveTo(cx + 190, cy + 300); X.quadraticCurveTo(cx + 170, y + 40, cx + 130, y); X.strokeStyle = '#063a34'; X.lineWidth = 60; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#1fb08a'; X.lineWidth = 46; X.stroke(); circ(cx + 130, y, 32, '#2fd0a0', 6); } }
  const rise = E.io(seg(t, 34.0, 34.75)); if (rise > 0) { X.save(); X.translate(0, 520 * (1 - rise)); const op = E.back(seg(t, EYE, EYE + 0.3)) * blink(t) * (1 - seg(t, 39.0, 39.12));
    spEye(cx, cy, { open: op, gx: kf(t, [[35.5, 0], [35.6, -0.75], [36.0, -0.75], [36.1, 0.75], [36.7, 0.75], [36.8, 0], [37.4, 0], [37.5, 0.7]]), gy: kf(t, [[35.5, 0], [35.6, 0.55], [36.7, 0.55], [36.8, 0.95], [37.4, 0.95], [37.5, 0.5]]), pupil: kf(t, [[EYE + 0.3, 0.5], [35.5, 0.8], [36.8, 0.8], [37.1, 1.25]]), smile: seg(t, 37.9, 38.15) }); X.restore(); }
}
function drawScene(t) {
  const c = cam(t), zg = zgK(t), dk = dark(t); const p = evalChar('pip', t), g = evalChar('grim', t);
  X.globalAlpha = 1; spRoom(c, t, { zg: Math.max(zg, 0), out: outside });
  const lk = t - LOCKHIT, lk2 = t - WALL, sh = (lk > 0 && lk < 0.5 ? 0.05 * Math.exp(-lk * 6) * Math.sin(lk * 40) : 0) + (lk2 > 0 && lk2 < 0.5 ? 0.06 * Math.exp(-lk2 * 6) * Math.sin(lk2 * 40) : 0);
  spTable(720); spLocker(2150, sh);
  const green = t > 37.95 && Math.floor((t - 37.95) / 0.3) % 2 === 0; spPedestal(BTN, press(t), green ? '#3dff8a' : '#ff2a3f', t);
  // dome arm
  if (t > CLAP && t < DOWN + 0.5) { const y = t < DOWN ? dome(t)[1] - 118 : lerp(DOMEY - 118, 420, E.i2(seg(t, DOWN + 0.12, DOWN + 0.5))); line(BTN, 300, BTN, y, OL, 26); line(BTN, 300, BTN, y, '#b8c8ee', 14); rr(BTN - 30, y - 12, 60, 24, 8, '#ff8a3d', 6); }
  for (const s of [p, g]) if (s.y > LANE - 700) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  const dm = dome(t), dmOnG = (t >= HEAD && t < WALL) || (t >= DHIT && t < OFF), drawDome = () => spDome(dm[0], dm[1], dm[2], domeWob(t));
  if (!dmOnG) drawDome();
  // plunger stuck to the dome while pulling
  if (t > 9.1 && t < HEAD) { const h = t < POP ? handWorld('grim', t, 0, g) : null, a = -0.62, cx = dm[0] + Math.cos(a + dm[2]) * (SP.dome + 6), cy = dm[1] + Math.sin(a + dm[2]) * (SP.dome + 6); if (t < POP) { const k = E.o(seg(t, 9.15, 9.4)), sx = lerp(h[0] - 90, cx, k), sy = lerp(h[1] - 60, cy, k), an = Math.atan2(h[1] - sy, h[0] - sx); spPlunger(sx, sy, h[0] + Math.cos(an) * 46, h[1] + Math.sin(an) * 46); } else { const k = seg(t, POP, HEAD), a2 = arc(t, POP, HEAD, 1640, 1380, 1755, LANE - 26, 260); X.save(); X.translate(a2.x + 75, a2.y); X.rotate(k * TAU); spPlunger(-75, 0, 75, 0); X.restore(); } }
  if (t >= HEAD) { const q = flo('plunger', t); X.save(); X.translate(q[0], q[1]); X.rotate(q[2]); spPlunger(-75, 0, 75, 0); X.restore(); }
  { const q = flo('mug', t); spMug(...q); const zt = t - ZG - 0.5; if (zt > 0 && t < SPLAT) for (let i = 0; i < 6; i++) { const k = seg(zt, i * 0.25, 2.5 + i * 0.3); if (k > 0) ell(q[0] - 40 - i * 34 * k + Math.sin(t * 2 + i) * 10, q[1] - 50 * k - i * 14 * k + Math.cos(t * 1.7 + i) * 12, 17 - i * 1.5 + 2 * Math.sin(t * 5 + i), 16 - i * 1.5 - 2 * Math.sin(t * 5 + i), '#8a4a22', 5); } }
  spPot(...flo('pot', t), t); { const q = flo('book', t); X.save(); X.translate(q[0], q[1]); X.rotate(q[2]); rr(-58, -20, 116, 40, 6, '#7a4af0', 6); rr(-50, -10, 104, 20, 3, '#fff8e0', 0); X.restore(); }
  // small debris in zero g
  if (t > ZG && t < 31) { const R = rng(5); for (let i = 0; i < 26; i++) { const x = 420 + R() * 1700, y0 = LANE - 10, h = 120 + R() * 640, s = R(), yy = t < PRESS + 0.2 ? y0 - h * E.io(seg(t, ZG + 0.2 + s * 0.5, ZG + 2.2 + s)) + Math.sin(t + i) * 16 : Math.min(y0, y0 - h + 1500 * (t - PRESS - 0.2) ** 2); if (yy >= y0 && t < PRESS) continue; X.save(); X.translate(x + Math.sin(t * 0.6 + i) * 30, yy); X.rotate(t * (1 + s) + i); withAlpha(1 - seg(t, 30.2, 31), () => { if (i % 3 === 0) star(0, 0, 15, '#ffe14a', 4); else if (i % 3 === 1) { poly([-11, -7, 0, -13, 11, -7, 11, 7, 0, 13, -11, 7], '#c8d4ff', 4); circ(0, 0, 5, OL, 0); } else rr(-13, -9, 26, 18, 5, ['#ff5a8a', '#5ddc5a', '#ff9a3d'][i % 9 % 3], 4); }); X.restore(); } }
  if (t < GRABC) spCan(...flo('can', t)); const dn = donut(t), dHeld = (t >= 5.5 && t < ZG + 0.35) ? 'pip' : (t >= STEAL && t < TOSS - 0.1) ? 'grim' : t >= CATCH ? 'pip' : null, bites = t > 6.2 ? 1 : 0;
  if (!dHeld) spDonut(dn[0], dn[1], dn[2], 1, bites);
  const ma = mallet(t), mh = malletHeld(t); if (!mh) spMallet(...ma);
  g.hold = hp => { if (mh) { const i = t > GRABM && t < THROW - 0.1 ? 1 : 0; spMallet(hp[i][0], hp[i][1], ma[2] - (g.rot || 0)); } if (dHeld === 'grim') spDonut(hp[0][0], hp[0][1], 0, 1, bites); };
  p.hold = hp => { if (dHeld === 'pip') { const i = t >= CATCH ? 1 : 0; spDonut(hp[i][0], hp[i][1], 0, 1, bites); } if (t >= GRABC && t < PRESS) { const jt = jetOn(t); X.save(); X.translate(hp[0][0], hp[0][1]); X.rotate(kf(t, [[JET - 0.15, 0], [JET, -1.45]])); if (jt) for (let i = 0; i < 9; i++) { const k = (t * 5 + i / 9) % 1; circ(Math.sin(i * 5 + t * 30) * 30 * k, -56 - k * 230, 12 + 26 * k, i % 2 ? '#ffffff' : '#ffd0e4', 4 * (1 - k)); } spCan(0, 0, 0); X.restore(); } };
  if (t >= HUG) { drawActor('grim', t, g); drawActor('pip', t, p); } else { drawActor('pip', t, p); drawActor('grim', t, g); }
  if (dmOnG) { drawDome(); const f = Math.max(0, Math.sin(t * 6)) * 0.3; if (t > 12.6 && t < 13.5) withAlpha(f, () => circ(dm[0] - 30, dm[1] + 30, 34, '#ffffff', 0)); }
  if (jetOn(t)) for (let i = 1; i < 12; i++) { const tt = t - i * 0.035; if (tt < JET) break; const q = handWorld('pip', tt, 0); withAlpha(0.7 * (1 - i / 12), () => circ(q[0] - 60, q[1] + Math.sin(i * 3) * 18, 16 + i * 3, '#ffffff', 0)); }
  crumbs(PH - 60, LANE - 80, 6.25, t); for (const [tt, x, y, r] of [[SMASH, 1540, 1300, 130], [SELF, GX + 20, GHEAD - 10, 130], [WALL, 2030, 1150, 170], [CEIL1, 1790, 760, 130], [FLOOR1, 1600, LANE - 10, 150], [CEIL2, 1420, 760, 130], [MHIT, GEND + 20, GHEAD, 130], [DHIT, GEND, GHEAD - 60, 110]]) impactBurst(x, y, tt, t, r); impactRing(BTN, LANE - 200, CLICK1, t, 300, '#ffffff', 0.5); impactRing(BTN, LANE - 200, PRESS, t, 420, '#ffe14a', 0.5); impactRing(BTN, LANE - 200, ZG, t, 900, '#ff8ae8', 0.8);
  sparkles(CATCH < t ? dn[0] : 0, CATCH < t ? dn[1] : 0, CATCH, t, 8, 130);
  drawImpactFrames(t); dust(GEND, LANE, SPLAT, t, 8, 70); for (const e of [...P.events, ...G.events]) if (e.type === 'land' && e.y === LANE) dust(e.x, LANE, e.t, t, 4, 44);
  X.setTransform(1, 0, 0, 1, 0, 0); if (zg > 0) { X.save(); X.globalCompositeOperation = 'soft-light'; X.fillStyle = `rgba(255,80,220,${0.16 * zg})`; X.fillRect(0, 0, W, H); X.restore(); }
  grade(t, 0);
  if (dk > 0) { X.fillStyle = `rgba(8,3,30,${0.9 * dk})`; X.fillRect(0, 0, W, H); spPar(c, t, SP.f0, () => { X.save(); spWindowPath(); X.clip(); spOutside(t); outside(SP.wx, SP.winY, t); X.restore(); }); applyCam(c, t); if (t < 39.1) glowDot(BTN, 1190, 520, '#5affc0', 0.3 * dk); 
    if (t < 39.05) for (const [s, sp] of [[p, SPEC.pip], [g, SPEC.grim]]) for (const d of [-1, 1]) { const ex = s.x + d * sp.eyeX * s.R, ey = s.y - s.R + sp.eyeY * s.R; ell(ex, ey, sp.eyeRx * s.R, sp.eyeRy * s.R * 1.1, '#ffffff', 0); circ(ex + (s.lx || 0) * 8, ey + (s.ly || 0) * 8, 6, '#120604', 0); } }
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
