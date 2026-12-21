---
title: Kaito Mori Playable 3D Portfolio World
sourceUrl: https://longhoang-lyo.com
siteType: Portfolio
author: agot
tags: webgl game portfolio, hud interface, joystick controls, startup loader, case study overlay
---

# Kaito Mori Playable 3D Portfolio World

## Role

You are a creative developer rebuilding a designer-developer portfolio that is played like a small 3D game rather than scrolled like a document. You work from measured values: durations, easing curves, hex colours, z-index layers, and breakpoints in this specification were read from the served HTML, CSS bundles, and JavaScript entry chunk of the reference site, and a rendered animation capture confirmed part of the motion live. The 3D scene internals (meshes, physics, shaders) cannot be read from CSS, so this specification fixes everything around the canvas exactly, and describes the canvas world by its interface contract: what the visitor does, what the HUD shows, and which overlays open. Anything not observed is labelled not observed rather than invented.

## Goal

Build a single-viewport portfolio for the fictional designer-developer Kaito Mori. The visitor waits through a short startup loader with twin spinning marks and a five-segment progress bar, then enters a full-screen WebGL world they move through with keyboard or an on-screen joystick. A game-style HUD frames the world: an aim crosshair at centre, chunky hand-drawn-feeling buttons whose outlines boil like rough animation, fast-travel icons to sections, a settings popup, a tutorial card, and a power-core interaction. Walking to a project opens an expanded item card; choosing it opens a full-screen case-study page that scrolls normally. About and contact live as overlay pages with a carousel, skill banners, social links, and an email popup form. Behind everything, a visually hidden text layer carries the same content for search engines and assistive technology, and a rotate-device prompt appears on portrait phones.

## Rules

- Fictionalise everything: the person, the city, the projects, the metrics, the email address, and the social handles are invented. Project names in this specification are fictional language-learning products created for the rebuild.
- No currency symbols and no currency codes anywhere. A budget field exists in the email popup; label its options in words, for example "under five thousand" and "five to fifteen thousand", with no symbol or code.
- Contact addresses use the reserved example domain in mid-sentence position only, for example: write to hello@kaito-mori.example for project enquiries and expect a reply within three working days.
- No photographs of real people. Portraits, project screenshots, and 3D character renders are labelled placeholder panels stating subject and ratio.
- Motion values are exact: use the millisecond durations and cubic-bezier curves in section 8A.
- The canvas is decorative enhancement, never the only path to content: the hidden text layer and overlay pages must expose every project, the about text, and contact routes without WebGL.
- Respect prefers-reduced-motion exactly as the reference does: a global rule kills all transitions and animations, and button components repeat the kill locally.

# Replica Specification

## §1 Palette and type

The interface palette is a dark ink neutral ramp with one acid-lime brand colour, defined as CSS custom properties. Measured values:

- --palette-neutral-5: #11121a (deepest ink; popup and case-study background, text on lime).
- --palette-neutral-10: #191b24, --palette-neutral-20: #272935, --palette-neutral-30: #393b49 (raised surfaces and borders).
- --palette-neutral-35: #8f93a5, --palette-neutral-50: #717588, --palette-neutral-60: #686a77 (muted text steps).
- --palette-neutral-80: #dfdfe2 (light text on dark), --palette-neutral-100: #ffffff.
- --palette-brand-10: #beef74 and --palette-brand-20: #c7ff72 (the lime; brand primary resolves to the brighter #c7ff72, also used at 95 percent opacity as #c7ff72f2 for filled surfaces).
- Status reds #f42f4c and #f6556d; status yellows #fec83e and #fee763.
- Accent primary is the CSS colour keyword gold, used sparingly.
- Scrim blacks appear as #000000eb (92 percent), #000000d9 (85 percent), #00000080 (50 percent), and #00000026 (15 percent); hairlines on dark use #ffffff1f and #ffffff14.

Typography pairs a chunky display face with a humanist sans. Display: a custom font loaded as woff2 (a custom face in the reference; substitute a similarly rounded heavy display face and keep the name fictional in code, for example "Mori Display"), fallback display, sans-serif. Body and UI: Barlow at weights 400, 500, 600, 700 from a public font CDN. Mono stack for labels and numbers: JetBrains Mono, Fira Code, Menlo, Monaco, Courier New, monospace. Weight tokens run 400 regular through 900 black. Type scale tokens: label 1.1rem, body small 1.3rem, body medium 1.4rem, body large 1.6rem, title medium 1.8rem, title large 2rem, headline small 2.4rem, headline medium 3.2rem, headline large 3.8rem, display large 7.2rem. The root font size is scaled so 1rem equals 10px at desktop widths (spacing and component sizes below assume that). Spacing tokens: 2xs 0.2rem, xs 0.4rem, xsm 0.6rem, sm 0.8rem, md 1.2rem, base 1.6rem, lg 2rem, xl 2.4rem.

Motion tokens, measured exactly: --transition-fast is 110ms cubic-bezier(0.2, 0.8, 0.2, 1); --transition-normal is 160ms with the same curve; --transition-medium is 230ms cubic-bezier(0.22, 1, 0.36, 1). Almost every interface transition in the bundles resolves to one of these three tokens; 110ms appears thirty times and 160ms eleven times across the measured declarations. Layer tokens: canvas 0, viewport filter 1, touch layer 10, controls 20, tutorial 80, action point 90, HUD 100, cinematic 600, transition 700, death screen 710. Yes, there is a death screen layer; the world can kill the character, and a full-screen death overlay exists at z-index 710. Its exact copy was not observed; label it in the rebuild as a respawn overlay with a single retry button.

## §2 Startup intro loader

The first paint is a fixed full-viewport startup intro above everything (loading z layer), pointer-events none, background transitioning over the medium token (230ms cubic-bezier(0.22, 1, 0.36, 1)) from transparent. Contents, from the served markup:

- A title graphic (preloaded SVG) at the top.
- A loading stage containing a loader shell: a label row with the text PREPARING RENDERER... in mono uppercase, and a spinner made of two copies of a settings-gear icon, left and right.
- The left spinner icon rotates 0 to -360 degrees over 6000ms linear infinite; the right icon rotates the opposite direction over the same 6000ms linear infinite. A rendered capture confirmed both animations running at exactly 6000ms linear.
- A progress bar drawn as inline SVG with five segment bars (ids bar_1 to bar_5) that fill as assets load. Segment fill timing is driven by load progress, not a fixed duration; do not fake a timed fill.
- A hint line that runs a one-shot sequence: opacity 0 and visibility hidden at 0 percent, visible at 10 percent, held visible to 80 percent, then faded out by 100 percent, over 3800ms with a 500ms delay, easing cubic-bezier(0.2, 0.8, 0.2, 1), fill forwards. In the reference the hint is a language note; in the rebuild write a fictional hint such as "Best experienced with sound on".
- A mute toggle button for intro audio, transitioning transform over the fast token (110ms).
- Font loading is gated: two hidden probe elements force the display and body fonts to load before the world reveals, so HUD text never swaps mid-game.

When loading completes the intro fades and is removed; the exact exit duration was not captured (the rendered capture still showed the intro spinner and a case-study surface, suggesting the capture ran during late load), so implement exit as opacity over the medium token, 230ms, and label it a reconstruction choice. The body itself is height 100dvh, touch-action none, grid-centred, overflow hidden: the page never scrolls; only overlay pages scroll internally.

## §3 The WebGL world and movement

A single canvas element with id webgl fills the viewport at z-index 0. It carries role img, tabindex 0, and an aria-label describing an interactive 3D portfolio world with projects, characters, and environment; keep an equivalent label in the rebuild. The reference stack, named in its own hidden text, is Three.js with WebGPU, a physics engine, GSAP for interface timelines, and custom shaders. Free equivalents: Three.js (MIT) for rendering, Rapier (Apache) or cannon-es for physics, GSAP (free tier) for timelines. If WebGL is unavailable, a fallback message states that the browser does not support WebGL and offers the portfolio details in text mode; reproduce that message and route to the hidden text layer made visible.

World contract for the rebuild: a small stylised island or room diorama with a player character, four project stations (one per fictional project in section 6), an about station, a contact station, and a power-core object. Movement is WASD and arrow keys on desktop; on touch devices a virtual joystick appears where the thumb lands (section 5). Approaching a station shows an action-point prompt at z-index 90; activating it opens the expanded item card (section 6). Falling off the world or touching a hazard triggers the death-screen overlay at z-index 710 with a respawn button. Scene art direction, character design, and physics feel were not observable from CSS or the capture and are the builder's choice within the palette; placeholder geometry in ink and lime is acceptable and must be labelled as placeholder in code comments.

## §4 HUD, aim crosshair, and buttons

The HUD sits at z-index 100 above the canvas. At screen centre an aim crosshair is built from four parts (top, bottom, left, right); a rendered capture measured each part transitioning transform over 230ms cubic-bezier(0.22, 1, 0.36, 1), the medium token, as the crosshair opens and closes around interactive targets. Build the crosshair as four 2px bars offset from centre, spreading outward by a few pixels over that 230ms curve when an action point is in range, closing when it is not.

Buttons share one component. Measured behaviour:

- Base button height 4.4rem, icon size 2rem, inline padding 2.4rem, gap 0.8rem. It transitions transform over the fast token (110ms cubic-bezier(0.2, 0.8, 0.2, 1)) and colour and opacity over the normal token (160ms, same curve).
- Hover (fine pointers only) lifts the button translateY(-0.2rem); active press returns it to translateY(0). The label inside transitions transform over 110ms; the icon transitions transform, filter, and colour over 110ms.
- The call-to-action variant is wider: width calc(height times 2.4), padding 0.3rem inline 2.6rem bottom 0.7rem, text colour ink #11121a on a lime overlay graphic, transitioning transform 220ms cubic-bezier(0.16, 1, 0.3, 1) and colour 160ms ease-out. Its backdrop pseudo-element transitions transform over the same 220ms curve.
- Close buttons transition transform 110ms and opacity 160ms; their icon background colour transitions 110ms; a background variant fades its backdrop opacity and background-image over 110ms.

The signature effect is the boiling line: primary and call-to-action button backdrops, popup surfaces, the expanded item card, the power core, the tutorial panel, and the case-study table-of-contents surface all run a 450ms steps(4, end) infinite keyframe animation that jitters clip-path polygon points and applies tiny transforms (translate up to about 0.155rem, scale 0.995 to 1.005, rotate plus or minus 0.31 degrees) through four poses, like hand-drawn boil. A rendered capture confirmed this animation running at 450ms on the case-study contents surface, though the capture reported linear timing where the stylesheet declares steps(4, end); trust the stylesheet for the steps and note the discrepancy. Apply the boil to outline surfaces only, never to text, and kill it under reduced motion.

Fast-travel icons jump the character between sections. Each icon transitions transform over 160ms; its label fades and slides with opacity and transform over 160ms. The work fast-travel icon image rotates continuously: 0 to 360 degrees over 3000ms steps(5, end) infinite, a choppy five-step spin matching the boil aesthetic.

## §5 Touch joystick and rotate-device prompt

On coarse pointers a touch layer (z-index 10, pointer-events none, overflow hidden) hosts a virtual joystick. Measured geometry: the base is 10rem by 10rem, absolutely positioned, centred on the touch point with translate(-50%, -50%) scale(0.88) at rest, opacity 0 and visibility hidden, transitioning opacity, transform, and visibility over the fast token (110ms). A blurred backdrop disc behind it fades opacity over 110ms. The knob transitions transform and filter over 110ms while returning to centre; while actively dragged it has transition none so it tracks the thumb exactly. When the stick engages, the base scales from 0.88 to 1 and fades in; on release it reverses over the same 110ms.

Portrait phones get a rotate-device prompt: a phone outline graphic animated over 2800ms cubic-bezier(0.4, 0, 0.2, 1) infinite, holding rotate(-90deg) scale(0.94) at 0 to 12 percent, rotating to 0deg scale(1.04) at 42 to 68 percent, and returning by 88 to 100 percent. Media queries supporting this include orientation portrait, height at or below 26rem, and width at or below 48rem. The prompt text is fictionalised, for example "Rotate your device for the full world".

## §6 Project stations, expanded card, and case-study page

Four fictional projects stand in the world and in the hidden text layer, mirroring the reference structure of language-learning products: a character-script dictionary superapp with exam preparation, a second dictionary and learning ecosystem, a conversation-practice app with pronunciation scoring, and a news-based reading app. Metrics are invented and written in words or plain counts, for example "serving over five million learners". Each station opens an expanded item card whose surface boils (section 4). Card entrance and exit are GSAP timelines measured in the entry chunk: enter fades the root overlay to opacity 1 over 300ms ease power2.out while the card scales from 0.88 and y offset 16px to scale 1 and y 0 over 350ms; exit scales the card to 0.92 and y 10px with opacity 0 over 200ms ease power2.in, then fades the root out over 200ms. The 350ms card tween easing was truncated in the minified chunk; use power2.out to match its sibling and label it inferred.

From the card, a call-to-action opens the case-study page: a full-viewport overlay (100vw by 100dvh) at popup z-index plus 50, background ink #11121a, overscroll contained, touch-action pan-y so it scrolls internally while the world behind stays frozen. It transitions opacity and visibility over 300ms cubic-bezier(0.22, 1, 0.36, 1). Inside: a sticky table-of-contents surface with the boiling outline, contents items fading opacity over 150ms, previous and next navigation buttons transitioning transform over 110ms, and extended case-study content with labelled placeholder screenshots. Closing returns to the world with the same 300ms fade.

## §7 About page, contact, popups, tutorial, power core

The about overlay page contains a carousel of cards transitioning transform 350ms cubic-bezier(0.25, 1, 0.5, 1), dots transitioning background-color and transform over 250ms, and a philosophy icon whose layers transition transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1) (an overshoot curve) with opacity and filter over 350ms. Skill banners transition opacity, colour, and transform over 110ms, with a chevron rotating over 300ms. Social links transition background-color and transform over 110ms; their icons transition filter over 110ms.

Contact opens an email popup form whose surface boils; fields transition transform over 160ms, and the budget field backdrop fades opacity over 110ms. Budget options are written in words with no currency symbol or code. A settings popup (sound, quality, controls) and a controls popup share the boiling surface treatment. A tutorial card at z-index 80 teaches movement on first entry; its panel boils. The power-core object is a HUD-anchored widget transitioning width and top over 160ms; its dropzone transitions transform over 160ms, a warning fades opacity over 110ms, and a failed drop shakes it: translateX 0 to -0.8rem to 0.8rem to 0 over 300ms. Behind-the-scenes page links and tech cards transition colour over 110ms, with an underline colour transition at 110ms.

The hidden text layer mirrors everything for crawlers and screen readers: a visually hidden H1 with the fictional name and role, navigation links Home, Work, About, Contact, a Work section listing the four projects with descriptions, an About paragraph (nearly five years in education technology and smart home, one failed startup, a commitment to interactive 3D), a Contact section with the example-domain address mid-sentence and three fictional social handles, and a stack section naming the rendering, physics, and animation libraries. Structured data in the reference describes a Person; reproduce it with fictional details only.

## §8A Motion Table

Sources: CSS-measured from the served bundles and inline style block; JS-literal from the entry chunk; CDP-rendered from a live capture that recorded nine animation events (two spinner rotations, one 320ms opacity transition, four crosshair part transitions, and two boiling-line animations) with mobile emulation at 390 by 844 showing no horizontal overflow. Live visual operation of the world was not available to the capture worker, so in-world behaviour is specified by interface contract, not observation.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Loading | Left spinner icon, rotate | 0 to -360deg loop | 6000ms infinite | linear | CSS-measured and CDP-rendered |
| 2 | Loading | Right spinner icon, rotate | 0 to 360deg loop | 6000ms infinite | linear | CSS-measured and CDP-rendered |
| 3 | Loading hint | Hint line, opacity and visibility | hidden to shown to hidden | 3800ms, delay 500ms, forwards | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 4 | Intro state change | Startup intro background-color | transparent to state colour | 230ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured |
| 5 | Always on surfaces | Boiling outline, clip-path and transform | four jitter poses loop | 450ms infinite | steps(4, end) in CSS; capture reported linear | CSS-measured and CDP-rendered |
| 6 | Hover button | Button transform lift | translateY(0) to translateY(-0.2rem) | 110ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 7 | Button state | Button colour and opacity | rest to state | 160ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 8 | Hover call-to-action | CTA transform and backdrop | rest to lifted | 220ms; colour 160ms | cubic-bezier(0.16, 1, 0.3, 1); ease-out | CSS-measured |
| 9 | Target in range | Aim crosshair four parts, transform | closed to spread | 230ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP-rendered |
| 10 | Overlay fade | Unattributed element, opacity | state change | 320ms | ease | CDP-rendered, element not identified |
| 11 | Touch engage | Joystick base opacity, transform, visibility | hidden scale(0.88) to shown scale(1) | 110ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 12 | Thumb drag | Joystick knob transform | follows thumb | transition none while active; 110ms return | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 13 | Portrait phone | Rotate-device phone graphic | rotate(-90deg) scale(0.94) to rotate(0) scale(1.04) loop | 2800ms infinite | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured |
| 14 | Always | Work fast-travel icon image, rotate | 0 to 360deg loop | 3000ms infinite | steps(5, end) | CSS-measured |
| 15 | Hover fast-travel | Icon transform; label opacity and transform | rest to raised, label shown | 160ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 16 | Open project card | Root overlay opacity; card scale and y | 0 to 1; scale(0.88) y 16px to scale(1) y 0 | 300ms root; 350ms card | power2.out; card easing inferred power2.out | JS-literal |
| 17 | Close project card | Card scale, y, opacity; root opacity | scale(1) to scale(0.92), y 10px, fade; root fade | 200ms card; 200ms root | power2.in | JS-literal |
| 18 | Open case study | Case-study page opacity and visibility | hidden to shown | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS-measured |
| 19 | Contents hover | Case-study contents item opacity | dim to full | 150ms | not stated | CSS-measured |
| 20 | About carousel | Carousel card transform | position to position | 350ms | cubic-bezier(0.25, 1, 0.5, 1) | CSS-measured |
| 21 | Carousel dot | Dot background-color and transform | inactive to active | 250ms | not stated | CSS-measured |
| 22 | Philosophy icon | Icon layers transform, opacity, filter | stacked to fanned | 450ms transform; 350ms opacity and filter | cubic-bezier(0.34, 1.56, 0.64, 1) | CSS-measured |
| 23 | Skill banner | Banner opacity, colour, transform; chevron rotate | rest to active | 110ms; chevron 300ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 24 | Email form field | Field transform; budget backdrop opacity | rest to focused | 160ms; 110ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 25 | Power core state | Core width and top; dropzone transform; warning opacity | state to state | 160ms; 160ms; 110ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |
| 26 | Failed drop | Power-core dropzone shake, translateX | 0 to -0.8rem to 0.8rem to 0 | 300ms | not stated | CSS-measured |
| 27 | Close button | Transform and opacity; icon background | rest to hover | 110ms; 160ms; 110ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS-measured |

Library notes: interface timelines use GSAP (power2 eases measured in the entry chunk); rendering uses Three.js class tooling with physics; all have free tiers or permissive licences. A no-library fallback can reproduce rows 16 and 17 with CSS transitions at the same durations, approximating power2.out with cubic-bezier(0.25, 0.46, 0.45, 0.94). Reduced-motion fallback is measured, not invented: a global media rule sets scroll-behavior auto and transition none and animation none with !important on every element and pseudo-element, and button components repeat transition none and animation none locally. Forced-colours mode is also handled: interactive elements gain a 0.2rem solid canvastext border and forced-color-adjust none. Scroll behaviour: the page itself never scrolls (100dvh, touch-action none); only the case-study and about overlays scroll internally with overscroll contained.

## Responsive

Measured media queries include width at or above 120rem and 160rem (large-display scaling of the root size), width at or below 48rem, combined coarse-pointer queries at 60rem, orientation portrait, height at or below 26rem, hover-capable fine-pointer gating for hover lifts, and forced-colours. Behaviour:

- Desktop fine pointer: keyboard movement, hover lifts active, joystick hidden, HUD at full scale.
- Coarse pointer or width at or below 60rem: joystick enabled, hover lifts disabled, tap targets stay at the 4.4rem button height.
- Width at or below 48rem: compact HUD, smaller title graphic, case-study contents collapse above content.
- Portrait phone or height at or below 26rem: rotate-device prompt with the 2800ms phone animation overlays the world.
- Width at or above 120rem and again at 160rem: root font size steps up so the rem-based HUD scales with the display instead of shrinking relative to it.
- Mobile emulation in the rendered capture (390 by 844) showed no horizontal overflow.

## What does not exist

- No conventional scrolling homepage, hero headline, or section stack; the world and HUD replace them, and the only extended text lives in overlays and the hidden layer.
- No video anywhere: the served HTML contains zero video elements and zero video file references.
- No blog, pricing page, services list, or testimonial section.
- No prices or currency anywhere; the only money-adjacent element is the email popup budget field, specified in words.
- No source maps are published for the application chunks, so original component source was not recoverable; lazy route chunks beyond the entry and stylesheet bundles were not dissected, and in-world animation values beyond the nine captured events are not recorded.
- The death-screen copy, character design, and scene layout were not observed; only the layer token proves the death overlay exists.
- The 320ms opacity transition in the capture could not be attributed to a named element and is recorded unattributed rather than assigned by guesswork.

## Build

Build a single page with a canvas world, HUD, and overlay system. Load order: inline critical CSS for the startup intro so the loader paints before bundles arrive, preload the title graphic and display font, gate reveal on font probes and asset progress filling the five progress segments. Implement the token system exactly (palette, spacing, type scale, three transition tokens, z layers). Implement buttons with the boil keyframes on backdrop pseudo-elements, the crosshair with 230ms part transitions, the joystick with 110ms engage and transition-none dragging, popups and cards with the measured GSAP timelines, the case-study overlay with internal scroll, the about carousel, the email popup with worded budget options, the rotate-device prompt, the death overlay with respawn, and the visually hidden text layer with fictional structured data. Add the measured reduced-motion kill rule and forced-colours borders. Keep every name, project, metric, and handle fictional; the example-domain address appears only mid-sentence.

## Verify

Check the finished build against this list: loader shows twin counter-rotating spinner icons at 6000ms linear and a five-segment progress bar, then reveals the world; hint line runs its 3800ms sequence after a 500ms delay; buttons lift 0.2rem on hover in 110ms and their outlines boil at 450ms steps(4, end); call-to-action transitions at 220ms cubic-bezier(0.16, 1, 0.3, 1); crosshair parts spread in 230ms cubic-bezier(0.22, 1, 0.36, 1); joystick base fades and scales in 110ms and the knob tracks the thumb with no transition while dragged; portrait phone shows the rotate prompt cycling at 2800ms; project card enters at 300ms and 350ms and exits at 200ms and 200ms with power2 eases; case-study overlay fades in 300ms and scrolls internally without moving the world; about carousel moves at 350ms and philosophy layers overshoot at 450ms cubic-bezier(0.34, 1.56, 0.64, 1); failed power-core drop shakes 0.8rem each way in 300ms; with prefers-reduced-motion every transition and animation is none; with WebGL disabled the text fallback appears; no currency symbol or code appears anywhere; no real person, project, city, or handle from the reference appears anywhere.
