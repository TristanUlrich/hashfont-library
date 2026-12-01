#!/usr/bin/env node
/* Build the library index: read every fonts/<slug>/font.json and <slug>.txt, check the
 * font with hashfont's checker, measure it, and write index.json and the catalogue in
 * README.md. Usage: node tools/build.mjs path/to/hashfont */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const racine = resolve(new URL('..', import.meta.url).pathname);
const outil = resolve(process.argv[2] || join(racine, '..', 'hashfont'));
const { lire, hauteur, couverture, grille } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const { controler } = await import(pathToFileURL(join(outil, 'core/controle.js')).href);
const polices = [];
let erreurs = 0;
for (const slug of (await readdir(join(racine, 'fonts'))).sort()) {
  const dir = join(racine, 'fonts', slug);
  const meta = JSON.parse(await readFile(join(dir, 'font.json'), 'utf8'));
  const txt = await readFile(join(dir, slug + '.txt'), 'utf8');
  const p = lire(txt);
  const pb = controler(p).filter((c) => c.niveau === 'error');
  if (pb.length) { erreurs += pb.length; console.error(`${slug}: ${pb.length} errors, first: ${pb[0].message}`); }
  const cv = Object.fromEntries(couverture(p).map((c) => [c.nom, Math.round((100 * c.ok) / c.total)]));
  const largeurs = new Set([...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'].filter((c) => p.glyphes.has(c)).map((c) => grille(p, c)[0].length));
  polices.push({ slug, ...meta, height: hauteur(p), ascent: p.meta.ascent, descent: p.meta.descent, 'cap-height': p.meta['cap-height'] || null, 'x-height': p.meta['x-height'] || null,
    monospace: largeurs.size === 1, lowercase: p.glyphes.has('a') || p.composes.has('a'), glyphs: p.glyphes.size + p.composes.size, coverage: cv,
    file: `fonts/${slug}/${slug}.txt`, license_file: `fonts/${slug}/LICENSE.txt`, bytes: Buffer.byteLength(txt) });
}
// Families: "Spleen 5x8", "Spleen 8x16" and "Cherry 11 Bold" group under their family name
// when the family has more than one member; the rest of the name becomes the variant.
const racineNom = (n) => n.replace(/ Bold$/, '').replace(/ \d+(x\d+)?$/, '');
const compte = new Map();
for (const f of polices) compte.set(racineNom(f.name), (compte.get(racineNom(f.name)) || 0) + 1);
for (const f of polices) {
  const r = racineNom(f.name);
  f.family = compte.get(r) > 1 ? r : f.name.replace(/ Bold$/, '');
  f.variant = f.name.slice(f.family.length).trim() || 'Regular';
}
const familles = new Set(polices.map((f) => f.family)).size;
const glyphes = polices.reduce((s, f) => s + f.glyphs, 0);
await writeFile(join(racine, 'index.json'), JSON.stringify({ updated: new Date().toISOString().slice(0, 10), count: polices.length, families: familles, glyphs: glyphes, fonts: polices }, null, 1));
const lignes = polices.map((f) => `| [${f.name}](fonts/${f.slug}/) | ${f.author} | ${f.height} px | ${f.glyphs} | ${f.license} | ${f.commercial ? 'yes' : 'no'} |`).join('\n');
const readme = await readFile(join(racine, 'README.md'), 'utf8').catch(() => '');
const debut = '<!-- catalogue -->', fin = '<!-- /catalogue -->';
const tableau = `${debut}\n| Font | Author | Height | Glyphs | License | Commercial use |\n|---|---|---|---|---|---|\n${lignes}\n${fin}`;
if (readme.includes(debut)) await writeFile(join(racine, 'README.md'), readme.replace(new RegExp(`${debut}[\\s\\S]*${fin}`), tableau));
console.log(`${polices.length} fonts in ${familles} families, ${glyphes} glyphs, ${erreurs} errors`);
process.exit(erreurs ? 1 : 0);
