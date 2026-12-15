'use strict';
// ---------------------------------------------------------------------------
// farm.js — sunny farm for "Giant Carrot" (episode 15).
//   Same set look as heatwave.js (the standing reference): saturated sky and hills, a big red barn, a wooden
//   fence as the lower band, dense colourful props at several heights (sunflowers, hay, coop, scarecrow, silo,
//   windmill, bunting on the barn) and a rich floor (grass + soil rows in perspective).
//   2.5D: far hills on parallax planes, soil rows converge toward the camera. No blurred foreground plane.
// Lane 1600; fence base FM.wallBase. Carrot patch, pond and props are placed by the episode.
// ---------------------------------------------------------------------------
const FM = { lane: 1600, wallBase: 1450, left: -900, right: 3600, soil: '#8a4a22', carrot: '#ff7a1a' };
function fmPar(cam, p, rx, ry, fn) { X.save(); X.translate((cam.x - rx) * (1 - p), (cam.y - ry) * (1 - p) * 0.6); fn(); X.restore(); }

// ------------------------------- back plane ----------------------------------
function fmBack(t, cam) {
  const L = FM.left - 1500, WD = FM.right - FM.left + 3000, WB = FM.wallBase;
  X.fillStyle = lgrad(0, -1000, 0, 1300, ['#1a7ae8', '#3aa8ff', '#8ad8ff', '#c8f0ff']); X.fillRect(L, -1700, WD, 3200);
  // sun + clouds + far hills (parallax 0.25)
  fmPar(cam, 0.25, 1300, 1100, () => {
    const sx = 2100, sy = 150; const g = X.createRadialGradient(sx, sy, 10, sx, sy, 320); g.addColorStop(0, 'rgba(255,250,200,.95)'); g.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = g; X.fillRect(sx - 340, sy - 340, 680, 680);
    circ(sx, sy, 90, lgrad(0, sy - 90, 0, sy + 90, ['#fff7a0', '#ffd23a']), 6);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.3; line(sx + Math.cos(a) * 112, sy + Math.sin(a) * 112, sx + Math.cos(a) * 148, sy + Math.sin(a) * 148, '#ffd23a', 10); }
    for (let i = 0; i < 6; i++) { const cx = -900 + i * 850 + ((t * 15) % 850), cy = 120 + (i % 3) * 140; for (const [dx, r] of [[-70, 56], [0, 80], [72, 60], [140, 40]]) circ(cx + dx, cy, r, '#ffffff', 0); }
    X.beginPath(); X.moveTo(-1600, 1100); for (let x = -1600; x <= 4800; x += 80) X.lineTo(x, 780 - 120 * Math.sin(x * 0.0021) - 60 * Math.sin(x * 0.0057)); X.lineTo(4800, 1500); X.lineTo(-1600, 1500); X.closePath(); sty('#5ac85a', 6); X.fill(); X.stroke();
    // windmill on the far hill
    X.save(); X.translate(500, 720); poly([-40, 0, 40, 0, 22, -230, -22, -230], '#fff4e0', 5); poly([-30, -230, 30, -230, 0, -270], '#ff4a5a', 5); X.translate(0, -230); X.rotate(t * 0.8); for (let i = 0; i < 4; i++) { X.save(); X.rotate(i * Math.PI / 2); rr(-12, -150, 24, 140, 4, '#fff8f0', 4); X.restore(); } circ(0, 0, 12, '#ffd23a', 4); X.restore();
    // trees on the far hill
    for (const [x, y, s] of [[-300, 860, 1], [1250, 800, 0.8], [1380, 820, 1.1], [2900, 840, 0.9], [3400, 800, 1]]) { X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, -70, '#8a4a22', 14); circ(0, -110, 70, '#2aa84a', 5); circ(-40, -80, 46, '#3fbc58', 0); X.restore(); }
  });
  // near hills (parallax 0.5) with crop stripes
  fmPar(cam, 0.5, 1300, 1100, () => {
    X.beginPath(); X.moveTo(-1600, 1200); for (let x = -1600; x <= 4800; x += 80) X.lineTo(x, 1050 - 80 * Math.sin(x * 0.0017 + 1)); X.lineTo(4800, 1500); X.lineTo(-1600, 1500); X.closePath(); X.save(); X.clip();
    X.fillStyle = '#2aa84a'; X.fillRect(-1600, 900, 6400, 700); for (let i = 0; i < 14; i++) { X.fillStyle = i % 2 ? '#ffd23a' : '#7ad84a'; X.beginPath(); X.moveTo(-1600 + i * 480, 1500); X.lineTo(-1400 + i * 480, 900); X.lineTo(-1200 + i * 480, 900); X.lineTo(-1360 + i * 480, 1500); X.fill(); } X.restore();
    X.beginPath(); for (let x = -1600; x <= 4800; x += 80) X.lineTo(x, 1050 - 80 * Math.sin(x * 0.0017 + 1)); X.strokeStyle = OL; X.lineWidth = 6; X.stroke();
  });
  fmBarn(t, 120, WB); fmSilo(-420, WB); fmCoop(t, 3020, WB); fmScarecrow(t, 2560, WB - 20);
  // wooden fence (the lower band) with sunflowers and hay along it
  const FT = 1270; for (const yy of [FT + 40, FT + 110]) { rr(L, yy, WD, 30, 6, '#d8a060', 5); }
  for (let x = L + 40; x < FM.right + 1500; x += 170) { if (x > -60 && x < 620) continue; rr(x - 16, FT, 32, WB - FT, 6, '#c8884a', 5); poly([x - 16, FT, x, FT - 22, x + 16, FT], '#c8884a', 5); }
  for (const [x, h, s] of [[760, 330, 1], [880, 380, 0.9], [1960, 340, 1.05], [2080, 300, 0.9], [3320, 350, 1]]) fmSunflower(t, x, WB - 10, h, s);
  fmHay(1580, WB + 6, 0.9); fmHay(1760, WB + 6, 0.9); fmHay(1670, WB - 120, 0.9);
  for (const [x, c] of [[2260, '#ff4a5a'], [2330, '#4ad8ff']]) { X.save(); X.translate(x, WB); rr(-34, -80, 68, 80, 10, c, 5); rr(-40, -92, 80, 18, 6, '#9a9aa8', 4); X.restore(); }
  line(L, WB, L + WD, WB, OL, 5);
}
function fmBarn(t, x, y) {
  X.save(); X.translate(x, y);
  poly([-360, 0, 360, 0, 360, -420, 0, -640, -360, -420], '#d8302a', 8);
  for (let xx = -330; xx < 360; xx += 60) line(xx, -8, xx, xx < 0 ? -420 - (xx + 360) * 0.6 : -420 - (360 - xx) * 0.6 + 0, 'rgba(120,10,10,.35)', 4);
  poly([-400, -400, 0, -680, 400, -400, 380, -380, 0, -640, -380, -380], '#fff4e6', 6);
  rr(-150, -330, 300, 330, 6, '#a81e1a', 7); for (const sd of [-1, 1]) { line(sd * 150, -330, 0, 0, '#fff4e6', 12); } line(-150, 0, 150, -330, '#fff4e6', 12); line(150, 0, -150, -330, '#fff4e6', 12); rr(-150, -330, 300, 330, 6, null, 7, '#fff4e6'); rr(-150, -330, 300, 330, 6, null, 3);
  rr(-80, -520, 160, 110, 6, '#3a1a10', 6); line(-80, -465, 80, -465, '#fff4e6', 8); line(0, -520, 0, -410, '#fff4e6', 8); rr(-80, -520, 160, 110, 6, null, 6);
  for (let i = 0; i < 9; i++) { const u = i / 8, px = lerp(-360, 360, u), py = -420 - (1 - Math.abs(u - 0.5) * 2) * 220 + 20; X.save(); X.translate(px, py); X.rotate(Math.sin(t * 2 + i) * 0.08); poly([-22, 0, 22, 0, 0, 46], ['#ffd23a', '#4ad8ff', '#7dff7a', '#ff8af0', '#ffffff'][i % 5], 4); X.restore(); }
  // weather vane
  line(0, -680, 0, -760, OL, 6); X.save(); X.translate(0, -760); X.rotate(Math.sin(t * 0.7) * 0.3); poly([-50, 0, 40, -8, 50, 0, 40, 8], '#2a2a3a', 3); circ(0, -6, 12, '#ffd23a', 3); X.restore();
  X.restore();
}
function fmSilo(x, y) { X.save(); X.translate(x, y); rr(-110, -620, 220, 620, 10, '#c8d8e8', 7); for (let yy = -580; yy < 0; yy += 70) line(-104, yy, 104, yy, 'rgba(60,80,110,.35)', 4); X.beginPath(); X.arc(0, -620, 110, Math.PI, 0); X.closePath(); sty('#4a8aff', 7); X.fill(); X.stroke(); X.restore(); }
function fmCoop(t, x, y) { X.save(); X.translate(x, y); rr(-170, -250, 340, 250, 8, '#ffd23a', 7); poly([-200, -240, 0, -360, 200, -240], '#4a8aff', 7); rr(-50, -150, 100, 150, 30, '#3a1a10', 6); line(-60, 0, -60, 40, OL, 6);
  for (let i = 0; i < 4; i++) rr(-160, -230 + i * 50, 30, 30, 4, '#ff9a3a', 4); circ(110, -170, 34, '#8ad8ff', 6); X.restore(); }
function fmScarecrow(t, x, y) { X.save(); X.translate(x, y); line(0, 0, 0, -420, '#8a4a22', 16); line(-150, -300, 150, -300, '#8a4a22', 14); X.rotate(Math.sin(t * 1.2) * 0.02);
  poly([-90, -320, 90, -320, 70, -150, -70, -150], '#4a8aff', 6); for (const sd of [-1, 1]) poly([sd * 90, -320, sd * 170, -300, sd * 160, -270, sd * 80, -280], '#4a8aff', 5); for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) line(sd * 165, -290, sd * (185 + i * 6), -310 + i * 16, '#ffd23a', 5);
  circ(0, -380, 60, '#ffe6a0', 6); circ(-20, -390, 8, OL, 0); circ(20, -390, 8, OL, 0); X.beginPath(); X.arc(0, -370, 22, 0.2, Math.PI - 0.2); sty(null, 5); X.stroke();
  poly([-90, -420, 90, -420, 50, -440, 30, -500, -30, -500, -50, -440], '#c8783a', 6); rr(-40, -450, 80, 16, 4, '#ff4a5a', 3); X.restore(); }
function fmSunflower(t, x, y, h, s) { X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, -h, '#2a9a3a', 10); ell(-30, -h * 0.4, 34, 14, '#3fbc58', 4, -0.4); ell(30, -h * 0.6, 34, 14, '#3fbc58', 4, 0.4);
  X.translate(0, -h); X.rotate(Math.sin(t * 1.5 + x) * 0.08); for (let i = 0; i < 14; i++) { X.save(); X.rotate(i * TAU / 14); ell(0, -50, 16, 30, '#ffd23a', 4); X.restore(); } circ(0, 0, 32, '#8a4a22', 5); for (let i = 0; i < 6; i++) circ(Math.cos(i) * 14, Math.sin(i * 2) * 14, 4, '#5a2a10', 0); X.restore(); }
function fmHay(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-100, -130, 200, 130, 22, '#ffd24a', 7); for (let i = -3; i <= 3; i++) line(i * 26, -120, i * 26 + 8, -10, '#d8a020', 4); line(-100, -80, 100, -80, '#c8302a', 6); line(-100, -40, 100, -40, '#c8302a', 6); X.restore(); }

// ------------------------------- floor ----------------------------------------
function fmFloor(cam) {
  const y0 = FM.wallBase, y1 = 2700, k = 0.5;
  X.fillStyle = lgrad(0, y0, 0, 1900, ['#5ac83a', '#48b02e']); X.fillRect(FM.left - 1500, y0, FM.right - FM.left + 3000, 1400);
  for (let i = 0; i < 260; i++) { const gx = FM.left - 1400 + (i * 97) % (FM.right - FM.left + 2800), gy = y0 + 20 + (i * 53) % 420; line(gx, gy, gx - 6, gy - 16, '#3a9a28', 4); line(gx + 8, gy, gx + 12, gy - 14, '#7ad84a', 4); }
  for (const [x, c] of [[300, '#ffffff'], [2150, '#ffd23a'], [2700, '#ff8af0'], [-200, '#ffd23a'], [3200, '#ffffff']]) for (let i = 0; i < 5; i++) { const fx = x + i * 46, fy = 1700 + (i % 2) * 40; circ(fx, fy, 9, c, 3); circ(fx, fy, 4, '#ffb020', 0); }
  // perspective: ground at depth y slides with the camera like the floor plane
  const PX = (x, y) => x + (x - cam.x) * 0.5 * (y - y0) / (y1 - y0);
  // a winding dirt path with stepping stones in front of the action
  const pa = 1690, pb = 1800; X.beginPath(); for (let x = FM.left - 800; x <= FM.right + 800; x += 80) X.lineTo(PX(x, pa), pa + 14 * Math.sin(x * 0.004)); for (let x = FM.right + 800; x >= FM.left - 800; x -= 80) X.lineTo(PX(x, pb), pb + 14 * Math.sin(x * 0.004 + 1)); X.closePath(); sty('#d8a860', 6); X.fill(); X.stroke();
  for (let x = FM.left - 760, i = 0; x <= FM.right + 760; x += 150, i++) { const y = 1745 + 10 * Math.sin(x * 0.004) + (i % 2 ? 14 : -12); ell(PX(x, y), y, 44 + 8 * hash(i), 20, i % 3 ? '#b8b0a8' : '#d0c8c0', 4); ell(PX(x, y) - 12, y - 6, 14, 5, 'rgba(255,255,255,.45)', 0); }
  // flower clumps, mushrooms, pebbles and clover at several depths
  const FC = ['#ff4a6a', '#ffd23a', '#ffffff', '#c86aff', '#ff8a2a', '#4ad0ff'];
  for (let x = FM.left - 700, i = 0; x <= FM.right + 700; x += 230, i++) {
    const y = i % 2 ? 1660 : 1850, cx = PX(x + 60 * hash(i * 7), y), col = FC[i % FC.length];
    if (i % 5 === 2) { line(cx, y, cx, y - 34, '#fff4e0', 12); X.beginPath(); X.arc(cx, y - 34, 34, Math.PI, 0); X.closePath(); sty('#e8302a', 5); X.fill(); X.stroke(); circ(cx - 12, y - 48, 6, '#fff', 0); circ(cx + 10, y - 44, 5, '#fff', 0); continue; }
    for (let j = 0; j < 4; j++) { const fx = cx + (j - 1.5) * 26, fy = y - 18 - (j % 2) * 16; line(fx, y, fx, fy, '#2a9a3a', 4); for (let q = 0; q < 5; q++) { const an = q / 5 * TAU; circ(fx + Math.cos(an) * 9, fy + Math.sin(an) * 9, 7, col, 2); } circ(fx, fy, 6, '#ffb020', 2); }
    ell(cx + 70, y + 6, 26, 9, '#3a9a28', 0); ell(cx + 90, y + 2, 22, 8, '#6ad84a', 0);
  }
  for (let i = 0; i < 40; i++) { const x = FM.left - 700 + i * 117, y = 1630 + (i * 71) % 300; circ(PX(x, y), y, 5 + (i % 3) * 2, i % 2 ? '#a8a098' : '#c8c0b0', 2); }
  line(FM.left - 1500, y0, FM.right + 1500, y0, OL, 5);
}
// a loose straw bed on the ground, and the straw mound drawn over a character sitting in it
function fmStrawBed(x, y) { ell(x, y, 170, 40, '#ffd24a', 6); for (let i = 0; i < 14; i++) line(x - 150 + i * 22, y - 6 + (i % 3) * 8, x - 130 + i * 22, y - 20 + (i % 2) * 6, '#d8a020', 4); }
function fmStraw(x, y, t, k = 1) {
  if (k <= 0) return; withAlpha(k, () => { X.beginPath(); X.moveTo(x - 160, y); for (let i = 0; i <= 12; i++) { const u = i / 12; X.lineTo(x - 160 + 320 * u, y - 40 - 26 * Math.sin(u * Math.PI) - 12 * (i % 2)); } X.lineTo(x + 160, y); X.closePath(); sty('#ffd24a', 6); X.fill(); X.stroke();
    for (let i = 0; i < 12; i++) { const sx = x - 140 + i * 25, a = Math.sin(t * 2 + i) * 0.1; line(sx, y - 10, sx + 14 + 20 * a, y - 60 - 10 * (i % 3), '#d8a020', 4); } });
}
// the carrot patch: soil rows in perspective between x0 and x1
function fmPatch(x0, x1, cam, wet = 0, wx = 0) {
  const ya = FM.lane - 60, yb = FM.lane + 70, k = 0.5 * (yb - FM.wallBase) / (2700 - FM.wallBase), ka = 0.5 * (ya - FM.wallBase) / (2700 - FM.wallBase);
  const P = (x, y, kk) => x + (x - cam.x) * kk;
  poly([P(x0, ya, ka), ya, P(x1, ya, ka), ya, P(x1, yb, k), yb, P(x0, yb, k), yb], FM.soil, 6);
  for (let r = 0; r < 3; r++) { const y = lerp(ya, yb, (r + 0.5) / 3), kk = lerp(ka, k, (r + 0.5) / 3); X.beginPath(); X.moveTo(P(x0 + 20, y, kk), y); X.lineTo(P(x1 - 20, y, kk), y); X.strokeStyle = 'rgba(60,25,8,.5)'; X.lineWidth = 10; X.stroke(); X.strokeStyle = 'rgba(200,120,70,.35)'; X.lineWidth = 4; X.beginPath(); X.moveTo(P(x0 + 20, y - 8, kk), y - 8); X.lineTo(P(x1 - 20, y - 8, kk), y - 8); X.stroke(); }
  if (wet > 0) withAlpha(wet, () => ell(wx, FM.lane + 4, 190, 46, 'rgba(70,30,10,.85)', 0));
}

// ------------------------------- carrots ----------------------------------------
function fmLeaves(x, y, s = 1, t = 0, wig = 0) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = -2; i <= 2; i++) { X.save(); X.rotate(i * 0.32 + Math.sin(t * 3 + i) * 0.04 + wig * Math.sin(t * 40 + i) * 0.12); ell(0, -46, 13, 46, i % 2 ? '#2aa84a' : '#3fcc58', 4); line(0, -10, 0, -80, '#1a8a3a', 3); X.restore(); } X.restore(); }
// carrot: (x, y) = top centre (where the leaves start); len, rot (0 = point down); s scale; bite (0..1)
function fmCarrot(x, y, len = 90, rot = 0, s = 1, t = 0, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (!o.noLeaves) fmLeaves(0, 4, len / 110, t, o.wig || 0);
  const w = len * 0.3; X.beginPath(); X.moveTo(-w, 0); X.quadraticCurveTo(-w * 0.9, len * 0.6, 0, len); X.quadraticCurveTo(w * 0.9, len * 0.6, w, 0); X.quadraticCurveTo(0, -w * 0.25, -w, 0); X.closePath(); sty(lgrad(-w, 0, w, 0, ['#ff9a3a', FM.carrot, '#e85a0a']), Math.max(4, len * 0.04)); X.fill(); X.stroke();
  for (let i = 1; i < 5; i++) { const yy = len * i / 5.5, ww = w * (1 - yy / len) * 0.7; line(-ww, yy, -ww * 0.3, yy + len * 0.02, 'rgba(160,60,0,.45)', Math.max(2, len * 0.015)); }
  ell(-w * 0.45, len * 0.2, w * 0.18, len * 0.16, 'rgba(255,255,255,.4)', 0, 0.1);
  if (o.bite > 0) { X.save(); X.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 3; i++) circ(w * 0.9, len * (0.35 + i * 0.09), len * 0.08 * o.bite, '#000', 0); X.restore(); for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(w * 0.9, len * (0.35 + i * 0.09), len * 0.08 * o.bite, Math.PI * 0.5, Math.PI * 1.5); sty(null, 4); X.stroke(); } }
  if (o.mud) withAlpha(o.mud, () => { X.beginPath(); X.moveTo(-w * 0.75, len * 0.45); X.quadraticCurveTo(0, len * 0.4, w * 0.75, len * 0.45); X.lineTo(0, len); X.closePath(); sty('#6a3a1a', 4); X.fill(); X.stroke(); });
  X.restore();
}
function fmBasket(x, y, n = 0, s = 1, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = 0; i < Math.min(n, 9); i++) { const cx = -60 + (i % 5) * 30, cy = -96 - Math.floor(i / 5) * 18; fmCarrot(cx, cy, 60, Math.PI - 0.3 + 0.15 * i, 1, t, { noLeaves: false }); }
  poly([-90, -90, 90, -90, 70, 0, -70, 0], '#c8883a', 6); for (let i = -3; i <= 3; i++) line(i * 24, -86, i * 19, -4, '#9a5a22', 4); for (const yy of [-60, -30]) line(-84 + 4, yy, 84 - 4, yy, '#9a5a22', 4);
  rr(-96, -100, 192, 20, 8, '#d8984a', 5); X.beginPath(); X.arc(0, -96, 90, Math.PI * 1.08, Math.PI * 1.92); X.strokeStyle = OL; X.lineWidth = 14; X.stroke(); X.strokeStyle = '#d8984a'; X.lineWidth = 7; X.stroke();
  X.restore();
}
// dirt burst when a carrot pops out
function fmDirt(x, y, t0, t, n = 10, sz = 1) {
  const a = t - t0; if (a < 0 || a > 0.8) return;
  for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (hash(i * 5 + t0) - 0.5) * 2.2, v = (420 + 380 * hash(i + t0)) * sz; withAlpha(1 - a / 0.8, () => circ(x + Math.cos(ang) * v * a, y + Math.sin(ang) * v * a + 1400 * a * a, (8 + 10 * hash(i * 3)) * sz, i % 3 ? '#8a4a22' : '#6a3414', 3)); }
}

// ------------------------------- mud pond, mud on faces -----------------------------
function fmPond(x, w, cam, t, splash = 0) {
  const yc = FM.lane + 10, k = 0.5 * (yc - FM.wallBase) / (2700 - FM.wallBase), cx = x + (x - cam.x) * k * 0.5;
  ell(cx, yc, w / 2 + 14, 74, '#5a3010', 6); ell(cx, yc, w / 2, 62, lgrad(0, yc - 62, 0, yc + 62, ['#8a5426', '#6a3a16']), 0);
  for (let i = 0; i < 4; i++) { const p = (t * 0.5 + i / 4) % 1; withAlpha(0.5 * (1 - p), () => ell(cx - w * 0.3 + i * w * 0.18, yc - 10 + i * 8, 20 + 40 * p, 6 + 10 * p, null, 3, 0, '#b07a44')); }
  ell(cx - w * 0.25, yc - 30, w * 0.12, 8, 'rgba(255,255,255,.3)', 0);
}
function fmSplash(x, y, t0, t, s = 1) {
  const a = t - t0; if (a < 0 || a > 1.0) return;
  for (let i = 0; i < 16; i++) { const ang = -Math.PI / 2 + (i / 15 - 0.5) * 2.6, v = (500 + 500 * hash(i * 9)) * s; withAlpha(1 - a, () => circ(x + Math.cos(ang) * v * a, y + Math.sin(ang) * v * a + 1600 * a * a, (12 + 12 * hash(i)) * s, i % 2 ? '#7a4418' : '#9a5a26', 3)); }
}
// mud splats on a character (character-local coordinates, body centre 0,0)
function fmMudFace(R, k, t, full = false) {
  if (k <= 0) return;
  withAlpha(Math.min(1, k * 1.5), () => {
    if (full) { X.beginPath(); for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; X.lineTo(Math.cos(a) * R * 1.03, Math.sin(a) * R * 1.03 * 0.2 + R * 0.25); } for (let i = 16; i >= 0; i--) { const u = i / 16; X.lineTo(lerp(R * 1.03, -R * 1.03, 1 - u) * 0.98, R * (0.95 - 0.05 * Math.sin(u * 9 + t))); } X.closePath(); sty('#7a4418', 5); X.fill(); X.stroke(); }
    for (const [x, y, r] of [[-0.45, -0.2, 0.2], [0.35, -0.48, 0.16], [0.55, 0.25, 0.22], [-0.2, 0.55, 0.18], [-0.7, 0.35, 0.14], [0.05, -0.75, 0.12]]) ell(x * R, y * R, r * R, r * R * 0.8, '#7a4418', 4);
    for (const [x, y] of [[-0.45, -0.05], [0.55, 0.42]]) { const p = (t * 0.8 + x) % 1; line(x * R, y * R, x * R, y * R + R * 0.2 * p, '#7a4418', 7); }
  });
}

// ------------------------------- tractor --------------------------------------
// (x, y) = ground under the middle; faces right; o: wheel (angle), shake, lever (0..1), nose (dive angle)
const TRAC = { seatX: -40, seatY: -250, hitchX: -190, hitchY: -110 };
function fmTractor(x, y, o = {}, t = 0) {
  const sh = o.shake || 0, jx = Math.sin(t * 70) * sh, jy = Math.cos(t * 53) * sh * 0.6;
  X.save(); X.translate(x + jx, y + jy); X.rotate(o.nose || 0);
  // body
  rr(-150, -230, 170, 130, 16, '#2ab84a', 7); rr(20, -190, 190, 100, 18, '#2ab84a', 7); rr(200, -180, 26, 80, 8, '#c8c8d8', 5); for (let i = 0; i < 4; i++) line(40 + i * 36, -176, 40 + i * 36, -110, 'rgba(0,60,20,.45)', 6);
  line(150, -190, 150, -290, OL, 16); line(150, -190, 150, -290, '#9a9aa8', 9); // exhaust
  rr(-160, -246, 160, 26, 10, '#ffd23a', 6); line(-150, -246, -150, -330, OL, 8); line(-10, -246, -10, -330, OL, 8); rr(-170, -346, 180, 24, 10, '#ff4a5a', 6); // roof
  rr(-110, -270, 70, 24, 8, '#3a2a30', 5); // seat
  line(-10, -220, 30, -280, OL, 7); circ(30, -284, 18, null, 6); // steering wheel
  X.save(); X.translate(-30, -210); X.rotate(-0.6 + (o.lever || 0) * 1.2); line(0, 0, 0, -60, OL, 8); circ(0, -64, 12, (o.lever || 0) > 0.8 ? '#ff2a2a' : '#ffd23a', 4); X.restore();
  line(TRAC.hitchX + 30, -110, TRAC.hitchX, -110, OL, 10); circ(TRAC.hitchX, -110, 10, '#9a9aa8', 4);
  // wheels
  for (const [wx, r] of [[-80, 100], [150, 58]]) { X.save(); X.translate(wx, -r); X.rotate(o.wheel || 0); circ(0, 0, r, '#2a2a34', 7); for (let i = 0; i < 12; i++) { X.save(); X.rotate(i * TAU / 12); rr(-8, -r - 6, 16, 14, 3, '#2a2a34', 4); X.restore(); } circ(0, 0, r * 0.55, '#ffd23a', 6); for (let i = 0; i < 4; i++) { X.save(); X.rotate(i * Math.PI / 2); circ(0, -r * 0.3, 6, OL, 0); X.restore(); } X.restore(); }
  X.restore();
}
function fmTractorPts(x, y, o = {}) { const c = Math.cos(o.nose || 0), s = Math.sin(o.nose || 0), P = (px, py) => [x + px * c - py * s, y + px * s + py * c]; return { seat: P(TRAC.seatX, TRAC.seatY), hitch: P(TRAC.hitchX, TRAC.hitchY), pipe: P(150, -296) }; }
function fmRope(x0, y0, x1, y1, slack = 0) {
  X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + slack, x1, y1); X.strokeStyle = OL; X.lineWidth = 12; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#e8c888'; X.lineWidth = 6; X.stroke();
}
function fmCan(x, y, rot = 0, s = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-50, -80, 100, 80, 14, '#4ad8ff', 6); line(40, -40, 110, -100, OL, 14); line(40, -40, 110, -100, '#4ad8ff', 8); ell(112, -102, 18, 12, '#2ab8e8', 5, -0.7); X.beginPath(); X.arc(-10, -80, 38, Math.PI, 0); X.strokeStyle = OL; X.lineWidth = 12; X.stroke(); X.strokeStyle = '#2ab8e8'; X.lineWidth = 6; X.stroke(); circ(-30, -40, 12, '#ffd23a', 0); X.restore(); }
