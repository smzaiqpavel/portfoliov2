/* ============================================
   main.js — Dark/light toggle, smooth scroll,
   active nav, back-to-top, mobile menu
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Tabler icons are CSS-based webfont — no JS init needed

  // ---------- Theme Toggle ----------
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'light') html.removeAttribute('data-theme');

 if (themeToggle) {
    let themeAnimating = false;

    themeToggle.addEventListener('click', () => {
      if (themeAnimating) return;
      themeAnimating = true;

      const isDark = html.getAttribute('data-theme') === 'dark';
      const slide = document.getElementById('theme-slide');

      // Color matches the incoming theme
      slide.style.background = isDark ? '#0f1b61' : '#0d0e1a';

      // Reset
      slide.classList.remove('slide-through');
      void slide.offsetWidth;

      // Single slide: right → cover → left
      slide.classList.add('slide-through');

      // Switch theme at the exact midpoint (45% of 850ms)
      setTimeout(() => {
        if (isDark) {
          html.removeAttribute('data-theme');
          localStorage.setItem('theme', 'light');
        } else {
          html.setAttribute('data-theme', 'dark');
          localStorage.setItem('theme', 'dark');
        }
      }, 385);

      // Cleanup after animation ends
      setTimeout(() => {
        slide.classList.remove('slide-through');
        themeAnimating = false;
      }, 880);
    });
  }

  // ---------- Smooth Scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        // Close mobile menu if open
        closeMobileMenu();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Sticky Navbar ----------
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero');

  function handleScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ---------- Scroll Spy (Active Nav) ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section], .mobile-nav-link[data-section]');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-30% 0px -70% 0px' }
  );

  sections.forEach(section => spyObserver.observe(section));

  // ---------- Back to Top ----------
  const backToTop = document.getElementById('back-to-top');

  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', handleBackToTop, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Mobile Menu ----------
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (hamburger) hamburger.classList.remove('open');
    if (mobileMenu) mobileMenu.classList.remove('open');
  }

  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (
      mobileMenu &&
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      e.target !== hamburger
    ) {
      closeMobileMenu();
    }
  });

  // ---------- Filter Tab ARIA ----------
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.setAttribute('aria-pressed', 'false'));
      tab.setAttribute('aria-pressed', 'true');
    });
  });

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
