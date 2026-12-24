---
title: Lumenform Volumetric Studio
sourceUrl: https://www.wearekaleida.com/
siteType: Agency & Studio
author: tole
tags: volumetric, experiential, dark, portfolio, motion
---

# Lumenform Volumetric Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional volumetric-experience studio. You care about typographic scale, a strict column grid, near-black surfaces, and slow, confident reveals. You write semantic, accessible markup, you keep every animation on transform, opacity, clip-path, or mask where possible, and you never invent a timing you were not given: where this specification says "not recorded", you either omit the motion or use a plain fade and label it as your own choice in a code comment.

## Goal

Build one long, dark, editorial homepage for "Lumenform", a fictional studio that stages volumetric light figures, anamorphic screen illusions, and real-time digital doubles for launches and live broadcasts. The page must feel like a showreel that happens to be readable: an oversized opening statement over moving imagery, a short manifesto, a grid of six fictional case studies, a real-time-pipeline section, a services statement, a global-offices section with a dotted world map, a client-logo marquee, a full-bleed closing call to action, and a dense footer. All brand names, people, projects, cities' addresses, phone numbers, and copy in this specification are fictional placeholders; replace nothing with real-world names.

## Rules

- Fictional content only. Every project, client, address, and contact detail below is invented. Email addresses use the `.example` suffix only, for example `hello@lumenform.example`. Never use a real domain for mail or outbound links; social links point to `#` with an aria-label naming the network.
- Media are labelled placeholder boxes, never hotlinked assets. Each placeholder carries a visible label such as `[VIDEO PLACEHOLDER — volumetric figure turning in dark space, muted loop]` and a fixed aspect ratio so layout never shifts when real media is dropped in.
- No cookie banner, no consent dialog, no marketing popup, no newsletter modal, and no age gate anywhere in the build.
- No prices, no checkout, no login, no search. This is a portfolio and enquiry page, not a product.
- Motion timings come only from the motion table in §8A. Do not add parallax libraries, scroll-jacking, or a global custom cursor; none of those behaviours is specified. The single pointer-following project label in §8A row 15 is the only exception.
- Respect `prefers-reduced-motion`: disable the marquee, character staggers, and mask reveals, and show final states immediately.
- Keep text selectable and links focusable with a visible focus ring in the electric violet accent. Decorative plus-sign marks and the dotted map are `aria-hidden`.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Near-black page ground: `#000`
- Raised dark panel: `#0e0e0e`
- Primary text on dark: `#fff`
- Pale panel / reversed text ground: `#f2f2f2`
- Muted mid grey for secondary labels: `#999`
- Electric violet accent, used sparingly for links, focus, and one highlighted word: `#4b00ff`
- Vermillion accent, used even more sparingly for a single marker or index numeral: `#ff3500`

Everything else is a tint or alpha of those seven. Hairlines are white at low alpha; image overlays are black at roughly sixty percent alpha at the foot of a card, fading to transparent. Do not introduce a second brand hue, gradients between the violet and the vermillion, or coloured shadows. The overall impression is a black room lit by screens: most of the page is `#000` and `#0e0e0e`, type is white, and colour appears in the placeholder imagery descriptions and in tiny accent marks, not in large flat fields. One pale section may invert to `#f2f2f2` with black type to break the darkness before the closing call to action; if you invert, keep the same grid and type sizes so the rhythm does not change.

Type character: a clean humanist-grotesque sans with open apertures, even stroke, and tabular-feeling numerals, paired with a plain monospace for index numbers, coordinates, and small labels. Do not name or load a proprietary typeface; use a system sans stack and a system mono stack. The scale is a strict modular ramp: body text sits at 1rem with a tight 1.225 line-height, and each heading step multiplies by 1.25, so small labels fall below body size and display lines climb quickly. The largest display line is viewport-driven, roughly eight percent of viewport width on desktop and larger relative to width on small screens, set in a regular weight rather than bold, with tight letter-spacing and a line-height close to 1. Headings are sentence case, not uppercase, except tiny mono labels which are uppercase with wide tracking. Body copy is short, declarative, and left-aligned; long paragraphs are rare and never justified. Numerals in counts and years use the mono face or tabular figures so columns of metadata line up.

Grid: a fine column system with a very small gutter (about 0.4rem) and page margins that grow from one gutter on small screens to four gutters on desktop. Six columns on small screens, fourteen on desktop, with content often spanning an offset subset rather than the full width, leaving deliberate empty columns on the left. Section spacing is generous and uneven: a manifesto block may sit close under the hero while the work grid gets a full viewport of air before it. Alignment is always to the grid; nothing is centre-aligned except the closing call-to-action lines and the logo marquee.

## §2 Fixed header

A fixed header spans the top of the viewport, transparent over the hero, with pointer events only on its interactive children. Left: the fictional wordmark "Lumenform" preceded by a small square glyph, roughly two lines tall, built from four triangular facets. On hover or focus of the logo link, a black square behind the glyph scales in horizontally from the left over 600ms while the wordmark shifts slightly; the exact rendered behaviour of the wordmark shift is not recorded, so keep it to the measured scale and translate transitions in §8A. Right: a compact cluster with a "Say Hello" pill link and a menu button labelled "menu" with a plus sign. The menu button opens a full-screen overlay (see §3). A row of small plus signs may run along a grid line under the header as decoration; they are static, low-contrast, and hidden from assistive technology. The header never gains a solid background bar, shadow, or border on scroll in this specification; if legibility over pale sections is a problem, use `mix-blend-mode: difference` on the header contents instead of adding a bar.

## §3 Menu overlay

Activating the menu button opens a full-viewport near-black overlay. Primary links, large and sentence case, in this order: Work, Services, About, Say Hello. Secondary links, smaller: Live Doubles, Lightfield Network, plus social links labelled LinkedIn, Vimeo, X, and Instagram pointing to `#`. Each primary link's characters reveal with the staggered character fade described in §8A (37.5ms per character index, 1200ms per character). A close control sits where the menu button was, labelled "close menu" for assistive technology. Focus moves to the first link on open, is trapped inside the overlay, and returns to the menu button on close; Escape closes. The overlay background transition duration is not recorded; use the 600ms house transition for opacity and do not slide the panel.

## §4 Hero — opening statement

The first viewport is a full-bleed moving-image stage. Background: `[VIDEO PLACEHOLDER — slow volumetric figure made of light points rotating against black, muted, looping, with a faint film-grain overlay]`. A second, subtler layer may render the same figure as coarse ASCII-like blocks at low opacity; if you include it, keep it decorative and pause it under reduced motion. Over this, low and left, the single `h1` reads "Making light stand still." in the largest display size, regular weight, white, wrapping to two or three lines. Above or beside it, a mono micro-label reads "Volumetric experiences — est. 2016" with the year as a fictional detail. Under the headline, one short paragraph: "Lumenform is an award-winning studio specialising in volumetric figures and immersive light installations for launches, broadcasts, and public screens." A scroll cue, a small plus sign and the word "Scroll", sits at the bottom edge. Headline characters or lines reveal on load with the staggered fade from §8A; the hero video itself cross-fades in over 900ms. Nothing in the hero is a button except the header controls; do not add a hero call-to-action pill.

## §5 Manifesto — live first

A text-led section on black. A mono eyebrow reads "01 — Principle". The heading, at the second display size, reads "We do it live". Body copy in two short columns or one narrow column offset to the right of the grid: "Our guiding principle is simple: anything worth staging must look astonishing in the room and on camera. Plenty of installations photograph well. Ours hold up in person, on broadcast cameras, and on a phone held at arm's length — which is why audiences film them, share them, and queue to see them again." Below, an oversized line, larger than the heading, reads "Reach (+) Resonance", with the parenthesised plus set in the mono face and the vermillion accent used on the plus only. A final short line: "Everything we make is built to be looked at twice." Reveal behaviour: heading and body fade and rise together over 900ms when the section enters the viewport; the oversized line's characters stagger at 37.5ms per index. The trigger threshold is not recorded; use a plain intersection observer with a modest root margin.

## §6 Selected work grid

Eyebrow: "02 — Selected work", with a "View All" link at the right of the same row and a small mono count such as "(6)" beside it. Six fictional project cards in a grid: two columns on desktop with alternating vertical offsets so the second column starts lower, one column on small screens. Each card contains, top to bottom: `[IMAGE PLACEHOLDER — still from the installation, 4:3, dark scene with a bright volumetric subject]`, a "View project →" micro-link that appears or underlines on hover, the project title in a mid heading size, and a metadata row in mono: fictional client, format, and year. The six fictional projects are:

1. "Starfall Premiere" — Northlight Pictures — Anamorphic Screen — 2026
2. "Signal Garden" — Fernway Mobile — Public Screen 3D — 2025
3. "Orbit Unpacked" — Halcyon Devices — Launch Stage — 2025
4. "Ember Realm II" — Vantix Games — Volumetric Figure — 2024
5. "Monday Night Circuit" — Circuit Sports Network — Broadcast Illusion — 2025
6. "Velocity Cube" — Arcline Motors — Anamorphic Cube — 2026

Card media reveal with a mask-and-scale treatment: the placeholder scales down from slightly enlarged while a mask grows, over 1200ms, with opacity completing faster at 600ms, per §8A. On hover, the media scales a small amount over 600ms and the "View project →" label slides in; the exact hover scale factor is not recorded, so keep it subtle and do not move the card itself. Cards are links in full, with the title as the accessible name. Do not add filtering, sorting, or a load-more control; "View All" is a plain link to `#`.

## §7 Real-time doubles and services

Two stacked statements. First, eyebrow "03 — Live doubles", heading "A leading real-time studio for digital recreations", body: "Alongside our stage work, we build real-time digital doubles and live pipelines that let a performer appear in two cities at once, answer questions, and hold eye contact with a crowd." A text link "Live doubles →" follows. A wide placeholder sits beside or below: `[VIDEO PLACEHOLDER — digital double of a presenter gesturing inside a glass volume, audience silhouettes in foreground]`. Second, eyebrow "04 — Services", heading "We can handle everything. Yes, everything.", body listing the fictional specialisms in one sentence: "Volumetric capture, LED volume design, real-time engines, lighting, stage architecture, projection, sound, and visual effects — one team from first sketch to final cue." Link: "Our services →". The two statements may share one section with a hairline between them. Reveals follow the house pattern: 900ms fade-and-rise for text blocks, 1200ms mask reveal for the wide placeholder. Any pinned or scroll-scrubbed sequence is not recorded; do not pin these sections.

## §8 Global offices, trusted-by marquee, and closing call to action

Offices block: eyebrow "05 — Worldwide", heading "We operate globally", body: "Productions on four continents, with permanent studios in Port Sable, Kingsmere, and Alderport, and a fourth opening soon in Solano Bay." All four place names are fictional. Behind or beside the text, `[IMAGE PLACEHOLDER — dotted world map in dark grey on black, studio cities marked with small violet dots]`, decorative, with a text alternative listing the four fictional cities. A "Contacts →" link follows. City names may also appear as a mono row with coordinates invented for the fiction, for example "Port Sable 51.50° N" style labels, clearly part of the invented content.

Trusted-by block: heading "Trusted by the bold", one line "We are trusted by some of the world's most recognisable fictional brands." Then a horizontal marquee of fictional client wordmarks as text only — Northlight, Fernway, Halcyon, Vantix, Arcline, Circuit, Solano Air, Brightmere — set in a mid heading size, separated by plus signs, scrolling continuously. The marquee loop is measured at 32 seconds, linear, infinite, translating a duplicated track; duplicate the list once for a seamless loop and mark the duplicate `aria-hidden`. Pause the marquee on hover and under reduced motion. No logo images.

Closing call to action: a full-bleed video section, `[VIDEO PLACEHOLDER — crowd looking up at a towering figure of light above a city square at night, muted loop]`, with three centred lines over it: a small line "Where scale, light, and presence collide.", a display line "Designed to captivate a crowd", and a final line "Leave a mark." followed by a "Start here →" pill link. Text over video sits on a black alpha scrim at the foot of the section. The display line reveals with the character stagger; the pill uses the measured button transitions in §8A (background and scale at 600ms, label slide at 300ms).

## §8A Motion Table

Evidence priority used for this table: rendered capture events first, then measured stylesheet values, then script literals. Anything not observed is written as "not recorded" and must not be given an invented millisecond value. Loader, spinner, and consent-related artifacts are excluded from the genuine counts and are not part of the design.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Hero headline characters | Translate rise with fade, staggered per character and per word | 1200ms per character, 37.5ms stagger per index | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet keyframes and delay calc |
| 2 | Page load | Hero background media | Opacity fade in | 900ms | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet transition |
| 3 | Scroll into view | Section headings and body blocks | Fade plus small rise (translate) | 900ms | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet transition |
| 4 | Scroll into view | Project card media | Mask grows while media scales down; opacity completes sooner | 1200ms mask and scale, 600ms opacity | cubic-bezier(0.22, 0.31, 0, 1) for mask/scale; cubic-bezier(0.5, 0, 0.3, 1) for opacity | Measured stylesheet transition |
| 5 | Scroll into view | Wide media placeholders | Clip-path reveal | 1200ms to 1500ms depending on block | cubic-bezier(0.69, 0, 0, 1) | Measured stylesheet transition |
| 6 | Hover / focus | Logo glyph backing square | Horizontal scale in from left | 600ms | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet transition |
| 7 | Hover / focus | Buttons and pills | Background colour change and slight scale | 600ms background, 300ms to 600ms scale | cubic-bezier(0.22, 0.31, 0, 1); fast variant cubic-bezier(0, 0.81, 0.35, 1) | Measured stylesheet transition |
| 8 | Hover | Project card media and "View project" label | Media scale; label translate and fade | 600ms media; 300ms label | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet transition |
| 9 | Continuous | Client wordmark marquee | Horizontal translate of duplicated track, looping | 32000ms per loop | linear | Measured stylesheet keyframes |
| 10 | Menu open | Overlay primary links | Character translate-and-fade stagger | 1200ms per character, 37.5ms stagger | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet keyframes |
| 11 | Scroll into view | Oversized manifesto line | Character translate-and-fade stagger | 1200ms per character, 37.5ms stagger | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet keyframes |
| 12 | Hover | Text links with arrow | Arrow translate | 300ms | cubic-bezier(0.22, 0.31, 0, 1) | Measured stylesheet transition |
| 13 | Page load | Secondary hero elements | Delayed fade | 1800ms opacity on one element; 3000ms background colour drift on one element | cubic-bezier(0.22, 0.31, 0, 1); cubic-bezier(0, 0.81, 0.35, 1) | Measured stylesheet transition |
| 14 | Scroll | Parallax on hero or cards | Not recorded | Not recorded | Not recorded | Not observed; do not implement |
| 15 | Hover over a project card (desktop) | Floating project-name label that follows the pointer area | Translate 600ms; opacity 300ms | cubic-bezier(0.22, 0.31, 0, 1) translate; cubic-bezier(0, 0.81, 0.35, 1) opacity | Rendered capture events on the project-cursor element |
| 16 | Scroll | Pinned / scroll-scrubbed sequences | Not recorded | Not recorded | Not recorded | Not observed; do not implement |

Rendered-capture note: both viewports produced genuine motion events well above zero (desktop raw event count in the low thousands, mobile in the low hundreds, after excluding a repeating loader-symbol animation from the genuine total). The dominant rendered durations were 300ms, 600ms, 900ms, 1200ms, 1500ms, and 1800ms, with the house cubic-bezier(0.22, 0.31, 0, 1) curve on most events, matching the stylesheet ladder above. Split-word and split-character elements translated over 1200ms; video surfaces faded over 1200ms to 1800ms; placeholder masks ran 600ms to 1200ms. No consent or cookie control was clicked during capture, and no such element is part of this design.

House easing summary for implementers: the default curve is cubic-bezier(0.22, 0.31, 0, 1), a long soft landing used for almost every reveal; the "in" curve cubic-bezier(0.69, 0, 0, 1) is reserved for clip and mask reveals that should start slowly; the fast curve cubic-bezier(0, 0.81, 0.35, 1) is for small interactive responses; the smooth curve cubic-bezier(0.5, 0, 0.3, 1) pairs with opacity inside mask reveals. Durations cluster at 300ms, 600ms, 900ms, 1200ms, and 1500ms. Keep to that ladder.

## §9 Footer

A dense footer on `#0e0e0e` or black with a hairline top border. Top row: an oversized line "Imagine more" at display size, and a "Say Hello +" pill link. Middle columns: primary nav (Work, Services, About, Say Hello), secondary nav (Live Doubles, Lightfield Network), and social links (LinkedIn, Vimeo, X, Instagram) as text links to `#`. Address columns for the four fictional studios, each with invented street lines, for example "Port Sable — 14 Lantern Yard, Port Sable PS1 4QT", "Kingsmere — 8 Meridian Court, Kingsmere KM2 7AB", "Alderport — 221 Harbourline Road, Alderport AL9 3CD", and "Solano Bay — opening soon". Contact column: "General enquiries — hello@lumenform.example", "New business — commissions@lumenform.example", and two fictional phone numbers in a clearly invented range, for example +44 20 7946 0100 and +1 213 555 0140. Bottom row: "© 2026 Lumenform Studio Ltd", links labelled Privacy Policy, Cookie Policy, and Sustainability Statement pointing to `#`, and a credit line "Site by Studio Fictional". A giant cropped wordmark "Lumenform" may run along the very bottom edge, partially cut off, in dark grey; it is decorative. No newsletter form, no back-to-top button.

## Responsive

Breakpoints are built around a single main threshold at 1024px: at and above it, the fourteen-column grid, two-column work grid with offsets, and multi-column footer apply; below it, a six-column grid, single-column stacking, and full-width cards apply. Display type is viewport-relative, so headlines shrink fluidly rather than stepping. The header keeps logo left and menu cluster right at every width; the "Say Hello" pill may drop its label to "Hello" or hide below the smallest widths, but the menu button always remains. Project metadata rows wrap under the title on narrow screens. The marquee keeps its 32-second loop at all widths. Footer columns stack in source order: oversized line, nav, addresses, contacts, legal row. Touch targets stay at least 44px tall. Both a 1440×900 desktop capture and a 390×844 mobile capture completed and produced genuine motion events, so the stacked mobile layout and the offset desktop grid are both specified from observation rather than guesswork. Exact intermediate widths between 390px and 1024px were not separately verified; the single 1024px threshold governs them.

## What does not exist

- No cookie or consent banner, preferences dialog, or marketing popup.
- No e-commerce: no prices, cart, checkout, or product pages.
- No accounts, login, search, filters, or sorting on the work grid.
- No blog, news list, or article templates; this is one homepage.
- No contact form; enquiries are mail links only.
- No global custom cursor, magnetic buttons, parallax, or scroll-jacking, per the motion table; the only pointer-following element is the project-name label in row 15, and it must never hide the native cursor.
- No light theme or theme toggle; the single pale section, if used, is a fixed inversion.
- No real client logos, real project stills, or real addresses; every name and place is fictional and every medium is a labelled placeholder.

## Build

Build a single static page with semantic landmarks: `header`, `nav` inside the overlay, `main` with one `section` per numbered block above, and `footer`. Use CSS custom properties for the seven palette values, the four easing curves, the duration ladder, the modular type scale (1.25 step from a 1rem base), and the grid (six columns below 1024px, fourteen at and above, 0.4rem gutter). Implement reveals with one intersection observer adding a class; transitions live in CSS so the timings in §8A are auditable in one place. Character staggering: split only the specified display lines into per-character spans with an index custom property, keep the full string in an aria-label on the parent, and mark the spans `aria-hidden`. The marquee is a duplicated list translating on the X axis over 32000ms linear infinite, paused on hover and under reduced motion. Placeholder media are `div` elements with role `img`, an aria-label repeating the placeholder description, a dark panel background, a dashed hairline border, and the visible label centred in mono type. Videos, if real files are later supplied, must be muted, looping, `playsinline`, and paused when off-screen or under reduced motion. No JavaScript framework is required; vanilla script for the menu overlay, the observer, and the character splitter is enough. Keep total script small and dependency-free.

## Verify

- Header block matches the required fields exactly, and the title in the header matches the page `h1` brand.
- Exactly seven distinct hex values appear in the stylesheet, matching §1.
- Every duration and easing in CSS appears in the §8A table; no invented millisecond values, and "not recorded" behaviours are absent.
- At 1440×900 and 390×844 the layout holds: no horizontal scroll, headline wraps cleanly, work grid offsets only on desktop, footer stacks on mobile.
- Menu overlay traps focus, closes on Escape, and returns focus to the menu button.
- With reduced motion enabled, marquee and staggers are off and all content is visible without scrolling animations.
- All email addresses end in `.example`; all other outbound links are `#` or mail links; no real brand, client, or place names anywhere.
- Placeholder boxes keep their aspect ratios and labels at both viewports, and no layout shift occurs as sections reveal.
- No cookie banner, popup, form, price, or login appears at any width.
