'use strict';
// ---------------------------------------------------------------------------
// depths.js — "Journey to the Centre of the Earth" world (16:9 long episode).
// The world is one tall cross-section: chamber i (a cave room, or the garden for i = 0) has its floor at
// DP_LN[i]; between chambers there is solid rock whose colour and texture change with depth.
// Diggers (Grim's drill pod, the mole) cut tunnels through the rock (dpTunnel list).
// Prefix dp. Characters and creatures: engine/depths_chars.js.
// ---------------------------------------------------------------------------
const DP_LN = [1600, 4400, 7200, 10000, 12800, 15600, 18400, 21200, 26800, 29600];   // chamber floors (gap 7→8 is the long mantle fall)
const DP = { x0: -1500, x1: 2300, ceil: 1150, floor: 340 };
const dpTop = i => DP_LN[i] - DP.ceil, dpBot = i => DP_LN[i] + DP.floor;

// layer cards (index into this list; `at` is the chamber whose depth it labels, or null for a transit layer)
const DP_LAYERS = [
  { name: 'THE SURFACE', label: '0 m', m: 0, fact: "Our trip starts in Pip's garden", col: '#5ec04a' },
  { name: 'TOPSOIL', label: '2 m', m: 2, fact: 'One spoon of soil holds billions of tiny living things', col: '#a8683a' },
  { name: 'FOSSIL LAYER', label: '300 m', m: 300, fact: 'Rock layers pile up over millions of years', col: '#e08a3a' },
  { name: 'CRYSTAL CAVES', label: '2 km', m: 2000, fact: 'Some cave crystals grow longer than a bus', col: '#a86aff' },
  { name: 'DEEP ROCK', label: '12 km', m: 12000, fact: 'The deepest hole people ever drilled is about 12 km', col: '#6a8ac8' },
  { name: 'BOTTOM OF THE CRUST', label: '35 km', m: 35000, fact: 'The crust is thin, like the skin of an apple', col: '#d0506a' },
  { name: 'UPPER MANTLE', label: '100 km', m: 100000, fact: 'Rock here is so hot that it slowly flows', col: '#ff6a2a' },
  { name: 'DIAMOND ZONE', label: '160 km', m: 160000, fact: 'Diamonds form about 150 km down, under huge pressure', col: '#7ad8ff' },
  { name: 'LOWER MANTLE', label: '1,000 km', m: 1000000, fact: 'The mantle is the biggest layer of the Earth', col: '#e0482a' },
  { name: 'OUTER CORE', label: '2,900 km', m: 2900000, fact: "Swirling liquid iron makes Earth's magnetic field", col: '#ffb020' },
  { name: 'INNER CORE', label: '5,150 km', m: 5150000, fact: 'About as hot as the surface of the Sun', col: '#fff0a0' },
  { name: 'CENTRE OF THE EARTH', label: '6,371 km', m: 6371000, fact: 'No up and no down here: everything floats!', col: '#ffffff' },
];
// world y → metres below the surface (log-smooth between chamber floors, for the depth gauge)
const DP_YM = [[DP_LN[0], 0.1], [DP_LN[1], 2], [DP_LN[2], 300], [DP_LN[3], 2000], [DP_LN[4], 12000], [DP_LN[5], 35000], [DP_LN[6], 100000], [DP_LN[7], 160000],
  [(DP_LN[7] + DP_LN[8]) / 2, 1000000], [DP_LN[8], 2900000], [DP_LN[9], 5150000], [DP_LN[9] + 600, 6371000]];
function dpMetres(y) {
  if (y <= DP_YM[0][0]) return 0;
  for (let i = 1; i < DP_YM.length; i++) if (y <= DP_YM[i][0]) { const [y0, m0] = DP_YM[i - 1], [y1, m1] = DP_YM[i], k = (y - y0) / (y1 - y0); return Math.exp(lerp(Math.log(m0), Math.log(m1), k)); }
  return 6371000;
}
function dpFmt(m) { if (m < 1) return '0 m'; if (m < 1000) return Math.round(m) + ' m'; const km = m / 1000; return (km < 10 ? km.toFixed(1) : Math.round(km).toLocaleString('en-US')) + ' km'; }

// ------------------------------- rock between chambers ----------------------------
const DP_ROCK = [[0, '#8a5530'], [DP_LN[1], '#7a4224'], [DP_LN[2] - 600, '#b8642c'], [DP_LN[2] + 600, '#c8763a'], [DP_LN[3], '#45306a'], [DP_LN[4], '#3c4a6a'],
  [DP_LN[5], '#7a3044'], [DP_LN[6], '#3a1a1a'], [DP_LN[7], '#1c2a50'], [DP_LN[7] + 2000, '#7a2410'], [DP_LN[8] - 1200, '#b04a10'], [DP_LN[8], '#c07818'], [DP_LN[9], '#e8b040']];
function dpHex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function dpRockCol(y, sh = 0) {
  let i = 1; while (i < DP_ROCK.length - 1 && y > DP_ROCK[i][0]) i++;
  const [y0, c0] = DP_ROCK[i - 1], [y1, c1] = DP_ROCK[i], k = clamp((y - y0) / (y1 - y0)), a = dpHex(c0), b = dpHex(c1);
  const f = 1 + sh; return `rgb(${(lerp(a[0], b[0], k) * f) | 0},${(lerp(a[1], b[1], k) * f) | 0},${(lerp(a[2], b[2], k) * f) | 0})`;
}
// zone for embedded details
function dpZone(y) { for (let i = DP_LN.length - 1; i >= 0; i--) if (y > dpTop(i) - 300) return i; return 0; }
function dpRock(c, t) {
  const vw = W / c.z, vh = H / c.z, x0 = c.x - vw / 2 - 40, x1 = c.x + vw / 2 + 40, y0 = Math.max(DP_LN[0] + 60, c.y - vh / 2 - 40), y1 = c.y + vh / 2 + 40;
  if (y1 <= y0) return;
  // wavy bands
  const BH = 110, b0 = Math.floor(y0 / BH), b1 = Math.ceil(y1 / BH);
  for (let b = b0; b <= b1; b++) {
    const yy = b * BH, sh = (b % 2 ? 0.08 : -0.06) + (hash(b) - 0.5) * 0.1;
    X.beginPath(); X.moveTo(x0, yy + BH + 40);
    for (let x = Math.floor(x0 / 200) * 200; x <= x1 + 200; x += 200) X.lineTo(x, yy + Math.sin(x * 0.004 + b * 1.7) * 26);
    X.lineTo(x1 + 200, yy + BH + 40); X.closePath(); X.fillStyle = dpRockCol(yy, sh); X.fill();
  }
  // pebbles and embedded things on a grid
  const G = 170;
  for (let gy = Math.floor(y0 / G); gy <= Math.ceil(y1 / G); gy++) for (let gx = Math.floor(x0 / G); gx <= Math.ceil(x1 / G); gx++) {
    const h1 = hash(gx * 13.1 + gy * 7.7), h2 = hash(gx * 3.3 - gy * 11.9), x = gx * G + h1 * G, y = gy * G + h2 * G, z = dpZone(y), r = 10 + 22 * hash(gx + gy * 91);
    if (h1 < 0.55) { ell(x, y, r * 1.3, r, dpRockCol(y, 0.22), 4, h2 * 3, 'rgba(0,0,0,.35)'); ell(x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.2, 'rgba(255,255,255,.25)', 0); continue; }
    if (h1 > 0.86) dpEmbed(z, x, y, h2, t);
  }
}
function dpEmbed(z, x, y, h, t) {
  switch (z) {
    case 0: case 1: { if (h < 0.5) { X.beginPath(); X.moveTo(x, y - 60); X.bezierCurveTo(x + 40, y - 20, x - 30, y + 20, x + 10, y + 70); X.strokeStyle = '#d8b088'; X.lineWidth = 7; X.stroke(); } else dpWormlet(x, y, t, 0.7, h); break; }
    case 2: dpFossilShell(x, y, 30 + h * 30, h * 6); break;
    case 3: dpCrystal(x, y, 40 + h * 40, h * 2 - 1, h < 0.5 ? '#6af0ff' : '#ff6ad8', t); break;
    case 4: X.beginPath(); X.moveTo(x - 70, y); X.quadraticCurveTo(x, y - 30 + h * 60, x + 80, y + 10); X.strokeStyle = '#ffd34a'; X.lineWidth = 10; X.stroke(); circ(x + 20, y - 4, 10, '#ffe88a', 3); break;
    case 5: ell(x, y, 60, 48, '#3a1420', 6); ell(x, y + 6, 46, 34, '#1e0810', 0); break;
    case 6: case 7: { if (z === 7 && h < 0.6) { dpDiamond(x, y, 26 + h * 20, t, h); break; } X.beginPath(); X.moveTo(x - 90, y); X.quadraticCurveTo(x, y - 40, x + 90, y + 20); X.strokeStyle = '#ff6a1a'; X.lineWidth = 12; X.stroke(); X.strokeStyle = '#ffd24a'; X.lineWidth = 4; X.stroke(); break; }
    default: dpGlowDot(x, y, 50, '255,220,120', 0.5 + 0.3 * Math.sin(t * 2 + h * 9));
  }
}
function dpGlowDot(x, y, r, col, a = 1) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${0.6 * a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }

// ------------------------------- tunnels ----------------------------------------------
// { x, y0, y1, t0, t1, w }: dug from y0 at t0 to y1 at t1 (then stays open)
const DP_TUN = [];
function dpTunnel(x, y0, y1, t0, t1, w = 300) { DP_TUN.push({ x, y0, y1, t0, t1, w }); }
function dpTunnels(t, inner = false) {
  for (const u of DP_TUN) { if (t < u.t0) continue; const ye = lerp(u.y0, u.y1, clamp((t - u.t0) / (u.t1 - u.t0)));
    if (!inner) { rr(u.x - u.w / 2 - 14, u.y0, u.w + 28, ye - u.y0 + 14, u.w / 2, '#2a1410', 0); continue; }
    rr(u.x - u.w / 2, u.y0, u.w, ye - u.y0, u.w / 2, lgrad(u.x - u.w / 2, 0, u.x + u.w / 2, 0, ['#140806', '#3a2018', '#140806']), 6, 'rgba(0,0,0,.5)');
    for (let y = Math.ceil(u.y0 / 160) * 160; y < ye - 40; y += 160) line(u.x - u.w / 2 + 20, y, u.x + u.w / 2 - 20, y + 30, 'rgba(255,255,255,.07)', 6);
  }
}

// ------------------------------- chambers --------------------------------------------
function dpCavePath(i) {
  const y0 = dpTop(i), y1 = dpBot(i), x0 = DP.x0, x1 = DP.x1;
  X.beginPath(); X.moveTo(x0 + 120, y1);
  for (let y = y1 - 100; y > y0 + 150; y -= 160) X.lineTo(x0 + 40 * Math.sin(y * 0.01 + i), y);
  for (let x = x0 + 150; x < x1 - 150; x += 180) X.lineTo(x, y0 + 50 * Math.sin(x * 0.013 + i * 2) + 30 * hash(x + i));
  for (let y = y0 + 150; y < y1 - 100; y += 160) X.lineTo(x1 + 40 * Math.sin(y * 0.012 + i), y);
  X.lineTo(x1 - 120, y1); X.closePath();
}
// i: chamber; draws the room interior (themes below) clipped to the cave, with a thick rocky rim.
function dpChamber(i, c, t) {
  const vh = H / c.z; if (c.y + vh / 2 < dpTop(i) - 200 || c.y - vh / 2 > dpBot(i) + 200) return;
  if (i === 0) { dpSurface(c, t); return; }
  X.save(); dpCavePath(i); X.clip();
  DP_THEME[i](c, t, DP_LN[i]);
  X.restore();
  dpCavePath(i); X.strokeStyle = 'rgba(20,8,6,.85)'; X.lineWidth = 34; X.stroke(); X.strokeStyle = dpRockCol(DP_LN[i], 0.3); X.lineWidth = 10; X.stroke();
}
// floor slab with a patterned top and a "rug" (theme colours)
function dpFloor(L, cols, rug) {
  X.fillStyle = lgrad(0, L, 0, L + DP.floor, cols); X.fillRect(DP.x0 - 50, L, DP.x1 - DP.x0 + 100, DP.floor + 50);
  for (let x = DP.x0; x < DP.x1; x += 120) for (let r = 0; r < 3; r++) { const y = L + 40 + r * 95 + (x / 120 % 2) * 30, h = hash(x * 0.3 + r * 7); ell(x + h * 80, y, 18 + h * 20, 8 + h * 6, 'rgba(255,255,255,.12)', 0); ell(x + h * 80 + 50, y + 30, 12, 6, 'rgba(0,0,0,.18)', 0); }
  line(DP.x0, L + 4, DP.x1, L + 4, 'rgba(255,255,255,.25)', 6);
  if (rug) { const [rx, rw, c1, c2] = rug; ell(rx, L + 120, rw, 80, c1, 7); ell(rx, L + 120, rw * 0.78, 60, c2, 5); ell(rx, L + 120, rw * 0.52, 40, c1, 5); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; circ(rx + Math.cos(a) * rw * 0.9, L + 120 + Math.sin(a) * 70, 9, c2, 3); } }
}
function dpBackWall(i, cols, motif) {
  const y0 = dpTop(i) - 100, L = DP_LN[i];
  X.fillStyle = lgrad(0, y0, 0, L, cols); X.fillRect(DP.x0 - 60, y0, DP.x1 - DP.x0 + 120, L - y0 + 10);
  for (let gy = 0; gy < 9; gy++) for (let gx = 0; gx < 22; gx++) { const x = DP.x0 + 40 + gx * 180 + (gy % 2) * 90, y = y0 + 150 + gy * 130; if (y > L - 280) continue; motif(x, y, hash(gx * 7 + gy * 13 + i)); }
}

// ------------------------------- props shared by themes --------------------------------
function dpCrystal(x, y, s, rot, col, t, glow = 0.5) {
  X.save(); X.translate(x, y); X.rotate(rot);
  if (glow) dpGlowDot(0, -s * 0.6, s * 2.2, col === '#6af0ff' ? '110,240,255' : col === '#ff6ad8' ? '255,110,220' : '255,230,140', glow * (0.7 + 0.3 * Math.sin(t * 2 + x)));
  poly([-s * 0.32, 0, -s * 0.36, -s * 1.1, 0, -s * 1.55, s * 0.36, -s * 1.1, s * 0.32, 0], col, 6);
  poly([0, -s * 1.55, s * 0.36, -s * 1.1, s * 0.32, 0, 0, 0], 'rgba(0,0,0,.18)', 0);
  line(-s * 0.18, -s * 1.1, -s * 0.12, -s * 0.15, 'rgba(255,255,255,.7)', 5);
  X.restore();
}
function dpCrystalCluster(x, y, s, col, t, glow) { dpCrystal(x - s * 0.5, y, s * 0.7, -0.45, col, t, glow); dpCrystal(x + s * 0.5, y, s * 0.75, 0.4, col, t, 0); dpCrystal(x, y, s, 0, col, t, 0); }
function dpDiamond(x, y, s, t, h = 0) {
  const tw = 0.5 + 0.5 * Math.sin(t * 3 + h * 20);
  dpGlowDot(x, y, s * 2.4, '170,230,255', 0.35 + 0.35 * tw);
  poly([x - s, y - s * 0.3, x - s * 0.5, y - s * 0.8, x + s * 0.5, y - s * 0.8, x + s, y - s * 0.3, x, y + s], '#dff6ff', 5, true, '#3a5a8a');
  poly([x - s, y - s * 0.3, x + s, y - s * 0.3, x, y + s], '#a8e0ff', 0); line(x - s * 0.5, y - s * 0.8, x - s * 0.2, y - s * 0.3, '#ffffff', 3);
  if (tw > 0.8) star(x + s * 0.4, y - s * 0.7, s * 0.5 * (tw - 0.8) * 5, '#ffffff', 0, t, 4, 0.25);
}
function dpFossilShell(x, y, r, rot) {
  X.save(); X.translate(x, y); X.rotate(rot);
  X.beginPath(); for (let a = 0; a < 14; a += 0.2) { const rr2 = r * Math.exp(-a * 0.16); X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
  ell(0, 0, r, r, '#f0d8a8', 5, 0, '#6a4020'); X.strokeStyle = '#8a5a30'; X.lineWidth = 4; X.stroke();
  for (let k = 0; k < 10; k++) { const a = k * 0.63; line(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, 'rgba(106,64,32,.6)', 3); }
  X.restore();
}
function dpWormlet(x, y, t, s = 1, ph = 0, face = true) {   // small pink earthworm (wiggles)
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); for (let k = 0; k <= 10; k++) { const u = k / 10; X.lineTo(-60 + u * 120, Math.sin(u * 7 + t * 5 + ph * 9) * 10); }
  X.strokeStyle = OL; X.lineWidth = 30; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff8fa8'; X.lineWidth = 20; X.stroke();
  for (let k = 2; k < 9; k += 2) { const u = k / 10; line(-60 + u * 120, -8 + Math.sin(u * 7 + t * 5 + ph * 9) * 10, -60 + u * 120, 8 + Math.sin(u * 7 + t * 5 + ph * 9) * 10, '#e0607e', 3); }
  if (face) { const fy = Math.sin(7 + t * 5 + ph * 9) * 10; circ(54, fy - 4, 5, '#fff', 2); circ(55, fy - 4, 2.4, '#1a1020', 0); }
  X.restore();
}
function dpLantern(x, y, t, col = '255,200,110', s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s); line(0, -60, 0, -20, OL, 5); rr(-22, -24, 44, 58, 12, '#ffd36a', 5); line(-22, 5, 22, 5, OL, 3); rr(-26, 30, 52, 10, 4, '#7a4a2a', 4); X.restore();
  dpGlowDot(x, y + 5 * s, 190 * s, col, 0.65 + 0.1 * Math.sin(t * 5 + x));
}
function dpStalactites(i, col, n = 16, len = 170) { const y0 = dpTop(i) + 30; for (let k = 0; k < n; k++) { const x = DP.x0 + 120 + k * (DP.x1 - DP.x0 - 240) / (n - 1) + hash(k + i) * 60, l = len * (0.5 + hash(k * 3 + i)); poly([x - 34, y0 - 20, x + 34, y0 - 20, x + 6, y0 + l, x - 4, y0 + l], col, 6); ell(x + 1, y0 + l - 4, 6, 9, 'rgba(140,220,255,.7)', 0); } }
function dpStalagmite(x, L, h, col) { poly([x - h * 0.32, L + 4, x - h * 0.06, L - h, x + h * 0.08, L - h * 0.95, x + h * 0.3, L + 4], col, 6); line(x - h * 0.12, L - h * 0.5, x - h * 0.05, L - h * 0.88, 'rgba(255,255,255,.3)', 5); }
function dpMushroom(x, L, s, cap, t, glow = 0) {
  if (glow) dpGlowDot(x, L - s * 1.1, s * 2.4, glow, 0.55 + 0.15 * Math.sin(t * 2 + x));
  rr(x - s * 0.18, L - s * 0.9, s * 0.36, s * 0.9, s * 0.1, '#fff2dc', 5);
  X.beginPath(); X.moveTo(x - s * 0.7, L - s * 0.85); X.quadraticCurveTo(x, L - s * 1.75, x + s * 0.7, L - s * 0.85); X.closePath(); sty(cap, 6); X.fill(); X.stroke();
  for (const [dx, dy, r] of [[-0.3, -1.1, 0.1], [0.15, -1.3, 0.12], [0.38, -1.0, 0.08]]) circ(x + dx * s, L + dy * s, r * s, 'rgba(255,255,255,.85)', 0);
}
function dpRoots(i, n = 12) { const y0 = dpTop(i) + 10; for (let k = 0; k < n; k++) { const x = DP.x0 + 150 + k * 320 + hash(k) * 120, l = 260 + hash(k * 5) * 320; X.beginPath(); X.moveTo(x, y0); X.bezierCurveTo(x + 50, y0 + l * 0.3, x - 50, y0 + l * 0.6, x + 20 * Math.sin(k), y0 + l); X.strokeStyle = OL; X.lineWidth = 22; X.stroke(); X.strokeStyle = '#e8c08a'; X.lineWidth = 13; X.stroke(); line(x + 20 * Math.sin(k), y0 + l, x + 40, y0 + l + 40, '#e8c08a', 5); } }
function dpSupportBeam(x, L, h) { rr(x - 26, L - h, 52, h, 6, '#a8703a', 6); for (let y = L - h + 40; y < L; y += 90) line(x - 20, y, x + 20, y + 10, 'rgba(90,50,20,.6)', 4); }
function dpOrePile(x, L, s, col) { for (let k = 0; k < 7; k++) { const a = hash(k + x), px = x + (k - 3) * 30 * s, py = L - (k % 3) * 24 * s - 18 * s; ell(px, py, 30 * s, 22 * s, k % 2 ? '#6a6a7a' : '#8a8a9a', 5); if (a > 0.4) circ(px + 6, py - 4, 8 * s, col, 3); } }

// ------------------------------- the surface (garden) ----------------------------------
function dpSurface(c, t) {
  const L = DP_LN[0];
  X.fillStyle = lgrad(0, -600, 0, L, ['#3a8ae8', '#6ab8ff', '#b8e4ff']); X.fillRect(DP.x0 - 2000, -1200, DP.x1 - DP.x0 + 4000, L + 1300);
  circ(1900, 120, 110, '#fff36a', 8); dpGlowDot(1900, 120, 380, '255,240,150', 0.7);
  for (const [x, y, s] of [[-800, 150, 1.2], [300, 60, 0.9], [1300, 220, 1.1], [2500, 100, 1]]) { const dx = (t * 12) % 300; for (const [a, b, r] of [[-80, 0, 60], [0, -30, 80], [90, 0, 62], [10, 20, 70]]) ell(x + dx + a * s, y + b * s, r * s, r * 0.75 * s, '#ffffff', 0); }
  // hills + village of trees
  for (const [col, y, f, a] of [['#6ad06a', 1150, 0.004, 90], ['#4ab84a', 1300, 0.006, 70]]) { X.beginPath(); X.moveTo(DP.x0 - 1500, L); for (let x = DP.x0 - 1500; x <= DP.x1 + 1500; x += 60) X.lineTo(x, y + Math.sin(x * f) * a); X.lineTo(DP.x1 + 1500, L); X.closePath(); sty(col, 6); X.fill(); X.stroke(); }
  for (let k = 0; k < 9; k++) { const x = DP.x0 - 800 + k * 560, y = 1280 + Math.sin(x * 0.006) * 70; line(x, y, x, y - 110, '#7a4a2a', 16); circ(x, y - 160, 80, k % 2 ? '#2e9a3a' : '#3aaa44', 6); circ(x - 30, y - 180, 26, 'rgba(255,255,255,.18)', 0); }
  // fence with flowers
  for (let x = DP.x0 - 300; x < DP.x1 + 300; x += 110) { rr(x - 18, L - 230, 36, 230, 10, '#fff4e0', 5); poly([x - 18, L - 230, x, L - 260, x + 18, L - 230], '#fff4e0', 5); }
  rr(DP.x0 - 320, L - 190, DP.x1 - DP.x0 + 640, 26, 8, '#fff4e0', 5); rr(DP.x0 - 320, L - 90, DP.x1 - DP.x0 + 640, 26, 8, '#fff4e0', 5);
  for (let x = DP.x0 - 260; x < DP.x1 + 300; x += 75) { const h = hash(x), col = ['#ff5a7a', '#ffd23a', '#ff8a2a', '#c86aff', '#ffffff'][(h * 5) | 0]; line(x, L, x, L - 80 - h * 60, '#3a9a3a', 5); for (let k = 0; k < 5; k++) circ(x + Math.cos(k * 1.26) * 13, L - 80 - h * 60 + Math.sin(k * 1.26) * 13, 10, col, 3); circ(x, L - 80 - h * 60, 8, '#ffe04a', 3); }
  // Pip's little house (left) and the tree (right)
  { const hx = -1150; rr(hx - 260, L - 560, 520, 560, 20, '#ffb84a', 7); poly([hx - 320, L - 540, hx, L - 820, hx + 320, L - 540], '#e8503a', 7); rr(hx - 70, L - 250, 140, 250, 60, '#8a4a2a', 6); circ(hx + 40, L - 120, 10, '#ffd24a', 3);
    rr(hx - 210, L - 450, 130, 120, 14, '#9fe0ff', 6); line(hx - 145, L - 450, hx - 145, L - 330, OL, 5); line(hx - 210, L - 390, hx - 80, L - 390, OL, 5); rr(hx + 80, L - 450, 130, 120, 14, '#9fe0ff', 6); circ(hx, L - 640, 34, '#fff4c0', 6); }
  { const tx = 1900; rr(tx - 45, L - 520, 90, 520, 20, '#8a5a2a', 7); for (const [a, b, r] of [[-150, -560, 170], [140, -580, 160], [0, -720, 190], [-60, -620, 150], [80, -650, 150]]) circ(tx + a, L + b, r, '#38a83a', 7);
    for (let k = 0; k < 8; k++) circ(tx - 220 + hash(k) * 440, L - 760 + hash(k + 3) * 300, 20, '#ff4a4a', 4); }
  // grass floor + soil cross-section edge
  X.fillStyle = lgrad(0, L, 0, L + 120, ['#5ec04a', '#3a9a32']); X.fillRect(DP.x0 - 2000, L, DP.x1 - DP.x0 + 4000, 120);
  for (let x = DP.x0 - 1900; x < DP.x1 + 1900; x += 34) poly([x, L + 8, x + 10, L - 26 - hash(x) * 20, x + 20, L + 8], '#6ad04a', 0);
  line(DP.x0 - 2000, L + 120, DP.x1 + 2000, L + 120, '#2a1410', 10);
  // stepping stones + pond
  for (let k = 0; k < 7; k++) ell(-500 + k * 170, L + 60 + (k % 2) * 16, 58, 20, '#c8c0b8', 5);
  ell(1250, L + 60, 230, 46, '#3a8ae8', 7); ell(1210, L + 50, 120, 16, 'rgba(255,255,255,.5)', 0); for (const dx of [-120, 140]) { line(1250 + dx, L + 40, 1250 + dx + 8, L - 80, '#3a9a3a', 6); ell(1250 + dx + 8, L - 96, 10, 24, '#8a5a2a', 4); }
}

// ------------------------------- chamber themes ----------------------------------------
const DP_THEME = [];
// 1 · topsoil: the mole's cosy burrow home
DP_THEME[1] = (c, t, L) => {
  dpBackWall(1, ['#7a3e1e', '#a0582a', '#8a4a22'], (x, y, h) => { ell(x, y, 26, 18, '#c07a3a', 0); ell(x + 60, y + 50, 12, 9, '#5a2a12', 0); if (h > 0.7) dpWormlet(x + 20, y + 20, t, 0.55, h); });
  dpRoots(1, 12);
  // wainscot: stacked stones
  for (let x = DP.x0; x < DP.x1; x += 110) for (let r = 0; r < 2; r++) rr(x + (r ? 55 : 0), L - 250 + r * 120, 104, 112, 26, r ? '#9a8a7a' : '#b0a090', 5);
  // home: round door, shelves with jars and carrots, framed pictures, bunting
  ell(-1150, L - 330, 170, 230, '#5a2a12', 8); ell(-1150, L - 330, 140, 200, '#c8783a', 6); for (let k = -2; k <= 2; k++) line(-1150 + k * 50, L - 520, -1150 + k * 50, L - 140, 'rgba(90,40,10,.5)', 5); circ(-1060, L - 320, 14, '#ffd24a', 4);
  for (const sx of [-560, 900]) { rr(sx - 220, L - 690, 440, 22, 8, '#8a5a2a', 5); rr(sx - 220, L - 480, 440, 22, 8, '#8a5a2a', 5);
    for (let k = 0; k < 4; k++) { const jx = sx - 170 + k * 110, jc = ['#ff6a4a', '#ffd24a', '#6ad06a', '#c86aff'][k]; rr(jx - 30, L - 780, 60, 90, 14, 'rgba(220,240,255,.8)', 5); rr(jx - 24, L - 740, 48, 46, 10, jc, 0); rr(jx - 32, L - 800, 64, 20, 6, '#e85a3a', 4); }
    for (let k = 0; k < 3; k++) { const jx = sx - 140 + k * 140; poly([jx - 26, L - 570, jx + 26, L - 570, jx, L - 490], '#ff8a2a', 5); for (const d of [-12, 0, 12]) line(jx + d, L - 572, jx + d * 1.6, L - 610, '#3a9a3a', 6); } }
  for (const [px, py, col] of [[120, L - 760, '#ffd24a'], [420, L - 700, '#6ad0ff']]) { rr(px - 90, py - 70, 180, 140, 12, '#8a5a2a', 7); rr(px - 70, py - 52, 140, 104, 6, col, 4); dpMoleIcon(px, py + 30, 0.45); }
  X.beginPath(); X.moveTo(-500, dpTop(1) + 250); X.quadraticCurveTo(300, dpTop(1) + 380, 1200, dpTop(1) + 250); X.strokeStyle = '#fff2d0'; X.lineWidth = 5; X.stroke();
  for (let k = 0; k < 12; k++) { const u = k / 11, x = lerp(-500, 1200, u), y = dpTop(1) + 250 + Math.sin(u * Math.PI) * 130 * 0.75; poly([x - 28, y, x + 28, y, x, y + 56], ['#ff5a5a', '#ffd23a', '#5ac8ff', '#7ad04a'][k % 4], 4); }
  dpLantern(-760, dpTop(1) + 400, t); dpLantern(650, dpTop(1) + 380, t); dpLantern(1500, dpTop(1) + 420, t);
  // table with dinner + armchair + plant pots
  rr(280, L - 200, 340, 30, 10, '#a8703a', 6); rr(310, L - 170, 28, 170, 8, '#8a5a2a', 5); rr(560, L - 170, 28, 170, 8, '#8a5a2a', 5);
  ell(390, L - 212, 54, 16, '#ffffff', 5); circ(390, L - 228, 24, '#ff8a2a', 4); ell(520, L - 212, 40, 12, '#ffffff', 5); rr(500, L - 250, 40, 38, 8, '#c86aff', 4);
  rr(1300, L - 260, 260, 260, 60, '#e8503a', 7); rr(1330, L - 160, 200, 80, 26, '#ff7a5a', 5); for (const px of [-300, 1700]) { rr(px - 50, L - 110, 100, 110, 16, '#e87a3a', 6); for (let k = 0; k < 5; k++) ell(px + (k - 2) * 24, L - 150 - (k % 2) * 30, 18, 46, '#3aa83a', 5, (k - 2) * 0.3); }
  dpFloor(L, ['#9a5a2a', '#6a3a1a'], [450, 420, '#e8503a', '#ffd24a']);
};
function dpMoleIcon(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, -40, 70, 64, '#6a4a3a', 5); circ(0, -40, 18, '#ff8aa0', 4); circ(-22, -64, 6, '#1a1020', 0); circ(22, -64, 6, '#1a1020', 0); X.restore(); }

// 2 · fossil layer: sandstone stripes with fossils, a dinosaur skeleton (drawn by the episode)
DP_THEME[2] = (c, t, L) => {
  const y0 = dpTop(2) - 100; for (let k = 0; k < 14; k++) { X.beginPath(); X.moveTo(DP.x0 - 60, y0 + k * 100); for (let x = DP.x0 - 60; x <= DP.x1 + 60; x += 120) X.lineTo(x, y0 + k * 100 + Math.sin(x * 0.003 + k) * 30); X.lineTo(DP.x1 + 60, L + 20); X.lineTo(DP.x0 - 60, L + 20); X.closePath(); X.fillStyle = ['#c8602a', '#e07a3a', '#b8502a', '#f09a4a', '#d06a30'][k % 5]; X.fill(); }
  for (let k = 0; k < 26; k++) { const x = DP.x0 + 100 + hash(k * 3) * (DP.x1 - DP.x0 - 200), y = dpTop(2) + 150 + hash(k * 7) * 700; if (k % 3 === 0) dpFossilShell(x, y, 34 + hash(k) * 26, k); else if (k % 3 === 1) dpFossilFish(x, y, 0.8 + hash(k) * 0.5); else dpTrilobite(x, y, 0.8); }
  for (let x = DP.x0; x < DP.x1; x += 130) rr(x, L - 220, 124, 220, 14, x / 130 % 2 ? '#8a4a22' : '#9a5a2a', 5);
  // dig site: brushes, buckets, a sign of bones, amber
  for (const [x, col] of [[-1250, '#ffd24a'], [1850, '#5ac8ff']]) { rr(x - 50, L - 120, 100, 120, 12, col, 6); ell(x, L - 120, 50, 14, '#5a3a1a', 5); line(x - 30, L - 130, x - 60, L - 220, '#a8703a', 8); rr(x - 74, L - 250, 28, 40, 8, '#e8d8a8', 4); }
  for (const x of [-900, 1500]) { ell(x, L - 30, 70, 60, '#ffb020', 6); ell(x - 20, L - 50, 20, 14, 'rgba(255,255,255,.5)', 0); line(x - 14, L - 30, x + 14, L - 26, '#3a2a10', 4); }
  dpLantern(-1000, dpTop(2) + 380, t, '255,210,130'); dpLantern(300, dpTop(2) + 330, t, '255,210,130'); dpLantern(1700, dpTop(2) + 380, t, '255,210,130');
  X.beginPath(); for (let x = -1300; x <= 2000; x += 40) X.lineTo(x, dpTop(2) + 320 + Math.sin(x * 0.006) * 40); X.strokeStyle = '#ffe8b0'; X.lineWidth = 6; X.stroke();
  for (let x = -1250; x < 2000; x += 160) { const y = dpTop(2) + 320 + Math.sin(x * 0.006) * 40; poly([x - 26, y, x + 26, y, x, y + 50], ['#ff5a5a', '#ffd23a', '#5ac8ff'][Math.abs(Math.round(x / 160)) % 3], 4); }
  dpFloor(L, ['#d88a4a', '#9a5a2a'], [200, 460, '#ffcf7a', '#c8602a']);
};
function dpFossilFish(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 50, 22, '#f0d8a8', 5, 0, '#6a4020'); for (let k = -3; k <= 3; k++) line(k * 12, -18, k * 12, 18, '#8a5a30', 3); poly([46, 0, 74, -22, 74, 22], '#f0d8a8', 4, true, '#6a4020'); circ(-30, -4, 5, '#6a4020', 0); X.restore(); }
function dpTrilobite(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 32, 46, '#f0d8a8', 5, 0, '#6a4020'); for (let k = -3; k <= 3; k++) line(-26, k * 11, 26, k * 11, '#8a5a30', 3); line(0, -40, 0, 40, '#8a5a30', 4); X.restore(); }

// 3 · crystal caves: purple walls, glowing crystals, an underground lake (the episode draws the water)
DP_THEME[3] = (c, t, L) => {
  dpBackWall(3, ['#24104a', '#3e1e72', '#2a1458'], (x, y, h) => { ell(x, y, 40, 30, 'rgba(160,110,255,.18)', 0); if (h > 0.75) dpCrystal(x, y + 30, 30, h - 0.5, h > 0.87 ? '#6af0ff' : '#ff6ad8', t, 0.4); });
  dpStalactites(3, '#5a3a8a', 18, 200);
  for (let x = DP.x0; x < DP.x1; x += 140) rr(x, L - 200, 134, 200, 40, x / 140 % 2 ? '#3a2266' : '#4a2a7a', 5);
  for (const [x, s, col] of [[-1300, 150, '#6af0ff'], [-700, 110, '#ff6ad8'], [-200, 90, '#6af0ff'], [1550, 170, '#ff6ad8'], [2050, 120, '#6af0ff']]) dpCrystalCluster(x, L, s, col, t, 0.8);
  for (const [x, s, cap, g] of [[-1000, 110, '#3ad8ff', '90,220,255'], [-450, 80, '#ff5ac8', '255,90,200'], [1850, 95, '#7aff8a', '120,255,140']]) dpMushroom(x, L, s, cap, t, g);
  for (const x of [-1100, -300, 1700]) dpStalagmite(x + 120, L, 200 + hash(x) * 120, '#6a4a9a');
  dpFloor(L, ['#4a2a7a', '#24104a'], null);
};
// 4 · deep rock: a gold mine (rails are drawn by the episode)
DP_THEME[4] = (c, t, L) => {
  dpBackWall(4, ['#26304a', '#3a4a6a', '#2c3852'], (x, y, h) => { ell(x, y, 34, 24, 'rgba(255,255,255,.08)', 0); if (h > 0.6) { X.beginPath(); X.moveTo(x - 60, y); X.quadraticCurveTo(x, y - 30, x + 60, y + 14); X.strokeStyle = '#ffd34a'; X.lineWidth = 7; X.stroke(); } if (h > 0.9) dpCrystal(x, y + 20, 26, 0.2, '#ff6ad8', t, 0.3); });
  for (let x = DP.x0 + 100; x < DP.x1; x += 520) { dpSupportBeam(x, L, 1000); dpSupportBeam(x + 340, L, 1000); rr(x - 40, L - 1020, 420, 50, 8, '#c08040', 6); dpLantern(x + 170, L - 930, t, '255,210,120'); }
  for (let x = DP.x0; x < DP.x1; x += 120) rr(x, L - 170, 114, 170, 10, x / 120 % 2 ? '#4a5470' : '#56607e', 5);
  dpOrePile(-1250, L, 1.2, '#ffd34a'); dpOrePile(2000, L, 1.1, '#ff6ad8');
  for (const x of [-900, 1700]) { rr(x - 60, L - 110, 120, 110, 10, '#c0392b', 6); line(x - 60, L - 80, x + 60, L - 80, '#fff', 5); rr(x - 20, L - 150, 40, 40, 6, '#ffd34a', 4); }
  dpFloor(L, ['#5a6480', '#2a3048'], null);
};
// 5 · bottom of the crust: red rock riddled with round worm holes
const DP_HOLES5 = [[-1100, -700], [-450, -900], [250, -650], [900, -880], [1600, -700], [2050, -950]];
DP_THEME[5] = (c, t, L) => {
  dpBackWall(5, ['#5a1a2a', '#8a2a3e', '#6a2032'], (x, y, h) => { ell(x, y, 40, 26, 'rgba(255,160,180,.12)', 0); if (h > 0.8) ell(x, y + 10, 30, 24, '#2a0810', 4); });
  for (const [x, dy] of DP_HOLES5) { ell(x, L + dy, 170, 150, '#3a0e18', 10); ell(x, L + dy + 10, 140, 120, '#14040a', 0); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; ell(x + Math.cos(a) * 160, L + dy + Math.sin(a) * 140, 26, 18, '#b84a60', 4, a); } }
  for (let x = DP.x0; x < DP.x1; x += 150) rr(x, L - 200, 144, 200, 30, x / 150 % 2 ? '#7a2638' : '#8a3044', 5);
  for (const [x, s, cap] of [[-1250, 90, '#ffd24a'], [-200, 70, '#7aff8a'], [1300, 100, '#ffd24a']]) dpMushroom(x, L, s, cap, t, '255,220,120');
  for (const x of [-800, 600, 1900]) dpCrystalCluster(x, L, 90, '#ff6ad8', t, 0.6);
  dpLantern(-500, dpTop(5) + 360, t); dpLantern(1150, dpTop(5) + 360, t);
  dpFloor(L, ['#9a3448', '#4a1020'], [350, 420, '#ff8aa0', '#b84a60']);
};
// 6 · upper mantle: dark basalt, lava falls, a lava river (the river is drawn by the episode)
DP_THEME[6] = (c, t, L) => {
  dpBackWall(6, ['#2a0c0c', '#4a1612', '#3a100e'], (x, y, h) => { ell(x, y, 40, 28, 'rgba(255,120,60,.12)', 0); if (h > 0.7) { X.beginPath(); X.moveTo(x - 50, y); X.quadraticCurveTo(x, y + 30, x + 60, y - 10); X.strokeStyle = '#ff6a1a'; X.lineWidth = 9; X.stroke(); } });
  for (const x of [-1100, 1750]) { const y0 = dpTop(6) + 80; X.fillStyle = lgrad(0, y0, 0, L, ['#ffd24a', '#ff6a1a', '#ff3a0a']); X.fillRect(x - 70, y0, 140, L - y0); for (let k = 0; k < 6; k++) { const y = y0 + ((t * 300 + k * 180) % (L - y0)); ell(x + Math.sin(k) * 30, y, 22, 40, '#ffe88a', 0); } dpGlowDot(x, L - 300, 600, '255,120,40', 0.6); }
  dpStalactites(6, '#4a1a14', 14, 180);
  for (let x = DP.x0; x < DP.x1; x += 130) rr(x, L - 180, 124, 180, 20, x / 130 % 2 ? '#3a1410' : '#4a1a14', 5);
  for (const x of [-700, 300, 1300]) dpCrystalCluster(x, L, 70, '#ffb020', t, 0.6);
  dpFloor(L, ['#5a2014', '#2a0a08'], null);
};
// 7 · diamond zone: deep blue rock sparkling with diamonds
DP_THEME[7] = (c, t, L) => {
  dpBackWall(7, ['#0e1638', '#1e2c60', '#141e48'], (x, y, h) => { if (h > 0.45) dpDiamond(x, y, 16 + h * 18, t, h); else ell(x, y, 30, 20, 'rgba(140,180,255,.12)', 0); });
  dpStalactites(7, '#2a3a7a', 16, 190);
  for (let x = DP.x0; x < DP.x1; x += 140) rr(x, L - 190, 134, 190, 30, x / 140 % 2 ? '#1e2a5a' : '#28366a', 5);
  for (const [x, s] of [[-1250, 70], [-500, 55], [600, 60], [1500, 80], [2100, 60]]) { for (let k = -1; k <= 1; k++) dpDiamond(x + k * s * 1.2, L - s - (k === 0 ? s * 0.8 : 0), s * (k === 0 ? 1.1 : 0.8), t, x + k); }
  dpFloor(L, ['#2a3a7a', '#0e1638'], [300, 480, '#7ad8ff', '#2a3a7a']);
};
// 8 · outer core: a hot gold cavern over a sea of liquid iron (the sea is drawn by the episode)
DP_THEME[8] = (c, t, L) => {
  dpBackWall(8, ['#7a2a08', '#c05a10', '#a04008'], (x, y, h) => { ell(x, y, 46, 30, 'rgba(255,220,120,.2)', 0); if (h > 0.7) dpGlowDot(x, y, 80, '255,220,120', 0.4); });
  // magnetic field lines (glowing arcs)
  for (let k = 0; k < 5; k++) { X.beginPath(); X.ellipse(400, L - 250, 600 + k * 260, 300 + k * 140, 0, Math.PI, TAU); X.strokeStyle = `rgba(120,220,255,${0.35 - k * 0.05})`; X.lineWidth = 10; X.setLineDash([60, 40]); X.lineDashOffset = -t * 160; X.stroke(); X.setLineDash([]); }
  dpStalactites(8, '#7a3a10', 14, 160);
  for (const x of [-1300, 2050]) { rr(x - 120, L - 900, 240, 900, 60, lgrad(x - 120, 0, x + 120, 0, ['#6a6a7a', '#b8b8c8', '#6a6a7a']), 8); for (let y = L - 860; y < L - 60; y += 120) line(x - 110, y, x + 110, y, 'rgba(0,0,0,.3)', 5); circ(x, L - 960, 90, x < 0 ? '#ff4a4a' : '#4a8aff', 8); }
  dpFloor(L, ['#d08a20', '#7a3a08'], null);
};
// 9 · inner core + centre: a bright cavern of iron crystals
DP_THEME[9] = (c, t, L) => {
  X.fillStyle = rgrad(400, L - 600, 2200, ['#fffbe0', '#ffe07a', '#ffb030', '#d06a10']); X.fillRect(DP.x0 - 60, dpTop(9) - 100, DP.x1 - DP.x0 + 120, DP.ceil + DP.floor + 200);
  for (let k = 0; k < 24; k++) { const a = k / 24 * TAU + t * 0.05; X.save(); X.translate(400, L - 600); X.rotate(a); poly([0, -40, 1800, -120, 1800, 120, 0, 40], 'rgba(255,255,255,.12)', 0); X.restore(); }
  for (let k = 0; k < 18; k++) { const x = DP.x0 + 150 + k * 220, s = 80 + hash(k) * 120; dpCrystal(x, dpTop(9) + 40, s, Math.PI + (hash(k * 3) - 0.5) * 0.5, '#fff6c0', t, 0); }
  for (let k = 0; k < 14; k++) { const x = DP.x0 + 120 + k * 290, s = 90 + hash(k + 5) * 140; dpCrystal(x, L + 10, s, (hash(k * 7) - 0.5) * 0.4, k % 2 ? '#ffe680' : '#fff6c0', t, 0.5); }
  dpFloor(L, ['#ffd24a', '#d07a10'], null);
};
