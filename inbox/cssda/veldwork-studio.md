---
title: Whispermark Studio — Brands, Websites and Campaigns Built to Be Remembered
sourceUrl: https://nelty.co/en
siteType: Agency & Studio
author: agot
tags: digital studio, brand design, e-commerce, testimonial marquee, restrained typography
---

# Whispermark Studio — Brands, Websites and Campaigns Built to Be Remembered

## Role

You are a senior front-end engineer building a single-page site for a small digital studio that sells restraint: modern tools, timeless craft, results rather than promises. You work with semantic HTML, CSS custom properties, a geometric-humanist sans, and a measured amount of JavaScript for scroll reveals, animated counters, a testimonial marquee, and a full-screen menu. You value exact timing values, hairline borders, pill-shaped controls, and copy that whispers. You do not add shops, dashboards, booking systems, or extra product surfaces.

## Goal

Build one long homepage for Whispermark Studio, a fictional digital studio in the invented city of Valmere. The page opens with a slim top bar, a huge wordmark, a rotating column of client-name placeholder tiles, and a hero statement: the studio designs the brands, websites, and campaigns that help ambitious companies grow, across brands, websites, e-commerce, apps, and growth. Below sit a testimonial band with four short quotes, a client-name marquee, a three-step approach covering strategy, design, and performance, a results band with three animated figures, and a closing invitation with a footer. The whole page is white and near-black, with one dark inverted band, generous whitespace, and motion that is quick, soft, and never bouncy.

## Rules

- Everything is fictional: the studio name, city, client names, people, quotes, figures, and copy in this specification are invented. Use them as written or keep replacements equally fictional; never substitute real brands or real people.
- Media is never real photography. Every logo tile, portrait, screenshot, and texture is a labelled placeholder box with its aspect ratio and a short description, in flat greys with a centred caption.
- No currency symbols or currency codes anywhere. Write any amount in words; the advertising-return figure is expressed as a multiple, not a sum.
- No phone numbers anywhere. The only contact address is the fictional mailbox hello@whispermark.example shown mid-sentence or as a labelled link with following text, never as the final token of a sentence.
- Motion values are exact. Use the millisecond durations, delays, and easing curves in the motion table.
- Honesty caveat to preserve in your build notes: this specification was assembled from served HTML, CSS, and JavaScript plus a headless rendered-motion capture at desktop and mobile sizes, with no live browser session. States that need a pointer, a menu open, or a form interaction are specified from measured CSS and JavaScript literals, and mobile behaviour is partly derived from media queries. Record that caveat in a comment at the top of the main stylesheet.
- Respect reduced motion everywhere, using the fallbacks named in the motion table. The hero rise and marquee must stop under reduced motion.
- Keep all copy readable with JavaScript disabled; counters must show their final values in markup.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties:

- Background white: #ffffff.
- Foreground ink: #1b1b1c, the near-black used for text, the dark band, and the primary pill button.
- Muted foreground: black at sixty-two percent, written #0000009e, for secondary text on white.
- Soft foreground: black at fifty-four percent, written #0000008a, for captions and the hero subline.
- Border hairline: black at ten percent, written #0000001a.
- Surface grey: #f5f5f4, for cards and placeholder tiles on white.
- Dark-band surface: #232324, one step above the ink.
- Inverted muted text on dark: white at sixty-five percent, written #ffffffa6.
- Inverted soft text on dark: white at fifty-two percent, written #ffffff85.
- Inverted border on dark: white at ten percent, written #ffffff1a.
- Warm paper tint used inside placeholder descriptions and one testimonial card wash: #fef9ef, with a deeper warm grey #e9e6e0 and #f3efe9 for tile variation.
- Deep shadow tone for the menu overlay scrim: black at thirty-five percent, written #00000059.

There is no brand accent colour. Emphasis comes from scale, weight, and the inverted dark band. Placeholder tiles may carry muted invented washes such as #5a2f37 and #c9a48a inside their described artwork, never in interface chrome.

Type system:

- One sans family throughout: a geometric-humanist sans in the Manrope spirit, weights 400, 500, and 600, with Helvetica Neue, Helvetica, and Arial as fallbacks. Mono is the system mono stack and appears only in small technical labels.
- Size tokens in pixels: extra-small 13, small 13, base 15, large 19, extra-large 22, then 28, 36, 56, and 84 for display steps. A further display step of 3.75rem exists in the token set.
- Fluid display sizes measured in markup: the hero statement clamps between 40px and 88px using the smaller of seven percent of viewport height and 4.4 percent of viewport width; the closing invitation clamps between 36px and 68px at 4.6 percent of viewport width; the giant footer wordmark clamps between 120px and 380px at 26 percent of viewport width. A 34px step, a 44px step, a 28px step, 17px and 16px body steps, and a dense 14px label step complete the scale. The 14px label size is the workhorse, appearing dozens of times.
- Tracking: tighter at minus five percent for display, tight at minus two and a half percent, wide at eight percent for eyebrow labels, and a caption tracking of two and a half percent. Leading: tight 1.08, snug 1.2, relaxed 1.6.
- Radii: 4px, 6px, 8px, 12px, 16px, 24px, and full pills for buttons and chips. The giant wordmark tile uses a very large radius token of 40rem on small screens and 70rem on larger ones, effectively a stadium shape. Client tiles are 8rem wide on small screens and 13rem wide on larger ones.
- Spacing base unit: 0.25rem, with section padding built from multiples of it.

## §2 Top bar and menu

A slim top bar sits above the hero. Left: the studio mark, a small pill-shaped placeholder tile with the wordmark. Centre or right, on desktop: a location label reading Valmere, a Contact pill button in ink with white text, and a Menu button. The Contact pill is 40px tall, fully rounded, 14px text, with horizontal padding of 16px; it transitions opacity and transform over 150ms with cubic-bezier(0.23, 1, 0.32, 1), fades to eighty percent opacity on hover, and scales to 0.97 while pressed. The Menu button is a 40px tall pill with a small icon placeholder, transitioning background colour, transform, and opacity over 150ms with the same curve, gaining a ten-percent current-colour background wash on hover and the same 0.97 press scale. A plain text link beside them transitions opacity over 150ms with cubic-bezier(0.4, 0, 0.2, 1) and fades to seventy percent on hover. These three controls produced the rendered transition events in capture; match them exactly.

The Menu button opens a full-screen overlay in ink #1b1b1c with white text. Navigation links, large: Approach, Work, Services, Journal, Contact. Below them a Resources group with two social links labelled LinkedIn and Instagram as plain text, the mailbox line, and a language switch reading EN and FR with EN marked current. A skip-intro anchor at the very top of the document jumps past the hero to the main content for keyboard users; it is visually hidden until focused. Closing the menu returns focus to the Menu button. The overlay itself fades and its links rise with the reveal pattern in the motion table.

## §3 Hero

The hero occupies the first viewport. At the top, an eyebrow line in soft foreground at 19px rising to 22px: Digital studio. The main statement follows in two balanced lines at the fluid 40px to 88px size, tight leading, tighter tracking: Thousands of brands online. Very few are memorable. Beneath it, the fuller promise at 16px to 19px in soft foreground: Whispermark designs the brands, websites and campaigns that help ambitious companies grow. Then a We build row listing five capabilities as pill chips: Brands, Websites, E-commerce, Apps, Growth. A Scroll to explore hint with a small downward chevron placeholder sits at the hero foot.

Behind or beside the statement runs a vertical column of client-name placeholder tiles scrolling upward in a loop, each tile 13rem wide on desktop with a fictional client name in 14px text on surface grey. The column uses the col-scroll-up keyframes, translating from zero to minus fifty percent on the vertical axis, linear, looping; the tile list is duplicated once so the loop is seamless. The four hero text elements rise in sequence on load with the hero-rise animation: opacity from zero and an 8px upward settle, 450ms, delays of 0ms, 50ms, 100ms, and 150ms in reading order. A faint grain texture placeholder drifts slowly across the hero background with the hero-grain-drift keyframes, translating to six percent horizontally and four percent vertically over 8000ms, ease-in-out, alternating infinitely. Keep the grain at very low opacity so text contrast is untouched.

## §4 Testimonials and client marquee

The next band opens with the line The proof is in the work, set at 28px to 36px. Four testimonial cards follow in a row on desktop, each on surface grey #f5f5f4 with 24px radius, a quote in 15px to 17px text, and an attribution line with a fictional name and company. The quotes, all fictional: First, from Marta Ellison at North Pier Music: efficient, proactive, available and, above all, creative; thanks to the studio we gained better online visibility and our revenue improved as a result; we warmly recommend them. Second, from Samuel Adeyemi at Paperplane Collectibles: a really great, reliable company, very professional and very responsive, they adapt to the client; really happy I went with them, I recommend them two hundred percent. Third, from Rudy Janssen at Goodway Logistics: the client follow-up matches the quality of the work, perfectionism and care for the smallest detail while keeping the human relationships that matter. Fourth, from Arthur Petit at Eva Studio: they take the time to understand your business so they can help it grow. Under the cards, two controls: Talk about your project as the primary pill, View selected work as a text link, and an All testimonials link.

Below, an eyebrow reads They trust us, then the client-name marquee: a single horizontal row of fictional client names in 14px to 17px text, duplicated once, translating from zero to minus fifty percent on the horizontal axis, linear, looping. The declared marquee token is 60 seconds, but the rendered instance overrides its duration inline to 340 seconds, an almost imperceptible drift; build the slow 340-second version and note the declared-versus-rendered difference in a code comment. Names are fictional: North Pier Music, Paperplane Collectibles, Goodway Logistics, Eva Studio, Harbour and Vine, Stepwell Renovations, Wakely, Castle View Estates, and four more in the same spirit, separated by small dot placeholders.

## §5 Approach

The approach band headline reads Modern tools. Timeless craft, set at 56px to 84px across two lines. Three numbered columns follow, each with a mono number, a title at 22px to 28px, and a paragraph at 15px to 17px. One, Strategy: positioning, site structure and creative direction; we start by understanding your business, before designing a single page. Two, Design: brand identities, interfaces and experiences built on restraint; confident enough to whisper, not shout. Three, Performance: development, launch and growth; our sites run on a modern component framework and headless commerce, and we measure everything we ship. A View our approach link closes the band. Columns reveal on scroll with the blur-rise pattern: starting 8px low with a 4px blur and zero opacity, settling over 450ms with power3.out easing, delay capped at 100ms. Hairline rules above each column scale in from the left over 1200ms.

## §6 Results

The results band is inverted: ink #1b1b1c background, white text, dark surface #232324 cards. Headline: Results, not promises, at 56px to 84px. Three figures, each a large number at 56px to 84px with a label beneath. First: eight years building brands and websites. Second: plus four hundred and twelve percent, from a conversion rate of one point eight seven percent to thirteen point one nine percent for a fictional client in three months; write the figures as numerals with percent signs in the large display, and spell them out only in the accessible label. Third: twenty-nine times, every unit of advertising spend returned twenty-nine in the past year for a fictional hospitality client. Numbers count up from zero over 1100ms with power3.out easing when the band enters, overlapping the block rise by 350ms; the block itself rises and fades over 500ms with power3.out, triggered when its top reaches eighty-eight percent of the viewport height, once only. Final values are present in markup for no-JavaScript and reduced-motion visitors.

## §7 Closing and footer

The closing band returns to white. The invitation clamps between 36px and 68px: Let us build something that lasts. A primary pill reads Talk about your project, and beside it the mailbox sentence: Or write to hello@whispermark.example and tell us where the brand needs to go next. The footer carries the giant wordmark Whispermark at the fluid 120px to 380px size, cropped by the viewport edge, above a link grid. Columns: Studio, with the line Modern tools. Timeless craft, and the location Valmere and Northfield; Site, with Approach, Work, Services, Testimonials, Journal, Contact; Services, with framework websites, headless e-commerce, search and social advertising, search optimisation, and social content; Social, with LinkedIn and Instagram as text links and the mailbox repeated mid-line with following words. A bottom row carries the copyright line with the year and studio name, plus Privacy, Legal notice, and Cookies links. The Cookies link is a plain footer link in this build; there is no consent banner, no settings dialog, and no toggle anywhere on the page.

## §8A Motion Table

Capture honesty for this table: rendered events were captured headlessly at 1920 by 1000 with the Animation domain, using a domcontentloaded variant with a twelve-second wait, scroll steps, hover passes over links and buttons, and a mobile pass at 390 by 844. Eleven genuine events were recorded. No consent, loader, spinner, skeleton, shimmer, or autofill artefacts appeared; a spin keyframe exists in the stylesheet for a loading indicator pattern but never rendered on this page and is excluded from the genuine count. Rows are labelled CDP-rendered, CSS-measured, or JS-literal. The one rendered-versus-declared difference is the marquee duration, recorded in its row.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Four hero text elements, opacity and transform | Opacity 0, translated down 8px, to opacity 1, settled | 450ms each, delays 0ms, 50ms, 100ms, 150ms in reading order | Declared cubic-bezier(0.23, 1, 0.32, 1); the Animation domain reported linear for these CSS animations, so build the declared curve and note the reporting difference | Load only, fill mode both | CSS keyframes hero-rise; free alternative is CSS only | Animation none, text simply present | CDP-rendered |
| 2 | Page load, continuous | Client-name marquee row, transform | Translate X 0 to minus fifty percent, duplicated list | 340000ms rendered from an inline duration override; declared token is 60000ms | linear | Independent of scroll, infinite loop | CSS keyframes marquee; free alternative is CSS only | Animation none, row static and fully readable | CDP-rendered |
| 3 | Hover on plain text link | Link opacity | 1 to 0.7 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition; free alternative is CSS only | Kept, it is a colour-level change | CDP-rendered |
| 4 | Hover and press on Contact pill | Opacity and transform | Opacity 1 to 0.8 on hover; scale 1 to 0.97 while pressed | 150ms, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transition; free alternative is CSS only | Scale removed, opacity kept | CDP-rendered |
| 5 | Hover and press on Menu pill | Background colour, opacity, transform | Transparent to ten-percent current-colour wash; opacity to 0.8; scale to 0.97 pressed | 150ms, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transition; free alternative is CSS only | Scale removed, wash kept | CDP-rendered |
| 6 | Continuous in hero | Client tile column, transform | Translate Y 0 to minus fifty percent, duplicated list | Long linear loop, duration set per instance in markup | linear | Independent of scroll, infinite | CSS keyframes col-scroll-up; free alternative is CSS only | Animation none, column static | CSS-measured |
| 7 | Continuous in hero | Grain texture layer, transform | Translate 0 to six percent across and four percent down, alternating | 8000ms, infinite alternate | ease-in-out | None | CSS keyframes hero-grain-drift; free alternative is CSS only | Animation none | CSS-measured |
| 8 | Block entering viewport | Reveal blocks, opacity, transform, filter | Opacity 0, 8px low, blur 4px, to opacity 1, settled, blur 0 | 450ms on scroll, 350ms on load, delay capped at 100ms on scroll | power3.out | ScrollTrigger start near top eighty-eight percent, once | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | Opacity only over 200ms with power1.out, no blur or offset | JS-literal |
| 9 | Results band entering | Figure counters, numeric value | 0 to final value, rounded each frame | 1100ms, overlapping block rise by minus 350ms | power3.out | Same trigger as the band rise, once | GSAP; free alternative is a requestAnimationFrame counter | Final values shown immediately | JS-literal |
| 10 | Results band entering | Band content, transform and opacity | 24px low and transparent to settled and opaque | 500ms | power3.out | Start top eighty-eight percent, once | GSAP; free alternative is IntersectionObserver plus CSS | Opacity only over 200ms | JS-literal |
| 11 | Rule entering viewport | Hairline rules, scale X | 0 to 1, origin left | 1200ms | power3.out | Start top ninety-two percent, once | GSAP; free alternative is a CSS keyframe on an in-view class | Rule shown at full width | JS-literal |
| 12 | Contact or menu field appearing | Field wrapper, opacity, filter, transform | Opacity 0, blur 4px, 8px low, to settled | 400ms, fill both | cubic-bezier(0.23, 1, 0.32, 1) | On open, not scroll | CSS keyframes contact-field-enter; free alternative is CSS only | Animation none | CSS-measured |
| 13 | Hover across cards, chips, links | Colour, opacity, transform, shadow, width | State A to state B | 150ms and 200ms dominate; 300ms, 400ms, 500ms, 700ms, and 1000ms variants measured for larger surfaces; one 100ms delay variant | cubic-bezier(0.23, 1, 0.32, 1) dominant, ease-in-out cubic-bezier(0.4, 0, 0.2, 1) secondary, cubic-bezier(0.32, 0.72, 0, 1) for sheet-like surfaces | None | Tailwind-style utilities; free alternative is hand-written CSS | Durations collapse under the reduced-motion block | CSS-measured |
| 14 | Page scroll | Smooth scrolling | Wheel input eased into continuous scroll | Continuous, lerp-based | Exponential smoothing | Anchor for skip-intro jumps instantly | Lenis; free alternative is native scrolling | Native scrolling only | JS-literal |

Additional measured facts: the stylesheet is delivered both as a file and inline with identical content, so counts in this specification are deduplicated. Keyframes defined are marquee, hero-rise, col-scroll-up, hero-grain-drift, contact-field-enter, and spin. Reduced-motion blocks appear three times after deduplication, including motion-reduce animation-none utilities on the hero rise elements. The hero-rise easing discrepancy is a reporting artefact of the capture domain: the declared curve is cubic-bezier(0.23, 1, 0.32, 1) and that is what you build.

## Responsive

Breakpoints measured in the stylesheet: 40rem, 48rem, 64rem, 80rem, and 96rem min-width steps, plus hover-capable rules. Mobile capture at 390 by 844 showed no horizontal overflow. Behaviour by range:

- Under 640px: top bar keeps mark, Contact pill, and Menu button, dropping the location label; hero statement sits near the 40px clamp floor; client tiles are 8rem wide and the scrolling column moves behind the statement at low opacity or below it; testimonial cards stack in one column; approach columns stack with rules between; results figures stack; footer wordmark sits near the 120px floor and link columns become two across.
- 640px to 1023px: testimonial cards two across; approach columns remain stacked or go three across with tight gutters from 768px; hero chips wrap to two rows.
- 1024px and up: full layout as specified, tiles 13rem wide, stadium radius token at 70rem, testimonial cards four across, approach three across, results three across.
- Touch devices: hover washes and press scales still apply on tap where harmless; tap targets are at least 40px tall for pills and 44px for footer links; the marquee and tile column keep their slow drift but pause under reduced motion.

## What does not exist

No shop, cart, checkout, pricing table, or currency figure. No booking calendar, quote calculator, or multi-step form; contact is a pill, a mailbox sentence, and footer links. No blog index or journal article list on this page, no case-study detail pages, and no client logo images; names are text tiles only. No cookie banner, consent dialog, settings toggle, chat widget, search box, or newsletter field. No dark-mode toggle; the dark results band is a section, not a theme. No video or canvas element anywhere in the served markup. No photographs of people; every visual is a labelled placeholder or a text tile.

## Build

Build as a single static page: one HTML file, one stylesheet carrying the custom properties from section one, and one script. Structure the body as skip link, top bar, menu overlay, main with hero, testimonials, marquee, approach, results, and closing bands, then footer. Hero rise, marquee, tile column, grain drift, and field enter are pure CSS keyframes at the table values. Scroll reveals, counters, and rule scale-ins use an IntersectionObserver adding an in-view class that drives CSS transitions, or GSAP with ScrollTrigger if you prefer the measured stack; Lenis-style smooth scrolling is optional and the free alternatives in the table are acceptable. Duplicate the marquee and tile lists exactly once in markup with the duplicate aria-hidden. Counters keep final values in markup and animate from zero only when JavaScript runs and reduced motion is off. The menu overlay traps focus while open, closes on Escape, and returns focus to the Menu button. Placeholder tiles carry role img with aria-labels naming the fictional client or describing the intended visual.

## Verify

Check the following before calling the build done. Hero text rises over 450ms with delays of 0ms, 50ms, 100ms, and 150ms and an 8px settle. The marquee drifts over 340 seconds linear, not the declared 60, with the difference commented. Top-bar pills transition over 150ms with cubic-bezier(0.23, 1, 0.32, 1), hover to eighty percent opacity, press to 0.97 scale; the plain link fades to seventy percent over 150ms with cubic-bezier(0.4, 0, 0.2, 1). Grain drift runs 8000ms ease-in-out alternate. Reveal blocks settle over 450ms with blur clearing from 4px; counters run 1100ms; rules scale over 1200ms; field enter runs 400ms. Palette matches section one, including #1b1b1c ink, #f5f5f4 surface, and the inverted band values. At 390 by 844 there is no horizontal overflow and the hero statement is readable without overlap from the tile column. With reduced motion emulated, hero rise, marquee, tile column, and grain are still, counters show final values, and reveals are opacity-only at 200ms or instant. With JavaScript disabled, every band, quote, figure, and footer link is present. Search the built files for currency symbols, phone-number patterns, and any real brand or person names; there must be none. Confirm the mailbox appears mid-sentence both times and that no consent banner or settings toggle exists.
