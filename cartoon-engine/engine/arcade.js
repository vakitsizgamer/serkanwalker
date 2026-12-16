'use strict';
// ---------------------------------------------------------------------------
// arcade.js — neon arcade corner for "Grim vs the Vending Machine" (episode 17). Prefix ac.
//   Set look follows heatwave.js (the standing reference): a saturated magenta/purple wall with a zigzag and star
//   stencil, glowing neon tubes and signs, a checker wainscot, dense props at several heights (arcade cabinets,
//   claw machine, prize shelf with plushies, posters, plants), a perspective arcade carpet with scattered
//   tokens/tickets/popcorn and a prize-wheel rug. No blurred foreground plane (user rule).
//   Episode props: the snack vending machine (tilts, coils turn, flap, coin slot/return), snacks, donut, coin.
// ---------------------------------------------------------------------------
const AC = { lane: 1600, wallBase: 1450, ceil: 430, left: -900, right: 3800 };
const AC_COL = ['#ff3a8a', '#ffd23a', '#3ae0ff', '#7dff5a', '#ff8a2a', '#b46aff', '#ff5a5a'];
function acStar(x, y, r, col, lw = 4) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } poly(p, col, lw); }
function acNeon(fn, col, w = 10, glow = 1) {   // fn() builds a path; draws glow + bright core
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); fn(); X.strokeStyle = withA(col, 0.25 * glow); X.lineWidth = w * 3.2; X.stroke();
  X.beginPath(); fn(); X.strokeStyle = col; X.lineWidth = w; X.stroke();
  X.beginPath(); fn(); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = w * 0.35; X.stroke(); X.restore();
}
function withA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

// ------------------------------- back plane ----------------------------------
function acBack(t, cam) {
  const L = AC.left - 1500, WD = AC.right - AC.left + 3000, C = AC.ceil, WB = AC.wallBase, BAND = 1210;
  // ceiling: dark violet panels with neon strips converging toward the camera
  X.fillStyle = lgrad(0, -900, 0, C, ['#1a0a3a', '#2a0e50', '#3a1468']); X.fillRect(L, -1700, WD, C + 1700);
  for (let x = AC.left - 1400; x < AC.right + 1400; x += 220) { const xf = x + (x - cam.x) * 0.5; X.beginPath(); X.moveTo(x, C); X.lineTo(xf, -900); X.strokeStyle = 'rgba(10,0,30,.45)'; X.lineWidth = 5; X.stroke(); }
  for (const [y, col] of [[C - 120, '#ff3a8a'], [C - 300, '#3ae0ff']]) acNeon(() => { X.moveTo(L, y); X.lineTo(L + WD, y); }, col, 8, 0.8 + 0.2 * Math.sin(t * 3 + y));
  // wall: saturated magenta with a zigzag + star stencil
  X.fillStyle = lgrad(0, C, 0, BAND, ['#7a1a9a', '#8a1aa0', '#6a1288']); X.fillRect(L, C, WD, BAND - C);
  for (let r = 0; r < 4; r++) { const y = C + 120 + r * 200; X.beginPath(); for (let x = L; x < L + WD; x += 60) X.lineTo(x, y + ((x / 60) % 2 ? 24 : -24)); X.strokeStyle = 'rgba(255,120,220,.16)'; X.lineWidth = 12; X.stroke(); }
  for (let r = 0; r < 4; r++) for (let x = L + 30 + (r % 2) * 100; x < AC.right + 1500; x += 200) acStar(x, C + 220 + r * 200, 13, 'rgba(255,240,140,.18)', 0);
  // crown neon tube along the top of the wall
  rr(L, C - 10, WD, 34, 0, '#2a0e50', 6); acNeon(() => { X.moveTo(L, C + 34); X.lineTo(L + WD, C + 34); }, '#ffd23a', 7, 0.9);
  // neon signs on the wall (no text): star, lightning bolt, heart, joystick, donut
  const fl = k => 0.75 + 0.25 * Math.sin(t * 5 + k) * (hash(Math.floor(t * 8) + k) > 0.92 ? 0 : 1);
  acNeon(() => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 40 : 90; p.push(-80 + Math.cos(a) * q, 640 + Math.sin(a) * q); } X.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) X.lineTo(p[i], p[i + 1]); X.closePath(); }, '#ffd23a', 10, fl(1));
  acNeon(() => { X.moveTo(980, 560); X.lineTo(920, 680); X.lineTo(990, 680); X.lineTo(930, 800); }, '#3ae0ff', 11, fl(2));
  acNeon(() => { X.moveTo(2150, 700); X.bezierCurveTo(2060, 620, 2080, 540, 2150, 590); X.bezierCurveTo(2220, 540, 2240, 620, 2150, 700); }, '#ff3a8a', 10, fl(3));
  acNeon(() => { X.arc(1500, 300, 70, 0, TAU); X.moveTo(1525, 300); X.arc(1500, 300, 25, 0, TAU); }, '#ff8adf', 10, fl(4));
  acNeon(() => { X.moveTo(3200, 760); X.lineTo(3200, 640); X.moveTo(3160, 780); X.lineTo(3240, 780); X.moveTo(3230, 640); X.arc(3200, 630, 30, 0, TAU); }, '#7dff5a', 9, fl(5));
  // posters with bold icons
  acPoster(520, 720, '#ff8a2a', '#3ae0ff', 0); acPoster(2560, 700, '#3ae0ff', '#ff3a8a', 1); acPoster(3560, 720, '#7dff5a', '#ffd23a', 2);
  // high shelf of prize toys (right) and string of bulbs (left)
  for (let x0 = -700; x0 < 1300; x0 += 500) { const x1 = x0 + 500, yA = 470; X.beginPath(); X.moveTo(x0, yA); X.quadraticCurveTo(x0 + 250, yA + 110, x1, yA); X.strokeStyle = '#1a0a30'; X.lineWidth = 5; X.stroke();
    for (let i = 1; i < 7; i++) { const u = i / 7, px = lerp(x0, x1, u), py = yA + 55 * 4 * u * (1 - u) * 2 + 10, c = AC_COL[(i + Math.abs(Math.round(x0 / 500))) % 7], on = 0.7 + 0.3 * Math.sin(t * 6 + i * 1.9 + x0); withAlpha(0.35 * on, () => circ(px, py + 8, 24, c, 0)); ell(px, py + 8, 10, 14, c, 4); } }
  // wainscot: teal/purple checker with a yellow rail
  X.fillStyle = '#2a0e50'; X.fillRect(L, BAND, WD, WB - BAND);
  for (let y = BAND + 20, r = 0; y < WB - 20; y += 55, r++) for (let x = L + (r % 2) * 55; x < L + WD; x += 110) { X.fillStyle = r % 2 ? '#24b8d8' : '#3ae0ff'; X.fillRect(x, y, 55, 55); }
  rr(L, BAND - 16, WD, 30, 0, '#ffd23a', 5); X.fillStyle = 'rgba(30,0,60,.35)'; X.fillRect(L, BAND + 14, WD, 14);
  // standing against the wall
  acCabinet(t, 150, WB, '#ff3a8a', 0); acCabinet(t, 560, WB, '#3ae0ff', 1); acPlant(t, 900, WB);
  acGumball(t, 1080, WB); acPlant(t, 2010, WB);
  acClaw(t, 2330, WB); acPrizes(t, 2830, WB); acCabinet(t, 3260, WB, '#7dff5a', 2); acCabinet(t, 3640, WB, '#ff8a2a', 3);
  // baseboard
  X.fillStyle = '#1a0a30'; X.fillRect(L, WB - 26, WD, 26); line(L, WB - 26, L + WD, WB - 26, OL, 5);
}
function acPoster(x, y, c1, c2, kind) {
  X.save(); X.translate(x, y); rr(-100, -130, 200, 260, 10, '#1a0a3a', 7); rr(-86, -116, 172, 232, 6, null, 4, c1);
  if (kind === 0) { acStar(0, -10, 60, c1, 6); circ(0, -10, 16, c2, 4); }
  else if (kind === 1) { rr(-50, -60, 100, 70, 10, c1, 5); circ(-22, 30, 14, c2, 4); circ(22, 30, 14, '#ffd23a', 4); line(0, -60, 0, -90, OL, 5); circ(0, -94, 10, c2, 4); }
  else { X.beginPath(); X.moveTo(0, -80); X.lineTo(-60, 20); X.lineTo(60, 20); X.closePath(); sty(c1, 6); X.fill(); X.stroke(); circ(0, 60, 22, c2, 5); }
  for (let i = 0; i < 6; i++) circ(-70 + hash(i * 3 + kind) * 140, -100 + hash(i * 7 + kind) * 200, 3, '#ffffff', 0);
  X.restore();
}
function acCabinet(t, x, y, col, seed) {
  X.save(); X.translate(x, y);
  poly([-140, 0, -140, -700, -110, -760, 150, -760, 150, 0], '#2a1050', 7);   // body
  poly([150, 0, 150, -760, 180, -730, 180, 20], '#1a0838', 6);              // side depth
  rr(-130, -750, 270, 90, 10, col, 6); for (let i = 0; i < 5; i++) rr(-110 + i * 50, -728, 34, 44, 6, i % 2 ? '#ffffff' : '#ffd23a', 3);   // marquee (no text)
  withAlpha(0.3 + 0.1 * Math.sin(t * 4 + seed), () => rr(-140, -770, 290, 120, 20, col, 0));
  rr(-110, -640, 230, 200, 14, '#0a0a20', 6);   // screen
  X.save(); X.beginPath(); X.rect(-100, -630, 210, 180); X.clip();
  for (let i = 0; i < 6; i++) { const px = -100 + ((t * (40 + i * 13) + i * 70 + seed * 30) % 210), py = -620 + i * 28 + 8 * Math.sin(t * 3 + i); X.fillStyle = AC_COL[(i + seed) % 7]; X.fillRect(px, py, 18, 18); }
  X.fillStyle = 'rgba(255,255,255,.08)'; for (let yy = -630; yy < -450; yy += 6) X.fillRect(-100, yy, 210, 2); X.restore();
  poly([-140, -430, 150, -430, 190, -360, -100, -360], col, 6);   // control deck
  line(-60, -400, -70, -450, OL, 8); circ(-72, -458, 16, '#ff3a3a', 5);
  for (let i = 0; i < 3; i++) circ(20 + i * 42, -396 + (i % 2) * 6, 13, AC_COL[(i + seed + 2) % 7], 4);
  rr(-90, -330, 200, 300, 10, '#3a1868', 5); for (let i = 0; i < 4; i++) line(-80 + i * 60, -320, -20 + i * 60, -40, withA(col, 0.6), 10);
  rr(-20, -200, 60, 50, 6, '#1a0838', 4); rr(-6, -186, 32, 8, 3, '#ffd23a', 0);   // coin door
  X.restore();
}
function acClaw(t, x, y) {
  X.save(); X.translate(x, y);
  rr(-200, -320, 400, 320, 14, '#ff3a8a', 7); rr(-210, -880, 420, 80, 16, '#ff3a8a', 7); for (let i = 0; i < 6; i++) circ(-170 + i * 68, -840, 12, hash(Math.floor(t * 4) + i) > 0.5 ? '#ffd23a' : '#ffffff', 4);
  rr(-190, -800, 380, 480, 8, 'rgba(160,230,255,.35)', 6);
  for (let i = 0; i < 9; i++) { const px = -150 + (i % 5) * 72 + (i > 4 ? 36 : 0), py = -350 - (i > 4 ? 60 : 0); circ(px, py, 40, AC_COL[i % 7], 5); circ(px - 12, py - 8, 6, OL, 0); circ(px + 12, py - 8, 6, OL, 0); }
  const cx = 60 * Math.sin(t * 0.9), cl = 0.3 + 0.2 * Math.sin(t * 1.7);
  line(cx, -800, cx, -620, '#c0c0d0', 6); rr(cx - 26, -630, 52, 30, 6, '#c0c0d0', 5);
  for (const s of [-1, 1]) { X.beginPath(); X.moveTo(cx + s * 20, -600); X.quadraticCurveTo(cx + s * (50 + 30 * cl), -560, cx + s * (24 + 20 * cl), -520); X.strokeStyle = OL; X.lineWidth = 10; X.stroke(); X.strokeStyle = '#e0e0f0'; X.lineWidth = 5; X.stroke(); }
  for (let i = 0; i < 3; i++) line(-170 + i * 30, -780, -120 + i * 30, -700, 'rgba(255,255,255,.45)', 5);
  rr(80, -250, 90, 70, 8, '#1a0838', 5); circ(-80, -200, 30, '#ffd23a', 6); line(-80, -230, -80, -280, OL, 8); circ(-80, -288, 16, '#3ae0ff', 5);
  X.restore();
}
function acPrizes(t, x, y) {
  X.save(); X.translate(x, y); rr(-200, -620, 400, 620, 10, '#ffd23a', 7);
  for (const sy of [-440, -230]) rr(-190, sy, 380, 20, 4, '#ff8a2a', 5);
  const toy = (px, py, c, k) => { if (k === 0) { circ(px, py - 40, 40, c, 5); circ(px - 28, py - 76, 14, c, 4); circ(px + 28, py - 76, 14, c, 4); circ(px - 12, py - 46, 5, OL, 0); circ(px + 12, py - 46, 5, OL, 0); ell(px, py - 30, 10, 6, '#ffb0c0', 0); }
    else if (k === 1) acStar(px, py - 40, 42, c, 5); else { rr(px - 34, py - 80, 68, 80, 18, c, 5); circ(px - 12, py - 50, 6, OL, 0); circ(px + 12, py - 50, 6, OL, 0); rr(px - 34, py - 90, 68, 20, 8, '#ffffff', 4); } };
  for (let i = 0; i < 4; i++) toy(-140 + i * 93, -440, AC_COL[i % 7], i % 3);
  for (let i = 0; i < 4; i++) toy(-140 + i * 93, -230, AC_COL[(i + 3) % 7], (i + 1) % 3);
  for (let i = 0; i < 3; i++) toy(-110 + i * 110, 0, AC_COL[(i + 5) % 7], (i + 2) % 3);
  X.restore();
}
function acPlant(t, x, y) { X.save(); X.translate(x, y); for (let i = -2; i <= 2; i++) { X.save(); X.translate(0, -110); X.rotate(i * 0.35 + Math.sin(t * 1.4 + i) * 0.03); ell(0, -90, 26, 95, i % 2 ? '#2aa84a' : '#5ae07a', 5); X.restore(); } poly([-70, -120, 70, -120, 55, 0, -55, 0], '#3ae0ff', 7); rr(-80, -140, 160, 28, 8, '#ff3a8a', 6); X.restore(); }
function acGumball(t, x, y) { X.save(); X.translate(x, y); rr(-60, -240, 120, 240, 16, '#ff5a5a', 7); circ(0, -360, 120, 'rgba(200,240,255,.5)', 7); for (let i = 0; i < 16; i++) circ(-80 + hash(i * 3) * 160, -330 - hash(i * 5) * 110 + (i % 3) * 20, 18, AC_COL[i % 7], 3); ell(-40, -420, 24, 40, 'rgba(255,255,255,.5)', 0, 0.5); rr(-30, -490, 60, 30, 8, '#ff5a5a', 6); circ(0, -160, 24, '#c0c0d0', 5); X.restore(); }

// ------------------------------- floor + rug ---------------------------------
function acFloor(cam) {
  const y0 = AC.wallBase, y1 = 2700, k = 0.5;
  X.fillStyle = lgrad(0, y0, 0, 1950, ['#1a1048', '#22145a']); X.fillRect(AC.left - 1500, y0, AC.right - AC.left + 3000, 1500);
  const PX = (x, y) => x + (x - cam.x) * k * (y - y0) / (y1 - y0);
  // arcade carpet confetti (neon squiggles, circles, triangles) in floor perspective
  for (let i = 0; i < 150; i++) { const x = AC.left - 1300 + (i * 173) % (AC.right - AC.left + 2600), y = y0 + 20 + (i * 67) % 520, c = AC_COL[i % 7], cx = PX(x, y), s = 0.7 + 0.5 * (y - y0) / 520, kd = i % 4;
    if (kd === 0) circ(cx, y, 9 * s, null, 4 * s, c); else if (kd === 1) { X.beginPath(); X.moveTo(cx - 14 * s, y); X.quadraticCurveTo(cx - 7 * s, y - 12 * s, cx, y); X.quadraticCurveTo(cx + 7 * s, y + 12 * s, cx + 14 * s, y); X.strokeStyle = c; X.lineWidth = 4 * s; X.stroke(); }
    else if (kd === 2) poly([cx, y - 10 * s, cx + 10 * s, y + 7 * s, cx - 10 * s, y + 7 * s], null, 4 * s, true, c); else acStar(cx, y, 9 * s, c, 0); }
  // scattered arcade stuff in front of the action lane (several depths)
  for (let x = AC.left - 700, i = 0; x < AC.right + 700; x += 230, i++) {
    const y = i % 2 ? 1720 : 1880, cx = PX(x + 80 * hash(i * 3), y), c = AC_COL[i % 7], kind = i % 5;
    if (kind === 0) { for (let j = 0; j < 3; j++) { ell(cx - 30 + j * 26, y - 8 - (j % 2) * 6, 20, 8, '#ffd23a', 4); } }                    // tokens
    else if (kind === 1) { X.save(); X.translate(cx, y - 10); X.rotate(-0.2); for (let j = 0; j < 4; j++) rr(-70 + j * 36, -14 + Math.sin(j) * 6, 34, 26, 3, '#ff8a2a', 3); X.restore(); }   // ticket strip
    else if (kind === 2) { poly([cx - 34, y - 80, cx + 34, y - 80, cx + 24, y, cx - 24, y], '#ff3a3a', 5); for (let j = 0; j < 3; j++) line(cx - 20 + j * 20, y - 76, cx - 16 + j * 16, y - 4, '#ffffff', 6); for (let j = 0; j < 5; j++) circ(cx - 26 + j * 13, y - 88 - (j % 2) * 8, 13, '#fff6d0', 3); }   // popcorn box
    else if (kind === 3) { circ(cx, y - 32, 32, c, 5); circ(cx - 10, y - 40, 5, OL, 0); circ(cx + 10, y - 40, 5, OL, 0); circ(cx - 24, y - 60, 11, c, 4); circ(cx + 24, y - 60, 11, c, 4); }   // dropped plush
    else { rr(cx - 26, y - 90, 52, 90, 10, '#3ae0ff', 5); rr(cx - 30, y - 100, 60, 16, 6, '#ffffff', 4); line(cx + 8, y - 100, cx + 20, y - 140, '#ff3a8a', 7); }   // soda cup
  }
  line(AC.left - 1500, y0, AC.right + 1500, y0, OL, 5);
}
function acRug(x, w, cam, t) {   // prize-wheel rug in front of the machine
  const yc = AC.lane + 8, ry = 70, k = 0.5 * (yc - AC.wallBase) / (2700 - AC.wallBase), cx = x + (x - cam.x) * k * 0.5;
  X.save(); X.translate(cx, yc); X.scale(1, ry / (w / 2));
  circ(0, 0, w / 2, '#1a0a3a', 7 * (w / 2) / ry * 0.3);
  for (let i = 0; i < 12; i++) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, w / 2 - 14, i / 12 * TAU, (i + 1) / 12 * TAU); X.closePath(); X.fillStyle = AC_COL[i % 7]; X.fill(); }
  circ(0, 0, w * 0.12, '#ffd23a', 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(Math.cos(a) * (w / 2 - 7), Math.sin(a) * (w / 2 - 7), 7, (Math.floor(t * 6) + i) % 2 ? '#ffffff' : '#ffd23a', 0); }
  X.restore();
}

// ------------------------------- snacks / donut / coin ---------------------------
// all drawn with (x, y) = bottom centre
function acSnack(kind, x, y, s = 1, rot = 0, col = '#ff3a3a') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (kind === 'chips') { X.beginPath(); X.moveTo(-40, -6); X.quadraticCurveTo(-48, -60, -38, -116); for (let i = 0; i <= 6; i++) X.lineTo(-38 + i * 12.7, -116 - (i % 2 ? 8 : 0)); X.quadraticCurveTo(48, -60, 40, -6); X.closePath(); sty(col, 5); X.fill(); X.stroke(); circ(0, -58, 22, '#ffd23a', 4); ell(-18, -90, 8, 16, 'rgba(255,255,255,.45)', 0, 0.3); }
  else if (kind === 'can') { rr(-28, -104, 56, 104, 10, col, 5); ell(0, -102, 26, 7, '#d0d0e0', 4); line(-28, -30, 28, -30, 'rgba(255,255,255,.6)', 6); acStar(0, -64, 14, '#ffffff', 3); rr(-20, -96, 8, 80, 4, 'rgba(255,255,255,.3)', 0); }
  else if (kind === 'bar') { rr(-46, -44, 92, 44, 8, col, 5); poly([-46, -40, -58, -34, -58, -10, -46, -4], col, 4); poly([46, -40, 58, -34, 58, -10, 46, -4], col, 4); rr(-26, -34, 52, 24, 6, '#ffffff', 3); }
  else if (kind === 'cookie') { circ(0, -42, 42, '#e0a050', 5); for (let i = 0; i < 6; i++) circ(-22 + hash(i * 3) * 44, -66 + hash(i * 5) * 46, 6, '#5a2a10', 0); }
  else { poly([-56, -56, -36, -40, -36, -16, -56, 0], col, 4); poly([56, -56, 36, -40, 36, -16, 56, 0], col, 4); ell(0, -28, 38, 28, col, 5); X.beginPath(); X.arc(0, -28, 24, 0.5, 2.6); X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.stroke(); }
  X.restore();
}
// donut: (x, y) = centre, r ≈ 54*s; bites 0..3 bite marks on the upper right
function acDonut(x, y, s = 1, rot = 0, bites = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (bites > 0) { X.beginPath(); X.rect(-80, -80, 160, 160); const B = [[44, -36, 26], [56, 0, 24], [40, 40, 24]]; for (let i = 0; i < Math.min(3, bites); i++) { X.moveTo(B[i][0] + B[i][2], B[i][1]); X.arc(B[i][0], B[i][1], B[i][2], 0, TAU); } X.clip('evenodd'); }
  X.beginPath(); X.arc(0, 0, 54, 0, TAU); X.moveTo(19, 0); X.arc(0, 0, 19, 0, TAU, true); sty('#e8a050', 6); X.fill('evenodd'); X.stroke();
  X.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, q = 44 + 6 * Math.sin(i * 2.3); X.lineTo(Math.cos(a) * q, Math.sin(a) * q); } X.moveTo(25, 0); X.arc(0, 0, 25, 0, TAU, true); X.fillStyle = '#ff6ab4'; X.fill('evenodd'); X.strokeStyle = OL; X.lineWidth = 3; X.stroke();
  circ(0, 0, 19, null, 5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.3, q = 34 + 4 * hash(i); X.save(); X.translate(Math.cos(a) * q, Math.sin(a) * q); X.rotate(a * 3); rr(-6, -2, 12, 4, 2, AC_COL[i % 7], 0); X.restore(); }
  ell(-24, -30, 12, 6, 'rgba(255,255,255,.55)', 0, -0.6);
  X.restore();
}
function acCoin(x, y, s = 1, spin = 0) { const w = Math.max(0.12, Math.abs(Math.cos(spin))); X.save(); X.translate(x, y); X.scale(s * w, s); circ(0, 0, 26, '#ffd23a', 5); circ(0, 0, 16, null, 3, '#e0a000'); if (w > 0.5) acStar(0, 0, 9, '#fff6a0', 0); X.restore(); withAlpha(0.6, () => ell(x - 8 * s, y - 10 * s, 4 * s * w, 7 * s, '#ffffff', 0)); }
function acCoil(x, y, rot = 0) {   // spiral coil seen from the front, behind a snack slot (bottom at y)
  X.save(); X.translate(x, y - 50); X.rotate(rot);
  X.beginPath(); for (let a = 0; a < TAU * 1.6; a += 0.15) { const q = 12 + a * 5; X.lineTo(Math.cos(a) * q, Math.sin(a) * q * 0.9); }
  X.strokeStyle = '#2a2a3a'; X.lineWidth = 9; X.stroke(); X.strokeStyle = '#d0d4e0'; X.lineWidth = 5; X.stroke(); X.restore();
}

// ------------------------------- vending machine ---------------------------------
// local frame: origin bottom centre, x -280..280, y -1080..0
const VM = { w: 280, h: 1080, gl: [-250, -1040, 110, -230], rows: [-860, -660, -460, -260], cols: [-190, -70, 50], flap: [-230, -190, 90, -50],
  slot: [190, -360], btn: [190, -230], ret: [190, -80] };
// o: { a: tilt (rad, a<0 tips left around the bottom-left corner), snacks(t) draws inside the glass (local), inside(),
//      bin() (local, clipped to the flap opening), flap 0..1 (open), btnLit: index, light 0..1, shake, crack }
function acMachinePivot(a) { return a < 0 ? -VM.w : VM.w; }
function acMachineXform(x, y, a) { const px = acMachinePivot(a); X.translate(x + px, y); X.rotate(a); X.translate(-px, 0); }
function acMachineToWorld(x, y, a, lx, ly) { const px = acMachinePivot(a), dx = lx - px, c = Math.cos(a), s = Math.sin(a); return [x + px + dx * c - ly * s, y + dx * s + ly * c]; }
function acMachine(x, y, o = {}, t = 0) {
  const a = o.a || 0, sh = o.shake ? (hash(Math.floor(t * 60)) - 0.5) * o.shake : 0;
  // floor shadow (stays on the floor)
  withAlpha(0.35, () => ell(x, y + 6, 330, 30, '#0a0420', 0));
  X.save(); acMachineXform(x + sh, y, a);
  const [gx0, gy0, gx1, gy1] = VM.gl;
  poly([280, 0, 280, -1080, 330, -1050, 330, 20], '#a01a3a', 7);   // side depth
  rr(-280, -1080, 560, 1080, 26, lgrad(-280, 0, 280, 0, ['#ff3a5a', '#ff5a6a', '#e0284a']), 8);
  // glass + interior
  X.save(); X.beginPath(); X.roundRect(gx0, gy0, gx1 - gx0, gy1 - gy0, 12); X.clip();
  X.fillStyle = lgrad(0, gy0, 0, gy1, ['#2a3a8a', '#1a2460', '#141a48']); X.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
  withAlpha(0.25 + 0.1 * (o.light || 0), () => { X.fillStyle = lgrad(gx0, 0, gx1, 0, ['rgba(160,220,255,0)', 'rgba(160,220,255,.6)', 'rgba(160,220,255,0)']); X.fillRect(gx0, gy0, gx1 - gx0, 40); });
  for (const ry of VM.rows) { rr(gx0, ry, gx1 - gx0, 16, 0, '#8a96c0', 4); rr(gx0, ry + 16, gx1 - gx0, 10, 0, '#4a5480', 0); }
  if (o.snacks) o.snacks();
  if (o.inside) o.inside();
  X.restore();
  // glass reflections + frame
  X.save(); X.beginPath(); X.roundRect(gx0, gy0, gx1 - gx0, gy1 - gy0, 12); X.clip();
  for (const [x0, w] of [[-220, 60], [-120, 24], [10, 50]]) { X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.moveTo(x0, gy1); X.lineTo(x0 + w, gy1); X.lineTo(x0 + w + 300, gy0); X.lineTo(x0 + 300, gy0); X.closePath(); X.fill(); }
  if (o.crack) { X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 4; const cx = -60, cy = -560; for (let i = 0; i < 7; i++) { const an = i / 7 * TAU + 0.3; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(an) * 60 * o.crack, cy + Math.sin(an) * 60 * o.crack); X.lineTo(cx + Math.cos(an + 0.2) * 120 * o.crack, cy + Math.sin(an + 0.2) * 120 * o.crack); X.stroke(); } }
  X.restore();
  rr(gx0, gy0, gx1 - gx0, gy1 - gy0, 12, null, 8);
  rr(gx0 - 6, gy0 - 6, gx1 - gx0 + 12, gy1 - gy0 + 12, 16, null, 4, '#ffd0d8');
  // top light box: donut + star icons, chasing bulbs
  for (let i = 0; i < 9; i++) circ(-232 + i * 58, -1060, 9, (Math.floor(t * 8) + i) % 3 === 0 ? '#ffffff' : '#ffd23a', 3);
  // control panel
  rr(122, -1030, 140, 780, 14, '#2a1050', 6);
  rr(140, -1000, 104, 70, 8, '#0a1a10', 5); for (let i = 0; i < 3; i++) rr(152 + i * 30, -982, 20, 34, 3, (o.light || 0) > 0.5 && i === 1 ? '#7dff5a' : '#2a6a3a', 0);
  rr(VM.slot[0] - 16, VM.slot[1] - 46, 32, 92, 8, '#c0c4d4', 5); rr(VM.slot[0] - 5, VM.slot[1] - 32, 10, 64, 4, '#1a1020', 0);   // coin slot
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, lit = o.btnLit === i; circ(VM.btn[0] - 40 + c * 40, VM.btn[1] - 20 + r * 40 - 20, 14, lit ? '#ffffff' : AC_COL[i % 7], 4); if (lit) withAlpha(0.5, () => circ(VM.btn[0] - 40 + c * 40, VM.btn[1] - 40 + r * 40, 26, '#ffffff', 0)); }
  rr(VM.ret[0] - 44, VM.ret[1] - 30, 88, 60, 10, '#1a1020', 6); rr(VM.ret[0] - 44, VM.ret[1] - 30, 88, 18, 6, '#c0c4d4', 4);   // coin return
  // delivery bin + flap
  const [fx0, fy0, fx1, fy1] = VM.flap;
  rr(fx0 - 10, fy0 - 10, fx1 - fx0 + 20, fy1 - fy0 + 20, 12, '#a01a3a', 6);
  X.save(); X.beginPath(); X.rect(fx0, fy0, fx1 - fx0, fy1 - fy0); X.clip(); X.fillStyle = '#0a0818'; X.fillRect(fx0, fy0, fx1 - fx0, fy1 - fy0); if (o.bin) o.bin(); X.restore();
  const fo = o.flap || 0; X.save(); X.translate(0, fy0); X.scale(1, Math.max(0.06, 1 - fo)); withAlpha(0.85, () => rr(fx0, 0, fx1 - fx0, fy1 - fy0, 6, '#4a3a6a', 5)); line(fx0 + 20, 20, fx1 - 20, 20, 'rgba(255,255,255,.35)', 5); X.restore();
  // feet + side bulbs
  for (const s of [-1, 1]) rr(s * 230 - 30, -6, 60, 18, 4, '#2a1050', 4);
  for (let i = 0; i < 8; i++) circ(-268, -1000 + i * 120, 7, (Math.floor(t * 6) + i) % 2 ? '#ffd23a' : '#ffffff', 3);
  X.restore();
  if (o.front) { X.save(); acMachineXform(x + sh, y, a); o.front(); X.restore(); }
}
