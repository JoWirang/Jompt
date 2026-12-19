---
title: Thaddeus Keats
sourceUrl: https://www.bradyperron.com/
siteType: Portfolio
author: agot
tags: portfolio, canvas, video, drag, minimal
---
# Thaddeus Keats

## Role
You are a front-end developer building a single-page personal portfolio for a fictional filmmaker. The whole experience is one draggable, scrollable canvas wall of project stills, with a list view, an about modal, and project dialogs. There is no conventional stacked homepage, no separate work page, no separate about page, and no contact page.

## Goal
Recreate the structure, layout, and motion of the reference as closely as possible while every name, project, client, and line of copy is fictional. A visitor should land on a white preloader, then a full-viewport collage wall that drifts slowly, can be dragged and scrolled with inertia, toggles to a text list with a large hover preview, opens an about modal, and opens any of seventeen project dialogs containing a video placeholder and credits.

## Rules
- Fictional content only. The filmmaker is Thaddeus Keats, based in the fictional harbour city of Port Sable. Write to thaddeus@thaddeuskeats.example for bookings, and keep that address mid-sentence wherever it appears.
- Exactly one level-one heading on the homepage: the lowercase one-word wordmark `thaddeuskeats`, fixed at the bottom left. The preloader title is a plain div, never a second heading.
- No prices, no shop, no cart, no checkout, no booking form, no newsletter, no search, no cookie banner, no language switch, and no theme switch anywhere.
- All imagery is labelled media placeholders: project stills, a portrait placeholder in the about modal, and video player placeholders in project dialogs. Never reproduce a real photograph of a person.
- Video embeds are placeholders with a play triangle and a title bar. Do not autoplay anything and do not embed a real third-party player.
- Keep the palette almost entirely white and black. Colour enters only through the project still placeholders and two list-hover tints.
- Honour the measured motion values in the motion table exactly. Where a duration is marked not recorded, build the movement but do not invent a precise timing claim in comments or copy.
- The reference has no reduced-motion handling in its stylesheet. Add a sensible reduced-motion fallback anyway and label it as an addition, not as a measured behaviour.

# Replica Specification

## §1 Palette and type
Measured hex values from the reference stylesheet: page white `#FFFFFF`, ink black `#000000`, hairline black at ten percent `#0000001A`, translucent white `#FFFFFFD9`, deep translucent black `#0000008C`, mid translucent black `#00000026`, a stock blue `#155DFC` that appears once in utility CSS and is not a visible brand colour, a pale grey border `#D1D5DC`, and a mid grey `#6A7282`. Build the visible site from `#FFFFFF` and `#000000` almost exclusively. Two list-hover tints were observed visually but not measured in code: a soft green block behind the hovered thumbnail and a pink tint on the hovered title. Use `#B7E4C7` and `#F4C2D8` as build values for those two tints and treat them as approximations.

Typography uses two families. Headings and list titles use a soft, high-contrast serif with light weights and italics available; load a free variable soft-serif from a public font library and set list titles in a light weight at large size. Interface labels, the wordmark, toggles, and metadata use a clean grotesque sans. The wordmark is lowercase, one word, no space. Observed sizes: the fixed wordmark is 20px on small screens and 30px from the medium breakpoint up; the preloader wordmark is 30px on small screens and 48px from medium up. List titles are large light serif, roughly 40px to 64px depending on viewport, with client and year metadata in small caps sans at 12px to 14px, letter-spaced. About modal statement text is large, roughly 32px to 56px, tight leading.

## §2 Overall structure
One route for the homepage. Fixed chrome sits at the bottom of the viewport: wordmark bottom left, and at the bottom right a grid/list toggle button and an about button. The main region is a full-viewport canvas wall. Toggling switches the same URL between wall mode and list mode. The about modal is a full-screen white overlay on the same URL. Each project opens as a dialog with its own route of the form `/project/<slug>`, a project title heading, a client and year line, a short description where one exists, a video placeholder, a close button, and a scroll-to-close control. There is no footer on the homepage; the only copyright line lives inside the about modal.

## §3 Preloader
On first load and on reload, show a plain white screen with the lowercase wordmark at the bottom left and a thin horizontal progress line near the vertical middle. The track is full width, 4px tall, black at ten percent. The fill is solid black, starts at zero width, and animates width with a 300ms transition, easing `cubic-bezier(0, 0, 0.2, 1)`, as loading progress advances. In the reference the cold first load took roughly thirteen seconds before the wall appeared and a warm reload roughly three to four seconds; those are wall-clock observations of asset loading, not a designed duration, so tie the preloader to real asset readiness with a sensible minimum display and never hard-code thirteen seconds. When loading completes, the preloader fades and the wall assembles in, and the bottom chrome fades from transparent to opaque over 500ms.

## §4 Canvas wall
The wall is a canvas element filling the viewport, accessible name: "Wall of projects. Drag or scroll to explore, click a card to open it." Seventeen project still placeholders of varied sizes and orientations float on the white background like prints pinned loosely to a studio wall: one large central still, several medium stills, and smaller fragments near the edges, some partly cropped by the viewport. There is no headline, no sub-headline, and no intro paragraph above the wall; the collage is the hero. The stills drift very slowly and continuously with no user trigger, a gentle floating motion; a pixel comparison in the reference showed about ten and a half percent of sampled pixels changing over roughly three point four seconds, consistent with slow drift rather than a slideshow. Dragging pans the wall and neighbouring stills re-scale and re-position with inertia, as if the collage has soft physical weight. Scrolling also moves and subtly zooms the collage. Clicking a card opens that project dialog. Card labels fade with a 250ms opacity transition. Implement the wall with a two-dimensional canvas or absolutely positioned elements driven by a small physics loop: each card has a home position, a slow sinusoidal drift offset, and spring easing back after a pan. A free alternative to any commercial physics library is a hand-rolled requestAnimationFrame loop with velocity damping around 0.92 per frame; label the exact drift period as not recorded.

## §5 Bottom chrome
Fixed at the bottom, above the wall, mix-blend-difference so the white text inverts over stills. Left: the single level-one heading `thaddeuskeats`, 20px small screens, 30px medium and up, sans, leading none. Right: two text buttons, the view toggle and the about button, 14px small and 16px medium and up, pointer cursor, hover opacity sixty percent. The toggle reads `grid` or `list` depending on mode, with accessible labels "Switch to list view" and "Switch to grid view". The about button visible text is `about —thaddeuskeats` with accessible label "Open about modal". The chrome container fades opacity over 500ms with the default ease curve, confirmed in rendered capture, and starts transparent during the preloader.

## §6 List view
Toggling to list mode crossfades the wall out and a vertical list in over 400ms opacity, with visibility switching after a 400ms delay so the outgoing layer does not block clicks. The list is plain: seventeen rows, each with a small thumbnail placeholder, a large light serif title, and client plus year in small caps at the right. Row titles fade opacity over 600ms and translate over 700ms with easing `cubic-bezier(.2,.8,.2,1)`; row metadata uses the same 600ms opacity and 700ms transform pairing. Hovering a row highlights it with the soft green block behind the thumbnail, tints the title pink, and swaps a large preview placeholder fixed at the right side of the viewport to that project. Clicking a row title opens the project. Note one observed quirk: a first click on a row sometimes acted as preview only and a second click opened the project; build the straightforward behaviour where one click opens, and do not reproduce the quirk. Returning to grid mode fades the list away over a few seconds of perceived transition before the wall is fully back; the measured layer fade is the 400ms above.

The seventeen fictional projects, in list order, title then client then year: "Salt in the Current" with Mara Venn, client Northpeak Collective, 2025; "Good Weather" client Good Weather, 2026; "Ridgeline Freeride" client Ridgeline, 2026; "Low and Behold" with rider Tomas Ilves, client Volt Energy, 2023; "See You on the Far Side" with skater Yusuf Ade, client Office Quarterly, 2025; "Jogger Study" client Northpeak Collective, 2025; "Aire" client Aire Studio, 2024; "Maren Solberg", client Maren Solberg, 2023; "Confluence" client Ridgeline, 2023; "Attention for Snap" client Snap Journal, 2026; "Ilves Apparel Winter Campaign" client Ilves Apparel, 2024; "Built for the Bold" client Cedarboot, 2023; "Nuance" with rider Casper Lund, client Fjord Skis, 2023; "Vala Osei", client Vala Osei, 2025; "Noven Labs", client Noven Labs, 2025; "Head in the Dunes" with musician Milo Hart, client Milo Hart, 2025; "Late Summer II" client Volt Energy, 2025. Every still is a labelled placeholder naming the fictional project; do not use real campaign photography.

## §7 About modal
The about button opens a full-screen white panel. Top left: the label `about —thaddeuskeats` as plain text, not a heading, with a `close` button. The statement in large type: "Thaddeus Keats is a Port Sable based Videographer / Director / Editor / Photographer." followed by "Rhythm. Range. Poetic. Dynamic." A portrait placeholder sits in the layout. Then a plain label `(contact)`, then two links with north-east arrows: `instagram ↗` pointing to a placeholder profile at instagram.example/thaddeuskeats written mid-sentence like that, and `email ↗` as a mailto to thaddeus@thaddeuskeats.example written mid-sentence like that. Then the line "Videographer / Editor / Director" and the copyright line with the current year. The modal appears with the base utility transition family, 150ms, easing `cubic-bezier(.4,0,.2,1)`; a more specific modal duration was not measured. Close returns to the wall exactly as it was, preserving wall position and view mode. There is no contact form, no phone number, and no street address; the city line is the only location given.

## §8 Project dialogs
Clicking a wall card or a list row opens the project as a dialog route. Each project page has two level-one headings: the project title and the site wordmark. Under the title, a facts line in small caps: client names separated by commas, a middle dot, then the year, for example "Northpeak Collective, Fjord Skis, Volt Energy · 2025" written as a facts line. Some projects carry a short written description of two or three sentences; some carry none, and where none exists show nothing rather than filler. The centrepiece is a sixteen-by-nine video placeholder with a play button and a title bar naming the fictional film and channel; do not embed a real player and do not autoplay. A "Close project" button returns to the homepage. A "scroll to close" control sits on the page; scrolling moves the information and video area beneath the fixed title and close controls, and scrolling far enough closes back to the wall. Four reference projects were opened in observation and thirteen were verified only by list title, client, and year, so keep every dialog to the same template: title, facts line, optional short description, video placeholder, close controls. The wall list layer hides while a project is open, fading opacity over 400ms with the visibility toggle delayed 400ms.

## §8A Motion Table
Source order: CDP rendered capture first, then measured CSS, then JavaScript literals, then live observation. Unobserved values are written as not recorded.

| # | Movement | Trigger | Duration | Easing | Source |
|---|---|---|---|---|---|
| 1 | Bottom chrome buttons fade in after preloader | Load complete | 500ms | ease | CDP rendered, seven events on the two chrome buttons |
| 2 | Preloader progress fill width | Loading progress | 300ms | cubic-bezier(0, 0, 0.2, 1) | CDP rendered, one event; matches CSS utility |
| 3 | Wall card label fade | Hover or focus | 250ms | not stated | CSS measured |
| 4 | List layer crossfade, wall to list and back | Toggle click | 400ms | not stated | CSS measured, movement operated live |
| 5 | List layer visibility toggle | Project open or close | 0ms with 400ms delay | linear | CSS measured; a visibility switch, not motion |
| 6 | List row title and metadata fade | List entry | 600ms | not stated | CSS measured, rows observed live |
| 7 | List row title and metadata translate | List entry | 700ms | cubic-bezier(.2,.8,.2,1) | CSS measured, rows observed live |
| 8 | Base utility transitions: colour, opacity, transform, all | Hover, modal, dialog | 150ms | cubic-bezier(.4,0,.2,1) | CSS measured |
| 9 | Base duration utility on progress bar and similar | Various | 300ms | ease-out on the bar | CSS measured and CDP rendered |
| 10 | Canvas wall slow drift | Continuous, no trigger | not recorded | not recorded | Live observation, pixel change about ten and a half percent over roughly three point four seconds |
| 11 | Wall drag pan with inertia and re-scale | Drag | not recorded | not recorded | Live observation |
| 12 | Wall scroll move and zoom | Scroll | not recorded | not recorded | Live observation |
| 13 | List hover highlight and preview swap | Row hover | not recorded | not recorded | Live observation |
| 14 | About modal appear and close | Button click | not recorded beyond the 150ms utility family | cubic-bezier(.4,0,.2,1) utility | Live observation plus CSS utility |
| 15 | Project dialog open and close | Card or row click | not recorded beyond utility timings | not recorded | Live observation |
| 16 | Preloader total display | Load | not recorded as a designed value; roughly thirteen seconds cold and three to four seconds warm observed | not recorded | Live observation |
| 17 | Bouncing element | None found | 1000ms infinite in stylesheet | not stated | CSS measured but selector absent and never observed live; do not build it |

Reduced motion: the reference stylesheet contains no reduced-motion rules. Add a fallback that stops the drift, removes inertia, and makes fades instant, and label it as an addition.

## Responsive
Mobile values come from stylesheet breakpoints and a rendered mobile capture at 390 by 844: no horizontal overflow, wordmark 20px. The medium breakpoint at 48rem raises the wordmark to 30px and chrome buttons from 14px to 16px. On narrow screens keep the wall full-viewport with fewer, larger cards visible, keep the bottom chrome clear of the home indicator with safe-area padding, make list rows stack thumbnail above title with metadata under the title, move the hover preview behind the list as a faded backdrop or drop it on touch, and let the about statement wrap at roughly 32px. Touch drag must pan the wall without scrolling the page, and a tap on a card opens the project. Hover-only affordances need tap equivalents: first tap previews in list mode is acceptable on touch only.

## What does not exist
No separate work, about, or contact page. No hero headline or intro copy. No services section, testimonials, pricing, frequently asked questions, newsletter, blog, shop, cart, checkout, search, filters, tabs, accordion, carousel controls, cookie banner, language switch, theme switch, phone number, street address, or contact form. No bouncing element despite a stock keyframe in the stylesheet. No prices or currency of any kind.

## Build
Build as a single-page application or a static site with client routing for project dialogs. Structure: a preloader component, a canvas wall component with a physics loop, a list component sharing the same seventeen-project data array, an about modal, and a project dialog route. Keep project data in one array with slug, title, client, year, optional description, and placeholder hue. Use CSS transitions for every measured timing in the table and requestAnimationFrame only for drift and inertia. Respect the heading rules: one homepage heading, two on project pages, none in the about modal. Buttons carry the exact accessible labels named above. The canvas carries its accessible name and a keyboard fallback list for screen readers. No external video embeds; placeholders only.

## Verify
Check the homepage has exactly one level-one heading and the preloader title is a div. Confirm seventeen projects in both wall and list, toggle labels swap correctly, hover swaps the preview and tints the row, about modal opens and closes preserving wall state, each project dialog opens from wall and list and closes back home, and scroll-to-close works. Measure the chrome fade at 500ms, the progress fill at 300ms, the list crossfade at 400ms, row fades at 600ms and translates at 700ms. Test at 390 by 844 for no horizontal overflow and a 20px wordmark. Confirm no price, currency, form, or real photograph appears anywhere, and that the fictional email appears only mid-sentence.
