/* ══════════════════════════════════════════════════════════════════════
   ROULETTE 3D — section Projets de l'accueil
   ──────────────────────────────────────────────────────────────────────
   Les écrans des projets sont posés sur un tambour qui tourne autour de
   l'axe horizontal au rythme du défilement. Tout est en CSS 3D : chaque
   écran reste un vrai lien HTML, lisible par les moteurs et au clavier.

   Pas de librairie, pas d'épinglage JavaScript : la section est haute,
   son contenu est en `position: sticky`, et la rotation se déduit de la
   position de défilement. Sur mobile, la liste redevient une simple pile
   de cartes (voir css/v2.css).
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const STEP = 34;          // degrés entre deux écrans
  const PERSPECTIVE = 1900; // px
  const MQ = '(min-width: 901px) and (min-height: 660px) and (hover: hover)';

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /** Cran de roulette : l'écran s'attarde au centre, puis bascule. */
  function detent(x) {
    const base = Math.floor(x);
    const f = x - base;
    const eased = f < 0.5 ? 0.5 * Math.pow(f * 2, 2.2) : 1 - 0.5 * Math.pow((1 - f) * 2, 2.2);
    return base + eased;
  }

  function initDrum(section) {
    const sticky = section.querySelector('.drum__sticky');
    const items = Array.from(section.querySelectorAll('.drum__item'));
    const faces = items.map((li) => li.querySelector('.drum__face'));
    const counter = section.querySelector('[data-drum-count]');
    const n = items.length;
    if (!sticky || !n) return;

    const mq = window.matchMedia(MQ);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    let enabled = false;
    let visible = false;
    let raf = 0;
    let top = 0;
    let stepPx = 1;
    let radius = 800;
    let target = 0;   // progression visée (0 → n-1)
    let current = 0;  // progression lissée
    let active = -1;
    let tiltX = 0, tiltY = 0, tiltTX = 0, tiltTY = 0;
    let lastKey = '';

    function measure() {
      const rect = section.getBoundingClientRect();
      top = rect.top + window.scrollY;
      const travel = section.offsetHeight - window.innerHeight;
      stepPx = Math.max(1, travel / Math.max(1, n - 1));
      const faceH = faces[0].offsetHeight || 460;
      radius = ((faceH * 1.07) / 2) / Math.tan(((STEP / 2) * Math.PI) / 180);
    }

    function readScroll() {
      target = clamp((window.scrollY - top) / stepPx, 0, n - 1);
    }

    function setActive(i) {
      if (i === active) return;
      active = i;
      items.forEach((li, k) => li.classList.toggle('is-active', k === i));
      if (counter) counter.textContent = String(i + 1).padStart(2, '0');
      syncVideos();
    }

    /** Seule la vidéo de l'écran actif est chargée et lue. */
    function syncVideos() {
      faces.forEach((face, k) => {
        const video = face.querySelector('video');
        if (!video) return;
        if (k === active && enabled && visible && !reduce.matches) {
          if (!video.getAttribute('src')) video.src = video.dataset.src;
          const p = video.play();
          if (p && p.catch) p.catch(() => {});
          face.classList.add('has-video');
        } else {
          video.pause();
        }
      });
    }

    function render() {
      const p = reduce.matches ? Math.round(current) : detent(current);
      const key = p.toFixed(4) + '|' + tiltX.toFixed(3) + '|' + tiltY.toFixed(3);
      if (key === lastKey) return;
      lastKey = key;

      for (let i = 0; i < n; i++) {
        const d = i - p;
        const face = faces[i];
        const abs = Math.abs(d);
        if (abs > 2.05) {
          if (face.style.visibility !== 'hidden') face.style.visibility = 'hidden';
          continue;
        }
        const angle = -d * STEP;
        face.style.visibility = 'visible';
        face.style.opacity = clamp(1 - Math.pow(abs, 1.35) * 0.62, 0, 1).toFixed(3);
        face.style.zIndex = String(10 - Math.round(abs * 4));
        face.style.transform =
          `perspective(${PERSPECTIVE}px) rotateY(${tiltY.toFixed(3)}deg) rotateX(${tiltX.toFixed(3)}deg) ` +
          `translateZ(${(-radius).toFixed(1)}px) rotateX(${angle.toFixed(3)}deg) translateZ(${radius.toFixed(1)}px)`;
        face.style.pointerEvents = abs < 0.5 ? 'auto' : 'none';
      }
      setActive(clamp(Math.round(p), 0, n - 1));
    }

    function tick() {
      raf = 0;
      if (!enabled || !visible) return;
      readScroll();
      const ease = reduce.matches ? 1 : 0.11;
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.0005) current = target;
      tiltX += (tiltTX - tiltX) * 0.07;
      tiltY += (tiltTY - tiltY) * 0.07;
      render();
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (!raf && enabled && visible) raf = requestAnimationFrame(tick);
    }

    function onPointer(e) {
      const r = sticky.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      tiltTY = nx * 7;
      tiltTX = -ny * 3.5;
    }

    function onLeave() { tiltTX = 0; tiltTY = 0; }

    /** Au clavier : amener la roulette sur le projet qui reçoit le focus. */
    function onFocus(e) {
      if (!enabled) return;
      const li = e.target.closest('.drum__item');
      if (!li) return;
      const i = items.indexOf(li);
      if (i < 0 || i === active) return;
      const y = top + i * stepPx;
      const lenis = window.MF && window.MF.lenis;
      if (lenis) lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
    }

    function enable() {
      if (enabled) return;
      enabled = true;
      section.classList.add('is-3d');
      measure();
      readScroll();
      current = target;
      lastKey = '';
      render();
      start();
    }

    function disable() {
      if (!enabled) return;
      enabled = false;
      cancelAnimationFrame(raf);
      raf = 0;
      section.classList.remove('is-3d');
      faces.forEach((face) => {
        face.removeAttribute('style');
        const video = face.querySelector('video');
        if (video) video.pause();
      });
      items.forEach((li, k) => li.classList.toggle('is-active', k === 0));
      active = -1;
    }

    const apply = () => (mq.matches ? enable() : disable());

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) { if (enabled) measure(); start(); }
      syncVideos();
    }, { rootMargin: '10% 0px' });
    io.observe(section);

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { if (enabled) { measure(); lastKey = ''; } }, 120);
    });
    window.addEventListener('load', () => { if (enabled) { measure(); lastKey = ''; } });
    sticky.addEventListener('pointermove', onPointer, { passive: true });
    sticky.addEventListener('pointerleave', onLeave, { passive: true });
    section.addEventListener('focusin', onFocus);
    mq.addEventListener('change', apply);
    reduce.addEventListener?.('change', () => { lastKey = ''; syncVideos(); });

    apply();

    window.MF = window.MF || {};
    window.MF.drum = {
      get progress() { return current; },
      get active() { return active; },
      get enabled() { return enabled; },
    };
  }

  function init() {
    const section = document.querySelector('[data-drum]');
    if (section) initDrum(section);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
