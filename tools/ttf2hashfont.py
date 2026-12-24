"""Convert a pixel font distributed as TTF or OTF into hashfont text.

Pixel fonts are drawn on a grid: every outline point sits on a multiple of one unit.
This script finds that unit, then samples the centre of every grid cell inside each
glyph's advance to know whether the pixel is filled.

    python3 tools/ttf2hashfont.py font.ttf out.txt --license OFL-1.1 [--author NAME]
"""
import sys, math, argparse, site
# lancé avec python3 -I (fichiers téléchargés) : on ajoute seulement le dossier des modules de l'utilisateur
if site.getusersitepackages() not in sys.path: sys.path.append(site.getusersitepackages())
from functools import reduce
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--license', default=''); ap.add_argument('--author', default='')
ap.add_argument('--unit', type=float, default=0)
ap.add_argument('--phase', type=float, default=None)  # x offset of the grid, when the outline points do not show it
a = ap.parse_args()

f = TTFont(a.src)
gs = f.getGlyphSet()
cmap = f.getBestCmap()
upm = f['head'].unitsPerEm

_traces = {}
def trace(name):
    # the outline, decoded once per glyph and kept: the font height and the drawing both need it
    if name not in _traces:
        pen = DecomposingRecordingPen(gs)
        gs[name].draw(pen)
        _traces[name] = pen.value
    return _traces[name]

def points(name):
    pts = []
    for op, args in trace(name):
        pts.extend(a for a in args if a is not None)
    return pts

# the grid unit: the largest step that explains almost every outline coordinate.
# A few stray points (an overlap, a rounded corner) must not hide the grid, and some
# grids are fractional (1000 units per em on 16 pixels is 62.5).
vals = []
for cp, name in list(cmap.items())[:500]:
    for x, y in points(name):
        vals.append(abs(x)); vals.append(abs(y))
vals = [v for v in vals if v > 0]
def score(u):
    if not vals: return 0
    ok = sum(1 for v in vals if abs(v / u - round(v / u)) < 0.02)
    return ok / len(vals)
candidats = set()
for n in range(4, 129):
    candidats.add(upm / n)
for v in set(round(v) for v in vals):
    if upm / 128 <= v <= upm / 4: candidats.add(v)
unit = a.unit or 0
if not unit:
    for u in sorted(candidats, reverse=True):
        if score(u) >= 0.95:
            unit = u; break
if not unit or unit < upm / 128:
    sys.exit(f'{a.src}: not a pixel grid; pass --unit if you know it')
hhea = f['hhea']
# the height follows the glyphs, not the tallest one: a few outsized glyphs (a tall symbol
# among thousands of letters, as in Fairfax) are cut rather than making every line huge
hauts, bas = [], []
for cp, n in cmap.items():
    pts = points(n)
    if pts: hauts.append(max(y for _, y in pts)); bas.append(min(y for _, y in pts))
quantile = lambda L, q: sorted(L)[min(len(L) - 1, int(q * len(L)))] if L else 0
asc = max(round(hhea.ascent / unit), math.ceil(quantile(hauts, 0.998) / unit))
desc = max(round(-hhea.descent / unit), math.ceil(-min(0, sorted(bas)[int(0.002 * len(bas))] if bas else 0) / unit), 0)
H = asc + desc

# the grid may be shifted: Monocraft draws its squares from 60 to 180 on a 120 grid. The
# offset is the most common remainder of the x coordinates; centres are sampled from there.
from collections import Counter
_xs = [x for cp, n in list(cmap.items())[:500] for x, _ in points(n)]
phase = Counter(round(x % unit, 3) for x in _xs).most_common(1)[0][0] if _xs else 0
if phase > unit / 2: phase -= unit
if a.phase is not None: phase = a.phase

def segments(name):
    """The outline as straight segments (curves cut in 8), drawn once per glyph."""
    segs, debut, cur = [], None, None
    def ligne(a, b):
        if a[1] != b[1]: segs.append((a, b))
    for op, args in trace(name):
        if op == 'moveTo': debut = cur = args[0]
        elif op == 'lineTo': ligne(cur, args[0]); cur = args[0]
        elif op in ('qCurveTo', 'curveTo'):
            pts = [cur] + list(args)
            if op == 'qCurveTo' and args[-1] is None: pts = pts[:-1]
            # simple subdivision of the control polygon: enough for pixel outlines, exact for lines
            for k in range(1, len(pts)):
                a, b = pts[k - 1], pts[k]
                for t in range(8):
                    p0 = (a[0] + (b[0] - a[0]) * t / 8, a[1] + (b[1] - a[1]) * t / 8)
                    p1 = (a[0] + (b[0] - a[0]) * (t + 1) / 8, a[1] + (b[1] - a[1]) * (t + 1) / 8)
                    ligne(p0, p1)
            cur = pts[-1]
        elif op in ('closePath', 'endPath'):
            if cur is not None and debut is not None: ligne(cur, debut)
            cur = debut
    return segs

def rangs_de(name, W, c0=0):
    """Each pixel centre is inside when the outline winds around it (nonzero rule), found row by
    row from where the horizontal line through the centres crosses the outline."""
    segs = segments(name)
    out = []
    for r in range(H):
        y = (asc - r - 0.5) * unit
        cross = []
        for (x0, y0), (x1, y1) in segs:
            if (y0 <= y < y1) or (y1 <= y < y0):
                cross.append((x0 + (y - y0) * (x1 - x0) / (y1 - y0), 1 if y1 > y0 else -1))
        cross.sort()
        row, w, i = [], 0, 0
        for c in range(c0, c0 + W):
            x = phase + (c + 0.5) * unit
            while i < len(cross) and cross[i][0] <= x: w += cross[i][1]; i += 1
            row.append('#' if w != 0 else '.')
        out.append(''.join(row))
    return out

def nom(cp):
    return 'space' if cp == 32 else chr(cp)

lignes = []
glyphes = []
for cp in sorted(cmap):
    import unicodedata
    if cp > 0xffff or 0xd800 <= cp < 0xe000 or (cp != 32 and unicodedata.category(chr(cp))[0] in 'CZ'):
        continue
    name = cmap[cp]
    adv = f['hmtx'][name][0]
    W = max(1, round(adv / unit))
    if W > 64: continue  # pas un caractère de police pixel
    # a letter whose ink leaves its box (î in a narrow font) gets a wider box, or its accent would be
    # cut. Combining marks and Arabic letters keep theirs: they are meant to overlap their neighbour.
    c0, pts = 0, points(name)
    if pts and unicodedata.category(chr(cp)) != 'Mn' and unicodedata.bidirectional(chr(cp)) != 'AL':
        c0 = min(0, math.floor((min(x for x, _ in pts) - phase) / unit + 0.02))
        c1 = max(W, math.ceil((max(x for x, _ in pts) - phase) / unit - 0.02))
        # beyond half its width again, it is an overlay sign, not an accent
        if c1 - c0 <= max(W + 2, W * 1.5): W = c1 - c0
        else: c0 = 0
    rangs = rangs_de(name, W, c0)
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
print(f'{a.out}: {len(glyphes)} glyphs, {H} px tall (unit {unit:g})')
