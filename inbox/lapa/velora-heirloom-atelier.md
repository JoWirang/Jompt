---
title: Velora Heirloom Atelier
sourceUrl: https://www.syndesicollection.com/
siteType: Shopping & Retail
author: tole
tags: handmade textiles, artisan shop, editorial commerce, collections, slow craft
---

# Velora Heirloom Atelier

## Role

You are a senior front-end designer and developer building a complete, polished, fictional e-commerce homepage for a small atelier that sells handmade textiles, ceramics, paintings, and keepsakes made by independent island makers. Build it as a real, usable storefront front page, not a wireframe, not a mood board, and not a placeholder landing page. Every section described below must exist, every link must point somewhere sensible inside the fictional site, and every product card must carry a fictional maker name, a fictional product name, and a fictional price.

The mood is quiet, sunlit, and archival: warm bone-white paper, deep olive ink, hairline rules, oversized editorial type, generous empty space, and product photography treated like plates in a printed catalogue. Nothing should feel like a generic marketplace grid, a discount store, or a SaaS template. There are no star ratings, no countdown timers, no sale badges shouting in red, no chat widget, and no pop-up interrupting the first screen.

## Goal

Recreate the structure, rhythm, typography scale, colour discipline, and interaction feel of a curated artisan shop homepage, with all brand names, people, places, products, prices, and copy invented for this fictional atelier. A visitor should understand within one screen that this is a small collection of objects with named makers and stories behind them, that there are a handful of collections to browse, a newest-items rail to shop, a newsletter worth joining, and a story worth reading. The page must work as a homepage and also imply the inner pages — shop, collections, journal, offerings, story, and contact — through a full-screen menu and a structured footer, without needing those inner pages to be fully built.

Success means: the header and menu feel architectural rather than app-like; the hero is mostly type and one strong image; product cards are calm and consistent; counts in parentheses quietly communicate how many objects live in each collection; motion is restrained, mostly short fades and a custom cursor response on desktop; and the whole page collapses gracefully to a single column on a phone without losing the editorial character.

## Rules

- Invent everything: brand, makers, villages, products, prices, journal titles, and all body copy. Do not reuse any real shop, maker, product, or place names.
- Use labelled placeholder boxes for all photography and artwork. Each placeholder must state what the image shows, its orientation, and its crop, for example "Placeholder: folded ivory throw with rust stripe, portrait crop, soft window light". Never hotlink stock imagery and never leave an empty grey box without a label.
- Use only the seven measured colours listed in the palette section. Do not introduce additional hex colours anywhere, including shadows, borders, hover states, and form states; derive tints with opacity of those colours instead.
- Describe and implement type by character only: an elegant, classical, high-contrast display face for large headings and a clean grotesque sans for navigation, labels, and body text. Do not name or load any proprietary typeface.
- All email addresses and external links must use the .example suffix, for example hello@velora.example and https://instagram.example/velora. Never use a real domain for fictional contact details.
- Do not build a cookie banner, consent bar, age gate, newsletter pop-up, exit-intent modal, or promotional overlay of any kind.
- Do not add a cart drawer with fake checkout, payment fields, account login, search overlay, wishlist hearts, quick-buy buttons, or product filtering unless a section below explicitly asks for it. A simple bag count in the header is enough.
- Keep uppercase micro-labels small, letter-spaced, and quiet. Let large display type and whitespace carry the hierarchy instead of badges, icons, or coloured buttons.
- Motion must follow the motion table exactly. Where a timing is marked not recorded, do not invent a millisecond value; use an instant state change or a plain opacity change with no specified duration in code comments.
- The custom cursor effect is desktop-only, must never hide the native pointer in a way that harms usability, and must be disabled for touch and for reduced-motion preferences.
- Respect prefers-reduced-motion: disable the cursor follower, entrance fades, and menu transitions, and show all content in its final state immediately.
- Every interactive element needs a visible keyboard focus state using the deep olive ink colour, and the full-screen menu must be operable and closable by keyboard alone.

# Replica Specification

## §1 Palette and type

Use exactly these seven measured colours, and no others:

- Warm bone paper, the main page background and light text on dark sections: #f3eee8
- Pale linen, for secondary panels, menu background shifts, and image placeholder fills: #e4dfd9
- Deep olive ink, for the footer, newsletter panel, and dark text blocks: #282e25
- Near-black ink, for primary text, hairlines, and the header rule: #060606
- Fired-clay russet, used sparingly for a single accent word, a small rule, or a hover underline: #844427
- Weathered flint grey-green, for secondary text, counts, and captions: #777867
- Soft stone grey, for placeholder borders, dividers on light panels, and disabled states: #d2d2cf

Colour discipline matters more than variety. Most of the page is bone paper with near-black text and hairline rules. The deep olive appears in large, calm blocks — the newsletter band and the footer — with bone text on top. Russet is a seasoning, not a theme: one accent per viewport at most. Flint is for the quiet metadata: counts in parentheses, maker locations, dates, and captions. Stone grey separates without shouting. Buttons are mostly text with an underline or a thin outline; there are no filled pill buttons in bright colours anywhere on the page.

Type is fluid and viewport-scaled on desktop, which is the single most important typographic behaviour to reproduce. Display headings sit around 3.2vw to 4.27vw, with the largest hero word reaching about 6.13vw. Section titles sit near 2.93vw to 3.73vw. Body and product names sit near 1.04vw, secondary text near 0.89vw to 0.94vw, and micro-labels near 0.63vw to 0.78vw, always uppercase with generous letter-spacing. Line-height is tight on display type, roughly 0.95 to 1.05, and relaxed on body copy, roughly 1.45 to 1.6. On small screens these viewport units would become unreadably tiny, so the responsive section below sets minimum sizes; the fluid scale is a desktop behaviour, not a licence for 4-pixel labels on a phone.

The display face should feel classical and inscriptional: high contrast between thick and thin strokes, slightly condensed proportions, elegant serifs or serif-like terminals, and a calm, museum-label authority. It is used for the hero statement, section titles, collection names, and large menu links. The sans face is a neutral grotesque with even stroke weight, used for navigation, buttons, product metadata, prices, form fields, and footer links. Numerals in counts and prices should be tabular where the chosen sans allows it, so "( 28 )" style counts align neatly. Italic is reserved for a single poetic line in the ethos section and for journal titles; do not italicise body copy wholesale.

Layout uses a narrow page gutter of about 1.3vw on desktop, hairline top borders on sections, and large vertical padding — roughly 6.4vw above and 6.6vw below major sections — so each block feels like a spread in a catalogue. Corners are mostly square. The only generous radius is a fully rounded pill shape reserved for small tags or the bag count, and a soft 0.625rem radius that may appear on image placeholders or form fields; product imagery itself stays square-cornered and unshadowed. There are no drop shadows on cards. Separation comes from rules, space, and type size, never from elevation.

## Header and full-screen menu

The header is sticky at the top of the viewport, sits on the bone paper background, and is separated from the page by a single hairline rule in near-black. On the left is the wordmark, set in the display face at a modest size, reading "Velora" with "Heirloom Atelier" as a smaller stacked or trailing line. In the centre or right, depending on width, are four quiet text links: Collections, Shop, Journal, and Offerings, each followed by a small count in parentheses in flint, for example "Collections ( 04 )" and "Shop ( 28 )". Further right are "Our Story" and "Contact" without counts, a bag indicator reading "Bag ( 0 )", and a "Menu" button with two thin horizontal lines. Header text is small uppercase sans; nothing in the header is bold, coloured, or button-shaped.

Activating Menu opens a full-screen overlay on the pale linen background. The overlay is organised as an index, not as a marketing panel. The left column lists the four collections by name in large display type, each with its object count in parentheses and a small "view all" link beneath the list. The middle column lists shop categories — Gift Card, Painting, Rugs and Throws, Tablecloths, Pillows, Photography, Ceramics — each with a count, ending with a "shop all ( 28 )" link. The right column lists Our Story, Journal, Events, and Contact in the same large display style. A "close" control sits at the top right, and a footer line inside the overlay carries the tagline "An ode to our roots" and a small copyright line. Menu links are large, left-aligned, and separated by space rather than boxes; hovering a link may shift its colour to russet or reveal a thin underline, with no background fill.

The menu must trap focus while open, close on Escape, return focus to the Menu button, and prevent background scrolling. On mobile the three columns stack into one scrolling column in the same order: collections, shop categories, then story links. The header on mobile keeps only the wordmark, the bag count, and the Menu button; the inline navigation links disappear rather than wrapping.

## Hero

The hero occupies most of the first viewport and is deliberately sparse. A large display statement, set across two or three lines at the largest type size on the page, reads: "An ode to our roots." Beneath it, in ordinary body size, a single sentence: "Shop our curated collections and read the stories behind them." A small uppercase scroll cue near the bottom reads "( Scroll to browse )". One strong portrait image placeholder anchors the composition — a weaver's hands at a wooden loom, warm side light, portrait crop — placed to the right of the statement on desktop and below it on mobile. A few small symbolic marks, such as a stitched cross, a sun disc, and a wave line, may appear as tiny inline ornaments near the hero type, drawn as simple line SVGs in near-black or russet; keep them abstract and fictional, not copies of any real emblem.

There is no hero call-to-action button, no email field, no rating strip, and no logo wall. The scroll cue is text only. The hero background is plain bone paper; do not add a gradient, texture photograph, or coloured panel behind the statement. The composition should feel like the opening page of a printed catalogue: type first, one image, and air.

## Ethos strip

Directly below the hero is a narrow ethos section introduced by the micro-label "Ethos". A single line presents an invented word and its meaning, in the pattern of a dictionary entry: a fictional word in the display face, a simple phonetic respelling, and the definition "connection". For example: "velora /veh-LOH-rah/: connection" — presented as the atelier's own invented term, clearly fictional. Below it, two short paragraphs explain that each object is made by a named maker, that small imperfections are the signature of the hand, and that buying an object keeps a workshop, a loom, and a village skill alive. Keep the copy plain and sincere; avoid luxury clichés, avoid the word "bespoke", and avoid promising investment value.

The ethos strip may include three small numbered principles in a row — "01 Named makers", "02 Small batches", "03 Made to be kept" — each with one sentence beneath. These are text blocks separated by hairlines, not cards with icons. On mobile they stack.

## Newest items

The main commerce section is introduced by a header row: the micro-label "Newest items" on the left and a "View all" text link on the right, separated from the grid by a hairline. The grid shows six fictional products. Each card contains, in order: a portrait image placeholder with a descriptive label, the maker name in small uppercase sans, the product name in display or body type, the maker's village in flint, and the price in a plain format such as "$ 118 USD". Cards have no border box, no shadow, no badge, and no button; the whole card is one link. Hovering a card may reveal a second placeholder image — the same object folded, worn, or in a room — cross-fading over the first; where that second image does not exist, the card simply stays still.

Use these six fictional products, or equivalents in the same spirit: a handwoven throw in undyed wool with a rust stripe by Mara Venn of Alder Cove, $ 118 USD; a woven cushion cover in faded indigo by Mara Venn, $ 74 USD; a floral lace tablecloth by Ilse Hart of Brine Hollow, $ 216 USD; a stoneware serving bowl with ash glaze by Tomas Rey of Kiln Yard, $ 92 USD; an acrylic-on-paper study of harbour light by Ana Sorel, $ 340 USD; and a flatweave runner in stone and flint by Petra Lind of North Loom, $ 188 USD. Prices are invented, round-ish, and shown without strikethroughs, discounts, or "from" language. If a product is sold, the card may show the word "Sold" in flint where the price would be; do not grey out the whole card.

The grid is three columns on desktop, two on tablet widths, and one or two on phones depending on card legibility, with generous gutters and a consistent portrait aspect ratio for every placeholder so rows align. Product names may wrap to two lines; reserve space so prices align across a row. Below the grid, a single centred text link reads "Shop all ( 28 )".

## Collections index

A collections section lists the four fictional collections as large index rows, each row separated by a hairline and containing: a small index number, the collection name in large display type, a one-line description, the object count in parentheses, and a small arrow or "view" label at the right edge. The four collections are: Venn Weaving, throws and runners from a single family loom; Hart Lace, table linen and embroidered cloth; Rey Ceramics, ash-glazed stoneware for the table; and Sorel Paper, paintings and photographic prints of coastal light. Hovering a row may show a small floating image placeholder near the cursor on desktop; this is optional and must be disabled on touch. Clicking a row leads to the fictional collection page.

Above the rows, the section header pairs the micro-label "Collections" with the count "04" set large in the display face, echoing the way counts are treated as design elements throughout the page. Keep the rows tall and calm; do not compress them into a dense table.

## Story teaser and journal

A two-column story teaser pairs a landscape image placeholder — a workshop interior with shelves of folded cloth, landscape crop — with a short text block headed "Our story" and two sentences about a grandmother's dowry chest, a return to the island, and the decision to sell makers' work under their own names. A text link reads "Read the story". Beside or below it, a journal strip shows three fictional entries with dates, titles, and reading times: "What a loom remembers", "Ash, salt, and glaze", and "Mending as a form of keeping". Journal entries are text rows with hairlines, not thumbnail cards, and each carries a small "Read more" label. Dates are fictional and recent; do not use real publication names.

## Newsletter band

A full-width deep olive band carries the newsletter invitation. Bone text, a display heading such as "Letters from the atelier", and one sentence offering ten percent off a first order and occasional notes on new collections. The form is a single email field with an underline instead of a box, a placeholder reading "Your email address", and a text submit button reading "Join". Validation messages appear inline in bone or russet: an error line for an invalid address, a thank-you line after a successful fictional submission, and a line for an address that cannot be added. The form must not actually send data anywhere; on submit, show the thank-you state locally. The band is part of the page flow, never a modal, and it appears once, above the footer.

## Footer

The footer sits on deep olive with bone text, or on bone with near-black text if the newsletter band directly above it needs separation; choose one treatment and keep hairlines visible. It contains four columns of index links mirroring the menu: Collections ( 04 ), Shop ( 28 ), Journal ( 28 ), Offerings ( 28 ), followed by Our Story and Contact. A contact column shows the fictional email hello@velora.example and two social labels, "IG" and "TT", linking to https://instagram.example/velora and https://tiktok.example/velora. The tagline "An ode to our roots" appears once, large, in the display face. The bottom line carries a fictional copyright, "© Velora Heirloom Atelier, 2026", and three small links: FAQs, Terms and Conditions, and Privacy. Footer links are small uppercase sans with counts in flint or muted bone; there are no payment icons, trust badges, or app-store buttons.

## Inner pages implied by the navigation

The homepage links imply six inner page types, which should be stubbed with the same header, menu, and footer so navigation never dead-ends. The shop page is the newest-items grid expanded to all twenty-eight fictional objects with category counts in a quiet sidebar or top row, and no filter pills, sort dropdowns, or price sliders. A collection page opens with the collection name in large display type, a paragraph about the maker, their village, and then that collection's product grid. The journal page is a list of dated entries with titles and reading times. The offerings page describes fictional workshops, commissions, and gift cards in plain text blocks. The story page is a long-form text page with two or three image placeholders. The contact page shows the fictional email, a simple name-email-message form with underline fields, and a note about reply times. Each stub needs only enough content to feel intentional; the homepage remains the fully realised page.

## §8A Motion Table

Motion on this page is restrained. The strongest evidence is short, ease-timed fades and a desktop custom-cursor response; large scroll-jacking, parallax scenes, and looping decorative animation do not exist here. Timings below are reconciled in this order of trust: rendered animation events first, then measured stylesheet transitions, then script literals, then impression. Anything not observed is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Pointer moves and hovers links on desktop | Custom cursor circle | Transform follows the pointer; background and border colours shift on hover targets | 100ms | ease |
| Page load and scroll into view | Newest-items grid container | Opacity fade of the whole grid block | 100ms | ease |
| Menu opens or closes | Header and menu panel spacing | Padding-bottom, height, bottom offset, and flex proportions settle | 400ms | cubic-bezier(.19, 1, .22, 1) |
| Hover on quiet text links and small controls | Link text and underline | Opacity change | 200ms | not recorded |
| Hover on generic interactive elements | Background and text colour | Colour swap | 100ms | not recorded |
| Hover on transformable small elements | Icon or arrow | Transform, border colour, and background colour change together | 100ms | not recorded |
| General state changes on miscellaneous elements | Mixed properties | All-property transition | 300ms | not recorded |
| Height change on collapsible rows | Row container | Height transition | 200ms | not recorded |
| Product card hover | Second product image | Cross-fade over the first image | not recorded | not recorded |
| Collection row hover | Floating preview placeholder | Appears near cursor | not recorded | not recorded |
| Hero entrance | Hero statement and image | Entrance reveal | not recorded | not recorded |
| Scroll reveal on sections | Section headings and rows | Rise or fade into view | not recorded | not recorded |

Notes for implementation: the 100ms cursor and grid timings are rendered, measured values and should be used exactly. The 400ms menu timing with its strong ease-out curve is a measured stylesheet value and gives the menu its soft, settling feel; do not replace it with a linear slide. The remaining stylesheet timings are measured declarations, but their easing was not recorded, so use a plain ease in code without claiming it was observed. A rotating loading spinner exists in the underlying styles at 800ms linear infinite; it is a utility artifact, not part of this design, and must not be replicated as a visible page element. Likewise, no preloader sequence should be built: content appears directly, with at most the short grid fade described above. Consent-related interface motion is excluded entirely because no consent interface is built.

## Responsive

Measured breakpoints are 1440px and above for very large screens, 991px and below for tablet landscape and small laptops, 767px and below for tablet portrait and large phones, and 479px and below for small phones, with an additional 478px rule in the same small-phone range. Implement responsive behaviour at those widths rather than inventing a different breakpoint system.

At 1440px and above, cap the fluid type growth so display headings do not become absurd, and let the page gutter grow instead; the composition should gain air, not just larger letters. Between 992px and 1439px, the full desktop layout applies: inline header links, three-column product grid, three-column menu overlay, and viewport-scaled type. At 991px and below, hide the inline header links behind the Menu button, reduce the product grid to two columns, stack the story teaser, and set minimum font sizes so micro-labels never fall below 11px and body text never below 15px. At 767px and below, the menu overlay becomes a single scrolling column, the hero image moves below the statement, the ethos principles stack, collection rows keep their name and count but drop the description line if space is tight, and the footer columns wrap two per row. At 479px and below, the product grid may stay two columns only if card text remains legible at 13px or larger; otherwise use one column with wider portrait placeholders. The newsletter form stacks its field above its button, and the header keeps wordmark, bag count, and Menu on one line without wrapping.

Both desktop and mobile renderings were observed for this specification, so the single-column behaviour above is grounded rather than guessed. Tablet behaviour is stated from the measured breakpoints and the layout rules; it was not separately rendered, so treat the tablet column counts as a faithful interpretation of the breakpoints, not as a pixel-verified layout. Touch targets for menu links, close, and footer links must be at least 44px tall on touch devices even where the visual text is small. The custom cursor, floating collection previews, and hover image swaps are disabled on touch; tap states should give a brief opacity change instead.

## What does not exist

There is no cookie or consent banner, no age verification, no newsletter pop-up, no discount modal, no chat widget, no search overlay, no account or login system, no wishlist, no quick-buy, no product filtering or sorting interface, no star ratings or review counts, no sale or countdown badges, no payment or trust badges, no app banner, no parallax hero, no video background, no autoplaying media, no infinite scroll, no loading preloader screen, and no back-to-top button. There are no bright filled call-to-action buttons, no gradients, no drop-shadow cards, and no rounded card containers. If an element is not described in this specification, do not add it to fill space; empty space is part of the design.

## Build

Build a single self-contained page with semantic HTML: header, nav, main, section, article for product cards and journal entries, and footer. Use CSS custom properties for the seven palette colours and reference them everywhere; a search of the finished code should find no other hex values. Implement the fluid type scale with viewport units on desktop and clamp minimums at the responsive breakpoints. Implement the menu as a real overlay with focus trapping, Escape to close, and aria-expanded on the Menu button. Implement the newsletter and contact forms with local validation states only; do not post to any endpoint. Use labelled placeholder boxes with role="img" and aria-labels matching their visible labels, in consistent portrait aspect ratios for products and landscape for story imagery. The custom cursor is a small circle element that follows the pointer with the 100ms ease transition from the motion table, grows or changes colour over links, and is removed entirely for touch and reduced-motion users. Keep JavaScript minimal and dependency-free: menu toggling, cursor following, form states, and the grid fade are the only behaviours needed. No external fonts, images, scripts, or trackers should be loaded; choose local system font stacks that match the described display and grotesque characters.

## Verify

Before finishing, check the following. The header shows wordmark, counted links, bag count, and Menu, and stays sticky without overlapping content. The menu opens full-screen with collections, shop categories, and story links, traps focus, closes on Escape, and returns focus. The hero is type, one labelled placeholder, and a scroll cue, with no button or pop-up. The ethos strip, newest-items grid with six fictional priced products, collections index with four rows, story teaser, journal strip, olive newsletter band with working local validation states, and structured footer all exist in that order. Only the seven palette colours appear in the code. No real brand, maker, place, or product names appear anywhere, and every email and external link uses the .example suffix. Motion matches the table: 100ms ease cursor and grid fade, 400ms menu settle with the specified curve, and no invented durations where the table says not recorded. At 991px, 767px, and 479px widths the layout changes as described, text stays legible, and nothing overlaps or scrolls horizontally. With reduced motion enabled, all content is visible immediately and the cursor follower is gone. Finally, read the page as a visitor: it should feel like a quiet catalogue of handmade objects with named makers, not like a template.
