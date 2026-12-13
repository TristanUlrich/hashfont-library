"""Lot 12 (13 December 2026): three old Japanese X11 bitmap fonts in the public domain, read
from the original archives kept by Debian (the authors' sites are gone).

- Ayu (Chisato Yamauchi, After X-TT Project): 18 dots Mincho and Gothic, 20 dots Gothic.
  README.txt: "Ayu ビットマップフォントは public domain です。商用/非商用利用、あらゆる改変、
  複製、再配布は自由です。" (public domain; any use, change, copy and redistribution is free).
- Kappa 20dot (KANOU Hiroki): 20 dots Mincho, medium and bold. README: public domain, no
  warranty; anyone may change it and convert its format.
- Marumoji 14 (rounded letters): maru14 by K. Odajima (Marumoji club), "public domain font from
  Japan"; its half-width letters 7x14maru and 7x14rkmr by K. Shirakami (PFU) under a permissive
  licence (use, copy, modify, distribute and sell, keep the notice): the stricter of the two is
  named, HPND.

Each size is split by its authors into a Latin half (ISO 8859-1), a kana half (JIS X 0201) and
kanji (JIS X 0208): they are renumbered in Unicode and merged, the first file winning.
JIS X 0201 also has a Roman half, read as ASCII except 0x5C (yen sign) and 0x7E (overline).
    python3 -I tools/lot12.py <download-dir> <path-to-hashfont>
with in <download-dir>/deb the archives of https://deb.debian.org/debian/pool/main/x/:
    xfonts-ayu_1.7a.orig.tar.xz, xfonts-kappa20_0.396.orig.tar.xz, xfonts-marumoji_0.2.orig.tar.gz"""
import sys, os, re, gzip, tarfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter, lire
DL, OUTIL = sys.argv[1], sys.argv[2]
DEB = 'https://deb.debian.org/debian/pool/main/x/'

def unicode_de(reg, e):
    reg = reg.upper()
    try:
        if 'JISX0208' in reg: return ord(bytes([(e >> 8) | 0x80, (e & 0xFF) | 0x80]).decode('euc_jp'))
        if 'JISX0201' in reg:
            if 0xA1 <= e <= 0xDF: return 0xFF61 + e - 0xA1
            if e == 0x5C: return 0xA5
            if e == 0x7E: return 0x203E
            return e if 0x20 <= e < 0x7F else None
    except (UnicodeDecodeError, TypeError, ValueError):
        return None
    return e if e >= 0 else None

def gz(spec):
    return ('gzbytes', spec)

def octets(spec):
    if spec[0] == 'gzbytes': return gzip.decompress(lire(spec[1], DL))
    return lire(spec, DL)

def fusion(*specs, nom):
    """Renumber each part in Unicode, merge (first wins), measure the real ascent and descent."""
    def avant(_):
        glyphes, entete0 = {}, None
        for spec in specs:
            s = octets(spec).decode('latin1')
            entete = s[:s.find('STARTCHAR')]
            reg = (re.search(r'^CHARSET_REGISTRY\s+"?([^"\n]*)', entete, re.M) or [None, ''])[1]
            if not reg: reg = (re.search(r'^FONT\s+\S*-([A-Za-z0-9.]+)-\d+\s*$', entete, re.M) or [None, 'ISO8859'])[1]
            entete0 = entete0 or entete
            for b in re.findall(r'STARTCHAR.*?ENDCHAR', s, re.S):
                m = re.search(r'^ENCODING\s+(-?\d+)', b, re.M)
                if not m: continue
                cp = unicode_de(reg, int(m.group(1)))
                if cp is None or cp in glyphes: continue
                glyphes[cp] = re.sub(r'^ENCODING\s+-?\d+', f'ENCODING {cp}', b, count=1, flags=re.M)
        asc = desc = 0
        for b in glyphes.values():
            w, h, xo, yo = map(int, re.search(r'^BBX\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)', b, re.M).groups())
            asc, desc = max(asc, h + yo), max(desc, -yo)
        tete = 'STARTFONT 2.1\n' + re.search(r'^FONT .*\n', entete0, re.M).group(0) + re.search(r'^SIZE .*\n', entete0, re.M).group(0)
        tete += re.search(r'^FONTBOUNDINGBOX .*\n', entete0, re.M).group(0)
        tete += f'STARTPROPERTIES 5\nFONT_ASCENT {asc}\nFONT_DESCENT {desc}\nCHARSET_REGISTRY "ISO10646"\nCHARSET_ENCODING "1"\nFAMILY_NAME "{nom}"\nENDPROPERTIES\n'
        return (tete + f'CHARS {len(glyphes)}\n' + '\n'.join(glyphes[k] for k in sorted(glyphes)) + '\nENDFONT\n').encode('latin1')
    return avant

def texte_japonais(spec, entete):
    return ('text', entete + octets(spec).decode('euc_jp', 'replace'))

P = []
AYU = 'deb/xfonts-ayu_1.7a.orig.tar.xz'
a = lambda f: ('tar', AYU, f'xfonts-ayu-1.7a/{f}.bdf')
LA = texte_japonais(('tar', AYU, 'xfonts-ayu-1.7a/README.txt'),
                    'Ayu bitmap fonts, by Chisato Yamauchi (After X-TT Project). Public domain: the README below says use, change, copy\n'
                    'and redistribution are free, commercial or not. Read from ' + DEB + 'xfonts-ayu/xfonts-ayu_1.7a.orig.tar.xz\n\n')
for slug, nom, variante, parts, tags in [
        ('ayu-18-mincho', 'Ayu 18 Mincho', '18 Mincho', ['9x18m', '9x18rkm', 'k18m'], ['cjk', 'serif', 'monospace']),
        ('ayu-18-gothic', 'Ayu 18 Gothic', '18 Gothic', ['9x18gm', '9x18grkm', 'k18gm'], ['cjk', 'monospace']),
        ('ayu-20-gothic', 'Ayu 20 Gothic', '20 Gothic', ['10x20gm', '10x20grkm', 'k20gm'], ['cjk', 'monospace'])]:
    p = F(slug, nom, 'Chisato Yamauchi', 'Public domain', a(parts[0]), LA, 'https://tracker.debian.org/pkg/xfonts-ayu', 'bdf', tags, 'Ayu', variante)
    p['avant'] = fusion(*[a(x) for x in parts], nom=nom); P.append(p)

KAP = 'deb/xfonts-kappa20_0.396.orig.tar.xz'
k = lambda f: ('tar', KAP, f'xfonts-kappa20-0.396/{f}.bdf')
LK = texte_japonais(('tar', KAP, 'xfonts-kappa20-0.396/README'),
                    'Kappa 20dot Fonts, by KANOU Hiroki. Summary of the agreement: public domain, and no warranty; anyone may change\n'
                    'the fonts and convert their format. Read from ' + DEB + 'xfonts-kappa20/xfonts-kappa20_0.396.orig.tar.xz\n\n')
for slug, nom, variante, parts, tags in [
        ('kappa-20', 'Kappa 20', 'Mincho', ['10x20rkm', 'k20m'], ['cjk', 'serif', 'monospace']),
        ('kappa-20-bold', 'Kappa 20 Bold', 'Mincho Bold', ['10x20rkb', 'k20b'], ['cjk', 'serif', 'monospace', 'bold'])]:
    p = F(slug, nom, 'KANOU Hiroki', 'Public domain', k(parts[0]), LK, 'https://tracker.debian.org/pkg/xfonts-kappa20', 'bdf', tags, 'Kappa 20', variante)
    p['avant'] = fusion(*[k(x) for x in parts], nom=nom); P.append(p)

MAR = 'deb/xfonts-marumoji_0.2.orig.tar.gz'
m = lambda f: gz(('tar', MAR, f'xmarufont-0.2.orig/{f}.bdf.gz'))
NOTE_M = ('Marumoji 14. Kanji (maru14.bdf, version 1.3): "Marumoji" font hacked by K. Odajima (Marumoji club), donated by\n'
          'H. Kagotani: public domain font from Japan. Half-width letters and kana (7x14maru, 7x14rkmr), designed by K. Shirakami\n'
          '(PFU), under the licence below. Read from ' + DEB + 'xfonts-marumoji/xfonts-marumoji_0.2.orig.tar.gz and its\n'
          'Debian copyright file https://metadata.ftp-master.debian.org/changelogs/main/x/xfonts-marumoji/stable_copyright\n\n'
          'Permission to  use,  copy,  modify,  distribute,  and  sell  this\nsoftware  and its documentation for any purpose is hereby granted\n'
          'without fee, provided that the above copyright notice  appear  in\nall  copies  and that both that copyright notice and this permis-\n'
          'sion notice appear in supporting documentation, and that the name\nof PFU not be used in advertising or publicity pertaining to dis-\n'
          'tribution of the software without specific, written prior permis-\nsion.  PFU makes no representations about the suitability of this\n'
          'software for any purpose.  It is provided "as is" without express\nor implied warranty.\n\n'
          'PFU DISCLAIMS ALL WARRANTIES WITH REGARD TO  THIS  SOFTWARE,  IN-\nCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN\n'
          'NO EVENT SHALL PFU BE LIABLE FOR ANY SPECIAL, INDIRECT OR  CONSE-\nQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF\n'
          'USE, DATA OR PROFITS, WHETHER IN AN ACTION  OF  CONTRACT,  NEGLI-\nGENCE  OR  OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION\n'
          'WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n\nOriginal designed by K.Shirakami <shira@pfu.fujitsu.co.jp>\n')
p = F('marumoji-14', 'Marumoji 14', 'K. Odajima and K. Shirakami', 'HPND', ('text', ''), ('text', NOTE_M),
      'https://tracker.debian.org/pkg/xfonts-marumoji', 'bdf', ['cjk', 'monospace'], 'Marumoji', '14')
p['avant'] = fusion(m('7x14maru'), m('7x14rkmr'), m('maru14'), nom='Marumoji 14'); P.append(p)
traiter(P, DL, OUTIL)
