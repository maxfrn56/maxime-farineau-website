/**
 * Données structurées schema.org.
 * Un seul graphe d'entités, référencées par @id d'une page à l'autre :
 *   #person   → Maxime Farineau
 *   #business → son activité (ProfessionalService)
 *   #website  → le site
 */
import { site, person, zone, services, faq as homeFaq } from '../content/site.mjs';
import { projects } from '../content/projects.mjs';

const abs = (path) => (path.startsWith('http') ? path : `${site.url}${path}`);
export const ID = {
  person: `${site.url}/#person`,
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
  geostia: 'https://www.geostia.com/#organization',
};

const address = () => ({
  '@type': 'PostalAddress',
  addressLocality: person.city,
  postalCode: person.postalCode,
  addressRegion: person.region,
  addressCountry: person.country,
});

const areaServed = () => [
  ...[...zone.primary, ...zone.nearby].map((name) => ({ '@type': 'City', name })),
  { '@type': 'AdministrativeArea', name: 'Pays Basque' },
  { '@type': 'Country', name: 'France' },
];

export function personNode() {
  return {
    '@type': 'Person',
    '@id': ID.person,
    name: person.name,
    givenName: person.givenName,
    familyName: person.familyName,
    jobTitle: person.jobTitle,
    description: person.bio,
    url: `${site.url}/`,
    email: person.email,
    telephone: person.phone,
    address: address(),
    homeLocation: { '@type': 'City', name: person.city },
    knowsAbout: person.knowsAbout,
    knowsLanguage: ['fr'],
    sameAs: person.sameAs,
    worksFor: { '@id': ID.business },
  };
}

export function businessNode() {
  const offers = services
    .filter((s) => s.page)
    .map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.h1,
        url: abs(`/services/${s.slug}.html`),
      },
      ...(s.from
        ? {
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: Number(s.from.replace(/[^\d]/g, '')),
              priceCurrency: 'EUR',
            },
          }
        : {}),
    }));

  return {
    '@type': 'ProfessionalService',
    '@id': ID.business,
    name: 'Maxime Farineau — Développeur web & consultant GEO',
    description:
      "Création de sites internet, de boutiques en ligne et d'applications web sur mesure, et audits GEO, à Biarritz et au Pays Basque.",
    url: `${site.url}/`,
    image: abs(site.ogImage),
    logo: abs('/assets/logo.png'),
    email: person.email,
    telephone: person.phone,
    priceRange: '€€',
    address: address(),
    geo: { '@type': 'GeoCoordinates', latitude: person.geo.lat, longitude: person.geo.lng },
    areaServed: areaServed(),
    founder: { '@id': ID.person },
    identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: person.siret },
    sameAs: person.sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services de développement web et de GEO',
      itemListElement: offers,
    },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    url: `${site.url}/`,
    name: site.name,
    description:
      'Portfolio de Maxime Farineau, développeur web full stack freelance et consultant GEO à Biarritz.',
    inLanguage: site.lang,
    publisher: { '@id': ID.person },
  };
}

export function geostiaNode() {
  return {
    '@type': 'Organization',
    '@id': ID.geostia,
    name: 'Geostia',
    url: 'https://www.geostia.com/',
    description: 'Logiciel français de suivi de la visibilité des marques dans les IA génératives (GEO).',
    founder: { '@id': ID.person },
  };
}

export function faqNode(items, id) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbNode(trail, id) {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      ...(t.path ? { item: abs(t.path) } : {}),
    })),
  };
}

function projectListNode(id) {
  return {
    '@type': 'ItemList',
    '@id': id,
    name: 'Projets réalisés par Maxime Farineau',
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${p.title} — ${p.headline}`,
      url: abs(`/projets/${p.slug}.html`),
    })),
  };
}

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });

/* ── Pages ─────────────────────────────────────────────────────────────── */

export function homeGraph({ title, description }) {
  const url = `${site.url}/`;
  return graph(
    websiteNode(),
    personNode(),
    businessNode(),
    geostiaNode(),
    {
      '@type': ['WebPage', 'ProfilePage'],
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: site.lang,
      isPartOf: { '@id': ID.website },
      about: { '@id': ID.person },
      mainEntity: { '@id': ID.person },
      primaryImageOfPage: abs(site.ogImage),
      dateModified: site.updated,
    },
    projectListNode(`${url}#projets`),
    faqNode(homeFaq, `${url}#faq`)
  );
}

export function projectGraph(p, { title, description, image }) {
  const url = abs(`/projets/${p.slug}.html`);
  const isSoftware = /saas/i.test(p.kind);
  const work = {
    '@type': isSoftware ? ['CreativeWork', 'SoftwareApplication'] : ['CreativeWork', 'WebSite'],
    '@id': `${url}#work`,
    name: p.title,
    headline: p.headline,
    description: p.summary,
    dateCreated: p.year,
    inLanguage: site.lang,
    creator: { '@id': ID.person },
    genre: p.kind,
    keywords: [...p.stack.map((s) => s.name), p.sector].join(', '),
    ...(image ? { image } : {}),
    ...(p.website ? { url: p.website } : {}),
    ...(isSoftware ? { applicationCategory: 'BusinessApplication', operatingSystem: 'Web' } : {}),
    ...(p.slug === 'geostia' ? { publisher: { '@id': ID.geostia } } : {}),
  };
  if (!isSoftware) {
    work.about = {
      '@type': /restaur/i.test(p.sector) ? 'Restaurant' : 'Organization',
      name: p.client,
      ...(p.website ? { url: p.website } : {}),
      ...(p.location && p.location !== 'France'
        ? { address: { '@type': 'PostalAddress', addressLocality: p.location.split(' · ')[0], addressCountry: 'FR' } }
        : {}),
    };
  }
  return graph(
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: site.lang,
      isPartOf: { '@id': ID.website },
      author: { '@id': ID.person },
      mainEntity: { '@id': `${url}#work` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: site.updated,
      ...(image ? { primaryImageOfPage: image } : {}),
    },
    work,
    breadcrumbNode(
      [
        { name: 'Accueil', path: '/' },
        { name: 'Projets', path: '/projets/' },
        { name: p.title },
      ],
      `${url}#breadcrumb`
    ),
    { '@type': 'Person', '@id': ID.person, name: person.name, url: `${site.url}/`, jobTitle: person.jobTitle }
  );
}

export function projectsIndexGraph({ title, description }) {
  const url = abs('/projets/');
  return graph(
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: site.lang,
      isPartOf: { '@id': ID.website },
      author: { '@id': ID.person },
      mainEntity: { '@id': `${url}#liste` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: site.updated,
    },
    projectListNode(`${url}#liste`),
    breadcrumbNode([{ name: 'Accueil', path: '/' }, { name: 'Projets' }], `${url}#breadcrumb`),
    { '@type': 'Person', '@id': ID.person, name: person.name, url: `${site.url}/`, jobTitle: person.jobTitle }
  );
}

export function serviceGraph(s, { title, description }) {
  const url = abs(`/services/${s.slug}.html`);
  return graph(
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: site.lang,
      isPartOf: { '@id': ID.website },
      author: { '@id': ID.person },
      mainEntity: { '@id': `${url}#service` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: site.updated,
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.h1,
      serviceType: s.name,
      description: s.answer,
      url,
      provider: { '@id': ID.business },
      areaServed: areaServed(),
      ...(s.from
        ? {
            offers: {
              '@type': 'Offer',
              priceCurrency: 'EUR',
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: Number(s.from.replace(/[^\d]/g, '')),
                priceCurrency: 'EUR',
              },
            },
          }
        : {}),
    },
    {
      '@type': 'ProfessionalService',
      '@id': ID.business,
      name: 'Maxime Farineau — Développeur web & consultant GEO',
      url: `${site.url}/`,
      telephone: person.phone,
      email: person.email,
      address: address(),
      founder: { '@id': ID.person },
    },
    { '@type': 'Person', '@id': ID.person, name: person.name, url: `${site.url}/`, jobTitle: person.jobTitle },
    breadcrumbNode(
      [{ name: 'Accueil', path: '/' }, { name: 'Services', path: '/#services' }, { name: s.navName }],
      `${url}#breadcrumb`
    ),
    s.faq?.length ? faqNode(s.faq, `${url}#faq`) : null
  );
}

export function contactGraph({ title, description }) {
  const url = abs('/contact.html');
  return graph(
    {
      '@type': 'ContactPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: site.lang,
      isPartOf: { '@id': ID.website },
      about: { '@id': ID.business },
      dateModified: site.updated,
    },
    businessNode(),
    { '@type': 'Person', '@id': ID.person, name: person.name, url: `${site.url}/`, jobTitle: person.jobTitle }
  );
}
