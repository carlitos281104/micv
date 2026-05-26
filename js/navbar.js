// CGGA / 2031 — NAVBAR.JS: Barra de navegación fija con desenfoque al hacer scroll, scroll-spy y control del menú móvil
(() => {
  'use strict';

  const navbar     = document.getElementById('navbar');
  const burger     = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks   = document.querySelectorAll('.nav-link');
  const sections   = document.querySelectorAll('section[id]');

  if (!navbar) return;

  // Aplica desenfoque y estilos dinámicos a la barra de navegación al superar los 30 píxeles de scroll vertical
  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ── Helpers para abrir / cerrar el menú móvil de forma segura ──
  function openMenu() {
    burger.classList.add('open');
    mobileMenu.classList.add('open');
    mobileMenu.style.pointerEvents = 'auto';   // permite interacción
    document.body.style.overflow   = 'hidden'; // bloquea scroll del fondo
  }

  function closeMenu() {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.style.pointerEvents = 'none';   // ← FIX: evita que el menú
    document.body.style.overflow   = '';        //   cerrado intercepte eventos
  }

  // Gestiona la apertura y cierre del menú desplegable móvil e interacciones al hacer clic en sus enlaces
  if (burger && mobileMenu) {
    // Estado inicial: menú cerrado → sin pointer-events
    mobileMenu.style.pointerEvents = 'none';

    burger.addEventListener('click', () => {
      mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeMenu);
    });

    // Cierra también si el usuario hace clic fuera del contenido del menú
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) closeMenu();
    });
  }

  // Detecta la sección visible en pantalla mediante IntersectionObserver para marcar su enlace correspondiente en el menú
  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    }, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    });
    sections.forEach(s => observer.observe(s));
  }

  // Desplazamiento vertical suave (smooth scroll) ajustado con compensación de altura para enlaces de anclaje internos
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.pageYOffset - offset,
            behavior: 'smooth'
          });
        }
      }
    });
  });
})();