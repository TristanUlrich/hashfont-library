"""Lot 14 (14 December 2026, asked by Tristan: more game fonts): the Not Jam Font Pack.

Not Jam's pack on itch.io (https://not-jam.itch.io/not-jam-font-pack) gathers its fonts, each in
its own folder with a Licence.txt holding the CC0 1.0 legal text; the page states "Asset license
Creative Commons Zero v1.0 Universal". Each font comes at a base size and at a larger one: only
the base size is kept, the larger one is the same drawing.

Left out: Toolkit 15, Old Style 11 and Slab Serif 11 (not on a square pixel grid, ttf2hashfont
refuses them), Signature 17 (its letters land on several baselines once converted), and Chunky
Sans Original (the first drawing of Chunky Sans 6).

The archive is downloaded by hand from the pack's page into
<download-dir>/itch/not-jam-font-pack/"Not Jam Font Pack":
    python3 -I tools/lot14.py <download-dir> <path-to-hashfont>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from moteur import F, traiter
DL, OUTIL = sys.argv[1], sys.argv[2]
Z = 'itch/not-jam-font-pack/Not Jam Font Pack'
S = 'https://not-jam.itch.io/'
P = []
for dossier, fichier, nom, page, tags in [
        ('NotJamNovel13', 'Not Jam Novel 13', 'Not Jam Novel 13', 'not-jam-novel-13', ['serif']),
        ('NotJamBlackletter13', 'NotJamBlkltr13', 'Not Jam Blackletter 13', 'not-jam-blackletter-13', ['blackletter', 'game']),
        ('NotJamFaithless9', 'NotJamFaithless9', 'Not Jam Faithless 9', 'not-jam-faithless-9', ['game', 'small']),
        ('NotJamMonoOldPeculiar8', 'Not Jam Mono Old Peculiar 8', 'Not Jam Mono Old Peculiar 8', 'not-jam-old-peculiar-8', ['monospace', 'small', 'game']),
        ('NotJamPlay19', 'Not Jam Play 19', 'Not Jam Play 19', 'not-jam-play-19', ['display', 'game', 'bold']),
        ('NotJamMonoManuscript8', 'Not Jam Mono Manuscript 8', 'Not Jam Mono Manuscript 8', 'not-jam-font-pack', ['monospace', 'small', 'game']),
        ('NotJamGiantUI22', 'Not Jam Giant UI 22', 'Not Jam Giant UI 22', 'not-jam-giant-ui-22', ['ui', 'display', 'bold']),
        ('NotJamSerif12', 'Not Jam Serif 12', 'Not Jam Serif 12', 'not-jam-serif-12', ['serif']),
        ('NotJamGlasgow13', 'Not Jam Glasgow 13', 'Not Jam Glasgow 13', 'not-jam-glasgow-13', ['display', 'game', 'bold']),
        ('NotJamUI12', 'Not Jam UI 12', 'Not Jam UI 12', 'not-jam-ui-12', ['ui', 'bold']),
        ('BoreBlasters16', 'Bore Blasters 16', 'Bore Blasters 16', 'bore-blasters-16', ['display', 'game', 'bold']),
        ('NotJamLaika11', 'Not Jam Laika 11', 'Not Jam Laika 11', 'not-jam-laika-11', ['display', 'game', 'bold']),
        ('NotJamMonoCrooked8', 'Not Jam Mono Crooked 8', 'Not Jam Mono Crooked 8', 'not-jam-mono-crooked-8', ['monospace', 'small', 'game']),
        ('NotJamSciMono10', 'NotJamSciMono10', 'Not Jam Sci Mono 10', 'not-jam-sci-mono-10', ['monospace', 'game']),
        ('NotJamUICondensed16', 'Not Jam UI Condensed 16', 'Not Jam UI Condensed 16', 'not-jam-ui-condensed-16', ['ui', 'bold']),
        ('NotJamMonoProphet8', 'Not Jam Mono Prophet 8', 'Not Jam Mono Prophet 8', 'not-jam-mono-prophet-8', ['monospace', 'small', 'game']),
        ('NotJamMonoClean8', 'Not Jam Mono Clean 8', 'Not Jam Mono Clean 8', 'not-jam-mono-clean-8', ['monospace', 'small']),
        ('NotJamScrawl9', 'NotJamScrawl9', 'Not Jam Scrawl 9', 'not-jam-scrawl-9', ['game', 'small']),
        ('NotJamSerif11', 'NotJamSerif11', 'Not Jam Serif 11', 'not-jam-serif-11', ['serif', 'small']),
        ('NotJamAtomic20', 'Not Jam Atomic 20', 'Not Jam Atomic 20', 'not-jam-atomic-20', ['display', 'game', 'bold']),
        ('UndeadPixelLight8', 'Undead Pixel 8', 'Undead Pixel Light 8', 'undead-pixel-light-8', ['game', 'small']),
        ('NotJamMonoCasual10', 'Not Jam Mono Casual 10', 'Not Jam Mono Casual 10', 'not-jam-mono-casual-10', ['monospace']),
        ('NotJamThirdDimension15', 'Not Jam Third Dimension 15', 'Not Jam Third Dimension 15', 'not-jam-third-dimension-15', ['display', 'game', 'bold']),
        ('NotJamMonoClean13', 'Not Jam Mono Clean 13', 'Not Jam Mono Clean 13', 'not-jam-mono-clean-13', ['monospace', 'ui']),
        ('NotJamChunkySans8', 'NotJamChunky8', 'Not Jam Chunky Sans 8', 'not-jam-chunky-sans-8', ['game', 'small', 'bold']),
        ('NotJamChunkySans6', 'Not Jam Chunky Sans 6', 'Not Jam Chunky Sans 6', 'not-jam-chunky-sans-6', ['game', 'small', 'bold'])]:
    base = f'NotJamFontPack/{dossier}/'
    P.append(F(nom.lower().replace(' ', '-'), nom, 'Not Jam', 'CC0-1.0', ('zip', Z, base + fichier + '.ttf'), ('zip', Z, base + 'Licence.txt'),
               S + page, 'ttf', tags))
traiter(P, DL, OUTIL)
