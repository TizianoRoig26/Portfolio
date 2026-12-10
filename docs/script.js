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

const modal = document.getElementById('gallery-modal');
const modalTitle = document.getElementById('modal-title');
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

  const openModal = (title, galleryImages) => {
    currentProjectTitle = title;
    images = galleryImages;

    if (modalTitle) {
      modalTitle.textContent = `${title} — Capturas`;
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
      const raw = trigger.getAttribute('data-gallery');
      const title = trigger.getAttribute('data-title') || 'Proyecto';
      if (!raw) return;
      openModal(title, JSON.parse(raw));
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
