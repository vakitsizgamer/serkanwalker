'use strict';
// ---------------------------------------------------------------------------
// pizza.js — "Mini pizza" bölümünün sahne parçaları:
//   alçak masa (örtülü), tepsi + tost ekmeği pizzalar, sos şişesi, peynir kasesi, malzeme tabağı,
//   tezgâh altı fırın (kadran, cam, kapak), peynir ipi, peynir dalgası/gölü.
// ---------------------------------------------------------------------------
const PZ = { tby: 1330, t0: 600, t1: 1040, oven: { x: 260, w: 330, top: 1150 }, slots: [728, 792, 856, 920], trayY: 1314 };

// masa: üst yüzey + yere kadar inen örtü (arkasındaki her şeyi gizler)
function pzTable() {
  const { tby, t0, t1 } = PZ, cx = (t0 + t1) / 2, w = t1 - t0;
  ell(cx, KIT.floor + 6, w * 0.55, 22, 'rgba(60,30,10,.22)', 0);
  // örtü (önden görünen kısım)
  X.beginPath(); X.moveTo(t0 - 8, tby + 14); X.lineTo(t1 + 8, tby + 14); X.lineTo(t1 + 24, KIT.floor - 6);
  for (let i = 8; i >= 0; i--) { const x = t0 - 24 + (w + 48) * i / 8; X.quadraticCurveTo(x + (w + 48) / 16, KIT.floor + 6, x, KIT.floor - 6); }
  X.closePath(); sty(lgrad(0, tby, 0, KIT.floor, ['#ff7a8a', '#e8506a']), 7); X.fill(); X.stroke();
  // kareli desen
  X.save(); X.clip(); for (let i = 0; i < 10; i++) { const x = t0 - 30 + i * 52; withAlpha(0.22, () => { X.fillStyle = '#ffffff'; X.fillRect(x, tby, 24, 200); }); }
  for (let j = 0; j < 4; j++) withAlpha(0.18, () => { X.fillStyle = '#ffffff'; X.fillRect(t0 - 40, tby + 30 + j * 44, w + 80, 20); }); X.restore();
  // üst yüzey
  X.beginPath(); X.ellipse(cx, tby, w / 2 + 10, 34, 0, 0, TAU); sty(lgrad(0, tby - 34, 0, tby + 34, ['#ffe9ef', '#ffc4d0']), 7); X.fill(); X.stroke();
}
// tepsi (üstten hafif bakış)
function pzTray(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.roundRect(-150, -26, 300, 52, 18); sty(lgrad(0, -26, 0, 26, ['#e4e8ef', '#9aa4b2']), 6); X.fill(); X.stroke();
  X.beginPath(); X.roundRect(-136, -18, 272, 36, 12); sty('#c9d0da', 0); X.fill();
  withAlpha(0.6, () => line(-120, -12, 60, -12, '#ffffff', 4));
  X.restore();
}
// tost ekmeği pizza: st = {k (görünme), sauce 0-1, cheese 0-1, corn, olive, saus (0-2), baked, bite 0-1, eaten 0-1}
function pzToast(x, y, st = {}, s = 1, rot = 0) {
  const k = st.k == null ? 1 : st.k; if (k <= 0.01) return;
  const e = st.eaten || 0; if (e >= 0.99) return;
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k);
  const w = 30 * (1 - e * 0.6), h = 17;
  // kabuk
  X.beginPath(); X.roundRect(-w, -h, w * 2, h * 2, 9); sty(lgrad(0, -h, 0, h, ['#e8a85a', '#b8702a']), 5); X.fill(); X.stroke();
  X.beginPath(); X.roundRect(-w + 6, -h + 5, w * 2 - 12, h * 2 - 10, 6); sty(st.baked ? '#f0c070' : '#fff3d8', 0); X.fill();
  if (st.sauce) withAlpha(st.sauce, () => { X.beginPath(); X.roundRect(-w + 8, -h + 7, w * 2 - 16, h * 2 - 14, 6); X.fillStyle = st.baked ? '#c8381a' : '#e8402a'; X.fill(); });
  if (st.cheese) {
    if (st.baked) withAlpha(Math.min(1, st.cheese), () => { X.beginPath(); X.ellipse(0, 0, w - 5, h - 4, 0, 0, TAU); X.fillStyle = '#ffd84a'; X.fill(); for (let i = 0; i < 4; i++) ell(-w * 0.5 + i * w * 0.33, Math.sin(i * 2.3) * 5, 4, 3, '#e8a030', 0); });
    else for (let i = 0; i < Math.round(st.cheese * 14); i++) { const a = i * 2.39, r = (i % 5) / 5; line(Math.cos(a) * (w - 8) * r - 4, Math.sin(a) * (h - 6) * r, Math.cos(a) * (w - 8) * r + 4, Math.sin(a) * (h - 6) * r - 2, '#ffd23f', 4); }
  }
  if (st.corn) for (let i = 0; i < 5; i++) withAlpha(st.corn, () => circ(-w * 0.6 + i * w * 0.3, Math.cos(i * 2.1) * 6, 3.5, '#ffe03a', 1.5, '#c89a10'));
  if (st.olive) for (let i = 0; i < 3; i++) withAlpha(st.olive, () => { circ(-w * 0.45 + i * w * 0.45, -5 + i % 2 * 9, 5, '#2a2a30', 0); circ(-w * 0.45 + i * w * 0.45, -5 + i % 2 * 9, 2, '#6a6a7a', 0); });
  for (let i = 0; i < (st.saus || 0); i++) { circ(-w * 0.3 + i * w * 0.6, 3, 7, '#d0505a', 2.5, '#8a2030'); circ(-w * 0.3 + i * w * 0.6 - 2, 1, 2, '#ff9aa0', 0); }
  X.restore();
}
// peynir dağı (tepsinin üstünde, h: yükseklik)
function pzMountain(x, y, w, h, t, baked = false) {
  if (h < 2) return;
  X.save(); X.translate(x, y); X.beginPath(); X.moveTo(-w / 2, 0);
  for (let i = 0; i <= 10; i++) { const u = i / 10, xx = -w / 2 + u * w, yy = -h * Math.pow(Math.sin(u * Math.PI), 0.8) * (1 + 0.08 * Math.sin(i * 3.1 + t * (baked ? 2 : 0))); X.lineTo(xx, yy); }
  X.closePath(); sty(lgrad(0, -h, 0, 0, baked ? ['#fff07a', '#ffc21c'] : ['#fff6a0', '#ffd23f']), 6); X.fill(); X.stroke();
  X.save(); X.clip(); for (let i = 0; i < Math.round(h / 4); i++) { const a = i * 1.7, xx = Math.sin(a * 3.3) * w * 0.4, yy = -((i * 37) % 100) / 100 * h * 0.85; line(xx - 7, yy, xx + 7, yy - 3, baked ? '#e8a030' : '#e8b020', 3); } X.restore();
  X.restore();
}
// sos şişesi (eğim a, sıkma s)
function pzBottle(x, y, a = 0, sq = 0, col = '#e8402a') {
  X.save(); X.translate(x, y); X.rotate(a);
  X.beginPath(); X.roundRect(-20 - sq * 4, -70, 40 + sq * 8, 74, 14); sty(lgrad(-20, 0, 20, 0, [col, '#ff8a6a', col]), 5); X.fill(); X.stroke();
  rr(-14, -48, 28, 24, 6, '#fff6e0', 3); X.beginPath(); X.moveTo(-10, -70); X.lineTo(10, -70); X.lineTo(4, -94); X.lineTo(-4, -94); X.closePath(); sty('#ffffff', 4); X.fill(); X.stroke();
  X.restore();
  return [x + Math.sin(a) * 94, y - Math.cos(a) * 94];
}
// kase (peynir dolu f 0-1), tilt
function pzBowl(x, y, f = 1, tilt = 0, s = 1) {
  X.save(); X.translate(x, y); X.rotate(tilt); X.scale(s, s);
  if (f > 0.02) { X.beginPath(); X.ellipse(0, -18, 50, 14 + 22 * f, 0, Math.PI, TAU); sty('#ffd23f', 4); X.fill(); X.stroke(); for (let i = 0; i < 8 * f; i++) line(-36 + i * 10, -22 - 10 * f * Math.sin(i), -28 + i * 10, -26 - 10 * f * Math.sin(i), '#e8b020', 3); }
  X.beginPath(); X.moveTo(-58, -20); X.quadraticCurveTo(-54, 26, 0, 26); X.quadraticCurveTo(54, 26, 58, -20); X.closePath(); sty(lgrad(0, -20, 0, 26, ['#7ad0ff', '#3a8ad8']), 6); X.fill(); X.stroke();
  ell(0, -20, 58, 10, '#bfe6ff', 5);
  if (f > 0.02) ell(0, -22, 50, 7, '#ffd23f', 0);
  X.restore();
}
// ekmek paketi
function pzBreadBag(x, y, n = 4) {
  X.save(); X.translate(x, y);
  X.beginPath(); X.roundRect(-46, -120, 92, 124, 20); sty('rgba(220,240,255,.85)', 6); X.fill(); X.stroke();
  for (let i = 0; i < n; i++) { X.beginPath(); X.roundRect(-36, -100 + i * 24, 72, 20, 8); sty('#e8a85a', 3); X.fill(); X.stroke(); }
  rr(-14, -134, 28, 18, 6, '#4a8af0', 4);
  X.restore();
}
// malzeme tabağı: mısır, zeytin, sosis yığınları
function pzToppings(x, y, s = 1, left = [1, 1, 1]) {
  X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 0, 70, 18, '#ffffff', 5);
  if (left[0] > 0) for (let i = 0; i < 9 * left[0]; i++) circ(-40 + (i % 3) * 6, -6 - Math.floor(i / 3) * 5, 4, '#ffe03a', 1.5, '#c89a10');
  if (left[1] > 0) for (let i = 0; i < 5 * left[1]; i++) { circ(-6 + (i % 3) * 9, -6 - Math.floor(i / 3) * 7, 5, '#2a2a30', 0); }
  if (left[2] > 0) for (let i = 0; i < 5 * left[2]; i++) circ(30 + (i % 2) * 12, -6 - Math.floor(i / 2) * 8, 7, '#d0505a', 2.5, '#8a2030');
  X.restore();
}
// tezgâh altı fırın: o = {open 0-1 (kapak aşağı açılır), glow 0-1, dial (açı), shake, bulge, fill (camdaki peynir)}
function pzOven(t, o = {}) {
  const { x, w, top } = PZ.oven, fl = KIT.floor, sh = o.shake ? Math.sin(t * 60) * 5 * o.shake : 0;
  X.save(); X.translate(x + sh, 0);
  // gövde
  rr(-w / 2, top, w, fl - top, 14, lgrad(-w / 2, 0, w / 2, 0, ['#f4f6fa', '#d8dde6', '#b8c0cc']), 7);
  // kontrol paneli
  rr(-w / 2 + 14, top + 12, w - 28, 50, 10, '#3a3e4a', 5);
  for (const [dx, a] of [[-90, 0.6], [90, o.dial || 0]]) { circ(dx, top + 37, 18, '#e8e8ee', 4); line(dx, top + 37, dx + Math.sin(a) * 13, top + 37 - Math.cos(a) * 13, '#e8203a', 5); }
  // sayaç ekranı
  rr(-38, top + 22, 76, 30, 6, o.glow > 0.05 ? '#2a1a10' : '#15171c', 3);
  if (o.glow > 0.05) { X.font = 'bold 24px PoppinsB, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#ff9a3a'; X.fillText(o.timer || '180°', 0, top + 38); }
  // kapak çerçevesi (açık iç)
  const dy0 = top + 76, dh = fl - top - 100;
  rr(-w / 2 + 18, dy0, w - 36, dh, 12, '#2a2a32', 6);
  // iç ışık
  if (o.glow > 0.02) withAlpha(o.glow, () => { X.fillStyle = lgrad(0, dy0, 0, dy0 + dh, ['#ffb84a', '#ff7a1a']); X.beginPath(); X.roundRect(-w / 2 + 26, dy0 + 8, w - 52, dh - 16, 10); X.fill(); });
  // içerdeki peynir dağı (cam arkası)
  if (o.fill > 0.02) { X.save(); X.beginPath(); X.roundRect(-w / 2 + 26, dy0 + 8, w - 52, dh - 16, 10); X.clip(); pzMountain(0, dy0 + dh - 30, 200 + 60 * o.fill, 40 + 130 * o.fill, t, o.glow > 0.3); X.restore(); }
  // kapak: aşağı doğru açılır (y ekseninde basılır)
  const op = o.open || 0;
  if (op < 0.98) {
    X.save(); X.translate(0, dy0 + dh); X.scale(1 + (o.bulge || 0) * 0.04, (1 - op) * (1 + (o.bulge || 0) * 0.03)); X.translate(0, -dh);
    X.beginPath(); X.roundRect(-w / 2 + 18, 0, w - 36, dh, 12); sty(lgrad(0, 0, 0, dh, ['#e8ecf2', '#c4ccd6']), 6); X.fill(); X.stroke();
    // cam
    X.beginPath(); X.roundRect(-w / 2 + 44, 34, w - 88, dh - 70, 10); X.fillStyle = 'rgba(40,30,30,.55)'; X.fill(); X.lineWidth = 5; X.strokeStyle = OL; X.stroke();
    withAlpha(0.35, () => line(-w / 2 + 64, 50, -w / 2 + 110, 50, '#ffffff', 5));
    // kulp
    rr(-w / 2 + 50, 10, w - 100, 14, 7, '#8a94a2', 4);
    X.restore();
  } else { // açık kapak: yerde yatay
    X.beginPath(); X.ellipse(0, fl - 8, w / 2 - 10, 18, 0, 0, TAU); sty('#c4ccd6', 6); X.fill(); X.stroke();
  }
  X.restore();
}
// kapak camının altındaki içerik ışığı: kapak kapalıyken camdan görünmesi için (kapaktan SONRA çizilir)
function pzOvenWindow(t, o = {}) {
  const { x, w, top } = PZ.oven, fl = KIT.floor, sh = o.shake ? Math.sin(t * 60) * 5 * o.shake : 0, dy0 = top + 76, dh = fl - top - 100;
  if ((o.open || 0) > 0.02) return;
  X.save(); X.translate(x + sh, dy0); X.beginPath(); X.roundRect(-w / 2 + 44, 34, w - 88, dh - 70, 10); X.clip();
  if (o.glow > 0.02) withAlpha(o.glow * 0.85, () => { X.fillStyle = lgrad(0, 34, 0, dh, ['#ffc45a', '#ff8a2a']); X.fillRect(-w, 0, 2 * w, dh); });
  if (o.fill > 0.02) pzMountain(0, dh - 40, 150 + 40 * o.fill, 20 + 110 * o.fill, t, true);
  else if (o.tray) { line(-110, dh - 44, 110, dh - 44, '#9aa4b2', 8); for (let i = 0; i < 4; i++) X.fillRect(-90 + i * 50, dh - 56, 36, 10); }
  X.restore();
  withAlpha(0.3, () => line(x + sh - w / 2 + 64, dy0 + 50, x + sh - w / 2 + 110, dy0 + 50, '#ffffff', 5));
}
// peynir ipi: (x0,y0) → (x1,y1), sarkma
function pzString(x0, y0, x1, y1, sag = 40, wd = 10) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag;
  for (const [c, lw] of [[OL, wd + 8], ['#ffd84a', wd]]) { X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo(mx, my, x1, y1); X.strokeStyle = c; X.lineWidth = lw; X.lineCap = 'round'; X.stroke(); }
  withAlpha(0.6, () => { X.beginPath(); X.moveTo(x0, y0 - 2); X.quadraticCurveTo(mx, my - 3, x1, y1 - 2); X.strokeStyle = '#fff6b0'; X.lineWidth = 3; X.stroke(); });
}
// peynir dalgası: ön kenarı fx'te, arkası x0'da; h yükseklik
function pzWave(x0, fx, h, t) {
  if (fx <= x0 + 4) return; const fl = KIT.floor;
  X.beginPath(); X.moveTo(x0, fl + 10); X.lineTo(x0, fl - h * 0.35);
  for (let i = 0; i <= 12; i++) { const u = i / 12, xx = lerp(x0, fx - 40, u); X.lineTo(xx, fl - h * (0.35 + 0.45 * u) - 8 * Math.sin(u * 9 + t * 12)); }
  X.quadraticCurveTo(fx + 30, fl - h, fx + 20, fl + 10); X.closePath();
  sty(lgrad(0, fl - h, 0, fl, ['#fff07a', '#ffc21c']), 6); X.fill(); X.stroke();
  for (let i = 0; i < 6; i++) withAlpha(0.5, () => ell(lerp(x0, fx, (i + 0.5) / 6), fl - h * 0.3, 14, 5, '#fff6c0', 0));
}
function pzPuddle(x0, x1, k = 1) { const fl = KIT.floor; X.beginPath(); X.ellipse((x0 + x1) / 2, fl + 8, (x1 - x0) / 2, 26 * k, 0, 0, TAU); sty(lgrad(0, fl - 20, 0, fl + 30, ['#fff07a', '#ffc21c']), 6); X.fill(); X.stroke();
  for (let i = 0; i < 7; i++) withAlpha(0.5, () => ell(lerp(x0 + 60, x1 - 60, i / 6), fl + 2, 18, 5, '#fff6c0', 0)); }
// buhar/koku kıvrımları
function pzSteam(x, y, t, a = 1) { for (let i = 0; i < 3; i++) withAlpha(0.5 * a, () => { X.beginPath(); const sx = x - 30 + i * 30; X.moveTo(sx, y); X.quadraticCurveTo(sx + 16 * Math.sin(t * 3 + i), y - 40, sx, y - 80); X.strokeStyle = '#ffffff'; X.lineWidth = 7; X.lineCap = 'round'; X.stroke(); }); }
// "zzz"
function pzZzz(x, y, t) { X.save(); X.font = 'bold 34px PoppinsB, sans-serif'; X.textAlign = 'center'; for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); withAlpha(Math.sin(u * Math.PI), () => { X.lineWidth = 6; X.strokeStyle = OL; X.strokeText('z', x + u * 40 + i * 6, y - u * 80); X.fillStyle = '#ffffff'; X.fillText('z', x + u * 40 + i * 6, y - u * 80); }); } X.restore(); }
