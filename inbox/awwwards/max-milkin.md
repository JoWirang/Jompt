---
title: Rian Vale — Creative Frontend Portfolio
sourceUrl: https://www.maxmilkin.com
siteType: Portfolio
author: tole
tags: portfolio, creative developer, webgl, motion, dark
---

# Rian Vale — Creative Frontend Portfolio

## Role

You are a senior creative frontend developer and motion designer building a single-page personal portfolio for a fictional developer named Rian Vale. You care about typography at architectural scale, restrained colour, precise easing, and the feeling that every element arrives with intention rather than simply appearing. You build the page as one continuous scrolling composition: a short loading ritual, an oversized hero statement, an about manifesto, a selected-works slider, an expertise index, an awards ledger, a personal-numbers interlude, and a contact form with a budget selector, all closing with a large footer signature. Everything is fictional: the person, the projects, the awards, the clients, the numbers, and the copy are invented for this replica and must not be replaced with any real person's details.

## Goal

Produce a dark, sage-tinted, award-calibre portfolio homepage that sells one idea: this developer turns plain websites into animated, immersive experiences. The visitor should understand the offer within the first viewport from three stacked words alone, then be carried downward through proof — selected cases, areas of expertise, recognition, and personality — until the contact section feels like the natural next step. The page must feel expensive through restraint: a near-black green-tinted ground, pale sage text, enormous condensed display type, generous negative space, thin rules, small uppercase labels, and motion that is slow, soft, and consistent. No stock-photo clichés, no generic SaaS cards, no bright accent colour competing with the type.

## Rules

- Fictionalise everything: name, projects, awards, statistics, testimonials, and contact details are invented. Email addresses use a `.example` domain only, for example `hello@rianvale.example`.
- Media is represented by clearly labelled placeholder boxes describing the intended image or canvas, for example `[Placeholder: portrait photograph, three-quarter light, dark background]`. Never hotlink or invent a real image URL.
- Do not include a cookie banner, consent dialog, newsletter popup, chat widget, or any consent-style overlay of any kind.
- Keep the palette to the measured values in §1. Do not introduce a saturated brand colour; the single permitted bright note is a tiny availability pulse dot described in words, kept small enough never to become a theme colour.
- Motion timings come only from the §8A Motion Table. Anything marked "not recorded" must be implemented with a tasteful default chosen by the builder and must not be presented as measured fact.
- Character-level headline animation is mandatory: hero words roll letter by letter, with each letter duplicated in a clipped top/bottom pair so the roll reads as a mechanical flip rather than a fade.
- The layout is one long page (roughly ten desktop viewports tall). Anchor navigation scrolls to sections; there are no separate marketing pages in scope except a simple about destination implied by the menu, which may reuse the about section.
- Preserve the quiet confidence of the copy: short declarative sentences, no exclamation marks, no hype adjectives stacked together.

# Replica Specification

## §1 Palette and type

Measured palette, homepage only, from the page's own stylesheet. Use exactly these values and no others as hex:

- Ground, near-black with a green cast: `#10120f` — the dominant background for hero, works, and footer.
- Deepest shadow tone for layered panels and the loader: `#0b0c0a`.
- Primary text and display type, pale sage: `#c2cabb`.
- Secondary text, rules, and muted labels, desaturated olive-grey: `#3b4039`.
- Tertiary muted tone for captions and inactive index numbers: `#636b60`.
- Off-white for the contact section ground and inverted blocks: `#f5f5f5`.
- Pure white reserved for small highlights, form fields on light ground, and the brightest text on dark: `#fff`.

The overall impression is a dark green-black room lit by pale sage type. Sections alternate sparingly: most of the page stays on the dark ground, the contact area inverts to the off-white so the form feels like a sheet of paper placed on the desk, and the footer returns to dark for the closing signature. Borders are hairlines in the olive-grey, never heavy boxes. Shadows are almost absent; depth comes from layering tones, scale contrast, and motion, not drop shadows.

Typography uses two voices. The display voice is a tall, condensed, uppercase sans-serif with tight letterforms and minimal stroke contrast — the kind of face that lets three words fill a viewport width. It is used for the hero statement, section titles, case titles, award names, and the footer signature, always uppercase, always tightly leaded so stacked lines nearly touch. The text voice is a clean geometric-humanist sans-serif in light, regular, semibold, and black weights: light for manifesto paragraphs at large size, regular for body copy, semibold for labels and buttons, black only for small emphatic numerals. Small labels everywhere are uppercase, letter-spaced, and set at roughly eleven to thirteen pixels. Body copy sits around sixteen to eighteen pixels with relaxed line height. Manifesto text is much larger — fluid, roughly thirty to fifty-six pixels depending on viewport — because the about statement is treated as a headline, not a paragraph.

## Loader

On first load a full-screen loader in the deepest tone covers the page. A large counter counts upward in the display face while a rotating sequence of short, playful status phrases cycles beneath it — invented phrases in the spirit of "processing creativity", "assembling chaos", "painting with code", "calibrating mood", "please hold". The counter digits fade between values; the measured fade for the counter is 300 ms with a plain ease. When loading completes the loader lifts away to reveal the hero already composed, and the hero letters begin their roll. The total loader duration and the phrase-cycle interval are not recorded; keep the whole ritual under roughly two seconds so it reads as a signature, not a delay. The loader must never block content if scripts fail: the underlying page content should still be present in the document.

## Header and navigation

A fixed header spans the top: a compact wordmark at the left that animates its letters on hover with the same rolling-character treatment as the hero, and a horizontal menu at the right with items such as Works, Expertise, Awards, About, and Contact. Menu items are small uppercase labels; hovering rolls the label's characters and shifts colour toward the pale sage over 600 ms with the house easing curve. A small availability indicator — a pulsing dot with a short label such as "Available for projects" — may sit in the header or hero corner; its pulse loops at 1000 ms. On mobile the menu collapses into a full-screen overlay list with very large display-type items stacked vertically, centred, each row separated by generous space; the overlay items were observed as large stacked rows in the small viewport. The header background stays transparent over the hero and gains no heavy bar; legibility comes from the dark ground. Exact header height and blur behaviour are not recorded.

## Hero

The hero fills the first viewport. Three stacked display lines read "CREATIVE", "FRONTEND", and "DEVELOPER", each line spanning most of the viewport width at fluid size, pale sage on the dark ground. Every letter is a clipped pair — a top copy and a bottom copy inside an overflow-hidden mask — and on entry each letter rolls vertically into place; the measured roll is 1200 ms with the house cubic-bezier easing, staggered across letters (the stagger interval itself is not recorded). Behind or between the lines sits a WebGL/canvas layer: an abstract, slowly morphing form or particle field in muted sage and olive tones, labelled in the build as `[Placeholder: WebGL canvas, abstract morphing form, sage on near-black]`. The canvas reacts subtly to pointer movement; the exact shader behaviour is not recorded, so implement a tasteful, slow, low-contrast effect and keep text contrast dominant. Supporting elements: a short one-line positioning sentence under the headline, a scroll hint at the bottom edge, and small corner labels (location, availability, year) in uppercase micro-type. The hero must remain composed and readable with the canvas disabled.

## About manifesto

The first content section is an "About me" manifesto. A small uppercase section label sits above a large light-weight statement in the text voice, set across the width with key phrases emphasised in semibold or sage. Invented copy in the right register: "My focus is on building sleek, animated, and immersive experiences that transform simple websites into something extraordinary." A second movement follows: "For me, a website is not just pages and links — it is movement, timing, and emotion." And a third, quieter principle: "I strive to keep only what matters and remove the rest. What stays is stronger, clearer, and more honest." Words or lines reveal on scroll with masked line rises; the precise scroll-trigger timing is not recorded, but any reveal must use the house easing and a duration from the motion table. A portrait placeholder box sits offset beside or below the text: `[Placeholder: portrait photograph, dark studio background, sage rim light]`. The composition is asymmetric — text block wide, image narrower and pushed to one side, with a thin rule and index number marking the section.

## Selected works

A "Selected works" section presents case studies as a large slider. Each slide is dominated by a wide media placeholder — `[Placeholder: project key visual, 16:9, dark UI on sage backdrop]` — with the project title in display type overlapping or directly beneath, a category line (for example "E-commerce, beauty", "Automotive company", "Architectural agency", "Creative designer portfolio"), the year, and a one-sentence outcome summary such as "An elegant, conversion-focused storefront balancing premium aesthetics with usability." Invent four to six fictional projects with invented names, for example a beauty storefront, an automotive launch site, an architecture studio portfolio, a fashion lookbook, and a fintech landing page. Slides advance with drag/swipe and with prev/next controls; a progress indicator or fraction counter (for example "02 / 05") tracks position. Slide media scales slightly on hover over 800 ms. The slider's exact autoplay behaviour and transition duration are not recorded; do not autoplay aggressively — manual advance with a smooth house-eased transition is the faithful reading. Case titles roll their characters on hover like the menu labels.

## Expertise

An expertise section lists capabilities as an indexed ledger rather than cards. Rows separated by hairline rules, each row carrying a two-digit index, a large title, and a short description. Invented rows in register: "Creative development", "Motion and interaction", "WebGL and 3D", "Design engineering", "Performance and polish". A decorative oversized numeral or rotating circular text badge may anchor the section — a ring of small uppercase text slowly rotating around a centre mark, labelled `[Placeholder: circular rotating text badge]`. Numbers count up when the section enters view; the count-up duration is not recorded. Hovering a row shifts its title horizontally and brightens it over 800 ms with the house easing, while sibling rows dim toward the olive-grey. On mobile the rows stack with description beneath title and the decorative badge shrinks or moves above the list.

## Awards and recognition

An awards section states plainly that the work "has received international recognition" and then lists honours as a typographic table: award body, category, project, year. Invented entries in the observed register include categories such as "Site of the Day", "Developer Award", "Honorable Mention", "Portfolio Honors", and "Best Innovative" style citations, attached to the fictional projects above with plausible recent years. The design stays ledger-like: hairlines, uppercase micro-labels for column heads, display type for the honour name, muted tone for year. No trophy icons, no gold. Rows brighten on hover with the 600 ms colour transition. A summary strip of counts (for example total honours, countries, years active) may close the section; all numbers are invented and presented as fictional.

## Personal numbers and life interlude

A lighter interlude mixes personality with proof: large numerals with small captions — years of practice, projects shipped, awards collected, cups of coffee, or similar invented figures — arranged in an asymmetric grid with one or two candid photo placeholders: `[Placeholder: candid workspace photograph]`, `[Placeholder: younger portrait, archive photo]`. A handwritten-style signature placeholder closes the interlude: `[Placeholder: signature graphic]`. Copy here is warmer and shorter: a line about starting young, a line about still caring about the last fifty milliseconds of an easing curve. Numerals use the black weight of the text voice or the display face at large size, sage on dark, with captions in muted uppercase. Count-up animation on entry is expected; its duration is not recorded.

## Contact

The contact section inverts to the off-white ground with near-black text, signalling the shift from showcase to conversation. A huge display headline such as "LET'S TALK" or "START A PROJECT" tops the section. The form asks for name, email, a short project description, and a budget range chosen from pill-shaped toggle buttons (invented ranges, for example "Under 5k", "5k – 10k", "10k – 25k", "25k+"); the selected pill fills dark with light text, transitioning over 500 ms. Fields are underline-style inputs with uppercase micro-labels, generous vertical rhythm, and a large submit button that rolls its label characters on hover. A direct email link `hello@rianvale.example` and social links to `.example` destinations sit beside the form for visitors who prefer not to use it. On submit, show an in-page confirmation state — a "message sent" panel replacing the form — rather than navigating away; validation messages are short and polite. No captcha, no consent checkbox theatre, no cookie anything.

## Footer

The footer returns to the dark ground. The name "RIAN VALE" is set in display type at the largest size on the page, spanning the full width, possibly cropped slightly by the viewport bottom edge for poster effect. Above it, columns of small links: menu anchors, socials, email, location, and a "back to top" control. A bottom hairline row carries the copyright line with an invented year, a "made with motion" style credit line, and local time if desired (the clock behaviour is not recorded). Footer links use the 600 ms colour hover; the giant name's letters may roll on hover at 1200 ms, echoing the hero and closing the loop.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Durations below are measured; anything else is explicitly "not recorded" and must not be quoted as fact.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Hero headline letters, on entry | Vertical character roll inside clipped top/bottom mask pairs | 1200 ms | cubic-bezier(0.11, 0.82, 0.39, 0.92) | Rendered capture, mobile viewport, 50 letter transitions |
| Opacity fades across sections, on entry/scroll | Fade from transparent | 300 ms | ease | Rendered capture, mobile viewport, 95 transitions |
| Loader counter digits, while loading | Opacity fade between values | 300 ms | ease | Rendered capture, both viewports (loader artifact, excluded from genuine count) |
| Availability pulse dot, continuous | Soft pulsing loop | 1000 ms, infinite | linear overall, ease per keyframe | Rendered capture, both viewports |
| Menu and link labels, hover | Character roll / transform | 800 ms | cubic-bezier(0.11, 0.82, 0.39, 0.92) | Measured stylesheet transition, most frequent value |
| Link and row colour, hover | Colour shift toward pale sage | 600 ms | cubic-bezier(0.11, 0.82, 0.39, 0.92) | Measured stylesheet transition |
| Clip-path reveals, on entry | Masked reveal of media or text blocks | 600 ms | cubic-bezier(0.11, 0.82, 0.39, 0.92) | Measured stylesheet transition |
| Buttons and budget pills, hover/select | All-property transition | 500 ms | cubic-bezier(0.11, 0.82, 0.39, 0.92) | Measured stylesheet transition |
| Small interactive elements, hover | Transform or colour | 300 ms | ease in some rules, house curve in others | Measured stylesheet transition |
| Micro-interactions, hover | Short transitions | 200 ms | not recorded | Measured stylesheet duration only |
| Slow ambient opacity, on load | Long fade | 3000 ms | cubic-bezier(0.11, 0.82, 0.39, 0.92) | Measured stylesheet transition, single rule |
| Slider preloader spinner, while slide media loads | Rotation loop | 1000 ms, infinite | linear | Measured stylesheet keyframes (loading artifact) |
| Scroll-triggered section reveals | Masked line rises, parallax offsets | not recorded | house curve assumed by builder | Script-driven; no rendered duration captured on desktop |
| WebGL hero canvas | Morphing form, pointer response | not recorded | not recorded | Canvas present; shader timing not measured |
| Works slider advance | Slide transition | not recorded | not recorded | Slider present; advance not triggered in capture |
| Number count-ups | Numeral counting on entry | not recorded | not recorded | Observed pattern only |
| Circular badge rotation | Continuous slow rotation | not recorded | not recorded | Decorative element only |

The house easing cubic-bezier(0.11, 0.82, 0.39, 0.92) is the signature: fast departure, long soft landing. Use it for every transform, colour, and clip transition unless the table says otherwise. Script-driven scroll animations exist (a scroll-trigger library is in play) with literal durations in the script bundle around 450–1500 ms, but because those literals could not be tied to specific rendered elements, they are not assigned to any row above.

## Responsive

Desktop reference viewport is 1440 × 900, where the page runs roughly ten viewports tall and the hero words span most of the width. Mobile reference is 390 × 844: the hero type scales fluidly down while keeping the three-line stack, the menu becomes a full-screen overlay with large stacked items, the works slider becomes a single-column swipeable sequence with titles beneath media, expertise rows stack title over description, the awards table drops its least important column or wraps into two lines per entry, personal-number grids collapse to two columns then one, and the contact form goes full width with budget pills wrapping onto two rows. Display type must never overflow horizontally; use fluid sizing with viewport-relative units and clamp bounds. Touch targets for menu, pills, and slider controls stay at least 44 px tall. Honest limits: only the two reference viewports were observed; intermediate tablet widths, landscape phones, and very wide monitors were not verified, so the builder should interpolate sensibly with fluid type and a single-column break somewhere below roughly 768 px, and must not claim those sizes were measured. The WebGL canvas should reduce its pixel ratio and complexity on small screens to protect frame rate, and all character-roll animations must respect reduced-motion preferences by settling instantly to the final state.

## What does not exist

There is no cookie or consent banner, no popup, no newsletter modal, no chat widget, no pricing table, no blog, no client logo wall, no testimonial carousel, no FAQ accordion, no search, no account or login, no e-commerce cart, and no bright call-to-action button colour. There are no real photographs, real project names, real award bodies tied to a real person, or real contact details anywhere in this replica — every such element is fictional or a labelled placeholder. There is no light-mode toggle; the single inverted contact section is a compositional device, not a theme. Anything not described in this specification should be assumed absent rather than invented in a generic template style.

## Build

Build as a single-page application or a static page with a small component structure: Loader, Header, Hero (with canvas layer), About, Works slider, Expertise, Awards, Numbers, Contact form, Footer. Use CSS custom properties for the seven palette values and the house easing. Implement the character roll as a reusable component that splits a label into letters, each letter a clipped span containing top and bottom copies, translating the inner strip on entry or hover with the table's durations. Drive scroll reveals with an intersection observer or a scroll-trigger library, applying masked line rises and fades; keep every duration sourced from §8A. The works slider needs drag/swipe, keyboard arrows, prev/next controls, and a fraction counter. The contact form validates name, email shape, and a chosen budget pill, then swaps to a confirmation panel without navigation. All media are labelled placeholder boxes with fixed aspect ratios so layout never shifts. Fonts: choose a tall condensed uppercase display face and a geometric-humanist sans with light/regular/semibold/black weights from any open library; do not embed proprietary font files. Ensure the page is fully readable with JavaScript disabled except for the loader and canvas, which must degrade silently.

## Verify

Check the finished page against this list: hero shows three stacked display lines with letter-by-letter roll at 1200 ms on the house curve; palette contains only the seven measured hex values; no cookie banner or popup exists anywhere; menu labels roll on hover at 800 ms and shift colour at 600 ms; the availability dot pulses at 1000 ms; works slider advances by drag, buttons, and keyboard with an updating counter; expertise rows dim siblings on hover; awards read as a hairline ledger with invented entries; contact section inverts to off-white, budget pills toggle with a 500 ms transition, and submission shows an in-page confirmation; footer name spans the full width; at 390 × 844 nothing overflows horizontally and the menu overlay items are large and stacked; at 1440 × 900 the composition matches the described proportions; reduced-motion settles all animation instantly; every email and link uses a `.example` destination; and no real person's name, projects, or contact details appear anywhere.
