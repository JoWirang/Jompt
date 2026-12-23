---
title: Prism Harbour Collective
sourceUrl: https://www.videographe.org/
siteType: Editorial
author: tole
tags: artist-run centre, moving image, catalogue, events, monochrome
---
# Prism Harbour Collective

## Role
You are a front-end builder recreating, as a fictionalised replica, the homepage of an artist-run centre devoted to independent moving-image works. Build one polished, self-contained page. Every name, title, person, place, date and line of copy below is invented for this build; keep it invented. Media are labelled placeholder boxes, never external assets.

## Goal
A visitor should immediately understand that artists sit at the centre of the mission, and that the centre works through five activities: circulating works to venues, presenting public programmes, publishing, training, and education. The page must feel like a gallery programme printed at architectural scale: stark black-and-white fields, enormous grotesque type, thin rules, and slow, deliberate panel motion rather than decorative effects.

## Rules
- One page only. No routing, no real catalogue data, no checkout, no accounts.
- Fictional copy only, exactly in the spirit below. Contact details use a `.example` address, for example `hello@prism-harbour.example`.
- No consent or cookie banner of any kind.
- Square corners almost everywhere; do not soften the design with rounded cards or drop shadows.
- Motion timings are specified in the motion table. Use those values; do not invent additional timed effects. Anything marked "not recorded" stays static or uses an instant state change.
- Respect `prefers-reduced-motion`: panel, curtain and menu transitions collapse to instant changes.
- All interactive elements are keyboard reachable, with a visible focus outline offset from the element.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used as flat fields only (no gradients):
- Ink black `#000000` — primary text, dark section fields, button fills.
- Paper white `#FFFFFF` — light section fields, text on black.
- Pale grey `#EBEBEB` — secondary field, the light theme's accent surface.
- Mid grey `#BCBCBC` — muted text and hairlines on dark fields.
- Stone grey `#808080` — muted text on light fields, hover opacity tone.
- Slate grey `#626566` — captions and metadata.
- Near-white `#F9F9F9` — the faintest alternating field.

Themes invert as pairs: a light section is white field, black text, pale-grey secondary surface; a dark section is black field, pale-grey text, white secondary surface. Never introduce a hue; the whole page is achromatic and colour comes only from the placeholder media blocks, which stay neutral grey with a centred label.

Type is a single neutral grotesque sans-serif family throughout, tight letter-spacing on display sizes, normal spacing on body text. Captions may use a plainer grotesque cut of the same character. Measured scale, in rem with fluid display steps between a 420px and a 1200px viewport:
- Display: fluid 48px rising to 72px; a second display step fluid 32px to 60px; a third fluid 24px to 48px.
- Headings: 4.8rem, 6rem and 7.2rem at the largest steps; section headings commonly 2.4rem.
- Body: 1.6rem default, with 1.8rem and 2rem for lead paragraphs.
- Captions and metadata: 1.4rem, dropping to 12px and 10px for the smallest labels.
Line-height is compact on display type (roughly 1.0–1.1) and relaxed on paragraphs (roughly 1.4–1.5). Uppercase is reserved for small labels, buttons and metadata keys; headlines are sentence case.

Layout uses a wide container with generous side margins, a multi-column grid on desktop collapsing to a single column on small screens, and section spacing that lets each field breathe. Hairline rules separate rows; there are no boxed cards with borders.

## §2 Header and full-screen menu
A fixed header sits over the hero. Left: an animated wordmark, a small geometric mark beside the words "Prism Harbour" stacked or inline, drawn as inline SVG strokes so it can redraw on hover. Centre or right, depending on width: a language toggle reading "EN / FR" as plain text buttons, a "Donate" pill-less rectangular button, and a prominent "Menu" button. Header text inverts automatically over dark and light sections so it never disappears.

Clicking "Menu" opens a full-viewport navigation overlay: the panel grows in height from the header line to the full viewport height over 1300ms with the overshoot easing in the motion table, while its contents fade and become visible. Inside, oversized navigation rows — Circulating Works, Programmes, Publications, Training, Education, About, Contact — each a full-width row with a hairline above it, set in display type. A secondary column holds social links (labelled text links, no brand glyphs beyond simple shapes), the contact address `hello@prism-harbour.example`, and the language toggle repeated. The button label switches to "Close"; closing reverses the height animation and hides the panel from pointer and keyboard. Escape also closes it. Hovering a nav row shifts its text colour over 300ms and slides an underline/background fill in from the left; the fill is a flat inverted field, not a gradient.

## §3 Hero — six-panel moving-image carousel
The hero fills the first viewport. Behind/above it, a curtain layer wipes away on load: a full-screen flat field whose clip-path polygon sweeps from covering the viewport to a sliver at one edge over 500ms, revealing the hero beneath. The page itself fades in over 500ms at the same time.

The hero proper is a carousel of six tall panels standing side by side like a strip of frames, each panel a labelled placeholder box ("Still — Harbour Light, 2024") with a title and maker name beneath or overlaid at its foot. On load the panels settle: each transitions max-height and opacity over 1500ms, staggered by position, so the strip appears to unfold. One panel is the active, wider panel; the others are narrower. As the carousel advances (auto-advance cadence: not recorded — provide previous/next buttons and keyboard arrows instead of assuming a timer), panel widths and left margins transition over 1500ms and the incoming panel's inner image is revealed by a clip-path wipe over 1500ms. Keep the strip inside the viewport width; on mobile the panels stack vertically and the same width/margin/opacity transitions apply in the stacked axis.

Above or below the strip, a single mission sentence in lead type: "Prism Harbour is an artist-run centre for the circulation and presentation of independent moving-image works, with artists at the heart of everything we do." A text button "Browse the catalogue" with an arrow sits under it.

## §4 Featured work — triple panel and metadata columns
Below the hero, a featured-work section on the opposite theme field. Three image placeholder panels sit in a row; when the section enters the viewport it gains a revealed state and the grid columns redistribute over 1700ms, the centre panel widening while the side panels narrow. Beside or beneath, the work's title in display type, then metadata in three narrow columns — Maker, Year and duration, Format and sound — each column's items sliding up into place with a transform transition of 1500ms, delayed 150ms, 300ms and 450ms respectively, so the columns cascade. A short synopsis paragraph (two or three invented sentences) and a "View work" underlined text button complete the block. Invent three featured works in this pattern, alternating light and dark fields: "Harbour Light" by Mara Venn (2024, 18 min), "Salt Arithmetic" by Theo Lark (2023, 11 min), "The Mapmaker's Daughter" by Ines Duarte (2025, 26 min).

## §5 Programme and event cards
A "Programmes" section lists upcoming screenings and events as large rows/cards. Each card: a wide placeholder still, an event title in heading type, and a metadata list (date, venue, city) in caption type. Cards have a flat overlay layer behind the text whose background colour and opacity transition over 300ms on hover, inverting the card's field; the metadata list fades with the same 300ms timing. On touch devices the overlay state is simply the resting state — no hover dependency for legibility. Invent four events, for example "Winter Programme: Shorelines" (14 February, North Hall), "Open Screening Night" (28 February, Studio B), "Makers in Conversation" (7 March, Reading Room) and "Spring Retrospective: Early Works" (21 March, North Hall). A "See all programmes" button closes the section. Dates are plain text; no calendar widget.

## §6 Catalogue strip and image fade
A "From the catalogue" strip presents a grid of work cards: placeholder still, title, maker, year. Images fade in over 800ms as they load or enter the viewport — opacity only, no scale. Card hover uses the same 300ms overlay background-colour transition as the event cards, plus a 300ms colour transition on the title link. Six invented works are enough; titles should sound like independent screen works without referencing any real catalogue. A search affordance sits above the grid: a plain text field labelled "Search by keyword" with a square outline and a "Search" button; submitting filters the six cards by title or maker on the client, with an honest "No works match" line when empty.

## §7 Activities, newsletter and footer
An activities section states the five strands as five large numbered rows — 01 Circulation, 02 Programmes, 03 Publications, 04 Training, 05 Education — each row a heading, one sentence, and an arrow link. Rows are separated by hairlines; hover inverts the row field over 300ms. Decorative pseudo-element marks (a small square or rule that grows in width/height over 300ms, and a taller marker that travels over 1000ms with a 150ms delay on alternate rows) may accent the rows; keep them abstract shapes, not icons with meaning.

A newsletter block invites sign-up: heading "The monthly programme, by post", one sentence, an email field and a "Subscribe" button. The header/footer "Newsletter" button opens this as a modal dialog instead: overlay fades, dialog content settles with a 300ms transform transition, a "Close" button and Escape dismiss it, and focus is trapped while open. Submitting shows an inline thank-you message; nothing is sent anywhere.

The footer is a dark field: the wordmark large, columns for main navigation, legal links (Privacy, Terms, Accessibility — plain placeholder links), social text links, the language toggle, a donation prompt with button, and a small-print line with the invented address "12 Quay Street, Port Sable" and `hello@prism-harbour.example`. Footer links use the 300ms colour transition on hover.

A custom cursor accent may be included on fine-pointer devices: a small ring or dot whose inner element fades/scales with a 300ms opacity transition delayed 150ms, growing over links. It must never replace the native cursor's usability and must be absent on touch devices.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Unobserved behaviour is "not recorded" and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Full-screen curtain layer | clip-path polygon wipe revealing hero | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered + stylesheet |
| Page load | Page root | opacity fade-in | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Page load | Hero carousel panels (six) | max-height + opacity settle, staggered by position | 1500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Carousel advance | Hero panels | width + margin-left redistribution | 1500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered (mobile) |
| Carousel advance | Incoming panel inner image | clip-path wipe | 1500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Carousel auto-advance cadence | Hero carousel | automatic rotation interval | not recorded | not recorded | unobserved |
| Scroll into view | Triple-panel feature | grid-template-columns redistribution, centre widens | 1700ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Scroll into view | Work metadata columns | transform slide-up, delays 150ms / 300ms / 450ms | 1500ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Scroll / load | Catalogue and card images | opacity fade-in | 800ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Hover | Event and catalogue cards | overlay background-colour + opacity; metadata opacity | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Hover | Buttons and nav links | colour change; background fill slides in | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered + stylesheet |
| Hover | Small accent marks | width/height growth of pseudo-elements | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Scroll into view | Tall row markers | top + height travel, second marker delayed 150ms | 1000ms | cubic-bezier(0.5, 0, 0, 1) | rendered |
| Click "Menu" | Full-screen navigation | height 0 to full viewport, opacity/visibility toggle | 1300ms | cubic-bezier(0.44, 0, 0, 1.3) | rendered + stylesheet |
| Click "Newsletter" | Modal dialog content | transform settle | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Pointer move / hover | Custom cursor inner element | opacity, delayed 150ms | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered (desktop) |
| Collapsible rows (if used) | Expandable content | max-height | 500ms | ease | stylesheet |
| Button press feedback | Buttons | colour/background/border swap | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | stylesheet |

A 600ms linear infinite spinner exists for loading states in the source evidence; it is a loader artefact, excluded from the design's genuine motion, and should only appear if a real loading state is built. No consent-related motion exists in this build.

## Responsive
Measured breakpoints cluster at 420px, 576px, 768px, 1024px, 1200px, 1440px and above, with the main structural change at 1024px. Implement: below 768px, single column everywhere, hero panels stacked, metadata columns stacked, display type at its fluid minimum, header reduced to wordmark, language toggle and Menu. From 768px to 1023px, two-column card grids and the triple panel stays a row with narrower side panels. At 1024px and above, full multi-column grid, side-by-side hero strip, three metadata columns. At 1440px and above, container margins grow rather than type. Fluid display sizes interpolate between 420px and 1200px viewport widths as specified in §1. The full-screen menu is full-viewport at every size. Honest limit: exact intermediate layouts between breakpoints were not individually verified; keep transitions between layouts clean rather than pixel-matching unobserved states.

## What does not exist
No accounts, login, checkout, ticketing purchase flow, or real catalogue search backend. No comments, no social feed embeds, no map, no chat widget, no consent banner. No colour imagery requirement — placeholders are neutral. No page beyond this homepage; nav links are in-page anchors or inert placeholders. No auto-playing sound. No rounded card system, no shadows, no gradients.

## Build
Single self-contained page, semantic landmarks (header, nav, main, sections with headings, footer), inline SVG wordmark and abstract marks, CSS custom properties for the seven palette values and the two theme pairings, and small vanilla script for: curtain dismissal on load, menu open/close with Escape and focus management, carousel advance with buttons and arrow keys, intersection-observer reveals for the triple panel and metadata columns, image fade-in, catalogue keyword filter, newsletter modal with focus trap, and the optional fine-pointer cursor accent. Placeholder media are divs with an aspect ratio, neutral field, hairline outline and a centred text label naming the invented still. Keep heading order logical; the mission sentence is the page's lead, not a heading substitute.

## Verify
- Palette audit: only the seven listed hex values appear; no other hex, no gradients.
- Type audit: one grotesque family character throughout; display sizes fluid between 420px and 1200px; body at 1.6rem.
- Motion audit: every timed effect matches the motion table's duration and easing; nothing timed exists that is not in the table; reduced-motion collapses them.
- Menu opens to full viewport in 1300ms, closes with button and Escape, traps no focus when closed, and is unreachable by keyboard while hidden.
- Hero shows six panels, advances by button and arrow keys, and stacks cleanly at 390px wide with no horizontal scroll.
- Triple panel redistributes over 1700ms once when scrolled into view; metadata columns cascade at 150/300/450ms delays.
- Card overlays invert over 300ms on hover and remain legible without hover on touch.
- Newsletter modal opens, traps focus, closes with its button and Escape, and confirms inline on submit.
- Catalogue filter matches title and maker, and shows the empty message honestly.
- At 1440px, 1024px, 768px and 390px widths there is no overlap, no clipped display type, and header text stays legible over both themes.
