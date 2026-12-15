'use strict';
// ---------------------------------------------------------------------------
// attic.js — starry attic observatory for "Mystery Egg" (episode 16). Prefix ob.
//   Same set look as heatwave.js (the standing reference): a saturated deep-indigo wall with a star/moon
//   stencil, slanted attic beams, a warm wood wainscot, dense colourful props at several heights (shelves,
//   string lights, planet mobile, posters, telescope, plants, Grim's gadget bench), a perspective plank floor
//   and a ringed rug. No blurred foreground plane (user rule).
//   Props for the episode: egg (cracks, glow), cradle, grabber arm, vortex cannon with a mini black hole,
//   beanbag, star baby, loose items (books, frame, plant, lamp shade, slipper, planet ball, rocket).
// ---------------------------------------------------------------------------
const OB = { lane: 1600, wallBase: 1450, ceil: 430, left: -900, right: 3600, post: 1250 };
const OB_COL = ['#ff4a6a', '#ffd23a', '#4ad8ff', '#7dff7a', '#ff8af0', '#ff9a3a', '#b48aff'];
function obPar(cam, p, rx, ry, fn) { X.save(); X.translate((cam.x - rx) * (1 - p), (cam.y - ry) * (1 - p) * 0.6); fn(); X.restore(); }
function obStar(x, y, r, col, lw = 4) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; p.push(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } poly(p, col, lw); }

// ------------------------------- back plane ----------------------------------
function obBack(t, cam, o = {}) {
  const L = OB.left - 1500, WD = OB.right - OB.left + 3000, C = OB.ceil, WB = OB.wallBase, BAND = 1230;
  // sloped attic ceiling: warm boards converging toward the camera
  X.fillStyle = lgrad(0, -900, 0, C, ['#6a3a8a', '#8a4aa8', '#a05ab8']); X.fillRect(L, -1700, WD, C + 1700);
  for (let x = OB.left - 1400; x < OB.right + 1400; x += 180) { const xf = x + (x - cam.x) * 0.5; X.beginPath(); X.moveTo(x, C); X.lineTo(xf, -900); X.strokeStyle = 'rgba(40,10,70,.35)'; X.lineWidth = 5; X.stroke(); }
  // wall: deep indigo with a star and moon stencil
  X.fillStyle = lgrad(0, C, 0, BAND, ['#2a2a8a', '#3434a0', '#28287e']); X.fillRect(L, C, WD, BAND - C);
  for (let r = 0; r < 8; r++) for (let x = L + 60 + (r % 2) * 90; x < OB.right + 1500; x += 180) {
    const y = C + 70 + r * 96; if ((r + Math.round(x / 180)) % 3 === 0) { X.beginPath(); X.arc(x, y, 15, 0.6, 5.7); X.arc(x + 8, y - 2, 12, 5.4, 0.9, true); X.closePath(); X.fillStyle = 'rgba(255,230,140,.22)'; X.fill(); }
    else obStar(x, y, 12, 'rgba(255,255,255,.16)', 0);
  }
  // attic beams (slanted rafters at the top corners of the wall) and crown moulding
  rr(L, C - 12, WD, 36, 0, '#c8844a', 6); for (let x = L + 40; x < OB.right + 1500; x += 60) rr(x, C + 24, 30, 16, 4, '#e0a060', 4);
  for (const bx of [-200, 640, 2420, 3260]) { X.save(); X.translate(bx, C); poly([-30, 0, 30, 0, 30, BAND - C, -30, BAND - C], '#a8683a', 6); for (let y = 60; y < BAND - C; y += 120) line(-22, y, 22, y + 10, 'rgba(70,30,10,.35)', 4); X.restore(); }
  // string lights across the wall
  for (let x0 = -700; x0 < 3800; x0 += 560) {
    const x1 = x0 + 560, yA = 560, sag = 60; X.beginPath(); X.moveTo(x0, yA); X.quadraticCurveTo((x0 + x1) / 2, yA + sag * 2, x1, yA); X.strokeStyle = '#1a1030'; X.lineWidth = 5; X.stroke();
    for (let i = 1; i < 8; i++) { const u = i / 8, px = lerp(x0, x1, u), py = yA + sag * 4 * u * (1 - u) + 14, c = OB_COL[(i + Math.abs(Math.round(x0 / 560))) % 7], on = 0.75 + 0.25 * Math.sin(t * 4 + i * 1.7 + x0);
      withAlpha(0.35 * on, () => circ(px, py + 8, 26, c, 0)); ell(px, py + 8, 11, 15, c, 4); rr(px - 7, py - 10, 14, 10, 2, '#6a6a7a', 3); }
  }
  // big round window with the night sky (parallax 0.3)
  obWindow(t, cam, 1650, 840, 210, o.windowOpen || 0);
  // shelves: books and toys (left), jars and a globe (right)
  obShelf(t, 330, 980, 440, 0, o); obShelf(t, 2150, 960, 400, 1, o);
  // planet posters
  obPoster(820, 780, '#ff8a3a', '#ffd23a', true); obPoster(2700, 760, '#4ad8ff', '#b48aff', false);
  // wall clock shaped like a moon
  X.save(); X.translate(3150, 820); circ(0, 0, 70, '#ffe680', 6); circ(-20, -18, 12, '#f0c850', 0); circ(18, 20, 9, '#f0c850', 0); line(0, 0, 0, -42, OL, 6); line(0, 0, 30, 10, OL, 6); circ(0, 0, 6, OL, 0); X.restore();
  // wainscot: warm wood panels with a rail
  X.fillStyle = lgrad(0, BAND, 0, WB, ['#c8743a', '#a85a28']); X.fillRect(L, BAND, WD, WB - BAND);
  for (let x = L + 30; x < OB.right + 1500; x += 200) rr(x, BAND + 30, 160, WB - BAND - 80, 10, null, 4, 'rgba(80,30,5,.45)');
  rr(L, BAND - 18, WD, 30, 0, '#ffd23a', 5);
  // standing against the wall: armchair, floor lamp, telescope, plant, toy chest, Grim's bench
  obArmchair(380, WB); obPlantBig(t, 1980, WB); obTelescope(t, 1500, WB); obChest(3000, WB);
  obBench(t, 2650, WB, o);
  // baseboard
  X.fillStyle = '#5a2a10'; X.fillRect(L, WB - 30, WD, 30); line(L, WB - 30, L + WD, WB - 30, OL, 5);
  // wall outlet
  rr(1080, WB - 120, 50, 64, 8, '#f4f0e0', 4); line(1095, WB - 96, 1095, WB - 84, OL, 4); line(1115, WB - 96, 1115, WB - 84, OL, 4);
  // wooden support post (floor to ceiling)
  X.save(); X.translate(OB.post, 0); poly([-34, C - 20, 34, C - 20, 34, OB.lane + 30, -34, OB.lane + 30], '#b8743a', 7);
  for (let y = C + 80; y < OB.lane; y += 140) line(-24, y, 22, y + 14, 'rgba(70,30,10,.35)', 4); rr(-46, OB.lane - 10, 92, 40, 6, '#8a4a20', 6); X.restore();
}
function obWindow(t, cam, x, y, r, open) {
  X.save(); X.beginPath(); X.arc(x, y, r, 0, TAU); X.clip();
  X.fillStyle = lgrad(0, y - r, 0, y + r, ['#0a0a3a', '#1a1a6a', '#3a2a8a']); X.fillRect(x - r, y - r, 2 * r, 2 * r);
  X.save(); X.translate((cam.x - x) * 0.7, (cam.y - 1100) * 0.7 * 0.6);
  for (let i = 0; i < 26; i++) { const sx = x - r + hash(i * 3) * 2 * r, sy = y - r + hash(i * 7 + 1) * 2 * r, tw = 0.5 + 0.5 * Math.sin(t * 3 + i); circ(sx, sy, 2 + 3 * hash(i) * tw, '#fff8c0', 0); }
  X.beginPath(); X.arc(x + 80, y - 70, 50, 0, TAU); X.fillStyle = '#fff2a0'; X.fill(); X.beginPath(); X.arc(x + 100, y - 85, 44, 0, TAU); X.fillStyle = '#1a1a6a'; X.fill();
  for (const [hx, hw, hh] of [[-150, 120, 80], [-40, 90, 120], [60, 140, 70], [170, 100, 100]]) { rr(x + hx - hw / 2, y + r - hh, hw, hh + 20, 6, '#2a1a5a', 0); for (let k = 0; k < 2; k++) rr(x + hx - 20 + k * 26, y + r - hh + 20, 14, 18, 2, '#ffd23a', 0); }
  X.restore(); X.restore();
  // frame, cross bars, shutters (open swings them)
  X.beginPath(); X.arc(x, y, r, 0, TAU); X.strokeStyle = '#c8743a'; X.lineWidth = 30; X.stroke(); X.strokeStyle = OL; X.lineWidth = 6; X.beginPath(); X.arc(x, y, r + 15, 0, TAU); X.stroke(); X.beginPath(); X.arc(x, y, r - 15, 0, TAU); X.stroke();
  if (open < 0.5) { line(x - r + 15, y, x + r - 15, y, '#c8743a', 14); line(x, y - r + 15, x, y + r - 15, '#c8743a', 14); }
  for (const s of [-1, 1]) { X.save(); X.translate(x + s * (r + 20), y); X.scale(1 - 0.75 * open, 1); rr(s < 0 ? -110 : 0, -150, 110, 300, 10, '#ff6a8a', 6); for (let k = -2; k <= 2; k++) line(s < 0 ? -96 : 14, k * 50, s < 0 ? -14 : 96, k * 50, 'rgba(120,20,50,.45)', 5); X.restore(); }
  rr(x - r - 30, y + r + 6, 2 * r + 60, 30, 8, '#ffd23a', 6);
}
function obShelf(t, x, y, w, kind, o) {
  rr(x - w / 2, y, w, 24, 4, '#c8743a', 6); for (const s of [-1, 1]) poly([x + s * (w / 2 - 40), y + 24, x + s * (w / 2 - 40), y + 70, x + s * (w / 2 - 80), y + 24], '#a85a28', 5);
  if (kind === 0) {
    const BK = ['#ff4a6a', '#4ad8ff', '#ffd23a', '#7dff7a', '#b48aff', '#ff9a3a'];
    for (let i = 0; i < 6; i++) { if (o.gone && o.gone('book' + i)) continue; const h = 90 + 20 * hash(i), bx = x - w / 2 + 30 + i * 34; rr(bx, y - h, 30, h, 4, BK[i], 4); line(bx + 6, y - h + 16, bx + 24, y - h + 16, 'rgba(255,255,255,.6)', 3); }
    if (!(o.gone && o.gone('rocket'))) obRocket(x + 120, y, 1, 0);
  } else {
    for (let i = 0; i < 3; i++) { const jx = x - w / 2 + 60 + i * 90; rr(jx - 30, y - 90, 60, 90, 12, 'rgba(200,240,255,.55)', 4); for (let k = 0; k < 4; k++) circ(jx - 14 + (k % 2) * 26, y - 20 - Math.floor(k / 2) * 26, 11, OB_COL[(i * 2 + k) % 7], 3); rr(jx - 34, y - 104, 68, 18, 6, '#ff6a8a', 4); }
    X.save(); X.translate(x + 140, y); line(0, 0, 0, -40, OL, 8); X.rotate(t * 0.4); circ(0, -110, 70, '#4ad8ff', 6); X.beginPath(); X.ellipse(-10, -120, 34, 24, 0.4, 0, TAU); X.fillStyle = '#7dff7a'; X.fill(); X.beginPath(); X.ellipse(30, -86, 20, 14, -0.3, 0, TAU); X.fill(); X.restore();
  }
}
function obPoster(x, y, c1, c2, ring) { X.save(); X.translate(x, y); rr(-110, -140, 220, 270, 10, '#1a1040', 7); for (let i = 0; i < 9; i++) circ(-90 + hash(i * 5) * 180, -120 + hash(i * 9) * 230, 3, '#ffffff', 0); circ(0, 0, 62, c1, 6); ell(-18, -20, 20, 12, 'rgba(255,255,255,.4)', 0, -0.4); if (ring) { X.beginPath(); X.ellipse(0, 0, 100, 24, -0.3, 0.2, Math.PI - 0.2); X.strokeStyle = c2; X.lineWidth = 12; X.stroke(); } else circ(56, -70, 20, c2, 5); X.restore(); }
function obArmchair(x, y) { X.save(); X.translate(x, y); rr(-170, -300, 340, 220, 60, '#e83a6a', 7); rr(-210, -170, 90, 170, 34, '#d02a5a', 7); rr(120, -170, 90, 170, 34, '#d02a5a', 7); rr(-130, -140, 260, 110, 30, '#ff5a8a', 7); for (const s of [-1, 1]) rr(s * 150 - 14, -10, 28, 20, 4, '#5a2a10', 4); for (let i = 0; i < 3; i++) circ(-80 + i * 80, -230, 9, '#ffd23a', 3); X.restore(); }
function obPlantBig(t, x, y) { X.save(); X.translate(x, y); for (let i = -3; i <= 3; i++) { X.save(); X.translate(0, -120); X.rotate(i * 0.32 + Math.sin(t * 1.5 + i) * 0.03); ell(0, -110, 30, 110, i % 2 ? '#2aa84a' : '#4ad86a', 5); line(0, -20, 0, -200, '#1a7a3a', 3); X.restore(); } poly([-80, -130, 80, -130, 60, 0, -60, 0], '#ff8a3a', 7); rr(-90, -150, 180, 30, 8, '#ffa04a', 6); X.restore(); }
function obTelescope(t, x, y) { X.save(); X.translate(x, y); line(0, -260, -90, 0, '#6a4a2a', 12); line(0, -260, 90, 0, '#6a4a2a', 12); line(0, -260, 0, 0, '#6a4a2a', 10); X.translate(0, -270); X.rotate(-0.55); rr(-150, -34, 300, 68, 30, '#4ad8ff', 7); rr(110, -44, 60, 88, 16, '#ffd23a', 6); rr(-170, -22, 40, 44, 10, '#2a2a5a', 5); circ(0, 0, 18, '#ff4a6a', 5); X.restore(); }
function obChest(x, y) { X.save(); X.translate(x, y); rr(-150, -170, 300, 170, 14, '#7a3ae0', 7); rr(-160, -200, 320, 50, 18, '#9a5af0', 7); for (const s of [-1, 1]) obStar(s * 80, -90, 30, '#ffd23a', 4); rr(-20, -170, 40, 44, 6, '#ffd23a', 4); X.restore(); }
function obRocket(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); poly([-26, 0, -26, -90, 0, -140, 26, -90, 26, 0], '#ffffff', 5); poly([-26, -20, -50, 8, -26, 0], '#ff4a6a', 4); poly([26, -20, 50, 8, 26, 0], '#ff4a6a', 4); circ(0, -80, 14, '#4ad8ff', 4); poly([-26, -90, 0, -140, 26, -90], '#ff4a6a', 5); X.restore(); }
// Grim's gadget bench with a pegboard of tools; o.sheet = the vortex cannon still covered (0..1 on the bench side)
function obBench(t, x, y, o) {
  X.save(); X.translate(x, 0);
  rr(-260, 760, 520, 360, 10, '#3a3a4a', 7); for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) circ(-230 + c * 57, 790 + r * 56, 5, '#22222e', 0);
  line(-200, 820, -150, 980, '#c0c0d0', 12); rr(-214, 800, 40, 40, 6, '#ff4a6a', 4); line(-60, 820, -60, 980, '#ffd23a', 10); ell(-60, 990, 30, 14, '#8a8a9a', 5); X.save(); X.translate(80, 900); X.rotate(0.4); rr(-12, -90, 24, 140, 6, '#ff9a3a', 5); rr(-36, -110, 72, 36, 8, '#c0c0d0', 5); X.restore(); circ(190, 900, 50, null, 10, '#4ad8ff');
  // table
  rr(-300, y - 300, 600, 40, 8, '#8a5a2a', 7); for (const s of [-1, 1]) rr(s * 260 - 18, y - 262, 36, 262, 6, '#6a4220', 6);
  // gadgets on the table: a radio with antenna, a lamp, a box of springs
  rr(-260, y - 400, 150, 100, 14, '#ff4a6a', 6); circ(-220, y - 350, 26, '#ffd23a', 5); line(-140, y - 400, -110, y - 500, OL, 5); circ(-110, y - 500, 10, '#ff4a6a', 4);
  X.save(); X.translate(220, y - 300); line(0, 0, -40, -150, OL, 8); poly([-90, -160, 10, -160, -20, -220, -60, -220], '#7dff7a', 6); withAlpha(0.25 + 0.1 * Math.sin(t * 6), () => poly([-90, -160, 10, -160, 60, -20, -140, -20], '#fff6a0', 0)); X.restore();
  rr(-60, y - 370, 120, 70, 8, '#ffd23a', 6); for (let i = 0; i < 4; i++) { X.beginPath(); for (let a = 0; a < 16; a += 0.4) X.lineTo(-40 + i * 26 + Math.cos(a) * 9, y - 380 - a * 3); X.strokeStyle = '#c0c0d0'; X.lineWidth = 4; X.stroke(); }
  X.restore();
}

// ------------------------------- floor ----------------------------------------
function obFloor(cam) {
  const y0 = OB.wallBase, y1 = 2700, k = 0.5;
  X.fillStyle = lgrad(0, y0, 0, 1900, ['#d8904a', '#c07a38']); X.fillRect(OB.left - 1500, y0, OB.right - OB.left + 3000, 1400);
  const PX = (x, y) => x + (x - cam.x) * k * (y - y0) / (y1 - y0);
  for (let x = OB.left - 1400; x < OB.right + 1400; x += 160) { X.beginPath(); X.moveTo(x, y0); X.lineTo(PX(x, 2100), 2100); X.strokeStyle = 'rgba(100,45,10,.45)'; X.lineWidth = 4; X.stroke(); }
  for (const y of [1520, 1610, 1720, 1860]) line(OB.left - 1500, y, OB.right + 1500, y, 'rgba(100,45,10,.3)', 3);
  for (let i = 0; i < 60; i++) { const x = OB.left - 1300 + i * 97, y = 1500 + (i * 61) % 420; ell(PX(x, y), y, 16, 4, 'rgba(110,50,15,.35)', 0); }
  // scattered toys in floor perspective (several depths, in front of the action lane)
  for (let x = OB.left - 700, i = 0; x < OB.right + 700; x += 210, i++) {
    const y = i % 2 ? 1700 : 1860, cx = PX(x + 70 * hash(i * 3), y), c = OB_COL[i % 7], c2 = OB_COL[(i + 3) % 7], kind = i % 5;
    if (kind === 0) { rr(cx - 34, y - 60, 68, 60, 8, c, 5); obStar(cx, y - 30, 16, '#ffffff', 3); rr(cx + 20, y - 44, 50, 44, 6, c2, 5); }
    else if (kind === 1) { circ(cx, y - 34, 34, c, 5); X.beginPath(); X.arc(cx, y - 34, 34, -0.6, 0.6); X.lineTo(cx, y - 34); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); ell(cx - 12, y - 48, 9, 5, 'rgba(255,255,255,.6)', 0, -0.5); }
    else if (kind === 2) { rr(cx - 60, y - 44, 120, 30, 12, c, 5); rr(cx - 34, y - 66, 60, 26, 8, '#8ad8ff', 4); for (const s2 of [-1, 1]) circ(cx + s2 * 36, y - 12, 14, '#3a3a4a', 4); }
    else if (kind === 3) { X.save(); X.translate(cx, y - 26); obStar(0, 0, 34, c, 5); X.restore(); }
    else { for (let k = 0; k < 3; k++) rr(cx - 40 + k * 4, y - 22 - k * 20, 80, 20, 4, OB_COL[(i + k) % 7], 4); }
  }
  line(OB.left - 1500, y0, OB.right + 1500, y0, OL, 5);
}
// round space rug (rings + stars); dx slides it (the rug pull)
function obRug(x, w, cam, t, flap = 0) {
  const yc = OB.lane + 6, ry = 66, k = 0.5 * (yc - OB.wallBase) / (2700 - OB.wallBase), cx = x + (x - cam.x) * k * 0.5;
  X.save(); X.translate(cx, yc); if (flap) { X.rotate(flap * 0.06 * Math.sin(t * 30)); X.scale(1, 1 + flap * 0.3 * Math.sin(t * 24)); }
  for (const [f, c] of [[1, '#2a2a8a'], [0.82, '#ff8a3a'], [0.64, '#4ad8ff'], [0.46, '#ffd23a'], [0.28, '#ff4a8a']]) ell(0, 0, w / 2 * f, ry * f, c, f === 1 ? 6 : 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; obStar(Math.cos(a) * w * 0.41, Math.sin(a) * ry * 0.9, 9, '#ffffff', 0); }
  X.restore();
}

// ------------------------------- props --------------------------------------------
// glowing mystery egg: (x, y) = bottom centre; crack 0..1, glow 0..1, rot around the bottom
function obEgg(x, y, s = 1, rot = 0, t = 0, o = {}) {
  const glow = o.glow != null ? o.glow : 0.5 + 0.25 * Math.sin(t * 5);
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  withAlpha(0.35 * glow, () => { circ(0, -70, 110, '#a0f0ff', 0); }); withAlpha(0.25 * glow, () => circ(0, -70, 150, '#c8a0ff', 0));
  if (!o.top) { X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(68, 0, 70, -80, 50, -110); X.bezierCurveTo(30, -150, -30, -150, -50, -110); X.bezierCurveTo(-70, -80, -68, 0, 0, 0); X.closePath();
    sty(lgrad(-60, 0, 60, 0, ['#fff6e0', '#ffffff', '#ffe8c0']), 7); X.fill(); X.stroke();
    for (const [sx, sy, r, c] of [[-28, -40, 14, '#b48aff'], [22, -90, 11, '#4ad8ff'], [30, -30, 9, '#ff8af0'], [-20, -105, 8, '#7dff7a'], [-38, -78, 7, '#ffd23a']]) ell(sx, sy, r, r * 0.85, c, 3);
    ell(-24, -96, 10, 22, 'rgba(255,255,255,.75)', 0, 0.4);
    if (o.crack > 0) { X.beginPath(); const n = Math.ceil(o.crack * 7); X.moveTo(-58, -70); for (let i = 1; i <= n; i++) X.lineTo(-58 + i * 16.5, -70 + (i % 2 ? -14 : 8)); X.strokeStyle = OL; X.lineWidth = 5; X.stroke(); if (o.crack > 0.6) withAlpha((o.crack - 0.6) * 2.5, () => { X.beginPath(); X.moveTo(-58, -70); for (let i = 1; i <= 7; i++) X.lineTo(-58 + i * 16.5, -70 + (i % 2 ? -14 : 8)); X.strokeStyle = '#fff8a0'; X.lineWidth = 3; X.stroke(); }); }
  }
  X.restore();
}
// open shell halves: bottom cup and flying cap
function obShellBottom(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-60, -70); for (let i = 1; i <= 7; i++) X.lineTo(-60 + i * 17, -70 + (i % 2 ? -14 : 8)); X.bezierCurveTo(70, -30, 60, 0, 0, 0); X.bezierCurveTo(-60, 0, -70, -30, -60, -70); X.closePath(); sty('#fff6e0', 7); X.fill(); X.stroke(); ell(-28, -40, 14, 12, '#b48aff', 3); ell(30, -30, 9, 8, '#ff8af0', 3); X.restore(); }
function obShellTop(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.moveTo(-58, 0); for (let i = 1; i <= 7; i++) X.lineTo(-58 + i * 16.5, (i % 2 ? -14 : 8)); X.bezierCurveTo(50, -40, 30, -80, 0, -80); X.bezierCurveTo(-30, -80, -60, -40, -58, 0); X.closePath(); sty('#fff6e0', 7); X.fill(); X.stroke(); ell(22, -20, 11, 9, '#4ad8ff', 3); ell(-20, -35, 8, 7, '#7dff7a', 3); X.restore(); }
// wooden cradle on rockers: (x, y) floor point; rock = angle
function obCradle(x, y, rock = 0, front = false) {
  X.save(); X.translate(x, y); X.rotate(rock);
  if (!front) { X.beginPath(); X.arc(0, -260, 250, Math.PI * 0.32, Math.PI * 0.68); X.strokeStyle = OL; X.lineWidth = 18; X.stroke(); X.strokeStyle = '#ffd23a'; X.lineWidth = 10; X.stroke(); rr(-130, -110, 260, 40, 16, '#ff8af0', 5); return X.restore(); }
  X.beginPath(); X.moveTo(-150, -110); X.quadraticCurveTo(-150, -10, 0, -14); X.quadraticCurveTo(150, -10, 150, -110); X.closePath(); sty('#c8743a', 7); X.fill(); X.stroke();
  for (let i = -2; i <= 2; i++) line(i * 50, -100, i * 50, -30, 'rgba(90,40,10,.5)', 5); obStar(0, -64, 18, '#ffd23a', 4);
  X.restore();
}
// purple beanbag; squash sy
function obBeanbag(x, y, s = 1, rot = 0, sq = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * (1 + sq), s * (1 - sq)); X.beginPath(); X.moveTo(-120, 0); X.bezierCurveTo(-140, -120, -40, -170, 10, -160); X.bezierCurveTo(90, -150, 140, -90, 120, 0); X.closePath(); sty('#9a4af0', 7); X.fill(); X.stroke(); ell(-40, -110, 30, 16, 'rgba(255,255,255,.35)', 0, -0.4); line(-10, -150, 10, -60, 'rgba(60,10,120,.5)', 5); X.restore(); }
// loose items that the vortex sucks in (drawn centred)
function obItem(kind, x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (kind === 'book') { rr(-34, -46, 68, 92, 6, '#ff4a6a', 5); rr(-26, -38, 52, 76, 3, '#ffd0d8', 0); line(-18, -20, 18, -20, '#ff4a6a', 4); }
  else if (kind === 'book2') { rr(-34, -46, 68, 92, 6, '#4ad8ff', 5); obStar(0, 0, 18, '#ffd23a', 3); }
  else if (kind === 'frame') { rr(-60, -70, 120, 140, 8, '#ffd23a', 6); rr(-44, -54, 88, 108, 3, '#8ad8ff', 4); circ(0, 0, 26, '#ff8a3a', 4); }
  else if (kind === 'pot') { for (let i = -2; i <= 2; i++) { X.save(); X.translate(0, -40); X.rotate(i * 0.35); ell(0, -50, 16, 50, i % 2 ? '#2aa84a' : '#4ad86a', 4); X.restore(); } poly([-50, -50, 50, -50, 38, 30, -38, 30], '#ff8a3a', 6); rr(-58, -62, 116, 22, 6, '#ffa04a', 5); }
  else if (kind === 'shade') { poly([-50, -40, 50, -40, 80, 40, -80, 40], '#ffd23a', 6); line(-60, 20, 60, 20, '#ff8a3a', 6); }
  else if (kind === 'slipper') { ell(0, 0, 60, 26, '#ff8af0', 6); ell(-14, -8, 30, 16, '#ffffff', 4); circ(28, -14, 14, '#ffffff', 4); }
  else if (kind === 'planet') { circ(0, 0, 40, '#ff9a3a', 6); X.beginPath(); X.ellipse(0, 0, 66, 16, -0.3, 0.15, Math.PI - 0.15); X.strokeStyle = '#ffd23a'; X.lineWidth = 9; X.stroke(); }
  else if (kind === 'rocket') obRocket(0, 60, 0.8, 0);
  else if (kind === 'grabber') obGrabberIdle(0, 0);
  X.restore();
}
// planet mobile hanging from the ceiling; skip lists pieces already gone
function obMobile(t, x, y, gone) { line(x, OB.ceil, x, y, OL, 4); X.save(); X.translate(x, y); X.rotate(Math.sin(t * 0.8) * 0.06); line(-180, 0, 180, 0, '#c8743a', 8); line(-180, 0, -180, 90, OL, 3); line(0, 0, 0, 140, OL, 3); line(180, 0, 180, 70, OL, 3); circ(-180, 120, 34, '#4ad8ff', 5); circ(0, 170, 30, '#ff4a6a', 5); if (!gone) { circ(180, 110, 40, '#ff9a3a', 6); X.beginPath(); X.ellipse(180, 110, 66, 16, -0.3, 0.15, Math.PI - 0.15); X.strokeStyle = '#ffd23a'; X.lineWidth = 9; X.stroke(); } X.restore(); }
// floor lamp (shade may be gone)
function obLamp(t, x, y, shade = true) { X.save(); X.translate(x, y); ell(0, -6, 60, 14, '#6a4a2a', 5); line(0, -10, 0, -420, '#6a4a2a', 10); if (shade) { withAlpha(0.2, () => poly([-50, -420, 50, -420, 160, 0, -160, 0], '#fff6a0', 0)); poly([-50, -460, 50, -460, 80, -380, -80, -380], '#ffd23a', 6); line(-60, -400, 60, -400, '#ff8a3a', 6); } else circ(0, -430, 16, '#fff6a0', 4); X.restore(); }

// ------------------------------- grabber arm --------------------------------------
// handle at (hx, hy); claw at (tx, ty); open 0..1. Accordion (scissor) between.
function obGrabber(hx, hy, tx, ty, open = 0) {
  const dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), n = Math.max(2, Math.round(L / 70)), w = clamp(26 * 70 / Math.max(70, L / n * 1.0), 10, 30);
  X.save(); X.translate(hx, hy); X.rotate(a);
  for (const sgn of [-1, 1]) { X.beginPath(); for (let i = 0; i <= n; i++) X.lineTo(i * L / n, sgn * (i % 2 ? w : -w)); X.strokeStyle = OL; X.lineWidth = 12; X.stroke(); X.strokeStyle = '#c0c0d0'; X.lineWidth = 6; X.stroke(); }
  for (let i = 0; i <= n; i++) circ(i * L / n, 0, 5, '#ff4a6a', 3);
  rr(-40, -24, 60, 48, 10, '#ff4a6a', 6); rr(-56, -10, 24, 50, 6, '#ffd23a', 5);
  X.translate(L, 0); for (const s of [-1, 1]) { X.save(); X.rotate(s * (0.25 + 0.6 * open)); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(50, s * 10, 70, s * 40); X.strokeStyle = OL; X.lineWidth = 14; X.stroke(); X.strokeStyle = '#ffd23a'; X.lineWidth = 7; X.stroke(); X.restore(); }
  circ(0, 0, 16, '#ff4a6a', 5);
  X.restore();
}
function obGrabberIdle(x, y, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); obGrabber(-60, 0, 60, 0, 0.2); X.restore(); }

// ------------------------------- vortex cannon ------------------------------------
// (x, y) floor point. o: face (-1..1, scaleX: <0 points left), power 0..1, bulge 0..1, red 0..1, lever 0..1,
// sheet 0..1 (covered), shake px, inside(fn) draws what is trapped in the jar (jar centre at 0,0 local).
const OBC = { jarY: -250, jarR: 125, mouth: 250 };
function obCannonMouth(x, y, face) { return [x + face * OBC.mouth, y + OBC.jarY]; }
function obCannon(x, y, o = {}, t = 0) {
  const f = o.face == null ? -1 : o.face, sh = o.shake ? (hash(Math.floor(t * 60)) - 0.5) * o.shake : 0;
  X.save(); X.translate(x + sh, y);
  if (o.sheet >= 1) { X.beginPath(); X.moveTo(-230, 0); X.bezierCurveTo(-250, -260, -160, -420, 0, -420); X.bezierCurveTo(160, -420, 250, -260, 230, 0); X.closePath(); sty('#e8e0f0', 7); X.fill(); X.stroke(); for (const dx of [-120, 0, 120]) line(dx, -360 + Math.abs(dx) * 0.6, dx * 1.2, -10, 'rgba(120,100,150,.4)', 5); X.restore(); return; }
  // cart + wheels
  rr(-190, -120, 380, 80, 16, '#ff4a6a', 7); for (let i = 0; i < 4; i++) circ(-140 + i * 93, -80, 8, '#ffd23a', 3);
  for (const s of [-1, 1]) { circ(s * 130, -38, 40, '#3a3a4a', 7); circ(s * 130, -38, 15, '#c0c0d0', 4); }
  // lever (back side) and big button
  X.save(); X.translate(-f * 150, -120); X.rotate(-f * (-0.6 + 1.2 * (o.lever || 0))); line(0, 0, 0, -120, OL, 12); line(0, 0, 0, -120, '#c0c0d0', 6); circ(0, -126, 20, '#ffd23a', 5); X.restore();
  rr(f * 60 - 34, -150, 68, 32, 10, '#3a3a4a', 5); ell(f * 60, -150, 26, 12 * (o.button ? 0.5 : 1), '#ff2a3a', 4);
  // funnel horn toward the face side
  X.save(); X.scale(f < 0 ? -1 : 1, 1); const fs = Math.max(0.05, Math.abs(f)); X.scale(fs, 1);
  const my = OBC.jarY, bulge = 1 + 0.18 * (o.bulge || 0);
  poly([90, my - 50, OBC.mouth, my - 100 * bulge, OBC.mouth, my + 100 * bulge, 90, my + 50], '#ffd23a', 7);
  for (let k = 0; k < 3; k++) line(130 + k * 40, my - 60 - k * 12, 130 + k * 40, my + 60 + k * 12, 'rgba(160,90,0,.4)', 5);
  ell(OBC.mouth, my, 24, 100 * bulge, '#1a0a30', 7);
  if (o.power > 0) withAlpha(o.power, () => { X.save(); X.beginPath(); X.ellipse(OBC.mouth, my, 22, 96 * bulge, 0, 0, TAU); X.clip(); for (let k = 0; k < 4; k++) { const a = t * 18 + k * 1.57; ell(OBC.mouth, my + Math.sin(a) * 60, 16, 18, '#b48aff', 0); } X.restore(); });
  X.restore();
  // glass jar with a swirling mini black hole
  const R = OBC.jarR * (1 + 0.12 * (o.bulge || 0)), jy = OBC.jarY;
  rr(-80, jy + R - 30, 160, 50, 10, '#c0c0d0', 6);
  X.save(); X.beginPath(); X.arc(0, jy, R, 0, TAU); X.clip(); X.fillStyle = lgrad(0, jy - R, 0, jy + R, ['#1a0a40', '#2a1060', '#140830']); X.fillRect(-R, jy - R, 2 * R, 2 * R);
  for (let i = 0; i < 16; i++) circ(-R + hash(i * 3) * 2 * R, jy - R + hash(i * 5 + 2) * 2 * R, 2 + 2 * hash(i), '#ffffff', 0);
  const pw = o.power || 0, spin = (o.spinT != null ? o.spinT : t) * (4 + 14 * pw);
  for (let arm = 0; arm < 3; arm++) { X.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, a = spin + arm * TAU / 3 + u * 4.2, r = R * 0.95 * (1 - u) + 8; X.lineTo(Math.cos(a) * r, jy + Math.sin(a) * r); } X.strokeStyle = arm === 1 ? '#ff6af0' : '#8a6aff'; X.lineWidth = 10 + 8 * pw; X.stroke(); }
  circ(0, jy, 26 + 10 * pw, '#000000', 0); X.beginPath(); X.arc(0, jy, 30 + 10 * pw, 0, TAU); X.strokeStyle = '#ffb0ff'; X.lineWidth = 4; X.stroke();
  if (o.inside) { X.save(); X.translate(0, jy); o.inside(); X.restore(); }
  if (o.red > 0) withAlpha(o.red * 0.5, () => circ(0, jy, R, '#ff2a2a', 0));
  X.restore();
  X.beginPath(); X.arc(0, jy, R, 0, TAU); sty(null, 8); X.stroke(); ell(-R * 0.45, jy - R * 0.5, R * 0.18, R * 0.32, 'rgba(255,255,255,.45)', 0, 0.6);
  rr(-70, jy - R - 24, 140, 34, 10, '#c0c0d0', 6);
  // the cord out of the back
  X.restore();
  if (o.sheet > 0 && o.sheet < 1) {} // (sheet flying is drawn by the episode)
}
// a sheet flying off (k 0..1)
function obSheetFly(x, y, k) { if (k <= 0 || k >= 1) return; X.save(); X.translate(x + 300 * k, y - 420 - 260 * Math.sin(k * Math.PI)); X.rotate(k * 2); withAlpha(1 - k * 0.6, () => { X.beginPath(); X.moveTo(-180, 0); X.quadraticCurveTo(0, -80 - 60 * Math.sin(k * 9), 180, 0); X.quadraticCurveTo(0, 60, -180, 0); sty('#e8e0f0', 7); X.fill(); X.stroke(); }); X.restore(); }

// ------------------------------- star baby ----------------------------------------
// tiny new creature hatched from the egg: (x, y) = bottom centre; o: ex ('happy', 'blink', 'giggle', 'wow'), wing, f (-1/1), sq
function obBaby(x, y, s = 1, t = 0, o = {}) {
  const R = 46, f = o.f || 1, sq = o.sq || 0;
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(s * f * (1 + sq), s * (1 - sq));
  withAlpha(0.3, () => circ(0, -R, R * 1.6, '#c8f4ff', 0));
  const wing = o.wing != null ? o.wing : Math.sin(t * 9) * 0.5;
  for (const sg of [-1, 1]) { X.save(); X.translate(sg * R * 0.85, -R * 1.05); X.rotate(sg * (-0.4 - 0.6 * wing)); ell(sg * 22, -6, 26, 14, '#ffffff', 5); X.restore(); }
  ell(0, -R, R, R, rgrad(0, -R, R, ['#e8fcff', '#8ad8ff', '#4ab0f0']), 6);
  ell(-R * 0.35, -R * 1.5, R * 0.22, R * 0.13, 'rgba(255,255,255,.8)', 0, -0.5);
  // little star tuft on top
  X.save(); X.translate(0, -2 * R - 6); X.rotate(Math.sin(t * 4) * 0.15); line(0, 14, 0, 0, OL, 4); obStar(0, -10, 18, '#ffd23a', 4); withAlpha(0.4 + 0.3 * Math.sin(t * 6), () => circ(0, -10, 26, '#fff6a0', 0)); X.restore();
  // face
  const ex = o.ex || 'happy', eyY = -R * 1.05;
  if (ex === 'blink' || ex === 'giggle') for (const sg of [-1, 1]) { X.beginPath(); X.arc(sg * 16, eyY + 2, 9, Math.PI * 1.1, Math.PI * 1.9); sty(null, 5); X.stroke(); }
  else for (const sg of [-1, 1]) { ell(sg * 16, eyY, 11, ex === 'wow' ? 15 : 13, '#1a1030', 0); circ(sg * 16 + 4, eyY - 5, 4, '#ffffff', 0); }
  ell(-30, -R * 0.75, 9, 5, 'rgba(255,120,160,.6)', 0); ell(30, -R * 0.75, 9, 5, 'rgba(255,120,160,.6)', 0);
  if (ex === 'wow') ell(0, -R * 0.62, 7, 9, '#ff6a8a', 4);
  else { X.beginPath(); X.moveTo(-10, -R * 0.68); X.quadraticCurveTo(0, -R * (ex === 'giggle' ? 0.45 : 0.55), 10, -R * 0.68); X.closePath(); sty('#ff6a8a', 4); X.fill(); X.stroke(); }
  for (const sg of [-1, 1]) ell(sg * 18, -4, 14, 8, '#ffb040', 4);
  X.restore();
}
// sparkle burst (hatching)
function obSparkles(x, y, t0, t, n = 10, r = 160) { const k = (t - t0) / 0.8; if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + 0.3; withAlpha(1 - k, () => obStar(x + Math.cos(a) * r * E.o(k), y + Math.sin(a) * r * E.o(k) * 0.8, 16 * (1 - k * 0.5), OB_COL[i % 7], 3)); } }
function obHeart(x, y, s, col = '#ff4a8a') { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, 12); X.bezierCurveTo(-30, -8, -16, -30, 0, -14); X.bezierCurveTo(16, -30, 30, -8, 0, 12); sty(col, 4); X.fill(); X.stroke(); X.restore(); }
