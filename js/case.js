/* ══════════════════════════════════════════════════════════════════════
   MAXIME FARINEAU — case.js
   Pages intérieures (étude de cas, projets, services, contact) :
   titre, écran du projet en 3D, vidéo.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const MF = (window.MF = window.MF || {});
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(max-width: 900px), (pointer: coarse)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ── Titre : les lettres montent une fois, au chargement ─────────────── */

  function initTitle() {
    $$('.inner__title[data-split], .case__name[data-split]').forEach((el) => {
      MF.split?.(el);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    });
  }

  /* ── Écran du projet : il se redresse au défilement, suit le pointeur ── */

  function initTilt() {
    const wrap = $('[data-tilt]');
    const frame = wrap && $('.case__frame', wrap);
    if (!frame || reduce.matches) return;

    let rx = 0, ry = 0, trx = 0, try_ = 0;   // inclinaison due au pointeur
    let unfold = 0;                           // 1 = couché, 0 = redressé
    let raf = 0;
    let visible = true;
    let last = '';

    function readScroll() {
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      // Couché quand l'écran entre par le bas, à plat quand son centre atteint le milieu.
      const centre = r.top + r.height / 2;
      unfold = clamp((centre - vh * 0.5) / (vh * 0.55), 0, 1);
    }

    function tick() {
      raf = 0;
      if (!visible) return;
      readScroll();
      rx += (trx - rx) * 0.08;
      ry += (try_ - ry) * 0.08;
      const tiltX = unfold * 16 + rx;
      const scale = 1 - unfold * 0.06;
      const key = tiltX.toFixed(2) + ry.toFixed(2) + scale.toFixed(3);
      if (key !== last) {
        last = key;
        frame.style.transform = `perspective(1600px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }
      raf = requestAnimationFrame(tick);
    }

    if (!coarse.matches) {
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        try_ = (((e.clientX - r.left) / r.width) * 2 - 1) * 5;
        trx = -(((e.clientY - r.top) / r.height) * 2 - 1) * 3;
      }, { passive: true });
      wrap.addEventListener('pointerleave', () => { trx = 0; try_ = 0; }, { passive: true });
    }

    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    }, { rootMargin: '20% 0px' }).observe(wrap);
  }

  /* ── Vidéo : chargée à l'approche, lue en boucle, pause possible ─────── */

  function initVideo() {
    $$('.case__video[data-src]').forEach((video) => {
      const toggle = $('.js-video-toggle', video.parentElement);
      let wanted = !reduce.matches; // l'utilisateur veut-il la lecture ?
      let near = false;

      const setState = (playing) => {
        if (!toggle) return;
        toggle.setAttribute('aria-pressed', String(playing));
        toggle.setAttribute('aria-label', playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo');
        toggle.classList.toggle('is-paused', !playing);
      };

      const sync = () => {
        if (near && wanted) {
          if (!video.getAttribute('src')) video.src = video.dataset.src;
          const p = video.play();
          if (p && p.catch) p.catch(() => setState(false));
        } else {
          video.pause();
        }
      };

      video.addEventListener('play', () => setState(true));
      video.addEventListener('pause', () => setState(false));
      toggle?.addEventListener('click', () => { wanted = video.paused; near = true; sync(); });
      setState(false);

      new IntersectionObserver((entries) => {
        near = entries[0].isIntersecting;
        sync();
      }, { rootMargin: '10% 0px' }).observe(video);
    });
  }

  function init() {
    initTitle();
    initTilt();
    initVideo();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
