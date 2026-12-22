---
title: Borrowed Hours Lab — Work Life, Simplified
sourceUrl: https://loumi.tech
siteType: Business & Services
author: tole
tags: scroll-storytelling, research-studio, glassmorphism, lilac, pinned-sections
---

# Borrowed Hours Lab — Work Life, Simplified

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional work-research studio. You care about restraint: one idea per screen, generous whitespace, a single accent colour, and scroll choreography that feels like turning the pages of a quiet report rather than riding a rollercoaster. Every animation you ship must be tied to a measured timing in the motion table below; where a timing is marked "not recorded", use a plain fade or no motion at all instead of inventing a number.

## Goal

Recreate a long, scroll-driven homepage for "Borrowed Hours Lab", a fictional studio that researches where companies lose time between decisions, teams and tools, and builds systems that win those hours back. The page is one continuous argument in five movements: a "time bubble" hero the visitor scrolls through to burst, three research fields, a four-step working method on a deep-violet ground, an evidence-and-numbers passage, and a short insights index, closing with a dark call-to-action footer. The visitor should finish with one feeling — calm clarity — and one obvious next step: a "Get in touch" pill.

## Rules

- Fictional brand, copy, people, dates and numbers only. No real company, product or place names anywhere. Contact links use `.example` addresses only (for example `hello@borrowed-hours.example`); never use a real domain.
- No cookie banner, consent bar, newsletter pop-up or chat widget is replicated, even if a reference page shows one. The build contains zero consent UI.
- Media are labelled placeholder boxes (for example `[Placeholder: line diagram of a decision queue]`) with the correct aspect ratio and corner radius. No stock photos, no generated imagery, no external image URLs.
- Colour comes only from the measured palette in §1 — at most the seven hex values listed there. Everything else is described in words (opacity steps of those colours are allowed).
- Type is described by character, not by proprietary font name: a neutral humanist sans for almost everything, and an elegant italic serif used for exactly one swapped word per headline.
- Motion timings come only from §8A. Scroll-scrubbed sequences are driven by scroll progress, not by timers; their durations are therefore "not recorded" as milliseconds and must not be given invented values.
- Respect `prefers-reduced-motion`: pinned sequences collapse to static stacked content, the rotating film edge stops, and reveals become instant.
- The page must work with JavaScript disabled as a readable stacked document; scroll choreography is an enhancement layered on top.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Paper: `#fcfcfe` — near-white with a cool violet cast; the light ground and the text colour on dark grounds.
- Ink: `#1e201f` — soft near-black; headings and primary text on light ground, and the dark pill/button fill.
- Ink-soft: `#5c566a` — muted violet-grey; body copy, captions and resting nav links on light ground.
- Lilac: `#b9a7f0` — the single accent; bubble tint, diagram strokes at full strength, small highlights. A deeper lilac for diagram accents is described in words only and derived by darkening this value.
- Deep violet ground: `#1a0e32` — the dark sections' background.
- Raised violet surface: `#22163c` — cards and panels sitting on the deep violet ground.
- Hairline: `#e6e3ea` — borders and dividers on light ground; on dark ground use a low-opacity step of the lilac instead.

Type character: a clean, slightly warm humanist sans (light 300, regular 400, medium 500) carries the whole page; an old-style italic serif appears only as a one-word substitution inside headlines (see the word-swap device below). A system monospace is reserved for tiny labels if needed. Measured scale: display/headline level one is 3.5rem on desktop with 3.75rem line-height, −0.04em tracking, weight 400; on small screens it steps down to 2.375rem/2.625rem. Level two is 2rem/2.25rem, −0.025em, weight 500 (1.5rem/1.875rem on small screens). Level three is 1.375rem/1.75rem, weight 500 (1.25rem/1.625rem small). Body is 1.0625rem/1.75rem weight 400; UI text (nav, buttons) is 0.9375rem/1.25rem weight 500; small text is 0.875rem/1.3125rem. Corner radii: cards 28px, inputs 16px, pills and circular buttons fully round, the insights sheet's top corners 2.5rem on medium screens and up (28px below that).

The word-swap device: in several headlines one word exists twice in the same grid cell — once in the sans, once in italic serif at opacity 0. As the section's scroll sequence progresses, the sans word fades out and the serif italic fades in, so the word appears to change its voice mid-sentence. Implement with a one-cell inline grid, both copies left-aligned in the same cell, cross-faded by scroll progress.

The "film edge" device: glassy pills, the nav pane, buttons and diagram cards carry a thin iridescent rim — a conic-gradient border whose angle rotates continuously (measured: one full 360° turn per 10000ms, linear, infinite). The rim is subtle: mostly transparent with a soft lilac-white sheen travelling around the edge. Frosted surfaces pair this with a backdrop blur and a translucent paper fill.

## §2 Header — floating glass pill

A fixed header floats 1rem from the top, inset 1rem from each side, centred, maximum width about 48rem, height 3.5rem. Inside sits a frosted glass pill (film edge, fully round) holding, left to right: the wordmark placeholder `[Placeholder: Borrowed Hours Lab wordmark]` at 1rem tall; centre nav links "What we do", "How we work", "Research", "Contact" in UI text, ink-soft at rest, ink on hover; a language switcher "en / de / pt" with the inactive languages at 40% opacity rising to 80% on hover; and a dark ink pill button "Get in touch" with paper text. On narrow screens the centre links and language switcher collapse into a "Menu" button: the word Menu plus a 3rem circular ink button containing a simple two-line glyph; tapping it opens a frosted glass pane (about 18rem wide, film edge, large radius) dropping from the header with the same links stacked at level-three size, the language row, and the contact pill. The header hides and returns as a unit: it transitions translate and opacity over 500ms with an ease-out curve, and reappears on focus-within. The logo's filter transitions over 500ms so it can invert when the header passes over dark sections. The menu glyph rotates over 300ms when the pane opens; the circular button's colours cross-fade over 500ms. No shadow heavier than a soft ambient blur; the pill reads as frosted glass, not a card.

## §3 Hero — the time bubble (pinned, about 395vh)

The first section is a tall scroll track, roughly 395vh, pulled up under the floating header. A sticky full-viewport stage holds the scene. Centre stage is a large soft sphere — the "time bubble" — rendered as a labelled placeholder disc with a lilac-tinted glass gradient, a film-edge rim and a faint inner highlight; it breathes very slowly at rest (timing not recorded; keep it barely perceptible or omit). Around and over it, three lines of display type arrive in sequence as the visitor scrolls: a question, "Still in a time bubble?"; then the problem, "Complex projects lose their hours between decisions, teams and tools"; then the answer, "We build the systems that win them back". A small caption near the bottom reads "Scroll to burst it" with a tiny downward cue. As scroll progress advances through the track, the bubble swells, its rim sheen intensifies, the question and problem lines dim and drift, and near the end of the track the bubble bursts — dissolving into a scatter of small lilac motes that fade as the answer line settles and the next section's paper ground takes over. The burst is scroll-scrubbed, not timed: its millisecond duration is not recorded, and reversing the scroll must reverse the burst. Copy stays ink on paper; the bubble is the only saturated object on screen. On small screens the same track works with the display size stepped down and the bubble sized to the viewport width; do not shorten the track so much that the sequence feels rushed — the measured track is the same proportion.

## §4 What we do — three research fields

Immediately after the bubble, still on paper, a section headed by a small eyebrow "What we do" and a level-one headline: "We make **visible** where time gets lost and look for solutions that bring it back." The word "visible" performs the sans-to-serif-italic swap as the section scrolls into place. A quiet text link "Discover the research" sits under the headline. Below, three numbered fields are laid out as a row of three columns on desktop (stacked on mobile), each with a small index numeral ("01", "02", "03"), a level-three title, and a short list of three focus topics in body text, ink-soft, separated by hairlines:

- 01 — Portfolio management: Project prioritisation; Overview of all projects; Decisions.
- 02 — Time management: Waiting times; Procrastination; Everyday efficiency.
- 03 — Work life: Workplace climate; Work-life balance; Employee retention.

Each column may carry a small line-diagram placeholder card (aspect ratio 4:3, 28px radius, film edge, paper fill) above its title: `[Placeholder: line diagram — project queue]`, `[Placeholder: line diagram — waiting-time steps]`, `[Placeholder: line diagram — balance scale]`. The diagrams are thin-stroke (about 1.25px, round caps) ink-soft lines at reduced opacity with one lilac accent stroke. Their internal drawing animations are specified in §8A (stroke draw, drop, rise, pop, fade with measured durations and delays) and play once when the card enters the viewport; they do not loop. List text colour transitions over 500ms when a column is hovered or when the section's theme flips; nothing else moves. Keep the section airy: the three columns breathe with wide gutters and no boxes around the text itself.

## §5 How we work — four verbs on deep violet (pinned, about 470vh)

The ground turns to deep violet `#1a0e32` and the text to paper for a second pinned track, roughly 470vh. The eyebrow reads "How we work". The centrepiece is one large sentence at display size, paper coloured, whose four verbs each perform the word-swap in turn as scroll progresses: "We **look** closely at where time gets lost, **model** every step on what we observe, **build** solutions for everyday work and **review** their impact." Each verb starts in the sans and, when its chapter of the track arrives, cross-fades into italic serif while the surrounding words dim slightly, so the reader's eye is handed from verb to verb. Small circular badges with a tiny icon placeholder may orbit the active verb; a measured detail is a 6rem circular film-edge badge offset above-left of its anchor — use it sparingly, once per verb at most, fading with its chapter. The sentence stays pinned and centred; only opacity, the verb swaps and the badges change. Scroll-scrubbed throughout; millisecond timings not recorded. The header pill remains visible above this section with its logo inverted (500ms filter transition) and its glass darkened by the ground behind it.

## §6 Evidence — numbers that count the method (pinned, about 420vh)

Continuing on the deep violet ground, a third pinned track of roughly 420vh presents four statistics as a vertical sequence, each pairing a huge numeral with a caption that reuses one of the four verbs in italic serif:

- "3 — research fields we *look* across"
- "21 — sources we *model* what we find against"
- "3 — working models we *build* from the research"
- "7 — contributions published for anyone to *review*"

Each statistic owns a chapter of the track: the numeral and caption fade and rise in, hold while the visitor scrolls, then yield to the next. Whether the numerals count up or simply cross-fade was not recorded; a plain cross-fade with a slight rise is the honest default — do not invent a count-up duration. The sequence resolves into a closing headline at display size: "Built on evidence, not **opinion**." — with "opinion" performing the final word-swap — preceded by a small eyebrow "Behind the research". Raised panels, if used, sit on the raised violet surface `#22163c` with film-edge rims; mostly, type floats directly on the ground. Keep numerals in the sans at display size or larger, weight 300–400, paper coloured, with captions in ink-soft's dark-ground equivalent (a muted lilac-grey, described in words).

## §7 Insights — the paper sheet returns

A paper-coloured sheet with large rounded top corners (2.5rem on medium screens and up) slides over the dark ground, pulled up by a full viewport height so it overlaps the end of the evidence track — the page literally turns back to daylight. Vertical padding is generous (about 5rem, 8rem on medium screens). Eyebrow "Insights", a level-two heading, and a "View all research" text link. Below, three article rows or cards, each with a category label and date in small text, a level-three title, and a hairline divider:

- Field Observation · 12 May 2026 — "Programmes lose time at the handovers"
- Field Observation · 28 April 2026 — "Reporting that starts from the decision"
- Working Model · 9 April 2026 — "From build to run without the dip"

Titles are fictional; dates are fictional. Rows are links to `#` placeholders. Hovering a row deepens its title colour from ink-soft to ink (default 150ms colour transition, standard ease) and may nudge a small arrow; no card lift, no shadow. If diagram placeholders are used here, reuse the 4:3 film-edge card from §4. The sheet's overlap and rounded corners are the transition — no additional animation is recorded for it, so none is added beyond the scroll itself.

## §8 Footer — dark call to action

The footer returns to the deep violet ground. A large display headline, paper coloured: "More **time** for the work that matters." — "time" may take the italic serif permanently here, the swap already completed. Under it, the dark-on-light inverse of the header button: a paper pill "Get in touch" with ink text and film edge, linking to `hello@borrowed-hours.example`. A small wordmark placeholder sits above or beside the headline, inverted to paper. Link columns in small text: Home, Research, Contact; Legal notice, Privacy policy. A bottom row carries "© 2026 Borrowed Hours Lab. All rights reserved." in muted lilac-grey. No social icons are required; if added, they are labelled placeholder circles. The footer is static: only the standard 150ms hover colour transitions apply. There is no cookie-settings link and no consent UI anywhere in the build.

## §8A Motion Table

Evidence basis, stated honestly: rendered animation events were captured on desktop (1440×900) only; the mobile capture pass did not complete, so mobile motion is inferred from the shared stylesheet, not observed. Desktop capture recorded 90 raw animation events, of which 34 were started events; one started instance belongs to a consent-card element and is excluded from the evidence below, leaving 33 genuine started events. Timings are taken from rendered snapshots first, then the measured stylesheet. Scroll-scrubbed sequences have no millisecond duration and are marked "not recorded".

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Continuous | Film-edge rims (nav pane, pills, buttons, diagram cards, badges) | Conic-gradient angle rotates 0→360° | 10000ms, infinite | Linear; measured in stylesheet and rendered snapshot |
| Scroll (pinned track ≈395vh) | Hero bubble + three headline lines | Bubble swells and bursts into motes; lines arrive, dim, settle | Not recorded (scroll-scrubbed) | Reversible with scroll; no timer |
| Scroll (pinned track ≈470vh) | Method sentence verbs | Each verb cross-fades sans → italic serif in turn; neighbours dim | Not recorded (scroll-scrubbed) | Four chapters: look, model, build, review |
| Scroll (pinned track ≈420vh) | Four statistics, closing headline | Fade/rise in, hold, yield; final word-swap on "opinion" | Not recorded (scroll-scrubbed) | Count-up not recorded; plain cross-fade |
| Scroll into view | Headline word "visible" (§4) | Sans copy fades out, italic serif copy fades in, same grid cell | Not recorded (scroll-linked) | One-cell inline grid |
| Enter viewport | Diagram card lines (draw) | Stroke draws itself (dash offset) | 1100ms, delays 250ms / 1650ms / 3050ms across three lines; a second set 700ms at 1600ms delay; path set 2200ms at 400ms delay | Linear at effect level; plays once, fill both |
| Enter viewport | Diagram markers (drop) | Fade in while dropping 14px | 600ms, delays 0 / 250 / 500 / 750ms | Linear at effect level; staggered quartet |
| Enter viewport | Diagram node (rise) | Rises 50px while scaling 0→1, settling at 25% then translating home | 900ms, delay 1500ms | Linear at effect level |
| Enter viewport | Diagram node (pop) | Scales 0→1 | 500ms, delay 2600ms | Linear at effect level |
| Enter viewport | Diagram lines (fade) | Opacity 0→1 | 400ms, delays 0 / 100ms | Linear |
| Enter viewport | Diagram traveller (transitions) | Steps horizontally through measured stops (−132px → 0) | 5000ms | Linear; stepped keyframe positions, plays once |
| Scroll / theme change | Header pill | Translate + opacity hide/show; returns on focus-within | 500ms | Ease-out, cubic-bezier(0, 0, 0.2, 1) |
| Theme change | Header logo | Filter invert over dark ground | 500ms | Standard ease |
| Hover / theme change | Field lists, eyebrows (§4) | Text colour cross-fade | 500ms | Standard ease, cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Language switcher buttons | Opacity 40% → 80% | 300ms | Standard ease |
| Hover | Nav and footer links, insight rows | Colour ink-soft → ink | 150ms (stylesheet default) | Cubic-bezier(0.4, 0, 0.2, 1) |
| Menu open/close | Menu glyph; circular menu button | Glyph rotates; button colours cross-fade | 300ms; 500ms | Standard ease |
| — | Ping/pulse keyframe exists in stylesheet | Not observed on the homepage; do not add a pulsing element | 1000ms in stylesheet | Cubic-bezier(0, 0, 0.2, 1); listed for completeness only |

Diagram easing character (measured custom curves available to the diagram system): a "move" curve cubic-bezier(0.65, 0, 0.35, 1) and an "arrive" overshoot curve cubic-bezier(0.34, 1.56, 0.64, 1). Rendered snapshots reported linear at effect level with easing carried per keyframe; apply the move curve to travelling elements and the arrive curve to pops if a curve is needed, without changing the measured durations. Durations present in the stylesheet's utility set — 200ms, 250ms, 300ms, 500ms, 600ms, 700ms — are the only transition durations the build may use. Anything not in this table is not recorded and stays static.

## Responsive

Measured breakpoints: 40rem, 48rem and 64rem (width-based), plus hover-capability and reduced-motion queries. Below 48rem the display type steps down (level one 2.375rem, level two 1.5rem, level three 1.25rem), the header collapses to wordmark plus Menu button with a drop-down glass pane, the three research fields stack vertically, and the insights sheet's top radius reduces to the 28px card radius with 5rem vertical padding. At 48rem and up, padding grows to 8rem and the sheet radius to 2.5rem; at 64rem and up the header shows full nav and language switcher. The pinned tracks keep their viewport-height proportions at every size; sticky stages are full-viewport (use small-viewport units so mobile browser chrome does not crop the stage). Tablet behaviour between 48rem and 64rem is breakpoint-inferred from the stylesheet, not directly observed. Mobile rendered motion was not captured (the mobile capture pass did not complete); mobile timings above come from the shared stylesheet and the desktop render, and are labelled as such. Touch targets: pills and the circular menu button are at least 3rem tall; language buttons keep comfortable padding despite their small type.

## What does not exist

No cookie or consent banner, no newsletter form, no pricing table, no client-logo wall, no testimonials, no team grid, no photography, no video, no map, no search, no account or login, no blog pagination on this page, no social feed, no chat widget, no preloader, and no sound. There is exactly one page in this build; Research and Contact are placeholder links. If an element is not described above, it is not added.

## Build

Build one self-contained page (semantic HTML, one stylesheet, one small script) with no framework requirement; a component framework is acceptable if the output matches. Structure: fixed header; main containing hero track, what-we-do, how-we-work track, evidence track, insights sheet; footer. Pinned sequences use tall tracks with `position: sticky` stages and a scroll-progress value (0–1 per track) written to a CSS custom property; all scrubbed transforms and opacities derive from that property so reverse scrolling reverses everything. Diagram cards are inline SVG with the measured keyframes (draw, drop, rise, pop, fade, transitions) triggered once by an intersection observer adding a class; animations start paused at time zero with fill both, exactly as measured. The film edge is a pseudo-element with a conic gradient driven by a registered custom property for the angle, animated 10000ms linear infinite; disable it under reduced motion. Word-swaps are one-cell inline grids with the serif copy absolutely stacked in the same cell. Page-level scroll snapping is proximity-only on the vertical axis, never mandatory, so pinned tracks remain freely scrubbable. All placeholder media are labelled boxes with aspect ratio and radius preserved. Links point to `#` or `.example` addresses only.

## Verify

- Palette audit: exactly the seven hex values from §1 appear; no other hex anywhere.
- Type audit: no proprietary font names; sans carries the page, italic serif appears only in swapped words and statistic captions.
- Motion audit: every duration in the build appears in §8A; scroll sequences are scrubbed and reversible; no invented millisecond values; reduced-motion collapses pins and stops the film edge.
- Header: pill floats, hides/returns over 500ms, logo inverts over dark sections, menu pane opens on small screens, language switcher hover is 300ms.
- Hero: bubble bursts and un-bursts with scroll across the ≈395vh track; three lines arrive in order.
- Method and evidence tracks: verbs swap in order; statistics yield in order; closing headline lands on the serif "opinion".
- Diagram cards: draw/drop/rise/pop/fade play once on entry with the measured durations and delays; nothing loops except the film edge.
- Insights sheet overlaps the dark ground with rounded top corners; footer is static apart from hover colour.
- No consent UI, no real brand names, no real domains; contact uses a `.example` address.
- Keyboard: header reachable and visible on focus-within; menu operable; focus states visible on paper and violet grounds.
