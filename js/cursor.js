// CGGA / 2031 — CURSOR.JS: Cursor personalizado con dos capas, seguimiento suavizado e interacciones visuales
(() => {
  'use strict';

  // Evita la inicialización del cursor personalizado en pantallas y dispositivos táctiles
  if (window.matchMedia('(hover: none)').matches) return;

  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  const pos     = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const ringPos = { x: pos.x, y: pos.y };

  // Rastrea la posición del mouse actualizando instantáneamente las coordenadas del punto central
  window.addEventListener('mousemove', (e) => {
    pos.x = e.clientX;
    pos.y = e.clientY;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
  });

  // Bucle de animación infinita para que el anillo exterior siga al punto central con un retraso suave (lerp)
  function loop() {
    ringPos.x += (pos.x - ringPos.x) * 0.18;
    ringPos.y += (pos.y - ringPos.y) * 0.18;
    ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  // Conjunto de selectores que activan o desactivan estados de hover ampliados sobre elementos interactivos
  const hoverables = 'a, button, [data-tilt], input, textarea, .cert-card, .stack-card, .stat-card, .social-card';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) ring.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) ring.classList.remove('hover');
  });

  // Alterna la visibilidad y opacidad del cursor cuando este entra o sale de los límites de la ventana del navegador
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
})();