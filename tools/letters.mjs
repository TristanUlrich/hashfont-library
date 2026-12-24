#!/usr/bin/env node
/* One small file per character: every different drawing of it in the library, with the fonts that
 * use it. The editor reads files/letters/<code>.json to show how other fonts draw the letter being
 * drawn. Usage: node tools/letters.mjs path/to/hashfont */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const racine = resolve(new URL('..', import.meta.url).pathname);
const outil = resolve(process.argv[2] || join(racine, '..', 'hashfont'));
const { lire, grille } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const PLAGES = [[0x21, 0x7e], [0xa1, 0x17f], [0x384, 0x3ce], [0x400, 0x45f], [0x490, 0x491], [0x2010, 0x203a], [0x20ac, 0x20ac], [0x2190, 0x2193], [0x3041, 0x3096], [0x30a1, 0x30fc]];
const MIN_FAMILLES = 6; // fewer than six families: nothing to compare
const { fonts } = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));
const lettres = new Map(); // character -> drawing -> slugs
for (const f of fonts) {
  const p = lire(await readFile(join(racine, f.file), 'utf8'));
  for (const [a, z] of PLAGES) for (let c = a; c <= z; c++) {
    const n = String.fromCodePoint(c);
    if (!p.glyphes.has(n) && !p.composes.has(n)) continue;
    const r = grille(p, n), ys = r.map((l, y) => (l.includes('#') ? y : -1)).filter((y) => y >= 0);
    if (!ys.length) continue;
    const x0 = Math.min(...ys.map((y) => r[y].indexOf('#'))), x1 = Math.max(...ys.map((y) => r[y].lastIndexOf('#'))) + 1;
    // the ink only: top row counted from the baseline, width, then one hexadecimal number per row
    const bits = r.slice(ys[0], ys.at(-1) + 1).map((l) => BigInt('0b' + l.slice(x0, x1).replace(/#/g, '1').replace(/\./g, '0')).toString(16));
    const cle = [ys[0] - (p.meta.ascent ?? 9), x1 - x0, bits.join('.')].join(' ');
    if (!lettres.has(n)) lettres.set(n, new Map());
    const m = lettres.get(n);
    if (!m.has(cle)) m.set(cle, []);
    m.get(cle).push(f.slug);
  }
}
const famille = new Map(fonts.map((f) => [f.slug, f.family]));
const dossier = join(racine, 'files', 'letters');
await rm(dossier, { recursive: true, force: true });
await mkdir(dossier, { recursive: true });
let n = 0, octets = 0;
for (const [c, m] of lettres) {
  if (new Set([...m.values()].flat().map((s) => famille.get(s))).size < MIN_FAMILLES) continue;
  const t = JSON.stringify(Object.fromEntries([...m].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1))));
  await writeFile(join(dossier, c.codePointAt(0).toString(16).padStart(4, '0') + '.json'), t);
  n++; octets += Buffer.byteLength(t);
}
console.log(`${n} characters, ${(octets / 1e6).toFixed(1)} MB`);
