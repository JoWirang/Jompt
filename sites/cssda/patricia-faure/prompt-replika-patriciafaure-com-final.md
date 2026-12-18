# Haven Supply Plus — Photographer E-commerce & Portfolio (1:1 Replica Prompt)

## Role
Rebuild the Haven Supply Plus homepage and its Collections page as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Reproduce the rotating black top bar, white header with the red "HS" disc, full-bleed hero photo, diagonal red marquee, yellow "FREE WOMEN" ribbon, numbered COLLECTIONS list on yellow, BACKSTAGE with the big circular CTA, FREE WOMEN quotes on black, BOOK, beach photo, ABOUT ME manifesto, GIFTS grid and the grey footer with three big circles and a giant wordmark. The Collections page is a second view.

## Rules
- Use only this prompt and the spec file; do not browse or copy source assets.
- All photos (some source photos contain nudity) become labelled CSS placeholders. No image files.
- No video, audio, external fonts, scripts or network requests. Use generic condensed and monospace stacks in place of the source's display and typewriter faces.
- Keep copy verbatim, including the spelling `COMMING SOON`.
- Do not build the ninth collection row, the separate "Welcome into my world" close element, the truncated BOOK text or unquoted ABOUT ME phrases.
- No cookie banner (the source has none). Support `prefers-reduced-motion` (the source pauses marquees under reduced motion).

---

# Replica Specification

## §1 Identity
Haven Supply Plus is an artist-photographer shop and portfolio selling photo collections, a book and gifts. Language: English, with French-flavoured collection names. Hidden semantic H1 `Haven Supply Plus` (visually hidden). Measured tokens: white `#fff`, black `#090909`, red `#f50507` (highlight), yellow `#ffd500`, grey text `#494949` / `#656565`, grey bg `#e5e5e5`, off-white `#f9f9f9`, blue `#1990c6` (corner marks). Type: a super-condensed heavy display face for section titles and collection names; a small-caps typewriter face for nav and small text; plain sans-serif for prices. Easings: `--power3-out: cubic-bezier(.165,.84,.44,1)`, `--power1-out: cubic-bezier(.25,.46,.45,.94)`.

## §2 Top bar
Thin black bar, white typewriter text rotating every 5000 ms between `Welcome into my world` and `Complimentary shipping from €500*`, with an `X` close on the right.

## §3 Header (sticky, colour-blend)
White header. Left: red disc with white `HS`. Nav left: `NEW ARRIVAL`, `PHOTOGRAPHIES`, `COLLECTIONS`; nav right: `BACKSTAGE`, `BOOK`, `POSTERS`, `GIFTS`, `ABOUT`. Far right: cartoon red lips above `Log in`, yellow shopping bag above `Cart`. Nav text changes colour as it passes over different backgrounds (blend effect).

## §4 Hero and marquees
Full-bleed colour photo (close-up of cut-off denim shorts against a wooden wall), no headline. Diagonal red marquee (rotate -1deg, 60s, moving left) with huge white condensed caps `NO BIG LIPS. NO BLABLA. NO IA. NO FAKE BODIES.`. Yellow ribbon below (60s, reverse) repeating red `FREE WOMEN`.

## §5 COLLECTIONS
On bright yellow: huge black `COLLECTIONS` with small corner crop marks, then a numbered list in huge condensed caps, each row with a small tilted black-and-white photo: `01 FRENCH RIVIERA`, `02 FRENCH ALPS`, `03 SPORTING LIFE`, `04 FREE WOMEN`, `05 ON THE ROAD`, `06 WILD HER`, `07 MONOCHROME`, `08 MONOCHROME`. Hover: the row turns red, with a black number badge and blue corner crop marks.

## §6 BACKSTAGE
Huge black `BACKSTAGE` on white; a red disc above it reading `ALL COLLECTIONS` with a double underline. Full-bleed black-and-white backstage photo (a woman photographing another woman outdoors). A 26rem circular CTA in the middle, rotated -2.77deg, reading `DISCOVER THE BACKSTAGE`; it grows as it scrolls into view and changes red to black (background-color 0.3s power3-out).

## §7 FREE WOMEN
On black: huge white `FREE WOMEN`. Small typewriter quotes: left `'My next husband will be / rich and young.'`, right `'Yes, I'm married, / but it's not serious.'`.

## §8 BOOK and beach
Huge black letters split to the edges as `BO` and `OK`; a book photo titled `Haven Supply Plus` with spine `FREE WOMEN`; a portrait of a woman in sunglasses; a red disc top right reading `ORDER NOW` and `'I need money for my fees'`; red marquees (40s, and 50s reverse) repeating `ORDER NOW ORDER NOW ORDER NOW…`. Then a full-bleed colour beach photo of three people sunbathing.

## §9 ABOUT ME
Diagonal red marquee (40s) reading `ABOUT ME`; then a list of huge condensed black phrases, one per screen: `NO IA.`, `NO MAKE UP…`, `NO RETOUCHING.`, `NO BLABLA.`.

## §10 GIFTS
Huge `GIFTS`; a six-product grid with colour photos and red `COMMING SOON` stickers: `INDIANA MATCHBOX` $28; `CAP RED` $56 (cap text `I fuck on the first date`); `RED STRAY MATCHBOX` $28 (matchbox text `Yes I'm married but it's not serious`); `FREE MEN CANDLE` $68; `PLAYING CARDS` $34; `CAP YELLOW` $56 (cap text `My next husband will be rich young`).

## §11 Footer
Light grey. Columns: `SITEMAP` — PHOTOGRAPHIES, BACKSTAGE, PRESS & GALLERIES, MUSIC, SIZE GUIDE, NEWSLETTER; `CUSTOMER CARE` — FAQ, SHIPPING & DELIVERY; `CONTACT US` — Contact us. Three big black circles: `INSTAGRAM`, `JOIN MY HEROINE'S FAMILY`, `BOOK A SHOOTING`. `hello@havensupplyplus.example`. Giant black condensed `Haven Supply Plus` with the red `HS` disc overlapping it. Bottom: `Terms & conditions`, `Cookie settings`, `Copyright 2026`, `Made by Studio Example`.

## §12 Collections page
Active nav item `COLLECTIONS` shown white on black. Centered huge H1 `COLLECTIONS` on white; a two-column grid of large tilted photos with huge condensed captions: `01 WILD HER`, `02 FRENCH RIVIERA`, `03 FRENCH ALPS`, `04 Poolside & seaside`.

## §13 Custom cursor
A 100px red dot (`border-radius:100%`) with 8px corner brackets (`mix-blend-mode:difference`) follows the pointer; background-color transition 0.2s power3-out.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Top bar rotation | 5000 ms interval | n/a | Verified |
| 2 | Marquees | hero 60s, hero bottom 60s (reverse), preorder 40s, preorder bottom 50s (reverse), about 40s, default 30s | linear | Verified |
| 3 | Collection row hover (red) | not recorded | not recorded | Unverified |
| 4 | COLLECTIONS nav hover | not recorded | not recorded | Unverified |
| 5 | BOOK nav hover | not recorded | not recorded | Unverified |
| 6 | Header colour-blend | not recorded | not recorded | Unverified |
| 7 | DISCOVER THE BACKSTAGE red→black / grow | colour 0.3s; grow not recorded | cubic-bezier(.165,.84,.44,1) | Partly verified |
| 8 | Custom cursor | background-color 0.2s | cubic-bezier(.165,.84,.44,1) | Verified |

## Responsive
Only desktop was checked. The source switches layout at `width<=960px` and sets `--size:1440` at `width>=1320px`. On narrow screens stack the GIFTS grid to two columns and the footer to one column, and hide the custom cursor on touch.

## What Does Not Exist
No visible homepage headline, no cookie banner, no newsletter popup, no chat widget, no ninth collection row, no real photos.

## Build
One `index.html` with inline CSS and JS. Hash routes `#/` (home) and `#/collections`. Logo `HS` returns home. Real JS for the top bar rotation, the custom cursor, the scroll-linked CTA growth and the header colour change.

## Verify
Top bar rotates every 5 s; marquees run at the listed speeds and stop under reduced motion; collection rows turn red on hover; the Collections view opens from the nav; no network requests.
