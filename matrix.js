(() => {
  const canvas = document.getElementById('matrix');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789';
  const SIZE = 16;
  const BG = '4, 16, 10';
  const GREEN = '#3DFF8A';
  const HEAD = '#E8FFF0';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  let drops = [];

  function draw() {
    ctx.fillStyle = `rgba(${BG}, 0.1)`;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < drops.length; i++) {
      const y = drops[i] * SIZE;
      ctx.fillStyle = Math.random() < 0.06 ? HEAD : GREEN;
      ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * SIZE, y);
      drops[i] = y > h && Math.random() > 0.975 ? 0 : drops[i] + 1;
    }
  }

  function init() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `${SIZE}px ui-monospace, monospace`;
    ctx.fillStyle = `rgb(${BG})`;
    ctx.fillRect(0, 0, w, h);
    drops = Array.from({ length: Math.ceil(w / SIZE) }, () => -Math.random() * (h / SIZE));


    if (reduceMotion) for (let i = 0; i < 120; i++) draw();
  }

  let last = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    if (t - last < 45) return;
    last = t;
    draw();
  }

  init();
  if (!reduceMotion) requestAnimationFrame(loop);

  addEventListener('resize', () => {
    if (innerWidth !== w || innerHeight > h) init();
  });
})();
