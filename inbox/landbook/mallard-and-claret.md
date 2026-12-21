---
title: Fernholt Row
sourceUrl: https://mallardandclaret.com
siteType: Agency & Studio
author: agot
tags: digital agency, huge wordmark hero, video work grid, dual timezone, contact overlay
---

# Fernholt Row

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Fernholt Row, a fictional bespoke web-design and digital-product agency with two studios on opposite sides of the world. You reproduce layout, rhythm, colour, typography, and motion behaviour with measured precision, while every brand, person, client, project, city, and sentence of copy is invented for this build. Media is never a real photograph of a person and never a real client asset: every image and film is a labelled placeholder box with a short caption describing what belongs there, for example "Placeholder: showreel film, harbour cranes at dusk, wide crop".

## Goal

Build one long, confident homepage. A visitor lands under a slim fixed header on a hero dominated by an enormous two-word wordmark set at roughly fifteen percent of viewport width, with a one-line positioning statement beneath it and a full-bleed muted showreel film below that. Scrolling continues through a selected-work grid of film and image tiles, a half-width mission statement, an agency statement, a dual-clock timezone panel showing both studio cities ticking in real time, an expertise section split into design and development columns, a latest-news pair of article cards, and a tall white footer. A contact overlay and a mobile menu slide over the page. The feeling is editorial and exact: near-black ink on white, one hot red accent, hairline rules, blinking square markers on hover, and motion that is mostly a uniform quarter-second ease-out with a few long, soft image settles.

## Rules

- Fictionalise everything. The agency is Fernholt Row. Clients, people, projects, and cities are invented names written for this page. No real company, person, or place name appears anywhere in the build.
- No prices, fees, budgets, or funding figures appear on the page at all. If a quantity is needed, write it as a plain count in words, such as two studios or twelve clients, never as money.
- Contact details are fictional. The only email addresses are hello@fernholt-row.example and gday@fernholt-row.example, and neither may sit at the end of a sentence. There is no telephone number anywhere.
- Every photograph and film is a labelled placeholder box. Never use a portrait of a real person, never hot-link stock imagery, and never leave an empty grey rectangle without its caption.
- Honour the measured values in this specification exactly: durations, delays, staggers, and easing curves are given in milliseconds and cubic-bezier form. Do not substitute vague words such as smooth or snappy for a measured value.
- Respect prefers-reduced-motion in full, as detailed in the motion table. The reference behaviour contains no reduced-motion rules, so the fallback in this specification is a requirement you add, not a behaviour you copy.
- States that could not be observed are labelled "not recorded" in the motion table. Build them to the stated values and do not invent extra choreography for them.
- Keep the page self-contained: one HTML document, embedded styles, embedded scripts, a grotesque sans fallback stack, and no build step. A free animation library may be loaded from a public CDN, but the page must still read correctly if it fails.

# Replica Specification

## §1 Palette and type

Measured palette, in order of frequency in the served stylesheets:

- Paper white `#ffffff` (written `#fff` in the source): page background, footer background, text on dark panels.
- Ink `#262626`: primary text, dark section backgrounds, borders. This is the dominant colour of the whole system, used more than sixty times.
- Pure black `#000000`: video letterboxing, deepest shadows, a handful of text rules.
- Signal red `#fb4d4d`: the single accent. It appears on the contact-overlay dot, hover markers, and small highlights only, never as a large field except one deliberate red panel behind the contact prompt.
- Transparent derivatives of the above: `#26262600`, `#ffffff26`, `#0000000d` for hairlines, scrims, and image overlays.
- Ignore any CMS preset palette that a framework may inject; the four colours above are the entire visual system. No gradients are used for identity; imagery carries all other colour.

Typography:

- One grotesque sans family throughout, named in the source stack with Helvetica and Arial fallbacks. Use a neutral grotesque such as Inter, Helvetica Neue, Arial, sans-serif in the build; do not load a display serif anywhere.
- Weight is regular (400) almost everywhere, including the giant wordmark. Hierarchy comes from size and spacing, not boldness.
- The hero wordmark is set at `font-size: max(11.8rem, 14.9305555556vw)`, `letter-spacing: min(-0.708rem, -0.95vw)`, `line-height: 88.7%`, pulled left by the same negative amount so the first letter optically aligns with the page gutter. At a 390px-wide phone viewport the rendered wordmark measured 106.2px tall in capture, with no horizontal overflow.
- A secondary display size steps down to `max(10.03rem, 12.6944444444vw)` with `letter-spacing: min(-0.6018rem, -0.8075vw)` for large section statements.
- Body copy is 16 to 18px equivalent, line-height around 1.45, ink on white. Small labels and nav items are 13 to 14px. Eyebrow labels are sentence case, not tracked-out capitals, except the word CLOSE in the overlay and GMT-style zone abbreviations in the timezone panel.
- Layout grid: a 24-column fluid grid with column classes in the source; the page gutter token is `--spacer: 1.4rem` and the fixed header height token is `--header-height: 63px`. Reproduce the effect with a 24-column CSS grid, 1.4rem gutters, and a 63px header.

## §2 Header and navigation

- Fixed header, 63px tall, transparent over the hero, ink text. Left: the wordmark "Fernholt Row" as a text link home. Centre-left: the tagline "From pixels to possibilities" in small type. Right: a horizontal nav list with five items — Work, Services, Products, Agency, Latest — followed by a pill button labelled "Contact us". On narrow screens the nav collapses to a single "Menu" toggle.
- Header elements (logo, nav gap group, tagline, mobile toggle) all transition `all 250ms ease-out` (CSS measured; the same 250ms ease-out colour and opacity transitions were captured rendered in CDP on the tagline, nav list, logo, and contact button borders).
- As the page scrolls into dark sections the header inverts to white text; the inversion rides the same 250ms ease-out colour transition. The exact scroll threshold was not recorded; use the top of the first dark section.
- Nav links use the underline treatment of §3: a hairline that sweeps in over 500ms. The contact button is a black pill with white text; on hover its background, border, and text colours cross-fade in 250ms ease-out (CDP rendered: background-color, color, and all four border colours, each 250ms ease-out, delay 0ms).

## §3 Links, buttons, and the blinking marker

- Inline links (`.link`) carry a pseudo-element underline: `transform 500ms cubic-bezier(1, 0, 0, 1)` for the sweep, plus `background-color 250ms ease-out`. The curve cubic-bezier(1, 0, 0, 1) is a hard ease-in-out snap; do not soften it.
- Buttons (`.btn`) transition `all 250ms ease-out`. Primary button: ink pill, white label, generous horizontal padding. Secondary: white pill, ink label, hairline ink border.
- Signature detail: on hover or focus-visible, many text links, list items, and card titles gain a small square marker before the text that blinks with the `blink` keyframe animation, 400ms, linear, infinite (CSS measured; CDP rendered one instance at 400ms linear with a 400ms delay on the hero dummy marker). The blink is a hard on-off opacity toggle, not a fade. One variant on accordion heads blinks at 300ms for exactly four iterations, then stops.
- Focus-visible states must mirror hover states exactly, including the blinking marker, so keyboard users see the same affordance.

## §4 Hero

- Structure: an intro banner section. Top row: a narrow left column (four of twenty-four columns on desktop, hidden on medium screens) holding a small blinking square marker, and the main column holding the wordmark. Below the wordmark, an info row: left, the positioning statement "Impactful digital products and experiences to propel ambitious brands." set large; right, a short paragraph naming the craft areas (user experience, interface design, content-managed builds, commerce) and two live clocks labelled with the two fictional studio cities, Northhaven and Port Sable, showing current local time in each, updating every second.
- Beneath the statement sits a full-bleed showreel film placeholder, muted, looping, autoplaying, plays-inline, with a poster frame. In the reference the film is a streamed MP4; in the build it is a labelled placeholder box with a play affordance and a caption such as "Placeholder: agency showreel, ninety seconds, muted loop". Clicking it opens a video modal (§9) with controls.
- The hero film wrapper has an overlay pseudo-element transitioning `all 250ms ease-out`, used for a slight darken on hover.
- Entrance: the main column fades in on load. The measured CSS gives `.main.transition-in` an opacity transition of 0ms with cubic-bezier(0.215, 0.61, 0.355, 1), which is effectively instant; the visible choreography is driven by script (see §8A). Build a restrained entrance: wordmark and statement rise 24px and fade in over 900ms with a 90ms stagger between the two, labelled not recorded for exact values, and never block content if script fails.
- A loader element exists in the markup. Its exact dismissal timing was not recorded; if you include one, keep it under 600ms, a plain ink wordmark on white, fading out at 250ms ease-out, and skip it entirely under reduced motion.

## §5 Selected work grid

- Section heading row: "Award-winning websites for global brands" as a large statement, a supporting paragraph, and a link "Explore our expertise" with the §3 underline.
- Before the grid, a client wordmark row: twelve fictional client names in plain text, evenly spaced, ink at reduced opacity, for example Northwind Rail, Calder Foods, Brightpath Health, Ostra Bank, Lumen Hotels, Fieldstone, Arcadia Air, Pemberly, Coastline Energy, Hartwell, Mira Retail, and Solent Media. These are text, never logo images.
- The grid itself: large tiles, alternating widths on the 24-column grid (roughly half, half, full, half, half), each tile a film or image placeholder with a caption line beneath naming a fictional project and sector. Several tiles are muted looping film placeholders; the rest are still image placeholders with parallax inner layers.
- Tile hover (CSS measured, three near-identical rules for work, news, and feature tiles): the inner parallax layer scales and de-blurs with `scale 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)` and `filter 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`, while a clip-path reveal runs `clip-path 400ms ease-out`. One grid variant uses `scale 500ms ease-out` with the same 800ms filter and 400ms clip-path. The caption gains the blinking square marker at 400ms linear infinite, and caption text colour transitions at 250ms ease-out.
- Scroll behaviour: tiles reveal on entry with a clip-path wipe. The clip-path timing above is measured; the scroll trigger threshold was not recorded. Use an intersection observer at fifteen percent visibility, reveal once, no re-hide on scroll up.

## §6 Mission, agency, and timezone sections

- Half-text section: a statement occupying roughly half the grid width, "We believe in collaboration, innovation and quality — bringing ideas to life through cutting-edge design and development." with a supporting paragraph beneath and generous vertical whitespace (spacer tokens run from 2rem to 15rem in the source; section padding is in that upper range on desktop).
- Agency section: eyebrow "Our agency", headline "Where creativity meets cutting edge tech.", two paragraphs of fictional positioning copy, and a text link "About us" with the underline treatment.
- Timezone panel: the signature section. Eyebrow "Always on". Two large clock readouts side by side, each showing hours and minutes in display type, the zone abbreviation beneath (for example NHV and PSA as fictional abbreviations, or plain "Northhaven time" and "Port Sable time"), and the neighbourhood line beneath that. Between or below them, a paragraph explaining that the two studios hand work around the clock so a brief sent at close of business in one city is answered by morning in the other. Clocks update every second from the visitor's system clock offset to two fixed fictional offsets twelve hours apart; seconds are not displayed.
- The panel sits on ink `#262626` with white text, or white with ink text; in the reference the dark treatment carries the section. Hairline dividers separate the two clocks.

## §7 Expertise and latest news

- Expertise section with an animated hairline rule that draws across the top on scroll entry (the section carries a line-animation hook in the source; exact duration not recorded — build 900ms cubic-bezier(0.215, 0.61, 0.355, 1), scaleX from 0 to 1, transform-origin left).
- Two columns. Left heading "Creative Design and Strategy" with a list: Creative Direction, User Experience, User Interface, Wireframes and Prototypes, Design Systems, Motion Design, 3D and WebGL, Content Strategy and Copywriting, AI Tools and Workflow Consultancy. Right heading "Development and Support" with a list: Creative Frontend Development, Commerce Development, Content Platforms, Headless Builds, Modern Frameworks, Performance and Accessibility Optimisation, Website Hosting, Maintenance and Support. List items are plain text rows separated by hairlines; linked items get the blinking marker on hover at 400ms linear infinite and colour transition 250ms ease-out.
- Latest news: heading "Latest news", link "View all news", then two article cards side by side. Each card: image placeholder with the §5 hover treatment (scale and filter 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94), clip-path 400ms ease-out), an eyebrow "Latest news", a headline in the voice of "Proud to launch: the new Hartwell Foundation website", and a one-line summary. Card upper block carries an underline pseudo-element transitioning `all 250ms ease-out` and the blinking marker on hover.

## §8 Footer

- Tall white footer, minimum height just over one viewport (`min-height: 101vh` measured), flex column, space-between, padding equal to the 1.4rem spacer on all sides, large internal gaps (18rem desktop, 4rem below 1024px).
- Upper area: a sitemap row (Work, Services, Agency, Careers, Contact), an awards row (three fictional award names as text), and a social row (two fictional social labels as text links). Then the contact block repeated: both studio addresses as fictional street addresses in Northhaven and Port Sable, both fictional emails, and the line "Bespoke digital experiences for ambitious brands."
- Bottom row: the wordmark again at large size, a copyright line with the current year written as a numeral year only, and the social links repeated. Desktop and mobile footer variants swap at 1024px (`.footer--mbl` hidden at min-width 1024px, `.footer--dsk` hidden at max-width 1023px, CSS measured).
- A compact contact form (name, email, message) appears in the footer contact block and again in the overlay. Inputs transition `all 250ms ease-out` with height locked at 0ms linear; placeholder text transitions the same 250ms ease-out. Submitting shows an inline thank-you message; nothing is sent anywhere.

## §9 Overlays: contact, mobile menu, video modal

- Contact overlay: full-screen panel opened from the header button and footer links. Contents: a close control labelled "Close" and "CLOSE", the prompt "Partner with us and give your brand the competitive edge." with sub-line "Get in touch to find out how we can help.", the three-field form (Your name, Your email, Your message), social links, and both studio address blocks with fictional emails. A small red `#fb4d4d` dot marks the content block. Panel entrance timing was not recorded in capture; build a clip-path or translateY reveal at 600ms cubic-bezier(0.215, 0.61, 0.355, 1) with form fields staggering in at 60ms intervals, and label it not recorded in your own notes. Escape closes it; focus is trapped while open; body scroll locks.
- Mobile menu: full-screen ink panel with the five nav items at display size, social links, the fictional email, and a close control. Its backdrop pseudo-element transitions `all 250ms ease-out` (CSS measured). Menu item entrance was not recorded; stagger items 50ms apart rising 16px over 450ms ease-out.
- Video modal: opened from the hero film and work tiles. Dark scrim, centred film placeholder with native-style controls (play, pause, seek bar, mute), close control top-right. The reference streams film from a video host with a modal player; the build uses a placeholder box with working play and pause state only. Modal fade timing not recorded; use 250ms ease-out to match the system.
- Accordion and radio components exist in the stylesheet for inner pages: accordion head marker rotates `rotate 200ms ease-out`, accordion body transitions `all 250ms ease-out`, radio inputs and labels transition `all 250ms ease-out` with the blinking marker on hover and focus. Include one accordion in the expertise section only if you need it; it is not required on the homepage.

## §8A Motion Table

Trust order used for every row: CDP rendered capture first, then CSS measured in the served stylesheets, then JS literal values found in the script bundle, then live impression. Script-bundle facts: the bundle contains a GSAP-style animation library with a scroll-trigger plugin and a smooth-scroll (Lenis-style) module — verified by string census in the bundle (hundreds of library references, dozens of scroll-trigger references). JS literal durations found include 400ms, 500ms, 600ms, 800ms, 1200ms, 1300ms, 1500ms, 1700ms, and 2000ms, with named easings expo, expo.inOut, expo.out, power3.inOut, power3.out, and power4, and staggers of 30ms, 100ms, and 300ms. Rows that use those values say so. A source map for the main bundle is published by the reference; it was not needed because CSS and CDP agreed on the visible system. Video-in-code check: eight video elements on the homepage, streamed MP4 sources, muted looping autoplay on the hero, preload none on work tiles. No canvas element on the homepage.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Header tagline and nav list opacity and colour | transparent → ink | 250ms, delay 0ms | ease-out | CDP rendered (31 events captured) | Instant, no fade |
| 2 | Page load | Header logo colour | transparent → ink | 250ms, delay 0ms | ease-out | CDP rendered | Instant |
| 3 | Page load / hover | Contact button background, text, four borders | ink pill → inverted | 250ms, delay 0ms | ease-out | CDP rendered | Instant colour swap |
| 4 | Load, after 400ms | Hero square marker blink | opacity 1 → 0 → 1, infinite | 400ms, delay 400ms | linear | CDP rendered + CSS measured | Static marker, no blink |
| 5 | Hover / focus-visible | Text link underline sweep | scaleX 0 → 1 | 500ms | cubic-bezier(1, 0, 0, 1) | CSS measured | Underline appears instantly |
| 6 | Hover / focus-visible | Link and card-title square marker | hidden → blinking | 400ms infinite | linear | CSS measured | Static marker |
| 7 | Hover | Buttons, header items, form fields, list items | colour / background cross-fade | 250ms | ease-out | CSS measured | Instant |
| 8 | Hover on work, news, feature tiles | Inner image scale and filter | scale 1.08, blurred → scale 1, sharp | 800ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured | No scale or blur change |
| 9 | Hover / scroll entry on tiles | Tile clip-path reveal | inset clipped → fully open | 400ms | ease-out | CSS measured | Fully open immediately |
| 10 | Hover on grid tile variant | Inner image scale | scale 1.05 → 1 | 500ms | ease-out | CSS measured | No scale change |
| 11 | Scroll into dark section | Header text inversion | ink → white | 250ms | ease-out | CSS measured (threshold not recorded) | Instant |
| 12 | Scroll entry | Expertise hairline draw | scaleX 0 → 1 | 900ms | cubic-bezier(0.215, 0.61, 0.355, 1) | not recorded (hook present, timing unmeasured) | Rule fully drawn |
| 13 | Page load | Hero wordmark and statement entrance | translateY 24px, opacity 0 → rest | 900ms, stagger 90ms | cubic-bezier(0.215, 0.61, 0.355, 1) | not recorded (script-driven; JS literals include 800–1300ms expo-family values) | Visible immediately |
| 14 | Scroll, continuous | Smooth scrolling of the page | native → eased wheel smoothing | continuous | library default | JS literal (smooth-scroll module in bundle) | Native scrolling |
| 15 | Scroll, continuous | Parallax drift on tile imagery | translateY offset → rest | scroll-linked | linear with scroll | JS literal (scroll-trigger plugin in bundle) | No parallax |
| 16 | Click contact button | Contact overlay reveal | clipped / translated → open | 600ms, field stagger 60ms | cubic-bezier(0.215, 0.61, 0.355, 1) | not recorded | Overlay appears instantly |
| 17 | Click menu toggle (mobile) | Mobile menu backdrop and items | hidden → open, items rise 16px | backdrop 250ms; items 450ms, stagger 50ms | ease-out | CSS measured (backdrop) + not recorded (items) | Instant |
| 18 | Click hero film | Video modal | hidden → open | 250ms | ease-out | not recorded | Instant |
| 19 | Accordion toggle (inner-page component) | Accordion head marker rotate; body expand | rotate 0 → 45deg; height closed → open | 200ms; 250ms | ease-out | CSS measured | Instant |
| 20 | Every second | Dual studio clocks | minute readout updates | 1000ms interval | none | live impression (markup present) | Still updates; it is information, not motion |
| 21 | Hover on accordion head | Marker blink, four iterations | opacity toggle ×4 | 300ms ×4 | linear | CSS measured | Static marker |
| 22 | Form submit | Inline thank-you / spinner blink | form → confirmation | 400ms blink while pending | linear | CSS measured | Confirmation appears instantly |

Filled rows: 22 of 22 rows carry a duration; rows 12, 13, 16, and 18 are labelled not recorded for their exact choreography and must be built to the stated values without embellishment. The uniform 250ms ease-out is the system heartbeat: twenty-two of the twenty-eight measured transition declarations use it. The only long motions are the 800ms image settles and the 500ms underline sweep.

## Responsive

Measured breakpoints: max-width 599px, 767px, 1023px, and 1231px; min-width 768px, 1024px, 1232px, and 1900px; hover-capable fine-pointer queries gate the hover treatments (eighteen instances). Behaviour:

- At or below 1023px: footer gap collapses from 18rem to 4rem, desktop footer variant hides and the mobile variant shows, header nav collapses to the Menu toggle, hero left marker column hides.
- At or below 767px: grid columns stack to full width (medium column classes resolve to twenty-four of twenty-four), work tiles become single column, expertise columns stack, news cards stack, timezone clocks stack vertically with the divider becoming horizontal.
- At or below 599px: statement type steps down, spacer heights shrink, form fields go full width.
- At or above 1900px: display type and spacers scale up with the viewport-relative sizes already specified; content does not cap at a narrow measure.
- Hover treatments (tile scale, blur, blinking markers) apply only under hover:hover and pointer:fine. On touch, tiles show their settled state and captions are always visible.
- Capture check: at 390 by 844 the wordmark rendered 106.2px with no horizontal overflow. Your build must pass the same check: no sideways scroll at 390px, wordmark fits on one line per word, clocks readable without wrapping mid-number.

## What does not exist

- No pricing, packages, or rate card anywhere. No currency symbol, no amount, no budget field in the form.
- No telephone number, no postal code that belongs to a real place, no map embed.
- No portrait photography, no team headshots, no client logo images. Clients are text wordmarks; people do not appear.
- No blog index, search, cart, account, or login on the homepage. Latest news is two cards and a link.
- No cookie banner in the captured markup, no chat widget, no newsletter popup. Do not add them.
- No dark-mode toggle. Dark sections are fixed design choices, not a theme.
- No carousel on the homepage. Work is a grid; news is two static cards.
- No reduced-motion rules in the reference. The fallbacks in §8A are additions you must implement, not behaviour you copy.
- No canvas or WebGL on the homepage despite the expertise list mentioning it as a service.

## Build

- One self-contained HTML file. Embedded CSS in the head, embedded script at the end of the body. No build step, no framework requirement.
- Animation library: a GSAP-style library with a scroll-trigger plugin is what the reference bundle contains; the free alternative is the Web Animations API plus IntersectionObserver, which is sufficient for every row in §8A. Smooth scrolling, if implemented, must be disabled under reduced motion and must never hijack keyboard scrolling.
- Films are placeholder boxes with captions and a muted-loop affordance; the modal contains a placeholder with working play and pause state. Do not hot-link any real video host.
- Clocks: compute from the visitor clock with two fixed offsets; update once per second; format hours and minutes with a colon, twenty-four-hour.
- Form: client-side only, inline confirmation, no network request.
- Accessibility: semantic landmarks (header, nav, main, section, footer), one h1 (the wordmark), visible focus mirroring hover, aria-expanded on menu and overlay toggles, Escape closes overlays, alt text on every placeholder describing its intended image.

## Verify

- Header check: fixed, 63px, inverts over dark sections at 250ms ease-out; nav has five items plus the contact pill; Menu toggle appears at or below 1023px.
- Hero check: wordmark at max(11.8rem, 14.9305555556vw) with the negative tracking and 88.7% line-height; at 390px wide there is no horizontal overflow and the wordmark is roughly 106px tall.
- Palette check: only `#ffffff`, `#262626`, `#000000`, and `#fb4d4d` plus their transparent derivatives appear in your stylesheet.
- Motion check: sample the contact button hover, a link underline (500ms, cubic-bezier(1, 0, 0, 1)), a tile hover (800ms scale and filter, cubic-bezier(0.25, 0.46, 0.45, 0.94); 400ms clip-path ease-out), and the blinking marker (400ms linear infinite). Each must match §8A within a frame.
- Overlay check: contact overlay and mobile menu open, trap focus, close on Escape, and lock body scroll. Video modal opens from the hero placeholder.
- Clock check: both readouts tick every second and differ by the fixed offset; no seconds shown.
- Content check: every name, city, client, and address is fictional; the only emails end in .example and never end a sentence; no telephone number; no amount of money in any form; every image and film is a captioned placeholder.
- Reduced-motion check: with prefers-reduced-motion set, nothing blinks, nothing parallaxes, smooth scrolling is off, overlays appear instantly, and all content is visible without scrolling animations.
