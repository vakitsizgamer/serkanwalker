'use strict';
// ===========================================================================
//  Episode 14 — BUBBLE GUM. Pip cranks the last giant gumball out of his gumball machine and blows happy
//  bubbles. Grim pops Pip's bubble with a pushpin (gum all over Pip's face), leapfrogs over him, lifts the
//  machine's globe and pours every gumball into his own mouth. His mega bubble lifts him to the ceiling; Pip's
//  jumps miss, and Pip's pin-on-a-broom only makes Grim float away... right next to the ceiling fan. Pip flips
//  the fan on: the blade pops the bubble and the gum glues Grim to the fan, spinning. Pip switches it off, the gum
//  stretches Grim down like a yo-yo, Pip pops one small bubble in his face, and the gum snaps Grim back up — bonk.
//  Look: 2D characters in a 2.5D candy playroom (perspective ceiling and floor, parallax window), selective 3D fan.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;
const T_END = 38.6; window.T_TOTAL = T_END;
const LANE = GM.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0; const CUR = {};

// ------------------------------- places / beats --------------------------------
const MX = 520, PX0 = 730, RUGX = 1120, GX0 = 1600, SWX = 900, SWY = 1220, BROOMX = 1470, PINX = 1250;
const FANX = 1900, FANC = GM.ceil, HANGY = FANC + FAN.rod + 40 + 2.28 * GR;          // Grim's feet when hanging under a blade
const CR = [0, 0.5], SHOOT = 0.5, PJ = [0.6, 1.25], CATCH = 0.92, MOUTH = 1.5, CHEW = [1.6, 2.85], BUB1 = [2.9, 3.85];
const PHOP = 4.3, BUB2 = [5.3, 7.6], POP2 = 7.6, PINOUT = 4.85, TIP = [5.2, 7.15];
const PINDROP = 8.75, GJUMP = 8.95, LIFT = [9.95, 10.35], POUR = [10.4, 11.2], BACK = [11.3, 11.65], WIPE = [10.3, 10.9];
const GCHEW = [11.8, 12.6], BLOW = [12.6, 14.3], RISE = [13.6, 15.0], J1 = 15.55, J2 = 16.7;
const PINGRAB = 18.55, BROOMGRAB = 19.15, STICK = 19.45, POKE1 = 20.25, DRIFT1 = [20.1, 20.8], POKE2 = 21.25, DRIFT2 = [21.15, 22.1];
const BDROP = 22.6, SWON = 23.45, POP3 = 23.9, ATT = [POP3, POP3 + 0.25], SWOFF = 27.67;
const DESC = [30.05, 31.35], PBLOW = [31.6, 32.7], POP4 = 32.75, SNAP = 34.1, BONK = 34.35;
const MINI = [35.75, 36.75], MINIPOP = 36.8, HIC = 37.6, LASTHOP = 37.0;
const FLOATY = 1000;

// ------------------------------- fan angle (precomputed) --------------------------------
const WMAX = 7.2, RAMP = 0.9;
function fanW(t, D) {
  if (t < SWON) return 0;
  let w = WMAX * Math.min(1, (t - SWON) / RAMP);
  if (t > SWOFF) w *= Math.max(0, 1 - (t - SWOFF) / D);
  return w;
}
const DT = 1 / 240;
function fanIntegrate(D, t1) { let a = 0; for (let t = SWON; t < t1; t += DT) a += fanW(t + DT / 2, D) * DT; return a; }
const TH0 = Math.PI - 0.8;                                                   // blades at rest: none over the bubble
const BASE = fanIntegrate(1, SWOFF);                                         // angle gained before the switch-off
const THPRE = Math.PI - 0.35;                                                // where Grim stops (front, left of the hub)
let FAND = 1.6; { const tgt = THPRE - TH0, x = BASE + WMAX * 1.0 / 2; let n = Math.ceil((x - tgt) / TAU); for (let k = n; k < n + 3; k++) { const d = 2 * (tgt + k * TAU - BASE) / WMAX; if (d >= 1.0 && d <= 2.6) { FAND = d; break; } } }
const STOP = SWOFF + FAND;
const FANTAB = []; { let a = TH0; for (let t = 0; t <= T_END + 0.1; t += DT) { FANTAB.push(a); a += fanW(t + DT / 2, FAND) * DT; } }
function fanTheta(t) { const i = clamp(t / DT, 0, FANTAB.length - 1), j = Math.floor(i); let a = lerp(FANTAB[j], FANTAB[Math.min(j + 1, FANTAB.length - 1)], i - j); if (t > BONK) a -= 0.75 * E.o(seg(t, BONK, BONK + 0.9)); return a; }
function fanSpin(t) { return clamp(fanW(t, FAND) / WMAX); }

// ------------------------------- gum amounts --------------------------------------
function pipBubble(t) {
  if (t > BUB1[0] && t < BUB1[1]) return PR * 0.62 * E.o(seg(t, BUB1[0], BUB1[1] - 0.05));
  if (t > BUB2[0] && t < POP2) return PR * 0.98 * E.io(seg(t, BUB2[0], BUB2[1] - 0.2));
  if (t > PBLOW[0] && t < POP4) return PR * 0.85 * E.io(seg(t, PBLOW[0], PBLOW[1]));
  if (t > MINI[0] && t < MINIPOP) return PR * 0.45 * E.o(seg(t, MINI[0], MINI[1]));
  return 0;
}
function grimBubble(t) {
  if (t > BLOW[0] && t < POP3) { let r = 250 * E.io(seg(t, BLOW[0], BLOW[1])) + 20 * E.io(seg(t, DRIFT2[0], DRIFT2[0] + 0.5)); return r + (t > BLOW[1] ? 4 * Math.sin(t * 5) : 0); }
  if (t > HIC && t < HIC + 0.32) return 26 * E.o(seg(t, HIC, HIC + 0.3));
  return 0;
}
const pipGoo = t => (t > POP2 ? 1 : 0) * (1 - E.io(seg(t, WIPE[0], WIPE[1])));
const grimGoo = t => (t > POP4 ? 1 : 0);
const grimSplat = t => (t > POP3 ? 1 : 0) * (1 - 0.3 * seg(t, 28, 30));
// bubble centre in character-local coordinates (body centre = 0,0)
const pipBubLocal = (R, r, dir) => [dir * (0.12 * R + 0.78 * r), 0.36 * R - 0.12 * r];
const grimBubLocal = (R, r, dir) => r < 60 ? [dir * (0.12 * R + 0.8 * r), 0.38 * R] : [dir * (0.12 * R + 0.62 * r), 0.38 * R - 0.72 * r];
function bubWorld(id, t, r) { const s = evalChar(id, t), dir = Math.sign(s.faceX || 1), R = s.R, l = (id === 'pip' ? pipBubLocal : grimBubLocal)(R, r, dir); return [s.x + l[0], s.y - R + l[1]]; }
const pipFront = R => { const s = CUR.pip; if (!s) return; gmGoo(R, pipGoo(NOW), NOW); const r = pipBubble(NOW); if (r > 1) { const [x, y] = pipBubLocal(R, r, Math.sign(s.faceX || 1)); gmBubble(x, y, r, NOW, 0.5); } };
// Grim's big bubble sits behind him (he stays readable in front of it); a gum knob at his mouth joins them
const grimBehind = R => { const s = CUR.grim; if (!s) return; const r = grimBubble(NOW); if (r > 60) { const [x, y] = grimBubLocal(R, r, Math.sign(s.faceX || 1)); gmBubble(x, y, r, NOW, 1); } };
const grimFront = R => { const s = CUR.grim; if (!s) return; gmSplats(R, grimSplat(NOW), NOW); gmGoo(R, grimGoo(NOW), NOW); const r = grimBubble(NOW), dir = Math.sign(s.faceX || 1);
  if (r > 60) { const mx = dir * 0.16 * R, my = 0.38 * R; X.beginPath(); X.moveTo(mx, my); X.quadraticCurveTo(mx + dir * R * 0.55, my - R * 0.05, mx + dir * R * 0.75, my - R * 0.55); X.strokeStyle = OL; X.lineWidth = 34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = GM.gum; X.lineWidth = 24; X.stroke(); circ(mx, my, R * 0.16, GM.gum, 5); }
  else if (r > 1) { const [x, y] = grimBubLocal(R, r, dir); gmBubble(x, y, r, NOW, 0.5); } };

// ------------------------------- held-prop drawers ----------------------------------
const ballHold = hp => { const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2; gmBall(x, y - 18, 26, GM.gum, NOW * 3); };
const ballMouth = i => hp => { const [x, y] = hp[i]; gmBall(x, y - 4, 22 * (1 - 0.5 * seg(NOW, MOUTH - 0.1, MOUTH)), GM.gum, 0); };
const pinHoldG = hp => { const [x, y] = hp[0]; gmPin(x - 56, y, Math.PI / 2, 0.9); };
const pinHoldP = hp => { const [x, y] = hp[1]; gmPin(x, y + 40, 0, 0.8); };
const broomHold = hp => { const i = NOW < 19.6 ? 1 : 0, [x, y] = hp[i]; gmBroom(x, y + 150, 0, NOW > STICK); if (NOW > PINGRAB && NOW < STICK) { const [x2, y2] = hp[1 - i]; gmPin(x2, y2 + 40, 0, 0.8); } };

// ------------------------------- Grim -------------------------------------------
const G = track('grim', GX0, LANE, { expr: 'bored' }).face(-1).look([PX0, LANE - 120]).set({ front: grimFront, behind: grimBehind });
G.hands([[0.35, 0.12], [-0.35, 0.18]], 0.01);
G.at(3.2).look([PX0, LANE - 200]).expr('confused');
G.at(4.2).expr('angry').vo('hmph', { pitch: 0.95 }).set({ steam: 1 });
G.at(4.6).set({ steam: undefined }).expr('evil').look([RUGX, LANE - 120]).vo('giggle', { dt: 0.1 });
G.at(PINOUT - 0.1).hands([[-1.05, -0.5], [-0.35, 0.18]], 0.12).at(PINOUT).set({ hold: pinHoldG }).cue('pop', 0.5, 1.4).cue('ting', 0.4, 1.3);
G.at(TIP[0]).hands([[-0.95, -0.1], [-0.55, -0.62]], 0.2).walkTo(1420, { sfx: 'tiptoe', gain: 0.3, d: TIP[1] - TIP[0] });
G.at(7.3).hands([[-0.8, 0.0], [-0.55, -0.62]], 0.12);
G.at(POP2 - 0.08).hands([[-1.35, 0.02], [-0.55, -0.62]], 0.07).impact(0.08);
G.at(7.75).expr('laugh').vo('laugh', { n: 5 }).hands([[-1.0, -0.4], [0.5, 0.2]], 0.2);
G.at(8.55).expr('evil').look([MX, LANE - 400]);
G.at(PINDROP - 0.05).set({ hold: undefined }).hands(null, 0.2);
G.at(GJUMP).jumpTo(650, LANE, { h: 330, d: 0.7 }).look([MX, LANE - 330]);
G.at(9.8).hands([[-1.45, -2.0], [-0.55, -2.35]], 0.15).cue('tap', 0.4, 1.2);
G.at(LIFT[0]).hands([[-0.75, -2.35], [0.55, -2.35]], LIFT[1] - LIFT[0]).expr('excited');
G.at(POUR[0] - 0.05).expr('bite').set({ rot: 0.22 }).hands([[-0.7, -2.2], [0.6, -2.2]], 0.15);
for (let t = POUR[0]; t < POUR[1]; t += 0.1) { const k = seg(t, POUR[0], POUR[1]); G.set({ sx: 1 + 0.22 * k, sy: 1 - 0.05 * k }, t); }
G.at(POUR[1] + 0.02).set({ rot: undefined }).expr('chew');
G.at(BACK[0]).hands([[-1.5, -1.9], [-0.7, -2.2]], 0.2).at(BACK[1]).hands(null, 0.25);
G.at(GCHEW[0] - 0.1).face(1).look([RUGX, LANE - 120]).expr('evil').at(GCHEW[0] + 0.2).expr('chew');
for (let t = GCHEW[0]; t < GCHEW[1]; t += 0.2) { G.impact(0.05, t - G.t); cue(t, 'munch', 0.5, 0.75 + 0.1 * hash(t)); }
G.at(BLOW[0]).expr('strain').vo('strain', { d: 1.4 });
for (let t = BLOW[0]; t < BLOW[1]; t += 0.1) { const k = E.io(seg(t, BLOW[0], BLOW[1])); G.set({ sx: 1.22 - 0.22 * k, sy: 0.95 + 0.05 * k }, t); }
G.set({ sx: undefined, sy: undefined }, BLOW[1]);
// expressions / hands while floating are scheduled before the float paths (a path moves the track clock)
G.at(14.4).expr('excited').look([RUGX, LANE - 300]).hands([[-1.2, -0.4], [1.2, -0.4]], 0.2);
G.at(15.1).expr('tongue').look([840, LANE - 120]).vo('giggle', { dt: 0.1, pitch: 1.1 });
for (let t = 15.2; t < 16.2; t += 0.18) G.at(t).hands([[-0.9, -1.0], [1.2, -0.3]], 0.08).hands([[-1.2, -0.3], [0.9, -1.0]], 0.08, 0.09);
G.at(16.15).set({ sy: 0.88, sx: 1.05 }).expr('laugh').vo('laugh', { n: 4 }).at(16.45).set({ sx: undefined, sy: undefined });
G.at(17.0).set({ sy: 0.88, sx: 1.05 }).at(17.3).set({ sx: undefined, sy: undefined }).expr('tongue').vo('giggle', { pitch: 1.05 });
G.at(18.2).expr('joy').hands([[-0.6, 0.2], [0.6, 0.2]], 0.3);
G.at(19.6).look([BROOMX, LANE - 400]).expr('confused');
G.at(20.0).expr('shock').vo('gasp', { pitch: 0.9 });
G.at(20.85).expr('tongue').look([600, LANE - 150]);
G.at(21.12).expr('strain');
G.at(22.2).expr('laugh').vo('laugh', { n: 5 }).look([620, LANE - 150]);
G.at(23.1).expr('tongue');
G.at(SWON + 0.1).expr('confused').look([FANX, FANC + 140]);
G.at(23.7).expr('shock').vo('gasp');
G.t = RISE[0];
G.path(RISE[1] - RISE[0], t => { const k = E.io(seg(t, RISE[0], RISE[1])); return { x: lerp(650, 700, k), y: lerp(LANE, FLOATY, k), air: k > 0 }; });
const floatBob = (x, y) => t => ({ x, y: y + 8 * Math.sin((t - RISE[1]) * 3), air: true });
G.path(DRIFT1[0] - RISE[1], floatBob(700, FLOATY));
G.path(DRIFT1[1] - DRIFT1[0], t => { const k = E.io(seg(t, DRIFT1[0], DRIFT1[1])); return { x: lerp(700, 430, k), y: FLOATY + 8 * Math.sin((t - RISE[1]) * 3) - 10 * Math.sin(k * Math.PI), air: true }; });
G.path(DRIFT2[0] - DRIFT1[1], floatBob(430, FLOATY));
G.path(DRIFT2[1] - DRIFT2[0], t => { const k = E.io(seg(t, DRIFT2[0], DRIFT2[1])); return { x: lerp(430, 1280, k), y: lerp(FLOATY, 1010, k) + 8 * Math.sin((t - RISE[1]) * 3) - 40 * Math.sin(k * Math.PI), air: true }; });
G.path(POP3 - DRIFT2[1], floatBob(1280, 1010));
// popped: the gum glues Grim under the blade; he circles with it (selective 3D), the bonk at the end turns it back
const tipAt = t => gmBladeTip(FANX, FANC, fanTheta(t));
G.at(POP3).impact(0.3).expr('shock').hands([[-1.2, -0.9], [1.2, -0.9]], 0.08).vo('scream', { d: 1.2 });
G.at(25.3).expr('scared').vo('whoa', { pitch: 0.9 });
G.at(26.6).vo('scream', { d: 0.9 }).expr('shock');
G.at(28.3).expr('strain').set({ dizzy: 1 }).hands(null, 0.4);
G.at(29.8).face(-1).look([1410, LANE - 120]);
G.at(30.6).vo('whoa', { pitch: 0.85 }).expr('shock');
G.at(31.2).set({ dizzy: undefined }).expr('angry').vo('grr', { d: 0.5 }).hands([[-1.1, 0.2], [1.1, 0.2]], 0.3);
G.at(POP4).impact(0.2).expr('shock').vo('oof', { pitch: 0.9 });
G.at(33.3).expr('angry').set({ steam: 1, rage: 1 }).vo('grr', { d: 0.7 });
G.at(SNAP).expr('shock').set({ steam: undefined, rage: undefined }).hands([[-1.2, 0.7], [1.2, 0.7]], 0.1).vo('whoa', { pitch: 1.1 });
G.at(BONK).impact(0.4).expr('strain').hands(null, 0.4);
G.at(34.8).set({ dizzy: 1 }).expr('sad');
G.at(HIC).impact(0.12).expr('shock').at(HIC + 0.45).expr('sad');
G.t = POP3;
G.path(T_END + 0.5 - POP3, t => {
  const th = fanTheta(t), tip = tipAt(t), sn = Math.sin(th), spd = fanSpin(t);
  let x = tip[0], y = HANGY + (tip[1] - (FANC + FAN.rod)), str = 1;
  if (t > DESC[0]) { const k = seg(t, DESC[0], DESC[1]); str = lerp(1, 1, 0); const drop = 705 * E.o(k) + 40 * Math.sin(k * Math.PI * 3) * (1 - k); y += drop * (t < SNAP ? 1 : 1 - E.i2(seg(t, SNAP, BONK))); }
  if (t < ATT[1]) { const k = E.io(seg(t, ATT[0], ATT[1])); x = lerp(1280, x, k); y = lerp(1010, y, k); }
  const sw = t > STOP && t < DESC[0] ? 0.12 * Math.sin((t - STOP) * 6) * Math.exp(-(t - STOP) * 1.5) : 0;
  return { x, y, air: true, rot: -0.5 * spd * Math.cos(th) + sw + (t > BONK ? 0.25 * Math.sin((t - BONK) * 9) * Math.exp(-(t - BONK) * 2.5) : 0), sx: 1 + 0.1 * sn * (t < DESC[0] ? 1 : 0), sy: 1 + 0.1 * sn * (t < DESC[0] ? 1 : 0) };
});
G.build();

// ------------------------------- Pip --------------------------------------------
const P = track('pip', PX0, LANE, { expr: 'excited' }).face(-1).look([MX + 60, LANE - 300]).set({ front: pipFront });
const crankHand = a => { const [wx, wy] = gmCrank(MX, a); return [[(wx - PX0) / PR, (wy - (LANE - PR)) / PR], [0.9, 0.3]]; };
const crankA = t => TAU * 1.5 * E.io(seg(t, CR[0], CR[1]));
P.hands(crankHand(0), 0.01);
for (let t = 0.04; t <= CR[1] + 0.001; t += 0.04) P.at(t).hands(crankHand(crankA(t)), 0.04);
P.at(SHOOT).expr('shock').look([MX - 60, LANE - 200]).hands([[-0.45, -1.2], [0.45, -1.2]], 0.15);
P.at(CATCH).set({ hold: ballHold }, CATCH).expr('excited').look([PX0, LANE - 360]).vo('yay', { dt: 0.05 });
P.t = PJ[0]; P.at(PJ[0]).path(PJ[1] - PJ[0], t => { const k = seg(t, PJ[0], PJ[1]); return { x: PX0, y: LANE - 230 * Math.sin(k * Math.PI), air: k > 0 && k < 1 }; });
P.at(PJ[1]).impact(0.25).cue('land_small', 0.6);
P.at(1.3).hands([[-0.3, -0.9], [0.2, -0.6]], 0.15).look([PX0 - 200, LANE - 120]).expr('joy');
P.at(MOUTH - 0.2).set({ hold: ballMouth(0) }).hands([[-0.15, 0.25], [0.9, 0.3]], 0.2).at(MOUTH).set({ hold: undefined }).expr('chew');
P.at(MOUTH + 0.1).hands(null, 0.25);
for (let t = CHEW[0]; t < CHEW[1]; t += 0.28) { P.impact(0.06, t - P.t); cue(t, 'munch', 0.45, 1.15 + 0.1 * hash(t)); }
P.at(BUB1[0]).expr('joy').look([PX0 - 300, LANE - 140]);
P.at(BUB1[1] + 0.08).expr('laugh').vo('giggle', { n: 5 });
P.at(PHOP).hopTo(RUGX, { antic: false, n: 2, h: 60, d: 0.5 }).face(1).look([RUGX + 300, LANE - 120]).expr('happy');
P.at(5.0).expr('chew');
P.at(BUB2[0]).expr('joy');
P.at(POP2).impact(0.3).expr('shock').vo('whoa', { pitch: 1.2 });
// blind with gum on his face: little stumbles and flailing hands
for (let t = 7.8; t < WIPE[0] - 0.1; t += 0.24) P.at(t).hands([[-1.3, -0.7], [1.1, -0.1]], 0.1).hands([[-1.1, -0.1], [1.3, -0.7]], 0.1, 0.12);
P.t = 7.7; P.path(WIPE[0] - 7.7, t => { const u = t - 7.7; return { x: RUGX + 45 * Math.sin(u * 3.4) - 20 * Math.sin(u * 7.1), y: LANE - Math.abs(Math.sin(u * 7)) * 14 * (1 - seg(t, WIPE[0] - 0.2, WIPE[0])), air: Math.abs(Math.sin(u * 7)) * (1 - seg(t, WIPE[0] - 0.2, WIPE[0])) > 0.1 }; });
P.at(WIPE[0]).hands([[-0.55, -0.45], [0.55, -0.45]], 0.15).expr('strain');
for (let t = WIPE[0] + 0.15; t < WIPE[1]; t += 0.14) P.at(t).hands([[-0.4, -0.7], [0.4, -0.3]], 0.07).hands([[-0.55, -0.35], [0.55, -0.6]], 0.07, 0.07);
P.at(WIPE[1]).hands(null, 0.25).expr('chew').look([700, LANE - 300]);
P.at(11.05).expr('shock').vo('gasp', { pitch: 1.15 });
P.at(11.9).expr('angry').hopTo(950, { antic: false, n: 1, h: 60, d: 0.45 });
P.at(13.75).expr('shock').look([700, LANE - 500]).vo('whoa', { pitch: 1.2 });
P.at(15.0).expr('determined').hopTo(840, { antic: false, n: 1, h: 50, d: 0.35 }).face(-1);
P.at(J1).hands(null, 0.1).hands([[-0.4, -1.5], [-0.9, -1.35]], 0.12, 0.3).expr('strain', 0.3).vo('strain', { d: 0.4, dt: 0.3 }).jumpTo(840, LANE, { h: 330, antic: true });
P.at(J2 - 0.2).hands(null, 0.15).hands([[-0.3, -1.55], [-0.8, -1.45]], 0.12, 0.5).expr('strain', 0.5).vo('strain', { d: 0.4, pitch: 1.1, dt: 0.5 }).jumpTo(820, LANE, { h: 360 });
console.log('J2end', P.t); P.at(Math.max(17.25, P.t)).hands(null, 0.25).expr('angry').set({ steam: 1 }).vo('grr', { pitch: 1.25 });
P.at(17.8).set({ steam: undefined }).look([PINX, LANE]).expr('confused');
P.at(18.0).expr('excited').hopTo(PINX - 90, { antic: false, n: 2, h: 50, d: 0.42 });
P.at(18.45).hands(P.handPose(1, 1.0, 0.75), 0.12).look([PINX, LANE]);
P.at(PINGRAB).set({ hold: pinHoldP }).cue('tap', 0.4, 1.3);
P.at(18.68).hands([[-0.9, 0.3], [0.9, -0.2]], 0.12).hopTo(BROOMX - 110, { antic: false, n: 1, h: 50, d: 0.35 }).look([BROOMX, LANE - 300]);
P.at(19.05).hands([[-0.9, 0.3], [1.05, -0.6]], 0.1);
P.at(BROOMGRAB).set({ hold: broomHold }).cue('tap', 0.5, 0.9).hands([[-0.5, -1.6], [0.85, -0.7]], 0.15);
P.at(STICK).cue('tap', 0.6, 1.4).expr('determined');
P.at(19.6).hands([[-0.85, -0.7], [0.6, 0.3]], 0.15).hopTo(900, { antic: false, n: 2, h: 50, d: 0.45 }).look([800, LANE - 650]);
P.at(POKE1 - 0.08).hands([[-0.85, -1.4], [0.6, 0.3]], 0.08).expr('strain').at(POKE1 + 0.25).hands([[-0.85, -0.7], [0.6, 0.3]], 0.15);
P.at(20.6).expr('angry').hopTo(600, { antic: false, n: 1, h: 50, d: 0.4 }).look([450, LANE - 650]);
P.at(POKE2 - 0.08).hands([[-0.85, -1.4], [0.6, 0.3]], 0.08).expr('strain').at(POKE2 + 0.25).hands([[-0.85, -0.7], [0.6, 0.3]], 0.15);
P.at(21.6).face(1).look([1280, LANE - 650]).expr('angry').set({ steam: 1 });
P.at(22.3).set({ steam: undefined }).look([FANX, FANC + 150]).expr('confused');
P.at(22.4).look([SWX, SWY]).expr('excited').vo('huh', { pitch: 1.25 });
P.at(BDROP).set({ hold: undefined }).hands(null, 0.2).cue('thud', 0.35, 1.4);
P.at(22.68).hopTo(SWX - 100, { antic: false, n: 1, h: 50, d: 0.28 }).look([SWX, SWY]);
P.at(SWON - 0.45).hands(P.handPose(1, 1.0, -0.95), 0.08, 0.35).jumpTo(SWX - 100, LANE, { h: 170, antic: true });
P.at(23.95).hands(null, 0.2).expr('determined').look([1280, LANE - 600]);
P.at(24.15).expr('laugh').vo('laugh', { n: 6 });
for (const t of [24.4, 24.9, 25.4]) P.at(t).set({ rot: 0.12 }).set({ rot: -0.1 }, t + 0.25);
P.at(25.75).set({ rot: undefined }).expr('joy');
P.at(26.4).expr('laugh').vo('giggle', { n: 6 });
P.at(27.1).expr('happy').look([SWX, SWY]);
P.at(SWOFF - 0.45).hands(P.handPose(1, 1.0, -0.95), 0.08, 0.35).jumpTo(SWX - 100, LANE, { h: 170, antic: true });
P.at(28.3).hands(null, 0.2).look([1600, 900]).expr('happy');
P.at(29.4).hopTo(1410, { antic: false, n: 3, h: 60, d: 0.8 }).face(1).look([1600, 900]);
P.at(30.6).look([1600, LANE - 120]).expr('excited');
P.at(31.3).expr('evil').at(PBLOW[0]).expr('chew');
P.at(POP4 + 0.15).expr('laugh').vo('laugh', { n: 5 });
P.at(33.6).expr('shock').look([1600, LANE - 160]);
P.at(SNAP + 0.1).look([1700, 800]);
P.at(BONK + 0.1).expr('laugh').vo('giggle', { n: 6 });
P.at(35.2).look([1410, LANE + 400]).expr('happy').hopTo(1380, { antic: false, n: 1, h: 50, d: 0.3 });
P.at(MINI[0]).expr('chew');
P.at(MINIPOP + 0.05).expr('laugh').vo('giggle', { n: 4 });
P.at(LASTHOP).look([1380, LANE + 400]).expr('joy').hopTo(1360, { n: 1, h: 90, d: 0.4 });
P.build(); linkProps();

// ------------------------------- world props -------------------------------------
function ballState(t) { // the giant gumball out of the chute
  if (t < SHOOT || t > CATCH) return null;
  const [x0, y0] = gmChute(MX), a = arc(t, SHOOT, CATCH, x0, y0, PX0, LANE - 230 - PR - 1.25 * PR - 18, 420); return { x: a.x, y: a.y, rot: t * 12 };
}
function globeState(t) { // the machine globe: on the machine, lifted above Grim's head, turned over, put back
  const [mx, my] = gmGlobePos(MX), fill = 1 - seg(t, POUR[0], POUR[1]);
  if (t < LIFT[0] || t > BACK[1]) return { x: mx, y: my, rot: 0, fill, on: true };
  const g = evalChar('grim', t), top = [g.x + 0.05 * GR, g.y - 2 * GR - 1.55 * GR];
  if (t < LIFT[1]) { const k = E.io(seg(t, LIFT[0], LIFT[1])); return { x: lerp(mx, top[0], k), y: lerp(my, top[1], k) - 60 * Math.sin(k * Math.PI), rot: Math.PI * 0.95 * k, fill }; }
  if (t < BACK[0]) return { x: top[0], y: top[1] + 4 * Math.sin(t * 40) * (t < POUR[1] ? 1 : 0), rot: Math.PI * 0.95, fill };
  const k = E.io(seg(t, BACK[0], BACK[1])); return { x: lerp(top[0], mx, k), y: lerp(top[1], my, k) - 80 * Math.sin(k * Math.PI), rot: Math.PI * 0.95 * (1 - k), fill };
}
function drawPour(t) { // gumballs streaming from the upturned globe into Grim's mouth
  if (t < POUR[0] || t > POUR[1] + 0.2) return;
  const gs = globeState(t), g = evalChar('grim', t), mx = g.x + 0.1 * GR, my = g.y - GR + 0.4 * GR;
  const ox = gs.x - Math.sin(gs.rot) * GMM.globeR * 0.95, oy = gs.y + GMM.globeR * 0.9;
  for (let i = 0; i < 9; i++) { const u = ((t * 3.2 + i / 9) % 1); if (t > POUR[1] && u < (t - POUR[1]) / 0.2) continue; gmBall(lerp(ox, mx, u) + 10 * Math.sin(i * 2.3), lerp(oy, my, u * u), 13, GM_BALL[i % 8], 0); }
}
function pinState(t) { // Grim's pushpin: held → dropped on the floor → Pip picks it up (then drawn in hands)
  if (t < PINDROP || t > PINGRAB) return null;
  if (t < PINDROP + 0.45) { const g = evalChar('grim', PINDROP), x0 = g.x - 1.0 * GR - 50, y0 = g.y - GR; const a = arc(t, PINDROP, PINDROP + 0.45, x0, y0, PINX, LANE + 6, 120); return { x: a.x, y: a.y, rot: t * 14 }; }
  return { x: PINX, y: LANE + 6, rot: -1.2 };
}
function broomState(t) {
  if (t < BROOMGRAB) return { x: BROOMX, y: GM.wallBase - 4, rot: -0.16 };
  if (t < BDROP) return null;
  const s0 = evalChar('pip', BDROP), x0 = s0.x - PR * 0.85, k = E.i2(seg(t, BDROP, BDROP + 0.45));
  return { x: lerp(x0, x0 - 90, k), y: lerp(LANE - PR - 0.7 * PR + 150, LANE + 30, k), rot: lerp(0, -1.5, k), pin: true };
}
const swOn = t => (t > SWON && t < SWOFF);

// ------------------------------- camera -----------------------------------------
const gb = t => { const r = grimBubble(t); if (r < 60) return []; const [x, y] = bubWorld('grim', t, r); return [[x, y, r]]; };
const SHOT = shots([
  { t: 0, on: ['pip'], pts: () => [[MX, LANE - 380, 110], [MX - 40, LANE - 120, 80]], size: 'close', at: [0.5, 0.58], push: 0.06 },
  { t: 0.55, on: ['pip'], pts: () => [[MX, LANE - 380, 110], [PX0, LANE - 560, 60]], size: 'medium', ease: 0.45, at: [0.5, 0.58] },
  { t: 1.4, on: ['pip'], size: 'close', ease: 0.7, at: [0.5, 0.6] },
  { t: 4.15, on: ['grim'], size: 'close', at: [0.5, 0.6] },
  { t: 5.05, on: ['pip', 'grim'], size: 'medium', ease: 0.9, follow: 0.3 },
  { t: 7.25, on: ['pip', 'grim'], size: 'close', ease: 0.4, at: [0.5, 0.6] },
  { t: 8.6, on: ['grim', 'pip'], size: 'medium', follow: 0.35, lead: 0.25, ease: 0.6 },
  { t: 10.0, on: ['grim'], pts: () => [[MX + 60, LANE - 620, 110]], size: 'medium', ease: 0.6, at: [0.5, 0.6] },
  { t: 11.0, on: ['pip', 'grim'], pts: () => [[650, LANE - 520, 60]], size: 'medium', ease: 0.6 },
  { t: 12.55, on: ['grim'], pts: t => [[700, FANC + 40, 60], ...gb(t)], size: 'medium', ease: 1.0, at: [0.5, 0.5] },
  { t: 15.25, on: ['pip', 'grim'], pts: t => gb(t), size: 'wide', ease: 0.7, at: [0.5, 0.52] },
  { t: 17.7, on: ['pip'], pts: () => [[PINX + 60, LANE, 60]], size: 'medium', follow: 0.3, ease: 0.6, at: [0.5, 0.62] },
  { t: 19.55, on: ['pip', 'grim'], pts: t => gb(t), size: 'wide', follow: 0.4, ease: 0.8, at: [0.5, 0.52] },
  { t: 22.25, on: ['pip'], pts: () => [[SWX, SWY, 70]], size: 'close', ease: 0.95, at: [0.5, 0.62] },
  { t: 23.3, on: ['pip', 'grim'], pts: t => [[FANX, FANC + 140, 340], ...gb(t)], size: 'wide', ease: 1.0, at: [0.5, 0.5] },
  { t: POP3, pts: () => [[FANX - 330, HANGY - 150, 100], [FANX + 330, HANGY - 150, 100], [FANX, FANC + 110, 60]], size: 'medium', at: [0.5, 0.45], z: 1.2, push: 0.08 },
  { t: 25.6, on: ['pip'], size: 'close', at: [0.5, 0.6] },
  { t: 26.5, pts: () => [[FANX - 330, HANGY - 150, 100], [FANX + 330, HANGY - 150, 100], [FANX, FANC + 110, 60]], size: 'medium', at: [0.5, 0.45], z: 1.2, push: 0.06 },
  { t: 27.2, on: ['pip'], pts: () => [[SWX, SWY, 70]], size: 'medium', at: [0.5, 0.6] },
  { t: 28.3, on: ['grim'], pts: () => [[FANX, FANC + 140, 340]], size: 'medium', ease: 1.25, at: [0.5, 0.5] },
  { t: 29.6, on: ['pip', 'grim'], pts: () => [[1600, FANC + 140, 80]], size: 'medium', follow: 0.3, ease: 0.9, at: [0.5, 0.52] },
  { t: 31.4, on: ['pip', 'grim'], size: 'close', ease: 0.7, at: [0.5, 0.6] },
  { t: 33.9, on: ['pip', 'grim'], pts: () => [[1650, FANC + 120, 120]], size: 'medium', at: [0.5, 0.52] },
  { t: 35.3, on: ['pip'], size: 'close', ease: 0.8, at: [0.5, 0.6] },
  { t: 37.35, on: ['grim'], pts: () => [[FANX, FANC + 110, 60]], size: 'close', at: [0.5, 0.55], push: 0.08 },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- impacts / sound / music --------------------------
for (let t = 0.02; t < CR[1]; t += 0.12) cue(t, 'rattle', 0.45, 1.1 + 0.1 * hash(t));
cue(0.05, 'creak', 0.4, 1.3); cue(SHOOT, 'pop', 0.8, 0.8); cue(SHOOT + 0.02, 'boing_small', 0.6, 1.2); cue(SHOOT + 0.05, 'whoosh', 0.5, 1.3);
cue(CATCH, 'plop', 0.7, 1.1); cue(CATCH + 0.05, 'sparkle', 0.4);
cue(MOUTH, 'plop', 0.6, 1.3); cue(MOUTH + 0.05, 'munch', 0.6, 1.2);
cue(BUB1[0] + 0.1, 'slide_up', 0.35, 1.6); cue(BUB1[1], 'pop', 0.7, 1.4);
cue(PINOUT + 0.3, 'sneak', 0.3);
cue(BUB2[0] + 0.1, 'slide_up', 0.4, 1.2); cue(BUB2[0] + 1.1, 'slide_up', 0.35, 1.05);
cue(POP2, 'pop', 1.0, 0.9); cue(POP2 + 0.02, 'squish', 0.8, 0.9); hitStop(POP2, 0.08); camPunch(POP2, 0.05); addShake(POP2, 8, 0.25, 0);
cue(7.9, 'mmph', 0.6, 1.2); cue(8.9, 'mmph', 0.5, 1.3); cue(9.7, 'mmph', 0.5, 1.15);
cue(PINDROP + 0.45, 'tink', 0.5, 1.2);
cue(LIFT[0], 'creak', 0.4, 1.4); cue(LIFT[1], 'whoosh', 0.4, 1.2);
for (let t = POUR[0]; t < POUR[1]; t += 0.07) cue(t, 'tap', 0.28, 1.2 + 0.4 * hash(t * 7));
cue(POUR[0], 'rattle', 0.6, 0.9); cue(POUR[1] + 0.05, 'burp', 0.5, 1.1);
cue(BACK[1], 'tap', 0.4, 0.9);
cue(BLOW[0] + 0.1, 'slide_up', 0.6, 0.8); cue(BLOW[0] + 0.8, 'slide_up', 0.55, 0.7); cue(RISE[0], 'magic_rise', 0.5, 0.9); cue(RISE[0] + 0.3, 'creak', 0.3, 0.8);
cue(J1, 'jump', 0.5, 1.1); cue(J2, 'jump', 0.5, 1.2); cue(16.2, 'boing_small', 0.4, 1.4); cue(17.05, 'boing_small', 0.4, 1.5);
cue(STICK, 'ting', 0.5, 1.4); cue(STICK + 0.05, 'sparkle', 0.4);
cue(POKE1, 'whoosh', 0.5, 1.6); cue(DRIFT1[0], 'slide_up', 0.35, 1.1); cue(POKE2, 'whoosh', 0.5, 1.7); cue(DRIFT2[0], 'slide_up', 0.45, 0.9); cue(DRIFT2[0] + 0.3, 'whoosh', 0.4, 0.8);
cue(SWON, 'click', 0.9, 1.0); cue(SWON + 0.02, 'button', 0.5, 1.2);
for (let t = SWON + 0.05; t < STOP; t += 0.9) { const s = fanSpin(t + 0.45); if (s > 0.05) cue(t, 'fan_whir', 0.2 + 0.15 * s, 0.85 + 0.3 * s); }
cue(POP3, 'pop', 1.0, 0.65); cue(POP3 + 0.02, 'squish', 1.0, 0.8); cue(POP3 + 0.05, 'snow_splat', 0.6, 1.2); hitStop(POP3, 0.1);
impactFrame(POP3, 1500, FANC + 260, { r: 140, col: '#ffb0d0' }); camPunch(POP3, 0.08); addShake(POP3, 16, 0.4, 0);
for (let t = 24.6; t < 27.8; t += 0.55) cue(t, 'whoosh', 0.35, 1.0 + 0.1 * hash(t));
cue(SWOFF, 'click', 0.9, 0.9); cue(SWOFF + 0.1, 'powerdown', 0.4, 1.3); cue(28.5, 'dizzy', 0.5);
cue(DESC[0], 'twang', 0.5, 0.7); cue(DESC[0] + 0.2, 'creak', 0.4, 0.7); cue(DESC[1] - 0.3, 'boing_small', 0.5, 0.8);
cue(PBLOW[0] + 0.1, 'slide_up', 0.35, 1.5);
cue(POP4, 'pop', 0.9, 1.1); cue(POP4 + 0.02, 'squish', 0.8, 1.0); hitStop(POP4, 0.06); camPunch(POP4, 0.04); addShake(POP4, 6, 0.2, Math.PI);
cue(33.4, 'steam', 0.5, 1.2);
cue(SNAP, 'twang', 0.9, 1.0); cue(SNAP + 0.03, 'whoosh_big', 0.5, 1.2); cue(BONK, 'bonk', 1.0); cue(BONK + 0.03, 'boing_big', 0.5, 1.1); hitStop(BONK, 0.06); camPunch(BONK, 0.05); addShake(BONK, 14, 0.35, Math.PI / 2);
cue(BONK + 0.2, 'fan_whir', 0.2, 0.7); cue(35.0, 'dizzy', 0.5);
cue(MINI[0] + 0.1, 'slide_up', 0.3, 1.8); cue(MINIPOP, 'pop', 0.7, 1.6);
cue(HIC + 0.3, 'pop', 0.6, 1.3); cue(HIC + 0.32, 'bloop', 0.4, 1.3);
const MUSIC = [
  { t0: 0, t1: 4.1, style: 'happy' }, { t0: 4.15, t1: 7.5, style: 'sneaky' }, { t0: 7.65, t1: 9.85, style: 'frantic' },
  { t0: 9.9, t1: 12.5, style: 'sneaky' }, { t0: 12.55, t1: 15.2, style: 'build' }, { t0: 15.25, t1: 17.6, style: 'chase' },
  { t0: 17.7, t1: 19.5, style: 'sneaky' }, { t0: 19.55, t1: 22.2, style: 'chase' }, { t0: 22.3, t1: 23.85, style: 'tension' },
  { t0: POP3 + 0.15, t1: 27.8, style: 'frantic' }, { t0: 27.95, t1: 30.0, style: 'slowmo' }, { t0: 30.05, t1: 33.3, style: 'sneaky' },
  { t0: 33.35, t1: 34.3, style: 'tension' }, { t0: BONK + 0.1, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [
  { check: 'floating', who: 'grim', t0: RISE[0], t1: T_END }, { check: 'offscreen', who: 'grim', t0: 0, t1: 4.1 },
  { check: 'floating', who: 'pip', t0: PJ[0], t1: PJ[1] },
] };

// ------------------------------- render ------------------------------------------
function drawScene(t) {
  NOW = t; const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#c8287a'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  gmBack(t, c); gmFloor(c); gmRug(RUGX, 620, c); gmRug(1700, 420, c);
  gmSwitch(SWX, SWY, swOn(t));
  const bs = broomState(t); if (bs && !bs.pin) gmBroom(bs.x, bs.y, bs.rot);
  // gumball machine (globe on top, or lifted away)
  const gs = globeState(t), shake = t < CR[1] + 0.1 ? 4 : t > BONK && t < BONK + 0.5 ? 3 * (1 - seg(t, BONK, BONK + 0.5)) : 0;
  gmMachine(MX, LANE, { crank: crankA(t), shake, globe: gs.on ? undefined : false, fill: gs.fill }, t);
  const p = evalChar('pip', t), g = evalChar('grim', t); CUR.pip = p; CUR.grim = g;
  const th = fanTheta(t), spin = fanSpin(t), wob = t > BONK ? Math.sin((t - BONK) * 14) * Math.exp(-(t - BONK) * 3) : t > POP3 && t < POP3 + 0.5 ? 0.6 * Math.sin((t - POP3) * 20) * (1 - seg(t, POP3, POP3 + 0.5)) : 0;
  const glued = t >= POP3, behind = glued && Math.sin(th) < 0;
  const drawGrim = () => { if (glued) { const tip = tipAt(t), top = [g.x, g.y - 2.2 * GR]; gmStrand(tip[0], tip[1], top[0], top[1]); } drawActor('grim', t, g); };
  gmFan(FANX, FANC, th, { spin, wob });
  if (behind) drawGrim();
  gmFan(FANX, FANC, th, { spin, wob, front: true });
  if (bs && bs.pin) gmBroom(bs.x, bs.y, bs.rot, true);
  const ps = pinState(t); if (ps) gmPin(ps.x, ps.y, ps.rot, 0.9);
  drawActor('pip', t, p);
  if (!behind) drawGrim();
  if (!gs.on) gmGlobe(gs.x, gs.y, gs.fill, t, 1, gs.rot, { noCap: t > LIFT[1] - 0.05 });
  drawPour(t);
  const b = ballState(t); if (b) gmBall(b.x, b.y, 26, GM.gum, b.rot);
  // pops
  for (const [tp, id, r] of [[BUB1[1], 'pip', PR * 0.62], [POP2, 'pip', PR * 0.98], [POP4, 'pip', PR * 0.85], [MINIPOP, 'pip', PR * 0.45], [HIC + 0.32, 'grim', 26]]) if (t > tp && t < tp + 0.6) { const [x, y] = bubWorld(id, tp - 0.01, r); gmPop(x, y, r, tp, t, r > 60 ? 12 : 8); }
  if (t > POP3 && t < POP3 + 0.6) { const [x, y] = bubWorld('grim', POP3 - 0.01, 270); gmPop(x, y, 270, POP3, t, 16); }
  // dust on landings
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && e.y >= LANE - 2) dust(e.x, LANE, e.t, t, 5, 46);
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.14);
  if (t < 0.08) flash(0.4 * (1 - t / 0.08));
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ FAND: +FAND.toFixed(2), STOP: +STOP.toFixed(2), Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2), thStop: +(fanTheta(STOP + 0.1) % TAU).toFixed(2) }));
window.ready = true;
