"""Lot 4: the fonts with a Reserved Font Name, renamed; more sizes of TakWolf's fonts; Curie,
Unixel, Unscii, Unifont, the Asian and oblique X11 fixed fonts, and the IBM PC compatible
fonts of the Oldschool PC Font Pack that have no PxPlus version.
    python3 -I tools/lot4.py <download-dir> <path-to-hashfont>"""
import sys, os, re, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
OFL = 'OFL-1.1'
GH = 'https://raw.githubusercontent.com/'
P = []

# Renamed: the OFL keeps a Reserved Font Name for the original, so the converted font gets a new one
TER = 'https://sourceforge.net/projects/terminus-font/files/terminus-font-4.49/terminus-font-4.49.1.tar.gz/download'
for t in ['12', '14', '16', '18', '20', '22', '24', '28', '32']:
    for g, v in [('n', ''), ('b', ' Bold')]:
        P.append(F(f'limes-{t}{"-bold" if g == "b" else ""}', f'Limes {t}{v}', 'Dimitar Zhekov', OFL,
                   ('tar', 'terminus/download', f'terminus-font-4.49.1/ter-u{t}{g}.bdf'), ('tar', 'terminus/download', 'terminus-font-4.49.1/OFL.TXT'),
                   'https://terminus-font.sourceforge.net/', 'bdf', ['terminal', 'monospace', 'multiscript'] + (['bold'] if g == 'b' else []),
                   'Limes', f'{t}{v}', based_on={'name': 'Terminus Font', 'author': 'Dimitar Zhekov', 'source': 'https://terminus-font.sourceforge.net/'}))
GF = GH + 'google/fonts/main/ofl/'
P.append(F('coin-slot', 'Coin Slot', 'Cody "CodeMan38" Boisclair', OFL, ('url', GF + 'pressstart2p/PressStart2P-Regular.ttf'), ('url', GF + 'pressstart2p/OFL.txt'),
           'https://github.com/google/fonts/tree/main/ofl/pressstart2p', 'ttf', ['display', 'game', 'retro', 'caps', 'monospace'],
           based_on={'name': 'Press Start 2P', 'author': 'Cody "CodeMan38" Boisclair', 'source': 'https://fonts.google.com/specimen/Press+Start+2P'}))
for f, s, v in [('neodgm.ttf', 'moja', ''), ('neodgm_code.ttf', 'moja-code', ' Code')]:
    P.append(F(s, 'Moja' + v, 'Eunbin Jeong', OFL, ('url', f'https://github.com/neodgm/neodgm/releases/download/v1.601/{f}'), ('url', GH + 'neodgm/neodgm/main/LICENSE.txt'),
               'https://github.com/neodgm/neodgm', 'ttf', ['ui', 'cjk', 'multiscript'] + (['monospace', 'terminal'] if v else []), 'Moja', v.strip() or 'Regular',
               based_on={'name': 'NeoDunggeunmo' + v, 'author': 'Eunbin Jeong', 'source': 'https://github.com/neodgm/neodgm'}))
BB = GH + 'scott0107000/'
P.append(F('kiosk-7x7', 'Kiosk 7x7', 'scott0107000', OFL, ('url', BB + 'BoutiqueBitmap7x7/main/BoutiqueBitmap7x7_1.71.ttf'), ('url', BB + 'BoutiqueBitmap7x7/main/OFL.txt'),
           'https://github.com/scott0107000/BoutiqueBitmap7x7', 'ttf', ['small', 'cjk', 'multiscript'], 'Kiosk', '7x7',
           based_on={'name': 'Boutique Bitmap 7x7', 'author': 'scott0107000', 'source': 'https://github.com/scott0107000/BoutiqueBitmap7x7'}))
for f, s, v in [('BoutiqueBitmap9x9_1.93.ttf', 'kiosk-9x9', '9x9'), ('BoutiqueBitmap9x9_Bold_1.93.ttf', 'kiosk-9x9-bold', '9x9 Bold')]:
    P.append(F(s, 'Kiosk ' + v, 'scott0107000', OFL, ('url', BB + 'BoutiqueBitmap9x9/main/' + f), ('url', BB + 'BoutiqueBitmap9x9/main/OFL.txt'),
               'https://github.com/scott0107000/BoutiqueBitmap9x9', 'ttf', ['ui', 'cjk', 'multiscript'] + (['bold'] if 'Bold' in v else []), 'Kiosk', v,
               based_on={'name': 'Boutique Bitmap 9x9' + (' Bold' if 'Bold' in v else ''), 'author': 'scott0107000', 'source': 'https://github.com/scott0107000/BoutiqueBitmap9x9'}))
P.append(F('tessera-11', 'Tessera 11', 'ACh-K', OFL, ('url', GH + 'ACh-K/Cubic-11/main/fonts/ttf/Cubic_11.ttf'), ('url', GH + 'ACh-K/Cubic-11/main/OFL.txt'),
           'https://github.com/ACh-K/Cubic-11', 'ttf', ['ui', 'cjk', 'multiscript'],
           based_on={'name': 'Cubic 11', 'author': 'ACh-K', 'source': 'https://github.com/ACh-K/Cubic-11'}))

# TakWolf: Fusion Pixel 10 and 12, Ark Pixel proportional
for px in ['10', '12']:
    z = f'https://github.com/TakWolf/fusion-pixel-font/releases/download/2026.11.10/fusion-pixel-font-{px}px-monospaced-bdf-v2026.11.10.zip'
    P.append(F(f'fusion-pixel-{px}', f'Fusion Pixel {px}', 'TakWolf', OFL, ('zip', z, f'fusion-pixel-{px}px-monospaced-ja.bdf'), ('zip', z, 'OFL.txt'),
               'https://github.com/TakWolf/fusion-pixel-font', 'bdf', ['ui', 'cjk', 'monospace', 'multiscript'], 'Fusion Pixel', f'{px} px'))
    z = f'https://github.com/TakWolf/ark-pixel-font/releases/download/2026.11.10/ark-pixel-font-{px}px-proportional-bdf-v2026.11.10.zip'
    P.append(F(f'ark-pixel-{px}-proportional', f'Ark Pixel {px} Proportional', 'TakWolf', OFL, ('zip', z, f'ark-pixel-{px}px-proportional-ja.bdf'), ('zip', z, 'OFL.txt'),
               'https://github.com/TakWolf/ark-pixel-font', 'bdf', ['ui', 'cjk', 'multiscript'], 'Ark Pixel', f'{px} px Proportional'))

# Curie (Akshay Oppiliappan), Unixel (Arabic and Latin)
for d, f, v in [('regular', 'curieMedium-12', 'Regular'), ('bold', 'curieBold-12', 'Bold'), ('italic', 'curieItalic-12', 'Italic')]:
    P.append(F('curie' + ('' if v == 'Regular' else '-' + v.lower()), 'Curie' + ('' if v == 'Regular' else ' ' + v), 'Akshay Oppiliappan', OFL,
               ('url', GH + f'oppiliappan/curie/master/{d}/{f}.bdf'), ('url', GH + 'oppiliappan/curie/master/LICENSE'),
               'https://github.com/oppiliappan/curie', 'bdf', ['terminal', 'ui'] + (['bold'] if v == 'Bold' else []), 'Curie', v))
P.append(F('unixel', 'Unixel', 'Mohammad Darvishi', OFL, ('url', GH + 'MDarvishi5124/Unixel/main/font/unixel-Regular.ttf'), ('url', GH + 'MDarvishi5124/Unixel/main/OFL.txt'),
           'https://github.com/MDarvishi5124/Unixel', 'ttf', ['ui', 'multiscript']))

# Unscii (viznut), public domain or CC0, from its .hex files
UN = GH + 'viznut/unscii/main/'
UNL = ('text', 'Unscii by viznut. From the README of https://github.com/viznut/unscii :\n\n    "Licensing: You can consider it Public Domain (or CC-0) except for the files\n    derived from or containing parts of Roman Czyborra\'s Unifont project\n    (unifont.hex, hex2bdf.pl, unscii-16-full.*) which fall under GPL."\n\nThe fonts converted here are unscii-8, its variants and unscii-16, not unscii-16-full.\n')
for f, v, H in [('unscii-8', '8', 8), ('unscii-8-alt', '8 Alt', 8), ('unscii-8-thin', '8 Thin', 8), ('unscii-8-fantasy', '8 Fantasy', 8), ('unscii-8-mcr', '8 MCR', 8), ('unscii-8-tall', '8 Tall', 16), ('unscii-16', '16', 16)]:
    P.append(F(f, 'Unscii ' + v, 'viznut', 'CC0-1.0', ('url', UN + f'fontfiles/{f}.hex'), UNL, 'https://github.com/viznut/unscii', 'hex',
               ['retro', 'terminal', 'monospace', 'icons', 'multiscript'], 'Unscii', v, hauteur=H))

# GNU Unifont, chosen under the OFL
UF = 'https://unifoundry.com/pub/unifont/unifont-18.0.02/font-builds/'
P.append(F('unifont', 'Unifont', 'Roman Czyborra, Paul Hardy and contributors', OFL, ('gz', UF + 'unifont-18.0.02.bdf.gz'),
           ('cat', ('url', 'https://unifoundry.com/LICENSE.txt'), ('url', 'https://unifoundry.com/OFL-1.1.txt')),
           'https://unifoundry.com/unifont/', 'bdf', ['terminal', 'multiscript', 'cjk'], 'Unifont', 'Regular'))

# X11 fixed: the Asian sizes and the obliques (public domain)
PD = ('text', 'The misc-fixed fonts are in the public domain. Each BDF file states:\n\n    COPYRIGHT "Public domain font.  Share and enjoy."\n\nSource: https://www.cl.cam.ac.uk/~mgk25/ucs-fonts.html\n')
for f, v in [('6x13O', '6x13 Oblique'), ('7x13O', '7x13 Oblique'), ('8x13O', '8x13 Oblique')]:
    P.append(F('fixed-' + f.lower(), 'Fixed ' + v, 'Markus Kuhn and contributors', 'Public domain', ('tar', 'ucs/ucs-fonts.tar.gz', f + '.bdf'), PD,
               'https://www.cl.cam.ac.uk/~mgk25/ucs-fonts.html', 'bdf', ['terminal', 'monospace', 'multiscript'], 'Fixed', v))
for f, v in [('12x13ja', '12x13 Japanese'), ('18x18ja', '18x18 Japanese'), ('18x18ko', '18x18 Korean')]:
    P.append(F('fixed-' + f, 'Fixed ' + v, 'Markus Kuhn and contributors', 'Public domain', ('tar', 'https://www.cl.cam.ac.uk/~mgk25/download/ucs-fonts-asian.tar.gz', f + '.bdf'), PD,
               'https://www.cl.cam.ac.uk/~mgk25/ucs-fonts.html', 'bdf', ['terminal', 'cjk', 'multiscript'], 'Fixed', v))

# Oldschool PC Font Pack: the Px437 fonts with no PxPlus version, without the stretched 2x and 2y copies
z = 'oldschool/oldschool_pc_font_pack_v2.2_linux.zip'
try:
    noms = zipfile.ZipFile(os.path.join(DL, z)).namelist()
    plus = {n.split('/')[-1][len('PxPlus_'):-4] for n in noms if '/PxPlus_' in n}
    for n in sorted(x for x in noms if x.startswith('ttf - Px') and '/Px437_' in x and x.endswith('.ttf') and not re.search(r'-2[xy]', x)):
        base = n.split('/')[-1][len('Px437_'):-4]
        if base in plus: continue
        nom = 'Px437 ' + base.replace('_', ' ')
        fam = re.sub(r' (\d+x\d+( bold)?|re \d+|\d+L|\d+|bold|Alt\d?|Mono|CGA|EGA|VGA|BIOS|M\d+|G|T)$', '', nom)
        fam = re.sub(r' (\d+x\d+( bold)?|re \d+|\d+L|\d+|bold|Alt\d?|Mono|CGA|EGA|VGA|BIOS|M\d+)$', '', fam)
        fam = re.sub(r'(ANK|JPN|PRC|TWN)\d+$', r'\1', fam)
        P.append(F('px437-' + re.sub(r'[^a-z0-9]+', '-', base.lower()).strip('-'), nom, 'VileR (int10h.org)', 'CC-BY-SA-4.0', ('zip', z, n), ('zip', z, 'LICENSE.TXT'),
                   'https://int10h.org/oldschool-pc-fonts/', 'ttf', ['retro', 'terminal', 'monospace'] + (['bold'] if 'bold' in base.lower() else []), fam, nom[len(fam):].strip() or 'Regular'))
except FileNotFoundError:
    pass

traiter(P, DL, OUTIL)
