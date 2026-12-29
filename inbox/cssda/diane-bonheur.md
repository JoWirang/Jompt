---
title: Velvet Meadow Botanical Hair and Body Care
sourceUrl: https://diane-bonheur.com
siteType: Landing Page
author: tole
tags: beauty, botanical, haircare, pink, japanese
---

# Velvet Meadow Botanical Hair and Body Care

## Role

You are a front-end developer recreating, from this specification alone, a soft, romantic, award-style single-page brand site for a fictional botanical hair-and-body care label called Velvet Meadow. The page is a long, image-led marketing homepage: a full-screen key-visual carousel, a short philosophy statement, a brand-film block, a long alternating product showcase, an organic sub-line banner, a social strip, a journal list, and a quiet footer. Everything you need is described below; do not look anything up, do not fetch real photography, and do not copy any real brand, product name, or copy. All names, sentences, and prices in this document are invented for the replica.

## Goal

Build one self-contained page that feels like a gentle Japanese beauty brand homepage: pale blush-pink fields, white cards, deep near-black serif body text, tall condensed uppercase Latin labels, and very slow, dreamy ease-out reveals as each block scrolls into view. The visitor should be able to open and close a full menu, switch a two-language toggle visually, page through hero imagery, hover product cards, open a brand-film overlay state, and read three journal entries. No checkout, no account, no search, and no real outbound destinations are required; every link is a placeholder.

## Rules

- Use only the fictional brand Velvet Meadow and the invented product and journal copy given here. Never introduce any real company, real product line, real award badge, or real social handle.
- Every image, film, and social tile is a labelled placeholder box (for example, a soft pink rectangle captioned "Hero image placeholder — model with flowing hair among petals"). Do not hotlink, generate, or embed real photography.
- Links and email addresses, where a placeholder is needed, use the .example suffix only, such as hello@velvet-meadow.example. Never use a real domain.
- Do not build a cookie banner, consent popup, age gate, newsletter modal, or chat widget. None belongs in this replica.
- Keep the palette to the measured colours in §1. Do not invent extra hex values; describe any other tint in words.
- Motion must follow the measured durations and easings in §8A. Where §8A says "not recorded", use a plain instant or default change and do not invent a millisecond figure in code comments or copy.
- The page must work with keyboard focus visible on menu, toggle, carousel, and card links, and must respect a reduced-motion preference by removing the long reveals.

# Replica Specification

## §1 Palette and type

Measured homepage palette (the only hex values allowed in the build):

- Blush pink `#f5dadf` — the signature field colour: section backgrounds, thick 2px card borders, pill outlines, and soft panels behind product imagery. This is the dominant colour of the page after white.
- White `#fff` — page base, card faces, and the clean ground that the blush panels sit on.
- Near-black `#191919` — deep panels and the darkest text blocks.
- Pure black `#000` — body text colour and hairline details.
- Hot magenta-pink `#e60e97` — the single vivid accent: small badges, active markers, and emphatic link or label states. Use it sparingly, a few square centimetres at a time.
- Pale aqua `#d7ebeb` — one cool counterpoint panel, used for a single refreshing product story so the page is not pink everywhere.
- Warm cream `#f7e8ce` — one warm counterpoint panel for a tea-scented story.

Supporting greys exist in the original for secondary text and hairlines; describe them in words as mid grey and light grey rather than adding more hex values.

Type character, described without proprietary names:

- Body and philosophy text: an elegant Japanese-style serif (a Mincho-like serif) at a semibold weight, generous letter-spacing around 0.05em, line-height comfortable for two-line statements. It should feel literary, not corporate.
- Latin display labels, product names, and navigation: a tall, narrow condensed sans-serif in uppercase with wide tracking, used for words like PRODUCTS, JOURNAL, and each product name. Headings in this face are large, light in stroke, and widely spaced.
- Small UI text, buttons, and captions: a clean geometric humanist sans-serif, regular weight, sentence case or small uppercase.
- Occasional editorial italic serif for a single romantic sub-line is acceptable, kept rare.
- Bilingual rhythm: pair a large condensed English label with a smaller local-language-style subtitle line beneath it (invented short phrases are fine; keep them generic, for example "bath essence" style descriptors in plain English if you prefer a single language). The pairing, not any specific wording, is the design device.

## §2 Header and full menu

A slim fixed header sits over the hero. Left: a small wordmark placeholder reading "Velvet Meadow" in the condensed uppercase face. Centre or right: primary links — About, Products, News, Journal — in small uppercase. Far right: a JP / EN language toggle (two text buttons separated by a slash; the active one underlined or in the magenta accent) and a hamburger control drawn as two or three thin horizontal lines.

Activating the hamburger toggles a full-screen menu overlay on a white or blush ground. Inside, links are grouped in columns: About; Products with sub-items (Bath Essence, Body Milk, Dry Shampoo, Body Mist, Shampoo and Treatment, Pillow Mist, Balm, Oil); Fragrance stories (Rose, Jasmine Blue, Night Dream Tea, Peach Tea Sorbet); News; Journal; and a sister-line entry (Cool Body Mist, Cool Body Gel, Hand Cream). Each group heading uses the condensed uppercase face; sub-items are smaller sans text. A close control returns to the page. Menu open/close is a class toggle on the page root; its exact transition timing is not recorded, so keep it simple and instant or use the standard 500ms ease from §8A for opacity only, without claiming a measured menu duration.

## §3 Hero key-visual carousel

The first viewport is a full-bleed carousel of campaign placeholder panels. Each slide is a labelled placeholder box filling the width, with a large centred title lockup placeholder (the brand name set very large in the condensed face, or a captioned box standing in for title artwork). Slides crossfade or slide one at a time; provide previous/next arrow controls as thin chevrons in circles and a row of small dot indicators, the active dot filled. Include at least five invented campaign slides, for example: a spring petal campaign, a body-milk launch, a peach-tea summer story, a night-tea sleep story, and a cool-mist summer story. A small banner strip may sit at the hero foot announcing the newest scent story, linking to the product section. Award-ribbon graphics that some beauty sites pin to the hero edge are not part of this replica; leave the edges clean.

## §4 Philosophy statement

Below the hero, on white, a centred philosophy block. A two-line serif headline, invented, for example: "The happy connection between farmlands, makers, and us." Beneath it a short paragraph in the serif face explaining, in invented words, that care at every step from ingredient to doorstep makes people and nature happier, closing with a line such as "That is the Velvet Meadow way." Keep the measure narrow, the leading generous, and the block surrounded by large white space. A small decorative placeholder of layered petals or leaves may drift at one side; it is decoration only.

## §5 Brand film block

A section headed BRAND MOVIE in the condensed uppercase face, with a wide 16:9 placeholder box captioned "Brand film placeholder — botanical fields and bottling line". A circular play button sits centred. Activating it switches to an overlay state: the page dims, a larger placeholder player appears with a close control, and any hero motion pauses. Closing returns to the page. No real video file is required; the overlay state and its open/close behaviour are the deliverable. Play/pause and fullscreen behaviours beyond the overlay toggle are not recorded.

## §6 Products showcase

The longest section, headed PRODUCTS in large condensed uppercase. It is a vertical stack of product story rows, alternating alignment. Each row pairs a large scenic placeholder background panel (blush, aqua, or cream field with a captioned product-bottle placeholder standing on it) with a text block: the product name in large condensed uppercase, a smaller subtitle line, a one-sentence invented benefit line, and a "SEE MORE" pill link with a thin blush border that fills on hover. Include these invented rows in order:

1. Bath Essence — a milky soak with rose and herb notes.
2. Body Milk and Handcare — a light lotion for after-bath softness.
3. Dry Shampoo — a refresher for second-day hair.
4. Pillow Mist — a sleep-time scent for linens.
5. Organic Hair Wax — a soft-hold styling balm.
6. Signature Oil — a finishing shine oil.
7. Rose Repair Shampoo and Treatment — damage care with a rose story.
8. Night Dream Tea — a calming tea-scented hair line.
9. Jasmine Blue Shine — repair and shine with a jasmine story, on the pale aqua panel.
10. Peach Sorbet — a limited summer scent story, on the warm cream panel.

Rows reveal on scroll with the slow fade-and-rise described in §8A. On wide screens the bottle placeholder overlaps the panel edge slightly; on narrow screens everything stacks. Prices are not shown on this homepage; do not add price tags to the rows.

## §7 Organic line, social strip, and journal

Organic line: a full-width banner panel, deeper in tone than the blush field, headed ORGANIC LINE with a small leaf-mark placeholder, one invented sentence about certified-organic ingredients, and a SEE MORE pill link.

Social strip: a section headed INSTAGRAM (as a generic label for the strip; do not link to any real account) containing a continuously drifting horizontal row of square placeholder tiles captioned as lifestyle photos. The row auto-scrolls in a slow linear loop and pauses on hover or focus. A SEE MORE link sits beneath. Tile images are placeholders only.

Journal: a section headed JOURNAL over a soft blush background with two decorative corner placeholder shapes. Three article cards in a row on desktop, stacked on mobile. Each card: a thumbnail placeholder, a small category tag (for example New or Column) with a separator and topic word, a two-line invented headline, and a "Read more" link. Invented headlines might cover a new night-scent launch, small daily sustainability habits, and a pillow-mist routine for hot nights. Cards lift or deepen their border on hover using the standard 500ms ease.

## §8 Footer

A quiet footer on white or very pale blush. Left: the wordmark placeholder and a line of small links — Corporate Information, Information Security Policy, Privacy Policy — as placeholder links. Right or below: a copyright line with an invented company name, for example "Copyright Velvet Meadow Botanics K.K. All Rights Reserved." A wide decorative placeholder strip (leaves or petals) may close the page. No newsletter form, no payment icons, no address block is required; none was part of the observed homepage footer beyond links and copyright.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Only measured rows carry numbers; anything unobserved is marked not recorded.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll into view | Section blocks, product rows, headings (reveal classes) | Fade in with a slow rise/settle of transform and opacity | 4000ms | cubic-bezier(0.010, 0.410, 0.060, 1.010) | Measured stylesheet |
| Scroll into view, staggered children | Reveal items with delay steps | Same fade/rise, delayed in 100ms steps from 0ms to at least 900ms | 4000ms plus delay | cubic-bezier(0.010, 0.410, 0.060, 1.010) | Measured stylesheet |
| Hover / state change | Links, pills, cards, menu items (standard interactive transition) | Colour, background, border, opacity, or transform change | 500ms | cubic-bezier(0.190, 1.000, 0.220, 1.000) | Measured stylesheet |
| Hover / state change, emphatic variant | Selected labels and markers | Snappier all-property change | 500ms | cubic-bezier(1.000, 0.000, 0.000, 1.000) | Measured stylesheet |
| Scroll reveal, medium variant | Secondary panels and layered decorations | Fade/rise at a medium pace | 2000ms | cubic-bezier(0.010, 0.410, 0.060, 1.010) | Measured stylesheet |
| Scroll reveal, gentle variant | Headings and text blocks | Fade/rise | 1500ms | cubic-bezier(0.190, 1.000, 0.220, 1.000) | Measured stylesheet |
| Panel crossfade | Hero-adjacent layered panels | Opacity crossfade | 1000ms | cubic-bezier(1.000, 0.000, 0.000, 1.000) | Measured stylesheet |
| Small control feedback | Dots, arrows, toggles | All-property change | 300ms | cubic-bezier(1.000, 0.000, 0.000, 1.000) | Measured stylesheet |
| Ambient loop | Small rotating ornament | Alternating rotation, infinite | 500ms per swing | ease-in-out | Measured stylesheet |
| Carousel change | Story slider panels (fade mode) | Crossfade between slides | 1000ms | ease-out quad style | Script literal |
| Social strip drift | Social tile row | Continuous linear auto-scroll loop, no pause between cycles | 4000ms per cycle step | linear | Script literal |
| Anchor jump | In-page anchor to a story section | Animated smooth scroll | 700ms | ease-out quint style | Script literal |
| Language toggle | Page-wide language fade veil | Opacity fade out after switching | 500ms | not recorded | Script literal |
| Page transition on link click | Loader veil before navigation | Veil appears after a short wait, then navigation | 900ms wait, 1300ms to navigate | not recorded | Script literal |
| Menu open/close | Full-screen menu overlay | Class toggle show/hide | not recorded | not recorded | Live impression only |
| Hero carousel autoplay interval | Hero slides | Auto-advance timing | not recorded | not recorded | Not observed |
| Brand film overlay | Film player overlay | Open/close state change | not recorded | not recorded | Live impression only |
| Pointer parallax | Layered hero decorations | Layers shift with pointer position | not recorded | not recorded | Script presence only |

Rendered capture confirmed this motion live at both desktop and mobile widths: the dominant rendered transition was the 500ms cubic-bezier(0.190, 1.000, 0.220, 1.000) change on product icons and layered decorations, alongside rendered 2000ms and 4000ms cubic-bezier(0.010, 0.410, 0.060, 1.010) reveals, a rendered 2000ms cubic-bezier(0.485, 0.020, 0.150, 0.965) panel roll, staggered delays in 100ms steps, and the 500ms alternating ornament loop. No consent, popup, loader, or spinner animation was part of the genuine motion.

## Responsive

The layout has two main modes divided at 768/769px. At 769px and above, product rows alternate side by side, journal cards sit three across, the full header links show, and hero artwork uses wide crops. At 768px and below, the header collapses to wordmark, language toggle, and hamburger; product rows stack with the panel above the text; journal cards stack; hero artwork uses tall crops; and type sizes step down while keeping the condensed uppercase labels. Additional measured breakpoints refine spacing at wider widths (around 1000px, 1050px, 1360px, and 1500px) and one mid-range band between 769px and 1050px tightens the layout; exact per-breakpoint values beyond the 768/769 divide are not recorded, so interpolate sensibly. Touch targets for arrows, dots, and pills must stay at least 40px. The social strip keeps drifting on mobile but must pause on touch-hold or focus.

## What does not exist

- No cookie or consent banner, and no popup of any kind.
- No shopping cart, checkout, price list, or buy buttons on the homepage.
- No search box, account login, or member area.
- No newsletter signup form in the footer.
- No real photography, real film, real social feed, or real outbound links; placeholders only.
- No award ribbons or third-party badges pinned to the hero.
- No chat widget, back-to-top button requirement, or sticky buy bar. If you add a back-to-top control, mark it as your own addition.
- No dark mode.

## Build

Build a single page with semantic landmarks: header, nav, main with one section per §3–§7 block, and footer. Use CSS custom properties for the seven measured colours and reuse them everywhere; do not introduce other hex values. Implement reveals with an intersection observer adding a visible class, using the 4000ms reveal transition and 100ms-step delays for staggered children, and honour reduced-motion by showing content immediately. Implement the hero carousel with buttons and dots, keyboard operable, pausing auto-advance on hover, focus, or when the film overlay is open. Implement the menu and film overlay as class toggles with focus moved into the overlay on open and returned on close, and Escape closing either. The social strip is a duplicated tile list translating linearly in a loop. All placeholder boxes carry visible captions and appropriate alt-style text for assistive technology. Keep everything in one file or a small set of files with no external requests: no webfont downloads are required if you map the three type characters to local serif, condensed, and sans stacks.

## Verify

- Header, hero, philosophy, film, ten product rows, organic banner, social strip, three journal cards, and footer all render in order at desktop and mobile widths.
- Only the seven measured hex values appear in the stylesheet; every other colour is white, black, or described grey via those values.
- Menu opens and closes, language toggle switches its active state, carousel arrows and dots change slides, film overlay opens and closes, and Escape closes overlays.
- Scroll reveals use the 4000ms measured easing with staggered delays; hovers use the 500ms measured easing; no invented millisecond values appear anywhere else.
- No real brand, product, person, or domain appears; placeholder links use .example only; every image is a captioned placeholder box.
- No cookie banner, popup, cart, search, or newsletter form exists.
- Keyboard focus is visible throughout, reduced-motion removes long reveals, and text remains readable at 390px wide without horizontal scrolling.
