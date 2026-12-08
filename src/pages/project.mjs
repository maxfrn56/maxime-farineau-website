import { site, person, services } from '../../content/site.mjs';
import { projects } from '../../content/projects.mjs';
import { esc, html, clip, typo, pad2 } from '../util.mjs';
import { page, abs } from '../layout.mjs';
import { projectGraph } from '../jsonld.mjs';
import { mediaFor } from '../media.mjs';

const host = (url) => (url ? new URL(url).hostname.replace(/^www\./, '') : '');
const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

function mediaBlock(p, m) {
  let inner;
  if (m.video720) {
    inner = `<video class="case__video" muted loop playsinline preload="none" poster="${m.poster}" data-src="${m.video720}" aria-label="${esc(m.alt)}" width="1280" height="720"></video>
          <button type="button" class="case__play js-video-toggle" aria-pressed="true" aria-label="Mettre la vidéo en pause"><span aria-hidden="true"></span></button>`;
  } else if (m.poster) {
    inner = `<img class="case__img" src="${m.poster}" alt="${esc(m.alt)}" width="1280" height="${m.posterH}" fetchpriority="high" decoding="async">`;
  } else {
    inner = `<span class="case__logo-plate"><img src="${m.logo}" alt="${esc(m.alt)}" decoding="async"></span>`;
  }
  return html`<div class="case__media" data-tilt>
        <figure class="case__frame" style="--accent:${p.accent}">
          <div class="case__chrome" aria-hidden="true">
            <i></i><i></i><i></i>
            <span class="case__url">${esc(host(p.website) || p.title.toLowerCase())}</span>
          </div>
          <div class="case__screen">
          ${inner}
          </div>
          <span class="case__chip case__chip--a" aria-hidden="true">${esc(p.sector)}</span>
          <span class="case__chip case__chip--b" aria-hidden="true">${esc(p.location && p.location !== 'France' ? `${p.location} · ${p.year}` : p.year)}</span>
        </figure>
      </div>`;
}

const block = (id, title, body) => html`<section class="case__block" id="${id}">
          <h2 class="case__h2">${title}</h2>
          ${body}
        </section>`;

function pager(p) {
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const card = (q, dir) => {
    const m = mediaFor(q);
    return html`<a class="pager__item pager__item--${dir}" href="/projets/${q.slug}.html" data-slug="${q.slug}">
          <span class="pager__dir">${dir === 'prev' ? '← Projet précédent' : 'Projet suivant →'}</span>
          <span class="pager__name">${esc(q.title)}</span>
          <span class="pager__kind">${esc(q.kind)}</span>
          ${m.poster ? `<img class="pager__img" data-vt-media src="${m.poster}" alt="" loading="lazy" decoding="async" width="640" height="${Math.round(m.posterH / 2)}">` : ''}
        </a>`;
  };
  return html`<nav class="pager" aria-label="Autres projets">
        ${card(prev, 'prev')}
        ${card(next, 'next')}
      </nav>`;
}

export function renderProject(p, assets) {
  const m = mediaFor(p);
  const title = `${p.metaTitle || p.title} | Maxime Farineau`;
  const description = clip(p.summary);
  const path = `/projets/${p.slug}.html`;
  const ogImage = m.posterJpg || site.ogImage;
  const index = projects.indexOf(p);

  // La première phrase sert d'accroche, la suite de paragraphe.
  const cut = p.intro.indexOf('. ');
  const introLead = cut > 0 ? p.intro.slice(0, cut + 1) : p.intro;
  const introRest = cut > 0 ? p.intro.slice(cut + 2) : '';

  const facts = [...p.facts];
  if (p.website) facts.push({ label: 'Site en ligne', value: host(p.website), href: p.website });

  const main = html`
    <article class="case" data-case data-slug="${p.slug}">
      <header class="case__hero">
        <nav class="crumbs" aria-label="Fil d'Ariane">
          <a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/projets/">Projets</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span>
        </nav>
        <p class="case__kind"><span class="tag-code">${pad2(index + 1)} / ${pad2(projects.length)}</span> ${esc(p.kind)}</p>
        <h1 class="case__title">
          <span class="case__name" data-split>${esc(p.title)}</span>
          <span class="visually-hidden"> — </span>
          <span class="case__headline">${esc(typo(p.headline))}</span>
        </h1>
      </header>

      ${mediaBlock(p, m)}

      <div class="case__layout">
        <aside class="case__rail" aria-label="Fiche du projet">
          <dl class="case__facts">
            ${facts
              .map(
                (f) => `<div><dt>${esc(f.label)}</dt><dd>${
                  f.href ? `<a href="${f.href}" target="_blank" rel="noopener">${esc(f.value)} <span aria-hidden="true">↗</span></a>` : esc(f.value)
                }</dd></div>`
              )
              .join('\n            ')}
          </dl>
          <ul class="case__stack-tags" aria-label="Technologies">
            ${p.stack.map((s) => `<li>${esc(s.name)}</li>`).join('')}
          </ul>
          ${
            p.website
              ? `<a class="btn-outline case__visit" href="${p.website}" target="_blank" rel="noopener"><span>Voir le site en ligne</span><span class="btn-outline__arrow" aria-hidden="true">↗</span></a>`
              : ''
          }
        </aside>

        <div class="case__body">
          <p class="case__intro">${esc(typo(introLead))}</p>
          ${introRest ? `<p class="case__intro-rest">${esc(typo(introRest))}</p>` : ''}

          ${block('enjeu', 'L’enjeu', `<p>${esc(typo(p.challenge))}</p>`)}
          ${block('solution', esc(typo(p.solutionTitle || 'La solution')), `<p>${esc(typo(p.solution))}</p>`)}
          ${block(
            'livrables',
            'Ce qui a été livré',
            `<ul class="case__features">
            ${p.features.map((f) => `<li><h3>${esc(f.title)}</h3><p>${esc(typo(f.text))}</p></li>`).join('\n            ')}
          </ul>`
          )}
          ${
            p.results?.length
              ? block(
                  'resultats',
                  'Résultats',
                  `<ul class="case__results">
            ${p.results
              .map(
                (r) => `<li><strong>${esc(r.value)}</strong><span>${esc(r.label)}</span>${
                  r.period || r.source ? `<small>${esc([r.period, r.source].filter(Boolean).join(' · '))}</small>` : ''
                }</li>`
              )
              .join('\n            ')}
          </ul>`
                )
              : ''
          }
          ${
            p.quote
              ? `<figure class="case__quote"><blockquote><p>${esc(typo(p.quote.text))}</p></blockquote><figcaption>${esc(p.quote.author)}${
                  p.quote.role ? `, ${esc(p.quote.role)}` : ''
                }</figcaption></figure>`
              : ''
          }
          ${block(
            'stack',
            'Stack technique',
            `<dl class="case__stack">
            ${p.stack.map((s) => `<div><dt>${esc(s.name)}</dt><dd>${esc(s.role)}</dd></div>`).join('\n            ')}
          </dl>`
          )}
          ${block('role', 'Mon rôle', `<p>${esc(typo(p.role))}</p>`)}
          ${
            p.gallery?.length
              ? block(
                  'galerie',
                  'En images',
                  `<div class="case__gallery">
            ${p.gallery
              .map(
                (g) => `<figure><img src="/assets/media/${g.src}" alt="${esc(g.alt)}" loading="lazy" decoding="async"${
                  g.width ? ` width="${g.width}" height="${g.height}"` : ''
                }>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}</figure>`
              )
              .join('\n            ')}
          </div>`
                )
              : ''
          }
          ${block(
            'services',
            'Services liés',
            `<ul class="case__services">
            ${p.services
              .map((slug) => serviceBySlug[slug])
              .filter(Boolean)
              .map((s) => `<li><a href="/services/${s.slug}.html">${esc(s.h1 || s.name)} <span aria-hidden="true">→</span></a></li>`)
              .join('\n            ')}
          </ul>`
          )}
        </div>
      </div>

      <aside class="case__cta">
        <p class="case__cta-title">Un projet du même type&nbsp;?</p>
        <p class="case__cta-text">Décrivez-le en quelques lignes : je vous réponds sous 24 h.</p>
        <a href="/contact.html" class="btn-outline" data-panel-trigger>
          <span>Démarrer un projet</span>
          <span class="btn-outline__arrow" aria-hidden="true">→</span>
        </a>
      </aside>

      ${pager(p)}
    </article>`;

  return page({
    assets,
    title,
    description,
    path,
    ogType: 'article',
    ogImage,
    ogImageAlt: m.alt,
    graph: projectGraph(p, { title, description, image: abs(ogImage) }),
    bodyClass: 'page-inner page-case',
    css: ['/css/pages.css'],
    js: ['/js/case.js'],
    main,
  });
}
