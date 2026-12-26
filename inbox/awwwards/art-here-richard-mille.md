---
title: Vespera Prize — Beneath the Dome of Shadows
sourceUrl: https://artprize-shadows.com/
siteType: Portfolio & Agency
author: tole
tags: webgl, immersive, art-prize, scroll-journey, video-intro
---

# Vespera Prize — Beneath the Dome of Shadows

## Role

You are a senior creative developer building a single-page, full-viewport immersive exhibition site for a fictional art prize. The page is not a scrolling document in the ordinary sense: it is a fixed stage. A real-time 3D scene fills the screen behind everything, a cinematic video introduction plays over it, and the visitor then travels through seven "universes" — a prologue plus six artworks — by scrolling, swiping, or using a slim star-and-dot navigation rail. A closing index screen lists the six works and offers a restart. Every layer of chrome (header, navigation, sound toggle, custom cursor, scroll hints) floats above the scene; there is no footer, no article body, and no conventional page flow.

## Goal

Recreate the experience faithfully as a self-contained front-end build:

- A fixed full-screen 3D canvas (labelled placeholder scene is acceptable, see Rules) with soft dark gradient veils at the top and bottom edges.
- A video-led intro: huge exhibition title whose letter-spacing slowly tightens over several seconds while the title scales down and settles near the top, its colour shifting from white to deep navy, followed by a pill-shaped "Start exploring" call to action and a small "Best enjoyed with sound on" note.
- Seven stops on a scroll-driven journey: one prologue and six fictional artworks, each with an invented artist name and title.
- A navigation rail (vertical on larger screens, a horizontal pill along the bottom on small screens) with seven star-icon items, a sliding indicator, paired subsection dots, and — on desktop hover — the artist name and work title revealed to the left of the rail.
- A full-screen menu backdrop that shows one large centred emblem per stop while the rail is hovered or touched.
- A custom cursor: a small white disc with an eye glyph and a word-by-word staggered label that changes between "Click on the artwork to interact" (mouse), "Tap artwork for more" (touch), and "Back to main view" (while an artwork interaction is open, when the eye becomes a cross and the disc grows).
- Scroll/swipe hints with a thin progress bar inside artwork interactions, subsection dots with a "Scroll to know more" label, and a circular sound toggle whose waveform line animates continuously and flattens when muted.
- An outro index: video/image backdrop, the exhibition title again, six numbered artwork buttons in two columns, and an "Explore again" pill that restarts the experience.
- A portrait-only blocker for small landscape screens, and a white flash overlay used when returning home from the header.

All names, artists, works, and copy in this specification are fictional. Use exactly the fictional content given here; do not substitute real people, brands, institutions, or places.

## Rules

- Single page, fixed stage: the document itself does not scroll like an article. Lock overscroll, hide overflow on the root, and drive the journey from wheel, touch swipe, keyboard where sensible, and the navigation rail. Page height equals viewport height at both desktop and mobile sizes.
- Media are labelled placeholders: every video, image, 3D scene, emblem, and logo in this spec is a placeholder slot. Render tasteful generated gradients, silhouettes, or labelled placeholder panels (for example "Placeholder — intro film, dome light study") rather than hotlinking or copying any real asset. Placeholder artwork scenes should still feel atmospheric: deep navy-violet shadow fields, pale shafts of light, drifting particulate or cloud-like forms.
- No cookie banner, no consent dialog, no newsletter modal, no chat widget, no footer. Nothing of that kind exists in this design; do not add it.
- Sound starts muted and only begins after the visitor presses "Start exploring"; the sound toggle then controls a master volume. Never autoplay audible audio. If no audio asset is supplied, wire the toggle to a silent placeholder and keep the visual states exact.
- The custom cursor must never trap the visitor: native interactive elements remain clickable, the interaction zone is a generous central band, and Escape exits an open artwork interaction.
- Honour reduced-motion preferences by shortening or removing the long intro title settle and the looping waveform, while keeping all states reachable. (This is a build requirement for accessibility; timings in §8A describe the default experience.)
- Any link-like affordance that would leave the experience should point to a `.example` address (for example `https://vespera-prize.example/`) or be a button that stays on the stage. There are no outbound links in the core design.
- Keep the chrome minimal: small 14px labels, generous negative space, no cards with drop shadows except the soft glow treatments described, no borders except hairlines explicitly specified.
- Do not invent motion timings. §8A lists every measured duration; anything not listed there is "not recorded" and should be implemented with a restrained default that you flag in code comments, not presented as measured fact.

# Replica Specification

## §1 Palette and type

Measured palette (use only these; at most seven):

- `#fff` — primary chrome colour on dark scenes: header marks, rail items, cursor disc, labels, CTA glow core.
- `#000` — intro backdrop behind the opening film, cursor glyph colour on the white disc, root text colour before the scene loads.
- `#011b50` — deep navy ink: intro/outro title and CTA text once settled, header in its dark state, sound note, landscape-blocker text.
- `#14093a` — near-black violet: menu-open indicator fill on small screens, and the solid form behind translucent menu text.
- `#412762` — muted violet: active rail item colour on small screens and the paired subsection dots inside rail items.
- `#ffffff14` — translucent white wash: scroll-dot pill background (roughly 8% white).
- `#fff3` — translucent white (roughly 20%): navigation pill background in its resting state on small screens.

Translucent whites also appear for hairlines and glows (for example a 30%-white border on the sound toggle and a 70%-white secondary title in the rail labels); derive those from `#fff` with alpha rather than adding new hues. Top and bottom scene veils are black gradients fading from transparent to roughly 15% black (top, 16% of viewport height) and 30% black (bottom, 22% of viewport height).

Type, described by character only — use freely available equivalents, never a proprietary family name:

- Display grotesque: a clean neo-grotesque sans with tight, even colour, medium weight (around 450–500), used for the exhibition title, rail labels, outro index, and small notes. The giant title is set at line-height 0.9; index titles at 1.2.
- Utility grotesque: a slightly narrower, more mechanical grotesque in regular (400) and light (300) weights, used for the CTA label, cursor label, scroll hints, and other functional text at line-height 1.2.
- Sizes measured: functional labels 14px (0.875rem) almost everywhere; cursor label 12px (0.75rem) on larger screens; intro title flank numerals 12px on small screens rising to 24px (1.5rem) on desktop, with the central words at 60px (3.75rem) on small screens and 112px (7rem) on desktop; outro title central words 65px (4.0625rem) at mid sizes and 112px on desktop, flank numerals 14px rising to 24px; outro index numbers 19px (1.1875rem), artist names 25px (1.5625rem), work titles 22px (1.375rem), collapsing to 18px / 18px / 16px respectively on small screens.
- The title lockup is always three baseline-aligned parts: a small two-digit year fragment, the large exhibition name, and the closing two-digit fragment — fictionalised here as left fragment "20", centre "Shadow Here", right fragment "26". Keep the fragments visually subordinate, aligned on the baseline, with a 10px gap on small screens and 30px on desktop.

## §2 Stage, canvas, and gradient veils

The bottom layer is a fixed canvas covering 100% of the viewport width and height, rendering the current universe's 3D scene. In this replica a labelled placeholder scene is acceptable: a slow, dark, volumetric-feeling composition per stop (dome geometry suggested by concentric arcs, a lattice of light spots, drifting shadow masses), cross-fading or travelling between stops as the journey advances. The internal motion of the 3D scene itself is not recorded — keep it slow, ambient, and subordinate to the chrome, and do not claim specific timings for it.

Above the canvas sit two fixed, pointer-transparent gradient veils: a top veil 16% of viewport height tall, fading from transparent at its bottom to about 15% black at the very top; and a bottom veil 22% tall, fading from transparent at its top to about 30% black at the bottom edge. These exist purely to keep white chrome legible over bright scene moments. The root element hides overflow, disables overscroll chaining, uses a 16px base font size, antialiased text, and no tap highlight. A `clickable` body state switches the native cursor to a pointer when the scene offers interaction.

Layer order, back to front: canvas; gradient veils; menu emblem backdrop; outro screen; interaction layer (custom cursor and zone); header; navigation rail and sound toggle; intro screen; white flash overlay; landscape blocker on top of everything.

## §3 Header

A fixed header spans the top edge with 24px padding (24px vertical, 48px horizontal from the 48em breakpoint up). It starts fully transparent and fades in; its colour is white over dark scenes and switches to deep navy `#011b50` in its dark state (used over the pale outro and intro settle). The header itself ignores pointer events except for its left cluster, which is clickable.

The left cluster is a horizontal lockup: a placeholder sponsor-style wordmark glyph, a 1px vertical separator 18px tall in the current colour, and a placeholder prize wordmark glyph, separated by 12px gaps. On small screens the cluster is centred; from 48em up it aligns to the left. Clicking the cluster returns to the prologue (stop 0): if the visitor is anywhere else, a white overlay flashes in, any open artwork interaction is stopped, the journey jumps home, and the overlay fades back out (timings in §8A). Clicking it while already home does nothing.

There is no right-side header content: no menu button, no language switcher, no links. The sound toggle lives elsewhere (§6) and the navigation rail is the only wayfinding.

## §4 Intro screen

The intro is a fixed layer inset by −3px on all sides (to avoid hairline edges), above the stage. Behind everything in it is a solid black backdrop. Two stacked full-bleed placeholder films play in sequence: the first autoplays muted and inline as soon as it can, fading in almost instantly; the second is preloaded and held invisible until the visitor starts exploring, when it takes over, plays through once, and then the whole intro layer is removed from the document, revealing the prologue scene. If the first film cannot autoplay (for example an energy-saving fallback), the second film fades in over about a second and the call to action appears a few seconds later instead. Desktop and mobile use differently cropped placeholder films; on small screens the mobile crops are used.

The title lockup ("20 / Shadow Here / 26") sits near the top, centred, full width, with a 40px top margin on small screens and 80px on desktop. Its entrance is the signature moment of the page and is fully measured (§8A): the lockup fades in, its individual characters fade in with a stagger, the two flank numerals fade in later, and — most distinctively — the letter-spacing starts very wide (1em on desktop, 0.5em on mobile) and tightens to zero over a full five seconds, while at the five-second mark the whole lockup scales down (from 2× on desktop, 1.2× on mobile) and rises from near the vertical centre to its resting place at the top over 1.3 seconds, simultaneously shifting colour from white to deep navy. The result feels like a title condensing out of light.

The "Start exploring" call to action is a pill button centred horizontally, 65px from the bottom in the intro (57px at desktop sizes for the shared pill style), initially hidden. It appears only once the opening film has played about six seconds and the app reports ready — whichever condition completes last triggers it. The pill itself: 20px by 24px padding, 1px white border, 50px radius, deep navy 14px utility-grotesque label with 40px horizontal padding inside, flanked by two tiny 8px four-point star glyphs. Behind the label sits a soft white blurred inset (8px inset, 25px radius, white glow shadow, 3px blur) that swells on hover — scaling to 1.2× horizontally and 1.7× vertically over one second — giving a breathing "shiny" halo. The button enters rising from 30px below at 0.9 scale, fading in; beneath it, 21px from the bottom, the note "Best enjoyed with sound on" fades in slightly after, in 14px display grotesque, deep navy.

Pressing "Start exploring" (once only): audio starts and ramps to full volume, the sound note and button exit downward shrinking slightly, the title exits upward, the black backdrop vanishes almost instantly, the second film appears and plays, the first film is hidden, and the journey proper begins as the film ends and the intro layer is removed. The navigation rail and scroll hints appear in response to intro start/completion (§5, §6).

## §5 Navigation rail, menu backdrop, and scroll hints

The rail contains seven items: index 0 is the prologue, indices 1–6 are the artworks. Fictional content, in order:

0. Ines Halden — "Threshold of Shade" (prologue)
1. Mara Venn — "Echo Chamber of Noon"
2. Theo Lindqvist & Ana Ruiz — "Choreography of a Drifting Cloud"
3. Kenji Mori — "A Sundial for the Longest Night"
4. Leila Haddad — "Studies of a Courtyard Tree"
5. Omar Farouk — "I Remember a Light"
6. Yuna Sato — "umbra-"

Each rail item shows a small four-point star icon and, beside it, a pair of 4px dots representing the stop's two subsections; the active subsection's dot is fully opaque, the other half. Items rest at half opacity on desktop; the active item is fully opaque, its star shifted 10px left with a soft white double glow, its dot pair shifted 6px right and revealed. A sliding indicator — a pill outline on desktop (28px wide, 40px tall, 1px white border, 60px radius), a filled white disc on mobile — travels to the active item. On desktop the rail is a vertical column fixed at the right edge, vertically centred, 44px from the right (72px from the 64em breakpoint up), items 28px wide and 40px tall with 20px gaps, inside a translucent pill container (76px radius, 2px inner padding). On small screens (below 48em) it becomes a horizontal pill centred along the bottom, 22px up, items 62px wide, container background roughly 20% white.

Hovering a desktop rail item (after a brief 30ms intent delay) opens the menu state: the container background transitions to solid white on small screens, item colours invert toward translucent violet with the active item white on a deep violet indicator (small screens), and — on desktop — each item's text label (artist name in white, work title in 70% white, 14px, right-aligned, ending 50px left of the rail) fades in, the hovered item's label fully opaque and the rest at 40%. Simultaneously the menu backdrop layer shows one large centred emblem per stop: seven placeholder emblem glyphs, 144–207px wide depending on the stop, white, centred horizontally and around the vertical middle, cross-fading as the hovered item changes. Moving the pointer away closes the menu after a 500ms grace period on desktop (100ms on mobile), restoring labels to hidden and the indicator to the active stop. Clicking an item travels the journey to that stop; on mobile, touching and dragging across the bottom pill scrubs through stops (the touched position maps across the screen width), and releasing either navigates immediately on a quick tap or waits for the menu-open sequence on a longer press.

Below-centre on desktop sits the scroll hint cluster: a pill (roughly 8% white, 30px radius, 16px by 24px padding) containing two 6px white dots for the current stop's subsections — active dot glowing, inactive at half opacity, each with an enlarged invisible hit area — above the label "Scroll to know more" in 14px white. It is hidden on small screens, hidden entirely at the prologue, and clicking a dot travels to that subsection. The rail and scroll cluster hide and show as a pair around interactions and the outro: hiding fades them out over 400ms then removes them from layout; showing scales them from 0.9 to 1 while fading in over 800ms, the scroll cluster delayed slightly behind the rail.

## §6 Sound toggle

A 40px circular button with a 1px border of 30% white, containing a 23×12px waveform line. On desktop it sits at bottom-left (50px from the bottom, 66px from the left); on small screens top-right (13px from the top, 24px from the right). It starts invisible and non-interactive, becoming visible once exploration starts. The waveform path continuously animates: a 2000ms linear infinite loop translating the wave pattern −23px so it appears to flow. When muted, the path morphs to a flat line (a 600ms ease-in-out path transition, with a 500ms linear transform transition alongside) and the master volume ramps to zero over 600ms; unmuting reverses both. The toggle therefore has three readable states — hidden, playing (flowing wave), muted (flat line) — and no text label; give it an accessible name such as "Toggle sound" in the build.

## §7 Interaction layer and custom cursor

A fixed, pointer-transparent interaction layer covers the viewport above the scene. Inside it, an invisible interaction zone spans the central band (from 11% from the top to 20% from the bottom) and becomes pointer-active with a pointer cursor only when the current artwork offers interaction or an interaction is open. Entering the zone with the mouse, or the artwork becoming touch-active, switches the custom cursor to its "hoverable" configuration; clicking the zone opens the artwork interaction; clicking again, pressing Escape, or tapping the cursor itself closes it. Opening an interaction hides the rail and scroll hints; closing restores them. While the menu is open the interaction layer fades out entirely (400ms) and returns about a second after the menu closes.

The custom cursor is a 38px disc on small screens, 28px from 48em up, white-filled, following the pointer with smoothed lag (a lerp factor of 5 per second) and tilting its inner icon by the horizontal pointer velocity, clamped to ±50 degrees. It fades in when the pointer first moves and out when the pointer leaves the document (300ms linear). Its configurations:

- Default: disc scaled to 0.28 (a small dot), no label.
- Hoverable: disc at full scale, an eye glyph (20px) scaled and rotated in from 0 scale / 90 degrees, and below the disc the label "Click on the artwork to interact" (mouse) or "Tap artwork for more" (touch), whose words rise 10px and fade in one by one with a 50ms-per-word stagger. On touch devices the cursor instead parks centred, 150px from the bottom, and acts as a tappable button.
- Interact (interaction open): disc grows to 2× (1.5× on touch) over 900ms after a 200ms delay, the eye is replaced by a cross glyph at 0.4 scale fading in after a 600ms delay, and the label becomes "Back to main view", its words staggering in starting after 600ms. Closing reverses the word stagger in reverse order.

Labels use the 14px utility grotesque (12px on larger screens), white, with a soft dark text shadow for legibility, positioned 10px below the disc (30px for the close label). Word spans include the spaces as separate staggered units, which is why the stagger counts feel even.

Inside an open interaction, a scroll-down prompt appears at bottom centre (50px up, 30px on smaller screens): a small chevron glyph (desktop only), the text "Scroll to see more" on desktop or "Swipe to discover all the artworks" on smaller screens, and a 162×2px progress track (25% white) whose white fill width reflects interaction scroll progress, transitioning width over 600ms ease-in-out. The prompt fades in after a 600ms delay over 500ms, and out over 400ms when no longer relevant.

One artwork stop includes an auto-advancing slideshow of five placeholder slides: it advances every 4000ms, loops, resets to the first slide when its universe is re-entered, stops when the universe is left, and any click advances it manually and restarts the timer. Slide cross-fade timing is not recorded; keep it gentle and flag it as unmeasured.

## §8 Outro index

The outro is a fixed layer (inset −3px) shown when the visitor scrolls past the final artwork, and hidden again when they travel back. It has a full-bleed placeholder backdrop film (mobile crop on small screens) over a still placeholder image; the still is revealed when the film ends. The layer fades in over 400ms; leaving fades it out over 700ms starting after a 300ms delay, resetting its contents to their pre-entrance states. While the outro is open the header switches to its dark (navy) state, the rail and scroll hints hide, and journey scrolling is disabled.

Content: the title lockup again ("20 / Shadow Here / 26"), centred — on desktop positioned 80px from the top — above a two-column index of the six artworks. Each entry is a button with a number ("01"–"06"), the fictional artist name, and the fictional work title, using the same invented content as §5. On desktop the columns spread across the width with padding of max(150px, 10vw), left column left-aligned, right column right-aligned, entries 17vw wide with 80px vertical gaps; hovering an entry dims its title and subtitle to 60% opacity (400ms linear). On small screens the index becomes a single left-aligned column with 20px gaps, compact inline number/name rows, and the title above it. Entrance after the backdrop film ends: title fades in over 1200ms; entries fade in over 1200ms starting 200ms later while settling from 1.2 scale to 1 over 800ms; the "Explore again" pill (same shiny pill style as §4, 30px from the bottom on small screens) rises 30px and fades in over 800ms starting at 500ms. Clicking an entry closes the outro and travels to that artwork. Clicking "Explore again" fades the index out over 700ms and reloads the experience from the intro.

## §8A Motion Table

Measured rows only. "Rendered" rows were observed playing in a real browser at desktop (1440×900) and/or mobile (390×844) sizes; "stylesheet" rows are exact declared transitions/keyframes; "script" rows are exact timeline literals. Where they overlap they agree. Anything absent here is not recorded — in particular the internal 3D scene motion, camera travel between universes, and slideshow cross-fades are not recorded and must not be assigned invented millisecond values.

| Trigger | Element / effect | Duration | Delay | Easing | Source |
|---|---|---:|---:|---|---|
| Page load | Sound waveform path loop, translate 0 → −23px, infinite | 2000ms | 0ms | linear | rendered + stylesheet |
| Header reveal | Header opacity 0 → 1 | 1000ms | 0ms | ease-in-out | rendered + stylesheet |
| Header dark-state toggle | Header colour white ↔ `#011b50` | 500ms | 400ms entering light, 0ms entering dark | linear | stylesheet |
| Nav indicator moves | Indicator transform to active item | 500ms | 0ms | cubic-bezier(0.48, 0.04, 0.52, 0.96) | rendered + stylesheet |
| Nav indicator resizes | Indicator width | 500ms | 0ms | cubic-bezier(0.32, 0.94, 0.6, 1) | stylesheet |
| Rail item state change | Item opacity / colour | 300ms | 0ms; 200ms when becoming active | linear | stylesheet |
| Rail label reveal | Item text label opacity | 400ms | 0ms | linear | stylesheet |
| Active item star | Star translate −10px, glow filter | 500ms | 100ms | cubic-bezier(0.66, 0, 0.34, 1) | stylesheet |
| Active item dots | Dot pair translate 6px / opacity | 500ms / 300ms | 100ms / 200ms | cubic-bezier(0.66, 0, 0.34, 1) / linear | stylesheet |
| Subsection dots in item | Each dot scale in, staggered pair | 500ms transform, 300ms opacity | 0ms and 200ms | cubic-bezier(0.32, 0.94, 0.6, 1) / linear | stylesheet |
| Menu container | Rail container background to white | 400ms | 0ms | linear | stylesheet |
| Menu emblem change | Emblem opacity cross-fade (timeline default) | 400ms | 300ms timeline delay; incoming emblem offset +200ms when switching, at 1000ms position on first open | linear | script |
| Menu close intent | Grace period before closing | — | 500ms desktop, 100ms mobile | — | script |
| Menu open intent | Hover delay before opening | — | 30ms | — | script |
| Rail + scroll hints hide | Opacity to 0, then display none at 400ms | 400ms | 0ms | power2.inOut (script ease) | script |
| Rail show | Opacity 0 → 1, scale 0.9 → 1 | 800ms | 0ms | power2.out | script |
| Scroll hints show | Opacity 0 → 1, scale 0.9 → 1 | 800ms | 400ms | power2.out | script |
| Scroll dot state | Dot opacity / glow shadow | 300ms | 0ms | linear | stylesheet |
| Scroll-dot pill hide | Pill opacity | 500ms | 0ms | linear | stylesheet |
| Sound toggle reveal | Toggle opacity | 500ms | 0ms | linear | stylesheet |
| Sound mute toggle | Waveform path morph flat ↔ wave | 600ms | 0ms | ease-in-out | rendered + stylesheet |
| Sound mute toggle | Waveform transform | 500ms | 0ms | linear | stylesheet |
| Sound mute toggle | Master volume ramp | 600ms | 0ms | linear | script |
| Intro film appears | First film opacity to 1 | 100ms | 0ms | linear | rendered + stylesheet |
| Intro fallback film | Second film opacity to 1, CTA after | 1200ms | CTA at 3000ms | default (not recorded) | script |
| Intro title lockup | Lockup opacity 0 → 1 | 500ms | 300ms | linear | script |
| Intro title characters | Per-character opacity, stagger amount 0.3 × (characters − 1) | 400ms each | from 400ms | linear | script |
| Intro flank numerals | Numerals opacity 0 → 1 | 1000ms | 3500ms | linear | script |
| Intro title settle | Letter-spacing 1em (desktop) / 0.5em (mobile) → 0 | 5000ms | 0ms | power1.inOut | script |
| Intro title settle | Scale 2 (desktop) / 1.2 (mobile) → 1, rise to top | 1300ms | 5000ms | power3.inOut | script |
| Intro title settle | Colour white → `#011b50` | 1300ms | 5000ms | linear | script |
| Intro CTA gate | CTA allowed after film reaches ~6s and app ready | — | 6000ms of film time | — | script |
| Intro CTA enter | CTA opacity, y −30 → 0, scale 0.9 → 1 | 800ms | 0ms | power2.out | script |
| Intro sound note enter | Note opacity | 800ms | 500ms | linear | script |
| Start exploring | Sound note exit opacity | 150ms | 0ms | power2.in | script |
| Start exploring | CTA exit opacity, y +30, scale 0.9 | 400ms | 0ms | power2.in | script |
| Start exploring | Title exit opacity, y −10 | 500ms | 100ms | power2.in | script |
| Start exploring | Black backdrop opacity | 50ms | 100ms | linear | script |
| Start exploring | Audio master volume to full | 600ms | 0ms | linear | script |
| Shiny pill hover | Blurred inset scale to 1.2 × 1.7 | 1000ms | 0ms | ease-out | stylesheet |
| Header home return | White overlay fade in | 500ms | 0ms | linear | script |
| Header home return | White overlay fade out | 600ms | 300ms hold | linear | script |
| Cursor appear/disappear | Cursor opacity | 300ms | 0ms | linear | rendered + stylesheet |
| Cursor follow | Pointer lerp factor 5/second; icon tilt clamp ±50° | continuous | — | lerp | script |
| Cursor disc scale (default/hoverable) | Disc transform scale | 500ms | 0ms | cubic-bezier(0.32, 0.94, 0.6, 1) on touch; cubic-bezier(0.66, 0, 0.34, 1) base | rendered + stylesheet |
| Cursor eye glyph | Eye opacity / scale+rotate in | 500ms | 0ms | linear / cubic-bezier(0.32, 0.94, 0.6, 1) | rendered (mobile) + stylesheet |
| Cursor label words in | Word opacity / rise 10px, 50ms per word | 300ms | index × 50ms | linear / cubic-bezier(0.32, 0.94, 0.6, 1) | rendered (mobile) + stylesheet |
| Cursor label words out | Word opacity / drop, reverse stagger | 300ms | (length − index) × 50ms | linear / cubic-bezier(0.4, 0, 0.68, 0.06) | stylesheet |
| Interaction open | Disc scale to 2 (1.5 touch) | 900ms | 200ms | cubic-bezier(0.66, 0, 0.34, 1) | stylesheet |
| Interaction open | Cross glyph opacity / scale to 0.4 | 500ms | 600ms | linear / cubic-bezier(0.32, 0.94, 0.6, 1) | stylesheet |
| Interaction open | "Back to main view" words in | 300ms | 600ms + index × 50ms | linear / cubic-bezier(0.32, 0.94, 0.6, 1) | stylesheet |
| Interaction layer vs menu | Layer opacity out on menu open; back ~1000ms after menu close | 400ms | 0ms / 1000ms | linear | stylesheet + script |
| Interaction scroll prompt show | Prompt opacity, display flex | 500ms | 600ms | linear | script |
| Interaction scroll prompt hide | Prompt opacity, display none | 400ms | 0ms | linear | script |
| Interaction progress | Progress fill width | 600ms | 0ms | ease-in-out | stylesheet |
| Outro enter | Outro layer opacity, display flex | 400ms | 0ms | linear | script |
| Outro exit | Outro layer opacity, display none | 700ms | 300ms | linear | script |
| Outro content enter | Title opacity | 1200ms | 0ms | default (not recorded) | script |
| Outro content enter | Entries opacity | 1200ms | 200ms | default (not recorded) | script |
| Outro content enter | Entries scale 1.2 → 1 | 800ms | 200ms | power2.out | script |
| Outro content enter | "Explore again" opacity, y 30 → 0 | 800ms | 500ms | power2.out | script |
| Outro entry hover | Title/subtitle opacity to 0.6 | 400ms | 0ms | linear | stylesheet |
| Explore again | Index fade out, then reload | 700ms | 100ms | linear | script |
| Slideshow stop | Auto-advance interval, 5 slides, loops | every 4000ms | — | — | script |
| Rail click travel | Delay before journey jump | — | 50ms | — | script |
| Subsection dot click | Delay before subsection travel | — | 100ms | — | script |

Rendered observation notes: at desktop size the browser confirmed the 2000ms waveform loop, header 1000ms fade, indicator 500ms slide, cursor disc 500ms scale, intro film 100ms fade, cursor 300ms fade, and the 600ms waveform morph. At mobile size it additionally confirmed the cursor label words (300ms, delays 0–300ms in 50ms steps), eye glyph 500ms, and both intro films' 100ms fades. No consent, spinner, or loading artifacts were present; every observed animation was genuine site motion. Journey/camera travel between universes produced no DOM animation events, consistent with it living inside the canvas; its duration is not recorded.

## §9 Landscape blocker and white overlay

On small screens held in landscape (orientation landscape and width below 47.99em), a full-screen blocker covers everything: backdrop blur of 10px over the stage, a centred 65px white circle containing a 40px rotate-device placeholder glyph, a 16px gap, and the message "This experience is available in portrait mode only." in 14px display grotesque, deep navy, line-height 1.84. It has the highest stacking order on the page and disappears immediately on returning to portrait. No animation timing for it is recorded.

The white overlay is a plain full-screen white layer, hidden by default, used only for the header home-return flash (§3, §8A). It carries no text or controls.

## Responsive

Breakpoints are em-based: 47.99em / 48em (small vs medium, ≈768px), 63.99em / 64em (medium vs large, ≈1024px), plus pointer/hover capability queries and the small-landscape orientation query. Behaviour by range:

- Below 48em (phones, portrait): header cluster centred, 24px padding; rail becomes the horizontal bottom pill with 62px items, filled-disc indicator, no text labels, active item violet `#412762`; menu-open rail turns white with violet text; scroll-hint cluster removed entirely; sound toggle top-right; intro title centre 60px, flank numerals 12px, letter-spacing settle from 0.5em and scale from 1.2; outro index single column, compact 18/18/16px type, "Explore again" 30px from bottom; cursor 38px, parked bottom-centre on touch, touch label wording; interaction prompt uses the swipe wording, no chevron, 30px from bottom; mobile-crop placeholder films.
- 48em to 63.99em (tablets / small laptops): header left-aligned with 48px horizontal padding; rail vertical at right, 44px offset, 28px items at half opacity with hover labels; scroll hints present; sound toggle bottom-left; cursor 28px; outro two columns with 65px title; interaction prompt still uses swipe wording until 64em.
- 64em and up (desktop): rail offset widens to 72px; intro title centre 112px, flank numerals 24px, 30px gaps, 80px top margin, letter-spacing settle from 1em and scale from 2; outro title pinned 80px from top at 112px; shiny pill rests 57px from bottom; interaction prompt shows chevron and "Scroll to see more".
- Pointer capability matters as much as width: hover-only treatments (rail labels, pill halo swell, dot glow, cursor following) apply only with `(hover: hover) and (pointer: fine)`; coarse-pointer devices get the parked tappable cursor, touch wording, and drag-scrub rail.
- Verified honestly: layout and motion were confirmed rendered at 1440×900 and 390×844, and the stylesheet rules above cover the intermediate ranges; exact behaviour at every intermediate width (for example 768×1024 portrait tablet) follows the stated breakpoints but was not individually rendered — treat mid-range polish as following the rules, not as separately verified.
- The stage never scrolls as a document at any size; viewport height equals page height in both verified sizes.

## What does not exist

- No cookie or consent banner, no privacy dialog, no age gate.
- No footer, no sitemap, no social links, no newsletter form, no contact form, no search.
- No artwork detail pages, no text articles, no artist biographies — each stop is a scene plus interaction only.
- No ticket, shop, price, or booking functionality; nothing is for sale.
- No conventional scrollbar, no pagination, no breadcrumbs, no back-to-top button.
- No header navigation links, language switcher, or account controls.
- No loading percentage or progress preloader screen beyond the intro film sequence itself.
- No captions, subtitles, or transcript UI for the films (add accessible alternatives in the build without changing the visual design).
- No second page: "Explore again" reloads the same experience; rail and outro entries travel within the stage.

## Build

Build a single-page application (any modern framework or vanilla modules) structured as independent layers matching §2's stacking order:

1. Stage: fixed canvas with a placeholder 3D or 2.5D scene per universe (seven scenes), gradient veils, and a journey controller mapping wheel/swipe/rail input to universe index 0–6 plus subsection 0–1, with an outro state beyond index 6. Camera/scene travel timing is not recorded — choose a smooth, unhurried default and comment it as unmeasured.
2. Intro module: two stacked placeholder films (desktop/mobile crops), title lockup with per-character spans for the stagger, the five-second letter-spacing settle, CTA gating on film time plus app-ready, start sequence, fallback path, and self-removal when the second film ends.
3. Chrome modules: header with dark state and home-return flash; rail with indicator, menu backdrop emblems, hover/touch scrub, labels; scroll-dot cluster; sound toggle with animated waveform path and master-volume ramp; interaction layer with the three-configuration custom cursor, central zone, Escape handling, scroll prompt and progress; outro index with backdrop film/still and restart; landscape blocker.
4. State: a small central store for current universe, subsection, menu open/opening, interaction open, cursor configuration, sound muted, and intro/outro phase; modules communicate through events equivalent to: universe enter, subsection change, menu open/close/opened, interaction start/stop, intro start/completed, outro toggle.
5. Content: hard-code the fictional data from §5 (prologue plus six works) and the lockup "20 / Shadow Here / 26". Placeholder media labelled as placeholders. Any external reference uses a `.example` domain.
6. Motion: implement §8A exactly — durations, delays, easings, staggers — using CSS transitions for chrome states and a timeline helper for intro/outro/menu sequences. Script eases named power1/power2/power3 in/out correspond to standard quadratic/cubic-style easing curves; match their feel.
7. Accessibility: real buttons for rail items, dots, CTA, sound toggle, outro entries; visible focus states that do not disturb the design (a white outline offset); aria labels for icon-only controls; Escape closes interactions; reduced-motion handling per Rules; the custom cursor is decorative and must not replace focus visibility.

## Verify

- Load at 1440×900: black intro, film fades in within ~100ms, title characters stagger in, letter-spacing visibly tightens over five seconds, title scales/rises and turns navy at the five-second mark, "Start exploring" appears after roughly six seconds with the sound note beneath, pill halo swells on hover over one second.
- Press "Start exploring": note/button/title exit with the §8A timings, second film plays, intro layer removes itself, rail and scroll hints scale-fade in, sound toggle appears bottom-left with flowing waveform.
- Scroll through all seven stops: indicator slides 500ms per change, active star shifts and glows, subsection dots update, scroll cluster hides at the prologue and shows elsewhere; hover rail items to see labels and emblem backdrop cross-fade; move away and confirm the 500ms close grace.
- Hover an artwork: cursor disc grows, eye glyph rotates in, label words stagger at 50ms steps; click to open interaction (disc to 2×, cross after 600ms, "Back to main view" words), scroll prompt and progress bar behave, Escape and click both close.
- Toggle sound: waveform flattens over 600ms and volume ramps; toggle back and confirm the 2000ms loop resumes.
- Scroll past the final artwork: outro fades in, header turns navy, rail hides, backdrop film ends to still, title/entries/CTA enter with 1200/1200/800ms timings; click an entry to travel back; reopen outro and use "Explore again" to reload to the intro.
- Click the header cluster from a later stop: white flash in 500ms, jump home, flash out 600ms after a 300ms hold.
- Resize to 390×844: bottom pill rail, no scroll cluster, sound toggle top-right, touch cursor parked 150px from bottom with tap wording, swipe prompt wording, single-column outro; drag across the pill to scrub stops.
- Rotate the small viewport to landscape: portrait-only blocker with blurred backdrop appears; rotate back and it clears.
- Confirm absences: no cookie banner, no footer, no outbound links, no real names anywhere, placeholder media clearly labelled, and no invented timings presented as measured.
