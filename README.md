# hashfont library

Free pixel fonts you can use, change and ship. Every font is a readable
[hashfont](https://github.com/TristanUlrich/hashfont) text file, where each glyph is a block of
`#` and `.`, kept with its original license and a link to its source.

**[Browse the library](https://tristanulrich.github.io/hashfont/app/#library)** ·
[Add your font](#add-your-font) · [For scripts and AI agents](#for-scripts-and-ai-agents) ·
[Licenses](#licenses)

<!-- stats -->
**119 fonts in 40 families, 337,083 glyphs**, from 6 to 43 pixels tall.

| License | Fonts |
|---|---|
| OFL-1.1 | 38 |
| CC-BY-SA-4.0 | 36 |
| Public domain | 19 |
| CC-BY-4.0 | 12 |
| BSD-2-Clause | 5 |
| 0BSD | 4 |
| WTFPL | 4 |
| MIT | 1 |

Writing systems (families): Latin 40, Latin Extended 34, Greek 29, Cyrillic 28, Hebrew 20, Box drawing 10, Braille 10, Japanese kana 5, Chinese characters 4, Korean 2, Arabic 1, Thai 1.
<!-- /stats -->

## Use a font

In the browser, open the [library](https://tristanulrich.github.io/hashfont/app/#library):
type your own text to preview every font, filter by style, height, writing system or width,
and open a font's page to see all its glyphs, its measures and its license. From there,
download it as TTF, WOFF2, BDF or text, or open it in the editor to make your own version.

Every font also has its own address, for example
[`#font/spleen-8x16`](https://tristanulrich.github.io/hashfont/app/#font/spleen-8x16).

From the command line, the [hashfont tool](https://github.com/TristanUlrich/hashfont#command-line)
builds any of these files into real fonts:

```sh
hashfont build fonts/spleen-8x16/spleen-8x16.txt -o dist   # .ttf .woff2 .bdf .yaff .css
hashfont render fonts/jersey-10/jersey-10.txt "GAME OVER" -o title.png
```

## For scripts and AI agents

Everything is plain text and JSON, served as static files:

| What | Where |
|---|---|
| The list of every font, with its measures | [`index.json`](index.json) |
| A font, as text | `https://tristanulrich.github.io/hashfont-library/fonts/<slug>/<slug>.txt` |
| Its license, unchanged | `https://tristanulrich.github.io/hashfont-library/fonts/<slug>/LICENSE.txt` |
| A light version with the Latin glyphs only | `https://tristanulrich.github.io/hashfont-library/previews/<slug>.txt` |

Each entry of `index.json` gives `name`, `family`, `variant`, `author`, `license` (SPDX id),
`commercial`, `attribution` (the credit line to copy), `source`, `height`, `ascent`,
`descent`, `cap-height`, `x-height`, `monospace`, `glyphs`, `scripts` (writing systems,
measured from the glyphs), `coverage` (per language, in percent) and `tags`.

An agent can pick a font that fits a brief ("a 7 px monospace with Cyrillic, free for
commercial use"), read it, change a few glyphs in the text and check the result with
`hashfont check --json`.

## Catalogue

<!-- catalogue -->
| Specimen | Family |
|---|---|
| <img src="specimens/ark-pixel.png" alt="Ark Pixel" width="420"> | **Ark Pixel**<br>TakWolf<br>OFL-1.1, 2 styles, 10 to 12 px, 23,893 glyphs<br>Latin Extended, Japanese kana, Chinese characters, Box drawing, Braille, Greek, Cyrillic<br>[10 px](fonts/ark-pixel-10/) · [12 px](fonts/ark-pixel-12/) |
| <img src="specimens/carreau.png" alt="Carreau" width="420"> | **Carreau**<br>Tristan Ulrich<br>OFL-1.1, 13 px, 155 glyphs<br>[folder](fonts/carreau/) |
| <img src="specimens/cherry.png" alt="Cherry" width="420"> | **Cherry**<br>turquoise-hexagon<br>0BSD, 4 styles, 11 to 13 px, 189 glyphs<br>[11](fonts/cherry-11-r/) · [11 Bold](fonts/cherry-11-b/) · [13](fonts/cherry-13-r/) · [13 Bold](fonts/cherry-13-b/) |
| <img src="specimens/cozette.png" alt="Cozette" width="420"> | **Cozette**<br>the-moonwitch<br>MIT, 13 px, 4,048 glyphs<br>Latin Extended, Greek, Cyrillic, Japanese kana, Box drawing, Braille<br>[folder](fonts/cozette/) |
| <img src="specimens/departure-mono.png" alt="Departure Mono" width="420"> | **Departure Mono**<br>Helena Zhang<br>OFL-1.1, 14 px, 1,067 glyphs<br>Latin Extended, Greek, Cyrillic, Box drawing<br>[folder](fonts/departure-mono/) |
| <img src="specimens/eldur.png" alt="Eldur" width="420"> | **Eldur**<br>Benjamin Pang<br>OFL-1.1, 13 px, 2,482 glyphs<br>Latin Extended, Greek, Cyrillic, Box drawing, Braille<br>[folder](fonts/eldur/) |
| <img src="specimens/fixed.png" alt="Fixed" width="420"> | **Fixed**<br>Markus Kuhn and contributors<br>Public domain, 19 styles, 6 to 20 px, 5,178 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Box drawing, Braille, Thai, Arabic<br>[4x6](fonts/fixed-4x6/) · [5x7](fonts/fixed-5x7/) · [5x8](fonts/fixed-5x8/) · [6x9](fonts/fixed-6x9/) · [6x10](fonts/fixed-6x10/) · [6x12](fonts/fixed-6x12/) · [6x13](fonts/fixed-6x13/) · [7x13](fonts/fixed-7x13/) · [8x13](fonts/fixed-8x13/) · [6x13 Bold](fonts/fixed-6x13b/) · [7x13 Bold](fonts/fixed-7x13b/) · [8x13 Bold](fonts/fixed-8x13b/) · [7x14](fonts/fixed-7x14/) · [7x14 Bold](fonts/fixed-7x14b/) · [9x15](fonts/fixed-9x15/) · [9x15 Bold](fonts/fixed-9x15b/) · [9x18](fonts/fixed-9x18/) · [9x18 Bold](fonts/fixed-9x18b/) · [10x20](fonts/fixed-10x20/) |
| <img src="specimens/fusion-pixel.png" alt="Fusion Pixel" width="420"> | **Fusion Pixel**<br>TakWolf<br>OFL-1.1, 8 px, 28,345 glyphs<br>Latin Extended, Japanese kana, Chinese characters, Korean, Box drawing, Braille<br>[folder](fonts/fusion-pixel-8/) |
| <img src="specimens/galmuri.png" alt="Galmuri" width="420"> | **Galmuri**<br>Lee Minseo<br>OFL-1.1, 9 styles, 9 to 21 px, 20,751 glyphs<br>Latin Extended, Japanese kana, Chinese characters, Korean, Box drawing, Braille, Greek, Cyrillic<br>[Mono 7](fonts/galmuri-mono-7/) · [7](fonts/galmuri-7/) · [9](fonts/galmuri-9/) · [Mono 9](fonts/galmuri-mono-9/) · [11](fonts/galmuri-11/) · [11 Condensed](fonts/galmuri-11-condensed/) · [Mono 11](fonts/galmuri-mono-11/) · [11 Bold](fonts/galmuri-11-bold/) · [14](fonts/galmuri-14/) |
| <img src="specimens/gohufont.png" alt="Gohufont" width="420"> | **Gohufont**<br>Hugo Chargois<br>WTFPL, 4 styles, 11 to 14 px, 189 glyphs<br>[11](fonts/gohufont-11/) · [11 Bold](fonts/gohufont-11b/) · [14](fonts/gohufont-14/) · [14 Bold](fonts/gohufont-14b/) |
| <img src="specimens/jacquard.png" alt="Jacquard" width="420"> | **Jacquard**<br>Sarah Cadigan-Fried<br>OFL-1.1, 2 styles, 21 to 43 px, 329 glyphs<br>Latin Extended<br>[12](fonts/jacquard-12/) · [24](fonts/jacquard-24/) |
| <img src="specimens/jacquarda-bastarda-9.png" alt="Jacquarda Bastarda 9" width="420"> | **Jacquarda Bastarda 9**<br>Sarah Cadigan-Fried<br>OFL-1.1, 17 px, 329 glyphs<br>Latin Extended<br>[folder](fonts/jacquarda-bastarda-9/) |
| <img src="specimens/jersey.png" alt="Jersey" width="420"> | **Jersey**<br>Sarah Cadigan-Fried<br>OFL-1.1, 4 styles, 20 to 43 px, 330 glyphs<br>Latin Extended<br>[10](fonts/jersey-10/) · [15](fonts/jersey-15/) · [20](fonts/jersey-20/) · [25](fonts/jersey-25/) |
| <img src="specimens/kirsch.png" alt="Kirsch" width="420"> | **Kirsch**<br>molarmanful<br>OFL-1.1, 16 px, 4,316 glyphs<br>Latin Extended, Greek, Cyrillic, Box drawing, Braille<br>[folder](fonts/kirsch/) |
| <img src="specimens/leggie.png" alt="Leggie" width="420"> | **Leggie**<br>Wiktor Kerr<br>CC-BY-4.0, 12 styles, 12 to 24 px, 1,705 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Braille<br>[12](fonts/leggie-12/) · [12 Italic](fonts/leggie-12i/) · [12 Bold](fonts/leggie-12b/) · [12 Bold Italic](fonts/leggie-12bi/) · [18](fonts/leggie-18/) · [18 Italic](fonts/leggie-18i/) · [18 Bold](fonts/leggie-18b/) · [18 Bold Italic](fonts/leggie-18bi/) · [24](fonts/leggie-24/) · [24 Italic](fonts/leggie-24i/) · [24 Bold](fonts/leggie-24b/) · [24 Bold Italic](fonts/leggie-24bi/) |
| <img src="specimens/micro-5.png" alt="Micro 5" width="420"> | **Micro 5**<br>Sarah Cadigan-Fried<br>OFL-1.1, 12 px, 329 glyphs<br>Latin Extended<br>[folder](fonts/micro-5/) |
| <img src="specimens/monocraft.png" alt="Monocraft" width="420"> | **Monocraft**<br>Idrees Hassan<br>OFL-1.1, 12 px, 1,448 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/monocraft/) |
| <img src="specimens/pxplus-amstrad-pc.png" alt="PxPlus Amstrad PC" width="420"> | **PxPlus Amstrad PC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-amstrad-pc/) |
| <img src="specimens/pxplus-ast-premiumexec.png" alt="PxPlus AST PremiumExec" width="420"> | **PxPlus AST PremiumExec**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 19 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-ast-premiumexec/) |
| <img src="specimens/pxplus-cordata-ppc-21.png" alt="PxPlus Cordata PPC-21" width="420"> | **PxPlus Cordata PPC-21**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 26 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-cordata-ppc-21/) |
| <img src="specimens/pxplus-cordata-ppc-400.png" alt="PxPlus Cordata PPC-400" width="420"> | **PxPlus Cordata PPC-400**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 32 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-cordata-ppc-400/) |
| <img src="specimens/pxplus-hp-100lx.png" alt="PxPlus HP 100LX" width="420"> | **PxPlus HP 100LX**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 8 to 12 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[6x8](fonts/pxplus-hp-100lx-6x8/) · [8x8](fonts/pxplus-hp-100lx-8x8/) · [10x11](fonts/pxplus-hp-100lx-10x11/) · [16x12](fonts/pxplus-hp-100lx-16x12/) |
| <img src="specimens/pxplus-ibm-bios.png" alt="PxPlus IBM BIOS" width="420"> | **PxPlus IBM BIOS**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 747 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-ibm-bios/) |
| <img src="specimens/pxplus-ibm-cga.png" alt="PxPlus IBM CGA" width="420"> | **PxPlus IBM CGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-ibm-cga/) |
| <img src="specimens/pxplus-ibm-cgathin.png" alt="PxPlus IBM CGAthin" width="420"> | **PxPlus IBM CGAthin**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-ibm-cgathin/) |
| <img src="specimens/pxplus-ibm-ega.png" alt="PxPlus IBM EGA" width="420"> | **PxPlus IBM EGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 8 to 14 px, 747 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[8x8](fonts/pxplus-ibm-ega-8x8/) · [9x8](fonts/pxplus-ibm-ega-9x8/) · [8x14](fonts/pxplus-ibm-ega-8x14/) · [9x14](fonts/pxplus-ibm-ega-9x14/) |
| <img src="specimens/pxplus-ibm-mda.png" alt="PxPlus IBM MDA" width="420"> | **PxPlus IBM MDA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 14 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-ibm-mda/) |
| <img src="specimens/pxplus-ibm-vga.png" alt="PxPlus IBM VGA" width="420"> | **PxPlus IBM VGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 5 styles, 8 to 16 px, 747 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[9x8](fonts/pxplus-ibm-vga-9x8/) · [8x14](fonts/pxplus-ibm-vga-8x14/) · [9x14](fonts/pxplus-ibm-vga-9x14/) · [8x16](fonts/pxplus-ibm-vga-8x16/) · [9x16](fonts/pxplus-ibm-vga-9x16/) |
| <img src="specimens/pxplus-ibm-xga-ai.png" alt="PxPlus IBM XGA-AI" width="420"> | **PxPlus IBM XGA-AI**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 20 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-ibm-xga-ai-12x20/) |
| <img src="specimens/pxplus-rainbow100.png" alt="PxPlus Rainbow100" width="420"> | **PxPlus Rainbow100**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 10 to 20 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[re 40](fonts/pxplus-rainbow100-re-40/) · [re 66](fonts/pxplus-rainbow100-re-66/) · [re 132](fonts/pxplus-rainbow100-re-132/) · [re 80](fonts/pxplus-rainbow100-re-80/) |
| <img src="specimens/pxplus-tandy1k-ii.png" alt="PxPlus Tandy1K-II" width="420"> | **PxPlus Tandy1K-II**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 9 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[200L](fonts/pxplus-tandy1k-ii-200l/) · [225L](fonts/pxplus-tandy1k-ii-225l/) |
| <img src="specimens/pxplus-toshibasat.png" alt="PxPlus ToshibaSat" width="420"> | **PxPlus ToshibaSat**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 6 styles, 8 to 16 px, 747 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[8x8](fonts/pxplus-toshibasat-8x8/) · [9x8](fonts/pxplus-toshibasat-9x8/) · [8x14](fonts/pxplus-toshibasat-8x14/) · [9x14](fonts/pxplus-toshibasat-9x14/) · [8x16](fonts/pxplus-toshibasat-8x16/) · [9x16](fonts/pxplus-toshibasat-9x16/) |
| <img src="specimens/pxplus-toshibatxl1.png" alt="PxPlus ToshibaTxL1" width="420"> | **PxPlus ToshibaTxL1**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-toshibatxl1-8x16/) |
| <img src="specimens/pxplus-toshibatxl2.png" alt="PxPlus ToshibaTxL2" width="420"> | **PxPlus ToshibaTxL2**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 746 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew<br>[folder](fonts/pxplus-toshibatxl2-8x16/) |
| <img src="specimens/retro-pixel.png" alt="Retro Pixel" width="420"> | **Retro Pixel**<br>TakWolf<br>OFL-1.1, 6 styles, 9 to 20 px, 115 glyphs<br>[Petty 5H](fonts/retro-pixel-petty-5h/) · [Petty 5x5](fonts/retro-pixel-petty-5x5/) · [Arcade](fonts/retro-pixel-arcade/) · [Cute Mono](fonts/retro-pixel-cute-mono/) · [Cute Prop](fonts/retro-pixel-cute-prop/) · [Thick](fonts/retro-pixel-thick/) |
| <img src="specimens/scientifica.png" alt="Scientifica" width="420"> | **Scientifica**<br>Akshay Oppiliappan<br>OFL-1.1, 3 styles, 11 px, 1,010 glyphs<br>Latin Extended, Greek, Box drawing<br>[Regular](fonts/scientifica/) · [Italic](fonts/scientifica-italic/) · [Bold](fonts/scientifica-bold/) |
| <img src="specimens/silkscreen.png" alt="Silkscreen" width="420"> | **Silkscreen**<br>Jason Kottke<br>OFL-1.1, 2 styles, 10 px, 223 glyphs<br>[Regular](fonts/silkscreen/) · [Bold](fonts/silkscreen-bold/) |
| <img src="specimens/spleen.png" alt="Spleen" width="420"> | **Spleen**<br>Frederic Cambus<br>BSD-2-Clause, 5 styles, 8 to 32 px, 1,012 glyphs<br>Braille, Cyrillic, Latin Extended, Greek, Box drawing<br>[5x8](fonts/spleen-5x8/) · [6x12](fonts/spleen-6x12/) · [8x16](fonts/spleen-8x16/) · [12x24](fonts/spleen-12x24/) · [16x32](fonts/spleen-16x32/) |
| <img src="specimens/tiny5.png" alt="Tiny5" width="420"> | **Tiny5**<br>Stefan Schmidt<br>OFL-1.1, 9 px, 3,635 glyphs<br>Latin Extended, Greek, Cyrillic, Braille<br>[folder](fonts/tiny5/) |
| <img src="specimens/x8y12pxdenkichip.png" alt="x8y12pxDenkiChip" width="420"> | **x8y12pxDenkiChip**<br>hicchicc<br>OFL-1.1, 12 px, 3,453 glyphs<br>Japanese kana, Chinese characters<br>[folder](fonts/x8y12pxdenkichip/) |
<!-- /catalogue -->

## What is in each folder

```
fonts/spleen-8x16/
  spleen-8x16.txt   the font, one block of # and . per glyph
  font.json         name, family, author, license, source, tags
  LICENSE.txt       the original license, unchanged
```

`font.json` may say which `family` a font belongs to and its `variant` (for example
`"family": "Leggie", "variant": "18 Bold"`), so that sizes and weights show together.
Without them, names that differ only by a size or by "Bold" are grouped.

`tools/build.mjs` checks every font with `hashfont check`, measures it and writes
`index.json`, the light files in `previews/` and the numbers and catalogue of this page.
`tools/specimens.mjs` draws the images in `specimens/`.

## Licenses

Every font here allows redistribution and modification, and every one may be used in a
product you sell. What each license asks:

- **SIL Open Font License (OFL-1.1)**: keep the copyright and the license with the font. A
  changed version stays under the OFL, and may not use a Reserved Font Name. Some fonts here
  declare one: their converted versions carry a new name, and their `font.json` says which
  font they come from.
- **MIT, BSD-2-Clause**: keep the copyright notice and the license.
- **CC BY 4.0**: credit the author (the `attribution` line) and say that you changed it.
- **CC BY-SA 4.0**: the same, and a changed version of the font stays under CC BY-SA. Text
  or images you make with the font are not affected.
- **0BSD, WTFPL, public domain**: nothing is required. A credit is still kind.

The tools in `tools/` are under the MIT license (see [LICENSE](LICENSE)). Each font, and
its light copy in `previews/`, keeps the license in the font's own folder.

## Add your font

1. Draw it in [hashfont](https://tristanulrich.github.io/hashfont/app/), or convert it:
   `hashfont import myfont.bdf -o myfont.txt` (BDF and YAFF), or
   `python3 tools/ttf2hashfont.py myfont.ttf myfont.txt` for a TTF drawn on a pixel grid.
2. Add a folder `fonts/<slug>/` with the `.txt`, a `font.json` like the others and the
   `LICENSE.txt`. The license must allow redistribution and modification.
3. Open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for the details.

If you are not the author, link the official source in `font.json` and keep the original
license file. Found a problem with a font or its license?
[Open an issue](https://github.com/TristanUlrich/hashfont-library/issues).

## Thanks

To every author whose work is here: TakWolf, Lee Minseo, Frederic Cambus, the-moonwitch,
Hugo Chargois, turquoise-hexagon, Sarah Cadigan-Fried, Jason Kottke, Stefan Schmidt, Markus
Kuhn and the X11 contributors, Wiktor Kerr, Akshay Oppiliappan, molarmanful, Benjamin Pang,
Helena Zhang, Idrees Hassan, hicchicc, and VileR for the Ultimate Oldschool PC Font Pack.
