'use strict';
// Engine test 3 (snow): snowball hit → knockback with tumble, bounces and dizzy; payback hit on the thrower.
RIG.aura = true; RIG.breath = true;
const T_END = 8.0; window.T_TOTAL = T_END;
const LANE = WIN.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const SR = 32, FLY = 0.5;
defineProp('sb1', { x: 1560, y: LANE, r: SR, draw: (x, y, rot) => snowBall(x, y, SR, rot), landSfx: null });
defineProp('sb2', { x: 1080, y: LANE, r: SR, draw: (x, y, rot) => snowBall(x, y, SR, rot), landSfx: null });

const P = track('pip', 1150, LANE, { expr: 'happy', set: { faceX: 0.3 } }).look('grim');
const G = track('grim', 1700, LANE, { expr: 'evil', set: { faceX: -0.3 } }).look('pip');
G.wait(0.5).grab('sb1').wait(0.3).throw('sb1', [P.x + 10, LANE - 95], { d: FLY, h: 60, bounces: 0 });
const HIT1 = G.ev('throw').t + FLY;
P.at(HIT1).knockback(-360, { dizzy: 1.2 }).wait(0.3).expr('angry');
P.wait(0.9).expr('determined').hopToReach(1080, { n: 1 }).grab('sb2').throw('sb2', [G.x - 10, LANE - 95], { d: FLY, h: 60, bounces: 0 });
const HIT2 = P.ev('throw').t + FLY;
G.at(HIT1).expr('laugh').at(HIT2 - 0.3).expr('shock').at(HIT2).knockback(420, { h: 210, dizzy: 1.4 }).wait(0.4).expr('sad');
P.at(HIT2 + 0.1).expr('laugh').wait(1.5).expr('happy');
PROPS.sb1.hidden.push([HIT1, 1e9]); PROPS.sb2.hidden.push([HIT2, 1e9]);
P.build(); G.build(); linkProps();
cue(HIT1, 'snow_splat', 0.9); cue(HIT2, 'snow_splat', 1);
addShake(HIT1, 10); addShake(HIT2, 14);
window.QA = {};

const CUTS = [];
function cam(t) { return autoCam(t, ['pip', 'grim'], { zmin: 0.85, zmax: 1.3, ground: LANE, groundAt: 0.18 }); }
const MUSIC = [{ t0: 0, t1: T_END - 0.3, style: 'chase' }];
window.CUES = CUES; window.MUSIC = MUSIC;

function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  winterSky(c); snowfall(t, c, 0); applyCam(c, t); winterBack(t, c);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.22);
  drawProps(t, ['sb1', 'sb2'], { shadow: LANE });
  drawActor('grim', t, g); drawActor('pip', t, p);
  snowBurst(P.ev('hit').x, LANE - 95, HIT1, t, 14, 600, 3);
  snowBurst(G.ev('hit').x, LANE - 95, HIT2, t, 14, 600, 5);
  impactBurst(P.ev('hit').x, LANE - 95, HIT1, t, 120); impactBurst(G.ev('hit').x, LANE - 95, HIT2, t, 140);
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 34);
  winterFront(t, c); snowfall(t, c, 1);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
