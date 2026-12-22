(() => {
  const hero = document.querySelector('.hero');
  const video = hero.querySelector('.hero-film');
  const toggle = document.querySelector('.film-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let requested = !reducedMotion.matches;
  let visible = false;

  function updatePlayback() {
    const firstSlide = hero.dataset.slideIndex === '0';
    toggle.hidden = !firstSlide || Boolean(video.error);
    if (video.error) return;
    if (requested && visible && firstSlide && !document.hidden && !document.querySelector('dialog[open]')) {
      video.muted = true;
      video.play().catch(error => {
        if (error.name !== 'AbortError') requested = false;
        updateButton();
      });
    } else {
      video.pause();
      if (!firstSlide && video.currentTime) video.currentTime = 0;
    }
  }

  function updateButton() {
    toggle.classList.toggle('playing', !video.paused);
    toggle.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
  }

  video.addEventListener('playing', updateButton);
  video.addEventListener('pause', updateButton);
  video.addEventListener('error', () => {
    video.hidden = true;
    toggle.hidden = true;
  });
  toggle.addEventListener('click', () => {
    requested = video.paused;
    updatePlayback();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(hero);
  const observer = new MutationObserver(updatePlayback);
  observer.observe(hero, { attributes: true, attributeFilter: ['data-slide-index'] });
  document.querySelectorAll('dialog').forEach(dialog => {
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  });
  document.addEventListener('visibilitychange', updatePlayback);
  reducedMotion.addEventListener('change', () => {
    requested = !reducedMotion.matches;
    updatePlayback();
  });
})();
