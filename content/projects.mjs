/**
 * Projets — source de vérité des études de cas.
 *
 * Règle éditoriale : on n'écrit ici que ce qui est vérifiable (sur le site du
 * client, dans le produit, ou confirmé par Maxime). Pas de score, de taux ou
 * de volume estimé : les moteurs de recherche et les IA reprennent ces
 * chiffres comme des faits.
 *
 * Pour ajouter des résultats réels : remplir `results` (voir le modèle en bas
 * de fichier). Pour ajouter des visuels : déposer les fichiers dans
 * assets/media/ et les lister dans `gallery`.
 *
 * Après modification : `npm run build`.
 */

export const projects = [
  {
    slug: 'saline-ceviche',
    metaTitle: "Saline Ceviche Bar — site de restaurant à Biarritz",
    title: 'Saline Ceviche Bar',
    client: 'Saline Ceviche Bar',
    sector: 'Restauration',
    location: 'Biarritz',
    year: '2024',
    kind: 'Site restaurant · commande en ligne',
    headline: 'Vitrine, réservation et commande en ligne pour un restaurant de Biarritz',
    summary:
      "Site vitrine, réservation de table, commande en ligne payée par Stripe et back-office pour Saline Ceviche Bar, restaurant de ceviche au 62 rue Gambetta, à Biarritz.",
    intro:
      "Saline Ceviche Bar est un restaurant de ceviche et de cuisine du monde situé au 62 rue Gambetta, à Biarritz. J'ai conçu et développé son site : une vitrine immersive, la réservation de table, la commande en ligne avec paiement Stripe, et un back-office où l'équipe gère elle-même la carte et les réservations.",
    challenge:
      "Un restaurant a trois publics sur son site : celui qui découvre l'adresse, celui qui veut réserver ce soir, et celui qui commande à emporter. Les trois parcours devaient tenir dans un même site sans l'alourdir, et l'équipe devait pouvoir changer la carte sans passer par un développeur.",
    solution:
      "Le site s'ouvre sur l'univers du lieu, avec deux actions toujours visibles : réserver une table et commander en ligne. La commande passe par un panier et un paiement Stripe ; chaque paiement confirmé est synchronisé avec le serveur par webhook. Côté restaurant, un back-office permet de modifier la carte et de suivre les réservations.",
    features: [
      { title: 'Vitrine immersive', text: "Présentation du lieu, de la carte et de l'esprit du restaurant, avec des animations GSAP qui accompagnent le défilement." },
      { title: 'Réservation de table', text: "Le client réserve en ligne ; le restaurant retrouve les demandes dans son back-office." },
      { title: 'Commande en ligne', text: "Panier, récapitulatif et paiement sécurisé par Stripe, pensés d'abord pour le mobile." },
      { title: 'Back-office restaurateur', text: "Gestion de la carte et des réservations par l'équipe, sans intervention technique." },
      { title: 'API et paiement', text: "API REST développée sur Node.js, intégration de Stripe Checkout et synchronisation par webhooks." },
    ],
    stack: [
      { name: 'Node.js', role: 'serveur et API REST' },
      { name: 'Stripe', role: 'paiement en ligne et webhooks' },
      { name: 'GSAP', role: 'animations de la vitrine' },
    ],
    role:
      "Conception produit, développement full stack et intégration de Stripe : la vitrine, l'API, l'espace restaurateur et le tunnel de commande.",
    facts: [
      { label: 'Client', value: 'Saline Ceviche Bar' },
      { label: 'Lieu', value: '62 rue Gambetta, Biarritz' },
      { label: 'Année', value: '2024' },
      { label: 'Paiement', value: 'Stripe' },
    ],
    website: 'https://www.salinebiarritz.com/',
    media: { video: true, alt: "Page d'accueil du site Saline Ceviche Bar, avec les boutons Réserver une table et Commander en ligne" },
    logo: 'logo-saline.webp',
    services: ['creation-site-internet-biarritz', 'site-e-commerce'],
    accent: '#0B1A0E',
    results: [],
    gallery: [],
  },
  {
    slug: 'cap-nage',
    metaTitle: "Cap'Nage — site et réservation en ligne",
    title: "Cap'Nage",
    client: "Cap'Nage",
    sector: 'Sport & bien-être',
    location: 'Anglet · Biarritz · Bayonne',
    year: '2024',
    kind: 'Site & réservation en ligne',
    headline: 'Site et réservation de créneaux pour une maître-nageuse du Pays Basque',
    summary:
      "Site et réservation de créneaux en ligne pour Cap'Nage, maître-nageuse sauveteuse à Anglet, Biarritz et Bayonne : cours de natation, aquafitness et préparation sportive.",
    intro:
      "Cap'Nage est l'activité d'une maître-nageuse sauveteuse du Pays Basque, qui donne des cours de natation particuliers et collectifs, de l'aquafitness et de la préparation sportive à Anglet, Biarritz et Bayonne, en piscine comme dans l'océan. J'ai conçu son site et son parcours de réservation de créneaux en ligne.",
    challenge:
      "L'offre est variée : enfants, adultes qui ont peur de l'eau, sportifs, groupes, à domicile ou en piscine. Le visiteur devait trouver la prestation qui lui correspond en quelques secondes, puis réserver un créneau sans échange de messages.",
    solutionTitle: 'Un site qui mène chaque visiteur à la réservation de son créneau',
    solution:
      "La page d'accueil pose deux choix clairs : réserver un créneau ou choisir son activité. Les prestations sont rangées par situation (séance individuelle, séances collectives, prestations particulières) et chaque page mène à la réservation. Un blog et une page de présentation installent la confiance avant la prise de contact.",
    features: [
      { title: 'Prestations par situation', text: "Séance individuelle, séances collectives et prestations particulières, chacune avec sa page." },
      { title: 'Réservation de créneaux', text: "Le visiteur réserve en ligne depuis n'importe quelle page du site." },
      { title: 'Blog', text: "Articles autour de la natation et du bien-être aquatique, qui nourrissent le référencement local." },
      { title: 'Interface responsive', text: "Parcours conçu d'abord pour le mobile, puis décliné sur tablette et ordinateur." },
    ],
    stack: [
      { name: 'React', role: 'interface' },
      { name: 'Node.js', role: 'serveur et API de réservation' },
      { name: 'PostgreSQL', role: 'base de données' },
    ],
    role:
      "Conception UX/UI, design system, architecture front-end et intégration de l'API de réservation.",
    facts: [
      { label: 'Client', value: "Cap'Nage" },
      { label: 'Lieu', value: 'Anglet, Biarritz, Bayonne' },
      { label: 'Année', value: '2024' },
      { label: 'Activité', value: 'Cours de natation et aquafitness' },
    ],
    website: 'https://www.cap-nage.fr/',
    media: { video: true, alt: "Page d'accueil du site Cap'Nage : « Bien-être en milieu aquatique », avec le bouton Réserver un créneau" },
    logo: 'logo-cap-nage.webp',
    services: ['creation-site-internet-biarritz', 'application-web-sur-mesure'],
    accent: '#0A1220',
    results: [],
    gallery: [],
  },
  {
    slug: 'simply-leads',
    metaTitle: "SimplyLeads — SaaS de prospection",
    title: 'SimplyLeads',
    client: 'SimplyLeads',
    sector: 'SaaS · prospection',
    location: 'France',
    year: '2025',
    kind: 'SaaS · application web',
    headline: 'Un SaaS de prospection pour freelances et petites entreprises',
    summary:
      "SimplyLeads est un SaaS de prospection pour freelances et PME : recherche de prospects qualifiés à partir de données publiques, tableau de bord, automatisations et exports.",
    intro:
      "SimplyLeads est un outil en ligne qui aide les freelances et les petites entreprises à trouver des clients : il identifie des prospects qualifiés à partir de données publiques et les range dans un tableau de bord. J'ai conçu le produit et développé l'application de bout en bout.",
    challenge:
      "La prospection prend des heures à un indépendant. Il fallait un produit qu'une personne seule prend en main rapidement, qui ne s'appuie que sur des données publiques, conforme au RGPD et sans engagement.",
    solution:
      "L'application repose sur un tableau de bord unique : on lance une recherche, on qualifie les prospects, on exporte ou on transmet vers son CRM et son outil d'e-mailing. Le parcours d'inscription a été travaillé pour mener vite à une première recherche.",
    features: [
      { title: 'Recherche de prospects', text: "Prospects identifiés à partir de données publiques uniquement." },
      { title: 'Tableau de bord', text: "Suivi des prospects, des statuts et des campagnes sur un seul écran." },
      { title: 'Automatisations et exports', text: "Exports et connexions vers les CRM et outils d'e-mailing." },
      { title: 'Comptes et authentification', text: "Inscription, connexion et gestion du compte développées sur mesure." },
      { title: 'Supervision', text: "Suivi de l'usage et de la santé de l'application." },
    ],
    stack: [
      { name: 'Next.js', role: 'application et rendu serveur' },
      { name: 'TypeScript', role: 'typage du code' },
      { name: 'Prisma', role: 'accès à la base de données' },
    ],
    role:
      "Design produit, développement full stack et parcours d'inscription d'un SaaS B2B.",
    facts: [
      { label: 'Produit', value: 'SimplyLeads' },
      { label: 'Type', value: 'SaaS B2B' },
      { label: 'Année', value: '2025' },
      { label: 'Public', value: 'Freelances et PME' },
    ],
    website: 'https://www.simplyleads.fr/',
    media: { video: true, alt: "Page d'accueil de SimplyLeads : « Trouvez des clients, pas des excuses »" },
    logo: 'logo-simply-leads.webp',
    services: ['application-web-sur-mesure'],
    accent: '#160E1E',
    results: [],
    gallery: [],
  },
  {
    slug: 'jmmc-shop',
    metaTitle: "JMMC Shop — boutique en ligne PrestaShop",
    title: 'JMMC Shop',
    client: 'JMMC Shop',
    sector: 'Maroquinerie',
    location: 'France',
    year: '2024',
    kind: 'E-commerce · PrestaShop',
    headline: 'Une boutique en ligne PrestaShop pour une marque de maroquinerie',
    summary:
      "Boutique en ligne PrestaShop pour JMMC Shop, marque de sacs et de petite maroquinerie en cuir : mise en scène des collections, paiement Stripe, site en français et en anglais.",
    intro:
      "JMMC Shop vend des sacs et de la petite maroquinerie en cuir, sous la promesse d'un savoir-faire italien pour l'élégance du quotidien. J'ai mis en place sa boutique en ligne sur PrestaShop : mise en scène des collections, fiches produit, paiement et livraison.",
    challenge:
      "Pour un produit en cuir vendu en ligne, la photo et le détail font la vente. La boutique devait donner de la place aux collections tout en gardant un parcours d'achat court, en français comme en anglais.",
    solution:
      "La page d'accueil met les collections en avant comme un éditorial, puis mène aux catégories : sacs à main, sacs à dos, bandoulières, petite maroquinerie. Le paiement est sécurisé par Stripe, la livraison et les retours sont paramétrés dans PrestaShop, et la marque gère elle-même son catalogue.",
    features: [
      { title: 'Mise en scène des collections', text: "Gabarits de collection et de fiche produit pensés pour la photo." },
      { title: 'Catalogue PrestaShop', text: "Catégories, déclinaisons, stocks et promotions gérés par la marque." },
      { title: 'Paiement et livraison', text: "Paiement sécurisé par Stripe, frais de port et retours paramétrés." },
      { title: 'Français et anglais', text: "Boutique disponible dans les deux langues." },
      { title: 'Prise en main', text: "Formation et documentation pour gérer la boutique au quotidien." },
    ],
    stack: [
      { name: 'PrestaShop', role: 'plateforme e-commerce' },
      { name: 'Stripe', role: 'paiement' },
      { name: 'JavaScript', role: 'interactions de la vitrine' },
    ],
    role:
      "Mise en place de la boutique, direction visuelle, paramétrage du paiement et de la livraison, formation.",
    facts: [
      { label: 'Client', value: 'JMMC Shop' },
      { label: 'Plateforme', value: 'PrestaShop' },
      { label: 'Année', value: '2024' },
      { label: 'Langues', value: 'Français, anglais' },
    ],
    website: 'https://www.jmmcshop.com/fr/',
    media: { video: true, alt: "Page d'accueil de la boutique JMMC Shop, avec quatre sacs en cuir de couleur" },
    logo: 'logo-jmmc.webp',
    services: ['site-e-commerce'],
    accent: '#1A1006',
    results: [],
    gallery: [],
  },
  {
    slug: 'laetitia-nutrition',
    metaTitle: "Laetitia Nutrition — site vitrine et blog",
    title: 'Laetitia Nutrition',
    client: 'Laetitia Nutrition',
    sector: 'Santé & nutrition',
    location: 'France',
    year: '2025',
    kind: 'Site vitrine & blog',
    headline: 'Un site vitrine et un blog pour une diététicienne indépendante',
    summary:
      "Site vitrine et blog pour une diététicienne indépendante : ton rassurant, prise de rendez-vous en ligne et contenus éditoriaux pensés pour le référencement local.",
    intro:
      "Laetitia Nutrition est le site d'une diététicienne indépendante. J'ai conçu son identité en ligne, son site vitrine et son blog, avec deux objectifs : rassurer avant la première consultation et être trouvée par les patients de sa ville.",
    challenge:
      "On choisit une diététicienne sur la confiance. Le site devait dire clairement qui elle est et comment se passe un suivi, puis rendre la prise de rendez-vous évidente, sans jargon médical.",
    solution:
      "Un site léger, rapide et lisible : présentation, accompagnements, blog rangé par catégories et formulaire de prise de rendez-vous. Les articles sont rédigés en Markdown, ce qui permet de publier sans toucher au code, et chaque page porte les données de référencement local.",
    features: [
      { title: 'Identité en ligne', text: "Palette, typographie et ton accordés au métier." },
      { title: 'Site vitrine responsive', text: "Présentation, accompagnements et informations pratiques." },
      { title: 'Blog par catégories', text: "Articles en Markdown (MDX), simples à publier." },
      { title: 'Prise de rendez-vous', text: "Formulaire de contact et de demande de rendez-vous." },
      { title: 'SEO local et performance', text: "Balises, données structurées et pages rapides à charger." },
    ],
    stack: [
      { name: 'Astro', role: 'génération du site statique' },
      { name: 'Tailwind CSS', role: 'mise en forme' },
      { name: 'MDX', role: 'rédaction des articles' },
    ],
    role:
      "Identité en ligne, site vitrine et blog, avec un travail sur le référencement local, l'accessibilité et la prise de contact.",
    facts: [
      { label: 'Client', value: 'Laetitia Nutrition' },
      { label: 'Type', value: 'Site vitrine et blog' },
      { label: 'Année', value: '2025' },
      { label: 'Activité', value: 'Diététique' },
    ],
    website: null,
    media: { video: false, poster: false, alt: 'Logo de Laetitia Nutrition' },
    logo: 'logo-laetitia.webp',
    services: ['creation-site-internet-biarritz'],
    accent: '#0E1A0C',
    results: [],
    gallery: [],
  },
  {
    slug: 'time-saving',
    metaTitle: "Time Saving — CRM de prospection automatisée",
    title: 'Time Saving',
    client: 'Time Saving',
    sector: 'SaaS · CRM',
    location: 'France',
    year: '2026',
    kind: 'SaaS · CRM de prospection automatisée',
    headline: 'Un CRM qui trouve, qualifie et relance les prospects tout seul',
    summary:
      "Time Saving est un CRM de prospection automatisée : recherche de prospects via Google Places et la base Sirene, qualification par IA (Gemini), e-mails personnalisés et relances à J+4, J+7 et J+12.",
    intro:
      "Time Saving est un CRM de prospection automatique qui s'installe dans une entreprise. Il cherche des prospects via Google Places et la base Sirene, les qualifie avec l'IA Gemini à partir de leur fiche Google, de leur site et de leurs réseaux, puis envoie des e-mails personnalisés et relance automatiquement à J+4, J+7 et J+12. J'ai conçu et développé le produit.",
    challenge:
      "Prospecter, c'est répéter quatre gestes : chercher, trier, écrire, relancer. Chacun prend du temps, et la relance est celle qu'on oublie. L'outil devait enchaîner les quatre sans intervention, et rester fiable quand plusieurs entreprises l'utilisent en parallèle.",
    solution:
      "Un moteur de recherche interroge Google Places et la base Sirene, puis crée une fiche par prospect. Gemini attribue un score et rédige un e-mail propre à chaque entreprise. Les campagnes partent, puis trois relances suivent à J+4, J+7 et J+12. Un tableau de bord donne l'état de chaque campagne, et l'application est déployée en multi-tenant : chaque entreprise a son espace.",
    features: [
      { title: 'Recherche multi-sources', text: "Google Places, base Sirene et analyse des sites web des prospects." },
      { title: 'Qualification par IA', text: "Score attribué par Gemini à partir de la fiche Google, du site et des réseaux." },
      { title: 'E-mails personnalisés', text: "Un message rédigé pour chaque prospect, pas un publipostage." },
      { title: 'Relances automatiques', text: "Trois relances envoyées à J+4, J+7 et J+12, sans intervention." },
      { title: 'Tableau de bord et campagnes', text: "Campagnes, prospects web, prospects B2B et suivi des envois." },
      { title: 'Installation en entreprise', text: "Déploiement multi-tenant et accompagnement à la prise en main." },
    ],
    stack: [
      { name: 'Next.js', role: 'application' },
      { name: 'PostgreSQL', role: 'base de données' },
      { name: 'Gemini API', role: 'qualification et rédaction' },
      { name: 'Google Places · Sirene', role: 'sources de prospects' },
    ],
    role:
      "Conception produit, développement full stack, intégration des API (Google Places, Sirene, Gemini), automatisation des e-mails et déploiement multi-tenant.",
    facts: [
      { label: 'Produit', value: 'Time Saving' },
      { label: 'Type', value: 'SaaS · CRM' },
      { label: 'Année', value: '2026' },
      { label: 'Relances', value: 'J+4, J+7, J+12' },
    ],
    website: null,
    media: { video: false, alt: "Tableau de bord de Time Saving : liste de campagnes et de prospects" },
    logo: 'logo-time-saving.webp',
    services: ['application-web-sur-mesure', 'integration-ia'],
    accent: '#121820',
    results: [],
    gallery: [],
  },
  {
    slug: 'la-marine',
    metaTitle: "La Marine — site de restaurant à Quiberon",
    title: 'La Marine',
    client: 'La Marine',
    sector: 'Restauration',
    location: 'Quiberon',
    year: '2026',
    kind: 'Site restaurant · réservation',
    headline: 'Le site et la réservation en ligne d’un restaurant ouvert en 1915',
    summary:
      "Site vitrine, réservation de table et back-office pour La Marine, restaurant et bar de fruits de mer ouvert en 1915 face au port Maria, à Quiberon.",
    intro:
      "La Marine est un restaurant et bar de fruits de mer et de poisson, ouvert en 1915 au 20 quai de l'Océan, face au port Maria, à Quiberon. J'ai conçu son site : une vitrine qui raconte la maison (histoire, carte, cocktails, galerie), un système de réservation de table et un back-office pour l'équipe.",
    challenge:
      "Une maison ouverte depuis plus d'un siècle a une histoire à raconter, mais le visiteur vient d'abord pour deux choses : voir la carte et réserver. Le site devait servir les deux sans sacrifier l'identité du lieu.",
    solution:
      "L'identité marine du restaurant guide tout le design. Le site présente l'histoire de la maison, la carte, les cocktails et une galerie, et la réservation de table se fait en ligne. L'équipe gère les réservations depuis un back-office dédié, et les pages portent les données de référencement local pour Quiberon.",
    features: [
      { title: 'Vitrine et identité marine', text: "Histoire de la maison, carte, cocktails et galerie photo." },
      { title: 'Réservation de table', text: "Le client réserve sa table en ligne, sans téléphoner." },
      { title: 'Back-office restaurateur', text: "Suivi et gestion des réservations par l'équipe." },
      { title: 'SEO local', text: "Données structurées et contenus ciblés sur Quiberon et le port Maria." },
    ],
    stack: [
      { name: 'Next.js', role: 'site et rendu serveur' },
      { name: 'Node.js', role: 'API de réservation' },
      { name: 'PostgreSQL', role: 'base de données' },
    ],
    role:
      "Direction artistique, développement du site vitrine, de l'espace restaurateur et du module de réservation.",
    facts: [
      { label: 'Client', value: 'La Marine' },
      { label: 'Lieu', value: 'Port Maria, Quiberon' },
      { label: 'Année', value: '2026' },
      { label: 'Maison ouverte en', value: '1915' },
    ],
    website: 'https://www.lamarine-quiberon.fr/',
    media: { video: false, alt: "Logo du restaurant La Marine, fruits de mer et poisson, port Maria, Quiberon" },
    logo: 'logo-la-marine.webp',
    services: ['creation-site-internet-biarritz'],
    accent: '#0A1620',
    results: [],
    gallery: [],
  },
  {
    slug: 'geostia',
    metaTitle: "Geostia — logiciel GEO de visibilité IA",
    title: 'Geostia',
    client: 'Geostia',
    sector: 'SaaS · GEO',
    location: 'France',
    year: '2026',
    kind: 'SaaS · visibilité dans les IA',
    headline: 'Le logiciel qui mesure si les IA citent votre marque',
    summary:
      "Geostia est un logiciel français de GEO cofondé par Maxime Farineau : il pose chaque jour les questions de vos clients aux IA et mesure si votre marque est citée, à quel rang et face à qui.",
    intro:
      "Geostia est un logiciel français de GEO (Generative Engine Optimization) que j'ai cofondé et développé. Chaque jour, il pose les questions de vos clients à trois moteurs d'IA choisis parmi huit, puis mesure si votre marque est citée, à quel rang, sur quel ton et face à quels concurrents. Il classe ensuite les sources et les actions qui peuvent changer la réponse.",
    challenge:
      "Les réponses des IA changent d'un jour à l'autre et d'un modèle à l'autre. Une capture d'écran ne prouve rien : pour savoir si une marque est réellement citée, il faut rejouer les mêmes questions dans la durée et compter.",
    solution:
      "Chaque espace de suivi choisit ses questions, posées sans le nom de la marque, et trois moteurs parmi ChatGPT, Google AI Overviews, Google AI Mode, Gemini, Perplexity, Claude, Grok et Le Chat de Mistral. Geostia interroge les moteurs chaque jour, lit chaque réponse et en tire un score de visibilité, un taux de citation, une position moyenne et une part de voix. Un audit vérifie que le site est lisible par les robots IA, et un plan d'actions priorisé indique quoi corriger.",
    features: [
      { title: 'Questions suivies chaque jour', text: "Les questions de vos clients, rejouées quotidiennement sur trois moteurs." },
      { title: 'Citation, rang et ton', text: "Pour chaque réponse : la marque est-elle citée, à quelle place, en quels termes." },
      { title: 'Part de voix et concurrents', text: "Qui est cité à votre place, et à quelle fréquence." },
      { title: 'Sources citées', text: "Les pages sur lesquelles les IA s'appuient pour répondre." },
      { title: 'Audit de lisibilité', text: "Accès des robots IA, lecture sans JavaScript, données structurées." },
      { title: 'Plan d’actions priorisé', text: "Des actions classées de P1 à P3, puis des campagnes et des rapports." },
    ],
    stack: [
      { name: 'Next.js', role: 'application' },
      { name: 'API des modèles de langage', role: 'interrogation des moteurs' },
      { name: 'PostgreSQL', role: 'base de données' },
    ],
    role:
      "Cofondateur. Conception produit et développement du SaaS : suivi des questions, lecture des réponses, sources citées, audit de lisibilité et actions priorisées.",
    facts: [
      { label: 'Produit', value: 'Geostia' },
      { label: 'Rôle', value: 'Cofondateur et développeur' },
      { label: 'Année', value: '2026' },
      { label: 'Moteurs suivis', value: '3 au choix parmi 8' },
    ],
    website: 'https://www.geostia.com/',
    media: { video: false, alt: "Tableau de bord Geostia : questions suivies, score de visibilité et taux de citation (données de démonstration)" },
    logo: 'logo-geostia.webp',
    services: ['audit-geo', 'application-web-sur-mesure', 'integration-ia'],
    accent: '#161616',
    results: [],
    gallery: [],
  },
];

/*
 * ── Modèles ────────────────────────────────────────────────────────────────
 *
 * Résultats réels (affichés dans un bloc « Résultats » sur la page projet) :
 *   results: [
 *     { value: '+38 %', label: 'de réservations en ligne', period: 'juin–août 2025', source: 'back-office du restaurant' },
 *   ],
 *
 * Témoignage :
 *   quote: { text: '…', author: 'Prénom Nom', role: 'Gérante, Nom du restaurant' },
 *
 * Galerie (images dans assets/media/) :
 *   gallery: [
 *     { src: 'saline-carte.webp', alt: 'Page de la carte sur mobile', width: 1280, height: 800 },
 *   ],
 *
 * ── Chiffres de l'ancienne version, retirés en attendant confirmation ──────
 * (à remettre dans `results` ou `facts` uniquement s'ils sont réels)
 *
 *   saline-ceviche     : PERF_SCORE 95+ · ADMIN_MODULES 3 · API_ROUTES 18+ · DELIVERY 10 sem.
 *   cap-nage           : API_ROUTES 12 · UI_SCREENS 14 · BOOKINGS 500+ · DELIVERY 8 sem. · TEST_COVERAGE 80 % · UPTIME 99 %
 *   simply-leads       : DASHBOARD_VIEWS 18 · INTEGRATIONS 8 · API_ENDPOINTS 24 · DELIVERY 12 sem. · USERS_SCALE +1000 · MODULES 5
 *   jmmc-shop          : PRODUCTS 200+ · TEMPLATES 6 · PERF_SCORE 92+ · DELIVERY 8 sem. · CONV_TARGET 3 % · UPTIME 99 %
 *   laetitia-nutrition : SEO_SCORE 90+ · BLOG_CATS 12 · PAGES 10 · DELIVERY 4 sem. · ACCESS 100 % AA · MODULES 5
 *   time-saving        : API_SOURCES 3 · FOLLOWUP_STEPS 3 · CRM_MODULES 6 · DELIVERY 14 sem. · AUTO_EMAILS 100 % · TIME_SAVED 80 %
 *   la-marine          : SECTIONS 6 · GALLERY 10+ · ADMIN_MODULES 2 · DELIVERY 6 sem. · BOOKING 100 % · SINCE 1915
 *   geostia            : ENGINES 8 · PICKED 3 · MODULES 6 · DAILY_RUN 1/j · WINDOWS 3 · TRIAL 7 j
 */

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
