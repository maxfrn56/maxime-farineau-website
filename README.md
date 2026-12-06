# maximefarineau.com

Site de Maxime Farineau, développeur web full stack et consultant GEO à Biarritz.
HTML statique généré par un script Node, servi par Express, formulaire de contact via Resend.

## Démarrer

```bash
npm install
cp .env.example .env      # puis renseigner RESEND_API_KEY
npm run build             # génère les pages
npm run dev               # http://localhost:3001
```

## Où modifier quoi

| Je veux…                                   | Fichier                                   |
| ------------------------------------------ | ----------------------------------------- |
| changer un texte de service, la FAQ, la zone | `content/site.mjs`                      |
| ajouter ou modifier un projet              | `content/projects.mjs`                    |
| changer la structure d'une page            | `src/pages/*.mjs`                         |
| changer l'en-tête, le pied de page, le formulaire | `src/layout.mjs`                   |
| changer les données structurées (JSON-LD)  | `src/jsonld.mjs`                          |
| changer le style                           | `css/v2.css` (accueil, commun) · `css/pages.css` (pages intérieures) · `css/style.css` (fondations) |

Après toute modification de `content/` ou `src/` : **`npm run build`**.
Les fichiers `*.html`, `sitemap.xml`, `robots.txt`, `llms.txt` et `llms-full.txt` sont générés :
ne pas les modifier à la main, ils seraient écrasés.

Le build vérifie au passage les liens internes, la validité du JSON-LD et la présence d'un seul `<h1>` par page.

## Ajouter un projet

1. Déposer la capture dans `assets/projects/` : `mon-projet.mp4` (ou `.jpg`), et le logo dans `assets/hero/mon-projet-logo.png`.
2. `npm run media` (nécessite ffmpeg) : crée les versions web dans `assets/media/`.
3. Ajouter une entrée dans `content/projects.mjs` (copier un projet existant).
4. `npm run build`.

Règle éditoriale : n'écrire que des faits vérifiables. Les résultats chiffrés vont dans `results`,
avec leur période et leur source. Le modèle est en bas de `content/projects.mjs`.

## Animations

Aucune librairie d'animation.

- `js/swell.js` — la houle du hero, en WebGL natif. Le phare reprend le rythme réel du feu de Biarritz : 2 éclats toutes les 10 s.
- `js/drum.js` — la roulette 3D des projets (CSS 3D + `position: sticky`, pilotée par le défilement).
- `js/home.js` — entrée du hero (séquence CSS), nom élastique, tableau à palettes, console des services.
- `js/case.js` — écran du projet qui se redresse au défilement, vidéo.
- `js/site.js` — thème, navigation, fenêtre de contact, formulaire, transitions de page (View Transitions natives).

Lenis (défilement doux, ordinateur uniquement) est la seule dépendance front, optionnelle.
Il est chargé depuis un CDN tant qu'il n'est pas installé ; `npm i lenis && npm run build` l'auto-héberge dans `vendor/`.

Tout respecte `prefers-reduced-motion`, et le site reste lisible et utilisable sans JavaScript.

## Déploiement

`npm start` (Railway). Le serveur ne sert que `assets/`, `css/`, `js/`, `fonts/`, `vendor/`, `projets/`, `services/`
et les fichiers racine publics. Variables : voir `.env.example`.
