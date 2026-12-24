---
title: Verbal Circuit — Interactive Production Practice
sourceUrl: https://studiodialect.com/
siteType: Agency & Studio
author: tole
tags: interactive, dark, motion, portfolio, experimental
---

# Verbal Circuit — Interactive Production Practice

## Role

You are a front-end developer and interaction designer rebuilding a single-page homepage for a fictional interactive production practice. Treat this document as the complete specification: every colour, timing, section order, and piece of copy you need is defined here. Where this document says a value was measured, reproduce it exactly. Where it says "not recorded", do not invent a number — choose a restrained implementation that does not contradict the measured values, or leave the behaviour static.

## Goal

Build a dark, experimental, motion-heavy homepage that presents the practice as a maker of award-calibre interactive work. The page should feel like a piece of software as much as a brochure: a fixed navigation rail with live pointer coordinates, oversized uppercase headlines that resolve through a pixelated canvas treatment, a glitching hero video area, numbered capability rows, a client logo rail, and a footer with a live clock and opening status. The overall impression is confident, technical, and playful, with one acid accent colour used sparingly against charcoal and pale grey.

## Rules

- One homepage only. Do not build sub-pages; navigation items are visual links pointing to in-page anchors or placeholder routes that do not need to resolve.
- Use only the fictional brand, people, places, and copy given here. Do not substitute real company names, real client names, or real addresses.
- Email and external links must use the `.example` form given in this document.
- All imagery and video are labelled placeholder boxes or canvas treatments. Do not hotlink external media and do not use stock photography.
- Do not add a cookie banner, consent bar, newsletter popup, chat widget, or any marketing overlay. None of those belong in the build.
- Do not add sections that are not specified here: no pricing table, no testimonial carousel, no blog grid, no FAQ accordion.
- Respect `prefers-reduced-motion`: when it is set, disable the glitch, pixelation, and entrance animations and show all content in its final state immediately.
- Keep the page usable with a keyboard: the menu button, navigation links, capability rows, and footer links must be focusable with a visible focus outline in the acid accent.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven values and no other hex colours anywhere in the build:

- Charcoal ground: `#242424` — the page background, the navigation background, and the dominant surface throughout.
- Pale grey content: `#d2d2d2` — primary text, hairlines, logo marks, and icon strokes on the charcoal ground.
- Acid accent: `#dfff00` — the single highlight colour: active states, small markers, focus outlines, and brief flashes. Use it sparingly; it should never cover a large area.
- True black: `#000000` — deep wells behind the video area and the darkest overlay layer.
- White: `#ffffff` — reserved for the brightest text moments and placeholder label text on dark media boxes.
- Mid grey: `#535353` — secondary text, coordinate readouts, and muted metadata.
- Signal yellow: `#f7f737` — a rare secondary flash colour inside the glitch treatment only; do not use it for text or buttons.

Inverted blocks (where they occur) simply swap the charcoal and pale grey roles; do not introduce a new surface colour.

Typography character: a clean grotesque sans for everything, with a monospace companion for coordinates, indices, clock, and metadata. Do not name or load a proprietary typeface; use a system sans stack and a system monospace stack. Headlines are extra-bold, uppercase, tightly tracked, and set with very tight line-height (around 84–90 percent) so multi-line headlines stack like blocks. Body copy is regular weight, sentence case, comfortably leaded at about 1.5 line-height. Labels, indices, and navigation items are small, uppercase, and letter-spaced. The base font size scales with viewport width on desktop, so the whole composition grows and shrinks proportionally rather than reflowing at every step; cap the growth so text remains readable on very wide screens.

Layout character: a fixed left navigation presence, generous charcoal negative space, hairline rules separating rows, small cross/plus markers at panel corners, and bracketed indices such as `[ 01 ]`. Corner brackets that draw in around project and media panels are a recurring motif.

## §2 Fixed navigation and menu overlay

A fixed navigation layer sits above all content. On desktop it presents: the practice wordmark at the left, a live pointer-coordinate readout in monospace in the form `X : 0` / `Y : 0` that updates as the pointer moves, and a `MENU` button. The navigation background, wordmark, and menu control all enter with the measured menu-reveal animation (see §8A) rather than appearing instantly.

Activating `MENU` opens a full-screen overlay over a canvas-treated background. The overlay lists five destinations in very large uppercase type, each label duplicated in a second line directly beneath itself so a hover can roll the text upward: Home, Practice, Projects, Lab, Contact. The current destination (Home) carries the acid accent or an equivalent active marker. Hovering a destination shifts its colour and rolls the duplicated label into place using the measured 200 ms transitions. The overlay must close with the same menu button (now acting as a close control) and with the Escape key, returning focus to the menu button. The exact overlay opening duration beyond the measured menu-reveal values is not recorded; keep it consistent with the 350 ms menu-reveal timing.

Small cross markers sit at the corners of the hero panel and animate their transform in after the navigation settles (measured: 350 ms, delayed 2750 ms, ease-in). Reproduce them as thin plus signs in pale grey.

## §3 Hero

The hero fills the first viewport on the charcoal ground. Its headline, in the largest type on the page, reads:

`EXPERT DIGITAL PRODUCTION`

set across multiple stacked lines, uppercase, extra-bold, tight-tracked. The headline is rendered through a pixelated canvas treatment: on entry the letters first appear as coarse blocks and resolve into crisp type. The precise pixelation step timing is not recorded; the measured entrance that accompanies it is a rise-from-below reveal of 500 ms with a 2500 ms delay, paired with a scale pulse of 750 ms on the same delay (see §8A). Sequence the hero so the navigation settles first, then the hero graphic icons pop in, then the headline block rises and pulses once into place.

Beneath or beside the headline, a short supporting line in sentence case:

"Award-calibre motion, design and interactive experiences that connect culture, technology, and contemporary aesthetics."

Three small graphic icons accompany the hero; the middle one pops in with the measured pop-in animation (300 ms, delayed 2200 ms). Render them as simple geometric placeholder glyphs in pale grey with one acid accent detail.

A video area occupies a large panel in or directly below the hero. It is a labelled placeholder box reading `HERO FILM — PLACEHOLDER` on the true-black well, framed by corner brackets. On entry and at intervals it plays a brief glitch treatment: the measured glitch-in animation runs 100 ms ease-out on the video element, twice in quick succession during load. Implement the glitch as a short horizontal slice offset with a signal-yellow fringe, then settle. Do not autoplay sound; there is no audio at all. A small spinning loading indicator may appear inside the video well while it "loads", but it is a transient state only and must disappear once the placeholder is shown.

## §4 Intersecting culture and technology

The next section is headed, again in oversized stacked uppercase type with the pixelated canvas treatment:

`INTERSECTING CULTURE & TECHNOLOGY`

The heading may be split so that "& TECHNOLOGY" lands on its own line, and the full heading may repeat as a background echo. Body copy in two short paragraphs:

"Verbal Circuit explores how technology can shape the way people move, feel and interact. From websites to installations, we design experiences that sit comfortably at the edge of what is possible, guided by a belief in thoughtful design, meaningful experiences and a love of solving hard problems."

"Our work is grounded in research and experimentation. We help brands make sense of emerging technologies and turn them into clear, purposeful experiences that stay with people. Everything we create is built in close collaboration with our clients and agency partners, working together to bring ideas to life with clarity and intention."

A prominent link labelled `ALL PROJECTS` (duplicated label, rolling on hover like the menu items) sits with this section. Project and media panels in this area are labelled placeholder boxes framed by corner brackets that fade in (measured: corner fade-in 300 ms delayed 400 ms, label fade-in 200 ms delayed 750 ms). Each placeholder label names its fictional project, for example `PROJECT — LANTERN FESTIVAL`, `PROJECT — ORBITAL RETAIL`, `PROJECT — TIDAL ARCHIVE`. Hovering a panel widens its padding and shifts its background and label opacity with the measured 200 ms transitions, so panels feel like they breathe open under the pointer.

## §5 Capabilities

A section headed `CAPABILITIES` in the label style, followed by five full-width rows separated by hairlines. Each row pairs a large capability name with a bracketed monospace index on the right:

- Experience Strategy & Design — `[ 01 ]`
- 3D Visualisation — `[ 02 ]`
- Rapid Concept Prototyping — `[ 03 ]`
- Motion & Production — `[ 04 ]`
- Website & App Experience — `[ 05 ]`

Rows respond to hover with the measured 200 ms ease transitions on colour, background, and horizontal padding, and the index or a small marker takes the acid accent. Rows are links or buttons but lead nowhere functional on this single page; keep them focusable. Below the list, a call to action labelled `START A PROJECT` with the duplicated rolling-label treatment.

## §6 Approach and logo rail

A quieter section headed in sentence case:

"art, technology, experience."

followed by two paragraphs:

"Our approach sits where creativity and technical imagination meet. We explore emerging technologies with a practical, artistic eye, shaping them into experiences that feel human and memorable."

"Our curiosity is what keeps our work moving forward. It pushes us to stay close to new ideas, new tools and new ways of seeing. It keeps our aesthetics evolving and our technical approach sharp. It is the energy that ensures every project feels considered and ready for the world it is going into."

A link labelled `The Practice` (duplicated, rolling on hover) and a playful secondary link `Let's Play` accompany this section. A horizontal rail of client logos follows: twelve labelled placeholder boxes in pale grey on charcoal, each containing a fictional wordmark such as `NORTHWIND`, `HELIX`, `MARLOWE`, `KESTREL`, `ONYX`, `FIELDNOTE`, `ARCADIA`, `PULSE`, `VERDANT`, `HALCYON`, `MERIDIAN`, `COPPERLINE`. Logos sit at reduced opacity and come to full opacity on hover over 200 ms. The rail does not auto-scroll at any recorded speed; keep it static or allow manual horizontal scroll, and mark any auto-scroll timing as not recorded rather than inventing one.

## §7 Footer

The footer returns to the charcoal ground with hairline separation. It contains, in a loose grid:

- A headquarters block: `VERBAL CIRCUIT HQ`, a live clock in monospace `HH:MM` format, an `OPEN` status marker with an acid dot, and the fictional address `14 Lantern Yard, Northmere, NM4 2QT`.
- A very large contact headline, uppercase and stacked: `HELLO@ VERBALCIRCUIT.EXAMPLE` as a mail link to `hello@verbalcircuit.example`, with the tagline "let's create the new & next" in sentence case nearby.
- A `FIND US` block repeating the fictional address.
- An `INTERNAL` link column: home, about us, projects, lab, contact, easter egg, privacy policy.
- An `EXTERNAL` link column: Instagram and LinkedIn, pointing to `https://social.example/verbalcircuit` style placeholder destinations.
- A closing line: `© Verbal Circuit 2025 — all rights reserved`.

The clock updates once per minute. The open/closed status logic beyond showing `OPEN` is not recorded; showing a static `OPEN` with a live clock is acceptable.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not listed here was not observed and is "not recorded" — do not invent millisecond values for it. Loader, spinner, and consent-related artifacts are excluded from this table and from the build.

| Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | Navigation background, wordmark, menu control | Menu reveal (fade/rise into place) | 350 ms | 2250 ms | ease-in-out |
| Page load | Hero graphic icon (middle) | Pop-in scale | 300 ms | 2200 ms | ease |
| Page load | Hero headline block | Rise from below reveal | 500 ms | 2500 ms | ease-in |
| Page load | Hero headline block | Scale pulse paired with the reveal | 750 ms | 2500 ms | cubic-bezier(0.175, 0.885, 0.42, 1.275) |
| Page load | Hero corner cross markers | Transform in | 350 ms | 2750 ms | ease-in |
| Page load / interval | Hero video panel | Glitch-in slice offset, fired twice in quick succession | 100 ms | 0 ms | ease-out |
| Scroll into view | Project/media panel corner brackets | Corner fade-in | 300 ms | 400 ms | linear |
| Scroll into view | Project/media panel label | Label fade-in | 200 ms | 750 ms | ease-in |
| Hover | Links, menu items, logo marks | Opacity change | 200 ms | 0 ms | ease |
| Hover | Links and capability rows | Colour change | 200 ms | 0 ms | ease |
| Hover | Panels and rows | Background colour change | 200 ms | 0 ms | ease |
| Hover | Panels and rows | Padding expansion on all sides | 200 ms | 0 ms | ease |
| Hover | Panels | Width change | 200 ms | 0 ms | ease |
| Hover | Interactive elements (frequent, small) | Transform nudge | 100 ms | 0 ms | ease-out |
| Hover | Interactive elements | Transform shift | 200 ms | 0 ms | ease-out |
| State change | Generic reveal elements | Opacity fade | 250 ms | 2500 ms on load sequence | ease-in |
| State change | Generic reveal elements | Opacity fade | 400 ms | 0 ms | ease-out |
| Stylesheet-defined | Large panel transitions | All-property transition | 500 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Stylesheet-defined | Transform/opacity pairs | Paired fade and shift | 400 ms | 0 ms | ease-out |

Script-literal timings also present in the page's code, as secondary evidence for scroll-driven sequences: durations of 250 ms, 300 ms, 400 ms, and 600 ms with power-style easings (accelerating in, decelerating out, and one overshoot "back out" ease). Use these only for scroll-triggered headline and panel choreography where no rendered value above applies, and do not present them as separately measured.

Not recorded: pixelation step timing for the canvas headlines, menu overlay open/close duration beyond the menu-reveal values, logo rail auto-scroll speed, custom cursor behaviour beyond the coordinate readout, page-transition timing between routes, and all mobile-specific animation timing.

## Responsive

Measured stylesheet breakpoints are 1280 px and 768 px. Desktop evidence is the primary basis for this specification: at 1440×900 the page is a long single column (roughly 6200 px tall) with the fixed navigation, oversized viewport-scaled headlines, and full-width capability rows described above.

Below 1280 px, reduce headline scale and panel padding proportionally. Below 768 px, stack the footer grid into one column, let capability rows wrap so the bracketed index sits beneath the name, shrink the menu overlay type so all five destinations fit without scrolling, and keep the coordinate readout hidden if it crowds the wordmark (pointer coordinates are a desktop conceit). Headline type should remain uppercase, extra-bold, and tight-tracked at every size, and the acid accent must stay sparing.

Honest limit: mobile rendering was not captured successfully for this specification, so exact mobile layout, ordering changes, and animation timing on small screens are not recorded. The 768 px behaviour above is a faithful extrapolation from the measured breakpoints, not an observed layout. Do not claim pixel-level mobile fidelity.

## What does not exist

- No cookie or consent banner, and no accept/decline controls of any kind.
- No newsletter signup, popup, chat widget, or marketing overlay.
- No pricing, plans, or checkout.
- No testimonials, ratings, or review scores.
- No blog, news list, or article cards.
- No search box or filtering UI.
- No real client logos, real photography, or real video; placeholders only.
- No light-mode toggle; the charcoal ground is constant, with only the specified inverted blocks.
- No audio, and no sound-on-autoplay behaviour.

## Build

Build a single static page (semantic HTML, CSS, and vanilla JavaScript are sufficient; a component framework is optional). Structure it as: fixed navigation layer, menu overlay, hero, intersecting-culture section with project panels, capabilities, approach with logo rail, footer. Implement the pixelated headline treatment with a canvas per headline that draws the text, downsamples it in steps, and resolves to crisp type, falling back to plain styled text when canvas is unavailable or reduced motion is preferred. Implement the coordinate readout, live clock, menu overlay with focus management, rolling duplicated labels, corner-bracket panels, and the glitch treatment in script. Use only the seven palette values in §1, a system sans and monospace stack, and the exact timings in §8A. All media are labelled placeholder boxes; all links use `.example` destinations or in-page anchors.

## Verify

- Palette audit: search the built CSS for hex values; only the seven values in §1 appear.
- Copy audit: the fictional brand, address, email, project names, and logo wordmarks match this document; no real company, client, or place names appear.
- Motion audit: menu reveal, hero pop-in, headline reveal and pulse, corner crosses, glitch, panel corner/label fade-ins, and hover transitions match the §8A durations, delays, and easings; nothing unlisted carries an invented timing claim.
- Interaction audit: menu opens, closes with button and Escape, and returns focus; coordinate readout updates on pointer move; clock shows current time; capability rows and footer links are keyboard-focusable with a visible acid focus outline.
- Absence audit: no consent banner, popup, pricing, testimonials, blog, or search UI exists in the build.
- Responsive audit: layout holds at 1440×900, adapts at 1280 px, and stacks cleanly at 390×844 without horizontal scrolling, with the mobile caveat in the Responsive section understood.
- Reduced-motion audit: with `prefers-reduced-motion` set, all content is visible immediately with no glitch, pixelation, or entrance animation.
