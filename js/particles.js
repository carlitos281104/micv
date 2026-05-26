// CGGA / 2031 — PARTICLES.JS: Sistema de partículas con conexiones neuronales en HTML5 Canvas sin dependencias
(() => {
  'use strict';

  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const mouse = { x: -1000, y: -1000 };

  // Parámetros de configuración adaptativa para ajustar la densidad, velocidad, colores y rango de los elementos
  const config = {
    density: 0.00009,   // partículas por píxel
    maxParticles: 90,
    minRadius: 1,
    maxRadius: 2.2,
    speed: 0.35,
    connectionDistance: 130,
    mouseInfluence: 160,
    colors: ['#8B5CF6', '#A855F7', '#00D9FF', '#38BDF8']
  };

  let particles = [];
  let width = 0, height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Controla el redimensionado del lienzo adaptando el tamaño a pantallas de alta densidad (HiDPI / Retina) y recalculando el número de partículas
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width  = rect.width;
    height = rect.height;
    canvas.width  = width  * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = Math.min(
      Math.floor(width * height * config.density),
      config.maxParticles
    );
    if (particles.length !== target) {
      particles = Array.from({ length: target }, () => makeParticle());
    }
  }

  function makeParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * config.speed,
      vy: (Math.random() - 0.5) * config.speed,
      r: config.minRadius + Math.random() * (config.maxRadius - config.minRadius),
      color: config.colors[Math.floor(Math.random() * config.colors.length)]
    };
  }

  // Bucle infinito de renderizado que limpia el lienzo, actualiza las posiciones, calcula colisiones y dibuja las líneas conectivas
  function tick() {
    ctx.clearRect(0, 0, width, height);

    // Bucle para actualizar la posición, rebotes en bordes, repulsión del cursor y dibujo individual de cada partícula
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Movimiento
      p.x += p.vx;
      p.y += p.vy;

      // Rebote suave en bordes
      if (p.x < 0 || p.x > width)  p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Influencia del mouse (repulsión leve)
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < config.mouseInfluence) {
        const force = (config.mouseInfluence - dist) / config.mouseInfluence;
        p.x += (dx / dist) * force * 1.5;
        p.y += (dy / dist) * force * 1.5;
      }

      // Dibujar punto
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.85;
      ctx.fill();
    }

    // Calcula la distancia mutua entre partículas y traza líneas opacas de conexión cuando están cerca del rango establecido
    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < config.connectionDistance) {
          const alpha = (1 - dist / config.connectionDistance) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Genera líneas reactivas de conexión adicionales entre el cursor del mouse y las partículas próximas
      const dxm = particles[i].x - mouse.x;
      const dym = particles[i].y - mouse.y;
      const dm = Math.hypot(dxm, dym);
      if (dm < config.connectionDistance) {
        const alpha = (1 - dm / config.connectionDistance) * 0.7;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(0, 217, 255, ${alpha})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }

    requestAnimationFrame(tick);
  }

  // Captura y mapea las coordenadas del mouse de forma relativa adaptándolas al espacio interno del canvas
  function handleMouse(e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }
  function clearMouse() { mouse.x = -1000; mouse.y = -1000; }

  // Suscripción a eventos del sistema para redimensionar el lienzo y realizar el seguimiento continuo de interacciones del puntero
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', handleMouse);
  window.addEventListener('mouseleave', clearMouse);

  resize();
  tick();
})();