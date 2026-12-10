'use strict';
// ===========================================================================
//  Episode 10 — BUBBLE TROUBLE (doubling format; on-screen counter only, no words).
//  Pip blows one soap bubble → Grim pops it with a pin: it splits in two → every pop doubles them
//  (pin 1→64 over the garden, garden fork 64→16,384 as they pile up, firework rocket through the sky
//  up to 1,073,741,824) → they all rush together into ONE giant bubble → Grim stabs it: it boings and
//  swallows him → he pokes it from inside: it only splits again (2) → Pip blows one more (3) that bumps
//  Grim's bubble off into the sky.
// ===========================================================================
RIG.aura = true; RIG.breath = true;
const T_END = 36.0; window.T_TOTAL = T_END;
const LANE = GAR.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;

// ------------------------------- pop schedule ---------------------------------
// POPT[k] = time of pop k (count becomes 2^k). 1–6 pin, 7–14 fork, 15–30 rocket.
const POPT = [0, 1.8, 3.1, 4.4, 5.6, 6.7, 7.7, 8.9, 9.8, 10.6, 11.35, 12.05, 12.7, 13.3, 13.85];
{ let t = 15.7; for (let k = 15; k <= 30; k++) { POPT[k] = +t.toFixed(3); t += lerp(0.56, 0.28, (k - 15) / 15); } }
const MERGE0 = 22.6, ROLL1 = 24.4, GIANT0 = 23.7, GIANT1 = 24.8, STAB = 26.45, GULP = 27.0, SHRINK = 27.6, SPLIT = 30.6, BLOW2 = 31.5, BONK = 33.0;
const levelAt = t => { let L = 0; for (let k = 1; k <= 30; k++) if (t >= POPT[k]) L = k; return L; };

// ------------------------------- bubble layouts -------------------------------
// tree (levels 0–6): 64 relaxed points, k-d ordered so level-L bubble j is the centroid of its 2^(6−L) leaves
const TREE = (() => {
  const R = rng(17), pts = [];
  for (let i = 0; i < 64; i++) pts.push([lerp(1020, 1820, R()), lerp(660, 1140, R())]);
  for (let it = 0; it < 60; it++) for (let i = 0; i < 64; i++) for (let j = i + 1; j < 64; j++) {
    const dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1], d = Math.hypot(dx, dy) || 1;
    if (d < 95) { const f = (95 - d) / d * 0.5; pts[i][0] -= dx * f; pts[i][1] -= dy * f; pts[j][0] += dx * f; pts[j][1] += dy * f; }
  }
  for (const p of pts) { p[0] = clamp(p[0], 1000, 1840); p[1] = clamp(p[1], 640, 1160); }
  const kd = (a, axis) => { if (a.length <= 1) return a; a.sort((p, q) => p[axis] - q[axis]); const h = a.length / 2; return kd(a.slice(0, h), 1 - axis).concat(kd(a.slice(h), 1 - axis)); };
  const leaves = kd(pts, 0), lv = [];
  for (let L = 0; L <= 6; L++) { const n = 1 << L, g = 64 / n, row = []; for (let j = 0; j < n; j++) { let x = 0, y = 0; for (let m = j * g; m < (j + 1) * g; m++) { x += leaves[m][0]; y += leaves[m][1]; } row.push({ x: x / g, y: y / g, r: 92 * Math.pow(0.86, L) }); } lv.push(row); }
  return lv;
})();
// crowd particles: levels 7–14 pile up in the garden, 15–30 fill the sky
const EDGE = L => 1850 + (L - 6) * 120;
const CROWD = (() => {
  const R = rng(5), out = [];
  for (let L = 7; L <= 14; L++) {
    const n = 26 + (L - 7) * 7, hgt = 450 + (L - 6) * 95;
    for (let i = 0; i < n; i++) out.push({ L, x: lerp(960, EDGE(L), Math.sqrt(R())), y: lerp(LANE - 55, LANE - hgt, Math.pow(R(), 0.8)), r: 44 + R() * 30, ph: R() * 6 });
  }
  for (let L = 15; L <= 30; L++) {
    const top = 300 - (L - 14) * 330;
    for (let i = 0; i < 58; i++) out.push({ L, x: lerp(-1600, 4600, R()), y: lerp(LANE - 200, top, Math.pow(R(), 0.7)), r: 55 + R() * 45, ph: R() * 6 });
  }
  // each new bubble flies out of an older visible one
  for (const b of out) {
    const older = out.filter(o => o.L < b.L && o.L >= b.L - 3);
    if (older.length && b.L > 7) { const o = older[Math.floor(R() * older.length)]; b.px = o.x; b.py = o.y; }
    else { const o = TREE[6][Math.floor(R() * 64)]; b.px = o.x; b.py = o.y; }
  }
  return out;
})();
const GC = [1300, LANE - 720], GIANT_R = 640;
function bob(ph, t) { return [Math.sin(t * 1.3 + ph) * 10, Math.sin(t * 1.7 + ph * 1.3) * 14]; }
function mergeK(x, y, t) { if (t < MERGE0) return 0; const d = Math.hypot(x - GC[0], y - GC[1]); return E.i(seg(t, MERGE0 + Math.min(0.5, d / 12000), MERGE0 + 1.0 + Math.min(0.9, d / 7000))); }
// every visible bubble at time t: { x, y, r, kind }
function bubblesAt(t) {
  const out = [], L = Math.min(6, levelAt(t)), surprised = POPT.some((p, k) => k > 0 && t >= p && t < p + 0.3);
  if (t >= 1.15) {
    const row = TREE[L], tp = L > 0 ? POPT[L] : -1;
    for (let j = 0; j < row.length; j++) {
      const b = row[j], par = L > 0 ? TREE[L - 1][j >> 1] : b, k = L > 0 ? E.back(seg(t, tp, tp + 0.45)) : 1;
      let x = lerp(par.x, b.x, k), y = lerp(par.y, b.y, k), r = lerp(par.r * 0.8, b.r, Math.min(1, k));
      const [bx, by] = bob(j * 1.7, t); x += bx; y += by;
      out.push({ x, y, r, kind: surprised ? 'o' : 'happy', tree: true });
    }
  }
  for (const b of CROWD) {
    if (t < POPT[b.L]) continue;
    const k = E.back(seg(t, POPT[b.L], POPT[b.L] + 0.5));
    let x = lerp(b.px, b.x, k), y = lerp(b.py, b.y, k), r = b.r * Math.min(1, 0.4 + k * 0.6);
    const [bx, by] = bob(b.ph, t); x += bx; y += by;
    out.push({ x, y, r, kind: surprised && b.L < 15 ? 'o' : 'happy' });
  }
  if (t >= MERGE0) for (const b of out) { const k = mergeK(b.x, b.y, t); b.x = lerp(b.x, GC[0], k); b.y = lerp(b.y, GC[1], k); b.r *= 1 - 0.7 * k; b.gone = k >= 0.999; }
  return out.filter(b => !b.gone);
}
// pin targets in the tree phase: the lowest bubble near Grim
function treeTarget(L, gx) { let best = null, bs = -1e9; for (const b of TREE[L]) { const s = b.y - Math.abs(b.x - gx) * 0.25; if (s > bs) { bs = s; best = b; } } return best; }

// ------------------------------- Pip ------------------------------------------
const PX = 760, BLOWP = [PX + 52 + 52, LANE - PR - 33 - 48];
const P = track('pip', PX, LANE, { expr: 'happy', set: { faceX: 0.3, hold: TOOL.wand(1) } }).look([1300, 1100]);
P.hands([[-1.1, 0.3], [0.55, -0.35]], 0.2).set({ mouth: 'o', mouthAmt: 1 }, 0.15).cue('bloop', 0.4, 0.8, 0.2).set({ mouth: undefined, mouthAmt: undefined }, 1.0).hands(null, 0.25, 1.05);
P.at(1.1).expr('joy').vo('yay', { g: 0.6 }).at(POPT[1] + 0.05).expr('shock').at(POPT[1] + 0.5).expr('happy').vo('giggle', { n: 4 });
P.at(3.4).hopTo(PX + 30, { n: 1, h: 40 }).hopTo(PX, { n: 1, h: 40 });
P.at(POPT[3] + 0.3).expr('laugh').vo('giggle', { n: 5 }).at(POPT[4] + 0.4).expr('excited');
P.at(POPT[5] + 0.2).hopTo(PX + 20, { n: 1, h: 55 }).hopTo(PX - 10, { n: 1, h: 55 }).expr('laugh').vo('laugh', { n: 4 });
P.at(9.6).expr('excited').look([2000, 1100]).at(11.0).hopTo(PX - 30, { n: 1, h: 60 }).hopTo(PX, { n: 1, h: 60 }).expr('joy').vo('yay');
P.at(13.0).expr('shock').look([2600, 900]).at(14.6).expr('happy').look([2900, 600]);
P.at(16.5).expr('excited').look([1500, -1500]);
P.at(MERGE0 + 0.4).expr('shock').look([1300, 800]).at(GIANT1 + 0.3).expr('touched').vo('huh', { pitch: 1.2 });
P.at(STAB + 0.15).expr('shock').at(GULP + 0.5).expr('laugh').vo('laugh', { n: 7 }).look('grim');
P.at(SPLIT + 0.2).expr('happy').vo('giggle', { n: 5 });
P.at(BLOW2 - 0.3).expr('happy').hands([[-1.1, 0.3], [0.55, -0.35]], 0.2).set({ mouth: 'o', mouthAmt: 1 }, BLOW2).cue('bloop', 0.6, 1.1, 0.3).set({ mouth: undefined, mouthAmt: undefined }, BLOW2 + 0.6).hands(null, 0.25, 0.9);
P.at(BONK + 0.1).expr('joy').vo('yay').at(BONK + 0.8).expr('laugh').vo('laugh', { n: 8 });

// ------------------------------- Grim -----------------------------------------
const G = track('grim', 1760, LANE, { expr: 'evil', set: { faceX: -0.3, hold: TOOL.pin(1) } }).face(-1).look([1400, 900]);
const UP = [[-1.12, 0.3], [0.25, -1.35]], UP2 = [[-1.12, 0.2], [0.18, -1.55]];
function stabJump(tp, x, ty, r) {                 // jump so the pin tip reaches the bubble bottom at tp
  const need = Math.max(60, (LANE - GR - 1.55 * GR - 84) - (ty + r)), h = need / 0.85, d = 0.42 + Math.sqrt(need) * 0.018, antic = 0.14;
  const t0 = tp - antic - d / 2;
  if (Math.abs(G.x - x) > 5) { const dh = Math.max(0.3, Math.abs(G.x - x) / 830) + 0.07; G.at(Math.max(G.t, t0 - dh - 0.02)).hopTo(x, { n: Math.max(1, Math.round(Math.abs(G.x - x) / 200)), h: 40 }); }
  G.at(Math.max(G.t, t0)).hands(UP, 0.1).jumpTo(x, LANE, { h, antic: true });
  G.hands(UP2, 0.06, -d / 2 - 0.05).hands(UP, 0.12, -d / 2 + 0.1);
}
const TGT = [];
for (let k = 1; k <= 6; k++) { const b = treeTarget(k - 1, G.x); TGT[k] = b; stabJump(POPT[k], b.x, b.y, b.r); }
G.hands(null, 0.2);
G.expr('shock', -(G.t - POPT[1]) + 0.1).vo('gasp', { dt: -(G.t - POPT[1]) + 0.1 }).expr('angry', -(G.t - POPT[2]) + 0.2).vo('grr', { d: 0.4, dt: -(G.t - POPT[3]) + 0.25 }).expr('evil', -(G.t - POPT[4]) + 0.5);
G.expr('angry', -(G.t - POPT[6]) + 0.3).set({ steam: 1 }, POPT[6] + 0.3);
// fork phase: Grim jabs the right edge of the pile, backing off as it grows
G.at(POPT[6] + 0.55).set({ hold: TOOL.fork(0), steam: undefined }).cue('pop', 0.5, 0.7).expr('evil').vo('laugh', { n: 2 });
const FORK = [[-1.0, -0.05], [1.0, 0.35]], JAB = [[-1.45, -0.1], [1.0, 0.35]];
for (let k = 7; k <= 14; k++) {
  const gx = EDGE(k - 1) + 260, tp = POPT[k];
  if (Math.abs(G.x - gx) > 5) G.at(Math.max(G.t, tp - 0.55)).hopTo(gx, { n: 1, d: 0.3, h: 45 }).face(-1);
  G.at(Math.max(G.t, tp - 0.18)).hands(FORK, 0.06).hands(JAB, 0.08, 0.1).hands(FORK, 0.15, 0.3).set({ rot: -0.12 }, tp).set({ rot: undefined }, tp + 0.2);
  if (k === 9) G.expr('shock', 0.25).vo('uhoh', { dt: 0.3 });
  if (k === 11) G.expr('angry', 0.2).set({ steam: 1 }, tp + 0.2).vo('grr', { d: 0.5, dt: 0.3 });
  if (k === 13) G.expr('strain', 0.1).vo('strain', { d: 0.6, dt: 0.1 });
}
// rocket phase
const RK0 = EDGE(14) + 300, LAUNCH = 15.15, RK1 = 22.2;
function rocketTop(t) {
  if (t < LAUNCH) return { x: RK0, y: LANE - 232 + Math.max(0, Math.sin((t - 14.3) * 60)) * (t > 14.4 ? 3 : 0), rot: 0 };
  const k = seg(t, LAUNCH, RK1), y = LANE - 232 - 5600 * (0.45 * k + 0.55 * k * k), x = lerp(RK0, 1500, Math.min(1, k * 3)) + 1700 * Math.sin(k * Math.PI * 4.5) * Math.min(1, k * 3);
  const k2 = Math.min(1, k + 0.002), y2 = LANE - 232 - 5600 * (0.45 * k2 + 0.55 * k2 * k2), x2 = lerp(RK0, 1500, Math.min(1, k2 * 3)) + 1700 * Math.sin(k2 * Math.PI * 4.5) * Math.min(1, k2 * 3);
  return { x, y, rot: Math.atan2(x2 - x, y - y2) * 0.8 };
}
G.at(Math.max(G.t, 14.0)).set({ steam: undefined, rot: undefined }).expr('evil').look([RK0, LANE - 120]).cue('pop', 0.5, 0.8);
G.wait(0.05).set({ hold: TOOL.pin(1) }).jumpTo(RK0, LANE - 232, { h: 150, on: 'rocket' });
G.hands([[-1.2, 0.0], [0.3, -1.3]], 0.15).expr('laugh').vo('laugh', { n: 3 });
G.at(LAUNCH).path(RK1 - LAUNCH, t => { const r = rocketTop(t); return { x: r.x, y: r.y, rot: r.rot, air: true }; }).expr('scared', -(RK1 - LAUNCH)).vo('scream', { d: 1.4, dt: -(RK1 - LAUNCH) });
G.expr('evil', -(RK1 - LAUNCH) + 1.6).vo('laugh', { n: 5, dt: -(RK1 - LAUNCH) + 1.8 }).expr('laugh', -(RK1 - LAUNCH) + 3).expr('shock', -0.4);
const FALL = G.t, FALL1 = 23.5, GL = 1880; const RE = rocketTop(RK1);
G.set({ on: undefined }).hands(null, 0.2).vo('scream', { d: 1.0 });
G.path(FALL1 - FALL, t => { const a = arc(t, FALL, FALL1, RE.x, RE.y, GL, LANE, 300); return { x: a.x, y: a.y, rot: (t - FALL) * 12, air: t < FALL1 }; }).impact(0.4).cue('thud', 1).set({ dizzy: 1 });
G.expr('confused').at(24.7).set({ dizzy: undefined }).expr('shock').look([1300, 700]).vo('gasp');
G.at(25.5).expr('angry').set({ steam: 1 }).vo('grr', { d: 0.6 }).at(25.62).set({ steam: undefined }).hopTo(1600, { n: 2, d: 0.45 }).face(-1);
G.at(STAB - 0.25).hands(UP, 0.1).expr('strain').hands(UP2, 0.07, 0.25).vo('strain', { d: 0.4 });
G.at(STAB + 0.25).expr('shock').hands(null, 0.2).vo('uhoh');
const GIN = [GC[0], GC[1] + GR * 0.6];        // Grim's contact point inside the bubble
G.at(GULP).expr('scared').vo('whoa').path(0.6, t => { const k = E.io(seg(t, GULP, GULP + 0.6)); return { x: lerp(1600, GIN[0], k), y: lerp(LANE, GIN[1], k), sy: 1 + 0.35 * Math.sin(Math.PI * k), sx: 1 - 0.2 * Math.sin(Math.PI * k), air: true }; });
function gBub(t) {                    // Grim's bubble after the gulp: centre + radius
  if (t < SHRINK) return { x: GC[0], y: GC[1], r: GIANT_R };
  const k = E.back(seg(t, SHRINK, SHRINK + 0.6)), r = lerp(GIANT_R, 200, k), u = Math.max(0, t - SHRINK - 0.6);
  let x = GC[0] + 120 * Math.sin(u * 0.8), y = GC[1] + 140 * k - 70 * u;
  if (t > BONK) { const v = t - BONK; y -= 900 * v * v + 400 * v; x += 260 * v; }
  return { x, y, r: t > SPLIT ? r * lerp(1, 0.86, seg(t, SPLIT, SPLIT + 0.3)) : r };
}
const INB = G.t;
G.path(T_END - INB, t => { const b = gBub(t); return { x: b.x + Math.sin(t * 2) * 8, y: b.y + GR * 0.6 * Math.min(1, b.r / 300) + 20, air: true, rot: Math.sin(t * 1.5) * 0.15 }; });
{ const b = INB - T_END;
  G.expr('angry', b + SHRINK + 0.8 - INB).set({ steam: 1 }, SHRINK + 0.8).vo('grr', { d: 0.8, dt: b + SHRINK + 0.9 - INB });
  G.hands(UP, 0.1, b + SPLIT - 0.3 - INB).hands(UP2, 0.06, b + SPLIT - 0.05 - INB).hands(null, 0.3, b + SPLIT + 0.3 - INB).set({ steam: undefined }, SPLIT);
  G.expr('shock', b + SPLIT + 0.1 - INB).expr('sad', b + SPLIT + 0.7 - INB).vo('aww', { dt: b + SPLIT + 0.8 - INB, pitch: 0.9 });
  G.expr('scared', b + BONK + 0.05 - INB).vo('scream', { d: 1.3, dt: b + BONK + 0.1 - INB }); }
P.build(); G.build(); linkProps();
window.QA = { surfaces: [{ x0: RK0 - 60, x1: RK0 + 60, y: LANE - 232, name: 'rocket' }], ignore: [
  { check: 'floating', who: 'grim', t0: LAUNCH - 0.1, t1: T_END }, { check: 'camera-jump', t0: 13.7, t1: 24.5 }] };

// Pip's last bubble: from the wand up to Grim's bubble
function pipBub(t) { if (t < BLOW2) return null; const k = seg(t, BLOW2, BONK), g = gBub(BONK); const r = lerp(10, 70, Math.min(1, k * 3)); const a = arc(t, BLOW2, BONK, BLOWP[0], BLOWP[1], g.x - g.r * 0.6, g.y + g.r * 0.75, 200); if (t > BONK) { const v = t - BONK; return { x: a.x - 120 * v, y: a.y + 40 * v, r }; } return { x: a.x, y: a.y, r }; }
function splitBub(t) { if (t < SPLIT) return null; const g = gBub(t), k = E.back(seg(t, SPLIT, SPLIT + 0.5)); return { x: g.x - g.r * 1.6 * k - 60 * (t - SPLIT), y: g.y - 40 * k - 50 * (t - SPLIT), r: lerp(40, 130, Math.min(1, k)) }; }
function countAt(t) {
  if (t < 1.0) return 0;
  if (t < MERGE0) return Math.pow(2, levelAt(t));
  if (t < ROLL1) return Math.max(1, Math.round(Math.pow(2, 30 * (1 - E.io(seg(t, MERGE0, ROLL1))))));
  return t < SPLIT ? 1 : t < BLOW2 + 0.3 ? 2 : 3;
}
const PULSES = [1.0, ...POPT.slice(1), SPLIT, BLOW2 + 0.3];
function pulseAt(t) { let p = 0; for (const tp of PULSES) if (t >= tp && t < tp + 0.22) p = Math.max(p, 1 - (t - tp) / 0.22); if (t >= MERGE0 && t < ROLL1) p = Math.max(p, 0.25 + 0.15 * Math.sin(t * 40)); return p; }

// ------------------------------- camera ---------------------------------------
function boxPts(list) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const b of list) { x0 = Math.min(x0, b.x - b.r); x1 = Math.max(x1, b.x + b.r); y0 = Math.min(y0, b.y - b.r); y1 = Math.max(y1, b.y + b.r); } return x0 > x1 ? [] : [[x0, (y0 + y1) / 2, 60], [x1, (y0 + y1) / 2, 60], [(x0 + x1) / 2, y0, 60]]; }
const SHOT = shots([
  { t: 0, on: ['pip'], pts: () => [[1300, 1000, 120]], size: 'medium', at: [0.5, 0.6] },
  { t: 1.2, on: ['pip', 'grim'], pts: t => boxPts(bubblesAt(t).filter(b => b.tree)), size: 'medium', follow: 0.4, ease: 0.8, at: [0.5, 0.6] },
  { t: 8.2, on: ['pip', 'grim'], pts: t => [[960, LANE - 450 - (levelAt(t) - 6) * 95, 80], [EDGE(Math.max(7, levelAt(t))) + 60, LANE - 300, 80]], size: 'wide', follow: 0.6, ease: 1.2, at: [0.5, 0.6] },
  { t: 13.7, on: ['grim'], pts: () => [[RK0, LANE - 250, 150]], size: 'medium', ease: 1.1 },
  { t: MERGE0, x: GC[0], y: GC[1] + 80, z: 0.66, ease: 1.2 },
  { t: 25.45, on: ['grim'], size: 'close' },                                          // cut: Grim fumes
  { t: 26.1, x: 1420, y: 1100, z: 0.82, push: 0.05 },                                   // cut: the stab
  { t: GULP + 0.6, on: ['grim', 'pip'], size: 'wide', follow: 0.5, ease: 1.0 },
  { t: BONK + 0.9, on: ['pip'], size: 'close', push: 0.06 },                            // cut: Pip laughs
], { end: T_END });
function skyCam(t) { const r = rocketTop(Math.min(t, RK1)); const z = lerp(0.5, 0.2, E.sm(seg(t, LAUNCH, 18.5))); return { x: lerp(r.x, 1500, E.sm(seg(t, LAUNCH, 17))), y: lerp(r.y + 200, -1900, E.sm(seg(t, LAUNCH + 0.5, 19.5))), z, r: 0 }; }
function cam(t) {
  const a = SHOT.cam(t); const k = E.sm(seg(t, LAUNCH - 0.1, LAUNCH + 0.9)) * (1 - E.io(seg(t, MERGE0, MERGE0 + 1.2)));
  if (k <= 0) return a; const b = skyCam(Math.min(t, MERGE0 + 1.2));
  return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: a.z * Math.pow(b.z / a.z, k), r: 0 };
}
const CUTS = SHOT.cuts;

// ------------------------------- sound / music --------------------------------
cue(1.0, 'ding', 0.4, 1.5);
for (let k = 1; k <= 30; k++) { cue(POPT[k], 'pop', k < 15 ? 0.9 : 0.7, Math.min(1.9, 0.9 + 0.04 * k)); if (k <= 14) cue(POPT[k] + 0.05, 'bloop', 0.35, 1 + 0.03 * k); }
for (let k = 7; k <= 14; k++) cue(POPT[k] - 0.05, 'whoosh', 0.3, 1.3);
cue(14.35, 'crackle', 0.6); cue(LAUNCH, 'whoosh_big', 0.9); cue(LAUNCH, 'boom', 0.5, 1.3); addShake(LAUNCH, 10);
for (let t = LAUNCH + 0.4; t < RK1; t += 1.1) cue(t, 'whoosh', 0.35, 0.9);
cue(RK1, 'powerdown', 0.6); cue(MERGE0, 'magic_rise', 0.8); cue(GIANT0 + 0.5, 'boing_big', 0.6, 0.7); cue(GIANT1, 'sparkle', 0.8); addShake(GIANT0 + 0.5, 8);
cue(STAB, 'boing_big', 0.9, 0.9); addShake(STAB, 8); cue(GULP + 0.1, 'suck', 0.8); cue(GULP + 0.55, 'bloop', 0.8, 0.7); cue(SHRINK, 'slide_up', 0.4, 1.2);
cue(SPLIT, 'pop', 0.9, 1.1); cue(SPLIT + 0.05, 'spring_pop', 0.6); cue(BONK, 'boing_big', 0.8, 1.3); cue(BONK + 0.1, 'whoosh_big', 0.7, 1.2); cue(BONK + 1.2, 'ding', 0.5, 1.6);
const MUSIC = [
  { t0: 0, t1: POPT[1], style: 'sweet' }, { t0: POPT[1], t1: 8.2, style: 'happy' }, { t0: 8.2, t1: 14.2, style: 'chase' },
  { t0: LAUNCH, t1: MERGE0, style: 'frantic' }, { t0: MERGE0, t1: GIANT1, style: 'build' }, { t0: 25.4, t1: GULP + 0.4, style: 'tension' },
  { t0: GULP + 0.6, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- render ---------------------------------------
function giantR(t) { if (t < GIANT0) return 0; if (t < STAB) return GIANT_R * E.elas(seg(t, GIANT0, GIANT1)); return gBub(t).r; }
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyScreen(c); applyCam(c, t); gardenBack(t, c);
  const p = evalChar('pip', t), g = evalChar('grim', t), list = bubblesAt(t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  // newly blown bubble on the wand
  if (t >= 0.2 && t < 1.15) { const k = E.o(seg(t, 0.2, 1.15)), b = TREE[0][0]; bubDraw(lerp(BLOWP[0], b.x, k), lerp(BLOWP[1], b.y, k), lerp(14, b.r, k), 'happy'); }
  // back crowd (sky + pile) behind the characters, the near tree in front of them
  for (const b of list) if (!b.tree) bubDraw(b.x, b.y, b.r, b.kind, 0.95);
  if (t >= 13.8 && t < RK1 + 0.1) { const r = rocketTop(t); rocketDraw(r.x, r.y + GR * 0.0, r.rot, t >= LAUNCH ? 1 : 0, t); }
  if (t >= 13.8 && t < 14.3) puff(RK0, LANE - 120, 120, 1 - seg(t, 13.8, 14.3));
  drawActor('pip', t, p);
  if (t < GULP) drawActor('grim', t, g);
  for (const b of list) if (b.tree) bubDraw(b.x, b.y, b.r, b.kind);
  // giant bubble (Grim inside after the gulp)
  const gr = giantR(t);
  if (gr > 1) {
    const gb = t >= STAB ? gBub(t) : { x: GC[0], y: GC[1] }, wob = t >= STAB && t < GULP + 0.6 ? 0.08 * Math.sin((t - STAB) * 30) * Math.exp(-(t - STAB) * 3) : 0;
    const dent = t >= STAB - 0.1 && t < GULP ? 1 : 0;
    if (t >= GULP) drawActor('grim', t, g);
    X.save(); X.translate(gb.x, gb.y); X.scale(1 + wob, 1 - wob - dent * 0.03); bubDraw(0, 0, gr, 'plain', 0.92); X.restore();
    if (t < SHRINK + 0.2) bubFace(gb.x, gb.y, gr, t > GIANT1 + 0.5 ? 1 : 0, t < GULP ? [0.6, 0.5] : [0, 0.4]);
  }
  if (t < GULP) {} else if (t < STAB) {}
  const sb = splitBub(t); if (sb) bubDraw(sb.x, sb.y, sb.r, 'happy');
  const pb = pipBub(t); if (pb) bubDraw(pb.x, pb.y, pb.r, t > BONK && t < BONK + 0.4 ? 'o' : 'happy');
  // pop bursts
  for (let k = 1; k <= 6; k++) { const b = TGT[k]; bubBurst(b.x, b.y, b.r, POPT[k], t); }
  for (let k = 7; k <= 14; k++) bubBurst(EDGE(k - 1) + 260 - GR * 1.45 - 170, LANE - GR - 10, 60, POPT[k], t);
  for (let k = 15; k <= 30; k++) { const r = rocketTop(POPT[k]); bubBurst(r.x + 20, r.y - GR * 2.6, 90, POPT[k], t); }
  bubBurst(GC[0], GC[1], 200, GIANT0 + 0.4, t);
  if (t >= GIANT0 && t < GIANT0 + 0.6) impactRing(GC[0], GC[1], GIANT0 + 0.3, t, GIANT_R * 1.4, '#ffffff', 0.5);
  { const gb = gBub(SPLIT); bubBurst(gb.x, gb.y - gb.r, 80, SPLIT, t); }
  impactBurst(1600 + 20, LANE - GR * 2.6 - 84, STAB, t, 120, '#ffffff');
  if (pb) impactBurst(pb.x + pb.r, pb.y - pb.r * 0.5, BONK, t, 120, '#ffffff');
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0);
  counterHUD(countAt(t), pulseAt(t), seg(t, 0.9, 1.05));
  if (t < 0.12) flash(0.6 * (1 - t / 0.12));
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 2); }
window.renderFrame = renderFrame;
document.fonts.load('100px Lucky').then(() => { window.ready = true; });
