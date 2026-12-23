"""The batch engine: read each font from its source (a URL, a file, or a member of a zip or
tar archive, read in memory and never extracted by its own path), check the license, convert
it to the hashfont format, check it, and file it in fonts/<slug>/ with font.json.

A font whose OFL license declares a Reserved Font Name is refused, unless the entry gives it
a new name and says what it is based on (`based_on`): the OFL then allows the modified,
renamed version."""
import sys, os, json, subprocess, tarfile, zipfile, shutil, datetime, re, tempfile, gzip, urllib.request
ICI = os.path.dirname(os.path.abspath(__file__)); RACINE = os.path.dirname(ICI)
AUJ = datetime.date.today().isoformat()
ATTR = {'OFL-1.1': 'SIL Open Font License 1.1', 'MIT': 'MIT License', 'CC-BY-4.0': 'Creative Commons Attribution 4.0',
        'CC-BY-SA-4.0': 'Creative Commons Attribution-ShareAlike 4.0', 'Public domain': 'public domain', 'CC0-1.0': 'CC0 1.0',
        'BSD-2-Clause': 'BSD 2-Clause License', '0BSD': 'Zero-Clause BSD License', 'WTFPL': 'WTFPL'}

def F(slug, name, author, license, src, lic, source, fmt, tags, family=None, variant=None, notes=None, based_on=None, hauteur=None):
    return dict(slug=slug, name=name, author=author, license=license, src=src, lic=lic, source=source, fmt=fmt, tags=tags,
                family=family, variant=variant, notes=notes or [], based_on=based_on, hauteur=hauteur)

def charger(url, cache):
    os.makedirs(cache, exist_ok=True)
    f = os.path.join(cache, re.sub(r'[^A-Za-z0-9._-]+', '_', url)[-120:])
    if not os.path.exists(f):
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'hashfont-library-builder'}), timeout=120) as r, open(f, 'wb') as o:
            shutil.copyfileobj(r, o)
    return open(f, 'rb').read()

def lire(spec, DL):
    kind, *rest = spec
    cache = os.path.join(DL, 'cache')
    if kind == 'file': return open(os.path.join(DL, rest[0]), 'rb').read()
    if kind == 'url': return charger(rest[0], cache)
    if kind == 'gz': return gzip.decompress(charger(rest[0], cache))
    if kind == 'text': return rest[0].encode()
    if kind == 'cat': return b'\n\n'.join(lire(s, DL) for s in rest)
    arc = rest[0] if not rest[0].startswith('http') else charger(rest[0], cache)
    if kind == 'zipdir':
        # every file under a folder of the archive, one after the other with its name: the notices of merged fonts
        import io
        z = zipfile.ZipFile(io.BytesIO(charger(rest[0], cache))) if rest[0].startswith('http') else zipfile.ZipFile(os.path.join(DL, rest[0]))
        noms = sorted(n for n in z.namelist() if n.startswith(rest[1]) and not n.endswith('/'))
        return '\n\n'.join(f'{n}\n\n' + z.read(n).decode('utf-8', 'replace') for n in noms).encode()
    if kind == 'zip':
        import io
        z = zipfile.ZipFile(io.BytesIO(arc)) if isinstance(arc, bytes) else zipfile.ZipFile(os.path.join(DL, arc))
        return z.read(rest[1])
    if kind == 'tar':
        import io
        t = tarfile.open(fileobj=io.BytesIO(arc)) if isinstance(arc, bytes) else tarfile.open(os.path.join(DL, arc))
        return t.extractfile(rest[1]).read()
    raise ValueError(kind)

def hex_vers_bdf(octets, nom, H):
    """GNU Unifont .hex (code point: bitmap in hex) to BDF, rows of H pixels."""
    glyphes = []
    for l in octets.decode('ascii', 'replace').splitlines():
        m = re.match(r'^([0-9A-Fa-f]{4,6}):([0-9A-Fa-f]+)$', l.strip())
        if not m: continue
        cp, h = int(m.group(1), 16), m.group(2)
        w = len(h) * 4 // H
        if w * H != len(h) * 4 or w == 0: continue
        nb = (w + 7) // 8 * 2
        rangs = [h[i * w // 4:(i + 1) * w // 4] for i in range(H)]
        glyphes.append((cp, w, [(r + '0' * (nb - len(r))).upper() for r in rangs]))
    D = max(1, H // 8); A = H - D
    s = [f'STARTFONT 2.1', f'FONT -{nom}', f'SIZE {H} 75 75', f'FONTBOUNDINGBOX {max(g[1] for g in glyphes)} {H} 0 {-D}',
         'STARTPROPERTIES 3', f'FAMILY_NAME "{nom}"', f'FONT_ASCENT {A}', f'FONT_DESCENT {D}', 'ENDPROPERTIES', f'CHARS {len(glyphes)}']
    for cp, w, rangs in glyphes:
        s += [f'STARTCHAR U+{cp:04X}', f'ENCODING {cp}', f'SWIDTH {w * 125} 0', f'DWIDTH {w} 0', f'BBX {w} {H} 0 {-D}', 'BITMAP', *rangs, 'ENDCHAR']
    return ('\n'.join(s + ['ENDFONT']) + '\n').encode()

def une(p, DL, OUTIL):
    """Convert one font; returns (slug, outcome)."""
    if True:
        out_dir = os.path.join(RACINE, 'fonts', p['slug'])
        if os.path.exists(os.path.join(out_dir, 'font.json')): return (p['slug'], 'déjà là')
        try:
            octets = lire(p['src'], DL)
            lic = lire(p['lic'], DL).decode('utf-8', 'replace')
        except Exception as e:
            return (p['slug'], 'lecture ratée: ' + str(e)[:120])
        entete = re.split(r'This Font Software is licensed|PREAMBLE', lic, maxsplit=1, flags=re.I)[0]
        # a declared name follows the phrase; template placeholders like <Reserved Font Name> do not count
        rfn = re.search(r'Reserved Font Names?\s*["\u201c\w]', re.sub(r'<[^>]*>', '', entete), re.I)
        if rfn and not p['based_on']:
            return (p['slug'], 'nom réservé déclaré : à renommer, écartée')
        if p['based_on'] and re.search(re.escape(p['name'].split()[0]), entete, re.I):
            return (p['slug'], 'le nouveau nom reprend le nom réservé, écartée')
        if p.get('avant'): octets = p['avant'](octets)
        tmp = tempfile.mkdtemp(dir=DL)
        fmt = p['fmt']
        if fmt == 'hex':
            octets = hex_vers_bdf(octets, p['name'], p['hauteur']); fmt = 'bdf'
        src = os.path.join(tmp, 'font.' + ('png' if fmt == 'png' else fmt))
        open(src, 'wb').write(octets)
        os.makedirs(out_dir, exist_ok=True)
        out = os.path.join(out_dir, p['slug'] + '.txt')
        if fmt in ('ttf', 'otf'):
            r = subprocess.run([sys.executable, '-I', os.path.join(ICI, 'ttf2hashfont.py'), src, out, '--license', p['license'], '--author', p['author'], *p.get('args', [])], capture_output=True, text=True)
        else:
            r = subprocess.run(['node', os.path.join(OUTIL, 'cli/hashfont.mjs'), 'import', src, '-o', out, '--license', p['license'], '--author', p['author'], *p.get('args', [])], capture_output=True, text=True)
        shutil.rmtree(tmp)
        if r.returncode != 0 or not os.path.exists(out):
            shutil.rmtree(out_dir); return (p['slug'], 'conversion impossible: ' + (r.stderr or r.stdout).strip()[-140:])
        t = open(out, encoding='utf-8').read()
        t = re.sub(r'^name\s+.*$', 'name        ' + p['name'], t, count=1, flags=re.M)
        note = f"// Converted to the hashfont format on {AUJ} from {p['source']}. Original license: {p['license']}, see LICENSE.txt."
        if p['based_on']:
            note += f"\n// Renamed {p['name']}: the original font, {p['based_on']['name']}, declares a Reserved Font Name, which the SIL Open Font License keeps for the original."
        # the first comment line of an import names the original font: drop it for a renamed font
        if p['based_on']: t = re.sub(r'^//[^\n]*imported from[^\n]*\n', '', t, count=1)
        t = t.replace('\n\nname', '\n' + note + '\n\nname', 1) if '\n\nname' in t else note + '\n\n' + t
        open(out, 'w', encoding='utf-8').write(t)
        ck = subprocess.run(['node', os.path.join(OUTIL, 'cli/hashfont.mjs'), 'check', out], capture_output=True, text=True)
        if ck.returncode != 0:
            shutil.rmtree(out_dir); return (p['slug'], 'erreurs au contrôle: ' + ck.stdout.strip()[:120])
        licence = lic + ''.join('\n\n---------------------------------------------\n\n' + lire(n, DL).decode('utf-8', 'replace') for n in p['notes'])
        open(os.path.join(out_dir, 'LICENSE.txt'), 'w', encoding='utf-8').write(licence)
        base = f", based on {p['based_on']['name']}" if p['based_on'] else ''
        meta = dict(name=p['name'], author=p['author'], license=p['license'], commercial=True,
                    attribution=f"{p['name']} by {p['author']}{base}, {ATTR.get(p['license'], p['license'])}" + (', converted to the hashfont format' if p['license'].startswith('CC-BY') else ''),
                    source=p['source'], original_format=p['fmt'].upper(), reserved_font_name=bool(p['based_on']),
                    converted=AUJ, tags=p['tags'], added=AUJ)
        if p['based_on']: meta['based_on'] = p['based_on']
        if p['family']: meta['family'] = p['family']
        if p['variant']: meta['variant'] = p['variant']
        json.dump(meta, open(os.path.join(out_dir, 'font.json'), 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
        print(f"{p['slug']:30} ok", flush=True)
        return (p['slug'], 'ok')

def traiter(P, DL, OUTIL, travailleurs=3):
    from concurrent.futures import ThreadPoolExecutor
    # the downloads first, one at a time (shared cache), then the conversions in parallel
    for p in P:
        for spec in (p['src'], p['lic']):
            try: lire(spec, DL)
            except Exception: pass
    with ThreadPoolExecutor(travailleurs) as ex:
        bilan = list(ex.map(lambda p: une(p, DL, OUTIL), P))
    for s, b in bilan:
        if b != 'ok': print(f'{s:30} {b}')
    print(sum(1 for _, b in bilan if b == 'ok'), 'polices ajoutées sur', len(bilan))
