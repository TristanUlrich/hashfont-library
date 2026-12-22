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

// the hashfont editor's folder, as for build.mjs: node tools/site.mjs <path to hashfont>
const { pathToFileURL } = await import('node:url');
const OUTIL_DIR = resolve(process.argv[2] || '..');
const { lire, poser } = await import(pathToFileURL(join(OUTIL_DIR, 'core/format.js')).href);
const { COLLECTIONS } = await import(pathToFileURL(join(OUTIL_DIR, 'core/collections.js')).href);
const mesures = {};
// the characters of every font, for the library's "has every character of my text" filter:
// code points as ranges in base 36, each distinct set written once (the old PC fonts share theirs)
{
  const parFont = {};
  const PHRASE = 'The quick brown fox jumps over the lazy dog 1234567890';
  for (const f of index.fonts) {
    let texte; try { texte = await readFile(join(racine, f.file), 'utf8'); } catch { continue; }
    const p = lire(texte);
    const cps = [...p.glyphes.keys(), ...p.composes.keys()].filter((n) => [...n].length === 1).map((n) => n.codePointAt(0)).sort((a, b) => a - b);
    const r = []; for (const c of cps) { const l = r.at(-1); if (l && c === l[1] + 1) l[1] = c; else if (!l || c > l[1]) r.push([c, c]); }
    // for the collections by use: how many characters of ordinary text fit on a 128-pixel line
    // (an OLED of 128x64), and whether the ten digits all have the same width (scores, clocks)
    const larg = poser(p, PHRASE).largeur + (p.meta.spacing ?? 1);
    const ch = [...'0123456789'].map((c) => p.glyphes.has(c) ? poser(p, c).largeur : -1);
    mesures[f.slug] = [Math.floor(128 * [...PHRASE].length / larg), ch.every((w) => w > 0 && w === ch[0]) ? 1 : 0];
    parFont[f.slug] = r.map(([a, b]) => (a === b ? a.toString(36) : a.toString(36) + '-' + (b - a).toString(36))).join(',');
  }
  const sets = [...new Set(Object.values(parFont))], ix = new Map(sets.map((x, i) => [x, i]));
  await writeFile(join(racine, 'files', 'mesures.json'), JSON.stringify(mesures) + '\n');
  await writeFile(join(racine, 'files', 'chars.json'), JSON.stringify({ sets, fonts: Object.fromEntries(Object.entries(parFont).map(([k, v]) => [k, ix.get(v)])) }) + '\n');
}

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
  ['monospace', 'Monospace pixel fonts', 'Free monospace pixel fonts', 'Fonts where every character has the same width, made for terminals, text editors and code. Most come as BDF for X11 and console use; here each one also exports to TTF and WOFF2.', (F) => F.vs.some((v) => v.monospace && (v.tags || []).includes('terminal')) && !F.rep.collection],
  ['games', 'Pixel fonts for games', 'Free pixel fonts for games', 'Display and interface fonts for game screens, HUDs and menus: chunky capitals, tiny readable faces and fonts drawn for LED matrices. Every one may be used in a game you sell.', (F) => F.vs.some((v) => (v.tags || []).some((t) => ['game', 'display', 'caps', 'sport'].includes(t)))],
  ['old-pc', 'Old PC fonts (DOS, CGA, EGA, VGA)', 'Free old PC fonts: DOS, CGA, EGA and VGA bitmap fonts', 'The text-mode fonts of IBM PCs and compatible machines, from the CGA to the VGA era, as collected in VileR\'s Ultimate Oldschool PC Font Pack.', (F) => !!F.rep.collection],
  ['tiny', 'Small pixel fonts (8 pixels or less)', 'Free small pixel fonts, 8 pixels tall or less', 'The smallest readable fonts: 5 to 8 pixels from the top of the tallest letter to the bottom of the lowest. Made for status bars, small LCDs, microcontrollers and game HUDs.', (F) => F.h0 <= 8],
  ['bold', 'Bold pixel fonts', 'Free bold pixel fonts', 'Pixel fonts with thick strokes, measured on their pixels: stems of two pixels or more, or a bold style.', (F) => F.vs.some((v) => v['weight-class'] === 'bold' || /Bold/.test(v.variant || ''))],
  ['proportional', 'Proportional pixel fonts', 'Free proportional pixel fonts', 'Pixel fonts where an i is narrower than an m, for text that reads like print rather than like a terminal.', (F) => F.vs.some((v) => !v.monospace && v.lowercase)],
  ['blackletter', 'Blackletter pixel fonts', 'Free blackletter pixel fonts', 'Gothic letters in pixels.', (F) => F.vs.some((v) => (v.tags || []).includes('blackletter'))],
  // the collections by use, with the same rules as the editor's "Made for" filter (core/collections.js)
  ...COLLECTIONS.map((C) => [C.page, `Pixel fonts for ${C.pour}${C.precise ? ` (${C.precise})` : ''}`, `Free pixel fonts for ${C.pour}${C.precise ? `, ${C.precise}` : ''}`, C.regle, (F) => F.vs.some((v) => C.garde(v, mesures[v.slug]))]),
].map(([slug, court, titre, intro, garde]) => ({ slug, court, titre, intro, fams: familles.filter(garde) })).filter((c) => c.fams.length >= 2);
// the list a family belongs to first: what it is made for (its own script for CJK and Arabic, its use otherwise)
const PRIORITE = ['korean', 'japanese', 'chinese', 'arabic', 'thai', 'devanagari', 'old-pc', 'blackletter', 'monospace', 'games', 'proportional', 'tiny', 'bold', 'hebrew', 'cyrillic', 'greek'];
const catsDe = (F) => CATS.filter((c) => c.fams.includes(F)).sort((a, b) => PRIORITE.indexOf(a.slug) - PRIORITE.indexOf(b.slug));

// ---------- page frame ----------
const POL = '/hashfont/app/polices/';
const CSS = `@view-transition{navigation:auto}@property --hf-y{syntax:'<length>';inherits:false;initial-value:0px}@keyframes hf-vague{from{--hf-y:-192px}to{--hf-y:calc(100vh + 24px)}}@keyframes hf-recule{to{opacity:.6;transform:translateY(-10px)}}::view-transition-new(root){-webkit-mask-image:linear-gradient(#000,#000),url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='384' height='192'><rect x='0' y='0' width='24' height='24'/><rect x='24' y='0' width='24' height='24'/><rect x='48' y='0' width='24' height='24'/><rect x='72' y='0' width='24' height='24'/><rect x='96' y='0' width='24' height='24'/><rect x='120' y='0' width='24' height='24'/><rect x='144' y='0' width='24' height='24'/><rect x='192' y='0' width='24' height='24'/><rect x='216' y='0' width='24' height='24'/><rect x='240' y='0' width='24' height='24'/><rect x='264' y='0' width='24' height='24'/><rect x='288' y='0' width='24' height='24'/><rect x='312' y='0' width='24' height='24'/><rect x='336' y='0' width='24' height='24'/><rect x='360' y='0' width='24' height='24'/><rect x='0' y='24' width='24' height='24'/><rect x='48' y='24' width='24' height='24'/><rect x='72' y='24' width='24' height='24'/><rect x='120' y='24' width='24' height='24'/><rect x='144' y='24' width='24' height='24'/><rect x='168' y='24' width='24' height='24'/><rect x='192' y='24' width='24' height='24'/><rect x='216' y='24' width='24' height='24'/><rect x='264' y='24' width='24' height='24'/><rect x='288' y='24' width='24' height='24'/><rect x='312' y='24' width='24' height='24'/><rect x='24' y='48' width='24' height='24'/><rect x='48' y='48' width='24' height='24'/><rect x='72' y='48' width='24' height='24'/><rect x='96' y='48' width='24' height='24'/><rect x='120' y='48' width='24' height='24'/><rect x='144' y='48' width='24' height='24'/><rect x='192' y='48' width='24' height='24'/><rect x='240' y='48' width='24' height='24'/><rect x='264' y='48' width='24' height='24'/><rect x='288' y='48' width='24' height='24'/><rect x='312' y='48' width='24' height='24'/><rect x='0' y='72' width='24' height='24'/><rect x='24' y='72' width='24' height='24'/><rect x='120' y='72' width='24' height='24'/><rect x='144' y='72' width='24' height='24'/><rect x='192' y='72' width='24' height='24'/><rect x='240' y='72' width='24' height='24'/><rect x='264' y='72' width='24' height='24'/><rect x='288' y='72' width='24' height='24'/><rect x='312' y='72' width='24' height='24'/><rect x='72' y='96' width='24' height='24'/><rect x='120' y='96' width='24' height='24'/><rect x='144' y='96' width='24' height='24'/><rect x='168' y='96' width='24' height='24'/><rect x='192' y='96' width='24' height='24'/><rect x='216' y='96' width='24' height='24'/><rect x='24' y='120' width='24' height='24'/><rect x='72' y='120' width='24' height='24'/><rect x='144' y='120' width='24' height='24'/><rect x='120' y='144' width='24' height='24'/><rect x='168' y='144' width='24' height='24'/><rect x='288' y='144' width='24' height='24'/><rect x='24' y='168' width='24' height='24'/></svg>");mask-image:linear-gradient(#000,#000),url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='384' height='192'><rect x='0' y='0' width='24' height='24'/><rect x='24' y='0' width='24' height='24'/><rect x='48' y='0' width='24' height='24'/><rect x='72' y='0' width='24' height='24'/><rect x='96' y='0' width='24' height='24'/><rect x='120' y='0' width='24' height='24'/><rect x='144' y='0' width='24' height='24'/><rect x='192' y='0' width='24' height='24'/><rect x='216' y='0' width='24' height='24'/><rect x='240' y='0' width='24' height='24'/><rect x='264' y='0' width='24' height='24'/><rect x='288' y='0' width='24' height='24'/><rect x='312' y='0' width='24' height='24'/><rect x='336' y='0' width='24' height='24'/><rect x='360' y='0' width='24' height='24'/><rect x='0' y='24' width='24' height='24'/><rect x='48' y='24' width='24' height='24'/><rect x='72' y='24' width='24' height='24'/><rect x='120' y='24' width='24' height='24'/><rect x='144' y='24' width='24' height='24'/><rect x='168' y='24' width='24' height='24'/><rect x='192' y='24' width='24' height='24'/><rect x='216' y='24' width='24' height='24'/><rect x='264' y='24' width='24' height='24'/><rect x='288' y='24' width='24' height='24'/><rect x='312' y='24' width='24' height='24'/><rect x='24' y='48' width='24' height='24'/><rect x='48' y='48' width='24' height='24'/><rect x='72' y='48' width='24' height='24'/><rect x='96' y='48' width='24' height='24'/><rect x='120' y='48' width='24' height='24'/><rect x='144' y='48' width='24' height='24'/><rect x='192' y='48' width='24' height='24'/><rect x='240' y='48' width='24' height='24'/><rect x='264' y='48' width='24' height='24'/><rect x='288' y='48' width='24' height='24'/><rect x='312' y='48' width='24' height='24'/><rect x='0' y='72' width='24' height='24'/><rect x='24' y='72' width='24' height='24'/><rect x='120' y='72' width='24' height='24'/><rect x='144' y='72' width='24' height='24'/><rect x='192' y='72' width='24' height='24'/><rect x='240' y='72' width='24' height='24'/><rect x='264' y='72' width='24' height='24'/><rect x='288' y='72' width='24' height='24'/><rect x='312' y='72' width='24' height='24'/><rect x='72' y='96' width='24' height='24'/><rect x='120' y='96' width='24' height='24'/><rect x='144' y='96' width='24' height='24'/><rect x='168' y='96' width='24' height='24'/><rect x='192' y='96' width='24' height='24'/><rect x='216' y='96' width='24' height='24'/><rect x='24' y='120' width='24' height='24'/><rect x='72' y='120' width='24' height='24'/><rect x='144' y='120' width='24' height='24'/><rect x='120' y='144' width='24' height='24'/><rect x='168' y='144' width='24' height='24'/><rect x='288' y='144' width='24' height='24'/><rect x='24' y='168' width='24' height='24'/></svg>");-webkit-mask-size:100% max(0px, var(--hf-y)),384px 192px;mask-size:100% max(0px, var(--hf-y)),384px 192px;-webkit-mask-repeat:no-repeat,repeat-x;mask-repeat:no-repeat,repeat-x;-webkit-mask-position:0 0,0 var(--hf-y);mask-position:0 0,0 var(--hf-y);animation:hf-vague .5s cubic-bezier(.45,0,.25,1) both}::view-transition-old(root){animation:hf-recule .5s cubic-bezier(.45,0,.25,1) both}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}.barre .marque i{view-transition-name:hf-marque}@font-face{font-family:Ronzino;src:url(${POL}Ronzino-Regular.woff2) format('woff2');font-weight:400;font-display:swap}@font-face{font-family:Ronzino;src:url(${POL}Ronzino-Medium.woff2) format('woff2');font-weight:500;font-display:swap}@font-face{font-family:Ronzino;src:url(${POL}Ronzino-Bold.woff2) format('woff2');font-weight:700;font-display:swap}@font-face{font-family:Necto;src:url(${POL}NectoMono-Regular.woff2) format('woff2');font-display:swap}
:root{--fond:#fbfbf9;--blanc:#fff;--tete:#f3f3f0;--encre:#17181c;--gris:#6c6e76;--gris-2:#9a9ca3;--trait:#e4e4df;--texte:#393b42}
@media (prefers-color-scheme:dark){:root{--fond:#121316;--blanc:#18191d;--tete:#1f2025;--encre:#efefe9;--gris:#a3a5ad;--gris-2:#75777f;--trait:#2a2c32;--texte:#c9cbd2}img.spec{filter:invert(1) hue-rotate(180deg);mix-blend-mode:screen}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--fond);color:var(--encre);font:15px/1.55 Ronzino,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--encre);text-underline-offset:3px}a:hover{text-decoration-thickness:2px}
.barre{display:flex;align-items:center;justify-content:space-between;gap:12px;height:52px;padding:0 12px;border-bottom:1px solid var(--trait)}
.marque{display:inline-flex;align-items:center;gap:8px;padding:0 10px 0 3px;height:32px;text-decoration:none;font-weight:700;font-size:16px;letter-spacing:-.01em}.marque i{display:grid;place-items:center;width:26px;height:26px;border-radius:7px;background:var(--encre);color:var(--fond)}.marque svg{width:17px;height:17px;fill:currentColor;shape-rendering:crispEdges}
.vues{display:inline-flex;gap:2px;padding:3px;border-radius:10px;background:var(--tete)}.vues a{display:inline-flex;align-items:center;min-height:30px;padding:0 13px;border-radius:8px;color:var(--gris);text-decoration:none;font-weight:500;font-size:13.5px}.vues a:hover{color:var(--encre)}.vues a[aria-current]{background:var(--blanc);color:var(--encre);box-shadow:0 1px 2px rgba(23,24,28,.08)}
main{max-width:1240px;margin:0 auto;padding:20px 16px 80px}
.haut{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;margin-bottom:18px;color:var(--gris);font-size:14px}.retour{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 14px 0 10px;border:1px solid var(--trait);border-radius:10px;background:var(--blanc);text-decoration:none;font-weight:600}.retour:hover{border-color:var(--encre)}
nav.fil a{color:var(--gris)}
h1{font-size:clamp(30px,6vw,46px);line-height:1.08;margin:0 0 8px;letter-spacing:-.02em}h2{font-size:16px;margin:0 0 12px}h3{font-size:14px;margin:18px 0 6px}
p{margin:0 0 12px;max-width:72ch}.qui{color:var(--gris)}.lead,.desc{color:var(--texte);font-size:15.5px;line-height:1.6}.meta{color:var(--gris);font-size:14px}
.actions{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 20px}.actions a{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:1px solid var(--trait);border-radius:10px;text-decoration:none;font-weight:600;font-size:14px;background:var(--blanc)}.actions a:hover{border-color:var(--encre)}.actions a.plein{background:var(--encre);color:var(--fond);border-color:var(--encre)}
.carte{background:var(--blanc);border:1px solid var(--trait);border-radius:16px;padding:18px 20px 20px;margin:0 0 14px;min-width:0}
.cols{display:grid;gap:14px}.cols>div{min-width:0}@media (min-width:1000px){main{padding:20px 40px 96px}.cols{grid-template-columns:minmax(0,1fr) 380px;align-items:start}}
img.spec{display:block;max-width:100%;height:auto;image-rendering:pixelated}
.vif{overflow-wrap:anywhere;margin:12px 0 0;line-height:1.25;-webkit-font-smoothing:none;font-smooth:never;font-synthesis:none}
.tab{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:14px;font-variant-numeric:tabular-nums}td,th{text-align:left;padding:8px 12px 8px 0;border-bottom:1px solid var(--trait);vertical-align:top;white-space:nowrap}tr:last-child td{border-bottom:0}td.l{white-space:normal}th{color:var(--gris);font-weight:500;font-size:13px}
.fams{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))}.fam{display:grid;gap:6px;align-content:start;padding:16px 18px;background:var(--blanc);border:1px solid var(--trait);border-radius:14px;text-decoration:none;overflow:hidden}.fam:hover{border-color:var(--gris-2)}.fam b{font-size:16px}.fam span{color:var(--gris);font-size:13px}.fam img{margin-top:6px}
.cats{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.cats a{display:inline-flex;align-items:center;min-height:34px;padding:0 14px;border-radius:99px;background:var(--blanc);border:1px solid var(--trait);text-decoration:none;font-size:14px;font-weight:500}.cats a:hover{border-color:var(--encre)}
.insignes{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.insignes span{padding:2px 8px;border-radius:6px;background:var(--tete);font-size:12.5px;color:var(--gris)}
.couv{display:grid;gap:6px;font-size:14px}.couv div{display:grid;grid-template-columns:120px 1fr 44px;align-items:center;gap:10px}.couv i{display:block;height:4px;border-radius:2px;background:var(--tete);overflow:hidden}.couv i b{display:block;height:100%;background:var(--gris)}.couv span:last-child{text-align:right;font:12px Necto,monospace;color:var(--gris)}
.fmt{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 10px 10px 14px;border:1px solid var(--trait);border-radius:10px;background:var(--fond);margin-bottom:6px}.fmt b{display:block;font-weight:600}.fmt small{color:var(--gris);font-size:12.5px}.fmt a{display:inline-flex;align-items:center;justify-content:center;min-width:64px;min-height:34px;border:1px solid var(--trait);border-radius:8px;background:var(--blanc);text-decoration:none;font:13px Necto,monospace}
.zip{display:flex;justify-content:center;align-items:center;min-height:44px;margin-top:10px;border-radius:10px;background:var(--encre);color:var(--fond);text-decoration:none;font-weight:600}
.glyphes{font-size:var(--t);line-height:1.3;word-break:break-all;letter-spacing:.15em;background:var(--fond);border:1px solid var(--trait);padding:14px;border-radius:10px}
code,pre{font:13px/1.55 Necto,ui-monospace,SFMono-Regular,Menlo,monospace}code{background:var(--tete);padding:1px 6px;border-radius:5px}pre{background:var(--fond);border:1px solid var(--trait);padding:14px 16px;border-radius:10px;overflow-x:auto;margin:0}
.lic{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px 16px;margin:0;font-size:14px}.lic dt{color:var(--gris)}.lic dd{margin:0;overflow-wrap:anywhere}
.bloc{margin-top:36px}
main>h2{margin-top:36px}main>h1+p.lead{margin-bottom:4px}
footer{margin-top:56px;padding-top:20px;border-top:1px solid var(--trait);font-size:13.5px;color:var(--gris)}footer a{color:var(--gris)}`;
const page = ({ titre, description, chemin, image, corps, jsonld = [], head = '' }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(titre)}</title><meta name="description" content="${E(description)}"><link rel="canonical" href="${E(SITE + chemin)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="hashfont library"><meta property="og:title" content="${E(titre)}"><meta property="og:description" content="${E(description)}">
<meta property="og:url" content="${E(SITE + chemin)}">${image ? `<meta property="og:image" content="${E(image)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="referrer" content="strict-origin-when-cross-origin"><meta name="color-scheme" content="light dark"><link rel="alternate" type="application/json" href="${SITE}index.json" title="Library index">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...j }).replace(/</g, '\\u003c')}</script>`).join('\n')}
<style>${CSS}</style>${head}</head><body>
<header class="barre"><a class="marque" href="${OUTIL}"><i><svg viewBox="-.25 -.25 5.5 5.5" aria-hidden="true"><rect x="1" y="0" width="1" height="1"/><rect x="3" y="0" width="1" height="1"/><rect x="0" y="1" width="1" height="1"/><rect x="1" y="1" width="1" height="1"/><rect x="2" y="1" width="1" height="1"/><rect x="3" y="1" width="1" height="1"/><rect x="4" y="1" width="1" height="1"/><rect x="1" y="2" width="1" height="1"/><rect x="3" y="2" width="1" height="1"/><rect x="0" y="3" width="1" height="1"/><rect x="1" y="3" width="1" height="1"/><rect x="2" y="3" width="1" height="1"/><rect x="3" y="3" width="1" height="1"/><rect x="4" y="3" width="1" height="1"/><rect x="1" y="4" width="1" height="1"/><rect x="3" y="4" width="1" height="1"/></svg></i>hashfont</a><nav class="vues" aria-label="Views"><a href="${APP}">Editor</a><a href="${APP}#library" aria-current="page">Library</a></nav></header><main>
${corps}
<footer><p>${nb(index.count)} free pixel fonts in ${familles.length} families, each kept with its original license and a link to its source. Every font is a <a href="https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md">hashfont text file</a> that you can open and change in <a href="${OUTIL}">hashfont</a>, the pixel font editor. <a href="${REPO}/blob/main/CONTRIBUTING.md">Add your font</a> · <a href="${SITE}index.json">index.json</a> · <a href="${SITE}llms.txt">llms.txt</a> · <a href="https://tristanulrich.github.io/hashfont/legal.html">Legal notice and privacy</a></p></footer>
</main></body></html>`;
const fil = (etapes) => ({ '@type': 'BreadcrumbList', itemListElement: etapes.map(([nom, u], i) => ({ '@type': 'ListItem', position: i + 1, name: nom, item: SITE + u })) });
const filHtml = (etapes) => `<div class="haut"><a class="retour" href="${APP}#library"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>All fonts</a><nav class="fil" aria-label="Breadcrumb">${etapes.map(([nom, u], i) => (i < etapes.length - 1 ? `<a href="${SITE + u}">${E(nom)}</a> › ` : E(nom))).join('')}</nav></div>`;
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
const zips = {};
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
  const zipUrl = zipT ? `${DL}${sl}.zip` : '';
  if (zipT) zips[sl] = zipT;
  const dlRep = [[`${DL}${f.slug}.ttf`, 'TrueType', 'Computers, apps, Unity, GameMaker', '.ttf'], woff ? [`../../files/${f.slug}/${f.slug}.woff2`, 'WOFF2', 'Websites', '.woff2'] : null,
    [`../../${E(f.file)}`, 'Text file', 'Every glyph in # and ., to change it', '.txt']].filter(Boolean);
  const corps = `${filHtml([['Library', ''], ...(cats[0] ? [[cats[0].court, `c/${cats[0].slug}/`]] : []), [nom, `f/${sl}/`]])}
<h1>${E(nom)}</h1>
<p class="qui">by ${E(f.author)} · ${E(f.license)} · ${nb(Math.max(...vs.map((x) => x.glyphs)))} glyphs${vs.length > 1 ? ` · ${vs.length} styles` : ''}</p>
<p class="desc">${E(presentation(F))}</p>
<div class="actions"><a class="plein" href="${APP}#font/${E(f.slug)}">Open in the editor</a>${zipUrl ? `<a href="#download">Download</a>` : ''}<a href="${APP}#font/${E(f.slug)}">Try it with your own text</a>${url(f.source) ? `<a href="${E(f.source)}" rel="nofollow noopener ugc">Original release</a>` : ''}</div>
<section class="carte"><img class="spec" src="../../specimens/${sl}.png" alt="${E(nom)} pixel font specimen: its name, a pangram and its digits drawn in the font" width="${Math.round(w / 2)}" height="${Math.round(h / 2)}">
${vif ? `${essais.map((t) => `<p class="vif" lang="${/[ぁ-ゟ]/.test(t) ? 'ja' : /[가-힣]/.test(t) ? 'ko' : /[一-鿿]/.test(t) ? 'zh' : /[؀-ۿ]/.test(t) ? 'ar' : /[֐-׿]/.test(t) ? 'he' : 'en'}"${/[؀-ۿ֐-׿]/.test(t) ? ' dir="rtl"' : ''} style="font-family:'${E(f.slug)}',monospace;font-size:${f.height * echelle}px">${E(t)}</p>`).join('\n')}
${latinOk ? `<p class="glyphes vif" style="font-family:'${E(f.slug)}',monospace;--t:${f.height * Math.max(1, echelle - (echelle > 2 ? 1 : 0))}px">${E(latin)}</p>` : ''}
<p class="meta" style="margin:12px 0 0">Live text in ${E(f.name)}, at ${echelle}× its size so every pixel stays square. Select it, copy it.</p>` : ''}</section>
${vs.length > 1 ? `<section class="carte"><h2>Styles</h2><div class="tab"><table><tr><th>Style</th><th>Height</th><th>Glyphs</th><th>Look</th><th>Files</th></tr>
${lignes.join('\n')}
</table></div></section>` : ''}
<div class="cols"><div>
<section class="carte"><h2>Writing systems and languages</h2><p class="insignes">${F.scripts.map((x) => `<span>${E(x)}</span>`).join('')}</p>
${cv.length ? `<div class="couv">${cv.map(([k, p]) => `<div><span>${E(k)}</span><i><b style="width:${+p}%"></b></i><span>${+p}%</span></div>`).join('')}</div>` : ''}</section>
<section class="carte"><h2>Use it in a game, on a screen or on the web</h2>
<p class="meta">The .zip has ${E(f.name)} ready for each of these. Pixel fonts stay sharp at whole multiples of their height: ${f.height}, ${f.height * 2} or ${f.height * 3} pixels.</p>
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
display.print("Hello");
hashfontPrint(display, "Café");   // accents up to U+00FF</pre>
<p class="meta" style="margin-top:10px">U8g2 and ESPHome read the BDF file in bdf/. LVGL converts the TTF with <code>npx lv_font_conv --font ${E(f.slug)}.ttf --size ${f.height} --bpp 1 --format lvgl</code>.</p>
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
}</pre></section>
</div><aside>
<section class="carte" id="download"><h2>Download</h2>
${dlRep.map(([u2, t, q, x]) => `<div class="fmt"><div><b>${t}</b><small>${q}</small></div><a href="${u2}" download>${x}</a></div>`).join('')}
${zipUrl ? `<a class="zip" href="${zipUrl}">${vs.length > 1 ? `All ${vs.length} styles, every format` : 'Every format'} (.zip, ${ko(zipT)})</a>
<p class="meta" style="margin:8px 0 0">TTF, WOFF2, BDF, BMFont for game engines and Arduino headers, with the sources and the license.</p>` : ''}</section>
<section class="carte"><h2>License</h2>
<dl class="lic"><dt>License</dt><dd>${SPDX[f.license] ? `<a href="${SPDX[f.license]}" rel="license">${E(f.license)}</a>` : E(f.license)}, <a href="../../${E(f.license_file)}">full text</a></dd>
<dt>Commercial use</dt><dd>${f.commercial ? 'Yes, in work you sell; check the license before selling the font itself' : 'Check the license first'}</dd>
<dt>Credit line</dt><dd><code>${E(f.attribution || `${f.name} by ${f.author}`)}</code></dd>
<dt>Author</dt><dd>${E(f.author)}</dd>
${f.based_on ? `<dt>Based on</dt><dd>${url(f.based_on.source) ? `<a href="${E(f.based_on.source)}" rel="nofollow noopener ugc">${E(f.based_on.name)}</a>` : E(f.based_on.name)} by ${E(f.based_on.author)}, renamed as its license asks</dd>` : ''}
<dt>Source</dt><dd>${url(f.source) ? `<a href="${E(f.source)}" rel="nofollow noopener ugc">${E(f.source.replace(/^https:\/\//, ''))}</a>` : 'see the license file'}, converted from ${E(f.original_format || 'the original')} on ${E(f.converted || f.added || '')}</dd></dl></section>
</aside></div>
${cats.length ? `<section class="bloc"><h2>In these lists</h2><ul class="cats">${cats.map((c) => `<li><a href="../../c/${c.slug}/">${E(c.court)}</a></li>`).join('')}</ul></section>` : ''}
${proches.length ? `<section class="bloc"><h2>Fonts that look like ${E(nom)}</h2><p class="meta">Found by comparing the shapes of their letters, pixel by pixel.</p><div class="fams">${proches.map((P) => carte(P, '../../')).join('\n')}</div></section>` : ''}`;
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
    description: desc, chemin: `f/${sl}/`, image: `${SITE}specimens/${sl}.png`, corps, head: head + `<link rel="alternate" type="text/markdown" href="index.md">`, jsonld: [oeuvre, fil([['Library', ''], ...(cats[0] ? [[cats[0].court, `c/${cats[0].slug}/`]] : []), [nom, `f/${sl}/`]])] }));
  // the same page in Markdown, for coding agents (they read Markdown far more than HTML: veille 22)
  await writeFile(join(racine, 'f', sl, 'index.md'), `# ${nom}

${presentation(F)}

- Author: ${f.author}
- License: ${f.license}${f.attribution ? ` (credit line: ${f.attribution})` : ''}, free for commercial use
- Height: ${F.h0 === F.h1 ? F.h0 : F.h0 + ' to ' + F.h1} px; sharp at whole multiples (${[1, 2, 3, 4].map((k) => k * f.height).join(', ')} px for ${f.name})
- Writes: ${liste(F.scripts.filter((s) => !['Box drawing', 'Braille'].includes(s)))}
- Web page: ${SITE}f/${sl}/
- Open and change it in the editor: ${APP}#font/${f.slug}

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
${vs.map((x) => `| ${x.variant || x.name} | ${x.height} px | ${x.glyphs} | ${DL}${x.slug}.ttf | ${SITE}files/${x.slug}/${x.slug}.woff2 | ${SITE}${x.file} |`).join('\n')}
${zipUrl ? `\nEvery style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): ${zipUrl}\n` : ''}
## Use it

On a website:

\`\`\`css
@font-face { font-family: "${nom}"; src: url("${f.slug}.woff2") format("woff2"); }
.pixel { font-family: "${nom}"; font-size: ${f.height * 2}px; -webkit-font-smoothing: none; }
\`\`\`

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of ${f.height}, ${f.height * 2} or ${f.height * 3}.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
`);
  pagesOk++;
}

// the size of each family .zip, for the library of the editor
await mkdir(join(racine, 'files'), { recursive: true });
await writeFile(join(racine, 'files', 'zips.json'), JSON.stringify(zips) + '\n');


// ---------- category pages ----------
for (const c of CATS) {
  const nf = c.fams.reduce((s, F) => s + F.vs.length, 0);
  const corps = `${filHtml([['Library', ''], [c.court, `c/${c.slug}/`]])}
<h1>${E(c.titre)}</h1>
<p class="lead">${E(c.intro)}</p>
<p class="meta">${c.fams.length} families, ${nb(nf)} fonts. Each one may be downloaded, changed and shared, and keeps its license and its author's name.</p>
<div class="tab"><table><tr><th>Family</th><th>Heights</th><th>Glyphs</th><th>License</th></tr>${c.fams.map((F) => `<tr><td><a href="../../f/${F.sl}/">${E(F.nom)}</a></td><td>${F.h0 === F.h1 ? F.h0 : F.h0 + '–' + F.h1} px</td><td>${nb(Math.max(...F.vs.map((x) => x.glyphs)))}</td><td>${E(F.rep.license)}</td></tr>`).join('')}</table></div>
<div class="fams" style="margin-top:18px">${c.fams.map((F) => carte(F, '../../')).join('\n')}</div>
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
<div class="actions"><a class="plein" href="${APP}#library?text=">Preview them all with your own text</a><a href="${REPO}">GitHub</a><a href="${SITE}index.json">index.json</a></div>
<h2 id="by-writing-system">By writing system</h2><ul class="cats">${ecritures.map((c) => `<li><a href="c/${c.slug}/">${E(c.court)} (${c.fams.length})</a></li>`).join('')}</ul>
<h2 id="by-use">By use</h2><ul class="cats">${usages.map((c) => `<li><a href="c/${c.slug}/">${E(c.court)} (${c.fams.length})</a></li>`).join('')}</ul>
<h2>How the library is made</h2>
<p>Every license was read at the source before a font came in. Fonts whose license reserves their name were renamed, as the license asks, and say what they are based on. Old X11 fonts numbered in Japanese, Chinese and Korean encodings were renumbered in Unicode. Each font is a plain text file where every glyph is a block of <code>#</code> and <code>.</code>; the weight, width, stroke and look-alikes on every page are measured on those pixels, not guessed from names. The fonts are checked automatically on every change.</p>
<div class="tab"><table><tr><th>License</th><th>Fonts</th></tr>${licences.map(([l, n]) => `<tr><td>${SPDX[l] ? `<a href="${SPDX[l]}">${E(l)}</a>` : E(l)}</td><td>${n}</td></tr>`).join('')}</table></div>
<h2>All ${familles.length} families</h2>
<div class="fams">${familles.map((F) => carte(F, '')).join('\n')}</div>`;
await writeFile(join(racine, 'index.html'), page({ titre: 'Free pixel fonts: 488 bitmap fonts for games, terminals and every script · hashfont library'.replace('488', index.count),
  description: `${index.count} free pixel fonts in ${familles.length} families: terminal, game, old PC (DOS, VGA), blackletter, Japanese, Chinese, Korean and Arabic bitmap fonts. Download TTF, WOFF2, BDF, each with its license.`,
  chemin: '', image: `${SITE}docs/social.png`, corps: accueil,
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
Every family page also exists in Markdown, with direct download links and the lines to use it on the web, in Godot and on an Arduino: add \`index.md\` to its address.

${familles.map((F) => `- [${F.nom}](${SITE}f/${F.sl}/index.md): ${F.rep.author}, ${F.rep.license}, ${F.h0 === F.h1 ? F.h0 : F.h0 + ' to ' + F.h1} px, ${liste(F.scripts.filter((s) => !['Box drawing', 'Braille'].includes(s)).slice(0, 6))}`).join('\n')}

## Optional
- [Source repository](${REPO}): fonts, licenses, tools, contribution guide
- [The hashfont format](https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md)
- [The editor](${APP}): preview every font with your own text, change one, export it
`);
console.log(`site: home, ${pagesOk} family pages, ${CATS.length} lists (${CATS.map((c) => c.slug + ' ' + c.fams.length).join(', ')}), 404, sitemap.xml, llms.txt`);
