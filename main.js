/* ════════════════════════════════════════
   COMPOSICIÓN EN CINE — main.js
   ════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── PROGRESS BAR ─── */
  const progressBar = document.getElementById('progress-bar');

  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = (scrollTop / docHeight) * 100;
    progressBar.style.width = pct + '%';

    // Nav shadow on scroll
    document.getElementById('navbar').classList.toggle('scrolled', scrollTop > 20);
  });

  /* ─── MOBILE NAV TOGGLE ─── */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ─── SCROLL REVEAL ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ─── HERO SCROLL BUTTON ─── */
  const heroScroll = document.querySelector('.hero-scroll');
  if (heroScroll) {
    heroScroll.addEventListener('click', () => {
      document.getElementById('intro').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ─── SLIDE NAVIGATION ─── */
  const slides = document.querySelectorAll('section');
  const totalSlides = slides.length;
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const currentSlideSpan = document.getElementById('current-slide');
  const totalSlidesSpan = document.getElementById('total-slides');

  totalSlidesSpan.textContent = totalSlides;

  function getCurrentSlide() {
    let currentSlide = 1;
    slides.forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2) {
        currentSlide = index + 1;
      }
    });
    return currentSlide;
  }

  function updateSlideButtons() {
    const current = getCurrentSlide();
    currentSlideSpan.textContent = current;
    prevBtn.disabled = current === 1;
    nextBtn.disabled = current === totalSlides;
  }

  prevBtn.addEventListener('click', () => {
    const current = getCurrentSlide();
    if (current > 1) {
      slides[current - 2].scrollIntoView({ behavior: 'smooth' });
      setTimeout(updateSlideButtons, 600);
    }
  });

  nextBtn.addEventListener('click', () => {
    const current = getCurrentSlide();
    if (current < totalSlides) {
      slides[current].scrollIntoView({ behavior: 'smooth' });
      setTimeout(updateSlideButtons, 600);
    }
  });

  window.addEventListener('scroll', updateSlideButtons);
  updateSlideButtons();

  /* ─── FIGURA-FONDO & LEY DE OBJETOS MODAL ─── */
  const modal = document.getElementById('figura-fondo-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const leyImageContainer = document.getElementById('ley-image-container');

  // Abrir modal o cargar imagen según el tipo de card
  document.querySelectorAll('[data-image]').forEach(card => {
    card.addEventListener('click', function() {
      const image = this.getAttribute('data-image');
      const title = this.getAttribute('data-title');
      const description = this.getAttribute('data-description');

      // Si es una card de ley (Ubicación de objetos), cargar imagen a la derecha
      if (this.classList.contains('ley-card-interactive')) {
        if (leyImageContainer) {
          leyImageContainer.innerHTML = `<img src="src/img/${image}" alt="${title}" />`;
        }
      } 
      // Si es una card de figura-fondo, abrir el modal
      else {
        // Mostrar contenido en el modal
        modalImage.src = 'src/img/' + image;
        modalTitle.textContent = title;
        modalDescription.textContent = description;

        // Mostrar el modal con animación suave
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Cerrar modal al hacer click en el botón X
  modalClose.addEventListener('click', function() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  });

  // Cerrar modal al hacer click en el fondo
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });

  // Cerrar modal con ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });

});

/* ─── TABS (global, used in HTML onclick) ─── */
function showTab(id, btn) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}
