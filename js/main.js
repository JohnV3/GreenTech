/* ============================================================
   GreenTech Solutions — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ── Navbar scroll behavior ─────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile hamburger ───────────────────────────────────── */
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileNav = document.querySelector('.navbar__mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Active nav link ────────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__link, .navbar__mobile .navbar__link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  /* ── Scroll reveal ──────────────────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .timeline-item').forEach(el => revealObserver.observe(el));

  /* ── Hero carbon meter animation ───────────────────────── */
  const meterFill = document.querySelector('.hero__meter-fill');
  if (meterFill) {
    setTimeout(() => { meterFill.style.width = '72%'; }, 400);
  }

  /* ── Animated counters (stat-banner) ───────────────────── */
  function animateCounter(el, target, suffix = '') {
    const duration = 1600;
    const start = performance.now();
    const startVal = 0;
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(startVal + (target - startVal) * eased) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  /* ── Product / Blog filter ──────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        filterItems.forEach(item => {
          const match = filter === 'all' || item.dataset.category === filter;
          item.style.display = match ? '' : 'none';
          if (match) {
            item.style.animation = 'none';
            item.offsetHeight; // reflow
            item.style.animation = 'fadeInUp 0.45s ease both';
          }
        });
      });
    });
  }

  /* ── Product search ─────────────────────────────────────── */
  const searchInput = document.querySelector('.search-input');
  if (searchInput && filterItems.length) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      filterItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
      // Reset filter buttons
      filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
    });
  }

  /* ── Contact form validation ────────────────────────────── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const successMsg = contactForm.querySelector('.form-success');

    function validateField(input) {
      const errorEl = input.closest('.form-group')?.querySelector('.form-error');
      let valid = true;
      const val = input.value.trim();

      if (input.required && !val) {
        if (errorEl) { errorEl.textContent = 'This field is required.'; errorEl.classList.add('visible'); }
        input.setAttribute('aria-invalid', 'true');
        valid = false;
      } else if (input.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        if (errorEl) { errorEl.textContent = 'Please enter a valid email address.'; errorEl.classList.add('visible'); }
        input.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (errorEl) errorEl.classList.remove('visible');
        input.setAttribute('aria-invalid', 'false');
      }
      return valid;
    }

    // Live validation on blur
    contactForm.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') validateField(input);
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      contactForm.querySelectorAll('input[required], textarea[required], select[required]').forEach(input => {
        if (!validateField(input)) allValid = false;
      });
      if (allValid) {
        // Simulate form send
        const submitBtn = contactForm.querySelector('[type="submit"]');
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
        setTimeout(() => {
          successMsg.classList.add('visible');
          contactForm.reset();
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1200);
      }
    });
  }

  /* ── Newsletter form ─────────────────────────────────────── */
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const btn   = form.querySelector('.btn');
      if (!input.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        input.style.borderColor = '#e07070';
        setTimeout(() => input.style.borderColor = '', 2000);
        return;
      }
      const orig = btn.textContent;
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#52b788';
      input.value = '';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
      }, 3000);
    });
  });

  /* ── Accessibility bar ──────────────────────────────────── */
  // High contrast toggle
  const contrastBtn = document.getElementById('a11y-contrast');
  if (contrastBtn) {
    const stored = localStorage.getItem('gt-contrast') === 'true';
    if (stored) { document.documentElement.classList.add('high-contrast'); contrastBtn.setAttribute('aria-pressed', 'true'); }
    contrastBtn.addEventListener('click', () => {
      const on = document.documentElement.classList.toggle('high-contrast');
      contrastBtn.setAttribute('aria-pressed', on);
      localStorage.setItem('gt-contrast', on);
    });
  }

  // Font size toggle
  const fontBtn = document.getElementById('a11y-font');
  if (fontBtn) {
    const sizes = ['16px', '18px', '20px'];
    let sizeIdx = sizes.indexOf(localStorage.getItem('gt-font-size') || '16px');
    if (sizeIdx === -1) sizeIdx = 0;
    document.documentElement.style.fontSize = sizes[sizeIdx];
    fontBtn.addEventListener('click', () => {
      sizeIdx = (sizeIdx + 1) % sizes.length;
      document.documentElement.style.fontSize = sizes[sizeIdx];
      localStorage.setItem('gt-font-size', sizes[sizeIdx]);
      fontBtn.setAttribute('aria-pressed', sizeIdx > 0);
    });
  }

  /* ── Smooth dropdown (if present) ──────────────────────── */
  document.querySelectorAll('[data-dropdown-trigger]').forEach(trigger => {
    const target = document.querySelector(trigger.dataset.dropdownTrigger);
    if (!target) return;
    trigger.addEventListener('click', () => {
      const open = target.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', (e) => {
      if (!trigger.contains(e.target) && !target.contains(e.target)) {
        target.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ── Carbon calculator widget ───────────────────────────── */
  const calcForm = document.getElementById('carbon-calc');
  if (calcForm) {
    calcForm.addEventListener('input', () => {
      const energy = parseFloat(calcForm.energy?.value) || 0;
      const travel = parseFloat(calcForm.travel?.value) || 0;
      const waste  = parseFloat(calcForm.waste?.value)  || 0;
      // Simple estimation: energy (kWh) * 0.4 + travel (km) * 0.21 + waste (kg) * 2.53
      const total = ((energy * 0.4) + (travel * 0.21) + (waste * 2.53)).toFixed(1);
      const resultEl = document.getElementById('calc-result');
      if (resultEl) {
        resultEl.textContent = total;
        const bar = document.getElementById('calc-bar');
        if (bar) bar.style.width = Math.min((total / 500) * 100, 100) + '%';
      }
    });
  }

  /* ── Testimonial carousel ───────────────────────────────── */
  const carousel = document.querySelector('.testimonial-carousel');
  if (carousel) {
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const dots   = carousel.querySelectorAll('.carousel-dot');
    let current  = 0;
    let timer;

    function goTo(idx) {
      slides[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current]?.classList.add('active');
    }

    function startTimer() {
      timer = setInterval(() => goTo(current + 1), 5000);
    }

    function stopTimer() { clearInterval(timer); }

    goTo(0);
    startTimer();

    carousel.querySelector('.carousel-prev')?.addEventListener('click', () => { stopTimer(); goTo(current - 1); startTimer(); });
    carousel.querySelector('.carousel-next')?.addEventListener('click', () => { stopTimer(); goTo(current + 1); startTimer(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { stopTimer(); goTo(i); startTimer(); }));
  }

})();