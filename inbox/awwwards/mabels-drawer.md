---
title: Mabel's Drawer
sourceUrl: https://gappysfile.com/index.html
siteType: Portfolio
author: tole
tags: designer-portfolio, project-grid, line-drawing, live-clock, cursor-pill
---

# Mabel's Drawer

## Role

You are a front-end developer building a personal designer portfolio for Mabel, a fictional designer who makes websites, interactive things, and brands. Build two views in one self-contained page: a Projects homepage and an About view, switched from the top navigation. The homepage is an extremely minimal white page with faint vertical grid lines running down it: a slim top bar with a wordmark on the left, three navigation links spread across the middle and right, and a small black clock chip at the far right showing a fictional city's live time; then a large centred black line drawing of a face-like figure; then one centred sentence in a larger, light-weight sans-serif; then a dense masonry-style grid of forty-nine small project tiles separated by thin grey rules, most carrying a muted image or moving-image placeholder, a few carrying only a black circle or a plain black block; and finally a quiet footer with a copyright line, a row of plain-text social links, and one small credit line. The About view keeps the same top bar and grid lines and carries a short stack of labelled text lines — services, experience, advice, a reading-list label, and an illustrations note — above its own small footer. Every name, project title, place, and sentence on the page is fictional and comes from this prompt; nothing real is reproduced.

## Goal

The page should feel like opening a tidy drawer: white, quiet, faintly ruled like graph paper, with the work itself supplying almost all of the colour and incident. Type is a small plain sans-serif everywhere except the hero sentence, which steps up in size and drops in weight so it reads as a spoken aside rather than a headline. Black ink carries the text, the line drawing, the clock chip, and the hover pill; one bright blue appears only as the thin outline a project tile gains under the cursor; everything else is white and a ladder of greys. Motion is a reveal system rather than decoration: as tiles enter, their media frames open with a clipped wipe while the image inside settles from a slight scale, captions and labels fade and shift into place, and small interface fades — navigation opacity, the cursor-following pill, a selection marker — run much faster than the reveals. A live clock ticks once per second in the corner, the only continuously changing element on the page. Where a timing was not recorded, the element rests in its final readable state rather than performing an invented animation.

## Rules

- Use only the fictional brand, project titles, place name, and copy written in this prompt. No real brand, company, person, platform, or place name appears anywhere on the page; the social links in the footer are generic fictional labels, not real services.
- Keep colour to the measured hex values listed in the palette section, plus white and the muted placeholder tones described in words. Do not introduce further hex values anywhere, including shadows, gradients, borders, and placeholder fills; mix the measured greys at partial opacity when a tonal step is needed.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the clock beyond its one-second tick, for lazy image loading, or for switching between the two views.
- Respect reduced-motion preferences: when reduced motion is requested, show every tile, caption, and label settled and fully revealed at once, hold the cursor pill still or omit its following behaviour, and let the clock continue to tick, since it is information rather than decoration.
- All links point to in-page anchors, switch between the two views, or use addresses ending in .example. The contact address is hello@mabelsdrawer.example.
- Any tile that stands in for imagery carries a short label naming what belongs there, for example "Placeholder: muted project still, abstract shapes on a pale ground", and moving-image tiles are labelled as short silent loops.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The project titles and sentences in this prompt are fictional stand-in copy written for Mabel. Present them exactly as written, including the deliberate misspelling in two titles; do not add project descriptions, dates, client names, or claims beyond them.

# Replica Specification

## §1 Palette and type

Measured colours, recorded as a sample from the reference stylesheet; the exact role of each individual value was not pinned down beyond the families described here, and only these hex values may appear literally in the build:

- Bright blue #0d99ff: the single saturated accent, used only as the thin outline a project tile gains on hover. It never fills a background, never colours text, and never appears at rest, so its arrival under the cursor is the one colour event in the interface chrome.
- Near-black #111 and dark grey #2c2c2c: the ink family for body text, project titles, the line drawing, the clock chip fill, the cursor pill fill, and the black placeholder blocks and circles. Text sits at the darkest end; large black shapes may use the slightly softer step.
- Mid greys #555 and #8a8a8a: the secondary-text and quiet-label family, suitable for footer text, the small credit line, and any caption that should sit below the project titles in emphasis.
- Pale greys #d6d6d6 and #f2f2f2: the hairline family for the faint vertical grid lines, the thin rules separating tiles, and the pale placeholder boxes that tiles show before their imagery arrives. The vertical lines are barely-there, closer to the palest step; the tile rules are a touch firmer.

Everything else is described in words, because no further values were measured: the page ground is white; the clock chip and cursor pill carry white text on black; project imagery is muted in colour — dusty, desaturated tones rather than bright ones — and placeholder fills for that imagery are mixed from the measured greys and the blue at low opacity so no new hue enters the page. There are no gradients in the chrome, no coloured section backgrounds, and no shadows worth naming; separation is done with hairlines and white space alone.

Type is a small plain sans-serif throughout, with a clean, neutral, slightly humanist character — even stroke, open apertures, no display quirks — set at a modest size for navigation, project titles, captions, and footer alike, so the whole page speaks at one quiet volume. The single exception is the hero sentence: the same sans-serif character at a clearly larger size and a light weight, centred, with generous line spacing, reading as one calm spoken line. The wordmark is not a logo treatment; it is the same small sans-serif as the navigation, distinguished only by position. Project titles keep their written case exactly — some lower-case, some capitalised, some with a version suffix — and that irregularity is part of the design, so never normalise them to a single case style. The clock digits should be tabular so the chip does not jitter as seconds change.

## §2 Page frame and grid lines

The page is a single white column of content under a slim top bar, overlaid or underlaid with faint vertical grid lines that run the full height of the page at regular intervals, like the ruling of a sheet of graph paper. The lines are decorative structure, not borders: content crosses them freely, tiles do not snap visibly to them in any way that needs enforcing, and they stay at the palest grey so they are noticed only when looked for. Horizontal separation is sparser: thin grey rules between rows of tiles and above the footer. The overall impression is density without clutter — many small tiles, much white, everything aligned to an implied grid. There is no sidebar, no sticky call to action, and no background imagery behind the hero; the line drawing and the sentence sit directly on the white, ruled ground.

## §3 Top bar

The top bar is one slim row. On the left, the wordmark "Mabel's Drawer" in the small plain sans-serif. Across the centre and right, three navigation links spread well apart rather than clustered: "Projects", which is underlined to mark the current view, then "About", then "Contact". At the far right sits the clock chip: a small black rounded rectangle with white text reading a fictional city name and the live time, for example "Port Sable, 17:34:11", in hours, minutes, and seconds, ticking once per second. The chip is the only filled black element in the bar and reads as a small piece of instrumentation. Navigation links carry an opacity transition (see the motion table): hovering or pressing a link shifts its opacity rather than its colour or underline, and the change is subtle enough that a casual glance may register no visible difference — keep it that way and do not add underlines, backgrounds, or colour changes on hover beyond the recorded opacity behaviour. The wordmark and "Projects" show the homepage view; "About" shows the About view; "Contact" is present as a navigation item whose destination is not part of this build, so render it as a plain link to the .example contact address or as an inert item, with no form and no panel opening.

## §4 Hero line drawing

Below the top bar, centred, is a large black line drawing of a face-like figure: simple, continuous-feeling black line work on the white ground, abstract enough to read as a doodled character rather than a portrait. Draw it with plain inline vector lines — an oval-ish head contour, minimal facial marks, perhaps a small body or shoulders suggested by a few strokes — kept deliberately spare, with no fill, no colour, and no shading. It is the largest single graphic on the page and the only illustration in the chrome; everything below it is project imagery. It does not animate on load in any recorded way, does not react to the cursor, and carries no caption. Give it a text alternative naming it as a line drawing of a face-like figure. On narrow screens it scales down proportionally and stays centred; it never crops or bleeds off the edge.

## §5 Hero sentence

Directly under the drawing, centred, one sentence in the larger light-weight sans-serif: "As a designer, I work on websites, interactive things, brands. I'm a real person." Set it on one or two lines depending on width, with comfortable margins above and below so it floats in white space between the drawing and the project grid. It is the entire introduction — no subheading, no buttons, no statistics, no client logos follow it. The sentence's plainness is the point: keep the punctuation and the contraction exactly as written, and do not add a name, a location, or a call to action around it.

## §6 Projects grid — structure

Below the hero sentence begins a dense masonry-style grid of forty-nine small project tiles. Tiles vary in height according to their imagery, so columns stagger rather than forming uniform rows, but thin grey rules separate the tiles and keep the whole field feeling ruled and orderly. Most tiles carry an image or a short silent moving-image loop in muted colours; a few carry no imagery at all and instead show a plain black circle or a solid black placeholder block on white. Each tile carries its project title as a small caption in the plain sans-serif, and some tiles carry a small additional label or caption line. Imagery lazy-loads: on first scroll, tiles may appear as pale grey empty boxes or thin strips that fill in with their image after a moment of scrolling or hovering. Reproduce that behaviour gently — placeholder first, image fading or settling in as it becomes available — without inventing a timed loading animation; it is loading behaviour, not a choreographed reveal, and the recorded reveal motion in the table below is what governs how media frames open. The grid is long: the page runs to several screens of tiles before the footer, and scrolling is the primary way of browsing. There are no filters, no search, no category tabs, and no sorting control above the grid.

## §7 Projects grid — the forty-nine titles

The tiles appear in this exact order, with titles written exactly as shown, including lower-case starts, capitalised starts, version suffixes, and the deliberate misspelling in titles twenty-eight and forty-five:

1. "Lantern"
2. "defined"
3. "open note"
4. "free time"
5. "play theory"
6. "candle"
7. "tidepool"
8. "nibbles"
9. "Drawer redesign"
10. "Villa Marrow"
11. "the little fox"
12. "Puzzler"
13. "Papa"
14. "Wren"
15. "melt"
16. "The Paws House"
17. "Liliput"
18. "Rhythm Room"
19. "Jupiter"
20. "Choir"
21. "The Art of Being"
22. "Tales of the Night Sky"
23. "Zine"
24. "Roo"
25. "Cyclone"
26. "Mama"
27. "Aroma"
28. "Koffe"
29. "Bugs"
30. "The Story of Two"
31. "Uki"
32. "Stone Garden"
33. "Mabel's Drawer 2.0"
34. "Mabel's Drawer 1.0"
35. "Amoeba"
36. "Ringo"
37. "Munch"
38. "Mabel's Drawer 3.0"
39. "Lumie"
40. "Mole"
41. "Bugs 2.0"
42. "Cyclone 2.0"
43. "Pocket Pet"
44. "Choir 2.0"
45. "Koffe 2.0"
46. "The Paws House 2.0"
47. "Vampire"
48. "Roo 2.0"
49. "Tidepool 2.0"

Several titles form families across the grid — an original and one or more numbered successors scattered far apart rather than grouped — and the three self-referential drawer titles sit at positions thirty-three, thirty-four, and thirty-eight, out of numeric order. Preserve all of that exactly; do not sort, group, deduplicate, or renumber. Which specific tiles carry still images, which carry moving loops, and which carry only a black circle or block was not recorded tile by tile, so distribute those treatments plausibly across the grid: mostly muted stills, a generous minority of silent loops, and a handful of black-shape tiles, each placeholder labelled with what belongs there. No tile carries a date, a client, a category tag, or a description paragraph.

## §8 Tile hover and the cursor pill

Hovering a project tile does two things. First, the tile gains a thin bright-blue outline in the measured blue — a hairline frame, not a glow, shadow, or fill. Second, a small black pill button reading "See project" appears and follows the cursor as it moves within the tile, like a tag attached to the pointer. The pill is black with white small sans-serif text, fully rounded, and it fades in and out quickly (see the motion table) rather than popping. Moving from tile to tile keeps the pill alive and following; leaving the grid fades it away. The pill is inert in this build: clicking it navigates nowhere, opens no detail page, and shows no panel, because no project destination is part of the specification. Tile captions also respond to hover with a colour transition, shifting tone as the pointer passes — keep that shift within the measured ink and grey family. On touch devices there is no hover, so no pill and no outline appear; tiles simply sit in their resting state and tapping does nothing beyond any plain link behaviour, which is likewise inert.

## §9 Footer

At the bottom of the homepage, after the last tiles, a quiet footer in the small sans-serif. First, the line "Mabel's Drawer — © 1999-Now", keeping the playful date range exactly as written. Then a row of plain-text social links with generic fictional labels: "Photo feed", "Reading list", "E-mail", "Shot feed", "Work profile", "CV page", and "Portfolio feed". These are text links only — no icons, no logos, no buttons — pointing to .example addresses, with the e-mail link using hello@mabelsdrawer.example. Finally, one small credit line: "Lantern project for Lantern". The footer has no newsletter field, no address block, no sitemap columns, and no back-to-top control. The faint vertical grid lines continue behind it, and a thin grey rule may separate it from the grid above.

## §10 About view — heading and services

Choosing "About" in the top bar replaces the homepage with the About view: same top bar, same white ruled ground, same clock still ticking, with the underline moving to mark the current view. The view opens with the heading "About — Mabel's Drawer" in the plain sans-serif, modest in size rather than display-large. Below it, the first labelled line reads "Services — Web design / Brand / Illustration", keeping the em-dash label pattern and the slash-separated list exactly as written. The About view is a short stack of such labelled lines with generous white space between them, not a two-column layout, and it carries no portrait photograph, no biography paragraphs beyond the lines specified, and no client list.

## §11 About view — experience, advice, and lists

The remaining labelled lines follow in order. "Experience — Everything visual moves me: art, fashion, landscapes, faces. For now, design is my way of holding on to it." Then "Advice — Support the harbour library." Then a lone label, "Reading list", standing as its own line with no entries shown beneath it in this build. Then "Illustrations — Coming Soon", keeping the capitalised promise exactly as written. Each line is set in the same small plain sans-serif, label and content on one line or wrapping naturally on narrow screens, with no icons, rules, or cards between them beyond white space. Do not expand any of these lines: no service descriptions, no employment history, no illustration gallery, and no reading-list entries are part of the specification, however tempting the placeholders make it.

## §12 About view — footer

The About view ends with its own minimal footer: the single line "© 1999-Now" in the small sans-serif. It does not repeat the social-link row or the credit line from the homepage footer. Switching back via the wordmark or "Projects" returns to the homepage view with the grid as it was; the clock keeps ticking across the switch, and no transition between views was recorded, so the change is plain and immediate rather than animated.

## §13 Clock behaviour

The clock chip shows the live time for the fictional city named on it, in twenty-four-hour hours, minutes, and seconds separated by colons, updating once per second for as long as the page is open, on both views. Use a real time zone behind the fictional name so the digits are genuinely live, keep the digits tabular so the chip width never changes, and never let the chip wrap onto two lines. The tick is a plain text update with no flip, fade, or roll animation. If scripting is unavailable, the chip shows a static time rather than an empty box.

## §14 Reveal behaviour on scroll

Tiles reveal as they enter the viewport during scrolling, and the same reveal runs for the first screenful on load. The media frame of each tile opens with a clipped wipe — the frame's visible region expanding until the whole image area is shown — while the image or loop inside settles from a slightly enlarged scale down to its resting size, so the picture seems to relax into its frame as the frame opens. Neighbouring tiles stagger: their reveals start at small offsets from one another rather than all at once, in steps described in the motion table, so a row or cluster ripples gently instead of snapping in as a block. Captions and small labels fade and shift a short distance into place on a faster timing than the media. Once revealed, a tile stays revealed; scrolling back up does not hide or replay it. Reloading mid-page preserves the scroll position, and tiles already passed rest in their revealed state. The exact direction of the clip wipe and the exact starting scale were not pinned down beyond the recorded properties, so choose a clean edge-to-edge wipe and a subtle scale settle that match the timings without exaggerating either.

## §8A Motion Table

Timings below come from rendered capture first: transitions actually observed running in the page at desktop and mobile sizes, with measured stylesheet values agreeing. Durations are milliseconds. Shorter, irregular durations that appeared when a hover was interrupted mid-transition are reversals of the values below, not separate design timings, and are not listed.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- | --- |
| Media frame reveal | Tile entering the viewport, and first screenful on load | Project tile media frame | Clipped wipe: the frame's visible region expands until the whole media area is shown | 550ms | Staggered in 40ms steps across neighbouring tiles, observed from 0ms to 200ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Media settle | Same reveal as the frame | Image or silent loop inside the frame | Transform settles from a slightly enlarged scale to resting size | 700ms | Staggered with its frame, observed from 0ms to 160ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Label entrance | Tile entering the viewport | Small tile label | Fades in while shifting a short distance into place; opacity and transform run together | 300ms | 0ms | ease |
| Label colour | Pointer passing over a tile | Tile label / caption text | Colour shifts within the ink and grey family | 200ms | 0ms | ease |
| Caption entrance | Tile entering the viewport | Tile caption | Fades in while shifting a short distance into place; opacity and transform run together | 200ms | 0ms | ease |
| Navigation fade | Hover or press on a top-bar link | Wordmark and navigation links | Opacity shifts subtly; no colour or underline change | 200ms | 0ms | ease |
| Cursor pill fade | Pointer entering or leaving a tile | "See project" pill | Fades in while following the cursor; fades out on leaving the grid | 150ms | 0ms | ease |
| Selection marker fade | Selection state changing on a tile | Small selection marker | Opacity fades in or out | 150ms | 0ms | ease |
| Clock tick | Passing time | Clock chip in the top bar | Displayed time advances one second at a time, once per second; plain text update, no animated flip | 1000ms interval by observation | not recorded | not recorded |
| Lazy image loading | Scrolling or hovering on first view | Project tile imagery | Pale grey placeholder boxes or thin strips fill in with their images after a moment; loading behaviour, not a timed animation | not recorded | not recorded | not recorded |
| View switch | Choosing Projects or About | Whole page view | One view replaces the other plainly | not recorded | not recorded | not recorded |
| Hero drawing and sentence entrance | Page load | Line drawing and hero sentence | No entrance animation recorded; both rest in final state | not recorded | not recorded | not recorded |

The two reveal curves are the character of the page: the frame wipe uses a strong in-out curve that starts and ends decisively, while the media settle uses a long ease-out that lands very gently, and the settle outlasts the wipe by a small margin so the picture is still relaxing after its frame has fully opened. Interface fades, by contrast, all use the plain default ease at 150ms to 200ms and should feel instant but soft. Do not add parallax, marquee movement, magnetic buttons, page-transition wipes, or scroll-jacking; none were recorded.

## Responsive

The layout was captured at a desktop size of 1440 by 900 and a mobile size of 390 by 844, and the same reveal system ran at both: media frames wiped at 550ms, media settled at 700ms, labels and captions faded on the same timings, and navigation links kept their 200ms opacity behaviour. The page is considerably taller on mobile — roughly forty percent more scroll length — because the dense multi-column tile field narrows into fewer, wider columns while all forty-nine tiles remain. The top bar stays a single row at mobile width: wordmark on the left, the three navigation links still spread across the row, and the clock chip still at the far right, all compressed rather than collapsed into a menu button; no hamburger or drawer appears at either size. The hero drawing scales down and stays centred, the hero sentence wraps onto more lines at its larger light size, and the footer link row wraps naturally. Exact breakpoints, column counts at intermediate widths, and tile aspect ratios were not recorded, so choose sensible fluid behaviour: columns reduce gradually as width narrows, tiles keep their varied heights, hairlines and grid lines persist, and nothing overlaps or clips at any width. The cursor pill and blue outline are pointer-only and simply do not occur on touch screens.

## What does not exist

- No consent or cookie banner of any kind, and no popup, newsletter prompt, or chat widget.
- No project detail pages: the "See project" pill is inert and no tile opens anything.
- No filters, search, category tabs, sorting, or pagination above or below the grid; all forty-nine tiles live on one scrolling page.
- No contact form, booking flow, cart, checkout, or account system; "Contact" leads to no built destination.
- No testimonials, client logos, statistics, awards, or press mentions anywhere.
- No portrait photograph or biography beyond the labelled lines on the About view, and no illustration gallery behind "Illustrations — Coming Soon".
- No reading-list entries beneath the "Reading list" label.
- No audio, no sound-on media, and no full-screen video; moving tiles are short silent loops only.
- No dark mode, theme toggle, language switcher, or settings of any kind.
- No social icons; footer social links are plain text with generic fictional labels.
- No parallax, marquee, magnetic hover, custom cursor replacement, or scroll-jacking; the ordinary cursor remains visible alongside the pill.
- No entrance animation for the hero drawing or sentence, and no animated transition between the Projects and About views.

## Build

Build one self-contained page with plain HTML, CSS, and JavaScript and no external assets. Structure it as two views toggled from the top bar: the Projects homepage and the About view, sharing the top bar, the faint vertical grid lines, and the ticking clock chip. Draw the hero face-like figure with simple inline vector strokes, black on white, no fill. Lay the forty-nine tiles out as a dense masonry-style field with thin grey rules, varied tile heights, muted placeholder imagery labelled with what belongs there, a minority of silent-loop placeholders, and a handful of black-circle or black-block tiles, each captioned with its exact title in the specified order. Implement the reveal system with an intersection observer: media frames wipe open at 550ms on the recorded in-out curve with 40ms stagger steps, media settles at 700ms on the recorded ease-out curve, labels enter at 300ms, captions at 200ms, and revealed tiles stay revealed. Implement the hover pill as a fixed black pill that follows the pointer within the grid, fades at 150ms, reads "See project", and does nothing when clicked, with the hovered tile gaining the thin measured-blue outline and its label shifting colour at 200ms. Run the clock from a real time zone behind the fictional city name, updating the chip text once per second with tabular digits. Keep every colour to the seven measured hex values plus white and opacity mixes of them, keep type to one plain sans-serif character with the hero sentence larger and lighter, point every link at an in-page anchor, a view switch, or a .example address, and honour reduced-motion preferences by presenting everything settled. The footer, About lines, and all copy appear exactly as written in this prompt.

## Verify

Check the finished page against this list before calling it done. The top bar shows the wordmark, three spread navigation links with the current one underlined, and a black clock chip whose seconds advance once per second without the chip changing width. The hero shows a centred black line drawing above the exact hero sentence, larger and lighter than everything else, with nothing else in the hero. The grid contains exactly forty-nine tiles in the specified title order, misspellings and version suffixes intact, separated by thin grey rules over faint vertical grid lines, with muted placeholders, some silent-loop placeholders, and a few black-shape tiles. Scrolling reveals tiles with the 550ms clipped frame wipe and 700ms media settle, staggered in small steps, labels and captions fading in faster, and revealed tiles never hide again. Hovering a tile shows the thin blue outline and the black "See project" pill following the cursor, fading in and out at 150ms, and clicking it goes nowhere. The footer shows the exact copyright line, seven generic text links, and the credit line. The About view shows the heading and the five labelled lines exactly as written, above its single-line footer, and switching views is plain and immediate with the clock still ticking. At mobile width the bar stays one compressed row with no menu button, the grid narrows and lengthens, and no pill appears on touch. Finally, confirm that no real name, platform, or place appears anywhere, that only the seven measured hex values are used literally, that every link is an anchor, a view switch, or a .example address, and that no banner of any kind exists on the page.
