#!/usr/bin/env node
/* The static site of the library, for search engines and for sharing: a home page with every
 * family, one page per family (title, description, share image, styles, license, links), a
 * sitemap.xml and a robots.txt. Plain HTML, no script. Run after build.mjs and specimens.mjs.
 * Usage: node tools/site.mjs */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
const racine = resolve(new URL('..', import.meta.url).pathname);
const SITE = 'https://tristanulrich.github.io/hashfont-library/';
const APP = 'https://tristanulrich.github.io/hashfont/app/';
const REPO = 'https://github.com/TristanUlrich/hashfont-library';
const index = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));
let tailles = {};
try { tailles = JSON.parse(await readFile(join(racine, 'specimens', 'sizes.json'), 'utf8')); } catch {}
const E = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (s) => (/^https?:\/\//.test(s || '') ? s : '#');
const nb = (n) => n.toLocaleString('en-US');
const slugFam = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const parFam = new Map();
for (const f of index.fonts) { const k = f.family || f.name; if (!parFam.has(k)) parFam.set(k, []); parFam.get(k).push(f); }

const CSS = `:root{--fond:#fbfbf9;--encre:#17181c;--gris:#6c6e76;--trait:#e4e4df;--bleu:#1f5bff}
@media (prefers-color-scheme:dark){:root{--fond:#121316;--encre:#efefe9;--gris:#a3a5ad;--trait:#2a2c32;--bleu:#7ea4ff}img.spec{border:1px solid var(--trait)}}
*{box-sizing:border-box}body{margin:0;background:var(--fond);color:var(--encre);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:980px;margin:0 auto;padding:28px 20px 80px}a{color:var(--encre)}header.top{display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:14px;margin-bottom:28px}
header.top a{text-decoration:none;font-weight:600}header.top span{color:var(--gris)}h1{font-size:36px;line-height:1.15;margin:0 0 8px;letter-spacing:-.02em}
h2{font-size:20px;margin:40px 0 12px}p.meta{color:var(--gris);margin:0 0 18px}img.spec{display:block;max-width:100%;height:auto;border-radius:10px;margin:10px 0}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.actions a{display:inline-block;padding:9px 16px;border:1px solid var(--trait);border-radius:9px;text-decoration:none;font-weight:600}
.actions a.plein{background:var(--encre);color:var(--fond);border-color:var(--encre)}table{border-collapse:collapse;width:100%;font-size:15px}td,th{text-align:left;padding:8px 10px;border-bottom:1px solid var(--trait);vertical-align:top}
th{color:var(--gris);font-weight:500}.fam{display:block;padding:18px 0;border-bottom:1px solid var(--trait);text-decoration:none}.fam b{font-size:18px}.fam span{color:var(--gris);font-size:14px}
code{font:14px ui-monospace,monospace;background:rgba(127,127,127,.12);padding:1px 6px;border-radius:5px}nav.kinds a{margin-right:14px}`;
const page = ({ titre, description, chemin, image, corps, jsonld }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(titre)}</title><meta name="description" content="${E(description)}"><link rel="canonical" href="${E(SITE + chemin)}">
<meta property="og:type" content="website"><meta property="og:title" content="${E(titre)}"><meta property="og:description" content="${E(description)}">
<meta property="og:url" content="${E(SITE + chemin)}">${image ? `<meta property="og:image" content="${E(image)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="referrer" content="strict-origin-when-cross-origin"><meta name="color-scheme" content="light dark">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
<style>${CSS}</style></head><body><main>
<header class="top"><a href="${SITE}">hashfont library</a><span>${nb(index.count)} free pixel fonts</span><a href="${APP}#library">Open the library in hashfont</a><a href="${REPO}">GitHub</a></header>
${corps}
</main></body></html>`;

// one page per family
await rm(join(racine, 'f'), { recursive: true, force: true });
const familles = [...parFam].sort((a, b) => a[0].localeCompare(b[0]));
for (const [nom, vs] of familles) {
  vs.sort((a, b) => a.height - b.height || /Bold/.test(a.variant) - /Bold/.test(b.variant));
  const f = vs[0], sl = slugFam(nom), [w, h] = tailles[sl] || [1600, 600];
  const hs = vs[0].height === vs[vs.length - 1].height ? `${vs[0].height} px` : `${vs[0].height} to ${vs[vs.length - 1].height} px`;
  const sc = [...new Set(vs.flatMap((x) => x.scripts || []))];
  const base = vs.find((x) => x.based_on)?.based_on;
  const description = `${nom}, a free pixel font by ${f.author} (${f.license}). ${vs.length > 1 ? vs.length + ' styles, ' : ''}${hs}, ${nb(Math.max(...vs.map((x) => x.glyphs)))} glyphs. Writes ${sc.slice(0, 5).join(', ')}. Preview, download TTF, WOFF2 or BDF, or change it in hashfont.`;
  const corps = `<h1>${E(nom)}</h1>
<p class="meta">A free pixel font by ${E(f.author)} · ${E(f.license)} · ${vs.length > 1 ? vs.length + ' styles, ' : ''}${hs} · ${nb(Math.max(...vs.map((x) => x.glyphs)))} glyphs${base ? ` · based on ${E(base.name)}` : ''}</p>
<img class="spec" src="../../specimens/${sl}.png" alt="${E(nom)}, specimen" width="${Math.round(w / 2)}" height="${Math.round(h / 2)}">
<div class="actions"><a class="plein" href="${APP}#font/${E(f.slug)}">Preview, download TTF or WOFF2</a><a href="${APP}#font/${E(f.slug)}">Open in the editor</a><a href="${E(url(f.source))}" rel="noopener">Original release</a></div>
<h2>Styles</h2>
<table><tr><th>Style</th><th>Height</th><th>Glyphs</th><th>Look</th><th>Files</th></tr>
${vs.map((x) => `<tr><td><a href="${APP}#font/${E(x.slug)}">${E(x.variant || x.name)}</a></td><td>${x.height} px</td><td>${nb(x.glyphs)}</td><td>${E(x['weight-class'] || '')}, ${E(x['width-class'] || '')}${x.monospace ? ', monospace' : ''}${x.italic ? ', italic' : ''}</td><td><a href="../../${E(x.file)}">.txt</a> · <a href="../../${E(x.license_file)}">license</a></td></tr>`).join('\n')}
</table>
<h2>Writing systems</h2><p>${sc.map(E).join(', ')}</p>
<h2>License</h2><p>${E(f.license)}. ${f.commercial ? 'Free to use in anything, including products you sell.' : 'Check the license before any commercial use.'} Keep the author's name and the license with the font. Credit line: <code>${E(f.attribution || `${f.name} by ${f.author}`)}</code></p>
${f.similar?.length ? `<h2>Looks like</h2><p>${[...new Set(f.similar.map((s) => index.fonts.find((x) => x.slug === s)).filter(Boolean).map((x) => x.family || x.name))].map((n) => `<a href="../${slugFam(n)}/">${E(n)}</a>`).join(' · ')}</p>` : ''}
<h2>Use it</h2><p>Every font here is a <a href="https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md">hashfont text file</a>: each glyph is a block of <code>#</code> and <code>.</code>. Open it in <a href="${APP}">hashfont</a> to export TTF, WOFF2, BDF, a sprite sheet or CSS, or run <code>hashfont build ${E(f.file)}</code>.</p>`;
  await mkdir(join(racine, 'f', sl), { recursive: true });
  await writeFile(join(racine, 'f', sl, 'index.html'), page({ titre: `${nom} · free pixel font · hashfont library`, description, chemin: `f/${sl}/`, image: `${SITE}specimens/${sl}.png`, corps,
    jsonld: { '@context': 'https://schema.org', '@type': 'CreativeWork', name: nom, description, author: { '@type': 'Person', name: f.author }, license: f.license, url: `${SITE}f/${sl}/`, image: `${SITE}specimens/${sl}.png`, isAccessibleForFree: true } }));
}
// the home page: every family, grouped by height
const accueil = `<h1>Free pixel fonts</h1>
<p class="meta">${nb(index.count)} fonts in ${familles.length} families, ${nb(index.glyphs)} glyphs, from terminal faces to blackletter, old PCs and fonts that write Japanese, Chinese and Korean. Every one may be used, changed and shared, including in products you sell. <a href="${APP}#library">Browse them in hashfont</a> to filter by look and preview your own text.</p>
${familles.map(([nom, vs]) => { const f = vs[0], sl = slugFam(nom), [w, h] = tailles[sl] || [1600, 600]; return `<a class="fam" href="f/${sl}/"><b>${E(nom)}</b> <span>${E(f.author)} · ${E(f.license)} · ${vs.length > 1 ? vs.length + ' styles' : vs[0].height + ' px'}</span><img class="spec" src="specimens/${sl}.png" alt="${E(nom)}, specimen" width="${Math.round(w / 2)}" height="${Math.round(h / 2)}" loading="lazy"></a>`; }).join('\n')}`;
await writeFile(join(racine, 'index.html'), page({ titre: 'Free pixel fonts · hashfont library', description: `${index.count} free pixel fonts in ${familles.length} families: terminal, game, blackletter, old PC and CJK bitmap fonts. Preview, download and edit them, each with its license.`, chemin: '', image: `${SITE}docs/library.png`, corps: accueil }));
const jour = index.updated;
await writeFile(join(racine, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${SITE}</loc><lastmod>${jour}</lastmod></url>\n${familles.map(([nom]) => `<url><loc>${SITE}f/${slugFam(nom)}/</loc><lastmod>${jour}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await writeFile(join(racine, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`site: home page, ${familles.length} family pages, sitemap.xml, robots.txt`);
