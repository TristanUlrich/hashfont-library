#!/usr/bin/env node
/* Download packages: one zip per family (every style as TTF, WOFF2, BDF and the text source,
 * with the license and a short note), written to dist/zips/. With --upload, the zips and every
 * style's TTF are sent to the GitHub release "fonts" (created if needed, files replaced),
 * where the website links to them. Run after files.mjs.
 * Usage: node tools/release.mjs [path/to/hashfont] [--upload] [--zips-only] [--only=family-slug] */
import { readFile, writeFile, mkdir, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { deflateRawSync, deflateSync } from 'node:zlib';
const deflateRawSyncZ = (u) => deflateSync(u, { level: 9 });
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const outil = resolve(process.argv.slice(2).find((a) => !a.startsWith('-') && a !== process.argv[0] && a !== process.argv[1]) || join(racine, '..', 'hashfont'));
const { lire } = await import(pathToFileURL(join(outil, 'core/format.js')).href);
const M = await import(pathToFileURL(join(outil, 'core/moteurs.js')).href);
const racine = resolve(new URL('..', import.meta.url).pathname);
const index = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));
const slugFam = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (b) => { let c = -1; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function zip(fichiers) {
  const parts = [], centre = []; let o = 0;
  for (const [nom, d] of fichiers) {
    const n = Buffer.from(nom), z = deflateRawSync(d, { level: 9 }), c = crc(d);
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
    h.writeUInt32LE(c, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26);
    const e = Buffer.alloc(46); e.writeUInt32LE(0x02014b50, 0); e.writeUInt16LE(20, 4); e.writeUInt16LE(20, 6); e.writeUInt16LE(0x0800, 8); e.writeUInt16LE(8, 10);
    e.writeUInt32LE(c, 16); e.writeUInt32LE(z.length, 20); e.writeUInt32LE(d.length, 24); e.writeUInt16LE(n.length, 28); e.writeUInt32LE(o, 42);
    parts.push(h, n, z); centre.push(e, n); o += 30 + n.length + z.length;
  }
  const c = Buffer.concat(centre), fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0); fin.writeUInt16LE(fichiers.length, 8); fin.writeUInt16LE(fichiers.length, 10); fin.writeUInt32LE(c.length, 12); fin.writeUInt32LE(o, 16);
  return Buffer.concat([...parts, c, fin]);
}
const parFam = new Map();
for (const f of index.fonts) { const k = f.family || f.name; if (!parFam.has(k)) parFam.set(k, []); parFam.get(k).push(f); }
await mkdir(join(racine, 'dist', 'zips'), { recursive: true });
const envois = [];
// --only=<family-slug>: rebuild and send one family only (a new or changed font)
const seul = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
for (const [nom, vs] of parFam) {
  const sl = slugFam(nom), fichiers = [];
  if (seul && sl !== seul) continue;
  for (const f of vs) {
    for (const [chemin, dans] of [[`dist/${f.slug}/${f.slug}.ttf`, `${f.slug}.ttf`], [`files/${f.slug}/${f.slug}.woff2`, `web/${f.slug}.woff2`], [`dist/${f.slug}/${f.slug}.bdf`, `bdf/${f.slug}.bdf`], [f.file, `source/${f.slug}.txt`]]) {
      try { fichiers.push([`${sl}/${dans}`, await readFile(join(racine, chemin))]); } catch {}
    }
    // for game engines (BMFont text and XML with its PNG pages) and Arduino screens (Adafruit GFX)
    const p = lire(await readFile(join(racine, f.file), 'utf8')), at = M.atlas(p);
    fichiers.push([`${sl}/bmfont/${f.slug}.fnt`, Buffer.from(M.bmfont(p, f.slug, at))], [`${sl}/bmfont/${f.slug}.xml`, Buffer.from(M.bmfontXML(p, f.slug, at))]);
    for (const [i, pg] of at.pages.entries()) fichiers.push([`${sl}/bmfont/${f.slug}_${i}.png`, Buffer.from(await M.png(pg, (u) => deflateRawSyncZ(u)))]);
    fichiers.push([`${sl}/arduino/${f.slug}.h`, Buffer.from(M.adafruitGFX(p))]);
    envois.push(join(racine, 'dist', f.slug, f.slug + '.ttf'));
  }
  // one license file per distinct text (a family usually shares one)
  const licences = [...new Set(await Promise.all(vs.map((f) => readFile(join(racine, f.license_file), 'utf8'))))];
  licences.forEach((t, i) => fichiers.push([`${sl}/LICENSE${licences.length > 1 ? '-' + (i + 1) : ''}.txt`, Buffer.from(t)]));
  const f0 = vs[0];
  fichiers.push([`${sl}/README.txt`, Buffer.from(`${nom}\n\nBy ${f0.author}. License: ${f0.license} (see LICENSE.txt). Credit line: ${f0.attribution || nom + ' by ' + f0.author}\nOriginal release: ${f0.source || ''}\nWeb page: https://tristanulrich.github.io/hashfont-library/f/${sl}/\n\nFolders: the .ttf files work in every program; web/ has the WOFF2 files for websites; bdf/ has BDF for X11, terminals, U8g2 and ESPHome; bmfont/ has .fnt (text) and .xml with PNG pages for Godot, Phaser, LÖVE, libGDX and MonoGame; arduino/ has Adafruit GFX headers for OLED and TFT screens; source/ has the hashfont text files, one block of # and . per glyph, which you can open and change in https://tristanulrich.github.io/hashfont/app/\nPixel fonts are sharp at whole multiples of their height in pixels.\n`)]);
  const z = zip(fichiers);
  await writeFile(join(racine, 'dist', 'zips', sl + '.zip'), z);
  envois.push(join(racine, 'dist', 'zips', sl + '.zip'));
}
let total = 0; for (const e of envois) total += (await stat(e)).size;
console.log(`release: ${envois.filter((e) => e.endsWith(".zip")).length} family zips and ${envois.filter((e) => e.endsWith(".ttf")).length} TTF files, ${(total / 1e6).toFixed(0)} MB`);
if (process.argv.includes('--upload')) {
  const gh = process.env.GH || 'gh', R = ['-R', 'TristanUlrich/hashfont-library'];
  try { execFileSync(gh, ['release', 'view', 'fonts', ...R], { stdio: 'ignore' }); }
  catch { execFileSync(gh, ['release', 'create', 'fonts', ...R, '--title', 'Font files', '--notes', 'Every font of the library as TTF, and every family as a zip (TTF, WOFF2, BDF, text source and license). Updated with the library; the website links here.'], { stdio: 'inherit' }); }
  // --zips-only: the TTF files did not change, send only the family zips
  if (process.argv.includes('--zips-only')) envois.splice(0, envois.length, ...envois.filter((e) => e.endsWith('.zip')));
  for (let i = 0; i < envois.length; i += 40) execFileSync(gh, ['release', 'upload', 'fonts', ...R, '--clobber', ...envois.slice(i, i + 40)], { stdio: 'inherit' });
  console.log('uploaded');
}
