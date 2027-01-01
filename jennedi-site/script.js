/* روابط السوشيال ميديا: غيّري الرابط هنا فقط ويتحدّث في كل صفحات الموقع */
const SOCIAL = {
  instagram: 'https://www.instagram.com/jenne.di/',
  tiktok: 'https://www.tiktok.com/@jennedihairbeaut',
  facebook: 'https://www.facebook.com/profile.php?id=61598045893470',
  // رابط سناب الحالي عام. استبدليه برابط الحساب: https://www.snapchat.com/add/USERNAME
  snapchat: 'https://www.snapchat.com/web'
};

document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const body = document.body;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = hasGsap && !calm;
  const isRtl = () => root.dir === 'rtl';
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  $$('[data-social]').forEach(a => { if (SOCIAL[a.dataset.social]) a.href = SOCIAL[a.dataset.social]; });

  // ----- Theme -----
  $('#themeBtn')?.addEventListener('click', () => {
    const dark = root.getAttribute('data-theme') !== 'dark';
    dark ? root.setAttribute('data-theme', 'dark') : root.removeAttribute('data-theme');
    store.set('jennedi-theme', dark ? 'dark' : 'light');
  });

  // ----- Language -----
  const langBtn = $('#langBtn');
  const applyLang = (lang) => {
    const en = lang === 'en';
    body.classList.toggle('lang-en', en);
    root.lang = en ? 'en' : 'ar';
    root.dir = en ? 'ltr' : 'rtl';
    if (langBtn) {
      langBtn.textContent = en ? 'ع' : 'EN';
      langBtn.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
    }
    store.set('jennedi-lang', lang);
  };
  applyLang(store.get('jennedi-lang') || 'ar');

  // ----- Navbar and mobile menu -----
  const navbar = $('.navbar');
  const onScroll = () => navbar?.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = $('#menuToggle');
  const panel = $('#navLinks');
  const setMenu = (open) => {
    if (!toggle || !panel) return;
    panel.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    body.style.overflow = open ? 'hidden' : '';
    if (open && motion) {
      gsap.fromTo(panel.querySelectorAll('.nav-links a, .nav-extra > *'),
        { x: isRtl() ? 36 : -36, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'all' });
    }
  };
  toggle?.addEventListener('click', () => setMenu(!panel.classList.contains('open')));
  panel?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && panel?.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

  // ----- Mobile booking bar: appears once the hero buttons are gone -----
  const bar = $('#bookBar');
  const heroActions = $('#heroActions');
  if (bar) {
    if (heroActions) {
      new IntersectionObserver(([en]) => bar.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0)).observe(heroActions);
    } else bar.classList.add('show');
  }

  // ----- Service symbols: each one moves the way its service works -----
  const play = {
    color: s => gsap.from(s.querySelectorAll('.p-strand'), { scaleX: 0, transformOrigin: '100% 50%', duration: 0.9, stagger: 0.1, ease: 'power3.out' }),
    styling: s => gsap.timeline()
      .fromTo(s.querySelector('.p-braid'), { rotation: -7, svgOrigin: '32 7' }, { rotation: 7, svgOrigin: '32 7', duration: 0.4, yoyo: true, repeat: 2, ease: 'sine.inOut' })
      .to(s.querySelector('.p-braid'), { rotation: 0, svgOrigin: '32 7', duration: 0.5, ease: 'back.out(2)' })
      .from(s.querySelectorAll('.p-pearl'), { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.1, ease: 'back.out(3)' }, 0),
    treatments: s => gsap.timeline()
      .fromTo(s.querySelector('.p-flame'), { scaleY: 0.75, scaleX: 1.08, transformOrigin: '50% 100%' }, { scaleY: 1, scaleX: 1, transformOrigin: '50% 100%', duration: 1.1, ease: 'elastic.out(1,.35)' })
      .fromTo(s.querySelector('.p-flake'), { rotation: -120, svgOrigin: '46 34' }, { rotation: 0, svgOrigin: '46 34', duration: 1.3, ease: 'power3.out' }, 0),
    cut: s => gsap.timeline({ repeat: 1 })
      .to(s.querySelector('.p-bladeA'), { rotation: -22, svgOrigin: '32 27.3', duration: 0.18, ease: 'power2.in' })
      .to(s.querySelector('.p-bladeB'), { rotation: 22, svgOrigin: '32 27.3', duration: 0.18, ease: 'power2.in' }, 0)
      .to(s.querySelectorAll('.p-bladeA,.p-bladeB'), { rotation: 0, svgOrigin: '32 27.3', duration: 0.3, ease: 'power2.out' }),
    blowdry: s => gsap.timeline()
      .fromTo(s.querySelectorAll('.p-air'), { x: -7, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, repeat: 2, ease: 'power1.out' })
      .fromTo(s.querySelector('.p-dryer'), { rotation: -5, svgOrigin: '24 50' }, { rotation: 0, svgOrigin: '24 50', duration: 1.1, ease: 'elastic.out(1,.4)' }, 0),
    detox: s => gsap.timeline()
      .fromTo(s.querySelector('.p-drop'), { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.in' })
      .fromTo(s.querySelector('.p-liquid'), { y: 3 }, { y: 0, duration: 0.9, ease: 'elastic.out(1.4,.3)' }),
    browlash: s => gsap.timeline()
      .fromTo(s.querySelector('.p-brow'), { y: 6 }, { y: 0, duration: 0.8, ease: 'back.out(2.5)' })
      .fromTo(s.querySelector('.p-lash'), { scaleY: 0.3, transformOrigin: '50% 100%' }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.8, ease: 'back.out(2)' }, 0.1),
    lashes: s => gsap.fromTo(s.querySelectorAll('.p-lash path'), { scaleY: 0.2, transformOrigin: '50% 0%' }, { scaleY: 1, transformOrigin: '50% 0%', duration: 0.6, stagger: 0.04, ease: 'back.out(2)' })
  };
  const running = new WeakMap();
  const playShape = (host) => {
    const svg = host?.querySelector('.badge .shape');
    const key = svg && [...svg.classList].find(c => c.startsWith('shape-'))?.slice(6);
    if (!motion || !play[key] || running.get(svg)?.isActive()) return;
    running.set(svg, play[key](svg));
  };
  $$('.card, .svc-row').forEach(c => c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') playShape(c); }));

  // ----- Color explorer -----
  const tabs = $$('.shade-tabs [role="tab"]');
  let shade = tabs[0]?.dataset.shade;
  let wipe;
  const showShade = (key) => {
    if (key === shade) return;
    const from = tabs.findIndex(b => b.dataset.shade === shade);
    const to = tabs.findIndex(b => b.dataset.shade === key);
    const prev = $(`.shade-stage img[data-shade="${shade}"]`);
    const next = $(`.shade-stage img[data-shade="${key}"]`);
    shade = key;
    tabs.forEach(b => {
      const on = b.dataset.shade === key;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    $$('.shade-panel').forEach(p => { p.hidden = p.dataset.shade !== key; });
    if (wipe) wipe.progress(1);
    if (!motion) { prev.classList.remove('on'); next.classList.add('on'); return; }
    // the new color is combed along the strand, in the direction of the chosen tab
    const fromLeft = isRtl() ? to < from : to > from;
    const hiddenClip = fromLeft ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
    next.classList.add('on');
    wipe = gsap.timeline({ onComplete() { prev.classList.remove('on'); gsap.set([prev, next], { clearProps: 'all' }); } })
      .set(next, { zIndex: 2 })
      .fromTo(next, { clipPath: hiddenClip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut' })
      .fromTo(next, { scale: 1.08 }, { scale: 1, duration: 1.1, ease: 'power3.out' }, 0)
      .from($(`#shade-${key}`).children, { x: fromLeft ? -18 : 18, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'all' }, 0.25);
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => showShade(b.dataset.shade));
    b.addEventListener('keydown', e => {
      const step = { ArrowLeft: isRtl() ? 1 : -1, ArrowRight: isRtl() ? -1 : 1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const n = tabs[(i + step + tabs.length) % tabs.length];
      n.focus();
      showShade(n.dataset.shade);
    });
  });

  // ----- Services carousel (mobile) -----
  const cards = $('#cards');
  const rail = $$('#rail button');
  if (cards && rail.length) {
    rail[0].setAttribute('aria-current', 'true');
    rail.forEach(b => b.addEventListener('click', () => {
      const c = document.getElementById(b.dataset.to);
      const pad = parseFloat(getComputedStyle(cards).paddingInlineStart);
      const a = c.getBoundingClientRect(), v = cards.getBoundingClientRect();
      cards.scrollBy({ left: isRtl() ? a.right - (v.right - pad) : a.left - (v.left + pad), behavior: calm ? 'auto' : 'smooth' });
    }));
    let current = rail[0].dataset.to, tick;
    cards.addEventListener('scroll', () => {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(() => {
        const v = cards.getBoundingClientRect();
        const atEnd = Math.abs(cards.scrollLeft) + cards.clientWidth >= cards.scrollWidth - 4;
        const edge = c => Math.abs(isRtl() ? v.right - c.getBoundingClientRect().right : c.getBoundingClientRect().left - v.left);
        const all = $$('.card', cards);
        const near = atEnd ? all[all.length - 1] : all.reduce((m, c) => (edge(c) < edge(m) ? c : m));
        if (near.id === current) return;
        current = near.id;
        rail.forEach(b => b.dataset.to === current ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
        playShape(near);
      });
    }, { passive: true });
  }

  // ----- FAQ: smooth open and close -----
  $$('.faq details').forEach(d => {
    const ans = $('.ans', d);
    $('summary', d).addEventListener('click', e => {
      if (!motion) return;
      e.preventDefault();
      const closing = d.open && !d.classList.contains('closing');
      gsap.killTweensOf(ans);
      d.classList.toggle('closing', closing);
      if (!d.open) { d.open = true; gsap.set(ans, { height: 0 }); }
      gsap.to(ans, {
        height: closing ? 0 : 'auto', duration: 0.4, ease: 'power3.inOut',
        onComplete() {
          if (closing) { d.open = false; d.classList.remove('closing'); }
          gsap.set(ans, { clearProps: 'height' });
          ScrollTrigger.refresh();
        }
      });
    });
  });

  // The vertical strand on mobile follows the real height of the steps
  const track = $('.steps-track');
  const sizeTrack = () => {
    const n = track && $$('.n', track);
    if (n?.length) track.style.setProperty('--track', `${n[2].getBoundingClientRect().top - n[0].getBoundingClientRect().top + 40}px`);
  };
  sizeTrack();
  addEventListener('resize', sizeTrack);
  document.fonts?.ready.then(() => { sizeTrack(); if (hasGsap) ScrollTrigger.refresh(); });

  langBtn?.addEventListener('click', () => {
    applyLang(body.classList.contains('lang-en') ? 'ar' : 'en');
    if (cards) cards.scrollLeft = 0;
    sizeTrack();
    if (hasGsap) ScrollTrigger.refresh();
  });

  // ===== Scroll and entrance motion. Skipped for visitors who ask for less motion. =====
  if (!motion) return;
  const mm = gsap.matchMedia();

  // Hero: the lettering rises, then light runs along the hair
  if ($('.hero')) {
    const sheen = () => gsap.fromTo('.hero-sheen i', { xPercent: -130, skewX: -18 }, { xPercent: 420, skewX: -18, duration: 2.2, ease: 'sine.inOut' });
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('.hero-media picture', { scale: 1.12, transformOrigin: '75% 60%', duration: 1.8 }, 0)
      .from('.hero .line > span', { yPercent: 115, duration: 1.1, stagger: 0.14 }, 0.1)
      .from('.hero-desc, .hero-actions, .hero-facts', { opacity: 0, y: 16, duration: 0.7, stagger: 0.1 }, 0.55)
      .add(sheen(), 0.9);
    $('.hero').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !gsap.isTweening('.hero-sheen i')) sheen(); });
    mm.add('(min-width: 861px)', () => {
      gsap.to('.hero-media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
  }

  // Statement: words fill in as you read
  $$('.words').forEach(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
    gsap.fromTo(p.children, { opacity: 0.22 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.statement', start: 'top 72%', end: 'bottom 62%', scrub: 0.4 }
    });
  });

  // Color explorer: first strand is revealed along its length
  if ($('.shade-stage')) {
    gsap.from('.shade-stage', {
      clipPath: 'inset(0% 0% 0% 100% round 28px)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath',
      scrollTrigger: { trigger: '.shade-box', start: 'top 78%', once: true }
    });
    ScrollTrigger.create({ trigger: '.shades', start: 'top 75%', once: true, onEnter: () => playShape($('.shades .sec-head')) });
  }

  // Cards: photo opens from its middle, the disc lands, its symbol performs
  const reveal = (el, photo, i) => {
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 84%', once: true }, delay: i * 0.1 })
      .from(photo, { clipPath: 'inset(18% 12% 18% 12% round 24px)', duration: 1, ease: 'power3.out', clearProps: 'clipPath' })
      .from(el.querySelector('.badge'), { scale: 0, rotation: -40, duration: 0.7, ease: 'back.out(1.8)', clearProps: 'transform' }, 0.15)
      .add(() => playShape(el), 0.6);
  };
  mm.add('(min-width: 861px)', () => $$('.card').forEach((c, i) => reveal(c, $('.card-img', c), [0, 1, 0, 1, 2, 0, 1][i] || 0)));
  mm.add('(max-width: 860px)', () => {
    if (!cards) return;
    // one nudge tells the thumb that the row swipes
    gsap.from('.card', {
      x: isRtl() ? -90 : 90, duration: 1, stagger: 0.07, ease: 'power3.out', clearProps: 'transform',
      scrollTrigger: { trigger: cards, start: 'top 80%', once: true, onEnter: () => playShape($('.card')) }
    });
  });
  $$('.svc-row').forEach(r => reveal(r, $('.svc-photo', r), 0));

  // Booking steps: the strand grows with the scroll and reaches each number
  if (track) {
    const hide = () => (isRtl() ? 'inset(-40% 0% -40% 100%)' : 'inset(-40% 100% -40% 0%)');
    const tl = gsap.timeline({ scrollTrigger: { trigger: track, start: 'top 78%', end: 'bottom 62%', scrub: 0.6, invalidateOnRefresh: true } });
    tl.fromTo('.steps-track .strand', { clipPath: hide }, { clipPath: 'inset(-40% 0% -40% 0%)', duration: 1, ease: 'none' }, 0);
    $$('.steps .n').forEach((n, i) => tl.from(n, { scale: 0.55, duration: 0.18, ease: 'back.out(2)' }, [0, 0.36, 0.78][i]));
  }

  // Closing strand drifts across
  if ($('.cta-strand')) {
    gsap.fromTo('.cta-strand', { xPercent: 9, scaleX: 1.25 }, {
      xPercent: -9, scaleX: 1.25, ease: 'none',
      scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: 0.5 }
    });
  }

  if ($('.about-photo img')) gsap.from('.about-photo img', { rotation: -18, scale: 0.85, duration: 1.2, ease: 'power3.out' });
});
