/* ============================================================
   MULTIPLI ENERGY — ANIMATIONS & INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ==========================================================
     1. NAV SCROLL
     ========================================================== */
  (function initNavScroll() {
    var nav = document.querySelector('.nav');
    if (!nav) return;

    function onScroll() {
      if (window.scrollY > 20) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load in case page is already scrolled
  })();


  /* ==========================================================
     2. HAMBURGER MENU
     ========================================================== */
  (function initHamburger() {
    var hamburger = document.querySelector('.nav-hamburger');
    var navLinks  = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      navLinks.classList.toggle('open');
      var isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // Close when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  })();


  /* ==========================================================
     3. SCROLL REVEAL
     ========================================================== */
  (function initScrollReveal() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  })();


  /* ==========================================================
     4. COUNTER ANIMATION
     ========================================================== */
  (function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function animateCounter(el) {
      var target   = parseFloat(el.getAttribute('data-count'));
      var suffix   = el.getAttribute('data-suffix') || '';
      var isDecimal = String(target).indexOf('.') !== -1;
      var duration = 1800;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed  = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased    = easeOutCubic(progress);
        var current  = eased * target;

        if (isDecimal) {
          el.textContent = current.toFixed(1) + suffix;
        } else {
          el.textContent = Math.round(current) + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          // Ensure exact final value
          el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
        }
      }

      requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) {
      observer.observe(el);
    });
  })();


  /* ==========================================================
     5. PARALLAX HERO
     ========================================================== */
  (function initParallax() {
    var parallaxEls = document.querySelectorAll('[data-parallax]');
    if (!parallaxEls.length) return;

    function onScroll() {
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.3;
        el.style.transform = 'translateY(' + (window.scrollY * speed) + 'px)';
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  })();


  /* ==========================================================
     6. FAQ ACCORDION
     ========================================================== */
  (function initFaq() {
    var questions = document.querySelectorAll('.faq-question');
    if (!questions.length) return;

    function closeAll() {
      questions.forEach(function (q) {
        q.setAttribute('aria-expanded', 'false');
        var answer = q.closest('.faq-item') && q.closest('.faq-item').querySelector('.faq-answer');
        if (answer) {
          answer.classList.remove('open');
        }
      });
    }

    function openQuestion(q) {
      q.setAttribute('aria-expanded', 'true');
      var item   = q.closest('.faq-item');
      var answer = item && item.querySelector('.faq-answer');
      if (answer) {
        answer.classList.add('open');
      }
    }

    questions.forEach(function (q) {
      q.addEventListener('click', function () {
        var wasOpen = q.getAttribute('aria-expanded') === 'true';
        closeAll();
        if (!wasOpen) {
          openQuestion(q);
        }
      });
    });

    // Initialize: open any question already marked as expanded
    questions.forEach(function (q) {
      if (q.getAttribute('aria-expanded') === 'true') {
        var item   = q.closest('.faq-item');
        var answer = item && item.querySelector('.faq-answer');
        if (answer) {
          answer.classList.add('open');
        }
      }
    });
  })();


  /* ==========================================================
     7. CONTACT FORM SUBMIT
     ========================================================== */
  (function initContactForm() {
    var form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var thankYou = document.createElement('div');
      thankYou.style.cssText = [
        'text-align: center',
        'padding: 3rem 2rem',
        'animation: fadeUp 0.6s ease-out both'
      ].join(';');

      thankYou.innerHTML = [
        '<div style="',
          'width: 56px;',
          'height: 56px;',
          'background: var(--accent-dim);',
          'border: 1px solid var(--accent);',
          'border-radius: 999px;',
          'display: flex;',
          'align-items: center;',
          'justify-content: center;',
          'margin: 0 auto 1.5rem;',
          'color: var(--accent);',
          'font-size: 1.5rem;',
        '">✓</div>',
        '<h3 style="',
          'font-family: Bebas Neue, sans-serif;',
          'font-size: 2rem;',
          'letter-spacing: 0.05em;',
          'color: var(--text);',
          'margin-bottom: 0.75rem;',
        '">Message Received</h3>',
        '<p style="',
          'color: var(--text-dim);',
          'max-width: 380px;',
          'margin: 0 auto;',
          'line-height: 1.7;',
          'font-size: 0.95rem;',
        '">',
          'Thank you for reaching out. A member of the Multipli Energy team will be in touch with you shortly.',
        '</p>'
      ].join('');

      // Replace form contents with thank you message
      while (form.firstChild) {
        form.removeChild(form.firstChild);
      }
      form.appendChild(thankYou);
    });
  })();

});
