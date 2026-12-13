"""Lot 13 (14 December 2026, asked by Tristan: more variety): fonts from independent makers on
itch.io, with Arabic, Thai and wide multilingual sets.

Licenses, read at the source:
- m5x7 (Daniel Linssen): the itch.io page states "Asset license Creative Commons Zero v1.0
  Universal". No file in the download: the statement and the CC0 legal text are kept.
- Thaleah Fat (Rick Hoppmann, Tiny Worlds): the page states "License is CC-BY 4.0".
- Tiny RPG Font Kit I (Gabriel 'tiopalada' Lima): license.html in the archive, CC0 1.0.
- Pixel AE (Essssam): the page states "Asset license Creative Commons Zero v1.0 Universal".
- Plain Pixel and Seven Fifteen (Douglas Vautour, Burpy Fresh): README in the archive, CC BY 4.0.
- Arabixel Basic, Antique, Adventure (ArabianDev): LICENSE.txt in each archive, CC BY 4.0.
- GGBotNet's itch.io fonts (Pixeloid, Ithaca, Pixelbasel, QuinqueFive, Cairopixel): SIL Open Font
  License with a Reserved Font Name, so each one is renamed here.

Left out after reading: Silver (an extra clause on top of CC BY), Dogica (two licenses that
disagree), Abaddon (the page says CC0, the readme CC BY 3.0 with no resale), the Devil's Workshop
pixel font (its readme forbids redistribution), the Nb Pixel Font Bundle (fonts taken from
games), m3x6 and m6x11 (no license, only "free with attribution"). The GGBotNet fonts Blackcraft,
Unutterable, Glitch Goblin, Zero Cool, Naganoshi, Help Me, Chainsaw Carnage, Rijusans, X
Typewriter and ThaiThai are not drawn on a square pixel grid: ttf2hashfont refuses them.
Boutique Bitmap is already in the library as Kiosk (lot 4).

The archives are downloaded by hand from each page (itch.io gives a signed link) into
<download-dir>/itch/<page>/:
    python3 -I tools/lot13.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
OFL = 'OFL-1.1'
CC0 = ('zip', 'gg.zip', 'fonts-cc0-main/LICENSE')  # the CC0 1.0 legal text, from lot 11's archive
BY = 'https://creativecommons.org/licenses/by/4.0/legalcode'
def dit(texte): return ('text', texte + '\n')

P = [F('m5x7', 'm5x7', 'Daniel Linssen', 'CC0-1.0', ('file', 'itch/m5x7/m5x7.ttf'),
       ('cat', dit('m5x7 by Daniel Linssen. The page https://managore.itch.io/m5x7 states: "Asset license Creative Commons Zero v1.0 Universal". The CC0 legal text follows.'), CC0),
       'https://managore.itch.io/m5x7', 'ttf', ['game', 'small']),
     F('thaleah-fat', 'Thaleah Fat', 'Rick Hoppmann', 'CC-BY-4.0', ('zip', 'itch/free-pixel-font-thaleah/ThaleahFat.zip', 'ThaleahFat.ttf'),
       dit('Thaleah Fat by Rick Hoppmann (Tiny Worlds). The page https://tinyworlds.itch.io/free-pixel-font-thaleah states: "License is CC-BY 4.0 (free for commercial use, feel free to credit me as Rick Hoppmann)". License text: ' + BY),
       'https://tinyworlds.itch.io/free-pixel-font-thaleah', 'ttf', ['game', 'display', 'bold']),
     F('pixel-ae', 'Pixel AE', 'Essssam', 'CC0-1.0', ('file', 'itch/pixel-ae/PixelAE-Regular.ttf'),
       ('cat', dit('Pixel AE by Essssam. The page https://essssam.itch.io/pixel-ae states: "Asset license Creative Commons Zero v1.0 Universal". The CC0 legal text follows.'), CC0),
       'https://essssam.itch.io/pixel-ae', 'ttf', ['ui', 'multiscript'], 'Pixel AE', 'Regular'),
     F('pixel-ae-bold', 'Pixel AE Bold', 'Essssam', 'CC0-1.0', ('file', 'itch/pixel-ae/PixelAE-Bold.ttf'),
       ('cat', dit('Pixel AE by Essssam. The page https://essssam.itch.io/pixel-ae states: "Asset license Creative Commons Zero v1.0 Universal". The CC0 legal text follows.'), CC0),
       'https://essssam.itch.io/pixel-ae', 'ttf', ['ui', 'multiscript', 'bold'], 'Pixel AE', 'Bold'),
     F('plain-pixel', 'Plain Pixel', 'Douglas Vautour', 'CC-BY-4.0', ('zip', 'itch/plain-pixel/PlainPixel-Regular-V_010.zip', 'PlainPixel-Regular.ttf'),
       ('zip', 'itch/plain-pixel/PlainPixel-Regular-V_010.zip', 'README-PlainPixel.txt'),
       'https://burpyfresh.itch.io/plain-pixel', 'ttf', ['ui', 'multiscript', 'cjk']),
     F('seven-fifteen', 'Seven Fifteen', 'Douglas Vautour', 'CC-BY-4.0', ('zip', 'itch/seven-fifteen-font/SevenFifteen-V0_013.zip', 'SevenFifteenMonoRounded-Regular.ttf'),
       ('zip', 'itch/seven-fifteen-font/SevenFifteen-V0_013.zip', 'README-SevenFifteen.txt'),
       'https://burpyfresh.itch.io/seven-fifteen-font', 'ttf', ['ui', 'monospace', 'multiscript', 'cjk'])]

T = 'itch/tiny-rpg-font-kit-i/tinyRPGFontKit01_v1_2.zip'
for f, slug, nom, tags in [('TinyRPG-BadgeFont', 'tiny-rpg-badge', 'Tiny RPG Badge', ['game', 'small', 'caps']),
                           ('TinyRPG-BrilliantStrength', 'tiny-rpg-brilliant-strength', 'Tiny RPG Brilliant Strength', ['game', 'display', 'bold']),
                           ('TinyRPG-FineFantasyStrategies', 'tiny-rpg-fine-fantasy', 'Tiny RPG Fine Fantasy', ['game', 'small'])]:
    P.append(F(slug, nom, "Gabriel 'tiopalada' Lima", 'CC0-1.0', ('zip', T, f + '.ttf'), ('zip', T, 'license.html'),
               'https://tiopalada.itch.io/tiny-rpg-font-kit-i', 'ttf', tags, 'Tiny RPG', nom[9:]))

for page, f, slug, nom in [('arabixel-basic-font', 'Arabixel Basic', 'arabixel-basic', 'Basic'),
                           ('arabixel-antique-font', 'Arabixel Antique', 'arabixel-antique', 'Antique'),
                           ('arabixel-adventure-font', 'Arabixel Adventure', 'arabixel-adventure', 'Adventure')]:
    z = f'itch/{page}/{f}.zip'
    P.append(F(slug, f, 'ArabianDev', 'CC-BY-4.0', ('zip', z, f + '.ttf'), ('zip', z, 'LICENSE.txt'),
               f'https://arabiandev.itch.io/{page}', 'ttf', ['display', 'game', 'multiscript'], 'Arabixel', nom))

def gg(page, zipf, membre, slug, nom, original, tags, famille=None, variante=None):
    z = f'itch/{page}/{zipf}'
    src = f'https://ggbot.itch.io/{page}-font'
    return F(slug, nom, 'GGBotNet', OFL, ('zip', z, membre), ('zip', z, 'License.txt'), src, 'ttf', tags, famille or nom, variante or 'Regular',
             based_on={'name': original, 'author': 'GGBotNet', 'source': src})
P += [gg('pixeloid', 'Pixeloid_Font_1_0.zip', 'TrueType (.ttf)/PixeloidSans.ttf', 'pellet-sans', 'Pellet Sans', 'Pixeloid Sans', ['ui', 'multiscript'], 'Pellet'),
      gg('pixeloid', 'Pixeloid_Font_1_0.zip', 'TrueType (.ttf)/PixeloidSans-Bold.ttf', 'pellet-sans-bold', 'Pellet Sans Bold', 'Pixeloid Sans Bold', ['ui', 'multiscript', 'bold'], 'Pellet', 'Bold'),
      gg('pixeloid', 'Pixeloid_Font_1_0.zip', 'TrueType (.ttf)/PixeloidMono.ttf', 'pellet-mono', 'Pellet Mono', 'Pixeloid Mono', ['ui', 'monospace', 'multiscript'], 'Pellet', 'Mono'),
      gg('ithaca', 'Ithaca_Font_1_01.zip', 'Ithaca.ttf', 'wayfarer', 'Wayfarer', 'Ithaca', ['serif', 'multiscript']),
      gg('pixelbasel', 'Pixelbasel_Font_1_00.zip', 'Pixelbasel.ttf', 'rhinegrid', 'Rhinegrid', 'Pixelbasel', ['ui', 'sans', 'multiscript']),
      gg('quinquefive', 'QuinqueFive_Font_1_20.zip', 'QuinqueFive.ttf', 'fivefold', 'Fivefold', 'QuinqueFive', ['small', 'caps', 'game']),
      gg('cairopixel', 'Cairopixel_Font_1_00.zip', 'Cairopixel.ttf', 'nile-pixel', 'Nile Pixel', 'Cairopixel', ['display', 'game'])]
traiter(P, DL, OUTIL)
