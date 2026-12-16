#!/usr/bin/env node
/* Check a font folder before it joins the library: the three files, font.json, a free
 * license with its text, hashfont's own checker, and no copy of a font already here.
 * Every problem says what to do. Exit code 1 when one of them is an error.
 *
 *   node tools/check-submission.mjs path/to/hashfont fonts/my-font [fonts/other-font ...]
 *   node tools/check-submission.mjs path/to/hashfont --all     (every font: for the maintainer)
 *
 * The library keeps some older licenses (HPND, M+, Baekmuk...) for fonts converted before
 * this check existed; a new folder must use one of the licenses in LICENCES below. */
import { readdir, readFile, lstat } from 'node:fs/promises';
import { join, resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';

const racine = resolve(new URL('..', import.meta.url).pathname);
const args = process.argv.slice(2);
const outil = resolve(args[0] || join(racine, '..', 'hashfont'));
const { lire, grille } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const { controler } = await import(pathToFileURL(join(outil, 'core/controle.js')).href);

/* Free licenses for new fonts: anyone may use, change and share the font, commercial use
 * included. Each comes with a phrase that its full text contains, to catch an empty or
 * wrong LICENSE.txt. Non-commercial (NC) and no-derivatives (ND) licenses are refused. */
export const LICENCES = {
  'OFL-1.1': /SIL OPEN FONT LICEN[SC]E/i,
  'MIT': /Permission is hereby granted, free of charge/i,
  'CC0-1.0': /CC0|No Copyright|dedicat\w+ the work to the public domain/i,
  'CC-BY-4.0': /Attribution 4\.0/i,
  'CC-BY-SA-4.0': /Attribution-ShareAlike 4\.0/i,
  'BSD-2-Clause': /Redistribution and use in source and binary forms/i,
  'BSD-3-Clause': /Redistribution and use in source and binary forms/i,
  '0BSD': /Permission to use, copy, modify, and\/or distribute/i,
  'Unlicense': /free and unencumbered software released into the public domain/i,
  'Apache-2.0': /Apache License/i,
};
const CHAMPS = ['name', 'author', 'license', 'commercial', 'attribution', 'source', 'tags', 'added'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// the glyphs compared to find a copy: letters and digits, the part of a font people draw first
const TEMOINS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'];

// a glyph's ink only, without its empty columns and rows, so a different spacing does not hide a copy
function encre(p, n) {
  const r = (p.glyphes.has(n) || p.composes.has(n)) && grille(p, n);
  if (!r || !r.join('').includes('#')) return null;
  const lignes = r.filter((l) => l.includes('#'));
  const g = Math.min(...lignes.map((l) => l.indexOf('#'))), d = Math.max(...lignes.map((l) => l.lastIndexOf('#')));
  const h = r.findIndex((l) => l.includes('#')), b = r.findLastIndex((l) => l.includes('#'));
  return r.slice(h, b + 1).map((l) => l.slice(g, d + 1)).join('/');
}
const empreinte = (p) => new Map(TEMOINS.map((c) => [c, encre(p, c)]).filter(([, e]) => e));
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');

// the library as it is: name and ink of every font, to compare against. The light preview
// that tools/build.mjs writes (previews/<slug>.txt) holds the Latin-1 glyphs: enough, and fast.
async function bibliotheque() {
  const L = [];
  for (const slug of (await readdir(join(racine, 'fonts'))).sort()) {
    try {
      const meta = JSON.parse(await readFile(join(racine, 'fonts', slug, 'font.json'), 'utf8'));
      const t = await readFile(join(racine, 'previews', slug + '.txt'), 'utf8').catch(() => readFile(join(racine, 'fonts', slug, slug + '.txt'), 'utf8'));
      const p = lire(t);
      L.push({ slug, meta, empreinte: empreinte(p) });
    } catch { /* a broken folder is reported when it is the one checked */ }
  }
  return L;
}

async function verifier(dossier, biblio, { ancien = false } = {}) {
  const pb = [];
  const note = (m) => pb.push(['note', m]);
  // for fonts already in the library (--all), what the old conversions did differently is shown, not refused
  const err = (m) => pb.push([ancien ? 'note' : 'error', m]);
  const slug = basename(resolve(dossier));
  if (!SLUG.test(slug)) err(`The folder name "${slug}" must be lowercase letters, digits and single dashes, like "my-font".`);
  let fichiers = [];
  try { fichiers = await readdir(dossier); } catch { err(`No folder ${dossier}.`); return pb; }
  const attendus = [`${slug}.txt`, 'font.json', 'LICENSE.txt'];
  for (const f of attendus) if (!fichiers.includes(f)) err(`${f} is missing. A font folder holds exactly ${attendus.join(', ')}.`);
  for (const f of fichiers) {
    if (!attendus.includes(f)) err(`${f} cannot be in the folder: only ${attendus.join(', ')}.`);
    else if ((await lstat(join(dossier, f))).isSymbolicLink()) err(`${f} is a symbolic link: put the real file.`);
  }
  if (pb.some(([n]) => n === 'error')) return pb;

  // font.json
  let meta;
  try { meta = JSON.parse(await readFile(join(dossier, 'font.json'), 'utf8')); } catch (e) { err(`font.json is not valid JSON: ${e.message}`); return pb; }
  for (const k of CHAMPS) if (meta[k] === undefined || meta[k] === '') err(`font.json has no "${k}". See the example in CONTRIBUTING.md.`);
  if (meta.tags !== undefined && !Array.isArray(meta.tags)) err('"tags" in font.json must be a list, like ["game", "display"].');
  if (meta.added && !DATE.test(meta.added)) err(`"added" must be a date written 2026-12-31, not "${meta.added}".`);
  if (meta.source && !/^https:\/\//.test(meta.source)) err('"source" must be a link starting with https:// (your page, repository or itch.io page).');
  if (meta.commercial === false) err('"commercial" is false: the library only keeps fonts that anyone may use, commercial use included.');
  if (!ancien && meta.license && !LICENCES[meta.license]) {
    err(/NC|ND/.test(meta.license)
      ? `"${meta.license}" forbids commercial use or changes: the library only keeps fonts anyone may use and change. Choose OFL-1.1, MIT, CC0-1.0 or CC-BY-4.0.`
      : `"${meta.license}" is not one of the licenses accepted for new fonts: ${Object.keys(LICENCES).join(', ')}. Use the SPDX id exactly as written here.`);
  }
  if (meta.reserved_font_name && !meta.based_on) err('"reserved_font_name" is true but there is no "based_on": a converted font with a Reserved Font Name needs a new name and must say which font it comes from.');
  if (meta.community !== undefined && typeof meta.community !== 'boolean') err('"community" must be true or false.');
  if (meta.github !== undefined && !/^[A-Za-z0-9-]{1,39}$/.test(meta.github)) err('"github" must be a GitHub user name, without @ or link.');

  // LICENSE.txt: the full text, not a word
  const licence = await readFile(join(dossier, 'LICENSE.txt'), 'utf8');
  if (licence.trim().length < 200) err('LICENSE.txt is almost empty: paste the full text of the license, with the copyright line (year and your name) at the top.');
  else if (!ancien && LICENCES[meta.license] && !LICENCES[meta.license].test(licence)) err(`LICENSE.txt does not look like the text of ${meta.license}. Paste the official text of that license, unchanged.`);

  // the font file itself: hashfont's checker, and the same license in the file
  const txt = await readFile(join(dossier, slug + '.txt'), 'utf8');
  const p = lire(txt);
  const erreurs = controler(p).filter((c) => c.niveau === 'error');
  for (const c of erreurs.slice(0, 5)) err(`${slug}.txt line ${c.ligne}: ${c.message}`);
  if (erreurs.length > 5) err(`${erreurs.length - 5} more errors: run "hashfont check ${slug}.txt" to see them all.`);
  if (p.meta.license && meta.license && norm(p.meta.license) !== norm(meta.license)) err(`The font file says "license ${p.meta.license}" and font.json says "${meta.license}": they must be the same.`);
  if (p.meta.name && meta.name && norm(p.meta.name) !== norm(meta.name)) note(`The font file is named "${p.meta.name}" and font.json "${meta.name}". Fine if on purpose; apps will show the name of the file.`);
  const mien = empreinte(p);
  if (mien.size < 26) note(`Only ${mien.size} of the 62 letters and digits are drawn. The library takes small fonts too, but people search for fonts they can write words with.`);

  // no double: the same name, or the same drawing under another name
  for (const autre of biblio) {
    if (autre.slug === slug) continue;
    if (norm(autre.meta.name) === norm(meta.name)) err(`A font named "${autre.meta.name}" is already in the library (fonts/${autre.slug}). Choose another name.`);
    let communs = 0, pareils = 0;
    for (const [c, e] of mien) { const f = autre.empreinte.get(c); if (f) { communs++; if (f === e) pareils++; } }
    if (communs >= 20 && pareils / communs >= 0.9) {
      const declare = meta.based_on && norm(meta.based_on.name) === norm(autre.meta.name) || norm(autre.meta.family) && norm(autre.meta.family) === norm(meta.family);
      const msg = `${pareils} of ${communs} letters and digits are drawn exactly like ${autre.meta.name} (fonts/${autre.slug}).`;
      if (declare) note(`${msg} It says so, fine.`);
      else err(`${msg} If your font is based on it, say so in "based_on" and keep to its license; if it is the same font, it is already here.`);
    }
  }
  return pb;
}

const tous = args.includes('--all');
const dossiers = tous ? (await readdir(join(racine, 'fonts'))).sort().map((s) => join(racine, 'fonts', s)) : args.slice(1).filter((a) => !a.startsWith('--'));
if (!dossiers.length) { console.error('Usage: node tools/check-submission.mjs path/to/hashfont fonts/<slug> [...]  (or --all)'); process.exit(2); }
const biblio = await bibliotheque();
let nErr = 0;
for (const d of dossiers) {
  const pb = await verifier(d, biblio, { ancien: tous });
  const e = pb.filter(([n]) => n === 'error').length; nErr += e;
  if (!pb.length && tous) continue;
  console.log(`${basename(resolve(d))}: ${e ? `${e} ${e > 1 ? 'errors' : 'error'}` : 'ready'}`);
  for (const [n, m] of pb) console.log(`  ${n === 'error' ? 'error' : 'note '}  ${m}`);
}
console.log(`\n${dossiers.length} ${dossiers.length > 1 ? 'folders' : 'folder'} checked, ${nErr} ${nErr === 1 ? 'error' : 'errors'}.`);
process.exit(nErr ? 1 : 0);
