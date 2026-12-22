---
title: Briefline Studio
sourceUrl: https://abbrprojects.com/
siteType: Agency & Studio
author: tole
tags: branding, strategy, editorial, minimal, portfolio
---

# Briefline Studio

## Role

You are a senior front-end builder recreating a single-page agency homepage as a faithful, self-contained replica. Build only what this specification describes. Use semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the marquee, carousel dots, mobile menu, and reveal states. Do not add a framework, a backend, a contact form handler, analytics, or any third-party embed. Every name, client, quotation, essay title, and line of copy below is fictional placeholder content written for this replica; use it exactly as given and do not substitute real organisations or real people.

## Goal

The page presents a compact brand-design studio that sells speed without shallowness. In one long scroll it must prove four things in order: the studio has a clear point of view, respected clients trust it, its work is tangible, and its thinking is worth reading. The visual language is deliberately spare — white ground, black type, hairline rules, small mono labels, and one electric green used sparingly for hover states and dots — so that large editorial headlines and full-bleed media placeholders carry all of the drama. A visitor should be able to scan the whole offer in under a minute, yet feel that every row, rule, and label has been placed with editorial precision.

## Rules

- Fictional content only. Never introduce a real brand, publication, person, city pairing, or product name anywhere in the build.
- Media are labelled placeholder boxes. Each box states what would live there, for example "Placeholder: hero film still, two founders at a white table". Do not hotlink images and do not generate photographic assets.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate of any kind.
- No invented colour values. Use only the seven measured hex values listed in section 1, plus opacity variations of black and white.
- Type is described by character only. Use a neutral grotesque sans for headlines and body, and a plain monospace for labels, counts, and links. Do not name or load a proprietary typeface.
- Links and addresses use the reserved placeholder domain form, for example hello@briefline.example and https://briefline.example/work. Never use a real domain.
- Motion must match the Motion Table in section 8A. Where a duration is given, use it exactly; where the table says not recorded, do not invent a number.
- Keep the page usable with JavaScript disabled: all copy, rows, and links remain readable, and the marquee content is present as a static list.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Paper white `#fff` — page ground, card ground, text on black or on media.
- Ink black `#000` — headlines, body copy, rules, dots, footer ground accents.
- Pale grey `#f2f2f2` — alternating row and panel fills, idea-row hover ground.
- Mid grey `#999` — secondary labels, counts, muted metadata.
- Deep grey `#666` — supporting body copy where black would be too heavy.
- Hairline grey `#e4e4e4` — dividers, borders, inactive carousel tracks.
- Signal green `#00d719` — hover dot, active link accents, small square markers. This is the only saturated colour on the page; ration it.

No other hex values are permitted. Shadows, if any, are black at low opacity. Media placeholders may use pale grey and hairline grey fills with a centred mono caption; they must not introduce a new hue.

Type character: the primary voice is a clean, slightly condensed grotesque sans with tight letter-spacing on large headlines, regular weight for body, and medium weight only for emphasis. The secondary voice is a plain monospace, always small, often uppercase, used for navigation counts, section labels, word counts, and pill links. The scale is built on a 10px root so sizes read as a simple ladder: 12px mono labels, 14px small text, 16px body, 18px lead paragraphs, 30px sub-headlines, and 60px display headlines on wide screens. Line-height is generous for body copy at about 1.5, tighter for display at about 1.0 to 1.4, and headline lines should feel stacked rather than airy. Underlines, where used, are thin with a clear offset below the baseline.

Geometry: corners are mostly square. Pills and carousel dots are fully rounded. Circular markers are perfect circles, typically 8px. Panels that do round use a modest 12px to 16px radius. Hairlines are 1px. The layout is a full-width column with consistent side padding, generous vertical rhythm between sections, and rows separated by hairlines rather than cards with shadows.

## Header and navigation

A fixed header sits at the top, transparent over the hero and remaining legible as the page scrolls. On the left is the wordmark "Briefline" in the grotesque sans, with a small full stop or square marker. In the centre or right, four service links appear with superscript-style counts in mono: "Strategy 9", "Design 44", "Language 23", "Websites 15". The counts are part of the design, not decoration to drop; they signal a working archive. A separate "Info" link and a pill-shaped "Work With Us" call to action complete the bar. Header links fade in opacity on hover over 200ms; they do not change colour except where the green dot treatment applies. On narrow screens the service links collapse behind a menu button; opening it reveals a full-height translucent white panel with a strong backdrop blur that slides down from above the viewport over 200ms. Menu rows are large, left-aligned, and separated by hairlines. Closing returns the panel upward. The exact open and close choreography beyond that slide is not recorded, so keep it simple and do not add staggered flourishes.

## Hero

The hero opens with an oversized two-word statement stacked across the width, for example "Shorter / Timelines." set in the display size with tight leading, followed by a lead paragraph of about three lines: "Briefline is a design studio helping brands evolve on a compressed timeline. We develop clear strategies that become radically simple systems of design and language, giving clients a durable sense of identity for whatever comes next." Beneath it, a mono line reads "Founded in 2021, working from two coastal studios." A full-bleed media placeholder fills the width below the text, captioned "Placeholder: hero film, studio table, printed proofs, hands marking corrections". The hero media fades in on load; the still-image fade is 300ms and a slower film fade of 1000ms with the standard ease curve is recorded for the moving hero. Do not add a headline animation beyond a gentle fade-and-rise for entering blocks, described in the Motion Table. A small mono scroll hint may sit at the hero foot, but no bouncing arrow is specified.

## Client ticker

Directly under the hero, a horizontal ticker carries a row of fictional client names in mono uppercase, separated by small green squares or dots: "Northfield Housing", "Tidy Kitchen Co.", "Kindred Institute", "Restwell", "Signal Weekly", "Graphite Club", "Harbour Bank", "Fern Hotels". The row duplicates itself and scrolls continuously to the left in a seamless loop. The recorded loop duration is 20000ms, linear, infinite, translating the track by its own width. It must not pause on hover unless that behaviour is added as an accessibility courtesy and clearly kept subtle; the recorded behaviour is continuous motion. Respect reduced-motion preferences by stopping the loop and showing the names as a static wrapped list.

## Featured work

A section label row reads "Featured Work" on the left and a pill link "View All" on the right, the pill carrying the rolling-text hover described below. Four large project entries follow. Each entry pairs a wide media placeholder with a headline written as a plain-English outcome, for example:

- "See how we are helping Northfield Housing make renting feel fair again" — placeholder: residents outside a brick block, morning light.
- "See how we helped Tidy Kitchen Co. turn leftovers into a ritual" — placeholder: steel counter, sorted scraps, green label.
- "See how we repositioned a design institute around the idea of kindness" — placeholder: reading room, long table, soft daylight.
- "See how Restwell's new learning platform helps people sleep, gather, and make a home" — placeholder: calm bedroom, linen, bedside lamp.

Each headline is followed by a "View Project" pill link. On wide screens the entries alternate between full-width and offset widths so the column feels editorial rather than gridded; on narrow screens they stack full-width. A mini carousel variant may appear inside one entry: a row of small pill dots, 10px wide when inactive, widening on the active slide over 200ms, with a white indicator filling the active dot. Images inside entries fade from transparent to opaque over 300ms once loaded; before load they sit on pale grey so the layout never jumps.

## Services index

Four service blocks stack as full-width rows separated by hairlines. Each block has a large service name, a one-line definition, a mono list of sub-services, and a pill link to that service's work:

- Strategy — "The code that defines everything you are." Sub-services: Research, Positioning, Identity Core, Brand Architecture. Link: "View Strategy Work".
- Design — "The visual system that makes you unmistakable." Sub-services: Visual Identity, Typography, Creative Direction, Collateral. Link: "View Design Work".
- Language — "The verbal system that gives people a reason to listen." Sub-services: Naming, Brand Voice, Messaging, Copywriting. Link: "View Language Work".
- Websites — "The living interface that turns identity into experience." Sub-services: Experience Design, Information Architecture, Site Design, Site Development. Link: "View Website Work".

Rows highlight with a pale grey background on hover over 200ms. Inside a row, a small definition button and a subtitle fade in on hover over 200ms, and the row text shifts very slightly; the exact shift distance is not recorded, so keep it to a few pixels and do not exaggerate. On touch devices the subtitle and button are simply visible or reachable by tap, never hidden behind hover alone.

## Testimonials

A quiet section headed "Kind Words" presents five short quotations in a single column, each separated by a hairline, set in the lead size with the attribution in mono beneath. Fictional examples to use verbatim:

- "Working with Briefline felt like adding a second founding team. They are fast in the way growing companies actually need." — Mara Ellison, Founder, Northfield Housing.
- "Professional, responsive, and genuinely good at the work. I could not be happier with the result." — Theo Marchetti, Editor, Signal Weekly.
- "From the first meeting they understood our audience and our taste. The project was personal, and they treated it that way." — Dr. June Okafor, Founder, Restwell.
- "Give them any brief and they will land it quickly, thoroughly, and on budget. We keep coming back." — Sam Whitaker, Partner, Fieldnotes Studio.
- "A joy from start to finish. They brought clarity to a typeface our whole newsroom now loves." — Priya Nair, Creative Director, Signal Weekly.

No carousel is required here; the restraint is the point. Quotations fade in as they enter the viewport using the recorded fade pattern, with no slide or scale theatrics.

## Ideas index and essay reader

A section labelled "Briefline Ideas" with a "Share" pill link lists short essays as compact rows. Each row shows a title and a mono word count, for example "Folklore — 211 words", "Complete — 258 words", "Echolocation — 211 words", "Anomalies — 175 words", "Elsewhere — 167 words", "Aerodynamics — 188 words", "Imposter — 167 words", "Encryption — 229 words", "Quadrants — 157 words", "Light — 195 words", "Less — 195 words", "Secrets — 174 words", "Walking — 230 words". Row titles sit on white; the trailing "View" cell sits on pale grey. On hover the title cell background shifts over 300ms and the inner text translates slightly over 300ms. Selecting a row opens the essay in place or in a reading panel; one sample essay is provided in full so the reader state can be built: a reflective piece beginning "When we were kids, we shared a room with bunk beds…" and closing on the thought that efficiency is not the same as value, and inevitability is not a reason to surrender. Write the sample essay in that spirit, roughly 220 words, in the body size with a comfortable measure. The open and close transition for the reader beyond a 300ms fade is not recorded.

## Contact and footer

The closing block is the loudest moment on the page: a display headline in uppercase, "Let's Evolve Together", followed by one sentence: "Briefline borrows from nature on a compressed timeline to help brands evolve faster, compete stronger, and last longer." Two pill links follow, "Email" pointing to hello@briefline.example and "Social" pointing to https://briefline.example/social. Below, a footer row carries the wordmark again, a mono copyright line with the current year, and small links labelled "Typefaces", "Work", and "Info", each pointing to a placeholder address on the reserved domain. The footer ground stays white with a hairline above it; do not invert to a black footer, as the recorded page keeps the light ground to the end.

## §8A Motion Table

Evidence hierarchy used here: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Durations below are recorded values; anything unobserved is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero film placeholder | Opacity fade in | 1000ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Image loaded | Still images throughout | Opacity 0 to 1 | 300ms | ease |
| Block enters viewport | Headlines and paragraphs | Fade in with 10px rise | 2000ms | cubic-bezier(0, 0.84, 0.24, 1) |
| Block enters viewport | Simple fade blocks | Opacity 0 to 1 | 300ms | ease |
| Stagger | Successive entering blocks | Animation delay steps | 100ms, 200ms, 300ms, 400ms delays | not recorded |
| Continuous | Client ticker track | Translate left by own width, loop | 20000ms | linear |
| Hover | Header and nav links | Opacity fade | 200ms | ease |
| Hover | Pill link label | Rolling text, first line up, second line in | 500ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Hover | Pill link dot | Background to signal green | 500ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Hover | Service row | Background to pale grey; subtitle and button fade in | 200ms | ease |
| Hover | Idea row | Title background shift; inner text translate | 300ms | ease |
| Carousel change | Mini carousel dots | Dot width change; indicator opacity | 200ms | ease |
| Menu open/close | Mobile menu panel | Translate from above viewport | 200ms | ease |
| Pointer move | Custom cursor dot, if implemented | Opacity 300ms; transform follow 80ms | 300ms / 80ms | ease |
| Route or panel change | Page fade wrapper | Opacity crossfade | 300ms | ease |
| Scroll | Parallax or scroll-linked transforms | not recorded | not recorded | not recorded |

Notes for the builder: the long 2000ms fade-and-rise is the signature entrance; do not shorten it to a snappier value. The ticker is the only infinite animation. There is no recorded spinner, skeleton shimmer, or progress bar in the genuine design, and none should be added. A custom cursor is optional; if omitted, the native cursor must remain fully usable. All hover effects must have focus equivalents for keyboard users.

## Responsive

Two viewports were captured and verified: a wide desktop viewport at 1440 by 900 and a narrow mobile viewport at 390 by 844. The page is long in both, roughly five thousand pixels tall, and the section order is identical. Breakpoints in the stylesheet step at approximately 640px, 768px, 1024px, 1280px, and 1536px, with a specific wide-screen threshold at 1024px where hover treatments such as the green dot and rolling pill text activate. Below that threshold, hover-only reveals must not hide content. Display headlines step down from the 60px wide-screen size toward the 30px sub-headline size on narrow screens; the exact intermediate sizes are not recorded, so use a fluid clamp between those two recorded endpoints rather than inventing fixed steps. Service rows, idea rows, and testimonials stack to a single column on mobile, the header collapses to wordmark plus menu button, and pill links remain at least 44px tall as touch targets. Tablet widths between the two captured viewports were not separately verified; the layout should interpolate cleanly using the breakpoint steps above, and that interpolation is an honest extrapolation, not a recorded fact.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No newsletter capture, exit-intent modal, or chat bubble.
- No pricing table, checkout, or product grid; this is a studio homepage, not a shop.
- No blog card grid with thumbnails; essays are text rows with word counts only.
- No team headshot grid on the homepage; people appear only as testimonial attributions.
- No dark-mode toggle and no inverted footer.
- No autoplaying sound, and no video controls beyond a muted looping hero treatment represented by a placeholder.
- No search field, filter bar, or pagination on the homepage itself; filtering belongs to a separate work index that is out of scope.
- No social feed embed and no map.

## Build

Build a single page with this order: fixed header, hero, client ticker, featured work, services index, testimonials, ideas index with one readable sample essay, contact block, footer. Use semantic landmarks, a single top-level heading for the hero statement, and section headings in order. Implement the ticker by duplicating the name list in markup and animating the track; mark the duplicate as hidden from assistive technology. Implement carousel dots as real buttons with clear labels. Implement the mobile menu as a button that toggles the panel and updates its expanded state. Reveal-on-enter may use an intersection observer adding a class that runs the recorded fade-and-rise; content must be visible if the observer never fires. Placeholder media boxes keep a fixed aspect ratio so the page does not reflow, carry a centred mono caption, and include descriptive alternative text in the markup comments or aria labels. Keep total custom script small and dependency-free.

## Verify

- Header shows wordmark, four counted service links, Info, and the Work With Us pill; on mobile the menu panel slides down over 200ms.
- Hero statement, lead paragraph, founding line, and captioned media placeholder are present, with the 1000ms film fade and 300ms still-image fades.
- Ticker loops seamlessly at 20000ms linear and stops under reduced-motion settings.
- Four featured entries, four service rows, five testimonials, and thirteen idea rows appear with the fictional copy given, and the sample essay opens and closes cleanly.
- Only the seven listed hex values appear in the stylesheet; green is used sparingly for dots and hover accents.
- Pill links roll their label over 500ms with the recorded curve and show the green dot on wide screens; focus states mirror hover.
- No real brand, person, publication, or place name appears anywhere; all links use the reserved placeholder domain.
- No consent banner, pop-up, chat widget, pricing, or dark footer exists.
- At 390px wide nothing overlaps, rows stack, and touch targets are comfortable; at 1440px wide the editorial offsets and display type hold.
- With JavaScript disabled, all copy and links remain readable.
