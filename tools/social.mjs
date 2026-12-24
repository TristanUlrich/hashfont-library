#!/usr/bin/env node
/* The image shown when the page of a family is shared (Discord, Reddit, social networks): its
 * alphabet, then a band with the name of the family and hashfont. 1200 x 630, one per family, in
 * social/. Usage: node tools/social.mjs path/to/hashfont [--only=slug,slug] */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { png } from './png.mjs';
const racine = resolve(new URL('..', import.meta.url).pathname), args = process.argv.slice(2);
const outil = resolve(args.find((x) => !x.startsWith('--')) || join(racine, '..', 'hashfont'));
const seules = args.find((x) => x.startsWith('--only='))?.slice(7).split(',');
const { lire, poser, grille } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const { fonts } = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));
const carreau = lire(await readFile(join(racine, 'fonts/carreau/carreau.txt'), 'utf8'));
const W = 1200, H = 630, BANDE = 150, PAPIER = [251, 251, 249], ENCRE = [23, 24, 28], BLEU = [31, 91, 255], CIEL = [126, 164, 255], GRIS = [163, 165, 173];
// three rows of nine: Latin first, then the script the font is made for
const JEUX = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ&', 'abcdefghijklmnopqrstuvwxyz&', 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひ', '가나다라마바사아자차카타파하거너더러머버서어저처커터퍼', '天地玄黃宇宙洪荒日月盈昃辰宿列張寒來暑往秋收冬藏閏餘成', 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЫЯ', 'ابتثجحخدذرزسشصضطظعغفقكلمنهو', '0123456789+-*/=%#!?@&()[]<>'];
const SIMPLIFIE = '天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏闰余成';
const a = (p, c) => p.glyphes.has(c) || p.composes.has(c);
const encre = (p, c) => { if (!a(p, c)) return null; const A = p.meta.ascent ?? 9, L = []; grille(p, c).forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === '#') L.push([x, y - A]); }); if (!L.length) return null; const x0 = Math.min(...L.map((q) => q[0])); return { L: L.map(([x, y]) => [x - x0, y]), l: Math.max(...L.map((q) => q[0])) - x0 + 1, h: Math.min(...L.map((q) => q[1])), b: Math.max(...L.map((q) => q[1])) + 1 }; };
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const familles = new Map();
for (const f of fonts) { const k = f.family || f.name; if (!familles.has(k)) familles.set(k, []); familles.get(k).push(f); }
await mkdir(join(racine, 'social'), { recursive: true });
let n = 0, octets = 0;
for (const [nom, vs] of familles) {
  const sl = slug(nom); if (seules && !seules.includes(sl)) continue;
  const cov = (x) => (x.coverage || {})['Basic Latin'] || 0, style = (x) => (x.italic ? 2 : 0) + (/Bold/.test(x.variant || '') ? 1 : 0);
  const f = [...vs].sort((x, y) => cov(y) - cov(x) || style(x) - style(y) || Math.abs(x.height - 14) - Math.abs(y.height - 14))[0];
  const p = lire(await readFile(join(racine, f.file), 'utf8'));
  // the script the font is made for (font.json "sample") goes before Latin
  const voulu = { 'Japanese kana': 2, Korean: 3, 'Chinese characters': 4, Cyrillic: 5, Arabic: 6 }[vs.find((x) => x.sample)?.sample];
  const jeux = voulu ? [JEUX[voulu], ...(voulu === 4 ? [SIMPLIFIE] : []), ...JEUX] : JEUX;
  let jeu = jeux.find((j) => [...j].filter((c) => encre(p, c)).length >= 26);
  const G = jeu ? [...jeu].map((c) => encre(p, c)) : [...p.glyphes.keys()].filter((c) => [...c].length === 1 && c !== ' ').slice(0, 27).map((c) => encre(p, c));
  const V = G.filter(Boolean), haut = Math.min(...V.map((g) => g.h)), bas = Math.max(...V.map((g) => g.b)), large = Math.max(...V.map((g) => g.l));
  const img = Buffer.alloc(W * H * 3);
  const rect = (x, y, w, h, c) => { for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) img.set(c, (j * W + i) * 3); };
  rect(0, 0, W, H, PAPIER); rect(0, H - BANDE, W, BANDE, ENCRE);
  const cw = 124, x0 = (W - 9 * cw) / 2, zone = H - BANDE, t = Math.max(1, Math.floor(Math.min((cw - 14) / large, (zone - 72) / 3 / (bas - haut) * .92)));
  const pas = Math.min((zone - 56) / 3, (bas - haut) * t + 46), y0 = Math.round((zone - pas * 2 - (bas - haut) * t) / 2);
  // Arabic starts on the right
  G.forEach((g, i) => { if (!g) return; const c = jeu === JEUX[6] ? 8 - (i % 9) : i % 9, l = Math.floor(i / 9), X = Math.round(x0 + c * cw + (cw - g.l * t) / 2), Y = Math.round(y0 + l * pas) - haut * t; for (const [x, y] of g.L) rect(X + x * t, Y + y * t, t, t, i === 26 ? BLEU : ENCRE); });
  const ecrire = (q, s, x, y, k, coul) => { for (const c of poser(q, s).cases) c.rangs.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') rect(x + (c.x + i) * k, y + j * k, k, k, coul); }); return poser(q, s).largeur * k; };
  // the band: the family in its own font when it can write its name, hashfont on the right
  const ok = [...nom].every((c) => c === ' ' || a(p, c)) && (p.meta['cap-height'] || 9) > 4, q = ok ? p : carreau, gl = [...nom].map((c) => encre(q, c)).filter(Boolean), nh = Math.min(...gl.map((g) => g.h)), nb = Math.max(...gl.map((g) => g.b)), A = q.meta.ascent ?? 9;
  const k = Math.max(1, Math.floor(Math.min(700 / poser(q, nom).largeur, 54 / (nb - nh))));
  const yb = H - BANDE; ecrire(q, nom, 56, yb + 30 + Math.round((54 - (nb - nh) * k) / 2) - (A + nh) * k, k, PAPIER);
  const h0 = Math.min(...vs.map((x) => x.height)), h1 = Math.max(...vs.map((x) => x.height));
  const auteur = poser(carreau, f.author).largeur * 2 > 440 && f.author.includes(',') ? f.author.split(',')[0] + ' and others' : f.author;
  const faits = [auteur, h0 === h1 ? `${h0} px` : `${h0} to ${h1} px`, /^LicenseRef/.test(f.license) ? 'its own license' : f.license].filter((s) => [...s].every((c) => c === ' ' || a(carreau, c)));
  while (poser(carreau, faits.join(', ')).largeur * 2 > 720 && faits.length > 1) faits.shift();
  ecrire(carreau, faits.join(', '), 56, yb + 98, 2, GRIS);
  const lh = poser(carreau, 'hash').largeur * 6, lt = poser(carreau, 'hashfont').largeur * 6, X = W - 56 - lt;
  const decal = poser(carreau, 'hashfont').cases[4].x * 6;
  ecrire(carreau, 'hash', X, yb + 8, 6, CIEL); ecrire(carreau, 'font', X + decal, yb + 8, 6, PAPIER);
  const dit = 'free pixel fonts as text'; ecrire(carreau, dit, W - 56 - poser(carreau, dit).largeur * 2, yb + 98, 2, GRIS);
  const o = png(W, H, img); await writeFile(join(racine, 'social', sl + '.png'), o); n++; octets += o.length;
}
console.log(`${n} share images, ${Math.round(octets / 1024)} KB`);
