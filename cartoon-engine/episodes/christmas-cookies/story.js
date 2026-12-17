'use strict';
// ===========================================================================
//  Episode 21 — GRIM VS THE CHRISTMAS COOKIES (the warm Christmas living room, fireplace moved to the right).
//  Open question through the whole episode: "who gets the last cookie?"
//
//  t      beat
//  0.0    HOOK: Pip hops to the coffee table and reaches for a cookie; a candy-cane hook on a line drops from above
//         and snatches it just before his hand.  The camera whips up after it: Grim sits on the tree top
//         (the star knocked crooked), catches it and munches.
//  ~3.4   Pip runs for the glass cake dome, carries it overhead and covers the plate.  Grim's hook goes
//         tink, tink on the glass... then hooks the knob and yanks: the dome flies up and drops over Pip (squashed).
//         Grim fishes the second cookie while Pip pounds on the glass.
//  ~13    Pip springs out (the dome tumbles away).  Idea: a giant Christmas cracker.  He ties one end to the table
//         leg and the other to the last cookie, then whistles innocently.
//  ~17    Grim reels the last cookie up: the cracker rises with it, the string to the table goes taut: BANG.
//         Confetti, Grim blown off the tree top, crashes down the branches, a paper crown lands on his head.
//         The cookie falls into Pip's hands.
//  ~24    Grim's biggest move: climbs back up and rocks the tree like a catapult, aiming at Pip and the cookie...
//         the tree whips him too far: over Pip's head, into the fireplace: FWOOSH, up the chimney.
//  ~31    Pip munches the last cookie and sips the milk.
//  end    Grim drops back down the chimney into the ashes, black with soot, crown crooked; a lump of coal falls
//         after him: CLONK.  Pip raises his milk in a toast.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
PHYS.g = 3000;
const GB = PHYS.g;
XM.fire = { x0: 1760, x1: 2080, mantel: 1100 };       // fireplace on the right for this episode
XM.socket = [2330, 1395];
const LANE = XM.floor, WB = XM.wb;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const hopH = { pip: 1.1, grim: 0.85 };
const jd = h => Math.sqrt(8 * h / GB);
const handEst = (fx, fy, dir, hx, hy, R) => [fx + dir * (Math.abs(hx) + 0.04) * R, fy + (hy - 1) * R];

// ------------------------------- set layout ------------------------------------------------------
const TX = 1480, TY = 1385;                         // coffee table centre and top
const CKR = 26, CKY = TY - 10 - CKR;                // cookies stand on the plate
const CKX = { c1: TX - 44, c2: TX + 44, c3: TX };
const TIP = treeTop(0), SIT = 26;                   // Grim sits on the tree tip
const GSEAT = [TIP[0], TIP[1] + SIT];
const FIRE_X = (XM.fire.x0 + XM.fire.x1) / 2, HEARTH = WB - 4;
const DOME_S = 1.25, DOME_H = 196;
const GHP = [0.95, -0.25];                          // Grim's line hand pose (front hand)
const HANDG = handEst(GSEAT[0], GSEAT[1], 1, ...GHP, GR);

// ------------------------------- props -------------------------------------------------------
const BITES = { c1: [], c2: [], c3: [] };
const nBites = (id, t) => BITES[id].filter(b => t >= b).length;
for (const id of ['c1', 'c2', 'c3']) defineProp(id, { x: CKX[id], y: CKY + CKR, r: CKR, grip: [0, 20], landSfx: null, draw: (x, y, r, t) => ckCookie(0, 0, CKR, 0, nBites(id, t)) });
defineProp('dome', { x: 800, y: LANE, w: 325, h: DOME_H, landSfx: null, draw: () => ckDome(0, DOME_H / 2, DOME_S, 0) });
let CR_OPEN = 1e9;
const crOpen = t => clamp((t - CR_OPEN) / 0.35);
defineProp('cracker', { x: 1150, y: LANE, w: 260, h: 60, landSfx: null, draw: (x, y, r, t) => ckCracker(0, 0, 0, crOpen(t)) });
let SIP = [1e9, 1e9];
const milkLevel = t => 0.85 - 0.6 * seg(t, SIP[0], SIP[1]);
defineProp('milk', { x: TX + 150, y: TY - 2, w: 56, h: 104, grip: [0, -18], landSfx: null, draw: (x, y, r, t) => ckMilk(0, 52, milkLevel(t)) });

// ------------------------------- the candy-cane hook ------------------------------------------
// HOOK: list of { t0, t1, f(t) → [x, y] } for the hook's curl; outside them it hangs under Grim's hand.
const HOOK = [];
const hookRest = () => [HANDG[0] + 6, HANDG[1] + 70];
function hookAt(t) { for (const h of HOOK) if (t >= h.t0 && t < h.t1) return h.f(t); return hookRest(); }
function hookDrop(t0, to, d = 0.35) { const a = hookAt(t0 - 1e-4); HOOK.push({ t0, t1: t0 + d, f: t => { const k = seg(t, t0, t0 + d); return [lerp(a[0], to[0], E.io(k)), lerp(a[1], to[1], k * k)]; } }); return t0 + d; }
function hookHold(t0, t1, p) { HOOK.push({ t0, t1, f: () => p }); return t1; }
function hookUp(t0, d = 0.3) { const a = hookAt(t0 - 1e-4), b = hookRest(); HOOK.push({ t0, t1: t0 + d, f: t => { const k = E.o(seg(t, t0, t0 + d)); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; } }); return t0 + d; }
// reel a cookie from its spot to the hand: it swings in under the hand while it rises
function reelPath(t0, d, from, swing = 1) {
  const to = [HANDG[0], HANDG[1] + 34];
  return t => { const k = seg(t, t0, t0 + d); return [lerp(from[0], to[0], swing ? E.o(k) : k) + Math.sin(k * 9) * 14 * (1 - k), lerp(from[1], to[1], 1 - Math.pow(1 - k, 1.6))]; };
}
const hookOnCookie = id => [CKX[id], CKY - 22];

// =============================== B1: HOOK — the first cookie ============================================
const P = track('pip', 1060, LANE, { expr: 'happy', set: { faceX: 0.35, faceLook: true } });
const G = track('grim', GSEAT[0], GSEAT[1], { expr: 'evil', lane: LANE, set: { faceX: 0.35, faceLook: true } });
const PX1 = 1330;
P.at(0.05).hopTo(PX1, { n: 2, h: 55, d: 0.5 }).face(1);
const REACH1 = 0.7, SNATCH1 = 0.84, YANK1 = 0.9, REEL1 = 0.52, CATCH1 = YANK1 + REEL1;
hookDrop(0.4, hookOnCookie('c1'), SNATCH1 - 0.4);
hookHold(SNATCH1, YANK1, hookOnCookie('c1'));
const R1 = reelPath(YANK1, REEL1, hookOnCookie('c1'));
HOOK.push({ t0: YANK1, t1: CATCH1, f: R1 });
propPath('c1', YANK1, CATCH1, (k, t) => { const h = R1(t); return { x: h[0], y: h[1] + 22, rot: Math.sin(t * 14) * 0.3 }; });
G.at(CATCH1).catch('c1', { pose: GHP, hand: 1 });
const MOUTH = [0.55, -0.55];
const EAT1 = CATCH1 + 0.25;
BITES.c1 = [EAT1 + 0.2, EAT1 + 0.45, EAT1 + 0.7];
PROPS.c1.hidden.push([EAT1 + 0.7, 1e9]);

// =============================== B2: the glass dome ==================================================
const T2 = EAT1 + 1.35;                                                  // ≈ 3.4
P.at(T2).hopToReach(800, { n: 3, h: 50, d: 0.6 });
P.grab('dome', { reach: [1.4, 0.2], carry: [0.25, -2.05] });
P.wait(0.1).hopTo(PX1, { n: 3, h: 45, d: 0.65 }).face(1);
P.place('dome', TX, TY);
const DOME_ON = P.t;
P.wait(0.15);
// Grim: tink, tink on the glass with the hook
const KNOB = [TX, TY - DOME_H + 18];
const TINK1 = hookDrop(DOME_ON + 0.45, KNOB, 0.32);
HOOK.push({ t0: TINK1, t1: TINK1 + 0.22, f: t => { const k = seg(t, TINK1, TINK1 + 0.22); return [KNOB[0] + 8 * k, KNOB[1] - 70 * Math.sin(Math.PI * k)]; } });
const TINK2 = TINK1 + 0.22;
HOOK.push({ t0: TINK2, t1: TINK2 + 0.3, f: t => { const k = seg(t, TINK2, TINK2 + 0.3); return [KNOB[0] + 8 - 8 * k, KNOB[1] - 120 * Math.sin(Math.PI * k)]; } });
const TINK3 = TINK2 + 0.3;
const HOOKED = TINK3 + 0.75;                                              // Grim thinks, then hooks the knob
hookUp(TINK3, 0.35);
hookDrop(HOOKED - 0.35, KNOB, 0.35);
const YANKD = HOOKED + 0.22, DAPEX = [1405, 1010], DSLIP = YANKD + 0.36;
const DLAND_Y = LANE - DOME_H / 2;
const DFALL = Math.sqrt(2 * (DLAND_Y - DAPEX[1]) / GB), DOMEDOWN = DSLIP + DFALL;
hookHold(HOOKED, YANKD, KNOB);
propPath('dome', YANKD, DOMEDOWN, (k, t) => {
  t = Math.min(t, DOMEDOWN);
  if (t < DSLIP) { const u = E.o(seg(t, YANKD, DSLIP)); return { x: lerp(TX, DAPEX[0], u), y: lerp(TY - DOME_H / 2, DAPEX[1] + DOME_H / 2 - 18, u), rot: -0.35 * Math.sin(Math.PI * u) }; }
  const u = t - DSLIP; return { x: lerp(DAPEX[0], PX1, seg(t, DSLIP, DOMEDOWN)), y: DAPEX[1] + DOME_H / 2 - 18 + (DLAND_Y - DAPEX[1] - DOME_H / 2 + 18) * (u / DFALL) ** 2, rot: 0.15 * (1 - seg(t, DSLIP, DOMEDOWN)) };
});
HOOK.push({ t0: YANKD, t1: DSLIP, f: t => { const s = propState('dome', t); return [s.x + Math.sin(s.rot) * 80, s.y - Math.cos(s.rot) * 80 - 18]; } });
hookUp(DSLIP, 0.4);
// Pip under the dome: squashed flat, pounding on the glass
P.at(Math.max(P.t, DOMEDOWN - 0.01));
const SQ = { sx: 1.26, sy: 0.7 };
// Grim fishes cookie 2 while Pip is trapped
const DROP2 = DOMEDOWN + 0.55, SNATCH2 = hookDrop(DROP2, hookOnCookie('c2'), 0.4), YANK2 = SNATCH2 + 0.12, REEL2 = 0.85, CATCH2 = YANK2 + REEL2;
hookHold(SNATCH2, YANK2, hookOnCookie('c2'));
const R2 = reelPath(YANK2, REEL2, hookOnCookie('c2'));
HOOK.push({ t0: YANK2, t1: CATCH2, f: R2 });
propPath('c2', YANK2, CATCH2, (k, t) => { const h = R2(t); return { x: h[0], y: h[1] + 22, rot: Math.sin(t * 12) * 0.3 }; });
G.at(CATCH2).catch('c2', { pose: GHP, hand: 1 });
const EAT2 = CATCH2 + 0.3;
BITES.c2 = [EAT2 + 0.25, EAT2 + 0.55, EAT2 + 0.85];
PROPS.c2.hidden.push([EAT2 + 0.85, 1e9]);
const ESC = EAT2 + 1.45;                                                  // Pip springs out
P.path(ESC - P.t, t => { const k = seg(t, DOMEDOWN, DOMEDOWN + 0.18), pound = t > CATCH2 - 0.6 && t < EAT2 + 1.0 ? Math.abs(Math.sin((t - CATCH2) * 9)) : 0;
  return { x: PX1 + 3 * Math.sin(t * 40) * pound, y: LANE, sx: lerp(1, SQ.sx, E.back(k)), sy: lerp(1, SQ.sy, E.back(k)), noLean: true }; });
P.jumpTo(PX1 - 40, LANE, { h: 240 / hopH.pip, antic: false, face: false });
const ESCL = P.t;
const DOME_OFF = [840, DLAND_Y];
propPath('dome', ESC, ESC + 0.85, (k, t) => { const a = arc(t, ESC, ESC + 0.85, PX1, DLAND_Y, DOME_OFF[0], DOME_OFF[1], 330); return { x: a.x, y: a.y, rot: -TAU * E.io(k) }; }, { land: 'clang', g: 0.5 });

// =============================== B3: the cracker trap ===========================================
const IDEA = ESCL + 0.4;
P.at(IDEA + 0.7).hopToReach(1150, { n: 2, h: 40, d: 0.45 });
P.grab('cracker', { reach: [1.4, 0.55], carry: [1.0, -0.4] });
P.wait(0.05).hopTo(TX - 190, { n: 2, h: 40, d: 0.5 }).face(1);
const CR_REST = [TX - 30, LANE];
P.place('cracker', CR_REST[0], CR_REST[1]);
const TIE1 = P.t;
P.hands(P.handPose(1, 1.0, 0.7), 0.15).wait(0.45).hands(P.handPose(1, 1.35, -0.4), 0.2).wait(0.55);
const TIE2 = P.t;
P.hands(null, 0.2).wait(0.2).hopTo(1170, { n: 2, h: 40, d: 0.5 }).face(1);
const INNOCENT = P.t;

// Grim spots the last cookie, casts, reels: the cracker rises with it, the table string goes taut: BANG
const DROP3 = Math.max(INNOCENT + 0.3, EAT2 + 2.2);
const SNATCH3 = hookDrop(DROP3, hookOnCookie('c3'), 0.42), YANK3 = SNATCH3 + 0.25, REEL3 = 1.5;
hookHold(SNATCH3, YANK3, hookOnCookie('c3'));
const R3 = reelPath(YANK3, REEL3, hookOnCookie('c3'), 0);
const BANG = YANK3 + REEL3 * 0.78;
HOOK.push({ t0: YANK3, t1: BANG, f: R3 });
CR_OPEN = BANG;
// the cracker: lies on the floor until the cookie has lifted its string, then hangs under the cookie
const CRS = 42, CRL = 130;                                                 // string cookie→cracker, half length
function crackerHang(t) {
  const h = R3(t), c = [h[0], h[1] + 22], top = [c[0], c[1] + CRS];
  const lift = clamp((CR_REST[1] - 30 - top[1] - 2 * CRL) / 160 + 1);      // 0 on the floor … 1 hanging
  const hang = { x: top[0] - 6, y: top[1] + CRL, rot: Math.PI / 2 };
  const rest = { x: CR_REST[0], y: CR_REST[1] - 30, rot: 0 };
  const k = E.sm(clamp((t - YANK3) / (REEL3 * 0.35)));
  return { x: lerp(rest.x, hang.x, k), y: lerp(rest.y, Math.min(rest.y, hang.y), k), rot: lerp(0, hang.rot, k), lift };
}
propPath('cracker', YANK3, BANG, (k, t) => crackerHang(t));
const CRB = crackerHang(BANG);
propPath('cracker', BANG, BANG + 1.1, (k, t) => { const u = t - BANG; return { x: CRB.x, y: CRB.y + 0.5 * GB * u * u * 0.6, rot: CRB.rot }; }, { rest: false });
const LEG = [TX, LANE - 46];
const LEGLEN = Math.hypot(CRB.x - LEG[0], CRB.y + CRL - LEG[1]);

// the last cookie: knocked loose by the bang, falls into Pip's hands
const C3B = (() => { const h = R3(BANG); return [h[0], h[1] + 22]; })();
const PCATCHX = 1235;
P.at(BANG + 0.35).run(PCATCHX, { d: 0.3 }).face(-1);
const PC3 = handEst(PCATCHX, LANE, -1, 1.2, -0.3, PR);
const CATCH3 = BANG + 1.1;
const LOB3 = (() => { let a = 0, b = 3000; const f = h => { const ya = Math.min(C3B[1], PC3[1]) - h; return Math.sqrt(2 * (C3B[1] - ya) / GB) + Math.sqrt(2 * (PC3[1] - ya) / GB); };
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (f(m) < CATCH3 - BANG) a = m; else b = m; } const h = (a + b) / 2, ya = Math.min(C3B[1], PC3[1]) - h, tu = Math.sqrt(2 * (C3B[1] - ya) / GB);
  return u => [lerp(C3B[0], PC3[0], u / (CATCH3 - BANG)), C3B[1] - GB * tu * u + 0.5 * GB * u * u]; })();
propPath('c3', YANK3, CATCH3, (k, t) => { if (t < BANG) { const h = R3(t); return { x: h[0], y: h[1] + 22, rot: Math.sin(t * 10) * 0.2 }; } const [x, y] = LOB3(t - BANG); return { x, y, rot: (t - BANG) * 9 }; });
P.at(CATCH3).catch('c3', { pose: [1.2, -0.3], hand: 0 });

// Grim: blown up and back off the tree top, crashes down the branches to the floor
const GFALL0 = BANG, GAPEX = [880, 430], GLANDX = 690;
const GUP = 0.3, GDN = Math.sqrt(2 * (LANE - GAPEX[1]) / GB), GLAND = GFALL0 + GUP + GDN;
G.at(Math.max(G.t, GFALL0 - 0.01));
G.path(GLAND - G.t, t => {
  if (t < GFALL0 + GUP) { const k = E.o(seg(t, GFALL0, GFALL0 + GUP)); return { x: lerp(GSEAT[0], GAPEX[0], k), y: lerp(GSEAT[1], GAPEX[1], k), air: true, rot: -2.2 * k, noLean: true }; }
  const u = t - GFALL0 - GUP, k = u / GDN; return { x: lerp(GAPEX[0], GLANDX, k), y: GAPEX[1] + 0.5 * GB * u * u, air: true, rot: -2.2 - 4 * k, noLean: true };
}, { land: 0.4 });
cue(GLAND, 'thud', 0.9, 0.9);
G.tumble(-110, { d: 0.55, turns: 1 });
const GDOWN = G.t, GSTILL = G.x;
const CROWN_ON = GDOWN + 0.45;

// =============================== B4: the tree catapult ==============================================
const CLIMB = CROWN_ON + 1.6;
const BRANCH = [835, 1188];
G.at(CLIMB).jumpTo(BRANCH[0], BRANCH[1], { h: (LANE - BRANCH[1] + 140) / hopH.grim, on: 'branch' }).face(1);
const BR_LAND = G.t;
G.wait(0.3).jumpTo(GSEAT[0], GSEAT[1], { h: (BRANCH[1] - GSEAT[1] + 120) / hopH.grim, on: 'treetop' });
const TOP2 = G.t;
// rocking: three swings, growing, the last one launches him to the right
const ROCK0 = TOP2 + 0.5, SWP = 0.62, NSW = 3, LAUNCH = ROCK0 + SWP * (NSW + 0.25), WMAX = 0.46;
function rockW(t) { const k = (t - ROCK0) / SWP, A = 0.1 + (WMAX - 0.1) * clamp(k / (NSW + 0.25)); return A * Math.sin(TAU * k); }
G.at(ROCK0);
G.path(LAUNCH - ROCK0, t => { const w = rockW(t), [x, y] = treeTop(w); return { x: x + Math.sin(w) * SIT, y: y + Math.cos(w) * SIT, rot: w * 1.2, air: true, noLean: true }; });
const LP = (() => { const w = rockW(LAUNCH), [x, y] = treeTop(w); return [x + Math.sin(w) * SIT, y + Math.cos(w) * SIT]; })();
const FLAND = [FIRE_X, HEARTH];
const LAH = 170, LUP = Math.sqrt(2 * LAH / GB), LDN = Math.sqrt(2 * (FLAND[1] - LP[1] + LAH) / GB), FIRE_T = LAUNCH + LUP + LDN;
G.path(FIRE_T - LAUNCH, t => { const u = t - LAUNCH, k = u / (LUP + LDN), sh = seg(t, FIRE_T - 0.18, FIRE_T);
  return { x: lerp(LP[0], FLAND[0], k), y: LP[1] - GB * LUP * u + 0.5 * GB * u * u, air: true, rot: 0.5 + TAU * E.o(k), sx: 1 - 0.15 * sh, sy: 1 - 0.15 * sh, noLean: true }; });
// tree springs back after the launch
function treeWob(t) {
  if (t >= ROCK0 && t < LAUNCH) return rockW(t);
  let w = 0;
  if (t >= LAUNCH) { const u = t - LAUNCH; w += WMAX * Math.exp(-u * 3.2) * Math.cos(u * 11); }
  for (const [t0, a] of TREE_KICKS) { const u = t - t0; if (u > 0 && u < 2) w += a * Math.exp(-u * 4) * Math.sin(u * 14); }
  return w;
}
const TREE_KICKS = [[BANG, -0.12], [BANG + 0.5, 0.06], [BR_LAND, 0.04], [TOP2, 0.05]];
// in the fire: FWOOSH, then up the chimney
const FWOOSH = FIRE_T + 0.32, ROCKET = FWOOSH + 0.5, GONE_UP = ROCKET + 0.3;
G.path(GONE_UP - FIRE_T, t => {
  const sc = 0.85;
  if (t < ROCKET) { const k = seg(t, FIRE_T, FIRE_T + 0.15), jig = t > FWOOSH ? Math.sin(t * 60) * 3 : 0; return { x: FLAND[0] + jig, y: HEARTH, sx: sc * (1 + 0.2 * Math.sin(Math.PI * k)), sy: sc * (1 - 0.2 * Math.sin(Math.PI * k)) * (t > FWOOSH ? 1.08 : 1), noLean: true }; }
  const u = t - ROCKET; return { x: FLAND[0], y: HEARTH - 2600 * u * u - 300 * u, air: true, sx: sc * 0.85, sy: sc * 1.25, noLean: true };
});
G.hide();
// Pip: watches with the cookie, ducks as Grim flies over
const PX5 = 1610;
P.at(Math.max(P.t, LAUNCH - 2.2)).hopTo(PX5, { n: 3, h: 40, d: 0.7 }).face(-1);
const DUCK = LAUNCH + LUP + LDN * 0.45;

// =============================== B5: Pip eats the cookie, sips the milk ===================================
const EAT3 = GONE_UP + 0.6;
BITES.c3 = [EAT3 + 0.3, EAT3 + 0.6, EAT3 + 0.9];
PROPS.c3.hidden.push([EAT3 + 0.9, 1e9]);
P.at(EAT3 + 1.3).face(1);
P.grab('milk', { reach: [0.7, -0.05], carry: [0.75, -0.55], hand: 1 });
SIP = [P.t + 0.25, P.t + 0.95];

// =============================== B6: back down the chimney + coal =====================================
const DROPG = SIP[1] + 0.55, GROUND_IN = DROPG + Math.sqrt(2 * 600 / GB);
G.at(Math.max(G.t, DROPG - 0.01)).show();
G.path(GROUND_IN - G.t, t => { const u = Math.max(0, t - DROPG); return { x: FLAND[0], y: HEARTH - 600 + 0.5 * GB * u * u, air: true, sx: 0.85 * 0.92, sy: 0.85 * 1.1, noLean: true }; });
const COAL = GROUND_IN + 1.25, COAL_D = Math.sqrt(2 * 520 / GB), COAL_HIT = COAL + COAL_D;
const T_END = COAL_HIT + 1.0; window.T_TOTAL = T_END;
G.path(T_END + 0.2 - G.t, t => { const k = seg(t, GROUND_IN, GROUND_IN + 0.16), k2 = seg(t, COAL_HIT, COAL_HIT + 0.16), wig = t > COAL_HIT + 0.35 ? 4 * Math.sin(t * 30) : 0;
  return { x: FLAND[0] + wig, y: HEARTH, sx: 0.85 * (1 + 0.25 * Math.sin(Math.PI * k) + 0.15 * Math.sin(Math.PI * k2)), sy: 0.85 * (1 - 0.25 * Math.sin(Math.PI * k) - 0.15 * Math.sin(Math.PI * k2)), noLean: true }; });
const TOAST = COAL_HIT + 0.15;

// =============================== acting ============================================================
// --- Pip
AT(P, 0, p => p.look('prop:c1').vo('hum', { pitch: 1.25 }));
AT(P, REACH1, p => p.hands(p.handPose(1, 1.35, -0.45), 0.14).expr('excited'));
AT(P, SNATCH1 + 0.1, p => p.hands(p.handPose(1, 1.2, -0.3), 0.08).expr('shock').cue('whoosh', 0.6, 1.4));
AT(P, YANK1 + 0.4, p => p.hands(null, 0.25).look('grim'));
AT(P, CATCH1 + 0.2, p => p.expr('angry').vo('hmph', { pitch: 1.25 }));
AT(P, EAT1 + 0.75, p => p.look('prop:dome').expr('determined'));
AT(P, DOME_ON - 0.35, p => p.look([TX, TY - 90]).hands(p.handPose(1, 0.9, -1.1), 0.25));      // fixed point around the place (a prop being placed can't be gazed at by its placer)
AT(P, DOME_ON + 0.15, p => p.look('grim').expr('happy').vo('giggle', { n: 3, pitch: 1.3 }));
AT(P, TINK1, p => p.look([KNOB[0], KNOB[1]]).expr('confused'));
AT(P, TINK3 + 0.2, p => p.look('grim').expr('evil').vo('hmph', { pitch: 1.3 }));
AT(P, YANKD + 0.05, p => p.look('prop:dome').expr('shock').vo('gasp', { pitch: 1.3 }));
AT(P, DOMEDOWN, p => p.impact(0.3).expr('strain').vo('oof', { pitch: 1.4 }));
AT(P, DOMEDOWN + 0.5, p => p.expr('angry').look('grim').set({ steam: 1 }));
AT(P, CATCH2 - 0.6, p => p.hands([[-0.9, -1.0], [0.9, -1.0]], 0.12).vo('grr', { d: 0.5, pitch: 1.4 }));
AT(P, EAT2 + 1.0, p => p.hands(null, 0.2).set({ steam: undefined }).expr('strain'));
AT(P, ESC - 0.05, p => p.expr('determined').vo('strain', { d: 0.3, pitch: 1.3 }));
AT(P, ESCL + 0.1, p => p.look('prop:cracker').expr('confused'));
AT(P, IDEA + 0.25, p => p.expr('evil').cue('ding', 0.55, 1.4).look('grim'));
AT(P, IDEA + 0.5, p => p.look('prop:cracker'));
AT(P, TIE1 - 0.35, p => p.look([TX, LANE - 60]));
AT(P, TIE1, p => p.cue('rattle', 0.5, 1.4).expr('determined'));
AT(P, TIE1 + 0.65, p => p.look('prop:c3').cue('rattle', 0.5, 1.6));
AT(P, INNOCENT, p => p.look([900, 900]).expr('happy').hands([[-0.75, 0.45], [0.75, 0.45]], 0.2).vo('hum', { pitch: 1.3 }));
AT(P, SNATCH3, p => p.look('grim').expr('evil'));
AT(P, BANG - 0.35, p => p.hands([[-1.0, -0.9], [1.0, -0.9]], 0.15).expr('excited'));
AT(P, BANG + 0.05, p => p.hands(null, 0.2).look('prop:c3').expr('shock'));
AT(P, CATCH3 + 0.15, p => p.expr('joy').vo('yay', { pitch: 1.35 }));
AT(P, GLAND + 0.1, p => p.look('grim').expr('laugh').vo('giggle', { n: 4, pitch: 1.25 }));
AT(P, CROWN_ON + 0.4, p => p.expr('happy'));
AT(P, ROCK0 + 0.2, p => p.look('grim').expr('confused'));
AT(P, ROCK0 + SWP * 2, p => p.expr('shock').vo('uhoh', { pitch: 1.3 }));
AT(P, DUCK - 0.2, p => p.impact(0.35).expr('scared').look('grim'));
AT(P, FIRE_T + 0.1, p => p.expr('shock'));
AT(P, FWOOSH + 0.3, p => p.expr('laugh').vo('laugh', { n: 4, pitch: 1.25 }));
AT(P, EAT3 - 0.2, p => p.hands([[-1.1, -0.15], REST_HANDS[1]], 0.2).expr('happy').look([PX5 - 400, LANE - 260]));
for (const b of BITES.c3) AT(P, b, p => p.expr('chew').impact(0.06).cue('crunch', 0.6, 1.3));
AT(P, EAT3 + 1.0, p => p.hands(null, 0.2).expr('joy').vo('hum', { pitch: 1.3 }));
AT(P, SIP[0] - 0.15, p => p.hands(p.handPose(1, 0.66, 0.2), 0.2).look([PX5 + 400, LANE - 220]).expr('happy').cue('slurp', 0.6, 1.3));
AT(P, SIP[1], p => p.hands(p.handPose(1, 0.9, 0.15), 0.2).look([FIRE_X, HEARTH - 200]));
AT(P, GROUND_IN + 0.1, p => p.expr('shock').look('grim'));
AT(P, GROUND_IN + 0.5, p => p.expr('laugh').vo('giggle', { n: 3, pitch: 1.3 }));
AT(P, TOAST, p => p.hands(p.handPose(1, 0.6, -1.7), 0.18).expr('joy').cue('ting', 0.6, 1.4));
AT(P, TOAST + 0.25, p => p.vo('laugh', { n: 4, pitch: 1.3 }));
// --- Grim
AT(G, 0, g => g.look('prop:c1').hands(g.handPose(1, ...GHP), 0.01));
AT(G, 0.4, g => g.impact(0.1).expr('evil'));
AT(G, YANK1, g => g.impact(-0.15).hands(g.handPose(1, 0.85, -1.0), 0.08).hands(g.handPose(1, ...GHP), 0.2, 0.25).cue('reel', 0.6, 1.5).cue('whoosh_big', 0.5, 1.3));
AT(G, CATCH1 + 0.05, g => g.expr('laugh').vo('laugh', { n: 3 }));
AT(G, EAT1, g => g.hands(g.handPose(1, ...MOUTH), 0.18));
for (const id of ['c1', 'c2']) for (const b of BITES[id]) AT(G, b, g => g.expr('chew').impact(0.06).cue('crunch', 0.7, 1.0));
AT(G, BITES.c1[2] + 0.05, g => g.hands(g.handPose(1, ...GHP), 0.2).expr('tongue').look('pip').cue('raspberry', 0.6, 1.1));
AT(G, DOME_ON - 0.4, g => g.look('prop:dome').expr('confused'));
AT(G, DOME_ON + 0.4, g => g.expr('evil'));
AT(G, TINK1 - 0.3, g => g.look([KNOB[0], KNOB[1]]));
AT(G, TINK3, g => g.expr('angry').vo('grr', { d: 0.4 }));
AT(G, TINK3 + 0.4, g => g.expr('evil').vo('giggle', { n: 3, pitch: 0.9 }).cue('ding', 0.4, 0.9));
AT(G, YANKD - 0.05, g => g.impact(-0.2).hands(g.handPose(1, 0.8, -1.2), 0.08).hands(g.handPose(1, ...GHP), 0.25, 0.35).look('prop:dome').vo('strain', { d: 0.3 }));
AT(G, DOMEDOWN + 0.1, g => g.look('pip').expr('laugh').vo('laugh', { n: 4 }));
AT(G, DROP2 - 0.25, g => g.look('prop:c2').expr('evil'));
AT(G, YANK2, g => g.impact(-0.12).hands(g.handPose(1, 0.85, -1.0), 0.1).hands(g.handPose(1, ...GHP), 0.25, 0.3).cue('reel', 0.6, 1.4));
AT(G, EAT2, g => g.hands(g.handPose(1, ...MOUTH), 0.18).look('pip'));
AT(G, BITES.c2[2] + 0.05, g => g.hands(g.handPose(1, ...GHP), 0.2).expr('laugh').vo('laugh', { n: 3 }));
AT(G, ESC + 0.1, g => g.expr('shock').look('pip'));
AT(G, IDEA + 0.6, g => g.expr('confused').look('prop:cracker'));
AT(G, INNOCENT + 0.15, g => g.look('prop:c3').expr('evil').vo('giggle', { n: 3, pitch: 0.9 }));
AT(G, YANK3, g => g.impact(-0.12).hands(g.handPose(1, 0.85, -0.8), 0.15).expr('strain').vo('strain', { d: 0.8 }).cue('reel', 0.6, 1.2));
AT(G, YANK3 + 0.45, g => g.hands(g.handPose(1, ...GHP), 0.3).hands(g.handPose(1, 0.85, -0.9), 0.3, 0.32));
AT(G, BANG - 0.3, g => g.look('prop:cracker').expr('confused'));
AT(G, BANG, g => g.expr('shock').hands([[-1.3, -1.2], [1.3, -1.2]], 0.06).vo('scream', { d: 0.5 }));
AT(G, GLAND, g => g.expr('strain').vo('oof'));
AT(G, GDOWN, g => g.set({ dizzy: 1 }).expr('confused').hands(null, 0.3));
AT(G, CROWN_ON, g => g.impact(0.15).cue('pop', 0.6, 1.4));
AT(G, CROWN_ON + 0.5, g => g.set({ dizzy: undefined, steam: 1 }).expr('angry').look('pip').vo('grr', { d: 0.6 }));
AT(G, CLIMB - 0.3, g => g.set({ steam: undefined }).expr('determined').look([GSEAT[0], GSEAT[1] - 50]));
AT(G, TOP2 + 0.1, g => g.look('pip').expr('evil').vo('giggle', { n: 3, pitch: 0.9 }));
AT(G, ROCK0, g => g.hands([[-1.2, -0.6], [1.2, -0.6]], 0.2).expr('strain').vo('strain', { d: 1.2 }));
AT(G, LAUNCH - 0.25, g => g.expr('excited').hands([[-0.6, -1.7], [0.6, -1.7]], 0.15));
AT(G, LAUNCH + 0.25, g => g.expr('shock').vo('whoa').look([FIRE_X, HEARTH - 100]).hands([[-1.3, -1.0], [1.3, -1.0]], 0.1));
AT(G, FIRE_T, g => g.expr('confused').hands(null, 0.15));
AT(G, FWOOSH, g => g.expr('shock').vo('scream', { d: 0.6, pitch: 1.1 }).hands([[-0.8, -1.8], [0.8, -1.8]], 0.18));
AT(G, DROPG, g => g.set({ soot: 1 }).expr('shock').hands(null, 0.3));
AT(G, GROUND_IN, g => g.expr('sad').vo('oof', { pitch: 0.85 }).look('pip'));
AT(G, GROUND_IN + 0.6, g => g.expr('angry').vo('grr', { d: 0.5 }));
AT(G, COAL - 0.15, g => g.look([FIRE_X, HEARTH - 500]).expr('confused'));
AT(G, COAL_HIT, g => g.set({ dizzy: 1 }).expr('strain').vo('oof', { pitch: 0.8 }));
AT(G, COAL_HIT + 0.4, g => g.set({ steam: 1 }).expr('angry'));

// =============================== fx, sound ===========================================================
hitStop(SNATCH1 + 0.06, 0.06); cue(SNATCH1, 'tink', 0.7, 1.3); cue(SNATCH1 + 0.02, 'pop', 0.5, 1.6);
cue(TINK1, 'tink', 0.8, 1.2); cue(TINK2, 'tink', 0.8, 1.35); cue(HOOKED, 'click', 0.6, 1.4);
cue(YANKD, 'yank', 0.8); cue(YANKD + 0.02, 'whoosh_big', 0.5, 1.2); cue(DSLIP, 'twang', 0.6, 1.3);
cue(DOMEDOWN, 'clang', 0.8, 1.1); cue(DOMEDOWN + 0.01, 'squish', 0.6, 1.3); addShake(DOMEDOWN, 9, 0.3, Math.PI / 2); camPunch(DOMEDOWN, 0.06);
for (let t = CATCH2 - 0.6 + 0.17; t < EAT2 + 1.0; t += 0.35) cue(t, 'tink', 0.45, 1.5 + 0.1 * hash(t));
cue(DROP2 + 0.4, 'tink', 0.5, 1.4);
cue(ESC, 'pop', 0.8, 1.0); cue(ESC + 0.02, 'whoosh', 0.5, 1.3);
cue(DROP3 + 0.42, 'tink', 0.5, 1.3);
cue(BANG, 'boom', 1.0, 1.1); cue(BANG + 0.02, 'paper_rip', 0.7, 1.2); cue(BANG + 0.12, 'glitter', 0.6, 1.0);
hitStop(BANG, 0.1); camPunch(BANG, 0.1); addShake(BANG, 18, 0.45); impactFrame(BANG, CRB.x, CRB.y - 40, { r: 90 });
cue(GFALL0 + GUP + 0.18, 'crash', 0.5, 1.3); cue(GFALL0 + GUP + 0.42, 'crash', 0.45, 1.5); addShake(GLAND, 10, 0.3, Math.PI / 2);
cue(GDOWN + 0.1, 'dizzy', 0.5); cue(CATCH3, 'pop', 0.6, 1.3);
cue(BR_LAND + 0.02, 'cloth', 0.5, 1.3); cue(TOP2, 'cloth', 0.5, 1.2);
for (let i = 0; i < NSW; i++) cue(ROCK0 + SWP * (i + 0.25), 'creak', 0.45 + 0.15 * i, 1.1 - 0.08 * i);
cue(LAUNCH, 'catapult', 0.9); cue(LAUNCH + 0.02, 'whoosh_big', 0.7, 0.9); camPunch(LAUNCH, 0.06);
cue(FIRE_T, 'thud', 0.8, 1.0); cue(FWOOSH, 'boom', 0.8, 1.4); cue(FWOOSH + 0.02, 'gush', 0.8, 1.2); cue(FWOOSH + 0.05, 'sizzle', 0.6, 1.1);
hitStop(FWOOSH, 0.08); camPunch(FWOOSH, 0.08); addShake(FWOOSH, 14, 0.4, -Math.PI / 2);
cue(ROCKET, 'whoosh_big', 0.8, 1.4); cue(ROCKET + 0.05, 'slide_up', 0.6, 1.2); cue(GONE_UP + 0.25, 'crash', 0.4, 0.8);
cue(DROPG, 'whoosh_down', 0.6, 1.1); cue(GROUND_IN, 'thud', 0.9, 0.9); cue(GROUND_IN + 0.02, 'snow_splat', 0.5, 0.7); addShake(GROUND_IN, 10, 0.3, Math.PI / 2);
cue(COAL, 'whoosh_down', 0.4, 1.4); cue(COAL_HIT, 'bonk', 1.0, 1.0); cue(COAL_HIT + 0.3, 'dizzy', 0.5);
hitStop(COAL_HIT, 0.07); camPunch(COAL_HIT, 0.07); impactFrame(COAL_HIT, FIRE_X + 30, HEARTH - 2 * GR * 0.85 - 10, { r: 70 });
cue(T_END - 0.35, 'steam', 0.5);

P.build(); G.build();
linkProps();

// ------------------------------- fireplace flame, crown, coal state ---------------------------------
const fireK = t => 1 + 2.2 * seg(t, FWOOSH - 0.04, FWOOSH + 0.05) * (1 - seg(t, FWOOSH + 0.6, FWOOSH + 1.6)) - 0.7 * seg(t, FWOOSH + 1.0, FWOOSH + 2.0);
const inFire = t => t >= FIRE_T - 0.02;
// paper crown: pops out of the cracker, flies up, lands on Grim's head; rides there to the end (also in the chimney)
function crownAt(t) {
  if (t < BANG) return null;
  const head = u => { const s = G.posAt(u), sc = u > FIRE_T ? 0.85 : 1, r = s.rot || 0; return { x: s.x + Math.sin(r) * 2 * GR * sc, y: s.y - Math.cos(r) * 2 * GR * sc + 12, rot: r - 0.25, s: sc }; };
  if (t < CROWN_ON) { const h = head(CROWN_ON); const a = arc(t, BANG, CROWN_ON, CRB.x, CRB.y - 60, h.x, h.y, 520); return { x: a.x, y: a.y, rot: (t - BANG) * 8, s: 1 }; }
  return head(t);
}
// coal lump: falls down the chimney onto Grim's head, bounces off to the side
function coalAt(t) {
  if (t < COAL) return null;
  const top = HEARTH - 2 * GR * 0.85 - 18;
  if (t < COAL_HIT) { const u = t - COAL; return [FIRE_X + 18, top - 520 + 0.5 * GB * u * u, u * 4]; }
  const a = arc(t, COAL_HIT, COAL_HIT + 0.55, FIRE_X + 18, top, FIRE_X + 78, HEARTH - 20, 120); return [a.x, a.y, 3 + (t - COAL_HIT) * 9];
}
cue(COAL_HIT + 0.55, 'thud', 0.4, 1.6);

// ------------------------------- camera ----------------------------------------------------------------
const hookPt = r => t => { const h = hookAt(t); return [[h[0], h[1], r]]; };
const SH = shots([
  { t: 0, on: ['pip'], props: ['c1'], size: 'close', follow: 0.5, at: [0.45, 0.62] },
  { t: YANK1 + 0.02, props: ['c1'], size: 0.24, ease: 0.42, follow: 0.85, at: [0.5, 0.45] },
  { t: CATCH1 + 0.05, on: ['grim'], size: 'close', ease: 0.35, at: [0.5, 0.55] },
  { t: EAT1 + 1.05, on: ['pip'], props: ['dome'], size: 'medium', ease: 0.6, follow: 0.5 },
  { t: DOME_ON - 0.2, on: ['pip', 'grim'], size: 'medium', ease: 0.8 },
  { t: TINK1 - 0.3, on: ['pip'], pts: () => [[KNOB[0], KNOB[1] + 40, 120]], size: 'medium', ease: 0.45 },
  { t: TINK3 + 0.05, on: ['grim'], size: 'close', ease: 0.4, at: [0.5, 0.55] },
  { t: YANKD - 0.1, on: ['pip', 'grim'], props: ['dome'], size: 'medium', ease: 0.35, follow: 0.4 },
  { t: DOMEDOWN + 0.15, on: ['pip'], size: 'close', ease: 0.3, at: [0.5, 0.6] },
  { t: DROP2 + 0.1, on: ['grim'], pts: hookPt(100), size: 'medium', ease: 0.6, follow: 0.5 },
  { t: CATCH2 + 0.3, on: ['grim', 'pip'], size: 'medium', ease: 0.7 },
  { t: ESC - 0.2, on: ['pip'], props: ['dome'], size: 'medium', ease: 0.4, follow: 0.4 },
  { t: IDEA + 0.6, on: ['pip'], props: ['cracker'], size: 'medium', ease: 0.6, follow: 0.5 },
  { t: INNOCENT - 0.1, on: ['pip', 'grim'], props: ['c3'], size: 'medium', ease: 0.8 },
  { t: YANK3 + 0.1, on: ['grim'], props: ['c3', 'cracker'], size: 'medium', ease: 0.6, follow: 0.5 },
  { t: BANG + 0.05, on: ['grim'], pts: () => [[CRB.x, CRB.y, 160]], size: 'medium', ease: 0.2, follow: 0.6 },
  { t: BANG + 0.45, on: ['grim', 'pip'], props: ['c3'], size: 'medium', ease: 0.45, follow: 0.5 },
  { t: GDOWN + 0.1, on: ['grim'], size: 'close', ease: 0.5, at: [0.5, 0.58] },
  { t: CLIMB - 0.1, on: ['grim'], size: 'medium', ease: 0.5, follow: 0.6 },
  { t: ROCK0 - 0.2, on: ['grim', 'pip'], size: 'medium', ease: 0.7 },
  { t: LAUNCH - 0.05, on: ['grim'], pts: () => [[FIRE_X, HEARTH - 120, 160]], size: 'medium', ease: 0.5, follow: 0.5 },
  { t: FIRE_T + 0.1, on: ['pip'], pts: () => [[FIRE_X, HEARTH - 150, 180]], size: 'medium', ease: 0.3 },
  { t: GONE_UP + 0.3, on: ['pip'], size: 'close', ease: 0.6, at: [0.5, 0.58] },
  { t: SIP[1] + 0.2, on: ['pip'], pts: () => [[FIRE_X, HEARTH - 120, 150]], size: 'medium', ease: 0.5 },
  { t: COAL - 0.25, pts: () => [[FIRE_X, HEARTH - 100, 190]], size: 'close', ease: 0.4, at: [0.5, 0.58] },
  { t: TOAST - 0.05, on: ['pip'], pts: () => [[FIRE_X, HEARTH - 100, 140]], size: 'medium', ease: 0.4 },
], { end: T_END });
const CUTS = SH.cuts;
const cam = smoothCam(SH.cam, CUTS, { end: T_END, maxPx: 90 });

// ------------------------------- music / QA ----------------------------------------------------------
const MUSIC = [
  { t0: 0, t1: SNATCH1 - 0.05, style: 'sweet' }, { t0: CATCH1 + 0.1, t1: DOME_ON - 0.2, style: 'sneaky' },
  { t0: DOME_ON, t1: YANKD - 0.05, style: 'tension' }, { t0: DOMEDOWN + 0.2, t1: ESC - 0.1, style: 'chase' },
  { t0: IDEA, t1: BANG - 0.05, style: 'sneaky' }, { t0: BANG + 0.4, t1: ROCK0 - 0.1, style: 'frantic' },
  { t0: ROCK0, t1: LAUNCH, style: 'tension' }, { t0: FWOOSH + 0.4, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [
  { name: 'table', y: TY, x0: TX - 200, x1: TX + 200 },
  { name: 'treetop', y: GSEAT[1], x0: GSEAT[0] - 30, x1: GSEAT[0] + 30, t1: BANG + 0.05 },
  { name: 'treetop2', y: GSEAT[1], x0: GSEAT[0] - 30, x1: GSEAT[0] + 30, t0: TOP2 - 0.05 },
  { name: 'branch', y: BRANCH[1], x0: BRANCH[0] - 30, x1: BRANCH[0] + 30, t0: BR_LAND - 0.05 },
  { name: 'hearth', y: HEARTH, x0: FIRE_X - 40, x1: FIRE_X + 40, t0: FIRE_T - 0.05 },
], ignore: [
  { check: 'floating', who: 'grim', t0: ROCK0 - 0.05, t1: FIRE_T + 0.05 },
  { check: 'floating', who: 'grim', t0: ROCKET - 0.05, t1: GROUND_IN + 0.05 },
  { check: 'teleport', who: 'grim', t0: ROCKET, t1: GROUND_IN + 0.05 },
  { check: 'hand-jitter', who: 'grim', t0: DROPG - 0.05, t1: DROPG + 0.3 },   // re-enters from the hidden spot above the arch (clipped, not visible)
] };

// ------------------------------- drawing -------------------------------------------------------------
function openingPath() {
  const { x0, x1 } = XM.fire, ox0 = x0 + 62, ox1 = x1 - 62, oy = 1240, cx = (ox0 + ox1) / 2;
  X.beginPath(); X.moveTo(ox0, WB); X.lineTo(ox0, oy + 50); X.quadraticCurveTo(cx, oy - 40, ox1, oy + 50); X.lineTo(ox1, WB); X.closePath();
}
function crumbs(t, x, y, t0) { const a = t - t0; if (a < 0 || a > 0.9) return; for (let i = 0; i < 7; i++) { const vx = (hash(i * 3.1 + t0) - 0.5) * 220, vy = -80 - hash(i + t0) * 120; withAlpha(1 - a / 0.9, () => circ(x + vx * a, y + vy * a + 0.5 * GB * a * a, 4 + 3 * hash(i), '#c8843a', 0)); } }
function stringLine(a, b, len, col = '#fff6e8') {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), sag = Math.min(40, Math.max(0, len - d) * 0.45);
  X.beginPath(); X.moveTo(a[0], a[1]); X.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]);
  X.strokeStyle = OL; X.lineWidth = 6; X.stroke(); X.strokeStyle = col; X.lineWidth = 3; X.stroke();
}
function crEnds(t) { const s = propState('cracker', t), c = Math.cos(s.rot), sn = Math.sin(s.rot); return [[s.x - c * CRL, s.y - sn * CRL], [s.x + c * CRL, s.y + sn * CRL]]; }
function drawGrim(t, g) {
  if (g.hidden) return;
  if (inFire(t)) { X.save(); openingPath(); X.clip(); drawActor('grim', t, g); drawCrown(t); X.restore(); }
  else { drawActor('grim', t, g); drawCrown(t); }
}
function drawCrown(t) { const c = crownAt(t); if (c) ckCrown(c.x, c.y, c.rot, c.s * 0.85); }
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  X.fillStyle = '#3a1420'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  roomBack(t, c, 1);
  ckShelf(560, 1060, t); ckClock(2290, 1210, t);
  for (let i = 0; i < 5; i++) { const x = 2180 + i * 70; line(x, 180, x, 330 + 40 * (i % 2), OL, 4); ckBauble(x, 360 + 40 * (i % 2), XCOL[i % 5], 26); }
  roomFloor(t);
  poinsettia(250, LANE, t);
  ckGiftPile(560, LANE); ckArmchair(2330, LANE);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  // tree: the star hangs crooked on a branch (Grim sits on the tip)
  const wob = treeWob(t);
  xmasTree(t, { lights: 1, wob, star: false });
  { const [sx, sy] = treeTop(wob); treeStar(sx + 70 + Math.sin(wob) * 0, sy + 120, 0.7, 0.55 + wob, t); }
  // table, plate, milk, cookies
  ckTable(TX, TY); ckPlate(TX, TY - 6);
  for (const s of [p, g]) if (!s.hidden && s.y > LANE - 400 && !inFire(t)) shadow(s.x, LANE + 6, LANE - s.y, 110, 0.28);
  // strings of the cracker trap
  if (t >= TIE1 && t < BANG) stringLine(LEG, crEnds(t)[1], LEGLEN);
  if (t >= TIE2 && t < BANG) { const cs = propState('c3', t); stringLine([cs.x, cs.y + 10], crEnds(t)[0], t > YANK3 + 0.15 ? 0 : 205); }
  if (t >= TIE1) { circ(LEG[0], LEG[1], 9, '#fff6e8', 3); if (t >= BANG) { const k = seg(t, BANG, BANG + 0.5); stringLine(LEG, [LEG[0] - 30, LEG[1] + 40 - 20 * (1 - k)], 80); } }
  const domeLoose = t >= YANKD;
  drawProps(t, ['milk', 'c1', 'c2', 'c3', 'cracker'].concat(domeLoose ? [] : ['dome']));
  drawGrim(t, g);
  drawActor('pip', t, p);
  if (domeLoose) drawProps(t, ['dome']);
  // the line and the candy-cane hook
  if (t < BANG + 0.02) { const hw = handWorld('grim', t, 1, g), hk = hookAt(t); const slack = t > TINK3 && t < HOOKED - 0.35 ? 0.3 : 0; ckLine(hw, hk, slack); ckHook(hk[0], hk[1], 0); }
  else if (t < BANG + 1.2) { const u = t - BANG, h0 = hookAt(BANG - 0.01); ckHook(h0[0] + 80 * u, h0[1] + 300 * u + 0.5 * GB * u * u, u * 8); }
  // fireplace: the fire in front of Grim, the FWOOSH flare, soot
  if (inFire(t)) { X.save(); openingPath(); X.clip(); const k = fireK(t); if (k > 0) withAlpha(0.45 * Math.min(1, k), () => { X.save(); X.translate(FIRE_X, WB - 34); X.scale(0.75, 0.6); X.translate(-FIRE_X, -(WB - 34)); fire(FIRE_X, WB - 34, t, Math.max(0.3, k)); X.restore(); }); X.restore(); }
  if (t > FWOOSH - 0.05 && t < FWOOSH + 0.8) { const k = seg(t, FWOOSH - 0.05, FWOOSH + 0.15) * (1 - seg(t, FWOOSH + 0.4, FWOOSH + 0.8)); ckFlare(FIRE_X, WB - 30, t, k); }
  ckSoot(FIRE_X, 1260, ROCKET + 0.05, t, 8, 180); ckSoot(FIRE_X, HEARTH - 40, GROUND_IN, t, 9, 160);
  const co = coalAt(t); if (co) { X.save(); if (t < COAL_HIT) { openingPath(); X.clip(); } ckCoal(co[0], co[1], 22, co[2]); X.restore(); }
  // crumbs, confetti, landing dust
  for (const id of ['c1', 'c2', 'c3']) for (const b of BITES[id]) { const s = id === 'c3' ? p : g; if (Math.abs(t - b) < 1) { const hw = handWorld(s.track, b, s.track === 'grim' ? 1 : 0); crumbs(t, hw[0], hw[1], b); } }
  ckConfetti(CRB.x, CRB.y, BANG, t, 46, 7); ckConfetti(CRB.x - 60, CRB.y - 30, BANG + 0.05, t, 30, 11);
  for (const T of [P, G]) for (const e of T.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && Math.abs(e.y - LANE) < 3) dust(e.x, LANE, e.t, t, 5, 46);
  if (t > COAL_HIT && t < COAL_HIT + 1.4) for (let i = 0; i < 4; i++) { const a = t * 6 + i * 1.57; star(FIRE_X + Math.cos(a) * 80, HEARTH - 2 * GR * 0.85 - 10 + Math.sin(a) * 24, 14, '#ffe24a', 3, t * 4); }
  drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.12);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ T_END: +T_END.toFixed(2), CATCH1: +CATCH1.toFixed(2), DOME_ON: +DOME_ON.toFixed(2), DOMEDOWN: +DOMEDOWN.toFixed(2), ESC: +ESC.toFixed(2), TIE2: +TIE2.toFixed(2), YANK3: +YANK3.toFixed(2), BANG: +BANG.toFixed(2), GDOWN: +GDOWN.toFixed(2), ROCK0: +ROCK0.toFixed(2), LAUNCH: +LAUNCH.toFixed(2), FIRE_T: +FIRE_T.toFixed(2), EAT3: +EAT3.toFixed(2), GROUND_IN: +GROUND_IN.toFixed(2), COAL_HIT: +COAL_HIT.toFixed(2), Pend: +P.t.toFixed(2), Gend: +G.t.toFixed(2) }));
window.ready = true;
