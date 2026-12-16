'use strict';
// ===========================================================================
//  ÇİZGİ ATÖLYE × Pip&Grim motoru: "LİMONATA SAVAŞI" — 34 s, seslendirmeli + altyazılı
//  Pofi'nin standı (sol) vs Pıtır'ın standı (sağ), ortada müşteri Fıstık (ağzında bozuk para).
//  Limon topu → fiyat savaşı → buz kulesi → Bıdık'ın makinesi → KABUM, limon yağmuru → havuz limonata olur,
//  Dino pipetle içer, Fıstık havuza atlar, parası uçup Mırmır'a gider → "kazanan kedi".
//  Herkes konuşana/olaya bakar (LOOK tabloları).
// ===========================================================================
const T_END = 34.0; window.T_TOTAL = T_END;
const PR = SPEC.pofi.R, TR = SPEC.pitir.R, LANE = GAR.lane, WATER = GAR.pool.water;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const hopSum = (t, L, d, h) => { let y = 0; for (const a of L) if (t >= a && t < a + d) { const u = (t - a) / d; y = Math.max(y, 4 * u * (1 - u) * h); } return y; };
const since = (t, L) => { let b = 1e9; for (const a of L) if (t >= a) b = Math.min(b, t - a); return b; };
const stepv = (t, L) => { let v = L[0][1]; for (const [a, x] of L) if (t >= a) v = x; return v; };
function reach(bx, by, R, tx, ty, mx = 1.8) { let dx = (tx - bx) / R, dy = (ty - (by - R)) / R; const L = Math.hypot(dx, dy); if (L > mx) { dx *= mx / L; dy *= mx / L; } return [dx, dy]; }
// --------------------------------- yerleşim -----------------------------------
const PX = 2080, TX = 2800, FX0 = 2430, BH = { x: 3225, y: 1540 };
const STP = { x: 1850, top: 1450, can: 1170 }, STT = { x: 3030, top: 1450, can: 1170 };
const MACH = { x: 3040 }, DINO = { x: 3650 };
const DOGH = 150, CATH = 135, BS = 0.38, DS = 0.55;
// --------------------------------- replikler ----------------------------------
const LINES = [
  { id: 't1', who: 'T', t: 1.5, txt: 'Limonata savaşı başladı!' },
  { id: 'p1', who: 'P', t: 3.5, txt: 'Benim limonatam bir lira.' },
  { id: 't2', who: 'T', t: 5.3, txt: 'Benimki yarım lira!' },
  { id: 'p2', who: 'P', t: 8.2, txt: 'Bende buz var, buz!' },
  { id: 't3', who: 'T', t: 10.2, txt: 'Bıdık! Makineyi getir!' },
  { id: 'b1', who: 'B', t: 13.4, txt: 'Teknik olarak dünyanın|en hızlı limonatası!' },
  { id: 'p3', who: 'P', t: 16.9, txt: 'Bu kadar hızlı olmasın ama...' },
  { id: 't4', who: 'T', t: 19.6, txt: 'Kaçııın!' },
  { id: 't5', who: 'T', t: 24.6, txt: 'Havuz limonata oldu!' },
  { id: 'b2', who: 'B', t: 28.6, txt: 'Teknik olarak...|kazanan kedi.' },
];
for (const L of LINES) L.d = AMP[L.id].length / 60;
window.VOICE = LINES.map(L => ({ t: L.t, f: `episodes/limonata/voice/${L.id}.wav`, g: L.who === 'B' ? 1.0 : 0.95 }));
function ampOf(who, t) { for (const L of LINES) if (L.who === who && t >= L.t && t < L.t + L.d) return AMP[L.id][Math.floor((t - L.t) * 60)] || 0; return 0; }
function talkLvl(who, t) { for (const L of LINES) if (L.who === who && t >= L.t - 0.02 && t < L.t + L.d + 0.02) { const a = ampOf(who, t); return a < 0.12 ? 0 : a < 0.4 ? 1 : a < 0.7 ? 2 : 3; } return null; }
// --------------------------------- olay zamanları -----------------------------
const FIRE = 0.5, SPLAT = 0.9, SLAP = 5.75, ICE = [7.0, 7.3, 7.6, 7.9];
const BIDIN = 11.8, BDROP = 12.9, MON = 14.6, CUPS = [14.9, 15.3, 15.7], SWELL = 18.7, BOOM = 19.4, SOUR = 20.6;
const RUN0 = 21.9, JUMP = 23.2, SPL = 23.6, COIN1 = 24.3, MEOW = 27.0, SLEEP = 31.0, IRIS = 32.6;
const CUTS = [1.4, 3.4, 5.2, 6.8, 10.0, 11.7, 13.3, 16.8, 20.5, 21.8, 26.3, 28.4, 30.9];
// --------------------------------- limonlar -----------------------------------
const NL = 34, LEM = [];
for (let i = 0; i < NL; i++) { const h = k => hash(i * 13 + k); const pool = i % 4 !== 0;
  LEM.push({ t0: BOOM + i * 0.014, d: 0.8 + h(1) * 0.9, x1: pool ? 3420 + h(2) * 880 : 2250 + h(2) * 1000, y1: pool ? WATER + h(3) * 90 : LANE + 10 + h(3) * 70, hh: 380 + h(4) * 650, pool, r0: h(5) * 6 }); }
function lemonAt(L, t) { if (t < L.t0) return null; const k = Math.min(1, (t - L.t0) / L.d); const x = lerp(MACH.x, L.x1, k), y = lerp(1330, L.y1, k) - 4 * k * (1 - k) * L.hh; return { x, y, k, rot: L.r0 + k * 9 }; }
// --------------------------------- Fıstık -------------------------------------
function dogState(t) {
  let x = FX0, y = LANE, pose = 'dog_n', flip = false, rot = 0, sx = 1, sy = 1, inPool = false;
  if (t >= 9.0) x = lerp(FX0, 2390, E.sm(seg(t, 9.0, 9.6)));
  if (t >= 16.0) { const h = hops(t, { t0: 16.0, t1: 16.6, x0: 2390, x1: 2580, n: 3, h: 30, y0: LANE, y1: LANE }); x = h.x; y = h.y; }
  if (t >= BOOM && t < BOOM + 0.5) y -= hopSum(t, [BOOM], 0.5, 120);
  if (t >= RUN0) { const h = hops(t, { t0: RUN0, t1: JUMP, x0: 2580, x1: 3330, n: 5, h: 60, y0: LANE, y1: LANE }); x = h.x; y = h.y; pose = 'dog_side'; }
  if (t >= JUMP) { const a = arc(t, JUMP, SPL, 3330, LANE, 3480, WATER + 70, 260); x = a.x; y = a.y; rot = a.k * 0.6; pose = 'dog_happy'; }
  if (t >= SPL) { inPool = true; x = 3480 + Math.sin((t - SPL) * 1.3) * 20; y = WATER + 70 + Math.sin(t * 3) * 6 - hopSum(t, [SPL], 0.4, -30); rot = Math.sin(t * 2) * 0.05; pose = 'dog_happy'; }
  // pozlar
  if (t < RUN0) {
    if (since(t, [3.7, 8.6]) < 1.2) pose = 'dog_happy';
    if (t >= 9.6 && t < 10.2) pose = 'dog_pant';
    if (t >= 16.6 && t < BOOM) pose = 'dog_pant';
    if (t >= BOOM && t < RUN0) pose = 'dog_o';
    if (t >= 9.0 && t < 9.6 || t >= 16.0 && t < 16.6) { pose = 'dog_side'; flip = t < 10; }
  }
  return { x, y, pose, flip, rot, sx, sy, inPool, coin: t < JUMP + 0.2 };
}
function dogMouth(t) { const d = dogState(t); return [d.x + (d.pose === 'dog_side' ? (d.flip ? -40 : 40) : 0), d.y - DOGH * 0.3]; }
// --------------------------------- Bıdık --------------------------------------
function bidikState(t) {
  if (t < BIDIN) return null;
  let x, y, hands = [[-150, -130, -150], [150, -130, 150]], carry = false;
  if (t < BDROP) { const k = E.o(seg(t, BIDIN, BDROP)); x = lerp(3700, MACH.x, k); y = lerp(380, 1450 - 250 - 20, k) + Math.sin(t * 9) * 6; carry = true; hands = [[-70, 60, -150], [70, 60, 150]]; }
  else { const k = E.io(seg(t, BDROP, 13.4)); x = lerp(MACH.x, BH.x, k); y = lerp(1180, BH.y, k) + Math.sin(t * 3.2) * 10; }
  if (t >= 13.4 && t < 16.8) hands = [[-270, -250, -150], [150, -120, 150]];
  if (t >= BOOM && t < BOOM + 1.2) { x += 40 * E.o(seg(t, BOOM, BOOM + 0.4)); hands = [[-200, -330, -150], [200, -330, 150]]; }
  if (t >= 28.6 && t < 31) hands = [[-240, -300, -150], [240, -300, 150]];
  return { x, y, hands, carry, rot: t >= BOOM && t < BOOM + 0.8 ? 0.25 * Math.sin((t - BOOM) * 18) * Math.exp(-(t - BOOM) * 3) : 0 };
}
// --------------------------------- Mırmır / Dino ------------------------------
function catState(t) {
  let pose = 'cat_sleep', y = STT.can - hopSum(t, [BOOM], 0.6, 140);
  if (t >= BOOM) pose = 'cat_wide';
  if (t >= 21.8) pose = 'cat_open';
  if (t >= COIN1) pose = 'cat_paw';
  if (t >= 26.4) pose = 'cat_annoy';
  if (t >= MEOW && t < MEOW + 0.7) pose = 'cat_meow';
  if (t >= SLEEP) pose = 'cat_sleep';
  return { x: STT.x, y, pose };
}
function ringY(t) { let y = WATER + Math.sin(t * 2.2) * 5; for (const a of [SPL, 21.2]) { const u = t - a; if (u > 0 && u < 1.2) y += 14 * Math.exp(-u * 4) * Math.cos(u * 14); } return y; }
// --------------------------------- bakış (kim kime) ---------------------------
function headOf(k, t) {
  switch (k) {
    case 'P': return [PX, LANE - PR];
    case 'T': return [TX, LANE - TR];
    case 'F': { const d = dogState(t); return [d.x, d.y - DOGH * 0.55]; }
    case 'B': { const b = bidikState(t); return b ? [b.x, b.y - 260 * BS] : [3500, 600]; }
    case 'M': return [STT.x, STT.can - 70];
    case 'D': return [DINO.x, ringY(t) - 90];
    case 'MACH': return [MACH.x, 1330];
    case 'POOL': return [3800, WATER];
    case 'SKY': return [3300, 700];
    case 'ICE': return [STP.x + 140, 1300];
    case 'LEMON': { const p = hookLemon(t); return p ? [p.x, p.y] : [2400, 1400]; }
    case 'CUP': return [2400, 1500];
    case 'COIN': { const c = coinState(t); return c ? [c.x, c.y] : [STT.x, STT.can]; }
    case 'SIGN': return [STT.x, 1530];
  }
  return [2500, 1400];
}
const LOOK = {
  P: [[0, 'ICE'], [0.55, 'LEMON'], [1.4, 'T'], [3.4, 'F'], [5.2, 'T'], [6.9, 'ICE'], [8.4, 'F'], [10.0, 'T'], [11.7, 'B'], [14.6, 'MACH'], [16.8, 'MACH'], [BOOM, 'SKY'], [21.8, 'POOL'], [26.3, 'M'], [28.5, 'B'], [30.9, 'M']],
  T: [[0, 'P'], [1.4, 'P'], [3.4, 'P'], [5.2, 'F'], [5.6, 'SIGN'], [6.0, 'F'], [6.9, 'ICE'], [8.2, 'P'], [10.0, 'SKY'], [11.7, 'B'], [14.6, 'MACH'], [16.8, 'P'], [18.6, 'MACH'], [BOOM, 'SKY'], [21.8, 'POOL'], [26.3, 'M'], [28.5, 'B'], [30.9, 'M']],
  F: [[0, 'P'], [0.6, 'LEMON'], [1.4, 'T'], [3.4, 'P'], [5.2, 'T'], [6.9, 'ICE'], [8.2, 'P'], [10.0, 'T'], [11.7, 'B'], [13.4, 'B'], [14.6, 'MACH'], [15.8, 'CUP'], [16.8, 'P'], [18.6, 'MACH'], [BOOM, 'SKY'], [21.0, 'POOL'], [SPL, 'D'], [26.3, 'M'], [28.5, 'B'], [30.9, 'M']],
  B: [[0, 'MACH'], [13.4, 'F'], [14.6, 'MACH'], [16.8, 'P'], [18.6, 'MACH'], [BOOM, 'SKY'], [21.8, 'POOL'], [26.3, 'M']],
  M: [[0, 'P'], [BOOM, 'SKY'], [21.8, 'POOL'], [23.5, 'COIN'], [26.3, 'P'], [28.5, 'B'], [30.9, 'P']],
  D: [[0, 'T'], [BOOM, 'SKY'], [20.2, 'SKY'], [22.5, 'F'], [24.6, 'T'], [26.3, 'M'], [28.5, 'B'], [30.9, 'M']],
};
function lookAt(who, t) { return headOf(stepv(t, LOOK[who]), t); }
function lookDir(who, t, from) { const p = lookAt(who, t); const dx = p[0] - from[0], dy = p[1] - from[1], L = Math.max(1, Math.hypot(dx, dy)); return [dx / L, dy / L]; }
// --------------------------------- POFİ ---------------------------------------
function hookLemon(t) { if (t < FIRE || t >= SPLAT + 1.1) return null;
  if (t < SPLAT) { const a = arc(t, FIRE, SPLAT, 3110, 1390, PX - 10, LANE - PR - 20, 200); return { x: a.x, y: a.y, rot: a.k * 8, stuck: false }; }
  if (t < SPLAT + 0.7) return { x: PX - 10, y: LANE - PR - 20 + (t - SPLAT) * 30, rot: 0.3, stuck: true };
  const k = seg(t, SPLAT + 0.7, SPLAT + 1.1); return { x: PX - 10 - k * 30, y: lerp(LANE - PR, LANE - 20, E.i2(k)), rot: 0.3 + k * 3, stuck: false }; }
function pofiBase(t) {
  let x = PX, y = LANE, rot = 0, hands = null, hold = null, air = false;
  // 0–0.9: sürahiden bardağa döküyor
  if (t < SPLAT) { hands = [reach(x, y, PR, STP.x + 120, 1330), [1.05, 0.45]]; hold = (hp) => pitcher(hp[0][0], hp[0][1], -0.9); }
  if (t >= SPLAT && t < SPLAT + 0.5) { x -= 30 * Math.sin(seg(t, SPLAT, SPLAT + 0.5) * Math.PI); rot = -0.12 * Math.sin(seg(t, SPLAT, SPLAT + 0.5) * Math.PI); hands = [[-1.3, -0.5], [1.3, -0.5]]; }
  // P1: bardağı Fıstık'a uzatır
  if (t >= 3.5 && t < 5.4) { const k = E.back(seg(t, 3.5, 3.8)); hands = [[-1.05, 0.45], [lerp(1.05, 1.55, k), lerp(0.45, -0.1, k)]]; hold = (hp) => glass(hp[1][0], hp[1][1] - 10, 0.9, 1); }
  // buz kulesi
  if (t >= 6.9 && t < 8.2) { const ph = since(t, ICE); const up = t < ICE[0] ? 1 : ph < 0.3 ? 1 - ph / 0.3 * 0.5 : 1; hands = [reach(x, y, PR, STP.x + 140, 1250 - up * 60 - iceH(t)), [1.05, 0.45]]; hold = (hp) => { if (ph > 0.12 && ph < 0.3 || t < ICE[0] + 0.1) iceCube(hp[0][0], hp[0][1] + 18, 0.8, 0); }; }
  if (t >= 8.2 && t < 10.0) hands = [reach(x, y, PR, STP.x + 140, 1250 - iceH(t)), [1.0, 0.75]];
  if (t >= 10.2 && t < 11.7) hands = [[-0.9, 0.7], [0.9, 0.7]];
  // P3: tedirgin
  if (t >= 16.9 && t < BOOM) hands = [[-0.55, -0.05], [0.55, -0.05]];
  if (t >= BOOM && t < SOUR) { const k = Math.sin(seg(t, BOOM, BOOM + 0.5) * Math.PI); hands = [[-0.5, -1.05], [0.5, -1.05]]; y += 0; rot = 0; }
  if (t >= SOUR && t < 21.8) { x += Math.sin(t * 70) * 4 * (1 - seg(t, SOUR, 21.8)); hands = [[-0.85, 0.15], [0.85, 0.15]]; }
  if (t >= 21.8 && t < 26.3) hands = [[-1.0, 0.6], [1.0, 0.6]];
  if (t >= 30.9) hands = [[-0.45, 0.55], [0.45, 0.55]];
  const lk = lookAt('P', t);
  const b = { x, y, rot, air, look: lk, faceX: 0, talk: talkLvl('P', t) };
  if (hands) b.hands = hands; if (hold) b.hold = hold;
  if (t >= BOOM && t < BOOM + 0.6) { b.sy = 1 - 0.18 * Math.sin(seg(t, BOOM, BOOM + 0.6) * Math.PI); }
  return b;
}
function pofiMouth(t) { const b = pofiBase(t), k = PR / 221.5; return [b.x, b.y - PR + (585 - 729) * k + PR]; }
const POFI_EXPR = [[0, 'neutral'], [SPLAT, 'shock'], [1.4, 'determined'], [3.4, 'neutral'], [5.2, 'shock'], [5.8, 'determined'], [8.2, 'happy'], [10.0, 'confused'], [11.7, 'shock'], [13.4, 'confused'],
  [16.8, 'scared'], [BOOM, 'shock'], [SOUR, 'strain'], [21.8, 'confused'], [22.6, 'shock'], [26.3, 'confused'], [28.5, 'sad'], [30.9, 'strain']];
const POFI_IMP = [[SPLAT, 0.4], [BOOM, 0.35], [SOUR, 0.45], [3.5, 0.12], [8.2, 0.12]];
// --------------------------------- PITIR --------------------------------------
function pitirBase(t) {
  let x = TX, y = LANE, hands = null, rot = 0, air = false;
  if (t < FIRE + 0.2) hands = [[-1.05, 0.45], reach(x, y, TR, 3150, 1400, 1.9)];
  if (t >= 1.5 && t < 3.3) { const k = E.back(seg(t, 1.5, 1.8)); hands = [[-1.05, 0.45], [lerp(1.05, 0.9, k), lerp(0.45, -1.3, k) + Math.sin(t * 10) * 0.08]]; y -= hopSum(t, [1.55, 2.4], 0.35, 40); }
  if (t >= 5.3 && t < 6.6) { const up = t < SLAP ? E.o(seg(t, 5.3, SLAP - 0.1)) : 0; hands = [[-1.05, 0.45], reach(x, y, TR, STT.x - 80, 1520 - up * 160, 1.9)]; }
  if (t >= 10.2 && t < 11.7) { hands = [[-0.35, 0.3], [0.35, 0.3]]; y -= hopSum(t, [10.25], 0.4, 30); }
  if (t >= 13.4 && t < 16.8) hands = [[-1.05, 0.45], [1.5, -0.2]];
  if (t >= SWELL && t < BOOM) hands = [[-0.5, -0.1], [0.5, -0.1]];
  if (t >= BOOM && t < 21.8) { hands = [[-0.4, -1.0], [0.4, -1.0]]; y -= hopSum(t, [19.6, 20.0, 20.4, 20.8, 21.2], 0.36, 50); air = since(t, [19.6, 20.0, 20.4, 20.8, 21.2]) < 0.36; }
  if (t >= 24.6 && t < 26.3) hands = [[-0.75, 0.05], [0.75, 0.05]];
  const b = { x, y, rot, air, look: lookAt('T', t), faceX: 0, talk: talkLvl('T', t) };
  if (hands) b.hands = hands;
  return b;
}
const PITIR_EXPR = [[0, 'excited'], [1.4, 'excited'], [3.4, 'determined'], [5.2, 'determined'], [6.8, 'shock'], [8.2, 'determined'], [10.0, 'determined'], [11.7, 'excited'], [13.4, 'happy'],
  [16.8, 'excited'], [SWELL, 'scared'], [BOOM, 'shock'], [21.8, 'shock'], [26.3, 'confused'], [30.9, 'determined']];
const PITIR_IMP = [[FIRE, 0.25], [SLAP, 0.25], [BOOM, 0.35], [1.9, 0.2], [2.75, 0.2], [10.65, 0.2]];
defineChar('pofi', pofiBase, POFI_EXPR, POFI_IMP);
defineChar('pitir', pitirBase, PITIR_EXPR, PITIR_IMP);
// --------------------------------- uçan para ----------------------------------
function coinState(t) {
  if (t >= JUMP + 0.2 && t < COIN1) { const m = [3420, LANE - 140]; const a = arc(t, JUMP + 0.2, COIN1, m[0], m[1], STT.x + 30, STT.can - 14, 380); return { x: a.x, y: a.y, rot: a.k * 12 }; }
  if (t >= COIN1) return { x: STT.x + 30, y: STT.can - 14, rot: 0 };
  return null;
}
// --------------------------------- çizim: nesneler -----------------------------
const GOLD = ['#fff3a0', '#ffd23f', '#e0a31e'];
function lemon(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.ellipse(0, 0, 34, 25, 0, 0, TAU); X.moveTo(36, -6); X.quadraticCurveTo(46, 0, 36, 6); sty(rgrad(0, 0, 36, ['#fff7a8', '#ffe03a', '#e6b81a']), 6); X.fill(); X.stroke();
  ell(-12, -9, 11, 5, 'rgba(255,255,255,.75)', 0, -0.3); poly([-30, -6, -40, -14, -26, -16], '#6ccf4f', 4); X.restore(); }
function lemonHalf(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 32, 12, '#ffe03a', 6); ell(0, -2, 24, 7, '#fff7c0', 0); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; line(0, -2, Math.cos(a) * 22, -2 + Math.sin(a) * 6, '#f2c81e', 2); } X.restore(); }
function glass(x, y, s = 1, fill = 1, tilt = 0) { X.save(); X.translate(x, y); X.rotate(tilt); X.scale(s, s);
  X.save(); X.beginPath(); X.moveTo(-30, -70); X.lineTo(30, -70); X.lineTo(24, 0); X.lineTo(-24, 0); X.closePath(); X.clip();
  X.fillStyle = 'rgba(220,245,255,.55)'; X.fillRect(-40, -80, 80, 90); X.fillStyle = lgrad(0, -60, 0, 0, ['#fff27a', '#ffd23f']); X.fillRect(-40, -70 + 70 * (1 - fill) + 8, 80, 90); X.restore();
  poly([-30, -70, 30, -70, 24, 0, -24, 0], null, 6); line(-18, -60, -14, -10, 'rgba(255,255,255,.8)', 5); lemonHalf(26, -70, 0.55); X.restore(); }
function pitcher(x, y, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); X.moveTo(-30, -60); X.lineTo(34, -60); X.lineTo(40, -70); X.lineTo(34, 30); X.lineTo(-34, 30); X.closePath(); sty(lgrad(0, -60, 0, 30, ['#fff8c0', '#ffd23f']), 6); X.fill(); X.stroke(); X.beginPath(); X.arc(-40, -15, 22, Math.PI * 0.5, Math.PI * 1.5); sty(null, 8); X.stroke(); line(-20, -45, -16, 15, 'rgba(255,255,255,.8)', 5); X.restore(); }
function iceCube(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-26, -26, 52, 52, 10, lgrad(-26, -26, 26, 26, ['#ffffff', '#c6f0ff', '#8fd8f5']), 5); poly([-14, -16, 4, -16, -14, 2], 'rgba(255,255,255,.85)', 0); X.restore(); }
function iceH(t) { return ICE.filter(a => t >= a + 0.25).length * 46; }
function coin(x, y, s = 1, rot = 0, half = false) { X.save(); X.translate(x, y); X.scale(s * Math.max(0.15, Math.abs(Math.cos(rot))), s);
  if (half) { X.beginPath(); X.arc(0, 0, 30, Math.PI * 0.5, Math.PI * 1.5); X.closePath(); } else { X.beginPath(); X.arc(0, 0, 30, 0, TAU); }
  sty(rgrad(0, 0, 32, GOLD), 6); X.fill(); X.stroke(); X.beginPath(); X.arc(0, 0, 18, half ? Math.PI * 0.5 : 0, half ? Math.PI * 1.5 : TAU); sty(null, 4, '#c98a10'); X.stroke(); ell(-10, -12, 7, 4, 'rgba(255,255,255,.8)', 0, -0.5); X.restore(); }
function stand(S, cols, half, t, slap) {
  const x0 = S.x - 160, x1 = S.x + 160;
  // direkler + tente
  for (const px of [x0 + 18, x1 - 18]) rr(px - 9, S.can, 18, S.top - S.can, 6, lgrad(px - 9, 0, px + 9, 0, ['#e8c08a', '#b07a4a']), 5);
  X.beginPath(); X.moveTo(x0 - 30, S.can + 10); X.lineTo(x0 + 10, S.can - 60); X.lineTo(x1 - 10, S.can - 60); X.lineTo(x1 + 30, S.can + 10);
  for (let i = 6; i >= 0; i--) { const xx = x0 - 30 + (i + 0.5) * (x1 - x0 + 60) / 7; X.quadraticCurveTo(xx + 20, S.can + 46, xx - (x1 - x0 + 60) / 14, S.can + 10); }
  X.closePath(); sty(cols[0], 7); X.fill(); X.save(); X.clip(); for (let i = 0; i < 7; i += 2) { const xx = x0 - 30 + i * (x1 - x0 + 60) / 7; X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(xx, S.can + 50); X.lineTo(xx + 22 + i * 2, S.can - 70); X.lineTo(xx + 70 + i * 2, S.can - 70); X.lineTo(xx + (x1 - x0 + 60) / 7, S.can + 50); X.fill(); } X.restore(); X.stroke();
  // tezgâh
  rr(x0, S.top, x1 - x0, LANE - S.top, 14, lgrad(0, S.top, 0, LANE, ['#f6d39a', '#d99f5c']), 7);
  for (let yy = S.top + 34; yy < LANE - 10; yy += 34) line(x0 + 10, yy, x1 - 10, yy, 'rgba(150,90,40,.35)', 4);
  rr(x0 - 16, S.top - 14, x1 - x0 + 32, 28, 10, lgrad(0, S.top - 14, 0, S.top + 14, [cols[1], cols[2]]), 6);
  // tabela (yazısız: para ikonu)
  const sw = slap ? 0.25 * Math.exp(-slap * 6) * Math.sin(slap * 30) : 0;
  X.save(); X.translate(S.x, S.top + 40); X.rotate(sw); rr(-62, 0, 124, 96, 12, '#ffffff', 6); coin(0, 48, 1.15, 0, half); X.restore();
  shadow(S.x, LANE + 4, 0, 230, 0.22);
}
function cannon(t) {
  if (t > 2.2) return;
  let x = 3150, y = STT.top, rot = -0.35, a = 1;
  if (t > FIRE) { const k = seg(t, FIRE, FIRE + 0.6); x += 60 * E.o(k); rot -= 1.4 * E.i2(k); y += 160 * E.i2(seg(t, FIRE + 0.25, FIRE + 0.8)); }
  X.save(); X.translate(x, y); X.rotate(rot); rr(-10, -46, 110, 46, 20, lgrad(0, -46, 0, 0, ['#ff9ec4', '#d9558f']), 6); rr(-26, -52, 24, 58, 8, '#ffd23f', 5); X.restore();
  X.save(); X.translate(x, y); circ(30, -6, 24, rgrad(30, -6, 24, ['#cfd6de', '#8c99a6']), 6); X.restore();
}
function machine(t) {
  if (t < BIDIN || t >= BOOM + 3) return;
  let x = MACH.x, gy = STT.top, k = 1, sh = 0;
  if (t < BDROP) { const b = bidikState(t); x = b.x; gy = b.y + 20 + 250; }
  if (t >= BOOM) { // kırık gövde, duman
    X.save(); X.translate(x, gy); rr(-80, -60, 160, 60, 12, '#c9ced8', 6); for (let i = 0; i < 3; i++) puff(-30 + i * 30, -90 - ((t - BOOM) * 80 + i * 40) % 140, 34, 0.5 * (1 - seg(t, BOOM, BOOM + 3)), '#bfb8b0'); X.restore(); return;
  }
  if (t >= MON) sh = (t > 17.4 ? 3 + 9 * seg(t, 17.4, BOOM) : 2) * Math.sin(t * 60);
  if (t >= SWELL) k = 1 + 0.45 * E.i2(seg(t, SWELL, BOOM));
  X.save(); X.translate(x + sh, gy); X.scale(k, 1 + (k - 1) * 0.8);
  rr(-85, -200, 170, 200, 22, lgrad(-85, 0, 85, 0, ['#9ff0e0', '#3ea894']), 7);           // gövde
  rr(-60, -140, 120, 70, 14, 'rgba(220,250,255,.8)', 5);                                  // pencere
  for (let i = 0; i < 4; i++) { const ph = (t * 3 + i * 0.25) % 1; if (t >= MON) lemon(-30 + i * 20, -100 - Math.abs(Math.sin(ph * Math.PI)) * 22, 0.42, t * 10 + i); else if (i < 2) lemon(-15 + i * 30, -95, 0.42, i); }
  poly([-70, -200, 70, -200, 95, -270, -95, -270], lgrad(0, -270, 0, -200, ['#ffe58a', '#f0a830']), 7);   // huni
  for (let i = 0; i < 3; i++) lemon(-40 + i * 40, -275, 0.6, i * 1.3 + (t >= MON ? t * 4 : 0));
  rr(-140, -70, 60, 26, 10, '#c9ced8', 6);                                                // musluk (sola)
  X.save(); X.translate(85, -110); X.rotate(t >= MON ? t * (8 + seg(t, 16, BOOM) * 30) : 0); for (let i = 0; i < 4; i++) { X.rotate(TAU / 4); line(0, 0, 0, -42, OL, 12); line(0, 0, 0, -42, '#ff8fa3', 6); } circ(0, 0, 14, '#ffd23f', 5); X.restore();
  circ(-40, -30, 10, t >= MON ? (Math.sin(t * 20) > 0 ? '#ff4d4d' : '#ffd23f') : '#9ab', 4); circ(-10, -30, 10, '#3dd66b', 4);
  ell(-50, -175, 22, 9, 'rgba(255,255,255,.6)', 0, -0.2);
  X.restore();
}
function cupsFly(t) {
  CUPS.forEach((c, i) => { if (t < c) return; const tgt = i < 2 ? [2900 + i * 34, STT.top - 2] : [2530, LANE]; const d = i < 2 ? 0.4 : 0.7;
    const a = arc(t, c, c + d, MACH.x - 110, 1385, tgt[0], tgt[1], i < 2 ? 90 : 220); const drink = i === 2 && t > 16.6 ? clamp((t - 16.6) / 1.5) : 0;
    if (!(i === 2 && t > BOOM)) glass(a.x, a.y, 0.6, 1 - drink * 0.9, a.k < 1 ? a.k * 6 : 0); });
}
// --------------------------------- çizim: karakter yardımcıları ----------------
function drawDog(t) { const d = dogState(t); let pose = d.pose;
  if (['dog_n', 'dog_o', 'dog_pant'].includes(pose)) { const dir = lookDir('F', t, [d.x, d.y - 80]); if (Math.abs(dir[0]) > 0.35) pose += dir[0] < 0 ? '_L' : '_R'; }
  drawSprite(pose, d.x, d.y, DOGH, { rot: d.rot, sx: d.sx, sy: d.sy, flip: d.flip });
  if (d.coin && t < JUMP + 0.2) { const m = dogMouth(t); coin(m[0], m[1] + 6, 0.5, 0); } }
function drawCat(t) { const c = catState(t); let pose = c.pose;
  if (['cat_open', 'cat_annoy', 'cat_wide', 'cat_meow'].includes(pose)) { const dir = lookDir('M', t, [c.x, c.y - 70]); if (Math.abs(dir[0]) > 0.3) pose += dir[0] < 0 ? '_L' : '_R'; }
  const co = coinState(t); if (co && t >= COIN1 && t < SLEEP) coin(co.x, co.y, 0.45, 0);
  drawSprite(pose, c.x, c.y, CATH, {}); if (co && t >= SLEEP) { /* üstüne yattı: para altında */ } }
function drawBidik(t) { const b = bidikState(t); if (!b) return;
  const dir = lookDir('B', t, [b.x, b.y - 260 * BS]); const a = ampOf('B', t);
  const st = { look: [dir[0] * 20, dir[1] * 16], eyes: 'open', wide: t >= BOOM && t < BOOM + 1.5, brow: t >= 28.6 && t < 31 ? 8 : 0, worry: t >= SWELL && t < 21, amp: a, mouth: t >= 13.4 && t < 17 || t >= 26.3 ? 'smile' : 'flat', prop: t * 28, hands: b.hands, front: false, sweat: t >= SWELL && t < 21 };
  const blink = (t % 3.3) < 0.12; if (blink) st.eyes = 'blink';
  if (b.carry) { line(b.x - 70 * BS, b.y + 50 * BS, MACH.x === b.x ? b.x : b.x - 60, b.y + 250 - 270 + 20, OL, 4); }
  drawSVG(bidikSVG(st), b.x, b.y, BS, b.rot); }
function drawDino(t, ry) { const dir = lookDir('D', t, [DINO.x, ry - 120]); const sip = t >= 22.0 && t < 30.9;
  const st = { look: [dir[0] * 10, dir[1] * 8], eyes: sip && (t % 2.2) > 1.1 || since(t, [24.0, 22.4]) < 0.6 ? 'happy' : 'open', mouth: t >= BOOM && t < 21.0 ? 'open' : 'smile', arm: sip ? -40 : 10 + Math.sin(t * 3) * 10, tail: Math.sin(t * 2) * 10, rot: 0 };
  drawSVG(dinoSVG(st), DINO.x, ry + 34, DS);
  if (sip) { const mx = DINO.x + 10, my = ry + 34 - 165 * DS; line(mx, my, mx + 40, my - 120, OL, 14); line(mx, my, mx + 40, my - 120, '#ff6f91', 7); } }
// --------------------------------- altyazı ------------------------------------
const SUBCOL = { P: '#5ff0dc', T: '#ff9ec4', B: '#c7a4ff' };
function subtitle(t) {
  const L = LINES.find(L => t >= L.t - 0.05 && t < L.t + L.d + 0.3); if (!L) return;
  const k = seg(t, L.t - 0.05, L.t + 0.1), out = seg(t, L.t + L.d + 0.15, L.t + L.d + 0.3);
  const rows = L.txt.split('|'); X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1 - out;
  X.translate(W / 2, 1500); X.scale(0.85 + 0.15 * E.back(k), 0.85 + 0.15 * E.back(k));
  X.font = 'bold 66px PoppinsB, DejaVu Sans, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  rows.forEach((r, i) => { const y = (i - (rows.length - 1) / 2) * 84; X.lineWidth = 16; X.strokeStyle = '#1B1B1F'; X.strokeText(r, 0, y); X.fillStyle = i === 0 && rows.length === 1 || true ? '#ffffff' : '#fff'; X.fillText(r, 0, y); });
  // konuşan rengi: küçük alt çizgi
  X.fillStyle = SUBCOL[L.who]; X.strokeStyle = '#1B1B1F'; X.lineWidth = 6; X.beginPath(); X.roundRect(-70, rows.length * 42 + 6, 140, 16, 8); X.fill(); X.stroke();
  X.restore();
}
// --------------------------------- kamera -------------------------------------
const SP = [2200, 1395, 1.12], ST = [2770, 1395, 1.12], WIDE = [2600, 1270, 0.72];
function cam(t) {
  let c;
  if (t < 1.4) c = kf(t, [[0, [1950, 1400, 1.45]], [1.4, [1960, 1400, 1.5]]]);
  else if (t < 3.4) c = kf(t, [[1.4, ST], [3.4, [2775, 1395, 1.16]]]);
  else if (t < 5.2) c = kf(t, [[3.4, SP], [5.2, [2195, 1395, 1.16]]]);
  else if (t < 6.8) c = kf(t, [[5.2, ST], [6.8, [2775, 1400, 1.18]]]);
  else if (t < 10.0) c = kf(t, [[6.8, [2200, 1380, 1.12]], [10.0, [2200, 1385, 1.15]]]);
  else if (t < 11.7) c = kf(t, [[10.0, ST], [11.7, [2770, 1390, 1.18]]]);
  else if (t < 13.3) c = kf(t, [[11.7, [2600, 1180, 0.72]], [13.3, [2600, 1250, 0.74]]]);
  else if (t < 16.8) c = kf(t, [[13.3, [2800, 1380, 1.0]], [16.8, [2800, 1385, 1.02]]]);
  else if (t < 20.5) c = kf(t, [[16.8, WIDE], [BOOM, [2600, 1265, 0.76]], [BOOM + 0.3, [2600, 1180, 0.72], 'o'], [20.5, [2600, 1190, 0.72]]]);
  else if (t < 21.8) c = kf(t, [[20.5, [2080, 1420, 1.35]], [21.8, [2080, 1420, 1.4]]]);
  else if (t < 26.3) c = kf(t, [[21.8, WIDE], [23.4, [3300, 1300, 0.78], 'io'], [26.3, [3300, 1305, 0.8]]]);
  else if (t < 28.4) c = kf(t, [[26.3, [3030, 1150, 1.45]], [28.4, [3030, 1150, 1.55]]]);
  else if (t < 30.9) c = kf(t, [[28.4, [3120, 1250, 1.2]], [30.9, [3120, 1250, 1.25]]]);
  else c = kf(t, [[30.9, [2620, 1290, 0.76]], [T_END, [2620, 1290, 0.78]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
addShake(SPLAT, 16, 0.4); addShake(SLAP, 10, 0.3); addShake(BDROP, 14, 0.35); addShake(BOOM, 60, 1.0); addShake(SOUR, 10, 0.4); addShake(SPL, 14, 0.4); addShake(17.6, 4, 1.8);
// --------------------------------- ses ----------------------------------------
cue(FIRE, 'boom', 0.5, 1.8); cue(FIRE + 0.02, 'whoosh', 0.7); cue(SPLAT, 'squish', 1); cue(SPLAT + 0.05, 'gasp', 0.5); cue(FIRE + 0.6, 'crash', 0.4, 1.4);
cue(3.55, 'ting', 0.3); cue(SLAP, 'thud', 0.8); cue(SLAP + 0.02, 'boing_small', 0.5);
ICE.forEach((a, i) => cue(a + 0.25, 'ting', 0.6, 1 + i * 0.12)); cue(8.6, 'bark', 0.6, 1.1); cue(9.0, 'step', 0.4); cue(9.3, 'step', 0.4);
cue(BIDIN, 'vacuum', 0.25, 2.2); cue(BIDIN + 0.1, 'whoosh_big', 0.5); cue(BDROP, 'thud', 0.9); cue(BDROP + 0.05, 'crash', 0.3, 1.5);
cue(MON - 0.1, 'button', 0.6); cue(MON, 'vacuum', 0.35, 1.6); cue(MON + 1.9, 'vacuum', 0.4, 1.8); CUPS.forEach(a => cue(a, 'pop', 0.7, 1.2)); cue(CUPS[2] + 0.7, 'ting', 0.4);
cue(16.1, 'step', 0.4); cue(16.4, 'step', 0.4); cue(16.7, 'munch', 0.4, 1.3); cue(SWELL, 'swell', 0.8); cue(17.6, 'vacuum', 0.5, 2.3);
cue(BOOM, 'boom', 1.2); cue(BOOM + 0.05, 'crash', 0.6); cue(BOOM + 0.1, 'meow', 0.6, 1.25); cue(BOOM + 0.15, 'whoosh_big', 0.6);
for (let i = 0; i < 9; i++) cue(BOOM + 0.8 + i * 0.17, i % 2 ? 'splash_small' : 'pop', 0.45, 0.9 + (i % 3) * 0.15);
cue(SOUR, 'gulp', 0.9); cue(SOUR + 0.15, 'dizzy', 0.4, 1.4); cue(21.2, 'splash_small', 0.5);
cue(22.4, 'hiccup', 0.6, 1.3); cue(RUN0, 'scramble', 0.6); cue(JUMP, 'boing_big', 0.5); cue(SPL, 'splash_big', 0.9); cue(JUMP + 0.25, 'ting', 0.5, 1.3); cue(COIN1, 'ting', 0.7, 1.1);
cue(24.0, 'hiccup', 0.5, 1.4); cue(26.4, 'gulp', 0.3, 1.6); cue(MEOW, 'meow', 0.8); cue(SLEEP + 0.2, 'sigh', 0.4, 1.3); cue(IRIS, 'iris', 0.6);
const MUSIC = [
  { t0: 0, t1: 1.4, style: 'none' }, { t0: 1.4, t1: 11.7, style: 'sneaky' }, { t0: 11.7, t1: 16.8, style: 'happy' }, { t0: 16.8, t1: BOOM, style: 'tension' },
  { t0: BOOM + 0.6, t1: 23.6, style: 'chase' }, { t0: 23.6, t1: 28.4, style: 'lounge' }, { t0: 28.4, t1: T_END, style: 'happy' },
];
window.CUES = CUES.filter(c => c.n !== 'pour'); window.MUSIC = MUSIC;
// --------------------------------- sahne --------------------------------------
function poolTint(t) { const a = clamp((t - 20.2) / 1.8) * 0.85; if (a <= 0) return; X.save(); poolPath(); X.clip(); const p = GAR.pool; X.fillStyle = `rgba(255,222,40,${a})`; X.fillRect(p.x0n - 100, p.far - 40, p.x1n - p.x0n + 200, p.near - p.far + 120); X.restore(); }
function drawAt(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const c = cam(t); skyScreen(c); applyCam(c, t);
  gardenBack(t, c); poolTint(t);
  // havuz: Dino + Fıstık + yüzen limonlar
  const ry = ringY(t);
  duckRing(DINO.x, ry, 'back', 0, 1, t, 0); drawDino(t, ry);
  const d = dogState(t); if (d.inPool) drawSprite(d.pose, d.x, d.y, DOGH, { rot: d.rot });
  for (const L of LEM) if (L.pool && t >= L.t0 + L.d) lemonHalf(L.x1 + Math.sin(t * 1.5 + L.r0) * 8, L.y1 - 6 + Math.sin(t * 2 + L.r0) * 3, 0.8);
  waterOver(ry + 8, 0.35); duckRing(DINO.x, ry, 'front', 0, 1, t, 0);
  // standlar
  stand(STP, ['#ffd23f', '#5ff0dc', '#2da594'], false, t, 0);
  stand(STT, ['#ff9ec4', '#ff9ec4', '#d9558f'], t >= SLAP, t, t >= SLAP ? t - SLAP : 0);
  // tezgâh üstü
  glass(STP.x + 140, STP.top - 2, 1.1, t < SPLAT ? 0.4 + 0.5 * seg(t, 0, SPLAT) : 0.9);
  for (let i = 0; i < ICE.length; i++) { const a = ICE[i]; if (t < a + 0.12) continue; const k = seg(t, a + 0.12, a + 0.25); const wob = Math.sin(t * 5 + i) * 0.04 * i * (t > 8.2 && t < BOOM ? 1 : 0.3);
    iceCube(STP.x + 140 + Math.sin(wob) * i * 46, lerp(1170, STP.top - 2 - 70 * 1.1 - 22 - i * 46, E.i2(k)), 0.85, wob); }
  if (t >= SPLAT) pitcher(STP.x + 40, STP.top - 32, 0);
  for (let i = 0; i < 3; i++) glass(STP.x - 110 + i * 50, STP.top - 2, 0.55, 0.85);
  cannon(t); machine(t); cupsFly(t);
  // karakterler
  const p = evalChar('pofi', t), q = evalChar('pitir', t);
  shadow(p.x, LANE + 4, LANE - p.y, 130); shadow(q.x, LANE + 4, LANE - q.y, 115); if (!d.inPool) shadow(d.x, LANE + 4, LANE - d.y, 95);
  drawBall('pitir', t, q);
  if (!d.inPool) drawDog(t);
  drawBall('pofi', t, p);
  drawCat(t);
  const hl = hookLemon(t); if (hl) lemon(hl.x, hl.y, 1.1, hl.rot);
  const bs = bidikState(t); if (bs) shadow(bs.x, LANE + 4, LANE - bs.y + 200, 90, 0.18);
  drawBidik(t);
  // limon yağmuru
  for (const L of LEM) { const s = lemonAt(L, t); if (!s) continue; if (s.k < 1) lemon(s.x, s.y, 0.8, s.rot); else if (!L.pool) lemon(L.x1, L.y1 - 18, 0.8, 0.2 + L.r0); }
  if (t >= BOOM + 0.1 && t < SOUR) { const m = pofiMouth(SOUR); const a = arc(t, BOOM + 0.1, SOUR, MACH.x, 1330, m[0], m[1], 520); lemon(a.x, a.y, 0.8, a.k * 10); }
  if (t >= SOUR && t < 21.8) { const m = pofiMouth(t); lemon(m[0], m[1] + 4, 0.55, 0.1); }
  const co = coinState(t); if (co && t < COIN1) coin(co.x, co.y, 0.5, co.rot);
  // efektler
  impactBurst(PX - 10, LANE - PR - 20, SPLAT, t, 110, '#fff36a'); droplets(PX - 10, LANE - PR - 20, SPLAT, t, 10, 600, 3, 0.9, 2600, 0.8);
  impactBurst(3150, 1390, FIRE, t, 80, '#ffffff', 0.25); impactBurst(STT.x - 80, 1530, SLAP, t, 90, '#fff36a', 0.25);
  dust(MACH.x, STT.top, BDROP, t, 5, 40); ICE.forEach(a => sparkles(STP.x + 140, 1300 - iceH(a + 0.3), a + 0.25, t, 4, 70, 0.5, '#e8fbff'));
  impactBurst(MACH.x, 1330, BOOM, t, 420, '#ffd23f', 0.45); impactRing(MACH.x, 1330, BOOM, t, 700, '#ffffff', 0.5);
  if (t >= BOOM && t < BOOM + 1.4) { const k = seg(t, BOOM, BOOM + 1.4); for (let i = 0; i < 12; i++) { const a = hash(i + 3) * TAU, r = (80 + hash(i * 5) * 380) * (0.3 + 0.7 * Math.pow(k, 0.4)); puff(MACH.x + Math.cos(a) * r, 1320 + Math.sin(a) * r * 0.6 - k * 80, (60 + hash(i * 9) * 60) * (1 + k * 0.6), (1 - k) * 0.9, '#fff3c0'); } }
  for (const L of LEM) if (L.pool) { droplets(L.x1, L.y1, L.t0 + L.d, t, 4, 380, L.r0 * 10, 0.7, 2600, 0.6); }
  splashColumn(3480, WATER + 40, SPL, t, 600, 200); droplets(3480, WATER + 40, SPL, t, 14, 900, 7); ripples(3480, WATER + 40, SPL, t);
  sparkles(STT.x + 30, STT.can - 20, COIN1, t, 6, 110, 0.7);
  if (t >= SOUR && t < 21.8) { const m = pofiMouth(t); for (let i = 0; i < 3; i++) withAlpha(0.8, () => line(m[0] - 140 + i * 14, m[1] - 120 + i * 40, m[0] - 170 + i * 14, m[1] - 110 + i * 40, '#fff36a', 6)); }
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t > BOOM && t < BOOM + 0.4) focusLines(t, 1 - seg(t, BOOM + 0.15, BOOM + 0.4));
  if (t > 21.9 && t < 23.4) speedLinesScreen(t, 0.35, 0);
  if (t > SWELL && t < BOOM) focusLines(t, 0.3 + 0.4 * seg(t, SWELL, BOOM));
  grade(t, 0);
  flash(t > BOOM && t < BOOM + 0.16 ? 0.8 * (1 - seg(t, BOOM, BOOM + 0.16)) : 0);
  subtitle(t);
  if (t > IRIS) { const [sx, sy] = toScreen(c, STT.x, STT.can - 70); iris(sx, sy, lerp(1400, 0, E.io(seg(t, IRIS, T_END - 0.25)))); }
}
function renderFrame(f) { renderBlurred(drawAt, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
const SPRN = ['dog_n', 'dog_sq', 'dog_o', 'dog_happy', 'dog_pant', 'dog_side', 'dog_n_L', 'dog_n_R', 'dog_o_L', 'dog_o_R', 'dog_pant_L', 'dog_pant_R',
  'cat_sleep', 'cat_open', 'cat_annoy', 'cat_meow', 'cat_paw', 'cat_wide', ...['open', 'annoy', 'wide', 'meow'].flatMap(n => ['cat_' + n + '_L', 'cat_' + n + '_R'])];
for (const n of ['neutral', 'shock', 'determined', 'confused', 'bored', 'happy', 'scared', 'strain', 'bite', 'sad', 'laugh', 'excited']) SPRN.push('P_' + n);
for (const n of ['neutral', 'happy', 'scared', 'determined', 'strain']) for (let k = 0; k < 4; k++) SPRN.push(`P_${n}_o${k}`);
for (const n of ['excited', 'determined', 'happy', 'scared', 'shock', 'confused', 'laugh', 'neutral']) SPRN.push('T_' + n);
for (const n of ['excited', 'determined', 'shock', 'happy']) for (let k = 0; k < 4; k++) SPRN.push(`T_${n}_o${k}`);
loadSprites('sprites', SPRN, () => document.fonts.load('66px PoppinsB').then(() => { window.ready = true; }));
