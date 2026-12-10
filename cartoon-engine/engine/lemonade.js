'use strict';
// ---------------------------------------------------------------------------
// lemonade.js — sunny shopping street for "Lemonade Stand" (episode 13).
//   Same set look as heatwave.js (the standing reference): saturated patterned shop fronts, a tiled lower band,
//   dense colourful props at several heights, a patterned sidewalk with picnic mats, a blurred foreground.
//   2.5D: the far sky/rooftops sit on a parallax plane; the sidewalk tiles converge toward the camera.
//   Props: Pip's stand (awning, pitcher, sugar jar, salt shaker, cups, coin jar, crank juicer, bell),
//   Grim's juice machine (grows into the MEGA machine: hopper, pistons, pipes, gauge, lever, safety valve),
//   chick customers (original round birds), lemonade jets and drench.
// Street: wall base y = LM.wallBase, lane 1600.
// ---------------------------------------------------------------------------
const LM = { lane: 1600, wallBase: 1450, left: -900, right: 3600, juice: '#ffd83a', juiceDk: '#f0a818' };
function lmPar(cam, p, rx, ry, fn) { X.save(); X.translate((cam.x - rx) * (1 - p), (cam.y - ry) * (1 - p) * 0.6); fn(); X.restore(); }

// ------------------------------- back plane ----------------------------------
const LM_SHOPS = [
  { x0: -700, x1: 300, wall: '#d8344e', pat: 'dots', awn: ['#ffffff', '#ff8a3a'], sign: 'cone' },
  { x0: 300, x1: 1180, wall: '#0f7f8c', pat: 'diamond', awn: ['#ffd23a', '#ffffff'], sign: 'lemon' },
  { x0: 1180, x1: 2060, wall: '#6a34c4', pat: 'stars', awn: ['#ff5aa0', '#ffffff'], sign: 'cup' },
  { x0: 2060, x1: 2900, wall: '#e8641a', pat: 'stripes', awn: ['#2ac8d8', '#ffffff'], sign: 'flower' },
  { x0: 2900, x1: 3900, wall: '#c42a6a', pat: 'dots', awn: ['#ffd23a', '#7a3ae0'], sign: 'cone' },
];
function lmSignIcon(kind, t) {
  if (kind === 'lemon') { ell(0, 0, 56, 40, '#ffe23a', 6); ell(-14, -12, 16, 8, 'rgba(255,255,255,.6)', 0, -0.3); ell(58, -4, 10, 6, '#ffe23a', 5); ell(-6, -44, 18, 8, '#3fbc58', 5, -0.6); }
  else if (kind === 'cone') { poly([-30, -6, 30, -6, 0, 60], '#e8a24a', 6); for (const [x, c] of [[-18, '#ff8ab0'], [18, '#8fe0ff'], [0, '#fff3b0']]) circ(x, -18 - (x === 0 ? 20 : 0), 26, c, 6); circ(4, -70, 9, '#ff3a4a', 4); }
  else if (kind === 'cup') { poly([-34, -40, 34, -40, 24, 50, -24, 50], '#ffffff', 6); rr(-30, -20, 60, 30, 0, LM.juice, 0); line(10, -40, 26, -76, '#ff4a6a', 8); circ(-14, -44, 16, '#ffe23a', 4); }
  else { for (let i = 0; i < 6; i++) { X.save(); X.rotate(i * TAU / 6 + t * 0.3); ell(0, -30, 16, 26, '#ff6ab0', 5); X.restore(); } circ(0, 0, 18, '#ffd23a', 5); }
}
function lmBack(t, cam) {
  const L = LM.left - 1500, WD = LM.right - LM.left + 3000, WB = LM.wallBase, BAND = 1290;
  // sky + far rooftops on a parallax plane
  X.fillStyle = lgrad(0, -900, 0, 420, ['#1a8ae8', '#4ab8ff', '#a8e4ff']); X.fillRect(L, -1600, WD, 2100);
  lmPar(cam, 0.3, 1300, 1100, () => {
    const R = rng(5), COL = ['#ffb0c8', '#b0e0ff', '#ffe0a0', '#c8b0ff', '#b0ffd0'];
    for (let i = 0; i < 26; i++) { const bx = -1400 + i * 230 + R() * 60, bh = 160 + R() * 260; rr(bx, 300 - bh, 200, bh + 200, 6, COL[i % 5], 4); for (let k = 0; k < 3; k++) X.fillStyle = 'rgba(255,255,255,.55)', X.fillRect(bx + 30 + k * 55, 300 - bh + 30, 26, 34); }
    for (let i = 0; i < 6; i++) { const cx = -1000 + i * 900 + ((t * 18) % 900), cy = -260 + (i % 3) * 120; for (const [dx, r] of [[-60, 50], [0, 72], [64, 54]]) circ(cx + dx, cy, r, '#ffffff', 0); }
  });
  // shop fronts: saturated walls with a pattern each
  for (const s of LM_SHOPS) {
    X.save(); X.beginPath(); X.rect(s.x0, 180, s.x1 - s.x0, BAND - 180); X.clip();
    X.fillStyle = lgrad(0, 180, 0, BAND, [s.wall, s.wall]); X.fillRect(s.x0, 180, s.x1 - s.x0, BAND - 180);
    if (s.pat === 'dots') for (let r = 0; r < 12; r++) for (let x = s.x0 + (r % 2) * 45; x < s.x1; x += 90) circ(x, 220 + r * 92, 13, 'rgba(255,255,255,.16)', 0);
    else if (s.pat === 'diamond') { X.strokeStyle = 'rgba(255,255,255,.13)'; X.lineWidth = 6; for (let x = s.x0 - 1200; x < s.x1 + 1200; x += 110) { line(x, 180, x + 1100, BAND, 'rgba(255,255,255,.13)', 6); line(x + 1100, 180, x, BAND, 'rgba(255,255,255,.13)', 6); } }
    else if (s.pat === 'stars') for (let r = 0; r < 12; r++) for (let x = s.x0 + 40 + (r % 2) * 55; x < s.x1; x += 110) star(x, 220 + r * 92, 14, 'rgba(255,230,140,.22)', 0, 0, 5, 0.5);
    else for (let x = s.x0; x < s.x1; x += 80) { X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x, 180, 36, BAND - 180); }
    X.restore();
    line(s.x0, 180, s.x0, BAND, OL, 6);
    // cornice
    rr(s.x0 - 10, 150, s.x1 - s.x0 + 20, 44, 6, '#fff1d6', 6);
    for (let x = s.x0 + 20; x < s.x1 - 20; x += 60) rr(x, 194, 30, 22, 4, '#f6d8a8', 4);
    // upper floor windows with shutters + flower boxes
    const cx = (s.x0 + s.x1) / 2;
    for (const wx of [cx - 230, cx + 230]) {
      rr(wx - 70, 300, 140, 170, 8, '#bfe8ff', 6); line(wx, 300, wx, 470, OL, 5); line(wx - 70, 385, wx + 70, 385, OL, 5);
      ell(wx - 30, 335, 20, 10, 'rgba(255,255,255,.7)', 0, -0.5);
      rr(wx - 112, 296, 40, 178, 6, s.awn[0] === '#ffffff' ? '#ffd23a' : s.awn[0], 5); rr(wx + 72, 296, 40, 178, 6, s.awn[0] === '#ffffff' ? '#ffd23a' : s.awn[0], 5);
      rr(wx - 84, 470, 168, 34, 6, '#c8783a', 5);
      for (let i = 0; i < 6; i++) circ(wx - 70 + i * 28, 462 - (i % 2) * 8, 15, ['#ff4a6a', '#ffd23a', '#ff8af0', '#ffffff', '#ff6a3a', '#7affb0'][i], 4);
    }
    // sign board with a picture (no words)
    rr(cx - 150, 560, 300, 130, 18, '#fff7e0', 7); X.save(); X.translate(cx, 625); X.scale(0.85, 0.85); lmSignIcon(s.sign, t); X.restore();
    // shop window: lit shelves with colourful goods
    const wx0 = cx - 260, wx1 = cx + 260, wy0 = 860, wy1 = 1230;
    rr(wx0, wy0, wx1 - wx0, wy1 - wy0, 10, lgrad(0, wy0, 0, wy1, ['#fff4c8', '#ffd8a0']), 8);
    const R = rng(Math.round(s.x0 + 2000)), GC = ['#ff4a5a', '#ffd23a', '#4ad8ff', '#7dff7a', '#ff8af0', '#ff9a3a', '#b48aff'];
    for (const sy of [990, 1110, 1220]) { rr(wx0 + 12, sy, wx1 - wx0 - 24, 12, 3, '#c8783a', 4); for (let x = wx0 + 40; x < wx1 - 30; x += 52) { const c = GC[Math.floor(R() * 7)]; if (R() < 0.5) circ(x, sy - 28, 24, c, 4); else rr(x - 20, sy - 62, 40, 62, 8, c, 4); } }
    ell(wx0 + 90, wy0 + 50, 60, 16, 'rgba(255,255,255,.6)', 0, -0.4);
    // striped awning with scallops
    const ay = 790, ah = 80;
    X.save(); X.beginPath(); X.moveTo(wx0 - 50, ay); X.lineTo(wx1 + 50, ay); X.lineTo(wx1 + 80, ay + ah); X.lineTo(wx0 - 80, ay + ah); X.closePath(); X.clip();
    for (let x = wx0 - 100, i = 0; x < wx1 + 100; x += 52, i++) { X.fillStyle = s.awn[i % 2]; X.fillRect(x, ay, 52, ah); } X.restore();
    poly([wx0 - 50, ay, wx1 + 50, ay, wx1 + 80, ay + ah, wx0 - 80, ay + ah], null, 6);
    for (let x = wx0 - 80, i = 0; x < wx1 + 80; x += 52, i++) { X.beginPath(); X.arc(x + 26, ay + ah, 26, 0, Math.PI); sty(s.awn[i % 2], 5); X.fill(); X.stroke(); }
    // hanging flower baskets beside the window
    for (const hx of [wx0 - 70, wx1 + 70]) { line(hx, 700, hx, 760, OL, 4); X.save(); X.translate(hx, 790); ell(0, 0, 44, 30, '#c8783a', 5); for (let i = 0; i < 5; i++) circ(-32 + i * 16, -22 - (i % 2) * 10, 14, ['#ff4a6a', '#ffffff', '#ffd23a', '#ff8af0', '#ff6a3a'][i], 4); for (const d of [-30, 0, 26]) ell(d, 34, 8, 22, '#3fbc58', 4); X.restore(); }
  }
  // string lights across the street (bulbs glow softly)
  for (let x0 = -700; x0 < 3800; x0 += 880) {
    const x1 = x0 + 880, yA = 520, sag = 70; X.beginPath(); X.moveTo(x0, yA); X.quadraticCurveTo((x0 + x1) / 2, yA + sag * 2, x1, yA); X.strokeStyle = OL; X.lineWidth = 4; X.stroke();
    for (let i = 1; i < 11; i++) { const u = i / 11, px = lerp(x0, x1, u), py = yA + sag * 4 * u * (1 - u) + 14; const c = ['#ffe23a', '#ff6a8a', '#6ae0ff', '#9aff6a'][(i + Math.round(x0 / 880)) & 3]; withAlpha(0.35 + 0.2 * Math.sin(t * 3 + i), () => circ(px, py, 26, c, 0)); ell(px, py, 10, 13, c, 4); }
  }
  // lower band: blue and white tiles
  X.fillStyle = '#1a5ab8'; X.fillRect(L, BAND, WD, WB - BAND);
  for (let r = 0; r < 4; r++) for (let x = L + (r % 2) * 40; x < LM.right + 1500; x += 80) { X.fillStyle = r % 2 ? 'rgba(255,255,255,.85)' : 'rgba(120,200,255,.55)'; X.save(); X.translate(x, BAND + 20 + r * 40); X.rotate(Math.PI / 4); X.fillRect(-12, -12, 24, 24); X.restore(); }
  rr(L, BAND - 14, WD, 24, 4, '#fff1d6', 6);
  // props leaning on the band: bicycle, hydrant, flower pots, ice-cream board, palm
  lmBike(2380, WB - 6);
  X.save(); X.translate(1430, WB); rr(-34, -120, 68, 120, 14, '#ff3a3a', 6); rr(-48, -96, 96, 24, 8, '#ff3a3a', 5); ell(0, -122, 34, 18, '#ffd23a', 5); X.restore();
  for (const [px, c] of [[260, '#ff6a3a'], [1120, '#ffd23a'], [2000, '#ff5aa0'], [2860, '#4ad8ff']]) { X.save(); X.translate(px, WB); poly([-50, -90, 50, -90, 38, 0, -38, 0], c, 6); for (let i = 0; i < 5; i++) { X.save(); X.translate(0, -90); X.rotate(-1.3 + i * 0.65 + 0.05 * Math.sin(t * 1.5 + i + px)); ell(0, -60, 18, 60, i % 2 ? '#2aa84a' : '#3fc05a', 5); circ(0, -122, 18, ['#ff4a6a', '#ffffff', '#ffd23a', '#ff8af0', '#ff6a3a'][i], 4); X.restore(); } X.restore(); }
  X.save(); X.translate(-140, WB); X.rotate(-0.05); poly([-80, 0, -50, -260, 50, -260, 80, 0], '#ffffff', 6); rr(-60, -240, 120, 160, 10, '#ff8ab0', 5); X.save(); X.translate(0, -160); X.scale(0.6, 0.6); lmSignIcon('cone', t); X.restore(); X.restore();
  // lamp post between the shops (background)
  X.save(); X.translate(3180, WB); line(0, 0, 0, -760, OL, 20); line(0, 0, 0, -760, '#2a6a5a', 12); circ(0, -790, 44, '#fff3a0', 6); rr(-30, -740, 60, 22, 6, '#2a6a5a', 5); X.restore();
  // kerb under the band
  X.fillStyle = '#fff4e6'; X.fillRect(L, WB - 22, WD, 22); line(L, WB - 22, LM.right + 1500, WB - 22, OL, 5);
}
function lmBike(x, y) {
  X.save(); X.translate(x, y);
  for (const wx of [-110, 110]) { circ(wx, -80, 76, null, 10); circ(wx, -80, 76, null, 4, '#ff4a6a'); for (let i = 0; i < 6; i++) line(wx, -80, wx + Math.cos(i) * 70, -80 + Math.sin(i) * 70, 'rgba(60,30,40,.5)', 3); circ(wx, -80, 10, '#ffd23a', 4); }
  line(-110, -80, -20, -80, '#2ac8d8', 12); line(-20, -80, 60, -190, '#2ac8d8', 12); line(-110, -80, -40, -190, '#2ac8d8', 12); line(-40, -190, 60, -190, '#2ac8d8', 12); line(60, -190, 110, -80, '#2ac8d8', 12);
  rr(-74, -214, 70, 20, 8, '#3a2030', 4); line(60, -190, 70, -240, OL, 8); line(50, -244, 100, -238, OL, 8);
  rr(70, -170, 90, 60, 8, '#c8783a', 5); for (let i = 0; i < 3; i++) circ(90 + i * 25, -178, 14, ['#ff4a6a', '#ffd23a', '#ff8af0'][i], 4);
  X.restore();
}
// sidewalk: big pastel tiles converging toward the camera (2.5D), kerb and a strip of road at the bottom
function lmFloor(cam) {
  const y0 = LM.wallBase, yk = 1820, y1 = 2700, k = 0.5;
  X.fillStyle = lgrad(0, y0, 0, yk, ['#ffd0a8', '#ffc090']); X.fillRect(LM.left - 1500, y0, LM.right - LM.left + 3000, yk - y0);
  const rows = [y0, 1500, 1570, 1660, 1770, yk];
  for (let r = 0; r < rows.length - 1; r++) {
    const ya = rows[r], yb = rows[r + 1], ka = k * (ya - y0) / (y1 - y0), kb = k * (yb - y0) / (y1 - y0);
    for (let x = LM.left - 1400, i = 0; x < LM.right + 1400; x += 160, i++) {
      if ((i + r) % 2) continue;
      const xa0 = x + (x - cam.x) * ka, xa1 = x + 160 + (x + 160 - cam.x) * ka, xb0 = x + (x - cam.x) * kb, xb1 = x + 160 + (x + 160 - cam.x) * kb;
      X.beginPath(); X.moveTo(xa0, ya); X.lineTo(xa1, ya); X.lineTo(xb1, yb); X.lineTo(xb0, yb); X.closePath(); X.fillStyle = r % 2 ? '#ff9ab0' : '#ffe08a'; X.fill();
    }
  }
  for (const yy of rows) line(LM.left - 1500, yy, LM.right + 1500, yy, 'rgba(120,50,30,.35)', 3);
  for (let x = LM.left - 1400; x < LM.right + 1400; x += 160) { X.beginPath(); X.moveTo(x, y0); X.lineTo(x + (x - cam.x) * k * (yk - y0) / (y1 - y0), yk); X.strokeStyle = 'rgba(120,50,30,.3)'; X.lineWidth = 3; X.stroke(); }
  rr(LM.left - 1500, yk, LM.right - LM.left + 3000, 40, 0, '#f2f2f2', 6);
  X.fillStyle = '#3a4a6a'; X.fillRect(LM.left - 1500, yk + 40, LM.right - LM.left + 3000, y1);
  for (let x = LM.left - 1400; x < LM.right + 1400; x += 260) rr(x, yk + 120, 150, 22, 6, '#ffd23a', 0);
  line(LM.left - 1500, y0, LM.right + 1500, y0, OL, 5);
}
// gingham picnic mat lying on the sidewalk in perspective
function lmMat(x, w, col, cam) {
  const yb = LM.lane - 46, yf = LM.lane + 56, k = 0.5 * (yf - LM.wallBase) / (2700 - LM.wallBase);
  const xb0 = x - w / 2, xb1 = x + w / 2, xf0 = xb0 + (xb0 - cam.x) * k, xf1 = xb1 + (xb1 - cam.x) * k;
  poly([xb0, yb, xb1, yb, xf1, yf, xf0, yf], '#ffffff', 6);
  X.save(); X.beginPath(); X.moveTo(xb0, yb); X.lineTo(xb1, yb); X.lineTo(xf1, yf); X.lineTo(xf0, yf); X.closePath(); X.clip();
  withAlpha(0.55, () => { for (let i = 0; i < 9; i++) { const u = i / 9; X.beginPath(); X.moveTo(lerp(xb0, xb1, u), yb); X.lineTo(lerp(xb0, xb1, u + 0.055), yb); X.lineTo(lerp(xf0, xf1, u + 0.055), yf); X.lineTo(lerp(xf0, xf1, u), yf); X.closePath(); X.fillStyle = col; X.fill(); } X.fillStyle = col; for (const v of [0.25, 0.7]) X.fillRect(xf0 - 50, lerp(yb, yf, v) - 12, xf1 - xf0 + 100, 24); });
  X.restore(); poly([xb0, yb, xb1, yb, xf1, yf, xf0, yf], null, 6);
}
// foreground (screen space, blurred): flowers bottom-left, balloons top-right
function lmFront(t, cam) {
  const px = -(cam.x - 1300) * 0.5 * cam.z, py = -(cam.y - 1250) * 0.25 * cam.z;
  // drawn sharp into an offscreen layer, then blurred once (a filter on every draw call blurs the full frame each time)
  const main = X; if (!lmFront.cv) { lmFront.cv = document.createElement('canvas'); lmFront.cv.width = W; lmFront.cv.height = H; }
  const L2 = lmFront.cv.getContext('2d'); L2.setTransform(1, 0, 0, 1, 0, 0); L2.clearRect(0, 0, W, H); X = L2;
  X.save();
  X.save(); X.translate(((px * 0.6) % 1500 + 1500) % 1500 - 260, 1930 + py);
  for (let i = 0; i < 4; i++) { X.save(); X.rotate(-1.9 + i * 0.4 + 0.04 * Math.sin(t * 1.4 + i)); ell(0, -150, 34, 150, i % 2 ? '#2a9a44' : '#3fbc58', 7); X.restore(); }
  for (const [dx, dy, c] of [[-80, -250, '#ff4a6a'], [40, -300, '#ffd23a'], [130, -210, '#ff8af0']]) { X.save(); X.translate(dx, dy); for (let i = 0; i < 6; i++) { X.save(); X.rotate(i * TAU / 6 + t * 0.2); ell(0, -40, 26, 40, c, 6); X.restore(); } circ(0, 0, 26, '#fff3a0', 6); X.restore(); }
  X.restore();
  X.save(); X.translate(1020 + px * 0.3, 40 + py * 0.5);
  for (const [dx, dy, c] of [[-40, 60, '#ff5aa0'], [60, -10, '#4ad8ff'], [130, 110, '#ffd23a']]) { const sw = Math.sin(t * 1.3 + dx) * 10; ell(dx + sw, dy, 86, 104, c, 8); ell(dx + sw - 30, dy - 40, 18, 30, 'rgba(255,255,255,.6)', 0, 0.5); }
  X.restore();
  X.restore();
  X = main; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'blur(6px)'; X.drawImage(lmFront.cv, 0, 0); X.restore();
}
function lmGrade() { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalCompositeOperation = 'soft-light'; X.globalAlpha = 0.18; X.fillStyle = '#ffc050'; X.fillRect(0, 0, W, H); X.restore(); }

// ------------------------------- small props --------------------------------
function lmLemon(x, y, r = 22, rot = 0, sq = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(1 + sq * 0.5, 1 - sq * 0.45); ell(0, 0, r * 1.3, r, lgrad(0, -r, 0, r, ['#fff36a', '#ffd21a']), 5); ell(r * 1.32, 0, r * 0.22, r * 0.16, '#ffd21a', 4); ell(-r * 0.4, -r * 0.4, r * 0.4, r * 0.18, 'rgba(255,255,255,.6)', 0, -0.3); X.restore(); }
function lmSlice(x, y, r = 26, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); circ(0, 0, r, '#ffe23a', 5); circ(0, 0, r * 0.78, '#fff7b0', 0); for (let i = 0; i < 8; i++) { X.save(); X.rotate(i * TAU / 8); poly([0, 0, -r * 0.24, -r * 0.7, r * 0.24, -r * 0.7], '#ffe85a', 0); X.restore(); } circ(0, 0, r * 0.1, '#fff7b0', 0); X.restore(); }
function lmLemonSlice(x, y, r = 30, rot = 0) { // half-slice wedge sitting on something
  X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); X.arc(0, 0, r, Math.PI, 0); X.closePath(); sty('#ffe23a', 5); X.fill(); X.stroke();
  X.beginPath(); X.arc(0, 0, r * 0.78, Math.PI, 0); X.closePath(); X.fillStyle = '#fff7b0'; X.fill(); for (let i = 1; i < 5; i++) { const a = Math.PI + i * Math.PI / 5; line(0, 0, Math.cos(a) * r * 0.74, Math.sin(a) * r * 0.74, '#ffd23a', 3); } X.restore();
}
// glass pitcher: (x, y) = bottom centre; level 0..1; rot tilts about the bottom-right corner when pouring
function lmPitcher(x, y, level = 0.8, rot = 0, s = 1, col = LM.juice) {
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(rot);
  const w0 = 62, w1 = 52, h = 120;
  X.beginPath(); X.moveTo(w0 + 8, -h * 0.7); X.bezierCurveTo(w0 + 52, -h * 0.75, w0 + 52, -h * 0.2, w0 - 4, -h * 0.22); sty(null, 14); X.strokeStyle = OL; X.stroke(); X.strokeStyle = '#dff6ff'; X.lineWidth = 7; X.stroke();
  X.save(); X.beginPath(); X.moveTo(-w0, 0); X.lineTo(w0, 0); X.lineTo(w1, -h); X.lineTo(-w1 - 18, -h - 8); X.closePath(); X.clip();
  X.fillStyle = 'rgba(220,245,255,.55)'; X.fillRect(-w0 - 20, -h - 10, 2 * w0 + 40, h + 10);
  const lv = -h * clamp(level) * 0.92; X.fillStyle = lgrad(0, lv, 0, 0, [col, LM.juiceDk]); X.fillRect(-w0 - 20, lv, 2 * w0 + 40, -lv);
  for (let i = 0; i < 4; i++) if (level > 0.1) circ(-30 + i * 18, lv * (0.25 + 0.18 * i) , 5, 'rgba(255,255,255,.6)', 0);
  if (level > 0.15) { lmSlice(-18, lv * 0.45, 18, 0.4); lmSlice(22, lv * 0.7, 15, 1.2); }
  X.restore();
  X.beginPath(); X.moveTo(-w0, 0); X.lineTo(w0, 0); X.lineTo(w1, -h); X.lineTo(-w1 - 18, -h - 8); X.closePath(); sty(null, 6); X.stroke();
  ell(-w0 * 0.45, -h * 0.6, 7, 34, 'rgba(255,255,255,.7)', 0, 0.06);
  X.restore();
}
// paper cup with a striped wrap; fill 0..1, straw, lemon wedge
function lmCup(x, y, fill = 1, s = 1, rot = 0, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (o.straw !== false) { X.save(); X.rotate(0.25); rr(-5, -96, 10, 70, 5, '#ff4a6a', 4); for (let k = 0; k < 3; k++) X.fillStyle = '#ffffff', X.fillRect(-4, -88 + k * 22, 8, 8); X.restore(); }
  poly([-30, -62, 30, -62, 22, 0, -22, 0], '#ffffff', 5);
  X.save(); X.beginPath(); X.moveTo(-30, -62); X.lineTo(30, -62); X.lineTo(22, 0); X.lineTo(-22, 0); X.closePath(); X.clip();
  if (fill > 0) { X.fillStyle = o.col || LM.juice; X.fillRect(-40, -62 * clamp(fill) * 0.9, 80, 70); }
  for (let i = -2; i < 3; i++) { X.fillStyle = 'rgba(255,90,140,.75)'; X.fillRect(i * 24 - 6, -40, 12, 40); }
  X.restore(); poly([-30, -62, 30, -62, 22, 0, -22, 0], null, 5);
  if (o.slice) lmLemonSlice(26, -60, 18, 0.5);
  X.restore();
}
function lmCupStack(x, y, n = 4) { for (let i = 0; i < n; i++) { X.save(); X.translate(x, y - i * 12); poly([-30, -62, 30, -62, 22, 0, -22, 0], '#ffffff', 5); X.fillStyle = 'rgba(255,90,140,.75)'; for (let k = -2; k < 3; k++) X.fillRect(k * 24 - 6, -40, 12, 40); X.restore(); } }
// sugar jar: glass jar with white cubes and a pink lid
function lmSugar(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-34, -78, 68, 78, 14, 'rgba(225,248,255,.7)', 5);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rr(-26 + c * 18 + (r % 2) * 4, -24 - r * 18, 15, 15, 3, '#ffffff', 2.5);
  rr(-38, -92, 76, 18, 7, '#ff6aa0', 5); circ(0, -98, 9, '#ff6aa0', 4);
  ell(-18, -56, 5, 16, 'rgba(255,255,255,.75)', 0);
  X.restore();
}
// salt shaker: tall white shaker with a silver cap full of holes (looks different from the sugar jar)
function lmSalt(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([-24, 0, 24, 0, 18, -72, -18, -72], '#f4f8ff', 5);
  X.save(); X.beginPath(); X.moveTo(-24, 0); X.lineTo(24, 0); X.lineTo(18, -72); X.lineTo(-18, -72); X.closePath(); X.clip(); for (let i = 0; i < 10; i++) circ(-14 + (i * 7) % 28, -8 - Math.floor(i / 4) * 9, 3, '#d8e4f0', 0); X.restore();
  X.beginPath(); X.moveTo(-20, -72); X.quadraticCurveTo(0, -112, 20, -72); X.closePath(); sty('#b8c4d4', 5); X.fill(); X.stroke();
  for (const [hx, hy] of [[-7, -84], [6, -86], [0, -96], [-2, -78], [10, -78]]) circ(hx, hy, 2.6, OL, 0);
  ell(-10, -40, 4, 16, 'rgba(255,255,255,.9)', 0);
  X.restore();
}
// a stream of white grains from (x, y) downwards (salt / sugar), a = strength
function lmGrains(x, y, t, a = 1, len = 120, col = '#ffffff') { if (a <= 0) return; withAlpha(a, () => { for (let i = 0; i < 14; i++) { const k = (t * 3.2 + i / 14) % 1; circ(x + Math.sin(i * 7.1) * 10 * k, y + k * len, 4, col, 2); } }); }
function lmCoinJar(x, y, n = 0) {
  X.save(); X.translate(x, y);
  rr(-32, -70, 64, 70, 14, 'rgba(225,248,255,.65)', 5);
  for (let i = 0; i < Math.min(n, 9); i++) ell(-16 + (i % 3) * 16, -10 - Math.floor(i / 3) * 10, 12, 6, '#ffc21a', 3);
  rr(-24, -80, 48, 14, 5, '#3fbc58', 4); X.restore();
}
function lmCoin(x, y, spin = 0, s = 1) { const k = Math.abs(Math.cos(spin)); X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 20 * Math.max(0.15, k), 20, lgrad(0, -20, 0, 20, ['#fff07a', '#ffb81a']), 4); if (k > 0.4) star(0, 0, 9 * k, '#fff7c0', 0, 0, 5, 0.45); X.restore(); }
function lmCrate(x, y) {
  X.save(); X.translate(x, y);
  for (let i = 0; i < 7; i++) lmLemon(-60 + (i % 4) * 40 + (i > 3 ? 20 : 0), -112 - (i > 3 ? 26 : 0), 22, (i * 0.7) % 1 - 0.5);
  rr(-90, -100, 180, 100, 8, '#d88a4a', 6); for (const yy of [-66, -33]) line(-86, yy, 86, yy, '#8a5a2a', 5); line(-60, -98, -60, -2, '#8a5a2a', 4); line(60, -98, 60, -2, '#8a5a2a', 4);
  X.restore();
}
// hand bell: ring 0..1 swings it
function lmBell(x, y, ring = 0) { X.save(); X.translate(x, y); X.rotate(Math.sin(ring * 30) * 0.4 * ring); rr(-8, -70, 16, 34, 6, '#c8783a', 4); X.beginPath(); X.moveTo(-34, 0); X.quadraticCurveTo(-30, -44, 0, -46); X.quadraticCurveTo(30, -44, 34, 0); X.closePath(); sty('#ffc21a', 5); X.fill(); X.stroke(); circ(0, 4, 8, '#c8783a', 4); ell(-12, -26, 5, 12, 'rgba(255,255,255,.7)', 0); X.restore(); }
// hand-crank juicer that sits on the table: (x, y) = bottom centre; crank = angle, juice 0..1 spout strength
function lmJuicer(x, y, crank = 0, t = 0, juice = 0, lemons = 3) {
  X.save(); X.translate(x, y);
  rr(-66, -40, 132, 40, 8, '#ff6a3a', 6); rr(-46, -150, 92, 112, 14, '#ff4a6a', 6);
  ell(0, -100, 30, 30, '#ffe23a', 5); for (let i = 0; i < 6; i++) { X.save(); X.translate(0, -100); X.rotate(i * TAU / 6 + crank); line(0, 0, 0, -24, '#f0a818', 5); X.restore(); }
  poly([-60, -150, 60, -150, 40, -210, -40, -210], '#2ac8d8', 6);
  for (let i = 0; i < lemons; i++) lmLemon(-26 + i * 26, -214 - (i % 2) * 10, 18, i);
  rr(-74, -60, 30, 22, 6, '#b8c4d4', 5);
  X.save(); X.translate(46, -100); X.rotate(crank); line(0, 0, 60, 0, OL, 14); line(0, 0, 60, 0, '#b8c4d4', 8); rr(52, -30, 18, 30, 6, '#ff4a6a', 4); X.restore(); circ(46, -100, 10, '#b8c4d4', 4);
  if (juice > 0) withAlpha(juice, () => { X.beginPath(); X.moveTo(-70, -48); X.quadraticCurveTo(-100, -40, -104 - Math.sin(t * 40) * 2, 20); X.strokeStyle = LM.juiceDk; X.lineWidth = 16; X.stroke(); X.strokeStyle = LM.juice; X.lineWidth = 9; X.stroke(); });
  X.restore();
}

// ------------------------------- Pip's stand -----------------------------------
// x0..x1 table, top y; awning on two poles; drawn behind the characters (the table front skirt is drawn here too)
const STAND = { x0: 600, x1: 880, top: 1490, awn: 1090 };
function lmStandBack(t) {
  const { x0, x1, top, awn } = STAND;
  for (const px of [x0 + 14, x1 - 14]) { line(px, top, px, awn + 40, OL, 16); line(px, top, px, awn + 40, '#ffffff', 9); for (let y = awn + 60; y < top; y += 50) line(px - 4, y, px + 4, y + 20, '#ff4a6a', 6); }
  // awning: yellow/white stripes, scalloped edge, a lemon on top
  const ah = 110, ax0 = x0 - 60, ax1 = x1 + 60;
  X.save(); X.beginPath(); X.moveTo(ax0 + 40, awn); X.lineTo(ax1 - 40, awn); X.lineTo(ax1, awn + ah); X.lineTo(ax0, awn + ah); X.closePath(); X.clip();
  for (let x = ax0, i = 0; x < ax1; x += 50, i++) { X.fillStyle = i % 2 ? '#ffffff' : '#ffd21a'; X.fillRect(x, awn, 50, ah); } X.restore();
  poly([ax0 + 40, awn, ax1 - 40, awn, ax1, awn + ah, ax0, awn + ah], null, 7);
  for (let x = ax0, i = 0; x < ax1 - 5; x += 50, i++) { X.beginPath(); X.arc(x + 25, awn + ah, 25, 0, Math.PI); sty(i % 2 ? '#ffffff' : '#ffd21a', 5); X.fill(); X.stroke(); }
  X.save(); X.translate((x0 + x1) / 2, awn - 10); X.rotate(Math.sin(t * 2) * 0.05); lmLemon(0, -20, 40, 0); ell(-10, -62, 22, 10, '#3fbc58', 5, -0.5); X.restore();
  // pennants hanging under the awning
  for (let i = 0; i < 6; i++) { const px = x0 + 20 + i * 48; X.save(); X.translate(px, awn + ah + 30); X.rotate(Math.sin(t * 2.4 + i) * 0.1); poly([-18, 0, 18, 0, 0, 40], ['#ff4a6a', '#4ad8ff', '#7dff7a', '#ff8af0', '#ff9a3a', '#b48aff'][i], 4); X.restore(); }
}
function lmStandTable() {
  const { x0, x1, top } = STAND;
  rr(x0 - 16, top - 4, x1 - x0 + 32, 26, 6, '#c8783a', 6);
  X.save(); X.beginPath(); X.rect(x0, top + 22, x1 - x0, LM.lane - top - 22); X.clip();
  for (let x = x0, i = 0; x < x1; x += 40, i++) { X.fillStyle = i % 2 ? '#ffffff' : '#ff6aa0'; X.fillRect(x, top + 22, 40, LM.lane - top); } X.restore();
  rr(x0, top + 22, x1 - x0, LM.lane - top - 26, 4, 'rgba(0,0,0,0)', 6);
  X.save(); X.translate((x0 + x1) / 2, top + 66); circ(0, 0, 30, '#ffffff', 5); lmLemon(0, 0, 18, -0.3); X.restore();
}

// ------------------------------- Grim's juice machine -------------------------------
// o.mega 0..1 grows the MEGA machine; o.level tank fill; o.pump 0..1 piston phase; o.gauge 0..1 needle;
// o.shake px; o.lights on; o.lever [x, y] world point the lever handle points at; o.valve 0..1 valve cap popped;
// o.burst 0..1 hopper cap blown; o.bulge 0..1 pipes swelling
const MACH = { x: 1720, w: 180, tankH: 170, megaH: 300 };
function lmMachineTop(x, lane, o = {}) { const m = o.mega || 0; return lane - 250 - MACH.tankH - MACH.megaH * m; }
function lmMachine(x, lane, t, o = {}) {
  const m = o.mega || 0, sh = o.shake || 0, jx = sh * Math.sin(t * 61), jy = sh * 0.5 * Math.cos(t * 53);
  X.save(); X.translate(jx, jy);
  const cw = 180 + 60 * m, cx0 = x - cw / 2, cTop = lane - 250 - 30 * m, tH = MACH.tankH + MACH.megaH * m, tTop = cTop - tH, tw = 140 + 40 * m;
  // pipes (behind) — coil from tank to the sides, bulging with pressure
  if (m > 0) withAlpha(Math.min(1, m * 2), () => {
    const b = 1 + 0.5 * (o.bulge || 0) * (0.7 + 0.3 * Math.sin(t * 30));
    for (const sgn of [-1, 1]) { X.beginPath(); X.moveTo(x + sgn * tw * 0.45, tTop + 60); X.bezierCurveTo(x + sgn * (tw * 0.5 + 120), tTop + 40, x + sgn * (tw * 0.5 + 150), cTop - 40, x + sgn * cw * 0.5, cTop + 60); X.strokeStyle = OL; X.lineWidth = 34 * b; X.stroke(); X.strokeStyle = '#b8c4d4'; X.lineWidth = 22 * b; X.stroke(); X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 6; X.stroke(); }
  });
  // tank (glass) with juice + spinning paddle
  X.save(); X.beginPath(); X.roundRect(x - tw / 2, tTop, tw, tH, 18); X.clip();
  X.fillStyle = 'rgba(220,245,255,.6)'; X.fillRect(x - tw / 2, tTop, tw, tH);
  const lv = tTop + tH * (1 - clamp(o.level == null ? 0.5 : o.level) * 0.95), wob = 8 * Math.sin(t * 6) * (0.3 + sh * 0.1);
  X.beginPath(); X.moveTo(x - tw, lv + wob); X.quadraticCurveTo(x, lv - wob, x + tw, lv + wob); X.lineTo(x + tw, tTop + tH); X.lineTo(x - tw, tTop + tH); X.closePath(); X.fillStyle = lgrad(0, lv, 0, tTop + tH, [LM.juice, LM.juiceDk]); X.fill();
  for (let i = 0; i < 6; i++) { const k = (t * (0.6 + (o.pump || 0)) + i / 6) % 1; if (tTop + tH - k * tH * 0.9 > lv) circ(x - tw * 0.3 + (i * 37) % (tw * 0.6), tTop + tH - k * tH * 0.9, 6, 'rgba(255,255,255,.65)', 0); }
  X.restore();
  rr(x - tw / 2, tTop, tw, tH, 18, 'rgba(0,0,0,0)', 7);
  ell(x - tw * 0.3, tTop + tH * 0.4, 8, tH * 0.3, 'rgba(255,255,255,.6)', 0);
  // hopper funnel full of lemons on top (MEGA)
  if (m > 0) { const hs = E.back(clamp(m * 1.2)), hb = o.burst || 0; X.save(); X.translate(x, tTop); X.scale(hs, hs);
    for (let i = 0; i < 7; i++) if (i >= 7 * hb) lmLemon(-70 + (i % 4) * 46 + (i > 3 ? 22 : 0), -132 - (i > 3 ? 30 : 0), 22, i * 0.8);
    poly([-110, -120, 110, -120, 40, 0, -40, 0], '#ff4a6a', 7); for (let i = -2; i <= 2; i++) circ(i * 36, -100, 8, '#ffd23a', 3); X.restore(); }
  else { rr(x - tw / 2 - 8, tTop - 18, tw + 16, 22, 8, '#ff4a6a', 6); circ(x, tTop - 26, 12, '#ffd23a', 5); }
  // pistons (MEGA) pumping up and down at the sides
  if (m > 0) for (const sgn of [-1, 1]) { const ph = Math.sin((o.pump || 0) * TAU * 2 + (sgn > 0 ? 1.4 : 0)), px = x + sgn * (cw / 2 + 34), py = cTop + 40 - 40 * ph * clamp(m * 2 - 1); X.save(); X.globalAlpha *= Math.min(1, m * 2);
    rr(px - 18, py - 120, 36, 140, 8, '#b8c4d4', 6); rr(px - 28, cTop + 30, 56, 150, 10, '#7a3ae0', 6); rr(px - 30, py - 140, 60, 26, 8, '#ffd23a', 5); X.restore(); }
  // cabinet
  rr(cx0, cTop, cw, lane - cTop, 16, lgrad(0, cTop, 0, lane, ['#3a2a6a', '#22184a']), 8);
  rr(cx0 + 12, cTop + 12, cw - 24, 34, 10, '#ff4a6a', 5);
  for (let i = 0; i < 5; i++) { const on = o.lights ? (Math.floor(t * 8) + i) % 2 : (i % 2); circ(cx0 + 32 + i * (cw - 64) / 4, cTop + 29, 10, on ? ['#ffe23a', '#6ae0ff', '#ff8af0', '#9aff6a', '#ffffff'][i] : '#6a5a8a', 4); }
  // gauge
  const gx = x - (m > 0 ? 30 : 0), gy = cTop + 110, gr = 34 + 10 * m;
  circ(gx, gy, gr, '#ffffff', 6); X.beginPath(); X.arc(gx, gy, gr - 8, -0.25 * Math.PI, 0.25 * Math.PI - 0.5 * Math.PI + Math.PI * 1.5); X.strokeStyle = '#ff3a3a'; X.lineWidth = 6; X.stroke();
  const na = -Math.PI * 1.15 + Math.PI * 1.3 * clamp(o.gauge || 0) + (o.gauge > 0.9 ? Math.sin(t * 70) * 0.08 : 0); line(gx, gy, gx + Math.cos(na) * (gr - 10), gy + Math.sin(na) * (gr - 10), OL, 6); circ(gx, gy, 6, OL, 0);
  // coin slot + jar on the cabinet front
  rr(x + (m > 0 ? 40 : 32) - 10, cTop + 160, 20, 46, 6, '#ffd23a', 4); rr(x + (m > 0 ? 40 : 32) - 4, cTop + 168, 8, 30, 3, OL, 0);
  rr(cx0 + 10, lane - 22, cw - 20, 22, 6, '#ff4a6a', 5);
  // tap on the left side
  const tapX = cx0 - 30, tapY = cTop + 120; rr(tapX, tapY - 14, 34, 28, 6, '#b8c4d4', 5); rr(tapX - 6, tapY - 4, 18, 40, 6, '#b8c4d4', 5); rr(tapX + 2, tapY - 34, 14, 24, 5, '#ff4a6a', 4);
  // lever on the right side: pivot low on the side, handle toward o.lever (Grim's hand) or resting up
  { const pvx = cx0 + cw + 6, pvy = lane - 150; let ang = -1.2; if (o.lever) ang = Math.atan2(o.lever[1] - pvy, o.lever[0] - pvx); const L = 120;
    line(pvx, pvy, pvx + Math.cos(ang) * L, pvy + Math.sin(ang) * L, OL, 16); line(pvx, pvy, pvx + Math.cos(ang) * L, pvy + Math.sin(ang) * L, '#b8c4d4', 9); circ(pvx + Math.cos(ang) * L, pvy + Math.sin(ang) * L, 18, '#ff3a3a', 5); circ(pvx, pvy, 14, '#ffd23a', 5); }
  // safety valve stub pointing right (the one that blasts)
  if (m > 0) { const vx = cx0 + cw, vy = lane - 75; rr(vx - 4, vy - 16, 40, 32, 6, '#b8c4d4', 5); if ((o.valve || 0) <= 0) rr(vx + 32, vy - 22, 16, 44, 5, '#ff3a3a', 4); }
  X.restore();
}
function lmTap(x, lane, o = {}) { const m = o.mega || 0, cw = 180 + 60 * m, cTop = lane - 250 - 30 * m; return [x - cw / 2 - 27, cTop + 156]; }
function lmValve(x, lane, o = {}) { const m = o.mega || 0, cw = 180 + 60 * m; return [x - cw / 2 + cw + 40, lane - 75]; }
// thick wobbly lemonade jet from (x0, y0) to (x1, y1); w width; drops spray from the end
function lmJet(x0, y0, x1, y1, t, w = 40, a = 1) {
  if (a <= 0) return;
  withAlpha(a, () => {
    const n = 14, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, pts = [];
    for (let i = 0; i <= n; i++) { const k = i / n, ww = w * (0.7 + 0.5 * k) * (1 + 0.15 * Math.sin(t * 40 + i * 1.7)); pts.push([x0 + dx * k, y0 + dy * k, ww]); }
    X.beginPath(); pts.forEach(([x, y, ww], i) => i ? X.lineTo(x + nx * ww / 2, y + ny * ww / 2) : X.moveTo(x + nx * ww / 2, y + ny * ww / 2)); for (let i = n; i >= 0; i--) { const [x, y, ww] = pts[i]; X.lineTo(x - nx * ww / 2, y - ny * ww / 2); } X.closePath();
    sty(lgrad(0, Math.min(y0, y1) - w, 0, Math.max(y0, y1) + w, ['#fff27a', LM.juice]), 6); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { const k = (t * 5 + i / 4) % 1; ell(x0 + dx * k + nx * w * 0.2, y0 + dy * k + ny * w * 0.2, w * 0.25, w * 0.08, 'rgba(255,255,255,.7)', 0, Math.atan2(dy, dx)); }
    for (let i = 0; i < 8; i++) { const k = (t * 3 + i / 8) % 1, ang = Math.atan2(dy, dx) + (hash(i) - 0.5) * 2.2; circ(x1 + Math.cos(ang) * k * 140, y1 + Math.sin(ang) * k * 140 + 200 * k * k, 9 * (1 - k) + 3, LM.juice, 3); }
  });
}
// falling arc stream (pouring) from a spout to a target point
function lmPour(x0, y0, x1, y1, t, w = 12, a = 1) { if (a <= 0) return; withAlpha(a, () => { X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo(x0 + (x1 - x0) * 0.2, y0 + (y1 - y0) * 0.1, x1 + Math.sin(t * 30) * 2, y1); X.strokeStyle = OL; X.lineWidth = w + 7; X.stroke(); X.strokeStyle = LM.juice; X.lineWidth = w; X.stroke(); }); }
// lemonade drench on a character: a goo cap on the head with drips running down, plus falling drops; (x, y) = body centre
function lmDrench(x, y, R, k, t) {
  if (k <= 0) return;
  withAlpha(Math.min(1, k * 1.5), () => {
    // goo cap above the eyes; long drips only down the sides so the face stays readable
    const a0 = Math.PI + 0.55, a1 = TAU - 0.55, rr2 = R * 1.03; X.beginPath();
    for (let i = 0; i <= 12; i++) { const a = a0 + i / 12 * (a1 - a0); X.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
    for (let i = 12; i >= 0; i--) { const u = i / 12, xx = lerp(x + Math.cos(a0) * rr2, x + Math.cos(a1) * rr2, u), side = Math.abs(u - 0.5) > 0.36, dl = R * (side ? 0.25 + 0.45 * k : 0.06 + 0.08 * Math.max(0, Math.sin(u * 9.4 + 1))) * (0.8 + 0.2 * Math.sin(t * 2 + i)); X.lineTo(xx, y - R * 0.52 + dl + Math.sin(u * Math.PI) * -R * 0.08); }
    X.closePath(); sty('rgba(255,222,58,.85)', 5); X.fill(); X.stroke();
    ell(x - R * 0.35, y - R * 0.7, R * 0.22, R * 0.08, 'rgba(255,255,255,.7)', 0, -0.5);
    for (let i = 0; i < 4; i++) { const p = (t * 1.3 + i / 4) % 1, xx = x + (i - 1.5) * R * 0.5; circ(xx, y + R * 0.2 + p * R * 1.0, 7 * (1 - p * 0.5), LM.juice, 3); }
  });
}

// ------------------------------- chick customers ---------------------------------
// (x, y) = feet on the lane; o: f (facing ±1), ex ('neutral' | 'happy' | 'love' | 'sour' | 'shock' | 'cheer'),
// sx/sy squash, rot, cup (fill 0..1 or null), sip (cup at beak), t, wing (0..1 flap)
const CHICK = { r: 52 };
function lmChick(x, y, col, o = {}) {
  const r = CHICK.r, f = o.f || 1, ex = o.ex || 'neutral', t = o.t || 0;
  X.save(); X.translate(x, y); X.scale((o.sx || 1), (o.sy || 1)); X.translate(0, -r); X.rotate(o.rot || 0);
  for (const sgn of [-1, 1]) { X.save(); X.translate(sgn * r * 0.35, r * 0.9); line(0, -8, 0, 4, '#ff9a1a', 6); ell(f * 6, 6, 14, 6, '#ff9a1a', 4); X.restore(); }
  for (let i = -1; i <= 1; i++) { X.save(); X.translate(0, -r * 0.9); X.rotate(i * 0.4 + 0.05 * Math.sin(t * 6 + i)); ell(0, -16, 7, 18, col, 4); X.restore(); }
  const body = ex === 'sour' ? '#9ad84a' : col;
  ell(0, 0, r, r, body, 6); withAlpha(0.35, () => ell(-r * 0.3, -r * 0.35, r * 0.6, r * 0.5, '#ffffff', 0)); circ(0, 0, r, null, 6);
  ell(f * r * 0.1, r * 0.35, r * 0.55, r * 0.45, 'rgba(255,255,255,.45)', 0);
  const fx = f * r * 0.18;
  // eyes
  for (const sgn of [-1, 1]) { const ex0 = fx + sgn * r * 0.32, ey = -r * 0.12;
    if (ex === 'happy' || ex === 'cheer') { X.beginPath(); X.arc(ex0, ey + 6, 11, Math.PI * 1.15, Math.PI * 1.85); sty(null, 6); X.stroke(); }
    else if (ex === 'love') heart(ex0, ey, 0.55 + 0.08 * Math.sin(t * 12), '#ff3a6a');
    else if (ex === 'sour') { line(ex0 - 10, ey - 8, ex0 + 10, ey, OL, 6); line(ex0 - 10, ey + 8, ex0 + 10, ey, OL, 6); }
    else { const big = ex === 'shock' ? 1.35 : 1; ell(ex0, ey, 12 * big, 15 * big, '#ffffff', 4); circ(ex0 + f * 3, ey + 2, 7, '#1a1020', 0); circ(ex0 + f * 3 + 2, ey - 2, 2.5, '#ffffff', 0); }
  }
  ell(fx - r * 0.5, r * 0.18, 10, 6, 'rgba(255,90,120,.55)', 0); ell(fx + r * 0.5, r * 0.18, 10, 6, 'rgba(255,90,120,.55)', 0);
  // beak
  X.save(); X.translate(fx + f * r * 0.12, r * 0.1);
  if (ex === 'cheer' || ex === 'shock') { poly([0, -10, f * 26, -4, 0, 0], '#ff9a1a', 4); poly([0, 4, f * 22, 10, 0, 14], '#ff9a1a', 4); }
  else if (ex === 'sour') { X.beginPath(); X.moveTo(-8, 2); for (let i = 0; i <= 4; i++) X.lineTo(-8 + i * 6 * f, 2 + (i % 2 ? -5 : 5)); X.strokeStyle = '#ff9a1a'; X.lineWidth = 8; X.stroke(); }
  else poly([0, -9, f * 24, 0, 0, 9], '#ff9a1a', 4);
  X.restore();
  // wings (one holds the cup forward)
  const flap = Math.sin((o.wing || 0) * TAU * 3) * 0.6 * (o.wing ? 1 : 0);
  ell(-f * r * 0.9, r * 0.15, 14, 24, col, 4, -f * (0.4 + flap));
  if (o.cup != null) { const cx = f * r * 0.85, cy = o.sip ? -r * 0.05 : r * 0.25; lmCup(cx + f * 10, cy + 30, o.cup, 0.62, o.sip ? -f * 0.5 : 0, { slice: o.slice, straw: true }); ell(cx, cy + 14, 14, 20, col, 4, f * 0.5); }
  else ell(f * r * 0.9, r * 0.15, 14, 24, col, 4, f * (0.4 + flap));
  X.restore();
}
