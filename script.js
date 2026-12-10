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

document.querySelectorAll('[data-gallery]').forEach((container) => {
  const raw = container.getAttribute('data-gallery');
  if (!raw) return;

  const images = JSON.parse(raw);
  const img = container.querySelector('.gallery-img');
  const prevBtn = container.querySelector('.gallery-prev');
  const nextBtn = container.querySelector('.gallery-next');
  const dots = Array.from(container.querySelectorAll('.gallery-dot'));

  if (!img || images.length === 0) return;

  let activeIndex = 0;

  const render = (index) => {
    activeIndex = (index + images.length) % images.length;
    img.src = images[activeIndex];
    img.alt = `Captura de TuryVis (${activeIndex + 1} de ${images.length})`;

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === activeIndex);
    });
  };

  prevBtn?.addEventListener('click', () => render(activeIndex - 1));
  nextBtn?.addEventListener('click', () => render(activeIndex + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-index'));
      if (!Number.isNaN(idx)) render(idx);
    });
  });
});

const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
