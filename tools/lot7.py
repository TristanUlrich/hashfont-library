"""Lot 7: more sizes and styles of fonts already verified: Spleen 32x64, Fusion Pixel
proportional, Kirsch proportional, Unifont JP.
    python3 -I tools/lot7.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
GH = 'https://raw.githubusercontent.com/'
OFL = 'OFL-1.1'
P = [F('spleen-32x64', 'Spleen 32x64', 'Frederic Cambus', 'BSD-2-Clause', ('url', GH + 'fcambus/spleen/master/spleen-32x64.bdf'), ('url', GH + 'fcambus/spleen/master/LICENSE'),
       'https://github.com/fcambus/spleen', 'bdf', ['terminal', 'monospace'], 'Spleen', '32x64'),
     F('kirsch-propo', 'Kirsch Propo', 'molarmanful', OFL, ('url', 'https://github.com/molarmanful/kirsch/releases/download/v0.7.3/kirsch_propo.bdf'), ('url', GH + 'molarmanful/kirsch/main/LICENSE'),
       'https://github.com/molarmanful/kirsch', 'bdf', ['terminal', 'icons'], 'Kirsch', 'Propo'),
     F('unifont-jp', 'Unifont JP', 'Roman Czyborra, Paul Hardy and contributors', OFL, ('gz', 'https://unifoundry.com/pub/unifont/unifont-18.0.02/font-builds/unifont_jp-18.0.02.bdf.gz'),
       ('cat', ('url', 'https://unifoundry.com/LICENSE.txt'), ('url', 'https://unifoundry.com/OFL-1.1.txt')), 'https://unifoundry.com/unifont/', 'bdf', ['terminal', 'multiscript', 'cjk'], 'Unifont', 'JP')]
for px in ['8', '10', '12']:
    z = f'https://github.com/TakWolf/fusion-pixel-font/releases/download/2026.11.10/fusion-pixel-font-{px}px-proportional-bdf-v2026.11.10.zip'
    P.append(F(f'fusion-pixel-{px}-proportional', f'Fusion Pixel {px} Proportional', 'TakWolf', OFL, ('zip', z, f'fusion-pixel-{px}px-proportional-ja.bdf'), ('zip', z, 'OFL.txt'),
               'https://github.com/TakWolf/fusion-pixel-font', 'bdf', ['ui', 'cjk', 'multiscript'], 'Fusion Pixel', f'{px} px Proportional',
               notes=[('zipdir', z, 'LICENSES/')]))
traiter(P, DL, OUTIL)
