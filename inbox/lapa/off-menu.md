---
title: Second Course — Brand Strategy and Design Studio
sourceUrl: https://www.off-menu.com/
siteType: Agency & Studio
author: agot
tags: brand-strategy, editorial-serif, elastic-motion, case-studies, pill-navigation
---

# Second Course — Brand Strategy and Design Studio

## Role

You are a senior front-end engineer and motion designer building a single-page site for Second Course, a fictional brand strategy and design studio that treats a rebrand like a tasting menu: small plates, strong flavours, nothing served by accident. The design language is editorial and warm — a deep indigo blue, cream and sand grounds, a high-contrast serif display face, pill-shaped navigation floating over the page, and one unforgettable piece of motion: case-study plates that swing into place with a long elastic settle, as if hung from a hook above the frame. Every duration, delay and easing in this specification was measured from a rendered-motion capture, the stylesheets, or the script bundle, and the motion table labels its source per row.

## Goal

Build one self-contained page that persuades a founder to book a first conversation. In order, the page must: open on a full-bleed indigo hero with an oversized cream serif headline and a whimsical illustrated scene built from labelled placeholder shapes, including a small winged vehicle whose wings flap continuously; state a memorable-brand claim with a large percentage figure; present three case studies as hanging plates that swing elastically when scrolled into view and wobble again on hover; explain the studio method as a menu card with courses; run a wall of short testimonials; list three articles; offer a newsletter signup; and close with a big indigo call-to-action panel and footer inviting the visitor to make a reservation. The tone is confident, playful and precise, never corporate.

## Rules

- Fictional brand only: the studio is Second Course, and every client, person, quote, statistic and article title on the page is invented placeholder copy; no real company, person or place is named anywhere.
- Media is labelled placeholder boxes and simple labelled shapes only: rectangles captioned "Case study artwork placeholder", "Portrait placeholder" or "Illustrated scene placeholder". Never hotlink, embed or imitate a real photograph, logo or illustration.
- No currency symbols or currency codes anywhere; if an amount must be mentioned, write it in words, for example "engagements start in the mid five figures".
- Contact addresses use the reserved example domain, for example reservations@secondcourse.example for booking enquiries, and never end a sentence with that domain.
- Motion is specified, not improvised: use the exact millisecond values and easings in section 8A, including the elastic case-study swing, and honour every reduced-motion fallback.
- The page must read correctly with JavaScript disabled: plates hang straight, testimonials stack, and nothing is hidden behind a script-only state.
- Keyboard focus must be visible on every link, button, dot and input, using a two-pixel outline offset by three pixels, cream on indigo and indigo on cream.
- Do not add a shop, cart, pricing table, team grid with real-looking portraits, or a cookie banner; none belong to this fictional page.

## Measurement caveats (read before building)

This specification was assembled from fetched markup, stylesheets and scripts plus a rendered-motion capture in a local headless browser; no live interactive browser session was available, so states needing a human hand — submitting the newsletter form, paging through every testimonial, opening article pages — are stylesheet- or script-measured rather than observed, and are labelled CSS or JS in the motion table. The rendered capture recorded nineteen genuine animation events on the scroll-and-hover pass: the winged-vehicle flap keyframes, the floating header and navigation pill transitions, the navigation link opacity hovers, and a primary button colour transition. The elastic plate swing is driven by a script animation library using requestAnimationFrame, so it does not surface as a browser animation event; its values are quoted from script literals and labelled JS, which is why the capture count looks thin relative to how much motion the page actually has. Sizes quoted at a 1920 by 1000 viewport are anchors; the responsive rules govern smaller screens. There is no video in this design.

# Replica Specification

## §1 Palette and type

Palette, measured from the design tokens in the stylesheet and confirmed in the rendered capture:

- Indigo `#41499e` — the hero and footer ground, the inverse section background, and the accent colour for text and buttons on light grounds.
- Raised indigo `#555ca7` — hover and raised states of indigo surfaces.
- Cream `#f4efe9` — headline and body text on indigo, button faces on dark grounds.
- Paper `#f5f5f2` — the main light page ground.
- Sand `#ede8d4` — muted surface for the menu card and testimonial blocks.
- Near-black `#080606` — primary text on light grounds.
- Ink `#26272b` — softer secondary text on light grounds.
- White `#ffffff` — card surfaces and the glass navigation pill, which is white at roughly seventy-two percent opacity, becoming near-opaque white when docked after scrolling.
- Hairline shadows use black at ten to twelve percent opacity; text over imagery may use black at forty-six percent as a scrim.

Type: the display face is a high-contrast serif with soft bracketed serifs, used at weight 500 for headlines; specify a serif stack with a free alternative such as "Fraunces" or "Playfair Display" from a public font library, falling back to Georgia and serif. Body and interface text use a clean grotesque sans; specify a sans stack with a free alternative such as "Inter" or "Archivo", falling back to system sans. An editorial italic serif accents pull-quotes, and a script face is reserved for one handwritten annotation per page, never for body copy. Measured anchors at 1920 pixels wide: the hero headline renders at 88px, weight 500, line-height 79.2px (a tight 0.9 ratio), cream on indigo, in a column about 1014px wide; section headlines render at 80px with 76px line-height; body text is 16px with 24px line-height; the document measured about 11023px tall and the footer about 648px. At 390px wide the hero headline measured 48px with no horizontal overflow.

Layout constants: the page gutter is 20px on small screens and grows to a 72px page gutter token on wide screens; content is centred with generous side margins, the header content spanning about 1760px at desktop width. Corner radii are soft and deliberate: 2px for tags, 18px for plates, 24px, 30px, 40px and 44px for cards of increasing size, 80px for the largest panels, and a full pill radius of 999px for navigation and buttons. Buttons are pill-shaped with about 18px horizontal and 15px vertical padding.

## §2 Floating header and pill navigation

The header floats over the hero: a slim bar about 56px tall containing the wordmark "SECOND COURSE" at left in the sans face, a centred glass pill containing five invented navigation links — Work, Method, Words, Journal, Contact — and a pill call-to-action button at right reading "Book a table". The pill background is translucent white with a soft shadow; as the visitor scrolls past the hero, the header and pill transition over 450ms with the easing cubic-bezier(0.25, 1, 0.5, 1): the header translates and fades slightly into its docked state, the pill background becomes near-opaque white, and its shadow deepens — all four property transitions were recorded in the rendered capture. Navigation links are small uppercase labels inside the pill; on hover their opacity dips over 150ms with cubic-bezier(0.4, 0, 0.2, 1), also captured, while the current-page link inverts to an indigo background with cream text and does not dip. On small screens the pill links collapse to a single menu button that opens a full-width cream sheet; keep the same 450ms easing for the sheet.

## §3 Hero

The hero fills the first viewport on indigo. Top-left aligned within the gutter: a small uppercase eyebrow in cream, then the headline across two lines at 88px serif, for example "Change how the world sees your company", then a lead paragraph in cream at about 20px explaining that the studio names, positions and designs brands people remember. A cream pill button with indigo text invites the visitor to start, and a text link beside it points to the case studies. The lower half of the hero is an illustrated scene built from labelled placeholder shapes: a wide rounded panel captioned "Illustrated skyline placeholder", two pairs of simple eye shapes that follow the pointer a few pixels, a seated cat silhouette placeholder, and the signature winged vehicle — a small rounded body with two wing shapes hinged at the top, flapping continuously. The flap is three synchronised keyframe animations at 1600ms: each wing tilts around its hinge with an ease-in-out curve inside the keyframes, and the whole rig lifts and settles, giving a gentle bobbing flight. The vehicle drifts slowly across the hero on a long linear path if you wish, but the flap itself must match the table. Keep the scene decorative and aria-hidden, with the headline carrying the meaning.

## §4 Memorability claim and intro

On the paper ground, a two-column intro: left, a section headline at 80px serif such as "Your brand could be far more memorable", with an invented percentage figure set huge in indigo serif; right, two paragraphs of invented copy about distinctive assets, plus a row of six client wordmark placeholders — plain text names in muted ink, evenly spaced, no logos. A thin sand rule separates this from the case studies. Text blocks fade and rise 16px over 450ms with the quart easing when scrolled into view; this is stylesheet-measured, so keep it subtle and never hide content if scripts fail.

## §5 Case studies as hanging plates

Three case studies, each a large plate: a rounded rectangle of 18px radius carrying a labelled artwork placeholder, a tag chip with an invented sector, a serif title that is also a link, and a row of three invented shift metrics with small labels, for example "Recognition up by half". Plates alternate alignment left and right with generous vertical spacing on the paper ground. The signature motion: each plate starts rotated seven degrees, alternating direction per plate, with its transform origin at fifty percent across and minus six percent above the top edge, as if hanging from a hook. When the plate's top reaches eighty-two percent of the viewport height, it swings to zero degrees over 2600ms with an elastic ease-out of amplitude one and period 0.28, once only. Hovering the plate title link while it is not already swinging replays a smaller wobble: from two point two degrees in the same alternating direction back to zero over 1800ms with elastic ease-out amplitude one, period 0.3. Implement with a script animation library that supports elastic easing and scroll triggers, or hand-roll the elastic curve with requestAnimationFrame as the free alternative; either way the origin, angles, durations and trigger point must match. Under reduced motion, plates hang straight with no swing and no wobble.

## §6 Method as a menu card

The method section sits on sand and is styled as a printed menu card: a centred cream panel with 30px radius, a serif heading such as "How we make you famous for one thing", and four courses listed like dishes — for example "First, the appetite: research and positioning", "Second, the signature: naming and identity", "Third, the plating: design system and guidelines", "To finish, the digestif: launch support" — each with a one-line description and a dotted leader line. A script-face annotation in indigo, rotated a few degrees, sits in the card corner reading "chef recommends the full menu" in invented copy. Rows highlight on hover with a background and colour transition over 450ms quart easing, and an accordion variant may expand a course description with a grid-template-rows transition over the same 450ms; if you build the accordion, keep one course open at a time and expose the state with aria-expanded.

## §7 Testimonials, articles, newsletter and closing call to action

Testimonials form a wall on paper: five columns on wide screens collapsing to two and then one, each item a short invented quote in editorial serif, a citation line with an invented first name and role, and for some items a small pill button linking onward. Dot controls under the wall page between groups on smaller screens; dots are 10px circles, indigo when active, sand otherwise, with a 250ms background transition. Articles follow: three cards with a tag, a serif headline in invented words, a date written out in words, and a read-more link whose arrow translates four pixels on hover over 250ms. The newsletter block is an indigo panel with 40px radius, a serif heading such as "The one letter you will not regret", an email input with cream border and translucent placeholder, and a cream pill submit button; validate inline and report success or error in place. The closing call to action returns to full-bleed indigo: a huge serif line such as "Big swings only", then "Make a reservation" with a cream pill button and the printed address reservations@secondcourse.example for direct booking enquiries. The footer, also indigo, about 648px tall at desktop width, carries the wordmark, three link columns, a small-print line with an invented year, and social text links; footer text is cream, links dip in opacity on hover over 150ms.

## §8A Motion Table

Source labels: CDP means recorded in the rendered-motion capture; CSS means measured in the stylesheet; JS means read from script literals. Trust order is CDP first, then CSS, then JS. The elastic plate swing runs on requestAnimationFrame inside a script animation library, so it produces no browser animation event and is labelled JS even though it is the most visible motion on the page.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Continuous from load | Winged vehicle left wing, rotate around hinge and scale | 0deg → tilted back at forty percent → settled at seventy-five percent → 0deg | 1600 / 0 / none, infinite | cubic-bezier(0.4, 0, 0.6, 1) inside keyframes | CDP | Wings still, vehicle parked |
| 2 | Continuous from load | Winged vehicle right wing, mirrored tilt | 0deg → mirrored tilt → settled → 0deg | 1600 / 0 / none, infinite | cubic-bezier(0.4, 0, 0.6, 1) inside keyframes | CDP | Wings still |
| 3 | Continuous from load | Winged vehicle rig, translateY lift | 0 → lifted at seventy-five percent → 0 | 1600 / 0 / none, infinite | ease-in-out | CDP | No bobbing |
| 4 | Scroll past hero | Header, transform and opacity | floating state → docked state | 450 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CDP | Instant state swap |
| 5 | Scroll past hero | Navigation pill, background-color and box-shadow | translucent white, soft shadow → near-opaque white, deeper shadow | 450 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CDP | Instant swap |
| 6 | Hover | Navigation pill links, opacity | 1 → muted opacity (current-page link exempt) | 150 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | CDP | Same; opacity dip is not vestibular |
| 7 | Hover | Primary pill button, background-color and colour | indigo face, cream text → raised indigo face | 250 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CDP | Same colour change |
| 8 | Scroll into view, trigger at top eighty-two percent of viewport, once | Case-study plate, rotation, origin fifty percent / minus six percent | plus or minus 7deg alternating → 0deg | 2600 / 0 / none | elastic ease-out, amplitude 1, period 0.28 | JS | Plate hangs straight, no swing |
| 9 | Pointer enter on plate title link, if not already swinging | Case-study plate, rotation | plus or minus 2.2deg → 0deg | 1800 / 0 / none | elastic ease-out, amplitude 1, period 0.3 | JS | No wobble |
| 10 | Scroll into view | Intro and section text blocks, opacity and translate | opacity 0, translateY(16px) → opacity 1, translateY(0) | 450 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CSS | Blocks present instantly |
| 11 | Hover | Menu-card course row, background-color, colour and shadow | cream row → sand row with soft shadow | 450 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CSS | Colour change only |
| 12 | Click course row (accordion variant) | Course description, grid-template-rows and margin | collapsed 0fr → expanded 1fr | 450 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CSS | Instant expand |
| 13 | Hover | Article card link arrow, transform | translateX(0) → translateX(4px), with colour shift | 250 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CSS | Colour shift only |
| 14 | Click testimonial dot | Testimonial group, opacity and translate | current group fades and shifts → next group settles | 250 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CSS | Instant group swap |
| 15 | Hover or focus | Buttons generally, background-color, colour and clip-path fill | resting face → filled face sweeping in | 450 / 0 / none | cubic-bezier(0.25, 1, 0.5, 1) | CSS | Instant fill |
| 16 | Pointer move in hero | Illustrated eyes, transform | centred pupils → pupils offset a few pixels toward pointer | continuous, eased follow | ease-out follow | JS | Eyes centred and still |

Notes on the table: the duration scale is three tokens — fast 150ms, base 250ms, slow 450ms — and almost everything uses the quart ease-out cubic-bezier(0.25, 1, 0.5, 1); the only exceptions are the navigation opacity dip at cubic-bezier(0.4, 0, 0.2, 1), the wing keyframes, and the two elastic swings. The flap duration is a single 1600ms token shared by all three wing and rig animations, which keeps them in sync; do not offset their delays. The plate swing must not retrigger on scroll up and down; it fires once per plate, and the hover wobble is suppressed while a swing is in progress. There is no video, no marquee and no autoplay carousel anywhere in this design.

## Responsive

The layout is fluid with a 20px gutter on small screens growing toward the 72px page gutter on wide screens; use container queries or breakpoints near 640px, 768px, 1024px and 1280px to step the testimonial wall from one to two to five columns, stack the intro and case-study plates, and shrink display type. Anchors from the capture: at 1920px wide the hero headline is 88px and section headlines are 80px; at 390px wide the hero headline is 48px, the document has no horizontal overflow, and the header pill collapses behind a menu button. Plates keep their 18px radius and hanging origin at every width, but reduce the starting swing angle to four degrees below 640px so plates never clip the viewport edge, and allow overflow-x hidden on the case-study section as a guard. The menu card keeps its dotted leaders on mobile by letting descriptions wrap under course names. Touch targets stay at least 44px; testimonial dots get a 44px hit area around the 10px visible circle. Test at 360, 390, 768, 1024, 1280 and 1920 pixels wide.

## What does not exist

No video, no audio, no marquee ticker, no autoplay carousel, no cart or checkout, no pricing table, no team portrait grid, no dark-mode toggle, no search, no account system, no live chat, no cookie banner, and no exit popup. The only form is the newsletter email field. The only continuous animation is the winged vehicle flap, plus the optional pointer-following eyes. If a component is not described in sections two to seven, it is not part of this page.

## Build

Build as a single static page with semantic landmarks: header with nav, main with labelled sections, footer. Use CSS custom properties for the palette, the three duration tokens (150, 250 and 450 milliseconds), the quart easing, the flap duration of 1600 milliseconds, and the radius scale, so the motion table maps directly onto tokens. Implement the plate swing with a script animation library that supports elastic easing and scroll triggers, or hand-roll the elastic curve with requestAnimationFrame and an intersection observer as the free alternative; clear the inline transform when the swing completes so layout stays clean. The winged vehicle is pure CSS keyframes on labelled shape elements. Fonts: load a high-contrast serif and a grotesque sans from a public font library with display swap; the script annotation may use a cursive fallback. Placeholder artwork is bordered, captioned boxes; the hero scene is labelled shapes with aria-hidden. Keep everything self-contained with no external images, trackers or embeds. The newsletter form validates the address shape and reports inline; the printed contact address reservations@secondcourse.example is copy only, mid-sentence, never a live mailbox.

## Verify

Check the finished page against this list. One: hero is indigo with an 88px cream serif headline at desktop width and 48px at 390px wide, no horizontal overflow anywhere. Two: the winged vehicle flaps with all three 1600ms animations in sync and stops under reduced motion. Three: each case-study plate swings from seven degrees alternating to straight over 2600ms elastic when its top reaches eighty-two percent of the viewport, once only, and wobbles from two point two degrees over 1800ms on title hover. Four: the header and glass pill dock over 450ms quart easing on scroll, navigation links dip opacity over 150ms, and buttons shift colour over 250ms. Five: menu-card rows highlight over 450ms and the accordion, if built, expands over 450ms with correct aria state. Six: every colour matches a hex value in section one, radii follow the measured scale, and buttons and navigation are pills. Seven: no real brand, person, place, price or currency mark appears, every image is a labelled placeholder, and the only email address uses the example domain mid-sentence. Eight: focus outlines are visible on indigo and cream alike, contrast passes for body text, and the page reads sensibly with scripts and styles disabled.
