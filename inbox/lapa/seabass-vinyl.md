---
title: Northgroove Pressing
sourceUrl: https://seabassvinyl.com
siteType: Music
author: agot
tags: vinyl pressing, record plant, marquee, spinning record, page transition
---

# Northgroove Pressing

## Role

You are a front-end developer building a single-page marketing site for a fictional independent vinyl record pressing plant. You write semantic HTML, one stylesheet, and one script. You reproduce layout, colour, type scale, and motion timing exactly as specified below, and you invent all copy, names, and imagery placeholders yourself from the fictional brief in this document.

## Goal

Build the homepage of Northgroove Pressing, a family-owned pressing plant on a fictional northern coastline. The page must feel like a record sleeve: a full-viewport hero with a slowly spinning disc and a vertically scrolling wordmark, a services slider, large statement blocks, a parallax call to action, a pricing teaser, an answers teaser, and a dark footer with a newsletter form. Motion is slow and deliberate: most reveals run between seven hundred and eighteen hundred milliseconds on long expo-style curves, never snappy.

## Rules

- Fictional content only. The brand is Northgroove Pressing. Never use any real company name, real address, real phone number, or real email address anywhere in the build.
- Contact details, where shown, use the placeholder pattern hello@northgroove.example inside running text, and a fictional unit address such as Unit Four, Harbour Works, Port Ellan. Never print a real postcode or a dialable number; write the phone line as the words "phone number on request" if a phone slot is needed.
- Prices, if mentioned, are written as words, for example "from nine pounds per record at three hundred units". Never use a currency symbol and never use a three-letter currency code.
- Every photograph is a labelled placeholder box: a flat colour panel with a small uppercase caption naming what belongs there, for example "PHOTO — PRESSING HALL, WIDE SHOT". No stock imagery, no generated people, no faces.
- One page, no routing library required; internal links may point at in-page anchors. If you add page-transition behaviour, it must match the panel timing in the motion table.
- Respect prefers-reduced-motion: the reduced-motion block in the stylesheet collapses every transition and animation duration to 0.01ms, stops the disc spin and the wordmark loop, and reveals all split-line titles immediately in their final position.
- No vague motion. Every animated element uses a duration, delay, and easing taken from the motion table; do not substitute default browser easing where a curve is named.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet:

- Slate hero ground: #798591
- Acid preloader and accent: #ecfb5c
- Near-black ink and menu ground: #151515
- Pure black text on light ground: #000000
- White: #ffffff
- Warm paper: #f3f2ef
- Mid grey for secondary text: #7a7a7a
- Burnt orange sparing accent: #ec673d
- Hairline on light ground: rgba(0, 0, 0, 0.3)
- Menu text at rest: rgba(243, 242, 239, 0.6)

The hero is the only slate field. The body ground is warm paper #f3f2ef with black text. The full-screen menu and the footer are near-black #151515 with paper text. The acid #ecfb5c appears on the preloader, on the cookie banner button, and as the fill that sweeps inside pill buttons on hover; use it nowhere else.

Type: two families. Display and labels use a wide, squared grotesque in the Eurostile manner — free alternative: "Michroma" or "Orbitron" from Google Fonts, letter-spacing 0.02em, uppercase for labels. Body copy uses a soft humanist serif-free face in the Forma Neretta manner — free alternative: "Instrument Sans" or "Public Sans". Body size is fluid: calc(0.0012658228 * 100vw + 15.4683544304px), capped at 18px on wide screens, line-height 1.4444. Pill button labels are 11px uppercase, line-height 1, padding 16px 30px, border-radius 30px. The marquee line is display face at a fluid size reaching 118px on desktop and 60px on small screens, line-height 1. Section titles sit between 45px and 80px depending on viewport; the largest statement lines reach 95px to 110px, and one oversized numeral treatment reaches 160px. Small print is 12px to 14px; navigation links are 13px to 15px.

Layout tokens: a 24-column grid, page margin 80px, page padding 80px, gutter 35px on desktop. Hero side padding is half the page padding, 40px. Breakpoints that matter: 420px, 768px, 1024px, 1440px, 1920px, and 2001px for very wide screens where fluid sizes freeze at their caps.

## §2 Preloader and page transition

On first load a fixed full-viewport panel in acid #ecfb5c covers everything, z-index above all other layers, with a centred container 120px wide on mobile and 150px wide on desktop holding a simple animated mark (a circle with a centre dot, drawn in SVG, labelled as the plant mark). The panel leaves by translating upward: the inner content rows rise with yPercent from 100 to 0 over 1000ms on a circ.inOut curve, staggered by 200ms per row, then after a 500ms delay the whole panel translates to yPercent -100 over 1000ms circ.inOut, revealing the hero. The same panel system is reused for internal navigation: clicking an internal link slides stacked panels up over 1000ms circ.inOut with a 200ms stagger, swaps the page, then slides them away. If you build only one page, implement the intro half and make internal links scroll to anchors instead; do not fake a navigation that goes nowhere.

A cookie notice appears bottom-right as a floating card; its entrance is an opacity transition of 1000ms with the default ease curve and no delay. It carries one short sentence and one acid button labelled "Accept". Dismissing it fades it out on the same 1000ms curve.

## §3 Navigation bar and full-screen menu

A fixed bar, 70px tall on mobile and 96px tall from 1024px up, spans the viewport width with 40px side padding on desktop. It has a 1px bottom hairline in rgba(0, 0, 0, 0.3). Left: the wordmark. Centre or right: links labelled Home, Services, Records, Our Story, Pricing, Answers, Contact. Far right: a menu toggle. The bar background starts transparent over the slate hero; when the page scrolls or the menu state changes, background-color transitions over 250ms ease, with a 500ms delay in the resting state and no delay in the active-back state. Each link carries an underline bar in a list-item pseudo-element whose background-color transitions over 250ms ease; link colour itself transitions over 250ms ease. On scroll down past a small offset the bar hides by translating yPercent to -100 over 600ms on a power2.inOut curve; scrolling back up returns it on the same curve and duration.

The menu is a fixed full-viewport near-black #151515 panel, initially translated 100 percent to the right, side padding equal to the 80px page padding on desktop. Opening it slides the panel to x 0 while its links rise from y 100 percent inside overflow-hidden wrappers and fade from opacity 0 to 1: link rows run 1000ms on an expo.out curve with a 50ms stagger, opacity runs 1000ms expo.out with the same 50ms stagger. Closing reverses: links fade to opacity 0 over 1000ms expo.out, rows drop to y -100 percent over 1000ms expo.out, 50ms stagger, then the panel slides back to x 100 percent. Inside the menu, below the links, sit three columns: a fictional address block, contact links whose underlines sweep over 700ms on cubic-bezier(0.025, 0.9, 0.45, 1), and social links labelled Instagram, Twitter, Facebook. Menu text at rest is rgba(243, 242, 239, 0.6); hovered links go to full paper colour.

## §4 Hero

The hero is exactly one viewport tall, height 100vh with a custom-property fallback of calc(var(--vh, 1vh) * 100) set from script on touch devices. Ground is slate #798591, overflow hidden, side padding 40px on desktop. Two moving layers dominate. First, a large record graphic: a circular disc image placeholder (concentric groove rings drawn in SVG, centre label in acid) inside a container; the disc rotates a full 360 degrees over 2000ms linear, repeating forever, like a record at playing speed. Second, the wordmark column: a tall repeating vertical strip, width 100 percent of its column, aspect maintained by padding-bottom 552 percent, background repeating on the y axis; it translates to y -50 percent over 40000ms linear, repeating forever, so the brand name drifts upward endlessly. Both loops pause when the hero leaves the viewport and resume when it returns, driven by a scroll trigger spanning from hero top at viewport top to hero bottom at viewport top.

On scroll, the disc container scales from 1 to 1.2, scrubbed with a smoothing factor of 1 across the same hero scroll span, ease none. A pill button labelled "Discover More" sits low in the hero; clicking it smooth-scrolls by exactly one viewport height. The button is white with black text, 11px uppercase display face, padding 16px 30px, radius 30px, transform transition 300ms ease-in-out; on hover it scales slightly and an arrow wrapper inside translates over 700ms with a 100ms delay on cubic-bezier(0.025, 0.9, 0.45, 1). A one-line statement under the hero fold reads, in fictional copy: "Record production that supports artists, values community and celebrates music." followed by two short paragraphs about premium records, short runs, and the fictional coastline plant, and a pill link labelled "Our Services".

## §5 Marquee and services slider

A marquee band carries the words "Our Services" repeated, display face, fluid size up to 118px, moving horizontally at constant speed, linear, looping; the loop duration is set per instance from a data attribute in seconds and must be slow enough that one full phrase passes in roughly twenty to forty seconds. The marquee pauses off-screen.

Below it, the services slider: a horizontal sequence of six service cards — Mastering, Lacquer Mastering, Galvanics and Electroplating, Test Pressing, Packaging and Artwork, Record Pressing — each with a one-sentence fictional description, a numbered label, and a placeholder image panel. Card width is 80vw on mobile, 43vw at mid widths, 35vw on desktop, with padding equal to the 80px page padding on desktop and half that, 40px, on smaller screens. Cards are absolutely positioned in a track and move with a draggable, flickable physics slider (free alternative: Embla Carousel or a hand-rolled pointer-drag track). Card figure transform transitions over 1000ms cubic-bezier(0.025, 0.9, 0.45, 1) with opacity over 250ms ease; the active card sits at full opacity and scale 1, neighbours slightly reduced. Prev and next controls are round buttons whose graphic span translates over 1000ms cubic-bezier(0.025, 0.9, 0.45, 1), button colour and icon stroke transition over 250ms ease. Each card link underline wrapper span translates over 1000ms cubic-bezier(0.025, 0.9, 0.45, 1), and on hover-capable devices the hovered state adds a 100ms delay to that same transition; the arrow icon fill transitions over 250ms ease. Service images inside cards scale on a 1000ms cubic-bezier(0.025, 0.9, 0.45, 1) transition, one variant delayed by 300ms, hover variant gated behind a hover-capable media query. The slider auto-advances; autoplay is on, and dragging interrupts it.

Grid items elsewhere on the page reveal from y 100px and opacity 0 to y 0 and opacity 1 over 1800ms expo.out with a 200ms stagger, triggered when the grid top reaches 70 percent of viewport height.

## §6 Statement blocks and parallax call to action

Two content blocks follow. The first is inset: a media panel beside text, headline in fictional copy along the lines of "We offer fair prices, short production runs and enhanced production lead times", a kicker reading "Our Records", and a sub-headline "The coast's first pressing plant" — write your own fictional equivalent, never a real place claim. Body copy: three short paragraphs about independence, sustainability, and long-lived records. A pill link labelled "Our Story". The second block is full-width media with an overlaid statement. Media panels reveal with a clip-path inset animation: from inset(0% 0% 100% 0%) to inset(0% 0% 0% 0%) over 1200ms circ.inOut, triggered when the panel top reaches viewport centre, with a per-item delay that grows by index. Inline links inside body copy carry underline sweeps over 700ms cubic-bezier(0.025, 0.9, 0.45, 1).

Split-line titles: headlines are split into lines, each line wrapped in an overflow-hidden mask, lines start at y 100 percent and rise to y 0 over 1400ms expo.out with a 150ms stagger when the title enters. This applies to section titles and the large statement lines.

The parallax call to action holds two or three stacked placeholder images that translate at different rates while scrolling: one moves to negative half its height, another to negative seventy percent of its height, scrub smoothing 0.6 for the first and 1.2 for the second, trigger from section top at viewport bottom. A second parallax variant moves images to negative forty percent of height with the same scrub values. A full-width image block translates its inner image y by up to 500px, ease none, scrub 1, starting when the block top is 200px above viewport bottom. All parallax is scroll-linked only; nothing moves on a timer.

## §7 Pricing teaser, answers teaser, footer

Pricing teaser: headline "Our Pricing", one paragraph promising fair, transparent pricing and a downloadable sample guide, a text link "download our sample pricing guide" with the 700ms underline sweep, and a pill link "Our pricing". Any figure mentioned is written in words. Answers teaser: headline "Looking for Answers?" and a pill link "Our Answers". An accordion component exists in the system for the answers page; on the homepage only the teaser shows. The accordion button icon span transitions over 1000ms with a 100ms delay on cubic-bezier(0.025, 0.9, 0.45, 1), rotating as the panel opens; panel height animates over 700ms power3.inOut.

Footer: near-black #151515 ground, headline "Say Hello" in display face, a pill link "Contact Us", then columns headed Contact, Links, Social, Newsletter. Contact column: fictional unit address, the words "phone number on request", and hello@northgroove.example written mid-sentence in a line such as "Write to hello@northgroove.example for pressing quotes and lead times." Link underlines sweep over 700ms cubic-bezier(0.025, 0.9, 0.45, 1); the footer logo mark fill transitions over 250ms ease. The newsletter form has one email input and a submit button whose wrapper translates over 1000ms cubic-bezier(0.025, 0.9, 0.45, 1) on hover, with a hidden honeypot field labelled "Leave this field empty if you are human". Bottom row: Terms and Conditions, Privacy Policy, a fictional copyright line with the current year, and a studio credit link whose underline uses the same 700ms sweep.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Preloader content rows, yPercent | 100 → 0 | 1000 / 0 / 200 stagger | circ.inOut | JS literal |
| Page load, after rows | Preloader panel, yPercent | 0 → -100 | 1000 / 500 delay / — | circ.inOut | JS literal |
| Internal link click | Transition panels, yPercent | 100 → 0 → -100 | 1000 / 500 delay on exit / 200 stagger | circ.inOut | JS literal |
| Cookie notice appears | Notice card, opacity | 0 → 1 | 1000 / 0 / — | ease | CDP rendered |
| Hero in view, looping | Record disc, rotate | 0deg → 360deg, repeat | 2000 / 0 / — | linear | JS literal |
| Hero in view, looping | Wordmark strip, y | 0 → -50 percent, repeat | 40000 / 0 / — | linear | JS literal |
| Scroll through hero | Disc container, scale | 1 → 1.2, scrub smoothing 1 | scroll-linked | none | JS literal |
| Hero button hover | Button, transform | scale 1 → 1.05 | 300 / 0 / — | ease-in-out | CSS measured |
| Hero button hover | Arrow wrapper, transform | x 0 → shifted | 700 / 100 delay / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Scroll down past offset | Navigation bar, yPercent | 0 → -100 | 600 / 0 / — | power2.inOut | JS literal |
| Scroll state change | Navigation bar, background-color | transparent → paper | 250 / 500 delay resting, 0 active | ease | CSS measured |
| Link hover | Nav link colour and underline bar | rest → hover | 250 / 0 / — | ease | CSS measured |
| Menu open | Menu links, y and opacity | y 100 percent, opacity 0 → y 0, opacity 1 | 1000 / 0 / 50 stagger | expo.out | JS literal |
| Menu close | Menu links, y and opacity | y 0, opacity 1 → y -100 percent, opacity 0 | 1000 / 0 / 50 stagger | expo.out | JS literal |
| Title enters viewport | Split title lines, y | 100 percent → 0 | 1400 / 0 / 150 stagger | expo.out | JS literal |
| Grid top at 70 percent viewport | Grid items, y and opacity | y 100px, opacity 0 → y 0, opacity 1 | 1800 / 0 / 200 stagger | expo.out | JS literal |
| Media panel top at viewport centre | Media clip-path inset | inset(0% 0% 100% 0%) → inset(0% 0% 0% 0%) | 1200 / per-index delay / — | circ.inOut | JS literal |
| Scroll, parallax section | Stacked images, y | 0 → -50 percent and -70 percent of height, scrub 0.6 and 1.2 | scroll-linked | none | JS literal |
| Scroll, full-width image | Inner image, y | 0 → 500px, scrub 1 | scroll-linked | none | JS literal |
| Slider drag or autoplay | Card figure, transform and opacity | neighbour → active | 1000 transform, 250 opacity / 0 / — | cubic-bezier(0.025, 0.9, 0.45, 1), ease | CSS measured |
| Slider control hover | Control graphic span, transform | rest → shifted | 1000 / 0 / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Card link hover | Underline wrapper span, transform | rest → swept | 1000 / 100 delay on hover devices / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Service image hover | Image, transform scale | 1 → 1.06 | 1000 / 300 delay variant / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Inline link hover | Underline pseudo-element, all | scaleX 0 → 1 | 700 / 0 / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Pill button hover | Button fill sweep and label | fill rises, label swaps | 700 / 0 / — | power2.inOut and sin.inOut variants | JS literal |
| Accordion toggle | Icon span, transform rotate | 0deg → 45deg | 1000 / 100 delay / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Accordion toggle | Panel height | closed → open | 700 / 0 / — | power3.inOut | JS literal |
| Marquee, looping | Marquee track, x | 0 → -50 percent, repeat | data-set seconds, 20000–40000 / 0 / — | linear | JS literal |
| Footer submit hover | Submit wrapper, transform | rest → shifted | 1000 / 0 / — | cubic-bezier(0.025, 0.9, 0.45, 1) | CSS measured |
| Reduced motion | Every element, all durations | any → 0.01ms | 0.01 / 0 / — | n/a | CSS measured |

Shared motion tokens behind the table: generic ease expo.out, circ ease circ.inOut, sine ease sin.inOut, power2.inOut, power4.inOut, and an elastic spring token elastic.out(1, 0.2) reserved for small playful accents. Timing tokens: generic 1000ms, titles 1400ms, clip-path 1200ms, button 700ms, navbar 600ms, links 1000ms, opacity 1000ms, grid item 1800ms. Stagger tokens: titles 150ms, links 50ms, grid items 200ms. Smooth scrolling uses a lerp-based scroller (Lenis or the free alternative of native scroll with CSS scroll-behavior only where it does not fight the scrubbed triggers); the animation engine is GSAP with ScrollTrigger and SplitText, free alternative: Motion One plus a hand-rolled line splitter. The slider physics come from Flickity; free alternative: Embla Carousel. There is no video anywhere on the page; do not add one.

## Responsive

At 1024px and up: navigation bar 96px, page padding 80px, slider cards 35vw, marquee up to 118px, statement lines up to 110px. Between 768px and 1023px: cards 43vw, page padding halves to 40px, titles step down one notch. At 420px and below: cards 80vw, marquee 60px, hero side padding 20px, menu columns stack vertically, footer columns stack, body text holds near 16px. The hero stays exactly one viewport tall at every width using the custom-property height fallback. No horizontal overflow at 390px width; the wordmark strip and disc scale with their columns. Hover-only transitions are gated behind a hover-capable media query so touch devices never stick in a hover state. At 2001px and wider, fluid type and spacing freeze at their caps instead of growing further.

## What does not exist

- No video, no audio player, no embedded media of any kind.
- No prices with figures, no currency symbols, no shop, no cart, no checkout.
- No real address, postcode, phone number, or email; only the fictional placeholders named above.
- No photographs of people; every image slot is a labelled placeholder panel.
- No blog grid, no testimonial carousel, no logo wall, no statistics counters on this homepage.
- No lightbox, no modal other than the full-screen menu and the cookie notice.
- No dark-mode toggle; the dark menu and footer are fixed design, not a theme.
- No search field, no language switcher, no account or login.

## Build

Build one HTML file with embedded or linked CSS and JS, no build step required. Structure: preloader panel, transition panels, navigation bar, full-screen menu, main with hero, statement intro, marquee, services slider, inset content block, full-width content block, parallax call to action, pricing teaser, answers teaser, footer, cookie notice. Use CSS custom properties for the palette, the 80px page padding, the 35px gutter, and the viewport-height fallback. Implement split-line titles by wrapping each line in an overflow-hidden mask span. Implement the disc and wordmark loops with the animation engine and pause them off-screen with an intersection observer or scroll trigger. Gate every hover transition behind a hover-capable media query. Include the reduced-motion block exactly as specified. Keep the script dependency-light: GSAP plus ScrollTrigger from a CDN is acceptable; everything else hand-rolled.

## Verify

- Load the page: acid preloader rows rise, panel exits upward after the half-second delay, hero disc already spinning at one revolution per two seconds, wordmark drifting upward.
- Scroll slowly: disc container scales toward 1.2, titles rise line by line at 1400ms with 150ms stagger, media clip-paths open at 1200ms, parallax images drift at two different rates, navigation bar hides on scroll down and returns on scroll up.
- Open and close the menu: links stagger in at 50ms intervals over 1000ms expo.out, reverse on close, panel slides from the right.
- Drag the services slider and use its controls; confirm card transitions near 1000ms on the named cubic-bezier and autoplay resumes.
- Hover every link type: underline sweeps at 700ms on cubic-bezier(0.025, 0.9, 0.45, 1); pill buttons fill over 700ms.
- Resize to 390px wide: no horizontal overflow, cards near 80vw, marquee near 60px, hero still one viewport tall.
- Enable reduced motion in the operating system or devtools: loops stop, reveals land instantly, nothing is left invisible.
- Search the finished files for any real brand name, real address, currency symbol, or three-letter currency code; the count must be zero.
