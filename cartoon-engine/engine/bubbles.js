'use strict';
// ---------------------------------------------------------------------------
// bubbles.js — soap bubbles with faces (sprites for big crowds), bubble wand, pin, garden fork,
// firework rocket and the on-screen counter (episode: bubble-trouble).
// ---------------------------------------------------------------------------
const BUB_SPR = {};
function bubSprite(kind) {             // kind: 'happy' | 'o' | 'plain'
  if (BUB_SPR[kind]) return BUB_SPR[kind];
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), r = S / 2 - 6, m = S / 2;
  let g = x.createRadialGradient(m, m, r * 0.55, m, m, r);
  g.addColorStop(0, 'rgba(210,245,255,0.22)'); g.addColorStop(0.75, 'rgba(160,215,255,0.42)'); g.addColorStop(1, 'rgba(110,160,255,0.8)');
  x.fillStyle = g; x.beginPath(); x.arc(m, m, r, 0, TAU); x.fill();
  // iridescent rim
  const cols = ['rgba(255,120,200,.75)', 'rgba(255,220,120,.75)', 'rgba(120,255,200,.75)', 'rgba(120,180,255,.75)'];
  for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(m, m, r - 3, i * TAU / 4 + 0.3, (i + 1) * TAU / 4 + 0.3); x.strokeStyle = cols[i]; x.lineWidth = 10; x.stroke(); }
  x.beginPath(); x.arc(m, m, r, 0, TAU); x.strokeStyle = 'rgba(42,22,56,.85)'; x.lineWidth = 8; x.stroke();
  // highlights
  x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(m - r * 0.42, m - r * 0.45, r * 0.2, r * 0.11, -0.7, 0, TAU); x.fill();
  x.beginPath(); x.ellipse(m + r * 0.5, m + r * 0.42, r * 0.07, r * 0.05, -0.7, 0, TAU); x.fill();
  if (kind !== 'plain') {
    x.strokeStyle = '#2a1638'; x.fillStyle = '#2a1638'; x.lineCap = 'round'; x.lineWidth = 9;
    if (kind === 'happy') { for (const ex of [-1, 1]) { x.beginPath(); x.arc(m + ex * r * 0.3, m + 2, r * 0.12, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); } x.beginPath(); x.arc(m, m + r * 0.18, r * 0.12, 0.15, Math.PI - 0.15); x.stroke(); }
    else { for (const ex of [-1, 1]) { x.beginPath(); x.arc(m + ex * r * 0.3, m - 2, r * 0.075, 0, TAU); x.fill(); } x.beginPath(); x.ellipse(m, m + r * 0.25, r * 0.07, r * 0.1, 0, 0, TAU); x.fill(); }
    x.fillStyle = 'rgba(255,120,160,.35)'; for (const ex of [-1, 1]) { x.beginPath(); x.ellipse(m + ex * r * 0.5, m + r * 0.15, r * 0.11, r * 0.06, 0, 0, TAU); x.fill(); }
  }
  return (BUB_SPR[kind] = c);
}
function bubDraw(x, y, r, kind = 'happy', a = 1) { if (r <= 0.5 || a <= 0) return; const s = bubSprite(kind); X.save(); X.globalAlpha *= a; X.drawImage(s, x - r, y - r, r * 2, r * 2); X.restore(); }
// face for a big bubble, drawn separately (so something can sit inside it)
function bubFace(x, y, r, open = 0, look = [0, 0]) {
  const ey = y - r * 0.45, er = r * 0.09;
  for (const ex of [-1, 1]) {
    const cx = x + ex * r * 0.26;
    if (open < 0.5) { X.beginPath(); X.arc(cx, ey + 4, er * 1.3, Math.PI * 1.15, Math.PI * 1.85); X.strokeStyle = OL; X.lineWidth = Math.max(4, r * 0.025); X.lineCap = 'round'; X.stroke(); }
    else { ell(cx, ey, er * 1.25, er * 1.45, '#ffffff', Math.max(4, r * 0.02)); circ(cx + look[0] * er * 0.5, ey + look[1] * er * 0.5, er * 0.7, '#1a1020', 0); circ(cx + look[0] * er * 0.5 + er * 0.25, ey + look[1] * er * 0.5 - er * 0.3, er * 0.22, '#fff', 0); }
  }
  X.beginPath(); X.arc(x, ey + r * 0.16, r * 0.09, 0.2, Math.PI - 0.2); X.strokeStyle = OL; X.lineWidth = Math.max(4, r * 0.025); X.stroke();
  withAlpha(0.35, () => { for (const ex of [-1, 1]) ell(x + ex * r * 0.42, ey + r * 0.12, r * 0.08, r * 0.045, '#ff7aa0', 0); });
}
function bubBurst(x, y, r, t0, t) {
  const k = (t - t0) / 0.35; if (k <= 0 || k >= 1) return;
  X.save(); X.globalAlpha *= 1 - k; X.beginPath(); X.arc(x, y, r * (1 + k * 0.8), 0, TAU); X.strokeStyle = 'rgba(200,240,255,.95)'; X.lineWidth = 10 * (1 - k) + 2; X.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.3; circ(x + Math.cos(a) * r * (1 + k * 1.4), y + Math.sin(a) * r * (1 + k * 1.4), 7 * (1 - k) + 2, 'rgba(180,230,255,.95)', 0); }
  X.restore();
}

// held tools: hp = hand positions in the character's local px, i = hand index
const TOOL = {
  wand: i => hp => { const [x, y] = hp[i]; line(x, y, x + 38, y - 34, '#ff7ab8', 7); X.beginPath(); X.arc(x + 52, y - 48, 20, 0, TAU); X.strokeStyle = OL; X.lineWidth = 9; X.stroke(); X.strokeStyle = '#ff7ab8'; X.lineWidth = 5; X.stroke(); withAlpha(0.35, () => circ(x + 52, y - 48, 16, '#bfeaff', 0)); },
  pin: i => hp => { const [x, y] = hp[i], a = Math.atan2(y + 8, x); X.save(); X.translate(x, y); X.rotate(a); line(0, 0, 86, 0, OL, 9); line(0, 0, 86, 0, '#dfe6ef', 5); circ(-4, 0, 13, '#e8203a', 5); X.restore(); },
  fork: i => hp => { const [x, y] = hp[i], a = Math.atan2(y + 8, x); X.save(); X.translate(x, y); X.rotate(a); rr(-60, -8, 170, 16, 6, '#b8783a', 5); rr(104, -30, 14, 60, 4, '#9aa6b4', 4); for (const yy of [-26, -9, 9, 26]) rr(112, yy - 4, 62, 8, 3, '#c8d0da', 3); X.restore(); },
};
function rocketDraw(x, y, rot = 0, flame = 0, t = 0) {        // (x, y) = top of the rocket where the rider sits
  X.save(); X.translate(x, y); X.rotate(rot);
  if (flame > 0) { for (let i = 0; i < 6; i++) { const k = (t * 9 + i / 6) % 1; withAlpha(flame * (1 - k), () => circ(Math.sin(i * 2 + t * 30) * 14, 250 + k * 220, 34 * (1 - k) + 10, i % 2 ? '#ffd24a' : '#ff7a2a', 0)); } poly([-26, 232, 26, 232, 0, 232 + 120 * flame], '#ffe86a', 4); }
  poly([-46, 150, -70, 232, -30, 212], '#2a8adf', 5); poly([46, 150, 70, 232, 30, 212], '#2a8adf', 5);
  rr(-40, 20, 80, 200, 14, '#f4f0e8', 6); for (const yy of [70, 130]) rr(-40, yy, 80, 24, 0, '#e8343a', 5);
  poly([-40, 22, 40, 22, 0, -40], '#e8343a', 6); circ(0, 100, 16, '#9fe0ff', 5);
  X.restore();
}
// counter in screen space: bubble icon + number (no words); pulse 0..1
function counterHUD(n, pulse = 0, a = 1) {
  if (a <= 0) return;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = a;
  const s = 1 + 0.28 * pulse, txt = n.toLocaleString('en-US');
  X.translate(W / 2, 210); X.scale(s, s);
  X.font = '118px Lucky'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  const tw = X.measureText(txt).width, x0 = -(tw + 120) / 2;
  bubDraw(x0 + 48, -6, 54, 'happy');
  X.fillStyle = 'rgba(20,10,40,.35)'; X.fillText(txt, x0 + 122, 8);
  X.lineWidth = 22; X.strokeStyle = OL; X.strokeText(txt, x0 + 116, 0);
  X.fillStyle = lgrad(0, -50, 0, 40, ['#fff27a', '#ffc21a', '#f08a0c']); X.fillText(txt, x0 + 116, 0);
  X.restore();
}
