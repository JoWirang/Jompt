---
title: Ember Commons Foundation
sourceUrl: https://tuxkarma.co/
siteType: Nonprofit
author: tole
tags: foundation, community projects, social justice, creative studio, donation
---

# Ember Commons Foundation

## Role

You are a front-end developer and interaction designer rebuilding a single-page nonprofit foundation website as a faithful, self-contained replica. The page belongs to a fictional creative foundation that pairs design teams with local communities. Reproduce the layout system, the pill-button language, the project modules, the full-screen overlay panels, and the measured motion timings exactly as specified below. All brand names, project names, people, and copy in this specification are fictional and must be used as written.

## Goal

Build one long, dark, editorial page that opens with a brief white intro layer, presents a giant wordmark hero with a two-line mission statement, then stacks four large community project modules, each with a sticky status rail (project state, a thin progress bar with a percentage, and Participate / Share / Give pill actions) beside oversized media and a short story. After the projects, a full-height centred section offers three numbered ways to get involved, followed by a minimal footer. Five full-screen overlays (Share, Project idea, Volunteer, Donate, Contact) slide up over a blurred backdrop and contain simple forms with thank-you states. The overall feeling is bold, poster-like, and playful: near-black ground, white pill buttons that shuffle sideways on hover, huge display type, a purple-to-pink gradient wash behind sections, and a fine film-grain noise layer over imagery.

## Rules

- Use only the fictional names and copy given here; do not invent additional brands, sponsors, or real organisations.
- Colours: use only the seven measured hex values listed in §1. Do not add new hex colours anywhere; tints and shades must come from opacity of those values.
- Type: describe and implement type by character only (a heavy condensed display face, a light editorial serif for labels, a neutral grotesque sans for body). Do not load or name any proprietary font.
- Media: every photograph or video is a labelled placeholder box (for example "Placeholder — project photograph, portrait crowd scene") with a subtle gradient or flat fill from the palette; never hotlink real imagery.
- Links and email addresses must use the `.example` domain only, for example `hello@embercommons.example` and `https://embercommons.example/projects`.
- Do not build a cookie banner, consent bar, or privacy notice of any kind.
- Motion timings in §8A are measured values; reproduce them as written and do not invent additional durations for effects marked "not recorded".
- Keep the page fully responsive with the breakpoints in the Responsive section; the mobile layout is a single column with the status rail stacked above the media.
- Buttons are real `<button>` or `<a>` elements with visible focus states; overlays trap focus while open and close with Escape.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Ink black `#181818` — page background, text on white pills, borders, progress track outline.
- White `#fff` — pill button fills, overlay panels, text on dark sections, footer text.
- Electric violet `#4021ff` — the large call-to-action hover fill and small accent marks.
- Deep plum `#65447f` — the dark end of the section gradient wash.
- Rose mauve `#c65d8b` — intro-layer text colour and the middle of the gradient wash.
- Hot pink `#ff5e8b` — the bright end of the gradient wash and progress fill highlights.
- Pure black `#000` — hover text on inverted footer links only.

The gradient wash runs diagonally from deep plum through rose mauve to hot pink, passing through many intermediate stops so it reads as a smooth dusk sky rather than banded stripes. It sits behind the hero-to-projects transition and behind the "ways to get involved" section, partially covered by the ink-black page ground so only a glowing band shows between modules. A film-grain noise texture (a 134px repeating tile at about 35% opacity) is layered over media blocks and gradient areas to soften them.

Type system, by character:

- Display face: a heavy, tight, slightly condensed grotesque used for the giant wordmark and oversized section words. Fluid size `clamp(125px, 20.833vw, 400px)`, line-height 1 (0.8 in the project header variant), letter-spacing −0.02em, weight 400 (the face itself is bold in character).
- Editorial serif: a light, elegant serif with high stroke contrast, used uppercase for small section labels and for the very large outlined call-to-action buttons. Label size `clamp(24px, 2.083vw, 40px)`, line-height 1, weight 300. Large button size `clamp(50px, 3.472vw, 66.667px)` with line-height 2.
- Grotesque sans: a neutral neo-grotesque for body copy, buttons, and form fields. Body size `clamp(18px, 1.389vw, 26.667px)`, line-height 1.5, weight 400; fixed at 18px on small screens.
- Project titles use the grotesque at `clamp(28px, 2.778vw, 53.333px)`, line-height 1.
- The large intro statement ("gros paragraph") uses the grotesque at the same `clamp(28px, 2.778vw, 53.333px)` scale, line-height 1.

Layout constants: a 12-column fluid grid with a 5px gutter; the wrapper is `calc(100vw − 10px)` wide, so the page has only a 5px margin at each edge. Standard padding is 30px, small padding 25px. Corner radius is 25px on cards and panels, and pill buttons use `clamp(25px, 1.736vw, 33.333px)` so they stay fully rounded at every size. Pill buttons are `clamp(44px, 3.472vw, 66.667px)` tall. Full-height sections are 100vh (100svh on mobile for the hero).

## §2 Intro layer

On first load a fixed white layer covers the viewport (highest stacking order) with rose-mauve text. Inside, a row offset from the left by two grid columns plus a gutter holds a short mission sentence in the grotesque at body size, line-height 1.1, next to a narrow column (two grid columns, minimum 234px) containing a circular ring graphic about 300px wide. The text block starts translated down by roughly half the viewport height minus the standard padding, at opacity 0, and settles into place; the exact duration of this entrance was not recorded, so implement it as a gentle rise-and-fade and do not claim a measured timing. A round button in the header area dismisses the layer; once dismissed it is removed from display entirely and the page beneath is revealed. On mobile the offset padding collapses to zero and the columns stack.

## §3 Fixed header

The header is fixed to the top of the viewport, above page content but below overlays, with a 5px page margin. It is a space-between flex row of pill buttons. From left to right:

- A wordmark pill linking home (`https://embercommons.example/`), containing a small placeholder logo mark.
- A "Projects" pill that scrolls to the active projects section, with a submenu.
- A "The foundation" pill whose hover submenu lists "Our mission", "Our approach", and "FAQ" as stacked pills.
- "Contact" and "Participate" pills that open the corresponding overlays; "Participate" has a submenu with "A project idea?" and "Want to help?".
- A "Give" pill linking to the donation overlay.
- A language toggle showing "EN" and "FR" as two small pills; switching language is decorative in this replica.

Submenus are hidden by visibility; on hover of the parent they become visible and each item fades from opacity 0 to 1 with the staggered 100ms timing in §8A. Submenu items are one pill-height tall with a 5px gap between them, offset below the header by roughly one pill height plus 5px. At widths of 900px and below, submenus become permanently visible, wrap in a row, and their pills gain a 1px ink border; at 767px and below submenu pills are 44px tall.

Every pill button has the same internal anatomy: a white rounded label segment filling the button, with the label text padded 25px from the left, and a white rounded icon segment absolutely positioned at the right edge holding a small arrow glyph, about `calc(3.47vw + 10px)` wide. On hover the label segment slides left by one icon width plus the gutter while the label text inside slides right by the same amount, so the text appears to stay in place while the white capsule shuffles beneath it, and the icon segment nudges 10px right. This shuffle is the signature micro-interaction of the site; timings are in §8A.

## §4 Hero

The hero is a full-viewport-height (100vh, 100svh on mobile) flex section centring its content, pulled up slightly by a negative bottom margin of one small padding. In the centre sits the foundation wordmark as a large graphic, 300px wide on desktop, shrinking to four grid columns minus padding (maximum 300px) on mobile, with a 100px top margin on small screens. Directly associated with the hero is the mission statement in two lines of large grotesque type: "Our creative teams join forces with local communities" / "for social, racial, and climate justice." A small "Active projects" label in the uppercase editorial serif introduces the project list below. Behind the hero the gradient wash and grain layer are visible at the edges, and the ink-black ground dominates.

## §5 Project modules

Four project modules stack vertically with a 5px gap between consecutive modules. Each module is a two-part row on desktop:

- Left rail (sticky, three grid columns wide, sticking at a 5px top offset): an asterisk-like marker, the section label in uppercase editorial serif with a 28px top margin, then a status block. The status block shows "Project status", the state ("In progress" or "Completed"), a progress bar, and the percentage. The progress bar is 20px tall with a 1px ink border, a filled portion proportional to the percentage (50% or 100%), and thin 1px end ticks. Below the status, three full-width pill buttons stack with 5px gaps: "Participate" (opens the volunteer overlay), "Share" (opens the share overlay), and "Give" (opens the donation overlay). The status block can expand: collapsed it is one pill-height tall; expanded it grows to 308px with a white background, using the 300ms height timing in §8A.
- Right column (the remaining width): a large media placeholder box with 25px rounded corners and the grain overlay, a project title in the grotesque at project-title scale with a 30px top margin, a short excerpt paragraph, a "Discover" pill link, and, where applicable, a row of category tags in small type (for example "Environment, Culture, Art, Design" or "Diversity and Equity").

The four fictional projects, in order:

1. "Safe Passage Partnership — defending the rights of queer and trans neighbours" — status In progress, 50%. Excerpt: "In uncertain times, bold gestures matter. That is the spirit of our partnership with a fictional safe-passage network that helps LGBTQIA+ people reach safety, wherever they are." Media placeholder: "Placeholder — portrait photograph of two people embracing at a community centre".
2. "The Break-the-Feed Ball — a night of ballroom brilliance" — status Completed, 100%, tags "Environment, Culture, Art, Design". Excerpt: "Born within the LGBTQIA+ community, the foundation spotlights the magnificent ballroom scene and sponsors a fictional celebration of voguing, fashion, and chosen family." Media placeholder: "Placeholder — runway photograph with dramatic stage lighting".
3. "Endless Matter — when plastic waste becomes design" — status Completed, 100%, tags "Environment, Culture, Art, Design". Excerpt: "Can art bring a little optimism to the environmental crisis? For three weeks a fictional design studio takes over a neighbourhood café to turn discarded plastic into furniture and objects." Media placeholder: "Placeholder — colourful recycled-plastic stools in a café interior".
4. "Bright Leaders — by and for the Black leaders of tomorrow" — status Completed, 100%, tags "Diversity and Equity". Excerpt: "By developing the strategy and visual identity of a fictional leadership programme, the foundation supports the fight against the systemic barriers that keep Black professionals out of executive roles." Media placeholder: "Placeholder — group portrait of young professionals in a bright studio".

Between modules, thin "glitch" divider strips appear: narrow bands where the gradient wash and a sliced, offset copy of the imagery show through, separated by the 5px gutter. Implement these as decorative 24–48px tall strips with horizontally offset gradient slices; their animation timing was not recorded.

## §6 Ways to get involved

After the last project, a full-height section centres its content over the gradient wash, text in white. A large statement reads "There are plenty of ways to get involved with Ember." Beneath it, three numbered rows, each a wide outlined pill (1px ink border, 25px radius, full width) in the light editorial serif at large-button scale: "01 — A project idea?", "02 — Want to help?", "03 — Make a donation". Each row's label sits in a clipped window; on hover the label rolls upward by 100% to reveal a duplicate beneath it, and the pill fills with electric violet `#4021ff` with white text (150ms, see §8A). Clicking a row opens the matching overlay. Below the rows, a "See the projects" pill scrolls back to the project list, and a "The foundation" pill links to `https://embercommons.example/mission`.

## §7 Footer

The footer sits 246px below the preceding section on desktop (125px on mobile, with 35px bottom padding), text in white with a lighten blend mode so it glows over the gradient. It contains a "Share the love" label, social pills for three fictional profiles plus Email (all pointing to `https://embercommons.example/share` or `mailto:hello@embercommons.example`), a copyright line "Copyright © Ember Commons 2026", and a credit line "Website by Ember Studio". Footer pills are white with ink text; on hover, footer text links invert to a white background with pure-black or ink text. The footer is hidden while a project detail transition state is active; in this single-page replica it is always visible at the end of the page.

## §8 Overlays and forms

Five overlays share one mechanism. Each is a fixed full-viewport panel, initially `display: none` and translated down 100%. A separate backdrop layer applies a 10px backdrop blur and also starts translated down 100%, ignoring pointer events. When opened, the backdrop and panel slide up to cover the screen; the panel's inner content starts translated up −90% relative to the panel so the white sheet appears to unfold as it arrives. The exact slide duration was not recorded in the rendered capture; implement a smooth ease-out slide and do not present an invented millisecond value as measured. The top of the panel is a white bar with standard padding holding the overlay title in the editorial serif and a round close button at the right. The body splits into two halves (each `calc(50% − 2.5px)` wide, full height): the left half is a clickable media/gradient area with a placeholder image, the right half holds the form or links. On mobile the halves stack.

The five overlays:

- Share: title "Share the love", four large rows labelled with fictional network names and "Email", each row inverting on hover.
- Project idea: heading "A project idea?", copy "Good ideas grow everywhere. If you have one in mind and think we could move things forward together, get in touch.", a link "See eligible topics" to `https://embercommons.example/faq`, and fields Name, Email, Your foundation, and a message area, with a "Send" pill. On submit, show "Message sent!" and "Thank you! We will get back to you as soon as possible." plus an "Another project idea?" reset action.
- Volunteer: heading "Want to help?", copy "We believe we go further together. If you have the desire and the time to lend a hand, let us talk.", fields Name, Email, a project select listing the four fictional project titles (a custom select with a triangle indicator that rotates with the 400ms timing in §8A), and Message. Thank-you state mirrors the idea form.
- Donate: heading "Make a donation", copy "Thank you for your support!", a placeholder box labelled "Placeholder — donation form widget", and a thank-you state with a "Make another donation?" action.
- Contact: heading "Contact", copy "Want to chat? We would love that; we are not far away.", fields Name, Email, Message, "Send" pill, and the same thank-you state.

Form fields are large, borderless except for a bottom rule, set in the grotesque at body size, with labels above each field. The custom select's dropdown list items fade/slide with the same 100ms staggered opacity pattern as header submenus where applicable; if unsure, mark that detail as not recorded rather than inventing a value.

## §8A Motion Table

Evidence note: motion was reconciled from a rendered desktop capture (1440×900) plus measured stylesheet values. The desktop capture recorded 112 raw animation events, of which 66 were genuine started transitions (all CSS transitions; 46 were cancellations). No consent, loader, spinner, or skeleton artifacts were present in the genuine count, and none are replicated. The mobile capture (390×844) timed out before producing data, so mobile motion is not recorded and must not be invented; responsive behaviour below is inferred from stylesheet breakpoints. One intro-gate control (an empty circular element) was activated during capture; no cookie or consent control was clicked, and the click-target audit for generic buttons was empty.

| Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|
| Hover on header parent pill | Submenu items (1st–4th) | Opacity 0 → 1, staggered | 100ms | 50ms / 100ms / 150ms / 200ms by position | ease | Rendered capture (15 started opacity transitions) and stylesheet |
| Hover on any pill button | Label capsule segment | Slides left by icon width + 5px gutter | 150ms | 0ms | ease | Rendered capture (transform transitions) and stylesheet |
| Hover on any pill button | Label text inside capsule | Slides right by icon width + 5px gutter, cancelling the capsule move | 150ms | 0ms | ease | Rendered capture and stylesheet |
| Hover on any pill button | Icon segment | Nudges 10px right | 150ms | 0ms | ease | Rendered capture and stylesheet |
| Hover on large outlined row (§6) | Row label in clipped window | Rolls up 100% to reveal duplicate label; fill becomes electric violet | 150ms | 0ms | ease (default; no easing declared) | Stylesheet |
| Expand/collapse status block | Status container | Height grows from pill-height to 308px; background switches to white | 300ms height; background 0ms after 300ms delay when collapsing, 0ms delay when expanding | see effect | ease (default) | Stylesheet |
| State change inside status block | Inner buttons and status text | Opacity/transform settle | 300ms | 0ms | ease (default) | Stylesheet |
| Hover on previous/next arrows (project media) | Arrow glyph layers | Two stacked layers slide horizontally by 100% in opposite directions | 400ms | 0ms | ease (default) | Stylesheet |
| Open custom select | Triangle indicator | Rotates to point up | 400ms | 0ms | ease (default) | Stylesheet |
| Page load | Intro layer text block | Rises from half-viewport offset, fades in | not recorded | not recorded | not recorded | Stylesheet start state only |
| Open/close overlay | Backdrop blur layer and panel | Slide up from translateY(100%); inner sheet from translateY(−90%) | not recorded | not recorded | not recorded | Stylesheet start states only |
| Scroll | Gradient wash, glitch strips, media parallax (media pre-scaled 1.1) | Parallax drift | not recorded | not recorded | not recorded | Stylesheet start states only |
| Scroll | Project modules entering viewport | Reveal | not recorded | not recorded | not recorded | Not observed in capture |

Script-driven animation is present on the page (a timeline/scroll-trigger library is bundled), but its per-effect durations could not be attributed to specific elements from the available evidence, so no script timings are claimed above. Zero-duration transitions (9 started events at 0ms) correspond to instant background swaps in the status block and are included in the genuine count.

## Responsive

Measured breakpoints in the stylesheet, by frequency: 767px (dominant mobile breakpoint), 1024px, 900px, 1200px, 1270px, 1280px, 1440px, 1920px, plus min-width rules at 1441px and 1921px and pointer-fine hover guards at 768px and above. Tablet behaviour is breakpoint-inferred, not directly captured.

- Above 1440px: fluid type and pill sizes continue to scale with viewport width up to their clamp maxima; above 1921px submenu top padding caps at 72px.
- 1024px and below: project modules tighten; the left rail narrows and media height reduces (breakpoint-inferred).
- 900px and below: header submenus become always-visible wrapping rows with bordered pills, as described in §3.
- 767px and below (mobile): the grid switches from 12 columns to 6 columns with the same 5px gutter; body font fixes at 18px; the hero is 100svh with the wordmark capped at 300px and pushed down 100px; project modules stack with the status rail above the media; the large statement paragraph becomes full width with 20px/30px vertical padding; footer top margin drops to 125px; submenu pills are 44px tall; pill hover shuffle distance reduces to a 44px icon offset (72px at intermediate widths). Mobile motion timings are not recorded (capture timed out); reuse the desktop timings as an implementation choice, clearly not as measured mobile evidence.

## What does not exist

- No cookie banner, consent bar, or privacy notice.
- No pricing table, checkout, cart, or product catalogue; the donation widget is a labelled placeholder only.
- No blog index, article pages, or pagination in this replica; "Discover" and mission links point to `.example` placeholders.
- No user accounts, login, search, or comment system.
- No real photography, video, logos, or font files; all media are labelled placeholder boxes and all type is described by character.
- No newsletter signup form; contact happens through the overlay forms only.
- No map, office address block, or team directory.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script) implementing: the intro layer with dismiss control; the fixed header with hover submenus and the pill-shuffle micro-interaction; the hero; four project modules with sticky rails, progress bars, and expandable status blocks; glitch divider strips; the numbered ways-to-get-involved section; the footer; and the five overlays with backdrop blur, focus trapping, Escape-to-close, and form thank-you states. Use CSS custom properties for the grid (12 columns, 5px gutter, 30px/25px paddings) and switch to 6 columns at 767px. Implement the measured transitions exactly as tabled in §8A (100ms staggered submenu fades; 150ms pill shuffle and label roll; 300ms status expansion; 400ms arrow layers and select triangle). For effects marked "not recorded", choose tasteful defaults but keep them visually subordinate to the measured interactions. Respect `prefers-reduced-motion` by disabling the shuffle, roll, and parallax. All copy, names, and links must match this specification, with `.example` domains only.

## Verify

- Header pills shuffle on hover: capsule left, text right, icon +10px, all in 150ms; submenu items fade in at 100ms with 50/100/150/200ms stagger.
- Exactly seven distinct hex colours appear in the stylesheet, matching §1; no other hex values exist.
- Type scales match the clamps in §1 at 1440px, 900px, and 390px widths; no proprietary font is loaded or named.
- Each project module shows the correct status, progress percentage (50%, 100%, 100%, 100%), tags, and three pill actions; the status block expands to 308px in 300ms.
- All five overlays open over a 10px-blurred backdrop, close via the round button and Escape, and forms reach their thank-you states without a page reload.
- At 390px wide the layout is a single column on a 6-column grid, the hero wordmark fits within 300px, and no horizontal scrolling occurs.
- No cookie or consent UI exists anywhere; every link and email uses the `.example` domain; every image is a labelled placeholder box.
- Keyboard navigation reaches every pill, row, and form field with a visible focus indicator, and reduced-motion preferences disable non-essential animation.
