'use strict';
// ===========================================================================
//  Episode 12 — HEAT WAVE. A scorching day: the thermometer pops, Pip switches on his little fan.
//  Grim, roasting on his towel, tiptoes over and steals it (the fan head swings over his head in 3D).
//  Pip's paper fan is no match. Grim adds an ice block from the chest freezer → a cold breeze, then
//  greedily cranks the remote to MAX → blizzard → he freezes solid, still pressing the button.
//  Pip turns the fan down and uses frozen Grim as his air cooler. The ice cracks, Grim sneezes himself
//  backwards into the open freezer and the lid slams shut.
//  Look: 2D characters on a 2.5D set (window city + foreground on parallax planes, perspective floor);
//  the fan head is the one selective-3D element (projected yaw).
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true;
const ACT_SET_SCALE = true;                       // set({ sx, sy }) holds after a move (melting)
const T_END = 38.0; window.T_TOTAL = T_END;
const LANE = HW.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const PR = SPEC.pip.R, GR = SPEC.grim.R;
let NOW = 0;                                       // time of the frame being drawn (for hold-drawn props)

// ------------------------------- places / beats --------------------------------
const PIPX = 590, FAN0 = 740, SEAT = 1880, FRZX = 2460, PIPEND = 2150, PFX = 470;
const CLICK = 1.35, GRAB = 6.5, SWING0 = 6.85, SWING1 = 7.25, PLACE = 8.5;
const LID0 = 13.65, ICEGRAB = 14.6, ICEUP = 14.95, ICEPLACE = 17.3;
const REMOTE_ON = 19.1, PRESS = [19.6, 20.0, 20.4], FRANTIC = [21.65, 21.85, 22.05], FREEZE = 23.0;
const DIAL = 25.4, CRACK0 = 29.3, BREAK = 31.0, SNEEZE = 33.55, INBOX = 34.45, LIDSLAM = 34.6;

// ------------------------------- Grim -------------------------------------------
const remoteHold = hp => { const [x, y] = hp[1]; hwRemote(x + 4, y - 18, -0.25, 0.9, NOW > PRESS[0] - 0.05 && NOW < FREEZE ? 0.6 : 0); };
const G = track('grim', SEAT, LANE, { expr: 'angry', set: { faceX: -0.3, sweat: 1, steam: 0.6 } }).face(-1).look([FAN0, LANE - 260]);
for (let t = 1.0; t < 3.5; t += 0.32) G.at(t).hands([[-0.72, -0.62], [1.12, 0.32]], 0.15).hands([[-0.95, -0.22], [1.12, 0.32]], 0.15, 0.16);   // fans himself
G.at(3.6).hands(null, 0.25).expr('evil').look('pip').vo('giggle', { dt: 0.25 });
G.at(4.1).hands([[-0.95, -0.42], [-0.55, -0.62]], 0.25).walkTo(FAN0 + 115, { sfx: 'tiptoe', gain: 0.25 });
G.at(GRAB - 0.22).hands([[-1.38, -0.3], [-1.2, -0.55]], 0.2).set({ steam: undefined });
G.at(GRAB).cue('pop', 0.5, 0.8).impact(0.06);
G.at(GRAB + 0.05).expr('excited').hands([[-1.25, -0.75], [-1.08, -1.0]], 0.25).vo('giggle', { dt: 0.1, pitch: 1.05 });
G.at(SWING0).hands([[-0.3, -1.6], [0.3, -1.6]], 0.2).cue('whoosh', 0.4, 1.2);
G.at(SWING0 + 0.2).face(1).hands([[1.08, -1.0], [1.25, -0.75]], 0.2);
G.at(SWING1 + 0.05).walkTo(1290, { gain: 0.35 });
G.at(PLACE - 0.25).hands([[1.2, -0.55], [1.38, -0.3]], 0.25);
G.at(PLACE).cue('thud', 0.4, 1.3).impact(0.08).wait(0.05).hands(null, 0.25);
G.at(8.7).hopTo(SEAT, { n: 3 }).face(-1).look([1406, LANE - 262]);
G.expr('joy').set({ sweat: undefined, steam: undefined }).wait(0.25).vo('hum', { pitch: 0.85 });
G.at(11.9).expr('laugh').look('pip').vo('laugh', { n: 4 }).at(12.6).expr('joy');
G.at(12.85).expr('evil').look([FRZX, LANE - 200]).hopTo(2210, { n: 2 }).face(1).look([FRZX, LANE - 240]);
G.at(LID0 - 0.12).hands([[0.9, -0.3], [1.3, -0.55]], 0.15).cue('creak', 0.5, 1.2, 0.1);
G.at(14.0).hands(null, 0.2).expr('excited');
G.at(14.25).set({ rot: 0.22 }).hands([[0.95, 0.55], [1.35, 0.45]], 0.22).expr('strain', 0.25).vo('strain', { d: 0.45, dt: 0.25 });
G.at(ICEUP).set({ rot: undefined }).hands([[-0.55, -1.35], [0.55, -1.35]], 0.35).cue('scrape', 0.4, 1.4);
G.at(15.4).face(-1).look([1600, LANE - 120]).walkTo(1675, { d: 1.55, gain: 0.5, sfx: 'stomp' });
G.at(ICEPLACE - 0.3).hands([[-1.35, 0.5], [-0.95, 0.5]], 0.3).expr('happy', 0.3);
G.at(ICEPLACE).impact(0.12).cue('thud', 0.8).cue('crunch', 0.4, 0.8).wait(0.05).hands(null, 0.2);
G.at(17.5).hopTo(SEAT, { n: 2 }).face(-1).look([1406, LANE - 262]);
G.at(18.05).expr('joy').wait(0.25).vo('hum', { pitch: 0.8 });
G.at(18.9).hands([[-1.12, 0.32], [1.35, 0.55]], 0.2).set({ hold: remoteHold }, REMOTE_ON).at(REMOTE_ON + 0.05).hands([[-1.12, 0.32], [-0.95, -0.2]], 0.3).expr('evil');
for (const [i, tp] of PRESS.entries()) { G.at(tp - 0.07).hands([[-1.12, 0.32], [-1.05, -0.3]], 0.06).hands([[-1.12, 0.32], [-0.95, -0.2]], 0.1, 0.09).cue('click', 0.8, 1 + i * 0.1, 0.02); if (i) G.expr(i === 1 ? 'excited' : 'laugh', 0.07); if (i === 2) G.vo('giggle', { dt: 0.17 }); }
G.at(20.9).expr('shock').vo('gasp').at(21.25).expr('scared');
for (const tp of FRANTIC) G.at(tp - 0.06).hands([[-1.12, 0.32], [-1.1, -0.34]], 0.05).hands([[-1.12, 0.32], [-0.95, -0.2]], 0.08, 0.08).cue('click', 0.6, 0.9, 0.02);
for (let t = 21.3; t < FREEZE - 0.1; t += 0.09) G.set({ rot: (Math.round(t / 0.09) % 2 ? 1 : -1) * 0.05 }, t);
G.at(22.3).cue('chatter', 0.6);
G.at(FREEZE).set({ rot: undefined }).hide();
G.at(BREAK).show().set({ hold: undefined }).impact(0.45).expr('scared').hands([[-1.15, -0.55], [1.15, -0.55]], 0.12).vo('gasp', { pitch: 0.9 });
G.at(BREAK + 0.5).hands([[-0.6, 0.1], [0.6, 0.1]], 0.3);
for (let t = BREAK + 0.2; t < 32.6; t += 0.09) G.set({ rot: (Math.round(t / 0.09) % 2 ? 1 : -1) * 0.045 }, t);
cue(31.4, 'chatter', 0.6, 0.95);
G.at(32.6).set({ rot: -0.1 }).expr('strain').vo('achoo', { pitch: 0.9 }).at(33.1).set({ rot: -0.2 });
G.at(SNEEZE).expr('shock').set({ rot: undefined }).impact(-0.2).path(INBOX - SNEEZE, t => {
  const a = arc(t, SNEEZE, INBOX, SEAT, LANE, FRZX, LANE - 60, 470); return { x: a.x, y: a.y, air: t < INBOX, rot: -TAU * E.o(a.k), noStretch: true };
});
G.at(INBOX + 0.08).hide();
G.build();

// ------------------------------- Pip --------------------------------------------
const paperHold = hp => { const [x, y] = hp[0]; hwPaperFan(x - 4, y - 30, -0.35 + Math.sin(NOW * 31) * 0.45, 0.8); };
const melt = (a, b, d) => t => { const k = E.o(seg(t, P.t0m, P.t0m + d)); return { x: P.mx, y: LANE, sx: lerp(a[0], b[0], k), sy: lerp(a[1], b[1], k) }; };
const P = track('pip', PIPX, LANE, { expr: 'sad', set: { faceX: 0.3, sweat: 1 } }).look([FAN0, LANE - 262]);
const meltTo = (from, to, d) => { P.t0m = P.t; P.mx = P.x; P.path(d, melt(from, to, d)); P.set({ sx: to[0], sy: to[1] }); return P; };
meltTo([1, 1], [1.14, 0.8], 1.15);
P.hands(P.handPose(1, 1.1, 0.75), 0.15).at(CLICK).cue('click', 0.9).cue('button', 0.4, 1.2).hands(null, 0.3, 0.1);
P.at(1.42).expr('joy').set({ sweat: undefined }); meltTo([1.14, 0.8], [1, 1], 0.45); P.set({ sx: undefined, sy: undefined });
P.at(2.05).vo('hum');
P.at(7.0).expr('confused').look([FAN0 + 60, LANE - 300]).at(7.35).expr('shock').look('grim').set({ sweat: 1 }).vo('gasp');
P.at(7.6).expr('angry', 0.45).vo('grr', { pitch: 1.2, dt: 0.45 }); meltTo([1, 1], [1.1, 0.86], 1.0);
P.at(9.1).face(-1).look([PFX, LANE - 10]).hands(P.handPose(0, 1.3, 0.8), 0.2);
P.at(9.35).set({ hold: paperHold }).cue('paper_rustle', 0.6).face(1).look('grim').hands([[-0.8, -0.3], [1.12, 0.32]], 0.2);
P.at(9.6).expr('strain', 0.7).vo('strain', { d: 1.0, dt: 0.8 });
for (let t = 9.6; t < 11.4; t += 0.2) P.at(t).hands([[-0.78, -0.12], [1.12, 0.32]], 0.09).hands([[-0.7, -0.45], [1.12, 0.32]], 0.09, 0.1).cue('book_flutter', 0.25, 1.3 + 0.1 * Math.sin(t * 7));
P.at(11.5).hands(null, 0.3).set({ hold: undefined }).cue('paper_rustle', 0.4, 0.8).expr('sad');
meltTo([1.1, 0.86], [1.2, 0.74], 0.35); P.wait(0.05).vo('aww', { pitch: 1.2 });
P.at(12.3).expr('angry').look('grim');
P.at(18.25).expr('angry').set({ steam: 1 }).vo('grr', { pitch: 1.25, dt: 0.1 });
P.at(19.5).set({ steam: undefined }).expr('bored');
P.at(21.4).expr('confused').look('grim');
P.at(FREEZE + 0.12).expr('shock').at(23.6).expr('tongue').vo('giggle');
P.at(23.95); meltTo([1.2, 0.74], [1, 1], 0.3); P.set({ sx: undefined, sy: undefined });
P.at(24.3).expr('happy').hopTo(1281, { n: 4 }).face(1).look([1362, LANE - 16]);
P.at(DIAL - 0.2).hands(P.handPose(1, 0.85, 0.83), 0.15).at(DIAL).cue('knob', 0.8).cue('click', 0.5, 0.9).hands(null, 0.25, 0.1);
P.at(25.7).expr('excited').look([SEAT, LANE - 140]);
P.at(25.95).jumpTo(PIPEND, LANE, { h: 430, big: true }).face(-1).look([1406, LANE - 262]);
P.wait(0.15).expr('joy').set({ sweat: undefined }).wait(0.3).vo('hum', { pitch: 1.05 });
P.at(BREAK + 0.05).expr('shock').look('grim');
P.at(32.0).expr('confused');
P.at(SNEEZE + 0.05).expr('shock').look([FRZX - 120, LANE - 700]).at(INBOX - 0.05).look([FRZX, LANE - 150]);
P.at(34.9).expr('laugh').vo('laugh', { n: 5 }).set({ rot: 0.12 }).set({ rot: undefined }, 36.2);
P.at(36.4).expr('joy').look([1406, LANE - 262]).wait(0.2).vo('hum', { pitch: 1.1 });
P.build(); linkProps();

// ------------------------------- fan state --------------------------------------
const handAvg = t => { const s = evalChar('grim', t), a = handWorld('grim', t, 0, s), b = handWorld('grim', t, 1, s); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
const GRIP = 130;
let FAN1 = null; const fan1 = () => FAN1 ?? (FAN1 = handAvg(PLACE)[0]);
function fanSpeed(t) {
  if (t < CLICK) return 0;
  let v = E.o(seg(t, CLICK, CLICK + 0.4));
  for (const [tp, to] of [[PRESS[0], 1.5], [PRESS[1], 2.2], [PRESS[2], 3.2]]) if (t >= tp) v = lerp(v, to, E.o(seg(t, tp, tp + 0.3)));
  if (t >= DIAL) v = lerp(v, 0.8, E.o(seg(t, DIAL, DIAL + 0.6)));
  return v;
}
const SPIN = (() => { const dt = 1 / 240, n = Math.ceil((T_END + 1) / dt), a = new Float32Array(n); for (let i = 1; i < n; i++) a[i] = a[i - 1] + fanSpeed(i * dt) * 16 * dt; return t => a[clamp(Math.floor(t / dt), 0, n - 1)]; })();
function fanState(t) {
  const sp = fanSpeed(t), spin = SPIN(t);
  if (t < GRAB) return { x: FAN0, y: LANE, phi: -0.9, sp, spin };
  if (t < PLACE) {
    const [hx, hy] = handAvg(t), up = E.sm(seg(t, GRAB, GRAB + 0.25)), down = E.sm(seg(t, PLACE - 0.25, PLACE));
    const x = lerp(FAN0, hx, up), y = lerp(lerp(LANE, hy + GRIP, up), LANE, down);
    return { x, y, phi: lerp(-0.9, 0.9, E.io(seg(t, SWING0, SWING1))), sp, spin, carried: true };
  }
  const osc = t > DIAL ? 0.16 * Math.sin((t - DIAL) * 1.3) * seg(t, DIAL, DIAL + 1) : 0;
  const tilt = sp > 2 ? Math.sin(t * 47) * 0.025 * (sp - 2) : 0;
  return { x: fan1(), y: LANE, phi: 0.9 + osc, sp, spin, tilt };
}
function fanFrost(t) { return t < ICEPLACE ? 0 : 0.25 * seg(t, ICEPLACE, ICEPLACE + 2) + 0.75 * seg(t, PRESS[2], FREEZE) - 0.5 * seg(t, DIAL, DIAL + 6); }
function drawFan(t) { const f = fanState(t); hwFan(f.x, f.y, { phi: f.phi, spin: f.spin, speed: f.sp, tilt: f.tilt, frost: fanFrost(t) }); }

// ------------------------------- ice block --------------------------------------
const ICE_W = 150, ICE_H = 170;
let ICEX = null; const icex = () => ICEX ?? (ICEX = handAvg(ICEPLACE)[0]);
function iceState(t) {
  if (t < ICEGRAB) return null;
  if (t < ICEPLACE) {
    const [hx, hy] = handAvg(t), off = lerp(lerp(30, -10, E.sm(seg(t, ICEUP, ICEUP + 0.35))), 30, E.sm(seg(t, ICEPLACE - 0.3, ICEPLACE)));
    return { x: hx, y: lerp(hy + off + ICE_H * 0.0, LANE, E.sm(seg(t, ICEPLACE - 0.2, ICEPLACE))), held: true };
  }
  return { x: icex(), y: LANE, melt: seg(t, DIAL, T_END) * 0.6, puddle: seg(t, ICEPLACE, T_END) };
}
// ------------------------------- Grim's frost / frozen snapshot -------------------
function grimFrost(t) { if (t < ICEPLACE) return 0; if (t < PRESS[2]) return 0.12 * seg(t, ICEPLACE + 0.5, ICEPLACE + 2); if (t < BREAK) return lerp(0.12, 1, E.i2(seg(t, PRESS[2] + 0.3, FREEZE))); return lerp(1, 0.35, seg(t, BREAK, SNEEZE)); }
let FZ = null; const frozenState = () => FZ ?? (FZ = evalChar('grim', FREEZE - 1 / 60));
const SHELL = [270, 262];
const lidK = t => t < LID0 ? 0 : t < LIDSLAM ? E.back(seg(t, LID0, LID0 + 0.3)) : 1 - E.i2(seg(t, LIDSLAM, LIDSLAM + 0.12));
const frzShake = t => t < LIDSLAM + 0.1 ? 0 : (seg(t, LIDSLAM + 0.1, LIDSLAM + 0.3) * (1 - seg(t, 35.4, 37.4))) * (4 + 6 * Math.max(0, Math.sin((t - LIDSLAM) * 9)));

// ------------------------------- camera -----------------------------------------
const FANHEAD = t => { const f = fanState(t); return [f.x, f.y - FAN.headH, 90]; };
const SHOT = shots([
  { t: 0, x: HW.thermo[0] - 30, y: HW.thermo[1] + 120, z: 2.3, push: 0.12 },
  { t: 0.9, on: ['pip'], pts: () => [[FAN0, LANE - 262, 90]], size: 'close', at: [0.5, 0.58] },                                  // cut: melting Pip
  { t: 2.4, on: ['grim'], size: 'medium', ease: 1.5, curve: 'io' },
  { t: 3.7, on: ['grim', 'pip'], pts: () => [[FAN0, LANE - 262, 90]], size: 'wide', ease: 0.8 },
  { t: 4.4, on: ['grim'], size: 'medium', follow: 0.4, lead: 0.3, ease: 0.9 },
  { t: 6.1, on: ['grim', 'pip'], pts: () => [[FAN0, LANE - 262, 90]], size: 'medium', ease: 0.6 },
  { t: 7.3, on: ['grim'], pts: t => [FANHEAD(t)], size: 'medium', follow: 0.3, lead: 0.3, ease: 0.7 },
  { t: 8.7, on: ['grim'], pts: () => [[1406, LANE - 262, 90]], size: 'wide', follow: 0.3, ease: 0.7 },
  { t: 9.65, on: ['pip'], pts: () => [[PFX, LANE - 20, 60]], size: 'close', at: [0.5, 0.6] },                                     // cut: paper fan
  { t: 11.85, on: ['grim'], pts: () => [[1406, LANE - 262, 90]], size: 'medium', at: [0.5, 0.6] },                               // cut: Grim laughs
  { t: 12.85, on: ['grim'], pts: () => [[FRZX, LANE - 160, 170]], size: 'medium', follow: 0.3, ease: 0.8 },
  { t: 15.3, on: ['grim'], pts: t => { const s = iceState(t); return s ? [[s.x, s.y - ICE_H, 90]] : []; }, size: 'medium', follow: 0.3, lead: 0.3, ease: 0.7 },
  { t: 17.6, on: ['grim'], pts: () => [[1406, LANE - 262, 90], [SEAT, LANE - 100, 100]], size: 'wide', ease: 0.7 },
  { t: 18.2, on: ['pip'], size: 'close', at: [0.5, 0.6] },                                                                         // cut: Pip fumes
  { t: 18.85, on: ['grim'], size: 'close', at: [0.5, 0.6] },                                                                       // cut: the remote
  { t: 20.55, on: ['grim'], pts: () => [[1406, LANE - 262, 90], [icex(), LANE - 170, 80]], size: 'medium', ease: 0.8 },
  { t: 22.2, on: ['grim'], size: 'close', ease: 0.75, at: [0.5, 0.6] },
  { t: 23.45, on: ['pip'], size: 'close', at: [0.5, 0.6] },                                                                        // cut: Pip giggles
  { t: 24.2, on: ['pip'], pts: () => [[1406, LANE - 262, 90]], size: 'medium', follow: 0.3, lead: 0.3, ease: 1.0 },
  { t: 25.85, on: ['pip'], pts: () => [[icex(), LANE - 100, 80], [SEAT, LANE - 140, 140]], size: 'wide', follow: 0.25, ease: 0.6 },
  { t: 27.3, on: ['pip'], pts: () => [[SEAT, LANE - 140, 140], [1406, LANE - 262, 80]], size: 0.27, ease: 0.8, push: 0.04 },
  { t: 29.2, pts: () => [[SEAT, LANE - 140, 150], [PIPEND, LANE - 90, 90]], size: 0.2, ease: 0.9 },
  { t: BREAK, on: ['grim', 'pip'], size: 'medium', at: [0.5, 0.58] },                                                             // cut: burst
  { t: 33.3, on: ['pip'], pts: t => [[FRZX, LANE - 380, 160], [SEAT, LANE - 200, 100]], size: 'wide', ease: 0.45 },
  { t: 34.8, on: ['pip'], pts: () => [[FRZX, LANE - 170, 170]], size: 'medium', ease: 0.7, push: 0.05 },
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;

// ------------------------------- impacts / sound / music --------------------------
cue(0.15, 'sizzle', 0.4); cue(0.55, 'slide_up', 0.5, 1.4); cue(0.78, 'pop', 0.9, 0.8); cue(0.8, 'boing_small', 0.6, 1.4);
addShake(0.78, 10, 0.3);
for (let t = CLICK + 0.05; t < T_END - 0.5; t += 0.9) { const s = fanSpeed(t + 0.45); if (s > 0.05) cue(t, 'fan_whir', 0.16 + 0.1 * Math.min(1.5, s), 0.85 + 0.22 * s); }
cue(PRESS[2] + 0.1, 'wind', 0.7); cue(21.6, 'wind', 0.75, 1.1); cue(LID0, 'creak', 0.5, 1.3); cue(LID0 + 0.25, 'steam', 0.35, 1.4);
cue(ICEPLACE + 0.2, 'glitter', 0.3); cue(22.6, 'freeze', 0.9); hitStop(FREEZE, 0.12); impactFrame(FREEZE, SEAT, LANE - 130, { r: 260, col: '#d8f4ff' }); camPunch(FREEZE, 0.09); addShake(FREEZE, 12, 0.3);
cue(FREEZE, 'ting', 0.8, 0.9);
for (const [i, tc] of [CRACK0 + 0.1, 30.15, 30.65].entries()) { cue(tc, 'crunch', 0.6 + 0.15 * i, 1.3); cue(tc, 'tink', 0.4, 1.1 + 0.1 * i); addShake(tc, 3 + 2 * i, 0.2); }
cue(BREAK, 'shatter', 1.0); addShake(BREAK, 18, 0.4); hitStop(BREAK, 0.07); camPunch(BREAK, 0.06);
addShake(SNEEZE, 16, 0.35, Math.PI); cue(SNEEZE + 0.05, 'whoosh_big', 0.7, 0.9); cue(INBOX, 'thud', 0.8, 0.8);
cue(LIDSLAM + 0.1, 'door_slam', 1.0); addShake(LIDSLAM + 0.1, 16, 0.4, Math.PI / 2); camPunch(LIDSLAM + 0.1, 0.05);
cue(35.1, 'aww', 0.6, 0.75); cue(35.3, 'rattle', 0.5); cue(36.0, 'rattle', 0.35, 1.1);
const MUSIC = [
  { t0: 0, t1: 0.9, style: 'tension' }, { t0: 1.45, t1: 3.9, style: 'lounge' }, { t0: 3.9, t1: 8.6, style: 'sneaky' },
  { t0: 9.6, t1: 11.5, style: 'frantic' }, { t0: 11.5, t1: 12.8, style: 'sad' }, { t0: 12.8, t1: 18.0, style: 'sneaky' },
  { t0: 18.05, t1: 19.5, style: 'lounge' }, { t0: 19.5, t1: FREEZE, style: 'build' }, { t0: 23.5, t1: BREAK - 0.2, style: 'happy' },
  { t0: BREAK, t1: LIDSLAM, style: 'tension' }, { t0: 34.9, t1: T_END - 0.2, style: 'happy' },
];
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [], ignore: [
  { check: 'frozen', who: 'pip', t0: 1.8, t1: 7.0 }, { check: 'frozen', who: 'pip', t0: 12.0, t1: 24.3 }, { check: 'frozen', who: 'pip', t0: 27.0, t1: T_END },
  { check: 'frozen', who: 'grim', t0: 9.0, t1: 12.9 }, { check: 'frozen', who: 'grim', t0: 17.9, t1: BREAK },
  { check: 'offscreen', who: 'grim', t0: 0, t1: 2.4 }, { check: 'offscreen', who: 'pip', t0: 0, t1: 0.9 }, { check: 'floating', who: 'grim', t0: INBOX - 0.05, t1: INBOX + 0.1 },
] };

// ------------------------------- render ------------------------------------------
function heatAt(t) { return 1 - 0.5 * seg(t, ICEPLACE, ICEPLACE + 1.5) - 0.5 * seg(t, PRESS[2], FREEZE); }
function coldAt(t) { return seg(t, PRESS[2], FREEZE) * (1 - 0.6 * seg(t, DIAL, DIAL + 3)); }
function drawScene(t) {
  NOW = t; const c = cam(t), heat = heatAt(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); X.fillStyle = '#f6b08a'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  hwBack(t, c, heat);
  const lvl = t < 0.78 ? lerp(0.55, 1.05, E.i2(seg(t, 0, 0.78))) : 0.97 - 0.5 * seg(t, PRESS[2], FREEZE);
  hwThermo(t, lvl, t >= 0.78 ? seg(t, 0.78, 1.5) : 0);
  hwFloor(c);
  hwBeams(t, heat);
  hwRug(PIPX, 300, '#ff6a8a', '#ffffff', c); hwRug(SEAT, 340, '#ffd23a', '#ff6a5a', c);
  hwFreezer(FRZX, LANE, lidK(t), t, 'back', frzShake(t));
  const p = evalChar('pip', t), g = evalChar('grim', t);
  softShadow(p.x, LANE + 4, 110, 1, LANE - p.y);
  if (!g.hidden) softShadow(g.x, LANE + 4, 105, 1, LANE - g.y);
  if (t >= FREEZE && t < BREAK) softShadow(SEAT, LANE + 4, 150, 1, 0);
  // floor paper fan once dropped
  if (t < 9.35) hwPaperFan(PFX, LANE - 8, -1.45, 0.8); else if (t >= 11.5) hwPaperFan(PIPX - 115, LANE - 8, -1.5, 0.8);
  if (t >= BREAK) hwRemote(SEAT - 120, LANE - 10, 1.4, 0.9);
  // ice block standing / held
  const ice = iceState(t);
  if (ice) hwIce(ice.x, ice.y, ICE_W, ICE_H, t, { melt: ice.melt, puddle: ice.puddle });
  // fan (behind the characters; carried: Grim's hands overlap the pole)
  drawFan(t);
  // characters
  if (t >= FREEZE && t < BREAK) {
    const fz = Object.assign({}, frozenState()); fz.snowCap = 1; drawChar('grim', FREEZE, fz);
    withAlpha(0.35, () => circ(fz.x, fz.y - fz.R, fz.R + 2, '#bfe8ff', 0));
    const form = E.o(seg(t, FREEZE, FREEZE + 0.15));
    hwIceShell(SEAT, LANE, SHELL[0], SHELL[1] * form, seg(t, CRACK0, BREAK), 1);
  } else if (!g.hidden) {
    const gs = Object.assign({}, g), fr = grimFrost(t); if (fr > 0.05) gs.snowCap = fr;
    drawActor('grim', t, gs);
    if (fr > 0.05) withAlpha(fr * 0.4, () => circ(gs.x, gs.y - gs.R, gs.R * 0.98, '#bfe8ff', 0));
    if (t > FREEZE - 0.3 && t < FREEZE) hwIceShell(SEAT, LANE, SHELL[0], SHELL[1] * E.i2(seg(t, FREEZE - 0.3, FREEZE)), 0, seg(t, FREEZE - 0.3, FREEZE));
  }
  drawActor('pip', t, p);
  hwFreezer(FRZX, LANE, lidK(t), t, 'front', frzShake(t));
  // air: warm streaks, then icy streaks + snow
  const f = fanState(t), dir = Math.sign(Math.sin(f.phi)) || 1, hx = f.x + dir * 80, hy = f.y - FAN.headH;
  if (Math.abs(Math.sin(f.phi)) > 0.4) {
    const icy = t >= ICEPLACE, col = icy ? '200,240,255' : '255,255,255';
    hwWind(hx, hy, dir, t, f.sp, t < GRAB ? 300 : 620, col, 0.9);
    if (icy && ice) hwSnow(ice.x + 70, LANE - ICE_H * (1 - 0.25 * (ice.melt || 0)) + 10, 1, t, f.sp, t < DIAL ? 520 : 800, t < DIAL ? 150 : 120, t < DIAL ? 1 : 0.7);
  }
  // FX
  for (const tr of [P, G]) for (const e of tr.events) if (e.type === 'land' && Math.abs(t - e.t) < 0.8) dust(e.x, LANE, e.t, t, 5, 46);
  dust(icex(), LANE, ICEPLACE, t, 6, 50, '#eaf8ff');
  if (t >= FREEZE - 0.05 && t < FREEZE + 0.8) sparkles(SEAT, LANE - 140, FREEZE - 0.05, t, 9, 200, 0.8, '#e8f8ff');
  hwShards(SEAT, LANE - 140, BREAK, t, 16);
  if (t >= BREAK && t < BREAK + 0.5) impactRing(SEAT, LANE - 130, BREAK, t, 260, '#e8f8ff');
  if (t >= SNEEZE && t < SNEEZE + 0.7) { const k = seg(t, SNEEZE, SNEEZE + 0.7); withAlpha(1 - k, () => { for (let i = 0; i < 5; i++) puff(SEAT - 140 - k * 260 - i * 40, LANE - 120 + (i - 2) * 26, 30 + k * 30, 1, '#ffffff'); }); }
  if (t >= LIDSLAM + 0.1 && t < LIDSLAM + 1.2) { const k = seg(t, LIDSLAM + 0.1, LIDSLAM + 1.2); withAlpha(1 - k, () => { for (let i = 0; i < 6; i++) puff(FRZX - 160 + i * 64, LANE - 250 - k * 50, 26 + k * 34, 1, '#eaf8ff'); }); }
  if (t >= INBOX && t < LIDSLAM + 0.1) sparkles(FRZX, LANE - 240, INBOX, t, 6, 140, 0.5, '#ffffff');
  drawImpactFrames(t);
  hwFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  hwGrade(heat * 0.9, coldAt(t)); grade(t, 0); vignette(0.18);
  if (t < 0.1) flash(0.5 * (1 - t / 0.1));
  if (t >= FREEZE && t < FREEZE + 0.12) flash(0.35 * (1 - (t - FREEZE) / 0.12), '220,245,255');
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
console.log(JSON.stringify({ FAN1: Math.round(fan1()), ICEX: Math.round(icex()), Gend: +G.t.toFixed(2), Pend: +P.t.toFixed(2), Gwalk: G.events.filter(e => e.type === 'land').map(e => +e.t.toFixed(2)), Pland: P.events.filter(e => e.type === 'land').map(e => +e.t.toFixed(2)) }));
window.ready = true;
