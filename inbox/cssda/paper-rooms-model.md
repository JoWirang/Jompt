---
title: The Paper Rooms
sourceUrl: https://palimpsestarchive.com/
siteType: Art, Culture & Media
author: tole
tags: paper model, interactive room, hotspots, video, minimal
---

# The Paper Rooms

## Role

You are a front-end developer building a single, immersive art microsite: one full-screen, hand-built paper-model room that the visitor explores by hovering or tapping five invisible hotspots. Treat the page as a quiet gallery object, not a marketing site. There is no hero headline, no call-to-action block, no footer, and no scrolling on the home view — the room itself is the entire interface.

## Goal

Recreate a fixed, viewport-filling scene in which a looping room video sits inside a dark vignette, a sparse top bar carries the wordmark and three text links, and five unlabelled hotspot areas over objects in the room crossfade the room into five different remembered states. Clicking a hotspot pushes in toward that object through a pale wash and opens a reading view for that scene. On touch devices the same room is explored by tapping, with small pulsing hint rings, a rotate hint in portrait, a fullscreen toggle, and a centred menu.

## Rules

- Fictional content only: the brand is "The Paper Rooms"; the five scenes are invented below. Do not add real names, real places, prices, or testimonials.
- The home view never scrolls and never shows a scrollbar. Everything is fixed to the viewport.
- Hotspots are invisible at rest. No pins, dots, labels, or outlines may show on desktop until keyboard focus; the only affordance is the cursor, the changing room, and the small hint line at the bottom.
- Media are labelled placeholder boxes and placeholder video panels. Do not hotlink stock photography or real footage; build the room from layered gradients, soft shapes, and labelled panels so the layout reads without assets.
- Colour is restricted to the measured palette in section 1. Do not introduce accent hues, gradients in colour, or coloured shadows.
- Motion uses only the durations and easings in the motion table. Do not add bounce, spring, parallax libraries, or scroll-triggered reveals on the home view.
- Respect reduced-motion preferences: grain, detail fade, and the opening veil become still.
- Contact details, if shown in the reading view, use a `.example` address only, for example `hello@paper-rooms.example`.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Room edge / opening veil: `#3A3A3A`
- Room mid-grey ground behind the scene: `#7C7C7C`
- Ink for wordmark and nav text over the room: `#4A463F`
- Pure white for hover text, hint icon, and loading sweep: `#FFFFFF`
- Warm paper white for reading surfaces: `#FAF8F4`
- Sand for raised paper, selection, and quiet fills: `#E8DEC8`
- Memory paper for the wash and reading-view ground: `#D3CDC5`

Everything else is opacity of these colours: black at low opacity for the vignette and scrims, white at low opacity for the loading track, and the memory-paper colour at high opacity for frosted menu panels. Text selection is sand behind ink.

Typography is two voices only. The display voice is a rounded, geometric sans with soft terminals, light-to-regular weight, used for the wordmark, nav links, dropdown links, and scene titles; letter-spacing is a slight `0.02em`. The body voice is a neutral humanist sans, light weight for reading text, regular and medium for emphasis, with line-height around 1.55 for paragraphs and 1.1 to 1.25 for headings. Eyebrow and hint text is 11px, uppercase, with very wide tracking of `0.22em`. Wordmark is 22px on desktop and 17px on touch. Nav links are 16px. Dropdown links are 16px, with mobile sub-links at 14px and slightly reduced opacity. Reading-view titles sit around 21px to 28px in the display voice; body copy is 14px to 18px. No other type sizes are needed on the home view; the room carries no headline.

Shape language is almost entirely rectangular and unornamented: square corners on panels, a 12px radius only on the frosted dropdown, fully round hint rings and hotspot hit areas, and a 10px radius on the keyboard focus outline. Shadows are soft and warm-grey, never black and hard.

## §2 Fixed stage and opening veil

The page opens on an opaque veil in the room-edge colour covering the whole viewport above everything else. Once the scene is ready the veil fades out and is removed from interaction; it never blocks clicks. Behind it, the stage is fixed to all four viewport edges with overflow hidden. The body background matches the room edge so overscroll, notches, and pillarbox strips read as part of the room rather than as page chrome.

While the room media and scene data are still loading, show a single indeterminate loading bar centred in the viewport: a 180px by 3px track in white at low opacity, with a white sweep segment travelling across it. There is no percentage, no spinner, and no loading text. The bar disappears as soon as the room can be fitted to the screen. This is a loading state only; it is not part of the resting design.

## §3 The room scene

The room fills the stage. Its ground is the mid-grey, edged by the darker room-edge colour. In the centre sits the room itself: a scaled paper model of a small interior, presented as a looping, muted, inline video panel fitted with `contain` behaviour so the whole model is always visible and never cropped. On wide screens the fitted room leaves dark pillarbox strips at the sides; behind and around it, a blurred, enlarged echo of the room image fills the frame at reduced opacity so the edges feel like out-of-focus paper rather than empty bars. Build this with labelled placeholder panels: a central panel labelled "Paper-model room — looping video placeholder", flanked by blurred echo panels in the same greys.

Over the room lies a radial vignette: fully clear across the central fifth of the frame, then darkening in many small smooth steps to half-black at the corners. It must read as a continuous falloff, never as visible rings. Above the vignette, a fine film grain covers the whole stage at very low opacity, multiplied into the image, shifting in small stepped jumps. The grain is texture, not decoration to notice.

Five scene states exist inside the same room. At rest the idle room shows. When a hotspot is active, that scene's own room video crossfades in over the idle room while its blurred ambient echo rises to a slightly higher opacity than the idle echo. Only one scene is recalled at a time; leaving all hotspots returns to the idle room. Scene videos are muted, looping, and inline; they never show controls, posters with text, or a play button.

## §4 Top bar and navigation

A single top bar floats over the room, padded 26px vertically and 46px horizontally on desktop, with the wordmark at the left and navigation at the right, vertically centred. The wordmark reads "The Paper Rooms" in the display voice, ink coloured, with no logo mark, icon, or tagline. Navigation is three plain text links in the display voice at 16px with 30px gaps: "About", "Journal", and "Contact". There are no buttons, pills, underlines, or backgrounds. Hovering a link turns it white; nothing moves or grows.

"About" opens a dropdown on hover. The panel is a plain vertical list, minimum 240px wide, with 4px gaps and 8px padding per link, listing "Overview" first and then the five scene titles: "The Cartographer's Desk", "A Room for Rain", "The Night Baker", "Letters Never Sent", and "The Small Observatory". The panel has no visible card border; on desktop it sits on a frosted, feather-edged blur of memory paper so text stays legible over the room, with edges that fade out rather than ending in a hard rectangle. Links turn white on hover. The dropdown closes shortly after the pointer leaves both the trigger and the panel, so moving diagonally into the list does not dismiss it. On touch, tapping "About" opens the same list centred on screen over a dim scrim instead of anchored to the bar.

"Journal" and "Contact" are ordinary links to simple reading pages in the same paper style; they are not part of the home scene and need no home-view behaviour beyond the hover colour.

## §5 Hotspots and the hint line

Five invisible hotspot buttons lie over objects in the fitted room, positioned by percentage of the room's fitted box, each centred on its point with its own width and height. Use these measured placements as the starting map, in scene order: 43.3% across and 37% down, 5% wide and 8.5% tall; 56.7% across and 41.5% down, 5% by 6.5%; 71.5% across and 60% down, 10% by 7%; 50% across and 71.3% down, 6.8% by 10%; and 32.7% across and 82.5% down, 15% by 12%. The hotspot layer is fitted to the room video's actual rendered box, not to the full viewport, so the targets stay glued to their objects at every window size. While fitting is unresolved the layer is transparent and non-interactive, then it fades in.

On a mouse, entering a hotspot recalls that scene: the room crossfades, the ambient echo rises, and the hotspot becomes the active one. Moving to another hotspot swaps the recalled scene. Leaving the hotspot layer entirely returns to the idle room. Hotspots show a pointer cursor and no visual chrome. Keyboard focus is the exception: a focused hotspot shows a 2px ink outline with a 6px offset and 10px radius, so keyboard users can see where they are. Each hotspot has an accessible label such as "Enter The Cartographer's Desk".

At the bottom centre of the room, 4% from the lower edge, sits one quiet hint line: an 11px uppercase eyebrow with wide tracking in muted stone, a small white hand or pointer icon, and the words "Hover to reveal" on mouse devices or "Tap to reveal" on touch. It has a soft pale text shadow so it survives bright parts of the room, it never intercepts clicks, and it fades away with the rest of the chrome when a scene is entered. On desktop, moving the pointer across the room may also leave a faint trail of single letters spelling the hint phrase, each letter appearing at the pointer, slightly rotated, and fading out; keep this extremely subtle, cap the number of live letters, and omit it entirely on touch and under reduced motion. If the trail cannot be kept subtle, omit it — the hint line alone is acceptable.

## §6 Entering a scene and the reading view

Clicking or tapping an active hotspot enters that scene. The room scales up toward the hotspot's position, as if the camera pushes into the model, while the top bar, hotspot layer, and hint line fade out and stop accepting input. A wash of memory paper, carrying stronger grain, fades in over the room until the screen is pale and flat; then the reading view fades in from half opacity, and the wash fades back out to reveal it. The whole entry feels like developing a photograph, not like a page change. Returning home reverses the feeling: the reading view gives way, the wash covers, and the room reappears at rest with its chrome restored.

The reading view is a paper surface in memory paper with ink text. A slim header repeats the wordmark at about 21px on the left, scene navigation in the middle or right in the display voice, and a plain "Go home" text control. Below, a hero video panel for the scene, fitted wide, with a mute toggle only if the scene video has sound, and a small scroll cue — a thin downward chevron or arrow that bobs gently — with the accessible label "Scroll to content". The body is a two-pane reading layout on wide screens: a text leaf on one side with the scene title in the display voice, an eyebrow such as "Scene 01", and several short paragraphs of invented, reflective copy about the room's inhabitant; and a plates pane on the other side with labelled placeholder image panels, each captioned in 11px uppercase eyebrow text. Panes scroll independently with hidden scrollbars and stay in gentle sync at the centreline. A lightbox may open a plate larger over a dim scrim. At the foot of the plates, a small uppercase label and a "Go home" control close the scene. Keep copy invented and modest: two to four short paragraphs per scene, no real biography, no dates that claim fact, no external links except a `.example` contact address.

Only the entry, wash, header, hero, scroll cue, and two-pane structure need to be faithful. Exact reading-view copy, plate count, and lightbox behaviour beyond opening and closing were not fully observed and should stay simple.

## §7 Touch behaviour

Touch is a first-class layout, detected by coarse pointer rather than width alone. The top bar keeps the wordmark at 17px on the left and groups two icon buttons at the right: a fullscreen toggle showing outward corners, switching to inward corners in fullscreen, and a menu button showing a list icon, switching to a close icon while open. The inline nav links disappear. The menu opens as a centred panel over a dim scrim with centred display-voice links: "Home", an expandable "+ About" row that reveals the overview and five scene titles as smaller, indented, slightly transparent sub-links, then "Journal" and "Contact". Opening the menu hides the hotspot hint rings.

Each hotspot on touch carries a hint ring: a 12px white circle at the hotspot centre that stays invisible most of its cycle, briefly appears, then expands to three times its size while fading out, staggered from hotspot to hotspot so the room seems to breathe in sequence. Tapping a hotspot once recalls and enters that scene. In portrait orientation the room is presented as a square fitted to the width, centred vertically, and a rotate hint appears near the centre: a small phone outline icon that periodically tilts to landscape and back, inviting the visitor to turn the device. In landscape the room fills the screen as on desktop. A small amount of scrollable room is allowed behind the fixed stage on touch so the browser chrome can collapse; the scene itself still does not scroll.

## §8A Motion Table

All durations below were measured from rendered animation events and the site's own styles. The shared drift easing is `cubic-bezier(0.22, 0.61, 0.36, 1)`. Anything not listed here is not recorded and must not be invented.

| Element / trigger | Effect | Duration | Easing | Notes |
| --- | --- | ---: | --- | --- |
| Opening veil, scene ready | Opacity 1 to 0 | 450ms | ease-out | Non-interactive throughout; removed under reduced motion |
| Hotspot layer, fitting resolved | Opacity 0 to 1 | 250ms | drift | Layer is inert while transparent |
| Nav and dropdown link hover | Colour ink to white | 320ms | drift | Colour only; no movement |
| About dropdown opens | Opacity 0 to 1, rises 8px into place | 320ms | drift | Anchored under trigger on desktop |
| Centred menu and its scrim open | Panel opacity 0 to 1 rising 8px; scrim opacity 0 to 1 | 320ms | drift | Touch menu and touch About list |
| Scene recalled by hotspot | Scene video opacity 0 to 1 over idle room | 800ms | drift | Ambient echo rises with the same timing |
| Film grain, always | Stepped translate jumps between small offsets | 1100ms | steps(3) | Infinite loop; still under reduced motion |
| Touch hotspot hint rings | Invisible, appear, expand to 3x while fading | 5000ms | ease-out | Infinite, staggered per hotspot |
| Portrait rotate hint | Phone icon tilts to -90 degrees and returns | 5000ms | ease-out | Infinite; portrait touch only |
| Entering a scene, room | Scale 1 to 1.18 toward hotspot origin | 1200ms | drift | Transform origin set from hotspot position |
| Entering a scene, chrome | Top bar, hotspots, hint fade to 0 | 500ms | drift | Input disabled while faded |
| Entering a scene, wash in | Memory-paper wash opacity 0 to 1 | 820ms | drift | Grain stronger inside the wash |
| Reading view opens, wash out | Wash opacity 1 to 0 | 1000ms | drift | Reveals the reading view |
| Reading view screen | Opacity 0.5 to 1 | 900ms | drift | Still under reduced motion |
| Hero poster in reading view | Opacity fade as video takes over | 200ms | linear | Poster only |
| Scroll cue icon | Gentle vertical bob | 1800ms | ease-in-out | Infinite while hero is shown |
| Loading sweep | White segment crosses 180px track | 1500ms | ease-in-out | Loading state only, infinite until ready |
| Letter trail, pointer move | Single letters fade at pointer | not recorded | not recorded | Desktop only; keep subtle or omit |
| Dropdown close delay | Brief grace after pointer leaves | not recorded | not recorded | Behaviour only; do not animate the close beyond the open timing reversed |

## Responsive

Two rendered viewports anchor this specification: a 1440 by 900 desktop window and a 390 by 844 touch phone in portrait. On desktop the room is fitted with `contain` behaviour inside the full viewport, pillarboxed by blurred echoes and dark edges, the top bar shows wordmark left and three links right, and hotspots respond to hover. On the phone the room becomes a width-fitted square centred vertically, the bar shows the smaller wordmark plus fullscreen and menu icons, hint rings pulse at each hotspot, and the rotate hint appears.

Between those anchors, behaviour is driven by pointer type first and width second. Coarse-pointer devices get the touch chrome, hint rings, and centred menus even at larger widths; fine-pointer devices keep hover recall and the anchored dropdown. The reading view's two panes stack into one column at narrow widths, with a single document scroll replacing independent pane scrolling; the measured stacking threshold is 1000px, and a further tightening exists at 860px, but exact intermediate layouts between 390px and 1440px were not separately rendered and should follow the rules above rather than invented breakpoints. Landscape phones should behave like a short desktop: room filling the frame, touch chrome retained, no rotate hint. Nothing on the home view may wrap, overflow, or introduce a scrollbar at any size; if space is tight, the room shrinks and the chrome stays.

## What does not exist

There is no hero headline, subheading, call-to-action button, pricing, feature grid, testimonial, logo strip, newsletter form, search, account, cart, or footer on the home view. There are no visible hotspot pins, labels, cards, or tooltips over the room. There is no cookie banner, consent dialog, age gate, or intro overlay to build. There is no scroll on the home view, no scroll-triggered animation, no parallax, and no page-length content below the room. Social icons, share buttons, and external links do not appear. The reading view has no comments, related-posts rail, or author card. If an element is not named in this specification, leave it out.

## Build

Build one self-contained page with three states — idle room, recalled scene, and reading view — driven by a small state machine rather than separate documents. Structure: a fixed stage; inside it the room layer with idle and per-scene placeholder video panels, blurred echo panels, vignette, and grain; the hotspot layer fitted to the room's rendered box with five percentage-positioned buttons; the top bar; the hint line; the wash layer; and the reading view, hidden until entry. Compute the room's fitted rectangle on resize and position the hotspot layer and vignette centre from it, so targets track the model. Recall on pointer enter, clear on layer leave, enter on click or tap, and return home from the reading view's controls. Implement the dropdown with a short close grace period, the centred touch menu with its expandable About group, the fullscreen toggle using the Fullscreen API where available, and reduced-motion handling that stills grain, veil, and reading-view fade. Use semantic landmarks, real buttons for hotspots and icon controls with accessible labels, visible keyboard focus on hotspots, and `aria-expanded` on menu triggers. Placeholder media must be labelled panels with the scene name, never external images.

## Verify

Check the resting page first: dark-edged room, no headline, wordmark and three links only, hint line at the bottom, no scrollbar, no visible hotspot chrome. Hover each of the five hotspots and confirm the room crossfades to a different scene state and returns to idle when the pointer leaves; confirm link hover turns white without movement and the About dropdown lists the overview plus five invented scene titles. Click a hotspot and confirm the push-in, chrome fade, pale wash, and reading view arrive in that order, then go home and confirm the room restores. Resize to a narrow touch viewport and confirm the square room, icon buttons, centred menu with expandable About group, pulsing hint rings, and portrait rotate hint. Finally confirm keyboard focus reveals a hotspot outline, reduced motion stills the grain and veil, and no colour outside the seven-colour palette appears anywhere.
