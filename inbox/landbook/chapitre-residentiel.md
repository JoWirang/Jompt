---
title: Folio Living
sourceUrl: https://chapitreresidentiel.com
siteType: Real Estate & Architecture
author: agot
tags: rental residences, editorial layout, intro animation, video hero, amenities
---

# Folio Living

## Role

You are a senior front-end engineer building a marketing homepage for a fictional residential rental development. You write semantic HTML, modern CSS with custom properties, and vanilla JavaScript for an intro overlay, scroll-triggered word reveals, a fixed header that slides away and returns, and looping muted video placeholders. You reproduce exact colour values, exact type sizes, and exact motion timings from this specification, and you never invent a timing that is not specified.

## Goal

Build a single-page, editorial, design-led homepage for "Folio Living", a fictional rental residence in a fictional city district. The page opens with a short logo intro animation, then unfolds as a sequence of large typographic statements whose words rise into place one by one as the reader scrolls: a video hero, a unit-type price list, a neighbourhood section with walking and transit times, an inclusions and amenities list, a press section, an appointment call to action, a full-bleed pre-footer video, and a footer with newsletter signup. The mood is calm, architectural, and print-like: warm stone-grey background, near-black ink, one burnt-orange accent, hairline rules, and very large grotesque type. Every brand, developer, place, publication, person, price, and address in your build is fictional; use only the fictional names and figures given here.

## Rules

- Fictional content only. The development is Folio Living, in the fictional Tamarind Quarter of the fictional city of Tamarind City, built by the fictional developer Quince Developments. Never use real development, developer, city, district, station, publication, or person names.
- No currency symbols and no currency codes anywhere. Rents are spelled out in words, for example "one thousand five hundred forty-five Canadian dollars per month".
- Contact links use the reserved example domain, written mid-sentence, for example "write to leasing@folioliving.example for details" and never as the last token of a sentence.
- No real phone numbers, street addresses, postal codes, or social handles. The fictional address is written generically, for example "1200 Tamarind Avenue, Tamarind Quarter", and the social handle is a fictional one on the example domain pattern described in the footer section.
- All imagery is labelled placeholder boxes (for example a box captioned "residence exterior placeholder") and all video is a labelled placeholder panel with a poster frame; no photographs of people and no real logos. Press logos are text wordmarks in the page font.
- Motion values come only from the motion table in section 8A. Where the table says "not recorded", use an instant state change; do not invent a duration.
- Respect prefers-reduced-motion: the reference stylesheet collapses all animation and transition durations to 0.001ms under reduced motion, and your build must do the same, with the intro overlay skipped entirely.
- Fully responsive from a 360px phone to a 1920px desktop, no horizontal overflow at any width. The reference capture at 390px wide showed no overflow and a 39px top heading size; match that behaviour.

# Replica Specification

## §1 Palette and type

Colour tokens (measured from the reference stylesheet; use these exact hex values):

- Page background, warm stone grey: `#e3dcd2`
- Primary ink, near-black warm grey: `#22211b`
- Accent orange: `#f55b1c`
- Deep olive (dark section background and text accents): `#3c3311`
- Sand (soft section background, highlights): `#e5d69f`
- Muted blue (secondary accent panels): `#709eb5`
- Pure white: `#ffffff`
- Pure black: `#000000`
- Ink at reduced opacity for secondary text and rules: black at 10 percent (`#0000001a`), 20 percent (`#00000033`), 25 percent (`#00000040`), 30 percent (`#0000004d`), 40 percent (`#00000066`), 50 percent (`#00000080`), 60 percent (`#00000099`), 70 percent (`#000000b2`), 80 percent (`#000000cc`), 90 percent (`#000000e5`), 95 percent (`#000000f2`)
- White at reduced opacity for text and rules on dark or photographic panels: white at 10 percent (`#ffffff1a`), 20 percent (`#ffffff33`), 30 percent (`#ffffff4d`), 50 percent (`#ffffff80`), 70 percent (`#ffffffb2`), 90 percent (`#ffffffe5`)

Sections alternate between the stone-grey background, sand, olive, and full-bleed media panels, divided by hairline rules in ink at 20 to 30 percent. Corner radii are restrained: about 6px (0.4rem) on small cards, 8px, 20px (2rem) and 24px (2.4rem) on large media, 40px (4rem) on the pre-footer media mask, and fully round 9999px pills for buttons and chips.

Typography:

- Primary sans: a neutral grotesque in the style of "GT Standard", falling back to sans-serif. Headings are large, tight, and sentence-case with occasional uppercase eyebrow labels.
- Monospace companion: a mono in the style of "GT Standard Mono", falling back to sans-serif, used for prices, times, and small labels.
- Hero statement type: about 40px on phones rising to about 80px on desktop, weight about 600, line-height 1.0, letter-spacing about -0.01em.
- Section statements: about 40px to 64px. Body text 16px to 18px, line-height about 1.5. Eyebrow labels 12px to 13px uppercase with wide letter-spacing.
- Words in large statements are individual inline-block spans with transform-origin at the left, so each word can rise and settle independently (see section 8A).

Layout system: a fluid grid with a consistent side gutter (about 20px on phones, about 48px to 64px on desktop) and a content column that keeps growing on very wide screens rather than capping early; the reference stylesheet carries breakpoints at 360px, 430px, 620px, 760px, 800px (the main layout switch, used most often), 890px, 1120px, 1360px, 1560px, 1600px, 1920px, 2048px, and 3840px. Approximate this with the main switch at 800px and fluid type and gutters above it. Vertical rhythm is spacious: sections breathe with 96px to 160px of vertical padding on desktop.

## §2 Intro overlay

On first load, a full-screen overlay in the stone-grey background plays a short logo sequence, then reveals the page. A horizontal dark line (about 12px tall in the reference, ink coloured) expands from 80vw to 90vw wide while two halves of a simple geometric logo mark slide in from opposite sides (the top half from the left, the bottom half from the right, each travelling an offset of about 16px on phones and 48px on desktop). Then a mask hole grows from 90vw wide and zero height to 100vw wide and 105vh tall while the line widens to the full viewport, opening like a curtain onto the hero. The whole sequence runs about 900ms for the line and mark, with the reveal starting at a 1000ms delay and running 850ms, so the page is fully visible at roughly 1850ms. The logo mark itself is a simple two-part geometric glyph built from divs or SVG next to the words "Folio Living"; keep it abstract. The overlay never blocks interaction after the sequence, is removed from the accessibility tree once finished, and is skipped entirely under prefers-reduced-motion or when JavaScript is unavailable.

## §3 Header

A fixed header bar across the top, stone-grey background, containing the Folio Living wordmark on the left, a "Menu" button, and two pill actions on the right: "Available Units" and "Book an appointment" (the second may shorten to "Appointment" at narrow widths). Buttons use a rolling-text hover: the label is duplicated in a vertical stack inside an overflow-hidden pill, and on hover the stack translates up so the second copy rolls into place; the same rolling treatment appears on section call-to-action links throughout the page. The header slides up out of view when scrolling down and slides back when scrolling up or near the top, using the measured 1200ms expo transition in section 8A. The Menu button opens a full-screen overlay menu (its open/close timing was not recorded; use an instant or opacity-only change and do not claim a measured value) listing fictional links: Residences, Neighbourhood, Inclusions, Press, Reservations, and Contact, plus the fictional leasing email written mid-sentence. Skip links "Skip to navigation" and "Skip to content" are the first focusable elements.

## §4 Hero

Full-viewport hero. A looping, muted, autoplaying video panel fills the background (desktop: a wide 1920 by 1012 placeholder panel; phones: a tall 720 by 1280 placeholder panel; both labelled "hero video placeholder" with a poster frame). Over it, an eyebrow line "Available units for rent" and a very large statement whose words rise in sequence: "A lifestyle designed around mobility, community, and urban comfort in mind." A pill button "View all units" with the rolling-text hover sits under the statement. Text over video is white with a subtle dark gradient scrim at the bottom for legibility. There is no separate H1 element in the reference markup; the statement itself is the top heading, so mark it up as the page H1 for accessibility while keeping the visual treatment identical.

## §5 Unit types and prices

Directly under the hero, a list of five residence types, each row or card showing a placeholder image box, a type name, a starting size, and a starting rent spelled out in words:

- Three-and-a-half rooms for rent, marked "Popular model", starting from 480 square feet, one thousand five hundred forty-five Canadian dollars per month.
- Studio for rent, starting from 410 square feet, one thousand three hundred thirty-five Canadian dollars per month.
- Four-and-a-half rooms for rent, starting from 705 square feet, two thousand three hundred twenty-five Canadian dollars per month.
- Five-and-a-half rooms for rent, starting from 1080 square feet, three thousand one hundred twenty-five Canadian dollars per month.
- Townhouse for rent, with a placeholder image captioned "view of the river", starting from 1130 square feet, three thousand four hundred fifty Canadian dollars per month.

Rows are separated by hairlines; hovering a row warms its background toward sand and nudges its arrow; each row is a single link. Sizes and rents use the monospace companion font. On desktop the popular model may span wider than the others; on phones everything stacks.

## §6 Neighbourhood

Eyebrow: the fictional district and city, for example "Tamarind Quarter, Tamarind City". Large statement: "Folio Living Tamarind Quarter, the address where everything connects", words rising on scroll. A pill link "Discover the neighbourhood" with rolling-text hover. Then a list of seven travel-time rows, each with a large mono time and a destination, separated by hairlines and revealing in a staggered rise:

- 5 min walk from the Tamarind Quarter transit station
- 15 min from downtown (by transit)
- 9 min from the international airport (by transit, once the airport station opens)
- 6 min from the district sports complex (by car)
- 5 min from the public library (by car)
- 6 min from the riverside park (by car)
- 5 min from the community arena (by car)

A wide placeholder image panel of the neighbourhood (labelled, no people) sits beside or above the list.

## §7 Inclusions and amenities

Eyebrow "Inclusions". Large statement: "Everything for your comfort, included in all units", words rising on scroll. Pill link "Discover what is included". A two-column list of twelve items with small orange markers: five appliances; air conditioning; unlimited internet; electricity, heating, and hot water; pet-friendly; smoke-free environment; rooftop pool; shared rooftop gardens; rooftop terrace with lounge area, outdoor fireplace, and barbecue area; five thousand square feet of green roofs; gym with a yoga area; secure indoor parking with an available visitor area (extra fee, noted in words, no currency symbol). Items reveal in a staggered rise as the list scrolls into view. An olive or sand background panel may sit behind this section to break the stone-grey rhythm.

## §8 Press

Eyebrow "In the Media". Large statement: "They are talking about us", words rising on scroll. Five press cards in a row that scrolls horizontally on smaller screens, each with a fictional publication wordmark, a fictional headline, a date, and a "Read the article" rolling-text link:

- The Tamarind Gazette — "When the new transit line changes the face of a neighbourhood" — April 17, 2026.
- Quince Developments newsroom — "Quince Developments unveils Folio Living Tamarind Quarter, a new residential project in the heart of the district" — September 15, 2025.
- City Property Wire — "Quince Developments launches Folio Living Tamarind Quarter multifamily project in Tamarind City" — September 18, 2025.
- Construction Journal — "Quince Developments begins construction of a thirteen-storey residential tower in the Tamarind Quarter" — September 17, 2025.
- Green Building Review — "First sod turned for Folio Living Tamarind Quarter in Tamarind City" — September 16, 2025.

All headlines are fictional and written in English. Cards have hairline borders, a placeholder thumbnail box, and a hover lift.

## §9 Appointment call to action

A centred block: the fictional address line "1200 Tamarind Avenue, Tamarind Quarter" as a small eyebrow, then the large statement "Book an appointment to discuss your next folio in life." with words rising on scroll, and a prominent orange pill button "Book an appointment" with rolling-text hover. Keep the wording playful but entirely fictional.

## §10 Pre-footer media and inspiration

A full-bleed media panel (a third looping muted video placeholder, 1764 by 1176, about 25rem tall on phones and 50rem on desktop) whose mask un-clips from the bottom as it scrolls into view, with the content below it rising to meet it (measured values in section 8A). Over or under it: eyebrow "Get inspired", large statement "Your new folio in life starts here", and a social link "Follow us on Instagram" with the fictional handle written as folioliving.tamarind on the example pattern, for example "find us at folioliving.example/tamarind for daily updates" written mid-sentence. Any gallery imagery is labelled placeholder boxes; no photographs of people.

## §11 Footer and newsletter

Footer on the ink or olive background with stone-grey text. Top: the statement "Stay up-to-date with developments by subscribing to our newsletter", an email input and a "Subscribe" pill button with rolling-text hover, and a consent line: by subscribing, you agree to receive promotional emails from Folio Living, with a Privacy Policy link. Middle columns: Address (the fictional address, a fictional postal code omitted or clearly fictional, a note that the leasing office entrance is via the side street, and a "View on map" rolling-text link); Contact us (the fictional leasing email written mid-sentence and no phone number, or a clearly fictional masked number); Media enquiries (a fictional contact name, for example "Alexandra Perrin", with a fictional example-domain email written mid-sentence). A credit line "A Quince Developments project". Bottom row: a fictional copyright line with the current year and the Folio Living name, plus a Privacy Policy link. The newsletter form does not submit anywhere; on submit, show a short fictional thank-you message in place.

## §8A Motion Table

Every animation on the page, with trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, the source of the value (CDP = rendered capture of the reference page, CSS = measured in the reference stylesheet, JS = literal in the reference scripts, not recorded = no measured value exists), and the reduced-motion fallback. The rendered capture recorded 164 animation events during load and scroll, including the intro sequence and the word-reveal system, so CDP values below govern where they exist. Under prefers-reduced-motion, the reference stylesheet forces every animation and transition duration to 0.001ms, iteration count to 1, and scroll behaviour to auto; replicate that globally.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source | Reduced motion |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Intro line and mask hole width | 80vw → 90vw | 900, delay 0 | cubic-bezier(.16,1,.3,1) in CSS; rendered easing reported linear | CDP + CSS | Overlay skipped |
| 2 | Page load | Intro reveal mask hole height and width | height 0, width 90vw → height 105vh, width 100vw | 850, delay 1000 (CSS delay token 100; rendered delay 1000 governs) | cubic-bezier(.16,1,.45,1) in CSS; rendered easing reported linear | CDP + CSS | Overlay skipped |
| 3 | Page load | Intro line widening to full viewport | 90vw → 100vw | 850, delay 1000 | cubic-bezier(.16,1,.45,1) in CSS; rendered easing reported linear | CDP + CSS | Overlay skipped |
| 4 | Page load | Intro logo mark top half, transform | translateX(-16px) phones / -48px desktop → 0 | 900, delay 0 | cubic-bezier(.16,1,.3,1) in CSS; rendered easing reported linear | CDP + CSS | Mark shown in place |
| 5 | Page load | Intro logo mark bottom half, transform | translateX(+16px) phones / +48px desktop → 0 | 900, delay 0 | cubic-bezier(.16,1,.3,1) in CSS; rendered easing reported linear | CDP + CSS | Mark shown in place |
| 6 | Scroll into view | Statement words rising (word spans, transform) | translated down and clipped → resting position; spring-sampled easing curve | 1000, stagger 30 per word (delays 0, 30, 60, 90, 120, 150, 180, 210, 240, 270 observed) | spring-sampled linear() curve, fast start settling to 1 | CDP | Words shown in place |
| 7 | Scroll into view | Statement words companion fade (same spans, opacity) | opacity 0 → 1 | 250, same 30 stagger as row 6 | linear | CDP | Opacity 1 immediately |
| 8 | Scroll into view | List rows and blocks rising (travel times, inclusions, press) | translated down → resting; spring-sampled easing | 1000, stagger 50 per row (delays 0 to 400 observed) | spring-sampled linear() curve | CDP | Rows shown in place |
| 9 | Scroll into view | List rows companion fade (opacity) | opacity 0 → 1 | 250, same 50 stagger as row 8 | linear | CDP | Opacity 1 immediately |
| 10 | Scroll into view | Wide media and card blocks rising | translated down → resting; spring-sampled easing | 1000, stagger 100 per block (delays 0, 100, 200, 300, 400 observed) | spring-sampled linear() curve | CDP | Blocks shown in place |
| 11 | Scroll into view | Wide blocks companion fade (opacity) | opacity 0 → 1 | 250, same 100 stagger as row 10 | linear | CDP | Opacity 1 immediately |
| 12 | Scroll into view | Pre-footer media mask clip-path | inset(0 0 100% 0) → inset(0 0 0 0) | 1000, delay 0 | cubic-bezier(.16,1,.3,1) | CDP | Fully un-clipped |
| 13 | Scroll into view | Pre-footer content block rising to meet media, transform | translateY offset (about -50rem start position on desktop) → resting | 1000, delay 0 | cubic-bezier(.16,1,.3,1) | CDP | Resting position |
| 14 | Scroll direction change | Fixed header slide away / return, transform | translateY(0) → translateY(-100%) and back | 1200 | cubic-bezier(.19,1,.22,1) expo-out | CDP + CSS | Header always visible |
| 15 | Scroll into view | Section container transform settle (two containers observed) | offset → resting | 1000 | cubic-bezier(.165,.84,.44,1) quart-out | CDP + CSS | Resting position |
| 16 | Hover | Rolling-text button labels, transform | first copy shown → second copy rolls up | 700 (utility class used 15 times) | cubic-bezier(.19,1,.22,1) expo-out | CSS | Instant label swap |
| 17 | Hover | Underline link effect, underline scaleX | 0 → 1, origin left | 700 | cubic-bezier(.19,1,.22,1) expo-out (a cubic-bezier(.4,0,.2,1) fallback is also declared) | CSS | Underline shown instantly |
| 18 | Hover / state | Generic colour and background transitions | rest → hover | 200 (used 13 times) | cubic-bezier(.19,1,.22,1) where the expo utility is applied | CSS | Instant |
| 19 | Hover / state | Slow transform transitions on media and cards | rest → hover scale/offset | 1000 (used 10 times) | cubic-bezier(.19,1,.22,1) expo-out | CSS | No transform |
| 20 | Hover / state | Single extra-slow transition (header-adjacent element) | rest → changed | 1200 (used once) | cubic-bezier(.19,1,.22,1) expo-out | CSS | Instant |
| 21 | Hover / state | Single short transition | rest → changed | 300 (used once) | not stated beyond utility defaults | CSS | Instant |
| 22 | Default | Base transition utility (all properties) | rest → changed | 150 | cubic-bezier(.4,0,.2,1) | CSS | 0.001ms global rule |
| 23 | Page navigation | Route progress bar width | 0 → full | 210 | ease-in-out | CSS | Instant |
| 24 | Page navigation | Route progress bar hide, top | shown → slid up | 800 | ease | CSS | Instant |
| 25 | Hover | Rich-text links, colour | ink → accent | 200 | cubic-bezier(.4,0,.2,1) | CSS | Instant |
| 26 | Click | Menu overlay open/close | closed → open | not recorded | not recorded | not recorded | Instant toggle |
| 27 | Continuous | Hero and pre-footer video loops | muted autoplay loop, poster frame first | loop length not recorded | n/a | CSS/HTML attributes | Poster frame only, no autoplay |
| 28 | Scroll | Parallax on media panels, if any | — | not recorded | not recorded | not recorded | No parallax |

Implementation notes: the word and row reveals (rows 6 to 11) are driven by JavaScript with the Web Animations API — each reveal pairs a 1000ms spring-sampled transform with a 250ms linear opacity fade at the same delay. Reproduce the spring feel with a sampled linear() easing that rises quickly (about 0.34 at 5 percent, 0.65 at 10 percent, 0.86 at 17 percent, 0.97 at 50 percent) and settles to 1 at 100 percent, or with a spring integrator tuned to the same curve; a cubic-bezier(.16,1,.3,1) approximation is acceptable if linear() sampling is unavailable. Trigger reveals with IntersectionObserver, once per element. No JavaScript duration, easing-array, stagger, stiffness, or damping literals were found in the reference scripts, so all JS-driven values above come from the rendered capture. Free alternatives: the Web Animations API plus IntersectionObserver covers every row; no animation library is required.

## Responsive

The main layout switch is 800px; secondary breakpoints at 360px, 430px, 620px, 760px, 890px, 1120px, 1360px, 1560px, 1600px, 1920px, 2048px, and 3840px mostly scale type, gutters, and media heights fluidly.

- Below 800px: single column throughout; hero uses the tall video placeholder; statement type about 40px; unit rows stack with the placeholder image on top; travel-time and inclusion lists one column; press cards become a horizontal scroll row; footer columns stack; header keeps wordmark, Menu, and one appointment pill, with the available-units pill moving into the menu if space is tight.
- At 800px and above: two-column neighbourhood and inclusions layouts; statement type rises toward 80px; pre-footer media about 50rem tall; intro logo offset grows from 16px to 48px; press cards sit in a five-across row or a wide scroll row.
- At 390px wide the reference capture showed a 39px top heading, a page height of about 9863px, and no horizontal overflow; your build should behave the same at that width.
- Very wide screens (1920px and above): keep growing gutters and type rather than capping the column early, while keeping line lengths readable.

## What does not exist

- No unit detail pages, floor plans, availability calendar, or booking flow; unit rows and appointment buttons are placeholder links.
- No map embed; "View on map" is a placeholder link.
- No real photographs, real press logos, real publication names, or real social feed; all media is labelled placeholders and all press entries are fictional.
- No language switcher behaviour is specified on this page, and all copy is in English.
- No chat widget, cookie banner behaviour, or account login.
- No pricing beyond the five starting rents spelled out in words; no fees table and no currency symbols or codes anywhere.

## Build

Build one self-contained page (a single HTML file with embedded CSS and JavaScript is ideal). Structure it as: skip links; intro overlay; fixed header with rolling-text pills and full-screen menu; video hero with rising-word statement; unit types; neighbourhood; inclusions; press; appointment call to action; pre-footer media with inspiration statement; footer with newsletter. Use CSS custom properties for every token in section 1. Split statement headings into word spans in JavaScript (or pre-split them in markup) and reveal them with the paired 1000ms spring transform and 250ms fade from section 8A, staggered 30ms per word; reveal list rows with a 50ms stagger and wide blocks with a 100ms stagger. Implement the intro sequence with the CSS keyframes and delays in rows 1 to 5, removing the overlay afterwards. Implement header hide-on-scroll with the 1200ms expo transition. Videos are muted, looping, playsinline placeholder panels with poster frames and labels. Ensure keyboard access: menu and buttons fully operable, visible focus rings in the accent orange, aria-expanded on the menu button, and the intro overlay never trapping focus.

## Verify

Before finishing, check: the intro sequence plays once (line expanding 80vw to 90vw over 900ms, reveal at a 1000ms delay over 850ms) and is skipped under reduced motion; statement words rise with the 1000ms spring transform, 250ms fade, and 30ms stagger; list rows stagger at 50ms and wide blocks at 100ms; the header slides with the 1200ms expo curve; rolling-text buttons roll over 700ms; the pre-footer mask un-clips over 1000ms with cubic-bezier(.16,1,.3,1); reduced-motion mode collapses all durations to 0.001ms; the layout has no horizontal overflow at 360px, 390px, 800px, 1280px, and 1920px, with a roughly 39px top heading at 390px; rents are spelled out in words with no currency symbols or codes; no real development, developer, place, publication, person, address, or handle appears anywhere; example-domain addresses appear only mid-sentence; and all imagery and video is labelled placeholders with no photographs of people.
