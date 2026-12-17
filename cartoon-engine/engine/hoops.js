'use strict';
// ---------------------------------------------------------------------------
// hoops.js — basketball props for "Hoop Shot" (episode 20), drawn on the candy playroom (engine/gum.js).
//   hpRail / hpHoop*: a wall hoop on a sliding rail (carriage x, pull cord), rim drawn in two halves so a ball
//   or a character can pass through it (back half before, front half + net after), net that swishes and stretches.
//   hpTramp: toy trampoline (side view, mat sags with comp). hpFan: big floor fan facing left whose head tilts up;
//   hpWind: streaks and swirls in the air stream. hpBall: basketball.
// ---------------------------------------------------------------------------
const HP = { railY: 640, railX0: 1060, railX1: 2080, rimY: 905, rimR: 92, boardW: 300, boardH: 210, netH: 130, trampH: 112, fanH: 330 };

function hpBall(x, y, r = 36, rot = 0, sq = 0) {
  X.save(); X.translate(x, y); X.scale(1 + sq * 0.5, 1 - sq * 0.5); X.rotate(rot);
  circ(0, 0, r, rgrad(0, 0, r, ['#ffb46a', '#ff7a1a', '#c84a00']), 5);
  X.beginPath(); X.moveTo(-r, 0); X.lineTo(r, 0); X.moveTo(0, -r); X.lineTo(0, r);
  X.moveTo(-r * 0.7, -r * 0.7); X.quadraticCurveTo(-r * 0.25, 0, -r * 0.7, r * 0.7); X.moveTo(r * 0.7, -r * 0.7); X.quadraticCurveTo(r * 0.25, 0, r * 0.7, r * 0.7);
  X.strokeStyle = '#3a1a08'; X.lineWidth = 3.5; X.stroke();
  ell(-r * 0.35, -r * 0.42, r * 0.28, r * 0.16, 'rgba(255,255,255,.45)', 0, -0.5);
  X.restore();
}
// rail along the wall with end stops and little wheels
function hpRail() {
  const y = HP.railY;
  rr(HP.railX0 - 30, y - 16, HP.railX1 - HP.railX0 + 60, 32, 10, '#c8c8d8', 6);
  for (let x = HP.railX0; x <= HP.railX1; x += 60) line(x, y - 10, x, y + 10, 'rgba(60,60,90,.35)', 3);
  for (const x of [HP.railX0 - 40, HP.railX1 + 40]) rr(x - 18, y - 34, 36, 68, 8, '#ff4a5a', 6);
}
// backboard on its carriage + pull cord (cord end hangs at cord(x) world point; pull = how far it is yanked down)
function hpBoard(x, t, o = {}) {
  const y = HP.railY, W = HP.boardW, Hh = HP.boardH, wob = o.wob || 0;
  for (const dx of [-90, 90]) { circ(x + dx, y, 16, '#7a7a90', 5); circ(x + dx, y, 6, '#c8c8d8', 0); }
  line(x - 90, y + 14, x - 90, y + 50, OL, 10); line(x + 90, y + 14, x + 90, y + 50, OL, 10);
  X.save(); X.translate(x, y + 50); X.rotate(wob * 0.04 * Math.sin(t * 30));
  rr(-W / 2, 0, W, Hh, 14, '#ffffff', 7); rr(-W / 2 + 12, 12, W - 24, Hh - 24, 8, null, 4, '#4ad8ff');
  rr(-62, Hh - 112, 124, 86, 6, null, 6, '#ff4a5a');
  // little star sticker and a stripe, toy-like
  star(-W / 2 + 40, 40, 18, '#ffd23a', 3, 0.3); rr(W / 2 - 70, 26, 40, 12, 6, '#7dff7a', 3);
  X.restore();
  // rim bracket
  rr(x - 22, HP.rimY - 40, 44, 42, 6, '#e85a1a', 5);
  // pull cord with a candy handle
  const pull = o.pull || 0; let cx = x - 175, cy1 = 1290 + pull * 40 + Math.sin(t * 3) * 4 * (1 - pull);
  if (o.end) { cx = o.end[0]; cy1 = o.end[1] - 30; }   // handle held by a character's hand
  const ax = x - 175; line(x - W / 2, y + 30, ax, y + 70, '#ffffff', 5); X.beginPath(); X.moveTo(ax, y + 70); X.quadraticCurveTo(cx - 8 + (o.sway || 0) * 30, (y + 70 + cy1) / 2, cx, cy1);
  X.strokeStyle = OL; X.lineWidth = 9; X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.stroke();
  rr(cx - 16, cy1, 32, 60, 14, '#ff6aa8', 5); line(cx - 12, cy1 + 20, cx + 12, cy1 + 26, '#ffffff', 4); line(cx - 12, cy1 + 36, cx + 12, cy1 + 42, '#ffffff', 4);
  return [cx, cy1 + 30];
}
function hpCordEnd(x, pull = 0) { return [x - 175, 1290 + pull * 40 + 30]; }
function hpRimBack(x) { const y = HP.rimY, r = HP.rimR; X.beginPath(); X.ellipse(x, y, r, r * 0.26, 0, Math.PI, TAU); X.strokeStyle = OL; X.lineWidth = 16; X.stroke(); X.strokeStyle = '#ff6a1a'; X.lineWidth = 9; X.stroke(); }
// net hanging from the rim; sw = swish wobble 0..1, stretch = extra length/width (something stuck in it)
function hpNet(x, t, o = {}) {
  const y = HP.rimY, r = HP.rimR, L = HP.netH * (1 + (o.stretch || 0) * 0.5), sw = o.sw || 0, bot = r * (0.55 + (o.stretch || 0) * 0.45);
  const wob = k => sw * 14 * Math.sin(t * 22 + k * 3) * k;
  X.save(); X.lineWidth = 3.5; X.strokeStyle = 'rgba(255,255,255,.92)';
  const N = 8;
  for (let i = 0; i <= N; i++) { const u = i / N, x0 = x - r + 2 * r * u, x1 = x - bot + 2 * bot * u; X.beginPath(); X.moveTo(x0, y); X.quadraticCurveTo((x0 + x1) / 2 + wob(0.5), y + L * 0.5, x1 + wob(1), y + L); X.stroke(); }
  for (let j = 1; j <= 3; j++) { const k = j / 3.4, hw = lerp(r, bot, k); X.beginPath(); X.ellipse(x + wob(k), y + L * k, hw, hw * 0.22, 0, 0, Math.PI); X.stroke(); }
  X.restore();
}
function hpRimFront(x) { const y = HP.rimY, r = HP.rimR; X.beginPath(); X.ellipse(x, y, r, r * 0.26, 0, 0, Math.PI); X.strokeStyle = OL; X.lineWidth = 16; X.stroke(); X.strokeStyle = '#ff7a2a'; X.lineWidth = 9; X.stroke(); }

// toy trampoline, side view; (x, LANE) = floor centre, comp 0..1 = mat sag
function hpTramp(x, y, comp = 0, t = 0) {
  const w = 150, h = HP.trampH, top = y - h;
  for (const dx of [-w + 20, -w * 0.35, w * 0.35, w - 20]) { line(x + dx, top + 10, x + dx * 1.08, y, OL, 12); line(x + dx, top + 10, x + dx * 1.08, y, '#4ad8ff', 6); }
  // mat (sags) and colourful frame pads
  X.beginPath(); X.moveTo(x - w, top); X.quadraticCurveTo(x, top + 22 + comp * 70, x + w, top); X.strokeStyle = OL; X.lineWidth = 16; X.stroke(); X.strokeStyle = '#2a2a4a'; X.lineWidth = 9; X.stroke();
  const C = ['#ff4a5a', '#ffd23a', '#7dff7a', '#4ad8ff', '#b48aff', '#ff9a3a'];
  for (let i = 0; i < 6; i++) { const x0 = x - w + i * (2 * w / 6); rr(x0, top - 16, 2 * w / 6, 22, 8, C[i], 4); }
  for (let i = 0; i < 9; i++) { const xx = x - w + 15 + i * (2 * w - 30) / 8; line(xx, top + 4, xx, top + 12 + comp * 40 * Math.sin(Math.PI * i / 8), '#c8c8d8', 3); }
}
function hpTrampTop(comp = 0) { return LANE_HP() - HP.trampH + 22 * 0.5 + comp * 55; }
function LANE_HP() { return typeof GM !== 'undefined' ? GM.lane : 1600; }

// big floor fan facing left; ang > 0 tilts the head up (toward up-left); spin = blade angle; on 0..1
function hpFanHead(x, y, ang, spin, on) {
  const hx = x, hy = y - HP.fanH;
  X.save(); X.translate(hx, hy); X.rotate(ang);
  // motor housing behind, cage facing left (seen at three-quarter: a squashed disc)
  rr(10, -48, 90, 96, 30, '#4ad8ff', 6); circ(100, 0, 14, '#ffd23a', 4);
  ell(-10, 0, 52, 150, '#e8f8ff', 7);
  // blades: squashed (foreshortened) disc, blur when fast
  for (let i = 0; i < 4; i++) { const a = spin + i * TAU / 4; X.save(); X.scale(0.34, 1); X.rotate(a); ell(0, -70, 36, 66, on > 0.6 ? 'rgba(255,106,168,.45)' : '#ff6aa8', 4); X.restore(); }
  if (on > 0.6) withAlpha(0.35, () => ell(-14, 0, 46, 134, 'rgba(255,190,220,.6)', 0));
  for (let i = -4; i <= 4; i++) { const yy = i * 30; X.beginPath(); X.ellipse(-12, yy, 50 * Math.sqrt(Math.max(0, 1 - (yy / 150) ** 2)), 6, 0, 0, TAU); X.strokeStyle = 'rgba(40,40,80,.45)'; X.lineWidth = 3; X.stroke(); }
  ell(-12, 0, 52, 150, null, 7); circ(-14, 0, 18, '#ffd23a', 5);
  X.restore();
}
function hpFan(x, y, ang = 0, spin = 0, on = 0, sw = 0) {
  // base and pole
  ell(x + 20, y - 10, 110, 24, '#7a3ae0', 6); rr(x - 70, y - 40, 180, 40, 18, '#b48aff', 6);
  line(x + 20, y - 40, x, y - HP.fanH + 20, OL, 22); line(x + 20, y - 40, x, y - HP.fanH + 20, '#c8c8d8', 12);
  rr(x + 40, y - 34, 44, 26, 8, on > 0.5 ? '#7dff7a' : '#ff4a5a', 4);   // switch
  if (sw) circ(x + 62, y - 21, 6, '#ffffff', 0);
  hpFanHead(x, y, ang, spin, on);
}
// air stream from the fan head toward (-cos, -sin) of ang; a = strength 0..1
function hpWind(x, y, ang, t, a, len = 1500) {
  if (a <= 0) return;
  const hx = x - 20 * Math.cos(ang), hy = y - HP.fanH, dx = -Math.cos(ang), dy = -Math.sin(ang), nx = -dy, ny = dx;
  for (let i = 0; i < 22; i++) {
    const u = ((t * 1.6 + hash(i * 7.3)) % 1), off = (hash(i * 3.1) - 0.5) * 260 * (0.6 + u), d = 60 + u * len, l = 90 + 70 * hash(i);
    const px = hx + dx * d + nx * off, py = hy + dy * d + ny * off + Math.sin(t * 7 + i) * 10;
    withAlpha(a * 0.75 * Math.sin(Math.PI * u), () => line(px, py, px - dx * l, py - dy * l, '#ffffff', 5));
  }
  for (let i = 0; i < 6; i++) { const u = ((t * 1.1 + i / 6) % 1), d = 120 + u * len * 0.8, px = hx + dx * d + nx * Math.sin(i * 2.1) * 80, py = hy + dy * d + ny * Math.sin(i * 2.1) * 80;
    withAlpha(a * 0.5 * Math.sin(Math.PI * u), () => { X.beginPath(); X.arc(px, py, 22 + 10 * u, t * 6 + i, t * 6 + i + 4.2); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.stroke(); }); }
}
