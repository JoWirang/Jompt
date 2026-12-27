---
title: Pippa Lorne Poster and Art Shop
sourceUrl: https://antoinecorbineau.com/
siteType: Shopping & Retail
author: tole
tags: illustration, posters, maps, print-shop, colourful
---

# Pippa Lorne Poster and Art Shop

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional illustrator's poster and art shop called Pippa Lorne Creative Studio. Work as if handing over a joyful, production-ready storefront: semantic, accessible, responsive, and playful in its motion without ever blocking shopping. Every name, artwork title, price, and sentence below is invented for this build; do not substitute any real artist, band, programme, city artwork, client, or copy.

## Goal

Build one long, bright, editorial shop homepage that sells illustrated posters, map prints, and paintings. The page must feel like a poster wall that happens to be a store: a sticky pill navigation with a Shop / Work sun toggle, a full-height split hero with enormous compressed uppercase type whose letters bounce in one by one in rotating colours and a cursor colour-trail over the hero artwork, a filterable catalogue of many print cards with size selectors and Add buttons, a wishlist heart on every card, a cart drawer with a curved suggestion carousel, search and contact overlays, a scrolling benefits marquee, and a footer with an oversized studio name, link columns, and a newsletter signup. A visitor should be able to browse by category, change a print size, add items to a basket, save favourites, search titles, and find help or commission contact details without leaving the page.

## Rules

- Fictional content only. Use the invented names, titles, and copy in this specification. Contact addresses use the `.example` domain, for example `shop@pippa-lorne.example` and `studio@pippa-lorne.example`. Links that leave the page point to `https://pippa-lorne.example/` placeholders or to in-page anchors.
- Media is never real photography or artwork. Every poster, painting, portrait, and icon area is a labelled placeholder box: a flat panel in one of the §1 colours with a small uppercase caption such as `[ Illustrated map poster — placeholder ]`, simple geometric shapes (sun, waves, rooftops, stars) drawn with CSS or inline SVG, and the correct aspect ratio. No external image URLs, no stock libraries, no generated pictures, and no reproduction of any real illustration.
- No cookie banner, consent bar, privacy pop-up, chat widget, or tracking notice of any kind, even as decoration.
- Colour is rationed to the seven measured values in §1 plus plain white used as a word only (button text on dark pills, card ground). Poster placeholders may combine those colours freely; interface chrome stays mostly white, beige, black, and orange.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; either leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop both marquees, the letter bounce, the cursor trail, and the colour-cycling hover; keep all content fully visible without animation, with headline letters already in place and in black.
- Keyboard and touch parity: filters, size selectors, Add buttons, wishlist hearts, drawers, search, and the newsletter form all work by keyboard with a visible focus ring; nothing important is hover-only, and the cursor trail is decoration only.
- One page only. Shop is this page; Work, Info, account, and product links are in-page anchors or drawer states, not separate routes. Adding to the basket updates local state only; there is no checkout.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Sky blue: hero letter colour, trail colour, highlights: `#b0dfee`
- Poster orange: primary accent, active states, Add-button hover, cart badge: `#eb5025`
- Poster yellow: letter colour, sticker and badge fills: `#ffe845`
- Warm beige: card hover ground, wishlist and panel fills: `#eff0ea`
- Poster pink: letter colour, trail colour, sticker fills: `#ff98d0`
- Teal green: letter colour, trail colour, intro and footer accents: `#0d8774`
- Black: headline ink, dark pills, footer ground accents: `#000`

Plain white is the page and card ground and the text colour on black and orange pills; it is named as a word in this specification and never given a hex value, so the seven values above remain the entire hex palette. Colour behaviour: the five bright values cycle through headline letters in the order pink, yellow, orange, blue, green before each letter settles to black; the same family (blue, green, orange, pink) forms the hero cursor trail and the colour-cycling cart hover.

Typography is described by character, not by named proprietary faces. Two voices:

1. **Compressed display sans** — a tall, narrow, bold grotesque, always uppercase, with very tight leading and negative tracking, used for headlines, product titles, prices' companion labels, and the footer name. Measured scale: large headline `86px` on small screens rising to `165px` on desktop, line-height `78%`, letter-spacing about `-0.03em`; medium headline `60px` rising to `100px`, line-height `0.8`; small headline `30px` rising to `40px`, line-height `90%`. Product titles use the small step; section and overlay titles use the medium step; the hero and footer name use the large step.
2. **Neutral text sans** — a clean, even grotesque for body copy, buttons, and labels. Large body `30px` rising to `40px` at line-height `100%` (hero introduction); medium body `20px` rising to `24px` at `130%`; small body `18px`. Labels are uppercase: medium label `16px`, small label `12px`, both line-height `120%`, used for navigation, filters, sizes, prices' units, and footer links. A bold uppercase extra-small headline at `20px` rising to `22px`, line-height `110%`, covers card sub-headings and drawer titles.

Geometry: base spacing unit `0.25rem`; page side padding `20px` (`px-5` rhythm) at every width, header inset `20px` on desktop. Corner radii are generous and consistent: `10px` for cards, artwork, and panels; `20px`–`30px` for large panels; fully round (`60px`-plus pill radius) for buttons, filter chips, size selectors, and the cart badge; `50%` circles for icon buttons, trail dots, and the colour dot. Borders are rare and thin; separation comes from beige fills and white space rather than rules. Artwork placeholders sit in a near-square frame (aspect about `1.1`) with `20px` inner padding, so each poster floats inside its card like a print on a wall.

## §2 Announcement marquee and sticky header

At the very top, a thin announcement strip carries one repeated message in small uppercase type, separated by wide gaps (`50px` between repeats, `50px` trailing padding), scrolling sideways in an endless linear marquee: “Free shipping across the country :)” repeated enough times to fill twice the viewport width, translating to `-50%` and looping. The measured loop is 50000ms on desktop and 70000ms below the desktop breakpoint (§8A). It is decorative; the same message also appears in the footer benefits marquee, and reduced-motion stops it with the first repeat readable.

Below it, a sticky header stays pinned to the top with `20px` padding on desktop and tighter padding on mobile, above all content, on a transparent ground so artwork slides beneath. Its centrepiece is a pill-shaped Shop / Work switch: two uppercase labels, Shop and Work, with a small sun glyph between them. The active side is marked in orange; switching slides and half-turns the sun toward the chosen side with the measured elastic motion (§8A: 1000ms toward Work, 1500ms back toward Shop on desktop; 1500ms each way for the smaller mobile sun, travelling `21px` instead of `31px`), and hovering either label previews a quarter-turn of the sun over 300ms. In this build Shop shows the catalogue below; Work swaps the main region to a simple portfolio placeholder panel (grid of labelled commission placeholders with a contact line) using the same fade family, and switching back restores the shop with scroll position kept.

Around the switch: text links Info and Contact (Contact opens the contact overlay in §7; Info scrolls to the footer), an account link and a wishlist link with small glyph placeholders and uppercase labels, a search button that opens the search overlay in §7, and a round orange cart button with a bag glyph and a count badge that appears once the basket is non-empty; hovering the cart button cycles its background through blue, orange, yellow, green, and pink over the measured 600ms loop (§8A). On mobile the header collapses to a burger button, the Shop / Work switch with its smaller sun, and the cart button; the burger opens a full-width menu panel listing Shop, Work, Info, Contact, account, and wishlist, with the active item in orange. The menu panel's exact choreography beyond the 300ms transition family is not recorded.

## §3 Hero

The hero fills the first viewport height on desktop and splits into two equal columns; on mobile the artwork column comes first at about `40vh` tall, then the type column beneath. The left column has `20px` side padding, generous top padding on desktop (`80px`), and distributes its content between top and bottom. At the top, the H1 in the large compressed display voice, three stacked lines: “Poster / And art / Shop”. Each letter is its own masked span: letters start translated down `110%` and rotated `-15deg`, then bounce up to place with an elastic ease over 800ms, each delayed by a random 100–400ms, wearing a rotating bright colour (pink, yellow, orange, blue, green) that flips to black a few hundred milliseconds after landing (§8A). Hovering a settled letter later makes it dip `5%`, tilt by a random few degrees, flash its colour again, and spring back — two 500ms elastic legs, colour restored to black after 600ms. The headline must remain fully readable with JavaScript disabled or reduced motion on: letters in place, black, no mask clipping.

At the bottom of the left column, an introduction paragraph in large body type, about a third of the viewport wide on desktop: “Hey! I'm Pippa Lorne, an artist and illustrator who loves playing with” — followed inline by a small `24px` colour dot that continuously interpolates through blue, green, orange, and pink as the pointer moves horizontally across the window — “colours. Here is my collection of posters and paintings.” The dot is decorative (`aria-hidden`); the sentence reads correctly without it.

The right column is the hero artwork: a full-bleed placeholder panel with `6px` padding and `10px` rounded corners, labelled `[ Illustrated continent map poster — placeholder ]`, filled with flat §1-colour shapes suggesting a crowded illustrated map (coastline blobs, tiny rooftops, a sun, waves) without copying any real artwork. Moving the pointer over this panel leaves a trail of `52px` coloured circles spaced about `5px` apart along the pointer path, each in the current trail colour (cycling blue, green, orange, pink per burst); when the pointer stops for 150ms or leaves the panel, the dots shrink and fade over 400ms and the colour advances for the next burst (§8A). The trail never intercepts clicks, is disabled for touch and reduced motion, and the panel itself is a link scrolling to the catalogue.

## §4 Catalogue filters and sorting

Directly under the hero, the catalogue section has `20px` side padding, `32px` top padding rising to `48px` on desktop, and `80px` bottom padding. A filter bar sits above the grid with `48px` of space beneath it. On the left, a “Filters” label and a row of category chips, each an uppercase label with its count in parentheses: Bands (18), Fun (30), Maps (54), Paintings (61), Screen Stories (12), and All (166). The active chip is filled (black ground, white text, extra side padding); inactive chips are plain text that gain padding and a beige ground on hover, all with the measured 300ms colour-and-padding transition (§8A). Choosing a chip filters the grid in place to that category, moves the active fill, and updates a visible collection name and count; All restores everything. On mobile the chips collapse into a single select styled as a pill showing the current category and count.

On the right of the filter bar, a “Sort by” pill select with options New, Price low to high, Price high to low, and Title A–Z; changing it re-orders the visible cards and updates the pill's displayed label. Filtering and sorting are instant state changes; any card entrance choreography beyond the 300ms family is not recorded, so cards simply appear. A results line for screen readers announces how many prints are showing.

## §5 Product grid and cards

The grid shows three columns on desktop, two on small screens, with modest gaps, and holds many cards — build at least twenty-four fictional prints spanning all five categories so filtering feels real, and state in a small note under the grid that the full fictional catalogue holds 166 pieces. Each card is a rounded `10px` panel with `36px` bottom padding whose ground turns beige on hover (300ms family). Inside, top to bottom:

- A wishlist heart button at the top right, a small outline heart glyph on a round hit area; hovering rotates it `-12deg` and scales it to `1.1` over the measured 150ms overshoot ease (§8A). Clicking fills the heart black, saves the print to the wishlist count in the header, and shows a small toast (“[Title] added to your wishlist”) that slides in, rests about 2000ms, and leaves over 300ms; clicking again un-fills and removes it.
- The artwork placeholder: a near-square (aspect about `1.1`) link area with `20px` padding (`40px` top), containing a flat-colour placeholder panel labelled `[ Poster artwork — placeholder ]` with simple shapes per category (map blobs for Maps, a guitar-ish silhouette for Bands, rooftops for Fun, a framed canvas for Paintings, a television outline for Screen Stories). Hovering tilts the artwork `-5deg` over 300ms with the measured ease (§8A). The link points to `#catalogue` (no product pages are built).
- A centred row pairing the title in small compressed headline type with the price in large body type, for example “Cheeses of the Northland” beside “29.90 €”. Prices use the measured ladder: most prints `29.90 €`, larger or special pieces `39.90 €` or `49.90 €`, and original paintings `149 €` or “Price on request”.
- A centred control row: a size select pill (options such as `40x30 cm`, `50x70 cm`, `70x100 cm`, varying by print) and a black Add pill button, minimum width about `85px`, height `40px`, white uppercase small label, turning orange on hover (300ms family). Changing the size updates the displayed price to that size's price; a sold-out size disables Add and relabels it “Sold out”. Behind the size-and-Add row sits a sliding pill highlight (`85px` by `30px`, fully rounded, translucent white) that rests behind Add, turns orange when the form is hovered, and slides to the left end when the size selector is hovered, over the measured 300ms (§8A). Clicking Add puts the chosen size in the basket, increments the cart badge, and opens the cart drawer (§6); the button briefly disables while adding, with no invented spinner timing.

The twenty-four fictional prints (title — category — sizes — base price): “Cheeses of the Northland” — Fun — 40x30 / 70x50 / 100x70 cm — 29.90 €; “Wines of the Valley” — Maps — 50x70 cm — 39.90 €; “The Southern Continent” — Maps — 50x70 / 70x100 cm — 39.90 €; “The Folks Downstairs” — Fun — 70x50 cm — 29.90 €; “Flying House” — Fun — 70x50 / 100x70 cm — 29.90 €; “Rocket Cottage” — Fun — 40x30 cm — 29.90 €; “Lost Ferry” — Fun — 50x70 cm — 29.90 €; “Camping Weather” — Fun — 40x30 cm — 29.90 €; “Cathedral of Bells” — Maps — 40x30 / 50x70 cm — 29.90 €; “The Yellow Crane” — Fun — 50x70 cm — 29.90 €; “Harbour City by Night” — Maps — 50x70 / 70x100 cm — 39.90 €; “Old Town Rooftops” — Maps — 40x30 cm — 29.90 €; “Island of Pines” — Maps — 30x40 cm — 29.90 €; “The Whole Wide World” — Maps — 70x100 cm — 49.90 €; “Alphabet of Small Things” — Fun — 50x70 cm — 29.90 €; “Weird Fishes” — Fun — 50x70 cm — 29.90 €; “Cool Cars” — Fun — 70x50 cm — 29.90 €; “Bouquet No. 4” — Paintings — original — 149 €; “The Raft” — Paintings — original — Price on request; “Castle Fun, Black” — Paintings — 30x40 cm — 39.90 €; “Dino Island” — Paintings — 50x70 / 70x100 cm — 39.90 €; “Winter Is Coming to the Village” — Screen Stories — 40x30 cm — 29.90 €; “The Night Shift” — Screen Stories — 40x30 cm — 29.90 €; “The Velvet Static” — Bands — 40x30 cm — 29.90 €. Mark two sizes across the grid as sold out so the disabled state is visible, and give each placeholder a different §1 colour pairing so the grid reads as a poster wall.

## §6 Cart drawer

Adding an item, or clicking the cart button, opens a cart drawer from the side over a dimmed page; page scroll locks while it is open, and a close button, the Escape key, or clicking the dimmed area closes it. The drawer ground is warm beige with `10px` rounding on its inner panels. Empty state: a medium headline “Your basket looks empty” and a button scrolling back to the catalogue. Filled state: one row per distinct print-and-size with a small artwork placeholder, title, chosen size, unit price, quantity stepper (minus and plus round buttons; minus disables at one, plus disables at a stated stock cap), line total, and a remove link; a subtotal row; and a black pill “Checkout” button that, in this build, shows an inline note that checkout is a placeholder and never leaves the page. Quantity and remove changes update totals immediately; their exact transition choreography is not recorded.

Beneath the items (or beneath the empty message), a suggestion carousel titled “You may also like” shows two prints per view on desktop and one below `768px`, looping, with arrow buttons, no pagination dots, `10px` gaps, and `80px` side padding so neighbours peek in. The slides sit on a shallow arc: each slide is translated down and rotated according to its distance from the carousel centre, recomputed every animation frame as it moves, so the row curves like a smile. Each suggestion card reuses the §5 card anatomy in miniature (placeholder, title, price, size select, Add). Carousel slide speed and easing were not separately recorded; use the 300ms family and note the substitution in a comment.

## §7 Search, contact, and account overlays

Search: the header search button opens a full-width overlay panel with a huge medium-headline input (placeholder “Search”, placeholder text in translucent black), a close button, and, as the visitor types, a live list of matching fictional print titles with category labels; choosing a result closes the overlay, sets the filter to that print's category, and highlights the card briefly. The overlay ground animates from transparent to half-black with a growing white border over the measured 300ms (§8A), and its round call-to-action scales from `0` to `1` over 300ms ease. No results shows “Nothing found — try Maps or Fun”.

Contact: the Contact link opens a centred panel (rounded `10px`, off-white ground named as a word only, minimum height about `360px` on desktop, stacking on mobile) with two blocks. “Care / Shop — For any question about shop orders, delivery, or returns…” with `shop@pippa-lorne.example` and a copy button that swaps its label to “Copied” for 3000ms (§8A). “Studio / Work — Available for collaborations and commissions worldwide.” with `studio@pippa-lorne.example` and the same copy behaviour. A Close button dismisses it; Escape and backdrop click also close.

Account and wishlist links are inert anchors to `#catalogue` in this build (no login is built); the wishlist link additionally shows the saved count when it is above zero. A first-visit newsletter panel may appear once, offering “10% off your first order” with an email field and a dismiss button; it must never block the catalogue for keyboard users, must be dismissible with Escape, and its entrance timing is not recorded, so it uses the 300ms family. No other pop-ups exist.

## §8 Push strip, benefits marquee, and footer

Below the catalogue, a push strip of large artwork placeholders (three to five panels in §1 colours, labelled `[ Studio artwork — placeholder ]`, small sticker-like glyph placeholders — a dog, a lighthouse, a bicycle, a guitar, a palette — scattered at the corners, rotating slightly on hover with the 150ms overshoot ease) leads into the footer. Its exact scroll choreography is not recorded; keep it static apart from hover.

The footer opens with a benefits marquee: three phrases — “Free shipping across the country”, “Returns within 15 days”, “Made with care in the studio” — repeated as a group many times, scrolling in the 10000ms linear marquee loop (§8A), uppercase small labels with generous gaps. Beneath it, the studio name stacked in the large compressed voice across three lines — “Pippa / Lorne / Creative Studio” — in black on white or beige, with a large sticker glyph placeholder beside it. Link columns in uppercase small labels: Care, FAQ, Stockists, About, Exhibitions, Clients, Workshops — all inert anchors to `#footer`. A newsletter block headed “Sign up” with the line “New artwork, collaborations, workshops, and more.”, an email input, a consent checkbox with the sentence “I accept the privacy policy”, and a black pill submit; submitting a valid address replaces the block with “Thank you — please check your inbox.” Bottom row: “2026 © All rights reserved”, “Legal notice”, “Terms of sale”, “Privacy choices”, and “Site by Studio North” as inert text links. No social feed, map, or third-party widget is embedded; any social links are plain text pointing to `https://pippa-lorne.example/`.

## §8A Motion Table

Measured rows only. “Rendered” means observed running in a real browser at desktop 1440×900 and/or mobile 390×844; “CSS” means read from the site's own stylesheets; “JS” means a literal in its scripts. Unobserved behaviour is listed as not recorded and must not be given invented timings.

| # | Trigger / element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| 1 | Page load, hero headline letters | Each letter rises from `110%` down and `-15deg` to place, random 100–400ms delay, colour flips to black shortly after landing | 800ms | elastic.out(1, 0.4) | JS literal + rendered |
| 2 | Hover on a settled headline letter | Letter dips `5%`, tilts a random few degrees, flashes colour, springs back; black restored after 600ms | 500ms + 500ms | elastic.out(1, 0.4) | JS literal |
| 3 | Shop / Work sun toggle, desktop | Sun slides `31px` and half-turns toward Work; returns toward Shop | 1000ms / 1500ms | elastic.out(1, 0.4) | JS literal |
| 4 | Shop / Work sun toggle, mobile | Smaller sun slides `21px` and half-turns, either direction | 1500ms | elastic.out(1, 0.4) | JS literal |
| 5 | Hover on Shop / Work labels | Sun previews a quarter/half turn and settles back on leave | 300ms | power2.in | JS literal |
| 6 | Announcement marquee | Repeated message translates to `-50%`, loops forever | 50000ms desktop / 70000ms mobile | linear | Rendered, both viewports + CSS |
| 7 | Benefits and generic marquees | Track translates `-50%` (or `-100%` full variant), loops forever | 10000ms | linear | Rendered, both viewports + CSS |
| 8 | Filter chips, buttons, card grounds, drawer panels, sliding form highlight | Colour, background, border, padding, visibility, and opacity transitions | 300ms | cubic-bezier(0.25, 0, 0, 1), also ease and cubic-bezier(0.4, 0, 0.2, 1) variants | Rendered, both viewports + CSS |
| 9 | Delayed panel transitions | As row 8 with a short delay | 300ms after 150ms delay | cubic-bezier(0.25, 0, 0, 1) | CSS |
| 10 | Wishlist heart and sticker hover | Rotate `-12deg`, scale to `1.1` | 150ms | cubic-bezier(0.01, 0, 0.62, 2.01) | CSS |
| 11 | Card artwork hover | Artwork tilts `-5deg` | 300ms | cubic-bezier(0.25, 0, 0, 1) | CSS |
| 12 | Cart button hover | Background cycles blue → orange → yellow → green → pink, loops | 600ms | linear, stepped colour stops | CSS keyframes |
| 13 | Hero cursor trail dots | Dots appear along pointer path (`52px`, `5px` spacing); after 150ms stillness or pointer leave, shrink and fade | 400ms fade | default ease (transition on transform/opacity) | JS literal |
| 14 | Hero colour dot | Fill interpolates blue → green → orange → pink with pointer x-position | continuous, no duration | n/a | JS literal |
| 15 | Search overlay | Ground fades to half-black, white border grows; round action scales `0 → 1` | 300ms | cubic-bezier(0.25, 0, 0, 1) / ease | CSS keyframes |
| 16 | Copy-email feedback | Label reads “Copied”, then reverts | 3000ms | n/a | JS literal |
| 17 | Wishlist toast | Slides in, rests, slides out | about 2000ms rest, 300ms exit | not separately recorded | JS literal |
| 18 | Suggestion carousel arc | Slides translate/rotate along a shallow arc, recomputed per frame | continuous | n/a | JS literal |
| 19 | Loading spinner (drawer busy state) | Rotates one turn, loops | 1000ms | linear | CSS |
| 20 | Default micro-transitions | Colour/opacity/transform catch-all | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS default |
| 21 | Cart drawer slide distance and easing | — | not recorded | not recorded | Use row 8 family, noted in §6 |
| 22 | Carousel slide speed | — | not recorded | not recorded | Use row 8 family, noted in §6 |
| 23 | Mobile menu panel choreography | — | not recorded | not recorded | Use row 8 family, noted in §2 |
| 24 | Newsletter panel entrance | — | not recorded | not recorded | Use row 8 family, noted in §7 |
| 25 | Page-to-page transitions | — | not recorded | not recorded | Single page; none built |
| 26 | Scroll-triggered reveals below the hero | — | not recorded | not recorded | Keep static |

Script literals also present but not separately attributed to a visible element on this page: durations of 1000ms for icon morphs on other page types, an elastic ease without parameters, and a scrubbed rotation for a work-page push panel. Prefer the rendered and CSS rows above; do not import other-page motion into this homepage.

## Responsive

Breakpoints measured in the stylesheets: `40rem`, `48rem`, `64rem`, `80rem`, and `96rem`, with the main layout switches at `48rem` (hero columns, carousel one-per-view below `768px`) and `64rem` (desktop header, full-height hero, large type steps, announcement marquee at its faster loop). Desktop was rendered at 1440×900 (page height about 41025px with the full catalogue) and mobile at 390×844 (about 84706px); treat those as the two verified sizes. Between them the layout stays fluid: hero type steps down from `165px` to `86px`, the product grid goes three columns to two, filter chips become a select, the header collapses to burger plus switch plus cart, the contact panel stacks, and the footer name and columns stack. The cursor trail and letter-hover dip are pointer-only enhancements; touch users get the same content with tap targets at least `40px`. No horizontal scroll at 390px, including during marquee and drawer states, and the catalogue, filters, size selectors, and Add buttons must all remain fully usable at that width. Exact intermediate tablet layouts are not verified; keep grids fluid rather than pixel-locked.

## What does not exist

- No real artwork, photography, video, or external media; labelled flat-colour placeholders only, as specified.
- No cookie or consent banner, settings panel, chat widget, or exit-intent modal. The only optional panel is the dismissible newsletter offer in §7.
- No separate pages: no product detail, checkout, account, wishlist page, work portfolio, or article page is built; links are anchors, drawers, or overlays.
- No real payment, shipping calculation, discount engine, or order submission; the basket is local state and checkout is an inline placeholder note.
- No search backend; search matches the fictional titles on the page only.
- No cursor-follow effects beyond the hero trail and colour dot; no magnetic buttons, parallax scrolling, or page transitions were recorded for this page.
- No map, embedded social feed, reviews widget, or third-party embed of any kind.
- No invented motion timings beyond §8A; rows marked not recorded stay static or reuse the noted measured row.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JS is ideal; a small component framework is acceptable if the output is equivalent). Structure: announcement marquee, sticky header with Shop / Work sun switch, split hero with letter-animated headline and trail artwork, filter bar, product grid, push strip, benefits marquee, footer with newsletter, plus cart drawer, search overlay, contact panel, mobile menu, wishlist toast, and optional newsletter panel. Implement category filtering and sorting over the fictional catalogue data, size-dependent pricing with sold-out states, basket state with quantities and subtotal, wishlist toggling with header count, the curved suggestion carousel, live title search, copy-to-clipboard feedback, newsletter validation with success state, and reduced-motion handling throughout. Use CSS custom properties for the seven palette values and the type scale; use the exact durations and easings from §8A as named variables so they can be audited. All interactive elements are real buttons, links, selects, and inputs with labels and focus rings. Placeholder artwork carries visible uppercase captions and `role="img"` with descriptive `aria-label`s; decorative dots, trails, and sticker glyphs are `aria-hidden`.

## Verify

- Palette audit: search the built files for hex values; only the seven §1 values appear, and white is never written as a hex.
- Motion audit: every transition and animation duration and easing matches a §8A row; no invented millisecond values; both marquees loop seamlessly; headline letters land black; reduced-motion stops loops, bounce, and trail with content fully visible.
- Content audit: no real artist, band, programme, client, or domain names anywhere; emails end in `.example`; outbound links go to `https://pippa-lorne.example/` or anchors; no cookie banner markup exists; every artwork area is a labelled placeholder.
- Interaction checks at 1440×900 and 390×844: Shop / Work switch moves the sun and swaps regions; each filter chip shows only its category with correct counts and All restores 166-labelled catalogue note; sorting re-orders; size change updates price; sold-out size disables Add; Add opens the drawer with correct line and subtotal; quantity steppers respect limits; wishlist hearts fill, count, and toast; search finds titles and highlights the card; copy buttons report “Copied” for 3000ms; newsletter validates and thanks; no horizontal scroll at 390px.
- Accessibility checks: full keyboard traversal with visible focus, drawers and overlays trap focus and close on Escape, filter and sort controls expose their state, form fields have labels, placeholder artwork has text alternatives, and body text contrast is readable on white, beige, black, and orange grounds.
