#!/usr/bin/env node
/* One specimen image per family for the catalogue: the family name large, a sentence, a line
 * in the font's own script when it writes one, and the digits, all in the font itself. The
 * image is cut to its content (no empty margin on the right) and drawn at twice the size it is
 * shown, so it stays sharp. PNG written by hand (zlib only), no dependency.
 * Usage: node tools/specimens.mjs path/to/hashfont */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { deflateSync } from 'node:zlib';
const racine = resolve(new URL('..', import.meta.url).pathname);
const outil = resolve(process.argv[2] || join(racine, '..', 'hashfont'));
const { lire, hauteur, poser, couper, grille } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const index = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));
const carreau = lire(await readFile(join(racine, 'fonts/carreau/carreau.txt'), 'utf8'));

const MAX = 1840, MARGE = 52, ECART = 34;
const FOND = [251, 251, 249], ENCRE = [23, 24, 28], GRIS = [150, 152, 160];
const ECRITURES = [['Japanese kana', 'いろはにほへと ちりぬるを'], ['Chinese characters', '我能吞下玻璃而不伤身体'], ['Korean', '다람쥐 헌 쳇바퀴에 타고파'],
  ['Cyrillic', 'Съешь же ещё этих мягких булок'], ['Greek', 'Ξεσκεπάζω την ψυχοφθόρα'], ['Hebrew', 'דג סקרן שט בים מאוכזב'], ['Arabic', 'نص حكيم له سر قاطع'],
  ['Thai', 'เป็นมนุษย์สุดประเสริฐ'], ['Devanagari', 'ऋषियों को सताने वाले'], ['Georgian', 'გამარჯობა მსოფლიო'], ['Armenian', 'Բարեւ աշխարհ']];
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (b) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function png(w, h, rgb) {
  const brut = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { brut[y * (w * 3 + 1)] = 0; rgb.copy(brut, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3); }
  const bloc = (type, data) => { const t = Buffer.concat([Buffer.from(type), data]); const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(t)); return Buffer.concat([l, t, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloc('IHDR', ihdr), bloc('IDAT', deflateSync(brut, { level: 9 })), bloc('IEND', Buffer.alloc(0))]);
}
const a = (p, c) => p.glyphes.has(c) || p.composes.has(c);
const manque = (p, t) => { const L = [...t].filter((c) => c.trim()); return L.filter((c) => !a(p, c)).length / Math.max(1, L.length); };
function capDe(p) { for (const c of 'HIE0') if (a(p, c)) { const r = grille(p, c), ys = r.map((l, y) => (l.includes('#') ? y : -1)).filter((y) => y >= 0); if (ys.length) return ys[ys.length - 1] - ys[0] + 1; } return p.meta['cap-height'] || Math.round(hauteur(p) * 0.6); }
// a block of text: the integer scale that brings the capitals closest to `cap` image pixels, wrapped to the width
function bloc(p, texte, cap, couleur, maxLignes) {
  const t = Math.max(1, Math.round(cap / capDe(p)));
  const rtl = /[֐-ࣿ]/.test(texte);
  const lmax = Math.floor((MAX - 2 * MARGE) / t);
  // a word longer than the width (the digits, in a wide font) is not wrapped: cut it to fit rather than run off the image
  const tenir = (l) => { let c = [...l]; while (c.length > 1 && poser(p, c.join('')).largeur > lmax) c.pop(); return c.join('').trimEnd(); };
  const lignes = couper(p, texte, lmax).slice(0, maxLignes).map(tenir).map((l) => (rtl ? [...l].reverse().join('') : l));
  const larg = Math.max(...lignes.map((l) => poser(p, l).largeur)) * t;
  return { p, t, H: hauteur(p), lignes, larg, couleur };
}
const familles = new Map();
for (const f of index.fonts) { const k = f.family || f.name; if (!familles.has(k)) familles.set(k, []); familles.get(k).push(f); }
await mkdir(join(racine, 'specimens'), { recursive: true });
const tailles = {};
for (const [nom, vs] of familles) {
  vs.sort((x, y) => x.height - y.height);
  // the variant that writes Latin best, at a medium height when there is a choice
  const cov = (x) => (x.coverage || {})['Basic Latin'] || 0;
  const style = (x) => (x.italic || /Italic|Oblique/.test(x.variant || '') ? 2 : 0) + (/Bold/.test(x.variant || '') ? 1 : 0);
  const f = [...vs].sort((x, y) => cov(y) - cov(x) || style(x) - style(y) || (Math.abs(x.height - 14) - Math.abs(y.height - 14)))[0];
  const pAp = lire(await readFile(join(racine, f.preview || f.file), 'utf8'));
  const latin = manque(pAp, 'Sphinx of black quartz') < 0.3;
  const blocs = [];
  blocs.push(manque(pAp, nom) === 0 ? bloc(pAp, nom, 100, ENCRE, 1) : bloc(carreau, nom, 64, ENCRE, 1));
  if (latin) blocs.push(bloc(pAp, 'Sphinx of black quartz, judge my vow.', 46, ENCRE, 2));
  // the script the font is made for first (font.json "sample"), then the usual order
  const voulu = vs.find((x) => x.sample)?.sample;
  const ecr = [...ECRITURES].sort((x, y) => (y[0] === voulu) - (x[0] === voulu)).find(([sc, t]) => (f.scripts || []).includes(sc) && manque(pAp, t) < 0.25);
  if (ecr) blocs.push(bloc(pAp, ecr[1], 46, ENCRE, 1));
  if (manque(pAp, '0123456789') === 0) blocs.push(bloc(pAp, '0123456789 !?&@#%+=/()', 38, GRIS, 1));
  const W = Math.min(MAX, Math.max(...blocs.map((b) => b.larg)) + 2 * MARGE);
  const Hs = blocs.map((b) => b.lignes.length * b.H * b.t + (b.lignes.length - 1) * Math.round(b.H * b.t * 0.12));
  const Ht = 2 * MARGE + Hs.reduce((s, h) => s + h, 0) + ECART * (blocs.length - 1);
  const img = Buffer.alloc(W * Ht * 3);
  for (let i = 0; i < W * Ht; i++) img.set(FOND, i * 3);
  let y0 = MARGE;
  blocs.forEach((b, k) => {
    b.lignes.forEach((l, j) => {
      const yl = y0 + j * (b.H * b.t + Math.round(b.H * b.t * 0.12));
      for (const cs of poser(b.p, l).cases) cs.rangs.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === '#') {
        const X = MARGE + (cs.x + x) * b.t, Y = yl + y * b.t, coul = cs.absent ? GRIS : b.couleur;
        for (let dy = 0; dy < b.t; dy++) for (let dx = 0; dx < b.t; dx++) if (X + dx < W - 4) img.set(coul, ((Y + dy) * W + X + dx) * 3);
      } });
    });
    y0 += Hs[k] + ECART;
  });
  const slug = nom.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  await writeFile(join(racine, 'specimens', slug + '.png'), png(W, Ht, img));
  tailles[slug] = [W, Ht];
}
await writeFile(join(racine, 'specimens', 'sizes.json'), JSON.stringify(tailles));
console.log(Object.keys(tailles).length, 'specimens');
