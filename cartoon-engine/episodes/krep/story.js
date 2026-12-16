'use strict';
// ===========================================================================
//  ÇİZGİ ATÖLYE: "POFİ İLE PITIR KREP YAPIYOR" — 35 s, seslendirmeli + altyazılı
//  Pofi'nin kusursuz çevirmesi → Pıtır'ın 1. atışı Fıstık'a şapka → 2. atış lambaya, oradan Mırmır'a (hayalet) →
//  Bıdık'ın krep makinesi → krep yağmuru → Pıtır'ın krep kulesi → son krep Pofi'nin suratına → kule Fıstık'a.
// ===========================================================================
const T_END = 35.0; window.T_TOTAL = T_END;
const PR = SPEC.pofi.R, TR = SPEC.pitir.R, FL = KIT.floor;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const hopSum = (t, L, d, h) => { let y = 0; for (const a of L) if (t >= a && t < a + d) { const u = (t - a) / d; y = Math.max(y, 4 * u * (1 - u) * h); } return y; };
const since = (t, L) => { let b = 1e9; for (const a of L) if (t >= a) b = Math.min(b, t - a); return b; };
const bez = (k, x0, y0, x1, y1, h) => [lerp(x0, x1, k), lerp(y0, y1, k) - 4 * k * (1 - k) * h];
// --------------------------------- replikler ----------------------------------
const LINES = [
  { id: 'p1', who: 'P', t: 1.75, txt: 'Krep böyle çevrilir,|yavaşça.' },
  { id: 't1', who: 'T', t: 4.55, txt: 'Ben daha yükseğe atarım!' },
  { id: 't2', who: 'T', t: 7.75, txt: 'Hop! Şapka oldu!' },
  { id: 't3', who: 'T', t: 12.1, txt: 'Krep nereye gitti?' },
  { id: 'b1', who: 'B', t: 15.95, txt: 'Durun!|Krep makinem geldi!' },
  { id: 'p2', who: 'P', t: 19.95, txt: 'Herkes eğilsin!' },
  { id: 'b2', who: 'B', t: 21.75, txt: 'Teknik olarak...|biraz fazla oldu.' },
  { id: 't4', who: 'T', t: 26.3, txt: 'Krep kulesi!' },
  { id: 'p3', who: 'P', t: 28.65, txt: 'Çikolatalı olsun bari.' },
  { id: 't5', who: 'T', t: 32.75, txt: 'Abone olun,|sıradaki krep sizden!' },
];
for (const L of LINES) L.d = AMP[L.id].length / 60;
window.VOICE = LINES.map(L => ({ t: L.t, f: `episodes/krep/voice/${L.id}.wav`, g: 0.95 }));
function ampOf(who, t) { for (const L of LINES) if (L.who === who && t >= L.t && t < L.t + L.d) return AMP[L.id][Math.floor((t - L.t) * 60)] || 0; return 0; }
function talkLvl(who, t) { t = Math.round(t * 60) / 60 + 1e-6; for (const L of LINES) if (L.who === who && t >= L.t - 0.02 && t < L.t + L.d + 0.02) { const a = ampOf(who, t); return a < 0.12 ? 0 : a < 0.4 ? 1 : a < 0.7 ? 2 : 3; } return null; }
// --------------------------------- zamanlar / yerleşim ------------------------
const TOSS0 = 0.05, TOSS1 = 1.35, PFLIP = 3.05, THROW1 = 6.45, LAND1 = 7.3, EAT = 9.9, NEWC = 10.35, THROW2 = 11.0, LAND2 = 11.65, DRIP = 13.7, ONCAT = 14.3;
const BIN0 = 15.0, BIN1 = 15.8, PRESS = 18.3, FIRE0 = 18.8, DUCK0 = 19.9, DUCK1 = 21.6, DINO0 = 19.0, POT = 20.0, DINOOUT = 22.0;
const CATCH = [23.6, 24.0, 24.4, 24.8, 25.2, 25.6, 26.0], CATCHX = [860, 900, 840, 890, 850, 880, 865];
const LAMPDROP = 27.55, FACE = 28.2, TOPPLE = 30.9, IRIS = 34.35;
const CUTS = [1.6, 6.3, 10.3, 15.0, 19.0, 21.7, 23.4, 27.5, TOPPLE];
const PX = 600, TX = 900, FX = 1200, MX = 1480, CATX = 1150, CATY = 1132, BX = 1760, BY = 1190;
const DOGH = 150, CATH = 125, BS = 0.42, DS = 0.5;
// makine atışları: [ateş zamanı, hedef türü, varış]
const SHOTS = [[FIRE0, 'fridge', 19.3], [FIRE0 + 0.1, 'lamp', 19.55], [FIRE0 + 0.2, 'pot', 20.7], [FIRE0 + 0.3, 'prop', 21.3], ...CATCH.map((c, i) => [FIRE0 + 0.4 + i * 0.1, 'catch' + i, c])];
// --------------------------------- konum yardımcıları --------------------------
function pitirX(t) {
  if (t < CATCH[0] - 0.5) return TX;
  if (t >= CATCH[CATCH.length - 1]) return CATCHX[CATCHX.length - 1];
  let x = TX; for (let i = 0; i < CATCH.length; i++) { const a = i ? CATCH[i - 1] + 0.05 : CATCH[0] - 0.5, b = CATCH[i] - 0.08, x0 = i ? CATCHX[i - 1] : TX; if (t >= a) x = lerp(x0, CATCHX[i], E.io(seg(t, a, b))); }
  return x;
}
function pitirHop(t) { if (t < CATCH[0] - 0.5 || t > CATCH[CATCH.length - 1]) return 0; let y = 0; for (let i = 0; i < CATCH.length; i++) { const a = i ? CATCH[i - 1] + 0.05 : CATCH[0] - 0.5, b = CATCH[i] - 0.08; if (t >= a && t < b) { const u = (t - a) / (b - a); y = 4 * u * (1 - u) * 26; } } return y; }
const pofiHead = t => [PX, FL - PR - (t >= DUCK0 && t < DUCK1 ? -18 : 0)];
const pitirHead = t => [pitirX(t), FL - TR - pitirHop(t)];
const towerN = t => { let n = 0; for (const c of CATCH) if (t >= c) n++; if (t >= TOPPLE) n -= Math.min(n, Math.floor((t - TOPPLE) / 0.12) + 1); return n; };
const towerTop = t => { const [x, y] = pitirHead(t); return [x, y - TR + 4]; };
// Pofi tavası (dünya): sol el yukarıda, tava sola uzanır
const pofiPanC = t => [PX - 1.1 * PR - 150, FL - PR - 0.75 * PR - 18 - (t >= TOSS0 && t < TOSS0 + 0.25 ? Math.sin(seg(t, TOSS0, TOSS0 + 0.25) * Math.PI) * 50 : 0)];
const pitirPanC = t => { const fl = since(t, [THROW1 - 0.1, THROW2 - 0.1]); const up = fl < 0.35 ? Math.sin(fl / 0.35 * Math.PI) : 0; return [TX + 1.1 * TR + 150, FL - TR - (0.75 + up * 0.5) * TR - 18]; };
// --------------------------------- krepler ------------------------------------
// her krebin o anki durumu: {x,y,flip,rot,s} veya özel {drape..}
function crepeC0(t) { // Pofi'nin krebi
  if (t >= DUCK0) return null;
  const [px, py] = pofiPanC(t);
  if (t >= TOSS0 && t < TOSS1) { const k = seg(t, TOSS0, TOSS1); return { x: px, y: py - 4 * k * (1 - k) * 560, flip: k * TAU * 2, rot: 0 }; }
  if (t >= PFLIP && t < PFLIP + 0.55) { const k = seg(t, PFLIP, PFLIP + 0.55); return { x: px, y: py - 4 * k * (1 - k) * 130, flip: k * Math.PI * 2, rot: 0 }; }
  return { onPan: true };
}
function crepeC1(t) { // 1. atış → Fıstık'ın kafası → ağzı
  if (t < 4.0 || t >= EAT + 0.6) return null;
  const [px, py] = pitirPanC(t), hx = FX + 6, hy = FL - DOGH + 8;
  if (t < THROW1) return { onPan: true };
  if (t < LAND1) { const k = seg(t, THROW1, LAND1); const [x, y] = bez(E.o(k) * 0 + k, px, py, hx, hy, 520); return { x, y, flip: k * TAU * 2.5, rot: 0 }; }
  if (t < EAT) return { drape: true, x: hx, y: hy, w: 140, h: 44 };
  const k = seg(t, EAT, EAT + 0.6); const [x, y] = bez(k, hx, hy, FX - 55, FL - 70, 120); return { x, y, flip: k * TAU, rot: 0, s: 1 - k * 0.7 };
}
function crepeC2(t) { // 2. atış → lamba → Mırmır (hayalet)
  if (t < NEWC) return null;
  const [px, py] = pitirPanC(t), L = KC.lamp;
  if (t < THROW2) return { onPan: true, s: Math.min(1, (t - NEWC) / 0.15) };
  if (t < LAND2) { const k = seg(t, THROW2, LAND2); const [x, y] = bez(k, px, py, L.x, L.y - 20, 900); return { x, y, flip: k * TAU * 3, rot: 0 }; }
  if (t < DRIP) return { drape: true, x: L.x, y: L.y - 30, w: 210, h: 70 + 10 * Math.sin((t - LAND2) * 3) };
  if (t < ONCAT) { const k = E.i2(seg(t, DRIP, ONCAT)); return { x: lerp(L.x, CATX, k) + Math.sin(k * 9) * 30, y: lerp(L.y, CATY - 120, k), flip: 1.2 + Math.sin(k * 8) * 0.5, rot: Math.sin(k * 9) * 0.5 }; }
  return { ghost: true };
}
function shotPos(i, t) { // makineden fırlayan krepler
  const [f, kind, arr] = SHOTS[i]; if (t < f) return null; const [mx, my] = kcMuzzle(MX, FL);
  if (kind === 'fridge') { if (t < arr) { const k = seg(t, f, arr); const [x, y] = bez(k, mx, my, 1330, 790, 300); return { x, y, flip: k * TAU * 2 }; } return { stuck: true, x: 1330, y: 790 }; }
  if (kind === 'lamp') { const L = KC.lamp; if (t < arr) { const k = seg(t, f, arr); const [x, y] = bez(k, mx, my, L.x, L.y - 20, 260); return { x, y, flip: k * TAU * 2 }; }
    if (t < LAMPDROP) return { drape: true, x: L.x, y: L.y - 30, w: 210, h: 70 };
    if (t < FACE) { const k = E.i2(seg(t, LAMPDROP, FACE)); const fx = PX, fy = FL - PR - 30; return { x: lerp(L.x, fx, k) + Math.sin(k * 7) * 70 * (1 - k), y: lerp(L.y, fy, k), flip: 1.1 + Math.sin(k * 7) * 0.5, rot: Math.sin(k * 7) * 0.6 }; }
    return { face: true }; }
  if (kind === 'pot') { const d = dinoState(t); const tx = d ? d.x : 220, ty = FL - 300 * DS - 40; if (t < arr) { const k = seg(t, f + 0.6, arr); if (k <= 0) return upAndAway(f, t, mx, my); const [x, y] = [lerp(tx + 120, tx, k), lerp(-200, ty, E.i2(k))]; return { x, y, flip: 1.2 + Math.sin(k * 6) * 0.4 }; } return d ? { drape: true, x: tx, y: ty, w: 160, h: 48 } : null; }
  if (kind === 'prop') { const b = bidikState(t); const tx = b.x, ty = b.y - 552 * BS - 10; if (t < arr) { const k = seg(t, f + 0.6, arr); if (k <= 0) return upAndAway(f, t, mx, my); return { x: lerp(tx - 140, tx, k), y: lerp(-200, ty, E.i2(k)), flip: 1.2 }; } return { prop: true, x: tx, y: ty }; }
  // yakalama: yukarı fırlar, sonra Pıtır'ın kafasına süzülür
  const ci = +kind.slice(5), c = CATCH[ci], fallT = 1.0;
  if (t < c - fallT) return upAndAway(f, t, mx, my);
  if (t < c) { const k = seg(t, c - fallT, c); const [tx, ty] = [CATCHX[ci], FL - 2 * TR - ci * 11]; return { x: tx + Math.sin(k * 6 + ci) * 80 * (1 - k), y: lerp(-150, ty, E.i2(k)), flip: 1.25 + Math.sin(k * 6) * 0.35, rot: Math.sin(k * 6 + ci) * 0.4 * (1 - k) }; }
  return null; // kulede çizilir
}
function upAndAway(f, t, mx, my) { const k = seg(t, f, f + 0.55); if (k >= 1) return null; return { x: mx + k * 60 * Math.sin(f * 40), y: lerp(my, -900, E.o(k)), flip: k * TAU * 3 }; }
// --------------------------------- Fıstık / Mırmır / Dino / Bıdık ------------
function dogState(t) {
  let x = FX, y = FL, pose = 'dog_n', rot = 0;
  if (t >= LAND1 && t < EAT) pose = 'dog_happy';
  if (t >= EAT && t < EAT + 0.7) { pose = 'dog_o'; rot = -Math.sin(seg(t, EAT, EAT + 0.3) * Math.PI) * 0.15; }
  if (t >= EAT + 0.7 && t < 12.0) pose = 'dog_happy';
  if (t >= FIRE0 && t < DUCK1) pose = 'dog_sq';
  if (t >= TOPPLE - 0.3 && t < TOPPLE + 1.2) pose = 'dog_o';
  if (t >= TOPPLE + 1.2) { pose = 'dog_happy'; y -= hopSum(t, [TOPPLE + 1.3, TOPPLE + 1.8, TOPPLE + 2.3], 0.45, 40); }
  return { x, y, pose, rot };
}
function dinoState(t) { if (t < DINO0 || t > DINOOUT + 0.7) return null; let x = 220; if (t < DINO0 + 0.6) x = lerp(-250, 220, E.o(seg(t, DINO0, DINO0 + 0.6))); if (t > DINOOUT) x = lerp(220, -300, E.i2(seg(t, DINOOUT, DINOOUT + 0.7)));
  const run = t < DINO0 + 0.6 || t > DINOOUT; return { x, y: FL - (run ? Math.abs(Math.sin(t * 18)) * 18 : 0), pot: t >= POT, run }; }
function bidikState(t) {
  if (t < BIN0) return null;
  let x = lerp(2200, BX, E.o(seg(t, BIN0, BIN1))), y = lerp(900, BY, E.o(seg(t, BIN0, BIN1))) + Math.sin(t * 3.2) * 8;
  let hands = [[-150, -130, -150], [150, -130, 150]];
  if (t >= BIN0 && t < BIN1 + 0.2) hands = [[-230, -160, -150], [150, -130, 150]];                     // ipi çeker
  if (t >= 16.0 && t < 18.0) hands = [[-220, -300, -150], [220, -300, 150]];                         // "durun!"
  if (t >= PRESS - 0.4 && t < PRESS + 0.3) { const k = Math.sin(seg(t, PRESS - 0.4, PRESS + 0.3) * Math.PI); x -= 50 * k; hands = [[-150 - 230 * k, -130 + 150 * k, -150], [150, -130, 150]]; }
  if (t >= 21.75 && t < 24.8) hands = [[-150, -330, -150], [190, -200, 150]];                         // kafasını kaşır
  return { x, y, hands };
}
// --------------------------------- bakış --------------------------------------
function headOf(k, t) {
  switch (k) {
    case 'P': return pofiHead(t);
    case 'T': return pitirHead(t);
    case 'F': return [FX, FL - 90];
    case 'M': return [CATX, CATY - 60];
    case 'B': { const b = bidikState(t); return b ? [b.x, b.y - 260 * BS * 2] : [2000, 1100]; }
    case 'D': { const d = dinoState(t); return d ? [d.x, d.y - 120] : [0, 1400]; }
    case 'C0': { const c = crepeC0(t); return c && c.x != null ? [c.x, c.y] : pofiPanC(t); }
    case 'C1': { const c = crepeC1(t); return c && c.x != null ? [c.x, c.y] : pitirPanC(t); }
    case 'C2': { const c = crepeC2(t); return c && c.x != null ? [c.x, c.y] : c && c.onPan ? pitirPanC(t) : [CATX, CATY - 60]; }
    case 'LAMP': return [KC.lamp.x, KC.lamp.y];
    case 'LAMPC': { const c = shotPos(1, t); return c && c.x != null ? [c.x, c.y] : [KC.lamp.x, KC.lamp.y]; }
    case 'UP': return [1200, 200];
    case 'MACH': return [MX, FL - 300];
    case 'NEXT': { for (let i = 0; i < CATCH.length; i++) if (t < CATCH[i]) { const c = shotPos(4 + i, t); if (c && c.x != null && c.y > 300) return [c.x, c.y]; return [CATCHX[i], 300]; } return [900, 900]; }
    case 'SEARCH': return [lerp(500, 1300, 0.5 + 0.5 * Math.sin((t - 12.1) * 3.2)), 900];
    case 'CAM': return pitirHead(t);
  }
  return [900, 1300];
}
const LOOK = {
  P: [[0, 'C0'], [1.45, 'T'], [THROW1 - 0.2, 'C1'], [7.3, 'F'], [8.6, 'T'], [THROW2 - 0.2, 'C2'], [11.65, 'LAMP'], [12.1, 'T'], [DRIP, 'C2'], [ONCAT, 'M'], [BIN0, 'B'], [FIRE0, 'UP'], [DUCK0, 'T'], [21.0, 'B'], [23.4, 'T'], [LAMPDROP, 'LAMPC'], [FACE, 'T'], [TOPPLE, 'F'], [32.5, 'T']],
  T: [[0, 'P'], [THROW1 - 0.35, 'C1'], [7.3, 'F'], [8.2, 'P'], [10.35, 'P'], [THROW2 - 0.35, 'C2'], [11.65, 'LAMP'], [12.1, 'SEARCH'], [DRIP, 'C2'], [ONCAT, 'M'], [BIN0, 'B'], [FIRE0, 'UP'], [DUCK0, 'P'], [21.0, 'UP'], [23.4, 'NEXT'], [26.3, 'P'], [LAMPDROP, 'LAMPC'], [FACE, 'P'], [TOPPLE, 'F'], [32.75, 'CAM']],
  F: [[0, 'T'], [6.45, 'C1'], [8.2, 'T'], [11.0, 'C2'], [ONCAT, 'M'], [BIN0, 'B'], [19.0, 'UP'], [23.4, 'T'], [28.2, 'P'], [TOPPLE, 'T']],
  M: [[0, 'P'], [6.45, 'F'], [8.2, 'T'], [ONCAT, 'T'], [16.0, 'B'], [19.0, 'MACH'], [23.4, 'T'], [28.2, 'P'], [TOPPLE, 'F']],
  B: [[0, 'MACH'], [16.0, 'T'], [17.0, 'P'], [PRESS - 0.4, 'MACH'], [19.0, 'UP'], [21.75, 'P'], [23.0, 'T']],
  D: [[0, 'UP'], [20.5, 'UP'], [21.0, 'B']],
};
function lookAt(w, t) { const L = LOOK[w]; let i = 0; for (let j = 0; j < L.length; j++) if (t >= L[j][0]) i = j;
  const cur = headOf(L[i][1], t); if (i === 0) return cur; const k = E.io(seg(t, L[i][0], L[i][0] + 0.14)); if (k >= 1) return cur;
  const prv = headOf(L[i - 1][1], t); return [lerp(prv[0], cur[0], k), lerp(prv[1], cur[1], k)]; }
function lookDir(w, t, from) { const p = lookAt(w, t); const dx = p[0] - from[0], dy = p[1] - from[1], L = Math.max(1, Math.hypot(dx, dy)); return [dx / L, dy / L]; }
// --------------------------------- POFİ ---------------------------------------
function panHold(hp, t, who) {
  if (who === 'P') { if (t >= DUCK0 && t < DUCK1) return; const [hx, hy] = hp[0]; kcPan(hx, hy, -1, 0); const c = crepeC0(t); if (c && c.onPan) kcCrepe(hx - 150, hy - 14, 0.98, 1.35); }
  else { const [hx, hy] = hp[1]; kcPan(hx, hy, 1, 0); for (const c of [crepeC1(t), crepeC2(t)]) if (c && c.onPan) kcCrepe(hx + 150, hy - 14, (c.s || 1) * 0.98, 1.35); }
}
function pofiBase(t) {
  let x = PX, y = FL, hands = [[-1.1, -0.75], [1.0, 0.45]], sy = 1, rot = 0;
  if (t >= TOSS0 && t < TOSS0 + 0.3) { const k = Math.sin(seg(t, TOSS0, TOSS0 + 0.3) * Math.PI); hands = [[-1.1, -0.75 - 0.45 * k], [1.0, 0.45]]; }
  if (t >= PFLIP - 0.05 && t < PFLIP + 0.25) { const k = Math.sin(seg(t, PFLIP - 0.05, PFLIP + 0.25) * Math.PI); hands = [[-1.1, -0.75 - 0.15 * k], [1.0, 0.45]]; }
  if (t >= 1.75 && t < 4.3) hands[1] = [1.15, -0.1];                                     // anlatırken gösterir
  if (t >= DUCK0 && t < DUCK1) { sy = 1 - 0.14 * E.o(seg(t, DUCK0, DUCK0 + 0.2)) * (1 - seg(t, DUCK1 - 0.2, DUCK1)); hands = [[-0.55, -1.05], [0.55, -1.05]]; }
  if (t >= FACE && t < FACE + 0.9) { const w = Math.sin((t - FACE) * 22) * 0.3; hands = [[-1.35, -0.5 + w], [1.35, -0.5 - w]]; }
  if (t >= TOPPLE) hands = [[-1.1, -0.75], [1.0, 0.3]];
  // canlılık: nefes, baktığı yöne hafif eğilme, gülerken zıplama
  const lk = lookAt('P', t), ldx = clamp((lk[0] - x) / 400, -1, 1);
  rot += ldx * 0.06; sy *= 1 + 0.018 * Math.sin(t * 2.6);
  y -= hopSum(t, [LAND1 + 0.1, LAND1 + 0.45, ONCAT + 0.1, ONCAT + 0.45, TOPPLE + 0.2, TOPPLE + 0.55, TOPPLE + 0.9], 0.3, 22);
  if (t >= THROW1 && t < THROW1 + 0.5) rot -= 0.06 * Math.sin(seg(t, THROW1, THROW1 + 0.5) * Math.PI);
  if (t >= THROW2 && t < THROW2 + 0.6) rot -= 0.08 * Math.sin(seg(t, THROW2, THROW2 + 0.6) * Math.PI);
  const b = { x, y, rot, sy, look: lk, talk: talkLvl('P', t) };
  b.hands = hands; if (!(t >= FACE && t < FACE + 0.9)) b.hold = hp => panHold(hp, t, 'P');
  return b;
}
const POFI_EXPR = [[0, 'excited'], [TOSS1, 'happy'], [THROW1, 'shock'], [LAND1, 'laugh'], [8.6, 'happy'], [THROW2, 'shock'], [LAND2, 'excited'], [ONCAT, 'laugh'], [BIN0, 'excited'], [FIRE0, 'shock'], [DUCK0, 'scared'], [21.7, 'excited'], [23.4, 'happy'], [LAMPDROP, 'shock'], [FACE, 'strain'], [TOPPLE, 'laugh'], [32.5, 'happy']];
const POFI_IMP = [[TOSS1, 0.12], [DUCK0, 0.25], [FACE, 0.35]];
// --------------------------------- PITIR --------------------------------------
function pitirBase(t) {
  let x = pitirX(t), y = FL - pitirHop(t), hands = [[-1.0, 0.45], [1.1, -0.75]], sy = 1, rot = 0, hold = null, air = false;
  if (t < BIN0) { const fl = since(t, [THROW1 - 0.1, THROW2 - 0.1]); const up = fl < 0.35 ? Math.sin(fl / 0.35 * Math.PI) : 0; hands = [[-1.0, 0.45 - up * 0.6], [1.1, -0.75 - up * 0.5]]; hold = hp => panHold(hp, t, 'T');
    if (t >= THROW2 - 0.1 && t < THROW2 + 0.45) { y -= hopSum(t, [THROW2 - 0.05], 0.45, 70); air = true; }
    if (t >= 4.55 && t < 6.2) hands[0] = [-1.3, -0.9];                                    // "daha yükseğe!" eli yukarı
    if (t >= 12.1 && t < 13.4) hands[0] = [-0.6, -1.0]; }
  else if (t < DUCK0) { hands = [[-1.05, 0.45], [1.05, 0.45]]; if (t >= FIRE0) hands = [[-1.2, -0.6], [1.2, -0.6]]; }
  else if (t < DUCK1) { sy = 1 - 0.18 * E.o(seg(t, DUCK0, DUCK0 + 0.2)) * (1 - seg(t, DUCK1 - 0.2, DUCK1)); hands = [[-0.5, -1.05], [0.5, -1.05]]; }
  else if (t < 26.2) { hands = [[-0.75, -1.15], [0.75, -1.15]]; rot = Math.sin(t * 4) * 0.05 * Math.min(1, towerN(t) / 3); air = pitirHop(t) > 2; }
  else if (t < TOPPLE) { hands = [[-1.35, -0.3], [1.35, -0.3]]; rot = Math.sin(t * 3) * 0.06; }
  else if (t < 32.6) { rot = 0.14 * Math.sin(seg(t, TOPPLE, TOPPLE + 0.4) * Math.PI * 0.5) * (1 - seg(t, 31.8, 32.4)); hands = [[-1.2, -0.6], [1.3, -0.9]]; }
  else { const w = Math.sin(t * 9) * 0.35; hands = [[-1.0, 0.45], [1.25, -0.9 + w]]; }
  const b = { x, y, rot, sy, air, look: lookAt('T', t), talk: talkLvl('T', t), hands };
  if (hold) b.hold = hold;
  return b;
}
const PITIR_EXPR = [[0, 'excited'], [THROW1 - 0.2, 'determined'], [LAND1, 'laugh'], [7.75, 'happy'], [NEWC, 'determined'], [LAND2, 'shock'], [12.1, 'confused'], [ONCAT, 'laugh'], [BIN0, 'excited'], [FIRE0, 'shock'], [DUCK0, 'scared'], [21.7, 'confused'], [23.4, 'determined'], [26.2, 'happy'], [LAMPDROP, 'shock'], [28.4, 'laugh'], [TOPPLE, 'shock'], [31.6, 'laugh'], [32.7, 'excited']];
const PITIR_IMP = [[THROW2 + 0.4, 0.25], [DUCK0, 0.25], ...CATCH.map(c => [c, 0.14])];
defineChar('pofi', pofiBase, POFI_EXPR, POFI_IMP);
defineChar('pitir', pitirBase, PITIR_EXPR, PITIR_IMP);
// --------------------------------- çizimler -----------------------------------
function drawCrepeState(c, t) { if (!c) return;
  if (c.drape) { kcDrape(c.x, c.y, c.w, c.h, t); return; }
  if (c.stuck) { X.save(); X.translate(c.x, c.y); X.rotate(0.12); kcCrepe(0, 0, 1.05, 0.15, 0); X.restore(); const dr = seg(t, 19.3, 22) * 30; withAlpha(0.8, () => ell(c.x - 20, c.y + 60 + dr, 7, 12, '#f0b450', 3)); return; }
  if (c.prop) { X.save(); X.translate(c.x, c.y); X.scale(1, 0.3); X.rotate(t * 28); kcCrepe(0, 0, 1.05, 0, 0); X.restore(); return; }
  if (c.ghost || c.face || c.onPan) return;
  kcCrepe(c.x, c.y, c.s || 1, c.flip || 0, c.rot || 0);
}
function drawDog(t) { const d = dogState(t); let pose = d.pose;
  if (['dog_n', 'dog_o', 'dog_pant'].includes(pose)) { const dir = lookDir('F', t, [d.x, d.y - 80]); if (Math.abs(dir[0]) > 0.35) pose += dir[0] < 0 ? '_L' : '_R'; }
  shadow(d.x, FL + 4, FL - d.y, 95); drawSprite(pose, d.x, d.y, DOGH, { rot: d.rot || 0 }); }
function drawCat(t) {
  if (t >= ONCAT) { const sq = 1 - 0.25 * Math.sin(seg(t, ONCAT, ONCAT + 0.25) * Math.PI); X.save(); X.translate(CATX, CATY); X.scale(1, sq); kcGhost(0, 0, t, lookDir('M', t, [CATX, CATY - 60])[0]); X.restore(); return; }
  let pose = 'cat_open'; if (t >= LAND1 && t < 9.0) pose = 'cat_wide'; if (t >= LAND2 && t < DRIP) pose = 'cat_annoy'; if (t >= DRIP) pose = 'cat_wide';
  const dir = lookDir('M', t, [CATX, CATY - 60]); if (Math.abs(dir[0]) > 0.3) pose += dir[0] < 0 ? '_L' : '_R'; drawSprite(pose, CATX, CATY, CATH, {}); }
function drawBidik(t) { const b = bidikState(t); if (!b) return; const dir = lookDir('B', t, [b.x, b.y - 260 * BS * 2]);
  const st = { look: [dir[0] * 20, dir[1] * 16], eyes: (t % 3.3) < 0.12 ? 'blink' : 'open', wide: t >= FIRE0 && t < 20.5, brow: 6, worry: t >= 21.75 && t < 25, amp: ampOf('B', t), mouth: t >= FIRE0 && t < 20.5 ? 'wavy' : 'flat', prop: t * 28, hands: b.hands, front: false, sweat: t >= 21.75 && t < 25 };
  drawSVG(bidikSVG(st), b.x, b.y, BS, 0); }
function drawDino(t) { const d = dinoState(t); if (!d) return; const dir = lookDir('D', t, [d.x, d.y - 100]); const st = { look: [dir[0] * 10, dir[1] * 8], eyes: d.run ? 'happy' : 'open', mouth: 'smile', arm: d.pot ? -80 : -30, tail: Math.sin(t * (d.run ? 14 : 3)) * 12, rot: d.run ? Math.sin(t * 18) * 0.06 : 0 };
  shadow(d.x, FL + 4, FL - d.y, 80); drawSVG(dinoSVG(st), d.x, d.y, DS);
  if (d.pot) { const k = E.back(seg(t, POT, POT + 0.25)); kcPot(d.x, d.y - 300 * DS + 30, 0.75 * k); } }
function drawMachine(t) { if (t < BIN0) return; const x = lerp(2250, MX, E.o(seg(t, BIN0 + 0.1, BIN1 + 0.1)));
  const fired = SHOTS.filter(s => t >= s[0]).length, lastF = since(t, SHOTS.map(s => s[0]));
  if (t < BIN1 + 0.2) { const b = bidikState(t); line(b.x - 380 * BS, b.y - 160 * BS, x + 150, FL - 200, '#b07a4a', 5); }
  shadow(x, FL + 4, 0, 170, 0.22); kcMachine(x, FL, t, { shake: t >= PRESS && t < FIRE0 ? 1 : t >= FIRE0 && t < 19.9 ? 0.5 : 0, recoil: lastF < 0.08 ? 1 - lastF / 0.08 : 0, press: t >= PRESS && t < PRESS + 0.25, left: 10 - fired, gauge: t < PRESS ? 0.1 : Math.min(1, (t - PRESS) / 0.5) * (t < 20.5 ? 1 : 0.2) });
  for (const s of SHOTS) { const [mx, my] = kcMuzzle(MX, FL); if (t >= s[0] && t < s[0] + 0.3) withAlpha(1 - (t - s[0]) / 0.3, () => circ(mx, my - 30 - (t - s[0]) * 200, 40 + (t - s[0]) * 150, '#ffffff', 0)); } }
function drawTower(t, q) {
  const n = towerN(t); if (n <= 0) return; const [hx] = [q.x], hy = q.y - 2 * TR * (q.sy || 1) * (1 - (q.q || 0)) + 10;
  for (let i = 0; i < n; i++) { const sway = Math.sin(t * 4.2) * i * i * 0.5 + (q.rot || 0) * i * 30; kcCrepeFlat(hx + sway, hy - i * 11, 1.0); }
}
function drawTopple(t) { if (t < TOPPLE) return; const n0 = CATCH.length; const [tx, ty] = towerTop(TOPPLE);
  for (let i = 0; i < n0; i++) { const st = TOPPLE + (n0 - 1 - i) * 0.12, k = seg(t, st, st + 0.45); if (k <= 0 || k >= 1) continue; const [x, y] = bez(k, tx + 20, ty - i * 11, FX - 60, FL - 75, 160); kcCrepe(x, y, 0.9 - k * 0.3, k * TAU * 1.5, 0); } }
// --------------------------------- altyazı ------------------------------------
const SUBCOL = { P: '#5ff0dc', T: '#ff9ec4', B: '#c7a4ff' };
function subtitle(t) {
  const L = LINES.find(L => t >= L.t - 0.05 && t < L.t + L.d + 0.3); if (!L) return;
  const k = seg(t, L.t - 0.05, L.t + 0.1), out = seg(t, L.t + L.d + 0.15, L.t + L.d + 0.3); const rows = L.txt.split('|');
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1 - out; X.translate(W / 2, 1560); X.scale(0.85 + 0.15 * E.back(k), 0.85 + 0.15 * E.back(k));
  X.font = 'bold 66px PoppinsB, DejaVu Sans, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  rows.forEach((r, i) => { const y = (i - (rows.length - 1) / 2) * 84; X.lineWidth = 16; X.strokeStyle = '#1B1B1F'; X.strokeText(r, 0, y); X.fillStyle = '#ffffff'; X.fillText(r, 0, y); });
  X.fillStyle = SUBCOL[L.who]; X.strokeStyle = '#1B1B1F'; X.lineWidth = 6; X.beginPath(); X.roundRect(-70, rows.length * 42 + 6, 140, 16, 8); X.fill(); X.stroke(); X.restore();
}
// --------------------------------- kamera -------------------------------------
function cam(t) {
  let c;
  if (t < 1.6) c = kf(t, [[0, [460, 1170, 1.6]], [0.7, [460, 1130, 1.6]], [1.6, [460, 1230, 1.7], 'io']]);
  else if (t < 6.3) c = kf(t, [[1.6, [740, 1290, 1.45]], [6.3, [745, 1295, 1.5]]]);
  else if (t < 10.3) c = kf(t, [[6.3, [900, 1170, 1.2]], [10.3, [905, 1180, 1.24]]]);
  else if (t < BIN0) c = kf(t, [[10.3, [920, 1060, 1.1]], [ONCAT, [920, 1080, 1.12]], [BIN0, [925, 1090, 1.15]]]);
  else if (t < 19.0) c = kf(t, [[BIN0, [1680, 1150, 1.45]], [19.0, [1680, 1150, 1.52]]]);
  else if (t < 21.7) c = kf(t, [[19.0, [1000, 1080, 0.6]], [21.7, [1000, 1090, 0.62]]]);
  else if (t < 23.4) c = kf(t, [[21.7, [1680, 1120, 1.45]], [23.4, [1680, 1120, 1.52]]]);
  else if (t < 27.5) c = kf(t, [[23.4, [860, 1200, 1.25]], [27.5, [860, 1210, 1.28]]]);
  else if (t < TOPPLE) c = kf(t, [[27.5, [720, 1250, 1.45]], [TOPPLE, [720, 1260, 1.5]]]);
  else c = kf(t, [[TOPPLE, [1080, 1260, 1.5]], [T_END, [1060, 1280, 1.6]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
addShake(PRESS, 6, 0.5); addShake(FIRE0, 14, 1.0); addShake(FACE, 5, 0.2); addShake(THROW2 + 0.4, 4, 0.2);
// --------------------------------- ses ----------------------------------------
cue(0.0, 'sizzle', 0.35, 1.0); cue(TOSS0, 'whoosh', 0.5, 1.2); cue(TOSS1, 'plop', 0.7, 1.1); cue(TOSS1 + 0.05, 'ding', 0.4, 1.3); cue(PFLIP, 'whoosh', 0.3, 1.5); cue(PFLIP + 0.55, 'plop', 0.4, 1.3);
cue(THROW1, 'whoosh_big', 0.5, 1.2); cue(LAND1, 'squish', 0.7); cue(LAND1 + 0.1, 'boing_small', 0.4); cue(EAT, 'gulp', 0.7); cue(EAT + 0.15, 'munch', 0.6); cue(EAT + 0.8, 'bark', 0.5, 1.1);
cue(NEWC, 'sizzle', 0.4); cue(THROW2 - 0.05, 'jump', 0.4); cue(THROW2, 'whoosh_big', 0.6, 0.9); cue(LAND2, 'squish', 0.6, 0.8); cue(LAND2 + 0.05, 'creak', 0.3, 1.4); cue(DRIP, 'slide_up', 0.3, 0.6); cue(ONCAT, 'squish', 0.6, 1.1); cue(ONCAT + 0.2, 'meow', 0.6, 0.9);
cue(BIN0, 'whoosh', 0.4, 0.8); for (let i = 0; i < 4; i++) cue(BIN0 + 0.1 + i * 0.2, 'creak', 0.25, 1 + i * 0.1); cue(BIN1, 'thud', 0.4, 1.2);
cue(PRESS, 'button', 0.7); cue(PRESS + 0.05, 'rumble', 0.5); cue(PRESS + 0.1, 'shake', 0.5);
SHOTS.forEach((s, i) => cue(s[0], 'catapult', 0.4, 1 + (i % 3) * 0.12)); cue(19.3, 'squish', 0.5); cue(19.55, 'squish', 0.4, 0.8); cue(DINO0, 'scramble', 0.4, 1.4); cue(POT, 'tink', 0.5); cue(20.7, 'plop', 0.5); cue(21.3, 'squish', 0.5, 1.2);
CATCH.forEach((c, i) => cue(c, 'plop', 0.5, 1 + i * 0.07)); cue(26.25, 'cheer_chime', 0.4);
cue(LAMPDROP, 'slide_up', 0.3, 0.7); cue(FACE, 'squish', 0.8, 0.9); cue(FACE + 0.1, 'mmph', 0.4); cue(TOPPLE, 'creak', 0.4); for (let i = 0; i < 7; i++) cue(TOPPLE + 0.3 + i * 0.12, 'munch', 0.35, 1 + i * 0.05); cue(TOPPLE + 1.3, 'bark', 0.5, 1.2); cue(IRIS, 'iris', 0.5);
const MUSIC = [
  { t0: 0, t1: 1.5, style: 'none' }, { t0: 1.5, t1: BIN0, style: 'happy' }, { t0: BIN0, t1: PRESS, style: 'sneaky' }, { t0: PRESS, t1: 26.2, style: 'frantic' },
  { t0: 26.2, t1: TOPPLE, style: 'happy' }, { t0: TOPPLE, t1: T_END, style: 'sweet' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
// --------------------------------- sahne --------------------------------------
function drawAt(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const c = cam(t);
  X.fillStyle = '#ffdcae'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  kitchenBack(t, c);
  kcCounterTop(t, 5);
  kcFloorBack(t);
  kcLamp(t, Math.sin(t * 1.3) * 0.02 + (t > LAND2 && t < LAND2 + 1.2 ? Math.sin((t - LAND2) * 10) * 0.06 * (1 - seg(t, LAND2, LAND2 + 1.2)) : 0));
  // lambaya/buzdolabına yapışan krepler
  const c2 = crepeC2(t); if (c2 && c2.drape) drawCrepeState(c2, t);
  for (let i = 0; i < 2; i++) { const s = shotPos(i, t); if (s && (s.drape || s.stuck)) drawCrepeState(s, t); }
  drawCat(t);
  drawMachine(t);
  const p = evalChar('pofi', t), q = evalChar('pitir', t);
  shadow(p.x, FL + 4, FL - p.y, 130); shadow(q.x, FL + 4, FL - q.y, 110);
  drawDog(t);
  drawBall('pitir', t, q); drawTower(t, q);
  drawBall('pofi', t, p);
  // Pofi tava kask (eğilince)
  if (t >= DUCK0 && t < DUCK1) { const k = E.back(seg(t, DUCK0, DUCK0 + 0.2)); X.save(); X.translate(p.x, p.y - 2 * PR * (p.sy || 1) + 18); X.scale(k, k); X.beginPath(); X.ellipse(0, 0, 100, 34, 0, Math.PI, TAU); X.closePath(); sty(lgrad(0, -40, 0, 0, ['#5a5f6e', '#22242c']), 7); X.fill(); X.stroke(); line(95, -6, 190, -30, OL, 16); line(95, -6, 190, -30, '#3a3a48', 9); X.restore(); }
  // suratta krep
  if (t >= FACE) { const a = ampOf('P', t), sq = E.back(seg(t, FACE, FACE + 0.15)); X.save(); X.translate(p.x, p.y - PR * (p.sy || 1) - 6); X.scale(sq * (1 + a * 0.04), sq); kcDrape(0, -14, 196, 62 + a * 8, t); X.restore(); }
  drawDino(t);
  drawBidik(t);
  kcFloorFront(t, t >= 20.0);
  // uçan krepler
  drawCrepeState(crepeC0(t), t); { const c1 = crepeC1(t); drawCrepeState(c1, t); } if (c2 && !c2.drape) drawCrepeState(c2, t);
  for (let i = 0; i < SHOTS.length; i++) { const s = shotPos(i, t); if (s && !(s.drape && i < 2) && !s.stuck) drawCrepeState(s, t); }
  drawTopple(t);
  // efektler
  impactBurst(FX, FL - DOGH, LAND1, t, 60, '#fff36a', 0.25); impactBurst(KC.lamp.x, KC.lamp.y, LAND2, t, 70, '#fff36a', 0.25); impactBurst(CATX, CATY - 80, ONCAT, t, 70, '#ffffff', 0.25);
  crumbs(FX - 50, FL - 70, EAT + 0.2, t, 8, 5); crumbs(FX - 50, FL - 70, TOPPLE + 0.5, t, 10, 9);
  for (const c of CATCH) impactBurst(pitirX(c), FL - 2 * TR - 10, c, t, 40, '#fff6a0', 0.2);
  impactBurst(PX, FL - PR - 20, FACE, t, 80, '#ffffff', 0.25); sparkles(towerTop(t)[0], towerTop(t)[1] - towerN(t) * 11, 26.25, t, 7, 120);
  if (t >= FACE + 0.4 && t < TOPPLE) for (let i = 0; i < 3; i++) withAlpha(0.8 * (Math.sin(t * 30) > 0 ? 1 : 0.3), () => line(PX + 120 + i * 16, 1210 - i * 12, PX + 146 + i * 20, 1190 - i * 16, '#1B1B1F', 6));
}
function drawFrame(t) {
  drawAt(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t > FIRE0 && t < FIRE0 + 0.9) speedLinesScreen(t, 0.3, -Math.PI / 2);
  grade(t, 0);
  subtitle(t);
  if (t > IRIS) { const c = cam(t); const [sx, sy] = toScreen(c, pitirX(t), FL - TR); iris(sx, sy, lerp(1400, 0, E.io(seg(t, IRIS, T_END - 0.1)))); }
}
function renderFrame(f) { const t = f / FPS, fast = (t > FIRE0 - 0.05 && t < 20.0) || (t > TOSS0 && t < TOSS1); renderBlurred(drawFrame, t, CUTS, fast ? 8 : 4); }
window.renderFrame = renderFrame;
const SPRN = ['dog_n', 'dog_sq', 'dog_o', 'dog_happy', 'dog_pant', 'dog_n_L', 'dog_n_R', 'dog_o_L', 'dog_o_R',
  'cat_open', 'cat_annoy', 'cat_wide', ...['open', 'annoy', 'wide'].flatMap(n => ['cat_' + n + '_L', 'cat_' + n + '_R'])];
SPRN.push('P_body', 'T_body', 'T_back');
for (const n of ['neutral', 'shock', 'determined', 'confused', 'happy', 'scared', 'strain', 'laugh', 'excited']) SPRN.push('P_' + n + '_f');
for (const n of ['neutral', 'happy', 'scared', 'determined', 'strain']) for (let k = 0; k < 4; k++) SPRN.push(`P_${n}_o${k}_f`);
for (const n of ['excited', 'determined', 'happy', 'scared', 'shock', 'confused', 'laugh', 'neutral']) SPRN.push('T_' + n + '_f');
for (const n of ['excited', 'determined', 'shock', 'happy', 'scared', 'confused']) for (let k = 0; k < 4; k++) SPRN.push(`T_${n}_o${k}_f`);
loadSprites('sprites', SPRN, () => document.fonts.load('66px PoppinsB').then(() => { window.ready = true; }));
