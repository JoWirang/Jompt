---
title: Orbitmere — Sovereign Links From Low Orbit
sourceUrl: https://www.exosat.com/
siteType: Tech & SaaS
author: tole
tags: satellite, space-tech, dark, landing-page, scroll-animation
---

# Orbitmere — Sovereign Links From Low Orbit

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional low-Earth-orbit satellite operator. You care about restraint: a near-black canvas, one electric blue, oversized quiet typography, bracketed mono labels, and motion that feels like orbital mechanics — slow, precise, inevitable — rather than decoration. Every animation you ship must be traceable to a measured value in this specification; where a value is marked not recorded, you either leave the motion static or choose a neutral default and say so in code comments, never presenting an invented number as measured.

## Goal

Build one long, dark, scroll-driven homepage for "Orbitmere", a fictional company that sells sovereign satellite connectivity to national operators, carriers, and industrial customers. The page must, in order: open with a brief orbital-rings loader, reveal a full-viewport hero with a draggable satellite visual and the headline "Coverage Without Borders", state a mission about returning control of orbital infrastructure to the people who depend on it, present three numbered advantages, three service lines (direct-to-cell, sensors, broadband), a three-part vision, a first-generation constellation spec sheet, a focus statement, an industry network list, and a closing call to action with an email capture and footer. The fictional launch year is 2028. All brand names, figures, copy, and contact details in this prompt are invented; use them as written and do not substitute real companies, real spectrum filings, or real performance claims.

## Rules

- One page only. No routing, no additional templates, no blog, no pricing page, no dashboard.
- Dark theme throughout. There is no light mode and no theme toggle.
- Colours come only from the measured palette in §1. Do not introduce additional hues, gradients with new colours, or tinted shadows.
- Typography is described by character, not by proprietary name: a clean humanist grotesque sans for display and body, and a technical monospace for labels, coordinates, and bracketed eyebrows. Use system or openly licensed equivalents with the same character.
- All media are labelled placeholder boxes: dark panels with a thin outline, a centred mono caption naming what belongs there (for example "[ VIDEO — EARTH LIMB AT DAWN ]"), and the correct aspect ratio. No stock photography, no external image URLs, no generated imagery.
- No cookie banner, consent dialog, age gate, newsletter pop-up, chat widget, or exit-intent overlay of any kind.
- Email and links use `.example` addresses only, for example `hello@orbitmere.example` and `https://orbitmere.example/privacy`. Never use a real domain.
- Motion timings come only from §8A. Anything marked not recorded stays unanimated or uses an explicitly commented neutral default.
- The page must remain fully readable with JavaScript disabled: content visible, loader absent, hero headline present.
- Respect `prefers-reduced-motion`: disable the loader sequence, smooth scrolling, scramble effect, and scroll reveals, showing final states immediately.
- Interactive elements are real buttons and links with visible focus states; the drag interaction in the hero is an enhancement, never the only way to reach content.

# Replica Specification

## §1 Palette and type

Measured palette, five values, used exactly as written:

- `#000` — page background, loader background, deepest panels. The canvas is true black, not charcoal.
- `#fff` — primary text, headings, button hover fill, hairline borders at full strength.
- `#fdfdfd` — softened off-white for large fading display text and secondary headline treatments; nearly white, used where pure white would glare.
- `#001ad0` — the single accent: a saturated electric blue reserved for the orbital rings, active states, link underlines, focus rings, and small data highlights. It appears sparingly; a screen is mostly black and white with one blue moment.
- `#333` — muted grey for panel fills, disabled states, dividers on black, and placeholder-box backgrounds.

Derived tints are made only by mixing the palette colours with transparency: white at 80%, 60%, and 40% for secondary, tertiary, and faint text; white at 20% and 10% for translucent button fills and card borders; black at 50% for overlays on video placeholders. Do not add a sixth hue for success or error states — form feedback uses white text, the blue accent, and wording.

Type system, described by character:

- Display and body: a humanist grotesque sans, regular 400 for body, medium 500 for emphasis, bold 700 rarely, light 300 for very large quiet statements. Letterforms are open, terminals horizontal, numerals tabular where data is shown.
- Labels and data: a technical monospace, uppercase, small, with generous letter-spacing. Eyebrows are wrapped in square brackets with line breaks, for example a bracket on its own line, the label, then a closing bracket — a recurring motif in every section.
- Fluid scale, measured as clamp ranges between a small viewport (about 380px) and a large one (about 1440px): display text roughly 4rem growing to 7rem; H1 roughly 3.25rem to 6.25rem; H2 roughly 2.35rem to 3rem; H3 roughly 2.25rem to 3rem; a large statement size roughly 3.75rem to 7.5rem for the mission and network headlines; body text 1.25rem steady; small text 0.875rem to 1rem; an intermediate 1.5rem to 2.5rem size for card titles and spec values.
- Line-height is tight on display sizes (around 1.0–1.1) and relaxed on body copy (around 1.4–1.5). Headlines use balanced wrapping; body copy uses pretty wrapping to avoid orphans.
- Layout grid: 12 columns, fluid side margins roughly 1.25rem on small screens growing to 3.75rem on large, gutters roughly 1rem to 2rem. Content max width is generous, effectively full-bleed with margins.
- Radii, measured: main radius 1rem on cards and panels; small radius 0.5rem on navigation and buttons; fully round (pill) for tags and circular icon buttons. Many section edges are square (radius 0); the contrast between square sections and rounded cards is intentional.

## §2 Loader and navigation

Loader: on first load, a full-screen black overlay shows the wordmark fading in at centre, then a set of thin concentric orbital rings appearing from the centre outward, each ring offset by a small stagger, with small satellite dots travelling along the rings. The sequence resolves and the overlay lifts to reveal the hero, at which point the hero video placeholder fades in and begins "playing" (in the build, its caption state changes). The loader must never trap the user: it completes on its own, is skipped entirely under reduced motion or no-JavaScript, and its total duration beyond the measured steps in §8A is not recorded, so keep the whole sequence under roughly three seconds. Do not add a progress percentage, a skip button, or a brand slogan to the loader; none is specified.

Navigation: a fixed top bar, transparent over the hero, with the Orbitmere wordmark at left (text plus a small ring-and-dot mark drawn in SVG), a single "Talk to us" pill button at right, and nothing else — no menu links, no hamburger, no search. The pill uses a white-at-20% translucent fill with white-at-80% text; on hover it fills white and the text darkens. A second, larger contact affordance sits at the right edge mid-viewport on desktop: a vertical or circular "Contact us" link. On mobile the bar compresses, the wordmark shrinks, and the pill remains. The navigation background is the page black when scrolled content passes beneath it; exact scroll threshold behaviour is not recorded.

## §3 Hero — draggable satellite

The hero fills the viewport. Behind everything sits a full-bleed video placeholder labelled "[ VIDEO — EARTH FROM LOW ORBIT, SLOW DRIFT ]", muted, looping, with a black-at-50% overlay so text stays legible; separate desktop and mobile crops are specified, the mobile crop portrait. In the foreground, a satellite illustration placeholder — a labelled box reading "[ SATELLITE — DRAGGABLE ]" with a simple line-drawn satellite glyph — floats near the centre and follows the pointer with a soft lag when dragged or moved over the hero, easing toward the cursor rather than snapping. A small mono coordinate readout such as "0.412, 0.287" sits near the satellite, and a "Drag up / down" hint with a thin line appears while the pointer is over the draggable zone, disappearing when it leaves.

Headline, lower-left, in the H1 size: "Coverage Without Borders". Beneath it, one supporting sentence at body size, white at 80%: "Orbitmere is building low-orbit satellites that let sovereign operators offer direct-to-cell and broadband service under their own flag. First launch 2028." A mono eyebrow above or beside the headline reads "[ ORBITMERE ]" in the bracket motif, and a small "Launching 2028" tag sits near the headline block. No primary CTA button competes with the headline; the only actions are the navigation pill and scrolling. Scrolling is smoothed with a gentle inertial lerp (measured value in §8A); the hero content does not parallax at a recorded rate, so any parallax is not recorded and should be omitted.

## §4 Mission statement

A black section with generous vertical padding. Eyebrow: "[ Our Mission ]" in the bracket motif, mono, white at 60%. Headline at the large statement size, `#fdfdfd`: "Bring control of orbital infrastructure to the people who depend on it most." Below, two short paragraphs in two columns on desktop, one column on mobile, body size, white at 80%: first, "Satellites route oceans of data and connect billions of people." Second, "Yet that infrastructure is controlled by a handful of players, leaving everyone else dependent in a multipolar world. Orbitmere exists to change that." A wide image placeholder follows, labelled "[ IMAGE — GROUND STATION DISHES AT DUSK ]", 16:9, radius 1rem, with a caption row beneath in mono small text: "Launching 2028" at left, coordinates at right. The headline lines reveal on scroll with the split-line rise in §8A; paragraph reveal timing beyond the shared fade pattern is not recorded separately.

## §5 Why us — three numbered advantages

Eyebrow "[ Why Us? ]", then a statement line: "Operator sovereignty is our priority. No matter what." Below, three numbered rows or cards, each with a bracketed mono number, a title at the intermediate size, and one sentence:

- "[ 01 ]" — "No new ground hardware" — "Works with the infrastructure, standard modulations, and spectrum you already operate."
- "[ 02 ]" — "Direct-to-device capability" — "Backhaul delivered straight to standard handsets, without custom gateways in between."
- "[ 03 ]" — "Expand coverage fast" — "We integrate with existing devices and networks, adding reach without the cost of a ground rollout."

On desktop the three sit side by side or as stacked full-width rows separated by hairlines at white 10%; the exact arrangement at intermediate widths is not recorded. Hovering a card on a fine-pointer device expands a hidden description area: height animates open while a blur clears, and collapses with blur returning on mouse-leave, using the measured timings in §8A. On touch devices the description is simply visible. Numbers and titles use white; body text white at 80%; the active card border picks up the blue accent.

## §6 Who we serve — three service lines

Eyebrow "[ Who We Serve ]". Three service panels presented as tabs or an expanding card stack; selecting one brings it forward while the others push back and fade, with the incoming panel's words fading in word by word (measured in §8A). The three services:

- "Direct to Cell" — "Connecting ordinary phones with satellite-capable chipsets for text, voice, and data."
- "Internet of Things" — "Connecting sensors directly from orbit, with megabit-class links for remote assets." The label is set in uppercase mono as a kicker above the title treatment.
- "Broadband" — "Connecting fixed gateways for high-band operation and gigabit-class data links."

Each panel carries an image placeholder labelled for its service, for example "[ IMAGE — HANDSET UNDER OPEN SKY ]", "[ IMAGE — SENSOR FIELD, REMOTE TERRAIN ]", "[ IMAGE — GATEWAY ANTENNA ARRAY ]", radius 1rem. Tab labels are mono uppercase; the active tab is white with a blue underline or dot, inactive tabs white at 40%. Keyboard users can arrow between tabs; the panel change animation is disabled under reduced motion. Whether the panels auto-advance on a timer is not recorded — do not auto-advance.

## §7 Vision — three commitments

Eyebrow "[ Our Vision ]". Three stacked editorial blocks, alternating text and image placeholder sides on desktop, stacked on mobile:

- "Export-control-free manufacturing" — "Orbitmere designs its satellites with no export-controlled content, so global manufacturing partners and local teams can build whole platforms at far lower cost."
- "Deploy networks from anywhere" — "Our satellites integrate for backhaul with locally owned gateways and ground infrastructure, giving sovereign operators peace of mind."
- "Pre-filed spectrum, turnkey delivery" — "By operating under existing spectrum filings, operators can lease capacity or purchase a whole turnkey constellation without filing for spectrum themselves."

Titles at H3 size, sentence case except where shown; body white at 80%. Image placeholders labelled "[ IMAGE — CLEAN ROOM, SATELLITE BUS ]", "[ IMAGE — OPERATIONS CENTRE, NIGHT SHIFT ]", "[ IMAGE — SPECTRUM MAP, ABSTRACT ]". A thin progress line or index ("01 / 03") may accompany the stack; its exact behaviour is not recorded, so keep it static if included. Section background stays black; separation comes from hairlines and spacing, not colour blocks.

## §8 First-generation constellation — spec sheet

Eyebrow "[ LEO Generation One ]" and a "Launching 2028" tag. This section reads like an instrument panel: a large image or video placeholder labelled "[ VIDEO — CONSTELLATION DEPLOYMENT SEQUENCE ]" with an overlay spec list in mono, each row a label and a value separated by a hairline:

- "Orbit altitude:" — "510–540 km"
- "Target latency:" — "~22 ms"
- "Satellite capacity:" — "8–12 Gbps"

Beneath, one sentence: "Supporting direct-to-cell messaging and sensor-network use cases for sovereign operators." Then a closing line at H2 size: "Delivering connectivity across emerging markets." Spec values are set large (intermediate size) in white, labels mono uppercase white at 60%. Rows reveal with the width-and-fade pattern in §8A. All figures are fictional placeholders for layout; do not present them as engineering claims anywhere else on the page.

## §9 Focus and network — industries

Eyebrow "[ Our Focus ]" with a paragraph: "We have signed letters of intent with operators and manufacturers across several nations in Asia and the Middle East to provide sovereign satellite connectivity and space infrastructure. Details to be announced." Then eyebrow "[ The Orbitmere Network ]" and the second large statement: "We believe space is a public utility for humankind." Supporting paragraph: "We work with enterprise customers who need connectivity from a dedicated constellation, across industries such as maritime, aviation, logistics, and agriculture." Below, six industry cards or list rows, each a name with an image placeholder: "Agriculture", "Logistics", "Forestry", "Outdoors", "Aviation", "Mining". Cards use radius 1rem, `#333` placeholder fills, white titles, and on hover the image area scales or the border brightens — the exact hover transform is not recorded beyond the shared transition timings in §8A, so keep it to a border/opacity change. Cards fade up in a staggered group on scroll using the measured group pattern.

## §10 Call to action, newsletter, footer

Closing section over a final video placeholder labelled "[ VIDEO — COASTLINE FROM ORBIT, DAWN ]" with a dark overlay. Headline at H2 or larger: "Facing connectivity gaps in your operations?" A prominent pill button "Contact us" linking to `mailto:hello@orbitmere.example`, white fill, black text, inverting on hover. Below, a "Backed by:" row of five placeholder logo boxes labelled "[ LOGO ]" in mono, white at 40%, no real investor names. Then an email capture block: label "Be the first to hear about all things Orbitmere", an email input with placeholder "Enter your email", and a "Continue" button. On submit, show inline success text "You have successfully subscribed" or an error line "Something went wrong while submitting the form." — validation is client-side only; nothing is sent anywhere. The button label uses the scramble-text hover effect in §8A.

Footer: wordmark, "Coming in 2028", social links labelled "X" and "LinkedIn" pointing to `https://orbitmere.example/x` and `https://orbitmere.example/linkedin`, a "Privacy policy" link to `https://orbitmere.example/privacy`, and the line "© 2028 Orbitmere Orbital Systems. All rights reserved." Footer text is small, white at 60%, separated from the section above by a hairline. No sitemap columns, no address block, no phone number.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. The rendered capture reached the loader-gated first viewport in both sizes; scrolling beyond it was not observed in capture, so most rows below rest on measured stylesheet and script values, and anything else is marked not recorded. Durations are milliseconds.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Content blocks and bottom-nav element, on reveal | Visibility transition | 200ms | ease | Rendered capture, desktop and mobile |
| 2 | Navigation icon, on reveal | Visibility transition | 600ms | ease | Rendered capture, desktop |
| 3 | Links and text colour changes | Colour transition | 400ms | not recorded | Measured stylesheet |
| 4 | Buttons and cards, general state change | All-property transition | 600ms | not recorded | Measured stylesheet |
| 5 | Transform hovers (icons, cards) | Transform transition | 400ms and 600ms variants | not recorded | Measured stylesheet |
| 6 | Background and border colour hovers | Colour transition | 400ms | not recorded | Measured stylesheet |
| 7 | Opacity fades (overlays, hints) | Opacity transition | 200ms, 400ms, 500ms, 600ms variants | ease where specified | Measured stylesheet |
| 8 | Loader wordmark | Fade in | 600ms | power2.out | Script literal |
| 9 | Loader orbital rings | Appear centre-outward, stagger per ring | 90ms stagger; ring duration not recorded | not recorded | Script literal |
| 10 | Hero video placeholder after loader | Fade in | 800ms | power2.out | Script literal |
| 11 | Hero satellite following pointer | Ease toward cursor position | 400ms | power3.out | Script literal |
| 12 | Service panel change, incoming panel | Slide to place and fade in, others pushed back 220px and faded | 500ms | power3.out | Script literal |
| 13 | Service panel words | Word-by-word fade in | 350ms, 50ms stagger | linear | Script literal |
| 14 | Advantage card hover | Description height opens, blur 10px to 0 | 500ms | power3.out | Script literal |
| 15 | Advantage card mouse-leave | Description height closes, blur 0 to 10px | 400ms | power2.out | Script literal |
| 16 | Tab panel switch, outgoing | Fade out | 300ms | power2.in | Script literal |
| 17 | Tab panel switch, incoming | Fade in | 400ms | power2.out | Script literal |
| 18 | Button/link label hover | Scramble-text resolve, reveal delay 150ms, speed factor 0.3 | 800ms | not recorded | Script literal |
| 19 | Headline lines on scroll | Rise 40px and fade in, split by lines | 600ms, 30ms stagger | power3.out | Script literal |
| 20 | Spec rows and rules on scroll | Width grows from 0, fade in | 800ms | power2.out | Script literal |
| 21 | Card groups on scroll | Rise 30px and fade in | 600ms, 120ms stagger | power2.out | Script literal |
| 22 | Page scrolling | Inertial smooth scroll, lerp factor 0.05 | continuous | n/a | Script literal |
| 23 | Drag hint visibility | Class toggle with opacity transition | 200ms–500ms range per row 7 | ease | Measured stylesheet |
| 24 | Loader total duration and exit | Overlay lifts to hero | not recorded | not recorded | Not observed |
| 25 | Hero parallax, marquee, counters | — | not recorded | not recorded | Not observed; do not invent |

Scroll triggers for rows 19–21 fire when the element top reaches roughly 85% of viewport height where specified in script; exact start positions for every group are not recorded. No infinite CSS keyframe animation is specified for page content; a generic 800ms linear infinite spin exists in the stylesheet for loading indicators and must not be applied to decorative elements.

## Responsive

Measured breakpoints: 479px, 767px, 991px, and 1024px, plus a large-screen adjustment at 1440px and hover-capability queries distinguishing fine pointers from touch. Behaviour: below 991px multi-column rows stack, the mission paragraphs become one column, vision blocks stack with image above text, and industry cards go two-up then one-up below 479px. The hero headline scales down through the fluid clamp rather than a hard step; the satellite drag remains available by touch drag, with the hint text unchanged. The navigation pill and wordmark shrink but never collapse into a hamburger. Service panels become a vertical accordion-like stack on small screens while keeping the same panel-change timing. Honest limits: rendered evidence covers one desktop viewport (1440×900) and one mobile viewport (390×844), both at the loader-gated first screen; intermediate widths, landscape phones, and very large displays were not observed, and the stacking order above is inferred from the breakpoint structure, not recorded pixel by pixel. Test at 360px, 768px, 1024px, and 1440px and keep the bracketed eyebrows, spec rows, and footer links from wrapping awkwardly.

## What does not exist

No light theme or theme toggle. No hamburger menu, mega-menu, or secondary navigation. No pricing, plans, or checkout. No blog, newsroom, careers page, or press kit. No customer logos beyond the five anonymous placeholder boxes. No testimonials, ratings, or case-study carousel. No live satellite tracker, map, or real telemetry. No chat widget, cookie banner, consent dialog, or pop-up of any kind. No account sign-up, login, or dashboard. No search. No language switcher. No auto-advancing carousel. No background music or sound effects. If a feature is not described in §2–§10, it does not exist on this page.

## Build

Build as a single static page: semantic HTML (`header`, `main`, `section`, `footer`), one stylesheet using CSS custom properties for the five palette colours, the fluid type clamps, radii (1rem, 0.5rem, pill), and the 12-column grid with fluid margins and gutters. Draw the ring-and-dot mark and orbital rings as inline SVG strokes in white and `#001ad0`. Implement motion with a small animation library or the Web Animations API, honouring every duration and easing in §8A exactly; implement smooth scrolling with a lerp of 0.05 and disable it under reduced motion and on touch if it fights native scrolling. Split headline lines for the rise effect only after fonts load, and restore plain text if splitting fails. The satellite drag uses pointer events with a 400ms power3.out catch-up tween, clamped inside the hero. Tabs follow the ARIA tabs pattern. The newsletter form validates email format client-side and swaps in the success or error line without navigation. All placeholders are `div` elements with `role="img"` and an `aria-label` matching their caption. Keep total JavaScript modest; the page must render its full content with scripts blocked.

## Verify

Check each item before calling the build done:

- Palette audit: search the stylesheet — only `#000`, `#fff`, `#fdfdfd`, `#001ad0`, `#333` appear as hex values, plus transparency mixes of those colours.
- No real brand, company, investor, or place names anywhere; every link and email uses `.example`; the fictional year 2028 is consistent.
- Loader completes unaided, is absent with JavaScript disabled, and is skipped under `prefers-reduced-motion`.
- Hero: headline, supporting sentence, coordinate readout, and drag hint present; satellite follows the pointer with the 400ms ease and stays inside the hero.
- Every section §4–§10 present in order, with bracketed mono eyebrows and labelled placeholder boxes at the stated aspect ratios.
- Motion spot-checks against §8A: panel change 500ms, word fade 350ms with 50ms stagger, card hover 500ms in and 400ms out, scramble 800ms, headline rise 600ms, group fade 600ms with 120ms stagger, smooth-scroll lerp 0.05.
- Nothing marked not recorded has been given an invented measured value in code comments or documentation.
- Responsive pass at 360px, 768px, 1024px, and 1440px: no horizontal scroll, no overlapping nav, spec rows readable, footer links tappable.
- Keyboard pass: visible focus in the blue accent, tabs arrow-key navigable, form submittable and error announced.
- No cookie banner, pop-up, chat widget, or external network requests for fonts, images, or scripts beyond the page's own assets.
