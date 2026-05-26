// Configuración del efecto de escritura mecanografiada (typing) para la rotación de roles en la sección Hero
(() => {
  'use strict';

  const el = document.getElementById('typedRoles');
  if (!el || typeof Typed === 'undefined') return;

  // Cambia el color del texto a amarillo elegante
  el.style.color = '#facc15';

  new Typed('#typedRoles', {
    strings: [
      'Arquitecto de Software Principal',
      'Ingeniero de Cloud e Inteligencia Artificial',
      'Líder Técnico',
      'Desarrollador Full-Stack Senior',
      'Ingeniero de Sistemas Distribuidos'
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1800,
    startDelay: 600,
    loop: true,
    showCursor: false // Cursor desactivado para usar uno personalizado
  });
})();