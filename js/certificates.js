// CGGA / 2031 — CERTIFICATES.JS: Dashboard interactivo con filtros, búsqueda y visualización de modal PDF
(() => {
  'use strict';

  // Base de datos de 50 certificaciones vinculadas por ID a sus archivos PDF correspondientes
  const pad = n => String(n).padStart(2, '0');
  const file = n => `assets/pdfs/cert-${pad(n)}.pdf`;

  const CERTS = [
    // 01 — Desarrollo Web Frontend
    { id: 1,  title: 'React Advanced Patterns',        issuer: 'Frontend Masters',   year: 2028, cat: 'Frontend' },
    { id: 2,  title: 'Next.js 14 Mastery',                issuer: 'Vercel',             year: 2028, cat: 'Frontend' },
    { id: 3,  title: 'TypeScript Professional',           issuer: 'Microsoft',          year: 2027, cat: 'Frontend' },
    { id: 4,  title: 'Vue.js & Angular Expert',        issuer: 'Vue Mastery',        year: 2027, cat: 'Frontend' },
    { id: 5,  title: 'Tailwind CSS & UI Design',          issuer: 'Tailwind Labs',      year: 2026, cat: 'Frontend' },

    // 02 — Backend & APIs
    { id: 6,  title: 'Node.js Architect',                 issuer: 'OpenJS Foundation',  year: 2028, cat: 'Backend' },
    { id: 7,  title: 'Python Backend Engineering',        issuer: 'Python Institute',   year: 2027, cat: 'Backend' },
    { id: 8,  title: 'Java Spring Boot Master',           issuer: 'VMware / Spring',    year: 2027, cat: 'Backend' },
    { id: 9,  title: 'GraphQL & REST APIs',               issuer: 'Apollo',             year: 2026, cat: 'Backend' },
    { id: 10, title: 'Microservices Architecture',        issuer: 'CNCF',               year: 2028, cat: 'Backend' },

    // 03 — Cloud Computing (AWS · Azure · GCP)
    { id: 11, title: 'AWS Solutions Architect',           issuer: 'Amazon AWS',         year: 2029, cat: 'Cloud' },
    { id: 12, title: 'AWS DevOps Professional',           issuer: 'Amazon AWS',         year: 2029, cat: 'Cloud' },
    { id: 13, title: 'Azure Solutions Architect',         issuer: 'Microsoft',          year: 2028, cat: 'Cloud' },
    { id: 14, title: 'GCP Cloud Engineer',                issuer: 'Google Cloud',       year: 2028, cat: 'Cloud' },
    { id: 15, title: 'Multi-Cloud Architecture',          issuer: 'Cloud Native CF',    year: 2030, cat: 'Cloud' },

    // 04 — DevOps & Contenedores
    { id: 16, title: 'Docker Certified Associate',        issuer: 'Docker',             year: 2027, cat: 'DevOps' },
    { id: 17, title: 'Kubernetes CKA',                    issuer: 'CNCF',               year: 2028, cat: 'DevOps' },
    { id: 18, title: 'Terraform Associate',               issuer: 'HashiCorp',          year: 2028, cat: 'DevOps' },
    { id: 19, title: 'CI/CD & GitHub Actions',            issuer: 'GitHub',             year: 2027, cat: 'DevOps' },
    { id: 20, title: 'Jenkins Pipeline Expert',           issuer: 'CloudBees',          year: 2026, cat: 'DevOps' },

    // 05 — Bases de Datos & Big Data
    { id: 21, title: 'PostgreSQL Professional',           issuer: 'EDB',                year: 2027, cat: 'Bases de Datos' },
    { id: 22, title: 'MongoDB Developer',                 issuer: 'MongoDB',            year: 2027, cat: 'Bases de Datos' },
    { id: 23, title: 'Redis & Caching Strategies',        issuer: 'Redis',              year: 2026, cat: 'Bases de Datos' },
    { id: 24, title: 'Elasticsearch Engineer',            issuer: 'Elastic',            year: 2028, cat: 'Bases de Datos' },
    { id: 25, title: 'Big Data Analytics',                issuer: 'Coursera',           year: 2029, cat: 'Bases de Datos' },

    // 06 — Inteligencia Artificial & Machine Learning
    { id: 26, title: 'Machine Learning Stanford',         issuer: 'Stanford / Coursera', year: 2028, cat: 'IA & ML' },
    { id: 27, title: 'Deep Learning Specialization',      issuer: 'DeepLearning.AI',    year: 2029, cat: 'IA & ML' },
    { id: 28, title: 'TensorFlow Developer',              issuer: 'Google',             year: 2029, cat: 'IA & ML' },
    { id: 29, title: 'LLM Engineering & LangChain',       issuer: 'LangChain',          year: 2030, cat: 'IA & ML' },
    { id: 30, title: 'Computer Vision & OpenCV',          issuer: 'OpenCV',             year: 2028, cat: 'IA & ML' },

    // 07 — Ciberseguridad & Redes
    { id: 31, title: 'Ethical Hacking (CEH)',             issuer: 'EC-Council',         year: 2028, cat: 'Ciberseguridad' },
    { id: 32, title: 'CompTIA Security+',                 issuer: 'CompTIA',            year: 2027, cat: 'Ciberseguridad' },
    { id: 33, title: 'Cisco CCNA',                        issuer: 'Cisco',              year: 2026, cat: 'Ciberseguridad' },
    { id: 34, title: 'Penetration Testing',               issuer: 'Offensive Security', year: 2029, cat: 'Ciberseguridad' },
    { id: 35, title: 'Cloud Security (AWS/Azure)',         issuer: 'Amazon AWS',         year: 2029, cat: 'Ciberseguridad' },

    // 08 — Metodologías Ágiles & Gestión
    { id: 36, title: 'Scrum Master Certified',            issuer: 'Scrum.org',          year: 2027, cat: 'Agile' },
    { id: 37, title: 'PMP Project Management',            issuer: 'PMI',                year: 2029, cat: 'Agile' },
    { id: 38, title: 'SAFe Agilist',                      issuer: 'Scaled Agile',       year: 2028, cat: 'Agile' },
    { id: 39, title: 'Kanban Management',                 issuer: 'Kanban University',  year: 2026, cat: 'Agile' },
    { id: 40, title: 'ITIL Foundation',                   issuer: 'Axelos',             year: 2027, cat: 'Agile' },

    // 09 — IoT, Robótica & Sistemas Embebidos
    { id: 41, title: 'ESP32 IoT Development',             issuer: 'Espressif',          year: 2026, cat: 'IoT' },
    { id: 42, title: 'Arduino & Microcontroladores',      issuer: 'Arduino',            year: 2025, cat: 'IoT' },
    { id: 43, title: 'Raspberry Pi Systems',              issuer: 'Raspberry Pi Fdn.',  year: 2026, cat: 'IoT' },
    { id: 44, title: 'MQTT & IoT Protocols',              issuer: 'HiveMQ',             year: 2027, cat: 'IoT' },
    { id: 45, title: 'Robótica Aplicada (ROS)',           issuer: 'Open Robotics',      year: 2028, cat: 'IoT' },

    // 10 — Liderazgo Técnico & Soft Skills
    { id: 46, title: 'Tech Lead Mastery',                 issuer: 'LeadDev',            year: 2029, cat: 'Liderazgo' },
    { id: 47, title: 'Engineering Management',            issuer: 'Plato',              year: 2030, cat: 'Liderazgo' },
    { id: 48, title: 'Effective Communication',           issuer: 'Harvard Online',     year: 2027, cat: 'Liderazgo' },
    { id: 49, title: 'Mentoring & Coaching',              issuer: 'Reforge',            year: 2028, cat: 'Liderazgo' },
    { id: 50, title: 'English Cambridge C1',              issuer: 'Cambridge',          year: 2026, cat: 'Liderazgo' }
  ].map(c => ({ ...c, file: file(c.id) }));

  const CATEGORIES = ['Todas', ...Array.from(new Set(CERTS.map(c => c.cat)))];

  // Referencias a los elementos del árbol DOM necesarios para la interfaz
  const grid          = document.getElementById('certGrid');
  const filtersWrap   = document.getElementById('certFilters');
  const searchInput   = document.getElementById('certSearch');
  const totalCount    = document.getElementById('totalCount');
  const filteredCount = document.getElementById('filteredCount');
  const emptyState    = document.getElementById('certEmpty');

  if (!grid || !filtersWrap) return;

  // Variables de estado interno para el control de la búsqueda y filtros activos
  let activeFilter = 'Todas';
  let searchTerm   = '';

  // Generación dinámica y gestión de eventos de la barra de botones de filtrado por categoría
  filtersWrap.innerHTML = CATEGORIES.map(cat => `
    <button class="filter-chip ${cat === 'Todas' ? 'active' : ''}" data-cat="${cat}">
      ${cat}
    </button>
  `).join('');

  filtersWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    activeFilter = btn.dataset.cat;
    filtersWrap.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    render();
  });

  // Gestión de entrada de texto para filtrar los certificados en tiempo real mediante la búsqueda
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim().toLowerCase();
      render();
    });
  }

  // Cuando el filtro o búsqueda cambian, el grid se hace más pequeño y las
  // secciones de abajo suben en la página. AOS calculó sus posiciones con el
  // layout original y su IntersectionObserver no vuelve a disparar para esos
  // elementos desplazados. Esta función los revela directamente.
  function revealElementsInView() {
    var viewH = window.innerHeight;
    document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach(function (el) {
      if (el.getBoundingClientRect().top < viewH + 80) {
        el.classList.add('aos-animate');
      }
    });
  }

  // Función principal encargada de renderizar la cuadrícula de certificados aplicando filtros y búsquedas
  function render() {
    const filtered = CERTS.filter(c => {
      const matchCat = activeFilter === 'Todas' || c.cat === activeFilter;
      const matchSearch = !searchTerm
        || c.title.toLowerCase().includes(searchTerm)
        || c.issuer.toLowerCase().includes(searchTerm)
        || c.cat.toLowerCase().includes(searchTerm);
      return matchCat && matchSearch;
    });

    if (totalCount)    totalCount.textContent    = CERTS.length;
    if (filteredCount) filteredCount.textContent = filtered.length;

    if (!filtered.length) {
      grid.innerHTML = '';
      emptyState && emptyState.classList.remove('hidden');
      // Incluso con grid vacío, las secciones de abajo deben seguir visibles
      requestAnimationFrame(revealElementsInView);
      return;
    }
    emptyState && emptyState.classList.add('hidden');

    grid.innerHTML = filtered.map((c, i) => `
      <article class="cert-card" data-id="${c.id}" style="animation: floatY 0.5s ease ${i * 0.02}s both">
        <div class="cert-card-head">
          <span class="cert-cat-badge">${c.cat.toUpperCase()}</span>
          <span class="cert-year">${c.year}</span>
        </div>
        <h3 class="cert-title">${c.title}</h3>
        <p class="cert-issuer">${c.issuer}</p>
        <div class="cert-card-foot">
          <span class="cert-view">
            <span>VER PDF</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </span>
        </div>
      </article>
    `).join('');

    // Asignación de manejadores de eventos para abrir el modal al presionar sobre cualquier tarjeta
    grid.querySelectorAll('.cert-card').forEach(card => {
      card.addEventListener('click', () => {
        const id   = parseInt(card.dataset.id, 10);
        const cert = CERTS.find(c => c.id === id);
        if (cert) openPdfModal(cert);
      });
    });

    // Tras cambiar el layout, revela las secciones que ahora están en pantalla
    requestAnimationFrame(revealElementsInView);
  }

  // Referencias del DOM, funciones de apertura, cierre e interacciones para el visor del modal PDF
  const modal       = document.getElementById('pdfModal');
  const pdfFrame    = document.getElementById('pdfFrame');
  const pdfTitle    = document.getElementById('pdfTitle');
  const pdfDownload = document.getElementById('pdfDownload');
  const pdfClose    = document.getElementById('pdfClose');

  function openPdfModal(cert) {
    if (!modal) return;
    pdfTitle.textContent     = cert.title;
    pdfFrame.src             = cert.file;
    pdfDownload.href         = cert.file;
    pdfDownload.setAttribute('download', `${cert.title}.pdf`);
    modal.classList.add('open');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePdfModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.classList.add('hidden');
    pdfFrame.src = '';
    document.body.style.overflow = '';
  }

  pdfClose && pdfClose.addEventListener('click', closePdfModal);
  modal && modal.querySelector('.modal-backdrop')
    && modal.querySelector('.modal-backdrop').addEventListener('click', closePdfModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closePdfModal();
  });

  // Ejecución del renderizado inicial de los elementos al cargar el script
  render();
})();