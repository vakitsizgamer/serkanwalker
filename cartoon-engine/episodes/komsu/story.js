'use strict';
// ===========================================================================
//  ÇİZGİ ATÖLYE: "POFİ İLE PITIR KOMŞU KAVGASI" — 36 s, seslendirmeli + altyazılı
//  Yaprak çığı → yaprak üfleyici → hortum → dev çit → trambolin → antene takılma → fırtına →
//  Pofi kurtarır → şömine başında barışma → tek yaprak kakaoya düşer.
// ===========================================================================
const T_END = 36.0; window.T_TOTAL = T_END;
const PR = SPEC.pofi.R, TR = SPEC.pitir.R, FL = NB.floor;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const hopSum = (t, L, d, h) => { let y = 0; for (const a of L) if (t >= a && t < a + d) { const u = (t - a) / d; y = Math.max(y, 4 * u * (1 - u) * h); } return y; };
const since = (t, L) => { let b = 1e9; for (const a of L) if (t >= a) b = Math.min(b, t - a); return b; };
const stepv = (t, L) => { let v = L[0][1]; for (const [a, x] of L) if (t >= a) v = x; return v; };
function reach(bx, by, R, tx, ty, mx = 1.8) { let dx = (tx - bx) / R, dy = (ty - (by - R)) / R; const L = Math.hypot(dx, dy); if (L > mx) { dx *= mx / L; dy *= mx / L; } return [dx, dy]; }
// --------------------------------- replikler ----------------------------------
const LINES = [
  { id: 'p1', who: 'P', t: 1.8, txt: 'Pıtır! Yaprakların yine bende!' },
  { id: 't1', who: 'T', t: 4.3, txt: 'Rüzgâr yaptı, ben değil!' },
  { id: 'p2', who: 'P', t: 6.6, txt: 'Al sana rüzgâr!' },
  { id: 't2', who: 'T', t: 10.2, txt: 'Al sana yağmur!' },
  { id: 'b1', who: 'B', t: 20.2, txt: 'Teknik olarak...|bu çit işe yaramadı.' },
  { id: 't3', who: 'T', t: 23.4, txt: 'Pofi... beni|kurtarır mısın?' },
  { id: 'p3', who: 'P', t: 27.0, txt: 'Hadi gel, komşu.' },
  { id: 't4', who: 'T', t: 30.0, txt: 'Özür dilerim.' },
  { id: 'p4', who: 'P', t: 31.2, txt: 'Ben de.' },
];
for (const L of LINES) L.d = AMP[L.id].length / 60;
window.VOICE = LINES.map(L => ({ t: L.t, f: `episodes/komsu/voice/${L.id}.wav`, g: 0.95 }));
function ampOf(who, t) { for (const L of LINES) if (L.who === who && t >= L.t && t < L.t + L.d) return AMP[L.id][Math.floor((t - L.t) * 60)] || 0; return 0; }
function talkLvl(who, t) { t = Math.round(t * 60) / 60 + 1e-6; for (const L of LINES) if (L.who === who && t >= L.t - 0.02 && t < L.t + L.d + 0.02) { const a = ampOf(who, t); return a < 0.12 ? 0 : a < 0.4 ? 1 : a < 0.7 ? 2 : 3; } return null; }
// --------------------------------- zamanlar -----------------------------------
const PILE0 = 0.3, BURST = 1.6, BLOW0 = 7.6, BLOW1 = 9.4, HOSE0 = 11.4, HOSE1 = 12.8, SHAKE0 = 13.0, BOARDS = [14.8, 15.2, 15.6, 16.0, 16.4];
const TJ = [17.0, 17.75], LAUNCH = 18.55, HANG = 19.6, STORM0 = 20.6, STORM1 = 22.4, THUNDER = [22.3, 25.1], LADDER = 27.4, CLIMB0 = 27.9, CLIMB1 = 29.2, ROOM = 29.4, LEAF0 = 32.3, PLOP = 33.6, IRIS = 34.6;
const CUTS = [1.6, 4.1, 6.3, 9.6, 14.6, 17.0, 20.0, 23.1, 25.7, 27.0, ROOM];
const nightK = t => t < ROOM ? E.sm(seg(t, STORM0, STORM1)) : 0;
const rainK = t => t < ROOM ? E.sm(seg(t, 21.3, 22.6)) : 0;
// --------------------------------- yerleşim -----------------------------------
const PX = 1960, FDX = 1660, TWX = 2845, TFX = 2265, TRX = 2700, ROOMP = 700, ROOMT = 450;
const DOGH = 150, CATH = 130, BS = 0.38, DS = 0.5;
// --------------------------------- Fıstık -------------------------------------
function dogState(t) {
  if (t >= ROOM) return { x: 380, y: 1720, pose: 'dog_sq', room: true, rot: 0, flip: false };
  let x = FDX, y = FL, pose = 'dog_n', flip = false, rot = 0, sx = 1;
  if (t >= 7.9 && t < 9.6) { const k = seg(t, 7.9, 9.6); x = FDX + Math.sin(k * Math.PI * 2) * 140; y -= hopSum(t, [8.0, 8.4, 8.8, 9.2], 0.4, 50); pose = 'dog_happy'; flip = Math.cos(k * Math.PI * 2) < 0; }
  if (t >= HOSE0 && t < SHAKE0) pose = 'dog_sq';
  if (t >= SHAKE0 && t < 13.9) { pose = 'dog_sq'; rot = Math.sin(t * 50) * 0.12; sx = 1 + 0.06 * Math.sin(t * 50); }
  if (t >= 17.0 && t < 20.0) pose = 'dog_o';
  if (t >= 21.0) { const k = seg(t, 21.0, 21.8); x = lerp(FDX, 1740, k); pose = 'dog_side'; flip = false; if (t >= 21.8) return { hidden: true }; }
  return { x, y, pose, flip, rot, sx };
}
// --------------------------------- Bıdık --------------------------------------
function bidikState(t) {
  if (t < 19.3 || t > 24.2) return null;
  let x = lerp(2700, NB.fence + 40, E.o(seg(t, 19.3, 20.1))), y = lerp(700, 980, E.o(seg(t, 19.3, 20.1))) + Math.sin(t * 3.2) * 10;
  if (t > 23.2) { const k = E.i2(seg(t, 23.2, 24.2)); x += k * 900; y -= k * 500; }
  return { x, y, hands: t >= 20.2 && t < 23.2 ? [[-230, -280, -150], [230, -280, 150]] : [[-150, -130, -150], [150, -130, 150]], rot: 0 };
}
// --------------------------------- Dino (yağmurluk) ---------------------------
function dinoState(t) { if (t < 23.0 || t >= ROOM) return null; const x = lerp(1150, 1540, E.sm(seg(t, 23.0, 24.2))); const jumps = [24.4, 25.0, 25.6, 26.2, 26.8]; return { x, y: FL - hopSum(t, jumps, 0.5, 70), jumps }; }
// --------------------------------- bakış --------------------------------------
// Pofi'nin gerçek kafa merkezi (pofiBase'i çağırmadan; özyineleme yok)
function pofiPos(t) { if (t >= ROOM) return [ROOMP, 1485 - PR]; if (t >= CLIMB0) { const k = seg(t, CLIMB0, CLIMB1); return [lerp(PX, 1890, E.sm(seg(t, CLIMB0, CLIMB0 + 0.3))), lerp(FL, 1080, E.sm(k)) - Math.abs(Math.sin(k * 14)) * 12 - PR]; }
  return [PX, FL - PR - (t >= BURST && t < BURST + 0.5 ? hopSum(t, [BURST], 0.5, 120) : 0)]; }
function headOf(k, t) {
  switch (k) {
    case 'P': return pofiPos(t);
    case 'T': { const b = pitirBase(t); return [b.x, b.y - TR]; }   // gerçek konum: uçarken de takip
    case 'F': { const d = dogState(t); return d.hidden ? [1740, 1500] : [d.x, d.y - 80]; }
    case 'B': { const b = bidikState(t); return b ? [b.x, b.y - 100] : [2300, 800]; }
    case 'M': return t >= ROOM ? [1000, 1400] : [1470, 1300];
    case 'D': { const d = dinoState(t); return d ? [d.x, d.y - 100] : [1500, 1500]; }
    case 'TREE': return [NB.tree.x, 950];
    case 'LEAVES': return [2400, 1250];
    case 'WIN': return [TWX, 1200];
    case 'FENCE': return [NB.fence, 1200];
    case 'ANT': return [NB.antenna.x, 700];
    case 'SKY': return [2000, 500];
    case 'MUG': return [ROOMP + 120, 1420];
    case 'LEAF': { const l = leafIn(t); return l ? [l.x, l.y] : [ROOMP + 120, 1420]; }
  }
  return [2000, 1400];
}
const LOOK = {
  P: [[0, 'TREE'], [1.6, 'T'], [4.1, 'T'], [6.3, 'T'], [9.6, 'T'], [11.4, 'T'], [12.9, 'F'], [14.0, 'FENCE'], [17.0, 'T'], [HANG, 'T'], [20.1, 'B'], [23.1, 'T'], [25.7, 'M'], [26.4, 'D'], [26.8, 'T'], [ROOM, 'T'], [LEAF0, 'LEAF'], [PLOP, 'MUG']],
  T: [[0, 'P'], [4.1, 'P'], [7.6, 'LEAVES'], [9.6, 'P'], [14.6, 'FENCE'], [17.0, 'P'], [HANG, 'SKY'], [20.1, 'B'], [23.1, 'P'], [ROOM, 'P'], [LEAF0, 'LEAF'], [PLOP, 'P']],
  F: [[0, 'P'], [1.6, 'P'], [4.1, 'WIN'], [7.6, 'LEAVES'], [9.6, 'T'], [12.9, 'P'], [14.6, 'FENCE'], [17.0, 'T'], [20.1, 'B']],
  B: [[0, 'FENCE'], [20.2, 'P'], [21.6, 'T'], [23.1, 'SKY']],
  M: [[0, 'P'], [4.1, 'WIN'], [9.6, 'T'], [12.9, 'P'], [17.0, 'T'], [HANG, 'T'], [25.7, 'P'], [ROOM, 'P'], [LEAF0, 'LEAF'], [PLOP, 'P']],
  D: [[0, 'P'], [24.4, 'T'], [25.0, 'P'], [26.0, 'T']],
};
// bakış geçişi: hedef değişince göz 0.14 sn'de kayar (sakkad), anlık sıçrama yok
function lookAt(w, t) { return lookRaw(w, t); }
// dururken küçük canlı göz kıpırtıları (adımlı, ~0.6 sn'de bir)
function microSac(w, t) { const sd = w.charCodeAt(0), i = Math.floor(t * 1.7 + sd * 0.37); return [(hash(i * 3 + sd) - 0.5) * 36, (hash(i * 7 + sd) - 0.5) * 22]; }
// büyük bakış değişiminde göz kırpma (0.16 sn)
function gazeBlink(w, t) { const L = LOOK[w]; for (let j = 1; j < L.length; j++) { const a = t - L[j][0]; if (a < 0 || a > 0.16) continue; const p0 = headOf(L[j - 1][1], L[j][0]), p1 = headOf(L[j][1], L[j][0]); if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 250) return Math.sin(a / 0.16 * Math.PI); } return 0; }
function lookRaw(w, t) { const L = LOOK[w]; let i = 0; for (let j = 0; j < L.length; j++) if (t >= L[j][0]) i = j;
  const cur = headOf(L[i][1], t); if (i === 0) return cur; const k = E.io(seg(t, L[i][0], L[i][0] + 0.14)); if (k >= 1) return cur;
  const prv = headOf(L[i - 1][1], t); return [lerp(prv[0], cur[0], k), lerp(prv[1], cur[1], k)]; }
function lookDir(w, t, from) { const p = lookAt(w, t); const dx = p[0] - from[0], dy = p[1] - from[1], L = Math.max(1, Math.hypot(dx, dy)); return [dx / L, dy / L]; }
// --------------------------------- POFİ ---------------------------------------
function pofiBase(t) {
  let x = PX, y = FL, rot = 0, hands = null, hold = null, air = false, sy = 1;
  if (t >= ROOM) { x = ROOMP; y = 1485; hands = [[-1.0, 0.5], [0.9, 0.1]]; hold = hp => mug(hp[1][0], hp[1][1], t); if (t >= PLOP + 0.2) { x += Math.sin(t * 60) * 2 * (t < 35 ? 1 : 0); } }
  else {
    if (t >= BURST && t < BURST + 0.5) { y -= hopSum(t, [BURST], 0.5, 120); air = true; hands = [[-1.4, -0.9], [1.4, -0.9]]; }
    if (t >= 1.8 && t < 4.1) hands = [[-1.0, 0.6], [1.55, -0.35]];       // çitin ötesini gösterir
    if (t >= 6.4 && t < 9.6) { hands = [[0.7, 0.4], [1.35, 0.25]]; hold = hp => blower(hp[1][0] + 20, hp[1][1], t >= BLOW0 && t < BLOW1); }
    if (t >= HOSE0 && t < 14.4) { hands = [[-0.9, 0.75], [0.9, 0.75]]; sy = 1 - 0.06 * seg(t, HOSE0, HOSE1); }
    if (t >= 14.6 && t < 16.6) { const ph = since(t, BOARDS); const up = ph < 0.4 ? Math.sin(ph / 0.4 * Math.PI) : 0; hands = [[-1.0, 0.5], [1.2, -0.9 + up * 0.9]]; hold = hp => hammer(hp[1][0], hp[1][1], -0.6 + up * 1.4); }
    if (t >= HANG && t < 21.0) hands = [[-1.2, -0.6], [1.2, -0.6]];
    if (t >= 25.7 && t < 27.0) hands = [[0.35, 0.55], [-0.35, 0.55]];
    if (t >= 27.0) { hands = [[-1.0, 0.5], [0.8, -1.2]]; hold = hp => umbrella(hp[1][0], hp[1][1], t); }
    if (t >= CLIMB0) { const k = seg(t, CLIMB0, CLIMB1); x = lerp(PX, 1890, E.sm(seg(t, CLIMB0, CLIMB0 + 0.3))); y = lerp(FL, 1080, E.sm(k)) - Math.abs(Math.sin(k * 14)) * 12; }
  }
  const b = { x, y, rot, air, sy, look: lookAt('P', t), talk: talkLvl('P', t) };
  if (hands) b.hands = hands; if (hold) b.hold = hold;
  if (t >= PILE0 && t < BURST) b.hidden2 = true;
  return b;
}
const POFI_EXPR = [[0, 'neutral'], [0.25, 'shock'], [BURST, 'determined'], [4.1, 'determined'], [6.3, 'happy'], [9.6, 'happy'], [HOSE0, 'shock'], [12.0, 'sad'], [SHAKE0, 'strain'], [14.0, 'determined'],
  [17.0, 'confused'], [HANG, 'shock'], [20.1, 'confused'], [23.1, 'confused'], [25.7, 'determined'], [26.3, 'sad'], [27.0, 'neutral'], [ROOM, 'happy'], [31.2, 'happy'], [PLOP, 'strain'], [34.2, 'determined']];
const POFI_IMP = [[BURST + 0.5, 0.4], [HOSE0, 0.3], [SHAKE0, 0.25], ...BOARDS.map(a => [a, 0.12]), [PLOP, 0.3]];
// --------------------------------- PITIR --------------------------------------
function trampK(t) { let d = 0; for (const a of [...TJ, LAUNCH]) { const u = t - a; if (u > -0.12 && u < 0.12) d = Math.max(d, 1 - Math.abs(u) / 0.12); } return d; }
function pitirBase(t) {
  let x = TWX, y = 1300, hands = null, hold = null, air = false, rot = 0;
  if (t >= ROOM) { x = ROOMT; y = 1450; hands = [[-1.0, 0.55], [0.45, 0.6]]; hold = hp => mug(hp[0][0], hp[0][1], t, true); }
  else if (t < 9.6) { if (t >= 4.3 && t < 6.2) hands = [[-0.5, -0.3], [1.05, 0.45]]; }
  else if (t < 16.5) { x = TFX; y = 1530; if (t >= 10.2) { hands = [[-1.2, 0.0], [-0.6, 0.2]]; hold = hp => hoseNozzle(hp[0][0], hp[0][1], t >= HOSE0 && t < HOSE1); } if (t >= 12.8 && t < 14.6) hands = [[-0.6, -0.9], [0.6, -0.9]]; }
  else if (t < TJ[0]) { const h = hops(t, { t0: 16.5, t1: TJ[0], x0: TFX, x1: TRX, n: 2, h: 60, y0: 1530, y1: 1415 }); x = h.x; y = h.y; air = h.air; }
  else if (t < LAUNCH) { x = TRX; const a = t < TJ[1] ? TJ[0] : TJ[1], b = t < TJ[1] ? TJ[1] : LAUNCH, hh = t < TJ[1] ? 420 : 560; const u = seg(t, a, b); y = 1415 + trampK(t) * 40 - 4 * u * (1 - u) * hh; air = u > 0.05 && u < 0.95; if (t >= TJ[1]) hands = [[-0.75, -0.55], [0.75, -0.55]]; }
  else if (t < HANG) { const a = arc(t, LAUNCH, HANG, TRX, 1415, NB.antenna.x, 800, 700); x = a.x; y = a.y; air = true; rot = -a.k * TAU; hands = [[-1.3, -0.7], [1.3, -0.7]]; }
  else { x = NB.antenna.x + Math.sin((t - HANG) * 2.4) * 18 * Math.exp(-(t - HANG) * 0.3); y = 800; hands = [[-0.35, -1.55], [0.35, -1.55]]; if (t >= CLIMB1 - 0.3) { hands = [[-0.35, -1.55], [1.0, 0.4]]; } }
  const b = { x, y, rot, air, look: lookAt('T', t), talk: talkLvl('T', t) };
  if (hands) b.hands = hands; if (hold) b.hold = hold;
  if (t < 9.6) b.inWin = true;
  // dönüş oyunculuğu: hortumu alırken sırtı dönük, sonra Pofi'ye döner; trambolin'e zıplarken gittiği yöne bakar
  if (t >= 9.6 && t < 10.15) b.yaw = lerp(Math.PI, -0.55, E.io(seg(t, 9.9, 10.15)));
  if (t >= 16.5 && t < TJ[0]) b.yaw = lerp(-0.4, 0.95, E.io(seg(t, 16.5, 16.7)));
  if (t >= HANG && t < ROOM) b.shiver = t >= STORM0;
  return b;
}
const PITIR_EXPR = [[0, 'happy'], [6.3, 'confused'], [8.3, 'shock'], [9.6, 'determined'], [12.8, 'laugh'], [14.6, 'confused'], [TJ[0], 'laugh'], [LAUNCH, 'excited'], [HANG - 0.2, 'scared'], [ROOM, 'confused'], [31.2, 'happy'], [PLOP, 'laugh']];
const PITIR_IMP = [[TJ[0], 0.3], [TJ[1], 0.3], [LAUNCH, 0.35], [HANG, 0.4], [9.6, 0.2]];
defineChar('pofi', pofiBase, POFI_EXPR, POFI_IMP);
defineChar('pitir', pitirBase, PITIR_EXPR, PITIR_IMP);
// --------------------------------- nesneler -----------------------------------
function blower(x, y, on) { X.save(); X.translate(x, y); rr(-40, -34, 70, 60, 14, lgrad(0, -34, 0, 26, ['#ffd23f', '#e0a31e']), 6); rr(20, -16, 150, 30, 12, lgrad(0, -16, 0, 14, ['#ff7a5c', '#d9453a']), 6); circ(-6, -4, 14, '#3a3a48', 4);
  if (on) for (let i = 0; i < 3; i++) line(180, -6 + i * 8 - 8, 230 + Math.random() * 0, -6 + i * 8 - 8, 'rgba(255,255,255,.7)', 4); X.restore(); }
function hammer(x, y, r) { X.save(); X.translate(x, y); X.rotate(r); rr(-8, -90, 16, 100, 6, '#b07a4a', 5); rr(-34, -110, 68, 34, 8, '#8c99a6', 6); X.restore(); }
function umbrella(x, y, t) { const k = E.back(seg(t, 27.0, 27.4)); X.save(); X.translate(x, y); line(0, 0, 0, -150 * k, OL, 9); X.translate(0, -150 * k);
  X.beginPath(); X.moveTo(-170 * k, 30); X.quadraticCurveTo(0, -140 * k, 170 * k, 30); for (let i = 4; i >= 0; i--) { const xx = -170 * k + i * 85 * k; X.quadraticCurveTo(xx + 42 * k, 10, xx, 30); } sty(lgrad(-170, 0, 170, 0, ['#ffd23f', '#ff8a1c']), 7); X.fill(); X.stroke(); X.restore(); }
function mug(x, y, t, pink = false) { X.save(); X.translate(x, y); rr(-30, -60, 60, 64, 12, pink ? '#ff8fb3' : '#5ff0dc', 6); X.beginPath(); X.arc(34, -30, 16, -1.3, 1.3); sty(null, 7); X.stroke(); ell(0, -58, 26, 7, '#7a4a2a', 4);
  for (let i = 0; i < 2; i++) withAlpha(0.5, () => { X.beginPath(); const sx = -8 + i * 16; X.moveTo(sx, -70); X.quadraticCurveTo(sx + 10 * Math.sin(t * 3 + i), -95, sx, -120); X.strokeStyle = '#fff'; X.lineWidth = 5; X.stroke(); });
  if (!pink && t >= PLOP) nbLeaf(4, -64, 1.3, 0.3, '#ff6b35'); X.restore(); }
function hoseNozzle(x, y, on) { X.save(); X.translate(x, y); rr(-70, -14, 80, 28, 10, '#3dd66b', 6); rr(-96, -10, 30, 20, 6, '#c9ced8', 5); X.restore(); line(x + 10, y, x + 80, y + 120, '#2aa84a', 12); }
function leafIn(t) { if (t < LEAF0 || t >= PLOP) return null; const k = seg(t, LEAF0, PLOP); return { x: lerp(870, ROOMP + 124, k) + Math.sin(k * 9) * 50 * (1 - k), y: lerp(980, 1360, E.sm(k)), rot: Math.sin(k * 9) * 0.8 }; }
// yaprak çığı / akışlar
const PILE = []; for (let i = 0; i < 90; i++) PILE.push({ a: hash(i) * Math.PI, r: hash(i + 9), c: LEAFC[i % 5], d: hash(i + 31) * 0.6, rot: hash(i + 5) * 6 });
function pileH(t) { return t < PILE0 ? 0 : t < BURST ? E.o(seg(t, PILE0, 0.9)) : 0.25; }
function drawPile(t) {
  const h = pileH(t); if (h <= 0) return; const cx = PX;
  if (t < BURST) { X.beginPath(); X.ellipse(cx, FL + 10, 215, 100 * h + 10, 0, Math.PI, TAU); X.closePath(); sty(lgrad(0, FL - 150, 0, FL, ['#ffb347', '#e8692a']), 7); X.fill(); X.stroke(); }
  if (t < BURST) for (const L of PILE) { const k = seg(t, PILE0 + L.d * 0.5, PILE0 + L.d * 0.5 + 0.35); if (k <= 0) continue; const tx = cx + Math.cos(L.a) * 170 * L.r, ty = FL - Math.sin(L.a) * 100 * h * (0.3 + 0.7 * L.r); nbLeaf(lerp(NB.tree.x - 200 + L.r * 300, tx, E.i2(k)), lerp(800, ty, E.i2(k)), 1.5, L.rot + k * 3, L.c); }
  else for (const L of PILE) { const tx = cx + Math.cos(L.a) * 190 * L.r, ty = FL - Math.sin(L.a) * 40 * L.r; nbLeaf(tx, ty, 1.4, L.rot, L.c); }
}
function burstLeaves(t) { if (t < BURST || t > BURST + 1.6) return; const k = t - BURST; for (let i = 0; i < 40; i++) { const a = -Math.PI * (0.1 + 0.8 * hash(i + 2)), v = 700 + hash(i + 3) * 700; const x = PX + Math.cos(a) * v * k, y = FL - 120 + Math.sin(a) * v * k + 900 * k * k; if (y > FL + 40) continue; nbLeaf(x, y, 1.4, k * 8 + i, LEAFC[i % 5]); } }
function blowStream(t) { if (t < BLOW0 || t > BLOW1 + 0.8) return; for (let i = 0; i < 46; i++) { const t0 = BLOW0 + i * 0.038, k = (t - t0) / 0.75; if (k < 0 || k > 1) continue; const x = lerp(PX + 230, TWX - 40 + hash(i) * 80, k), y = lerp(1480, 1220 + hash(i + 4) * 100, k) - Math.sin(k * Math.PI) * 160; nbLeaf(x, y, 1.3, k * 10 + i, LEAFC[i % 5]); } }
function winLeaves(t) { const f = E.sm(seg(t, BLOW0 + 0.4, BLOW1 + 0.6)); if (f <= 0) return; const W0 = NB.twin; X.save(); X.beginPath(); X.rect(W0.x0, W0.y0, W0.x1 - W0.x0, W0.y1 - W0.y0); X.clip();
  for (let i = 0; i < 60; i++) { const x = W0.x0 + hash(i) * (W0.x1 - W0.x0), y = W0.y1 - hash(i + 7) * (W0.y1 - W0.y0) * f * 1.1; nbLeaf(x, y, 1.6, hash(i + 3) * 6, LEAFC[i % 5]); } X.restore(); }
function waterStream(t) { if (t < HOSE0 || t > HOSE1 + 0.2) return; const p = pitirBase(t); const sx = p.x - 1.2 * TR - 96, sy = p.y - TR; const k = seg(t, HOSE0, HOSE0 + 0.25);
  X.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20 * k; const x = lerp(sx, PX + 20, u), y = lerp(sy, FL - 2 * PR + 40, u) - Math.sin(u * Math.PI) * 220; i ? X.lineTo(x, y) : X.moveTo(x, y); }
  X.strokeStyle = OL; X.lineWidth = 30; X.stroke(); X.strokeStyle = '#7fd4ff'; X.lineWidth = 20; X.stroke(); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 6; X.stroke(); }
// --------------------------------- karakter çizimleri -------------------------
function drawDog(t) { const d = dogState(t); if (d.hidden) return; let pose = d.pose;
  if (['dog_n', 'dog_o', 'dog_pant'].includes(pose)) { const dir = lookDir('F', t, [d.x, d.y - 80]); if (Math.abs(dir[0]) > 0.35) pose += dir[0] < 0 ? '_L' : '_R'; }
  drawSprite(pose, d.x, d.y, d.room ? 120 : DOGH, { rot: d.rot || 0, sx: d.sx || 1, flip: d.flip }); }
function drawCatWin(t) { let pose = 'cat_open'; if (t >= 1.0 && t < 4.0) pose = 'cat_wide'; if (t >= 25.7 && t < 27.4) pose = 'cat_annoy'; if (t >= 12.9 && t < 13.9) pose = 'cat_annoy';
  const dir = lookDir('M', t, [1470, 1300]); if (Math.abs(dir[0]) > 0.3) pose += dir[0] < 0 ? '_L' : '_R'; drawSprite(pose, 1470, NB.pwin.y1 + 4, CATH, {}); }
function drawBidik(t) { const b = bidikState(t); if (!b) return; const dir = lookDir('B', t, [b.x, b.y - 100]);
  const st = { look: [dir[0] * 20, dir[1] * 16], eyes: (t % 3.3) < 0.12 ? 'blink' : 'open', wide: false, brow: 6, worry: false, amp: ampOf('B', t), mouth: 'flat', prop: t * 28, hands: b.hands, front: false, sweat: false };
  drawSVG(bidikSVG(st), b.x, b.y, BS, b.rot); }
function drawDino(t) { const d = dinoState(t); if (!d) return; const dir = lookDir('D', t, [d.x, d.y - 100]); const st = { look: [dir[0] * 10, dir[1] * 8], eyes: since(t, d.jumps) < 0.5 ? 'happy' : 'open', mouth: 'smile', arm: -30, tail: Math.sin(t * 3) * 12, rot: 0 };
  drawSVG(dinoSVG(st), d.x, d.y, DS);
  X.save(); X.translate(d.x, d.y - 230 * DS); X.beginPath(); X.arc(0, 0, 122 * DS, Math.PI * 1.08, Math.PI * 1.92); X.closePath(); sty(lgrad(0, -120 * DS, 0, 0, ['#ffe066', '#f0b400']), 6); X.fill(); X.stroke(); X.restore();
  for (const a of d.jumps) { droplets(d.x, FL, a + 0.5, t, 8, 500, a * 7, 0.6, 2600, 0.7); } ell(d.x, FL + 6, 110, 20, 'rgba(120,150,220,.45)', 0); }
// --------------------------------- altyazı ------------------------------------
const SUBCOL = { P: '#5ff0dc', T: '#ff9ec4', B: '#c7a4ff' };
function subtitle(t) {
  const L = LINES.find(L => t >= L.t - 0.05 && t < L.t + L.d + 0.3); if (!L) return;
  const k = seg(t, L.t - 0.05, L.t + 0.1), out = seg(t, L.t + L.d + 0.15, L.t + L.d + 0.3); const rows = L.txt.split('|');
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1 - out; X.translate(W / 2, 1500); X.scale(0.85 + 0.15 * E.back(k), 0.85 + 0.15 * E.back(k));
  X.font = 'bold 66px PoppinsB, DejaVu Sans, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  rows.forEach((r, i) => { const y = (i - (rows.length - 1) / 2) * 84; X.lineWidth = 16; X.strokeStyle = '#1B1B1F'; X.strokeText(r, 0, y); X.fillStyle = '#ffffff'; X.fillText(r, 0, y); });
  X.fillStyle = SUBCOL[L.who]; X.strokeStyle = '#1B1B1F'; X.lineWidth = 6; X.beginPath(); X.roundRect(-70, rows.length * 42 + 6, 140, 16, 8); X.fill(); X.stroke(); X.restore();
}
// --------------------------------- kamera -------------------------------------
function cam(t) {
  let c;
  if (t < 1.6) c = kf(t, [[0, [1960, 1300, 1.42]], [1.6, [1960, 1330, 1.5]]]);
  else if (t < 4.1) c = kf(t, [[1.6, [1890, 1390, 1.42]], [4.1, [1895, 1395, 1.48]]]);
  else if (t < 6.3) c = kf(t, [[4.1, [2845, 1250, 1.55]], [6.3, [2845, 1250, 1.62]]]);
  else if (t < 9.6) c = kf(t, [[6.3, [2400, 1290, 0.92]], [9.6, [2405, 1295, 0.95]]]);
  else if (t < 14.6) c = kf(t, [[9.6, [2040, 1400, 1.16]], [14.6, [2040, 1405, 1.18]]]);
  else if (t < 17.0) c = kf(t, [[14.6, [2125, 1250, 1.0]], [17.0, [2130, 1250, 1.02]]]);
  else if (t < 20.0) c = kf(t, [[17.0, [2380, 1200, 0.88]], [LAUNCH, [2380, 1120, 0.86]], [HANG, [1950, 950, 0.84], 'io'], [20.0, [1950, 960, 0.86]]]);
  else if (t < 23.1) c = kf(t, [[20.0, [2000, 1100, 1.0]], [23.1, [1990, 1100, 1.04]]]);
  else if (t < 25.7) c = kf(t, [[23.1, [1800, 650, 1.4]], [25.7, [1800, 640, 1.48]]]);
  else if (t < 27.0) c = kf(t, [[25.7, [1750, 1270, 1.18]], [27.0, [1755, 1270, 1.22]]]);
  else if (t < ROOM) c = kf(t, [[27.0, [1850, 1100, 0.8]], [ROOM, [1850, 1000, 0.85]]]);
  else c = kf(t, [[ROOM, [560, 1380, 1.05]], [31.5, [570, 1390, 1.12]], [LEAF0, [600, 1350, 1.12]], [PLOP, [640, 1380, 1.35], 'io'], [T_END, [640, 1380, 1.42]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
addShake(BURST, 18, 0.4); addShake(HOSE0, 6, 1.2); BOARDS.forEach(a => addShake(a, 8, 0.2)); addShake(HANG, 16, 0.4); THUNDER.forEach(a => addShake(a, 22, 0.6)); addShake(PLOP, 6, 0.3);
// --------------------------------- ses ----------------------------------------
cue(0.0, 'slide_up', 0.4, 0.6); cue(0.25, 'gasp', 0.6); cue(0.35, 'scramble', 0.5, 0.7); cue(0.6, 'whoosh_big', 0.5, 0.8); cue(0.9, 'thud', 0.6); cue(BURST, 'pop', 0.9); cue(BURST + 0.02, 'whoosh', 0.6);
cue(6.4, 'button', 0.5); cue(BLOW0, 'vacuum', 0.6, 1.4); cue(BLOW0 + 1.0, 'whoosh_big', 0.5); cue(BLOW1 - 0.2, 'crash', 0.4, 1.6); cue(8.4, 'gasp', 0.4, 1.3); cue(8.1, 'bark', 0.6); cue(8.9, 'bark', 0.5, 1.1);
cue(HOSE0, 'splash_big', 0.7, 1.2); cue(HOSE0 + 0.4, 'splash_small', 0.6); cue(HOSE0 + 0.9, 'splash_small', 0.6, 0.9); cue(SHAKE0, 'scramble', 0.6, 1.3); cue(SHAKE0 + 0.1, 'splash_small', 0.5, 1.3); cue(12.9, 'laugh_hits', 0.5, 1.2);
BOARDS.forEach((a, i) => { cue(a, 'thud', 0.7, 1 + i * 0.05); cue(a + 0.03, 'ting', 0.25, 0.8); });
cue(16.5, 'step', 0.4); [TJ[0], TJ[1], LAUNCH].forEach((a, i) => cue(a, 'boing_big', 0.6 + i * 0.15, 1 - i * 0.1)); cue(LAUNCH + 0.1, 'whoosh_big', 0.7); cue(HANG, 'crash', 0.6, 1.4); cue(HANG + 0.05, 'ting', 0.5, 0.7);
cue(19.3, 'vacuum', 0.2, 2.3); cue(STORM0, 'swell', 0.3, 0.5); THUNDER.forEach(a => cue(a, 'boom', 0.9, 0.55)); cue(24.4, 'splash_small', 0.5); cue(25.0, 'splash_small', 0.5, 1.1); cue(25.6, 'splash_small', 0.5); cue(26.2, 'splash_small', 0.4, 1.1); cue(25.9, 'meow', 0.4, 0.8); cue(26.4, 'sigh', 0.6);
cue(27.05, 'pop', 0.6, 0.8); cue(LADDER, 'thud', 0.5, 1.2); for (let i = 0; i < 5; i++) cue(CLIMB0 + i * 0.26, 'step', 0.35, 0.9); cue(ROOM, 'iris', 0.2);
cue(30.9, 'meow', 0.25, 1.2); cue(LEAF0, 'whoosh', 0.25, 1.6); cue(PLOP, 'pop', 0.6, 1.4); cue(PLOP + 0.3, 'record_stop', 0.4); cue(IRIS, 'iris', 0.6);
const MUSIC = [
  { t0: 0, t1: 1.6, style: 'none' }, { t0: 1.6, t1: 14.6, style: 'sneaky' }, { t0: 14.6, t1: HANG, style: 'chase' }, { t0: HANG, t1: STORM0, style: 'none' },
  { t0: STORM0, t1: 27.0, style: 'tension' }, { t0: 27.0, t1: PLOP, style: 'lounge' }, { t0: PLOP + 0.4, t1: T_END, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
// --------------------------------- sahne --------------------------------------
function drawOutside(t, c) {
  const n = nightK(t), shake = t < 0.6 ? 1 - seg(t, 0.3, 0.6) : 0;
  nbSky(c, n); applyCam(c, t);
  nbBack(t, c, n, shake);
  // pencere içleri
  nbWindowBack(NB.pwin, n); nbWindowBack(NB.twin, n);
  drawCatWin(t);
  const q = evalChar('pitir', t);
  if (q.inWin) { X.save(); X.beginPath(); X.rect(NB.twin.x0, NB.twin.y0, NB.twin.x1 - NB.twin.x0, NB.twin.y1 - NB.twin.y0); X.clip(); drawBall('pitir', t, q); X.restore(); }
  winLeaves(t);
  nbWindowFront(NB.pwin, n); nbWindowFront(NB.twin, n, 1);
  nbDark(n * 0.6);
  // çit, trambolin
  const tall = E.sm(seg(t, BOARDS[0], BOARDS[4] + 0.2));
  nbTrampoline(TRX, FL, trampK(t) * 40, 'back', n);
  if (!q.inWin && t < 16.5) { const p = pitirBase(t); rr(p.x - 60, 1530, 120, 70, 12, '#3b7fe0', 6); }   // kova
  // merdiven
  if (t >= LADDER) { const k = E.o(seg(t, LADDER, LADDER + 0.35)); X.save(); X.translate(1880, FL); X.rotate(-0.12 * k - (1 - k) * 1.2); line(-50, 0, -50, -780, OL, 14); line(50, 0, 50, -780, OL, 14); line(-50, 0, -50, -780, '#e8c08a', 8); line(50, 0, 50, -780, '#e8c08a', 8); for (let y = -60; y > -780; y -= 90) { line(-50, y, 50, y, OL, 12); line(-50, y, 50, y, '#e8c08a', 6); } X.restore(); }
  const p = evalChar('pofi', t);
  shadow(p.x, FL + 4, FL - p.y, 130); if (!q.inWin && q.y > 1300) shadow(q.x, FL + 4, FL - q.y, 110);
  const d = dogState(t); if (!d.hidden) shadow(d.x, FL + 4, FL - d.y, 95);
  if (!q.inWin) { drawBall('pitir', t, q); }
  nbFence(tall, n);
  nbTrampoline(TRX, FL, trampK(t) * 40, 'front', n);
  drawDog(t);
  drawBall('pofi', t, p);
  drawPile(t); burstLeaves(t);
  drawDino(t);
  drawBidik(t);
  blowStream(t); waterStream(t);
  // ıslaklık damlaları
  if (t >= HOSE0 && t < 15) droplets(PX, FL - 2 * PR + 40, HOSE0 + 0.25, t, 14, 600, 4, 1.4, 2600, 0.9);
  if (t >= SHAKE0) droplets(d.x || FDX, FL - 70, SHAKE0, t, 18, 700, 11, 0.9, 2600, 0.8);
  if (t >= HOSE1 && t < 17) for (let i = 0; i < 3; i++) { const yy = FL - 2 * PR + 40 + ((t * 0.9 + i * 0.33) % 1) * 200; withAlpha(0.8, () => ell(PX - 60 + i * 60, yy, 7, 11, '#7fd4ff', 3)); }
  impactBurst(PX, FL - 150, BURST, t, 140, '#fff36a'); dust(PX, FL + 4, BURST + 0.5, t, 5, 50);
  BOARDS.forEach(a => impactBurst(NB.fence, FL - 300, a, t, 70, '#fff36a', 0.2));
  impactBurst(NB.antenna.x, 640, HANG, t, 100, '#fff36a'); sparkles(NB.antenna.x, 600, HANG, t, 6, 120);
  // titreme/ıslak Pıtır
  if (q.shiver && !q.inWin) for (let i = 0; i < 2; i++) withAlpha(0.7, () => { X.beginPath(); X.moveTo(q.x + (i ? 110 : -110), q.y - 160); X.lineTo(q.x + (i ? 125 : -125), q.y - 140); X.lineTo(q.x + (i ? 110 : -110), q.y - 120); sty(null, 5, '#ffffff'); X.stroke(); });
  nbFront(t, c, n);
  nbRain(t, rainK(t));
  for (const a of THUNDER) if (t > a && t < a + 0.25) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(230,235,255,${0.55 * (1 - (t - a) / 0.25)})`; X.fillRect(0, 0, W, H); X.restore(); }
}
function drawRoom(t, c) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#f6c98a'; X.fillRect(0, 0, W, H); applyCam(c, t);
  roomBack(t);
  // Dino pencerenin dışında su birikintisinde
  const p = evalChar('pofi', t), q = evalChar('pitir', t);
  drawDog(t);
  // Mırmır koltuk kolunda
  { let pose = t >= 33.0 ? 'cat_sleep' : 'cat_open'; const dir = lookDir('M', t, [1000, 1380]); if (pose !== 'cat_sleep' && Math.abs(dir[0]) > 0.3) pose += dir[0] < 0 ? '_L' : '_R'; drawSprite(pose, 935, 1335, 120, {}); }
  drawBall('pitir', t, q);
  // battaniye
  X.save(); X.translate(q.x, q.y + 30); X.beginPath(); X.moveTo(-120, -30); X.quadraticCurveTo(0, -80, 120, -30); X.lineTo(110, 70); X.lineTo(-110, 70); X.closePath(); sty(lgrad(-120, 0, 120, 0, ['#ffd23f', '#ffb347']), 7); X.fill(); X.stroke(); for (let i = -2; i <= 2; i++) line(i * 45, -50, i * 42, 66, 'rgba(232,65,60,.5)', 8); X.restore();
  drawBall('pofi', t, p);
  roomSofaFront();
  const l = leafIn(t); if (l) nbLeaf(l.x, l.y, 1.4, l.rot, '#ff6b35');
  if (t >= PLOP) { impactBurst(ROOMP + 128, 1355, PLOP, t, 60, '#ffffff', 0.25); droplets(ROOMP + 128, 1360, PLOP, t, 6, 300, 9, 0.6, 2600, 0.5); }
  if (t >= PLOP + 0.2) for (let i = 0; i < 3; i++) withAlpha(0.8 * (Math.sin(t * 30) > 0 ? 1 : 0.3), () => line(ROOMP + 70 + i * 16, 1240 - i * 10, ROOMP + 96 + i * 20, 1220 - i * 14, '#1B1B1F', 6));
}
function drawAt(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const c = cam(t);
  if (t >= ROOM) drawRoom(t, c); else drawOutside(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t > LAUNCH && t < HANG) speedLinesScreen(t, 0.35, -Math.PI / 4);
  if (t > PLOP && t < PLOP + 0.35) focusLines(t, 0.6 * (1 - seg(t, PLOP, PLOP + 0.35)));
  grade(t, 0);
  if (t > ROOM - 0.25 && t < ROOM + 0.25) { const k = 1 - Math.abs(t - ROOM) / 0.25; X.fillStyle = `rgba(10,5,8,${k})`; X.fillRect(0, 0, W, H); }
  subtitle(t);
  if (t > IRIS) { const [sx, sy] = toScreen(c, ROOMP, 1375); iris(sx, sy, lerp(1400, 0, E.io(seg(t, IRIS, T_END - 0.25)))); }
}
function renderFrame(f) { const t = f / FPS, fast = (t > 16.4 && t < HANG + 0.15) || (t > BURST - 0.05 && t < BURST + 0.6); renderBlurred(drawAt, t, CUTS, fast ? 12 : 4); }
window.renderFrame = renderFrame;
const SPRN = ['dog_n', 'dog_sq', 'dog_o', 'dog_happy', 'dog_pant', 'dog_side', 'dog_n_L', 'dog_n_R', 'dog_o_L', 'dog_o_R', 'dog_pant_L', 'dog_pant_R',
  'cat_sleep', 'cat_open', 'cat_annoy', 'cat_meow', 'cat_paw', 'cat_wide', ...['open', 'annoy', 'wide', 'meow'].flatMap(n => ['cat_' + n + '_L', 'cat_' + n + '_R'])];
SPRN.push('P_body', 'T_body', 'T_back');
for (const n of ['neutral', 'shock', 'determined', 'confused', 'bored', 'happy', 'scared', 'strain', 'bite', 'sad', 'laugh', 'excited']) SPRN.push('P_' + n + '_f');
for (const n of ['neutral', 'happy', 'scared', 'determined', 'strain']) for (let k = 0; k < 4; k++) SPRN.push(`P_${n}_o${k}_f`);
for (const n of ['excited', 'determined', 'happy', 'scared', 'shock', 'confused', 'laugh', 'neutral']) SPRN.push('T_' + n + '_f');
for (const n of ['excited', 'determined', 'shock', 'happy', 'scared', 'confused']) for (let k = 0; k < 4; k++) SPRN.push(`T_${n}_o${k}_f`);
loadSprites('sprites', SPRN, () => document.fonts.load('66px PoppinsB').then(() => { window.ready = true; }));
