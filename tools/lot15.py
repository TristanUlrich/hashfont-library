"""Lot 15 (23 December 2026, asked by Tristan: more fonts): fonts published on GitHub, found
through its pixel-font and bitmap-font topics. Every license file was read in the repository
or in the release archive; none of them declares a Reserved Font Name.

Left out: ZLabs Pixel, ZLabs RoundPix, Mulmaru, Rooyin, ChillBitmap, Illusion Book, Muzai Pixel
(reserved names: they need new ones), Tamsyn-based Powerline variants (the same drawings).

    python3 -I tools/lot15.py <download-dir> <path-to-hashfont>
jelly12.zip and quanta.zip are the release archives, saved in <download-dir>."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
R = 'https://raw.githubusercontent.com/'
P = []
def G(slug, nom, auteur, lic, depot, fichier, fichier_lic, tags, **k):
    fmt = fichier.rsplit('.', 1)[1].lower()
    P.append(F(slug, nom, auteur, lic, ('url', f'{R}{depot}/HEAD/{fichier}'), ('url', f'{R}{depot}/HEAD/{fichier_lic}'), 'https://github.com/' + depot, fmt, tags, **k))
for t in ['5x9', '6x12', '7x13', '7x14', '8x15', '8x16', '10x20']:
    for c, st in (('r', ''), ('b', ' Bold')):
        G(f'tamzen-{t}' + ('-bold' if st else ''), f'Tamzen {t}{st}', 'Scott Fial and Suraj N. Kurapati', 'Tamsyn license', 'sunaku/tamzen-font',
          f'bdf/Tamzen{t}{c}.bdf', 'LICENSE', ['monospace', 'terminal'] + (['bold'] if st else []), family='Tamzen', variant=t + st)
G('bescii', 'BESCII', 'Damian Vila', 'CC0-1.0', 'damianvila/font-bescii', 'fonts/v2.0/Bescii-Mono.ttf', 'LICENCE', ['monospace', 'retro', 'game'])
G('anakron', 'ANAKRON', 'molarmanful', 'OFL-1.1', 'molarmanful/ANAKRON', 'src/ANAKRON.bdf', 'LICENSE', ['monospace', 'terminal', 'bold'])
G('pixellari', 'Pixellari', 'Zacchary Dempsey-Plante', 'OFL-1.1', 'zedseven/Pixellari', 'Pixellari.ttf', 'LICENSE', ['game', 'ui'])
G('pix-cyrillic', 'Pix Cyrillic', 'Zacchary Dempsey-Plante and lotva', 'OFL-1.1', 'lotva/pix-cyrillic', 'PixCyrillic.ttf', 'LICENSE', ['game', 'ui'])
G('sorena', 'Sorena', 'Mohammad Darvishi', 'OFL-1.1', 'MDarvishi5124/Sorena', 'Fonts/ttf/Sorena-Pixel.ttf', 'OFL.txt', ['game', 'ui'])
G('xiuzhen-pixel', 'XiuZhenXiangSuTi', 'yzdnn and Num Kadoma', 'OFL-1.1', 'yzdnn/XiuZhenXiangSuTi', 'Sources/XiuZhenXiangSuTi-8.bdf', 'OFL.txt', ['cjk', 'small'])
G('changban-song-16', 'ChangBanDianSong 16', 'yzdnn and Keitarou Hiraki', 'OFL-1.1', 'yzdnn/ChangBanDianSong-16', 'Sources/ChangBanDianSong-SC-16.bdf', 'OFL.txt', ['cjk', 'serif'])
P.append(F('sergamon', 'Sergamon', 'Sergamon Contributors', 'OFL-1.1', ('url', 'https://github.com/sgmonda/sergamon/releases/latest/download/Sergamon.ttf'),
           ('url', R + 'sgmonda/sergamon/HEAD/LICENSE'), 'https://github.com/sgmonda/sergamon', 'ttf', ['monospace', 'terminal']))
P.append(F('jelly-pixel-12', 'Jelly Pixel 12', 'TakWolf', 'OFL-1.1', ('zip', 'jelly12.zip', 'jelly-pixel-12px-monospaced-latin.bdf'), ('zip', 'jelly12.zip', 'OFL.txt'),
           'https://github.com/TakWolf/jelly-pixel-font', 'bdf', ['cjk', 'monospace']))
for t in [6, 10, 12, 14, 16, 18, 20, 32]:
    for mono in (False, True):
        for g in ['regular'] + (['bold'] if t == 12 else []):
            d = 'quanta-strike-mono' if mono else 'quanta-strike'; m = '-mono' if mono else ''
            v = f'{t}' + (' Mono' if mono else '') + (' Bold' if g == 'bold' else '')
            P.append(F(f'quanta-strike-{t}{m}' + ('-bold' if g == 'bold' else ''), 'Quanta Strike ' + v, 'dithernaut', 'OFL-1.1',
                       ('zip', 'quanta.zip', f'quanta-strike/ttf/{d}/quanta-strike-{t}{m}-{g}.ttf'), ('zip', 'quanta.zip', f'quanta-strike/ttf/{d}/OFL.txt'),
                       'https://github.com/dithernaut/quanta-strike', 'ttf', (['monospace', 'terminal'] if mono else ['ui']) + (['bold'] if g == 'bold' else []), family='Quanta Strike', variant=v))
traiter(P, DL, OUTIL)
