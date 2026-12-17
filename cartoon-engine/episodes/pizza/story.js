'use strict';
// ===========================================================================
//  ÇİZGİ ATÖLYE: "5 DAKİKADA MİNİ PİZZA" — ~51 s, seslendirmeli + altyazılı, gerçek tarif adımlarıyla
//  Kanca (sondan bir an: peynir ipi) → geri sarma → tarif: ekmek, sos (Dino sosu Fıstık'ın burnuna), peynir
//  (Pıtır peynir dağı), malzemeler (Fıstık sosisleri çalar), fırın (Bıdık) → peynir taşar → Mırmır pizzayı yer.
// ===========================================================================
const T_END = 50.8; window.T_TOTAL = T_END;
const PR = SPEC.pofi.R, TR = SPEC.pitir.R, FL = KIT.floor, TBY = PZ.tby, SL = PZ.slots, TRY = PZ.trayY;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const hopSum = (t, L, d, h) => { let y = 0; for (const a of L) if (t >= a && t < a + d) { const u = (t - a) / d; y = Math.max(y, 4 * u * (1 - u) * h); } return y; };
const bez = (k, x0, y0, x1, y1, h) => [lerp(x0, x1, k), lerp(y0, y1, k) - 4 * k * (1 - k) * h];
const win = (t, a, b) => t >= a && t < b;
// --------------------------------- replikler ----------------------------------
const LINES = [
  { id: 'p1', who: 'P', t: 2.1, txt: 'Bugün beş dakikada|mini pizza yapıyoruz!' },
  { id: 'p2', who: 'P', t: 5.0, txt: 'Önce tost ekmeğini|tepsiye diz.' },
  { id: 'p3', who: 'P', t: 7.6, txt: 'Üstüne bir kaşık|domates sosu sür.' },
  { id: 'p4', who: 'P', t: 12.1, txt: 'Şimdi kaşar peyniri.|Bir avuç yeter.' },
  { id: 't1', who: 'T', t: 15.0, txt: 'Ben peyniri çok severim!' },
  { id: 't2', who: 'T', t: 17.0, txt: 'Biraz daha...|biraz daha...' },
  { id: 't3', who: 'T', t: 20.0, txt: 'Peynir dağı oldu!' },
  { id: 'p5', who: 'P', t: 21.5, txt: 'Pıtır!|Bir avuç dedim!' },
  { id: 'p6', who: 'P', t: 23.6, txt: 'Mısır, zeytin, sosis...|Ne seversen!' },
  { id: 't4', who: 'T', t: 28.5, txt: 'Sosisler nereye gitti?' },
  { id: 'b1', who: 'B', t: 32.2, txt: 'Fırın 180 derece.|Süre: 8 dakika.' },
  { id: 'p7', who: 'P', t: 35.9, txt: 'Fırını bir büyüğün açsın,|unutmayın!' },
  { id: 'b2', who: 'B', t: 38.6, txt: 'Uyarı! Peynir taşma|riski yüzde yüz!' },
  { id: 'p8', who: 'P', t: 44.4, txt: 'Mırmır!|O benim pizzamdı!' },
  { id: 't5', who: 'T', t: 48.2, txt: 'Abone olun,|sıradaki tarif sizden!' },
];
for (const L of LINES) L.d = AMP[L.id].length / 60;
window.VOICE = LINES.map(L => ({ t: L.t, f: `episodes/pizza/voice/${L.id}.wav`, g: 0.95 }));
function ampOf(who, t) { for (const L of LINES) if (L.who === who && t >= L.t && t < L.t + L.d) return AMP[L.id][Math.floor((t - L.t) * 60)] || 0; return 0; }
function talkLvl(who, t) { t = Math.round(t * 60) / 60 + 1e-6; for (const L of LINES) if (L.who === who && t >= L.t - 0.02 && t < L.t + L.d + 0.02) { const a = ampOf(who, t); return a < 0.12 ? 0 : a < 0.4 ? 1 : a < 0.7 ? 2 : 3; } return null; }
// --------------------------------- zamanlar -----------------------------------
const HOOK = 1.5, RW1 = 1.95, HOOK_S = 46.5;            // kanca: hikâyenin 46.5–48.0 anı; sonra geri sarma
const BREAD = [6.0, 6.45, 6.9, 7.35], SAUCE = [8.3, 8.7, 9.1, 9.5], SQ = 10.45, NOSE = 10.8;
const PCH0 = 13.4, PCH1 = 14.3, GRAB = 15.3, POUR = [[17.3, 17.9, 3], [18.4, 19.0, 2]], DUMP0 = 19.2, DUMP1 = 19.8;
const TOPS = 22.6, CORN = 24.3, OLIVE = 25.1, SAUS = 25.9, DOG0 = 26.3, DOG1 = 26.85, SNAP = [27.0, 27.4, 27.8, 28.2], DOGUP = 29.5, DOGBACK = 30.5;
const BIN0 = 30.0, BIN1 = 30.7, DOOR = 30.9, TAKE = 30.6, WALK1 = 31.35, INOV = 31.7, CLOSE = 31.85, BACK = 32.6, DIAL = 33.0, GLOW = 33.6;
const DING = 38.4, SHAKE0 = 40.0, OB = 41.9, WAVE1 = 43.1, TRAYF = 42.0, TRAYL = 42.7, CJ0 = 43.0, CJ1 = 43.5, PAW = 43.6, EAT0 = 44.0, EAT1 = 45.8;
const PICK = 46.55, BITE = 46.95, DRUN = 47.0, DGRAB = 47.3, SNAPS = 47.9, IRIS = 50.2;
const CUTS = [HOOK, RW1, 10.2, 11.95, 30.4, 35.75, 38.2, OB, 46.3];
const PX = 520, TX = 1100, FX = 1330, DX = 1480, CATX = 150, CATY = KIT.counterTop, BXH = 490, BYH = 1110;
const DOGH = 150, CATH = 125, BS = 0.42, DS = 0.5;
const waveFront = t => lerp(PZ.oven.x + 160, 1760, E.o(seg(t, OB, WAVE1)));
const waveAt = x => OB + (x - PZ.oven.x - 160) / 1600 * 1.0;   // dalga ön kenarının x'e varış zamanı (yaklaşık)
// --------------------------------- konumlar -----------------------------------
function pofiX(t) { if (t < TAKE) return PX; if (t < WALK1) return lerp(PX, 440, E.io(seg(t, TAKE + 0.1, WALK1))); if (t < BACK) return lerp(440, PX, E.io(seg(t, CLOSE, BACK))); return PX; }
const pofiHop = t => t >= OB ? hopSum(t, [waveAt(PX) - 0.2], 0.55, 150) : 0;
const pitirHop = t => (t >= OB ? hopSum(t, [waveAt(TX) - 0.2], 0.55, 150) : 0) + hopSum(t, [20.05], 0.35, 30);
const pofiHead = t => [pofiX(t), FL - PR - pofiHop(t)];
const pitirHead = t => [TX, FL - TR - pitirHop(t)];
const pitirMouth = t => { const [x, y] = pitirHead(t); return [x - 6, y + 0.42 * TR]; };
// --------------------------------- pizzaların durumu -------------------------
function sliceSt(i, t) {
  const st = { k: E.back(seg(t, BREAD[i] + 0.35, BREAD[i] + 0.5)) };
  st.sauce = seg(t, SAUCE[i] + 0.12, SAUCE[i] + 0.35);
  st.cheese = i === 0 ? seg(t, PCH0 + 0.2, PCH1) : 0;
  if (i > 0) { const p = POUR.find(p => p[2] === i); if (p) st.cheese = seg(t, p[0] + 0.15, p[1]); if (t >= DUMP0) st.cheese = 1; }
  st.corn = seg(t, CORN + 0.4 + i * 0.08, CORN + 0.5 + i * 0.08); st.olive = seg(t, OLIVE + 0.4 + i * 0.08, OLIVE + 0.5 + i * 0.08);
  st.saus = t >= SAUS + 0.45 + i * 0.08 ? 2 : 0; if (t >= SNAP[3 - i]) st.saus = 0;
  st.baked = t >= OB;
  if (i === 0) st.eaten = seg(t, EAT0, EAT1);
  return st;
}
// tepsinin dünyadaki yeri (masada / Pofi'nin elinde / fırında / uçarken)
function trayPos(t, hp) {
  if (t < TAKE || t >= TRAYL) return { x: 824, y: TRY, s: 1, on: 'table' };
  if (t >= INOV && t < TRAYF) return { on: 'oven' };
  if (t >= TRAYF) { const k = seg(t, TRAYF, TRAYL); const [x, y] = bez(E.io(k), PZ.oven.x, FL - 120, 824, TRY, 380); return { x, y, s: 1, on: 'fly', rot: Math.sin(k * Math.PI) * 0.3 }; }
  return { on: 'hand' };
}
const mountainH = t => t < DUMP0 ? 0 : t < OB ? 110 * E.back(seg(t, DUMP0, DUMP1)) : 0;
// --------------------------------- Fıstık / Mırmır / Dino / Bıdık ------------
function dogState(t) {
  let x = FX, y = FL, pose = 'dog_n', rot = 0, flip = false, behind = false, cheeks = 0;
  if (t >= NOSE && t < 12.2) pose = t < NOSE + 0.25 ? 'dog_sq' : 'dog_pant';
  if (t >= DOG0 && t < DOGBACK + 0.6) {
    behind = t >= DOG0 + 0.15 && t < DOGBACK + 0.5;
    if (t < DOG1) { x = lerp(FX, 830, E.io(seg(t, DOG0, DOG1))); y = FL - Math.abs(Math.sin(t * 16)) * 10; }
    else if (t < DOGBACK) { x = 830; y = FL; let up = 0; for (const s of SNAP) if (t >= s - 0.15 && t < s + 0.25) up = Math.max(up, Math.sin(seg(t, s - 0.15, s + 0.25) * Math.PI)); if (t >= DOGUP && t < DOGBACK) up = Math.sin(seg(t, DOGUP, DOGBACK) * Math.PI); y = FL - up * 110; pose = up > 0.3 ? 'dog_happy' : 'dog_n'; }
    else { x = lerp(830, FX, E.io(seg(t, DOGBACK, DOGBACK + 0.6))); y = FL - Math.abs(Math.sin(t * 16)) * 10; }
    cheeks = t >= SNAP[0] + 0.1 && t < DOGUP + 0.35 ? Math.min(1, (SNAP.filter(s => t >= s + 0.1).length) / 3) : 0;
  }
  if (t >= OB) y -= hopSum(t, [waveAt(FX) - 0.2], 0.55, 140);
  if (t >= OB && t < OB + 1.4) pose = 'dog_o';
  if (t >= DRUN) { // Pıtır'ın pizzasını kapar, peynir ipiyle kaçar
    if (t < DGRAB) { x = lerp(FX, TX + 70, E.i2(seg(t, DRUN, DGRAB))); y = FL - Math.sin(seg(t, DRUN, DGRAB) * Math.PI) * 60; pose = 'dog_o'; }
    else if (t < SNAPS) { x = lerp(TX + 70, 1590, E.o(seg(t, DGRAB, SNAPS))); y = FL - Math.abs(Math.sin(t * 16)) * 12; pose = 'dog_side'; }
    else { x = 1590; pose = 'dog_happy'; }
  }
  return { x, y, pose, rot, flip, behind, cheeks };
}
const dogMouth = t => { const d = dogState(t); return [d.x + (d.pose === 'dog_side' ? 58 : 0), d.y - 62]; };
function catState(t) {
  if (t < CJ0) return { x: CATX, y: CATY, pose: t >= OB ? 'cat_wide' : 'cat_sleep' };
  if (t < CJ1) { const [x, y] = bez(E.io(seg(t, CJ0, CJ1)), CATX, CATY, 655, TBY + 4, 160); return { x, y, pose: 'cat_wide' }; }
  if (t < PAW + 0.35) return { x: 655, y: TBY + 4, pose: 'cat_paw' };
  return { x: 655, y: TBY + 4, pose: t >= EAT1 ? 'cat_open' : 'cat_meow', chew: t < EAT1 };
}
function dinoState(t) { return { x: DX, y: FL, sq: win(t, SQ - 0.15, SQ + 0.25) ? Math.sin(seg(t, SQ - 0.15, SQ + 0.25) * Math.PI) : 0, hop: t >= OB ? hopSum(t, [waveAt(DX) - 0.2], 0.55, 120) : 0 }; }
const dinoHand = t => { const d = dinoState(t); return [d.x - 58, d.y - d.hop - 50]; };
function bidikState(t) {
  if (t < BIN0 || t > 46.2) return null;
  let x = lerp(-200, BXH, E.o(seg(t, BIN0, BIN1))), y = lerp(800, BYH, E.o(seg(t, BIN0, BIN1))) + Math.sin(t * 3.2) * 8;
  if (t > 45.4) { x = lerp(BXH, -300, E.i2(seg(t, 45.4, 46.2))); y -= 200 * seg(t, 45.4, 46.2); }
  let hands = [[-150, -130, -150], [150, -130, 150]], remote = t >= BIN1 && t < 41.6;
  if (win(t, DOOR - 0.3, DOOR + 0.3) || win(t, CLOSE - 0.25, CLOSE + 0.3) || win(t, DIAL - 0.2, GLOW)) hands = [[-150, -130, -150], [250, -150, 150]];
  if (win(t, 38.6, 41.6)) hands = [[-220, -300, -150], [220, -300, 150]];   // "uyarı!"
  if (t >= OB && t < 43.5) { y -= hopSum(t, [OB], 0.6, 60); hands = [[-230, -320, -150], [230, -320, 150]]; }
  return { x, y, hands, remote };
}
const remoteTip = b => [b.x + 250 * BS + 30, b.y - 150 * BS - 20];
// --------------------------------- bakış --------------------------------------
function headOf(k, t) {
  switch (k) {
    case 'P': return pofiHead(t);
    case 'T': return pitirHead(t);
    case 'F': { const d = dogState(t); return [d.x, d.y - 110]; }
    case 'M': { const c = catState(t); return [c.x, c.y - 70]; }
    case 'B': { const b = bidikState(t); return b ? [b.x, b.y - 200] : [300, 1000]; }
    case 'D': return [DX, FL - 230];
    case 'TRAY': return [824, TRY - 20];
    case 'BAG': return [640, TBY - 70];
    case 'S0': return [SL[0], TRY]; case 'S3': return [SL[3], TRY];
    case 'NOSE': { const k2 = seg(t, SQ, NOSE); const [hx, hy] = dinoHand(t); return t < SQ ? [hx, hy] : bez(k2, hx, hy - 30, FX - 30, FL - 105, 80); }
    case 'BOWL': return [880, TRY - 60];
    case 'MTN': return [860, TRY - 60];
    case 'OVEN': return [PZ.oven.x, 1320];
    case 'CAM': return [pofiHead(t)[0] + 40, 1600];
    case 'UP': return [700, 900];
    case 'WAVE': return [waveFront(t), FL - 40];
    case 'TRAYF': { const tp = trayPos(t); return tp.x != null ? [tp.x, tp.y] : [PZ.oven.x, 1320]; }
    case 'DOGRUN': return dogMouth(t);
  }
  return [800, 1300];
}
const LOOK = {
  P: [[0, 'T'], [RW1, 'CAM'], [4.0, 'T'], [5.6, 'BAG'], [6.2, 'TRAY'], [8.1, 'TRAY'], [9.9, 'T'], [10.3, 'NOSE'], [NOSE + 0.1, 'F'], [11.8, 'CAM'], [PCH0 - 0.2, 'S0'], [14.6, 'T'], [15.2, 'BOWL'], [17.2, 'TRAY'], [DUMP0 - 0.1, 'MTN'], [21.3, 'T'], [23.4, 'CAM'], [CORN - 0.2, 'TRAY'], [26.7, 'F'], [28.4, 'T'], [29.8, 'F'], [BIN0 + 0.1, 'B'], [TAKE - 0.2, 'TRAY'], [INOV - 0.3, 'OVEN'], [BACK, 'B'], [35.8, 'CAM'], [38.2, 'OVEN'], [OB - 0.15, 'WAVE'], [42.3, 'TRAYF'], [CJ0, 'M'], [46.6, 'T'], [DGRAB - 0.1, 'DOGRUN'], [SNAPS, 'T']],
  T: [[0, 'S3'], [0.15, 'DOGRUN'], [RW1, 'P'], [5.6, 'TRAY'], [8.1, 'TRAY'], [9.9, 'P'], [10.3, 'NOSE'], [NOSE + 0.1, 'F'], [12.0, 'P'], [PCH0 - 0.2, 'S0'], [14.6, 'BOWL'], [16.2, 'CAM'], [17.2, 'TRAY'], [DUMP0 - 0.1, 'MTN'], [20.0, 'CAM'], [21.4, 'P'], [CORN - 0.2, 'TRAY'], [26.7, 'TRAY'], [28.4, 'CAM'], [29.8, 'F'], [BIN0 + 0.1, 'B'], [TAKE - 0.2, 'TRAY'], [INOV - 0.3, 'OVEN'], [BACK, 'P'], [36.3, 'P'], [38.2, 'OVEN'], [OB - 0.15, 'WAVE'], [42.3, 'TRAYF'], [CJ0, 'M'], [46.3, 'S3'], [DGRAB - 0.15, 'DOGRUN'], [48.1, 'CAM']],
  F: [[0, 'T'], [5.6, 'TRAY'], [SQ - 0.2, 'NOSE'], [11.5, 'D'], [12.2, 'T'], [DUMP0, 'MTN'], [21.5, 'P'], [CORN, 'TRAY'], [29.8, 'T'], [BIN0 + 0.2, 'B'], [33.0, 'OVEN'], [OB, 'WAVE'], [43.0, 'M'], [46.6, 'S3']],
  M: [[0, 'OVEN'], [CJ0, 'S0'], [EAT1, 'P']],
  B: [[0, 'OVEN'], [BIN1, 'P'], [DOOR - 0.3, 'OVEN'], [32.2, 'P'], [DIAL - 0.3, 'OVEN'], [35.8, 'P'], [38.6, 'OVEN'], [OB, 'WAVE'], [43.0, 'M']],
  D: [[0, 'F'], [SQ - 0.4, 'F'], [12.0, 'T'], [DUMP0, 'MTN'], [21.5, 'P'], [29.8, 'B'], [OB, 'WAVE'], [43.0, 'M'], [46.6, 'DOGRUN']],
};
const lookAt = makeLook(LOOK, headOf, 0.12, 0.26), gazeBlink = makeGazeBlink(LOOK, headOf, 0.12, 0.26);
function lookDir(w, t, from) { const p = lookAt(w, t); const dx = p[0] - from[0], dy = p[1] - from[1], L = Math.max(1, Math.hypot(dx, dy)); return [dx / L, dy / L]; }
// --------------------------------- POFİ ---------------------------------------
// el (yerel R birimi) → dünya: merkez (x, FL - R)
function pofiBase(t) {
  let x = pofiX(t), y = FL - pofiHop(t), hands = [[-1.05, 0.45], [1.05, 0.45]], sy = 1, rot = 0, hold = null;
  if (win(t, 2.1, 4.8)) { const w = Math.sin(t * 6) * 0.15; hands = [[-1.35, -0.55 + w], [1.35, -0.55 - w]]; }
  if (win(t, 5.5, 7.6)) { const k = (t - 5.5) % 0.45 / 0.45; hands[1] = [lerp(1.1, 1.6, Math.sin(k * Math.PI)), -0.9 - 0.2 * Math.sin(k * Math.PI)]; }
  if (win(t, 8.0, 9.95)) { hands[1] = [1.7, -1.05]; hold = hp => { const [hx, hy] = hp[1]; const i = SAUCE.findIndex(s => t >= s && t < s + 0.35); pzBottle(hx, hy + 30, -1.9, i >= 0 ? 1 : 0); }; }
  if (win(t, PCH0 - 0.3, PCH1 + 0.2)) hands[1] = [1.85, -1.15];
  if (win(t, 21.5, 23.3)) hands = [[-1.25, -1.05], [1.25, -1.05]];
  if (win(t, CORN - 0.25, SAUS + 0.6)) hands[1] = [1.85, -1.15];
  if (win(t, 28.5, 30.0)) { hands = [[-1.2, -0.3], [1.2, -0.3]]; }
  if (win(t, TAKE - 0.1, INOV + 0.05)) { const k = E.io(seg(t, TAKE + 0.1, INOV - 0.1)); hands = [[-1.05, 0.45], [lerp(1.7, -1.5, k), lerp(-0.75, 0.05, k)]]; }
  if (win(t, 35.9, 38.2)) { const w = Math.sin(t * 10) * 0.12; hands[1] = [1.0 + w, -1.35]; }
  if (win(t, 38.6, OB)) hands = [[-1.2, -0.85], [1.2, -0.85]];
  if (t >= OB && t < 43.0) hands = [[-1.35, -1.1], [1.35, -1.1]];
  if (win(t, 44.4, 46.9)) { const w = Math.sin(t * 9) * 0.1; hands[1] = [1.35, -0.6 + w]; }
  const lk = lookAt('P', t), ldx = clamp((lk[0] - x) / 400, -1, 1);
  rot += ldx * 0.05; sy *= 1 + 0.018 * Math.sin(t * 2.6);
  y -= hopSum(t, [20.1, 20.45], 0.3, 0) ; // (yer tutucu)
  if (win(t, 21.5, 21.8)) rot -= 0.06 * Math.sin(seg(t, 21.5, 21.8) * Math.PI);
  const b = { x, y, rot, sy, hands, look: lk, talk: talkLvl('P', t), blinkAdd: gazeBlink('P', t, pofiHead(t)) };
  if (trayPos(t).on === 'hand') hold = hp => { const [hx, hy] = hp[1]; drawTrayAt(t, hx + (hp[1][0] > 0 ? 120 : -120), hy + 10, 0.9); };
  if (hold) b.hold = hold;
  return b;
}
const POFI_EXPR = [[0, 'scared'], [RW1, 'excited'], [5.0, 'happy'], [10.4, 'laugh'], [12.0, 'happy'], [15.1, 'excited'], [DUMP0, 'shock'], [21.3, 'scared'], [23.4, 'happy'], [27.0, 'excited'], [28.5, 'laugh'], [30.2, 'happy'], [35.8, 'excited'], [38.6, 'scared'], [OB, 'shock'], [42.8, 'excited'], [PAW, 'shock'], [44.4, 'scared'], [46.9, 'laugh']];
const POFI_IMP = [[DUMP0 + 0.3, 0.2], [OB, 0.25]];
// --------------------------------- PITIR --------------------------------------
function pitirBase(t) {
  let x = TX, y = FL - pitirHop(t), hands = [[-1.0, 0.45], [1.0, 0.45]], sy = 1, rot = 0, hold = null;
  if (win(t, 2.1, 4.8)) hands = [[-1.2, -0.7], [1.2, -0.7]];
  if (win(t, GRAB - 0.2, DUMP1 + 0.1)) {
    let hx = -1.45, hy = -0.9, tilt = 0, fill = 1;
    for (const [a, b] of POUR) if (win(t, a - 0.15, b + 0.1)) { const k = Math.sin(seg(t, a - 0.15, b + 0.1) * Math.PI); hx = lerp(-1.45, -1.75, k); hy = lerp(-0.9, -1.35, k); tilt = -0.9 * k; }
    if (t >= DUMP0) { const k = Math.sin(seg(t, DUMP0 - 0.05, DUMP1 + 0.1) * Math.PI); hx = lerp(-1.45, -2.0, k); hy = lerp(-0.9, -1.6, k); tilt = -2.6 * k; }
    fill = 1 - 0.25 * seg(t, POUR[0][0], POUR[0][1]) - 0.25 * seg(t, POUR[1][0], POUR[1][1]) - 0.5 * seg(t, DUMP0, DUMP1);
    hands[0] = [hx, hy]; const g = t < GRAB ? 0 : 1;
    if (g) hold = hp => { const [px, py] = hp[0]; pzBowl(px - 10, py + 6, fill, tilt, 0.8); };
  }
  if (win(t, 20.0, 21.3)) { hands = [[-1.2, -1.15], [1.2, -1.15]]; }
  if (win(t, 21.5, 23.3)) rot = 0.06 * Math.sin(seg(t, 21.5, 23.3) * Math.PI);
  if (win(t, 28.5, 30.0)) hands = [[-1.45, -0.35], [1.45, -0.35]];
  if (win(t, PICK - 0.1, DGRAB)) { hands[0] = [lerp(-1.75, -0.35, E.io(seg(t, PICK, BITE - 0.1))), lerp(-0.6, 0.5, E.io(seg(t, PICK, BITE - 0.1)))]; hold = hp => { const [px, py] = hp[0]; pzToast(px + 18, py - 8, { k: 1, sauce: 1, cheese: 1, baked: true }, 1.25, -0.4); }; }
  if (t >= DGRAB && t < SNAPS + 0.2) { hands = [[-0.55, 0.0], [0.55, 0.0]]; rot = -0.06 * Math.sin(seg(t, DGRAB, SNAPS) * Math.PI); }
  if (t >= 48.2) { const w = Math.sin(t * 9) * 0.35; hands = [[-1.0, 0.45], [1.25, -0.9 + w]]; }
  const b = { x, y, rot, sy, hands, look: lookAt('T', t), talk: talkLvl('T', t), blinkAdd: gazeBlink('T', t, pitirHead(t)) };
  if (hold) b.hold = hold;
  return b;
}
const PITIR_EXPR = [[0, 'excited'], [0.75, 'shock'], [RW1, 'excited'], [5.0, 'happy'], [10.4, 'laugh'], [12.0, 'happy'], [15.0, 'excited'], [17.0, 'determined'], [DUMP1, 'excited'], [21.5, 'scared'], [23.4, 'happy'], [28.4, 'confused'], [30.2, 'happy'], [38.6, 'scared'], [OB, 'shock'], [42.8, 'excited'], [44.4, 'laugh'], [PICK, 'excited'], [DGRAB, 'shock'], [SNAPS + 0.15, 'laugh'], [48.2, 'excited']];
const PITIR_IMP = [[SNAPS + 0.1, 0.22], [DUMP0 + 0.4, 0.12]];
defineChar('pofi', pofiBase, POFI_EXPR, POFI_IMP);
defineChar('pitir', pitirBase, PITIR_EXPR, PITIR_IMP);
// --------------------------------- çizimler -----------------------------------
function drawTrayAt(t, x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); pzTray(0, 0, 1);
  for (let i = 0; i < 4; i++) pzToast(SL[i] - 824, -2, sliceSt(i, t), 1);
  const h = t >= OB ? (t < TRAYL + 0.2 ? 0 : 0) : mountainH(t);
  pzMountain(36, -6, 200, h, t);
  if (t >= OB) for (let i = 1; i < 4; i++) { if (i === 3 && t >= PICK) continue; pzMountain(SL[i] - 824, -8, 62, 26, t, true); }
  X.restore();
}
function drawTableItems(t) {
  const bagN = BREAD.filter(b => t < b).length; if (t < 9.0) pzBreadBag(645, TBY - 6, bagN);
  if (t >= 7.5 && t < 8.0) pzBottle(660, TBY + 8, 0); if (t >= 9.95 && t < TOPS) pzBottle(660, TBY + 8, 0);
  if (t < GRAB) pzBowl(985, TBY - 8, 1, 0, 0.9); if (t >= DUMP1 + 0.1 && t < OB) pzBowl(1000, TBY - 4, 0, 0, 0.85);
  if (t >= TOPS && t < 41.0) { const k = E.back(seg(t, TOPS, TOPS + 0.3)); pzToppings(660, TBY + 10, k, [1 - seg(t, CORN, CORN + 0.4), 1 - seg(t, OLIVE, OLIVE + 0.4), 1 - seg(t, SAUS, SAUS + 0.4)]); }
}
function drawFlyingFood(t) {
  // ekmek dilimleri: paketten tepsiye
  BREAD.forEach((b, i) => { if (win(t, b, b + 0.4)) { const k = seg(t, b, b + 0.4); const [x, y] = bez(k, 645, TBY - 80, SL[i], TRY, 120); pzToast(x, y, { k: 1 }, 1, k * TAU); } });
  // sos şeridi
  SAUCE.forEach((s, i) => { if (win(t, s, s + 0.35)) { const p = evalChar('pofi', t), [hx, hy] = [p.x + 1.7 * PR, p.y - PR - 1.05 * PR], tip = [hx + Math.sin(-1.9) * 94, hy + 30 - Math.cos(-1.9) * 94]; pzString(tip[0], tip[1], SL[i], TRY - 6, 30, 7); } });
  // Pofi'nin bir avuç peyniri
  if (win(t, PCH0, PCH1)) { const p = evalChar('pofi', t), hx = p.x + 1.85 * PR, hy = p.y - PR - 1.15 * PR; for (let i = 0; i < 10; i++) { const u = ((t - PCH0) * 2.2 + i / 10) % 1; line(hx - 20 + i * 5 + u * 14, lerp(hy + 10, TRY - 8, u), hx - 16 + i * 5 + u * 14, lerp(hy + 10, TRY - 8, u) + 10, '#ffd23f', 4); } }
  // Pıtır'ın dökme akışı
  for (const [a, b, sl] of [...POUR, [DUMP0, DUMP1, 2]]) if (win(t, a + 0.1, b)) { const q = evalChar('pitir', t); const hx = q.x + q.hands[0][0] * TR, hy = q.y - TR + q.hands[0][1] * TR; const n = a === DUMP0 ? 26 : 12; for (let i = 0; i < n; i++) { const u = ((t - a) * 2.5 + i / n) % 1; const x0 = hx - 30, x1 = SL[sl] - (a === DUMP0 ? 60 : 0) + (i % 7 - 3) * (a === DUMP0 ? 18 : 6); line(lerp(x0, x1, u), lerp(hy, TRY - 10, u), lerp(x0, x1, u) + 5, lerp(hy, TRY - 10, u) + 10, '#ffd23f', 4); } }
  // malzemeler: tabaktan pizzalara kavis
  for (const [T0, kind] of [[CORN, 0], [OLIVE, 1], [SAUS, 2]]) for (let i = 0; i < 4; i++) { const a = T0 + i * 0.08, k = seg(t, a, a + 0.45); if (k <= 0 || k >= 1) continue; const [x, y] = bez(k, 660, TBY - 10, SL[i], TRY - 4, 150);
    if (kind === 0) for (let j = 0; j < 3; j++) circ(x - 8 + j * 8, y, 4, '#ffe03a', 1.5, '#c89a10'); else if (kind === 1) circ(x, y, 6, '#2a2a30', 0); else { circ(x - 7, y, 7, '#d0505a', 2.5, '#8a2030'); circ(x + 7, y, 7, '#d0505a', 2.5, '#8a2030'); } }
  // Dino'nun sos fışkırtması → Fıstık'ın burnu
  if (win(t, SQ, NOSE)) { const [hx, hy] = dinoHand(t); const k = seg(t, SQ, NOSE); const [x, y] = bez(k, hx - 10, hy - 40, FX - 30, FL - 105, 80); circ(x, y, 12, '#e8402a', 4); }
}
function drawDog(t) { const d = dogState(t); let pose = d.pose;
  if (['dog_n', 'dog_o', 'dog_pant'].includes(pose)) { const dir = lookDir('F', t, [d.x, d.y - 110]); if (Math.abs(dir[0]) > 0.35) pose += dir[0] < 0 ? '_L' : '_R'; }
  if (!d.behind) shadow(d.x, FL + 4, FL - d.y, 95);
  drawSprite(pose, d.x, d.y, DOGH, { rot: d.rot || 0, flip: d.flip });
  if (d.cheeks > 0) for (const s of [-1, 1]) circ(d.x + s * 34, d.y - 52, 14 + 8 * d.cheeks, '#f2b45a', 4);
  if (t >= NOSE && t < 13.0) { const a = 1 - seg(t, 12.2, 13.0); withAlpha(a, () => circ(d.x - 6, d.y - 98, 13, '#e8402a', 4)); }
  // ağızdaki pizza (kaçarken)
  if (t >= DGRAB) { const [mx, my] = dogMouth(t); pzToast(mx, my, { k: 1, sauce: 1, cheese: 1, baked: true, eaten: seg(t, SNAPS + 0.4, SNAPS + 1.6) }, 1.25, 0.2); }
}
function drawCat(t) { const c = catState(t); let pose = c.pose;
  if (['cat_open', 'cat_wide', 'cat_annoy'].includes(pose)) { const dir = lookDir('M', t, [c.x, c.y - 70]); if (Math.abs(dir[0]) > 0.3) pose += dir[0] < 0 ? '_L' : '_R'; }
  const ch = c.chew ? 1 + 0.04 * Math.sin(t * 22) : 1;
  drawSprite(pose, c.x, c.y, CATH, { sy: ch, flip: t >= CJ0 && t < CJ1 ? false : false });
  if (t < OB) pzZzz(c.x + 40, c.y - 110, t);
}
function drawCatSlice(t) { // Mırmır'ın çektiği pizza (masanın sol ucunda)
  if (t < PAW) return; const k = E.io(seg(t, PAW, PAW + 0.35)); pzToast(lerp(SL[0], 700, k), TRY + 4, sliceSt(0, t), 1.05);
}
function drawBidik(t) { const b = bidikState(t); if (!b) return; const dir = lookDir('B', t, [b.x, b.y - 200]);
  const st = { look: [dir[0] * 20, dir[1] * 16], eyes: (t % 3.3) < 0.12 ? 'blink' : 'open', wide: t >= 38.6 && t < 43.5, brow: 6, worry: t >= 39.5 && t < 43.5, amp: ampOf('B', t), mouth: t >= OB && t < 43.5 ? 'wavy' : 'flat', prop: t * 28, hands: b.hands, front: false, sweat: t >= 39.5 && t < 43.5 };
  drawSVG(bidikSVG(st), b.x, b.y, BS, 0);
  if (b.remote) { const [rx, ry] = remoteTip(b); X.save(); X.translate(rx, ry); X.rotate(0.3); rr(-14, -34, 28, 52, 8, '#3a3e4a', 4); circ(0, -18, 6, (t % 0.6) < 0.3 ? '#ff4a4a' : '#7dff7a', 0); X.restore();
    for (const a of [DOOR, CLOSE, DIAL]) if (win(t, a, a + 0.35)) { const k = seg(t, a, a + 0.35); withAlpha(1 - k, () => { for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(rx, ry - 30, 20 + i * 18 + k * 30, -2.4, -1.4); X.strokeStyle = '#7dff7a'; X.lineWidth = 5; X.stroke(); } }); } }
}
function drawDino(t) { const d = dinoState(t); const dir = lookDir('D', t, [d.x, d.y - 230]); const sq = d.sq;
  const st = { look: [dir[0] * 10, dir[1] * 8], eyes: win(t, NOSE, 11.8) || win(t, SNAPS, 49) ? 'happy' : 'open', mouth: win(t, NOSE, 11.8) || win(t, OB, 43.2) ? 'open' : 'smile', arm: 60, tail: Math.sin(t * 3) * 12, rot: 0 };
  shadow(d.x, FL + 4, d.hop, 80); drawSVG(dinoSVG(st), d.x, d.y - d.hop, DS);
  if (t < 24.0) { const [hx, hy] = dinoHand(t); pzBottle(hx, hy + 20, -0.55, sq); } }
function ovenState(t) {
  const o = { open: 0, glow: 0, dial: 0.3, shake: 0, bulge: 0, fill: 0, tray: false };
  if (t >= DOOR && t < CLOSE + 0.2) o.open = E.o(seg(t, DOOR, DOOR + 0.25)) * (1 - E.io(seg(t, CLOSE, CLOSE + 0.2)));
  o.tray = t >= INOV && t < OB;
  o.dial = 0.3 + 2.2 * E.io(seg(t, DIAL, DIAL + 0.6));
  o.glow = t >= GLOW && t < OB + 0.6 ? Math.min(1, (t - GLOW) / 0.3) * (1 - seg(t, OB, OB + 0.6)) : 0;
  o.fill = t >= 35.0 && t < OB ? E.i2(seg(t, 35.0, 41.6)) : 0;
  o.timer = t < DING ? (t < 34.6 ? '180°' : '8:00') : (Math.floor(t * 3) % 2 ? '0:00' : '');
  if (t >= SHAKE0 && t < OB) { o.shake = 0.4 + 0.6 * seg(t, SHAKE0, OB); o.bulge = seg(t, SHAKE0, OB); }
  if (t >= OB) o.open = 1;
  return o;
}
// --------------------------------- altyazı ------------------------------------
const SUBCOL = { P: '#5ff0dc', T: '#ff9ec4', B: '#c7a4ff' };
function subtitle(t) {
  const L = LINES.find(L => t >= L.t - 0.05 && t < L.t + L.d + 0.3); if (!L) return;
  const k = seg(t, L.t - 0.05, L.t + 0.1), out = seg(t, L.t + L.d + 0.15, L.t + L.d + 0.3); const rows = L.txt.split('|');
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1 - out; X.translate(W / 2, 1600); X.scale(0.85 + 0.15 * E.back(k), 0.85 + 0.15 * E.back(k));
  X.font = 'bold 62px PoppinsB, DejaVu Sans, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  rows.forEach((r, i) => { const y = (i - (rows.length - 1) / 2) * 80; X.lineWidth = 16; X.strokeStyle = '#1B1B1F'; X.strokeText(r, 0, y); X.fillStyle = '#ffffff'; X.fillText(r, 0, y); });
  X.fillStyle = SUBCOL[L.who]; X.strokeStyle = '#1B1B1F'; X.lineWidth = 6; X.beginPath(); X.roundRect(-70, rows.length * 40 + 6, 140, 16, 8); X.fill(); X.stroke(); X.restore();
}
// tarif adım rozeti (sol üst): 1-5
const STEPS = [[5.0, 1], [7.6, 2], [12.1, 3], [23.6, 4], [32.2, 5]];
function stepBadge(t) {
  if (t < 5.0 || t > 41.0) return; let n = 0, t0 = 0; for (const [a, s] of STEPS) if (t >= a) { n = s; t0 = a; }
  const k = E.back(seg(t, t0, t0 + 0.3));
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.translate(110, 200); X.scale(k, k); circ(0, 0, 62, '#ffd23f', 8, '#1B1B1F');
  X.font = 'bold 66px PoppinsB, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#1B1B1F'; X.fillText(String(n), 0, 6);
  X.restore();
}
// --------------------------------- kamera -------------------------------------
function cam(t) {
  let c;
  if (t < 10.2) c = kf(t, [[RW1, [805, 1270, 1.18]], [5.0, [805, 1272, 1.2]], [10.2, [805, 1275, 1.22]]]);
  else if (t < 11.95) c = kf(t, [[10.2, [1400, 1300, 1.3]], [11.95, [1400, 1305, 1.34]]]);
  else if (t < 30.4) c = kf(t, [[11.95, [805, 1275, 1.2]], [15.0, [808, 1272, 1.21]], [DUMP0, [810, 1268, 1.23]], [21.4, [805, 1275, 1.2]], [26.5, [805, 1275, 1.2]], [30.4, [808, 1278, 1.22]]]);
  else if (t < 35.75) c = kf(t, [[30.4, [560, 1240, 1.15]], [35.75, [530, 1240, 1.19]]]);
  else if (t < 38.2) c = kf(t, [[35.75, [560, 1300, 1.6]], [38.2, [560, 1305, 1.7]]]);
  else if (t < OB) c = kf(t, [[38.2, [420, 1260, 1.3]], [OB, [400, 1270, 1.42]]]);
  else if (t < 46.3) c = kf(t, [[OB, [900, 1250, 0.95]], [43.0, [880, 1260, 1.0]], [44.0, [810, 1275, 1.2]], [46.3, [810, 1278, 1.22]]]);
  else c = kf(t, [[46.3, [1270, 1300, 1.22]], [T_END, [1270, 1310, 1.26]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
addShake(DUMP0 + 0.4, 4, 0.25); addShake(SHAKE0, 3, OB - SHAKE0); addShake(OB, 16, 0.9); addShake(TRAYL, 6, 0.2); addShake(SNAPS, 5, 0.2);
// --------------------------------- ses ----------------------------------------
// kanca (sondan alıntı) + geri sarma
cue(0.0, 'sizzle', 0.25); cue(BITE - HOOK_S, 'munch', 0.7); cue(DGRAB - HOOK_S, 'bark', 0.6, 1.1); cue(DGRAB - HOOK_S + 0.05, 'yank', 0.5); cue(DGRAB - HOOK_S + 0.1, 'slide_up', 0.45, 0.8); cue(SNAPS - HOOK_S, 'boing_big', 0.7);
cue(HOOK, 'record_stop', 0.6); cue(HOOK + 0.05, 'reel', 0.5, 1.6);
cue(RW1, 'pop', 0.5); cue(2.2, 'sparkle', 0.35);
BREAD.forEach((b, i) => { cue(b, 'whoosh', 0.3, 1.4); cue(b + 0.4, 'plop', 0.5, 1 + i * 0.08); });
SAUCE.forEach((s, i) => cue(s, 'squish', 0.45, 1.2 + i * 0.05));
cue(SQ - 0.1, 'squish', 0.6, 0.9); cue(NOSE, 'snow_splat', 0.6, 1.3); cue(NOSE + 0.2, 'squeak', 0.4, 1.3); cue(11.1, 'sniff', 0.4); cue(11.3, 'bark', 0.5, 1.2);
cue(PCH0, 'sparkle', 0.35, 1.2); cue(GRAB, 'whoosh', 0.4, 1.2); POUR.forEach(([a]) => cue(a, 'pluck', 0.4, 1.3)); cue(DUMP0, 'slide_up', 0.4, 0.6); cue(DUMP0 + 0.35, 'thud', 0.5, 0.9); cue(DUMP1, 'boing_small', 0.4);
cue(20.05, 'cheer_chime', 0.35); cue(21.5, 'record_stop', 0.35, 1.2); cue(TOPS, 'pop', 0.4);
for (const T0 of [CORN, OLIVE, SAUS]) for (let i = 0; i < 4; i++) cue(T0 + 0.45 + i * 0.08, 'tink', 0.22, 1 + i * 0.1);
cue(DOG0, 'sneak', 0.4); SNAP.forEach((s, i) => cue(s, 'munch', 0.5, 1 + i * 0.06)); cue(DOGUP + 0.3, 'gulp', 0.7); cue(DOGUP + 0.5, 'bark', 0.4, 1.3);
cue(BIN0, 'whoosh', 0.4, 0.8); cue(DOOR, 'click', 0.5); cue(DOOR + 0.1, 'creak', 0.4); cue(INOV, 'tink', 0.4); cue(CLOSE, 'click', 0.5); cue(CLOSE + 0.1, 'thud', 0.4, 1.3);
cue(DIAL, 'click', 0.4, 1.2); cue(DIAL + 0.2, 'click', 0.3, 1.4); cue(GLOW, 'sizzle', 0.35, 0.8); cue(35.0, 'steam', 0.2);
cue(DING, 'ding', 0.6); cue(DING + 0.25, 'ding', 0.5); cue(SHAKE0, 'rumble', 0.5); cue(SHAKE0 + 0.1, 'shake', 0.45); cue(41.2, 'bomb_whistle', 0.35);
cue(OB, 'boom', 0.8); cue(OB + 0.05, 'whoosh_big', 0.5); cue(OB + 0.1, 'meow', 0.6, 1.2); for (const x of [PX, TX, FX, DX]) cue(waveAt(x) - 0.2, 'jump', 0.35, 1 + x / 3000);
cue(TRAYL, 'thud', 0.5); cue(TRAYL + 0.05, 'tink', 0.4); cue(CJ0, 'jump', 0.4, 1.4); cue(CJ1, 'plop', 0.4); cue(PAW, 'pat', 0.4); for (let i = 0; i < 6; i++) cue(EAT0 + i * 0.3, 'munch', 0.3, 1.1); cue(EAT1, 'meow', 0.5, 1.1);
cue(PICK, 'whoosh', 0.3, 1.3); cue(BITE, 'munch', 0.6); cue(DGRAB, 'bark', 0.6, 1.1); cue(DGRAB + 0.05, 'yank', 0.5); cue(DGRAB + 0.1, 'slide_up', 0.45, 0.8); cue(SNAPS, 'boing_big', 0.7); cue(SNAPS + 0.2, 'squish', 0.4);
cue(IRIS, 'iris', 0.5);
const MUSIC = [
  { t0: 0, t1: HOOK, style: 'happy' }, { t0: HOOK, t1: RW1, style: 'none' }, { t0: RW1, t1: 15.0, style: 'happy' }, { t0: 15.0, t1: 21.4, style: 'frantic' }, { t0: 21.4, t1: 26.3, style: 'happy' },
  { t0: 26.3, t1: 30.0, style: 'sneaky' }, { t0: 30.0, t1: SHAKE0, style: 'sweet' }, { t0: SHAKE0, t1: 43.5, style: 'frantic' }, { t0: 43.5, t1: T_END, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
// --------------------------------- sahne --------------------------------------
function drawAt(t, ct = t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const c = cam(ct);
  X.fillStyle = '#ffdcae'; X.fillRect(0, 0, W, H);
  applyCam(c, ct);
  kitchenBack(t, c);
  const ov = ovenState(t); pzOven(t, ov);
  drawCat(t);
  if (t >= WAVE1) pzPuddle(PZ.oven.x + 100, 1800, 1); else if (t >= OB) pzWave(PZ.oven.x + 120, waveFront(t), 110 * (1 - 0.4 * seg(t, OB + 0.6, WAVE1)), t);
  // masanın arkası: saklanan Fıstık
  const d = dogState(t); if (d.behind) drawDog(t);
  pzTable();
  const tp = trayPos(t); if (tp.on === 'table') drawTrayAt(t, tp.x, tp.y, 1);
  drawTableItems(t); drawCatSlice(t);
  if (tp.on === 'oven') pzOvenWindow(t, ov);
  const p = evalChar('pofi', t), q = evalChar('pitir', t);
  shadow(p.x, FL + 4, FL - p.y, 130); shadow(q.x, FL + 4, FL - q.y, 110);
  const dogFront = t >= DRUN; if (!d.behind && !dogFront) drawDog(t);
  drawDino(t); if (dogFront) drawDog(t);
  drawBall('pitir', t, q);
  drawBall('pofi', t, p);
  // Pıtır'ın kafasındaki peynir (ip koptuktan sonra)
  if (t >= SNAPS + 0.12) { const k = E.back(seg(t, SNAPS + 0.12, SNAPS + 0.3)); X.save(); X.translate(q.x, q.y - 2 * TR * (q.sy || 1) + 14); X.scale(k, k); kcDrape(0, 0, 120, 34, t); X.restore(); }
  if (t >= TRAYF && t < TRAYL) drawTrayAt(t, tp.x, tp.y, 1, tp.rot);
  drawBidik(t);
  drawFlyingFood(t);
  // peynir ipi
  if (t >= DGRAB && t < SNAPS + 0.15) { const [mx, my] = pitirMouth(t), [dx, dy] = dogMouth(t); if (t < SNAPS) pzString(mx, my, dx - 30, dy, 40 + 40 * seg(t, DGRAB, SNAPS), 10); else { const k = seg(t, SNAPS, SNAPS + 0.15); pzString(mx, my, lerp(dx - 30, mx, k), lerp(dy, my - 120, k), 20, 10); } }
  if (t >= BITE && t < DGRAB) { const [mx, my] = pitirMouth(t); pzString(mx, my, mx - 40, my + 10, 6, 8); }
  // efektler
  impactBurst(FX - 30, FL - 105, NOSE, t, 50, '#ff8a6a', 0.25); impactBurst(PZ.oven.x + 100, FL - 140, OB, t, 140, '#fff36a', 0.35); impactBurst(824, TRY, TRAYL, t, 70, '#ffffff', 0.25);
  impactBurst(860, TRY - 60, DUMP0 + 0.35, t, 60, '#fff36a', 0.2); sparkles(860, TRY - 80, 20.05, t, 7, 110); sparkles(824, TRY - 20, RW1 + 0.2, t, 6, 160);
  if (t >= TRAYL && t < 46.0) pzSteam(824, TRY - 40, t, 1 - seg(t, 45.0, 46.0));
  crumbs(700, TRY - 10, EAT0, t, 8, 5); crumbs(dogMouth(t)[0], dogMouth(t)[1], SNAPS + 0.5, t, 8, 6);
  if (t >= GLOW && t < OB) pzSteam(PZ.oven.x, PZ.oven.top - 4, t, seg(t, 37.0, 40.0));
}
function drawFrame(t) {
  let s = t, ct = t;
  if (t < HOOK) { s = HOOK_S + t; ct = s; }
  else if (t < RW1) { s = HOOK_S + HOOK - (t - HOOK) / (RW1 - HOOK) * HOOK; ct = s; }
  drawAt(s, ct);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (t >= HOOK && t < RW1) { // geri sarma efekti
    withAlpha(0.18, () => { X.fillStyle = '#1B1B1F'; X.fillRect(0, 0, W, H); });
    for (let i = 0; i < 6; i++) { const y = ((t * 3000 + i * 337) % H); withAlpha(0.35, () => { X.fillStyle = '#ffffff'; X.fillRect(0, y, W, 6 + (i % 3) * 4); }); }
    X.save(); X.translate(W - 170, 210); X.fillStyle = '#ffffff'; X.strokeStyle = '#1B1B1F'; X.lineWidth = 8; for (const dx of [0, 70]) { X.beginPath(); X.moveTo(dx + 40, -40); X.lineTo(dx - 20, 0); X.lineTo(dx + 40, 40); X.closePath(); X.fill(); X.stroke(); } X.restore();
  }
  if (t >= OB && t < OB + 0.8) speedLinesScreen(t, 0.3, Math.PI);
  grade(t, 0);
  if (t >= RW1) { subtitle(t); stepBadge(t); }
  if (t > IRIS) { const c = cam(t); const [sx, sy] = toScreen(c, TX, FL - TR); iris(sx, sy, lerp(1400, 0, E.io(seg(t, IRIS, T_END - 0.1)))); }
}
function renderFrame(f) { const t = f / FPS, fast = (t > OB - 0.05 && t < OB + 1.0) || (t > HOOK && t < RW1); renderBlurred(drawFrame, t, CUTS, fast ? 6 : 4); }
window.renderFrame = renderFrame; window.drawFrame = drawFrame;
const SPRN = ['dog_n', 'dog_sq', 'dog_o', 'dog_happy', 'dog_pant', 'dog_side', 'dog_n_L', 'dog_n_R', 'dog_o_L', 'dog_o_R', 'dog_pant_L', 'dog_pant_R',
  'cat_open', 'cat_annoy', 'cat_wide', 'cat_sleep', 'cat_paw', 'cat_meow', ...['open', 'annoy', 'wide'].flatMap(n => ['cat_' + n + '_L', 'cat_' + n + '_R'])];
SPRN.push('P_body', 'T_body', 'T_back');
for (const n of ['neutral', 'shock', 'determined', 'confused', 'happy', 'scared', 'strain', 'laugh', 'excited']) SPRN.push('P_' + n + '_f');
for (const n of ['neutral', 'happy', 'scared', 'determined', 'strain']) for (let k = 0; k < 4; k++) SPRN.push(`P_${n}_o${k}_f`);
for (const n of ['excited', 'determined', 'happy', 'scared', 'shock', 'confused', 'laugh', 'neutral']) SPRN.push('T_' + n + '_f');
for (const n of ['excited', 'determined', 'shock', 'happy', 'scared', 'confused']) for (let k = 0; k < 4; k++) SPRN.push(`T_${n}_o${k}_f`);
loadSprites('sprites', SPRN, () => document.fonts.load('66px PoppinsB').then(() => { window.ready = true; }));
