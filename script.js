/* ============================================================
   COCO LOCO — script.js
   Navbar scroll, mobile nav toggle, scroll animations, smooth scroll
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. Navbar: add `.scrolled` class on scroll ── */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Run once on page load in case the user starts mid-page
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* ── 2. Mobile hamburger toggle ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  function toggleMobileNav() {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMobileNav);

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  // Close mobile nav on outside click
  document.addEventListener('click', function (e) {
    if (
      navLinks.classList.contains('open') &&
      !navbar.contains(e.target)
    ) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });


  /* ── 3. IntersectionObserver for scroll-entrance animations ── */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once visible, no need to keep observing
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements immediately if IntersectionObserver not supported
    animatedElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* ── 4. Smooth scroll for anchor links (supplement to CSS scroll-behavior) ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    });
  });


  /* ── 5. Newsletter form handler ── */
  window.handleNewsletterSubmit = function (e) {
    e.preventDefault();
    const form  = e.target;
    const input = form.querySelector('.newsletter-input');
    const btn   = form.querySelector('.newsletter-btn');

    if (!input.value || !input.validity.valid) {
      input.focus();
      return;
    }

    // Simulate success state
    const originalText = btn.textContent;
    btn.textContent = 'Subscribed!';
    btn.disabled = true;
    btn.style.background = '#738a68';
    input.value = '';

    setTimeout(function () {
      btn.textContent = originalText;
      btn.disabled = false;
      btn.style.background = '';
    }, 3500);
  };

})();
