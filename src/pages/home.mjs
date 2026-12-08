import { site, person, services, process, geo, faq, zone, stack } from '../../content/site.mjs';
import { projects } from '../../content/projects.mjs';
import { esc, html, pad2, typo } from '../util.mjs';
import { page } from '../layout.mjs';
import { homeGraph } from '../jsonld.mjs';
import { mediaFor } from '../media.mjs';

const TITLE = 'Développeur web freelance à Biarritz & GEO | Maxime Farineau';
const DESCRIPTION =
  'Développeur web full stack freelance à Biarritz : sites vitrines, e-commerce, applications sur mesure et audits GEO pour être cité par ChatGPT et Gemini.';

/* ── Hero ──────────────────────────────────────────────────────────────── */

const hero = () => html`
    <section id="hero" class="section section--hero hero" data-hero>
      <canvas class="hero__swell" data-swell aria-hidden="true"></canvas>
      <div class="hero__tag" data-enter>
        <span class="tag-code">// sites, boutiques et applications pour les entreprises du Pays Basque</span>
      </div>

      <div class="hero__body">
        <div class="hero__title-wrap">
          <h1 class="hero__title">
            <span class="hero__line txt-stroke--light" data-split>Développeur web</span>
            <span class="hero__line hero__line--fill" data-split>full stack</span>
            <span class="hero__line txt-stroke--light" data-split>&amp; consultant GEO</span>
            <span class="hero__line hero__line--fill" data-split>à Biarritz.</span>
          </h1>
          <p class="hero__lead" data-enter>
            Je conçois des sites vitrines, des boutiques en ligne et des applications web sur mesure.
            Et je fais en sorte que votre entreprise soit trouvée sur Google, puis citée par ChatGPT, Gemini et Perplexity.
          </p>
        </div>

        <div class="hero__intro" data-enter>
          <div class="hero__intro-status">
            <span class="hero__intro-chip">OPEN</span>
            <span class="hero__intro-status-label">Disponible pour de nouveaux projets</span>
          </div>
          <div class="hero__intro-identity">
            <p class="hero__intro-headline">Maxime Farineau</p>
            <p class="hero__intro-geo">Freelance à Biarritz. Sites, e-commerce, applications web et audits de visibilité dans les IA.</p>
          </div>
          <div class="hero__intro-actions">
            <a href="/contact.html" class="btn-outline" data-panel-trigger>
              <span>Démarrer un projet</span>
              <span class="btn-outline__arrow" aria-hidden="true">→</span>
            </a>
            <a href="#projets" class="cta-badge" aria-label="Voir mes projets">
              <svg class="cta-badge__ring" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <defs><path id="badge-circle" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"/></defs>
                <text><textPath href="#badge-circle" startOffset="0%">VOIR MES PROJETS · VOIR MES PROJETS · </textPath></text>
              </svg>
              <span class="cta-badge__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 5L19 19M19 19V8M19 19H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div class="hero__name-bar">
        <div class="hero__name-row" aria-hidden="true">
          <span class="hero__name js-hero-name">MAXIME</span>
          <span class="hero__name js-hero-name">FARINEAU</span>
        </div>
        <p class="hero__location" data-enter>
          <span>43,48° N · 1,56° O</span>
          <span>Biarritz, Pays Basque</span>
          <span class="hero__beacon" title="Le phare de Biarritz émet deux éclats blancs toutes les dix secondes : la scène reprend ce rythme.">Phare de Biarritz · 2 éclats / 10 s</span>
        </p>
      </div>
    </section>`;

/* ── Bandeau stack ─────────────────────────────────────────────────────── */

const marquee = () => {
  const run = stack.marquee.map((w) => `<span>${esc(w)}</span><span class="sep">✦</span>`).join('');
  return html`
    <div class="marquee-section" aria-hidden="true">
      <div class="marquee-track" data-marquee>
        <div class="marquee__inner">${run}</div>
      </div>
    </div>`;
};

/* ── Manifeste (tableau à palettes) ────────────────────────────────────── */

const STATEMENT = [
  ['Développeur full stack,', 'I work with ambitious'],
  ['je traduis vos valeurs', 'entrepreneurs & companies'],
  ['en sites sur mesure.', 'to create websites and apps'],
  ['Accompagnement unique.', 'that make a difference.'],
];

const statement = () => html`
    <section id="manifeste" class="section--statement" aria-label="Manifeste">
      <div class="statement__terminal">
        <div class="statement__terminal-bar">
          <span class="statement__terminal-label">// MANIFESTE</span>
          <span class="statement__terminal-meta">MAXIME FARINEAU · BIARRITZ</span>
        </div>
        <div class="statement__board" data-flipboard>
          ${STATEMENT.map(
            ([fr, en], i) => `<div class="statement__row${i === 3 ? ' statement__row--accent' : ''}" data-flip-alt="${esc(en)}">
            <span class="statement__row-idx" aria-hidden="true">${pad2(i + 1)}</span>
            <span class="statement__row-text js-flip">${esc(fr)}</span>
          </div>`
          ).join('\n          ')}
        </div>
        <div class="statement__terminal-footer">
          <span>// DÉVELOPPEUR FULL STACK</span>
          <span>BIARRITZ, PAYS BASQUE</span>
        </div>
      </div>
    </section>`;

/* ── Projets (roulette 3D) ─────────────────────────────────────────────── */

const host = (url) => (url ? new URL(url).hostname.replace(/^www\./, '') : '');
const place = (p) => (p.location && p.location !== 'France' ? `${p.location} · ${p.year}` : p.year);

function drumItem(p, i) {
  const m = mediaFor(p);
  const href = `/projets/${p.slug}.html`;
  const screen = m.poster
    ? `<img class="drum__img" src="${m.poster}" alt="" width="1280" height="${m.posterH}" ${i === 0 ? 'fetchpriority="low"' : 'loading="lazy"'} decoding="async">${
        m.video360 ? `<video class="drum__video" muted loop playsinline preload="none" data-src="${m.video360}"></video>` : ''
      }`
    : `<span class="drum__logo-plate"><img src="${m.logo}" alt="" loading="lazy" decoding="async"></span>`;
  return html`<li class="drum__item${i === 0 ? ' is-active' : ''}" data-i="${i}" data-slug="${p.slug}">
            <a class="drum__row" href="${href}">
              <span class="drum__num" aria-hidden="true">${pad2(i + 1)}</span>
              <span class="drum__info">
                <h3 class="drum__name">${esc(p.title)}</h3>
                <span class="drum__kind">${esc(p.kind)}</span>
              </span>
              <span class="drum__year">${p.year}</span>
            </a>
            <a class="drum__face" href="${href}" tabindex="-1" aria-hidden="true" style="--accent:${p.accent}">
              <span class="drum__chrome">
                <i></i><i></i><i></i>
                <span class="drum__url">${esc(host(p.website) || p.title.toLowerCase())}</span>
              </span>
              <span class="drum__screen" data-vt-media>${screen}</span>
              <span class="drum__chip drum__chip--a">${esc(p.sector)}</span>
              <span class="drum__chip drum__chip--b">${esc(place(p))}</span>
            </a>
            <div class="drum__caption">
              <div class="drum__caption-in">
                <p>${esc(typo(p.headline))}.</p>
                <a class="drum__more" href="${href}">Lire l'étude de cas<span class="visually-hidden"> ${esc(p.title)}</span> <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </li>`;
}

const works = () => html`
    <section id="projets" class="drum" data-drum style="--n:${projects.length}" aria-labelledby="projets-title">
      <div class="drum__sticky">
        <header class="drum__head">
          <div class="section__meta">
            <span class="section__num">01</span>
            <span class="tag-code">// projets réalisés</span>
          </div>
          <h2 id="projets-title" class="drum__title">Projets</h2>
          <p class="drum__lead">Sites vitrines, boutiques en ligne et SaaS conçus et développés de bout en bout, à Biarritz et ailleurs.</p>
        </header>
        <ol class="drum__list">
          ${projects.map(drumItem).join('\n          ')}
        </ol>
        <div class="drum__foot">
          <span class="drum__count" aria-hidden="true"><b data-drum-count>01</b> / ${pad2(projects.length)}</span>
          <a href="/projets/" class="drum__all">Tous les projets <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>`;

/* ── Services (console) ────────────────────────────────────────────────── */

const servicePanel = (s, i) => html`<article class="services-panel${i === 0 ? ' is-active' : ''}" data-panel="${i}" id="service-${s.slug}">
                <header class="services-panel__head">
                  <span class="services-panel__tag">SERVICE ${pad2(i + 1)} / ${pad2(services.length)}</span>
                  <h3 class="services-panel__title">${esc(s.name)}</h3>
                  <p class="services-panel__lead">${esc(typo(s.lead))}</p>
                </header>
                ${
                  s.from || s.delay
                    ? `<div class="services-panel__stats services-panel__stats--facts">
                  ${s.from ? `<div class="services-stat"><span class="services-stat__label">À partir de</span><span class="services-stat__value">${s.from}</span></div>` : ''}
                  ${s.delay ? `<div class="services-stat"><span class="services-stat__label">Délai indicatif</span><span class="services-stat__value">${esc(s.delay)}</span></div>` : ''}
                </div>`
                    : ''
                }
                <ul class="services-panel__list">
                  ${s.includes.map((li) => `<li>${esc(li)}</li>`).join('\n                  ')}
                </ul>
                <footer class="services-panel__foot">
                  <div class="services-panel__price">
                    <span class="services-panel__price-label">${s.from ? 'Fourchette indicative' : 'Tarification'}</span>
                    <span class="services-panel__price-value">${s.from ? `à partir de ${s.from}` : 'Sur devis selon le projet'}</span>
                  </div>
                  <div class="services-panel__actions">
                    ${s.page ? `<a class="services-panel__more" href="/services/${s.slug}.html">Détail du service <span aria-hidden="true">→</span></a>` : ''}
                    <a href="/contact.html" class="services-panel__cta btn-outline" data-panel-trigger data-service="${esc(s.name)}">
                      <span>${esc(s.cta)}</span>
                      <span class="btn-outline__arrow" aria-hidden="true">→</span>
                    </a>
                  </div>
                </footer>
              </article>`;

const servicesSection = () => html`
    <section id="services" class="section section--services">
      <div class="section__header">
        <div class="section__meta">
          <span class="section__num">02</span>
          <span class="tag-code">// ce que je fais pour vous</span>
        </div>
        <h2 class="section__title js-reveal-title txt-stroke--light">Services</h2>
      </div>

      <div class="services-console" id="services-console" data-console>
        <div class="services-console__bar">
          <span class="services-console__label">// SERVICES</span>
          <span class="services-console__status">${pad2(services.length)} PRESTATIONS</span>
        </div>
        <div class="services-console__body">
          <div class="services-console__nav" role="tablist" aria-label="Services proposés">
            ${services
              .map(
                (s, i) => `<button type="button" role="tab" class="services-nav__item${i === 0 ? ' is-active' : ''}" data-service="${i}" aria-selected="${i === 0}" aria-controls="service-${s.slug}">
              <span class="services-nav__idx">${pad2(i + 1)}</span>
              <span class="services-nav__name">${esc(s.navName)}</span>
              <span class="services-nav__arrow" aria-hidden="true">→</span>
            </button>`
              )
              .join('\n            ')}
          </div>
          <div class="services-console__panel-wrap">
            <div class="services-console__panel" id="services-panel">
              ${services.map(servicePanel).join('\n              ')}
            </div>
          </div>
        </div>
      </div>
    </section>`;

/* ── GEO ───────────────────────────────────────────────────────────────── */

const geoSection = () => html`
    <section id="geo" class="section section--geo">
      <div class="section__header">
        <div class="section__meta">
          <span class="section__num">03</span>
          <span class="tag-code">// generative engine optimization</span>
        </div>
        <h2 class="section__title js-reveal-title txt-stroke--light">GEO</h2>
      </div>
      <p class="geo__lead">${esc(typo(geo.definition))}</p>
      <div class="geo__grid">
        ${geo.steps
          .map(
            (s, i) => `<article class="geo__card" data-reveal style="--d:${i}">
          <span class="tag-code" aria-hidden="true">${pad2(i + 1)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(typo(s.text))}</p>
        </article>`
          )
          .join('\n        ')}
      </div>
      <p class="geo__engines">${geo.engines.join(' · ')}</p>
      <div class="geo__actions">
        <a href="/services/audit-geo.html" class="btn-outline">
          <span>Comprendre l'audit GEO</span>
          <span class="btn-outline__arrow" aria-hidden="true">→</span>
        </a>
        <a href="/projets/geostia.html" class="geo__link">Voir Geostia, le logiciel que j'ai cofondé <span aria-hidden="true">→</span></a>
      </div>
    </section>`;

/* ── Méthode ───────────────────────────────────────────────────────────── */

const methodSection = () => html`
    <section id="methode" class="section method">
      <div class="section__header">
        <div class="section__meta">
          <span class="section__num">04</span>
          <span class="tag-code">// du premier échange à la mise en ligne</span>
        </div>
        <h2 class="section__title js-reveal-title">Méthode</h2>
      </div>
      <ol class="method__steps">
        ${process
          .map(
            (s, i) => `<li class="method__step" data-reveal style="--d:${i}">
          <span class="method__n" aria-hidden="true">${i + 1}</span>
          <h3 class="method__title">${esc(s.title)}</h3>
          <p class="method__text">${esc(typo(s.text))}</p>
        </li>`
          )
          .join('\n        ')}
      </ol>
    </section>`;

/* ── À propos ──────────────────────────────────────────────────────────── */

const tok = (cls, s) => `<span class="tok-${cls}">${s}</span>`;
const strList = (arr) => arr.map((s) => tok('str', `"${s}"`)).join(', ');

const aboutSection = () => html`
    <section id="a-propos" class="section section--about section--light">
      <div class="section__header">
        <div class="section__meta">
          <span class="section__num">05</span>
          <span class="tag-code">// à propos</span>
        </div>
        <h2 class="section__title js-reveal-title">À propos</h2>
      </div>
      <div class="about__content">
        <div class="about__text">
          <p class="about__statement">
            Je transforme vos idées en <em>expériences digitales</em> qui font la différence, et en projets qui vous ressemblent.
          </p>
          <p class="about__body">
            Je m'appelle Maxime Farineau. Développeur web full stack freelance, je vis et travaille à Biarritz.
            Je conçois des sites et des applications sur mesure, du premier croquis à la mise en production,
            pour des restaurants, des commerces, des indépendants et des éditeurs de logiciels.
          </p>
          <p class="about__body">
            Je suis aussi consultant GEO : j'audite la façon dont ChatGPT, Gemini, Perplexity et les AI Overviews
            parlent d'une marque, et j'ai cofondé <a href="/projets/geostia.html">Geostia</a>, un logiciel qui le mesure chaque jour.
          </p>
          <div class="about__stack">
            <div class="about__stack-row">
              <span class="about__stack-label">Développement</span>
              <div class="about__tags">${stack.build.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
            <div class="about__stack-row">
              <span class="about__stack-label">Plateformes</span>
              <div class="about__tags">${stack.platforms.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
            <div class="about__stack-row">
              <span class="about__stack-label">Animation</span>
              <div class="about__tags">${stack.motion.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
            <p class="about__motion-note">Ce site sert de démonstration : la houle du premier écran est rendue en WebGL natif, la roulette de projets en CSS 3D, les transitions entre pages avec l'API View Transitions. Aucune librairie d'animation n'est chargée ici.</p>
          </div>
          <a href="/contact.html" class="cta-wide" data-panel-trigger>
            <span class="cta-wide__text">Parlez-moi de votre projet</span>
            <span class="cta-arrow" aria-hidden="true">
              <svg class="cta-arrow__svg" viewBox="0 0 20 20" fill="none"><path d="M5 15L15 5M15 5H8M15 5V12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </a>
        </div>
        <div class="about__code-wrap">
          <div class="code-block" aria-hidden="true">
            <div class="code-block__header">
              <div class="code-block__dots"><span></span><span></span><span></span></div>
              <span class="code-block__filename">maxime.config.js</span>
            </div>
            <div class="code-block__body is-static">
<pre><code>${tok('kw', 'const')} ${tok('var', 'maxime')} = {
  location: ${tok('str', '"Biarritz, Pays Basque"')},
  role: ${tok('str', '"Full Stack Developer"')},
  stack: [
    ${strList(stack.build.slice(0, 2))},
    ${strList(stack.build.slice(2, 4))}
  ],
  platforms: [
    ${strList(stack.platforms.slice(0, 2))},
    ${strList(stack.platforms.slice(2, 4))}
  ],
  motion: [${strList(['GSAP', 'WebGL', 'CSS 3D'])}],
  aiIntegration: ${tok('bool', 'true')},
  geo: ${tok('str', '"ChatGPT · Gemini · Perplexity"')},
  available: ${tok('bool', 'true')}
};</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>`;

/* ── FAQ + zone ────────────────────────────────────────────────────────── */

const faqSection = () => html`
    <section id="faq" class="section faq">
      <div class="section__header">
        <div class="section__meta">
          <span class="section__num">06</span>
          <span class="tag-code">// questions fréquentes</span>
        </div>
        <h2 class="section__title js-reveal-title txt-stroke--light">FAQ</h2>
      </div>
      <div class="faq__layout">
        <div class="faq__list">
          ${faq
            .map(
              (f, i) => `<details class="faq__item"${i === 0 ? ' open' : ''}>
            <summary><h3>${esc(typo(f.q))}</h3><span class="faq__mark" aria-hidden="true"></span></summary>
            <p>${esc(typo(f.a))}</p>
          </details>`
            )
            .join('\n          ')}
        </div>
        <aside class="faq__zone" aria-labelledby="zone-title">
          <h3 id="zone-title" class="faq__zone-title">Zone d'intervention</h3>
          <p>${esc(typo(zone.text))}</p>
          <ul class="faq__cities">
            ${[...zone.primary, ...zone.nearby].map((c) => `<li>${esc(c)}</li>`).join('')}
            <li class="faq__cities-remote">${esc(zone.remote)}</li>
          </ul>
        </aside>
      </div>
    </section>`;

/* ── Contact ───────────────────────────────────────────────────────────── */

const contactSection = () => html`
    <section id="contact" class="section section--contact section--light">
      <div class="contact__title-wrap">
        <h2 class="contact__title">
          <span class="contact__line txt-stroke--light" data-split-reveal>Démarrons</span>
          <span class="contact__line contact__line--italic" data-split-reveal>ensemble</span>
        </h2>
      </div>
      <div class="contact__footer">
        <a href="/contact.html" class="contact__email contact__open-panel" data-panel-trigger>
          <span class="contact__email-text">Parlez-moi de votre projet</span>
          <span class="cta-arrow" aria-hidden="true">
            <svg class="cta-arrow__svg" viewBox="0 0 20 20" fill="none"><path d="M5 15L15 5M15 5H8M15 5V12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </a>
        <a href="mailto:${person.email}" class="contact__mail-link">${person.email}</a>
        <div class="contact__infos">
          <div class="contact__info-row">
            <span class="contact__info-label">Téléphone</span>
            <a href="tel:${person.phone}">${person.phoneDisplay}</a>
          </div>
          <div class="contact__info-row">
            <span class="contact__info-label">Localisation</span>
            <span>${person.city}, ${person.area}</span>
          </div>
          <div class="contact__info-row">
            <span class="contact__info-label">Statut</span>
            <span class="contact__available"><span class="nav__dot" aria-hidden="true"></span> Disponible · réponse sous 24 h</span>
          </div>
        </div>
      </div>
    </section>`;

export function renderHome(assets) {
  return page({
    assets,
    title: TITLE,
    description: DESCRIPTION,
    path: '/',
    ogImageAlt: 'Maxime Farineau — développeur web full stack et consultant GEO à Biarritz',
    graph: homeGraph({ title: TITLE, description: DESCRIPTION }),
    bodyClass: 'page-home',
    js: ['/js/swell.js', '/js/drum.js', '/js/home.js'],
    main: [hero(), marquee(), statement(), works(), servicesSection(), geoSection(), methodSection(), aboutSection(), faqSection(), contactSection()].join('\n'),
  });
}
