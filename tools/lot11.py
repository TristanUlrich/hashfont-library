"""Lot 11 (13 December 2026, asked by Tristan: more variety, fewer PC fonts): game and display
fonts under CC0.

- GGBotNet's CC0 fonts (https://github.com/ggbotnet/fonts-cc0, LICENSE: CC0 1.0 Universal).
  The repository holds 45 families; only the 15 drawn on a square pixel grid are kept here. The
  others are hand-drawn, vector or slanted, and ttf2hashfont refuses them. Home Video Bold sits
  just under the grid test (94.6 % of its points on a grid of 50 units) and is left out.
  MatrixType Display Regular is a dot font: left out.
- Kenney Fonts (https://kenney.nl/assets/kenney-fonts, License.txt in the archive: CC0). Kenney
  Future and Future Narrow are vector fonts: left out.

The archives are downloaded by hand into the download folder (the Kenney link is signed and
expires; GitHub's archive of the repository is 22 MB):
    gg.zip      https://codeload.github.com/ggbotnet/fonts-cc0/zip/refs/heads/main
    kenney/kenney-fonts.zip   from https://kenney.nl/assets/kenney-fonts
    python3 -I tools/lot11.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
GG = 'gg.zip'
GGL = ('zip', GG, 'fonts-cc0-main/LICENSE')
GGS = 'https://github.com/ggbotnet/fonts-cc0'
def gg(dossier, fichier, slug, nom, tags, famille=None, variante=None):
    return F(slug, nom, 'GGBotNet', 'CC0-1.0', ('zip', GG, f'fonts-cc0-main/{dossier}/TrueType (.ttf)/{fichier}.ttf'), GGL,
             GGS + '/tree/main/' + dossier.replace(' ', '%20'), 'ttf', tags, famille or nom, variante or 'Regular')
P = [gg('3x3 Mono', '3x3-Mono', '3x3-mono', '3x3 Mono', ['small', 'monospace', 'game']),
     gg('Bitrimus', 'Bitrimus', 'bitrimus', 'Bitrimus', ['display', 'game', 'bold']),
     gg('Blaec', 'Blaec-Regular', 'blaec', 'Blaec', ['display', 'caps', 'bold']),
     gg('DarkByte', 'DarkByte', 'darkbyte', 'DarkByte', ['display', 'bold']),
     gg('Delta Block', 'DeltaBlock-Regular', 'delta-block', 'Delta Block', ['display', 'bold']),
     gg('Home Video', 'HomeVideo-Regular', 'home-video', 'Home Video', ['display', 'caps', 'retro']),
     gg('MatrixType', 'MatrixTypeDisplay-Bold', 'matrixtype-display-bold', 'MatrixType Display Bold', ['display', 'bold'], 'MatrixType Display', 'Bold'),
     gg('Pixelated Elegance', 'Pixelated Elegance', 'pixelated-elegance', 'Pixelated Elegance', ['serif', 'ui']),
     gg('Pixelzone', 'Pixelzone', 'pixelzone', 'Pixelzone', ['ui', 'multiscript']),
     gg('Pixtile', 'Pixtile', 'pixtile', 'Pixtile', ['display', 'caps']),
     gg('Public Pixel', 'PublicPixel', 'public-pixel', 'Public Pixel', ['game', 'retro', 'multiscript']),
     gg('Raster Forge', 'RasterForge', 'raster-forge', 'Raster Forge', ['game', 'caps', 'bold']),
     gg('Vaticanus', 'Vaticanus', 'vaticanus', 'Vaticanus', ['small', 'serif']),
     gg('Vyaz Pixel', 'Vyaz Pixel', 'vyaz-pixel', 'Vyaz Pixel', ['display', 'multiscript']),
     gg('Y224', 'Y224', 'y224', 'Y224', ['display', 'caps'])]
K = 'kenney/kenney-fonts.zip'
for fichier, famille, variante, tags in [
        ('Kenney Blocks', 'Kenney Blocks', 'Regular', ['display', 'game', 'caps']),
        ('Kenney High', 'Kenney High', 'Regular', ['game', 'caps']),
        ('Kenney High Square', 'Kenney High', 'Square', ['game', 'caps']),
        ('Kenney Mini', 'Kenney Mini', 'Regular', ['game', 'small']),
        ('Kenney Mini Square', 'Kenney Mini', 'Square', ['game', 'small', 'caps']),
        ('Kenney Mini Square Mono', 'Kenney Mini', 'Square Mono', ['game', 'small', 'caps', 'monospace']),
        ('Kenney Pixel', 'Kenney Pixel', 'Regular', ['game']),
        ('Kenney Pixel Square', 'Kenney Pixel', 'Square', ['game', 'caps']),
        ('Kenney Rocket', 'Kenney Rocket', 'Regular', ['game', 'display', 'caps']),
        ('Kenney Rocket Square', 'Kenney Rocket', 'Square', ['game', 'display', 'caps'])]:
    P.append(F(fichier.lower().replace(' ', '-'), fichier, 'Kenney', 'CC0-1.0', ('zip', K, f'Fonts/{fichier}.ttf'), ('zip', K, 'License.txt'),
               'https://kenney.nl/assets/kenney-fonts', 'ttf', tags, famille, variante))
traiter(P, DL, OUTIL)
