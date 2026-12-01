"""Lot 3: fonts shipped inside archives (zip, tar) or as single files already downloaded.
Each source file is read from its archive in memory (never extracted by its own path), checked
for a Reserved Font Name in the license header, converted, renamed, checked, and filed.
    python3 -I tools/lot3.py <lot3-download-dir> <path-to-hashfont>"""
import sys, os, json, subprocess, tarfile, zipfile, shutil, datetime, re, tempfile
DL, OUTIL = sys.argv[1], sys.argv[2]
ICI = os.path.dirname(os.path.abspath(__file__)); RACINE = os.path.dirname(ICI)
AUJ = datetime.date.today().isoformat()
OFL = 'OFL-1.1'
ATTR = {OFL: 'SIL Open Font License 1.1', 'MIT': 'MIT License', 'CC-BY-4.0': 'Creative Commons Attribution 4.0', 'CC-BY-SA-4.0': 'Creative Commons Attribution-ShareAlike 4.0', 'Public domain': 'public domain'}
def lire(spec):
    kind, *rest = spec
    if kind == 'file': return open(os.path.join(DL, rest[0]), 'rb').read()
    if kind == 'zip': return zipfile.ZipFile(os.path.join(DL, rest[0])).read(rest[1])
    if kind == 'tar': return tarfile.open(os.path.join(DL, rest[0])).extractfile(rest[1]).read()
    if kind == 'text': return rest[0].encode()
def F(slug, name, author, license, src, lic, source, fmt, tags, family=None, variant=None, notes=None):
    return dict(slug=slug, name=name, author=author, license=license, src=src, lic=lic, source=source, fmt=fmt, tags=tags, family=family, variant=variant, notes=notes or [])
P = []
# TakWolf: Ark Pixel (Japanese build: kana, kanji and Latin), Fusion Pixel, Retro Pixel
for px in ['10', '12']:
    z = f'ark{"10" if px == "10" else ""}/ark-pixel-font-{px}px-monospaced-bdf-v2026.11.10.zip'
    P.append(F(f'ark-pixel-{px}', f'Ark Pixel {px}', 'TakWolf', OFL, ('zip', z, f'ark-pixel-{px}px-monospaced-ja.bdf'), ('zip', z, 'OFL.txt'), 'https://github.com/TakWolf/ark-pixel-font', 'bdf', ['ui', 'cjk', 'monospace', 'multiscript'], 'Ark Pixel', f'{px} px'))
z = 'fusion8/fusion-pixel-font-8px-monospaced-bdf-v2026.11.10.zip'
P.append(F('fusion-pixel-8', 'Fusion Pixel 8', 'TakWolf', OFL, ('zip', z, 'fusion-pixel-8px-monospaced-ja.bdf'), ('zip', z, 'OFL.txt'), 'https://github.com/TakWolf/fusion-pixel-font', 'bdf', ['small', 'cjk', 'monospace', 'multiscript'], 'Fusion Pixel', '8 px',
           notes=[('zip', z, m) for m in ['LICENSES/boutique-bitmap-7x7/OFL.txt', 'LICENSES/galmuri/LICENSE.txt', 'LICENSES/misaki/misaki.txt', 'LICENSES/miseki-bitmap/LICENSE.txt']]))
z = 'retro/retro-pixel-font-bdf-v2026.09.18.zip'
for d, v, tags in [('arcade', 'Arcade', ['display', 'game', 'caps']), ('cute-mono', 'Cute Mono', ['ui', 'monospace']), ('cute-prop', 'Cute Prop', ['ui']), ('petty-5h', 'Petty 5H', ['small']), ('petty-5x5', 'Petty 5x5', ['small']), ('thick', 'Thick', ['display', 'game'])]:
    P.append(F(f'retro-pixel-{d}', f'Retro Pixel {v}', 'TakWolf', OFL, ('zip', z, f'{d}/retro-pixel-{d}.bdf'), ('zip', z, 'OFL.txt'), 'https://github.com/TakWolf/retro-pixel-font', 'bdf', ['retro'] + tags, 'Retro Pixel', v))
# Galmuri (Korean, Japanese kana, Latin)
z = 'galmuri/Galmuri-v2.40.4.zip'
for f, v in [('Galmuri7', '7'), ('Galmuri9', '9'), ('Galmuri11', '11'), ('Galmuri11-Bold', '11 Bold'), ('Galmuri11-Condensed', '11 Condensed'), ('Galmuri14', '14'), ('GalmuriMono7', 'Mono 7'), ('GalmuriMono9', 'Mono 9'), ('GalmuriMono11', 'Mono 11')]:
    P.append(F('galmuri-' + v.lower().replace(' ', '-'), 'Galmuri ' + v, 'Lee Minseo', OFL, ('zip', z, f + '.bdf'), ('file', 'lic/galmuri'), 'https://github.com/quiple/galmuri', 'bdf', ['ui', 'cjk', 'multiscript'] + (['monospace'] if 'Mono' in v else []) + (['bold'] if 'Bold' in v else []), 'Galmuri', v))
# Scientifica
for f, v in [('scientifica-11', 'Regular'), ('scientificaBold-11', 'Bold'), ('scientificaItalic-11', 'Italic')]:
    P.append(F('scientifica' + ('' if v == 'Regular' else '-' + v.lower()), 'Scientifica' + ('' if v == 'Regular' else ' ' + v), 'Akshay Oppiliappan', OFL, ('tar', 'scientifica/scientifica.tar', f'scientifica/bdf/{f}.bdf'), ('file', 'lic/scientifica'), 'https://github.com/oppiliappan/scientifica', 'bdf', ['terminal', 'ui'] + (['bold'] if v == 'Bold' else []), 'Scientifica', v))
# Kirsch, Eldur
P.append(F('kirsch', 'Kirsch', 'molarmanful', OFL, ('file', 'kirsch/kirsch.bdf'), ('file', 'lic/kirsch'), 'https://github.com/molarmanful/kirsch', 'bdf', ['terminal', 'monospace', 'icons']))
P.append(F('eldur', 'Eldur', 'Benjamin Pang', OFL, ('file', 'eldur/eldur.bdf'), ('file', 'lic/eldur'), 'https://github.com/molarmanful/eldur', 'bdf', ['terminal', 'monospace', 'small']))
# Leggie (CC BY 4.0)
for t in ['12', '18', '24']:
    for suf, v in [('', ''), ('b', ' Bold'), ('i', ' Italic'), ('bi', ' Bold Italic')]:
        P.append(F(f'leggie-{t}{suf}', f'Leggie {t}{v}', 'Wiktor Kerr', 'CC-BY-4.0', ('url', f'https://raw.githubusercontent.com/wikkyk/leggie/master/leggie-{t}{suf}.bdf'), ('file', 'lic/leggie'), 'https://github.com/wikkyk/leggie', 'bdf', ['terminal', 'monospace'] + (['bold'] if 'b' in suf else []), 'Leggie', f'{t}{v}'))
# misc-fixed, the X11 fixed fonts by Markus Kuhn and contributors (public domain)
PD = ('text', 'The misc-fixed fonts are in the public domain. Each BDF file states:\n\n    COPYRIGHT "Public domain font.  Share and enjoy."\n\nSource: https://www.cl.cam.ac.uk/~mgk25/ucs-fonts.html\n')
for f in ['4x6', '5x7', '5x8', '6x9', '6x10', '6x12', '6x13', '6x13B', '7x13', '7x13B', '7x14', '7x14B', '8x13', '8x13B', '9x15', '9x15B', '9x18', '9x18B', '10x20']:
    v = f.replace('B', ' Bold')
    P.append(F('fixed-' + f.lower(), 'Fixed ' + v, 'Markus Kuhn and contributors', 'Public domain', ('tar', 'ucs/ucs-fonts.tar.gz', f + '.bdf'), PD, 'https://www.cl.cam.ac.uk/~mgk25/ucs-fonts.html', 'bdf', ['terminal', 'monospace', 'multiscript'] + (['bold'] if 'B' in f else []), 'Fixed', v))
# outline fonts drawn on a pixel grid
P.append(F('departure-mono', 'Departure Mono', 'Helena Zhang', OFL, ('zip', 'departure/DepartureMono-1.500.zip', 'DepartureMono-1.500/DepartureMono-Regular.otf'), ('zip', 'departure/DepartureMono-1.500.zip', 'DepartureMono-1.500/LICENSE'), 'https://github.com/rektdeckard/departure-mono', 'ttf', ['terminal', 'monospace', 'ui']))
P.append(F('monocraft', 'Monocraft', 'Idrees Hassan', OFL, ('zip', 'monocraft/Monocraft-ttf.zip', 'Monocraft-ttf/Monocraft.ttf'), ('file', 'lic/monocraft'), 'https://github.com/IdreesInc/Monocraft', 'ttf', ['game', 'monospace']))
P.append(F('dotgothic16', 'DotGothic16', 'Fontworks', OFL, ('file', 'dotgothic/DotGothic16-Regular.ttf'), ('file', 'lic/dotgothic'), 'https://github.com/google/fonts/tree/main/ofl/dotgothic16', 'ttf', ['cjk', 'ui', 'multiscript']))
P.append(F('x8y12pxdenkichip', 'x8y12pxDenkiChip', 'hicchicc', OFL, ('zip', 'denki/x8y12pxDenkiChip.zip', 'x8y12pxDenkiChip.ttf'), ('zip', 'denki/x8y12pxDenkiChip.zip', 'OFL.txt'), 'https://github.com/hicchicc/x8y12pxDenkiChip', 'ttf', ['cjk', 'ui']))
# Ultimate Oldschool PC Font Pack (VileR, CC BY-SA 4.0): the square-pixel "PxPlus" fonts, without the stretched 2x and 2y copies
z = 'oldschool/oldschool_pc_font_pack_v2.2_linux.zip'
try:
    noms = sorted(n for n in zipfile.ZipFile(os.path.join(DL, z)).namelist() if n.startswith('ttf - Px') and '/PxPlus_' in n and n.endswith('.ttf') and not re.search(r'-2[xy]', n))
except FileNotFoundError: noms = []
for n in noms:
    base = n.split('/')[-1][len('PxPlus_'):-4]
    nom = 'PxPlus ' + base.replace('_', ' ')
    fam = re.sub(r' (\d+x\d+|re \d+|\d+L|\d+)$', '', nom)
    P.append(F('pxplus-' + re.sub(r'[^a-z0-9]+', '-', base.lower()).strip('-'), nom, 'VileR (int10h.org)', 'CC-BY-SA-4.0', ('zip', z, n), ('zip', z, 'LICENSE.TXT'), 'https://int10h.org/oldschool-pc-fonts/', 'ttf', ['retro', 'terminal', 'monospace'], fam, nom[len(fam):].strip() or 'Regular'))

def charger(url):
    import urllib.request
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'hashfont-library-builder'}), timeout=60) as r: return r.read()
bilan = []
for p in P:
    out_dir = os.path.join(RACINE, 'fonts', p['slug'])
    if os.path.exists(os.path.join(out_dir, 'font.json')): bilan.append((p['slug'], 'déjà là')); continue
    try:
        octets = charger(p['src'][1]) if p['src'][0] == 'url' else lire(p['src'])
        lic = lire(p['lic']).decode('utf-8', 'replace')
    except Exception as e:
        bilan.append((p['slug'], 'lecture ratée: ' + str(e)[:120])); continue
    entete = re.split(r'This Font Software is licensed', lic, maxsplit=1, flags=re.I)[0]
    if re.search(r'Reserved Font Name', entete, re.I):
        bilan.append((p['slug'], 'nom réservé déclaré : à renommer, écartée')); continue
    tmp = tempfile.mkdtemp(dir=DL)
    src = os.path.join(tmp, 'font.' + ('otf' if p['src'][-1].endswith('.otf') else p['fmt']))
    open(src, 'wb').write(octets)
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, p['slug'] + '.txt')
    if p['fmt'] == 'ttf':
        r = subprocess.run([sys.executable, '-I', os.path.join(ICI, 'ttf2hashfont.py'), src, out, '--license', p['license'], '--author', p['author']], capture_output=True, text=True)
    else:
        r = subprocess.run(['node', os.path.join(OUTIL, 'cli/hashfont.mjs'), 'import', src, '-o', out, '--license', p['license'], '--author', p['author']], capture_output=True, text=True)
    shutil.rmtree(tmp)
    if r.returncode != 0 or not os.path.exists(out):
        shutil.rmtree(out_dir); bilan.append((p['slug'], 'conversion impossible: ' + (r.stderr or r.stdout).strip()[-140:])); continue
    t = open(out, encoding='utf-8').read()
    t = re.sub(r'^name\s+.*$', 'name        ' + p['name'], t, count=1, flags=re.M)
    t = t.replace('\n\nname', f"\n// Converted to the hashfont format on {AUJ} from {p['source']}. Original license: {p['license']}, see LICENSE.txt.\n\nname", 1)
    open(out, 'w', encoding='utf-8').write(t)
    ck = subprocess.run(['node', os.path.join(OUTIL, 'cli/hashfont.mjs'), 'check', out], capture_output=True, text=True)
    if ck.returncode != 0:
        shutil.rmtree(out_dir); bilan.append((p['slug'], 'erreurs au contrôle: ' + ck.stdout.strip()[:120])); continue
    licence = lic + ''.join('\n\n---------------------------------------------\n\n' + lire(n).decode('utf-8', 'replace') for n in p['notes'])
    open(os.path.join(out_dir, 'LICENSE.txt'), 'w', encoding='utf-8').write(licence)
    meta = dict(name=p['name'], author=p['author'], license=p['license'], commercial=True,
                attribution=f"{p['name']} by {p['author']}, {ATTR.get(p['license'], p['license'])}" + (', converted to the hashfont format' if p['license'].startswith('CC-BY') else ''),
                source=p['source'], original_format=('OTF' if src.endswith('.otf') else p['fmt'].upper()), reserved_font_name=False,
                converted=AUJ, tags=p['tags'], added=AUJ)
    if p['family']: meta['family'] = p['family']
    if p['variant']: meta['variant'] = p['variant']
    json.dump(meta, open(os.path.join(out_dir, 'font.json'), 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
    bilan.append((p['slug'], 'ok'))
for s, b in bilan:
    if b != 'ok': print(f'{s:28} {b}')
print(sum(1 for _, b in bilan if b == 'ok'), 'polices ajoutées sur', len(bilan))
