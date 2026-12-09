'use strict';
// ---------------------------------------------------------------------------
// props.js — reusable interactive objects
// ---------------------------------------------------------------------------

// Cupcake. (x,y) = bottom centre. part: 'full' | 'L' | 'R'. bites: 0..3
function cupcake(x, y, s = 1, o = {}) {
  const { rot = 0, cherry = true, part = 'full', bites = 0, glow = 0, t = 0 } = o;
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (glow > 0) withAlpha(glow * (0.6 + 0.2 * Math.sin(t * 8)), () => { const g = X.createRadialGradient(0, -90, 10, 0, -90, 190); g.addColorStop(0, 'rgba(255,240,160,.9)'); g.addColorStop(1, 'rgba(255,240,160,0)'); X.fillStyle = g; X.fillRect(-200, -290, 400, 400); });
  X.save();
  if (part !== 'full') { X.beginPath(); if (part === 'L') X.rect(-200, -300, 196, 320); else X.rect(4, -300, 196, 320); X.clip(); }
  if (bites > 0) { // bite marks: clip out circles on the top-right
    X.beginPath(); X.rect(-300, -400, 600, 500);
    for (let i = 0; i < bites; i++) { const bx = 55 - i * 26, by = -120 + i * 18; X.moveTo(bx + 46, by); X.arc(bx, by, 46, 0, TAU, true); }
    X.clip('evenodd');
  }
  // wrapper
  poly([-62, -72, 62, -72, 46, 0, -46, 0], lgrad(0, -72, 0, 0, ['#ff7aa8', '#e2457a']), 7);
  for (let i = -2; i <= 2; i++) line(i * 22, -68, i * 17, -4, 'rgba(120,20,60,.45)', 4);
  // frosting swirl (3 tiers)
  const fr = lgrad(0, -170, 0, -60, ['#fffaf2', '#ffd9ea', '#ffb8d6']);
  ell(0, -86, 76, 30, fr, 7); ell(0, -116, 58, 26, fr, 7); ell(0, -142, 38, 22, fr, 7);
  X.beginPath(); X.moveTo(-10, -158); X.quadraticCurveTo(6, -186, 16, -160); sty(fr, 6); X.fill(); X.stroke();
  ell(-26, -124, 16, 7, 'rgba(255,255,255,.8)', 0, -0.3); ell(-34, -94, 20, 7, 'rgba(255,255,255,.7)', 0, -0.2);
  // sprinkles
  const cols = ['#4fc3f7', '#ffd54f', '#81c784', '#ba68c8', '#ff8a65'];
  for (let i = 0; i < 14; i++) { const a = i * 2.39, r = 12 + (i * 37 % 50); X.save(); X.translate(Math.cos(a) * r, -98 - (i % 3) * 22 + Math.sin(a) * 8); X.rotate(a); rr(-7, -2.5, 14, 5, 2.5, cols[i % 5], 0); X.restore(); }
  X.restore();
  // cherry
  if (cherry && part !== 'R') {
    line(2, -196, 14, -232, '#3a7a20', 5);
    ell(0, -186, 22, 21, rgrad(0, -186, 24, ['#ff8a8a', '#e01030', '#8a0018']), 6); ell(-7, -193, 6, 4, 'rgba(255,255,255,.85)', 0, -0.5);
  }
  X.restore();
}
function cherryAlone(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); line(2, -10, 14, -46, '#3a7a20', 5); ell(0, 0, 22, 21, rgrad(0, 0, 24, ['#ff8a8a', '#e01030', '#8a0018']), 6); ell(-7, -7, 6, 4, 'rgba(255,255,255,.85)', 0, -0.5); X.restore(); }

// Fishing hook at (x,y) = top eye of hook
function hook(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 34); X.arc(-14, 34, 14, 0, Math.PI, false); X.lineTo(-26, 26);
  X.strokeStyle = OL; X.lineWidth = 11; X.stroke(); X.strokeStyle = '#d8e2ea'; X.lineWidth = 5; X.stroke();
  circ(0, -4, 6, '#d8e2ea', 4); X.restore();
}
// Fishing line from rod tip to hook with sag
function fishingLine(x0, y0, x1, y1, sag = 40) {
  X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineWidth = 3.5; X.stroke();
}
// Rod drawn from handle (hx,hy) towards angle with length L and bend
function rod(hx, hy, ang, L = 520, bend = 0) {
  const tx = hx + Math.cos(ang) * L, ty = hy + Math.sin(ang) * L;
  const mx = (hx + tx) / 2 - Math.sin(ang) * bend, my = (hy + ty) / 2 + Math.cos(ang) * bend;
  X.beginPath(); X.moveTo(hx, hy); X.quadraticCurveTo(mx, my, tx, ty); X.strokeStyle = OL; X.lineWidth = 15; X.stroke(); X.strokeStyle = '#8a5a2a'; X.lineWidth = 8; X.stroke();
  // handle grip + reel
  const gx = hx - Math.cos(ang) * 30, gy = hy - Math.sin(ang) * 30;
  line(gx, gy, hx + Math.cos(ang) * 40, hy + Math.sin(ang) * 40, OL, 19); line(gx, gy, hx + Math.cos(ang) * 40, hy + Math.sin(ang) * 40, '#3a2a2a', 12);
  circ(hx + Math.cos(ang) * 60 + Math.sin(ang) * 18, hy + Math.sin(ang) * 60 - Math.cos(ang) * 18, 16, '#c0c8d0', 5);
  // tip ring
  circ(tx, ty, 5, '#d8e2ea', 3);
  // quadratic point for tip reporting
  return { x: tx, y: ty };
}

function bananaPeel(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const yel = lgrad(0, -50, 0, 10, ['#fff27a', '#f5c518']);
  X.beginPath(); X.moveTo(-8, -40); X.quadraticCurveTo(-50, -30, -66, 6); X.quadraticCurveTo(-40, -2, -6, -10); X.closePath(); sty(yel, 6); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(8, -40); X.quadraticCurveTo(50, -30, 68, 8); X.quadraticCurveTo(40, -2, 6, -10); X.closePath(); sty(yel, 6); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-6, -44); X.quadraticCurveTo(-14, 0, -30, 12); X.lineTo(28, 12); X.quadraticCurveTo(14, 0, 6, -44); X.closePath(); sty(yel, 6); X.fill(); X.stroke();
  rr(-6, -60, 12, 20, 4, '#6a4a1a', 5);
  X.restore();
}

// Round trampoline: (x, groundY); dip = bed depression in px
function trampoline(x, gy, dip = 0, part = 'all') {
  const top = gy - 210, rx = 250, ry = 52;
  if (part !== 'front') {
    for (const lx of [-200, 200, -90, 90]) { const back = Math.abs(lx) < 100; line(x + lx, top + (back ? -20 : 25), x + lx * 1.02, gy + (back ? -12 : 0), back ? '#3a3a4a' : OL, back ? 14 : 18); if (!back) line(x + lx, top + 25, x + lx * 1.02, gy, '#5a6a8a', 9); }
    // bed (back half & sag)
    X.beginPath(); X.ellipse(x, top, rx - 18, ry - 8, 0, Math.PI, TAU); X.quadraticCurveTo(x, top + dip * 2, x - rx + 18, top); X.closePath();
    sty('#26263a', 6); X.fill(); X.stroke();
    ell(x, top + dip * 0.9, (rx - 60) * 0.6, (ry - 20) * 0.5, 'rgba(255,255,255,.06)', 0);
  }
  if (part !== 'back') {
    // springs + frame front
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; const fx = x + Math.cos(a) * (rx - 10), fy = top + Math.sin(a) * (ry - 4); if (Math.sin(a) < -0.2) continue; line(fx, fy, lerp(fx, x, 0.12), lerp(fy, top + dip * 0.6, 0.15), '#aab4c2', 4); }
    X.beginPath(); X.ellipse(x, top, rx, ry, 0, 0, Math.PI); X.strokeStyle = OL; X.lineWidth = 30; X.stroke(); X.strokeStyle = '#3db8ff'; X.lineWidth = 20; X.stroke();
    X.beginPath(); X.ellipse(x, top, rx, ry, 0, Math.PI, TAU); X.strokeStyle = OL; X.lineWidth = 24; X.stroke(); X.strokeStyle = '#2a8ed0'; X.lineWidth = 15; X.stroke();
    X.beginPath(); X.ellipse(x, top, rx, ry, 0, 0.3, 1.2); X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 5; X.stroke();
  }
}

// Inflatable duck ring floating. (x,y) = centre on water. part: 'back' | 'front'. def = deflation 0..1
function duckRing(x, y, part, def = 0, s = 1, t = 0, rot = 0) {
  const k = 1 - def * 0.55, rx = 150 * s, ry = 56 * s, th = 46 * s * k;
  X.save(); X.translate(x, y); X.rotate(rot);
  const a0 = part === 'back' ? Math.PI : 0, a1 = part === 'back' ? TAU : Math.PI;
  const sq = 1 - def * 0.25 * (0.5 + 0.5 * Math.sin(t * 30));
  X.scale(1, sq);
  X.beginPath(); X.ellipse(0, 0, rx, ry, 0, a0, a1); X.strokeStyle = OL; X.lineWidth = th + 12; X.stroke();
  X.strokeStyle = part === 'back' ? '#ff7a3a' : '#ff8c4a'; X.lineWidth = th; X.stroke();
  // white stripes
  for (let i = 0; i < 4; i++) { const a = a0 + (i + 0.5) / 4 * Math.PI; X.beginPath(); X.ellipse(0, 0, rx, ry, 0, a - 0.14, a + 0.14); X.strokeStyle = '#fff'; X.lineWidth = th - 2; X.stroke(); }
  X.beginPath(); X.ellipse(0, -th * 0.2, rx, ry, 0, a0 + 0.3, a1 - 0.3); X.strokeStyle = 'rgba(255,255,255,.45)'; X.lineWidth = th * 0.18; X.stroke();
  if (part === 'back') { // valve / tail at back right
    const vx = Math.cos(-0.45) * rx, vy = Math.sin(-0.45) * ry - th * 0.3;
    if (def <= 0) { rr(vx - 8, vy - 22, 16, 22, 4, '#ffe2b0', 5); }
    else circ(vx, vy - 6, 8, '#3a1a10', 4);
  }
  if (part === 'front') { // duck head on front-left
    const hx = Math.cos(0.55) * rx, hy = Math.sin(0.55) * ry;
    X.save(); X.translate(hx, hy); X.scale(k * 0.4 + 0.6, k * 0.4 + 0.6);
    rr(-22, -90, 44, 90, 20, '#ffd84a', 7);
    ell(0, -110, 44, 40, rgrad(0, -110, 44, ['#fff3a0', '#ffd23a', '#e0a400']), 7);
    poly([44, -108, 86, -98, 44, -88], "#ff8a1a", 6);
    ell(14, -120, 7, 9, "#2a1420", 0); ell(12, -123, 2.5, 2.5, "#fff", 0);
    X.restore();
  }
  X.restore();
}

// Trash bin: (x,gy) base centre; lid: {dx,dy,rot} offset when knocked off; rot tips the bin about its bottom-right
function trashBin(x, gy, o = {}) {
  const { rot = 0, lid = null, wob = 0, part = 'all', dark = 0 } = o;
  X.save(); X.translate(x, gy); X.rotate(rot); X.rotate(Math.sin(wob * 30) * 0.08 * Math.max(0, 1 - wob));
  const w0 = 95, w1 = 115, h = 300;
  if (part !== 'front') {
    // inner darkness (opening)
    ell(0, -h, w1, 30, '#120a10', 6);
    if (dark > 0) withAlpha(dark, () => ell(0, -h, w1 - 10, 24, '#000', 0));
  }
  if (part !== 'back') {
    poly([-w1, -h, w1, -h, w0, 0, -w0, 0], lgrad(-w1, 0, w1, 0, ['#6a7a88', '#c8d4de', '#8a9aa8', '#5a6a78']), 7);
    for (const yy of [-230, -150, -70]) { X.beginPath(); X.moveTo(-lerp(w1, w0, (-yy) / h * -1 + 1) + 4, yy); X.lineTo(lerp(w1, w0, 1 - (-yy) / h) - 4, yy); X.strokeStyle = 'rgba(40,50,60,.45)'; X.lineWidth = 6; X.stroke(); }
    rr(-w1 - 8, -h - 6, (w1 + 8) * 2, 18, 8, '#9aa8b4', 6);
  }
  X.restore();
  if (part !== 'back' && lid) {
    X.save(); X.translate(x + lid.dx, gy - h - 12 + lid.dy); X.rotate(lid.rot || 0);
    ell(0, 0, w1 + 14, 26, lgrad(0, -26, 0, 26, ['#d4dee6', '#7a8a98']), 7);
    rr(-34, -40, 68, 24, 10, '#9aa8b4', 6);
    X.restore();
  }
}

function sunglasses(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  line(-70, -6, 70, -6, OL, 10);
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * 10, -16); X.lineTo(sx * 70, -18); X.quadraticCurveTo(sx * 66, 22, sx * 36, 20); X.quadraticCurveTo(sx * 12, 18, sx * 10, -16); X.closePath(); sty('#151020', 7); X.fill(); X.stroke(); line(sx * 22, -6, sx * 40, 8, 'rgba(255,255,255,.55)', 6); }
  X.restore();
}
