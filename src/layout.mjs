/**
 * Gabarit commun : <head>, navigation, pied de page, fenêtre de contact, scripts.
 * Toutes les pages du site passent par `page()`.
 */
import { site, person, nav, services, zone } from '../content/site.mjs';
import { projects } from '../content/projects.mjs';
import { esc, html, jsonLd } from './util.mjs';

const abs = (path) => (path.startsWith('http') ? path : `${site.url}${path}`);

/* ── <head> ────────────────────────────────────────────────────────────── */

function head({ title, description, path, ogType = 'website', ogImage, ogImageAlt, graph, css = [], assets, noindex }) {
  const url = abs(path);
  const image = abs(ogImage || site.ogImage);
  const sheets = ['/css/style.css', '/css/theme.css', '/css/v2.css', ...css];
  return html`<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
  <meta name="author" content="${esc(person.name)}">
  <meta name="theme-color" content="${site.themeColor}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" type="text/plain" href="/llms.txt" title="Résumé du site pour les modèles de langage">
  <meta property="og:locale" content="${site.locale}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  ${ogImage ? '' : '<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">'}
  <meta property="og:image:alt" content="${esc(ogImageAlt || title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${image}">
  <link rel="icon" href="/assets/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon-16x16.png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  ${assets.vendor.some((src) => src.startsWith('http')) ? '<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>' : ''}
  <link rel="preload" href="/fonts/ClashDisplay-Bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/MadeTommy-Light.woff" as="font" type="font/woff" crossorigin>
  <script>
    (function () {
      var d = document.documentElement, t = 'dark';
      try { var s = localStorage.getItem('mf-theme'); if (s === 'light' || s === 'dark') t = s; } catch (e) {}
      d.setAttribute('data-theme', t);
      d.className = d.className.replace('no-js', 'js');
      // Filet de sécurité : si les scripts ne s'exécutent pas, tout redevient visible.
      setTimeout(function () {
        d.classList.add('is-ready');
        if (!d.classList.contains('has-io')) d.classList.add('no-io');
      }, 4000);
    })();
  </script>
  <style>
    html[data-theme="light"], html[data-theme="light"] body { background: #F0EDE6; color: #0A0A0A; }
    html[data-theme="dark"], html[data-theme="dark"] body { background: #0A0A0A; color: #F0EDE6; }
  </style>
  ${sheets.map((href) => `<link rel="stylesheet" href="${assets.v(href)}">`).join('\n  ')}
  ${graph ? jsonLd(graph) : ''}
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','${site.gtmId}');</script>
  <!-- End Google Tag Manager -->`;
}

/* ── Navigation ────────────────────────────────────────────────────────── */

function navBar() {
  const links = nav
    .map((l) => `<a href="${l.href}" class="nav__link" data-text="${esc(l.label)}"><span>${esc(l.label)}</span></a>`)
    .join('\n      ');
  return html`<header id="nav" class="nav">
    <a href="/" class="nav__logo" aria-label="Maxime Farineau — accueil">
      <img src="/assets/logo.png" alt="" width="42" height="42" class="nav__logo-img">
    </a>
    <nav class="nav__links" aria-label="Navigation principale">
      ${links}
      <a href="/contact.html" class="nav__link nav__contact-btn" data-panel-trigger data-text="Contact"><span>Contact</span></a>
    </nav>
    <div class="nav__end">
      <button type="button" class="theme-toggle nav__theme-toggle js-theme-toggle" aria-label="Activer le mode clair" aria-pressed="false">
        <span class="theme-toggle__chip" aria-hidden="true">MODE</span>
        <span class="theme-toggle__label js-theme-label">DARK</span>
      </button>
      <span class="nav__status"><span class="nav__dot" aria-hidden="true"></span>Disponible</span>
      <button type="button" class="nav__burger js-menu-toggle" aria-expanded="false" aria-controls="menu">
        <span class="nav__burger-label">Menu</span>
        <span class="nav__burger-icon" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
  </header>

  <div id="menu" class="menu" hidden>
    <nav class="menu__nav" aria-label="Menu">
      ${nav.map((l) => `<a href="${l.href}" class="menu__link">${esc(l.label)}</a>`).join('\n      ')}
      <a href="/projets/" class="menu__link menu__link--sub">Tous les projets</a>
      <a href="/contact.html" class="menu__link" data-panel-trigger>Contact</a>
    </nav>
    <div class="menu__foot">
      <a href="mailto:${person.email}">${person.email}</a>
      <a href="tel:${person.phone}">${person.phoneDisplay}</a>
      <span>${person.city}, ${person.area}</span>
    </div>
  </div>`;
}

/* ── Pied de page ──────────────────────────────────────────────────────── */

function footer() {
  const servicePages = services.filter((s) => s.page);
  return html`<footer id="footer" class="footer">
    <div class="footer__inner">
      <a href="/" class="footer__brand" aria-label="Accueil">
        <span class="footer__name">MAXIME FARINEAU</span>
      </a>
      <p class="footer__pitch">${esc(person.shortRole)} à ${person.city}. Sites vitrines, e-commerce, applications web et audits GEO.</p>
      <div class="footer__cols footer__cols--v2">
        <div class="footer__col">
          <span class="footer__col-title">Services</span>
          <nav class="footer__nav" aria-label="Services">
            ${servicePages.map((s) => `<a href="/services/${s.slug}.html" class="footer__link">${esc(s.navName)}</a>`).join('\n            ')}
          </nav>
        </div>
        <div class="footer__col">
          <span class="footer__col-title">Projets</span>
          <nav class="footer__nav" aria-label="Projets">
            ${projects.map((p) => `<a href="/projets/${p.slug}.html" class="footer__link">${esc(p.title)}</a>`).join('\n            ')}
            <a href="/projets/" class="footer__link footer__link--btn">Tous les projets</a>
          </nav>
        </div>
        <div class="footer__col">
          <span class="footer__col-title">Contact</span>
          <a href="mailto:${person.email}" class="footer__link">${person.email}</a>
          <a href="tel:${person.phone}" class="footer__link">${person.phoneDisplay}</a>
          <span class="footer__link footer__link--static">${person.city} (${person.postalCode}), ${person.area}</span>
          <a href="/contact.html" class="footer__link footer__link--btn" data-panel-trigger>Discuter d'un projet</a>
        </div>
        <div class="footer__col">
          <span class="footer__col-title">Ailleurs</span>
          <a href="${person.sameAs[0]}" class="footer__link" target="_blank" rel="noopener me">LinkedIn</a>
          <a href="${person.sameAs[1]}" class="footer__link" target="_blank" rel="noopener me">GitHub</a>
          <a href="https://www.geostia.com/" class="footer__link" target="_blank" rel="noopener">Geostia</a>
          ${person.directoryLinks.map((d) => `<a href="${d.url}" class="footer__link" target="_blank" rel="noopener">${esc(d.label)}</a>`).join('\n          ')}
          <a href="/mentions-legales.html" class="footer__link">Mentions légales</a>
        </div>
      </div>
      <div class="footer__bottom">
        <span class="footer__copy">© ${new Date().getFullYear()} Maxime Farineau</span>
        <span class="footer__loc">Zone d'intervention : ${[...zone.primary, ...zone.nearby].join(', ')} · ${zone.remote}</span>
      </div>
    </div>
  </footer>`;
}

/* ── Fenêtre de contact ────────────────────────────────────────────────── */

export function contactForm({ idPrefix = 'f', heading = 'h3' } = {}) {
  const types = [...services.map((s) => s.name), 'Autre'];
  return html`<form id="contact-form" class="contact-form js-contact-form" novalidate action="/api/send" method="post">
              <div class="contact-form__row">
                <div class="contact-form__field">
                  <label class="contact-form__label" for="${idPrefix}-name">[ NOM * ]</label>
                  <div class="contact-form__input-wrap">
                    <span class="contact-form__prompt" aria-hidden="true">&gt;</span>
                    <input class="contact-form__input" type="text" id="${idPrefix}-name" name="name" placeholder="Votre nom" required autocomplete="name">
                  </div>
                </div>
                <div class="contact-form__field">
                  <label class="contact-form__label" for="${idPrefix}-email">[ EMAIL * ]</label>
                  <div class="contact-form__input-wrap">
                    <span class="contact-form__prompt" aria-hidden="true">&gt;</span>
                    <input class="contact-form__input" type="email" id="${idPrefix}-email" name="email" placeholder="votre@email.com" required autocomplete="email">
                  </div>
                </div>
              </div>
              <div class="contact-form__row">
                <div class="contact-form__field">
                  <label class="contact-form__label" for="${idPrefix}-type">[ TYPE ]</label>
                  <div class="contact-form__input-wrap contact-form__select-wrap">
                    <span class="contact-form__prompt" aria-hidden="true">&gt;</span>
                    <select class="contact-form__input contact-form__select" id="${idPrefix}-type" name="type">
                      <option value="" disabled selected>Choisir…</option>
                      ${types.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('\n                      ')}
                    </select>
                    <span class="contact-form__select-arrow" aria-hidden="true">▼</span>
                  </div>
                </div>
                <div class="contact-form__field">
                  <label class="contact-form__label" for="${idPrefix}-budget">[ BUDGET ]</label>
                  <div class="contact-form__input-wrap contact-form__select-wrap">
                    <span class="contact-form__prompt" aria-hidden="true">&gt;</span>
                    <select class="contact-form__input contact-form__select" id="${idPrefix}-budget" name="budget">
                      <option value="" disabled selected>Fourchette…</option>
                      <option value="&lt; 2 000 €">Moins de 2 000 €</option>
                      <option value="2 000 – 5 000 €">2 000 – 5 000 €</option>
                      <option value="5 000 – 10 000 €">5 000 – 10 000 €</option>
                      <option value="&gt; 10 000 €">Plus de 10 000 €</option>
                      <option value="À définir">À définir ensemble</option>
                    </select>
                    <span class="contact-form__select-arrow" aria-hidden="true">▼</span>
                  </div>
                </div>
              </div>
              <div class="contact-form__field">
                <label class="contact-form__label" for="${idPrefix}-message">[ MESSAGE * ]</label>
                <div class="contact-form__input-wrap contact-form__input-wrap--textarea">
                  <span class="contact-form__prompt" aria-hidden="true">&gt;</span>
                  <textarea class="contact-form__input contact-form__textarea" id="${idPrefix}-message" name="message" placeholder="Décrivez votre projet…" rows="4" required></textarea>
                </div>
              </div>
              <div class="contact-form__trap" aria-hidden="true">
                <label for="${idPrefix}-website">Ne pas remplir</label>
                <input type="text" id="${idPrefix}-website" name="website" tabindex="-1" autocomplete="off">
              </div>
              <div class="contact-form__submit-row">
                <button type="submit" class="contact-form__submit js-contact-submit">
                  <span class="contact-form__submit-text">ENVOYER</span>
                  <span class="contact-form__submit-arrow" aria-hidden="true">↗</span>
                  <span class="contact-form__submit-loader" aria-hidden="true"></span>
                </button>
              </div>
            </form>
            <div class="contact-panel__success js-contact-success" aria-live="polite">
              <div class="contact-panel__success-icon" aria-hidden="true">✓</div>
              <${heading} class="contact-panel__success-title">Message envoyé</${heading}>
              <p>Merci. Je reviens vers vous sous 24 h.</p>
              <button type="button" class="contact-panel__success-back js-contact-back">← Retour</button>
            </div>
            <div class="contact-panel__error js-contact-error" aria-live="polite">
              <span class="js-contact-error-msg">Une erreur est survenue. Réessayez.</span>
            </div>`;
}

function contactModal() {
  return html`<div id="contact-modal" class="contact-modal" role="dialog" aria-modal="true" aria-label="Formulaire de contact" aria-hidden="true" data-lenis-prevent>
    <div class="contact-modal__backdrop js-modal-close"></div>
    <div class="contact-modal__inner">
      <div class="contact-modal__shell">
        <span class="contact-modal__corner contact-modal__corner--tl" aria-hidden="true"></span>
        <span class="contact-modal__corner contact-modal__corner--tr" aria-hidden="true"></span>
        <span class="contact-modal__corner contact-modal__corner--bl" aria-hidden="true"></span>
        <span class="contact-modal__corner contact-modal__corner--br" aria-hidden="true"></span>
        <div class="contact-modal__header contact-modal__top">
          <div class="contact-modal__brand">
            <span class="contact-modal__logo">CONTACT</span>
            <span class="contact-modal__tab is-active">NOUVELLE_DEMANDE</span>
          </div>
          <div class="contact-modal__meta">
            <span class="contact-modal__live"><span class="contact-modal__live-dot"></span>DISPONIBLE</span>
          </div>
          <button type="button" class="contact-modal__close js-modal-close" aria-label="Fermer"><span></span><span></span></button>
        </div>
        <div class="contact-modal__content contact-modal__body">
          <aside class="contact-modal__left contact-modal__panel contact-modal__panel--left">
            <div class="contact-modal__panel-bar"><span>COORDONNÉES</span></div>
            <div class="contact-modal__panel-scroll">
              <h2 class="contact-modal__title">ON<br><em>DISCUTE ?</em></h2>
              <div class="contact-modal__info">
                <span class="contact-modal__label">[ EMAIL ]</span>
                <a href="mailto:${person.email}" class="contact-modal__email">${person.email}</a>
                <span class="contact-modal__label">[ TÉLÉPHONE ]</span>
                <a href="tel:${person.phone}" class="contact-modal__email">${person.phoneDisplay}</a>
                <span class="contact-modal__loc">// ${person.city}, ${person.area}</span>
              </div>
            </div>
          </aside>
          <div class="contact-modal__right contact-modal__panel contact-modal__panel--form">
            <div class="contact-modal__panel-bar"><span>[ VOTRE PROJET ]</span><span>Réponse sous 24 h</span></div>
            <div class="contact-modal__form-wrap">
            ${contactForm({ idPrefix: 'm' })}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ── Page ──────────────────────────────────────────────────────────────── */

/**
 * @param {object} o
 * @param {string} o.bodyClass   classe du <body> (page-home, page-case…)
 * @param {string} o.main        contenu de <main>
 * @param {string[]} [o.css]     feuilles de style propres à la page
 * @param {string[]} [o.js]      scripts propres à la page
 * @param {boolean} [o.modal]    inclure la fenêtre de contact (défaut : oui)
 */
export function page(o) {
  const { assets } = o;
  const scripts = [...assets.vendor, '/js/site.js', ...(o.js || [])];
  return html`<!DOCTYPE html>
<html lang="fr" data-theme="dark" class="no-js">
<head>
  ${head(o)}
</head>
<body class="${o.bodyClass}" data-theme="dark"${o.bodyAttrs ? ' ' + o.bodyAttrs : ''}>
  <script>document.body.setAttribute('data-theme', document.documentElement.getAttribute('data-theme'));</script>
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${site.gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <a class="skip-link" href="#main">Aller au contenu</a>
  <div class="grain" aria-hidden="true"></div>

  ${navBar()}

  <main id="main"${o.mainAttrs ? ' ' + o.mainAttrs : ''}>
${o.main}
  </main>

  ${footer()}

  ${o.modal === false ? '' : contactModal()}

  <div id="float-cta" class="float-cta">
    <a href="/contact.html" class="float-cta__btn" data-panel-trigger>
      <span class="float-cta__chip" aria-hidden="true">OPEN</span>
      <span class="float-cta__label">Démarrer un projet</span>
      <span class="float-cta__arrow btn-outline__arrow" aria-hidden="true">→</span>
    </a>
  </div>

  ${scripts.map((src) => `<script src="${src.startsWith('http') ? src : assets.v(src)}" defer></script>`).join('\n  ')}
</body>
</html>
`;
}

export { abs };
