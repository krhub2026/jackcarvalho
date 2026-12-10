(() => {
  'use strict';
  const carousel = document.querySelector('#product-carousel');
  if (!carousel) return;
  const viewport = carousel.querySelector('.carousel-viewport');
  const track = carousel.querySelector('#products-grid');
  const controls = carousel.querySelector('.carousel-controls');
  const pagination = carousel.querySelector('.carousel-pagination');
  const status = carousel.querySelector('.carousel-status');
  const pauseButton = carousel.querySelector('#carousel-pause');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const options = window.JACK_CONFIG?.carousel || {};
  const interval = Math.max(3000, Number(options.interval) || 6000);
  let slides = [];
  let perView = 1;
  let maxIndex = 0;
  let index = 0;
  let step = 0;
  let timer;
  let scrollTimer;
  let inView = false;
  let hovered = false;
  let manuallyPaused = options.autoplay === false || reducedMotion.matches;

  function clearTimer() { window.clearTimeout(timer); }
  function canRotate() { return !manuallyPaused && !hovered && inView && !document.hidden && maxIndex > 0; }
  function schedule() {
    clearTimer();
    if (canRotate()) timer = window.setTimeout(() => move(index === maxIndex ? 0 : index + 1), interval);
  }
  function updatePauseButton() {
    pauseButton.textContent = manuallyPaused ? 'Retomar rotação' : 'Pausar rotação';
    pauseButton.setAttribute('aria-label', manuallyPaused ? 'Retomar rotação automática dos produtos' : 'Pausar rotação automática dos produtos');
    status.setAttribute('aria-live', manuallyPaused ? 'polite' : 'off');
  }
  function pause() {
    manuallyPaused = true;
    clearTimer();
    updatePauseButton();
  }
  function update() {
    const range = perView > 1 ? `${index + 1}–${Math.min(index + perView, slides.length)}` : `${index + 1}`;
    status.textContent = slides.length ? `${range} de ${slides.length} produtos` : '';
    [...pagination.children].forEach((dot, position) => {
      if (position === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    slides.forEach((slide, position) => {
      const visible = position >= index && position < index + perView;
      slide.inert = !visible;
      if (visible) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    updatePauseButton();
  }
  function move(position, instant = false) {
    index = Math.max(0, Math.min(position, maxIndex));
    viewport.scrollTo({ left: index * step, behavior: instant || reducedMotion.matches ? 'instant' : 'smooth' });
    update();
    schedule();
  }
  function dots() {
    if (pagination.children.length === maxIndex + 1) return;
    pagination.replaceChildren();
    for (let position = 0; position <= maxIndex; position++) {
      const button = document.createElement('button');
      button.className = 'carousel-dot';
      button.type = 'button';
      button.setAttribute('aria-label', `Mostrar produtos a partir do item ${position + 1}`);
      button.setAttribute('aria-controls', 'products-grid');
      button.addEventListener('click', () => { pause(); move(position); });
      pagination.append(button);
    }
  }
  function layout(reset = false) {
    clearTimer();
    slides = [...track.querySelectorAll('.product-card')];
    const preferred = Number(getComputedStyle(carousel).getPropertyValue('--carousel-per-view')) || 1;
    perView = Math.min(preferred, slides.length || 1);
    track.style.setProperty('--carousel-per-view', perView);
    maxIndex = Math.max(0, slides.length - perView);
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    step = (slides[0]?.getBoundingClientRect().width || 0) + gap;
    slides.forEach((slide, position) => {
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', `${position + 1} de ${slides.length}: ${slide.querySelector('h3').textContent}`);
    });
    controls.hidden = maxIndex === 0;
    viewport.tabIndex = maxIndex ? 0 : -1;
    dots();
    move(reset ? 0 : index, true);
  }

  carousel.querySelector('#carousel-previous').addEventListener('click', () => {
    pause(); move(index === 0 ? maxIndex : index - 1);
  });
  carousel.querySelector('#carousel-next').addEventListener('click', () => {
    pause(); move(index === maxIndex ? 0 : index + 1);
  });
  pauseButton.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    updatePauseButton();
    schedule();
  });
  viewport.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    pause();
    if (event.key === 'Home') move(0);
    if (event.key === 'End') move(maxIndex);
    if (event.key === 'ArrowLeft') move(index === 0 ? maxIndex : index - 1);
    if (event.key === 'ArrowRight') move(index === maxIndex ? 0 : index + 1);
  });
  // O scroll nativo mantém o gesto de deslizar e o zoom do navegador no celular.
  viewport.addEventListener('pointerdown', pause, { passive: true });
  viewport.addEventListener('wheel', pause, { passive: true });
  viewport.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      if (!step) return;
      index = Math.max(0, Math.min(Math.round(viewport.scrollLeft / step), maxIndex));
      update();
    }, 120);
  }, { passive: true });
  carousel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { hovered = true; clearTimer(); }
  });
  carousel.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') { hovered = false; schedule(); }
  });
  carousel.addEventListener('focusin', event => {
    if (event.target !== pauseButton) pause();
  });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', event => { if (event.matches) pause(); });
  window.addEventListener('jack:products-rendered', () => layout(true));
  new ResizeObserver(() => layout()).observe(viewport);
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    schedule();
  }, { threshold: .25 }).observe(carousel);
  layout(true);
})();
