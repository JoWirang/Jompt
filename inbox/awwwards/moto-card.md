---
title: Talmera — A Membership Card for People Who Move
sourceUrl: https://www.moto-card.com/
siteType: Finance
author: agot
tags: membership card, dark editorial, pinned scroll, globe canvas, accordion
---

# Talmera — A Membership Card for People Who Move

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional premium membership card. You work from measured values only: colours, type sizes, durations and easings in this specification come from the served stylesheet, the served inline scripts, or a rendered-motion capture of the reference page. Scroll-driven canvas and card scenes are described by their measured parameters; where capture could not record a script-driven tween as a browser animation event, the row is labelled script-measured rather than observed.

## Goal

Build one long, dark, quiet page that presents a card as the entry point to a wider membership: global spending with no conversion fees, a round-the-clock concierge, and preferred access to hotels, dining, travel, experiences and wellness. The page opens with a loader and a video hero, pins a rotating globe scene, pins a three-dimensional card scene, runs opposing columns of transaction figures, stacks concierge panels, lists five places categories, scrolls a marquee into a partner-network statement, answers questions in grouped accordions, and closes with an application call. An application dialog with a monthly and annual fee toggle sits above the page. All copy is fictional English; all imagery, video and three-dimensional scenes are labelled placeholders or drawn approximations.

## Rules

- One page, no routing, no backend, no real application flow. The dialog form is a visual placeholder with client-side states only.
- No real brand, payment network, person, place, product, price or sentence from any existing site appears anywhere in the build. The company, its figures and its words are invented.
- Media are labelled placeholders: a framed block carrying a caption such as "Placeholder: card floating over dark water, slow drift". Never hotlink imagery and never reproduce a real photograph or a real card design.
- Motion values are measured. Use the durations, easings, scrub settings and pin lengths in the motion table exactly; do not replace them with generic fades.
- Smooth scrolling is part of the feel, but it must release instantly for reduced-motion users and must never trap keyboard scrolling.
- The page must not scroll horizontally at 390px wide; capture verified scroll width equal to inner width on mobile.
- Contact details use a reserved example domain, for instance hello@talmera.example, and never appear as the final token of a sentence.
- Amounts are written in words, never with currency symbols or codes. Transaction figures in the numbers section are invented numerals with invented three-letter unit labels, never real currency codes.

## Capture caveat

No live browser observation was available for this specification. Structure and values come from the raw served HTML, CSS and JavaScript plus a headless rendered-motion capture. The standard load capture timed out waiting for full load, so capture ran with a domcontentloaded wait plus scrolling, and again with hover and click interaction. Most motion on the reference page is script-driven tweening, which the browser animation timeline does not record as animation events; capture therefore recorded few browser-level events, and the bulk of the motion table is honestly labelled script-measured or stylesheet-measured. Treat untriggered states, such as the open dialog, as measured from code, not seen working.

# Replica Specification

## §1 Palette and type

The palette is near-black and pale grey-green, with theme inversion between sections. Measured custom properties:

- Dark ground: #080808, with a deeper variant #08080a.
- Grey scale: #1c2227, #20272c, #212528, #666f76, #838a8f, #c0c4c6, #dfe3e3, #e1e5e5.
- Light ground and light ink: #e1e5e5; pure white #ffffff for emphasis and card faces.
- Secondary greys in components: #7f808a, #5d6c7b, #222326, #fafafa, #f9f8f6.
- Accent blues appear only in small interface details: #3898ec and #0082f3.
- Error red #ea384c, used only for form error text.
- Navigation colour swaps between #e1e5e5 on dark sections and #080808 on light sections, tweened as a custom property while scrolling.
- Radii: pills at 99vw and 9999px, large panels at 42px and 32px, small controls at 3px, circles at 50 percent.
- Global side padding 3.2rem on desktop, three percent on small screens; section padding steps of 8rem, 10rem and 12rem; container widths 60rem, 100rem and full width.

Type is one neo-grotesque sans family throughout, Arial and Helvetica Neue as fallbacks, weight 500 for most text, letter-spacing between -0.008em and 0, line-height 1 for display and 1.3 for body copy.

- Display heading one: 6.4rem on desktop (capture measured the rendered hero heading at 64px), 3.6rem in the small-screen scale, and about 37.3px rendered at 390px wide.
- Heading two: 5.2rem desktop, 3.2rem small. Heading three: 4.2rem desktop, 3.2rem small. Heading four: 2.4rem desktop, 1.6rem small.
- Body: 1.6rem desktop, 1.4rem small. Small text steps at 14px, 16px, 18px and 32px appear in components.
- Headlines are uppercase; body copy is sentence case; labels are small uppercase with wide tracking.

Signature motion language: long, soft tweens. Durations cluster at 200ms, 250ms, 450ms, 650ms, 800ms, 900ms, 1000ms, 1400ms, 2000ms and 2700ms, eased with power curves: power1 in-out for the navigation, power2 in-out and power3 out for reveals, power3 in-out for panel changes, and linear easing for scrubbed scenes. A free equivalent for every power curve is a cubic-bezier approximation or the same curve in any tween library.

## §2 Loader and navigation

On first load a loader covers the viewport with the brand mark centred. The mark starts blurred and transparent, sharpens over 900ms, the loader layer scales to 1.2 from the centre while the mark fades over 700ms, then the loader is removed and the hero video starts (script-measured timeline). A small time readout fades in during the sequence. The loader must never block content if scripting fails, and a plain spinner keyframe (800ms linear infinite rotation) exists in the stylesheet for loading states inside components; it is a utility, not a brand moment.

The fixed navigation carries the wordmark left, two text links centre, and an application pill button right, plus a burger control on small screens that stops and starts smooth scrolling as it toggles. The navigation enters late: it starts translated up and transparent, then settles over 2000ms with power1 in-out easing on a timeline delayed 3500ms (script-measured), so the hero speaks first. While scrolling, the navigation colour custom property tweens between light and dark as sections pass beneath it, scrubbed from the section top reaching 100px from the viewport top to the section top reaching the viewport top (script-measured). Anchor jumps animate over 2000ms with a cubic in-out easing function.

Four live clocks in the hero area show invented city labels with ticking times; they are text only, updated once per second, and pause when off screen.

## §3 Hero

The hero fills the first viewport: a muted, inline, looping video placeholder (labelled "Placeholder: slow aerial drift over a night coastline") under a dark scrim, the four clocks across the top, a giant uppercase headline of three short words, and one application pill button. Headline and button start translated down and transparent, then rise over 2700ms with power3 out easing beginning at 1200ms into the intro timeline (script-measured). Below the fold line, three small status chips cycle: invented confirmations such as a booking held, a table confirmed, a transfer settled. Each chip fades and unblurs in over 1000ms with power2 in-out, holds, then leaves upward with an 8px blur over 1000ms, the cycle repeating with a 2000ms gap between changes (script-measured).

## §4 Globe section

The second section pins for two and a half viewport heights of scroll (pin spacing off, scrub smoothing of one second) while a canvas globe scene plays: a dotted sphere with location points, drawn as a labelled placeholder canvas with a drawn approximation acceptable. As scroll progresses, the globe scales down to forty percent of its size over the first 900ms of timeline time with power2 out easing, its opacity uniform fades, and the location points fade and drop 24px over 250ms with a random stagger totalling 200ms and linear easing (script-measured). A large uppercase headline and one supporting sentence sit over the scene; the sentence promises one membership at home and abroad, in fictional words. Reduced-motion users see the globe at rest, unpinned, with all points visible.

## §5 Card section

The third section pins the card scene: pin length 3000px of scroll, scrubbed directly, the card turning one full rotation while a light tube travels thirteen units behind it (script-measured configuration). The card itself is a labelled placeholder slab, dark with a pale edge, carrying only the fictional wordmark and a generic chip rectangle; never a real card number, network mark or hologram. The card rises two units into place over 500ms with power3 out as the section enters, and the section headline unblurs from a one-rem blur and eight percent downward offset to sharp over 200ms starting at 400ms into the timeline (script-measured). A blur pass at half resolution with amount 1.5 softens the background tube. Copy beside the scene states that the card is only the beginning, with an application button.

## §6 Numbers section

On an inverted light ground, opposing columns of transaction rows scroll past each other: nineteen rows in the served markup, cloned to build a mirrored right column. Each row pairs an invented amount numeral with an invented three-letter unit label and a short invented merchant word. Rows drift continuously in opposite directions, speed tied to scroll velocity, and the whole block is headed by a statement about spending anywhere with no conversion fees, plus three short feature words. Figures are fictional; no real currency codes, symbols or merchant names appear. The columns pause under reduced motion and are hidden from assistive technology as decoration, with the statement carrying the meaning.

## §7 Concierge section

A dark section presents round-the-clock concierge access. Background layers parallax from minus ten percent vertical offset to zero, scrubbed across the section. Content columns rise into place scrubbed with a smoothing of 0.25 seconds between the section top hitting the viewport bottom and the section top hitting the viewport top. A pinned inner wrap holds a large logo mark that fades in over 200ms near the end of the scroll, then hides when the section leaves and returns on scroll back (script-measured). Three feature rows name dedicated assistance, global support and private inventory in fictional phrasing, beside the live clock readout repeated as a design motif. Sixteen small paragraph wraps in the served markup suggest a dense editorial grid; keep the grid, invent the words.

## §8 Places list

On an inverted ground, five numbered categories list the places membership opens: stays, dining, travel, experiences and wellness, numbered 01 to 05 with a stray 02 motif in the served markup treated as decoration. Each row pairs the category name at heading size with one fictional sentence. Rows reveal with an 800ms tween, staggered 100ms apart, rising from a downward offset with blur clearing, triggered when the section top reaches eighty percent of the viewport height and reversing on scroll back (script-measured). Hovering a row shifts its background colour over 100ms.

## §9 Network marquee and statement

A marquee band scrolls four invented category words separated by full stops, cloned in script so the loop is seamless, speed constant and direction horizontal. Under it, a network statement section explains preferred rates and access across a partner catalogue in fictional words, with an application button. The section background parallaxes scrubbed from the section top at the viewport bottom to the section bottom at the viewport top (script-measured). The marquee pauses on hover and under reduced motion, where the words render once as a static line.

## §10 Questions accordion

On an inverted ground, grouped questions sit under three group headings: about the membership, costs and benefits, and usage. Thirteen question rows in the served markup, each a button with a plus glyph that rotates as it opens. Opening a row animates its height over 450ms while the answer lines, split into lines in script, rise from a one-hundred-and-ten percent downward offset to zero over 450ms with power easing, direction depending on open or close; closing reverses both (script-measured). The first row starts open, and capture recorded its opacity transition of 300ms with ease timing as a browser animation event. Answers are fictional: invented membership amounts in words (for example one thousand eight hundred per year, or one hundred eighty per month, with two months included on the annual plan), invented points multipliers, invented funding and timing explanations, and no real network, asset or company names. One answer contains a small timing table with invented rows. Only one row per group needs to stay open at a time; buttons expose expanded state to assistive technology.

## §11 Closing call and footer

A closing section repeats the promise in one quiet sentence at heading size over a dark ground, with an application button, then the footer: link columns for card, partnerships, benefits, questions and contact; a fictional contact address at hello@talmera.example and an invented phone number written with spaces; legal links; social text links; two app-store placeholder buttons drawn as labelled blocks, never real store badges. A giant wordmark or membership line anchors the foot. Footer links transition colour over 100ms on hover.

## §12 Application dialog

Every application button opens the same dialog: a veil and a card containing the membership name, a fee toggle between monthly and annual, a benefit list, an email field, a phone field, two consent checkboxes and a submit button. The dialog fades in over 750ms with power2 in-out while the card rises from a downward offset (script-measured); opening stops smooth scrolling, closing restarts it and returns focus to the button that opened it. The fee figure rolls: digits translate up and out over 450ms with power2 in easing, reset below, then roll in over 650ms with power3 out, staggered 50ms per digit group, swapping the monthly and annual labels (script-measured). Submitting shows a fictional success message; an error state shows the red #ea384c message. The autofill background hack in the stylesheet (a 9999000ms background transition) is a browser-quirk workaround, not motion, and must not be copied as a visible effect. Amounts in the dialog are invented and written in words beside the rolling numerals, with no currency symbols or codes.

## §8A Motion Table

Source labels: CDP means the rendered-motion capture recorded the animation starting; CSS means measured in the served stylesheet but not triggered during capture; JS means measured in the served inline scripts. Most reference motion is script tweening, which the browser animation timeline does not record, so JS rows dominate honestly.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Loader mark, filter blur and opacity | blurred, transparent → sharp | 900 / 200 offset / none | power curves, default | none | Tween library; free alternative: CSS keyframes | Mark shown sharp, loader clears at once | JS |
| 2 | Load complete | Loader layer scale and mark opacity | scale 1 → 1.2, mark fades | 700 / 0 / none | power curves, default | none | Tween library; free alternative: CSS transitions | Loader removed instantly | JS |
| 3 | Intro timeline | Navigation, translateY and opacity | raised, transparent → settled | 2000 / 3500 timeline delay / none | power1 in-out | none | Tween library; free alternative: CSS transition with delay | Navigation shown settled | JS |
| 4 | Intro timeline | Hero headline and button, translateY and opacity | lowered, transparent → settled | 2700 / starts 1200 into timeline / none | power3 out | none | Tween library; free alternative: Web Animations API | Shown settled | JS |
| 5 | Timed cycle | Status chips, opacity, translateY, blur | hidden below → shown → hidden above with 8px blur | 1000 in, 1000 out / 2000 gap / none | power2 in-out | none, repeats | Tween library; free alternative: CSS keyframes | One static chip | JS |
| 6 | Scroll, pinned | Globe scale and opacity uniform | full size → forty percent, fading | 900 of timeline / 100 offset / none | power2 out | pinned two and a half viewport heights, scrub 1000 | Canvas scene plus tween library; free alternative: drawn SVG with CSS transforms | Globe at rest, unpinned | JS |
| 7 | Scroll, pinned | Globe location points, opacity and translateY | visible → faded, dropped 24px | 250 / 0 / random stagger totalling 200 | linear | same pinned scrub | Tween library; free alternative: CSS transitions | Points stay visible | JS |
| 8 | Scroll, pinned | Card rotation and light tube travel | facing forward → one full turn, tube travels thirteen units | scrubbed over 3000px pin / 0 / none | linear scrub | pinned, scrub direct | Three-dimensional canvas plus tween library; free alternative: CSS 3D transform on a slab | Card shown front, unpinned | JS |
| 9 | Section enter | Card rise and headline unblur | card two units low; headline blurred 1rem, offset eight percent → settled sharp | 500 card, 200 headline / headline at 400 / none | power3 out | scroll trigger top ten percent to bottom ninety percent, scrub 1000 | Tween library; free alternative: CSS transitions | Settled and sharp | JS |
| 10 | Continuous | Numbers columns, translateY opposing | drifting up and down, velocity tied | continuous / 0 / none | linear | speed follows scroll velocity | Script columns; free alternative: CSS marquee keyframes | Columns static | JS |
| 11 | Scroll | Concierge backgrounds, translateY | minus ten percent → zero | scrubbed / 0 / none | linear | scrub direct across section | Tween library scroll trigger; free alternative: CSS scroll-driven animations | Backgrounds fixed | JS |
| 12 | Scroll | Concierge columns, translateY | lowered → settled | scrubbed / 0 / none | linear | scrub smoothing 250 | Tween library scroll trigger; free alternative: IntersectionObserver reveal | Columns settled | JS |
| 13 | Scroll into view | Places rows, opacity, translateY, blur | offset blurred → settled | 800 / 0 / 100 per row | power curves, default | trigger at eighty percent viewport, reverses | Tween library; free alternative: CSS transitions | Rows settled | JS |
| 14 | Continuous | Network marquee, translateX | loop with cloned content | continuous / 0 / none | linear | none | Script-cloned marquee; free alternative: CSS keyframes | Static word line | JS |
| 15 | Click | Accordion height and answer lines | closed, lines offset one hundred ten percent → open, lines settled | 450 / 0 / per line | power easing, direction dependent | none | Tween library with line splitting; free alternative: CSS grid-rows transition | Instant open and close | JS |
| 16 | Load and toggle | First accordion row, opacity | transparent → opaque | 300 / 0 / none | ease | none | CSS transition; free alternative: none needed | Opacity swaps instantly | CDP |
| 17 | Click | Application dialog veil and card | hidden, card lowered → shown settled | 750 / 0 / none | power2 in-out | locks smooth scroll while open | Tween library; free alternative: CSS transitions | Dialog appears settled | JS |
| 18 | Toggle | Fee digits, translateY roll | monthly figure → annual figure | 450 out, 650 in / 0 / 50 per group | power2 in, then power3 out | none | Tween library; free alternative: CSS transform transitions | Figure swaps instantly | JS |
| 19 | Anchor click | Page scroll to section | current position → target | 2000 / 0 / none | cubic in-out function | smooth scroll library | Smooth-scroll library; free alternative: native smooth scrolling | Instant jump | JS |
| 20 | Scroll | Navigation colour custom property | light ink → dark ink per section | scrubbed / 0 / none | linear | section top from 100px to viewport top | Tween library; free alternative: IntersectionObserver class swap | Colour swaps per section | JS |
| 21 | Hover | Links and rows, colour and background | resting → hover | 100 / 0 / none | ease | none | CSS transitions; free alternative: none needed | Colour swaps instantly | CSS |
| 22 | Component loading | Spinner rotation | 0 → 360 degrees loop | 800 / 0 / none | linear | none | CSS keyframes; free alternative: none needed | Spinner replaced by text | CSS |
| 23 | Scroll into view | Generic reveal groups, opacity and translateY | offset transparent → settled | 1400 / 500 / 120 per item | power3 out | IntersectionObserver or scroll trigger, once | Tween library; free alternative: CSS transitions | Settled immediately | JS |
| 24 | Menu toggle | Mobile menu lines, translateY | open lines → closed, staggered | 400 / 0 / 10 per line | power2 in | locks smooth scroll while open | Tween library; free alternative: CSS transitions | Menu swaps instantly | JS |

Filled rows: 24 of 24 carry a measured duration or scrub length; row 16 was recorded starting in rendered capture, rows 21 and 22 are stylesheet-measured, the remaining rows are script-measured because script tweening does not surface as browser animation events. The spinner row is a component utility and is not counted as brand motion.

## Responsive

Stylesheet breakpoints cluster at 479px, 500px, 576px, 767px, 772px, 991px and 992px, with a wide-screen step at 1921px. Capture at 390px by 844px recorded no horizontal overflow, a hero heading of about 37.3px and a body height of about 11291px against about 13203px on desktop. On small screens the type scale drops (heading one 3.6rem, heading two 3.2rem, body 1.4rem), side padding becomes three percent, the navigation collapses to wordmark, application pill and burger, the numbers columns narrow to one visible pair, concierge columns stack, places rows stack number over name, and the dialog card fills the width with its fee toggle intact. Pinned scenes keep their pin lengths but simplify: the globe points reduce in count and the card slab scales to the frame. Touch targets stay at least 40px.

## What does not exist

- No real application, account, login, card issuance or payment flow; the dialog is a placeholder.
- No pricing table beyond the dialog toggle, and no amounts with currency symbols or codes anywhere.
- No partner logos, network marks, store badges or real photography; every visual is a labelled placeholder or a drawn approximation.
- No blog, news, help centre or second page; questions and legal links are sections or placeholder links.
- No chat widget, cookie banner design or newsletter backend in this specification.
- No real clock cities tied to a real company footprint; clock labels are invented.

## Build

Build as a single static page with semantic landmarks: header navigation, main with labelled sections in the order above, footer, and one dialog element. Use CSS custom properties for the palette, type scale and navigation colour so theme inversion and the scrubbed colour tween share one source. Implement smooth scrolling with a small library or native behaviour, releasing it for reduced motion and while the dialog or mobile menu is open. Pinned scenes use a scroll-trigger library or CSS scroll-driven animations with the measured pin lengths and scrub values; the globe and card are canvas or CSS three-dimensional placeholders with the measured scale, rotation and travel parameters, never copied assets. Accordions are real buttons with expanded state, height animated over 450ms. Clocks update once per second and pause off screen. With scripting disabled, all copy is visible, the loader is absent, pinned sections render as ordinary stacked sections, and the dialog content is reachable as a section.

## Verify

- Header fields present, title fictional, five tags on one line, site type from the allowed list.
- Palette hex values match section one; inverted sections use #e1e5e5 ground with #080808 ink.
- Motion table values match the build: 2700 hero rise, 2000 navigation settle, 900 globe scale, 3000px card pin, 450 accordion, 750 dialog, 300 first-row opacity.
- At 390px wide there is no horizontal scrollbar and the hero heading renders near 37px.
- Reduced-motion emulation: no pinning, no marquee travel, no chip cycling, no smooth scrolling, all content visible.
- Keyboard pass: dialog traps focus and returns it on close, accordion buttons expose expanded state, burger toggles the menu.
- Text sweep: no real brand, network, person, place or product names; no currency symbols or codes; example-domain address never ends a sentence; every media block carries a placeholder label.
