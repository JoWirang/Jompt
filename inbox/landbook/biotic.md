---
title: Cellforge Institute
sourceUrl: https://biotic.org
siteType: Education
author: agot
tags: nonprofit research, synthetic cells, countdown hero, lime accent, scroll reveal
---

# Cellforge Institute

## Role

You are a senior front-end engineer building a single self-contained marketing page for a fictional nonprofit research institute working on synthetic cells. You work from measured values only: every duration, easing curve, hex colour, and pixel size in this specification was captured from the reference page by terminal CSS dissection and by a rendered-animation capture (CDP) in a local headless browser. Where a behaviour could not be observed, this specification says so explicitly instead of inventing it.

## Goal

Recreate the structure, layout rhythm, typography, colour system, and motion of the reference homepage for the fictional **Cellforge Institute**, a nonprofit that builds open foundations for biological engineering and counts down the days remaining to a mid-century resource threshold. All copy, brand names, programme names, places, and credits below are fictional replacements that keep the same length, tone, and information hierarchy as the reference. The page should feel like a precise scientific instrument crossed with an editorial poster: off-white ground, near-black text, one acid-lime accent, hairline rules, a live multi-city clock in the header, a full-screen hero film, and a monumental countdown.

## Rules

- One self-contained page. No external images, no external fonts beyond a system stack that approximates the family named in §1, no third-party embeds.
- Every photograph, film, and logo is a labelled placeholder panel (a bordered rectangle with a small uppercase label describing the missing media). Never use a photo of a person. The hero film and the mid-page animation film are placeholder panels with a play affordance drawn in CSS, not real video files.
- Links that would leave the page point to `https://cellforge.example/...` addresses written mid-sentence where a link is needed, or use inert `#` anchors for navigation items. The contact address is `hello@cellforge.example`.
- No currency symbols or codes anywhere; this page carries no prices, and any figure is a plain numeral or written in words.
- Motion must match §8A exactly. Do not add entrance animations, parallax, or hover lifts that are not listed there.
- Capture provenance, stated plainly: the CDP rendered-animation capture for this reference **succeeded on the second attempt** (the first attempt failed in the mobile-viewport pass with a proxy connection error; the retry completed), recording three hundred sixty-three animation events while loading and scrolling, plus a mobile pass at three hundred ninety by eight hundred forty-four pixels with no horizontal overflow and a hero heading of about sixty-eight pixels. Values labelled "CDP rendered" come from that capture; values labelled "CSS measured" come from dissecting the served stylesheets; values labelled "JS literal" come from grepping the served script chunks. Note for the builder: this page replaces an originally assigned reference whose capture failed on all three attempts behind a bot-check challenge; nothing from that blocked reference is used or guessed at here.

# Replica Specification

## §1 Palette and type

### Colours (CSS measured, from the theme custom properties)

- Black: `#000000`.
- Off-black, the main text colour: `#1f1f1f`.
- Dark grey, secondary text and dotted edges: `#4a4a4a`.
- Mid grey: `#b2b2b2`.
- Off-white page ground: `#f4f5f7`.
- White: `#ffffff`.
- Acid lime accent: `#b6e400`. This is the signature colour: buttons, highlights, countdown rings, and hover states draw from it.
- Supporting greys seen in the census: `#333333`, `#313131`, `#dddddd`, `#eeeeee`, `#ededed`.
- The countdown rings use a dotted edge colour that resolves to the dark grey `#4a4a4a`.
- Ignore the many platform-default preset colours in the served CSS (vivid reds, purples, blues from the CMS block library); they do not appear in the visible design and must not be used.

### Type

- One family throughout: a humanist grotesque in the Roobert family. Use `"Roobert Medium", "Inter", system-ui, sans-serif` as the stack, weight 500 as the workhorse. The reference registers the same family repeatedly and uses it for headings, body, navigation, and labels alike; do not introduce a serif or a monospace except where a clock or countdown numeral wants tabular figures.
- Hero heading: very large poster type. The CDP mobile pass measured about 68px at 390px width; scale up fluidly with viewport width on desktop (a clamp reaching well past 100px is faithful to the poster's intent, but the exact desktop size was not measured, so treat the desktop cap as an implementation choice and keep the mobile size at 68px).
- Section headings: large grotesque statements, weight 500, tight leading.
- Lede paragraphs: larger body text (the reference uses dedicated lede size classes); body copy around 16px to 18px with generous line-height.
- Eyebrow and meta labels: small uppercase grotesque with letter-spacing.
- Countdown numerals: very large tabular figures, one unit per column (days, hours, minutes, seconds).

### Geometry and tokens (CSS measured)

- Breakpoints are min-width driven: 320px, 530px, 769px, 1025px, 1280px, 1600px, and 1720px, with a few max-width rules at 600px, 767px, 768px, and 769px. The main layout shift is at 769px; hover styles are guarded by `@media (hover: hover)`, and a coarse-pointer block covers touch devices.
- Media hover: scale 1.05 with a 650ms ease transform transition (the `--media-hover-scale` and `--media-hover-transition` tokens).
- Scroll-reveal fade token: opacity 600ms ease (`--aos-fade-transition`).
- Countdown ring sizes: days ring 58%, hours 72%, minutes 86%, seconds 100% of the unit box.
- Header logo: maximum width 95% and maximum height 54% of its container.
- Buttons are pill or rectangular as specified per component below; button colour transitions run 200ms.

## §2 Header, navigation, and the multi-city clock

The header is fixed and transparent over the hero, then gains a background and transforms on scroll: the scrolled state transitions background-colour over 200ms ease with a 450ms delay and transform over 650ms ease (CSS measured; CDP rendered both transitions on the scrolled, scrolling-down header state). The base header transitions background-colour 400ms ease and transform 650ms ease. The logo is an SVG wordmark whose paths transition fill over 200ms ease; here it is a text wordmark "Cellforge" with a small cell glyph drawn in CSS or inline SVG.

Primary navigation, fictionalised but structurally identical: About (Mission, Team), Research (SeedCell, Papers, Protocols), Community (Overview, Events, Mailing list), News (Blog, Media coverage), FAQ, and a Contact button. Top-level links transition colour over 200ms; items with children show a caret that transitions transform 200ms ease and opacity 200ms. Dropdown panels transition transform 300ms ease, opacity 200ms ease, and visibility 200ms ease; dropdown links indent on hover with padding-left transitioning 200ms ease, and a bullet marker fades in over 200ms ease. The exact dropdown open trigger (hover versus click) was not operated during capture; implement hover on fine pointers and click on touch, and do not claim more.

A header countdown label fades with opacity 650ms ease. The contact button and menu toggle transition background-colour 200ms, colour 200ms, opacity 250ms ease, and visibility with a 250ms linear delay when hiding. The menu toggle's bars transition transform 200ms ease and background-colour 200ms, morphing toward a close icon when the mobile navigation is open.

The mobile navigation panel transitions opacity 250ms ease, transform 450ms ease, and visibility with a 250ms linear delay when closing (no delay when opening). Its sub-menus expand with max-height 300ms ease; sub-menu links indent on hover exactly like the desktop dropdowns.

A contact modal exists in the design system: when it (or the mobile nav) is open, a header backdrop pseudo-element fades in with opacity 250ms ease and visibility 0s linear; the contact button and toggle fade out with opacity 250ms ease and visibility delayed 250ms. The modal's own contents, from the served markup, are a heading "Biology is evolving. Work with us on what's next." — fictionalise to "Biology is evolving. Build what comes next with us." — a "General enquiries" label, the contact address `hello@cellforge.example`, and the multi-city clock described next. Opening the modal was not operated during capture; implement it as a standard dialog and keep the measured fades.

The multi-city clock lists four fictional cities with live local times: Northport, Southbay, Milltown, and Osthaven, each shown as hours, a blinking colon, minutes, and an am/pm suffix. The colon blinks on a 1000ms ease-in-out infinite animation (CSS measured; CDP rendered three hundred twenty-eight blink events across the header and footer clocks during the capture, confirming the blink is continuous). The clock also appears in the footer. Times must actually tick from the visitor's clock with per-city offsets; the reference computes real local times, and the offsets chosen for the fictional cities are an implementation detail.

## §3 Hero — film, poster heading, countdown

The hero is a full-viewport film panel (placeholder here, labelled "Hero film — abstract cellular forms, wide crop"; the reference serves a wide 16:9 cut and a square cut for narrow screens, so the placeholder label should swap wording at the 769px breakpoint). Over or directly beneath the film, the poster heading reads "Out of one, many." with a small Latin-style subtitle "(Ex uno plures)" kept as a fictional motto line. The heading words animate in one by one: CDP rendered the hero word animation at 2000ms duration with delays of 500ms, 650ms, and 800ms for the first three words, and a final word at 3000ms duration with an 1800ms delay. Reproduce that stagger exactly: word one delay 500ms, word two 650ms, word three 800ms, the motto line 1800ms, durations 2000ms, 2000ms, 2000ms, and 3000ms respectively, linear as rendered. The hero sub-text fades in over 650ms linear with a 1250ms delay (CDP rendered).

Beneath the heading, a lede paragraph: "We have limited time to unlock unlimited resources. By mid-century, humanity is expected to consume natural resources faster than the Earth can regenerate them. Cellforge is developing technologies that enable people and nations to produce essential resources locally, sustainably, and independently, creating a more resilient future." Keep the year reference generic ("mid-century") or use a plain numeral year; either is faithful, but do not add statistics that are not in this specification.

Then the countdown block: a heading "Days left to mid-century" and four units — Days, Hours, Minutes, Seconds — each a large numeral inside a dotted ring (ring sizes 58%, 72%, 86%, 100% respectively), counting down live every second to the threshold date. On scroll into view, the heading and each unit's content animate in over 1500ms with `cubic-bezier(.4, 0, .2, 1)` in the CSS, staggered by unit: delays 0ms, 100ms, 200ms, 300ms (CSS measured; CDP rendered the content-in animation at 1500ms with delays 0, 100, 200, and 300ms, and the ring reveal custom property transitioning over 1500ms with the same curve and the same stagger). A progress settle animation follows at a 1500ms delay (CDP rendered, zero nominal duration — it is a state settle, so implement the ring progress snapping to its computed value after the reveal). Completed units run longer progress animations in the CSS census (1500ms, 1600ms, 1700ms, 1800ms by unit); implement the ring sweep with those durations per unit. The countdown numerals themselves must update every second; the exact flip or tick treatment of changing digits was not measured, so update them plainly without inventing a flip animation.

## §4 About, principles, and the evolution section

An "About us" section: heading, then a paragraph — "Cellforge is a nonprofit research organization dedicated to the safe, responsible advancement of synthetic cell development. By supporting scientists at the forefront of bioengineering, we develop scalable solutions to mitigate global resource challenges well before we reach the critical threshold." — and a "Read mission statement" button (the reference duplicates the label in the markup for its rollover effect; see the button label roll in §8A). Three principle columns follow:

- **Approach** — "Unlocking transformative possibilities through foundational scientific discovery."
- **Obligation** — "Our goal is to deliver civilisational benefits for all people and the planet."
- **Purpose** — "We are committed to building with transparency, public trust, and scientific rigor."

These blocks reveal on scroll with the fade-up system described in §8A: CDP rendered opacity transitions of 600ms ease on the feature callouts and intro as they entered.

Next, "The evolution of biology": a heading, a paragraph — "Cellforge builds and stewards the open, standardized foundations of biological engineering to accelerate discovery and ensure the benefits of biotechnology belong to everyone." — a "Learn about SeedCell" button, a mid-page animation film placeholder (labelled "Animation film — synthetic cell assembly"; its video element fades to ready with opacity 200ms ease-out, CDP rendered), and a second paragraph: "Realizing the promise of synthetic cells requires a coordinated global effort across labs, nations, and disciplines. Guided by international collaboration, we publish research openly on this platform as it develops. The opportunities ahead are limitless." The animation block's heading, media, lede, and call to action reveal with the fade-up animation at 1000ms, staggered 0ms, 100ms, 200ms, and 300ms respectively (CDP rendered).

## §5 Imagine list and community call to action

An "Imagine:" section lists eight futures, each a row that reveals with the fade-up animation (1000ms, staggered in 100ms steps across rows; CDP rendered five context-list items at delays 0, 100, 200, 300, and 400ms). Fictionalised rows, keeping the reference's cadence:

1. "Lifesaving medicines produced locally and on demand."
2. "A robust synthetic cell that can be programmed to make a protein where it is needed, and a protein-synthesis system twenty times more productive than today's standards."
3. "Crops tailored precisely to their native soil and changing climates."
4. "An operating system for designing multicellular biology at genome scale, so genomes can be modelled and corrected before ever built."
5. "Communities monitoring their own water safety."
6. "Cell-free and synthetic-cell based biosensing and manufacturing hardware small and simple enough to distribute."
7. "High-performance building materials grown with zero environmental footprint."
8. "Biological compounds engineered to capture carbon and regenerate ecosystems."

Two rows in the reference carry a second explanatory sentence; keep rows two and eight in that two-sentence form as written above. A "Join the community" button closes the section, again with the duplicated-label rollover.

## §6 Blog posts carousel

A "Blog posts" section with a "View all" link and a carousel of post cards. Each card: a media placeholder, a date in words or plain numerals (for example "2 July" with the year as a plain numeral), a title such as "Out of one, many.", and a "Learn more" link. Cards reveal with the fade-up animation at 1000ms `cubic-bezier(.4, 0, .2, 1)`, staggered by card index times 100ms (CSS measured). The carousel container transitions opacity 300ms ease-in-out (CSS measured; CDP rendered the same transition on the enabled carousel). The reference uses a Flickity carousel (JS literal: the library name appears throughout one chunk); a free alternative is a scroll-snap row with the same opacity transition, or Flickity itself. Card media zooms on hover to scale 1.05 over 650ms ease (the media hover tokens), guarded to hover-capable pointers. How many cards are visible at once and the exact drag physics were not measured; show a row that overflows horizontally with snap points and do not claim measured physics.

## §7 Closing call to action and footer

A closing section with the heading "The future of science starts now." and a "Find out more" button with the label rollover. Then the footer: a "General inquiries" label with `hello@cellforge.example`; a mailing-list form ("Join our mailing list", an email input, a honeypot field labelled "Leave this field empty" that must stay hidden from real users, and a "Sign up" submit button whose background and colour transition over 200ms); the four-city clock again with blinking colons; link columns headed Pages (Mission, Research, Blog, About), Follow (four social names as inert links), and Legal (Policies and Procedures, Privacy, Terms, Cookie Preferences); a small elapsed-time readout in the form `0000:00:00:00`; a copyright line with the current year as a plain numeral and the fictional institute name; a line stating the institute is a nonprofit, non-stock organization; and design/build/image credit lines with fictional studio names. The footer logo pulses gently: 2000ms ease-in-out infinite alternate (CSS measured; CDP rendered one pulse event at 2000ms). Footer links transition colour 200ms; footer menu links indent on hover with padding-left 200ms ease and a fading bullet marker at 200ms ease, mirroring the header dropdowns. A cookie-consent script is loaded by the reference, but no banner was observed in the served markup or capture; do not build a cookie banner.

## §8A Motion Table

Trust order used for reconciliation: CDP rendered, then CSS measured, then JS literal, then visual impression. The CDP capture succeeded on the second attempt (three hundred sixty-three events). One systematic difference: several animations whose CSS declares `cubic-bezier(.4, 0, .2, 1)` were rendered by CDP with linear timing on the animation shorthand (the curve lives on the reveal transition and the scroll-triggered class instead); rows note both so the builder reproduces the declared curve, which is what a visitor's browser applies to the transition-driven parts.

| # | Element / trigger | Motion | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Hero heading words, on load | Word-by-word entrance (fade/rise as keyframed) | 2000ms per word; motto line 3000ms | 500ms, 650ms, 800ms; motto 1800ms | Linear as rendered | CDP rendered |
| 2 | Hero sub-text, on load | Fade in | 650ms | 1250ms | Linear as rendered | CDP rendered |
| 3 | Clock colons, header and footer, continuous | Blink | 1000ms, infinite | None | Ease-in-out declared; linear as rendered | CSS measured + CDP rendered |
| 4 | Countdown heading and unit contents, on scroll into view | Content-in entrance | 1500ms, both fill | Units staggered 0 / 100 / 200 / 300ms | `cubic-bezier(.4, 0, .2, 1)` declared; linear as rendered on the animation | CSS measured + CDP rendered |
| 5 | Countdown ring reveal, on scroll into view | `--reveal` custom property sweep | 1500ms | Same 0–300ms stagger | `cubic-bezier(.4, 0, .2, 1)` | CSS measured + CDP rendered |
| 6 | Countdown progress settle | Progress state settle after reveal | Nominal 0ms | 1500ms | Linear | CDP rendered |
| 7 | Countdown completed-unit progress | Ring progress sweep | 1500 / 1600 / 1700 / 1800ms by unit | Follows reveal | Not separately stated | CSS measured |
| 8 | Scroll-reveal blocks (animation section, imagine rows, blog cards), on scroll into view | Fade-up entrance | 1000ms, both fill | 100ms steps by index (rows and cards); animation section 0 / 100 / 200 / 300ms | `cubic-bezier(.4, 0, .2, 1)` declared; linear as rendered | CSS measured + CDP rendered |
| 9 | Feature callouts and intro, on scroll into view | Opacity fade | 600ms | None observed | Ease | CDP rendered (matches the 600ms fade token) |
| 10 | Animation film element, when ready | Opacity fade to ready | 200ms | On media ready | Ease-out | CDP rendered |
| 11 | Header, on scroll | Background-colour and transform change; scrolled state delays the background | Background 200ms (scrolled) / 400ms (base); transform 650ms | Background delay 450ms in scrolled state | Ease | CSS measured + CDP rendered |
| 12 | Header backdrop and contact controls, modal or mobile nav open | Opacity and visibility fades | 250ms | Visibility delayed 250ms when hiding | Ease; visibility linear | CSS measured |
| 13 | Mobile navigation panel | Opacity and transform slide | Opacity 250ms; transform 450ms | Visibility delayed 250ms when closing | Ease | CSS measured |
| 14 | Mobile sub-menus | Max-height expand | 300ms | None | Ease | CSS measured |
| 15 | Desktop dropdown panels | Transform, opacity, visibility | 300ms / 200ms / 200ms | None | Ease | CSS measured |
| 16 | Nav and footer links, hover | Colour change; menu links also indent with padding-left and fade a bullet marker | 200ms | None | Ease where stated | CSS measured |
| 17 | Buttons, hover | Background-colour and colour swap (lime to black and reverse) | 200ms | None | Not stated; browser default | CSS measured |
| 18 | Button label rollover, hover | Duplicated label rolls vertically (translateY) | 400ms | None | `cubic-bezier(.58, .01, .38, .99)` | CSS measured |
| 19 | Inline arrow buttons, hover | Arrow translates; circle and path fill change | 200ms | None | Not stated; browser default | CSS measured |
| 20 | Card and media hover | Media scales to 1.05 | 650ms | None | Ease | CSS measured (tokens) |
| 21 | Blog carousel container | Opacity transition on enable/change | 300ms | None | Ease-in-out | CSS measured + CDP rendered |
| 22 | Footer logo, continuous | Gentle pulse | 2000ms, infinite alternate | None | Ease-in-out declared; linear as rendered | CSS measured + CDP rendered |
| 23 | Page wrapper, layout shifts | Left and padding-top transitions | 300ms | None | Ease on padding-top | CSS measured |
| 24 | Rich-text links, hover | Colour change | 100ms | None | Not stated; browser default | CSS measured |

Reduced motion: the served CSS contains **no** `prefers-reduced-motion` rules at all (zero reduce blocks and zero no-preference blocks in the census) — that absence is itself a measured fact about the reference. This build must nevertheless add a responsible fallback: under `prefers-reduced-motion: reduce`, disable the colon blink, the footer pulse, the hero word stagger (show words at rest), the fade-up reveals (show content at rest), and the media hover zoom, while keeping the countdown numerals updating. Label this in code as an accessibility addition, not a measured behaviour.

JS-side findings (JS literal): the chunks reference GSAP with ScrollTrigger and Lenis (smooth scroll) in the main theme bundle, Flickity for the blog carousel, and IntersectionObserver for scroll triggers; duration literals found include 0.5s and 0.2s in theme code. No spring stiffness or damping literals were found. The scroll-reveal system is class-driven (a scroll-trigger adds an animated class, and CSS runs the 1000ms fade-up), which matches the CDP events. Free alternatives: GSAP and ScrollTrigger are free for this use, Lenis is free and open source, Flickity has a free tier; a no-library build can reproduce every measured value with IntersectionObserver plus the CSS above, and must then omit smooth scrolling rather than approximate it with a different feel. Three mp4 films are referenced in the markup (hero wide, hero square, mid-page animation); there is no canvas element. No source maps were referenced by the chunks.

## Responsive

- Main breakpoint 769px: below it, navigation collapses to the menu toggle and mobile panel; the hero film placeholder switches to its square-crop label; multi-column sections stack.
- Hero heading about 68px at 390px width (CDP mobile pass), no horizontal overflow at that width; scale fluidly upward from there.
- Countdown units stay four-across as long as they fit, then wrap to two-by-two; ring percentages (58 / 72 / 86 / 100) are relative to each unit box and hold at every size.
- Hover styles only apply under `@media (hover: hover)`; coarse pointers get the touch block instead of hover indents and zooms.
- Very wide screens (1600px and 1720px breakpoints) widen the content measure; keep line lengths editorial rather than stretching text full-bleed.
- The mailing-list form stacks its input and button on narrow screens; the footer columns wrap.

## What does not exist

- No pricing, no shop, no sign-in, no search, no chat widget, no cookie banner observed (a consent script loads, but nothing was seen; do not build one).
- No photographs of people and no team portraits on this page; the team lives behind a navigation link that was not opened.
- No parallax measurement, no cursor follower, no page-transition animation, no preloader observed in the capture.
- No reduced-motion rules in the reference CSS (see §8A); the fallback specified there is an addition, clearly labelled.
- Sub-pages (mission, team, research programme, papers, protocols, community, events, blog index, FAQ, contact) were not captured; their content must not be invented. Navigation links to them are inert placeholders to `https://cellforge.example/...` addresses.
- The contact modal was not operated during capture; only its header-side fades are measured. The dropdown trigger, carousel drag physics, countdown digit-change treatment, and exact desktop hero type size were likewise not measured and are flagged as implementation choices where they appear above.

## Build

Build one static page: fixed header with navigation, clock, and contact control; main with hero (film placeholder, poster heading, lede, countdown), about and principles, evolution section with animation film placeholder, imagine list, community call to action, blog carousel, closing call to action; footer with form, clock, and link columns. Use CSS custom properties for the palette and tokens in §1. Drive reveals with IntersectionObserver adding the animated class, or with GSAP ScrollTrigger if the library route is chosen; either way the durations, staggers, and curves in §8A are the contract. The countdown and clocks run from real time with a one-second interval. The button label rollover needs the duplicated-label markup: two stacked spans inside an overflow-hidden label, translating on hover over 400ms with `cubic-bezier(.58, .01, .38, .99)`.

## Verify

- Header fence present, title fictional and unique, siteType from the official list, tags on one line, five or fewer.
- No occurrence of the reference brand root anywhere outside the sourceUrl line; search the file case-insensitively to confirm zero hits. No real city names, programme names, or studio credits from the reference.
- No currency symbols or codes; figures are plain numerals or words.
- Palette hex values present in §1; every §8A row carries a source label; CDP outcome (success on the second attempt, and the blocked-reference substitution note) stated explicitly in the Rules section.
- Placeholder panels labelled; no person photos; links and contact address use the fictional example domain.
- Countdown stagger 0 / 100 / 200 / 300ms at 1500ms, hero word delays 500 / 650 / 800 / 1800ms, colon blink 1000ms, mobile heading about 68px with no horizontal overflow at 390px width.
- File length between eighteen thousand and thirty-five thousand characters; at least three headings; English only.
