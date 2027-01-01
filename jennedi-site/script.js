document.addEventListener('DOMContentLoaded', () => {
  // ----- Theme -----
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const savedTheme = localStorage.getItem('jennedi-theme') || 'light';
  if (savedTheme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    if (themeBtn) themeBtn.textContent = '☀';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        themeBtn.textContent = '☾';
        localStorage.setItem('jennedi-theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        themeBtn.textContent = '☀';
        localStorage.setItem('jennedi-theme', 'dark');
      }
    });
  }

  // ----- Language -----
  const body = document.body;
  const langBtn = document.getElementById('langBtn');
  const savedLang = localStorage.getItem('jennedi-lang') || 'ar';
  const applyLang = (lang) => {
    if (lang === 'en') {
      body.classList.add('lang-en');
      document.documentElement.setAttribute('lang', 'en');
      document.documentElement.setAttribute('dir', 'ltr');
      if (langBtn) langBtn.textContent = 'ع';
    } else {
      body.classList.remove('lang-en');
      document.documentElement.setAttribute('lang', 'ar');
      document.documentElement.setAttribute('dir', 'rtl');
      if (langBtn) langBtn.textContent = 'EN';
    }
    localStorage.setItem('jennedi-lang', lang);
  };
  applyLang(savedLang);
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = body.classList.contains('lang-en') ? 'ar' : 'en';
      applyLang(next);
    });
  }

  // ----- Mobile menu -----
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // ----- GSAP (light) -----
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  if (document.querySelector('.hero-content')) {
    gsap.from('.hero-content > *', {
      y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out', delay: 0.1
    });
    gsap.from('.hero-frame', {
      scale: 0.92, opacity: 0, duration: 0.9, ease: 'power2.out', delay: 0.2
    });
  }

  // Page hero
  if (document.querySelector('.page-hero')) {
    gsap.from('.page-hero > *', {
      y: 18, opacity: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out'
    });
  }

  // Arch cards
  gsap.utils.toArray('.arch-card').forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 92%' },
      y: 28, opacity: 0, duration: 0.55, delay: (i % 4) * 0.06, ease: 'power2.out'
    });
  });

  // Service rows
  gsap.utils.toArray('.svc-row').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 90%' },
      y: 32, opacity: 0, duration: 0.6, ease: 'power2.out'
    });
  });

  // About
  if (document.querySelector('.about-layout')) {
    gsap.from('.about-photo', {
      scrollTrigger: { trigger: '.about-layout', start: 'top 85%' },
      scale: 0.94, opacity: 0, duration: 0.7, ease: 'power2.out'
    });
    gsap.from('.about-copy > *', {
      scrollTrigger: { trigger: '.about-layout', start: 'top 85%' },
      y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out'
    });
  }

  // Contact boxes
  gsap.utils.toArray('.contact-box').forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 90%' },
      y: 24, opacity: 0, duration: 0.5, delay: i * 0.08, ease: 'power2.out'
    });
  });

  // CTA
  if (document.querySelector('.cta-simple')) {
    gsap.from('.cta-simple > *', {
      scrollTrigger: { trigger: '.cta-simple', start: 'top 88%' },
      y: 18, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out'
    });
  }
});
