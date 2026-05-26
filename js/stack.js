// ===============================
// CGGA / 2031 — STACK.JS PREMIUM
// Futurista + Dinámico + Elegante
// ===============================

(() => {
  'use strict';

  const grid = document.getElementById('stackGrid');
  if (!grid) return;

  // ===============================
  // ESTILOS
  // ===============================

  const style = document.createElement('style');

  style.innerHTML = `

    #stackGrid{
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
      gap:20px;
      perspective:1200px;
    }

    .stack-card{
      position:relative;
      overflow:hidden;

      padding:22px;
      border-radius:20px;

      background:
        linear-gradient(
          145deg,
          rgba(16,16,30,.96),
          rgba(8,8,18,.94)
        );

      border:2px solid rgba(0,255,255,.14);

      box-shadow:
        0 10px 28px rgba(0,0,0,.35),
        0 0 22px rgba(0,255,255,.05);

      backdrop-filter:blur(12px);

      transition:
        transform .4s ease,
        border-color .4s ease,
        box-shadow .4s ease;

      isolation:isolate;
    }

    /* GLOW ANIMADO */
    .stack-card::before{
      content:"";
      position:absolute;
      inset:-2px;

      background:
        linear-gradient(
          130deg,
          transparent,
          rgba(0,255,255,.18),
          rgba(132,0,255,.18),
          transparent
        );

      background-size:300% 300%;
      animation:borderMove 6s linear infinite;

      z-index:-2;
    }

    /* CAPA INTERNA */
    .stack-card::after{
      content:"";
      position:absolute;
      inset:1px;
      border-radius:18px;

      background:
        radial-gradient(
          circle at top left,
          rgba(0,255,255,.06),
          transparent 30%
        ),
        rgba(10,10,20,.96);

      z-index:-1;
    }

    .stack-card:hover{
      transform:
        translateY(-10px)
        scale(1.02);

      border-color:rgba(0,255,255,.35);

      box-shadow:
        0 18px 35px rgba(0,0,0,.5),
        0 0 30px rgba(0,255,255,.16),
        0 0 60px rgba(132,0,255,.10);
    }

    /* HEADER */
    .stack-header{
      display:flex;
      align-items:center;
      gap:15px;
      margin-bottom:16px;
    }

    /* ICONO */
    .stack-icon{
      width:60px;
      height:60px;

      display:flex;
      align-items:center;
      justify-content:center;

      font-size:1.7rem;

      border-radius:16px;

      background:
        linear-gradient(
          145deg,
          rgba(0,255,255,.14),
          rgba(132,0,255,.16)
        );

      border:1px solid rgba(255,255,255,.08);

      box-shadow:
        0 0 18px rgba(0,255,255,.08);

      transition:
        transform .35s ease,
        box-shadow .35s ease;
    }

    .stack-card:hover .stack-icon{
      transform:
        rotate(-6deg)
        scale(1.08);

      box-shadow:
        0 0 28px rgba(0,255,255,.25);
    }

    /* TITULOS */
    .stack-title{
      font-size:1.1rem;
      font-weight:800;
      color:#fff;
      letter-spacing:.3px;
    }

    .stack-meta{
      margin-top:4px;

      color:#00e5ff;

      font-size:.7rem;
      letter-spacing:1.8px;

      opacity:.85;
    }

    /* TAGS */
    .stack-tags{
      display:flex;
      flex-wrap:wrap;
      gap:9px;
    }

    .stack-tag{
      padding:7px 12px;

      border-radius:11px;

      background:
        linear-gradient(
          145deg,
          rgba(255,255,255,.05),
          rgba(255,255,255,.02)
        );

      border:1px solid rgba(255,255,255,.06);

      color:#dffcff;

      font-size:.78rem;
      font-weight:600;

      transition:
        transform .25s ease,
        background .25s ease,
        border-color .25s ease,
        box-shadow .25s ease;
    }

    .stack-tag:hover{
      transform:
        translateY(-3px)
        scale(1.04);

      background:
        linear-gradient(
          145deg,
          rgba(0,255,255,.16),
          rgba(132,0,255,.16)
        );

      border-color:rgba(0,255,255,.25);

      box-shadow:
        0 0 18px rgba(0,255,255,.14);
    }

    /* LUZ */
    .stack-glow{
      position:absolute;

      width:140px;
      height:140px;

      border-radius:50%;

      background:
        radial-gradient(
          circle,
          rgba(0,255,255,.16),
          transparent 70%
        );

      top:-55px;
      right:-55px;

      pointer-events:none;
    }

    /* ANIMACION */
    @keyframes borderMove{
      0%{
        background-position:0% 50%;
      }
      100%{
        background-position:300% 50%;
      }
    }

    /* MOBILE */
    @media(max-width:768px){

      #stackGrid{
        grid-template-columns:1fr;
      }

      .stack-card{
        padding:20px;
      }

    }

  `;

  document.head.appendChild(style);

  // ===============================
  // DATA
  // ===============================

  const STACK = [
    {
      icon: '⚛️',
      title: 'Frontend',
      meta: 'UI · UX · DX',
      tags: ['React', 'Next.js', 'TypeScript', 'Vue.js']
    },
    {
      icon: '⚙️',
      title: 'Backend',
      meta: 'APIs · Servicios',
      tags: ['Node.js', 'Python', 'NestJS', 'FastAPI']
    },
    {
      icon: '☁️',
      title: 'Cloud & DevOps',
      meta: 'Infra · CI/CD',
      tags: ['AWS', 'Docker', 'Kubernetes']
    },
    {
      icon: '🧠',
      title: 'Datos & IA',
      meta: 'AI · ML',
      tags: ['MongoDB', 'Redis', 'TensorFlow']
    },
    {
      icon: '📡',
      title: 'IoT & Redes',
      meta: 'Networking',
      tags: ['ESP32', 'Arduino', 'MQTT']
    },
    {
      icon: '🗣️',
      title: 'Idiomas',
      meta: 'Communication',
      tags: ['Español', 'English C1']
    }
  ];

  // ===============================
  // RENDER
  // ===============================

  grid.innerHTML = STACK.map((cat, i) => `

    <article
      class="stack-card"
      data-aos="zoom-in-up"
      data-aos-delay="${i * 80}"
      data-tilt
      data-tilt-max="10"
      data-tilt-speed="500"
      data-tilt-glare="true"
      data-tilt-max-glare="0.15"
    >

      <div class="stack-glow"></div>

      <div class="stack-header">

        <div class="stack-icon">
          ${cat.icon}
        </div>

        <div>
          <div class="stack-title">
            ${cat.title}
          </div>

          <div class="stack-meta">
            ${cat.meta}
          </div>
        </div>

      </div>

      <div class="stack-tags">
        ${cat.tags.map(tag => `
          <span class="stack-tag">
            ${tag}
          </span>
        `).join('')}
      </div>

    </article>

  `).join('');

  // ===============================
  // VANILLA TILT
  // ===============================

  if (window.VanillaTilt) {

    VanillaTilt.init(
      grid.querySelectorAll('.stack-card'),
      {
        max:10,
        speed:500,
        glare:true,
        'max-glare':0.15,
        scale:1.02
      }
    );

  }

})();