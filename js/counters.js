// CGGA / 2031 — COUNTERS.JS: Contadores animados autoejecutables con efecto de suavizado e IntersectionObserver
(() => {
  'use strict';

  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  // Función matemática de aceleración/desaceleración (easing) para suavizar el tramo final de la cuenta
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  function animate(el) {
    const target   = parseInt(el.dataset.target, 10) || 0;
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.floor(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  // Activa la animación del contador de forma individual cuando el elemento es visible en el viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
})();