// YouTube thumbnail for the episode: node ../../render/thumb.js (or see README). Drawn with the episode's own rig.
(function () {
  const cv = document.getElementById('c'), T0 = 0.5;
  function pose(id, p, expr) { defineChar(id, () => Object.assign({}, p), [[0, expr]], []); return evalChar(id, T0); }
  function title(text, x, y, size, fill, rot = 0) {
    X.save(); X.translate(x, y); X.rotate(rot);
    X.font = `${size}px Lucky`; X.textAlign = 'center'; X.textBaseline = 'alphabetic'; X.lineJoin = 'round';
    X.fillStyle = 'rgba(10,5,20,.55)'; X.fillText(text, size * 0.05, size * 0.08);
    X.lineWidth = size * 0.17; X.strokeStyle = OL; X.strokeText(text, 0, 0);
    const g = X.createLinearGradient(0, -size * 0.8, 0, 0); fill.forEach((c, i) => g.addColorStop(i / (fill.length - 1), c));
    X.fillStyle = g; X.fillText(text, 0, 0); X.restore();
  }
  function draw() {
    // 1) the episode's own Day-1 frame: Grim gloating in the window with the key, zoomed in
    renderFrame(Math.round(25 * FPS));
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H; bg.getContext('2d').drawImage(cv, 0, 0);
    X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
    const S = 1.5; X.drawImage(bg, 1330 - 925 * S, 430 - 450 * S, W * S, H * S);
    // 2) storm: dark blue grade, warm light left in the window, rain, lightning
    X.fillStyle = 'rgba(20,24,60,.55)'; X.fillRect(0, 0, W, H);
    X.save(); X.beginPath(); X.rect(985, 40, 715, 800); X.clip(); X.drawImage(bg, 1330 - 925 * S, 430 - 450 * S, W * S, H * S); X.fillStyle = 'rgba(20,24,60,.12)'; X.fillRect(0, 0, W, H); X.restore();
    glow30(1330, 560, 560, '255,170,90', 0.7);
    const R = rng(11);
    X.strokeStyle = 'rgba(200,220,255,.55)'; X.lineWidth = 4; X.lineCap = 'round';
    for (let i = 0; i < 260; i++) { const x = R() * 2100 - 100, y = R() * 1100 - 40, l = 40 + R() * 50; X.beginPath(); X.moveTo(x, y); X.lineTo(x - l * 0.3, y + l); X.stroke(); }
    X.save(); X.globalAlpha = 0.9; bolt30(1820, -20, 520, 5); X.restore();
    // 3) Pip, soaked and shivering, big in front
    X.save(); X.translate(430, 1150); X.scale(3.1, 3.1);
    const pip = pose('pip', { x: 0, y: 0, look: [300, -120], faceX: 0.25, faceY: -0.1, hands: [[-1.05, 0.05], [1.05, 0.0]] }, 'sad');
    pip.mouthAmt = 0.9; drawChar('pip', T0, pip); X.restore();
    // drips and a puddle sheen on Pip
    for (const [x, y, s] of [[300, 640, 1.2], [600, 600, 1], [690, 760, 0.8], [240, 830, 0.9]]) {
      X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, -34); X.quadraticCurveTo(22, 6, 0, 16); X.quadraticCurveTo(-22, 6, 0, -34);
      X.fillStyle = '#8fd8ff'; X.fill(); X.lineWidth = 5; X.strokeStyle = OL; X.stroke(); X.restore();
    }
    // shiver marks
    for (const sgn of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 430 + sgn * (380 + i * 26), y = 560 + i * 60; line(x, y, x + sgn * 30, y + 14, '#ffffff', 9); }
    // 4) the number: language-free, readable at phone size
    title('30', 290, 330, 330, ['#fff27a', '#ffc21a', '#f08a0c'], -0.06);
    title('DAYS', 700, 320, 190, ['#ffffff', '#dbe9f5'], -0.06);
    window.thumbReady = true;
  }
  document.fonts.load('100px Lucky').then(draw);
})();
