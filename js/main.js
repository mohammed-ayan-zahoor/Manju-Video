/* ============================================================
   MANJU VIDEO — MAIN JAVASCRIPT
   Nav transparency, hero carousel, mobile menu, scroll reveal
   ============================================================ */

/* ── Nav: Transparent on hero pages ───────────────────────── */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const hasHero = document.querySelector('.hero') !== null;
  if (!hasHero) return;

  nav.classList.add('nav--transparent');

  function onScroll() {
    if (window.scrollY > 50) {
      nav.classList.remove('nav--transparent');
    } else {
      nav.classList.add('nav--transparent');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile Nav Toggle ─────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');
  if (!hamburger || !mobileNav) return;

  let open = false;

  hamburger.addEventListener('click', () => {
    open = !open;
    mobileNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';

    const [s1, s2, s3] = hamburger.querySelectorAll('span');
    if (open) {
      s1.style.transform = 'translateY(6px) rotate(45deg)';
      s2.style.opacity   = '0';
      s3.style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      s1.style.transform = '';
      s2.style.opacity   = '';
      s3.style.transform = '';
    }
  });

  mobileNav.querySelectorAll('.nav__mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      open = false;
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Hero Carousel ─────────────────────────────────────────── */
function initHeroCarousel() {
  const slides  = Array.from(document.querySelectorAll('.hero__slide'));
  const dots    = Array.from(document.querySelectorAll('.hero__dot'));
  const prevBtn = document.querySelector('.hero__nav-btn--prev');
  const nextBtn = document.querySelector('.hero__nav-btn--next');
  if (!slides.length) return;

  let current = 0;
  let timer   = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    const dot = dots[current];
    if (dot) {
      dot.classList.add('active');
      dot.setAttribute('aria-selected', 'true');
      dots.forEach((d, i) => {
        if (i !== current) d.setAttribute('aria-selected', 'false');
      });
    }
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAuto(); });
  });

  goTo(0);
  startAuto();
}

/* ── Scroll Reveal ─────────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  // Elements already in view (above fold) reveal immediately
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ── Active Nav Link ───────────────────────────────────────── */
function initActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ── Newsletter form (no-op, prevents page reload) ─────────── */
function initForms() {
  document.querySelectorAll('.footer__form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('.footer__input');
      if (input && input.value) {
        input.value = '';
        input.placeholder = 'Thank you — we\'ll be in touch!';
        setTimeout(() => { input.placeholder = 'Your email address'; }, 3000);
      }
    });
  });
}

/* ── Init ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initMobileNav();
  initHeroCarousel();
  initScrollReveal();
  initActiveNav();
  initForms();
});
