---
title: Elin Hart Studio — Culture-Driven Project Index
sourceUrl: https://arvinleeuwis.com/
siteType: Agency & Studio
author: tole
tags: portfolio, index, archive, grey, interactive
---

# Elin Hart Studio — Culture-Driven Project Index

## Role

You are a front-end developer building a single-screen homepage for a fictional culture-driven design studio called Elin Hart Studio. The page is not a scrolling marketing page; it is a fixed-viewport project index that behaves like a piece of studio software. A compact header holds the studio name, an "Info" button, and a second mode button. Below it, sixteen fictional projects are stacked as thin labelled bars, each bar sitting directly above a horizontal strip of that project's visuals. Moving through the index expands one project at a time so its visuals fill the available height while the other fifteen compress to their bars. Every photograph, film still, interface capture, map, portrait, and embedded mini-site is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind, and every project, client, person, place, and credit is invented.

## Goal

Recreate the feeling of a quiet grey filing system for loud cultural work. The whole screen is one flat mid-grey field with tiny bold white type — nothing on the page is larger than about eleven pixels — so the colour and scale come entirely from the project visuals themselves. The visitor reads the index like a table of contents that is also the book: sixteen title bars, five of them marked with a small star, each title swapping to a one-line description when its project becomes active. Wheel ticks, arrow keys, hover, and touch move the active project up and down the stack; each visual strip scrolls sideways with snap; a visual can be zoomed to fill the screen. Success means the page feels precise, dense, and slightly severe — 4px gaps, 16px bars, square corners, one grotesque voice — with motion that is quick and mechanical: a centre-out fade on load, 500ms expansions, 333ms label swaps, and no decorative easing flourishes beyond one long exponential settle.

## Rules

- Fictional content only. The studio is "Elin Hart Studio"; its second mode is labelled "In Another Weather". Invent every project title, description, client, collaborator, credit, year, and place. Do not use any real studio, real client, real publication, real person, or real project name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — field photograph of a fictional polar research hut at dusk]`, `[VIDEO PLACEHOLDER — silent loop of a fictional archive interface]`, `[EMBED PLACEHOLDER — fictional mini-site with dotted grid and node cards]`. Placeholder boxes may carry flat grey tones from the palette so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `studio@elinhart.example` and `https://elinhart.example/projects`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed grotesque sans or a system equivalent, in a single bold weight.
- Colour is restricted to the measured palette in §1: a ladder of neutral greys between black and white. Do not invent accent colours; saturated colour may exist only inside labelled placeholder artwork, never in chrome, text, or controls.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The body never scrolls. All movement happens inside the fixed screen: the project stack redistributes height, visual strips scroll horizontally, and overlays wipe in. The whole page must remain usable with a keyboard, with touch, and on a 390px-wide phone; hover-only effects need tap and focus equivalents.

# Replica Specification

## §1 Palette and type

Measured palette — seven neutral greys; everything else is opacity over these:

| Role | Hex | Usage |
|---|---|---|
| Base grey | `#545454` | Page ground, header ground on small screens, selection text |
| Dark grey | `#393939` | Resting project-bar and row fills, input fills |
| Light grey | `#a0a0a0` | Secondary text, disabled labels, selection ground, hover dimming |
| White | `#ffffff` | Primary text, dots, range thumbs, active labels |
| Black | `#000000` | Hovered/active bar fill, button fill, embed grounds |
| Pale grey | `#d9d9d9` | Hairlines, connector strokes, dots inside embedded placeholders |
| Mid grey | `#606060` | Dotted grids, ports, and borders inside embedded placeholders |

The screen is overwhelmingly the base grey. Bars rest on the dark grey and go black when hovered or current; text is white, dimming to the light grey for secondary matter. There is no accent colour anywhere in the chrome. Translucent variants are the same greys at reduced opacity — for example the base grey at 80% behind floating panels, the dark grey at 75–80% behind overlay rows, white at 35% for a range track. The pale and mid greys belong to the small embedded-placeholder worlds inside visual strips (dotted grids, node cards, hairline connectors); they should not leak into the outer interface. Text selection inverts to light grey ground with base-grey text.

Type character, one voice only:

- A compact grotesque sans-serif with tight apertures and a slightly mechanical feel, used at a single semibold-bold weight (about 635) for absolutely everything: studio name, buttons, project titles, descriptions, credits, overlay copy. There is no display size, no serif, no italic, and no regular-weight body text in the outer interface.
- Base size: 11px on screens 768px and wider; below that, `min(2.65vw, 11px)` so type shrinks with the phone width (about 10.3px at 390px). Line-height 1.1 throughout. Letter-spacing is normal in the outer interface.
- Credits and the smallest overlay lines: `min(2.65vw, 10px)`.
- At very wide screens (1728px and above) the root font size becomes fluid at about 0.926vw, so every rem-based measurement — bars, gaps, padding — scales up proportionally instead of the layout merely stretching.
- Bars are 16px tall (1rem) with 4px horizontal padding; the universal gap unit is 4px. Page padding is 4px top and bottom; rows are inset 4px from each edge. Corners are square everywhere in the outer interface; the only round shapes are 5px status dots, an 8px star marker, 5px range thumbs, and circles inside embedded placeholders.
- Embedded placeholder worlds may use their own internal type scale (for example a dotted-grid node card at 8 units of its own container, or a spatial panel at 14 units), but they stay inside their placeholder boxes and never set the outer hierarchy.

## §2 Fixed screen and header

The page is a fixed, full-viewport column that never scrolls: header at the top, project stack filling the rest, 4px gaps between every element, 4px padding at the top and bottom of the screen. Overscroll is suppressed and scrollbars are hidden everywhere. On load the whole column starts scaled to twice its size and fully transparent, then settles to natural size while fading in (see §8A); a thin base-grey strip fixed above the top edge, scaled the same way, masks the overshoot on small screens.

The header is sticky within the fixed column, stacked above the project stack, with 4px side padding and 6px bottom padding. On small screens it carries the base-grey ground; from 768px up its ground is transparent so the grey field shows through. Inside, a grid of two columns on small screens becomes five columns at 768px and wider. The first cell spans both small-screen columns and one of the five desktop columns, and contains two stacked rows:

- Row one: the studio name as a full-width bar button, left-aligned, "Elin Hart Studio". Activating it returns the index to its resting state.
- Row two: a two-column sub-grid holding an "Info" button and an "In Another Weather" button. Each label sits at the left of its cell and a 5px white circular dot sits at the right edge. The second button's label truncates with an ellipsis rather than wrapping.

Header labels rest in white and the small trailing word or dot brightens on hover; link and label colour changes run 333ms (see §8A). A soft top fade — a linear gradient from solid base grey at one third of its height to transparent at three quarters — sits fixed under the header over the stack, pointer-transparent, fading in and out over 333ms as the stack state changes, so compressed bars dissolve under the header instead of colliding with it. There is no navigation menu, no logo image, and no call-to-action button anywhere in the header; the name, Info, and the mode button are the entire chrome.

## §3 Project stack — sixteen bars

The main region is a vertical stack of sixteen project sections filling the remaining height, each section a column of two parts: a title bar and a visual strip (§4). Sections are pointer-transparent as containers; only their bars and strips accept input, so gaps between sections never block the stack. At rest the available height is shared; when one project becomes active — by hover on a fine pointer, by wheel step, by arrow key, by tap, or by focus — its section grows to take the free height while the others compress toward bar height, the redistribution tweened over 500ms with an exponential-out curve. Exactly one project is expanded at a time, and the stack always exactly fills the screen: there is no empty grey below the last bar and no page scroll.

Each title bar is a link, 16px tall, inset 4px from the screen edges (with an extra 4px left offset from 768px up), its fill a dark-grey plane anchored to the left edge that turns black on hover or when current, the colour change running 333ms. Inside the bar, content is vertically centred with 4px side padding:

- The project title in white, truncating with an ellipsis, occupying the flexible width.
- A second line — the one-line description — absolutely overlaid in the same box, initially transparent. When the section is hovered or active the title vanishes instantly and the description fades in over 333ms; when it deactivates the description vanishes and the title fades back over 333ms. The swap is asymmetric on purpose: the incoming line always fades, the outgoing line always cuts.
- Five of the sixteen projects are featured and carry an 8px five-pointed star at the right end of the bar, 4px after the title box, filled with the current text colour and announced to assistive technology as "Featured".

Titles and descriptions are fictional and follow the measured pattern — a short name, sometimes all-caps, and a descriptive clause. The sixteen, in order, with featured projects marked ★:

1. ★ "NORTHLIGHT" — "Field notes on living and working above the tree line"
2. ★ "Maren Solberg" — "Portfolio for a fictional documentary photographer"
3. "COMMON TERRACE" — "A living archive of fictional supporters' club culture"
4. "See You at Dusk" — "Structuring a fictional studio's immersive collaborations"
5. "Tomas Lindqvist" — "Portfolio website for a fictional cinematographer"
6. ★ "The Listening Pavilion" — "Conversational guide for a fictional architecture exhibition"
7. "Waterlines" — "Installation tracing fictional river engineering across fifty sites"
8. "June Okafor" — "A living archive of a fictional stylist's editorials and writing"
9. "GREATEST HITS" — "Introducing stories from a fictional biannual print magazine"
10. "Northbound" — "A digital presence for a fictional creative agency's global ambition"
11. ★ "subfield" — "Interactive non-hierarchical portfolio for a fictional architecture institute"
12. ★ "UNVEIL STUDIO" — "Isometric-inspired gallery for a fictional creative studio"
13. "Ruth Adeyemi" — "Digital launch of a fictional photographer's debut monograph"
14. "Meridian Watch Co." — "An interactive 3D exploration of a fictional complicated watch"
15. "Everyday Originals" — "A thousand fictional portraits of everyday style"
16. "Kiln & Co. × Studio Ren" — "Revealing a fictional ceramics collaboration"

Activating a bar opens that project's detail state (§6) rather than leaving the index; the bar remains the project's permanent handle in both states.

## §4 Visual strips

Directly under each bar, with a 4px gap, sits the project's visual strip: a horizontal, snap-scrolling row of placeholder visuals at the section's current height, inset 4px from the edges, vertical overflow hidden, horizontal overflow scrollable with hidden scrollbars and contained overscroll. Each visual is a labelled placeholder box whose width follows its own aspect ratio at the strip height — landscape frames wider, portrait frames narrower — separated by 4px gaps. A strip holds several visuals: photographs, silent film loops, interface captures, and occasionally a fully embedded fictional mini-site (a dotted-grid node network, a spatial panel with an orb, a circular navigation) rendered as a placeholder panel in the pale/mid-grey internal palette. Visuals are announced as a carousel region labelled with the project title plus "visuals".

Behaviour of the strip:

- It scrolls horizontally by wheel, drag, swipe, and keyboard when focused, snapping each visual to the start edge. Scrolling the strip never scrolls the page and never changes the active project.
- When its project is compressed, the strip is clipped to a sliver or nothing and is inert; when expanded, it takes the full free height and its placeholders render at full size. Placeholder opacity follows the expansion tween so visuals fade as their section grows and shrinks.
- A visual can be zoomed: activating it animates it over 600ms with an exponential-out curve to fill the screen, centred, while its neighbours fade; activating again, pressing Escape, or stepping to another project returns it over the same 600ms. Cursor affordances switch between zoom-in and zoom-out states on fine pointers.
- Film placeholders are silent loops with a minimal control row where applicable: a 1px white-at-35% range track with a 5px round white thumb, white labels, no coloured progress fill.
- While a placeholder is notionally loading, a small ring at its centre draws a circular progress stroke — a 1.5px ring whose arc sweeps a full turn over 1000ms and repeats. This is a loading indicator only; it carries no content and disappears when the placeholder is ready.

## §5 Moving through the index

The index is stepped, not scrolled. A wheel tick over the stack moves the active project one step in the tick's direction; further ticks are ignored for 200ms so one gesture equals one project, and ticks below a small delta threshold are ignored entirely. ArrowDown and ArrowUp step the same way; Escape closes overlays and zoom. On fine pointers, hovering a section activates it. On touch, tapping a bar or strip activates its project, and horizontal swipes scroll the strip while vertical intent steps the stack. Focus moving to a bar activates its project so keyboard users see the same expansion as pointer users.

Each step runs the same choreography: the previously active section compresses and the newly active section expands over 500ms exponential-out, their title/description lines swap per §3, the header's top fade adjusts over 333ms, and any zoomed visual or open detail state is released. The header labels and bars keep their 333ms colour transitions throughout. There is no progress indicator, no page number, and no scrollbar; the star markers and the expanded strip are the only orientation cues. Stepping past either end simply rests at the first or last project — the stack does not wrap.

## §6 Project detail and info overlays

Opening a project (activating its bar) keeps the stack on screen and layers a detail state over it: the active section holds its expanded height, its strip remains scrollable, and a metadata panel wipes in over the lower part of the screen. The panel enters with a soft-edged diagonal mask wipe over 750ms (sine-out), the mask oversized so the edge is a gradient rather than a hard line, and leaves with a 200ms quadratic-in fade. A dimming layer behind it fades in over 400ms and out over 200ms. The panel's rows are dark grey at reduced opacity, turning black on hover over 333ms, each row 16px tall with 4px padding, presenting in order: the studio's role, the category list joined with commas, the client, the year, and a credits block at the smallest type size. A credits row dims its sibling links to light grey while one link is hovered, the hovered link staying white, all over 333ms. Activating the panel or pressing Escape closes it; the index underneath never unmounts.

The "Info" button opens a studio overlay with the same wipe-and-dim choreography: a short fictional statement ("Elin Hart Studio is culture-driven, focused on amplifying stories, products, and experiences in meaningful ways."), contact rows with `.example` addresses, and a link list. While Info is open its header label gains a light-grey "Close" word at the right of its cell. The "In Another Weather" button toggles an alternate presentation mode of the same index — the same sixteen projects and bars, with the visual strips re-rendered in the alternate treatment — and its dot marks the mode as on; toggling again returns to the standard presentation. The exact alternate treatment is a placeholder-level variation (for example inverted placeholder tones); it must not change titles, order, or bar geometry.

On small screens, opening a project additionally shows a compact return control that fades in over 400ms; on wider screens the bar itself is the return path. No overlay contains consent, newsletter, or promotional copy.

## §7 Embedded placeholder worlds

Several strips contain a complete fictional mini-site as one visual. These are placeholders, but they are specified so their internal geometry survives: a square stage (378 units) on black with a dotted grid in mid grey, node cards 180 units wide with a 15-unit title bar, 128-unit image area, and 95-unit metadata block, 4-unit corner radii, 5-unit title dots in pale grey, hairline connector paths in pale grey, and 2.5-unit circular ports that turn white when connected; a spatial panel (1040×650 units) on black with pale-grey 14-unit type, two 440-unit columns, and a 430-unit orb; a circular-navigation portrait panel that inverts between white ground with near-black text and the reverse. Internal bars inside these worlds transition their fill over 500ms with `cubic-bezier(0.33, 1, 0.68, 1)`. Each world scales as a unit to the strip height using container-relative units, so it never distorts, and each is labelled as an embed placeholder with its fictional subject. They are inert exhibits: their internal buttons and links do not navigate, and they must not capture the stack's wheel stepping.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Loading-ring, font-swap, and consent-machinery transitions observed during capture are artifacts and are excluded from the genuine motion counts and from this specification; no consent UI is replicated.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Whole screen, load | Scale 2→1 settle with opacity 0→1 | 600 opacity; scale not recorded | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered desktop + mobile |
| 2 | Header and bar labels, load | Opacity 0→1, centre-out stagger | 450 | distance-from-centre × 109 + 73; star +200 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered desktop + mobile |
| 2a | Bar fill planes, load | ScaleX 0→1 from left edge, centre-out | 727 base, rendered 73–945 by distance | centre-out | exponential-out | Rendered desktop + mobile |
| 3 | Section expand / compress, step or hover | Height redistribution of the stack | 500 | 0 | exponential-out | Script literal |
| 4 | Bar title → description, activate | Title cuts out; description fades in | 333 | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet measured |
| 5 | Bar description → title, deactivate | Description cuts out; title fades in | 333 | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet measured |
| 6 | Bar fill, hover / current | Dark grey → black background | 333 | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet measured |
| 7 | Header label and link colour, hover | Colour to white / light grey | 333 | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet measured |
| 8 | Top fade under header, stack state | Opacity | 333 | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet measured |
| 9 | Wheel stepping lockout | One project per gesture | 200 lockout | 0 | — | Script literal |
| 10 | Visual zoom in / out | Scale/position to full screen and back | 600 | 0 | exponential-out | Script literal |
| 11 | Detail / info panel, open | Soft diagonal mask wipe | 750 | 0 | sine-out | Script literal |
| 12 | Detail / info panel, close | Opacity fade | 200 | 0 | quadratic-in | Script literal |
| 13 | Overlay dim layer, open / close | Opacity | 400 in, 200 out | 0 | quadratic-out in, quadratic-in out | Script literal |
| 14 | Small-screen return control, project open | Opacity fade in | 400 | 0 | quadratic-out | Script literal |
| 15 | Featured star, load | Opacity 0→1 with label stagger | 450 | label delay + 200 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet + script literal |
| 16 | Embedded-world internal bars, state | Background colour | 500 | 0 | cubic-bezier(0.33, 1, 0.68, 1) | Stylesheet measured |
| 17 | Credits links, hover sibling dim | Colour to light grey, hovered stays white | 333 | 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet measured |
| 18 | Alternate-mode toggle treatment swap | Placeholder treatment change | not recorded | 0 | not recorded | Observed state change only |
| 19 | Strip scroll snap settle | Snap to visual start edge | not recorded | 0 | not recorded | Native snap behaviour |
| 20 | Placeholder loading ring | Circular arc sweep, repeating | 1000 | 0 | exponential-in-out | Script literal; loading artifact, excluded from genuine counts |

Notes: one curve dominates — `cubic-bezier(0.25, 0.46, 0.45, 0.94)` at 333ms for every colour and label change, stretched to 450ms for the load stagger. Structural motion is separate: 500ms exponential-out for stack redistribution and 600ms for zoom, so geometry settles long after labels have swapped. The load stagger is centre-out, not top-down: delay grows with distance from the middle of the sixteen-project stack, so the centre bars appear first and the ends last, with header labels interleaved in the same sequence.

## Responsive

Measured breakpoints: 768px for the main layout change, 1728px for fluid root scaling, plus hover-capability and pointer-type queries. There is no separate tablet design; the same fixed screen stretches.

- **768px and wider**: header grid five columns with the name/info cell spanning one; header ground transparent; bar links gain the extra 4px left offset; base type 11px; hover activates sections; zoom cursors on visuals.
- **Below 768px**: header grid two columns with the name/info cell spanning both; header ground solid base grey; base type `min(2.65vw, 11px)`; tap activates sections; opening a project shows the compact return control; the overshoot mask strip above the top edge is present. Bars stay 16px and gaps stay 4px — density does not relax on phones.
- **1728px and wider**: root font size scales at about 0.926vw, so bars, gaps, padding, dots, and stars all grow proportionally; the layout proportions are identical to a 1440px screen, only larger.
- **Pointer capability**: hover activation, label swaps on hover, and zoom cursors apply under hover-capable fine pointers. On coarse pointers every action remains reachable by tap — stepping, strip scrolling, zoom, Info, mode toggle — and no content is hover-only: the description line also appears for the tap-activated and focus-activated project.
- **Reduced motion**: the load settle and centre-out stagger collapse to an instant appearance, stack redistribution and zoom become instant state changes, mask wipes become plain fades or cuts, and the loading ring is replaced by a static label. Content must never depend on animation to become visible.
- Honest limits: behaviour in landscape phones, foldables, split-screen windows, and very short desktop windows was not separately verified; with sixteen 16px bars plus header and gaps, the compressed stack alone needs roughly 340px of height, so short viewports should be tested rather than assumed. The alternate-mode treatment and strip snap settle timing were not separately recorded.

## What does not exist

- No cookie/consent banner, no privacy notice, no chat widget, no tracking prompt, no newsletter modal.
- No hero section, no headline larger than 11px, no eyebrow, no call-to-action button, no scroll indicator.
- No page scroll, no footer, no sitemap columns, no social feed, no blog grid on the homepage.
- No coloured chrome: no accent colour, no gradient except the header top fade and mask-wipe edges, no shadows in the outer interface.
- No rounded cards, pills, or chips in the outer interface; square bars and 4px gaps only.
- No search field, filter tabs, category menu, or sorting control; the sixteen bars are the whole navigation.
- No real photography, real logos, real client or project names, or real contact details — labelled placeholders and fictional copy only.
- No autoplay sound; film placeholders are silent loops.
- No dark mode toggle; the grey field is the only theme, and the alternate mode changes placeholder treatment, not chrome colour.

## Build

Single-page app with a fixed-viewport shell. Structure: header (name bar, Info and mode buttons with dots, top fade), a sixteen-section project stack (bar link with title/description swap and optional star, snap-scrolling visual strip of labelled placeholders including embedded-world panels), project detail and info overlays with mask-wipe entrance, a zoom layer for visuals, and a small-screen return control. Coordinate state through a small store: `activeProject`, `detailOpen`, `infoOpen`, `alternateMode`, `zoomedVisual`, `introSettled`, plus a wheel-step lockout timer.

Implementation notes: the stack height redistribution is the core mechanism — compute each section's target height from the active index and tween the set over 500ms exponential-out, keeping the total exactly equal to the available height at every frame. Load choreography: screen starts at scale 2 and opacity 0, opacity settles over 600ms, labels and bar planes fade/scale in over 450ms with centre-out delays of distance-from-centre × 109ms + 73ms and stars a further 200ms late. Label swaps, bar fills, and header colours all use 333ms `cubic-bezier(0.25, 0.46, 0.45, 0.94)` with the asymmetric cut/fade rule. Zoom uses 600ms exponential-out; overlays wipe in over 750ms sine-out with a soft oversized mask and fade out over 200ms. Type: one openly licensed grotesque sans at weight about 635, 11px from 768px up and `min(2.65vw, 11px)` below, line-height 1.1, fluid root scaling from 1728px. Palette restricted to the seven measured greys plus opacity. Respect `prefers-reduced-motion` as specified in Responsive. Keyboard: bars are real links in stack order, ArrowUp/ArrowDown step the active project, strips are focusable carousel regions with arrow-key scrolling, Escape closes zoom and overlays, focus is visible against both dark-grey and black bar fills. Performance: animate only height, transform, opacity, and mask position; pause film placeholders in compressed sections; never let the load stagger block interaction. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: grey screen starts oversized and transparent, settles while fading in over 600ms; header labels and sixteen bars fade in centre-out over 450ms with stars 200ms behind their labels; nothing larger than 11px anywhere.
2. Stack: sixteen bars in order, five starred, exactly filling the screen with the header; no page scroll at any size; activating a project expands its strip over 500ms exponential-out while the other fifteen compress to bars.
3. Labels: active or hovered bar shows its description line, title cut out instantly and description faded in over 333ms; deactivation reverses with the same asymmetry; bar fill turns black on hover/current over 333ms.
4. Stepping: one wheel gesture moves exactly one project with a 200ms lockout; ArrowUp/ArrowDown step; ends of the stack rest without wrapping; hover activates on fine pointers, tap and focus activate elsewhere.
5. Strips: each strip snap-scrolls horizontally without moving the page or changing the active project; compressed strips are inert; zoom fills the screen over 600ms and Escape returns it.
6. Overlays: project detail wipes in over 750ms with role, categories, client, year, and credits rows; Info wipes in with statement and `.example` contacts and gains its "Close" word; both fade out over 200ms; alternate mode toggles placeholder treatment without changing bar geometry.
7. Embedded worlds: dotted-grid node panel, spatial orb panel, and circular-navigation panel render as labelled placeholders, scale as units with strip height, and never capture wheel stepping.
8. Responsive: at 390px the header is two columns on solid base grey, type is about 10.3px, bars remain 16px with 4px gaps, and the return control appears when a project opens; at 1440px the header is five columns on transparent ground with 11px type; at 1920px everything scales proportionally via the fluid root.
9. Content audit: palette contains only the seven measured greys plus opacity; no real studio, client, project, or person names anywhere; every email/link is `.example`; every image, film, and embed is a labelled placeholder; no consent, newsletter, or chat UI exists.
