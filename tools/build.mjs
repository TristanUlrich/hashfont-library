#!/usr/bin/env node
/* Build the library index: read every fonts/<slug>/font.json and <slug>.txt, check the
 * font with hashfont's checker, measure it, and write index.json and the catalogue in
 * README.md. Usage: node tools/build.mjs path/to/hashfont */
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const racine = resolve(new URL('..', import.meta.url).pathname);
const outil = resolve(process.argv[2] || join(racine, '..', 'hashfont'));
const { lire, hauteur, couverture, grille } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const { controler } = await import(pathToFileURL(join(outil, 'core/controle.js')).href);
/* The look of a font, measured on its pixels (no guess, no metadata):
 * stroke: the usual thickness of a stem, from horizontal runs of ink in H I l n o and kin;
 * weight: stroke compared to the height of capitals; width: average advance of a-z and A-Z
 * compared to the capital height; slant: how far the ink of l I H drifts per row;
 * and a small fingerprint (a 4 x 4 ink grid of 12 glyphs) for "looks like". */
// the characters of the sample sentence of each writing system (same sentences as the app)
const ECHANTILLONS = new Set([...'Ξεσκεπάζω την ψυχοφθόρα βδελυγμία Съешь же ещё этих мягких французских булок いろはにほへと ちりぬるを わかよたれそ 我能吞下玻璃而不伤身体 다람쥐 헌 쳇바퀴에 타고파 דג סקרן שט בים מאוכזב ולפתע מצא חברה نص حكيم له سر قاطع وذو شأن عظيم เป็นมนุษย์สุดประเสริฐเลิศคุณค่า ऋषियों को सताने वाले दुष्ट राक्षसों Բարեւ աշխարհ გამარჯობა მსოფლიო']);
const TRAITS = 'HIlnmuhdbpqoOEFLT';
const EMPREINTE = 'aegnosRHABKM';
function mesurerAspect(p) {
  const g = (n) => (p.glyphes.has(n) || p.composes.has(n) ? grille(p, n) : null);
  const runs = [];
  for (const c of TRAITS) { const r = g(c); if (!r) continue; for (const l of r) for (const m of l.matchAll(/#+/g)) runs.push(m[0].length); }
  runs.sort((a, b) => a - b);
  const stroke = runs.length ? runs[Math.floor(runs.length * 0.35)] : 1;
  const cap = p.meta['cap-height'] || Math.round(hauteur(p) * 0.6);
  const larg = [...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(g).filter(Boolean).map((r) => r[0].length);
  const largeur = larg.length ? larg.reduce((a, b) => a + b, 0) / larg.length / cap : 0.6;
  // slant: centre of ink of each row of l, I, H, compared top to bottom
  let pente = 0, nPente = 0;
  for (const c of 'lIH|') { const r = g(c); if (!r) continue; const pts = []; r.forEach((l, y) => { const xs = [...l].map((q, x) => (q === '#' ? x : -1)).filter((x) => x >= 0); if (xs.length) pts.push([y, xs.reduce((a, b) => a + b, 0) / xs.length]); });
    if (pts.length > 3) { const my = pts.reduce((a, q) => a + q[0], 0) / pts.length, mx = pts.reduce((a, q) => a + q[1], 0) / pts.length; let num = 0, den = 0; for (const [y, x] of pts) { num += (y - my) * (x - mx); den += (y - my) ** 2; } if (den) { pente += -num / den; nPente++; } } }
  const slant = nPente ? pente / nPente : 0;
  const empreinte = [];
  for (const c of EMPREINTE) { const r = g(c); for (let i = 0; i < 16; i++) {
    if (!r) { empreinte.push(0); continue; }
    const H = r.length, W = r[0].length, y0 = Math.floor((i >> 2) * H / 4), y1 = Math.max(y0 + 1, Math.floor(((i >> 2) + 1) * H / 4)), x0 = Math.floor((i & 3) * W / 4), x1 = Math.max(x0 + 1, Math.floor(((i & 3) + 1) * W / 4));
    let n = 0, t = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { t++; if (r[y][x] === '#') n++; } empreinte.push(t ? n / t : 0); } }
  const poids = stroke / cap;
  const r3 = (x) => Math.round(x * 1000) / 1000;
  return { public: { stroke, weight: r3(poids), width: r3(largeur), slant: r3(slant), 'x-ratio': p.meta['x-height'] && cap ? r3(p.meta['x-height'] / cap) : null },
    vecteur: [hauteur(p) / 8, poids * 4, largeur * 2, slant * 4, ...empreinte] };
}
const vecteurs = new Map();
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
  // writing systems: counted from the glyphs, kept when the font covers a real share of the block
  const cps = [...p.glyphes.keys(), ...p.composes.keys()].filter((n) => [...n].length === 1).map((n) => n.codePointAt(0));
  const dans = (a, z) => cps.filter((c) => c >= a && c <= z).length;
  const scripts = ['Latin', ...[['Latin Extended', 0x100, 0x24f, 60], ['Greek', 0x370, 0x3ff, 40], ['Cyrillic', 0x400, 0x4ff, 60], ['Hebrew', 0x590, 0x5ff, 20], ['Armenian', 0x530, 0x58f, 40], ['Devanagari', 0x900, 0x97f, 40], ['Georgian', 0x10a0, 0x10ff, 40],
    ['Arabic', 0x600, 0x6ff, 40], ['Thai', 0xe00, 0xe7f, 40], ['Japanese kana', 0x3040, 0x30ff, 80], ['Chinese characters', 0x4e00, 0x9fff, 500], ['Korean', 0xac00, 0xd7af, 500],
    ['Box drawing', 0x2500, 0x259f, 60], ['Braille', 0x2800, 0x28ff, 200]].filter(([, a, z, min]) => dans(a, z) >= min).map(([n]) => n)];
  // a light preview file: settings, kerning and the Latin-1 glyphs flattened, for the library list
  const garder = [...p.glyphes.keys(), ...p.composes.keys()].filter((n) => n === 'space' || ([...n].length === 1 && (n.codePointAt(0) <= 0xff || ECHANTILLONS.has(n))));
  const tete = ['name', 'author', 'license', 'ascent', 'descent', 'cap-height', 'x-height', 'spacing'].filter((k) => p.meta[k] !== undefined && p.meta[k] !== '').map((k) => `${k.padEnd(12)}${p.meta[k]}`);
  const kern = p.lignes.filter((l) => /^kern\s/.test(l));
  const blocs = garder.map((n) => { const r = grille(p, n); return r ? `${n}:\n${r.join('\n')}` : ''; }).filter(Boolean);
  await mkdir(join(racine, 'previews'), { recursive: true });
  await writeFile(join(racine, 'previews', slug + '.txt'), `// Preview subset of ${slug}.txt, generated by tools/build.mjs\n\n${tete.join('\n')}\n${kern.join('\n')}\n\n${blocs.join('\n\n')}\n`);
  const aspect = mesurerAspect(p);
  vecteurs.set(slug, aspect.vecteur);
  polices.push({ slug, ...meta, scripts, ...aspect.public, preview: `previews/${slug}.txt`, height: hauteur(p), ascent: p.meta.ascent, descent: p.meta.descent, 'cap-height': p.meta['cap-height'] || null, 'x-height': p.meta['x-height'] || null,
    monospace: largeurs.size === 1 || (meta.tags || []).includes('monospace'), lowercase: p.glyphes.has('a') || p.composes.has('a'), glyphs: p.glyphes.size + p.composes.size, coverage: cv,
    file: `fonts/${slug}/${slug}.txt`, license_file: `fonts/${slug}/LICENSE.txt`, bytes: Buffer.byteLength(txt) });
}
// Families: "Spleen 5x8", "Spleen 8x16" and "Cherry 11 Bold" group under their family name
// when the family has more than one member; the rest of the name becomes the variant.
const racineNom = (n) => n.replace(/ Bold$/, '').replace(/ \d+(x\d+)?$/, '');
const compte = new Map();
for (const f of polices) compte.set(racineNom(f.name), (compte.get(racineNom(f.name)) || 0) + 1);
for (const f of polices) {
  const r = racineNom(f.name);
  f.family = f.family || (compte.get(r) > 1 ? r : f.name.replace(/ Bold$/, ''));
  f.variant = f.variant || f.name.slice(f.family.length).trim() || 'Regular';
  // fonts that come from a large collection: listed after the others by default
  if (/int10h\.org/.test(f.source || '')) f.collection = 'Ultimate Oldschool PC Font Pack';
}
// looks like: the six nearest fonts of other families, by the distance between fingerprints;
// at most two from the big PC collection, so that it does not fill every list
const famDe = new Map(polices.map((f) => [f.slug, f.family]));
const collec = (f) => /int10h\.org/.test(f.source || '');
for (const f of polices) {
  const v = vecteurs.get(f.slug);
  const proches = polices.filter((x) => x.family !== f.family).map((x) => [x, Math.hypot(...vecteurs.get(x.slug).map((a, i) => a - v[i]))]).sort((a, b) => a[1] - b[1]);
  const vus = new Set(), choix = []; let nCollec = 0;
  for (const [x] of proches) {
    if (vus.has(x.family)) continue;
    if (collec(x) && !collec(f) && nCollec >= 2) continue;
    vus.add(x.family); if (collec(x)) nCollec++; choix.push(x.slug);
    if (choix.length === 6) break;
  }
  f.similar = choix;
  // classes a reader understands, from the measures
  f.italic = f.slant > 0.1 || /Italic|Oblique/.test(f.name);
  f['weight-class'] = f.weight < 0.12 ? 'light' : f.weight < 0.19 ? 'regular' : f.weight < 0.3 ? 'bold' : 'heavy';
  f['width-class'] = f.width < 0.72 ? 'condensed' : f.width <= 1.0 ? 'normal' : 'wide';
}
const familles = new Set(polices.map((f) => f.family)).size;
const glyphes = polices.reduce((s, f) => s + f.glyphs, 0);
await writeFile(join(racine, 'index.json'), JSON.stringify({ updated: new Date().toISOString().slice(0, 10), count: polices.length, families: familles, glyphs: glyphes, fonts: polices }, null, 1));
// README: the numbers, then one row per family with its specimen (tools/specimens.mjs)
const parFam = new Map();
for (const f of polices) { if (!parFam.has(f.family)) parFam.set(f.family, []); parFam.get(f.family).push(f); }
const nb = (n) => n.toLocaleString('en-US');
const slugFam = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const licences = {}; for (const f of polices) licences[f.license] = (licences[f.license] || 0) + 1;
const ecritures = {}; for (const [, vs] of parFam) for (const sc of new Set(vs.flatMap((f) => f.scripts))) ecritures[sc] = (ecritures[sc] || 0) + 1;
const stats = `**${polices.length} fonts in ${parFam.size} families, ${nb(glyphes)} glyphs**, from ${Math.min(...polices.map((f) => f.height))} to ${Math.max(...polices.map((f) => f.height))} pixels tall.\n\n` +
  `<details>\n<summary><b>Licenses, by number of fonts</b></summary>\n\n| License | Fonts |\n|---|---|\n${Object.entries(licences).sort((a, b) => b[1] - a[1]).map(([l, n]) => `| ${l} | ${n} |`).join('\n')}\n\n</details>\n\n` +
  `Writing systems, in families: ${Object.entries(ecritures).sort((a, b) => b[1] - a[1]).map(([e, n]) => `${e} ${n}`).join(', ')}.`;
// the catalogue: one block per family (specimen at its own size, one line of facts, its styles),
// grouped by kind; the big PC collection folds away so it does not hide the rest
let tailles = {};
try { tailles = JSON.parse(await readFile(join(racine, 'specimens', 'sizes.json'), 'utf8')); } catch {}
const genre = (vs) => {
  const f = vs[0], tags = new Set(vs.flatMap((x) => x.tags || [])), sc = new Set(vs.flatMap((x) => x.scripts || []));
  if (/int10h\.org/.test(f.source || '')) return 'Old IBM and compatible PCs';
  if (tags.has('blackletter')) return 'Blackletter';
  if (tags.has('cjk') || sc.has('Japanese kana') || sc.has('Chinese characters') || sc.has('Korean')) return 'Japanese, Chinese and Korean';
  if (sc.size >= 8 || ['ClearlyU', 'Unscii'].includes(f.family)) return 'Many writing systems';
  if (tags.has('terminal') || tags.has('monospace')) return 'Terminal and code';
  return 'Game, display and interface';
};
const ORDRE = ['Terminal and code', 'Game, display and interface', 'Blackletter', 'Japanese, Chinese and Korean', 'Many writing systems', 'Old IBM and compatible PCs'];
const blocFam = ([nom, vs]) => {
  vs.sort((a, b) => a.height - b.height || /Bold/.test(a.variant) - /Bold/.test(b.variant));
  const h = vs[0].height === vs[vs.length - 1].height ? `${vs[0].height} px` : `${vs[0].height} to ${vs[vs.length - 1].height} px`;
  const sc = [...new Set(vs.flatMap((f) => f.scripts))].filter((x) => x !== 'Latin' && x !== 'Latin Extended');
  const sl = slugFam(nom), [w] = tailles[sl] || [1600];
  const styles = vs.length > 1 ? vs.map((f) => `[${f.variant}](fonts/${f.slug}/)`).join(' · ') : `[${vs[0].name}](fonts/${vs[0].slug}/)`;
  const base = vs.find((f) => f.based_on)?.based_on;
  return `#### ${nom}\n\n<a href="https://tristanulrich.github.io/hashfont/app/#font/${vs[0].slug}"><img src="specimens/${sl}.png" alt="${nom}, specimen" width="${Math.round(w / 2)}"></a>\n\n` +
    `${vs[0].author} · ${vs[0].license} · ${vs.length > 1 ? vs.length + ' styles, ' : ''}${h} · ${nb(Math.max(...vs.map((f) => f.glyphs)))} glyphs${sc.length ? ' · ' + sc.join(', ') : ''}${base ? ` · based on ${base.name.replace(/ Bold$/, '')}` : ''}<br>\n${styles}\n`;
};
const groupes = new Map(ORDRE.map((g) => [g, []]));
for (const e of [...parFam].sort((a, b) => a[0].localeCompare(b[0]))) groupes.get(genre(e[1])).push(e);
const catalogue = ORDRE.filter((g) => groupes.get(g).length).map((g) => {
  const L = groupes.get(g), corps = L.map(blocFam).join('\n');
  const titre = `### ${g} (${L.length} ${L.length > 1 ? 'families' : 'family'})`;
  return /PCs/.test(g) ? `${titre}\n\nThe square-pixel fonts of VileR's [Ultimate Oldschool PC Font Pack](https://int10h.org/oldschool-pc-fonts/), one family per machine or video card.\n\n<details><summary>Show the ${L.length} families</summary>\n\n${corps}\n</details>\n` : `${titre}\n\n${corps}`;
}).join('\n');
const sommaire = ORDRE.filter((g) => groupes.get(g).length).map((g) => `[${g}](#${g.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-')}-${groupes.get(g).length}-${groupes.get(g).length > 1 ? 'families' : 'family'})`).join(' · ');
const readme = await readFile(join(racine, 'README.md'), 'utf8').catch(() => '');
const remplacer = (t, cle, contenu) => t.replace(new RegExp(`<!-- ${cle} -->[\\s\\S]*<!-- /${cle} -->`), `<!-- ${cle} -->\n${contenu}\n<!-- /${cle} -->`);
let r2 = remplacer(readme, 'stats', stats);
r2 = remplacer(r2, 'catalogue', `Click a specimen to open the font's page in hashfont.\n\n${sommaire}\n\n${catalogue}`);
// thanks: every author, with their families, from the font files
const auteurs = new Map();
for (const [nom, vs] of parFam) { const a = vs[0].author.replace(/ \(int10h\.org\)$/, ''); if (!auteurs.has(a)) auteurs.set(a, []); auteurs.get(a).push(nom); }
const merci = [...auteurs].sort((x, y) => x[0].localeCompare(y[0])).map(([a, fs]) => `- **${a}**: ${fs.length > 6 ? `${fs.length} families` : fs.join(', ')}`).join('\n');
r2 = remplacer(r2, 'thanks', merci);
// made by the community: the fonts whose author sent them here ("community": true in font.json),
// newest first, each with its specimen and its author's GitHub page
const communaute = [...parFam].filter(([, vs]) => vs.some((f) => f.community)).sort((a, b) => (b[1][0].added || '').localeCompare(a[1][0].added || ''));
r2 = remplacer(r2, 'community', communaute.length
  ? `Fonts drawn by the people who sent them, newest first.\n\n${communaute.map(([nom, vs]) => blocFam([nom, vs]).replace(/^(.*?) · /m, (m0, a) => (vs[0].github ? `[${a}](https://github.com/${vs[0].github}) · ` : m0))).join('\n')}`
  : 'None yet. Draw one in hashfont and [submit it](#add-your-font): it will be listed here, with your name.');
if (r2 !== readme) await writeFile(join(racine, 'README.md'), r2);
console.log(`${polices.length} fonts in ${familles} families, ${glyphes} glyphs, ${erreurs} errors`);
process.exit(erreurs ? 1 : 0);
