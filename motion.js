(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const mountain = document.querySelector('.mountain-drift');
  const hero = document.querySelector('.hero');
  let frame = 0;

  const update = () => {
    frame = 0;
    const shift = preference.matches ? 0 : Math.min(54, Math.max(0, -hero.getBoundingClientRect().top) * .12);
    mountain.style.setProperty('--drift', `${shift}px`);
  };
  addEventListener('scroll', () => {
    if (!preference.matches && !frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  preference.addEventListener('change', update);
  update();

  if ('IntersectionObserver' in window && !preference.matches) {
    const appear = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        appear.unobserve(entry.target);
        if (!preference.matches) entry.target.animate(
          [{ opacity: .45, transform: 'translateY(15px)' }, { opacity: 1, transform: 'none' }],
          { duration: 550, easing: 'cubic-bezier(.2,.75,.3,1)' }
        );
      }
    }, { threshold: .12 });
    document.querySelectorAll('[data-reveal]').forEach(element => appear.observe(element));
  }
})();


for (const trigger of document.querySelectorAll('.project-link[aria-controls]')) {
  const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
