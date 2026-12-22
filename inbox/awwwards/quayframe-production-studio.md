---
title: Quayframe Production Studio
sourceUrl: https://dock9.tv/
siteType: Agency & Studio
author: tole
tags: production studio, video, portfolio, dark, marquee
---

# Quayframe Production Studio

## Role

You are a senior front-end developer and motion designer building a single-page marketing site for Quayframe, a fictional commercial production studio. You care about cinematic scale, confident typography, and motion that feels engineered rather than decorative: a full-bleed moving hero, oversized headlines, a scrolling client strip, large work cards, numbered capabilities, animated impact numbers, and a testimonial slider, all on a mostly black canvas with one amber accent.

## Goal

Build one long, dark, editorial homepage that sells a production partner to agencies and brands. A visitor should understand within the first viewport that Quayframe makes commercials, photography, and post-production at any scale, then scroll through selected work, a roster teaser, four capabilities, a corporate-production callout, impact statistics, testimonials, and a contact footer with a newsletter form. Every brand, person, project, quote, number, and address on the page is fictional placeholder content supplied in this specification.

## Rules

- Use only the fictional names, copy, and contact details given here. Do not add real companies, real people, real client logos, or real social accounts.
- Media are labelled placeholder boxes, never external images or embedded third-party players. Each placeholder states what would sit there, for example `[Placeholder: hero showreel video, 16:9, muted loop]`.
- The only email and link destinations allowed are `.example` addresses such as `hello@quayframe.example` and `https://quayframe.example/work`.
- Do not build a cookie banner, consent bar, privacy pop-up, chat widget, or age gate of any kind.
- Keep the palette to the seven measured colours in §1. Do not introduce extra hues for tags, charts, or states; use opacity, borders, and the amber accent instead.
- Describe type by character only. Use a system-available geometric-humanist sans stack; do not load or name a proprietary typeface.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", do not invent a duration: either omit that animation or implement it as an instant state change.
- Respect `prefers-reduced-motion`: stop the marquee, disable entrance rises, and show final states immediately.
- All interactive elements must be keyboard reachable with a visible focus ring, and the menu and slider must work without a pointer.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Ink black `#000` — page background, hero ground, footer ground, text on amber.
- Paper white `#fff` — primary text on black, light section grounds, button fills.
- Signal amber `#f0b400` — the single brand accent: primary buttons, eyebrow labels, active states, small rules and dots.
- Graphite slate `#48555f` — muted secondary text and captions on light grounds.
- Pale mist `#e1e5e7` — hairline dividers, card borders, and quiet panel fills on dark grounds.
- Cool grey `#bac1c8` — tertiary text, tag outlines, and inactive slider controls.
- Soft charcoal `#131313` — raised panels, menu background, and work-card grounds sitting on black.

Use black and white as the dominant pair. Amber is punctuation, never a background wash across a whole section. Muted text on black is white at reduced opacity or the cool grey; muted text on white is the graphite slate.

Type character: one variable geometric-humanist sans throughout, tight letter-spacing on display lines, generous line-height only in body copy. Display headlines are very large, fluid, and mixed case with key phrases in full capitals; a representative scale is a hero headline clamping roughly from 4.5rem to 6rem, section headlines from about 3rem to 6rem, capability titles around 2.5rem, card titles around 1.5rem to 2rem, body copy at 1rem to 1.125rem, and labels, tags, and navigation at 0.75rem to 0.875rem in uppercase with slight tracking. Numbers in the impact section are display-sized. Buttons are small uppercase labels inside fully rounded pills. Corner radius is restrained: about 9px on cards and images, small 4px radii on slider arrows, and full pill radius on buttons and tags.

Layout character: full-width sections with a consistent side gutter, content capped at a wide maximum, thin hairline dividers between blocks, and a strong left-aligned grid. Eyebrow labels sit above headlines in amber uppercase. Sections alternate black grounds with occasional white or pale panels so the page reads as a sequence of dark cinematic chapters rather than one flat sheet.

## §2 Header and full-screen menu

A slim fixed header sits over the hero: the wordmark "QUAYFRAME" at the left as a text logo, a "menu" label with a two-line hamburger at the right, and nothing else competing for attention. The header is transparent over the hero and remains legible over later sections.

Opening the menu reveals a full-height panel sliding in from the left over a dimmed overlay. Inside, a "Close ✕" control sits at the top, followed by large stacked navigation items separated by hairline dividers: Home, Work, Capabilities, Roster, Location (with a small dropdown chevron and a sub-item naming the fictional home city, "Harbour City"), Post, and Contact. Below the list, a bottom card asks "Not an agency?" and offers a link labelled "Explore corporate and B2B production" with an outward arrow. Small utility links for Privacy Policy, Terms of Service, and Cookie Settings sit at the very bottom of the panel as plain text links; they open nothing and no banner accompanies them. The current page item is marked with the amber accent. Menu items rise and fade in with a short stagger, dividers draw in from the left, and closing reverses the same sequence.

## §3 Hero

The hero fills the first viewport. Behind everything is a full-bleed moving-image placeholder, labelled `[Placeholder: hero showreel video, full-bleed, muted autoplay loop, production stills montage]`, darkened enough that white type stays readable, with a subtle scale so edges never show during motion. A circular badge follows the pointer over the hero on non-touch devices, reading "watch reel" in small uppercase inside a frosted, blurred disc with a thin pale border; it fades in only while the pointer is over the hero media area and never blocks clicks.

Top-left, small amber eyebrow copy reads "Corporate and B2B production ↗" as a link. The main headline is two lines: "Nimble production." in mixed case, then "ANY MEDIUM. ANY SCALE." in capitals, set at the largest fluid size with tight leading. Under it, a short paragraph: "We are a creative production studio that refuses to be boxed in. We partner with agencies and brands to deliver seamlessly across every channel — full-service when you need it, specialised when you do not." Two pill buttons follow: a filled amber "contact us" and an outlined "View work", each with the expanding-dot hover treatment described in §8A. A thin horizontal rule separates the headline block from a bottom row containing a "Scroll Down" hint. On load, the header drops in from above and the hero text elements rise and fade in sequence; a page-entry cover panel sweeps away to reveal the hero, as timed in §8A.

## §4 Client marquee

Directly under the hero, a black strip carries the line "Trusted by ambitious agencies and brands." followed by an endlessly scrolling row of fictional client wordmarks. Use twelve invented text wordmarks — for example Northbeam, Alder & Co, Fernway, Kestrel, Marrow, Opaline, Brightfield, Cobalt Union, Harebell, Stonecrop, Vela Health, and Juno Motors — set in white at moderate size, evenly spaced, duplicated so the loop is seamless. The strip moves at a constant linear pace in one direction, pauses for nobody, and has no controls, arrows, or pagination. Vertical padding is generous, about 2.25rem top and bottom, so the strip breathes between hero and work.

## §5 Selected work

Section eyebrow "work", headline "Execution is everything." Below, a grid of six large project cards, two per row on desktop. Each card is a tall media placeholder with 9px rounded corners, labelled for example `[Placeholder: campaign film still, snack brand, warm kitchen light]`, with the project title and campaign line overlaid or directly beneath, and a row of small pill tags naming the services used. The whole card is one link. On hover, the media scales down slightly from an overscaled resting state toward its frame, giving a slow settle rather than a zoom-in punch; tags brighten at the same time.

The six fictional projects are:

1. Northbeam Snacks — "Made For More Mornings" — tags: Agency Producing, Work.
2. Juno Motors — "Ambition On The Inside" — tags: Agency Producing, Post-production, Work.
3. Kestrel Hockey — "Blade Season" — tags: Agency Producing, Production, Photography, Post-production, Work.
4. Fernway Books — "Your Tastes Have Changed" — tags: Production, Work.
5. Opaline Seltzer — "All Bubbles, No Troubles" — tags: Production, Post-production, Work.
6. Harebell Outdoor — "Escape To Nature" — tags: Agency Producing, Production, Photography, Post-production, Work.

Under the grid, a centred pill button reads "View all work". Card titles use the card-title size, campaign lines are muted, and tags are translucent white pills with pale text that lift to a brighter fill on hover.

## §6 Roster teaser

A compact chapter with eyebrow "Roster", headline "Fiercely independent", and one sentence: "A curated line-up of top-tier directors, photographers, and editors." A pill button reads "View the Roster". Beside or behind the text, place three portrait placeholders in a row, labelled `[Placeholder: director portrait, studio light]`, `[Placeholder: photographer portrait, location light]`, and `[Placeholder: editor portrait, suite light]`, each with a fictional name and role beneath: Mara Ellison — Director; Theo Lindqvist — Photographer; Priya Anand — Editor. Keep this section shorter than the work grid; it is a doorway, not a directory.

## §7 Capabilities

Eyebrow "Capabilities", headline "End-to-end, or anywhere in between.", and supporting line "Choose your own adventure and let us handle the heavy lifting." A "Learn More" pill button sits with the intro. Below, four numbered rows, each with a counter in the form "01/04", the eyebrow word "capabilities", a large title, and one sentence:

1. 01/04 — Agency Producing — "We integrate directly with your team to manage the budget and strip away logistical headaches."
2. 02/04 — Production — "Flawless cinematic execution. We assemble the perfect director, crew, and talent for your creative."
3. 03/04 — Photography — "High-end commercial stills, captured seamlessly alongside motion or as standalone campaigns."
4. 04/04 — Post Production — "Editorial, colour, visual effects, motion design, and audio under one roof. We keep the momentum going until delivery."

Rows are separated by hairlines, titles may break across two lines with the second word indented, and each row carries a media placeholder at one side labelled with the discipline, for example `[Placeholder: post-production suite, colour grading monitors]`. Rows reveal on scroll with the shared rise-and-fade treatment; no accordion behaviour is required.

## §8 Corporate callout and impact

A contrasting panel, white or pale against the black page, carries the studio name as a small wordmark, the headline "Not an agency?", and the copy: "If you are a marketing or communications manager looking for full-service corporate video, animation, or photography, we have a dedicated team for that." A pill button reads "Explore Corporate and B2B Production".

Next, the impact chapter: eyebrow "Impact", headline "The work never stops.", and the line "We let the numbers and our partners do the talking, so we can get back to doing what we do best." Four statistics in a row, each a display-sized number over a small label: "4 800+" Deliverables Shipped; "260+" Brand Campaigns; "14" Years on Set; "0" Egos. Numbers count up from zero when the block first enters the viewport, preserving the space as thousands separator and the trailing plus sign, then rest at their final values. They count once only; scrolling away and back does not replay them.

## §9 Testimonials

Eyebrow "On the record.", headline "Hear from the agencies and brands who trust our execution." A one-at-a-time slider shows ten fictional testimonials. Each slide has a counter in the form "01/10", a client wordmark placeholder, the quote in large readable type, and the speaker's name and role in medium weight with the role muted. Previous and next arrows are small dark squares with 4px radius at the slider's side; there is no pagination dot row. The slider loops, moves one slide at a time, and slides at the speed in §8A. It must also be operable by keyboard and announce slide changes politely.

Write ten short fictional quotes in the same spirit — fast turnarounds, lean budgets stretched, calm problem-solving, craft from editorial to audio — attributed to invented people such as Nora Fielding, Creative Director; Lena Rossi, Manager, Strategic Marketing; Katie Merrill, Creative Director; Ruben Salazar, Chief Creative Officer and Partner; Mara Kovac, Agency Producer; Dev Patel, Manager, Brand Marketing; Jonas Pohl, Manager, Creative and Content Production; Carmen Vega, Senior Copywriter; Saoirse Byrne, Agency Producer; and Kirsten Lane, Account Director. Each quote is two to four sentences and names only the fictional studio or fictional projects from §5.

## §10 Contact footer

The final chapter opens with the wordmark, headline "Let's get to work.", and the line "Reach out directly to our Executive Producers to talk creative, logistics, and execution." A large pill button reads "contact". Below, a footer grid: a Navigation column (Home, Work, Capabilities, Roster, Post, News, Contact) with mixed-case labels and underline-sweep hover; a contact column with `hello@quayframe.example`, a fictional phone number "+1 (555) 014-0185", and a fictional address "48 Quayside Lane, Suite 12, Harbour City"; a "get in touch" link; and small columns or rows for Careers, Location — Harbour City, FAQ, and Social (Instagram, LinkedIn, and a video-channel label as plain text links pointing to `.example` destinations).

A newsletter block headed "Stay in the loop." explains: "Get new work, studio updates, and roster news direct to your inbox. Max four emails per year. Zero spam. Opt out whenever." It contains one email field and a submit button, with a success message "Thank you! You are officially in the loop now." and an error message "Oops! Something went wrong while submitting the form." shown in place of the form as appropriate; submission is simulated locally and sends nothing. The footer closes with Privacy Policy, Terms of Service, and Cookie Settings text links and the line "© 2026 QUAYFRAME STUDIO. ALL RIGHTS RESERVED".

## §8A Motion Table

Evidence key: "Rendered" means the animation was observed running in a real browser at desktop and/or mobile sizes; "Measured CSS" means the timing was read from the page's own styles; "Script literal" means the timing was read from the page's own scripts. Durations are milliseconds. Anything not observed is "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Client wordmark strip | Infinite horizontal marquee loop, constant speed | 50000 | linear | Rendered, both viewports |
| Hover | Work-card media | Transform settles from overscaled resting state toward frame | 600 | ease | Rendered, both viewports |
| Hover | Footer and menu text links | Underline sweeps in, paired underline sweeps out with delay | 735, delay 300 on the trailing line | cubic-bezier(0.625, 0.05, 0, 1) | Rendered desktop; measured CSS |
| Hover / focus | Pill button label | Label translates sideways as the hover fill expands | 550, delay 50 | cubic-bezier(0.32, 0.72, 0, 1) | Rendered desktop; measured CSS |
| Hover / focus | Pill button hover fill | Clip-path expands from a small dot at the right edge to fill the pill | 550, delay 50 | cubic-bezier(0.32, 0.72, 0, 1) | Rendered desktop; measured CSS |
| Hover | Work-card tags | Fill and text brighten (all properties) | 300 | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered desktop; measured CSS |
| Hover | Testimonial slider arrows | Background colour and visibility change | 200 | ease | Rendered, both viewports |
| Page load | Header | Drops from above the viewport into place, fading in | 700, delay 400 | ease-out, strong | Script literal |
| Page load | Hero and page-entry elements | Rise 30px and fade in, staggered | 550 each, stagger 120, delay 600 | ease-out, strong | Script literal |
| Page load | Hero rule | Horizontal line scales in from the left | 700 | ease-in-out, exponential | Script literal |
| Page entry | Cover panel | Sweeps off to the right revealing the page; page fades in beneath | 1000 cover, 200 fade | ease-in-out then ease-out | Script literal |
| Page exit (internal link) | Cover panel | Sweeps in from the left before navigation | 800 | ease-out, strong | Script literal |
| Menu open | Overlay | Dim background fades in | 280 | ease-in-out | Script literal |
| Menu open | Menu panel | Slides in from off-canvas left | 520 | ease-in-out | Script literal |
| Menu open | Close control, items, bottom card | Fade and shift in, items staggered | 320–340, stagger 45 | ease-in-out | Script literal |
| Menu open | Menu dividers | Scale in from the left, staggered with items | 340, stagger 45 | ease-in-out | Script literal |
| Scroll into view | Impact numbers | Count up from zero with cubic ease-out, once | 2000 | cubic ease-out | Script literal |
| Slider arrow / swipe | Testimonial track | Slides one panel, looping | 800 | not recorded | Script literal |
| Pointer move over hero | "watch reel" cursor badge | Follows pointer with smoothed lag; fades in over hero | not recorded | not recorded | Measured CSS presence; timing not recorded |
| Scroll | Capability rows, section intros | Rise-and-fade reveal | not recorded | not recorded | Not separately observed; reuse page-entry values only if needed, labelled as an approximation in code comments |
| Load | Preloader text and mask | Text rises, mask scales open, hero entrance overlaps | 550 text, 1800 mask, 350 fade | ease-out / exponential in-out | Script literal |

Spinner and loading-indicator rotations that belong to embedded media placeholders are artefacts, not design motion: do not reproduce them. The marquee is the only infinite animation on the page.

## Responsive

Measured breakpoints cluster at about 991px, 767px, and 479px, with a matching 992px boundary in the page's own inline styles. Desktop rendering was verified at 1440×900 and mobile rendering at 390×844, including the marquee, work-card media transitions, and slider arrows at both sizes; the button and underline hover treatments were rendered on desktop only, which is expected because the mobile viewport has no hover. Tablet behaviour between those sizes is inferred from the breakpoints, not separately rendered: state this honestly in code comments rather than claiming verification.

At and below about 991px: the work grid collapses toward a single column, capability rows stack media above text, the impact statistics wrap two per row, the testimonial slider keeps one slide with arrows below the quote, and the "Scroll Down" hero hint is hidden. At and below about 767px: display headlines step down through their fluid clamps, the hero buttons stack full-width, footer columns stack, and the roster portraits become a single column. At and below about 479px: gutters tighten, tags wrap freely, counters and eyebrows stay legible at label size, and the menu panel takes the full width. The pointer-follow "watch reel" badge is disabled on touch devices at every size. No horizontal scrolling is allowed at any width; the marquee strip is clipped by its container.

## What does not exist

- No cookie banner, consent bar, or privacy pop-up, despite the footer text links.
- No real client logos, real project stills, or embedded third-party video players; placeholders only.
- No pricing table, rate card, or booking calendar.
- No blog index, article pages, or news listing beyond the footer "News" label.
- No search, filtering, or sorting on the work grid; six cards and one button.
- No pagination dots on the testimonial slider, and no autoplay on it.
- No chat widget, newsletter pop-up, exit-intent modal, or sticky call-to-action bar.
- No light/dark theme toggle; the page is dark by design with light panels where specified.
- No map, despite the location references.
- No second infinite animation besides the client marquee.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main with one section per chapter above, and footer. Use CSS custom properties for the seven palette colours, the radius values, and the fluid type scale. Implement the marquee as a duplicated track translating on a 50000ms linear infinite loop. Implement buttons as pills containing a label layer and a hover-fill layer clipped from a dot, matching the §8A timings. Implement the menu as an off-canvas panel with overlay, focus trap while open, Escape to close, and the staggered item entrance. Implement the testimonial slider as a looping one-panel track with arrow buttons, keyboard support, and an aria-live region. Implement impact counters with an intersection observer firing once, counting over 2000ms with cubic ease-out and preserving formatting. Implement the hero cursor badge with pointer tracking and smoothing, disabled for touch and reduced-motion users. Simulate the newsletter submission locally with success and error states. Keep all copy, names, and numbers exactly as fictionalised here, and keep every link and email on `.example` destinations.

## Verify

- Page loads with the cover sweep, header drop, and hero rise at the §8A timings, and the marquee loops seamlessly at 50000ms linear.
- Menu opens and closes with overlay, panel slide, staggered items, and divider draw; Escape and the Close control both work; focus returns to the menu button.
- Work cards settle their media on hover over 600ms; tags brighten over 300ms; footer underlines sweep over 735ms.
- Pill buttons expand their hover fill and shift their labels over 550ms on hover and keyboard focus.
- Impact numbers count once over 2000ms to 4 800+, 260+, 14, and 0 when scrolled into view.
- Testimonial slider advances one looping slide per arrow press at 800ms, with working keyboard control and no pagination dots.
- Layout holds at 1440×900 and 390×844 with no horizontal scroll; intermediate widths follow the 991px, 767px, and 479px breakpoints.
- Only the seven palette colours appear; only `.example` emails and links appear; no consent banner exists anywhere in the build.
- With reduced motion enabled, the marquee stops, entrances show final states, and counters display final values immediately.
