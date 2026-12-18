'use strict';
// ===========================================================================
//  Episode 23 — GRIM SABOTAGES THE ROLLER COASTER (amusement park, 2D side view with parallax planes)
//  Storyboard (times come out of the car simulation; the main ones are printed in the console):
//  0.0–2.6   HOOK: Pip rides the lift hill, hands up, clack-clack; the camera pulls back to the huge drop ahead.
//  2.6–6.6   Control booth above the station: the door creaks, Grim tiptoes in, peeks through the window at Pip,
//            rubs his hands, grabs the speed lever and slams it to MAX: the dial needle swings into the red.
//  6.6–8.0   The lift chain suddenly races (sparks); Pip's smile drops; over the crest he sees the drop: shock.
//  8.0–13.4  The plunge (scream), the dark tunnel with booster tires (lamps flash past), loop 1 upside down,
//            the camelback (airtime: Pip floats up against the lap bar), the GIANT loop.
//  13.4–16.6 Booth: Grim laughs proudly at the window and slaps the desk... the third slap lands on the big red
//            button: alarm, the trapdoor opens under him, he drops down the chute into car 2; the lap bar clamps.
//  16.6–19.6 The safety brakes stop Pip's car beside the exit deck; the bar opens; Pip climbs out, dizzy, relieved.
//  19.6–25.6 Safety system: the signal turns green, the launcher fires car 2 with Grim at the speed HE set:
//            lift, drop, tunnel, loop, camelback, all faster than Pip's ride.
//  25.6–27.4 Giant loop: the G-force pops his lap bar, Grim is flung high into the sky... and drops into the
//            enormous pile of pink cotton candy next to the exit deck. Pip watches.
//  27.4–33.0 The pile wobbles; Grim bursts out covered in pink fluff, furious and embarrassed; Pip laughs.
//  33.0–T    Grim stomps in anger: the stomp shakes the pile and its top topples onto him (buried, only his eyes);
//            Pip hops over, pinches a bit of fluff off Grim and eats it happily; steam from the pink ball.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
PHYS.g = 3000;
const GB = PHYS.g, GC = 1500;                       // GC: gravity used for the cars along the track
const LANE = CS.ground;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };

// ------------------------------- the track ------------------------------------------------------------
const TR = csBuildTrack(-500, CS.rail, [
  ['line', 1500, 'station'],
  ['turn', 300, -0.75, 'lift'], ['line', 1965, 'lift'], ['turn', 300, 0.75, 'lift'], ['line', 200, 'crest'],
  ['turn', 300, 1.3, 'drop'], ['line', 1063, 'drop'], ['turn', 350, -1.3, 'drop'],
  ['line', 1100, 'tunnel'], ['line', 250], ['loop', 330, 80, 'loop1'], ['line', 350],
  ['turn', 600, -0.8, 'camel'], ['turn', 600, 1.6, 'camel'], ['turn', 600, -0.8, 'camel'], ['line', 450],
  ['loop', 520, 100, 'giant'], ['line', 500], ['line', 3200, 'brake'],
]);
const TAGS = {}; for (const k of ['station', 'lift', 'crest', 'drop', 'tunnel', 'loop1', 'camel', 'giant', 'brake']) TAGS[k] = TR.findTag(k);
const xOf = s => TR.at(s).x, sOfX = x => x + 500;                     // station only (flat line from x −500)
const sOfXBrake = x => { let s = TAGS.brake[0]; while (s < TR.len && TR.at(s).x < x) s += 2; return s; };
const TUN = [TR.at(TAGS.tunnel[0]).x, TR.at(TAGS.tunnel[1]).x];
const L1 = (() => { const a = TR.at(TAGS.loop1[0]), b = TR.at((TAGS.loop1[0] + TAGS.loop1[1]) / 2); return [a.x + 40, (a.y + b.y) / 2, Math.abs(a.y - b.y) / 2]; })();
const GL = (() => { const a = TR.at(TAGS.giant[0]), b = TR.at((TAGS.giant[0] + TAGS.giant[1]) / 2); return [a.x + 50, (a.y + b.y) / 2, Math.abs(a.y - b.y) / 2]; })();

// ------------------------------- Grim's car first (its fling decides where the cotton candy pile stands) ----
const LEVER_T = 5.8;                                 // Grim slams the speed lever
const SG = sOfX(665);                                // car 2 parked under the trapdoor
const LAUNCH = 20.3;
const carG0 = csSimCar(TR, { s0: SG, v0: 0, t0: 0, t1: 45, g: GC, hold: LAUNCH, launch: [LAUNCH, LAUNCH + 0.45, 6600], noBack: true,
  boost: [[TAGS.tunnel[0], TAGS.tunnel[1], 2600, 2900]], brake: [[TAGS.brake[0], TAGS.brake[0] + 900, 2400, 380]] });
const FLING = (() => { for (let t = LAUNCH; t < 40; t += 1 / 240) { const c = carG0(t), p = TR.at(c.s); if (p.tag === 'giant' && p.loop >= 0.2) return t; } })();
// the lap bar pops on the right side of the loop (heading up-right): Grim keeps going up and right, over the loop's edge,
// and comes down on the pile beside the exit (apex 620 px above the release point)
const PILEX = GL[0] + GL[2] + 400, PILE_TOP = LANE - 470;
const FL = (() => { const c = carG0(FLING), p = TR.at(c.s), st = csSeat(p.x, p.y, p.a, GR), vy = -Math.sqrt(2 * GB * 620), a = 0.5 * GB, T = (-vy + Math.sqrt(vy * vy - 4 * a * (st.y - PILE_TOP))) / (2 * a);
  return { x: st.x, y: st.y, vy, T, vx: (PILEX - st.x) / T }; })();
const FLY = FL.T, LAND = FLING + FLY;
// Pip's car stops 560 px past the pile, beside the exit deck; Grim's empty car stops one car-length behind it
const XSTOP = PILEX + 480, SSTOP = sOfXBrake(XSTOP);
const carG = csSimCar(TR, { s0: SG, v0: 0, t0: 0, t1: 45, g: GC, hold: LAUNCH, launch: [LAUNCH, LAUNCH + 0.45, 6600], noBack: true,
  boost: [[TAGS.tunnel[0], TAGS.tunnel[1], 2600, 2900]], brake: [[TAGS.brake[0], TAGS.brake[0] + 900, 2400, 380]], stop: SSTOP - 340 });
// ------------------------------- Pip's car: chain lift, then free run; the safety brakes stop it at the deck ----
const chainV = t => t < LEVER_T ? 200 : lerp(200, 760, E.o(seg(t, LEVER_T, LEVER_T + 0.4)));
function pipCar(vmin) { return csSimCar(TR, { s0: TAGS.lift[0] + 40, v0: 200, t0: 0, t1: 45, g: GC, noBack: true, chain: [[TAGS.lift[0], TAGS.crest[1], chainV]],
  boost: [[TAGS.tunnel[0], TAGS.tunnel[1], 2600, 2700]], brake: [[TAGS.brake[0], TAGS.brake[0] + 900, 2200, vmin]], stop: SSTOP }); }
const stopTime = f => { for (let t = 10; t < 45; t += 1 / 60) if (f(t).v === 0) return t; return 99; };
let carP = pipCar(400); { let best = 1e9; for (let vm = 120; vm <= 700; vm += 20) { const f = pipCar(vm), d = Math.abs(stopTime(f) - 17.7); if (d < best) { best = d; carP = f; } } }
const STOP = stopTime(carP), GSTOP = stopTime(t => t < LAUNCH + 1 ? { v: 1 } : carG(t));
const tAtTag = (f, tag, t0 = 0) => { for (let t = t0; t < 45; t += 1 / 120) if (TR.at(f(t).s).tag === tag) return t; return 99; };
const P_CREST = tAtTag(carP, 'crest'), P_DROP = tAtTag(carP, 'drop'), P_TUN = tAtTag(carP, 'tunnel'), P_L1 = tAtTag(carP, 'loop1'), P_CAMEL = tAtTag(carP, 'camel'), P_GIANT = tAtTag(carP, 'giant'), P_BRAKE = tAtTag(carP, 'brake');
const G_CREST = tAtTag(carG, 'crest', LAUNCH), G_TUN = tAtTag(carG, 'tunnel', LAUNCH), G_L1 = tAtTag(carG, 'loop1', LAUNCH), G_CAMEL = tAtTag(carG, 'camel', LAUNCH), G_GIANT = tAtTag(carG, 'giant', LAUNCH);

// rider on a car: physics-driven inertia (pressed back when the car accelerates, floats on crests, squashed in dips/loops)
function ride(carf, t, R, o = {}) {
  const c = carf(t), p = TR.at(c.s), an = c.v * c.v * TR.curv(c.s);
  const fl = clamp((an - GC * Math.cos(p.a)) / GC, 0, 1) * 46, sq = clamp(-an / GC * 0.04, 0, 0.14), lean = -clamp(c.acc / 2600, -1, 1) * 16;
  const st = csSeat(p.x, p.y, p.a, R, [lean, fl + (o.up || 0)]);
  return { x: st.x, y: st.y, rot: st.rot + (o.rot || 0), air: true, noLean: true, noStretch: true, noBreath: true, sx: 1 + sq * 0.6, sy: 1 - sq };
}

// ------------------------------- Pip -------------------------------------------------------------------------
const P = track('pip', 0, 0, { expr: 'happy', set: { faceX: 0.35, faceLook: true, noFeet: true } });
const PEXIT = STOP + 0.55;                                     // lap bar opens at STOP + 0.15
P.path(PEXIT, t => ride(carP, t, PR));
const DECK = [XSTOP + 190, XSTOP + 760, CS.rail];
AT(P, PEXIT - 0.02, p => p.set({ noFeet: undefined }));
P.at(PEXIT).jumpTo(XSTOP + 330, CS.rail, { h: 140, on: 'deck' });
const PLAND = P.t;
P.wait(0.25).hopTo(XSTOP + 300, { n: 1, h: 14, d: 0.35 }).hopTo(XSTOP + 345, { n: 1, h: 14, d: 0.35 });   // dizzy stagger
const P_DIZZY1 = P.t;
// later: Pip watches Grim, laughs, then hops down to the buried Grim
const STOMP = 33.0, TOPPLE = STOMP + 0.35, BURY = TOPPLE + 0.55;
const GEX = PILEX + 560;                                       // where Grim lands after bursting out of the pile
const PDOWN = BURY + 1.2;
P.at(PDOWN).hopTo(XSTOP + 560, { n: 1, h: 30, d: 0.35 }).jumpTo(DECK[1] + 120, LANE, { h: 70 });
P.hopTo(GEX + 1.3 * PR + 1.1 * GR, { n: 3, h: 30, d: 0.8 }).face(-1);
const PEAT = P.t + 0.15;
const T_END = PEAT + 2.6; window.T_TOTAL = T_END;
P.wait(0.9).jumpTo(GEX + 1.3 * PR + 1.1 * GR, LANE, { h: 90, face: false });
P.at(T_END - 0.95).jumpTo(GEX + 1.3 * PR + 1.1 * GR, LANE, { h: 190, face: false }).wait(1.0);   // final happy jump

// ------------------------------- Grim ------------------------------------------------------------------------
const BF = BOOTH.floor, GDOOR = 2.45, GIN = 2.75;
const G = track('grim', BOOTH.x0 + 95, BF, { expr: 'evil', set: { faceX: 0.3, faceLook: true } });
G.hide();
G.at(GIN).show().face(1);
G.hopTo(430, { n: 4, h: 12, d: 1.05, gain: 0.2 }).wait(0.15).hopTo(640, { n: 3, h: 10, d: 0.7, gain: 0.2 });   // tiptoe
const PEEK = G.t + 0.05;
const LEVER0 = LEVER_T - 0.35;                          // reach + anticipation
const LAUGH0 = P_GIANT + 1.75, SLAP = [LAUGH0 + 0.55, LAUGH0 + 0.95, LAUGH0 + 1.35];
const BUTTON = SLAP[2], TRAP = BUTTON + 0.2;
const SEATG = (() => { const p = TR.at(SG); return csSeat(p.x, p.y, p.a, GR); })();
const DROPD = Math.sqrt(2 * (SEATG.y - BF) / GB), INCAR = TRAP + 0.06 + DROPD, CLAMP = INCAR + 0.18;
G.at(LAUGH0).path(TRAP + 0.06 - LAUGH0, t => ({ x: 640, y: BF, rot: -0.12 * Math.sin(Math.PI * seg(t, LAUGH0, LAUGH0 + 1.1)) }));
G.path(INCAR - G.t, t => { const u = Math.max(0, t - TRAP - 0.06), k = seg(t, TRAP + 0.06, INCAR); return { x: lerp(640, SEATG.x, k), y: Math.min(SEATG.y, BF + 0.5 * GB * u * u), air: k < 1, noLean: true }; });
AT(G, INCAR - 0.02, g => g.set({ noFeet: true }));
G.path(FLING - INCAR, t => t < LAUNCH ? Object.assign(ride(carG, t, GR), { air: true }) : ride(carG, t, GR, { up: t > FLING - 0.12 ? 30 * seg(t, FLING - 0.12, FLING) : 0 }));
// flung out of the car at the giant loop: ballistic flight with a spin, into the pile
G.path(LAND - FLING, t => { const u = t - FLING; return { x: FL.x + FL.vx * u, y: FL.y + FL.vy * u + 0.5 * GB * u * u, air: true, rot: ride(carG, FLING, GR).rot - 9 * u, noLean: true, noStretch: false }; });
const BURST = LAND + 1.15, GOUT = BURST + 0.62;
G.path(BURST - LAND, t => ({ x: PILEX, y: PILE_TOP + 40, rot: 0, noLean: true, hidden: true }));
AT(G, BURST - 0.01, g => g.set({ noFeet: undefined }));
G.at(BURST).path(GOUT - BURST, t => { const a = arc(t, BURST, GOUT, PILEX, PILE_TOP - 60, GEX, LANE, 240); return { x: a.x, y: a.y, air: true, rot: -TAU * E.o(seg(t, BURST, GOUT)), noLean: true }; }, { land: 0.4 });
// shake off (useless), fume, stomp
G.path(0.7, t => ({ x: GEX, y: LANE, rot: 0.25 * Math.sin((t - GOUT) * 30) * (1 - seg(t, GOUT + 0.3, GOUT + 1.0)) }));
G.at(STOMP - 0.35).jumpTo(GEX, LANE, { h: 60, antic: true });
G.path(T_END + 0.3 - G.t, t => ({ x: GEX, y: LANE }));

// ------------------------------- gaze targets (ghost props) ---------------------------------------------------
defineProp('pAhead', { x: 0, y: 0, r: 8, landSfx: null, draw: () => {} });
defineProp('gAhead', { x: 0, y: 0, r: 8, landSfx: null, draw: () => {} });
propPath('pAhead', 0, 999, (k, t) => { const p = TR.at(carP(Math.min(t, STOP)).s + 520); return { x: p.x, y: p.y - 140 }; });
propPath('gAhead', 0, 999, (k, t) => { const p = TR.at(carG(Math.min(t, FLING)).s + 520); return { x: p.x, y: p.y - 140 }; });

// ------------------------------- acting ----------------------------------------------------------------------
const BAR = [[0.75, 0.15], [1.1, 0.05]], UP = [[-0.95, -1.45], [0.95, -1.5]], WAVE = [[-0.95, -1.45], [1.05, -1.2]];
// Pip
AT(P, 0, p => p.look('prop:pAhead').hands(UP, 0.01).vo('yay', { pitch: 1.3 }));
AT(P, 0.7, p => p.hands(WAVE, 0.25).expr('joy'));
AT(P, 1.3, p => p.hands(UP, 0.25).expr('happy'));
AT(P, 2.0, p => p.hands(WAVE, 0.3).expr('excited'));
AT(P, 4.2, p => p.hands(UP, 0.3).expr('happy').vo('hum', { pitch: 1.25 }));
AT(P, LEVER_T + 0.05, p => p.impact(0.2).expr('confused').hands(BAR, 0.25).look([TR.at(TAGS.lift[0] + 800).x, TR.at(TAGS.lift[0] + 800).y]));
AT(P, LEVER_T + 0.9, p => p.look('prop:pAhead').expr('shock').vo('uhoh', { pitch: 1.3 }));
AT(P, P_CREST + 0.05, p => p.expr('scared').vo('gasp', { pitch: 1.3 }));
AT(P, P_DROP + 0.12, p => p.expr('scared').hands(UP, 0.2).vo('scream', { d: 1.3, pitch: 1.35 }));
AT(P, P_TUN, p => p.expr('shock').hands(BAR, 0.2));
AT(P, P_L1, p => p.expr('scared').vo('whoa', { pitch: 1.35 }));
AT(P, P_CAMEL + 0.25, p => p.expr('shock').hands(UP, 0.18).vo('gasp', { pitch: 1.4 }));
AT(P, P_GIANT, p => p.expr('scared').hands(BAR, 0.2).vo('scream', { d: 1.1, pitch: 1.4 }));
AT(P, P_BRAKE + 0.05, p => p.expr('strain').impact(0.25));
AT(P, STOP - 0.6, p => p.expr('confused').set({ dizzy: 1 }).look([XSTOP + 400, 1250]));
AT(P, PEXIT - 0.35, p => p.hands([[-1.1, -0.2], [1.1, -0.2]], 0.2));
AT(P, PLAND, p => p.hands(null, 0.3));
AT(P, P_DIZZY1 + 0.1, p => p.set({ dizzy: undefined }).expr('happy').vo('hum', { pitch: 1.2 }).look([XSTOP + 700, 1250]));
AT(P, LAUNCH - 0.15, p => p.expr('confused').look([XSTOP - 1600, 1250]));          // hears the launcher far away
const PWATCH = G_GIANT - 0.35;
AT(P, PWATCH, p => p.look('grim').expr('shock'));
AT(P, FLING + 0.3, p => p.expr('shock').vo('whoa', { pitch: 1.3 }));
AT(P, LAND + 0.05, p => p.impact(0.15).expr('shock'));
AT(P, LAND + 0.6, p => p.expr('confused').look([PILEX, PILE_TOP - 80]));
AT(P, BURST + 0.05, p => p.expr('shock').look('grim'));
AT(P, GOUT + 0.45, p => p.expr('laugh').vo('laugh', { n: 5, pitch: 1.3 }).hands([[-0.7, 0.35], [0.7, 0.35]], 0.2));
AT(P, STOMP - 0.3, p => p.hands(null, 0.3).expr('happy'));
AT(P, TOPPLE + 0.05, p => p.look([PILEX, PILE_TOP - 200]).expr('shock'));
AT(P, BURY + 0.1, p => p.look('grim').expr('laugh').vo('laugh', { n: 4, pitch: 1.35 }).hands([[-0.7, 0.35], [0.7, 0.35]], 0.2));
AT(P, PDOWN - 0.1, p => p.hands(null, 0.25).expr('happy'));
AT(P, PEAT - 0.25, p => p.hands([[-1.1, 0.3], [1.0, -0.75]], 0.25).look('grim').expr('excited'));
AT(P, PEAT + 0.2, p => p.hands([[-1.1, 0.3], [0.35, -0.2]], 0.3).expr('chew').cue('munch', 0.7, 1.2));
AT(P, PEAT + 0.9, p => p.hands(null, 0.3).expr('joy').vo('giggle', { n: 3, pitch: 1.3 }));
AT(P, T_END - 0.75, p => p.expr('laugh'));
// Grim
AT(G, GIN, g => g.look([520, 760]).expr('evil'));
AT(G, GIN + 0.5, g => g.look([300, 760]));
AT(G, GIN + 1.0, g => g.look([760, 700]).vo('giggle', { n: 2, pitch: 0.9 }));
AT(G, PEEK, g => g.look('pip').expr('evil'));
AT(G, PEEK + 0.3, g => g.hands([[0.25, 0.05], [-0.15, 0.1]], 0.15));
for (let i = 0; i < 3; i++) { AT(G, PEEK + 0.45 + i * 0.2, g => g.hands([[0.05, 0.1], [0.2, 0.0]], 0.1)); AT(G, PEEK + 0.55 + i * 0.2, g => g.hands([[0.25, 0.05], [-0.15, 0.1]], 0.1)); }
AT(G, PEEK + 0.5, g => g.vo('giggle', { n: 3 }));
AT(G, LEVER0 - 0.3, g => g.look(csLeverTip(0)).hands([REST_HANDS[0], [1.45, -1.3]], 0.3));
AT(G, LEVER0, g => g.hands([REST_HANDS[0], [1.35, -1.25]], 0.2).expr('determined'));
AT(G, LEVER_T - 0.06, g => g.hands([[-1.0, -0.3], [2.1, -1.05]], 0.12).vo('strain', { d: 0.25 }));
AT(G, LEVER_T + 0.25, g => g.look([840, BF - 262]).expr('evil'));
AT(G, LEVER_T + 0.55, g => g.expr('laugh').vo('laugh', { n: 3 }).hands(null, 0.3));
AT(G, LAUGH0, g => g.look('pip').expr('laugh').vo('laugh', { n: 6 }).hands([[-0.8, 0.3], [0.8, 0.3]], 0.2));
for (const [i, s] of SLAP.entries()) {
  const tgt = i < 2 ? [1.35, -0.35] : [1.05, -0.42];
  AT(G, s - 0.22, g => g.hands([[-0.8, 0.3], [1.0, -1.1]], 0.12));
  AT(G, s - 0.06, g => g.hands([[-0.8, 0.3], tgt], 0.06));
}
AT(G, BUTTON + 0.1, g => g.expr('shock').look(CONSOLE.button).impact(0.1));
AT(G, TRAP, g => g.expr('scared').look([640, 1300]).hands([[-1.3, -1.3], [1.3, -1.3]], 0.1).vo('scream', { d: 0.5 }));
AT(G, INCAR, g => g.impact(0.4).expr('shock').hands(null, 0.2));
AT(G, CLAMP + 0.1, g => g.expr('angry').hands(BAR, 0.15).vo('grr', { d: 0.5 }));
AT(G, CLAMP + 0.7, g => g.expr('strain').vo('strain', { d: 0.6 }).look([900, 1150]));
AT(G, LAUNCH - 0.5, g => g.look([980, 1150]).expr('scared').vo('uhoh'));
AT(G, LAUNCH, g => g.look('prop:gAhead').expr('shock').vo('scream', { d: 1.4 }));
AT(G, G_CREST, g => g.expr('scared'));
AT(G, G_TUN, g => g.expr('shock').vo('whoa'));
AT(G, G_L1, g => g.expr('scared').vo('scream', { d: 0.8 }));
AT(G, G_CAMEL + 0.2, g => g.expr('shock').hands(UP, 0.15));
AT(G, G_GIANT, g => g.expr('scared').hands(BAR, 0.15));
AT(G, FLING, g => g.expr('shock').hands([[-1.35, -1.2], [1.35, -1.2]], 0.1).vo('scream', { d: 1.2, pitch: 1.1 }));
AT(G, BURST, g => g.expr('angry').hands(null, 0.2).look('pip'));
AT(G, GOUT, g => g.set({ steam: 1 }).vo('grr', { d: 0.6 }));
AT(G, GOUT + 0.75, g => g.expr('sad').look('pip').set({ sweat: 1 }));
AT(G, GOUT + 1.5, g => g.expr('angry').set({ sweat: undefined }).vo('hmph'));
AT(G, STOMP - 0.4, g => g.expr('angry').vo('grr', { d: 0.4 }));
AT(G, STOMP, g => g.impact(0.35));
AT(G, TOPPLE + 0.1, g => g.look([PILEX, PILE_TOP - 300]).expr('shock'));
AT(G, BURY, g => g.impact(0.5).expr('angry').set({ steam: 1 }));
AT(G, PEAT + 0.2, g => g.look('pip').vo('grr', { d: 0.6, pitch: 0.9 }));
AT(G, T_END - 0.5, g => g.expr('angry'));
P.build(); G.build(); linkProps();

// ------------------------------- sound / fx --------------------------------------------------------------------
for (let t = 0.1; t < P_CREST; t += t < LEVER_T ? 0.24 : 0.09) cue(t, 'click', 0.28, 1.3);       // chain clack
cue(GDOOR, 'creak', 0.6); cue(GIN + 0.1, 'cloth', 0.3);
cue(LEVER_T, 'clang', 0.8, 1.2); cue(LEVER_T + 0.02, 'slide_up', 0.6, 1.4); hitStop(LEVER_T, 0.07); camPunch(LEVER_T, 0.08);
cue(LEVER_T + 0.25, 'beep', 0.5, 1.6); cue(LEVER_T + 0.45, 'beep', 0.5, 1.6);
const roll = (f, t0, t1, g = 0.35) => { for (let t = t0; t < t1; t += 0.3) cue(t, 'rumble', g, 1.3); };
roll(carP, P_DROP, P_BRAKE); cue(P_DROP, 'whoosh_big', 0.8, 0.9); cue(P_TUN, 'whoosh', 0.6, 0.8); cue(P_L1, 'whoosh_big', 0.6, 1.1); cue(P_CAMEL + 0.3, 'boing_small', 0.4, 1.3); cue(P_GIANT, 'whoosh_big', 0.7, 1.0);
cue(P_BRAKE, 'scrape', 0.8, 1.3); cue(P_BRAKE + 0.05, 'sizzle', 0.6, 1.2); addShake(P_BRAKE, 8, 0.4);
cue(STOP, 'thud', 0.5, 1.2); cue(STOP + 0.15, 'click', 0.6, 1.0); cue(PLAND, 'thud', 0.3, 1.4);
cue(SLAP[0], 'knock', 0.7, 1.0); cue(SLAP[1], 'knock', 0.7, 1.0); cue(BUTTON, 'click', 1.0, 0.8); cue(BUTTON + 0.05, 'beep', 0.6, 1.2); cue(BUTTON + 0.3, 'beep', 0.6, 1.2);
cue(TRAP, 'creak', 0.7, 1.4); cue(TRAP + 0.05, 'whoosh_down', 0.7, 1.0); cue(INCAR, 'thud', 0.9, 0.9); hitStop(INCAR, 0.06); cue(CLAMP, 'clang', 0.8, 1.4); camPunch(CLAMP, 0.06);
cue(LAUNCH - 0.6, 'beep', 0.7, 1.5); cue(LAUNCH - 0.3, 'beep', 0.7, 1.5); cue(LAUNCH, 'catapult', 1.0, 1.0); cue(LAUNCH + 0.02, 'whoosh_big', 0.9, 0.8); addShake(LAUNCH, 14, 0.4);
roll(carG, LAUNCH + 0.3, FLING, 0.3); cue(G_TUN, 'whoosh', 0.6, 0.9); cue(G_L1, 'whoosh_big', 0.6, 1.1); cue(G_GIANT, 'whoosh_big', 0.7, 1.0);
cue(FLING, 'twang', 0.9, 1.1); cue(FLING + 0.03, 'whoosh_big', 0.8, 0.9); hitStop(FLING, 0.08);
cue(LAND, 'squish', 1.0, 0.8); cue(LAND + 0.02, 'boom', 0.5, 1.6); hitStop(LAND, 0.08); camPunch(LAND, 0.09); addShake(LAND, 16, 0.4);
cue(BURST, 'pop', 1.0, 0.9); cue(BURST + 0.05, 'squish', 0.6, 1.2); cue(GOUT, 'thud', 0.6, 1.0);
cue(GOUT + 0.05, 'cloth', 0.5, 1.4); cue(STOMP, 'thud', 0.9, 0.8); addShake(STOMP, 10, 0.3); cue(TOPPLE, 'creak', 0.5, 1.6); cue(BURY, 'squish', 1.0, 0.7); hitStop(BURY, 0.07); camPunch(BURY, 0.07);
cue(PEAT + 0.85, 'steam', 0.5, 1.2); cue(T_END - 0.45, 'steam', 0.9, 0.9); camPunch(T_END - 0.45, 0.06); addShake(T_END - 0.45, 6, 0.3);
const MUSIC = [
  { t0: 0, t1: 2.5, style: 'happy' }, { t0: 2.6, t1: LEVER_T, style: 'sneaky' }, { t0: LEVER_T + 0.6, t1: P_BRAKE, style: 'frantic' },
  { t0: LAUGH0, t1: TRAP, style: 'sneaky' }, { t0: STOP + 0.3, t1: LAUNCH - 0.8, style: 'sweet' }, { t0: LAUNCH + 0.2, t1: FLING, style: 'chase' },
  { t0: BURST + 0.3, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- camera ---------------------------------------------------------------------------
const followCar = (f, R, z, lead = 0.14, dy = -120) => t => { const c = f(t), p = TR.at(c.s), q = TR.at(c.s + c.v * lead); return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 + dy, z }; };
const fP = followCar(carP, PR, 0.92, 0.14, -280), fG = followCar(carG, GR, 0.88, 0.14, -280);
const SEG = [];
const at0 = (t0, f, cut = true) => SEG.push({ t0, f, cut });
const mix = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k) });
const fix = (x, y, z) => () => ({ x, y, z });
// A: hook — close on Pip, pulling back to show the lift and the huge drop
at0(0, t => mix(followCar(carP, PR, 1.45, 0, -150)(t), followCar(carP, PR, 0.72, 1.5, -260)(t), E.io(seg(t, 0.6, 2.5))));
// B: booth — Grim sneaks in; the camera eases out to show Pip on the lift through the window, then in on the lever
const BOOTHC = { x: 520, y: 820, z: 1.25 }, WINV = { x: 1060, y: 820, z: 0.66 }, LEVC = { x: 700, y: 830, z: 1.45 };
at0(2.6, t => t < PEEK - 0.2 ? mix(BOOTHC, { x: 560, y: 820, z: 1.2 }, seg(t, 2.6, PEEK)) : t < LEVER0 - 0.4 ? mix(BOOTHC, WINV, E.io(seg(t, PEEK - 0.2, PEEK + 0.5))) : mix(WINV, LEVC, E.io(seg(t, LEVER0 - 0.4, LEVER0 + 0.15))));
// C: Pip's ride
at0(6.6, t => { const base = fP(t); if (t < P_CREST + 0.3) return mix(followCar(carP, PR, 1.15, 0.4, -170)(t), base, E.io(seg(t, P_CREST - 0.3, P_CREST + 0.3)));
  const l1 = { x: L1[0], y: L1[1], z: 0.72 }, gl = { x: GL[0], y: GL[1] + 60, z: 0.66 };
  if (t < P_L1 - 0.35) return base;
  if (t < P_CAMEL) return mix(base, l1, E.io(seg(t, P_L1 - 0.35, P_L1 + 0.1)) * (1 - E.io(seg(t, P_CAMEL - 0.4, P_CAMEL))));
  if (t < P_GIANT - 0.3) return base;
  return mix(base, gl, E.io(seg(t, P_GIANT - 0.3, P_GIANT + 0.2))); });
// D: booth — the proud laugh, the wrong button, the trapdoor; follow Grim down into car 2
at0(LAUGH0 - 0.05, t => mix({ x: 640, y: 830, z: 1.35 }, { x: 650, y: 1120, z: 0.95 }, E.io(seg(t, TRAP, INCAR + 0.15))));
// E: Pip's car brakes and stops by the deck; Pip climbs out
at0(INCAR + 1.2, t => mix(followCar(carP, PR, 1.0, 0.25)(Math.min(t, STOP)), { x: XSTOP + 260, y: 1250, z: 1.05 }, E.io(seg(t, STOP - 0.3, STOP + 0.6))));
// F: station — the safety signal turns green, the launcher fires car 2
at0(LAUNCH - 1.0, t => t < LAUNCH + 0.1 ? { x: 820, y: 1180, z: 1.0 } : mix({ x: 820, y: 1180, z: 1.0 }, fG(t), E.io(seg(t, LAUNCH + 0.1, LAUNCH + 0.6))));
at0(LAUNCH + 0.6, t => { const base = fG(t), l1 = { x: L1[0], y: L1[1], z: 0.72 };
  if (t < G_L1 - 0.25 || t > G_CAMEL) return base; return mix(base, l1, E.io(seg(t, G_L1 - 0.25, G_L1 + 0.05)) * (1 - E.io(seg(t, G_CAMEL - 0.3, G_CAMEL)))); }, false);
// G: the giant loop, the fling and the flight into the pile (wide: loop, pile and Pip on the deck)
const WIDEP = { x: (GL[0] - GL[2] * 0.4 + XSTOP + 330) / 2, y: 1080, z: 0.52 };
at0(G_GIANT - 0.2, t => t < FLING ? mix(fG(t), WIDEP, E.io(seg(t, G_GIANT - 0.2, FLING))) : WIDEP, false);
// H: aftermath — pile, Grim and Pip
const TWO = { x: (PILEX + XSTOP + 300) / 2, y: 1270, z: 0.8 }, GCL = { x: GEX + 40, y: 1400, z: 1.25 }, PCL = { x: XSTOP + 330, y: 1290, z: 1.25 };
at0(LAND - 0.15, t => mix(WIDEP, TWO, E.io(seg(t, LAND - 0.15, LAND + 0.5))), false);
at0(GOUT + 0.35, t => mix(GCL, { x: GEX + 40, y: 1400, z: 1.35 }, seg(t, GOUT + 0.35, GOUT + 1.4)));
at0(GOUT + 1.4, t => mix(PCL, { x: XSTOP + 330, y: 1290, z: 1.35 }, seg(t, GOUT + 1.4, STOMP - 0.6)));
at0(STOMP - 0.6, t => mix(TWO, { x: (GEX + XSTOP + 330) / 2, y: 1330, z: 0.95 }, E.io(seg(t, BURY, PDOWN + 0.5))));
at0(PEAT - 1.0, t => mix({ x: GEX + 120, y: 1400, z: 1.2 }, { x: GEX + 120, y: 1410, z: 1.32 }, seg(t, PEAT - 1.0, T_END)));
function camRaw(t) { let i = 0; for (let j = 0; j < SEG.length; j++) if (SEG[j].t0 <= t) i = j; const S = SEG[i], c = S.f(t);
  if (!S.cut && i > 0) { const pv = SEG[i - 1].f(S.t0 - 1e-4), k = E.io(seg(t, S.t0, S.t0 + 0.45)); return Object.assign(mix(pv, c, k), { r: 0 }); }
  return Object.assign({}, c, { r: 0 }); }
const CUTS = SEG.filter((s, i) => i > 0 && s.cut).map(s => s.t0);
const cam = smoothCam(camRaw, CUTS, { end: T_END, maxPx: 90 });

window.QA = { surfaces: [{ name: 'booth', y: BF, x0: BOOTH.x0, x1: BOOTH.x1 }, { name: 'deck', y: CS.rail, x0: DECK[0], x1: DECK[1] }], ignore: [
  { check: 'floating', who: 'pip', t0: 0, t1: PEXIT + 0.2 },                                   // seated in the car, then the hop out of it
  { check: 'hand-jitter', t0: 0, t1: 0.35 }, { check: 'hand-jitter', who: 'grim', t0: GIN - 0.05, t1: GIN + 0.35 },   // first frames / re-shown
  { check: 'hand-jitter', who: 'pip', t0: P_DROP, t1: P_BRAKE }, { check: 'hand-jitter', who: 'grim', t0: LAUNCH, t1: LAND },   // inertia in loops (rig drag, deliberate)
  { check: 'hand-jitter', who: 'grim', t0: SLAP[0] - 0.3, t1: TRAP + 0.15 },                           // fast desk slaps { check: 'floating', who: 'grim', t0: TRAP, t1: GOUT },
  { check: 'prop-floating' }, { check: 'prop-teleport' },
] };

// ------------------------------- drawing ---------------------------------------------------------------------------
function drawRider(id, t, s, f, carCol, bar = 1, pop = 0) {
  const c = f(t), p = TR.at(c.s);
  csCar(p.x, p.y, p.a, { col: carCol, part: 'back' });
  if (s && !s.hidden) drawActor(id, t, s);
  csCar(p.x, p.y, p.a, { col: carCol, part: 'front', bar, pop });
}
function speedLines(f, t, col) {   // streaks along the track behind a fast car
  const c = f(t); if (c.v < 1700) return; const a = clamp((c.v - 1700) / 900);
  for (let i = 0; i < 5; i++) { const s0 = c.s - 200 - i * 70, p = TR.at(s0), q = TR.at(s0 - 260), off = -60 - i * 34;
    const n = [Math.sin(p.a), -Math.cos(p.a)]; withAlpha(a * 0.6, () => line(p.x + n[0] * -off, p.y + n[1] * -off, q.x + n[0] * -off, q.y + n[1] * -off, col, 6)); }
}
function sparks(x, y, t, n, col = '#ffe24a') { const R = rng(Math.floor(t * 30)); for (let i = 0; i < n; i++) { const a = -Math.PI * (0.6 + 0.8 * R()), l = 20 + R() * 40; line(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, col, 4); } }
function drawScene(t) {
  const c = cam(t), p = evalChar('pip', t), g = evalChar('grim', t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  csSky(c, t); csFarLayer(c, t); csMidLayer(c, t);
  applyCam(c, t);
  const vx0 = c.x - W / 2 / c.z - 300, vx1 = c.x + W / 2 / c.z + 300;
  csGround(c, t, vx0, vx1);
  if (vx1 > TUN[0] - 400 && vx0 < TUN[1] + 400) csMountainBack(TUN[0], TUN[1], CS.rail);
  csSupports(TR, vx0, vx1, q => (q.x > TUN[0] - 150 && q.x < TUN[1] + 150) || q.tag === 'station');
  csStation(t, -480, 980);
  csTrack(TR, vx0, vx1);
  if (vx1 > TUN[0] && vx0 < TUN[1]) csTunnelLamps(TUN[0], TUN[1], CS.rail, t);
  csBrakeFins(TR, TAGS.brake[0], SSTOP, t); csBumperStop(XSTOP + 150, CS.rail);
  csSignal(1000, 1240, t > LAUNCH - 0.6 && t < LAUNCH + 2 ? 'green' : t > CLAMP ? 'amber' : 'red', t);
  csLauncher(xOf(SG) - 160, CS.rail, t < LAUNCH ? 0 : 1 - seg(t, LAUNCH + 0.3, LAUNCH + 1.2));
  // booth (above the station roof): Grim stands behind the desk front edge
  const lev = t < LEVER_T - 0.25 ? 0 : t < LEVER_T ? -0.08 * Math.sin(Math.PI * seg(t, LEVER_T - 0.25, LEVER_T)) : E.back(seg(t, LEVER_T, LEVER_T + 0.18));
  csBoothBack(t, { door: seg(t, GDOOR, GDOOR + 0.25) * (1 - seg(t, GIN + 0.6, GIN + 0.9)), trap: t > TRAP ? E.back(seg(t, TRAP, TRAP + 0.2)) * (1 - seg(t, INCAR + 1.0, INCAR + 1.4)) : 0 });
  csChute(640, BF + 34, SEATG.y - 2 * GR - 10);
  csPlatform(DECK[0], DECK[1], DECK[2]);
  // characters and cars
  const gInCar = t >= INCAR - 0.02 && t < FLING, gPop = t >= FLING ? E.o(seg(t, FLING, FLING + 0.15)) : 0;
  const barG = t < CLAMP - 0.12 ? 0 : E.back(seg(t, CLAMP - 0.12, CLAMP));
  const barP = t < STOP + 0.15 ? 1 : 1 - E.io(seg(t, STOP + 0.15, STOP + 0.45));
  // Grim's car (behind Pip's at the end)
  drawRider('grim', t, gInCar ? g : null, carG, ['#ff6a2a', '#c8201a'], barG, gPop);
  if (!gInCar && t < LAND && !g.hidden) drawActor('grim', t, g);
  if (t < PEXIT) drawRider('pip', t, p, carP, ['#3ad1ff', '#1a7ad8'], barP);
  else { const cp = carP(t), q = TR.at(cp.s); csCar(q.x, q.y, q.a, { col: ['#3ad1ff', '#1a7ad8'], part: 'back' }); csCar(q.x, q.y, q.a, { col: ['#3ad1ff', '#1a7ad8'], part: 'front', bar: barP }); }
  csLever(t, lev);
  csConsole(t, { dial: t < LEVER_T ? 0.2 : lerp(0.2, 1, E.back(seg(t, LEVER_T + 0.05, LEVER_T + 0.5))), press: t > BUTTON - 0.02 && t < BUTTON + 0.35 ? 1 : 0, alarm: t > BUTTON && t < INCAR + 1.5 });
  speedLines(carP, t, 'rgba(255,255,255,.9)'); speedLines(carG, t, 'rgba(255,240,200,.9)');
  if (t > LEVER_T && t < P_CREST) { const q = TR.at(carP(t).s); sparks(q.x - 60, q.y + 10, t, 4); }
  if (t > P_BRAKE && t < STOP) { const q = TR.at(carP(t).s), a = 1 - seg(t, P_BRAKE + 0.8, STOP); if (a > 0) sparks(q.x, q.y + 8, t, Math.round(7 * a)); }
  // tunnel: darkness over the cars inside, lamp flashes, portal arches in front
  if (vx1 > TUN[0] && vx0 < TUN[1]) { csDark(TUN[0], TUN[1], CS.rail, 0.45); csTunnelLamps(TUN[0], TUN[1], CS.rail, t); csMountainFront(TUN[0], TUN[1], CS.rail); }
  // cotton candy stand + the enormous pile (in front of the track)
  csCandyStand(PILEX - 520, t);
  const wob = t > LAND ? Math.exp(-(t - LAND) * 3) * 1.0 : 0, wob2 = t > STOMP ? Math.exp(-(t - STOMP) * 4) * 0.8 : 0, wob3 = t > BURST ? Math.exp(-(t - BURST) * 5) * 0.8 : 0;
  csCandyPile(PILEX, t, { wob: wob + wob2 + wob3, dent: t > LAND ? 40 : 0, top: t < TOPPLE ? 1 : 0 });
  csFluffPuffs(PILEX, PILE_TOP - 40, LAND, t, 16, 700); csFluffPuffs(PILEX, PILE_TOP - 60, BURST, t, 10, 500); csFluffPuffs(GEX, LANE - GR, BURY, t, 12, 500);
  // Grim out of the pile (covered in fluff), the toppling top blob
  if (t >= BURST) { drawActor('grim', t, g); csFluffCoat(g, t < BURY ? 1 : 1, 9); }
  if (t >= TOPPLE && t < BURY + 0.01) { const a = arc(t, TOPPLE, BURY, PILEX, LANE - 540, GEX, LANE - GR, 120); csCandyBlob(a.x, a.y, 150, 40); }
  if (t >= BURY) { const k = E.back(seg(t, BURY, BURY + 0.2)); X.save(); X.translate(g.x, g.y - GR); X.scale(k, k);
    csCandyBlob(0, -10, 175, 40); X.restore(); drawEyesPeek(g, t); }
  if (t >= PEXIT) drawActor('pip', t, p);
  // dizzy stars / steam extras
  drawImpactFrames(t);
  for (const e of P.events) if (e.type === 'land') dust(e.x, e.y, e.t, t, 4, 40);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0);
}
function drawEyesPeek(g, t) {   // only Grim's angry eyes (and steam) show through the buried pink ball
  const cx = g.x, cy = g.y - GR - 20, bl = ((t * 0.7) % 2.6) < 0.12;
  for (const s of [-1, 1]) { ell(cx + s * 34, cy, 24, bl ? 3 : 26, '#ffffff', 5); if (!bl) circ(cx + s * 34 - 6, cy + 4, 11, '#1a0a10', 0); line(cx + s * 14, cy - 30, cx + s * 58, cy - 44, OL, 9); }
  for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i / 3) % 1; puff(cx + (i - 1) * 50, cy - 160 - k * 120, 22 + k * 22, 0.9 * (1 - k)); }
  const bk = seg(t, T_END - 0.45, T_END); if (bk > 0) for (let i = 0; i < 5; i++) puff(cx + (i - 2) * 45 * (1 + bk), cy - 170 - bk * 260 - (i % 2) * 40, 40 + bk * 50, 1 - bk * 0.5);   // final steam blast
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ T_END: +T_END.toFixed(2), crest: +P_CREST.toFixed(2), drop: +P_DROP.toFixed(2), tun: +P_TUN.toFixed(2), l1: +P_L1.toFixed(2), camel: +P_CAMEL.toFixed(2), giant: +P_GIANT.toFixed(2), brake: +P_BRAKE.toFixed(2), STOP: +STOP.toFixed(2),
  laugh: +LAUGH0.toFixed(2), trap: +TRAP.toFixed(2), incar: +INCAR.toFixed(2), gCrest: +G_CREST.toFixed(2), gL1: +G_L1.toFixed(2), gGiant: +G_GIANT.toFixed(2), FLING: +FLING.toFixed(2), LAND: +LAND.toFixed(2), PILEX: Math.round(PILEX), XSTOP: Math.round(XSTOP), GSTOP: +GSTOP.toFixed(2), BURST: +BURST.toFixed(2), Pend: +P.t.toFixed(2), Gend: +G.t.toFixed(2) }));
window.ready = true;
