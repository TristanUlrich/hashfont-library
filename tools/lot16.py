"""Lot 16 (24 December 2026): the five fonts lot 15 left out because their license reserves the
name. Tristan chose the new names: Mulmaru is Crestling here, ZLabs Pixel is Elevenfold, ZLabs
RoundPix is Dewbead, ChillBitmap 7px is Sevenmote and Rooyin is Bronzeling.

Left out: ChillBitmap 16px (made from Unifont, already here), the regional variants of ZLabs
Pixel (incomplete), the MD and MS variants of ZLabs RoundPix (the same drawings, other widths).

    python3 -I tools/lot16.py <download-dir> <path-to-hashfont>
mulmaru.zip, mulmaru-mono.zip and chill.zip are the release archives, saved in <download-dir>."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
G, R = 'https://github.com/', 'https://raw.githubusercontent.com/'
P = []
def A(slug, nom, auteur, src, lic, depot, original, tags, **k):
    P.append(F(slug, nom, auteur, 'OFL-1.1', src, lic, G + depot, 'ttf', tags, based_on=dict(name=original, author=auteur, source=G + depot), **k))
for z, f, v in (('mulmaru', 'Mulmaru', ''), ('mulmaru-mono', 'MulmaruMono', ' Mono')):
    A('crestling' + ('-mono' if v else ''), 'Crestling' + v, 'Mushsooni', ('zip', z + '.zip', f + '.ttf'), ('url', R + 'mushsooni/mulmaru/main/LICENSE'), 'mushsooni/mulmaru', 'Mulmaru' + v,
      ['korean', 'bold', 'game', 'multiscript'] + (['monospace'] if v else []), family='Crestling', variant='12' + v)
A('elevenfold', 'Elevenfold', 'Astro_2539', ('url', G + 'Astro-2539/ZLabs-Pixel-12px/releases/download/Build_20260519/ZLabsPixel_12px_M_CN.ttf'),
  ('url', R + 'Astro-2539/ZLabs-Pixel-12px/main/LICENSE-OFL'), 'Astro-2539/ZLabs-Pixel-12px', 'ZLabs Pixel 12px', ['cjk', 'monospace', 'multiscript'])
for t, b in ((12, '20260813'), (16, '20260501')):
    d = f'Astro-2539/ZLabs-RoundPix-{t}px'
    A(f'dewbead-{t}', f'Dewbead {t}', 'Astro_2539', ('url', f'{G}{d}/releases/download/Build_{b}/ZLabsRoundPix_{t}px_M_CN.ttf'), ('url', f'{R}{d}/main/LICENSE-OFL'), d,
      f'ZLabs RoundPix {t}px', ['cjk', 'monospace', 'multiscript'], family='Dewbead', variant=str(t))
A('sevenmote', 'Sevenmote', 'Warren2060', ('zip', 'chill.zip', 'ChillBitmap_New/ChillBitmap_7px.ttf'), ('url', R + 'Warren2060/ChillBitmap/main/License'), 'Warren2060/ChillBitmap', 'ChillBitmap 7px',
  ['cjk', 'small', 'multiscript'], notes=[('zip', 'chill.zip', 'ChillBitmap_New/ChillBitmap_7px_License.txt')])
for f, v in (('Regular', ''), ('Bold', ' Bold'), ('RegularDots2', ' Dots')):
    A('bronzeling' + v.lower().replace(' ', '-'), 'Bronzeling' + v, 'Mohamad Darvishi', ('url', f'{R}MohamadDarvishi/Rooyin/main/Fonts/Font%20Family/RooyinFree-{f}.ttf'),
      ('url', R + 'MohamadDarvishi/Rooyin/main/OFL.txt'), 'MohamadDarvishi/Rooyin', 'Rooyin' + v, ['game', 'ui'] + (['bold'] if v == ' Bold' else []), family='Bronzeling', variant=v.strip() or 'Regular')
traiter(P, DL, OUTIL)
# the writing system each font is made for: its images and its page start with it
import json
for slug, ecriture in (('crestling', 'Korean'), ('elevenfold', 'Chinese characters'), ('dewbead-16', 'Chinese characters'), ('sevenmote', 'Chinese characters'), ('bronzeling', 'Arabic')):
    f = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'fonts', slug, 'font.json')
    d = json.load(open(f, encoding='utf-8')); d['sample'] = ecriture
    json.dump(d, open(f, 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
