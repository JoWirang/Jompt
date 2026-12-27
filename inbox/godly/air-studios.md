---
title: Vela Sound — Generative Canvas Recording Studio
sourceUrl: https://www.airstudios.com
siteType: Music, Film & Entertainment
author: tole
tags: recording-studio, generative-canvas, minimal, fullscreen, menu-overlay
---

# Vela Sound — Generative Canvas Recording Studio

## Role

You are a front-end developer building a single-page, fictional recording-studio homepage. The page is deliberately almost empty: a fixed wordmark and menu control, a full-viewport generative line drawing that slowly changes colour, three small social icons, and a plain four-column footer below the fold. Reproduce that restraint exactly. Do not add a hero headline, a call to action, photography, cards, testimonials, pricing, or any marketing copy above the footer — the absence of those things is the design.

## Goal

Build one self-contained page for the fictional studio "Vela Sound" that matches the reference layout, palette, typography, menu behaviour, canvas behaviour, and motion timings described below. Every name, address, and link in the build is fictional. Links point to in-page anchors or to `https://vela-sound.example/...` placeholder routes; the email address uses the `.example` domain. Media is placeholder only: the canvas drawing is generated in code, the wordmark and menu lettering are live text or inline SVG, and the social icons are simple inline SVG glyphs. No external images, no external fonts, no third-party embeds.

## Rules

- One page only: fixed header, full-screen canvas stage, footer. Nothing else.
- The canvas stage is exactly one viewport tall; the footer begins only after scrolling past it.
- The navigation menu is open by default on load. The menu button closes and reopens it.
- Colours come only from the seven measured hex values in §1, plus plain black and plain white described in words. Do not invent additional hex values.
- Type is a light grotesque sans-serif throughout; never name or load a proprietary typeface.
- Corners are square everywhere except the three circular social icons. No shadows, no gradients except the slow canvas colour interpolation, no rounded pills, no borders except the thin footer column rules.
- All motion timings come from §8A. Anything marked "not recorded" must be implemented without an invented duration claim: use an immediate state change or the nearest measured sibling timing, and keep it subtle.
- Respect `prefers-reduced-motion`: stop the canvas colour cycling and line morphing, show a static drawing, and make menu changes instant.
- The menu button and every link must be keyboard reachable with a visible focus outline; the canvas is decorative and hidden from assistive technology, with a visually hidden heading naming the studio.
- No cookie banner, no consent dialog, no popup, no newsletter form, no chat widget, ever.

# Replica Specification

## §1 Palette and type

Measured palette (seven distinct hex values, no others):

| Token | Hex | Role |
| --- | --- | --- |
| Pitch | `#1c1a1a` | Initial page background before the canvas colour takes over; darkest line colour |
| Khaki olive | `#454731` | Canvas background and line colour option |
| Mud taupe | `#83735b` | Canvas background and line colour option |
| Nuclear lime | `#c7ff64` | Canvas background and line colour option |
| Pastel rose | `#ff546e` | Canvas background and line colour option |
| Electric red | `#ff2c34` | Canvas background and line colour option |
| Off-white sage | `#d2d8cc` | Canvas background and line colour option |

Plain black is used for the wordmark, menu lettering, menu button glyph, social icon fill, mobile menu text, and footer text. Plain white is used for the social icon hover fill and for text selection contrast where needed. The footer sits on whatever background colour the canvas cycle has currently set on the page body, so footer text must stay black and legible against the lighter palette stops; this colour-shifting page background is intentional and must be preserved.

Colour behaviour: on load, one palette colour (never the pitch colour) is chosen at random as the canvas background, and the remaining palette colours are shuffled and assigned to the drawing layers. After a 10000 ms wait, a new background colour is chosen at random from the palette excluding the two darkest stops, line colours are reshuffled, and background plus lines cross-fade linearly over 10000 ms. The cycle then repeats every 20000 ms (10000 ms fade plus 10000 ms wait). The page body background follows the canvas background colour continuously during the fade, so header, stage, and footer all shift together.

Typography: a single light grotesque sans-serif family, weight 300 for body text, weight 400 for mobile menu links. Letterforms are plain, tight, and unadorned; there is no display serif, no italic, and no letter-spacing flourish anywhere. Measured sizes:

- Desktop menu lettering: rendered as large drawn letterforms in rows 30 px tall, each row at most 322 px wide, with 10 px of space below each row. In the build, set these as live text at roughly 30 px cap height, weight 400, uppercase, black, left-aligned.
- Mobile menu links: 1.5rem (24 px), line-height 1.2, weight 400, black.
- Footer text: 0.875rem (14 px), line-height 1rem (16 px), weight 300, black; footer menu column is uppercase.
- Wordmark: a short three-letter mark, 62 px wide by 30 px tall on desktop, 52 px by 27 px below the 768 px breakpoint.
- Menu button glyph: 40 px by 40 px hit area, glyph drawn inside it, no visible text.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, transparent, above the canvas. Inside, a fluid container with no side padding of its own; content columns supply the gutters. The top row splits into two halves at 768 px and wider, and stacks full-width below that.

Left half: the wordmark link, padded 20 px top, 8 px sides on small screens and 24 px sides at 768 px and wider, 20 px bottom at 768 px and wider. The mark is the fictional wordmark "VELA" set as bold grotesque capitals inside a 62 by 30 px box (52 by 27 px on small screens), black, with an alternate white version stacked exactly on top of it at opacity 0. When the menu is open, the white version fades to opacity 1 over 500 ms with an ease curve; when closed it fades back. Keep the accessible name "Vela Sound — home".

Right half: a flex row holding the menu button pushed to the far right and top. The button is 40 by 40 px, transparent, borderless, square, with a drawn glyph (three stacked horizontal strokes suggesting a menu) in black, plus a white copy of the glyph stacked on top at opacity 0 that fades in over 500 ms ease while the menu is open, mirroring the wordmark. Its accessible label is "Toggle navigation" and it carries `aria-expanded` reflecting menu state. Below 768 px the button sits in the second stacked row, still right-aligned, with 4 px top padding and 8 px bottom padding; at 768 px and wider it aligns with the wordmark row.

There is no header background bar, no bottom border, and no shadow at any scroll position on this page. The header never shrinks.

## §3 Navigation menu (open by default)

Directly under the top row, still inside the fixed header, sits the collapsible navigation region. It is transparent — the canvas shows through it — and it starts open on page load. Closing it animates its height over 500 ms; reopening does the same. The region is pulled up by a negative top margin of 80 px at desktop sizes so the menu rows begin near the top of the viewport, level with the header row, in the right half of the screen.

Desktop presentation (768 px and wider): the menu occupies the right half of the viewport width, offset so its left edge is at the horizontal midpoint, with a small 4 px left padding. It contains exactly eight top-level rows, in this order: STUDIOS, ENGINEERS, MASTERING, COMPOSERS, PROJECTS, HISTORY, SCHOLARSHIP, CONTACT. Each row is a single link rendered as large uppercase grotesque lettering in a 30 px tall row, maximum width 322 px, 10 px margin below, black on transparent. There are no sub-menus, no dropdown panels, and no descriptive text on desktop; each row links straight to its placeholder route, for example `https://vela-sound.example/studios/`. On hover, a row's lettering swaps to its white version instantly (a sprite-position style swap, no fade) while staying fully opaque; the measured opacity transition on the row is 500 ms ease but the visible hover change is the instant black-to-white swap. Keyboard focus shows the same white swap plus a visible outline. Below the last row there is a large empty run of 300 px of bottom padding inside the menu region, so the open menu visually owns the right side of the first viewport without any panel behind it.

Mobile presentation (below 768 px): the desktop rows are hidden and a separate mobile menu is shown instead, inside the same collapsible region, full width, with 75 px top padding and 10 px side and bottom padding. The list is scrollable within itself: maximum height is the viewport height minus 55 px, vertical scrolling enabled, horizontal overflow hidden. Top-level items are 24 px, line-height 1.2, weight 400, black, each with 5 px bottom padding, in this order: Studios, Engineers, Mastering, Composers, Projects, History, Scholarship, Contact. Four of them expand in place:

- Studios expands to: Overview, Grand Hall, Studio One, Studio Two, Studio Three, Reverb Room.
- Engineers expands to: Overview, then seventeen fictional engineer names (invent plausible first-and-last names; none may match a real person).
- Mastering expands to: Overview, Remote Mastering, then seven fictional mastering engineer names.
- Composers expands to: Overview, then fourteen fictional composer names.

Sub-menus start hidden. Tapping a parent item slides its sub-menu open or closed (duration not recorded — use a plain slide with no claimed timing) and does not navigate; tapping a leaf item navigates to its placeholder route. Only the tapped parent is marked active. Sub-menu lists have 5 px top margin, 20 px bottom margin, no bullets, and their items have no extra padding. The mobile list ends with 50 px of bottom margin. Projects, History, Scholarship, and Contact have no sub-menu and navigate directly.

## §4 Full-screen generative canvas stage

Below the header, the stage is a relative, full-width block exactly 100vh tall with overflow hidden. It contains one drawing surface filling the whole stage (100% width, 100vh height) and the social icon row described in §5. There is no headline, no caption, no scroll indicator, and no button anywhere on the stage.

The drawing is a thin-line generative composition, drawn in code on a canvas element sized to the window multiplied by the device pixel ratio. Line width is 1 px scaled by pixel ratio, joins are round, and the canvas fades in from opacity 0 to 1 over 2000 ms on load. On each visit, one of ten preset compositions is chosen at random; each preset enables one to three drawing layers chosen from four layer types:

- A hypotrochoid/epitrochoid spirograph curve: a dense rosette of looping line, centred, scaled so its furthest point reaches between 50% and 97.5% of half the smaller viewport dimension, slowly breathing as simplex noise varies that scale and the curve's inner radius over time.
- A second spirograph variant with a different gear ratio, same treatment.
- Concentric noise-warped circles radiating from the centre.
- Straight lines radiating outward from near the centre.

Only the enabled layers of the chosen preset are drawn; typically a single spirograph layer dominates, sometimes paired with circles. Lines are stroked in the shuffled palette colours assigned in §1, at full opacity, over the flat palette background. The animation runs on a throttled frame loop of about 30 frames per second; the drawing's internal clock advances at a speed factor of 3, so the rosette morphs continuously and never repeats exactly. It is ambient: it never pauses on scroll, never reacts to scroll position, and has no play/pause control.

Pointer interaction: pressing and holding the pointer (mouse down or touch start) anywhere tweens an influence value from 0 to 1 over 1500 ms with a quadratic ease-in-out; while held, the spirograph curve interpolates from its hypotrochoid form toward its epitrochoid form, visibly re-weaving the rosette. Releasing tweens the value back to 0 over the same 1500 ms. Moving the pointer without pressing does nothing. There is no custom cursor and no visible pointer indicator.

Load behaviour: layers flagged for a load animation draw themselves in by revealing an increasing fraction of their path, progress tweening from 0 to 1 over 8000 ms with a quadratic ease-in-out, so the rosette appears to be traced into existence during the first seconds. Layers not flagged appear complete immediately. Combined with the 2000 ms canvas fade-in, the first impression is a colour field, then a line drawing tracing itself, then slow continuous morphing and colour cycling.

Resizing the window resizes the canvas bitmap to the new window size times pixel ratio and recentres the drawing; the stage height tracks the window height.

## §5 Social icon row

Anchored to the bottom-right of the stage: absolute, 20 px from the bottom, and pushed 10 px past the right edge so the row slightly overflows the stage's right side. It is a horizontal list of three circular icons, each 30 by 30 px, displayed inline-block with 20 px right margin between items. Each icon is a filled circle glyph in plain black — a camera-in-circle mark, a bird-in-circle mark, and a lowercase f-in-circle mark, drawn as simple inline SVG paths. On hover, the fill swaps instantly to plain white; there is no transition timing recorded for this swap, so implement it as an immediate change. The links open placeholder destinations such as `https://social.example/vela-sound` and carry accessible labels naming each network generically ("Photo network", "Microblog network", "Social network") or the network name as plain text label only. No follower counts, no captions, no other icons.

## §6 Footer

After the 100vh stage, the footer begins. It has 48 px top padding, sits at the bottom of the page's column flex layout, and its background is the same shifting body colour as the stage — no separate panel. Inside, a fluid container holds one row with 8 px side padding at 768 px and wider. The row contains four columns: full width stacked below 768 px, half width each from 768 px to 991 px, and quarter width each at 992 px and wider. Each column has 8 px side padding and contains a block with 8 px vertical padding and a 1 px solid top border in black at 10% opacity. All footer text is 14 px, line-height 16 px, weight 300, black, with no paragraph margins except where noted.

Column one: the wordmark "VELA" on its own line, an em-dash line, then the fictional studio name spelled out over four lines — "Vela", "Sound", "Recording", "Rooms" — an em-dash line, then a fictional address over four lines (building name, street, district, city with postcode, all invented), an em-dash line, the email `hello@vela-sound.example`, a fictional phone number, an em-dash line, and three text links labelled "Photo network", "Microblog network", and "Social network" (plain text labels pointing at `https://social.example/...` placeholders).

Column two: an uppercase unstyled list of the eight section links — STUDIOS, ENGINEERS, MASTERING, COMPOSERS, PROJECTS, HISTORY, SCHOLARSHIP, CONTACT — one per line, linking to the same placeholder routes as the menu.

Column three: an unstyled list of four policy links — Terms and Conditions, Privacy Policy, Terms of Use, Cookie Policy — linking to placeholder routes. These are plain footer links only; they must not trigger any banner or dialog.

Column four: two short paragraphs of fictional company registration text: the fictional legal company name and registered office address, then a line stating the fictional registration number, a fictional tax number, and a copyright line with the fictional company name. All numbers invented; none may resemble a real registration.

Footer links are black with no underline. A hover colour for footer links is not recorded on this page; keep them black on hover or use the white swap, but do not invent a coloured hover state.

## §7 Page composition summary

In live order, top to bottom: fixed header (wordmark left, menu button right, open navigation region beneath, right-half menu on desktop, expandable list on mobile); full-screen canvas stage with the generative drawing and the bottom-right social row; four-column footer. That is the entire page. There is no main content column, no article, no image, and no heading visible anywhere; the single heading is visually hidden for assistive technology.

## §8A Motion Table

Timings are listed with their evidence class, in hierarchy order: rendered capture first, then measured stylesheet values, then script literal values. A rendered capture at desktop (1440 by 900) and mobile (390 by 844) sizes confirmed two effects directly: the canvas fade-in (opacity sampled rising from 0 to 1 on desktop and 0 to just under 1 on mobile) and the repeated 750 ms linear body background-colour transition that fires as the canvas cycle rewrites the page background. Menu, hover, and press-and-hold effects were not triggered in that capture, so their rows keep their stylesheet or script-literal evidence class below. "Not recorded" means no timing was observed or measured; do not invent one.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Canvas element | Opacity 0 to 1 fade-in | 2000 ms | Ease per keyframe | Rendered capture, both viewports |
| 2 | Page load | Drawing layers flagged for load animation | Path reveal progress 0 to 1, line traces itself in | 8000 ms | Quadratic ease-in-out | Script literal |
| 3 | Continuous | Spirograph / circles / lines layers | Noise-driven morphing of scale and curve shape, about 30 fps frame loop, clock speed factor 3 | Continuous, no fixed duration | n/a | Script literal |
| 4 | 10000 ms after load, then repeating | Canvas background and line colours, page body background | Linear cross-fade to a newly shuffled palette assignment; cycle period 20000 ms (10000 ms fade + 10000 ms wait) | 10000 ms | Linear | Script literal |
| 5 | Pointer press and hold | Spirograph layer | Influence value 0 to 1, curve interpolates hypotrochoid to epitrochoid | 1500 ms | Quadratic ease-in-out | Script literal |
| 6 | Pointer release | Spirograph layer | Influence value 1 to 0, curve returns | 1500 ms | Quadratic ease-in-out | Script literal |
| 7 | Menu button click | Navigation region | Height collapse / expand | 500 ms | Ease | Stylesheet |
| 8 | Menu open/close state change | Wordmark white overlay, menu button white glyph overlay | Opacity 0 to 1 or 1 to 0 | 500 ms | Ease | Stylesheet |
| 9 | Hover on desktop menu row | Menu row lettering | Instant black-to-white lettering swap; row opacity transition declared but swap itself is immediate | 0 ms swap (500 ms opacity transition declared) | Ease for opacity | Stylesheet |
| 10 | Hover on social icon | Icon fill | Black fill to white fill | Not recorded — implement as instant | n/a | Not recorded |
| 11 | Tap on mobile parent item | Mobile sub-menu | Slide open / slide closed | Not recorded | Not recorded | Script behaviour, no literal |
| 12 | Canvas cycle rewriting page background | Body background | Background-colour transition, restarted repeatedly as the cycle updates the colour | 750 ms | Linear | Rendered capture, both viewports |
| 13 | Window resize | Canvas bitmap and stage height | Immediate resize and recentre | 0 ms | n/a | Script behaviour |

Excluded from this table: any consent or popup artefact. None is part of the design and none may be built.

## Responsive

Breakpoints that matter: 576 px, 768 px, 992 px, and 1200 px grid tiers exist in the underlying grid, but the visible layout changes at 768 px and 992 px.

- Below 768 px: header stacks — wordmark row (52 by 27 px mark, 20 px top padding, 8 px side padding), then menu button row right-aligned. The open menu shows the mobile expandable list (24 px links, 75 px top padding, internally scrollable to viewport height minus 55 px) instead of the desktop rows. The canvas stage remains 100vh; the drawing recentres and rescales to the smaller dimension. Social icons stay bottom-right at 30 px. Footer columns stack full width, each with its top rule, in the order contact block, section list, policy list, registration block.
- 768 px to 991 px: header splits into halves; wordmark grows to 62 by 30 px with 24 px side padding; desktop menu rows appear in the right half (30 px lettering rows, 322 px max width, 300 px bottom padding); mobile list hidden. Footer columns become two per row.
- 992 px and wider: footer becomes four columns in one row. Header and menu are unchanged from the 768 px layout; the menu still occupies the right half regardless of how wide the viewport gets, and the canvas drawing scales with the smaller viewport dimension, leaving generous flat colour around it on wide screens.
- The stage is always exactly one viewport tall at every size; the footer is always below the fold initially. No horizontal scrolling at any width; the social row's slight right overflow is clipped by the stage.

## What does not exist

- No visible headline, subheading, paragraph, or call to action above the footer.
- No hero photograph, video, or image of any kind; the only visual is the generated line drawing.
- No cards, grids of work, project thumbnails, engineer portraits, or client logos.
- No booking form, contact form, newsletter signup, search box, or login.
- No cookie banner, consent dialog, popup, modal, toast, or chat widget.
- No dropdown panels on desktop; no mega-menu; no breadcrumbs; no pagination.
- No scroll-triggered reveals, parallax, sticky elements beyond the fixed header, or back-to-top button.
- No custom cursor, loading spinner, preloader, or splash screen.
- No audio, autoplay media, or sound toggle.
- No rounded corners, drop shadows, gradients (other than the canvas colour interpolation), or decorative borders beyond the footer top rules.

## Build

Build a single static page (one HTML file with embedded CSS and JavaScript is ideal; a small framework component is acceptable if it renders the same result). Structure: fixed header containing the wordmark link, menu button, and collapsible navigation with both desktop rows and mobile list; a stage section containing the canvas and social row; a footer with four columns. Use CSS grid or flexbox for the header halves and footer columns at the 768 px and 992 px breakpoints; do not pull in a CSS framework.

Implement the canvas in plain JavaScript: pick a random preset of one to three layers from the four layer types, assign shuffled palette colours as specified, run a roughly 30 fps throttled requestAnimationFrame loop, draw with 1 px lines scaled by device pixel ratio, reveal load-flagged layers over 8000 ms, morph with simplex-style noise (a small inline noise implementation or a sum of sines approximation is acceptable), handle press-and-hold influence over 1500 ms, and run the 10000 ms wait / 10000 ms linear colour cross-fade cycle, writing the interpolated background colour to the body each frame during fades. Menu open state is the default; the button toggles the region height over 500 ms, flips `aria-expanded`, and cross-fades the white wordmark and glyph overlays over 500 ms. Mobile sub-menus slide in place. All links use `.example` placeholder routes. Add a visually hidden top-level heading, mark the canvas `aria-hidden`, and honour `prefers-reduced-motion` as described in the rules.

## Verify

- Load the page: menu is already open, wordmark and glyph show their white overlay state, canvas fades in over about two seconds, and a line drawing traces itself in over about eight seconds.
- Wait: after roughly ten seconds the background and line colours begin a slow ten-second linear cross-fade to a different palette assignment, and the footer background (after scrolling) matches the stage colour throughout.
- Press and hold on the canvas: the rosette re-weaves toward its alternate curve form over about one and a half seconds; release and it returns over the same time.
- Click the menu button: the navigation region collapses over half a second and the white overlays fade out; click again to reopen. Keyboard-only operation reaches the button and every menu row, with visible focus.
- Hover each desktop menu row: lettering swaps black to white instantly. Hover each social icon: fill swaps to white.
- Resize to a phone width (about 390 px): header stacks, mobile list replaces desktop rows, sub-menus expand in place, footer columns stack, no horizontal scroll.
- Resize to tablet and desktop widths: menu occupies the right half at 768 px and wider; footer shows two columns, then four at 992 px.
- Scroll down: the footer appears only after the full-viewport stage, with four ruled columns and fictional details throughout.
- Confirm absences: no headline, no images, no forms, no banner or popup of any kind, and no hex colours beyond the seven in §1 plus plain black and white.
