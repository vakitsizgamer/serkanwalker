'use strict';
// ===========================================================================
//  Episode 22 — GRIM VS THE BOWLING STRIKE (neon bowling alley). FULL 2.5D, a one-off the user asked for:
//  engine/deep.js gives every set piece, ball, pin and character a depth z and draws it through one pinhole camera
//  that dollies down the lane (perspective floor, parallax, things rolling toward and away from the camera).
//  Open question through the whole episode: "will Pip ever get a strike?"
//
//  t      beat
//  0.0    HOOK: Pip's run-up and a perfect roll; the camera chases the ball down the lane... Grim, at the pin end,
//         pulls a lever: the sweep bar drops, the ball bounces off it and rolls all the way back: Pip bowled over.
//  ~5     Grim slides a toy ramp onto the lane.  Pip's second ball hits it, sails over every pin into the machine.
//  ~11    The ball return coughs Pip's ball back out (the machine returns whatever goes in the pit!).
//         Pip raises kids' bumper rails: no gutters now.  Grim rolls his own flame ball down the lane at Pip's:
//         CLACK mid-lane; Grim's ball zig-zags between the bumpers back at Pip, he jumps, it flies past the camera.
//  ~17    No ball left.  Pip warms his hands at the hand dryer.  Grim's biggest move: he runs all the way up the lane
//         toward the camera, curls up in the ball-return rack, and poses as a big red bowling ball.
//  ~21    Pip is delighted with the "big ball", lifts it (heavy!) and bowls it: Grim rolls down the lane, tries to steer
//         into the gutter, but Pip's hook curves him into the pocket: STRIKE!  Pins everywhere, Pip dances.
//  end    The sweep bar (Grim's own trick) sweeps him into the pit; the ball return rumbles and spits him back out
//         into the rack, a pin falls on his head: CLONK.  Pip happily picks him up again for the next frame...
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
PHYS.g = 3000;
const GB = PHYS.g;
const LANE = BW.floor;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R, BR = 45, BY = LANE - BR;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const zk = keys => t => kf(t, keys);           // depth keyframes [[t, z, ease?]]
const steps = (t0, t1, n, h) => t => Math.abs(Math.sin(Math.PI * n * clamp((t - t0) / (t1 - t0)))) * h;
const GHOME = [850, 1880];                     // Grim's spot at the pin end (on the right divider)
const LEVER = [895, 1880];
const RACK = BW.rack;                          // [x, y (rail top), z]
const PIPZ0 = -260;                            // start of Pip's run-up

// ------------------------------- segment lists (3D paths) -------------------------------------
function segAt(list, t) { for (const s of list) if (t >= s.t0 && t < s.t1) return s.f(t); return null; }
const BALL = [], FBALL = [];                   // Pip's blue ball, Grim's flame ball: { t0, t1, f(t) → [x, y, z, roll] }
const BHELD = [];                              // [t0, t1] Pip holds his ball (drawn in his hand)

// =============================== B1: HOOK — the sweep bar ===========================================
const P = track('pip', 540, LANE, { expr: 'determined', set: { faceX: 0, faceLook: true } });
const G = track('grim', GHOME[0], LANE, { expr: 'evil', set: { faceX: -0.2, faceLook: true } });
const R1 = 0.62, SLIDE1 = 0.8;
P.path(R1, t => ({ x: 540, y: LANE - steps(0, R1, 3, 28)(t), air: steps(0, R1, 3, 28)(t) > 3 }));
P.path(SLIDE1 - R1, t => ({ x: 540, y: LANE, sx: 1.08, sy: 0.92 }));
BHELD.push([0, R1]);
const V1 = 1500, HIT1 = R1 + (1900 - 30) / V1;                                   // ball hits the sweep bar
BALL.push({ t0: R1, t1: HIT1, f: t => { const u = t - R1; return [560 - 10 * u, BY, 30 + V1 * u, u * V1 / BR]; } });
const SWEEP1 = [HIT1 - 0.42, HIT1 - 0.2];                                       // bar drops
const V1B = 1720, BOWL1 = HIT1 + 1870 / V1B;                                    // rolls all the way back
BALL.push({ t0: HIT1, t1: BOWL1, f: t => { const u = t - HIT1; return [548 - 8 * u, BY, 1900 - V1B * u, -u * V1B / BR]; } });
BALL.push({ t0: BOWL1, t1: BOWL1 + 0.8, f: t => { const u = t - BOWL1, k = E.o(u / 0.8); return [540 + 120 * k, BY, 30 - 10 * k, -10 - 4 * k]; } });
// Pip bowled over: flips backward, lands on his back, gets up
P.at(BOWL1 - 0.02);
P.path(0.55, t => { const k = seg(t, BOWL1, BOWL1 + 0.55); return { x: 540, y: LANE - 190 * Math.sin(Math.PI * k), air: k < 1, rot: -TAU * E.o(k), noLean: true }; }, { land: 0.4 });
const PDOWN1 = P.t;
P.path(1.1, t => ({ x: 540, y: LANE, sx: 1.15, sy: 0.85, noLean: true }));
const GETUP1 = P.t;

// =============================== B2: the ramp ==========================================================
const RAMPZ = 1700, RAMPX = 560;
const BALLREST1 = BALL[BALL.length - 1].f(BOWL1 + 0.8);
P.at(GETUP1 + 0.2).hopTo(BALLREST1[0] - 1.25 * PR, { n: 2, h: 30, d: 0.4 }).face(1);
const GRAB2 = P.t + 0.15;
BHELD.push([GRAB2, 1e9]);                                                        // closed below
P.wait(0.35).hopTo(540, { n: 2, h: 30, d: 0.4 });
const RUN2 = P.t + 0.9, R2 = RUN2 + 0.62;
// Grim slides the ramp out from behind the divider (cut to him while Pip walks back)
const RAMP0 = GETUP1 + 0.6, RAMP1 = RAMP0 + 0.8;
G.at(RAMP0 - 0.3).hopTo(700, { n: 2, h: 40, d: 0.4 }).face(-1);
G.path(RAMP1 - G.t, t => { const k = E.io(seg(t, RAMP0, RAMP1)); return { x: lerp(700, 620, k), y: LANE, rot: -0.15 * Math.sin(Math.PI * k) }; });
G.wait(0.2).hopTo(GHOME[0], { n: 2, h: 40, d: 0.4 }).face(-1);
const rampX = t => t < RAMP0 ? 930 : lerp(930, RAMPX, E.io(seg(t, RAMP0, RAMP1)) - E.io(seg(t, RAMPBACK, RAMPBACK + 0.6)));   // Grim pulls it back off camera
P.at(RUN2);
P.path(R2 - RUN2, t => ({ x: 540, y: LANE - steps(RUN2, R2, 3, 28)(t), air: steps(RUN2, R2, 3, 28)(t) > 3 }));
P.path(0.18, t => ({ x: 540, y: LANE, sx: 1.08, sy: 0.92 }));
BHELD[1][1] = R2;
const V2 = 1500, RAMPT = R2 + (RAMPZ - 30) / V2, LAUNCH2 = RAMPT + 0.1, VY2 = -1150, VZ2 = 1500, Y2 = BY - 90;
const INTO = LAUNCH2 + (BW.wall - 10 - (RAMPZ + 160)) / VZ2;                     // disappears into the machine
BALL.push({ t0: R2, t1: RAMPT, f: t => { const u = t - R2; return [560, BY, 30 + V2 * u, u * V2 / BR]; } });
BALL.push({ t0: RAMPT, t1: LAUNCH2, f: t => { const k = seg(t, RAMPT, LAUNCH2); return [560, BY - 90 * k, RAMPZ + 160 * k, 40 + k * 3]; } });
BALL.push({ t0: LAUNCH2, t1: INTO, f: t => { const u = t - LAUNCH2; return [560, Y2 + VY2 * u + 0.5 * GB * u * u, RAMPZ + 160 + VZ2 * u, 44 + u * 30]; } });
const RAMPBACK = INTO + 1.1;
const WOBBLE0 = LAUNCH2 + (BW.pinZ - RAMPZ - 160) / VZ2;                          // passes over the head pin
// the ball return coughs Pip's ball back out
const RET1 = INTO + 2.0, POP1 = RET1 + 0.9;
const RACKB = [RACK[0], RACK[1] - BR, RACK[2]];
BALL.push({ t0: POP1, t1: POP1 + 0.45, f: t => { const k = seg(t, POP1, POP1 + 0.45), a = arc(t, POP1, POP1 + 0.45, RACK[0], 1330, RACK[0], RACKB[1], 70); return [RACK[0], a.y, lerp(RACK[2] + 150, RACK[2], k), k * 5]; } });
BALL.push({ t0: POP1 + 0.45, t1: 1e9, f: () => [RACK[0], RACKB[1], RACK[2], 5] });   // cut below

// =============================== B3: bumpers vs the flame ball =====================================
P.at(Math.max(P.t, POP1 + 0.4)).hopTo(RACK[0] + 1.3 * PR, { n: 3, h: 30, d: 0.5 }).face(-1);
const GRAB3 = P.t + 0.15;
BALL[BALL.length - 1].t1 = GRAB3;
BHELD.push([GRAB3, 1e9]);
P.wait(0.3).hopTo(400, { n: 1, h: 30, d: 0.3 }).face(1);
const BUTTON = [445, 1330, -20];
const PRESS = P.t + 0.25, BUMP0 = PRESS + 0.1, BUMP1 = BUMP0 + 0.5;
P.wait(0.7).hopTo(540, { n: 1, h: 30, d: 0.3 });
const RUN3 = P.t + 0.3, R3 = RUN3 + 0.62;
P.at(RUN3);
P.path(R3 - RUN3, t => ({ x: 540, y: LANE - steps(RUN3, R3, 3, 28)(t), air: steps(RUN3, R3, 3, 28)(t) > 3 }));
P.path(0.18, t => ({ x: 540, y: LANE, sx: 1.08, sy: 0.92 }));
BHELD[2][1] = R3;
// Grim fetches his flame ball from behind the divider and rolls it down the lane at Pip's
const GR3 = R3 + 0.3, GZ = GHOME[1];
G.at(Math.max(G.t, BUMP1)).wait(0.2);
const GFETCH = G.t + 0.2;
G.wait(0.5).hopTo(600, { n: 2, h: 40, d: 0.45 }).face(-1);
const VP3 = 1500, VG3 = 1300, COLL = R3 + (GZ - 40 - 30 + VG3 * 0.3) / (VP3 + VG3), CZ = 30 + VP3 * (COLL - R3);
BALL.push({ t0: R3, t1: COLL, f: t => { const u = t - R3; return [560, BY, 30 + VP3 * u, u * VP3 / BR]; } });
// Pip's ball is knocked up over the bumper and the divider into the next lane, then rolls away into that lane's pins
const PJUMP = 0.75, PX2 = BW.lanes[0] + 20;
BALL.push({ t0: COLL, t1: COLL + PJUMP, f: t => { const a = arc(t, COLL, COLL + PJUMP, 560, BY, PX2, BY, 320), k = seg(t, COLL, COLL + PJUMP); return [a.x, a.y, CZ + 200 * k, 30 + k * 6]; } });
BALL.push({ t0: COLL + PJUMP, t1: 1e9, f: t => { const u = t - COLL - PJUMP; return [PX2, BY, CZ + 200 + 700 * u, 36 + u * 700 / BR]; } });
FBALL.push({ t0: GFETCH, t1: GR3, f: t => { const hw = [G.posAt(t).x - 1.2 * GR, LANE - GR]; return [hw[0], hw[1], GZ - 40, 0]; } });
FBALL.push({ t0: GR3, t1: COLL, f: t => { const u = t - GR3; return [560, BY, GZ - 40 - VG3 * u, -u * VG3 / BR]; } });
// after the clack: zig-zags between the bumpers back toward Pip, then rolls past the camera
const VG3B = 1150, ZIG = 4, PASSP = COLL + (CZ - 0) / VG3B;
FBALL.push({ t0: COLL, t1: PASSP + 1.2, f: t => { const u = t - COLL, z = CZ - VG3B * u, k = clamp((CZ - z) / CZ); const tri = 2 * Math.abs(((k * ZIG + 0.25) % 1) - 0.5) - 0.5;
  return [540 + 360 * tri * (z > 0 ? 1 : 0.2), BY, z, -u * VG3B / BR]; } });
const ZIGHITS = []; for (let i = 0; i < ZIG; i++) ZIGHITS.push(COLL + ((i + 0.25) / ZIG) * CZ / VG3B);
// Pip jumps over it
P.at(Math.max(P.t, PASSP - jd(220) / 2)).jumpTo(540, LANE, { h: 220 / 1.1, antic: false, face: false });
const PLAND3 = P.t, BUMPDN = PLAND3 + 1.2;
function jd(h) { return Math.sqrt(8 * h / GB); }

// =============================== B4: the disguise ===================================================
const DRY = [70, 0];
P.at(PLAND3 + 0.9).hopTo(DRY[0], { n: 3, h: 30, d: 0.7 }).face(-1);
const DRY0 = P.t + 0.1;
const GIDEA = PLAND3 + 0.5;
// Grim runs all the way up the divider toward the camera (z 1880 → 0), sneaks behind Pip, hops into the rack
const RUNUP0 = Math.max(G.t, GIDEA + 0.6), RUNUP1 = RUNUP0 + 1.35;
const GRX = 600;
G.at(RUNUP0).path(RUNUP1 - RUNUP0, t => ({ x: GRX, y: LANE - steps(RUNUP0, RUNUP1, 7, 30)(t), air: steps(RUNUP0, RUNUP1, 7, 30)(t) > 3 }));
G.wait(0.1).hopTo(RACK[0] + 160, { n: 5, h: 14, d: 1.0, gain: 0.2 }).face(-1);
const SNEAK1 = G.t;
G.wait(0.15).jumpTo(RACK[0], RACK[1], { h: 150 / 0.85, on: 'rack' });
const INRACK = G.t;
const CURL = INRACK + 0.15;
const DRY1 = INRACK + 1.4;                                                        // Pip turns around
P.at(DRY1).face(1);
P.wait(0.5).hopTo(RACK[0] + 1.35 * PR, { n: 1, h: 25, d: 0.35 }).face(-1);
const LIFT = P.t + 0.35, LIFTED = LIFT + 0.45;
P.wait(0.8);
P.path(0.9, t => ({ x: lerp(RACK[0] + 1.35 * PR, 540, E.io(seg(t, LIFTED + 0.3, LIFTED + 1.2))), y: LANE, sx: 1.05 + 0.04 * Math.abs(Math.sin((t - LIFTED) * 9)), sy: 0.95 - 0.04 * Math.abs(Math.sin((t - LIFTED) * 9)) }));
const RUN4 = P.t + 0.6, R4 = RUN4 + 0.75;
P.at(RUN4).path(R4 - RUN4, t => ({ x: 540, y: LANE - steps(RUN4, R4, 3, 22)(t), air: steps(RUN4, R4, 3, 22)(t) > 3 }));
P.path(0.25, t => ({ x: 540, y: LANE, sx: 1.12, sy: 0.88 }));
// Grim: curled in the rack, carried, then bowled (rolls down the lane, steers left, Pip's hook curves him back)
const V4 = 1250, STRIKE = R4 + (BW.pinZ - 60 - 0) / V4;
const carried = t => { const p = P.posAt(t), k = t > R4 - 0.6 && t < R4 + 0.1 ? E.i2(seg(t, R4 - 0.3, R4)) : 0;   // Grim held over Pip's head, swung down to the lane for the throw
  return { x: lerp(p.x, 560, k), y: lerp(p.y - 2 * PR * (p.sy || 1) + 12, LANE, k) }; };
G.at(INRACK).path(LIFT - INRACK, t => ({ x: RACK[0], y: RACK[1], sx: 0.95, sy: 0.95, noLean: true }));
G.path(R4 - LIFT, t => { const k = E.io(seg(t, LIFT, LIFTED)), c = carried(t), up = t < LIFTED ? 0 : 0; return { x: lerp(RACK[0], c.x, k), y: lerp(RACK[1], c.y, k) - up, air: true, sx: 0.95, sy: 0.95, noLean: true }; });
const gRollX = t => { const k = seg(t, R4, STRIKE); return 560 - 190 * Math.sin(Math.PI * Math.min(1, k * 1.3)) * (1 - k) + 0 * k; };
const GSTOPZ = 2240, GSTOP = STRIKE + 0.45;
G.path(GSTOP - R4, t => { const u = t - R4; if (t < STRIKE) return { x: gRollX(t), y: LANE, rot: u * V4 / GR, noLean: true, sx: 0.95, sy: 0.95 };
  const k = E.o(seg(t, STRIKE, GSTOP)); return { x: lerp(gRollX(STRIKE), 575, k), y: LANE - 60 * Math.sin(Math.PI * k), air: k < 1, rot: (STRIKE - R4) * V4 / GR + 3 * k, noLean: true }; }, { land: 0.35 });
const gRollZ = t => t < R4 ? 0 : t < STRIKE ? V4 * (t - R4) : lerp(V4 * (STRIKE - R4), GSTOPZ, E.o(seg(t, STRIKE, GSTOP)));

// =============================== B5: STRIKE ======================================================
const DANCE0 = STRIKE + 0.8, DANCE1 = DANCE0 + 1.6;
P.at(Math.max(P.t, DANCE0)).jumpTo(540, LANE, { h: 160 / 1.1 }).jumpTo(540, LANE, { h: 200 / 1.1, antic: false });
P.path(0.6, t => ({ x: 540, y: LANE, rot: TAU * E.io(seg(t, P.t, P.t + 0.6)) * 0 }));
// =============================== B6: swept into the pit, spat out of the ball return =========================
const SWEEP2 = [DANCE1 + 1.0, DANCE1 + 1.25], PUSH0 = SWEEP2[1] + 0.35, PUSH1 = PUSH0 + 0.8;
const barZ = t => t < PUSH0 ? BW.sweepZ : lerp(BW.sweepZ, BW.deck + 10, E.io(seg(t, PUSH0, PUSH1)));
G.at(Math.max(G.t, GSTOP + 0.01));
G.path(PUSH1 + 0.4 - G.t, t => ({ x: 575, y: t > PUSH1 ? LANE + 900 * (t - PUSH1) * (t - PUSH1) * 3 : LANE, air: t > PUSH1, noLean: true, rot: t > PUSH0 ? -0.6 * seg(t, PUSH0, PUSH0 + 0.3) : 0 }));
G.hide();
const RUMBLE = [PUSH1 + 1.2, PUSH1 + 2.3], POP2 = RUMBLE[1] + 0.05, OUT = POP2 + 0.5;
P.at(Math.max(P.t, PUSH1 + 0.5)).hopTo(RACK[0] + 1.35 * PR, { n: 3, h: 30, d: 0.6 }).face(-1);
G.at(POP2).show();
G.path(OUT - POP2, t => { const a = arc(t, POP2, OUT, RACK[0], 1360, RACK[0], RACK[1], 140); return { x: a.x, y: a.y, air: true, rot: TAU * E.o(seg(t, POP2, OUT)), sx: 0.95, sy: 0.95, noLean: true }; }, { land: 0.35 });
const PINPOP = OUT + 0.9, PINHIT = PINPOP + 0.42;
const LIFT2 = PINHIT + 1.0, SWING2 = LIFT2 + 0.6;
const T_END = SWING2 + 0.85; window.T_TOTAL = T_END;
G.path(LIFT2 - OUT, t => ({ x: RACK[0], y: RACK[1], sx: 0.95 * (1 + 0.12 * Math.sin(Math.PI * seg(t, PINHIT, PINHIT + 0.15))), sy: 0.95 * (1 - 0.12 * Math.sin(Math.PI * seg(t, PINHIT, PINHIT + 0.15))), noLean: true }));
G.path(T_END + 0.3 - LIFT2, t => { const k = E.io(seg(t, LIFT2, LIFT2 + 0.45)), c = carried(t); return { x: lerp(RACK[0], c.x, k), y: lerp(RACK[1], c.y, k), air: true, sx: 0.95, sy: 0.95, noLean: true }; });
P.at(Math.max(P.t, LIFT2 - 0.3)).wait(T_END + 0.3 - Math.max(P.t, LIFT2 - 0.3));

// ------------------------------- depth of each character ---------------------------------------
const ZP = zk([[0, PIPZ0], [R1, -10], [SLIDE1, 0, E.o], [BOWL1, 0], [PDOWN1, -170, E.o], [GETUP1 + 0.2, -170], [GRAB2 - 0.1, -40, E.io], [GRAB2 + 0.4, -40], [RUN2, PIPZ0, E.io],
  [R2, -10], [R2 + 0.18, 0, E.o], [POP1 + 0.4, 0], [GRAB3 - 0.15, 0], [RUN3 - 0.3, 0], [RUN3, PIPZ0, E.io], [R3, -10], [R3 + 0.18, 0, E.o],
  [DRY0 - 0.6, 0], [DRY0, -20, E.io], [LIFTED + 0.3, -20], [LIFTED + 1.2, PIPZ0, E.io], [RUN4, PIPZ0], [R4, -10], [R4 + 0.25, 0, E.o], [PUSH1 + 0.5, 0], [PUSH1 + 1.1, -20, E.io]]);
const ZG = t => {
  if (t < RUNUP0) return GHOME[1];
  if (t < RUNUP1) return lerp(GHOME[1], 10, E.io(seg(t, RUNUP0, RUNUP1)));
  if (t < SNEAK1 + 0.15) return lerp(10, -10, seg(t, RUNUP1, SNEAK1));
  if (t < INRACK) return lerp(-10, RACK[2], seg(t, SNEAK1 + 0.15, INRACK));
  if (t < LIFT) return RACK[2];
  if (t < R4) return t < LIFTED ? lerp(RACK[2], ZP(t) - 4, seg(t, LIFT, LIFTED)) : ZP(t) - 4;
  if (t < GSTOP) return gRollZ(t);
  if (t < PUSH0) return GSTOPZ;
  if (t < POP2) return Math.max(GSTOPZ, barZ(t) + 60);
  if (t < OUT) return lerp(RACK[2] + 150, RACK[2], seg(t, POP2, OUT));
  if (t < LIFT2) return RACK[2];
  return lerp(RACK[2], ZP(t) - 4, seg(t, LIFT2, LIFT2 + 0.45));
};
const ZOF = { pip: ZP, grim: ZG };

// =============================== pins ================================================================
const PINS = bwPinSpots(BW.cx).map(([x, z], i) => ({ x, z, i }));
const KNOCK = [];                                 // per pin: { t0, vx, vy, vz, spin }
{ const R = rng(22); for (const p of PINS) { const row = Math.round((p.z - BW.pinZ) / 100); p.k = { t0: STRIKE + 0.025 * row + 0.01 * R(), vx: (p.x - 560) * 3.2 + (R() - 0.5) * 500, vy: -900 - 700 * R(), vz: 250 + 450 * R(), spin: (R() - 0.5) * 30 }; } }
function pinAt(p, t) {
  const k = p.k; let x = p.x, z = p.z, y = LANE, rot = 0, a = 1;
  if (t >= WOBBLE0 && t < WOBBLE0 + 0.8 && p.i === 0) rot = 0.25 * Math.sin((t - WOBBLE0) * 22) * (1 - seg(t, WOBBLE0, WOBBLE0 + 0.8));
  if (t >= k.t0) {
    const u = t - k.t0, d = -2 * k.vy / GB, uu = Math.min(u, d), slide = u > d ? 0.25 * (1 - Math.exp(-(u - d) * 5)) : 0;
    x = clamp(p.x + k.vx * uu + k.vx * slide, 200, 900); z = clamp(p.z + k.vz * uu + k.vz * slide, 1960, 2450);
    y = Math.min(LANE, LANE + k.vy * uu + 0.5 * GB * uu * uu);
    const lie = Math.sign(k.spin || 1) * Math.PI / 2;
    rot = u < d ? k.spin * u : lerp(k.spin * d, lie + Math.round((k.spin * d - lie) / TAU) * TAU, E.o(seg(u, d, d + 0.2)));
  }
  if (t >= PUSH0) { const bz = barZ(t) + 50; if (z < bz) z = bz; if (z > BW.deck - 20) { y += (t - PUSH1 + 0.1) * 900; a = 0; } }
  return { x, y, z, rot, a, up: t < k.t0 };
}

// =============================== acting ============================================================
const BALLHAND = 1;
const SWING = [[1.05, 0.25], [0.85, -1.35], [0.55, 0.9]];   // carry, backswing, release (hand 1)
function swing(tr, run0, rel) {
  AT(tr, run0, p => p.hands([REST_HANDS[0], SWING[0]], 0.15).expr('determined').look([540, 820]));
  AT(tr, run0 + (rel - run0) * 0.4, p => p.hands([[-1.3, -0.3], SWING[1]], 0.28));
  AT(tr, rel - 0.12, p => p.hands([[-1.3, -0.5], SWING[2]], 0.17).cue('whoosh', 0.5, 1.4));
  AT(tr, rel + 0.25, p => p.hands(null, 0.3));
}
AT(P, 0, p => p.hands([REST_HANDS[0], SWING[0]], 0.01).vo('hum', { pitch: 1.25 }));
swing(P, 0.02, R1);
AT(P, 0, p => p.look([540, 820]));
AT(P, R1 + 0.2, p => p.look('prop:ball').expr('excited'));
AT(P, SWEEP1[0] + 0.15, p => p.expr('shock'));
AT(P, HIT1 + 0.25, p => p.expr('scared').vo('uhoh', { pitch: 1.3 }));
AT(P, BOWL1, p => p.impact(0.4).expr('strain').vo('oof', { pitch: 1.4 }));
AT(P, PDOWN1, p => p.set({ dizzy: 1 }).expr('confused'));
AT(P, GETUP1, p => p.set({ dizzy: undefined }).expr('angry').look([GHOME[0], 900]).vo('hmph', { pitch: 1.25 }));
AT(P, GRAB2 - 0.25, p => p.hands(p.handPose(1, 1.2, 0.4), 0.25));
AT(P, GRAB2 + 0.05, p => p.hands([REST_HANDS[0], SWING[0]], 0.2).cue('pop', 0.5, 1.3));
swing(P, RUN2, R2);
AT(P, R2 + 0.25, p => p.look('prop:ball').expr('excited'));
AT(P, RAMPT, p => p.expr('shock'));
AT(P, INTO + 0.2, p => p.expr('sad').vo('aww', { pitch: 1.3 }));
AT(P, INTO + 1.0, p => p.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.5, pitch: 1.4 }));
AT(P, RET1, p => p.set({ steam: undefined }).look([RACK[0], 1300]).expr('confused'));
AT(P, POP1 + 0.1, p => p.expr('excited').vo('yay', { pitch: 1.35 }));
AT(P, GRAB3 - 0.15, p => p.hands(p.handPose(0, 1.3, 0.1), 0.15));
AT(P, GRAB3 + 0.05, p => p.hands([REST_HANDS[0], SWING[0]], 0.25).cue('pop', 0.5, 1.3));
AT(P, PRESS - 0.2, p => p.hands([[-1.2, -0.4], SWING[0]], 0.12).expr('evil').look([BUTTON[0], BUTTON[1]]));
AT(P, PRESS, p => p.impact(0.1).cue('button', 0.7).hands([REST_HANDS[0], SWING[0]], 0.2, 0.15));
AT(P, BUMP0 + 0.1, p => p.look([540, 900]).expr('happy').vo('giggle', { n: 3, pitch: 1.3 }));
swing(P, RUN3, R3);
AT(P, R3 + 0.25, p => p.look('prop:ball').expr('excited'));
AT(P, COLL - 0.1, p => p.expr('shock'));
AT(P, COLL + 0.4, p => p.expr('scared').vo('uhoh', { pitch: 1.3 }));
AT(P, PLAND3, p => p.expr('confused').look([540, 900]));
AT(P, PLAND3 + 0.45, p => p.expr('sad').vo('aww', { pitch: 1.3 }));
AT(P, DRY0, p => p.hands([[-0.9, -1.25], [0.2, -1.3]], 0.25).expr('joy').look([BW.dryer[0], 1210]).vo('hum', { pitch: 1.25 }).cue('vent', 0.5, 1.2));
AT(P, DRY1 - 0.1, p => p.hands(null, 0.25).expr('happy'));
AT(P, DRY1 + 0.15, p => p.look([RACK[0], RACK[1] - GR]).expr('excited').cue('ding', 0.5, 1.5).vo('whoa', { pitch: 1.3 }));
AT(P, LIFT - 0.2, p => p.hands([[-1.0, 0.1], [1.0, 0.1]], 0.15).expr('strain').vo('strain', { d: 0.6, pitch: 1.3 }));
AT(P, LIFTED, p => p.hands([[-0.95, -1.15], [0.95, -1.15]], 0.25).impact(0.15));
AT(P, LIFTED + 0.4, p => p.look('grim').expr('happy'));
AT(P, RUN4, p => p.expr('determined').look([540, 820]).hands([[-0.95, -1.2], [0.95, -1.2]], 0.1));
AT(P, R4 - 0.25, p => p.hands([[-1.3, -0.6], [0.6, 0.9]], 0.22).vo('strain', { d: 0.25, pitch: 1.3 }).cue('whoosh_big', 0.5, 1.2));
AT(P, R4 + 0.3, p => p.hands([[-1.2, -0.4], [1.2, -1.5]], 0.2).look([540, 820]).expr('evil'));
AT(P, R4 + 0.9, p => p.hands([[-1.2, -0.4], [1.0, -1.2]], 0.15).hands(null, 0.3, 0.25));
AT(P, STRIKE + 0.05, p => p.expr('shock'));
AT(P, DANCE0 - 0.1, p => p.expr('joy').vo('yay', { pitch: 1.4 }).hands([[-1.2, -1.6], [1.2, -1.6]], 0.15));
AT(P, DANCE1, p => p.hands(null, 0.3).expr('laugh').vo('laugh', { n: 4, pitch: 1.25 }));
AT(P, SWEEP2[0] - 0.2, p => p.look([560, 900]).expr('happy'));
AT(P, RUMBLE[0], p => p.look([RACK[0], 1300]).expr('confused'));
AT(P, POP2 + 0.05, p => p.expr('shock'));
AT(P, OUT + 0.2, p => p.look('grim').expr('laugh').vo('giggle', { n: 4, pitch: 1.25 }));
AT(P, PINHIT + 0.1, p => p.expr('laugh').vo('laugh', { n: 3, pitch: 1.3 }));
AT(P, LIFT2 - 0.25, p => p.hands([[-1.0, 0.1], [1.0, 0.1]], 0.15).expr('happy').vo('hum', { pitch: 1.3 }));
AT(P, LIFT2 + 0.45, p => p.hands([[-0.95, -1.15], [0.95, -1.15]], 0.25).look([540, 820]).expr('determined'));
AT(P, SWING2, p => p.hands([[-1.3, -0.6], [0.85, -1.35]], 0.2).impact(-0.1));
// --- Grim
AT(G, 0, g => g.look([540, 1300]).expr('evil'));
AT(G, SWEEP1[0] - 0.4, g => g.hands(g.handPose(1, 1.3, -1.0), 0.3).look([LEVER[0], 1300]));
AT(G, SWEEP1[0], g => g.hands(g.handPose(1, 1.3, 0.2), 0.2).impact(0.15).cue('yank', 0.7, 1.2));
AT(G, HIT1 + 0.1, g => g.expr('laugh').vo('laugh', { n: 3 }).hands(null, 0.3));
AT(G, BOWL1 + 0.3, g => g.expr('laugh').vo('laugh', { n: 5 }));
AT(G, BOWL1 + 1.6, g => g.expr('tongue').cue('raspberry', 0.6, 1.1));
AT(G, RAMP0 - 0.4, g => g.expr('evil').vo('giggle', { n: 3, pitch: 0.9 }));
AT(G, RAMP0, g => g.hands([[-1.2, 0.1], [1.0, 0.2]], 0.15).vo('strain', { d: 0.5 }));
AT(G, RAMP1, g => g.hands(null, 0.25));
AT(G, R2 + 0.2, g => g.look([560, 1300]).expr('evil'));
AT(G, LAUNCH2 + 0.1, g => g.expr('laugh').vo('laugh', { n: 4 }).hands([[-1.2, -1.4], [1.2, -1.4]], 0.15));
AT(G, INTO + 0.3, g => g.hands(g.handPose(1, 1.1, -1.5), 0.2).expr('tongue'));
AT(G, INTO + 0.9, g => g.hands(null, 0.3));
AT(G, BUMP0 + 0.1, g => g.expr('shock'));
AT(G, BUMP1 + 0.1, g => g.expr('evil').vo('giggle', { n: 3, pitch: 0.9 }));
AT(G, GFETCH - 0.15, g => g.hands(g.handPose(0, 1.3, 0.2), 0.15));
AT(G, GR3 - 0.2, g => g.hands([[-0.6, 0.9], REST_HANDS[1]], 0.1).vo('strain', { d: 0.3 }).cue('whoosh', 0.5, 1.1));
AT(G, GR3 + 0.25, g => g.hands(null, 0.3).look([560, 1300]));
AT(G, COLL + 0.1, g => g.expr('laugh').vo('laugh', { n: 4 }));
AT(G, GIDEA, g => g.expr('evil').cue('ding', 0.5, 0.9).look([RACK[0], 1300]));
AT(G, RUNUP0, g => g.expr('determined'));
AT(G, RUNUP1 + 0.1, g => g.expr('evil').look('pip').vo('giggle', { n: 2, pitch: 0.85 }));
AT(G, INRACK, g => g.set({ noFeet: true }).expr('sleep'));
AT(G, DRY1 + 0.35, g => g.expr('evil'));
AT(G, DRY1 + 0.8, g => g.expr('sleep'));
AT(G, LIFTED + 0.5, g => g.expr('evil').look([540, 1100]));
AT(G, LIFTED + 1.0, g => g.expr('sleep'));
AT(G, R4 + 0.15, g => g.expr('shock').vo('scream', { d: 0.6 }).look([540, 1300]));
AT(G, R4 + 0.7, g => g.expr('strain').vo('strain', { d: 0.5 }));
AT(G, STRIKE, g => g.impact(0.4).expr('shock').vo('oof'));
AT(G, GSTOP, g => g.set({ noFeet: undefined, dizzy: 1 }).expr('confused'));
AT(G, SWEEP2[0] - 0.3, g => g.set({ dizzy: undefined }).expr('angry').look([560, 1300]));
AT(G, SWEEP2[1], g => g.expr('shock').look([560, 1100]).vo('uhoh', { pitch: 0.85 }));
AT(G, PUSH0, g => g.expr('scared').vo('scream', { d: 0.7 }).hands([[-1.3, -1.2], [1.3, -1.2]], 0.1));
AT(G, POP2, g => g.set({ noFeet: true, dizzy: 1 }).expr('confused').hands(null, 0.2));
AT(G, PINHIT, g => g.impact(0.25).expr('strain').vo('oof', { pitch: 0.85 }));
AT(G, PINHIT + 0.5, g => g.set({ dizzy: undefined, steam: 1 }).expr('angry').vo('grr', { d: 0.5 }).look('pip'));
AT(G, LIFT2 + 0.2, g => g.set({ steam: undefined }).expr('shock').look([540, 1100]));
AT(G, SWING2 - 0.1, g => g.expr('scared').vo('scream', { d: 0.6, pitch: 1.1 }));

// ------------------------------- sound / fx ---------------------------------------------------------
const rollCue = (t0, t1, g = 0.4) => { for (let t = t0; t < t1; t += 0.33) cue(t, 'rumble', g, 1.4); };
cue(R1, 'thud', 0.5, 1.5); rollCue(R1, HIT1, 0.35);
cue(SWEEP1[0], 'rails', 0.6, 1.1); cue(SWEEP1[1], 'clang', 0.7, 0.9);
cue(HIT1, 'clang', 1.0, 1.2); hitStop(HIT1, 0.07); camPunch(HIT1, 0.07); rollCue(HIT1 + 0.05, BOWL1, 0.35);
cue(BOWL1, 'bonk', 1.0, 1.2); hitStop(BOWL1, 0.08); camPunch(BOWL1, 0.08); addShake(BOWL1, 12, 0.35);
cue(SWEEP1[1] + 1.3, 'rails', 0.4, 1.3);
cue(RAMP0, 'scrape', 0.6, 1.2); cue(R2, 'thud', 0.5, 1.5); rollCue(R2, RAMPT, 0.35);
cue(RAMPT, 'boing_small', 0.6, 0.9); cue(LAUNCH2, 'whoosh_big', 0.7, 1.1); cue(WOBBLE0, 'tink', 0.5, 1.2);
cue(INTO, 'crash', 0.6, 0.8); cue(INTO + 0.35, 'clang', 0.4, 0.7);
cue(RET1, 'rumble', 0.6, 0.8); cue(RET1 + 0.4, 'rattle', 0.5, 0.9); cue(POP1, 'pop', 0.9, 0.9); cue(POP1 + 0.45, 'thud', 0.4, 1.4);
cue(BUMP0, 'slide_up', 0.6, 1.2); cue(BUMPDN, 'whoosh_down', 0.4, 1.2); cue(COLL + PJUMP, 'thud', 0.4, 1.3); cue(BUMP1, 'click', 0.6, 1.2);
cue(R3, 'thud', 0.5, 1.5); rollCue(R3, COLL, 0.35); cue(GR3, 'thud', 0.5, 1.1);
cue(COLL, 'clang', 1.0, 1.5); cue(COLL + 0.01, 'bonk', 0.7, 1.0); hitStop(COLL, 0.08); camPunch(COLL, 0.08); addShake(COLL, 10, 0.3);
for (const t of ZIGHITS) cue(t, 'boing_small', 0.55, 1.2);
cue(PASSP - 0.1, 'whoosh_big', 0.6, 1.0); cue(PASSP + 0.75, 'whoosh_big', 0.8, 0.8); cue(PASSP + 1.2, 'crash', 0.6, 0.9);
cue(INRACK + 0.05, 'thud', 0.4, 1.4);
cue(LIFT, 'strain', 0.0); cue(LIFTED, 'thud', 0.4, 1.0);
cue(R4, 'thud', 0.6, 1.0); rollCue(R4, STRIKE, 0.45);
cue(STRIKE, 'crash', 1.0, 1.0); cue(STRIKE + 0.02, 'boom', 0.7, 1.5); cue(STRIKE + 0.1, 'domino', 0.7, 1.0); cue(STRIKE + 0.35, 'cheer_chime', 0.8, 1.0);
hitStop(STRIKE, 0.1); camPunch(STRIKE, 0.1); addShake(STRIKE, 18, 0.45);
cue(SWEEP2[0], 'rails', 0.6, 1.0); cue(SWEEP2[1], 'clang', 0.7, 0.9); cue(PUSH0, 'scrape', 0.7, 0.8); cue(PUSH1, 'crash', 0.6, 0.8);
cue(RUMBLE[0], 'rumble', 0.8, 0.7); cue(RUMBLE[0] + 0.3, 'rattle', 0.6, 0.8); cue(POP2, 'pop', 1.0, 0.8); cue(OUT, 'thud', 0.6, 1.1);
cue(PINPOP, 'pop', 0.7, 1.4); cue(PINHIT, 'bonk', 1.0, 1.2); hitStop(PINHIT, 0.07); camPunch(PINHIT, 0.07); cue(PINHIT + 0.3, 'dizzy', 0.4);
cue(T_END - 0.2, 'whoosh', 0.4, 1.3);
// remove the placeholder 0-gain cue
for (let i = CUES.length - 1; i >= 0; i--) if (CUES[i].g === 0) CUES.splice(i, 1);

P.build(); G.build();
// ghost prop for Pip's gaze: the ball's screen position mapped back onto Pip's depth plane
function ballAt(t) {
  const s = segAt(BALL, t); if (s) return s;
  for (const [a, b] of BHELD) if (t >= a && t < b) { const p = P.posAt(t); return [p.x + 1.2 * PR, p.y - 0.75 * PR, ZP(t) - 5, 0]; }
  return null;
}
defineProp('ball', { x: 540, y: LANE, r: 10, landSfx: null, draw: () => {} });
propPath('ball', 0, 999, (k, t) => { const b = ballAt(t) || [540, BY, 0]; const c = CAMF(t), s = dScale(c, b[2]) / dScale(c, ZP(t)); return { x: c.x + (b[0] - c.x) * s, y: c.y + (b[1] - c.y) * s }; });
linkProps();

// ------------------------------- camera (a real dolly camera) ----------------------------------------
const BEHIND = dFrame(540, PIPZ0 + 120, 1.05, 1600), BEHIND2 = dFrame(540, -40, 1.0, 1580), HIGH = dFrame(540, -150, 0.82, 1700);
const PINEND = dFrame(640, 1880, 1.35, 1470), GCLOSE = dFrame(800, 1880, 1.75, 1460);
const chase = (bz, S = 1.15, x = 540) => dFrame(x, Math.min(bz - 120, 1720), S, 1480);
function blendCam(a, b, k) { return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), cz: lerp(a.cz, b.cz, k) }; }
const SEGS = [];   // { t0, f(t) } in order; a segment runs until the next one; cut: true at its start
const seg0 = (t0, f, cut = true) => SEGS.push({ t0, f, cut });
const ease = (t, t0, d, a, b, e = E.io) => blendCam(a, b, e(seg(t, t0, t0 + d)));
seg0(0, t => t < R1 + 0.05 ? BEHIND : (() => { const b = segAt(BALL, t) || [540, BY, 1900]; const k = E.io(seg(t, R1 + 0.05, R1 + 0.45)); return blendCam(BEHIND, chase(b[2]), k); })());
seg0(HIT1 + 0.12, t => ease(t, HIT1 + 0.12, 0.9, dFrame(540, -60, 0.95, 1600), BEHIND2));
seg0(BOWL1 + 1.0, t => ease(t, BOWL1 + 1.0, 1.4, GCLOSE, dFrame(820, 1880, 1.6, 1460)));
seg0(GETUP1 - 0.25, t => ease(t, GETUP1 - 0.25, 0.8, dFrame(560, 0, 1.35, 1560), dFrame(600, 0, 1.25, 1560)));
seg0(RAMP0 - 0.35, t => ease(t, RAMP0 - 0.35, 1.2, dFrame(720, 1750, 1.45, 1470), dFrame(680, 1750, 1.5, 1470)));
seg0(RUN2 - 0.2, t => t < R2 + 0.3 ? ease(t, RUN2 - 0.2, 0.5, HIGH, HIGH) : ease(t, R2 + 0.3, 1.0, HIGH, dFrame(560, 1050, 0.95, 1560)));
seg0(RAMPT - 0.35, t => ease(t, RAMPT - 0.35, 0.9, dFrame(560, 1600, 1.0, 1500), dFrame(560, 1900, 0.9, 1600)));
seg0(INTO + 0.35, t => ease(t, INTO + 0.35, 1.0, GCLOSE, dFrame(800, 1880, 1.65, 1460)));
seg0(INTO + 1.0, t => ease(t, INTO + 1.0, 1.2, dFrame(420, 0, 1.3, 1560), dFrame(360, 0, 1.2, 1560)));
seg0(BUMP0 - 0.05, t => ease(t, BUMP0 - 0.05, 0.9, HIGH, dFrame(540, -100, 0.88, 1700)));
seg0(GFETCH - 0.3, t => ease(t, GFETCH - 0.3, 0.9, dFrame(700, 1850, 1.5, 1470), dFrame(640, 1800, 1.4, 1470)));
seg0(R3 - 0.35, t => t < COLL ? ease(t, R3 - 0.35, COLL - R3 + 0.35, dFrame(540, 250, 0.85, 1650), dFrame(540, 700, 0.9, 1620)) : ease(t, COLL, 0.8, dFrame(540, 700, 0.9, 1620), BEHIND2));
seg0(PLAND3 + 0.5, t => ease(t, PLAND3 + 0.5, 0.8, dFrame(700, 1880, 1.7, 1460), dFrame(760, 1880, 1.6, 1460)));
seg0(RUNUP0 - 0.15, t => ease(t, RUNUP0 - 0.15, RUNUP1 - RUNUP0 + 0.3, dFrame(560, -200, 0.8, 1720), dFrame(520, -150, 0.95, 1640)));
seg0(SNEAK1 - 0.6, t => ease(t, SNEAK1 - 0.6, 1.4, dFrame(200, -20, 1.3, 1560), dFrame(180, -20, 1.4, 1560)), false);
seg0(LIFT - 0.2, t => ease(t, LIFT - 0.2, 1.8, dFrame(260, -20, 1.35, 1560), dFrame(480, -150, 1.15, 1580)), false);
seg0(R4 + 0.02, t => { const z = gRollZ(t); return blendCam(dFrame(480, -150, 1.15, 1580), dFrame(gRollX(t) * 0.5 + 270, Math.min(z - 150, 1750), 1.25, 1490), E.io(seg(t, R4 + 0.02, R4 + 0.4))); }, false);
seg0(DANCE0 - 0.2, t => ease(t, DANCE0 - 0.2, 1.5, dFrame(540, 0, 1.4, 1560), dFrame(540, 0, 1.25, 1560)));
seg0(DANCE1 + 0.6, t => ease(t, DANCE1 + 0.6, 2.0, dFrame(580, 2100, 1.5, 1470), dFrame(590, 2000, 1.3, 1480)));
seg0(PUSH1 + 0.35, t => ease(t, PUSH1 + 0.35, 1.5, dFrame(260, -20, 1.4, 1560), dFrame(240, -20, 1.5, 1560)));
seg0(LIFT2 - 0.3, t => ease(t, LIFT2 - 0.3, 1.2, dFrame(260, -20, 1.35, 1560), dFrame(400, -100, 1.15, 1600)), false);
function CAMF(t) {
  let i = 0; for (let j = 0; j < SEGS.length; j++) if (SEGS[j].t0 <= t) i = j;
  const S = SEGS[i], c = S.f(t);
  if (!S.cut && i > 0) { const prev = SEGS[i - 1].f(S.t0 - 1e-4), k = E.io(seg(t, S.t0, S.t0 + 0.5)); return blendCam(prev, c, k); }
  return c;
}
const CUTS = SEGS.filter((s, i) => i > 0 && s.cut).map(s => s.t0);
const cam = t => dCam2D(CAMF(t));

// ------------------------------- music / QA ---------------------------------------------------------
const MUSIC = [
  { t0: 0, t1: SWEEP1[0], style: 'chase' }, { t0: HIT1 + 0.3, t1: RUN2 - 0.2, style: 'sneaky' },
  { t0: RUN2, t1: INTO, style: 'build' }, { t0: INTO + 1.0, t1: R3 - 0.2, style: 'sneaky' },
  { t0: R3, t1: PLAND3, style: 'frantic' }, { t0: PLAND3 + 0.6, t1: LIFTED, style: 'sneaky' },
  { t0: LIFTED + 0.2, t1: STRIKE - 0.05, style: 'tension' }, { t0: STRIKE + 0.3, t1: T_END - 0.2, style: 'party' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [{ name: 'rack', y: RACK[1], x0: RACK[0] - 40, x1: RACK[0] + 40 }], ignore: [
  { check: 'offscreen' }, { check: 'cropped' },                                  // QA frames the z = 0 plane only; depth framing checked on stills
  { check: 'gaze-offframe' }, { check: 'camera-jump' }, { check: 'prop-floating', who: 'ball' }, { check: 'prop-teleport', who: 'ball' },   // camera-jump: dolly moves make the z = 0 plane metric meaningless; checked with a 3D per-frame metric; ball = ghost gaze prop
  { check: 'floating', who: 'grim', t0: LIFT - 0.05, t1: R4 + 0.05 }, { check: 'floating', who: 'grim', t0: LIFT2 - 0.05, t1: T_END },
  { check: 'teleport', who: 'grim', t0: PUSH1, t1: OUT },
] };

// ------------------------------- drawing -------------------------------------------------------------
function drawLever(c, t) {
  if (!dTo(c, LEVER[1] + 1, t)) return;
  const pulled = t > SWEEP1[0] && t < SWEEP1[0] + 1.4 ? 1 : t > SWEEP2[0] && t < SWEEP2[0] + 1.6 ? 1 : 0;
  rr(LEVER[0] - 18, 1380, 36, 120, 6, '#4a4a6a', 5);
  X.save(); X.translate(LEVER[0], 1390); X.rotate(pulled ? 0.6 : -0.5); line(0, 0, 0, -110, '#c8c8e8', 10); circ(0, -118, 20, '#e8203a', 5); X.restore();
}
function drawButton(c, t) {
  if (!dTo(c, BUTTON[2], t)) return;
  const [x] = BUTTON, pr = t > PRESS && t < PRESS + 0.25 ? 8 : 0;
  rr(x - 16, 1340, 32, 160, 6, '#4a4a6a', 5); ell(x, 1338 + pr, 30, 16, '#7dff5a', 5); ell(x - 8, 1332 + pr, 10, 5, 'rgba(255,255,255,.7)', 0);
}
function sweepState(t) {
  const d1 = t < SWEEP1[0] ? 0 : t < SWEEP1[1] ? E.i2(seg(t, SWEEP1[0], SWEEP1[1])) : t < SWEEP1[1] + 1.3 ? 1 : 1 - E.io(seg(t, SWEEP1[1] + 1.3, SWEEP1[1] + 1.8));
  const d2 = t < SWEEP2[0] ? 0 : t < SWEEP2[1] ? E.i2(seg(t, SWEEP2[0], SWEEP2[1])) : t < PUSH1 + 0.2 ? 1 : 1 - E.io(seg(t, PUSH1 + 0.2, PUSH1 + 0.7));
  return { k: Math.max(d1, d2), push: barZ(t) - BW.sweepZ };
}
function drawChar3D(c, t, id, s) {
  const z = ZOF[id](t), sc = dTo(c, z, t); if (!sc || s.hidden) return;
  if (!s.air || LANE - s.y < 400) shadow(s.x, LANE + 4, LANE - s.y, 105, 0.3);
  drawActor(id, t, s);
  if (id === 'pip') for (const [a, b] of BHELD) if (t >= a && t < b) { const h = handWorld('pip', t, BALLHAND, s); bwBall(h[0], h[1] - 18, BR, undefined, 0.4, 0); }
  if (id === 'grim' && t > PINHIT) { const h = [s.x + Math.sin(s.rot || 0) * 2 * GR * 0.95, s.y - 2 * GR * 0.95]; bwPin(h[0] + 8, h[1] + 30, 0.35); }
}
function drawScene(t) {
  const c = CAMF(t), p = evalChar('pip', t), g = evalChar('grim', t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#1a0a3a'; X.fillRect(0, 0, W, H);
  const strikeK = t > STRIKE + 0.2 ? (1 - seg(t, STRIKE + 2.5, STRIKE + 3.2)) * (0.75 + 0.25 * Math.sin(t * 18)) : 0;
  bwBackWall(c, t); bwPinsetterWall(c, t, strikeK);
  dScreen(c, t); bwCeiling(c, t); bwSideWalls(c, t); bwFloor(c, t);
  bwBumpers(c, t, E.back(seg(t, BUMP0, BUMP1)) - E.io(seg(t, BUMPDN, BUMPDN + 0.5)));
  // neighbour lanes' pins
  for (const cx of [BW.lanes[0], BW.lanes[2]]) for (const [x, z] of bwPinSpots(cx)) dPush(z, () => { if (dTo(c, z, t)) bwPin(x, LANE, 0); });
  for (const pn of PINS) { const q = pinAt(pn, t); if (q.a > 0) dPush(q.z, () => { if (dTo(c, q.z, t)) { if (q.up) shadow(q.x, LANE + 2, 0, 28, 0.25); bwPin(q.x, q.y, q.rot, q.a); } }); }
  dPush(BW.sweepZ + sweepState(t).push - 1, () => bwSweep(c, t, sweepState(t)));
  dPush(LEVER[1] + 1, () => drawLever(c, t));
  if (t > RAMP0 - 0.5 && t < RAMPBACK + 0.6) dPush(RAMPZ + 80, () => bwRamp(c, t, rampX(t), RAMPZ));
  dPush(RACK[2] + 300, () => bwHood(c, t, (t > RET1 && t < POP1) || (t > RUMBLE[0] && t < RUMBLE[1]) ? 1 : 0));
  dPush(BW.dryer[1] - 2, () => bwDryer(c, t, t > DRY0 && t < DRY1 ? 1 : 0));
  dPush(BUTTON[2], () => drawButton(c, t));
  dPush(1000, () => bwMonitor(c, t, 1000, PINS.map(pn => t < pn.k.t0 + 0.6), strikeK));
  // balls
  const b = segAt(BALL, t); if (b && b[2] < BW.wall - 20) dPush(b[2], () => { if (dTo(c, b[2], t)) { if (b[1] > BY - 100) shadow(b[0], LANE + 2, BY - b[1], 50, 0.3); bwBall(b[0], b[1], BR, undefined, b[3], 0); } });
  const fb = segAt(FBALL, t); if (fb && fb[2] > c.cz + DEEP.near) dPush(fb[2], () => { if (dTo(c, fb[2], t)) { shadow(fb[0], LANE + 2, 0, 55, 0.3); bwBall(fb[0], fb[1], 50, ['#ff9a4a', '#c81e1e', '#2a0a0a'], fb[3], 0); } });
  // pin popping out of the ball return after Grim
  if (t > PINPOP && t < PINHIT + 1.0) { const z = lerp(RACK[2] + 150, RACK[2] - 5, seg(t, PINPOP, PINHIT)); dPush(z - 2, () => { if (!dTo(c, z, t)) return; const a = arc(t, PINPOP, PINHIT, RACK[0], 1420, RACK[0] + 10, RACK[1] - 2 * GR * 0.95 + 20, 160);
    if (t < PINHIT) bwPin(a.x, a.y + 75, (t - PINPOP) * 14); }); }
  // characters
  dPush(ZP(t) + 0.5, () => drawChar3D(c, t, 'pip', p));
  if (!g.hidden) dPush(ZG(t), () => drawChar3D(c, t, 'grim', g));
  dFlush();
  // fx in the z = 0 frame
  dTo(c, 0, t);
  for (const T of [P]) for (const e of T.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8 && Math.abs(e.y - LANE) < 3) dust(e.x, LANE, e.t, t, 5, 46);
  if (t > PDOWN1 && t < GETUP1) for (let i = 0; i < 4; i++) { const a = t * 6 + i * 1.57; star(540 + Math.cos(a) * 90, LANE - 2 * PR * 0.85 - 10 + Math.sin(a) * 24, 14, '#ffe24a', 3, t * 4); }
  if (t > COLL - 0.02 && t < COLL + 0.4) { dTo(c, CZ, t); const k = seg(t, COLL - 0.02, COLL + 0.4); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; withAlpha(1 - k, () => line(560 + Math.cos(a) * 60 * k, BY + Math.sin(a) * 60 * k, 560 + Math.cos(a) * 160 * E.o(k), BY + Math.sin(a) * 160 * E.o(k), '#fff6a0', 10)); } }
  if (t > STRIKE - 0.02 && t < STRIKE + 0.5) { dTo(c, BW.pinZ + 60, t); const k = seg(t, STRIKE - 0.02, STRIKE + 0.5); withAlpha(1 - k, () => star(560, LANE - 90, 120 + 380 * E.o(k), '#fff6a0', 0, k * 2, 12, 0.4)); }
  // strike disco rays
  if (strikeK > 0) { X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = t * 1.5 + i * TAU / 6; withAlpha(0.12 * strikeK, () => { X.beginPath(); X.moveTo(W / 2, 200); X.lineTo(W / 2 + Math.cos(a) * 2400 - 200, 200 + Math.sin(a) * 2400); X.lineTo(W / 2 + Math.cos(a) * 2400 + 200, 200 + Math.sin(a) * 2400); X.closePath(); X.fillStyle = BW_NEON[i]; X.fill(); }); } X.restore(); }
  X.setTransform(1, 0, 0, 1, 0, 0); drawImpactFrames(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0); vignette(0.12);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ T_END: +T_END.toFixed(2), HIT1: +HIT1.toFixed(2), BOWL1: +BOWL1.toFixed(2), GETUP1: +GETUP1.toFixed(2), R2: +R2.toFixed(2), INTO: +INTO.toFixed(2), POP1: +POP1.toFixed(2), R3: +R3.toFixed(2), COLL: +COLL.toFixed(2), PASSP: +PASSP.toFixed(2), RUNUP0: +RUNUP0.toFixed(2), INRACK: +INRACK.toFixed(2), R4: +R4.toFixed(2), STRIKE: +STRIKE.toFixed(2), PUSH1: +PUSH1.toFixed(2), POP2: +POP2.toFixed(2), PINHIT: +PINHIT.toFixed(2), Pend: +P.t.toFixed(2), Gend: +G.t.toFixed(2) }));
window.ready = true;
