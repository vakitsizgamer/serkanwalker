'use strict';
// ===========================================================================
//  Episode 25 — GRIM VS THE ICE CREAM (amusement park, reuses engine/coaster.js park planes)
//  0.0  HOOK: the ice cream cart drops three scoops and a cherry onto Pip's cone: plop plop plop.
//  2.4  Grim pulls out a giant magnifying glass; a hot sunbeam melts the top scoop: it slides off, SPLAT.
//  7.6  Pip opens a parasol: shade.  10.0 Grim rolls in a huge mirror dish: the beam burns a hole through the parasol
//       and melts the whole cone.
//  14.6 Pip grabs the cart's silver tray and tilts it: the beam bounces back onto Grim: he glows red, his tuft blazes,
//       he runs and dives into the ice cream freezer: HISS.
//  22.4 Pip presses the cart's scoop button: the machine serves a frozen Grim scoop onto the giant sign cone on the roof.
//  27+  Pip puts his saved cherry on top.  Grim sneezes: the cherry flies off and lands in Pip's mouth: chomp.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true; PHYS.g = 3000;
const LANE = CS.ground, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const CART = 1460, LID = 1330, TOPC = [CART, 930], PIPX = 1110, GX = 330, DISH = [560, 1240];
const SC = [0.35, 0.75, 1.15], CHERRY = 1.55, BEAM1 = 4.6, SPLAT1 = 7.1, PARA = 7.8, DISHIN = [10.0, 11.4], BURN = 12.6, MELTALL = 13.6;
const TRAY = 15.0, BOUNCE = 15.9, RUN = 16.7, DIVE = 19.0, BUTTON = 22.4, SERVE = [22.9, 23.6], CHERRY2 = 27.0, SNEEZE = 30.3, CHOMP = 31.0;
const T_END = 36.0; window.T_TOTAL = T_END;
// ------------------------------- Pip ---------------------------------------------------------------
const P = track('pip', PIPX, LANE, { expr: 'happy', set: { faceX: 0.3, faceLook: true } });
P.face(1);
P.at(2.0).face(-1);
P.at(14.3).hopTo(CART - 1.25 * PR, { n: 1, h: 25, d: 0.3 }).wait(0.3).hopTo(PIPX - 60, { n: 1, h: 25, d: 0.3 }).face(-1);
P.at(BUTTON - 1.0).hopTo(CART - 1.25 * PR, { n: 2, h: 25, d: 0.5 }).face(1);
P.at(25.0).hopTo(CART - 1.3 * PR, { n: 1, h: 20, d: 0.3 });
P.at(CHERRY2 - 0.5).jumpTo(CART - 1.3 * PR, LANE, { h: 140 });
P.at(CHOMP - 0.35).jumpTo(CART - 1.3 * PR, LANE, { h: 110 }).wait(T_END + 0.3 - P.t);
// ------------------------------- Grim --------------------------------------------------------------------
const G = track('grim', GX, LANE, { expr: 'evil', set: { faceX: 0.3, faceLook: true } });
G.face(1);
G.at(DISHIN[0] - 0.6).hopTo(-60, { n: 2, h: 30, d: 0.5 }).face(1);
G.path(DISHIN[1] - G.t, t => ({ x: lerp(-60, DISH[0] - 230, E.io(seg(t, DISHIN[0], DISHIN[1]))), y: LANE, rot: 0.12 }));
G.wait(0.1).hopTo(DISH[0] - 210, { n: 1, h: 20, d: 0.25 });
G.at(RUN).run(CART - 150, { d: 1.6 });
G.jumpTo(CART, LID - 30, { h: 260 });
const INBOX = G.t;
G.hide();
G.at(SERVE[0]).show().path(SERVE[1] - SERVE[0], t => { const a = arc(t, SERVE[0], SERVE[1], CART, LID - 30, TOPC[0], TOPC[1], 320); return { x: a.x, y: a.y, air: true, rot: TAU * E.o(seg(t, SERVE[0], SERVE[1])), noLean: true, noFeet: true }; }, { land: 0.5 });
G.path(T_END + 0.3 - G.t, t => ({ x: TOPC[0] + (t > SNEEZE && t < SNEEZE + 0.3 ? -8 : 0), y: TOPC[1], noLean: true, noFeet: true, sx: 1.05, sy: 0.95 }));
// ------------------------------- acting ------------------------------------------------------------------
const CONE = [REST_HANDS[0], [1.05, -0.35]], PARAP = [[-0.75, -0.9], [1.05, -0.35]], TRAYP = [[-0.9, -0.6], [0.9, -1.15]];
AT(P, 0, p => p.hands(CONE, 0.01).look([CART, 1000]).expr('excited'));
for (const t of SC) AT(P, t + 0.02, p => p.impact(0.08));
AT(P, CHERRY + 0.1, p => p.expr('joy').vo('yay', { pitch: 1.3 }));
AT(P, 2.6, p => p.look([PIPX + 110, 1240]).expr('happy').vo('hum', { pitch: 1.25 }));
AT(P, BEAM1 + 0.6, p => p.expr('confused'));
AT(P, BEAM1 + 1.3, p => p.expr('shock').vo('uhoh', { pitch: 1.3 }));
AT(P, SPLAT1, p => p.impact(0.2).expr('sad').vo('aww', { pitch: 1.3 }));
AT(P, SPLAT1 + 0.5, p => p.look('grim').expr('angry').vo('hmph', { pitch: 1.25 }));
AT(P, PARA - 0.2, p => p.hands(PARAP, 0.25).expr('evil'));
AT(P, PARA + 0.4, p => p.expr('happy').vo('giggle', { n: 3, pitch: 1.3 }));
AT(P, DISHIN[0] + 0.3, p => p.expr('confused').look('grim'));
AT(P, BURN, p => p.expr('shock').look([PIPX - 30, 1150]));
AT(P, MELTALL, p => p.expr('sad').vo('aww', { pitch: 1.35 }).look([PIPX + 100, 1300]));
AT(P, 14.1, p => p.hands(null, 0.3).expr('excited').cue('ding', 0.6, 1.4).look([CART, 1300]));
AT(P, TRAY, p => p.hands(TRAYP, 0.25).expr('evil').look('grim'));
AT(P, BOUNCE + 0.3, p => p.expr('laugh').vo('laugh', { n: 3, pitch: 1.3 }));
AT(P, RUN + 0.3, p => p.hands(null, 0.3).expr('shock').look('grim'));
AT(P, DIVE + 0.6, p => p.expr('confused').look([CART, LID]));
AT(P, BUTTON - 0.3, p => p.hands(p.handPose(1, 1.25, -0.6), 0.2).expr('evil'));
AT(P, BUTTON + 0.25, p => p.hands(null, 0.3).look('grim'));
AT(P, SERVE[1] + 0.1, p => p.expr('laugh').vo('laugh', { n: 5, pitch: 1.3 }));
AT(P, CHERRY2 - 0.6, p => p.hands([REST_HANDS[0], [1.0, -1.2]], 0.2).expr('happy'));
AT(P, CHERRY2 + 0.3, p => p.hands(null, 0.3).expr('joy').vo('giggle', { n: 3, pitch: 1.3 }));
AT(P, SNEEZE + 0.1, p => p.expr('shock').look([CART - 60, 1000]));
AT(P, CHOMP, p => p.expr('chew').cue('munch', 0.8, 1.3));
AT(P, CHOMP + 0.8, p => p.expr('joy').vo('yay', { pitch: 1.35 }));
AT(P, T_END - 1.4, p => p.expr('laugh').vo('laugh', { n: 3, pitch: 1.3 }));
AT(G, 0, g => g.look([PIPX + 100, 1240]));
AT(G, 2.4, g => g.expr('evil').vo('giggle', { n: 2 }).hands([REST_HANDS[0], [0.5, -0.4]], 0.2));
AT(G, 3.4, g => g.hands([REST_HANDS[0], [1.3, -0.9]], 0.3).cue('whoosh', 0.4, 1.4));
AT(G, BEAM1 + 1.0, g => g.expr('laugh').vo('laugh', { n: 3 }));
AT(G, SPLAT1 + 0.3, g => g.expr('evil'));
AT(G, PARA + 0.5, g => g.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.5 }));
AT(G, DISHIN[0] - 0.7, g => g.hands(null, 0.2).set({ steam: undefined }).expr('determined'));
AT(G, DISHIN[0], g => g.hands([[0.9, -0.2], [1.2, 0.0]], 0.2).vo('strain', { d: 0.8 }));
AT(G, DISHIN[1] + 0.2, g => g.hands([REST_HANDS[0], [1.3, -0.9]], 0.3).expr('evil').vo('giggle', { n: 3 }));
AT(G, MELTALL, g => g.expr('laugh').vo('laugh', { n: 4 }));
AT(G, TRAY + 0.2, g => g.expr('confused'));
AT(G, BOUNCE, g => g.impact(0.3).expr('shock').hands(null, 0.15).set({ steam: 1 }).vo('scream', { d: 0.8 }));
AT(G, RUN, g => g.expr('scared').look([CART, LID]).vo('scream', { d: 1.4, pitch: 1.1 }));
AT(G, SERVE[0], g => g.set({ steam: undefined }).expr('shock'));
AT(G, SERVE[1], g => g.impact(0.4).expr('angry').look('pip'));
AT(G, CHERRY2 + 0.1, g => g.impact(0.15).expr('confused').look([TOPC[0], TOPC[1] - 230]));
AT(G, CHERRY2 + 0.8, g => g.expr('angry').look('pip').vo('grr', { d: 0.5 }));
AT(G, SNEEZE - 0.5, g => g.expr('strain'));
AT(G, SNEEZE, g => g.impact(0.35).expr('shock').cue('sneeze', 1.0, 0.9));
AT(G, SNEEZE + 0.8, g => g.expr('angry').look('pip'));
P.build(); G.build(); linkProps();
// ------------------------------- props --------------------------------------------------------------------
const SCOL = ['#ff8ac8', '#fff2c8', '#a8e6ff'];
const handOf = (id, t, i) => handWorld(id, t, i, evalChar(id, t));
const gHot = t => t < BOUNCE ? 0 : t < DIVE ? Math.min(1, (t - BOUNCE) * 2) : 0;
function coneAt(t) { const h = handOf('pip', t, 1); return [h[0] + 8, h[1] + 30]; }
function drawCone(x, y, t) {   // cone with scoops; melt state from time
  poly([x - 34, y - 20, x + 34, y - 20, x, y + 90], '#e8a84a', 5); for (let i = 0; i < 3; i++) line(x - 26 + i * 18, y - 14, x - 4 + i * 10, y + 50, '#b8783a', 3);
  const melt = t > BURN + 0.2 ? seg(t, BURN + 0.2, MELTALL) : 0;
  for (let i = 0; i < 3; i++) { if (t < SC[i] + 0.12) continue; if (i === 2 && t > SPLAT1 - 0.4) continue;
    const yy = y - 44 - i * 52 + (t < SC[i] + 0.22 ? -60 * (1 - seg(t, SC[i] + 0.12, SC[i] + 0.22)) : 0), r = 42 * (1 - melt * 0.8);
    if (r > 6) { ell(x, yy + melt * 40 * (i + 1), r, r * 0.85, SCOL[i], 5); ell(x - 12, yy - 12 + melt * 40 * (i + 1), 10, 7, 'rgba(255,255,255,.6)', 0); } }
  const heat = t > BEAM1 && t < SPLAT1 ? seg(t, BEAM1 + 0.4, SPLAT1) : melt; for (let i = 0; i < 4; i++) if (heat > 0.1) { const k = (t * 1.5 + i / 4) % 1; ell(x - 30 + i * 20, y + k * 120 * heat, 7, 11, SCOL[i % 3], 3); }
  if (t > CHERRY + 0.15 && t < BURN) { const cy = t < SPLAT1 - 0.4 ? y - 44 - 2 * 52 - 40 : y - 44 - 52 - 40; circ(x + 4, cy, 16, '#e8203a', 4); line(x + 4, cy - 14, x + 16, cy - 36, '#2a8a2a', 4); }
}
function drawCart(t) {
  const x = CART; rr(x - 170, LID, 340, LANE - 40 - LID, 16, '#ffffff', 6); for (let i = 0; i < 6; i++) rr(x - 170 + i * 58, LID + 20, 28, LANE - 60 - LID - 20, 0, '#a8e6ff', 0); rr(x - 170, LID, 340, LANE - 40 - LID, 16, null, 6);
  for (const dx of [-110, 110]) { circ(x + dx, LANE - 30, 36, OL, 0); circ(x + dx, LANE - 30, 14, '#ffd23f', 0); }
  const lid = t > RUN + 1.0 && t < INBOX + 0.35 ? -1.2 * E.o(seg(t, RUN + 1.0, RUN + 1.3)) : 0; X.save(); X.translate(x - 160, LID); X.rotate(lid); rr(0, -26, 320, 30, 10, '#5ad8ff', 6); X.restore();
  if (t > INBOX) { withAlpha(clamp((t - INBOX) * 2) * (1 - seg(t, SERVE[0], SERVE[0] + 0.5)), () => { for (let i = 0; i < 6; i++) { const k = (t * 1.2 + i / 6) % 1; puff(x - 120 + i * 48, LID - 40 - k * 200, 40 + k * 40, 1 - k); } }); }
  // scoop button + tray hook
  rr(x - 214, LID + 60, 44, 60, 8, '#5a5a8a', 5); circ(x - 192, LID + 70 + (t > BUTTON - 0.05 && t < BUTTON + 0.3 ? 6 : 0), 16, '#ff3d7f', 5);
  if (t < TRAY) ell(x + 196, LID + 120, 30, 70, lgrad(0, LID + 50, 0, LID + 190, ['#ffffff', '#b8c8d8']), 5);
  // pole + giant sign cone on the roof
  rr(x - 12, TOPC[1] + 100, 24, LID - TOPC[1] - 100, 6, '#ff3d7f', 5);
  poly([x - 80, TOPC[1] + 10, x + 80, TOPC[1] + 10, x, TOPC[1] + 220], '#e8a84a', 6); for (let i = 0; i < 4; i++) line(x - 60 + i * 30, TOPC[1] + 20, x - 20 + i * 15, TOPC[1] + 150, '#b8783a', 4);
  // umbrella of the cart
  line(x + 150, LID, x + 150, 1000, '#ffffff', 10); for (let i = 0; i < 6; i++) poly([x + 150, 900, x + 150 + (i - 3) * 60, 1010, x + 150 + (i - 2) * 60, 1010], i % 2 ? '#ffffff' : '#ff3d7f', 5);
}
function drawGrimFrozen(g, t) {   // ice shell on the served Grim, then melting drips
  if (t < SERVE[0]) return; const k = seg(t, SERVE[0], SERVE[1]); withAlpha(0.55 * k, () => ell(g.x, g.y - GR, GR * 1.18, GR * 1.12, '#bfeaff', 6));
  withAlpha(k, () => { ell(g.x - 40, g.y - 2 * GR + 10, 30, 12, 'rgba(255,255,255,.85)', 0, -0.4); for (let i = 0; i < 5; i++) poly([g.x - 70 + i * 35, g.y - 20, g.x - 58 + i * 35, g.y - 20, g.x - 64 + i * 35, g.y + 20 + (i % 2) * 16], '#dff6ff', 3); });
  if (t > CHERRY2 && t < SNEEZE) { circ(g.x + 6, g.y - 2 * GR - 20, 22, '#e8203a', 5); line(g.x + 6, g.y - 2 * GR - 40, g.x + 22, g.y - 2 * GR - 70, '#2a8a2a', 5); }
}
function cherryFlight(t) {   // Pip's saved cherry: thrown onto Grim, then sneezed into Pip's mouth
  if (t > CHERRY2 - 0.45 && t < CHERRY2) { const h = handOf('pip', CHERRY2 - 0.45, 1), a = arc(t, CHERRY2 - 0.45, CHERRY2, h[0], h[1], TOPC[0] + 6, TOPC[1] - 2 * GR - 20, 160); return [a.x, a.y]; }
  if (t > SNEEZE && t < CHOMP) { const p = evalChar('pip', CHOMP), a = arc(t, SNEEZE, CHOMP, TOPC[0] + 6, TOPC[1] - 2 * GR - 20, p.x + 10, p.y - PR * 0.7, 240); return [a.x, a.y]; }
  return null;
}
function beam(x0, y0, x1, y1, w0, w1, a) {   // hot sunbeam (glowing wedge)
  if (a <= 0) return; const an = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(an), ny = Math.cos(an);
  X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = a;
  X.beginPath(); X.moveTo(x0 + nx * w0, y0 + ny * w0); X.lineTo(x1 + nx * w1, y1 + ny * w1); X.lineTo(x1 - nx * w1, y1 - ny * w1); X.lineTo(x0 - nx * w0, y0 - ny * w0); X.closePath();
  X.fillStyle = lgrad(x0, y0, x1, y1, ['rgba(255,240,150,.3)', 'rgba(255,200,60,.85)']); X.fill(); X.restore(); glowDot(x1, y1, 50 + w1 * 3, 'rgba(255,230,120,1)', a); }
function beamTarget(t) { if (t < PARA) { const c = coneAt(t); return [c[0], c[1] - 150]; } if (t < BURN) { const h = handOf('pip', t, 0); return [h[0] + 10, h[1] - 140]; } const c = coneAt(t); return [c[0], c[1] - 80]; }
function drawParasol(t) { if (t < PARA - 0.1 || t > MELTALL + 0.5) return; const h = handOf('pip', t, 0), k = E.back(seg(t, PARA - 0.1, PARA + 0.2));
  line(h[0], h[1], h[0] + 10, h[1] - 140, '#5a3a2a', 7); X.save(); X.translate(h[0] + 10, h[1] - 140); X.scale(k, 1);
  for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 30, 170, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6); X.closePath(); sty(i % 2 ? '#ffffff' : '#5ad84a', 5); X.fill(); X.stroke(); }
  if (t > BURN) { const r = 20 + 30 * seg(t, BURN, BURN + 0.4); ell(-60, -40, r, r * 0.8, '#3a2a1a', 4); for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; withAlpha(0.7 * (1 - q), () => circ(-60 + Math.sin(q * 6) * 14, -60 - q * 120, 14 + q * 20, '#8a8a8a', 0)); } }
  X.restore(); }
function drawTray(t) { if (t < TRAY || t > RUN + 0.6) return; const h = handOf('pip', t, 1); X.save(); X.translate(h[0] + 20, h[1] - 30); X.rotate(-0.5); ell(0, 0, 32, 80, lgrad(0, -80, 0, 80, ['#ffffff', '#b8c8d8', '#e8f0ff']), 6); glowDot(0, -20, 50, '#ffffff', 0.6); X.restore(); }
function drawMagnifier(t) { if (t < 3.3 || t > BOUNCE) return; const h = handOf('grim', t, 1); X.save(); X.translate(h[0], h[1]); X.rotate(-0.5); rr(-10, 0, 20, 90, 8, '#8a5a2a', 5); X.restore();
  const cx = h[0] + 40, cy = h[1] - 60; circ(cx, cy, 64, null, 14); withAlpha(0.35, () => circ(cx, cy, 58, '#bfeaff', 0)); circ(cx, cy, 64, null, 8, '#ffd23f'); return [cx, cy]; }
function drawDish(t) { if (t < DISHIN[0] - 0.1 || t > BOUNCE) return; const x = lerp(-60, DISH[0], E.io(seg(t, DISHIN[0], DISHIN[1]))) + 170;
  rr(x - 30, DISH[1] + 120, 60, LANE - DISH[1] - 120, 6, '#5a5a8a', 5); for (const dx of [-60, 60]) circ(x + dx, LANE - 20, 20, OL, 0);
  ell(x, DISH[1], 190, 190, lgrad(x - 190, 0, x + 190, 0, ['#e8f0ff', '#ffffff', '#b8c8d8']), 8); ell(x, DISH[1], 140, 140, null, 4); glowDot(x - 50, DISH[1] - 60, 120, '#ffffff', 0.5); return [x, DISH[1]]; }
// ------------------------------- sound / camera ---------------------------------------------------------
for (const t of SC) cue(t + 0.2, 'squish', 0.7, 1.4); cue(CHERRY + 0.2, 'pop', 0.6, 1.6);
cue(BEAM1, 'sizzle', 0.7, 1.2); cue(SPLAT1, 'snow_splat', 0.9, 1.1); camPunch(SPLAT1, 0.05);
cue(PARA, 'cloth', 0.8, 1.2); cue(DISHIN[0], 'scrape', 0.6, 1.0); cue(BURN, 'sizzle', 0.9, 0.9); cue(MELTALL, 'squish', 0.6, 0.8);
cue(TRAY, 'ting', 0.8, 1.3); cue(BOUNCE, 'ting', 1.0, 1.0); cue(BOUNCE + 0.05, 'sizzle', 0.9, 1.0); hitStop(BOUNCE, 0.08); camPunch(BOUNCE, 0.08);
cue(DIVE, 'whoosh', 0.7, 1.0); cue(INBOX, 'steam', 1.0, 0.8); cue(INBOX + 0.05, 'sizzle', 0.8, 0.8); addShake(INBOX, 14, 0.35); cue(INBOX + 0.4, 'thud', 0.6, 1.0);
cue(BUTTON, 'click', 0.9, 1.0); cue(BUTTON + 0.25, 'rumble', 0.6, 1.2); cue(SERVE[0], 'pop', 0.9, 0.9); cue(SERVE[1], 'thud', 0.8, 0.9); hitStop(SERVE[1], 0.07); camPunch(SERVE[1], 0.07);
cue(CHERRY2, 'pop', 0.7, 1.5); cue(SNEEZE + 0.1, 'whoosh', 0.5, 1.5); cue(T_END - 0.3, 'ding', 0.5, 1.5);
const MUSIC = [{ t0: 0, t1: 2.3, style: 'happy' }, { t0: 2.4, t1: SPLAT1, style: 'sneaky' }, { t0: PARA, t1: BURN, style: 'build' }, { t0: BURN + 0.3, t1: BOUNCE, style: 'tension' },
  { t0: BOUNCE + 0.3, t1: INBOX, style: 'chase' }, { t0: SERVE[1] + 0.3, t1: T_END - 0.3, style: 'party' }];
window.CUES = CUES; window.MUSIC = MUSIC;
const SHOT = shots([
  { t: 0, on: ['pip'], size: 'close' }, { t: 2.4, on: ['grim'], size: 'close' }, { t: 4.4, on: ['pip', 'grim'], size: 'wide' }, { t: 6.6, on: ['pip'], size: 'close' },
  { t: 7.6, on: ['pip', 'grim'], size: 'wide' }, { t: 12.4, on: ['pip'], size: 'medium' }, { t: 14.0, on: ['pip', 'grim'], size: 'wide' },
  { t: RUN + 0.2, on: ['grim'], size: 'wide', follow: true }, { t: DIVE + 1.0, on: ['pip'], size: 'wide' }, { t: SERVE[1] + 0.1, on: ['pip', 'grim'], size: 'medium' },
  { t: CHERRY2 + 0.8, on: ['grim'], size: 'close' }, { t: SNEEZE - 0.2, on: ['pip', 'grim'], size: 'medium' },
], { end: T_END });
const CUTS = SHOT.cuts; const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 });
window.QA = { surfaces: [{ name: 'lid', y: LID - 30, x0: CART - 170, x1: CART + 170 }, { name: 'sign', y: TOPC[1], x0: TOPC[0] - 60, x1: TOPC[0] + 60, t0: SERVE[0] }],
  ignore: [{ check: 'hand-jitter', t0: 0, t1: 0.3 }, { check: 'floating', who: 'grim', t0: SERVE[0], t1: T_END }, { check: 'prop-floating' }] };
// ------------------------------- render ---------------------------------------------------------------------
function drawScene(t) {
  const c = cam(t), p = evalChar('pip', t), g = evalChar('grim', t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  csSky(c, t); csFarLayer(c, t); csMidLayer(c, t); applyCam(c, t);
  csGround(c, t, c.x - W / c.z, c.x + W / c.z);
  const sun = [c.x - 300 / c.z, c.y - 820 / c.z]; X.save(); X.globalCompositeOperation = 'lighter'; glowDot(sun[0], sun[1], 260, 'rgba(255,230,120,.9)', 0.8); X.restore(); circ(sun[0], sun[1], 70, '#ffe24a', 0);
  drawCart(t);
  const dsh = drawDish(t);
  for (const s of [p, g]) if (!s.hidden && s.y > LANE - 400) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  if (!g.hidden) { drawActor('grim', t, g); const hk = gHot(t); if (hk > 0) { withAlpha(0.45 * hk, () => ell(g.x, g.y - GR, GR, GR, '#ff3a1a', 0)); for (let i = 0; i < 3; i++) { const q = (t * 2 + i / 3) % 1; puff(g.x + (i - 1) * 40, g.y - 2 * GR - q * 120, 20 + q * 20, 0.8 * (1 - q), '#d8d0d0'); } }
    drawGrimFrozen(g, t); }
  drawActor('pip', t, p);
  if (t < MELTALL + 0.6) { const cc = coneAt(t); withAlpha(t > MELTALL ? 1 - seg(t, MELTALL + 0.2, MELTALL + 0.6) : 1, () => drawCone(cc[0], cc[1], t)); }
  if (t > SPLAT1 - 0.4 && t < SPLAT1) { const cc = coneAt(SPLAT1 - 0.4), k = seg(t, SPLAT1 - 0.4, SPLAT1); ell(cc[0] + 30 * k, lerp(cc[1] - 148, LANE - 14, k * k), 42, 36, SCOL[2], 5); }
  if (t > SPLAT1) { const cc = coneAt(SPLAT1 - 0.4); ell(cc[0] + 30, LANE - 4, 70, 16, SCOL[2], 4); }
  drawParasol(t); drawTray(t);
  const mg = drawMagnifier(t);
  if (mg && t > BEAM1 - 0.3) { const tg = beamTarget(t), on = seg(t, BEAM1 - 0.3, BEAM1); beam(mg[0], mg[1] - 600, mg[0], mg[1], 120, 60, 0.35 * on);
    const src = dsh && t > DISHIN[1] ? dsh : mg; const w = dsh && t > DISHIN[1] ? 60 : 30; if (t < TRAY + 0.3) beam(src[0], src[1], tg[0], tg[1], w, 8, on);
    if (dsh && t > DISHIN[1]) beam(dsh[0], dsh[1] - 700, dsh[0], dsh[1], 260, 150, 0.3);
    if (t > TRAY + 0.3) { const h = handOf('pip', t, 1), tr = [h[0] + 20, h[1] - 30]; beam(src[0], src[1], tr[0], tr[1], w, 14, 1); beam(tr[0], tr[1], g.x, g.y - GR, 14, 40, seg(t, TRAY + 0.3, BOUNCE)); } }
  const ch = cherryFlight(t); if (ch) circ(ch[0], ch[1], 18, '#e8203a', 5);
  if (t > SNEEZE && t < SNEEZE + 0.6) for (let i = 0; i < 4; i++) puff(TOPC[0] - 80 - i * 40 * seg(t, SNEEZE, SNEEZE + 0.6) * 4, TOPC[1] - GR - i * 10, 24 + i * 8, 1 - seg(t, SNEEZE, SNEEZE + 0.6), '#e8f6ff');
  drawImpactFrames(t);
  for (const e of P.events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 44);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
