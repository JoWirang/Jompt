---
title: Haldor & Myre — Quiet Menswear, Numbered Pieces
sourceUrl: https://bernerkuhl.com
siteType: Fashion & Beauty
author: tole
tags: menswear, e-commerce, minimal, editorial, marquee
---

# Haldor & Myre — Quiet Menswear, Numbered Pieces

## Role

You are a front-end developer rebuilding a single-page menswear storefront homepage as a faithful design replica. The reference is a small northern menswear label selling numbered, fabric-led pieces — outerwear, knitwear, shirting, tailoring, trousers and jersey — through an almost text-only interface laid over large, calm photography. Your job is to reproduce the layout, hierarchy, interaction model and motion character exactly as specified below, using the fictional brand, products and copy supplied here. Do not invent extra sections, do not add marketing furniture, and do not decorate: the design's entire effect comes from restraint, small type, hairline rules, numbered labels and images that are allowed to be big and quiet.

## Goal

The page must read, at first glance, as a catalogue index rather than a shop. A visitor should be able to: open a full-width mega menu from a one-line header; see two large numbered entry blocks; read the brand name with a set of geographic coordinates; watch a slow horizontal marquee of five numbered featured entries drift past; read a footwear-collaboration story beside two stacked images; scan a dense grid of new-arrival product tiles that swap to a second view on hover; see two half-width editorial blocks; read a long outerwear-craft story; and finish at a plain newsletter sign-up and a text footer. A slide-in cart drawer and a slide-in newsletter panel complete the commerce layer. Everything is set in one small sans-serif size, mostly lowercase-weight regular, on an off-white ground, so the photography carries all of the colour.

## Rules

- Use only the fictional brand "Haldor & Myre", the fictional collaborator "Vellum Footworks", and the fictional product names, codes and copy in this specification. No real brand, person, place-of-business, product or price may appear anywhere.
- All imagery is a labelled placeholder box: a flat neutral rectangle carrying a short caption such as "Placeholder — model in long bonded-cotton coat, three-quarter view, pale studio ground". Never hotlink, embed or imitate a real photograph.
- Email addresses and links use the `.example` domain only, for example `studio@haldor-myre.example` and `https://haldor-myre.example/shop`.
- Do not build a cookie banner, consent dialog, chat widget, pop-up discount wheel, countdown, testimonial carousel, logo wall or app-download prompt. None of those belong to this design.
- Keep every corner square. The measured design uses no border radius on its own components; do not round cards, buttons, inputs or images.
- Keep shadows almost absent: the only measured shadow is a very soft drop under the desktop mega menu. Everything else is separated by hairlines and whitespace.
- Type never shouts. Headings are the same weight as body text and, except for the one centred brand block, the same size. Do not introduce a display face, bold headlines or letter-spaced kickers beyond what is specified.
- Motion timings in §8A are measured values. Use them as written; do not substitute a generic framework default where a value is given, and do not add scroll-triggered reveal animations, parallax or page transitions beyond the one specified fade.
- The page must work with JavaScript disabled as a readable document: menu links, product names and story copy remain present in the markup in reading order.

# Replica Specification

## §1 Palette and type

Measured palette (five values; use no others for interface colour — colour otherwise comes only from the placeholder photography):

- Off-white ground `#FAFAF9` — page background, header background, menu panels, drawer backgrounds, and the full-screen page-fade overlay.
- Black `#000000` — all primary text, the small square bullet markers, selected size chips, and hairline emphasis.
- Mid grey `#C7C7C7` — hairline borders everywhere (menu top border, column dividers, table rules, accordion rules), muted/inactive menu text on mobile, disabled options, and the text-selection background (with off-white selected text).
- White `#FFFFFF` — text on black selected chips and the background of the mobile size bar and add-button hover state.
- Signal blue `#0041EA` — a single measured accent class for rare text links; use it at most once on the page, or omit it entirely. It must never become a button colour.

There are no gradients, no coloured section backgrounds and no dark mode. Sections are distinguished only by spacing and by whether an image or text occupies them.

Typography is a single neutral grotesque sans-serif in one regular weight (400), with a clean, slightly engineered character: even stroke, modest x-height, tabular-feeling numerals, and slashed-zero figures enabled so codes like `1-57O57` read unambiguously. Substitute any comparable humanist/grotesque sans; do not use a serif, a condensed face or a geometric display face anywhere. Headings inherit the body size and weight — hierarchy is made with position, numbering and whitespace, not scale. The base body size is small: 0.75rem (12px at a 16px root), with a still smaller 0.55rem utility size for the finest labels. The single exception is the centred brand-and-coordinates block at 1.25rem, uppercase, tight leading. At very wide viewports (min-width 124rem, about 1984px) the root size steps up to 1.2rem so the whole small-type system scales proportionally; nothing else changes. Line height for story copy is a comfortable reading measure (about 1.5), while labels and menu lines sit tight. Text is left-aligned everywhere except the centred brand block and a few centred labels over images. Uppercase is used sparingly: the brand block, the collaboration headline, size labels and the newsletter heading. Everything else is sentence case, including product names.

Layout is a utility-driven grid with almost no page margin: content runs edge to edge, padded internally by 1rem gutters where text sits. Product tiles in the arrivals grid are one-eighth of the row width on desktop (eight across), each image locked to a 4:5 portrait aspect ratio with `object-fit: cover`. Editorial half-blocks are 50% wide with 4:5 images. The header is fixed to the top, full width, off-white, above everything except the page-fade overlay and drawers. The main column is pushed down by the measured header height so the first blocks begin immediately below it.

## §2 Header and mega menu

The header is a single quiet line on the off-white ground. On desktop it holds, left to right: the wordmark (a small horizontal logotype, roughly 113×12px in its mobile form, set as plain letterforms with no symbol), then four top-level menu entries — "Shop", "Collections", "Inventory", "Information" — each a plain text item with generous right padding (about 1.5rem between entries, about 4.5rem after the logo), and at the right end a "Cart ( 0 )" text trigger. There is no search icon, account icon, wishlist heart or hamburger on desktop; the words themselves are the interface. Each top-level label has 13px of vertical padding so the header line is roughly 40px tall.

Clicking a top-level entry (desktop, viewport wider than 960px) opens a full-width mega panel directly beneath the header: off-white, top hairline in grey, very soft shadow, divided into floated columns about 356px tall separated by vertical grey hairlines, each column padded 1rem. The "Shop" panel contains three groups: a category list (New Arrivals, Shop All, Ready to wear, Outerwear, Knitwear, Shirting, Tailoring, Trousers, Jersey, Accessories), a "Seasons" group (Season 26, Featured, Shirting), and a "Collections" group (Latest, Press Campaign, Archive Campaign, View archive) accompanied by a 160px-wide 4:5 placeholder image. "Collections" and "Information" panels follow the same column pattern: "Information" lists About, Customer Care, Shipping and Returns, Terms of Service, Refund policy and Stockists, again with a 160px image column. "Inventory" is a plain link with no panel. Inside a panel, hovering any link reveals a small solid black rectangle, 7×9px, positioned 1rem to the left of the label and vertically centred — a square bullet that appears and disappears with the hover. The currently open top-level label, and any top-level label while another is hovered, dims to 40% opacity. Moving the pointer out of the whole header container closes the panel and unlocks body scroll; while a panel is open the body is scroll-locked.

On mobile (60rem / 960px and below) the header collapses to a 40px bar: a "Menu" text trigger on the left, the small wordmark, and "Cart ( 0 )" on the right. The menu becomes a full-screen off-white sheet that slides in from the right (see §8A), listing the same four entries in grey; tapping an entry turns it black and expands its sub-list beneath it as an accordion, while the other entries' sub-lists collapse. A secondary group (contact, shipping, terms, stockists) is pushed to the bottom of the sheet. A "close" affordance fades in when the sheet opens.

## §3 Opening blocks and brand coordinates

Immediately below the header, the homepage opens with two large editorial entry blocks side by side on desktop (stacked on mobile), each a full-bleed placeholder photograph capped at viewport height, `object-fit: cover`, with a numbered label sitting over or beneath it: "01 — Outerwear" and "02 — Vellum × Haldor & Myre". The label treatment is the signature interaction of the page: at rest only the two-digit number shows; on hover (desktop only) the descriptive words expand out from behind the number, the number gaining right padding as the text fades and widens into place (timings in §8A). The images themselves do not zoom, darken or shift — only the label moves. Placeholder captions: "Placeholder — long dark overcoat on model, full length, grey studio" and "Placeholder — low suede car shoe on stone, side profile".

Below the blocks sits the one typographic moment of the page: a centred, uppercase, 1.25rem text block with tight leading and generous vertical padding, reading:

"Haldor & Myre
58.4100° N, 15.6200° E"

Nothing else accompanies it — no tagline, no button, no rule. It functions as a colophon stamp between the opening imagery and the featured marquee.

## §4 Featured marquee

The next section is a full-width horizontal marquee that drifts continuously, carrying five featured entries in a single non-wrapping row. Each entry is an inline block with 100px of right padding, a tall placeholder image (625px high on desktop, 310px at 32rem and below, natural width), and beneath it an info row: the entry number ("01"–"05") in a narrow left column, then two stacked lines — a product code and a product name — or a single destination word for non-product entries. The five fictional entries are:

1. `1-57O57` — Blazer Woolcash 009 Black (placeholder: black single-breasted blazer on model).
2. "New Arrivals" (placeholder: rail of neutral knitwear).
3. `5-2A10` — Vellum Car Shoe Suede 066 Chocolate (placeholder: chocolate suede shoe, top view).
4. "About" (placeholder: workshop table with folded cloth).
5. `4-27K23` — Roll Neck Lana 081 Grey (placeholder: grey roll-neck knit, torso crop).

Hovering an entry dims its info row to 40% opacity; the image is unchanged. The marquee moves at a slow constant speed (a measured speed factor of 0.5 in the marquee configuration) and loops seamlessly; it is not draggable, has no arrows, no dots and no pause control. Overflow is hidden and the section carries large bottom spacing (about 6rem margin, 4rem padding) so the drift happens in open space. On mobile the same row continues with the shorter image height; entries remain in one line and are clipped by the viewport edge rather than wrapping.

## §5 Collaboration story split

Next is a two-part split section telling a footwear-collaboration story. One side holds two stacked full-bleed placeholder images (each full width of its column, viewport-height-capped, cover-cropped): "Placeholder — black grained-leather low shoe on concrete" and "Placeholder — brown suede low shoe beside folded trousers". The other side holds the text, set small with comfortable leading and wide margins: an uppercase headline "Haldor & Myre × Vellum", followed by four short paragraphs of fictional copy in this spirit: an introduction of a first footwear collaboration; a note that the partner label, founded in 2024, blends form and function with a sculptural approach; a description of reinterpreting a low-profile silhouette through materiality and functional detailing, in black grained leather and rich brown calf suede with an elasticated heel for a relaxed fit; and a closing line about two interpretations of a singular silhouette. Beneath the copy is a single uppercase text link, "Discover the collaboration", pointing to `https://haldor-myre.example/collaboration`. There is no button box around it; hover simply dims it. On mobile the split stacks with the text after the images (column-reverse behaviour is measured for split blocks at small widths, so verify the reading order puts imagery first and copy second, matching the desktop left-to-right order).

## §6 New arrivals grid

The commerce core of the page is the arrivals section. Its header row is split: "Season 26" on the left half, and on the right half "New Arrivals" with a "View the collection" link that is hidden until the section is hovered on desktop (it is always visible at tablet widths). Below, a dense grid of product tiles — eight across on desktop (each tile 12.5% wide), six across between 32rem and 60rem, two across (50%) at 32rem and below, where tiles beyond the sixth are hidden entirely. The grid holds many tiles (the reference carries several dozen); build at least twenty-four so the density reads correctly, using fictional names in the label's naming pattern — garment, fabric, colour code, colour — for example: Night Trouser Dyed Cord 084 Peat; Seam Tee LS 140 081 Grey; Five Pocket 14 Oz 009 Black; Volume Shirt Wash Cot 008 Charcoal; Cardigan Boiled Wool 064 Stone; Cordial Shirt Tumbler 052 Sky; Sleepy Shirt Egeo 091 Black Check; Dinner Shirt Super 100 021 Chalk; Ranch Shirt Double Cotton 084 Peat; Torso Rib Crew Silco 009 Black; Polo 16GG Wool 066 Chocolate; Belt Trouser Ottoman 009 Black. Repeat the pattern with further invented combinations rather than duplicating tiles identically.

Each tile is only an image: a 4:5 placeholder box, cover-cropped, with no visible name, price, badge or button in the grid. Two placeholder views are stacked per tile — front view on top, second view beneath — and hovering the tile instantly swaps which view is on top (a z-index change with no fade; see §8A). Placeholder captions follow the pattern "Placeholder — [garment] front view, flat studio light" and "Placeholder — [garment] back view". Tiles butt against each other with no gutters, forming a continuous photographic field. Clicking a tile would lead to a product page; in this replica the tiles link to `https://haldor-myre.example/products/[slug]` placeholders. No prices are shown anywhere in this section.

## §7 Half blocks, craft story, newsletter and footer

After the grid come two half-width editorial blocks side by side (stacked on mobile), each a 4:5 placeholder image with a centred label positioned about 100px above its bottom edge: "01 — Double Faced Wool/Cashmere Jacket" and "02 — Soft Flannel Wool Dress Trouser", using the same number-then-words label reveal on hover as §3. Captions: "Placeholder — double-faced wool jacket, worn open" and "Placeholder — flannel dress trouser, seated crop".

The final story section is another split: imagery on one side, and on the other a long-form text headed with the brand name and the line "Made in the northern mills — outerwear". The fictional copy runs to six short paragraphs about protection, craft and endurance; partnering with specialist coat makers who still work by hand; bonded cotton prepared piece by piece; adhesive applied by hand for seamless bonding and waterproofing; seams sealed with tape; and a closing reflection that the best garments are not rushed but built to last, available in store, online and with select retailers. It ends with one text link, "Check out the Bonded Rubber Coat", to `https://haldor-myre.example/products/bonded-rubber-coat`. Keep the copy plain and unadorned — no pull-quotes, drop caps or inline images.

The footer is text only. A newsletter block headed "Newsletter" holds an email input and a "Sign Up" submit; after submission a thank-you line appears ("Thank you for joining the list."). Below, a contact block reads: "Contact — Email us: General enquiries: studio@haldor-myre.example. Office hours: 0900–1730 UTC", followed by a social link labelled simply "Social", then text links for Shipping and Returns, Terms of Service, Refund policy, Stockists and Withdraw. A final line carries the copyright, "© 2026 Haldor & Myre. All rights reserved.", and a live date-and-time stamp in the form "20 December 2026 09:27" that reflects the visitor's current date and time. Footer links dim to 40% opacity on hover like every other link.

Two overlays complete the page. The mini-cart is a right-hand drawer, full height (using dynamic viewport height on mobile, with safe-area bottom padding), containing a header row with a close control, an empty-state line "Cart is empty", a contents area that grows to push the summary down, then "Subtotal — 0", the note "Prices do not include shipping rates", and a "Checkout" action. It slides in from the right over the page (see §8A) when "Cart ( 0 )" is clicked, and its inner contents fade in after it arrives. A newsletter panel uses the same drawer mechanics: it slides in automatically three seconds after page load if the visitor has not dismissed it before, contains the same sign-up form, and closing it suppresses it for thirty days. Both drawers are off-white with black text and square corners; neither dims the page behind it with a scrim in the measured design.

## §8A Motion Table

All durations below are measured from the site's own stylesheets and scripts. "Ease" is the standard CSS ease curve unless a cubic-bezier is named. Where a behaviour has no measured timing, it is marked not recorded and must be implemented without inventing one.

| # | Trigger | Element | Effect | Duration | Easing / delay |
|---|---------|---------|--------|----------|----------------|
| 1 | Page load | Full-screen off-white fade overlay | Fades from opaque to transparent, revealing the page | 400ms | ease-in-out |
| 2 | Click on internal link | Same fade overlay | Fades back to opaque; navigation happens when the fade ends | 400ms | ease-in-out |
| 3 | Image finishes lazy-loading | Every placeholder/product image | Blur filter resolves from 1px blur to sharp | 200ms | delay 500ms |
| 4 | Hover | Links, buttons, cart trigger, footer links, menu labels, featured info rows | Opacity dims to 0.4, returns on leave | 500ms | ease |
| 5 | Hover | Mega-menu and label bullet markers (7×9px black rectangle) | Bullet appears beside the hovered label (opacity 0→1; no transition measured on the bullet itself) | not recorded | — |
| 6 | Click top-level entry (desktop >960px) | Mega-menu panel | Fades in; sibling panels fade out after a short delay | 300ms in / 300ms out | delay 200ms on fade-out |
| 7 | Mega panel opens | Panel's inner links and headings | Fade in, held invisible until their delay elapses (backwards fill) | 300ms | delay 500ms |
| 8 | Tap "Menu" (mobile ≤960px) | Full-screen menu sheet | Slides in from translateX(100%) to rest | 500ms | cubic-bezier(.65,.05,.36,.5) |
| 9 | Tap menu entry (mobile) | Entry's sub-list | Slides open; siblings slide closed | 600ms | delay 100ms |
| 10 | Menu sheet opens (mobile) | First sub-list | Slides down automatically after the sheet arrives | 600ms | delay 800ms |
| 11 | Hover (desktop ≥60rem) | Numbered block label (§3, §7) | Descriptive words expand from max-width 0 to max-width 200px while fading in; the number's right padding grows to 1rem | 800ms (expansion) / 500ms (fade) / 1000ms (number padding) | ease; fade delay 500ms, backwards fill |
| 12 | Continuous | Featured marquee row (§4) | Constant horizontal drift, seamless loop, speed factor 0.5 | continuous | linear |
| 13 | Hover | Arrivals product tile (§6) | Second image view swaps to the top instantly (z-index change, no fade) | 0ms (instant) | — |
| 14 | Hover section (desktop) | "View the collection" link | Appears (display toggle, no fade) | 0ms (instant) | — |
| 15 | Click "Cart ( 0 )" | Mini-cart drawer | Slides in from translateX(100%); inner contents then fade in | 500ms slide / 500ms fade | cubic-bezier(.65,.05,.36,.5); fade delay 500ms, backwards fill |
| 16 | 3000ms after load (if not dismissed within 30 days) | Newsletter panel | Slides in from the right with the same drawer motion; form fades in after arrival | 500ms slide / 500ms fade | cubic-bezier(.65,.05,.36,.5); fade delay 500ms |
| 17 | Focus | Search input (where present in menu) | Width expands from 49px to 120px; hover dims it | 500ms | ease |
| 18 | Window resize | Menu sheet | All menu transitions are suppressed during resize and restored 400ms after resizing stops | 400ms suppression window | — |
| 19 | Scroll | Page sections | No scroll-triggered reveals, parallax or sticky transformations were measured | not recorded | — |

The overall motion character is slow and uniform: 500ms ease is the house timing for almost every state change, drawers share one pronounced cubic-bezier, and the only continuous motion is the marquee drift. Nothing bounces, scales or rotates.

## Responsive

Three measured breakpoint bands govern the layout, plus the very-wide root-size step. Above 60rem (960px): eight-across arrivals grid, hover label reveals active, mega menu as hover/click panels, "View the collection" hidden until section hover, featured images 625px tall. Between 32rem and 60rem (512–960px): arrivals tiles become one-sixth width (six across), "View the collection" is always visible, menu is the mobile sheet with accordions, split sections stack, half-blocks stack, and the footer logo/labels return to normal flow instead of absolute centring. At 32rem (512px) and below: arrivals tiles are 50% wide (two across) and every tile after the sixth is hidden, featured marquee images drop to 310px tall, the mobile header bar is 40px, and menu sub-lists become full-width stacked lists with no column dividers or shadows. At min-width 124rem the root font size rises to 1.2rem, scaling the whole interface up proportionally. The mini-cart drawer always fills the dynamic viewport height and respects the device safe-area inset at the bottom. Touch devices get no hover swaps: tiles show their front view, labels show number plus words without needing hover where space allows, and the marquee continues to drift.

## What does not exist

There is no hero headline, sub-headline or call-to-action button; no search bar in the header; no account or wishlist icons; no price, discount, rating or review anywhere on the homepage; no product names inside the arrivals grid; no carousel arrows, dots or progress bars; no video; no dark section; no coloured background band; no testimonial, press quote or logo strip; no size selector, filter or sort control on the homepage itself; no breadcrumb; no back-to-top button; no sticky add-to-cart bar; and no cookie or consent banner in this replica. If a component is not described above, do not build it.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script) with the sections in the order given: fixed header with mega menu and mobile sheet; opening blocks; brand coordinates; featured marquee; collaboration split; arrivals grid; half blocks; craft-story split; footer with newsletter; mini-cart drawer; newsletter panel; page-fade overlay. Use CSS custom properties for the five palette values and the two house timings (500ms ease; 500ms cubic-bezier(.65,.05,.36,.5)). Implement the marquee by duplicating the five-entry row once and translating the track linearly for a seamless loop at the measured slow speed. Implement image swap tiles with two stacked placeholder boxes and a hover z-index toggle. Implement drawers and the mobile menu with a single `.visible` class toggling `transform: translateX(0)`, with inner content using the delayed fade-in keyframe (opacity 0→1). Implement the page fade with a fixed overlay that starts opaque, fades out on load, and intercepts internal-link clicks to fade in before navigating. Lazy-load below-fold placeholder boxes with the blur-up treatment. Keep all copy fictional as supplied, all links on `.example` domains, and all imagery as captioned placeholder boxes.

## Verify

Check, in order: the header is one quiet line with four entries and a text cart trigger; opening a mega panel shows hairline-divided columns, a 160px image column and the 7×9px black bullet on link hover; the two opening blocks reveal their words from the number on hover over roughly a second, with no image movement; the coordinates block is centred, uppercase and alone in its space; the marquee drifts continuously with five numbered entries and dims only the info row on hover; the collaboration split reads image, image, then text with a single text link; the arrivals grid is eight across on desktop with instant second-view swaps and no prices or names; half-block labels sit about 100px above the image bottoms; the craft story is plain paragraphs ending in one link; the footer shows newsletter, contact, links, copyright and a live date-time stamp; the cart drawer and newsletter panel slide from the right on the measured curve with contents fading in after arrival, the newsletter appearing three seconds after load; at 390px wide the menu is a full-screen sliding sheet, the grid is two across showing six tiles, and featured images are short; no rounded corners, no extra sections, no real names, and no consent banner appear anywhere.
