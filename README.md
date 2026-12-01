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

Every font here allows redistribution and modification. The `commercial` field says whether
you may use it in a commercial product; `attribution` says what credit the license asks for.
Fonts under the SIL Open Font License keep their license when you change them, and a
modified version must not use a Reserved Font Name.

## Catalogue

<!-- catalogue -->
| Font | Author | Height | Glyphs | License | Commercial use |
|---|---|---|---|---|---|
| [Carreau](fonts/carreau/) | Tristan Ulrich | 13 px | 155 | OFL-1.1 | yes |
| [Cherry 11 Bold](fonts/cherry-11-b/) | turquoise-hexagon | 11 px | 189 | 0BSD | yes |
| [Cherry 11](fonts/cherry-11-r/) | turquoise-hexagon | 11 px | 189 | 0BSD | yes |
| [Cherry 13 Bold](fonts/cherry-13-b/) | turquoise-hexagon | 13 px | 189 | 0BSD | yes |
| [Cherry 13](fonts/cherry-13-r/) | turquoise-hexagon | 13 px | 189 | 0BSD | yes |
| [Cozette](fonts/cozette/) | the-moonwitch | 13 px | 4048 | MIT | yes |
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
| [Micro 5](fonts/micro-5/) | Sarah Cadigan-Fried | 12 px | 329 | OFL-1.1 | yes |
| [Silkscreen](fonts/silkscreen/) | Jason Kottke | 10 px | 223 | OFL-1.1 | yes |
| [Silkscreen Bold](fonts/silkscreen-bold/) | Jason Kottke | 10 px | 223 | OFL-1.1 | yes |
| [Spleen 12x24](fonts/spleen-12x24/) | Frederic Cambus | 24 px | 1012 | BSD-2-Clause | yes |
| [Spleen 16x32](fonts/spleen-16x32/) | Frederic Cambus | 32 px | 1012 | BSD-2-Clause | yes |
| [Spleen 5x8](fonts/spleen-5x8/) | Frederic Cambus | 8 px | 464 | BSD-2-Clause | yes |
| [Spleen 6x12](fonts/spleen-6x12/) | Frederic Cambus | 12 px | 540 | BSD-2-Clause | yes |
| [Spleen 8x16](fonts/spleen-8x16/) | Frederic Cambus | 16 px | 1012 | BSD-2-Clause | yes |
| [Tiny5](fonts/tiny5/) | Stefan Schmidt | 9 px | 3635 | OFL-1.1 | yes |
<!-- /catalogue -->

## Add your font

1. Draw it in hashfont, or convert it: `npx hashfont import myfont.bdf`.
2. Add a folder `fonts/<name>/` with the `.txt`, a `font.json` like the others and the
   `LICENSE.txt`. The license must allow redistribution and modification.
3. Open a pull request. The font is checked automatically (`hashfont check`) and the
   catalogue is rebuilt.

If you are not the author, link the official source in `font.json` and keep the original
license file.
