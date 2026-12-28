---
title: Blankpage Studio
sourceUrl: https://www.zero.nyc/
siteType: Agency & Studio
author: agot
tags: agency, branding, portfolio, bold-type, case-studies
---

# Blankpage Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional independent brand studio. You care about oversized uppercase typography, playful copy, fast-feeling micro-interactions, and a long scrolling wall of case-study cards. Everything you ship must be self-contained: no external images, no external fonts loaded from a brand asset server, no real company names, and no copied artwork. Media is represented by clearly labelled placeholder boxes with descriptive captions.

## Goal

Build one long homepage for Blankpage Studio, a fictional studio that invents and relaunches consumer brands. The page must feel loud, confident, and a little mischievous: two stacked hero statements, a dense grid of fictional case studies with emoji-style markers, a partner logo wall, a studio news list, a contact block, an FAQ accordion, and a compact footer. Motion is a first-class requirement, not decoration: split-line headline reveals, staggered card entrances, snappy hover states, and an animated hamburger must all be implemented with the exact timings given in the motion table.

## Rules

1. Use only fictional names, people, products, places, and copy. Every brand, client, award, and publication mentioned on the page is invented for this build.
2. No prices, fees, or currency amounts anywhere. If a number is needed, write it in words.
3. Contact addresses use the reserved example domain only, written mid-sentence so the address never ends a sentence.
4. Every photograph, video, logo, and illustration is a labelled placeholder box: a solid or subtly patterned rectangle with a centred caption such as "Placeholder: sparkling drink cans on a studio backdrop".
5. Headlines are uppercase, tightly tracked, and allowed to break across lines with overflow hidden per line so the reveal animation can mask them.
6. Motion values are exact. Do not round durations, do not substitute a generic ease where a named curve is specified, and honour the reduced-motion fallbacks in the motion table.
7. The page must work with JavaScript disabled for reading: all copy is present in the initial markup, and animations only enhance it.
8. Keep the layout usable at a 390px-wide viewport with no horizontal scrolling.

# Replica Specification

## §1 Palette and type

The palette is almost entirely black on white, with cool grey supporting tones borrowed from a muted blue-grey ramp. Colour comes from the placeholder media blocks, not from the interface chrome.

- Page background: #ffffff
- Primary text and borders: #000000
- Secondary text: #222222
- Muted panel fill: #f2f2f2
- Hairline divider: #dddddd
- Media placeholder base (while loading): #444444
- Cool grey ramp for subtle panels and form states: #f0f4f7, #e9eff4, #eaeff2, #e4eaed, #d4dae0, #d5dee2, #aebbc5, #667481, #5e6266, #30363c, #2c2f31, #242c31, #1e2428, #161a1c
- Translucent black overlays: black at twenty-five percent and at sixty-five percent opacity for scrims behind menus and dialogs.

Typography uses two families. Headlines use a grotesque sans in the spirit of a neutral Swiss grotesk, falling back to Helvetica, Arial, sans-serif. Labels, eyebrows, buttons, and metadata use a monospace grotesk, falling back to a system mono stack. If licensed fonts are unavailable, use a free grotesque such as Inter or Archivo for headlines and a free mono such as IBM Plex Mono or Space Mono for labels; keep the same sizes and tracking.

Type scale, measured from the reference stylesheet (em values relative to a 16px root):

- Hero statement: fluid, roughly 60px at a 390px viewport, growing to about 90px (5.625em) and beyond on wide screens; line-height 0.95, letter-spacing slightly negative, uppercase, weight 500 to 700.
- Section statement: 60px (3.75em) desktop, 40px (2.5em) small screens, uppercase, line-height 1.0.
- Card titles: 30px (1.875em) down to 26px (1.625em), uppercase, line-height 1.05.
- Lead paragraph: 20px (1.25em), line-height 1.4.
- Body copy: 16px to 18px (1em to 1.125em), line-height 1.5.
- Small copy: 14px (0.875em), line-height 1.45.
- Mono eyebrow and button labels: 13px to 14px, uppercase, letter-spacing 0.04em.
- FAQ question rows: 20px (1.25em) grotesque, sentence case.

Spacing rhythm: page side padding 20px on mobile, 40px at 768px and up, 64px at 1025px and up. Sections are separated by 96px to 160px of vertical space on desktop, 64px on mobile. Cards sit in a two-column grid with a 20px gutter on desktop and stack in one column below 768px. Corner radius is restrained: 4px on small controls, 8px on cards, fully round on pill buttons.

## §2 Header and navigation

A slim fixed header sits at the top: studio wordmark on the left (text only, uppercase mono, 16px), a row of text links in the middle on desktop (Work, Studio, News, Contact, FAQ), and a pill call-to-action on the right reading "Start a project". On narrow screens the links collapse behind a hamburger button made of two horizontal lines; the hamburger animation is specified in the motion table. The header background is white at ninety percent opacity with a hairline bottom border in #dddddd once the page is scrolled; at the very top it is transparent over the hero. A skip-to-content link is the first focusable element. Navigation links use the underline-grow hover described in the motion table.

## §3 Hero statements

The hero is two stacked full-width statements, left aligned, each wrapped in overflow-hidden line masks:

Line group one: "WE BUILD BREAKTHROUGH BRANDS."
Line group two: "WE MAKE WORK THAT WORKS."

Each statement is split into words, and each word rises from below its mask on load with the staggered timing in the motion table. Under the statements sits a row of two playful badge links: a trophy marker with "Thank you, trade press" and a disco-ball marker with "Sign our guest book", each badge duplicated in a small marquee-like pair so it reads as a sticker repeated twice. A short lead paragraph follows: "Blankpage is an independent studio for founders and marketing teams who want a brand people remember after one glance, and a website that keeps up." A mono scroll hint with a downward arrow sits at the bottom of the first viewport.

## §4 Case-study wall

The core of the page is a long wall of fictional case-study cards, two per row on desktop, one per row on mobile, alternating tall and wide aspect ratios so the grid feels editorial rather than uniform. Each card contains: a media placeholder box (some labelled as video placeholders with a play affordance and a caption noting the clip is paused until pressed), an emoji-style marker, the fictional client name, a one-line descriptor in sentence case, and the same descriptor repeated in uppercase as a poster-style caption inside or beneath the media. Sixteen cards, in this order:

1. Trophy marker — trade-press thank-you card, descriptor "A thank-you note to the trade press".
2. Video placeholder — "Fizzpop Noodles — The mascot is back, baby".
3. "Cocoa Sticks — Modernising a heritage snack brand".
4. Orange marker — "Citrus Fizz — Soda, reborn".
5. Video placeholder — "Star Noodles — A packaged-food and pop-music sensation".
6. Hand marker — "Mistly — A smooth new platform for a scent-sational brand".
7. Burst marker — "Big Beverage Group — Redesigning a global drinks design portfolio".
8. Sprout marker — "Stillwater Club — Launching the first social wellness club".
9. Pickle marker — "Brine and Dandy — Pickles, perfected".
10. Wine marker — "Seventh Vine — Revolutionising wine with a celebrity founder".
11. Ring marker — "Pawnshop Gold — A jewellery brand ups its street cred".
12. Candy marker — "Sugarless Sweets — Expanding the candy universe".
13. Sun marker — "Daylight — Bridging the gap between botanicals and wellness".
14. Droplet marker — "Springwater — A brand-new website, loudly announced".
15. Cat marker, video placeholder — "Paw Pantry — The wellness brand for city dogs and their humans".
16. Video placeholder — "Night Breeze — Launching the breeziest air-conditioner brand around".

Cards reveal on scroll with the staggered entrance in the motion table. Hovering a card lifts its media placeholder scale slightly and slides an arrow chip in from the bottom-right corner. Video placeholder cards show a centred play button; pressing it swaps the caption to "Video placeholder playing" — no real media is loaded.

## §5 Partner statement and logo wall

After the wall, a section statement reads "AT THE INTERSECTIONS THAT MATTER." followed by "WE PARTNER WITH BRANDS WE BELIEVE IN." Beneath it, a logo wall of twelve fictional partner wordmarks rendered as styled text (never real logos): Northwind, Big Beverage, Fizzpop, Velvet Row, Glowlab, Youth Tonic, Brightsmile, Sugarless, Chickpea Crisps, Orchard Soda, Noodle Club, and Record Club. Wordmarks are set in varied weights and cases to imitate a logo wall, in #222222 on white, arranged in a four-column grid on desktop, two columns on mobile, each cell 96px tall with hairline dividers. The statement lines reveal with the same masked word-rise as the hero.

## §6 Studio news and job listings

A two-column section: left column heading "AND HAVE FUN DOING IT." with a short paragraph about studio life; right column split into "Job Listings" and "Around the Studio" lists. News items are single-line rows with a mono date label, for example: "Blankpage wins a team visionary award", "Blankpage launches a new syrup line for a family grocer", "Blankpage rebrands a confectionery brand", "An integrated campaign launch for a peanut-butter snack", "Blankpage launches a new commerce website for a mist brand", "Blankpage evolves a pickle brand's iconic packaging", "Blankpage gives a cleaning brand a retail-forward rebrand", "Blankpage relaunches a soda brand's global digital experience", "Blankpage takes gold at a packaging design award", and "Blankpage launches a big-box grooming brand". Job rows are button-style links with role title, team, and location written generically as "Studio, hybrid". Rows use the rich-text card hover transition from the motion table: border and colour shift over 250ms.

## §7 Contact block

A section statement "CONNECT WITH A BLANKPAGE." followed by four contact routes in a two-by-two grid: new business enquiries (write to hello@blankpage.example and we reply within two working days), job opportunities (link to the job board), social profile (handle written as @blankpage.studio), and press and collaborations (write to press@blankpage.example for interviews). Each route is a large text link with a rightward arrow that nudges on hover. Addresses are written mid-sentence as shown, never as the final token of a sentence.

## §8 FAQ accordion

Heading "FAQS" in the section-statement style, then seven accordion rows, each with a question, an "Open" mono label, and a plus icon that rotates into a close icon. Questions, with short fictional answers of two or three sentences each: "What does integrated mean?", "Do you manage social accounts, influencers, and ongoing content?", "How long do typical engagements last?", "What is your process like?", "Do you work in retainers or projects?", "Can we have a quote?", "When can we start?", and "Have you worked with celebrity brands?" Only one row is open at a time; opening a row animates its height and fades the answer in, using the timings in the motion table. Rows are separated by hairline borders in #dddddd, question text 20px, answer text 16px in #222222, maximum answer width 720px.

## §8A Motion Table

Sources are labelled per row. Rendered capture values outrank stylesheet measurements, which outrank script literals. Where the rendered easing disagrees with the declared easing, both are recorded and the rendered value is the one to build.

1. Hero word rise. Trigger: page load. Element/property: each word span inside an overflow-hidden line mask, transform translateY and opacity. From-to: translateY 110 percent and opacity 0, to translateY 0 and opacity 1. Duration 600ms, delay staggered in 200ms steps per line group (0ms, 200ms, 400ms, 600ms, 800ms, 1000ms, 1200ms, 1400ms observed across the two statements). Easing: rendered as linear in capture because the framework-generated keyframes carry no easing token; build with cubic-bezier(0.22, 1, 0.36, 1) for the visible settle and note the disagreement. Scroll behaviour: plays once on load, no scroll link. Library: framework transition helper plus a split-text utility; free alternative: hand-rolled word splitting with the Web Animations API. Reduced motion: words appear in place with a 1ms opacity change, no translation. Source: rendered capture, forty-one events at 600ms.
2. Card and list stagger entrance. Trigger: element enters the viewport. Element/property: case-study cards, news rows, logo cells; transform translateY and opacity. From-to: translateY 24px and opacity 0, to translateY 0 and opacity 1. Duration 150ms per item, delay staggered in 10ms steps within each group (delays from 0ms to 480ms observed; one group runs in reverse order, 460ms down to 140ms, for a right-to-left cascade). Easing: rendered linear; build with ease-out and note the disagreement. Scroll behaviour: intersection-observer triggered, once per element. Library: framework transition helper; free alternative: IntersectionObserver plus CSS transitions. Reduced motion: no translation, opacity only at 1ms. Source: rendered capture, one hundred twenty-eight events at 150ms across three generated keyframe sets.
3. Accordion icon morph. Trigger: FAQ row toggle and hover. Element/property: plus icon bars, background-color and color. From-to: #000000 to #ffffff on a filled circle, and the vertical bar rotating ninety degrees. Duration 100ms, delay 0ms. Easing: ease-in-out, rendered and declared agree. Scroll behaviour: none. Library: plain CSS transition on the icon component; free alternative: same, no library needed. Reduced motion: instant state swap. Source: rendered capture, thirty-two events at 100ms; stylesheet declares transition all 100ms ease-in-out on the toggle icon and its pseudo-element.
4. Rich-text card hover. Trigger: pointer hover on news rows and job listing buttons. Element/property: border colour, border width, border radius, and text colour on the card. From-to: hairline #dddddd border and #222222 text, to #000000 border at 2px with 8px radius and #000000 text. Duration 250ms, delay 0ms. Easing: ease-in-out, rendered and declared agree. Scroll behaviour: none. Library: CSS transition all 250ms ease-in-out; free alternative: same. Reduced motion: instant. Source: rendered capture, fifty-two property transitions at 250ms; stylesheet agrees.
5. All-work button hover. Trigger: hover on the pill call-to-action. Element/property: background-color, color, transform. From-to: white pill with black text, to black pill with white text and scale 1.03. Duration 250ms, delay 0ms. Easing: ease-in-out. Scroll behaviour: none. Library: CSS; free alternative: same. Reduced motion: colour swap only, no scale. Source: stylesheet measured.
6. Underline link grow. Trigger: hover or focus on navigation and inline links. Element/property: underline pseudo-element, transform scaleX with transform-origin left. From-to: scaleX 0 to scaleX 1. Duration 200ms, delay 0ms. Easing: ease-out. Scroll behaviour: none. Library: CSS; free alternative: same. Reduced motion: underline appears instantly. Source: stylesheet measured; rendered capture also shows two 200ms ease-out background and colour transitions on link-like elements, consistent with this row.
7. Hamburger morph. Trigger: menu button toggle. Element/property: two line spans and their pseudo-elements, transform, top, bottom, opacity. From-to: parallel lines to a crossed close icon. Duration 75ms for the line slide with a 120ms delay, 150ms for the cross rotation. Easing: cubic-bezier(0.55, 0.055, 0.675, 0.19) closing, cubic-bezier(0.215, 0.61, 0.355, 1) opening, with a 120ms delay on the opening rotation. Scroll behaviour: none. Library: CSS only; free alternative: same. Reduced motion: instant icon swap. Source: stylesheet measured.
8. Floating form label. Trigger: input focus or filled value. Element/property: label top and font-size, plus a shrink keyframe on the label. From-to: label resting inside the field at 16px, to floated above at 13px. Duration 200ms, delay 0ms. Easing: ease. Scroll behaviour: none. Library: CSS; free alternative: same. Reduced motion: label jumps to floated position. Source: stylesheet measured.
9. Checkbox chip toggle. Trigger: checking a filter or consent chip in forms. Element/property: chip background, border, and text colour. From-to: white chip with grey border, to black chip with white text. Duration 250ms, delay 0ms. Easing: ease-in-out. Scroll behaviour: none. Library: CSS; free alternative: same. Reduced motion: instant. Source: stylesheet measured.
10. Split-headline scroll reveal (section statements). Trigger: statement enters viewport. Element/property: split words or characters, transform translateY and opacity. From-to: translateY 100 percent to 0, opacity 0 to 1. Duration 500ms to 700ms (script literals cluster at 500ms, with 700ms and 800ms for larger statements), stagger 20ms to 50ms per word, 100ms to 200ms per line. Easing: expo.out most frequent, then power4.out and power2.out; sine.in and sine.out for paired in-out moves. Scroll behaviour: scroll-triggered, plays once, start when the statement top reaches eighty-five percent of viewport height. Library: a GSAP-style tween engine with split-text and scroll-trigger plugins; free alternative: IntersectionObserver plus Web Animations API with cubic-bezier(0.16, 1, 0.3, 1) approximating expo.out. Reduced motion: no split, text visible immediately. Source: script literals.
11. Card media hover zoom. Trigger: card hover. Element/property: media placeholder inner layer, transform scale. From-to: scale 1 to scale 1.05. Duration 500ms, delay 0ms. Easing: power2.out in script, cubic-bezier(0.25, 0.46, 0.45, 0.94) as the CSS equivalent. Scroll behaviour: none. Library: tween engine or CSS transition; free alternative: CSS only. Reduced motion: no zoom. Source: script literals, duration cluster at 500ms.
12. Arrow chip slide-in. Trigger: card hover. Element/property: circular arrow chip, transform translate and opacity. From-to: translate 8px, 8px and opacity 0, to translate 0, 0 and opacity 1. Duration 300ms, delay 0ms. Easing: power4.out. Scroll behaviour: none. Library: tween engine; free alternative: CSS transition with cubic-bezier(0.22, 1, 0.36, 1). Reduced motion: chip always visible. Source: script literals.
13. Generic utility transition. Trigger: any state change on elements carrying the utility class. Element/property: colour, background, border, opacity, shadow, transform, filter. Duration 150ms, delay 0ms. Easing: cubic-bezier(0.4, 0, 0.2, 1). Scroll behaviour: none. Library: utility CSS; free alternative: hand-written class. Reduced motion: duration collapses to 1ms under the global reduced-motion rule. Source: stylesheet measured.
14. Global reduced-motion guard. Trigger: user prefers reduced motion. Element/property: all elements. Effect: transition duration and delay forced to 0ms, animation duration forced to 1ms, animation delay forced to negative 1ms, iteration count forced to one. This guard is part of the design and must be shipped. Source: stylesheet measured.

Excluded from the table: the two-second pulsing placeholder shimmer behind loading media (sixty-four rendered events) is a loading artefact; replace it with a static #444444 placeholder block and do not replicate the pulse. Consent-banner transitions in the stylesheet are likewise excluded and must not be rebuilt as page features.

## Responsive

Breakpoints measured from the stylesheet: 640px, 768px to 769px (the main layout switch, used most often), 1024px to 1025px (wide layout), then 1280px, 1440px, and 1680px for maximum-width steps. Below 768px: single-column card wall, two-column logo wall, navigation behind the hamburger, hero statement about 60px at 390px wide with no horizontal overflow, contact grid stacks to one column, FAQ question text 18px. Between 768px and 1024px: two-column cards, three-column logo wall, side padding 40px. At 1025px and up: side padding 64px, four-column logo wall, news section in two columns, content maximum width about 1680px centred. Media placeholders keep their aspect ratios at every width using aspect-ratio boxes, so the page never reflows while placeholders render. Touch targets are at least 44px tall.

## What does not exist

There is no pricing page, no checkout, no account system, no search, no blog index, no individual case-study detail pages in this build (cards are links that point to the top of the page), no real video or photography, no map, no newsletter form beyond the contact routes, and no consent banner recreation. Do not invent any of these. There is no dark mode. There is no carousel; the case-study wall is a static scrolling grid.

## Build

Build as a single static page with semantic landmarks: header, main, sections with labelled headings, footer. Use CSS custom properties for the palette and type scale. Split hero and section statements into word spans on the server or in markup, each word inside an overflow-hidden mask, so the reveal works without layout shift. Use IntersectionObserver for scroll reveals with the stagger delays from the motion table, and the Web Animations API or a small tween helper for the expo.out headline moves; a GSAP-style library is acceptable but not required. The accordion uses button elements with aria-expanded, one open at a time, height animated via grid-template-rows or measured max-height. Placeholder media are divs with role img and an aria-label describing the fictional scene, plus a visible caption. Keep total JavaScript small and dependency-light; everything must degrade to readable static content.

## Verify

Check each item before calling the build done. Hero words rise in 200ms line steps over 600ms and end fully visible. Cards cascade in 10ms stagger steps at 150ms each when scrolled into view, including one right-to-left group. FAQ icon morphs in 100ms, only one answer open at a time, keyboard operable. News row borders thicken and darken over 250ms on hover. Hamburger crosses with the 75ms and 150ms two-stage timing. Underline links grow in 200ms ease-out. At 390px wide there is no horizontal scroll and the hero reads at about 60px. With reduced motion enabled, all content is visible immediately with no translation. No real brand, person, place, or publication names appear anywhere; no currency symbols or amounts; every media block is a labelled placeholder; contact addresses use the example domain mid-sentence.
