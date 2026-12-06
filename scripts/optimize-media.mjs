#!/usr/bin/env node
/**
 * Prépare les médias des projets pour le web.
 *
 *   npm run media            (nécessite ffmpeg : `brew install ffmpeg`)
 *
 * Source : assets/projects/<slug>.mp4 | .jpg | .png   (fichiers d'origine, jamais modifiés)
 *          assets/hero/<nom>-logo.png
 * Sortie : assets/media/<slug>-720.mp4      vidéo H.264 de la page projet
 *          assets/media/<slug>-360.mp4      boucle de 10 s pour la roulette de l'accueil
 *          assets/media/<slug>-poster.webp  + .jpg (aperçu, image de partage)
 *          assets/media/logo-<nom>.webp
 *
 * Pourquoi H.264 : les vidéos d'origine sont en HEVC (H.265), que Firefox ne lit pas
 * et que Chrome ne lit que sur certaines machines. H.264 passe partout.
 *
 * Les fichiers déjà à jour sont ignorés ; `--force` régénère tout.
 */
import { readdirSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'assets', 'projects');
const LOGOS = join(ROOT, 'assets', 'hero');
const OUT = join(ROOT, 'assets', 'media');
const force = process.argv.includes('--force');

if (spawnSync('ffmpeg', ['-version']).status !== 0) {
  console.error('✗ ffmpeg est introuvable. Installez-le : brew install ffmpeg');
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });

const stale = (src, dst) => force || !existsSync(dst) || statSync(dst).mtimeMs < statSync(src).mtimeMs;

function ffmpeg(args, dst) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args, dst], { stdio: 'inherit' });
  if (r.status !== 0) { console.error(`  ✗ échec : ${dst}`); return false; }
  console.log(`  ✓ ${dst.replace(ROOT + '/', '')}`);
  return true;
}

let made = 0;
const run = (src, dst, args) => { if (stale(src, dst)) { if (ffmpeg(args, dst)) made++; } };

for (const file of existsSync(SRC) ? readdirSync(SRC) : []) {
  const { name, ext } = parse(file);
  const src = join(SRC, file);
  const e = ext.toLowerCase();
  if (e === '.mp4' || e === '.mov' || e === '.webm') {
    const h264 = ['-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
    run(src, join(OUT, `${name}-720.mp4`), ['-i', src, '-vf', 'scale=1280:-2,fps=30', '-preset', 'medium', '-crf', '27', '-profile:v', 'high', ...h264]);
    run(src, join(OUT, `${name}-360.mp4`), ['-i', src, '-t', '10', '-vf', 'scale=640:-2,fps=24', '-preset', 'medium', '-crf', '30', '-profile:v', 'main', ...h264]);
    run(src, join(OUT, `${name}-poster.jpg`), ['-ss', '2', '-i', src, '-frames:v', '1', '-vf', 'scale=1280:-2', '-q:v', '4']);
    run(src, join(OUT, `${name}-poster.webp`), ['-ss', '2', '-i', src, '-frames:v', '1', '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '78']);
  } else if (e === '.jpg' || e === '.jpeg' || e === '.png') {
    // Une image fixe ne remplace pas l'aperçu d'une vidéo du même nom
    if (['.mp4', '.mov', '.webm'].some((v) => existsSync(join(SRC, name + v)))) continue;
    const scale = "scale='min(1280,iw)':-2";
    run(src, join(OUT, `${name}-poster.jpg`), ['-i', src, '-vf', scale, '-q:v', '4']);
    run(src, join(OUT, `${name}-poster.webp`), ['-i', src, '-vf', scale, '-c:v', 'libwebp', '-quality', '80']);
  }
}

for (const file of existsSync(LOGOS) ? readdirSync(LOGOS) : []) {
  const m = file.match(/^(.+)-logo\.png$/);
  if (!m) continue;
  run(join(LOGOS, file), join(OUT, `logo-${m[1]}.webp`), ['-i', join(LOGOS, file), '-vf', "scale='min(360,iw)':-2", '-c:v', 'libwebp', '-quality', '88']);
}

console.log(made ? `✓ ${made} fichier(s) généré(s). Lancez ensuite : npm run build` : '✓ Tout est à jour.');
