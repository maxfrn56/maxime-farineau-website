#!/usr/bin/env node
/**
 * Génère tout le site statique à partir de content/ et src/.
 *
 *   npm run build
 *
 * Sorties (à la racine, servies telles quelles) :
 *   index.html · contact.html · mentions-legales.html · 404.html
 *   projets/index.html · projets/<slug>.html · services/<slug>.html
 *   sitemap.xml · robots.txt · llms.txt · llms-full.txt
 *   vendor/  (Lenis copié depuis node_modules s'il est installé : `npm i lenis`)
 *
 * Aucune dépendance : Node 18+ suffit.
 */
import { writeFileSync, mkdirSync, readFileSync, existsSync, copyFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { site, person, services, faq, zone, geo, process as method } from '../content/site.mjs';
import { projects } from '../content/projects.mjs';
import { renderHome } from '../src/pages/home.mjs';
import { renderProject } from '../src/pages/project.mjs';
import { renderProjectsIndex, renderService, renderContact, renderLegal, renderNotFound } from '../src/pages/other.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Date de dernière modification : la plus récente entre site.updated et les fichiers de contenu.
{
  const newest = ['content/site.mjs', 'content/projects.mjs']
    .map((f) => statSync(join(ROOT, f)).mtime.toISOString().slice(0, 10))
    .sort()
    .pop();
  if (newest > site.updated) site.updated = newest;
}
const out = (rel, content) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  written.push(rel);
};
const written = [];

/* ── Lenis (défilement doux) : auto-hébergé si installé, sinon CDN ──────── */

function vendor() {
  const libs = [
    {
      from: 'node_modules/lenis/dist/lenis.min.js',
      to: 'vendor/lenis.min.js',
      cdn: 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js',
    },
  ];
  return libs.map((lib) => {
    if (existsSync(join(ROOT, lib.from))) {
      mkdirSync(join(ROOT, 'vendor'), { recursive: true });
      copyFileSync(join(ROOT, lib.from), join(ROOT, lib.to));
      return `/${lib.to}`;
    }
    if (existsSync(join(ROOT, lib.to))) return `/${lib.to}`;
    return lib.cdn;
  });
}

/* ── Empreinte de version : /css/v2.css → /css/v2.css?v=1a2b3c4d ────────── */

const hashCache = new Map();
function v(href) {
  if (hashCache.has(href)) return hashCache.get(href);
  const file = join(ROOT, href);
  let result = href;
  if (existsSync(file)) {
    const hash = createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8);
    result = `${href}?v=${hash}`;
  } else {
    console.warn(`  ! fichier introuvable : ${href}`);
  }
  hashCache.set(href, result);
  return result;
}

const assets = { v, vendor: vendor() };

/* ── Pages ─────────────────────────────────────────────────────────────── */

out('index.html', renderHome(assets));
out('contact.html', renderContact(assets));
out('mentions-legales.html', renderLegal(assets));
out('404.html', renderNotFound(assets));
out('projets/index.html', renderProjectsIndex(assets));
for (const p of projects) out(`projets/${p.slug}.html`, renderProject(p, assets));
const servicePages = services.filter((s) => s.page);
for (const s of servicePages) out(`services/${s.slug}.html`, renderService(s, assets));

/* ── sitemap.xml ───────────────────────────────────────────────────────── */

const urls = [
  { path: '/', priority: '1.0' },
  { path: '/projets/', priority: '0.9' },
  ...servicePages.map((s) => ({ path: `/services/${s.slug}.html`, priority: '0.9' })),
  ...projects.map((p) => ({ path: `/projets/${p.slug}.html`, priority: '0.8' })),
  { path: '/contact.html', priority: '0.6' },
  { path: '/mentions-legales.html', priority: '0.2' },
];
out(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${site.url}${u.path}</loc>
    <lastmod>${site.updated}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
);

/* ── robots.txt ────────────────────────────────────────────────────────── */

const aiBots = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'MistralAI-User', 'CCBot',
];
out(
  'robots.txt',
  `# maximefarineau.com — tout le site est ouvert à l'indexation,
# y compris aux robots des moteurs d'IA (nommés ci-dessous pour lever toute ambiguïté).

User-agent: *
Allow: /

${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${site.url}/sitemap.xml

# Résumé du site pour les modèles de langage :
# ${site.url}/llms.txt
# ${site.url}/llms-full.txt
`
);

/* ── llms.txt (résumé) et llms-full.txt (contenu complet) ──────────────── */

const u = (path) => `${site.url}${path}`;
const cities = [...zone.primary, ...zone.nearby].join(', ');

out(
  'llms.txt',
  `# Maxime Farineau

> ${person.bio}

- Activité : ${person.jobTitle}
- Lieu : ${person.city} (${person.postalCode}), ${person.area}, France
- Zone d'intervention : ${cities} ; ${zone.remote.toLowerCase()}
- Contact : ${person.email} · ${person.phoneDisplay}
- Site : ${u('/')}

## Services

${servicePages
  .map((s) => `- [${s.h1}](${u(`/services/${s.slug}.html`)}) : ${s.lead}${s.from ? ` À partir de ${s.from}.` : ' Sur devis.'}`)
  .join('\n')}
${services
  .filter((s) => !s.page)
  .map((s) => `- ${s.name} : ${s.lead}`)
  .join('\n')}

## Projets réalisés

${projects.map((p) => `- [${p.title}](${u(`/projets/${p.slug}.html`)}) (${p.year}, ${p.location}) : ${p.summary}`).join('\n')}

## GEO (Generative Engine Optimization)

${geo.definition}

- [Audit GEO](${u('/services/audit-geo.html')})
- [Geostia](https://www.geostia.com/) : logiciel de suivi GEO cofondé par Maxime Farineau

## Pages

- [Accueil](${u('/')})
- [Tous les projets](${u('/projets/')})
- [Contact](${u('/contact.html')})
- [Version complète pour les modèles de langage](${u('/llms-full.txt')})
`
);

out(
  'llms-full.txt',
  `# Maxime Farineau — contenu complet du site

> ${person.bio}

Dernière mise à jour : ${site.updated}
Source : ${u('/')}

## Identité

- Nom : ${person.name}
- Activité : ${person.jobTitle}
- Statut : freelance (entreprise individuelle), SIRET ${person.siret}
- Lieu : ${person.city} (${person.postalCode}), ${person.area}, ${person.department}, France
- Zone d'intervention : ${cities} ; ${zone.remote.toLowerCase()}
- E-mail : ${person.email}
- Téléphone : ${person.phoneDisplay}
- LinkedIn : ${person.sameAs[0]}
- GitHub : ${person.sameAs[1]}

## Services

${services
  .map(
    (s) => `### ${s.h1 || s.name}
${s.page ? `Page : ${u(`/services/${s.slug}.html`)}\n` : ''}
${s.answer || s.lead}

- Tarif : ${s.from ? `à partir de ${s.from}` : 'sur devis'}
${s.delay ? `- Délai indicatif : ${s.delay}\n` : ''}${s.includes.map((i) => `- ${i}`).join('\n')}
${s.forWho ? `\nPour qui : ${s.forWho}\n` : ''}${
      s.faq?.length ? '\n' + s.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n') + '\n' : ''
    }`
  )
  .join('\n')}

## Méthode

${method.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join('\n')}

## Projets réalisés

${projects
  .map(
    (p) => `### ${p.title} — ${p.headline}
Page : ${u(`/projets/${p.slug}.html`)}
${p.website ? `Site en ligne : ${p.website}\n` : ''}
- Client : ${p.client}
- Secteur : ${p.sector}
- Lieu : ${p.location}
- Année : ${p.year}
- Type : ${p.kind}
- Technologies : ${p.stack.map((s) => s.name).join(', ')}

${p.intro}

**L'enjeu.** ${p.challenge}

**La solution.** ${p.solution}

**Ce qui a été livré :**
${p.features.map((f) => `- ${f.title} : ${f.text}`).join('\n')}

**Rôle de Maxime Farineau.** ${p.role}
`
  )
  .join('\n')}

## GEO (Generative Engine Optimization)

${geo.definition}

${geo.steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join('\n')}

Moteurs concernés : ${geo.engines.join(', ')}.

## Questions fréquentes

${faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}
`
);

/* ── Contrôles : liens internes et JSON-LD ─────────────────────────────── */

let problems = 0;
const htmlFiles = written.filter((f) => f.endsWith('.html'));
for (const rel of htmlFiles) {
  const source = readFileSync(join(ROOT, rel), 'utf8');
  for (const [, block] of source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block); } catch (e) { problems++; console.error(`  ✗ JSON-LD invalide dans ${rel} : ${e.message}`); }
  }
  for (const [, href] of source.matchAll(/(?:href|src|poster|data-src)="(\/[^"#?]*)[^"]*"/g)) {
    if (href.startsWith('//') || href === '/api/send') continue;
    const target = href.endsWith('/') ? join(ROOT, href, 'index.html') : join(ROOT, href);
    if (!existsSync(target)) { problems++; console.error(`  ✗ lien cassé dans ${rel} : ${href}`); }
  }
  const h1 = (source.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) { problems++; console.error(`  ✗ ${rel} : ${h1} balises <h1> (1 attendue)`); }
}

console.log(`✓ ${written.length} fichiers générés (${htmlFiles.length} pages)`);
console.log(`  Lenis : ${assets.vendor[0].startsWith('http') ? 'CDN (npm i lenis pour l\'auto-héberger)' : 'auto-hébergé'}`);
if (problems) {
  console.error(`✗ ${problems} problème(s) à corriger`);
  process.exitCode = 1;
}
