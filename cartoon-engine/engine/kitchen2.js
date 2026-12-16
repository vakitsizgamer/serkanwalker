'use strict';
// ---------------------------------------------------------------------------
// kitchen2.js — krep mutfağı eklentileri (Pip & Grim kalitesi):
//   tavan lambası, ocak + krep tabağı, tava, krep (dönen/sarkan/hayalet), Bıdık'ın krep makinesi, tencere kask.
// ---------------------------------------------------------------------------
const KC = { lamp: { x: 1200, y: 430 }, stove: { x0: 640, x1: 980 } };

// sarkan tavan lambası (kablosu tavana kadar)
function kcLamp(t, sway = 0) {
  const L = KC.lamp; X.save(); X.translate(L.x, -900); X.rotate(sway);
  line(0, 0, 0, L.y + 900 - 70, OL, 10); line(0, 0, 0, L.y + 900 - 70, '#7a6a5a', 5);
  X.translate(0, L.y + 900);
  withAlpha(0.22 + 0.04 * Math.sin(t * 3), () => { X.fillStyle = lgrad(0, 0, 0, 260, ['rgba(255,240,180,1)', 'rgba(255,240,180,0)']); X.beginPath(); X.moveTo(-70, 0); X.lineTo(70, 0); X.lineTo(170, 260); X.lineTo(-170, 260); X.closePath(); X.fill(); });
  rr(-14, -86, 28, 22, 6, '#c9b08a', 5);
  X.beginPath(); X.moveTo(-26, -66); X.quadraticCurveTo(-90, -40, -96, 0); X.lineTo(96, 0); X.quadraticCurveTo(90, -40, 26, -66); X.closePath(); sty(lgrad(-96, 0, 96, 0, ['#ff8a5a', '#ffb36a', '#e8603a']), 7); X.fill(); X.stroke();
  withAlpha(0.6, () => ell(-40, -30, 14, 26, '#fff', 0, 0.5));
  X.beginPath(); X.arc(0, 0, 34, 0, Math.PI); sty('#fff6c8', 5); X.fill(); X.stroke();
  X.restore();
}
// tezgâh üstü: ocak (iki göz, mavi alev) + krep tabağı
function kcCounterTop(t, plateN = 5) {
  const y = 1132, { x0, x1 } = KC.stove;
  rr(x0, y - 26, x1 - x0, 30, 10, lgrad(0, y - 26, 0, y + 4, ['#5a5f6e', '#3a3e4a']), 6);
  for (const bx of [x0 + 90, x1 - 90]) { ell(bx, y - 26, 62, 12, '#23252c', 5); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, f = 0.8 + 0.2 * Math.sin(t * 30 + i * 2); X.beginPath(); X.ellipse(bx + Math.cos(a) * 40, y - 30 - 6 * f, 7, 12 * f, 0, 0, TAU); sty('#5ab8ff', 0); X.fill(); } }
  for (let i = 0; i < 4; i++) circ(x0 + 50 + i * 80, y - 8, 7, '#e8e0d0', 3);
  // tabak + krep yığını
  const px = 520; ell(px, y - 6, 90, 18, '#ffffff', 6);
  for (let i = 0; i < plateN; i++) kcCrepeFlat(px, y - 14 - i * 9, 0.95);
  // buhar
  for (let i = 0; i < 2; i++) withAlpha(0.35, () => { X.beginPath(); const sx = px - 14 + i * 28; X.moveTo(sx, y - 70); X.quadraticCurveTo(sx + 14 * Math.sin(t * 2.5 + i), y - 110, sx, y - 150); X.strokeStyle = '#fff'; X.lineWidth = 6; X.stroke(); });
}
// düz krep (perspektifli disk), flip = dönme açısı
function kcCrepe(x, y, s = 1, flip = 0, rot = 0) {
  const c = Math.cos(flip), ry = Math.max(4, Math.abs(c) * 64 * s), rx = 74 * s;
  X.save(); X.translate(x, y); X.rotate(rot);
  X.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, w = 1 + 0.04 * Math.sin(a * 5 + 1); i ? X.lineTo(Math.cos(a) * rx * w, Math.sin(a) * ry * w) : X.moveTo(Math.cos(a) * rx * w, Math.sin(a) * ry * w); }
  X.closePath(); sty(c >= 0 ? lgrad(0, -ry, 0, ry, ['#ffe9a8', '#f5c35c']) : lgrad(0, -ry, 0, ry, ['#f0b860', '#d8913a']), 6); X.fill(); X.stroke();
  if (ry > 14) { X.save(); X.clip(); for (let i = 0; i < 7; i++) withAlpha(0.45, () => ell(Math.cos(i * 2.1) * rx * 0.55, Math.sin(i * 1.7) * ry * 0.5, 9 * s, 6 * s * Math.abs(c), '#b8692a', 0)); X.restore(); }
  X.restore();
}
function kcCrepeFlat(x, y, s = 1) { X.save(); X.translate(x, y); X.beginPath(); X.ellipse(0, 0, 74 * s, 13 * s, 0, 0, TAU); sty(lgrad(0, -13, 0, 13, ['#ffe9a8', '#e8a84c']), 5); X.fill(); X.stroke(); X.restore(); }
// bir şeyin üstüne sarkan krep (kafa, lamba, tencere): w genişlik, h sarkma
function kcDrape(x, y, w = 150, h = 50, t = 0) {
  X.save(); X.translate(x, y); X.beginPath(); X.moveTo(-w / 2, h * 0.6);
  X.quadraticCurveTo(-w / 2 - 6, -h * 0.5, 0, -h * 0.55); X.quadraticCurveTo(w / 2 + 6, -h * 0.5, w / 2, h * 0.6);
  for (let i = 4; i >= 0; i--) { const xx = -w / 2 + i * w / 4; X.quadraticCurveTo(xx + w / 8, h * (0.9 + 0.15 * Math.sin(i * 2 + t * 4)), xx, h * 0.6); }
  X.closePath(); sty(lgrad(0, -h, 0, h, ['#ffe9a8', '#f0b450']), 6); X.fill(); X.stroke();
  for (let i = 0; i < 5; i++) withAlpha(0.4, () => ell(-w * 0.3 + i * w * 0.15, Math.sin(i * 2.3) * h * 0.25, 7, 5, '#b8692a', 0));
  X.restore();
}
// krep "hayalet" (Mırmır'ın üstüne düşen): gözler bakış yönüne kayar
function kcGhost(x, gy, t, look = 0) {
  const w = 132, h = 150; X.save(); X.translate(x, gy);
  X.beginPath(); X.moveTo(-w / 2, 0); X.quadraticCurveTo(-w / 2 - 8, -h, 0, -h - 6); X.quadraticCurveTo(w / 2 + 8, -h, w / 2, 0);
  for (let i = 5; i >= 0; i--) { const xx = -w / 2 + i * w / 5; X.quadraticCurveTo(xx + w / 10, 16 + 6 * Math.sin(t * 6 + i), xx, 0); }
  X.closePath(); sty(lgrad(0, -h, 0, 10, ['#ffe9a8', '#f0b450']), 6); X.fill(); X.stroke();
  for (let i = 0; i < 6; i++) withAlpha(0.4, () => ell(-40 + i * 16, -40 - Math.sin(i * 2.7) * 40, 7, 5, '#b8692a', 0));
  for (const ex of [-26, 26]) { ell(ex + look * 8, -92, 13, 16, '#1B1B1F', 0); circ(ex + look * 8 + 4, -97, 4, '#fff', 0); }
  // kulak uçları
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(sg * 30, -h + 6); X.lineTo(sg * 48, -h - 26); X.lineTo(sg * 56, -h + 18); sty('#f5c35c', 5); X.fill(); X.stroke(); }
  X.restore();
}
// tava: el (x,y), sap yukarı/aşağı açı, tava merkezi sapın ucunda
function kcPan(x, y, dir = 1, tilt = 0) {
  X.save(); X.translate(x, y); X.scale(dir, 1); X.rotate(tilt);
  line(0, 0, 78, -6, OL, 16); line(0, 0, 78, -6, '#3a3a48', 9);
  X.beginPath(); X.ellipse(150, -8, 82, 24, 0, 0, TAU); sty(lgrad(0, -30, 0, 16, ['#5a5f6e', '#22242c']), 7); X.fill(); X.stroke();
  ell(150, -12, 66, 15, '#2c2f38', 0);
  X.restore();
  return [x + 150 * dir * Math.cos(tilt), y - 18 + 150 * Math.sin(tilt) * dir];
}
// kafaya ters geçirilmiş tencere / tava kask
function kcPot(x, y, s = 1, col = '#c9ced8') {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-92, 0); X.lineTo(-80, -86); X.quadraticCurveTo(0, -104, 80, -86); X.lineTo(92, 0); X.closePath(); sty(lgrad(-92, 0, 92, 0, [col, '#ffffff', '#8c99a6']), 7); X.fill(); X.stroke();
  rr(-104, -10, 208, 22, 10, '#a8b2bc', 6); rr(-16, -120, 32, 26, 8, '#3a3a48', 5);
  withAlpha(0.6, () => ell(-46, -56, 10, 26, '#fff', 0, 0.3));
  X.restore();
}
// Bıdık'ın krep makinesi: gövde, kadran, büyük kırmızı düğme, yaylı top, tekerlek
function kcMachine(x, gy, t, o = {}) {
  const sh = o.shake ? Math.sin(t * 70) * 7 * o.shake : 0, rec = o.recoil || 0;
  X.save(); X.translate(x + sh, gy);
  ell(0, 6, 170, 22, 'rgba(60,30,10,.25)', 0);
  for (const wx of [-100, 100]) { circ(wx, -34, 36, '#3a3a48', 7); circ(wx, -34, 14, '#ffd23f', 4); }
  rr(-150, -300, 300, 250, 34, lgrad(-150, 0, 150, 0, ['#c7a4ff', '#9a6ae8', '#7a4ad0']), 8);
  // pencere: içinde krep yığını
  rr(-110, -250, 120, 120, 20, '#fff6e0', 6); X.save(); X.beginPath(); X.roundRect(-110, -250, 120, 120, 20); X.clip(); for (let i = 0; i < (o.left ?? 10); i++) { ell(-50, -140 - i * 10, 52, 9, i % 2 ? '#f5c35c' : '#ffe39a', 3); } X.restore();
  // kadran
  circ(70, -210, 42, '#fff', 6); for (let i = 0; i < 5; i++) { const a = Math.PI * (1 + i / 4); line(70 + Math.cos(a) * 30, -210 + Math.sin(a) * 30, 70 + Math.cos(a) * 38, -210 + Math.sin(a) * 38, OL, 4); }
  const na = Math.PI * (1.1 + 0.8 * (o.gauge || 0)) + (o.shake ? Math.sin(t * 40) * 0.15 : 0); line(70, -210, 70 + Math.cos(na) * 32, -210 + Math.sin(na) * 32, '#e8203a', 6); circ(70, -210, 7, OL, 0);
  // düğme
  rr(30, -140, 80, 40, 12, '#5a3a9a', 6); circ(70, -132 + (o.press ? 8 : 0), 24, lgrad(0, -150, 0, -110, ['#ff7a7a', '#e8203a']), 6);
  // yaylı top (yukarı doğru)
  X.save(); X.translate(-40, -300); X.rotate(-0.22);
  for (let i = 0; i < 4; i++) { X.beginPath(); X.ellipse(0, -20 - i * 22 + rec * 20, 46, 10, 0, 0, TAU); sty(null, 7, '#8c99a6'); X.stroke(); }
  X.beginPath(); X.moveTo(-60, -120 + rec * 30); X.lineTo(60, -120 + rec * 30); X.lineTo(90, -230 + rec * 30); X.lineTo(-90, -230 + rec * 30); X.closePath(); sty(lgrad(-90, 0, 90, 0, ['#ffd23f', '#ff9a1c']), 8); X.fill(); X.stroke();
  ell(0, -230 + rec * 30, 90, 20, '#3a2a1a', 7);
  X.restore();
  // ampul + ışıklar
  for (let i = 0; i < 3; i++) circ(-100 + i * 34, -280, 10, (Math.floor(t * 6) + i) % 3 === 0 ? '#7dff7a' : '#2a7a3a', 4);
  X.restore();
}
// makinenin ağız noktası (dünya)
function kcMuzzle(x, gy) { return [x - 90, gy - 524]; }
// zemin: karakterlerin altında çizgili yuvarlak halı
function kcFloorBack(t) {
  X.save(); X.translate(760, 1512); X.beginPath(); X.ellipse(0, 0, 430, 46, 0, 0, TAU); sty('#ff8a8a', 7); X.fill(); X.stroke();
  for (const [r, c] of [[0.8, "#ffd23f"], [0.6, "#5fd6c4"], [0.4, "#ffb0c8"]]) ell(0, 0, 430 * r, 46 * r, c, 0);
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; line(Math.cos(a) * 430, Math.sin(a) * 46, Math.cos(a) * 456, Math.sin(a) * 52, '#e8603a', 5); }
  X.restore();
}
// ön plan: yumurta sepeti, un çuvalı + dökülmüş un, yağmurdan sonra yerdeki krepler
function kcFloorFront(t, rained) {
  // un çuvalı (sağ ön)
  X.save(); X.translate(1330, 1830); ell(0, 8, 120, 20, 'rgba(60,30,10,.2)', 0); poly([-80, 0, 80, 0, 70, -170, 46, -200, -46, -200, -70, -170], lgrad(-80, 0, 80, 0, ['#fffaf0', '#eadfca']), 7); rr(-56, -130, 112, 70, 14, '#ffcf6a', 5); X.font = 'bold 40px PoppinsB, sans-serif'; X.textAlign = 'center'; X.fillStyle = '#8a4a1a'; X.fillText('UN', 0, -80); X.restore();
  withAlpha(0.85, () => { ell(1200, 1840, 110, 18, '#fffaf0', 0); ell(1150, 1848, 50, 10, '#ffffff', 0); });
  // yumurta sepeti (sol ön)
  X.save(); X.translate(330, 1840); ell(0, 8, 130, 20, 'rgba(60,30,10,.2)', 0);
  for (const [ex, ey] of [[-50, -92], [0, -104], [48, -94], [-24, -112], [26, -118]]) { X.beginPath(); X.ellipse(ex, ey, 30, 38, 0, 0, TAU); sty(lgrad(0, ey - 38, 0, ey + 38, ['#fffaf0', '#f2dcc0']), 5); X.fill(); X.stroke(); }
  X.beginPath(); X.moveTo(-110, -80); X.lineTo(110, -80); X.lineTo(90, 0); X.lineTo(-90, 0); X.closePath(); sty(lgrad(0, -80, 0, 0, ['#d89a5a', '#a8682a']), 7); X.fill(); X.stroke();
  for (let i = -3; i <= 3; i++) line(i * 28, -78, i * 24, -2, 'rgba(90,50,20,.45)', 4); line(-100, -40, 100, -40, 'rgba(90,50,20,.45)', 4);
  X.beginPath(); X.moveTo(-96, -80); X.quadraticCurveTo(0, -230, 96, -80); sty(null, 9, '#a8682a'); X.stroke(); X.restore();
  // yağmurdan sonra yere düşmüş krepler
  if (rained) for (const [x, y, d] of [[520, 1700, 20.2], [980, 1730, 20.45], [1700, 1690, 20.3], [180, 1690, 20.6], [1450, 1760, 20.75]]) { if (t < d) continue; const k = E.back(seg(t, d, d + 0.2)); X.save(); X.translate(x, y); X.scale(k, k); kcCrepeFlat(0, 0, 1.05); X.restore(); }
}
