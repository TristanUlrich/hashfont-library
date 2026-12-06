"""Lot 9: two more fonts by Num Kadoma (littlelimit.net), under the same unlimited permission
as Misaki and k8x12 (https://littlelimit.net/font.htm, read on 6 December 2026): k6x8 (Gothic and
Mincho, Japanese in 6x8 pixels) and k12x8 (12x8, wide kanji at 8 pixels tall).
    python3 -I tools/lot9.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
NOTE = ('Copyright (C) Num Kadoma. {url}\nThese fonts are free software. Unlimited permission is granted to use, copy, and distribute them, '
        'with or without modification, either commercially or noncommercially. THESE FONTS ARE PROVIDED "AS IS" WITHOUT WARRANTY (https://littlelimit.net/font.htm). The original manual follows.\n')
K6 = 'https://littlelimit.net/arc/k6x8/k6x8_bdf_2023-10-19.zip'
K12 = 'https://littlelimit.net/arc/k12x8/k12x8_bdf_2021-05-05.zip'
P = [F('k6x8-gothic', 'k6x8 Gothic', 'Num Kadoma', 'Kadoma license', ('zip', K6, 'k6x8_gothic.bdf'), ('cat', ('text', NOTE.format(url='https://littlelimit.net/k6x8.htm')), ('zip', K6, 'k6x8.txt')),
       'https://littlelimit.net/k6x8.htm', 'bdf', ['cjk', 'small', 'monospace'], 'k6x8', 'Gothic'),
     F('k6x8-mincho', 'k6x8 Mincho', 'Num Kadoma', 'Kadoma license', ('zip', K6, 'k6x8_mincho.bdf'), ('cat', ('text', NOTE.format(url='https://littlelimit.net/k6x8.htm')), ('zip', K6, 'k6x8.txt')),
       'https://littlelimit.net/k6x8.htm', 'bdf', ['cjk', 'small', 'monospace'], 'k6x8', 'Mincho'),
     F('k12x8', 'k12x8', 'Num Kadoma', 'Kadoma license', ('zip', K12, 'k12x8.bdf'), ('cat', ('text', NOTE.format(url='https://littlelimit.net/k12x8.htm')), ('zip', K12, 'k12x8.txt')),
       'https://littlelimit.net/k12x8.htm', 'bdf', ['cjk', 'small'], 'k12x8', 'Regular')]
traiter(P, DL, OUTIL)
