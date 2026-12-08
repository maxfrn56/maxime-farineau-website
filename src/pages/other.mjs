import { site, person, services, process, zone } from '../../content/site.mjs';
import { projects, projectBySlug } from '../../content/projects.mjs';
import { esc, html, typo, pad2 } from '../util.mjs';
import { page, contactForm } from '../layout.mjs';
import { projectsIndexGraph, serviceGraph, contactGraph } from '../jsonld.mjs';
import { mediaFor } from '../media.mjs';

const crumbs = (trail) => html`<nav class="crumbs" aria-label="Fil d'Ariane">
        ${trail
          .map((t, i) =>
            i === trail.length - 1
              ? `<span aria-current="page">${esc(t.name)}</span>`
              : `<a href="${t.path}">${esc(t.name)}</a><span aria-hidden="true">/</span>`
          )
          .join('')}
      </nav>`;

/** Carte projet réutilisée par l'index et les pages service. */
export function projectCard(p, { heading = 'h2', lazy = true } = {}) {
  const m = mediaFor(p);
  const visual = m.poster
    ? `<img src="${m.poster}" alt="${esc(m.alt)}" width="1280" height="${m.posterH}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`
    : `<span class="pcard__logo"><img src="${m.logo}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></span>`;
  return html`<article class="pcard">
          <a class="pcard__link" href="/projets/${p.slug}.html" data-slug="${p.slug}">
            <span class="pcard__visual" data-vt-media style="--accent:${p.accent}">${visual}</span>
            <span class="pcard__meta"><span>${esc(p.sector)}</span><span>${esc(p.location && p.location !== 'France' ? `${p.location} · ${p.year}` : p.year)}</span></span>
            <${heading} class="pcard__title">${esc(p.title)}</${heading}>
            <p class="pcard__headline">${esc(typo(p.headline))}</p>
            <p class="pcard__summary">${esc(typo(p.summary))}</p>
            <span class="pcard__tags">${p.stack.map((s) => `<span>${esc(s.name)}</span>`).join('')}</span>
            <span class="pcard__more">Lire l'étude de cas <span aria-hidden="true">→</span></span>
          </a>
        </article>`;
}

/* ── /projets/ ─────────────────────────────────────────────────────────── */

export function renderProjectsIndex(assets) {
  const title = 'Projets web : sites, e-commerce et SaaS | Maxime Farineau';
  const description =
    'Les projets de Maxime Farineau, développeur web à Biarritz : sites de restaurants, boutiques en ligne, réservation et SaaS. Huit études de cas.';
  const main = html`
    <div class="inner">
      <header class="inner__head">
        ${crumbs([{ name: 'Accueil', path: '/' }, { name: 'Projets' }])}
        <h1 class="inner__title" data-split>Projets</h1>
        <p class="inner__lead">
          ${projects.length} sites, boutiques en ligne et applications conçus et développés par Maxime Farineau,
          développeur web full stack à Biarritz. Chaque étude de cas détaille l'enjeu, la solution, ce qui a été livré et la stack technique.
        </p>
      </header>
      <div class="pgrid">
        ${projects.map((p, i) => projectCard(p, { lazy: i > 1 })).join('\n        ')}
      </div>
      <aside class="inner__cta">
        <p class="inner__cta-title">Votre projet pourrait être le prochain.</p>
        <a href="/contact.html" class="btn-outline" data-panel-trigger><span>Démarrer un projet</span><span class="btn-outline__arrow" aria-hidden="true">→</span></a>
      </aside>
    </div>`;
  return page({
    assets,
    title,
    description,
    path: '/projets/',
    graph: projectsIndexGraph({ title, description }),
    bodyClass: 'page-inner page-projects',
    css: ['/css/pages.css'],
    js: ['/js/case.js'],
    main,
  });
}

/* ── /services/<slug>.html ─────────────────────────────────────────────── */

export function renderService(s, assets) {
  const title = s.metaTitle;
  const description = s.metaDescription;
  const related = s.projects.map((slug) => projectBySlug[slug]).filter(Boolean);
  const others = services.filter((o) => o.page && o.slug !== s.slug);
  const main = html`
    <article class="inner service">
      <header class="inner__head">
        ${crumbs([{ name: 'Accueil', path: '/' }, { name: 'Services', path: '/#services' }, { name: s.navName }])}
        <h1 class="inner__title inner__title--long">${esc(typo(s.h1))}</h1>
        <p class="inner__lead inner__lead--answer">${esc(typo(s.answer))}</p>
        <div class="service__facts">
          ${s.from ? `<div><span>À partir de</span><strong>${s.from}</strong></div>` : `<div><span>Tarif</span><strong>Sur devis</strong></div>`}
          ${s.delay ? `<div><span>Délai indicatif</span><strong>${esc(s.delay)}</strong></div>` : ''}
          <div><span>Zone</span><strong>${person.city}, ${person.area}, France</strong></div>
        </div>
        <a href="/contact.html" class="btn-outline" data-panel-trigger data-service="${esc(s.name)}">
          <span>${esc(s.cta)}</span><span class="btn-outline__arrow" aria-hidden="true">→</span>
        </a>
      </header>

      <div class="service__cols">
        <section class="service__block">
          <h2 class="case__h2">Ce qui est inclus</h2>
          ${s.includesLead ? `<p>${esc(typo(s.includesLead))}</p>` : ''}
          <ul class="service__list">
            ${s.includes.map((li) => `<li>${esc(typo(li))}</li>`).join('\n            ')}
          </ul>
        </section>
        <section class="service__block">
          <h2 class="case__h2">Pour qui</h2>
          <p>${esc(typo(s.forWho))}</p>
        </section>
      </div>

      <section class="service__section">
        <h2 class="case__h2">Projets réalisés</h2>
        <div class="pgrid pgrid--compact">
          ${related.map((p) => projectCard(p, { heading: 'h3' })).join('\n          ')}
        </div>
      </section>

      <section class="service__section">
        <h2 class="case__h2">Comment se déroule un projet</h2>
        <ol class="method__steps method__steps--inner">
          ${process
            .map(
              (st, i) => `<li class="method__step"><span class="method__n" aria-hidden="true">${i + 1}</span><h3 class="method__title">${esc(st.title)}</h3><p class="method__text">${esc(typo(st.text))}</p></li>`
            )
            .join('\n          ')}
        </ol>
      </section>

      ${
        s.faq?.length
          ? html`<section class="service__section">
        <h2 class="case__h2">Questions fréquentes</h2>
        <div class="faq__list">
          ${s.faq
            .map(
              (f, i) => `<details class="faq__item"${i === 0 ? ' open' : ''}><summary><h3>${esc(typo(f.q))}</h3><span class="faq__mark" aria-hidden="true"></span></summary><p>${esc(typo(f.a))}</p></details>`
            )
            .join('\n          ')}
        </div>
      </section>`
          : ''
      }

      <section class="service__section service__zone">
        <h2 class="case__h2">Zone d'intervention</h2>
        <p>${esc(typo(zone.text))}</p>
      </section>

      <aside class="inner__cta">
        <p class="inner__cta-title">Parlons de votre projet.</p>
        <a href="/contact.html" class="btn-outline" data-panel-trigger data-service="${esc(s.name)}"><span>${esc(s.cta)}</span><span class="btn-outline__arrow" aria-hidden="true">→</span></a>
      </aside>

      <nav class="service__others" aria-label="Autres services">
        <h2 class="service__others-title">Autres services</h2>
        <ul>
          ${others.map((o) => `<li><a href="/services/${o.slug}.html">${esc(o.navName)} <span aria-hidden="true">→</span></a></li>`).join('\n          ')}
        </ul>
      </nav>
    </article>`;
  return page({
    assets,
    title,
    description,
    path: `/services/${s.slug}.html`,
    graph: serviceGraph(s, { title, description }),
    bodyClass: 'page-inner page-service',
    css: ['/css/pages.css'],
    js: ['/js/case.js'],
    main,
  });
}

/* ── /contact.html ─────────────────────────────────────────────────────── */

export function renderContact(assets) {
  const title = 'Contact — développeur web freelance à Biarritz | Maxime Farineau';
  const description =
    'Contactez Maxime Farineau, développeur web full stack et consultant GEO à Biarritz : formulaire, e-mail et téléphone. Réponse sous 24 h.';
  const main = html`
    <div class="inner contact-page">
      <header class="inner__head">
        ${crumbs([{ name: 'Accueil', path: '/' }, { name: 'Contact' }])}
        <h1 class="inner__title" data-split>Contact</h1>
        <p class="inner__lead">Un site à créer, une boutique à lancer, une application à développer ou un audit GEO : décrivez votre projet, je vous réponds sous 24 h.</p>
      </header>
      <div class="contact-page__cols">
        <address class="contact-page__nap">
          <dl>
            <div><dt>E-mail</dt><dd><a href="mailto:${person.email}">${person.email}</a></dd></div>
            <div><dt>Téléphone</dt><dd><a href="tel:${person.phone}">${person.phoneDisplay}</a></dd></div>
            <div><dt>Localisation</dt><dd>${person.city} (${person.postalCode}), ${person.area}</dd></div>
            <div><dt>Zone d'intervention</dt><dd>${[...zone.primary, ...zone.nearby].join(', ')}. ${zone.remote}.</dd></div>
            <div><dt>Réseaux</dt><dd><a href="${person.sameAs[0]}" target="_blank" rel="noopener me">LinkedIn</a> · <a href="${person.sameAs[1]}" target="_blank" rel="noopener me">GitHub</a></dd></div>
          </dl>
        </address>
        <div class="contact-page__form">
          ${contactForm({ idPrefix: 'c', heading: 'h2' })}
        </div>
      </div>
    </div>`;
  return page({
    assets,
    title,
    description,
    path: '/contact.html',
    graph: contactGraph({ title, description }),
    bodyClass: 'page-inner page-contact',
    css: ['/css/pages.css'],
    js: ['/js/case.js'],
    modal: false,
    main,
  });
}

/* ── /mentions-legales.html ────────────────────────────────────────────── */

export function renderLegal(assets) {
  const title = 'Mentions légales | Maxime Farineau';
  const description = 'Mentions légales du site maximefarineau.com : éditeur, hébergement, propriété intellectuelle et données personnelles.';
  const main = html`
    <div class="inner legal">
      <header class="inner__head">
        ${crumbs([{ name: 'Accueil', path: '/' }, { name: 'Mentions légales' }])}
        <h1 class="inner__title inner__title--long">Mentions légales</h1>
        <p class="inner__lead">Conformément aux articles 6-III et 19 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), les présentes mentions légales s'appliquent au site maximefarineau.com.</p>
      </header>
      <div class="legal__body">
        <h2>Éditeur du site</h2>
        <p><strong>Maxime Farineau</strong><br>Développeur web full stack freelance<br>Entreprise individuelle (EI)<br>Siège social : 6 rue du Puits, 56550 Locoal-Mendon, France<br>Lieu d'exercice : Biarritz (64200), Pays Basque<br>SIRET : 953 018 538 00025<br>E-mail : <a href="mailto:${person.email}">${person.email}</a><br>Téléphone : <a href="tel:${person.phone}">${person.phoneDisplay}</a></p>
        <h2>Directeur de la publication</h2>
        <p>Maxime Farineau</p>
        <h2>Hébergement</h2>
        <p>Railway Corporation<br>548 Market Street, PMB 68956<br>San Francisco, CA 94104, États-Unis<br>Site web : <a href="https://railway.com" target="_blank" rel="noopener">railway.com</a></p>
        <h2>Propriété intellectuelle</h2>
        <p>L'ensemble des éléments figurant sur ce site (textes, visuels, code, structure, logo) est la propriété de Maxime Farineau, sauf mention contraire. Toute reproduction, représentation, modification ou exploitation non autorisée, totale ou partielle, est interdite sans accord préalable écrit.</p>
        <h2>Données personnelles</h2>
        <p>Les données transmises via le formulaire de contact (nom, e-mail, message) sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni vendues ni cédées à des tiers.</p>
        <p>Conformément au Règlement général sur la protection des données (RGPD), vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition concernant vos données personnelles. Pour exercer ces droits, contactez : <a href="mailto:${person.email}">${person.email}</a>.</p>
        <h2>Cookies</h2>
        <p>Ce site peut utiliser des cookies techniques strictement nécessaires à son fonctionnement (mesure d'audience, préférences). Aucun cookie publicitaire n'est déposé sans votre consentement.</p>
        <h2>Limitation de responsabilité</h2>
        <p>Maxime Farineau s'efforce d'assurer l'exactitude des informations publiées sur ce site. Toutefois, il ne saurait être tenu responsable des omissions, inexactitudes ou carences dans la mise à jour, ni des dommages résultant de l'utilisation des informations diffusées.</p>
      </div>
    </div>`;
  return page({
    assets,
    title,
    description,
    path: '/mentions-legales.html',
    bodyClass: 'page-inner page-legal',
    css: ['/css/pages.css'],
    js: ['/js/case.js'],
    main,
  });
}

/* ── /404.html ─────────────────────────────────────────────────────────── */

export function renderNotFound(assets) {
  const main = html`
    <div class="inner notfound">
      <header class="inner__head">
        <p class="case__kind"><span class="tag-code">Erreur 404</span></p>
        <h1 class="inner__title inner__title--long">Cette page n'existe pas, ou plus.</h1>
        <p class="inner__lead">L'adresse a peut-être changé. Voici où aller ensuite.</p>
        <ul class="notfound__links">
          <li><a href="/">Accueil <span aria-hidden="true">→</span></a></li>
          <li><a href="/projets/">Tous les projets <span aria-hidden="true">→</span></a></li>
          <li><a href="/#services">Services <span aria-hidden="true">→</span></a></li>
          <li><a href="/contact.html">Contact <span aria-hidden="true">→</span></a></li>
        </ul>
      </header>
    </div>`;
  return page({
    assets,
    title: 'Page introuvable | Maxime Farineau',
    description: "Cette page n'existe pas ou a été déplacée.",
    path: '/404.html',
    noindex: true,
    bodyClass: 'page-inner page-404',
    css: ['/css/pages.css'],
    js: ['/js/case.js'],
    main,
  });
}
