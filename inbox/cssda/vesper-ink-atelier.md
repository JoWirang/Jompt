---
title: Vesper Ink Atelier
sourceUrl: https://www.sondertattoolondon.com/
siteType: Art, Culture & Media
author: tole
tags: tattoo, editorial, gallery, booking, artists
---

# Vesper Ink Atelier

## Role

You are a front-end developer building a single-page website for a fictional tattoo studio, Vesper Ink Atelier, in the fictional harbour town of Alderwick. Build exactly what is described; do not improve, modernise, or add anything.

## Goal

Build a quiet, editorial single-page site: illustrated tattoo-style intro cards on a dusty rose field, a hero with a huge deep-red serif wordmark over a faint grey floral line drawing and a dark-green booking button, a green studio photograph with an about paragraph, an ethos list of large words, four artist spotlights, a styles list, five flash cards, reviews, questions, selected work, a find-the-studio section, a dark-green footer, plus a Gallery second view — a dark masonry grid of tattoo photographs with two collapsed filter dropdowns and the booking button at the bottom right. The build is static: reference motions in §8A are recorded only, not animated.

## Rules

- Build only what is described in this prompt. Do not add motion, sound, video, or a working action.
- Do not build a card deck cycle, section pinning or expanding, a Gallery wipe, a flash card flip, the rolling-letter hover on the booking button, open questions, or filter dropdowns.
- Use the six hex colours listed in §1 exactly. Use no other hex colour anywhere.
- Describe type by character only. Do not use named fonts and do not load any font file.
- All brand, people, place, price and copy details are fictional; keep layout, colours, type character, spacing, timings and section order as described.
- Photos and video are labelled placeholder boxes only. Do not use any real image address.
- Email addresses and links use the `.example` domain only.
- One static page plus the Gallery as a static second view. No working booking flow; the button is visual only.

# Replica Specification

## §1 Palette and type

Palette — six measured hex values only:

- `#f7e4e8` — dusty rose, the intro field and pale rose surfaces
- `#753f49` — deep red, the hero wordmark
- `#1b3326` — dark green, the booking button, flash illustrations and footer accents
- `#00200e` — very dark green, the footer and the dark Gallery ground
- `#e6e9e7` — pale green-grey, the review cards
- `#203228` — deep green, the studio photograph panel and green flash designs

Type, described by character only:

- Huge deep-red serif display lettering for the hero wordmark, tightly tracked, filling most of the hero width.
- Large pale serif artist names behind the portraits, reading as a backdrop.
- Large serif ethos words: one dark at a time, the rest grey.
- Small plain sans-serif for labels, paragraphs, navigation and body text, generously spaced.

## §2 Intro card deck

Illustrated tattoo-style cards sit on a dusty rose field (`#f7e4e8`) at the top. Show exactly one card statically, centred, as a labelled placeholder box: "Illustrated flash card — placeholder image" — a tall portrait rectangle with a thin dark border and a short caption beneath. The deck does not cycle in the build.

## §3 Hero

The hero follows. A huge deep-red serif wordmark "VESPER" spans almost the full width in `#753f49`, over a faint grey floral line-drawing placeholder panel: "Floral line drawing — placeholder image". Below it, a dark-green (`#1b3326`) button with white lettering: "Book a Session" — its label rolls letter by letter on hover in the reference (§8A), static in the build. The header above holds the small wordmark "Vesper Ink Atelier" left, plain links "Artists", "Styles", "Flash", "Gallery", "Visit" centre, and a small dark-green "Book a Session" button right. Header links have no hover effect in the build; the bar changes colour on scroll in the reference (§8A) but stays one colour here.

## §4 Studio photograph and about

A wide green (`#203228`) studio photograph panel below the hero is a labelled placeholder box: "Studio interior photograph — placeholder image". Beside it, an about paragraph reads, in full: "Vesper Ink Atelier is a small tattoo studio in Alderwick. The studio is our canvas, and every piece is drawn for the person who will wear it. We work slowly, in one room, with four resident artists and a shelf of flash designs that change with the seasons." A small label above the paragraph reads "The Studio".

## §5 Ethos list

A list of four large serif words, one per line: "Patience", "Precision", "Pigment", "Permanence". One word is dark at a time, the rest grey, the dark word passing line to line on scroll in the reference (§8A); in the build the first word is dark. Small green (`#1b3326`) flash illustration placeholders sit in the section corners. Beneath: "Four words we work by, in every piece we make."

## §6 Artist spotlights

Four artist spotlights follow, one full panel each, in this order: Mara Ellison, Jonah Pierce, Theo Ashford, Clara June Whitfield. Each is a full-width dark section with the artist's large pale name behind a cut-out portrait placeholder box ("Portrait of Mara Ellison — placeholder image", and likewise for each). Beneath each portrait, a short paragraph describes the artist: Mara Ellison works in fine-line botanical pieces; Jonah Pierce works in bold blackwork and large-scale pieces; Theo Ashford works in soft grey shading and illustrative pieces; Clara June Whitfield works in colour realism and small detailed pieces. A small plain-text label under each paragraph reads "Resident artist — Alderwick". In the reference each panel rises and rotates slightly into place in turn as it scrolls into view (see §8A); in the build the panels do not pin, expand, or move while scrolling, and all four are shown fully expanded.

## §7 Styles list

A styles list follows: five full-width rows, large style name on the left, short description on the right: "Fine Line — delicate single-needle linework", "Blackwork — bold solid black shapes", "Illustrative — drawn, storybook-style pieces", "Realism — shaded pieces from reference photographs", "Botanical — leaves, stems and flowers". All five rows are shown expanded. The rows do not expand while scrolling; no scroll motion is built.

## §8 Flash cards

Exactly five green (`#203228`) flash panels in one row: a dagger and a heart, a woman's profile, an anatomical heart, a coiled snake, and a crescent moon with stars — each a labelled placeholder box, e.g. "Flash design — dagger and heart — placeholder image". Heading: "Flash — Ready to Wear"; line beneath: "Five designs from the studio shelf. Each one is drawn once and tattooed once." In the reference hovering a card draws a stroke around its tile and shifts its caption (see §8A); in the build the cards do not flip or move on hover. No flip is built.

## §9 Reviews

Three pale green-grey (`#e6e9e7`) review cards in a row, each with five small star marks, a short fictional review, and a fictional name and neighbourhood: "I waited three months for my appointment and it was worth every day of it." — Lena, Alderwick Old Town; "Calm room, steady hands, and the linework healed exactly as drawn." — Marcus, Alderwick Harbour; "My first tattoo. They explained everything and never rushed me once." — Priya, Alderwick North. A heading above the cards reads "Kind Words".

## §10 Questions

Four questions shown collapsed: "How do I book an appointment?", "How should I prepare for my session?", "How do I care for a new tattoo?", "Do you take walk-in clients?". Each is one plain-text line with a small plus mark at its right end. None is open or clickable; no answer text is shown.

## §11 Selected work

Heading "Selected Work", line beneath: "64 pieces in every style". Six entries, each a labelled placeholder box: "Selected work — fine-line forearm piece — placeholder image", "Selected work — blackwork back piece — placeholder image", "Selected work — illustrative sleeve piece — placeholder image", "Selected work — realism portrait piece — placeholder image", "Selected work — botanical ankle piece — placeholder image", "Selected work — colour shoulder piece — placeholder image". Shown in a simple two-column grid.

## §12 Find the studio

Heading "Find the Studio"; paragraph: "Vesper Ink Atelier sits above the old chandlery on Harbour Lane in Alderwick, two doors from the corner bakery. Walk-ins are welcome on Saturdays. Write to hello@vesperink.example to ask about a booking." A plain grey map placeholder box: "Map of Harbour Lane, Alderwick — placeholder image". No real address, phone number or map embed.

## §13 Footer

A dark-green (`#00200e`) footer: left, the wordmark "Vesper Ink Atelier" in pale lettering and "A small tattoo studio in Alderwick."; centre, plain-text links "Artists", "Styles", "Flash", "Gallery", "Visit"; right, a status line with a dot: "Studio open — Tuesday to Saturday". The status dot pulses in the reference (see §8A); in the build it is shown settled and does not pulse. A bottom line reads: "Vesper Ink Atelier — Alderwick. All work is fictional sample content." The footer holds no social links and no newsletter form.

## §14 Gallery — second view

The Gallery is a static second view below the homepage, separated by a plain divider. Heading "Gallery"; line beneath: "Work from the studio floor, in every style we tattoo." Two collapsed filter dropdowns above the grid, labelled "Style" and "Artist" with small chevrons; neither open nor clickable. Below, a dark (`#00200e`) masonry grid of eight tattoo photograph panels of varied heights, each a labelled placeholder box, e.g. "Gallery photograph — healed fine-line piece — placeholder image". The dark-green (`#1b3326`) "Book a Session" button sits at the bottom right. No page wipe runs; it is simply the next view.

## §8A Motion Table

Measured from the rendered page at desktop and mobile widths; seen-but-unmeasured motions are marked not recorded. Reference only — the static build animates none of them.

| Motion | Trigger | Timing | Verified |
|---|---|---|---|
| Booking button label rolls letter by letter, each letter rising and fading in turn | Hover on the booking button | transform 520ms and opacity 340ms per letter, cubic-bezier(0.22, 0.85, 0.3, 1), letters staggered by roughly 15–305ms | Rendered |
| Booking button text block widens as the label rolls | Hover on the booking button | width 580ms, cubic-bezier(0.22, 0.85, 0.3, 1) | Rendered |
| Header bar changes background, text and border colour into its dark state | Scroll | 450ms, cubic-bezier(0.22, 0.85, 0.3, 1) | Rendered |
| Hero heading and paragraph fade in | Page load | opacity 420ms, linear | Rendered |
| Ethos words darken letter by letter as the section scrolls | Scroll | colour and opacity 500ms per letter, cubic-bezier(0.16, 1, 0.3, 1), letters staggered | Rendered |
| Ethos corner illustrations slide into place | Scroll | transform 660ms, cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Ethos statement line fades in | Scroll | opacity 300ms, cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| Artist panels rise and rotate slightly into place, one after another | Scroll | translate and rotate 1100ms, cubic-bezier(0.625, 0.05, 0, 1), panels staggered by 90ms (0ms, 90ms, 180ms, 270ms) | Rendered |
| Artist tile shadow and overlay fade deepen | Hover on an artist tile | 620ms, cubic-bezier(0.22, 0.85, 0.3, 1) | Rendered |
| Flash card caption shifts and fades, card border colour settles | Hover on a flash card | caption translate 400ms and opacity 200ms after a 100ms delay; border colour 300ms after a 320ms delay, linear | Rendered |
| Flash tile outline stroke draws around the tile | Hover on a flash card | stroke length 1800ms, cubic-bezier(0.22, 0.85, 0.3, 1), with stroke width 1400ms, linear | Rendered |
| Footer status dot pulses | Page load, while the studio is open | 2400ms, linear, infinite | Rendered |
| Navigation menu opens and closes | Click on the menu button | 400ms, ease-in-out | Measured |
| Lightbox spinner rotates | Lightbox load | 800ms, linear, infinite | Measured |
| Intro card deck cycles, cards sliding and fading | Page load | not recorded | Not recorded |
| Style rows pin and expand gradually | Scroll | not recorded | Not recorded |
| Gallery wipe sweeps across the screen | Click on Gallery | not recorded | Not recorded |
| Flash card flip | Hover | not recorded | Not recorded |

## Responsive

Observed at desktop 1440×900 and mobile 390×844. On mobile the same sections stack in one column, the intro card sits centred, and navigation moves to a bottom bar with a toggle instead of the header links; the bar darkens on scroll at the same 450ms, the booking label still rolls, and the ethos sequence, artist panels and footer pulse still run. Tablet was not observed and is not verified. Build the desktop layout as described; at mobile width stack the sections with the bottom bar. No tablet design is claimed.

## What does not exist

- No intro deck cycling, section pinning/expanding, or Gallery wipe is built.
- No rolling-letter hover is built on the booking button, and no hover state is built on the header links.
- No flash card flip is built.
- No questions or filter dropdowns are built open.
- No real photographs or video; every photograph is a labelled placeholder box.
- No working booking flow, form, map embed, newsletter, social link, sound, or autoplay media.

## Build

- One static page plus the Gallery second view, in order §2–§14.
- Use the six hex colours from §1 exactly and no other hex colour.
- Use generic font families only (serif for display and ethos words, sans-serif for body and labels). Do not use named fonts and do not load any font file.
- Render every photograph, portrait, illustration and map as a labelled placeholder box. No real image addresses.
- Hero wordmark "VESPER": huge deep-red serif over the floral placeholder, dark-green button below.
- Four artist panels in the §6 order, large pale name behind each portrait placeholder.
- Render the five flash designs in one row and the three review cards in one row, on desktop.
- Render the questions collapsed, the filter dropdowns collapsed, and the footer status dot settled.
- Build nothing that moves: no cycling, pinning, expanding, wipe, flip, pulse, spin, rise, letter roll, stroke draw, or hover effect.

## Verify

- Check the page section by section, intro deck to Gallery.
- Confirm "VESPER", the four artist names in order, five flash designs, three reviews, and "64 pieces in every style".
- Confirm the six hex colours from §1 are the only hex colours used.
- Confirm no moving element, no open question, no open filter dropdown, and no real photograph or video appears anywhere.
- Confirm the desktop layout matches §2 through §14, the mobile layout stacks the same sections in one column with a bottom navigation bar, and no tablet layout is claimed as verified.
