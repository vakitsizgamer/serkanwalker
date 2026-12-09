'use strict';
// ===========================================================================
//  EPISODE 3: "GRIM SWAPPED PIP'S PRESENT" (The Gift Box) — 45 s, Christmas living room
//  hook: Pip opens his present → boxing glove on a spring. Grim has the real one.
//  conflict: Pip lunges for it, Grim dodges, Pip lands in the gift pile.
//  escalation: Pip re-wraps the joke box with glitter "for Grim" → Grim gets glittered,
//    then rolls in a GIANT joke box with Pip's present on top as bait.
//  twist: while Grim cranks with his eyes shut, Pip hides in Grim's sack; Grim climbs on
//    top to look for him, Pip gives the crank the last turn → Grim becomes the tree topper.
//  payoff: Pip gets his present (a cupcake), plugs in the lights → Grim glows as the star,
//    Pip tosses the old star onto Grim's horn.
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 45.0; window.T_TOTAL = T_END;
const LANE = XM.floor, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const lp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const jit = (h, t, a = 0.04) => h.map(([x, y], i) => [x + Math.sin(t * 40 + i) * a, y + Math.cos(t * 37 + i * 2) * a]);
const walkFeet = (t, sp = 14) => [[-0.42 + 0.14 * Math.sin(t * sp), 0.93 - 0.08 * Math.max(0, Math.sin(t * sp))], [0.42 - 0.14 * Math.sin(t * sp), 0.93 - 0.08 * Math.max(0, -Math.sin(t * sp))]];
const toRig = (cx, cy, R, wx, wy) => [(wx - cx) / R, (wy - (cy - R)) / R];
const damp = (a, f, d) => a < 0 ? 0 : Math.exp(-a * d) * Math.sin(a * f);

// ------------------------------- props state --------------------------------
const JBW = 150, JBH = 120, GBW = 320, GBH = 280, GBL = Math.max(24, GBH * 0.22), PW = 70, PH = 56;
const LIGHTS_ON = 34.3, LAUNCH = 24.25, PUNCH = 0.8, GPUNCH = 13.45, TOPLAND = 25.3;
const lightsK = t => t < LIGHTS_ON ? 0 : t < 34.65 ? (hash(Math.floor(t * 30)) > 0.35 ? 1 : 0.2) : 1;
function treeWob(t) {
  let w = 0;
  if (t > TOPLAND) w += 0.3 * damp(t - TOPLAND, 9, 1.6);
  if (t > 27.3 && t < 30.0) w += 0.07 * Math.sin(t * 15) * Math.sin(seg(t, 27.3, 30.0) * Math.PI);
  if (t > 39.2) w += 0.08 * damp(t - 39.2, 10, 3);
  return w;
}
// small joke box (starts as Pip's present, becomes the glitter decoy)
function jbX(t) { return kf(t, [[11.5, 720], [12.1, 960, 'io'], [13.5, 960], [14.2, 620, 'o']]); }
function jbLid(t, x) { // returns lid world {x, y(bottom), rot} or null when closed
  const top = LANE - JBH;
  if (t < 0.45) return null;
  if (t < PUNCH) return { x, y: top - 4 * Math.abs(Math.sin(t * 40)), rot: 0, rel: true };
  if (t < 1.6) { const a = arc(t, PUNCH, 1.6, x, top, 880, LANE, 260); return { x: a.x, y: a.y, rot: a.k * TAU * 1.5 }; }
  if (t < 10.35) return { x: 880, y: LANE, rot: 0.08 };
  if (t < 10.55) { const a = arc(t, 10.35, 10.55, 880, LANE, x, top, 90); return { x: a.x, y: a.y, rot: 0.08 * (1 - a.k) }; }
  if (t < GPUNCH) return null;
  if (t < 14.3) { const a = arc(t, GPUNCH, 14.3, 960, top, 450, LANE, 300); return { x: a.x, y: a.y, rot: -a.k * TAU * 1.0 }; }
  return { x: 450, y: LANE, rot: 0 };
}
function jbGlove(t) { // {len, ang} in box space, or null
  if (t < PUNCH) return null;
  if (t < 10.55) {
    let len = t < 0.86 ? 125 * E.o(seg(t, PUNCH, 0.86)) : 125 + 22 * Math.exp(-(t - 0.86) * 4) * Math.cos((t - 0.86) * 22);
    let ang = -2.95 + 0.65 * E.o(seg(t, 1.0, 2.2)) + 0.25 * damp(t - PUNCH, 18, 3) + 0.04 * Math.sin(t * 2.3);
    if (t >= 9.2) { ang = lerp(ang, -Math.PI / 2, E.io(seg(t, 9.2, 9.35))); len = lerp(125, 0, E.io(seg(t, 9.45, 9.8))); }
    if (t >= 10.35) return null;
    return { len, ang };
  }
  if (t < GPUNCH) return null;
  const a = t - GPUNCH;
  return { len: a < 0.08 ? 130 * E.o(a / 0.08) : 130 + 20 * Math.exp(-a * 4) * Math.cos(a * 20), ang: -0.35 + 0.3 * damp(a, 16, 2.5) - 0.5 * E.sm(seg(t, 14.5, 16)) };
}
// giant joke box
function gbX(t) { return t < 16.3 ? 1560 : kf(t, [[16.3, 1560], [17.4, 900, 'io']]); }
function crankAng(t) { return 0.5 + 6 * clamp(t - 18.55, 0, 3.05) + 16 * clamp(t - 21.6, 0, 0.6) + TAU * E.io(seg(t, 23.9, 24.2)); }
function crankPos(t) { const cx = gbX(t) + GBW / 2 + 22, cy = LANE - 120, a = crankAng(t); return [cx + Math.cos(a) * 46, cy + Math.sin(a) * 46]; }
function gbLid(t) {
  if (t < LAUNCH) return null;
  const a = arc(t, LAUNCH, 25.7, 900, LANE - GBH, 1300, LANE, 560); return t < 25.7 ? { x: a.x, y: a.y, rot: a.k * TAU } : { x: 1300, y: LANE, rot: 0 };
}
function gbGlove(t) {
  if (t < LAUNCH) return null; const a = t - LAUNCH;
  return { len: a < 0.13 ? 260 * E.o(a / 0.13) : 260 + 30 * Math.exp(-a * 3) * Math.cos(a * 20), ang: -Math.PI / 2 + 0.15 * damp(a, 16, 2) + 0.03 * Math.sin(t * 2) };
}
const GB_TOP = LANE - GBH - GBL; // standing height on the closed giant box lid (1158)
// the real present
function presentState(t) {
  if (t < 6.4) return { mode: 'grim' };
  if (t < 6.75) { const a = arc(t, 6.4, 6.75, 1390, 1330, XM.sack, LANE - 170, 120); return { mode: 'world', x: a.x, y: a.y, rot: a.k * 4 }; }
  if (t < 17.9) return null;
  if (t < 18.25) return { mode: 'grim' };
  if (t < 18.55) { const a = arc(t, 18.25, 18.55, 1240, 1330, 850, GB_TOP, 120); return { mode: 'world', x: a.x, y: a.y, rot: a.k * 3 }; }
  if (t < LAUNCH) return { mode: 'world', x: 850 + (t > 22 ? Math.sin(t * 60) * 2 : 0), y: GB_TOP, rot: 0 };
  if (t < 26.2) { const a = arc(t, LAUNCH, 26.2, 850, GB_TOP, 1150, 1312, 650); return { mode: 'world', x: a.x, y: a.y, rot: a.k * TAU * 2 }; }
  if (t < 30.2) return { mode: 'pip' };
  if (t < 30.5) { const a = arc(t, 30.2, 30.5, 1070, 1400, 1060, LANE, 40); return { mode: 'world', x: a.x, y: a.y, rot: 0 }; }
  return { mode: 'world', x: 1060, y: LANE, rot: 0, open: t >= 30.6 };
}
function starState(t) {
  if (t < TOPLAND) return null;                                  // still on the tree
  if (t < 26.6) { const a = arc(t, TOPLAND, 26.6, 1010, 600, 1150, 1290, 160); return { mode: 'world', x: a.x, y: a.y, rot: a.k * TAU * 2 }; }
  if (t < 37.7) return { mode: 'pipHead' };
  if (t < 38.3) return { mode: 'pipHand' };
  if (t < 39.2) { const tp = treeTop(treeWob(39.2)); const a = arc(t, 38.3, 39.2, 1200, 1250, tp[0] + 0.74 * GR, tp[1] + 60 - GR - 1.04 * GR, 260); return { mode: 'world', x: a.x, y: a.y, rot: a.k * TAU * 2.5 }; }
  return { mode: 'grimHorn' };
}
const PILE = [
  { x: 1110, w: 96, h: 84, col: ['#5ad1ff', '#2a8ad8'], rib: '#ffffff', to: [950, 0.35] },
  { x: 1215, w: 110, h: 120, col: ['#ffd23f', '#e8a01a'], rib: '#e8203a', to: [1430, -0.2] },
  { x: 1290, w: 76, h: 64, col: ['#7dff7a', '#2fb84a'], rib: '#ff3a4a', to: [1230, Math.PI / 2] },
  { x: 1160, w: 70, h: 56, base: 84, col: ['#ff8af0', '#c84ad8'], rib: '#ffd23f', to: [1075, -0.6] },
];

// ------------------------------- PIP ----------------------------------------
function pipBase(t) {
  const b = { x: 560, y: LANE, faceX: 0.35, look: [720, 1380] };
  if (t < PUNCH) {
    if (t >= 0.08 && t < 0.38) { b.y = arc(t, 0.08, 0.38, 560, LANE, 560, LANE, 70).y; b.air = true; }
    b.hands = t < 0.45 ? jit([[-1.15, 0.05], [1.15, 0.05]], t, 0.05) : [[-1.12, 0.32], kf(t, [[0.45, [1.12, 0.32]], [0.6, [0.95, -0.47]], [0.8, [0.85, -0.5]]])];
    if (t > 0.6) b.rot = -0.1 * seg(t, 0.6, 0.8);
  }
  else if (t < 1.5) { const a = arc(t, 0.82, 1.5, 560, LANE, 380, LANE, 170); if (t >= 0.82) { b.x = a.x; b.y = a.y; b.air = true; b.rot = -TAU * E.o(a.k); } b.hands = [[-1.3, -0.8], [1.3, -0.8]]; b.look = [720, 1300]; }
  else if (t < 3.6) { b.x = 380; b.dizzy = t < 3.3 ? 1 : 0; b.sy = 0.92; b.sx = 1.05; b.faceX = 0.1; b.look = [380 + 80 * Math.cos(t * 6), 1300 + 40 * Math.sin(t * 6)]; }
  else if (t < 4.6) { b.x = 380; b.red = seg(t, 3.6, 3.9); b.steam = 1; b.look = [1240, 1350]; b.hands = jit([[-1.1, -0.05], [1.1, -0.05]], t); }
  else if (t < 5.35) { const h = hops(t, { t0: 4.6, t1: 5.35, x0: 380, x1: 1000, n: 3, h: 70, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.red = 0.6; b.look = [1260, 1300]; b.faceX = 0.45; }
  else if (t < 5.75) { const a = arc(t, 5.35, 5.75, 1000, LANE, 1185, LANE, 190); b.x = a.x; b.y = a.y; b.air = true; b.hands = [[0.9, -0.7], [1.3, -0.45]]; b.rot = 0.3 * Math.sin(a.k * Math.PI); b.look = [1300, 1250]; }
  else if (t < 6.25) b.hidden = true;
  else if (t < 8.7) {
    b.x = 1185; b.bowHead = 1; b.faceX = 0; b.look = [1185, 1600];
    if (t < 6.5) { const k = seg(t, 6.25, 6.5); b.sy = 1 + 0.25 * Math.sin(k * Math.PI); b.sx = 2 - b.sy; }
    if (t >= 8.0) { b.look = [1185, 1000]; b.faceY = -0.15; b.hands = [[-1.12, 0.32], [0.7, -1.0]]; }
  }
  else if (t < 12.7) {
    b.bowHead = 1; b.faceX = 0.35; b.look = [720, 1350];
    if (t < 9.2) { const a = arc(t, 8.7, 9.2, 1185, LANE, 575, LANE, 230); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.35; b.rot = -0.3 * Math.sin(a.k * Math.PI); }
    else if (t < 9.45) { const gtop = LANE - JBH - 125 - 72; const a = arc(t, 9.2, 9.45, 575, LANE, 720, gtop, 110); b.x = a.x; b.y = a.y; b.air = true; }
    else if (t < 9.8) { const g = jbGlove(t); b.x = 720; b.y = LANE - JBH - g.len - 72; b.sy = 0.84; b.sx = 1.12; b.hands = [[-1.2, 0.6], [1.2, 0.6]]; b.look = [720, 1500]; b.noBreath = true; }
    else if (t < 10.0) { const a = arc(t, 9.8, 10.0, 720, LANE - JBH - 72, 590, LANE, 80); b.x = a.x; b.y = a.y; b.air = true; }
    else if (t < 10.55) { b.x = 590; b.hands = [[-1.12, 0.32], [0.95, -0.85]]; b.rot = t < 10.35 ? 0.12 : 0; b.holdJar = t < 10.35; }
    else if (t < 11.25) { b.x = 590; b.hands = jit([[0.4 + 0.6 * Math.sin(t * 40), -0.2 + 0.4 * Math.cos(t * 40)], [1.0 + 0.3 * Math.cos(t * 43), 0.1 + 0.4 * Math.sin(t * 43)]], t, 0.02); b.rot = Math.sin(t * 30) * 0.08; }
    else if (t < 11.5) { b.x = 590; b.hands = [[-1.12, 0.32], [0.8, -1.0]]; }
    else if (t < 12.1) { b.x = jbX(t) - JBW / 2 - PR + 5; b.rot = 0.15; b.hands = [[0.95, 0.15], [1.0, 0.55]]; b.feet = walkFeet(t); }
    else { const h = hops(t, { t0: 12.1, t1: 12.7, x0: 795, x1: 420, n: 2, h: 80, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = -0.35; }
  }
  else if (t < 19.0) {
    b.x = 420; b.bowHead = 1; b.faceX = 0.45; b.look = t < 16 ? [1100, 1380] : [1000, 1300];
    if (t >= 14.3 && t < 14.9) { b.sy = 1 + 0.05 * Math.sin(t * 30); b.sx = 2 - b.sy; b.hands = [[-0.5, 0.6], [1.0, 0.4]]; }
  }
  else if (t < 20.75) {
    b.bowHead = 1; b.faceX = 0.35; b.look = [1150, 1330];
    if (t < 20.4) { const h = hops(t, { t0: 19.0, t1: 20.4, x0: 420, x1: 1300, n: 9, h: 24, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.sy = 1.06; b.sx = 0.95; b.hands = [[-0.7, -0.6], [0.75, -0.55]]; }
    else { const a = arc(t, 20.4, 20.75, 1300, LANE, XM.sack, LANE - 120, 110); b.x = a.x; b.y = a.y; b.air = true; b.inSack = t > 20.55; }
  }
  else if (t < 23.2) b.hidden = true;
  else if (t < 23.5) { b.x = XM.sack; b.y = kf(t, [[23.2, 1580], [23.36, 1418, 'back']]); b.inSack = true; b.bowHead = 1; b.faceX = -0.25; b.look = [945, 1080]; }
  else if (t < 23.9) { const a = arc(t, 23.5, 23.9, XM.sack, 1418, 1150, LANE, 150); b.x = a.x; b.y = a.y; b.air = true; b.bowHead = 1; b.faceX = -0.3; b.inSack = t < 23.6; }
  else if (t < 30.2) {
    b.x = 1150; b.faceX = -0.3; b.bowHead = t < 26.6 ? 1 : 0; b.starHead = t >= 26.6 ? 1 : 0;
    if (t < LAUNCH) { const cp = crankPos(t); b.hands = [toRig(1150, LANE, PR, cp[0], cp[1]), [0.9, 0.2]]; b.sy = 0.94; b.sx = 1.04; b.look = [945, 1080]; }
    else if (t < 25.8) { const tp = treeTop(0); b.look = t < TOPLAND ? [lerp(945, tp[0], seg(t, LAUNCH, TOPLAND)), lerp(1080, 500, Math.sin(seg(t, LAUNCH, TOPLAND) * Math.PI))] : [1010, 700]; b.faceY = -0.4; }
    else if (t < 26.2) { b.hands = [kf(t, [[25.8, [-1.12, 0.32]], [26.1, [-0.45, -1.05]]]), kf(t, [[25.8, [1.12, 0.32]], [26.1, [0.45, -1.05]]])]; b.look = [1150, 1000]; b.faceY = -0.4; }
    else { const k = E.o(seg(t, 26.6, 26.9)); b.hands = t < 26.6 ? [[-0.45, -1.05], [0.45, -1.05]] : [lp([-0.45, -1.05], [-0.55, -0.15], k), lp([0.45, -1.05], [0.55, -0.15], k)]; b.look = t < 28.4 ? [1010, 700] : [1010, 1000]; b.faceY = t < 28.4 ? -0.35 : 0; if (t >= 28.4) { b.sy = 1 + 0.05 * Math.sin(t * 30); b.sx = 2 - b.sy; } }
  }
  else if (t < 33.2) {
    b.x = 1150; b.faceX = -0.3; b.starHead = 1; b.look = [1060, 1420];
    if (t < 30.5) b.hands = [kf(t, [[30.2, [-0.55, -0.15]], [30.45, [-1.0, 0.55]]]), kf(t, [[30.2, [0.55, -0.15]], [30.45, [-0.55, 0.65]]])];
    else if (t < 31.4) { b.hands = [[-1.15, 0.0], [1.15, 0.0]]; if (t > 30.62 && t < 30.9) { b.sy = 1.1; b.sx = 0.93; } }
    else { b.hands = [kf(t, [[31.4, [-1.1, 0.1]], [31.6, [-0.75, -0.25]]]), [1.12, 0.32]]; b.holdCup = true; }
    if (t >= 32.2) { b.look = [1010, 700]; b.faceY = -0.45; b.faceX = -0.2; }
  }
  else if (t < 37.5) {
    b.starHead = 1; b.holdCup = true; b.hands = [[-0.75, -0.25], [1.12, 0.32]]; b.faceX = 0.3;
    if (t < 33.8) { const h = hops(t, { t0: 33.2, t1: 33.8, x0: 1150, x1: 1370, n: 2, h: 60, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; }
    else if (t < 34.3) { b.x = 1370; b.hands[1] = t < 34.0 ? kf(t, [[33.8, [1.12, 0.32]], [33.95, [0.4, 0.85]]]) : kf(t, [[34.0, [0.4, 0.85]], [34.25, [0.6, -0.1]]]); b.look = [1430, 1420]; b.sy = t < 34.0 ? 0.9 : 1; b.sx = 2 - b.sy; }
    else if (t < 37.0) { b.x = 1370; b.faceX = -0.4; b.look = [1010, 700]; b.faceY = -0.4; b.hands[1] = kf(t, [[34.3, [0.6, -0.1]], [34.6, [1.12, 0.32]]]); }
    else { const h = hops(t, { t0: 37.0, t1: 37.5, x0: 1370, x1: 1150, n: 1, h: 80, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = -0.35; }
  }
  else {
    b.x = 1150; b.faceX = -0.3; b.holdCup = true; b.hands = [[-0.75, -0.25], [1.12, 0.32]];
    if (t < 38.3) { b.starHead = t < 37.7 ? 1 : 0; b.hands[1] = kf(t, [[37.5, [1.12, 0.32]], [37.7, [0.3, -1.15]], [38.1, [0.95, -0.35]], [38.3, [0.1, -1.45], 'o']]); b.look = [1010, 700]; b.faceY = -0.3; if (t > 38.1) { b.sy = 1.08; b.sx = 0.95; } }
    else if (t < 39.5) { b.look = starState(t) && starState(t).mode === 'world' ? [starState(t).x, starState(t).y] : [1010, 640]; b.faceY = -0.4; if (t > 39.25) { b.y = arc(t, 39.25, 39.55, 1150, LANE, 1150, LANE, 70).y; b.air = t < 39.55; b.hands[1] = [1.25, -0.9]; } }
    else { b.closedEyes = t > 40.0; b.hands = [[-0.6, -0.3], [0.55, -0.15]]; b.rot = Math.sin(t * 2.4) * 0.05; b.look = [1010, 700]; }
  }
  return b;
}
const PIP_EXPR = [[0, 'excited'], [0.45, 'determined'], [0.8, 'shock'], [1.5, 'confused'], [3.6, 'angry'], [5.35, 'determined'], [6.25, 'sad'], [8.0, 'excited'], [8.7, 'determined'], [9.45, 'strain'], [9.8, 'evil'], [10.55, 'determined'], [11.25, 'happy'], [11.5, 'strain'], [12.1, 'evil'], [14.3, 'laugh'], [14.9, 'evil'], [19.0, 'determined'], [23.2, 'evil'], [23.9, 'strain'], [LAUNCH, 'shock'], [25.8, 'excited'], [26.6, 'shock'], [27.0, 'happy'], [28.4, 'laugh'], [30.2, 'happy'], [30.65, 'excited'], [31.4, 'touched'], [31.85, 'bite'], [32.0, 'chew'], [32.2, 'confused'], [32.8, 'excited'], [33.2, 'determined'], [LIGHTS_ON, 'excited'], [37.5, 'evil'], [38.3, 'determined'], [39.2, 'joy'], [39.6, 'happy'], [40.0, 'joy']];
const PIP_IMP = [[0.38, 0.2], [1.5, 0.45], [6.25, 0.2], [9.2, 0.3], [9.45, 0.3], [10.0, 0.25], [12.4, 0.2], [12.7, 0.2], [23.9, 0.25], [26.6, 0.35], [33.5, 0.2], [33.8, 0.2], [37.5, 0.25], [39.55, 0.25], ...[0, 1, 2].map(i => [4.6 + (i + 1) * 0.25, 0.22])];

// ------------------------------- GRIM ---------------------------------------
function grimBase(t) {
  const b = { x: 1240, y: LANE, faceX: -0.35, look: [560, 1400] };
  if (t < 6.4) {
    b.hands = [[-1.12, 0.32], [1.0, -0.5]]; b.present = true;
    if (t < 3.6) { b.sy = 1 + 0.05 * Math.sin(t * 30); b.sx = 2 - b.sy; b.presentToss = Math.abs(Math.sin((t - 2.2) * 4.5)) * 70; b.look = [700, 1350]; }
    else if (t < 5.35) { b.hands = [[-1.12 + (t > 4.0 ? 0.25 * Math.sin(t * 20) : 0), 0.0], [0.9, -1.25]]; b.look = t < 4.6 ? [380, 1380] : [pipBase(4.6).x + (t - 4.6) * 800, 1400]; }
    else if (t < 5.6) { const a = arc(t, 5.35, 5.6, 1240, LANE, 1320, LANE, 90); b.x = a.x; b.y = a.y; b.air = true; b.hands = [[-1.2, -0.4], [0.9, -1.3]]; }
    else { b.x = 1320; b.hands = [[-0.6, 0.55], [0.9, -1.2]]; b.sy = 1 + 0.05 * Math.sin(t * 30); b.sx = 2 - b.sy; b.look = [1185, 1450]; }
  }
  else if (t < 12.2) {
    b.x = 1320;
    if (t < 6.75) { b.hands = [[-0.6, 0.55], kf(t, [[6.4, [0.9, -1.2]], [6.55, [1.2, -0.9]], [6.7, [1.12, 0.32]]])]; b.faceX = 0.2; b.look = [1345, 1300]; }
    else if (t < 8.0) { b.hands = [[-0.5, 0.6], [0.5, 0.6]]; b.sy = 1 + 0.05 * Math.sin(t * 30); b.sx = 2 - b.sy; b.look = [1185, 1450]; }
    else { b.x = 1295; b.faceX = 0.6; b.look = [1500, 1420]; b.hands = [[0.55, 0.05 + 0.08 * Math.sin(t * 9)], [1.05, 0.15 + 0.08 * Math.cos(t * 9)]]; }
  }
  else if (t < GPUNCH) {
    if (t < 12.45) { b.x = 1295; b.faceX = kf(t, [[12.2, 0.6], [12.35, -0.4]]); b.look = [960, 1400]; b.sy = 1.06; b.sx = 0.95; }
    else if (t < 12.95) { const h = hops(t, { t0: 12.45, t1: 12.95, x0: 1295, x1: 1080, n: 2, h: 70, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.look = [960, 1400]; }
    else { b.x = 1080; b.hands = [[-1.25, -0.55], [-0.95, -0.75]]; b.look = [960, 1380]; if (t > 13.2) { b.rot = 0.16 * seg(t, 13.2, 13.42); b.sy = 0.93; b.sx = 1.05; } b.hands = jit(b.hands, t, 0.05); }
  }
  else if (t < 16.3) {
    b.glitter = 1;
    if (t < 14.05) { const a = arc(t, 13.5, 14.05, 1080, LANE, 1290, LANE, 150); if (t >= 13.5) { b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * E.o(a.k); } else b.x = 1080; b.hands = [[-1.3, -0.7], [1.3, -0.7]]; b.look = [960, 1300]; }
    else if (t < 16.0) {
      b.x = 1290; b.look = [700, 1400];
      if (t < 15.0) { b.dizzy = 1; b.sy = 0.92; b.sx = 1.05; b.look = [1290 + 80 * Math.cos(t * 6), 1300 + 40 * Math.sin(t * 6)]; }
      else if (t < 15.35) { const k = seg(t, 15.0, 15.33); b.sy = 1 + 0.15 * k; b.sx = 1 - 0.08 * k; b.rot = -0.2 * k; b.faceY = -0.3 * k; }
      else if (t < 15.5) { b.sy = 0.78; b.sx = 1.15; b.rot = 0.15; }
      else { b.rage = seg(t, 15.5, 15.7); b.red = b.rage; b.steam = 1; b.hands = jit([[-1.1, -0.05], [1.1, -0.05]], t); }
    }
    else { const a = arc(t, 16.0, 16.3, 1290, LANE, 1600, LANE, 80); b.x = a.x; b.y = a.y; b.air = true; b.faceX = 0.4; }
  }
  else if (t < LAUNCH) {
    b.glitter = 1;
    if (t < 17.4) { b.x = gbX(t) + GBW / 2 + 88; b.hands = [[-1.1, 0.0], [-0.95, 0.3]]; b.rot = -0.15; b.feet = walkFeet(t, 16); b.look = [700, 1350]; b.rage = 0.4; }
    else if (t < 17.8) { const a = arc(t, 17.4, 17.8, 1148, LANE, 1290, LANE, 70); b.x = a.x; b.y = a.y; b.air = true; b.faceX = 0.4; }
    else if (t < 18.0) { b.x = 1290; b.faceX = 0.4; b.hands = [[-1.12, 0.32], [0.6, -0.5]]; b.look = [1345, 1330]; b.present = t >= 17.9; }
    else if (t < 18.25) { const a = arc(t, 18.0, 18.25, 1290, LANE, 1150, LANE, 60); b.x = a.x; b.y = a.y; b.air = true; b.present = true; b.hands = [[-1.12, 0.32], [-0.6, -0.9]]; }
    else if (t < 18.55) { b.x = 1150; b.hands = [[-1.12, 0.32], kf(t, [[18.25, [-0.6, -0.9]], [18.4, [-1.3, -0.7], 'o'], [18.55, [1.12, 0.32]]])]; b.look = [850, 1150]; }
    else if (t < 22.2) {
      b.x = 1150; const cp = crankPos(t); b.hands = [toRig(1150, LANE, GR, cp[0], cp[1]), [0.9, 0.3]];
      b.look = [850, 1150];
      if (t < 21.0) { b.rot = 0.05 * Math.sin(t * 6); }
      else if (t < 21.6) { b.look = [kf(t, [[21.0, 1300], [21.3, 400], [21.6, 1400]]), 1380]; b.faceX = kf(t, [[21.0, 0.3], [21.3, -0.5], [21.6, 0.4]]); }
      else { b.rage = 0.5; b.hands[1] = jit([[0.9, 0.0]], t, 0.05)[0]; b.rot = 0.06 * Math.sin(t * 20); }
    }
    else if (t < 22.7) { const a = arc(t, 22.2, 22.7, 1150, LANE, 945, GB_TOP, 170); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.3; }
    else { b.x = 945 + (t > 22.0 ? Math.sin(t * 60) * 2 : 0); b.y = GB_TOP; const sw = Math.sin((t - 22.7) * 3); b.faceX = 0.55 * sw; b.look = [945 + 500 * sw, 1300]; b.hands = [[-0.35, -0.78], [1.12, 0.32]]; if (sw < 0) b.hands = [[-1.12, 0.32], [0.35, -0.78]]; }
  }
  else if (t < TOPLAND) {
    b.glitter = 1; const tp = treeTop(0);
    const a = arc(t, LAUNCH, TOPLAND, 945, GB_TOP, tp[0], tp[1] + 62, 560); b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * 2 * E.io(a.k); b.hands = [[-1.3, -0.8], [1.3, -0.8]]; b.look = [1010, 400];
  }
  else {
    b.glitter = 1; b.onTree = true; const w = treeWob(t), tp = treeTop(w);
    b.x = tp[0] - Math.sin(w) * 62; b.y = tp[1] + 62 * Math.cos(w); b.rot = w; b.noBreath = true;
    b.look = [1150, 1400]; b.faceX = 0.2; b.hands = [[-1.2, 0.2], [1.2, 0.2]];
    if (t < 26.9) { b.dizzy = t > 25.4 ? 1 : 0; b.look = [b.x + 80 * Math.cos(t * 6), b.y - 40 + 40 * Math.sin(t * 6)]; }
    else if (t < 30.0) { b.hands = jit([[-1.3, -0.5 + 0.3 * Math.sin(t * 14)], [1.3, -0.5 - 0.3 * Math.sin(t * 14)]], t, 0.05); b.rage = t > 27.3 ? 0.6 : 0; b.steam = t > 27.3 ? 1 : 0; }
    else { b.hands = [[-0.35, 0.4], [0.35, 0.4]]; }
    const L = lightsK(t); if (L > 0) b.rage = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 5)) * L;
    if (t > 42.3 && t < 43.2) b.steam = 1;
    if (t > 43.4 && t < 43.9) b.wink = Math.sin(t * 50) > 0 ? 1 : 0;
  }
  return b;
}
const GRIM_EXPR = [[0, 'laugh'], [3.6, 'evil'], [4.0, 'tongue'], [4.6, 'evil'], [5.6, 'laugh'], [6.4, 'evil'], [6.75, 'laugh'], [8.0, 'evil'], [12.2, 'excited'], [12.95, 'strain'], [GPUNCH, 'shock'], [14.05, 'confused'], [15.25, 'bite'], [15.35, 'strain'], [15.5, 'angry'], [16.3, 'strain'], [17.4, 'evil'], [18.55, 'joy'], [21.0, 'confused'], [21.6, 'angry'], [22.7, 'determined'], [LAUNCH, 'shock'], [TOPLAND, 'shock'], [25.45, 'confused'], [26.9, 'shock'], [27.3, 'angry'], [30.0, 'bored'], [LIGHTS_ON, 'shock'], [34.9, 'bored'], [39.2, 'shock'], [39.6, 'sad'], [40.6, 'bored'], [42.3, 'angry'], [43.2, 'bored']];
const GRIM_IMP = [[5.6, 0.25], [12.7, 0.2], [12.95, 0.2], [14.05, 0.45], [16.3, 0.2], [17.8, 0.2], [18.25, 0.2], [22.7, 0.25], [TOPLAND, 0.5], [39.2, 0.15]];

defineChar('pip', pipBase, PIP_EXPR, PIP_IMP);
defineChar('grim', grimBase, GRIM_EXPR, GRIM_IMP);

// ------------------------------- camera -------------------------------------
const CUTS = [PUNCH, 2.2, 3.6, 8.0, 8.7, 12.2, 12.95, 13.5, 14.3, 14.9, 16.0, 18.55, 19.0, 21.0, 22.2, 25.4, 26.75, 28.4, 30.2, 32.2, 33.2, 34.4, 37.4, 39.6, 41.2];
const SHOTS = [
  [0, [610, 1370, 1.95], [615, 1370, 2.05]], [PUNCH, [520, 1340, 1.5], [500, 1345, 1.56]], [2.2, [1235, 1335, 1.95], [1235, 1335, 2.05]],
  [3.6, [870, 1290, 1.0], [880, 1290, 1.03]], [8.0, [1185, 1360, 2.1], [1185, 1360, 2.2]], [8.7, [840, 1290, 1.02], [860, 1290, 1.05]],
  [12.2, [1230, 1340, 1.8], [1180, 1340, 1.85]], [12.95, [1030, 1360, 1.85], [1030, 1360, 1.95]], [13.5, [1130, 1310, 1.35], [1150, 1310, 1.4]],
  [14.3, [430, 1360, 2.0], [430, 1360, 2.1]], [14.9, [1290, 1350, 2.1], [1290, 1350, 2.25]], [16.0, [870, 1290, 1.0], [880, 1290, 1.03]],
  [18.55, [1130, 1330, 1.8], [1130, 1330, 1.9]], [19.0, [880, 1290, 1.02], [910, 1290, 1.05]], [21.0, [1140, 1340, 1.8], [1140, 1340, 1.9]],
  [22.2, [930, 1180, 0.98], [935, 1170, 1.0]], [25.4, [1060, 1060, 0.8], [1060, 1060, 0.83]], [26.75, [1010, 700, 1.7], [1010, 700, 1.82]],
  [28.4, [1130, 1320, 1.75], [1130, 1320, 1.85]], [30.2, [1100, 1360, 1.9], [1100, 1360, 2.0]], [32.2, [1080, 1150, 1.0], [1060, 1100, 1.02]],
  [33.2, [1320, 1330, 1.5], [1340, 1330, 1.55]], [34.4, [1010, 900, 1.25], [880, 1090, 0.86]], [37.4, [1080, 1000, 0.9], [1080, 980, 0.93]],
  [39.6, [1130, 1340, 1.6], [1130, 1340, 1.7]], [41.2, [1010, 860, 1.1], [1010, 695, 2.3]],
];
function cam(t) {
  let i = SHOTS.length - 1; while (i > 0 && t < SHOTS[i][0]) i--;
  const t0 = SHOTS[i][0], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : T_END;
  let c;
  if (t0 === 22.2) { // continuous: hold on Grim, then tilt up with the launch
    c = t < LAUNCH ? kf(t, [[22.2, SHOTS[i][1]], [LAUNCH, SHOTS[i][2]]]) : kf(t, [[LAUNCH, SHOTS[i][2]], [24.95, [1000, 780, 0.84], 'io'], [25.4, [1010, 820, 0.84]]]);
  } else if (t0 === 41.2) c = kf(t, [[41.2, SHOTS[i][1]], [44.0, [1010, 710, 2.15], 'io'], [45, SHOTS[i][2]]]);
  else if (t0 === 34.4) c = kf(t, [[34.4, SHOTS[i][1]], [37.4, SHOTS[i][2], 'io']]);
  else c = kf(t, [[t0, SHOTS[i][1]], [t1, SHOTS[i][2]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}

// ------------------------------- shakes / sound / music ---------------------
[[PUNCH + 0.02, 14], [1.5, 7], [5.75, 10], [GPUNCH + 0.05, 14], [14.05, 7], [15.35, 9], [17.4, 5], [LAUNCH, 24], [TOPLAND, 18], [25.7, 6], [26.6, 5], [30.6, 4], [LIGHTS_ON, 6], [39.2, 5]].forEach(s => addShake(...s));
cue(0.08, 'jump', 0.5, 1.3); cue(0.38, 'land_small', 0.4); cue(0.46, 'paper_rustle', 0.5); cue(0.62, 'squeak', 0.4, 1.2);
cue(PUNCH, 'spring_pop', 1.1); cue(PUNCH + 0.02, 'thud', 0.8, 1.3); cue(0.85, 'whoosh', 0.6); cue(1.5, 'crash', 0.6, 1.2); cue(1.52, 'paper_rustle', 0.6); cue(1.6, 'dizzy', 0.5); cue(1.7, 'boing_small', 0.4, 0.8);
cue(2.2, 'laugh_hits', 0.8); [2.55, 3.25].forEach(t => cue(t, 'tink', 0.3, 1.3));
cue(3.6, 'angry', 0.8); cue(3.65, 'steam', 0.6); cue(4.0, 'raspberry', 0.7);
[4.6, 4.85, 5.1].forEach(t => cue(t, 'jump', 0.45, 1.2 + hash(t) * 0.2)); cue(5.35, 'whoosh', 0.6); cue(5.38, 'whoosh', 0.4, 1.5);
cue(5.75, 'crash', 0.7); cue(5.76, 'paper_rustle', 1.0); cue(6.25, 'pop', 0.6); cue(6.35, 'sad_trombone', 0.55); cue(6.4, 'whoosh', 0.4, 1.4); cue(6.72, 'plop', 0.5); cue(6.8, 'laugh_hits', 0.6, 0.9);
cue(8.0, 'ding', 0.7); cue(8.05, 'sparkle', 0.5); cue(8.7, 'jump', 0.5, 1.2); cue(9.45, 'squish', 0.6, 0.8); cue(9.5, 'creak', 0.5); cue(9.8, 'boing_small', 0.4); cue(9.82, 'jump', 0.4, 1.3);
cue(10.0, 'glitter', 0.7); cue(10.36, 'whoosh', 0.4, 1.3); cue(10.55, 'pop', 0.5); [10.6, 10.85, 11.05].forEach(t => cue(t, 'paper_rustle', 0.6, 1 + hash(t) * 0.3)); cue(11.25, 'pop', 0.8, 1.3); cue(11.27, 'sparkle', 0.4);
cue(11.5, 'rumble', 0.4, 1.6); cue(12.1, 'jump', 0.4, 1.3); cue(12.4, 'jump', 0.4, 1.3); cue(12.25, 'twinkle', 0.4); cue(12.45, 'jump', 0.4); cue(12.7, 'jump', 0.4);
cue(12.95, 'paper_rip', 0.8); cue(13.2, 'creak', 0.4, 1.3); cue(GPUNCH, 'spring_pop', 1.1, 1.05); cue(13.5, 'thud', 0.8, 1.2); cue(13.52, 'glitter', 1.0); cue(13.55, 'whoosh', 0.7); cue(14.05, 'crash', 0.6, 1.1);
cue(14.3, 'laugh_hits', 0.7, 1.25); cue(15.0, 'sniff', 0.6); cue(15.35, 'sneeze', 1.0); cue(15.4, 'glitter', 0.6, 1.2); cue(15.5, 'angry', 0.9); cue(15.55, 'steam', 0.8);
cue(16.0, 'whoosh', 0.5); cue(16.3, 'rumble', 0.7); cue(16.9, 'rumble', 0.5, 0.9); cue(17.4, 'thud', 0.6); cue(17.42, 'jump', 0.4); cue(17.85, 'paper_rustle', 0.5); cue(18.0, 'jump', 0.4); cue(18.3, 'whoosh', 0.4); cue(18.55, 'plop', 0.5);
cue(18.6, 'musicbox', 0.8); for (let t = 18.6; t < 21.6; t += 0.26) cue(t, 'click', 0.18, 1.2); cue(19.1, 'hum', 0.5); cue(20.1, 'hum', 0.5, 1.12);
for (let i = 0; i < 9; i++) cue(19.0 + (i + 1) * (1.4 / 9), 'tiptoe', 0.5, 1 + hash(i) * 0.3);
cue(20.62, 'plop', 0.5); cue(20.65, 'paper_rustle', 0.4); cue(21.0, 'squeak', 0.4, 0.8); cue(21.6, 'musicbox', 0.6, 1.35); for (let t = 21.6; t < 22.2; t += 0.08) cue(t, 'click', 0.2, 1.4);
cue(22.2, 'jump', 0.5); cue(22.7, 'thud', 0.5, 1.3); cue(23.36, 'pop', 0.5, 1.3); cue(23.5, 'jump', 0.4, 1.3); cue(23.95, 'click', 0.6); cue(24.08, 'click', 0.6); cue(24.12, 'creak', 0.6);
cue(LAUNCH, 'spring_pop', 1.3, 0.7); cue(LAUNCH, 'boom', 0.7, 1.2); cue(LAUNCH + 0.05, 'whoosh_big', 0.9); cue(24.4, 'slide_up', 0.7);
cue(TOPLAND, 'crash', 0.8); cue(TOPLAND + 0.02, 'jingle', 1.0); cue(25.35, 'mmph', 0.6); cue(25.5, 'dizzy', 0.5); cue(25.7, 'thud', 0.5); cue(26.2, 'tink', 0.5); cue(26.6, 'ding', 0.8);
cue(27.3, 'angry', 0.7); cue(27.5, 'jingle', 0.6, 1.1); cue(28.4, 'laugh_hits', 0.8, 1.2); cue(29.3, 'jingle', 0.4, 1.2);
cue(30.45, 'thud', 0.4, 1.5); cue(30.6, 'pop', 0.7); cue(30.65, 'magic_rise', 0.6, 1.3); cue(30.7, 'sparkle', 0.7); cue(31.1, 'aww', 0.6); cue(31.9, 'munch', 0.7);
cue(32.8, 'ding', 0.6); cue(33.2, 'jump', 0.4); cue(33.5, 'jump', 0.4); cue(33.9, 'click', 0.4); cue(LIGHTS_ON, 'plug', 0.9); cue(LIGHTS_ON + 0.02, 'lights_on', 1); cue(34.45, 'cheer_chime', 0.7); cue(34.6, 'twinkle', 0.6);
cue(37.0, 'jump', 0.4); cue(38.3, 'whoosh', 0.6); cue(39.2, 'ting', 0.8); cue(39.22, 'boing_small', 0.4); cue(39.3, 'cheer_chime', 0.4); cue(39.25, 'jump', 0.4, 1.3); cue(40.0, 'aww', 0.5);
cue(41.5, 'munch', 0.4); cue(42.3, 'steam', 0.6); cue(42.35, 'sigh', 0.6); cue(43.4, 'click', 0.4); cue(44.2, 'button', 0.9);
const MUSIC = [
  { t0: 0, t1: PUNCH, style: 'sweet' }, { t0: 2.2, t1: 6.35, style: 'w_sneaky' }, { t0: 8.7, t1: 12.95, style: 'w_sneaky' }, { t0: 14.9, t1: 16.0, style: 'tension' },
  { t0: 16.0, t1: 18.5, style: 'w_sneaky' }, { t0: 22.2, t1: LAUNCH, style: 'tension' }, { t0: 28.4, t1: 44.2, style: 'w_happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- drawing helpers ------------------------------
const PRES = { col: ['#ff5a6e', '#d0203e'], rib: '#ffd23f' };
function drawPresent(x, gy, o = {}) { giftBox(x, gy, PW, PH, { col: PRES.col, rib: PRES.rib, tag: o.tag === false ? null : 'pip', rot: o.rot || 0, lidOn: !o.open, t: 0, bowS: 0.9 }); }
function note(x, y, s, a) { withAlpha(a, () => { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 12, 9, OL, 0, -0.4); line(10, -2, 10, -42, OL, 5); line(10, -42, 24, -30, OL, 5); X.restore(); }); }
function paperHeap(x, gy) { const r = rng(31); for (let i = 0; i < 14; i++) { const px = x + (r() - 0.5) * 220, py = gy - 10 - r() * 50, c = XCOL[i % 5]; ell(px, py, 26 + r() * 14, 20 + r() * 8, c, 5, r()); line(px - 10, py - 4, px + 8, py + 6, 'rgba(0,0,0,.2)', 3); } }
function pipFront(s, t) {
  const fns = [];
  if (s.bowHead) fns.push(R => bow(R * 0.15, -R * 0.95, 0.72, 0.25, '#e8203a'));
  if (s.starHead) fns.push(R => treeStar(R * 0.05, -R * 1.12, 0.5, 0.25, t));
  if (s.holdJar) fns.push((R, hp) => { jar(hp[1][0] + 10, hp[1][1] + 10, 0.9, 1.9); });
  const ps = presentState(t);
  if (ps && ps.mode === 'pip') fns.push((R, hp) => { const cx = (hp[0][0] + hp[1][0]) / 2, cy = (hp[0][1] + hp[1][1]) / 2; drawPresent(cx, cy + PH * 0.6); });
  if (s.holdCup) fns.push((R, hp) => cupcake(hp[0][0], hp[0][1] + R * 0.35, 0.42, { t, bites: t > 31.9 ? (t > 41.5 ? 2 : 1) : 0 }));
  const st = starState(t); if (st && st.mode === 'pipHand') fns.push((R, hp) => treeStar(hp[1][0], hp[1][1] - 20, 0.5, 0, t));
  if (t >= 33.95 && t < LIGHTS_ON) fns.push((R, hp) => plug(hp[1][0] + 8, hp[1][1], 0));
  s.front = fns.length ? (R, hp) => fns.forEach(f => f(R, hp)) : null;
}
function grimFront(s, t) {
  const fns = [];
  const ps = presentState(t);
  if (s.present && ps && ps.mode === 'grim') fns.push((R, hp) => drawPresent(hp[1][0], hp[1][1] - (s.presentToss || 0) + PH * 0.5));
  if (s.glitter) fns.push(R => glitterCoat(R, t, t < 16 ? 1 : 0.8));
  if (s.onTree) {
    fns.push(R => { // tree tip around his bottom + a string of lights across him
      poly([-R * 0.95, R * 1.2, -R * 0.55, R * 0.8, -R * 0.2, R * 1.05, 0, R * 0.55, R * 0.2, R * 1.05, R * 0.55, R * 0.8, R * 0.95, R * 1.2], lgrad(0, R * 0.5, 0, R * 1.2, ['#2f9a52', '#1a5a34']), 6);
      X.beginPath(); X.moveTo(-R * 1.05, -R * 0.15); X.quadraticCurveTo(0, R * 0.55, R * 1.05, R * 0.05); X.strokeStyle = '#1e3a22'; X.lineWidth = 5; X.stroke();
      for (let i = 0; i < 5; i++) { const u = (i + 0.5) / 5, x = lerp(-R * 1.05, R * 1.05, u), y = (1 - u) * (1 - u) * -R * 0.15 + 2 * (1 - u) * u * R * 0.55 + u * u * R * 0.05; bulb(x, y + 8, XCOL[i % 5], t, i + 40, lightsK(t)); }
    });
  }
  const st = starState(t); if (st && st.mode === 'grimHorn') fns.push(R => treeStar(R * 0.78, -R * 1.12, 0.45, 0.35, t));
  s.front = fns.length ? (R, hp) => fns.forEach(f => f(R, hp)) : null;
}

// ------------------------------- render -------------------------------------
function drawScene(t) {
  const c = cam(t), L = lightsK(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.filter = 'none'; X.clearRect(0, 0, W, H);
  X.fillStyle = '#3a1420'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  roomBack(t, c, L); roomFloor(t);
  // lights cord: plug on the floor → in Pip's hand → in the socket
  const plugEnd = t < 33.95 ? [1400, LANE + 2] : t < LIGHTS_ON ? null : [XM.socket[0] - 26, XM.socket[1]];
  const p = evalChar('pip', t), g = evalChar('grim', t);
  if (plugEnd) { cord(t, plugEnd); plug(plugEnd[0], plugEnd[1] - 6, 0); }
  else { const hp = [p.x + 0.6 * PR + 8, p.y - PR - 0.1 * PR]; cord(t, hp); }
  const wob = treeWob(t);
  xmasTree(t, { lights: L, wob, star: t < TOPLAND });
  if (L > 0) lightRays(1010, 900, 900, 0.5 * (1 - seg(t, 35.5, 38)) * L, t);
  sack(XM.sack, LANE, t, { wig: t > 20.75 && t < 23.2 ? (t < 21.4 || (t > 22.6) ? 1 : 0.2) : 0, open: t > 20.4 && t < 23.7 });
  // gift pile (scatters when Pip crashes in)
  for (const [i, b] of PILE.entries()) {
    let x = b.x, gy = LANE - (b.base || 0), rot = 0;
    if (t >= 5.75) { const a = arc(t, 5.75, 6.45 + i * 0.05, b.x, gy, b.to[0], LANE, 200 + i * 40); x = a.x; gy = a.y; rot = b.to[1] * a.k; }
    giftBox(x, gy, b.w, b.h, { col: b.col, rib: b.rib, rot, bowS: 0.8 });
  }
  if (t >= 5.75) paperHeap(1185, LANE + 6);
  // detached lids
  const jx = jbX(t), jl = jbLid(t, jx), wrapK = seg(t, 10.55, 11.25);
  const jbCol = wrapK < 0.5 ? ['#4ab06a', '#2f8a4a'] : ['#9a5ae8', '#5a2a9a'], jbRib = wrapK < 0.5 ? '#ffd23f' : '#ff3a4a', jbTag = wrapK < 0.5 ? 'pip' : 'grim';
  const jbBow = t < 10.55 ? 1 : t < 11.25 ? 0 : 1.3 * E.back(seg(t, 11.25, 11.45));
  if (jl && !jl.rel) giftBox(jl.x, jl.y, JBW, JBH, { body: false, lid: { dx: 0, dy: JBH, rot: jl.rot }, bowS: t < GPUNCH ? 1 : 1.3, col: t < GPUNCH ? ['#4ab06a', '#2f8a4a'] : ['#9a5ae8', '#5a2a9a'], rib: t < GPUNCH ? '#ffd23f' : '#ff3a4a' });
  const gl = gbLid(t); if (gl) giftBox(gl.x, gl.y, GBW, GBH, { body: false, col: ['#e8394a', '#a81e30'], rib: '#ffd23f', lid: { dx: 0, dy: GBH, rot: gl.rot }, bowS: 1 });
  // shadows
  for (const s of [p, g]) if (!s.hidden && !s.onTree && s.y > LANE - 420 && !(s === p && p.inSack)) shadow(s.x, LANE + 6, LANE - s.y, 110, 0.3);
  // giant box
  if (t >= 16.0) {
    const gx = gbX(t), gg = gbGlove(t);
    giftBox(gx, LANE, GBW, GBH, { col: ['#e8394a', '#a81e30'], rib: '#ffd23f', tag: 'pip', lidOn: t < LAUNCH, shake: t > 22.0 && t < LAUNCH ? (t > 24.0 ? 1.2 : 0.35) : 0, t, sq: t > LAUNCH ? 0.12 * damp(t - LAUNCH, 20, 4) : 0, inside: gg ? (top) => springGlove(0, top + 10, gg.len, gg.ang, 1.6) : null });
    crank(gx + GBW / 2 + 22, LANE - 120, crankAng(t));
  }
  // the real present in the world
  const ps = presentState(t);
  if (ps && ps.mode === 'world') {
    if (ps.open) { // opened on the floor: lid off, cupcake rises out
      const lk = seg(t, 30.6, 31.0), la = arc(t, 30.6, 31.0, 1060, LANE - PH, 960, LANE, 110);
      if (t < 31.4) { const cy = LANE - PH * 0.4 - 90 * E.o(seg(t, 30.62, 31.0)); cupcake(1060, cy, 0.42, { glow: 1, t }); }
      giftBox(1060, LANE, PW, PH, { col: PRES.col, rib: PRES.rib, tag: 'pip', lidOn: false });
      giftBox(la.x, la.y, PW, PH, { body: false, col: PRES.col, rib: PRES.rib, lid: { dx: 0, dy: PH, rot: lk * 2.6 }, bowS: 0.9 });
      if (t < 31.6) lightRays(1060, LANE - 120, 260, 0.8 * (1 - seg(t, 31.0, 31.6)), t * 3);
    } else drawPresent(ps.x, ps.y, { rot: ps.rot });
  }
  // small joke box
  const jg = jbGlove(t);
  giftBox(jx, LANE, JBW, JBH, { col: jbCol, rib: jbRib, tag: jbTag, lidOn: !jl || jl.rel, lid: jl && jl.rel ? { dx: 0, dy: jl.y - (LANE - JBH), rot: 0 } : null, bowS: jbBow, t, inside: jg ? (top) => springGlove(0, top + 8, jg.len, jg.ang, 1.0) : null });
  paperSwirl(jx, LANE, JBW, JBH, wrapK, t);
  // characters
  grimFront(g, t); pipFront(p, t);
  if (!g.hidden) drawChar('grim', t, g);
  if (!p.hidden) {
    if (p.inSack) { X.save(); X.beginPath(); X.rect(-5000, -5000, 10000, sackRim(XM.sack, LANE) + 6 + 5000); X.clip(); drawChar('pip', t, p); X.restore(); }
    else drawChar('pip', t, p);
  }
  poinsettia(XM.plant, LANE + 8, t, 0.12 * damp(t - 1.5, 14, 3) + 0.05 * damp(t - 12.7, 14, 3));
  // flying star
  const st = starState(t); if (st && st.mode === 'world') treeStar(st.x, st.y, 0.5, st.rot, t);
  // ---- FX ----
  impactBurst(600, 1350, PUNCH + 0.02, t, 150, '#fff36a'); impactRing(600, 1350, PUNCH + 0.02, t, 220);
  dust(380, LANE, 1.5, t, 6, 60); sparkles(1185, 1220, 8.0, t, 8, 150, 0.8); dust(1185, LANE, 5.75, t, 8, 70);
  if (t > 10.0 && t < 10.4) for (let i = 0; i < 16; i++) { const k = ((t - 10.0) * 3 + i / 16) % 1; circ(700 + Math.sin(i * 3) * 10, 1300 + k * 90, 4, XCOL[i % 6], 0); }
  sparkles(jx, LANE - JBH - 40, 11.25, t, 8, 150, 0.8, '#ffe14a');
  glitterBurst(960, LANE - JBH - 20, GPUNCH + 0.05, t, 90, 3, 1100, 2.4); impactBurst(1050, 1350, GPUNCH + 0.05, t, 140, '#ff8af0');
  glitterBurst(1290, 1370, 15.35, t, 50, 9, 700, 1.6, -0.2);
  if (t > 18.6 && t < 21.0) for (let i = 0; i < 3; i++) { const k = ((t - 18.6) * 0.7 + i / 3) % 1; note(1190 + Math.sin(k * 6 + i) * 30 + k * 60, 1290 - k * 220, 0.9, Math.sin(k * Math.PI)); }
  impactBurst(900, GB_TOP - 60, LAUNCH, t, 260, '#fff36a'); dust(900, LANE, LAUNCH, t, 9, 80);
  if (t > LAUNCH && t < TOPLAND) speedLinesWorld(g.x, g.y - GR, t);
  impactBurst(1010, 640, TOPLAND, t, 200, '#fff36a'); impactRing(1010, 660, TOPLAND, t, 300);
  if (t > TOPLAND && t < 27) for (let i = 0; i < 6; i++) { const k = (t - TOPLAND) / 1.6, a = i * 1.1; if (k < 1) withAlpha(1 - k, () => circ(1010 + Math.cos(a) * 260 * k, 700 + Math.sin(a) * 100 * k + 500 * k * k, 10, XCOL[i % 5], 3)); }
  sparkles(1150, 1280, 26.6, t, 6, 120, 0.7); hearts(1060, 1300, 31.1, t, 4, 1.6); sparkles(1150, 1180, 32.8, t, 6, 110, 0.7, '#ffe14a');
  if (L > 0) sparkles(1010, 900, LIGHTS_ON, t, 14, 420, 1.2, '#ffffff');
  sparkles(1010 + 70, 520, 39.2, t, 7, 120, 0.8); hearts(1150, 1300, 40.0, t, 5, 1.8);
  X.setTransform(1, 0, 0, 1, 0, 0);
  // room lighting: darker until the tree lights come on
  withAlpha(0.13 * (1 - L), () => { X.fillStyle = '#0a0620'; X.fillRect(0, 0, W, H); });
  frontDOF(t, c);
  if (t > PUNCH && t < 1.1) focusLines(t, 1 - seg(t, 0.95, 1.1));
  if (t > GPUNCH && t < 13.75) focusLines(t, 0.8);
  if (t > LAUNCH && t < 24.6) focusLines(t, 0.7);
  grade(t, 0);
  flash(t > LIGHTS_ON && t < LIGHTS_ON + 0.1 ? 0.35 : 0, '255,230,170');
}
function speedLinesWorld(x, y, t) { for (let i = 0; i < 6; i++) { const o = (i - 2.5) * 30; withAlpha(0.6, () => line(x + o, y + 120 + (i % 2) * 30, x + o, y + 260 + (i % 2) * 30, '#ffffff', 6)); } }
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
