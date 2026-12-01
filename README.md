# hashfont library

Free pixel fonts you can use, change and ship, each one as a readable
[hashfont](https://github.com/TristanUlrich/hashfont) text file, with its license and its
source.

Browse them, type your own sample and open any font in the editor:
**[tristanulrich.github.io/hashfont](https://tristanulrich.github.io/hashfont/app/#library)**.

## What is in each folder

```
fonts/carreau/
  carreau.txt     the font, one block of # and . per glyph
  font.json       name, author, license, source, tags
  LICENSE.txt     the original license, unchanged
```

`font.json` may also say which `family` a font belongs to and its `variant` (for example
`"family": "Leggie", "variant": "18 Bold"`), so that sizes and weights show together. Without
them, the build groups names that differ only by a size or by "Bold".

`tools/build.mjs` checks every font and writes `index.json` (what each font covers, measured
from its glyphs: heights, writing systems, languages) and a light `previews/<name>.txt`
with the Latin glyphs only, so the library page loads fast.

Every font here allows redistribution and modification. The `commercial` field says whether
you may use it in a commercial product; `attribution` says what credit the license asks for.
Fonts under the SIL Open Font License keep their license when you change them, and a
modified version must not use a Reserved Font Name.

## Catalogue

<!-- catalogue -->
| Font | Author | Height | Glyphs | License | Commercial use |
|---|---|---|---|---|---|
| [Ark Pixel 10](fonts/ark-pixel-10/) | TakWolf | 10 px | 3643 | OFL-1.1 | yes |
| [Ark Pixel 12](fonts/ark-pixel-12/) | TakWolf | 12 px | 23893 | OFL-1.1 | yes |
| [Carreau](fonts/carreau/) | Tristan Ulrich | 13 px | 155 | OFL-1.1 | yes |
| [Cherry 11 Bold](fonts/cherry-11-b/) | turquoise-hexagon | 11 px | 189 | 0BSD | yes |
| [Cherry 11](fonts/cherry-11-r/) | turquoise-hexagon | 11 px | 189 | 0BSD | yes |
| [Cherry 13 Bold](fonts/cherry-13-b/) | turquoise-hexagon | 13 px | 189 | 0BSD | yes |
| [Cherry 13](fonts/cherry-13-r/) | turquoise-hexagon | 13 px | 189 | 0BSD | yes |
| [Cozette](fonts/cozette/) | the-moonwitch | 13 px | 4048 | MIT | yes |
| [Departure Mono](fonts/departure-mono/) | Helena Zhang | 14 px | 1067 | OFL-1.1 | yes |
| [Eldur](fonts/eldur/) | Benjamin Pang | 13 px | 2482 | OFL-1.1 | yes |
| [Fixed 10x20](fonts/fixed-10x20/) | Markus Kuhn and contributors | 20 px | 5178 | Public domain | yes |
| [Fixed 4x6](fonts/fixed-4x6/) | Markus Kuhn and contributors | 6 px | 916 | Public domain | yes |
| [Fixed 5x7](fonts/fixed-5x7/) | Markus Kuhn and contributors | 7 px | 1845 | Public domain | yes |
| [Fixed 5x8](fonts/fixed-5x8/) | Markus Kuhn and contributors | 8 px | 1423 | Public domain | yes |
| [Fixed 6x10](fonts/fixed-6x10/) | Markus Kuhn and contributors | 10 px | 1594 | Public domain | yes |
| [Fixed 6x12](fonts/fixed-6x12/) | Markus Kuhn and contributors | 12 px | 4527 | Public domain | yes |
| [Fixed 6x13](fonts/fixed-6x13/) | Markus Kuhn and contributors | 13 px | 3988 | Public domain | yes |
| [Fixed 6x13 Bold](fonts/fixed-6x13b/) | Markus Kuhn and contributors | 13 px | 1279 | Public domain | yes |
| [Fixed 6x9](fonts/fixed-6x9/) | Markus Kuhn and contributors | 9 px | 1293 | Public domain | yes |
| [Fixed 7x13](fonts/fixed-7x13/) | Markus Kuhn and contributors | 13 px | 3211 | Public domain | yes |
| [Fixed 7x13 Bold](fonts/fixed-7x13b/) | Markus Kuhn and contributors | 13 px | 1000 | Public domain | yes |
| [Fixed 7x14](fonts/fixed-7x14/) | Markus Kuhn and contributors | 14 px | 2573 | Public domain | yes |
| [Fixed 7x14 Bold](fonts/fixed-7x14b/) | Markus Kuhn and contributors | 14 px | 1006 | Public domain | yes |
| [Fixed 8x13](fonts/fixed-8x13/) | Markus Kuhn and contributors | 13 px | 3677 | Public domain | yes |
| [Fixed 8x13 Bold](fonts/fixed-8x13b/) | Markus Kuhn and contributors | 13 px | 1138 | Public domain | yes |
| [Fixed 9x15](fonts/fixed-9x15/) | Markus Kuhn and contributors | 15 px | 4680 | Public domain | yes |
| [Fixed 9x15 Bold](fonts/fixed-9x15b/) | Markus Kuhn and contributors | 15 px | 1685 | Public domain | yes |
| [Fixed 9x18](fonts/fixed-9x18/) | Markus Kuhn and contributors | 18 px | 4746 | Public domain | yes |
| [Fixed 9x18 Bold](fonts/fixed-9x18b/) | Markus Kuhn and contributors | 18 px | 759 | Public domain | yes |
| [Fusion Pixel 8](fonts/fusion-pixel-8/) | TakWolf | 8 px | 28345 | OFL-1.1 | yes |
| [Galmuri 11](fonts/galmuri-11/) | Lee Minseo | 16 px | 20751 | OFL-1.1 | yes |
| [Galmuri 11 Bold](fonts/galmuri-11-bold/) | Lee Minseo | 16 px | 12506 | OFL-1.1 | yes |
| [Galmuri 11 Condensed](fonts/galmuri-11-condensed/) | Lee Minseo | 16 px | 12954 | OFL-1.1 | yes |
| [Galmuri 14](fonts/galmuri-14/) | Lee Minseo | 21 px | 19034 | OFL-1.1 | yes |
| [Galmuri 7](fonts/galmuri-7/) | Lee Minseo | 10 px | 20051 | OFL-1.1 | yes |
| [Galmuri 9](fonts/galmuri-9/) | Lee Minseo | 12 px | 20500 | OFL-1.1 | yes |
| [Galmuri Mono 11](fonts/galmuri-mono-11/) | Lee Minseo | 16 px | 20101 | OFL-1.1 | yes |
| [Galmuri Mono 7](fonts/galmuri-mono-7/) | Lee Minseo | 9 px | 19454 | OFL-1.1 | yes |
| [Galmuri Mono 9](fonts/galmuri-mono-9/) | Lee Minseo | 12 px | 19634 | OFL-1.1 | yes |
| [Gohufont 11](fonts/gohufont-11/) | Hugo Chargois | 11 px | 189 | WTFPL | yes |
| [Gohufont 11 Bold](fonts/gohufont-11b/) | Hugo Chargois | 11 px | 189 | WTFPL | yes |
| [Gohufont 14](fonts/gohufont-14/) | Hugo Chargois | 14 px | 189 | WTFPL | yes |
| [Gohufont 14 Bold](fonts/gohufont-14b/) | Hugo Chargois | 14 px | 189 | WTFPL | yes |
| [Jacquard 12](fonts/jacquard-12/) | Sarah Cadigan-Fried | 21 px | 329 | OFL-1.1 | yes |
| [Jacquard 24](fonts/jacquard-24/) | Sarah Cadigan-Fried | 43 px | 329 | OFL-1.1 | yes |
| [Jacquarda Bastarda 9](fonts/jacquarda-bastarda-9/) | Sarah Cadigan-Fried | 17 px | 329 | OFL-1.1 | yes |
| [Jersey 10](fonts/jersey-10/) | Sarah Cadigan-Fried | 20 px | 330 | OFL-1.1 | yes |
| [Jersey 15](fonts/jersey-15/) | Sarah Cadigan-Fried | 27 px | 330 | OFL-1.1 | yes |
| [Jersey 20](fonts/jersey-20/) | Sarah Cadigan-Fried | 34 px | 330 | OFL-1.1 | yes |
| [Jersey 25](fonts/jersey-25/) | Sarah Cadigan-Fried | 43 px | 330 | OFL-1.1 | yes |
| [Kirsch](fonts/kirsch/) | molarmanful | 16 px | 4316 | OFL-1.1 | yes |
| [Leggie 12](fonts/leggie-12/) | Wiktor Kerr | 12 px | 1705 | CC-BY-4.0 | yes |
| [Leggie 12 Bold](fonts/leggie-12b/) | Wiktor Kerr | 12 px | 545 | CC-BY-4.0 | yes |
| [Leggie 12 Bold Italic](fonts/leggie-12bi/) | Wiktor Kerr | 12 px | 545 | CC-BY-4.0 | yes |
| [Leggie 12 Italic](fonts/leggie-12i/) | Wiktor Kerr | 12 px | 545 | CC-BY-4.0 | yes |
| [Leggie 18](fonts/leggie-18/) | Wiktor Kerr | 18 px | 1705 | CC-BY-4.0 | yes |
| [Leggie 18 Bold](fonts/leggie-18b/) | Wiktor Kerr | 18 px | 545 | CC-BY-4.0 | yes |
| [Leggie 18 Bold Italic](fonts/leggie-18bi/) | Wiktor Kerr | 18 px | 545 | CC-BY-4.0 | yes |
| [Leggie 18 Italic](fonts/leggie-18i/) | Wiktor Kerr | 18 px | 545 | CC-BY-4.0 | yes |
| [Leggie 24](fonts/leggie-24/) | Wiktor Kerr | 24 px | 1705 | CC-BY-4.0 | yes |
| [Leggie 24 Bold](fonts/leggie-24b/) | Wiktor Kerr | 24 px | 545 | CC-BY-4.0 | yes |
| [Leggie 24 Bold Italic](fonts/leggie-24bi/) | Wiktor Kerr | 24 px | 545 | CC-BY-4.0 | yes |
| [Leggie 24 Italic](fonts/leggie-24i/) | Wiktor Kerr | 24 px | 545 | CC-BY-4.0 | yes |
| [Micro 5](fonts/micro-5/) | Sarah Cadigan-Fried | 12 px | 329 | OFL-1.1 | yes |
| [Monocraft](fonts/monocraft/) | Idrees Hassan | 12 px | 1448 | OFL-1.1 | yes |
| [PxPlus Amstrad PC](fonts/pxplus-amstrad-pc/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus AST PremiumExec](fonts/pxplus-ast-premiumexec/) | VileR (int10h.org) | 19 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Cordata PPC-21](fonts/pxplus-cordata-ppc-21/) | VileR (int10h.org) | 26 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Cordata PPC-400](fonts/pxplus-cordata-ppc-400/) | VileR (int10h.org) | 32 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus HP 100LX 10x11](fonts/pxplus-hp-100lx-10x11/) | VileR (int10h.org) | 11 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus HP 100LX 16x12](fonts/pxplus-hp-100lx-16x12/) | VileR (int10h.org) | 12 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus HP 100LX 6x8](fonts/pxplus-hp-100lx-6x8/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus HP 100LX 8x8](fonts/pxplus-hp-100lx-8x8/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM BIOS](fonts/pxplus-ibm-bios/) | VileR (int10h.org) | 8 px | 747 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM CGA](fonts/pxplus-ibm-cga/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM CGAthin](fonts/pxplus-ibm-cgathin/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM EGA 8x14](fonts/pxplus-ibm-ega-8x14/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM EGA 8x8](fonts/pxplus-ibm-ega-8x8/) | VileR (int10h.org) | 8 px | 747 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM EGA 9x14](fonts/pxplus-ibm-ega-9x14/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM EGA 9x8](fonts/pxplus-ibm-ega-9x8/) | VileR (int10h.org) | 8 px | 747 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM MDA](fonts/pxplus-ibm-mda/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM VGA 8x14](fonts/pxplus-ibm-vga-8x14/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM VGA 8x16](fonts/pxplus-ibm-vga-8x16/) | VileR (int10h.org) | 16 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM VGA 9x14](fonts/pxplus-ibm-vga-9x14/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM VGA 9x16](fonts/pxplus-ibm-vga-9x16/) | VileR (int10h.org) | 16 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM VGA 9x8](fonts/pxplus-ibm-vga-9x8/) | VileR (int10h.org) | 8 px | 747 | CC-BY-SA-4.0 | yes |
| [PxPlus IBM XGA-AI 12x20](fonts/pxplus-ibm-xga-ai-12x20/) | VileR (int10h.org) | 20 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Rainbow100 re 132](fonts/pxplus-rainbow100-re-132/) | VileR (int10h.org) | 20 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Rainbow100 re 40](fonts/pxplus-rainbow100-re-40/) | VileR (int10h.org) | 10 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Rainbow100 re 66](fonts/pxplus-rainbow100-re-66/) | VileR (int10h.org) | 10 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Rainbow100 re 80](fonts/pxplus-rainbow100-re-80/) | VileR (int10h.org) | 20 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Tandy1K-II 200L](fonts/pxplus-tandy1k-ii-200l/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus Tandy1K-II 225L](fonts/pxplus-tandy1k-ii-225l/) | VileR (int10h.org) | 9 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaSat 8x14](fonts/pxplus-toshibasat-8x14/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaSat 8x16](fonts/pxplus-toshibasat-8x16/) | VileR (int10h.org) | 16 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaSat 8x8](fonts/pxplus-toshibasat-8x8/) | VileR (int10h.org) | 8 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaSat 9x14](fonts/pxplus-toshibasat-9x14/) | VileR (int10h.org) | 14 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaSat 9x16](fonts/pxplus-toshibasat-9x16/) | VileR (int10h.org) | 16 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaSat 9x8](fonts/pxplus-toshibasat-9x8/) | VileR (int10h.org) | 8 px | 747 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaTxL1 8x16](fonts/pxplus-toshibatxl1-8x16/) | VileR (int10h.org) | 16 px | 746 | CC-BY-SA-4.0 | yes |
| [PxPlus ToshibaTxL2 8x16](fonts/pxplus-toshibatxl2-8x16/) | VileR (int10h.org) | 16 px | 746 | CC-BY-SA-4.0 | yes |
| [Retro Pixel Arcade](fonts/retro-pixel-arcade/) | TakWolf | 12 px | 115 | OFL-1.1 | yes |
| [Retro Pixel Cute Mono](fonts/retro-pixel-cute-mono/) | TakWolf | 15 px | 111 | OFL-1.1 | yes |
| [Retro Pixel Cute Prop](fonts/retro-pixel-cute-prop/) | TakWolf | 15 px | 111 | OFL-1.1 | yes |
| [Retro Pixel Petty 5H](fonts/retro-pixel-petty-5h/) | TakWolf | 9 px | 95 | OFL-1.1 | yes |
| [Retro Pixel Petty 5x5](fonts/retro-pixel-petty-5x5/) | TakWolf | 9 px | 95 | OFL-1.1 | yes |
| [Retro Pixel Thick](fonts/retro-pixel-thick/) | TakWolf | 20 px | 110 | OFL-1.1 | yes |
| [Scientifica](fonts/scientifica/) | Akshay Oppiliappan | 11 px | 1010 | OFL-1.1 | yes |
| [Scientifica Bold](fonts/scientifica-bold/) | Akshay Oppiliappan | 11 px | 923 | OFL-1.1 | yes |
| [Scientifica Italic](fonts/scientifica-italic/) | Akshay Oppiliappan | 11 px | 1010 | OFL-1.1 | yes |
| [Silkscreen](fonts/silkscreen/) | Jason Kottke | 10 px | 223 | OFL-1.1 | yes |
| [Silkscreen Bold](fonts/silkscreen-bold/) | Jason Kottke | 10 px | 223 | OFL-1.1 | yes |
| [Spleen 12x24](fonts/spleen-12x24/) | Frederic Cambus | 24 px | 1012 | BSD-2-Clause | yes |
| [Spleen 16x32](fonts/spleen-16x32/) | Frederic Cambus | 32 px | 1012 | BSD-2-Clause | yes |
| [Spleen 5x8](fonts/spleen-5x8/) | Frederic Cambus | 8 px | 464 | BSD-2-Clause | yes |
| [Spleen 6x12](fonts/spleen-6x12/) | Frederic Cambus | 12 px | 540 | BSD-2-Clause | yes |
| [Spleen 8x16](fonts/spleen-8x16/) | Frederic Cambus | 16 px | 1012 | BSD-2-Clause | yes |
| [Tiny5](fonts/tiny5/) | Stefan Schmidt | 9 px | 3635 | OFL-1.1 | yes |
| [x8y12pxDenkiChip](fonts/x8y12pxdenkichip/) | hicchicc | 12 px | 3453 | OFL-1.1 | yes |
<!-- /catalogue -->

## Add your font

1. Draw it in hashfont, or convert it: `npx hashfont import myfont.bdf`.
2. Add a folder `fonts/<name>/` with the `.txt`, a `font.json` like the others and the
   `LICENSE.txt`. The license must allow redistribution and modification.
3. Open a pull request. The font is checked automatically (`hashfont check`) and the
   catalogue is rebuilt.

If you are not the author, link the official source in `font.json` and keep the original
license file.
