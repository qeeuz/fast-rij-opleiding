/* Fast Rij Opleiding — Vanilla JS (minimal & accessible) */
(function () {
  'use strict';

  // Mobile navigation toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (toggle && nav) {
    const iconMenu = toggle.querySelector('.icon-menu');
    const iconClose = toggle.querySelector('.icon-close');

    function setNavState(isOpen) {
      nav.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Menu sluiten' : 'Menu openen');
      if (iconMenu && iconClose) {
        iconMenu.toggleAttribute('hidden', isOpen);
        iconClose.toggleAttribute('hidden', !isOpen);
      }
    }

    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.contains('is-open');
      setNavState(!isOpen);
    });

    // Close menu on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNavState(false);
        toggle.focus();
      }
    });

    // Close menu when clicking a link inside the nav
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (nav.classList.contains('is-open')) {
          setNavState(false);
        }
      });
    });

    // Close menu when resizing back to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && nav.classList.contains('is-open')) {
        setNavState(false);
      }
    });
  }

  // Place NL | EN switcher beside the hamburger button on mobile
  const langSwitch = document.querySelector('.lang-switch');
  const headerInner = document.querySelector('.header-inner');
  const navCta = document.querySelector('.site-nav .nav-cta');

  if (langSwitch && headerInner && toggle && nav && navCta) {
    function positionLangSwitch() {
      if (window.innerWidth <= 860) {
        if (langSwitch.parentElement !== headerInner) {
          headerInner.insertBefore(langSwitch, toggle);
        }
      } else if (langSwitch.parentElement !== nav) {
        nav.insertBefore(langSwitch, navCta);
      }
    }

    positionLangSwitch();
    window.addEventListener('resize', positionLangSwitch);
  }

  // Update footer copyright year dynamically
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Subtle one-time scroll reveal with Intersection Observer
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealSelectors = [
    'main .section-header',
    'main .facts-row .fact-item',
    'main .service-item',
    'main .package-card',
    'main .topic-row',
    'main .steps-list li',
    'main .faq-item',
    'main .split > *',
    'main .split-narrow-wide > *',
    'main .contact-grid > *',
    'main .table-wrap',
    'main .notice-box',
    'main .cta-strip-inner',
    'main .prose > *'
  ];

  const revealTargets = Array.from(document.querySelectorAll(revealSelectors.join(',')));

  if (revealTargets.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px'
      }
    );

    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
