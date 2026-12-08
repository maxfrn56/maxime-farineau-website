/**
 * Source de vérité du site — identité, zone, services, méthode, FAQ.
 * Tout ce qui est écrit ici alimente à la fois le HTML, les données
 * structurées (JSON-LD), le sitemap et llms.txt.
 * Après modification : `npm run build`.
 */

export const site = {
  url: 'https://maximefarineau.com',
  name: 'Maxime Farineau',
  lang: 'fr-FR',
  locale: 'fr_FR',
  ogImage: '/assets/og-cover.jpg',
  gtmId: 'GTM-M9QXRK38',
  themeColor: '#0A0A0A',
  // Date de dernière révision éditoriale (sitemap + JSON-LD dateModified).
  updated: '2026-12-06',
};

export const person = {
  name: 'Maxime Farineau',
  givenName: 'Maxime',
  familyName: 'Farineau',
  jobTitle: 'Développeur web full stack freelance et consultant GEO',
  shortRole: 'Développeur web full stack & consultant GEO',
  email: 'contact@maximefarineau.com',
  phone: '+33669347443',
  phoneDisplay: '06 69 34 74 43',
  siret: '95301853800025',
  // Lieu d'exercice affiché (le siège administratif reste dans les mentions légales).
  city: 'Biarritz',
  postalCode: '64200',
  region: 'Nouvelle-Aquitaine',
  department: 'Pyrénées-Atlantiques',
  area: 'Pays Basque',
  country: 'FR',
  geo: { lat: 43.4832, lng: -1.5586 },
  sameAs: [
    'https://www.linkedin.com/in/maxime-farineau-5a2b3b228/',
    'https://github.com/maxfrn56',
  ],
  directoryLinks: [
    { label: 'Référencé sur Webmaster Pro', url: 'https://www.votre-webmaster.pro/biarritz/' },
  ],
  knowsAbout: [
    'Développement web',
    'Création de site internet',
    'E-commerce',
    'Application web',
    'SaaS',
    'GEO (Generative Engine Optimization)',
    'Audit de visibilité dans les IA génératives',
    'SEO technique',
    'SEO local',
    'Intégration IA',
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'PostgreSQL',
    'Shopify',
    'PrestaShop',
    'Stripe',
    'GSAP',
    'WebGL',
  ],
  bio:
    "Maxime Farineau est développeur web full stack freelance et consultant GEO à Biarritz. Il conçoit des sites vitrines, des boutiques en ligne et des applications web sur mesure pour les entreprises du Pays Basque et de toute la France, et audite la façon dont les marques sont citées par ChatGPT, Gemini, Perplexity et les AI Overviews de Google. Il est le cofondateur de Geostia, un logiciel de suivi de la visibilité dans les IA.",
};

/** Zone d'intervention — utilisée dans le contenu et dans areaServed. */
export const zone = {
  primary: ['Biarritz', 'Anglet', 'Bayonne'],
  nearby: ['Bidart', 'Guéthary', 'Saint-Jean-de-Luz', 'Hendaye'],
  remote: 'France entière, à distance',
  text:
    "Basé à Biarritz, je travaille avec les entreprises de Biarritz, Anglet et Bayonne, et de toute la côte basque jusqu'à Saint-Jean-de-Luz et Hendaye. J'interviens aussi partout en France : le restaurant La Marine, à Quiberon, fait partie de mes clients.",
};

export const nav = [
  { label: 'Projets', href: '/#projets' },
  { label: 'Services', href: '/#services' },
  { label: 'GEO', href: '/#geo' },
  { label: 'À propos', href: '/#a-propos' },
];

/**
 * Services.
 * `page: true` → une page dédiée est générée dans /services/<slug>.html
 * `from` / `delay` : chiffres publiés par Maxime, à tenir à jour.
 */
export const services = [
  {
    slug: 'creation-site-internet-biarritz',
    page: true,
    name: 'Site vitrine',
    navName: 'Site vitrine',
    h1: 'Création de site internet à Biarritz',
    metaTitle: 'Création de site internet à Biarritz | Maxime Farineau',
    metaDescription:
      "Création de site vitrine sur mesure à Biarritz et au Pays Basque : design, développement, SEO local et formation. À partir de 700 €, en 4 semaines environ.",
    lead: 'Un site qui présente votre activité avec clarté, se charge vite et vous ressemble.',
    answer:
      "Je crée des sites vitrines sur mesure pour les commerces, restaurants, indépendants et PME de Biarritz et du Pays Basque. Chaque site est conçu pour être trouvé sur Google, compris par les IA et simple à mettre à jour. Le tarif démarre à 700 € et la mise en ligne prend environ 4 semaines.",
    from: '700 €',
    delay: '4 semaines',
    includesLead:
      "Vous recevez un site en ligne, conçu sur mesure, prêt à être trouvé sur Google et cité par les IA, et vous savez le mettre à jour vous-même. Concrètement :",
    includes: [
      'Architecture SEO et structure sémantique dès le wireframe',
      'Design sur mesure et micro-interactions fluides',
      'CMS ou stack React / Next.js selon vos besoins',
      'Formulaires, statistiques et outils tiers connectés',
      'Référencement local : fiche Google, données structurées, pages par activité',
      'Formation à la prise en main incluse',
    ],
    forWho:
      "Restaurants, commerces, artisans, professions libérales, coachs et indépendants qui ont besoin d'une présence en ligne claire, et d'être trouvés quand on cherche leur activité à Biarritz, Anglet ou Bayonne.",
    projects: ['la-marine', 'saline-ceviche', 'cap-nage', 'laetitia-nutrition'],
    faq: [
      {
        q: 'Combien coûte un site vitrine à Biarritz ?',
        a: "Un site vitrine sur mesure démarre à 700 €. Le prix dépend du nombre de pages, du design et des fonctionnalités : réservation, blog, multilingue. Vous recevez un devis détaillé après un premier échange.",
      },
      {
        q: 'En combien de temps le site est-il en ligne ?',
        a: "Comptez environ 4 semaines entre la validation du devis et la mise en ligne d'un site vitrine, à condition que les contenus (textes, photos) soient prêts.",
      },
      {
        q: 'Pourrai-je modifier le site moi-même ?',
        a: "Oui. Selon le projet, le site est livré avec un CMS ou un back-office sur mesure, et une formation à la prise en main est incluse.",
      },
      {
        q: 'Pouvez-vous refondre un site existant au Pays Basque ?',
        a: "Oui. Une refonte suit la même méthode qu'une création : je reprends ce qui fonctionne (contenus, adresses déjà référencées), je redirige les anciennes pages vers les nouvelles pour ne pas perdre le référencement, puis je refais la structure, le design et le code. Je travaille avec les entreprises de Biarritz, Anglet, Bayonne et de toute la côte basque.",
      },
    ],
    cta: 'Parler de mon site vitrine',
  },
  {
    slug: 'site-e-commerce',
    page: true,
    name: 'Site e-commerce',
    navName: 'Site e-commerce',
    h1: 'Création de site e-commerce à Biarritz et au Pays Basque',
    metaTitle: 'Création de site e-commerce à Biarritz | Maxime Farineau',
    metaDescription:
      "Boutique en ligne Shopify, PrestaShop ou sur mesure : tunnel d'achat mobile, paiement Stripe, gestion simple. À partir de 1 800 €, à Biarritz.",
    lead: "Une boutique pensée pour vendre : parcours d'achat fluide, paiement sécurisé, gestion simple.",
    answer:
      "Je développe des boutiques en ligne sur Shopify, PrestaShop ou sur mesure (Node.js, React) pour les marques et commerçants du Pays Basque et d'ailleurs. Le tunnel de commande est conçu d'abord pour le mobile, le paiement passe par un prestataire sécurisé comme Stripe, et vous gérez produits et commandes vous-même. Le tarif démarre à 1 800 € pour une mise en ligne en 8 semaines environ.",
    from: '1 800 €',
    delay: '8 semaines',
    includesLead:
      "Vous recevez une boutique prête à vendre : catalogue en ligne, paiement encaissé, commandes que vous gérez vous-même. Concrètement :",
    includes: [
      'Shopify, PrestaShop ou solution sur mesure Node.js / React',
      'Tunnel de commande optimisé pour le mobile',
      'Paiement sécurisé (Stripe), livraison et retours paramétrés',
      'Connexion ERP, stock et logistique si besoin',
      'Suivi des ventes et statistiques e-commerce',
    ],
    forWho:
      "Marques, créateurs, restaurants et commerces qui veulent vendre en ligne : catalogue, commande à emporter, click and collect ou boutique complète.",
    projects: ['jmmc-shop', 'saline-ceviche'],
    faq: [
      {
        q: 'Shopify, PrestaShop ou sur mesure : que choisir ?',
        a: "Shopify convient pour démarrer vite avec un catalogue simple. PrestaShop offre plus de contrôle sur le catalogue et l'hébergement. Le sur mesure se justifie quand la vente est liée à un métier précis, comme la commande en ligne d'un restaurant. Le choix se fait après un échange sur votre activité.",
      },
      {
        q: 'Combien coûte une boutique en ligne ?',
        a: "Une boutique en ligne démarre à 1 800 €. Le budget dépend de la plateforme, du nombre de produits, des modes de livraison et des connexions avec vos outils (stock, facturation).",
      },
    ],
    cta: 'Lancer ma boutique',
  },
  {
    slug: 'application-web-sur-mesure',
    page: true,
    name: 'Application web & SaaS',
    navName: 'Application web',
    h1: 'Développement d’application web et de SaaS sur mesure',
    metaTitle: 'Application web & SaaS sur mesure | Maxime Farineau',
    metaDescription:
      "Outils métier, SaaS et plateformes sur mesure en React, Next.js, Node.js et Python : conception, développement et déploiement par un freelance à Biarritz.",
    lead: 'Outils métier, SaaS et plateformes : robustes, évolutifs et pensés pour ceux qui les utilisent.',
    answer:
      "Je conçois et développe des applications web sur mesure : outils métier, back-offices, plateformes de réservation et SaaS complets. Je couvre tout le cycle, de la conception produit au déploiement, avec React ou Next.js côté interface et Node.js ou Python côté serveur. Trois SaaS livrés en donnent la mesure : Geostia, Time Saving et SimplyLeads.",
    from: null,
    delay: '12 semaines',
    includesLead:
      "Vous recevez une application en production, hébergée, documentée et transmissible à une autre équipe, avec une première version utilisable en 12 semaines environ. Concrètement :",
    includes: [
      'Architecture React / Next.js et API Node.js ou Python',
      'Authentification, rôles, tableaux de bord et workflows',
      'API REST ou GraphQL et connexion aux services tiers',
      'Déploiement cloud, intégration continue et supervision',
      'Documentation technique et passation à votre équipe',
    ],
    forWho:
      "Entreprises qui veulent remplacer un tableur ou un logiciel inadapté par un outil à leur main, et porteurs de projet qui lancent un SaaS.",
    projects: ['geostia', 'time-saving', 'simply-leads'],
    faq: [
      {
        q: 'Combien de temps faut-il pour développer une application web ?',
        a: "Une première version utilisable demande en général autour de 12 semaines. Le calendrier précis dépend du périmètre : nombre d'écrans, rôles utilisateurs, intégrations.",
      },
      {
        q: 'Quelles technologies pour une application web ?',
        a: "React ou Next.js pour l'interface, Node.js ou Python pour le serveur, PostgreSQL pour les données. Le choix final dépend de votre équipe, de vos outils existants et des intégrations à prévoir.",
      },
      {
        q: 'Pouvez-vous intégrer une API de paiement dans un site existant ?',
        a: "Oui. J'intègre Stripe (paiement, abonnements, webhooks) dans un site ou une application déjà en ligne, sans tout reconstruire. Pour Saline Ceviche Bar, à Biarritz, j'ai relié la commande en ligne à Stripe Checkout : chaque paiement confirmé est synchronisé avec le serveur du restaurant par webhook.",
      },
    ],
    cta: 'Concevoir mon application',
  },
  {
    slug: 'audit-geo',
    page: true,
    name: 'GEO · Visibilité IA',
    navName: 'Audit GEO',
    h1: 'Audit GEO : votre marque est-elle citée par les IA ?',
    metaTitle: 'Audit GEO : être cité par ChatGPT et Gemini | Maxime Farineau',
    metaDescription:
      "Audit GEO : mesurez si ChatGPT, Gemini, Perplexity, Claude et Google AI Overviews citent votre marque, et obtenez un plan d'actions priorisé.",
    lead:
      "Le GEO fait citer votre entreprise dans les réponses de ChatGPT, Gemini, Perplexity, Claude et des AI Overviews.",
    answer:
      "Un audit GEO mesure si les IA génératives citent votre marque quand vos clients leur posent leurs questions, à quel rang, sur quel ton et face à quels concurrents. Je teste vos requêtes métier sur plusieurs modèles, je vérifie que vos pages sont lisibles et citables par les robots IA, puis je vous remets un plan d'actions priorisé. Le suivi dans la durée se fait avec Geostia, le logiciel que j'ai cofondé.",
    from: null,
    delay: null,
    includesLead:
      "Vous recevez une mesure de votre visibilité dans les IA et un plan d'actions classé par priorité, que vous pouvez appliquer vous-même ou me confier. Concrètement :",
    includes: [
      'Audit multi-modèles : mention, position, tonalité, sources et concurrents',
      'Accès des robots IA (GPTBot, ClaudeBot, PerplexityBot) et contenu lisible sans JavaScript',
      'Citabilité : réponses directes, structure, JSON-LD et signaux d’entité',
      'Plan d’amélioration priorisé, pas une simple liste de mots-clés',
      'Suivi quotidien possible avec Geostia',
    ],
    forWho:
      "Marques, SaaS, e-commerçants et entreprises locales dont les clients demandent déjà conseil à ChatGPT ou Perplexity avant de choisir un prestataire.",
    projects: ['geostia'],
    faq: [
      {
        q: 'Quelle différence entre SEO et GEO ?',
        a: "Le SEO vise le classement d'une page dans les résultats de Google. Le GEO vise la citation de votre marque dans la réponse rédigée par une IA. Les deux se complètent : une page bien structurée et citée par des sources fiables sert l'un et l'autre.",
      },
      {
        q: 'Quelles IA sont testées lors d’un audit GEO ?',
        a: "L'audit porte sur ChatGPT, Gemini, Perplexity, Claude et les AI Overviews de Google. Geostia permet ensuite de suivre trois moteurs au choix parmi huit, chaque jour.",
      },
      {
        q: 'Un audit GEO garantit-il d’être cité ?',
        a: "Non. L'audit mesure votre situation et classe les actions par priorité. La mesure est disponible tout de suite, mais aucun délai ne peut être garanti pour l'effet des actions, car chaque modèle évolue à son rythme.",
      },
      {
        q: 'Faites-vous aussi du référencement SEO classique à Anglet, Biarritz ou Bayonne ?',
        a: "Oui. Pour un site de services, l'audit SEO couvre la technique (vitesse, balises, sitemap, données structurées), le contenu et le référencement local : fiche Google Business, avis, citations locales. Il est rendu en 10 jours environ. Je travaille avec les entreprises d'Anglet, Biarritz et Bayonne, et je combine souvent SEO et GEO, puisqu'une page bien structurée sert les deux.",
      },
    ],
    cta: 'Auditer ma visibilité IA',
  },
  {
    slug: 'integration-ia',
    page: true,
    name: 'Intégration IA',
    navName: 'Intégration IA',
    h1: 'Intégration d’IA dans le site et les outils des PME du Pays Basque',
    metaTitle: 'Intégration IA & automatisation | Maxime Farineau',
    metaDescription:
      "Assistants IA, RAG sur vos documents, automatisation de la prospection et du support : OpenAI, Anthropic, Gemini ou open source, dans le respect du RGPD.",
    lead: 'Automatisez les tâches répétitives et enrichissez vos outils avec des assistants IA sur mesure.',
    answer:
      "Développeur freelance à Biarritz, j'intègre des modèles d'IA dans le site et les outils existants des PME du Pays Basque et d'ailleurs : assistants qui répondent à partir de vos documents, qualification automatique de prospects, rédaction d'e-mails personnalisés, reporting. Je travaille avec les modèles d'OpenAI, d'Anthropic, de Google (Gemini) ou open source, avec un hébergement européen possible. Un premier prototype est en général livré en 3 semaines.",
    from: null,
    delay: '3 semaines pour un prototype',
    includes: [
      'Chatbots et RAG sur vos documents internes',
      'Automatisation CRM, support et reporting',
      'OpenAI, Anthropic, Gemini ou modèles open source',
      'Conformité RGPD et hébergement en Europe possible',
    ],
    forWho:
      "Équipes commerciales, support et opérations qui perdent du temps sur des tâches répétitives : recherche de prospects, tri de demandes, saisie, comptes rendus.",
    projects: ['time-saving', 'geostia'],
    faq: [
      {
        q: 'Mes données sont-elles envoyées à des tiers ?',
        a: "Cela dépend du modèle choisi. Quand la confidentialité l'exige, l'intégration s'appuie sur un hébergement européen ou sur un modèle open source hébergé chez vous. Ce point est tranché avant tout développement.",
      },
      {
        q: 'Quelle IA intégrer dans le site d’une PME ?',
        a: "Les besoins les plus fréquents sont un assistant qui répond aux visiteurs à partir de vos propres documents (tarifs, horaires, fiches produits), le tri automatique des demandes reçues par le formulaire et la rédaction de réponses à valider. Je commence par un prototype livré en 3 semaines environ, pour vérifier l'utilité avant d'aller plus loin.",
      },
    ],
    cta: 'Explorer l’intégration IA',
  },
  {
    slug: 'api-integrations',
    page: false,
    name: 'API & intégrations',
    navName: 'API & intégrations',
    lead:
      'Reliez votre site ou votre application à vos outils : CRM, paiement, ERP, newsletter, automatisations.',
    from: null,
    delay: '3 semaines',
    includes: [
      'API REST, GraphQL et webhooks sur mesure',
      'Stripe, PayPal, HubSpot, Notion, Airtable, Zapier / Make',
      'Synchronisation CRM, stocks, facturation et e-mailing',
      'Documentation OpenAPI et tests d’intégration',
      'Sécurisation des clés, journaux et gestion des erreurs',
    ],
    cta: 'Connecter mes outils',
  },
  {
    slug: 'seo-referencement',
    page: false,
    name: 'SEO & référencement local',
    navName: 'SEO local',
    lead:
      'Un référencement naturel durable sur Google, et une présence locale solide à Biarritz et au Pays Basque.',
    from: null,
    delay: 'Audit en 10 jours',
    includes: [
      'Audit SEO technique, sémantique et concurrentiel',
      'Balises, maillage interne, sitemap et données structurées',
      'Google Search Console et suivi des positions',
      'Contenus alignés sur l’intention de recherche',
      'SEO local : fiche Google Business, avis, citations locales',
    ],
    cta: 'Améliorer mon référencement',
  },
  {
    slug: 'ux-ui-design',
    page: false,
    name: 'UX/UI & design',
    navName: 'UX/UI & design',
    lead:
      'Interfaces claires et identité visuelle cohérente, du wireframe au design system.',
    from: null,
    delay: 'Maquette en 2 semaines',
    includes: [
      'Wireframes, prototypes Figma et tests utilisateurs',
      'Design system, typographie et palette sur mesure',
      'Interface responsive pensée d’abord pour le mobile',
      'Accessibilité : contrastes, navigation au clavier',
      'Passation développeur et exports',
    ],
    cta: 'Dessiner mon interface',
  },
  {
    slug: 'maintenance',
    page: false,
    name: 'Maintenance & évolution',
    navName: 'Maintenance',
    lead:
      'Votre site reste sécurisé, rapide et à jour : corrections, évolutions et supervision.',
    from: null,
    delay: null,
    includes: [
      'Correctifs, mises à jour de sécurité et dépendances',
      'Supervision de la disponibilité et des performances',
      'Petites évolutions fonctionnelles et de contenu',
      'Sauvegardes automatiques et plan de reprise',
      'Rapport mensuel et point de suivi',
    ],
    cta: 'Sécuriser mon site',
  },
];

/** Méthode — une vraie séquence, d'où la numérotation. */
export const process = [
  {
    title: 'Échange et cadrage',
    text: "On parle de votre activité, de vos clients et de ce que le site doit accomplir. Vous recevez un devis détaillé.",
  },
  {
    title: 'Structure et maquette',
    text: "Je pose l'arborescence, la structure SEO et le design. Vous validez la maquette avant le développement.",
  },
  {
    title: 'Développement',
    text: "Je développe le site et vous montre l'avancement à chaque étape clé.",
  },
  {
    title: 'Mise en ligne et suivi',
    text: "Mise en production, formation à la prise en main, puis maintenance et évolutions si vous le souhaitez.",
  },
];

/** GEO — section d'accueil. */
export const geo = {
  definition:
    "Le GEO (Generative Engine Optimization) consiste à mesurer et améliorer la présence d'une entreprise dans les réponses des IA génératives. Quand un prospect demande « quelle entreprise choisir », ChatGPT, Gemini, Perplexity, Claude et les AI Overviews de Google citent quelques marques. L'audit dit si vous en faites partie, ce que les modèles affirment à votre sujet, et quels contenus ou signaux manquent pour être cité.",
  steps: [
    {
      title: 'Les questions de vos clients',
      text: "Les vraies questions de votre marché, posées plusieurs fois sur chaque modèle, en session neutre. On note la mention, la place dans la réponse, la tonalité, les sources citées et les concurrents.",
    },
    {
      title: 'La citabilité de vos pages',
      text: "Pages lisibles par les robots IA, réponse claire dès les premières lignes, titres autonomes, données structurées et identité cohérente : nom, auteur, activité.",
    },
    {
      title: 'Le plan d’actions',
      text: "Un score de visibilité, un taux de citation et une part de voix, puis des actions classées par priorité. Geostia rejoue les questions chaque jour pour suivre l'effet.",
    },
  ],
  engines: ['ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Google AI Overviews'],
};

/** FAQ générale (accueil) — reprise à l'identique dans le JSON-LD FAQPage. */
export const faq = [
  {
    q: 'Qui est Maxime Farineau ?',
    a: "Maxime Farineau est un développeur web full stack freelance et consultant GEO basé à Biarritz. Il crée des sites vitrines, des boutiques en ligne et des applications web sur mesure, et audite la visibilité des marques dans les IA génératives. Il a cofondé Geostia, un logiciel de suivi GEO.",
  },
  {
    q: 'Combien coûte un site internet à Biarritz ?',
    a: "Un site vitrine sur mesure démarre à 700 € et une boutique en ligne à 1 800 €. Les applications web, les intégrations d'IA et les audits GEO sont chiffrés sur devis, selon le périmètre.",
  },
  {
    q: 'Quels sont les délais de réalisation ?',
    a: "En moyenne 4 semaines pour un site vitrine, 8 semaines pour un site e-commerce et autour de 12 semaines pour une application web. Le calendrier précis figure dans le devis.",
  },
  {
    q: 'Travaillez-vous uniquement à Biarritz ?',
    a: "Non. Je travaille avec des entreprises de Biarritz, Anglet, Bayonne et de toute la côte basque, mais aussi partout en France. Le restaurant La Marine, à Quiberon, fait par exemple partie de mes clients.",
  },
  {
    q: 'Pourquoi un développeur indépendant plutôt qu’une agence pour un site vitrine à Anglet ou Biarritz ?',
    a: "Avec un développeur indépendant, la personne qui établit le devis est celle qui conçoit, développe et met en ligne le site : vous avez un seul interlocuteur du premier échange à la maintenance. Basé à Biarritz, je crée des sites vitrines à partir de 700 €, en 4 semaines environ, pour des clients d'Anglet, Biarritz et Bayonne, comme Cap'Nage, maître-nageuse à Anglet.",
  },
  {
    q: 'Pouvez-vous créer mon site vitrine et auditer ma visibilité dans les IA ?',
    a: "Oui, c'est le même interlocuteur pour les deux. Je crée le site vitrine pour qu'il soit lisible par les robots des IA (texte sans JavaScript, réponses directes, données structurées), puis l'audit GEO mesure si ChatGPT, Gemini, Perplexity, Claude et les AI Overviews de Google citent votre entreprise. J'interviens à Anglet, Biarritz, Bayonne et partout en France.",
  },
  {
    q: 'Quelles technologies utilisez-vous ?',
    a: "React et Next.js pour les interfaces, Node.js et Python côté serveur, PostgreSQL pour les données, Stripe pour le paiement. Pour l'e-commerce : Shopify et PrestaShop. Pour l'animation : GSAP, Framer Motion, WebGL et CSS 3D.",
  },
  {
    q: 'Qu’est-ce que le GEO ?',
    a: "Le GEO (Generative Engine Optimization) améliore la façon dont une marque est citée dans les réponses de ChatGPT, Gemini, Perplexity, Claude et des AI Overviews de Google. Il complète le SEO classique, qui vise le classement dans les liens de Google.",
  },
  {
    q: 'Que contient un audit GEO ?',
    a: "Un audit GEO teste les questions que posent vos clients sur plusieurs modèles, puis mesure les mentions, la position, la tonalité, les sources citées et les concurrents. Il vérifie aussi l'accès des robots IA et la citabilité des pages, et se conclut par un plan d'actions priorisé.",
  },
  {
    q: 'Assurez-vous la maintenance après la mise en ligne ?',
    a: "Oui : mises à jour de sécurité, sauvegardes, supervision, petites évolutions et rapport mensuel. La maintenance est proposée à la fin de chaque projet, sans obligation.",
  },
];

/** Stack affichée dans le bandeau défilant et la section À propos. */
export const stack = {
  marquee: [
    'React', 'Next.js', 'Node.js', 'Python', 'Shopify', 'PrestaShop', 'Webflow',
    'GSAP', 'Framer Motion', 'WebGL', 'Intégration IA', 'E-commerce', 'SEO local', 'GEO',
  ],
  build: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL'],
  platforms: ['Shopify', 'PrestaShop', 'Webflow', 'Wix'],
  motion: ['GSAP', 'Framer Motion', 'Barba.js', 'Lenis', 'WebGL', 'CSS 3D'],
};
