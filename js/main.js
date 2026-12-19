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

  // Update footer copyright year dynamically
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
