---
title: Marigold Table Vegetarian Kitchen
sourceUrl: https://restaurantebaobab.com/
siteType: Food & Drink
author: tole
tags: vegetarian-restaurant, collage, colour-panels, carousel, reservations
---

# Marigold Table Vegetarian Kitchen

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional vegetarian restaurant called Marigold Table. Work to award-site standard: the page is a playful, poster-like collage, not a conventional restaurant brochure. Flat colour fields change as the visitor scrolls, a centred serif headline stays pinned while it fades, food photographs and hand-drawn-feeling illustrations are scattered at absolute positions like stickers on a noticeboard, and the navigation lives in the corners of the viewport rather than in a tidy top bar. Every name, dish, address, phone number, date, and sentence below is invented for this build; do not substitute any real restaurant, person, place, or copy.

## Goal

Build one long homepage in four full-height chapters over fixed colour backgrounds — coral, butter yellow, periwinkle, then coral again for the location chapter — preceded by a hidden full-screen reservations curtain that drops down when requested. Chapter one carries corner navigation, a pinned centred headline, and two autoplaying crossfading photo carousels offset from each other. Chapters two and three are scattered collages of labelled placeholder illustrations and short manifesto paragraphs around another pinned headline each. Chapter four is a map placeholder beside a double-bordered card with address and opening hours, with transport notes underneath. A fixed ink-navy action bar rises into view only as the visitor reaches the end of the page. On narrow screens the whole collage system is replaced by a simpler stacked sequence of giant serif menu words and a full-width photo carousel. The visitor should feel colour first, then appetite, then the practical details.

## Rules

- Fictional content only. Use the invented names and copy in this specification exactly. Contact addresses use the `.example` domain, for example `hello@marigoldtable.example`. Links that leave the page point to `https://marigoldtable.example/` placeholders or to in-page anchors; the phone number is the invented `555 014 228` and is a `tel:` link.
- Media is never real photography, illustration, or maps. Every image area is a labelled placeholder box: a flat panel in a palette colour with a small caption such as `[ Dish photograph — placeholder ]`, a subtle diagonal hatch or dot pattern, and the correct aspect ratio from §4–§6. Where this specification says a placeholder "crossfades" or "swaps on hover", animate its opacity or pattern so the timing can be judged; never load external media.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind, even as decoration.
- Palette discipline: the seven measured values in §1 are the entire palette. No gradients, no shadows except the faintest scrim needed for text legibility over a placeholder, and no additional hues for icons, borders, or states.
- Motion is measured, not decorative. Use only the durations, easings, and thresholds in the §8A Motion Table, and keep each row's evidence label in a code comment. Anything listed as not recorded must not be given an invented timing; leave it static or reuse the nearest measured row and say so in a comment.
- Respect `prefers-reduced-motion`: stop both carousels on their first slide, remove pinning and background crossfades (show each chapter on its own colour), stop the rotating badge, and make the reservations curtain appear and disappear instantly.
- Keyboard and touch parity: corner navigation, social icons, collage links, the reservations curtain and its close control, and footer actions are real links or buttons with a visible focus ring. Nothing important is hover-only; the hover caption on collage pieces must also appear on focus. The curtain traps focus while open and closes with Escape.
- One page only. Menu, tasting-menu, and location items scroll to chapters on this page or point to `.example` placeholders, not separate routes.
- Screen-reader honesty: each pinned headline is a real heading read once; placeholder boxes carry their caption as accessible text or are hidden with an adjacent description; the date-and-temperature corner note is plain text, not an image.

# Replica Specification

## §1 Palette and type

Measured palette, seven values and no others:

- Ink navy `#221A43` — primary text on light panels, the fixed footer action bar, the double border of the location card, and the background of the reservations curtain.
- Coral panel `#F8906D` — the fixed background of chapter one and of the location chapter, and the mobile opening panel.
- Coral text `#F9906C` — text and links on the ink curtain, and small accent headings; a near-twin of the coral panel, kept distinct because both were measured.
- Butter `#F7C56E` — the fixed background of chapter two and the mobile tasting-menu panel.
- Periwinkle `#B2B8D2` — the fixed background of chapter three.
- Cream `#F2EEEB` — the page background behind everything, visible before the colour fields paint and around the location chapter.
- White `#FFFFFF` — footer action-bar text, captions on darker placeholders, and small highlights.

Type has two voices. Headlines use an elegant old-style serif with high stroke contrast, tight letter-spacing at large sizes, and a slightly hand-set feel; it carries the pinned chapter headlines, the reservations curtain titles, the mobile giant words, and the location card headings. Everything else uses a clean geometric-humanist sans: light weight for paragraphs and curtain details, regular for navigation, bold for the footer action bar. Small labels are uppercase sans with wide letter-spacing. Measured sizes to honour: corner navigation and legal links at about 34px on desktop; pinned headlines scale with viewport width (see §3); curtain titles about 65px desktop and 44px small, with 20px / 14px detail lines; location headings 38px with 21–25px body; footer actions 21px desktop, 19px small; collage paragraph text scales with viewport width from a 15px base at a 1000px-wide design canvas; mobile giant words up to about 135px for the short word and 60px for the long word, with 14px uppercase eyebrow labels above them. Line-height is generous for paragraphs (about 1.3) and tight for display serif (about 0.65–1.0).

## §2 Page shell, fixed colour fields, and rotating badge

The page background is cream. Behind the scrolling content sit four fixed, full-viewport colour fields stacked in order: coral, butter, periwinkle, coral. Only the topmost visible field shows; as each chapter's anchor passes the top of the viewport, the field above fades out over the next one (motion row M5), so the whole screen changes colour without any panel edges ever being visible. Chapters themselves are transparent and at least one viewport tall; the location chapter is one viewport tall minus the footer bar height. Content is centred in a stage at most 1920px wide.

A circular badge placeholder — a ring of invented lettering around a small sprout mark, drawn as inline SVG or a labelled disc — sits fixed near the top of the viewport, offset toward one side, scaled to about 0.8, above the colour fields but below the reservations curtain. It rotates in direct proportion to scroll position (motion row M7): a slow, continuous turn with no easing and no independent animation. On mobile a smaller version, scaled to about 0.4, sits at the top corner of the opening panel; it is hidden in short landscape viewports. The badge is decorative and hidden from assistive technology, with the restaurant name available as real text in the navigation and footer.

The whole page fades in on load (motion row M1). There is no preloader, no intro gate, and no scroll-jacking: scrolling is native throughout, and pinning affects only the headlines and colour fields described below.

## §3 Corner navigation and pinned headlines

Desktop navigation is written into the corners of chapter one, not into a bar. A top row, absolutely positioned across the full width with about 0.5em by 1em padding at 34px, holds three items: "Our menu" at the left, "Bookings & takeaway" centred, and "Tasting menu" at the right. A bottom row at the same size holds three small social/location icon links at the left (photo-sharing, social, and map-pin glyphs drawn as simple inline SVG) and, at the right, a quiet date-and-weather note in invented form, for example "Sunday 14 June. 21°C". The note is static text in this build; do not fetch weather. Every text link carries the expanding underline described in §7.

Each of the first three chapters has one centred serif headline, positioned over the collage stage and pinned while its chapter scrolls past, fading from full opacity to zero across most of that travel (motion row M6). The headlines are:

1. "Vegetarian cooking, no dogma, no fuss." — with a hand-drawn underline flourish beneath the middle of the line.
2. "Healthy, tasty, and a little bit cheeky." — with a shorter underline flourish.
3. "A gentle little revolution." — with a hand-drawn circle flourish looping around part of the line instead of an underline.

Headline size and width scale linearly with viewport width from a 1000px design canvas (base font-size 55 units, widths about 390, 260, and 390 units respectively), capped at a 1920px canvas, and the flourish scales with it. Below desktop widths the pinned headlines and collages are not shown at all; the mobile sequence in §9 replaces them. The flourishes are inline SVG strokes in ink navy, drawn once, with no draw-on animation recorded — keep them static.

## §4 Chapter one — coral, twin carousels

Chapter one is exactly one viewport tall over the coral field, with the corner navigation of §3 and headline one pinned over it. Two photo carousels sit on the stage at absolute positions, both crossfading automatically with no arrows, no dots, no dragging, and no pause on hover or focus:

- A wide carousel, lower-left of centre, about 420 units wide on the design canvas with a 3:2 aspect ratio, holding sixteen placeholder slides labelled `[ Dining room photograph 1 — placeholder ]` through `…16`.
- A narrower carousel, upper-right, about 248 units wide with a roughly 1.49:1 aspect ratio, holding twenty-two placeholder slides labelled `[ Dish photograph 1 — placeholder ]` through `…22`. This second carousel does not run on its own clock: it advances about two seconds after the first carousel begins each change, so the two fades chase each other around the stage (motion rows M2–M3).

Slides crossfade by opacity only; there is no sliding, scaling, or Ken Burns drift. Placeholder slides should differ enough in pattern or caption that the crossfade is visible, while staying inside the palette. The carousels are decorative in aggregate: give the region one accessible description ("A rotating set of dining-room and dish photographs") and hide individual slide captions from assistive technology, or pause rotation when a screen reader is detected — but do not add visible controls, because none exist in the design.

## §5 Chapter two — butter collage

Chapter two scrolls over the butter field, headline two pinned and fading above a scattered collage. Six illustration placeholders and two short paragraphs are absolutely positioned on the design canvas (positions scale with viewport width; the stage height follows a fixed ratio of about 0.82 of its width). In reading order, with approximate canvas positions (left/top in units of the 1000-wide canvas) and aspect ratios:

- `[ Tomato illustration — placeholder ]`, left 348, top 40, width 258, ratio about 1.38:1.
- `[ Smoothie illustration — placeholder ]`, left 691, top 81, width 246, ratio about 1.34:1, carrying a white hover caption (see §7).
- `[ Wine bottle illustration — placeholder ]`, left 40, top 250, width 282, ratio about 2.78:1, wide and low.
- `[ Kitchen team illustration — placeholder ]`, left 71, top 406, width 203, square.
- `[ Still life illustration — placeholder ]`, left 338, top 548, width 250, ratio about 1.38:1.
- `[ Plated dish illustration — placeholder ]`, left 662, top 520, width 223, near square, with a white hover caption.
- Paragraph at left 80, top 65, width 210: "At Marigold Table we believe vegetarian cooking is inviting, surprising, nourishing, and pleasurable for absolutely everyone."
- Paragraph at left 705, top 330, width 225: "True to how we see the world, we choose organic and fair-trade produce, small makers, local growers, and a lighter footprint on the place we live."

Paragraph text is ink navy, light sans, scaling from the 15-unit base. The collage pieces overlap the headline's airspace but never its text; keep generous negative space so the chapter reads as stickers on butter-yellow paper. Nothing in the collage moves on scroll beyond the pinned headline fade and the background colour change; no parallax was recorded, so add none.

## §6 Chapter three — periwinkle collage

Chapter three repeats the collage system over the periwinkle field, headline three pinned and fading, its circle flourish looping near the top of the line. Five illustration placeholders and three paragraphs, same scaling rules:

- `[ Sun illustration — placeholder ]`, left 208, top −57 (bleeding off the top of the stage), width 180, ratio about 1.10:1.
- `[ Takeaway bag illustration — placeholder ]`, left 710, top −38, width 240, ratio about 0.78:1, tall.
- `[ Garden illustration — placeholder ]`, left 0, top −25, width 270, ratio about 0.62:1, the tallest piece, anchored to the left edge.
- `[ Checked tablecloth illustration — placeholder ]`, left 400, top 425, width 320, ratio about 1.38:1, with an ink-navy hover caption.
- `[ Journal illustration — placeholder ]`, left 765, top 438, width 142, square, and a link to `https://marigoldtable.example/journal`. This piece swaps to a second labelled state, `[ Journal illustration, hover state — placeholder ]`, while hovered or focused, and swaps back on leave (motion row M9).
- Paragraph at left 448, top 33, width 230: "Roots in the sky and feet in the soil: Marigold Table is a meeting place for people who like their food honest and their evenings unhurried."
- Paragraph at left 78, top 560, width 240: "We want the room to wake up your senses — flavours and colours that feed you and, with luck, send you home inspired."
- Paragraph at left 760, top 310, width 155: "Everything from our kitchen is also available to take away."

As in chapter two, the only scroll-driven motion is the headline pin-and-fade and the colour-field crossfade behind it.

## §7 Link underlines and hover captions

Two hover treatments cover the whole page, both measured:

- Expanding underline: text links (corner navigation, legal links, curtain links) carry a 1px underline in the current text colour that grows from the centre outward while fading in, and retracts the same way on leave (motion row M8). It is a pseudo-element, never a border, so text does not shift.
- Collage hover caption: collage pieces that carry a caption reveal a centred, underlined label over the placeholder on hover or focus, fading in and out (motion row M10). Invented captions: "Today's smoothie" on the smoothie piece, "From the pass" on the plated dish, and "Set for lunch" on the tablecloth. Pieces without a caption do nothing on hover.

Icon links have no recorded hover animation; keep them static apart from the focus ring. Buttons and links never scale, lift, or change colour on hover in this design — restraint is the point.

## §8 Reservations curtain

"Bookings & takeaway" in the top corner row, and the same item in the footer bar, open a full-screen curtain: an ink-navy panel, at least one viewport tall, fixed above everything, that drops down from above the viewport with a slight overshoot settle, and retracts upward the same way when closed (motion row M4). Content is centred, in coral text, in two stacked blocks, each a large serif title with a small asterisk-like flourish beside it and light sans detail lines beneath:

- Title "Book a table", details: "Reserve online" (link to `https://marigoldtable.example/book`) "or call 555 014 228, mornings 10:00–14:00 and afternoons 16:00–17:30."
- Title "Take me home", details: "Order for delivery at" "Marigold Courier" (link to `https://marigoldtable.example/courier`) "and we'll bring it to your door (lunches daily, evenings Thursday to Saturday)." Then a second line: "Or call 555 014 228 and collect from the restaurant."

A large phone number, `555 014 228`, sits beneath the blocks as its own link. A close control sits in a corner: an × glyph on desktop, the word "Back" on small screens. Clicking anywhere on the page behind the curtain, pressing Escape, or choosing an in-page anchor closes it. While closed, the curtain is fully off-canvas and inert — not focusable, not announced. The curtain is the only overlay on the page; there is no separate booking form, calendar, or payment step in this build.

## §8A Motion Table

Evidence hierarchy: CDP rendered events first, then measured CSS, then JavaScript literals, then live impression. Each row is labelled with its source. Durations are milliseconds unless stated as scroll proportions.

| Row | Element / trigger | Effect | Duration / easing | Source |
| --- | --- | --- | --- | --- |
| M1 | Whole page, on load | Body opacity fades in | 250ms, ease-in | CDP rendered (both viewports) |
| M2 | Chapter-one carousels, autoplay | Slide crossfade by opacity, infinite loop, no controls, no pause on hover/focus | 1000ms fade, ease; 3000ms between changes | CDP rendered + JS literal |
| M3 | Second carousel, chasing the first | Advances about 2000ms after the first carousel starts changing | 2000ms delay, then M2 fade | JS literal |
| M4 | Reservations curtain, open / close | Drops from above viewport with slight overshoot (to about 1em past rest, settling back); retracts upward with matching overshoot | 1000ms, ease-out, forwards | CDP rendered + measured CSS keyframes |
| M5 | Fixed colour fields, chapter anchor leaves top of viewport | Upper colour field fades out over the next, pinned across the chapter's travel | Scroll-proportional over 100% of viewport height, linear | JS literal |
| M6 | Pinned chapter headlines, chapter scrolls past | Headline pinned, opacity 1 → 0 across the travel | Scroll-proportional over 90% of viewport height, linear | JS literal |
| M7 | Circular badge, scrolling | Rotation proportional to scroll: angle in radians = scrollTop / (100 × π) | Continuous, no easing | JS literal |
| M8 | Text links, hover / focus | Centre-out underline grows (left/right) while fading in; retracts on leave | 300ms, ease-in-out, all three properties | CDP rendered + measured CSS |
| M9 | Journal collage piece, hover / focus | Placeholder swaps to its hover state; swaps back on leave; initial state restored about 1000ms after load | Swap is instant; no transition recorded | JS literal |
| M10 | Captioned collage pieces, hover / focus | Centred underlined caption fades in / out | 300ms, ease-in-out, opacity only | Measured CSS |
| M11 | Anchor links (location, chapters) | Smooth scroll to target | 1000ms, default swing easing | JS literal |
| M12 | Fixed footer action bar, scrolling near page end | Bar rises from below in direct proportion to the last stretch of scroll, then rests flush | Scroll-proportional, no easing | JS literal |
| M13 | Curtain close control, on load | Small transform transition as the control is inserted | 200ms, linear | CDP rendered |
| M14 | Social share strip (not on homepage, see What does not exist) | Curtain-up reveal with overshoot | 800ms, ease-in-out | Measured CSS; rendered only off-homepage, so excluded from this build's behaviour |
| M15 | Headline flourishes, collage pieces, icons | Any entrance, parallax, or idle motion | Not recorded — keep static | Not recorded |

Notes on the evidence: the desktop capture rendered the carousel crossfades, the underline transitions, and the curtain dropping and retracting; the mobile capture rendered the page fade and the mobile carousel crossfade before navigation left the homepage, so mobile-specific motion beyond M1–M2 rests on the measured CSS and JS literals, and is labelled as such. Scroll-proportional rows M5–M7 and M12 produce no discrete animation events, so their absence from the rendered capture is expected, not a contradiction.

## §9 Location chapter, legal row, and footer bar

The final chapter sits over coral again, one viewport tall minus the footer bar. A centred stage holds two columns. On the right, wider column: a map placeholder, `[ Street map — placeholder ]`, about 400px tall (its height follows the card beside it), with a transport row beneath in 19px sans: a tram icon with "Line 4", a bus icon with "Lines 12, 27 and 41", and a bicycle icon with "Marigold Square". On the left, narrower column: the location card, centred text inside a double ink border (2px border, 2px outline offset by 6px), containing serif heading "Find us", then "14 Marigold Lane", "Old Town", "(next to the market square and the library)", then serif heading "Hours", then "Monday to Sunday, 13:00–16:00. Thursday to Saturday evenings, 20:00–23:00."

Above the footer bar, a bottom row mirrors the corner navigation: social and map-pin icon links at the left, and legal links at the right at 34px — "Legal notice", "Privacy", "Cookies" — pointing to `https://marigoldtable.example/legal`, `/privacy`, and `/cookies` placeholders. These are plain links to invented pages; no consent interface of any kind is built. On small screens the legal links centre at 19px and the social icons centre above them.

The footer action bar is fixed to the bottom, ink navy, white bold sans, and hidden below the viewport until the final stretch of scrolling raises it flush (motion row M12). Its items spread across the width: "Our menu", "Tasting menu", and "Find us" at the left (the last an anchor to the location chapter), and "Bookings & takeaway" at the right, opening the curtain of §8. There is no social share strip on the homepage and no copyright line; the bar is the last thing on the page.

## §10 Mobile sequence

At and below the desktop breakpoint (1024px), the pinned headlines, collages, corner rows, and colour-field system are replaced by a stacked sequence; chapters two and three's paragraphs and illustrations do not appear. In order:

1. A coral opening panel, one viewport tall minus the footer bar, split in two halves. Top half: a centred link with a 14px uppercase eyebrow "Our" above the giant serif word "menu" at up to about 135px with tight letter-spacing, and a small hand-drawn arrow flourish beneath. Bottom half: a full-bleed crossfading carousel of fifteen placeholder slides, `[ Dining room photograph — placeholder ]` variants, running the M2 timing with no controls. The small rotating badge sits at the panel's top corner.
2. A butter panel, half a viewport tall: a centred link with eyebrow "Tasting" above the serif word "menu" at about 60px (36px on the narrowest screens), arrow flourish beneath.
3. The location chapter, stacked: map placeholder above, transport notes as a centred list, location card below at full width with 28px headings and 19–21px body, then centred social icons and legal links.

The footer action bar remains fixed and visible in the mobile sequence, with white text; its items shrink to fit one row. The reservations curtain works identically, with 44px titles, 14px details, and the word "Back" as its close control. Landscape phones with short height hide the badge and use the smaller title sizes. Nothing on mobile is pinned, and the background colour is painted per panel rather than crossfaded.

## Responsive

Breakpoints measured in the stylesheet: the main switch at 1024px (desktop collage system at and above, mobile sequence below); a container step at 1200px; tablet adjustments between 768px and 1023px; small-screen steps at 767px, 640px, 540px, 420px, 400px, and 359px, mostly shrinking the giant mobile words and card text; and a short-landscape rule at max-height 480px that hides the badge and reduces curtain and headline sizes. The collage stage scales fluidly with viewport width between 1024px and the 1920px cap, so no intermediate layout is needed there. Honest limits: the desktop capture verified the 1440×900 layout and motion; the mobile capture verified the opening panel and its carousel at 390×844, but navigation left the homepage early in that pass, so the lower mobile panels and the mobile curtain rest on measured CSS rather than rendered observation. Tablet widths between 768px and 1023px were not rendered; apply the mobile sequence there, as the stylesheet's hide/show rules indicate, and treat exact tablet spacing as not recorded.

## What does not exist

- No cookie banner, consent overlay, or privacy pop-up, despite a legal "Cookies" link existing as a plain placeholder.
- No booking form, date picker, table selector, payment step, or account system; the curtain only offers a link and a phone number.
- No menu content on the homepage: no dishes, prices, allergen lists, or daily specials; menu items are links only.
- No prices anywhere, no opening-hours widget, no live weather or date fetching (the corner note is static invented text).
- No carousel controls: no arrows, dots, thumbnails, swipe, or drag on any carousel.
- No parallax, cursor trails, magnetic buttons, page-transition wipes, preloader, or intro gate.
- No social share strip, newsletter signup, chat widget, reviews, press logos, or staff profiles on the homepage.
- No dark mode and no language switcher in this build.

## Build

Build a single static page: semantic HTML, one stylesheet, and a small script for the carousels, pinning, colour-field crossfades, badge rotation, curtain, and footer reveal. Use CSS custom properties for the seven palette values and nothing else. Implement pinning and scroll-proportional fades with `position: sticky` plus a scroll listener or `IntersectionObserver` and `requestAnimationFrame`; do not pull in an animation library for effects this simple, but match the proportions in M5, M6, M7, and M12 exactly. Carousels are opacity crossfades on a timer with the M3 chase delay; pause them when the tab is hidden or the chapter is far off-screen, and honour `prefers-reduced-motion` as specified in the Rules. Placeholder boxes are `div` elements with palette backgrounds, a hatch or dot pattern, and a centred caption; collage pieces are absolutely positioned by percentage so the canvas scaling holds. The curtain is a fixed panel translated above the viewport, animated with the M4 keyframes (overshoot included), toggled by a class, with focus trapped while open. All links are real anchors; `.example` placeholders for anything leaving the page. No external fonts, images, maps, or scripts are loaded; use system serif and sans stacks chosen for the character described in §1.

## Verify

Check, in order: the seven palette values are the only colours in the stylesheet; chapter backgrounds crossfade coral → butter → periwinkle → coral with no visible panel edges; each headline pins and fades across its chapter and is readable at rest; both chapter-one carousels crossfade at 1000ms with the second chasing by about 2000ms, and neither responds to hover, drag, or swipe; collage pieces sit at their §5–§6 positions without covering paragraph text at 1024px, 1440px, and 1920px widths; underlines grow from the centre in 300ms; hover captions fade in 300ms and appear on keyboard focus too; the journal piece swaps state instantly on hover and focus; the curtain drops with its overshoot in 1000ms, traps focus, and closes by close control, Escape, backdrop click, and anchor choice; the badge rotation matches scroll position and stops under reduced motion; the footer bar stays hidden until the final scroll stretch and rests flush at the end; at 390×844 the mobile sequence shows the giant "menu" link, the fifteen-slide carousel, the butter tasting panel, and the stacked location card, with no pinned headlines or collages; at short landscape height the badge disappears; with `prefers-reduced-motion` everything is static and fully visible; and no consent banner, form, price, or external request appears anywhere on the page.
