---
title: Cinder and Chalice — Wine Bar Homepage
sourceUrl: https://lebedeau.com
siteType: Landing Page
author: tole
tags: restaurant, wine bar, hospitality, editorial, parallax
---

# Cinder and Chalice — Wine Bar Homepage

## Role

You are a senior front-end developer and interaction designer rebuilding a single hospitality homepage as a faithful, self-contained page. Work only from this specification. Every name, place, dish, price, and sentence below is fictional placeholder content invented for the rebuild; keep it fictional and do not substitute any real business, person, or address.

## Goal

Build the homepage of "Cinder and Chalice", a fictional candlelit wine bar and small-plates restaurant with a playful, confessional, old-chapel-meets-bistro personality. The page should feel hushed, warm, and slightly mischievous: a full-screen preloader emblem, a quiet fixed header, a large serif hero over a sandy ground with layered food imagery, a manifesto section with collaged photographs, a dark menu teaser whose photographs cycle and follow the pointer, a social photo strip, a gift-card module, and a spare footer. A hidden full-screen "house prophecy" overlay, opened from a small chalice icon in the manifesto, is the page's signature surprise. The result must read as one continuous, slow, editorial scroll rather than a stack of generic cards.

## Rules

- One page only: the homepage described here. Navigation items are visual links to in-page anchors or clearly fictional destinations; do not build sub-pages.
- Use only the fictional copy supplied in this specification. Contact details, if shown at all, must use `.example` addresses such as `hello@cinderandchalice.example`.
- All photography is represented by labelled placeholder boxes (for example, a muted rectangle captioned "Placeholder: overhead sharing plates"). Never hot-link real photography and never use stock-photo URLs.
- Do not include any cookie banner, consent dialog, newsletter popup, age gate, chat widget, or promotional modal. The only overlay on the page is the fictional house-prophecy panel described below, opened deliberately by the visitor.
- Motion must be slow and soft. Nothing bounces, spins, or flashes. Respect `prefers-reduced-motion` by disabling parallax, the image cycle, and reveal offsets while keeping all content visible.
- Text must remain fully readable with JavaScript disabled: reveals may enhance, never gate, the content.
- Keep the palette and type system in §1. Do not introduce additional accent colours, gradients, drop shadows, or rounded card chrome beyond what is specified.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these, in these roles):

- Deep ink green-black `#25282b` — primary text on light grounds, dark section ground, footer rules, and button ink.
- Warm sand `#d1c5b6` — hero ground, large display text on the dark menu ground, and quiet borders.
- Stone grey `#707070` — secondary text, captions, and muted interface details.
- Pale parchment `#eae9e4` — manifesto ground and other light section fields.
- Cream `#eae8d0` — preloader ground.
- Blush paper `#f1ebe5` — occasional light text and panel tint.
- White — gallery and gift-card grounds, and header text over imagery.

The overall impression is parchment, sand, and ink; colour comes from the food photography placeholders, not from interface chrome.

Type system, described by character rather than by name:

- Display serif: a light-weight (300), high-contrast old-style serif with soft bracketed serifs and a slightly literary feel. It carries the hero headline, section titles, and the prophecy overlay. Section titles sit around 2rem on small screens and 2.625rem on larger screens, with a line-height near 1.17. The hero headline is larger and tightly set, in a narrow measure (about 300px on mobile, 500px on desktop).
- Interface sans: a neutral, grotesque humanist sans used for navigation, labels, and body copy. Navigation items are small (about 0.9375rem), uppercase, letter-spaced by roughly 1.5px, and light in weight. Eyebrow labels such as the gallery heading are about 1.125rem, uppercase, with generous space beneath. Body copy is about 0.875–1.125rem with comfortable leading.
- A script-like accent word may appear as a small handwritten-style graphic label near the manifesto title (a placeholder image labelled "Placeholder: handwritten amen-style accent"), never as live text.

Layout rhythm: wide side padding (about 35px on mobile, 72px on desktop), long vertical section padding (around 80px), hairline dividers in ink, and asymmetric image placement that overlaps section edges slightly. Corners are square throughout; the only circles are the chalice icon badge and the custom cursor follower.

## Preloader

On first load, a fixed full-viewport cream panel (`#eae8d0`) covers the page, centred with a small emblem placeholder labelled "Placeholder: chalice emblem with motto" and generous horizontal padding (about 15% each side). It holds briefly — the page declares a 1000ms preloader delay — then fades/slides away to reveal the hero, and is removed from the accessibility tree. It must never block content for more than a moment, must not reappear on in-page navigation, and must be skipped entirely under reduced-motion or no-JavaScript conditions. There is no progress bar, percentage, or spinner text.

## Header and navigation

A fixed header sits over the hero. On desktop it is quiet and transparent: a centred or left-anchored wordmark placeholder ("Placeholder: Cinder and Chalice wordmark") in white, primary actions "Menu" and "Reserve" as uppercase letter-spaced links, and a row of smaller secondary links — "About", "Gift Cards", "Visit Us", "Careers", "Groups and Events" — plus a small language toggle reading "FR" (a visual toggle only; it does not need to translate the page). Header links are white over the hero and ink over light sections, transitioning colour smoothly. The header can hide on downward scroll and return on upward scroll; keep this gentle and never let it trap focus.

Link treatment: each nav item is an inline-block word whose letters/word fade in on load (word-opacity reveal), with an underline that scales in from the left on hover and for the current item. Hover states are opacity and underline changes only — no background pills.

On mobile, the header reduces to the wordmark and a menu button. The opened mobile menu is a full-screen ink panel with large serif primary items ("Menu", "Reserve") followed by the secondary links, each item fading/sliding in with a short stagger, plus a close control. Closing returns focus to the menu button.

## Hero

The hero fills the first viewport on the warm sand ground (`#d1c5b6`), overflow hidden. Its headline, in the light display serif, reads:

> "Pleasures and small sins of the soil"

The headline is set in a narrow measure and reveals word by word (opacity, slight upward settle). Two layered images sit behind and beside the type: a large overhead sharing-plates photograph placeholder ("Placeholder: overhead sharing plates on a dark table") and a smaller texture placeholder ("Placeholder: crumpled linen texture"). On desktop both drift at different parallax speeds while scrolling (declared speeds 25 and 15 respectively); on mobile, static equivalents of the same two placeholders are used without parallax. A small motto lockup — a chalice icon placeholder above two stacked serif lines, "Taste and see / the pour is good" — anchors a corner of the hero. There is no hero button, no search field, and no booking widget in the hero itself; "Menu" and "Reserve" live in the header.

As the visitor begins to scroll, a stack of food photographs in the following menu section cross-fades through its images; in the hero itself the mood stays still and typographic.

## Manifesto (about teaser)

Ground: pale parchment (`#eae9e4`). A small circular chalice icon placeholder sits near the top of the section and acts as a button that opens the house-prophecy overlay (see below); give it an accessible label such as "Open the house prophecy". Beside the title, the handwritten accent placeholder appears with a short delayed fade.

Title, in the display serif at section-title size:

> "Wine and the small sins of the soil"

Two paragraphs of body copy follow, in a readable measure:

> "Step into our hushed little chapel of appetite and let yourself be tempted by exceptional bottles, plates made for passing around, and pleasure that is almost — but never quite — a sin. Everyone is welcome at this table, devoted collectors and the happily curious alike: no pleasure is guilty within these walls."

> "Taking our cues from the aromatic lines of each wine, we build a menu of sharing plates that honour nearby farms and pair precisely with what is in the glass. Everything is poured by the glass, so you can wander new wine country, near and far, one taste at a time."

A text link "Learn more" with a small arrow follows; the arrow nudges and the link text shifts on hover (500ms ease). Three photographs are collaged asymmetrically around the text — dining room, a poured glass, a plated dish — each a labelled placeholder. On desktop they parallax at declared speeds 15, 30, and −40 (the third drifting against the scroll); on mobile they stack statically. The collage overlaps the section's lower edge slightly, leading the eye into the dark menu section.

## House prophecy overlay

Clicking the chalice icon opens a fixed, full-viewport overlay in ink with parchment text, laid out as a centred column with space-between rhythm and wide side padding (35px mobile, 72px desktop). Content, top to bottom: a small eyebrow "The House Prophecy", a large serif line "Taste and see whether the pour is good", an emblem placeholder ("Placeholder: prophecy emblem"), and the two stacked motto words "We have" / "wine" in large serif. A close control sits in a corner. Opening animates the circle badge, title, image, and button in sequence with rising fades; closing reverses with shorter fades. The overlay traps focus while open, closes on Escape, and returns focus to the chalice button. It is a piece of theatre, not a form: no inputs, no sign-up, no purchase path inside it.

## Menu teaser

Ground: deep ink (`#25282b`). The section is dominated by a tall stack of nine food photograph placeholders ("Placeholder: menu photograph 1" through "Placeholder: menu photograph 9") occupying the same frame; while the section is in view they cross-fade/cycle one after another so the frame feels alive, and the cycle pauses when the section leaves the viewport or under reduced motion (showing the first frame). Over or beside the frame, the section title in sand-coloured display serif reads:

> "A menu worth confessing to, honouring wine and soil"

A circular hover-follow button links to the fictional menu destination: a ring containing the word "Menu" as a graphic label and a white arrow. On desktop the button gently follows the pointer within the section (a custom cursor follower, easing behind the pointer) and its label/arrow swap emphasis on hover; on touch devices it is a static, clearly tappable circle. The whole section should feel like a dark, appetising pause between the parchment manifesto and the white gallery.

## Social gallery

Ground: white, with about 80px of top padding. An uppercase sans eyebrow reads "Instagram" (as a generic label for the fictional account `@cinderandchalice.example`), followed by a "Follow" text link with arrow. Below, a grid of square photo placeholders ("Placeholder: social photograph") in muted food tones, edge-to-edge with hairline gutters. The grid is decorative: images are not individually linked, there are no captions, like counts, or comment UI, and nothing loads from a real social network. On mobile the grid collapses to fewer columns while keeping squares square.

## Gift card module

Ground: white, about 80px vertical padding. A two-part layout: text on one side, a tilted gift-card placeholder ("Placeholder: printed gift card") on the other. Headline in display serif:

> "Give someone a taste they will remember"

A single text link "Buy a gift card" with arrow points to a fictional destination (`https://giftcards.cinderandchalice.example`). No prices, denominations, or checkout elements appear on the homepage.

## Footer

A hairline ink divider opens the footer. It is spare: a row of three small partner-badge placeholders ("Placeholder: sister restaurant badge"), then a bottom row with "© All rights reserved, Cinder and Chalice 2026", "Experience designed by Studio Fable" (fictional credit), and a "Privacy policy" link. Footer items fade in as a staggered list when the footer enters view. There is no newsletter form, no address block, no opening-hours table, and no map in the footer.

## Custom cursor

On fine-pointer desktop devices, a small circular cursor follower trails the pointer with a soft lag, changing state over interactive elements (for example, expanding over the menu hover-follow button). It never replaces the native cursor's usability: links and buttons remain obviously interactive without it, and it is absent on touch devices and under reduced motion.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must be implemented conservatively (short, soft, and removable under reduced motion) rather than invented as a signature effect. A CDP re-capture at 1440×900 and 390×844 measured genuine animation events in both viewports (desktop header/navigation transitions; mobile header hide and text-link transitions, detailed in the rows below); effects not fired during that capture keep their prior evidence label or "not recorded" and no duration has been invented for them.

| Element / trigger | Effect | Duration | Easing / notes |
|---|---|---|---|
| Preloader on load | Cream panel holds, then leaves to reveal hero | 1000ms declared delay; exit duration not recorded | Soft fade/slide; skip under reduced motion |
| Header wordmark on load | Opacity fade-in with delay | 500ms delay declared; duration not recorded | Word/opacity reveal family |
| Nav words on load / hover | Word-opacity reveal (opacity + transform, CDP-measured on desktop); underline pseudo-element scales in from left (CDP-measured) | 500ms words; 300ms underline | Ease for words; ease-in-out for underline; current item underline fully scaled |
| Header on scroll (mobile, CDP-measured) | Header fades and translates away as it hides | 500ms | Ease; opacity + transform together |
| Language toggle label on hover (desktop, CDP-measured) | Label opacity transition | 500ms | Ease |
| Hero headline on load | Word-by-word opacity reveal with slight rise | 1500ms per word group (script literal) | Custom ease, fast start settling softly; delays 200–800ms across groups |
| Hero images on scroll | Parallax drift at two speeds | Scroll-linked; declared speeds 25 and 15 | Desktop only; static on mobile |
| Manifesto title on scroll into view | Word-by-word opacity reveal | 1500ms (script literal) | Custom ease; handwritten accent fades with 200ms delay |
| Manifesto photographs on scroll | Parallax drift, one against scroll direction | Scroll-linked; declared speeds 15, 30, −40 | Desktop only |
| Text links ("Learn more", "Follow", "Buy a gift card") on hover | Text shifts (margin, CDP-measured on mobile); arrow opacity changes (CDP-measured) | 500ms text shift; 600ms arrow | Ease for text; ease-out for arrow |
| Menu photograph stack in view | Cross-fade cycle through nine frames | Cycle interval not recorded; frame fade 500ms (script literal) | Pauses off-screen and under reduced motion |
| Menu hover-follow button | Follows pointer within section; label/arrow emphasis swap | 500ms follower lag (script literal) | Strong ease-in-out; static circle on touch |
| Prophecy overlay open | Badge, title, image, button rise and fade in sequence | 1000ms each (script literal) | Custom ease; delays 800–1100ms across elements |
| Prophecy overlay close | Elements fade and sink, panel scales away | 500ms each; panel 800ms with 500ms delay (script literal) | Custom ease |
| Mobile menu open/close | Panel and items fade/slide with stagger; logo and close control fade | 500ms items; logo 500ms with 900ms delay; close 300ms with 1000ms delay (script literals) | Custom ease |
| Custom cursor follower | Trails pointer, rotates/scales over targets | 500ms follow; 100ms tight follow state (script literals) | Fine pointers only |
| Footer list on scroll into view | Staggered opacity reveal | 1000ms (script literal) | Custom ease |
| Generic interface transitions (colour, opacity, transform) | Header colour change, hover states | 300–600ms (measured stylesheet range; most common 500ms ease, 300ms ease-in-out, 600ms ease-out) | Ease / ease-in-out |
| Marquee strip (if a scrolling motto strip is added between sections) | Linear infinite horizontal loop | Duration not recorded | Linear, infinite; pause under reduced motion |
| Gallery grid hover | Not recorded | Not recorded | Keep static or a plain opacity change |
| Gift-card image on scroll | Not recorded | Not recorded | Keep static |

## Responsive

Two layout families are specified: a small-screen layout (side padding about 35px, stacked collage, static hero images, full-screen mobile menu, section titles near 2rem) and a large-screen layout (side padding about 72px, parallax collage, hover-follow menu button, section titles near 2.625rem), switching around the 600px and 1200px breakpoints found in the stylesheet. The custom cursor and hover-follow behaviours are disabled at and below 1200px. Verification honesty: the responsive behaviour above is specified from the measured stylesheet breakpoints and the two viewport families; intermediate widths between the breakpoints were not separately verified, so interpolate padding and type smoothly and check that the hero headline measure and collage never overlap text at tablet widths. The prophecy overlay and mobile menu must remain fully usable at 390px wide, and the menu photograph frame must keep a stable aspect ratio at every width so the cross-fade never shifts layout.

## What does not exist

- No cookie or consent banner, popup, age gate, newsletter modal, or chat widget.
- No online booking widget, date picker, or reservation form on the homepage; "Reserve" is a link only.
- No menu listing, dish prices, wine list, or tasting notes on the homepage.
- No address, map, opening hours, phone number, or contact form on the homepage.
- No real social feed, embedded posts, like/comment counts, or follower numbers.
- No prices or checkout for gift cards; a single outbound fictional link only.
- No testimonials, reviews, press logos, awards row, or chef biography section.
- No video background, audio, or autoplaying media of any kind.
- No search, account, cart, or language translation functionality (the "FR" toggle is visual only).

## Build

Build a single self-contained page with semantic landmarks (header, main, sections with accessible names, footer), the preloader, header, hero, manifesto, prophecy overlay, menu teaser, gallery, gift-card module, and footer in that order. Implement reveals with an intersection-observer pattern (word-split headlines, opacity/rise), parallax with a lightweight scroll-linked transform on desktop only, the menu image cycle with a pausable timer, the hover-follow button and cursor follower with pointer events and easing, and the overlay/menu with proper focus management. All imagery is labelled placeholder boxes with the exact captions given above; all copy is the fictional copy given above. Keep the ink/sand/parchment palette exact, corners square, and shadows absent. The page must work with JavaScript disabled (all content visible, overlay and mobile menu reachable through native disclosure patterns or plain links) and must honour reduced-motion preferences throughout.

## Verify

- Load the page: preloader appears briefly on cream, then the sand hero with word-by-word headline reveal; no consent banner or popup ever appears.
- Scroll the full page: manifesto collage parallaxes on desktop (one image against the scroll), menu photographs cycle only while visible, footer items stagger in.
- Open and close the prophecy overlay by pointer, keyboard, and Escape; focus is trapped while open and returned on close.
- Hover every nav item and text link: underline/arrow motion matches the 300–500ms soft timing; menu button follows the pointer on desktop and is a static tappable circle on touch.
- Resize through 390px, 768px, and 1440px: no overlapping text, stable menu frame, usable mobile menu and overlay at 390px.
- Disable JavaScript and enable reduced motion in turn: all copy and placeholders remain visible and readable, nothing is stuck hidden, and no parallax or cycling occurs.
- Search the built page for any real business name, address, price, or non-`.example` contact detail: there must be none.
