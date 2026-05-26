// CGGA / 2031 — APP.JS: Orquestador principal (preloader, año dinámico e inicialización global)
(() => {
  'use strict';

  // Inserta el año actual de forma dinámica en el elemento del footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Gestiona el preloader ocultándolo y eliminándolo tras un tiempo mínimo de espera
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => preloader.remove(), 800);
      }, 1400);
    });
  }

  // Espacio reservado para futuras configuraciones globales del scrollbar o la interfaz

  // Muestra la firma de autoría con estilo personalizado en la consola del navegador
  if (typeof console !== 'undefined') {
    const style = 'background:linear-gradient(135deg,#8B5CF6,#00D9FF);color:#fff;font-size:14px;font-weight:700;padding:8px 14px;border-radius:6px;font-family:monospace';
    console.log('%cCGGA / 2031 · Built by Carlos G. Gómez Aguirre', style);
    console.log('%c→ ¿Te gustó? Hablemos: carlosgomezaguirre28@gmail.com', 'color:#00D9FF;font-family:monospace;font-size:12px');
  }
})();