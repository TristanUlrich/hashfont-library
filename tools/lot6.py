"""Lot 6: fonts published as sprite sheets (PNG), read by `hashfont import sheet.png`.
    python3 -I tools/lot6.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
P = []
# PICO-8 (Lexaloffle): 16 x 16 cells of 32 px, one font pixel drawn as 4 x 4. Rows 2 to 7 hold
# codes 32 to 127. PICO-8 shows its lowercase codes as the big letters, so they are swapped
# back here: A to Z are the big capitals, a to z the small ones.
ascii = ''.join(chr(c) for c in range(32, 127))
inverse = ascii.translate(str.maketrans('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'))
pico = F('pico-8', 'PICO-8', 'Joseph White (zep), Lexaloffle Games', 'CC0-1.0', ('url', 'https://www.lexaloffle.com/gfx/pico-8_font_022.png'),
         ('text', 'The PICO-8 font, by Joseph White (zep), Lexaloffle Games.\nFrom the PICO-8 FAQ (https://www.lexaloffle.com/pico-8.php?page=faq): "palette and font are both available under CC-0".\nSource image: https://www.lexaloffle.com/gfx/pico-8_font_022.png\n'),
         'https://www.lexaloffle.com/pico-8.php?page=faq', 'png', ['game', 'small', 'retro', 'caps'])
pico['args'] = ['--cell', '32x32', '--offset', '0,64', '--chars', inverse, '--name', 'PICO-8']
P.append(pico)
traiter(P, DL, OUTIL)
