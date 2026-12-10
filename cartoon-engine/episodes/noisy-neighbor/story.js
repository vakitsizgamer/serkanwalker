'use strict';
// ===========================================================================
//  EPISODE 4: "GRIM THREW A PARTY NEXT DOOR" (Noisy Neighbour) — 45 s, two flats in cross-section
//  hook: Pip is falling asleep → a bass BOOM from the other side of the wall bounces him out of bed.
//  conflict: Grim parties with a giant speaker; Pip knocks on the wall; Grim turns it UP.
//    The boom throws Pip back into bed and his picture lands on him.
//  escalation: earmuffs → Grim unveils a GIANT speaker, muffs blasted off.
//    Pip pushes his bookshelf against the wall → Grim maxes the knob, the books bury Pip.
//  twist: Pip squeezes through the air vent with his music box and swaps it for Grim's phone.
//    The party becomes a lullaby. Sleepy Grim tries to turn it off and turns it UP instead.
//  payoff: Grim falls asleep on the floor; Pip sleeps peacefully; the bass-loosened disco ball
//    drops onto snoring Grim's head (he sleeps on).
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 45.0; window.T_TOTAL = T_END;
const LANE = AP.floor, BEDY = AP.bed.top, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const lp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const jit = (h, t, a = 0.04) => h.map(([x, y], i) => [x + Math.sin(t * 40 + i) * a, y + Math.cos(t * 37 + i * 2) * a]);
const walkFeet = (t, sp = 14) => [[-0.42 + 0.14 * Math.sin(t * sp), 0.93 - 0.08 * Math.max(0, Math.sin(t * sp))], [0.42 - 0.14 * Math.sin(t * sp), 0.93 - 0.08 * Math.max(0, -Math.sin(t * sp))]];
const toRig = (cx, cy, R, wx, wy) => [(wx - cx) / R, (wy - (cy - R)) / R];
const damp = (a, f, d) => a < 0 ? 0 : Math.exp(-a * d) * Math.sin(a * f);

// ------------------------------- beats & levels -----------------------------
const SWAP = 23.55, KNOB2 = 27.3, BONK = 38.6, BALLDROP = 38.3;
const BOOMS = [0.7, 7.4, 13.4, 18.1];
const BEAT = 0.5;
// music pump 0..1: party beat until the swap, then a slow lullaby swell
function pump(t) {
  if (t < SWAP) { const u = (t % BEAT) / BEAT; let p = Math.exp(-u * 6); for (const b of BOOMS) if (t >= b && t < b + 0.6) p = Math.max(p, 1.6 * Math.exp(-(t - b) * 5)); return p; }
  const u = ((t - SWAP) % 1.2) / 1.2, k = t > KNOB2 ? 1 : 0.55; return k * (0.5 - 0.5 * Math.cos(u * TAU));
}
function level(t) { return kf(t, [[0, 0.45], [6.45, 0.45], [6.85, 0.75], [17.8, 0.75], [18.0, 1.0], [26.95, 1.0], [KNOB2, 1.35, 'o']]); }
const partyOn = t => t < SWAP ? 1 : 0;
const dancing = t => (t < 5.8) || (t >= 7.2 && t < 12.0) || (t >= 13.6 && t < 17.5) || (t >= 18.3 && t < 23.6);

// ------------------------------- props state --------------------------------
function shelfX(t) { return kf(t, [[0, 680], [16.0, 680], [16.9, 990, 'io']]); }
function picState(t) { // the picture above Pip's bed
  const [px, py] = AP.pic;
  if (t < 8.2) { let rot = 0; for (const b of BOOMS) rot += 0.12 * damp(t - b, 20, 3); rot += 0.025 * Math.sin(t * 30) * pump(t) * partyOn(t); return { x: px, y: py, rot }; }
  if (t < 8.35) { const k = E.i2(seg(t, 8.2, 8.35)); return { x: px, y: lerp(py, 1255, k), rot: 0.2 * k, crashed: 1 }; }
  if (t < 9.6) return { x: 300, y: 1255 + 4 * damp(t - 8.35, 20, 4), rot: 0.06, crashed: 1, onPip: 1 };
  if (t < 9.75) return { x: 300, y: lerp(1255, 1120, E.o(seg(t, 9.6, 9.75))), rot: 0.06, crashed: 1 };
  if (t < 10.15) { const a = arc(t, 9.75, 10.15, 300, 1120, 650, 1425, 120); return { x: a.x, y: a.y, rot: lerp(0.06, -0.3, a.k) + a.k * TAU, crashed: 1 }; }
  return { x: 650, y: 1425, rot: -0.3, crashed: 1 };
}
function muffState(t) {
  if (t < 9.95) return null;
  if (t < 10.35) return { mode: 'hand' };
  if (t < 13.6) return { mode: 'head' };
  if (t < 14.35) { const a = arc(t, 13.6, 14.35, 300, 1180, 40, LANE - 12, 380); return { mode: 'world', x: a.x, y: a.y, rot: a.k * TAU * 2 }; }
  return { mode: 'world', x: 40, y: LANE - 12, rot: 0 };
}
function boxState(t) { // Pip's music box
  if (t < 21.78) return { mode: 'shelf' };
  if (t < 23.5) return { mode: 'pip' };
  return { mode: 'amp', open: seg(t, SWAP, SWAP + 0.3) };
}
function phoneState(t) {
  if (t < 23.3) return { x: 1292, y: 1300, rot: 0 };
  if (t < 23.4) return { mode: 'pip' };
  if (t < 23.85) { const a = arc(t, 23.4, 23.85, 1150, 1300, 1600, LANE - 4, 140); return { x: a.x, y: a.y, rot: a.k * TAU * 1.5 }; }
  return { x: 1600, y: LANE - 4, rot: 1.57 };
}
const BOOKS = Array.from({ length: 14 }, (_, i) => ({ i, d: hash(i * 3.1), col: ['#e8394a', '#4ab0ff', '#ffd23f', '#5ad86a', '#ff8af0', '#ff9a3a'][i % 6], tx: 180 + (i % 7) * 42 + hash(i) * 20, ty: 1385 - Math.floor(i / 7) * 34 - hash(i * 7) * 30 - (Math.abs((i % 7) - 3) < 2 ? 20 : 0), tr: (hash(i * 5) - 0.5) * 1.4 }));
function bookPos(b, t) {
  const t0 = 18.12 + b.d * 0.25, t1 = t0 + 0.38;
  if (t < t0) return null;
  const sx = shelfX(t), sy = b.i < 7 ? 1050 : 1340;
  if (t < t1) { const a = arc(t, t0, t1, sx, sy, b.tx, b.ty, 150); return { x: a.x, y: a.y, rot: a.k * TAU * (1 + b.d) + b.tr * a.k }; }
  if (t < 29.6) return { x: b.tx, y: b.ty, rot: b.tr };
  return { x: 720 + (b.i % 2) * 8, y: LANE - 22 - b.i * 22, rot: (hash(b.i) - 0.5) * 0.25 }; // tidy stack later
}
function ballState(t) {
  const [bx, by] = AP.ball;
  if (t < 36.4) return { x: bx, y: by, tilt: 0, str: 1 };
  if (t < BALLDROP) { const k = seg(t, 36.4, BALLDROP); return { x: bx, y: by + k * 14, tilt: 0.08 * Math.sin(t * 9) * k, str: 1 - k * 0.6 }; }
  const rest = LANE - 2 * GR * 0.9 - 50;
  if (t < BONK) { const k = E.i2(seg(t, BALLDROP, BONK)); return { x: bx, y: lerp(by + 14, rest, k), tilt: 0, str: 0, fall: 1 }; }
  return { x: bx, y: rest - 40 * Math.abs(damp(t - BONK, 14, 5)), tilt: 0.15 * damp(t - BONK, 10, 3) - 0.12, str: 0, fall: 1 };
}

// ------------------------------- PIP ----------------------------------------
function pipBase(t) {
  const b = { x: 300, y: BEDY, faceX: 0.2, look: [700, 1250], cap: 1, inBed: 1, hands: [[-0.9, 0.75], [0.9, 0.75]] };
  if (t < 0.7) { b.closedEyes = true; b.rot = 0.04 * Math.sin(t * 2); b.look = null; }
  else if (t < 1.32) { const a = arc(t, 0.72, 1.32, 300, BEDY, 300, BEDY, 260); if (t >= 0.72) { b.y = a.y; b.air = true; } b.hands = [[-1.3, -0.8], [1.3, -0.8]]; b.look = [300, 900]; b.faceY = -0.2; b.capSway = 1; }
  else if (t < 4.2) { b.look = [1080, 1180]; b.faceX = 0.45; if (t < 2.2) b.hands = jit([[-0.9, 0.5], [0.9, 0.5]], t, 0.04); }
  else if (t < 4.55) { b.red = seg(t, 4.2, 4.4); b.steam = 1; b.look = [1080, 1300]; b.faceX = 0.45; b.hands = jit([[-1.1, -0.05], [1.1, -0.05]], t); }
  else if (t < 5.0) { const h = hops(t, { t0: 4.55, t1: 5.0, x0: 300, x1: 940, n: 3, h: 80, y0: BEDY, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.red = 0.6; b.faceX = 0.45; b.look = [1100, 1300]; b.inBed = 0; }
  else if (t < 7.4) {
    b.x = 940; b.inBed = 0; b.faceX = 0.55; b.look = [1100, 1330]; b.red = t < 5.9 ? 0.5 : 0.2;
    if (t < 5.9) { let k = 0; for (const tk of [5.15, 5.4, 5.65]) k = Math.max(k, Math.exp(-Math.pow((t - tk) / 0.07, 2))); b.hands = [[-1.12, 0.32], [0.95 + 0.33 * k, -0.25]]; b.rot = 0.06 * k; }
    else { b.hands = [[0.35, 0.42], [-0.35, 0.42]]; b.feet = [[-0.42, 0.93], [0.42, 0.93 - 0.06 * Math.max(0, Math.sin(t * 14))]]; }
  }
  else if (t < 8.05) { const a = arc(t, 7.45, 8.05, 940, LANE, 300, BEDY, 260); if (t >= 7.45) { b.x = a.x; b.y = a.y; b.air = true; b.rot = -TAU * E.o(a.k); } else b.x = 940; b.hands = [[-1.3, -0.8], [1.3, -0.8]]; b.inBed = t > 7.95 ? 1 : 0; b.look = [300, 1300]; b.capSway = 1; }
  else if (t < 9.6) { b.look = [300, 900]; b.faceY = -0.1; b.dizzy = t > 8.35 && t < 9.4 ? 1 : 0; if (t > 8.35) { b.look = [300 + 80 * Math.cos(t * 6), 1250 + 40 * Math.sin(t * 6)]; b.sy = 0.94; b.sx = 1.04; } }
  else if (t < 10.4) {
    b.look = [300, 1100];
    if (t < 9.75) b.hands = [lp([-0.9, 0.75], [-0.75, -1.0], E.o(seg(t, 9.6, 9.72))), lp([0.9, 0.75], [0.75, -1.0], E.o(seg(t, 9.6, 9.72)))];
    else if (t < 9.95) b.hands = [[-1.2, 0.0], [0.9, 0.5]];
    else if (t < 10.3) { b.hands = [kf(t, [[9.95, [-1.25, 0.1]], [10.1, [-0.8, -0.3]]]), [0.9, 0.5]]; b.look = [250, 1150]; }
    else b.hands = [[-1.05, -0.25], [1.05, -0.25]];
  }
  else if (t < 13.6) { b.closedEyes = t > 10.9; b.rot = 0.04 * Math.sin(t * 2.2); b.look = [700, 1250]; }
  else if (t < 14.4) { const a = arc(t, 13.6, 14.4, 300, BEDY, 300, BEDY, 420); b.y = a.y; b.air = true; b.hands = [[-1.3, -0.8], [1.3, -0.8]]; b.rot = TAU * E.io(a.k); b.capSway = 1; b.look = [300, 700]; }
  else if (t < 15.6) { b.look = [1080, 1250]; b.faceX = 0.45; if (t > 14.6) { b.red = seg(t, 14.6, 14.8); b.steam = 1; b.hands = jit([[-1.1, -0.05], [1.1, -0.05]], t); } }
  else if (t < 15.9) { const a = arc(t, 15.6, 15.9, 300, BEDY, 505, LANE, 120); b.x = a.x; b.y = a.y; b.air = true; b.inBed = 0; b.faceX = 0.45; b.look = [700, 1250]; }
  else if (t < 17.0) { b.x = shelfX(t) - 175; b.inBed = 0; b.faceX = 0.5; b.rot = t > 16.0 ? 0.16 : 0; b.hands = [[0.95, 0.1], [1.0, 0.5]]; if (t > 16.0 && t < 16.9) b.feet = walkFeet(t); b.look = [shelfX(t), 1200]; }
  else if (t < 17.3) { b.x = 815; b.inBed = 0; b.faceX = -0.1; b.look = [815, 1600]; const c = Math.abs(Math.sin((t - 17.0) * 30)); b.hands = [[-0.35 - 0.25 * c, 0.2], [0.35 + 0.25 * c, 0.2]]; }
  else if (t < 17.75) { const h = hops(t, { t0: 17.3, t1: 17.75, x0: 815, x1: 300, n: 2, h: 90, y0: LANE, y1: BEDY }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = -0.35; b.inBed = t > 17.65 ? 1 : 0; b.look = [100, 1300]; }
  else if (t < 18.65) { b.closedEyes = t < 18.1; b.look = [990, 1100]; b.faceX = 0.4; if (t > 18.1) b.hands = [[-1.3, -0.8], [1.3, -0.8]]; }
  else if (t < 19.9) b.hidden = true;
  else if (t < 21.2) {
    b.y = kf(t, [[19.9, 1440], [20.08, 1270, 'back']]); b.buried = 1; b.capSway = 0.5; b.hands = [[-1.0, 0.6], [1.0, 0.6]];
    b.dizzy = t < 20.4 ? 1 : 0; b.look = t < 20.4 ? [300 + 80 * Math.cos(t * 6), 1200] : [990, 1220]; b.faceX = t < 20.4 ? 0 : 0.5;
  }
  else if (t < 21.6) { const h = hops(t, { t0: 21.2, t1: 21.6, x0: 300, x1: 860, n: 2, h: 110, y0: 1270, y1: LANE }); b.x = h.x; b.y = h.y; b.air = true; b.inBed = 0; b.faceX = 0.5; b.look = [990, 1220]; }
  else if (t < 21.95) { const a = arc(t, 21.6, 21.95, 860, LANE, 860, LANE, 140); b.x = 860; b.y = a.y; b.air = t < 21.94; b.inBed = 0; b.faceX = 0.5; b.look = [960, 1210]; b.hands = [[-1.12, 0.32], a.k < 0.5 ? lp([1.12, 0.32], [1.15, -1.05], E.o(a.k * 2)) : [1.0, -0.6]]; }
  else if (t < 22.75) {
    b.inBed = 0; b.faceX = 0.6; b.look = [1300, 1450]; b.noBreath = true; b.hands = [[-0.9, 0.6], [1.15, 0.55]];
    const sq = t < 22.25 ? E.o(seg(t, 21.95, 22.2)) : 1; b.sy = 1 - 0.48 * sq; b.sx = 1 + 0.5 * sq;
    b.x = t < 22.25 ? 860 : lerp(860, 1200, E.sm(seg(t, 22.25, 22.75))); b.feet = t > 22.25 ? walkFeet(t, 30) : null;
  }
  else if (t < 23.55) {
    b.x = 1195; b.inBed = 0; b.faceX = 0.5; b.look = [1540, 1250];
    if (t < 23.25) { b.hands = [[-0.9, 0.6], [1.0, 0.5]]; b.sy = 1 + 0.1 * damp(t - 22.75, 16, 5); }
    else if (t < 23.4) { b.hands = [kf(t, [[23.25, [-1.12, 0.32]], [23.32, [1.0, -1.3]], [23.4, [-1.3, -0.6]]]), [1.0, 0.5]]; b.look = [1292, 1280]; }
    else { b.hands = [[-1.12, 0.32], kf(t, [[23.4, [1.0, 0.5]], [23.5, [1.05, -1.25]]])]; b.look = [1300, 1280]; }
  }
  else if (t < 24.4) {
    b.inBed = 0; b.faceX = -0.5; b.look = [1000, 1450]; b.noBreath = true;
    if (t < 23.8) { b.x = 1195; b.wink = t > 23.6 && t < 23.78 ? 1 : 0; b.faceX = 0.2; b.look = [1300, 1250]; }
    else { const sq = E.o(seg(t, 23.8, 24.0)); b.sy = 1 - 0.48 * sq; b.sx = 1 + 0.5 * sq; b.x = lerp(1195, 980, E.sm(seg(t, 24.0, 24.4))); b.feet = walkFeet(t, 30); }
  }
  else if (t < 29.6) b.hidden = true;
  else { b.closedEyes = true; b.rot = 0.05 * Math.sin(t * 1.5); b.look = null; b.faceX = 0.1; b.sleep = 1; }
  if (!b.inBed && !b.air && b.y === BEDY) b.y = LANE;
  return b;
}
const PIP_EXPR = [[0, 'neutral'], [0.7, 'shock'], [1.32, 'scared'], [4.2, 'angry'], [5.9, 'determined'], [7.4, 'shock'], [8.35, 'confused'], [9.6, 'determined'], [9.95, 'evil'], [10.4, 'joy'], [13.6, 'shock'], [14.4, 'angry'], [15.6, 'determined'], [15.95, 'strain'], [17.0, 'happy'], [17.3, 'joy'], [18.1, 'shock'], [19.9, 'confused'], [20.4, 'excited'], [20.95, 'evil'], [21.95, 'strain'], [22.75, 'evil'], [23.55, 'laugh'], [23.8, 'strain'], [29.6, 'joy']];
const PIP_IMP = [[1.32, 0.45], [8.05, 0.45], [8.35, 0.25], [14.4, 0.5], [15.9, 0.25], [17.75, 0.25], [21.6, 0.25], [21.95, 0.2], [22.75, 0.35], [20.08, 0.25], ...[0, 1, 2].map(i => [4.55 + (i + 1) * 0.15, 0.2])];

// ------------------------------- GRIM ---------------------------------------
function danceState(b, t) {
  const u = (t % BEAT) / BEAT, sw = Math.sin(t * Math.PI / BEAT);
  b.y = LANE - 34 * Math.sin(u * Math.PI); b.air = true; b.noStretch = true;
  b.rot = 0.12 * sw; const v = 0.5 + 0.5 * Math.sin(t * TAU / (2 * BEAT));
  b.hands = [[-1.2, 0.3 - 1.1 * v], [1.2, -0.8 + 1.1 * v]];
  b.sy = 1 + 0.06 * Math.cos(u * TAU); b.sx = 2 - b.sy;
}
function grimBase(t) {
  const b = { x: 1540, y: LANE, faceX: -0.2, look: [1300, 1300], hat: 1, shades: 1 };
  if (dancing(t)) { danceState(b, t); if (t >= 21.0) { b.faceX = 0.45; b.look = [1900, 1200]; } }
  if (t < 5.8) {}
  else if (t < 6.2) { b.faceX = -0.55; b.look = [1080, 1300]; b.hands = [[-1.12, 0.32], [0.7, -0.6]]; }
  else if (t < 6.4) { const a = arc(t, 6.2, 6.4, 1540, LANE, 1450, LANE, 60); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.5; }
  else if (t < 6.95) { b.x = 1450; b.faceX = -0.5; b.look = [1380, 1400]; const a = -2.4 + level(t) * 3.6 - Math.PI / 2; b.hands = [toRig(1450, LANE, GR, AP.knob[0] + Math.cos(a) * 32, AP.knob[1] + Math.sin(a) * 32), [0.9, -0.2]]; }
  else if (t < 7.2) { const a = arc(t, 6.95, 7.2, 1450, LANE, 1540, LANE, 60); b.x = a.x; b.y = a.y; b.air = true; }
  else if (t < 12.0) {}
  else if (t < 12.35) { const h = hops(t, { t0: 12.0, t1: 12.35, x0: 1540, x1: 1900, n: 2, h: 70, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = 0.5; b.look = [2095, 1000]; }
  else if (t < 12.8) { b.x = 1900; b.faceX = 0.3; b.look = [2095, 900]; b.hands = t < 12.42 ? [[-1.12, 0.32], [1.05, -1.0]] : [[-1.12, 0.32], lp([1.05, -1.0], [-1.25, -0.6], E.o(seg(t, 12.42, 12.6)))]; b.rot = t > 12.42 ? -0.22 * Math.sin(seg(t, 12.42, 12.8) * Math.PI) : 0; }
  else if (t < 13.1) { const h = hops(t, { t0: 12.8, t1: 13.1, x0: 1900, x1: 1450, n: 2, h: 70, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = -0.4; b.look = [1395, 1300]; }
  else if (t < 13.6) { b.x = 1450; b.faceX = -0.4; b.look = [1395, 1296]; b.hands = [kf(t, [[13.1, [-1.0, -0.6]], [13.25, [-0.75, -1.45], 'o'], [13.32, [-0.62, -1.28], 'i']]), [0.9, -0.5]]; if (t > 13.3 && t < 13.45) { b.sy = 0.9; b.sx = 1.08; } }
  else if (t < 17.5) {}
  else if (t < 18.3) { b.x = 1450; b.faceX = -0.45; b.look = [1380, 1400]; const a = -2.4 + level(t) * 3.6 - Math.PI / 2; b.hands = [toRig(1450, LANE, GR, AP.knob[0] + Math.cos(a) * 32, AP.knob[1] + Math.sin(a) * 32), [0.9, -0.2]]; }
  else if (t < SWAP + 0.1) {}
  else if (t < 25.2) { b.faceX = 0.4; b.look = [1950, 1100]; b.shadesUp = 1; b.rot = 0.06 * Math.sin(t * 2.6); b.hands = [[-1.2, -0.1], [1.2, -0.1]]; if (t > 24.4) { b.faceX = 0; b.look = [1500, 1600]; } }
  else if (t < 25.9) { b.shadesUp = 1; b.closedEyes = true; b.hands = [[-1.3, -0.95], [1.3, -0.95]]; b.sy = 1.08; b.sx = 0.95; b.faceY = -0.2; }
  else if (t < 26.3) { b.shadesUp = 1; b.rot = 0.18 * Math.sin(t * 40); b.look = [1380, 1400]; b.faceX = -0.3; }
  else if (t < 26.7) { const a = arc(t, 26.3, 26.7, 1540, LANE, 1450, LANE, 40); b.x = a.x; b.y = a.y; b.air = true; b.shadesUp = 1; b.faceX = -0.4; }
  else if (t < 27.35) { b.x = 1450; b.shadesUp = 1; b.faceX = -0.45; b.look = [1380, 1400]; const a = -2.4 + level(t) * 3.6 - Math.PI / 2; b.hands = [toRig(1450, LANE, GR, AP.knob[0] + Math.cos(a) * 32, AP.knob[1] + Math.sin(a) * 32), [0.9, -0.2]]; b.closedEyes = t > 26.9 && t < 27.25; }
  else if (t < 28.3) { b.x = 1450; b.shadesUp = 1; b.rot = 0.14 * Math.sin((t - 27.35) * 4); b.look = [1500, 1500]; b.closedEyes = t > 27.85; b.hands = [[-1.15, 0.45], [1.15, 0.45]]; b.faceY = 0.15; }
  else {
    const k = E.i(seg(t, 28.3, 28.7)); b.x = lerp(1450, 1500, k); b.rot = 1.45 * k + (t > 28.7 ? 0.06 * damp(t - 28.7, 12, 4) : 0); b.closedEyes = true; b.hat = 0; b.shades = 0; b.asleep = t > 28.7 ? 1 : 0;
    b.hands = [[-0.7, 0.75], [0.75, 0.65]]; b.sy = t > 28.7 ? 0.93 : 1; b.sx = t > 28.7 ? 1.05 : 1; b.noBreath = true; b.faceY = 0.1;
    if (b.asleep) { const s = 0.5 + 0.5 * Math.sin(t * 2.2); b.sy *= 1 + 0.035 * s; b.sx /= 1 + 0.02 * s; }
    if (t > BONK && t < 41.2) b.dizzy = 1;
  }
  return b;
}
const GRIM_EXPR = [[0, 'laugh'], [2.2, 'excited'], [3.2, 'laugh'], [5.8, 'confused'], [6.0, 'evil'], [7.2, 'laugh'], [12.0, 'evil'], [12.8, 'excited'], [13.1, 'evil'], [13.6, 'laugh'], [17.5, 'evil'], [18.3, 'laugh'], [21.0, 'joy'], [SWAP + 0.1, 'shock'], [24.4, 'confused'], [25.2, 'bite'], [25.9, 'angry'], [26.7, 'bored'], [26.9, 'bite'], [27.25, 'bored'], [27.85, 'joy'], [28.3, 'shock'], [28.7, 'joy'], [BONK, 'chew'], [39.3, 'joy']];
const GRIM_IMP = [[6.4, 0.2], [7.2, 0.2], [12.35, 0.2], [13.1, 0.2], [26.7, 0.2], [28.7, 0.4], [BONK, 0.35]];

defineChar('pip', pipBase, PIP_EXPR, PIP_IMP);
defineChar('grim', grimBase, GRIM_EXPR, GRIM_IMP);

// ------------------------------- camera -------------------------------------
const SHOTS = [
  [0, [330, 1200, 1.75], [330, 1205, 1.85]], [2.2, [1560, 1110, 1.25], [1560, 1110, 1.33]], [4.2, [760, 1110, 1.2], [780, 1110, 1.25]],
  [5.9, [1500, 1150, 1.4], [1480, 1170, 1.5]], [7.3, [1105, 1000, 0.62], [1105, 1000, 0.66]], [8.15, [320, 1210, 1.8], [320, 1210, 1.9]],
  [9.6, [360, 1170, 1.5], [360, 1170, 1.6]], [12.0, [1800, 1060, 1.0], [1780, 1060, 1.05]], [12.85, [1420, 1300, 1.7], [1420, 1300, 1.8]],
  [13.55, [320, 1090, 1.3], [320, 1090, 1.35]], [15.6, [700, 1110, 1.15], [760, 1110, 1.2]], [17.75, [1420, 1320, 1.9], [1420, 1320, 2.0]],
  [18.05, [560, 1100, 1.1], [540, 1100, 1.15]], [18.8, [1540, 1240, 1.8], [1540, 1240, 1.9]], [19.8, [330, 1220, 1.7], [330, 1220, 1.8]],
  [21.2, [1030, 1130, 1.15], [1060, 1130, 1.2]], [22.75, [1320, 1200, 1.55], [1330, 1200, 1.6]], [24.4, [1500, 1170, 1.45], [1480, 1190, 1.55]],
  [27.35, [1640, 1060, 1.0], [1500, 1210, 1.4]], [28.75, [1500, 1340, 1.7], [1500, 1340, 1.8]], [29.6, [330, 1200, 1.7], [330, 1200, 1.8]],
  [33.0, [1105, 960, 0.5], [1105, 980, 0.56]], [36.0, [1500, 1110, 1.3], [1500, 1140, 1.4]], [38.65, [1500, 1300, 2.0], [1500, 1300, 2.1]],
  [41.5, [330, 1200, 1.8], [1105, 960, 0.55]],
];
const CUTS = SHOTS.slice(1).map(s => s[0]);
function cam(t) {
  let i = SHOTS.length - 1; while (i > 0 && t < SHOTS[i][0]) i--;
  const t0 = SHOTS[i][0], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : T_END;
  const c = kf(t, [[t0, SHOTS[i][1]], [t1, SHOTS[i][2], t0 === 41.5 || t0 === 27.35 ? 'io' : 'sm']]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
const inGrimRoom = t => cam(t).x > 1250;

// ------------------------------- shakes / sound / music ---------------------
[[0.72, 10], [7.42, 22], [8.35, 6], [13.42, 26], [14.4, 6], [18.12, 16], [28.7, 7], [KNOB2 + 0.05, 9], [BONK, 8]].forEach(s => addShake(...s));
// the bass booms
cue(0.7, 'bass_hit', 1.0); cue(0.72, 'rattle', 0.6); cue(0.75, 'whoosh', 0.4, 1.4); cue(1.32, 'boing_small', 0.5); cue(1.4, 'gasp', 0.5);
cue(2.2, 'laugh_hits', 0.6, 0.85);
cue(4.2, 'angry', 0.8); cue(4.25, 'steam', 0.6); [4.7, 4.85, 5.0].forEach(t => cue(t, 'jump', 0.4, 1.3)); [5.15, 5.4, 5.65].forEach(t => cue(t, 'knock', 1.0));
cue(6.05, 'laugh_hits', 0.5, 0.8); cue(6.2, 'jump', 0.4); cue(6.45, 'knob', 0.9); cue(6.6, 'knob', 0.7, 1.1); cue(6.75, 'knob', 0.7, 1.2); cue(6.95, 'jump', 0.4);
cue(7.4, 'bass_hit', 1.2, 0.9); cue(7.42, 'boom', 0.6, 1.3); cue(7.45, 'whoosh_big', 0.7); cue(8.05, 'thud', 0.6, 1.2); cue(8.2, 'whoosh_down', 0.4, 1.5); cue(8.35, 'crash', 0.7, 1.3); cue(8.4, 'dizzy', 0.5);
cue(9.75, 'whoosh', 0.4, 1.3); cue(10.15, 'crash', 0.4, 1.5); cue(10.0, 'pop', 0.5, 1.3); cue(10.35, 'squish', 0.5, 1.5); cue(10.5, 'ding', 0.5); cue(11.0, 'sigh', 0.5, 1.2);
cue(12.0, 'jump', 0.4); cue(12.2, 'jump', 0.4); cue(12.42, 'cloth', 1.0); cue(12.5, 'whoosh', 0.5); cue(12.55, 'magic_rise', 0.5, 0.9); cue(12.85, 'jump', 0.4); cue(13.0, 'jump', 0.4); cue(13.3, 'button', 0.8);
cue(13.4, 'bass_hit', 1.3, 0.8); cue(13.42, 'boom', 0.8, 1.1); cue(13.6, 'pop', 0.6); cue(13.62, 'whoosh_big', 0.7); cue(14.35, 'plop', 0.4); cue(14.4, 'thud', 0.6, 1.2); cue(14.6, 'angry', 0.9, 1.05); cue(14.65, 'steam', 0.7);
cue(15.6, 'jump', 0.4); cue(16.0, 'scrape', 0.9); cue(16.9, 'thud', 0.5, 1.3); [17.05, 17.15, 17.25].forEach(t => cue(t, 'clap', 0.5)); cue(17.4, 'jump', 0.4); cue(17.6, 'jump', 0.4);
cue(17.8, 'knob', 1.0, 0.9); cue(17.9, 'knob', 0.8, 1.0); cue(18.0, 'knob', 0.8, 1.1);
cue(18.1, 'bass_hit', 1.2, 0.85); cue(18.15, 'book_flutter', 1.0); cue(18.3, 'book_flutter', 0.7, 1.2); for (let i = 0; i < 6; i++) cue(18.5 + i * 0.05, 'thud', 0.25, 1.4 + hash(i) * 0.4); cue(18.7, 'mmph', 0.6, 1.3);
cue(18.8, 'laugh_hits', 0.9, 0.9); cue(19.3, 'laugh_hits', 0.6, 0.95);
cue(20.0, 'pop', 0.6, 1.2); cue(20.1, 'dizzy', 0.4); cue(20.55, 'ding', 0.8); cue(20.6, 'sparkle', 0.6); cue(21.2, 'jump', 0.4); cue(21.4, 'jump', 0.4); cue(21.6, 'jump', 0.4, 1.3); cue(21.78, 'tink', 0.6);
cue(21.95, 'squish', 0.6, 0.8); cue(22.3, 'vent', 0.8); cue(22.45, 'scramble', 0.4, 1.2); cue(22.72, 'vent', 0.6, 1.1); cue(22.76, 'pop', 0.5, 1.4);
cue(23.3, 'click', 0.6); cue(23.4, 'whoosh', 0.4, 1.5); cue(23.5, 'plug', 0.6); cue(SWAP, 'record_stop', 0.9); cue(23.65, 'tink', 0.4, 1.6); cue(23.8, 'squish', 0.5, 0.8); cue(24.05, 'vent', 0.5, 1.2);
cue(24.4, 'gasp', 0.5, 0.8); cue(25.2, 'yawn', 1.0); cue(25.9, 'shake', 0.6); cue(26.3, 'jump', 0.3, 0.8); cue(26.95, 'yawn', 0.8, 1.1); cue(27.0, 'knob', 0.7); cue(27.15, 'knob', 0.7, 1.1); cue(27.3, 'knob', 0.8, 1.2); cue(KNOB2 + 0.05, 'zap', 0.4);
cue(28.3, 'whoosh_down', 0.4); cue(28.7, 'thud', 0.7, 0.9); cue(29.0, 'snore', 0.8); cue(31.0, 'snore', 0.5); cue(34.2, 'snore', 0.35); cue(36.3, 'snore', 0.8);
cue(29.8, 'sigh', 0.4, 1.3); cue(36.6, 'creak', 0.5, 1.4); cue(37.5, 'creak', 0.6, 1.3); cue(BALLDROP, 'snap', 0.8); cue(BALLDROP + 0.02, 'whoosh_down', 0.5); cue(BONK, 'bonk', 1.0); cue(BONK + 0.02, 'ting', 0.6, 0.9); cue(38.8, 'dizzy', 0.5);
cue(39.5, 'snore', 0.9); cue(42.2, 'snore', 0.5, 1.05); cue(44.0, 'sparkle', 0.4);
const MUSIC = [
  { t0: 0, t1: 2.2, style: 'party_muf' }, { t0: 2.2, t1: 4.2, style: 'party' }, { t0: 4.2, t1: 5.9, style: 'party_muf' }, { t0: 5.9, t1: 8.15, style: 'party' },
  { t0: 8.15, t1: 12.0, style: 'party_muf' }, { t0: 12.0, t1: 13.55, style: 'party' }, { t0: 13.55, t1: 17.75, style: 'party_muf' }, { t0: 17.75, t1: 18.05, style: 'party' },
  { t0: 18.05, t1: 18.8, style: 'party_muf' }, { t0: 18.8, t1: 19.8, style: 'party' }, { t0: 19.8, t1: 21.2, style: 'party_muf' }, { t0: 21.2, t1: SWAP, style: 'party' },
  { t0: SWAP, t1: KNOB2, style: 'lullaby' }, { t0: KNOB2, t1: 29.6, style: 'lullaby_big' }, { t0: 29.6, t1: 33.0, style: 'lullaby_muf' }, { t0: 33.0, t1: 36.0, style: 'lullaby_muf' },
  { t0: 36.0, t1: 41.5, style: 'lullaby' }, { t0: 41.5, t1: 45.0, style: 'lullaby_muf' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- character accessories -----------------------
function pipFront(s, t) {
  const fns = [];
  const ms = muffState(t);
  if (s.cap && !(ms && ms.mode === 'head')) fns.push(R => nightcap(R, t, s.capSway ? Math.sin(t * 14) * 0.6 : 0));
  if (ms && ms.mode === 'head') fns.push(R => { nightcap(R, t, 0); earmuffs(R); });
  if (ms && ms.mode === 'hand') fns.push((R, hp) => { X.save(); X.translate(hp[0][0], hp[0][1] - R * 0.2); X.scale(0.5, 0.5); earmuffs(R); X.restore(); });
  const bs = boxState(t); if (bs.mode === 'pip') fns.push((R, hp) => musicBox(hp[1][0], hp[1][1] + 18, 0.9, 0, t));
  const ph = phoneState(t); if (ph.mode === 'pip') fns.push((R, hp) => phone(hp[0][0], hp[0][1] + 20, 0, t));
  s.front = fns.length ? (R, hp) => fns.forEach(f => f(R, hp)) : null;
}
function grimFront(s, t) {
  const fns = [];
  if (s.shades) fns.push(R => sunglasses(0, s.shadesUp ? -R * 0.62 : -R * 0.1, R / 125, s.shadesUp ? -0.1 : 0));
  if (s.hat) fns.push(R => partyHat(R, 0.25 + 0.1 * Math.sin(t * 6)));
  s.front = fns.length ? (R, hp) => fns.forEach(f => f(R, hp)) : null;
}

// ------------------------------- render -------------------------------------
function drawScene(t) {
  const c = cam(t), P = pump(t), party = partyOn(t), soft = t >= SWAP;
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.filter = 'none'; X.clearRect(0, 0, W, H);
  applyCam(c, t);
  apSky(t); apShell(t); apPipRoom(t); apGrimRoom(t, party);
  const pic = picState(t); if (!pic.onPip && t < 8.2) apPicture(pic.x, pic.y, pic.rot); else circ(AP.pic[0], AP.pic[1] - 110, 5, '#8a8a90', 3);
  apFloor();
  // Pip's room furniture
  const bump = t < SWAP ? 0.25 * P * (t > 0.6 ? 1 : 0.4) : 0;
  apBedBack(t, bump);
  const sx = shelfX(t), shk = t < SWAP ? P * 0.6 : 0;
  apShelf(sx, t, seg(t, 18.12, 18.5), shk);
  apLamp(sx - 30, 950, 1, t);
  const bs = boxState(t); if (bs.mode === 'shelf') musicBox(sx + 32, 1238, 0.9, 0, t);
  if (pic.crashed && !pic.onPip) apPicture(pic.x, pic.y, pic.rot, 1);
  // Grim's room gear
  const btn = t > 13.3 && t < 13.5 ? 1 : 0;
  amp(t, level(t), P, btn);
  const ph = phoneState(t); if (ph.mode !== 'pip') phone(ph.x, ph.y, ph.rot, t, 1);
  if (bs.mode === 'amp') musicBox(1300, 1300, 0.9, bs.open, t);
  speaker(AP.spk1.x, AP.spk1.w, AP.spk1.h, P, t, { leds: 1 });
  const big = t >= 12.4 ? P * (t > 13.4 ? 1.3 : 0.5) : 0;
  speaker(AP.spk2.x, AP.spk2.w, AP.spk2.h, big, t, { cones: [[0.12, 0.1], [0.34, 0.36], [0.72, 0.42]], leds: t > 13.4 });
  sheet(AP.spk2.x, AP.spk2.w, AP.spk2.h, seg(t, 12.42, 13.05), t);
  const bl = ballState(t);
  if (!bl.fall) discoBall(bl.x, bl.y, t * (soft ? 0.3 : 1.2), t, { tilt: bl.tilt });
  else if (t < BONK) { line(bl.x, AP.ceil, bl.x, AP.ceil + 120, '#c8c8d0', 4); discoBall(bl.x, bl.y, t * 0.3, t, { noString: 1 }); }
  else line(bl.x, AP.ceil, bl.x + 10, AP.ceil + 110, '#c8c8d0', 4);
  if (t > 36.4 && t < BALLDROP) for (let i = 0; i < 3; i++) line(bl.x - 6 + i * 6, bl.y - 75 - 30, bl.x - 10 + i * 10, bl.y - 75 - 46, '#c8c8d0', 2);
  apWall(t, [t > 21.95 && t < 24.6 ? 1 : 0, t > 22.5 && t < 24.4 ? 1 : 0]);
  // muffs on the floor / flying
  const ms = muffState(t); if (ms && ms.mode === 'world') { X.save(); X.translate(ms.x, ms.y); X.rotate(ms.rot); X.scale(0.55, 0.55); earmuffs(95); X.restore(); }
  // Grim's lost hat and shades after he falls asleep
  if (t > 28.3) { const k = seg(t, 28.3, 28.7); const a = arc(t, 28.3, 28.75, 1450, 1250, 1660, LANE - 8, 120); X.save(); X.translate(a.x, a.y); X.rotate(k * 1.9); partyHat(60, 0); X.restore(); sunglasses(lerp(1420, 1355, k), lerp(1330, LANE - 14, E.i2(k)), 0.45, k * 0.3); }
  // shadows
  const p = evalChar('pip', t), g = evalChar('grim', t);
  if (!g.hidden) shadow(g.x, LANE + 4, LANE - g.y, 110, 0.35);
  if (!p.hidden && !p.inBed) shadow(p.x, LANE + 4, LANE - p.y, 100, 0.35);
  // characters
  grimFront(g, t); pipFront(p, t);
  drawChar('grim', t, g);
  if (!p.hidden) {
    drawChar('pip', t, p);
    if (p.x > 900 && p.x < 1300 && p.sy < 0.8) apWall(t, [1, 1]); // squeezing through the vent: wall in front
  }
  if (pic.onPip) apPicture(pic.x, pic.y, pic.rot, 1);
  apBedFront(t, bump, t > 0.7 && t < 1.4 ? 1 : 0);
  // books: flying, the pile over Pip, the tidy stack later
  for (const b of BOOKS) { const q = bookPos(b, t); if (q) book(q.x, q.y, q.rot, b.col); }
  if (t > 18.6 && t < 29.6) { for (let i = 0; i < 9; i++) book(200 + i * 26, 1380 - (i % 3) * 26, (hash(i * 9) - 0.5) * 0.8, ['#e8394a', '#4ab0ff', '#ffd23f'][i % 3]); }
  // Grim's sleeping snore bubble and the disco ball on his head
  if (g.asleep) { const s = 0.5 + 0.5 * Math.sin(t * 2.2); snoreBubble(g.x + 60, g.y - 70, 14 + 30 * s * (t < BONK || t > 39.4 ? 1 : 0)); zzz(g.x - 40, g.y - 200, t, 0.9, 1); }
  if (bl.fall && t >= BONK) discoBall(bl.x, bl.y, t * 0.3, t, { noString: 1, tilt: bl.tilt });
  if (p.sleep) zzz(p.x + 20, p.y - 230, t, 0.85, 0.8);
  // ---- FX ----
  if (t < SWAP) {
    soundWaves(AP.spk1.x - 150, 1200, t, -1, inGrimRoom(t) ? 0.55 : 0.3, '#ff6a9a', BEAT, 420);
    if (t > 13.4) soundWaves(AP.spk2.x - 160, 1080, t + 0.25, -1, 0.5, '#4ad8ff', BEAT, 600);
    for (let i = 0; i < 4; i++) { const k = (t * 0.5 + i / 4) % 1; apNote(1700 - k * 400 + Math.sin(k * 7 + i) * 30, 1000 - k * 250, 1.1, Math.sin(k * Math.PI), APCOL[i]); }
    // the beat through the wall on Pip's side
    soundWaves(1070, 1150, t, -1, 0.25 * P, '#d8e4ff', BEAT, 260);
  } else {
    const big = t > KNOB2 ? 1 : 0.6;
    soundWaves(AP.spk2.x - 160, 1080, t, -1, 0.45 * big, '#ffb0e0', 1.2, 700 * big);
    for (let i = 0; i < 5; i++) { const k = (t * 0.25 + i / 5) % 1; apNote(1900 - k * 700 + Math.sin(k * 5 + i) * 40, 1100 - k * 200 + Math.sin(k * 9) * 40, 1.2, Math.sin(k * Math.PI), ['#ff9ad8', '#9ad8ff', '#ffe14a'][i % 3]); }
    if (t > 29.0) for (let i = 0; i < 3; i++) { const k = (t * 0.2 + i / 3) % 1; apNote(1060 - k * 500, 1050 - k * 180 + Math.sin(k * 8 + i) * 30, 0.9, 0.7 * Math.sin(k * Math.PI), ['#ff9ad8', '#9ad8ff', '#ffe14a'][i]); }
  }
  for (const bt of BOOMS) { impactRing(1105, 1150, bt, t, 600, '#ffffff', 0.5); }
  impactBurst(300, 1240, 8.35, t, 120, '#fff36a');
  sparkles(300, 1150, 10.4, t, 6, 120, 0.7); sparkles(300, 1200, 20.5, t, 8, 140, 0.8, '#ffe14a');
  dust(1150, LANE, 22.75, t, 5, 40); dust(1500, LANE, 28.7, t, 5, 35);
  impactBurst(AP.button[0], AP.button[1], 13.32, t, 90, '#fff36a');
  impactBurst(1500, 1230, BONK, t, 130, '#fff36a');
  if (t > SWAP && t < SWAP + 0.6) sparkles(1300, 1230, SWAP, t, 8, 120, 0.6, '#ffe14a');
  // party lights in Grim's room (drawn last so they wash over everything there)
  discoSpots(t, bl.fall ? 0 : 1, soft);
  partyBeams(t, soft ? 0.5 : 1, soft);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t > 13.42 && t < 13.75) focusLines(t, 0.8);
  if (t > 7.42 && t < 7.7) focusLines(t, 0.6, W / 2, H / 2);
  grade(t, 0);
  flash(t > BOOMS[2] && t < BOOMS[2] + 0.08 ? 0.3 : 0, '255,120,200');
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
