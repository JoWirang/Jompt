---
title: Polder Stripe — Colourful Textiles for Bath, Bed and Home
sourceUrl: https://www.bongusta.dk/en-dk
siteType: E-commerce
author: tole
tags: textiles, e-commerce, mega-menu, product-grid, editorial
style: minimal editorial commerce, paired full-bleed media, small grotesque type
---

# Polder Stripe — Colourful Textiles for Bath, Bed and Home

## Role

You are a front-end developer building a single-page e-commerce homepage for a fictional home-textiles label. Build it as one self-contained page (semantic HTML, one stylesheet, a small amount of vanilla JavaScript for the announcement rotator, mega menu, mobile menu, cart drawer and product-card image cross-fade). No framework, no build step, no external assets.

## Goal

Recreate the structure, rhythm and behaviour of a quiet, editorial textile shop homepage: a thin rotating announcement bar, a compact header with a full-width mega menu, two paired full-bleed media panels with captions underneath, a four-up featured product row, a centred editorial spotlight with flanking text, a second paired-media gift section, and a footer led by a newsletter block and oversized slash-separated links. The page should feel calm and gallery-like — photography (here, labelled placeholder boxes) does the colour work while the interface stays near-black on white with very small type.

All brand names, product names, people, prices and copy in this specification are fictional. Every link points to a `.example` address. Every image is a labelled placeholder box that names what the photograph would show, its aspect ratio and its dominant colours, so a designer can drop real photography in later without changing layout.

## Rules

- Fictional content only: the brand is "Polder Stripe"; never use any real brand, retailer, platform, payment, social-network or font name anywhere in the build.
- Links use `https://polder-stripe.example/...` paths only (for example `https://polder-stripe.example/collections/bath`).
- Media are placeholder boxes: a flat tinted rectangle with a centred label such as "PHOTO — folded striped towels, coral and cream, 4:5". No external image URLs, no icon fonts, no emoji.
- Do not build a cookie or consent banner, a pop-up, or an exit overlay of any kind, even as a decorative element.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" must be implemented without an invented duration claim — use an instant state change or the nearest tabled value and leave a code comment saying the timing was not recorded.
- Respect `prefers-reduced-motion`: disable the announcement rotation, menu unfold/rise, card cross-fade and link underline sweeps, showing final states immediately.
- Keep the interface palette to the measured colours in §1. Colourful stripes belong inside placeholder labels and, if you draw them, inside placeholder boxes only — never as interface chrome.
- Type is a neutral grotesque sans throughout, described by character in §1; do not load or name a proprietary typeface.
- The page must work with JavaScript disabled for reading: all sections, captions, prices and footer links visible; only the rotator, menus and drawer need script.
- Keyboard: header navigation, mega-menu links, drawer and mobile menu are reachable and operable by keyboard, with a visible focus outline and `Esc` closing any open panel.

# Replica Specification

## §1 Palette and type

Measured interface colours (the only colours the chrome may use):

- `#321929` — deep plum-brown ink; logo, headings, star/rating marks, primary text accents.
- `#111111` — near-black; body text, button backgrounds, header text.
- `#ffffff` — white; page background, text on dark buttons and on media.
- `#f5f5f7` — pale grey; secondary section and drawer backgrounds.
- `#5e5e5b` — warm mid-grey; secondary text, prices, captions.
- `#8c8c8c` — faded grey; meta text, disabled states, placeholder labels.
- `#dedede` — hairline grey; borders, dividers, placeholder box fill tint.

Derived tints are allowed only as opacity steps of the colours above (for example ink at 55% for muted menu text, ink at 12% for menu hairlines, white at 60% for text over media). Do not introduce a hue into buttons, badges or links; the shop's colour lives in the products.

Type character: one neutral grotesque sans family for everything — clean, slightly narrow letterforms, flat terminals, no display serif anywhere. Body weight is light (300) at small sizes; headings and navigation use regular (400); nothing is bold except, at most, prices. A second, marginally more characterful grotesque of the same family feeling may be used for the wordmark and the largest footer links, but it must still read as a plain grotesque, never a script or serif.

Measured size scale (use exactly these steps): 10px, 11px, 13px, 14px, 16px, 18px, 24px, 32px, 48px.

- Announcement bar: 11px, centred, regular weight.
- Header navigation and utility links: 13px; logo wordmark sized by its box (about 150px wide on desktop).
- Section headings: 24px, line-height 1.2, regular weight, slight negative tracking (-0.005em).
- Spotlight title 24px / subtitle 16px / body 14px / meta 13px in faded grey.
- Product names 13px, prices 13px in warm mid-grey.
- Footer big links: 32px on desktop, 24px on mobile; footer small links 13px.
- Buttons: 13px, uppercase is not used; sentence case, generous horizontal padding.

Geometry: corners are essentially square (radius 0; small controls at most 2px; only circular icon buttons and dots are fully round). Gaps between media panels and between product cards are a hairline 2px. Content gutters are about 20px on mobile and 48px on desktop for editorial blocks; media panels bleed to the viewport edges with no gutter.

## §2 Announcement bar

A full-width strip, roughly 36px tall, white background, hairline bottom border in `#dedede`, sitting above the header. Centred in it, one short message at a time from a rotating set of five fictional service messages, for example: "Free shipping over €75", "Extended returns until 31 January", "10% off your first order", "We wrap your gifts for free", "Order by 21 December for delivery before the holidays". A small "Previous" chevron button sits at the left edge and a "Next" chevron at the right edge; both are plain text chevrons (‹ ›) or simple inline SVG strokes, 13px, ink coloured, with generous tap areas.

Behaviour: the message auto-rotates. The outgoing message fades and drifts slightly upward while the incoming one fades in from a small offset — the rendered cycle measured for this pattern is a 250ms ease-in exit followed by a 400ms ease-out entrance (see §8A). Clicking Previous/Next steps one message in that direction and restarts the auto-rotation timer. The auto-advance interval itself was not recorded; choose a calm interval (around 4–5 seconds) and comment in code that the interval was not recorded. Pause rotation on hover and on keyboard focus within the bar. On mobile the chevrons move to the extreme edges (about 16px inset) and the message truncates to one line.

## §3 Header and mega menu

Below the announcement bar, a compact header (about 64px tall on desktop) on white. Left: the primary navigation as a row of text items — "Shop", "Bathroom", "Bedroom", "Living room", "Clothing", "Kids", "Rugs", "Bags", "Bestsellers", "About us", "Help Center" — at 13px, ink coloured, evenly spaced, no underlines. Centre or left-of-centre: the wordmark "POLDER STRIPE" as plain grotesque capitals in `#321929`, about 150px wide; provide a white version of the wordmark for use when the header sits over media. Right: utility items "Search", "Account", "Cart" and a language selector reading "English", all 13px text buttons; the cart button shows a count badge only when the fictional cart is non-empty (start empty, no badge).

The header is sticky. On scroll down it hides by translating up out of view; on scroll up it returns — a 150ms ease-in-out transform transition (see §8A). When it returns over content it has a solid white background and hairline bottom border.

Mega menu (desktop, viewport ≥1000px): hovering or focusing a top-level item with children opens a full-width white panel directly under the header after a short intent delay (open delay 150ms, switch delay 100ms when moving between items, close delay 200ms after leaving — these delays are script literals, see §8A). The panel unfolds with a clip-path reveal from the top edge (320ms) while its inner content fades in (200ms) and link columns rise 6px into place while fading (300ms). A translucent veil dims the page behind the panel, fading in over 250ms. Inside, a grid of link columns with wide column gaps (about 112px): each column has an 11px uppercase-ish heading in faded grey and 14px links below; one column may hold larger 16px "selection" links. Example fictional content for "Bathroom": columns "Bathroom" (Towel Sets, Towels, Bathrobes, Ponchos, Bath Mats, Toiletry Bags), "Selections" (Towel Set for One, Towel Set for Two, Complete Set, Travel Set). Other items follow the same pattern: "Bedroom" (Bed Linen Sets, Duvet Covers, Pillowcases, Bed Covers, Blankets, Throws), "Living room" (Blankets, Pillows, Quilts, Rugs), "Clothing" (Shirts, T-Shirts, Shorts, Pants, Dresses), "Kids" (Kids Bathrobes, Kids Ponchos, Baby Towels), "Rugs" (Tufted Rugs, Chindi Rugs), "Bags" (Weekend Bags, Tote Bags, Crossbody Bags, Handbags, Mini Bags, Toiletry Bags). A bottom row inside the panel carries small utility links ("About us", "Help Center", "Gift Guide") whose colour transitions over 200ms on hover. Link colour hover transitions are 200ms throughout the menu. Only one panel is open at a time; `Esc` closes it and returns focus to the nav item.

Mobile header (<1000px, and the menu button appears below 700px in the reference layout): a "Navigation menu" button (hamburger glyph, text label for assistive tech) at the left, wordmark centred, Search and Cart at the right. Tapping the menu button opens a full-height white drawer from the left (panel slide 300ms with the menu easing; drawer fade 200ms) listing the same categories as large 24px items; tapping a category with children slides in a sub-panel (300ms transform) with 18px links and a back control. The drawer footer holds "Login", language ("English / Dansk" as fictional options — write "English" and "Français" if you prefer, but keep two options) and a country selector line "Shipping to: Netherlands" with a short fictional country list. Close button top-right of the drawer.

Language/country selector (desktop utility): clicking "English" opens a small popover listing fictional countries (Austria, Belgium, Denmark, France, Germany, Netherlands, Spain, Sweden, United Kingdom) and two languages; selecting one updates the label text only. Its open/close timing was not recorded — use an instant toggle or the 200ms fade used elsewhere and comment accordingly.

## §4 Hero media duo

Immediately under the header, two equal media panels side by side on desktop, separated by a 2px gap, bleeding to both viewport edges. Each panel is a 4:5 portrait placeholder box. Left panel label: "PHOTO — model in a coral-and-cream striped bathrobe, bright bathroom, 4:5". Right panel label: "PHOTO — folded percale bed linen in ivory, lavender and mint, 4:5". Under each panel, a caption block with 12px top padding: a 16px heading ("The Winter Bathrobe" / "Bed Linen, Big Love") and a 13px text link beneath ("Find your perfect gift" / "Shop the set") pointing to `https://polder-stripe.example/collections/bathrobes` and `https://polder-stripe.example/collections/bed-linen`. The whole panel is a link; hovering does not zoom or darken the panel in any recorded way — if you add a hover effect, keep it to the caption link colour (200ms) and note the panel hover itself was not recorded.

On mobile (<700px) the two panels stack vertically full-width, captions under each; an alternative recorded layout keeps them side by side as two half columns — choose stacking for readability and keep the 2px gap. No headline overlays the hero media; the page opens with imagery and small captions only. There is no hero headline, sub-headline or call-to-action button in this section.

## §5 Featured products

A product row headed by a baseline-aligned header line: left, a 24px heading "New Arrivals" (fictional alternatives: "Fresh Stripes"); right, a 13px link "View all" to `https://polder-stripe.example/collections/new-arrivals`. Section padding is tight: about 14px top, 18px bottom on desktop. Below, four product cards in a row on desktop (≥700px), separated by 2px gaps, bleeding close to the edges. Each card: a 4:5 placeholder box, then an info block with 10px horizontal padding holding the product name (13px) and price (13px, warm mid-grey).

Fictional products (name — price — placeholder label):

1. "Percale Bed Linen Set, Ivory / Lavender / Mint" — €129 — "PHOTO — striped percale bedding on a bed, ivory lavender mint, 4:5".
2. "Striped Bathrobe, Coral / Cream" — €95 — "PHOTO — coral striped bathrobe on a hook, 4:5".
3. "Terry Towel Set, Sky / Butter" — €58 — "PHOTO — folded sky-and-butter striped towels, 4:5".
4. "Puffy Blanket, Lilac / Sand" — €110 — "PHOTO — quilted lilac blanket draped over a chair, 4:5".

Each card's media area holds two stacked placeholder layers (front view and detail view). On desktop hover, the top layer cross-fades to the detail layer: opacity transition 350ms ease (see §8A); moving the pointer away reverses it. A thin progress bar under the media may indicate the current layer, fading in over 200ms on hover. On touch devices the card is swipeable horizontally between its two layers with scroll-snap and no fade. The whole card links to `https://polder-stripe.example/products/<fictional-slug>`. No badges, ratings or quick-add buttons are shown on these cards; if a product is fictionalised as sold out, show the price struck through in faded grey — otherwise omit badges entirely.

On mobile (<700px) the row becomes a horizontal scroll carousel: each card takes about 1/1.15 of the viewport width so the next card peeks in, scroll-snap aligned to the start, no visible scrollbar.

## §6 Editorial spotlight

A centred editorial block with generous padding (48px desktop; 32px vertical / 20px horizontal mobile). Layout on desktop is three columns: text column, centre media column (40% width), empty or text column on the other side — the reference alternates text left or right; place text on the left for this build. The media is a 4:5 placeholder box labelled "PHOTO — gift-wrapped striped textiles with ribbon, warm light, 4:5", centred in its column. The text column is at most 360px wide, vertically centred, containing: a 13px meta line in faded grey ("The Gift of Colour"), a 24px title ("Good gifts make people smile."), a 16px subtitle line, and 14px body copy of two or three short fictional sentences, for example: "Great gifts make them wonder how you knew. This season, give a little more colour, a little more character and a little less ordinary. We have the gifts; you get the credit." Below the copy, two text links side by side: "Small gifts" and "More gifts", 13px, ink, with the underline-sweep hover described in §7. Links point to `https://polder-stripe.example/collections/small-gifts` and `https://polder-stripe.example/collections/gift-guide`.

On mobile the block stacks: media full-width first or text first — choose media first, then text left-aligned below with 20px row gap. No scroll-triggered reveal is required for this section; a generic reveal-on-scroll pattern exists in the reference theme but its timing for this block was not recorded, so either show it statically or fade it in using the 400ms entrance from §8A with a code comment.

## §7 Second media duo and gift tiers

A second paired-media section mirroring §4: two 4:5 placeholder panels with 2px gap, captions underneath. Left label: "PHOTO — stack of small striped pouches and toiletry bags, 4:5", caption heading "Small gifts", link "Shop small gifts". Right label: "PHOTO — large striped weekend bag beside folded blankets, 4:5", caption heading "Big gifts", link "Shop big gifts". A third caption-level link "Gift Card" sits under the pair or as a caption on a narrower third element; keep it as a centred 13px link under the duo pointing to `https://polder-stripe.example/products/gift-card`, with fictional denominations mentioned in its caption ("€25 / €50 / €100").

Text-link hover treatment used here and in the footer: an underline that sweeps in by animating background-size over 200ms ease-in-out (300ms for the largest footer links), paired with a colour transition of 200–300ms. Implement with a linear-gradient background positioned at the bottom of the text, size animating from 0% to 100% width, 1px tall. This is the signature link motion of the page; buttons, by contrast, use a fill sweep: background-size and colour transition 450ms with a strong ease-in-out curve (see §8A), inverting ink and white.

## §8 Cart drawer

Clicking "Cart" opens a right-side drawer over a dimmed veil. The drawer is white, about 420px wide on desktop, full-width on small mobile, with a header row ("Cart" 16px, close button), a body, and a footer. Initial fictional state is empty: centred text "Your cart is empty" (14px) and a button "Find your perfect gift" linking to `https://polder-stripe.example/collections/gift-guide`. Below the empty message, a cross-sell strip shows two small product rows (thumbnail placeholder 4:5, name 13px, price 13px, an "Add" text button whose opacity transitions over 200ms on hover), with left/right arrows to page through four fictional suggestions; arrow opacity also transitions over 200ms. A discount-code disclosure row ("Add a discount code") has a chevron that rotates with a 200ms transform transition when expanded, revealing an input and an "Apply" button (opacity 200ms on hover). The checkout button in the footer is full-width ink with white text; its hover opacity transition is 200ms. Adding a cross-sell item updates the header cart count and lists the item with quantity controls; this state change itself has no recorded animation — update instantly.

The drawer open/close slide timing was not separately recorded in the capture; the menu drawer values (300ms slide, 250ms veil fade) are the nearest measured pattern — reuse them and comment that the cart drawer timing was not recorded. `Esc` and veil click close the drawer; focus is trapped inside while open and returned to the Cart button on close.

## §8A Motion Table

Reconciled from rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means no duration was observed or measured — do not invent one.

| # | Trigger | Element | Effect | Duration | Easing | Source |
|---|---------|---------|--------|----------|--------|--------|
| 1 | Auto-rotate / Previous / Next | Announcement message | Outgoing message fades out with slight upward drift | 250ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) | Rendered capture, repeated every cycle on desktop and mobile |
| 2 | Auto-rotate / Previous / Next | Announcement message | Incoming message fades in from small offset to rest | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture, repeated every cycle on desktop and mobile |
| 3 | Auto-rotate | Announcement bar | Interval between messages | not recorded | — | Not observed; choose ~4–5s and comment |
| 4 | Scroll down / up | Sticky header | Translates up out of view / returns | 150ms | ease-in-out | Rendered capture + stylesheet |
| 5 | Hover/focus nav item (desktop) | Mega-menu panel | Clip-path unfold from top edge, inset(0 0 100% 0) → inset(0) | 320ms | cubic-bezier(0.4, 0, 0.6, 1) | Measured stylesheet keyframes |
| 6 | Mega menu opens / switches | Menu inner content | Fade in | 200ms | ease | Measured stylesheet keyframes |
| 7 | Mega menu opens | Link columns | Fade in rising from translateY(-6px) | 300ms | ease, fill both | Measured stylesheet keyframes |
| 8 | Mega menu opens/closes | Page veil behind panel | Opacity fade, visibility delayed to end | 250ms | ease | Measured stylesheet |
| 9 | Hover nav item | Mega menu | Intent delays: open 150ms, switch 100ms, close 200ms | 150 / 100 / 200ms | — | Script literals |
| 10 | Hover menu / utility links | Link text | Colour transition | 200ms | default ease | Measured stylesheet |
| 11 | Tap menu button (mobile) | Mobile menu drawer | Fade in; sub-panels slide horizontally | 200ms fade / 300ms slide | cubic-bezier(0.4, 0, 0.6, 1) for slide | Measured stylesheet |
| 12 | Hover product card (desktop) | Card media layers | Cross-fade front view → detail view (opacity) | 350ms | ease | Rendered capture + stylesheet variable |
| 13 | Hover product card | Card media progress bar | Opacity fade in | 200ms | ease | Measured stylesheet |
| 14 | Hover text link (spotlight, duo, footer small) | Link underline | Background-size underline sweep | 200ms | ease-in-out | Measured stylesheet |
| 15 | Hover footer big link | Link underline + colour | Background-size sweep / colour | 200ms / 300ms | ease-in-out | Measured stylesheet |
| 16 | Hover primary button | Button fill | Background-size fill sweep, colour and border invert | 450ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | Measured stylesheet |
| 17 | Hover swatch / option | Option border and background | Border-colour, background, colour | 150ms | ease | Measured stylesheet |
| 18 | Cart drawer controls | Cross-sell arrows, Add, Apply, checkout | Opacity on hover | 200ms | default ease | Measured stylesheet |
| 19 | Expand discount row | Chevron | Rotate | 200ms | default ease | Measured stylesheet |
| 20 | Open/close cart drawer | Drawer + veil | Slide + fade | not recorded | — | Reuse rows 8/11 values, comment in code |
| 21 | Page load | Decorative line/icon draw | Stroke dash reveal | 1300ms | linear | Rendered capture (desktop) |
| 22 | Scroll into view | Section content | Reveal-on-scroll | not recorded | — | Pattern exists; timing for these blocks not observed |
| 23 | Hover hero / duo panel | Panel media | Zoom or darken | not recorded | — | No panel hover motion observed; keep static |
| 24 | Newsletter submit | Footer form | Success message swap | not recorded | — | Show fictional thank-you text instantly |

General motion character: everything is short and quiet — 150–450ms, ease or ease-in-out, opacity and small transforms only. There is no parallax, no marquee, no scroll-jacking and no looping decorative animation on this page. The dominant measured duration across the stylesheet is 200ms; when in doubt for a micro-interaction, 200ms ease-in-out is the house value, but still mark unrecorded timings as not recorded in comments.

## §9 Footer

The footer opens with a newsletter block on white or pale grey (`#f5f5f7`): a 16px line "Unlock early access, exclusive deals and brand stories", an email input with an inline submit arrow button (the arrow translates slightly on hover, 200ms transform transition), and small print. On submit (fictional, no network), replace the form with "Thank you! We will let you know when new colours land." — timing not recorded, swap instantly. Validate the email shape client-side and show an inline error in warm mid-grey if invalid.

Below, a short brand paragraph at 13px: "POLDER STRIPE — a crossover label born in 2021, created from a shared love of fashion, interior design and bold colour." Then the signature footer navigation: oversized links separated by slash characters, wrapping across lines at 32px (24px mobile): "Contact / Care Club / Help Center / Shipping / About Us / Responsibility / Wholesale". The slashes themselves transition colour over 300ms when their neighbouring link is hovered. Each link uses the underline sweep from §7 and points to a `.example` path.

Under that, a row of generic social text links (Photo / Video / Boards / Community), all linking to `https://polder-stripe.example/social`. Then a legal row at 11px in faded grey: "© 2026 Polder Stripe ApS" (fictional), "Privacy Policy", "Terms of Service", "Refund Policy", and a payment line "Payment methods: Card · Mobile Pay · Wallet and more" in plain text (no logos). Finally a country/language line "Country and language: Netherlands / EN" that opens the same selector as the header. Footer link colour transitions are 300ms for big links, 200ms for small links.

## Responsive

Measured breakpoints: 700px (primary mobile/desktop switch, used most), 1000px (mega menu vs. mobile menu, header layout), 1150px (wide header spacing), 1400px (extra-wide gutters). Implement at 700px and 1000px at minimum; add 1150px/1400px gutter widening if time permits.

- ≥1000px: full nav row, mega menu on hover/focus, hero duo side by side, featured row four-up, spotlight three-column, footer big links 32px.
- 700–999px: condensed header (fewer nav items visible or smaller gaps), hero duo still side by side, featured row four-up with tighter cards, spotlight text above media or narrower centre column.
- <700px: hamburger menu and drawer navigation, announcement chevrons at the edges, hero and gift duos stacked, featured products as a peek carousel (card width ≈ viewport / 1.15, scroll-snap), spotlight stacked media-first, footer big links 24px, cart drawer full-width.
- Media placeholders keep 4:5 aspect at every size; captions stay under panels, never overlaid.
- Touch targets at least 40px tall for chevrons, menu, cart and drawer controls.
- Test at 1440×900 and 390×844; page height should land around three and a half viewport heights on desktop with no horizontal scrolling at either size.

## What does not exist

- No cookie/consent banner, pop-up, newsletter modal or exit overlay.
- No hero headline, sub-headline, or call-to-action button over the hero media.
- No video, autoplay media, marquee, parallax or scroll-jacking.
- No prices, badges, ratings or quick-add buttons on the hero or duo panels; prices appear only on product cards and in the cart cross-sell.
- No search results page, account page or checkout in this build — those header items are links/buttons that open only the selector, drawer or nothing beyond a fictional `.example` destination.
- No dark mode and no colour-scheme toggle; the page is white with ink text throughout, with pale grey used sparingly.
- No real photography, logos, payment marks or social icons — placeholder boxes and text only.
- No blog/journal section on the homepage itself; journal links exist only inside menus and footer.

## Build

Build one page with semantic landmarks: `header` (announcement bar as a region with an aria-label, nav, utility buttons), `main` with sections for hero duo, featured products, spotlight and gift duo, `footer`, plus two `aside` drawers (mobile menu, cart) and the mega-menu panels inside the header. Use lists for navigation, product cards and footer links. Headings: one `h1` (visually the wordmark or a visually-hidden page title "Polder Stripe — colourful textiles"), section headings as `h2`, product names as `h3`.

JavaScript modules, kept small: (1) announcement rotator with Previous/Next, pause on hover/focus, reduced-motion off; (2) sticky header hide-on-scroll-down / show-on-scroll-up with the 150ms transform; (3) mega menu with 150/100/200ms intent delays, clip-path unfold, veil, keyboard support and `Esc`; (4) mobile drawer with sliding sub-panels; (5) cart drawer with empty state, cross-sell paging, discount disclosure and fictional add-to-cart count; (6) product-card hover cross-fade (CSS-only is acceptable) and touch swipe via scroll-snap; (7) newsletter fake submit with inline validation; (8) language/country selector popover updating its label.

CSS: custom properties for the seven palette colours and the type scale; square corners; 2px media gaps; underline-sweep link class; button fill-sweep class; reduced-motion media query disabling rows 1–2, 5–8, 11–16 of the Motion Table. Placeholder boxes get a `#dedede`-tinted fill (vary tint lightness slightly per panel using opacity of ink over white), centred 11px faded-grey labels, and `role="img"` with an aria-label repeating the label text.

## Verify

- Announcement bar rotates through five messages with the 250ms exit / 400ms entrance; Previous/Next work; rotation pauses on hover/focus and is off under reduced motion.
- Header hides on scroll down and returns on scroll up within 150ms; wordmark, nav and utilities match §3 at desktop and mobile widths.
- Mega menu opens after ~150ms hover intent, unfolds in 320ms with content rising 6px over 300ms, veil fades in 250ms, switching items is quicker (100ms), closing waits 200ms, `Esc` closes.
- Hero duo: two 4:5 panels, 2px gap, captions below, no overlay headline; stacks under 700px.
- Featured row: four cards desktop, peek carousel mobile; hover cross-fades card media in 350ms; names and fictional prices present.
- Spotlight: centre 40% media column with flanking text on desktop, stacked on mobile; copy and links as specified.
- Gift duo and gift-card link present; underline sweeps run 200ms ease-in-out.
- Cart drawer opens from the header, shows the empty state and cross-sell, discount chevron rotates 200ms, `Esc`/veil closes, focus returns to the Cart button.
- Footer: newsletter fake-submit shows the thank-you line, big slash-separated links at 32px/24px with 300ms colour and 200ms underline, legal and payment lines in plain text.
- No real brand, platform, payment or font names anywhere; every link is a `.example` address; every image is a labelled placeholder; no consent banner or pop-up exists in the DOM.
- Palette limited to the seven measured hex values plus their opacity tints; type uses only the measured size scale.
- Keyboard-only pass: all interactive elements reachable, focus visible, drawers trap focus, no keyboard traps elsewhere.
- Layout check at 1440×900 and 390×844 with no horizontal overflow and no overlapping captions.
