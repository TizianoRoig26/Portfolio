const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú');
      mobileMenu.hidden = true;
    });
  });
}

const PROJECT_DETAILS = {
  estilotravel: {
    category: 'Turismo & Traslados Privados',
    title: 'Estilotravel.com',
    description:
      'Sitio web desarrollado en WordPress para servicio de transporte privado en Mendoza, orientado a recorridos por bodegas y alta montaña con chofer exclusivo.',
    highlights: [
      'Diseño responsive con foco en conversión y contacto directo por WhatsApp.',
      'Presentación clara de experiencias enológicas, traslados y propuesta de valor.',
      'Personalización visual con CSS a medida y navegación optimizada para móviles.',
    ],
    stack: ['WordPress', 'CSS3', 'UI/UX', 'Diseño Responsive'],
    linkUrl: 'https://estilotravel.com',
    linkLabel: 'Visitar sitio',
  },
  savagewine: {
    category: 'Turismo Premium & Enoturismo',
    title: 'Savagewine.com.ar',
    description:
      'Web para agencia de turismo receptivo en Mendoza especializada en experiencias enológicas 100% privadas, rutas gourmet y traslados puerta a puerta.',
    highlights: [
      'Arquitectura de contenido orientada a turismo premium y reservas personalizadas.',
      'Rutas destacadas por Luján de Cuyo, Valle de Uco, Maipú y Alta Montaña.',
      'Estructura preparada para atención en español, inglés y portugués.',
    ],
    stack: ['WordPress', 'UI/UX', 'SEO Local', 'Diseño Responsive'],
    linkUrl: 'https://savagewine.com.ar',
    linkLabel: 'Visitar sitio',
  },
  oscarroig: {
    category: 'Web Corporativa & Movilidad',
    title: 'Oscarroigtransporte.com',
    description:
      'Sitio corporativo para empresa de transporte privado y movilidad en Mendoza, cubriendo traslados ejecutivos, excursiones turísticas y enoturismo.',
    highlights: [
      'Presentación estructurada de servicios corporativos, turísticos y de bodegas.',
      'Catálogo visual de flota moderna (autos, SUVs, vans y minibuses).',
      'Optimización de carga, diseño responsive y canales de consulta rápida.',
    ],
    stack: ['WordPress', 'Performance', 'UI/UX', 'Diseño Responsive'],
    linkUrl: 'https://oscarroigtransporte.com',
    linkLabel: 'Visitar sitio',
  },
  foodstore: {
    category: 'Aplicación Full-Stack',
    title: 'FoodStore',
    description:
      'Sistema web full-stack para gestión de pedidos gastronómicos, con tienda pública para clientes y panel administrativo para operar catálogo y órdenes.',
    highlights: [
      'Frontend en TypeScript + Vite con catálogo de productos y carrito persistente.',
      'Backend REST en Java con Spring Boot y base de datos PostgreSQL.',
      'Flujo completo de compra, gestión de órdenes y administración de menú.',
    ],
    stack: ['TypeScript', 'Vite', 'Java', 'Spring Boot', 'PostgreSQL'],
    linkUrl: 'https://github.com/TizianoRoig26/Parcial',
    linkLabel: 'Ver código en GitHub',
  },
  tastserv: {
    category: 'Automatización & Ciberseguridad',
    title: 'TASTSERV',
    description:
      'Sistema reproducible de escaneo automatizado de vulnerabilidades (Total Automated Security Testing Service), desarrollado como proyecto de grado.',
    highlights: [
      'Orquestación autónoma de descubrimiento con Nmap y análisis con OpenVAS / Greenbone.',
      'Scripts en Python y Bash integrados con workflows en n8n y contenedores Docker.',
      'Persistencia de hallazgos en PostgreSQL y envío automático de reportes.',
    ],
    stack: ['Python', 'Bash', 'n8n', 'OpenVAS', 'Docker', 'PostgreSQL'],
    linkUrl: 'https://github.com/TizianoRoig26/Final',
    linkLabel: 'Ver código en GitHub',
  },
  turyvis: {
    category: 'App de Gestión & Turismo',
    title: 'TuryVis',
    description:
      'Plataforma integral de gestión operativa para empresas de turismo y transporte, pensada para centralizar la operación diaria en un único panel.',
    highlights: [
      'Módulo de reservas y calendario con filtros por fecha, confirmación, idioma y bodega.',
      'Gestión de vehículos, clientes, destinos, servicios, itinerarios, gastos y liquidaciones.',
      'Panel de resumen operativo, control de roles y preferencias con modo oscuro.',
    ],
    stack: ['React', 'TypeScript', 'Supabase'],
  },
};

const modal = document.getElementById('gallery-modal');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalHighlights = document.getElementById('modal-highlights');
const modalStack = document.getElementById('modal-stack');
const modalLink = document.getElementById('modal-link');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalPrev = document.getElementById('modal-prev');
const modalNext = document.getElementById('modal-next');
const modalDots = document.getElementById('modal-dots');

if (modal && modalImg && modalDots) {
  let images = [];
  let currentProjectTitle = 'Proyecto';
  let activeIndex = 0;

  const renderSlide = (index) => {
    if (images.length === 0) return;
    activeIndex = (index + images.length) % images.length;
    modalImg.src = images[activeIndex];
    modalImg.alt = `Captura de ${currentProjectTitle} (${activeIndex + 1} de ${images.length})`;

    modalDots.querySelectorAll('.modal-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeIndex);
    });
  };

  const openModal = (projectId, fallbackTitle, galleryImages) => {
    const details = PROJECT_DETAILS[projectId];
    currentProjectTitle = details ? details.title : fallbackTitle;
    images = galleryImages;

    if (modalCategory) {
      modalCategory.textContent = details ? details.category : 'Proyecto';
    }
    if (modalTitle) {
      modalTitle.textContent = currentProjectTitle;
    }
    if (modalDesc) {
      modalDesc.textContent = details ? details.description : '';
    }

    if (modalHighlights) {
      modalHighlights.innerHTML = '';
      (details?.highlights || []).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
      });
    }

    if (modalStack) {
      modalStack.innerHTML = '';
      (details?.stack || []).forEach((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        modalStack.appendChild(li);
      });
    }

    if (modalLink) {
      if (details?.linkUrl) {
        modalLink.href = details.linkUrl;
        modalLink.textContent = details.linkLabel || 'Visitar';
        modalLink.hidden = false;
      } else {
        modalLink.hidden = true;
      }
    }

    const hasMultiple = images.length > 1;
    if (modalPrev) modalPrev.hidden = !hasMultiple;
    if (modalNext) modalNext.hidden = !hasMultiple;
    modalDots.hidden = !hasMultiple;

    modalDots.innerHTML = '';
    if (hasMultiple) {
      images.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'modal-dot';
        dot.setAttribute('aria-label', `Ver captura ${index + 1}`);
        dot.addEventListener('click', () => renderSlide(index));
        modalDots.appendChild(dot);
      });
    }

    renderSlide(0);
    modal.hidden = false;
  };

  const closeModal = () => {
    modal.hidden = true;
  };

  document.querySelectorAll('[data-gallery]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const projectId = trigger.getAttribute('data-project') || '';
      const raw = trigger.getAttribute('data-gallery');
      const title = trigger.getAttribute('data-title') || 'Proyecto';
      if (!raw) return;
      openModal(projectId, title, JSON.parse(raw));
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => renderSlide(activeIndex - 1));
  modalNext?.addEventListener('click', () => renderSlide(activeIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft' && images.length > 1) renderSlide(activeIndex - 1);
    if (event.key === 'ArrowRight' && images.length > 1) renderSlide(activeIndex + 1);
  });
}

const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
