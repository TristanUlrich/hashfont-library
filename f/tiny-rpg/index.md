# Tiny RPG

Tiny RPG is a free proportional pixel font by Gabriel 'tiopalada' Lima, in 3 styles, 16 pixels tall. It draws 163 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, the Badge style has stems 2 pixels thick, a bold weight and a normal width. It is released under the CC0-1.0 license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Gabriel 'tiopalada' Lima
- License: CC0-1.0 (credit line: Tiny RPG Badge by Gabriel 'tiopalada' Lima, CC0 1.0), free for commercial use
- Height: 16 px; sharp at whole multiples (16, 32, 48, 64 px for Tiny RPG Badge)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/tiny-rpg/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/tiny-rpg-badge

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Badge | 16 px | 163 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tiny-rpg-badge.ttf | https://tristanulrich.github.io/hashfont-library/files/tiny-rpg-badge/tiny-rpg-badge.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/tiny-rpg-badge/tiny-rpg-badge.txt |
| Brilliant Strength | 16 px | 163 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tiny-rpg-brilliant-strength.ttf | https://tristanulrich.github.io/hashfont-library/files/tiny-rpg-brilliant-strength/tiny-rpg-brilliant-strength.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/tiny-rpg-brilliant-strength/tiny-rpg-brilliant-strength.txt |
| Fine Fantasy | 16 px | 163 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tiny-rpg-fine-fantasy.ttf | https://tristanulrich.github.io/hashfont-library/files/tiny-rpg-fine-fantasy/tiny-rpg-fine-fantasy.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/tiny-rpg-fine-fantasy/tiny-rpg-fine-fantasy.txt |

## Use it

On a website:

```css
@font-face { font-family: "Tiny RPG"; src: url("tiny-rpg-badge.woff2") format("woff2"); }
.pixel { font-family: "Tiny RPG"; font-size: 32px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 16, 32 or 48.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
