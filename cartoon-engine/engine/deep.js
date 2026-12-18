'use strict';
// ---------------------------------------------------------------------------
// deep.js — full 2.5D for one episode (episode 22 "Bowling", a one-off the user asked for). Opt-in: only an episode
// that loads this file uses it; old episodes never see it.
//   A real pinhole camera on flat 2D layers: every set piece, prop and character lives at a depth z (world units,
//   z grows away from the camera) and is drawn as a flat card scaled by s = F / (z - cam.cz) around the camera,
//   so parallax, perspective floors and dolly moves all come from one formula. The camera has x, y and a depth cz
//   (dolly), never a tilt: the horizon sits at screen y DEEP.HY (a lens shift so the floor fills more of the frame).
//   The characters stay the 2D rig, drawn on their own depth card (billboards), x/y in the usual world units.
// ---------------------------------------------------------------------------
const DEEP = { F: 1000, HY: 768, near: 60 };
function dScale(c, z) { return DEEP.F / Math.max(1e-3, z - c.cz); }
// base transform: screen centre at the horizon, shake + punch applied
function dScreen(c, t) {
  const k = shakeAt(t), p = PUNCHES.length ? punchAt(t) : 1;
  X.setTransform(1, 0, 0, 1, 0, 0); X.translate(W / 2 + k.dx, DEEP.HY + k.dy); X.rotate(k.dr || 0); X.scale(p, p);
}
// transform for a card at depth z (world x/y units); returns the scale, or 0 if the card is behind the camera
function dTo(c, z, t) { const s = dScale(c, z); if (z - c.cz < DEEP.near) return 0; dScreen(c, t); X.scale(s, s); X.translate(-c.x, -c.y); return s; }
// point in the dScreen frame (screen px relative to the horizon centre)
function dPt(c, x, y, z) { const s = dScale(c, Math.max(z, c.cz + DEEP.near)); return [(x - c.x) * s, (y - c.y) * s]; }
// screen position (absolute px, no shake) — for framing checks
function dProj(c, x, y, z) { const [a, b] = dPt(c, x, y, z); return [W / 2 + a, DEEP.HY + b, dScale(c, z)]; }
// a floor/wall quad given 3D corners; z is clipped to the near plane (call after dScreen)
function dQuad(c, pts, fill, lw = 0, stroke = OL) {
  const P = pts.map(([x, y, z]) => dPt(c, x, y, Math.max(z, c.cz + DEEP.near)));
  X.beginPath(); X.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) X.lineTo(P[i][0], P[i][1]); X.closePath();
  if (fill) { X.fillStyle = typeof fill === 'function' ? fill(P) : fill; X.fill(); }
  if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.stroke(); }
}
function dLine(c, a, b, col, lw) { const p = dPt(c, ...a), q = dPt(c, ...b); line(p[0], p[1], q[0], q[1], col, lw); }
// floor rectangle x0..x1 × z0..z1 at height y
function dFloor(c, x0, x1, z0, z1, fill, y = 1500, lw = 0) { dQuad(c, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], fill, lw); }
// depth-sorted drawing: push { z, fn } items, then flush back to front
const DQ = [];
function dPush(z, fn) { DQ.push({ z, fn }); }
function dFlush() { DQ.sort((a, b) => b.z - a.z); for (const it of DQ) it.fn(); DQ.length = 0; }
// camera helper: frame a floor point (x0, z0) at screen scale S with the floor point at screen y ysc
function dFrame(x0, z0, S, ysc = 1500, lane = 1500) { return { x: x0, y: lane - (ysc - DEEP.HY) / S, cz: z0 - DEEP.F / S }; }
// keyframed camera: keys [t, {x, y, cz}, ease?]; a key with cut: true snaps (hard cut)
function dCamKeys(keys) {
  return t => {
    if (t <= keys[0][0]) return Object.assign({}, keys[0][1]);
    for (let i = 1; i < keys.length; i++) {
      const [t1, c1, e, o] = keys[i];
      if (t < t1) { const [t0, c0] = keys[i - 1]; if (o && o.cut) return Object.assign({}, c0); const k = (E[e || 'io'] || E.io)((t - t0) / (t1 - t0)); return { x: lerp(c0.x, c1.x, k), y: lerp(c0.y, c1.y, k), cz: lerp(c0.cz, c1.cz, k) }; }
    }
    return Object.assign({}, keys[keys.length - 1][1]);
  };
}
// the 2D-equivalent camera of the z = 0 plane (what render/qa.js and the audit read as `cam`)
function dCam2D(c) { const s = dScale(c, 0); return { x: c.x, y: c.y + (H / 2 - DEEP.HY) / s, z: s, r: 0 }; }
