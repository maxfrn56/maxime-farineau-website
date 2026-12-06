/* ══════════════════════════════════════════════════════════════════════
   MAXIME FARINEAU — home.js
   Accueil : entrée du hero, nom élastique, tableau à palettes,
   console des services, bandeau défilant.
   Aucune dépendance : l'entrée est en CSS (classes posées ici), les
   effets au pointeur sont des ressorts calculés image par image.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const MF = (window.MF = window.MF || {});
  const root = document.documentElement;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(max-width: 900px), (pointer: coarse)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ── Hero : nom ajusté à la largeur ──────────────────────────────────── */

  function initHeroName(hero) {
    const bar = $('.hero__name-bar', hero);
    const row = $('.hero__name-row', hero);
    const names = $$('.js-hero-name', hero);
    if (!bar || !row || names.length < 2) return { chars: [] };

    const chars = [];
    names.forEach((el) => chars.push(...MF.split(el, { sr: false }).chars));

    function fit() {
      const style = getComputedStyle(bar);
      const avail = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      names.forEach((el) => { el.style.fontSize = '100px'; });
      const natural = names.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
      if (!natural || !avail) return;
      const gap = clamp(avail * 0.035, 12, 56);
      const size = (100 * (avail - gap)) / natural;
      names.forEach((el) => { el.style.fontSize = size.toFixed(2) + 'px'; });
    }

    fit();
    (document.fonts?.ready || Promise.resolve()).then(fit);
    let timer = 0;
    window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(fit, 100); });

    return { bar, chars, fit };
  }

  /* ── Hero : lettres élastiques sous le pointeur ──────────────────────── */

  function initNameElastic(bar, chars) {
    if (!bar || !chars.length || coarse.matches || reduce.matches) return;

    // Un état par lettre : inclinaison et étirement, avec leur vitesse (ressort).
    const state = chars.map(() => ({ skew: 0, scale: 1, vSkew: 0, vScale: 0, delay: 0 }));
    let centers = [];     // centre de chaque lettre, mesuré une fois (pas à chaque image)
    let barLeft = 0;
    let barWidth = 1;
    let mouseX = 0;
    let lastX = 0;
    let vel = 0;
    let smooth = 0;
    let inside = false;
    let raf = 0;
    let lastT = 0;
    let releasedAt = 0;

    function measure() {
      const r = bar.getBoundingClientRect();
      barLeft = r.left;
      barWidth = r.width || 1;
      // offsetLeft ignore les transformations en cours : la mesure reste stable.
      centers = chars.map((el) => {
        let x = el.offsetWidth / 2;
        let node = el;
        while (node && node !== bar) { x += node.offsetLeft; node = node.offsetParent; }
        return barLeft + x;
      });
    }

    function apply(i) {
      const st = state[i];
      chars[i].style.transform = `skewX(${st.skew.toFixed(2)}deg) scaleX(${st.scale.toFixed(4)})`;
    }

    function frame(now) {
      raf = 0;
      const dt = Math.min(0.032, (now - lastT) / 1000 || 0.016);
      lastT = now;
      let moving = false;

      if (inside) {
        // Sous le pointeur : les lettres penchent vers lui et s'étirent avec sa vitesse.
        smooth += (vel - smooth) * 0.38;
        vel *= 0.84;
        const sigma = Math.max(barWidth * 0.09, 72);
        const barT = (mouseX - barLeft) / barWidth;
        for (let i = 0; i < chars.length; i++) {
          const dx = mouseX - centers[i];
          const infl = Math.exp(-(dx * dx) / (2 * sigma * sigma));
          const charT = (centers[i] - barLeft) / barWidth;
          const st = state[i];
          const skew = clamp(smooth * 0.85 * infl + (barT - charT) * 34 * 0.42 + dx * 0.072, -38, 38);
          const scale = clamp(1 + Math.min(Math.abs(smooth) * 0.007 * infl, 0.52) + Math.abs(dx) * 0.00035, 0.62, 1.58);
          st.skew += (skew - st.skew) * 0.35;
          st.scale += (scale - st.scale) * 0.35;
          st.vSkew = st.vScale = 0;
          apply(i);
        }
        moving = true;
      } else {
        // Relâché : retour élastique, du centre vers les bords.
        const K = 150;  // raideur
        const C = 8.5;  // amortissement (faible : le nom rebondit)
        for (let i = 0; i < chars.length; i++) {
          const st = state[i];
          if (now - releasedAt < st.delay) { moving = true; continue; }
          st.vSkew += (-K * st.skew - C * st.vSkew) * dt;
          st.skew += st.vSkew * dt;
          st.vScale += (-K * (st.scale - 1) - C * st.vScale) * dt;
          st.scale += st.vScale * dt;
          if (Math.abs(st.skew) > 0.02 || Math.abs(st.vSkew) > 0.05 || Math.abs(st.scale - 1) > 0.0005 || Math.abs(st.vScale) > 0.002) {
            moving = true;
            apply(i);
          } else if (st.skew !== 0 || st.scale !== 1) {
            st.skew = 0; st.scale = 1; st.vSkew = st.vScale = 0;
            chars[i].style.transform = '';
          }
        }
      }
      if (moving) raf = requestAnimationFrame(frame);
    }

    const run = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };

    bar.addEventListener('pointerenter', (e) => {
      inside = true;
      measure();
      lastX = mouseX = e.clientX;
      vel = smooth = 0;
      run();
    });
    bar.addEventListener('pointermove', (e) => {
      vel += e.clientX - lastX;
      lastX = mouseX = e.clientX;
    }, { passive: true });
    bar.addEventListener('pointerleave', () => {
      inside = false;
      releasedAt = performance.now();
      const mid = (chars.length - 1) / 2;
      state.forEach((st, i) => { st.delay = Math.abs(i - mid) * 20; });
      run();
    });
    window.addEventListener('resize', () => { if (inside) measure(); });
  }

  /* ── Hero : entrée orchestrée ────────────────────────────────────────── */

  function initHero() {
    const hero = $('[data-hero]');
    if (!hero) { root.classList.add('is-ready'); return; }

    const title = $('.hero__title', hero);
    const titleWrap = $('.hero__title-wrap', hero);
    const lines = $$('.hero__line[data-split]', hero);
    const lineChars = [];
    lines.forEach((line) => lineChars.push(...MF.split(line).chars));
    lineChars.forEach((c, i) => c.style.setProperty('--i', i)); // décalage continu d'une ligne à l'autre
    const name = initHeroName(hero);
    $$('[data-enter]', hero).forEach((el, i) => el.style.setProperty('--e', i));
    const desktop = window.innerWidth > 900;

    // Retour arrière, page déjà défilée ou animations réduites : rien à animer.
    const navType = performance.getEntriesByType?.('navigation')[0]?.type;
    if (reduce.matches || window.scrollY > 40 || navType === 'back_forward') {
      root.classList.add('is-ready');
      initNameElastic(name.bar, name.chars);
      initHeroParallax(title, desktop);
      return;
    }

    // Sur grand écran, le titre apparaît en grand puis se range à gauche.
    let scale = 1;
    if (desktop && title && titleWrap) {
      const left = titleWrap.getBoundingClientRect().left;
      const widest = Math.max(...lines.map((l) => {
        const r = document.createRange();
        r.selectNodeContents(l);
        return r.getBoundingClientRect().width;
      }));
      scale = clamp(((window.innerWidth - left) / (widest || 1)) * 0.94, 1, 2.2);
    }
    hero.style.setProperty('--hero-scale', scale.toFixed(3));
    hero.classList.toggle('hero--zoom', scale > 1.01);

    // 1. état de départ (sans transition) → 2. on relâche : le CSS joue la séquence.
    hero.classList.add('hero--prep');
    root.classList.add('is-ready');
    void hero.offsetWidth;
    requestAnimationFrame(() => {
      hero.classList.add('hero--play');
      const total = (scale > 1.01 ? 2400 : 1700) + name.chars.length * 22;
      setTimeout(() => {
        hero.classList.remove('hero--prep', 'hero--play', 'hero--zoom');
        initNameElastic(name.bar, name.chars);
        initHeroParallax(title, desktop);
      }, total);
    });
  }

  /** Léger décalage du titre au défilement (ordinateur). */
  function initHeroParallax(title, desktop) {
    if (!desktop || !title || reduce.matches) return;
    let pending = false;
    const update = () => {
      pending = false;
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) title.style.transform = y > 0 ? `translate3d(0, ${(-y * 0.08).toFixed(1)}px, 0)` : '';
    };
    window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* ── Tableau à palettes (manifeste) ──────────────────────────────────── */

  function initFlipboard() {
    const board = $('[data-flipboard]');
    if (!board) return;
    const rows = $$('.statement__row', board);
    if (!rows.length) return;

    const SEQ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÉÈÀÇ0123456789.,&!?\' ';
    const STEP = 50;    // ms par palette
    const COL = 2;      // palettes de décalage entre deux colonnes
    const HOLD = 3200;  // ms d'affichage d'une phrase
    const upper = (s) => s.toLocaleUpperCase('fr-FR');
    const wide = !window.matchMedia('(max-width: 900px)').matches;
    const L = wide ? 27 : 0;
    const pad = (s) => (L ? (s + ' '.repeat(L)).slice(0, L) : s);
    const idx = (ch) => { const i = SEQ.indexOf(ch); return i >= 0 ? i : SEQ.length - 1; };

    const lanes = rows.map((row) => {
      const el = $('.js-flip', row);
      const fr = upper(el.textContent.trim());
      const en = upper(row.dataset.flipAlt || fr);
      // Texte lisible conservé pour les lecteurs d'écran ; les palettes sont décoratives.
      const sr = document.createElement('span');
      sr.className = 'visually-hidden';
      sr.textContent = el.textContent.trim();
      row.insertBefore(sr, el);
      el.setAttribute('aria-hidden', 'true');
      el.textContent = pad(fr);
      return { el, phrases: [pad(fr), pad(en)], from: pad(fr), to: pad(fr), start: 0, done: true };
    });

    if (reduce.matches || !L) return; // texte fixe : mobile et animations réduites

    let phrase = 0;
    let raf = 0;
    let timer = 0;
    let visible = false;
    let lastTick = -1;

    function flipTo(n, blankFirst) {
      const now = performance.now();
      lanes.forEach((lane) => {
        lane.from = blankFirst ? ' '.repeat(L) : lane.to;
        lane.to = lane.phrases[n];
        lane.start = now;
        lane.done = false;
        if (blankFirst) lane.el.textContent = lane.from;
      });
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function frame(now) {
      raf = 0;
      const tickNo = Math.floor(now / STEP);
      if (tickNo !== lastTick) {
        lastTick = tickNo;
        lanes.forEach((lane) => {
          if (lane.done) return;
          let out = '';
          let pending = false;
          for (let i = 0; i < L; i++) {
            const a = lane.from[i];
            const b = lane.to[i];
            if (a === b) { out += b; continue; }
            const fi = idx(a);
            const steps = (idx(b) - fi + SEQ.length) % SEQ.length || SEQ.length;
            const k = Math.floor((now - lane.start - i * COL * STEP) / STEP);
            if (k < 0) { out += a; pending = true; }
            else if (k >= steps) out += b;
            else { out += SEQ[(fi + k) % SEQ.length]; pending = true; }
          }
          lane.el.textContent = out;
          if (!pending) lane.done = true;
        });
      }
      if (lanes.some((l) => !l.done)) raf = requestAnimationFrame(frame);
      else schedule();
    }

    function schedule() {
      clearTimeout(timer);
      if (!visible) return;
      timer = setTimeout(() => {
        phrase = (phrase + 1) % 2;
        flipTo(phrase, false);
      }, HOLD);
    }

    let started = false;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !started) { started = true; flipTo(0, true); }
      else if (visible && lanes.every((l) => l.done)) schedule();
      else if (!visible) clearTimeout(timer);
    }, { threshold: 0.35 });
    io.observe(board);
  }

  /* ── Console des services ────────────────────────────────────────────── */

  function initConsole() {
    const el = $('[data-console]');
    if (!el) return;
    const tabs = $$('.services-nav__item', el);
    const panels = $$('.services-panel', el);
    let active = 0;

    panels.forEach((p, i) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-label', tabs[i]?.textContent.trim() || ''); });
    tabs.forEach((t, i) => { t.tabIndex = i === 0 ? 0 : -1; });

    function show(index) {
      if (index === active || !panels[index]) return;
      panels[active].classList.remove('is-active');
      panels[index].classList.add('is-active');
      tabs.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === index);
        btn.setAttribute('aria-selected', String(i === index));
        btn.tabIndex = i === index ? 0 : -1;
      });
      active = index;
      if (coarse.matches) {
        const nav = tabs[index].parentElement;
        nav.scrollTo({ left: tabs[index].offsetLeft - nav.clientWidth / 2 + tabs[index].offsetWidth / 2, behavior: 'smooth' });
      }
    }

    tabs.forEach((btn, i) => {
      if (!coarse.matches) btn.addEventListener('mouseenter', () => show(i));
      btn.addEventListener('click', () => show(i));
      btn.addEventListener('focus', () => show(i));
      btn.addEventListener('keydown', (e) => {
        const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!dir) return;
        e.preventDefault();
        tabs[(i + dir + tabs.length) % tabs.length].focus();
      });
    });
  }

  /* ── Bandeau défilant : dérive lente, accélérée par le défilement ────── */

  function initMarquee() {
    const track = $('[data-marquee]');
    if (!track || reduce.matches) return;
    // Le HTML ne contient la liste qu'une fois ; on la double ici pour la boucle.
    const first = track.firstElementChild;
    if (first && track.children.length === 1) track.appendChild(first.cloneNode(true));
    let x = 0;
    let loop = 0;
    let lastY = window.scrollY;
    let boost = 0;
    let dir = -1;
    let raf = 0;
    let visible = false;

    const measure = () => { loop = track.scrollWidth / 2; };
    measure();
    window.addEventListener('resize', measure);
    (document.fonts?.ready || Promise.resolve()).then(measure);

    function frame() {
      raf = 0;
      if (!visible) return;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy) dir = dy > 0 ? -1 : 1;
      boost += (Math.min(Math.abs(dy), 60) - boost) * 0.2;
      x += dir * (0.35 + boost * 0.9);
      if (loop > 0) { if (x <= -loop) x += loop; if (x > 0) x -= loop; }
      track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      raf = requestAnimationFrame(frame);
    }

    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !raf) { lastY = window.scrollY; raf = requestAnimationFrame(frame); }
    }).observe(track.parentElement);
  }

  /* ── Démarrage ───────────────────────────────────────────────────────── */

  function init() {
    initHero();
    initFlipboard();
    initConsole();
    initMarquee();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
