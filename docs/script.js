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

const openGalleryBtn = document.getElementById('open-turyvis-gallery');
const modal = document.getElementById('gallery-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalPrev = document.getElementById('modal-prev');
const modalNext = document.getElementById('modal-next');
const modalDots = document.getElementById('modal-dots');

if (openGalleryBtn && modal && modalImg && modalDots) {
  const images = JSON.parse(openGalleryBtn.getAttribute('data-gallery') || '[]');
  let activeIndex = 0;

  const renderSlide = (index) => {
    activeIndex = (index + images.length) % images.length;
    modalImg.src = images[activeIndex];
    modalImg.alt = `Captura de TuryVis (${activeIndex + 1} de ${images.length})`;

    modalDots.querySelectorAll('.modal-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeIndex);
    });
  };

  images.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'modal-dot';
    dot.setAttribute('aria-label', `Ver captura ${index + 1}`);
    dot.addEventListener('click', () => renderSlide(index));
    modalDots.appendChild(dot);
  });

  const openModal = () => {
    renderSlide(0);
    modal.hidden = false;
  };

  const closeModal = () => {
    modal.hidden = true;
  };

  openGalleryBtn.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => renderSlide(activeIndex - 1));
  modalNext?.addEventListener('click', () => renderSlide(activeIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') renderSlide(activeIndex - 1);
    if (event.key === 'ArrowRight') renderSlide(activeIndex + 1);
  });
}

const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
