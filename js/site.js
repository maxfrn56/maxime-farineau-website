/* ══════════════════════════════════════════════════════════════════════
   MAXIME FARINEAU — site.js
   Socle commun à toutes les pages : thème, navigation, défilement,
   apparitions, fenêtre de contact, formulaire, transitions de page.

   Principe : le contenu est dans le HTML et lisible sans script.
   Ce fichier n'ajoute que du confort. Seule dépendance, optionnelle :
   Lenis (défilement doux). S'il ne se charge pas, rien ne casse.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const MF = (window.MF = window.MF || {});
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(max-width: 900px), (pointer: coarse)');
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  MF.reduce = reduce;
  MF.coarse = coarse;

  /* ── Thème clair / sombre ────────────────────────────────────────────── */

  const THEME_KEY = 'mf-theme';

  function storedTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'light' || t === 'dark') return t;
    } catch (_) { /* stockage indisponible */ }
    return 'dark';
  }

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    const light = next === 'light';
    root.setAttribute('data-theme', next);
    document.body.setAttribute('data-theme', next);
    $$('.js-theme-label').forEach((el) => { el.textContent = light ? 'LIGHT' : 'DARK'; });
    $$('.js-theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(light));
      btn.setAttribute('aria-label', light ? 'Activer le mode sombre' : 'Activer le mode clair');
      btn.classList.toggle('is-light', light);
    });
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#F0EDE6' : '#0A0A0A');
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* idem */ }
  }

  function toggleTheme() {
    const next = storedTheme() === 'light' ? 'dark' : 'light';
    // Fondu natif entre les deux thèmes quand le navigateur le permet.
    if (document.startViewTransition && !reduce.matches) {
      root.classList.add('is-theme-switch');
      const vt = document.startViewTransition(() => applyTheme(next));
      vt.finished.finally(() => root.classList.remove('is-theme-switch'));
    } else {
      applyTheme(next);
    }
  }

  MF.applyTheme = applyTheme;
  MF.getTheme = storedTheme;

  /* ── Découpe de texte en mots / lettres ──────────────────────────────── */

  /**
   * Remplace le texte d'un élément par des <span class="word"> / "char".
   * Le texte d'origine reste lisible par les lecteurs d'écran.
   */
  MF.split = function split(el, { chars = true, sr = true } = {}) {
    if (el.dataset.splitDone) return { words: $$('.word', el), chars: $$('.char', el) };
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    if (sr) {
      // Les lettres animées sont masquées aux lecteurs d'écran : le titre parent
      // porte le texte complet (aria-label), sans dupliquer de contenu dans la page.
      const heading = el.closest('h1, h2, h3, h4, h5, h6');
      if (heading && !heading.hasAttribute('aria-label')) {
        heading.setAttribute('aria-label', heading.textContent.replace(/\s+/g, ' ').trim());
      } else if (!heading) {
        el.setAttribute('role', 'text');
        el.setAttribute('aria-label', text);
      }
    }
    el.textContent = '';
    const out = { words: [], chars: [], text };
    let index = 0;
    text.split(' ').forEach((word, w, all) => {
      const wordEl = document.createElement('span');
      wordEl.className = 'word';
      wordEl.setAttribute('aria-hidden', 'true');
      if (chars) {
        Array.from(word).forEach((ch) => {
          const c = document.createElement('span');
          c.className = 'char';
          c.style.setProperty('--i', index++);
          c.textContent = ch;
          wordEl.appendChild(c);
          out.chars.push(c);
        });
      } else {
        wordEl.style.setProperty('--i', index++);
        wordEl.textContent = word;
      }
      el.appendChild(wordEl);
      out.words.push(wordEl);
      if (w < all.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.splitDone = '1';
    return out;
  };

  /* ── Défilement doux (Lenis, ordinateur uniquement) ──────────────────── */

  function initSmoothScroll() {
    if (typeof window.Lenis !== 'function' || coarse.matches || reduce.matches) return;
    try {
      const lenis = new window.Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smooth: true,        // nom de l'option dans Lenis 1.0
        smoothTouch: false,
        touchMultiplier: 2,
      });
      const loop = (time) => { lenis.raf(time); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
      MF.lenis = lenis;
    } catch (err) {
      console.warn('[lenis] désactivé :', err.message);
    }
  }

  MF.scrollTo = function scrollTo(target, { immediate = false } = {}) {
    const navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 80;
    let y = 0;
    if (typeof target === 'number') y = target;
    else if (target) y = target.getBoundingClientRect().top + window.scrollY - (target.hasAttribute('data-drum') ? 0 : navH - 8);
    y = Math.max(0, y);
    if (MF.lenis) MF.lenis.scrollTo(y, { immediate });
    else window.scrollTo({ top: y, behavior: immediate || reduce.matches ? 'auto' : 'smooth' });
  };

  let lockCount = 0;
  MF.lockScroll = function lockScroll(lock) {
    lockCount = Math.max(0, lockCount + (lock ? 1 : -1));
    const locked = lockCount > 0;
    if (MF.lenis) locked ? MF.lenis.stop() : MF.lenis.start();
    root.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
  };

  /* ── Navigation ──────────────────────────────────────────────────────── */

  function initNav() {
    const nav = $('#nav');
    if (!nav) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        nav.classList.toggle('is-scrolled', window.scrollY > 60);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Menu mobile
    const menu = $('#menu');
    const toggle = $('.js-menu-toggle');
    if (menu && toggle) {
      const setOpen = (open) => {
        if (open === (toggle.getAttribute('aria-expanded') === 'true')) return;
        toggle.setAttribute('aria-expanded', String(open));
        $('.nav__burger-label', toggle).textContent = open ? 'Fermer' : 'Menu';
        root.classList.toggle('is-menu-open', open);
        if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); }
        else { menu.classList.remove('is-open'); setTimeout(() => { if (!root.classList.contains('is-menu-open')) menu.hidden = true; }, 450); }
        MF.lockScroll(open);
      };
      toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
      window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
      MF.closeMenu = () => setOpen(false);
    }

    // Lien actif : la section visible sur l'accueil
    const links = $$('.nav__link[href*="#"]', nav);
    const map = new Map();
    links.forEach((a) => {
      const id = a.getAttribute('href').split('#')[1];
      const target = id && document.getElementById(id);
      if (target) map.set(target, a);
    });
    if (map.size) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const link = map.get(entry.target);
          if (link) link.classList.toggle('is-current', entry.isIntersecting);
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, section) => io.observe(section));
    }
  }

  /* ── Ancres internes ─────────────────────────────────────────────────── */

  function initAnchors() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      MF.scrollTo(target);
      history.pushState(null, '', url.hash);
    });

    // Logo : retour en haut quand on est déjà sur l'accueil
    document.addEventListener('click', (e) => {
      const a = e.target.closest('.nav__logo, .footer__brand');
      if (!a || location.pathname !== '/' || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      MF.scrollTo(0);
      if (location.hash) history.pushState(null, '', location.pathname);
    });
  }

  /* ── Apparitions au défilement ───────────────────────────────────────── */

  function initReveal() {
    $$('.js-reveal-title, [data-split-reveal]').forEach((el) => MF.split(el));
    const targets = $$('[data-reveal], .js-reveal-title, [data-split-reveal]');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window) || reduce.matches) {
      targets.forEach((el) => el.classList.add('is-in'));
      root.classList.add('has-io');
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    targets.forEach((el) => io.observe(el));
    root.classList.add('has-io');
  }

  /* ── Fenêtre de contact ──────────────────────────────────────────────── */

  function initModal() {
    const modal = $('#contact-modal');
    let lastFocus = null;

    function open(trigger) {
      if (!modal || modal.classList.contains('is-open')) return;
      lastFocus = trigger || document.activeElement;
      MF.closeMenu?.();
      modal.setAttribute('aria-hidden', 'false');
      modal.classList.add('is-open');
      modal.scrollTop = 0;
      MF.lockScroll(true);
      const service = trigger?.dataset?.service;
      const select = $('select[name="type"]', modal);
      if (service && select && Array.from(select.options).some((o) => o.value === service)) select.value = service;
      setTimeout(() => $('input[name="name"]', modal)?.focus({ preventScroll: true }), 350);
      window.dataLayer?.push({ event: 'contact_open', contact_source: service || trigger?.textContent?.trim().slice(0, 40) || 'direct' });
    }

    function close() {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      MF.lockScroll(false);
      lastFocus?.focus?.({ preventScroll: true });
    }

    MF.openContact = open;
    MF.closeContact = close;

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-panel-trigger]');
      if (trigger && modal) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; // ouvrir /contact.html dans un onglet
        e.preventDefault();
        open(trigger);
        return;
      }
      if (e.target.closest('.js-modal-close')) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      // Le focus reste dans la fenêtre tant qu'elle est ouverte
      const focusable = $$('a[href], button:not([disabled]), input, select, textarea', modal).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ── Formulaire de contact ───────────────────────────────────────────── */

  function contactEndpoint() {
    if (typeof window.__MF_CONTACT_API__ === 'string' && window.__MF_CONTACT_API__) return window.__MF_CONTACT_API__;
    const { protocol, hostname, port } = window.location;
    const local = protocol === 'file:' || hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '';
    // En local avec un autre serveur statique (Live Server…), l'API tourne sur le port 3001.
    if (local && port !== '3001') return 'http://localhost:3001/send';
    return '/api/send';
  }

  function initForms() {
    $$('.js-contact-form').forEach((form) => {
      const scope = form.parentElement;
      const submit = $('.js-contact-submit', form);
      const success = $('.js-contact-success', scope);
      const error = $('.js-contact-error', scope);
      const errorMsg = $('.js-contact-error-msg', scope);
      const field = (name) => form.elements[name];

      form.addEventListener('input', (e) => e.target.classList?.remove('is-error'));

      $('.js-contact-back', scope)?.addEventListener('click', () => {
        success.classList.remove('is-visible');
        form.reset();
        form.style.opacity = '';
        form.style.pointerEvents = '';
      });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let valid = true;
        $$('[required]', form).forEach((input) => {
          const ok = Boolean(input.value.trim());
          input.classList.toggle('is-error', !ok);
          if (!ok) valid = false;
        });
        const email = field('email');
        if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
          email.classList.add('is-error');
          valid = false;
        }
        if (!valid) { $('.is-error', form)?.focus(); return; }

        error?.classList.remove('is-visible');
        submit?.classList.add('is-loading');

        const data = {
          name: field('name').value.trim(),
          email: email.value.trim(),
          type: field('type').value || 'Non précisé',
          budget: field('budget').value || 'Non précisé',
          message: field('message').value.trim(),
          website: field('website')?.value || '', // champ piège anti-robots
        };

        try {
          const res = await fetch(contactEndpoint(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(json.error || 'Erreur serveur');
          form.style.opacity = '0';
          form.style.pointerEvents = 'none';
          success?.classList.add('is-visible');
          window.dataLayer?.push({ event: 'contact_sent', contact_type: data.type });
        } catch (err) {
          let msg = err.message || 'Une erreur est survenue.';
          if (err.name === 'TypeError') msg = "Le message n'a pas pu partir. Vérifiez votre connexion, ou écrivez à contact@maximefarineau.com.";
          if (errorMsg) errorMsg.textContent = msg;
          error?.classList.add('is-visible');
        } finally {
          submit?.classList.remove('is-loading');
        }
      });
    });
  }

  /* ── Boutons magnétiques (pointeur fin uniquement) ───────────────────── */

  function initMagnetic() {
    if (coarse.matches || reduce.matches) return;
    const live = new Set();
    let raf = 0;
    let last = 0;

    function frame(now) {
      raf = 0;
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      live.forEach((m) => {
        // Attiré : ressort ferme. Relâché : ressort souple, qui rebondit.
        const k = m.held ? 210 : 170;
        const c = m.held ? 24 : 9;
        m.vx += (-k * (m.x - m.tx) - c * m.vx) * dt;
        m.vy += (-k * (m.y - m.ty) - c * m.vy) * dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const still = !m.held && Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05 && Math.abs(m.vx) < 0.5 && Math.abs(m.vy) < 0.5;
        if (still) { m.el.style.transform = ''; live.delete(m); }
        else m.el.style.transform = `translate3d(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px, 0)`;
      });
      if (live.size) raf = requestAnimationFrame(frame);
    }
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    const magnetize = (el, strength) => {
      const m = { el, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, held: false };
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        // getBoundingClientRect inclut le décalage en cours : on le retire pour viser le centre au repos.
        m.tx = (e.clientX - (r.left - m.x + r.width / 2)) * strength;
        m.ty = (e.clientY - (r.top - m.y + r.height / 2)) * strength;
        m.held = true;
        live.add(m);
        run();
      });
      el.addEventListener('mouseleave', () => { m.tx = 0; m.ty = 0; m.held = false; live.add(m); run(); });
    };
    $$('.cta-badge').forEach((el) => magnetize(el, 0.3));
    $$('.float-cta__btn').forEach((el) => magnetize(el, 0.2));
    $$('.btn-outline').forEach((el) => magnetize(el, 0.22));
  }

  /* ── Bouton flottant ─────────────────────────────────────────────────── */

  function initFloatCta() {
    const cta = $('#float-cta');
    if (!cta) return;
    let past = false;
    let blocked = false;
    const sync = () => cta.classList.toggle('is-visible', past && !blocked);
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        past = window.scrollY > window.innerHeight * 0.3;
        sync();
      });
    }, { passive: true });
    // Masqué quand un autre appel au contact est déjà à l'écran
    const blockers = $$('#contact, [data-drum], .case__cta, .inner__cta, .contact-page__form, #footer');
    if (blockers.length && 'IntersectionObserver' in window) {
      const seen = new Set();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
        blocked = seen.size > 0;
        sync();
      }, { rootMargin: '0px 0px -80px 0px' });
      blockers.forEach((el) => io.observe(el));
    }
  }

  /* ── Transitions entre pages (View Transitions natives) ──────────────── */

  const VT_NAME = 'project-media';
  const slugOf = (url) => (String(url).match(/\/projets\/([a-z0-9-]+)(?:\.html)?(?:[?#]|$)/) || [])[1];

  function nameMedia(slug) {
    $$('[data-slug] [data-vt-media], [data-slug][data-vt-media]').forEach((el) => { el.style.viewTransitionName = ''; });
    if (!slug) return;
    const holders = $$(`[data-slug="${slug}"]`);
    for (const holder of holders) {
      const media = holder.matches('[data-vt-media]') ? holder : $('[data-vt-media]', holder);
      if (media && media.offsetParent !== null) { media.style.viewTransitionName = VT_NAME; return; }
    }
  }

  function initPageTransitions() {
    // Départ : l'écran du projet cliqué devient l'élément partagé.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const slug = slugOf(a.getAttribute('href'));
      if (slug && !document.querySelector('[data-case]')) nameMedia(slug);
    }, true);

    // Retour : on retrouve l'écran du projet que l'on quitte.
    window.addEventListener('pagereveal', (e) => {
      if (!e.viewTransition) return;
      const from = window.navigation?.activation?.from?.url;
      const slug = from && slugOf(from);
      if (slug && !document.querySelector('[data-case]')) nameMedia(slug);
      e.viewTransition.finished.finally(() => nameMedia(null));
    });
  }

  /* ── Démarrage ───────────────────────────────────────────────────────── */

  function init() {
    applyTheme(storedTheme());
    $$('.js-theme-toggle').forEach((btn) => btn.addEventListener('click', toggleTheme));
    initSmoothScroll();
    initNav();
    initAnchors();
    initReveal();
    initModal();
    initForms();
    initMagnetic();
    initFloatCta();
    initPageTransitions();
    root.classList.add('is-site-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
