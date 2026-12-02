"""Lot 8 (research of 2 December 2026, docs/BIBLIOTHEQUE-LOT8.md in the hashfont repo):
Japanese (Shinonome, M+ bitmap, k8x12, DotGothic16, MaruMinya, NegaTape, NegaClip),
Korean (Baekmuk, Moeum from Neo Dunggeunmo), Chinese (Efont Unicode, GB Song and Fangsong,
Abacus 11 from Cubic 11), Arabic (Newspaper), and Latin (Matrix, Fairfax, Micro Misc).

Old X11 fonts number their glyphs in national encodings (JIS X 0208, KS X 1001, GB 2312,
JIS X 0201): they are renumbered in Unicode here, and the Latin and ideographic halves of a
size are merged into one font, the first file winning where both draw a character.
    python3 -I tools/lot8.py <download-dir> <path-to-hashfont>"""
import sys, os, re, io, tarfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter, lire
DL, OUTIL = sys.argv[1], sys.argv[2]
GH = 'https://raw.githubusercontent.com/'
DEB = 'https://deb.debian.org/debian/pool/main/x/'
XORG = 'https://xorg.freedesktop.org/archive/individual/font/'
OFL = 'OFL-1.1'

# ---------- national encodings to Unicode ----------
def unicode_de(reg, e):
    reg = reg.upper()
    try:
        if 'JISX0208' in reg: return ord(bytes([(e >> 8) | 0x80, (e & 0xFF) | 0x80]).decode('euc_jp'))
        if 'KSX1001' in reg or 'KSC5601' in reg: return ord(bytes([(e >> 8) | 0x80, (e & 0xFF) | 0x80]).decode('euc_kr'))
        if 'GB2312' in reg: return ord(bytes([(e >> 8) | 0x80, (e & 0xFF) | 0x80]).decode('gb2312'))
        if 'JISX0201' in reg: return 0xFF61 + e - 0xA1 if 0xA1 <= e <= 0xDF else None
    except (UnicodeDecodeError, TypeError, ValueError):
        return None
    return e if e >= 0 else None

def morceaux(octets):
    s = octets.decode('latin1')
    entete = s[:s.find('STARTCHAR')]
    reg = (re.search(r'^CHARSET_REGISTRY\s+"?([^"\n]*)', entete, re.M) or [None, ''])[1]
    blocs = re.findall(r'STARTCHAR.*?ENDCHAR', s, re.S)
    return entete, reg, blocs

def fusion(*parts, nom):
    """Read each part (spec, filter), renumber in Unicode, merge (first wins), measure the real
    ascent and descent so no glyph is cut, and write one Unicode BDF."""
    def avant(_):
        glyphes, entete0 = {}, None
        for spec, garde in parts:
            entete, reg, blocs = morceaux(lire(spec, DL))
            entete0 = entete0 or entete
            for b in blocs:
                m = re.search(r'^ENCODING\s+(-?\d+)', b, re.M)
                if not m: continue
                cp = unicode_de(reg, int(m.group(1)))
                if cp is None or cp in glyphes or (garde and not garde(int(m.group(1)))): continue
                glyphes[cp] = re.sub(r'^ENCODING\s+-?\d+', f'ENCODING {cp}', b, count=1, flags=re.M)
        asc = desc = 0
        for b in glyphes.values():
            w, h, xo, yo = map(int, re.search(r'^BBX\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)', b, re.M).groups())
            asc, desc = max(asc, h + yo), max(desc, -yo)
        tete = re.sub(r'^(FONT_ASCENT|FONT_DESCENT|CHARSET_REGISTRY|CHARSET_ENCODING|FAMILY_NAME|CHARS)\b.*\n', '', entete0, flags=re.M)
        tete = tete.replace('ENDPROPERTIES', f'FONT_ASCENT {asc}\nFONT_DESCENT {desc}\nCHARSET_REGISTRY "ISO10646"\nCHARSET_ENCODING "1"\nFAMILY_NAME "{nom}"\nENDPROPERTIES')
        tete = re.sub(r'^STARTPROPERTIES\s+\d+', lambda _: 'STARTPROPERTIES ' + str(len(re.findall(r'^\w+ ', tete.split('STARTPROPERTIES')[1].split('ENDPROPERTIES')[0], re.M))), tete, flags=re.M)
        return (tete + f'CHARS {len(glyphes)}\n' + '\n'.join(glyphes[k] for k in sorted(glyphes)) + '\nENDFONT\n').encode('latin1')
    return avant

def un(spec, nom):
    """A single BDF, renumbered in Unicode."""
    return fusion((spec, None), nom=nom)

def efont(sources, H, nom, D=2):
    """Efont Unicode is published as .hex sources merged at build time, the latter winning:
    merge them, then write a BDF with rows of H pixels and D rows under the baseline."""
    def avant(_):
        g = {}
        for spec in sources:
            for l in lire(spec, DL).decode('ascii', 'replace').splitlines():
                m = re.match(r'^([0-9A-Fa-f]{4,6}):([0-9A-Fa-f]+)$', l.strip())
                if m: g[int(m.group(1), 16)] = m.group(2).upper()
        s, n = [], 0
        for cp in sorted(g):
            h = g[cp]; w = len(h) * 4 // H
            if w == 0 or w * H != len(h) * 4 or cp < 32: continue
            nb = len(h) // H
            s += [f'STARTCHAR U+{cp:04X}', f'ENCODING {cp}', f'SWIDTH {w * 125} 0', f'DWIDTH {w} 0', f'BBX {w} {H} 0 {-D}', 'BITMAP', *[h[i * nb:(i + 1) * nb] for i in range(H)], 'ENDCHAR']; n += 1
        tete = ['STARTFONT 2.1', f'FONT -efont-{nom}', f'SIZE {H} 75 75', f'FONTBOUNDINGBOX {2 * H} {H} 0 {-D}', 'STARTPROPERTIES 4',
                f'FAMILY_NAME "{nom}"', f'FONT_ASCENT {H - D}', f'FONT_DESCENT {D}', 'CHARSET_REGISTRY "ISO10646"', 'ENDPROPERTIES', f'CHARS {n}']
        return ('\n'.join(tete + s + ['ENDFONT']) + '\n').encode()
    return avant

def texte_tar(url, membre, codec):
    """A notice inside an archive, decoded from its own encoding (Shinonome's is EUC-JP)."""
    t = tarfile.open(fileobj=io.BytesIO(lire(('url', url), DL)))
    return t.extractfile(membre).read().decode(codec, 'replace')

P = []
def ajout(p, avant=None):
    if avant: p['avant'] = avant
    P.append(p)

# ---------- Shinonome: Japanese, public domain ----------
SH = DEB + 'xfonts-shinonome/xfonts-shinonome_0.9.11.orig.tar.gz'
sh = lambda f: ('tar', SH, f'xfonts-shinonome-0.9.11/bdf/{f}.bdf')
SH_LIC = ('text', 'Shinonome fonts, The Electronic Font Open Laboratory (/efont/), 2001. http://openlab.ring.gr.jp/efont/shinonome/\n'
          'All font data, documents and scripts in the archive are provided in the Public Domain. As waiving copyright is not possible under Japanese law, '
          'the authors listed in AUTHORS declare that they will not exercise their rights, which makes the fonts public domain in practice. '
          'Free modification, conversion to other formats, embedding and redistribution are allowed. Everything is provided without any warranty.\n\n'
          'Original notice (Japanese):\n\n' + texte_tar(SH, 'xfonts-shinonome-0.9.11/LICENSE', 'euc_jp'))
kana = lambda e: 0xA1 <= e <= 0xDF
for t, lat, kan, var, wid in [(12, 'shnm6x12a', 'shnmk12', '12', '6x12'), (14, 'shnm7x14a', 'shnmk14', '14', '7x14'), (16, 'shnm8x16a', 'shnmk16', '16', '8x16'),
                              (12, 'shnm6x12ab', 'shnmk12b', '12 Bold', '6x12'), (14, 'shnm7x14ab', 'shnmk14b', '14 Bold', '7x14'), (16, 'shnm8x16ab', 'shnmk16b', '16 Bold', '8x16'),
                              (12, 'shnm6x12a', 'shnmk12min', 'Mincho 12', '6x12'), (14, 'shnm7x14a', 'shnmk14min', 'Mincho 14', '7x14'), (12, 'shnm6x12a', 'shnmk12maru', 'Maru 12', '6x12')]:
    rk = lat.replace('a', 'r', 1) if lat.endswith('a') else lat[:-2] + 'rb'
    slug = 'shinonome-' + var.lower().replace(' ', '-')
    ajout(F(slug, f'Shinonome {var}', 'The Electronic Font Open Laboratory (/efont/)', 'Public domain', sh(kan), SH_LIC,
            'http://openlab.ring.gr.jp/efont/shinonome/', 'bdf', ['cjk', 'monospace', 'bold'] if 'Bold' in var else ['cjk', 'monospace'], 'Shinonome', var),
          fusion((sh(lat), None), (sh(rk), kana), (sh(kan), None), nom=f'Shinonome {var}'))

# ---------- M+ bitmap fonts: Japanese and Latin ----------
MP = DEB + 'xfonts-mplus/xfonts-mplus_2.2.4.orig.tar.xz'
mp = lambda f: ('tar', MP, f"xfonts-mplus-2.2.4/fonts_{'j' if '_j' in f else 'e'}/{f}.bdf")
MP_LIC = ('tar', MP, 'xfonts-mplus-2.2.4/LICENSE_E')
for slug, var, parts, tags in [('10', '10', ['mplus_f10r', 'mplus_j10r'], ['cjk', 'monospace']), ('12', '12', ['mplus_f12r', 'mplus_j12r'], ['cjk', 'monospace']),
                               ('10-bold', '10 Bold', ['mplus_f10b'], ['monospace', 'bold']), ('12-bold', '12 Bold', ['mplus_f12b'], ['monospace', 'bold']),
                               ('sans-10', 'Sans 10', ['mplus_h10r'], ['ui']), ('sans-10-bold', 'Sans 10 Bold', ['mplus_h10b'], ['ui', 'bold']),
                               ('sans-12', 'Sans 12', ['mplus_h12r'], ['ui']), ('sans-12-bold', 'Sans 12 Bold', ['mplus_h12b'], ['ui', 'bold']),
                               ('system-10', 'System 10', ['mplus_s10r'], ['ui']), ('system-10-bold', 'System 10 Bold', ['mplus_s10b'], ['ui', 'bold']),
                               ('cube-6', 'Cube 6', ['mplus_q06r'], ['small', 'display'])]:
    ajout(F('mplus-bitmap-' + slug, f'M+ Bitmap {var}', 'Coji Morishita (M+ FONTS PROJECT)', 'M+ License', mp(parts[-1]), MP_LIC,
            'https://mplusfonts.github.io/', 'bdf', tags, 'M+ Bitmap', var),
          fusion(*[(mp(x), None) for x in parts], nom=f'M+ Bitmap {var}'))

# ---------- k8x12: Japanese 8x12, Num Kadoma ----------
K8 = 'https://littlelimit.net/arc/k8x12/k8x12_bdf_2021-05-05.zip'
for f, v in [('k8x12', 'Regular'), ('k8x12L', 'L'), ('k8x12S', 'S')]:
    P.append(F(f.lower(), f, 'Num Kadoma', 'k8x12 license', ('zip', K8, f'{f}.bdf'),
               ('cat', ('text', 'k8x12, Copyright (C) Num Kadoma. https://littlelimit.net/k8x12.htm\nThese fonts are free software. Unlimited permission is granted to use, copy, and distribute them, with or without modification, either commercially or noncommercially. THESE FONTS ARE PROVIDED "AS IS" WITHOUT WARRANTY (https://littlelimit.net/font.htm). The original manual follows.\n'), ('zip', K8, 'k8x12.txt')),
               'https://littlelimit.net/k8x12.htm', 'bdf', ['cjk', 'monospace'], 'k8x12', v))

# ---------- Baekmuk: Korean, Kim Jeong-Hwan ----------
BK = DEB + 'xfonts-baekmuk/xfonts-baekmuk_2.2.orig.tar.gz'
BK_LIC = ('cat', ('text', 'Baekmuk Batang, Baekmuk Dotum, Baekmuk Gulim, and Baekmuk Headline are registered trademarks owned by Kim Jeong-Hwan.\n'), ('tar', BK, 'baekmuk-bdf-2.2/COPYRIGHT'))
for fam, f, tailles in [('Batang', 'batang', [12, 16, 24]), ('Dotum', 'dotum', [12, 16, 24]), ('Gulim', 'gulim', [12, 16, 24]), ('Headline', 'hline', [16, 24])]:
    for t in tailles:
        spec = ('tar', BK, f'baekmuk-bdf-2.2/bdf/{f}{t}.bdf')
        ajout(F(f'baekmuk-{fam.lower()}-{t}', f'Baekmuk {fam} {t}', 'Kim Jeong-Hwan', 'Baekmuk license', spec, BK_LIC,
                'https://kldp.net/baekmuk/', 'bdf', ['cjk'], f'Baekmuk {fam}', f'{t} px'), un(spec, f'Baekmuk {fam} {t}'))

# ---------- Chinese: GB Song and Fangsong (X11 isas-misc), Efont Unicode ----------
IS = XORG + 'font-isas-misc-1.0.4.tar.xz'
for f, nom, fam in [('gb16st', 'GB Song 16', 'GB Song'), ('gb24st', 'GB Song 24', 'GB Song'), ('gb16fs', 'GB Fangsong 16', 'GB Fangsong')]:
    spec = ('tar', IS, f'font-isas-misc-1.0.4/{f}.bdf')
    ajout(F(nom.lower().replace(' ', '-'), nom, 'Institute of Software, Academia Sinica', 'ISAS license', spec, ('tar', IS, 'font-isas-misc-1.0.4/COPYING'),
            'https://gitlab.freedesktop.org/xorg/font/isas-misc', 'bdf', ['cjk'], fam, nom.split()[-1] + ' px'), un(spec, nom))
EF = DEB + 'xfonts-efont-unicode/xfonts-efont-unicode_0.4.2.orig.tar.bz2'
ef = lambda f: ('tar', EF, f'efont-unicode-bdf-0.4.2-src/{f}.hex')
EF_LIC = ('cat', ('tar', EF, 'efont-unicode-bdf-0.4.2-src/COPYRIGHT'), ('tar', EF, 'efont-unicode-bdf-0.4.2-src/README'))
for H, full, half in [(16, ['ind16_uni', 'taipei16_uni', 'gb16fs_uni', 'dotum16_uni', 'jiskan16-2000-1_uni', 'jiskan16-2000-2_uni', 'shinonome16_uni', 'f16_add'],
                       ['lao16-mule_uni', 'thai16_uni', '8x13', 'etl16-unicode', 'h16_add']),
                      (14, ['dotum14_uni', 'K14-1_uni', 'K14-2_uni', 'shinonome14_uni', 'f14_add'], ['lao14-mule_uni', 'thai14_uni', '7x14', 'etl14-unicode', 'h14_add']),
                      (12, ['gulim12_uni', 'K12-1_uni', 'K12-2_uni', 'shinonome12_uni'], ['6x12', 'h12_add'])]:
    srcs = [ef(x) for x in full + half]
    ajout(F(f'efont-unicode-{H}', f'Efont Unicode {H}', 'The Electronic Font Open Laboratory (/efont/)', 'BSD-3-Clause', srcs[0], EF_LIC,
            'http://openlab.ring.gr.jp/efont/unicode/', 'bdf', ['cjk', 'multiscript'], 'Efont Unicode', f'{H} px'), efont(srcs, H, f'Efont Unicode {H}'))

# ---------- Arabic and a tiny Latin (X11) ----------
AR = XORG + 'font-arabic-misc-1.0.4.tar.xz'
P.append(F('newspaper-arabic-24', 'Newspaper Arabic 24', 'Computing Research Labs, New Mexico State University', 'MIT', ('tar', AR, 'font-arabic-misc-1.0.4/arabic24.bdf'),
           ('tar', AR, 'font-arabic-misc-1.0.4/COPYING'), 'https://gitlab.freedesktop.org/xorg/font/arabic-misc', 'bdf', ['multiscript'], 'Newspaper Arabic', '24 px'))
MI = XORG + 'font-micro-misc-1.0.4.tar.xz'
P.append(F('micro-misc', 'Micro Misc', 'X Consortium contributors', 'Public domain', ('tar', MI, 'font-micro-misc-1.0.4/micro.bdf'),
           ('cat', ('text', 'micro.bdf from the X Window System (font-micro-misc). The copyright notice of the package reads:\n'), ('tar', MI, 'font-micro-misc-1.0.4/COPYING')),
           'https://gitlab.freedesktop.org/xorg/font/micro-misc', 'bdf', ['small', 'display'], 'Micro Misc', '5 px'))

# ---------- Matrix: LED matrix fonts, trip5, MIT ----------
for serie, f, v in [('6', 'MatrixChunky6', 'Chunky 6'), ('6', 'MatrixChunky6X', 'Chunky 6 X'), ('6', 'MatrixLight6', 'Light 6'), ('6', 'MatrixLight6X', 'Light 6 X'),
                    ('8', 'MatrixChunky8', 'Chunky 8'), ('8', 'MatrixChunky8X', 'Chunky 8 X'), ('8', 'MatrixChunky8x6', 'Chunky 8x6'),
                    ('8', 'MatrixLight8', 'Light 8'), ('8', 'MatrixLight8X', 'Light 8 X'), ('8', 'MatrixLight8x6', 'Light 8x6')]:
    P.append(F('matrix-' + v.lower().replace(' ', '-'), f'Matrix {v}', 'Trip5', 'MIT', ('url', GH + f'trip5/Matrix-Fonts/main/{serie}-series/{f}.bdf'),
               ('url', GH + 'trip5/Matrix-Fonts/main/LICENSE'), 'https://github.com/trip5/Matrix-Fonts', 'bdf', ['display', 'small', 'bold'] if 'Chunky' in v else ['display', 'small'], 'Matrix', v))

# ---------- TrueType fonts drawn on a pixel grid ----------
P += [F('dotgothic16', 'DotGothic16', 'Fontworks', OFL, ('url', GH + 'fontworks-fonts/DotGothic16/master/fonts/ttf/DotGothic16-Regular.ttf'),
        ('url', GH + 'google/fonts/main/ofl/dotgothic16/OFL.txt'), 'https://github.com/fontworks-fonts/DotGothic16', 'ttf', ['cjk', 'ui'], 'DotGothic16', '16 px'),
      F('maruminya-12', 'MaruMinya 12', 'hicc', OFL, ('url', GH + 'hicchicc/x12y12pxMaruMinya/main/fonts/ttf/x12y12pxMaruMinya.ttf'),
        ('url', GH + 'hicchicc/x12y12pxMaruMinya/main/OFL.txt'), 'https://github.com/hicchicc/x12y12pxMaruMinya', 'ttf', ['cjk', 'ui'], 'MaruMinya', '12 px'),
      # its rounded corners sit on half pixels: the grid is given (1200 units per em, 12 pixels)
      F('negatape', 'NegaTape', 'hicc', OFL, ('url', GH + 'hicchicc/x5y8pxNegaTape/main/fonts/ttf/x5y8pxNegaTape.ttf'),
        ('url', GH + 'hicchicc/x5y8pxNegaTape/main/OFL.txt'), 'https://github.com/hicchicc/x5y8pxNegaTape', 'ttf', ['display', 'small', 'cjk'], 'NegaTape', '8 px'),
      F('negaclip', 'NegaClip', 'hicc', OFL, ('url', GH + 'hicchicc/x5y8pxNegaClip/main/fonts/ttf/x5y8pxNegaClip.ttf'),
        ('url', GH + 'hicchicc/x5y8pxNegaClip/main/OFL.txt'), 'https://github.com/hicchicc/x5y8pxNegaClip', 'ttf', ['display', 'small', 'cjk'], 'NegaClip', '8 px'),
      # Neo Dunggeunmo reserves its names: the converted version is renamed, as the OFL asks
      F('moeum', 'Moeum', 'Eunbin Jeong (Dalgona)', OFL, ('url', 'https://github.com/neodgm/neodgm/releases/download/v1.601/neodgm.ttf'),
        ('url', GH + 'neodgm/neodgm/main/LICENSE.txt'), 'https://github.com/neodgm/neodgm', 'ttf', ['cjk', 'ui'], 'Moeum', 'Regular',
        based_on={'name': 'Neo Dunggeunmo', 'author': 'Eunbin Jeong (Dalgona)', 'source': 'https://github.com/neodgm/neodgm'}),
      F('moeum-code', 'Moeum Code', 'Eunbin Jeong (Dalgona)', OFL, ('url', 'https://github.com/neodgm/neodgm/releases/download/v1.601/neodgm_code.ttf'),
        ('url', GH + 'neodgm/neodgm/main/LICENSE.txt'), 'https://github.com/neodgm/neodgm', 'ttf', ['cjk', 'monospace', 'terminal'], 'Moeum', 'Code',
        based_on={'name': 'Neo Dunggeunmo Code', 'author': 'Eunbin Jeong (Dalgona)', 'source': 'https://github.com/neodgm/neodgm'}),
      # Cubic 11's README reserves "Cubic" and its Chinese name; renamed by prudence
      F('abacus-11', 'Abacus 11', 'ACh-K', OFL, ('url', GH + 'ACh-K/Cubic-11/main/fonts/ttf/Cubic_11.ttf'),
        ('url', GH + 'ACh-K/Cubic-11/main/OFL.txt'), 'https://github.com/ACh-K/Cubic-11', 'ttf', ['cjk', 'ui'], 'Abacus 11', 'Regular',
        based_on={'name': 'Cubic 11', 'author': 'ACh-K', 'source': 'https://github.com/ACh-K/Cubic-11'})]
FX = 'https://www.kreativekorp.com/swdownload/fonts/relaybm/fairfax.zip'
for f, v, tags in [('Fairfax', 'Regular', ['ui', 'multiscript']), ('FairfaxBold', 'Bold', ['ui', 'multiscript', 'bold']), ('FairfaxItalic', 'Italic', ['ui', 'multiscript']),
                   ('FairfaxSerif', 'Serif', ['ui', 'multiscript']), ('FairfaxSM', 'SM', ['ui', 'multiscript']), ('FairfaxSMBold', 'SM Bold', ['ui', 'multiscript', 'bold']),
                   ('FairfaxSMItalic', 'SM Italic', ['ui', 'multiscript']), ('FairfaxHax', 'Hax', ['terminal', 'monospace', 'multiscript'])]:
    P.append(F('fairfax-' + v.lower().replace(' ', '-'), 'Fairfax' if v == 'Regular' else f'Fairfax {v}', 'Rebecca Bettencourt (Kreative Software)', OFL, ('zip', FX, f'{f}.ttf'),
               ('url', GH + 'kreativekorp/open-relay/master/Fairfax/OFL.txt'), 'https://github.com/kreativekorp/open-relay/tree/master/Fairfax', 'ttf', tags, 'Fairfax', v))
for p in P:
    if p['slug'] == 'maruminya-12': p['args'] = ['--unit', '100']
# DotGothic16 is left out: its stems are 74 units on a 62.5 grid, not drawn on whole pixels
P = [p for p in P if p['slug'] != 'dotgothic16']
traiter(P, DL, OUTIL)
