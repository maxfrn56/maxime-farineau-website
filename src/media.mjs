/**
 * Résolution des médias d'un projet à partir de ce qui existe réellement
 * dans assets/media/ (générés par `npm run media`).
 *   <slug>-720.mp4     vidéo H.264 de la page projet
 *   <slug>-360.mp4     boucle légère pour la roulette de l'accueil
 *   <slug>-poster.webp / .jpg   image fixe
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MEDIA = join(ROOT, 'assets', 'media');
const has = (file) => existsSync(join(MEDIA, file));

/** Dimensions d'un JPEG sans dépendance (lecture du marqueur SOF). */
function jpegSize(file) {
  try {
    const b = readFileSync(join(MEDIA, file));
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  } catch { /* fichier absent ou illisible */ }
  return null;
}

export function mediaFor(p) {
  const s = p.slug;
  const jpg = has(`${s}-poster.jpg`) ? `${s}-poster.jpg` : null;
  const webp = has(`${s}-poster.webp`) ? `${s}-poster.webp` : null;
  const size = jpg ? jpegSize(jpg) : null;
  const url = (f) => (f ? `/assets/media/${f}` : null);
  return {
    poster: url(webp || jpg),
    posterJpg: url(jpg),
    posterW: size?.w || 1280,
    posterH: size ? Math.round((1280 / size.w) * size.h) : 720,
    video720: has(`${s}-720.mp4`) ? url(`${s}-720.mp4`) : null,
    video360: has(`${s}-360.mp4`) ? url(`${s}-360.mp4`) : null,
    logo: p.logo && has(p.logo) ? url(p.logo) : null,
    alt: p.media?.alt || p.title,
  };
}
