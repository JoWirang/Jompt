---
title: Kilnfield Table Atelier
sourceUrl: https://www.palmer-dinnerware.com/
siteType: E-commerce
author: tole
tags: ceramics, drag-explore, collection, filters, tableware
---

# Kilnfield Table Atelier

## Role

You are a senior front-end developer and interaction designer rebuilding a single-screen, drag-to-explore ceramics shop as one self-contained page. Work only from this specification. Every brand name, person, collection name, and sentence below is fictional and must be used as written; do not substitute real-world names, real product photography, or copied copy from anywhere else. Where media is required, render labelled placeholder boxes with the exact labels given, in the proportions described, so the layout, motion, and interaction can be judged without any external assets.

## Goal

Build a full-viewport, non-scrolling collection explorer for a fictional stoneware studio. The visitor lands on a quiet, pale, gallery-like screen: a slim fixed header, a large opening statement, and a field of plate and bowl placeholders they can drag around in two dimensions, zoom in and out of, filter by colour and by piece type, and open into a focused detail view with a buy action. The feeling is calm, tactile, and slightly playful: richly glazed objects on a warm off-white ground, small pill-shaped controls floating at the edges, and generous empty space so the objects themselves carry the colour. Nothing on the page scrolls vertically in the normal state; exploration happens by dragging the canvas, not by scrolling the document.

## Rules

- One page, one viewport tall. Lock body scrolling in the explorer state; the only scrollable region anywhere is the focused detail column described later.
- Use only the seven measured colours listed in §1. Every other colour need (glazes, shadows, states) must be derived from those seven or described as a tint of one of them; do not introduce new hues for chrome, text, or controls. Placeholder glazes may use the green, brown, and blue-grey from the palette at different strengths.
- Typography is a light-weight grotesque sans throughout. Do not load or name any proprietary typeface; use a system grotesque stack with weight 300 for body text and 500–600 only for small control labels.
- All imagery is placeholder boxes with centred labels such as `[placeholder: glazed dinner plate, top view]`. Never hotlink images, never use stock photography, never draw a logo as an image; the wordmark is live text.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no age gate. None of these exist in this build.
- Links that leave the explorer (collections, about, contact, buy) point to `https://kilnfield.example/collections`, `https://kilnfield.example/about`, `https://kilnfield.example/contact`, and `https://kilnfield.example/buy` respectively. The only email address anywhere is `studio@kilnfield.example`.
- Motion timings must follow §8A exactly where a duration is given. Where §8A says "not recorded", choose a tasteful value but do not present it as measured; keep it in the same family as the neighbouring timings.
- Dragging must work with mouse and touch, must not select text or drag images natively, and must release with inertia so the field glides and settles rather than stopping dead.
- Every control must be a real button with a visible focus outline, and the whole explorer must remain usable by keyboard: arrow keys pan the field, plus and minus zoom, Escape closes the focused view and any open filter.
- Respect `prefers-reduced-motion`: replace glides, staggers, and rotations with instant state changes while keeping every state reachable.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours and no more:

- Warm porcelain ground `#f5f6ee` — page background, light control fills, text on dark surfaces.
- Soft charcoal ink `#222` — body text, headings, dark control fills, menu background, cursor chip background.
- Stone grey `#a1a19c` — hairline borders, filter outlines, secondary labels, thumbnail frames.
- Loam green `#506157` — one alternate section ground and a principal glaze colour for placeholders.
- Fired umber brown `#382317` — deep glaze colour for placeholders and the darkest accent moments.
- Eccentric blue-grey `#bbc1c8` — cool glaze colour for placeholders and soft secondary surfaces.
- Pale sage-grey `#e0e1da` — reset pill fill, type-filter option fill, quiet panel surfaces.

The default theme is light: porcelain ground, charcoal text, stone-grey borders. Two alternate themes exist as design tokens and should be wired as CSS variables even if only the light theme ships visibly: an inverted theme (charcoal ground, porcelain text, porcelain menu) and a loam theme (loam-green ground, porcelain text, charcoal menu). Selection colour inverts with the theme: charcoal background with porcelain text in the light theme, porcelain background with charcoal text in the dark themes.

Type character: a light grotesque sans, weight 300, line-height 1.4 for body copy, with tight letter-spacing on large text. The display size is very large — a 10em heading style with letter-spacing −0.04em and line-height 0.9, stepping down to 6em and then 4.5em at narrower widths. Supporting sizes form a clear ladder: 1.125em for the introductory paragraph with letter-spacing −0.02em, 1em for card names and control labels, 0.75em for counts and micro-labels. Control labels are medium weight (500) and the filter and reset labels are semibold (600). Lowercase is used deliberately for navigation and control words ("menu", "collections", "about", "contact", "explore", "reset", "filter", "color"), while the main heading uses sentence case. Keep that casing exactly; it is part of the voice.

## §2 Page shell and page transition

The page is a fixed-height shell: a page wrapper, a main wrapper, and inside it the hero layer and the collection layer stacked in the same viewport. Overscroll is disabled so dragging never rubber-bands the document. A full-screen page-transition overlay sits above everything (the highest layer on the page) as a single column filled with the theme background. On load it fades out over 500ms with a power2-out ease and is then set to `display: none`. When an internal link is clicked, the overlay reappears and fades in over 500ms with a power2-in ease before navigation proceeds; links with a fragment, external links, and new-tab links skip the transition. If the page is restored from the back-forward cache, reload it so the explorer state is rebuilt cleanly. Images inside the explorer have native dragging disabled.

## §3 Header and expanding menu

The header is fixed to the top of the viewport, full width, above the canvas but below the transition overlay and the cursor chip. Left: the wordmark "Kilnfield" as live text, about 2.5em tall in its lockup, linking home. Right: the menu control, a charcoal rounded square (corner radius 0.25em, about 3em wide, full header height) containing three horizontal lines — top, centre, bottom — with the word "menu" beside or beneath it in medium weight. The link strip starts collapsed to zero width, holding three pill links — "collections", "about", "contact" — each with a small dot marker; the current page's link shows its dot filled. The links begin translated down 8em inside their clipped strip.

Opening the menu runs one coordinated timeline, all parts starting together: the icon square's corner radius grows to 3em over 800ms power2-out, turning it toward a circle; the centre line shrinks to zero width over 600ms with a back-out overshoot (back.out(1.7)); the top and bottom lines rotate to +45° and −45° over 700ms with the same back-out ease, forming a cross; the "menu" word slides down 200% out of its mask over 600ms back-out; the link strip expands from zero width to auto over 600ms power2-out; and the three links rise from 8em to rest over 600ms back-out with a total stagger amount of 300ms. Closing reverses the choreography with power2-in and back-out mixed: links drop back to 8em over 400ms power2-in with a 200ms stagger from the end, the strip collapses to zero width over 500ms power2-in, the "menu" word returns over 500ms back-out starting at 400ms, the lines un-rotate and regain their offsets over 600ms back-out starting at 200ms, and the icon's radius returns to 0.25em over 500ms power2-in. While the menu is closed, hovering the button collapses the centre line to zero width over 300ms power2-out and restores it on leave. While open, hovering relaxes the cross from ±45° to ±35° over 300ms and back. Hovering an individual menu link lifts it −0.3em over 300ms power2-out and settles it back on leave. Clicks during an open or close animation are ignored until the timeline completes. On small screens (478px and below) the strip instead becomes a wrapping row up to 90vw wide and 3.5em tall, ordered before the button, toggled by pointer-events rather than width; links rise over 400ms and drop over 300ms, and the icon itself slides 2.5em sideways over 600ms power2-out when opening and returns over 500ms power2-in-out when closing.

## §4 Hero statement layer

Beneath the header, the opening layer presents a small eyebrow word "collection", then the single H1: "Explore Kilnfield stoneware collections", set in the display style but visually restrained by the canvas that shares the screen, followed by one paragraph at 1.125em, maximum width about 448px: "Our collection is designed to engage all of the senses. Rich colours and beautifully textured finishes transform every meal into a dish worth celebrating." Two actions sit with the statement: a primary "explore collection" button with a small arrow icon, and the understanding that "buy product" appears in the focused view rather than here. A quiet instruction line reads "Drag to explore", and a secondary hint "Drag for more" appears near the field edge. Headings reveal word by word: each word starts translated down 100% inside its line mask and rises over 1500ms with a 30ms stagger and a quart-out ease when the heading's top reaches 85% of the viewport height. Larger supporting text blocks use the same word-rise at 1200ms with a 10ms stagger. Ordinary paragraphs rise 2em while fading in over 1000ms power2-out at the same 85% trigger. These reveals run once per element; do not replay them on every drag.

## §5 The draggable collection field

The heart of the page is a two-dimensional field of product placeholders, far larger than the viewport, that the visitor pans by dragging. Build it as an absolutely positioned layer starting at the top-left, width fit-content, laid out as a grid with generous gaps (about 5rem on desktop, 7vw-class spacing on smaller screens) and horizontal padding of 10vw. Each item is a square cell: on desktop about 20vw by 20vw, on small screens about 50vw by 50vw, centring a square placeholder image area that fills the cell. Seed the field with at least 60 items so panning feels endless in every direction; the reference field holds well over a hundred. Each placeholder is labelled with a fictional glaze-and-piece name, for example `[placeholder: Moss Green dinner plate]`, `[placeholder: Harbour Blue soup bowl]`, `[placeholder: Ember Brown side plate]`, `[placeholder: Wisteria Grey pasta bowl]`, `[placeholder: Sand Loam serving platter]`, `[placeholder: Lotus Cream espresso cup]`, cycling through a dozen invented glaze names — Moss Green, Harbour Blue, Ember Brown, Wisteria Grey, Sand Loam, Lotus Cream, Sea Glass, Kiln Pink, Barley Cream, Forest Loam, Slate Blue, Ochre Rust — paired with piece types: dinner plate, side plate, soup bowl, pasta bowl, serving platter, espresso cup, mug, and shallow bowl. Fill placeholders with tints of the loam green, umber brown, blue-grey, and sage-grey palette colours so the field reads as a spread of glazed ceramics on the porcelain ground. Items scale in from zero with an opacity transition of 500ms ease-in-out as the field initialises; the list layer itself transitions over 300ms ease-out when its transform changes programmatically. Dragging uses inertia: on release the field continues with decaying velocity, and the drag easing is smooth rather than linear. Exact inertia constants are not recorded; tune for a heavy, ceramic feel — a firm flick should travel roughly one viewport width before settling. Clamp panning so the field's edges cannot be dragged past the viewport centre; the exact clamp values are not recorded.

## §6 Collection cards and hover state

Grouped collections also appear as cards within the field. Each card shows a placeholder image, then an info row: the collection name at 1em (growing to 1.5em in the wide layout), a product count at 0.75em (likewise 1.5em wide) in the form "24 Products", and an indicator row. At rest the card's "explore" button is translated up −150% and the indicator is translated down 150%, both transparent; on card hover they slide to rest and fade in over 500ms ease. The explore button carries a small arrow icon that rotates −45° on hover over 300ms ease, the same arrow behaviour as the primary button. Card grids run two columns in the narrow layout and three columns in the wide layout. Hovering any item that carries a cursor label also drives the custom cursor chip described in §9.

## §7 Filter bar, zoom controls, and reset

Floating above the bottom edge, centred, is the control cluster: a filter call-to-action, the filter categories, and a reset pill, arranged in a flex row with 5px gaps and a high stacking order. The filter button is a porcelain pill, semibold label "filter" with a small three-line icon whose dots slide sideways on hover over 500ms ease (outer dots from 25% to 50% left, centre dot from 50% to 25%). Opening filters reveals category pills — "color +" and a type category — each a porcelain pill with a 1px stone-grey border, 4px radius, medium-weight label, about 3em tall. A closed category lifts −10px on hover; opening animates transform over 500ms with cubic-bezier(0.075, 0.82, 0.165, 1) and width over 600ms ease. The colour category expands to a row of circular swatches about 1.4em across, each ringed with a 1px stone-grey outline where needed, with a white centre dot at 40% size that fades in on hover and stays visible when selected. The type category expands to pill options on the pale sage-grey fill, 10px by 15px padding, fully rounded, transitioning all properties over 250ms ease; a selected or hovered option inverts to charcoal fill with porcelain text. A price range slider with two thumbs belongs to the same panel; its thumbs and option rows fade visibility over 250ms ease when the panel toggles, and the panel containers switch visibility with a 600ms delay so the closing animation can finish before they vanish. Active filters appear as removable chips: porcelain fill, stone-grey border, 4px radius, 8px by 11px padding, with a 12px cross remove icon whose strokes rotate from ±45° to ±55° on hover over 250ms ease-in-out. The reset pill reads "reset filter" with a small circular-arrow icon; it is semibold, sage-grey filled, fully rounded, about 6.5em wide and 3em tall on desktop, and on hover its icon rotates a full −360° over 1000ms ease. Zoom controls sit at the bottom-right as an instruction cluster ("Drag to explore" text plus minus and plus square buttons, each 3em, porcelain fill): the plus and minus glyphs are drawn with 1.5px bars; hovering inverts the button to charcoal with porcelain glyphs over 250ms ease-in-out. A zoom button at its limit becomes half-opacity and ignores pointer events, fading over 250ms ease. On mobile the filter cluster becomes a full-width column pinned 3dvh from the bottom with side padding, and a view-toggle button appears in the header area; the zoom instruction cluster is hidden on small screens and shown from the tablet breakpoint up, positioned 2em from the bottom and 3em from the right, translated down 50% of its height.

## §8 Focused detail view

Clicking a product or a collection's explore button opens the focused view: a large placeholder occupying the left 60% of the viewport, full height, with a vertically scrollable carousel column of further placeholder views of the same piece (each about 40vw wide on desktop), a title block near the top-left in the display style, an info column, and an action row pinned near the bottom of the 60% region holding "buy product" and "explore collection" buttons with the rotating-arrow hover. A thumbnail rail of 7em square thumbs with stone-grey borders and 4px radius lets the visitor jump between views; the active thumb gets a charcoal border, fading over the standard 250–500ms family — the exact thumbnail transition duration is not recorded. A close button, a 3.5em square with a cross drawn from two 1.5px strokes at ±45°, sits at the top of the focus region (on desktop, vertically centred at the region's right edge); hovering rotates its strokes to ±55° over 250ms ease-in-out. Opening and closing the focused view animate the field items and the detail column with the same back-out and power2 family used elsewhere; precise focus open and close durations are not recorded, so keep them between 500ms and 1000ms and never let the detail column pop in without a fade or slide. While focused, the custom cursor chip hides; closing the focus restores it. Escape and the close button both return to the field exactly where the visitor left it — panning position and active filters are preserved.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations are milliseconds. Anything not observed is marked "not recorded" rather than estimated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Page-transition overlay column | Opacity 1 → 0, then display none | 500ms | power2.out | Script literal |
| Internal link click | Page-transition overlay column | Opacity 0 → 1 before navigation | 500ms | power2.in | Script literal |
| Heading enters (top at 85% viewport) | Heading words | Rise from y 100% inside line mask | 1500ms, stagger 30ms | quart.out | Script literal |
| Large text enters (top at 85%) | Text words | Rise from y 100% | 1200ms, stagger 10ms | quart.out | Script literal |
| Paragraph enters (top at 85%) | Paragraph | Rise 2em + fade in | 1000ms | power2.out | Script literal |
| Menu open | Menu icon square | Corner radius 0.25em → 3em | 800ms | power2.out | Script literal |
| Menu open | Centre line | Width 1.25em → 0 | 600ms | back.out(1.7) | Script literal |
| Menu open | Top / bottom lines | Rotate to +45° / −45° | 700ms | back.out(1.7) | Script literal |
| Menu open | "menu" word | Slide down 200% out of mask | 600ms | back.out(1.7) | Script literal |
| Menu open | Link strip | Width 0 → auto | 600ms | power2.out | Script literal |
| Menu open | Menu links | Rise 8em → 0, stagger amount 300ms | 600ms desktop / 400ms mobile | back.out(1.7) | Script literal |
| Menu close | Menu links | Drop to 8em, stagger amount 200ms from end | 400ms desktop / 300ms mobile | power2.in | Script literal |
| Menu close | Link strip | Width → 0 | 500ms | power2.in | Script literal |
| Menu close | "menu" word | Return to rest, starts at 400ms | 500ms | back.out(1.7) | Script literal |
| Menu close | Lines | Un-rotate, offsets restored, starts at 200ms | 600ms | back.out(1.7) | Script literal |
| Menu button hover (closed) | Centre line | Width → 0 and back | 300ms | power2.out | Script literal |
| Menu button hover (open) | Cross lines | ±45° → ±35° and back | 300ms | power2.out | Script literal |
| Menu link hover | Link | Lift −0.3em and settle | 300ms | power2.out | Script literal |
| Field initialises | Product placeholders | Scale from 0, opacity in | 500ms | ease-in-out | Measured CSS |
| Programmatic field move | Product list layer | Transform settle | 300ms | ease-out | Measured CSS |
| Drag release | Whole field | Inertia glide to rest | not recorded | not recorded | Live impression |
| Card hover | Explore button / indicator | Slide from ∓150% to rest + fade | 500ms | ease | Measured CSS |
| Button hover | Arrow icon | Rotate 0° → −45° | 300ms | ease | Measured CSS |
| Filter category open/close | Category pill | Transform + width expand | 500ms transform / 600ms width | cubic-bezier(0.075, 0.82, 0.165, 1) / ease | Measured CSS |
| Filter panel toggle | Option rows, slider thumbs | Visibility fade | 250ms | ease | Rendered capture |
| Filter panel toggle | Panel containers | Visibility switch after delay | 0ms with 600ms delay | linear | Rendered capture |
| Type option hover/select | Option pill | Fill and text colour invert | 250ms | ease | Measured CSS |
| Colour swatch hover/select | Centre dot | Opacity 0 → 1 | 250ms | ease | Measured CSS |
| Filter icon hover | Icon dots | Slide sideways 25% ↔ 50% | 500ms | ease | Measured CSS |
| Reset hover | Reset icon | Rotate −360° | 1000ms | ease | Measured CSS |
| Zoom button state change | Zoom-in button | Opacity to half at limit | 250ms | ease | Rendered capture |
| Zoom / close glyph hover | Glyph strokes | Colour invert; cross ±45° → ±55° | 250ms | ease-in-out | Measured CSS |
| Cursor chip show/hide | Cursor chip | Opacity toggle | 200ms | ease (default) | Measured CSS |
| Cursor follow | Cursor chip | Position chase, percent offsets settle | 900ms | power3 | Script literal |
| Focus open / close | Detail column and field | Slide and fade between states | not recorded | not recorded | Live impression |
| Thumbnail select | Active thumb border | Border colour change | not recorded | not recorded | Live impression |
| Image mask reveal | Masked images | Mask wipe on scroll trigger | 1000ms | power3.out | Script literal |

A generic spinner keyframe (one full rotation, 800ms, linear, infinite) exists in the stylesheet for loading states; it is not part of the visible explorer choreography and must not be added as a decorative loader. Several utility transitions of 250ms, 300ms, 400ms, 500ms, and 1000ms ease exist across small controls; where a row above gives a specific value, that value wins.

## §9 Custom cursor chip

On viewports 992px and wider, a small dark chip follows the pointer: charcoal background, porcelain text, 0.25em radius, 0.25em by 0.5em padding, 1em text, pointer-events none, fixed at the top-left origin and moved by transform. It starts transparent, fades over 200ms, and only becomes active about three seconds after load. Its label is the glaze name of the item currently hovered (for example "Moss Green"); moving between items swaps the label text without re-fading. The chip is offset right and below the pointer (about 6% and 140% of its own size); near the right edge it flips to the pointer's left (−100% horizontal offset), and near the bottom of the viewport it flips above (−120% vertical offset), with those offset changes settling over 900ms power3 while the position itself chases the pointer with a power3 quick-follow. Leaving all labelled items fades it out. Below 992px the chip is removed entirely and the native cursor is used everywhere.

## Responsive

Breakpoints measured in the stylesheet: 1024px, 992px, 991px, 767px, 640px, 479px, and 478px, plus a short-viewport rule at max-height 568px and landscape rules from 768px and 1024px. Behaviour by range:

- Wide desktop (above 1024px): field cells about 20vw square, card grid three columns, card names and counts at 1.5em, display heading up to 10em, zoom instruction cluster visible bottom-right, cursor chip active, menu strip expands by width.
- Tablet (768px–1024px): display heading steps to 6em, card grid two columns below the wide threshold, zoom cluster still visible, cursor chip active only at 992px and above.
- Mobile (767px and below): display heading 4.5em, field cells about 50vw square so roughly two pieces fill the width, filter cluster becomes a bottom-pinned column, a view-toggle button joins the header, zoom instruction cluster hidden.
- Small mobile (479px / 478px and below): menu strip wraps to a 90vw row toggled by pointer-events, menu icon slides sideways as it opens, link rise and drop shorten to 400ms and 300ms, filter controls sit 54px-class distances from the bottom edge with the panel capped at 75% width.

Honest limits: the explorer is a fixed-height application, so "responsive" here means the field, controls, and type re-scale and re-anchor — there is no long scrolling page to reflow, and intermediate widths between the named breakpoints were not individually verified. The focused view's 60% column is a desktop proportion; on narrow screens it should take the full width with the thumbnail rail below the main placeholder, but that exact narrow arrangement is inferred, not recorded. Touch dragging, pinch behaviour, and the mobile view toggle's alternate layout are present as controls but their detailed gesture timings are not recorded.

## What does not exist

- No cookie or consent banner, dialog, or settings control of any kind.
- No scrolling homepage sections: no features grid, no testimonials, no pricing table, no journal or blog strip, no newsletter signup, no footer sitemap. The page is the explorer, the header, and the focused view only.
- No cart drawer, checkout, account login, search overlay, or wishlist in this build; "buy product" is a single outbound-style button in the focused view.
- No hero video, no autoplay media, no sound, no marquee of logos, no statistics counters.
- No real photography, no real brand marks, no real collection names; every visual is a labelled placeholder and every name is fictional.
- No loading spinner shown to the visitor, no skeleton screens, no progress bar.
- No second page is specified here: collections, about, and contact are link destinations only, and their contents are out of scope.

## Build

Build one static page with semantic landmarks: header for the fixed bar, main for the explorer, section elements for the hero layer and the collection field, and a dialog-like region for the focused view with proper focus trapping while open. Drive the field with pointer events and a requestAnimationFrame inertia loop; drive menu, reveals, cursor, and focus transitions with a small tween helper or CSS transitions matching §8A — a heavy animation library is permitted but not required, and no build step, framework, or external font may be required to view the result. Keep all colours as CSS variables from §1, all placeholder labels in the markup, and all fictional copy exactly as written. The page must work from a single file with no network requests: no webfonts, no image URLs, no analytics, no third-party scripts. Contact, if shown at all, is `studio@kilnfield.example`; outbound links use the `kilnfield.example` addresses given in the Rules.

## Verify

- Open at 1440×900: porcelain ground, fixed header with wordmark left and menu control right, hero statement readable, field of labelled placeholders filling the screen, filter cluster bottom-centre, zoom cluster bottom-right, no vertical scrollbar, no banner of any kind.
- Drag the field in all four directions with mouse and touch: it follows the pointer, glides with inertia on release, never selects text, and cannot be lost off-screen.
- Zoom in and out to both limits: the field scales around the viewport centre, the exhausted zoom button fades to half opacity and stops responding, and the other direction re-enables it.
- Open the menu: icon rounds toward a circle, lines form a cross, "menu" word exits downward, links rise with stagger; close it and confirm the reverse, including hover behaviours in both states.
- Open the filter panel, choose a colour swatch and a type option, confirm the field narrows to matching placeholders, the active chips appear, removing a chip restores items, and reset clears everything while its icon spins a full turn on hover.
- Open a product into the focused view: detail column, title, thumbnail rail, buy and explore actions, close cross; switch thumbnails, close with the button and with Escape, and confirm field position and filters are unchanged.
- Hover labelled items on a wide viewport: the cursor chip follows with the correct glaze name, flips near the right and bottom edges, hides in the focused view, and never appears below 992px width.
- Resize through 1024px, 992px, 767px, and 478px: heading steps down, cells grow to about half the viewport width on mobile, filter cluster re-anchors to the bottom, menu behaviour switches to the wrapping strip, and nothing overlaps the header.
- Keyboard only: tab through header, menu, filters, zoom, and a product; arrow keys pan, plus and minus zoom, Escape closes overlays, focus outlines are always visible.
- With reduced motion enabled, every state above is still reachable with instant transitions and no inertia, stagger, or rotation.
- Search the finished file: only the seven palette hex values appear, no external URLs except the four `kilnfield.example` links and the one `studio@kilnfield.example` address, and every image area is a labelled placeholder box.
