---
title: Ondine Vale
sourceUrl: https://www.ovnaovich.com/
siteType: Fashion & Beauty
author: tole
tags: slow-fashion, storefront, journal, serif, marquee
---

# Ondine Vale

## Role

You are a front-end developer building the site of Ondine Vale, a fictional slow-fashion label. Build two pages: a long storefront homepage and a Journal page. The homepage runs in this order: a slim header, a full-screen photographic hero with a centred serif wordmark, a short brand introduction, a seasonal chapter sale section with two photographs, a core collection section with a product-card grid, a materials section, a practices section, and a newsletter block above a multi-column footer. A black sale ticker strip is pinned to the bottom of the viewport on both pages, its line repeating and travelling sideways without pause, with a small close mark at one end. A newsletter invitation panel appears over the homepage on first arrival and can be dismissed with its close mark. The Journal page keeps the same header, ticker, newsletter block, and footer, and between them carries a giant serif page title above a scattered, magazine-style list of nine dated entries, each with a photograph, a short description, and a read-more link. Every photograph is a labelled placeholder box in flat muted tones; no real photograph, logo artwork, video, canvas, or audio is loaded. There is no working checkout, account system, or search in this build: the bag, login, and search labels are inert text, and the newsletter field accepts nothing.

## Goal

The page should feel quiet, warm, and editorial — a printed lookbook that happens to sell clothes. White and warm off-white grounds alternate in long calm bands, black serif type carries the headings and the wordmark, and small uppercase sans-serif labels mark navigation and categories. Photography placeholders sit in muted beige and brown tones, large and unhurried, with generous empty space around every statement so each section arrives alone. Nothing shouts: the only insistent element is the black ticker strip along the bottom edge, endlessly repeating the seasonal sale line in white capitals. Motion matches that restraint. A page fader breathes once on arrival, the ticker drifts at a constant slow pace, links grow a hairline underline, product cards quietly reveal their variant line on hover, and drawers and menus settle over a few hundred milliseconds. There is no bounce, no parallax spectacle, and no scroll-jacking; scrolling simply moves through tall, still sections while images appear as they are reached.

## Rules

- Use only the fictional name, headings, entries, and copy in this prompt. Invent no further people, places, stockists, prices, metrics, or contact details beyond the single example email in the footer.
- Keep the palette to the seven measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first, then measured stylesheet values. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, delay, or easing.
- Product cards carry fictional garment names and a variant line only. No prices, sizes, stock states, or buy buttons appear anywhere, because none were recorded for this build.
- The newsletter panel and the newsletter block are inert: the email field is a labelled outline that accepts no input, and the submit label does nothing. The bag count stays at zero and the bag, login, and search labels open nothing.
- The ticker close mark and the newsletter panel close mark dismiss their own element only; dismissing one never affects the other, and neither dismissal is remembered between visits in this build.
- No banner, consent prompt, chat widget, account form, checkout, or payment step exists in this build.
- Placeholder boxes carry centred labels at partial opacity describing what would sit there, for example "Hero photograph: model in undyed linen against a warm plaster wall". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole site:

- `#FFF` — white, the principal page ground and the text colour on the black ticker strip.
- `#F5F4F0` — warm off-white, the alternate section ground for the introduction, materials, and newsletter bands.
- `#f2f2f0` — pale warm grey, raised panels, the newsletter invitation panel, and quiet card grounds.
- `#121212` — near-black, the principal text colour, the ticker strip ground, and the footer text.
- `#50453D` — warm dark brown, secondary headings, category labels, and the deepest tone inside photograph placeholders.
- `#777` — mid grey, secondary text, dates, variant lines, and inactive labels.
- `#dedede` — light warm grey, hairline rules, field outlines, and card borders.

Everything else is a colour word, never a further hex value. Photograph placeholders are described in words only: muted beige, sand, clay brown, and soft stone tones, always warmer than they are saturated. Body text is near-black on white or warm off-white; the only reversed text is white on the near-black ticker strip. Sections alternate white and warm off-white in long bands with large empty gaps, and the footer returns to white above the ever-present ticker.

Type works in two voices. The display voice is a large elegant serif with fine hairlines and a light, editorial feel, used very large for the hero wordmark and the Journal title, and large for section headings and journal entry titles. The label voice is a small uppercase sans-serif with wide letter spacing for navigation, category lists, buttons, dates, and footer links. Body copy sits between them in a light serif at a comfortable reading size, never bold, with long line spacing. Geometry is square and plain: hairline rules, rectangular photograph boxes, outlined fields and buttons, and little or no corner rounding anywhere.

## Header

A slim header sits at the top of every page on a white ground. On the left stands the wordmark "ONDINE VALE" in the elegant serif, letterspaced capitals. Across the header, in small uppercase sans-serif, run the links "Shop", "About", "Story", "Materials", "Practices", "Journal", and "SALE", followed at the right by "Search", "Login", and "Bag [0]". Only "Journal" leads anywhere in this build, to the Journal page; "Materials" and "Practices" scroll to their homepage sections, and every other label is inert text. The shop category list belongs to the header's shop area and reads, in order: "ALL", "CHAPTER 17", "CORE", "DRESSES", "TOPS", "BOTTOMS", "OUTERWEAR", "SALE" — shown as a quiet row of small capitals beneath the main links on the homepage, all inert. As the reader scrolls, the header ground deepens in background colour over 200 ms, as timed in §8A, so the bar separates gently from the page beneath it; it does not hide, shrink, or change height in any recorded way. Hovering a header link grows its hairline underline while the label colour shifts, both over 300 ms. At narrow width the link row gives way to a "Menu" button beside the centred wordmark; opening it reveals a full-width menu panel whose height, opacity, and visibility settle over 300 ms, carrying the same links stacked in reading order with a "Close" label at its head.

## Hero

The hero is a full-screen photographic placeholder filling the first viewport: a model in undyed, loose natural cloth against a warm plaster wall, soft daylight, muted beige and stone tones, labelled at partial opacity "Hero photograph: model in undyed linen against a warm plaster wall". Centred over it, in very large elegant serif capitals, stands the wordmark "ONDINE VALE" in near-black or white, whichever the placeholder tone requires for calm contrast — the recorded design sets it directly on the photograph with no panel, shadow, or scrim. On arrival a page fader covers the screen and fades out over 500 ms with an ease-in-out curve, revealing the hero beneath; the same fader breathes in and out at 500 ms when moving between the homepage and the Journal page. No headline, subheading, button, or scroll cue accompanies the hero; the wordmark and the photograph are the whole statement, and the introduction below does the explaining.

## Brand introduction

Beneath the hero, on the warm off-white ground, a centred narrow column carries the brand statement in large light serif: "Garments as small narratives, made slowly through balanced and thoughtful methods, from natural cloth to the final stitch." Beneath it, a small uppercase "Read More" link with the growing hairline underline on hover. The section is tall and mostly empty, the statement floating in generous space, so the reader slows down before the selling begins. Nothing else sits in this band: no image, no statistic, no list of values.

## Chapter 17 seasonal sale

Back on white, the heading "CHAPTER 17" stands in large serif capitals, with a short line beneath in light serif: "The seasonal chapter, reduced for a short while. Pieces from the current story, while cloth and sizes last." Two large photograph placeholders stand side by side below — the first labelled "Chapter photograph: two models in sand-coloured coats, studio light", the second labelled "Chapter photograph: folded knitwear in clay and stone tones" — with a wide gap between them and their edges aligned to the page margins. Centred beneath the pair sits an outlined rectangular button reading "SHOP NOW" in small capitals; it is inert, and hovering it shifts its label colour and underline over 300 ms like every other link. The same seasonal line travels along the bottom ticker, so the section and the strip echo one another.

## The Core Edit

The core collection section opens with the heading "The Core Edit" in large serif, followed by a paraphrased line in light serif: "A roundup of season-spanning everyday essentials in certified organic cotton, cut to be worn on repeat and kept for years." A small uppercase "Shop All" link sits near the heading, inert, with the standard underline hover. Below, a grid of product cards fills the width. Each card is a tall photograph placeholder in muted beige or brown tones with a centred label naming the garment, and beneath it a small uppercase garment name, a quieter second line, and a variant line that rests hidden and fades in on hover over 300 ms while the name lines shift their underline colour over the same 300 ms, as timed in §8A. The six fictional cards in this build are:

- "Undyed Wrap Dress" — second line "Organic cotton" — variant line "Natural / Clay".
- "Stone Wide Trouser" — second line "Organic cotton twill" — variant line "Stone / Ink".
- "Sand Long Coat" — second line "Wool and cotton" — variant line "Sand".
- "Clay Ribbed Top" — second line "Organic cotton rib" — variant line "Clay / Natural".
- "Plaster Shirt Dress" — second line "Organic cotton poplin" — variant line "Plaster / Sage".
- "Bark Pleated Skirt" — second line "Organic cotton" — variant line "Bark".

No price, size selector, stock note, or buy button appears on any card. Cards are inert; hovering is their only recorded behaviour, and at narrow width the variant line simply rests visible beneath the name, since hover does not occur there.

## Our Materials

On the warm off-white ground, the heading "Our Materials" in large serif introduces a short statement in light serif: "Only inputs drawn from nature that break down again, chosen for genuine ecological credentials rather than easy claims — cloth that returns to the earth as quietly as it came from it." A small uppercase "Read More" link follows, inert, with the standard underline hover. The band is otherwise empty: no swatches, no certification marks, no fibre percentages, and no photograph. Its emptiness is deliberate, a pause between the product grid and the practices statement.

## Our Practices

Back on white, the heading "Our Practices" in large serif introduces its statement in light serif: "Every part of a garment receives deliberate attention, from its design and cloth through to how it is made and packed, so wearing it places you inside a transparent tale that runs from source to finished item." A small uppercase "Read More" link follows, inert, with the standard underline hover. As with materials, nothing else fills the band — no workshop photograph, no maker portraits, no process diagram. The two statement sections mirror one another across their alternating grounds, and the reader passes from cloth to conduct before reaching the newsletter block.

## Newsletter block and footer

The newsletter block sits on the warm off-white ground above the footer. Its heading reads "Newsletter" in large serif, with the line "Receive 10% off your first order" in light serif beneath. Below stands a wide outlined rectangle labelled "Email address" in mid grey — an inert field outline that accepts no typing — beside an outlined "Submit" label in small capitals that does nothing when pressed; hovering the submit label fades its opacity over 300 ms, as timed in §8A. The footer itself returns to white: quiet columns of small uppercase links reading "Practices", "Contact", "Stockists", "Terms", "Sizing", "Ship / Return", "Instagram", and "Privacy", all inert text. The example contact "hello@ondinevale.example" appears in small mid-grey type, and along the bottom runs "© ONDINE VALE" in small capitals, clear of the ticker strip pinned beneath it. No payment marks, social icons, or further small print accompany the footer.

## Newsletter invitation panel

On first arrival at the homepage, a newsletter invitation panel appears over the page: a pale warm grey rectangle carrying the heading "Newsletter", the line "Receive 10% off your first order", the same inert email outline and "Submit" label as the footer block, and a small close mark in its top corner. Pressing the close mark dismisses the panel; it does not reappear during that visit, and nothing is submitted or stored. The panel's own transition is measured at 300 ms in the stylesheet, so it settles in and out over 300 ms rather than snapping, as recorded in §8A. The panel never blocks the ticker strip, and dismissing it leaves the hero exactly as it was. It does not appear on the Journal page in this build.

## Bottom ticker

A near-black strip is pinned to the bottom of the viewport on both pages, above all other content, carrying one repeated line in white small capitals: "CHAPTER 17 SEASONAL SALE IS NOW LIVE". Four copies of the line travel sideways together as a marquee, each copy running the same 80000 ms linear loop, staggered by delays of 0 ms, 20000 ms, 40000 ms, and 60000 ms so the strip is never empty and the line passes at a constant, unhurried pace, as timed in §8A. The motion never pauses on hover and never speeds up or slows down. A small white close mark sits at one end of the strip; pressing it dismisses the strip for that visit, and the footer copyright line settles into the space it leaves. Under reduced motion the strip stands still with the line shown once, centred, and the close mark still dismisses it.

## Journal page

The Journal page keeps the same header, ticker, newsletter block, and footer. Beneath the header stands the page title "Journal" in giant elegant serif, far larger than any homepage heading, left-aligned with generous space around it. Below runs a scattered, magazine-style list of nine entries in reverse date order, their photograph placeholders alternating in width and offset so the list feels assembled by hand rather than gridded. Each entry carries a small uppercase date in mid grey, a serif title, a short description in light serif, a photograph placeholder in muted tones with a centred label, and a small uppercase "Read More" link with the standard underline hover. Entry photographs appear as they are scrolled into view; no reveal timing was recorded, so they simply arrive finished. The nine fictional entries are:

- 14/03/2025 — Chapter 16, "Low Tide" — the current chapter photographed where the river meets the shore, cloth the colour of wet sand. Placeholder label: "Journal photograph: coats against a grey shoreline".
- 02/11/2024 — Chapter 15, "The Quiet Room" — a chapter shot indoors, in the pale light of an empty studio. Placeholder label: "Journal photograph: dresses in a white-walled room".
- 19/05/2024 — "Time With a Glassblower" — a meeting with a fictional glass artist in a harbour town, and a small collaboration of cloth and coloured glass. Placeholder label: "Journal photograph: hands holding amber glass beside folded cloth".
- 08/02/2024 — "Time With a Potter" — a visit to a fictional ceramicist whose mugs now sit beside the till in the studio shop. Placeholder label: "Journal photograph: stoneware mugs on linen".
- 21/09/2023 — "Time With a Herbalist" — a conversation with a fictional medical herbalist about dye plants, and a tea blended for the studio. Placeholder label: "Journal photograph: dried herbs and dyed swatches".
- 30/04/2022 — Chapter 11, "In Celebration" — a chapter made for gatherings, photographed around one long table. Placeholder label: "Journal photograph: a long table set for dinner".
- 15/10/2021 — "Time With a Painter" — a fictional artist interprets two dresses as self-portraits. Placeholder label: "Journal photograph: painted canvas beside a hanging dress".
- 06/06/2020 — "Time With an Editor" — tea and biscuits with the fictional creative director of a small studio journal. Placeholder label: "Journal photograph: teacups and proofs on a desk".
- 12/01/2019 — "Time With a Goldsmith" — a fictional jeweller whose fine chains are worn with the core edit. Placeholder label: "Journal photograph: fine gold chains on natural cloth".

Every entry link is inert; no article page exists in this build. The list ends, the newsletter block and footer follow, and the ticker keeps travelling beneath it all.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 136 animations started; on mobile, 31 started. The signature motion is the bottom ticker: four copies of the sale line on identical 80000 ms linear loops, staggered by 20000 ms steps, running at both sizes. The page fader breathes at 500 ms ease-in-out on arrival and between pages at both sizes. Everything else is a quiet 300 ms ease — link underlines, card variant lines, menu and drawer panels — with the header ground deepening over 200 ms on scroll. Fractional durations in the raw capture are interrupted reversals of the same 300 ms card transitions and are not separate timings. A first-load spinner was observed in the source observation but no rotation timing was recorded, so it is not built; images appear as they are reached with no recorded reveal timing.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Page fader | Load and page change | Full-screen overlay | Overlay fades out to reveal the page; fades in and out between pages | 500 ms | 0 ms | ease-in-out | opacity between full and none |
| Ticker marquee | Loop | Four copies of the sale line in the bottom strip | Copies travel sideways at constant pace, strip never empty | 80000 ms | 0 ms, 20000 ms, 40000 ms, 60000 ms | linear, infinite | sideways travel across the strip |
| Header ground deepen | Scroll | Header | Background colour deepens to separate the bar from the page | 200 ms | 0 ms | ease | not recorded |
| Link underline | Hover | Header, section, and journal links | Hairline underline grows as label colour shifts; visibility follows | 300 ms | 0 ms | ease | not recorded |
| Card variant reveal | Hover | Product card variant line | Variant line fades in beneath the garment name | 300 ms | 0 ms | ease | not recorded |
| Card name underline | Hover | Product card name lines | Underline colour shifts on both name lines | 300 ms | 0 ms | ease | not recorded |
| Menu panel | Click, narrow width | Full-width menu panel and its close label | Panel height settles as opacity and visibility follow | 300 ms | 0 ms | ease | not recorded |
| Drawer panel | Click | Side drawer panel | Panel height settles open or closed | 300 ms | 0 ms | ease | not recorded |
| Header label fade | Menu or drawer change | Header link groups | Link groups fade and change visibility with the panel | 300 ms | 0 ms | ease | not recorded |
| Newsletter panel | Load and close click | Invitation panel | Panel settles in on arrival and out on dismissal | 300 ms | not recorded | not recorded | not recorded |
| Submit label fade | Hover | Newsletter submit label | Label opacity shifts under the pointer | 300 ms | 0 ms | ease | not recorded |
| Ticker dismissal | Click | Bottom ticker strip | Strip leaves the viewport bottom | not recorded | not recorded | not recorded | not recorded |
| Image arrival | Scroll into viewport | Section and journal photographs | Photographs appear as they are reached, arriving finished | not recorded | not recorded | not recorded | not recorded |
| First-load spinner | Load | Loading indicator | Brief pale screen with a thin circular spinner on first arrival only | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the fader never covers the page, the ticker line stands still and centred in its strip, underlines and variant lines appear instantly, panels open and close without settling, and the header holds one ground colour.

## Responsive

Responsive behaviour was captured at two sizes only, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The same signature motion runs at both sizes: the 500 ms page fader, the four 80000 ms ticker loops with their 20000 ms stagger steps, the 200 ms header ground deepen, and the 300 ms ease panel and label transitions all started at the narrow size with identical durations and easings, and the page is considerably taller at the narrow size as sections stack. Two differences are recorded. At narrow width the header link row gives way to a "Menu" button beside the centred wordmark, opening the full-width menu panel that settles over 300 ms; and hover-only motion — link underlines, card variant reveals, card name underline shifts — does not occur at the narrow size, so variant lines rest visible there. The narrow layout itself was not visually verified beyond this animation evidence, so the stacking that follows is a build adaptation, not a claimed replica: at narrow width the hero wordmark wraps over two centred lines, the two chapter photographs stack one above the other, the product grid becomes one card per row, the statement columns run full-width, the newsletter field and submit label stack, the footer columns stack above the copyright line, and journal entries run in a single column with full-width photographs in date order. Nothing exists at one size that is absent at the other, and the ticker strip stays pinned at both.

## What does not exist

- No banner, consent prompt, chat widget, or popup other than the dismissible newsletter invitation panel.
- No video, canvas, or audio element; every photograph is a labelled placeholder box in flat muted tones.
- No working checkout, cart drawer contents, account login, search results, or payment step; "Bag [0]", "Login", and "Search" are inert labels, and the drawer motion exists only as the recorded panel settle.
- No prices, sizes, stock states, or buy buttons on any product card.
- No article pages behind the journal entries; every "Read More" link is inert.
- No working newsletter form; the email outline accepts no input and "Submit" stores nothing.
- No first-load spinner in the build, no parallax, no scroll-jacking, and no auto-advancing carousel anywhere.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build two pages — the long storefront homepage and the Journal page — sharing the header, bottom ticker, newsletter block, and footer. Use the seven measured hex values exactly as given and colour words for everything else. Set the wordmark, headings, and journal titles in a large elegant light serif, body statements in a light serif, and navigation, categories, dates, buttons, and footer links in small uppercase letter-spaced sans-serif. Render every photograph as a labelled placeholder box in muted beige and brown tones, keep the product cards price-free with fictional names and variant lines, and keep the bag, login, search, and newsletter controls inert. Implement only the recorded motion: the 500 ms ease-in-out page fader on arrival and between pages, the four 80000 ms linear ticker loops staggered by 20000 ms steps with a dismissible strip, the 200 ms header ground deepen on scroll, 300 ms ease link underlines, card variant reveals and name underline shifts on hover, 300 ms menu and drawer panel settles with their label fades, the 300 ms newsletter panel settle, and the 300 ms submit label fade. Honour reduced motion by rendering everything settled, the ticker still, and the fader absent.

## Verify

Check that the header carries the "ONDINE VALE" wordmark, the seven section links, "Search", "Login", and "Bag [0]", deepens its ground over 200 ms on scroll, and grows hairline underlines over 300 ms on hover; that the page arrives through a 500 ms ease-in-out fader into the full-screen hero placeholder with its centred wordmark; that the newsletter invitation panel appears once, settles over 300 ms, and dismisses from its close mark without submitting anything; that the introduction statement, "CHAPTER 17" with its two photographs and inert "SHOP NOW" button, "The Core Edit" with six price-free cards whose variant lines fade in over 300 ms on hover, "Our Materials", and "Our Practices" follow in order on alternating grounds; that the newsletter block and footer carry exactly their given copy including the example contact; that the black ticker strip stays pinned to the bottom with four copies of the seasonal line travelling on 80000 ms linear loops staggered by 20000 ms, and dismisses from its close mark; and that the Journal page shows its giant serif title and nine dated fictional entries with placeholder photographs and inert read-more links. At a narrow width, confirm the "Menu" button opens its panel over 300 ms, the same fader, ticker, and header timings run, variant lines rest visible, and everything stacks in reading order. Confirm no banner, working form, price, invented copy, or extra hex colour appears anywhere.
