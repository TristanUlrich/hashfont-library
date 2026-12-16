#!/usr/bin/env node
/* Turn a font sent in a "Submit a font you made" issue into its folder, then check it.
 * For the maintainer: download the .txt attached to the issue, then
 *
 *   node tools/new-font.mjs path/to/hashfont font.txt --name "Marmalade 9" --author "Jane Doe" \
 *     --license OFL-1.1 [--github janedoe] [--link https://jane.itch.io] [--tags game,small] [--issue 42]
 *
 * It writes fonts/<slug>/<slug>.txt (with the name and license lines set), font.json (marked
 * "community") and LICENSE.txt (the full license text, from a font of the library that has it,
 * with the author's copyright line on top), then runs tools/check-submission.mjs on the folder.
 * Nothing is committed: read the folder, then commit it yourself. */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const racine = resolve(new URL('..', import.meta.url).pathname);
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const [outil, source] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const nom = opt('--name'), auteur = opt('--author'), licence = opt('--license');
if (!outil || !source || !nom || !auteur || !licence) {
  console.error('Usage: node tools/new-font.mjs path/to/hashfont font.txt --name "Name" --author "Author" --license OFL-1.1 [--github user] [--link https://...] [--tags a,b] [--issue 42]');
  process.exit(2);
}
if (!opt('--link') && !opt('--issue')) { console.error('Give --issue (the number of the issue it came from) or --link (the author\'s page): font.json needs a source.'); process.exit(2); }
const an = new Date().getFullYear(), jour = new Date().toISOString().slice(0, 10);

/* the license texts: taken from a font of the library that carries the official text,
 * without its own copyright lines (the number of lines dropped is measured on that file) */
const MODELES = {
  'OFL-1.1': ['carreau', 1, `Copyright ${an} ${auteur}.`],
  'CC0-1.0': ['pixel-operator-sc-16', 3, `${nom} by ${auteur}, dedicated to the public domain under Creative Commons Zero (CC0) 1.0 Universal.`],
  'CC-BY-4.0': ['leggie-24b', 1, `Copyright ${an} ${auteur}`],
  'MIT': ['clearlyu-12-arabic', 1, `Copyright ${an} ${auteur}`],
};
if (!MODELES[licence]) { console.error(`This tool writes the text of ${Object.keys(MODELES).join(', ')}. For another license, make the folder by hand (CONTRIBUTING.md).`); process.exit(2); }
const [modele, sauter, entete] = MODELES[licence];
const corps = (await readFile(join(racine, 'fonts', modele, 'LICENSE.txt'), 'utf8')).split('\n').slice(sauter).join('\n').replace(/^\n+/, '');

const slug = nom.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dir = join(racine, 'fonts', slug);
if (await access(dir).then(() => true, () => false)) { console.error(`fonts/${slug} already exists.`); process.exit(1); }

// the font file: the name and license lines set to what the issue says, the rest untouched
let txt = (await readFile(source, 'utf8')).replace(/\r\n/g, '\n');
const regler = (t, cle, val) => (new RegExp(`^${cle}\\s.*$`, 'm').test(t) ? t.replace(new RegExp(`^${cle}\\s.*$`, 'm'), `${cle.padEnd(12)}${val}`) : `${cle.padEnd(12)}${val}\n${t}`);
txt = regler(regler(regler(txt, 'license', licence), 'author', auteur), 'name', nom);

const tags = (opt('--tags') || '').split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
const meta = {
  name: nom, author: auteur, license: licence, commercial: true,
  attribution: `${nom} by ${auteur}, ${licence}`,
  source: opt('--link') || (opt('--issue') ? `https://github.com/TristanUlrich/hashfont-library/issues/${opt('--issue')}` : ''),
  original_format: 'hashfont', reserved_font_name: false, tags, added: jour,
  community: true, ...(opt('--github') ? { github: opt('--github').replace(/^@/, '') } : {}),
};
await mkdir(dir, { recursive: true });
await writeFile(join(dir, slug + '.txt'), txt);
await writeFile(join(dir, 'font.json'), JSON.stringify(meta, null, 2) + '\n');
await writeFile(join(dir, 'LICENSE.txt'), `${entete}\n\n${corps}`);
console.log(`Wrote fonts/${slug}/ (${slug}.txt, font.json, LICENSE.txt). Checking it:\n`);
const r = spawnSync(process.execPath, [join(racine, 'tools/check-submission.mjs'), outil, dir], { stdio: 'inherit' });
process.exit(r.status ?? 1);
