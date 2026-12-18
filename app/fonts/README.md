# Fonts

`bagel-fat-one-digits.woff2` is Bagel Fat One (SIL Open Font License 1.1, see `OFL-bagel-fat-one.txt`)
reduced to the digits 0-9, space and `+ , .` (1.6 KB). It is the closest match to the Jompt wordmark's
fat, round letters and is used only for the numbers on the home usage card (`components/SiteStats.tsx`).
It is loaded with `next/font/local`, so it is served from our own domain; nothing is fetched from another site.

To rebuild it from the full font (`npm i @fontsource/bagel-fat-one`, then, with `pip install fonttools brotli`):

    pyftsubset node_modules/@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff2 \
      --unicodes="U+0020,U+002B,U+002C,U+002E,U+0030-0039" --flavor=woff2 --layout-features='' \
      --no-hinting --desubroutinize --output-file=app/fonts/bagel-fat-one-digits.woff2

Only these characters exist in the file: any other text on the card falls back to the page font.
