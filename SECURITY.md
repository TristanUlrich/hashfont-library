# Security

The library is a static site: font files, their licenses and generated pages, served by GitHub
Pages next to the hashfont editor. A pull request may only add or change
`fonts/<slug>/<slug>.txt`, `font.json` and `LICENSE.txt`; the checks refuse anything else,
including symbolic links.

To report a problem privately (a file that could harm visitors, a rights claim you would rather
not post in public), use [private vulnerability reporting](https://github.com/TristanUlrich/hashfont-library/security/advisories/new).
You get an answer within a week. For anything else, open an issue.
