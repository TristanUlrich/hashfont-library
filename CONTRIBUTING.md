# Contributing to the hashfont library

Thank you for adding a font. The library only keeps fonts that anyone may use, change and
share, with their license and their author's name.

## The easy way: no git

Draw your font in [hashfont](https://tristanulrich.github.io/hashfont/app/), export the `.txt`
(File, Export, Download .txt) and
[open a "Submit a font you made" issue](../../issues/new?template=submit-your-font.yml): name,
license, the file dragged in. We run the checks below, add the folder for you and credit you.

## A font you made, by pull request

1. Draw it in [hashfont](https://tristanulrich.github.io/hashfont/app/) and export the `.txt`
   (File, Export, Download .txt), or write the file by hand: the format is described in
   [FORMAT.md](https://github.com/TristanUlrich/hashfont/blob/main/docs/FORMAT.md).
2. Choose a license. The SIL Open Font License (OFL-1.1) is the usual choice for fonts;
   CC0-1.0 lets people use it without naming you; CC-BY-4.0, MIT, BSD, 0BSD, Unlicense and
   Apache-2.0 are fine too. Licenses that forbid commercial use or changes (NC, ND) are not
   accepted: everything here can be shipped in a game or a product. `LICENSE.txt` is the full
   text of the license, with a first line like `Copyright 2026 Jane Doe`.
3. Add a folder `fonts/<slug>/`, where `<slug>` is the name in lowercase with dashes:

   ```
   fonts/my-font/
     my-font.txt
     font.json
     LICENSE.txt
   ```

   In `font.json`, add `"community": true` and your GitHub name in `"github"`: the font then
   shows as made by you for the library, and joins the community fonts.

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
node tools/check-submission.mjs path/to/hashfont fonts/my-font
```

It checks the three files, `font.json`, that the license is one of the accepted ones and that
`LICENSE.txt` holds its text, that `hashfont check` finds no error, and that the font is not
already here under another name (90% of its letters and digits drawn the same as a font of the
library). Each problem says what to do. The same check runs on every pull request.

Then, if you want to see the font in the catalogue:

```sh
node tools/build.mjs path/to/hashfont      # checks every font, rebuilds index.json and the catalogue
node tools/specimens.mjs path/to/hashfont  # draws the specimen images
```

The build stops on any error found by `hashfont check`, with the line number.
