'use strict';
// ---------------------------------------------------------------------------
// icepond.js — frozen pond at twilight for "Grim vs the Thin Ice" (episode 18). Prefix ip.
//   Set look follows heatwave.js (the standing reference) in an outdoor theme: a saturated twilight sky with aurora
//   ribbons and stars (the "patterned backdrop"), parallax snowy hills with village lights, a lower band of wooden
//   fence with string lights and bunting, dense props at several heights (skate hut, cocoa stall, lit pine tree,
//   lantern posts, benches, sled, skis), a perspective ice floor with a painted snowflake ring (the "rug") and a
//   front snowbank full of props (mittens, skates, cups, snowballs, a plaid blanket). No blurred foreground plane.
//   Episode props: cracks that grow (line + star), the hole with water, ice shards, ice block, cocoa mug,
//   marshmallow, ice pick, pogo stick, giant mallet. Uses snowBall / pine / snowman from winter.js.
// ---------------------------------------------------------------------------
const IP = { lane: 1600, shore: 1450, bank: 1790, left: -900, right: 3600 };
const IP_COL = ['#ff4a6a', '#ffd23a', '#4ae0ff', '#7dff7a', '#ff8af0', '#ff9a3a', '#b48aff'];

// ------------------------------- back plane ----------------------------------
function ipBack(t, cam) {
  const L = IP.left - 1500, WD = IP.right - IP.left + 3000;
  // twilight sky: deep indigo -> violet -> magenta -> orange at the horizon
  X.fillStyle = lgrad(0, -1200, 0, 1250, ['#140a3a', '#2a1468', '#5a1e8a', '#b0387a', '#ff7a4a']); X.fillRect(L, -1700, WD, 3000);
  X.save(); X.translate((cam.x - 1300) * 0.85, (cam.y - 1100) * 0.5);
  for (let i = 0; i < 70; i++) { const sx = -900 + hash(i * 3.1) * 4600, sy = -800 + hash(i * 7.7) * 1400, tw = 0.5 + 0.5 * Math.sin(t * 2.5 + i); withAlpha(0.5 + 0.5 * tw, () => circ(sx, sy, 2 + 3 * hash(i), '#fff8d0', 0)); }
  // aurora ribbons (wavy translucent bands)
  for (const [y0, col, ph] of [[-300, '#5affb0', 0], [-120, '#ff7ae0', 2], [40, '#7ae0ff', 4]]) {
    for (let k = 0; k < 3; k++) { X.beginPath(); for (let x = -1000; x <= 3800; x += 80) X.lineTo(x, y0 + k * 26 + 90 * Math.sin(x * 0.0022 + t * 0.4 + ph) + 40 * Math.sin(x * 0.006 + ph)); X.strokeStyle = withA2(col, 0.22 - k * 0.05); X.lineWidth = 60 - k * 14; X.stroke(); }
  }
  // moon
  circ(2300, -350, 110, '#fff2b0', 0); withAlpha(0.25, () => circ(2300, -350, 170, '#fff2b0', 0)); circ(2260, -380, 20, '#f0dc90', 0); circ(2340, -320, 14, '#f0dc90', 0);
  X.restore();
  // far hills with village lights (parallax 0.6)
  X.save(); X.translate((cam.x - 1300) * 0.6, (cam.y - 1100) * 0.35);
  X.fillStyle = '#6a5aa8'; X.beginPath(); X.moveTo(-1500, 1500); for (let x = -1500; x <= 4200; x += 60) X.lineTo(x, 980 - 110 * Math.sin(x * 0.0032) - 60 * Math.sin(x * 0.009)); X.lineTo(4200, 1500); X.fill();
  X.fillStyle = '#e8e0ff'; X.beginPath(); X.moveTo(-1500, 1500); for (let x = -1500; x <= 4200; x += 60) X.lineTo(x, 1000 - 110 * Math.sin(x * 0.0032) - 60 * Math.sin(x * 0.009) + 10); X.lineTo(4200, 1060); X.lineTo(4200, 1500); X.fill();
  for (let i = 0; i < 18; i++) { const hx = -1200 + i * 300 + 60 * hash(i), hy = 1050 + 30 * Math.sin(i); rr(hx - 34, hy - 50, 68, 50, 4, '#4a3a7a', 0); poly([hx - 44, hy - 48, hx, hy - 86, hx + 44, hy - 48], '#ffffff', 0); rr(hx - 14, hy - 36, 14, 14, 2, '#ffd23a', 0); rr(hx + 6, hy - 36, 14, 14, 2, '#ff9a3a', 0); }
  for (let i = 0; i < 22; i++) pine(-1300 + i * 250 + (i * 97 % 90), 1150 + 25 * Math.sin(i * 1.7), 0.38, true, '#3a5a7a');
  X.restore();
  // near pines (parallax 0.3)
  X.save(); X.translate((cam.x - 1300) * 0.3, (cam.y - 1100) * 0.15);
  for (let i = 0; i < 12; i++) pine(-800 + i * 420 + (i * 131 % 140), 1260, 0.75 + 0.2 * hash(i), true, '#1f5a4a');
  X.restore();
  // lower band: snowy shore strip + wooden fence with string lights and bunting
  X.fillStyle = lgrad(0, 1250, 0, IP.shore, ['#f2f0ff', '#d8d8f4']); X.fillRect(L, 1260, WD, IP.shore - 1260);
  for (let x = IP.left - 1400; x < IP.right + 1400; x += 70) { rr(x, 1150, 34, 190, 6, lgrad(x, 0, x + 34, 0, ['#c8783a', '#a85a28']), 5); ell(x + 17, 1150, 22, 10, '#ffffff', 4); }
  rr(L, 1190, WD, 22, 6, '#b8683a', 5); rr(L, 1270, WD, 22, 6, '#b8683a', 5); X.fillStyle = '#ffffff'; X.fillRect(L, 1184, WD, 8);
  for (let x0 = IP.left - 1400; x0 < IP.right + 1400; x0 += 420) {   // string lights along the fence
    const x1 = x0 + 420; X.beginPath(); X.moveTo(x0, 1160); X.quadraticCurveTo(x0 + 210, 1230, x1, 1160); X.strokeStyle = '#1a1030'; X.lineWidth = 4; X.stroke();
    for (let i = 1; i < 7; i++) { const u = i / 7, px = lerp(x0, x1, u), py = 1160 + 35 * 4 * u * (1 - u) * 1 + 10, c = IP_COL[(i + Math.abs(Math.round(x0 / 420))) % 7], on = 0.7 + 0.3 * Math.sin(t * 5 + i * 1.9 + x0); withAlpha(0.4 * on, () => circ(px, py + 6, 20, c, 0)); ell(px, py + 6, 8, 11, c, 3); }
  }
  // standing on the shore: skate hut, lantern posts, lit pine tree, cocoa stall, benches, sled, skis
  ipHut(t, -80, IP.shore); ipLantern(t, 520, IP.shore); ipBench(820, IP.shore, '#ff4a6a'); ipLantern(t, 1180, IP.shore);
  ipTree(t, 1560, IP.shore); ipLantern(t, 1980, IP.shore); ipSled(2200, IP.shore); ipStall(t, 2620, IP.shore); ipBench(3080, IP.shore, '#4ae0ff'); ipLantern(t, 3330, IP.shore);
  // bunting between the lantern posts
  for (const [a, b] of [[520, 1180], [1980, 2420], [-120, 520]]) { X.beginPath(); X.moveTo(a, 1010); X.quadraticCurveTo((a + b) / 2, 1090, b, 1010); X.strokeStyle = '#1a1030'; X.lineWidth = 4; X.stroke(); const n = Math.round((b - a) / 70); for (let i = 1; i < n; i++) { const u = i / n, px = lerp(a, b, u), py = 1010 + 80 * 4 * u * (1 - u) * 0.5; poly([px - 22, py, px + 22, py, px, py + 42], IP_COL[i % 7], 3); } }
}
function withA2(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function ipHut(t, x, y) {
  X.save(); X.translate(x, y);
  rr(-260, -420, 520, 420, 10, lgrad(-260, 0, 260, 0, ['#b8583a', '#d8784a', '#b8583a']), 7);
  for (let yy = -390; yy < 0; yy += 46) line(-254, yy, 254, yy, 'rgba(90,30,10,.35)', 4);
  poly([-310, -400, 0, -600, 310, -400], '#ffffff', 7); poly([-290, -420, 0, -580, 290, -420], '#7a3ae0', 0);
  for (let i = 0; i < 8; i++) { const c = i % 2 ? '#ffffff' : '#ff4a6a'; poly([-250 + i * 62.5, -330, -187.5 + i * 62.5, -330, -187.5 + i * 62.5, -290, -218 + i * 62.5, -270, -250 + i * 62.5, -290], c, 4); }   // striped awning
  rr(-210, -250, 180, 130, 10, '#ffd86a', 6); withAlpha(0.35 + 0.1 * Math.sin(t * 3), () => rr(-230, -270, 220, 170, 20, '#ffd86a', 0)); line(-120, -250, -120, -120, '#b8583a', 6);
  for (let i = 0; i < 4; i++) { X.save(); X.translate(40 + i * 50, -200); ipSkateIcon(IP_COL[i % 7]); X.restore(); }   // skates hung on the wall
  rr(40, -120, 170, 120, 8, '#7a3ae0', 6); circ(180, -60, 8, '#ffd23a', 3);
  X.restore();
}
function ipSkateIcon(col) { rr(-16, -40, 32, 40, 8, col, 4); line(-22, 6, 22, 6, '#d0d8e8', 6); line(0, -60, 0, -40, OL, 3); }
function ipLantern(t, x, y) { X.save(); X.translate(x, y); rr(-12, -440, 24, 440, 6, '#3a2a5a', 5); rr(-40, -520, 80, 90, 14, '#2a1a4a', 6); const on = 0.85 + 0.15 * Math.sin(t * 6 + x); withAlpha(0.35 * on, () => circ(0, -475, 90, '#ffd86a', 0)); rr(-28, -508, 56, 66, 10, '#ffe08a', 4); poly([-48, -520, 0, -560, 48, -520], '#2a1a4a', 5); ell(0, -556, 30, 10, '#ffffff', 3); X.restore(); }
function ipBench(x, y, col) { X.save(); X.translate(x, y); rr(-150, -110, 300, 26, 8, col, 6); rr(-150, -190, 300, 26, 8, col, 6); for (const s of [-1, 1]) rr(s * 120 - 10, -110, 20, 110, 4, '#3a2a5a', 4); ell(-60, -200, 70, 14, '#ffffff', 4); X.restore(); }
function ipSled(x, y) { X.save(); X.translate(x, y); X.rotate(-0.15); rr(-150, -70, 300, 40, 14, '#ff4a6a', 6); for (const s of [-1, 1]) line(s * 100, -30, s * 100, -6, OL, 6); X.beginPath(); X.moveTo(-170, -6); X.lineTo(150, -6); X.quadraticCurveTo(200, -6, 190, -50); X.strokeStyle = OL; X.lineWidth = 10; X.stroke(); X.strokeStyle = '#ffd23a'; X.lineWidth = 5; X.stroke(); X.restore();
  X.save(); X.translate(x + 200, y); for (const [dx, c] of [[0, '#4ae0ff'], [40, '#7dff7a']]) { X.save(); X.translate(dx, 0); X.rotate(0.12); rr(-12, -360, 24, 360, 10, c, 5); X.restore(); } X.restore(); }
function ipTree(t, x, y) {   // big lit pine on the shore
  pine(x, y + 10, 1.3, true, '#1f6a4a');
  for (let i = 0; i < 26; i++) { const k = i / 26, yy = y - 80 - k * 500, w = (1 - k) * 200 + 20, xx = x + Math.sin(i * 2.3) * w * 0.8, c = IP_COL[i % 7], on = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.3); withAlpha(0.45 * on, () => circ(xx, yy, 18, c, 0)); circ(xx, yy, 8, c, 3); }
  star(x, y - 690, 48, '#ffd23a', 6, 0, 5, 0.45);
}
function ipStall(t, x, y) {   // hot cocoa stall with a steaming pot
  X.save(); X.translate(x, y);
  rr(-230, -300, 460, 300, 12, '#2a8ad8', 7); for (let i = 0; i < 6; i++) rr(-220 + i * 76, -290, 38, 280, 0, 'rgba(255,255,255,.18)', 0);
  rr(-260, -330, 520, 40, 10, '#ffd23a', 6);
  for (const s of [-1, 1]) rr(s * 230 - 12, -640, 24, 320, 6, '#3a2a5a', 5);
  for (let i = 0; i < 7; i++) { const c = i % 2 ? '#ffd23a' : '#ff4a6a'; X.beginPath(); X.moveTo(-260 + i * 74, -640); X.lineTo(-186 + i * 74, -640); X.quadraticCurveTo(-223 + i * 74, -560, -260 + i * 74, -640); sty(c, 4); X.fill(); X.stroke(); }
  rr(-270, -680, 540, 50, 10, '#ff4a6a', 6);
  rr(-120, -440, 150, 110, 18, '#8a8aa0', 6); ell(-45, -440, 75, 16, '#6a3a1a', 5);
  for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; withAlpha(0.6 * (1 - k), () => circ(-45 + Math.sin(t * 2 + i) * 20, -470 - k * 160, 20 + k * 30, '#ffffff', 0)); }
  for (let i = 0; i < 4; i++) ipMug(80 + i * 42, -330, 0.5, 0, 0, t, false);
  X.restore();
}

// ------------------------------- ice floor + snowbank ----------------------------
function ipFloor(cam, t) {
  const y0 = IP.shore, y1 = 2700, k = 0.5, PX = (x, y) => x + (x - cam.x) * k * (y - y0) / (y1 - y0);
  X.fillStyle = lgrad(0, y0, 0, IP.bank, ['#8ac8f0', '#a8dcff', '#7ab8e8']); X.fillRect(IP.left - 1500, y0, IP.right - IP.left + 3000, 1500);
  // reflections of the lights (vertical colour streaks)
  for (let i = 0; i < 26; i++) { const x = IP.left - 1300 + i * 230, c = IP_COL[i % 7]; withAlpha(0.18, () => { X.fillStyle = c; X.beginPath(); X.moveTo(x - 10, y0); X.lineTo(x + 10, y0); X.lineTo(PX(x + 24, 1780), 1780); X.lineTo(PX(x - 24, 1780), 1780); X.fill(); }); }
  // painted snowflake ring in the middle of the pond (the "rug")
  X.save(); X.translate(PX(1200, IP.lane + 10), IP.lane + 10); X.scale(1, 0.2);
  X.beginPath(); X.arc(0, 0, 560, 0, TAU); X.strokeStyle = 'rgba(255,90,160,.55)'; X.lineWidth = 34; X.stroke();
  X.beginPath(); X.arc(0, 0, 470, 0, TAU); X.strokeStyle = 'rgba(80,90,255,.45)'; X.lineWidth = 18; X.stroke();
  for (let i = 0; i < 6; i++) { X.save(); X.rotate(i / 6 * TAU); X.strokeStyle = 'rgba(255,255,255,.65)'; X.lineWidth = 16; X.beginPath(); X.moveTo(0, 0); X.lineTo(400, 0); X.moveTo(260, 0); X.lineTo(330, -70); X.moveTo(260, 0); X.lineTo(330, 70); X.stroke(); X.restore(); }
  X.restore();
  // skate scratches and sparkles
  for (let i = 0; i < 26; i++) { const x = IP.left - 1200 + i * 190, y = y0 + 40 + (i * 53) % 300; X.beginPath(); X.ellipse(PX(x, y), y, 140 + 60 * hash(i), 18, 0.05, 3.4, 5.9); X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 3; X.stroke(); }
  for (let i = 0; i < 30; i++) { const x = (i * 211) % 4400 - 1000, y = y0 + 20 + (i * 97) % 330, kk = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); if (kk > 0.8) withAlpha((kk - 0.8) * 5, () => star(PX(x, y), y, 9, '#ffffff', 0, 0, 4, 0.3)); }
  line(IP.left - 1500, y0, IP.right + 1500, y0, 'rgba(60,80,140,.6)', 5);
}
function ipBank(cam, t) {   // front snowbank (lower third) with props in floor perspective
  const y0 = IP.shore, y1 = 2700, k = 0.5, PX = (x, y) => x + (x - cam.x) * k * (y - y0) / (y1 - y0), B = IP.bank;
  X.fillStyle = lgrad(0, B, 0, 2300, ['#ffffff', '#e6ecff', '#cfd8f4']); X.beginPath(); X.moveTo(IP.left - 1500, 2600);
  for (let x = IP.left - 1500; x <= IP.right + 1500; x += 60) X.lineTo(PX(x, B), B + 22 * Math.sin(x * 0.01) + 12 * Math.sin(x * 0.031));
  X.lineTo(IP.right + 1500, 2600); X.closePath(); X.fill(); X.strokeStyle = 'rgba(120,130,200,.7)'; X.lineWidth = 5; X.stroke();
  // plaid blanket (patterned rug) on the bank
  X.save(); X.translate(PX(1250, 1880), 1880); X.scale(1, 0.32); rr(-330, -200, 660, 400, 30, '#ff4a6a', 10);
  for (let i = -3; i <= 3; i++) { X.fillStyle = 'rgba(255,220,60,.45)'; X.fillRect(i * 90 - 14, -200, 28, 400); X.fillRect(-330, i * 55 - 10, 660, 20); }
  X.restore();
  for (let x = IP.left - 700, i = 0; x < IP.right + 700; x += 250, i++) {
    const y = i % 2 ? 1860 : 1960, cx = PX(x + 90 * hash(i * 3), y), c = IP_COL[i % 7], kind = i % 6;
    if (Math.abs(x - 1250) < 280 && y < 1900) continue;
    if (kind === 0) { for (const s of [-1, 1]) { X.save(); X.translate(cx + s * 30, y - 24); X.rotate(s * 0.3); rr(-22, -26, 44, 52, 18, c, 4); rr(-28, 16, 56, 16, 6, '#ffffff', 4); X.restore(); } }   // mittens
    else if (kind === 1) { X.save(); X.translate(cx, y - 30); ipSkateIcon(c); X.restore(); X.save(); X.translate(cx + 50, y - 24); X.rotate(0.3); ipSkateIcon(c); X.restore(); }      // skates
    else if (kind === 2) { ipMug(cx, y, 0.75, 0.1, 0, t, true); }
    else if (kind === 3) { snowBall(cx - 30, y - 30, 30, 0.3); snowBall(cx + 26, y - 26, 26, 1.1); snowBall(cx, y - 66, 22, 2); }
    else if (kind === 4) { X.save(); X.translate(cx, y - 20); X.rotate(-0.2); rr(-90, -14, 180, 28, 12, c, 4); for (let j = 0; j < 4; j++) line(-70 + j * 45, -12, -70 + j * 45, 12, 'rgba(255,255,255,.7)', 6); rr(70, -14, 26, 70, 8, c, 4); X.restore(); }   // scarf
    else { rr(cx - 10, y - 140, 20, 140, 5, '#3a2a5a', 4); const on = 0.8 + 0.2 * Math.sin(t * 5 + i); withAlpha(0.35 * on, () => circ(cx, y - 160, 50, '#ffd86a', 0)); rr(cx - 22, y - 186, 44, 50, 10, '#ffe08a', 4); }   // small lantern
  }
}

// ------------------------------- cracks / hole / shards / block ---------------------
// jagged crack from (x0,y0) to (x1,y1), drawn up to fraction k (0..1); y wiggles are flattened for perspective
function ipCrackPts(x0, y0, x1, y1, seed, n = 12) { const p = []; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; for (let i = 0; i <= n; i++) { const u = i / n, j = (i === 0 || i === n) ? 0 : (hash(seed * 13 + i * 7.3) - 0.5) * 2; p.push([x0 + dx * u - dy / L * j * 24, y0 + dy * u + dx / L * j * 8]); } return p; }
function ipCrack(x0, y0, x1, y1, k, seed = 1, w = 6) {
  if (k <= 0) return; const p = ipCrackPts(x0, y0, x1, y1, seed), n = p.length - 1, m = clamp(k) * n;
  const path = () => { X.beginPath(); X.moveTo(p[0][0], p[0][1]); for (let i = 1; i <= Math.ceil(m); i++) { const f = Math.min(1, m - (i - 1)); X.lineTo(lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)); } };
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  path(); X.strokeStyle = 'rgba(20,60,130,.55)'; X.lineWidth = w + 5; X.stroke(); path(); X.strokeStyle = '#ffffff'; X.lineWidth = w * 0.6; X.stroke();
  for (let i = 2; i < m; i += 3) { const a = (hash(seed + i) - 0.5) * 2.4 + (i % 2 ? 0.9 : -0.9), l = 26 + 30 * hash(seed * 3 + i); X.beginPath(); X.moveTo(p[i][0], p[i][1]); X.lineTo(p[i][0] + Math.cos(a) * l, p[i][1] + Math.sin(a) * l * 0.35); X.strokeStyle = '#ffffff'; X.lineWidth = w * 0.4; X.stroke(); }
  X.restore();
}
// star crack: n radial cracks of length r (squashed to the ice plane), seep = dark water through the cracks
function ipStar(x, y, r, k, seed = 1, n = 9, seep = 0) {
  if (k <= 0) return;
  if (seep > 0) withAlpha(seep, () => ell(x, y, r * 0.35 * k, r * 0.1 * k, 'rgba(20,70,150,.7)', 0));
  for (let i = 0; i < n; i++) { const a = i / n * TAU + hash(seed * 7 + i) * 0.5, L = r * (0.6 + 0.4 * hash(seed + i * 3)); ipCrack(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L * 0.3, k, seed * 31 + i, 6); }
  if (k > 0.6) { const kk = seg(k, 0.6, 1); X.save(); X.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, q = r * 0.45 * (0.85 + 0.3 * hash(seed + i)); X.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.3); } X.strokeStyle = withA2('#ffffff', 0.8 * kk); X.lineWidth = 4; X.stroke(); X.restore(); }
}
// the open hole: water with ripples and a jagged ice rim. part: 'back' (water + back rim) or 'front' (front lip)
function ipHole(x, y, r, part, t) {
  const ry = r * 0.3, rim = (from, to) => { X.beginPath(); for (let i = 0; i <= 24; i++) { const a = lerp(from, to, i / 24), q = r * (1 + 0.1 * (hash(i * 3.7) - 0.5) * 2) + (i % 2 ? 10 : -6); X.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.3); } };
  if (part === 'back') {
    X.beginPath(); X.ellipse(x, y, r, ry, 0, 0, TAU); X.fillStyle = lgrad(0, y - ry, 0, y + ry, ['#0a2a5a', '#1a5a9a']); X.fill();
    for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; withAlpha(0.6 * (1 - k), () => { X.beginPath(); X.ellipse(x, y, r * 0.9 * k, ry * 0.9 * k, 0, 0, TAU); X.strokeStyle = '#bfe8ff'; X.lineWidth = 4; X.stroke(); }); }
    rim(Math.PI, TAU); X.strokeStyle = '#e8f6ff'; X.lineWidth = 16; X.stroke(); X.strokeStyle = 'rgba(40,90,160,.7)'; X.lineWidth = 4; X.stroke();
  } else { rim(0, Math.PI); X.strokeStyle = '#e8f6ff'; X.lineWidth = 20; X.stroke(); X.strokeStyle = 'rgba(40,90,160,.8)'; X.lineWidth = 4; X.stroke(); for (let i = 0; i < 4; i++) { const a = 0.4 + i * 0.75; poly([x + Math.cos(a) * r * 1.05 - 20, y + Math.sin(a) * ry + 4, x + Math.cos(a) * r * 1.05 + 20, y + Math.sin(a) * ry + 4, x + Math.cos(a) * r * 1.05 + 6, y + Math.sin(a) * ry - 18], '#d8f0ff', 4, true, 'rgba(40,90,160,.8)'); } }
}
function ipShards(x, y, t0, t, n = 12, seed = 1, spd = 700, dur = 1.0) {
  const a = t - t0; if (a <= 0 || a > dur) return; const R = rng(seed);
  for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (R() - 0.5) * 2.6, v = spd * (0.4 + R() * 0.8), s = 14 + R() * 22, sp = (R() - 0.5) * 20;
    X.save(); X.translate(x + Math.cos(ang) * v * a, y + Math.sin(ang) * v * a + 1800 * a * a); X.rotate(sp * a); withAlpha(1 - Math.pow(a / dur, 3), () => poly([-s, s * 0.4, s, s * 0.2, s * 0.2, -s * 0.8], '#e0f4ff', 4, true, '#5a8ac8')); X.restore(); }
}
function ipSplash(x, y, t0, t, s = 1) {
  const a = t - t0; if (a <= 0 || a > 1.0) return; const k = a / 1.0;
  for (let i = 0; i < 16; i++) { const ang = -Math.PI / 2 + (hash(i * 3.3) - 0.5) * 2.2, v = (500 + 500 * hash(i)) * s, px = x + Math.cos(ang) * v * a, py = y + Math.sin(ang) * v * a + 2200 * a * a; withAlpha(1 - k, () => circ(px, py, (10 + 12 * hash(i * 5)) * s, i % 3 ? '#9ad8ff' : '#ffffff', 0)); }
  withAlpha(0.8 * (1 - k), () => { X.beginPath(); X.ellipse(x, y, 120 * s * (0.5 + k), 30 * s * (0.5 + k), 0, 0, TAU); X.strokeStyle = '#ffffff'; X.lineWidth = 8; X.stroke(); });
}
function ipIceBlock(x, y, w, h, o = {}) {   // (x, y) = bottom centre; drawn OVER whatever is inside
  const a = o.a == null ? 1 : o.a; if (a <= 0) return;
  withAlpha(a, () => {
    rr(x - w / 2, y - h, w, h, 22, 'rgba(170,225,255,.42)', 7, '#3a7ac8');
    rr(x - w / 2 + 12, y - h + 12, w - 24, 26, 12, 'rgba(255,255,255,.55)', 0);
    for (const [dx, dw] of [[-0.35, 0.12], [-0.15, 0.05], [0.2, 0.08]]) { X.fillStyle = 'rgba(255,255,255,.28)'; X.beginPath(); X.moveTo(x + dx * w, y - 10); X.lineTo(x + (dx + dw) * w, y - 10); X.lineTo(x + (dx + dw + 0.2) * w, y - h + 40); X.lineTo(x + (dx + 0.2) * w, y - h + 40); X.closePath(); X.fill(); }
    for (let i = 0; i < 5; i++) star(x - w / 2 + 20 + hash(i) * (w - 40), y - h + 20 + hash(i * 3) * (h - 40), 7, '#ffffff', 0, 0, 4, 0.3);
    if (o.crack) ipStar(x + 10, y - h * 0.6, w * 0.6, o.crack, 7, 7);
  });
}
function ipIcicles(x, y, w, n, s = 1) { for (let i = 0; i < n; i++) { const px = x - w / 2 + (i + 0.5) * w / n, L = (22 + 22 * hash(i * 5)) * s; poly([px - 8 * s, y, px + 8 * s, y, px, y + L], '#e0f6ff', 3, true, '#5a8ac8'); } }

// ------------------------------- hand props ------------------------------------------
function ipMug(x, y, s = 1, rot = 0, tilt = 0, t = 0, steam = true, marsh = 3) {   // (x, y) = bottom centre
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.arc(46, -56, 22, -1.4, 1.4); X.strokeStyle = OL; X.lineWidth = 16; X.stroke(); X.strokeStyle = '#ff4a6a'; X.lineWidth = 9; X.stroke();
  rr(-46, -110, 92, 110, 16, lgrad(-46, 0, 46, 0, ['#ff6a8a', '#ff4a6a', '#d82a50']), 6);
  star(0, -52, 18, '#ffffff', 0, 0, 6, 0.4);
  ell(0, -108, 42, 11, '#6a3a1a', 5); ell(-10, -111, 16, 4, 'rgba(255,255,255,.3)', 0);
  for (let i = 0; i < marsh; i++) rr(-30 + i * 22, -124 + (i % 2) * 4, 20, 16, 4, '#fff6f0', 3);
  if (steam) for (let i = 0; i < 2; i++) { const k = (t * 0.9 + i / 2) % 1; withAlpha(0.7 * (1 - k), () => { X.beginPath(); X.moveTo(-14 + i * 28, -130 - k * 20); X.quadraticCurveTo(-30 + i * 28, -160 - k * 50, -10 + i * 28, -190 - k * 70); X.strokeStyle = '#ffffff'; X.lineWidth = 7; X.stroke(); }); }
  X.restore();
}
function ipMarsh(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-14, -12, 28, 24, 6, '#fff6f0', 4); ell(-4, -6, 6, 3, 'rgba(255,200,220,.8)', 0); X.restore(); }
function ipPick(x, y, rot = 0, s = 1) {   // (x, y) = grip; points along +x
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-20, -9, 150, 18, 8, '#c8783a', 5); poly([120, -40, 150, -40, 160, 0, 150, 40, 128, 8, 128, -8], '#c0c8dc', 5); poly([150, 40, 162, 70, 146, 50], '#c0c8dc', 4); X.restore();
}
function ipPogo(x, y, comp = 0, rot = 0) {   // (x, y) = tip on the ice; pegs at -150 + 60*comp
  X.save(); X.translate(x, y); X.rotate(rot);
  const sp = 120 - 60 * comp; rr(-7, -30, 14, 30, 4, '#3a3a4a', 4);
  X.beginPath(); for (let i = 0; i <= 8; i++) X.lineTo((i % 2 ? 18 : -18), -30 - i * sp / 8); X.strokeStyle = OL; X.lineWidth = 9; X.stroke(); X.strokeStyle = '#c0c8dc'; X.lineWidth = 5; X.stroke();
  const py = -30 - sp; rr(-54, py - 10, 108, 18, 8, '#ffd23a', 5);
  rr(-10, py - 150, 20, 150, 6, '#ff4a6a', 5); rr(-60, py - 168, 120, 22, 10, '#3a3a4a', 5);
  X.restore();
}
const ipPogoPegs = comp => -150 + 60 * comp;
function ipMallet(x, y, rot = 0, s = 1) {   // (x, y) = grip, handle along -y (up) before rotation
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-11, -300, 22, 330, 10, '#e0a050', 5);
  rr(-110, -420, 220, 140, 24, lgrad(-110, 0, 110, 0, ['#b8683a', '#d8884a', '#a8582a']), 7);
  for (const dx of [-80, 80]) rr(dx - 12, -424, 24, 148, 6, '#c0c8dc', 5);
  ell(-60, -400, 30, 10, 'rgba(255,255,255,.35)', 0);
  X.restore();
}
