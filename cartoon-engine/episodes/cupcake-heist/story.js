'use strict';
// ===========================================================================
//  EPISODE: "THE CUPCAKE HEIST"  — Pip (golden) vs Grim (dark)  — 45.5 s
//  0–2s hook: cupcake snatched by a fishing hook  |  2–8 conflict & kitchen escape
//  8–20 chase: banana slip → trampoline → sky → cannonball  |  20–35 twist: geyser,
//  slow-mo, bin, catch, deflating-ring rocket, crash  |  35–45 split cupcake, sharing,
//  final reversal: the hook strikes again → wink → iris out.
// ===========================================================================
const T_END = 45.5;
window.T_TOTAL = T_END;
const PR = SPEC.pip.R, GR = SPEC.grim.R, ROD_L = 460, LANE = GAR.lane, WATER = GAR.pool.water;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const lp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const rot2 = (x, y, r) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
const shakeHands = (h, t, a = 0.05) => h.map(([x, y], i) => [x + Math.sin(t * 40 + i) * a, y + Math.cos(t * 37 + i * 2) * a]);
// world position of a point given in R-units relative to a base state's centre
function localW(b, R, lx, ly) { const [dx, dy] = rot2(lx * R, ly * R, b.rot || 0); return [b.x + dx, b.y - R + dy]; }

// ------------------------------ hop segments ---------------------------------
const PH1 = { t0: 6.85, t1: 7.75, x0: 900, x1: 1990, n: 3, h: 90, y0: 1560, y1: 1560 };
const PH2 = { t0: 7.95, t1: 11.0, x0: 60, x1: 1100, n: 6, h: 95, y0: LANE, y1: LANE };
const PH3 = { t0: 11.0, t1: 11.9, x0: 1100, x1: 1500, n: 2, h: 85, y0: LANE, y1: LANE };
const PH4 = { t0: 33.65, t1: 34.4, x0: 5250, x1: 5330, n: 2, h: 45, y0: LANE, y1: LANE };
const GH1 = { t0: 6.05, t1: 7.25, x0: 1720, x1: 1990, n: 3, h: 90, y0: 1560, y1: 1560 };
const GH2 = { t0: 7.95, t1: 11.0, x0: 380, x1: 1650, n: 6, h: 110, y0: LANE, y1: LANE };
const GH3 = { t0: 11.0, t1: 13.0, x0: 1650, x1: 3250, n: 4, h: 120, y0: LANE, y1: LANE };
const GH4 = { t0: 33.75, t1: 34.4, x0: 5600, x1: 5640, n: 1, h: 50, y0: LANE, y1: LANE };
const PIP_END = 5330, GRIM_END = 5640, MID = 5487;

// ------------------------------ duck ring ------------------------------------
function ringState(t) {
  const bob = Math.sin(t * 2.2) * 5;
  if (t < 19.45) { const dip = t > 13.6 ? 18 * Math.exp(-(t - 13.6) * 4) * Math.cos((t - 13.6) * 14) : 0; return { x: 3950, y: WATER + bob + dip, def: 0, rot: 0, vis: true }; }
  if (t < 20.2) { const a = arc(t, 19.45, 20.2, 3950, WATER, 3800, 820, 300); return { x: a.x, y: a.y, def: 0, rot: (t - 19.45) * 5, vis: true }; }
  if (t < 21.0) { const k = seg(t, 20.2, 21.0); return { x: lerp(3800, 3950, k), y: lerp(820, WATER, E.i2(k)), def: 0, rot: 3.75 + k * (TAU - 3.75), vis: true }; }
  if (t < 29.6) { const dip = t > 21.45 ? 16 * Math.exp(-(t - 21.45) * 4) * Math.cos((t - 21.45) * 14) : 0; return { x: 3950, y: WATER + bob + dip, def: 0, rot: 0, vis: true }; }
  if (t < 32.4) { const u = t - 29.7; const k = seg(t, 29.6, 32.4); return { x: 3950 + 420 * Math.sin(Math.max(0, u) * 2.6) * (1 - 0.15 * Math.max(0, u)), y: WATER + 30 * Math.sin(Math.max(0, u) * 3.7), def: E.o(k) * 0.8, rot: Math.sin(t * 9) * 0.22, vis: true }; }
  const r32 = ringState(32.3999);
  if (t < 33.2) { const a = arc(t, 32.4, 33.2, r32.x, r32.y, 4790, 1300, 300); return { x: a.x, y: a.y, def: 0.85, rot: -0.3 + seg(t, 32.4, 33.2) * 0.3, vis: true }; }
  if (t < 34.2) { const a = arc(t, 33.2, 34.2, 4790, 1300, 6300, 500, 400); return { x: a.x, y: a.y, def: 0.9, rot: (t - 33.2) * 9, vis: true }; }
  return { vis: false, x: 0, y: 0, def: 1, rot: 0 };
}

// ------------------------------ PIP ------------------------------------------
function pipBase(t) {
  const R = PR;
  // ===== kitchen =====
  if (t < 7.95) {
    let b = { x: 480, y: KIT.counterTop, hands: null, look: [1435, 410] };
    if (t < 0.35) { b.hands = [[-1.12, 0.32], kf(t, [[0, [1.5, -1.75]], [0.35, [1.62, -1.0], 'o']])]; b.look = [640, 1010]; }
    else if (t < 0.6) { b.hands = [[-1.12, 0.32], kf(t, [[0.35, [1.62, -1.0]], [0.6, [1.12, 0.32], 'back']])]; b.look = [640, 1040]; }
    else if (t < 1.3) { const k = E.back(seg(t, 0.6, 0.78)); b.hands = [lp([-1.12, 0.32], [-0.32, 0.55], k), lp([1.12, 0.32], [0.32, 0.55], k)]; b.sx = 1 + 0.045 * Math.sin(t * 15); b.sy = 2 - b.sx; b.rot = Math.sin(t * 7.5) * 0.06; b.look = [640, 1040]; }
    else if (t < 4.2) {
      const a = arc(t, 1.3, 1.55, 480, KIT.counterTop, 480, KIT.counterTop, 55); b.y = a.y; b.air = t < 1.55;
      b.hands = t < 2.4 ? shakeHands([[-0.88, -0.12], [0.88, -0.12]], t, 0.03) : [[-1.12, 0.32], [1.12, 0.32]];
      b.look = t < 2.6 ? (() => { const c = cupWorld(t); return [c.x, c.y - 80]; })() : [1336, 400];
      b.faceX = t > 1.6 ? 0.25 : 0; b.faceY = t > 1.6 && t < 2.7 ? -0.4 : 0;
    } else if (t < 6.4) {
      let y = KIT.counterTop, air = false;
      for (const [s0, s1] of [[4.55, 4.8], [4.95, 5.2]]) if (t >= s0 && t < s1) { y = arc(t, s0, s1, 480, y, 480, y, 42).y; air = true; }
      b.y = y; b.air = air; b.faceX = 0.3; b.faceY = -0.25;
      b.hands = shakeHands([[-1.1, -0.05], [1.1, -0.05]], t, 0.04);
      b.red = seg(t, 4.2, 4.55); b.steam = seg(t, 4.25, 4.5);
      if (t > 4.35 && t < 4.55) { b.sy = 0.86; b.sx = 1.1; }
      if (t > 6.05) { const k = E.o(seg(t, 6.05, 6.35)); b.sy = 1 - 0.26 * k; b.sx = 1 + 0.16 * k; b.hands = [[-1.2, 0.6], [1.2, 0.6]]; }
      const g = grimBase(t); b.look = [g.x, g.y - GR];
    } else if (t < 6.85) { const a = arc(t, 6.4, 6.85, 480, KIT.counterTop, 900, 1560, 150); b.x = a.x; b.y = a.y; b.air = true; b.faceX = 0.5; b.red = 1; b.hands = [[-1.2, 0.5], [1.2, -0.5]]; b.look = [2000, 1300]; }
    else if (t < 7.75) { const h = hops(t, PH1); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = 0.12; b.faceX = 0.55; b.red = 1 - seg(t, 7.2, 7.7) * 0.5; b.hands = [[-1.25, 0.1 + Math.sin(t * 20) * 0.3], [1.25, 0.1 - Math.sin(t * 20) * 0.3]]; b.look = [2300, 1300]; }
    else b.hidden = true;
    if (t >= 4.2 && t < 6.4) b.steam = b.steam || 1;
    return b;
  }
  // ===== garden =====
  let b = { x: 0, y: LANE, look: null };
  if (t < 11.0) { const h = hops(t, PH2); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = 0.12; b.faceX = 0.55; b.hands = [[-1.25, 0.1 + Math.sin(t * 18) * 0.3], [1.25, 0.1 - Math.sin(t * 18) * 0.3]]; const g = grimBase(t); b.look = [g.x, g.y - 90]; b.red = 0.45 - seg(t, 8, 9.5) * 0.45; }
  else if (t < 11.9) { const h = hops(t, PH3); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = 0.12; b.faceX = 0.55; b.hands = [[-1.25, 0.1 + Math.sin(t * 18) * 0.3], [1.25, 0.1 - Math.sin(t * 18) * 0.3]]; b.look = t < 11.4 ? [1500, 1600] : [2000, 1400]; }
  else if (t < 12.1) { const k = seg(t, 11.9, 12.1); b.x = lerp(1500, 1540, k); b.y = LANE - 30 * E.o(k); b.rot = lerp(0.1, -1.2, E.o(k)); b.feet = [[0.2, 0.95], [0.75, 0.75]]; b.hands = [[-1.4, -0.6], [1.2, -0.9]]; b.air = true; b.noStretch = true; }
  else if (t < 13.3) { const a = arc(t, 12.1, 13.3, 1540, LANE - 30, GAR.tramp, 1400, 560); b.x = a.x; b.y = a.y; b.air = true; b.rot = -1.2 + a.k * (2 * TAU + 1.2); b.hands = shakeHands([[-1.3, -0.5], [1.3, -0.5]], t); }
  else if (t < 13.45) { const k = seg(t, 13.3, 13.45); b.x = GAR.tramp; b.y = 1400 + 60 * E.o(k); b.sy = 1 - 0.38 * E.o(k); b.sx = 1 + 0.3 * E.o(k); b.hands = [[-1.3, 0.2], [1.3, 0.2]]; }
  else if (t < 15.0) { const k = seg(t, 13.45, 15.0); b.x = lerp(GAR.tramp, 3950, E.o2(k)); b.y = lerp(1460, -2300, E.o(k)); b.air = true; b.rot = Math.sin(t * 9) * 0.25 * (1 - k); b.hands = shakeHands([[-1.3, -0.6], [1.3, -0.6]], t); }
  else if (t < 16.2) { b.x = 3950; b.y = -2300 + Math.sin((t - 15) * 4) * 12; b.air = true; b.noStretch = true; b.look = [3950, 1600]; b.faceY = 0.45; { const k = E.back(seg(t, 15.9, 16.1)); b.hands = [lp([-1.25, -0.3], [-0.7, 0.55], k), lp([1.25, -0.3], [0.7, 0.55], k)]; } if (t > 15.9) b.feet = [[-0.25, 0.72], [0.25, 0.72]]; }
  else if (t < 19.4) { b.x = 3950; b.y = t < 18.6 ? kf(t, [[16.2, -2300], [18.6, -700, 'i2']]) : kf(t, [[18.6, -700], [19.4, WATER + 10, 'lin']]); b.air = true; b.look = [3950, 1700]; b.faceY = 0.45; b.hands = [[-0.7, 0.55], [0.7, 0.55]]; b.feet = [[-0.25, 0.72], [0.25, 0.72]]; b.rot = Math.sin(t * 3) * 0.1; }
  else if (t < 21.2) { b.x = 3950; b.y = kf(t, [[19.4, WATER + 10], [19.8, 1900, 'o'], [21.2, 1800]]); b.under = true; b.hands = [[-1.2, -0.4], [1.2, -0.4]]; }
  else if (t < 33.2) {
    const r = ringState(t), sit = r.y + 0.55 * R;
    b.x = r.x; b.y = t < 21.45 ? kf(t, [[21.2, 1800], [21.45, sit, 'back']]) : sit; b.rot = r.rot * 0.8; b.wet = clamp(1 - (t - 22) / 3);
    if (t < 24.0) { b.hands = [[-1.1, 0.25], [1.1, 0.25]]; b.look = [4300, 600]; }
    else if (t < 25.2) { b.hands = [[-0.9, -0.75], [0.9, -0.75]]; const c = cupWorld(t); b.look = [c.x, c.y - 80]; b.faceY = -0.3; }
    else { b.hands = [[-1.58, 0.5], [-0.72, 0.5]]; b.rot = (b.rot || 0) + (t < 29.6 ? -0.12 + Math.sin(t * 5) * 0.05 : 0); b.look = t < 29.6 ? [4200, 1500] : [4850, 1250]; if (t > 28.9 && t < 29.6) b.rot -= 0.12; if (t >= 29.6) b.hands = shakeHands([[-1.58, 0.5], [-0.72, 0.5]], t, 0.04); }
  }
  else if (t < 33.65) { const a = arc(t, 33.2, 33.65, 4790, 1355, 5250, LANE, 120); b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * 2 * E.o(seg(t, 33.2, 34.4)); b.hands = [[-1.3, -0.5], [1.3, -0.5]]; }
  else if (t < 34.4) { const h = hops(t, PH4); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = TAU * 2 * E.o(seg(t, 33.2, 34.4)); }
  else {
    b.x = PIP_END; b.faceX = 0.35;
    if (t < 36.0) { b.dizzy = 1; b.rot = Math.sin(t * 5) * 0.08; b.look = [PIP_END + 100 * Math.cos(t * 6), 1400 + 60 * Math.sin(t * 6)]; }
    else if (t < 36.4) b.look = [MID, 1560];
    else if (t < 37.0) b.look = [MID, 1600];
    else if (t < 38.2) { b.look = [GRIM_END, 1510]; if (t > 37.85 && t < 38.1) b.sy = 1 + 0.05 * Math.sin((t - 37.85) * 25); }
    if (t >= 38.2 && t < 39.2) {
      b.look = [lerp(5445, 5530, seg(t, 38.45, 38.75)), 1470];
      const h1 = kf(t, [[38.2, [1.12, 0.32]], [38.45, [1.2, -0.37]], [38.75, [2.1, -0.37]], [39.0, [1.12, 0.32]]]);
      b.hands = [[-1.12, 0.32], h1];
      if (t >= 38.45 && t < 38.75) b.holdCherry = true;
    }
    if (t >= 39.0) {
      b.hands = t < 39.2 ? [[-1.12, 0.32], kf(t, [[39.0, [1.12, 0.32]], [39.2, [1.2, 0.6]]])] : [[0.45, 0.45], [1.4, 0.45]];
      if (t >= 39.2 && t < 43.5) b.rot = Math.sin(t * 3) * 0.05 + 0.06;
      if (t >= 43.7) { b.hands = shakeHands([[0.2, 0.1], [1.1, 0.1]], t, 0.02); b.look = t < 44.2 ? [5440, 1560] : [GRIM_END, 1450]; }
    }
  }
  return b;
}
const PIP_EXPR = [[0, 'happy'], [0.6, 'joy'], [1.25, 'shock'], [2.4, 'confused'], [4.2, 'angry'], [7.95, 'angry'], [9.6, 'determined'], [11.92, 'shock'], [12.2, 'scared'], [15.0, 'shock'], [15.45, 'excited'], [15.95, 'determined'], [19.4, 'scared'], [21.35, 'joy'], [22.2, 'happy'], [24.0, 'excited'], [25.25, 'joy'], [28.95, 'bite'], [29.6, 'shock'], [30.0, 'scared'], [34.4, 'confused'], [36.05, 'shock'], [36.5, 'confused'], [37.0, 'angry'], [37.85, 'sad'], [38.1, 'happy'], [39.3, 'chew'], [43.7, 'shock'], [44.3, 'sad']];
const PIP_IMP = [[1.55, 0.3], [4.8, 0.35], [5.2, 0.35], [6.85, 0.4], ...hopLandings(PH1), ...hopLandings(PH2), ...hopLandings(PH3), [13.3, 0.45], [21.45, 0.25], [25.2, 0.22], [33.65, 0.45], ...hopLandings(PH4, 0.3), [37.95, 0.12]];

// ------------------------------ GRIM -----------------------------------------
function grimBase(t) {
  const R = GR;
  if (t < 7.95) {
    let b = { x: 1435, y: KIT.fridge.top, faceX: -0.3, look: [480, 1060] };
    if (t < 2.6) {
      b.hands = [[-1.0, 0.1], [-0.5, 0.4]];
      b.rot = kf(t, [[1.12, 0], [1.22, 0.2, 'o'], [1.7, 0.06], [2.6, 0]]);
      if (t > 1.5) b.hands[1] = [-0.5 + 0.13 * Math.cos(t * 26), 0.4 + 0.13 * Math.sin(t * 26)];
      b.look = t < 1.15 ? [700, 1100] : (() => { const c = cupWorld(t); return [c.x, c.y - 80]; })();
      b.rodHand = true;
    } else if (t < 5.3) {
      b.hands = [[-1.1, 0.2], [1.12, 0.32]];
      if (t > 2.6 && t < 2.9) b.hands[1] = kf(t, [[2.6, [0.9, -0.2]], [2.9, [1.12, 0.32]]]);
      if (t >= 3.2 && t < 3.95) b.hands[0] = kf(t, [[3.2, [-1.1, 0.2]], [3.4, [-0.62, 0.0]], [3.75, [-0.62, 0.0]], [3.95, [-1.1, 0.2]]]);
      if (t > 3.8 && t < 4.25) b.browLift = Math.sin((t - 3.8) * 32) * 0.07;
      b.look = t < 3.2 ? [1250, 440] : [480, 1060];
      b.faceX = t < 3.2 ? -0.15 : -0.3;
      if (t > 2.6 && t < 2.85) b.rodHand = 'up';
    } else if (t < 5.5) { const k = E.o(seg(t, 5.3, 5.5)); b.sy = 1 - 0.25 * k; b.sx = 1 + 0.15 * k; b.hands = [[-1.2, 0.5], [0.95, -0.85]]; }
    else if (t < 6.05) { const a = arc(t, 5.5, 6.05, 1435, KIT.fridge.top, 1720, 1560, 120); b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * E.io(a.k); b.hands = [[-1.2, 0.2], [0.95, -0.85]]; b.faceX = 0.3; }
    else if (t < 7.25) { const h = hops(t, GH1); b.x = h.x; b.y = h.y; b.air = h.air; b.faceX = t > 6.3 && t < 6.85 ? -0.5 : 0.5; b.rot = 0.1; b.hands = [[-1.1, 0.3 + Math.sin(t * 20) * 0.25], [0.95, -0.85]]; b.look = [480, 1000]; }
    else if (t < 7.5) { const k = E.sm(seg(t, 7.25, 7.5)); b.x = 1990; b.y = lerp(1560, 1505, k); b.scale = 1 - 0.4 * k; b.faceX = 0.6; b.hands = [[-1.1, 0.3], [0.95, -0.85]]; }
    else b.hidden = true;
    return b;
  }
  let b = { x: 0, y: LANE, faceX: 0.45, look: null };
  if (t < 11.0) {
    const h = hops(t, GH2); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = 0.1; b.hands = [[-1.1, 0.3 + Math.sin(t * 20) * 0.25], [0.95, -0.85]];
    if (t > 9.0 && t < 9.6) { b.faceX = -0.5; const p = hops(t, PH2); b.look = [p.x, p.y - 90]; }
    if (t > 10.55) { b.hands[0] = kf(t, [[10.55, [-1.1, 0.3]], [10.8, [-0.6, -0.6]], [10.95, [-1.5, 0.1], 'o']]); b.faceX = kf(t, [[10.55, 0.45], [10.8, -0.5], [11.0, 0.45]]); }
  }
  else if (t < 13.0) { const h = hops(t, GH3); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = 0.1; b.hands = [[-1.1, 0.3 + Math.sin(t * 20) * 0.25], [0.95, -0.85]]; }
  else if (t < 13.6) { const r = ringState(13.6); const a = arc(t, 13.0, 13.6, 3250, LANE, 3950, r.y + 0.6 * R, 220); b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * E.io(a.k); b.hands = [[-1.2, -0.2], [0.95, -0.85]]; }
  else if (t < 19.45) {
    const r = ringState(t); b.x = r.x; b.y = r.y + 0.6 * R; b.faceX = 0.1;
    b.shades = t >= 14.0 ? (t < 18.1 ? 0 : E.o(seg(t, 18.1, 18.3)) * 0.32) : null;
    if (t < 17.0) { b.rot = -0.2; b.hands = [[-1.05, -0.05], [0.55, -0.95]]; b.closedEyes = false; }
    else if (t < 18.0) { b.rot = -0.2 + seg(t, 17, 17.8) * 0.1; b.hands = [kf(t, [[17.0, [-1.05, -0.05]], [17.8, [-0.55, 0.05]]]), [0.55, -0.95]]; }
    else if (t < 18.4) { b.rot = -0.1; b.hands = [[-0.55, 0.05], [0.55, -0.95]]; b.look = [3950, -400]; b.faceY = -0.35; }
    else { b.rot = 0; b.hands = shakeHands([[-1.25, -0.9], [1.25, -0.9]], t, 0.12); b.look = [3950, -400]; b.faceY = -0.35; }
  }
  else if (t < 20.6) { b.x = lerp(3950, 4150, seg(t, 19.45, 20.6)); b.y = kf(t, [[19.45, WATER + 0.6 * R], [20.6, -250, 'o']]); b.air = true; b.rot = kf(t, [[19.45, 0], [20.6, 0.6, 'o']]); b.hands = shakeHands([[-1.3, -0.7], [1.3, -0.7]], t, 0.1); b.shades = null; b.shadesFly = true; }
  else if (t < 22.6) { const k = seg(t, 20.6, 22.6); b.x = lerp(4150, 4330, E.sm(k)); b.y = lerp(-250, -330, E.sm(k)); b.air = true; b.noStretch = true; b.rot = lerp(0.6, 0.75, k); b.hands = [[-0.9, 0.5], kf(t, [[20.6, [1.0, -0.6]], [22.0, [1.35, -1.4]]])]; const c = cupWorld(t); b.look = [c.x, c.y - 80]; }
  else if (t < 23.5) { const a = arc(t, 22.6, 23.5, 4330, -330, GAR.bin, 1300 + R, 150); b.x = a.x; b.y = a.y; b.air = true; b.rot = lerp(0.75, Math.PI, E.io(a.k)); b.hands = shakeHands([[-1.3, -0.4], [1.3, -0.4]], t, 0.1); }
  else if (t < 24.05) { b.x = GAR.bin; b.rot = Math.PI; b.y = kf(t, [[23.5, 1300 + R], [23.62, 1345 + R, 'o'], [23.95, 1345 + R], [24.05, 1460 + R]]); b.feet = [[-0.42, 0.93 + Math.sin(t * 40) * 0.15], [0.42, 0.93 - Math.sin(t * 40) * 0.15]]; b.inBin = true; }
  else if (t < 26.4) b.hidden = true;
  else if (t < 33.2) {
    b.x = GAR.bin; b.inBin = true; b.faceX = -0.4;
    b.y = kf(t, [[26.4, 1420 + R], [26.9, 1292 + R], [27.6, 1292 + R], [27.85, 1180 + R, 'back']]) + (t > 28 ? Math.sin(t * 3) * 4 : 0);
    b.look = t < 29.0 ? [3950, 1640] : (() => { const r = ringState(t); return [r.x, r.y]; })();
    b.hands = [[-1.1, 0.3], [1.1, 0.3]];
    if (t >= 28.2) { b.rodHand = 'cast'; b.hands = [[-0.8, 0.0], kf(t, [[28.2, [0.6, -0.7]], [28.6, [0.7, -0.6]], [28.85, [-0.4, 0.1], 'backIn'], [29.6, [-0.4, 0.1]], [29.75, [0.4, -0.2]]])]; }
    if (t > 32.8) b.hands = shakeHands([[-1.2, -0.6], [1.2, -0.6]], t, 0.1);
  }
  else if (t < 33.75) { const a = arc(t, 33.2, 33.75, GAR.bin, 1180 + R, 5600, LANE, 160); b.x = a.x; b.y = a.y; b.air = true; b.rot = TAU * 2 * E.o(seg(t, 33.2, 34.4)); b.hands = [[-1.3, -0.5], [1.3, -0.5]]; b.rodHand = 'rest'; }
  else if (t < 34.4) { const h = hops(t, GH4); b.x = h.x; b.y = h.y; b.air = h.air; b.rot = TAU * 2 * E.o(seg(t, 33.2, 34.4)); b.rodHand = 'rest'; }
  else {
    b.x = GRIM_END; b.faceX = -0.35; b.rodHand = 'rest'; b.hands = [[-1.12, 0.32], [1.1, 0.25]];
    if (t < 36.0) { b.dizzy = 1; b.rot = Math.sin(t * 5 + 1) * 0.08; b.look = [GRIM_END + 100 * Math.cos(t * 6 + 2), 1400 + 60 * Math.sin(t * 6 + 2)]; }
    else if (t < 37.0) b.look = [MID, 1600];
    else if (t < 38.2) b.look = [PIP_END, 1510];
    else if (t < 39.0) { b.look = [lerp(5445, 5530, seg(t, 38.45, 38.75)), 1470]; b.blush = seg(t, 38.8, 39.1); }
    else b.blush = 1 - seg(t, 40, 41);
    if (t >= 39.0) b.hands = [t < 39.2 ? kf(t, [[39.0, [-1.12, 0.32]], [39.2, [-1.2, 0.6]]]) : [-1.4, 0.45], [1.1, 0.25]];
    if (t >= 39.2) b.rot = Math.sin(t * 3 + 1) * 0.05 - 0.06;
    if (t >= 42.4) { b.faceX = kf(t, [[42.4, -0.35], [42.7, 0.05]]); b.look = null; b.lx = 0; b.ly = 0; b.rot = 0; }
    if (t >= 42.6) { b.rodHand = 'steal'; b.hands[1] = kf(t, [[42.6, [1.1, 0.25]], [43.0, [0.9, -0.3]]]); }
    if (t >= 44.15) b.wink = true;
  }
  return b;
}
const GRIM_EXPR = [[0, 'evil'], [3.3, 'joy'], [3.75, 'evil'], [6.1, 'happy'], [6.5, 'evil'], [7.95, 'evil'], [9.0, 'happy'], [9.6, 'evil'], [13.6, 'happy'], [17.2, 'bite'], [18.05, 'confused'], [18.35, 'scared'], [22.6, 'shock'], [23.5, 'scared'], [26.8, 'angry'], [27.9, 'evil'], [29.65, 'happy'], [30.4, 'evil'], [32.8, 'shock'], [33.2, 'scared'], [34.0, 'confused'], [36.05, 'shock'], [36.5, 'confused'], [37.0, 'angry'], [38.3, 'confused'], [38.8, 'touched'], [39.3, 'chew'], [42.4, 'evil']];
const GRIM_IMP = [[1.2, 0.15], [6.05, 0.45], ...hopLandings(GH1), ...hopLandings(GH2), ...hopLandings(GH3), [13.6, 0.35], [27.85, 0.2], [33.75, 0.45], ...hopLandings(GH4, 0.3)];

// ------------------------------ CUPCAKE --------------------------------------
const GRIM_HOLD0 = [0, 0.5], CUP_S = 0.72; // offset (R units) from hand to cupcake bottom
function cupMode(t) {
  if (t < 2.6) return 'world';
  if (t < 5.3) return 'grim0';
  if (t < 7.95) return 'grim1';
  if (t < 13.6) return 'grim1';
  if (t < 19.6) return 'grim0';
  if (t < 25.2) return 'world';
  if (t < 33.2) return 'pip';
  if (t < 36.0) return 'world';
  return 'halves';
}
function pipHoldW(t) { const b = pipBase(t); return localW(b, PR, -1.15, 0.72); }
function cupWorld(t) {
  if (t < 2.6) {
    const p = kf(t, [[0, [640, 1150]], [1.15, [640, 1150]], [1.5, [760, 330], 'i2'], [1.95, [1080, 190], 'o'], [2.6, [1336, 468], 'io']]);
    const rot = kf(t, [[1.0, 0], [1.08, 0.08], [1.15, -0.06], [1.5, -0.35], [1.95, 0.4], [2.6, 0]]);
    return { x: p[0], y: p[1], rot, s: 0.8 };
  }
  if (t >= 19.6 && t < 25.2) {
    const g = grimBase(19.6), [sx, sy] = localW(g, GR, -1.3, -0.7 + 0.5);
    if (t < 20.6) { const a = arc(t, 19.6, 20.6, sx, sy, 4380, -430, 200, 'o'); return { x: a.x, y: a.y, rot: (t - 19.6) * 4, s: CUP_S }; }
    if (t < 22.6) { const k = seg(t, 20.6, 22.6); return { x: lerp(4380, 4470, k), y: lerp(-430, -470, k), rot: 4 + k * 1.2, s: CUP_S }; }
    const [tx, ty] = pipHoldW(25.2); const k = seg(t, 22.6, 25.2);
    return { x: lerp(4470, tx, E.sm(k)), y: lerp(-470, ty, E.i2(k)), rot: 5.2 + k * (TAU * 2 - 5.2), s: CUP_S };
  }
  if (t >= 33.2 && t < 36.0) {
    const [sx, sy] = pipHoldW(33.19); const a = arc(t, 33.2, 36.0, sx, sy, MID, LANE, 1100, 'sm');
    return { x: a.x, y: a.y, rot: E.o(a.k) * TAU * 3, s: CUP_S };
  }
  return { x: 0, y: 0, rot: 0, s: CUP_S };
}
// halves after the split
function halfState(t, side) {
  const k = E.o(seg(t, 36.0, 36.3)), base = side === 'L' ? lerp(MID, 5445, k) : lerp(MID, 5530, k);
  return { x: base + (side === 'L' ? 22 : -22), y: LANE - 60 * Math.sin(Math.PI * k) };
}

// ------------------------------ PEEL / BIN / LID ------------------------------
function peelState(t) {
  if (t < 10.95) return null;
  if (t < 11.35) { const g = grimBase(10.95), [sx, sy] = localW(g, GR, -1.5, 0.1); const a = arc(t, 10.95, 11.35, sx, sy, 1500, LANE, 120); return { x: a.x, y: a.y, rot: (t - 10.95) * 14 }; }
  if (t < 11.9) return { x: 1500, y: LANE, rot: 0 };
  if (t < 12.5) { const k = E.o(seg(t, 11.9, 12.5)); return { x: lerp(1500, 1700, k), y: LANE, rot: k * 9 }; }
  return { x: 1700, y: LANE, rot: 9 };
}
function binState(t) {
  const rot = t < 33.2 ? 0 : kf(t, [[33.2, 0], [33.6, 1.45, 'o'], [33.75, 1.38], [33.9, 1.45]]);
  const wob = t >= 24.05 && t < 25.2 ? seg(t, 24.05, 25.2) : (t >= 23.5 && t < 24.05 ? seg(t, 23.5, 24.05) : 0);
  let lid = { dx: 0, dy: 0, rot: 0 };
  if (t >= 23.5 && t < 24.05) { const k = seg(t, 23.5, 24.05); lid = { dx: Math.sin(k * Math.PI) * 60, dy: -420 * 4 * k * (1 - k), rot: k * TAU * 1.5 }; }
  else if (t >= 26.4 && t < 33.2) { const g = grimBase(t); const cy = g.y - GR; lid = { dx: 0, dy: Math.min(0, cy - 128 - 1298), rot: cy - 128 - 1298 < -5 ? -0.12 : 0 }; }
  else if (t >= 33.2) { const a = arc(t, 33.2, 34.3, GAR.bin, 1298, 6400, 1100, 500); lid = { dx: a.x - GAR.bin, dy: a.y - 1298, rot: (t - 33.2) * 10 }; }
  return { rot, wob, lid };
}

// ------------------------------ HOOK -----------------------------------------
// returns world point of the hook eye or null
function hookW(t) {
  if (t < 0.45) return null;
  if (t < 0.88) { const p = kf(t, [[0.45, [655, 420]], [0.88, [654, 958], 'back']]); return [p[0] + Math.sin(t * 9) * 6, p[1]]; }
  if (t < 2.6) { const c = cupWorld(t); const [dx, dy] = rot2(14, -0.8 * 190 - 40, c.rot); return [c.x + dx, c.y + dy]; }
  if (t < 28.8) return null;
  const r = ringState(29.5); const valve = [r.x + Math.cos(-0.45) * 150, r.y + Math.sin(-0.45) * 56 - 26];
  if (t < 29.5) { const k = seg(t, 28.8, 29.5); const tip = [4390, 1015]; return [lerp(tip[0], valve[0], E.o(k)), lerp(tip[1], valve[1], k) - 260 * Math.sin(Math.PI * k)]; }
  if (t < 29.6) return valve;
  if (t < 30.1) { const k = E.o(seg(t, 29.6, 30.1)); return [lerp(valve[0], GAR.bin - 200, k), lerp(valve[1], 1000, k) - 120 * Math.sin(Math.PI * k)]; }
  if (t < 33.2) return [4650 + Math.sin(t * 4) * 25, 1000 + Math.sin(t * 8) * 6];
  if (t < 42.8) return null;
  const pH = localW(pipBase(43.45), PR, 0.95, 0.6 - 0.7 * 1.9);
  if (t < 43.5) { const k = seg(t, 42.8, 43.5); return [lerp(5350, pH[0], E.sm(k)), lerp(1130, pH[1], E.sm(k))]; }
  if (t < 43.6) return pH;
  const k = seg(t, 43.6, 44.1), sw = t > 44.1 ? Math.sin((t - 44.1) * 5) * 30 * Math.exp(-(t - 44.1) * 1.5) : 0;
  return [lerp(pH[0], 5545, E.o(k)) + sw, lerp(pH[1], 1150, E.o(k)) - 160 * Math.sin(Math.PI * k)];
}

defineChar('pip', pipBase, PIP_EXPR, PIP_IMP);
defineChar('grim', grimBase, GRIM_EXPR, GRIM_IMP);

// ------------------------------ CAMERA ---------------------------------------
function cam(t) {
  let c;
  const P = tt => { const b = pipBase(tt); return [b.x, b.y - PR]; };
  if (t < 1.3) c = kf(t, [[0, [600, 1040, 1.8]], [1.15, [605, 1010, 1.9]], [1.3, [612, 960, 1.92]]]);
  else if (t < 2.2) c = kf(t, [[1.3, [470, 1050, 2.6]], [2.2, [478, 1040, 2.85]]]);
  else if (t < 4.2) c = kf(t, [[2.2, [478, 1040, 2.85]], [2.55, [1360, 420, 1.9], 'io'], [4.2, [1390, 410, 2.15]]]);
  else if (t < 5.3) c = kf(t, [[4.2, [520, 1010, 1.55]], [5.3, [515, 1015, 1.72]]]);
  else if (t < 6.4) c = kf(t, [[5.3, [1060, 1000, 0.76]], [6.4, [1120, 1060, 0.8]]]);
  else if (t < 7.55) c = kf(t, [[6.4, [1120, 1060, 0.8]], [7.55, [1950, 1150, 0.9]]]);
  else if (t < 7.95) { const k = E.i(seg(t, 7.55, 7.95)); c = [1950 + 2600 * k, 1150, 0.9]; }
  else if (t < 13.45) {
    const fn = tt => { const p = pipBase(tt), g = grimBase(tt); const chase = [(p.x + g.x) / 2 + 60, 1360]; const fp = [p.x + 160, Math.min(p.y - PR, 1360)]; const k = E.sm(seg(tt, 10.9, 12.2)); return lp(chase, fp, k); };
    const f = follow(fn, t, 0.3); c = [f[0], f[1], kf(t, [[7.95, 1.08], [11.0, 1.1], [12.1, 1.12], [13.2, 0.9]])];
    if (t < 8.35) c[0] -= 1700 * (1 - E.o(seg(t, 7.95, 8.35)));
  }
  else if (t < 15.0) { const f = follow(P, t, 0.22); c = [f[0], f[1] + 60, kf(t, [[13.45, 0.85], [15.0, 1.15]])]; }
  else if (t < 16.2) c = kf(t, [[15.0, [3950, -2395, 1.8]], [16.2, [3950, -2400, 2.05]]]);
  else if (t < 18.6) c = kf(t, [[16.2, [3950, 1560, 1.55]], [18.05, [3950, 1560, 1.75]], [18.35, [3950, 1580, 2.25], 'o'], [18.6, [3950, 1580, 2.3]]]);
  else if (t < 19.4) c = kf(t, [[18.6, [3950, 950, 0.72]], [19.4, [3950, 980, 0.74]]]);
  else if (t < 20.6) c = kf(t, [[19.4, [3980, 700, 0.62]], [20.6, [4060, 450, 0.66]]]);
  else if (t < 22.6) c = kf(t, [[20.6, [4330, -380, 1.35]], [22.6, [4400, -400, 1.48]]]);
  else if (t < 24.0) c = kf(t, [[22.6, [4550, 450, 0.8]], [23.5, [4650, 950, 0.85]], [24.0, [4650, 960, 0.86]]]);
  else if (t < 26.2) c = kf(t, [[24.0, [4020, 1480, 1.45]], [25.2, [4030, 1520, 1.55]], [26.2, [4030, 1530, 1.62]]]);
  else if (t < 29.0) c = kf(t, [[26.2, [4850, 1250, 1.7]], [27.55, [4850, 1245, 1.82]], [27.95, [4840, 1190, 1.45], 'back'], [29.0, [4820, 1200, 1.5]]]);
  else if (t < 29.75) c = kf(t, [[29.0, [4300, 1470, 1.0]], [29.75, [4250, 1490, 1.06]]]);
  else if (t < 32.4) { const f = follow(tt => { const r = ringState(tt); return [r.x, r.y]; }, t, 0.35); c = [lerp(4150, f[0], 0.45), 1450, 0.92]; }
  else if (t < 33.2) { const f = follow(tt => { const r = ringState(tt); return [r.x, r.y]; }, t, 0.2); const st = ringState(32.4); c = [lerp(lerp(4150, st.x, 0.45), f[0], E.sm(seg(t, 32.4, 32.8))), lerp(1450, f[1] - 60, E.sm(seg(t, 32.4, 32.8))), lerp(0.92, 0.85, seg(t, 32.4, 33.2))]; }
  else if (t < 35.0) c = kf(t, [[33.2, [5150, 1300, 0.85]], [35.0, [5330, 1380, 0.98]]]);
  else if (t < 37.0) c = kf(t, [[35.0, [MID, 1540, 1.57]], [37.0, [MID, 1540, 1.62]]]);
  else if (t < 37.8) c = kf(t, [[37.0, [MID, 1530, 1.62]], [37.3, [MID, 1520, 2.02], 'o'], [37.8, [MID, 1520, 2.08]]]);
  else if (t < 39.2) c = kf(t, [[37.8, [MID, 1540, 1.67]], [39.2, [MID, 1540, 1.72]]]);
  else if (t < 42.4) c = kf(t, [[39.2, [MID, 1530, 1.72]], [42.4, [MID, 1490, 1.44]]]);
  else if (t < 43.4) c = kf(t, [[42.4, [MID, 1490, 1.44]], [43.4, [5540, 1470, 1.58]]]);
  else if (t < 44.2) c = kf(t, [[43.4, [5540, 1470, 1.58]], [44.2, [5560, 1450, 1.62]]]);
  else c = kf(t, [[44.2, [5560, 1450, 1.62]], [45.0, [5630, 1510, 2.22], 'io']]);
  const r = t >= 37.0 && t < 37.8 ? 0.045 * E.o(seg(t, 37.0, 37.3)) : 0;
  return { x: c[0], y: c[1], z: c[2], r };
}

// ------------------------------ SHAKES & CUES ---------------------------------
[[1.55, 6], [4.8, 10], [5.2, 10], [6.05, 16], [6.85, 10], [13.3, 12], [19.4, 46, 0.8], [21.0, 6], [23.5, 24], [24.05, 14], [29.6, 6], [33.2, 36, 0.6], [33.7, 14], [36.0, 8], [37.0, 6], [43.6, 6]].forEach(s => addShake(...s));

cue(0.0, 'sparkle', 0.5); cue(0.35, 'ding', 0.9); cue(0.45, 'whoosh_down', 0.6); cue(0.88, 'tink', 0.9); cue(1.15, 'yank', 1); cue(1.15, 'reel', 0.6);
cue(1.3, 'gasp', 1); cue(1.55, 'land_small', 0.5); cue(2.2, 'whoosh', 0.7); cue(2.6, 'pop', 0.7); cue(2.85, 'whoosh', 0.4, 1.4);
cue(3.3, 'sniff', 0.8); cue(3.8, 'boing_small', 0.6, 1.4); cue(4.0, 'boing_small', 0.6, 1.6);
cue(4.2, 'angry', 0.9); cue(4.25, 'steam', 0.7); cue(4.8, 'stomp', 1); cue(5.2, 'stomp', 1); cue(5.3, 'boing_small', 0.5, 0.8);
cue(5.5, 'jump', 0.8); cue(6.05, 'thud', 1); cue(6.4, 'jump', 0.8, 1.2); cue(6.85, 'thud', 0.8, 1.2); cue(7.55, 'whoosh_big', 1);
for (const s of [GH1, GH2, GH3]) hopLandings(s).forEach(([t]) => cue(t, 'step', 0.55, 0.85 + hash(t) * 0.1));
for (const s of [PH1, PH2, PH3]) hopLandings(s).forEach(([t]) => cue(t, 'step', 0.55, 1.15 + hash(t) * 0.1));
cue(10.8, 'whoosh', 0.5, 1.5); cue(11.35, 'plop', 0.8); cue(11.9, 'squeak', 1); cue(12.0, 'slide_up', 0.8); cue(12.1, 'whoosh', 0.7);
cue(13.0, 'jump', 0.6, 0.9); cue(13.3, 'boing_big', 1.1); cue(13.45, 'slide_up', 0.9, 1.2); cue(13.6, 'splash_small', 0.6);
cue(15.0, 'twinkle', 0.7); cue(15.45, 'gasp', 0.6, 1.3); cue(15.95, 'pop', 0.6, 0.8); cue(16.45, 'ting', 0.6);
cue(17.0, 'bomb_whistle', 0.8); cue(18.05, 'record_stop', 0.7); cue(18.35, 'gasp', 1, 0.9);
cue(19.4, 'splash_big', 1.2); cue(19.4, 'thud', 1, 0.6); cue(19.5, 'whoosh_big', 0.6, 0.8);
cue(20.6, 'slowmo', 0.9); cue(21.0, 'splash_small', 0.6); cue(21.35, 'bloop', 0.8); cue(22.6, 'whoosh', 0.8, 0.9);
cue(23.5, 'crash', 1.1); cue(24.05, 'clang', 1); cue(25.2, 'ding', 0.9); cue(25.2, 'sparkle', 0.5);
cue(26.4, 'creak', 0.8); cue(27.85, 'pop', 0.7, 0.7); cue(28.2, 'whoosh', 0.5, 1.4); cue(28.6, 'whoosh', 0.8); cue(28.75, 'reel', 0.6, 1.3); cue(29.5, 'tink', 1); cue(29.6, 'pop', 1, 1.2);
cue(29.65, 'deflate', 0.9); cue(32.4, 'whoosh_big', 0.9); cue(33.2, 'crash', 1.2, 0.8); cue(33.2, 'thud', 1, 0.7); cue(33.65, 'thud', 0.7, 1.2); cue(33.75, 'thud', 0.7, 0.9);
cue(34.4, 'dizzy', 0.6); cue(36.0, 'plop', 0.9); cue(36.05, 'pop', 0.7, 0.9); cue(37.0, 'zap', 0.8); cue(37.85, 'sigh', 0.6);
cue(38.45, 'pluck', 0.8); cue(38.75, 'ding', 0.7, 1.2); cue(38.8, 'aww', 0.7);
for (let t = 39.4; t < 42.4; t += 0.36) cue(t, 'munch', 0.55, 0.9 + hash(t) * 0.25);
cue(42.5, 'sneak', 0.7); cue(43.5, 'tink', 0.9); cue(43.6, 'yank', 0.9); cue(43.75, 'gasp', 0.6, 1.3); cue(44.15, 'ting', 0.8, 1.3); cue(44.45, 'iris', 0.8); cue(45.15, 'button', 1);

const MUSIC = [
  { t0: 0.0, t1: 1.15, style: 'sweet' }, { t0: 1.3, t1: 4.2, style: 'sneaky' }, { t0: 4.2, t1: 5.3, style: 'tension' }, { t0: 5.3, t1: 7.9, style: 'chase' },
  { t0: 7.95, t1: 15.0, style: 'chase' }, { t0: 15.0, t1: 16.2, style: 'hang' }, { t0: 16.2, t1: 18.0, style: 'lounge' }, { t0: 18.0, t1: 19.4, style: 'none' },
  { t0: 20.6, t1: 22.6, style: 'slowmo' }, { t0: 22.6, t1: 26.2, style: 'chase' }, { t0: 26.2, t1: 29.6, style: 'sneaky' }, { t0: 29.6, t1: 33.2, style: 'frantic' },
  { t0: 34.4, t1: 36.0, style: 'none' }, { t0: 37.0, t1: 37.8, style: 'tension' }, { t0: 38.1, t1: 42.4, style: 'happy' }, { t0: 42.4, t1: 44.4, style: 'sneaky' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------ RENDER ---------------------------------------
let CAMM = null, RODTIP = null;
const scr = (wx, wy) => { const p = CAMM.transformPoint(new DOMPoint(wx, wy)); return [p.x, p.y]; };
function recordTip(lx, ly) { RODTIP = X.getTransform().transformPoint(new DOMPoint(lx, ly)); }

function drawHeldCup(hp, R, t, opts = {}) { const h = hp[opts.hand || 0]; cupcake(h[0] + (opts.ox || 0) * R, h[1] + (opts.oy != null ? opts.oy : 0.5) * R, CUP_S, { rot: opts.rot || 0, cherry: opts.cherry !== false, part: opts.part || 'full', bites: opts.bites || 0, t }); }

function grimDecor(t, s) {
  const R = GR;
  // rod on back
  if ((t >= 2.85 && t < 28.2 && !s.inBin) || (s.inBin && t < 28.2)) s.behind = () => rod(-0.5 * R, 0.6 * R, -1.15 + (s.tuft || 0) * 0.3, ROD_L * 0.8, 6);
  const holds = [];
  const mode = cupMode(t);
  if (mode === 'grim0') holds.push(hp => drawHeldCup(hp, R, t, { hand: 0 }));
  if (mode === 'grim1') holds.push(hp => drawHeldCup(hp, R, t, { hand: 1, oy: 0.35 }));
  if (t >= 10.6 && t < 10.95) holds.push(hp => bananaPeel(hp[0][0], hp[0][1] + 20, 0.8, 0.3));
  if (t >= 39.2 && t < 45.6) holds.push(hp => drawHeldCup(hp, R, t, { hand: 0, part: 'R', cherry: false, oy: 0.4, ox: 0.25, bites: t > 39.6 ? Math.min(2, Math.floor((t - 39.6) / 1.2) + 1) : 0 }));
  if (t >= 39.2) holds.push(hp => { const hh = hp[0]; if (t < 40.8) cherryAlone(hh[0] + 0.25 * R + 22, hh[1] + 0.4 * R - 0.72 * 186, 0.72); });
  if (s.rodHand) holds.push((hp) => {
    let ang, hand = s.rodHand === true ? 0 : 1, L = ROD_L, bend = 0;
    if (s.rodHand === true) { ang = kf(t, [[0, -2.73], [1.12, -2.7], [1.22, -2.3, 'o'], [1.5, -2.15], [2.6, -1.8]]); bend = t > 1.12 && t < 1.6 ? 40 * Math.sin(seg(t, 1.12, 1.6) * Math.PI) : 0; }
    else if (s.rodHand === 'up') ang = -1.75;
    else if (s.rodHand === 'cast') { ang = kf(t, [[28.2, -1.2], [28.6, -1.0], [28.85, -2.75, 'backIn'], [29.5, -2.7], [29.6, -2.2, 'o'], [30.2, -2.0]]); bend = t > 29.55 && t < 29.9 ? -35 : 0; }
    else if (s.rodHand === 'rest') ang = -1.25;
    else if (s.rodHand === 'steal') { ang = kf(t, [[42.6, -1.25], [43.0, -2.3], [43.6, -2.3], [44.0, -1.9, 'o']]); bend = t > 43.55 && t < 43.9 ? -30 : 0; }
    const [hx, hy] = hp[hand]; const la = ang - (s.rot || 0);
    rod(hx, hy, la, L, bend); recordTip(hx + Math.cos(la) * L, hy + Math.sin(la) * L);
  });
  s.hold = holds.length ? (hp, R2) => holds.forEach(f => f(hp, R2)) : null;
  if (s.shades != null) s.front = () => { X.save(); X.translate((s.faceX || 0) * R * 0.34, (s.faceY || 0) * R * 0.25); sunglasses(0, -0.12 * R + s.shades * R, 0.82); X.restore(); };
}
function pipDecor(t, s) {
  const R = PR, holds = [];
  if (t < 0.35) holds.push(hp => cherryAlone(hp[1][0], hp[1][1] + 0.32 * R, 0.8));
  if (cupMode(t) === 'pip') holds.push(hp => { const tilt = Math.sin(t * 4) * 0.06; cupcake(-1.15 * R, 0.72 * R, CUP_S, { rot: tilt, t, bites: 0 }); });
  if (s.holdCherry) holds.push(hp => cherryAlone(hp[1][0], hp[1][1] + 0.3 * R, 0.72));
  if (t >= 39.2 && t < 43.5) holds.push(() => cupcake(0.95 * R, 0.6 * R + 0.7 * 0, 0.7, { part: 'L', cherry: false, bites: Math.min(2, Math.floor((t - 39.4) / 1.3) + (t > 39.4 ? 1 : 0)), rot: -0.08, t }));
  s.hold = holds.length ? (hp, R2) => holds.forEach(f => f(hp, R2)) : null;
}

function drawWorldKitchen(t, c) {
  kitchenBack(t, c);
  // shadows
  const p = evalChar('pip', t), g = evalChar('grim', t);
  if (!p.hidden) shadow(p.x, p.y < KIT.counterTop + 5 && p.x < 1180 ? KIT.counterTop + 4 : 1562, Math.max(0, (p.x < 1180 && p.y <= KIT.counterTop + 5 ? KIT.counterTop : 1560) - p.y), 120);
  if (!g.hidden) shadow(g.x, g.y <= KIT.fridge.top + 5 ? KIT.fridge.top + 2 : 1562, g.y <= KIT.fridge.top + 5 ? 0 : 1560 - g.y, 110);
  // cupcake on counter / flying
  if (cupMode(t) === 'world') { const cw = cupWorld(t); cupcake(cw.x, cw.y, cw.s, { rot: cw.rot, cherry: t >= 0.35, glow: t > 0.3 && t < 1.15 ? seg(t, 0.3, 0.5) : 0, t }); }
  sparkles(640, 1040, 0.35, t, 8, 160, 0.9);
  RODTIP = null;
  grimDecor(t, g); drawChar('grim', t, g);
  pipDecor(t, p); drawChar('pip', t, p);
  // landing dust
  dust(1720, 1565, 6.05, t, 7, 70); dust(900, 1565, 6.85, t, 6, 60); dust(480, 1155, 4.8, t, 4, 40); dust(480, 1155, 5.2, t, 4, 40);
  impactBurst(480, 1150, 4.8, t, 90, '#fff36a'); impactBurst(480, 1150, 5.2, t, 90, '#fff36a');
  impactRing(654, 958, 0.88, t, 90);
  // hook & line (screen space for exact rod-tip attachment)
  const hw = hookW(t);
  if (hw) {
    const [hx, hy] = scr(hw[0], hw[1]);
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
    const tip = RODTIP || { x: scr(924, 230)[0], y: scr(924, 230)[1] };
    X.lineWidth = 3 * c.z; X.beginPath(); X.moveTo(tip.x, tip.y); X.quadraticCurveTo((tip.x + hx) / 2, Math.max(tip.y, hy) + (t > 1.15 ? -10 : 30) * c.z, hx, hy); X.strokeStyle = 'rgba(255,255,255,.95)'; X.stroke();
    X.restore();
    hook(hw[0], hw[1], 1.1);
  }
  if (t > 2.6 && t < 2.85 && RODTIP) { /* hook dangling briefly after unhooking */ const tip = RODTIP; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.lineWidth = 3 * c.z; X.strokeStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.moveTo(tip.x, tip.y); X.lineTo(tip.x + Math.sin(t * 10) * 10 * c.z, tip.y + 70 * c.z); X.stroke(); X.restore(); }
}

function drawWorldGarden(t, c) {
  gardenBack(t, c);
  const p = evalChar('pip', t), g = evalChar('grim', t), r = ringState(t), bs = binState(t), pl = peelState(t);
  // trampoline
  let dip = 0; if (t >= 13.3 && t < 13.45) dip = p.y - 1400; else if (t >= 13.45) dip = 60 * Math.exp(-(t - 13.45) * 4) * Math.cos((t - 13.45) * 22);
  trampoline(GAR.tramp, LANE + 10, dip, 'back');
  // peel
  if (pl) bananaPeel(pl.x, pl.y, 0.9, pl.rot);
  // shadows on lawn
  const onLawn = (s) => !s.hidden && !s.inBin && !(s.x > GAR.pool.x0f - 60 && s.x < GAR.pool.x1f + 60 && t > 13.4 && t < 33.2);
  if (onLawn(p)) shadow(p.x, LANE + 4, LANE - p.y, 120);
  if (onLawn(g)) shadow(g.x, LANE + 4, LANE - g.y, 110);
  // shadow of falling Pip on Grim / pool
  if (t > 16.6 && t < 19.42) { const k = seg(t, 16.6, 19.4); withAlpha(0.15 + 0.35 * k, () => ell(3950, WATER + 10, 60 + 200 * E.i2(k), 22 + 60 * E.i2(k), '#0a2a4a', 0)); }
  // bin (back part) — tipped bin drawn whole here
  if (t >= 33.2) trashBin(GAR.bin - seg(t, 33.2, 33.6) * 40, LANE + 10, { rot: bs.rot, lid: bs.lid, wob: 0 });
  else trashBin(GAR.bin, LANE + 10, { part: 'back', wob: bs.wob });
  // ring back
  if (r.vis) duckRing(r.x, r.y, 'back', r.def, 1, t, r.rot);
  // characters
  pipDecor(t, p); grimDecor(t, g); RODTIP = null;
  if (p.under) { X.save(); poolPath(); X.clip(); drawChar('pip', t, p); X.restore(); }
  if (!g.inBin || t >= 33.2) drawChar('grim', t, g);
  else { drawChar('grim', t, g); }
  if (!p.under) drawChar('pip', t, p);
  // submerged parts tint
  if (t > 13.5 && t < 33.0) waterOver((r.vis && t < 32.4 ? r.y : WATER) + 6, p.under ? 0.7 : 0.5);
  if (t > 19.45 && t < 20.8) { const a = arc(t, 19.45, 20.8, 3950, 1560, 3500, 1200, 900); sunglasses(a.x, a.y, 0.8, (t - 19.45) * 12); }
  if (r.vis) duckRing(r.x, r.y, 'front', r.def, 1, t, r.rot);
  // bin front & lid
  if (t < 33.2) trashBin(GAR.bin, LANE + 10, { part: 'front', wob: bs.wob, lid: bs.lid });
  trampoline(GAR.tramp, LANE + 10, dip, 'front');
  // cupcake in world / halves
  const mode = cupMode(t);
  if (mode === 'world') { const cw = cupWorld(t); cupcake(cw.x, cw.y, cw.s, { rot: cw.rot, t, glow: t > 22.6 && t < 25.2 ? 0.6 : 0 }); }
  if (mode === 'halves') {
    const L = halfState(t, 'L'), Rr = halfState(t, 'R');
    if (t < 39.2) { cupcake(L.x, L.y, 0.7, { part: 'L', cherry: false, t }); if (t < 38.45) cherryAlone(L.x - 22, L.y - 0.7 * 186, 0.7); }
    if (t < 39.2) { cupcake(Rr.x, Rr.y, 0.7, { part: 'R', cherry: false, t }); if (t >= 38.75) cherryAlone(Rr.x + 22, Rr.y - 0.7 * 186, 0.7); }
    if (t >= 43.5) { const hw = hookW(t); cupcake(hw[0], hw[1] + 0.7 * 1.9 * PR, 0.7, { part: 'L', cherry: false, bites: 2, rot: Math.sin(t * 5) * 0.1, t }); }
  }
  // ---- FX ----
  dust(1500, LANE + 5, 11.9, t, 5, 50); impactBurst(1500, LANE - 30, 11.9, t, 80, '#ffffff');
  impactRing(GAR.tramp, 1420, 13.3, t, 260);
  ripples(3950, WATER, 13.6, t, 3, 240); droplets(3950, WATER, 13.6, t, 10, 700, 31, 0.9, 2600, 0.8);
  splashColumn(3950, WATER + 10, 19.4, t, 1700, 280); droplets(3950, WATER - 40, 19.4, t, 40, 2000, 77, 1.8, 2000, 1.4); ripples(3950, WATER, 19.4, t, 4, 520, 1.6);
  impactBurst(3950, WATER - 60, 19.4, t, 300, '#ffffff', 0.35);
  if (t > 20.6 && t < 22.6) floatDrops(4380, -380, t - 20.6, 24, 91, 380);
  ripples(3950, WATER, 21.0, t, 3, 260); droplets(3950, WATER, 21.0, t, 12, 800, 44, 1.0, 2600, 0.8);
  ripples(3950, WATER, 21.35, t, 2, 200); droplets(3950, WATER - 60, 21.35, t, 10, 600, 45, 0.9, 2600, 0.7);
  impactBurst(GAR.bin, 1300, 23.5, t, 180, '#ffe14a'); dust(GAR.bin, 1300, 23.5, t, 6, 60);
  impactBurst(GAR.bin, 1290, 24.05, t, 140, '#ffffff', 0.25);
  sparkles(pipHoldW(25.2)[0], pipHoldW(25.2)[1] - 80, 25.2, t, 9, 170, 0.9);
  impactRing(hookW(29.55) ? hookW(29.55)[0] : 4085, hookW(29.55) ? hookW(29.55)[1] : 1600, 29.6, t, 80);
  if (t > 29.65 && t < 33.2) { const vx = r.x + Math.cos(-0.45 + r.rot) * 150, vy = r.y + Math.sin(-0.45 + r.rot) * 56 - 26; jetPuffs(vx, vy, -0.45 + r.rot - 0.6, t, 0.9); if (t < 32.4) ripples(r.x, WATER + 10, Math.floor(t * 4) / 4, t, 1, 220, 0.5); }
  if (t > 29.7 && t < 32.4) droplets(r.x, WATER, Math.floor(t * 5) / 5, t, 4, 500, Math.floor(t * 5), 0.5, 2600, 0.6);
  impactBurst(4850, 1300, 33.2, t, 260, '#ffe14a', 0.35); dust(4850, LANE, 33.2, t, 8, 90); dust(5250, LANE + 5, 33.65, t, 5, 60); dust(5600, LANE + 5, 33.75, t, 5, 60);
  dust(MID, LANE + 5, 36.0, t, 4, 40); crumbs(MID, LANE - 60, 36.0, t, 12, 8);
  if (t > 37.0 && t < 37.85) { const pe = localW(pipBase(t), PR, 0.4, -0.1), ge = localW(grimBase(t), GR, -0.4, -0.12); zigzag(pe[0] + 40, pe[1], ge[0] - 40, ge[1], t, Math.sin(seg(t, 37.0, 37.85) * Math.PI) * 1.4); }
  sparkles(5530, 1440, 38.75, t, 7, 120, 0.8, '#fff6a0');
  hearts(GRIM_END, 1360, 38.8, t, 3, 1.4);
  if (t > 39.4 && t < 42.4) { const ph = Math.floor((t - 39.4) / 0.36), t0 = 39.4 + ph * 0.36; crumbs(PIP_END + 90, 1480, t0, t, 4, ph * 3 + 1); crumbs(GRIM_END - 90, 1480, t0 + 0.18, t, 4, ph * 5 + 2); }
  if (t > 39.4 && t < 42.6) { hearts(PIP_END + 40, 1360, 39.6, t, 3, 1.6); hearts(GRIM_END - 40, 1340, 40.4, t, 3, 1.6); sparkles(MID, 1300, 40.0, t, 6, 260, 1.2); }
  // ---- rod line + hook ----
  const hw = hookW(t);
  if (hw && RODTIP) {
    const [hx, hy] = scr(hw[0], hw[1]);
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.lineWidth = 3 * c.z; X.strokeStyle = 'rgba(255,255,255,.95)';
    X.beginPath(); X.moveTo(RODTIP.x, RODTIP.y); X.quadraticCurveTo((RODTIP.x + hx) / 2, Math.max(RODTIP.y, hy) + 30 * c.z, hx, hy); X.stroke(); X.restore();
    hook(hw[0], hw[1], 1.1);
    if (t >= 29.6 && t < 33.2) rr(hw[0] - 34, hw[1] + 26, 16, 22, 4, '#ffe2b0', 5); // pulled-out valve plug on the hook
  }
  gardenFront(t, c);
}

function renderFrame(f) {
  const t = f / FPS;
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const c = cam(t);
  const garden = t >= 7.95;
  if (garden) skyScreen(c); else { X.fillStyle = '#ffe2b8'; X.fillRect(0, 0, W, H); }
  applyCam(c, t); CAMM = X.getTransform();
  if (garden) drawWorldGarden(t, c); else drawWorldKitchen(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  // camera smear for whip pans
  if (t > 2.2 && t < 2.55) smear(0, 90 * Math.sin(seg(t, 2.2, 2.55) * Math.PI), 6);
  if (t > 7.55 && t < 8.35) { const k = t < 7.95 ? E.i(seg(t, 7.55, 7.95)) : 1 - E.o(seg(t, 7.95, 8.35)); smear(-260 * k, 0, 8); }
  // screen-space graphic accents
  if (t > 13.45 && t < 14.6) speedLinesScreen(t, 1 - seg(t, 14.0, 14.6), -Math.PI / 2 + 0.25);
  if (t > 18.6 && t < 19.4) speedLinesScreen(t, 0.9, Math.PI / 2);
  if (t > 1.3 && t < 1.75) focusLines(t, 1 - seg(t, 1.5, 1.75));
  if (t > 18.35 && t < 18.6) focusLines(t, 0.9);
  if (t > 37.0 && t < 37.8) focusLines(t, 0.5 * Math.sin(seg(t, 37, 37.8) * Math.PI));
  const slow = t > 20.6 && t < 22.6 ? Math.sin(seg(t, 20.6, 22.6) * Math.PI) ** 0.3 : 0;
  grade(t, slow);
  flash(t > 19.4 && t < 19.55 ? 0.7 * (1 - seg(t, 19.4, 19.55)) : 0);
  flash(t > 33.2 && t < 33.3 ? 0.4 * (1 - seg(t, 33.2, 33.3)) : 0);
  // iris out on Grim's wink
  if (t > 44.45) { const g = grimBase(t); const [sx, sy] = toScreen(c, g.x - 0.1 * GR, g.y - GR); iris(sx, sy, lerp(1400, 0, E.io(seg(t, 44.45, 45.2)))); }
}
window.renderFrame = renderFrame;
window.ready = true;
