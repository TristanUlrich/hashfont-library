"""Lot 5: UW ttyp0, the X11 Clean, Sony and ClearlyU fonts, Misaki, Proggy, Tom Thumb, creep2,
Monogram, Bytesized, NF Pixels, Pixel Code.
    python3 -I tools/lot5.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
OFL = 'OFL-1.1'
GH = 'https://raw.githubusercontent.com/'
P = []

# UW ttyp0 (Uwe Waldmann): converting the format changes no glyph, so the name stays (ttyp0 License, clause 2)
T = 'ttyp0/uw-ttyp0-2.1.tar.gz'
for t in ['11', '12', '13', '14', '15', '16', '17', '18', '22']:
    for suf, v in [('', ''), ('b', ' Bold'), ('i', ' Italic')]:
        P.append(F(f'uw-ttyp0-{t}{"-bold" if suf == "b" else "-italic" if suf == "i" else ""}', f'UW ttyp0 {t}{v}', 'Uwe Waldmann', 'TTYP0',
                   ('tar', T, f'uw-ttyp0-2.1/bdf/t0-{t}{suf}.bdf'), ('tar', T, 'uw-ttyp0-2.1/LICENSE'), 'https://people.mpi-inf.mpg.de/~uwe/misc/uw-ttyp0/', 'bdf',
                   ['terminal', 'monospace', 'multiscript'] + (['bold'] if suf == 'b' else []), 'UW ttyp0', f'{t}{v}'))

# X11 Clean (Dale Schumacher), Sony fixed, ClearlyU (NMSU)
S = 'schumacher/font-schumacher-misc-1.1.3.tar.xz'
for f in ['clR4x6', 'clR5x6', 'clR5x8', 'clR5x10', 'clR6x6', 'clR6x8', 'clR6x10', 'clB6x10', 'clR6x12', 'clB6x12', 'clI6x12', 'clR6x13', 'clR7x8', 'clR7x10', 'clR7x12', 'clR7x14',
          'clR8x8', 'clB8x8', 'clI8x8', 'clR8x10', 'clB8x10', 'clR8x12', 'clB8x12', 'clR8x13', 'clB8x13', 'clR8x14', 'clB8x14', 'clR8x16', 'clB8x16', 'clR9x15', 'clB9x15']:
    v = f[3:] + {'R': '', 'B': ' Bold', 'I': ' Italic'}[f[2]]
    P.append(F('clean-' + v.lower().replace(' ', '-'), 'Clean ' + v, 'Dale Schumacher', 'HPND', ('tar', S, f'font-schumacher-misc-1.1.3/{f}.bdf'), ('tar', S, 'font-schumacher-misc-1.1.3/COPYING'),
               'https://gitlab.freedesktop.org/xorg/font/schumacher-misc', 'bdf', ['terminal', 'monospace', 'retro'] + (['bold'] if 'Bold' in v else []), 'Clean', v))
S = 'sony/font-sony-misc-1.0.4.tar.xz'
for f, v in [('8x16', '8x16'), ('12x24', '12x24'), ('8x16rk', '8x16 Kana'), ('12x24rk', '12x24 Kana')]:
    P.append(F('sony-fixed-' + v.lower().replace(' ', '-'), 'Sony Fixed ' + v, 'Sony Corporation', 'HPND', ('tar', S, f'font-sony-misc-1.0.4/{f}.bdf'), ('tar', S, 'font-sony-misc-1.0.4/COPYING'),
               'https://gitlab.freedesktop.org/xorg/font/sony-misc', 'bdf', ['terminal', 'monospace', 'retro'] + (['cjk'] if 'Kana' in v else []), 'Sony Fixed', v))
S = 'mutt/font-mutt-misc-1.0.4.tar.xz'
for f, v in [('cu12', '12'), ('cu-alt12', '12 Alt'), ('cuarabic12', '12 Arabic'), ('cudevnag12', '12 Devanagari')]:
    P.append(F('clearlyu-' + v.lower().replace(' ', '-'), 'ClearlyU ' + v, 'Mark Leisher, Computing Research Lab, NMSU', 'MIT', ('tar', S, f'font-mutt-misc-1.0.4/{f}.bdf'), ('tar', S, 'font-mutt-misc-1.0.4/COPYING'),
               'https://gitlab.freedesktop.org/xorg/font/mutt-misc', 'bdf', ['ui', 'multiscript'], 'ClearlyU', v))

# Misaki (Num Kadoma): 8x8 Japanese, unlimited permission to use, copy, distribute and modify
Z = 'misaki/misaki_bdf_2021-05-05.zip'
for f, v in [('misaki_gothic', 'Gothic'), ('misaki_gothic_2nd', 'Gothic 2nd'), ('misaki_mincho', 'Mincho')]:
    P.append(F(f.replace('_', '-'), 'Misaki ' + v, 'Num Kadoma', 'LicenseRef-Misaki', ('zip', Z, f + '.bdf'),
               ('cat', ('text', 'Misaki font, Copyright (C) 2002-2021 Num Kadoma. https://littlelimit.net/misaki.htm\nThe author grants unlimited permission to use, copy and distribute these fonts, with or without modification, commercially or not, without warranty (https://littlelimit.net/font.htm). The original notice follows.\n'), ('zip', Z, 'misaki.txt')),
               'https://littlelimit.net/misaki.htm', 'bdf', ['small', 'cjk', 'multiscript'], 'Misaki', v))

# Single fonts
P.append(F('tom-thumb', 'Tom Thumb', 'Brian Swetland and Robey Pointer', 'MIT', ('url', 'https://robey.lag.net/downloads/tom-thumb.bdf'),
           ('text', 'Tom Thumb, a 3x5 font by Brian Swetland, modified by Robey Pointer.\nThe BDF file states COPYRIGHT "MIT". In 2015 the author added that the font may also be used under CC0 or CC-BY 3.0:\nhttps://robey.lag.net/2010/01/23/tiny-monospace-font.html\n'),
           'https://robey.lag.net/2010/01/23/tiny-monospace-font.html', 'bdf', ['small', 'monospace']))
P.append(F('creep2', 'creep2', 'Romeo Van Snick and Raymond W. Ko', 'MIT', ('url', GH + 'raymond-w-ko/creep2/master/creep2-11.bdf'), ('url', GH + 'raymond-w-ko/creep2/master/LICENSE'),
           'https://github.com/raymond-w-ko/creep2', 'bdf', ['terminal', 'monospace', 'small']))
for f, v in [('ProggyClean', 'Clean'), ('ProggySmall', 'Small'), ('ProggySquare', 'Square'), ('ProggyTiny', 'Tiny')]:
    P.append(F('proggy-' + v.lower(), 'Proggy ' + v, 'Tristan Grimmer', 'MIT', ('url', GH + f'bluescan/proggyfonts/master/ProggyOriginal/{f}.ttf'), ('url', GH + 'bluescan/proggyfonts/master/LICENSE'),
               'https://github.com/bluescan/proggyfonts', 'ttf', ['terminal', 'monospace', 'ui'], 'Proggy', v))
P.append(F('monogram', 'Monogram', 'Vinícius Menézio', 'CC0-1.0', ('url', 'https://gitlab.com/datagoblin/monogram/-/raw/main/source/ttf/monogram.ttf'),
           ('cat', ('text', 'Monogram by Vinícius Menézio (datagoblin) is released under CC0 1.0 on https://datagoblin.itch.io/monogram . The repository license follows.\n'), ('url', 'https://gitlab.com/datagoblin/monogram/-/raw/main/LICENSE')),
           'https://datagoblin.itch.io/monogram', 'ttf', ['game', 'small', 'monospace']))
GF = GH + 'google/fonts/main/ofl/'
P.append(F('bytesized', 'Bytesized', 'balt-dev', OFL, ('url', GF + 'bytesized/Bytesized-Regular.ttf'), ('url', GF + 'bytesized/OFL.txt'),
           'https://github.com/balt-dev/bytesized-gf', 'ttf', ['small', 'display']))
P.append(F('nf-pixels', 'NF Pixels', 'Steve Gigou', OFL, ('url', GH + 'sgigou/NF-Pixels/master/fonts/ttf/NFPixels-Regular.ttf'), ('url', GH + 'sgigou/NF-Pixels/master/LICENSE'),
           'https://github.com/sgigou/NF-Pixels', 'ttf', ['ui', 'icons']))
P.append(F('pixel-code', 'Pixel Code', 'Qwerasd', OFL, ('url', GH + 'qwerasd205/PixelCode/main/dist/ttf/PixelCode.ttf'), ('url', GH + 'qwerasd205/PixelCode/main/LICENSE'),
           'https://github.com/qwerasd205/PixelCode', 'ttf', ['terminal', 'monospace']))

traiter(P, DL, OUTIL)
