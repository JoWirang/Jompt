---
title: Tessell Atelier — Architecture on a Shelf
sourceUrl: https://arrova.eu/
siteType: Real Estate & Architecture
author: tole
tags: architecture, portfolio, isometric, draggable, monochrome
---

# Tessell Atelier — Architecture on a Shelf

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page architecture atelier portfolio as a faithful, self-contained web experience. You work from measured values only: every duration, easing curve, colour, breakpoint and size in this specification was measured from the reference homepage's own stylesheets, its own scripts, or a rendered capture of the live page. Where something could not be observed, this specification says "not recorded" — you must never invent a millisecond value, a colour, or a behaviour to fill a gap. All brand names, people, projects, places, addresses and copy in your build are the fictional ones given here. Nothing from the reference site's real identity may appear anywhere in the build.

## Goal

Build one page for Tessell Atelier, a fictional two-city architecture practice, whose entire desktop interface is a single fixed viewport: a huge line-drawn isometric shelving unit fills the screen, ten small white building models sit on its shelves, and clicking a model scatters that project's photographs, drawings, text and credits across the screen as draggable, resizable paper cards. There is no scrolling on desktop, no hero headline, no marketing sections and no footer. A short typographic preloader plays once on load. A minimal header carries only the wordmark on the left and a "_portrait" button on the right; that button opens a full-screen white overlay with the studio's address, contact details and a long memorandum text. On touch devices and narrow screens the shelving disappears completely and is replaced by a completely different layout: one project at a time, presented as a vertically scrolling column with a thumbnail, credits, an axonometric drawing, body text and a horizontally scrolling image strip, with fixed previous/next arrows at the bottom of the screen switching between projects with a fade. It must feel like handling models and paper on a white table.

## Rules

- Fictional content only. Use exactly the invented studio, project names, people, places and copy in this specification. Do not carry over any real studio name, project title, location, person, address, phone number, email domain or social handle from any reference.
- Measured motion only. Implement the durations, delays and easing curves in §8A exactly as tabled. Anything marked "not recorded" gets no invented timing: either omit the animation or use an instant state change.
- Monochrome discipline. The palette is white, black and two greys (§1). No accent colour, no gradients except the corner-tick construction described for cards, no shadows of any kind, no rounded corners on cards or panels.
- Media are labelled placeholders. Every photograph and drawing is a placeholder panel with a visible label describing what belongs there (for example "[Placeholder: exterior photograph, white cubic house with garden]"). Do not hotlink external images and do not generate photographic imagery. Line drawings (shelving, models, axonometrics) are inline SVG strokes you draw yourself.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no analytics prompts. None of these exist in the build.
- Contact details use the `.example` domain only, for example `studio@tessell.example`. Never use any other example domain.
- The desktop page does not scroll. The body is locked to the viewport height with overflow hidden; the shelving stage is fixed. Scrolling exists only inside the portrait overlay, inside truncated card text when expanded, and in the touch layout's project column and image strip.
- Cards are physical: on desktop each project card can be dragged by its body and resized from its right and bottom edges while preserving aspect ratio for image cards. Each card has its own close cross. Closing a card hides only that card.
- Randomness is part of the design: project cards receive randomised positions when the page initialises, and the touch layout opens on a randomly chosen project.
- Accessibility basics still apply: real buttons for interactive controls, visible focus outlines that do not break the monochrome palette, alt-equivalent labels on placeholders, and keyboard dismissal of the portrait overlay with Escape.

# Replica Specification

## §1 Palette and type

Measured palette — four colours total, and only these four:

- `#fff` — page background, card background, model fill at rest, preloader background. This is the dominant surface; the page is overwhelmingly white.
- `#000` — all text, all hairline strokes (shelving, models, icons), model fill on hover/active, the preloader's black bar, corner ticks on cards.
- `#f1f1f1` — a light grey reserved for subtle fills (for example placeholder panel backgrounds and quiet divider areas). Use sparingly; it never carries text.
- `#bdbdbd` — a mid grey for secondary strokes and muted placeholder labelling. Also sparing.

No other hex values are permitted anywhere, including in placeholder artwork. Placeholder photographs are flat `#f1f1f1` panels with a `#bdbdbd` hairline border and a centred black label; placeholder drawings are white panels with black hairline SVG linework.

Type character: a single neutral grotesque sans-serif family throughout, in two weights only — regular 400 for body text and medium 500 for headings, navigation and emphasis. Letterforms are clean, even-toned and unadorned, with no display face, no serif and no monospace anywhere in the visible interface. Base size is 15px with line-height 1.4 and slight letter-spacing of 0.026em. Strong text and bold runs use weight 500, never 700. Navigation links are large: 20px on small screens, scaling fluidly with viewport width, capped at 50px on wide screens, weight 500, line-height 1. An extra-large text style exists at 42px scaling fluidly to a 68px cap, weight 500, line-height 1, used for the largest headings inside the portrait overlay. The preloader wordmark is set at 20vw, weight 500, line-height 1, so the studio name fills a fifth of the viewport width in type height. Project titles, locations and subtitles inside cards are body-size 15px text differentiated by weight 500 and line breaks, not by size — the hierarchy is deliberately flat, like a typed project sheet. Credits use the same 15px size with indented collaborator lines (40px left padding). "read more" controls are plain underlined-by-default text buttons at body size with a 1rem top margin.

Spacing system: a 1rem base spacer multiplied for gaps; page padding is 20px on small screens, fluid in between, and 2.4vw (about 35px at the cap) on wide screens. Header height is 60px on small screens and 80px from 601px up. The touch project navigation bar is 50px tall, 70px from 601px up. Card padding is a generous 2rem on all sides. Corner ticks on cards are drawn with a 1.3rem square conic-gradient construction at 0.5px stroke weight, appearing at the top-left and bottom-right corners only — like crop marks on a printed sheet. Icon strokes are hairlines: 0.25px for shelving and model outlines, 0.5px for close crosses at rest scaling with icon size, square line caps on arrows.

Breakpoints, measured: up to 600px (small), 601–1000px, 601–1259px, 1001–1259px, and 1260px and up (wide). The decisive switch is not width alone but touch capability: touch devices always get the stacked project layout and never see the shelving, while non-touch devices at 1001px and up get the fixed shelving stage with a fixed header and hidden touch list. See Responsive for the honest detail.

## §2 Preloader

On load, before anything else is usable, a full-screen white overlay covers the viewport (highest stacking layer). In its bottom-right area sits the studio wordmark split into two parts, "tessel" and "l", set at 20vw weight 500, offset 10vw from the right and 8vw from the bottom on small screens (7vw bottom in the mid range, 5vw right and 3vw bottom on wide screens). The choreography, all measured in the rendered capture and matching the stylesheet exactly:

1. The wordmark fades in from opacity 0 to 1 over 650ms, ease-in-out, holding its final state.
2. A white mask panel over the first part of the wordmark ("tessel") slides away: it stays covering the letters for the first 66% of a 1500ms ease-in-out animation, then moves from left −100% to left 0 in the final third, progressively uncovering the letters. The net impression is the name being revealed letter by letter from behind a white shutter, late and quickly.
3. A black horizontal bar grows along the bottom of the wordmark: starting off-screen to the right, it slides in during the first 30% of a 1500ms ease-in-out animation that itself starts after a 1500ms delay, then settles at a right offset of 0.52 × the wordmark font size with a width of 0.44 × the font size and a height of 0.085 × the font size — in practice a thick black underscore sitting under the final letters, like the underscore in the header wordmark scaled up enormously. It holds from 60% to 100% of its animation.
4. The wordmark fades out over 650ms ease-in-out after a 2500ms delay, ending invisible and non-interactive.
5. The whole white overlay then fades out over 650ms linear after a 3500ms delay, ending at opacity 0, visibility hidden, pointer-events none, revealing the shelving stage beneath.

Total preloader lifetime is about 4.15 seconds. It plays once; it does not loop, does not wait for assets, and has no progress percentage, spinner or skip control. Implement it with CSS keyframe animations using exactly these durations, delays and easings, with forwards fill where tabled in §8A. After it finishes it must not intercept clicks.

## §3 Header

A header bar spans the full width at the top, 60px tall on small screens and 80px from 601px up, with page padding on both sides. It contains exactly two items, pushed to opposite ends with space-between: on the left, the wordmark "_tessell" as a link to the top of the page; on the right, a "_portrait" button that opens the portrait overlay (§6). Both are set in the large navigation size (20px scaling fluidly to a 50px cap), weight 500, line-height 1, black on transparent, no underline, no background, no border. The underscore prefix is part of the label and part of the studio's graphic identity — keep it. The header container itself ignores pointer events; only the two links accept them, so cards can be dragged underneath the header area. On non-touch devices at 1001px and up the header is fixed and the "_portrait" button is hidden — on desktop the portrait is reached another way, through one of the shelving models (§5, the memorandum card), so the header shows the wordmark alone. On touch devices and narrower screens the header is in normal flow and both items show. Hover behaviour for the nav links beyond removing any underline is not recorded; do not invent a colour change, underline animation or movement.

## §4 The shelving stage (desktop)

The desktop stage is a fixed, full-viewport layer, flex-centred, with 2.5rem padding, containing one large inline SVG that fills the available height and width. The drawing is an isometric shelving unit — a tall bookcase-like structure of thin black hairlines (0.25px stroke, white fill) shown in three-quarter view, with multiple shelf levels, vertical uprights, diagonal depth lines and front shelf edges. Every line is the same weight, with no shading beyond the isometric projection. Draw your own shelving in this spirit: a grid of roughly four bays across and five to six shelf levels, with the isometric depth shown on the top and right faces. The exact path geometry of the reference is not reproduced; a convincing hairline isometric bookcase occupying most of the viewport height is the requirement.

On the shelves sit fifteen small white building models, each an isometric miniature — a house volume, a hall, a tower slab, a courtyard block — drawn with the same 0.25px black stroke and white fill, each a separate clickable group. Ten of the models correspond to the ten projects (§5); the remaining five are static set dressing that never respond. Interactive models show a pointer cursor. On hover, and while their project is active, a model's fill inverts to black and its stroke to white over 330ms ease-in-out; leaving hover reverses the same transition over 330ms. This inversion was observed directly in the rendered capture, including very short reversal transitions when the pointer left mid-animation — a natural consequence of the CSS transition, not a separate effect. Only one model is active at a time; activating a new model deactivates the previous one. The stage layer itself ignores pointer events except on the models, so it never blocks the cards floating above it.

## §5 Project cards (desktop)

Clicking an interactive model opens that project as a scatter of paper cards over the shelving. Each project consists of several cards of three kinds:

- Image cards: a placeholder photograph or drawing panel filling the card, width 25vw, padding 2rem, corner ticks at top-left and bottom-right, a close cross at the top-right corner. Typical image cards per project: an axonometric drawing, two or three photographs (exterior, interior, detail), and plan or section drawings. Counts vary by project, roughly four to eight image cards.
- Text card: width 35vw, containing the location line in capitals with a country code in brackets, the project title, a one-line subtitle, then two paragraphs of description. The description is truncated to twelve lines with a "read more" text button beneath; clicking "read more" removes the truncation and hides the button. There is no "read less".
- Credits card: width 35vw, listing Team, Collaborators (each indented 40px, name followed by an underscore and role, for example "Marta Ilves_landscape designer"), Status (Competition, Ongoing or Completed), Size (S, M or L) and Year. Some projects add Images or Promoter lines.

Cards are absolutely positioned. At initialisation every card in every project is given a randomised top and left within the viewport (left within the width minus 27vw, top within the height minus 30vh), so each visit scatters the paper differently and cards overlap freely. Hidden projects' cards are invisible and non-interactive: opacity 0, scale 0.9, pointer-events none. When a project activates, its cards appear one by one in DOM order, staggered by 330ms per card (a script literal: each card's activation is delayed by 330 × its index). Each appearing card transitions scale from 0.9 to 1 over 250ms and opacity from 0 to 1 over 450ms, both with default easing, and becomes interactive. When a project deactivates or a card is closed individually, the card returns to scale 0.9 and opacity 0 with scale over 250ms and opacity over 350ms. The stagger and card transitions are measured from the stylesheet and script; the model click that triggers them was not itself exercised in the rendered capture (the capture does not click SVG model groups), so treat the timing as measured-from-code, which §8A records honestly.

Every card can be dragged: pressing the mouse on a card and moving repositions it by the pointer delta, with no inertia, no snapping, no bounds clamping recorded, and no z-index promotion recorded — cards keep their stacking order. Image cards can also be resized from their right edge, bottom edge and bottom-right corner, preserving aspect ratio; the resize handles are invisible zones along those edges within the card padding, with appropriate resize cursors. Text and credits cards are draggable but their resizing behaviour is not recorded beyond the same handle zones existing in markup; applying the same aspect-preserving resize to all cards is acceptable. Each card's close cross is a hairline × icon, about 2rem, 2.4rem on wide screens, padded 0.65rem, at the card's top-right, above the content. Closing a card hides only that card; reopening the project by clicking its model again re-activates all its cards including previously closed ones, with the stagger replayed.

The ten fictional projects, in shelf order, with the content each text and credits card must carry (write the two description paragraphs yourself in a dry, architectural register, two to four sentences each, expanding the one-line subtitle; do not copy any real project text):

1. NORTHMERE (NM) — "Lattice Hall" — a market hall held up by a timber lattice that doubles as its own scaffolding. Team: Tessell Atelier. Collaborators: Marta Ilves_landscape designer. Status: Competition. Size: L. Year: 2022.
2. ALTO VALE (AV) — "House of the In-Between" — undefined rooms for slow rural living, arranged around a diagonal void. Team: Tessell Atelier. Collaborators: Jonas Feld_structural analysis. Status: Ongoing. Size: S. Year: 2023.
3. PORT SABLE (PS) — "Forum of Ferments" — a cultural and productive quarter for a cheese-making valley. Team: Tessell Atelier / R. Okafor / Studio Brume. Collaborators: Lena Hart_collaborator; Verde Plan_landscape designer. Status: Competition. Size: L. Year: 2024.
4. KESTREL CITY (KC) — "Loft K" — a former bicycle workshop stripped back to its frame and rebuilt as a home. Team: Tessell Atelier. Collaborators: P. Sandoval_contractor; Atelier Bois_woodworking; Sara Lind_structural analysis. Photos: D. Moreau. Status: Completed. Size: S. Year: 2021.
5. BRUNNENFELD (BF) — "Belvedere Steps" — a community hall and apartments on a stone podium above a steep lane. Team: Tessell Atelier. Collaborators: Isabel Marín_collaborator; Tomás Rey_collaborator. Status: Competition. Size: M. Year: 2019.
6. SOLMAR (SM) — "Helio School" — sunshine, lightness and openness for a new municipal nursery school. Team: Tessell Atelier. Status: Competition. Size: S. Year: 2017.
7. VALDEORRA (VO) — "Roof Council" — a hybrid town hall and community centre under one defining roof. Team: Tessell Atelier / R. Okafor. Collaborators: Lena Hart_collaborator. Status: Competition. Size: S. Year: 2024.
8. The memorandum card set: a text card headed "TESSELL" / "Memorandum" / "Tessell Atelier, narratives transformed into spatial strategies" followed by the memorandum paragraph from §6, plus image cards with placeholder studio photographs. This is the desktop route to the portrait content.
9. A publications card set: headed "STUDIO ©" with a "Correspondent" line, a publications list (fictional entries with years 2016–2021, invented magazine and congress names), and a paragraph about a fictional architecture magazine the studio contributes to.
10. An academic card set: headed "ACADEMIC", a teaching project titled "Portraits. Potential conditions for pre-determined situations" with subject, professors (fictional names), institution (fictional school), selected students with invented project titles, year 2023, and a long descriptive text with numbered footnotes.

Placeholder labels must name the view, for example "[Placeholder: axonometric drawing, Lattice Hall]", "[Placeholder: exterior photograph, House of the In-Between]", "[Placeholder: plan drawing, Loft K]".

## §6 Portrait overlay

The "_portrait" button (touch and narrow layouts) opens a full-screen white overlay. The overlay wrapper is fixed, full viewport height, flex-centred, fading in over 300ms; the panel itself is white, full width and height, padded with page padding, vertically scrollable, and transitions all properties over 300ms with cubic-bezier(0.19, 1, 0.22, 1), rising from a 1rem downward offset and opacity 0 to its natural position at opacity 1. Closing reverses this with a shorter 150ms duration and a 100ms delay on the panel, while the wrapper fades out over 150ms. This open transition was observed in the rendered capture on the touch layout (opacity and transform, 300ms, the same easing). The overlay has a header row containing only a close cross at the top-right, and clicking the backdrop area outside the panel also closes it.

Inside, the layout is two stacked parts. First part: a placeholder studio photograph, then the address and contact block — "Address:" in medium weight, then indented 40px: "Calle del Faro 10, bajo / 31000 Northmere (NM) / – / Lindenweg 1 / 8000 Brunnenfeld (BF) / – / T +00 600 00 00 00". Then "Contact:" with the email `studio@tessell.example` as a mailto link, and beneath, indented, the social handle "@tessell.example". Second part: the memorandum — "TESSELL" / "Memorandum" / "Tessell Atelier, narratives transformed into spatial strategies" in medium weight, followed by one long paragraph in the studio's voice. Write that paragraph yourself, roughly 180–220 words, in an abstract architectural register: constraints becoming form, spatial strategies becoming urban artefacts, archetypes over styles, precision of distances against indeterminacy of use, structure as the solid foundation from which the building is developed. It must be original text, not a paraphrase of any real studio statement. Below the paragraph, two placeholder images (for example funding-body logos rendered as labelled placeholder panels) may appear; keep them monochrome labelled placeholders. The same memorandum content appears in the desktop memorandum card set (§5, project 8).

## §7 Touch layout: one project at a time

On touch devices — and as the narrow-screen presentation — the shelving, the desktop card scatter and the desktop project list are all removed. Instead, a single project fills the screen as a vertically scrolling column, and fixed previous/next arrow buttons at the bottom switch projects. The column for each project has two parts:

- First part: a full-width thumbnail placeholder image, then the credits block (location, title, subtitle in medium weight; then Team, Collaborators indented, Status, Size, Year).
- Second part: an axonometric drawing placeholder, then the two description paragraphs, then a horizontal image strip: a full-viewport-width row, 230px tall (350px in the 1001–1259px range), horizontally scrollable with touch momentum, containing the project's photographs and drawings side by side at a fixed height with page-padding gaps, each image keeping its natural aspect ratio. The strip bleeds to the screen edges, cancelling the page padding with negative margins.

Only one project is visible at a time; inactive projects are absolutely positioned, opacity 0. The active project fades to opacity 1 over 550ms with cubic-bezier(0.55, 0.01, 0.97, 0.42) — observed in the rendered capture. The first project shown on load is chosen at random from the nine touch projects. The bottom navigation bar is fixed, full width, 50px tall (70px from 601px up), white, with a left-pointing chevron at the left edge and a right-pointing chevron at the right edge, each a hairline SVG arrow about 11×17px, padded to a comfortable touch target. Previous wraps from the first project to the last; next wraps from the last to the first. Switching also returns the scroll position to the top. There is no project counter, no dots, no title in the bar, and no swipe gesture recorded — arrows only. The nine touch projects are projects 1–7 from §5 plus the publications and academic sets presented in the same column format; the memorandum is reached through the "_portrait" overlay instead.

Scroll-reveal on touch: credits blocks and text wrappers start at opacity 0 translated 8rem downward, and when they enter the viewport they transition to opacity 1 over 600ms with a 150ms delay (default easing) and transform to none over 900ms with cubic-bezier(0.19, 1, 0.22, 1). This was observed repeatedly in the rendered capture as blocks entered view. The reveal triggers once per element on entry; scrolling back up does not reverse it in any recorded way. Related reveal variants exist in the stylesheet — a plain fade (opacity 600ms, 150ms delay), a scale-up from 0.75 (transform 900ms, 100ms delay, same easing) and a scale-in-up from 0.8 (transform 450ms, cubic-bezier(0.25, 0.46, 0.45, 0.94)) — apply the fade-up variant to credits and text as observed, and the others only where §8A indicates; do not sprinkle reveals decoratively elsewhere.

## §8A Motion Table

Measured rows only. "Rendered" means observed in a live capture of the page at desktop 1440×900 or mobile 390×844; "stylesheet/script" means the value was measured in the homepage's own CSS or JS but the triggering interaction was not exercised in capture. Trust order applied: rendered observation first, then measured CSS, then script literals. Anything not listed here is not recorded and must not be given an invented duration.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---------|---------|--------|----------|-------|--------|--------|
| 1 | Page load | Preloader wordmark | Opacity 0 → 1 | 650ms | 0ms | ease-in-out | Rendered (both viewports) |
| 2 | Page load | White mask over first wordmark part | Left −100% held to 66%, then → 0, uncovering letters | 1500ms | 0ms | ease-in-out | Rendered (both) |
| 3 | Page load | Black bar under wordmark | Slides in from right 100vw to settled offset/width by 60%, holds | 1500ms | 1500ms | ease-in-out | Rendered (both) |
| 4 | Page load | Preloader wordmark | Opacity → 0, ends hidden/non-interactive | 650ms | 2500ms | ease-in-out | Rendered (both) |
| 5 | Page load | Preloader overlay | Opacity → 0, visibility hidden, pointer-events none | 650ms | 3500ms | linear | Rendered (both) |
| 6 | Hover / active | Shelving model shapes | Fill white → black, stroke black → white | 330ms | 0ms | ease-in-out | Rendered (desktop) |
| 7 | Model click | Project cards, in order | Activation staggered per card index | — | 330ms × index | — | Script literal |
| 8 | Card activation | Project card | Scale 0.9 → 1 | 250ms | per row 7 | default (ease) | Stylesheet |
| 9 | Card activation | Project card | Opacity 0 → 1 | 450ms | per row 7 | default (ease) | Stylesheet |
| 10 | Card close / project switch | Project card | Scale 1 → 0.9 | 250ms | 0ms | default (ease) | Stylesheet |
| 11 | Card close / project switch | Project card | Opacity 1 → 0 | 350ms | 0ms | default (ease) | Stylesheet |
| 12 | Scroll into view | Credits / text blocks (touch) | Opacity 0 → 1 | 600ms | 150ms | ease | Rendered (mobile) |
| 13 | Scroll into view | Credits / text blocks (touch) | TranslateY 8rem → 0 | 900ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered (mobile) |
| 14 | Scroll into view | Fade-only reveal variant | Opacity 0 → 1 | 600ms | 150ms | ease | Stylesheet |
| 15 | Scroll into view | Scale-up reveal variant | Scale 0.75 → 1 | 900ms | 100ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| 16 | Scroll into view | Scale-in-up reveal variant | Scale 0.8 → 1 | 450ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Stylesheet |
| 17 | Arrow tap | Touch project column | Opacity 0 → 1 | 550ms | 0ms | cubic-bezier(0.55, 0.01, 0.97, 0.42) | Rendered (mobile) |
| 18 | "_portrait" tap | Portrait overlay wrapper | Opacity 0 → 1 | 300ms | 0ms | ease | Rendered (mobile) |
| 19 | "_portrait" tap | Portrait panel | Opacity 0 → 1, translateY 1rem → 0 | 300ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered (mobile) |
| 20 | Overlay close | Portrait overlay wrapper | Opacity 1 → 0 | 150ms | 0ms | ease | Stylesheet |
| 21 | Overlay close | Portrait panel | Opacity → 0, translateY → 1rem | 150ms | 100ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |

Not recorded, and therefore not to be invented: nav link hover effects; drag movement smoothing or inertia (dragging follows the pointer directly); resize smoothing; "read more" expansion animation (the truncation simply lifts); image strip scroll snapping or momentum tuning beyond native touch scrolling; any page-transition or route animation (there is one page); cursor customisation beyond pointer/resize cursors on models and card edges; sound. The preloader's keyframe easings are ease-in-out per keyframe even though the composite effect reports linear — implement ease-in-out as tabled.

## Responsive

Honest account of what changes and what was verified. The layout switch is capability-driven as much as width-driven. On touch devices at any width, the shelving stage and desktop card scatter are display:none, the touch project column and bottom arrow bar show, the header is in flow with both "_tessell" and "_portrait" visible, and the page scrolls vertically inside the project column. On non-touch devices at 1001px and up, the touch list and arrow bar are display:none, the header is fixed with "_portrait" hidden, the scroll wrapper is overflow hidden, and the whole experience is the fixed shelving stage with scattered cards. Between 601px and 1000px on non-touch devices the presentation is transitional in the stylesheet — header height and nav size scale up, page padding becomes fluid — and the exact point at which the shelving takes over below 1001px on a non-touch narrow window was not separately verified; implement the switch as: touch capability OR width below 1001px gives the stacked layout, otherwise the shelving stage.

Measured size changes: header 60px → 80px at 601px; touch nav bar 50px → 70px at 601px; page padding 20px → fluid → 2.4vw at 1260px; nav type 20px → fluid → 50px cap at 1260px; extra-large type 42px → fluid → 68px cap at 1260px; image strip height 230px → 350px in the 1001–1259px range; preloader wordmark offsets tighten on wide screens (right 10vw → 5vw, bottom 8vw → 3vw); close-cross icons grow from 2rem to 2.4rem at 1260px. Card widths are viewport-relative (25vw images, 35vw text/credits) so the scatter scales with the window; randomised card positions are computed from viewport units at initialisation and recomputed on resize. The mobile presentation was verified in capture at 390×844 (random active project, fade-in, scroll reveals, portrait overlay opening) and the desktop at 1440×900 (preloader, model hover inversion). Intermediate widths and landscape phones were not captured; do not claim pixel fidelity there beyond the measured rules above.

## What does not exist

- No hero section, headline, subheading, call-to-action button or scroll indicator.
- No navigation menu beyond "_tessell" and "_portrait"; no About / Work / Contact pages; no routing.
- No footer, no copyright bar, no social icon row (the handle appears only as text in the portrait overlay).
- No project index, grid, list view, filter, search or sort on desktop — the shelving models are the only index.
- No colour anywhere: no accent, no coloured links, no coloured placeholder art.
- No shadows, no rounded card corners, no borders around cards other than corner ticks.
- No cookie banner or consent UI of any kind.
- No form: no contact form, newsletter signup or enquiry fields. Contact is a mailto link and a phone number as text.
- No video, no audio, no canvas/WebGL scene; the shelving is flat SVG linework.
- No loading spinner or progress bar; the preloader is purely typographic.
- No swipe navigation, dots or counter in the touch layout; arrows only.
- No dark mode or theme toggle.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JS is ideal; a small framework app with the same structure is acceptable). Structure: preloader overlay; header; main containing the touch project list (nine project columns), the shelving stage (inline SVG with fifteen model groups, ten interactive), the desktop project card sets (ten projects, cards absolutely positioned), the touch bottom arrow bar, and the portrait overlay. Behaviour to implement in JS: randomised card placement at init and on resize; model click activating one project at a time with the 330ms-per-card stagger, toggling model active states; per-card close buttons; mouse drag for cards; aspect-preserving resize from right/bottom edges of image cards; "read more" untruncation; portrait overlay open/close including backdrop click; touch project random initial selection and prev/next wrap-around switching with scroll reset; scroll-reveal for credits/text blocks via IntersectionObserver adding the in-view class once. Detect touch capability to choose the layout, combined with the width rule in Responsive. Use CSS custom properties for the four colours, header height, nav height and page padding so the breakpoint changes are single-point edits. Draw the shelving and models as inline SVG with 0.25px strokes; keep model shapes simple isometric volumes. All placeholder media are labelled panels; no external requests of any kind — no webfonts (use a system grotesque stack matching the type character in §1), no image hosts, no CDNs. The page must work opened directly from disk.

## Verify

Check each of these before calling the build done:

1. Load the page fresh: the preloader plays the full sequence — wordmark fades in, mask uncovers the first part late in its 1500ms, black bar settles under the final letters, wordmark fades at 2.5s, overlay gone by about 4.15s — and afterwards clicks pass through to the stage.
2. Desktop: shelving fills the viewport, fifteen models visible, five static. Hovering an interactive model inverts it to black fill over about a third of a second; leaving reverses it.
3. Click a model: its cards appear one by one at roughly 330ms intervals, scaling from 0.9 and fading in, scattered at randomised positions, overlapping the shelving. Click a second model: the first project's cards vanish, the second's scatter in, and only the second model stays black.
4. Drag a card: it follows the pointer exactly. Resize an image card from its right and bottom edges: aspect ratio holds. Close one card with its cross: only that card disappears. Re-click the model: all cards return with the stagger.
5. Text card: description truncates at twelve lines; "read more" expands it fully and the button disappears.
6. Header on desktop shows "_tessell" only; the memorandum model opens the memorandum cards. On a touch device or narrow window, "_portrait" shows and opens the overlay with the 300ms rise-and-fade; close cross and backdrop click dismiss it with the shorter close transition.
7. Touch layout: no shelving anywhere; one project column; a random project on each fresh load; bottom arrows switch projects with the 550ms fade and wrap at both ends; scrolling reveals credits and text blocks rising 8rem into place; the image strip scrolls horizontally and bleeds to the edges.
8. Palette audit: only `#fff`, `#000`, `#f1f1f1`, `#bdbdbd` appear as colours. No shadows, no rounded card corners, no cookie banner, no external requests in the network log.
9. Content audit: every name, place, project and contact detail is the fictional one from this specification; the only email domain is `.example`; placeholder labels are visible on every media panel.
10. Motion audit: every duration and easing in the code matches a row of §8A; nothing animates with an invented timing.
