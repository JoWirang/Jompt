---
title: Counterform Practice
sourceUrl: https://alt-studios.com/
siteType: Real Estate & Architecture
author: tole
tags: architecture, interiors, manifesto, infinite-scroll, minimal
---

# Counterform Practice

## Role

You are a front-end developer and interaction designer rebuilding a small architecture and interiors practice website as a single self-contained page experience with several switchable views. The practice is fictional: Counterform Practice, a design-led studio working on buildings, workplaces, hospitality interiors and small cultural spaces. Every name, project, address, person and sentence in the build must be invented for this fictional practice. Do not use any real studio name, real project name, real address, real phone number or real email address anywhere in the visible page, the code comments or the metadata. Where a link or contact detail is needed, use a `.example` address only, for example `hello@counterform.example` and `https://counterform.example/work`.

## Goal

Recreate the feeling of a practice that says almost nothing on its home screen and lets a slow, endless typographic manifesto do the talking. The home view is a full-viewport field of very large paired statements — a "Less …" line on the left half and a "More …" line on the right half — drifting upward continuously and looping seamlessly, with only a slim white bar fixed along the bottom edge carrying the wordmark, three navigation words, a contact toggle, a social link and a subscribe toggle. Choosing Work, Information or Index slides a full-height coloured sheet up over the manifesto; the manifesto keeps existing underneath and the sheet's colour identifies the section. The result should feel stark, confident, print-like and slightly confrontational: no hero photograph, no headline paragraph, no call-to-action button, no cards, no shadows, no rounded corners, no gradients.

## Rules

- One fictional identity throughout: Counterform Practice. No real brand, project, person, place, publication or social handle may appear anywhere.
- All contact details and URLs use `.example` only. Never use a real-looking domain for links, email or social profiles.
- Typography is the imagery on the home view. Do not add a hero image, background photograph, illustration, icon set or decorative graphic to the manifesto field.
- Media in the Work, Index, Information and project views is shown as neutral placeholder boxes with a short invented caption, sized and cropped exactly as specified; do not hotlink photographs.
- No cookie banner, consent dialog, newsletter pop-up on load, chat widget, preloader percentage, custom scrollbar or back-to-top button.
- No drop shadows, no border radius, no gradient fills, no glassmorphism, no pill buttons. Corners are square and surfaces are flat colour.
- Motion is restrained and mechanical: one continuous slow upward drift, sheet slides, underline fades, image fade-ins and small accordion height changes. Nothing bounces, springs, scales on hover, parallaxes or follows the pointer except the small arrow cursor inside sliders.
- Every duration and easing in the Motion Table is a measured value from the reference behaviour. Where a value is marked "not recorded", do not invent a number; use a plain, unadorned transition or leave the change instant, and keep the table honest.
- The page must work with a keyboard: navigation words, contact, subscribe, accordion headers, slider controls and close controls are real buttons or links with visible focus, and the manifesto drift must pause when the user prefers reduced motion.

# Replica Specification

## §1 Palette and type

The palette is flat, warm and architectural, built from one white, one black and a family of stone, clay and putty tones, with a single muted blue reserved for an idle state. Measured values, and the only hex values to use, are:

- Paper white `#ffffff` — home sheet and bottom bar background; text on black.
- Ink black `#000000` — all manifesto text, body text, rules, underlines and borders on light sheets; the idle home background.
- Warm putty `#c1b4a4` — Information sheet background, accordion fills, profile panel fill; text colour when an accordion header inverts to black on hover.
- Pale stone `#e3dfdc` — Index sheet and single-project sheet background.
- Cool stone `#dad6d5` — Work sheet background.
- Clay tan `#bf946a` — mobile menu sheet and mobile subscribe sheet background.
- Slate blue `#406b95` — mobile menu sheet background only while the site is in its dark idle state.

No other hex values. The dark idle variant of the Work sheet is a near-black blue-grey described in words only; render it as a very dark desaturated blue-grey mixed from ink black and slate blue, and do not introduce an eighth hex. Placeholder boxes use pale stone or warm putty fills with ink-black captions; project placeholders in the Work slider start in full greyscale treatment and return to their flat colour on hover, exactly as a photograph would.

Type is one neutral grotesque sans-serif family in two weights, used for absolutely everything: manifesto, navigation, body copy, captions, form fields and buttons. Character: plain, even, slightly condensed grotesque letterforms with a tall x-height, closed apertures, no visible personality, set tight. Body weight is semibold; the wordmark alone uses a heavier weight, roughly three-quarter bold, always uppercase. There is no serif, no mono, no italic display face and no light weight anywhere. If a webfont is unavailable, a system grotesque sans at semibold weight is an acceptable substitute; do not substitute a geometric or humanist face with distinctive letterforms.

Sizing is fluid and viewport-driven rather than breakpoint-stepped. The root font size is 1.25vw on desktop, so 1rem grows and shrinks with the window width; body text is 1rem at semibold weight. The manifesto lines use an extra-large size of 4.16rem with line-height 1. Large statement text in Information uses 2.416rem with line-height 1.068. Padding is consistently 1rem or 1.35rem; the bottom bar and the top title rows are about 2.31rem to 2.75rem tall in effect. Antialiased text rendering, no letter-spacing tricks except the natural tightness of the face, and underlines — where they appear — are solid, 2px thick on desktop, offset about 0.08em below the baseline.

Links inherit ink black (white in idle), with a transparent underline revealing solid on hover; the current navigation word keeps a solid underline. No colour, fill or movement hover exists on ordinary links.

## §2 Home — the endless Less / More manifesto

The home view fills the viewport exactly and never shows a page scrollbar. Behind everything sits a full-height, full-width, absolutely positioned scrolling field with its scrollbar hidden in every engine. Inside it, a single block of paired statements is rendered, then cloned once so the field contains two identical copies stacked vertically; the first copy is pushed down by one full viewport height of top margin at load so the drift can begin from a blank white screen and the first pair rises into view rather than being present instantly.

Each pair is one row, 1em tall relative to the extra-large type size, position relative, with two absolutely positioned halves. The left half occupies 49% of the width, starts at the left edge, has 1rem of left padding, and reads "Less" followed by one word. The right half starts at 51% of the width, is pulled back by 0.35rem, has 1rem of right padding, and reads "More" followed by one word. Rows are single-line, never wrap, and the field forbids horizontal wrapping entirely. There are seventeen pairs in one copy, invented for this fictional practice in the same spirit, for example: Less Noise / More Signal; Less Habit / More Questioning; Less Volume / More Proportion; Less Certainty / More Curiosity; Less Speed / More Patience; Less Surface / More Structure; Less Spectacle / More Use; Less Waste / More Repair; Less Copying / More Looking; Less Jargon / More Plain Speech; Less Gloss / More Grain; Less Isolation / More Neighbourhood; Less Rigidity / More Adaptation; Less Decoration / More Detail; Less Short Term / More Longevity; Less Assumption / More Evidence; Less Ordinary / More Counterform. The exact wording may vary, but the rhythm may not: every row begins with Less on the left and More on the right, each followed by a single short word or two-word phrase, all in the same size, weight and colour, with no numbering, punctuation, dividers or emphasis on any row.

The field drifts upward continuously at one pixel per animation frame — a slow, even, mechanical crawl, roughly sixty pixels per second on a 60Hz display, with no easing, no acceleration and no pause on hover. The drift is implemented by incrementing the field's scroll position each frame and wrapping seamlessly: when the scroll position reaches the end of the first copy, it resets to the equivalent position in the clone so the loop has no visible jump, no blank gap and no repeated first row flashing. The user may also scroll the field manually with wheel or touch; manual scrolling does not stop the drift, which simply continues from wherever the position lands, and scrolling past either end wraps to the other copy in the same seamless way. When any other view (Work, Information, Index, a project) is open, the drift is paused; returning home resumes it from the same position. With reduced-motion preference, the field is static and manually scrollable, starting at the first pair.

Nothing else is on the home view: no photograph, no introduction, no project teaser, no footer, no scroll indicator, no arrow. The white background and black type are the whole composition, interrupted only by the bottom bar described next. After a period without interaction the site may enter an idle state in which the home background becomes ink black and the manifesto text and bottom-bar text become white; the change is a flat colour swap softened by the measured 600ms background and colour transition in the Motion Table. The exact idle delay is not recorded — do not invent one; if implemented, use a long delay reset by any activity, or omit the trigger and keep the white state, which is canonical.

## §3 The bottom bar — wordmark, navigation, contact, subscribe

A single slim bar is fixed to the bottom of the viewport on every view. It is not a separate header element visually: it is the top edge of the sheet system. On the home view the sheet is parked almost entirely below the viewport, leaving only its top strip — about 5.5rem of it on desktop — visible as the bar; on every other view the sheet slides up to cover the full viewport and the bar's contents stay pinned at the bottom. The sheet itself is fixed, full width, height calc(100% − 2.31rem) on desktop, white on home, and transitions all properties over a measured 500ms when it moves between parked and raised positions. Behind the bar, a fixed strip 3.6rem tall at the bottom carries the current section colour so the bar never shows the manifesto bleeding through its lower edge; its background colour transitions over a measured 500ms when the section changes.

Inside the bar, from left to right on desktop: the wordmark "COUNTERFORM PRACTICE" in the heavier weight, uppercase, fixed at the bottom left with 1rem vertical and 1.35rem horizontal padding, acting as the home link. The navigation sits in the right half of the bar, beginning at 51% of the width and occupying 49%, as a single inline row of words separated by commas generated after each item except the last: "Work, Information, Index, Contact". Work, Information and Index open their sheets; Contact is a toggle, not a page. At the far right, a second inline group, right-aligned with the same padding, holds a social link labelled with the platform name in words (linking to a `.example` address) and a "Subscribe" toggle, again comma-separated in the same style. All bar text is body size, semibold, ink black on the section colour, with the underline-fade hover and a permanent solid underline on the current section word.

Contact, when toggled on desktop, reveals the practice's invented address, telephone number and email inline within the bar area to the right of the wordmark, on one line with line breaks suppressed, in a wide fixed slot: for example "14 Foundry Yard, Millbridge MB2 4QT", a clearly fictional telephone number, and `hello@counterform.example`. Toggling Contact again, or opening another section, hides it. The reveal is a plain show/hide; no slide or fade duration is recorded for it, so do not add one beyond the bar's own transitions. On mobile, Contact lives inside the menu sheet instead, with its own expandable block described in §8.

Subscribe, when toggled, replaces the right-hand group with a small inline form 18.75rem wide anchored to the top right of the bar area: a single email input with no box, no background, a 2px solid ink-black bottom border, inherited type, and a placeholder in ink black that fades to transparent over a measured 300ms when the field is focused; beside it a plain text submit button labelled "Submit". While the form is open, the social link and the Subscribe toggle are hidden. Clicking or touching anywhere outside the form closes it and resets it. On submit, the form is replaced in place by a one-line response — an invented thank-you or a plain error line — with a small close glyph at its right edge; after 5000ms (a measured script delay) the response clears and the form resets to its closed state. No modal, no overlay, no success page.

## §4 Work — the project slider sheet

Choosing Work raises the sheet in cool stone `#dad6d5` over the paused manifesto. A page title "Work" sits at the top left with 1rem padding, in body type, on the same stone background. The body of the sheet is a full-height horizontal slider with 4rem of top padding and 2.75rem of bottom padding, overflow visible so neighbouring slides can bleed to the edges. Each slide is one invented project: a large placeholder box, as wide as its column allows and no taller than 62vh, with the project title above it in body type with 1em of space below the title, the whole slide content aligned to the bottom of the slider so titles and boxes share a common baseline near the bottom bar. Invent ten projects with plausible fictional names — a garden housing block, a converted schoolhouse, a workplace for a fictional maker, a hospitality pavilion, a rural retreat, a coastal house, a mews passage, a nursery building, a public convenience conversion, a small energy building — each with a one-line invented location and sector caption inside or beneath its placeholder box.

Placeholder boxes in this slider are greyscale by default. Hovering a project returns its box to flat colour over a measured 300ms filter transition, and its title, which rests at reduced emphasis, becomes fully opaque over a measured 300ms opacity transition. Clicking a project opens its single-project view (§7). The slider loops endlessly in both directions, shows a fraction counter ("3 / 10" style) at the top of the sheet in body type with 1rem by 1.35rem padding, and supports swipe, drag and keyboard arrows. There are no arrow buttons, dots or thumbnails. Instead, moving the pointer over the slider hides the system cursor and shows a small 1rem arrow glyph that follows the pointer exactly, pointing right on the right half of the window and flipped 180 degrees to point left on the left half; clicking anywhere on the slider that is not a link or accordion advances to the next project from the right half and goes back from the left half. Over links, the normal cursor returns and the arrow glyph hides; leaving the slider hides it too. The glyph has no transition — it tracks the pointer one-to-one. On touch devices there is no glyph and no click-to-advance; swipe only.

Images and placeholder boxes fade in from transparent once loaded, over a measured 300ms opacity transition; before load they are fully transparent against the stone background, never showing a broken-image icon or a grey flash box. The same fade-in applies in Index and Information.

## §5 Information — statement, accordions and profiles

Choosing Information raises the sheet in warm putty `#c1b4a4`. The title "Information" sits top left as in Work. The sheet body is a second looping horizontal slider with the same fraction counter, arrow-glyph cursor and click-half navigation as Work, whose slides are text panels rather than projects. Each slide scrolls internally if its content is taller than the sheet, with hidden scrollbars, and is padded 4rem at the top, 1.35rem at the sides and 2.75rem at the bottom. Thin putty bands mask the top 3rem and bottom 4rem of the slider so scrolling text disappears under the title and bar zones rather than colliding with them.

The first slide is a large-type statement at 2.416rem: two or three short invented paragraphs defining the fictional practice — independent, meticulous, unconventional, design-led architecture and bespoke interiors, founded in an invented year by two invented founders whose names are links. Underlined words inside the large text carry a heavier 3px solid underline that fades to transparent on hover, the inverse of the ordinary link behaviour; clicking a founder's name opens a profile panel (below). A dictionary-style pair of definitions for the two halves of the practice name may follow in the same large type, invented and clearly fictional.

A later slide holds the principles accordions. An introductory large-type paragraph invites the reader to expand a topic. Below it, a column of accordions, 49% of the width on desktop, each with a warm-putty fill, a 1px ink-black top border, and the last also a bottom border. Each header is a flex row with space between, 0.875rem padding, the principle title on the left and a "+" glyph on the right generated by CSS; the open accordion shows "−" instead. Hovering a header inverts it — ink-black background, warm-putty text — over a measured 200ms all-properties transition; hovering the open header keeps the putty background and black text. Clicking a header expands its text panel from height 0 to its natural height and closes any other open accordion at the same time, so only one is ever open; the height animation is script-driven and its duration is not recorded, so implement a plain height tween without claiming a measured value, and respect reduced motion by toggling instantly. The expanded panel has a 1px ink-black top border and 0.875rem padding, containing two or three invented sentences per principle. Invent six principles in the same spirit — question everything, be invested, take time, remain dedicated, stay fresh, look harder — with wholly invented body copy.
The profile panel opened from a founder link is a half-width sheet in warm putty, full height of the content area, 1.35rem padding, parked translated −100% on the x-axis and sliding to rest over a measured 300ms transform transition after a measured 40ms script delay following the click; it contains a portrait placeholder, invented biography text, and closes by clicking anywhere on the full-width invisible close layer beside it or its close glyph, sliding back out over the same 300ms and being removed after a measured 300ms script delay. On mobile the panel is full width and the close glyph is a visible 3.667rem square at the top right.

## §6 Index — the thumbnail grid sheet

Choosing Index raises the sheet in pale stone `#e3dfdc`, title "Index" top left. The body is a vertically scrolling grid with hidden scrollbars, padded 4rem top, 1.35rem sides, 2.75rem bottom, with pale-stone mask bands 3rem tall at top and bottom. Ten invented projects — the same ten as Work, in the same order — appear as floated thumbnails, four per row on desktop: each 23.5% wide with a 2% right gutter, the fourth in each row flush right, 1.35rem of space below each. Each thumbnail is a placeholder box with a 70% aspect ratio (padding-bottom technique), cover-cropped, with the project title beneath it and 0.8rem between box and title. The whole thumbnail is a link to the project view. Boxes fade in over the measured 300ms opacity transition once loaded. There is no filter, no sort control, no search, no list/grid toggle and no hover zoom or caption overlay; the grid is deliberately plain, a contact sheet. Scrolling is ordinary vertical scroll inside the sheet; the manifesto behind stays paused and covered.

## §7 Single project — images, information toggle, bottom navigation

Opening a project raises a pale-stone `#e3dfdc` sheet and hides the ordinary bottom bar. In its place, a project navigation bar is fixed to the bottom: pale stone, flex row with space between, 0.875rem vertical and 1.35rem horizontal padding. On the left, a close/back link returning to wherever the reader came from (Work or Index). In the middle, anchored at 51% of the width, two view toggles — "Images" and "Information" — with the active one carrying a solid underline. On the right, the fraction counter for the image slider. The project title and caption sit with the slider, not in a separate hero.

The Images view is a looping horizontal slider, 90vh tall, each slide padded 1.35rem at the sides, containing one placeholder box per slide, contain-fitted and aligned to the left and top of its frame rather than centred, so images of different proportions share a top-left datum. The arrow-glyph cursor and click-half navigation behave exactly as in Work, and boxes fade in over the measured 300ms opacity transition. The Information view replaces the slider with a full-screen pale-stone panel, 1.35rem padding, internally scrolling with hidden scrollbars, holding invented project details at body size with 1.25 line-height: sector, location, status, collaborators and a short description, with generous bottom padding (about 11.5rem on desktop) so the last line can scroll clear of the bottom bar. Switching views is a plain opacity/visibility toggle — the panel rests at opacity 0 and hidden, and becomes opacity 1 and visible when active; no transition duration is recorded for this swap, so do not add a claimed one. Returning via the back link restores the previous sheet, its scroll position and, in Work, the slider position of the project just viewed.

Page movement is a sheet change plus container opacity fade: outgoing fades to 0 and hides, incoming fades from 0, scroll is restored, current underline moves. Fade duration is not recorded; use a plain tween and keep the sheet's 500ms slide dominant.

## §8 Mobile and portrait behaviour

Portrait orientation, and landscape windows no taller than 600px, switch the site to its mobile layout regardless of width. The root font size becomes 2.34375vw in portrait (2.9055690073vw in the narrowest measured step), body text rises to 1.5rem, the manifesto extra-large size becomes 3.5rem (3.65rem at the narrowest step) and large statement text stays 2.416rem. Manifesto rows become 2em tall: the Less half and More half stack, each full width with 0.8rem side padding, Less at the top of the row and More 0.9em below it, and the word "Less" / "More" itself sits in a fixed 2.35em-wide inline block so the paired words align in a column. The drift, cloning and wrap behaviour are unchanged.

The bottom bar simplifies: wordmark bottom left, a "Menu" toggle bottom right (its label is generated content, switching to "Close" while open), both fixed with 1rem padding above a 3.6rem section-coloured strip. The navigation becomes a clay-tan `#bf946a` sheet, half the viewport tall, parked below the bottom edge, sliding up over a measured 500ms transform transition when the menu opens; its contents fade in over 500ms with a 500ms delay after the sheet arrives, and on closing the contents fade out over 500ms first while the sheet waits 500ms before sliding down — a strict two-stage sequence in both directions. Inside the menu sheet, navigation words stack vertically without commas, the address block is shown in full with line breaks, the social and subscribe items stack, and the subscribe form becomes a full-width clay-tan block with a 1px input underline. In the dark idle state the menu sheet background is slate blue `#406b95` instead of clay tan, transitioning background colour over a measured 600ms. The parked home sheet leaves only 3.6rem visible in this layout.

Work slides become full-height with 1rem side padding, titles always fully opaque above their boxes, boxes no taller than the slide minus 2rem, and the fraction counter moves to the top right. Index becomes two thumbnails per row, each calc(50% − 0.416rem) wide with 0.832rem gutters, inside 6rem top and 1rem side padding. Information slides pad 6rem top, 1rem sides, 3.6rem bottom; accordions go full width with 1rem header padding; the top and bottom mask bands are removed. The single-project bar becomes 3.6rem tall, reverses its row direction, centres the fraction counter, and moves the caption to a fixed strip at the top; project images centre in a square frame of calc(100vmin − 2rem). A mobile contact block inside the menu expands with a two-step script tween — height to auto over 300ms, then opacity to 1 over 300ms — and its toggle label switches between the contact word and "Close"; those two 300ms values are measured script literals. The arrow-glyph cursor never appears on touch. Very wide, short windows (aspect ratio beyond 25/8) and the 1700px, 1024px-portrait, 1000px and 600px-portrait steps only adjust root size and spacing within the same system; do not invent additional layouts for them.

## §8A Motion Table

Reconciled from rendered behaviour first, then measured stylesheet values, then script literals. "Not recorded" means no trustworthy value exists; do not invent one.

| # | Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- | --- |
| 1 | Page load, then continuous | Manifesto field | Scroll position increments 1px per animation frame, upward drift, seamless clone wrap | Continuous, 1px/frame | Linear; no easing |
| 2 | Manual wheel / touch on home | Manifesto field | User scrolls the same field; drift continues from new position; wrap at both ends | Immediate | None |
| 3 | Open Work / Information / Index / project; return home | Content sheet | Slides between parked (only bar strip visible) and raised (full height) | 500ms | Default easing; all properties |
| 4 | Section change | Bottom colour strip | Background colour cross-fades to the new section colour | 500ms | Default easing |
| 5 | Idle state on/off | Page background and text | White/black swap, including menu sheet tan-to-slate in mobile | 600ms | Default easing; idle delay not recorded |
| 6 | Hover / focus on a link | Link underline | Underline colour fades transparent to solid (inverse inside large Information text) | 200ms | ease |
| 7 | Hover on a Work project | Placeholder box | Greyscale 100% to colour | 300ms | Default easing |
| 8 | Hover on a Work project | Project title | Reduced opacity to fully opaque | 300ms | Default easing |
| 9 | Image / placeholder load complete | Box in Work, Index, Information, project | Opacity 0 to 1 | 300ms | Default easing |
| 10 | Focus / blur subscribe input | Input placeholder | Placeholder opacity 1 to 0 on focus, back on blur | 300ms | Default easing |
| 11 | Submit subscribe form | Response line | Replaces form; auto-resets and closes | 5000ms delay before reset | Script delay, measured |
| 12 | Open mobile menu | Menu sheet | Slides up from below the bottom edge | 500ms | Default easing |
| 13 | Open mobile menu | Menu contents | Opacity 0 to 1 after sheet arrives | 500ms | 500ms delay |
| 14 | Close mobile menu | Menu contents, then sheet | Contents fade out, then sheet slides down | 500ms, then 500ms | Sheet delayed 500ms |
| 15 | Hover accordion header | Header | Background/text inversion | 200ms | All properties, default easing |
| 16 | Click accordion header | Accordion panel (and previously open panel) | Height 0 to auto; other panel height to 0 | Not recorded | Script tween, no literal duration |
| 17 | Click founder link | Profile panel | Slides in from −100% x to rest | 300ms | 40ms script delay before slide |
| 18 | Close profile panel | Profile panel | Slides back out, then removed | 300ms | Removal after 300ms script delay |
| 19 | Click mobile contact toggle | Mobile contact block | Height to auto, then opacity to 1, in sequence | 300ms, then 300ms | Script literals, sequential |
| 20 | Pointer move over a slider | Arrow glyph | Follows pointer one-to-one; flips 180° on left half | Immediate | No transition |
| 21 | Click right / left half of slider | Slider | Next / previous slide, looping, fraction counter updates | Not recorded | Slider default; no literal duration |
| 22 | Swipe / drag slider | Slider | Follows gesture, snaps to slide, loops | Not recorded | Slider default |
| 23 | Navigate between views | Outgoing / incoming container | Opacity fade out, hide, fade in; scroll restored | Not recorded | Script tween, no literal duration |
| 24 | Toggle Images / Information in project | Information panel | Opacity/visibility swap | Not recorded | No transition recorded |
| 25 | Toggle Contact on desktop | Address block | Show / hide inline in bar | Not recorded | Plain toggle |
| 26 | Resize window | Manifesto field | Re-clones/re-measures after a debounce | 250ms debounce | Script literal |

No marquee, entrance, stagger, parallax, scroll-triggered text fade or hover movement exists; adding any is wrong.

## Responsive

- Desktop landscape above 600px height: root 1.25vw, manifesto rows one line with Less left 49% and More from 51%, bar navigation in the right half, Work boxes up to 62vh, Index four per row, accordions 49% wide, profile panel half width.
- Portrait at any width, or landscape at 600px height or below: mobile layout of §8 — stacked Less/More rows 2em tall, Menu/Close toggle, half-height clay-tan menu sheet with two-stage 500ms sequencing, Index two per row, accordions full width, project bar reversed with centred counter.
- Root size steps measured at 1700px, 1024px portrait, 1000px and 600px portrait adjust only fluid type and spacing; the layout system does not change at those steps, and no intermediate tablet layout exists.
- The manifesto never wraps, never shrinks to fit a word, and never shows a horizontal scrollbar; long words may bleed to the edge exactly as set.
- Sheets, bars and sliders are sized in viewport units and rem, so the composition scales as one piece; test at 1440×900 and 390×844 and confirm the bar never overlaps manifesto text illegibly, the menu sheet covers exactly half the height, and the fraction counter never collides with the title.

## What does not exist

- No hero photograph, video, illustration or background image on the home view.
- No headline, strapline, introduction paragraph or call-to-action button on the home view.
- No top header, logo image, hamburger icon on desktop, search, language switcher or breadcrumb.
- No footer, sitemap, copyright line, social icon row or awards strip.
- No cards, shadows, rounded corners, gradients, badges, tags or filter controls anywhere.
- No project metadata grid, client logos, testimonials, statistics, team grid or news list.
- No contact page, map, enquiry form beyond the one-line subscribe input, or office photography.
- No preloader, percentage counter, intro gate, cursor trail, magnetic buttons or scroll progress indicator.
- No cookie or consent banner of any kind.
- No dark-mode toggle; the dark state, if present, is an idle behaviour only.
- No second typeface, italic, light weight, uppercase body copy or letter-spaced labels.

## Build

Build a single page with five switchable views — Home, Work, Information, Index, Project — sharing one manifesto field, one sheet, one bottom bar and one menu sheet. Structure: a full-viewport manifesto scroller containing two identical copies of the seventeen pairs; a fixed sheet whose raised/parked position and background colour are driven by the current view; inside the sheet, one container per view, only one visible at a time; the bottom bar contents fixed above the sheet's lower edge; a mobile menu sheet and subscribe form as described. Use placeholder boxes with invented captions for every image. Invent all copy: seventeen Less/More pairs, ten projects with titles, locations and sectors, the Information statement, six principles, two founders and their biographies, the address, telephone and `.example` email. Implement the drift with requestAnimationFrame incrementing scroll position by 1px, clone-wrap at both ends, pause when a sheet is raised, resume on home, and honour reduced motion. Implement sliders with looping, fraction counters, swipe/drag/keyboard support, click-half navigation and the arrow-glyph cursor on fine pointers only. Wire Contact and Subscribe toggles, the subscribe response with its 5000ms reset, accordions with single-open behaviour, the profile panel with its 40ms delay and 300ms slide, the mobile menu two-stage sequence, and view navigation that fades containers, restores scroll and moves the current underline. Keep every colour within the seven measured hex values and every duration within the Motion Table.

## Verify

- Home at 1440×900: white field, black extra-large Less/More rows drifting upward at about 1px per frame, seamless loop with no jump or blank gap, first pair rising from below on load, only the slim bottom bar visible, wordmark bottom left, "Work, Information, Index, Contact" in the right half, social and Subscribe at the far right, no scrollbar, no image, no headline.
- Manual scroll on home moves the field and the drift continues afterwards; scrolling past either end wraps seamlessly.
- Work: cool-stone sheet slides up over 500ms, drift pauses underneath, title top left, fraction counter present, greyscale boxes colourise on hover over 300ms, arrow glyph follows the pointer and flips on the left half, click-half advances and retreats, slider loops.
- Information: putty sheet, large-type statement, underlined founder names open the half-width profile panel sliding in over 300ms after a short delay, accordions invert on hover over 200ms, only one open at a time, "+" becomes "−".
- Index: pale-stone sheet, four thumbnails per row with 70% boxes and titles beneath, internal scroll with hidden scrollbar, boxes fade in over 300ms.
- Project: bottom project bar replaces the ordinary bar, Images/Information toggle swaps views, back link returns to the previous sheet at the previous position.
- Contact reveals the invented address inline; Subscribe opens the underlined input, placeholder fades on focus over 300ms, outside click closes, submit shows the response and resets after 5000ms.
- Mobile at 390×844: stacked Less/More rows, Menu toggle bottom right, clay-tan half-height menu sheet sliding up over 500ms with contents fading in after a 500ms delay, closing in reverse order, Index two per row, accordions full width, no arrow glyph.
- Reduced motion: manifesto static and manually scrollable, accordions and sheets toggle without travel.
- Search the build for any real name, real domain or non-`.example` contact detail: there must be none. Count hex values: at most the seven specified. Confirm no cookie banner, shadow, radius, gradient or second typeface exists.
