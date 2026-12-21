---
title: Ellis Harbor — A Dark Masonry Portfolio of Product Work and Experiments
sourceUrl: https://www.dannpetty.com/
siteType: Portfolio
author: tole
tags: portfolio, product design, masonry grid, dark, experiments
---

# Ellis Harbor — A Dark Masonry Portfolio of Product Work and Experiments

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page personal portfolio for a fictional product designer, Ellis Harbor. You work from this specification alone. You do not fetch, copy, or imitate any real person's name, biography, client list, employer, venture, course, app, location, social handle, photograph, logo, or project imagery. Every person, company, client category, caption, task, figure, and contact detail in the build is invented for Ellis Harbor or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static or plainly generic treatment instead, and keep the honest label in your own comments if you note it at all.

This is not a conventional agency homepage with a hero, services, testimonials, and a footer funnel. It is one very long, dark, tile-based personal page: an introductory tile that carries the biography and small live-feeling widgets, a small number of promotional tiles, and then dozens of work and personal tiles in a masonry-style arrangement. The pleasure of the page is accumulation and browsing, not persuasion copy. Build that feeling: a dense but calm wall of rounded rectangles on a near-black ground, white text, muted multicolour placeholder imagery, and only a few loud orange, blue, or rainbow moments.

## Goal

Build one self-contained homepage that feels like the working wall of a senior product designer who has been shipping interfaces for a very long time and still treats the portfolio itself as a playground. The page opens directly on the tile wall — no loader gate, no splash, no separate navigation bar. The first tiles introduce Ellis Harbor as a founding product designer at an invented startup and a long-running freelance web and product designer, mention a habit of small experiments, and show social and email links, a location line, a local clock panel, and a small to-do list with two of five items done. Nearby tiles promote an invented screenshot utility and an invented design course priced at $149. After that, the page becomes a long masonry grid of dozens of tiles: client work, logo studies, app screens, photographs, event images, video panels, small in-tile carousels, one tall auto-scrolling image tile, one horizontal marquee strip inside a tile, and one small animated ship-scene illustration tile. A floating back-to-top button sits in a corner.

Motion is small, physical, and tile-local rather than cinematic. Images fade in quickly as they load, first on page load and then as more tiles arrive during scrolling. Hovering a work tile pops a small rollover badge or avatar-like chip up with a springy overshoot. A skeleton shimmer marks tiles that are still loading. A few tiles contain their own endless loops: a tall image slowly auto-scrolls up and down inside its frame, a label strip drifts sideways forever, and the little ship scene bobs, puffs, fires, and flashes on short loops. Column alignment shifts very slightly with page scroll. Nothing pins, nothing scroll-jacks, and the page never takes the scrollbar away from the visitor.

## Rules

- Fictionalise everything: the designer is Ellis Harbor. The startup, the screenshot utility, the course, the clients, the events, the tasks, and the town are all invented. Never use a real company, platform, league, tool, accelerator, fellowship, or social-network name as if it belonged to this person. Generic words such as "product designer", "freelance", "startup", "course", "screenshot", and "experiments" are fine.
- One page only: the tile-wall homepage. Do not build project case-study pages, an about page, a blog, a contact page, a shop, or a checkout. Tiles may open a lightbox overlay in place; links that would leave the page are inert placeholders.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, percentage counter, or enter gate: the page loads straight into the tile wall, with tiles fading in as their placeholder media resolves.
- No real photography, logos, screenshots, avatars, or video files. Every image area is a labelled placeholder media box: a flat coloured rectangle, a simple CSS-drawn shape composition, or a muted gradient panel with a short caption inside it describing what would sit there, for example "Placeholder: app screen". Never hotlink an image and never embed an external video.
- All links are inert placeholders pointing at example destinations such as `https://ellis-harbor.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@ellis-harbor.example`. Social links are plain labelled pills or circles, not real network logos or handles.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; muted tile colours, glass panels, dividers, and secondary text are derived by opacity over the listed colours, and the occasional rainbow tile is built from layered gradients of the listed orange tones plus opacity, described in words rather than new hexes.
- Typography is described by character, not by proprietary family name: a clean plain system sans for body text and labels, a large bold condensed-feeling display sans on some tiles, and a monospace stack for the clock and other small numeric readouts. No web font is loaded.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the load fade, the skeleton shimmer, the auto-scroll tile, the marquee strip, the ship-scene loops, and the scroll-linked column shift are all disabled and content is simply visible in its final state.
- Keep the page accessible despite its density: semantic landmarks, a logical heading order with one top-level heading for the designer's name or role, visible focus states on every tile control, sufficient contrast for white text on the near-black ground, alt-style captions on placeholder boxes, real buttons for carousel and lightbox controls, and a lightbox that can be closed with the keyboard and returns focus to the tile that opened it.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the clock, the lightbox, the in-tile carousels, and the back-to-top button. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Near-black `#0a0a0b` — the page background and the darkest tile grounds. The whole page sits on this colour; there is no light section anywhere.
- Charcoal panel `#191c1f` — raised dark tiles, glassy panels over imagery, the clock and to-do widgets, and the lightbox backdrop tint at high opacity.
- Mid graphite `#2e2e2e` — tile borders, skeleton placeholder blocks, muted panels, and dividers between widget rows.
- Soft silver `#ccc` — secondary text, captions, muted labels, and inactive carousel dots on dark grounds.
- Pale porcelain `#e9ebef` — primary text, bright tile panels, pill buttons with dark text, and the lightest placeholder surfaces. Treat this as the page's white.
- Signal orange `#fb651e` — the loud accent: one or two promotional tiles, active markers, the course price emphasis, and small stickers. Use it in confident but rare doses.
- Warm amber `#ff9f4c` — the softer companion accent: gradient partners for the orange, hover warmth, small highlights, and the flame and glow elements of the ship-scene tile.

Colour behaviour: near-black everywhere, porcelain text, graphite structure, silver for anything secondary. Most project tiles are muted and multicolour in spirit — achieve that with desaturated panels made from the charcoal, graphite, silver, and porcelain at varied opacities, plus the two orange tones at low opacity for warmth, rather than by introducing new hues. A small number of tiles may be pale porcelain panels with dark text, a small number may be dark glass panels, and one tile may carry a rainbow-feeling layered gradient; keep those exceptions clearly in the minority so the wall still reads dark and calm. Blue appears only as a described tint inside placeholder imagery captions or as a very low-opacity cool wash derived from the porcelain and charcoal; do not add a blue hex.

Typography, by character:

- Body and interface text: a clean plain system sans, regular weight, comfortable reading size, sentence case, porcelain on near-black. Biography text in the intro tile is short, plain, and personal rather than salesy.
- Display tile type: a large, bold, condensed-feeling sans with tight letter-spacing and tight line-height, used on a few tiles for short punchy phrases, numbers, or course and promo headlines. It should feel poster-like against the quiet body text.
- Labels and captions: small plain sans labels, often silver, sometimes uppercase with modest letter-spacing for tile categories such as client work, logo study, or event photograph.
- Numeric readouts: a monospace stack for the local clock, the photo counter in the lightbox, and any date or count, so digits do not jitter as values change.
- Buttons and pills: semibold sentence-case labels in pill shapes; porcelain pills carry near-black text, dark pills carry porcelain text with a graphite border.

Layout rhythm: a full-bleed wall with narrow outer margins, tiles separated by consistent small gutters, and rounded corners on every tile. Tile sizes vary — some square, some tall, some wide — so the wall feels collected over years rather than generated from one card template. There is no centred narrow content column and no large section padding; density is the design.

## §2 Overall structure — no navigation bar

There is no separate top navigation, header bar, menu, or footer funnel. The page is a single scrolling wall of tiles from the first pixel to the last, plus a floating back-to-top button. Do not add a logo bar, a hamburger menu, a search field, or a sign-up call to action. Orientation comes from the intro tile itself: the designer's name, role, biography, and links are the header, expressed as one tile among tiles. If you need a document outline for accessibility, use one top-level heading inside the intro tile and second-level headings for the promo tile, the course tile, and the work grid, visually styled as tile labels rather than section banners.

The wall is arranged in columns on desktop — a masonry-style flow in which tiles of different heights stack with small gutters, and the columns shift very slightly relative to one another as the page scrolls (see §8A). On a phone the wall becomes a single column of full-width tiles in the same reading order. The page is very long: the desktop wall runs to many viewport heights, and the phone wall is far longer still because every tile stacks. That length is expected and should not be trimmed to a tidy one-screen summary.

## §3 Intro tile

The first and most important tile introduces Ellis Harbor. It contains, in a calm stacked arrangement:

- The designer's name as the page's top-level heading, in bold porcelain type, followed by the role line "Founding Product Designer" — those three words are the one short functional label this specification keeps, because it is a generic job title rather than personal copy.
- A two-or-three-sentence biography in plain language: Ellis is a founding product designer at an invented early-stage software startup, and has also worked as a freelance web and product designer for more than twenty-five years. Client history is described by category only — for example consumer platforms, media brands, sports organisations, and design-tool companies — never by real company name. A second short line mentions founding an invented design-community gathering and an invented job board for designers, again without real names, and any accelerator or fellowship history is either omitted or described generically as time spent in a startup programme.
- A short experiments line, paraphrased in spirit: a sentence saying this page is also where small design and code experiments live, so some tiles are work, some are toys, and some are both.
- Social and email links as a row of small circular or pill buttons with plain text labels such as Email, Photos, Videos, and Writing, pointing at `.example` destinations. The email address shown, if any, is `hello@ellis-harbor.example`.
- A location line naming an invented town, for example "Port Sable" with a generic region, presented as a quiet silver label with a small dot or pin-shaped placeholder mark. Do not use a real city as this fictional person's home.
- A live local clock panel: a dark charcoal inset showing the current local time in monospace digits, updating once per second by script, with a small label such as "Local time". If scripting is unavailable, the panel shows a static stand-in time and remains legible.
- A small to-do list widget: five invented task rows with checkbox-style markers, exactly two of the five marked done, and a quiet summary such as "2 of 5 done". Task labels are neutral and invented — for example "Ship the icon set", "Review onboarding flow", "Book the studio visit", "Tidy the tile wall", and "Water the plants" — with the done state shown by a filled marker and silver, struck-through, or dimmed text.

The intro tile is larger than a typical work tile and may span a wider footprint in the wall. Its background is charcoal or near-black with a graphite border, so it reads as part of the wall rather than as a hero banner pasted on top of it.

## §4 Promo tile — screenshot utility

Near the top of the wall, one tile promotes an invented screenshot utility: a small tool for capturing, annotating, and sharing screen images. Give it an invented name, for example "Snipwell", a one-line paraphrased caption about grabbing a screenshot and marking it up in seconds, and a placeholder media box showing a simplified window frame with annotation marks drawn in CSS. The tile may use the signal orange as its ground or as a bold accent band, making it one of the few loud tiles near the top. A pill button labelled with a generic action such as "Try the app" points at an `.example` destination and does nothing else. Do not name a real app, a real app store, or a real price for this tile, and do not show rating stars or download counts.

## §5 Course tile

Another early tile promotes an invented design course — for example a practical course on product-design craft, portfolio presentation, or interface details — priced at $149. Show the price plainly as data, in bold display type or beside a pill button with a generic label such as "See the course". The caption is one or two paraphrased sentences about learning by rebuilding real interface details, written for the fictional course. The tile ground may be pale porcelain with near-black text, or dark with an orange price accent; either way it should stand out from the surrounding work tiles without becoming a pricing section. There is no curriculum list, no instructor biography beyond Ellis's name, no testimonial, no countdown, and no checkout. The button is an inert `.example` link.

## §6 The masonry work wall

After the intro, promo, and course tiles, the page is a long masonry-style grid of dozens of work and personal tiles. Build a representative wall of at least twenty-four tiles, and preferably more, mixing these kinds in an irregular order so no two adjacent tiles feel identical:

- Client work tiles: placeholder media boxes captioned by category, such as "Placeholder: consumer app home screen", "Placeholder: media brand article page", or "Placeholder: sports scores interface", sometimes with a small silver category label and a short invented project title.
- Logo study tiles: pale or dark panels with a simple CSS-drawn geometric mark — a circle, a bar, a quarter arc, a stacked shape — and a caption such as "Placeholder: logo study". No real wordmarks or letterforms copied from real brands; invented initials are fine.
- App screen tiles: tall phone-shaped placeholder panels inside the tile, with simplified bars and blocks suggesting interface structure, captioned "Placeholder: app screen".
- Photograph tiles: muted gradient or flat panels captioned "Placeholder: studio photograph", "Placeholder: workshop photograph", or "Placeholder: travel photograph", in varied aspect ratios.
- Event image tiles: wider panels captioned "Placeholder: community event", suggesting a room, a stage, or a crowd through abstract shapes only.
- Video tiles: still placeholder panels with a small play-shaped marker and a caption such as "Placeholder: motion study". The original wall carries many video elements — roughly twenty-seven on first load and a couple more after scrolling, lazy-loaded — but this build uses still panels only; do not embed video files, and do not claim playback. A handful of video-labelled tiles among the wall is enough to suggest the proportion.
- Carousel tiles: a few photograph tiles contain a small in-tile carousel with previous and next arrow buttons and a row of dots, one dot active. The arrows cycle the placeholder panel's caption and tint; the dots indicate position. Keep the controls small, circular, and dark-glass with porcelain glyphs.
- Tall auto-scroll tile: one tall tile contains a long placeholder image that slowly drifts upward inside its frame, pauses near the ends, and drifts back, looping forever in alternate directions (see §8A). Caption it as a long page screenshot placeholder. Other tall tiles may use the same treatment at slightly different cycle lengths so the wall does not move in lockstep.
- Marquee tile: one tile contains a horizontal strip of repeated short labels or small placeholder marks drifting sideways in a seamless loop (see §8A), like a ticker of invented client categories or tool names described generically. Edge fade masks soften both ends of the strip.
- Ship-scene tile: one small tile holds a simple animated illustration of a little ship scene drawn with CSS shapes or inline SVG — a hull that bobs, a puff of smoke that swells and settles, a bolt or spark that travels and flashes, and a flame or burst that pops. It is a playful experiment tile, captioned as such, and its four loops run continuously at their measured short durations (see §8A).
- Rollover badges: hovering or focusing many work tiles pops a small badge, sticker, or avatar-like chip up over the tile corner with a springy overshoot (see §8A). The badge carries a generic label such as "View", an invented project initial, or a small arrow. It is decorative reinforcement of the tile's clickability, not a second link.

Tiles have rounded corners, graphite hairline borders where the ground needs definition, and captions either inside the placeholder panel or as a small silver label beneath the media area. Some tiles are image-only with no caption; some carry a bold display-type phrase instead of imagery; one or two may be solid orange, pale porcelain, or rainbow-gradient statements. Keep the overall impression muted and collected: the wall should feel like years of work pinned up in one place, not like a marketing grid with equal cards.

Clicking a work, photograph, or carousel tile opens the lightbox described in §7. Tiles that are pure decoration, such as the ship scene and the marquee, need not open anything. Every clickable tile is a real button or link with an accessible name describing its placeholder content.

## §7 Lightbox overlay

Clicking a tile opens a lightbox overlay above the wall: a near-black or charcoal backdrop at high opacity, the tile's placeholder media shown large in the centre, a photo counter in monospace type such as "3 / 24", previous and next arrow buttons at the sides, and a close button in a corner. The arrows move through the wall's tiles in order, updating the large placeholder, its caption, and the counter. The close button, the Escape key, and a click on the backdrop all dismiss the overlay and return focus to the tile that opened it. The overlay is a runtime state only; it is not rendered open on page load, and there is no separate page behind it. Its opening and closing timing was not recorded, so use a plain fade or no animation at all without claiming a measured duration. While the lightbox is open, background scrolling is locked and focus stays inside the overlay.

## §8 Back-to-top button and page end

A small floating circular button sits in a bottom corner of the viewport, dark glass with a porcelain upward arrow, appearing once the visitor has scrolled into the wall and returning the page to the top when activated. Its appearance timing and scroll behaviour were not recorded as measured values, so keep the treatment plain: a simple fade or instant appearance, and a scroll that respects reduced-motion preferences by jumping instantly when that preference is set. The wall simply ends after the last tile with a modest margin; there is no footer with columns of links, no newsletter form, no legal paragraph, and no copyright block beyond, at most, a tiny silver line inside the final tile or beneath the wall naming the fictional designer and year. Do not invent a sitemap to fill the bottom of the page.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values from rendered capture and measured styles; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value. Where a rendered value and a stylesheet value differ, the rendered value wins and the row says so.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Image fade-in on load | Page load, as each image resolves | Tile images and media panels across the wall | 350ms | 0ms | ease-out | Opacity rises from about 0.35 to fully opaque, fill both. The page begins near-black and tiles arrive staggered because media loads at different times, so the whole wall takes a couple of seconds to settle even though each fade is 350ms. |
| 2 | Tile fade-in on scroll | Scrolling, as lazy tiles load | Tiles entering the wall further down the page | 350ms | 0ms | ease-out | The same fade as row 1, applied to tiles whose media resolves during scrolling. Do not add a separate rise or scale; it is an opacity fade only. |
| 3 | Skeleton shimmer | Continuous while a tile is loading | Skeleton placeholder blocks inside unresolved tiles | 1250ms per cycle, infinite | 0ms | ease-in-out | A light band sweeps across the graphite skeleton block, background position travelling from one side to the other, then loops. Once media resolves, the shimmer is replaced by the row 1 fade. Disabled under reduced motion. |
| 4 | Work-tile rollover pop | Hover or focus on a work tile | Small badge, sticker, or chip over the tile corner | 380ms | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1), fill both | The badge starts transparent, shifted down, scaled down, and slightly tilted, overshoots past its resting size, then settles. The tilt varies per tile. This is the springiest motion on the page; keep it small. |
| 5 | Rollover avatar pop | Hover or focus on a work tile | Avatar-like chip on tiles that carry one | 500ms | 60ms | cubic-bezier(0.34, 1.56, 0.64, 1), fill both | The chip drops in from above, scaled down and rotated, overshoots, and settles upright shortly after the badge in row 4. Only some tiles carry this chip. |
| 6 | Rollover overlay fade | Hover or focus on a work tile | Dark rollover overlay and its label inside the tile | 200ms opacity and 200ms visibility | 0ms | ease | The overlay and label fade in together and hide together. This runs underneath the pops in rows 4 and 5. |
| 7 | Hero-strip arrow fade | Hover or focus on a wide tile | Previous and next arrows on wide strip or carousel tiles | 160ms opacity | 0ms | ease | Arrows sit hidden or muted and reach full opacity quickly on hover or focus. On touch devices they remain visible enough to tap. |
| 8 | Carousel dot and control transition | Carousel change, hover, or focus | In-tile carousel dots and small round controls | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Covers width, background colour, and opacity: the active dot stretches into a short pill while the others stay round and muted. |
| 9 | Social button hover | Hover or focus | Circular social and email buttons in the intro tile | 250ms | 0ms | cubic-bezier(0.3, 0.7, 0.3, 1.4) for transform; ease for colour and shadow | The button lifts a few pixels and scales slightly, with a colour change. Keep the lift small and the overshoot barely perceptible. |
| 10 | Pill button filter hover | Hover or focus | Pill buttons such as the promo and course actions | 200ms | 0ms | ease | A subtle brightness or filter shift only; no movement, no colour swap. |
| 11 | Zoomable tile transform | Hover or focus | Tiles marked zoomable, typically photograph tiles | 600ms | 0ms | cubic-bezier(0.2, 0.7, 0.2, 1) | The placeholder media scales very slightly inside its rounded frame, clipped by the tile. Slow and smooth; never enough to crop the caption. |
| 12 | Tall tile auto-scroll | Continuous, from load | Long placeholder image inside a tall tile | 21000ms per cycle for the principal tile, infinite alternate; companion tall tiles use 16000ms and 22000ms cycles | 0ms | cubic-bezier(0.45, 0, 0.55, 1) | The image holds at the top briefly, drifts up until its bottom is revealed, holds, then drifts back. Rendered cycle lengths differ per tile; do not synchronise them. Paused under reduced motion, showing the top of the image. |
| 13 | Marquee label strip | Continuous, from load | Repeated label strip inside its tile | 33000ms per cycle, infinite | 0ms | linear | The strip translates sideways by half its duplicated width and loops seamlessly. The rendered cycle is slower than the stylesheet default; use 33000ms. Edge fade masks soften both ends. Stops under reduced motion. |
| 14 | Ship bob | Continuous, from load | Ship hull and smoke group in the ship-scene tile | 1300ms per cycle, infinite | 0ms | ease-in-out | The ship rises and settles a few percent of its height, like floating on small waves. |
| 15 | Smoke puff | Continuous, from load | Smoke puff in the ship-scene tile | 500ms per cycle, infinite | 0ms | ease-in-out | The puff swells horizontally and fades between softer and stronger opacity, layered over the bob in row 14. |
| 16 | Bolt travel | Continuous, from load | Bolt or spark in the ship-scene tile | 850ms per cycle, infinite | 0ms | linear | The bolt fades in, travels across the scene, and fades out near the end of each cycle. |
| 17 | Flame burst | Continuous, from load | Flame or burst in the ship-scene tile | 850ms per cycle, infinite | 0ms | ease-out | The burst stays hidden for half the cycle, pops past full size, settles, and fades, synchronised with the bolt in row 16. |
| 18 | Scroll-linked column alignment | Page scroll | The masonry columns | Not recorded as a time value; driven by scroll position | Not recorded | linear with scroll | Columns shift vertically by small, differing amounts as the page scrolls, so the wall feels loosely aligned rather than rigid. There is no millisecond duration because the scroll itself is the clock. Keep offsets tiny and disable under reduced motion. |
| 19 | Lightbox open and close | Click on a tile; close button, Escape, or backdrop | Lightbox overlay | Not recorded | Not recorded | Not recorded | Use a plain fade or instant appearance. Do not present any duration as measured. |
| 20 | Carousel slide change | Click on a carousel arrow or dot | Photograph panel inside a carousel tile | Not recorded | Not recorded | Not recorded | Only the dot transition in row 8 is measured. Change the panel plainly or with an unobtrusive crossfade that claims no measured timing. |
| 21 | Live clock tick | Continuous, once per second | Clock readout in the intro tile | Not recorded | Not recorded | Not recorded | Script-driven digit updates. No flip, roll, or fade animation is specified. |
| 22 | Video playback loops | Autoplay on load in the original wall | Video tiles | Not recorded | Not recorded | Not recorded | This build uses still placeholder panels with play markers. Do not embed video and do not claim playback behaviour. |
| 23 | Back-to-top appearance and scroll | Scroll, then click | Floating back-to-top button | Not recorded | Not recorded | Not recorded | Plain appearance and a scroll to top that becomes instant under reduced motion. |
| 24 | Text-link hover | Hover | Plain text links in the intro tile | Not recorded | Not recorded | Not recorded | No visible change is specified; keep links static or give them only a focus outline. |

General motion character: short, springy, and local. Fades are a third of a second, hovers overshoot slightly and settle, and the only long motions are the slow ambient loops inside individual tiles. There is no parallax hero, no pinned sequence, no scroll-jacking, no cursor follower, and no animated page background. The wall itself is still; the life is inside the tiles.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844. Design fluidly between and beyond them, but do not claim other sizes were checked.

- At 1440×900: the wall fills the width with narrow margins and several masonry columns; the intro tile sits early in the flow at a larger footprint; the promo and course tiles appear within the first screen or two; dozens of tiles continue for many viewport heights; hover rollovers, arrows, and zoomable tiles respond to the pointer; the back-to-top button floats in a corner.
- At 390×844: the wall becomes a single column of full-width tiles in the same order — intro first, then promo and course, then the work tiles — and the page is far longer than on desktop because nothing sits side by side. Carousel arrows and dots remain tappable, the clock and to-do widgets stack inside the intro tile, and the lightbox fills the screen with its counter and controls clear of the edges.
- Between those sizes, reduce the column count gradually in the spirit of common practice — wide multi-column, then fewer columns, then one — but treat those intermediate behaviours as sensible engineering, not as verified observations. The measured stylesheet breakpoints follow a familiar scale of roughly 40rem, 48rem, 64rem, 80rem, and 96rem; using similar steps is reasonable.
- Touch targets on the phone layout are at least 44px tall for carousel arrows, dots, social buttons, and the back-to-top button, even where the visible glyph is smaller. No horizontal scrollbar at either verified size; the marquee strip and auto-scroll images are clipped by their tiles.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, promotional ribbon, or top navigation bar of any kind.
- No intro loader, splash screen, preloader percentage, or enter gate; the wall is simply there, fading in tile by tile.
- No separate project, about, blog, contact, shop, or checkout pages; the lightbox overlay is the only secondary surface.
- No real photography, logos, screenshots, avatars, or video files; placeholder media boxes and CSS-drawn shapes only.
- No real person, employer, client, venture, app, course, town, or social-network names, and no real handles, addresses, or biographical claims.
- No working sign-up, log-in, newsletter, search, or contact form.
- No chat widget, support bubble, pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax hero, pinned scroll sequence, scroll-jacking, cursor effects, or animated page background.
- No footer sitemap, legal paragraph, or link columns.
- No external fonts, icon fonts, third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a main element containing the tile wall as a sequence of article or section tiles with labelled headings where appropriate, the intro tile first with the page's single top-level heading, and the lightbox as a dialog-style overlay after the wall. Build the masonry effect with CSS columns or a grid with varied row spans; whichever you choose, keep the reading order in the document the same as the visual order on the phone layout, keep gutters consistent, and give every tile rounded corners and a graphite hairline where needed. Style with embedded CSS using custom properties for the seven measured hex values from §1 and for the two springy easing curves that recur.

Implement the load and scroll fades by starting placeholder media at reduced opacity and transitioning to full over 350ms with ease-out as each tile is revealed, using an IntersectionObserver for tiles below the fold; content must be visible if JavaScript fails, so apply the hidden state from script rather than from CSS alone. Implement the skeleton shimmer as a moving background band over 1250ms ease-in-out infinite on unresolved tiles, removed once the tile resolves. Implement rollover badges and chips with the 380ms and 500ms springy keyframes from the Motion Table, triggered by hover and focus-within, with the 200ms overlay fade beneath them. Implement carousel dots with the 300ms width and colour transition, arrows with the 160ms fade, social buttons with the 250ms lift, pill buttons with the 200ms filter shift, and zoomable media with the 600ms transform. Implement the tall-tile auto-scroll as a translateY keyframe loop, alternate direction, at 21000ms for the principal tile and 16000ms or 22000ms for companions, with brief holds at both ends and the cubic-bezier(0.45, 0, 0.55, 1) easing. Implement the marquee as a duplicated track translating linearly over 33000ms, clipped with edge fade masks. Draw the ship scene with CSS shapes or inline SVG and run its four loops at 1300ms, 500ms, 850ms, and 850ms with the easings in the table. Implement the scroll-linked column shift, if you include it, as a tiny scroll-driven offset per column with no time-based duration, and remove it entirely under reduced motion.

Use small vanilla JavaScript for the clock (updating the monospace readout once per second), the in-tile carousels (arrow and dot controls cycling placeholder panels and updating the active dot), the lightbox (open from a tile, previous and next through the wall, counter updates, Escape and backdrop dismissal, focus trap and focus return, background scroll lock), and the back-to-top button. All placeholder media boxes are divs with a flat fill or simple shape composition from the palette, a hairline border where needed, and a centred caption. All links point to `#` anchors or `https://ellis-harbor.example/` paths; the only email shown is `hello@ellis-harbor.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the dark tile wall with no loader, banner, navigation bar, or gate, and tile media fades in over 350ms as it resolves, on load and again for lazy tiles during scrolling.
- The intro tile carries the fictional designer's name, the founding product designer role line, a category-only biography, an experiments line, labelled social and email pills, an invented town, a ticking monospace clock, and a to-do list showing exactly two of five done.
- The promo tile promotes an invented screenshot utility and the course tile shows an invented course priced at $149, both with inert `.example` actions and no real names, stores, ratings, or checkout.
- The wall holds at least twenty-four varied tiles — client work, logo studies, app screens, photographs, events, still video panels with play markers, carousels with arrows and dots, a tall auto-scroll tile, a marquee tile, and the animated ship-scene tile — all as captioned placeholder media with no external files.
- Hovering or focusing a work tile fades its overlay in over 200ms and pops its badge over 380ms with the springy easing; avatar chips follow over 500ms after a 60ms delay; carousel arrows fade over 160ms and dots transition over 300ms; social buttons lift over 250ms; zoomable media scales over 600ms.
- The tall tile auto-scrolls on its 21000ms alternate cycle, the marquee drifts on its 33000ms linear cycle, and the ship scene loops at 1300ms, 500ms, 850ms, and 850ms, all without synchronising with each other.
- Clicking a tile opens the lightbox with a large placeholder, a monospace counter, previous and next controls, and a close button; Escape and backdrop clicks dismiss it and focus returns to the tile.
- With `prefers-reduced-motion` set, fades, shimmer, auto-scroll, marquee, ship loops, and column shift are all off and every tile is simply visible.
- Only the seven measured hex values from §1 appear as brand colours; orange is rare, and most tiles stay muted on the near-black ground.
- No real person, company, client, app, course, town, or network names appear anywhere; the fictional designer is Ellis Harbor throughout, and contacts use `.example`.
- At 1440×900 the multi-column wall holds with hover states; at 390×844 everything stacks in one long column with no horizontal scrolling and touch targets of at least 44px.
- Keyboard users can reach every tile, carousel control, social pill, and the back-to-top button with a visible focus state, and the lightbox traps and returns focus correctly.
- There is no cookie banner, announcement bar, chat widget, pop-up, navigation bar, or footer sitemap anywhere in the build.
