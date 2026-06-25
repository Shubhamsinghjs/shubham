/* ============================================================
   PROFESSIONAL B&W PORTFOLIO — Advanced GSAP Animations
   ============================================================ */

gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin);

// ── LOADER ────────────────────────────────────────────────────
(function initLoader() {
  const countEl = document.getElementById('loader-count');
  const barEl = document.getElementById('loader-bar');
  const loader = document.getElementById('page-loader');
  let count = { val: 0 };

  gsap.to(count, {
    val: 100,
    duration: 2,
    ease: 'power2.inOut',
    onUpdate() {
      const v = Math.round(count.val);
      countEl.textContent = v;
      barEl.style.width = v + '%';
    },
    onComplete() {
      gsap.to(loader, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power3.inOut',
        delay: 0.1,
        onComplete: () => {
          loader.style.display = 'none';
          initAfterLoad();
        }
      });
    }
  });
})();

// ── CURSOR ────────────────────────────────────────────────────
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  gsap.set(dot, { x: mx, y: my });
});

(function ringFollow() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  gsap.set(ring, { x: rx, y: ry });
  requestAnimationFrame(ringFollow);
})();

document.querySelectorAll('a, button, .service-row, .project-card-h').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('link-hovered'));
  el.addEventListener('mouseleave', () => ring.classList.remove('link-hovered'));
});

// ── EVERYTHING AFTER LOADER ───────────────────────────────────
function initAfterLoad() {
  initNavbar();
  initHero();
  initScrollReveal();
  initAbout();
  initServices();
  initHorizontalScroll();
  initSkills();
  initContact();
  initCounters();
}

// ── NAVBAR ────────────────────────────────────────────────────
function initNavbar() {
  gsap.from('#navbar', { y: -60, opacity: 0, duration: 0.8, ease: 'power3.out' });

  const navLinks = document.querySelectorAll('.nav-center a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}`
        ? 'rgba(255,255,255,0.9)' : '';
    });
  });

  document.getElementById('hamburger')?.addEventListener('click', () => {
    const menu = document.querySelector('.nav-center');
    if (menu) {
      const open = menu.style.display === 'flex';
      Object.assign(menu.style, {
        display: open ? '' : 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: '70px', left: '0', right: '0',
        background: 'rgba(0,0,0,0.97)',
        padding: '40px 24px',
        gap: '24px',
        zIndex: '999',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      });
    }
  });
}

// ── HERO ─────────────────────────────────────────────────────
function initHero() {
  const tl = gsap.timeline({ delay: 0.1 });

  // Stagger the headline lines
  tl.to('.hero-headline .headline-line-inner', {
    y: 0,
    duration: 1.2,
    stagger: 0.12,
    ease: 'power4.out'
  })
  .from('.hero-name-tag', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.8')
  .from('.hero-top-bar', { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.8')
  .from('.hero-bottom .hero-stat', { y: 30, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' }, '-=0.4')
  .from('.hero-img-fixed', { x: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8');

  // Hero background text parallax
  gsap.to('.hero-bg-text', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Hero headline parallax on scroll
  gsap.to('.hero-main', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Hero image subtle parallax
  gsap.to('.hero-img-fixed img', {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
}

// ── SCROLL TEXT REVEALS (clip-path / translateY) ──────────────
function initScrollReveal() {
  // All .reveal-inner elements — line-by-line
  document.querySelectorAll('.reveal-inner').forEach((el, i) => {
    const parent = el.closest('section, .services-header, .process-header, .skills-header-row, .contact-headline');
    gsap.to(el, {
      y: 0,
      duration: 1.0,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top 88%',
      },
      delay: i * 0.06
    });
  });
}

// ── ABOUT ─────────────────────────────────────────────────────
function initAbout() {
  // Bio paragraphs
  gsap.from('#about .about-bio-block p', {
    y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-bio-block', start: 'top 80%' }
  });

  // Stats row
  gsap.from('.about-stat-item', {
    y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-stats-row', start: 'top 85%' }
  });

  // CTA
  gsap.from('.about-cta', {
    y: 20, opacity: 0, duration: 0.6, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-cta', start: 'top 90%' }
  });

  // Section number
  gsap.from('.section-num', {
    x: -20, opacity: 0, duration: 0.6, ease: 'power3.out',
    scrollTrigger: { trigger: '#about', start: 'top 80%' }
  });

  // About left image parallax
  gsap.to('.about-left img', {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true }
  });
}

// ── SERVICES ─────────────────────────────────────────────────
function initServices() {
  gsap.from('.service-row', {
    x: -60, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.services-list', start: 'top 80%' }
  });
}

// ── HORIZONTAL SCROLL (GSAP) ──────────────────────────────────
function initHorizontalScroll() {
  const track = document.getElementById('h-scroll-track');
  if (!track) return;

  const cards = track.querySelectorAll('.project-card-h');
  const totalCards = cards.length;

  // Only use GSAP horizontal scroll on wider screens
  if (window.innerWidth <= 960) return;

  const totalWidth = track.scrollWidth - window.innerWidth + 96;

  gsap.to(track, {
    x: -totalWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: '#projects-section',
      start: 'top top',
      end: () => '+=' + (totalWidth + window.innerHeight),
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    }
  });

  // Cards animate in as they enter view (within the scrub)
  cards.forEach((card, i) => {
    gsap.from(card, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#projects-section',
        start: () => `top+=${i * (track.scrollWidth / totalCards) * 0.15} top`,
        toggleActions: 'play none none none',
        containerAnimation: gsap.getTweensOf(track)[0]
      }
    });
  });
}

// ── PROCESS ──────────────────────────────────────────────────
(function initProcess() {
  gsap.from('.process-step', {
    y: 40, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.process-grid', start: 'top 80%' }
  });
})();

// ── SKILLS BARS ──────────────────────────────────────────────
function initSkills() {
  gsap.from('.skill-col', {
    y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
    scrollTrigger: { trigger: '.skills-cols', start: 'top 80%' }
  });

  document.querySelectorAll('.skill-item-bar').forEach(bar => {
    const pct = bar.dataset.pct;
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(bar, { width: pct + '%', duration: 1.4, ease: 'power3.out', delay: 0.1 })
    });
  });
}

// ── COUNTERS ─────────────────────────────────────────────────
function initCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target, duration: 2, ease: 'power2.out',
          onUpdate() { el.textContent = Math.round(obj.val) + suffix; }
        });
      }
    });
  });
}

// ── CONTACT ───────────────────────────────────────────────────
function initContact() {
  gsap.from('.contact-top', {
    y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
    scrollTrigger: { trigger: '#contact', start: 'top 80%' }
  });
  gsap.from('.contact-actions', {
    y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-actions', start: 'top 90%' },
    delay: 0.2
  });

  // Contact background text parallax
  gsap.to('.contact-bg-text', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // Form modal
  const formWrap = document.getElementById('contact-form-wrap');
  const openBtn = document.getElementById('open-form-btn');
  const closeBtn = document.getElementById('close-form-btn');
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const successEl = document.getElementById('form-success');
  const formContent = document.getElementById('form-content');

  openBtn?.addEventListener('click', () => formWrap.classList.add('open'));
  closeBtn?.addEventListener('click', () => formWrap.classList.remove('open'));
  formWrap?.addEventListener('click', e => { if (e.target === formWrap) formWrap.classList.remove('open'); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') formWrap.classList.remove('open');
  });

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Simulate AJAX — swap for Formspree/EmailJS/etc.
    await new Promise(r => setTimeout(r, 1800));

    formContent.style.display = 'none';
    successEl.classList.add('show');
    gsap.from('.form-success', { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' });

    setTimeout(() => {
      formWrap.classList.remove('open');
      setTimeout(() => {
        formContent.style.display = '';
        successEl.classList.remove('show');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message →';
        form.reset();
      }, 400);
    }, 3000);
  });
}

// ── SMOOTH SCROLL FOR ANCHORS ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    formWrapClose();
    gsap.to(window, { scrollTo: { y: t, offsetY: 0 }, duration: 1.4, ease: 'power4.inOut' });
  });
});

function formWrapClose() {
  document.getElementById('contact-form-wrap')?.classList.remove('open');
}

// ── SECTION LABELS FADE ───────────────────────────────────────
gsap.utils.toArray('.section-num, .services-sub, .projects-count').forEach(el => {
  gsap.from(el, {
    opacity: 0, y: 16, duration: 0.6, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%' }
  });
});

// ── PROCESS TITLE PARALLAX SCRUB ─────────────────────────────
gsap.to('.process-title', {
  xPercent: -3,
  ease: 'none',
  scrollTrigger: { trigger: '#process', start: 'top bottom', end: 'bottom top', scrub: true }
});
gsap.to('.skills-title', {
  xPercent: -3,
  ease: 'none',
  scrollTrigger: { trigger: '#skills', start: 'top bottom', end: 'bottom top', scrub: true }
});
