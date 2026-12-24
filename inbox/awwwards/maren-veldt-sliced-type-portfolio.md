---
title: Maren Veldt — Sliced-Type Portfolio
sourceUrl: https://stefanvitasovic.dev/
siteType: Portfolio
author: tole
tags: portfolio, sliced-type, motion, minimal, creative-technologist
---

# Maren Veldt — Sliced-Type Portfolio

## Role

You are a senior front-end engineer and motion designer building a one-viewport portfolio homepage for a fictional creative technologist, "Maren Veldt". Every name, place, employer, credential, address, and sentence in this specification is invented for the build. Do not substitute any real person, studio, city, award body, or social profile.

## Goal

Recreate the feeling of a quiet, type-led portfolio that behaves like a printed poster coming apart and reassembling: a warm off-white canvas, near-black ink, one restrained blue accent, enormous lowercase grotesque words cut into vertical slices that slide horizontally into register, a field of thin horizontal art bars growing and collapsing behind the type, small masked line reveals for the biography and contact details, and a fixed frame of navigation, identity, and contact information around the edges. There is no scrolling story and no image gallery on this homepage; the whole composition fits one screen and its drama comes from slicing, masking, and staggered timing.

## Rules

- Build one self-contained page (semantic HTML, one style block, one script block) unless the host framework dictates otherwise. No external images, fonts, or libraries are required; the sliced type and art bars are pure DOM and CSS transforms.
- All media, if any is added, must be labelled placeholder boxes: a bordered rectangle with a centred caption such as "Placeholder — portrait, flat studio light". The reference composition itself uses no photographs on the homepage, so do not add a hero image.
- Links use fictional destinations on the `.example` domain (for example `https://marenveldt.example/projects`) and email uses `hello@marenveldt.example`. Never use a real domain.
- Do not add any cookie banner, consent dialog, newsletter popup, chat widget, or age gate. None of those exist in this design.
- Motion timings in §8A are measured values; reproduce them as written. Anything marked "not recorded" must be implemented with a tasteful default and must not be presented as measured.
- Keep the palette to the five measured colours in §1. Tints must be opacity variants of those colours, not new hues.
- Type is described by character only. Use a neutral grotesque sans stack throughout; do not embed proprietary font files and do not name a commercial typeface in visible copy.
- Accessibility: the sliced headline must have one clean accessible name (the slices are decorative duplicates and are hidden from assistive technology), visible focus rings in the blue accent, `prefers-reduced-motion` shows the finished composition immediately with no slicing, fading, or bar growth, and all links remain reachable in a logical order.

# Replica Specification

## §1 Palette and type

Measured palette (five colours, used exactly):

- Warm paper: `#f1efeb` — the page background, the light art bars, and light text where it sits on ink.
- Ink: `#252526` — primary text, the dark art bars, and hairlines at low opacity.
- Signal blue: `#066bbd` — the single accent, reserved for a minority of art bars, focus rings, and small active details. It is never a large background.
- Stone grey: `#b9b8b6` — a muted neutral for secondary bars and quiet dividers.
- Near-white: `#fcfcfc` — the two large translucent frame rectangles at the top and bottom edges, shown at reduced opacity over the paper.

Derived usage: muted text is ink at roughly 55–65% opacity; hairlines are ink at 12–20% opacity; some art bars sit at 20% or 40% opacity so the field has depth without new colours. No other hex values may appear.

Type character:

- One neutral grotesque sans family in two weights only: a medium weight for the giant headline and titles, and a bold weight for body copy, labels, navigation, and contact lines. The contrast is size, not ornament.
- Hero headline: lowercase, fluid size around 6.25vw on desktop with a floor near 2.625rem, rising to roughly 10–12vw on narrow screens; line-height about 1.3 for the stacked block as a whole, letter-spacing between −0.006em and 0. It reads as three stacked words, each word sliced.
- Section title scale (for the linked inner pages, if built): fluid size around 5.8vw on desktop with a floor near 2.625rem, up to about 10.4vw on small screens, letter-spacing about −0.02em at the large end.
- Subtitle and description label: bold, fluid size around 1.27vw with a floor near 1.125rem, line-height 1.2.
- Body copy, large: bold, fluid size around 1.04vw, floor between 0.875rem and 1.125rem depending on breakpoint, line-height 1.16, letter-spacing about −0.01em.
- Body copy, medium: bold, fluid size around 0.81vw with a floor near 0.875rem, line-height 1.12. This is the navigation, identity, and contact size.
- Body copy, small: bold, same fluid size with a floor near 0.625rem, line-height 1.0, for the quietest corner labels.
- Nothing is uppercase by default except where a label is deliberately set that way; the voice is lowercase, calm, and exact.

Layout system: a fluid column grid driven by viewport width. On small screens the grid is 4 columns with 5 gutters; on desktop it is 12 columns with 13 gutters. The gutter unit is about 1.39vw with a floor near 0.625rem, and one column is the remaining width divided evenly. The homepage itself is fixed to the viewport height (100svh where supported) with overflow hidden; the composition is arranged against this grid rather than in normal document flow.

## §2 Loading state

Before the composition settles, a plain loading state shows a single small bold word, "Loading", in medium body size on the warm paper background. While loading, the sliced headline slices gently pulse in opacity (see §8A), so the poster is faintly present rather than blank. When loading completes, the loading word fades out, the main region fades in, and the entrance choreography in §8A begins. Do not add a spinner, progress bar, percentage counter, or logo animation; the restraint is the point. Under reduced motion, skip straight to the finished composition.

## §3 Frame rectangles

Two large, very pale rectangles anchor the frame: one hanging from the top edge, offset a couple of columns from the left and about two columns wide; one rising from the bottom edge, offset further right and about one column plus a gutter wide. Both use the near-white colour at about 40% opacity, have a tall aspect ratio of roughly 1:2, ignore pointer events, and grow vertically from their anchored edge on load (transform origin at the top for the upper rectangle, at the bottom for the lower one). They are quieter than the art bars and should feel like light falling across the poster, not like panels containing content.

## §4 Art-bar field

Behind and between the headline words sits a field of thin horizontal bars, purely decorative and hidden from assistive technology.

- Each bar is absolutely positioned at a percentage top and left across the viewport. On desktop the field is constrained to the right portion of the screen, starting a few gutters in from the right edge and spanning about six columns plus six gutters; on small screens it spans the full width.
- A standard bar is about two columns plus one gutter wide, with a minimum near 200px, and very short: its height is the width divided by about 5.5, so bars read as rules or dashes rather than blocks.
- Most bars are ink. A minority are warm paper, and a smaller minority of those carry the signal blue. Some bars are widened by about a quarter and set to 20% or 40% opacity.
- Inside the light and blue bars there may be a stack of even thinner inner stripes, evenly spaced, like ruled lines inside a label. Keep these subtle.
- Bars grow and collapse vertically from their top edge (scaleY from 0), with opacity switching alongside, staggered bar by bar so the field ripples rather than switching on at once. Exact measured timing is in §8A.
- The field must never cover the navigation or contact links in a way that blocks clicks: the whole layer ignores pointer events and sits behind the text layer, with the darkest bars pushed furthest back.

## §5 Sliced headline

The headline is the centrepiece: three stacked lowercase words — the fictional name and role, for example:

maren
veldt
creative
technologist

Set the first name, surname, and role words each as their own sliced line; a four-line stack is acceptable if the role needs two lines, but keep the block left-aligned and occupying the left and centre of the viewport.

Slicing technique, which must be reproduced faithfully:

- Each word is rendered several times (about four iterations is the measured default; the hero uses more slices for the name lines, up to roughly eight). Each iteration is an absolutely positioned, overflow-hidden vertical slice of the word, offset left by its share of the total width and given an equal share of the width, with a hair of overlap so no seams show.
- Inside each slice, the full word is rendered once and translated horizontally so that only that slice's portion is visible. At rest, every slice shows exactly its portion and the word reads perfectly.
- A hidden, non-wrapping copy of the word reserves the line's width and height.
- On entrance, each slice's inner word starts displaced horizontally and slides into register, slice by slice with a small per-slice increase in both duration and delay, so the word assembles like a venetian blind being aligned. One line may repeat its slide in mirror fashion a couple of times with a pause between repeats; keep this to a single line so it feels like a signature, not a loop.
- While the page is still loading, the slices pulse in opacity in a staggered wave (see §8A). Once loaded, the pulsing stops.
- The slices are decorative: expose one accessible heading with the plain text, and hide every slice from assistive technology.

## §6 Separator and biography block

Below the headline, a short horizontal separator line in ink at low opacity, aligned to the grid, separates the name from the biography. Beside or below it, a small bold label reads "info info" — a doubled word used as a quiet graphic motif; keep the doubling, it is part of the design's dry humour.

The biography is set in subtitle-to-large body size, bold, in short lines that reveal one at a time from behind a mask (each line rises into place while fading). Fictional copy, in the same register:

"Design-led creative
technologist focusing on motion and
interactivity. Crafting award-winning
web experiences for over a decade.
Currently Lead Creative
Technologist at Northlight Works, Port Alba. MSc
in computer science and human–computer
interaction. Design jury member
since 2021."

Line breaks matter: keep lines short, ragged, and left-aligned, with the second and later lines of each sentence slightly indented in feel by the mask reveal. Do not justify the text and do not widen it into a paragraph column; it should sit as a compact block in the lower-left or centre-left of the composition, clear of the contact block.

## §7 Contact block

A compact contact block, in medium body size, bold, each line masked-revealed in sequence:

- A short availability line: "Available for freelance projects:"
- The fictional email as a mail link: `hello@marenveldt.example`
- A fictional profile line as a link: `profile/marenveldt` pointing to `https://marenveldt.example/profile`
- A year line set apart, for example "2026.", placed at the opposite corner of the block's area so the block has a quiet diagonal tension.

The contact block appears twice in spirit: once as part of the hero composition near the biography, and once anchored in the page frame (see §9) so it remains present as the visitor moves between the linked pages. On the homepage both may be visible in different corners; keep them identical in wording so the repetition reads as a system, not a mistake. Hovering a contact link may dim or shift it slightly; the exact hover treatment beyond a short opacity transition is not recorded, so keep it minimal and do not add underlines that were not there at rest if the resting state has none — a subtle opacity change is enough.

## §8 Navigation and identity

Fixed frame navigation, in medium body size, bold:

- Primary links: "Intro", "Projects", and "About", pointing to `https://marenveldt.example/`, `https://marenveldt.example/projects`, and `https://marenveldt.example/about`. The current page's link is marked active (full-strength ink; inactive links may sit slightly quieter). Links reveal from behind masks in sequence on load, with the primary group arriving after the hero text.
- An identity block, also masked-revealed, reading in stacked lines: "Maren Veldt", "Creative Technologist", "Port Alba, Caldera". This block acts as the home link.
- A small set of extra navigation items may sit opposite the primary links, revealing last; if used, keep them to short factual labels such as a discipline, a city, or a year, never marketing slogans.

There is no burger menu, no full-screen overlay, and no header bar with a background on this homepage; the navigation floats directly on the paper as part of the poster. Do not invent a mobile menu button — on small screens the same links simply reposition within the frame (see Responsive).

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured style rules, then script literals. Durations are milliseconds. "Not recorded" means the behaviour exists but no trustworthy duration was measured; use a tasteful default and do not present it as measured.

| # | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---------|---------|--------|----------|-----------------|--------|----------|
| 1 | Page load, before ready | Loading word | Fades out as the composition arrives | 500ms | 0ms | ease-out | Rendered capture |
| 2 | Page load | Main region | Fades in from transparent | 500ms | 0ms | Smooth in-out curve | Rendered capture + script literal |
| 3 | While loading | Headline slices | Opacity pulse: full, dip to near-transparent at midpoint, back to full; repeats | 1000ms per cycle, infinite | Staggered by slice position, 50ms steps from the last slice backwards, up to about 500ms | Quad-out curve, cubic-bezier(0.25, 0.46, 0.45, 0.94) | Measured style rule + rendered capture |
| 4 | Load complete | Each headline slice's inner word | Slides horizontally into register | 1250ms plus 25ms per slice index | Base delay plus 25ms per slice index | Exponential-out style curve (fast start, long settle) | Script literal |
| 5 | Load complete, one chosen line | That line's slices | Slide repeats in mirror fashion, twice, with a pause between repeats | Same as row 4 | 2000ms pause between repeats | Same as row 4 | Script literal |
| 6 | Load complete | Art bars | Grow vertically from top edge (scaleY 0 to 1), opacity switches on | 1000ms | 100ms base plus 10ms per bar | Exponential-out style curve | Script literal; rendered capture shows the staggered bar sequence |
| 7 | Art field toggling off / re-arranging | Art bars | Collapse vertically (scaleY to 0) with opacity fading | 400ms collapse; 400ms opacity fade | 1ms per bar on collapse | Exponential-out style curve for scale | Rendered capture (400ms bar events) + script literal |
| 8 | Load complete | Masked text lines (biography, contact, navigation, identity) | Rise from below a mask (from −110% offset) into place | 1500ms plus 100ms × the line's delay value | Per-line delays: biography lines step 50ms; contact block base about 400ms, then 100ms per line; navigation base about 1000ms; identity and extra items step 100ms from about 500ms; primary nav links about 250ms base | Exponential-out style curve | Script literal |
| 9 | Load complete | Masked text lines | Opacity fade accompanying the rise | 200ms | Same per-line delay as row 8 | Default | Rendered capture (200ms reveal events) + script literal |
| 10 | Masked line hiding (leaving a page) | Masked text lines | Sink back behind the mask | 750ms | 0ms | Exponential-out style curve | Script literal |
| 11 | Load complete | Top and bottom frame rectangles | Grow vertically from anchored edge (scaleY 0 to 1) | 2000ms | 150ms | Exponential-out style curve | Script literal |
| 12 | Leaving the page | Frame rectangles | Collapse vertically | 750ms | 0ms | Exponential-out style curve | Script literal |
| 13 | Hover over project links (desktop) | Project list links | Opacity transition | 200ms | 0ms | ease | Rendered capture |
| 14 | Pointer effects layer (desktop) | Small square wipe elements | Wipe keyframe sequence | 250ms | 300ms, 350ms, 400ms across three squares | ease per keyframe | Rendered capture |
| 15 | Pointer effects layer (desktop) | Effect items | Transform and visibility transitions | 200ms | 0ms | ease | Rendered capture |
| 16 | Small span transitions | Inline spans | Short transition with a custom curve | 300ms | 0ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture |
| 17 | Scroll | Whole composition | No scroll choreography: the homepage is fixed to one viewport | not recorded | — | — | Observed layout |
| 18 | Hover over navigation / contact links | Text links | Subtle opacity or position change | not recorded | — | — | Not measured; keep minimal |
| 19 | Reduced motion preference | Everything | Finished composition shown immediately; masked lines appear with no travel | 0ms | 0ms | — | Script literal (zero-duration branch) |

Notes on the choreography as a whole: the entrance is deliberately slow and overlapping — frame rectangles take a full two seconds, headline slices over a second and a quarter, masked lines a second and a half — so the poster assembles over roughly two to three seconds rather than snapping in. Preserve that patience. Do not shorten everything to a uniform 300ms; the long exponential-out settles are the signature. Equally, do not add bounce, elastic overshoot, or spring wobble anywhere: every measured curve is a smooth deceleration.

## §9 Page frame and corners

The fixed frame holds the navigation (§8), the identity block (§8), and the anchored contact block (§7) in the corners and edges of the viewport, above the art field and headline. Frame elements reveal after the hero text, so the poster appears first and the furniture second. The frame has no background, border, or shadow. On the homepage the frame and the hero contact block coexist; on inner pages (Projects, About) the same frame persists while the centre composition changes — if those pages are built, keep the frame identical and only swap the middle.

## §10 What the linked pages imply (do not build unless asked)

The navigation promises two further pages. Their existence shapes the homepage only as links: a projects index (a list of project links whose opacity responds to hover, per §8A row 13) and an about page with a very large title treatment. Do not build these pages as part of this homepage unless explicitly asked, and do not invent project names, clients, or case-study copy on the homepage itself. The homepage contains no project thumbnails, no client logos, and no testimonial.

## Responsive

Measured breakpoints: small screens up to about 767px, a medium step at 768px, desktop from 900px, with further grid refinements around 1200px and 1440px, and hover-specific styling only where the device reports a real hover capability.

- Desktop (900px and up, captured at 1440×900): 12-column grid; art field constrained to the right six columns; headline around 6.25vw; biography and contact blocks sit in the lower half with generous empty paper around them; frame navigation spread across the top and corners. The composition is one fixed viewport with no scrolling.
- Mobile (captured at 390×844): 4-column grid; art field spans the full width behind the type; headline grows to roughly 10–12vw so the name fills the width; biography lines stay short and left-aligned; contact and identity blocks stack toward the bottom of the frame; navigation links remain visible as text (no burger menu was observed). The page remains a single fixed viewport.
- Between 768px and 899px the layout transitions between the two grids; exact intermediate positioning of every block was not separately recorded, so interpolate sensibly using the same grid rules rather than inventing a third composition.
- Touch devices: hover-only effects (project-link opacity, pointer squares) simply do not occur; nothing essential may depend on hover. Tap targets for the three navigation links and contact links must remain comfortably tappable despite the small type, by padding the link boxes without changing the visual size.
- Very short viewports: allow the biography block to shrink its line spacing before anything overlaps the contact block; the headline must never collide with the navigation. If space truly runs out, hiding a few art bars is preferable to shrinking the headline below its floor size.

## What does not exist

- No hero photograph, portrait, video, or illustration on the homepage.
- No project grid, thumbnails, client logos, testimonials, statistics, or awards wall on the homepage.
- No burger menu, full-screen menu overlay, header bar, or footer in the conventional sense; only the floating frame.
- No scrollable sections, scroll indicator, marquee, carousel, accordion, tabs, modal, or form.
- No cookie banner, consent dialog, newsletter popup, chat widget, or age gate.
- No dark mode toggle, language switcher, search, or social icon row; the single profile link is plain text.
- No bounce, elastic, or springy motion; no parallax scrolling; no cursor follower beyond the small pointer-effect squares noted in §8A, which are optional decoration.

## Build

- Semantic structure: one header/nav for the frame links, one main region containing the headline (one accessible heading), biography, and contact block, and decorative layers marked aria-hidden.
- Implement the sliced headline with a small helper that, given a word and a slice count, emits the hidden sizing copy plus the slice elements, each slice clipping its inner word with the correct horizontal offset. Drive the entrance by transitioning or animating the inner words' horizontal translation with the per-slice duration and delay from §8A.
- Implement masked reveals with an overflow-hidden wrapper per line and an inner element that starts translated below the mask and transparent, then rises and fades with the timings in §8A. A single reveal component reused for biography, contact, navigation, and identity keeps the rhythm consistent.
- Generate the art-bar field from a fixed, hand-tuned list of positions (percentage top/left, variant: ink, paper, blue, faded) rather than randomness on every load, so the composition is stable and art-directed. Bars animate scaleY and opacity with the stagger in §8A.
- Use CSS custom properties for the five palette colours, the gutter unit, column count, and a small set of easing curves (quad-out for the loading pulse, an exponential-out approximation for entrances). Column width is computed from viewport width, gutter, and column count as described in §1.
- The loading state is a simple state flag: while loading, slices pulse and the loading word shows; when ready, remove the pulse, fade the loading word, and start the entrance. Do not gate the entrance on anything slower than font readiness.
- Keep everything in one file where possible; no build step, no external assets, no analytics, no third-party requests.

## Verify

- At 1440×900 and 390×844 the whole composition fits one viewport with no scrollbars and no overlap between headline, biography, contact, and navigation.
- The headline reads perfectly at rest, with no visible seams between slices, and the accessible heading text is the plain name and role exactly once.
- Entrance timings match §8A: loading fade 500ms, slice slide about 1250ms plus 25ms per slice, art bars 1000ms growing with a 10ms-per-bar stagger, masked lines rising over about 1500ms with a 200ms opacity fade, frame rectangles growing over 2000ms after a 150ms delay.
- Only the five measured hex colours appear anywhere in the code; blue is used sparingly and never as a large background.
- All links point to `.example` destinations and the email is `hello@marenveldt.example`; no real name, place, employer, or profile appears anywhere in visible copy or code comments.
- With `prefers-reduced-motion` enabled, the finished composition appears immediately with no pulsing, slicing, or bar growth, and all content is readable.
- Keyboard navigation reaches Intro, Projects, About, the identity home link, the email, and the profile link in a logical order, each with a visible blue focus ring.
- No cookie banner, popup, menu overlay, or scrollable section has been added.
