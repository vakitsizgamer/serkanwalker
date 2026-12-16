'use strict';
// ===========================================================================
//  ÇİZGİ ATÖLYE × Pip&Grim motoru: "DOKTOR POFİ — GICIRDAYAN FISTIK" — 32 s, konuşmasız
//  0–1.3 kanca: Fıstık hıçkırır, GIK! | 1.3–8.8 steteskop → sıvazlama → tavana fırlar, Pofi'nin kafasına düşer
//  8.8–12 tüy: gıcırtı makinesi | 12–16.4 Pıtır'ın süpürgesi: emme, ördek fırlar, şişer, KABUM
//  16.4–19.6 ördek pencereden bahçeye, havuzdaki Dino'nun ağzına | 19.6–26.8 Dino gıcırdar, ekip koşar, Mırmır
//  Pofi'nin kafasına atlar | 26.8–32 Dino hıçkırınca ördek Pofi'nin ağzına: artık doktor gıcırdıyor → iris.
// ===========================================================================
const T_END = 32.0; window.T_TOTAL = T_END;
const PR = SPEC.pofi.R, TR = SPEC.pitir.R, FL = 1600, LANE = GAR.lane, WATER = GAR.pool.water;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const lp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const GT = 17.4;                                   // bahçeye geçiş (kesme)
const CUTS = [1.3, GT, 19.6, 21.4, 25.0, 26.6, 28.0];
// --------------------------------- zamanlar ------------------------------------
const SQF = [0.2, 1.4, 4.0], BIG = 7.4, BONK = 7.85, HEAD = 8.3, BACK = 8.75;
const PATS = [5.7, 6.2, 6.7];
const FTH0 = 9.2, LOOP0 = 9.8, LOOP1 = 11.6, FTH1 = 11.85;
const LOOPQ = []; for (let x = LOOP0; x < LOOP1 - 1e-6; x += 0.2) LOOPQ.push(+x.toFixed(2));
const PIT0 = 11.8, PIT1 = 12.9, VAC = 13.2, POP = 14.8, SWELL = 15.1, BOOM = 16.4;
const GULP = 19.6, SQN = [20.6, 21.2, 23.4, 23.8, 24.2, 25.9], DUETB = [23.6, 24.0, 24.4];
const RUN0 = 21.5, CATJ = 25.0, CATL = 25.6, SPIT = 26.8, PGULP = 27.6, SQP = [28.4, 29.4, 30.4], IRIS = 30.7;
const DOGH = 170, CATH = 150, DINOH = 210;
const TBL = { x: 900, top: 1420 };
const CAB = { x: 1300, top: 742 };
const GX = { P: 3230, D: 3020, T: 2810, dino: 3950 };
// --------------------------------- yardımcılar ---------------------------------
const hopSum = (t, L, d, h) => { let y = 0; for (const a of L) if (t >= a && t < a + d) { const u = (t - a) / d; y = Math.max(y, 4 * u * (1 - u) * h); } return y; };
const since = (t, L) => { let b = 1e9; for (const a of L) if (t >= a) b = Math.min(b, t - a); return b; };
function reach(b, R, tx, ty, mx = 1.9) { let dx = (tx - b.x) / R, dy = (ty - (b.y - R)) / R; const L = Math.hypot(dx, dy); if (L > mx) { dx *= mx / L; dy *= mx / L; } return [dx, dy]; }
// ------------------------------ Fıstık (sprite) ---------------------------------
function dogState(t) {
  if (t >= GT) {
    if (t < RUN0 + 0.2) return { vis: false, x: 2400, y: LANE };
    const h = hops(t, { t0: RUN0 + 0.2, t1: RUN0 + 1.3, x0: 2450, x1: GX.D, n: 4, h: 60, y0: LANE, y1: LANE });
    let y = h.y - hopSum(t, DUETB, 0.3, 45) - hopSum(t, [SPIT + 0.1, SQP[0]], 0.35, 50);
    let pose = 'dog_pant'; if (since(t, DUETB) < 0.3) pose = 'dog_happy'; if (t >= SPIT && t < PGULP + 0.5 || since(t, SQP) < 0.5) pose = 'dog_o'; if (t < RUN0 + 1.3) pose = 'dog_side';
    return { vis: true, x: h.x, y, pose, flip: t < RUN0 + 1.3, rot: 0, sx: 1, sy: 1 };
  }
  let x = TBL.x, y = TBL.top, rot = 0, sx = 1, sy = 1, pose = 'dog_n';
  y -= hopSum(t, SQF, 0.38, 80) + hopSum(t, LOOPQ, 0.2, 42);
  if (since(t, SQF) < 0.32) pose = 'dog_sq';
  if (t >= LOOP0 && t < LOOP1 + 0.1) pose = Math.floor((t - LOOP0) / 0.2) % 2 ? 'dog_happy' : 'dog_sq';
  if (t >= FTH0 && t < LOOP0) pose = 'dog_happy';
  if (t >= BIG && t < BACK) {
    pose = 'dog_sq';
    if (t < BONK) { const k = E.o(seg(t, BIG, BONK)); y = lerp(TBL.top, 820, k); x = TBL.x - 20 * k; rot = k * 2.4; }
    else if (t < HEAD) { const k = E.i2(seg(t, BONK, HEAD)); x = lerp(TBL.x - 20, 690, k); y = lerp(820, FL - 2 * PR + 10, k); rot = 2.4 + k * 3.9; pose = 'dog_o'; }
    else { const a = arc(t, HEAD, BACK, 690, FL - 2 * PR + 10, TBL.x, TBL.top, 140); x = a.x; y = a.y; rot = 6.3 + a.k * 6.28; pose = 'dog_o'; }
  }
  if (t >= VAC && t < POP) { const k = E.i2(seg(t, VAC, POP - 0.2)); x = TBL.x + 110 * k + Math.sin(t * 55) * 4 * k; sx = 1 + 0.3 * k; sy = 1 - 0.18 * k; rot = 0.18 * k; pose = 'dog_o'; }
  if (t >= POP && t < POP + 0.45) { const k = E.back(seg(t, POP, POP + 0.45)); x = lerp(TBL.x + 110, TBL.x, k); const q = Math.sin(seg(t, POP, POP + 0.45) * Math.PI); sx = 1 - 0.2 * q; sy = 1 + 0.25 * q; pose = 'dog_happy'; }
  if (t >= POP + 0.45 && t < BOOM) pose = 'dog_pant';
  if (t >= BOOM) { y -= hopSum(t, [BOOM], 0.5, 90); pose = 'dog_o'; }
  return { vis: true, x, y, rot, sx, sy, pose };
}
function dogMouth(t) { const d = dogState(t); return [d.x + 4, d.y - DOGH * 0.33]; }
// ------------------------------ Mırmır (sprite) ---------------------------------
const SQALL = [...SQF, BIG, ...LOOPQ];
function catState(t) {
  if (t < GT) {
    let y = CAB.top - hopSum(t, [BONK], 0.4, 40) - hopSum(t, [BOOM], 0.6, 160), pose = 'cat_sleep';
    const n = SQALL.filter(a => a <= t).length;
    if (since(t, SQALL) < 0.8) pose = n > 3 ? 'cat_annoy' : 'cat_open';
    if (t >= LOOP0 && t < FTH1 + 0.6) pose = 'cat_paw';
    if (t >= FTH1 + 0.6 && t < BOOM) pose = 'cat_annoy';
    if (t >= BOOM) pose = 'cat_wide';
    return { vis: true, x: CAB.x, y, pose, rot: t >= LOOP0 && t < FTH1 ? Math.sin(t * 20) * 0.04 : 0 };
  }
  if (t < CATJ) return { vis: false, x: 2300, y: 1200 };
  const hd = pofiHeadTop(t);
  if (t < CATL) { const a = arc(t, CATJ, CATL, 2350, 1250, hd[0], hd[1] + 12, 260); return { vis: true, x: a.x, y: a.y, pose: 'cat_wide', rot: (1 - a.k) * -0.6 }; }
  let pose = 'cat_annoy'; if (since(t, [SQN[5]]) < 0.7) pose = 'cat_meow'; if (since(t, SQP) < 0.5) pose = 'cat_wide';
  return { vis: true, x: hd[0], y: hd[1] + 12, pose, rot: 0 };
}
// ------------------------------ Dino + simit ------------------------------------
function ringY(t) {
  let y = WATER + Math.sin(t * 2.2) * 5;
  for (const a of [GULP, ...SQN, SPIT]) { const u = t - a; if (u > 0 && u < 1.2) y += 18 * Math.exp(-u * 4) * Math.cos(u * 14); }
  return y;
}
function dinoState(t) {
  const ry = ringY(t); let y = ry + 18 - hopSum(t, SQN, 0.4, 70) - hopSum(t, [SPIT], 0.35, 40), pose = 'dino_n', sc = 1;
  if (t >= GULP - 0.6 && t < GULP) pose = 'dino_open';
  if (t >= GULP && t < GULP + 0.5) sc = 1 + 0.12 * Math.sin(seg(t, GULP, GULP + 0.5) * Math.PI);
  if (since(t, SQN) < 0.45) pose = 'dino_happy';
  if (t >= SPIT && t < SPIT + 0.4) pose = 'dino_open';
  if (since(t, SQP) < 0.7) pose = 'dino_happy';
  return { x: GX.dino, y, pose, sc, ry };
}
// ------------------------------ ördek oyuncak ------------------------------------
function nozzleW(t) { const b = pitirBase(t); const h = b.hands ? b.hands[0] : [-1.05, 0.45]; return [b.x + h[0] * TR, b.y - TR + h[1] * TR]; }
function toyState(t) {
  if (t >= POP && t < POP + 0.2) { const a = dogMouth(t), b = nozzleW(t), k = seg(t, POP, POP + 0.2); return { x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * 40, rot: k * 6, s: 1 }; }
  if (t >= BOOM && t < 17.0) { const b = nozzleW(BOOM); const a = arc(t, BOOM, 17.0, b[0], b[1], 395, 800, 260); return { x: a.x, y: a.y, rot: a.k * 14, s: 1 - 0.3 * a.k }; }
  if (t >= GT && t < GULP) { const d = dinoState(GULP); const a = arc(t, GT, GULP, -270, 890, d.x, d.y - DINOH * 0.62, 1300); return { x: a.x, y: a.y, rot: a.k * 20, s: 1.1 }; }
  if (t >= SPIT && t < PGULP) { const d = dinoState(SPIT); const m = pofiMouth(PGULP); const a = arc(t, SPIT, PGULP, d.x, d.y - DINOH * 0.62, m[0], m[1], 420); return { x: a.x, y: a.y, rot: a.k * 12, s: 1.1 }; }
  return null;
}
// ------------------------------ POFİ ---------------------------------------------
function pofiBase(t) {
  const R = PR;
  if (t >= GT) {
    if (t < RUN0) return { hidden: true, x: 2400, y: LANE };
    const h = hops(t, { t0: RUN0, t1: RUN0 + 1.2, x0: 2350, x1: GX.P, n: 4, h: 70, y0: LANE, y1: LANE });
    const b = { x: h.x, y: h.y - hopSum(t, SQP, 0.45, 110), air: h.air || since(t, SQP) < 0.45, soot: 0.8, look: [GX.dino, 1450], faceX: 0.35 };
    if (t >= PGULP - 0.8 && t < PGULP) { b.look = (toyState(t) || { x: GX.P, y: 1300 }); b.look = [b.look.x, b.look.y]; b.faceX = 0.2; b.faceY = -0.3; }
    if (t >= CATL - 0.4 && t < SPIT) { b.look = [GX.P, 1200]; b.faceY = -0.5; b.faceX = 0; }
    if (t >= PGULP) { b.look = [GX.P, 2600]; b.faceX = 0; b.faceY = 0; }
    if (t >= PGULP + 0.4) { b.look = [GX.P - 200, 1000]; }
    if (t >= 24.6 && t < CATJ) b.hands = [[-1.15, 0.6], [1.15, 0.6]];
    if (since(t, SQP) < 0.45) b.hands = [[-1.4, -0.4], [1.4, -0.4]];
    if (t >= PGULP && t < PGULP + 0.3) b.hands = [[-0.4, 0.55], [0.4, 0.55]];
    return b;
  }
  let x = 430, y = FL, rot = 0, air = false, hands = null, look = [TBL.x, TBL.top - 80], faceX = 0.35, dizzy = 0, stethInHand = false, hold = null;
  if (t < 1.3) look = [TBL.x, 1300];
  if (t >= 2.2) { const h = hops(t, { t0: 2.2, t1: 2.9, x0: 430, x1: 660, n: 2, h: 60, y0: FL, y1: FL }); x = h.x; y = h.y; air = h.air; }
  if (t >= 4.0 && t < 5.0) { const k = E.o(seg(t, 4.0, 4.35)); x = 660 - 70 * k; rot = -0.25 * Math.sin(k * Math.PI); dizzy = 1 - seg(t, 4.6, 5.0); }
  if (t >= 5.0 && t < 5.3) { const a = arc(t, 5.0, 5.3, 590, FL, 660, FL, 40); x = a.x; y = a.y; air = true; }
  // steteskop
  if (t >= 3.0 && t < 4.05) { stethInHand = true; hands = [[-1.05, 0.45], reach({ x, y }, PR, TBL.x - 55, TBL.top - 70, 1.75)]; }
  // sıvazlama
  if (t >= 5.4 && t < BIG + 0.05) { const ph = ((t - 5.45) % 0.5) / 0.5; const tgt = [TBL.x - 70, TBL.top - 95 + 40 * Math.sin(ph * Math.PI)]; hands = [[-1.05, 0.45], reach({ x, y }, PR, tgt[0], tgt[1], 1.8)]; }
  if (t >= BIG && t < HEAD) { look = (() => { const d = dogState(t); return [d.x, d.y - 80]; })(); faceX = 0.1; }
  if (t >= HEAD - 0.1 && t < BACK) { hands = [[-1.3, -0.2], [1.3, -0.2]]; }
  // tüy
  if (t >= FTH0 && t < FTH1) { const tgt = [TBL.x - 60 + Math.sin(t * 22) * 25, TBL.top - 60 + Math.cos(t * 19) * 15]; hands = [[-1.05, 0.45], reach({ x, y }, PR, tgt[0], tgt[1], 1.75)];
    hold = (hp, R2) => featherProp(hp[1][0], hp[1][1], -0.9 + Math.sin(t * 26) * 0.3, 0.75); }
  if (t >= PIT0 && t < VAC) look = (() => { const p = pitirBase(t); return [p.x, p.y - TR]; })();
  if (t >= VAC && t < BOOM) { hands = [[-0.85, -0.55], [0.85, -0.55]]; look = dogMouth(t); }
  if (t >= SWELL && t < BOOM) look = [1130, 1400];
  if (t >= BOOM) { const a = arc(t, BOOM, BOOM + 0.55, 660, FL, 480, FL, 160); x = a.x; y = a.y; air = a.k < 1; rot = -a.k * TAU; look = [395, 800]; faceX = -0.3; }
  const b = { x, y, rot, air, look, faceX, dizzy, stethInHand, soot: t >= BOOM ? 0.8 : 0 };
  if (hands) b.hands = hands;
  if (stethInHand) b.hold = (hp, R2) => { const h = hp[1]; for (const [c, w] of [[OL, R2 * 0.1], ['#4a5bd9', R2 * 0.05]]) { X.beginPath(); X.moveTo(R2 * 0.3, R2 * 0.82); X.quadraticCurveTo(h[0] * 0.5, R2 * 1.05, h[0], h[1]); X.strokeStyle = c; X.lineWidth = w; X.stroke(); } chestpiece(h[0], h[1], R2 / 100); };
  if (hold) b.hold = hold;
  return b;
}
function pofiHeadTop(t) { const b = pofiBase(t); return [b.x, b.y - 2 * PR]; }
function pofiMouth(t) { const b = pofiBase(t); return [b.x, b.y - PR + SPEC.pofi.mouthY * PR]; }
const POFI_EXPR = [[0, 'neutral'], [1.4, 'shock'], [2.1, 'determined'], [3.1, 'neutral'], [4.0, 'shock'], [4.35, 'confused'], [5.3, 'determined'], [6.0, 'bored'], [BIG, 'shock'], [HEAD, 'strain'], [BACK, 'bored'],
  [FTH0, 'happy'], [LOOP0 + 0.4, 'shock'], [10.8, 'scared'], [PIT0, 'shock'], [12.4, 'confused'], [VAC, 'scared'], [BOOM, 'shock'], [16.95, 'bored'],
  [GT, 'bored'], [RUN0 + 1.2, 'confused'], [SQN[2], 'shock'], [24.4, 'happy'], [CATL, 'strain'], [CATL + 0.35, 'bored'], [SPIT + 0.1, 'shock'], [PGULP, 'bite'], [PGULP + 0.25, 'confused'], [SQP[0], 'shock'], [SQP[0] + 0.5, 'bored'], [SQP[1], 'shock'], [SQP[1] + 0.45, 'bored'], [SQP[2], 'shock'], [SQP[2] + 0.4, 'sad']];
const POFI_IMP = [[2.55, 0.25], [2.9, 0.3], [4.05, 0.35], [5.3, 0.25], [HEAD, 0.5], [BOOM + 0.55, 0.45], ...hopLandings({ t0: RUN0, t1: RUN0 + 1.2, n: 4 }), [CATL, 0.4], [PGULP, 0.2], ...SQP.map(a => [a + 0.45, 0.35])];
// ------------------------------ PITIR --------------------------------------------
function pitirBase(t) {
  if (t >= GT) {
    if (t < RUN0 + 0.3) return { hidden: true, x: 2400, y: LANE };
    const h = hops(t, { t0: RUN0 + 0.3, t1: RUN0 + 1.5, x0: 2350, x1: GX.T, n: 4, h: 80, y0: LANE, y1: LANE });
    const b = { x: h.x, y: h.y - hopSum(t, [SQN[2], SQN[3], SQN[4]], 0.35, 40), air: h.air, soot: 0.8, look: [GX.dino, 1450], faceX: 0.35 };
    if (t >= SPIT) { b.look = pofiMouth(t); b.faceX = 0.4; }
    if (since(t, SQP) < 1.0) { b.hands = [[-0.5, 0.6], [0.5, 0.6]]; }
    return b;
  }
  if (t < PIT0) return { hidden: true, x: 2100, y: FL };
  const h = hops(t, { t0: PIT0, t1: PIT1, x0: 2080, x1: 1360, n: 3, h: 80, y0: FL, y1: FL });
  let x = h.x, y = h.y, air = h.air, rot = 0, faceX = -0.35, look = [TBL.x, TBL.top - 80];
  let hands = [reach({ x, y }, TR, x - 200, y - 2.3 * TR, 1.5), [1.05, 0.45]];   // ağzı havaya kaldırmış
  if (t >= VAC - 0.3 && t < BOOM) { const m = dogMouth(t); hands = [reach({ x, y }, TR, m[0], m[1], 1.5), [0.6, 0.6]]; x += Math.sin(t * 40) * 3; look = m; }
  if (t >= SWELL && t < BOOM) look = [1130, 1420];
  if (t >= BOOM) { const a = arc(t, BOOM, BOOM + 0.6, 1360, FL, 1600, FL, 220); x = a.x; y = a.y; air = a.k < 1; rot = a.k * TAU; hands = [[-1.1, 0.8], [1.05, 0.45]]; look = [395, 800]; }
  return { x, y, air, rot, faceX, look, hands, soot: t >= BOOM ? 0.8 : 0 };
}
const PITIR_EXPR = [[0, 'excited'], [VAC, 'determined'], [POP, 'happy'], [SWELL, 'scared'], [BOOM, 'shock'], [17.0, 'confused'],
  [GT, 'excited'], [SQN[2], 'happy'], [SPIT + 0.1, 'shock'], [SQP[0], 'laugh']];
const PITIR_IMP = [...hopLandings({ t0: PIT0, t1: PIT1, n: 3 }), [BOOM + 0.6, 0.4], ...hopLandings({ t0: RUN0 + 0.3, t1: RUN0 + 1.5, n: 4 })];
defineChar('pofi', pofiBase, POFI_EXPR, POFI_IMP);
defineChar('pitir', pitirBase, PITIR_EXPR, PITIR_IMP);
// ------------------------------ süpürge -------------------------------------------
function vacK(t) { if (t < SWELL) return 1; if (t < BOOM) return 1 + 0.6 * E.i2(seg(t, SWELL, BOOM)) + 0.04 * Math.sin(t * 60); return 1; }
function vacX(t) { const b = pitirBase(t); return t < PIT1 ? b.x - 240 : 1120; }
// ------------------------------ kamera --------------------------------------------
function cam(t) {
  let c;
  if (t < 1.3) c = kf(t, [[0, [905, 1320, 2.5]], [1.3, [905, 1325, 2.65]]]);
  else if (t < 2.2) c = kf(t, [[1.3, [700, 1360, 1.22]], [2.2, [710, 1360, 1.28]]]);
  else if (t < 4.0) c = kf(t, [[2.2, [710, 1360, 1.28]], [2.9, [770, 1380, 1.6], 'io'], [4.0, [775, 1380, 1.66]]]);
  else if (t < 5.3) c = kf(t, [[4.0, [720, 1420, 2.05]], [4.4, [720, 1420, 1.8], 'o'], [5.3, [740, 1400, 1.7]]]);
  else if (t < BIG) c = kf(t, [[5.3, [780, 1390, 1.55]], [BIG, [785, 1385, 1.62]]]);
  else if (t < BACK + 0.3) c = kf(t, [[BIG, [785, 1385, 1.62]], [BIG + 0.3, [800, 1150, 0.98], 'o'], [BACK + 0.3, [800, 1180, 1.0]]]);
  else if (t < PIT0 - 0.2) c = kf(t, [[BACK + 0.3, [800, 1180, 1.0]], [FTH0, [880, 1260, 1.22], "io"], [LOOP1, [890, 1270, 1.28]]]);
  else if (t < VAC) c = kf(t, [[PIT0 - 0.2, [890, 1270, 1.28]], [PIT0 + 0.4, [1180, 1330, 1.05], 'io'], [VAC, [1020, 1340, 1.05]]]);
  else if (t < BOOM) c = kf(t, [[VAC, [1020, 1340, 1.05]], [SWELL, [1020, 1360, 1.08]], [BOOM, [1060, 1380, 1.2], 'i2']]);
  else if (t < GT) { c = kf(t, [[BOOM, [1050, 1300, 1.0]], [16.9, [800, 1100, 0.95]], [GT, [500, 900, 1.0]]]); }
  else if (t < GULP) { const f = follow(tt => { const s = toyState(tt); return s ? [s.x, s.y] : [3950, 1400]; }, t, 0.25); c = [clamp(f[0], -200, 3950), Math.min(f[1] + 120, 1350), kf(t, [[GT, 1.05], [18.5, 0.95], [GULP, 1.2]])]; }
  else if (t < RUN0) c = kf(t, [[GULP, [3950, 1430, 1.6]], [RUN0, [3950, 1440, 1.72]]]);
  else if (t < CATJ) c = kf(t, [[RUN0, [3390, 1390, 0.74]], [CATJ, [3400, 1400, 0.77]]]);
  else if (t < SPIT - 0.2) c = kf(t, [[CATJ, [3050, 1340, 1.15]], [SPIT - 0.2, [3150, 1350, 1.3]]]);
  else if (t < PGULP + 0.4) c = kf(t, [[SPIT - 0.2, [3390, 1360, 0.74]], [PGULP + 0.4, [3380, 1370, 0.77]]]);
  else c = kf(t, [[PGULP + 0.4, [3180, 1330, 1.45]], [SQP[0], [3200, 1330, 1.5]], [T_END, [3220, 1320, 1.75]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
addShake(SQF[2], 14, 0.4); addShake(BONK, 22, 0.5); addShake(HEAD, 26, 0.5); addShake(SWELL + 0.6, 6, 0.7); addShake(BOOM, 60, 1.0);
addShake(GULP, 10, 0.3); addShake(CATL, 16, 0.4); for (const a of SQP) addShake(a, 12, 0.35);
// ------------------------------ ses -----------------------------------------------
SQF.forEach((a, i) => cue(a, 'hiccup', 1, 1 + i * 0.06)); cue(1.45, 'gasp', 0.5); cue(2.25, 'step', 0.5); cue(2.6, 'step', 0.5);
cue(3.0, 'pop', 0.4); cue(4.0, 'squeak', 1.2, 0.9); cue(4.02, 'boing_big', 0.6); cue(4.3, 'dizzy', 0.6);
PATS.forEach(a => cue(a, 'pat', 0.9)); cue(BIG, 'hiccup', 1.2, 0.85); cue(BIG + 0.02, 'slide_up', 0.6); cue(BONK, 'crash', 0.6); cue(BONK + 0.05, 'ting', 0.6); cue(HEAD, 'thud', 1); cue(HEAD + 0.05, 'squish', 0.6); cue(BACK, 'thud', 0.6);
cue(FTH0, 'pop', 0.5); LOOPQ.forEach((a, i) => cue(a, 'hiccup', 0.8, 1 + (i % 3) * 0.08)); cue(LOOP0 + 0.6, 'meow', 0.35, 0.9);
cue(PIT0, 'whoosh_big', 0.6); [0, 1, 2].forEach(i => cue(PIT0 + 0.37 * (i + 1), 'step', 0.6)); cue(VAC - 0.1, 'button', 0.6);
cue(VAC, 'vacuum', 0.6); cue(VAC + 1.6, 'vacuum', 0.6); cue(POP, 'pop', 1); cue(POP + 0.03, 'squeak', 0.6, 1.3); cue(SWELL, 'swell', 0.8);
cue(BOOM, 'boom', 1.2); cue(BOOM + 0.05, 'crash', 0.7); cue(BOOM + 0.2, 'whoosh_big', 0.6); cue(BOOM + 0.25, 'meow', 0.6, 1.2); cue(BOOM + 0.55, 'thud', 0.7);
cue(GT - 0.3, 'whoosh', 0.7); cue(GT + 0.4, 'bomb_whistle', 0.5); cue(GULP, 'gulp', 1.1); cue(GULP + 0.03, 'splash_small', 0.6);
SQN.forEach((a, i) => cue(a, 'hiccup', 1, 0.82 + (i % 2) * 0.05)); DUETB.forEach(a => cue(a, 'bark', 0.9));
cue(RUN0, 'scramble', 0.6); cue(CATJ, 'whoosh', 0.6); cue(CATJ + 0.05, 'meow', 0.7, 0.85); cue(CATL, 'thud', 0.7); cue(SQN[5] + 0.15, 'meow', 0.6, 0.8);
cue(SPIT, 'hiccup', 1, 0.8); cue(SPIT + 0.1, 'whoosh', 0.6); cue(PGULP, 'gulp', 1.1); cue(PGULP + 0.4, 'record_stop', 0.4);
SQP.forEach((a, i) => cue(a, 'hiccup', 1.1, 0.95 - i * 0.04)); cue(SQP[0] + 0.1, 'laugh_hits', 0.4); cue(IRIS, 'iris', 0.6); cue(SQP[2] + 0.5, 'sad_trombone', 0.5);
const MUSIC = [
  { t0: 0.0, t1: 1.3, style: 'none' }, { t0: 1.3, t1: BIG, style: 'sneaky' }, { t0: BIG, t1: BACK + 0.3, style: 'none' }, { t0: BACK + 0.3, t1: PIT0, style: 'happy' },
  { t0: PIT0, t1: SWELL, style: 'chase' }, { t0: SWELL, t1: BOOM, style: 'tension' }, { t0: GT, t1: GULP, style: 'chase' }, { t0: GULP + 0.9, t1: CATJ, style: 'lounge' },
  { t0: CATJ, t1: SPIT, style: 'sneaky' }, { t0: SPIT, t1: PGULP, style: 'tension' }, { t0: SQP[0], t1: T_END, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
// ------------------------------ çizim ---------------------------------------------
function drawDog(t) { const d = dogState(t); if (!d.vis) return; drawSprite(d.pose, d.x, d.y, DOGH, { rot: d.rot, sx: d.sx, sy: d.sy, flip: d.flip, glossY: 0.85 }); }
function drawCat(t) { const c = catState(t); if (!c.vis) return; drawSprite(c.pose, c.x, c.y, CATH, { rot: c.rot, glossY: 0.9 }); }
function drawToy(t) { const s = toyState(t); if (s) duckToy(s.x, s.y, s.s * (t >= GT && t < GULP ? 1.6 : 1), s.rot); }
function suction(t, nz) {
  if (t < VAC || t >= BOOM) return;
  for (let i = 0; i < 14; i++) { const ph = (t * 1.7 + i / 14) % 1, a = hash(i) * TAU, r0 = 220 + hash(i * 7) * 260, x = nz[0] + Math.cos(a) * r0 * (1 - ph), y = nz[1] + Math.sin(a) * r0 * 0.6 * (1 - ph);
    withAlpha(Math.sin(ph * Math.PI), () => { if (i % 3) line(x, y, x + (nz[0] - x) * 0.15, y + (nz[1] - y) * 0.15, '#ffffff', 6); else { X.save(); X.translate(x, y); X.rotate(t * 7 + i); rr(-10, -13, 20, 26, 3, '#fff', 3); X.restore(); } }); }
}
function drawClinic(t, c) {
  const sw = t > BONK ? 0.22 * Math.exp(-(t - BONK) * 1.4) * Math.sin((t - BONK) * 6) : 0;
  clinicBack(t, c, sw);
  const p = evalChar('pofi', t), q = evalChar('pitir', t);
  shadow(p.x, FL + 4, FL - p.y, 130); if (!q.hidden) shadow(q.x, FL + 4, FL - q.y, 110);
  { const d = dogState(t); withAlpha(0.25, () => ell(d.x, TBL.top + 4, 80, 14, '#1a3010', 0)); }
  drawCat(t);
  // süpürge gövdesi + hortum (Pıtır'ın arkasında)
  if (!q.hidden) { const vx = vacX(t), nz = nozzleW(t); vacuumHose(vx - 40, FL - 200 * (t < BOOM ? vacK(t) : 0.6), nz[0], nz[1], 120); vacuumBody(vx, FL, vacK(t), t >= BOOM, t, t >= VAC && t < BOOM); }
  drawDog(t);
  drawBall('pitir', t, q);
  drawBall('pofi', t, p);
  if (!q.hidden) { const nz = nozzleW(t); let tg; if (t >= VAC - 0.3 && t < BOOM) tg = dogMouth(t); else if (t >= BOOM) tg = [nz[0] - 60, nz[1] + 140]; else tg = [nz[0] - 100, nz[1] - 140]; vacuumNozzle(nz[0], nz[1], Math.atan2(tg[1] - nz[1], tg[0] - nz[0]) + Math.PI, 0.95); suction(t, nz); }
  drawToy(t);
  // efektler
  const d = dogState(t);
  for (const a of [...SQF, ...LOOPQ]) impactBurst(TBL.x + 70, TBL.top - 200, a, t, a < 5 ? 80 : 55, '#fff36a', 0.25);
  impactBurst(TBL.x - 40, 760, BONK, t, 120, '#fff36a'); sparkles(TBL.x - 40, 760, BONK, t, 6, 120);
  impactBurst(660, FL - 2 * PR, HEAD, t, 120, '#fff36a'); dust(TBL.x, TBL.top + 4, BACK, t, 5, 40);
  dust(660, FL + 4, 2.9, t, 4, 40); dust(590, FL + 4, 4.05, t, 4, 40);
  for (const a of PATS) impactRing(TBL.x - 70, TBL.top - 80, a, t, 60, '#ffffff', 0.25);
  impactRing(600, 1300, SQF[2], t, 260, '#fff36a', 0.4);
  if (t >= LOOP0 && t < LOOP1 + 0.4) for (const a of LOOPQ) sparkles(TBL.x, TBL.top - 110, a, t, 4, 120, 0.45, '#ffd23f');
  if (!q.hidden) { const nz = nozzleW(t); impactBurst(dogMouth(POP)[0], dogMouth(POP)[1], POP, t, 80, '#ffffff', 0.25);
    const bx = 1120, by = FL - 110; impactBurst(bx, by, BOOM, t, 380, '#ffd23f', 0.45); impactRing(bx, by, BOOM, t, 620, '#ffffff', 0.5);
    if (t >= BOOM && t < BOOM + 1.6) { const k = seg(t, BOOM, BOOM + 1.6); for (let i = 0; i < 16; i++) { const a = hash(i + 3) * TAU, r = (120 + hash(i * 5) * 520) * (0.3 + 0.7 * Math.pow(k, 0.4)); puff(bx - 60 + Math.cos(a) * r, by - 40 + Math.sin(a) * r * 0.6 - k * 80, (70 + hash(i * 9) * 70) * (1 + k * 0.6), (1 - k) * 0.95, '#e9e2d6'); } } }
  dust(480, FL + 4, BOOM + 0.55, t, 5, 50); dust(1600, FL + 4, BOOM + 0.6, t, 5, 50);
  clinicFront(t, c);
}
function drawGarden(t, c) {
  gardenBack(t, c);
  // kliniğin tabelası (evin üstünde)
  X.save(); X.translate(-420, 380); rr(-90, -60, 180, 120, 16, '#ffffff', 7); rr(-18, -44, 36, 88, 5, '#e8413c', 0); rr(-44, -18, 88, 36, 5, '#e8413c', 0); X.restore();
  const p = evalChar('pofi', t), q = evalChar('pitir', t), dn = dinoState(t);
  if (!p.hidden) shadow(p.x, LANE + 4, LANE - p.y, 130); if (!q.hidden) shadow(q.x, LANE + 4, LANE - q.y, 110);
  { const d = dogState(t); if (d.vis) shadow(d.x, LANE + 4, LANE - d.y, 90); }
  // Dino simitte
  duckRing(dn.x, dn.ry, 'back', 0, 1, t, 0);
  drawSprite(dn.pose, dn.x, dn.y, DINOH * dn.sc, { glossY: 0.85 });
  waterOver(dn.ry + 8, 0.45);
  duckRing(dn.x, dn.ry, 'front', 0, 1, t, 0);
  drawToy(t);
  drawBall('pitir', t, q);
  drawDog(t);
  drawBall('pofi', t, p);
  drawCat(t);
  // efektler
  impactBurst(dn.x, dn.y - DINOH * 0.6, GULP, t, 90, '#ffffff', 0.25); droplets(dn.x, dn.ry, GULP, t, 10, 700, 3);
  for (const a of SQN) { impactBurst(dn.x + 60, dn.y - DINOH - 30, a, t, 70, '#fff36a', 0.25); droplets(dn.x, dn.ry, a + 0.38, t, 6, 520, a * 10, 1.0); }
  for (const a of DUETB) impactRing(GX.D, LANE - 120, a, t, 80, '#ffffff', 0.25);
  if (!p.hidden) { const hd = pofiHeadTop(t); dust(hd[0], hd[1] + 10, CATL, t, 4, 30); for (const a of SQP) impactBurst(hd[0] + 140, hd[1] - 20, a, t, 90, '#fff36a', 0.25); }
  impactBurst(dn.x, dn.y - DINOH * 0.6, SPIT, t, 70, '#ffffff', 0.25);
  { const m = pofiMouth(PGULP); impactBurst(m[0], m[1], PGULP, t, 70, '#ffffff', 0.25); }
  for (const [a, x0] of [[RUN0, 2350], [RUN0 + 0.2, 2450], [RUN0 + 0.3, 2350]]) dust(x0 + 200, LANE + 4, a + 0.3, t, 4, 40);
  gardenFront(t, c);
}
function drawAt(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const c = cam(t), garden = t >= GT;
  if (garden) skyScreen(c); else { X.fillStyle = '#cdeee6'; X.fillRect(0, 0, W, H); }
  applyCam(c, t);
  if (garden) drawGarden(t, c); else drawClinic(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t > BOOM + 0.3 && t < GT) { const k = E.i(seg(t, 16.95, GT)); smear(-240 * k, 0, 8); }
  if (t >= GT && t < GT + 0.35) smear(-240 * (1 - E.o(seg(t, GT, GT + 0.35))), 0, 8);
  if (t > GT && t < GULP - 0.3) speedLinesScreen(t, 0.6, 0);
  if (t > BIG && t < BIG + 0.35) focusLines(t, 1 - seg(t, BIG + 0.15, BIG + 0.35));
  if (t > VAC && t < BOOM) focusLines(t, 0.35 + 0.4 * seg(t, SWELL, BOOM));
  if (t > SPIT && t < PGULP) focusLines(t, 0.5);
  grade(t, 0);
  flash(t > BOOM && t < BOOM + 0.16 ? 0.85 * (1 - seg(t, BOOM, BOOM + 0.16)) : 0);
  flash(t > HEAD && t < HEAD + 0.08 ? 0.3 * (1 - seg(t, HEAD, HEAD + 0.08)) : 0);
  if (t > IRIS) { const p = pofiBase(t); const [sx, sy] = toScreen(c, p.x, p.y - PR); iris(sx, sy, lerp(1400, 0, E.io(seg(t, IRIS, T_END - 0.3)))); }
}
function renderFrame(f) { renderBlurred(drawAt, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
loadSprites('sprites', ['dog_n', 'dog_sq', 'dog_o', 'dog_happy', 'dog_pant', 'dog_side', 'cat_sleep', 'cat_open', 'cat_annoy', 'cat_meow', 'cat_paw', 'cat_wide', 'dino_n', 'dino_open', 'dino_happy', 'dino_look', ...['neutral','shock','determined','confused','bored','happy','scared','strain','bite','sad','laugh','excited'].map(n => 'P_' + n), ...['excited','determined','happy','scared','shock','confused','laugh','neutral'].map(n => 'T_' + n)], () => { window.ready = true; });
