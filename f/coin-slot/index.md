# Coin Slot

Coin Slot is a free monospace pixel font by Cody "CodeMan38" Boisclair, 11 pixels tall, based on Press Start 2P by Cody "CodeMan38" Boisclair. Besides Latin, it writes Greek and Cyrillic, with 648 glyphs in its largest style. Measured on its pixels, it has stems 2 pixels thick, a bold weight and a normal width. It is released under the OFL-1.1 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Cody "CodeMan38" Boisclair
- License: OFL-1.1 (credit line: Coin Slot by Cody "CodeMan38" Boisclair, based on Press Start 2P, SIL Open Font License 1.1), free for commercial use
- Height: 11 px; sharp at whole multiples (11, 22, 33, 44 px for Coin Slot)
- Writes: Latin, Latin Extended, Greek and Cyrillic
- Web page: https://tristanulrich.github.io/hashfont-library/f/coin-slot/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/coin-slot

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 11 px | 648 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/coin-slot.ttf | https://tristanulrich.github.io/hashfont-library/files/coin-slot/coin-slot.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/coin-slot/coin-slot.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/coin-slot.zip

## Use it

On a website:

```css
@font-face { font-family: "Coin Slot"; src: url("coin-slot.woff2") format("woff2"); }
.pixel { font-family: "Coin Slot"; font-size: 22px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 11, 22 or 33.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
