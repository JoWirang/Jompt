---
title: Prism Reel Studio — Six-Face Portal
sourceUrl: https://electrafilmworks.com/
siteType: Agency & Studio
author: tole
tags: film-studio, dark-portal, interactive-navigation, monospace, experimental
---

# Prism Reel Studio — Six-Face Portal

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-screen experimental homepage for a fictional film production studio. Treat this document as the complete specification: layout, copy, colour, type character, layering, states, and measured motion are all defined here. Build one self-contained page that fills the viewport exactly, never scrolls, and behaves like a piece of studio equipment rather than a conventional marketing page. Every brand name, place, label, and line of copy in this specification is fictional and must be used as written. Media are labelled placeholder boxes and placeholder layers, never real footage, real photography, or external assets.

## Goal

The page is a portal, not a brochure. A visitor arrives, passes a brief tap-to-skip intro veil, and lands on a dark, grainy, cathode-ray-flavoured stage. In the centre sits a large six-sided instrument: six trapezoidal faces arranged around an empty middle, each face a destination. Thin leader lines radiate from the faces to numbered callouts. A terminal-style readout in the lower left names the studio operating system and instructs the visitor to select a face. A slim top bar carries five text links, a city name, and a live clock. A small social row sits near the bottom. Behind everything, a muted full-bleed film layer, two canvas atmosphere layers, a vignette, and animated film grain give the black stage depth without ever competing with the instrument. The whole experience must feel precise, nocturnal, and slightly like broadcast machinery: orange signal accents on warm black, bone-white lettering, monospace instrumentation, and short, decisive movements.

## Rules

- One viewport, no page scroll: the shell is fixed to the full dynamic viewport height, overflow is hidden, and overscroll is disabled.
- Fictional content only. Use the studio name, labels, and copy given here verbatim. Contact links use `.example` addresses only, for example `hello@prismreel.example` and `https://social.example/prismreel`.
- Media are labelled placeholder boxes: a full-bleed placeholder film layer labelled "PLACEHOLDER FILM LOOP — muted, looping, cover-fit", canvas placeholder layers labelled in code comments and aria-hidden, and a placeholder noise texture. No real images, no real video files, no hotlinked assets.
- Colour values are restricted to the seven measured values in §1. Do not introduce additional hues; tints and shades must be opacity mixes of those values.
- Do not name or load proprietary typefaces. Use system stacks chosen for character: a wide, heavy display sans for the wordmark; a neutral grotesque for callout labels; a monospace for instrumentation.
- Motion timings come only from the §8A table. Anything marked "not recorded" must be implemented without an invented duration claim: use an instantaneous state change or a plainly labelled placeholder behaviour, and never present a guessed number as measured.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- The six faces are real, focusable links with visible focus states and accessible names. Hover, focus, and touch must all reach the same selected state.
- Honour `prefers-reduced-motion`: entrance, blink, grain, and beacon animations are removed and final states are shown immediately.
- The clock updates once per second in 24-hour `HH:MM:SS` form with tabular numerals; it is decorative and hidden from assistive technology.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

| Role | Value | Use |
| --- | --- | --- |
| Ground | `#0e0d0b` | Page background, scrims, text on accent |
| Surface | `#181612` | Raised panels and placeholder fills |
| Ink | `#e8e2d2` | Primary lettering, face strokes, callout labels |
| Muted | `#8d8775` | Clock, secondary instrumentation |
| Faint | `#5a5449` | City name, brief line, hint text |
| Accent | `#ff6b1a` | Selected face fill, leader lines, indexes, cursor block, glows |
| Record red | `#ff3b1a` | The small blinking record dot only |

The ground is a warm near-black, never pure black; the ink is bone rather than white. Accent glows are the accent colour at reduced opacity, for example a drop shadow of accent at roughly 65% opacity around a selected face. Face strokes at rest are ink mixed toward transparent at about 48% strength; during a peek state the unselected strokes drop to about 42%, and a selected face stroke rises to near-full ink. Scrims over the film layer are ground-coloured gradients: about 72% strength at the top, easing to 28% and 20% through the middle, and back to 75% at the bottom, plus a radial vignette that is transparent across the central 40% and reaches about 88% ground at the corners.

Type character, described rather than named:

- Display: a wide, heavy, uppercase sans with tight, engineered letterforms, used only for the studio wordmark in the terminal readout and any large suspended word inside the instrument. Weight 700, letter-spacing about 0.10em.
- Grotesque: a neutral, slightly tight sans for callout labels, weight 600, uppercase, letter-spacing about 0.20em, sized with a clamp between roughly 0.99rem and 1.21rem.
- Monospace: a plain terminal monospace for navigation, clock, indexes, brief, and hints. Navigation and indexes sit near 1.045rem at weight 600 with 0.14–0.16em tracking; the terminal line clamps between about 1.392rem and 1.708rem; the brief is about 1.045rem, weight 500, 0.14em tracking, line-height 1.35, uppercase.
- Small instrumentation drops to about 0.748–0.858rem on narrow screens. Numerals in the clock are tabular so the width never jitters.

## §2 Stage, shell, and atmosphere layers

The outermost shell is fixed, inset 0, full width, height 100dvh, background ground, isolated stacking context, strict containment, overflow hidden. Inside it, from back to front:

1. Signal layer: absolutely positioned, inset 0, initially opacity 0, fading to opacity 1 when switched on. It contains the placeholder film layer (cover-fit, centred, muted, playsinline, pointer-events none), a vertical scrim gradient, and a radial vignette. Label the placeholder in markup with the text given in the Rules, visually hidden or rendered as a faint centred caption that never distracts.
2. Wave layer: a full-stage canvas placeholder, pointer-events none, opacity 1, dropping to 0.25 when it moves "under" a selected face. It suggests a slow morphing field; its internal frame timing is not recorded, so implement a gentle requestAnimationFrame drift or a static gradient mesh, and do not claim a measured period.
3. Drift layer: a second full-stage canvas placeholder masked by a radial ellipse (58% by 58%, centred near 50% / 48%) that is transparent in the middle and fully opaque at the edges, so particles or haze gather at the periphery and leave the instrument clear. Its under-state opacity is about 0.22. Internal timing is not recorded.
4. Main stage: the terminal readout, the instrument, and the exit veil.
5. Chrome layers: top bar and social row, fixed, above the stage but below the grain.
6. Frame layer: a fixed, pointer-events-none border frame whose opacity animates on boot; held state opacity 0.
7. Grain layer: fixed, inset 0, opacity 0.025, overflow hidden, pointer-events none, z-index above everything. Its inner placeholder noise plane is 200% by 200%, offset -50% on both axes, and steps through positions in a short stepped loop (see §8A). A second, identical grain layer may sit inside the main stage.
8. Cathode-ray glass: a subtle fixed overlay suggesting curved glass and scanline softness, aria-hidden, pointer-events none. Keep it extremely faint; it must never reduce text contrast below readability. Any displacement or warp effect is decorative and its parameters are not recorded.

The page background behind the shell is the ground colour, and the browser chrome theme colour matches the ground.

## §3 Intro veil

On first visit the page opens behind an intro veil: a full-screen dark field with grain, the studio mark, a blinking cursor block, and the words "TAP TO SKIP" in small monospace. The veil is a gate, not a loader with a progress bar: there is no percentage, no spinner, and no explanatory paragraph. Clicking or tapping anywhere on the veil, pressing any key, or simply waiting dismisses it and starts the boot sequence of the chrome and instrument. A returning visitor who has already seen the intro goes straight to the stage. While the veil is pending, the chrome and main stage are held at opacity 0 so nothing flashes half-built underneath. The veil's own noise and cursor blink use the same measured stepped timings as the grain and terminal block (1200 ms steps(3) and 1050 ms steps(1) respectively). The total dwell time of the veil before it auto-dismisses is not recorded; choose a short, skippable dwell and label it in code as unmeasured. Never trap the visitor: the skip affordance is visible from the first frame and the whole veil is one large target.

## §4 Top chrome bar

A fixed header spans the top, transparent, laid out as a three-column grid (1fr auto 1fr) with a 1rem gap. The left column is an empty balancing spacer with a minimum width of about 12rem on desktop so the navigation sits optically centred. The centre is the primary navigation: five uppercase monospace links, each prefixed with a double-slash marker in the accent-adjacent muted tone, reading `// FILMS`, `// STUDIO`, `// CONTACT`, `// PRESS`, `// LAB`. Links point to `.example` paths such as `https://prismreel.example/films`. At rest the links are ink-toned; on hover or focus the label and its slashes shift colour over 200 ms ease. The right column is metadata: the fictional city "NORTH HARBOR" in faint monospace, then the live clock in muted monospace, baseline-aligned, gap about 1.25rem, letter-spacing 0.14em, size about 1.045rem, weight 600, tabular numerals, never wrapping.

Header padding accounts for a top safe area plus roughly 30 px, with horizontal padding clamped between 1rem and 2.4rem at 2.5vw. The header itself is pointer-events none; only the links and metadata accept events, so the stage beneath remains interactive. On boot, the five links seat one after another (420 ms each, staggered delays from 140 ms to 360 ms in 55 ms steps, hard easing cubic-bezier(0.9, 0, 0.1, 1)), the city docks at 480 ms and the clock at 560 ms (380 ms each, same easing), and the navigation container's border colour settles over 600 ms ease. Before boot completes, links, city, and clock are opacity 0. On mobile the header becomes a single centred column: navigation first, metadata below it, the city name hidden, the clock at about 0.77rem, and a ground-coloured gradient behind the bar so text stays legible over the film layer.

## §5 Terminal readout

Lower left, fixed, above the social row, sits the terminal readout: a small stack with a 0.75rem gap, pointer-events none, maximum width the smaller of 28rem and 42vw on desktop, anchored about clamp(1.2rem, 3.5vw, 2.8rem) from the left and clear of the bottom safe area by roughly 4.2rem. Its first line is a single nowrap flex row, vertically centred: a cube mark drawn from three parallelogram facets in accent (about 2.087rem square), a record-red dot 0.42rem across with a soft red glow blinking on a 1500 ms steps(1) loop, the wordmark "PRISM" in the wide display face, weight 700, ink, 0.10em tracking, then the suffix " // OS" in accent monospace, then a solid accent cursor block 0.38em wide and 1em tall blinking on a 1050 ms steps(1) loop. The second line is the brief, faint monospace, uppercase: "SELECT A FACE". When a face is selected or hovered, the brief may swap to that destination's one-line description, for example "FILMS — COMMERCIALS AND MUSIC VIDEOS"; the swap timing is not recorded, so change the text instantly or with the callout timing and do not claim a measurement.

On boot the terminal line rises over 820 ms with cubic-bezier(0.16, 1, 0.3, 1), and the brief rises with the same duration delayed by 100 ms. The cube mark is also a home link in spirit: on hover or focus it rotates 90 degrees over 500 ms cubic-bezier(0.19, 1, 0.22, 1) with an accent glow fading in over 350 ms ease, and the wordmark shifts to accent over 250 ms ease. On mobile the readout stretches between 1rem side margins, the terminal line drops to about 1.155rem, the brief to about 0.858rem, and the stack sits above the bottom edge with the same 4.2rem clearance so it never collides with the social row.

## §6 The six-face instrument

The centrepiece is a square instrument, centred in the stage, sized by a custom property: min(54vw, 52svh, 44rem) on desktop, min(86vw, 52svh, 28rem) on mobile, and min(84vw, 44svh, 22rem) on short mobile screens. It preserves 3D transforms and will-change transform, suggesting a slight pointer-driven tilt; the tilt angle and smoothing are not recorded, so if you implement tilt keep it subtle and label it unmeasured, or omit it entirely. Inside the instrument, back to front:

- A radial bar field: an oversized layer inset by -60%, masked by a radial gradient that is solid to 72% and transparent at 100%, suggesting fine concentric instrumentation behind the faces. It fades out over 1500 ms linear when it yields, and returns quickly at 150 ms linear.
- A peek layer inset by 24%, opacity 0 and visibility hidden at rest, fading in over 450 ms cubic-bezier(0.19, 1, 0.22, 1) when a face is engaged. It can hold a suspended display word at clamp(1.045rem, 3.3vw, 1.595rem), weight 700, 0.10em tracking, ink at about 50% strength with a soft ground shadow, plus a tiny whisper line near its bottom at clamp(0.396rem, 1.1vw, 0.528rem), weight 600, 0.20em tracking, ink at about 42%. An accent variant of the suspended word uses full accent, 0.16em tracking, and an accent glow.
- A centred stamp: the cube mark at 22% of the instrument width, opacity 0 at rest, ink coloured, used as a brief confirmation flash on selection. Its flash timing is not recorded.
- The vector drawing itself: a square viewBox from -140 to 140 on both axes, overflow visible, geometric precision. A transparent circular hit pad of radius 118 catches pointer movement over the whole instrument. A rotor group holds six trapezoidal faces, each face a path forming one side of a six-sided ring: outer edge near radius 94.5, inner edge near radius 82.5, with small gaps at the corners. Faces are focusable links with role link, tabindex 0, and accessible names FILMS, STUDIO, CONTACT, PRESS, CLIENT, LAB in clockwise order starting at the upper right. Each face has an invisible, wider hit path (stroke width about 20, non-scaling) so touch targets are generous.

Face states: at rest a face is unfilled (fully transparent fill), stroked in ink at about 48% strength, stroke width 1.6, round caps and joins. Engaged — hovered, focused, or selected — the face fills with accent, its stroke rises to near-full ink at width 1.5, and an accent drop-shadow glow of about 16 px at 65% opacity appears. Fill, stroke, stroke-width, and filter transition over 400 ms cubic-bezier(0.19, 1, 0.22, 1) in the stylesheet; note honestly in code that during rendered capture these transitions were recorded starting at 0 ms duration, so treat the 400 ms stylesheet value as the design intent and the rendered behaviour as effectively immediate. A periodic beacon pulse can travel the faces: one face at a time runs a 3200 ms linear single-iteration beacon animation, drawing attention around the ring; the interval between beacons is not recorded. During an automated tour state, a face briefly expands with a 420 ms cubic-bezier(0.19, 1, 0.22, 1) pop, transform-box fill-box, origin centre.

## §7 Leader lines, callouts, hint, and social row

Each face has a leader: a thin accent line running outward from near the face to a node, with a small tick circle partway along. Lines are drawn with a dash technique: dash array and offset equal to the leader length (34 units), offset animating to 0 over 450 ms cubic-bezier(0.19, 1, 0.22, 1) while opacity rises to 0.95 over 250 ms ease; tick and node (radii about 1.1 and 1.7) fade in over 250 ms ease delayed 80 ms. In tour state the line draw quickens to 280 ms with opacity over 120 ms, and nodes fade over 180 ms delayed 50 ms. At rest all leaders are opacity 0; only the engaged face's leader shows, or all six briefly during the tour.

At the end of each leader sits a callout: a centred column with 0.35rem gaps containing a two-digit index in accent monospace (01–06, about 1.045rem, weight 600, 0.16em tracking), a separator of two accent dots 0.22rem across at 70% opacity stacked with 0.28rem gap, and the destination label in grotesque uppercase. Callouts are positioned by percentage coordinates around the instrument: upper faces above, side faces level, lower faces below, each translated -50%, -50% and scaled 0.96 at rest with opacity 0 and visibility hidden; engaged, they fade and scale to 1 over 350 ms ease for opacity and 400 ms cubic-bezier(0.19, 1, 0.22, 1) for transform. In tour state a callout pops over 480 ms cubic-bezier(0.19, 1, 0.22, 1), its index flashes over 380 ms ease, its separator dots pulse over 400 ms (second dot delayed 50 ms), and its label seats over 420 ms delayed 60 ms. Callouts are aria-hidden decoration; the accessible names live on the faces. On mobile, labels drop to about 0.858rem with 0.14em tracking and indexes to about 0.902rem, and face stroke width rises to 2.4 so the ring reads at small size.

A hint line may sit centred near the bottom, faint monospace at about 1.045rem, 0.14em tracking, pointer-events none; its exact copy is not recorded, so either omit it or use "SELECT A FACE" and label it as inferred. The social row is fixed near the bottom, centred, a wrapping flex row with 0.6rem gaps: three pill-like links reading INSTAGRAM, LINKEDIN, and INFO, pointing to `https://social.example/prismreel`, `https://network.example/prismreel`, and `mailto:hello@prismreel.example`. Each link has clipped corners via a polygon clip-path whose corner size animates from 0 to 12 px, a translucent ink background at 12% strength, white-ish ink text, monospace at about 0.748rem, 0.10em tracking, minimum height and width of max(4rem, 44px) on touch layouts, and horizontal padding about 0.9rem. On hover or focus the corners cut in, the background becomes accent, and the text becomes ground colour: background and clip-path over 320 ms cubic-bezier(0.19, 1, 0.22, 1), colour over 200 ms ease. The social row boots in over 900 ms cubic-bezier(0.16, 1, 0.3, 1) delayed 250 ms. On mobile the social row may be hidden behind the readout or moved into normal flow with a top border; whichever you choose, it must never overlap the terminal brief.

Selecting a face triggers an exit sequence: a full-stage veil in ground colour becomes visible, the wave layer surges, the bar field fades over 400 ms ease-in delayed 550 ms, and the page transitions to the destination. The detailed exit choreography and its total duration are not recorded; implement a simple, honest version — veil fades in, then navigation — without inventing a measured timeline.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means no duration was observed; do not invent one.

| Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Boot after intro | Five nav links | Seat into place, opacity and clip settle | 420 ms | 140–360 ms, 55 ms steps | cubic-bezier(0.9, 0, 0.1, 1) | Rendered, both viewports |
| Boot | City name | Dock in | 380 ms | 480 ms | cubic-bezier(0.9, 0, 0.1, 1) | Rendered desktop; hidden on mobile |
| Boot | Clock | Dock in | 380 ms | 560 ms | cubic-bezier(0.9, 0, 0.1, 1) | Rendered, both viewports |
| Boot | Nav container border | Border colour settles | 600 ms | 0 ms | ease | Rendered, both viewports |
| Boot | Frame layer | Opacity fade | 1200 ms | 0 ms | ease | Rendered, both viewports |
| Boot | Social row | Rise and fade in | 900 ms | 250 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered desktop |
| Boot | Terminal line | Rise and fade in | 820 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, both viewports |
| Boot | Terminal brief | Rise and fade in | 820 ms | 100 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, both viewports |
| Loop | Record dot | Blink | 1500 ms | 0 ms | steps(1), infinite | Rendered, both viewports |
| Loop | Cursor block | Blink | 1050 ms | 0 ms | steps(1), infinite | Rendered, both viewports |
| Loop | Grain planes (two) | Stepped noise shift | 1200 ms | 0 ms | steps(3), infinite | Rendered, both viewports |
| Intro veil | Veil noise and cursor | Stepped noise; blink | 1200 ms; 1050 ms | 0 ms | steps(3); steps(1) | Rendered, both viewports |
| Hover / focus | Nav link and slashes | Colour shift | 200 ms | 0 ms | ease | Rendered desktop and mobile |
| Idle beacon | One instrument face | Beacon pulse around ring | 3200 ms | 0 ms | linear, one iteration | Rendered desktop |
| Hover / focus | Social link | Corner cut and background to accent | 320 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered desktop |
| Hover / focus | Social link text | Colour to ground | 200 ms | 0 ms | ease | Rendered desktop |
| Hover / focus | Instrument face | Fill, stroke, width, glow | 400 ms in stylesheet; recorded starting at 0 ms rendered | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet; rendered start observed |
| Face engaged | Leader line | Dash draw outward, opacity to 0.95 | 450 ms; 250 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1); ease | Stylesheet |
| Face engaged | Leader tick and node | Fade in | 250 ms | 80 ms | ease | Stylesheet |
| Face engaged | Callout | Fade and scale 0.96 to 1 | 350 ms opacity; 400 ms transform | 0 ms | ease; cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Tour state | Callout pop | Scale and fade in | 480 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Tour state | Callout index | Flash | 380 ms | 0 ms | ease | Stylesheet |
| Tour state | Separator dots | Pulse, second delayed | 400 ms | 0 ms and 50 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Tour state | Callout label | Seat in | 420 ms | 60 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Tour state | Face | Expand pop | 420 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Tour state | Leader line and nodes | Faster draw and fade | 280 ms; 180 ms | 0 ms; 50 ms | cubic-bezier(0.19, 1, 0.22, 1); ease | Stylesheet |
| Face engaged | Peek layer | Fade and visibility in | 450 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Signal switch | Film layer | Opacity in | 550 ms | 0 ms | ease | Stylesheet |
| Face engaged | Wave layer | Opacity and mask to under-state | 500 ms | 0 ms | ease | Stylesheet |
| Yield | Radial bar field | Fade out slowly; return fast | 1500 ms out; 150 ms back | 0 ms | linear | Stylesheet |
| Exit | Bar field | Fade during exit | 400 ms | 550 ms | ease-in | Stylesheet |
| Hover / focus | Cube mark | Rotate 90 degrees; glow in | 500 ms; 350 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1); ease | Stylesheet |
| Hover / focus | Wordmark | Colour to accent | 250 ms | 0 ms | ease | Stylesheet |
| Clock | Time text | Updates each second | 1000 ms interval | — | — | Observed behaviour |
| Pointer move | Instrument tilt | Subtle 3D tilt | not recorded | not recorded | not recorded | Not observed with timing |
| Canvas layers | Wave and drift fields | Ambient morph and drift | not recorded | not recorded | not recorded | Not observed with timing |
| Intro veil | Auto-dismiss dwell | Veil leaves without input | not recorded | not recorded | not recorded | Not observed with timing |
| Selection | Exit veil and navigation | Veil covers, then route change | not recorded | not recorded | not recorded | Not observed with timing |
| Brief swap | Terminal brief text | Destination description replaces prompt | not recorded | not recorded | not recorded | Not observed with timing |

## Responsive

One breakpoint dominates: at or below 768 px width the layout recomposes, and a second condition (max-width 768 px and max-height 700 px) shrinks the instrument further. Desktop reference is 1440×900; mobile reference is 390×844, and both were captured successfully with the same boot sequence, so the timings above are verified in both. Page height equals viewport height in both cases; there is no scroll region at any size.

Desktop: instrument min(54vw, 52svh, 44rem), centred; header three columns with balancing spacer, city and clock visible; terminal readout lower left at up to 42vw; social row centred near the bottom; callout labels about 1.21rem maximum; face stroke 1.6.

Mobile: instrument min(86vw, 52svh, 28rem), nudged up slightly; header single centred column with gradient backing, city hidden, clock smaller, navigation links spread across the width; terminal readout full-width between 1rem margins above the bottom clearance; callout labels about 0.858rem, indexes about 0.902rem, face stroke 2.4; social links keep 44 px minimum targets if shown. Very large screens (min-width 1920 px and 2560 px) only scale instrumentation modestly; the instrument cap of 44rem keeps the composition from sprawling. Safe-area insets are respected on all fixed chrome. Touch: tapping a face engages it with the same fill, leader, and callout as hover, and a second tap or the engaged state navigates; do not require hover for any information.

## What does not exist

- No scrolling page, hero headline, subheading, call-to-action button, or marketing copy beyond the terminal brief.
- No work grid, project thumbnails, client logos, testimonials, awards list, or statistics on this page; those live behind the faces.
- No footer, sitemap, newsletter form, contact form, search, language switcher, or theme toggle.
- No cookie or consent banner, modal, toast, chat bubble, or pop-up.
- No real footage, photography, or external media; only labelled placeholders.
- No hamburger menu: the five nav links remain visible at every size.
- No sound, autoplay audio, or volume control; the film layer is muted.
- No account, login, cart, pricing, or dashboard elements. The CLIENT face is a destination label only.
- No invented motion: canvas timing, tilt, intro dwell, brief swap, and exit choreography are not recorded and must not be presented with fabricated durations.

## Build

Build a single page with semantic landmarks: header with nav, main containing the instrument section, an aside for the terminal readout, and a nav for social links. Use one vector drawing for the instrument with six focusable face paths, six wider invisible hit paths, six leader groups, and absolutely positioned callout elements driven by percentage custom properties. Layer the stage with absolutely positioned divs in the order given in §2, grain last and pointer-events none throughout the atmosphere. Drive boot by adding a live class after the intro veil dismisses; entrance animations use fill both with the delays in §8A so nothing flashes. Engaged-face state is a single source of truth shared by pointer, focus, and touch: setting it updates face fill, leader, callout, peek layer, wave under-state, and brief text together. The clock is a one-second interval writing tabular `HH:MM:SS`. Canvas placeholders may be simple 2D fields; keep them aria-hidden and pause them under reduced motion. All links use `.example` destinations. Keep the palette to the seven values in §1, mixing with opacity for tints. Test with keyboard only: tab order should run nav links, faces in clockwise order, then social links, with a clear accent focus treatment on every stop.

## Verify

- At 1440×900 and 390×844 the page fills the viewport with no scrollbar, no overlap between readout, instrument, callouts, and social row, and no horizontal overflow from callouts at the instrument edges.
- Intro veil appears on first visit with a visible tap-to-skip affordance, dismisses on tap, click, or key, and does not reappear for a returning visitor.
- Boot timings match §8A: nav seats staggered 140–360 ms at 420 ms each, city 480 ms, clock 560 ms, terminal rises 820 ms, social row 900 ms delayed 250 ms.
- Record dot blinks at 1500 ms, cursor at 1050 ms, grain steps at 1200 ms, all stepped, all removed under reduced motion.
- Each of the six faces engages by hover, focus, and tap: accent fill, glow, leader draw, numbered callout, brief update; only one face is engaged at a time.
- Clock shows current time, updates each second, and does not change width.
- Colour audit finds only the seven palette values plus opacity mixes; no additional hues, no proprietary font names, no real brand or place names, and every link uses a `.example` address.
- No consent banner, modal, or pop-up exists; media are labelled placeholders; anything marked not recorded in §8A carries no invented duration in code comments or UI copy.
