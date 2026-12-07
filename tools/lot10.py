"""Lot 10 (7 December 2026, asked by Tristan): VT323 and Pixel Operator.

- VT323 (Peter Hull, OFL, no Reserved Font Name in its OFL.txt): drawn on a grid of 40 units
  where every pixel row is two rows tall, like the tall pixels of the DEC VT320 it copies.
  Read with --unit 40: all 564 glyphs come out with their rows in identical pairs.
- Pixel Operator (Jayvee Enaguas, CC0 1.0, stated by the author in the name table of every
  file and in its LICENSE.txt): 15 files on a grid of 100 units; 7 points in all are off by
  2 to 4 units, which does not move a pixel.
Pixelify Sans was measured and left out: more than half its characters (accents, punctuation)
use half pixels or sit off its grid of about 90.6 units, so a conversion would change them.
Terminus is already in the library as Limes (its name is reserved by its license).
    python3 -I tools/lot10.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
GF = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
PO = 'https://dl.dafont.com/dl/?f=pixel_operator'
NOTE_PO = ('Pixel Operator, released by Jayvee Enaguas (HarvettFox96), licensed under a Creative Commons Zero (CC0) 1.0 '
           '<https://creativecommons.org/licenses/zero/1.0/>. (c) 2009-2018. (Statement copied from the name table of the font files.)\n')

vt = F('vt323', 'VT323', 'Peter Hull', 'OFL-1.1', ('url', GF + 'vt323/VT323-Regular.ttf'), ('url', GF + 'vt323/OFL.txt'),
       'https://github.com/google/fonts/tree/main/ofl/vt323', 'ttf', ['terminal', 'retro', 'monospace'], 'VT323', 'Regular')
vt['args'] = ['--unit', '40']
P = [vt]
for fichier, famille, variante, tags in [
    ('PixelOperator', 'Pixel Operator', '16 px', ['ui']),
    ('PixelOperator-Bold', 'Pixel Operator', '16 px Bold', ['ui', 'bold']),
    ('PixelOperator8', 'Pixel Operator', '8 px', ['ui', 'small']),
    ('PixelOperator8-Bold', 'Pixel Operator', '8 px Bold', ['ui', 'small', 'bold']),
    ('PixelOperatorHB', 'Pixel Operator', 'HB 16 px', ['ui']),
    ('PixelOperatorHB8', 'Pixel Operator', 'HB 8 px', ['ui', 'small']),
    ('PixelOperatorSC', 'Pixel Operator', 'SC 16 px', ['ui', 'caps']),
    ('PixelOperatorSC-Bold', 'Pixel Operator', 'SC 16 px Bold', ['ui', 'caps', 'bold']),
    ('PixelOperatorHBSC', 'Pixel Operator', 'HB SC 16 px', ['ui', 'caps']),
    ('PixelOperatorMono', 'Pixel Operator Mono', '16 px', ['ui', 'monospace']),
    ('PixelOperatorMono-Bold', 'Pixel Operator Mono', '16 px Bold', ['ui', 'monospace', 'bold']),
    ('PixelOperatorMono8', 'Pixel Operator Mono', '8 px', ['ui', 'monospace', 'small']),
    ('PixelOperatorMono8-Bold', 'Pixel Operator Mono', '8 px Bold', ['ui', 'monospace', 'small', 'bold']),
    ('PixelOperatorMonoHB', 'Pixel Operator Mono', 'HB 16 px', ['ui', 'monospace']),
    ('PixelOperatorMonoHB8', 'Pixel Operator Mono', 'HB 8 px', ['ui', 'monospace', 'small'])]:
    slug = (famille + ' ' + variante).lower().replace(' px', '').replace(' ', '-')
    P.append(F(slug, famille + ' ' + variante, 'Jayvee Enaguas', 'CC0-1.0', ('zip', PO, fichier + '.ttf'),
               ('cat', ('text', NOTE_PO), ('zip', PO, 'LICENSE.txt')), 'https://www.dafont.com/pixel-operator.font', 'ttf', tags, famille, variante))
traiter(P, DL, OUTIL)
