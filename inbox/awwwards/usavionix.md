---
title: Skywarden Aerial Systems
sourceUrl: https://www.usavionix.com/
siteType: Tech & SaaS
author: agot
tags: aerial-systems, dark-interface, webgl, telemetry, scroll-story
---

# Skywarden Aerial Systems

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional autonomous aerial-systems company. You work from the measured specification below only. Every brand name, product name, place, coordinate, statistic, and line of copy in this brief is invented for the build; do not substitute any real company, agency, programme, or person. Where the specification says a value was rendered, reproduce that value exactly. Where it says a value was declared but not triggered during capture, implement it as written and treat it as unverified rather than inventing a replacement.

## Goal

Build one very long, black, scroll-driven page that feels like a live operations console wrapped around a cinematic product film, except that there is no film: the moving centrepiece is a real-time 3D canvas. The visitor scrolls through a boot sequence, a telemetry overlay, three mission scenarios, a coverage statement, a demonstration request, and a contact footer. The page must read as precise, quiet, and technical rather than loud. Small monospace labels, thin white hairlines at low opacity, and one pale cyan status colour carry the whole identity. Nothing on the page should look like a generic software landing page: no card grids with drop shadows, no gradient hero blob, no rounded feature tiles, no testimonial carousel.

The finished page is a desktop-first experience at 1920 by 1000 CSS pixels that remains fully legible and free of horizontal overflow at 390 by 844. The document is exceptionally tall because the scroll itself is the timeline: the measured body height was 71482px on desktop and 60568px in the mobile emulation, so plan for a pinned canvas with many viewport-height scroll chapters rather than a conventional stacked document.

## Rules

1. Use only fictional names and copy from this brief. The company is Skywarden Aerial Systems, the aircraft family is the Kestrel line, and the onboard coordination layer is called Aegis Link. Do not introduce real organisations, real places, or real coordinates.
2. No video element and no video file anywhere. The served markup and scripts contained zero video tags and zero mp4 or webm references; the moving imagery is a WebGL canvas plus still-image placeholders. Any design that reaches for a background video is wrong.
3. Media are labelled placeholders only: a canvas placeholder for the aircraft scene, and still placeholders with visible captions such as "Placeholder still: aircraft over coastline at dawn". Never hot-link, embed, or imitate a real photograph, logo, or render.
4. Exact values win over taste. Durations, delays, easings, font sizes, line heights, letter spacing, and hex colours in this brief are measured or declared values; do not round them into a house style.
5. Motion must be interruptible and must respect reduced-motion preferences. Under a reduced-motion setting, remove pulsing, ripples, parallax, and scroll-linked translation, and show every label in its final state immediately.
6. No currency symbols, no telephone numbers, and no real email addresses. The only contact address allowed is hello@skywarden.example and it must always appear mid-sentence, followed by more words.
7. Keep the palette almost entirely black, white, and grey. The pale cyan is a status signal, the amber is a caution signal, and the soft red is an alert signal; none of them is a decorative accent to be spread around.
8. Accessibility is part of the build, not a polish pass: visible focus rings, semantic landmarks, a skip link, text alternatives for every placeholder, and a contrast-safe treatment for the small monospace labels.

# Replica Specification

## §1 Palette and type

Measured and declared colours, all of which must appear as literal hex values in the stylesheet:

- Page black: #000000, the rendered body background.
- Panel black: #0f0f0f, declared as the background token for raised surfaces.
- Deep scene black: #06070a and #0d1014, used inside the canvas vignette and the darkest gradient stops.
- Primary text white: #ffffff, the rendered body text colour.
- Neutral 50: #f2f2f2 for secondary headings on black.
- Neutral 100: #cccccc for muted body copy.
- Light grey: #d9d9d9 for hairline-adjacent text and inactive labels.
- Pale ice: #eaf2ff for the coldest highlight on the aircraft placeholder.
- Status cyan: #7aebff, declared under a misleading internal token name but rendered as a pale cyan; use it only for live status dots, link-established markers, and the scan reticle.
- Caution amber: #ffcb47 for warning labels and the middle state of an alert.
- Alert red: #ff6666 declared, with #ff2200 appearing in script-side exit states for alert text; use #ff6666 for resting alert text and reserve #ff2200 for the brief exit flash described in the motion table.
- Muted green-grey: #2d302e at 40 percent opacity for the large background glyph behind the hero, so it reads as a watermark rather than a logo.

Translucent whites do most of the structural work: white at 10, 25, 30, 40, and 50 percent opacity for hairlines, progress tracks, inactive ticks, and overlay panels. Borders are 1px. There are no drop shadows except the tiny glow on the status dot, specified below.

Typography is a two-family system: a clean grotesque sans for headings and body, and a monospace for every label, readout, coordinate, and status line. Use a self-hosted variable sans in the 100 to 900 weight range with a metric-compatible fallback, and a matching monospace; do not load a named commercial font. The declared type scale, desktop first, is:

- Display 0: 5rem, line height 4.75rem, letter spacing -0.04em, weight 600.
- Heading 1: 4.75rem, line height 5rem, letter spacing -0.04em, weight 600.
- Heading 2: 3.125rem, line height 3.25rem, letter spacing -0.03em, weight 600. This is the size of the two large statements on the page.
- Heading 3: 1.8125rem, line height 2rem, letter spacing -0.01em, weight 500.
- Body large: 1.1875rem, line height 1.5rem, weight 500.
- Body small: 1rem, line height 1.25rem, weight 500.
- Call to action: 1.0625rem, line height 1.25rem, weight 500.
- Monospace label: 0.75rem, line height 1rem, letter spacing 0.06em, weight 500, always uppercase.

The mobile scale is: display 0 at 2.6875rem with 2.41875rem line height, heading 1 at 2.125rem with 2.25rem line height, heading 2 at 1.875rem with 2rem line height, heading 3 at 1.1875rem with 1.25rem line height, body large at 0.875rem with 1rem line height, body small at 0.8125rem with 1rem line height, and monospace at 0.6875rem with 1rem line height and 0.06em letter spacing. Headings keep -0.04em tracking on mobile. The root font size is 16px at both widths, confirmed in capture, so rem values convert directly.

Layout constants: the navigation height token is 3.5rem. The content container is capped at a very wide measure with 1rem inline padding on small screens, widening as the viewport grows. Breakpoints follow a 40rem, 48rem, 64rem, 80rem, and 96rem ladder, with an additional portrait-orientation query and a short-viewport query combining a minimum width of 48rem with a maximum height of 37.5rem, under which overlay panels cap their width and step their type down. Hover styles are gated behind a hover-capable media query so touch devices never get stuck hover states.

## §2 Navigation bar

A fixed top bar, 3.5rem tall, transparent over the canvas, with the fictional wordmark at the left, a centred cluster of monospace section labels, and a single Contact action at the right. The centred labels, in order, are Specs, Swarm, Mission, Sync, Detection, Aegis Link, Sys Analysis, Int Alerts, Coordination, and Response. Each label appears twice in the markup pattern, once as a resting copy and once as an active copy, so the active state can cross-fade rather than swap. Inactive labels sit at reduced opacity; the label for the chapter currently in view rises to full white. The whole centred cluster starts at opacity 0 and fades in once the boot sequence clears, using the 250ms opacity transition recorded in capture. On narrow screens the centred cluster collapses away and only the wordmark and Contact remain; do not invent a hamburger menu with a slide-in drawer, because no such drawer was measured. The Contact action is a plain text button with a hairline underline treatment, not a filled pill.

## §3 Boot sequence and hero canvas

The first viewport is a full-height stage: height calc(100vh minus the 3.5rem navigation), with a minimum height of calc(100svh minus the navigation) so mobile browser chrome does not crop it. Behind everything sits the WebGL canvas, pinned, rendering a fictional aircraft placeholder scene: a dark airframe silhouette over a dim terrain grid, a scan reticle, and drifting sensor rings. In the capture, one canvas existed in the served markup and a second canvas appeared once scripts ran, so budget for a main scene canvas plus a smaller overlay or post-processing canvas. If WebGL is unavailable, fall back to a static labelled placeholder panel in #0d1014 with the caption "Placeholder still: aircraft scene, WebGL unavailable" and keep every overlay label working.

Over the canvas, a boot readout types itself in monospace at the lower left: an "Initialising" line, a "Boot sequence" line with an ellipsis, then a stack of subsystem lines in the pattern "Thermal / Lidar / Rgb / Ir [Online]", "Ai: 2 agents / dual processor [Active]", "Link: Aegis system [Established]", and "Scan mode: Active". Each line is a row 1rem tall with hidden overflow, so lines reveal by width and opacity rather than by pushing layout. A thin progress track sits above the readout; its fill is white at 40 percent opacity and animates width over 700ms with an ease-out curve, a transition confirmed in capture. A centred status cluster near the bottom, positioned at max(12vh, 5.5rem) from the bottom edge, fades in over 700ms. A full-screen black veil at the highest overlay layer fades out over 500ms ease-out when the boot completes; it must never block pointer events after fading.

Behind the hero copy, a large watermark glyph, 33.25vh tall, is offset by -9.83vh horizontally and -0.67vh vertically, coloured #2d302e at 40 percent opacity, hidden below the 48rem breakpoint, and pulsing on a 4s cycle. It is decoration only and must be hidden from assistive technology.

A slow-connection notice exists in the interface vocabulary: if assets take too long, a monospace "Slow connection" line appears in the boot stack. Implement it with a timer, not with a blocking dialog, and never let it trap the visitor on the boot screen.

## §4 Telemetry overlay

Once the boot clears, the hero becomes a telemetry console. A coordinate readout, an altitude and speed line in the pattern "Alt 1,240m, speed 74 km/h", and a detection census line in the pattern "32 car / 4 truck / 1 person / 2 aircraft" sit in the corners in 0.75rem monospace. All numbers are fictional and must stay fictional; do not use real coordinates, and write coordinates in a clearly invented grid reference such as "Grid K-4419 / sector 119" rather than latitude and longitude. Small status dots, 0.25rem circles in #7aebff with a 0 0 4px 4px glow in the same colour at 20 percent opacity, pulse on a 2s cycle beside live labels. Alert cards slide through states: a thermal anomaly warning in amber, a target-zone-locked line, an agencies-notified line, a signal-intensity percentage, and a classification line, then a resolution stack reading in the pattern "Area status: Secured", "Risk level: Reduced". Each alert line enters from opacity 0 and a -8px vertical offset, settles at full opacity in white, and exits upward to -8px while flashing toward #ff2200. The staggered timing for these lines is in the motion table; the important structural point is that alerts are a timed sequence tied to scroll position, not a looping carousel, and they must be readable if the visitor scrolls quickly, which means each state also has a static resting representation.

A sensor ripple effect is declared in the stylesheet: concentric rings expanding from 16px to 64px while fading, on a 6s linear infinite cycle with backwards fill. It was declared but not triggered during capture, so implement it around the reticle and label it as declared-not-rendered in your own notes; do not claim it was observed.

## §5 Mission chapters

After the console chapters, a large statement heading at heading-2 size reads "One platform, many missions." Below it, three mission chapters, each with a still-image placeholder, a heading, and two sentences of fictional copy:

1. "Wildfire Cascade" — aircraft detect ignition points early, track the fire edge, and keep evacuation routes under observation until ground crews close the incident. Placeholder caption: "Placeholder still: smoke column over pine ridge".
2. "Border Storm" — autonomous units hold a surveillance line through severe weather, reporting movement and hazard conditions to a coordination cell. Placeholder caption: "Placeholder still: aircraft above storm front".
3. "Critical Infrastructure in Crisis" — the fleet watches power, water, and transport facilities during an outage, isolating faults and guiding repair crews. Placeholder caption: "Placeholder still: substation at night from altitude".

Each chapter occupies roughly a viewport of scroll, with the placeholder image pinned or gently parallaxed while the text column moves. A resolution ticker follows the third chapter: short monospace outcome lines in the pattern "Power restored", "Flood area secured", "Evacuation supported", "Missing person found", "Road block cleared", "Wildfire contained", each appearing as its own row. These lines were present in the rendered text during capture, so they are part of the page, not decoration to cut.

## §6 Coverage statement and demonstration request

A second heading-2 statement reads, in fictionalised form: "Skywarden covers vast areas and long distances across real-world missions, proving its versatility in critical operations." Under it, a demonstration block: heading "Autonomy in real operations", one sentence explaining that a live mission demonstration is available to a limited number of requesters, and a "Request Access" button. The button is a white rectangle with black text, sharp corners, 1.0625rem type, and a hover state that inverts to a hairline outline. Submitting is out of scope: the button may open a simple dialog with a name field, a work-email field, and a note that replies come from hello@skywarden.example within a few working days, but no network request should be wired up. A founding-team line follows, written generically: "Founded by leaders from aerospace, autonomy, and frontier technology programmes." Do not name real employers or real units.

## §7 Contact footer

The footer opens with "Ready to talk to us?" and a "Contact Us" action, then a bottom row with a fictional copyright line, and three text links: Notes, Privacy Policy, and Terms of Use. The footer is black on black, separated by a white hairline at 10 percent opacity, with generous top padding so the page ends in darkness rather than in a coloured band. The contact action may be a mail link to hello@skywarden.example with a subject line, written so the address is never the final token of a sentence.

## §8A Motion Table

Trust order for every row: CDP rendered events first, then CSS measured declarations, then JS literals. Rows marked rendered were captured as animation or transition events in a headless Chromium session driven over the DevTools protocol, with load, scroll, and hover passes. Rows marked declared exist in the stylesheet or scripts but were not triggered during capture. No live human browser observation was performed, so nothing here is claimed from watching the page; canvas-internal motion is described structurally, not measured frame by frame.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load, boot progress | Progress fill, width | 0 to current percent | 700ms, no delay | ease-out, cubic-bezier(0, 0, 0.2, 1) | None, load only | CSS transition; free alternative is the same CSS, no library needed | Jump straight to full | CDP rendered, CSSTransition width 700ms |
| 2 | Boot complete | Full-screen veil, opacity | 1 to 0 | 500ms, no delay | ease-out, cubic-bezier(0, 0, 0.2, 1) | None | CSS transition | Remove instantly | CDP rendered, CSSTransition opacity 500ms |
| 3 | Boot complete | Centred status cluster, opacity | 0 to 1 | 700ms, no delay | ease-out, cubic-bezier(0, 0, 0.2, 1) | None | CSS transition | Show immediately | CDP rendered, CSSTransition opacity 700ms |
| 4 | Boot complete | Navigation label cluster, opacity | 0 to 1 | 250ms, no delay | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | Show immediately | CDP rendered, CSSTransition opacity 250ms |
| 5 | Continuous | Status dots, opacity | 1 to 0.5 to 1 | 2000ms cycle, infinite, six dots captured | Declared ease-in-out in class; CDP reported linear, so implement ease-in-out and note the discrepancy | None | CSS keyframes pulse; free alternative is plain CSS | Static dot at full opacity | CDP rendered, CSSAnimation pulse 2000ms, plus CSS measured |
| 6 | Continuous | Watermark glyph, opacity | 1 to 0.5 to 1 | 4000ms cycle, infinite | Declared ease-in-out in the utility class; CDP reported linear | None, hidden under 48rem | CSS keyframes pulse | Static at 40 percent opacity | CDP rendered, CSSAnimation pulse 4000ms, plus CSS measured |
| 7 | Scroll chapter change | Monospace chapter labels, opacity | Dim to full white and back | 250ms, no delay, 32 events captured | ease-out | Driven by scroll position, one label active at a time | Web Animations API via a motion library; free alternative is element.animate with the same timing | Instant swap | CDP rendered, WebAnimation 250ms ease-out |
| 8 | Scroll, alert sequence | Alert line rows, width and opacity | Width 0, opacity 0 to natural width, opacity 1 | 500ms, no delay; some rows captured at 0ms as initial states and excluded from the genuine count | ease-out | Tied to chapter scroll progress | Motion library; free alternative is element.animate | Show final line only | CDP rendered, WebAnimation 500ms ease-out |
| 9 | Scroll, telemetry tag | Pointer tag, opacity and scale | Opacity 0, scale 0.75 to opacity 1, scale 1 | 500ms, no delay | ease-out | Follows the tracked target in the scene | Motion library; free alternative is element.animate | Show at scale 1 | CDP rendered plus JS literal duration 0.5 easeOut |
| 10 | Scroll, overlay panel | Lower-left readout panel, opacity | 0 to 1 | 500ms, no delay, two events captured | ease-in-out | Fades with chapter visibility | Motion library; free alternative is CSS transition | Show immediately | CDP rendered, WebAnimation 500ms ease-in-out |
| 11 | Scroll, label stack | Vertical label column, translateY | Steps of -(16 plus gap)px per index | 500ms, no delay | ease-out in JS literals | Advances as chapters change | Motion library; free alternative is element.animate | Jump to index | JS literal, declared |
| 12 | Alert enter and exit | Alert text, opacity, translateY, colour | Opacity 0, y 8px to opacity 1, y 0, white; exit y -8px, colour toward #ff2200 | 400ms enter, 400ms exit, delays 0ms, 200ms, 400ms across the stack | easeInOut | Sequence tied to scroll chapter | Motion library; free alternative is element.animate with fill both | Final state only, no colour flash | JS literal, declared |
| 13 | Heading reveal | Statement heading block, opacity, translateY | Opacity 0, y 8px to opacity 1, y 0 | 400ms, delay 400ms | Default library easing, not stated in the literal | Once, on entering viewport | Motion library; free alternative is IntersectionObserver plus CSS | Show immediately | JS literal, declared |
| 14 | Character reveal | Boot or headline characters, opacity | 0 to 1 per character | 250ms each, per-character delay from an index table, linear | linear | Once on load or chapter entry | Motion library; free alternative is CSS animation with per-span delay | Whole line at once | JS literal, declared |
| 15 | Value readout | Numeric counter, interpolated value | Previous value to new value | 1000ms, no delay | linear | Updates with telemetry chapter | Motion library animate function; free alternative is requestAnimationFrame lerp | Set final value | JS literal, declared |
| 16 | Chapter navigation click | Smooth scroll to chapter | Current scroll to chapter offset | 3000ms for the full jump; 750ms for a short reposition with a 75ms settle before labels return | Library easing object, curve not extracted | Programmatic scroll, labels hidden during travel then restored | Smooth-scroll library; free alternative is native scrollTo with behavior smooth, accepting a different curve | Instant jump | JS literal, declared |
| 17 | Continuous, reticle | Sensor ripple rings, width, height, opacity | 16px at opacity 0, 32px at 0.4, 48px at 0.2, 64px at 0.1, 64px at 0 | 6000ms cycle, infinite, backwards fill | linear | None | CSS keyframes ripple | No rings, static reticle | CSS measured, declared, not triggered in capture |
| 18 | Hover on links and buttons | Colour and opacity | Resting to hover | 300ms to 700ms depending on element, from duration utility classes | ease-out on most, from utility classes | None | CSS transitions; the stylesheet itself declares no raw transition shorthand, all timing comes from utilities | Keep colour change, drop duration | CSS measured via utility classes, partly rendered in rows 1 to 4 |
| 19 | Spring interactions | Draggable or magnetic elements, transform | Spring to rest | Spring stiffness 500, damping 25, rest speed 10; a second preset stiffness 100, damping 10, mass 1, bounce 0.3, visual duration 300ms | Spring physics, no cubic curve | None | Motion library springs; free alternative is a small spring integrator in requestAnimationFrame | No spring, set final position | JS literal, declared, element not identified in capture |
| 20 | Keyframe presets | Generic enter and exit utilities, opacity and transform | Enter from opacity and offset variables to rest; exit to opacity and offset variables | 150ms default from the utility variables | ease default | None | CSS keyframes enter and exit | Remove | CSS measured, declared |

Genuine event accounting: the load-mode capture recorded 71 animation and transition events. Fourteen were 0ms initial-state events and are excluded. The boot veil, progress, and status transitions are real interface motion and are counted, but they are listed separately above so nobody mistakes loader motion for content motion. Excluding the 0ms events leaves 57 rendered events, dominated by the 32 monospace label fades. An earlier domcontentloaded capture recorded only the 4000ms watermark pulse, which is why the load-mode pass is the one cited. Canvas-internal aircraft motion produced no DOM animation events and is therefore described, not measured.

## Responsive

At 390 by 844 the page showed no horizontal overflow: scroll width equalled inner width at 390px, root font stayed 16px, and body height was 60568px. The watermark glyph is removed below 48rem. The centred navigation labels collapse, leaving wordmark and Contact. Telemetry corners stack into a single lower-left column with 1rem insets, widening to 2.5rem insets at the large breakpoint. Mission chapters become single-column with the placeholder above the text. The short-viewport query caps overlay width and steps type down when height is at most 37.5rem, which matters for landscape phones. Touch targets for Contact, Request Access, and footer links must be at least 44px tall even though the type is small. The canvas must resize with device pixel ratio capped at 2 to protect battery, and must pause rendering when the tab is hidden or the hero is far off screen.

## What does not exist

There is no video, no audio, no pricing table, no plan comparison, no testimonial, no logo wall, no blog index, no search, no account sign-in, no shopping cart, and no cookie-consent banner in the captured interface. There is no hamburger drawer, no mega menu, and no breadcrumb. There are no rounded cards, no drop shadows beyond the status-dot glow, and no light-mode theme. The demonstration form does not submit anywhere. Coordinates, statistics, and mission outcomes are fictional dressing and must not be presented as real operational data. The ripple rings, spring presets, and character reveals are declared in code but were not triggered during capture, so their exact on-screen choreography is unverified.

## Build

Build as a single-page application with a component structure mirroring the chapters: navigation, boot overlay, canvas stage, telemetry overlay, mission chapters, coverage statement, demonstration block, and footer. A WebGL library such as three.js is appropriate for the aircraft scene, with a free alternative being a hand-written WebGL2 renderer or a 2D canvas drawing of the terrain grid and reticle if bundle size matters more than fidelity. Use a motion library for the label fades, alert sequences, and springs, or the Web Animations API directly, which covers every rendered row in the table without a dependency. Smooth scrolling may use a dedicated smooth-scroll library; the free alternative is native scrolling with scroll-linked progress computed from scroll position, which is honestly closer to how the chapters behave. Pin the canvas with position sticky inside a tall scroll container, drive chapter state from an IntersectionObserver or a scroll-progress calculation, and keep all overlay text in the DOM so it stays selectable and accessible. Lazy-load the canvas code after first paint so the boot readout appears immediately. Self-host the fonts with font-display swap. Keep the whole page free of third-party trackers and external requests beyond fonts and the placeholder assets you generate locally.

## Verify

Check the following before calling the build done. One: search the codebase for video tags and video file extensions and confirm zero results. Two: confirm every hex value in §1 appears literally in the stylesheet. Three: at 1920 by 1000, reload and confirm the veil fades in 500ms, the progress fill animates over 700ms, the status cluster fades over 700ms, and the navigation labels fade over 250ms. Four: scroll the full page and confirm chapter labels cross-fade at 250ms, alert rows reveal at 500ms, and the resolution ticker appears after the third mission chapter. Five: at 390 by 844, confirm no horizontal overflow, no watermark glyph, and a single-column telemetry stack. Six: enable reduced motion and confirm no pulsing, no ripple, no parallax, and all labels visible in final states. Seven: tab through the page and confirm visible focus on Contact, Request Access, and every footer link. Eight: confirm the only email address anywhere is hello@skywarden.example and that it never ends a sentence. Nine: confirm no real company, place, coordinate, or person is named anywhere, and that every image is a labelled placeholder. Ten: block WebGL and confirm the static placeholder fallback keeps the page readable.

Honesty caveats for the builder: this specification was assembled from served markup, stylesheet dissection, script literals, and headless DevTools-protocol animation capture. No live human browser session was used, so hover states, click choreography beyond the captured transitions, and the exact look of the canvas scene are reconstructed from code, not observed. Declared-but-untriggered motion is labelled as such in the table. Treat those rows as faithful transcriptions of intent, not as witnessed behaviour.
