---
title: Corvid Films — A Photographer Duo on One Black Screen
sourceUrl: https://jasperfilms.framer.website/?via=fouroom
siteType: Portfolio
author: agot
tags: black single screen, photographer duo, stacked image card, giant wordmark, live clock
---

# Corvid Films — A Photographer Duo on One Black Screen

## Role

You are a senior front-end developer building a stark, single-screen portfolio homepage for a fictional photographer duo. You are fluent in semantic HTML, modern CSS, choreographed entrance timelines, hover image swaps, and precisely timed easing curves. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, client, price, or claim that the specification does not describe.

## Goal

Build one black screen, exactly one viewport tall, that never scrolls on desktop. A giant wordmark occupies the top-left. Top-right sit a city label, a live clock, and two nav words, WORK and INFO, with animated underlines. Dead centre sits a small stack of four-by-three photograph placeholders that react to the pointer. Bottom-left, four lines of large white type introduce the duo in plain sentences. Bottom-right, one white pill button invites a booking. Before any of that settles, a white loading veil with a sweeping gradient plays for roughly five seconds while the four introduction lines rise into place one after another. Colour is only black, white, and one deep slate for secondary text on light grounds. Motion is a single long, confident entrance and small hover responses; there is no scroll choreography because there is no scroll.

All brand names, people, places, and copy in this specification are fictional placeholders invented for this build. Every photograph is a labelled placeholder box; do not hotlink, embed, or reproduce any real logo, screenshot, or artwork.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The duo is Corvid Films, the two fictional photographers are Ellis Hart and Rowan Blake, and the fictional base city is the harbour town of Portmere. Never write any real company, client, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: the centre photograph stack and any hover variant are labelled boxes with a dashed inner border and a caption such as "Placeholder: editorial portrait, four by three". Placeholder grounds may use muted photographic gradients so the stack still reads as imagery; they must not load image files.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and reduced-motion behaviour.
- The page must never trap the visitor: the loading veil always clears, content is reachable with JavaScript disabled or animations reduced, and the nav words are real links with visible focus states even though they point at in-page anchors in this build.
- Accessibility: visible focus states on both nav links and the pill button; the clock is decorative and hidden from assistive technology, with the city label readable as plain text; the introduction lines are a real heading and paragraph text, not images of words.

# Replica Specification

## §1 Palette and type

Almost pure monochrome. Measured values, to be used exactly:

- Ground black: #000000, the full viewport. Type white: #FFFFFF for the wordmark, nav, city label, clock, and introduction lines.
- Deep slate: #1C2B33, the secondary ink used for text on the white loading veil and for any caption set on a light placeholder ground. It is the only non-neutral colour in the system.
- Placeholder grey: neutral grey at 35 percent opacity behind each centre photograph placeholder, so the stack reads as layered cards even before captions are read.
- Pill button: white ground #FFFFFF with black type #000000. Nav underlines: white, 3px tall.
- The loading veil is white #FFFFFF with a soft vertical gradient layer twice the viewport height that sweeps through it; gradient stops stay within white and very light grey, never colour.

Type is one grotesque sans family in several weights, system stack in this build. The wordmark is not live text at desktop size: it is a vector-style lockup occupying roughly 920px by 283px at the top-left of a 1920px viewport, set in the heaviest weight, tight letter-spacing around minus 0.02em, white on black; in this build render it as very large live text or inline vector shapes spelling the fictional name, scaled to the same footprint, never as an image. Nav words, city label, and clock are 16px, weight 650 in the reference scale, letter-spacing minus 0.32px, uppercase for the city and nav, tabular figures for the clock. The four introduction lines are 36px, same heavy weight, letter-spacing minus 0.72px, line-height 40px, each line its own row 40px tall. The pill label is 13px. On phones the introduction lines step down to about 24px and the wordmark scales to the viewport width. No italics, no serif, no second family anywhere.

Layout is absolute within one viewport: 40px page margins on desktop, 20px for the introduction block's left edge, wordmark top-left, meta cluster top-right, photograph stack centred, introduction bottom-left, pill bottom-right. There are no cards with shadows, no borders except placeholder dashes, and no rounded corners except the pill.

## §2 Loading veil and entrance timeline

On load, a white veil covers the viewport. A gradient layer 200 percent of the viewport height sweeps vertically through the veil, and the veil itself plays a two-part exit: a long linear drift of 10000ms that carries the gradient, with a 790ms linear movement beginning at a 1400ms delay. The practical reading for this build: the veil holds white for roughly the first second and a half, then lifts and clears so the black screen and centre stack are revealed, and it must be fully gone and removed from the accessibility tree well before the introduction lines finish. The veil never blocks pointer input after it starts clearing, and a visitor with reduced motion, or with JavaScript disabled, sees the settled black screen immediately with no veil at all.

The introduction lines are the last to arrive. Each of the four rows starts translated 200px down and rises to rest over 1300ms with the ease cubic-bezier(0.23, 1, 0.32, 1), delays staggered by 50ms: first row at 4700ms, second at 4750ms, third at 4800ms, fourth at 4850ms, all measured from navigation start in the reference timing. In this build keep the same relative choreography — veil, then wordmark and stack already present, then the four rows rising in quick succession — but you may compress the absolute wait so the last row settles by about three seconds; if you compress, keep the 50ms stagger, the 1300ms duration, the 200px travel, and the easing exact, and note the compression in a code comment. The wordmark, nav cluster, centre stack, and pill are present from the first black frame; they do not fade in separately.

## §3 Wordmark and top-right meta cluster

Wordmark: top-left, inset 40px from the top and left edges, footprint about 920px wide and 283px tall on a 1920px viewport, spelling the fictional duo name in two stacked words, white, heaviest weight, letter-spacing tight enough that letters nearly touch. It is a link back to the top of the page, which on this single screen simply replays nothing and moves nothing. On smaller screens it scales down proportionally and never overlaps the meta cluster; below tablet width it spans most of the viewport width on one or two lines.

Meta cluster: top-right, baseline aligned at 40px from the top. From left to right: the city label "PORTMERE, NORTH COAST" in uppercase 16px, a live clock showing the visitor's local time in hours and minutes with a meridiem marker, updating every second, then the nav words WORK and INFO, also 16px uppercase, spaced about 40px apart, the pair ending flush with the 40px right margin. Each nav word carries an underline system: a resting white bar 3px tall sits below the word, and on hover a second bar sweeps in from the left while the resting bar offsets, giving a rolling underline effect; the exact hover timing is in section 8A and is honestly labelled as inferred from structure rather than rendered in capture. WORK and INFO are anchors to in-page targets in this build — WORK to the centre stack, INFO to the introduction block — because this specification covers the homepage screen only.

## §4 Centre photograph stack

Dead centre of the viewport sits a stack of five four-by-three photograph placeholders, each 376px by 282px on a 1920px viewport, perfectly aligned so only the top card is fully visible, with the grey placeholder ground showing at the edges. Each card is labelled, for example "Placeholder: editorial portrait one, four by three" through five, with muted gradient grounds in different tonal families — warm grey, slate blue-grey, pale stone, deep charcoal, soft sage — so swapping cards is visible even without real photography. The stack container clips overflow; cards beneath the top one are offset far below the clip area in the reference structure, which this build may simplify to a simple stacked deck with the same visible result.

Pointer behaviour: moving the pointer over the centre of the stack reveals a hover-centre variant card fading in over the top card; moving toward the left edge reveals a hover-left variant; leaving the stack fades both variants out. Clicking or tapping the stack, or pressing Enter while it is focused, advances the deck: the top card slides down and fades while the next card takes its place, cycling through all five and wrapping around. Keyboard focus on the stack is visible with a white outline offset from the card edge. The stack is the only imagery on the page; there is no gallery grid, no thumbnail strip, and no caption under the stack. Hover timings are in section 8A, labelled as structure-inferred where capture could not trigger them.

## §5 Introduction lines and pill button

Bottom-left, starting 20px from the left edge and occupying the last 180px of viewport height, four rows of 36px white type, each row 40px tall, left-aligned, reading exactly as fictional copy:

- Row one: "Corvid Films is a photographer duo"
- Row two: "Ellis Hart and Rowan Blake."
- Row three: "Based out of Portmere. Available for hire."
- Row four: "Worldwide. Copyright 2026"

The rows rise in sequence as described in section 2 and then sit still; they are not links and do not react to hover. Row one is the page heading for assistive technology; rows two to four are a single paragraph broken into visual rows.

Bottom-right: one white pill button, about 142px wide and 36px tall, fully rounded, black 13px label reading "Start a booking", inset from the right edge by about 20px and aligned with the third introduction row. It is a mail link to the fictional address hello@corvidfilms.example, and on hover the pill inverts to black ground with white type and a white outline; the transition timing is in section 8A. No price, no currency, and no second button appear anywhere on the screen.

## §6 What the screen deliberately leaves out

The restraint is the design. There is no footer, no social row, no client list, no services list, no testimonial, no scroll indicator, and no menu button at desktop size. The WORK and INFO destinations exist in the reference site as separate pages; in this build they are in-page anchors only, and no work grid or info page is to be invented. A video component exists in the reference bundle for other pages, but the homepage screen renders no video element, and none is to be added here. The clock and city label are the only dynamic text. If a detail is not described in this specification, it does not go on the screen.

## §8A Motion Table

Sources are labelled per row: CDP rendered means measured in a real browser session loading the page and hovering the screen; JS literal means read from the served script bundle; structure-inferred means the variant states exist in the served markup but the capture could not trigger the transition, so timing is specified from the site's own tween defaults and labelled honestly. Where sources disagree, CDP rendered wins. The signature ease is cubic-bezier(0.23, 1, 0.32, 1); secondary eases are cubic-bezier(0.165, 0.84, 0.44, 1) for fades and cubic-bezier(0.76, 0, 0.24, 1) for page-level moves. Library column: the reference behaviour is achievable with the Motion library plus Lenis where scrolling exists; the free alternative for every row is vanilla JavaScript with the Web Animations API and CSS transitions, and that alternative is acceptable for this build. Reduced-motion fallback for every row unless stated otherwise: no veil, no travel, no hover swap animation; elements appear in their final state, and the stack still advances on click or Enter with an instant swap.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load | Loading veil gradient layer translateY | Sweeps through the white veil | 10000ms linear drift, no delay | linear | None; page does not scroll | Motion tween; free: WAAPI | Veil skipped entirely | CDP rendered, 10000ms linear |
| 2 | Page load | Loading veil exit movement | White veil lifts and clears to reveal black screen | 790ms, 1400ms delay, two movements | linear | None | Motion tween; free: WAAPI | Veil skipped entirely | CDP rendered, 790ms at 1400ms delay, twice |
| 3 | Page load, after veil | Introduction row one translateY | 200px down to rest | 1300ms, 4700ms delay | cubic-bezier(0.23, 1, 0.32, 1) | None | Motion tween; free: WAAPI | Row shown in place | CDP rendered and JS literal agree |
| 4 | Page load, after veil | Introduction row two translateY | 200px down to rest | 1300ms, 4750ms delay, 50ms after row one | cubic-bezier(0.23, 1, 0.32, 1) | None | Motion tween; free: WAAPI | Row shown in place | CDP rendered and JS literal agree |
| 5 | Page load, after veil | Introduction row three translateY | 200px down to rest | 1300ms, 4800ms delay, 50ms after row two | cubic-bezier(0.23, 1, 0.32, 1) | None | Motion tween; free: WAAPI | Row shown in place | CDP rendered and JS literal agree |
| 6 | Page load, after veil | Introduction row four translateY | 200px down to rest | 1300ms, 4850ms delay, 50ms after row three | cubic-bezier(0.23, 1, 0.32, 1) | None | Motion tween; free: WAAPI | Row shown in place | CDP rendered and JS literal agree |
| 7 | Pointer over stack centre | Hover-centre variant card opacity | 0 to 1 over the top card, and back on leave | 1000ms, no delay | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Motion variant; free: CSS opacity transition | Instant swap or no variant | Structure-inferred; variant exists at opacity 0, timing from bundle tween default |
| 8 | Pointer over stack left edge | Hover-left variant card opacity | 0 to 1 over the top card, and back on leave | 1000ms, no delay | cubic-bezier(0.165, 0.84, 0.44, 1) | None | Motion variant; free: CSS opacity transition | Instant swap or no variant | Structure-inferred, same basis as row 7 |
| 9 | Click, tap, or Enter on stack | Top card translateY and opacity; next card takes its place | Top card slides down out of the clip while fading; deck cycles through five cards | 1500ms | cubic-bezier(0.23, 1, 0.32, 1) | None | Motion tween; free: WAAPI | Instant swap | JS literal tween family; click advance not triggered in capture, labelled honestly |
| 10 | Hover or focus on WORK or INFO | Underline bars translateX and opacity | Resting bar offsets while hover bar sweeps in from the left, 3px tall | 450ms | cubic-bezier(0.4, 0, 0.1, 1) | None | Motion variant; free: CSS transform transition | Underline appears instantly | Structure-inferred; bars measured at 3px, timing from bundle ease family |
| 11 | Hover or focus on pill button | Pill background-color, color, outline | White ground black type to black ground white type with white outline | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) | None | CSS transition; free: same | Instant invert | JS literal ease family; hover state specified for this build |
| 12 | Every second | Clock text content | Current local time, hours and minutes with meridiem | Instant text update, no animation | None | None | Vanilla JavaScript interval; free: same | Kept; it is text, not motion | CDP rendered static value; live update is the component's purpose |
| 13 | Navigating to WORK or INFO in the reference | Page transition scale and translateY | Incoming page from scale 1.5 and translateY minus 100 percent to rest; outgoing to translateY 100 percent | 1500ms | cubic-bezier(0.76, 0, 0.24, 1), spring parameters stiffness 400, damping 30 recorded in bundle | Replaces scroll entirely | Motion page transition; free: WAAPI on anchor swap | Instant | JS literal only; not built here because destinations are anchors, recorded for completeness |

Rows 1 to 6 are the rendered truth of this screen: seven animation events were captured in total, and the four introduction rows plus the veil movements account for all of them. The veil rows are entrance choreography, not a spinner; even excluding the veil entirely, the four 1300ms row rises are genuine site motion. Rows 7 to 11 could not be triggered in the capture session — hover variants sat at opacity 0 and the stack did not advance under synthetic pointer movement — so their timings are specified from the bundle's own tween defaults and labelled structure-inferred rather than presented as measured. Row 13 describes other pages and must not be built into this single screen.

## Responsive

Desktop at 1920 by 1000: one viewport, no scroll, wordmark 920 by 283 top-left, meta cluster top-right, stack 376 by 282 centred, introduction rows 36px bottom-left, pill bottom-right. At tablet widths the wordmark scales to about 60 percent of viewport width, the stack shrinks proportionally keeping its four-by-three ratio, and introduction rows step down to 28px. At 390 by 844 the screen remains one viewport tall with no horizontal overflow: wordmark spans most of the width at the top, city label and clock sit under it in a row, WORK and INFO remain top-right at 14px, the stack centres at about 300px wide, introduction rows are 24px with 30px line-height stacked bottom-left, and the pill sits above the introduction block at the right so nothing overlaps. Touch targets for WORK, INFO, the pill, and the stack are at least 44px tall on phones. The entrance timeline is identical at every size; only geometry scales.

## What does not exist

- No scrolling content, footer, or second section on the homepage; the screen is the page.
- No work grid, project pages, info page, about text beyond the four introduction lines, or contact form; WORK and INFO are anchors in this build.
- No prices, currency, basket, or checkout; the pill is a booking mail link only.
- No video element, audio, carousel controls, thumbnail strip, or captions under the stack.
- No menu button, hamburger, search, account, newsletter, chat widget, or consent banner in this build.
- No real photography, logo artwork, client names, or social links; every visual is a labelled placeholder box or live text.

## Build

Build one HTML file with embedded CSS and JavaScript. Structure: loading veil, header containing wordmark link and meta cluster with city label, clock, and WORK and INFO links, main containing the centre stack as a focusable button-like region with five placeholder cards plus two hover variant cards, the introduction block as heading and paragraph rows, and the pill mail link. Use CSS custom properties for the palette in section 1 and the three easing curves. Drive the entrance with the Web Animations API on a single timeline so veil and row delays stay in sync, and remove the veil from the DOM when it clears. Implement hover variants with pointer-position zones over the stack and CSS opacity transitions; implement deck advance with a small state index and WAAPI slide, wrapping after the fifth card. Update the clock once per second from local time. Keep everything self-contained and offline-capable; with JavaScript disabled the settled screen must render complete without the veil.

## Verify

- Open the page at 1920 by 1000: black screen, no scrollbar, wordmark top-left at about 920 by 283, city label, clock, WORK and INFO top-right, stack centred at 376 by 282, four introduction rows bottom-left, white pill bottom-right.
- Reload and watch the entrance: white veil holds, then clears; the four introduction rows rise 200px over 1300ms each with 50ms stagger and the signature ease, settling in order.
- Hover the stack centre and left edge: the matching variant card fades in over 1000ms and out on leave. Click the stack five times and press Enter on it once focused: the deck cycles through all five cards and wraps, each advance taking 1500ms.
- Hover and tab to WORK, INFO, and the pill: underlines sweep, pill inverts, focus states are clearly visible, and the clock updates every second.
- Resize to 390 by 844: still one viewport, no horizontal overflow, nothing overlaps, introduction rows readable at 24px, touch targets at least 44px.
- Enable reduced motion and reload: no veil, no rising rows, settled screen immediately, stack still advances instantly on click or Enter.
- Disable JavaScript and reload: the complete settled screen renders with no veil covering it.
- Search the file for currency symbols, real brand or person names, external URLs, and image or video file references: there must be none; the only email domain present is the fictional example domain, never at the end of a sentence.
