---
title: Marlowe Type Ledger
sourceUrl: https://theletterd.com.au/
siteType: Portfolio
author: tole
tags: portfolio, monospace, grid, typographic, minimal
---

# Marlowe Type Ledger

## Role

You are a front-end developer rebuilding a one-page personal portfolio for a fictional environmental graphic designer. The whole site is typography, rules, and a small staggered gallery: a black splash screen with one enormous masked word, then a pale-grey page where an eight-column ledger of career entries sits over a second enormous masked word, with four project photographs drifting in two uneven halves below and behind that ledger. There is no conventional navigation bar, no hero photograph, no card UI, and no footer on the homepage. Restraint is the design: one small monospace size does almost everything, thick black rules separate every entry, and the only large things on the page are letterforms and project images.

## Goal

Build a single homepage (with the linked sub-pages represented only as placeholder destinations) for "June Marlowe", a fictional designer of signs, identities, and printed matter. A visitor should land on the black splash, scroll or tap the down arrow, watch the splash be removed and the ledger settle into place, read a career told as a grid of dated entries, and then browse four featured projects whose images are offset against each other like prints pinned at different heights. Every name, studio, client, date range, and link in this specification is fictional; invent nothing beyond the placeholder boxes described.

## Rules

- One typeface character only: a warm typewriter monospace (see §1). No sans-serif UI font, no display serif, no second family anywhere.
- One text size does nearly all the work. Headings are the same size as body copy and are distinguished by bold weight alone. Do not introduce a headline scale.
- Square corners everywhere. No border radius is used on any element, image, or control.
- No drop shadows except the single soft offset shadow under project images.
- No cookie banner, consent bar, newsletter modal, chat widget, or pop-up of any kind.
- All imagery is a labelled placeholder box (for example `[Placeholder image: jewellery postcard, portrait]`) with the aspect ratio stated; do not hotlink or invent image URLs.
- Links that leave the site open in a new tab. Internal placeholder links point to `.example` addresses only, for example `https://marlowe-type-ledger.example/projects/fern-and-fable`. Email, if shown, uses an `.example` address.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", do not invent a duration; use an instant change or a plainly labelled approximation of your own and say so in a comment.
- The giant background words are masked lettering, not photographs: a solid colour clipped by an oversized word shape. Build them as oversized bold monospace text or an inline SVG mask; either is acceptable if the word bleeds off the edges and sits behind everything else.
- Keep the page usable with JavaScript disabled as far as possible: the splash must not trap a no-JS visitor forever, and lazy images must still have meaningful placeholder boxes.

# Replica Specification

## §1 Palette and type

Measured colours (the complete set found in the homepage and its own linked stylesheet; no other hex values may be introduced):

- Page background, pale warm grey: `#e5e5e5`
- Ink, pure black, used for text, rules, the splash background, and the full-strength background word: `#000`
- White, reserved for light text on dark photographic panels in sub-pages; barely present on the homepage: `#fff`
- Background-word grey, the resting colour of the giant masked word behind the ledger: `#bfbfbf`
- Grid-guide grey, the hairlines of the hidden column overlay: `#d9d9d9`
- Signal yellow `#ffc72b` and signal red `#d22731` exist in the shared stylesheet for a two-panel acknowledgement-style sub-page (left half yellow, right half red, below a giant word). They do not appear on the homepage itself; include them only if you build that sub-page, and never as homepage accents.

That is seven measured values; if a colour is not on this list, describe it in words or reuse a listed value. In particular there is no link colour: links are black like the text and are identified by underlines and arrows, never by hue.

Type character: a typewriter monospace with slab-like, evenly spaced letterforms, regular and bold weights plus italics, falling back to the system monospace. It should feel printed and slightly mechanical, not like a code editor. The root font size is 10px and the single body size is 1.2rem (12px), line-height 1.2, so one line of text is 14.4px tall; that line height is the vertical rhythm unit for the whole layout (paragraph gaps, column top padding, caption spacing are all multiples of it). Bold is used for the person's name, every column heading, studio names, and the bottom navigation on sub-pages. Italic is available but scarcely used on the homepage. Letter-spacing is normal; text is left-aligned and ragged-right, with manual line breaks inside entries (for example a job title broken after the first word) to keep columns narrow and ledger-like. The down arrow on the splash and the right arrows after links are ordinary text glyphs (↓ and →) set in the same monospace, not icons.

Layout constants measured from the stylesheet: page margin 1.25vw on desktop and 2rem on mobile; eight columns on desktop, two on mobile; column gap equal to the page margin; the separating rule above each ledger column is 6px solid black; a dimmed state at 0.25 opacity exists for inactive elements on sub-pages; the image shadow is 0.75rem horizontal, 0.75rem vertical, 1.5rem blur, black at 25% opacity.

## Splash screen

The first viewport is a full-screen black panel (100vw by 100vh) sitting above everything else. Across it, clipped by the panel, is one enormous word in the pale page grey, masked so the letterforms themselves are the visible shape: on desktop the word is a greeting ("HELLO" in this fictional build), anchored top-left and scaled to the full width so it bleeds off the right and bottom edges; on mobile a different, shorter word is used ("IDEAS"), also top-left and full-width, because the greeting would be illegible at that width. Only one of the two words is ever displayed, switched at the 720px breakpoint. In the bottom-left corner, inset by the page margin, is a single down-arrow link (↓) in pale grey. There is no name, no logo, no menu, and no other text on the splash.

Behaviour: the splash is a "locker". The visitor scrolls down one full viewport height (or activates the down arrow, which smooth-scrolls exactly one viewport height); once the scroll position reaches one viewport height, the splash element is removed from the document entirely, the page scrolls back to the top instantly, and the ledger page is revealed in its resting position. The splash never returns during that page load. This removal is a state change, not a fade: no opacity transition is recorded for it, so do not add one. While the splash is present the underlying page is already laid out beneath it.

## Background word and column guides

Behind the ledger, fixed in place once the splash is removed, is a second enormous masked word, this one a short punning phrase set as one huge line of lettering (in this fictional build, "TYPE CAST" stacked or run together so it fills the viewport width). At rest it is coloured the background-word grey `#bfbfbf`, only slightly darker than the page, so it reads as a watermark behind the black text. A "full" state recolours it to pure black; that state belongs to sub-pages and to moments when a project is being previewed, and its colour change is animated (see §8A). On desktop the word is vertically centred against the left edge; on mobile the background word is not displayed at all. It never intercepts pointer events.

Also present but invisible by default is a fixed column-guide overlay: eight (desktop) or two (mobile) full-height columns, each outlined with 1px hairlines in grid-guide grey `#d9d9d9`, inset by the page margin with the same gaps as the real layout, pointer-events disabled. Pressing the "g" key toggles its visibility, and the choice is remembered between visits. It is a designer's proofing tool left in the finished site; reproduce it exactly as described, hidden on first load.

## Ledger header

Below the splash, the page proper is a header region that occupies at least one full viewport height and is laid out as a grid of eight equal columns (two on mobile) with the page margin as both side padding and column gap. Each entry occupies one column (a few span or carry extra spacing), begins with the 6px black rule across the top of its column, and has one line-height of padding below that rule. The header is sticky at the top of the viewport on the homepage, and the region itself ignores pointer events except on its children, so text selection and clicks pass through the empty parts of the grid to the gallery behind. On desktop, once the splash is removed, the header stays fixed/sticky while the gallery scrolls beneath and around it; treat the exact pinning as: header holds its viewport-height position, gallery content moves.

The eight fictional entries, in order, each with a bold heading line and short stacked lines beneath, manual breaks preserved:

1. The name column: "June Marlowe" in bold, a link (hover underlines it; no arrow is appended). It leads to the acknowledgement-style sub-page.
2. "Socially" (bold heading), then three stacked external links, each followed by an appended right arrow: a photo-sharing profile, a pinboard profile, and a professional-network profile, all `.example` addresses opening in new tabs.
3. "Professionally" (bold heading) with a static right arrow pinned to the top-right of the column, then "Creative Director / at Hartfield Wayfinding / (2021–Present)", the studio name being an external link with an appended arrow.
4. "as" in regular weight, then the bold linked studio name "The Letter M." on its own line, then "Founder & / Creative Director / (2005–2015)".
5. "at", bold linked "Dot & Dash", then "Environmental / Graphic Designer / (2015–2016)".
6. "at", bold linked "Neon Normal", then "Art Director – / Environments / (2016–2019)".
7. "at", bold linked "Northline Studio", then "Design Manager / (2019–2021)".
8. "Collaborators" as a bold link, then "Portfolio website / built by Theo Lark".

Link treatment throughout: ordinary links gain an underline on hover over their text and have " →" appended automatically; the name link, the collaborators link, and image links are exempt from the appended arrow; some links are underlined at rest and lose the underline on hover (the collaborators credit line and gallery captions behave this way). There are no buttons, no search field, and no menu control in this header.

## Project gallery teaser

The gallery begins behind and below the ledger. On desktop it is positioned from the top of the page, preceded by an invisible spacer ("pusher") one viewport tall; shortly after load the gallery receives its "in" state and the spacer shrinks, pulling the images up so they overlap the lower part of the ledger viewport (timings in §8A). The gallery is split into two halves, each half the viewport width minus half the margin. Inside each half, figures and empty spacer blocks alternate; each figure's width is set as a fraction of its half — a quarter, a half, three quarters, or the full half-width (minus the margin) — and odd figures are pushed to the right edge of their half, producing the staggered, uneven rhythm. Each figure also carries an individual top margin as a percentage (the four homepage figures use roughly 13%, 29%, 14%, and 12%) so no two images share a baseline.

The four fictional featured projects, in order, each a single linked image with a caption beneath it (caption one line-height below the image on desktop, 1rem on mobile; caption text underlined, underline removed on hover, followed by a right arrow):

1. "Fern & Fable Jewellery" — portrait postcard image, aspect ratio about 1678:2000, full half-width, top margin about 13%. Placeholder: `[Placeholder image: jewellery postcard on pale ground, portrait]`.
2. "Hartwell & Stone" — landscape signage photograph, aspect ratio about 1600:1063, three-quarter width, top margin about 29%. Placeholder: `[Placeholder image: exterior building signage, landscape]`.
3. "Moss & Ledger Studio" — landscape business-card photograph, aspect ratio about 1600:1063, half width, top margin about 14%, preceded by an empty quarter-width spacer. Placeholder: `[Placeholder image: stack of printed cards, landscape]`.
4. "Kestrel Architects" — wide postcard image, aspect ratio about 2000:1022, full half-width, top margin about 12%, preceded by an empty quarter-width spacer. Placeholder: `[Placeholder image: architectural postcard, wide landscape]`.

Images are block-level, full width of their figure, height automatic, square corners, with the measured soft offset shadow. They lazy-load: before loading they are fully transparent, and they fade in when loaded (§8A). Each image reserves its aspect-ratio box before loading so the layout does not jump. Clicking a figure goes to that project's sub-page (an `.example` placeholder address); there is no lightbox, no carousel, no filtering, and no "view all" button on the homepage.

## Sub-page patterns implied by the homepage

The homepage links imply, but do not show, a family of sub-pages sharing the same ledger header, background word, and type. Build these only as simple placeholder destinations, but keep their described behaviour in mind so the homepage links make sense: studio pages list clients and projects as text rows; hovering a client row swaps the giant background word for that client's masked logo (shown instantly, no recorded transition) and hovering a project row reveals a centred fixed preview image half the viewport wide, which fades out over one second when the project is clicked, the page locking for that second before navigating. A description block can be expanded and collapsed with an up/down arrow toggle, starting collapsed on mobile. A bottom navigation row of bold, rule-topped columns appears on sub-pages. A full-screen mobile feature panel with a centred down arrow belongs to project pages and does not appear on the homepage; do not add it there. The mobile-only top bar described below is present on the mobile homepage as well (recorded in the 22 Dec 2026 mobile capture) and slides in on scroll.

## §8A Motion Table

Evidence note: rendered-motion capture was completed on 22 Dec 2026 at desktop 1440x900 and mobile 390x844. Genuine CDP `animationStarted` events after excluding consent/loader/preloader/spinner/skeleton/progress artefacts (none were present to exclude): desktop 5 of 5 raw started events, mobile 6 of 6 raw started events. Desktop recorded the gallery spacer height transition once and four lazy-image opacity transitions; mobile recorded four lazy-image opacity transitions and two mobile top-bar transform transitions. Rows 1, 2, and 5 below use those rendered CDP timings; the remaining rows are measured-CSS/script-literal fallback, labelled as such, and anything not measured there is marked "not recorded". There are no CSS keyframe animations in the stylesheet at all — all motion is transitions and script-driven state changes. No consent control was clicked and no consent, spinner, preloader, or chat-widget artefacts are included.

| # | Trigger | Element | Effect | Duration | Easing / delay | Source |
|---|---------|---------|--------|----------|----------------|--------|
| 1 | Page load, desktop | Gallery spacer ("pusher") | Height shrinks from 100vh to 40vh on the homepage (50vh on generic gallery pages), pulling images up into the ledger viewport | 2000ms | cubic-bezier(0.16, 1, 0.3, 1), delay 1000ms | Rendered CDP capture 22 Dec 2026, desktop 1440x900 (1 event) |
| 2 | Image finishes lazy-loading | Project images | Opacity 0 → 1 | 500ms | ease | Rendered CDP capture 22 Dec 2026 (4 events desktop 1440x900, 4 events mobile 390x844) |
| 3 | Background word enters/leaves "full" state (sub-pages, previews) | Giant masked background word / logo | Background colour grey `#bfbfbf` → black `#000` and back | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured CSS transition |
| 4 | Project row clicked (studio sub-pages) | Centred preview image | Opacity → 0, page locked, then navigation | 1000ms fade; navigation after 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured CSS + script timeout literal |
| 5 | Scroll past 120px, mobile | Mobile top bar | Slides down into view; slides back up above 120px | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered CDP capture 22 Dec 2026, mobile 390x844 (2 transform events; 120px threshold from measured script/CSS) |
| 6 | Project link tapped, mobile | Whole page / incoming feature panel | Current page translates −100% (next) or +100% (previous) horizontally while the incoming panel translates in from the opposite side | 1000ms | cubic-bezier(0.16, 1, 0.3, 1); incoming panel starts after 20ms, cleanup after a further 1000ms | Measured CSS + script timeout literals |
| 7 | Down arrow activated, or anchor to top | Window scroll | Smooth scroll by exactly one viewport height | not recorded (browser smooth-scroll) | not recorded | Script behaviour |
| 8 | Scroll reaches one viewport height | Splash locker | Splash removed from document, scroll reset to top, background word becomes fixed | instant; no transition recorded | — | Script behaviour |
| 9 | Hover on links and captions | Link text | Underline appears (or disappears for rest-underlined links) | instant; no transition recorded | — | Measured CSS |
| 10 | "g" key pressed | Column-guide overlay | Visibility toggles, choice persisted | instant; no transition recorded | — | Script behaviour |
| 11 | Client/project row hover (studio sub-pages) | Masked client logo / preview image | Shown on enter, hidden on leave | instant; no transition recorded | — | Script behaviour |
| 12 | Description toggle (sub-pages) | Description text, arrow glyph ↓/↑ | Show/hide, arrow swaps | instant; no transition recorded | — | Script behaviour |

The shared easing cubic-bezier(0.16, 1, 0.3, 1) is a strong ease-out: fast start, long gentle settle. The lazy-image fade uses the plain `ease` keyword instead; the mobile top bar was recorded in rendered capture using the shared cubic-bezier easing over 1000ms. Nothing loops, nothing pulses, nothing parallaxes on scroll beyond the one-time splash removal and the gallery spacer shrink; if you find yourself adding scroll-triggered reveals, stop — the reference does not have them on the homepage.

## Responsive

There is exactly one breakpoint: 720px. At or below it, the layout is the mobile layout; at 721px and above, the desktop layout. No tablet-specific layout exists — a tablet in portrait gets whichever side of 720px its width falls on, and that inference from the single measured breakpoint is the honest extent of what is known. Rendered capture on 22 Dec 2026 covered desktop 1440x900 and mobile 390x844 (genuine CDP events: desktop 5, mobile 6); layout behaviour below is described from the stylesheet and script, with motion timings reconciled against that capture in §8A.

Mobile changes: columns drop from eight to two; page margin becomes 2rem; caption spacing becomes 1rem; the background word and all desktop-only elements are hidden; the splash shows its short mobile word; the ledger header becomes a normal relative block at least one viewport tall, its columns at least roughly half the viewport width tall with margin-sized bottom padding, stacking into two columns over several rows; the gallery becomes a single stacked column with side padding, each project full-width with generous space below (two line-heights plus the 6px rule size), captions underlined at rest. A mobile top bar exists on the mobile homepage and sub-pages (assembled from clones of the first two ledger columns): fixed at the top, two columns, pale background, a 6px black rule along its bottom inset by the margin, translated fully off-screen until the page is scrolled more than 120px, then sliding in over 1000ms with cubic-bezier(0.16, 1, 0.3, 1) as recorded in the 22 Dec 2026 mobile capture. Horizontal page transitions between projects (row 6 of the Motion Table) are mobile-only. The body never scrolls horizontally at any width.

## What does not exist

No navigation bar, hamburger menu, logo lockup, search, breadcrumb, or footer on the homepage. No hero headline, subheading, call-to-action button, or introductory paragraph — the name column and career ledger are the introduction. No services list, testimonials, client logo strip, statistics, pricing, contact form, email capture, social feed embed, map, or FAQ. No cards, chips, badges, tags, avatars, or icon set; the only glyphs are text arrows. No dark-mode toggle (the splash is black, the page is pale, and that is fixed), no language switcher, no cookie or consent banner, no chat widget, no back-to-top button. No carousel, slider, lightbox, video, audio, canvas, or WebGL. No keyframe animation, marquee, parallax, or scroll-jacking beyond the splash locker. If a component is not described in this specification, it is not on the page.

## Build

Build one static homepage plus plain placeholder destinations for the linked sub-pages. Structure: splash section (two masked words, one per breakpoint, plus the down-arrow link); fixed column-guide overlay; main element containing the fixed background word, the ledger header grid with its eight entries, and the gallery section with its spacer, two desktop halves, and the mobile stacked figures (the same four projects; use responsive CSS rather than duplicating content where practical, but duplicated mobile/desktop figure markup is acceptable if it keeps the staggered desktop widths exact). Define the measured constants once as CSS custom properties: background, ink, white, yellow, red, background-word grey, grid grey, body size, margin, border size, line-height, the shared easing, dim opacity, shadow, column count, caption spacing — with the mobile overrides inside the single 720px media query. Implement the script behaviours exactly as tabled: splash locker removal at one viewport of scroll with scroll reset; down-arrow smooth scroll of one viewport; gallery "in" state added on load so the spacer shrink runs; lazy images fading in on load with reserved aspect boxes; external links opening in new tabs; "g" key toggling the persisted column guides; mobile top bar appearing after 120px of scroll on mobile. Keep every timing from §8A and add no others.

## Verify

Check, in order: (1) First load shows only the black splash, the giant pale greeting word bleeding off-edge, and the down arrow bottom-left — nothing else. (2) Scrolling one viewport (or activating the arrow) removes the splash permanently and lands at the top of the ledger with no fade. (3) The ledger shows eight rule-topped columns on desktop, two on mobile, all text one 12px monospace size, headings bold only. (4) The grey background word sits behind the ledger on desktop and is absent on mobile; pressing "g" toggles the hairline column guides and the choice survives reload. (5) About one second after load the gallery spacer begins its two-second shrink and the four project images rise into view, staggered at their four different widths and top offsets, each with the soft offset shadow and an underlined caption with a right arrow. (6) Images fade in over 500ms as they load, with no layout jump. (7) Link hovers underline instantly; external links carry the appended arrow and open in new tabs; the name and caption links behave as specified. (8) At 720px and below: two columns, 2rem margins, stacked full-width projects, short splash word, no background word, no horizontal scrolling. (9) No cookie banner, menu, footer, button, rounded corner, unlisted colour, or invented animation appears anywhere. (10) Every name, studio, client, and link is fictional and every address is an `.example` address.
