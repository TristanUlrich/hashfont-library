#!/usr/bin/env node
/* Ready-made files for every font, for direct download and for the live samples of the
 * website: files/<slug>/<slug>.woff2 (Brotli, kept in the repository), dist/<slug>/<slug>.ttf
 * and .bdf (published as release downloads by tools/release.mjs). A font is rebuilt only when its
 * text file is newer than its files. Runs on every processor core.
 * Usage: node tools/files.mjs path/to/hashfont [--force] */
import { readFile, writeFile, mkdir, stat, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { brotliCompressSync, constants as z } from 'node:zlib';
import { availableParallelism } from 'node:os';
import { fork } from 'node:child_process';
const racine = resolve(new URL('..', import.meta.url).pathname);
const outil = resolve(process.argv[2] || join(racine, '..', 'hashfont'));
const force = process.argv.includes('--force');
const brotli = (u8) => {
  const q = u8.length < 5e5 ? 11 : u8.length < 2e6 ? 10 : 9;
  return brotliCompressSync(u8, { params: { [z.BROTLI_PARAM_MODE]: z.BROTLI_MODE_FONT, [z.BROTLI_PARAM_QUALITY]: q, [z.BROTLI_PARAM_LGWIN]: 24, [z.BROTLI_PARAM_SIZE_HINT]: u8.length } });
};
const date = async (p) => { try { return (await stat(p)).mtimeMs; } catch { return 0; } };

if (process.env.FICHIERS_PART) {
  // a worker: builds the slugs it is sent
  const { lire } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
  const { ttf, woff2 } = await import(pathToFileURL(join(outil, 'core/export.js')).href);
  const { bdf } = await import(pathToFileURL(join(outil, 'core/formats.js')).href);
  process.on('message', async (slug) => {
    if (slug === null) process.exit(0);
    try {
      const p = lire(await readFile(join(racine, 'fonts', slug, slug + '.txt'), 'utf8'));
      // the WOFF2 is served by the website (files/); TTF and BDF go to dist/, published as
      // release downloads because together they would weigh 570 MB in the repository
      const d = join(racine, 'files', slug), d2 = join(racine, 'dist', slug);
      await mkdir(d, { recursive: true }); await mkdir(d2, { recursive: true });
      const T = ttf(p), N = ttf(p, { noms: true });
      await writeFile(join(d2, slug + '.ttf'), N.octets);
      await writeFile(join(d, slug + '.woff2'), await woff2(T, brotli));
      await writeFile(join(d2, slug + '.bdf'), bdf(p));
      process.send({ slug, ok: true });
    } catch (e) { process.send({ slug, ok: false, erreur: String(e).slice(0, 200) }); }
  });
} else {
  const slugs = [];
  for (const s of (await readdir(join(racine, 'fonts'))).sort()) {
    const src = join(racine, 'fonts', s, s + '.txt');
    if (!(await date(src))) continue;
    if (force || (await date(join(racine, 'files', s, s + '.woff2'))) < (await date(src))) slugs.push(s);
  }
  // the largest first, so the last ones to finish are small
  const poids = new Map(await Promise.all(slugs.map(async (s) => [s, (await stat(join(racine, 'fonts', s, s + '.txt'))).size])));
  slugs.sort((a, b) => poids.get(b) - poids.get(a));
  const n = Math.max(1, Math.min(slugs.length, availableParallelism() - 1));
  let fait = 0, rates = 0; const t0 = Date.now();
  await Promise.all(Array.from({ length: n }, () => new Promise((fin) => {
    const w = fork(new URL(import.meta.url).pathname, process.argv.slice(2), { env: { ...process.env, FICHIERS_PART: '1' } });
    const suivant = () => w.send(slugs.length ? slugs.shift() : null);
    w.on('message', (m) => { fait++; if (!m.ok) { rates++; console.error('failed', m.slug, m.erreur); } suivant(); });
    w.on('exit', fin); suivant();
  })));
  console.log(`files: ${fait} fonts built (${rates} failed) in ${Math.round((Date.now() - t0) / 1000)} s`);
}
