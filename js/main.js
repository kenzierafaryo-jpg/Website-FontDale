// =============================================
//  FONTDALE - Main JavaScript
//  Navigation, Scroll, Animations, Interactions
// =============================================

(function() {
  'use strict';

  // ---- HEADER SCROLL BEHAVIOR ----
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ---- MOBILE NAVIGATION ----
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function() {
      const isOpen = mobileNav.classList.contains('open');
      hamburger.classList.toggle('open', !isOpen);
      mobileNav.classList.toggle('open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- ACTIVE NAV LINK ----
  const navLinks = document.querySelectorAll('.main-nav .nav-link, .mobile-nav .nav-link');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href && href.split('/').pop() === currentPath) {
      link.classList.add('active');
    }
  });

  // ---- SCROLL TO TOP BUTTON ----
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ----
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function(el) {
      revealObserver.observe(el);
    });
  }

  // ---- PAGE HERO LOADED ----
  const pageHero = document.querySelector('.page-hero');
  if (pageHero) {
    requestAnimationFrame(function() {
      pageHero.classList.add('loaded');
    });
  }

  // ---- DIRECTORY FILTER ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tenantCards = document.querySelectorAll('.tenant-card');
  const noResults = document.querySelector('.no-results');

  if (filterBtns.length > 0) {
    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const category = btn.dataset.filter;
        let visibleCount = 0;

        tenantCards.forEach(function(card) {
          const cardCategory = card.dataset.category;
          const show = category === 'all' || cardCategory === category;
          card.style.display = show ? '' : 'none';
          if (show) visibleCount++;
        });

        if (noResults) {
          noResults.classList.toggle('visible', visibleCount === 0);
        }
      });
    });
  }

  // ---- DIRECTORY SEARCH ----
  const searchInput = document.querySelector('.filter-search-input');
  if (searchInput && tenantCards.length > 0) {
    searchInput.addEventListener('input', function() {
      const query = this.value.toLowerCase().trim();
      let visibleCount = 0;

      tenantCards.forEach(function(card) {
        const name = (card.querySelector('.tenant-card-name') || {}).textContent || '';
        const desc = (card.querySelector('.tenant-card-desc') || {}).textContent || '';
        const match = name.toLowerCase().includes(query) || desc.toLowerCase().includes(query);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      if (noResults) {
        noResults.classList.toggle('visible', visibleCount === 0);
      }
    });
  }

  // ---- EVENTS TABS ----
  const eventsTabs = document.querySelectorAll('.events-tab');
  const eventsTabPanels = document.querySelectorAll('.events-tab-panel');

  if (eventsTabs.length > 0) {
    eventsTabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        eventsTabs.forEach(function(t) { t.classList.remove('active'); });
        eventsTabPanels.forEach(function(p) { p.style.display = 'none'; });
        tab.classList.add('active');
        const target = document.getElementById(tab.dataset.tab);
        if (target) target.style.display = '';
      });
    });
  }

  // ---- HOME NEWSLETTER QUICK SUBSCRIBE ----
  const nlCTAForm = document.querySelector('.nl-cta-form');
  if (nlCTAForm) {
    nlCTAForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = nlCTAForm.querySelector('.nl-cta-input');
      const btn = nlCTAForm.querySelector('.nl-cta-btn');
      if (input && input.value.trim()) {
        btn.textContent = 'Subscribed!';
        btn.style.background = '#81C784';
        input.value = '';
        setTimeout(function() {
          btn.textContent = 'Subscribe';
          btn.style.background = '';
        }, 3000);
      }
    });
  }

  // ---- SMOOTH ANCHOR SCROLLING ----
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- COUNTER ANIMATION ----
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target) || parseInt(el.textContent);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    const startVal = 0;

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const current = Math.floor(startVal + (target - startVal) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function(c) { counterObserver.observe(c); });
  }

})();
