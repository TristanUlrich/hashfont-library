# Tom Thumb

Tom Thumb is a free monospace pixel font by Brian Swetland and Robey Pointer, 6 pixels tall. It draws 201 glyphs, enough for French, German, Spanish and Portuguese. Measured on its pixels, it has stems 1 pixel thick, a bold weight and a normal width. It is released under the MIT license and may be used in anything, including products you sell; keep the author's name and the license with the font.

- Author: Brian Swetland and Robey Pointer
- License: MIT (credit line: Tom Thumb by Brian Swetland and Robey Pointer, MIT License), free for commercial use
- Height: 6 px; sharp at whole multiples (6, 12, 18, 24 px for Tom Thumb)
- Writes: Latin
- Web page: https://tristanulrich.github.io/hashfont-library/f/tom-thumb/
- Open and change it in the editor: https://tristanulrich.github.io/hashfont/app/#font/tom-thumb

## Styles and downloads

| Style | Height | Glyphs | TrueType | WOFF2 | hashfont source |
|---|---|---|---|---|---|
| Regular | 6 px | 201 | https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tom-thumb.ttf | https://tristanulrich.github.io/hashfont-library/files/tom-thumb/tom-thumb.woff2 | https://tristanulrich.github.io/hashfont-library/fonts/tom-thumb/tom-thumb.txt |

Every style and format in one archive (TTF, WOFF2, BDF, BMFont for Godot and Phaser, Arduino headers, source, license): https://github.com/TristanUlrich/hashfont-library/releases/download/fonts/tom-thumb.zip

## Use it

On a website:

```css
@font-face { font-family: "Tom Thumb"; src: url("tom-thumb.woff2") format("woff2"); }
.pixel { font-family: "Tom Thumb"; font-size: 12px; -webkit-font-smoothing: none; }
```

In Godot 4: import the TTF, turn off Antialiasing and Subpixel Positioning in its Import tab, set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to Nearest, and use a size of 6, 12 or 18.

On an Arduino or ESP32 screen: the archive has an Adafruit GFX header in arduino/, with every character up to U+00FF; print accented text with hashfontPrint(display, "Café"). U8g2 and ESPHome read the BDF.
