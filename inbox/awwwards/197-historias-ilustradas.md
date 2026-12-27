---
title: The 197 Portraits
sourceUrl: https://www.197historiasilustradas.com/
siteType: Art, Culture & Media
author: tole
tags: memorial-archive, illustrated-portraits, editorial-grid, monochrome, remembrance
---

# The 197 Portraits

## Role

You are a front-end developer building a one-page memorial archive for The 197 Portraits, a fictional illustrated remembrance project. The page presents 197 fictional people, each represented by one illustrated portrait placeholder and a name caption, so that a number becomes a crowd of individual lives. It is a quiet, monochrome, editorial page — closer to a printed memorial book laid out on screen than to a marketing site.

In order, the page contains: a fixed header that fades in over the content (wordmark at the left, three bracketed view links — [ Grid ], [ List ], [ Gallery ] — centred on desktop, an "About the Project" link at the right, and a "Menu" button on mobile instead); a full-screen introductory sequence on a pale ground showing three centred statements in turn, with a bracketed [ Skip ] control near the bottom; a slim toolbar row under the header with "Filters [+]" at the left and "Search" at the right; the portrait grid itself, 197 portrait cards with name captions filling the rest of the viewport, which assembles itself after the introduction; and a fixed language switcher, "ES / EN", at the bottom-right corner. The List, Gallery and About destinations exist as labelled links only in this build; the single page being built is the Grid view with its introduction.

Treat the subject with restraint. Every name, portrait and biographical detail in this prompt is fictional and invented for the build. Do not substitute real people's names, real events, real places or real organisations anywhere. The tone is remembrance, not spectacle: no dramatic imagery, no calls to action, no donation buttons, no social sharing prompts.

Add nothing beyond this specification: no sorting controls, no map, no timeline widget, no newsletter form, no comments, no account area and no second built page. The only working interactions are skipping or completing the introduction, the bracketed link hover fills, the Filters and Search controls opening their simple panels, the mobile menu button opening a simple overlay list of the same four links, and the inert language labels. There is no form that submits anywhere; search filters the visible names in place only.

## Goal

One self-contained page that feels like pale paper and black ink: a near-white ground, near-black text, greys for captions and hairlines, and no accent colour at all. All type is one clean sans-serif at small sizes — the design's power comes from repetition and number, 197 portraits in a regular grid, not from large headlines. The introduction is three short centred sentences and then the number itself, "197", before the portraits gather into place. Motion is slow and deliberate where it was measured: link fills sweep in 300 ms, the header fades over 1000 ms, portrait cards move to their grid positions over 1000 ms, and name captions fade in over 1600 ms, detailed in §8A. Where a duration is not recorded, do not invent one. Every portrait is a labelled placeholder panel, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional project name, statements and portrait names written in this prompt. Do not substitute real names, real portraits or real historical details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Placeholder portraits use only those greys.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean sans-serif stack throughout, with tabular numerals for the count and card numbers.
- Motion must follow §8A, whose timings come from rendered capture in both viewports, measured stylesheet values and measured script literals. Anything not listed is not recorded and must rest settled — no invented fades, slides, parallax or reveals.
- The introduction must never trap the visitor: the [ Skip ] control is visible from the first moment, the sequence completes on its own, and with scripting disabled the grid is simply present and readable with no overlay covering it.
- Respect reduced-motion preferences: when reduced motion is requested, skip the introduction entirely, show the grid settled and fully opaque at once, and remove all transitions.
- All links point to in-page anchors or to addresses ending in .example. The contact address, where one is needed in the mobile menu overlay footer, is hello@the197portraits.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: illustrated portrait, head and shoulders, ink and wash".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Keep the count consistent everywhere it repeats: 197 portraits, numbered 001 to 197, in the introduction, the wordmark and the grid.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground behind the grid, the header text where it sits over dark portrait areas, and the link hover fill.
- Pale paper #fafafa: the full-screen introduction ground, very slightly warmer and darker than the page white.
- Near-black #171717: the primary text colour — statements, captions, wordmark.
- Black #000: selection background, the [ Skip ] hover fill, and the darkest placeholder portrait tones.
- Mid grey #737373: muted secondary text and quiet labels.
- Light grey #acacac: faint caption details and placeholder portrait mid-tones.
- Hairline grey #d4d4d4: hairline dividers, card placeholder grounds and placeholder portrait light tones.

No other colours appear: no red, no sepia, no gold, no blue. The portraits themselves, represented here by grey placeholder panels, are the only place colour would ever live in a finished version; the interface around them is strictly monochrome.

Typography by character: one clean, neutral sans-serif throughout — even stroke, open apertures, no display face anywhere. Almost everything is small: header links, introduction statements, captions and the language switcher all sit at about 13 px with about 130% line height and slightly tight letter spacing, header and link labels in uppercase. The introduction statements are centred, set at the same small size, constrained to a measure of roughly 54 characters so each statement reads as a short paragraph floating in a large pale field. The number "197" in the third introduction statement and in the wordmark uses tabular numerals so digits align. There is no large headline type on the page at all; hierarchy comes from position, repetition and whitespace. Captions under portraits are the same small sans, name in near-black, any secondary detail in mid grey.

Layout character: generous global side padding (about 16 px, stepping up to about 24 px on very wide screens), a fixed header about one line tall with about 16 px vertical padding, and a regular portrait grid filling the width below it. Corners are square everywhere — no border radius on cards, panels or controls. Favour calm, regular spacing over decoration; the grid should feel like a wall of small framed portraits in a quiet room.

## Fixed header

The header is fixed to the top edge, full width, above everything else, with the global side padding and about 16 px of vertical padding. It begins transparent over the introduction and fades in over 1000 ms once the grid is revealed; its text uses a difference blend so it stays legible over both pale ground and darker portrait panels — in practice, near-black text on the pale ground that inverts where a dark panel passes beneath. On desktop it is a three-column row: at the left the wordmark, "197" in tabular numerals followed by "Illustrated Portraits" (the words after the number may hide on narrow widths, leaving just "197"); centred, the three bracketed view links "[ Grid ]", "[ List ]" and "[ Gallery ]" in uppercase small sans, the current view, Grid, underlined with a small offset; at the right, the "About the Project" link in the same uppercase style without brackets. On mobile the centred links and the About link disappear and a single "Menu" button sits at the right; pressing it opens a plain full-screen pale overlay listing the same four destinations — Grid, List, Gallery, About the Project — as large quiet text links with a "Close" control, plus the contact address hello@the197portraits.example in mid grey at the foot of the overlay. The List, Gallery and About links point to .example addresses and do not build further pages. The header carries no logo image, no search icon and no other controls.

Bracketed link treatment, used for the three view links, the [ Skip ] control and the language labels: the label sits between a "[" and a "]" glyph with a small gap, the label itself padded slightly, and on hover a solid fill sweeps in from the left behind the label over 300 ms — white fill with black text in the header and language switcher, black fill with white text for [ Skip ] on the pale introduction ground. The current view and current language are underlined instead of filled, and their fill does not sweep. Pressing a link briefly reduces its opacity. Nothing scales, lifts or casts a shadow.

## Introduction sequence

On first load, before the grid, a full-screen pale panel (#fafafa) covers the viewport. Centred in it, one at a time, three statements appear in the small centred sans, each constrained to about 54 characters measure, words kept whole as they reveal:

1. "Between the 1970s and 1980s, two neighbouring countries endured years that left a deep mark on their societies."
2. "To remember is to bring back to life; because only what is not forgotten stays alive." — set across two lines, breaking after the semicolon.
3. "197" — the number alone, tabular numerals, with a little space after it, as if a count of names is about to follow.

Near the bottom of the panel, centred and well clear of the statement, sits the bracketed "[ Skip ]" control in uppercase small sans. It is present and usable from the first moment. The statements reveal word by word in masked lines (timing in §8A where recorded); when the third statement has rested briefly, or immediately when Skip is pressed, the pale panel clears and the portrait grid assembles beneath the fading-in header. The introduction plays once per load and never loops. With scripting disabled, or under reduced-motion preferences, there is no panel and no sequence: the grid is simply there. Do not add a progress bar, percentage counter, logo animation or sound to the introduction.

## Portrait grid

Below the header sits a slim fixed toolbar row, about 80 px from the top, with the global side padding and the same difference-blend treatment as the header, fading in over 1000 ms with it: "Filters [+]" in uppercase small sans at the left and "Search" in the same style at the right. Pressing Filters opens a simple pale panel listing eight fictional theme filters as quiet checkbox rows — "With rhythm", "From inside", "From outside", "Of love", "Of the neighbourhood", "From midfield", "Fine line", "For the new world" — with a count line reading "197 works found" that updates as filters are chosen; pressing Search opens a single text field labelled "Search a work" that narrows the visible portraits by name as the visitor types. Both panels close with the same control that opened them, sit above the grid without dimming it into a modal, and never navigate anywhere.

The main content is a field of 197 portrait cards filling the remaining viewport inside the global side padding — the whole grid fits one screen height with no page scroll, like a wall of small framed portraits seen all at once. Each card is a name caption directly above one portrait placeholder panel: the person's fictional name in very small sans, about 10–11 px, single line, never wrapping, in near-black, with the card's number, 001 to 197, in mid grey tabular numerals; beneath it a square-cornered grey panel in hairline grey with a mid-grey label such as "Placeholder: illustrated portrait, head and shoulders, ink and wash". Portrait panels vary modestly in size and aspect ratio across the field — mostly upright portrait ratios, some squarer, a few wider — and their positions form a loose, gathered arrangement rather than a machined table, while captions stay attached to their own portrait. There are no card borders, shadows, rounded corners, badges or buttons on the cards; a card is a name and a portrait, nothing else. Cards are inert links to .example addresses in this build.

How the grid arrives matters and is specified in §8A: after the introduction, portrait cards first appear scattered, then move to their final positions over 1000 ms, and the name captions fade in over 1600 ms, so the visitor first sees a crowd of faces and only afterwards reads who they are. Once settled, the field is still and fits the viewport: there is no page scroll, no parallax and no further reveals. There is no footer section, no closing statement and no call to action — the field of portraits, the toolbar and the fixed language switcher are the whole page.

The 197 fictional names are generated deterministically so every build matches: combine the 197 combinations of the following first names and family names in order — first names cycle through Ana, Bruno, Carmen, Diego, Elena, Federico, Gabriela, Hugo, Inés, Jorge, Laura, Martín, Natalia, Óscar, Paula, Rafael, Silvia, Tomás, Valeria, Andrés, Beatriz, Carlos, Daniela, Eduardo, Fernanda, Gonzalo, Helena, Ignacio, Julia, Leandro, Mariana, Nicolás, Olivia, Pablo, Renata, Santiago, Teresa, Ulises, Verónica, Walter — and family names advance one step each time the first-name list completes a cycle, through Almeida, Barrios, Cabrera, Duarte, Espinoza, Ferreira, Giménez, Herrera, Iglesias, Juárez, Kessler, Larrañaga, Méndez, Navarro, Olivera, Pereira, Quintana, Rojas, Sosa, Techera, Urrutia, Varela, Wolf, Xavier, Yáñez, Zabala, Acuña, Benítez, Corvalán, Delgado, Etcheverry, Fontana, Gallardo, Huertas, Ibarra, Jordán, Krause, Lezama, Maldonado, Nogueira. Card 001 is therefore "Ana Almeida", card 002 "Bruno Almeida", and so on through the cycles, ending at card 197. These names are invented for this build; do not replace them with real people's names, and do not add ages, dates, places or biographies to the captions — name and number only.

## Language switcher

Fixed at the bottom-right corner, above the grid, with the same difference-blend treatment as the header, sits the language switcher in uppercase small sans: "ES", a "/" separator, and "EN", each label using the bracketed-link hover fill without the bracket glyphs. The current language is underlined; the other is a plain inert link to an .example address. It stays in place while the grid scrolls beneath it and never expands into a menu. On very wide screens it steps slightly further from the corner. Nothing else is fixed to the bottom of the page: no back-to-top button, no progress bar, no floating action.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 recorded 703 animation and transition events on desktop (493 started) and 227 on mobile (219 started), with the full grid loaded in both viewports at exactly one viewport tall (900 px desktop, 844 px mobile). Measured stylesheet values agree with the rendered families: a 300 ms fill sweep with a strong ease-out curve on bracketed links, a 1000 ms header opacity fade, a 500 ms opacity transition on header navigation, a 1600 ms caption opacity fade, and 200 ms page-level fade transitions. Rendered events are dominated by exactly 197 caption opacity transitions at 1600 ms in both viewports and, on desktop, 197 card position transitions at 1000 ms; measured script literals add that cards appear first in shuffled order at short random intervals, with captions switched on partway through the assembly. Rows below state only what those rendered events, the measured stylesheet and the measured script literals support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Introduction statements reveal | Page load, in sequence | Three centred statements on the pale panel, word by word in masked lines | 1100 ms | not recorded | cubic-bezier(0.33, 0, 0, 1) | Rendered capture started masked-line transform transitions at 1100 ms with this curve in both viewports, matching the word-mask reveal. Reveal each statement gently and rest it fully readable; never leave a statement half-masked. |
| 2 | Skip introduction | Pressing [ Skip ] | Pale introduction panel | not recorded | 0 ms | not recorded | Skip is available from the first moment and clears the panel immediately, going straight to the grid assembly or the settled grid. No exit timing was recorded; an instant clear is acceptable. |
| 3 | Portrait cards appear scattered | Introduction ends or is skipped | 197 portrait cards | instant appearance per card | from about 500 ms, then short random intervals of about 60–140 ms per card in shuffled order | not recorded | Measured script literals: cards switch visible one by one in shuffled order at random 60–140 ms steps. Apply as plain appearances; no fade or scale per card was recorded. |
| 4 | Cards move to final positions | Immediately after appearing | 197 portrait cards | 1000 ms | small random offset per card, exact steps not recorded | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture started 197 card position transitions at 1000 ms on desktop. Cards travel from scattered positions to their final places in the field and rest still; keep it smooth, never bouncy. |
| 5 | Name captions fade in | During the card flight | Caption under each portrait | 1600 ms | switched on about 900 ms into the flight | not recorded | Stylesheet measures a 1600 ms opacity transition on captions, held invisible until the grid is ready. Faces first, names after; captions rest fully opaque. |
| 6 | Header fades in | Grid reveal | Fixed header | 1000 ms | 0 ms | not recorded | Stylesheet measures a 1000 ms opacity transition; the header starts transparent over the introduction. Navigation inside it carries a 500 ms opacity transition. |
| 7 | Bracketed link fill sweep | Hover and focus | Fill behind [ Grid ] / [ List ] / [ Gallery ], [ Skip ] and language labels | 300 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet-measured: fill scales from 0 to full width from the left origin over 300 ms with a strong ease-out; text colour flips with it. Current view and language stay underlined with no sweep. |
| 8 | Link press feedback | Pressing a link | Wordmark and bracketed links | 200 ms | 0 ms | not recorded | Stylesheet measures 200 ms transitions on the wordmark and a reduced opacity while pressed. A plain dip; nothing moves. |
| 9 | Page-level fade | Navigating between views | Whole page | 200 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Stylesheet measures 200 ms fade-out and fade-in keyframes with this curve for view changes. In this single-page build it applies, if at all, to opening and closing the mobile menu overlay; otherwise omit. |
| 10 | Mobile menu overlay | Pressing Menu and Close | Full-screen overlay list | not recorded | not recorded | not recorded | No overlay timing was recorded. Show and hide it plainly, or with the 200 ms page fade above; invent no slide or stagger. |
| 11 | Filters and Search panels | Pressing Filters [+] or Search | Toolbar panels above the grid | not recorded | not recorded | not recorded | The controls exist in the rendered page; panel opening timing was not recorded. Show and hide the panels plainly, updating the "197 works found" count and visible portraits in place. |
| 12 | Card hover | Hover over a portrait card | Portrait panel and caption | not recorded | not recorded | not recorded | No card hover effect is specified from measurement. Cards rest still; do not add zoom, lift or caption swaps. |

No other motion exists in this specification. There is no marquee, no counting-up numbers, no accordion animation, no carousel and no scroll-jacking. Anything not listed above rests in its final state from the moment the page loads, and under reduced-motion preferences the introduction is skipped and every transition above settles at once with the grid fully visible.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 and mobile 390 × 844 — with stylesheet steps at about 640 px, 768 px, 1024 px, 1280 px and 1536 px, but layout was not screenshot-inspected at intermediate widths, so only the two ends are specified.

At wide widths: the three-column fixed header with wordmark left, bracketed view links centred and About the Project right; global side padding about 16 px, stepping to about 24 px on very wide screens; the introduction statements centred at about 54 characters measure; the toolbar row under the header and the portrait field filling the remaining viewport height with no page scroll; the language switcher fixed at the bottom-right.

At narrow widths: the header collapses to wordmark (number only, or number plus shortened words) at the left and a Menu button at the right, opening the full-screen overlay list; the second introduction statement uses a narrower measure of about 35 characters; the portrait field reflows into fewer, wider positions so each portrait and its 10–11 px caption stays legible within the viewport, captions never colliding with neighbouring cards; the language switcher remains fixed at the bottom-right, clear of the last row's captions. Nothing scrolls horizontally, tap targets for Menu, Skip and the language labels stay comfortably large, and the count, names and numbering are identical at every width. The build may choose its own breakpoint values as long as no width breaks, overlaps or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal, toast or newsletter prompt. The introduction panel and the mobile menu overlay are the only overlays, and the introduction can always be skipped.
- No sorting, alphabetical index, timeline or map on the grid page; the only finding aids are the Filters panel and the Search field in the toolbar.
- No biographies, ages, dates, places, quotations or stories on the cards — portrait placeholder, fictional name and number only.
- No donation button, merchandise, ticket link, social sharing buttons or follow prompts.
- No footer section, closing statement or call to action below the grid.
- No working form, file input or submit button; every control except Skip and the mobile menu toggle is an inert placeholder link, and the language switcher does not rebuild the page.
- No carousel, slideshow, lightbox or enlarged portrait view in this build.
- No embedded video, audio, map or social feed; all portrait imagery is labelled placeholder panels.
- No marquee, parallax, scroll-jacking, counting-up statistics or scroll-triggered reveals beyond §8A.
- No accent colour, dark mode or theme toggle; the page is pale-ground monochrome at all times.
- No real people's names, real portraits, real places, real organisations or real contact details anywhere; every name is the fictional one generated in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the introduction sequence, the skip control, the grid assembly, the header fade and the mobile menu toggle; with scripting disabled the header, grid and language switcher must still read correctly with no overlay covering them. Load no external fonts, images, scripts or stylesheets. Use a generic clean sans-serif stack throughout, tabular numerals for counts, and only the seven measured hex values; never write any other colour as hex. Render every portrait area as a labelled placeholder panel in hairline grey with a mid-grey label, square corners everywhere, and generate the 197 fictional names exactly by the deterministic cycle specified in the Portrait grid section. Keep the three introduction statements, the count and all labels exactly as written in this prompt. Honour reduced-motion preferences by skipping the introduction and settling everything immediately. Make sure the page is fully readable even if the introduction never runs.

## Verify

Check the finished page against this list before calling it done:

- On load, the pale introduction shows the three centred statements in order, ending with "197", with a working [ Skip ] control visible from the first moment; skipping or finishing clears the panel and never traps the visitor.
- The fixed header fades in over the grid: wordmark left, [ Grid ] underlined, [ List ] and [ Gallery ] centred, About the Project right on desktop; Menu button and full-screen overlay list on mobile.
- Exactly 197 portrait cards appear, numbered 001 to 197, each a fictional name caption in 10–11 px above a square-cornered grey placeholder panel with a label, names generated by the specified cycle (card 001 "Ana Almeida"), with its number in mid grey.
- Cards appear scattered, move to their final positions over 1000 ms, and captions fade in over 1600 ms; once settled the field fits one viewport height with no page scroll.
- The toolbar shows "Filters [+]" and "Search"; Filters lists the eight fictional themes with the "197 works found" count, and Search narrows visible portraits by name in place.
- Bracketed links sweep their fill in from the left over 300 ms on hover, white fill in the header, black fill for [ Skip ]; current view and current language stay underlined.
- The language switcher "ES / EN" stays fixed at the bottom-right at all widths and scroll positions.
- The palette is only the seven measured hex values, all type is the small clean sans, and there is no accent colour anywhere.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling, no overlap and no clipped captions.
- Under reduced-motion preferences, and with scripting disabled, the grid is immediately present, settled and fully readable with no introduction panel.
- No banner, popup, chat widget, form, embedded media, footer or external request exists anywhere on the page, and every address ends in .example.
