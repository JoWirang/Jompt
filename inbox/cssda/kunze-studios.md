---
title: Savanna Frame — Creator Showcase and Directory
sourceUrl: https://kunzestudios.com
siteType: Art, Culture & Media
author: agot
tags: [creator directory, stacked cards, editorial, talent showcase, carousel]
---

# Savanna Frame — Creator Showcase and Directory

## Role

You are a front-end developer and motion designer building a single-page showcase for a fictional platform named Savanna Frame, which introduces independent African illustrators, animators, comic artists, and storytellers to clients and fans. You work from measured values only: durations, delays, easing curves, hex colours, and fluid type sizes below were read from the reference page's served stylesheets and scripts or captured from its rendered animations. Where a value was not observed, the specification says "not recorded" and you must pick a restrained equivalent instead of inventing a claim about the reference.

## Goal

Recreate the reference homepage as a fictionalised replica: a black opening banner where four tilted artwork tiles settle behind an enormous headline, a stack of three full-viewport featured project cards that slide up, untilt, and darken as the next card covers them, a centred manifesto paragraph, a directory-style list of new creators, a swipeable latest-articles rail, and a black footer. The visual language is editorial and spare: off-white paper, black ink, one burnt-orange accent used sparingly, hairline rules, bracketed counts, and arrows everywhere.

## Rules

- Fictionalise everything: platform name, creator names, project titles, article headlines, and contact details are invented below. Never reproduce a real person, studio, project, or headline from the reference.
- Use the exact hex values, fluid sizes, and motion values given. Do not replace a number with a vague word such as "smooth" or "bold".
- No video element exists on the reference homepage; do not add one. Artwork is still imagery only, replaced here with abstract generated illustration, pattern, and typographic posters. Never use photographs of people; creator marks are abstract logo tiles.
- Every animation needs a `prefers-reduced-motion: reduce` fallback, matching the reference's own approach: banner copy visible immediately, cards unrotated and undarkened, smooth scrolling off, cookie card shown without travel.
- Counts in visible copy are written in words or in the bracketed style described below; measurements in this specification stay numeric.
- The contact email is hello@savannaframe.example, written mid-sentence wherever it appears, and it is a placeholder that must never be wired to a real mailbox.
- Interactive elements keep visible focus states and correct `aria-expanded` and `aria-label` values on the menu toggle and search toggle.

# Replica Specification

## §1 Palette and type

Measured colours:

- `--paper: #f8f8f8` — page background and light panels.
- `--ink: #000000` — text, banner background, footer background.
- `--white: #ffffff` — banner text and cookie card surface.
- `--rule: #cfd5d7` — hairline borders and the hover wash behind directory rows.
- `--accent: #ee6c4d` — burnt orange, used sparingly for highlights and interactive emphasis.
- `--footer-grey: #9ca3af` — footer column headings.
- Featured-card meta panels are tinted per project with a colour mixed at eighty percent toward transparent: sage `#c6ccc0`, signal red `#fb4d4d`, and violet `#9f6fd6` for the three cards in order. Keep that system: each featured project carries one tint, applied to its rotated meta panel only.
- Shadows are soft and rare: `rgba(0, 0, 0, 0.08) 0 -4px 12px` above stacked cards, `rgba(0, 0, 0, 0.08) 0 4px 12px` under the cookie card. Corners are square everywhere; there is no border-radius language on this page.

Typography: two variable fonts. Display: "Space Grotesk", weight five hundred to six hundred, letter-spacing minus two percent, line-height ninety-five to one hundred percent, used for the banner title, section subtitles, card titles, and headings. Text: "Inter", weight three hundred to six hundred, line-height one hundred and ten to one hundred and fifty percent. Both load with `font-display: swap`. Sizes are fluid with `max()` floors so type never collapses on small screens: banner title and section subtitles `max(8vw, 3rem)`; banner intro and centred manifesto `max(4vw, 2rem)`; featured card titles `max(4vw, 2.4rem)`; directory names `max(1.8vw, 1.375rem)`; navigation links `max(1.275vw, 1.25rem)` uppercase; body copy `max(1.2vw, 1.125rem)` at weight three hundred. Page padding is one percent on each side, rising to three percent at or below four hundred and eighty pixels. The document scrolls on the body element with horizontal overflow clipped; keep that structure because the scroll animations assume it.

Icon language: arrows drawn as inline SVG at one-to-one aspect ratio — forward, back, outward diagonal, inward, downward — sized with `max()` floors (for example `max(1vw, 0.8rem)` for small arrows, `max(3.6vw, 1.5rem)` for call-to-action arrows), plus search, close, and plus icons. Every icon transitions all properties over three hundred milliseconds with `ease`, so state swaps feel like one system.

## §2 Header, search overlay, and mobile menu

The header is fixed at the top, full width, z-index three, with `mix-blend-mode: difference` so the white logo and navigation invert over both the black banner and the paper sections. The bar is a flex row, space-between, centred: logo left at `max(2.5vw, 3rem)` wide (the logo image is inverted and brightened by filter), navigation centre-right with a point eight viewport-width gap, then a search icon and a hamburger toggle. Navigation links are uppercase with a one-pixel underline that rests translated minus one hundred and ten percent inside an overflow-hidden link and slides to zero on hover or for the current page, over three hundred milliseconds, transform only, `ease`. Links: Explore, Directory, Projects, Articles, Get Featured.

Search: clicking the search icon swaps it to a close icon, sets `aria-expanded`, and drops a full-viewport overlay in paper colour from translateY(-120%) and opacity zero to rest, over five hundred milliseconds with `ease`. The overlay centres a single-line form: a transparent input with a one-pixel black bottom border, Inter at `max(1.6vw, 1.5rem)`, and a forward-arrow submit button. Submitting an empty query is blocked, the input gains a highlight class, and focus returns to it. While search or the mobile menu is open, the header becomes opaque: paper background, normal blend mode, black links, transitioning all properties over three hundred milliseconds with `ease-out`; closing delays the return to difference mode by three hundred milliseconds so the overlay can leave first.

Mobile menu: below the desktop breakpoint the inline navigation hides and the toggle (three rem wide, one point five rem tall, three four-pixel bars) opens a full-viewport paper panel that travels from translateX(-150%) and opacity zero to rest over five hundred milliseconds with `ease`. Links are uppercase at `max(5vw, 3rem)`, line-height one hundred and forty percent, starting `max(9vw, 5rem)` from the top, with a search form beneath: six-column grid, input spanning five columns at the same display size, hairline bottom border, placeholder in rule grey. The toggle bars animate to a cross: first bar translateY(10px) rotate(30deg), middle bar opacity zero, third bar translateY(-10px) rotate(-30deg), transform over three hundred and fifty milliseconds and opacity over two hundred and fifty, both `ease`.

## §3 Opening banner

A black section, one hundred viewport-height on desktop (minimum sixty), seventy viewport-height minimum at or below one thousand and twenty-four pixels, overflow hidden, flex-centred. Behind the copy, an absolutely positioned four-column grid with one-rem gaps holds four artwork tiles at sixteen-by-twelve aspect ratio, opacity point six, pointer-events none. Two tiles are project artwork and two are creator marks, alternating. The copy layer sits above: a headline "Discover, Commission, and Partner with Top African Creators." at `max(8vw, 3rem)` Space Grotesk, and an intro line at `max(4vw, 2rem)` Inter, seventy-five percent opacity, max-width thirty-two point five rem (fifty percent above one thousand two hundred and eighty pixels), fictionalised to one sentence about bold illustrators, animators, and storytellers. Copy is pointer-events none so it never blocks the tiles.

Entrance choreography: the banner starts neutral — tiles untransformed, copy at opacity zero and translateY(1.25rem). Five hundred milliseconds after load a ready class is added. Copy then fades and rises over one thousand eight hundred milliseconds with a three-hundred-millisecond delay: opacity with `ease`, transform with `cubic-bezier(0.22, 1, 0.36, 1)`. Tiles settle over one thousand four hundred milliseconds on the same curve into a scattered arrangement: first tile translateY(-72%) scale(.72) rotate(-5deg), second translateY(88%) scale(.72) rotate(3deg), third translateY(-56%) scale(.72) rotate(-3deg), fourth translateY(64%) scale(.72) rotate(5deg). At or below one thousand and twenty-four pixels the settled transforms change: translateX(-32%) scale(1) rotate(-5deg); scale(1.2) rotate(3deg); translateX(18%) scale(1) rotate(-3deg); translateX(25%) scale(.8) rotate(5deg), and the grid aligns to the bottom with extra bottom padding. On scroll, the whole tile grid parallaxes from y eighteen viewport-height to minus twenty-eight viewport-height, scrubbed linearly from banner top at viewport bottom to banner bottom at viewport top, so tiles drift slower than the copy.

## §4 Featured projects stack

Section heading row: subtitle "Featured" at `max(8vw, 3rem)`, a "View All" button with forward arrow, and a bracketed count written as "[ nine ]" in words inside brackets, matching the reference's bracket habit without copying its numeral. Then three featured cards stack. Each card is full width, position relative, with the soft upward shadow; every card after the first pulls up by fifteen percent of viewport height over its predecessor. The media area is one hundred viewport-height with a twenty-percent black overlay. Bottom-left, an info block one quarter of the width (minimum four hundred pixels, three hundred on smaller screens, max eighty percent) holds the project title at `max(4vw, 2.4rem)` in white and a meta panel below it: padding one viewport-width on top and sides, three at the bottom, tinted per project as in §1, rotated minus five degrees at rest, containing "Creator(s):" and "Category:" rows with uppercase six-hundred-weight labels at `max(1vw, 1.125rem)` and linked names with sliding underlines.

Scroll behaviour, all scrubbed linearly with no pinning: each card enters from below — y equal to the smaller of forty-five percent of viewport height or four hundred and twenty pixels, rotation five degrees around a fifty-percent, one-hundred-percent origin — settling to y zero and rotation zero between card top at viewport bottom and card top at fifteen percent of viewport height. Each meta panel counter-rotates from minus five to plus five degrees across the card's full pass. As the next card enters, a black shade layer over the current card fades from zero to point seven five opacity on the same entry range, so outgoing work darkens while staying fully opaque. Fictional projects: "Frog Season" (illustration), "Paper Rocket" (animation), and "Golden Hoop" (animation), credited to invented creators, for example "Nia Hart", "Paper Comet", and "Paper Comet" again, categories Illustration and Animation.

## §5 Manifesto, new creators, latest articles

Manifesto: a centred paragraph at `max(4vw, 2rem)` Inter, line-height one hundred and ten percent, fictionalised: the platform showcases exceptional African talent redefining modern visuals, empowers independent creators, and helps global clients and fans discover authentic storytelling. It reveals with a fade-up: from opacity zero and one hundred and fifty pixels down, over nine hundred milliseconds, `power3.out`, starting when its top reaches ninety-nine percent of viewport height, reversing when scrolled back.

New creators: subtitle "New Creators", "See All" button, bracketed count "[ four ]", then a legend row (Creator, Specialties, Country) in uppercase at `max(1vw, 0.8rem)` over a twelve-column grid with two viewport-width column gaps; the legend hides on small screens. Four directory rows follow, each a twelve-column grid link with point five rem padding and a one-pixel rule-grey bottom border: abstract logo tile spanning one column at one-to-one aspect, name spanning four at `max(1.8vw, 1.375rem)` weight five hundred, specialties spanning five, country spanning two. Hover washes the row background to rule grey over three hundred milliseconds with `ease`; logo, name, specialties, and country each carry a three-hundred-millisecond transform transition. On smaller screens the logo spans two then three columns across three rows and text spans nine or ten columns. Fictional rows: "Nia Hart — Illustration — South Africa", "Paper Comet — 2D Animation — Zimbabwe", "Lari Lines — Illustration — South Africa", and "Kofi Asante — Comic Books and Graphic Novels — Zimbabwe".

Latest articles: subtitle "Latest Articles", "View All", bracketed count "[ five ]", then a swipeable rail of article cards. Each card: sixteen-by-nine thumbnail, overflow hidden, title at `max(1.8vw, 1.5rem)` weight five hundred. The rail shows one point two five slides on small screens, one point seven five from seven hundred and sixty-eight pixels, two point two five from one thousand and twenty-four, slide speed eight hundred milliseconds, spacing and edge offsets of one percent of viewport width (three percent below four hundred and eighty pixels), lazy loading, keyboard navigation enabled. Three fictional headlines are enough to fill the rail with duplicates avoided: a folklore manga feature, a design-tool office opening, and a free-software announcement, all invented.

Call-to-action link pattern, used for "View All" and "See All": Space Grotesk at `max(3.6vw, 1.5rem)` weight five hundred, overflow hidden, one-pixel underline beneath. On hover the underline exits to translateX(100%), the arrow button translates one hundred percent, and the text shifts twelve percent, text over five hundred milliseconds, the rest over three hundred, all `ease`. The smaller button pattern pairs text with an arrow icon, underline resting at translateX(-110%) and sliding to zero on hover over three hundred milliseconds.

## §6 Footer and cookie card

Above the footer, a full-width call-to-action strip: a wide wordmark image inside an overflow-hidden link, padding point eight viewport-width vertically. On hover the image translates eleven point four percent on x over eight hundred milliseconds with `ease`, sliding the wordmark sideways inside its mask.

Footer: black, five-column grid (three on smaller screens), one point six viewport-width gap, top padding `max(4.1vw, 5rem)`. The logo spans two columns at twenty viewport-width (three columns and forty viewport-width on small screens). Navigation spans three columns as three sub-columns, collapsing to one column with two-rem gaps on mobile. Column headings are uppercase, weight three hundred, footer grey, `max(1.2vw, 1.25rem)`, cursor default; links beneath are paper-coloured Inter, weight three hundred, line-height one hundred and fifty percent, with the sliding underline pattern. Columns, fictionalised labels: "Studios" (Explore, Directory, Projects, Articles, Submit Project), "Reach Us" (About Us, Contact Us, FAQs, Instagram), "Legal" (Terms and Conditions, Cookies Policy, Privacy Policy). A copyright line closes the footer with the fictional platform name and the year written in words. Include one contact line with the email hello@savannaframe.example placed mid-sentence, for example "For commissions write to hello@savannaframe.example, and tell us about the project."

Cookie card: fixed bottom-right, quarter width with four-hundred-pixel minimum (three-hundred minimum, eighty percent maximum on smaller screens), white surface, square corners, padding `max(1.6vw, 1.5rem)`, soft shadow, resting translated eighteen percent right and one hundred and ten percent down, rotated minus three degrees from its bottom-right origin. When shown it travels to translate(0, 0) keeping the minus-three-degree tilt, over five hundred and fifty milliseconds with `cubic-bezier(0.22, 1, 0.36, 1)`. Copy: a short cookie notice at weight three hundred, a "Cookie Policy" link with sliding underline, and an "I Understand" button in the small button pattern. Under reduced motion the card appears with no transition.

Smooth scrolling: the whole page runs on an eased scroller with duration one point two seconds and exponential easing `min(1, 1.001 - 2^(-10t))`, smooth wheel and synchronised touch enabled, driving the scroll triggers from the body scroller. Under reduced motion the scroller is destroyed and native scrolling returns.

## §8A Motion Table

Trust order used here: rendered capture first, then measured stylesheet values, then script literals. "Scrub" means tied to scroll position; duration for scrubbed rows is the scroll range, not a clock time. Signature curve means `cubic-bezier(0.22, 1, 0.36, 1)`. One measured stylesheet value is invalid as written — a directory filter item declares a unitless time — and it is recorded honestly in row twenty-four rather than silently repaired.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Load, after 500ms timer | Banner copy, opacity and transform | 0, translateY(1.25rem) → 1, 0 | 1800 / delay 300 | ease opacity; signature curve transform | CSS + CDP + JS |
| 2 | Load, ready class | Banner tiles, transform | Neutral → scattered tilts (see §3) | 1400 | signature curve | CSS + CDP |
| 3 | Scroll | Banner tile grid, transform y | 18vh → -28vh | Scrub, banner top bottom → bottom top | linear | JS |
| 4 | Scroll | Featured card, transform y and rotation | min(45vh, 420px), 5deg → 0, 0deg | Scrub, card top bottom → top 15% | linear | JS |
| 5 | Scroll | Featured meta panel, rotation | -5deg → 5deg | Scrub, card top bottom → bottom top | linear | JS |
| 6 | Scroll, next card enters | Current card shade, opacity | 0 → 0.75 | Scrub, next card top bottom → top 15% | linear | JS |
| 7 | Scroll into view | Manifesto paragraph, opacity and y | 0, 150px → 1, 0 | 900, reverses on scroll back | power3.out | JS |
| 8 | Hover navigation link | Underline, transform x | -110% → 0 | 300 | ease | CSS |
| 9 | Search toggle click | Search overlay, transform y and opacity | -120%, 0 → 0, 1 | 500 | ease | CSS + JS |
| 10 | Menu or search opens | Header background and blend | Difference blend → paper, normal | 300; removal delayed 300 | ease-out | CSS + JS |
| 11 | Menu toggle click | Mobile menu panel, transform x and opacity | -150%, 0 → 0, 1 | 500 | ease | CSS + JS |
| 12 | Menu toggle click | Toggle bars, transform and opacity | Three bars → cross, middle hidden | 350 transform; 250 opacity | ease | CSS |
| 13 | Hover call-to-action link | Underline and arrow, transform x | 0 → 100% | 300 | ease | CSS |
| 14 | Hover call-to-action link | Link text, transform x | 0 → 12% | 500 | ease | CSS |
| 15 | Hover small button | Text underline, transform x | -110% → 0 | 300 | ease | CSS |
| 16 | Hover directory row | Row background colour | Paper → #cfd5d7 | 300 | ease | CSS |
| 17 | Hover directory row | Logo, name, specialties, country transform | Rest → shifted (amount not recorded) | 300 | ease | CSS |
| 18 | Drag, swipe, or keyboard | Articles rail, slide position | Current → next slide | 800 | library default (not stated) | JS |
| 19 | Hover footer wordmark | Wordmark image, transform x | 0 → 11.4% | 800 | ease | CSS |
| 20 | Page settled, no consent stored | Cookie card, transform | translate(18%, 110%) rotate(-3deg) → translate(0, 0) rotate(-3deg) | 550 | signature curve | CSS + CDP |
| 21 | Hover footer or cookie link | Underline, transform x | -110% → 0 | 300 | ease | CSS |
| 22 | Hover featured creator name | Name underline, transform x | -110% → 0 | 300 | ease | CSS |
| 23 | Page scroll | Smooth scroll smoothing | Native → eased | 1200 smoothing, sync touch | exponential out | JS |
| 24 | Filter interaction (directory pattern) | Filter item background | Rest → hover | Declared unitless, invalid as written; use 300 | ease | CSS |
| 25 | Icon state swap | Arrow, search, close icons, all properties | One icon state → another | 300 | ease | CSS |

Reduced-motion fallback for the whole table: row one renders copy visible with the ready class applied immediately; row two tiles sit in final scattered positions without travel; rows three to six are removed and cards render untilted and undarkened; row seven content is visible; row twenty appears without transition; row twenty-three native scrolling returns. Hover underlines may stay at three hundred milliseconds or be removed, but no content may depend on them.

## Responsive

Measured breakpoints: four hundred and eighty, six hundred, seven hundred and sixty-eight, one thousand and twenty-four, and one thousand two hundred and eighty pixels. The changes that matter on this homepage:

- At or below one thousand and twenty-four pixels: banner height becomes auto with a seventy viewport-height minimum; tile grid aligns to the bottom; settled tile transforms switch to the larger scale set in §3; cookie card minimum width drops to three hundred pixels; featured info minimum width drops to three hundred; directory logo spans two columns over three rows; footer grid drops from five columns to three and the logo widens to forty viewport-width.
- At or below seven hundred and sixty-eight pixels: the articles rail still shows one point two five slides until this breakpoint raises it to one point seven five; one thousand and twenty-four raises it to two point two five.
- At or below four hundred and eighty pixels: page padding rises from one to three percent; banner copy and grid padding follow; rail spacing and edge offsets rise from one to three percent of viewport width; directory logo spans three columns and text nine.
- The inline navigation hides and the hamburger appears on smaller screens; the exact switch width was not recorded from the homepage styles alone, so switch at one thousand and twenty-four pixels to match the other layout changes.
- Fluid type floors protect small screens: banner title never below three rem, intro and manifesto never below two rem, card titles never below two point four rem.
- Rendered capture at a three-hundred-and-ninety-pixel-wide viewport showed no horizontal overflow and a forty-eight-pixel main heading; match that exactly — the tilted tiles and rotated meta panels must never push the page sideways, which the clipped horizontal overflow on the body guarantees.

## What does not exist

- No video element, showreel, or animated background film on the homepage; artwork is stills only.
- No pricing, commission rates, checkout, cart, or account sign-in.
- No filter bar, category slider, or sort control on the homepage itself; filtering belongs to the directory page pattern, and the autoplaying category rail found in the scripts is not mounted here.
- No newsletter form, contact form, comment thread, or chat widget; contact is a footer link and an email address.
- No dark-mode toggle; the black banner and footer are fixed sections on a paper page.
- No breadcrumbs, sidebar, pagination, or load-more button; counts are shown in brackets instead.
- No rounded corners, pill buttons, or drop-shadow cards beyond the two soft shadows named in §1.
- No autoplay carousel on the homepage; the articles rail moves only by drag, swipe, or keyboard.
- No photographs of people; creator presence is abstract logo tiles and artwork.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) or the same structure in a component framework; the replica is judged on layout and motion, not stack. Suggested libraries, matching the reference's approach: GSAP with ScrollTrigger for the scrubbed banner grid, stacked cards, meta counter-rotation, shade, and fade-up; Lenis for smooth scrolling with the duration and easing in §6, wired so scroll triggers read the body scroller and refresh on scroll; Swiper for the articles rail with the slide counts, speed, spacing, lazy loading, and keyboard options in §5. Free alternatives: GSAP's free tier covers every animation here; a hand-rolled scroll listener with requestAnimationFrame can replace ScrollTrigger for the scrubbed rows if you compute progress from element positions; a CSS scroll-snap rail with scroll buttons can replace Swiper, keeping the eight-hundred-millisecond feel through scroll-behaviour; Lenis can be dropped entirely under reduced motion and is optional elsewhere if native scrolling is preferred, though the eased feel is part of the replica. Define the signature curve once and reuse it for banner, tiles, and cookie card. All artwork is generated locally — abstract illustration, pattern, typographic posters — with descriptive alt text; no external image hosts, no photographs of people, no real logos. Keep the menu toggle, search toggle, directory rows, and rail keyboard operable, with focus visible against both black and paper.

## Verify

- Banner: copy starts hidden, the ready state lands after five hundred milliseconds, copy rises over one thousand eight hundred milliseconds with a three-hundred-millisecond delay, and four tiles settle into their tilts over one thousand four hundred milliseconds; scrolling parallaxes the grid from eighteen to minus twenty-eight viewport-height.
- Featured stack: each card slides up and untilts from five degrees, meta panels counter-rotate from minus five to plus five, and the outgoing card darkens to point seven five shade as the next arrives, with no pinning or scroll lock.
- Manifesto fades up over nine hundred milliseconds and reverses on scroll back.
- Header inverts over black and paper through difference blending, becomes opaque paper while search or menu is open, and returns after a three-hundred-millisecond delay on close.
- Search overlay drops in over five hundred milliseconds; empty submission is blocked with highlight and refocus. Mobile menu travels in over five hundred milliseconds and the toggle becomes a cross.
- Directory rows wash to rule grey on hover; legend hides on small screens; bracketed counts use words.
- Articles rail shows one point two five, one point seven five, then two point two five slides across breakpoints, moving at eight hundred milliseconds per slide, keyboard included.
- Footer wordmark slides eleven point four percent on hover over eight hundred milliseconds; cookie card arrives tilted at minus three degrees over five hundred and fifty milliseconds.
- Responsive: at three hundred and ninety pixels wide there is no horizontal overflow and the main heading is forty-eight pixels.
- Reduced motion: banner copy visible at once, cards untilted and undarkened, native scrolling, cookie card without travel.
- Content hygiene: fictional names throughout, email only as hello@savannaframe.example mid-sentence, no currency symbols or prices, no video element, no photographs of people.
