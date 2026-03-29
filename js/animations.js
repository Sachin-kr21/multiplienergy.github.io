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
      var target    = parseFloat(el.getAttribute('data-count'));
      var suffix    = el.getAttribute('data-suffix') || '';
      var isDecimal = String(target).indexOf('.') !== -1;
      var duration  = 1800;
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
        '">&#10003;</div>',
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


  /* ==========================================================
     8. SCROLL PROGRESS BAR
     ========================================================== */
  (function initScrollProgress() {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.prepend(bar);

    function update() {
      var scrollTop  = window.scrollY;
      var docHeight  = document.documentElement.scrollHeight - window.innerHeight;
      var progress   = docHeight > 0 ? scrollTop / docHeight : 0;
      bar.style.transform = 'scaleX(' + progress + ')';
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  })();


  /* ==========================================================
     9. CUSTOM CURSOR
     ========================================================== */
  (function initCursor() {
    // Only on devices with fine pointer (mouse)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var dot  = document.createElement('div');
    var ring = document.createElement('div');
    dot.className  = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    var mouseX = 0, mouseY = 0;
    var ringX  = 0, ringY  = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = 'translate(calc(' + mouseX + 'px - 50%), calc(' + mouseY + 'px - 50%))';
    });

    // Smooth ring follow
    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = 'translate(calc(' + ringX + 'px - 50%), calc(' + ringY + 'px - 50%))';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover state on interactive elements
    var interactives = 'a, button, [role="button"], input, textarea, select, label, .option-card, .faq-question, .value-card, .product-card, .switch-step';
    document.querySelectorAll(interactives).forEach(function (el) {
      el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
      el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
    });
  })();


  /* ==========================================================
     10. BUTTON RIPPLE EFFECT
     ========================================================== */
  (function initRipple() {
    function createRipple(e) {
      var btn    = e.currentTarget;
      var rect   = btn.getBoundingClientRect();
      var size   = Math.max(rect.width, rect.height);
      var x      = e.clientX - rect.left - size / 2;
      var y      = e.clientY - rect.top  - size / 2;

      var ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.cssText = [
        'width: '  + size + 'px',
        'height: ' + size + 'px',
        'left: '   + x    + 'px',
        'top: '    + y    + 'px'
      ].join(';');

      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 600);
    }

    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('click', createRipple);
    });
  })();


  /* ==========================================================
     11. MAGNETIC BUTTONS
     ========================================================== */
  (function initMagnetic() {
    var magnets = document.querySelectorAll('.btn-accent, .nav-cta');

    magnets.forEach(function (btn) {
      var bounds = null;

      btn.addEventListener('mouseenter', function () {
        bounds = btn.getBoundingClientRect();
      });

      btn.addEventListener('mousemove', function (e) {
        if (!bounds) return;
        var cx = bounds.left + bounds.width  / 2;
        var cy = bounds.top  + bounds.height / 2;
        var dx = (e.clientX - cx) * 0.28;
        var dy = (e.clientY - cy) * 0.28;
        btn.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
        bounds = null;
      });
    });
  })();


  /* ==========================================================
     12. CARD TILT EFFECT
     ========================================================== */
  (function initTilt() {
    document.querySelectorAll('.tilt-card').forEach(function (card) {
      var rect = null;

      card.addEventListener('mouseenter', function () {
        rect = card.getBoundingClientRect();
        card.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease';
      });

      card.addEventListener('mousemove', function (e) {
        if (!rect) return;
        var cx   = rect.left + rect.width  / 2;
        var cy   = rect.top  + rect.height / 2;
        var dx   = (e.clientX - cx) / (rect.width  / 2);
        var dy   = (e.clientY - cy) / (rect.height / 2);
        var rotY =  dx * 6;
        var rotX = -dy * 6;
        card.style.transform = 'perspective(800px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateZ(8px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 0.4s ease, box-shadow 0.3s ease';
        card.style.transform  = '';
        rect = null;
      });
    });
  })();


  /* ==========================================================
     13. SPOTLIGHT CARDS
     ========================================================== */
  (function initSpotlight() {
    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x    = ((e.clientX - rect.left) / rect.width)  * 100;
        var y    = ((e.clientY - rect.top)  / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
      });
    });
  })();


  /* ==========================================================
     14. QUOTE FORM MULTI-STEP
     ========================================================== */
  (function initQuoteForm() {
    var form = document.querySelector('.quote-form-container');
    if (!form) return;

    var panels     = Array.from(form.querySelectorAll('.quote-step-panel'));
    var dots       = Array.from(document.querySelectorAll('.quote-step-dot'));
    var connectors = Array.from(document.querySelectorAll('.quote-step-connector'));
    var nextBtns   = Array.from(form.querySelectorAll('[data-next]'));
    var backBtns   = Array.from(form.querySelectorAll('[data-back]'));
    var success    = document.querySelector('.quote-success');
    var current    = 0;

    function goTo(index) {
      panels.forEach(function (p, i) { p.classList.toggle('active', i === index); });
      dots.forEach(function (d, i) {
        d.classList.remove('active', 'done');
        if (i < index) d.classList.add('done');
        else if (i === index) d.classList.add('active');
      });
      connectors.forEach(function (c, i) {
        c.classList.toggle('done', i < index);
      });
      current = index;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    nextBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (current < panels.length - 1) {
          goTo(current + 1);
        } else {
          // Submit — show success
          panels.forEach(function (p) { p.classList.remove('active'); });
          if (success) success.classList.add('active');
          dots.forEach(function (d) { d.classList.remove('active'); d.classList.add('done'); });
          connectors.forEach(function (c) { c.classList.add('done'); });
        }
      });
    });

    backBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (current > 0) goTo(current - 1);
      });
    });

    // Option card selection (radio button styled cards)
    document.querySelectorAll('.option-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var input = card.querySelector('input[type="radio"]');
        if (input) {
          input.checked = true;
          var group = document.querySelectorAll('.option-card input[name="' + input.name + '"]');
          group.forEach(function (r) {
            r.closest('.option-card').classList.remove('selected');
          });
          card.classList.add('selected');
        }
      });
    });

    // Initialize
    goTo(0);
  })();


  /* ==========================================================
     15. HOVER LINK UNDERLINE GROW (footer nav + main nav)
     ========================================================== */
  (function initLinkEffects() {
    // Handled purely via CSS; just trigger cursor-hover class for the custom cursor
    document.querySelectorAll('.footer-nav a, .nav-links a').forEach(function (a) {
      a.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
      a.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
    });
  })();

});
