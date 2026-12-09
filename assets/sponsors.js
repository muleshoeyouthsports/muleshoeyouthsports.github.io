const spotlight = document.querySelector('.sponsor-spotlight');

if (spotlight) {
  const section = spotlight.closest('#sponsors');
  const header = document.querySelector('body > header');
  const slides = [...spotlight.querySelectorAll('.sponsor-slide')];
  const controls = spotlight.querySelector('.sponsor-controls');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let rotation;

  function updateHeaderOffset() {
    section.style.setProperty('--sponsor-header-offset', (header.offsetHeight + 12) + 'px');
  }

  if (header) {
    updateHeaderOffset();
    if ('ResizeObserver' in window) {
      new ResizeObserver(updateHeaderOffset).observe(header);
    }
    if (window.location.hash === '#sponsors') {
      section.scrollIntoView();
    }
  }

  function showSlide(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    window.clearTimeout(rotation);
    if (!reducedMotion.matches && !controls.contains(document.activeElement)) {
      rotation = window.setTimeout(() => showSlide(index + 1), 12000);
    }
  }

  controls.querySelector('[data-prev]').addEventListener('click', () => showSlide(index - 1));
  controls.querySelector('[data-next]').addEventListener('click', () => showSlide(index + 1));
  controls.addEventListener('focusin', () => window.clearTimeout(rotation));
  controls.addEventListener('focusout', (event) => {
    if (!controls.contains(event.relatedTarget)) {
      window.clearTimeout(rotation);
      if (!reducedMotion.matches) rotation = window.setTimeout(() => showSlide(index + 1), 12000);
    }
  });
  reducedMotion.addEventListener('change', () => showSlide(index));

  spotlight.dataset.ready = '';
  controls.hidden = false;
  showSlide(0);
}
