---
title: Paloma Reyes — Photographer and Director
sourceUrl: https://www.juliajohnson.com/
siteType: Portfolio
author: agot
tags: photography portfolio, draggable collage, full screen menu, pastel category colors, lightbox gallery
---

# Paloma Reyes — Photographer and Director

## Role

You are a senior front-end engineer building the portfolio homepage of Paloma Reyes, a fictional photographer, director, and creative director. The homepage is not a scrolling document; it is one full-viewport, draggable collage of twenty-four image and film tiles that the visitor pans around by dragging, with a fixed name-and-menu bar floating above it and a full-screen coloured menu that drops down over everything. You write semantic HTML, modern CSS, and vanilla JavaScript with one animation library and one lightbox. Every photograph and film is a labelled placeholder box; no real person is depicted, named, or described anywhere.

Evidence note, stated plainly inside the build brief: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus a rendered-motion capture at a 1920 by 1000 viewport with scripted hovering, scrolling attempts, and a menu click. No live human browsing session was available. The rendered capture was thin: ten animation events in total, of which two belong to the loader and eight are genuine menu and navigation motion, because the collage itself moves by direct pointer dragging and script transforms that do not register as CSS animations. Menu-open image previews, the lightbox, and the linked sub-pages were not triggered during capture, so their timings are labelled CSS-measured or JS-literal, never rendered. The mobile capture pass timed out, so mobile rules come from the stylesheet and are labelled as such.

## Goal

Build a single-viewport homepage, exactly 100svh tall with no page scroll, on a white ground. A burnt-orange loader panel carrying the photographer's monogram covers the screen, holds, then swipes upward away. Beneath it, twenty-four media tiles of mixed aspect ratios float in a loose collage scaled to 1.15, each tile fading in once visible, each with a circular zoom badge that grows under the pointer on hover. Dragging anywhere pans the whole collage with inertia; the cursor is grab at rest and grabbing while dragging. A fixed top bar holds the name Paloma Reyes at the left, initially hidden until the loader clears, and a 60px square black menu button at the right with two white bars. Opening the menu drops a full-screen panel in a pastel category colour, listing New, Commissions, Film, Personal, and About Me in large type; hovering each entry swaps the panel colour and reveals a cluster of three preview tiles for that category, staggered in from the side. A footer strip inside the menu carries a social link, an invented phone number written in words, an email link, and a copyright line. Clicking a collage tile opens it in a lightbox with slide, fade, and zoom transitions. Page changes to the five linked sections fade the main region out and in over 400ms.

## Rules

- Fictional everything: the photographer is Paloma Reyes, clients and projects are invented, contact details use the reserved example domain, for instance studio@palomareyes.example and https://palomareyes.example/commissions and similar invented addresses.
- No real person, brand, publication, client, city, or platform name appears anywhere in visible copy, alt text, class names, or comments. The social link is labelled only SOCIAL or INSTAGRAM as a plain word with an invented address.
- No currency symbol or currency code appears anywhere; any figure is written in words.
- Media is placeholder boxes only: flat palette fills, a 1px inset outline, and a centred label such as PLACEHOLDER IMAGE 4:5 or PLACEHOLDER FILM 16:9 with an invented subject, for example a studio portrait against a red backdrop, a bubbles still life, or a holiday set with paper props. Never a hotlinked photograph and never a depicted face.
- Exact values only: sizes in px or vw as measured, colours as hex with hash, durations and delays in ms, easings named or as cubic-bezier curves.
- The loader, draggable collage, colour-swapping menu, preview clusters, and lightbox are mandatory.
- Reduced-motion fallback is mandatory even though the reference stylesheet ships no reduced-motion block; that absence is recorded honestly and the fallback is specified as an addition.
- Keyboard access: the menu button and every menu link are tabbable with a visible 2px focus ring, the menu closes on Escape and returns focus to the button, collage tiles are reachable in DOM order and open the lightbox with Enter, and a skip-to-content link is the first focusable element.
- No autoplaying sound; film placeholder tiles are silent labelled boxes with a CSS play triangle.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet and inline custom properties:

- Paper white: #ffffff, the page ground and menu-button bars.
- Ink: #000000, body text, menu button background, and monogram fill.
- Loader orange: #f2572c, the loader panel and the default menu panel background before a category colour takes over.
- Category pastel for New: #fbffc0, a pale lemon.
- Category pastel for Personal: #ffc3d5, a soft pink.
- Category pastel for Commissions: #c0ebfd, a pale sky blue.
- Category pastel for Film: #dcf482, a pale lime.
- Category pastel for About: #e3e2e2, a light warm grey.
- Supporting greys from the stylesheet: #222222 and #333333 for secondary text, #444444 and #555555 for captions, #888888 for muted labels, #dddddd and #dbdbdb for hairlines and placeholder fills, #f8f8f8 for lightbox toolbar ground, #374151 for lightbox button ink, #ebeff2 and #e2e8f0 for lightbox borders, and a violet accent #575ad6 used sparingly in focus states.
- Placeholder tile fills cycle through the five category pastels plus #f2572c, #dddddd, and #ffffff so the collage reads as a colour field even without photography.

Type system:

- Single face: a neutral grotesque declared as Helvetica, Arial, sans-serif, matching the measured stack. Weight 400 for body and menu links, weight 700 only for the small menu label.
- Name in the top bar: 18px, line-height 18px, letter-spacing minus 0.02em, weight 400.
- Menu button label, visually hidden text MENU, with the visible affordance being the two bars; the navigation microcopy renders at 10px, weight 700, line-height 10px where it appears.
- Menu list links: large grotesque at 64px desktop, line-height 1.05, letter-spacing minus 0.02em, ink #000000, stacked with 8px gaps; this size is specified from the full-screen panel geometry because the capture did not render the open menu text metrics, and it is labelled as specified, not measured.
- Contact and social links inside the menu footer: 14px, line-height 20px, weight 400.
- Copyright line: 12px, line-height 16px, colour #555555.
- Placeholder labels: 11px uppercase, letter-spacing 1px, colour #333333, centred.
- About-page body copy, for the linked page shell: 20px, line-height 1.5, maximum width 720px.

## §2 Loader panel

A fixed panel covers the full viewport, background #f2572c, z-index above the navigation. Centred inside it sits the monogram, an inline SVG of the letters P and R drawn as bold geometric shapes, fill #000000, width 320px at desktop with viewBox proportions near 697 by 282, scaling down to 200px below 640px. The panel holds for 1500ms, then swipes upward: the panel translates from 0 to minus 100 percent of its height over 1200ms with cubic-bezier(0.165, 0.84, 0.44, 1), fill mode forwards, while the monogram fades out instantly at the same 1500ms mark with a 0ms duration. Once the swipe completes the panel is removed from the accessibility tree and pointer events pass through. The name in the top bar and the menu contents fade in as the panel leaves, each over 300ms with a 500ms delay. Under reduced motion the loader is skipped entirely.

## §3 Fixed top bar

The navigation is fixed at top 0, left 0, full width, margin-top 15px, z-index 300, pointer-events none on the bar itself so the collage can be dragged beneath it, with pointer-events restored on the name link and the menu button. Horizontal padding is 7.5px on the inner container, matching the measured grid gutter, with content laid out as a flex row, space-between, aligned to the top. Left: the name Paloma Reyes as a link home, 18px, initially opacity 0 and visibility hidden, transitioning opacity and visibility over 300ms once the loader clears, and dimming to opacity 0.7 on hover over the same 300ms. Right: the menu button, 60px by 60px, background #000000, position relative, z-index 300, containing two white bars each 60px wide and 4px tall, the first at top 28px and the second at bottom 28px, so together they read as one thick line with a 4px gap at the centre. The bars take the current category colour when the menu is open, transitioning background-color over 300ms, and the whole button dims to opacity 0.7 on hover over 300ms. The button carries aria-controls pointing at the menu panel and a visually hidden MENU label.

## §4 Draggable collage

The home region is position relative, width 100 percent, height 100svh, overflow hidden. Inside it, the drag container fills the viewport, cursor grab, touch-action none, user-select none. The collage layer inside is inline-block, height 100 percent, white-space nowrap, width 100 percent, and transformed to scale 1.15 so its edges always cover the viewport while panning. Twenty-four media tiles are absolutely positioned across a field roughly 2600px wide and 1500px tall at desktop, each tile a flex-centred wrapper with padding 3vw, will-change transform, containing a media box with object-fit contain and overflow hidden. Tile sizes vary: portrait tiles near 420px wide by 540px tall, landscape tiles near 640px by 420px, square tiles near 460px, and small tiles near 300px, placed at irregular offsets so no two edges align, with a handful of tiles partially cropped by the viewport edge at rest. Each tile holds one placeholder box labelled with ratio and invented subject, cycling subjects such as red-backdrop studio portrait, bubbles still life, paper holiday set, key-art poster wall, tint-test swatches, green still life, and film still with two figures. Three tiles are labelled PLACEHOLDER FILM with a play triangle. Tile media start at opacity 0 and fade to opacity 1 over 500ms with a 500ms delay once marked visible, so the collage assembles in a soft wave after the loader. Dragging with mouse or touch pans the layer by the pointer delta with inertia on release, decaying over roughly 600ms; while dragging the cursor is grabbing and tile hover badges are suppressed. The layer is clamped so at least 120px of collage always remains inside each viewport edge. A visually hidden heading names the page for assistive technology, since the visible homepage carries no heading text.

## §5 Tile hover badge and lightbox

Each tile wrapper is cursor zoom-in and carries a circular badge pseudo-element, diameter 6vw, background currentColor, border-radius 100 percent, positioned at the tile centre, initially transform scale 0 translate minus 50 percent minus 50 percent with transform-origin top left, transitioning transform over 350ms with cubic-bezier(1, 0, 0, 1). On hover the badge scales to 1 at the same centre, reading as a solid ink disc; a plus glyph in white sits centred on the disc via a second pseudo-element. Clicking a tile opens the lightbox: a full-screen overlay with a toolbar of 40px square buttons, ground #f8f8f8, ink #374151, icon size 20px, stroke width 1.5. Slides enter horizontally with an 850ms cubic-bezier(0.16, 1, 0.3, 1) slide, crossfades run 200ms ease, the interface fades in over 350ms ease and out over 350ms, idle toolbar and arrows fade out over 150ms ease-out, thumbnails sit in a strip with 200ms opacity transitions, and a loading spinner, where needed, rotates over 750ms linear infinite with a 200ms fade-in delayed 200ms. Zoom-in-up and zoom-out-down variants run 300ms ease; throw-out gestures run 200ms ease-out. The lightbox timings are stylesheet-measured from the bundled gallery CSS; the lightbox was not opened during capture and is labelled untriggered. Escape closes the lightbox and focus returns to the tile.

## §6 Full-screen menu panel

The menu panel is fixed, top 0, left 0, width 100 percent, height 100svh, padding-top 15px, z-index 100, background #f2572c by default, initially transform translateY minus 100 percent. It transitions background-color and transform, each 500ms cubic-bezier(0.165, 0.84, 0.44, 1), with a 500ms transition delay on the closed state so closing lingers before the panel lifts; opening removes the delay. The inner container starts opacity 0 and visibility hidden, transitioning opacity and visibility over 300ms with no delay, so content appears as the panel lands and vanishes before it leaves. Inside, the link list sits left of centre: New, Commissions, Film, Personal, About Me, each a large link with data attributes naming its category, ink text, opacity transitioning over 300ms, non-hovered links dimming to opacity 0.35 while one is hovered. Hovering or focusing a link sets the panel background to that category pastel, New #fbffc0, Commissions #c0ebfd, Film #dcf482, Personal #ffc3d5, About #e3e2e2, and recolours the menu-button bars to match. The menu footer strip holds, left to right: a social link labelled INSTAGRAM pointing at an invented address such as https://palomareyes.example/social and opening in a new tab with rel noopener, an invented phone number written in words such as zero seven hundred paloma, the email studio@palomareyes.example as a link followed by further text so it is never sentence-final, and the copyright line with the current year and All Rights Reserved. Social and contact links transition opacity over 300ms and dim to 0.7 on hover.

## §7 Menu preview clusters

Behind and beside the link list, five preview clusters, one per category, each hold three placeholder tiles, fifteen tiles in total across the menu. Each cluster is absolutely positioned in the right half of the panel, tiles near 360px wide for landscape and 280px for portrait, overlapping by 40px to 80px with slight rotations between minus 3 degrees and 3 degrees. A cluster is hidden by default; when its link is hovered or focused, its tiles animate in with opacity from 0 to 1 and translateX from 24px to 0, each tile transition 300ms cubic-bezier(0.165, 0.84, 0.44, 1) for transform and 100ms for opacity, staggered by tile index with delays of 100ms, 200ms, and 300ms. Switching links crossfades clusters: the outgoing cluster fades over 100ms while the incoming staggers in. On touch devices, where hover does not exist, tapping a link navigates directly and clusters never show. These preview timings are stylesheet-measured; the clusters were not triggered during capture.

## §8 Linked section pages

The five menu destinations share the same top bar, menu, and loader-free entry, with page changes fading the main region: opacity 1 to 0 over 400ms while navigating, then back to 1 over 400ms on arrival, will-change opacity. Their content shells, specified from stylesheet class names and labelled as unvisited during capture: New is an image listing grid, tiles with a circular badge identical to the home tiles, badge transition 350ms cubic-bezier(1, 0, 0, 1), media fading in over 500ms with a 500ms delay; Commissions is the same listing with category pastel #c0ebfd behind the menu; Film lists film placeholder tiles aspect ratio 16:9 with play triangles and durations written in words, for example one minute twenty; Personal mirrors the listing in pink #ffc3d5; About Me is a text page with padding-top calc(20vh plus 15px), a portrait placeholder, biography paragraphs at 20px, and contact links whose underline grows via background-size over 450ms cubic-bezier(0.645, 0.045, 0.355, 1). Body background transitions over 300ms between pages. Building these five shells is in scope; inventing their full editorial content is not, beyond three placeholder tiles and one paragraph each.

## §8A Motion Table

Source labels: CDP-rendered means recorded starting in the rendered capture at 1920 by 1000; CSS-measured means read from the stylesheet with the selector confirmed present in the stripped homepage markup; JS-literal means read from a script chunk. The capture recorded ten events: two loader events, excluded from the genuine count, and eight genuine navigation and menu events. Two further runs, a long-wait variant and a media-blocked lean variant, reproduced the same ten events, confirming the collage produces no CSS animation events because it moves by pointer-driven transforms. The stylesheet contains no reduced-motion block, so every fallback is a specified addition.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, after hold | Loader panel transform translateY | 0 to minus 100 percent | 1200ms, delay 1500ms | cubic-bezier(0.165, 0.84, 0.44, 1), fill forwards | None, fixed | CSS keyframes swipeup; alternative WAAPI | Loader skipped | CDP-rendered, loader, excluded from genuine count |
| 2 | Page load, after hold | Loader monogram opacity | 1 to 0 | 0ms, delay 1500ms | linear as recorded | None | CSS keyframes fadeout | No loader | CDP-rendered, loader, excluded |
| 3 | Loader clears | Top bar name opacity and visibility | opacity 0 hidden to opacity 1 visible | 300ms, delay 500ms | ease | None, fixed | CSS transition; alternative none needed | Name visible at once | CDP-rendered, two events |
| 4 | Menu button click | Menu panel transform translateY | minus 100 percent to 0, back on close | 500ms, delay 500ms when closing, 0ms opening | cubic-bezier(0.165, 0.84, 0.44, 1) | None, page does not scroll | CSS transition; alternative WAAPI | Panel appears instantly | CDP-rendered, one event |
| 5 | Menu opens | Menu inner container opacity and visibility | opacity 0 hidden to opacity 1 visible | 300ms, delay 500ms as recorded | ease | None | CSS transition | Instant | CDP-rendered, two events |
| 6 | Menu state change | Menu button opacity and background-color | opacity 1 to 0.7 on hover, bar colour to category pastel | 300ms, delay 0ms | ease | None | CSS transition | Instant | CDP-rendered, one event plus two background events on the root |
| 7 | Category link hover | Menu panel background-color | current pastel to hovered category pastel | 500ms, delay 0ms while open | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition on background-color | Instant colour swap | CSS-measured, untriggered in capture |
| 8 | Category link hover | Preview cluster tiles opacity and translateX | opacity 0, translateX 24px to opacity 1, translateX 0 | transform 300ms, opacity 100ms, stagger delays 100ms, 200ms, 300ms by tile | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transitions with nth-of-type delays; alternative WAAPI stagger | Tiles appear instantly | CSS-measured, untriggered |
| 9 | Tile marked visible after load | Collage tile media opacity | 0 to 1 | 500ms, delay 500ms | ease as declared, no easing token in shorthand | None, drag field | CSS transition; alternative IntersectionObserver plus class | Tiles visible at once | CSS-measured |
| 10 | Tile hover | Circular badge transform scale | scale 0 to scale 1 at centre | 350ms, delay 0ms | cubic-bezier(1, 0, 0, 1) | None | CSS transition on pseudo-element | Badge appears instantly or not at all | CSS-measured |
| 11 | Pointer drag | Collage layer transform translate | follows pointer delta, inertia decay on release | continuous, decay near 600ms specified | library inertia, exponential decay | Replaces scrolling; touch-action none | GSAP draggable style inertia; free alternative pointer events with velocity tracking | Drag still works, no inertia, tiles in a static grid fallback | JS-literal structure, decay specified |
| 12 | Page navigation | Main region opacity | 1 to 0 leaving, 0 to 1 arriving | 400ms each way, delay 0ms | ease as declared | None | Page-transition library with fade class; free alternative View Transitions API | Instant swap | CSS-measured plus JS-literal config |
| 13 | Lightbox next or previous | Slide transform | off-canvas to centre, centre to off-canvas | 850ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | None | Lightbox library; free alternative scroll-snap carousel | Instant slide change | CSS-measured, untriggered |
| 14 | Lightbox open and close | Interface and slide opacity | 0 to 1 in, 1 to 0 out | 350ms in, 350ms out, crossfade 200ms | ease | None | Lightbox library; alternative dialog element with CSS transition | Instant | CSS-measured, untriggered |
| 15 | Lightbox idle | Toolbar and arrows opacity | 1 to 0 | 150ms, delay 0ms | ease-out | None | Lightbox library | Toolbar always visible | CSS-measured, untriggered |
| 16 | Lightbox loading | Spinner rotation and fade | rotate 0 to 360 degrees, opacity 0 to 1 | 750ms linear infinite, fade 200ms delay 200ms | linear, then ease | None | CSS keyframes; alternative none | Static loading text | CSS-measured, untriggered |
| 17 | About link hover | Underline background-size | 0 percent to 100 percent width | 450ms, delay 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition on background-size; alternative scaleX pseudo-element | Underline instant | CSS-measured, untriggered |
| 18 | Page change | Body background-color | previous tint to next tint | 300ms, delay 0ms | ease as declared | None | CSS transition on body | Instant | CSS-measured |
| 19 | Menu link, social, contact hover | Link opacity | 1 to 0.7, siblings to 0.35 for list links | 300ms, delay 0ms | ease | None | CSS transition | Instant | CSS-measured |
| 20 | Listing tile visible | Listing media opacity and badge scale | opacity 0 to 1, badge scale 0 to 1 on hover | media 500ms delay 500ms, badge 350ms | ease, badge cubic-bezier(1, 0, 0, 1) | Scroll on listing pages, smooth lerp 0.1 where enabled | CSS transitions plus smooth-scroll library; alternative native scroll | Instant | CSS-measured, untriggered |

Untriggered states, labelled honestly: rows 7, 8, 13, 14, 15, 16, 17, and 20 are stylesheet-measured only. The genuine rendered count is eight events, all navigation and menu motion; the loader pair is reported separately and never counted as genuine. No consent, challenge, skeleton, or video-player artefacts appeared in any run.

## Responsive

Breakpoints are stylesheet-derived because the mobile capture pass timed out; verify on a real device after build.

- Below 1024px: menu list links drop to 48px; preview clusters shrink to 280px landscape tiles and move behind the link list at forty percent opacity; collage tiles scale to eighty percent of desktop size while the 1.15 layer scale stays.
- Below 768px: menu list links drop to 40px; preview clusters hide entirely; the menu footer stacks social, phone, email, and copyright in one column with 12px gaps; name stays 18px; menu button stays 60px square; collage tile padding drops from 3vw to 2vw.
- Below 640px: loader monogram width 200px; menu list links 34px; top bar margin-top 10px; collage field reflows to a taller arrangement near 1400px wide and 2000px tall so vertical dragging reveals more tiles.
- At 390 by 844 specifically: no page scroll and no horizontal scrollbar, dragging pans the collage in both axes with touch-action none, tap on a tile opens the lightbox without triggering a drag when movement stays under 6px, the menu panel covers the full screen in the category pastel, and tap targets are at least 44px tall.
- Placeholder labels stay legible at every size, minimum 10px, and tiles never overlap the fixed top bar at rest.

## What does not exist

- No scrolling homepage, hero headline, or introductory paragraph; the collage is the homepage.
- No shop, print store, pricing, booking form, or currency figure anywhere.
- No login, account, client gallery password, or dashboard.
- No contact form; contact is email and phone text inside the menu only.
- No blog, journal, newsletter field, or social feed embed.
- No cookie consent banner was recorded; do not add one.
- No video player chrome on the homepage; film tiles are labelled placeholders, and film playback belongs to the Film page shell only.
- No search, filter, or sort controls on the collage.
- No dark-mode toggle; colour comes from the category pastels and the orange loader.
- No real photography, real client work, or real person; every tile is a labelled placeholder with an invented subject.

## Build

Build as a small static site: one homepage plus five section shells sharing the top bar and menu. Semantic landmarks: nav for the top bar and menu, main for the collage and page shells, a visually hidden h1 on the homepage. Dragging uses pointer events with velocity tracking and inertia, clamped as specified, with a static grid fallback when JavaScript is disabled showing all twenty-four tiles in a three-column grid and the menu links listed plainly. The lightbox may be a library or the native dialog element, provided the timings in rows 13 to 16 hold. Page transitions fade the main region over 400ms and preload hovered links. Fonts are the Helvetica stack from section 1; do not hotlink a commercial typeface. Placeholder boxes carry role img and an aria-label naming the intended visual.

## Verify

- Loader holds 1500ms, monogram vanishes, panel swipes up over 1200ms with cubic-bezier(0.165, 0.84, 0.44, 1), and the name fades in over 300ms after a 500ms delay.
- At 1920 by 1000 the page is exactly one viewport tall with no scrollbar, twenty-four tiles are present, and tile media fade in over 500ms after a 500ms delay.
- Dragging pans the collage with grab and grabbing cursors, inertia decays smoothly, and the clamp keeps 120px of collage inside each edge.
- Tile hover grows the ink disc badge over 350ms with cubic-bezier(1, 0, 0, 1); click opens the lightbox, arrows slide over 850ms, Escape closes and restores focus.
- Menu drops over 500ms, content fades over 300ms, hovering each link recolours the panel to its pastel and staggers three preview tiles in at 100ms, 200ms, and 300ms delays, and closing lifts the panel after its 500ms delay.
- Page changes fade main out and in over 400ms each way with no white flash.
- At 390px wide there is no page scroll, clusters are hidden, menu links are 34px, and a tap under 6px of movement opens the lightbox instead of dragging.
- Text search finds no real person, brand, client, or city name, no currency symbol or code, and every email or link uses the example domain without ending a sentence.
- Keyboard pass: skip link first, menu button and links reachable with visible focus, Escape closes the menu, tiles open with Enter.
- Reduced motion: no loader, no inertia, instant menu and lightbox, tiles visible immediately.
