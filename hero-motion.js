(() => {
  const hero = document.querySelector('.hero');
  const photo = hero.querySelector('.hero-photo');
  const canvas = hero.querySelector('.hero-aurora');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let frame = 0;
  let elapsed = 0;
  let lastTime;
  const isAurora = () => hero.dataset.slideIndex === '0';

  // Coordinates in the 3476 × 1384 artwork. The canvas covers just the illuminated area.
  // Each section is bounded by fixed scenery. Keep the bezel and the ridge still.
  const ribbons = [
    {left:1100, right:1590, top:170, bottom:() => 718,
      crest:x => 390 + 146 * ((x - 1100) / 490) ** 2},
    {left:1599, right:2718, top:334,
      bottom:x => Math.min(688 + (x - 1599) * .14, 777 - (x - 2180) * .14),
      crest:x => 573 + 126 * Math.cos((x - 1930) * Math.PI / 691)},
    {left:2726, right:3179, top:170, bottom:() => 770,
      crest:x => 545 + 99 * Math.cos((x - 2680) * Math.PI / 555)}
  ];

  // One travelling wave on both sides of the frame, with smaller ripples along the crest.
  function lift(x, t) {
    return 27 * Math.sin(x * .0055 - 1.35 * t) + 10 * Math.sin(x * .011 - 2.25 * t)
      + 5 * Math.sin(x * .017 + 1.1 * t);
  }

  function drawAurora(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(-1100, -100);
    // Vary the sampling height above and below the crest, anchoring both ends.
    for (const {left, right, top, bottom, crest} of ribbons) {
      for (let x = left; x < right; x += 3) {
        const w = Math.min(3, right - x);
        const base = Math.round(bottom(x));
        const mid = Math.round(crest(x) - 40);
        const source = mid - lift(x,t);
        ctx.drawImage(photo, x, top, w, source - top, x, top, w, mid - top);
        ctx.drawImage(photo, x, source, w, base - source, x, mid, w, base - mid);
      }
    }
    ctx.globalCompositeOperation = 'source-atop';
    // Light pulses follow the distinct crests on the wall and in the picture.
    for (const {left, right, crest, bottom} of ribbons) {
      const light = ctx.createLinearGradient(left, 0, right, 0);
      for (let i = 0; i <= 40; i++) {
        const x = left + (right - left) * i / 40;
        const power = (.5 + .5 * Math.cos(x * .008 - 2.3 * t)) ** 4;
        light.addColorStop(i / 40, x < 2180 ? `rgba(186,255,255,${power})` : `rgba(255,214,255,${power})`);
      }
      ctx.strokeStyle = light;
      for (let strand = 0; strand < 6; strand++) {
        ctx.beginPath();
        for (let x = left; x <= right; x += 4) {
          const offset = strand * (6 + 5 * Math.sin(x * .009 - t + strand * .15));
          const span = bottom(x) - crest(x);
          const shift = lift(x,t);
          ctx.lineTo(x, crest(x) + span * shift / (span + 40 + shift) - offset);
        }
        ctx.globalAlpha = strand ? .08 : .19;
        ctx.lineWidth = strand ? 2 : 5;
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = 'screen';
    // Reflected light on the wall, water and floor follows the passing aurora.
    for (const [x,y,rx,ry] of [[1800,290,340,140],[2510,290,365,155],[1950,856,210,43],
      [2420,856,225,43],[1800,1170,425,120],[2550,1170,455,120]]) {
      ctx.save();
      ctx.translate(x + 65 * Math.sin(t * 1.3), y);
      ctx.scale(rx, ry);
      ctx.globalAlpha = .10 + .095 * Math.cos(x * .008 - t * 2.3);
      const glow = ctx.createRadialGradient(0,0,0,0,0,1);
      glow.addColorStop(0, x < 2180 ? '#23ccff' : '#d45aff');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    ctx.restore();
  }

  function animate(now) {
    const delta = lastTime == null ? 0 : now - lastTime;
    if (lastTime == null || delta >= 1000 / 30 - 1) {
      elapsed += Math.min(delta, 80) / 1000;
      lastTime = now;
      drawAurora(elapsed);
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    const visible = inView && !document.hidden;
    const aurora = isAurora() && !reduced.matches && ctx && photo.complete && photo.naturalWidth === 3476;
    canvas.hidden = !aurora;
    if (aurora && visible) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = undefined;
    }
  }

  photo.addEventListener('load', sync);
  new MutationObserver(sync).observe(hero, {attributes:true, attributeFilter:['data-slide-index']});
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }).observe(hero);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
})();
