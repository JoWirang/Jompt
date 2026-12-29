---
title: Plainspoken — A Brand Studio Index
sourceUrl: https://www.lovably.com
siteType: Agency & Studio
author: tole
tags: brand-studio, work-index, editorial-grid, orange-accent, serif-wordmark
---

# Plainspoken — A Brand Studio Index

## Role

You are a front-end developer building a single-page website for a fictional brand strategy and design studio called Plainspoken. The page is not a sales funnel and it is not a conventional portfolio with case-study heroes. It is a quiet, confident index: a short statement of what the studio does, followed by a long chronological grid of seventy dated entries recording work, news, and ideas across more than a decade. Every studio name, client name, project, date, and sentence in this prompt is invented for the build and must be used as written. Placeholder boxes stand in for all project imagery.

In live order: a brief full-screen orange opening cover with a small uppercase dateline and an enormous white serif wordmark; a slim sticky top bar (studio name, Information link, tiny circular back-to-top control); a tall, mostly empty masthead with headline and two paragraphs in the right half of a twelve-column grid and a small circular down-arrow at the lower left; the seventy-entry index grid; and a footer dominated by the serif wordmark at full width, clipped at its base, above a hairline and three small link columns. No contact form, newsletter, pricing, team grid, or testimonial carousel exists.

Character comes from restraint plus two loud gestures. Restraint: white ground, black text, one grotesque sans at almost a single size, hairlines instead of cards, no shadows or rounded image corners, generous masthead emptiness. Loud gestures: saturated orange flooding the cover, text selection, custom cursor, and pill highlights on hover; and the classical serif wordmark, appearing only twice — huge and white on the cover, huge and black in the footer — so it feels like a signature, not a repeated logo.

## Goal

One self-contained page that reads like a well-kept studio ledger: understand in seconds that this studio makes brands easier to understand, then wander a decade of dated entries. The grid feels archival, not promotional — image placeholder, bold headline run into a plain excerpt as one paragraph, month-and-year date, and on about half the entries a small outward link with a diagonal arrow. Motion is brief and functional: a clearing cover, a settling masthead, pill and circle controls filling orange and swelling under the pointer, a scroll-progress ring. Anything not measured rests still. Load nothing external; play no audio.

## Rules

- Use only the fictional studio, clients, projects, dates, and copy written in this prompt. Do not substitute real studios, real clients, real publications, or real places anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and focus rings.
- Type is described by character only. Do not name or load any proprietary font; use generic stacks that evoke a neutral grotesque sans for everything except the wordmark, and a classical bracketed serif for the wordmark alone.
- Motion must follow §8A exactly. Timings there are labelled by evidence: rendered capture first, then measured stylesheet values. Anything marked not recorded must rest settled — no invented parallax, staggered reveals, marquee, or page transition.
- Respect reduced-motion preferences: when reduced motion is requested, the opening cover is skipped entirely, the masthead and index appear settled, hover fills change without scaling, and nothing slides or fades.
- All links point to in-page anchors or to addresses ending in .example. The Information, Contact, and privacy links, every entry date link, and every outward entry link are inert .example links.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: split wordmark over portrait photographs, purple billboard beyond". Never use a real photograph, a stock image, or a hotlinked asset.
- No banner, popup, award badge, chat widget, or consent notice of any kind appears anywhere. In particular, build no cookie banner.
- The opening cover must never trap the reader: content beneath it must be reachable by scrolling, by keyboard, and with scripting disabled, and the cover must clear on its own without any click.
- Keep the index fully readable without hover. Hover may fill a pill or swell a circle, but no text, date, or link may exist only after a hover, a click, or a scroll-triggered reveal that could fail.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground, the sticky bar ground, text on the orange cover, and text inside a filled orange pill.
- Black #000: body text, headlines, the footer wordmark, and the filled back-to-top circle on hover.
- Signal orange #fe5000: the opening cover ground, the custom cursor at rest, the text-selection background, pill text at rest and pill fill on hover, and the down-arrow.
- Mid grey #aaa: the back-to-top circle's resting border, the quiet secondary line that replaces the masthead paragraphs on scroll, and muted footer details.
- Pale grey #f2f2f2: placeholder box fills and the faintest panel tint, used sparingly so the page stays white rather than grey.
- Amber #ed8008: a rare warm accent reserved for one or two placeholder labels or a single date; never a text colour for body copy and never a second brand colour competing with the orange.
- Contrast grey #757575: small text where the mid grey would fail contrast, notably under a prefers-contrast request, and the footer hairline at full strength.

No other colours appear: no link blue, success green, or shadow grey. Depth comes from the orange cover, black wordmark, and whitespace. Placeholder boxes use single flat palette tints with a centred label; never fake photographs, gradients, or mock interfaces.

Typography by character, two voices only. Everything except the wordmark is a neutral grotesque sans — even stroke, closed apertures, letterforms that disappear behind the words — at 15 px / 22 px with about 0.01em letter spacing on desktop. The masthead headline is the same sans, regular weight, 25 px / 35 px; never bold, uppercase, or tightly tracked. Entry headlines are body size in bold, run into the excerpt. Small text (footer, dates, outward links) is 11 px / 21 px. The dateline is uppercase, about 12 px, tracked roughly 0.2em. The wordmark alone is a classical bracketed serif, modest x-height, old-style proportions, as large as the container allows, rendered as text in a generic serif stack, never an image. Paragraphs are left-aligned with pretty wrapping, measure capped near 58 characters in the masthead.

Layout: container capped at 2000 px, 50 px side margins, twelve-column grid with 22 px gutters for masthead and footer, four-column grid with 22 px gutters for the index, sticky bar 90 px tall. Radii are fully round (pills, circles) or absent; placeholder boxes are square-cornered. Hairlines are about 0.8 px translucent grey. A custom orange circular cursor replaces the pointer and turns black over links; if that cannot be done accessibly, keep the native cursor and orange selection rather than faking a lagging follower dot.

## Opening cover

The page opens under a fixed, full-viewport cover in signal orange, above everything else, with 22 px padding at the top and sides. Inside, a twelve-column grid the height of the viewport minus one gutter holds two things only: at the top right, the uppercase dateline "Est. 2016   Northport" in white; and anchored to the bottom, spanning the full width, the wordmark "Plainspoken" in white serif at container width, its lower edge cropped by the viewport so the letterforms feel too large for the room. There is no button, no progress bar, no spinner, and no instruction to click or scroll. The cover clears by itself after load — its duration is not recorded, see §8A, so do not choreograph a timed sequence around it — revealing the sticky bar, masthead, and index already in place beneath it. On narrow screens the cover ground is black rather than orange and the wordmark shrinks to about 40 percent of the viewport width with a little space beneath it, centred low in the frame; the dateline centres as well. With scripting disabled or reduced motion requested, the cover does not appear at all and the page begins at the sticky bar.

## Sticky top bar

Beneath the cover, a sticky bar pins to the top of the viewport for the whole page: white ground, 90 px tall on desktop, vertically centred content, no visible bottom border at rest. Its twelve-column row holds three items. At the left, spanning six columns, the word "Plainspoken" in the grotesque sans at body size — deliberately plain, not the serif wordmark — linking to the top of the page. Next, spanning five columns, the single link "Information". At the far right, a tiny circular back-to-top control, 12 px across, with a 1 px mid-grey border, a white ground, and an up-arrow glyph at about 7 px inside it. A thin progress ring is drawn around that circle as a conic sweep that fills in black as the reader descends the long index, completing one full turn at the footer; the ring is decorative and must not change the control's size or label. On hover the circle fills black, its border turns black, the arrow stays white, and the whole control scales to twice its size over the measured duration in §8A; while pressed it scales to 1.8 times. The bar's text is not selectable. There is no menu button, no search, and no call-to-action in the bar at any width; on small screens the circle control is hidden and the bar is 50 px tall, leaving just the studio name and the Information link.

## Masthead

Below the bar, a masthead occupies roughly a full viewport height: a twelve-column grid about 100dvh minus 180 px tall on desktop, with 40 px of space beneath it before the index begins. The left half is intentionally empty except at its foot. The headline sits in the right half, columns seven to twelve, vertically centred in the grid: "Plainspoken makes brands easy to understand." in regular-weight grotesque at 25 px / 35 px, two or three lines, black on white. At the foot of the grid, two short paragraphs stand side by side in the right half: the first, in columns seven to nine, reads "Established in 2016, we integrate strategy, identity, and communications. Each engagement is led by a principal versed in business, culture, and design." The second, in columns ten to twelve, reads "Selected clients include Harborline Press, the Alden Museum, Fieldnotes Quarterly, Marrow & Pine, the Northport Biennale, Casa Loma Hotels, and Brightpath Health." At the lower-left foot of the grid, alone in the empty half, sits a 32 px circular down-arrow control: transparent ground, orange arrow glyph, linking down to the index. On hover it fills orange and the arrow turns white, scaling slightly, per §8A. As the reader begins to scroll, the two foot paragraphs give way to a single quiet line in mid grey spanning the same right-half width — "An evolving selection of work, news, and ideas from Plainspoken." — so the masthead signs off with a summary of what follows; the swap timing is recorded in §8A, and if it cannot be reproduced exactly, the summary line simply rests beneath the paragraphs in grey. The masthead contains no image, no client logos, and no button beyond the down-arrow.

## The index grid

The body is one long index: seventy entries, four columns on desktop, 22 px gutters, newest first, spanning roughly twelve years. No filter, search, category heading, year divider, pagination, or load-more control; the whole ledger is simply there, and its length is the point. Entries align at the top and vary in height with excerpt length, breathing unevenly like a noticeboard. No card borders, backgrounds, or shadows — image, text, and a small footer row on white, separated by gutter and an 80 px bottom margin per entry. The index anchor carries about 130 px of scroll margin so the down-arrow jump clears the sticky bar. The seventy entries cycle through the fourteen templates in the next section in order, dates descending steadily from 12.26 to near 10.14. Do not invent client names beyond the templates.

## Entry anatomy and the fourteen templates

Each entry has exactly four parts. First, a square-cornered placeholder box filling the column width, flat pale grey or a flat tint from the palette, labelled with what belongs there. Second, a caption block with 10 px margins above and below and 7 px of top padding, set as one continuous paragraph: a bold headline ending in a full stop, a space, then the excerpt in regular weight, running on without a line break between them. Third, a footer row: at the left, the date as month, dot, and two-digit year — for example "12.26" — in small text, itself a link; and on roughly half the entries, beside it, an outward link labelled "Visit" with a right-arrow glyph rotated minus 45 degrees so it points up and to the right, the pair set with an 8 px gap. A few outward links in the whole index read "Shop", "Watch", or "Read" instead of "Visit", matching their entry. Fourth, nothing: no tags, no category, no author, no share row. The fourteen templates, in order, are:

1. Placeholder: split wordmark over portrait photographs, purple billboard beyond. Headline "Split screen." Excerpt: "Identity and communications for Framehouse, a production studio founded by artists. Drawing on the studio's work in film, the logo doubles as a framing device; its two halves shift with each composition." Outward link: Visit.
2. Placeholder: two cloth-bound logo annuals on a pale surface. Headline "In good company." Excerpt: "Our identity for a textile-led interiors practice joins a collection of trademarks in a new book of marks, printed in two colours on uncoated stock." Outward link: Shop.
3. Placeholder: interwoven cream monogram on a taupe ground. Headline "Formal flourish." Excerpt: "A decorative monogram developed as part of a broader identity for an established interiors studio known for expressive rooms and a refined use of materials." Outward link: Visit.
4. Placeholder: arched doorway framing a living room and water beyond. Headline "A home is a collaboration." Excerpt: "Communications for a residential design studio, reflecting its collaborative approach to elegant, livable homes and presenting projects, people, and philosophy with warmth." No outward link.
5. Placeholder: double-height living room, looping chandelier, city view. Headline "Minimalish." Excerpt: "A website for an architecture and interiors firm working across residential, hospitality, and retail projects, described by the press with a word we have happily borrowed." Outward link: Visit.
6. Placeholder: calm wordmark and appointment card on warm white. Headline "Care, established." Excerpt: "An identity for a private mental-health practice. The system pairs an established character with the warmth of personal care, and never raises its voice." No outward link.
7. Placeholder: studio team portrait under a hand-painted sign. Headline "New year." Excerpt: "Many thanks to our clients, partners, and friends for another exciting year. Here's to the next one, and to work that explains itself." No outward link.
8. Placeholder: measured architectural drawings beside finished rooms. Headline "An architectural eye." Excerpt: "A website for an interiors practice founded by two architecture graduates who bring a five-step process to every room; the site carries that discipline forward." Outward link: Visit.
9. Placeholder: colour-swatch wordmark, each letter a different room palette. Headline "A name in full colour." Excerpt: "An identity built around a studio's distinctive use of colour, pattern, and texture. Each letter of the wordmark draws from palettes found throughout its rooms." No outward link.
10. Placeholder: vintage chairs and lamps in a lived-in gallery. Headline "Objects with a past." Excerpt: "The debut website for a gallery founded around vintage furniture and lived-in beauty, organised by maker, decade, and the stories objects carry." Outward link: Visit.
11. Placeholder: hand-drawn botanical mark beside precise type. Headline "Drawn by hand." Excerpt: "An identity pairing a hand-drawn botanical mark with a precise typographic system across print and digital, for a landscape architecture practice." No outward link.
12. Placeholder: stacked wordmark misaligning down a poster. Headline "Misbehaviour." Excerpt: "An identity for a production studio whose stacked wordmark refuses to sit straight, shifting a little further with every application." No outward link.
13. Placeholder: letterpress stationery drying on a line. Headline "Letterpress, to order." Excerpt: "A digital storefront for a studio printing stationery by hand on antique presses, bringing collections, customisation, etiquette, and ordering into one system." Outward link: Visit.
14. Placeholder: record sleeves fanned across a studio table. Headline "Albums, not algorithms." Excerpt: "Positioning and identity for an independent record label, including a tagline that says the whole strategy in three words." No outward link.

Dates descend from 12.26 through the cycles, roughly one to three entries per month, ending near 10.14; the exact date of any single entry beyond the first few is not important, but the descent must be steady and the two-digit years must decrease as the reader scrolls.

## Footer

After the last entry, a long pause: about 300 px of empty white space before the footer, so the index ends in silence. The serif wordmark "Plainspoken" returns at full container width in black, clipped at its base by about twelve percent and translated down by the same amount, descenders sinking below an invisible line. Beneath it, a full-width translucent-grey hairline with no top margin, then a twelve-column row of 11 px / 21 px text: left, spanning six columns, "© 2026 Plainspoken Studio. All rights reserved." linking to the top; middle, spanning four, "Index", "Information", "Contact" with 10 px gaps; right, spanning two and right-aligned, "Privacy Policy". About 60 px bottom padding, overflow hidden. No newsletter, social row, or address block.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are only those observed or measured; anything else is not recorded and must rest settled.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Opening cover, on load | Cover clears to reveal the page beneath; no click required | not recorded | not recorded | rendered capture recorded no cover transition |
| Sticky bar, masthead headline, down-arrow, foot paragraphs, index wrapper, on load | Rest in final position once the cover clears; no fade or slide is recorded | not recorded | not recorded | rendered capture recorded no load reveal |
| Masthead foot paragraphs to summary line, on scroll | Cross-fade between the two paragraph blocks and the grey summary line | not recorded | not recorded | stylesheet states only |
| Down-arrow and pill highlights, hover | Fill signal orange, glyph/text turns white, scale to 1.05 | 200 ms | ease | measured stylesheet |
| Down-arrow and pill highlights, pressed | Scale to 0.98 | 200 ms | ease | measured stylesheet |
| Back-to-top circle, hover | Fill black, border black, scale to 2 | 200 ms | ease | measured stylesheet |
| Back-to-top circle, pressed | Scale to 1.8 | 200 ms | ease | measured stylesheet |
| Back-to-top progress ring, on scroll | Conic sweep fills one turn across the page height | not recorded | not recorded | stylesheet states only |
| Entry date, outward link, and nav links, hover | Text colour turns signal orange; placeholder and caption do not move or zoom | instant | none | measured stylesheet; no entry transition in rendered capture |
| Text selection | Background signal orange, text white | instant | none | measured stylesheet |
| Custom cursor | Orange circle at rest, black over links and pills | instant | none | measured stylesheet |
| Anchor jumps to index and top | Browser jumps to the anchor, offset for the sticky bar | not recorded | not recorded | not recorded |

Rendered evidence: at desktop width the only started transitions were the 200 ms ease hovers on the back-to-top circle and down-arrow; at small-phone width none started, matching the hidden circle and disabled pill scaling. No load, cover, scroll-reveal, or entry-hover transition was recorded, so none may be invented.

No marquee, no parallax, no scroll-jacking, no staggered card cascade, and no hover zoom on entry imagery is recorded; do not add any of them. If a reveal cannot be reproduced from the table, the element simply rests in its final state from the start.

## Responsive

The layout is verified at desktop and small-phone widths, with stylesheet breakpoints in between; intermediate widths follow the same rules stepping down. At 1920 px and above, type steps up slightly — body 16 px / 22 px, headline 28 px / 38 px, small text 12 px — while margins stay at 50 px and the container caps at 2000 px. At 991 px and below, the masthead grid drops from twelve columns to eight, body type steps down to 12 px / 20 px with the headline at 18 px / 28 px, side margins become 40 px, the down-arrow is hidden, and index entries span two of the four columns, giving two entries per row. At 767 px and below, the sticky bar is 50 px tall, body type returns to 16 px / 23 px with the headline at 23 px / 33 px, the second masthead paragraph (the client list) is hidden so only the studio description remains, the masthead grid height shortens, the opening cover turns black with a 40 vw wordmark, and footer top padding eases to 250 px. At 479 px and below, the grid drops to four columns, side margins become 15 px, the masthead headline and paragraphs stack in the left columns at full measure, each index entry spans all four columns so entries stack one per row, the back-to-top circle is hidden, pill highlights no longer scale on hover, the dateline tracking tightens slightly, and the footer link columns stack with the copyright and menu on separate lines. Entry captions, dates, and outward links keep the same anatomy at every width; nothing is truncated, and no horizontal scrolling occurs at any width. Touch targets for the date and outward links must remain at least 24 px tall even though their text is small.

## What does not exist

No cookie or consent banner, no popup, no newsletter form, no contact form, no search, no filter or sort control, no category or year headings in the index, no pagination, no load-more button, no case-study pages, no client logo wall, no team or biography section, no pricing, no testimonials, no social-media row, no chat widget, no award badge, no video, no audio, no marquee, and no dark mode. The only navigation is the sticky bar, the down-arrow, the back-to-top circle, and the footer links. If an element is not described in this prompt, it is not on the page.

## Build

Build one self-contained page with semantic landmarks: a header for the masthead, a nav for the sticky bar, a main containing the index as a list of article entries, and a footer. Render the wordmark as styled text in a generic serif stack, the entry imagery as labelled placeholder boxes, and all icons as text glyphs (up arrow, down arrow, rotated right arrow). Use CSS custom properties for the seven palette values and the type and spacing scales so the breakpoint steps are token changes rather than rewritten rules. The opening cover is a fixed overlay that clears itself; ensure the underlying page is complete and usable if the cover never runs. Keep every link an in-page anchor or an .example address. No external fonts, images, scripts, or stylesheets are loaded.

## Verify

Check: cover shows dateline and white serif wordmark on orange, clears without a click, absent with reduced motion; sticky bar pins, circle fills and doubles on hover, progress ring completes one turn by the footer; masthead text sits in the right half, down-arrow lower left, grey summary replaces paragraphs on scroll; index holds seventy entries, four per row on desktop, two at tablet, one on a small phone, dates descending; each entry shows placeholder, run-in caption, date, and outward link where specified; footer wordmark clipped above the hairline and link columns; only seven palette hex values anywhere; no real studio, client, publication, or place name; fully readable with scripting disabled, by keyboard, and at 390 px without horizontal scrolling.
