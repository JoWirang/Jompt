---
title: Northline — Dark Scroll Showcase for a Digital Studio
sourceUrl: https://clleancode.com
siteType: Agency & Studio
author: agot
tags: [dark portfolio, scroll showcase, services accordion, awards list, studio]
---

# Northline — Dark Scroll Showcase for a Digital Studio

## Role

You are a front-end developer and motion designer building a single-page marketing site for a fictional independent digital studio named Northline. You work from measured values only: every duration, delay, stagger, easing curve, hex colour, and pixel size in this specification was read from the reference page's served stylesheets and scripts or captured from its rendered animations. Where a value was not observed, the specification says "not recorded" and you must choose a restrained equivalent rather than inventing a claim about the reference.

## Goal

Recreate the reference homepage as a fictionalised replica: a near-black, typography-led studio page that opens with a full-viewport pinned horizontal project showcase driven by vertical scroll, then flows into a large-type services accordion, an awards ledger, a statistics band, a giant next-page marquee link, and a dark footer. A fixed circular partner call-to-action floats at the lower right throughout. The result must feel precise, quiet, and engineered: hairlines, tabular numbers, masked line reveals, and one signature easing curve reused everywhere.

## Rules

- Fictionalise everything: the studio name, project names, client names, award bodies, address, phone, and email are invented below. Never reproduce a real brand, person, or project name from the reference.
- Use the exact hex values, font sizes, and motion values given. Do not substitute vague descriptors such as "smooth" or "modern" for a number.
- No video element exists on the reference homepage; do not add one. Project imagery is still imagery only, replaced here with abstract generated artwork, gradients, and typographic posters. Never use photographs of people.
- Every animation needs a `prefers-reduced-motion: reduce` fallback: content visible in its final state, no pinning, no scrubbing, no smooth scrolling, no pulsing ring.
- Keep amounts and counts in words in visible copy (for example "two hundred and fifty plus projects"), while measurements in this specification stay numeric.
- The contact email is hello@northline.example, written mid-sentence wherever it appears, and it is a placeholder that must never be wired to a real mailbox.
- Keyboard and focus behaviour are part of the replica: visible focus outlines, `aria-expanded` on accordion headers and the menu toggle, and a skip link as the first focusable element.

# Replica Specification

## §1 Palette and type

The page is a dark theme end to end. Measured custom properties, renamed for this replica:

- `--ink: #0d0d0d` — page background and darkest surface.
- `--ink-deep: #131313` — form fields and raised dark surfaces.
- `--ink-page: #101010` — secondary dark panel behind project media.
- `--black: #000000` and `--white: #ffffff` — pure extremes, used sparingly.
- `--off-white: #f1f1f1` — the fullscreen menu sheet that sweeps down over the dark page.
- `--border: #ebebeb` — light hairline on light surfaces.
- `--muted: #8f8d8d` — muted grey text.
- White at reduced opacity does most of the tonal work: sixty percent for secondary text, fifty percent for footer links, forty-six percent for faint labels, forty percent for award locations, twenty percent for hairlines and progress tracks, five percent and two percent for barely-there fills. The dark equivalents are `rgba(25, 27, 29, .6)`, `.4`, `.3`, `.2`, `.05`, and `.02`, used when dark text sits on the off-white menu sheet.
- The consent banner surface is `#141416` with a two-pixel radius; keep that radius language — the rest of the page is square-cornered except for pills and circles.
- There is no accent hue. Colour comes only from project artwork. If a state needs emphasis, it uses white, weight, or scale, never a new hue.

Typography: one grotesque sans carries the whole page, measured stack is a custom grotesque over `system-ui, -apple-system, sans-serif`, with a mono stack `ui-monospace, monospace` reserved for small technical labels. A free substitute with the same posture is Inter or Archivo at weights four hundred, five hundred, and seven hundred. Base font size is fourteen pixels on `html` and `body`, body line-height starts at one and most text blocks settle at one point four. Headings are bold with zero letter-spacing: `h1` forty-eight pixels, `h2` thirty-six over fifty, then thirty over forty, twenty-four over thirty-five, and eighteen over thirty-five for the smallest heading style. Display sizes are fluid and specified per section below. Numbers in the awards ledger and statistics use tabular figures so columns never jitter.

Layout rhythm: sections are full width with a one-hundred-pixel bottom margin on desktop, thirty pixels on small screens. The inner wrapper is ninety percent wide, capped at one thousand five hundred pixels at the widest breakpoint, one thousand two hundred and seventy-four below that, and one thousand and fourteen below that again. Keep the wrapper centred with automatic side margins.

## §2 Loader and page transition

On first load a fixed full-viewport loader covers the page (`position: fixed`, one hundred viewport-width by one hundred viewport-height, z-index eight hundred and eighty-eight) on the ink background. At its lower left, offset eight point five percent from the left and ten percent from the bottom, a two-hundred-pixel-tall counter shows two rolling digit columns — a tens column cycling zero to nine then one, and a units column cycling zero to nine twice — in very faint white (white at five percent opacity on the dark variant). The page behind is inert and `aria-busy` while the loader runs; the skip link is temporarily removed from the tab order. The exact counter duration was not recorded; keep the whole loader under roughly two seconds, then remove it and start the hero intro. A sibling transition layer with a background panel and centred text handles route changes in the reference; in this single-page replica, implement it only as the initial reveal and do not build client-side routing.

## §3 Header and fullscreen menu

The header is absolutely positioned across the top, one hundred and fifty pixels tall, z-index nine thousand nine hundred and ninety-nine, transparent over the hero. Left: the wordmark "northline." in lowercase with a full stop, set at a fluid size between twenty and twenty-six pixels. Centre-right: a menu toggle of two one-pixel hairlines, and at the far right a "Book a Call" pill button plus a "Get in touch!" text link. On scroll the header can become stuck with a sixteen-pixel backdrop blur at one hundred and forty percent saturation and a one-pixel bottom border of white at eight percent opacity.

Opening the menu sweeps an off-white sheet down from the top: a fixed pseudo-element grows from zero height to full viewport height over seven hundred and fifty milliseconds with `cubic-bezier(.25, .74, .22, .99)`, while a dim layer behind it fades in over four hundred milliseconds. Menu links are large, bold, dark on off-white: Home, About, Services, Work, Awards and Recognitions, Contact. Below them sit four social links (Facebook, Instagram, X, LinkedIn), each announced as opening in a new tab, and a partner link. The toggle lines rotate to minus forty-five and minus one hundred and thirty-five degrees and widen to thirty-five pixels, each over three hundred milliseconds with `cubic-bezier(.475, .425, 0, .995)`, the second line delayed by one hundred milliseconds. On wide screens above nine hundred pixels the reference also supports a classic inline navigation with a dropdown panel that fades and rises twenty pixels over four hundred milliseconds; the homepage itself uses the fullscreen variant, so build the fullscreen menu at every width and keep the classic pattern out.

## §4 Hero: pinned horizontal project showcase

The hero is one hundred viewport-height, full width, overflow hidden, on ink. Three layers move at different rates:

1. A giant background word at two hundred pixels, bold, white at two percent opacity, fixed at ten percent from the top, nowrap. On load it travels from minus one hundred percent to plus one hundred percent on the x-axis over one thousand five hundred milliseconds, delay seven hundred, `power2.out`; during scroll it drifts from plus one hundred percent to minus thirty percent, scrubbed.
2. The headline, absolutely positioned at fifty percent height, left eight point five percent, max-width eighty viewport-width, sixty pixels over seventy-five line-height, bold, with five percent left padding. Copy, fictionalised: "Designed to stand apart." / "Built with lasting purpose." / "Digital work by Northline." / "Since twenty fifteen." Each line is masked in an overflow-hidden wrapper with a small descender allowance (padding-bottom point one six em, matching negative margin). On load the lines rise from one hundred percent to zero over one thousand milliseconds, stagger one hundred, delay three hundred and fifty, `power3.out`. In the first tenth of the pinned scroll they exit upward to minus one hundred percent, stagger ten milliseconds, scrubbed with a one-second catch-up.
3. A horizontal strip of seven project panels, each fifty viewport-width wide and fifty-six viewport-height tall, separated by three-hundred-pixel right margins, vertically centred. On load the strip slides from off-screen left to a resting offset of ninety viewport-width over two thousand five hundred milliseconds, delay two hundred, `circ.inOut`. Scrolling then pins the hero for an extra three thousand pixels of scroll distance and translates the strip left until its end passes the viewport by three hundred and fifty pixels, scrubbed with one-second catch-up and linear easing.

Centred over the strip, a fixed title window two hundred and fifty pixels tall, overflow hidden, shows one project title at a time at a fluid size of `clamp(28px, 8.4vw, 160px)`, bold, nowrap, with a third of an em of vertical padding. As scroll progresses the title column translates upward by one title height per project, scrubbed in sync with the strip. Hovering a title marks it active. The seven fictional projects: "Marina Hotel", "Surf Camp Atlas", "Alpine Diamond", "Atelier Maris", "Downtown Rooms", "Current Works", "Garden Hotel". Each panel is an abstract artwork card — layered gradients, oversized type, or geometric poster — never a photograph of a person.

The hero footer is fixed during the pin: left, a scroll notice reading "SCROLL" in twelve-pixel medium type with a forty-pixel vertical hairline above it that repeatedly collapses and regrows (forty to zero over one thousand milliseconds, then zero to forty over one thousand, looping); clicking it smooth-scrolls to the next section over three thousand milliseconds with `power2.out`. Centre or right, a progress hairline whose fill grows from zero to fifty percent width over one thousand five hundred milliseconds, delay one thousand two hundred, on load, then tracks showcase progress. Right, a plus button: a fifty-by-fifty-pixel square formed by a horizontal and vertical hairline, with a twelve-pixel label "ALL PROJECTS" masked inside it. On hover the vertical bar rotates two hundred and seventy degrees over six hundred milliseconds and the label rises from one hundred percent to zero over three hundred milliseconds after a three-hundred-millisecond delay.

## §5 Intro statement

Below the hero, a statement block in an eight-column measure: a lead line at `clamp(28px, 2.6vw, 44px)`, line-height one point one six, bold, max-width twenty-six characters, balanced wrapping — "Exceptional digital experiences, considered from every angle." Then a supporting line at ninety-two percent opacity, max-width forty-six characters, and a smaller paragraph at sixty percent white, max-width sixty-two characters: the studio brings creativity, design, and technology together, and every detail from first impression to smallest interaction matters. These blocks reveal on scroll: opacity zero and twenty-four pixels down to final over one thousand milliseconds, `power2.out`, triggered when the block's top reaches the viewport bottom. A full-width image band follows in a nine-column measure with a parallax drift (see §8A), then a one-hundred-pixel spacer.

## §6 Services accordion

Six services as a full-width accordion on ink, hairline-separated. Each header is a button, flex, space-between, with the service title at eighty pixels over one hundred line-height, bold, sixty pixels of vertical padding, masked so the title can slide; the toggle is a thin chevron icon that rotates one hundred and eighty degrees when open. Titles, kept generic: Digital Experiences; Platforms and Products; E-commerce; Brand and Digital Design; AI and Automation; Performance and Care. Each title carries a strapline ("Websites with character. Experiences with purpose." and its siblings), two short paragraphs, and a feature list of six items in a two-column grid, sixteen pixels, line-height one point nine, thirty-two-pixel column gap.

Behaviour: one panel open at a time is not required; the reference animates height with a five-hundred-millisecond `power2.out` tween, sets `aria-expanded` and `aria-hidden`, and scrolls the opened header into view through the smooth-scroll instance. The content column is sixty-five percent wide, floated right, sixty pixels of vertical padding, eighteen-pixel paragraphs at thirty-five line-height. Header background eases over four hundred milliseconds; the title translates over four hundred and fifty milliseconds with the signature curve `cubic-bezier(.22, 1, .36, 1)`; the chevron transforms over four hundred and fifty milliseconds on the same curve while its opacity eases over three hundred. On narrow screens the title drops to forty pixels with thirty pixels of padding and the content goes full width.

## §7 Awards ledger and statistics

Awards: a dark ledger of rows, each a grid of five point five rem, flexible middle, and auto right column, twenty-eight-pixel column gap, twenty-six pixels of vertical padding, baseline-aligned. Columns: year in fifteen-pixel tabular figures at forty-five percent white, award title at `clamp(20px, 2vw, 30px)`, and awarding body right-aligned at forty percent white. Eight rows, fictionalised bodies and honours, years written in words in the visible copy ("twenty twenty-five" and so on): Honorable Mention, Site of the Day twice, UI Design Award, Star Award twice, Special Kudos, Honorable Mention. Each row's bottom hairline grows from zero to full width over seven hundred milliseconds after a four-hundred-millisecond delay when the row enters view. On hover the row gains left padding over four hundred milliseconds with the signature curve, opacity eases over three hundred and fifty, and the body label slides with a small arrow fading in. A plus button below reads "ALL THIRTY-FOUR RECOGNITIONS" in words.

Statistics: a four-column grid, forty-eight-pixel row gap and forty-pixel column gap, on a dark band. Each stat has a ninety-pixel bold number in a one-hundred-pixel overflow-hidden window, a plus sign that rises from below over six hundred milliseconds, and a fourteen-pixel label at fifty-five percent white under a hairline that grows to eighty percent width over seven hundred milliseconds. The label text rises from one hundred percent to zero over five hundred milliseconds after a one-thousand-millisecond delay. Values in words: two hundred and fifty plus projects delivered; two hundred plus clients; thirty-four recognitions; founded in twenty fifteen. Above the grid, a heading "Over a decade of creating, building, and evolving digital experiences." with a short paragraph, and an "About Us" link with the strapline "Get to know the studio."

## §8 Next-page marquee and footer

A full-width link block with fifty pixels of vertical padding: a small subtitle "About Us" with an underline that scales from zero to one on hover over four hundred and fifty milliseconds with the signature curve, and a giant title at one hundred and fifty pixels, line-height one point zero five, bold, in white at thirty-eight percent opacity, brightening to full white on hover over four hundred and fifty milliseconds with `ease`. The title text repeats in a marquee row (flex, max-content width, nowrap copies) so it can drift horizontally; the exact marquee speed was not recorded, so use a slow constant drift and pause it under reduced motion. The word shown is the fictional studio name followed by a full stop.

Footer: dark, one hundred pixels top padding, forty bottom. Columns: brand wordmark with social links; address block (invented street, city, and country) with phone written as words-and-digits placeholder and the email hello@northline.example placed mid-sentence in a line such as "Write to hello@northline.example, and we reply within two working days."; a call-to-action column with a forty-seven-pixel bold link and a rotated arrow glyph; and a menu column (Home, About, Services, Work, Contact) at fourteen pixels with thirty-pixel item spacing. Utility links for privacy and cookie preferences sit at the base. When the floating partner button is present, the footer gains ninety pixels of bottom padding so nothing hides beneath it.

Floating partner button: fixed, right thirty-two pixels, bottom thirty-two, z-index nine thousand nine hundred and ninety-eight. A one-hundred-and-sixteen-pixel white circle with dark uppercase fourteen-pixel medium label "Partner With Us" wrapped to six point three em, soft shadow `0 10px 30px rgba(0,0,0,.22)`. It enters with opacity over three hundred milliseconds and transform over seven hundred, delay three hundred, overshoot curve `cubic-bezier(.34, 1.56, .64, 1)`. A ring pseudo-element pulses infinitely: scale one to one point four, opacity point five to zero by seventy percent, duration three thousand four hundred milliseconds, delay one thousand two hundred. A second outer ring at minus thirteen pixels inset fades and scales from point nine to one on hover. Hover inverts the circle to ink with white text and transforms it to scale one point zero seven rotated minus six degrees over five hundred milliseconds with the signature curve; background and colour ease over four hundred. The button yields — fading and scaling away — when it would overlap footer links or while the menu is open or the page is busy. On small screens it shrinks to ninety-six pixels with a twelve-pixel label and no hover transform.

Consent banner: a bottom-right card, max seven hundred and sixty pixels wide, `#141416` surface, white text, two-pixel radius, category toggles for Functional, Preferences, Statistics, and Marketing, and Accept, Deny, and View preferences buttons. Buttons ease background, border, and colour over two hundred milliseconds. Build it as a static, dismissible replica; do not implement real consent storage.

Custom cursor: on fine pointers the reference replaces the cursor with a fifty-pixel ring, two-pixel border, and a centre dot. Over menu toggles, plus buttons, and the scroll notice it grows to one hundred pixels and hides the dot; over main-menu links and buttons it grows to one hundred and twenty pixels, fills, and drops its border. The grow duration was not recorded; use three hundred milliseconds. A film-grain noise canvas sits fixed over everything at fifty percent opacity, pointer-events none, in the reference markup but is display-none in the served styles; include the grain at very low opacity or omit it — do not let it sit above text at full strength.


## §8A Motion Table

Trust order used here: rendered capture first, then measured stylesheet values, then script literals. "Scrub" means the animation is tied to scroll position with the stated catch-up smoothing; duration for scrubbed rows is the scroll distance, not a clock time. Signature curve means `cubic-bezier(.22, 1, .36, 1)`. Two further named curves are defined in script: an out curve `cubic-bezier(.23, 1, .32, 1)` and a morph curve `cubic-bezier(.77, 0, .175, 1)`, plus a block curve `cubic-bezier(.25, .74, .22, .99)`.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Loader digit columns, transform | Rolling digits → settled count | not recorded | not recorded | JS |
| 2 | Loader done | Hero headline lines, transform | translateY(100%) → 0 | 1000 / delay 350 / stagger 100 | power3.out | JS |
| 3 | Loader done | Project strip, transform x | Off-screen left → 90vw offset | 2500 / delay 200 | circ.inOut | JS |
| 4 | Loader done | Background word, transform x | -100% → 100% | 1500 / delay 700 | power2.out | JS |
| 5 | Loader done | Progress fill, width | 0% → 50% | 1500 / delay 1200 | power2.out | JS |
| 6 | Scroll, hero pinned | Project strip, transform x | 90vw → past viewport by 350px | Scrub 1s catch-up over 3000px scroll | linear | JS |
| 7 | Scroll, hero pinned | Title column, transform y | 0 → minus one title height per project | Scrub 1s catch-up over 3000px scroll | linear | JS |
| 8 | Scroll, hero pinned | Headline lines, transform y | 0 → -100% | Scrub 1s catch-up, first 10% of pin / stagger 10 | linear | JS |
| 9 | Scroll, hero pinned | Background word, transform x | 100% → -30% | Scrub 1s catch-up over 3000px scroll | linear | JS |
| 10 | Idle loop | Scroll notice hairline, height | 40px → 0 → 40px, repeating | 1000 + 1000, repeat | default (not stated) | JS |
| 11 | Click scroll notice | Window scroll position | Hero → next section | 3000 | power2.out | JS |
| 12 | Menu toggle click | Menu sheet, height | 0 → 100vh | 750 | cubic-bezier(.25, .74, .22, .99) | CSS + CDP |
| 13 | Menu toggle click | Dim layer, opacity and visibility | 0 hidden → 1 visible | 400 | default (not stated) | CSS |
| 14 | Menu toggle click | Toggle lines, transform and width | Parallel → rotated -45deg / -135deg, 35px | 300 / second line delay 100 | cubic-bezier(.475, .425, 0, .995) | CSS |
| 15 | Hover plus button | Vertical bar, transform | rotate(0) → rotate(270deg) | 600 | default (not stated) | CSS |
| 16 | Hover plus button | Button label, transform y | 100% → 0 | 300 / delay 300 | default (not stated) | CSS |
| 17 | Scroll into view | Statement blocks, opacity and y | 0, 24px → 1, 0 | 1000 | power2.out | JS |
| 18 | Scroll | Parallax band, transform y | 0 → strength-based offset | Scrub, top bottom → bottom top | linear | JS |
| 19 | Accordion header click | Panel height | Collapsed → measured content height | 500 | power2.out | JS |
| 20 | Accordion header click | Service title, transform | Rest → shifted | 450 | signature curve | CSS |
| 21 | Accordion header click | Chevron, transform and opacity | 0deg → 180deg | 450 transform, 300 opacity | signature curve / ease | CSS |
| 22 | Scroll into view | Award row hairline, width | 0% → 100% | 700 / delay 400 | ease | CSS + CDP |
| 23 | Hover award row | Row padding-left; label transform | 0 → indented; label slides | 400 / 400 | signature curve | CSS |
| 24 | Hover award row | Row and label opacity and colour | Dim → full | 350 | ease | CSS |
| 25 | Scroll into view | Statistic label, transform y | 100% → 0 | 500 / delay 1000 | ease | CSS + CDP |
| 26 | Scroll into view | Statistic rule, width | 0% → 80% | 700 | default (not stated) | CSS + CDP |
| 27 | Count finished | Plus sign, transform y | 100% → 0 | 600 | default (not stated) | CSS + CDP |
| 28 | Page settled | Partner button, opacity and transform | Hidden, scaled → visible | 300 opacity; 700 transform / delay 300 | ease; cubic-bezier(.34, 1.56, .64, 1) | CSS + CDP |
| 29 | Idle loop | Partner button ring, scale and opacity | 1, .5 → 1.4, 0 at 70% | 3400 / delay 1200, infinite | linear (rendered) | CDP |
| 30 | Hover partner button | Circle background, colour, transform | White → ink; scale 1.07 rotate -6deg | 400 colour; 500 transform | ease; signature curve | CSS |
| 31 | Hover partner button | Outer ring, opacity and scale | 0, .9 → 1, 1 | 450 opacity; 500 transform | ease; signature curve | CSS |
| 32 | Hover next-page link | Giant title colour | White 38% → white | 450 | ease | CSS + CDP |
| 33 | Hover next-page link | Subtitle underline, scaleX | 0 → 1 | 450 | signature curve | CSS |
| 34 | Hover header call button | Fill and arrow width | Empty → filled | 400 | default (not stated) | CSS |
| 35 | Page scroll | Smooth scroll smoothing | Native → eased wheel | 1200 smoothing, lerp .1, touch multiplier 2 | exponential out | JS |
| 36 | Hover interactive targets | Custom cursor ring size | 50px → 100px or 120px | not recorded | not recorded | JS |
| 37 | Consent banner buttons | Background, border, colour | Rest → hover | 200 | ease | CSS |
| 38 | Skip link focus | Skip link top position | Hidden above → visible | 200 | default (not stated) | CSS |

Reduced-motion fallback for the whole table: rows two to nine, seventeen, eighteen, and twenty-two to twenty-seven render in final state with no movement; the hero unpins and the project strip becomes a horizontally scrollable row with titles listed beneath each panel; row ten, twenty-nine, and the marquee stop; row thirty-five disables smooth scrolling entirely; hover transitions may remain at two hundred milliseconds or be removed, but no content may depend on them.

## Responsive

Measured breakpoints cluster at four hundred and twenty-five, four hundred and fifty, five hundred and twenty, five hundred and sixty, five hundred and seventy-six, six hundred, six hundred and eighty, seven hundred and sixty-seven, seven hundred and sixty-eight, eight hundred and twenty, nine hundred, nine hundred and ninety-two, one thousand and twenty-four, one thousand one hundred, one thousand two hundred, and one thousand six hundred pixels. The ones that change this homepage:

- At or below nine hundred pixels the header switches to the fullscreen menu pattern, the toggle moves to the right edge, and the classic navigation is abandoned.
- Project panels grow from fifty viewport-width to seventy-five, then to full viewport-width at twenty-eight viewport-height on the smallest screens; the title window drops from two hundred and fifty pixels tall to eighty, with titles at one hundred pixels before the fluid clamp takes over.
- The hero headline drops from sixty pixels to forty, then to twenty-two over thirty-two line-height with max-width seventy-five viewport-width and no left padding.
- The services title drops from eighty to forty pixels; feature lists collapse from two columns to one; content padding halves.
- The statistics grid goes four columns to two (forty-pixel row gap, thirty-two column gap) to one.
- The giant next-page title drops from one hundred and fifty pixels to eighty.
- The partner button shrinks from one hundred and sixteen to ninety-six pixels and loses its hover transform.
- Section bottom margins drop from one hundred to thirty pixels; wrapper caps step down as listed in §1.
- Rendered capture at a three-hundred-and-ninety-pixel-wide viewport showed no horizontal overflow and a twenty-two-pixel hero heading size; match that: nothing may scroll sideways on mobile, and the pinned showcase must still advance by vertical scroll or fall back to a swipeable row.

## What does not exist

- No video element, background film, or showreel anywhere on the homepage; imagery is stills only.
- No accent colour, gradient brand wash, or coloured button; emphasis is white, black, weight, and scale.
- No pricing table, plan comparison, checkout, cart, or account area.
- No testimonial carousel, client logo wall, blog grid, newsletter form, or contact form on this page; contact is a link and an email address only.
- No search field, filter bar, or pagination.
- No light theme toggle; the off-white menu sheet is the only light surface besides the partner button.
- No breadcrumbs, sidebar, or secondary navigation.
- No autoplay sound, no chat widget, no pop-up modal beyond the consent banner and fullscreen menu.
- No rounded cards; corners are square except pills, the consent card's two-pixel radius, and circles.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) or the same structure in a component framework; the replica is judged on layout and motion, not stack. Suggested libraries, matching the reference's approach: GSAP with ScrollTrigger for pinning, scrubbing, masked line reveals, and counters, plus a smooth-scroll layer (the reference pairs a locomotive-style scroller with Lenis options: lerp point one, duration one point two seconds, exponential easing, wheel multiplier one, touch multiplier two, disabled on touch devices and under reduced motion). Free alternatives that reach the same result: GSAP's free tier covers everything here except split-text conveniences, which you can replace by wrapping lines and characters in spans yourself; Lenis alone can replace the locomotive layer; a small IntersectionObserver helper can replace ScrollTrigger for the reveal rows if you keep GSAP only for the pinned showcase. Define the three named easing curves once and reuse them; do not scatter one-off curves. All artwork is generated locally (CSS gradients, SVG posters, oversized type) with descriptive alt text; no external image hosts, no photographs of people, no real logos. Keep the header, menu, accordion, and consent banner fully keyboard operable, trap focus inside the open menu, and return focus to the toggle on close.

## Verify

- Hero: on load the headline lines rise with a one-hundred-millisecond stagger, the strip settles at ninety viewport-width, and scrolling pins the hero for three thousand pixels while strip, titles, headline exit, and background word move together; the progress fill tracks progress.
- Menu: the off-white sheet sweeps in over seven hundred and fifty milliseconds with the block curve, toggle lines cross with the second delayed one hundred milliseconds, and Escape closes and restores focus.
- Accordion: each of the six services opens with a five-hundred-millisecond height tween, chevron rotating one hundred and eighty degrees, `aria-expanded` flipping, feature list in two columns on desktop and one on mobile.
- Awards and statistics: hairlines grow over seven hundred milliseconds after a four-hundred-millisecond delay; statistic labels rise after one thousand milliseconds; counts are written in words.
- Partner button: enters with the overshoot curve, ring pulses every three thousand four hundred milliseconds, hover inverts and tilts, and it yields near footer links and while the menu is open.
- Next-page block: giant title brightens over four hundred and fifty milliseconds and the subtitle underline scales in.
- Responsive: at three hundred and ninety pixels wide there is no horizontal overflow, the headline is twenty-two pixels, panels are full width, and statistics stack to one column.
- Reduced motion: with the preference set, there is no pin, no scrub, no smooth scroll, no pulse, and every element is visible in final state.
- Content hygiene: fictional names throughout, email only as hello@northline.example mid-sentence, no currency symbols or prices, no video element, no photographs of people.
