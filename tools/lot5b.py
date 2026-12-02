"""Lot 5b: UW ttyp0 again. Its BDF sources number glyphs in the author's own encoding ("UW",
glyph names like LtSmlA); the archive's mgl/unicode.mgl table gives each name its Unicode code
point. The table is read here (the archive's own scripts are not run). The odd sizes (11, 13,
15, 17) are patches applied to other sizes by the author's installer: left out for now.
    python3 -I tools/lot5b.py <download-dir> <path-to-hashfont>"""
import sys, os, re, tarfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
T = 'ttyp0/uw-ttyp0-2.1.tar.gz'
table = tarfile.open(os.path.join(DL, T)).extractfile('uw-ttyp0-2.1/mgl/unicode.mgl').read().decode('latin-1')
CODE = {}
for nom, hexa in re.findall(r'PUT\s+(\S+)\s+0x([0-9A-Fa-f]+)', table):
    CODE.setdefault(nom, int(hexa, 16))

def unicode_(octets):
    """Rewrite ENCODING lines from glyph names, and declare the font as ISO 10646."""
    s = octets.decode('latin-1')
    s = s.replace('CHARSET_REGISTRY "UW"', 'CHARSET_REGISTRY "ISO10646"').replace('CHARSET_ENCODING "Fontspecific"', 'CHARSET_ENCODING "1"')
    def car(m):
        nom, corps = m.group(1), m.group(2)
        cp = CODE.get(nom, -1)
        return f'STARTCHAR {nom}\n' + re.sub(r'^ENCODING .*$', f'ENCODING {cp}', corps, count=1, flags=re.M)
    s = re.sub(r'STARTCHAR (\S+)\n(.*?ENDCHAR)', car, s, flags=re.S)
    return s.encode('latin-1')

P = []
for t, styles in [('12', ['', 'b']), ('14', ['', 'b']), ('16', ['', 'b', 'i']), ('18', ['', 'b', 'i']), ('22', ['', 'b'])]:
    for suf in styles:
        v = {'': '', 'b': ' Bold', 'i': ' Italic'}[suf]
        p = F(f'uw-ttyp0-{t}{"-bold" if suf == "b" else "-italic" if suf == "i" else ""}', f'UW ttyp0 {t}{v}', 'Uwe Waldmann', 'TTYP0',
              ('tar', T, f'uw-ttyp0-2.1/bdf/t0-{t}{suf}.bdf'), ('tar', T, 'uw-ttyp0-2.1/LICENSE'), 'https://people.mpi-inf.mpg.de/~uwe/misc/uw-ttyp0/', 'bdf',
              ['terminal', 'monospace', 'multiscript'] + (['bold'] if suf == 'b' else []), 'UW ttyp0', f'{t}{v}')
        p['avant'] = unicode_
        P.append(p)
traiter(P, DL, OUTIL)
