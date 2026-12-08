'use strict';
// ===========================================================================
//  EPISODE 2: "GRIM STARTED A SNOWBALL WAR"  — 45 s, one snowy backyard diorama
//  Tit-for-tat escalation: snowman head sniped → weak throw → fort wall → giant
//  roll → catapult barrage → seesaw launch blows up the fort → Grim's mega-shot
//  falls back on himself → Pip rolls Grim up and makes him the snowman's head.
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 45.0; window.T_TOTAL = T_END;
const PR = SPEC.pip.R, GR = SPEC.grim.R, LANE = WIN.lane, SMX = 260;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const lp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const jit = (h, t, a = 0.05) => h.map(([x, y], i) => [x + Math.sin(t * 40 + i) * a, y + Math.cos(t * 37 + i * 2) * a]);
const walkFeet = (t, sp = 14) => [[-0.42 + 0.14 * Math.sin(t * sp), 0.93 - 0.08 * Math.max(0, Math.sin(t * sp))], [0.42 - 0.14 * Math.sin(t * sp), 0.93 - 0.08 * Math.max(0, -Math.sin(t * sp))]];
const SNOWMAN_MID_Y = LANE - 115 - 105 - 7;           // 1243
const headY = r => SNOWMAN_MID_Y - 82 - r + 12;
const MID_TOP = SNOWMAN_MID_Y - 82;                    // standing height on headless snowman

// ------------------------------- set state ----------------------------------
const WALL_X = 600, ROW_T = [5.8, 6.1, 6.4], BOOM = 19.35;
function wallTop(t) { return LANE - 62 * (1 + ROW_T.filter(r => t >= r + 0.1).length + ROW_T.reduce((a, r) => a + (t >= r && t < r + 0.1 ? (t - r) / 0.1 : 0), 0)); }
const SEE = { px: 470, py: 1420 };
function seeTheta(t) { if (t < 18.75) return 0.15; const a = t - 18.75; return a < 0.07 ? lerp(0.15, -0.25, E.o(a / 0.07)) : -0.25 + 0.06 * Math.exp(-a * 5) * Math.cos(a * 20); }
const CAT = { x: 900, gy: LANE };
function catX(t) { return t < 9.6 ? 1500 : kf(t, [[9.6, 1500], [10.2, 900, 'back']]); }
const SHOTS = [[10.7, [545, 1375], 10.95], [11.35, [365, LANE - 8], 11.6], [11.7, [290, 1235], 12.0], [12.05, [300, 1380], 12.35]];
function catTheta(t) {
  let th = t >= 24.2 && t < 26.3 ? -0.45 : -0.6;
  for (const [r] of SHOTS) { const a = t - r; if (a >= -0.05 && a < 0.45) th = a < 0 ? -0.6 + 0.08 * (a / 0.05 + 1) : a < 0.1 ? lerp(-0.6, -2.3, E.o(a / 0.1)) : lerp(-2.3, -0.6, E.sm((a - 0.1) / 0.35)); }
  if (t >= 26.3) th = kf(t, [[26.3, -0.45], [26.42, -1.4, 'o'], [26.6, -1.25], [27.2, -0.9]]);
  return th;
}
function catPivot(t) { return [catX(t), CAT.gy - 140]; }
function cupPos(t, th = catTheta(t)) { const [px, py] = catPivot(t); return [px + Math.cos(th) * 200, py + Math.sin(th) * 200]; }
const RELEASE = cupPos(10, -2.3).map((v, i) => i === 0 ? 900 + Math.cos(-2.3) * 200 + Math.cos(-2.3 - Math.PI / 2) * 28 : 1330 + Math.sin(-2.3) * 200 + Math.sin(-2.3 - Math.PI / 2) * 28);

// rubble: 12 wall blocks fly out on BOOM, lie on the ground, then converge into the giant ball
const RUB = Array.from({ length: 12 }, (_, i) => { const R = () => hash(i * 7.31 + (R.k = (R.k || 0) + 1) * 3.7); return { x0: WALL_X + 37 + (i % 3) * 74, y0: LANE - 31 - Math.floor(i / 3) * 62, x1: 540 + (i / 11) * 520 + (R() - 0.5) * 60, y1: LANE - 10 + R() * 50, r: 22 + R() * 14, spin: (R() - 0.5) * 14 }; });
const GIANT_R = 150;
function giantState(t) {
  if (t < 24.0) return null;
  const th = catTheta(t), cp = cupPos(t, th), n = th - Math.PI / 2;
  const att = [cp[0] + Math.cos(n) * (GIANT_R - 6), cp[1] + Math.sin(n) * (GIANT_R - 6)];
  if (t < 24.2) { const k = seg(t, 24.0, 24.2); return { x: att[0], y: att[1] - 80 * (1 - E.i2(k)), r: GIANT_R * (0.7 + 0.3 * k), rot: 0 }; }
  if (t < 26.42) return { x: att[0], y: att[1], r: GIANT_R, rot: 0 };
  const rel = (() => { const th2 = -1.4, cp2 = cupPos(26.42, th2), n2 = th2 - Math.PI / 2; return [cp2[0] + Math.cos(n2) * (GIANT_R - 6), cp2[1] + Math.sin(n2) * (GIANT_R - 6)]; })();
  if (t < 28.2) { const y = t < 27.4 ? kf(t, [[26.42, rel[1]], [27.4, 180, 'o']]) : kf(t, [[27.4, 180], [28.2, LANE - GIANT_R, 'i2']]); return { x: lerp(rel[0], 700, seg(t, 26.42, 28.2)), y, r: GIANT_R, rot: (t - 26.42) * 0.2 }; }
  if (t < 31.3) { const sq = t < 28.7 ? 0.12 * Math.exp(-(t - 28.2) * 8) * Math.cos((t - 28.2) * 30) : 0; return { x: 700, y: LANE - GIANT_R, r: GIANT_R, rot: 0.35, sq }; }
  if (t < 34.4) { const k = seg(t, 31.3, 34.4), x = lerp(700, 470, E.sm(k)), r = lerp(GIANT_R, 100, k); return { x, y: LANE - r, r, rot: 0.35 - (700 - x) / 125 }; }
  if (t < 35.3) return { x: 470, y: LANE - 100, r: 100, rot: 0.35 - 230 / 125 };
  if (t < 35.9) { const a = arc(t, 35.3, 35.9, 470, LANE - 100, SMX, headY(100), 160); return { x: a.x, y: a.y, r: 100, rot: -1.49 + a.k * 1.49 }; }
  return null; // now it is the snowman head
}

// ------------------------------- PIP ----------------------------------------
const P_HOP_ROLL1 = { t0: 8.2, t1: 10.0 }, P_ROLL2 = { t0: 15.0, t1: 16.4 };
function ball1(t) { const k = E.sm(seg(t, 8.2, 10.0)); return { x: lerp(450, 545, k), r: lerp(25, 95, k) }; }
function ball2(t) { const k = E.sm(seg(t, 15.0, 16.4)); return { x: lerp(420, 560, k), r: lerp(25, 80, k) }; }
function pipBase(t) {
  let b = { x: 420, y: LANE, look: [SMX, 1150], faceX: -0.25 };
  if (t < 0.55) { const a = arc(t, 0.05, 0.55, 420, LANE, 420, LANE, 300); b.y = a.y; b.air = t > 0.05; b.hands = [kf(t, [[0, [-1.1, 0.2]], [0.3, [-0.35, 0.4]], [0.45, [-1.1, 0.2]]]), [1.12, 0.32]]; b.look = [330, 1110]; }
  else if (t < 1.05) { const k = E.back(seg(t, 0.55, 0.7)); b.hands = [lp([-1.12, 0.32], [-0.3, 0.55], k), lp([1.12, 0.32], [0.3, 0.55], k)]; b.rot = Math.sin(t * 8) * 0.06; b.look = [SMX, 1110]; }
  else if (t < 3.0) { b.hands = t < 2.2 ? jit([[-0.88, -0.12], [0.88, -0.12]], t, 0.03) : [[-1.12, 0.32], [1.12, 0.32]]; b.look = t < 1.9 ? [SMX, 1100] : [720, 1330]; b.faceX = t < 1.9 ? -0.2 : 0.3; b.snowCap = t > 1.35 ? 1 : 0; }
  else if (t < 5.6) {
    b.faceX = 0.35; b.look = [720, 1330]; b.snowCap = 1 - seg(t, 3.0, 3.35); b.red = t < 4.6 ? seg(t, 3.0, 3.2) : 0; b.steam = t < 3.6 ? 1 : 0;
    if (t >= 3.3 && t < 3.6) { b.sy = 0.85; b.sx = 1.08; }
    b.hands = [[-1.12, 0.32], kf(t, [[3.3, [1.12, 0.32]], [3.45, [0.9, 0.9]], [3.6, [0.9, 0.9]], [4.0, [-0.4, -1.0]], [4.1, [1.5, -0.6], 'o'], [4.5, [1.12, 0.32]]])];
    b.rot = kf(t, [[3.7, 0], [4.0, -0.25], [4.12, 0.25, 'o'], [4.5, 0]]);
    if (t > 4.6) { b.sy = 0.93; b.sx = 1.04; b.look = [600, LANE]; b.faceY = 0.3; }
  }
  else if (t < 8.2) { b.faceX = 0.35; b.look = [720, wallTop(t) - 40]; b.red = seg(t, 6.6, 7.0); b.steam = t > 7.0 ? 1 : 0; if (t >= 7.9) { b.look = [450, LANE - 30]; b.faceX = 0.2; const h = hops(t, { t0: 7.95, t1: 8.2, x0: 420, x1: 340, n: 1, h: 50, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; } }
  else if (t < 10.95) {
    const bl = ball1(t); b.x = t < 10.0 ? bl.x - bl.r - 85 : 365; b.faceX = 0.4;
    if (t < 10.0) { b.rot = 0.15; b.hands = [[0.95, 0.15], [1.0, 0.55]]; b.feet = walkFeet(t); b.look = [bl.x, LANE - bl.r]; }
    else { b.look = [545, 1340]; b.rot = Math.sin(t * 6) * 0.04; b.hands = [[-1.12, 0.32], [1.1, -0.2]]; }
  }
  else if (t < 15.0) {
    b.x = 365; b.faceX = 0.35; b.look = [800, 1220];
    if (t >= 11.45 && t < 11.75) { const a = arc(t, 11.45, 11.75, 365, LANE, 300, LANE, 90); b.x = a.x; b.y = a.y; b.air = true; }
    if (t >= 11.75) b.x = 300;
    if (t >= 11.85 && t < 12.15) { const k = Math.sin(seg(t, 11.85, 12.15) * Math.PI); b.sy = 1 - 0.42 * k; b.sx = 1 + 0.28 * k; }
    if (t >= 12.35) { b.snowCover = t < 13.3 ? 1 : 1 - seg(t, 13.3, 13.6); b.noFace = t < 13.35; if (t < 12.6) b.rot = -0.25 * Math.sin(seg(t, 12.35, 12.6) * Math.PI); }
    if (t >= 13.3 && t < 13.85) { b.rot = Math.sin(t * 60) * 0.32 * (1 - seg(t, 13.3, 13.85)); b.faceX = Math.sin(t * 60) * 0.5; }
    if (t >= 13.8) { b.red = 1 - seg(t, 14.6, 15.0); b.steam = 1; b.hands = jit([[-1.1, -0.05], [1.1, -0.05]], t, 0.04); }
  }
  else if (t < 16.9) {
    b.faceX = 0.4;
    if (t < 16.4) { const bl = ball2(t); b.x = bl.x - bl.r - 85; b.rot = 0.15; b.hands = [[0.95, 0.15], [1.0, 0.55]]; b.feet = walkFeet(t); b.look = [bl.x, LANE - bl.r]; }
    else { b.x = 395; const k = seg(t, 16.4, 16.9); b.hands = [[0.9, kf(t, [[16.4, 0.4], [16.6, -0.7]])], [1.1, kf(t, [[16.4, 0.4], [16.6, -0.9]])]]; b.sy = t < 16.5 ? 0.8 : 1.08 - 0.08 * k; b.sx = 2 - b.sy; b.look = [610, 1300]; }
  }
  else if (t < 19.25) {
    if (t < 17.2) { const a = arc(t, 16.9, 17.2, 395, LANE, 340, LANE, 70); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.3; }
    else if (t < 17.6) { const a = arc(t, 17.2, 17.6, 340, LANE, SMX, MID_TOP, 230); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.2; }
    else if (t < 18.25) { b.x = SMX; b.y = MID_TOP; b.faceX = 0.3; b.look = [720, 1250]; if (t > 18.0) { const k = E.o(seg(t, 18.0, 18.2)); b.sy = 1 - 0.3 * k; b.sx = 1 + 0.2 * k; b.hands = [[-1.2, 0.6], [1.2, 0.6]]; } }
    else if (t < 18.75) { const [lx, ly] = seesawEnd(SEE.px, SEE.py, 0.15, -1); const a = arc(t, 18.25, 18.75, SMX, MID_TOP, lx, ly + 4, 420); b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * E.io(a.k); b.hands = [[-1.2, -0.8], [1.2, -0.8]]; }
    else if (t < 18.9) { const [lx, ly] = seesawEnd(SEE.px, SEE.py, seeTheta(t), -1); b.x = lx; b.y = ly + 4; b.look = [720, 1200]; }
    else { const [lx, ly] = seesawEnd(SEE.px, SEE.py, -0.25, -1); const a = arc(t, 18.9, 19.25, lx, ly + 4, 380, LANE, 60); b.x = a.x; b.y = a.y; b.air = true; b.look = [720, 1250]; b.faceX = 0.3; }
  }
  else if (t < 30.8) {
    b.x = 380; b.faceX = 0.35; b.look = [760, 1300];
    if (t >= 19.6 && t < 21.0) { for (const [s0, s1] of [[19.6, 20.05], [20.2, 20.65]]) if (t >= s0 && t < s1) { b.y = arc(t, s0, s1, 380, LANE, 380, LANE, 110).y; b.air = true; } b.hands = [[-1.2, -0.9], [1.2, -0.9]]; }
    if (t >= 21.3 && t < 26.3) { b.sweat = 1; b.hands = jit([[-0.85, 0.0], [0.85, 0.0]], t, 0.02); b.look = t < 23 ? [800, 1380] : [980, 1100]; }
    if (t >= 26.3 && t < 28.2) { const g = giantState(t); b.look = [g.x, g.y]; b.faceY = -0.3; }
    if (t >= 28.9 && t < 30.2) { b.sy = 1 + 0.05 * Math.sin(t * 30); b.sx = 2 - b.sy; b.hands = [[-0.5, 0.6], [1.3, -0.2]]; }
    if (t >= 30.2) { b.look = [700, 1320]; b.hands = [[-1.12, 0.32], [1.0, -0.8]]; }
  }
  else if (t < 34.8) {
    if (t < 31.3) { const a = arc(t, 30.8, 31.3, 380, LANE, 700, LANE - 2 * GIANT_R, 200); b.x = a.x; b.y = a.y; b.air = true; b.faceX = 0.2; }
    else if (t < 34.4) { const g = giantState(t); b.x = g.x; b.y = g.y - g.r; b.feet = walkFeet(t, 18); b.hands = [[-1.35, -0.3 + 0.25 * Math.sin(t * 5)], [1.35, -0.3 - 0.25 * Math.sin(t * 5)]]; b.rot = Math.sin(t * 5) * 0.12; b.faceX = -0.3; b.look = [SMX, 1200]; }
    else { const a = arc(t, 34.4, 34.8, 470, LANE - 200, 665, LANE, 120); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.3; }
  }
  else if (t < 36.0) {
    b.x = t < 35.2 ? 665 : kf(t, [[35.2, 665], [35.4, 600, 'o']]); b.faceX = -0.35; b.look = [400, 1250];
    if (t < 35.2) { const k = E.o(seg(t, 34.85, 35.2)); b.sy = 1 - 0.3 * k; b.sx = 1 + 0.2 * k; b.hands = [[-1.0, 0.6], [-0.6, 0.7]]; }
    else if (t < 35.9) { b.sy = 1.12 - 0.12 * seg(t, 35.4, 35.9); b.sx = 2 - b.sy; b.hands = [[-1.0, -0.9], [-0.6, -1.1]]; b.look = [SMX, 1080]; }
  }
  else if (t < 39.7) {
    b.look = [SMX, 1080];
    if (t < 36.6) { const a = arc(t, 36.0, 36.6, 600, LANE, 560, LANE, 60); b.x = a.x; b.y = a.y; b.air = t < 36.6; b.faceX = -0.3; b.look = [520, LANE - 60]; }
    else if (t < 37.0) { b.x = 560; b.faceX = -0.4; b.hands = [kf(t, [[36.6, [-1.12, 0.32]], [36.75, [-0.45, 0.6]], [37.0, [-0.7, 0.2]]]), [1.12, 0.32]]; b.look = [520, LANE - 60]; }
    else if (t < 37.7) { const a = arc(t, 37.0, 37.7, 560, LANE, 430, LANE, 380); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.4; b.hands = [kf(t, [[37.0, [-0.7, 0.2]], [37.35, [-0.35, 0.4]], [37.5, [-1.12, 0.32]]]), [1.12, 0.32]]; }
    else if (t < 38.3) { b.x = 430; b.faceX = -0.35; if (t > 38.0) { b.sy = 1.06; b.sx = 0.96; } }
    else if (t < 38.6) { const a = arc(t, 38.3, 38.6, 430, LANE, 560, LANE, 60); b.x = a.x; b.y = a.y; b.air = true; b.faceX = 0.3; b.look = [600, LANE - 120]; }
    else if (t < 38.8) { b.x = 560; b.faceX = 0.2; b.hands = [[-1.12, 0.32], kf(t, [[38.6, [1.12, 0.32]], [38.7, [0.5, 0.5]], [38.8, [0.8, -0.4]]])]; }
    else if (t < 39.4) { const a = arc(t, 38.8, 39.4, 560, LANE, 330, LANE, 560); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.4; b.hands = [[-1.12, 0.32], kf(t, [[38.8, [0.8, -0.4]], [39.1, [-1.25, 1.2]], [39.3, [1.12, 0.32]]])]; }
    else { const a = arc(t, 39.4, 39.7, 330, LANE, 400, LANE, 40); b.x = a.x; b.y = a.y; b.air = true; b.faceX = -0.3; }
  }
  else { b.x = 400; b.rot = -0.16 + Math.sin(t * 2.5) * 0.03; b.faceX = -0.45; b.hands = [[-1.25, -0.15], [-0.55, -0.55]]; b.closedEyes = true; }
  return b;
}
const PIP_EXPR = [[0, 'happy'], [0.55, 'joy'], [1.05, 'shock'], [3.0, 'angry'], [4.65, 'sad'], [5.7, 'shock'], [6.6, 'angry'], [7.9, 'determined'], [8.2, 'strain'], [10.0, 'happy'], [10.95, 'shock'], [11.4, 'scared'], [12.35, 'shock'], [13.8, 'angry'], [15.0, 'strain'], [16.9, 'determined'], [18.0, 'strain'], [18.25, 'excited'], [19.4, 'joy'], [21.3, 'scared'], [23.8, 'shock'], [26.4, 'confused'], [27.45, 'shock'], [28.9, 'laugh'], [30.2, 'excited'], [31.3, 'happy'], [34.9, 'strain'], [35.9, 'happy'], [38.0, 'shock'], [38.3, 'happy'], [39.7, 'joy']];
const PIP_IMP = [[0.55, 0.3], [8.2, 0.2], [4.12, 0.12], [11.75, 0.25], [12.35, 0.2], [17.2, 0.2], [17.6, 0.3], [18.75, 0.5], [19.25, 0.3], [20.05, 0.3], [20.65, 0.3], [31.3, 0.3], [34.8, 0.35], [36.6, 0.2], [37.7, 0.3], [38.6, 0.2], [39.4, 0.3], [39.7, 0.15]];

// ------------------------------- GRIM ---------------------------------------
function grimBase(t) {
  let b = { x: 720, y: wallTop(t) + 65, faceX: -0.4, look: [420, 1380] };
  if (t < 19.35) {
    b.hands = [[-1.12, 0.32], [1.12, 0.32]];
    if (t < 1.0) { b.hands[1] = kf(t, [[0.5, [1.12, 0.32]], [0.65, [1.2, -0.6]], [0.78, [-0.8, -0.5], 'o'], [1.0, [1.12, 0.32]]]); }
    else if (t < 3.0) { b.hands[1] = [1.0, 0.0 - 0.35 * Math.abs(Math.sin(t * 5))]; b.holdBall = true; }
    if (t >= 4.7 && t < 5.6) { b.sy = 1 + 0.06 * Math.sin(t * 28); b.sx = 2 - b.sy; b.hands[0] = [-0.6, 0.55]; b.hands[1] = [1.3, -0.4]; }
    if (t >= 5.6 && t < 5.8) { b.sy = 0.85; b.sx = 1.1; }
    if (t >= 6.55 && t < 7.0) b.hands[1] = kf(t, [[6.55, [1.12, 0.32]], [6.7, [1.0, -0.9]], [7.0, [1.12, 0.32]]]);
    if (t >= 7.0 && t < 7.8) { b.faceX = -0.5; b.hands = [[-0.6, -0.4 + Math.sin(t * 20) * 0.1], [0.6, -0.4 - Math.sin(t * 20) * 0.1]]; }
    if (t >= 7.9) b.look = t < 10.95 ? [ball1(Math.min(t, 10)).x, 1360] : [380, 1380];
    if (t >= 10.2) { b.hands[1] = [1.05, -0.3]; for (const [r] of SHOTS) if (t >= r - 0.08 && t < r + 0.08) b.hands[1] = [1.05, -0.18]; b.remote = true; }
    if (t >= 12.4 && t < 13.6) { b.sy = 1 + 0.06 * Math.sin(t * 28); b.sx = 2 - b.sy; }
    if (t >= 15.0) b.look = t < 16.4 ? [ball2(t).x, 1380] : [SMX, 1150];
    if (t >= 17.7 && t < 18.85) b.look = [SMX, 1160];
    if (t >= 18.82) { const bb = ballFly(t); if (bb) b.look = [bb.x, bb.y]; b.faceY = -0.2; }
    b.remote = t >= 10.2;
  }
  else if (t < 28.2) {
    b.y = LANE; b.remote = t >= 25.5;
    if (t < 19.9) { const a = arc(t, BOOM, 19.9, 720, wallTop(19.3) + 65, 800, LANE, 120); b.x = a.x; b.y = a.y; b.air = true; b.rot = -TAU * a.k; b.hands = [[-1.3, -0.6], [1.3, -0.6]]; }
    else if (t < 24.2) {
      b.x = 800; b.y = LANE; b.faceX = -0.45; b.look = [380, 1380];
      if (t < 21.0) { b.dizzy = 1; b.rot = Math.sin(t * 5) * 0.08; b.snowCap = 1; b.look = [800 + 100 * Math.cos(t * 6), 1300 + 50 * Math.sin(t * 6)]; }
      else { b.snowCap = 1 - seg(t, 21.2, 21.8); b.rage = seg(t, 21.0, 21.4); b.red = b.rage; b.steam = 1; b.hands = jit([[-1.1, -0.05], [1.1, -0.05]], t, 0.04); }
      for (const [s0, s1] of [[22.15, 22.35], [22.45, 22.65]]) if (t >= s0 && t < s1) { b.y = arc(t, s0, s1, 800, LANE, 800, LANE, 35).y; b.air = true; }
      if (t >= 23.0) { b.hands = [[-1.2, -1.0 + Math.sin(t * 9) * 0.1], [1.2, -1.0 - Math.sin(t * 9) * 0.1]]; b.look = [980, 1100]; b.faceX = 0.4; }
    }
    else if (t < 25.5) {
      if (t < 24.6) { const h = hops(t, { t0: 24.2, t1: 24.6, x0: 800, x1: 1010, n: 2, h: 60, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = 0.4; }
      else { b.x = 1010; b.faceX = -0.3; b.hands = [[-0.9 + 0.15 * Math.cos(t * 16), 0.1 + 0.15 * Math.sin(t * 16)], [1.12, 0.32]]; b.look = [900, 1330]; b.rage = 0.5; }
    }
    else if (t < 26.2) { const h = hops(t, { t0: 25.5, t1: 26.2, x0: 1010, x1: 700, n: 3, h: 70, y0: LANE, y1: LANE }); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = -0.4; b.hands = [[-1.12, 0.32], [0.9, -1.1]]; }
    else {
      b.x = 700; b.faceX = -0.3; b.hands = [[-1.12, 0.32], t < 26.4 ? [0.9, -1.0] : [0.9, -1.1]];
      if (t >= 26.42) { const g = giantState(t); b.look = [g.x, g.y]; b.faceY = -0.45; }
      if (t >= 27.6) { b.feet = [[-0.42 + 0.3 * Math.sin(t * 50), 0.9], [0.42 - 0.3 * Math.sin(t * 50), 0.9]]; b.rot = Math.sin(t * 25) * 0.15; b.hands = jit([[-1.3, -0.7], [1.3, -0.7]], t, 0.1); b.noBreath = true; }
    }
  }
  else b.hidden = true;
  return b;
}
const GRIM_EXPR = [[0, 'evil'], [4.7, 'laugh'], [5.6, 'evil'], [7.0, 'tongue'], [7.9, 'evil'], [12.4, 'laugh'], [13.6, 'evil'], [17.7, 'bored'], [18.9, 'shock'], [19.4, 'scared'], [19.9, 'confused'], [21.0, 'angry'], [24.6, 'strain'], [25.5, 'evil'], [26.45, 'happy'], [27.45, 'shock'], [27.6, 'scared']];
const GRIM_IMP = [[5.65, 0.3], [5.8, 0.15], [6.1, 0.15], [6.4, 0.15], [19.9, 0.45], [22.35, 0.3], [22.65, 0.3], [24.4, 0.2], [24.6, 0.2], [25.73, 0.2], [25.97, 0.2], [26.2, 0.2]];

// ------------------------------- projectiles --------------------------------
function ballFly(t) { if (t < 18.82 || t > BOOM) return null; const a = arc(t, 18.82, BOOM, 610, 1313, 720, 1330, 330); return { x: a.x, y: a.y, r: 80, rot: a.k * 8 }; }
function shotPos(t) { // catapult barrage snowballs in flight
  const out = [];
  for (const [r, tg, hit] of SHOTS) if (t >= r && t < hit) { const a = arc(t, r, hit, RELEASE[0], RELEASE[1], tg[0], tg[1], 140); out.push(a); }
  return out;
}
function carrotState(t) {
  if (t < 0.3) return { hand: true };
  if (t < 1.05) return { x: 318, y: headY(58) + 4, ang: 0 };
  if (t < 1.75) { const a = arc(t, 1.05, 1.75, 318, headY(58), 520, LANE - 62, 260); return { x: a.x, y: a.y, ang: a.k * (TAU * 2 + Math.PI / 2 + 0.35) }; }
  if (t < 36.75) return { x: 520, y: LANE - 62, ang: Math.PI / 2 + 0.35 + (t > 36.6 ? Math.sin(t * 50) * 0.1 : 0) };
  if (t < 37.35) return { hand: true };
  const droop = kf(t, [[42.8, 0], [43.3, 0.45, 'back']]);
  return { x: SMX + 95, y: headY(100) + 8, ang: droop, onHead: true };
}
function flagState(t) {
  if (t < 6.7) return null;
  if (t < BOOM) return { x: 800, y: wallTop(t) + 4, rot: 0, s: 0.8 * E.back(seg(t, 6.7, 6.9)) };
  if (t < 20.2) { const a = arc(t, BOOM, 20.2, 800, wallTop(19.3), 800, LANE - 2 * GR + 10, 300); return { x: a.x, y: a.y, rot: (t - BOOM) * 12, s: 0.8 }; }
  if (t < 28.2) { const g = grimBase(t); return { onGrim: true, x: g.x, y: g.y - 2 * GR + 12, rot: 0.15, s: 0.55 }; }
  if (t < 28.9) { const a = arc(t, 28.2, 28.9, 700, 1180, 560, LANE, 250); return { x: a.x, y: a.y, rot: (t - 28.2) * 14, s: 0.6 }; }
  if (t < 38.6) return { x: 560, y: LANE, rot: 0.3, s: 0.6 };
  if (t < 39.1) return { hand: true };
  return { x: SMX + 10, y: headY(100) - 95, rot: -0.1, s: 0.6 };
}

defineChar('pip', pipBase, PIP_EXPR, PIP_IMP);
defineChar('grim', grimBase, GRIM_EXPR, GRIM_IMP);

// ------------------------------- camera -------------------------------------
const WIDE = [570, 1305, 1.28], WIDE2 = [570, 1295, 1.33];
const CUTS = [1.05, 1.9, 3.0, 7.9, 8.4, 12.4, 13.9, 17.7, 18.0, 21.2, 23.0, 30.2, 30.8];
function cam(t) {
  let c;
  if (t < 1.05) c = kf(t, [[0, [330, 1250, 1.55]], [1.05, [335, 1240, 1.62]]]);
  else if (t < 1.9) c = kf(t, [[1.05, [420, 1330, 2.25]], [1.9, [420, 1330, 2.4]]]);
  else if (t < 3.0) c = kf(t, [[1.9, [740, 1300, 2.0]], [3.0, [740, 1300, 2.1]]]);
  else if (t < 7.9) c = kf(t, [[3.0, WIDE], [7.9, WIDE2]]);
  else if (t < 8.4) c = kf(t, [[7.9, [360, 1340, 2.1]], [8.4, [360, 1340, 2.2]]]);
  else if (t < 12.4) c = kf(t, [[8.4, WIDE], [12.4, WIDE2]]);
  else if (t < 13.9) c = kf(t, [[12.4, [300, 1360, 2.1]], [13.9, [300, 1360, 2.25]]]);
  else if (t < 17.7) c = kf(t, [[13.9, WIDE], [17.7, WIDE2]]);
  else if (t < 18.0) c = kf(t, [[17.7, [740, 1230, 2.2]], [18.0, [740, 1230, 2.3]]]);
  else if (t < 21.2) c = kf(t, [[18.0, WIDE], [19.3, [585, 1285, 1.34]], [21.2, WIDE]]);
  else if (t < 23.0) c = kf(t, [[21.2, [800, 1320, 1.9]], [23.0, [800, 1330, 2.1]]]);
  else if (t < 26.25) c = kf(t, [[23.0, [650, 1180, 1.08]], [26.25, [660, 1180, 1.1]]]);
  else if (t < 27.4) c = kf(t, [[26.25, [660, 1180, 1.1]], [27.4, [700, 760, 0.88], 'io']]);
  else if (t < 28.2) c = kf(t, [[27.4, [700, 760, 0.88]], [28.2, [600, 1300, 1.28], 'io']]);
  else if (t < 30.2) c = kf(t, [[28.2, [600, 1300, 1.28]], [30.2, [600, 1295, 1.33]]]);
  else if (t < 30.8) c = kf(t, [[30.2, [380, 1340, 2.1]], [30.8, [380, 1340, 2.2]]]);
  else if (t < 35.9) { const f = follow(tt => { const g = giantState(Math.max(31.3, tt)); return g ? [g.x, g.y] : [470, 1370]; }, t, 0.4); c = [lerp(570, f[0] + 60, 0.5), 1270, 1.28]; }
  else if (t < 39.7) c = kf(t, [[35.9, [lerp(570, 530, 0.5), 1270, 1.28]], [36.6, [420, 1160, 1.22]], [39.7, [400, 1150, 1.28]]]);
  else if (t < 41.5) c = kf(t, [[39.7, [400, 1150, 1.28]], [41.5, [340, 1160, 1.45]]]);
  else c = kf(t, [[41.5, [340, 1160, 1.45]], [44.0, [275, 1080, 2.35], 'io'], [45, [272, 1075, 2.45]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}

// ------------------------------- shakes / cues / music ----------------------
[[1.05, 10], [4.6, 3], [5.8, 6], [6.1, 6], [6.4, 6], [10.2, 5], [10.95, 12], [12.35, 9], [18.75, 14], [BOOM, 40, 0.8], [19.9, 10], [22.35, 6], [22.65, 6], [24.2, 12], [28.2, 44, 0.8], [35.9, 12], [37.4, 5]].forEach(s => addShake(...s));
cue(0.05, 'jump', 0.6, 1.3); cue(0.3, 'squish', 0.8); cue(0.35, 'sparkle', 0.5); cue(0.55, 'crunch', 0.6); cue(0.5, 'whoosh', 0.4, 1.6);
cue(0.8, 'whoosh', 0.7, 1.3); cue(1.05, 'snow_splat', 1.1); cue(1.05, 'gasp', 0.8); cue(1.35, 'plop', 0.6); cue(1.75, 'squish', 0.5, 0.8);
cue(1.9, 'whoosh', 0.6); cue(2.2, 'boing_small', 0.3, 1.6); cue(2.8, 'boing_small', 0.3, 1.6);
cue(3.0, 'angry', 0.7); cue(3.05, 'steam', 0.6); cue(3.45, 'crunch', 0.7); cue(4.1, 'whoosh', 0.5, 1.5); cue(4.6, 'plop', 0.7, 0.8); cue(4.7, 'sad_trombone', 0.7);
cue(5.65, 'stomp', 0.8); ROW_T.forEach((r, i) => cue(r, 'block', 0.9, 1 + i * 0.12)); cue(6.75, 'pop', 0.7); cue(7.0, 'raspberry', 0.8);
cue(7.9, 'whoosh', 0.4); for (let t = 8.3; t < 10.0; t += 0.28) cue(t, 'crunch', 0.5, 0.9 + hash(t) * 0.2);
cue(9.6, 'rumble', 0.7); cue(10.2, 'thud', 0.7);
SHOTS.forEach(([r, , h], i) => { cue(r - 0.05, 'click', 0.7); cue(r, 'catapult', 0.9); cue(h, 'snow_splat', i === 0 ? 1.2 : 0.9); });
cue(11.45, 'jump', 0.5, 1.4); cue(11.85, 'squeak', 0.5, 1.2); cue(12.4, 'laugh_hits', 0.6); cue(13.3, 'shake', 0.8); cue(13.85, 'angry', 0.6); cue(13.9, 'steam', 0.6);
for (let t = 15.1; t < 16.4; t += 0.26) cue(t, 'crunch', 0.5, 0.9 + hash(t) * 0.2);
cue(16.6, 'thud', 0.6, 1.3); cue(16.9, 'jump', 0.5, 1.2); cue(17.2, 'jump', 0.6, 1.4); cue(17.6, 'crunch', 0.5); cue(17.75, 'sigh', 0.5);
cue(18.25, 'slide_up', 0.7); cue(18.75, 'boing_big', 1); cue(18.82, 'whoosh_big', 0.8); cue(BOOM, 'boom', 1.2); cue(BOOM + 0.1, 'snow_splat', 1);
cue(19.9, 'thud', 0.8); cue(20.0, 'dizzy', 0.5); cue(20.2, 'pop', 0.5); cue(19.6, 'cheer_chime', 0.7);
cue(21.0, 'angry', 0.9); cue(21.1, 'steam', 0.9); cue(21.6, 'sizzle', 0.7); cue(22.35, 'stomp', 0.8); cue(22.65, 'stomp', 0.8);
cue(23.0, 'magic_rise', 0.9); cue(24.2, 'thud', 1, 0.6); for (let t = 24.6; t < 25.5; t += 0.09) cue(t, 'click', 0.35, 0.9 + hash(t) * 0.2); cue(24.7, 'creak', 0.6);
cue(26.3, 'click', 0.8); cue(26.32, 'catapult', 1, 0.7); cue(26.45, 'slide_up', 0.8, 0.8); cue(27.4, 'bomb_whistle', 0.8, 1.3); cue(27.45, 'gasp', 0.8, 0.9); cue(27.6, 'scramble', 0.8);
cue(28.2, 'boom', 1.2, 0.8); cue(28.3, 'mmph', 0.6); cue(28.7, 'mmph', 0.5, 1.2); cue(29.0, 'laugh_hits', 0.7);
cue(30.2, 'ding', 0.7); cue(30.8, 'jump', 0.6); cue(31.3, 'crunch', 0.6); for (let t = 31.5; t < 34.4; t += 0.32) { cue(t, 'crunch', 0.4, 1 + hash(t) * 0.2); } [31.9, 32.9, 33.8].forEach(t => cue(t, 'mmph', 0.45, 0.9 + hash(t) * 0.3));
cue(34.4, 'jump', 0.5); cue(34.8, 'crunch', 0.5); cue(35.3, 'whoosh', 0.7); cue(35.9, 'thud', 1, 0.8); cue(35.95, 'mmph', 0.6, 0.8);
cue(36.65, 'squish', 0.6, 1.3); cue(37.0, 'jump', 0.6, 1.2); cue(37.35, 'squish', 0.9); cue(37.4, 'mmph', 0.7, 1.4); cue(38.0, 'ting', 0.6, 0.7); cue(38.05, 'gasp', 0.5, 1.3);
cue(38.65, 'pop', 0.5); cue(38.8, 'jump', 0.6, 1.1); cue(39.1, 'squish', 0.7, 1.2); cue(39.5, 'aww', 0.7);
cue(42.2, 'steam', 0.5); cue(42.8, 'droop', 0.7); cue(43.6, 'twinkle', 0.4); cue(44.2, 'button', 0.9);
const MUSIC = [
  { t0: 0.0, t1: 1.05, style: 'sweet' }, { t0: 1.9, t1: 4.6, style: 'w_sneaky' }, { t0: 5.6, t1: 7.9, style: 'sneaky' }, { t0: 8.2, t1: 12.35, style: 'w_chase' },
  { t0: 13.9, t1: 18.2, style: 'w_chase' }, { t0: 19.6, t1: 21.0, style: 'w_happy' }, { t0: 21.0, t1: 23.0, style: 'tension' }, { t0: 23.0, t1: 26.3, style: 'frantic' },
  { t0: 28.9, t1: 30.2, style: 'sneaky' }, { t0: 30.8, t1: 35.9, style: 'w_chase' }, { t0: 36.0, t1: 44.2, style: 'w_happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- render -------------------------------------
function grimHeadFn(t) {
  return (r) => {
    snowBall(0, 0, r, 0.6 + Math.sin(t * 3) * 0.02);
    // horn tips poking out of the snow
    for (const sg of [-1, 1]) { X.save(); X.rotate(sg * 0.5); poly([-14, -r + 8, 0, -r - 26, 14, -r + 8], '#3a0a12', 5); X.restore(); }
    const open = seg(t, 38.0, 38.15) * (t > 38 ? 1 - (((t - 38) % 3.3) < 0.12 ? 1 : 0) : 0);
    if (open > 0) {
      const lx = t < 42.6 ? kf(t, [[38.2, 0], [38.6, 0.6], [41.5, 0.6], [42.0, 0.2]]) : 0, ly = t < 42.6 ? 0.3 : 0;
      const lid = t > 43.8 ? 0.45 * seg(t, 43.8, 44.0) : 0.15;
      for (const sx of [-1, 1]) {
        X.save(); X.shadowColor = 'rgba(255,40,40,.9)'; X.shadowBlur = 18; ell(sx * 30, -12, 16, 18 * open, '#2a0208', 4); X.restore();
        ell(sx * 30 + lx * 5, -10 + ly * 5, 9, 10 * open, '#ff3a3a', 0); ell(sx * 30 + lx * 5 - 3, -14 + ly * 5, 3, 3, '#fff', 0);
        X.fillStyle = '#e8f1fa'; X.fillRect(sx * 30 - 18, -32, 36, 20 * lid + 2);
        line(sx * 30 - 18 * sx, -34 + lid * 10, sx * 30 + 16 * sx, -28 + lid * 14, '#1a0408', 7);
      }
    }
    if (t > 42.2 && t < 43.6) for (let i = 0; i < 3; i++) { const k = ((t - 42.2) * 1.2 + i / 3) % 1; puff(Math.sin(i * 2) * 20, -r - 20 - k * 90, 18 + k * 18, 0.8 * (1 - k), '#ffffff'); }
  };
}
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  winterSky(c); snowfall(t, c, 0);
  applyCam(c, t);
  winterBack(t, c);
  roofSnow(t);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  // persistent ground decals
  if (t > 4.6) withAlpha(0.95, () => splat(600, LANE - 4, 0.45, 0.1, 4));
  if (t > 11.6) splat(365, LANE - 4, 0.6, 0.2, 6);
  if (t > 8.25) withAlpha(0.6, () => { X.beginPath(); X.moveTo(450, LANE + 2); X.lineTo(lerp(450, 545, E.sm(seg(t, 8.2, 10))), LANE + 2); X.strokeStyle = 'rgba(140,170,210,.5)'; X.lineWidth = 16; X.stroke(); });
  if (t > 21.4) puddle(800, LANE + 4, 130 * E.o(seg(t, 21.4, 22.9)), t);
  // seesaw (behind lane)
  seesaw(SEE.px, SEE.py, seeTheta(t));
  // catapult & giant ball
  const gs = giantState(t);
  if (t >= 9.6) {
    const th = catTheta(t), loaded = SHOTS.some(([r]) => t >= r - 0.6 && t < r) || (t >= 10.2 && t < 10.7);
    catapult(catX(t), CAT.gy, th, { t, tremble: t > 24.6 && t < 26.3 ? 1 : 0, ball: loaded ? (x, y) => snowBall(x, y, 34, 0) : null, ballR: 34 });
  }
  // shadows
  for (const s of [p, g]) if (!s.hidden && s.y > LANE - 400 && !(s === p && t >= 31.3 && t < 34.4) && !(s === p && t >= 17.6 && t < 18.25)) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.22);
  if (gs) shadow(gs.x, LANE + 4, LANE - gs.y - gs.r, gs.r * 1.6, 0.25);
  // snowman (left)
  const headSnow = t < 1.05 ? { r: 58 } : t >= 35.9 ? { r: 100, fn: grimHeadFn(t), sq: t < 36.5 ? 0.08 * Math.exp(-(t - 35.9) * 7) * Math.cos((t - 35.9) * 30) + (t > 37.35 && t < 37.9 ? 0.06 * Math.sin((t - 37.35) * 40) * (1 - seg(t, 37.35, 37.9)) : 0) : (t > 37.35 && t < 37.9 ? 0.06 * Math.sin((t - 37.35) * 40) * (1 - seg(t, 37.35, 37.9)) : 0) } : null;
  snowman(SMX, LANE, t, { head: headSnow, decal: t > 12.0 ? 1 : 0, wob: t > 35.9 && t < 36.6 ? 6 : 1 });
  // carrot
  const cs = carrotState(t);
  if (!cs.hand) carrot(cs.x, cs.y, cs.ang, 0.9);
  if (t > 43.6) withAlpha(seg(t, 43.6, 43.8), () => { const tx = cs.x + Math.cos(cs.ang) * 74, ty = cs.y + Math.sin(cs.ang) * 74; star(tx, ty - 10, 10, '#ffffff', 3, 0.3, 6, 0.5); });
  // flag on the ground / wall / snowman
  const fs = flagState(t);
  // Grim (behind wall) then wall
  const grimDecor = (s) => {
    const holds = [];
    if (s.holdBall) holds.push(hp => snowBall(hp[1][0], hp[1][1] - 26, 22, t * 3));
    if (s.remote) holds.push(hp => remote(hp[1][0], hp[1][1], 0.9, SHOTS.some(([r]) => t >= r - 0.08 && t < r + 0.08) || (t >= 26.25 && t < 26.4) ? 1 : 0));
    s.hold = holds.length ? hp => holds.forEach(f => f(hp)) : null;
    if (fs && fs.onGrim) s.front = (R) => { X.save(); X.rotate(0.15); flag(0, -R * 0.85, 0.55, 0, t); X.restore(); };
  };
  grimDecor(g);
  if (t < BOOM) { if (fs && !fs.onGrim) flag(fs.x, fs.y, fs.s, fs.rot, t); drawChar('grim', t, g); fortWall(WALL_X, LANE, 4, t, ROW_T); }
  // rubble chunks
  if (t >= BOOM && t < 24.0) for (const [i, rb] of RUB.entries()) {
    let x, y, r = rb.r;
    if (t < BOOM + 0.8) { const a = arc(t, BOOM, BOOM + 0.8, rb.x0, rb.y0, rb.x1, rb.y1, 250 + i * 20); x = a.x; y = a.y; }
    else if (t < 23.0) { x = rb.x1; y = rb.y1; }
    else { const k = E.i2(seg(t, 23.0 + i * 0.04, 23.9)); const gp = [984 + Math.cos(i) * 60, 1098 + Math.sin(i * 1.7) * 60]; x = lerp(rb.x1, gp[0], k); y = lerp(rb.y1, gp[1], k) - Math.sin(k * Math.PI) * 220; r *= 1 - 0.3 * k; }
    snowBall(x, y, r, rb.spin * (t - BOOM));
  }
  if (t >= BOOM && t < 28.2) { if (fs && !fs.onGrim && !fs.hand) flag(fs.x, fs.y, fs.s, fs.rot, t); if (!g.hidden && t < 24.0) drawChar('grim', t, g); }
  // flying barrage
  for (const a of shotPos(t)) snowBall(a.x, a.y, 22, t * 12);
  const bf = ballFly(t); if (bf) snowBall(bf.x, bf.y, bf.r, bf.rot);
  if (t >= 0.72 && t < 1.05) { const a = arc(t, 0.72, 1.05, 790, 1290, SMX + 10, headY(58), 120); snowBall(a.x, a.y, 24, t * 12); }
  // rolling balls (in front of Pip when pushing)
  if (t >= 8.2 && t < 10.95) { const bl = ball1(t); snowBall(bl.x, LANE - bl.r, bl.r, -(bl.x - 450) / Math.max(30, bl.r) * -1); }
  if (t >= 15.0 && t < 18.82) { let x, y, r = 80; if (t < 16.4) { const bl = ball2(t); x = bl.x; r = bl.r; y = LANE - r; } else if (t < 16.9) { const a = arc(t, 16.4, 16.9, 560, LANE - 80, 610, 1313, 80); x = a.x; y = a.y; } else { const th = seeTheta(t); x = 610; y = 1313 + (th - 0.15) * 140; } snowBall(x, y, r, (x - 420) / Math.max(30, r)); }
  // giant ball (with Grim inside after 28.2)
  if (gs) {
    X.save(); X.translate(gs.x, gs.y); X.scale(1 + (gs.sq || 0), 1 - (gs.sq || 0)); X.translate(-gs.x, -gs.y);
    snowBall(gs.x, gs.y, gs.r, gs.rot, { grim: t > 28.2 ? (r) => { X.save(); X.rotate(gs.rot); for (const sg of [-1, 1]) { X.save(); X.rotate(sg * 0.45); poly([-12, -r + 6, 0, -r - 24, 12, -r + 6], '#3a0a12', 5); X.restore(); } X.restore(); } : null });
    X.restore();
    if (t >= 24.0 && !g.hidden) drawChar('grim', t, g);
    if (t > 28.2 && t < 29.3) for (const sg of [-1, 1]) ell(700 + 60 + sg * 30, LANE - 10 + Math.sin(t * 40 + sg) * 6, 26, 14, '#2a070c', 6, 0.2 * sg);
  }
  if (t >= 28.2 && fs && !fs.hand && !fs.onGrim && t < 39.1) flag(fs.x, fs.y, fs.s, fs.rot, t);
  // pip + held carrot / flag
  const pipHolds = [];
  if (cs.hand) pipHolds.push(hp => carrot(hp[0][0] - 72, hp[0][1], 0, 0.9));
  if (fs && fs.hand) pipHolds.push(hp => flag(hp[1][0], hp[1][1] + 40, 0.6, 0, t));
  p.hold = pipHolds.length ? hp => pipHolds.forEach(f => f(hp)) : null;
  drawChar('pip', t, p);
  if (fs && fs.hand === undefined && t >= 39.1) flag(fs.x, fs.y, fs.s, fs.rot, t);
  // ---- FX ----
  snowBurst(SMX, headY(58), 1.05, t, 22, 900, 11, 1.2); impactBurst(SMX, headY(58), 1.05, t, 120, '#ffffff');
  for (const [i, [r, tg, h]] of SHOTS.entries()) { snowBurst(tg[0], tg[1], h, t, 12, 600, 20 + i, 0.9); impactBurst(tg[0], tg[1], h, t, 80, '#ffffff', 0.22); }
  if (t > 10.95) snowBurst(545, 1375, 10.95, t, 26, 900, 33, 1.4, 1.1);
  snowBurst(380, 1380, 13.3, t, 26, 800, 44, 1.0, 0.9);
  sparkles(SMX + 40, headY(58), 0.3, t, 7, 140, 0.8);
  dust(SEE.px - 180, 1370, 18.75, t, 5, 60);
  snowBurst(720, 1300, BOOM, t, 40, 1500, 55, 1.6, 1.4); impactBurst(720, 1300, BOOM, t, 320, '#ffffff', 0.35); impactRing(720, 1300, BOOM, t, 500);
  if (t > BOOM && t < BOOM + 1.6) withAlpha(1 - seg(t, BOOM, BOOM + 1.6), () => { for (let i = 0; i < 7; i++) puff(720 + Math.cos(i) * 200 * seg(t, BOOM, BOOM + 0.6), 1300 + Math.sin(i * 1.3) * 120, 140, 0.8, '#ffffff'); });
  if (t > 23.0 && t < 24.2) sparkles(984, 1098, 23.0, t, 10, 220, 1.2, '#ffffff');
  snowBurst(700, LANE - 20, 28.2, t, 40, 1300, 66, 1.5, 1.3); impactRing(700, LANE - 60, 28.2, t, 460);
  if (t > 28.2 && t < 29.6) withAlpha(1 - seg(t, 28.2, 29.6), () => { for (let i = 0; i < 8; i++) puff(700 + (i - 3.5) * 70 * (1 + seg(t, 28.2, 29) * 1.5), LANE - 10, 90, 0.9, '#ffffff'); });
  if (t > 31.4 && t < 34.4) for (let k = 0; k < 6; k++) { const t0 = 31.4 + k * 0.5; snowBurst(giantState(t0).x + 60, LANE - 20, t0, t, 6, 400, 70 + k, 0.8, 0.8); }
  if (t > 30.2 && t < 31.0) sparkles(380, 1180, 30.2, t, 6, 110, 0.7, '#ffe14a');
  snowBurst(SMX, headY(100) + 60, 35.9, t, 18, 700, 77, 1, 0.9);
  sparkles(SMX + 95, headY(100), 37.35, t, 6, 100, 0.7);
  hearts(380, 1300, 39.8, t, 5, 1.8);
  // Grim rage steam halo on puddle
  if (t > 21.5 && t < 23.0) for (let i = 0; i < 4; i++) { const k = ((t - 21.5) * 1.3 + i / 4) % 1; puff(800 + (i - 1.5) * 60, LANE - k * 120, 30 + k * 30, 0.6 * (1 - k), '#ffffff'); }
  snowfall(t, c, 1);
  winterFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  snowfall(t, c, 2);
  if (t > 1.05 && t < 1.35) focusLines(t, 1 - seg(t, 1.2, 1.35));
  if (t > 27.45 && t < 27.9) focusLines(t, 0.8);
  if (t > 37.9 && t < 38.2) focusLines(t, 0.6);
  grade(t, 0);
  flash(t > BOOM && t < BOOM + 0.12 ? 0.6 : 0); flash(t > 28.2 && t < 28.32 ? 0.5 : 0);
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
