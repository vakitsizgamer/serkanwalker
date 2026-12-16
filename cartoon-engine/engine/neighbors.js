'use strict';
// ============================================================================
//  KOMŞULAR seti: iki ev yan yana (önden görünüm), aralarında çit, Pıtır'ın büyük ağacı,
//  gündüz → fırtınalı gece (n: 0..1), yağmur, şimşek; ayrıca Pofi'nin şömineli oturma odası.
//  Zemin y=1600. Pofi evi x 1280..1980, çit x 2150, Pıtır evi x 2660..3300, ağaç x 2380.
// ============================================================================
const NB = { floor: 1600, ph: { x0: 1240, x1: 1900, top: 1020, roof: 700 }, th: { x0: 2660, x1: 3300, top: 1040, roof: 740 },
  fence: 2150, tree: { x: 2390, y: 1600 }, antenna: { x: 1780, y: 560 }, pwin: { x0: 1360, x1: 1580, y0: 1150, y1: 1360 }, twin: { x0: 2730, x1: 2960, y0: 1140, y1: 1360 } };
function mixCol(a, b, k) { const p = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); }
function nbSky(cam, n) {
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mixCol('#5bb8f5', '#10163a', n)); g.addColorStop(1, mixCol('#c9edff', '#2b3a66', n));
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = g; X.fillRect(0, 0, W, H);
}
function nbLeaf(x, y, s, rot, c) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.moveTo(-16, 0); X.quadraticCurveTo(0, -12, 16, 0); X.quadraticCurveTo(0, 12, -16, 0); sty(c, 3); X.fill(); X.stroke(); line(-12, 0, 12, 0, 'rgba(90,40,10,.5)', 2); X.restore(); }
const LEAFC = ['#ff9f1c', '#ff6b35', '#ffd23f', '#e8413c', '#f4a259'];
function nbTreeTop(t, shake, n) {
  const T = NB.tree, sx = Math.sin(t * 40) * 14 * shake;
  rr(T.x - 34, T.y - 520, 68, 520, 18, lgrad(T.x - 34, 0, T.x + 34, 0, ['#a8743f', '#6e4522']), 7);
  X.save(); X.translate(T.x + sx, T.y - 640);
  for (const [cx, cy, r, c] of [[-170, 80, 150, '#f08a24'], [170, 70, 160, '#e8692a'], [0, -60, 200, '#f5a623'], [-90, -150, 140, '#ffb347'], [110, -150, 150, '#f08a24'], [0, 110, 170, '#e07a1f']]) {
    X.beginPath(); X.arc(cx, cy, r, 0, TAU); sty(mixCol(c, '#4a3a40', n * 0.6), 8); X.fill(); X.stroke(); }
  for (const [cx, cy, r] of [[-60, -110, 60], [90, -40, 50]]) withAlpha(0.25 * (1 - n), () => circ(cx, cy, r, '#fff', 0));
  X.restore();
}
function nbHouse(H0, wall, roof, n, lit, door) {
  const { x0, x1, top, roof: ry } = H0, cx = (x0 + x1) / 2;
  // gövde
  rr(x0, top, x1 - x0, NB.floor - top, 10, lgrad(0, top, 0, NB.floor, [mixCol(wall[0], '#3a3a5a', n * 0.55), mixCol(wall[1], '#2a2a48', n * 0.55)]), 8);
  for (let y = top + 60; y < NB.floor - 20; y += 60) line(x0 + 8, y, x1 - 8, y, 'rgba(0,0,0,.05)', 4);
  rr(x0 - 10, NB.floor - 70, x1 - x0 + 20, 70, 8, mixCol('#d8cfc4', '#4a4a60', n * 0.6), 6);
  for (let x = x0; x < x1; x += 70) line(x, NB.floor - 70, x, NB.floor, 'rgba(0,0,0,.12)', 3);
  // çatı
  X.beginPath(); X.moveTo(x0 - 60, top + 20); X.quadraticCurveTo(cx, ry - 120, x1 + 60, top + 20); X.closePath();
  sty(lgrad(0, ry - 60, 0, top + 20, [mixCol(roof[0], '#2a2038', n * 0.5), mixCol(roof[1], '#2a2038', n * 0.5)]), 8); X.fill(); X.stroke();
  X.save(); X.clip(); for (let r = 0; r < 7; r++) for (let i = 0; i < 16; i++) { const yy = top + 10 - r * 52, xx = x0 - 60 + i * 60 + (r % 2) * 30; X.beginPath(); X.arc(xx, yy, 30, 0, Math.PI); X.strokeStyle = 'rgba(0,0,0,.14)'; X.lineWidth = 4; X.stroke(); } X.restore();
  // baca
  rr(x1 - 170, ry - 40, 60, 140, 6, mixCol('#c9785a', '#40304a', n * 0.5), 6);
  // kapı
  rr(door - 70, NB.floor - 250, 140, 250, [70, 70, 4, 4], mixCol('#5fb88a', '#2c4a50', n * 0.5), 7); circ(door + 45, NB.floor - 125, 9, '#ffd24a', 4);
  // pencereler (sabit sağ/sol pencere + lamba)
  return cx;
}
function nbWindowBack(Wd, n, lit = 1) {
  const g = n * lit;
  X.fillStyle = lgrad(0, Wd.y0, 0, Wd.y1, [mixCol('#bfe8ff', '#ffd77a', g), mixCol('#e9f8ff', '#ffb347', g)]); X.fillRect(Wd.x0, Wd.y0, Wd.x1 - Wd.x0, Wd.y1 - Wd.y0);
}
function nbWindowFront(Wd, n, open = 0) {
  const cx = (Wd.x0 + Wd.x1) / 2;
  X.strokeStyle = OL; X.lineWidth = 8; X.strokeRect(Wd.x0, Wd.y0, Wd.x1 - Wd.x0, Wd.y1 - Wd.y0);
  if (!open) { line(cx, Wd.y0, cx, Wd.y1, '#ffffff', 12); line(Wd.x0, (Wd.y0 + Wd.y1) / 2, Wd.x1, (Wd.y0 + Wd.y1) / 2, '#ffffff', 10); }
  for (const s of [-1, 1]) { const x = s < 0 ? Wd.x0 - 50 : Wd.x1 + 4; rr(x, Wd.y0 - 6, 46, Wd.y1 - Wd.y0 + 12, 6, mixCol('#5fb88a', '#2c4a50', n * 0.5), 6); line(x + 10, Wd.y0 + 30, x + 36, Wd.y0 + 30, 'rgba(0,0,0,.2)', 4); line(x + 10, Wd.y1 - 30, x + 36, Wd.y1 - 30, 'rgba(0,0,0,.2)', 4); }
  rr(Wd.x0 - 24, Wd.y1, Wd.x1 - Wd.x0 + 48, 24, 6, mixCol('#ffffff', '#8a8aa0', n * 0.5), 6);
  if (n > 0.3) withAlpha((n - 0.3) * 0.5, () => { const g = X.createRadialGradient(cx, (Wd.y0 + Wd.y1) / 2, 40, cx, (Wd.y0 + Wd.y1) / 2, 260); g.addColorStop(0, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,200,90,0)'); X.fillStyle = g; X.fillRect(cx - 260, Wd.y0 - 200, 520, 600); });
}
function nbAntenna(n) { const A = NB.antenna; line(A.x, A.y, A.x, NB.ph.roof + 20, OL, 12); line(A.x, A.y, A.x, NB.ph.roof + 20, '#aab4c2', 6);
  for (const [w, dy] of [[120, 0], [90, 46], [60, 90]]) { line(A.x - w, A.y + dy, A.x + w, A.y + dy, OL, 10); line(A.x - w, A.y + dy, A.x + w, A.y + dy, '#c9ced8', 5); } }
function nbFence(tall, n) {
  const x = NB.fence, h = 130 + tall * 520, col = mixCol('#ffffff', '#8a8aa8', n * 0.6);
  for (let i = -2; i <= 2; i++) { const px = x + i * 34; const hh = h + (i % 2 ? 0 : 14); poly([px - 15, NB.floor, px - 15, NB.floor - hh, px, NB.floor - hh - 18, px + 15, NB.floor - hh, px + 15, NB.floor], col, 5); }
  rr(x - 95, NB.floor - h * 0.75, 190, 18, 5, col, 5); rr(x - 95, NB.floor - h * 0.3, 190, 18, 5, col, 5);
}
function nbBack(t, cam, n, shake) {
  // uzak tepeler + bulutlar (paralaks)
  parallax(cam, 0.3, () => { for (let i = 0; i < 9; i++) cloud(600 + i * 520 + (t * 14) % 520, 260 + (i % 3) * 120, 1.1, 1 - n * 0.85); });
  parallax(cam, 0.5, () => {
    X.fillStyle = mixCol('#a8e08a', '#22304a', n); X.beginPath(); X.moveTo(-1000, 1500); for (let x = -1000; x <= 5600; x += 100) X.lineTo(x, 1180 - 110 * Math.sin(x * 0.0023) - 50 * Math.sin(x * 0.006)); X.lineTo(5600, 2400); X.lineTo(-1000, 2400); X.fill();
    for (let i = 0; i < 12; i++) { const x = -600 + i * 520; bgTree(x, 1280 - 30 * Math.sin(i), 0.55, mixCol('#5fb84f', '#1e3040', n)); }
  });
  if (n > 0.2) parallax(cam, 0.3, () => { for (let i = 0; i < 8; i++) withAlpha(n * 0.95, () => { X.save(); X.translate(500 + i * 560, 300 + (i % 2) * 90); X.fillStyle = '#4a5578'; for (const [cx, cy, r] of [[-90, 20, 70], [0, 0, 95], [100, 20, 70], [40, -50, 80]]) { X.beginPath(); X.arc(cx, cy, r, 0, TAU); X.fill(); } X.restore(); }); });
  // çim
  X.fillStyle = lgrad(0, 1400, 0, 2600, [mixCol('#8ad866', '#24402e', n), mixCol('#56a83e', '#16281e', n)]); X.fillRect(-1500, 1400, 7000, 1800);
  // arka çit (bahçelerin arkası)
  for (let x = 400; x < 4400; x += 60) poly([x, 1440, x, 1300, x + 20, 1280, x + 40, 1300, x + 40, 1440], mixCol('#ffffff', '#6a6a88', n * 0.6), 4);
  rr(380, 1330, 4040, 16, 5, mixCol('#f2eee8', '#6a6a88', n * 0.6), 4);
  nbTreeTop(t, shake, n);
  nbHouse(NB.ph, ['#d9fbf3', '#a8e8da'], ['#3ec7b6', '#2da594'], n, 1, 1740);
  nbHouse(NB.th, ['#ffe4f0', '#ffc2da'], ['#f27baa', '#c4507e'], n, 1, 3170);
  nbAntenna(n);
  // patika + çiçekler
  for (let i = 0; i < 30; i++) { const x = 900 + i * 115; ell(x, 1660 + Math.sin(i) * 8, 46, 15, mixCol('#e8dcc8', '#4a4a5a', n * 0.6), 5); }
}
function nbFront(t, cam, n) {
  parallax(cam, 1.25, () => { const R = rng(5); for (let i = 0; i < 46; i++) { const x = 400 + i * 100 + R() * 50, y = 2050 + R() * 220; X.save(); X.translate(x, y);
    for (let k = -2; k <= 2; k++) { X.beginPath(); X.moveTo(k * 8, 0); X.quadraticCurveTo(k * 14, -40, k * 22 + Math.sin(t * 2 + i) * 6, -70 - R() * 20); X.strokeStyle = mixCol('#4aa23a', '#1a3020', n); X.lineWidth = 6; X.stroke(); }
    if (i % 4 === 0) { circ(0, -80, 14, mixCol(['#ff6b8a', '#ffd23f', '#a07cff'][i % 3], '#40405a', n * 0.7), 4); circ(0, -80, 5, '#fff3a0', 0); } X.restore(); } });
}
function nbDark(n) { if (n <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(12,16,48,${0.32 * n})`; X.fillRect(0, 0, W, H); X.restore(); }
function nbRain(t, a) { if (a <= 0) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const R = rng(Math.floor(t * 30) + 3); X.strokeStyle = `rgba(190,210,255,${0.55 * a})`; X.lineWidth = 3;
  X.beginPath(); for (let i = 0; i < 170; i++) { const x = R() * (W + 300) - 150, y = R() * H; X.moveTo(x, y); X.lineTo(x - 26, y + 70); } X.stroke(); X.restore(); }
// ------------------------------ oturma odası --------------------------------
function roomBack(t) {
  X.fillStyle = lgrad(0, 300, 0, 1600, ['#ffe3b3', '#f6c98a']); X.fillRect(-600, -400, 2400, 2100);
  for (let x = -600; x < 1800; x += 90) { X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x, -400, 40, 2000); }
  rr(-600, 1240, 2400, 18, 6, '#c98a4a', 5);
  // pencere (dışarıda yağmur)
  const w = { x0: 700, x1: 1000, y0: 700, y1: 1060 };
  X.save(); X.beginPath(); X.rect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); X.clip(); X.fillStyle = lgrad(0, w.y0, 0, w.y1, ['#141a3a', '#2b3a66']); X.fillRect(w.x0, w.y0, 300, 360);
  X.strokeStyle = 'rgba(190,210,255,.6)'; X.lineWidth = 3; const R = rng(Math.floor(t * 30)); X.beginPath(); for (let i = 0; i < 30; i++) { const x = w.x0 + R() * 320, y = w.y0 + R() * 380; X.moveTo(x, y); X.lineTo(x - 10, y + 30); } X.stroke(); X.restore();
  X.strokeStyle = OL; X.lineWidth = 8; X.strokeRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); line(850, w.y0, 850, w.y1, '#fff', 12);
  for (const s of [-1, 1]) { const cx = s < 0 ? w.x0 - 30 : w.x1 + 30; X.beginPath(); X.moveTo(cx - 50, w.y0 - 50); X.lineTo(cx + 50, w.y0 - 50); X.quadraticCurveTo(cx + 20, w.y0 + 200, cx + 40, w.y1 + 40); X.lineTo(cx - 40, w.y1 + 40); X.quadraticCurveTo(cx - 20, w.y0 + 200, cx - 50, w.y0 - 50); sty(lgrad(cx - 50, 0, cx + 50, 0, ['#e85d75', '#ff8fa3', '#c94a60']), 6); X.fill(); X.stroke(); }
  rr(w.x0 - 100, w.y0 - 70, w.x1 - w.x0 + 200, 20, 8, '#8a5a32', 5);
  // tablo + raf
  rr(330, 640, 200, 150, 10, '#fff8e8', 7); poly([360, 760, 420, 690, 470, 740, 500, 710, 520, 760], '#5fb84f', 4); circ(480, 680, 18, '#ffd23f', 4);
  // şömine
  rr(-260, 1080, 380, 520, 12, lgrad(0, 1080, 0, 1600, ['#c9785a', '#9a4e34']), 8); for (let y = 1120; y < 1600; y += 50) line(-250, y, 110, y, 'rgba(0,0,0,.18)', 3);
  rr(-290, 1050, 440, 40, 10, '#8a5a32', 7); rr(-170, 1260, 200, 340, [100, 100, 0, 0], '#2a1a1a', 7);
  for (let i = 0; i < 5; i++) { const fx = -70 + (i - 2) * 30, fh = 90 + 40 * Math.sin(t * 9 + i * 1.7); X.beginPath(); X.moveTo(fx - 26, 1590); X.quadraticCurveTo(fx - 30, 1590 - fh * 0.6, fx, 1590 - fh); X.quadraticCurveTo(fx + 30, 1590 - fh * 0.6, fx + 26, 1590); X.closePath(); X.fillStyle = i % 2 ? '#ffd23f' : '#ff8a1c'; X.fill(); }
  withAlpha(0.35 + 0.08 * Math.sin(t * 7), () => { const g = X.createRadialGradient(-70, 1500, 20, -70, 1500, 700); g.addColorStop(0, 'rgba(255,170,60,.7)'); g.addColorStop(1, 'rgba(255,170,60,0)'); X.fillStyle = g; X.fillRect(-800, 800, 1600, 900); });
  // zemin + halı
  X.fillStyle = lgrad(0, 1600, 0, 2600, ['#b07a4a', '#7a4e2a']); X.fillRect(-600, 1600, 2400, 1100);
  for (let i = -6; i < 16; i++) line(i * 140, 1600, i * 140 + 200, 2600, 'rgba(0,0,0,.12)', 4);
  ell(560, 1700, 520, 90, '#e85d75', 7); ell(560, 1700, 420, 64, '#ff8fa3', 0);
  // kanepe (arka kısmı)
  rr(230, 1250, 680, 240, 60, lgrad(0, 1250, 0, 1490, ['#7ab8ff', '#4a7fd0']), 8);
}
function roomSofaFront() {
  rr(200, 1460, 740, 150, 40, lgrad(0, 1460, 0, 1610, ['#6aa8f0', '#3a6cc0']), 8);
  rr(160, 1330, 110, 290, 40, '#5a90e0', 8); rr(870, 1330, 110, 290, 40, '#5a90e0', 8);
}
