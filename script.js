/* =============================================
   HILL DRIVE — JavaScript
   Particles · Navbar · Slider · Scroll Animations
   ============================================= */

// ──────────────────────────────────────────────
// 1. PARTICLE CANVAS
// ──────────────────────────────────────────────
(function () {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createParticle() {
    return {
      x: randomBetween(0, W),
      y: randomBetween(0, H),
      r: randomBetween(0.5, 2.2),
      dx: randomBetween(-0.25, 0.25),
      dy: randomBetween(-0.4, -0.1),
      alpha: randomBetween(0.2, 0.8),
      color: Math.random() > 0.5 ? '#f97316' : '#c026d3',
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: 90 }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;

      p.x += p.dx;
      p.y += p.dy;

      // Respawn when off-screen
      if (p.y < -10 || p.x < -10 || p.x > W + 10) {
        particles[i] = createParticle();
        particles[i].y = H + 5;
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();


// ──────────────────────────────────────────────
// 2. NAVBAR — scroll class + hamburger menu
// ──────────────────────────────────────────────
(function () {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();


// ──────────────────────────────────────────────
// 3. SCREENSHOTS SLIDER
// ──────────────────────────────────────────────
(function () {
  const slides  = document.querySelectorAll('.slide');
  const dots    = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  let current = 0;
  let autoTimer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); resetAuto(); });
  });

  // Swipe support on mobile
  let touchStartX = 0;
  const slider = document.getElementById('screenshots-slider');

  slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  slider.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {
      goTo(diff < 0 ? current + 1 : current - 1);
      resetAuto();
    }
  }, { passive: true });

  startAuto();
})();


// ──────────────────────────────────────────────
// 4. SCROLL-TRIGGERED ANIMATIONS
// ──────────────────────────────────────────────
(function () {
  // Add animate-on-scroll class to elements we want animated
  const targets = [
    ...document.querySelectorAll('.feature-card'),
    ...document.querySelectorAll('.section-header'),
    document.querySelector('.download-content'),
  ].filter(Boolean);

  targets.forEach(el => el.classList.add('animate-on-scroll'));

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(el => io.observe(el));

  // Steps animation
  const steps = document.querySelectorAll('.step');
  const stepsIO = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          stepsIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  steps.forEach(s => stepsIO.observe(s));
})();


// ──────────────────────────────────────────────
// 5. HERO PHONE — cycle screenshots
// ──────────────────────────────────────────────
(function () {
  const screenshots = ['images/screenshot1.png', 'images/screenshot2.png', 'images/screenshot3.png'];
  const phoneSS = document.getElementById('phone-ss');
  let idx = 0;

  setInterval(() => {
    phoneSS.style.opacity = '0';
    phoneSS.style.transform = 'scale(1.04)';
    setTimeout(() => {
      idx = (idx + 1) % screenshots.length;
      phoneSS.src = screenshots[idx];
      phoneSS.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      phoneSS.style.opacity = '1';
      phoneSS.style.transform = 'scale(1)';
    }, 400);
  }, 3500);

  Object.assign(phoneSS.style, {
    transition: 'opacity 0.6s ease, transform 0.6s ease',
    opacity: '1',
    transform: 'scale(1)',
  });
})();


// ──────────────────────────────────────────────
// 6. DOWNLOAD BUTTON — pulse & click effect
// ──────────────────────────────────────────────
(function () {
  const downloadBtn = document.getElementById('main-download-btn');
  if (!downloadBtn) return;

  downloadBtn.addEventListener('click', function (e) {
    // Ripple effect
    const ripple = this.querySelector('.btn-download-ripple');
    ripple.style.opacity = '1';
    setTimeout(() => { ripple.style.opacity = '0'; }, 600);
  });
})();


// ──────────────────────────────────────────────
// 7. SMOOTH ACTIVE NAV HIGHLIGHT
// ──────────────────────────────────────────────
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.style.color = '';
            link.style.background = '';
          });
          const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (active) {
            active.style.color = '#f97316';
          }
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => io.observe(s));
})();
