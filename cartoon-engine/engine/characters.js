'use strict';
// ---------------------------------------------------------------------------
// characters.js — reusable ball-character rig (Pip & Grim)
//   * one shared rig, per-character design spec → identical look in every shot
//   * expression presets blended over time, auto-blink, eye tracking
//   * squash/stretch from impacts + velocity, follow-through on hands/tuft
// ---------------------------------------------------------------------------
const SPEC = {
  pip: {
    R: 95, body: ['#fffbd0', '#ffd42a', '#f0a400', '#c27200'], lid: '#ffc81e', rim: 'rgba(255,250,200,.75)',
    hand: ['#fff3a0', '#ffc21a'], foot: ['#ffb347', '#ef7d12'], cheek: 'rgba(255,110,80,.45)',
    eyeRx: 0.25, eyeRy: 0.31, eyeX: 0.33, eyeY: -0.1, iris: '#4a2a12', brow: '#7a4a10', browW: 0.055, mouthY: 0.36,
  },
  grim: {
    R: 90, body: ['#b4404c', '#6e1a26', '#3a0a12', '#14030a'], lid: '#4a0e18', rim: 'rgba(255,80,90,.8)',
    hand: ['#7a2230', '#3a0a14'], foot: ['#3a0c16', '#1a0408'], cheek: null,
    eyeRx: 0.23, eyeRy: 0.26, eyeX: 0.32, eyeY: -0.12, iris: '#ffb020', brow: '#0a0105', browW: 0.1, mouthY: 0.38,
  },
};

// expression presets: eo=eye open, ps=pupil scale, bA=brow angle(+ = angry), bY=brow y offset,
// lt/la = top-lid cover & angle, lb = bottom lid (smile squint), m = mouth, mo = mouth size
const EXPR = {
  neutral: { eo: 1, ps: 1, bA: 0, bY: 0, lt: 0.08, la: 0, lb: 0, m: 'smile', mo: 0.6 },
  happy: { eo: 1.05, ps: 1.1, bA: -0.2, bY: -0.05, lt: 0, la: 0, lb: 0.14, m: 'grin', mo: 0.9 },
  joy: { eo: 0, ps: 1, bA: -0.25, bY: -0.06, lt: 0, la: 0, lb: 0, m: 'grin', mo: 1, closed: 'happy' },
  angry: { eo: 1, ps: 0.8, bA: 0.55, bY: 0.07, lt: 0.38, la: 0.42, lb: 0.1, m: 'teeth', mo: 0.9 },
  shock: { eo: 1.22, ps: 0.5, bA: -0.3, bY: -0.16, lt: 0, la: 0, lb: 0, m: 'o', mo: 1 },
  scared: { eo: 1.15, ps: 0.55, bA: -0.5, bY: -0.08, lt: 0, la: 0, lb: 0, m: 'wavy', mo: 1, sweat: 1 },
  confused: { eo: 1, ps: 0.9, bA: 0, bY: 0, lt: 0.12, la: 0, lb: 0, m: 'side', mo: 0.8, asym: 1 },
  sad: { eo: 0.9, ps: 1.15, bA: -0.45, bY: 0.02, lt: 0.25, la: -0.35, lb: 0, m: 'frown', mo: 0.8 },
  evil: { eo: 0.95, ps: 0.8, bA: 0.45, bY: 0.04, lt: 0.34, la: 0.28, lb: 0.12, m: 'evil', mo: 1 },
  excited: { eo: 1.18, ps: 1.25, bA: -0.25, bY: -0.12, lt: 0, la: 0, lb: 0, m: 'grin', mo: 1.25, sparkle: 1 },
  determined: { eo: 1, ps: 0.9, bA: 0.4, bY: 0.05, lt: 0.3, la: 0.3, lb: 0.15, m: 'smirk', mo: 0.9 },
  bite: { eo: 1.05, ps: 1, bA: -0.1, bY: -0.05, lt: 0, la: 0, lb: 0, m: 'open', mo: 1.3 },
  chew: { eo: 0, ps: 1, bA: -0.2, bY: -0.04, lt: 0, la: 0, lb: 0, m: 'chew', mo: 1, closed: 'happy' },
  laugh: { eo: 0, ps: 1, bA: -0.25, bY: -0.06, lt: 0, la: 0, lb: 0, m: 'grin', mo: 1.35, closed: 'happy' },
  tongue: { eo: 0.95, ps: 1, bA: 0.25, bY: 0, lt: 0.28, la: 0.15, lb: 0, m: 'tongue', mo: 1 },
  bored: { eo: 0.9, ps: 0.9, bA: 0, bY: 0.06, lt: 0.52, la: 0, lb: 0, m: 'flat', mo: 1 },
  strain: { eo: 0, ps: 1, bA: 0.5, bY: 0.07, lt: 0, la: 0, lb: 0, m: 'teeth', mo: 1.1, closed: 'squint' },
  touched: { eo: 1.1, ps: 1.35, bA: -0.4, bY: -0.08, lt: 0, la: 0, lb: 0.1, m: 'smile', mo: 0.8, sparkle: 1 },
  sleep: { eo: 0, ps: 1, bA: -0.15, bY: 0.02, lt: 0, la: 0, lb: 0, m: 'smile', mo: 0.45, closed: 'line' },
};
const EXPR_NUM = ['eo', 'ps', 'bA', 'bY', 'lt', 'la', 'lb', 'mo', 'sweat', 'sparkle', 'asym'];

function exprAt(tl, t) {
  let i = 0; for (let j = 0; j < tl.length; j++) if (t >= tl[j][0]) i = j;
  const cur = EXPR[tl[i][1]], prev = EXPR[tl[Math.max(0, i - 1)][1]];
  const k = E.sm(clamp((t - tl[i][0]) / 0.1));
  const r = {};
  for (const n of EXPR_NUM) r[n] = lerp(prev[n] || 0, cur[n] || 0, i === 0 ? 1 : k);
  const src = k > 0.5 || i === 0 ? cur : prev;
  r.m = src.m; r.closed = src.closed; r.name = tl[i][1];
  return r;
}

// ------------------------- rig evaluation -------------------------------------
// base(t) must return {x,y (contact point), air?, sx?, sy?, rot?, faceX?, faceY?, look?:[wx,wy] | lx,ly,
//   hands?:[[x,y],[x,y]] in R units from centre, feet?, closedEyes?, wink?, mouth?, extras...}
const CHARS = {};
const RIG = { aura: false, breath: false, blur: 0, acting: false };
function defineChar(id, base, exprTL, impacts, opts = {}) { CHARS[id] = { id, base, exprTL, impacts, opts }; }

function evalChar(id, t) {
  const C = CHARS[id], sp = SPEC[id], R = sp.R, b = Object.assign({}, C.base(t));
  if (b.hidden) return b;
  const d = 1 / 60, a0 = C.base(t - d), a1 = C.base(t + d), p0 = C.base(t - 0.12 - d), p1 = C.base(t - 0.12 + d);
  const vx = (a1.x - a0.x) / (2 * d), vy = (a1.y - a0.y) / (2 * d);
  const pvx = (p1.x - p0.x) / (2 * d), pvy = (p1.y - p0.y) / (2 * d);
  b.vx = vx; b.vy = vy;
  b.R = R * (b.scale || 1);
  if (RIG.breath && !b.air && !b.noBreath) { const br = 1 + 0.022 * Math.sin(t * 2.7 + (id === 'pip' ? 0 : 1.9)); b.sy = (b.sy || 1) * br; b.sx = (b.sx || 1) / Math.sqrt(br); }
  // impact squash (damped spring)
  let q = 0;
  for (const [ti, amt] of C.impacts) { const a = t - ti; if (a >= 0 && a < 0.6) q += amt * Math.exp(-a * 9) * Math.cos(a * 24); }
  b.q = q;
  // velocity stretch when airborne
  const spd = Math.hypot(vx, vy);
  b.st = b.air && !b.noStretch ? clamp(spd / 5200, 0, 0.3) : 0;
  b.dir = Math.atan2(vy, vx);
  // follow-through drag on hands (acceleration based)
  b.drag = [clamp(-(vx - pvx) * 0.012, -0.45, 0.45), clamp(-(vy - pvy) * 0.012, -0.45, 0.45)];
  b.tuft = clamp(-vx * 0.00025 - (vx - pvx) * 0.0004, -0.7, 0.7);
  // expression
  b.ex = exprAt(C.exprTL, t);
  if (b.expr) b.ex = Object.assign(exprAt([[0, b.expr]], 1), b.exOverride || {});
  // blink (deterministic)
  const per = id === 'pip' ? 3.1 : 3.7, ph = (t + (id === 'pip' ? 0.4 : 1.7)) % per;
  b.blink = ph < 0.14 ? Math.sin(ph / 0.14 * Math.PI) : 0;
  // look direction
  if (b.look) {
    const ex = b.x + (b.faceX || 0) * R * 0.3, ey = b.y - R;
    const dx = b.look[0] - ex, dy = b.look[1] - ey, L = Math.max(1, Math.hypot(dx, dy));
    b.lx = clamp(dx / L * Math.min(1, L / 120)); b.ly = clamp(dy / L * Math.min(1, L / 120));
  }
  if (RIG.acting && typeof actPass === 'function') actPass(id, t, b, C);   // engine/acting.js (opt-in)
  return b;
}

function drawChar(id, t, s, layer = 'all') {
  if (!s || s.hidden) return;
  const sp = SPEC[id], R = s.R, ex = s.ex;
  X.save();
  X.translate(s.x, s.y);
  // squash about contact point
  const sqx = (s.sx || 1) * (1 + s.q * 0.85), sqy = (s.sy || 1) * (1 - s.q);
  X.scale(sqx, sqy);
  X.translate(0, -R);
  X.rotate(s.rot || 0);
  if (s.st) { X.rotate(s.dir); X.scale(1 + s.st, 1 / (1 + s.st)); X.rotate(-s.dir); }
  const fx = (s.faceX || 0), fy = (s.faceY || 0);

  if (s.behind) s.behind(R);

  // ---- feet
  const feet = s.feet || (s.air ? [[-0.38, 0.86], [0.38, 0.86]] : [[-0.42, 0.93], [0.42, 0.93]]);
  if (!s.noFeet) for (const [i, [fx0, fy0]] of feet.entries()) {
    const ffx = (fx0 + fx * 0.25) * R, ffy = fy0 * R;
    ell(ffx, ffy, R * 0.3, R * 0.16, lgrad(0, ffy - R * 0.16, 0, ffy + R * 0.16, sp.foot), 6, (s.footRot || [0, 0])[i]);
    ell(ffx - R * 0.08, ffy - R * 0.06, R * 0.1, R * 0.04, 'rgba(255,255,255,.4)', 0);
  }

  // ---- silhouette extras (behind body outline)
  if (id === 'grim') {
    // horn nubs
    for (const sgn of [-1, 1]) {
      X.save(); X.rotate(sgn * 0.62 + fx * 0.15);
      poly([-R * 0.16, -R * 0.9, 0, -R * 1.28, R * 0.16, -R * 0.9], lgrad(0, -R * 1.3, 0, -R * 0.9, ['#2a060c', '#5e1420']), 6);
      X.restore();
    }
    // flame tuft
    X.save(); X.translate(fx * R * 0.2, -R * 0.92); X.rotate(s.tuft * 0.8);
    X.beginPath(); X.moveTo(-R * 0.2, R * 0.08); X.quadraticCurveTo(-R * 0.28, -R * 0.35, R * 0.02, -R * 0.52);
    X.quadraticCurveTo(-R * 0.08, -R * 0.28, R * 0.16, -R * 0.3); X.quadraticCurveTo(R * 0.12, -R * 0.12, R * 0.22, R * 0.06); X.closePath();
    sty(lgrad(0, -R * 0.5, 0, R * 0.1, ['#1a0408', '#5a1420']), 6); X.fill(); X.stroke(); X.restore();
  } else {
    // Pip cowlick
    X.save(); X.translate(fx * R * 0.2, -R * 0.96); X.rotate(s.tuft * 0.9);
    X.beginPath(); X.moveTo(-R * 0.06, R * 0.06); X.quadraticCurveTo(-R * 0.05, -R * 0.3, R * 0.2, -R * 0.28);
    X.quadraticCurveTo(R * 0.04, -R * 0.18, R * 0.08, R * 0.06); X.closePath(); sty('#ffcc1e', 5); X.fill(); X.stroke(); X.restore();
  }

  // ---- body sphere
  if (RIG.aura && id === 'grim') { const g = 1 + (s.rage || 0) * (0.8 + 0.4 * Math.sin(t * 18)); X.save(); X.shadowColor = 'rgba(255,30,45,.95)'; X.shadowBlur = R * 0.45 * g; ell(0, 0, R + 4, R + 4, '#ff2a3a', 0); X.restore(); }
  ell(0, 0, R, R, rgrad(0, 0, R * 1.05, sp.body, -0.32, -0.38), 7);
  if (RIG.aura && id === 'grim') { X.beginPath(); X.arc(0, 0, R + 1, 0, TAU); X.strokeStyle = `rgba(255,${60 - (s.rage || 0) * 40},70,.95)`; X.lineWidth = R * 0.05; X.stroke(); }
  X.save(); X.beginPath(); X.ellipse(0, 0, R - 3, R - 3, 0, 0, TAU); X.clip();
  // ambient occlusion bottom
  ell(0, R * 0.95, R * 1.1, R * 0.45, 'rgba(40,0,20,.18)', 0);
  // rim light
  X.beginPath(); X.arc(0, 0, R * 0.9, 0.05, 1.6); X.strokeStyle = sp.rim; X.lineWidth = R * 0.08; X.stroke();
  if (s.red) ell(0, 0, R, R, `rgba(255,40,20,${0.45 * s.red})`, 0);
  if (s.wet) withAlpha(s.wet, () => { for (let i = 0; i < 5; i++) { const yy = -R * 0.3 + ((t * 0.6 + i * 0.23) % 1) * R * 1.1; ell(Math.sin(i * 2.1) * R * 0.6, yy, R * 0.04, R * 0.08, 'rgba(200,240,255,.8)', 0); } });
  if (s.soot) withAlpha(s.soot, () => { for (let i = 0; i < 6; i++) ell(Math.sin(i * 2.3) * R * 0.5, Math.cos(i * 1.7) * R * 0.5, R * 0.25, R * 0.16, '#2a1a20', 0, i); });
  X.restore();
  // specular highlights
  ell(-R * 0.4, -R * 0.52, R * 0.3, R * 0.15, 'rgba(255,255,255,.62)', 0, -0.62);
  ell(-R * 0.14, -R * 0.72, R * 0.06, R * 0.045, 'rgba(255,255,255,.9)', 0, -0.3);
  ell(R * 0.55, R * 0.55, R * 0.12, R * 0.05, 'rgba(255,255,255,.25)', 0, -0.8);

  // ---- face
  if (!s.noFace) drawFace(id, sp, s, ex, R, fx, fy, t);

  // ---- held item, then hands
  const hands = s.hands || [[-1.12, 0.32], [1.12, 0.32]];
  const bob = Math.sin(t * 4.2 + (id === 'pip' ? 0 : 2)) * 0.035;
  const hp = hands.map(([hx, hy], i) => [(hx + s.drag[0] + fx * 0.12) * R, (hy + s.drag[1] + bob * (i ? 1 : -1)) * R]);
  if (s.hold) s.hold(hp, R);
  if (!s.noHands) for (const [hx, hy] of hp) {
    ell(hx, hy, R * 0.19, R * 0.19, rgrad(hx, hy, R * 0.2, sp.hand), 6);
    ell(hx - R * 0.06, hy - R * 0.07, R * 0.06, R * 0.035, 'rgba(255,255,255,.55)', 0, -0.5);
  }
  if (s.front) s.front(R, hp);
  if (s.snowCap) withAlpha(s.snowCap, () => { X.beginPath(); X.moveTo(-R * 0.62, -R * 0.72); for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; X.lineTo(Math.cos(a) * R * 0.6, -R * 0.8 + Math.sin(a) * R * (0.32 + 0.06 * Math.sin(i * 2.7))); } X.quadraticCurveTo(0, -R * 0.62, -R * 0.62, -R * 0.72); sty(lgrad(0, -R * 1.2, 0, -R * 0.65, ['#ffffff', '#d4e6f6']), 6); X.fill(); X.stroke(); });
  if (s.snowCover) withAlpha(Math.min(1, s.snowCover * 1.5), () => { X.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r2 = R * (1.08 + 0.1 * Math.sin(i * 3.3)); X.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); } X.closePath(); sty(rgrad(0, 0, R * 1.2, ['#ffffff', '#eaf3fb', '#c4d9ee']), 7); X.fill(); X.stroke(); for (const ex of [-0.3, 0.3]) { const o = s.blink > 0.5 ? 0.15 : 1; ell(ex * R, -R * 0.1, R * 0.11, R * 0.14 * o, '#fff', 5); ell(ex * R, -R * 0.08, R * 0.06, R * 0.07 * o, '#1a0a10', 0); } });

  // ---- extras
  if (s.steam) for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i / 3) % 1; withAlpha(s.steam * (1 - k), () => puff((i - 1) * R * 0.55 + Math.sin(k * 6 + i) * 10, -R * 1.15 - k * R * 1.1, R * (0.22 + k * 0.22), 1, '#ffffff')); }
  const sweat = Math.max(s.sweat || 0, ex.sweat || 0);
  if (sweat > 0.05) withAlpha(sweat, () => { const yy = -R * 0.55 + ((t * 0.8) % 1) * R * 0.3; X.beginPath(); X.moveTo(R * 0.78, yy - R * 0.2); X.quadraticCurveTo(R * 0.92, yy + R * 0.05, R * 0.78, yy + R * 0.1); X.quadraticCurveTo(R * 0.64, yy + R * 0.05, R * 0.78, yy - R * 0.2); sty('#9fe4ff', 5); X.fill(); X.stroke(); });
  if (s.dizzy) for (let i = 0; i < 4; i++) { const a = t * 5 + i * TAU / 4; withAlpha(s.dizzy, () => star(Math.cos(a) * R * 0.85, -R * 1.15 + Math.sin(a) * R * 0.22, R * 0.14, '#ffe14a', 4, a)); }
  X.restore();
}

function drawFace(id, sp, s, ex, R, fx, fy, t) {
  X.save();
  X.translate(fx * R * 0.34, fy * R * 0.25);
  const turn = 1 - Math.abs(fx) * 0.18;
  // cheeks
  if (sp.cheek) { ell(-R * 0.56 * turn, R * 0.2, R * 0.13, R * 0.08, sp.cheek, 0); ell(R * 0.56 * turn, R * 0.2, R * 0.13, R * 0.08, sp.cheek, 0); }
  if (s.blush) withAlpha(s.blush, () => { ell(-R * 0.55, R * 0.18, R * 0.16, R * 0.09, 'rgba(255,90,120,.7)', 0); ell(R * 0.55, R * 0.18, R * 0.16, R * 0.09, 'rgba(255,90,120,.7)', 0); });

  const lx = s.lx || 0, ly = s.ly || 0;
  for (const side of [-1, 1]) {
    const exx = side * sp.eyeX * R * turn + fx * R * 0.06 * side * -1 * 0, eyy = sp.eyeY * R;
    const rx = sp.eyeRx * R * (1 - Math.abs(fx) * 0.25 * (side === Math.sign(fx) ? 1 : -0.3)), ryFull = sp.eyeRy * R;
    let open = ex.eo * (1 - s.blink);
    if (s.closedEyes) open = 0;
    if (s.wink && side === 1) open = 0;
    const closedStyle = ex.closed || (s.closedEyes ? 'happy' : (s.wink && side === 1 ? 'happy' : 'line'));
    if (open < 0.12 || ex.closed && !s.openOverride) {
      X.beginPath();
      if (closedStyle === 'happy') X.arc(exx, eyy + R * 0.06, rx * 0.85, Math.PI * 1.15, Math.PI * 1.85);
      else if (closedStyle === 'squint') { X.moveTo(exx - rx * 0.8 * side, eyy - R * 0.1); X.lineTo(exx + rx * 0.6 * side, eyy); X.lineTo(exx - rx * 0.8 * side, eyy + R * 0.1); }
      else { X.moveTo(exx - rx, eyy); X.quadraticCurveTo(exx, eyy + R * 0.08, exx + rx, eyy); }
      sty(null, R * 0.07); X.stroke();
    } else {
      const ry = ryFull * Math.min(open, 1.3);
      X.save();
      X.beginPath(); X.ellipse(exx, eyy, rx, ry, 0, 0, TAU);
      sty('#ffffff', 6); X.fill(); X.save(); X.clip();
      // iris + pupil
      const px = exx + lx * rx * 0.42, py = eyy + ly * ry * 0.4;
      const ir = R * (id === 'pip' ? 0.16 : 0.12) * ex.ps;
      if (id === 'grim') { ell(px, py, ir * 1.15, ir * 1.15, sp.iris, 0); ell(px, py, ir * 0.55, ir * 0.85, '#1a0306', 0); }
      else { ell(px, py, ir, ir * 1.08, rgrad(px, py, ir, ['#7a4a22', sp.iris, '#1a0a04'], 0, -0.3), 0); ell(px, py, ir * 0.55, ir * 0.6, '#120604', 0); }
      ell(px - ir * 0.4, py - ir * 0.45, ir * 0.32, ir * 0.32, '#fff', 0);
      ell(px + ir * 0.35, py + ir * 0.35, ir * 0.14, ir * 0.14, '#fff', 0);
      if (ex.sparkle > 0.3) withAlpha(ex.sparkle, () => star(px - ir * 0.2, py - ir * 0.2, ir * 0.55, '#fff', 0, t * 2, 4, 0.35));
      // top lid (angled), bottom lid (smile squint)
      const lt = ex.lt, la = ex.la * -side;
      if (lt > 0.01) {
        const ly0 = eyy - ry + lt * 2 * ry;
        X.beginPath(); X.moveTo(exx - rx * 1.4, ly0 - la * rx * 1.4); X.lineTo(exx + rx * 1.4, ly0 + la * rx * 1.4);
        X.lineTo(exx + rx * 1.4, eyy - ry * 2); X.lineTo(exx - rx * 1.4, eyy - ry * 2); X.closePath(); X.fillStyle = sp.lid; X.fill();
        line(exx - rx * 1.4, ly0 - la * rx * 1.4, exx + rx * 1.4, ly0 + la * rx * 1.4, OL, 6);
      }
      if (ex.lb > 0.01) {
        X.beginPath(); X.moveTo(exx - rx * 1.3, eyy + ry * 1.2); X.lineTo(exx - rx * 1.3, eyy + ry * (1 - ex.lb * 2));
        X.quadraticCurveTo(exx, eyy + ry * (1 - ex.lb * 3.2), exx + rx * 1.3, eyy + ry * (1 - ex.lb * 2)); X.lineTo(exx + rx * 1.3, eyy + ry * 1.2); X.closePath();
        X.fillStyle = sp.lid; X.fill(); X.stroke();
      }
      X.restore();
      X.beginPath(); X.ellipse(exx, eyy, rx, ry, 0, 0, TAU); sty(null, 6); X.stroke();
      X.restore();
    }
    // brows
    const asym = ex.asym ? side * 0.35 : 0;
    const bA = (ex.bA + asym) * side, by = eyy - ryFull * 1.12 + (ex.bY - (ex.asym ? side * 0.06 : 0)) * R;
    const bw = (id === 'grim' ? 0.3 : 0.2) * R;
    X.save(); X.translate(exx, by + (s.browLift || 0) * R); X.rotate(bA);
    if (id === 'grim') { poly([-bw, R * 0.02, bw * 0.2, -R * 0.06, bw, R * 0.03, bw * 0.15, R * 0.05], sp.brow, 3); }
    else { X.beginPath(); X.moveTo(-bw, R * 0.02); X.quadraticCurveTo(0, -R * 0.06, bw, R * 0.02); sty(null, sp.browW * R, sp.brow); X.stroke(); }
    X.restore();
  }
  drawMouth(id, sp, s, ex, R, t);
  X.restore();
}

function drawMouth(id, sp, s, ex, R, t) {
  const my = sp.mouthY * R, mo = (s.mouthAmt != null ? s.mouthAmt : 1) * ex.mo;
  const inside = id === 'pip' ? '#8a2018' : '#2a0208', tongue = '#ff6a6a';
  const m = s.mouth || ex.m;
  X.save(); X.translate(0, my);
  const lw = R * 0.055;
  switch (m) {
    case 'smile': X.beginPath(); X.moveTo(-R * 0.14, -R * 0.02); X.quadraticCurveTo(0, R * 0.1 * mo, R * 0.14, -R * 0.02); sty(null, lw); X.stroke(); break;
    case 'grin': { const w = R * 0.2 * mo, h = R * 0.22 * mo; X.beginPath(); X.moveTo(-w, -R * 0.03); X.quadraticCurveTo(0, -R * 0.06, w, -R * 0.03); X.quadraticCurveTo(w * 0.8, h, 0, h); X.quadraticCurveTo(-w * 0.8, h, -w, -R * 0.03); X.closePath(); sty(inside, lw * 0.9); X.fill(); X.save(); X.clip(); ell(0, h * 0.95, w * 0.6, h * 0.45, tongue, 0); X.restore(); X.stroke(); break; }
    case 'o': ell(0, R * 0.04, R * 0.1 * mo, R * 0.14 * mo, inside, lw * 0.9); break;
    case 'open': { ell(0, R * 0.06, R * 0.22 * mo, R * 0.18 * mo, inside, lw * 0.9); X.save(); X.beginPath(); X.ellipse(0, R * 0.06, R * 0.22 * mo - 3, R * 0.18 * mo - 3, 0, 0, TAU); X.clip(); ell(0, R * 0.2 * mo, R * 0.14 * mo, R * 0.08 * mo, tongue, 0); X.restore(); break; }
    case 'frown': X.beginPath(); X.moveTo(-R * 0.13, R * 0.06); X.quadraticCurveTo(0, -R * 0.06, R * 0.13, R * 0.06); sty(null, lw); X.stroke(); break;
    case 'wavy': { X.beginPath(); for (let i = 0; i <= 12; i++) { const xx = -R * 0.18 + i * R * 0.03; X.lineTo(xx, Math.sin(i * 1.6 + t * 30) * R * 0.025 * mo); } sty(null, lw * 0.9); X.stroke(); break; }
    case 'side': X.beginPath(); X.moveTo(-R * 0.1, R * 0.03); X.quadraticCurveTo(R * 0.05, R * 0.0, R * 0.14, -R * 0.05); sty(null, lw); X.stroke(); break;
    case 'smirk': X.beginPath(); X.moveTo(-R * 0.15, 0); X.quadraticCurveTo(R * 0.02, R * 0.07, R * 0.17, -R * 0.07); sty(null, lw); X.stroke(); break;
    case 'teeth': { const w = R * 0.2 * mo, h = R * 0.1 * mo; rr(-w, -h / 2, w * 2, h, R * 0.04, '#fff', lw * 0.8); line(-w + 3, 0, w - 3, 0, OL, 3); for (let i = -2; i <= 2; i++) line(i * w * 0.38, -h / 2 + 2, i * w * 0.38, h / 2 - 2, OL, 2.5); break; }
    case 'evil': {
      const w = R * 0.27 * mo; X.beginPath(); X.moveTo(-w, -R * 0.05); X.quadraticCurveTo(0, R * 0.32 * mo, w * 1.1, -R * 0.12); X.quadraticCurveTo(0, R * 0.08, -w, -R * 0.05); X.closePath();
      sty(inside, lw * 0.9); X.fill(); X.save(); X.clip(); for (let i = -3; i <= 3; i++) poly([i * w * 0.26 - w * 0.11, -R * 0.1, i * w * 0.26 + w * 0.11, -R * 0.1, i * w * 0.26, R * 0.07], '#fff', 0); X.restore(); X.stroke(); break;
    }
    case 'chew': { const k = Math.abs(Math.sin(t * 11)); X.beginPath(); X.ellipse(0, R * 0.03, R * 0.13, R * (0.025 + 0.07 * k), 0, 0, TAU); sty(inside, lw * 0.9); X.fill(); X.stroke(); break; }
    case 'tongue': { X.beginPath(); X.moveTo(-R * 0.16, -R * 0.02); X.quadraticCurveTo(0, R * 0.08, R * 0.16, -R * 0.02); sty(null, lw); X.stroke(); const wob = Math.sin(t * 20) * R * 0.02; X.beginPath(); X.moveTo(-R * 0.07, R * 0.03); X.quadraticCurveTo(-R * 0.08 + wob, R * 0.22, 0, R * 0.22); X.quadraticCurveTo(R * 0.08 + wob, R * 0.22, R * 0.07, R * 0.03); sty('#ff5a7a', lw * 0.7); X.fill(); X.stroke(); line(0, R * 0.06, 0, R * 0.15, 'rgba(120,0,30,.5)', 3); break; }
    case 'flat': line(-R * 0.12, 0, R * 0.12, 0, OL, lw); break;
  }
  X.restore();
}

function puff(x, y, r, a, col = '#fff8ec') {
  withAlpha(a, () => { for (let i = 0; i < 5; i++) { const ang = i * 1.3; ell(x + Math.cos(ang) * r * 0.5, y + Math.sin(ang) * r * 0.3, r * 0.55, r * 0.45, col, 0); } });
}
