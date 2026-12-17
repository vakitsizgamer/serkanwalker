// YouTube thumbnail (1920x1080): node ../../render/thumb.js episodes/journey-to-core out.png. Drawn with the episode's rig and set helpers.
(function () {
  const T0 = 0.5;
  function pose(id, p, expr) { defineChar(id, () => Object.assign({}, p), [[0, expr]], []); return evalChar(id, T0); }
  function title(text, x, y, size, fill, rot = 0) {
    X.save(); X.translate(x, y); X.rotate(rot);
    X.font = `${size}px Lucky`; X.textAlign = 'center'; X.textBaseline = 'alphabetic'; X.lineJoin = 'round';
    X.fillStyle = 'rgba(10,5,20,.6)'; X.fillText(text, size * 0.05, size * 0.09);
    X.lineWidth = size * 0.18; X.strokeStyle = '#1a0a20'; X.strokeText(text, 0, 0);
    const g = X.createLinearGradient(0, -size * 0.8, 0, 0); fill.forEach((c, i) => g.addColorStop(i / (fill.length - 1), c));
    X.fillStyle = g; X.fillText(text, 0, 0); X.restore();
  }
  function draw() {
    X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1;
    // space with a warm glow behind the planet
    X.fillStyle = rgrad(1300, 560, 1300, ['#3a1e6a', '#170c38', '#06030f']); X.fillRect(0, 0, W, H);
    for (let i = 0; i < 140; i++) circ(hash(i * 5) * W, hash(i * 9) * H, 2 + 3 * hash(i), `rgba(255,255,255,${0.35 + 0.6 * hash(i * 13)})`, 0);
    const cx = 1310, cy = 650, R = 420;
    dpGlowDot(cx, cy, R * 1.6, '255,150,60', 0.9);
    drawEarth(cx, cy, R, 3, 1, 0, {});
    // the core glows, the gem sits at the very centre
    dpGlowDot(cx, cy, R * 0.32, '255,250,200', 0.7);
    dpGem(cx, cy, 1.25, T0, 1.4);
    // dashed route from the surface to the centre
    X.setLineDash([26, 18]); line(cx, cy - R + 10, cx, cy - 90, '#ffffff', 12); X.setLineDash([]);
    poly2([[cx - 34, cy - 130], [cx + 34, cy - 130], [cx, cy - 86]], '#ffffff');
    // Grim drilling down in his pod at the surface
    const ps = 0.5, px = cx, py = cy - R - 60;
    dpPod(px, py, T0, 'back', { s: ps, spin: 3 });
    dpPod(px, py, T0, 'front', { s: ps, spin: 3, lights: 1 });
    // Grim rides on top of the pod, grinning, pointing down at the gem
    X.save(); X.translate(1700, 1180); X.scale(2.5, 2.5);
    const g = pose('grim', { x: 0, y: 0, look: [-500, -300], faceX: -0.4, faceY: -0.1, hands: [[-1.25, -0.8], [1.15, -0.2]] }, 'evil'); drawChar('grim', T0, g); X.restore();
    // Pip, huge and amazed, bottom left; the mole friend with the lamp beside him
    dpMole(650, 1110, T0, { s: 1.5, expr: 'joy', lamp: 1 });
    X.save(); X.translate(330, 1200); X.scale(3.0, 3.0);
    const p = pose('pip', { x: 0, y: 0, look: [400, -160], faceX: 0.35, faceY: -0.15, hands: [[-1.15, -0.5], [1.25, -0.95]] }, 'excited');
    p.mouthAmt = 1; drawChar('pip', T0, p); X.restore();
    // words: short, huge, readable on a phone
    title('TO THE', 400, 190, 150, ['#ffffff', '#dbe4ff'], -0.05);
    title('CORE!', 420, 400, 250, ['#fff27a', '#ffb020', '#ff5a1a'], -0.05);
    X.save(); X.translate(1310, 1030); X.rotate(-0.02);
    rr(-250, -58, 500, 104, 52, '#e8203a', 8, '#1a0a20'); dpText('6,371 KM DOWN', 0, -4, 64, '#ffffff', 'Lucky', 0, 'center'); X.restore();
    window.thumbReady = true;
  }
  function poly2(pts, col) { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.fillStyle = col; X.fill(); X.lineWidth = 6; X.strokeStyle = '#1a0a20'; X.stroke(); }
  Promise.all([document.fonts.load('100px Lucky'), document.fonts.load('40px Fredoka')]).then(draw);
})();
