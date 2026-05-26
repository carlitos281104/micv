// CGGA / 2031 — ANIMATIONS.JS: Inicialización de AOS, GSAP, Vanilla Tilt y micro-efectos
(() => {
  'use strict';

  // ── Listener de scroll como garantía definitiva ─────────────────────────
  // El IntersectionObserver de AOS pierde el rastro de elementos cuando el
  // layout cambia (filtros, búsqueda). Este listener revisa en cada scroll
  // si algún [data-aos] sin animar ya entró en pantalla y lo hace visible,
  // sin importar qué pasó antes con el buscador o los filtros.
  (function () {
    var ticking = false;
    function checkVisible() {
      var viewH = window.innerHeight;
      document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach(function (el) {
        if (el.getBoundingClientRect().top < viewH + 60) {
          el.classList.add('aos-animate');
        }
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(checkVisible);
        ticking = true;
      }
    }, { passive: true });

    // También ejecuta al cargar por si la página inicia con scroll parcial
    requestAnimationFrame(checkVisible);
  }());

  // Inicialización y configuración de AOS (Animate On Scroll)
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      delay: 0
    });

    // Refresh tras un frame para que AOS detecte las tarjetas generadas
    // dinámicamente por stack.js y certificates.js antes de su init.
    requestAnimationFrame(function () { AOS.refresh(); });

  } else {
    // AOS.js no cargó (CDN caído, sin conexión, etc.)
    // → revela los elementos que habrían quedado en opacity:0 por el CSS de AOS.
    document.querySelectorAll('[data-aos]').forEach(function (el) {
      el.style.opacity    = '1';
      el.style.transform  = 'none';
      el.style.visibility = 'visible';
    });
  }

  // Inicialización de Vanilla Tilt sobre los elementos con el atributo [data-tilt]
  if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 10,
      speed: 500,
      glare: false,
      'max-glare': 0.15,
      perspective: 1200,
      scale: 1.02
    });
  }

  // Configuración de GSAP y ScrollTrigger para aplicar un efecto parallax sutil en los orbes
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.glow-orb').forEach((orb, i) => {
      gsap.to(orb, {
        yPercent: i % 2 === 0 ? -20 : 20,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5
        }
      });
    });

    // Efecto parallax leve en la columna izquierda de la sección Hero
    const heroLeft = document.querySelector('#hero .lg\\:col-span-7');
    if (heroLeft) {
      gsap.to(heroLeft, {
        yPercent: -8,
        opacity: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }
  }

  // Creación y gestión del efecto ondas (ripple effect) al hacer clic en los botones
  document.querySelectorAll('.btn-neon, .btn-ghost, .btn-outline').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top  = `${e.clientY - rect.top  - size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Aplicación del efecto magnético de seguimiento al mover el cursor sobre elementos con .magnetic
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });
})();
