---
title: Rowan Ellery — Engineer Portfolio
sourceUrl: https://danny-garcia.com
siteType: Portfolio
author: agot
tags: portfolio, engineer, webgl, dark, timeline
---

# Rowan Ellery — Engineer Portfolio

## Role

You are a senior front-end engineer building a single-page personal portfolio for a fictional senior product software engineer named Rowan Ellery. You write semantic HTML, one hand-authored stylesheet, and a small amount of JavaScript, plus a self-contained WebGL scene. You do not use a component framework, a CSS utility framework, or a page builder. Every number in this specification is a requirement, not a suggestion: colours are given as hex values, sizes in pixels or rems at a 16px root, and timings in milliseconds.

## Goal

Build one dark, quiet, text-first page that reads like a printed curriculum vitae floating over a living background. The page has exactly five content regions in order: a two-line name masthead, a large intro paragraph, a "How I work" panel, a "Work" timeline with five employer entries, and a footer contact line. Behind all of it, fixed to the viewport and never intercepting clicks, a WebGL canvas renders a small flock of soft, pale, rounded cubes that fall, tumble, collide, and settle under simulated physics, drifting in response to the pointer and to scroll position. The text must remain fully readable with JavaScript disabled, with WebGL unavailable, and with reduced motion requested. The finished page should feel calm and expensive: near-black background, warm bone-coloured type, frosted translucent green-black panels, very large type, generous vertical rhythm, and only two entrance fades plus the ambient cube simulation as motion.

## Rules

- One page only. No routing, no navigation bar, no menu, no hero image, no cards with shadows, no icons, no logos, no photographs, and no decorative badges.
- All copy is fictional and written for Rowan Ellery. Do not copy real names, employers, metrics, or sentences from any existing site. The employer names, dates, and achievements in this specification are invented placeholders with the same shape and density as a real senior engineer's history; keep that density.
- Media is limited to the WebGL canvas. There are no images, no video, and no embedded media anywhere on the page. If WebGL fails, the page is simply the dark background and the text.
- The canvas layer is `position: fixed`, inset to the top, left, and right edges, `height: 100vh` with a `height: 100lvh` override so it extends behind mobile browser chrome, `z-index: 1`, and `pointer-events: none`. Content panels sit at `z-index: 2`.
- Entrance motion is exactly two opacity fades. Nothing translates, scales, rotates, or parallaxes in the DOM. The only continuous motion is inside the canvas.
- Links are underlined by default and lose their underline on hover, instantly, with no transition. Focus states must remain visible: use a 2px solid outline in the primary colour with a 3px offset for keyboard focus.
- Respect `prefers-reduced-motion`: render the name and intro at full opacity immediately, and render the cube scene as a single static frame (or omit the canvas entirely) instead of animating.
- The page must work with JavaScript disabled: a `no-js` class on the root element forces the name and intro to full opacity, and an inline script removes that class as the first thing in the head.
- Do not add analytics, consent banners, chat widgets, newsletter forms, or social embeds. The footer contains plain text links only.
- Keep the stylesheet hand-written and readable, organised as: reset, font faces, custom properties, base, canvas layer, grid layout, masthead, type classes, timeline, footer, two media queries, one keyframe block.

# Replica Specification

## §1 Palette and type

Colours, exactly:

- Page background: `#0f0f10` (near-black with a hint of warmth).
- Primary (links, masthead, employer names, cube tint): `#d1c5ad` (warm bone / pale sand).
- Secondary (body text): `#c8c8c8` at 85 percent opacity, i.e. `rgba(200, 200, 200, 0.85)`.
- Tertiary (timeline panel fill): a very dark desaturated green at 50 percent opacity, `hsla(88, 25%, 11%, 0.5)`, approximately `#1e2415` at half strength over the background.
- Fourth (timeline header panel fill): `hsla(88, 28%, 6%, 0.65)`, approximately `#12150b` at 65 percent strength.
- Theme colour meta value: `#000000`.

Define these as custom properties `--c-primary`, `--c-secondary`, `--c-tertiary`, and `--c-fourth`, plus `--v-space: 6rem` (96px), `--f-weight: 600`, and `--border-radius: min(10vw, var(--v-space))`. The radius therefore grows with viewport width but never exceeds 96px.

Type: one humanist sans family throughout, declared with local `@font-face` files in weights 200, 400, 500, 600, 700, and 900, each with an italic companion, falling back to a system sans stack (`Avenir, "Helvetica Neue", sans-serif` style fallbacks are acceptable; any clean humanist sans is acceptable if the licensed files are unavailable). Root font size is 16px, base line height 1.5. Only three type classes exist:

- Masthead name: 6.5rem (104px), weight 700, line height 0.8, no underline, two lines with a hard line break between first and last name.
- `.type-primary`: 3rem (48px), weight 600, line height 1.4. Used for the intro paragraph and each employer name heading.
- `.type-secondary`: 1.4rem (22.4px), weight 600, line height 1.4. Used for date ranges, rendered oblique on their own line under the employer name.
- `.type-header`: 2rem (32px), weight 600, line height 1.4, centred, `font-variant-caps: all-petite-caps`. Used for the "How I work" and "Work" section labels.
- Timeline description text: 1.5rem (24px), weight 400, line height 1.5, `text-wrap: pretty`.
- Footer text: 1.5rem (24px), weight 600, line height 1.4.

There is no uppercase tracking, no eyebrow labels, no small print, and no monospace anywhere. Hierarchy comes only from size and weight.

## §2 Page grid and layout skeleton

The `main` element is a CSS grid with columns `1fr 6fr 4fr 1fr` and rows `1fr 3fr auto auto auto`, with named areas in this order: a header row (masthead spanning the middle two columns), an intro row (intro in the 6fr column only, leaving the 4fr column empty so the paragraph measure stays narrow and the cubes show through on the right), a "how I work" row spanning both middle columns, a work row spanning both middle columns, and a footer row spanning all four columns. The masthead aligns to the end of its row (`align-self: end`) with a top margin of `--v-space` (96px). The intro also aligns to the end of its row with vertical margins of 96px. Each timeline section has a top margin of 96px. The effect is a tall first viewport: name low-left, intro below it, empty dark space to the right where cubes drift, then the frosted panels begin.

Inside each timeline entry the grid is columns `1fr 5fr 5fr 1fr` with areas: empty, employer column, description column, empty. The employer heading and the description both have a top margin of half the vertical space (48px). Entry padding is 48px top, 0 sides, 96px bottom. The section header entry ("Work") has padding 0 top, 0 sides, 48px bottom, its label spanning both middle columns, the darker fourth-colour fill, and a stronger backdrop blur (see §5). The footer uses the same `1fr 5fr 5fr 1fr` columns with its content spanning the middle two, padded 96px top and bottom.

## §3 Masthead and intro

The masthead is an `h1` containing a single link to the home page with the text "Rowan" on line one and "Ellery" on line two, separated by a line break element. It starts at opacity 0 with `will-change: opacity`. When the document has finished parsing and a `loaded` class is added to the root element, it fades to opacity 1 over 2000ms after a 250ms delay, ease-out, fill mode forwards. With JavaScript disabled it is simply visible. There is no tagline, no role line, and no avatar next to the name; the name alone, at 104px in bone colour, is the entire brand mark.

The intro is one paragraph at 48px, weight 600, in the secondary colour, with the first sentence naming the role and current employer and the second sentence stating the working philosophy. Fictional copy with the right shape: "Senior product software engineer at Northwind Commerce. I turn an understanding of people's needs into useful software, from early systems design to the details of the interface." It fades in over 2200ms after a 500ms delay, ease-out, fill forwards, starting from opacity 0. The two fades overlap deliberately: the name is about one eighth visible when the intro begins, and the intro finishes 450ms after the name. Nothing else on the page animates on load; the timeline panels are present from the first paint, below the fold.

## §4 The ambient cube scene

A fixed canvas behind everything renders instanced rounded cubes with a physical material: clearcoat-style sheen, roughness around 0.4, slight emissive lift tinted by the primary bone colour `#d1c5ad`, tone mapping exposure 3, physically correct lights, antialiasing, alpha enabled, high-performance power preference. The camera is a perspective camera with a 10 degree field of view, near plane 10, far plane 50, positioned at z = 30, which makes the scene feel almost orthographic and very calm. One directional light, colour `#ffffff` at intensity 3 with a warm tint (hue 0.1, saturation 1, lightness 0.95), sits at (-1, 1.75, 1) scaled by 2, casting shadows from a 2048 by 2048 shadow map with an orthographic frustum of 4 units in each direction and far plane 8. Cubes cast and receive shadows on each other.

Cube count scales with viewport width: map width from the range 300px to 2000px onto 5 to 30 cubes, rounded. So a phone gets about 5 cubes, a 1440px laptop about 22, and a wide monitor 30. Each cube is a unit box geometry (1 by 1 by 1) with per-instance random values feeding the shader so no two cubes shade identically, and per-instance scale. A physics simulation running at a fixed 60 steps per second (timestep 1/60) integrates positions, quaternions, and scales; the render loop interpolates between the previous and current physics states using the elapsed fraction of the step, clamping frame delta to 50ms. New cubes are spawned one at a time, roughly every 5 frames of accumulated time, until the target count is reached, so the flock assembles gradually over the first seconds rather than appearing all at once. When a cube's scale collapses to 0.001 or below, its random seed is re-rolled so it re-enters with fresh shading.

Interaction, all passive and never blocking scroll: pointer position is normalised to x in [-1, 1] and y in [-1, 1] (y inverted). A smooth pointer vector lerps toward the target with a factor of `1 - 0.85^(delta*60)` per frame. On non-narrow viewports an invisible sphere of radius 1 follows the raycast pointer point on the z = 0 plane and pushes cubes away; its scale lerps toward 0.1 normally, or toward `0.25 + 0.5 * distanceSquared` between smoothed and target pointer when the pointer is over a link, so hovering a link visibly swells the disturbance and shoves nearby cubes harder. The sphere also rotates around z by -0.2 times its current scale per frame. On narrow viewports (max-width 736px, or a phone platform) there is no pointer sphere; instead the target point drifts on its own along `x = cos(t * pi) * 0.25`, `y = cos(t) * 0.5`, where t advances 0.01 per frame at 60fps, giving a slow autonomous wander. Scroll position is normalised to [0, 1] over the scrollable height and smoothed with a factor of `1 - 0.99^(delta*60)`; cube scale is multiplied by `max(1 - smoothedScroll, 0.25)`, so cubes shrink to a quarter of their size by the bottom of the page and the footer sits over a nearly empty field. A per-frame time uniform advances 0.01 per frame for shader variation. The scene pauses when the tab is hidden and resumes on visibility return, page show, and load; resize and orientation changes update the renderer size and camera aspect. Where supported, rendering runs in a worker with an offscreen canvas; if the worker errors or does not report ready within 5000ms, fall back to rendering on the main thread with a fresh canvas element. That fallback, and the 5000ms timeout, are requirements, not optimisations.

Honest caveat: the exact shader source and physics solver internals were measured from served code, not observed in a live browser session for this specification. The behaviours above (counts, timings, lerp factors, light and camera numbers) are the measured constants; the visual result should be judged against the description: pale bone cubes, soft shadows, slow tumbling, gentle pointer disturbance, shrinking with scroll.

## §5 "How I work" panel

One timeline-styled section with a single entry. The left column holds the centred petite-caps label "How I work" at 32px. The right column holds two paragraphs at 24px. Fictional copy with the right shape: paragraph one explains that AI tooling gives more room to explore before committing, used to understand existing systems and examine design options, then shaping requirements with product managers around the problem. Paragraph two explains using agents to move implementation forward in parallel, reviewing changes, checking performance and security, and staying accountable through shipping and monitoring. The panel fill is the tertiary colour with `backdrop-filter: saturate(180%) blur(40px)` (including the vendor-prefixed form), so cubes drifting behind it become soft green-tinted blobs. The first entry of each timeline group has top corner radius `min(10vw, 96px)` and the last entry has the same radius on the bottom corners, making each group one continuous rounded slab divided only by the change in fill.

## §6 "Work" timeline

A header entry first: centred petite-caps "Work" label spanning both middle columns, fourth-colour fill, `backdrop-filter: saturate(180%) blur(60px)`, padding 0/0/48px. Then five employer entries, each with the employer name as a 48px heading (a link where a fictional site exists, plain text for the oldest), the date range beneath it at 22.4px oblique in the secondary colour, and two to four description paragraphs at 24px in the right column. Fictional entries with the right shape and density:

1. Northwind Commerce, 2024 to Present. Four paragraphs: building products for a developer ecosystem spanning partner monetisation, app publishing, automated review, and marketplace security; a rewrite simplifying app publishing plus a theme store redesign contributing roughly twenty percent install-base growth and ten percent click-through improvement; an internal review tool built with web components replacing an email process; introducing an AI coding assistant organisation-wide and mentoring engineers.
2. Fieldstone Finance, 2022 to 2024. Three paragraphs: full-stack features lifting a satisfaction score from around thirty to above sixty; client-side performance work improving interaction speed up to ninety-three percent with sub-400ms tail latency; modal routing, search and filter infrastructure, and a design system redesign.
3. Harbor Payments, 2021 to 2022. Four short blocks including one bulleted list item: launching a third-party apps platform; proposing and implementing a distributed interface toolkit; a dashboard navigation redesign; an internal view-container mechanism described as patented, with the key phrases in bold.
4. Summit Devices, 2014 to 2021. Two paragraphs: leading teams of up to twelve building flagship product pages and the first internal build systems; sites, apps, and prototypes for developer relations including enrolment and forum flows.
5. Brightline Interactive, 2012 to 2014. One paragraph, no link on the name: defining front-end process and strategy, interviewing candidates, distributing workloads, and hands-on development of responsive marketing experiences.

Bold text inside descriptions uses the default strong weight against the 400 body. Inline links inside descriptions are bone-coloured, weight 600, underlined, underline removed on hover. There are no logos, no location lines, no skill tags, and no "read more" expanders; the full history is simply printed.

## §7 Footer

One line at 24px weight 600 spanning the middle columns, padded 96px vertically: a sentence offering three social profiles and an email address, as plain underlined links in running text. Fictional shape: "You can follow me on [profile one], [profile two], and [profile three]. I read every email." The email link uses a placeholder address on the example domain, written so it is not the final token of a sentence, for example: write to hello@rowan-ellery.example and expect a reply within a week. No copyright line, no back-to-top button, no secondary navigation.

## §8A Motion Table

Trust order used here: rendered capture first, then measured stylesheet values, then script literals. Rows marked untriggered were measured in code but not exercised in the capture pass, because no live browser session was available for this specification; the capture was a scripted headless pass with scrolling, and hover, link-hover swelling, and worker-fallback paths were not triggered.

| # | Trigger | Element / property | From to | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Document parsed, loaded class added | Masthead opacity | 0 to 1 | 2000 / 250 / none | ease-out in stylesheet; capture reported the effect easing as linear, so implement ease-out and verify visually | None; runs once on load | Plain CSS animation; no library needed | Full opacity immediately | CDP + CSS |
| 2 | Document parsed, loaded class added | Intro paragraph opacity | 0 to 1 | 2200 / 500 / none | ease-out in stylesheet; capture reported linear, same note as row 1 | None; runs once on load | Plain CSS animation; no library needed | Full opacity immediately | CDP + CSS |
| 3 | Page load, then continuous | Cube flock spawn | 0 cubes to width-mapped count (5 at 300px, 30 at 2000px) | One cube about every 5 frames, roughly 83ms apart at 60fps; no fixed total | Linear spawn cadence; physics easing thereafter | Count fixed by width; scale shrinks with scroll (row 6) | Three.js instancing plus a physics worker; free alternative is a hand-written canvas 2D flock, accepting flatter shading | Static frame or no canvas | JS |
| 4 | Continuous | Physics integration and interpolation | Previous state to current state | Fixed step 16.67ms (60 per second); render interpolation clamped to 50ms frame delta | Linear interpolation, quaternion slerp | None | Worker physics; free alternative is main-thread integration at the same step | Paused | JS |
| 5 | Pointer move (untriggered in capture) | Pointer sphere position and scale | Scale 0.1 resting; 0.25 plus 0.5 times squared pointer distance over a link | Continuous; smoothing factor 1 minus 0.85 to the power of delta times 60 for position, 1 minus 0.94 to the same power for scale | Exponential smoothing, no named easing | None; pointer is viewport-relative | Raycast onto z equals 0 plane; free alternative is direct normalised pointer mapping | No pointer disturbance | JS |
| 6 | Scroll | Cube scale multiplier | 1 at top to 0.25 floor at bottom | Continuous; scroll smoothing factor 1 minus 0.99 to the power of delta times 60 | Exponential smoothing | Directly scroll-driven, passive listener | Plain scroll listener; no library needed | Static scale | JS |
| 7 | Narrow viewport, continuous (untriggered in capture) | Autonomous wander target | x equals cos(t pi) times 0.25, y equals cos(t) times 0.5 | t advances 0.01 per frame; full x cycle about 200 frames, roughly 3333ms | Sinusoidal | None | Plain maths; no library needed | Paused | JS |
| 8 | Hover on any link | Link underline | Underlined to not underlined | 0 / 0 / none, instant | None | None | Plain CSS; no library needed | Same instant change | CSS |
| 9 | Worker error or 5000ms ready timeout (untriggered in capture) | Canvas renderer | Worker offscreen canvas to main-thread canvas | 5000ms timeout, then immediate swap | None | None | Offscreen canvas worker; free alternative is main-thread only | Same fallback, static frame | JS |
| 10 | Tab hidden then visible | Render loop | Running to paused to running | Immediate on visibility change | None | Scroll state re-synced on return | Page visibility events; no library needed | Remains paused/static | JS |

There are no other animations. In particular there is no scroll-triggered reveal for timeline entries, no hover lift on panels, no marquee, no pointer follower in the DOM, and no page transition.

## Responsive

Two breakpoints only, both shrinking the root size and the vertical rhythm rather than restructuring content. At max-width 834px: `--v-space` becomes 4rem (64px), root font size 14px (so the masthead computes to 91px and primary type to 42px), and the page grid columns become `1fr 8fr 2fr 1fr`. At max-width 736px: `--v-space` becomes 3rem (48px), root font size 12px (masthead 78px, primary type 30px after its own override to 2.5rem with line height 1.2), page columns `1fr 10fr 0fr 1fr`, and each timeline entry re-grids to columns `1fr 5fr 5fr 1fr` with rows `1fr auto` and areas: an empty rule row, employer spanning both middle columns, then description spanning both middle columns. So on a phone the employer name and dates sit above their description instead of beside it. A small masthead variant exists in the stylesheet (3rem, line break suppressed) for secondary pages; this one-page build does not need it, but do not invent a hamburger menu to replace it. The canvas narrow behaviour (autonomous wander, no pointer sphere) switches at the same 736px width. A scripted mobile pass at 390 by 844px reported no horizontal overflow and a computed masthead size of 24px for the small variant context; verify the main masthead at 78px in your build and treat any overflow as a bug. Touch targets: footer and description links are inline text; ensure line height gives at least 24px of vertical target and do not shrink footer type below 18px computed.

## What does not exist

No navigation, menu, search, blog index, project grid, case-study pages, testimonials, client logo wall, skills list, awards, photographs, avatar, video, audio, map, form, newsletter, cookie banner, theme toggle, language switcher, back-to-top control, progress bar, custom pointer, preloader, or page transition. No light mode. No print stylesheet is required, though the text must remain legible if printed. If a component is not named in this specification, do not add it.

## Build

Build as static files: one HTML document, one stylesheet, one small module script for state and pointer/scroll plumbing, one scene module, and optionally one render worker sharing the scene code. Keep the state object explicit: width, height, narrow flag, primary colour read from the computed custom property, normalised scroll, normalised pointer, over-link flag, and visibility flag; push state updates to the worker or scene on resize, scroll, pointer move, visibility change, page show/hide, and load. Add the `loaded` class on DOMContentLoaded from a tiny inline module so the fades start even if the scene is slow. Declare the viewport with `viewport-fit=cover` and theme colour `#000000`. Include a meta description naming the fictional engineer and role. Use semantic landmarks: one `main`, one `h1`, section labels as `h2`, employer names as `h3`, entries as `article`, footer as `footer`. The canvas container is decorative: mark it `aria-hidden` and keep it out of the tab order. Fonts: self-host the six weights with italics if licensed; otherwise use a humanist system stack and keep the same sizes and weights. The scene library may be a WebGL helper such as Three.js; the free alternative is raw WebGL, which is acceptable if the constants in §4 are preserved. Physics may be a small custom solver in a worker; do not add a general physics engine dependency heavier than the scene itself.

## Verify

Check each item and report pass or fail with evidence: (1) With JavaScript disabled, name and intro are fully visible and all five entries readable. (2) On load, the name reaches full opacity at about 2250ms and the intro at about 2700ms, with no transform motion. (3) Cube count is about 5 at 360px width, about 22 at 1440px, and 30 at 2000px or wider. (4) Moving the pointer pushes cubes; hovering a link swells the disturbance; scrolling to the footer shrinks cubes to a quarter scale. (5) At 736px and below, entries stack employer above description, the masthead computes to 78px, and there is no horizontal scrollbar at 390px. (6) Panels show backdrop blur of 40px, header panel 60px, both with 180 percent saturation, and corner radius never exceeds 96px. (7) Reduced-motion emulation shows static text and a static or absent scene. (8) Keyboard tabbing shows a visible focus outline on every link and never lands on the canvas. (9) Blocking the worker still renders the scene on the main thread within about five seconds. (10) No images, video, forms, or third-party embeds appear in the network log, and the only motion in the DOM is the two fades.
