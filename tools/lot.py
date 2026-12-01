"""Download, check the license, convert and file a batch of free pixel fonts.
Every download goes to its own empty folder; converters are run on those paths.
    python3 -I tools/lot.py <download-dir> <path-to-hashfont>"""
import sys, os, json, subprocess, urllib.request, tarfile, shutil, datetime, re
DL, OUTIL = sys.argv[1], sys.argv[2]
ICI = os.path.dirname(os.path.abspath(__file__)); RACINE = os.path.dirname(ICI)
GF = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
GH = 'https://raw.githubusercontent.com/'
AUJ = datetime.date.today().isoformat()
OFL = 'OFL-1.1'
def gf(slug, nom, fichier, auteur, tags, dossier=None):
    d = dossier or slug.replace('-', '')
    return dict(slug=slug, name=nom, author=auteur, license=OFL, commercial=True, tags=tags,
                src=GF + d + '/' + fichier, lic=GF + d + '/OFL.txt', source='https://github.com/google/fonts/tree/main/ofl/' + d, fmt='ttf')
POLICES = [
  gf('silkscreen', 'Silkscreen', 'Silkscreen-Regular.ttf', 'Jason Kottke', ['display', 'small', 'caps']),
  gf('silkscreen-bold', 'Silkscreen Bold', 'Silkscreen-Bold.ttf', 'Jason Kottke', ['display', 'small', 'caps', 'bold'], 'silkscreen'),
  gf('vt323', 'VT323', 'VT323-Regular.ttf', 'Peter Hull', ['terminal', 'retro', 'monospace']),
  gf('pixelify-sans', 'Pixelify Sans', 'PixelifySans%5Bwght%5D.ttf', 'Stefie Justprince', ['sans', 'ui']),
  gf('jersey-10', 'Jersey 10', 'Jersey10-Regular.ttf', 'Sarah Cadigan-Fried', ['display', 'sport']),
  gf('jersey-15', 'Jersey 15', 'Jersey15-Regular.ttf', 'Sarah Cadigan-Fried', ['display', 'sport']),
  gf('jersey-20', 'Jersey 20', 'Jersey20-Regular.ttf', 'Sarah Cadigan-Fried', ['display', 'sport']),
  gf('jersey-25', 'Jersey 25', 'Jersey25-Regular.ttf', 'Sarah Cadigan-Fried', ['display', 'sport']),
  gf('micro-5', 'Micro 5', 'Micro5-Regular.ttf', 'Sarah Cadigan-Fried', ['small', 'ui']),
  gf('micro-5-charted', 'Micro 5 Charted', 'Micro5Charted-Regular.ttf', 'Sarah Cadigan-Fried', ['small', 'grid']),
  gf('jacquard-12', 'Jacquard 12', 'Jacquard12-Regular.ttf', 'Sarah Cadigan-Fried', ['blackletter', 'display']),
  gf('jacquard-24', 'Jacquard 24', 'Jacquard24-Regular.ttf', 'Sarah Cadigan-Fried', ['blackletter', 'display']),
  gf('jacquarda-bastarda-9', 'Jacquarda Bastarda 9', 'JacquardaBastarda9-Regular.ttf', 'Sarah Cadigan-Fried', ['blackletter', 'small']),
  gf('sixtyfour', 'Sixtyfour', 'Sixtyfour%5BBLED,SCAN%5D.ttf', 'Jens Kutílek', ['retro', 'computer', 'monospace']),
  gf('workbench', 'Workbench', 'Workbench%5BBLED,SCAN%5D.ttf', 'Jens Kutílek', ['retro', 'computer']),
  gf('handjet', 'Handjet', 'Handjet%5BELGR,ELSH,wght%5D.ttf', 'Rosetta, David Březina', ['display', 'multiscript']),
  gf('bitcount', 'Bitcount', 'Bitcount%5BCRSV,ELSH,ELXP,slnt,wght%5D.ttf', 'Petr van Blokland', ['display']),
  gf('doto', 'Doto', 'Doto%5BROND,wght%5D.ttf', 'Óliver Lalan', ['dots', 'display']),
  dict(slug='tiny5', name='Tiny5', author='Stefan Schmidt', license=OFL, commercial=True, tags=['small', 'multiscript'],
       src=GH + 'Gissio/font_tiny5/main/fonts/bdf/Tiny5.bdf', lic=GH + 'Gissio/font_tiny5/main/OFL.txt', source='https://github.com/Gissio/font_tiny5', fmt='bdf'),
] + [dict(slug='spleen-' + t, name='Spleen ' + t, author='Frederic Cambus', license='BSD-2-Clause', commercial=True, tags=['terminal', 'monospace'],
          src=GH + 'fcambus/spleen/master/spleen-' + t + '.bdf', lic=GH + 'fcambus/spleen/master/LICENSE', source='https://github.com/fcambus/spleen', fmt='bdf')
     for t in ['5x8', '6x12', '8x16', '12x24', '16x32']] + [
  dict(slug='cherry-' + t, name='Cherry ' + t.replace('-r', '').replace('-b', ' Bold'), author='turquoise-hexagon', license='0BSD', commercial=True, tags=['terminal', 'monospace'] + (['bold'] if t.endswith('b') else []),
       src=GH + 'turquoise-hexagon/cherry/master/cherry-' + t + '.bdf', lic=GH + 'turquoise-hexagon/cherry/master/LICENSE', source='https://github.com/turquoise-hexagon/cherry', fmt='bdf')
  for t in ['11-r', '11-b', '13-r', '13-b']] + [
  dict(slug='gohufont-' + t, name='Gohufont ' + t.replace('b', ' Bold'), author='Hugo Chargois', license='WTFPL', commercial=True, tags=['terminal', 'monospace'] + (['bold'] if 'b' in t else []),
       src=GH + 'hchargois/gohufont/master/gohufont-' + t + '.bdf', lic=GH + 'hchargois/gohufont/master/COPYING-LICENSE', source='https://github.com/hchargois/gohufont', fmt='bdf')
  for t in ['11', '11b', '14', '14b']] + [
  dict(slug='cozette', name='Cozette', author='the-moonwitch', license='MIT', commercial=True, tags=['terminal', 'monospace', 'icons'],
       src='https://github.com/slavfox/Cozette/releases/download/v.1.30.0/cozette.bdf', lic='https://github.com/slavfox/Cozette/releases/download/v.1.30.0/LICENSE', source='https://github.com/slavfox/Cozette', fmt='bdf'),
]
ATTR = {'OFL-1.1': 'SIL Open Font License 1.1', 'BSD-2-Clause': 'BSD 2-Clause License', '0BSD': 'Zero-Clause BSD License', 'WTFPL': 'WTFPL', 'MIT': 'MIT License'}
def charger(url, dest):
    req = urllib.request.Request(url, headers={'User-Agent': 'hashfont-library-builder'})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, 'wb') as f: shutil.copyfileobj(r, f)
bilan = []
for p in POLICES:
    d = os.path.join(DL, p['slug']); os.makedirs(d, exist_ok=True)
    src = os.path.join(d, 'font.' + p['fmt']); lic = os.path.join(d, 'LICENSE.txt')
    try:
        if not os.path.exists(src): charger(p['src'], src)
        if not os.path.exists(lic): charger(p['lic'], lic)
    except Exception as e:
        bilan.append((p['slug'], 'téléchargement raté: ' + str(e))); continue
    texte_lic = open(lic, encoding='utf-8', errors='replace').read()
    # un nom réservé se déclare dans l'en-tête de copyright, avant le texte de la licence
    entete = re.split(r'This Font Software is licensed', texte_lic, maxsplit=1)[0]
    if re.search(r'Reserved Font Name', entete, re.I):
        bilan.append((p['slug'], 'nom réservé déclaré : à renommer, écartée')); continue
    out_dir = os.path.join(RACINE, 'fonts', p['slug']); os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, p['slug'] + '.txt')
    if p['fmt'] == 'ttf':
        r = subprocess.run([sys.executable, '-I', os.path.join(ICI, 'ttf2hashfont.py'), src, out, '--license', p['license'], '--author', p['author']], capture_output=True, text=True)
    else:
        r = subprocess.run(['node', os.path.join(OUTIL, 'cli/hashfont.mjs'), 'import', src, '-o', out, '--license', p['license'], '--author', p['author']], capture_output=True, text=True)
    if r.returncode != 0 or not os.path.exists(out):
        shutil.rmtree(out_dir); bilan.append((p['slug'], 'conversion impossible: ' + (r.stderr or r.stdout).strip()[-160:])); continue
    # le nom affiché dans le fichier est celui de la fiche
    t = open(out, encoding='utf-8').read()
    t = re.sub(r'^name\s+.*$', 'name        ' + p['name'], t, count=1, flags=re.M)
    t = t.replace('\n\nname', f"\n// Converted to the hashfont format on {AUJ} from {p['source']}. Original license: {p['license']}, see LICENSE.txt.\n\nname", 1)
    open(out, 'w', encoding='utf-8').write(t)
    ck = subprocess.run(['node', os.path.join(OUTIL, 'cli/hashfont.mjs'), 'check', out], capture_output=True, text=True)
    if ck.returncode != 0:
        shutil.rmtree(out_dir); bilan.append((p['slug'], 'erreurs au contrôle')); continue
    shutil.copyfile(lic, os.path.join(out_dir, 'LICENSE.txt'))
    meta = dict(name=p['name'], author=p['author'], license=p['license'], commercial=p['commercial'],
                attribution=f"{p['name']} by {p['author']}, {ATTR.get(p['license'], p['license'])}",
                source=p['source'], original_format=p['fmt'].upper(), reserved_font_name=False,
                converted=AUJ, tags=p['tags'], added=AUJ)
    json.dump(meta, open(os.path.join(out_dir, 'font.json'), 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
    bilan.append((p['slug'], 'ok'))
for s, b in bilan: print(f'{s:24} {b}')
print(sum(1 for _, b in bilan if b == 'ok'), 'polices ajoutées sur', len(bilan))
