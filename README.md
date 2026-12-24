# hashfont library

Pixel fonts you can use, change and ship in what you sell. Terminal fonts, game fonts, blackletter,
the fonts of old PCs, and fonts for Japanese, Chinese, Korean, Arabic and other scripts.

<p><picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/letter-g-dark.svg">
  <img src="docs/letter-g-light.svg" alt="The letter g drawn by 32 families of the library, each with its name" width="100%">
</picture></p>

**[Try them with your own text](https://tristanulrich.github.io/hashfont/app/#library)** · [One page per family](https://tristanulrich.github.io/hashfont-library/) · [Every download](https://github.com/TristanUlrich/hashfont-library/releases/tag/fonts) · [Catalogue](#catalogue) · [Add your font](#add-your-font)

<!-- stats -->
**631 fonts in 245 families, 1,568,729 glyphs**, from 4 to 64 pixels tall.

<details>
<summary><b>Licenses, by number of fonts</b></summary>

| License | Fonts |
|---|---|
| CC-BY-SA-4.0 | 221 |
| OFL-1.1 | 138 |
| CC0-1.0 | 79 |
| Public domain | 40 |
| HPND | 36 |
| MIT | 22 |
| CC-BY-4.0 | 18 |
| Tamsyn license | 14 |
| TTYP0 | 12 |
| Baekmuk license | 11 |
| M+ License | 11 |
| Kadoma license | 6 |
| BSD-2-Clause | 6 |
| 0BSD | 4 |
| WTFPL | 4 |
| BSD-3-Clause | 3 |
| ISAS license | 3 |
| LicenseRef-Misaki | 3 |

</details>

Writing systems, in families: Latin 245, Cyrillic 84, Greek 82, Latin Extended 74, Box drawing 44, Japanese kana 40, Hebrew 36, Chinese characters 33, Braille 26, Korean 15, Arabic 14, Armenian 14, Georgian 11, Thai 9, Devanagari 6.
<!-- /stats -->

## Get a font

| You need | Take |
|---|---|
| A font for a computer, an app, Unity or GameMaker | the `.ttf`, on the family's page |
| A font for a website | the `.woff2`, on the family's page |
| A font for Godot, Phaser or LÖVE | BMFont, in the family's `.zip` |
| A font for an Arduino or ESP32 screen | the Adafruit GFX header in the `.zip`, or the BDF for U8g2 and ESPHome |
| Your own version | **Open in editor**, then change any letter |

A pixel font is sharp at its own height or at a whole multiple of it: 16, 32 or 48 px for a font
16 px tall. Each page gives the height, and the credit line to copy.

The library page previews your text in every font. It filters by use, style, height, writing system
and license, finds the fonts that contain a character (type `→` or `U+20AC`), and shows the
look-alikes of a font.

<img src="docs/demo-library.gif" alt="Typing GAME OVER 1UP previews it in every font of the library, then searching Jacquard and opening it in the editor" width="100%">

Each font is a [hashfont](https://github.com/TristanUlrich/hashfont) text file, where a glyph is a
block of `#` and `.`. The [command line](https://github.com/TristanUlrich/hashfont#command-line)
builds the same files:

```sh
npx hashfont get cozette                                       # the font and its license, in ./fonts/cozette
npx hashfont build fonts/spleen-8x16/spleen-8x16.txt -o dist   # .ttf .woff2 .bdf .yaff .css .fnt .h
npx hashfont render fonts/jersey-10/jersey-10.txt "GAME OVER" -o title.png
```

## For scripts and AI agents

The [hashfont MCP server](https://github.com/TristanUlrich/hashfont/blob/main/docs/MCP.md) has two tools for this library, `search_library` and `get_library_font`. Without it, read the files directly:

| What | Where |
|---|---|
| The list of every font, with its measures | [`index.json`](index.json) |
| A font, as text | `https://tristanulrich.github.io/hashfont-library/fonts/<slug>/<slug>.txt` |
| Its license, unchanged | `https://tristanulrich.github.io/hashfont-library/fonts/<slug>/LICENSE.txt` |
| A light version with the Latin glyphs only | `https://tristanulrich.github.io/hashfont-library/previews/<slug>.txt` |

Each entry of `index.json` gives `name`, `family`, `variant`, `author`, `license` (SPDX id),
`commercial`, `attribution` (the credit line to copy), `source`, `height`, `ascent`,
`descent`, `cap-height`, `x-height`, `monospace`, `glyphs`, `scripts` (writing systems,
measured from the glyphs), `coverage` (per language, in percent), `tags`, and the look of the
font measured on its pixels: `stroke` (the usual stem thickness in pixels), `weight` and
`weight-class` (light, regular, bold, heavy), `width` and `width-class` (condensed, normal,
wide), `slant` and `italic`, and `similar` (the six closest fonts of other families).

An agent can pick a font that fits a brief ("a 7 px monospace with Cyrillic, free for
commercial use"), read it, change a few glyphs in the text and check the result with
`hashfont check --json`.

## Made by the community

<!-- community -->
None yet. Draw one in hashfont and [submit it](#add-your-font): it will be listed here, with your name.
<!-- /community -->

## Catalogue

<!-- catalogue -->
Click a specimen to open the font's page in hashfont.

[Terminal and code](#terminal-and-code-33-families) · [Game, display and interface](#game-display-and-interface-58-families) · [Blackletter](#blackletter-3-families) · [Japanese, Chinese and Korean](#japanese-chinese-and-korean-44-families) · [Many writing systems](#many-writing-systems-4-families) · [Old IBM and compatible PCs](#old-ibm-and-compatible-pcs-103-families)

### Terminal and code (33 families)

#### 3x3 Mono

<a href="https://tristanulrich.github.io/hashfont/app/#font/3x3-mono"><img src="specimens/3x3-mono.png" alt="3x3 Mono, specimen" width="742"></a>

GGBotNet · CC0-1.0 · 4 px · 276 glyphs · Greek<br>
[3x3 Mono](fonts/3x3-mono/)

#### ANAKRON

<a href="https://tristanulrich.github.io/hashfont/app/#font/anakron"><img src="specimens/anakron.png" alt="ANAKRON, specimen" width="892"></a>

molarmanful · OFL-1.1 · 12 px · 1,724 glyphs · Greek, Cyrillic, Box drawing, Braille<br>
[ANAKRON](fonts/anakron/)

#### Cherry

<a href="https://tristanulrich.github.io/hashfont/app/#font/cherry-11-r"><img src="specimens/cherry.png" alt="Cherry, specimen" width="700"></a>

turquoise-hexagon · 0BSD · 4 styles, 11 to 13 px · 189 glyphs<br>
[11](fonts/cherry-11-r/) · [11 Bold](fonts/cherry-11-b/) · [13](fonts/cherry-13-r/) · [13 Bold](fonts/cherry-13-b/)

#### Clean

<a href="https://tristanulrich.github.io/hashfont/app/#font/clean-4x6"><img src="specimens/clean.png" alt="Clean, specimen" width="700"></a>

Dale Schumacher · HPND · 31 styles, 6 to 16 px · 1,180 glyphs · Greek, Cyrillic, Hebrew, Box drawing<br>
[4x6](fonts/clean-4x6/) · [5x6](fonts/clean-5x6/) · [6x6](fonts/clean-6x6/) · [5x8](fonts/clean-5x8/) · [6x8](fonts/clean-6x8/) · [7x8](fonts/clean-7x8/) · [8x8](fonts/clean-8x8/) · [8x8 Italic](fonts/clean-8x8-italic/) · [8x8 Bold](fonts/clean-8x8-bold/) · [5x10](fonts/clean-5x10/) · [6x10](fonts/clean-6x10/) · [7x10](fonts/clean-7x10/) · [8x10](fonts/clean-8x10/) · [6x10 Bold](fonts/clean-6x10-bold/) · [8x10 Bold](fonts/clean-8x10-bold/) · [6x12](fonts/clean-6x12/) · [6x12 Italic](fonts/clean-6x12-italic/) · [7x12](fonts/clean-7x12/) · [8x12](fonts/clean-8x12/) · [6x12 Bold](fonts/clean-6x12-bold/) · [8x12 Bold](fonts/clean-8x12-bold/) · [6x13](fonts/clean-6x13/) · [8x13](fonts/clean-8x13/) · [8x13 Bold](fonts/clean-8x13-bold/) · [7x14](fonts/clean-7x14/) · [8x14](fonts/clean-8x14/) · [8x14 Bold](fonts/clean-8x14-bold/) · [9x15](fonts/clean-9x15/) · [9x15 Bold](fonts/clean-9x15-bold/) · [8x16](fonts/clean-8x16/) · [8x16 Bold](fonts/clean-8x16-bold/)

#### Coin Slot

<a href="https://tristanulrich.github.io/hashfont/app/#font/coin-slot"><img src="specimens/coin-slot.png" alt="Coin Slot, specimen" width="892"></a>

Cody "CodeMan38" Boisclair · OFL-1.1 · 11 px · 648 glyphs · Greek, Cyrillic · based on Press Start 2P<br>
[Coin Slot](fonts/coin-slot/)

#### creep2

<a href="https://tristanulrich.github.io/hashfont/app/#font/creep2"><img src="specimens/creep2.png" alt="creep2, specimen" width="700"></a>

Romeo Van Snick and Raymond W. Ko · MIT · 11 px · 452 glyphs · Greek, Box drawing<br>
[creep2](fonts/creep2/)

#### Curie

<a href="https://tristanulrich.github.io/hashfont/app/#font/curie"><img src="specimens/curie.png" alt="Curie, specimen" width="718"></a>

Akshay Oppiliappan · OFL-1.1 · 3 styles, 12 px · 429 glyphs · Box drawing<br>
[Regular](fonts/curie/) · [Italic](fonts/curie-italic/) · [Bold](fonts/curie-bold/)

#### Departure Mono

<a href="https://tristanulrich.github.io/hashfont/app/#font/departure-mono"><img src="specimens/departure-mono.png" alt="Departure Mono, specimen" width="829"></a>

Helena Zhang · OFL-1.1 · 14 px · 1,067 glyphs · Greek, Cyrillic, Box drawing<br>
[Departure Mono](fonts/departure-mono/)

#### Eldur

<a href="https://tristanulrich.github.io/hashfont/app/#font/eldur"><img src="specimens/eldur.png" alt="Eldur, specimen" width="607"></a>

Benjamin Pang · OFL-1.1 · 13 px · 2,482 glyphs · Greek, Cyrillic, Box drawing, Braille<br>
[Eldur](fonts/eldur/)

#### Gohufont

<a href="https://tristanulrich.github.io/hashfont/app/#font/gohufont-11"><img src="specimens/gohufont.png" alt="Gohufont, specimen" width="792"></a>

Hugo Chargois · WTFPL · 4 styles, 11 to 14 px · 189 glyphs<br>
[11](fonts/gohufont-11/) · [11 Bold](fonts/gohufont-11b/) · [14](fonts/gohufont-14/) · [14 Bold](fonts/gohufont-14b/)

#### Kenney Mini

<a href="https://tristanulrich.github.io/hashfont/app/#font/kenney-mini"><img src="specimens/kenney-mini.png" alt="Kenney Mini, specimen" width="754"></a>

Kenney · CC0-1.0 · 3 styles, 10 px · 208 glyphs<br>
[Regular](fonts/kenney-mini/) · [Square](fonts/kenney-mini-square/) · [Square Mono](fonts/kenney-mini-square-mono/)

#### Kirsch

<a href="https://tristanulrich.github.io/hashfont/app/#font/kirsch"><img src="specimens/kirsch.png" alt="Kirsch, specimen" width="607"></a>

molarmanful · OFL-1.1 · 2 styles, 16 px · 4,316 glyphs · Greek, Cyrillic, Box drawing, Braille<br>
[Regular](fonts/kirsch/) · [Propo](fonts/kirsch-propo/)

#### Limes

<a href="https://tristanulrich.github.io/hashfont/app/#font/limes-12"><img src="specimens/limes.png" alt="Limes, specimen" width="792"></a>

Dimitar Zhekov · OFL-1.1 · 18 styles, 12 to 32 px · 1,329 glyphs · Greek, Cyrillic, Hebrew, Box drawing, Braille · based on Terminus Font<br>
[12](fonts/limes-12/) · [12 Bold](fonts/limes-12-bold/) · [14](fonts/limes-14/) · [14 Bold](fonts/limes-14-bold/) · [16](fonts/limes-16/) · [16 Bold](fonts/limes-16-bold/) · [18](fonts/limes-18/) · [18 Bold](fonts/limes-18-bold/) · [20](fonts/limes-20/) · [20 Bold](fonts/limes-20-bold/) · [22](fonts/limes-22/) · [22 Bold](fonts/limes-22-bold/) · [24](fonts/limes-24/) · [24 Bold](fonts/limes-24-bold/) · [28](fonts/limes-28/) · [28 Bold](fonts/limes-28-bold/) · [32](fonts/limes-32/) · [32 Bold](fonts/limes-32-bold/)

#### Monocraft

<a href="https://tristanulrich.github.io/hashfont/app/#font/monocraft"><img src="specimens/monocraft.png" alt="Monocraft, specimen" width="829"></a>

Idrees Hassan · OFL-1.1 · 12 px · 1,448 glyphs · Greek, Cyrillic, Hebrew, Armenian, Georgian<br>
[Monocraft](fonts/monocraft/)

#### Monogram

<a href="https://tristanulrich.github.io/hashfont/app/#font/monogram"><img src="specimens/monogram.png" alt="Monogram, specimen" width="829"></a>

Vinícius Menézio · CC0-1.0 · 13 px · 105 glyphs<br>
[Monogram](fonts/monogram/)

#### Not Jam Mono Casual 10

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-casual-10"><img src="specimens/not-jam-mono-casual-10.png" alt="Not Jam Mono Casual 10, specimen" width="864"></a>

Not Jam · CC0-1.0 · 10 px · 125 glyphs<br>
[Not Jam Mono Casual 10](fonts/not-jam-mono-casual-10/)

#### Not Jam Mono Clean

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-clean-8"><img src="specimens/not-jam-mono-clean.png" alt="Not Jam Mono Clean, specimen" width="792"></a>

Not Jam · CC0-1.0 · 2 styles, 8 to 13 px · 214 glyphs<br>
[8](fonts/not-jam-mono-clean-8/) · [13](fonts/not-jam-mono-clean-13/)

#### Not Jam Mono Crooked 8

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-crooked-8"><img src="specimens/not-jam-mono-crooked-8.png" alt="Not Jam Mono Crooked 8, specimen" width="892"></a>

Not Jam · CC0-1.0 · 8 px · 736 glyphs · Cyrillic<br>
[Not Jam Mono Crooked 8](fonts/not-jam-mono-crooked-8/)

#### Not Jam Mono Manuscript 8

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-manuscript-8"><img src="specimens/not-jam-mono-manuscript-8.png" alt="Not Jam Mono Manuscript 8, specimen" width="864"></a>

Not Jam · CC0-1.0 · 8 px · 214 glyphs<br>
[Not Jam Mono Manuscript 8](fonts/not-jam-mono-manuscript-8/)

#### Not Jam Mono Old Peculiar 8

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-old-peculiar-8"><img src="specimens/not-jam-mono-old-peculiar-8.png" alt="Not Jam Mono Old Peculiar 8, specimen" width="864"></a>

Not Jam · CC0-1.0 · 8 px · 214 glyphs<br>
[Not Jam Mono Old Peculiar 8](fonts/not-jam-mono-old-peculiar-8/)

#### Not Jam Mono Prophet 8

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-mono-prophet-8"><img src="specimens/not-jam-mono-prophet-8.png" alt="Not Jam Mono Prophet 8, specimen" width="864"></a>

Not Jam · CC0-1.0 · 8 px · 214 glyphs<br>
[Not Jam Mono Prophet 8](fonts/not-jam-mono-prophet-8/)

#### Not Jam Sci Mono 10

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-sci-mono-10"><img src="specimens/not-jam-sci-mono-10.png" alt="Not Jam Sci Mono 10, specimen" width="917"></a>

Not Jam · CC0-1.0 · 10 px · 110 glyphs<br>
[Not Jam Sci Mono 10](fonts/not-jam-sci-mono-10/)

#### Pellet

<a href="https://tristanulrich.github.io/hashfont/app/#font/pellet-mono"><img src="specimens/pellet.png" alt="Pellet, specimen" width="829"></a>

GGBotNet · OFL-1.1 · 3 styles, 11 px · 1,111 glyphs · Greek, Cyrillic · based on Pixeloid Mono<br>
[Mono](fonts/pellet-mono/) · [Regular](fonts/pellet-sans/) · [Bold](fonts/pellet-sans-bold/)

#### Pixel Code

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixel-code"><img src="specimens/pixel-code.png" alt="Pixel Code, specimen" width="829"></a>

Qwerasd · OFL-1.1 · 12 px · 1,573 glyphs · Greek, Cyrillic, Hebrew, Box drawing, Braille<br>
[Pixel Code](fonts/pixel-code/)

#### Pixel Operator Mono

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixel-operator-mono-8"><img src="specimens/pixel-operator-mono.png" alt="Pixel Operator Mono, specimen" width="888"></a>

Jayvee Enaguas · CC0-1.0 · 6 styles, 8 to 17 px · 237 glyphs<br>
[8 px](fonts/pixel-operator-mono-8/) · [HB 8 px](fonts/pixel-operator-mono-hb-8/) · [8 px Bold](fonts/pixel-operator-mono-8-bold/) · [16 px](fonts/pixel-operator-mono-16/) · [16 px Bold](fonts/pixel-operator-mono-16-bold/) · [HB 16 px](fonts/pixel-operator-mono-hb-16/)

#### Proggy

<a href="https://tristanulrich.github.io/hashfont/app/#font/proggy-small"><img src="specimens/proggy.png" alt="Proggy, specimen" width="829"></a>

Tristan Grimmer · MIT · 4 styles, 10 to 14 px · 190 glyphs<br>
[Small](fonts/proggy-small/) · [Tiny](fonts/proggy-tiny/) · [Square](fonts/proggy-square/) · [Clean](fonts/proggy-clean/)

#### Quanta Strike

<a href="https://tristanulrich.github.io/hashfont/app/#font/quanta-strike-6"><img src="specimens/quanta-strike.png" alt="Quanta Strike, specimen" width="805"></a>

dithernaut · OFL-1.1 · 18 styles, 8 to 32 px · 1,093 glyphs · Box drawing, Braille<br>
[6](fonts/quanta-strike-6/) · [6 Mono](fonts/quanta-strike-6-mono/) · [10](fonts/quanta-strike-10/) · [10 Mono](fonts/quanta-strike-10-mono/) · [12](fonts/quanta-strike-12/) · [12 Mono](fonts/quanta-strike-12-mono/) · [12 Bold](fonts/quanta-strike-12-bold/) · [12 Mono Bold](fonts/quanta-strike-12-mono-bold/) · [14](fonts/quanta-strike-14/) · [14 Mono](fonts/quanta-strike-14-mono/) · [16](fonts/quanta-strike-16/) · [16 Mono](fonts/quanta-strike-16-mono/) · [18](fonts/quanta-strike-18/) · [18 Mono](fonts/quanta-strike-18-mono/) · [20](fonts/quanta-strike-20/) · [20 Mono](fonts/quanta-strike-20-mono/) · [32](fonts/quanta-strike-32/) · [32 Mono](fonts/quanta-strike-32-mono/)

#### Retro Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/retro-pixel-petty-5h"><img src="specimens/retro-pixel.png" alt="Retro Pixel, specimen" width="829"></a>

TakWolf · OFL-1.1 · 6 styles, 9 to 20 px · 115 glyphs<br>
[Petty 5H](fonts/retro-pixel-petty-5h/) · [Petty 5x5](fonts/retro-pixel-petty-5x5/) · [Arcade](fonts/retro-pixel-arcade/) · [Cute Mono](fonts/retro-pixel-cute-mono/) · [Cute Prop](fonts/retro-pixel-cute-prop/) · [Thick](fonts/retro-pixel-thick/)

#### Scientifica

<a href="https://tristanulrich.github.io/hashfont/app/#font/scientifica"><img src="specimens/scientifica.png" alt="Scientifica, specimen" width="700"></a>

Akshay Oppiliappan · OFL-1.1 · 3 styles, 11 px · 1,010 glyphs · Greek, Box drawing<br>
[Regular](fonts/scientifica/) · [Italic](fonts/scientifica-italic/) · [Bold](fonts/scientifica-bold/)

#### Spleen

<a href="https://tristanulrich.github.io/hashfont/app/#font/spleen-5x8"><img src="specimens/spleen.png" alt="Spleen, specimen" width="718"></a>

Frederic Cambus · BSD-2-Clause · 6 styles, 8 to 64 px · 1,012 glyphs · Braille, Cyrillic, Greek, Box drawing<br>
[5x8](fonts/spleen-5x8/) · [6x12](fonts/spleen-6x12/) · [8x16](fonts/spleen-8x16/) · [12x24](fonts/spleen-12x24/) · [16x32](fonts/spleen-16x32/) · [32x64](fonts/spleen-32x64/)

#### Tamzen

<a href="https://tristanulrich.github.io/hashfont/app/#font/tamzen-5x9"><img src="specimens/tamzen.png" alt="Tamzen, specimen" width="829"></a>

Scott Fial and Suraj N. Kurapati · Tamsyn license · 14 styles, 9 to 20 px · 173 glyphs<br>
[5x9](fonts/tamzen-5x9/) · [5x9 Bold](fonts/tamzen-5x9-bold/) · [6x12](fonts/tamzen-6x12/) · [6x12 Bold](fonts/tamzen-6x12-bold/) · [7x13](fonts/tamzen-7x13/) · [7x13 Bold](fonts/tamzen-7x13-bold/) · [7x14](fonts/tamzen-7x14/) · [7x14 Bold](fonts/tamzen-7x14-bold/) · [8x15](fonts/tamzen-8x15/) · [8x15 Bold](fonts/tamzen-8x15-bold/) · [8x16](fonts/tamzen-8x16/) · [8x16 Bold](fonts/tamzen-8x16-bold/) · [10x20](fonts/tamzen-10x20/) · [10x20 Bold](fonts/tamzen-10x20-bold/)

#### Tom Thumb

<a href="https://tristanulrich.github.io/hashfont/app/#font/tom-thumb"><img src="specimens/tom-thumb.png" alt="Tom Thumb, specimen" width="718"></a>

Brian Swetland and Robey Pointer · MIT · 6 px · 201 glyphs<br>
[Tom Thumb](fonts/tom-thumb/)

#### VT323

<a href="https://tristanulrich.github.io/hashfont/app/#font/vt323"><img src="specimens/vt323.png" alt="VT323, specimen" width="607"></a>

Peter Hull · OFL-1.1 · 32 px · 564 glyphs<br>
[VT323](fonts/vt323/)

### Game, display and interface (58 families)

#### Arabixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/arabixel-basic"><img src="specimens/arabixel.png" alt="Arabixel, specimen" width="907"></a>

ArabianDev · CC-BY-4.0 · 3 styles, 17 to 27 px · 240 glyphs · Arabic<br>
[Basic](fonts/arabixel-basic/) · [Antique](fonts/arabixel-antique/) · [Adventure](fonts/arabixel-adventure/)

#### Bitrimus

<a href="https://tristanulrich.github.io/hashfont/app/#font/bitrimus"><img src="specimens/bitrimus.png" alt="Bitrimus, specimen" width="724"></a>

GGBotNet · CC0-1.0 · 13 px · 328 glyphs<br>
[Bitrimus](fonts/bitrimus/)

#### Blaec

<a href="https://tristanulrich.github.io/hashfont/app/#font/blaec"><img src="specimens/blaec.png" alt="Blaec, specimen" width="882"></a>

GGBotNet · CC0-1.0 · 16 px · 828 glyphs · Greek, Cyrillic<br>
[Blaec](fonts/blaec/)

#### Bore Blasters 16

<a href="https://tristanulrich.github.io/hashfont/app/#font/bore-blasters-16"><img src="specimens/bore-blasters-16.png" alt="Bore Blasters 16, specimen" width="884"></a>

Not Jam · CC0-1.0 · 16 px · 125 glyphs<br>
[Bore Blasters 16](fonts/bore-blasters-16/)

#### Bronzeling

<a href="https://tristanulrich.github.io/hashfont/app/#font/bronzeling"><img src="specimens/bronzeling.png" alt="Bronzeling, specimen" width="665"></a>

Mohamad Darvishi · OFL-1.1 · 3 styles, 20 px · 508 glyphs · Arabic · based on Rooyin<br>
[Regular](fonts/bronzeling/) · [Dots](fonts/bronzeling-dots/) · [Bold](fonts/bronzeling-bold/)

#### Bytesized

<a href="https://tristanulrich.github.io/hashfont/app/#font/bytesized"><img src="specimens/bytesized.png" alt="Bytesized, specimen" width="820"></a>

balt-dev · OFL-1.1 · 10 px · 346 glyphs<br>
[Bytesized](fonts/bytesized/)

#### Carreau

<a href="https://tristanulrich.github.io/hashfont/app/#font/carreau-light"><img src="specimens/carreau.png" alt="Carreau, specimen" width="643"></a>

Tristan Ulrich · OFL-1.1 · 2 styles, 13 px · 170 glyphs<br>
[Light](fonts/carreau-light/) · [Bold](fonts/carreau/)

#### DarkByte

<a href="https://tristanulrich.github.io/hashfont/app/#font/darkbyte"><img src="specimens/darkbyte.png" alt="DarkByte, specimen" width="908"></a>

GGBotNet · CC0-1.0 · 14 px · 250 glyphs<br>
[DarkByte](fonts/darkbyte/)

#### Delta Block

<a href="https://tristanulrich.github.io/hashfont/app/#font/delta-block"><img src="specimens/delta-block.png" alt="Delta Block, specimen" width="509"></a>

GGBotNet · CC0-1.0 · 28 px · 526 glyphs · Cyrillic<br>
[Delta Block](fonts/delta-block/)

#### Fivefold

<a href="https://tristanulrich.github.io/hashfont/app/#font/fivefold"><img src="specimens/fivefold.png" alt="Fivefold, specimen" width="916"></a>

GGBotNet · OFL-1.1 · 6 px · 1,013 glyphs · Greek, Cyrillic, Armenian · based on QuinqueFive<br>
[Fivefold](fonts/fivefold/)

#### Home Video

<a href="https://tristanulrich.github.io/hashfont/app/#font/home-video"><img src="specimens/home-video.png" alt="Home Video, specimen" width="718"></a>

GGBotNet · CC0-1.0 · 18 px · 1,135 glyphs · Greek, Cyrillic<br>
[Home Video](fonts/home-video/)

#### Jersey

<a href="https://tristanulrich.github.io/hashfont/app/#font/jersey-10"><img src="specimens/jersey.png" alt="Jersey, specimen" width="670"></a>

Sarah Cadigan-Fried · OFL-1.1 · 4 styles, 20 to 43 px · 330 glyphs<br>
[10](fonts/jersey-10/) · [15](fonts/jersey-15/) · [20](fonts/jersey-20/) · [25](fonts/jersey-25/)

#### Kenney Blocks

<a href="https://tristanulrich.github.io/hashfont/app/#font/kenney-blocks"><img src="specimens/kenney-blocks.png" alt="Kenney Blocks, specimen" width="745"></a>

Kenney · CC0-1.0 · 12 px · 208 glyphs<br>
[Kenney Blocks](fonts/kenney-blocks/)

#### Kenney High

<a href="https://tristanulrich.github.io/hashfont/app/#font/kenney-high"><img src="specimens/kenney-high.png" alt="Kenney High, specimen" width="525"></a>

Kenney · CC0-1.0 · 2 styles, 14 px · 208 glyphs<br>
[Regular](fonts/kenney-high/) · [Square](fonts/kenney-high-square/)

#### Kenney Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/kenney-pixel"><img src="specimens/kenney-pixel.png" alt="Kenney Pixel, specimen" width="703"></a>

Kenney · CC0-1.0 · 2 styles, 12 px · 208 glyphs<br>
[Regular](fonts/kenney-pixel/) · [Square](fonts/kenney-pixel-square/)

#### Kenney Rocket

<a href="https://tristanulrich.github.io/hashfont/app/#font/kenney-rocket"><img src="specimens/kenney-rocket.png" alt="Kenney Rocket, specimen" width="768"></a>

Kenney · CC0-1.0 · 2 styles, 10 px · 208 glyphs<br>
[Regular](fonts/kenney-rocket/) · [Square](fonts/kenney-rocket-square/)

#### m5x7

<a href="https://tristanulrich.github.io/hashfont/app/#font/m5x7"><img src="specimens/m5x7.png" alt="m5x7, specimen" width="752"></a>

Daniel Linssen · CC0-1.0 · 13 px · 317 glyphs<br>
[m5x7](fonts/m5x7/)

#### Matrix

<a href="https://tristanulrich.github.io/hashfont/app/#font/matrix-chunky-6"><img src="specimens/matrix.png" alt="Matrix, specimen" width="528"></a>

Trip5 · MIT · 10 styles, 6 to 8 px · 726 glyphs · Cyrillic, Greek<br>
[Chunky 6](fonts/matrix-chunky-6/) · [Chunky 6 X](fonts/matrix-chunky-6-x/) · [Light 6](fonts/matrix-light-6/) · [Light 6 X](fonts/matrix-light-6-x/) · [Chunky 8](fonts/matrix-chunky-8/) · [Chunky 8 X](fonts/matrix-chunky-8-x/) · [Chunky 8x6](fonts/matrix-chunky-8x6/) · [Light 8](fonts/matrix-light-8/) · [Light 8 X](fonts/matrix-light-8-x/) · [Light 8x6](fonts/matrix-light-8x6/)

#### MatrixType Display

<a href="https://tristanulrich.github.io/hashfont/app/#font/matrixtype-display-bold"><img src="specimens/matrixtype-display.png" alt="MatrixType Display, specimen" width="829"></a>

GGBotNet · CC0-1.0 · 9 px · 279 glyphs · Arabic<br>
[MatrixType Display Bold](fonts/matrixtype-display-bold/)

#### Micro 5

<a href="https://tristanulrich.github.io/hashfont/app/#font/micro-5"><img src="specimens/micro-5.png" alt="Micro 5, specimen" width="655"></a>

Sarah Cadigan-Fried · OFL-1.1 · 12 px · 329 glyphs<br>
[Micro 5](fonts/micro-5/)

#### Micro Misc

<a href="https://tristanulrich.github.io/hashfont/app/#font/micro-misc"><img src="specimens/micro-misc.png" alt="Micro Misc, specimen" width="718"></a>

X Consortium contributors · Public domain · 5 px · 95 glyphs<br>
[Micro Misc](fonts/micro-misc/)

#### Newspaper Arabic

<a href="https://tristanulrich.github.io/hashfont/app/#font/newspaper-arabic-24"><img src="specimens/newspaper-arabic.png" alt="Newspaper Arabic, specimen" width="536"></a>

Computing Research Labs, New Mexico State University · MIT · 35 px · 428 glyphs · Arabic<br>
[Newspaper Arabic 24](fonts/newspaper-arabic-24/)

#### NF Pixels

<a href="https://tristanulrich.github.io/hashfont/app/#font/nf-pixels"><img src="specimens/nf-pixels.png" alt="NF Pixels, specimen" width="619"></a>

Steve Gigou · OFL-1.1 · 12 px · 206 glyphs<br>
[NF Pixels](fonts/nf-pixels/)

#### Nile Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/nile-pixel"><img src="specimens/nile-pixel.png" alt="Nile Pixel, specimen" width="798"></a>

GGBotNet · OFL-1.1 · 15 px · 883 glyphs · Greek, Cyrillic · based on Cairopixel<br>
[Nile Pixel](fonts/nile-pixel/)

#### Not Jam Atomic 20

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-atomic-20"><img src="specimens/not-jam-atomic-20.png" alt="Not Jam Atomic 20, specimen" width="742"></a>

Not Jam · CC0-1.0 · 20 px · 125 glyphs<br>
[Not Jam Atomic 20](fonts/not-jam-atomic-20/)

#### Not Jam Chunky Sans

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-chunky-sans-6"><img src="specimens/not-jam-chunky-sans.png" alt="Not Jam Chunky Sans, specimen" width="902"></a>

Not Jam · CC0-1.0 · 2 styles, 6 to 8 px · 127 glyphs<br>
[6](fonts/not-jam-chunky-sans-6/) · [8](fonts/not-jam-chunky-sans-8/)

#### Not Jam Faithless 9

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-faithless-9"><img src="specimens/not-jam-faithless-9.png" alt="Not Jam Faithless 9, specimen" width="857"></a>

Not Jam · CC0-1.0 · 9 px · 103 glyphs<br>
[Not Jam Faithless 9](fonts/not-jam-faithless-9/)

#### Not Jam Giant UI 22

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-giant-ui-22"><img src="specimens/not-jam-giant-ui-22.png" alt="Not Jam Giant UI 22, specimen" width="907"></a>

Not Jam · CC0-1.0 · 22 px · 125 glyphs<br>
[Not Jam Giant UI 22](fonts/not-jam-giant-ui-22/)

#### Not Jam Glasgow 13

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-glasgow-13"><img src="specimens/not-jam-glasgow-13.png" alt="Not Jam Glasgow 13, specimen" width="742"></a>

Not Jam · CC0-1.0 · 13 px · 125 glyphs<br>
[Not Jam Glasgow 13](fonts/not-jam-glasgow-13/)

#### Not Jam Laika 11

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-laika-11"><img src="specimens/not-jam-laika-11.png" alt="Not Jam Laika 11, specimen" width="832"></a>

Not Jam · CC0-1.0 · 11 px · 125 glyphs<br>
[Not Jam Laika 11](fonts/not-jam-laika-11/)

#### Not Jam Novel 13

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-novel-13"><img src="specimens/not-jam-novel-13.png" alt="Not Jam Novel 13, specimen" width="582"></a>

Not Jam · CC0-1.0 · 13 px · 125 glyphs<br>
[Not Jam Novel 13](fonts/not-jam-novel-13/)

#### Not Jam Play 19

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-play-19"><img src="specimens/not-jam-play-19.png" alt="Not Jam Play 19, specimen" width="670"></a>

Not Jam · CC0-1.0 · 19 px · 124 glyphs<br>
[Not Jam Play 19](fonts/not-jam-play-19/)

#### Not Jam Scrawl 9

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-scrawl-9"><img src="specimens/not-jam-scrawl-9.png" alt="Not Jam Scrawl 9, specimen" width="857"></a>

Not Jam · CC0-1.0 · 9 px · 113 glyphs<br>
[Not Jam Scrawl 9](fonts/not-jam-scrawl-9/)

#### Not Jam Serif

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-serif-11"><img src="specimens/not-jam-serif.png" alt="Not Jam Serif, specimen" width="752"></a>

Not Jam · CC0-1.0 · 2 styles, 11 to 12 px · 125 glyphs<br>
[11](fonts/not-jam-serif-11/) · [12](fonts/not-jam-serif-12/)

#### Not Jam Third Dimension 15

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-third-dimension-15"><img src="specimens/not-jam-third-dimension-15.png" alt="Not Jam Third Dimension 15, specimen" width="786"></a>

Not Jam · CC0-1.0 · 15 px · 125 glyphs<br>
[Not Jam Third Dimension 15](fonts/not-jam-third-dimension-15/)

#### Not Jam UI 12

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-ui-12"><img src="specimens/not-jam-ui-12.png" alt="Not Jam UI 12, specimen" width="882"></a>

Not Jam · CC0-1.0 · 12 px · 125 glyphs<br>
[Not Jam UI 12](fonts/not-jam-ui-12/)

#### Not Jam UI Condensed 16

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-ui-condensed-16"><img src="specimens/not-jam-ui-condensed-16.png" alt="Not Jam UI Condensed 16, specimen" width="767"></a>

Not Jam · CC0-1.0 · 16 px · 125 glyphs<br>
[Not Jam UI Condensed 16](fonts/not-jam-ui-condensed-16/)

#### PICO-8

<a href="https://tristanulrich.github.io/hashfont/app/#font/pico-8"><img src="specimens/pico-8.png" alt="PICO-8, specimen" width="705"></a>

Joseph White (zep), Lexaloffle Games · CC0-1.0 · 5 px · 95 glyphs<br>
[PICO-8](fonts/pico-8/)

#### Pix Cyrillic

<a href="https://tristanulrich.github.io/hashfont/app/#font/pix-cyrillic"><img src="specimens/pix-cyrillic.png" alt="Pix Cyrillic, specimen" width="590"></a>

Zacchary Dempsey-Plante and lotva · OFL-1.1 · 19 px · 401 glyphs · Cyrillic<br>
[Pix Cyrillic](fonts/pix-cyrillic/)

#### Pixel AE

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixel-ae"><img src="specimens/pixel-ae.png" alt="Pixel AE, specimen" width="604"></a>

Essssam · CC0-1.0 · 2 styles, 17 px · 227 glyphs · Arabic<br>
[Regular](fonts/pixel-ae/) · [Bold](fonts/pixel-ae-bold/)

#### Pixel Operator

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixel-operator-8"><img src="specimens/pixel-operator.png" alt="Pixel Operator, specimen" width="640"></a>

Jayvee Enaguas · CC0-1.0 · 9 styles, 8 to 17 px · 237 glyphs<br>
[8 px](fonts/pixel-operator-8/) · [HB 8 px](fonts/pixel-operator-hb-8/) · [8 px Bold](fonts/pixel-operator-8-bold/) · [16 px](fonts/pixel-operator-16/) · [HB SC 16 px](fonts/pixel-operator-hb-sc-16/) · [SC 16 px](fonts/pixel-operator-sc-16/) · [16 px Bold](fonts/pixel-operator-16-bold/) · [SC 16 px Bold](fonts/pixel-operator-sc-16-bold/) · [HB 16 px](fonts/pixel-operator-hb-16/)

#### Pixelated Elegance

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixelated-elegance"><img src="specimens/pixelated-elegance.png" alt="Pixelated Elegance, specimen" width="868"></a>

GGBotNet · CC0-1.0 · 8 px · 267 glyphs · Hebrew<br>
[Pixelated Elegance](fonts/pixelated-elegance/)

#### Pixellari

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixellari"><img src="specimens/pixellari.png" alt="Pixellari, specimen" width="590"></a>

Zacchary Dempsey-Plante · OFL-1.1 · 16 px · 317 glyphs<br>
[Pixellari](fonts/pixellari/)

#### Pixelzone

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixelzone"><img src="specimens/pixelzone.png" alt="Pixelzone, specimen" width="385"></a>

GGBotNet · CC0-1.0 · 15 px · 1,354 glyphs · Greek, Cyrillic, Hebrew, Armenian, Georgian<br>
[Pixelzone](fonts/pixelzone/)

#### Pixtile

<a href="https://tristanulrich.github.io/hashfont/app/#font/pixtile"><img src="specimens/pixtile.png" alt="Pixtile, specimen" width="801"></a>

GGBotNet · CC0-1.0 · 8 px · 370 glyphs<br>
[Pixtile](fonts/pixtile/)

#### Public Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/public-pixel"><img src="specimens/public-pixel.png" alt="Public Pixel, specimen" width="892"></a>

GGBotNet · CC0-1.0 · 8 px · 1,284 glyphs · Greek, Cyrillic, Hebrew<br>
[Public Pixel](fonts/public-pixel/)

#### Raster Forge

<a href="https://tristanulrich.github.io/hashfont/app/#font/raster-forge"><img src="specimens/raster-forge.png" alt="Raster Forge, specimen" width="835"></a>

GGBotNet · CC0-1.0 · 7 px · 255 glyphs<br>
[Raster Forge](fonts/raster-forge/)

#### Rhinegrid

<a href="https://tristanulrich.github.io/hashfont/app/#font/rhinegrid"><img src="specimens/rhinegrid.png" alt="Rhinegrid, specimen" width="575"></a>

GGBotNet · OFL-1.1 · 15 px · 412 glyphs · based on Pixelbasel<br>
[Rhinegrid](fonts/rhinegrid/)

#### Silkscreen

<a href="https://tristanulrich.github.io/hashfont/app/#font/silkscreen"><img src="specimens/silkscreen.png" alt="Silkscreen, specimen" width="844"></a>

Jason Kottke · OFL-1.1 · 2 styles, 10 px · 223 glyphs<br>
[Regular](fonts/silkscreen/) · [Bold](fonts/silkscreen-bold/)

#### Sorena

<a href="https://tristanulrich.github.io/hashfont/app/#font/sorena"><img src="specimens/sorena.png" alt="Sorena, specimen" width="796"></a>

Mohammad Darvishi · OFL-1.1 · 38 px · 458 glyphs · Arabic<br>
[Sorena](fonts/sorena/)

#### Thaleah Fat

<a href="https://tristanulrich.github.io/hashfont/app/#font/thaleah-fat"><img src="specimens/thaleah-fat.png" alt="Thaleah Fat, specimen" width="854"></a>

Rick Hoppmann · CC-BY-4.0 · 15 px · 104 glyphs<br>
[Thaleah Fat](fonts/thaleah-fat/)

#### Tiny5

<a href="https://tristanulrich.github.io/hashfont/app/#font/tiny5"><img src="specimens/tiny5.png" alt="Tiny5, specimen" width="633"></a>

Stefan Schmidt · OFL-1.1 · 9 px · 3,635 glyphs · Greek, Cyrillic, Armenian, Braille<br>
[Tiny5](fonts/tiny5/)

#### Undead Pixel Light 8

<a href="https://tristanulrich.github.io/hashfont/app/#font/undead-pixel-light-8"><img src="specimens/undead-pixel-light-8.png" alt="Undead Pixel Light 8, specimen" width="860"></a>

Not Jam · CC0-1.0 · 8 px · 125 glyphs<br>
[Undead Pixel Light 8](fonts/undead-pixel-light-8/)

#### Unixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/unixel"><img src="specimens/unixel.png" alt="Unixel, specimen" width="706"></a>

Mohammad Darvishi · OFL-1.1 · 20 px · 385 glyphs · Arabic<br>
[Unixel](fonts/unixel/)

#### Vaticanus

<a href="https://tristanulrich.github.io/hashfont/app/#font/vaticanus"><img src="specimens/vaticanus.png" alt="Vaticanus, specimen" width="700"></a>

GGBotNet · CC0-1.0 · 8 px · 133 glyphs<br>
[Vaticanus](fonts/vaticanus/)

#### Vyaz Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/vyaz-pixel"><img src="specimens/vyaz-pixel.png" alt="Vyaz Pixel, specimen" width="395"></a>

GGBotNet · CC0-1.0 · 12 px · 472 glyphs · Cyrillic<br>
[Vyaz Pixel](fonts/vyaz-pixel/)

#### Wayfarer

<a href="https://tristanulrich.github.io/hashfont/app/#font/wayfarer"><img src="specimens/wayfarer.png" alt="Wayfarer, specimen" width="542"></a>

GGBotNet · OFL-1.1 · 14 px · 997 glyphs · Greek, Cyrillic · based on Ithaca<br>
[Wayfarer](fonts/wayfarer/)

#### Y224

<a href="https://tristanulrich.github.io/hashfont/app/#font/y224"><img src="specimens/y224.png" alt="Y224, specimen" width="877"></a>

GGBotNet · CC0-1.0 · 10 px · 351 glyphs · Cyrillic<br>
[Y224](fonts/y224/)

### Blackletter (3 families)

#### Jacquard

<a href="https://tristanulrich.github.io/hashfont/app/#font/jacquard-12"><img src="specimens/jacquard.png" alt="Jacquard, specimen" width="498"></a>

Sarah Cadigan-Fried · OFL-1.1 · 2 styles, 21 to 43 px · 329 glyphs<br>
[12](fonts/jacquard-12/) · [24](fonts/jacquard-24/)

#### Jacquarda Bastarda 9

<a href="https://tristanulrich.github.io/hashfont/app/#font/jacquarda-bastarda-9"><img src="specimens/jacquarda-bastarda-9.png" alt="Jacquarda Bastarda 9, specimen" width="600"></a>

Sarah Cadigan-Fried · OFL-1.1 · 17 px · 329 glyphs<br>
[Jacquarda Bastarda 9](fonts/jacquarda-bastarda-9/)

#### Not Jam Blackletter 13

<a href="https://tristanulrich.github.io/hashfont/app/#font/not-jam-blackletter-13"><img src="specimens/not-jam-blackletter-13.png" alt="Not Jam Blackletter 13, specimen" width="816"></a>

Not Jam · CC0-1.0 · 13 px · 120 glyphs<br>
[Not Jam Blackletter 13](fonts/not-jam-blackletter-13/)

### Japanese, Chinese and Korean (44 families)

#### Abacus 11

<a href="https://tristanulrich.github.io/hashfont/app/#font/abacus-11"><img src="specimens/abacus-11.png" alt="Abacus 11, specimen" width="565"></a>

ACh-K · OFL-1.1 · 15 px · 10,194 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters · based on Cubic 11<br>
[Abacus 11](fonts/abacus-11/)

#### Ark Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/ark-pixel-10"><img src="specimens/ark-pixel.png" alt="Ark Pixel, specimen" width="700"></a>

TakWolf · OFL-1.1 · 4 styles, 10 to 16 px · 24,167 glyphs · Japanese kana, Chinese characters, Box drawing, Braille, Greek, Cyrillic<br>
[10 px](fonts/ark-pixel-10/) · [12 px](fonts/ark-pixel-12/) · [10 px Proportional](fonts/ark-pixel-10-proportional/) · [12 px Proportional](fonts/ark-pixel-12-proportional/)

#### Ayu

<a href="https://tristanulrich.github.io/hashfont/app/#font/ayu-18-gothic"><img src="specimens/ayu.png" alt="Ayu, specimen" width="718"></a>

Chisato Yamauchi · Public domain · 3 styles, 18 to 20 px · 7,120 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters<br>
[18 Gothic](fonts/ayu-18-gothic/) · [18 Mincho](fonts/ayu-18-mincho/) · [20 Gothic](fonts/ayu-20-gothic/)

#### Baekmuk Batang

<a href="https://tristanulrich.github.io/hashfont/app/#font/baekmuk-batang-12"><img src="specimens/baekmuk-batang.png" alt="Baekmuk Batang, specimen" width="520"></a>

Kim Jeong-Hwan · Baekmuk license · 3 styles, 14 to 24 px · 8,224 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Korean, Box drawing<br>
[12 px](fonts/baekmuk-batang-12/) · [16 px](fonts/baekmuk-batang-16/) · [24 px](fonts/baekmuk-batang-24/)

#### Baekmuk Dotum

<a href="https://tristanulrich.github.io/hashfont/app/#font/baekmuk-dotum-12"><img src="specimens/baekmuk-dotum.png" alt="Baekmuk Dotum, specimen" width="511"></a>

Kim Jeong-Hwan · Baekmuk license · 3 styles, 13 to 24 px · 8,224 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Korean, Box drawing<br>
[12 px](fonts/baekmuk-dotum-12/) · [16 px](fonts/baekmuk-dotum-16/) · [24 px](fonts/baekmuk-dotum-24/)

#### Baekmuk Gulim

<a href="https://tristanulrich.github.io/hashfont/app/#font/baekmuk-gulim-12"><img src="specimens/baekmuk-gulim.png" alt="Baekmuk Gulim, specimen" width="577"></a>

Kim Jeong-Hwan · Baekmuk license · 3 styles, 12 to 26 px · 8,224 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Korean, Box drawing<br>
[12 px](fonts/baekmuk-gulim-12/) · [16 px](fonts/baekmuk-gulim-16/) · [24 px](fonts/baekmuk-gulim-24/)

#### Baekmuk Headline

<a href="https://tristanulrich.github.io/hashfont/app/#font/baekmuk-headline-16"><img src="specimens/baekmuk-headline.png" alt="Baekmuk Headline, specimen" width="537"></a>

Kim Jeong-Hwan · Baekmuk license · 2 styles, 17 to 25 px · 8,224 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Korean, Box drawing<br>
[16 px](fonts/baekmuk-headline-16/) · [24 px](fonts/baekmuk-headline-24/)

#### BESCII

<a href="https://tristanulrich.github.io/hashfont/app/#font/bescii"><img src="specimens/bescii.png" alt="BESCII, specimen" width="864"></a>

Damian Vila · CC0-1.0 · 8 px · 751 glyphs · Greek, Cyrillic, Hebrew, Japanese kana, Box drawing<br>
[BESCII](fonts/bescii/)

#### ChangBanDianSong 16

<a href="https://tristanulrich.github.io/hashfont/app/#font/changban-song-16"><img src="specimens/changbandiansong-16.png" alt="ChangBanDianSong 16, specimen" width="660"></a>

yzdnn and Keitarou Hiraki · OFL-1.1 · 16 px · 15,046 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[ChangBanDianSong 16](fonts/changban-song-16/)

#### ClearlyU

<a href="https://tristanulrich.github.io/hashfont/app/#font/clearlyu-12-devanagari"><img src="specimens/clearlyu.png" alt="ClearlyU, specimen" width="550"></a>

Mark Leisher, Computing Research Lab, NMSU · MIT · 4 styles, 15 to 29 px · 8,053 glyphs · Georgian, Braille, Greek, Cyrillic, Hebrew, Armenian, Devanagari, Arabic, Thai, Korean<br>
[12 Devanagari](fonts/clearlyu-12-devanagari/) · [12 Alt](fonts/clearlyu-12-alt/) · [12 Arabic](fonts/clearlyu-12-arabic/) · [12](fonts/clearlyu-12/)

#### Cozette

<a href="https://tristanulrich.github.io/hashfont/app/#font/cozette"><img src="specimens/cozette.png" alt="Cozette, specimen" width="739"></a>

the-moonwitch · MIT · 13 px · 4,048 glyphs · Greek, Cyrillic, Japanese kana, Box drawing, Braille<br>
[Cozette](fonts/cozette/)

#### Crestling

<a href="https://tristanulrich.github.io/hashfont/app/#font/crestling"><img src="specimens/crestling.png" alt="Crestling, specimen" width="627"></a>

Mushsooni · OFL-1.1 · 2 styles, 14 px · 11,936 glyphs · Greek, Cyrillic, Japanese kana, Korean · based on Mulmaru<br>
[12](fonts/crestling/) · [12 Mono](fonts/crestling-mono/)

#### Dewbead

<a href="https://tristanulrich.github.io/hashfont/app/#font/dewbead-12"><img src="specimens/dewbead.png" alt="Dewbead, specimen" width="607"></a>

Astro_2539 · OFL-1.1 · 2 styles, 12 to 16 px · 12,966 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing · based on ZLabs RoundPix 12px<br>
[12](fonts/dewbead-12/) · [16](fonts/dewbead-16/)

#### Efont Unicode

<a href="https://tristanulrich.github.io/hashfont/app/#font/efont-unicode-12"><img src="specimens/efont-unicode.png" alt="Efont Unicode, specimen" width="792"></a>

The Electronic Font Open Laboratory (/efont/) · BSD-3-Clause · 3 styles, 12 to 16 px · 24,578 glyphs · Greek, Cyrillic, Hebrew, Japanese kana, Chinese characters, Korean, Box drawing, Braille, Armenian, Georgian, Thai, Devanagari, Arabic<br>
[12 px](fonts/efont-unicode-12/) · [14 px](fonts/efont-unicode-14/) · [16 px](fonts/efont-unicode-16/)

#### Elevenfold

<a href="https://tristanulrich.github.io/hashfont/app/#font/elevenfold"><img src="specimens/elevenfold.png" alt="Elevenfold, specimen" width="718"></a>

Astro_2539 · OFL-1.1 · 12 px · 14,989 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing, Braille · based on ZLabs Pixel 12px<br>
[Elevenfold](fonts/elevenfold/)

#### Fairfax

<a href="https://tristanulrich.github.io/hashfont/app/#font/fairfax-sm-italic"><img src="specimens/fairfax.png" alt="Fairfax, specimen" width="829"></a>

Rebecca Bettencourt (Kreative Software) · OFL-1.1 · 8 styles, 15 to 16 px · 6,351 glyphs · Greek, Cyrillic, Hebrew, Armenian, Thai, Box drawing, Braille, Japanese kana<br>
[SM Italic](fonts/fairfax-sm-italic/) · [Hax](fonts/fairfax-hax/) · [Italic](fonts/fairfax-italic/) · [Regular](fonts/fairfax-regular/) · [Serif](fonts/fairfax-serif/) · [SM](fonts/fairfax-sm/) · [Bold](fonts/fairfax-bold/) · [SM Bold](fonts/fairfax-sm-bold/)

#### Fixed

<a href="https://tristanulrich.github.io/hashfont/app/#font/fixed-4x6"><img src="specimens/fixed.png" alt="Fixed, specimen" width="700"></a>

Markus Kuhn and contributors · Public domain · 25 styles, 6 to 20 px · 27,986 glyphs · Greek, Cyrillic, Hebrew, Box drawing, Braille, Armenian, Japanese kana, Chinese characters, Korean, Georgian, Thai, Arabic<br>
[4x6](fonts/fixed-4x6/) · [5x7](fonts/fixed-5x7/) · [5x8](fonts/fixed-5x8/) · [6x9](fonts/fixed-6x9/) · [6x10](fonts/fixed-6x10/) · [6x12](fonts/fixed-6x12/) · [12x13 Japanese](fonts/fixed-12x13ja/) · [6x13](fonts/fixed-6x13/) · [6x13 Oblique](fonts/fixed-6x13o/) · [7x13](fonts/fixed-7x13/) · [7x13 Oblique](fonts/fixed-7x13o/) · [8x13](fonts/fixed-8x13/) · [8x13 Oblique](fonts/fixed-8x13o/) · [6x13 Bold](fonts/fixed-6x13b/) · [7x13 Bold](fonts/fixed-7x13b/) · [8x13 Bold](fonts/fixed-8x13b/) · [7x14](fonts/fixed-7x14/) · [7x14 Bold](fonts/fixed-7x14b/) · [9x15](fonts/fixed-9x15/) · [9x15 Bold](fonts/fixed-9x15b/) · [18x18 Japanese](fonts/fixed-18x18ja/) · [18x18 Korean](fonts/fixed-18x18ko/) · [9x18](fonts/fixed-9x18/) · [9x18 Bold](fonts/fixed-9x18b/) · [10x20](fonts/fixed-10x20/)

#### Fusion Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/fusion-pixel-8"><img src="specimens/fusion-pixel.png" alt="Fusion Pixel, specimen" width="700"></a>

TakWolf · OFL-1.1 · 6 styles, 8 to 16 px · 36,199 glyphs · Japanese kana, Chinese characters, Korean, Box drawing, Braille, Greek, Cyrillic<br>
[8 px](fonts/fusion-pixel-8/) · [10 px](fonts/fusion-pixel-10/) · [12 px](fonts/fusion-pixel-12/) · [8 px Proportional](fonts/fusion-pixel-8-proportional/) · [10 px Proportional](fonts/fusion-pixel-10-proportional/) · [12 px Proportional](fonts/fusion-pixel-12-proportional/)

#### Galmuri

<a href="https://tristanulrich.github.io/hashfont/app/#font/galmuri-mono-7"><img src="specimens/galmuri.png" alt="Galmuri, specimen" width="537"></a>

Lee Minseo · OFL-1.1 · 9 styles, 9 to 21 px · 20,751 glyphs · Japanese kana, Chinese characters, Korean, Box drawing, Braille, Greek, Cyrillic<br>
[Mono 7](fonts/galmuri-mono-7/) · [7](fonts/galmuri-7/) · [9](fonts/galmuri-9/) · [Mono 9](fonts/galmuri-mono-9/) · [11](fonts/galmuri-11/) · [11 Condensed](fonts/galmuri-11-condensed/) · [Mono 11](fonts/galmuri-mono-11/) · [11 Bold](fonts/galmuri-11-bold/) · [14](fonts/galmuri-14/)

#### GB Fangsong

<a href="https://tristanulrich.github.io/hashfont/app/#font/gb-fangsong-16"><img src="specimens/gb-fangsong.png" alt="GB Fangsong, specimen" width="492"></a>

Institute of Software, Academia Sinica · ISAS license · 16 px · 7,445 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[GB Fangsong 16](fonts/gb-fangsong-16/)

#### GB Song

<a href="https://tristanulrich.github.io/hashfont/app/#font/gb-song-16"><img src="specimens/gb-song.png" alt="GB Song, specimen" width="492"></a>

Institute of Software, Academia Sinica · ISAS license · 2 styles, 16 to 24 px · 7,445 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[16 px](fonts/gb-song-16/) · [24 px](fonts/gb-song-24/)

#### Jelly Pixel 12

<a href="https://tristanulrich.github.io/hashfont/app/#font/jelly-pixel-12"><img src="specimens/jelly-pixel-12.png" alt="Jelly Pixel 12, specimen" width="718"></a>

TakWolf · OFL-1.1 · 12 px · 3,419 glyphs · Greek, Cyrillic, Japanese kana, Box drawing, Braille<br>
[Jelly Pixel 12](fonts/jelly-pixel-12/)

#### k12x8

<a href="https://tristanulrich.github.io/hashfont/app/#font/k12x8"><img src="specimens/k12x8.png" alt="k12x8, specimen" width="829"></a>

Num Kadoma · Kadoma license · 8 px · 3,779 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[k12x8](fonts/k12x8/)

#### k6x8

<a href="https://tristanulrich.github.io/hashfont/app/#font/k6x8-gothic"><img src="specimens/k6x8.png" alt="k6x8, specimen" width="441"></a>

Num Kadoma · Kadoma license · 2 styles, 8 px · 7,094 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[Gothic](fonts/k6x8-gothic/) · [Mincho](fonts/k6x8-mincho/)

#### k8x12

<a href="https://tristanulrich.github.io/hashfont/app/#font/k8x12"><img src="specimens/k8x12.png" alt="k8x12, specimen" width="422"></a>

Num Kadoma · Kadoma license · 3 styles, 12 px · 7,168 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[Regular](fonts/k8x12/) · [L](fonts/k8x12l/) · [S](fonts/k8x12s/)

#### Kappa 20

<a href="https://tristanulrich.github.io/hashfont/app/#font/kappa-20"><img src="specimens/kappa-20.png" alt="Kappa 20, specimen" width="607"></a>

KANOU Hiroki · Public domain · 2 styles, 20 px · 7,036 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters<br>
[Mincho](fonts/kappa-20/) · [Mincho Bold](fonts/kappa-20-bold/)

#### Kiosk

<a href="https://tristanulrich.github.io/hashfont/app/#font/kiosk-7x7"><img src="specimens/kiosk.png" alt="Kiosk, specimen" width="608"></a>

scott0107000 · OFL-1.1 · 3 styles, 14 to 16 px · 14,856 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing · based on Boutique Bitmap 7x7<br>
[7x7](fonts/kiosk-7x7/) · [9x9](fonts/kiosk-9x9/) · [9x9 Bold](fonts/kiosk-9x9-bold/)

#### M+ Bitmap

<a href="https://tristanulrich.github.io/hashfont/app/#font/mplus-bitmap-cube-6"><img src="specimens/m-bitmap.png" alt="M+ Bitmap, specimen" width="607"></a>

Coji Morishita (M+ FONTS PROJECT) · M+ License · 11 styles, 10 to 14 px · 7,056 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters<br>
[Cube 6](fonts/mplus-bitmap-cube-6/) · [Sans 10](fonts/mplus-bitmap-sans-10/) · [System 10](fonts/mplus-bitmap-system-10/) · [Sans 10 Bold](fonts/mplus-bitmap-sans-10-bold/) · [System 10 Bold](fonts/mplus-bitmap-system-10-bold/) · [10](fonts/mplus-bitmap-10/) · [12](fonts/mplus-bitmap-12/) · [10 Bold](fonts/mplus-bitmap-10-bold/) · [12 Bold](fonts/mplus-bitmap-12-bold/) · [Sans 12](fonts/mplus-bitmap-sans-12/) · [Sans 12 Bold](fonts/mplus-bitmap-sans-12-bold/)

#### MaruMinya

<a href="https://tristanulrich.github.io/hashfont/app/#font/maruminya-12"><img src="specimens/maruminya.png" alt="MaruMinya, specimen" width="607"></a>

hicc · OFL-1.1 · 12 px · 7,437 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters<br>
[MaruMinya 12](fonts/maruminya-12/)

#### Marumoji

<a href="https://tristanulrich.github.io/hashfont/app/#font/marumoji-14"><img src="specimens/marumoji.png" alt="Marumoji, specimen" width="700"></a>

K. Odajima and K. Shirakami · HPND · 14 px · 7,036 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters<br>
[Marumoji 14](fonts/marumoji-14/)

#### Misaki

<a href="https://tristanulrich.github.io/hashfont/app/#font/misaki-gothic"><img src="specimens/misaki.png" alt="Misaki, specimen" width="644"></a>

Num Kadoma · LicenseRef-Misaki · 3 styles, 8 px · 7,169 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[Gothic](fonts/misaki-gothic/) · [Gothic 2nd](fonts/misaki-gothic-2nd/) · [Mincho](fonts/misaki-mincho/)

#### Moeum

<a href="https://tristanulrich.github.io/hashfont/app/#font/moeum"><img src="specimens/moeum.png" alt="Moeum, specimen" width="792"></a>

Eunbin Jeong (Dalgona) · OFL-1.1 · 2 styles, 16 px · 12,480 glyphs · Korean, Box drawing, Braille · based on Neo Dunggeunmo<br>
[Regular](fonts/moeum/) · [Code](fonts/moeum-code/)

#### Moja

<a href="https://tristanulrich.github.io/hashfont/app/#font/moja"><img src="specimens/moja.png" alt="Moja, specimen" width="792"></a>

Eunbin Jeong · OFL-1.1 · 2 styles, 16 px · 12,480 glyphs · Korean, Box drawing, Braille · based on NeoDunggeunmo<br>
[Regular](fonts/moja/) · [Code](fonts/moja-code/)

#### NegaClip

<a href="https://tristanulrich.github.io/hashfont/app/#font/negaclip"><img src="specimens/negaclip.png" alt="NegaClip, specimen" width="609"></a>

hicc · OFL-1.1 · 8 px · 434 glyphs · Japanese kana<br>
[NegaClip](fonts/negaclip/)

#### NegaTape

<a href="https://tristanulrich.github.io/hashfont/app/#font/negatape"><img src="specimens/negatape.png" alt="NegaTape, specimen" width="609"></a>

hicc · OFL-1.1 · 8 px · 434 glyphs · Japanese kana<br>
[NegaTape](fonts/negatape/)

#### Plain Pixel

<a href="https://tristanulrich.github.io/hashfont/app/#font/plain-pixel"><img src="specimens/plain-pixel.png" alt="Plain Pixel, specimen" width="496"></a>

Douglas Vautour · CC-BY-4.0 · 28 px · 20,439 glyphs · Greek, Cyrillic, Hebrew, Armenian, Devanagari, Georgian, Arabic, Thai, Japanese kana, Chinese characters, Korean<br>
[Plain Pixel](fonts/plain-pixel/)

#### Seven Fifteen

<a href="https://tristanulrich.github.io/hashfont/app/#font/seven-fifteen"><img src="specimens/seven-fifteen.png" alt="Seven Fifteen, specimen" width="496"></a>

Douglas Vautour · CC-BY-4.0 · 29 px · 25,482 glyphs · Greek, Cyrillic, Hebrew, Armenian, Devanagari, Georgian, Arabic, Thai, Japanese kana, Chinese characters, Korean, Box drawing, Braille<br>
[Seven Fifteen](fonts/seven-fifteen/)

#### Sevenmote

<a href="https://tristanulrich.github.io/hashfont/app/#font/sevenmote"><img src="specimens/sevenmote.png" alt="Sevenmote, specimen" width="664"></a>

Warren2060 · OFL-1.1 · 8 px · 13,495 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing · based on ChillBitmap 7px<br>
[Sevenmote](fonts/sevenmote/)

#### Shinonome

<a href="https://tristanulrich.github.io/hashfont/app/#font/shinonome-12"><img src="specimens/shinonome.png" alt="Shinonome, specimen" width="700"></a>

The Electronic Font Open Laboratory (/efont/) · Public domain · 9 styles, 12 to 16 px · 7,119 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters<br>
[12](fonts/shinonome-12/) · [Maru 12](fonts/shinonome-maru-12/) · [Mincho 12](fonts/shinonome-mincho-12/) · [12 Bold](fonts/shinonome-12-bold/) · [14](fonts/shinonome-14/) · [Mincho 14](fonts/shinonome-mincho-14/) · [14 Bold](fonts/shinonome-14-bold/) · [16](fonts/shinonome-16/) · [16 Bold](fonts/shinonome-16-bold/)

#### Sony Fixed

<a href="https://tristanulrich.github.io/hashfont/app/#font/sony-fixed-8x16"><img src="specimens/sony-fixed.png" alt="Sony Fixed, specimen" width="644"></a>

Sony Corporation · HPND · 4 styles, 16 to 24 px · 189 glyphs<br>
[8x16](fonts/sony-fixed-8x16/) · [8x16 Kana](fonts/sony-fixed-8x16-kana/) · [12x24](fonts/sony-fixed-12x24/) · [12x24 Kana](fonts/sony-fixed-12x24-kana/)

#### Tessera 11

<a href="https://tristanulrich.github.io/hashfont/app/#font/tessera-11"><img src="specimens/tessera-11.png" alt="Tessera 11, specimen" width="565"></a>

ACh-K · OFL-1.1 · 15 px · 10,194 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters · based on Cubic 11<br>
[Tessera 11](fonts/tessera-11/)

#### Unifont

<a href="https://tristanulrich.github.io/hashfont/app/#font/unifont"><img src="specimens/unifont.png" alt="Unifont, specimen" width="792"></a>

Roman Czyborra, Paul Hardy and contributors · OFL-1.1 · 2 styles, 16 px · 55,530 glyphs · Greek, Cyrillic, Hebrew, Armenian, Devanagari, Georgian, Arabic, Thai, Japanese kana, Chinese characters, Korean, Box drawing, Braille<br>
[Regular](fonts/unifont/) · [JP](fonts/unifont-jp/)

#### x8y12pxDenkiChip

<a href="https://tristanulrich.github.io/hashfont/app/#font/x8y12pxdenkichip"><img src="specimens/x8y12pxdenkichip.png" alt="x8y12pxDenkiChip, specimen" width="597"></a>

hicchicc · OFL-1.1 · 12 px · 3,453 glyphs · Japanese kana, Chinese characters<br>
[x8y12pxDenkiChip](fonts/x8y12pxdenkichip/)

#### XiuZhenXiangSuTi

<a href="https://tristanulrich.github.io/hashfont/app/#font/xiuzhen-pixel"><img src="specimens/xiuzhenxiangsuti.png" alt="XiuZhenXiangSuTi, specimen" width="441"></a>

yzdnn and Num Kadoma · OFL-1.1 · 8 px · 12,981 glyphs · Greek, Cyrillic, Japanese kana, Chinese characters, Box drawing<br>
[XiuZhenXiangSuTi](fonts/xiuzhen-pixel/)

### Many writing systems (4 families)

#### Leggie

<a href="https://tristanulrich.github.io/hashfont/app/#font/leggie-12"><img src="specimens/leggie.png" alt="Leggie, specimen" width="829"></a>

Wiktor Kerr · CC-BY-4.0 · 12 styles, 12 to 24 px · 1,705 glyphs · Greek, Cyrillic, Hebrew, Armenian, Georgian, Braille<br>
[12](fonts/leggie-12/) · [12 Italic](fonts/leggie-12i/) · [12 Bold](fonts/leggie-12b/) · [12 Bold Italic](fonts/leggie-12bi/) · [18](fonts/leggie-18/) · [18 Italic](fonts/leggie-18i/) · [18 Bold](fonts/leggie-18b/) · [18 Bold Italic](fonts/leggie-18bi/) · [24](fonts/leggie-24/) · [24 Italic](fonts/leggie-24i/) · [24 Bold](fonts/leggie-24b/) · [24 Bold Italic](fonts/leggie-24bi/)

#### Sergamon

<a href="https://tristanulrich.github.io/hashfont/app/#font/sergamon"><img src="specimens/sergamon.png" alt="Sergamon, specimen" width="792"></a>

Sergamon Contributors · OFL-1.1 · 16 px · 3,800 glyphs · Greek, Cyrillic, Hebrew, Armenian, Devanagari, Georgian, Arabic, Thai, Box drawing, Braille<br>
[Sergamon](fonts/sergamon/)

#### Unscii

<a href="https://tristanulrich.github.io/hashfont/app/#font/unscii-8"><img src="specimens/unscii.png" alt="Unscii, specimen" width="644"></a>

viznut · CC0-1.0 · 7 styles, 8 to 16 px · 2,137 glyphs · Greek, Cyrillic, Hebrew, Box drawing, Braille<br>
[8](fonts/unscii-8/) · [8 Alt](fonts/unscii-8-alt/) · [8 Fantasy](fonts/unscii-8-fantasy/) · [8 MCR](fonts/unscii-8-mcr/) · [8 Thin](fonts/unscii-8-thin/) · [16](fonts/unscii-16/) · [8 Tall](fonts/unscii-8-tall/)

#### UW ttyp0

<a href="https://tristanulrich.github.io/hashfont/app/#font/uw-ttyp0-12"><img src="specimens/uw-ttyp0.png" alt="UW ttyp0, specimen" width="700"></a>

Uwe Waldmann · TTYP0 · 12 styles, 12 to 22 px · 3,278 glyphs · Greek, Cyrillic, Hebrew, Armenian, Georgian, Thai, Box drawing, Braille<br>
[12](fonts/uw-ttyp0-12/) · [12 Bold](fonts/uw-ttyp0-12-bold/) · [14](fonts/uw-ttyp0-14/) · [14 Bold](fonts/uw-ttyp0-14-bold/) · [16](fonts/uw-ttyp0-16/) · [16 Italic](fonts/uw-ttyp0-16-italic/) · [16 Bold](fonts/uw-ttyp0-16-bold/) · [18](fonts/uw-ttyp0-18/) · [18 Italic](fonts/uw-ttyp0-18-italic/) · [18 Bold](fonts/uw-ttyp0-18-bold/) · [22](fonts/uw-ttyp0-22/) · [22 Bold](fonts/uw-ttyp0-22-bold/)

### Old IBM and compatible PCs (103 families)

The square-pixel fonts of VileR's [Ultimate Oldschool PC Font Pack](https://int10h.org/oldschool-pc-fonts/), one family per machine or video card.

<details><summary>Show the 103 families</summary>

#### Px437 Acer

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-acer-vga-8x8"><img src="specimens/px437-acer.png" alt="Px437 Acer, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 px · 254 glyphs<br>
[VGA 8x8](fonts/px437-acer-vga-8x8/) · [VGA 9x8](fonts/px437-acer-vga-9x8/)

#### Px437 Acer710

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-acer710-cga"><img src="specimens/px437-acer710.png" alt="Px437 Acer710, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 14 px · 254 glyphs<br>
[CGA](fonts/px437-acer710-cga/) · [Mono](fonts/px437-acer710-mono/)

#### Px437 ACM

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-acm-vga-8x8"><img src="specimens/px437-acm.png" alt="Px437 ACM, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 6 styles, 8 to 16 px · 254 glyphs<br>
[VGA 8x8](fonts/px437-acm-vga-8x8/) · [VGA 9x8](fonts/px437-acm-vga-9x8/) · [VGA 8x14](fonts/px437-acm-vga-8x14/) · [VGA 9x14](fonts/px437-acm-vga-9x14/) · [VGA 8x16](fonts/px437-acm-vga-8x16/) · [VGA 9x16](fonts/px437-acm-vga-9x16/)

#### Px437 AMI

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ami-ega-8x8"><img src="specimens/px437-ami.png" alt="Px437 AMI, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 to 14 px · 254 glyphs<br>
[EGA 8x8](fonts/px437-ami-ega-8x8/) · [EGA 8x14](fonts/px437-ami-ega-8x14/) · [EGA 9x14](fonts/px437-ami-ega-9x14/)

#### Px437 Apricot

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-apricot-200l"><img src="specimens/px437-apricot.png" alt="Px437 Apricot, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 to 16 px · 254 glyphs<br>
[200L](fonts/px437-apricot-200l/) · [256L](fonts/px437-apricot-256l/) · [Mono](fonts/px437-apricot-mono/)

#### Px437 ApricotPortable

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-apricotportable"><img src="specimens/px437-apricotportable.png" alt="Px437 ApricotPortable, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 ApricotPortable](fonts/px437-apricotportable/)

#### Px437 ApricotXenC

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-apricotxenc"><img src="specimens/px437-apricotxenc.png" alt="Px437 ApricotXenC, specimen" width="800"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 14 px · 254 glyphs<br>
[Px437 ApricotXenC](fonts/px437-apricotxenc/)

#### Px437 ATI

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ati-8x8"><img src="specimens/px437-ati.png" alt="Px437 ATI, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 6 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-ati-8x8/) · [9x8](fonts/px437-ati-9x8/) · [8x14](fonts/px437-ati-8x14/) · [9x14](fonts/px437-ati-9x14/) · [8x16](fonts/px437-ati-8x16/) · [9x16](fonts/px437-ati-9x16/)

#### Px437 ATI SmallW

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ati-smallw-6x8"><img src="specimens/px437-ati-smallw.png" alt="Px437 ATI SmallW, specimen" width="829"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 ATI SmallW 6x8](fonts/px437-ati-smallw-6x8/)

#### Px437 ATT PC6300

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-att-pc6300"><img src="specimens/px437-att-pc6300.png" alt="Px437 ATT PC6300, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 ATT PC6300](fonts/px437-att-pc6300/)

#### Px437 CL EagleII

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-cl-eagleii-8x16"><img src="specimens/px437-cl-eagleii.png" alt="Px437 CL EagleII, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 16 px · 254 glyphs<br>
[8x16](fonts/px437-cl-eagleii-8x16/) · [9x16](fonts/px437-cl-eagleii-9x16/)

#### Px437 CL EagleIII

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-cl-eagleiii-8x16"><img src="specimens/px437-cl-eagleiii.png" alt="Px437 CL EagleIII, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 16 px · 254 glyphs<br>
[8x16](fonts/px437-cl-eagleiii-8x16/) · [9x16](fonts/px437-cl-eagleiii-9x16/)

#### Px437 CL Stingray

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-cl-stingray-8x16"><img src="specimens/px437-cl-stingray.png" alt="Px437 CL Stingray, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 16 to 19 px · 254 glyphs<br>
[8x16](fonts/px437-cl-stingray-8x16/) · [8x16 bold](fonts/px437-cl-stingray-8x16-bold/) · [8x19](fonts/px437-cl-stingray-8x19/) · [8x19 bold](fonts/px437-cl-stingray-8x19-bold/)

#### Px437 Compaq Port3

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-compaq-port3"><img src="specimens/px437-compaq-port3.png" alt="Px437 Compaq Port3, specimen" width="700"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 Compaq Port3](fonts/px437-compaq-port3/)

#### Px437 CompaqThin

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-compaqthin-8x8"><img src="specimens/px437-compaqthin.png" alt="Px437 CompaqThin, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-compaqthin-8x8/) · [8x14](fonts/px437-compaqthin-8x14/) · [8x16](fonts/px437-compaqthin-8x16/)

#### Px437 Compis

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-compis"><img src="specimens/px437-compis.png" alt="Px437 Compis, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 Compis](fonts/px437-compis/)

#### Px437 Copam

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-copam-bios"><img src="specimens/px437-copam.png" alt="Px437 Copam, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Copam BIOS](fonts/px437-copam-bios/)

#### Px437 DG One

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-dg-one"><img src="specimens/px437-dg-one.png" alt="Px437 DG One, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 px · 254 glyphs<br>
[Regular](fonts/px437-dg-one/) · [bold](fonts/px437-dg-one-bold/)

#### Px437 DOS-V re ANK

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-dos-v-re-ank16"><img src="specimens/px437-dos-v-re-ank.png" alt="Px437 DOS-V re ANK, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 16 to 30 px · 254 glyphs<br>
[16](fonts/px437-dos-v-re-ank16/) · [19](fonts/px437-dos-v-re-ank19/) · [24](fonts/px437-dos-v-re-ank24/) · [30](fonts/px437-dos-v-re-ank30/)

#### Px437 DOS-V re JPN

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-dos-v-re-jpn12"><img src="specimens/px437-dos-v-re-jpn.png" alt="Px437 DOS-V re JPN, specimen" width="607"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 5 styles, 12 to 30 px · 254 glyphs<br>
[12](fonts/px437-dos-v-re-jpn12/) · [16](fonts/px437-dos-v-re-jpn16/) · [19](fonts/px437-dos-v-re-jpn19/) · [24](fonts/px437-dos-v-re-jpn24/) · [30](fonts/px437-dos-v-re-jpn30/)

#### Px437 DOS-V re PRC

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-dos-v-re-prc16"><img src="specimens/px437-dos-v-re-prc.png" alt="Px437 DOS-V re PRC, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 16 to 19 px · 254 glyphs<br>
[16](fonts/px437-dos-v-re-prc16/) · [19](fonts/px437-dos-v-re-prc19/)

#### Px437 DOS-V TWN

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-dos-v-twn16"><img src="specimens/px437-dos-v-twn.png" alt="Px437 DOS-V TWN, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 16 to 19 px · 254 glyphs<br>
[16](fonts/px437-dos-v-twn16/) · [19](fonts/px437-dos-v-twn19/)

#### Px437 DTK

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-dtk-bios"><img src="specimens/px437-dtk.png" alt="Px437 DTK, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 DTK BIOS](fonts/px437-dtk-bios/)

#### Px437 EagleSpCGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-eaglespcga-alt1"><img src="specimens/px437-eaglespcga.png" alt="Px437 EagleSpCGA, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 px · 254 glyphs<br>
[Alt1](fonts/px437-eaglespcga-alt1/) · [Alt2](fonts/px437-eaglespcga-alt2/) · [Alt3](fonts/px437-eaglespcga-alt3/)

#### Px437 EpsonMGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-epsonmga"><img src="specimens/px437-epsonmga.png" alt="Px437 EpsonMGA, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 to 14 px · 254 glyphs<br>
[Regular](fonts/px437-epsonmga/) · [Alt](fonts/px437-epsonmga-alt/) · [Mono](fonts/px437-epsonmga-mono/)

#### Px437 EuroPC

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-europc-cga"><img src="specimens/px437-europc.png" alt="Px437 EuroPC, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 14 px · 254 glyphs<br>
[CGA](fonts/px437-europc-cga/) · [Mono](fonts/px437-europc-mono/)

#### Px437 EverexME

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-everexme-5x8"><img src="specimens/px437-everexme.png" alt="Px437 EverexME, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 to 16 px · 254 glyphs<br>
[5x8](fonts/px437-everexme-5x8/) · [7x8](fonts/px437-everexme-7x8/) · [8x16](fonts/px437-everexme-8x16/)

#### Px437 FMTowns re

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-fmtowns-re-8x8"><img src="specimens/px437-fmtowns-re.png" alt="Px437 FMTowns re, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-fmtowns-re-8x8/) · [8x16](fonts/px437-fmtowns-re-8x16/)

#### Px437 IBM 3270pc

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-3270pc"><img src="specimens/px437-ibm-3270pc.png" alt="Px437 IBM 3270pc, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 14 px · 254 glyphs<br>
[Px437 IBM 3270pc](fonts/px437-ibm-3270pc/)

#### Px437 IBM Conv

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-conv"><img src="specimens/px437-ibm-conv.png" alt="Px437 IBM Conv, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 IBM Conv](fonts/px437-ibm-conv/)

#### Px437 IBM DOS ISO8

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-dos-iso8"><img src="specimens/px437-ibm-dos-iso8.png" alt="Px437 IBM DOS ISO8, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 IBM DOS ISO8](fonts/px437-ibm-dos-iso8/)

#### Px437 IBM DOS ISO9

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-dos-iso9"><img src="specimens/px437-ibm-dos-iso9.png" alt="Px437 IBM DOS ISO9, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 IBM DOS ISO9](fonts/px437-ibm-dos-iso9/)

#### Px437 IBM Model30r0

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-model30r0"><img src="specimens/px437-ibm-model30r0.png" alt="Px437 IBM Model30r0, specimen" width="812"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 IBM Model30r0](fonts/px437-ibm-model30r0/)

#### Px437 IBM Model3x

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-model3x-alt1"><img src="specimens/px437-ibm-model3x.png" alt="Px437 IBM Model3x, specimen" width="800"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 16 px · 254 glyphs<br>
[Alt1](fonts/px437-ibm-model3x-alt1/) · [Alt2](fonts/px437-ibm-model3x-alt2/) · [Alt3](fonts/px437-ibm-model3x-alt3/) · [Alt4](fonts/px437-ibm-model3x-alt4/)

#### Px437 IBM PGC

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-pgc"><img src="specimens/px437-ibm-pgc.png" alt="Px437 IBM PGC, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 IBM PGC](fonts/px437-ibm-pgc/)

#### Px437 IBM PS-55 re

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-ps-55-re"><img src="specimens/px437-ibm-ps-55-re.png" alt="Px437 IBM PS-55 re, specimen" width="637"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 29 px · 254 glyphs<br>
[Px437 IBM PS-55 re](fonts/px437-ibm-ps-55-re/)

#### Px437 IBM XGA-AI

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ibm-xga-ai-7x15"><img src="specimens/px437-ibm-xga-ai.png" alt="Px437 IBM XGA-AI, specimen" width="700"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 15 to 23 px · 254 glyphs<br>
[7x15](fonts/px437-ibm-xga-ai-7x15/) · [12x23](fonts/px437-ibm-xga-ai-12x23/)

#### Px437 IGS

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-igs-vga-8x16"><img src="specimens/px437-igs.png" alt="Px437 IGS, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 16 px · 254 glyphs<br>
[VGA 8x16](fonts/px437-igs-vga-8x16/) · [VGA 9x16](fonts/px437-igs-vga-9x16/)

#### Px437 ITT Xtra

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-itt-xtra"><img src="specimens/px437-itt-xtra.png" alt="Px437 ITT Xtra, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 ITT Xtra](fonts/px437-itt-xtra/)

#### Px437 Kaypro2K

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-kaypro2k-g"><img src="specimens/px437-kaypro2k.png" alt="Px437 Kaypro2K, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Kaypro2K G](fonts/px437-kaypro2k-g/)

#### Px437 LE Model D

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-le-model-d-cga"><img src="specimens/px437-le-model-d.png" alt="Px437 LE Model D, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 14 px · 254 glyphs<br>
[CGA](fonts/px437-le-model-d-cga/) · [Mono](fonts/px437-le-model-d-mono/)

#### Px437 Master

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-master-512"><img src="specimens/px437-master.png" alt="Px437 Master, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 px · 254 glyphs<br>
[512](fonts/px437-master-512/) · [512 bold](fonts/px437-master-512-bold/)

#### Px437 Master 512-M7

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-master-512-m7"><img src="specimens/px437-master-512-m7.png" alt="Px437 Master 512-M7, specimen" width="584"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 20 px · 254 glyphs<br>
[Regular](fonts/px437-master-512-m7/) · [bold](fonts/px437-master-512-m7-bold/)

#### Px437 MBytePC230

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-mbytepc230-cga"><img src="specimens/px437-mbytepc230.png" alt="Px437 MBytePC230, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 8 to 17 px · 254 glyphs<br>
[CGA](fonts/px437-mbytepc230-cga/) · [EGA](fonts/px437-mbytepc230-ega/) · [Mono](fonts/px437-mbytepc230-mono/) · [8x16](fonts/px437-mbytepc230-8x16/)

#### Px437 Mindset

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-mindset"><img src="specimens/px437-mindset.png" alt="Px437 Mindset, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Mindset](fonts/px437-mindset/)

#### Px437 NEC APC3

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-nec-apc3-8x8"><img src="specimens/px437-nec-apc3.png" alt="Px437 NEC APC3, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-nec-apc3-8x8/) · [8x16](fonts/px437-nec-apc3-8x16/)

#### Px437 NEC MultiSpeed

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-nec-multispeed"><img src="specimens/px437-nec-multispeed.png" alt="Px437 NEC MultiSpeed, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 px · 254 glyphs<br>
[Regular](fonts/px437-nec-multispeed/) · [bold](fonts/px437-nec-multispeed-bold/)

#### Px437 Nix8810

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-nix8810-m35"><img src="specimens/px437-nix8810.png" alt="Px437 Nix8810, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 3 styles, 8 to 17 px · 254 glyphs<br>
[M35](fonts/px437-nix8810-m35/) · [M15](fonts/px437-nix8810-m15/) · [M16](fonts/px437-nix8810-m16/)

#### Px437 Olivetti

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-olivetti-m15"><img src="specimens/px437-olivetti.png" alt="Px437 Olivetti, specimen" width="788"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Olivetti M15](fonts/px437-olivetti-m15/)

#### Px437 OlivettiThin

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-olivettithin-8x14"><img src="specimens/px437-olivettithin.png" alt="Px437 OlivettiThin, specimen" width="844"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 14 to 17 px · 254 glyphs<br>
[8x14](fonts/px437-olivettithin-8x14/) · [9x14](fonts/px437-olivettithin-9x14/) · [9x16](fonts/px437-olivettithin-9x16/) · [8x16](fonts/px437-olivettithin-8x16/)

#### Px437 Paradise132

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-paradise132-7x9"><img src="specimens/px437-paradise132.png" alt="Px437 Paradise132, specimen" width="707"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 9 to 16 px · 254 glyphs<br>
[7x9](fonts/px437-paradise132-7x9/) · [7x16](fonts/px437-paradise132-7x16/)

#### Px437 Philips YES

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-philips-yes-g"><img src="specimens/px437-philips-yes.png" alt="Px437 Philips YES, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 10 px · 254 glyphs<br>
[G](fonts/px437-philips-yes-g/) · [T](fonts/px437-philips-yes-t/)

#### Px437 Phoenix

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-phoenix-bios"><img src="specimens/px437-phoenix.png" alt="Px437 Phoenix, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Phoenix BIOS](fonts/px437-phoenix-bios/)

#### Px437 PhoenixEGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-phoenixega-8x8"><img src="specimens/px437-phoenixega.png" alt="Px437 PhoenixEGA, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-phoenixega-8x8/) · [8x14](fonts/px437-phoenixega-8x14/) · [9x14](fonts/px437-phoenixega-9x14/) · [8x16](fonts/px437-phoenixega-8x16/)

#### Px437 PhoenixVGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-phoenixvga-8x8"><img src="specimens/px437-phoenixvga.png" alt="Px437 PhoenixVGA, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 6 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-phoenixvga-8x8/) · [9x8](fonts/px437-phoenixvga-9x8/) · [8x14](fonts/px437-phoenixvga-8x14/) · [9x14](fonts/px437-phoenixvga-9x14/) · [8x16](fonts/px437-phoenixvga-8x16/) · [9x16](fonts/px437-phoenixvga-9x16/)

#### Px437 Portfolio

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-portfolio-6x8"><img src="specimens/px437-portfolio.png" alt="Px437 Portfolio, specimen" width="829"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Portfolio 6x8](fonts/px437-portfolio-6x8/)

#### Px437 RM Nimbus

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-rm-nimbus"><img src="specimens/px437-rm-nimbus.png" alt="Px437 RM Nimbus, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 10 px · 254 glyphs<br>
[Px437 RM Nimbus](fonts/px437-rm-nimbus/)

#### Px437 Robotron A7100

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-robotron-a7100"><img src="specimens/px437-robotron-a7100.png" alt="Px437 Robotron A7100, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 17 px · 254 glyphs<br>
[Px437 Robotron A7100](fonts/px437-robotron-a7100/)

#### Px437 SanyoMBC16

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-sanyombc16"><img src="specimens/px437-sanyombc16.png" alt="Px437 SanyoMBC16, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 SanyoMBC16](fonts/px437-sanyombc16/)

#### Px437 SanyoMBC55x

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-sanyombc55x"><img src="specimens/px437-sanyombc55x.png" alt="Px437 SanyoMBC55x, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 SanyoMBC55x](fonts/px437-sanyombc55x/)

#### Px437 SanyoMBC775

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-sanyombc775"><img src="specimens/px437-sanyombc775.png" alt="Px437 SanyoMBC775, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 SanyoMBC775](fonts/px437-sanyombc775/)

#### Px437 SeequaCm

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-seequacm"><img src="specimens/px437-seequacm.png" alt="Px437 SeequaCm, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 SeequaCm](fonts/px437-seequacm/)

#### Px437 Sharp PC3K

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-sharp-pc3k"><img src="specimens/px437-sharp-pc3k.png" alt="Px437 Sharp PC3K, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 px · 254 glyphs<br>
[Regular](fonts/px437-sharp-pc3k/) · [Alt](fonts/px437-sharp-pc3k-alt/)

#### Px437 Siemens PC-D

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-siemens-pc-d"><img src="specimens/px437-siemens-pc-d.png" alt="Px437 Siemens PC-D, specimen" width="844"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 14 px · 254 glyphs<br>
[Px437 Siemens PC-D](fonts/px437-siemens-pc-d/)

#### Px437 Sigma RM

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-sigma-rm-8x8"><img src="specimens/px437-sigma-rm.png" alt="Px437 Sigma RM, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 6 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-sigma-rm-8x8/) · [9x8](fonts/px437-sigma-rm-9x8/) · [8x14](fonts/px437-sigma-rm-8x14/) · [9x14](fonts/px437-sigma-rm-9x14/) · [8x16](fonts/px437-sigma-rm-8x16/) · [9x16](fonts/px437-sigma-rm-9x16/)

#### Px437 SperryPC

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-sperrypc-cga"><img src="specimens/px437-sperrypc.png" alt="Px437 SperryPC, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 16 px · 254 glyphs<br>
[CGA](fonts/px437-sperrypc-cga/) · [8x16](fonts/px437-sperrypc-8x16/)

#### Px437 STB AutoEGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-stb-autoega-8x14"><img src="specimens/px437-stb-autoega.png" alt="Px437 STB AutoEGA, specimen" width="800"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 14 px · 254 glyphs<br>
[8x14](fonts/px437-stb-autoega-8x14/) · [9x14](fonts/px437-stb-autoega-9x14/)

#### Px437 Tandy1K-I

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-tandy1k-i-200l"><img src="specimens/px437-tandy1k-i.png" alt="Px437 Tandy1K-I, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 9 px · 254 glyphs<br>
[200L](fonts/px437-tandy1k-i-200l/) · [225L](fonts/px437-tandy1k-i-225l/)

#### Px437 Tandy1K-II

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-tandy1k-ii-mono"><img src="specimens/px437-tandy1k-ii.png" alt="Px437 Tandy1K-II, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 14 px · 254 glyphs<br>
[Px437 Tandy1K-II Mono](fonts/px437-tandy1k-ii-mono/)

#### Px437 Tandy2K

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-tandy2k"><img src="specimens/px437-tandy2k.png" alt="Px437 Tandy2K, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 16 px · 254 glyphs<br>
[Regular](fonts/px437-tandy2k/) · [G](fonts/px437-tandy2k-g/)

#### Px437 Tandy2K G-TV

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-tandy2k-g-tv"><img src="specimens/px437-tandy2k-g-tv.png" alt="Px437 Tandy2K G-TV, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 Tandy2K G-TV](fonts/px437-tandy2k-g-tv/)

#### Px437 TelePC

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-telepc"><img src="specimens/px437-telepc.png" alt="Px437 TelePC, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 9 px · 254 glyphs<br>
[Px437 TelePC](fonts/px437-telepc/)

#### Px437 Ti Pro

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-ti-pro"><img src="specimens/px437-ti-pro.png" alt="Px437 Ti Pro, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 12 px · 254 glyphs<br>
[Px437 Ti Pro](fonts/px437-ti-pro/)

#### Px437 ToshibaT300

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-toshibat300-8x8"><img src="specimens/px437-toshibat300.png" alt="Px437 ToshibaT300, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-toshibat300-8x8/) · [8x16](fonts/px437-toshibat300-8x16/)

#### Px437 ToshibaTxL1

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-toshibatxl1-8x8"><img src="specimens/px437-toshibatxl1.png" alt="Px437 ToshibaTxL1, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 ToshibaTxL1 8x8](fonts/px437-toshibatxl1-8x8/)

#### Px437 ToshibaTxL2

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-toshibatxl2-8x8"><img src="specimens/px437-toshibatxl2.png" alt="Px437 ToshibaTxL2, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 ToshibaTxL2 8x8](fonts/px437-toshibatxl2-8x8/)

#### Px437 Trident

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-trident-8x8"><img src="specimens/px437-trident.png" alt="Px437 Trident, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 7 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-trident-8x8/) · [9x8](fonts/px437-trident-9x8/) · [8x11](fonts/px437-trident-8x11/) · [8x14](fonts/px437-trident-8x14/) · [9x14](fonts/px437-trident-9x14/) · [8x16](fonts/px437-trident-8x16/) · [9x16](fonts/px437-trident-9x16/)

#### Px437 TridentEarly

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-tridentearly-8x8"><img src="specimens/px437-tridentearly.png" alt="Px437 TridentEarly, specimen" width="844"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 7 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-tridentearly-8x8/) · [9x8](fonts/px437-tridentearly-9x8/) · [8x11](fonts/px437-tridentearly-8x11/) · [8x14](fonts/px437-tridentearly-8x14/) · [9x14](fonts/px437-tridentearly-9x14/) · [8x16](fonts/px437-tridentearly-8x16/) · [9x16](fonts/px437-tridentearly-9x16/)

#### Px437 TsengEVA

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-tsengeva-132-6x8"><img src="specimens/px437-tsengeva.png" alt="Px437 TsengEVA, specimen" width="607"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 14 px · 254 glyphs<br>
[132 6x8](fonts/px437-tsengeva-132-6x8/) · [132 6x14](fonts/px437-tsengeva-132-6x14/)

#### Px437 Verite

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-verite-8x8"><img src="specimens/px437-verite.png" alt="Px437 Verite, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 6 styles, 8 to 16 px · 254 glyphs<br>
[8x8](fonts/px437-verite-8x8/) · [9x8](fonts/px437-verite-9x8/) · [8x14](fonts/px437-verite-8x14/) · [9x14](fonts/px437-verite-9x14/) · [8x16](fonts/px437-verite-8x16/) · [9x16](fonts/px437-verite-9x16/)

#### Px437 VTech

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-vtech-bios"><img src="specimens/px437-vtech.png" alt="Px437 VTech, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 254 glyphs<br>
[Px437 VTech BIOS](fonts/px437-vtech-bios/)

#### Px437 Wang Pro

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-wang-pro-mono"><img src="specimens/px437-wang-pro.png" alt="Px437 Wang Pro, specimen" width="607"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 24 px · 254 glyphs<br>
[Px437 Wang Pro Mono](fonts/px437-wang-pro-mono/)

#### Px437 Wang Pro Color

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-wang-pro-color"><img src="specimens/px437-wang-pro-color.png" alt="Px437 Wang Pro Color, specimen" width="864"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 9 px · 254 glyphs<br>
[Px437 Wang Pro Color](fonts/px437-wang-pro-color/)

#### Px437 Wyse700a

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-wyse700a"><img src="specimens/px437-wyse700a.png" alt="Px437 Wyse700a, specimen" width="788"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 Wyse700a](fonts/px437-wyse700a/)

#### Px437 Wyse700b

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-wyse700b"><img src="specimens/px437-wyse700b.png" alt="Px437 Wyse700b, specimen" width="788"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 254 glyphs<br>
[Px437 Wyse700b](fonts/px437-wyse700b/)

#### Px437 Zenith Z-100

<a href="https://tristanulrich.github.io/hashfont/app/#font/px437-zenith-z-100"><img src="specimens/px437-zenith-z-100.png" alt="Px437 Zenith Z-100, specimen" width="556"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 18 px · 254 glyphs<br>
[Regular](fonts/px437-zenith-z-100/) · [Alt](fonts/px437-zenith-z-100-alt/)

#### PxPlus Amstrad PC

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-amstrad-pc"><img src="specimens/pxplus-amstrad-pc.png" alt="PxPlus Amstrad PC, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus Amstrad PC](fonts/pxplus-amstrad-pc/)

#### PxPlus AST PremiumExec

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ast-premiumexec"><img src="specimens/pxplus-ast-premiumexec.png" alt="PxPlus AST PremiumExec, specimen" width="756"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 19 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus AST PremiumExec](fonts/pxplus-ast-premiumexec/)

#### PxPlus Cordata PPC-21

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-cordata-ppc-21"><img src="specimens/pxplus-cordata-ppc-21.png" alt="PxPlus Cordata PPC-21, specimen" width="820"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 26 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus Cordata PPC-21](fonts/pxplus-cordata-ppc-21/)

#### PxPlus Cordata PPC-400

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-cordata-ppc-400"><img src="specimens/pxplus-cordata-ppc-400.png" alt="PxPlus Cordata PPC-400, specimen" width="644"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 32 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus Cordata PPC-400](fonts/pxplus-cordata-ppc-400/)

#### PxPlus HP 100LX

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-hp-100lx-6x8"><img src="specimens/pxplus-hp-100lx.png" alt="PxPlus HP 100LX, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 8 to 12 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[6x8](fonts/pxplus-hp-100lx-6x8/) · [8x8](fonts/pxplus-hp-100lx-8x8/) · [10x11](fonts/pxplus-hp-100lx-10x11/) · [16x12](fonts/pxplus-hp-100lx-16x12/)

#### PxPlus IBM BIOS

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-bios"><img src="specimens/pxplus-ibm-bios.png" alt="PxPlus IBM BIOS, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 747 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus IBM BIOS](fonts/pxplus-ibm-bios/)

#### PxPlus IBM CGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-cga"><img src="specimens/pxplus-ibm-cga.png" alt="PxPlus IBM CGA, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus IBM CGA](fonts/pxplus-ibm-cga/)

#### PxPlus IBM CGAthin

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-cgathin"><img src="specimens/pxplus-ibm-cgathin.png" alt="PxPlus IBM CGAthin, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 8 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus IBM CGAthin](fonts/pxplus-ibm-cgathin/)

#### PxPlus IBM EGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-ega-8x8"><img src="specimens/pxplus-ibm-ega.png" alt="PxPlus IBM EGA, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 8 to 14 px · 747 glyphs · Greek, Cyrillic, Hebrew<br>
[8x8](fonts/pxplus-ibm-ega-8x8/) · [9x8](fonts/pxplus-ibm-ega-9x8/) · [8x14](fonts/pxplus-ibm-ega-8x14/) · [9x14](fonts/pxplus-ibm-ega-9x14/)

#### PxPlus IBM MDA

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-mda"><img src="specimens/pxplus-ibm-mda.png" alt="PxPlus IBM MDA, specimen" width="885"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 14 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus IBM MDA](fonts/pxplus-ibm-mda/)

#### PxPlus IBM VGA

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-vga-9x8"><img src="specimens/pxplus-ibm-vga.png" alt="PxPlus IBM VGA, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 5 styles, 8 to 16 px · 747 glyphs · Greek, Cyrillic, Hebrew<br>
[9x8](fonts/pxplus-ibm-vga-9x8/) · [8x14](fonts/pxplus-ibm-vga-8x14/) · [9x14](fonts/pxplus-ibm-vga-9x14/) · [8x16](fonts/pxplus-ibm-vga-8x16/) · [9x16](fonts/pxplus-ibm-vga-9x16/)

#### PxPlus IBM XGA-AI

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-ibm-xga-ai-12x20"><img src="specimens/pxplus-ibm-xga-ai.png" alt="PxPlus IBM XGA-AI, specimen" width="868"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 20 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus IBM XGA-AI 12x20](fonts/pxplus-ibm-xga-ai-12x20/)

#### PxPlus Rainbow100

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-rainbow100-re-40"><img src="specimens/pxplus-rainbow100.png" alt="PxPlus Rainbow100, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 4 styles, 10 to 20 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[re 40](fonts/pxplus-rainbow100-re-40/) · [re 66](fonts/pxplus-rainbow100-re-66/) · [re 132](fonts/pxplus-rainbow100-re-132/) · [re 80](fonts/pxplus-rainbow100-re-80/)

#### PxPlus Tandy1K-II

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-tandy1k-ii-200l"><img src="specimens/pxplus-tandy1k-ii.png" alt="PxPlus Tandy1K-II, specimen" width="892"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 2 styles, 8 to 9 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[200L](fonts/pxplus-tandy1k-ii-200l/) · [225L](fonts/pxplus-tandy1k-ii-225l/)

#### PxPlus ToshibaSat

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-toshibasat-8x8"><img src="specimens/pxplus-toshibasat.png" alt="PxPlus ToshibaSat, specimen" width="792"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 6 styles, 8 to 16 px · 747 glyphs · Greek, Cyrillic, Hebrew<br>
[8x8](fonts/pxplus-toshibasat-8x8/) · [9x8](fonts/pxplus-toshibasat-9x8/) · [8x14](fonts/pxplus-toshibasat-8x14/) · [9x14](fonts/pxplus-toshibasat-9x14/) · [8x16](fonts/pxplus-toshibasat-8x16/) · [9x16](fonts/pxplus-toshibasat-9x16/)

#### PxPlus ToshibaTxL1

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-toshibatxl1-8x16"><img src="specimens/pxplus-toshibatxl1.png" alt="PxPlus ToshibaTxL1, specimen" width="700"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus ToshibaTxL1 8x16](fonts/pxplus-toshibatxl1-8x16/)

#### PxPlus ToshibaTxL2

<a href="https://tristanulrich.github.io/hashfont/app/#font/pxplus-toshibatxl2-8x16"><img src="specimens/pxplus-toshibatxl2.png" alt="PxPlus ToshibaTxL2, specimen" width="700"></a>

VileR (int10h.org) · CC-BY-SA-4.0 · 16 px · 746 glyphs · Greek, Cyrillic, Hebrew<br>
[PxPlus ToshibaTxL2 8x16](fonts/pxplus-toshibatxl2-8x16/)

</details>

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

## Removal on request

If you are the author of a font here and want it corrected or removed, open an issue or send a
[private report](https://github.com/TristanUlrich/hashfont-library/security/advisories/new).
The font is taken offline within seven days while we check, and you get an answer either way.

## Licenses

Every font here allows redistribution and modification, and every one may be used in work
you sell (a game, an app, a product). Several licenses, the OFL first, forbid selling a font
on its own. What each license asks:

- **SIL Open Font License (OFL-1.1)**: keep the copyright and the license with the font. A
  changed version stays under the OFL, and may not use a Reserved Font Name. Seven families here
  come from fonts that declare one, so their converted versions carry a new name and their
  `font.json` says which font they come from: Limes (from Terminus Font), Coin Slot (Press
  Start 2P), Moeum and Moja (Neo Dunggeunmo), Kiosk (Boutique Bitmap), Abacus 11 and
  Tessera 11 (Cubic 11).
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

Drew a pixel font? Export the `.txt` from hashfont and
[submit it in an issue](https://github.com/TristanUlrich/hashfont-library/issues/new?template=submit-your-font.yml),
no git needed. It is checked, added with your name, and listed under
[Made by the community](#made-by-the-community).

By pull request:

1. Draw it in [hashfont](https://tristanulrich.github.io/hashfont/app/), or convert it:
   `hashfont import myfont.bdf -o myfont.txt` (BDF and YAFF), or
   `python3 tools/ttf2hashfont.py myfont.ttf myfont.txt` for a TTF drawn on a pixel grid.
2. Add a folder `fonts/<slug>/` with the `.txt`, a `font.json` like the others and the
   `LICENSE.txt`. The license must allow redistribution and modification.
3. Run `node tools/check-submission.mjs path/to/hashfont fonts/<slug>`, then open a pull
   request. See [CONTRIBUTING.md](CONTRIBUTING.md) for the details.

If you are not the author, link the official source in `font.json` and keep the original
license file. Found a problem with a font or its license?
[Open an issue](https://github.com/TristanUlrich/hashfont-library/issues).

## Thanks

To every author whose work is here:

<!-- thanks -->
- **ACh-K**: Abacus 11, Tessera 11
- **Akshay Oppiliappan**: Curie, Scientifica
- **ArabianDev**: Arabixel
- **Astro_2539**: Dewbead, Elevenfold
- **balt-dev**: Bytesized
- **Benjamin Pang**: Eldur
- **Brian Swetland and Robey Pointer**: Tom Thumb
- **Chisato Yamauchi**: Ayu
- **Cody "CodeMan38" Boisclair**: Coin Slot
- **Coji Morishita (M+ FONTS PROJECT)**: M+ Bitmap
- **Computing Research Labs, New Mexico State University**: Newspaper Arabic
- **Dale Schumacher**: Clean
- **Damian Vila**: BESCII
- **Daniel Linssen**: m5x7
- **Dimitar Zhekov**: Limes
- **dithernaut**: Quanta Strike
- **Douglas Vautour**: Plain Pixel, Seven Fifteen
- **Essssam**: Pixel AE
- **Eunbin Jeong**: Moja
- **Eunbin Jeong (Dalgona)**: Moeum
- **Frederic Cambus**: Spleen
- **GGBotNet**: 20 families
- **Helena Zhang**: Departure Mono
- **hicc**: MaruMinya, NegaClip, NegaTape
- **hicchicc**: x8y12pxDenkiChip
- **Hugo Chargois**: Gohufont
- **Idrees Hassan**: Monocraft
- **Institute of Software, Academia Sinica**: GB Fangsong, GB Song
- **Jason Kottke**: Silkscreen
- **Jayvee Enaguas**: Pixel Operator, Pixel Operator Mono
- **Joseph White (zep), Lexaloffle Games**: PICO-8
- **K. Odajima and K. Shirakami**: Marumoji
- **KANOU Hiroki**: Kappa 20
- **Kenney**: Kenney Blocks, Kenney High, Kenney Mini, Kenney Pixel, Kenney Rocket
- **Kim Jeong-Hwan**: Baekmuk Batang, Baekmuk Dotum, Baekmuk Gulim, Baekmuk Headline
- **Lee Minseo**: Galmuri
- **Mark Leisher, Computing Research Lab, NMSU**: ClearlyU
- **Markus Kuhn and contributors**: Fixed
- **Mohamad Darvishi**: Bronzeling
- **Mohammad Darvishi**: Sorena, Unixel
- **molarmanful**: ANAKRON, Kirsch
- **Mushsooni**: Crestling
- **Not Jam**: 23 families
- **Num Kadoma**: k12x8, k6x8, k8x12, Misaki
- **Peter Hull**: VT323
- **Qwerasd**: Pixel Code
- **Rebecca Bettencourt (Kreative Software)**: Fairfax
- **Rick Hoppmann**: Thaleah Fat
- **Roman Czyborra, Paul Hardy and contributors**: Unifont
- **Romeo Van Snick and Raymond W. Ko**: creep2
- **Sarah Cadigan-Fried**: Jacquard, Jacquarda Bastarda 9, Jersey, Micro 5
- **Scott Fial and Suraj N. Kurapati**: Tamzen
- **scott0107000**: Kiosk
- **Sergamon Contributors**: Sergamon
- **Sony Corporation**: Sony Fixed
- **Stefan Schmidt**: Tiny5
- **Steve Gigou**: NF Pixels
- **TakWolf**: Ark Pixel, Fusion Pixel, Jelly Pixel 12, Retro Pixel
- **The Electronic Font Open Laboratory (/efont/)**: Efont Unicode, Shinonome
- **the-moonwitch**: Cozette
- **Trip5**: Matrix
- **Tristan Grimmer**: Proggy
- **Tristan Ulrich**: Carreau
- **turquoise-hexagon**: Cherry
- **Uwe Waldmann**: UW ttyp0
- **VileR**: 103 families
- **Vinícius Menézio**: Monogram
- **viznut**: Unscii
- **Warren2060**: Sevenmote
- **Wiktor Kerr**: Leggie
- **X Consortium contributors**: Micro Misc
- **yzdnn and Keitarou Hiraki**: ChangBanDianSong 16
- **yzdnn and Num Kadoma**: XiuZhenXiangSuTi
- **Zacchary Dempsey-Plante**: Pixellari
- **Zacchary Dempsey-Plante and lotva**: Pix Cyrillic
<!-- /thanks -->
