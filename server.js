/**
 * MAXIME FARINEAU — site statique + API de contact (Railway, local)
 *
 *   npm install && cp .env.example .env
 *   npm run build        → régénère les pages depuis content/ et src/
 *   npm run dev          → http://localhost:3001
 *   npm start            → production (PORT imposé par l'hébergeur)
 *
 * Seuls les dossiers et fichiers publics listés ci-dessous sont servis :
 * le code source (content/, src/, scripts/, lib/…) ne l'est pas.
 */

require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { handleContactPost } = require('./lib/contact-handler');

const app = express();
const PORT = process.env.PORT || 3001;
const ROOT = __dirname;
const isProd = process.env.NODE_ENV === 'production';
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');

app.disable('x-powered-by');
app.set('trust proxy', 1);

/* ── CORS (API de contact) ─────────────────────────────────────────────── */

function buildAllowedOrigins() {
  const list = new Set([
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'http://127.0.0.1:5501',
    'http://localhost:5501',
  ]);
  const add = (url) => {
    if (!url) return;
    const u = url.replace(/\/$/, '');
    list.add(u);
    try {
      const parsed = new URL(u);
      if (parsed.hostname.startsWith('www.')) list.add(`${parsed.protocol}//${parsed.hostname.slice(4)}`);
      else list.add(`${parsed.protocol}//www.${parsed.hostname}`);
    } catch {
      /* URL invalide : ignorée */
    }
  };
  add(SITE_URL);
  if (process.env.RAILWAY_PUBLIC_DOMAIN) add(`https://${process.env.RAILWAY_PUBLIC_DOMAIN}`);
  return list;
}

const allowedOrigins = buildAllowedOrigins();

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
  try {
    const host = new URL(origin).hostname;
    if (host.endsWith('.up.railway.app')) return true;
    if (process.env.RAILWAY_PUBLIC_DOMAIN && host === process.env.RAILWAY_PUBLIC_DOMAIN) return true;
  } catch {
    return false;
  }
  return false;
}

const contactCors = cors({
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) return callback(null, true);
    callback(new Error('CORS not allowed'));
  },
  methods: ['POST', 'OPTIONS'],
});

/* ── Limite d'envoi du formulaire : 5 messages par adresse IP et par quart d'heure ── */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || 'inconnu';
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return res.status(429).json({ error: 'Trop de messages envoyés. Réessayez dans quelques minutes, ou écrivez à contact@maximefarineau.com.' });
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  next();
}

/* ── En-têtes communs ──────────────────────────────────────────────────── */

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

/* Une seule adresse canonique : www → domaine nu, /index.html → / */
app.use((req, res, next) => {
  const host = req.headers.host || '';
  if (isProd && SITE_URL && host.startsWith('www.') && SITE_URL.includes(`//${host.slice(4)}`)) {
    return res.redirect(301, `${SITE_URL}${req.originalUrl}`);
  }
  if (req.path === '/index.html' || req.path === '/index') return res.redirect(301, '/');
  if (req.path === '/projets/index.html') return res.redirect(301, '/projets/');
  next();
});

/* ── API ───────────────────────────────────────────────────────────────── */

app.options(['/send', '/api/send'], contactCors);
app.post(['/send', '/api/send'], contactCors, rateLimit, express.json({ limit: '32kb' }), handleContactPost);

app.get('/health', (_, res) => {
  res.json({
    status: 'ok',
    resend: Boolean(process.env.RESEND_API_KEY),
    from: process.env.RESEND_FROM ? '(configuré)' : '(défaut onboarding@resend.dev)',
    to: process.env.CONTACT_TO || 'contact@maximefarineau.com',
  });
});

/* ── Fichiers publics ──────────────────────────────────────────────────── */

const YEAR = 31536000;
const MONTH = 2592000;

/** Cache long pour ce qui est versionné (?v=…) ou ne change pas, court pour le reste. */
function cacheHeaders(req, res, next) {
  const p = req.path;
  if (/\.(?:css|js)$/.test(p)) {
    res.setHeader('Cache-Control', req.query.v ? `public, max-age=${YEAR}, immutable` : 'public, max-age=3600');
  } else if (/\.(?:woff2?|otf|ttf)$/.test(p)) {
    res.setHeader('Cache-Control', `public, max-age=${YEAR}, immutable`);
  } else if (/\.(?:mp4|webm|webp|jpe?g|png|svg|ico|gif)$/.test(p)) {
    res.setHeader('Cache-Control', `public, max-age=${MONTH}`);
  } else {
    res.setHeader('Cache-Control', 'no-cache'); // HTML, sitemap, robots : toujours revalidés
  }
  next();
}
app.use(cacheHeaders);

const staticOptions = { extensions: ['html'], index: 'index.html', redirect: true, cacheControl: false, lastModified: true, etag: true };

for (const dir of ['assets', 'css', 'js', 'fonts', 'vendor', 'projets', 'services']) {
  app.use(`/${dir}`, express.static(path.join(ROOT, dir), staticOptions));
}

const send = (file) => (_, res) => res.sendFile(path.join(ROOT, file), { cacheControl: false });

app.get('/', send('index.html'));
app.get(['/contact', '/contact.html'], send('contact.html'));
app.get(['/mentions-legales', '/mentions-legales.html'], send('mentions-legales.html'));
app.get('/robots.txt', send('robots.txt'));
app.get('/sitemap.xml', send('sitemap.xml'));
app.get('/llms.txt', send('llms.txt'));
app.get('/llms-full.txt', send('llms-full.txt'));
app.get('/favicon.ico', send('assets/favicon.ico'));

/* ── 404 ───────────────────────────────────────────────────────────────── */

app.use((req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(404).json({ error: 'Not found' });
  res.status(404).sendFile(path.join(ROOT, '404.html'), { cacheControl: false });
});

/* ── Erreurs ───────────────────────────────────────────────────────────── */

app.use((err, req, res, next) => {
  if (err && err.message === 'CORS not allowed') return res.status(403).json({ error: 'Origine non autorisée.' });
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Requête invalide.' });
  console.error('[Serveur]', err);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: 'Erreur serveur.' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✓ Site + contact → http://localhost:${PORT}`);
  if (!process.env.RESEND_API_KEY) {
    console.warn('⚠  RESEND_API_KEY manquante — le formulaire répondra « service non configuré »');
  } else {
    console.log(`  → e-mails vers ${process.env.CONTACT_TO || 'contact@maximefarineau.com'}`);
  }
  if (isProd && SITE_URL) console.log(`  → SITE_URL ${SITE_URL}`);
});
