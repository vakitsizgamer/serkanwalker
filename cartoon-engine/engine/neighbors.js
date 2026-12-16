'use strict';
// ============================================================================
//  KOMŞULAR seti (Pip & Grim kalitesi): iki ev yan yana (önden görünüm), aralarında çit,
//  Pıtır'ın sonbahar ağacı, trambolin, bacaya kelepçeli anten. Gündüz → fırtınalı gece (n: 0..1).
//  Zemin y=1600. Pofi evi x 1240..1900, çit x 2150, ağaç x 2390, Pıtır evi x 2660..3300.
//  Ayrıca Pofi'nin şömineli oturma odası.
// ============================================================================
const NB = { floor: 1600, ph: { x0: 1240, x1: 1900, top: 1020, roof: 700 }, th: { x0: 2660, x1: 3300, top: 1040, roof: 740 },
  fence: 2150, tree: { x: 2390, y: 1600 }, antenna: { x: 1780, y: 560 }, chim: { x0: 1690, x1: 1770, top: 760 },
  pwin: { x0: 1360, x1: 1580, y0: 1150, y1: 1360 }, twin: { x0: 2730, x1: 2960, y0: 1090, y1: 1310 } };
const NBOV = 70; // saçak taşması
function mixCol(a, b, k) { const p = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); }
const nbN = (c, n, k = 0.55) => mixCol(c, '#232a52', n * k);       // geceye karart
// birleşik konturlu yuvarlak kümeler (ağaç tacı, çalı, bulut): önce kalın kontur, sonra dolgu → tek dış çizgi
function nbBlobs(L, fill, ow = 8, shade = 0.22, hi = 0.2) {
  if (ow > 0) { X.strokeStyle = OL; X.lineWidth = ow * 2; for (const [x, y, r] of L) { X.beginPath(); X.arc(x, y, r, 0, TAU); X.stroke(); } }
  X.fillStyle = fill; for (const [x, y, r] of L) { X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); }
  let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const [x, y, r] of L) { y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); }
  X.save(); X.beginPath(); for (const [x, y, r] of L) { X.moveTo(x + r, y); X.arc(x, y, r, 0, TAU); } X.clip();
  if (shade > 0) { X.fillStyle = lgrad(0, y0, 0, y1, ['rgba(0,0,0,0)', 'rgba(0,0,0,0)', `rgba(40,10,30,${shade})`]); X.fillRect(x0, y0, x1 - x0, y1 - y0); }
  if (hi > 0) { X.fillStyle = `rgba(255,255,230,${hi})`; for (const [x, y, r] of L) { X.beginPath(); X.arc(x - r * 0.25, y - r * 0.32, r * 0.55, 0, TAU); X.fill(); } }
  X.restore();
}
// ------------------------------ gökyüzü --------------------------------------
function nbSky(cam, n) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = lgrad(0, 0, 0, H, [mixCol('#3aa8f8', '#0c1230', n), mixCol('#86d2ff', '#1a2448', n), mixCol('#e2f6ff', '#343e6a', n)]); X.fillRect(0, 0, W, H);
  const sx = 300 - (cam.x - 2000) * 0.03, sy = 360 + (cam.y - 1200) * 0.04;
  withAlpha(1 - n, () => { const g = X.createRadialGradient(sx, sy, 20, sx, sy, 520); g.addColorStop(0, 'rgba(255,250,210,.95)'); g.addColorStop(0.35, 'rgba(255,240,190,.35)'); g.addColorStop(1, 'rgba(255,250,210,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); circ(sx, sy, 84, '#fff7c2', 0); });
}
function nbCloud(x, y, s, n) {
  X.save(); X.translate(x, y); X.scale(s, s);
  const L = [[-120, 20, 62], [-50, -10, 82], [40, -30, 96], [125, 6, 70], [0, 34, 70], [80, 40, 58], [-90, 44, 50]];
  X.fillStyle = mixCol('#bcd8ee', '#28305a', n); for (const [cx, cy, r] of L) { X.beginPath(); X.arc(cx + 8, cy + 16, r, 0, TAU); X.fill(); }
  X.fillStyle = mixCol('#ffffff', '#3c4672', n); for (const [cx, cy, r] of L) { X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.fill(); }
  X.fillStyle = mixCol('#e6f2fb', '#323c66', n); X.beginPath(); X.ellipse(0, 70, 190, 28, 0, 0, TAU); X.fill();
  X.restore();
}
function nbLeaf(x, y, s, rot, c) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.moveTo(-16, 0); X.quadraticCurveTo(0, -12, 16, 0); X.quadraticCurveTo(0, 12, -16, 0); sty(c, 3); X.fill(); X.stroke(); line(-12, 0, 12, 0, 'rgba(90,40,10,.5)', 2); X.restore(); }
const LEAFC = ['#ff9f1c', '#ff6b35', '#ffd23f', '#e8413c', '#f4a259'];
// ------------------------------ uzak mahalle ---------------------------------
function nbFarHouse(x, y, s, wall, roof, n, haze) {
  X.save(); X.translate(x, y); X.scale(s, s);
  const w = c => mixCol(nbN(c, n, 0.7), mixCol('#cfe6f5', '#2a3460', n), haze);
  X.fillStyle = w(wall); X.fillRect(-120, -170, 240, 170); X.fillStyle = w(roof); X.beginPath(); X.moveTo(-150, -165); X.lineTo(0, -280); X.lineTo(150, -165); X.fill();
  X.fillStyle = w(n > 0.4 ? '#ffd27a' : '#bfe4ff'); X.fillRect(-80, -120, 50, 50); X.fillRect(30, -120, 50, 50);
  X.restore();
}
function nbFarTree(x, y, s, col) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = col; X.fillRect(-10, -90, 20, 90); for (const [cx, cy, r] of [[0, -170, 90], [-55, -120, 62], [55, -120, 62]]) { X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.fill(); } X.restore(); }
// ------------------------------ ağaç (sonbahar) ------------------------------
function nbTreeTop(t, shake, n) {
  const T = NB.tree, sx = Math.sin(t * 40) * 14 * shake, sw = Math.sin(t * 0.9) * 4;
  // gövde + kök + dallar
  X.save(); X.translate(T.x, T.y);
  X.beginPath(); X.moveTo(-70, 0); X.quadraticCurveTo(-36, -30, -34, -160); X.lineTo(-30, -470); X.lineTo(30, -470); X.lineTo(36, -160); X.quadraticCurveTo(40, -30, 76, 0); X.closePath();
  sty(lgrad(-60, 0, 60, 0, [nbN('#8a5a32', n), nbN('#b07a46', n), nbN('#6a4022', n)]), 8); X.fill(); X.stroke();
  for (const [a, b, c, d] of [[-14, -80, -10, -150], [10, -220, 14, -300], [-8, -340, -12, -400]]) line(a, b, c, d, 'rgba(60,30,10,.35)', 5);
  for (const [dx, dy] of [[-170, -640], [180, -620], [-40, -700]]) { X.beginPath(); X.moveTo(0, -420); X.quadraticCurveTo(dx * 0.3, -520, dx, dy); X.lineWidth = 34; X.strokeStyle = OL; X.lineCap = 'round'; X.stroke(); X.lineWidth = 20; X.strokeStyle = nbN('#9a663a', n); X.stroke(); }
  X.restore();
  // taç
  X.save(); X.translate(T.x + sx + sw, T.y - 640);
  const L = [[-230, 90, 150], [230, 80, 160], [0, -90, 220], [-140, -170, 150], [150, -170, 160], [0, 120, 190], [-110, 40, 160], [120, 20, 170], [-40, -230, 130], [270, -40, 110], [-270, -20, 110]];
  nbBlobs(L, lgrad(0, -360, 0, 300, [nbN('#ffc04a', n, 0.65), nbN('#f5902a', n, 0.65), nbN('#d9541e', n, 0.65)]), 8, 0.28, 0.0);
  X.save(); X.beginPath(); for (const [x, y, r] of L) { X.moveTo(x + r, y); X.arc(x, y, r, 0, TAU); } X.clip();
  const R = rng(17); for (let i = 0; i < 70; i++) { const x = -360 + R() * 720, y = -340 + R() * 600; ell(x, y, 26 + R() * 18, 14 + R() * 8, nbN(['#ffd56a', '#ff9a3a', '#e4602a', '#ffb547'][i % 4], n, 0.65), 0, R() * 3); }
  withAlpha(0.28 * (1 - n), () => { for (const [x, y, r] of [[-60, -200, 110], [110, -150, 80], [-170, -60, 70]]) circ(x, y, r, '#fff6c8', 0); });
  X.restore(); X.restore();
}
// ------------------------------ evler ----------------------------------------
function nbRoofY(Hs, x) { const cx = (Hs.x0 + Hs.x1) / 2, ey = Hs.top + 20, l = Hs.x0 - NBOV, r = Hs.x1 + NBOV; return x < cx ? lerp(ey, Hs.roof, (x - l) / (cx - l)) : lerp(Hs.roof, ey, (x - cx) / (r - cx)); }
function nbHouse(Hs, pal, n, door, chimney) {
  const { x0, x1, top, roof: ry } = Hs, cx = (x0 + x1) / 2, FLr = NB.floor, ey = top + 20, w = x1 - x0;
  // baca (çatının arkasında başlar)
  if (chimney) { const C = chimney, by = nbRoofY(Hs, C.x0) + 30; rr(C.x0, C.top, C.x1 - C.x0, by - C.top, 4, lgrad(C.x0, 0, C.x1, 0, [nbN('#d0745a', n), nbN('#a84e3a', n)]), 7);
    for (let y = C.top + 26; y < by; y += 26) { line(C.x0 + 4, y, C.x1 - 4, y, 'rgba(80,20,10,.3)', 3); const o = ((y - C.top) / 26) % 2 ? 20 : 40; line(C.x0 + o, y - 26, C.x0 + o, y, 'rgba(80,20,10,.25)', 3); }
    rr(C.x0 - 12, C.top - 20, C.x1 - C.x0 + 24, 26, 6, nbN('#8c3a2c', n), 7); }
  // duvar
  X.fillStyle = lgrad(x0, 0, x1, 0, [nbN(pal.wall[0], n), nbN(pal.wall[1], n)]); X.fillRect(x0, top, w, FLr - top);
  for (let y = top + 44; y < FLr - 60; y += 44) { line(x0, y, x1, y, 'rgba(0,0,0,.09)', 4); line(x0, y + 4, x1, y + 4, 'rgba(255,255,255,.22)', 3); }
  X.fillStyle = lgrad(0, top, 0, top + 90, ['rgba(20,10,40,.28)', 'rgba(20,10,40,0)']); X.fillRect(x0, top, w, 90);       // saçak gölgesi
  X.strokeStyle = OL; X.lineWidth = 8; X.strokeRect(x0, top, w, FLr - top);
  for (const xx of [x0, x1 - 30]) rr(xx, top + 4, 30, FLr - top - 60, 4, nbN(pal.trim, n), 6);                      // köşe pervazları
  // temel taşları
  rr(x0 - 16, FLr - 64, w + 32, 64, 6, lgrad(0, FLr - 64, 0, FLr, [nbN('#c9c0b6', n), nbN('#a59a8e', n)]), 7);
  for (let i = 0; x0 - 16 + i * 64 < x1 + 16; i++) line(x0 - 16 + i * 64 + (i % 2) * 20, FLr - 62, x0 - 16 + i * 64 + (i % 2) * 20, FLr - 2, 'rgba(0,0,0,.15)', 3);
  line(x0 - 14, FLr - 32, x1 + 14, FLr - 32, 'rgba(0,0,0,.12)', 3);
  // çatı
  const L = x0 - NBOV, Rr = x1 + NBOV;
  X.beginPath(); X.moveTo(L, ey); X.lineTo(cx, ry); X.lineTo(Rr, ey); X.closePath();
  sty(lgrad(0, ry, 0, ey, [nbN(pal.roof[0], n), nbN(pal.roof[1], n)]), 8); X.fill(); X.stroke();
  X.save(); X.clip(); for (let r = 0, y = ey - 10; y > ry; r++, y -= 40) for (let x = L - 40 + (r % 2) * 30; x < Rr + 40; x += 60) { X.beginPath(); X.arc(x, y - 30, 30, 0.15, Math.PI - 0.15); X.strokeStyle = 'rgba(0,0,0,.16)'; X.lineWidth = 5; X.stroke(); }
  X.fillStyle = lgrad(L, 0, Rr, 0, ['rgba(255,255,255,.18)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.12)']); X.fillRect(L, ry, Rr - L, ey - ry); X.restore();
  // gable penceresi
  const gy = lerp(ry, ey, 0.55); circ(cx, gy, 44, nbN(pal.trim, n), 7); circ(cx, gy, 30, n > 0.4 ? '#ffd27a' : nbN('#bfe8ff', n), 5); line(cx - 30, gy, cx + 30, gy, nbN(pal.trim, n), 6); line(cx, gy - 30, cx, gy + 30, nbN(pal.trim, n), 6);
  // saçak tahtaları
  for (const [ax, ay, bx, by] of [[L - 6, ey + 4, cx, ry - 6], [cx, ry - 6, Rr + 6, ey + 4]]) { line(ax, ay, bx, by, OL, 30); line(ax, ay, bx, by, nbN(pal.trim, n), 18); }
  rr(L - 10, ey - 4, Rr - L + 20, 20, 8, nbN(pal.trim, n), 6);
  // kapı + saçak + basamak
  rr(door - 86, FLr - 290, 172, 290, [86, 86, 0, 0], nbN(pal.trim, n), 7);
  rr(door - 66, FLr - 270, 132, 270, [66, 66, 4, 4], lgrad(door - 66, 0, door + 66, 0, [nbN(pal.door[0], n), nbN(pal.door[1], n)]), 7);
  rr(door - 40, FLr - 236, 80, 70, [40, 40, 6, 6], n > 0.4 ? '#ffd27a' : nbN('#cdeeff', n), 5); rr(door - 40, FLr - 140, 80, 90, 8, 'rgba(0,0,0,.08)', 4);
  circ(door + 44, FLr - 128, 9, '#ffd24a', 4);
  poly([door - 120, FLr - 300, door, FLr - 380, door + 120, FLr - 300], nbN(pal.roof[1], n), 7); line(door - 124, FLr - 298, door + 124, FLr - 298, OL, 14); line(door - 124, FLr - 298, door + 124, FLr - 298, nbN(pal.trim, n), 6);
  rr(door - 110, FLr - 22, 220, 26, 6, nbN('#d8cec4', n), 6);
  // kapı lambası
  rr(door + 98, FLr - 250, 26, 40, 6, n > 0.3 ? '#ffe08a' : '#fff4c8', 5); if (n > 0.3) withAlpha(n * 0.6, () => { const g = X.createRadialGradient(door + 111, FLr - 230, 4, door + 111, FLr - 230, 140); g.addColorStop(0, 'rgba(255,210,120,.8)'); g.addColorStop(1, 'rgba(255,210,120,0)'); X.fillStyle = g; X.fillRect(door - 40, FLr - 380, 300, 300); });
}
function nbWindowBack(Wd, n, lit = 1) {
  const g = n * lit;
  X.fillStyle = lgrad(0, Wd.y0, 0, Wd.y1, [mixCol('#cdeeff', '#ffd77a', g), mixCol('#f2fbff', '#ffb347', g)]); X.fillRect(Wd.x0, Wd.y0, Wd.x1 - Wd.x0, Wd.y1 - Wd.y0);
  withAlpha(0.35 * (1 - g), () => poly([Wd.x0 + 20, Wd.y1, Wd.x0 + 90, Wd.y0, Wd.x0 + 140, Wd.y0, Wd.x0 + 70, Wd.y1], '#ffffff', 0));
}
function nbWindowFront(Wd, n, open = 0) {
  const cx = (Wd.x0 + Wd.x1) / 2, cy = (Wd.y0 + Wd.y1) / 2;
  X.strokeStyle = OL; X.lineWidth = 30; X.strokeRect(Wd.x0 - 4, Wd.y0 - 4, Wd.x1 - Wd.x0 + 8, Wd.y1 - Wd.y0 + 8); X.strokeStyle = nbN('#ffffff', n); X.lineWidth = 18; X.strokeRect(Wd.x0 - 4, Wd.y0 - 4, Wd.x1 - Wd.x0 + 8, Wd.y1 - Wd.y0 + 8);
  if (!open) { line(cx, Wd.y0, cx, Wd.y1, OL, 18); line(cx, Wd.y0, cx, Wd.y1, nbN('#ffffff', n), 10); line(Wd.x0, cy, Wd.x1, cy, OL, 16); line(Wd.x0, cy, Wd.x1, cy, nbN('#ffffff', n), 8); }
  for (const s of [-1, 1]) { const x = s < 0 ? Wd.x0 - 70 : Wd.x1 + 18; rr(x, Wd.y0 - 8, 52, Wd.y1 - Wd.y0 + 16, 6, lgrad(x, 0, x + 52, 0, [nbN('#5fc49a', n), nbN('#3f9a78', n)]), 6); for (let y = Wd.y0 + 22; y < Wd.y1; y += 26) line(x + 8, y, x + 44, y + 6, 'rgba(0,0,0,.2)', 3); }
  // çiçek kutusu
  rr(Wd.x0 - 30, Wd.y1 + 12, Wd.x1 - Wd.x0 + 60, 44, 8, lgrad(0, Wd.y1, 0, Wd.y1 + 56, [nbN('#c9784a', n), nbN('#9a5232', n)]), 7);
  for (let i = 0; i < 6; i++) { const fx = Wd.x0 - 6 + i * ((Wd.x1 - Wd.x0 + 12) / 5); nbBlobs([[fx, Wd.y1 + 6, 22]], nbN('#5fb84f', n), 5, 0.15, 0); circ(fx + 4, Wd.y1 - 4, 11, nbN(['#ff6aa0', '#ffd24a', '#ffffff'][i % 3], n), 4); }
  if (n > 0.3) withAlpha((n - 0.3) * 0.55, () => { const g = X.createRadialGradient(cx, cy, 40, cx, cy, 300); g.addColorStop(0, 'rgba(255,200,90,.65)'); g.addColorStop(1, 'rgba(255,200,90,0)'); X.fillStyle = g; X.fillRect(cx - 300, Wd.y0 - 240, 600, 660); });
}
// bacaya kelepçeli anten direği + gergi telleri
function nbAntenna(n) {
  const A = NB.antenna, C = NB.chim, base = nbRoofY(NB.ph, A.x) + 6, mc = nbN('#c3cad6', n);
  for (const [gx] of [[1640], [1920]]) { line(A.x, A.y + 40, gx, nbRoofY(NB.ph, gx), 'rgba(30,30,40,.8)', 3); circ(gx, nbRoofY(NB.ph, gx), 5, '#5a6070', 2); }
  line(A.x, A.y - 20, A.x, base, OL, 16); line(A.x, A.y - 20, A.x, base, mc, 8); line(A.x - 2, A.y - 20, A.x - 2, base, 'rgba(255,255,255,.6)', 2);
  rr(A.x - 18, base - 8, 36, 16, 4, '#7a8090', 5);
  for (const yy of [C.top + 40, C.top + 90]) { rr(C.x0 - 10, yy, A.x - C.x0 + 24, 16, 5, nbN('#9aa2b2', n), 5); circ(A.x + 10, yy + 8, 4, '#4a5060', 0); }
  for (const [w, dy] of [[130, 0], [100, 46], [70, 90]]) { line(A.x - w, A.y + dy, A.x + w, A.y + dy, OL, 14); line(A.x - w, A.y + dy, A.x + w, A.y + dy, mc, 7); for (const s of [-1, 1]) { line(A.x + s * w, A.y + dy - 14, A.x + s * w, A.y + dy + 14, OL, 7); } }
  circ(A.x, A.y - 24, 10, '#ff4a4a', 4);
}
// trambolin (göz hizası): arka/ön parçalı, minder çökmesi dip
function nbTrampoline(x, gy, dip = 0, part = 'all', n = 0) {
  const top = gy - 185, rx = 205, ry = 42, metal = nbN('#c6cfdc', n), pad = nbN('#2f9bf0', n), pad2 = nbN('#ffd23f', n);
  if (part !== 'front') {
    withAlpha(0.3, () => ell(x, gy + 6, 240, 26, '#1a3010', 0));
    for (const s of [-1, 1]) { line(x + s * 95, top - 18, x + s * 100, gy - 14, OL, 18); line(x + s * 95, top - 18, x + s * 100, gy - 14, nbN('#8a93a2', n), 9); }
    X.beginPath(); X.ellipse(x, top, rx, ry, 0, Math.PI, TAU); X.strokeStyle = OL; X.lineWidth = 32; X.stroke(); X.strokeStyle = nbN('#2a7ac8', n); X.lineWidth = 20; X.stroke();
    X.beginPath(); X.moveTo(x - rx + 22, top); X.ellipse(x, top, rx - 22, ry - 10, 0, Math.PI, TAU); X.quadraticCurveTo(x, top + (ry - 10) * 2 + dip * 2, x - rx + 22, top); X.closePath();
    sty(lgrad(0, top - ry, 0, top + ry + dip, [nbN('#3a3a52', n), nbN('#1c1c2a', n)]), 5); X.fill(); X.stroke();
    withAlpha(0.18, () => ell(x - 40, top - 8 + dip * 0.5, 90, 10, '#ffffff', 0));
  }
  if (part !== 'back') {
    for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; if (Math.sin(a) < 0.05) continue; const fx = x + Math.cos(a) * (rx - 6), fy = top + Math.sin(a) * (ry - 2); line(fx, fy, lerp(fx, x, 0.1), lerp(fy, top + dip, 0.2), '#9aa4b2', 4); }
    X.beginPath(); X.ellipse(x, top, rx, ry, 0, 0, Math.PI); X.strokeStyle = OL; X.lineWidth = 34; X.stroke(); X.strokeStyle = pad; X.lineWidth = 22; X.stroke();
    for (let i = 0; i < 6; i++) { const a0 = (i + 0.15) / 6 * Math.PI, a1 = (i + 0.55) / 6 * Math.PI; X.beginPath(); X.ellipse(x, top, rx, ry, 0, a0, a1); X.strokeStyle = pad2; X.lineWidth = 22; X.stroke(); }
    withAlpha(0.35, () => { X.beginPath(); X.ellipse(x, top - 6, rx - 4, ry - 4, 0, 0.3, Math.PI - 0.3); X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.stroke(); });
    for (const s of [-1, 1]) { const lx = x + s * 160; X.beginPath(); X.moveTo(lx - s * 10, top + ry - 6); X.lineTo(lx + s * 6, gy - 8); X.lineTo(lx + s * 56, gy - 8); X.strokeStyle = OL; X.lineWidth = 20; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = metal; X.lineWidth = 10; X.stroke(); rr(lx + s * 6 - 22, gy - 14, 44 + 50, 14, 6, nbN('#7a8292', n), 4); }
  }
}
function nbFence(tall, n) {
  const x = NB.fence, h = 140 + tall * 520, col = nbN('#ffffff', n, 0.6), sh = nbN('#d6dce8', n, 0.6);
  withAlpha(0.25, () => ell(x, NB.floor + 4, 150, 18, '#1a3010', 0));
  for (let i = -2; i <= 2; i++) { const px = x + i * 36; const hh = h + (i % 2 ? 0 : 16); X.beginPath(); X.moveTo(px - 16, NB.floor); X.lineTo(px - 16, NB.floor - hh); X.lineTo(px, NB.floor - hh - 20); X.lineTo(px + 16, NB.floor - hh); X.lineTo(px + 16, NB.floor); X.closePath(); sty(lgrad(px - 16, 0, px + 16, 0, [col, col, sh]), 6); X.fill(); X.stroke(); circ(px, NB.floor - hh * 0.72 + 9, 3, '#8a90a0', 0); }
  for (const k of [0.72, 0.28]) rr(x - 100, NB.floor - h * k, 200, 20, 6, lgrad(0, NB.floor - h * k, 0, NB.floor - h * k + 20, [col, sh]), 6);
}
function nbBush(x, y, s, n) { X.save(); X.translate(x, y); X.scale(s, s); nbBlobs([[-70, -50, 60], [0, -80, 80], [72, -48, 62], [-20, -30, 60], [40, -26, 56]], lgrad(0, -160, 0, 0, [nbN('#6cc456', n, 0.7), nbN('#3f9a3a', n, 0.7)]), 7, 0.25, 0.22); X.restore(); }
function nbBack(t, cam, n, shake) {
  // bulutlar
  parallax(cam, 0.2, () => { for (let i = 0; i < 10; i++) nbCloud(300 + i * 480 + ((t * 10) % 480), 160 + (i % 3) * 140, 0.9 + (i % 2) * 0.3, n); });
  if (n > 0.15) parallax(cam, 0.25, () => withAlpha(n, () => { for (let i = 0; i < 9; i++) { X.save(); X.translate(300 + i * 520 + Math.sin(t * 0.3 + i) * 30, 230 + (i % 2) * 120); X.fillStyle = i % 2 ? '#3a4470' : '#2e375e'; for (const [cx, cy, r] of [[-130, 30, 90], [0, 0, 130], [140, 30, 95], [50, -70, 110], [-70, -50, 90]]) { X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.fill(); } X.restore(); } }));
  // uzak tepeler + mahalle (atmosferik)
  parallax(cam, 0.42, () => {
    X.fillStyle = mixCol('#b8e6a0', '#1e2a48', n); X.beginPath(); X.moveTo(-1500, 1500); for (let x = -1500; x <= 6000; x += 80) X.lineTo(x, 1130 - 120 * Math.sin(x * 0.0021) - 50 * Math.sin(x * 0.0063)); X.lineTo(6000, 2600); X.lineTo(-1500, 2600); X.fill();
    for (let i = 0; i < 22; i++) nbFarTree(-1200 + i * 330 + (i * 97 % 120), 1190 - 60 * Math.sin(i * 1.3), 0.5 + (i % 3) * 0.1, mixCol('#8ccf7a', '#1e2c4a', n));
  });
  parallax(cam, 0.62, () => {
    X.fillStyle = mixCol('#9ad67c', '#1c2c40', n); X.beginPath(); X.moveTo(-1500, 1500); for (let x = -1500; x <= 6000; x += 80) X.lineTo(x, 1250 - 60 * Math.sin(x * 0.003 + 2)); X.lineTo(6000, 2600); X.lineTo(-1500, 2600); X.fill();
    const HC = [['#fff0d0', '#e2604a'], ['#d8f0ff', '#4a7ad0'], ['#ffe0f0', '#c45090'], ['#e8ffe0', '#3aa070']];
    for (let i = 0; i < 12; i++) { const x = -600 + i * 520; nbFarHouse(x, 1290, 0.75, HC[i % 4][0], HC[i % 4][1], n, 0.35); nbFarTree(x + 230, 1300, 0.7, mixCol('#6cbf5a', '#1a2a3a', n)); }
  });
  // arka çalı + arka çit
  for (let x = 300; x < 4400; x += 170) nbBlobs([[x, 1350, 100], [x + 85, 1330, 90]], nbN(x % 340 ? '#58b24c' : '#4ea646', n, 0.7), 6, 0.2, 0.1);
  for (let x = 300; x < 4400; x += 62) { X.beginPath(); X.moveTo(x, 1450); X.lineTo(x, 1320); X.lineTo(x + 21, 1296); X.lineTo(x + 42, 1320); X.lineTo(x + 42, 1450); X.closePath(); sty(lgrad(x, 0, x + 42, 0, [nbN('#ffffff', n, 0.6), nbN('#dfe4ee', n, 0.6)]), 5); X.fill(); X.stroke(); }
  rr(280, 1340, 4140, 18, 5, nbN('#f2eee8', n, 0.6), 4); rr(280, 1405, 4140, 18, 5, nbN('#f2eee8', n, 0.6), 4);
  // çim
  X.fillStyle = lgrad(0, 1440, 0, 2600, [nbN('#92dc6c', n, 0.75), nbN('#6cc04e', n, 0.75), nbN('#4e9e3a', n, 0.75)]); X.fillRect(-1500, 1440, 7000, 1800);
  for (let i = -10; i < 40; i++) { X.fillStyle = `rgba(255,255,255,${0.07 * (1 - n)})`; X.beginPath(); const x = i * 220; X.moveTo(x, 1440); X.lineTo(x + 110, 1440); X.lineTo(x + 410, 2600); X.lineTo(x + 300, 2600); X.fill(); }
  line(-1500, 1442, 6000, 1442, 'rgba(40,90,30,.35)', 5);
  nbTreeTop(t, shake, n);
  nbHouse(NB.ph, { wall: ['#e6fbf5', '#b4ecdf'], roof: ['#45d0bf', '#239c8c'], trim: '#ffffff', door: ['#ffb84a', '#f08a24'] }, n, 1740, NB.chim);
  nbHouse(NB.th, { wall: ['#ffeef6', '#ffc8de'], roof: ['#ff86b4', '#c94a7c'], trim: '#ffffff', door: ['#a98cff', '#7a5ce0'] }, n, 3170, null);
  nbAntenna(n);
  nbBush(1205, 1600, 0.8, n); nbBush(3340, 1600, 0.9, n);
  // yere düşmüş yapraklar + patika
  for (let i = 0; i < 30; i++) { const x = 900 + i * 115; ell(x, 1668 + Math.sin(i) * 8, 48, 15, nbN('#ece2d0', n, 0.6), 5); }
  const R = rng(41); for (let i = 0; i < 60; i++) { const x = 1000 + R() * 2700, y = 1620 + R() * 260; nbLeaf(x, y, 0.9 + R() * 0.5, R() * 6, nbN(LEAFC[i % 5], n, 0.6)); }
}
function nbFront(t, cam, n) {
  parallax(cam, 1.25, () => { const R = rng(5); for (let i = 0; i < 46; i++) { const x = 400 + i * 100 + R() * 50, y = 2050 + R() * 220; X.save(); X.translate(x, y);
    for (let k = -2; k <= 2; k++) { const a = -Math.PI / 2 + k * 0.25 + Math.sin(t * 2 + i) * 0.05; line(0, 0, Math.cos(a) * 70, Math.sin(a) * 95, nbN(k % 2 ? '#3f9a36' : '#4fae42', n, 0.75), 9); }
    if (i % 3 === 0) { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + t * 0.3; ell(20 + Math.cos(a) * 18, -95 + Math.sin(a) * 18, 14, 14, nbN(['#ff6aa0', '#ffd24a', '#ffffff', '#b98aff'][i % 4], n, 0.7), 4); } circ(20, -95, 11, '#ffb020', 4); }
    if (i % 4 === 2) nbLeaf(-30, -10, 1.6, R() * 6, nbN(LEAFC[i % 5], n, 0.6));
    X.restore(); } });
}
function nbDark(n) { if (n <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(12,16,48,${0.3 * n})`; X.fillRect(0, 0, W, H); X.restore(); }
function nbRain(t, a) { if (a <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  for (const [cnt, len, lw, al, sd] of [[110, 50, 2, 0.35, 3], [80, 90, 4, 0.6, 7]]) { const R = rng(Math.floor(t * 30) * 13 + sd); X.strokeStyle = `rgba(200,220,255,${al * a})`; X.lineWidth = lw; X.beginPath(); for (let i = 0; i < cnt; i++) { const x = R() * (W + 300) - 150, y = R() * H; X.moveTo(x, y); X.lineTo(x - len * 0.35, y + len); } X.stroke(); }
  X.restore(); }
// ------------------------------ oturma odası --------------------------------
function roomBack(t) {
  X.fillStyle = lgrad(0, 300, 0, 1600, ['#ffe7bd', '#f8cf94']); X.fillRect(-600, -400, 2400, 2100);
  for (let x = -600; x < 1800; x += 90) { X.fillStyle = 'rgba(255,255,255,.14)'; X.fillRect(x, -400, 40, 2000); }
  X.fillStyle = lgrad(0, 1250, 0, 1600, ['#e9b87a', '#d9a060']); X.fillRect(-600, 1250, 2400, 350); for (let x = -600; x < 1800; x += 120) rr(x + 14, 1290, 92, 270, 8, 'rgba(255,255,255,.12)', 3);
  rr(-600, 1240, 2400, 22, 6, '#b07a46', 5);
  // pencere (dışarıda yağmur)
  const w = { x0: 700, x1: 1000, y0: 700, y1: 1060 };
  X.save(); X.beginPath(); X.rect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); X.clip(); X.fillStyle = lgrad(0, w.y0, 0, w.y1, ['#141a3a', '#2b3a66']); X.fillRect(w.x0, w.y0, 300, 360);
  X.strokeStyle = 'rgba(190,210,255,.6)'; X.lineWidth = 3; const R = rng(Math.floor(t * 30)); X.beginPath(); for (let i = 0; i < 30; i++) { const x = w.x0 + R() * 320, y = w.y0 + R() * 380; X.moveTo(x, y); X.lineTo(x - 10, y + 30); } X.stroke(); X.restore();
  X.strokeStyle = OL; X.lineWidth = 26; X.strokeRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); X.strokeStyle = '#ffffff'; X.lineWidth = 16; X.strokeRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); line(850, w.y0, 850, w.y1, OL, 18); line(850, w.y0, 850, w.y1, '#fff', 10);
  for (const s of [-1, 1]) { const cx = s < 0 ? w.x0 - 30 : w.x1 + 30; X.beginPath(); X.moveTo(cx - 50, w.y0 - 50); X.lineTo(cx + 50, w.y0 - 50); X.quadraticCurveTo(cx + 20, w.y0 + 200, cx + 40, w.y1 + 40); X.lineTo(cx - 40, w.y1 + 40); X.quadraticCurveTo(cx - 20, w.y0 + 200, cx - 50, w.y0 - 50); sty(lgrad(cx - 50, 0, cx + 50, 0, ['#e85d75', '#ff8fa3', '#c94a60']), 6); X.fill(); X.stroke(); }
  rr(w.x0 - 100, w.y0 - 70, w.x1 - w.x0 + 200, 20, 8, '#8a5a32', 5);
  // tablo
  rr(330, 640, 200, 150, 10, '#8a5a32', 7); rr(345, 655, 170, 120, 6, '#cfeeff', 4); poly([350, 770, 410, 700, 460, 750, 490, 720, 510, 770], '#5fb84f', 4); circ(470, 690, 16, '#ffd23f', 4);
  // şömine
  rr(-260, 1080, 380, 520, 12, lgrad(0, 1080, 0, 1600, ['#d0806a', '#9a4e34']), 8); for (let y = 1120; y < 1600; y += 50) { line(-250, y, 110, y, 'rgba(0,0,0,.18)', 3); }
  rr(-290, 1050, 440, 40, 10, '#8a5a32', 7); rr(-170, 1260, 200, 340, [100, 100, 0, 0], '#2a1a1a', 7);
  for (let i = 0; i < 5; i++) { const fx = -70 + (i - 2) * 30, fh = 90 + 40 * Math.sin(t * 9 + i * 1.7); X.beginPath(); X.moveTo(fx - 26, 1590); X.quadraticCurveTo(fx - 30, 1590 - fh * 0.6, fx, 1590 - fh); X.quadraticCurveTo(fx + 30, 1590 - fh * 0.6, fx + 26, 1590); X.closePath(); X.fillStyle = i % 2 ? '#ffd23f' : '#ff8a1c'; X.fill(); }
  withAlpha(0.35 + 0.08 * Math.sin(t * 7), () => { const g = X.createRadialGradient(-70, 1500, 20, -70, 1500, 760); g.addColorStop(0, 'rgba(255,170,60,.7)'); g.addColorStop(1, 'rgba(255,170,60,0)'); X.fillStyle = g; X.fillRect(-800, 700, 1700, 1000); });
  // lamba
  line(1120, 1600, 1120, 1000, OL, 14); line(1120, 1600, 1120, 1000, '#c9a46a', 6); poly([1040, 1010, 1200, 1010, 1160, 900, 1080, 900], '#fff0c0', 6);
  withAlpha(0.45, () => { const g = X.createRadialGradient(1120, 980, 10, 1120, 980, 360); g.addColorStop(0, 'rgba(255,230,160,.8)'); g.addColorStop(1, 'rgba(255,230,160,0)'); X.fillStyle = g; X.fillRect(760, 620, 720, 720); });
  // zemin + halı
  X.fillStyle = lgrad(0, 1600, 0, 2600, ['#b07a4a', '#7a4e2a']); X.fillRect(-600, 1600, 2400, 1100);
  for (let i = -6; i < 16; i++) line(i * 140, 1600, i * 140 + 200, 2600, 'rgba(0,0,0,.12)', 4);
  ell(560, 1700, 520, 90, '#e85d75', 7); ell(560, 1700, 420, 64, '#ff8fa3', 0); ell(560, 1700, 300, 40, '#ffb3c4', 0);
  // kanepe (arka kısmı)
  rr(230, 1250, 680, 240, 60, lgrad(0, 1250, 0, 1490, ['#86c0ff', '#4a7fd0']), 8);
  for (const x of [400, 570, 740]) line(x, 1280, x, 1460, 'rgba(0,0,0,.12)', 5);
}
function roomSofaFront() {
  rr(200, 1460, 740, 150, 40, lgrad(0, 1460, 0, 1610, ['#76b2f6', '#3a6cc0']), 8);
  line(570, 1475, 570, 1590, 'rgba(0,0,0,.15)', 5);
  for (const x of [160, 870]) rr(x, 1330, 110, 290, 40, lgrad(x, 0, x + 110, 0, ['#6aa0ec', '#4a80d6']), 8);
  for (const x of [240, 880]) rr(x - 14, 1600, 28, 40, 6, '#6a4022', 5);
}
