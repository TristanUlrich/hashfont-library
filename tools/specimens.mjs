#!/usr/bin/env node
/* Draw one specimen image per family for the README catalogue: the family name large, then a
 * sentence and the digits, all in the font itself, on a light card. PNG written by hand
 * (zlib only), no dependency. Usage: node tools/specimens.mjs path/to/hashfont */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { deflateSync } from 'node:zlib';
const racine = resolve(new URL('..', import.meta.url).pathname);
const outil = resolve(process.argv[2] || join(racine, '..', 'hashfont'));
const { lire, hauteur, poser, couper } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const index = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));

const W = 1600, MARGE = 56;
const FOND = [251, 251, 249], ENCRE = [23, 24, 28], GRIS = [176, 178, 184];
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (b) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function png(w, h, rgb) {
  const brut = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { brut[y * (w * 3 + 1)] = 0; rgb.copy(brut, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3); }
  const bloc = (type, data) => { const t = Buffer.concat([Buffer.from(type), data]); const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(t)); return Buffer.concat([l, t, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloc('IHDR', ihdr), bloc('IDAT', deflateSync(brut, { level: 9 })), bloc('IEND', Buffer.alloc(0))]);
}
// lines of text at a given cap height in image pixels, each fitting the width
function lignes(p, texte, cap, max = 1) {
  const capP = p.meta['cap-height'] || Math.round(hauteur(p) * 0.6);
  const t = Math.max(1, Math.round(cap / capP));
  const cols = Math.floor((W - 2 * MARGE) / t);
  return { t, H: hauteur(p), l: couper(p, texte, cols).slice(0, max) };
}
const familles = new Map();
for (const f of index.fonts) { const k = f.family || f.name; if (!familles.has(k)) familles.set(k, []); familles.get(k).push(f); }
await mkdir(join(racine, 'specimens'), { recursive: true });
const sortie = [];
for (const [nom, vs] of familles) {
  vs.sort((a, b) => a.height - b.height);
  const f = vs.find((x) => x.height >= 10 && x.height <= 20) || vs[0];
  const p = lire(await readFile(join(racine, f.preview || f.file), 'utf8'));
  const blocs = [
    { ...lignes(p, nom, 64), c: ENCRE },
    { ...lignes(p, 'Sphinx of black quartz, judge my vow.', 26, 2), c: ENCRE },
    { ...lignes(p, '0123456789 !?&@#%*+=/()', 26), c: GRIS },
  ];
  const ecart = 28;
  const Ht = MARGE * 2 + blocs.reduce((s, b) => s + b.l.length * b.H * b.t + (b.l.length - 1) * Math.round(b.H * b.t * 0.15), 0) + ecart * (blocs.length - 1);
  const img = Buffer.alloc(W * Ht * 3);
  for (let i = 0; i < W * Ht; i++) img.set(FOND, i * 3);
  let y0 = MARGE;
  for (const b of blocs) {
    for (const l of b.l) {
      const { cases } = poser(p, l);
      for (const cs of cases) cs.rangs.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === '#') {
        const X = MARGE + (cs.x + x) * b.t, Y = y0 + y * b.t;
        const coul = cs.absent ? GRIS : b.c;
        for (let dy = 0; dy < b.t; dy++) for (let dx = 0; dx < b.t; dx++) if (X + dx < W - MARGE / 2) img.set(coul, ((Y + dy) * W + X + dx) * 3);
      } });
      y0 += b.H * b.t + Math.round(b.H * b.t * 0.15);
    }
    y0 += ecart - Math.round(b.H * b.t * 0.15);
  }
  const slug = nom.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  await writeFile(join(racine, 'specimens', slug + '.png'), png(W, Ht, img));
  sortie.push(slug);
}
console.log(sortie.length, 'specimens');
