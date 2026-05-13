/* ============================================================
   SP PRODUCTION — Main JavaScript
   ============================================================ */

'use strict';

/* ── Header scroll behavior ─────────────────────────────────── */
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ── Burger menu ────────────────────────────────────────────── */
const burger = document.querySelector('.burger');
const mobileNav = document.querySelector('.mobile-nav');
if (burger && mobileNav) {
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mobileNav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Active nav link ─────────────────────────────────────────── */
(function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ── Scroll reveal ──────────────────────────────────────────── */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(el => observer.observe(el));
})();

/* ── Horizontal scroll ──────────────────────────────────────── */
(function initHorizontalScroll() {
  const section = document.querySelector('.hscroll-section');
  if (!section) return;

  const sticky = section.querySelector('.hscroll-sticky');
  const track = section.querySelector('.hscroll-track');
  const progressFill = section.querySelector('.hscroll-progress-fill');
  if (!track) return;

  const slides = track.querySelectorAll('.hscroll-slide');
  const slideCount = slides.length;

  // Mobile: disable horizontal scroll
  if (window.matchMedia('(max-width: 768px)').matches) {
    // On mobile, convert to vertical stacked layout
    section.style.height = 'auto';
    if (sticky) {
      sticky.style.position = 'static';
      sticky.style.height = 'auto';
    }
    track.style.flexDirection = 'column';
    slides.forEach(s => {
      s.style.width = '100%';
      s.style.height = '80svh';
      s.style.minHeight = '480px';
      s.style.flexShrink = '0';
    });
    return;
  }

  // Set section height to enable scroll
  section.style.height = `${slideCount * 100}vh`;

  function update() {
    const rect = section.getBoundingClientRect();
    const sectionH = section.offsetHeight;
    const viewH = window.innerHeight;
    const scrollable = sectionH - viewH;
    const scrolled = Math.max(0, Math.min(-rect.top, scrollable));
    const progress = scrolled / scrollable;

    const translateX = progress * (slideCount - 1) * 100;
    track.style.transform = `translateX(-${translateX}vw)`;

    if (progressFill) {
      progressFill.style.width = `${progress * 100}%`;
    }

    // Animate slide content on approach
    const currentIdx = Math.floor(progress * (slideCount - 1) + 0.3);
    slides.forEach((slide, i) => {
      const content = slide.querySelector('.hscroll-slide-content');
      if (!content) return;
      if (i === currentIdx) {
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
      } else {
        content.style.opacity = '0';
        content.style.transform = 'translateY(20px)';
      }
    });
  }

  // Init content styles
  section.querySelectorAll('.hscroll-slide-content').forEach((el, i) => {
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    if (i !== 0) { el.style.opacity = '0'; el.style.transform = 'translateY(20px)'; }
  });

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ── Catalog filter ─────────────────────────────────────────── */
(function initCatalogFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;

      document.querySelectorAll('.catalog-card').forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ── Gallery filter ─────────────────────────────────────────── */
(function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;

      document.querySelectorAll('.gallery-item').forEach(item => {
        if (cat === 'all' || item.dataset.cat === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();

/* ── Lightbox ───────────────────────────────────────────────── */
(function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;
  const lbImg = lightbox.querySelector('img');
  const lbClose = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('.gallery-item[data-src]').forEach(item => {
    item.addEventListener('click', () => {
      lbImg.src = item.dataset.src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLb() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (lbClose) lbClose.addEventListener('click', closeLb);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLb();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLb();
  });
})();

/* ── Form multi-step ────────────────────────────────────────── */
(function initFormSubmit() {
  const forms = document.querySelectorAll('form.sp-form');
  forms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (btn) {
        btn.textContent = 'Demande envoyée ✓';
        btn.disabled = true;
        btn.style.background = 'rgba(216,179,106,0.3)';
        btn.style.color = 'var(--champagne)';
      }
      // Scroll to top of form
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ── Parallax (hero image) ──────────────────────────────────── */
(function initParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;
  if (window.matchMedia('(max-width: 768px)').matches) return;

  window.addEventListener('scroll', () => {
    parallaxEls.forEach(el => {
      const factor = parseFloat(el.dataset.parallax) || 0.3;
      const rect = el.closest('section')?.getBoundingClientRect();
      if (!rect) return;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * factor;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
})();

/* ── Hero entry animation ────────────────────────────────────── */
(function initHeroAnim() {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent) return;
  const children = heroContent.querySelectorAll('.hero-badges, .hero-title, .hero-subtitle, .hero-actions');
  children.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.9s ${0.2 + i * 0.15}s cubic-bezier(0.16,1,0.3,1), transform 0.9s ${0.2 + i * 0.15}s cubic-bezier(0.16,1,0.3,1)`;
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      children.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });
})();

/* ── Video lazy load / pause offscreen ──────────────────────── */
(function initVideoObs() {
  if (!('IntersectionObserver' in window)) return;
  const videos = document.querySelectorAll('video[data-lazy]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const v = entry.target;
        if (!v.src && v.dataset.src) {
          v.src = v.dataset.src;
        }
        v.play().catch(() => {});
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.1 });
  videos.forEach(v => obs.observe(v));
})();
