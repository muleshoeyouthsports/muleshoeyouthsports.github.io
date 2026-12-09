const spotlight = document.querySelector('.sponsor-spotlight');

if (spotlight) {
  const slides = [...spotlight.querySelectorAll('.sponsor-slide')];
  const controls = spotlight.querySelector('.sponsor-controls');
  const countdown = spotlight.querySelector('.sponsor-countdown');
  const toggle = controls.querySelector('[data-toggle]');
  const duration = 6000;
  let index = 0;
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let deadline = performance.now() + duration;
  let remaining = duration;

  function showSlide(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    deadline = performance.now() + duration;
    remaining = duration;
    tick();
  }

  function tick() {
    if (playing) {
      remaining = Math.max(0, deadline - performance.now());
      if (remaining === 0) {
        showSlide(index + 1);
        return;
      }
    }
    slides[index].querySelector('.sponsor-ring').style.setProperty('--progress', (1 - remaining / duration) * 100 + '%');
    countdown.textContent = playing ? 'Next sponsor in ' + Math.ceil(remaining / 1000) + 's' : 'Rotation paused';
  }

  function updateToggle() {
    toggle.textContent = playing ? 'Pause' : 'Play';
  }

  controls.querySelector('[data-prev]').addEventListener('click', () => showSlide(index - 1));
  controls.querySelector('[data-next]').addEventListener('click', () => showSlide(index + 1));
  toggle.addEventListener('click', () => {
    if (playing) remaining = Math.max(0, deadline - performance.now());
    else deadline = performance.now() + remaining;
    playing = !playing;
    updateToggle();
    tick();
  });

  spotlight.dataset.ready = '';
  controls.hidden = false;
  updateToggle();
  showSlide(0);
  window.setInterval(tick, 100);
}
