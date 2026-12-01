"""Convert a pixel font distributed as TTF or OTF into hashfont text.

Pixel fonts are drawn on a grid: every outline point sits on a multiple of one unit.
This script finds that unit, then samples the centre of every grid cell inside each
glyph's advance to know whether the pixel is filled.

    python3 tools/ttf2hashfont.py font.ttf out.txt --license OFL-1.1 [--author NAME]
"""
import sys, math, argparse
from functools import reduce
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.pointInsidePen import PointInsidePen

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--license', default=''); ap.add_argument('--author', default='')
ap.add_argument('--unit', type=int, default=0)
a = ap.parse_args()

f = TTFont(a.src)
gs = f.getGlyphSet()
cmap = f.getBestCmap()
upm = f['head'].unitsPerEm

def points(name):
    pen = DecomposingRecordingPen(gs)
    gs[name].draw(pen)
    pts = []
    for op, args in pen.value:
        pts.extend(args)
    return pts

# the grid unit: greatest common divisor of every coordinate used by the outlines
vals = set()
for cp, name in list(cmap.items())[:400]:
    for x, y in points(name):
        if abs(x - round(x)) < 1e-6 and abs(y - round(y)) < 1e-6:
            vals.add(abs(int(round(x)))); vals.add(abs(int(round(y))))
vals.discard(0)
unit = a.unit or (reduce(math.gcd, vals) if vals else 0)
if unit < upm / 64:
    sys.exit(f'{a.src}: not a pixel grid (unit {unit} for {upm} units per em); pass --unit if you know it')

hhea = f['hhea']
ys = [y for cp, n in cmap.items() for _, y in points(n)] or [0]
asc = max(round(hhea.ascent / unit), math.ceil(max(ys) / unit))
desc = max(round(-hhea.descent / unit), math.ceil(-min(ys) / unit), 0)
H = asc + desc

def nom(cp):
    return 'space' if cp == 32 else chr(cp)

lignes = []
glyphes = []
for cp in sorted(cmap):
    if cp < 32 or cp == 127 or 0x80 <= cp < 0xa0 or cp > 0xffff or 0xd800 <= cp < 0xe000:
        continue
    name = cmap[cp]
    adv = f['hmtx'][name][0]
    W = max(1, round(adv / unit))
    rangs = []
    for r in range(H):
        y = (asc - r - 0.5) * unit
        row = ''
        for c in range(W):
            pen = PointInsidePen(gs, ((c + 0.5) * unit, y))
            gs[name].draw(pen)
            row += '#' if pen.getResult() else '.'
        rangs.append(row)
    glyphes.append((nom(cp), rangs))

def trouve(n):
    for k, r in glyphes:
        if k == n:
            y = next((i for i, l in enumerate(r) if '#' in l), None)
            return None if y is None else asc - y
    return None

names = f['name']
fam = names.getDebugName(16) or names.getDebugName(1) or 'Imported'
auteur = a.author or names.getDebugName(9) or names.getDebugName(8) or ''
t = f'// {fam}, imported from {a.src.split("/")[-1]}\n\nname        {fam}\n'
if auteur: t += f'author      {auteur}\n'
if a.license: t += f'license     {a.license}\n'
t += f'ascent      {asc}\ndescent     {desc}\n'
cap, xh = trouve('H'), trouve('x')
if cap: t += f'cap-height  {cap}\n'
if xh: t += f'x-height    {xh}\n'
t += 'spacing     0\n\n'
for n, r in glyphes:
    t += f'{n}:\n' + '\n'.join(r) + '\n\n'
open(a.out, 'w').write(t)
print(f'{a.out}: {len(glyphes)} glyphs, {H} px tall (unit {unit})')
