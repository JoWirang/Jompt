---
title: Tavren Ilse — Creative Developer, an Issue in Motion
sourceUrl: https://corentinbernadou.com/
siteType: Portfolio
author: agot
tags: creative developer portfolio, webgl gallery, infinite work list, editorial typography, preloader percentage
---

# Tavren Ilse — Creative Developer, an Issue in Motion

## Role

You are a senior creative developer building a single-screen portfolio for a fictional independent developer. Work from this specification alone. The site is an exercise in restraint: near-black ground, grey type, one violent orange accent, tiny fixed furniture at the edges, and a full-viewport canvas where project media lives. Every colour, size, duration, and easing below is a measured value to reproduce. Keep the provenance labels in the motion table honest: rendered values were observed running, stylesheet and script values were measured in code, and untriggered rows must not be described as verified.

## Goal

Build a portfolio that behaves like a printed magazine issue crossed with a gallery wall. A preloader counts percentage in the corner while media loads. Then the visitor lands on a featured-works view: a fixed header with a live viewport readout, a three-item navigation, and an availability block with a copy-email interaction; a right-aligned column of large project titles repeating in an endless vertical loop; a WebGL canvas behind everything showing the active project media with shader crossfades; fixed title furniture at the bottom left naming the person and role; and a pill-shaped view switcher at the bottom centre offering three views of the same body of work. Switching views moves to an archive index, a table-like list with hover previews, or an overview grid. Five fictional projects carry the whole site.

## Rules

- Use only the fictional person Tavren Ilse and the fictional project titles written here. Invent no real person, brand, client, publication, or place.
- Every project image and video is a labelled placeholder texture generated in code, for example a flat colour field with the project title drawn on it. Load no external media, fonts, or libraries from a network at runtime beyond what a standard build bundles.
- The contact address uses the reserved example domain only, for example hello@tavrenilse.example inside a sentence, never as the final token of a sentence.
- Write any amount of money in words. Use no currency symbol and no currency code anywhere.
- Motion is the product. Implement every row of the motion table with its exact duration, delay, stagger, easing, and reduced-motion fallback.
- The canvas is decorative support for real links: every project remains a focusable anchor with a visible focus state, and the page remains navigable if WebGL is unavailable, falling back to flat placeholder panels.
- Respect a reduced-motion preference: no endless loop, no shader crossfade, no marquee, instant view changes.
- Do not add a contact form, blog, testimonial wall, pricing, social feed, cookie banner, or cursor replacement beyond the small email tooltip described here.

# Replica Specification

## §1 Palette and type

### Palette

- Document ground, a warm near-black: #070304.
- Primary text grey: #6d6d6d. Secondary grey for work titles and furniture: #767676. Muted grey for rules and small labels: #858585. Hairline grey at fifteen percent opacity over the ground for table rules.
- Accent orange: #ff4401. Used for the availability square, hovered project titles, the preloader percentage, grid-rule guides, and nothing else. Its rarity is the design.
- Crosshair and guide grey: #cacaca.
- View switcher ground: #f1f1f1 with a white #ffffff sliding mask and #6d6d6d labels.
- Email tooltip ground: #858585 at ten percent opacity, radius 0.4rem, over the dark page.
- Placeholder media fields, one per project, drawn in code: deep plum #2a1420, slate teal #12303a, ochre #4a3208, moss #1e2e14, and oxblood #380f0f. Each field carries its project title in #f1f1f1 so the canvas reads as labelled placeholder media, never as photography.

### Type

- One variable grotesque family throughout, fallback Helvetica, Arial, sans-serif. Variation settings do the work: width 100 always, weight 600 for body, 700 for labels and navigation, 800 for the smallest furniture, optical size 20 to 30, letter-spacing minus 0.02em at body sizes and zero at label sizes.
- Fluid root sizing: on laptop widths the root font size is the viewport width divided by 1512, times ten, so at 1920px wide one rem is about 12.7px and body text at 1.2rem renders near 15px, with the name heading near 11px because it is set at furniture scale. On tablet the divisor is 768; on mobile the root is 2.5vw, so at 390px wide one rem is 9.75px.
- Gutter: 3rem on small screens, 5rem on large. All fixed furniture pads by the gutter, or half the gutter vertically.
- Body: weight 600, 1.2rem, line-height 1.3, colour #6d6d6d; on mobile 0.85rem.
- Work titles in the featured list: 1.8rem rising to 2rem on wide screens, 1.4rem on tablet, 1rem on mobile, weight 600, colour #767676, each followed by a comma except the last in a group, like a contents list set as prose.
- Navigation and labels: 0.9rem down to 0.55rem at the smallest step, weight 700 to 800, uppercase, line-height 1 to 1.3.
- Preloader percentage: 1.6rem on desktop, 1rem on mobile, colour #ff4401, tabular figures so the count does not jitter.
- Availability email: weight 600, 1.1rem desktop, 0.75rem mobile.

## §2 Preloader

A fixed full-viewport layer, ground #070304, z-index above everything, flex aligned to the bottom right, padding half-gutter vertically and one gutter horizontally. Its only content is the loading percentage as a bare number with a percent sign, for example a count rising from zero to one hundred, in #ff4401. Behind it, the page furniture is already laid out but inert: scrolling is locked, the header and titles sit at their final positions, and the work list is parked off to the right. The percentage reflects real asset loading progress of the placeholder textures, eased so it never jumps backward. When loading completes, the percentage fades out and the layer is removed, the scroll lock releases, and the entrance choreography in the motion table plays: header items rise from clipped masks, the work list slides in from the right, the bottom titles fade up, and the canvas media scales in. If loading stalls, the percentage simply waits; there is no spinner, bar, or logo animation. A no-script message exists as a centred line of text on the same ground.

## §3 Fixed header

A fixed header, full width, top zero, padding one gutter, pointer-events none on the container and auto on its interactive children, colour #6d6d6d, z-index level with the preloader once that layer is gone. Three groups in a space-between row.

Left: a dimensions button showing the live viewport size as text, for example a width, a multiplication sign, and a height, at fifty percent opacity. It updates on resize. Clicking it toggles the grid-rules overlay described in §7. It is a real button with an accessible label.

Centre: the navigation, absolutely positioned across the full width with its list centred, gap 0.5rem. Three links with trailing commas as punctuation: "Featured Works," then "Archive," then "About". The active link is full opacity; inactive links sit at fifty percent. Hovering raises a link to full opacity. The first two switch the view in place; About opens an overlay panel described in §6.

Right: the availability block, hidden on mobile. An orange square, 0.85rem on desktop and 0.595rem on smaller screens, with 0.5rem right margin, pulsing as specified in the motion table. Beside it, two lines at fifty percent opacity rising to full on hover: a label reading "Available next quarter" with a fictional year, and beneath it the prompt "Copy email?" Clicking copies the fictional address hello@tavrenilse.example to the clipboard, written here mid-sentence, and the prompt swaps to "Email copied!" for two seconds. On pointer devices a small tooltip chip follows the cursor near the block with a lagged glide, showing the address; it fades in and out on hover and never appears on touch.

## §4 Featured works view

The default view. A full-viewport canvas sits fixed behind everything, rendering the active project's placeholder texture as a plane with a shader that supports alpha, an active-state mix, and a texture crossfade uniform. Media planes for all five projects exist in a group that scales and shifts with scroll and hover state.

In front, the work list: a column of five fictional project titles, each a full-width anchor with 0.35rem vertical padding, right-aligned as a block. The column maximum width is 44rem on medium screens and 22.7rem on wide screens, pushed toward the right with a large right margin so the canvas media owns the left two thirds. The list is cloned into repeating groups so scrolling feels endless: as the visitor scrolls, the column translates, the nearest title becomes active, its canvas media fades to full alpha while others dim to a tenth, and the group wraps seamlessly. Hovering a title turns its text #ff4401 and drops every sibling link to twenty-five percent opacity; leaving restores them. The five fictional projects are: "Moving Portraits", "Studies in Motion", "Shaped by Earth", "Echoes in Light", and "A Field of Small Hours". Each title anchor links to its case view in §6.

Bottom left, fixed title furniture: a column with 1.5rem gap rising to 3.5rem on wide screens, padding half-gutter by gutter. First the name "Tavren Ilse" as the page heading at furniture scale, then "Creative Developer" beneath it, then a row of three metadata items with wide gaps: an issue line such as "Issue number three, collection of the current year" written in words, a reference code in the form of three letters, six digits, and a revision suffix, and the availability quarter repeated. Colour #767676. This furniture never scrolls.

## §5 View switcher

Fixed at the bottom centre, offset half a gutter from the bottom edge, z-index above the canvas and list. A pill nav, ground #f1f1f1, radius 0.8rem, padding 0.2rem, holding three links: "Featured", "Archive", and "Overview". Each link is uppercase, 0.9rem down to 0.65rem, weight 700, minimum width 6rem on desktop and 3.5rem on mobile, padding 0.9rem by 0.8rem, centred, colour #6d6d6d at forty percent opacity, full opacity when active or hovered. Hovering one link drops its siblings to forty percent. A white mask pill, radius 0.6rem, sits behind the links and glides to the hovered or active link, fading in on first hover. When a work preview is active in another view, the whole switcher dims to ten percent opacity and stops receiving pointer events until the preview clears.

## §6 Archive, overview, about, and case views

Archive view: a table-like index, padding 5rem by gutter by 10rem, rising to thirty viewport-height units of top padding on desktop. A header row and one row per project share a grid: columns in the ratio 0.5, 1.5, 1, and 0.5 fractions on desktop, three columns on mobile with the focus column hidden. Columns are year, title, discipline, and a right-aligned index. Rows have 0.5rem vertical padding and a hairline rule in #858585 at fifteen percent opacity. Hovering a row dims the header and all sibling rows to ten percent opacity, turns the hovered row's text #ff4401, and reveals a large preview panel, aspect ratio 1.92 by 1.2, centred in a fixed container, its placeholder texture fading in. A giant outlined title graphic sits fixed at the right behind the index at low emphasis, dimming further while any row is hovered. Invent fictional years, disciplines such as "Interactive film" and "Generative identity", and index numbers for the five projects.

Overview view: a grid of the five project placeholder panels with titles beneath, maximum width about 24rem on mobile widening on desktop, centred. Hovering a panel marks it active, dims the view switcher, and scales the canvas media group down as specified in the motion table; leaving restores it.

About overlay: a panel over the dark ground with a short fictional biography in three paragraphs at 1.2rem, a list of fictional capabilities, and the copy-email interaction repeated. It closes with a button and the escape key, returning focus to the About link.

Case view: one project at a time. A large title, a meta row of year, discipline, and role, a gallery of labelled placeholder panels whose previews cross-fade on hover, and at the foot a next-project link whose label scrolls as a marquee only while the link is active in the viewport, pausing otherwise. A back link returns to the previous view with its scroll position restored.

## §7 Grid-rules overlay

Toggled from the dimensions button. A fixed full-viewport layer, pointer-events none except on its guides, z-index at the top. It draws measurement rules along the top and left edges: 18px tall and wide strips with tick lines in #858585 at sixty percent opacity, stroke width 0.5, and tiny labels at 0.7rem down to 0.4rem. Two draggable guides, one horizontal and one vertical, each a 1px line in #ff4401 with a padded hit area, follow the pointer with a short transform transition and can be dragged to measure the layout. The overlay is an easter egg for fellow developers; it must never block the underlying links except on the guide hit areas themselves, and it is removed entirely under reduced motion or on touch devices.

## §8A Motion Table

Provenance labels: CDP means measured in a rendered capture of the reference page; CSS means measured in its stylesheet; JS means measured in its scripts. Rows marked untriggered were not observed running and must be implemented from the stated values without claiming verification. Easing names are the script library's named curves; the free alternative column gives an equivalent cubic-bezier where one is needed. Every row: trigger, element and property, from and to, duration, delay, stagger, easing, scroll behaviour, library with a free alternative, and reduced-motion fallback.

| # | Provenance | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library / free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | CDP | Hover enters or leaves the featured work list | Work link opacity, siblings dim | 1 → 0.25 for non-hovered links | 300ms / 0ms / none | cubic-bezier(0.25, 0.46, 0.45, 0.94) | List itself is translating with scroll; opacity is independent | Plain CSS transition with a has-hover selector | Instant opacity change |
| 2 | CDP | Hover on a work title | Title text colour | #767676 → #ff4401 | 300ms / 0ms / none | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | Plain CSS transition | Instant |
| 3 | CDP | Page load, continuously | Availability square opacity pulse | opacity 1 → 0 → 1, stepped | 750ms cycle / 0ms / none | step-start, linear segments | Fixed header, unaffected | CSS keyframes; no library needed | Square shown solid, no pulse |
| 4 | CSS | Hover on availability block | Availability square pulse rate and info opacity | cycle 750ms → 250ms; info opacity 0.5 → 1 | 300ms for opacity / 0ms / none | ease | None | Plain CSS | No pulse; opacity instant |
| 5 | CSS | Hover on a view switcher link | Link opacity; sibling links dim | 0.4 → 1 hovered; siblings to 0.4 | 600ms / 0ms / none | cubic-bezier(0.36, 0.33, 0, 1) | Fixed switcher | Plain CSS transition | Instant |
| 6 | CSS | Hover moves between switcher links | White mask pill opacity and position | opacity 0 → 1, gliding to hovered link | 300ms fade / 0ms / none | cubic-bezier(0.36, 0.33, 0, 1) | Fixed switcher | Script measuring link boxes plus CSS transition; free alternative is a background-position slide | Mask jumps instantly or is hidden |
| 7 | CSS | Hover on an archive row | Sibling rows and archive header opacity; row text colour | opacity 1 → 0.1 siblings; colour to #ff4401 | 300ms opacity, 100ms colour / 0ms / none | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Index scrolls under fixed preview | Plain CSS transition with has-hover | Instant |
| 8 | CSS | Hover on an archive row | Preview panel texture opacity | 0 → 1 | 300ms / 0ms / none | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Preview container fixed | Plain CSS transition | Instant swap |
| 9 | CSS | Next-project link becomes active in viewport | Marquee label transform | translateX 0 → translateX minus one hundred percent, looping | 10000ms cycle / 0ms / none | linear | Runs only while link is on screen; paused otherwise | CSS keyframes with play-state toggling; no library needed | Static label |
| 10 | CSS | Dragging a grid-rule guide | Guide transform | Pointer position lagged slightly | 250ms / 0ms / none | cubic-bezier(0.19, 1, 0.22, 1) | Overlay fixed | Plain CSS transition on transform | Overlay disabled |
| 11 | JS, untriggered | Loading completes | Preloader percentage opacity, then layer removal | opacity 1 → 0 | 500ms / 500ms delay before fade / none | power3.out, equivalent cubic-bezier(0.215, 0.61, 0.355, 1) | Scroll locked until removal | A tween library; free alternative is the Web Animations API | Layer removed immediately at one hundred percent |
| 12 | JS, untriggered | Entrance after preloader | Header items and titles rising from clipped masks | translateY 100 percent → 0, opacity 0 → 1 | 700ms to 1000ms / 0ms / stagger 30ms to 85ms per item | expo.out, equivalent cubic-bezier(0.19, 1, 0.22, 1) | None | A tween library; free alternative is CSS keyframes with per-item delay | Items shown in place |
| 13 | JS, untriggered | Entrance after preloader | Canvas media group scale | scale 0 → full group scale | 2500ms / 0ms / none | expo.inOut, equivalent cubic-bezier(0.87, 0, 0.13, 1) | None | A tween library driving a WebGL scene; free alternative is scaling a flat panel with CSS | Media shown at final scale |
| 14 | JS | Scrolling the featured list | Active media alpha uniform; inactive media dim | alpha 0.1 → 1 active, reverse for others | 600ms / 0ms / none | expo.out | Driven by scroll position with smooth-scroll easing; nearest title wins | Smooth-scroll library plus tween library; free alternative is native scroll with an intersection observer and CSS opacity | Instant alpha swap; native scroll only |
| 15 | JS | Clicking a work title in the list | Scroll position gliding to that item | Current offset → item centred | 1000ms / 0ms / none | expo.out | Programmatic smooth scroll, velocity derived from remaining distance | Tween library; free alternative is scroll-behaviour smooth | Instant jump |
| 16 | JS, untriggered | Hover enters overview grid | Canvas media group scale and time scale | Full scale → 0.55 scale, time scale to one quarter | 1000ms / 0ms / none | expo.out | None | Tween library; free alternative is a CSS transform on the panel container | No scale change |
| 17 | JS, untriggered | Project media shows or hides in case view | Shader alpha uniform | 0 → 1 show; 1 → 0 hide | 1500ms show, 800ms hide / 0ms / none | expo.inOut show, power2.out hide | Triggered by view change, not scroll | Tween library driving shader uniforms; free alternative is opacity crossfade of stacked panels | Instant swap |
| 18 | JS, untriggered | Active project changes | Shader texture crossfade mix uniform | 0 → 1 | 300ms to 400ms / 0ms / none | power2.out to expo.out | Follows scroll-driven active change | Tween library; free alternative is two stacked panels cross-fading | Instant swap |
| 19 | JS | Pointer moves near availability block | Email tooltip position glide | Lagged follow of cursor x and y | 500ms / 0ms / none | power3.out | Fixed header | Tween library quick-to; free alternative is a CSS transform transition updated on pointer move | Tooltip static beside the block |
| 20 | JS | Hover on availability block | Email tooltip opacity | 0 → 1 in, 1 → 0 out | 300ms / 0ms / none | power2.out | None | Tween library; free alternative is a CSS opacity transition | Instant |
| 21 | JS, untriggered | Grid rules animate in | Rule lines scale from origin | scaleX or scaleY 0 → 1 | 600ms / 80ms per line stagger / 80ms | power3.out | Overlay fixed | Tween library; free alternative is CSS keyframes with delay | Overlay disabled |
| 22 | JS, untriggered | View switch | Outgoing and incoming view opacity | 1 → 0 out, 0 → 1 in | 500ms / 0ms / none | power3.out | Scroll position per view remembered | Tween library; free alternative is the Web Animations API | Instant view change |

General motion rules: smooth scrolling uses a lerp-based scroller with the page locked during preload; the featured list wraps by cloning groups so there is never a visible end; nothing uses a spring or bounce; the only infinite motions are the availability pulse and the next-project marquee, and both stop under reduced motion.

## Responsive

- At 1920 by 1000 the root size makes one rem about 12.7px, the header furniture sits at the gutter, the work column is right-pushed, and the canvas fills the viewport behind it. Document scroll height in the featured view is about 3284px of looped list travel.
- Below 1024px: the work column centres with a 44rem maximum, archive padding drops to 5rem top, the giant archive title graphic moves into flow, and the metadata row gaps shrink from 16rem toward 6.7rem.
- Below 768px: root size becomes 2.5vw, body text 0.85rem, work titles 1rem, the availability block hides, the switcher links shrink to 3.5rem minimum width, and the archive grid drops to three columns.
- At 390 by 844: one rem is 9.75px, the name heading renders near 11.7px, the featured view fits one screen height with the looped list, and there is no horizontal scrolling. Hover-only dimming is replaced by tap-to-activate: first tap activates a project and its media, second tap follows the link.
- Pointer-fine media queries gate every hover behaviour; touch devices never see the email tooltip, grid rules, or sibling dimming stuck on.

## What does not exist

- No contact form, booking flow, or newsletter capture; email copy is the only conversion.
- No client logos, awards list, press quotes, or testimonials.
- No blog, journal, or article pages.
- No real photography or video; all media is labelled placeholder texture.
- No custom cursor, magnetic buttons, or page-transition curtain beyond the preloader fade.
- No footer in the conventional sense; the bottom furniture and switcher are the page end.
- No search, filtering by discipline, or sorting in the archive; the index order is fixed.
- No light theme; the near-black ground is constant across views.

## Build

Build a single-page application with three switchable views plus case and about overlays, sharing one fixed header, one fixed title block, and one view switcher. Render project media on a full-viewport WebGL canvas with one plane per project and shader uniforms for alpha, active mix, and texture crossfade; generate each placeholder texture in code as a colour field with the project title drawn on it. Drive the featured list with a smooth-scroll loop and cloned groups, mapping scroll position to the active project. Keep the DOM list as the source of truth for links and focus order; the canvas mirrors it and is hidden from assistive technology. Preload textures behind the percentage preloader, then play the entrance choreography once. Fall back to flat labelled panels if WebGL fails, keeping every interaction and timing from the motion table.

## Verify

- Header metadata present, title fictional, five tags on one line, one official site type.
- Palette hex values from §1 appear in the stylesheet, with #ff4401 used only for the listed accents.
- Preloader counts to one hundred, fades, unlocks scroll, and never traps the visitor if a texture fails.
- Every motion table row implemented with its exact duration, stagger, and easing; reduced-motion mode removes the loop, pulse, marquee, crossfades, and smooth scrolling.
- Keyboard walk: navigation, five project links, switcher, archive rows, and the dimensions button all reachable with a visible focus state; escape closes overlays and returns focus.
- At 390px wide there is no horizontal scroll, the availability block is hidden, and tap-to-activate replaces hover dimming.
- No real person, brand, client, place, price, or copied sentence appears anywhere; the contact address sits on the example domain and never ends a sentence.
- Amounts of money, if any are added in fictional copy, are written in words with no currency symbol or code.
