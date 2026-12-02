# hashfont library

Free pixel fonts you can use, change and ship. Every font is a readable
[hashfont](https://github.com/TristanUlrich/hashfont) text file, where each glyph is a block of
`#` and `.`, kept with its original license and a link to its source.

**[Browse the library](https://tristanulrich.github.io/hashfont/app/#library)** ·
[Add your font](#add-your-font) · [For scripts and AI agents](#for-scripts-and-ai-agents) ·
[Licenses](#licenses)

<img src="docs/library.png" alt="The library in hashfont, in grid view: each family's name drawn in its own font, filters by style, height, writing system, weight and width" width="100%">

<!-- stats -->
**422 fonts in 148 families, 942,947 glyphs**, from 5 to 64 pixels tall.

| License | Fonts |
|---|---|
| CC-BY-SA-4.0 | 221 |
| OFL-1.1 | 80 |
| HPND | 35 |
| Public domain | 25 |
| CC-BY-4.0 | 12 |
| TTYP0 | 12 |
| MIT | 11 |
| CC0-1.0 | 9 |
| BSD-2-Clause | 6 |
| 0BSD | 4 |
| WTFPL | 4 |
| LicenseRef-Misaki | 3 |

Writing systems (families): Latin 148, Latin Extended 44, Greek 42, Cyrillic 40, Hebrew 27, Box drawing 21, Braille 17, Japanese kana 10, Chinese characters 9, Armenian 7, Georgian 6, Korean 6, Arabic 4, Thai 4, Devanagari 2.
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
| <img src="specimens/ark-pixel.png" alt="Ark Pixel" width="420"> | **Ark Pixel**<br>TakWolf<br>OFL-1.1, 4 styles, 10 to 16 px, 24,167 glyphs<br>Latin Extended, Japanese kana, Chinese characters, Box drawing, Braille, Greek, Cyrillic<br>[10 px](fonts/ark-pixel-10/) · [12 px](fonts/ark-pixel-12/) · [10 px Proportional](fonts/ark-pixel-10-proportional/) · [12 px Proportional](fonts/ark-pixel-12-proportional/) |
| <img src="specimens/bytesized.png" alt="Bytesized" width="420"> | **Bytesized**<br>balt-dev<br>OFL-1.1, 10 px, 346 glyphs<br>Latin Extended<br>[folder](fonts/bytesized/) |
| <img src="specimens/carreau.png" alt="Carreau" width="420"> | **Carreau**<br>Tristan Ulrich<br>OFL-1.1, 13 px, 155 glyphs<br>[folder](fonts/carreau/) |
| <img src="specimens/cherry.png" alt="Cherry" width="420"> | **Cherry**<br>turquoise-hexagon<br>0BSD, 4 styles, 11 to 13 px, 189 glyphs<br>[11](fonts/cherry-11-r/) · [11 Bold](fonts/cherry-11-b/) · [13](fonts/cherry-13-r/) · [13 Bold](fonts/cherry-13-b/) |
| <img src="specimens/clean.png" alt="Clean" width="420"> | **Clean**<br>Dale Schumacher<br>HPND, 31 styles, 6 to 16 px, 1,180 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Box drawing<br>[4x6](fonts/clean-4x6/) · [5x6](fonts/clean-5x6/) · [6x6](fonts/clean-6x6/) · [5x8](fonts/clean-5x8/) · [6x8](fonts/clean-6x8/) · [7x8](fonts/clean-7x8/) · [8x8](fonts/clean-8x8/) · [8x8 Italic](fonts/clean-8x8-italic/) · [8x8 Bold](fonts/clean-8x8-bold/) · [5x10](fonts/clean-5x10/) · [6x10](fonts/clean-6x10/) · [7x10](fonts/clean-7x10/) · [8x10](fonts/clean-8x10/) · [6x10 Bold](fonts/clean-6x10-bold/) · [8x10 Bold](fonts/clean-8x10-bold/) · [6x12](fonts/clean-6x12/) · [6x12 Italic](fonts/clean-6x12-italic/) · [7x12](fonts/clean-7x12/) · [8x12](fonts/clean-8x12/) · [6x12 Bold](fonts/clean-6x12-bold/) · [8x12 Bold](fonts/clean-8x12-bold/) · [6x13](fonts/clean-6x13/) · [8x13](fonts/clean-8x13/) · [8x13 Bold](fonts/clean-8x13-bold/) · [7x14](fonts/clean-7x14/) · [8x14](fonts/clean-8x14/) · [8x14 Bold](fonts/clean-8x14-bold/) · [9x15](fonts/clean-9x15/) · [9x15 Bold](fonts/clean-9x15-bold/) · [8x16](fonts/clean-8x16/) · [8x16 Bold](fonts/clean-8x16-bold/) |
| <img src="specimens/clearlyu.png" alt="ClearlyU" width="420"> | **ClearlyU**<br>Mark Leisher, Computing Research Lab, NMSU<br>MIT, 4 styles, 15 to 29 px, 8,053 glyphs<br>Georgian, Braille, Latin Extended, Greek, Cyrillic, Hebrew, Armenian, Devanagari, Arabic, Thai, Korean<br>[12 Devanagari](fonts/clearlyu-12-devanagari/) · [12 Alt](fonts/clearlyu-12-alt/) · [12 Arabic](fonts/clearlyu-12-arabic/) · [12](fonts/clearlyu-12/) |
| <img src="specimens/coin-slot.png" alt="Coin Slot" width="420"> | **Coin Slot**<br>Cody "CodeMan38" Boisclair<br>OFL-1.1, 11 px, 648 glyphs<br>Latin Extended, Greek, Cyrillic<br>[folder](fonts/coin-slot/) |
| <img src="specimens/cozette.png" alt="Cozette" width="420"> | **Cozette**<br>the-moonwitch<br>MIT, 13 px, 4,048 glyphs<br>Latin Extended, Greek, Cyrillic, Japanese kana, Box drawing, Braille<br>[folder](fonts/cozette/) |
| <img src="specimens/creep2.png" alt="creep2" width="420"> | **creep2**<br>Romeo Van Snick and Raymond W. Ko<br>MIT, 11 px, 452 glyphs<br>Greek, Box drawing<br>[folder](fonts/creep2/) |
| <img src="specimens/curie.png" alt="Curie" width="420"> | **Curie**<br>Akshay Oppiliappan<br>OFL-1.1, 3 styles, 12 px, 429 glyphs<br>Box drawing<br>[Regular](fonts/curie/) · [Italic](fonts/curie-italic/) · [Bold](fonts/curie-bold/) |
| <img src="specimens/departure-mono.png" alt="Departure Mono" width="420"> | **Departure Mono**<br>Helena Zhang<br>OFL-1.1, 14 px, 1,067 glyphs<br>Latin Extended, Greek, Cyrillic, Box drawing<br>[folder](fonts/departure-mono/) |
| <img src="specimens/eldur.png" alt="Eldur" width="420"> | **Eldur**<br>Benjamin Pang<br>OFL-1.1, 13 px, 2,482 glyphs<br>Latin Extended, Greek, Cyrillic, Box drawing, Braille<br>[folder](fonts/eldur/) |
| <img src="specimens/fixed.png" alt="Fixed" width="420"> | **Fixed**<br>Markus Kuhn and contributors<br>Public domain, 25 styles, 6 to 20 px, 27,986 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Box drawing, Braille, Armenian, Japanese kana, Chinese characters, Korean, Georgian, Thai, Arabic<br>[4x6](fonts/fixed-4x6/) · [5x7](fonts/fixed-5x7/) · [5x8](fonts/fixed-5x8/) · [6x9](fonts/fixed-6x9/) · [6x10](fonts/fixed-6x10/) · [6x12](fonts/fixed-6x12/) · [12x13 Japanese](fonts/fixed-12x13ja/) · [6x13](fonts/fixed-6x13/) · [6x13 Oblique](fonts/fixed-6x13o/) · [7x13](fonts/fixed-7x13/) · [7x13 Oblique](fonts/fixed-7x13o/) · [8x13](fonts/fixed-8x13/) · [8x13 Oblique](fonts/fixed-8x13o/) · [6x13 Bold](fonts/fixed-6x13b/) · [7x13 Bold](fonts/fixed-7x13b/) · [8x13 Bold](fonts/fixed-8x13b/) · [7x14](fonts/fixed-7x14/) · [7x14 Bold](fonts/fixed-7x14b/) · [9x15](fonts/fixed-9x15/) · [9x15 Bold](fonts/fixed-9x15b/) · [18x18 Japanese](fonts/fixed-18x18ja/) · [18x18 Korean](fonts/fixed-18x18ko/) · [9x18](fonts/fixed-9x18/) · [9x18 Bold](fonts/fixed-9x18b/) · [10x20](fonts/fixed-10x20/) |
| <img src="specimens/fusion-pixel.png" alt="Fusion Pixel" width="420"> | **Fusion Pixel**<br>TakWolf<br>OFL-1.1, 6 styles, 8 to 16 px, 36,199 glyphs<br>Latin Extended, Japanese kana, Chinese characters, Korean, Box drawing, Braille, Greek, Cyrillic<br>[8 px](fonts/fusion-pixel-8/) · [10 px](fonts/fusion-pixel-10/) · [12 px](fonts/fusion-pixel-12/) · [8 px Proportional](fonts/fusion-pixel-8-proportional/) · [10 px Proportional](fonts/fusion-pixel-10-proportional/) · [12 px Proportional](fonts/fusion-pixel-12-proportional/) |
| <img src="specimens/galmuri.png" alt="Galmuri" width="420"> | **Galmuri**<br>Lee Minseo<br>OFL-1.1, 9 styles, 9 to 21 px, 20,751 glyphs<br>Latin Extended, Japanese kana, Chinese characters, Korean, Box drawing, Braille, Greek, Cyrillic<br>[Mono 7](fonts/galmuri-mono-7/) · [7](fonts/galmuri-7/) · [9](fonts/galmuri-9/) · [Mono 9](fonts/galmuri-mono-9/) · [11](fonts/galmuri-11/) · [11 Condensed](fonts/galmuri-11-condensed/) · [Mono 11](fonts/galmuri-mono-11/) · [11 Bold](fonts/galmuri-11-bold/) · [14](fonts/galmuri-14/) |
| <img src="specimens/gohufont.png" alt="Gohufont" width="420"> | **Gohufont**<br>Hugo Chargois<br>WTFPL, 4 styles, 11 to 14 px, 189 glyphs<br>[11](fonts/gohufont-11/) · [11 Bold](fonts/gohufont-11b/) · [14](fonts/gohufont-14/) · [14 Bold](fonts/gohufont-14b/) |
| <img src="specimens/jacquard.png" alt="Jacquard" width="420"> | **Jacquard**<br>Sarah Cadigan-Fried<br>OFL-1.1, 2 styles, 21 to 43 px, 329 glyphs<br>Latin Extended<br>[12](fonts/jacquard-12/) · [24](fonts/jacquard-24/) |
| <img src="specimens/jacquarda-bastarda-9.png" alt="Jacquarda Bastarda 9" width="420"> | **Jacquarda Bastarda 9**<br>Sarah Cadigan-Fried<br>OFL-1.1, 17 px, 329 glyphs<br>Latin Extended<br>[folder](fonts/jacquarda-bastarda-9/) |
| <img src="specimens/jersey.png" alt="Jersey" width="420"> | **Jersey**<br>Sarah Cadigan-Fried<br>OFL-1.1, 4 styles, 20 to 43 px, 330 glyphs<br>Latin Extended<br>[10](fonts/jersey-10/) · [15](fonts/jersey-15/) · [20](fonts/jersey-20/) · [25](fonts/jersey-25/) |
| <img src="specimens/kiosk.png" alt="Kiosk" width="420"> | **Kiosk**<br>scott0107000<br>OFL-1.1, 3 styles, 14 to 16 px, 14,856 glyphs<br>Latin Extended, Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>[7x7](fonts/kiosk-7x7/) · [9x9](fonts/kiosk-9x9/) · [9x9 Bold](fonts/kiosk-9x9-bold/) |
| <img src="specimens/kirsch.png" alt="Kirsch" width="420"> | **Kirsch**<br>molarmanful<br>OFL-1.1, 2 styles, 16 px, 4,316 glyphs<br>Latin Extended, Greek, Cyrillic, Box drawing, Braille<br>[Regular](fonts/kirsch/) · [Propo](fonts/kirsch-propo/) |
| <img src="specimens/leggie.png" alt="Leggie" width="420"> | **Leggie**<br>Wiktor Kerr<br>CC-BY-4.0, 12 styles, 12 to 24 px, 1,705 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Armenian, Georgian, Braille<br>[12](fonts/leggie-12/) · [12 Italic](fonts/leggie-12i/) · [12 Bold](fonts/leggie-12b/) · [12 Bold Italic](fonts/leggie-12bi/) · [18](fonts/leggie-18/) · [18 Italic](fonts/leggie-18i/) · [18 Bold](fonts/leggie-18b/) · [18 Bold Italic](fonts/leggie-18bi/) · [24](fonts/leggie-24/) · [24 Italic](fonts/leggie-24i/) · [24 Bold](fonts/leggie-24b/) · [24 Bold Italic](fonts/leggie-24bi/) |
| <img src="specimens/limes.png" alt="Limes" width="420"> | **Limes**<br>Dimitar Zhekov<br>OFL-1.1, 18 styles, 12 to 32 px, 1,329 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Box drawing, Braille<br>[12](fonts/limes-12/) · [12 Bold](fonts/limes-12-bold/) · [14](fonts/limes-14/) · [14 Bold](fonts/limes-14-bold/) · [16](fonts/limes-16/) · [16 Bold](fonts/limes-16-bold/) · [18](fonts/limes-18/) · [18 Bold](fonts/limes-18-bold/) · [20](fonts/limes-20/) · [20 Bold](fonts/limes-20-bold/) · [22](fonts/limes-22/) · [22 Bold](fonts/limes-22-bold/) · [24](fonts/limes-24/) · [24 Bold](fonts/limes-24-bold/) · [28](fonts/limes-28/) · [28 Bold](fonts/limes-28-bold/) · [32](fonts/limes-32/) · [32 Bold](fonts/limes-32-bold/) |
| <img src="specimens/micro-5.png" alt="Micro 5" width="420"> | **Micro 5**<br>Sarah Cadigan-Fried<br>OFL-1.1, 12 px, 329 glyphs<br>Latin Extended<br>[folder](fonts/micro-5/) |
| <img src="specimens/misaki.png" alt="Misaki" width="420"> | **Misaki**<br>Num Kadoma<br>LicenseRef-Misaki, 3 styles, 8 px, 7,169 glyphs<br>Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>[Gothic](fonts/misaki-gothic/) · [Gothic 2nd](fonts/misaki-gothic-2nd/) · [Mincho](fonts/misaki-mincho/) |
| <img src="specimens/moja.png" alt="Moja" width="420"> | **Moja**<br>Eunbin Jeong<br>OFL-1.1, 2 styles, 16 px, 12,480 glyphs<br>Korean, Box drawing, Braille<br>[Regular](fonts/moja/) · [Code](fonts/moja-code/) |
| <img src="specimens/monocraft.png" alt="Monocraft" width="420"> | **Monocraft**<br>Idrees Hassan<br>OFL-1.1, 12 px, 1,448 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Armenian, Georgian<br>[folder](fonts/monocraft/) |
| <img src="specimens/monogram.png" alt="Monogram" width="420"> | **Monogram**<br>Vinícius Menézio<br>CC0-1.0, 13 px, 105 glyphs<br>[folder](fonts/monogram/) |
| <img src="specimens/nf-pixels.png" alt="NF Pixels" width="420"> | **NF Pixels**<br>Steve Gigou<br>OFL-1.1, 12 px, 206 glyphs<br>[folder](fonts/nf-pixels/) |
| <img src="specimens/pico-8.png" alt="PICO-8" width="420"> | **PICO-8**<br>Joseph White (zep), Lexaloffle Games<br>CC0-1.0, 5 px, 95 glyphs<br>[folder](fonts/pico-8/) |
| <img src="specimens/pixel-code.png" alt="Pixel Code" width="420"> | **Pixel Code**<br>Qwerasd<br>OFL-1.1, 12 px, 1,573 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Box drawing, Braille<br>[folder](fonts/pixel-code/) |
| <img src="specimens/proggy.png" alt="Proggy" width="420"> | **Proggy**<br>Tristan Grimmer<br>MIT, 4 styles, 10 to 14 px, 190 glyphs<br>[Small](fonts/proggy-small/) · [Tiny](fonts/proggy-tiny/) · [Square](fonts/proggy-square/) · [Clean](fonts/proggy-clean/) |
| <img src="specimens/px437-acer.png" alt="Px437 Acer" width="420"> | **Px437 Acer**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 px, 254 glyphs<br>[VGA 8x8](fonts/px437-acer-vga-8x8/) · [VGA 9x8](fonts/px437-acer-vga-9x8/) |
| <img src="specimens/px437-acer710.png" alt="Px437 Acer710" width="420"> | **Px437 Acer710**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 14 px, 254 glyphs<br>[CGA](fonts/px437-acer710-cga/) · [Mono](fonts/px437-acer710-mono/) |
| <img src="specimens/px437-acm.png" alt="Px437 ACM" width="420"> | **Px437 ACM**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 6 styles, 8 to 16 px, 254 glyphs<br>[VGA 8x8](fonts/px437-acm-vga-8x8/) · [VGA 9x8](fonts/px437-acm-vga-9x8/) · [VGA 8x14](fonts/px437-acm-vga-8x14/) · [VGA 9x14](fonts/px437-acm-vga-9x14/) · [VGA 8x16](fonts/px437-acm-vga-8x16/) · [VGA 9x16](fonts/px437-acm-vga-9x16/) |
| <img src="specimens/px437-ami.png" alt="Px437 AMI" width="420"> | **Px437 AMI**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 to 14 px, 254 glyphs<br>[EGA 8x8](fonts/px437-ami-ega-8x8/) · [EGA 8x14](fonts/px437-ami-ega-8x14/) · [EGA 9x14](fonts/px437-ami-ega-9x14/) |
| <img src="specimens/px437-apricot.png" alt="Px437 Apricot" width="420"> | **Px437 Apricot**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 to 16 px, 254 glyphs<br>[200L](fonts/px437-apricot-200l/) · [256L](fonts/px437-apricot-256l/) · [Mono](fonts/px437-apricot-mono/) |
| <img src="specimens/px437-apricotportable.png" alt="Px437 ApricotPortable" width="420"> | **Px437 ApricotPortable**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-apricotportable/) |
| <img src="specimens/px437-apricotxenc.png" alt="Px437 ApricotXenC" width="420"> | **Px437 ApricotXenC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 14 px, 254 glyphs<br>[folder](fonts/px437-apricotxenc/) |
| <img src="specimens/px437-ati.png" alt="Px437 ATI" width="420"> | **Px437 ATI**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 6 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-ati-8x8/) · [9x8](fonts/px437-ati-9x8/) · [8x14](fonts/px437-ati-8x14/) · [9x14](fonts/px437-ati-9x14/) · [8x16](fonts/px437-ati-8x16/) · [9x16](fonts/px437-ati-9x16/) |
| <img src="specimens/px437-ati-smallw.png" alt="Px437 ATI SmallW" width="420"> | **Px437 ATI SmallW**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-ati-smallw-6x8/) |
| <img src="specimens/px437-att-pc6300.png" alt="Px437 ATT PC6300" width="420"> | **Px437 ATT PC6300**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-att-pc6300/) |
| <img src="specimens/px437-cl-eagleii.png" alt="Px437 CL EagleII" width="420"> | **Px437 CL EagleII**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 16 px, 254 glyphs<br>[8x16](fonts/px437-cl-eagleii-8x16/) · [9x16](fonts/px437-cl-eagleii-9x16/) |
| <img src="specimens/px437-cl-eagleiii.png" alt="Px437 CL EagleIII" width="420"> | **Px437 CL EagleIII**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 16 px, 254 glyphs<br>[8x16](fonts/px437-cl-eagleiii-8x16/) · [9x16](fonts/px437-cl-eagleiii-9x16/) |
| <img src="specimens/px437-cl-stingray.png" alt="Px437 CL Stingray" width="420"> | **Px437 CL Stingray**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 16 to 19 px, 254 glyphs<br>[8x16](fonts/px437-cl-stingray-8x16/) · [8x16 bold](fonts/px437-cl-stingray-8x16-bold/) · [8x19](fonts/px437-cl-stingray-8x19/) · [8x19 bold](fonts/px437-cl-stingray-8x19-bold/) |
| <img src="specimens/px437-compaq-port3.png" alt="Px437 Compaq Port3" width="420"> | **Px437 Compaq Port3**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-compaq-port3/) |
| <img src="specimens/px437-compaqthin.png" alt="Px437 CompaqThin" width="420"> | **Px437 CompaqThin**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-compaqthin-8x8/) · [8x14](fonts/px437-compaqthin-8x14/) · [8x16](fonts/px437-compaqthin-8x16/) |
| <img src="specimens/px437-compis.png" alt="Px437 Compis" width="420"> | **Px437 Compis**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-compis/) |
| <img src="specimens/px437-copam.png" alt="Px437 Copam" width="420"> | **Px437 Copam**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-copam-bios/) |
| <img src="specimens/px437-dg-one.png" alt="Px437 DG One" width="420"> | **Px437 DG One**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 px, 254 glyphs<br>[Regular](fonts/px437-dg-one/) · [bold](fonts/px437-dg-one-bold/) |
| <img src="specimens/px437-dos-v-re-ank.png" alt="Px437 DOS-V re ANK" width="420"> | **Px437 DOS-V re ANK**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 16 to 30 px, 254 glyphs<br>[16](fonts/px437-dos-v-re-ank16/) · [19](fonts/px437-dos-v-re-ank19/) · [24](fonts/px437-dos-v-re-ank24/) · [30](fonts/px437-dos-v-re-ank30/) |
| <img src="specimens/px437-dos-v-re-jpn.png" alt="Px437 DOS-V re JPN" width="420"> | **Px437 DOS-V re JPN**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 5 styles, 12 to 30 px, 254 glyphs<br>[12](fonts/px437-dos-v-re-jpn12/) · [16](fonts/px437-dos-v-re-jpn16/) · [19](fonts/px437-dos-v-re-jpn19/) · [24](fonts/px437-dos-v-re-jpn24/) · [30](fonts/px437-dos-v-re-jpn30/) |
| <img src="specimens/px437-dos-v-re-prc.png" alt="Px437 DOS-V re PRC" width="420"> | **Px437 DOS-V re PRC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 16 to 19 px, 254 glyphs<br>[16](fonts/px437-dos-v-re-prc16/) · [19](fonts/px437-dos-v-re-prc19/) |
| <img src="specimens/px437-dos-v-twn.png" alt="Px437 DOS-V TWN" width="420"> | **Px437 DOS-V TWN**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 16 to 19 px, 254 glyphs<br>[16](fonts/px437-dos-v-twn16/) · [19](fonts/px437-dos-v-twn19/) |
| <img src="specimens/px437-dtk.png" alt="Px437 DTK" width="420"> | **Px437 DTK**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-dtk-bios/) |
| <img src="specimens/px437-eaglespcga.png" alt="Px437 EagleSpCGA" width="420"> | **Px437 EagleSpCGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 px, 254 glyphs<br>[Alt1](fonts/px437-eaglespcga-alt1/) · [Alt2](fonts/px437-eaglespcga-alt2/) · [Alt3](fonts/px437-eaglespcga-alt3/) |
| <img src="specimens/px437-epsonmga.png" alt="Px437 EpsonMGA" width="420"> | **Px437 EpsonMGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 to 14 px, 254 glyphs<br>[Regular](fonts/px437-epsonmga/) · [Alt](fonts/px437-epsonmga-alt/) · [Mono](fonts/px437-epsonmga-mono/) |
| <img src="specimens/px437-europc.png" alt="Px437 EuroPC" width="420"> | **Px437 EuroPC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 14 px, 254 glyphs<br>[CGA](fonts/px437-europc-cga/) · [Mono](fonts/px437-europc-mono/) |
| <img src="specimens/px437-everexme.png" alt="Px437 EverexME" width="420"> | **Px437 EverexME**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 to 16 px, 254 glyphs<br>[5x8](fonts/px437-everexme-5x8/) · [7x8](fonts/px437-everexme-7x8/) · [8x16](fonts/px437-everexme-8x16/) |
| <img src="specimens/px437-fmtowns-re.png" alt="Px437 FMTowns re" width="420"> | **Px437 FMTowns re**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-fmtowns-re-8x8/) · [8x16](fonts/px437-fmtowns-re-8x16/) |
| <img src="specimens/px437-ibm-3270pc.png" alt="Px437 IBM 3270pc" width="420"> | **Px437 IBM 3270pc**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 14 px, 254 glyphs<br>[folder](fonts/px437-ibm-3270pc/) |
| <img src="specimens/px437-ibm-conv.png" alt="Px437 IBM Conv" width="420"> | **Px437 IBM Conv**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-ibm-conv/) |
| <img src="specimens/px437-ibm-dos-iso8.png" alt="Px437 IBM DOS ISO8" width="420"> | **Px437 IBM DOS ISO8**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-ibm-dos-iso8/) |
| <img src="specimens/px437-ibm-dos-iso9.png" alt="Px437 IBM DOS ISO9" width="420"> | **Px437 IBM DOS ISO9**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-ibm-dos-iso9/) |
| <img src="specimens/px437-ibm-model30r0.png" alt="Px437 IBM Model30r0" width="420"> | **Px437 IBM Model30r0**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-ibm-model30r0/) |
| <img src="specimens/px437-ibm-model3x.png" alt="Px437 IBM Model3x" width="420"> | **Px437 IBM Model3x**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 16 px, 254 glyphs<br>[Alt1](fonts/px437-ibm-model3x-alt1/) · [Alt2](fonts/px437-ibm-model3x-alt2/) · [Alt3](fonts/px437-ibm-model3x-alt3/) · [Alt4](fonts/px437-ibm-model3x-alt4/) |
| <img src="specimens/px437-ibm-pgc.png" alt="Px437 IBM PGC" width="420"> | **Px437 IBM PGC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-ibm-pgc/) |
| <img src="specimens/px437-ibm-ps-55-re.png" alt="Px437 IBM PS-55 re" width="420"> | **Px437 IBM PS-55 re**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 29 px, 254 glyphs<br>[folder](fonts/px437-ibm-ps-55-re/) |
| <img src="specimens/px437-ibm-xga-ai.png" alt="Px437 IBM XGA-AI" width="420"> | **Px437 IBM XGA-AI**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 15 to 23 px, 254 glyphs<br>[7x15](fonts/px437-ibm-xga-ai-7x15/) · [12x23](fonts/px437-ibm-xga-ai-12x23/) |
| <img src="specimens/px437-igs.png" alt="Px437 IGS" width="420"> | **Px437 IGS**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 16 px, 254 glyphs<br>[VGA 8x16](fonts/px437-igs-vga-8x16/) · [VGA 9x16](fonts/px437-igs-vga-9x16/) |
| <img src="specimens/px437-itt-xtra.png" alt="Px437 ITT Xtra" width="420"> | **Px437 ITT Xtra**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-itt-xtra/) |
| <img src="specimens/px437-kaypro2k.png" alt="Px437 Kaypro2K" width="420"> | **Px437 Kaypro2K**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-kaypro2k-g/) |
| <img src="specimens/px437-le-model-d.png" alt="Px437 LE Model D" width="420"> | **Px437 LE Model D**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 14 px, 254 glyphs<br>[CGA](fonts/px437-le-model-d-cga/) · [Mono](fonts/px437-le-model-d-mono/) |
| <img src="specimens/px437-master.png" alt="Px437 Master" width="420"> | **Px437 Master**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 px, 254 glyphs<br>[512](fonts/px437-master-512/) · [512 bold](fonts/px437-master-512-bold/) |
| <img src="specimens/px437-master-512-m7.png" alt="Px437 Master 512-M7" width="420"> | **Px437 Master 512-M7**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 20 px, 254 glyphs<br>[Regular](fonts/px437-master-512-m7/) · [bold](fonts/px437-master-512-m7-bold/) |
| <img src="specimens/px437-mbytepc230.png" alt="Px437 MBytePC230" width="420"> | **Px437 MBytePC230**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 8 to 17 px, 254 glyphs<br>[CGA](fonts/px437-mbytepc230-cga/) · [EGA](fonts/px437-mbytepc230-ega/) · [Mono](fonts/px437-mbytepc230-mono/) · [8x16](fonts/px437-mbytepc230-8x16/) |
| <img src="specimens/px437-mindset.png" alt="Px437 Mindset" width="420"> | **Px437 Mindset**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-mindset/) |
| <img src="specimens/px437-nec-apc3.png" alt="Px437 NEC APC3" width="420"> | **Px437 NEC APC3**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-nec-apc3-8x8/) · [8x16](fonts/px437-nec-apc3-8x16/) |
| <img src="specimens/px437-nec-multispeed.png" alt="Px437 NEC MultiSpeed" width="420"> | **Px437 NEC MultiSpeed**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 px, 254 glyphs<br>[Regular](fonts/px437-nec-multispeed/) · [bold](fonts/px437-nec-multispeed-bold/) |
| <img src="specimens/px437-nix8810.png" alt="Px437 Nix8810" width="420"> | **Px437 Nix8810**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 3 styles, 8 to 17 px, 254 glyphs<br>[M35](fonts/px437-nix8810-m35/) · [M15](fonts/px437-nix8810-m15/) · [M16](fonts/px437-nix8810-m16/) |
| <img src="specimens/px437-olivetti.png" alt="Px437 Olivetti" width="420"> | **Px437 Olivetti**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-olivetti-m15/) |
| <img src="specimens/px437-olivettithin.png" alt="Px437 OlivettiThin" width="420"> | **Px437 OlivettiThin**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 14 to 17 px, 254 glyphs<br>[8x14](fonts/px437-olivettithin-8x14/) · [9x14](fonts/px437-olivettithin-9x14/) · [9x16](fonts/px437-olivettithin-9x16/) · [8x16](fonts/px437-olivettithin-8x16/) |
| <img src="specimens/px437-paradise132.png" alt="Px437 Paradise132" width="420"> | **Px437 Paradise132**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 9 to 16 px, 254 glyphs<br>[7x9](fonts/px437-paradise132-7x9/) · [7x16](fonts/px437-paradise132-7x16/) |
| <img src="specimens/px437-philips-yes.png" alt="Px437 Philips YES" width="420"> | **Px437 Philips YES**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 10 px, 254 glyphs<br>[G](fonts/px437-philips-yes-g/) · [T](fonts/px437-philips-yes-t/) |
| <img src="specimens/px437-phoenix.png" alt="Px437 Phoenix" width="420"> | **Px437 Phoenix**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-phoenix-bios/) |
| <img src="specimens/px437-phoenixega.png" alt="Px437 PhoenixEGA" width="420"> | **Px437 PhoenixEGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 4 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-phoenixega-8x8/) · [8x14](fonts/px437-phoenixega-8x14/) · [9x14](fonts/px437-phoenixega-9x14/) · [8x16](fonts/px437-phoenixega-8x16/) |
| <img src="specimens/px437-phoenixvga.png" alt="Px437 PhoenixVGA" width="420"> | **Px437 PhoenixVGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 6 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-phoenixvga-8x8/) · [9x8](fonts/px437-phoenixvga-9x8/) · [8x14](fonts/px437-phoenixvga-8x14/) · [9x14](fonts/px437-phoenixvga-9x14/) · [8x16](fonts/px437-phoenixvga-8x16/) · [9x16](fonts/px437-phoenixvga-9x16/) |
| <img src="specimens/px437-portfolio.png" alt="Px437 Portfolio" width="420"> | **Px437 Portfolio**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-portfolio-6x8/) |
| <img src="specimens/px437-rm-nimbus.png" alt="Px437 RM Nimbus" width="420"> | **Px437 RM Nimbus**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 10 px, 254 glyphs<br>[folder](fonts/px437-rm-nimbus/) |
| <img src="specimens/px437-robotron-a7100.png" alt="Px437 Robotron A7100" width="420"> | **Px437 Robotron A7100**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 17 px, 254 glyphs<br>[folder](fonts/px437-robotron-a7100/) |
| <img src="specimens/px437-sanyombc16.png" alt="Px437 SanyoMBC16" width="420"> | **Px437 SanyoMBC16**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-sanyombc16/) |
| <img src="specimens/px437-sanyombc55x.png" alt="Px437 SanyoMBC55x" width="420"> | **Px437 SanyoMBC55x**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-sanyombc55x/) |
| <img src="specimens/px437-sanyombc775.png" alt="Px437 SanyoMBC775" width="420"> | **Px437 SanyoMBC775**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-sanyombc775/) |
| <img src="specimens/px437-seequacm.png" alt="Px437 SeequaCm" width="420"> | **Px437 SeequaCm**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-seequacm/) |
| <img src="specimens/px437-sharp-pc3k.png" alt="Px437 Sharp PC3K" width="420"> | **Px437 Sharp PC3K**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 px, 254 glyphs<br>[Regular](fonts/px437-sharp-pc3k/) · [Alt](fonts/px437-sharp-pc3k-alt/) |
| <img src="specimens/px437-siemens-pc-d.png" alt="Px437 Siemens PC-D" width="420"> | **Px437 Siemens PC-D**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 14 px, 254 glyphs<br>[folder](fonts/px437-siemens-pc-d/) |
| <img src="specimens/px437-sigma-rm.png" alt="Px437 Sigma RM" width="420"> | **Px437 Sigma RM**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 6 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-sigma-rm-8x8/) · [9x8](fonts/px437-sigma-rm-9x8/) · [8x14](fonts/px437-sigma-rm-8x14/) · [9x14](fonts/px437-sigma-rm-9x14/) · [8x16](fonts/px437-sigma-rm-8x16/) · [9x16](fonts/px437-sigma-rm-9x16/) |
| <img src="specimens/px437-sperrypc.png" alt="Px437 SperryPC" width="420"> | **Px437 SperryPC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 16 px, 254 glyphs<br>[CGA](fonts/px437-sperrypc-cga/) · [8x16](fonts/px437-sperrypc-8x16/) |
| <img src="specimens/px437-stb-autoega.png" alt="Px437 STB AutoEGA" width="420"> | **Px437 STB AutoEGA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 14 px, 254 glyphs<br>[8x14](fonts/px437-stb-autoega-8x14/) · [9x14](fonts/px437-stb-autoega-9x14/) |
| <img src="specimens/px437-tandy1k-i.png" alt="Px437 Tandy1K-I" width="420"> | **Px437 Tandy1K-I**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 9 px, 254 glyphs<br>[200L](fonts/px437-tandy1k-i-200l/) · [225L](fonts/px437-tandy1k-i-225l/) |
| <img src="specimens/px437-tandy1k-ii.png" alt="Px437 Tandy1K-II" width="420"> | **Px437 Tandy1K-II**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 14 px, 254 glyphs<br>[folder](fonts/px437-tandy1k-ii-mono/) |
| <img src="specimens/px437-tandy2k.png" alt="Px437 Tandy2K" width="420"> | **Px437 Tandy2K**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 16 px, 254 glyphs<br>[Regular](fonts/px437-tandy2k/) · [G](fonts/px437-tandy2k-g/) |
| <img src="specimens/px437-tandy2k-g-tv.png" alt="Px437 Tandy2K G-TV" width="420"> | **Px437 Tandy2K G-TV**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-tandy2k-g-tv/) |
| <img src="specimens/px437-telepc.png" alt="Px437 TelePC" width="420"> | **Px437 TelePC**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 9 px, 254 glyphs<br>[folder](fonts/px437-telepc/) |
| <img src="specimens/px437-ti-pro.png" alt="Px437 Ti Pro" width="420"> | **Px437 Ti Pro**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 12 px, 254 glyphs<br>[folder](fonts/px437-ti-pro/) |
| <img src="specimens/px437-toshibat300.png" alt="Px437 ToshibaT300" width="420"> | **Px437 ToshibaT300**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-toshibat300-8x8/) · [8x16](fonts/px437-toshibat300-8x16/) |
| <img src="specimens/px437-toshibatxl1.png" alt="Px437 ToshibaTxL1" width="420"> | **Px437 ToshibaTxL1**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-toshibatxl1-8x8/) |
| <img src="specimens/px437-toshibatxl2.png" alt="Px437 ToshibaTxL2" width="420"> | **Px437 ToshibaTxL2**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-toshibatxl2-8x8/) |
| <img src="specimens/px437-trident.png" alt="Px437 Trident" width="420"> | **Px437 Trident**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 7 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-trident-8x8/) · [9x8](fonts/px437-trident-9x8/) · [8x11](fonts/px437-trident-8x11/) · [8x14](fonts/px437-trident-8x14/) · [9x14](fonts/px437-trident-9x14/) · [8x16](fonts/px437-trident-8x16/) · [9x16](fonts/px437-trident-9x16/) |
| <img src="specimens/px437-tridentearly.png" alt="Px437 TridentEarly" width="420"> | **Px437 TridentEarly**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 7 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-tridentearly-8x8/) · [9x8](fonts/px437-tridentearly-9x8/) · [8x11](fonts/px437-tridentearly-8x11/) · [8x14](fonts/px437-tridentearly-8x14/) · [9x14](fonts/px437-tridentearly-9x14/) · [8x16](fonts/px437-tridentearly-8x16/) · [9x16](fonts/px437-tridentearly-9x16/) |
| <img src="specimens/px437-tsengeva.png" alt="Px437 TsengEVA" width="420"> | **Px437 TsengEVA**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 8 to 14 px, 254 glyphs<br>[132 6x8](fonts/px437-tsengeva-132-6x8/) · [132 6x14](fonts/px437-tsengeva-132-6x14/) |
| <img src="specimens/px437-verite.png" alt="Px437 Verite" width="420"> | **Px437 Verite**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 6 styles, 8 to 16 px, 254 glyphs<br>[8x8](fonts/px437-verite-8x8/) · [9x8](fonts/px437-verite-9x8/) · [8x14](fonts/px437-verite-8x14/) · [9x14](fonts/px437-verite-9x14/) · [8x16](fonts/px437-verite-8x16/) · [9x16](fonts/px437-verite-9x16/) |
| <img src="specimens/px437-vtech.png" alt="Px437 VTech" width="420"> | **Px437 VTech**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 8 px, 254 glyphs<br>[folder](fonts/px437-vtech-bios/) |
| <img src="specimens/px437-wang-pro.png" alt="Px437 Wang Pro" width="420"> | **Px437 Wang Pro**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 24 px, 254 glyphs<br>[folder](fonts/px437-wang-pro-mono/) |
| <img src="specimens/px437-wang-pro-color.png" alt="Px437 Wang Pro Color" width="420"> | **Px437 Wang Pro Color**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 9 px, 254 glyphs<br>[folder](fonts/px437-wang-pro-color/) |
| <img src="specimens/px437-wyse700a.png" alt="Px437 Wyse700a" width="420"> | **Px437 Wyse700a**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-wyse700a/) |
| <img src="specimens/px437-wyse700b.png" alt="Px437 Wyse700b" width="420"> | **Px437 Wyse700b**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 16 px, 254 glyphs<br>[folder](fonts/px437-wyse700b/) |
| <img src="specimens/px437-zenith-z-100.png" alt="Px437 Zenith Z-100" width="420"> | **Px437 Zenith Z-100**<br>VileR (int10h.org)<br>CC-BY-SA-4.0, 2 styles, 18 px, 254 glyphs<br>[Regular](fonts/px437-zenith-z-100/) · [Alt](fonts/px437-zenith-z-100-alt/) |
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
| <img src="specimens/sony-fixed.png" alt="Sony Fixed" width="420"> | **Sony Fixed**<br>Sony Corporation<br>HPND, 4 styles, 16 to 24 px, 189 glyphs<br>[8x16](fonts/sony-fixed-8x16/) · [8x16 Kana](fonts/sony-fixed-8x16-kana/) · [12x24](fonts/sony-fixed-12x24/) · [12x24 Kana](fonts/sony-fixed-12x24-kana/) |
| <img src="specimens/spleen.png" alt="Spleen" width="420"> | **Spleen**<br>Frederic Cambus<br>BSD-2-Clause, 6 styles, 8 to 64 px, 1,012 glyphs<br>Braille, Cyrillic, Latin Extended, Greek, Box drawing<br>[5x8](fonts/spleen-5x8/) · [6x12](fonts/spleen-6x12/) · [8x16](fonts/spleen-8x16/) · [12x24](fonts/spleen-12x24/) · [16x32](fonts/spleen-16x32/) · [32x64](fonts/spleen-32x64/) |
| <img src="specimens/tessera-11.png" alt="Tessera 11" width="420"> | **Tessera 11**<br>ACh-K<br>OFL-1.1, 15 px, 10,194 glyphs<br>Greek, Cyrillic, Japanese kana, Chinese characters<br>[folder](fonts/tessera-11/) |
| <img src="specimens/tiny5.png" alt="Tiny5" width="420"> | **Tiny5**<br>Stefan Schmidt<br>OFL-1.1, 9 px, 3,635 glyphs<br>Latin Extended, Greek, Cyrillic, Armenian, Braille<br>[folder](fonts/tiny5/) |
| <img src="specimens/tom-thumb.png" alt="Tom Thumb" width="420"> | **Tom Thumb**<br>Brian Swetland and Robey Pointer<br>MIT, 6 px, 201 glyphs<br>[folder](fonts/tom-thumb/) |
| <img src="specimens/unifont.png" alt="Unifont" width="420"> | **Unifont**<br>Roman Czyborra, Paul Hardy and contributors<br>OFL-1.1, 2 styles, 16 px, 55,530 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Armenian, Devanagari, Georgian, Arabic, Thai, Japanese kana, Chinese characters, Korean, Box drawing, Braille<br>[Regular](fonts/unifont/) · [JP](fonts/unifont-jp/) |
| <img src="specimens/unixel.png" alt="Unixel" width="420"> | **Unixel**<br>Mohammad Darvishi<br>OFL-1.1, 20 px, 385 glyphs<br>Arabic<br>[folder](fonts/unixel/) |
| <img src="specimens/unscii.png" alt="Unscii" width="420"> | **Unscii**<br>viznut<br>CC0-1.0, 7 styles, 8 to 16 px, 2,137 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Box drawing, Braille<br>[8](fonts/unscii-8/) · [8 Alt](fonts/unscii-8-alt/) · [8 Fantasy](fonts/unscii-8-fantasy/) · [8 MCR](fonts/unscii-8-mcr/) · [8 Thin](fonts/unscii-8-thin/) · [16](fonts/unscii-16/) · [8 Tall](fonts/unscii-8-tall/) |
| <img src="specimens/uw-ttyp0.png" alt="UW ttyp0" width="420"> | **UW ttyp0**<br>Uwe Waldmann<br>TTYP0, 12 styles, 12 to 22 px, 3,278 glyphs<br>Latin Extended, Greek, Cyrillic, Hebrew, Armenian, Georgian, Thai, Box drawing, Braille<br>[12](fonts/uw-ttyp0-12/) · [12 Bold](fonts/uw-ttyp0-12-bold/) · [14](fonts/uw-ttyp0-14/) · [14 Bold](fonts/uw-ttyp0-14-bold/) · [16](fonts/uw-ttyp0-16/) · [16 Italic](fonts/uw-ttyp0-16-italic/) · [16 Bold](fonts/uw-ttyp0-16-bold/) · [18](fonts/uw-ttyp0-18/) · [18 Italic](fonts/uw-ttyp0-18-italic/) · [18 Bold](fonts/uw-ttyp0-18-bold/) · [22](fonts/uw-ttyp0-22/) · [22 Bold](fonts/uw-ttyp0-22-bold/) |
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
  changed version stays under the OFL, and may not use a Reserved Font Name. Five families here
  declare one, so their converted versions carry a new name and their `font.json` says which
  font they come from: Limes (from Terminus Font), Coin Slot (Press Start 2P), Moja
  (NeoDunggeunmo), Kiosk (Boutique Bitmap), Tessera 11 (Cubic 11).
- **MIT, BSD-2-Clause**: keep the copyright notice and the license.
- **CC BY 4.0**: credit the author (the `attribution` line) and say that you changed it.
- **CC BY-SA 4.0**: the same, and a changed version of the font stays under CC BY-SA. Text
  or images you make with the font are not affected.
- **HPND** (the X11 Clean and Sony fonts): keep the copyright and permission notice, and do
  not use the author's name to advertise your product.
- **TTYP0** (UW ttyp0): MIT-like; if you change glyphs or add some, rename the font, without
  "UW" in the new name.
- **Misaki license**: unlimited permission to use, copy and distribute, changed or not.
- **0BSD, WTFPL, CC0, public domain**: nothing is required. A credit is still kind.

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

To every author whose work is here:

<!-- thanks -->
- **ACh-K**: Tessera 11
- **Akshay Oppiliappan**: Curie, Scientifica
- **balt-dev**: Bytesized
- **Benjamin Pang**: Eldur
- **Brian Swetland and Robey Pointer**: Tom Thumb
- **Cody "CodeMan38" Boisclair**: Coin Slot
- **Dale Schumacher**: Clean
- **Dimitar Zhekov**: Limes
- **Eunbin Jeong**: Moja
- **Frederic Cambus**: Spleen
- **Helena Zhang**: Departure Mono
- **hicchicc**: x8y12pxDenkiChip
- **Hugo Chargois**: Gohufont
- **Idrees Hassan**: Monocraft
- **Jason Kottke**: Silkscreen
- **Joseph White (zep), Lexaloffle Games**: PICO-8
- **Lee Minseo**: Galmuri
- **Mark Leisher, Computing Research Lab, NMSU**: ClearlyU
- **Markus Kuhn and contributors**: Fixed
- **Mohammad Darvishi**: Unixel
- **molarmanful**: Kirsch
- **Num Kadoma**: Misaki
- **Qwerasd**: Pixel Code
- **Roman Czyborra, Paul Hardy and contributors**: Unifont
- **Romeo Van Snick and Raymond W. Ko**: creep2
- **Sarah Cadigan-Fried**: Jacquard, Jacquarda Bastarda 9, Jersey, Micro 5
- **scott0107000**: Kiosk
- **Sony Corporation**: Sony Fixed
- **Stefan Schmidt**: Tiny5
- **Steve Gigou**: NF Pixels
- **TakWolf**: Ark Pixel, Fusion Pixel, Retro Pixel
- **the-moonwitch**: Cozette
- **Tristan Grimmer**: Proggy
- **Tristan Ulrich**: Carreau
- **turquoise-hexagon**: Cherry
- **Uwe Waldmann**: UW ttyp0
- **VileR**: 103 families
- **Vinícius Menézio**: Monogram
- **viznut**: Unscii
- **Wiktor Kerr**: Leggie
<!-- /thanks -->
