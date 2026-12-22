---
title: Vellichor — Where Intelligence Becomes Living
sourceUrl: https://davincii.com/
siteType: Tech & SaaS
author: agot
tags: dark intelligence platform, webgl hero, case carousel, numbered framework, fluid typography
---

# Vellichor — Where Intelligence Becomes Living

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Vellichor, a fictional living-intelligence platform. You will reproduce the layout, visual hierarchy, fluid type scale, dark sand-and-charcoal palette, canvas hero, case-study carousel, numbered framework list, access form, and footer described below. All brand names, case names, copy, people, and organisations in this specification are invented for the build. Use labelled placeholder boxes wherever imagery, logos, portraits, or canvas artwork would otherwise appear; never fetch or hotlink real artwork.

## Goal

Build one long, dark, cinematic page that feels like an instrument panel for reading a changing world. The visitor should move from a monumental hero statement, through an approach manifesto and a set of signal domains, into a horizontal case-study rail, then a pale numbered framework that inverts the page, and finally an access request and an oversized footer. Motion must feel measured and mechanical: one shared 400ms ease for interface changes, slow 800ms reveals, a 10-second ticker, and a 30-second rotating numeral ring. Nothing bounces, nothing pops, and no element animates without a stated trigger.

## Rules

- One page only. In-page anchors may scroll to sections; every other link is a placeholder pointing at a fictional address ending in the reserved example domain, written so the address is never the final token of a sentence.
- No real company, product, client, person, place, logo, or social network name may appear anywhere. Social links are labelled with invented network names such as Northloop, Fieldpost, Relayroom, and Longwave.
- No currency symbols or currency codes anywhere. If an amount is ever needed, write it out in words.
- Media is always a labelled placeholder box with a visible caption such as "Placeholder: mountain signal artwork" and a flat fill from the palette. The hero canvas is drawn procedurally with lines and points; it must not load an image.
- The page must work with JavaScript disabled for reading: all copy visible, the carousel becomes a scrollable row, and the framework list is fully expanded.
- Honour reduced-motion preferences globally as specified in the motion table.
- Keep the DOM semantic: one h1, section headings in order, the framework as an ordered list, the carousel as a list with buttons, and the access form with real labels.

# Replica Specification

## §1 Palette and type

Palette, used exactly and nowhere supplemented by new hues:

- Page background, near-black warm charcoal: #1d1d1d.
- Deepest panel and inverted text: #121212.
- Carbon panel: #242424. Charcoal panel: #222222. Dark grey panel: #252525.
- Mid grey for hairlines and inactive controls: #323232.
- Muted grey for secondary copy on dark: #5f5f5f.
- Primary text on dark, light grey: #c3c3c3.
- Logo and brightest text: #d9d9d9. Pure white, reserved for small highlights: #ffffff. Pure black, reserved for shadows and the deepest overlay: #000000.
- Sand family, the only warm accent: #918b7e for large quiet shapes, #bab9b8 for pale framework surfaces, #858077 and #757169 and #78736a and #79746c for stepped sand tones in artwork placeholders and dividers.
- Error red, form validation only: #ff2525.

Type system. The whole page scales fluidly: the root font size is set so that 16px at a 1440px-wide viewport is the reference, scaling linearly with viewport width on desktop and re-referencing to a 375px-wide viewport below the tablet breakpoint. Implement this with a viewport-relative root size and rem-based component sizes, capped so text never becomes unreadable on very wide screens.

- Display face: a refined, high-contrast grotesque with tight apertures, used for the hero, section titles, case titles, framework titles, and footer wordmark. Fall back to a neutral humanist sans. Line height is exactly 1.0 at display sizes; letter spacing is slightly negative, about minus 0.02em.
- Text face: a neutral grotesque for paragraphs, labels, buttons, and form fields, line height 1.2 for labels and 1.45 for paragraphs.
- Serif accent: a plain transitional serif appears only for tiny eyebrow labels in a few places, 16px at reference width, italic never used.
- Scale at the 1440px reference width: hero h1 63px; section display titles 63px; case-studies title 133px; the giant connect title 224px; framework row titles 30px; framework numerals 28px; body copy 18px to 20px; labels and buttons 16px; micro labels 11px; footer wordmark at least 120px. At a 1920px viewport these grow proportionally, so the hero reads about 84px. At a 390px phone viewport the hero reads about 33px.
- Eyebrow labels are uppercase, 11px to 16px, letter spacing 0.08em, colour #c3c3c3 at 70 percent opacity.
- Buttons are pill or near-square chips with 10px radius at small size and 50px radius for the large call to action; borders are 1px solid #323232; text 16px.

Spacing rhythm: page side padding 16px at reference, growing with the fluid root; section vertical padding between 96px and 160px at reference; hairline dividers 1px solid #323232; cards use 10px radius, framework rows are square-edged, circular badges are fully round.

## §2 Header

A fixed header, transparent over the hero, height about 72px at reference. Left: the wordmark "VELLICHOR" in the display face, 20px, colour #d9d9d9, letterspaced. Centre or right: a small cluster reading "©2026 All rights reserved" in 11px muted type, then a "Support" text link. Far right: a menu button made of two horizontal lines that cross into an X when open, inside a 44px square hit area. A hairline border under the header grows from the left when the page is scrolled, its maximum width transitioning over 400ms. Opening the menu reveals a full-height overlay panel in #121212 sliding and clipping in from the right, containing large navigation words: Home, Platform, Essence, Portfolio, Contact, each 63px display type, staggered in. The overlay also lists Privacy, Disclaimer, and FAQ in 16px text, and the four invented social names. Closing reverses the motion. The header stays above all content except the custom cursor and the preloader.

## §3 Hero

Full viewport height, background #1d1d1d, with a procedural canvas occupying the whole hero behind the text. The canvas draws a dark mountain-ridge silhouette in stepped sand tones (#757169, #78736a, #858077, #918b7e) with a fine dotted signal line tracing the ridge and a soft radial glow near the horizon; it drifts very slowly and reacts subtly to pointer position with parallax of a few pixels. In front, left-aligned within the page padding, an eyebrow reading "Living intelligence system" and the h1 "Where Intelligence Becomes Living" across three lines, 63px at reference, colour #c3c3c3, width about 608px at reference. Below, a paragraph at 20px, maximum width 560px: "Vellichor is a living intelligence system that continuously senses, interprets, and adapts to real-world signals, turning complexity into clear, actionable decisions." A pill button labelled "Join Vellichor" with a small arrow sits under the paragraph; its background fill sweeps in on hover over 800ms. Bottom of the hero: a thin ticker strip separated by a hairline, carrying repeated short phrases such as "Applied intelligence in action" and "Signal over noise", moving continuously. A small rotating circular text badge sits at the lower right. The hero text enters with a blur-and-fade reveal described in the motion table. A brief preloader may cover the first paint: a #121212 screen with the wordmark, fading out over 400ms once loaded, shown only once per session.

## §4 Approach

A manifesto section on #1d1d1d. Eyebrow "Our approach" in the serif accent. A large statement in display type, 63px, maximum width about 900px: "Vellichor exists to bring order to complexity." Then two columns of 18px paragraphs: "As information fragments and conditions shift, the ability to see clearly becomes the defining edge." and "We transform what is scattered into structured understanding, revealing patterns, aligning focus, and enabling decisions that move with clarity and intent." A text link "Explore more" with an underline that draws in on hover. Fine vertical hairlines divide the columns, and small plus-sign markers sit at grid intersections, a recurring drafting motif across the page. Paragraphs reveal on scroll with the blur-fade stagger.

## §5 Signal domains

Eyebrow "Our features". Display title "Signal Domains" at 63px, followed by the words "Intelligence System" stacked as a secondary display block. Body copy: "Vellichor unifies multiple domains, markets, technology, human performance, and research, into a single intelligence layer for continuous awareness and opportunity recognition." and "Each domain contributes distinct inputs that, when combined, create a more complete and adaptive understanding of changing conditions." Below, a row of four domain cards, each a #242424 panel with 10px radius, a small circular icon placeholder, a 20px title (Markets, Technology, Human Performance, Research), and two lines of 16px muted copy. Card artwork areas are labelled placeholder boxes in sand tones; on hover the placeholder pattern slides diagonally over 800ms ease-in-out. Cards are separated by 16px gaps and align to a strict grid with visible hairline column rules behind them.

## §6 Case studies carousel

Eyebrow "Our features" repeated as a section marker, then the enormous display title "From Vision to Reality: Case Studies" at 133px, wrapping to two lines, width about 985px at reference, partially cropped by the viewport edge for effect but never causing horizontal page scroll. Below, a horizontal carousel of eight case cards. Each card: a 279px-wide column at reference, an eyebrow "Case 01" through "Case 08" in 16px text face, a display title at 28px, and a tall placeholder artwork box, aspect ratio about 3 by 4, filled with a stepped sand gradient and a caption naming the fictional project. The eight fictional cases are: Northwind Strategy, Helix Exchange, Avalon Protocol, Goosepond Labs, Avant Garden Systems, Nakota Fitness, Core Wallet Studio, and Quadra Works. Prev and Next buttons, 44px circles with arrow glyphs, sit at the right of the section header; they dim to 40 percent opacity when the rail is at the corresponding end, the opacity change taking 400ms. An "All cases" pill link sits beside them. The rail supports drag, wheel-with-shift, keyboard arrows when focused, and touch swipe; slides move with a transform transition and pagination bullets, if shown, animate transform and offset over 200ms and opacity over 300ms. Behind the title, a ghost copy of the title at low opacity drifts slowly on scroll for depth. The giant word "Connect with Vellichor" at 224px appears as a cropped background element between this section and the framework, mostly off-canvas, colour #252525.

## §7 The numbered framework

The page inverts: background #bab9b8, text #1d1d1d. Header row: display title "The Vellichor Cipher" at 63px, with two column labels "Number" and "Meaning" in 11px uppercase. Then an ordered list of nine rows, each row separated by a 1px hairline in #858077, padding 32px vertical. Each row has three columns: a large numeral in display type (1, 2, 3, 5, 13, 23, 33, 60, and an infinity symbol), a title at 30px display type, and a meaning block of three short lines at 18px. The rows are: 1 The Core Signal, "The originating idea. The signal that cuts through noise and defines direction. Clarity begins here."; 2 The Alignment, "The pairing of vision and execution. Capability matched with intent. Ideas become buildable here."; 3 The Fit, "The convergence of product, market, and timing. Where signal meets reality. Traction begins here."; 5 The Proof, "Key milestones that validate direction. Signals of progress, not promises. Execution becomes visible."; 13 The Inflection, "The first external validation of scale. Capital meets conviction. Acceleration begins here."; 23 The Pattern, "Signal hidden inside complexity. What most overlook becomes clear. Structure emerges from noise."; 33 The Realization, "Maturity of the system. Value crystallised. Optionality expands."; 60 The Window, "Time as a constraint. Execution under pressure. Decisions compress."; infinity Conclusion, "The Vellichor Cipher is a framework for interpreting signals, making decisions, and executing with precision across uncertain environments. It brings structure to complexity. It converts signal into direction." Rows reveal on scroll with the blur-fade stagger, and hovering a row lightens its background toward #d9d9d9 over 400ms while the numeral shifts 8px right. A rotating ring of numerals, 30-second linear rotation, decorates the section corner; it is aria-hidden.

## §8 Access request

Back on #1d1d1d. Display title "Enter the System" at 63px, then "Access follows alignment." at 28px and "Submit your details to initiate connection." at 18px muted. A form with fields for name, work email, organisation, and a short message, each a dark #242424 field with 10px radius, 1px #323232 border, floating label that shrinks and rises on focus over 400ms, and a caret or check indicator that rotates when the field is valid. Invalid fields show #ff2525 helper text. The submit button is a large pill labelled "Request Access" whose fill sweeps on hover over 800ms. Submitting does not navigate anywhere; it validates inline and then shows a confirmation line "Request received. We will reply when a place opens." plus a reference code written in words and digits, for example "Reference VEL-2026-014". Beside the form, a tall placeholder artwork box captioned "Placeholder: signal tower artwork" in sand tones, and the split year numerals "20" and "26" in display type as a graphic device. Contact alternative: write to hello at the reserved example domain, phrased so the address is mid-sentence, for instance "or write to hello@vellichor.example for a slower reply" with more words after the address.

## §9 Footer

Background #121212, top hairline #323232. Columns: navigation (Home, Platform, Essence, Portfolio, Contact), legal (Privacy Policy, Disclaimer, FAQ), and socials (Northloop, Fieldpost, Relayroom, Longwave, Viewline) as text links with clip-path hover reveals. A document link labelled "Vellichor whitepaper: technology details, living intelligence system" in uppercase 11px. The bottom of the footer is dominated by the wordmark "VELLICHOR" in display type spanning the full width, at least 120px, colour #d9d9d9, cropped slightly at the baseline. A final row reads "©2026 All rights reserved" and "Support". The ticker strip from the hero repeats above the footer. A custom cursor, a small ring with a dot, follows the pointer on fine-pointer devices, scaling up over interactive elements; it is disabled on touch and under reduced motion.

## §8A Motion Table

Source labels: CDP means measured in a rendered browser session; CSS means read from the stylesheet; JS means read from script constants. Rows marked untriggered were present in code but not fired during measurement, and are labelled honestly as such.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, continuous | Ticker strip items, transform translateX | 0 to minus 50 percent of strip width, looping | 10000ms, delay 0, no stagger | linear | Runs regardless of scroll; pauses off-screen | CSS keyframes; free alternative is the same keyframes hand-written | Static strip, no movement | CDP |
| 2 | Page load, continuous | Rotating numeral ring and circular badge, transform rotate | 0deg to 360deg, looping | 30000ms, delay 0 | linear | Independent of scroll | CSS keyframes; hand-written equivalent | No rotation | CDP |
| 3 | Carousel reaches an end | Prev and Next buttons, opacity | 1 to 0.4 and back | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | CSS transition; hand-written equivalent | Instant opacity change | CDP |
| 4 | Scroll into view | Headings and paragraphs, opacity and blur filter | opacity 0 and blur 12px to opacity 1 and blur 0 | 800ms, delay 200ms, stagger 200ms per item | ease-out quintic, cubic-bezier(0.22, 1, 0.36, 1) approximation | Triggered once at about 80 percent viewport entry | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | Elements appear instantly, no blur | JS |
| 5 | First load only | Preloader overlay, opacity and visibility | opacity 1 to 0, then removed | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | Blocks scroll until dismissed | GSAP; free alternative is a CSS opacity transition | Removed immediately | JS |
| 6 | Menu button click | Menu overlay panel, transform translateX and clip-path | translateX minus 101 percent to 0 on open; 0 to plus 101 percent on close | 400ms each way, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | Locks body scroll while open | GSAP timeline; free alternative is CSS transform transition | Panel appears and disappears instantly | JS, untriggered in measurement |
| 7 | Menu button click | Menu icon lines, transform rotate and translate | Parallel lines to crossed X | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | CSS transition | Instant swap | CSS, untriggered |
| 8 | Hover on primary buttons | Button fill pseudo-element, transform translateY | translateY 101 percent to 0 | 800ms, delay 0 | ease-in-out | None | CSS transition | Fill appears instantly | CSS |
| 9 | Hover on domain and case cards | Card pattern pseudo-element, transform | translate 0,0 to translate minus 12px, minus 12px | 800ms, delay 0 | ease-in-out | None | CSS transition | No pattern movement | CSS |
| 10 | Carousel navigation | Slide track, transform translateX | Current offset to target offset | 400ms nominal, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None; drag follows pointer directly | Swiper; free alternative is native scroll-snap with buttons | Instant jump to slide | CSS |
| 11 | Carousel navigation | Pagination bullets, transform and offset; container opacity | Scale 1 to 1.4 for active bullet; opacity 0 to 1 | 200ms transform, 300ms opacity, delay 0 | ease | None | Swiper; free alternative is hand-written bullet state | Instant state change | CSS |
| 12 | Scroll | Header hairline, max-width | 0 to 100 percent of header width | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | Tied to scroll position past hero | CSS transition toggled by scroll listener | Hairline always full width | CSS, untriggered |
| 13 | Pointer move | Custom cursor ring, transform and opacity | Follows pointer with slight lag; scale 1 to 1.6 over interactive elements | 400ms for scale and opacity, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | Hand-written pointer tracking; no library needed | Cursor hidden, native cursor restored | CSS, untriggered |
| 14 | Form field focus and validity | Floating label font-size, opacity, transform; caret rotate | Label 18px at baseline to 11px raised; caret 0deg to 180deg | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | CSS transition | Instant label move | CSS, untriggered |
| 15 | Accordion or expandable row toggle | Expandable body, max-height; plus icon rotate | max-height 0 to content height; plus 0deg to 45deg | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | CSS transition; free alternative is the native details element | Instant expand | CSS, untriggered |
| 16 | Hover on social and footer links | Link label, clip-path inset | inset 0 100 percent 0 0 to inset 0 0 0 0 revealing a duplicate label | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | CSS transition | Instant colour change instead | CSS, untriggered |
| 17 | Page transition or dialog open | Fading and sliding panels, opacity, transform, filter | opacity 0 to 1; translateX 24px to 0; blur 8px to 0 | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | None | Vue-style enter and leave classes; free alternative is CSS keyframe classes | Instant appearance | CSS, untriggered |
| 18 | Pointer enter on canvas artwork | Canvas emblem scale | Scale 1 to about 1.03 and back on leave | 800ms, delay 0 | power1 in-out, approximately cubic-bezier(0.45, 0, 0.55, 1) | None | GSAP with a WebGL canvas; free alternative is a 2D canvas with requestAnimationFrame | Static canvas frame | JS, untriggered |
| 19 | Scroll | Custom scrollbar thumb, height | Thumb height reflects visible fraction, transitioning between sections | 400ms, delay 0 | cubic-bezier(0.24, 1, 0.36, 1) | Continuous with scroll | Hand-written scroll listener | Native scrollbar only | CSS, untriggered |

Excluded from the table as non-motion artefacts: an effectively infinite 5000-second autofill background transition used to suppress browser autofill colouring, and a 1000ms linear loading-spinner rotation inside the carousel library that never appears when slides are local placeholders. Neither is part of the design and neither should be rebuilt as visible motion.

## Responsive

- At and below 1023px the layout switches to the small-viewport fluid reference of 375px width. The hero title reads about 33px on a 390px phone, the case-studies title wraps to three lines, and the giant connect word is cropped more aggressively.
- Domain cards stack to one column; case cards become about 78 percent of viewport width so the next card peeks in; framework rows collapse to numeral plus title on one line with the meaning below, full width.
- Header keeps wordmark, support link, and menu button; the copyright cluster hides below 640px.
- The access form stacks above its artwork placeholder; footer columns stack; the footer wordmark still spans full width.
- No horizontal page scroll at any width; cropped display words live inside overflow-hidden wrappers. Touch targets are at least 44px. Hover-only effects have focus equivalents, and the custom cursor never appears on coarse pointers.

## What does not exist

- No pricing table, no checkout, no account creation, no login, and no dashboard.
- No blog, news list, testimonials, logos wall, or team grid.
- No video element anywhere; all movement is canvas, CSS, or script-driven transform.
- No light mode toggle; the pale framework section is a fixed inversion, not a theme.
- No search, no language switcher, no cookie banner in the design, and no chat widget.
- No real photography; every visual is a labelled placeholder or procedural canvas drawing.

## Build

Build as a single static page with semantic HTML, one stylesheet using custom properties for the palette and the shared 400ms ease, and a small script for the canvas, menu, carousel, reveals, and form validation. GSAP with ScrollTrigger is acceptable for reveals and the menu timeline; Swiper is acceptable for the carousel; a smooth-scroll helper may be added only if it does not hijack keyboard scrolling. Free alternatives for every library are named in the motion table and are equally acceptable. The canvas hero must render a static frame immediately, animate only while visible, and cap its pixel ratio at 2. Fonts: use a locally hosted or system display grotesque and text grotesque; do not call a third-party font service. All links are placeholders on the reserved example domain. Keep total script weight modest and ensure first paint shows the hero text even before scripts run.

## Verify

- Palette audit: every colour on the page is one of the hex values in section 1; no additional hues.
- Type audit: at 1440px wide the hero measures about 63px, the case title about 133px, the connect word about 224px, framework titles 30px; at 390px wide the hero measures about 33px with no horizontal scroll.
- Motion audit: ticker loops in 10000ms linear; numeral ring rotates in 30000ms linear; carousel end buttons fade over 400ms with the shared ease; reveals run 800ms with 200ms delay and 200ms stagger; button fills sweep over 800ms ease-in-out.
- Interaction audit: menu opens and closes with focus trapped and Escape working; carousel works by buttons, drag, swipe, and keyboard; form validates inline, reports errors in #ff2525, and confirms without navigation.
- Reduced-motion audit: with the preference set, ticker, ring, canvas drift, blur reveals, and cursor are all still, and all content is visible.
- Content audit: no real brand, client, person, place, network, or product name appears; no currency symbol or code appears; every image area is a labelled placeholder; placeholder addresses use the reserved example domain and never end a sentence.
