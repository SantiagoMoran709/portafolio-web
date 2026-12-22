(() => {
  const viewport = document.querySelector('.bmo-viewport');
  const track = document.querySelector('.bmo-track');
  const slides = [...track.querySelectorAll('.bmo-slide')];
  const dots = document.querySelector('.bmo-dots');
  const status = document.querySelector('.bmo-status');
  let active = 0;
  const buttons = slides.map((slide, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bmo-dot';
    button.setAttribute('aria-label', 'Ver ' + slide.getAttribute('aria-label'));
    button.addEventListener('click', () => go(i));
    dots.append(button);
    return button;
  });
  function go(index) {
    active = (index + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (active * 100) + '%)';
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== active)));
    buttons.forEach((button, i) => button.setAttribute('aria-current', String(i === active)));
    status.textContent = slides[active].getAttribute('aria-label') + ', imagen ' + (active + 1) + ' de ' + slides.length;
  }
  document.querySelector('.bmo-prev').addEventListener('click', () => go(active - 1));
  document.querySelector('.bmo-next').addEventListener('click', () => go(active + 1));
  viewport.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      go(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let start = null;
  viewport.addEventListener('touchstart', event => { start = event.touches[0]?.clientX ?? null; }, { passive: true });
  viewport.addEventListener('touchend', event => {
    if (start === null || !event.changedTouches.length) return;
    const distance = event.changedTouches[0].clientX - start;
    start = null;
    if (Math.abs(distance) > 45) go(active + (distance < 0 ? 1 : -1));
  }, { passive: true });
  viewport.addEventListener('touchcancel', () => { start = null; });
  go(0);
})();
