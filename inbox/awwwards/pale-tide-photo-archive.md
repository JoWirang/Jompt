---
title: Pale Tide Archive
sourceUrl: https://www.faint-film.com/
siteType: Portfolio
author: tole
tags: photography, archive, grid, slider, minimal
---

# Pale Tide Archive

## Role

You are a front-end developer and interaction designer building a quiet, single-page photography archive for a fictional independent photographer. The page should feel like opening a carefully kept contact sheet: almost entirely white and grey, very little text, small numbered thumbnails on the left, and one large calm preview field occupying the right half of the desktop viewport. Restraint is the whole point. Nothing shouts, nothing sells, and every movement is slow, soft, and deliberate.

## Goal

Build one self-contained page that presents eighteen fictional photographs in two switchable modes. In Grid mode the visitor scrolls a narrow multi-column field of small grayscale thumbnails while a sticky preview panel on the right shows the currently hovered or selected frame at a larger size. In Slider mode the same eighteen frames become one long horizontal row driven by vertical scrolling, with a small scroll hint. A fixed header, a full-screen menu overlay, and a floating pill-shaped view switcher complete the interface. All names, people, places, captions, and copy below are invented for this build; use them exactly as the fictional content of the page.

## Rules

- Use only the fictional brand, person, captions, and copy given in this specification. Do not add real brands, real people, real camera models, real place names, prices, or external links.
- Every photograph is a labelled placeholder box (for example "Placeholder photograph 07 — harbour steps at dawn, grayscale"). Do not hotlink images and do not generate photographic imagery; the boxes carry the layout, aspect ratios, hover states, and motion.
- Keep the palette to the measured values in §1. Do not introduce accent colours, gradients, shadows, or coloured imagery; thumbnails render grayscale at all times.
- Type is a neutral grotesque sans in the character described in §1. Do not load a proprietary typeface; a clean system sans stack is correct.
- Motion timings in §8A are measured values. Implement them as written; do not substitute faster generic fades. Anything marked "not recorded" must stay unanimated or use the nearest measured sibling value without inventing a new duration in comments or copy.
- The view switcher, menu button, thumbnails, and preview must work with keyboard focus as well as pointer input, with visible focus states that respect the monochrome palette.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no blocking loading screen, and no autoplay media.
- Contact details, if shown, use the .example domain only, for example hello@pale-tide.example.

# Replica Specification

## §1 Palette and type

Measured palette, and the only colours allowed anywhere in the build:

- Page background and menu surface: #ffffff
- Primary ink for text, hairlines, and the menu button lines: #222222
- Soft off-white for text on dark surfaces and the active pill background: #eeeeee
- Preview panel field on the right half of the desktop layout: #f2f2f2
- Muted grey for small section labels inside the menu: #696969
- Mid grey for the one-pixel border of the floating dark pill: #555
- Translucent black for the floating pill background, always paired with a 20px backdrop blur: #000000b3

Thumbnail hover overlays use pure black at 70 percent opacity with a centred plus sign in the off-white above; derive that from the ink values rather than adding a new swatch. Selection colour, if styled, is the dark ink background with light grey text.

Type character: a neutral, slightly warm grotesque sans with even stroke weight, modest apertures, and no decorative terminals — the kind of face used for gallery wall labels. Body text sits at a 0.02em letter-spacing. Weights are only regular and semibold (600). Sizes are small and fixed rather than fluid display sizes: the site name and menu links are 16px to 18px, the header note and pill labels are 12px, thumbnail numbers are 10px, menu section labels are 13px, the large year readout in the preview panel is 32px, and the footer copyright is 10px. Line-height is tight, around 1.15 to 1.4. There are no oversized headlines anywhere; the largest text on the page is the 32px year readout. Numerals in thumbnail labels and years should align neatly, so tabular figures are welcome if the chosen stack provides them.

Layout constants measured from the reference: page padding is 20px on each side; the header is fixed 28px from the top; the menu button is fixed at top 24px, right 20px, sized 30px by 20px with two 1px lines; the floating view pill is fixed 40px from the bottom, centred horizontally; the desktop thumbnail field is 47 percent of the viewport width with 70px column and row gaps at full width, tightening to 40px gaps below 1300px; the preview panel is 50 percent wide and exactly one viewport tall, sticky at the top. The whole page is capped at a 2700px maximum width and centred. Scrollbars are hidden while scrolling itself remains fully functional, and overscroll bounce is disabled.

## §2 Fixed header

The header is fixed across the top of the viewport, above the thumbnail field and below the menu overlay, with no background fill — text sits directly on the page white and on the preview grey. Inside, a 24-column grid with 20px gaps and 20px side padding holds two elements. At the left, spanning the first two columns, the site name "Pale Tide" appears at 16px semibold as a link back to the top of the page. Next to it, starting at the third column and spanning six columns, a 12px note reads: "Maren Ilves — photographs of slow coasts and quiet rooms. Shot on a small mirrorless body, printed rarely." Below 1000px viewport width the note shifts one column right; below 768px it disappears entirely, leaving only the name. The name link fades to 50 percent opacity on hover over 400ms with an ease curve; this exact transition was rendered and measured in a browser capture, so keep it. The right side of the header is empty except for the separate fixed menu button described in §3, which must never collide with the header text.

## §3 Menu button and full-screen menu

The menu button is a 30px by 20px fixed control at the top right, drawn as two horizontal 1px lines in the primary ink, positioned 8px and 12px from the top of the button box. It carries an accessible label that toggles between "Open menu" and "Close menu", and it stays visible above the open menu so it can close it. When toggled, the two lines first clip away horizontally, then reappear rotated into a shallow X: the top line moves to 10px and rotates 40 degrees, the second to 10px and minus 40 degrees, and the sequence reverses on close with the lines returning to 8px and 12px at zero rotation. Each clip phase runs 750ms with a strong ease-out and a 100ms stagger between the lines, the second line leading. A guard prevents re-triggering while the morph is running.

The menu itself is a fixed full-viewport layer. On desktop it is split into two halves. The right half is a white panel that reveals with a clip-path wipe from the bottom edge upward over 1400ms with an ease-in-out curve; the left half is a full-height placeholder photograph ("Placeholder photograph — menu image, wet sand and a single gull, grayscale") that reveals with a clip-path wipe from the top edge downward over the same 1400ms. On close, the white panel wipes away toward the top and the image wipes away toward the right, again 1400ms each, while the whole layer fades over 600ms. On mobile the menu becomes a single white column with 100px of top padding, the placeholder image occupies the upper portion at about 53 percent of viewport height (65 percent on tall narrow screens), and the link block sits below it; the layer simply fades over 600ms with no clip wipes.

Inside the white panel, content is bottom-aligned with 60px of bottom padding, arranged in three stacked groups with 20px gaps. Each group has a 13px muted-grey label above 18px links. The groups are: "Navigation" with links Home, Bio, and Contact, where Home is marked current at 50 percent opacity and is not clickable; "Elsewhere" with a single text line reading "Print shop — opening soon" and a link labelled "Field notes"; and "Thought" with one sentence: "A photograph does not keep the day. It only keeps the light that was left." Menu links fade to 50 percent opacity on hover over 400ms ease — also a rendered, measured transition. Clicking any menu link closes the menu with the closing sequence above. The menu layer ignores pointer events while closed and must trap focus sensibly while open, returning focus to the menu button on close.

## §4 Grid mode — thumbnail field

Grid mode is the default view. The left 47 percent of the page holds a grid of eighteen items with 70px gaps and 100px of vertical padding, four columns wide at desktop widths. The column count steps down responsively: three columns at or below 1200px, two columns at or below 900px, and on mobile the field becomes full width with three columns, 10px column gaps, 40px row gaps, 20px side padding, and 80px top / 100px bottom padding. At very wide viewports of 2000px and above, the grid grows to five columns with 40px gaps.

Each item is a horizontal pair: a 10px index number (1 through 18, no leading zeros) sitting to the left of its thumbnail with a 10px gap. The thumbnail box keeps a fixed aspect through top padding of 70 percent on desktop and 80 percent on mobile, with a minimum height of 100px on desktop, and the placeholder inside fills the box completely, centre-cropped, always grayscale. The eighteen fictional frames, in order, are: 1 harbour steps at dawn; 2 a kitchen window in rain; 3 ferry rail and low cloud; 4 an empty bus stop, winter; 5 salt pans, late light; 6 a stairwell with one plant; 7 tide pools near the pier; 8 a desk by a north window; 9 gulls over the fish market roof; 10 a corridor of rented rooms; 11 the last train platform; 12 wet concrete and bicycles; 13 a lighthouse path, fog; 14 morning market shutters; 15 a bedroom wall with one print; 16 river ice at the bridge; 17 a greenhouse in November; 18 the walk home, blue hour. Each placeholder box is labelled with its number and caption so the layout reads clearly without real imagery. The years attached to the set are 2024 for frames 1 to 9 and 2025 for frames 10 to 18.

On hover over a thumbnail (hover-capable devices only), a black overlay fades in to 70 percent opacity and a centred plus sign at 22px fades in above it, both over 400ms ease. The thumbnail itself does not scale, lift, or gain a shadow. Items are links or buttons that select the frame in the preview panel; on touch devices a tap selects without needing hover. Entrance motion for the field is described in §8A: items fade in slowly with a stagger while their placeholder surfaces settle from a slight overscale.

## §5 Preview panel

The right half of the desktop layout is a sticky panel, 50 percent wide and one viewport tall, filled with the light grey field colour, hidden entirely below 768px. Centred in it is the preview frame: full panel width, 320px tall at full size, stepping down to 280px below 1250px, 240px below 1170px, 210px below 930px, and 190px below 780px. The selected placeholder sits centred inside, height-filled, initially invisible until the first frame is chosen on load. Near the bottom of the panel, 14 percent of viewport height from the bottom edge, a centred row shows the year readout: the year of the current frame at 32px, a 171px wide, 3px tall ink rule, and the second year of the archive, so the row reads "2024 ——— 2025" with the active year emphasised by the rule position. Keep this readout quiet; it is a label, not a headline.

Hovering or selecting a thumbnail cross-fades the preview to that frame with a slow dissolve and a gentle settle from 1.3 scale to 1, and a soft distortion amount eases from a strong value down to zero over the same period, giving the impression of an image resolving through water. If a real distortion shader is out of scope, approximate with a brief blur-and-scale settle using the same durations in §8A; the timing matters more than the effect. Moving the pointer away leaves the last frame in place; the panel never blanks. On load, the first frame resolves into the panel automatically with the same settle, slightly delayed relative to the thumbnail entrance. A fixed full-viewport layer behind everything can hold a very pale full-bleed version of the current frame at zero opacity by default; it must never compete with the panel or intercept clicks.

## §6 Slider mode

Choosing Slider in the view pill transforms the page. The thumbnail field becomes a single horizontal row of large frames, each 60 percent of viewport height wide, inside a sticky full-height container, and the page gains a long scroll track of 10000px so vertical scrolling drives the row sideways. The row translates left by the combined width of all frames plus a 40 percent frame-width allowance, scrubbed directly to scroll position with no easing lag beyond the smooth-scroll behaviour in §7. The preview panel wipes away to the right with a clip-path over 1400ms ease-out, its inner frame wiping with it, and the distortion canvas fades out over 400ms. A scroll hint appears at the lower left, 40px from the left edge and 47px from the bottom, reading "↓ Scroll" at 14px semibold (12px and centred above the pill on mobile), fading in over 600ms. In Slider mode, hovering a frame fades its caption label in over 400ms and out again over 400ms on leave; there is no dark overlay or plus sign in this mode.

The mode change itself is an animated rearrangement, not a cut. Items travel from their grid positions to their row positions over 1400ms with an ease-in-out curve and a 30ms stagger from the first item, after a 300ms delay while the page first returns to the top. The view pill and page ignore pointer input during the rearrangement, then re-enable. Returning to Grid mode reverses everything: the scroll hint fades out over 400ms, items travel back over 1400ms ease-in-out with the same 30ms stagger, the preview panel wipes back in from the right after a 1450ms delay over 1400ms ease-out, the distortion layer fades back over 1600ms ease-out, and the header note slides back to its resting position over 1200ms ease-in-out (it had shifted 80px right when entering Slider mode, also over 1200ms). The horizontal scrub is torn down cleanly so grid scrolling is vertical again with no leftover transforms.

## §7 Scrolling behaviour

Scrolling is smoothed with a gentle inertial layer: a 1100ms smoothing duration and a wheel multiplier of 0.6, so the page glides rather than jumping, in both modes. Keyboard scrolling, find-in-page, and anchor jumps must still work. The smoothing must not hijack touch scrolling on mobile. When switching modes the scroll position resets to the top almost instantly (a 1ms programmatic jump) before the rearrangement begins, so items animate from a known origin. Reduced-motion preferences disable the smoothing and the entrance settles, leaving instant, fully visible content.

## §8 Footer and small print

There is no conventional footer block. A single 10px copyright line, "© 2025 Pale Tide", sits at the lower right of the page flow, pushed to the right edge with automatic left margin. It never overlaps the floating pill: on short viewports it rests below the thumbnail field rather than floating. No social icons, no newsletter form, no sitemap columns. The only contact affordance on the page is the Contact link in the menu, which may point to hello@pale-tide.example.

## §8A Motion Table

Evidence priority used here: rendered browser capture first, then measured stylesheet values, then script timing literals. Durations are milliseconds. "Not recorded" means the behaviour exists but no trustworthy duration was observed, so do not invent one.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Site name link, menu links | Opacity to 0.5 | 400ms | ease | Rendered capture, both viewports |
| Hover | Thumbnail overlay and plus sign | Overlay to 0.7 opacity, plus to full | 400ms | ease | Measured stylesheet |
| Hover | View pill button | Opacity to 0.5 | 400ms | ease | Measured stylesheet |
| State change | View pill label colour | Colour swap, delayed | 400ms after 400ms delay | ease | Measured stylesheet |
| Page load | Grid items | Fade from 0 to full, 40ms stagger | 3200ms | strong ease-out | Script literal |
| Page load | Thumbnail surfaces | Scale 1.4 to 1, 30ms stagger | 2400ms | strong ease-out | Script literal |
| Page load | First preview frame | Scale 1.3 to 1 settle | 1800ms | strong ease-out | Script literal |
| Page load | First preview frame | Dissolve in | 2000ms | default | Script literal |
| Page load | Preview distortion amount | Strong to zero | 1000ms | default | Script literal |
| Hover thumbnail | Preview frame | Scale 1.3 to 1 settle | 1000ms | default | Script literal |
| Hover thumbnail | Preview frame | Dissolve in | 2000ms | default | Script literal |
| Hover thumbnail | Previous preview | Dissolve out | 400ms | default | Script literal |
| Click menu button | Button lines | Clip away, then return rotated, 100ms stagger | 750ms per phase | strong ease-out | Script literal |
| Open menu (desktop) | White panel and image half | Opposing clip-path wipes | 1400ms | ease-in-out | Script literal |
| Open/close menu | Menu layer | Fade | 600ms | default | Script literal |
| Click Slider | Items grid to row | Position rearrangement, 30ms stagger, 300ms delay | 1400ms | ease-in-out | Script literal |
| Click Slider | Preview panel and frame | Clip wipe to the right | 1400ms | strong ease-out | Script literal |
| Click Slider | Scroll hint | Fade in | 600ms | default | Script literal |
| Click Slider | Header note | Shift 80px right | 1200ms | ease-in-out | Script literal |
| Click Grid | Items row to grid | Position rearrangement, 30ms stagger | 1400ms | ease-in-out | Script literal |
| Click Grid | Preview panel and frame | Clip wipe back, 1450ms delay | 1400ms | strong ease-out | Script literal |
| Click Grid | Scroll hint | Fade out | 400ms | default | Script literal |
| Scroll in Slider mode | Frame row | Horizontal translation scrubbed to scroll over a 10000px track | scrubbed, no fixed duration | linear to scroll | Script literal |
| Wheel scroll | Whole page | Inertial smoothing, wheel multiplier 0.6 | 1100ms smoothing | default | Script literal |
| Hover frame in Slider mode | Caption label | Fade in, then out on leave | 400ms | default | Script literal |
| Focus-visible states | Links, buttons, thumbnails | Outline appearance | not recorded | not recorded | — |
| Menu link click | Page transition to Bio or Contact | Out of scope for this single page | not recorded | not recorded | — |

Capture honesty note for the builder: in a rendered capture session the only animations the browser reported as running were the 400ms opacity transitions on header and menu links — three started on desktop and one on mobile, with nine additional desktop transitions cancelled before starting. The longer script-driven motions above come from measured timing literals in the page script and the stylesheet, not from the capture, because script-driven tweens do not surface as browser-reported animations. Implement the table as written regardless; the capture confirms the 400ms ease family, and the literals supply the rest.

## Responsive

Above 2000px the grid uses five columns with 40px gaps and the page caps at 2700px, centred. Between 1600px and 2000px four columns with 70px gaps. At or below 1300px gaps tighten to 40px. At or below 1200px three columns. At or below 1000px the header note shifts one grid column right. At or below 900px two columns. The preview frame height steps down at 1250px, 1170px, 930px, and 780px as listed in §5. At or below 767px the layout changes character: the preview panel is removed, the header note is hidden, the thumbnail field becomes full width with three columns, 10px column gaps, 40px row gaps, and 80px/100px vertical padding, thumbnails use an 80 percent aspect padding, the menu becomes a single white column with the placeholder image on top, the scroll hint centres above the pill at 12px, and the view pill remains fixed 40px from the bottom, centred. Slider mode on mobile keeps the horizontal row behaviour with frames sized to the smaller viewport; if the scrub proves unreliable on touch, fall back to native horizontal scrolling of the row while keeping the same frame sizes and caption fades. Nothing on the page may cause horizontal overflow in Grid mode at any width, and text must never overlap the fixed header, menu button, or pill.

## What does not exist

No hero headline, no call-to-action button, no pricing, no shop grid, no testimonials, no blog list, no search box, no filters or sorting controls, no lightbox, no comments, no share buttons, no social icon row, no newsletter signup, no cookie or consent banner, no popup of any kind, no blocking loading screen, no background video, no audio, no colour imagery, no drop shadows, no rounded cards (the only rounded shapes are the view pill and its buttons), no footer columns, and no second page — Bio and Contact exist only as menu labels pointing at the .example contact address. If a component is not described in this specification, it does not belong on the page.

## Build

Build a single self-contained page with semantic landmarks: a header for §2, a nav for the menu in §3, a main region containing the thumbnail field, preview panel, and scroll hint, and a footer for the copyright line. Use buttons for the menu toggle and view switcher with pressed/expanded states exposed to assistive technology, and links or buttons for thumbnails with labels that include the frame number and caption. Keep all eighteen frames in one data list so Grid and Slider modes render from the same source and the rearrangement animation can track each item between layouts. Implement the rearrangement with a FLIP-style technique (record positions, change layout, invert, play) using the 1400ms ease-in-out and 30ms stagger from §8A. Implement the preview dissolve and settle with the durations in §8A; a shader distortion is optional flavour, never a dependency. Smooth scrolling follows §7 and must respect reduced-motion settings. Placeholder boxes carry visible labels, grayscale fills derived from the palette greys, and the exact aspect behaviour from §4, so the page is complete and reviewable with zero external assets. The finished page must work opened directly as a file, with no build step and no network requests.

## Verify

Check the following before calling the build done. One: the header shows the name and note at desktop width, the note vanishes below 768px, and the name hover fade takes a perceptible 400ms. Two: the menu button morphs into an X with the two-phase clip, the desktop menu wipes in from opposing edges over about 1.4 seconds, links fade on hover, the current link is dimmed and inert, and closing reverses cleanly. Three: Grid mode shows eighteen numbered grayscale placeholders in four columns beside a sticky grey preview panel, hovering a thumbnail darkens it with a plus sign and resolves that frame in the panel, and the year readout matches the frame. Four: Slider mode rearranges items into a horizontal row over about 1.4 seconds, vertical scrolling drives the row sideways, the scroll hint is visible, and returning to Grid restores the panel and layout with no leftover transforms or stuck scroll. Five: the floating pill switches modes, its active label is dark on off-white, and it never overlaps content at mobile widths. Six: at 390px wide there is no preview panel, no header note, three thumbnail columns, a single-column menu, and no horizontal overflow. Seven: keyboard-only use can open and close the menu, switch modes, and select frames, with visible focus throughout. Eight: with reduced motion enabled, content appears immediately with no smoothing, settles, or wipes. Nine: the palette contains only the seven measured values from §1, no external requests are made, and every placeholder is labelled.
