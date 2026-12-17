'use strict';
// ===========================================================================
//  GEZEGEN AİLESİ — "Aile Fotoğrafı" (2.5D çizgi film Shorts, diyalogsuz)
//  Dünya 3D (x sağ, y yukarı, z derinlik); karakterler kameraya bakan
//  gölgeli küreler. Kamera 3D'de döner/kayar → 2.5D paralaks.
//  Her şey t'nin saf fonksiyonu: kareler herhangi bir sırada çizilebilir.
// ===========================================================================
const T_END = 45.0; window.T_TOTAL = VO.T_REAL;
// ---- seslendirme zaman warp'ı: gerçek zaman (RT) → hikâye zamanı (t) ----
const WP = VO.WARP;
function warpS(r) { for (let i = 1; i < WP.length; i++) if (r <= WP[i][0]) { const [r0, s0] = WP[i - 1], [r1, s1] = WP[i]; return r1 > r0 ? s0 + (s1 - s0) * (r - r0) / (r1 - r0) : s1; } return WP[WP.length - 1][1]; }
function realOf(s) { for (let i = 1; i < WP.length; i++) if (s <= WP[i][1] && WP[i][1] > WP[i - 1][1]) { const [r0, s0] = WP[i - 1], [r1, s1] = WP[i]; return r0 + (r1 - r0) * (s - s0) / (s1 - s0); } return VO.T_REAL; }
let RT = 0; // gerçek zaman: nefes, göz kırpma, dudak, altyazı
const LBY = {}; VO.LINES.forEach(l => LBY[l.id] = l);
function talkOf(n) {
  for (const l of VO.LINES) { if (l.who !== n) continue; const rel = RT - l.t0; if (rel >= -0.04 && rel < l.dur + 0.04) { const i = clamp(Math.floor(rel * 60) + 2, 0, l.mouth.length - 1); return { open: Math.max(l.mouth[i] || 0, (l.mouth[i - 1] || 0) * 0.7), wide: l.wide[i] || 0.5 }; } }
  return null;
}
function speakerNow() { for (const l of VO.LINES) { const rel = RT - l.t0; if (rel >= -0.1 && rel < l.dur + 0.2) return l.who; } return null; }
const CUES_R = []; const cueR = (t, n, g = 1, p = 1) => CUES_R.push({ t: +t.toFixed(3), n, g, p });
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const F = 1500; // odak

// ------------------------------ 3D yardımcılar ------------------------------
const v3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)] };

let CAM = null; // aktif kamera
function makeCam(p, sh) {
  const [tx, ty, tz, yaw, pitch, dist] = p, cp = Math.cos(pitch);
  const pos = [tx + dist * Math.sin(yaw) * cp, ty + dist * Math.sin(pitch), tz - dist * Math.cos(yaw) * cp];
  const f = v3.norm(v3.sub([tx, ty, tz], pos)), r = v3.norm(v3.cross([0, 1, 0], f)), u = v3.cross(f, r);
  return { pos, f, r, u, dx: sh ? sh.dx : 0, dy: sh ? sh.dy : 0 };
}
function P(w) { // dünya → ekran
  const d = v3.sub(w, CAM.pos), z = v3.dot(d, CAM.f);
  if (z < 8) return null;
  const s = F / z;
  return { x: W / 2 + v3.dot(d, CAM.r) * s + CAM.dx, y: H / 2 - v3.dot(d, CAM.u) * s + CAM.dy, s, z };
}
function Pdir(d) { // sonsuzdaki yön (yıldızlar)
  const z = v3.dot(d, CAM.f); if (z < 0.05) return null;
  return { x: W / 2 + v3.dot(d, CAM.r) / z * F * 0.55, y: H / 2 - v3.dot(d, CAM.u) / z * F * 0.55 };
}

// keyframe + kavisli hareket: [t, [x,y,z], ease, h]
function traj(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t < keys[i][0]) {
      const [t0, p0] = keys[i - 1], [t1, p1, e, h] = keys[i];
      const k = (t - t0) / (t1 - t0), f = E[e || 'sm'](k), p = v3.lerp(p0, p1, f);
      if (h) p[1] += 4 * h * k * (1 - k);
      return p;
    }
  }
  return keys[keys.length - 1][1];
}
const spring = (t, list) => { let s = 0; for (const [t0, a] of list) { const d = t - t0; if (d >= 0 && d < 1.2) s += a * Math.exp(-d * 7) * Math.cos(d * 26); } return s; };

// ------------------------------ kadro ---------------------------------------
// r: dünya yarıçapı, c: [açık, orta, koyu, çizgi], eye: göz oranı
const CH = {
  sun:     { r: 150, c: ['#fff6b8', '#ffc93a', '#ff8a1e', '#b24a08'], eye: 0.12 },
  merkur:  { r: 17, c: ['#e9e3dc', '#b4aaa0', '#7a7069', '#3d3631'], eye: 0.24, orb: 280 },
  venus:   { r: 26, c: ['#fff2c4', '#f2c46a', '#c98a35', '#6e4514'], eye: 0.22, orb: 360, lash: true },
  dunya:   { r: 29, c: ['#c9ecff', '#3d93ea', '#1d5fb8', '#0e2c63'], eye: 0.22, orb: 450 },
  ay:      { r: 10, c: ['#ffffff', '#d9d9e2', '#a5a5b5', '#4b4b5c'], eye: 0.27 },
  mars:    { r: 21, c: ['#ffc2a0', '#e8643a', '#b23c1c', '#5a1a0a'], eye: 0.23, orb: 540 },
  jupiter: { r: 72, c: ['#fff0d8', '#e9b47c', '#b97a48', '#5c3518'], eye: 0.15, orb: 700 },
  saturn:  { r: 56, c: ['#fff6d6', '#efd08a', '#c4a056', '#634a1c'], eye: 0.16, orb: 860 },
  uranus:  { r: 37, c: ['#ecfeff', '#8fe1ea', '#4fb3c2', '#1b5660'], eye: 0.19, orb: 990 },
  neptun:  { r: 36, c: ['#d7e3ff', '#5a82f0', '#3150c8', '#14215c'], eye: 0.19, orb: 1100 },
  pluton:  { r: 14, c: ['#fff4ea', '#e6cbb2', '#b69378', '#5a4130'], eye: 0.3 },
};
const SUN = [0, 0, -450];
// grup fotoğrafı yerleşimi (Güneş'in önünde, fotoğraf makinesine bakıyor)
const SPOT = {
  jupiter: [-80, 74, 830], saturn: [100, 66, 830],
  uranus: [-165, 8, 725], neptun: [175, 6, 725], dunya: [8, 0, 705],
  merkur: [-128, -60, 610], venus: [-60, -56, 612], mars: [72, -58, 608],
  ay: [52, 34, 690], pluton: [0, -82, 548],
};
const PCAM = [0, -78, 330]; // fotoğraf makinesi
const FLY = { merkur: 3.30, venus: 3.55, dunya: 3.80, mars: 4.05, uranus: 4.35, neptun: 4.6, saturn: 4.95, jupiter: 5.45 };
const LAND = n => FLY[n] + (n === 'jupiter' ? 1.0 : 0.85);
const JUP_LAND = LAND('jupiter');

function orbitPos(n, t) {
  const o = CH[n].orb, a = hash(o) * TAU + t * 18 / Math.pow(o / 100, 1.5) * 0.35;
  return [Math.cos(a) * o, 0, SUN[2] + Math.sin(a) * o];
}
const idle = (n, t) => [noise1(RT * 0.7 + hash(CH[n].r) * 50) * 3, Math.sin(RT * 2.1 + CH[n].r) * 4, 0];

// ------------------------------ Plüton & Ay ---------------------------------
const ASTER = [-700, -70, 1600];
const PLU = [
  [0, [-700, 600, 2600]], [8.85, [-700, 600, 2600]],
  [9.6, SPOT.pluton, 'o', 40],
  [11.15, SPOT.pluton], [12.3, [520, 760, 3300], 'o'],
  [12.31, [150, 900, 900]],
];
const SAT = SPOT.saturn, RING_R = 92;
const ringV = v3.norm([0, 0.32, 0.95]);
const ringPt = (th, rr = RING_R, lift = 0) => [SAT[0] + Math.cos(th) * rr, SAT[1] + Math.sin(th) * rr * ringV[1] + lift, SAT[2] + Math.sin(th) * rr * ringV[2]];
const ringTh = t => t < 13.6 ? -Math.PI * 0.95 : -Math.PI * 0.95 + 2 * Math.pow(t - 13.6, 2) * 1.55; // hızlanan dönüş
function pluPos(t) {
  if (t < 12.31) return traj(t, PLU);
  if (t < 13.2) return traj(t, [[12.31, [-60, 520, 860]], [13.2, ringPt(-Math.PI * 0.95, RING_R, 13), 'i']]);
  if (t < 15.6) return ringPt(ringTh(t), RING_R, 13 + Math.abs(Math.sin(t * 9)) * 3);
  if (t < 16.0) { const p0 = ringPt(ringTh(15.6), RING_R, 13); return traj(t, [[15.6, p0], [16.0, [-950, 260, 520], 'lin', 60]]); }
  const head = [SPOT.jupiter[0], SPOT.jupiter[1] + CH.jupiter.r + 12, SPOT.jupiter[2]];
  if (t < 16.6) return traj(t, [[16.0, [head[0], 900, head[2]]], [16.6, head, 'i']]);
  if (t < 18.8) { const w = t < 18.0 ? Math.sin(t * 5) * 10 : Math.sin(t * 40) * 16; return [head[0] + w, head[1] + (t > 18 ? Math.abs(Math.sin(t * 40)) * 10 : 0), head[2]]; }
  const mhead = [SPOT.mars[0], SPOT.mars[1] + CH.mars.r + 12, SPOT.mars[2]];
  if (t < 19.25) return traj(t, [[18.8, head], [19.25, mhead, 'lin', 90]]);
  if (t < 19.65) return [mhead[0], mhead[1] + spring(t, [[19.25, -6]]), mhead[2]];
  if (t < 20.5) return traj(t, [[19.65, mhead], [20.45, [-260, 900, 2000], 'o']]);
  // yalnız asteroit sahnesi
  const sit = [ASTER[0], ASTER[1] + 34, ASTER[2]];
  if (t < 26.9) return [sit[0], sit[1] + (t > 25.6 ? Math.abs(Math.sin((t - 25.6) * 7)) * 8 * (t > 26.2 ? 1 : 0) : 0), sit[2]];
  if (t < 27.6) return traj(t, [[26.9, sit], [27.6, [-450, 200, 1500], 'i', 60]]);
  if (t < 28.25) return traj(t, [[27.6, [-620, 160, 520]], [28.25, [-160, -86, 525], 'o', 50]]);
  if (t < 31.8) return [-160, -86 + Math.sin(t * 3) * 2, 525];
  if (t < 32.3) return traj(t, [[31.8, [-160, -86, 525]], [32.3, SPOT.pluton, 'sm', 45]]);
  return SPOT.pluton;
}
function ayPos(t) {
  if (t < 4.0) { const e = orbitPos('dunya', t), a = t * 2.4; return [e[0] + Math.cos(a) * 60, 10, e[2] + Math.sin(a) * 60]; }
  if (t < 23.0) {
    const e = orbitPos('dunya', 4.0), a = 4.0 * 2.4, s = [e[0] + Math.cos(a) * 60, 10, e[2] + Math.sin(a) * 60];
    return t < 4.9 ? traj(t, [[4.0, s], [4.9, SPOT.ay, 'io', 120]]) : SPOT.ay;
  }
  if (t < 24.7) return traj(t, [[23.0, [-420, 60, 1720]], [24.7, [ASTER[0] + 52, ASTER[1] + 48, ASTER[2] - 10], 'o', 20]]);
  if (t < 26.9) return [ASTER[0] + 52 + (t > 24.7 && t < 25.0 ? -6 * Math.sin((t - 24.7) / 0.3 * Math.PI) : 0), ASTER[1] + 48 + Math.sin(t * 2) * 4, ASTER[2] - 10];
  if (t < 27.6) return traj(t, [[26.9, [ASTER[0] + 52, ASTER[1] + 48, ASTER[2] - 10]], [27.6, [-400, 260, 1500], 'i', 50]]);
  if (t < 28.3) return traj(t, [[27.6, [-560, 220, 520]], [28.3, [-112, -40, 522], 'o', 40]]);
  if (t < 32.2) return [-112, -40 + Math.sin(t * 2.6) * 3, 522];
  if (t < 32.9) return traj(t, [[32.2, [-112, -40, 522]], [32.9, SPOT.ay, 'io', 50]]);
  return SPOT.ay;
}

// ------------------------------ pozisyonlar ---------------------------------
const IMP = {
  pluton: [[9.6, 0.3], [13.2, 0.25], [16.6, 0.3], [19.25, 0.3], [28.25, 0.25], [32.3, 0.3]],
  ay: [[24.7, 0.2], [28.3, 0.2]],
  jupiter: [[JUP_LAND, 0.32], [11.15, -0.2], [17.4, 0.08], [31.0, 0.1], [34.8, -0.1]],
  mars: [[19.25, 0.25], [19.65, -0.35]],
  saturn: [[13.2, 0.12]],
  sun: [[1.0, 0.08], [29.8, -0.08]],
};
for (const n in FLY) (IMP[n] = IMP[n] || []).push([LAND(n), n === 'jupiter' ? 0.32 : 0.28]);
for (const n of ['merkur', 'venus', 'dunya', 'mars', 'uranus', 'neptun', 'saturn']) IMP[n].push([JUP_LAND + 0.05, 0.18]);

function posOf(n, t) {
  if (n === 'sun') return SUN;
  if (n === 'pluton') return pluPos(t);
  if (n === 'ay') return ayPos(t);
  const id = idle(n, t);
  let p;
  if (t < FLY[n]) p = orbitPos(n, t);
  else if (t < LAND(n)) p = traj(t, [[FLY[n], orbitPos(n, FLY[n])], [LAND(n), SPOT[n], 'io', n === 'jupiter' ? 260 : 160]]);
  else {
    p = SPOT[n].slice();
    // Jüpiter'in göbek atması
    if (n === 'jupiter') {
      const lunge = kf(t, [[10.85, 0], [11.15, 1, 'i'], [11.7, 0, 'o']]);
      p = v3.lerp(p, [-40, 0, 640], lunge * 0.8);
      p[0] += kf(t, [[30.9, 0], [31.5, -25, 'o']]); // kenara çekilir
      if (t > 18.0 && t < 18.8) p[0] += Math.sin(t * 40) * 6;
    }
    if (n === 'saturn' && t > 14.4 && t < 16.2) p[0] += Math.sin(t * 6) * 5 * Math.sin((t - 14.4) / 1.8 * Math.PI);
    // Jüpiter inince herkes zıplar
    if (n !== 'jupiter') p[1] += 30 * Math.max(0, Math.sin(seg(t, JUP_LAND + 0.05, JUP_LAND + 0.4) * Math.PI));
    // Plüton merkeze gelince yan yana sıkışma
    if (n === 'venus') p[0] += kf(t, [[31.8, 0], [32.3, -14, 'o']]);
    if (n === 'mars') p[0] += kf(t, [[31.8, 0], [32.3, 12, 'o']]);
    // hapşırma
    if (n === 'mars') p[1] += kf(t, [[19.25, 0], [19.6, 10, 'o'], [19.7, -6, 'i'], [20.1, 0]]);
  }
  return [p[0] + id[0], p[1] + id[1], p[2]];
}

// ------------------------------ ifadeler ------------------------------------
// her ifade: göz kapağı açıklığı, kapak eğimi(+kızgın,-üzgün), kaş [yükseklik, açı], ağız, ekstralar
const EX = {
  happy:    { lid: 1, tilt: 0, brow: [0.0, 0], mouth: 'smile' },
  grin:     { lid: 0.9, tilt: 0, brow: [0.1, -0.1], mouth: 'grin' },
  sleep:    { lid: 0, tilt: 0, brow: [-0.05, 0], mouth: 'flat', zz: true },
  wink:     { lid: 1, tilt: 0, brow: [0.1, 0], mouth: 'grin', wink: true },
  surprise: { lid: 1.15, tilt: 0, brow: [0.3, 0], mouth: 'o', pup: 0.7 },
  gasp:     { lid: 1.2, tilt: 0, brow: [0.35, 0.1], mouth: 'open', pup: 0.6 },
  angry:    { lid: 0.7, tilt: 0.55, brow: [-0.08, 0.6], mouth: 'frown' },
  grumpy:   { lid: 0.6, tilt: 0.35, brow: [-0.05, 0.4], mouth: 'flat' },
  annoyed:  { lid: 0.5, tilt: 0.2, brow: [-0.02, 0.35], mouth: 'wavy', lookUp: true },
  sad:      { lid: 0.75, tilt: -0.45, brow: [0.1, -0.5], mouth: 'frown' },
  cry:      { lid: 0.65, tilt: -0.5, brow: [0.12, -0.6], mouth: 'wavy', tear: true },
  hopeful:  { lid: 1.05, tilt: -0.2, brow: [0.2, -0.3], mouth: 'smallsmile', pup: 1.15 },
  idea:     { lid: 1.1, tilt: 0, brow: [0.3, 0], mouth: 'grin', pup: 1.1 },
  dizzy:    { lid: 1, tilt: 0, brow: [0.15, -0.2], mouth: 'wavy', spiral: true },
  ahh:      { lid: 0.35, tilt: -0.2, brow: [0.25, -0.3], mouth: 'o' },
  achoo:    { lid: 0, tilt: 0, brow: [-0.1, 0.4], mouth: 'open', squeeze: true },
  glare:    { lid: 0.42, tilt: 0.5, brow: [-0.12, 0.7], mouth: 'flat' },
  sweat:    { lid: 0.85, tilt: -0.25, brow: [0.15, -0.35], mouth: 'nervous', sweat: true },
  blush:    { lid: 0.6, tilt: -0.15, brow: [0.1, -0.3], mouth: 'nervous', blush: true, lookDown: true },
  laugh:    { lid: 0.85, tilt: -0.1, brow: [0.25, -0.15], mouth: 'open', pup: 0.9 },
  smug:     { lid: 0.7, tilt: 0.1, brow: [0.05, 0.2], mouth: 'smallsmile' },
};
const EXT = {
  sun:     [[0, 'sleep'], [1.0, 'surprise'], [1.5, 'wink'], [2.4, 'happy'], [7.2, 'grin'], [9.1, 'surprise'], [9.8, 'happy'], [29.6, 'glare'], [31.2, 'happy'], [34.8, 'grin'], [40.5, 'laugh']],
  pluton:  [[0, 'grin'], [9.65, 'grin'], [10.5, 'hopeful'], [11.15, 'gasp'], [12.31, 'smug'], [13.25, 'grin'], [14.6, 'surprise'], [15.6, 'gasp'], [16.0, 'smug'], [16.65, 'grin'], [18.0, 'gasp'], [19.3, 'happy'], [19.4, 'surprise'], [19.65, 'gasp'],
            [20.5, 'sad'], [22.2, 'cry'], [24.75, 'surprise'], [25.2, 'hopeful'], [25.6, 'idea'], [26.6, 'grin'], [28.3, 'hopeful'], [28.85, 'sad'], [31.3, 'surprise'], [31.6, 'grin'], [34.8, 'grin'], [40.5, 'laugh'], [41.4, 'grin'], [43.65, 'wink']],
  ay:      [[0, 'happy'], [9.1, 'surprise'], [9.8, 'happy'], [11.2, 'gasp'], [12.0, 'sad'], [16.6, 'grumpy'], [19.7, 'gasp'], [24.75, 'happy'], [25.6, 'idea'], [28.3, 'hopeful'], [31.6, 'grin'], [40.5, 'laugh']],
  jupiter: [[0, 'happy'], [7.2, 'grin'], [9.2, 'surprise'], [9.9, 'grumpy'], [10.4, 'angry'], [11.8, 'smug'], [13.0, 'grumpy'], [16.65, 'annoyed'], [17.6, 'angry'], [18.9, 'smug'], [28.8, 'angry'], [29.4, 'grumpy'], [31.0, 'sweat'], [32.4, 'grin'], [34.25, 'ahh'], [34.72, 'achoo'], [35.3, 'grin'], [40.5, 'blush']],
  saturn:  [[0, 'happy'], [7.2, 'grin'], [9.1, 'surprise'], [9.8, 'happy'], [11.2, 'gasp'], [12.0, 'grumpy'], [13.25, 'surprise'], [14.4, 'dizzy'], [16.6, 'grumpy'], [31.6, 'happy'], [33.0, 'grin'], [40.5, 'laugh']],
  mars:    [[0, 'happy'], [7.2, 'grin'], [9.1, 'surprise'], [9.8, 'happy'], [11.2, 'gasp'], [12.0, 'sad'], [19.3, 'surprise'], [19.4, 'ahh'], [19.6, 'achoo'], [20.0, 'blush'], [28.4, 'happy'], [31.6, 'happy'], [33.0, 'grin'], [40.5, 'laugh']],
};
for (const n of ['merkur', 'venus', 'dunya', 'uranus', 'neptun'])
  EXT[n] = [[0, 'happy'], [7.2, 'grin'], [9.1, 'surprise'], [9.8, 'happy'], [11.2, 'gasp'], [12.0, 'sad'], [16.6, 'happy'], [18.9, 'gasp'], [20.0, 'sad'], [28.4, 'hopeful'], [31.6, 'grin'], [40.5, 'laugh']];
EXT.dunya.push([28.35, 'happy']); EXT.dunya.sort((a, b) => a[0] - b[0]);
// bakış hedefleri
function lookOf(n, t) {
  const sp = speakerNow();
  if (sp && sp !== n && (t > 6.4 || n === 'sun') && !(n === 'pluton' && t > 20.5 && t < 24.6)) return sp === 'sun' ? null : posOf(sp, t);
  if (n === 'sun') return t < 9 ? PCAM : t < 29.4 ? posOf('pluton', t) : t < 31.2 ? posOf('jupiter', t) : PCAM;
  if (n === 'pluton') {
    if (t > 9.7 && t < 11.15) return posOf('jupiter', t);
    if (t > 13.2 && t < 15.6) return posOf('saturn', t);
    if (t > 24.6 && t < 26.6) return posOf('ay', t);
    if (t > 28.3 && t < 31.6) return posOf('jupiter', t);
    if (t > 20.5 && t < 24.6) return null;
    return PCAM;
  }
  if (n === 'ay' && t > 24.6 && t < 27) return posOf('pluton', t);
  if (n === 'jupiter' && ((t > 9.7 && t < 12) || (t > 16.6 && t < 18.9) || (t > 28.4 && t < 31))) return posOf('pluton', t);
  if (n === 'jupiter' && t > 29.4 && t < 31.6) return SUN;
  if (t > 9.0 && t < 20.4 && n !== 'jupiter') return posOf('pluton', t);
  if (t > 28.3 && t < 32.3) return posOf('pluton', t);
  if (t > 3 && t < LAND(n) && FLY[n]) return SPOT[n];
  return PCAM;
}

// ------------------------------ kamera --------------------------------------
const FRONT = [0, 12, 690, 0, 0.09, 660];
const CUTS = [9.7, 12.4, 16.0, 20.5, 27.6, 29.4, 31.0, 34.8, 35.0, 40.5];
function camParams(t) {
  if (t < 3.2) return kf(t, [[0, [0, 0, -450, 0.9, 1.15, 2900]], [3.2, [0, 0, -330, 0.3, 0.42, 1700], 'io']]);
  if (t < 9.7) return kf(t, [[3.2, [0, 0, -330, 0.3, 0.42, 1700]], [4.2, [0, 60, 300, 0.22, 0.4, 1250], 'sm'], [5.2, [0, 12, 690, 0.06, 0.12, 720], 'io'], [8.9, FRONT, 'sm'], [9.7, [0, 12, 690, -0.02, 0.09, 690], 'o']]);
  if (t < 12.4) return kf(t, [[9.7, [-30, 0, 650, -0.5, -0.06, 380]], [11.0, [-30, 5, 660, -0.42, -0.04, 350]], [12.4, [-10, 40, 700, -0.3, 0.02, 470], 'o']]);
  if (t < 16.0) return kf(t, [[12.4, [70, 45, 800, 0.35, 0.14, 430]], [16.0, [60, 45, 790, 0.2, 0.1, 390]]]);
  if (t < 20.5) return kf(t, [[16.0, [-30, 60, 760, -0.2, 0.05, 470]], [20.5, [-10, 30, 720, -0.05, 0.06, 450]]]);
  if (t < 27.6) return kf(t, [[20.5, [ASTER[0], ASTER[1] + 30, ASTER[2], 0.62, 0.05, 200]], [27.6, [ASTER[0] + 15, ASTER[1] + 30, ASTER[2], 0.18, 0.0, 150]]]);
  if (t < 29.4) return kf(t, [[27.6, [-40, 0, 650, 0.04, 0.07, 620]], [29.4, [-50, 10, 660, 0.0, 0.06, 580]]]);
  if (t < 31.0) return kf(t, [[29.4, [0, 25, -450, Math.PI, 0.03, 540]], [31.0, [0, 25, -450, Math.PI - 0.06, 0.03, 490]]]);
  if (t < 34.8) return kf(t, [[31.0, [-40, 20, 690, -0.05, 0.05, 540]], [32.6, [-40, 20, 690, -0.03, 0.05, 520]], [33.4, FRONT, 'io'], [34.8, [0, 12, 690, 0, 0.08, 610]]]);
  if (t < 40.5) return FRONT; // fotoğraf sekansında arka plan
  return kf(t, [[40.5, [-20, 20, 700, 0.04, 0.07, 600]], [43.4, [-10, 0, 660, 0.0, 0.05, 520], 'sm'], [45, [0, -60, 560, 0.0, 0.05, 330], 'io']]);
}
addShake(JUP_LAND, 26, 0.6); addShake(11.15, 14, 0.4); addShake(19.65, 10, 0.35); addShake(34.8, 12, 0.4);

// ------------------------------ ses & müzik ---------------------------------
cue(0.95, 'squeak', 0.5, 1.2); cue(1.5, 'tink', 0.6); cue(2.2, 'pop', 0.8); cue(2.35, 'ding', 0.6);
for (const n in FLY) { cue(FLY[n], 'whoosh', 0.35, 1 + hash(CH[n].r) * 0.3); if (n !== 'jupiter') cue(LAND(n), 'boing_small', 0.55, CH[n].r < 25 ? 1.3 : 1); }
cue(JUP_LAND, 'stomp', 1.0); cue(JUP_LAND + 0.05, 'boing_big', 0.5);
cue(8.85, 'whoosh_big', 0.8); cue(9.1, 'record_stop', 0.7); cue(9.6, 'boing_small', 0.7, 1.5);
cue(10.35, 'angry', 0.6); cue(11.15, 'boing_big', 1.0); cue(11.2, 'gasp', 0.5); cue(12.25, 'ting', 0.6);
cue(12.6, 'whoosh_down', 0.5); cue(13.2, 'plop', 0.8); cue(13.7, 'slide_up', 0.4); cue(14.4, 'dizzy', 0.6); cue(15.6, 'whoosh_big', 0.7);
cue(16.0, 'bomb_whistle', 0.35); cue(16.6, 'plop', 0.8); cue(17.4, 'steam', 0.6); cue(18.0, 'shake', 0.8); cue(18.8, 'boing_small', 0.6, 1.4);
cue(19.25, 'boing_small', 0.6, 1.6); cue(19.62, 'pop', 0.7, 0.7); cue(20.35, 'ting', 0.5);
cue(21.0, 'sad_trombone', 0.45); cue(24.7, 'bloop', 0.7); cue(25.6, 'sparkle', 0.7); cue(26.9, 'jump', 0.6); cue(27.6, 'whoosh', 0.5);
cue(28.25, 'boing_small', 0.5, 1.5); cue(28.8, 'angry', 0.5); cue(29.4, 'whoosh', 0.4); cue(29.8, 'magic_rise', 0.6); cue(30.1, 'sizzle', 0.5);
cue(31.0, 'steam', 0.5); cue(31.4, 'gasp', 0.35, 0.8); cue(32.3, 'boing_small', 0.6, 1.5); cue(32.5, 'cheer_chime', 0.7);
cue(34.78, 'click', 1.0); cue(34.8, 'ding', 0.6);
cue(35.05, 'whoosh', 0.5); cue(35.6, 'slide_up', 0.3); cue(37.6, 'sparkle', 0.5); cue(38.2, 'record_stop', 0.7); cue(38.4, 'gasp', 0.4);
cue(40.6, 'laugh_hits', 0.8); cue(41.4, 'laugh_hits', 0.6, 1.2); cue(43.65, 'tink', 0.6); cue(44.1, 'iris', 0.6);
const MUSIC = [
  { t0: 0, t1: 3.2, style: 'sweet' }, { t0: 3.2, t1: 9.0, style: 'happy' },
  { t0: 9.7, t1: 20.5, style: 'sneaky' }, { t0: 20.5, t1: 27.6, style: 'hang' },
  { t0: 27.6, t1: 34.75, style: 'happy' }, { t0: 35.0, t1: 38.2, style: 'sweet' }, { t0: 38.6, t1: T_END, style: 'happy' },
];
window.CUES = CUES.map(c => ({ ...c, t: +realOf(c.t).toFixed(3) })).concat(CUES_R).sort((a, b) => a.t - b.t);
window.MUSIC = MUSIC.map(m => ({ ...m, t0: +realOf(m.t0).toFixed(3), t1: +realOf(Math.min(m.t1, T_END)).toFixed(3) }));

// ------------------------------ arka plan -----------------------------------
const R0 = rng(41);
const STARS = Array.from({ length: 1400 }, () => { const u = R0() * 2 - 1, a = R0() * TAU, s = Math.sqrt(1 - u * u); return { d: [Math.cos(a) * s, u, Math.sin(a) * s], r: R0() ** 4 * 3.2 + 0.8, tw: R0() * TAU, c: R0() }; });
const NEB = [{ d: v3.norm([0.4, 0.2, 1]), r: 900, c: '120,70,200' }, { d: v3.norm([-0.7, -0.1, 0.8]), r: 760, c: '40,120,210' }, { d: v3.norm([0.2, 0.3, -1]), r: 900, c: '220,80,140' }, { d: v3.norm([-0.3, 0.9, 0.2]), r: 1000, c: '60,90,200' }, { d: v3.norm([1, -0.3, 0.1]), r: 800, c: '150,60,190' }];
const R1 = rng(7);
const ROCKS = [];
for (let i = 0; i < 70; i++) ROCKS.push({ p: [ASTER[0] + (R1() - 0.5) * 900, ASTER[1] + (R1() - 0.5) * 300, ASTER[2] + (R1() - 0.3) * 900], r: 4 + R1() ** 2 * 18, s: i });
for (let i = 0; i < 60; i++) { const a = R1() * TAU, d = 1300 + R1() * 900; ROCKS.push({ p: [Math.cos(a) * d, (R1() - 0.5) * 300, 700 + Math.sin(a) * d], r: 6 + R1() ** 2 * 22, s: i + 100 }); }
const MOTES = Array.from({ length: 90 }, () => ({ p: [(R1() - 0.5) * 1600, (R1() - 0.5) * 900, R1() * 2000], r: 1 + R1() * 2.5 }));

function background(t) {
  const g = X.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b0726'); g.addColorStop(0.55, '#140c3a'); g.addColorStop(1, '#070514');
  X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.globalCompositeOperation = 'lighter';
  for (const n of NEB) { const q = Pdir(n.d); if (!q) continue; const rg = X.createRadialGradient(q.x, q.y, 0, q.x, q.y, n.r); rg.addColorStop(0, `rgba(${n.c},.30)`); rg.addColorStop(1, `rgba(${n.c},0)`); X.fillStyle = rg; X.fillRect(q.x - n.r, q.y - n.r, n.r * 2, n.r * 2); }
  X.globalCompositeOperation = 'source-over';
  for (const s of STARS) {
    const q = Pdir(s.d); if (!q || q.x < -5 || q.x > W + 5 || q.y < -5 || q.y > H + 5) continue;
    const a = 0.45 + 0.55 * Math.abs(Math.sin(RT * 1.3 + s.tw));
    X.fillStyle = s.c > 0.85 ? `rgba(255,220,170,${a})` : s.c > 0.7 ? `rgba(170,205,255,${a})` : `rgba(255,255,255,${a})`;
    if (s.r > 2.6) star(q.x, q.y, s.r * 2.4, X.fillStyle, 0, 0, 4, 0.3); else { X.beginPath(); X.arc(q.x, q.y, s.r * 0.7, 0, TAU); X.fill(); }
  }
  for (let i = 0; i < 3; i++) { // kayan yıldızlar
    const per = 3.7 + i * 1.3, k = ((RT + i * 1.9) % per) / 0.7; if (k > 1) continue; const sd = Math.floor((RT + i * 1.9) / per) * 7 + i;
    const x0 = hash(sd) * W, y0 = hash(sd + 3) * H * 0.45, ang = 0.5 + hash(sd + 5) * 0.5, L = 260, x = x0 + Math.cos(ang) * 700 * k, y = y0 + Math.sin(ang) * 700 * k;
    const g = X.createLinearGradient(x, y, x - Math.cos(ang) * L, y - Math.sin(ang) * L); g.addColorStop(0, `rgba(255,255,255,${0.9 * Math.sin(k * Math.PI)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    X.strokeStyle = g; X.lineWidth = 3; X.lineCap = 'round'; X.beginPath(); X.moveTo(x, y); X.lineTo(x - Math.cos(ang) * L, y - Math.sin(ang) * L); X.stroke();
  }
}

// ------------------------------ çizim: karakter -----------------------------
function blinkAt(n, t) { t = RT; const per = 2.6 + hash(CH[n].r * 3) * 2.2, ph = (t + hash(CH[n].r) * 5) % per; return ph < 0.13 ? Math.sin(ph / 0.13 * Math.PI) : 0; }

function bodyTexture(n, x, y, r, t) {
  const c = CH[n].c;
  X.save(); X.beginPath(); X.arc(x, y, r, 0, TAU); X.clip();
  const band = (yy, h, col, a) => { X.globalAlpha = a; X.fillStyle = col; X.beginPath(); X.ellipse(x, y + yy * r, r * 1.1, h * r, 0, 0, TAU); X.fill(); };
  if (n === 'jupiter') {
    band(-0.62, 0.09, '#c98a55', 0.7); band(-0.35, 0.1, '#fff4e2', 0.6); band(0.5, 0.12, '#b8754a', 0.7); band(0.78, 0.08, '#fff4e2', 0.5); band(-0.85, 0.07, '#a76a42', 0.6);
    X.globalAlpha = 0.9; X.fillStyle = '#d0603a'; X.beginPath(); X.ellipse(x + r * 0.45, y + r * 0.58, r * 0.2, r * 0.11, 0, 0, TAU); X.fill();
  } else if (n === 'saturn') { band(-0.55, 0.08, '#d6b26a', 0.6); band(0.55, 0.1, '#d1aa5c', 0.6); band(0.8, 0.06, '#fff6dc', 0.6); }
  else if (n === 'uranus' || n === 'neptun') { band(-0.6, 0.08, '#ffffff', 0.18); band(0.62, 0.1, c[2], 0.35); if (n === 'neptun') { X.globalAlpha = 0.6; X.fillStyle = '#1e2f8a'; X.beginPath(); X.ellipse(x - r * 0.45, y + r * 0.55, r * 0.16, r * 0.09, 0.2, 0, TAU); X.fill(); } }
  else if (n === 'dunya') {
    X.globalAlpha = 1; X.fillStyle = '#4cbb5e';
    for (let i = 0; i < 4; i++) { const ox = ((t * 0.08 + i * 0.37) % 1.6 - 0.8) * r * 2.2; X.beginPath(); X.ellipse(x + ox, y + (i % 2 ? 0.45 : -0.55) * r, r * (0.38 - i * 0.04), r * 0.2, i * 0.7, 0, TAU); X.fill(); }
    X.fillStyle = 'rgba(255,255,255,.95)'; X.beginPath(); X.ellipse(x, y - r * 0.96, r * 0.5, r * 0.14, 0, 0, TAU); X.fill();
  } else if (n === 'mars') {
    X.globalAlpha = 0.5; X.fillStyle = '#9b2e14'; X.beginPath(); X.ellipse(x - r * 0.5, y + r * 0.6, r * 0.3, r * 0.14, 0.3, 0, TAU); X.fill(); X.beginPath(); X.ellipse(x + r * 0.6, y - r * 0.55, r * 0.2, r * 0.1, -0.3, 0, TAU); X.fill();
    X.globalAlpha = 1; X.fillStyle = '#fff'; X.beginPath(); X.ellipse(x, y - r * 0.98, r * 0.42, r * 0.13, 0, 0, TAU); X.fill();
  } else if (n === 'merkur' || n === 'ay') {
    X.globalAlpha = 0.35; X.fillStyle = c[2];
    for (const [cx, cy, cr] of [[-0.55, 0.55, 0.16], [0.6, 0.5, 0.12], [0.62, -0.6, 0.1], [-0.65, -0.45, 0.09]]) { X.beginPath(); X.arc(x + cx * r, y + cy * r, cr * r, 0, TAU); X.fill(); }
  } else if (n === 'venus') { band(-0.6, 0.14, '#fff8de', 0.45); band(0.62, 0.13, '#e2a24e', 0.4); }
  else if (n === 'pluton') {
    X.globalAlpha = 0.95; X.fillStyle = '#fffaf4'; // kalp lekesi
    const hx = x + r * 0.42, hy = y + r * 0.52, hs = r * 0.26;
    X.beginPath(); X.moveTo(hx, hy + hs * 0.9); X.bezierCurveTo(hx - hs * 1.6, hy - hs * 0.2, hx - hs * 0.6, hy - hs * 1.3, hx, hy - hs * 0.35); X.bezierCurveTo(hx + hs * 0.6, hy - hs * 1.3, hx + hs * 1.6, hy - hs * 0.2, hx, hy + hs * 0.9); X.fill();
  }
  X.restore();
}

function drawFace(n, x, y, r, t, ex, look, talk) {
  const ch = CH[n], blink = blinkAt(n, t), e = EX[ex] || EX.happy;
  const er = r * ch.eye, ey = y - r * (n === 'sun' ? 0.08 : 0.1), sep = r * (n === 'pluton' || n === 'ay' ? 0.36 : n === 'sun' ? 0.3 : 0.33);
  // bakış yönü
  let lx = 0, ly = 0;
  if (look) { const q = P(look); if (q) { const dx = q.x - x, dy = q.y - y, l = Math.hypot(dx, dy) || 1, m = Math.min(1, l / (r * 3)); lx = dx / l * m; ly = dy / l * m; } }
  if (e.lookUp) { lx = 0; ly = -1; } if (e.lookDown) { lx = 0.3; ly = 0.8; }
  const lid = Math.max(0, (e.lid ?? 1) * (1 - blink));
  const lw = Math.max(1.5, r * 0.045), ink = ch.c[3];
  for (const s of [-1, 1]) {
    const cx = x + s * sep, cy = ey;
    if (e.happyEyes || (e.wink && s === 1)) { X.beginPath(); X.arc(cx, cy + er * 0.25, er * 0.75, Math.PI * 1.1, Math.PI * 1.9); X.strokeStyle = ink; X.lineWidth = lw * 1.5; X.lineCap = 'round'; X.stroke(); continue; }
    if (e.squeeze) { X.beginPath(); X.moveTo(cx - s * er * 0.7, cy - er * 0.6); X.lineTo(cx + s * er * 0.5, cy); X.lineTo(cx - s * er * 0.7, cy + er * 0.6); X.strokeStyle = ink; X.lineWidth = lw * 1.5; X.lineJoin = 'round'; X.stroke(); continue; }
    if (lid < 0.06) { X.beginPath(); X.arc(cx, cy - er * 0.1, er * 0.8, Math.PI * 0.15, Math.PI * 0.85); X.strokeStyle = ink; X.lineWidth = lw * 1.4; X.lineCap = 'round'; X.stroke(); continue; }
    const eh = er * 1.15 * Math.min(1.2, (e.lid ?? 1));
    X.save(); X.beginPath(); X.ellipse(cx, cy, er, eh, 0, 0, TAU); X.fillStyle = '#ffffff'; X.fill(); X.clip();
    if (e.spiral) { X.beginPath(); for (let a = 0; a < 14; a += 0.2) { const rr = er * 0.07 * a; X.lineTo(cx + Math.cos(a + t * 9 * s) * rr, cy + Math.sin(a + t * 9 * s) * rr); } X.strokeStyle = ink; X.lineWidth = lw; X.stroke(); }
    else {
      const pr = er * 0.58 * (e.pup || 1), px = cx + lx * er * 0.38, py = cy + ly * eh * 0.36;
      X.fillStyle = '#1a1030'; X.beginPath(); X.arc(px, py, pr, 0, TAU); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(px - pr * 0.35, py - pr * 0.4, pr * 0.34, 0, TAU); X.fill(); X.beginPath(); X.arc(px + pr * 0.3, py + pr * 0.32, pr * 0.14, 0, TAU); X.fill();
    }
    // göz kapağı: üstten iner, eğim ifadeye göre
    const cover = (1 - Math.min(1, lid)) * eh * 2, T = (e.tilt || 0) * eh * 0.55;
    if (cover > 0.5 || Math.abs(T) > 0.1) {
      const top = cy - eh - 2, edgeY = top + cover + (Math.abs(T) > 0.1 ? eh * 0.3 : 0);
      X.fillStyle = ch.c[1]; X.beginPath();
      X.moveTo(cx - er * 1.2, top); X.lineTo(cx + er * 1.2, top);
      X.lineTo(cx + er * 1.2, edgeY - s * T); X.lineTo(cx - er * 1.2, edgeY + s * T);
      X.closePath(); X.fill();
      X.beginPath(); X.moveTo(cx + er * 1.2, edgeY - s * T); X.lineTo(cx - er * 1.2, edgeY + s * T); X.strokeStyle = ink; X.lineWidth = lw; X.stroke();
    }
    X.restore();
    X.beginPath(); X.ellipse(cx, cy, er, eh, 0, 0, TAU); X.strokeStyle = ink; X.lineWidth = lw; X.stroke();
    if (ch.lash) { for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + s * (0.5 + i * 0.35); X.beginPath(); X.moveTo(cx + Math.cos(a) * er, cy + Math.sin(a) * eh); X.lineTo(cx + Math.cos(a) * er * 1.45, cy + Math.sin(a) * eh * 1.4); X.stroke(); } }
    // kaş
    const by = cy - eh - er * (0.35 - (e.brow[0] || 0) * 1.4), ba = (e.brow[1] || 0);
    X.beginPath(); X.moveTo(cx - er * 0.8, by + s * ba * er * 0.5); X.lineTo(cx + er * 0.8, by - s * ba * er * 0.5);
    X.strokeStyle = ink; X.lineWidth = lw * 1.6; X.lineCap = 'round'; X.stroke();
  }
  // yanaklar
  const blush = e.blush ? 0.8 : 0.35;
  X.fillStyle = `rgba(255,110,140,${blush})`;
  for (const s of [-1, 1]) { X.beginPath(); X.ellipse(x + s * sep * 1.35, ey + er * 1.6, er * 0.55, er * 0.3, 0, 0, TAU); X.fill(); }
  // ağız
  const my = y + r * 0.36, mw = r * (n === 'sun' ? 0.22 : 0.26);
  X.strokeStyle = ink; X.lineWidth = lw * 1.4; X.lineCap = 'round'; X.lineJoin = 'round';
  const m = talk ? 'talk' : e.mouth;
  if (m === 'talk') {
    const o = clamp(talk.open), wdt = mw * (0.5 + talk.wide * 0.35 + o * 0.15), hgt = mw * (0.08 + o * 0.85), sad = (e.tilt || 0) < -0.2 || e.mouth === 'frown';
    X.beginPath(); X.moveTo(x - wdt, my); X.quadraticCurveTo(x, my + (sad ? hgt * 0.3 : -hgt * 0.15), x + wdt, my); X.quadraticCurveTo(x, my + hgt * 1.6, x - wdt, my); X.closePath();
    X.fillStyle = '#5a1030'; X.fill(); X.save(); X.clip();
    X.fillStyle = '#ff7a8f'; X.beginPath(); X.ellipse(x, my + hgt * 1.25, wdt * 0.6, hgt * 0.55, 0, 0, TAU); X.fill();
    if (o > 0.35) { X.fillStyle = '#fff'; X.fillRect(x - wdt, my - hgt, wdt * 2, hgt * 0.95 + mw * 0.04); }
    X.restore(); X.stroke();
  }
  if (m === 'smile' || m === 'smallsmile') { const k = m === 'smile' ? 1 : 0.65; X.beginPath(); X.moveTo(x - mw * k, my - mw * 0.1); X.quadraticCurveTo(x, my + mw * 0.75 * k, x + mw * k, my - mw * 0.1); X.stroke(); }
  else if (m === 'grin' || m === 'open') {
    X.beginPath();
    if (m === 'grin') { X.moveTo(x - mw * 1.05, my - mw * 0.15); X.quadraticCurveTo(x, my - mw * 0.05, x + mw * 1.05, my - mw * 0.15); X.quadraticCurveTo(x, my + mw * 1.25, x - mw * 1.05, my - mw * 0.15); }
    else X.ellipse(x, my + mw * 0.2, mw * 0.75, mw * 0.85, 0, 0, TAU);
    X.fillStyle = '#5a1030'; X.fill(); X.save(); X.clip();
    X.fillStyle = '#ff7a8f'; X.beginPath(); X.ellipse(x, my + mw * (m === 'grin' ? 0.95 : 1.0), mw * 0.6, mw * 0.4, 0, 0, TAU); X.fill();
    if (m === 'grin') { X.fillStyle = '#fff'; X.fillRect(x - mw, my - mw * 0.2, mw * 2, mw * 0.25); }
    X.restore(); X.stroke();
  } else if (m === 'o') { X.beginPath(); X.ellipse(x, my + mw * 0.15, mw * 0.32, mw * 0.4, 0, 0, TAU); X.fillStyle = '#5a1030'; X.fill(); X.stroke(); }
  else if (m === 'frown') { X.beginPath(); X.moveTo(x - mw * 0.7, my + mw * 0.35); X.quadraticCurveTo(x, my - mw * 0.35, x + mw * 0.7, my + mw * 0.35); X.stroke(); }
  else if (m === 'flat') { X.beginPath(); X.moveTo(x - mw * 0.55, my + mw * 0.1); X.lineTo(x + mw * 0.55, my + mw * 0.1); X.stroke(); }
  else if (m === 'wavy' || m === 'nervous') { X.beginPath(); for (let i = 0; i <= 12; i++) { const k = i / 12; X.lineTo(x - mw * 0.75 + k * mw * 1.5, my + mw * 0.15 + Math.sin(k * TAU * 1.5 + (m === 'nervous' ? t * 20 : 0)) * mw * 0.12); } X.stroke(); }
  // ekstralar
  if (e.tear) { const k = ((t * 0.9) % 1); X.fillStyle = '#9fe0ff'; for (const s of [-1, 1]) { X.beginPath(); X.ellipse(x + s * sep * 1.05, ey + er * 1.2 + k * r * 0.6, er * 0.28, er * 0.38, 0, 0, TAU); X.fill(); } }
  if (e.sweat) { X.fillStyle = '#bfefff'; X.strokeStyle = '#3a7da0'; X.lineWidth = lw; const k = (t * 1.4) % 1; X.beginPath(); X.ellipse(x + r * 0.75, y - r * 0.55 + k * r * 0.4, r * 0.08, r * 0.12, 0, 0, TAU); X.fill(); X.stroke(); }
  if (e.zz) { X.fillStyle = '#ffffff'; X.font = `600 ${r * 0.28}px sans-serif`; for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); X.globalAlpha = Math.sin(k * Math.PI); X.fillText('z', x + r * (0.8 + k * 0.5), y - r * (0.6 + k * 0.7)); } X.globalAlpha = 1; }
}

function drawPlanet(n, q, t, opt = {}) {
  const ch = CH[n], r0 = ch.r * q.s, sq = spring(t, IMP[n] || []);
  const ex = opt.ex || step(t, EXT[n] || [[0, 'happy']]);
  const breath = 1 + Math.sin(RT * 2.4 + ch.r) * 0.012;
  const sx = (1 + sq) * breath, sy = (1 - sq) / breath;
  const vel = opt.vel, vm = vel ? Math.hypot(vel[0], vel[1]) : 0, vk = clamp((vm - 500) / 3500, 0, 0.55), va = vel ? Math.atan2(vel[1], vel[0]) : 0;
  if (vk > 0) { // iz + hız çizgileri
    for (let i = 1; i <= 5; i++) withAlpha(0.28 * (1 - i / 6) * (vk / 0.55 + 0.3), () => { X.fillStyle = ch.c[1]; X.beginPath(); X.arc(q.x - vel[0] * 0.011 * i, q.y - vel[1] * 0.011 * i, r0 * (1 - i * 0.1), 0, TAU); X.fill(); });
    X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const off = (i - 2) * r0 * 0.5, nx = -Math.sin(va), ny = Math.cos(va), L = r0 * (2.5 + hash(i + Math.floor(RT * 20)) * 3); X.lineWidth = 3 + (i % 2) * 2; X.beginPath(); X.moveTo(q.x + nx * off - Math.cos(va) * r0 * 1.4, q.y + ny * off - Math.sin(va) * r0 * 1.4); X.lineTo(q.x + nx * off - Math.cos(va) * (r0 * 1.4 + L), q.y + ny * off - Math.sin(va) * (r0 * 1.4 + L)); X.stroke(); }
  }
  X.save(); X.translate(q.x, q.y); if (vk > 0) { X.rotate(va); X.scale(1 + vk, 1 / (1 + vk)); X.rotate(-va); } X.scale(sx, sy); X.rotate(opt.rot || 0);
  const r = r0;
  // dış parıltı
  if (n === 'sun') sunBody(r, t, opt);
  else {
    const g = X.createRadialGradient(-r * 0.38, -r * 0.42, r * 0.05, 0, 0, r * 1.02);
    g.addColorStop(0, ch.c[0]); g.addColorStop(0.45, ch.c[1]); g.addColorStop(1, ch.c[2]);
    X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fillStyle = g; X.fill();
    bodyTexture(n, 0, 0, r, t);
    // sıcak kenar ışığı (Güneş'ten) + parlama
    X.save(); X.beginPath(); X.arc(0, 0, r, 0, TAU); X.clip();
    const rim = X.createRadialGradient(r * 0.25, r * 0.35, r * 0.6, 0, 0, r * 1.05); rim.addColorStop(0, 'rgba(40,10,60,0)'); rim.addColorStop(1, 'rgba(40,10,60,.35)');
    X.fillStyle = rim; X.fillRect(-r, -r, r * 2, r * 2);
    X.restore();
    X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(-r * 0.45, -r * 0.55, r * 0.2, r * 0.11, -0.6, 0, TAU); X.fill();
    X.beginPath(); X.arc(0, 0, r, 0, TAU); X.strokeStyle = ch.c[3]; X.lineWidth = Math.max(2, r * 0.06); X.stroke();
  }
  if (n === 'jupiter' && ex === 'angry' && t > 17.3 && t < 18.9) { for (let i = 0; i < 3; i++) { const k = (t * 1.8 + i / 3) % 1; puff((i - 1) * r * 0.5, -r * (1.05 + k * 0.6), r * (0.12 + k * 0.15), 0.8 * (1 - k), '#ffffff'); } }
  if (n === 'jupiter' && t > 30.0 && t < 31.6) { for (let i = 0; i < 4; i++) { const k = (t * 1.6 + i / 4) % 1; puff((i - 1.5) * r * 0.45, -r * (1.0 + k * 0.7), r * (0.1 + k * 0.14), 0.7 * (1 - k), '#ffffff'); } }
  drawFace(n, 0, 0, r, t, ex, opt.look, talkOf(n));
  X.restore();
}

function sunBody(r, t, opt) {
  const glare = clamp(seg(t, 29.6, 30.2)) * (1 - seg(t, 31.0, 31.3));
  X.save(); X.globalCompositeOperation = 'lighter';
  const pulse = 1 + 0.04 * Math.sin(t * 2.2);
  const g = X.createRadialGradient(0, 0, r * 0.8, 0, 0, r * 2.6 * pulse);
  g.addColorStop(0, `rgba(255,${190 - glare * 90},70,.55)`); g.addColorStop(1, 'rgba(255,100,30,0)');
  X.fillStyle = g; X.beginPath(); X.arc(0, 0, r * 2.6 * pulse, 0, TAU); X.fill();
  X.restore();
  // dalgalı ışın tacı
  X.beginPath();
  const N = 16;
  for (let i = 0; i <= N * 2; i++) { const a = i / (N * 2) * TAU + t * 0.15, rr = r * (i % 2 ? 1.08 : 1.28 + glare * 0.25 + 0.05 * Math.sin(t * 4 + i)); X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  X.closePath(); X.fillStyle = glare > 0 ? `rgb(255,${150 - glare * 70},40)` : '#ffb02e'; X.fill(); X.strokeStyle = '#b24a08'; X.lineWidth = r * 0.03; X.lineJoin = 'round'; X.stroke();
  const b = X.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.05, 0, 0, r);
  b.addColorStop(0, '#fffbe0'); b.addColorStop(0.5, glare > 0 ? `rgb(255,${200 - glare * 80},60)` : '#ffd84a'); b.addColorStop(1, glare > 0 ? '#ff5a1a' : '#ff9a20');
  X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fillStyle = b; X.fill(); X.strokeStyle = '#b24a08'; X.lineWidth = r * 0.04; X.stroke();
}

// Satürn halkası: yarım parçalar (arka / ön)
function ringHalf(t, front) {
  const cq = P(SAT_LIVE); if (!cq) return;
  const segs = 56, r0 = RING_R * 0.72, r1 = RING_R * 1.18, spin = t < 13.6 ? 0 : 2 * Math.pow(Math.min(t, 16.2) - 13.6, 2) * 1.55;
  for (let i = 0; i < segs; i++) {
    const a0 = i / segs * TAU, a1 = (i + 1) / segs * TAU, am = (a0 + a1) / 2;
    const pm = ringW(am, (r0 + r1) / 2), qm = P(pm); if (!qm) continue;
    if ((qm.z < cq.z) !== front) continue;
    const pts = [ringW(a0, r0), ringW(a1, r0), ringW(a1, r1), ringW(a0, r1)].map(P); if (pts.some(p => !p)) continue;
    const stripe = Math.floor(((am - spin) / TAU * 12) % 12 + 12) % 3;
    X.beginPath(); pts.forEach((p, k) => k ? X.lineTo(p.x, p.y) : X.moveTo(p.x, p.y)); X.closePath();
    X.fillStyle = ['#f3dca4', '#d9b977', '#e8cc8e'][stripe]; X.fill();
    X.strokeStyle = X.fillStyle; X.lineWidth = 1.5; X.stroke();
  }
  // dış çizgiler
  for (const rr of [r0, r1]) {
    X.beginPath(); let started = false;
    for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, p = P(ringW(a, rr)); if (!p) continue; const on = (p.z < cq.z) === front; if (on) { started ? X.lineTo(p.x, p.y) : X.moveTo(p.x, p.y); started = true; } else started = false; }
    X.strokeStyle = '#634a1c'; X.lineWidth = Math.max(2, cq.s * 3.2); X.stroke();
  }
}
let SAT_LIVE = SAT;
const ringW = (a, rr) => [SAT_LIVE[0] + Math.cos(a) * rr, SAT_LIVE[1] + Math.sin(a) * rr * ringV[1], SAT_LIVE[2] + Math.sin(a) * rr * ringV[2]];

const COUNTW = id => LBY[id].words.filter(w => /^(üç|iki|bir)/.test(w[2].toLocaleLowerCase('tr'))).map(w => LBY[id].t0 + w[0]);
for (const id of ['l04', 'l23']) COUNTW(id).forEach((tt, i) => cueR(tt, 'tink', 0.6, 1 + i * 0.12));
function bulbsLit(t) {
  if (t < 9.1) return COUNTW('l04').filter(x => RT >= x).length;
  if (t < 34.95 && RT >= LBY.l23.t0) return COUNTW('l23').filter(x => RT >= x).length;
  return 0;
}
// fotoğraf makinesi (Güneş tarafından arkası, grup tarafından objektifi görünür)
function drawPhotoCam(t) {
  const pop = E.elas(seg(t, 2.2, 2.9)); if (pop <= 0) return;
  const q = P(PCAM); if (!q) return;
  const s = q.s * pop, w = 120 * s, h = 76 * s, back = CAM.pos[2] < PCAM[2];
  X.save(); X.translate(q.x, q.y);
  X.lineWidth = Math.max(2, 5 * s); X.strokeStyle = '#1c1430'; X.lineJoin = 'round';
  // ayak
  X.beginPath(); X.moveTo(0, h * 0.5); X.lineTo(-w * 0.35, h * 1.6); X.moveTo(0, h * 0.5); X.lineTo(w * 0.35, h * 1.6); X.moveTo(0, h * 0.5); X.lineTo(0, h * 1.7); X.stroke();
  X.fillStyle = '#e8506a'; X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 12 * s); X.fill(); X.stroke();
  X.fillStyle = '#3a2a55'; X.beginPath(); X.roundRect(-w * 0.18, -h * 0.75, w * 0.36, h * 0.3, 6 * s); X.fill(); X.stroke();
  // 3 geri sayım lambası
  const lit = bulbsLit(t);
  for (let i = 0; i < 3; i++) { const on = i < lit; X.fillStyle = on ? '#fff36a' : '#6b5a78'; X.beginPath(); X.arc(-w * 0.32 + i * w * 0.32, -h * 0.5 - 10 * s, 8 * s, 0, TAU); X.fill(); X.stroke(); if (on) withAlpha(0.5, () => { X.fillStyle = '#fff6a0'; X.beginPath(); X.arc(-w * 0.32 + i * w * 0.32, -h * 0.5 - 10 * s, 16 * s, 0, TAU); X.fill(); }); }
  if (back) { X.fillStyle = '#9fe0ff'; X.beginPath(); X.roundRect(-w * 0.34, -h * 0.3, w * 0.68, h * 0.6, 6 * s); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.6)'; X.fillRect(-w * 0.28, -h * 0.22, w * 0.18, h * 0.08); }
  else { X.fillStyle = '#2a2040'; X.beginPath(); X.arc(0, 0, h * 0.42, 0, TAU); X.fill(); X.stroke(); X.fillStyle = '#6fb7ff'; X.beginPath(); X.arc(0, 0, h * 0.26, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(-h * 0.08, -h * 0.08, h * 0.07, 0, TAU); X.fill(); }
  X.restore();
}

function drawRock(rk, t) {
  const q = P(rk.p); if (!q || q.s * rk.r < 0.6) return null;
  return { z: q.z, draw: () => {
    const r = rk.r * q.s, R = rng(rk.s + 3), n = 9, rot = t * 0.2 * (hash(rk.s) - 0.5);
    X.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU + rot, rr = r * (0.75 + R() * 0.4); X.lineTo(q.x + Math.cos(a) * rr, q.y + Math.sin(a) * rr * 0.85); } X.closePath();
    const g = X.createRadialGradient(q.x - r * 0.3, q.y - r * 0.3, r * 0.1, q.x, q.y, r * 1.1); g.addColorStop(0, '#a99ab8'); g.addColorStop(1, '#4a3d5c');
    X.fillStyle = g; X.fill(); X.strokeStyle = '#231a33'; X.lineWidth = Math.max(1, r * 0.08); X.stroke();
  } };
}

// ------------------------------ sahne ----------------------------------------
const CAST = ['sun', 'merkur', 'venus', 'dunya', 'ay', 'mars', 'jupiter', 'saturn', 'uranus', 'neptun', 'pluton'];
let PHOTO = null;

function world(t, camP, o = {}) {
  const sh = o.noShake ? null : shakeAt(t);
  CAM = makeCam(camP, sh);
  background(t);
  // yörünge halkaları (açılış)
  const orbA = 1 - seg(t, 3.0, 4.2);
  if (orbA > 0) withAlpha(orbA * 0.5, () => { for (const n in FLY) { X.beginPath(); let st = false; for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, p = P([Math.cos(a) * CH[n].orb, 0, SUN[2] + Math.sin(a) * CH[n].orb]); if (!p) { st = false; continue; } st ? X.lineTo(p.x, p.y) : X.moveTo(p.x, p.y); st = true; } X.strokeStyle = '#9db0ff'; X.lineWidth = 2; X.stroke(); } });
  const items = [];
  for (const rk of ROCKS) { const it = drawRock(rk, t); if (it) items.push(it); }
  // asteroit (Plüton'un oturduğu kaya)
  { const q = P(ASTER); if (q) items.push({ z: q.z + 5, draw: () => { const r = 34 * q.s; X.beginPath(); const R = rng(5); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, rr = r * (0.85 + R() * 0.3); X.lineTo(q.x + Math.cos(a) * rr * 1.25, q.y + Math.sin(a) * rr * 0.8); } X.closePath(); const g = X.createLinearGradient(q.x, q.y - r, q.x, q.y + r); g.addColorStop(0, '#b6a6c8'); g.addColorStop(1, '#4b3b5e'); X.fillStyle = g; X.fill(); X.strokeStyle = '#231a33'; X.lineWidth = r * 0.07; X.stroke(); X.fillStyle = 'rgba(40,25,60,.5)'; X.beginPath(); X.arc(q.x + r * 0.4, q.y - r * 0.1, r * 0.14, 0, TAU); X.fill(); } }); }
  for (const n of CAST) {
    if ((n === 'pluton' && t < 8.85) || (n === 'ay' && t > 20.5 && t < 23.0)) continue;
    const p = posOf(n, t), q = P(p); if (!q) continue;
    if (q.x < -CH[n].r * q.s * 3 - 200 || q.x > W + CH[n].r * q.s * 3 + 200) continue;
    const look = lookOf(n, t);
    if (n === 'saturn') {
      SAT_LIVE = p;
      items.push({ z: q.z + 400, draw: () => ringHalf(t, false) });
      items.push({ z: q.z, draw: () => drawPlanet(n, q, t, { look }) });
      items.push({ z: q.z - 0.5, draw: () => ringHalf(t, true) });
    } else { const pq = (n === 'pluton' || n === 'ay') ? P(posOf(n, t - 0.025)) : null, vel = pq ? [(q.x - pq.x) / 0.025, (q.y - pq.y) / 0.025] : null; items.push({ z: q.z, draw: () => drawPlanet(n, q, t, { look, vel, rot: n === 'pluton' && t > 15.6 && t < 16.0 ? t * 20 : n === 'pluton' && t > 11.15 && t < 12.3 ? t * 14 : 0 }) }); }
  }
  if (!o.noPhotoCam && t < 35) { const q = P(PCAM); if (q) items.push({ z: q.z, draw: () => drawPhotoCam(t) }); }
  items.sort((a, b) => b.z - a.z).forEach(i => i.draw());
  // ön plan tozları (paralaks)
  X.fillStyle = 'rgba(220,210,255,.5)';
  for (const m of MOTES) { const q = P(m.p); if (q && q.z < 900) { X.beginPath(); X.arc(q.x, q.y, m.r * q.s * 3, 0, TAU); X.fill(); } }
  fxLayer(t);
}

function fxLayer(t) {
  const at = (w, f) => { const q = P(w); if (q) f(q); };
  // inişlerde toz
  for (const n in FLY) at(SPOT[n], q => dust(q.x, q.y + CH[n].r * q.s, LAND(n), t, 3, CH[n].r * q.s * 0.45, '#e8e0ff'));
  at(SPOT.jupiter, q => { impactRing(q.x, q.y, JUP_LAND, t, 150 * q.s, '#fff6c0', 0.45); dust(q.x, q.y + 72 * q.s, JUP_LAND, t, 5, 18 * q.s, '#ffe9c8'); });
  // Plüton geliş: hız çizgileri
  if (t > 8.85 && t < 9.6) at(pluPos(t), q => { X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 4; for (let i = 0; i < 6; i++) { const o = (i - 2.5) * 12; X.beginPath(); X.moveTo(q.x - 30 + o, q.y - 60 - o); X.lineTo(q.x - 160 + o, q.y - 260 - o); X.stroke(); } });
  at(SPOT.pluton, q => impactBurst(q.x, q.y, 11.15, t, 120, '#fff36a', 0.25));
  // uzakta parlayıp kaybolma
  for (const [tt, w] of [[12.25, [520, 760, 3300]], [20.35, [-260, 900, 2000]]]) at(w, q => sparkles(q.x, q.y, tt, t, 6, 50, 0.7, '#ffffff'));
  // Mars hapşırması
  at(SPOT.mars, q => { const k = seg(t, 19.6, 20.6); if (k > 0 && k < 1) for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (hash(i) - 0.5) * 1.6, d = E.o(k) * 160 * q.s * (0.5 + hash(i + 9)); puff(q.x + Math.cos(a) * d, q.y + q.s * 10 + Math.sin(a) * d, (10 + 18 * k) * q.s, 0.85 * (1 - k), '#ff9a7a'); } });
  // Ay'ın fikri
  at(ayPos(25.6), q => sparkles(q.x, q.y - 40, 25.6, t, 7, 90, 0.8, '#fff6a0'));
  // Jüpiter hapşırma tozu
  at(SPOT.jupiter, q => { const k = seg(t, 34.75, 35.4); if (k > 0 && k < 1) for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (hash(i + 4) - 0.5) * 2.2, d = E.o(k) * 260 * q.s * (0.5 + hash(i)); puff(q.x + Math.cos(a) * d * 0.9, q.y + 30 * q.s + Math.sin(a) * d * 0.6, (14 + 26 * k) * q.s, 0.8 * (1 - k), '#ffe3c2'); } });
  // kalpler / alkış
  at(SPOT.pluton, q => { sparkles(q.x, q.y, 32.4, t, 8, 160, 0.9, '#ffd36a'); hearts(q.x, q.y - 40, 32.5, t, 4, 1.4); });
}

function polaroid(t) {
  if (!PHOTO) {
    PHOTO = document.createElement('canvas'); PHOTO.width = 1000; PHOTO.height = 1000;
    const keep = RT; RT = realOf(34.85); world(34.85, [0, 20, 700, 0, 0.02, 600], { noShake: true, noPhotoCam: true }); RT = keep;
    PHOTO.getContext('2d').drawImage(X.canvas, 40, 420, 1000, 1000, 0, 0, 1000, 1000);
  }
  // arka: hafif bulanık sahne
  CAM = makeCam([0, 12, 690, t * 0.02, 0.09, 700], null); background(t);
  withAlpha(0.35, () => { X.fillStyle = '#05030f'; X.fillRect(0, 0, W, H); });
  const k = E.back(seg(t, 35.0, 35.7)), zoom = kf(t, [[38.0, 1], [39.0, 1.9, 'io']]);
  const cx = W / 2, cy = lerp(H + 700, H * 0.47, k);
  X.save(); X.translate(cx, cy); X.rotate(lerp(0.25, -0.05, k) + Math.sin(t * 1.2) * 0.012);
  // Jüpiter'e yakınlaş (fotoğraf içindeki konumu ~ (330,250)/1000)
  const fx = 820 / 1000, jx = (0.33 - 0.5) * 820, jy = (0.25 - 0.5) * 820 - 60;
  X.scale(zoom, zoom); X.translate(-jx * (zoom - 1) / zoom, -jy * (zoom - 1) / zoom);
  X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-440 + 14, -500 + 20, 880, 1040);
  X.fillStyle = '#fbfaf5'; X.fillRect(-440, -500, 880, 1040);
  X.drawImage(PHOTO, -410, -470, 820, 820);
  const dev = 1 - seg(t, 35.5, 37.6);
  if (dev > 0) withAlpha(dev, () => { X.fillStyle = '#20182e'; X.fillRect(-410, -470, 820, 820); });
  // alt kısma küçük çizim: kalp ve yıldız
  X.fillStyle = '#e8506a'; X.font = '600 64px sans-serif';
  star(260, 440, 34, '#ffd36a', 4, 0, 5, 0.45);
  X.restore();
  if (t > 38.2 && t < 40.5) withAlpha(seg(t, 38.2, 38.5) * 0.6, () => focusLines(t, 1, W / 2, H * 0.45));
  flash(1 - seg(t, 35.0, 35.35));
}

// ------------------------------ ana çizim ------------------------------------
function drawScene(r) {
  RT = r; const t = warpS(r);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1;
  if (t >= 35.0 && t < 40.5) { polaroid(t); caption(); return; }
  world(t, camParams(t));
  X.setTransform(1, 0, 0, 1, 0, 0);
  // flaş
  if (t >= 34.78 && t < 35.0) flash(1);
  if (t >= 40.5) flash(1 - seg(t, 40.5, 40.8));
  flash((1 - seg(t, 0, 0.4)) * 1, '10,6,30');
  // kapanış irisi Plüton'da
  if (t > 44.1) { const q = P(posOf('pluton', t)); const k = seg(t, 44.1, 44.9); iris(q ? q.x : W / 2, q ? q.y : H / 2, lerp(1400, 0, E.i(Math.min(1, k * 1.0)))); if (k > 0.6 && k < 0.98) { /* son göz kırpma iris içinde */ } }
  // vinyet
  const v = X.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,10,.45)');
  X.fillStyle = v; X.fillRect(0, 0, W, H);
  for (const id of ['l07', 'l20']) { const k = (RT - LBY[id].t0) / 0.7; if (k > 0 && k < 1) withAlpha(Math.sin(k * Math.PI) * 0.55, () => focusLines(RT, 1, W / 2, H * 0.45)); }
  caption();
}
const NAMES = { sun: 'Güneş', jupiter: 'Jüpiter', saturn: 'Satürn', mars: 'Mars', ay: 'Ay', pluton: 'Plüton', dunya: 'Dünya' };
function caption() {
  let L = null; for (const l of VO.LINES) { const rel = RT - l.t0; if (rel >= -0.05 && rel < l.dur + 0.35) L = l; } if (!L) return;
  const rel = RT - L.t0, words = L.text.split(' '), ww = L.words;
  let cur = -1; if (ww.length === words.length) ww.forEach((w, i) => { if (rel >= w[0] - 0.03) cur = i; }); else cur = Math.min(words.length - 1, Math.floor(clamp(rel / L.dur) * words.length));
  const pop = E.back(clamp((rel + 0.05) / 0.22)), fade = 1 - clamp((rel - L.dur - 0.15) / 0.2), col = CH[L.who].c;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = fade;
  X.font = '900 60px Nunito, sans-serif'; X.textBaseline = 'middle';
  // satırlara böl
  const lines = [[]]; let lw = 0; const sp = X.measureText(' ').width;
  words.forEach((w, i) => { const wd = X.measureText(w).width; if (lw + wd > 860 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  const lh = 74, bw = Math.max(...lines.map(l => l.reduce((a, b) => a + b[2] + sp, -sp))) + 80, bh = lines.length * lh + 44, cx = W / 2, cy = 300;
  X.translate(cx, cy); X.scale(pop, pop);
  X.fillStyle = 'rgba(20,10,40,.35)'; X.beginPath(); X.roundRect(-bw / 2 + 8, -bh / 2 + 12, bw, bh, 40); X.fill();
  X.fillStyle = '#fffdf6'; X.strokeStyle = col[3]; X.lineWidth = 7; X.beginPath(); X.roundRect(-bw / 2, -bh / 2, bw, bh, 40); X.fill(); X.stroke();
  // isim etiketi
  X.font = '900 38px Nunito, sans-serif'; const nm = NAMES[L.who] || '', nw = X.measureText(nm).width + 44;
  X.fillStyle = col[1]; X.beginPath(); X.roundRect(-bw / 2 + 28, -bh / 2 - 30, nw, 56, 28); X.fill(); X.lineWidth = 5; X.stroke();
  X.fillStyle = col[3]; X.textAlign = 'center'; X.fillText(nm, -bw / 2 + 28 + nw / 2, -bh / 2 - 1);
  X.font = '900 60px Nunito, sans-serif'; X.textAlign = 'left';
  lines.forEach((l, li) => { let x = -l.reduce((a, b) => a + b[2] + sp, -sp) / 2; const y = -bh / 2 + 22 + lh * (li + 0.5);
    for (const [w, i, wd] of l) { const on = i === cur; X.fillStyle = on ? col[2] : i < cur ? '#2a1838' : '#6f6480'; X.fillText(w, x, y); if (on) { X.fillRect(x, y + 34, wd, 6); } x += wd + sp; } });
  X.restore();
}
const CUTS_R = CUTS.map(realOf);
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS_R, 3); }
window.renderFrame = renderFrame;
document.fonts.load('900 60px Nunito').then(() => { window.ready = true; });
