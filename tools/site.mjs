#!/usr/bin/env node
/* The website of the library, for people, search engines and AI assistants: plain HTML, no
 * script, one page per family with its own facts (measured on the pixels), a live sample
 * written in the font itself, direct downloads, the license in plain words; category pages
 * (by writing system and by use); the home page; a sitemap with true dates; a 404 page and
 * llms.txt. Run after build.mjs, specimens.mjs and files.mjs.
 * Usage: node tools/site.mjs */
import { readFile, writeFile, mkdir, rm, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
const racine = resolve(new URL('..', import.meta.url).pathname);
const SITE = 'https://tristanulrich.github.io/hashfont-library/';
const APP = 'https://tristanulrich.github.io/hashfont/app/';
const OUTIL = 'https://tristanulrich.github.io/hashfont/';
const REPO = 'https://github.com/TristanUlrich/hashfont-library';
const DL = REPO + '/releases/download/fonts/';
const index = JSON.parse(await readFile(join(racine, 'index.json'), 'utf8'));
let tailles = {};
try { tailles = JSON.parse(await readFile(join(racine, 'specimens', 'sizes.json'), 'utf8')); } catch {}
const existe = async (p) => { try { return (await stat(join(racine, p))).size; } catch { return 0; } };
const E = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (s) => (/^https:\/\//.test(s || '') ? s : '');
const nb = (n) => Number(n || 0).toLocaleString('en-US');
const ko = (o) => (o >= 1e6 ? (o / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(o / 1e3)) + ' KB');
// the C name Adafruit GFX headers use, as core/moteurs.js writes it
const gfxNom = (f) => { const b = String(f.name || 'Pixel').replace(/[^A-Za-z0-9]/g, '').replace(/^(\d)/, 'F$1') || 'Pixel'; return /\d$/.test(b) ? b : b + f.height; };
const slugFam = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const liste = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
const SPDX = { 'OFL-1.1': 'https://openfontlicense.org/', MIT: 'https://opensource.org/license/mit', 'BSD-2-Clause': 'https://opensource.org/license/bsd-2-clause',
  'BSD-3-Clause': 'https://opensource.org/license/bsd-3-clause', 'CC0-1.0': 'https://creativecommons.org/publicdomain/zero/1.0/', 'CC-BY-4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC-BY-SA-4.0': 'https://creativecommons.org/licenses/by-sa/4.0/', HPND: 'https://spdx.org/licenses/HPND.html', 'GPL-2.0-with-font-exception': 'https://www.gnu.org/licenses/gpl-faq.html#FontException' };

// ---------- families ----------
const parFam = new Map();
for (const f of index.fonts) { const k = f.family || f.name; if (!parFam.has(k)) parFam.set(k, []); parFam.get(k).push(f); }
const familles = [...parFam].sort((a, b) => a[0].localeCompare(b[0])).map(([nom, vs]) => {
  vs.sort((a, b) => a.height - b.height || /Bold/.test(a.variant) - /Bold/.test(b.variant));
  const cov = (x) => (x.coverage || {})['Basic Latin'] || 0;
  const style = (x) => (x.italic ? 2 : 0) + (/Bold/.test(x.variant || '') ? 1 : 0);
  const rep = [...vs].sort((x, y) => cov(y) - cov(x) || style(x) - style(y) || Math.abs(x.height - 14) - Math.abs(y.height - 14))[0];
  const ORDRE_SC = ['Latin', 'Latin Extended', 'Greek', 'Cyrillic', 'Armenian', 'Georgian', 'Hebrew', 'Arabic', 'Devanagari', 'Thai', 'Japanese kana', 'Chinese characters', 'Korean', 'Box drawing', 'Braille'];
  const scripts = [...new Set(vs.flatMap((x) => x.scripts || []))].sort((a, b) => ORDRE_SC.indexOf(a) - ORDRE_SC.indexOf(b));
  const date = vs.map((x) => x.converted || x.added || index.updated).sort().at(-1);
  return { nom, sl: slugFam(nom), vs, rep, scripts, date, h0: vs[0].height, h1: vs.at(-1).height };
});
const parSlug = new Map(index.fonts.map((f) => [f.slug, f]));
const famDe = new Map(familles.flatMap((F) => F.vs.map((v) => [v.slug, F])));

// ---------- categories: each answers a real search and lists families that truly fit ----------
const aEcriture = (sc) => (F) => F.scripts.includes(sc);
const CATS = [
  ['japanese', 'Japanese pixel fonts', 'Free Japanese pixel fonts', 'Pixel fonts that write Japanese: hiragana, katakana and kanji, drawn dot by dot for small screens, games and terminals. Most cover the JIS X 0208 set of about 6,900 characters; the smallest are 8 pixels tall.', aEcriture('Japanese kana')],
  ['chinese', 'Chinese pixel fonts', 'Free Chinese pixel fonts', 'Pixel fonts with Chinese characters, simplified or traditional. The GB fonts follow the GB 2312 set, Abacus 11 the Big5 common characters, and Ark Pixel, Fusion Pixel and Unifont go much further.', aEcriture('Chinese characters')],
  ['korean', 'Korean pixel fonts', 'Free Korean pixel fonts', 'Pixel fonts that write Hangul. Baekmuk draws the 2,350 syllables of KS X 1001 in four styles (Batang, Dotum, Gulim, Headline); Galmuri, Moeum and Unifont cover all 11,172 modern syllables.', aEcriture('Korean')],
  ['arabic', 'Arabic pixel fonts', 'Free Arabic pixel fonts', 'Pixel fonts with Arabic letters. Letters are drawn in their isolated and joined forms (Unicode presentation forms); joining them in a text needs a layout engine that picks the right form.', aEcriture('Arabic')],
  ['hebrew', 'Hebrew pixel fonts', 'Free Hebrew pixel fonts', 'Pixel fonts that write Hebrew, from terminal faces to fonts that cover nearly every script.', aEcriture('Hebrew')],
  ['thai', 'Thai pixel fonts', 'Free Thai pixel fonts', 'Pixel fonts that write Thai. Few bitmap fonts do; these are the free ones that draw the Thai block.', aEcriture('Thai')],
  ['devanagari', 'Devanagari pixel fonts', 'Free Devanagari pixel fonts', 'Pixel fonts with the Devanagari script, used for Hindi, Marathi and Nepali.', aEcriture('Devanagari')],
  ['cyrillic', 'Cyrillic pixel fonts', 'Free Cyrillic pixel fonts', 'Pixel fonts that write Russian, Ukrainian, Bulgarian, Serbian and the other languages written in Cyrillic.', aEcriture('Cyrillic')],
  ['greek', 'Greek pixel fonts', 'Free Greek pixel fonts', 'Pixel fonts with the Greek alphabet, for Greek text and for the letters of mathematics.', aEcriture('Greek')],
  ['monospace', 'Monospace pixel fonts for terminals and code', 'Free monospace pixel fonts for terminals and code', 'Fonts where every character has the same width, made for terminals, text editors and code. Most come as BDF for X11 and console use; here each one also exports to TTF and WOFF2.', (F) => F.vs.some((v) => v.monospace && (v.tags || []).includes('terminal')) && !F.rep.collection],
  ['games', 'Pixel fonts for games', 'Free pixel fonts for games', 'Display and interface fonts for game screens, HUDs and menus: chunky capitals, tiny readable faces and fonts drawn for LED matrices. Every one may be used in a game you sell.', (F) => F.vs.some((v) => (v.tags || []).some((t) => ['game', 'display', 'caps', 'sport'].includes(t)))],
  ['old-pc', 'Old PC fonts (DOS, CGA, EGA, VGA)', 'Free old PC fonts: DOS, CGA, EGA and VGA bitmap fonts', 'The text-mode fonts of IBM PCs and compatible machines, from the CGA to the VGA era, as collected in VileR\'s Ultimate Oldschool PC Font Pack.', (F) => !!F.rep.collection],
  ['tiny', 'Tiny pixel fonts (8 pixels or less)', 'Free tiny pixel fonts, 8 pixels tall or less', 'The smallest readable fonts: 5 to 8 pixels from the top of the tallest letter to the bottom of the lowest. Made for status bars, small LCDs, microcontrollers and game HUDs.', (F) => F.h0 <= 8],
  ['bold', 'Bold pixel fonts', 'Free bold pixel fonts', 'Pixel fonts with thick strokes, measured on their pixels: stems of two pixels or more, or a bold style.', (F) => F.vs.some((v) => v['weight-class'] === 'bold' || /Bold/.test(v.variant || ''))],
  ['proportional', 'Proportional pixel fonts', 'Free proportional pixel fonts', 'Pixel fonts where an i is narrower than an m, for text that reads like print rather than like a terminal.', (F) => F.vs.some((v) => !v.monospace && v.lowercase)],
  ['blackletter', 'Blackletter pixel fonts', 'Free blackletter pixel fonts', 'Gothic letters in pixels.', (F) => F.vs.some((v) => (v.tags || []).includes('blackletter'))],
].map(([slug, court, titre, intro, garde]) => ({ slug, court, titre, intro, fams: familles.filter(garde) })).filter((c) => c.fams.length >= 2);
// the list a family belongs to first: what it is made for (its own script for CJK and Arabic, its use otherwise)
const PRIORITE = ['korean', 'japanese', 'chinese', 'arabic', 'thai', 'devanagari', 'old-pc', 'blackletter', 'monospace', 'games', 'proportional', 'tiny', 'bold', 'hebrew', 'cyrillic', 'greek'];
const catsDe = (F) => CATS.filter((c) => c.fams.includes(F)).sort((a, b) => PRIORITE.indexOf(a.slug) - PRIORITE.indexOf(b.slug));

// ---------- page frame ----------
const CSS = `:root{--fond:#fbfbf9;--encre:#17181c;--gris:#62646c;--trait:#e4e4df;--doux:#f1f1ec}
@media (prefers-color-scheme:dark){:root{--fond:#121316;--encre:#efefe9;--gris:#a3a5ad;--trait:#2a2c32;--doux:#1b1c20}img.spec{filter:invert(1) hue-rotate(180deg);mix-blend-mode:screen}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--fond);color:var(--encre);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:980px;margin:0 auto;padding:22px 16px 80px}a{color:var(--encre);text-underline-offset:3px}a:hover{text-decoration-thickness:2px}
nav.top{display:flex;gap:6px 18px;align-items:center;flex-wrap:wrap;font-size:15px;margin-bottom:26px}nav.top a{text-decoration:none;font-weight:600}nav.top .moi{margin-right:auto;font-weight:700}
nav.fil{font-size:14px;color:var(--gris);margin-bottom:10px}nav.fil a{color:var(--gris)}
h1{font-size:clamp(28px,6vw,40px);line-height:1.12;margin:0 0 10px;letter-spacing:-.02em}h2{font-size:21px;margin:44px 0 12px;letter-spacing:-.01em}h3{font-size:16px;margin:22px 0 6px}
p{margin:0 0 14px;max-width:70ch}p.meta{color:var(--gris)}.lead{font-size:18px}
img.spec{display:block;max-width:100%;height:auto;margin:14px 0;image-rendering:pixelated}
.vif{overflow-wrap:anywhere;margin:10px 0;line-height:1.25;-webkit-font-smoothing:none;font-smooth:never;font-synthesis:none}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.actions a{display:inline-block;padding:10px 16px;border:1px solid var(--trait);border-radius:9px;text-decoration:none;font-weight:600;background:var(--fond)}
.actions a.plein{background:var(--encre);color:var(--fond);border-color:var(--encre)}
.tab{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:15px}td,th{text-align:left;padding:8px 10px;border-bottom:1px solid var(--trait);vertical-align:top;white-space:nowrap}td.l{white-space:normal}th{color:var(--gris);font-weight:500}
.fam{display:block;padding:20px 0;border-bottom:1px solid var(--trait);text-decoration:none}.fam b{font-size:18px}.fam span{color:var(--gris);font-size:14px;display:block}
.cats{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 6px;padding:0;list-style:none}.cats a{display:inline-block;padding:6px 12px;border-radius:99px;background:var(--doux);text-decoration:none;font-size:14px}
.glyphes{font-size:var(--t);line-height:1.3;word-break:break-all;letter-spacing:.15em;background:var(--doux);padding:14px;border-radius:10px}
code,pre{font:14px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace}code{background:var(--doux);padding:1px 6px;border-radius:5px}pre{background:var(--doux);padding:14px;border-radius:10px;overflow-x:auto}
dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:6px 18px;margin:0}dt{color:var(--gris)}dd{margin:0;overflow-wrap:anywhere}
footer{margin-top:60px;padding-top:20px;border-top:1px solid var(--trait);font-size:14px;color:var(--gris)}footer a{color:var(--gris)}`;
const page = ({ titre, description, chemin, image, corps, jsonld = [], head = '' }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(titre)}</title><meta name="description" content="${E(description)}"><link rel="canonical" href="${E(SITE + chemin)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="hashfont library"><meta property="og:title" content="${E(titre)}"><meta property="og:description" content="${E(description)}">
<meta property="og:url" content="${E(SITE + chemin)}">${image ? `<meta property="og:image" content="${E(image)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="referrer" content="strict-origin-when-cross-origin"><meta name="color-scheme" content="light dark"><link rel="alternate" type="application/json" href="${SITE}index.json" title="Library index">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...j }).replace(/</g, '\\u003c')}</script>`).join('\n')}
<style>${CSS}</style>${head}</head><body><main>
<nav class="top" aria-label="Site"><a class="moi" href="${SITE}">hashfont library</a><a href="${SITE}#by-writing-system">Writing systems</a><a href="${SITE}#by-use">Uses</a><a href="${APP}#library">Browse in the editor</a><a href="${REPO}">GitHub</a></nav>
${corps}
<footer><p>${nb(index.count)} free pixel fonts in ${familles.length} families, each kept with its original license and a link to its source. Every font is a <a href="https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md">hashfont text file</a> that you can open and change in <a href="${OUTIL}">hashfont</a>, the pixel font editor. <a href="${REPO}/blob/main/CONTRIBUTING.md">Add your font</a> · <a href="${SITE}index.json">index.json</a> · <a href="${SITE}llms.txt">llms.txt</a> · <a href="https://tristanulrich.github.io/hashfont/legal.html">Legal notice and privacy</a></p></footer>
</main></body></html>`;
const fil = (etapes) => ({ '@type': 'BreadcrumbList', itemListElement: etapes.map(([nom, u], i) => ({ '@type': 'ListItem', position: i + 1, name: nom, item: SITE + u })) });
const filHtml = (etapes) => `<nav class="fil" aria-label="Breadcrumb">${etapes.map(([nom, u], i) => (i < etapes.length - 1 ? `<a href="${SITE + u}">${E(nom)}</a> › ` : E(nom))).join('')}</nav>`;
const carte = (F, rel) => { const [w, h] = tailles[F.sl] || [1600, 600]; const v = F.vs;
  return `<a class="fam" href="${rel}f/${F.sl}/"><b>${E(F.nom)}</b><span>${E(F.rep.author)} · ${E(F.rep.license)} · ${v.length > 1 ? `${v.length} styles, ${F.h0 === F.h1 ? F.h0 : F.h0 + ' to ' + F.h1} px` : F.h0 + ' px'} · ${nb(Math.max(...v.map((x) => x.glyphs)))} glyphs</span><img class="spec" src="${rel}specimens/${F.sl}.png" alt="${E(F.nom)} pixel font specimen" width="${Math.round(w / 2)}" height="${Math.round(h / 2)}" loading="lazy" decoding="async"></a>`; };

// ---------- the words of a family page, all from measures ----------
function presentation(F) {
  const f = F.rep, v = F.vs, n = v.length;
  const mono = v.every((x) => x.monospace) ? 'monospace' : v.every((x) => !x.monospace) ? 'proportional' : 'monospace and proportional';
  const non = F.scripts.filter((s) => !['Latin', 'Latin Extended', 'Box drawing', 'Braille'].includes(s));
  const tailles2 = [...new Set(v.map((x) => x.height))];
  const phrases = [];
  phrases.push(`${F.nom} is a free ${mono} pixel font by ${f.author}${n > 1 ? `, in ${n} styles` : ''}, ${tailles2.length > 1 ? `from ${F.h0} to ${F.h1} pixels tall` : `${F.h0} pixels tall`}${f.based_on ? `, based on ${f.based_on.name} by ${f.based_on.author}` : ''}.`);
  const g = Math.max(...v.map((x) => x.glyphs));
  phrases.push(non.length ? `Besides Latin, it writes ${liste(non)}, with ${nb(g)} glyphs in its largest style.` : `It draws ${nb(g)} glyphs${(f.coverage || {})['Latin-1 Supplement'] >= 90 || (f.coverage || {}).French >= 95 ? ', enough for French, German, Spanish and Portuguese' : ''}.`);
  const tr = f.stroke ? `${f.stroke} pixel${f.stroke > 1 ? 's' : ''}` : '';
  if (tr) phrases.push(`Measured on its pixels, ${f.variant && n > 1 ? `the ${f.variant} style has` : 'it has'} stems ${tr} thick, a ${f['weight-class'] || 'regular'} weight and a ${f['width-class'] || 'normal'} width${f.italic ? ', and it leans like an italic' : ''}.`);
  phrases.push(`It is released under the ${/license$/i.test(f.license) ? f.license : f.license + ' license'}${f.commercial ? ' and may be used in anything, including products you sell' : ''}; keep the author's name and the license with the font.`);
  if (f.collection) phrases.push(`It comes from ${f.collection}, by VileR, which recreates the text-mode fonts of old PCs from their ROMs.`);
  return phrases.join(' ');
}
const TEXTES = { 'Japanese kana': 'いろはにほへと ちりぬるを', 'Chinese characters': '我能吞下玻璃而不伤身体', Korean: '다람쥐 헌 쳇바퀴에 타고파', Cyrillic: 'Съешь же ещё этих мягких булок',
  Greek: 'Ξεσκεπάζω την ψυχοφθόρα βδελυγμία', Hebrew: 'דג סקרן שט בים מאוכזב', Arabic: 'نص حكيم له سر قاطع', Thai: 'เป็นมนุษย์สุดประเสริฐ', Devanagari: 'ऋषियों को सताने वाले', Georgian: 'გამარჯობა მსოფლიო', Armenian: 'Բարեւ աշխարհ' };

// ---------- one page per family ----------
await rm(join(racine, 'f'), { recursive: true, force: true });
await rm(join(racine, 'c'), { recursive: true, force: true });
let pagesOk = 0;
for (const F of familles) {
  const { nom, sl, vs, rep: f } = F, [w, h] = tailles[sl] || [1600, 600];
  const woff = await existe(`files/${f.slug}/${f.slug}.woff2`), zipT = await existe(`dist/zips/${sl}.zip`);
  const vif = woff && woff < 900e3;
  const echelle = Math.max(1, Math.round(32 / f.height));
  const desc = `${nom}: free pixel font by ${f.author} (${f.license}), ${vs.length > 1 ? vs.length + ' styles, ' : ''}${F.h0 === F.h1 ? F.h0 : F.h0 + ' to ' + F.h1} px, ${nb(Math.max(...vs.map((x) => x.glyphs)))} glyphs, writes ${liste(F.scripts.filter((s) => s !== 'Box drawing' && s !== 'Braille').slice(0, 5))}. Download TTF, WOFF2, BDF.`;
  const lignes = [];
  for (const x of vs) {
    const tt = await existe(`dist/${x.slug}/${x.slug}.ttf`), wo = await existe(`files/${x.slug}/${x.slug}.woff2`);
    lignes.push(`<tr><td><a href="${APP}#font/${E(x.slug)}">${E(x.variant || x.name)}</a></td><td>${x.height} px</td><td>${nb(x.glyphs)}</td><td class="l">${E(x['weight-class'] || '')}, ${E(x['width-class'] || '')}${x.monospace ? ', monospace' : ''}${x.italic ? ', italic' : ''}</td><td>${[tt ? `<a href="${DL}${x.slug}.ttf">TTF</a> ${ko(tt)}` : '', wo ? `<a href="../../files/${x.slug}/${x.slug}.woff2" download>WOFF2</a> ${ko(wo)}` : '', `<a href="../../${E(x.file)}">.txt</a>`].filter(Boolean).join(' · ')}</td></tr>`);
  }
  const non = F.scripts.filter((s) => TEXTES[s]);
  const sample = vs.find((x) => x.sample)?.sample;
  // only text the font draws: a font without Latin letters shows its own script, never a fallback font
  const latinOk = ((f.coverage || {})['Basic Latin'] || 0) >= 90;
  const essais = [latinOk ? (f.lowercase ? 'Sphinx of black quartz, judge my vow.' : 'SPHINX OF BLACK QUARTZ, JUDGE MY VOW.') : '', ...(sample ? [TEXTES[sample]] : non.slice(0, 2).map((s) => TEXTES[s]))].filter(Boolean);
  const cv = Object.entries(f.coverage || {}).filter(([, p]) => p > 0);
  const proches = [...new Set((f.similar || []).map((s) => famDe.get(s)).filter((x) => x && x !== F))].slice(0, 6);
  const cats = catsDe(F);
  const latin = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!?&@#%+-=/()[]{}<>.,;:\'"'].join('');
  const corps = `${filHtml([['Library', ''], ...(cats[0] ? [[cats[0].court, `c/${cats[0].slug}/`]] : []), [nom, `f/${sl}/`]])}
<h1>${E(nom)}</h1>
<p class="lead">${E(presentation(F))}</p>
<img class="spec" src="../../specimens/${sl}.png" alt="${E(nom)} pixel font specimen: its name, a pangram and its digits drawn in the font" width="${Math.round(w / 2)}" height="${Math.round(h / 2)}">
<div class="actions"><a class="plein" href="${APP}#font/${E(f.slug)}">Try it with your own text</a>${zipT ? `<a href="${DL}${sl}.zip">${vs.length > 1 ? `Download all ${vs.length} styles` : 'Download'} (.zip, ${ko(zipT)})</a>` : ''}<a href="${APP}#font/${E(f.slug)}">Open in the editor</a>${url(f.source) ? `<a href="${E(f.source)}" rel="nofollow noopener ugc">Original release</a>` : ''}</div>
${vif ? `<h2>Live sample</h2><p class="meta">Real text in ${E(f.name)}, at ${echelle}× its size so every pixel stays square. Select it, copy it.</p>${essais.map((t) => `<p class="vif" lang="${/[ぁ-ゟ]/.test(t) ? 'ja' : /[가-힣]/.test(t) ? 'ko' : /[一-鿿]/.test(t) ? 'zh' : /[؀-ۿ]/.test(t) ? 'ar' : /[֐-׿]/.test(t) ? 'he' : 'en'}"${/[؀-ۿ֐-׿]/.test(t) ? ' dir="rtl"' : ''} style="font-family:'${E(f.slug)}',monospace;font-size:${f.height * echelle}px">${E(t)}</p>`).join('')}
${latinOk ? `<p class="glyphes vif" style="font-family:'${E(f.slug)}',monospace;--t:${f.height * Math.max(1, echelle - (echelle > 2 ? 1 : 0))}px">${E(latin)}</p>` : ''}` : ''}
<h2>Styles and downloads</h2>
<div class="tab"><table><tr><th>Style</th><th>Height</th><th>Glyphs</th><th>Look</th><th>Files</th></tr>
${lignes.join('\n')}
</table></div>
<p class="meta">TTF works in every program; WOFF2 is the compressed file for websites; the .txt is the source, a block of <code>#</code> and <code>.</code> per glyph. The .zip holds every style as TTF, WOFF2 and BDF (for X11, terminals, game engines and microcontroller libraries), the sources and the license.</p>
<h2>Writing systems and languages</h2>
<p>${E(liste(F.scripts))}.</p>
${cv.length ? `<div class="tab"><table><tr><th>Character set</th><th>Covered</th></tr>${cv.map(([k, p]) => `<tr><td>${E(k)}</td><td>${+p}%</td></tr>`).join('')}</table></div>` : ''}
<h2>Use it in a game, on a screen or on the web</h2>
<p>The .zip has ${E(f.name)} ready for each of these. Pixel fonts stay sharp at whole multiples of their height: ${f.height}, ${f.height * 2} or ${f.height * 3} pixels.</p>
<h3>Godot, LÖVE, libGDX, MonoGame (BMFont)</h3>
<pre># Godot 4: copy bmfont/${E(f.slug)}.fnt and its PNG into the project, set
# Project Settings > Rendering > Textures > Default Texture Filter to Nearest,
# then pick the .fnt as the Label's font, at size ${f.height}.
# LÖVE:
love.graphics.setDefaultFilter("nearest", "nearest")
local font = love.graphics.newFont("${E(f.slug)}.fnt")</pre>
<h3>Phaser</h3>
<pre>this.load.bitmapFont('${E(f.slug)}', '${E(f.slug)}_0.png', '${E(f.slug)}.xml');
this.add.bitmapText(8, 8, '${E(f.slug)}', 'Hello', ${f.height});</pre>
<h3>Arduino and ESP32 screens (Adafruit GFX)</h3>
<pre>#include "${E(f.slug)}.h"   // from arduino/ in the .zip
display.setFont(&amp;${E(gfxNom(f))});
display.setCursor(0, ${f.ascent ?? f.height});
display.print("Hello");</pre>
<p class="meta">U8g2 and ESPHome read the BDF file in bdf/. LVGL converts the TTF with <code>npx lv_font_conv --font ${E(f.slug)}.ttf --size ${f.height} --bpp 1 --format lvgl</code>.</p>
<h3>Web</h3>
<pre>@font-face {
  font-family: "${E(nom)}";
  src: url("${E(f.slug)}.woff2") format("woff2");
  font-display: swap;
}
.pixel {
  font-family: "${E(nom)}", monospace;
  font-size: ${f.height * 2}px;
  -webkit-font-smoothing: none;
}</pre>
<h2>License</h2>
<dl><dt>License</dt><dd>${SPDX[f.license] ? `<a href="${SPDX[f.license]}" rel="license">${E(f.license)}</a>` : E(f.license)}, <a href="../../${E(f.license_file)}">full text</a></dd>
<dt>Commercial use</dt><dd>${f.commercial ? 'Yes, in work you sell; check the license before selling the font itself' : 'Check the license first'}</dd>
<dt>Credit line</dt><dd><code>${E(f.attribution || `${f.name} by ${f.author}`)}</code></dd>
<dt>Author</dt><dd>${E(f.author)}</dd>
${f.based_on ? `<dt>Based on</dt><dd>${url(f.based_on.source) ? `<a href="${E(f.based_on.source)}" rel="nofollow noopener ugc">${E(f.based_on.name)}</a>` : E(f.based_on.name)} by ${E(f.based_on.author)}, renamed as its license asks</dd>` : ''}
<dt>Source</dt><dd>${url(f.source) ? `<a href="${E(f.source)}" rel="nofollow noopener ugc">${E(f.source.replace(/^https:\/\//, ''))}</a>` : 'see the license file'}, converted from ${E(f.original_format || 'the original')} on ${E(f.converted || f.added || '')}</dd></dl>
${proches.length ? `<h2>Fonts that look like ${E(nom)}</h2><p class="meta">Found by comparing the shapes of their letters, pixel by pixel.</p>${proches.map((P) => carte(P, '../../')).join('\n')}` : ''}
${cats.length ? `<h2>In these lists</h2><ul class="cats">${cats.map((c) => `<li><a href="../../c/${c.slug}/">${E(c.court)}</a></li>`).join('')}</ul>` : ''}`;
  const head = vif ? `<link rel="preload" href="../../files/${f.slug}/${f.slug}.woff2" as="font" type="font/woff2" crossorigin><style>@font-face{font-family:'${f.slug.replace(/'/g, '')}';src:url("../../files/${f.slug}/${f.slug}.woff2") format("woff2");font-display:swap}</style>` : '';
  const oeuvre = { '@type': 'CreativeWork', '@id': `${SITE}f/${sl}/#font`, name: nom, alternateName: vs.map((x) => x.name).filter((x) => x !== nom).slice(0, 20), description: presentation(F),
    genre: 'Pixel font', keywords: ['pixel font', 'bitmap font', ...F.scripts.filter((s) => s !== 'Latin').map((s) => s + ' pixel font'), ...(f.monospace ? ['monospace font'] : [])].join(', '),
    author: { '@type': /Project|Laboratory|Labs|Institute|Software|University|Consortium|contributors|Fontworks/i.test(f.author) ? 'Organization' : 'Person', name: f.author },
    license: SPDX[f.license] || SITE + f.license_file, isAccessibleForFree: true, dateModified: F.date, url: `${SITE}f/${sl}/`, image: `${SITE}specimens/${sl}.png`,
    inLanguage: 'en', ...(url(f.source) ? { isBasedOn: f.based_on && url(f.based_on.source) ? f.based_on.source : f.source } : {}),
    encoding: vs.filter((x) => x).slice(0, 12).map((x) => ({ '@type': 'MediaObject', name: x.name, contentUrl: `${DL}${x.slug}.ttf`, encodingFormat: 'font/ttf' })),
    isPartOf: { '@id': `${SITE}#library` } };
  await mkdir(join(racine, 'f', sl), { recursive: true });
  await writeFile(join(racine, 'f', sl, 'index.html'), page({ titre: `${nom} · free pixel font${F.scripts.includes('Korean') ? ' (Korean)' : F.scripts.includes('Japanese kana') ? ' (Japanese)' : F.scripts.includes('Chinese characters') ? ' (Chinese)' : ''} · hashfont library`,
    description: desc, chemin: `f/${sl}/`, image: `${SITE}specimens/${sl}.png`, corps, head, jsonld: [oeuvre, fil([['Library', ''], ...(cats[0] ? [[cats[0].court, `c/${cats[0].slug}/`]] : []), [nom, `f/${sl}/`]])] }));
  pagesOk++;
}

// ---------- category pages ----------
for (const c of CATS) {
  const nf = c.fams.reduce((s, F) => s + F.vs.length, 0);
  const corps = `${filHtml([['Library', ''], [c.court, `c/${c.slug}/`]])}
<h1>${E(c.titre)}</h1>
<p class="lead">${E(c.intro)}</p>
<p class="meta">${c.fams.length} families, ${nb(nf)} fonts. Each one may be downloaded, changed and shared, and keeps its license and its author's name.</p>
<div class="tab"><table><tr><th>Family</th><th>Heights</th><th>Glyphs</th><th>License</th></tr>${c.fams.map((F) => `<tr><td><a href="../../f/${F.sl}/">${E(F.nom)}</a></td><td>${F.h0 === F.h1 ? F.h0 : F.h0 + '–' + F.h1} px</td><td>${nb(Math.max(...F.vs.map((x) => x.glyphs)))}</td><td>${E(F.rep.license)}</td></tr>`).join('')}</table></div>
${c.fams.map((F) => carte(F, '../../')).join('\n')}
<h2>Other lists</h2><ul class="cats">${CATS.filter((x) => x !== c).map((x) => `<li><a href="../${x.slug}/">${E(x.court)}</a></li>`).join('')}</ul>`;
  await mkdir(join(racine, 'c', c.slug), { recursive: true });
  await writeFile(join(racine, 'c', c.slug, 'index.html'), page({ titre: `${c.titre} · hashfont library`, description: `${c.titre}: ${c.fams.length} families, ${nf} fonts, free for commercial use. ${c.intro}`.slice(0, 300),
    chemin: `c/${c.slug}/`, image: `${SITE}specimens/${c.fams[0].sl}.png`, corps,
    jsonld: [{ '@type': 'CollectionPage', name: c.titre, url: `${SITE}c/${c.slug}/`, isPartOf: { '@id': `${SITE}#library` }, mainEntity: { '@type': 'ItemList', numberOfItems: c.fams.length, itemListElement: c.fams.map((F, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}f/${F.sl}/`, name: F.nom })) } },
      fil([['Library', ''], [c.court, `c/${c.slug}/`]])] }));
}

// ---------- home page ----------
const ecritures = CATS.filter((c) => ['japanese', 'chinese', 'korean', 'arabic', 'hebrew', 'thai', 'devanagari', 'cyrillic', 'greek'].includes(c.slug));
const usages = CATS.filter((c) => !ecritures.includes(c));
const licences = Object.entries(index.fonts.reduce((m, f) => ((m[f.license] = (m[f.license] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
const accueil = `<h1>Free pixel fonts</h1>
<p class="lead">${nb(index.count)} free pixel fonts in ${familles.length} families, ${nb(index.glyphs)} glyphs in all, from 5 to 64 pixels tall: terminal faces, game and display fonts, blackletter, the fonts of old PCs, and fonts that write Japanese, Chinese, Korean, Arabic, Thai and dozens of other scripts. Every one may be used in products you sell, and each keeps its author's name and its original license.</p>
<div class="actions"><a class="plein" href="${APP}#library">Preview them all with your own text</a><a href="${REPO}">GitHub</a><a href="${SITE}index.json">index.json</a></div>
<h2 id="by-writing-system">By writing system</h2><ul class="cats">${ecritures.map((c) => `<li><a href="c/${c.slug}/">${E(c.court)} (${c.fams.length})</a></li>`).join('')}</ul>
<h2 id="by-use">By use</h2><ul class="cats">${usages.map((c) => `<li><a href="c/${c.slug}/">${E(c.court)} (${c.fams.length})</a></li>`).join('')}</ul>
<h2>How the library is made</h2>
<p>Every license was read at the source before a font came in. Fonts whose license reserves their name were renamed, as the license asks, and say what they are based on. Old X11 fonts numbered in Japanese, Chinese and Korean encodings were renumbered in Unicode. Each font is a plain text file where every glyph is a block of <code>#</code> and <code>.</code>; the weight, width, stroke and look-alikes on every page are measured on those pixels, not guessed from names. The fonts are checked automatically on every change.</p>
<div class="tab"><table><tr><th>License</th><th>Fonts</th></tr>${licences.map(([l, n]) => `<tr><td>${SPDX[l] ? `<a href="${SPDX[l]}">${E(l)}</a>` : E(l)}</td><td>${n}</td></tr>`).join('')}</table></div>
<h2>All ${familles.length} families</h2>
${familles.map((F) => carte(F, '')).join('\n')}`;
await writeFile(join(racine, 'index.html'), page({ titre: 'Free pixel fonts: 488 bitmap fonts for games, terminals and every script · hashfont library'.replace('488', index.count),
  description: `${index.count} free pixel fonts in ${familles.length} families: terminal, game, old PC (DOS, VGA), blackletter, Japanese, Chinese, Korean and Arabic bitmap fonts. Download TTF, WOFF2, BDF, each with its license.`,
  chemin: '', image: `${SITE}docs/library.png`, corps: accueil,
  jsonld: [{ '@type': 'Dataset', '@id': `${SITE}#library`, name: 'hashfont library: free pixel fonts', description: `${index.count} free pixel fonts in ${familles.length} families with their licenses, measured metrics and look-alikes.`,
    url: SITE, sameAs: REPO, creator: { '@type': 'Person', name: 'Tristan Ulrich', url: 'https://github.com/TristanUlrich' }, license: 'https://opensource.org/license/mit',
    keywords: ['pixel font', 'bitmap font', 'free font', 'BDF', 'TTF', 'WOFF2', 'monospace', 'CJK'], dateModified: index.updated, isAccessibleForFree: true,
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE}index.json` }], variableMeasured: ['height', 'glyphs', 'stroke', 'weight', 'width', 'scripts', 'license'] },
    { '@type': 'WebSite', name: 'hashfont library', url: SITE }] }));

// ---------- 404, sitemap, robots, llms.txt ----------
await writeFile(join(racine, '404.html'), page({ titre: 'Not found · hashfont library', description: 'This page does not exist.', chemin: '404.html', corps: `<h1>No font here</h1><p class="lead">This address does not lead to a page. The family may have a new name, or the link may be cut.</p><div class="actions"><a class="plein" href="${SITE}">All ${familles.length} families</a><a href="${APP}#library">Search the library</a></div>` }).replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="robots" content="noindex">'));
const derniere = familles.map((F) => F.date).sort().at(-1);
const u = (loc, d) => `<url><loc>${loc}</loc><lastmod>${d}</lastmod></url>`;
await writeFile(join(racine, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[u(SITE, derniere), ...CATS.map((c) => u(`${SITE}c/${c.slug}/`, c.fams.map((F) => F.date).sort().at(-1))), ...familles.map((F) => u(`${SITE}f/${F.sl}/`, F.date))].join('\n')}\n</urlset>\n`);
await writeFile(join(racine, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
await writeFile(join(racine, 'llms.txt'), `# hashfont library

> ${index.count} free pixel (bitmap) fonts in ${familles.length} families, each with its original license, author and source, measured metrics and downloads (TTF, WOFF2, BDF and the hashfont text source). Every font may be used in commercial products. Part of hashfont, an open source pixel font editor: ${OUTIL}

Each font is a plain text file where every glyph is a block of \`#\` (pixel on) and \`.\` (pixel off). The machine-readable index of every font (name, author, license, height, glyph count, scripts, coverage, weight, width, look-alikes, file paths) is ${SITE}index.json.

## Lists
${CATS.map((c) => `- [${c.titre}](${SITE}c/${c.slug}/): ${c.fams.length} families`).join('\n')}

## Families
${familles.map((F) => `- [${F.nom}](${SITE}f/${F.sl}/): ${F.rep.author}, ${F.rep.license}, ${F.h0 === F.h1 ? F.h0 : F.h0 + ' to ' + F.h1} px, ${liste(F.scripts.filter((s) => !['Box drawing', 'Braille'].includes(s)).slice(0, 6))}`).join('\n')}

## Optional
- [Source repository](${REPO}): fonts, licenses, tools, contribution guide
- [The hashfont format](https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md)
- [The editor](${APP}): preview every font with your own text, change one, export it
`);
console.log(`site: home, ${pagesOk} family pages, ${CATS.length} lists (${CATS.map((c) => c.slug + ' ' + c.fams.length).join(', ')}), 404, sitemap.xml, llms.txt`);
