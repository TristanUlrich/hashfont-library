# Contributing to the hashfont library

Thank you for adding a font. The library only keeps fonts that anyone may use, change and
share, with their license and their author's name.

## A font you made

1. Draw it in [hashfont](https://tristanulrich.github.io/hashfont/app/) and export the `.txt`
   (File, Export, Download .txt), or write the file by hand: the format is described in
   [FORMAT.md](https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md).
2. Choose a license. The SIL Open Font License (OFL-1.1) is the usual choice for fonts;
   MIT, BSD, CC BY and CC0 are fine too.
3. Add a folder `fonts/<slug>/`, where `<slug>` is the name in lowercase with dashes:

   ```
   fonts/my-font/
     my-font.txt
     font.json
     LICENSE.txt
   ```

## A font made by someone else

Only if its license allows redistribution and modification, and only from its official
source. Convert it with `hashfont import font.bdf -o font.txt` (BDF, YAFF) or
`python3 tools/ttf2hashfont.py font.ttf font.txt` (a TTF drawn on a square pixel grid; dot
fonts, diagonals and stretched pixels are refused). Keep the license file unchanged, and
write the source and the date of conversion in `font.json`.

Under the OFL, a font with a Reserved Font Name must get a new name once converted. Say
which font it comes from in `based_on`.

## font.json

```json
{
  "name": "Leggie 18",
  "family": "Leggie",
  "variant": "18",
  "author": "Wiktor Kerr",
  "license": "CC-BY-4.0",
  "commercial": true,
  "attribution": "Leggie 18 by Wiktor Kerr, Creative Commons Attribution 4.0, converted to the hashfont format",
  "source": "https://github.com/wikkyk/leggie",
  "original_format": "BDF",
  "reserved_font_name": false,
  "converted": "2026-12-01",
  "tags": ["terminal", "monospace"],
  "added": "2026-12-01"
}
```

`license` is an [SPDX id](https://spdx.org/licenses/). `family` and `variant` are optional.
Useful tags: `terminal`, `monospace`, `display`, `small`, `game`, `retro`, `ui`, `caps`,
`blackletter`, `serif`, `handwriting`, `icons`, `cjk`, `multiscript`, `bold`.

## Before the pull request

```sh
node tools/build.mjs path/to/hashfont      # checks every font, rebuilds index.json and the catalogue
node tools/specimens.mjs path/to/hashfont  # draws the specimen images
```

The build stops on any error found by `hashfont check`, with the line number.
