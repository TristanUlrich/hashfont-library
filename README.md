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
<!-- /catalogue -->

## Add your font

1. Draw it in hashfont, or convert it: `npx hashfont import myfont.bdf`.
2. Add a folder `fonts/<name>/` with the `.txt`, a `font.json` like the others and the
   `LICENSE.txt`. The license must allow redistribution and modification.
3. Open a pull request. The font is checked automatically (`hashfont check`) and the
   catalogue is rebuilt.

If you are not the author, link the official source in `font.json` and keep the original
license file.
