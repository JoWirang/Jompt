---
title: Tessell Architecture Practice
sourceUrl: https://www.studio-gerosa.it/it
siteType: Real Estate & Architecture
author: agot
tags: architecture, portfolio, slider, minimal, overlay
---

# Tessell Architecture Practice

## Role

You are a senior front-end engineer rebuilding a single-page architecture practice site as a self-contained web page. Work only from this specification. Every name, person, place, project, client, award and publication below is fictional placeholder copy written for the replica; keep it fictional and do not substitute any real studio, person, city or client. Use labelled placeholder blocks wherever photography is described, never hotlink or invent a real image address, and never reproduce a real logo or wordmark.

## Goal

Build one viewport-height homepage for a fictional architecture and engineering practice founded in 1980. The page is almost entirely a full-bleed project slider under a thin acid-yellow header bar, with a one-sentence practice statement above the slider on desktop and a slow black marquee band carrying the same sentence on small screens. A plus button in the header opens a full-screen acid-yellow profile overlay containing the studio story, a services list, two partner biographies, collaborators, former collaborators, press contact, a long awards list and a long publications list. A custom difference-blend cursor replaces the native pointer on hover-capable devices and changes glyph over the left and right slider zones and over links. Motion is deliberately sparse: one global 150ms ease-out transition duration that only two components opt into, instant hover dimming everywhere else, and a 45000ms linear marquee on mobile. Reproduce that restraint exactly; do not add entrance animations, scroll reveals, parallax or smoothing that this specification does not list.

## Rules

- One page only: header, statement band, slider, controls, profile overlay, mobile navigation overlay, contacts overlay, custom cursor. No other routes are built; navigation labels are inert links to fragment targets such as `#selected-work` and `#register`, written so the fragment never ends a sentence.
- All copy is the fictional English copy in this specification. Do not add foreign-language copy, a language switcher that changes content, or any real-world name.
- No currency symbols, no prices, no telephone numbers, no postal codes. The only contact address is the fictional mailbox `studio@tessell.example` and it must never be the final token of a sentence; always follow it with more words or punctuation inside the same sentence.
- Photography is labelled placeholder media: solid muted blocks with a small centred caption naming what the photograph would show, for example `Placeholder photograph — technical offices, long facade`. Keep aspect behaviour identical to real cover imagery.
- The native cursor is hidden only where a fine pointer with hover exists; touch devices keep normal behaviour and never see the custom cursor.
- Every interactive element stays keyboard reachable with a visible focus style, the slider numbers are real buttons, the plus toggle exposes its expanded state, and overlays close with the same toggle and with the Escape key.
- Reduced motion: when the user prefers reduced motion, the marquee stops, slide changes and overlay fades become instant, and no other behaviour changes. The reference capture recorded no reduced-motion rules in its stylesheets, so this fallback is a required addition, labelled as such in the motion table.
- Capture honesty: motion values below were measured from the served stylesheets and scripts and from rendered animation events captured in a headless browser session. Rows that could not be triggered in that session are labelled CSS-measured or JS-measured and must not be described as observed. There was no live human browsing session, no video element anywhere in the served markup, and no scroll-driven animation.

## Replica Specification

## §1 Palette and type

- Page background: `#FEFDFC`, a warm near-white.
- Text: `#000000` pure black. Secondary language and inactive states use black at 50 percent opacity, written as `rgba(0,0,0,.5)` or an opacity of `0.5` on the element.
- Accent: `#F2FF90`, a pale acid yellow-green. It fills the fixed header bar, the profile overlay, the mobile navigation overlay and the contacts overlay. The same value is reused for the about accent token; there is no second accent colour.
- Cursor and slider arrow glyphs: white `#FFFFFF` with `mix-blend-mode: difference`, so they invert over photography and over the yellow bar.
- Typeface: one neo-grotesque sans in two weights only, semibold 600 for body and bold 700 for headings, labels and emphasis. The reference loads two subset font files with `font-display: swap`; in the replica use a system neo-grotesque stack such as `"Helvetica Neue", Arial, sans-serif` at weights 600 and 700, and do not name or load any commercial typeface.
- Base size: the root declares 16px, then the same root rule sets the root font size to the 20px line-height token, so the rendered base is 20px with a 20px line height at weight 600. Reproduce the effect, not the accident: body text 20px/20px weight 600 is too large for dense lists, so follow the token sizes actually applied per component below and keep the root at 16px. Component sizes: standard bold text 16px/20px weight 700; small text 10px/12px weight 600; small bold 10px/12px weight 700. Headings are not larger than body text; hierarchy comes from weight, uppercase small labels and grid position, never from display sizes.
- Header title and footer text are uppercase. Section titles inside the overlay are 10px/12px uppercase weight 600. Award years are the same small uppercase style.
- Grid: 8 columns on small screens, 12 columns above 700px, gap `0.25rem` (4px). Side padding `1rem` (16px), rising to `1.25rem` (20px) above 700px. Body top padding `2rem` (32px) clears the fixed header.
- No border radius anywhere, no shadows, no gradients. Rules and dividers, where needed, are 1px black lines or simply whitespace.

## §2 Fixed header bar

The header is fixed to the top edge, full width, z-index 10000, background `#F2FF90`, padding `0.5rem` vertical and side padding horizontal, laid out on the shared grid. On small screens the areas are eight columns: the title spans five and the button group spans three. Above 700px the title spans eight columns, one column is empty, and the button group spans three. Above 800px the title spans four, the menu spans four, three columns are empty and the button sits in the last column.

Left: the practice name as an uppercase bold 16px/20px heading inside a home link, left aligned, text `TESSELL`. Hovering the home link drops its opacity to `0.5` instantly, with no transition, because the global transition property is `none` and this link does not opt in.

Centre, only above 800px: a horizontal menu with two bold 16px links, `Selected work` and `Register`, distributed with space-around. When any menu link is hovered, every non-hovered menu link dims to opacity `0.5` instantly; the hovered link stays at full opacity. Below 801px the desktop menu is not displayed at all.

Right: a button group aligned to the end containing one square 16px by 16px borderless button holding a plus glyph drawn as two 2px black strokes in a 20 by 20 view box, horizontal line through the middle and vertical line through the middle. Hovering it dims it to opacity `0.5` instantly. Clicking it toggles the profile overlay on desktop and the mobile navigation overlay at widths below 800px. While the profile overlay is open the header background becomes transparent, the desktop menu fades to opacity 0 with pointer events removed, and the plus rotates 45 degrees into a cross. While the mobile navigation is open the header background becomes transparent and the plus rotates minus 45 degrees. Both rotations are instant state changes with no transition property, so they snap rather than spin; reproduce the snap.

A back button exists in the markup for small screens and is displayed only below 801px while the profile or contacts overlay is open; it closes both overlays.

## §3 Statement band and mobile marquee

Directly under the header, the statement occupies the left seven of twelve columns on desktop, padding `0.5rem` vertical and side padding horizontal, bold 16px/20px text: `Since 1980 the practice has designed and supervised architecture and engineering works in the public and private sectors, in particular buildings for education, industrial production, offices and housing.` The sentence appears twice in the markup; the duplicate is marked aria-hidden and is hidden above 800px.

At widths of 800px and below the band becomes a black strip with near-white text, no wrapping, overflow hidden, flex row with a `1ch` gap, and each of the two sentence copies sits in its own block that runs the marquee animation: translateX from `0` to `-100%`, duration 45000ms, linear easing, infinite iterations. The two copies chase each other so the sentence scrolls continuously. This is the only keyframe animation on the page. Under reduced motion the animation is removed and the sentence is shown once, wrapped, on the black strip.

## §4 Full-bleed project slider

The slider fills the remaining viewport height below the statement and controls. On desktop the home grid rows are `auto 1fr`: statement and controls share the first row, statement in columns one to seven and controls in the last five columns, and the slider spans all twelve columns in the second row. On small screens the rows are `auto auto 1fr`: statement, then controls, then slider, each full width.

Four slides are stacked absolutely over the whole slider area. Each slide is a link wrapping one cover placeholder photograph with `object-fit: cover` behaviour, centred, pointer events disabled on the image itself. Only the active slide has opacity 1 and receives pointer events; inactive slides have opacity 0 and pointer events none. Changing the active slide crossfades opacity over 150ms with ease-out and 0ms delay, the outgoing and incoming slides animating simultaneously. There is no sliding, scaling, Ken Burns drift or autoplay; the slider never advances on its own.

The four fictional slides, in order, with the title shown in the controls and the placeholder caption: one, `Technical offices for a kitchen maker`, placeholder photograph of a long low office facade with a continuous ribbon window; two, `House in the hills`, placeholder photograph of a pale masonry house among trees; three, `Logistics depot`, placeholder photograph of a large flat-roofed warehouse with a loading yard; four, `Primary school`, placeholder photograph of a brick school courtyard. Slide links point to fragment targets such as `#project-one` and are inert in the replica.

Invisible previous and next buttons overlay the slider on hover-capable devices only: a flex row across the slider area, z-index 9000, pointer events none on the container and all on the buttons, each button 25vw wide and full height, borderless and transparent, previous on the left and next on the right. On touch devices these buttons are not displayed; instead horizontal swipe left advances and swipe right goes back, using a touch gesture recogniser equivalent to the reference swipe handling. Wrapping is cyclic: next from the fourth slide returns to the first, previous from the first goes to the fourth. The reference script has an indexing quirk where pressing next after jumping by number can land on an unexpected slide; do not reproduce the quirk, keep the index always in sync with the visible slide.

## §5 Slider controls

Controls sit at the end of the first grid row on desktop, right aligned, padding `0.5rem` vertical and side padding horizontal. The current project title is bold 16px/20px, right aligned, and updates instantly when the slide changes. Below it, with a `0.5rem` top margin on desktop, a flex row of four number buttons `1` to `4`, gap 4px, right aligned, bold text, borderless. The active number is opacity 1 and inactive numbers are opacity `0.5`; the change is instant with no transition. Clicking a number jumps straight to that slide with the same 150ms ease-out opacity crossfade. On small screens the controls become a full-width flex row with space-between, title left and numbers right, aligned to the start.

## §6 Profile overlay

The profile overlay is fixed over the whole viewport, z-index 9999, background `#F2FF90`, padding `3rem` top and side padding on the other sides, grid on the shared columns, overflow auto, hidden by default with display none and pointer events none. Opening it switches display to grid and pointer events to all in the same frame; there is no fade, slide or scale on the overlay itself. While it is open the page behind cannot scroll.

Content occupies eight columns on small screens; above 700px content spans eight columns and a contacts column spans the last four. Inside, sections stack in one column with a `5rem` row gap and `33vh` bottom padding; above 1100px the content becomes two columns. Each section title is 10px/12px uppercase weight 600. Body copy is bold 16px/20px with a maximum measure of 60ch and `1em` space between paragraphs. Strong lead-ins inside the copy render as 10px/12px uppercase.

Sections in order, with fictional copy. `Studio`: two paragraphs stating that since 1980, with many years of experience in the design and supervision of engineering and architecture works, the practice works in public and private building, from complex buildings and structures to interior fittings, coordinating the disciplines that contribute to a project for a quality product tailored to the client; and that it relies on trusted, qualified collaborators and consultants to integrate increasingly specific skills, developing professional synergies from the first design phases through to construction and final inspection.

`Services`: a plain list of fifteen items, each on its own line in bold text: residential, tertiary, commercial and industrial building design; public and sports building design; infrastructure and network works design; structural works design; urban plans, masterplans and public spaces; interior spaces and bespoke furniture; restoration and conservation; works supervision; estimates and accounting; structural testing and inspection; technical-administrative testing; instrumental and topographic surveys; cadastral procedures; safety coordination; fire prevention.

Two partner sections, each with a portrait placeholder that is hidden until the section title is hovered on screens above 700px, when it appears absolutely positioned at the top of the section, maximum width 15rem, pointer events none, z-index 100, appearing instantly with no fade. Partner one, `Elena Vardi`: born in a fictional hill town in 1946, engineer and architect, graduated with honours in 1970, a decade directing public works for a fictional municipality, founded the practice in 1980 specialising in school building, town planning and land protection, later chaired a fictional water-services consortium and a provincial engineers order, and sat on architecture competition juries. Partner two, `Marco Vardi`: born in 1978, graduated with honours in architecture in 2003, tutor and co-supervisor in urban design for a decade, joined the practice in 2003 working on school, residential and industrial projects with attention to environmental context and interdisciplinary coordination, and served on a fictional provincial architects council from 2020 to 2024. Each biography ends with a fictional mailbox line such as `elena@tessell.example` followed by further words in the same sentence so the address never ends the sentence.

`Collaborators`: four fictional names, one per line. `Have worked with us`: sixteen fictional names, one per line. `Press`: one fictional press contact name and a fictional mailbox written mid-sentence. `Awards`: about twenty rows from 2025 back to 1999, each row a small uppercase year above a bold title line, margin top `0.5rem`, covering honourable mentions, popular jury prizes, first prizes for a fire station, a university teaching building, a lakeside redevelopment, a nursery school, a town square, a car park, an urban park and a historic centre, plus second prizes and selections; every awarding body and place is fictional. `Publications`: about thirty-five rows from 2025 back to 1984, each row a small uppercase date above a bold citation naming a fictional journal, a fictional project and a page range; a few rows are links and a few carry a thumbnail placeholder, maximum width 10rem, absolutely positioned below the row, hidden until the row is hovered, then shown instantly with pointer events none.

The contacts column above 700px is sticky at the top and repeats the fictional mailbox mid-sentence, the fictional street address `14 Weaver Lane` and the fictional town `Castelnuovo` with no postal code and no telephone number. A language row shows `IT - EN` as inert small text with the inactive option at 50 percent black; it changes nothing. An overlay footer row, sticky near the bottom, small uppercase, space-between, holds `Privacy policy` and `Website by Atelier North`, both inert. Below 701px the contacts column, language row and overlay footer are hidden.

## §7 Mobile navigation and contacts overlays

Below 801px the plus button opens the mobile navigation overlay instead of the profile: fixed full screen, z-index 9999, background `#F2FF90`, padding `2rem` top, side padding, `0.5rem` bottom, grid rows `1fr 1fr 1fr auto` with areas for navigation and languages, then contacts, then footer. It starts at opacity 0 with pointer events none and fades to opacity 1 with pointer events all over 150ms ease-out with 0ms delay, because it is the second component that opts into the global transition by declaring transition-property opacity. Closing reverses the same 150ms ease-out fade. Above 800px this overlay is never displayed.

Inside: a vertical menu with 0.25rem gaps, bold 16px items `Selected work`, `Register`, `Profile` and `Contacts`, the last two being buttons that open the profile and contacts overlays respectively; a right-aligned small language row `IT - EN`; a contacts block aligned to the end in small uppercase text with the fictional mailbox mid-sentence and the fictional address; and a small uppercase footer row with `Privacy policy` left and `Website by Atelier North` right.

The contacts overlay is fixed full screen, z-index 9999, background `#F2FF90` with a 10px backdrop blur, padding `3rem` top and side padding, hidden by default. It is reachable only at widths of 800px and below, where opening it switches display to block instantly; above 800px it is always display none. Its content is the same fictional contact block as the overlay contacts column. A back button closes it.

## §8 Custom cursor

On devices with hover, the native cursor is suppressed everywhere with `cursor: none` on all elements, and a fixed custom cursor sits at the top-left origin, z-index 999999, pointer events none, mix-blend-mode difference, initially centred at 50 percent and 50 percent before the first mouse move. It contains four white 22px by 22px glyphs, of which exactly one is shown: an up arrow by default, a left arrow while the pointer is over the previous-slide zone, a right arrow over the next-slide zone, and a link glyph over links, buttons and labels. The cursor follows the pointer instantly on every mousemove with no easing, lag or trailing; its top and left are set directly from the pointer coordinates, offset by minus 9px on both axes over links and minus 5px otherwise. Glyph switching is instant. On touch devices the cursor element is display none and the native behaviour is untouched. Keyboard users are unaffected. This behaviour was read from the served script; treat the offsets as JS-measured.

## §8A Motion Table

Trust order used for this table: rendered animation events captured in a headless browser session first, then CSS-measured declarations, then JS-measured script values. Rendered easing matched declared easing in every triggered row. The global transition tokens are duration 150ms, delay 0ms, timing ease-out, property none; only components that declare a transition-property animate, everything else changes instantly. No animation library is used; the only script dependencies are a touch swipe recogniser and plain class toggling. A free alternative for the swipe recogniser is native pointer events with a horizontal distance threshold, which needs no library at all. Library column below therefore reads none, with the free alternative named where a recogniser is involved.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Click next zone, previous zone, number button, or horizontal swipe | Incoming slide opacity | 0 to 1 | 150ms, delay 0ms | ease-out | None, page does not scroll | None; free alternative native pointer events for swipe | Instant change | CDP-rendered, six transition events across three changes |
| 2 | Same slide change | Outgoing slide opacity | 1 to 0 | 150ms, delay 0ms | ease-out | None | None | Instant change | CDP-rendered |
| 3 | Page load at width 800px or below | Statement marquee blocks, transform translateX | 0 to -100 percent, looping | 45000ms, delay 0ms, infinite | linear | None | None | Animation removed, static wrapped sentence | CDP-rendered on mobile emulation, two animation events |
| 4 | Plus button below 800px | Mobile navigation overlay opacity | 0 to 1, and 1 to 0 on close | 150ms, delay 0ms | ease-out | Page scroll locked while open | None | Instant | CDP-rendered on mobile emulation |
| 5 | Plus button above 800px | Profile overlay display and pointer events | none to grid, none to all | 0ms instant | Not applicable | Background scroll locked while open | None | Same instant change | CSS-measured, overlay opened in session with no animation event |
| 6 | Profile or mobile navigation opens | Header background, desktop menu opacity, plus glyph rotation | Yellow to transparent, opacity 1 to 0, rotate 0 to 45deg or 0 to -45deg | 0ms instant, no transition-property declared | Not applicable | None | None | Same instant change | CSS-measured |
| 7 | Hover home link, plus button, footer links, filter labels | Opacity | 1 to 0.5, labels 0.5 to 1 | 0ms instant | Not applicable | None | None | Same | CSS-measured |
| 8 | Hover one desktop menu link | Non-hovered menu links opacity | 1 to 0.5 | 0ms instant | Not applicable | None | None | Same | CSS-measured |
| 9 | Slide change | Slider title text and number opacities | Old title to new title, active number 0.5 to 1 | 0ms instant | Not applicable | None | None | Same | CSS-measured and JS-measured |
| 10 | Hover overlay section title or publication row above 700px | Portrait or thumbnail placeholder display | none to block | 0ms instant | Not applicable | Overlay scrolls independently | None | Same, still hover-only with a focus equivalent | CSS-measured |
| 11 | Mousemove on hover-capable device | Custom cursor top and left, glyph visibility | Previous pointer position to current, offset -9px over links and -5px otherwise | 0ms, follows every event | Not applicable | None | None | Cursor still follows; no motion to reduce | JS-measured |
| 12 | Contacts button below 801px | Contacts overlay display | none to block | 0ms instant | Not applicable | Overlay scrolls independently | None | Same | CSS-measured, not triggered in session |

Filled rows with a measured non-zero duration: rows 1 to 4. Every other row is a deliberate instant state change; do not soften them with added transitions.

## Responsive

- Above 1100px: overlay content in two columns; statement and controls share the first row; twelve-column grid.
- 801px to 1100px: overlay content one column with sticky contacts column; desktop menu visible; slider zones active on hover devices.
- 701px to 800px: twelve-column grid and wider side padding, but the desktop menu is hidden, the statement becomes the black marquee strip, the plus opens the mobile navigation overlay, and the contacts overlay becomes reachable.
- 700px and below: eight-column grid, 16px side padding, overlay contacts column, language row and overlay footer hidden, controls become a space-between row, statement marquee continues.
- Hover none at any width: custom cursor hidden, invisible slider zone buttons hidden, swipe and number buttons remain the slide controls, hover-only portrait and thumbnail reveals get a tap or focus equivalent.
- The homepage itself never scrolls vertically at desktop sizes; only overlays scroll. On small screens the slider still fills the remaining height and the page height equals the viewport height.

## What does not exist

No hero headline larger than body text, no logo image, no video, no autoplay, no carousel dots beyond the four numbers, no scroll indicator, no parallax, no scroll-triggered reveal, no smooth scrolling, no page transition, no loader or preloader, no cookie banner in the captured markup, no newsletter form, no contact form, no map, no social icons, no search, no dark mode, no border radius, no shadows, no gradients, no second accent colour, and no footer on the homepage itself. The awards and publications lists exist only inside the profile overlay. Do not invent any of these.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main containing the statement and slider, section elements for the overlays, and buttons for every control. Keep the global transition tokens exactly as specified, duration 150ms, delay 0ms, timing ease-out, property none, and opt in only the slide opacity and the mobile navigation opacity. Implement the slider with an index, cyclic next and previous, number buttons that stay in sync, swipe left and right on touch, and arrow-key support when the slider region is focused. Implement the plus toggle with expanded state, Escape to close, scroll locking while any overlay is open, and focus returning to the toggle on close. Implement the custom cursor only under a hover and fine-pointer media query, updating position on mousemove with the specified offsets and glyph rules. Use labelled placeholder blocks for all photography and portraits. Keep every fictional name and sentence from this specification and add nothing real.

## Verify

Check that the header is acid yellow `#F2FF90` with an uppercase bold wordmark, two centre links above 800px and a plus button that snaps into a cross; that the statement sits left of the controls on desktop and becomes a black 45000ms linear marquee at 800px and below; that four slides crossfade opacity over exactly 150ms ease-out with no autoplay and no transform; that numbers, zones, swipe and arrow keys all change the slide and the title together; that the profile overlay opens instantly with studio, services, two partners, collaborators, awards and publications sections and locks background scroll; that the mobile navigation fades over 150ms ease-out below 800px; that hover dimming is instant everywhere; that the custom cursor follows with difference blend and correct glyphs on hover devices and never appears on touch; that reduced motion stops the marquee and makes fades instant; and that no real name, place, client, currency symbol, telephone number or unlabelled image appears anywhere.
