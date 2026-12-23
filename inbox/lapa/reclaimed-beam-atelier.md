---
title: Reclaimed Beam Atelier
sourceUrl: https://www.oakame.com/
siteType: Shopping & Retail
author: tole
tags: furniture, reclaimed wood, artisan, ecommerce, editorial
---

# Reclaimed Beam Atelier

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page artisan furniture storefront as a faithful, self-contained replica. The fictional brand is Reclaimed Beam Atelier, a workshop that makes indoor and outdoor furniture from century-old structural timber beams salvaged from old rural buildings. Every brand name, product name, person, place, price, and sentence in this specification is fictionalised; build exactly what is described here and do not import real-world copy, logos, photography, or product data from anywhere else.

## Goal

Produce one long, calm, editorial commerce homepage that sells heavy, honest furniture through scale, whitespace, and typography rather than decoration. A visitor should understand within the first viewport that the pieces are handmade from reclaimed beams, then be able to browse featured pieces, read the three workshop values, learn how each piece carries a tap-to-read provenance plaque, and finally choose a furniture category. The page must feel like a printed catalogue crossed with a quiet gallery: warm cream ground, dark brown-grey ink, hairline rules, square corners, oversized uppercase display type, and large photographic placeholders with raking light.

## Rules

- Build a single homepage only. Category, product, concept, lookbook, account, and information links are present as navigation affordances; they do not need working destination pages in this replica.
- Use only the measured palette in section 1. Do not introduce accent colours, gradients, drop shadows, rounded cards, or pill buttons. Corners are square everywhere except genuinely circular elements such as a small status dot.
- All media are labelled placeholder boxes. Each placeholder states its subject, framing, and light in its label, for example a wide placeholder labelled with a low sofa, thick beam arms, pale cushions, and a diagonal shaft of light on a patinated wall. Never hotlink or invent image URLs.
- Copy is fictional and in English. Prices are fictional, shown as whole numbers with a currency word or symbol chosen consistently, and stock states are fictional. Contact details, if shown, use a .example domain only.
- Do not build any cookie, consent, privacy, tracking, or preference banner, panel, toggle, or dialog of any kind.
- Motion must follow the motion table exactly. Where a duration is marked not recorded, implement the state change without inventing a timed animation, or use an instant change.
- Keep the layout usable with a keyboard: visible focus outlines in the ink colour, logical tab order, buttons that are real buttons, and links that are real links.
- Respect reduced-motion preferences by disabling the marquee and entrance movement while keeping all content visible.

# Replica Specification

## §1 Palette and type

The measured palette is deliberately narrow. The warm cream ground is #F6F1EB and the dark brown-grey ink is #403A34. Those two values carry almost the whole page: cream sections with ink text, then inverted ink sections with cream text. A measured mid warm grey, rgb(155, 151, 147), is used sparingly for secondary labels, inactive thumbnail borders, and quiet metadata. Hairline borders are one pixel solid in the ink colour on cream, or one pixel solid in the cream colour on ink. There is no brand accent colour in the visible design; emphasis comes from inversion, scale, and uppercase setting instead.

Typography is a single humanist sans-serif family throughout, with a slightly condensed, sturdy character, regular and medium weights for body copy, and bold reserved for small uppercase labels and prices. Do not use a serif anywhere. Display headings are very large, tightly leaded, often uppercase, and may run to viewport-relative sizes on wide screens; measured display sizes step through roughly 3.5rem, 4rem, 5rem, 6rem, 7rem, 8rem, 10rem, and beyond for the largest hero and footer words, with the biggest words cropped by the viewport edge. Body copy sits around 1.2rem with generous line height. Small labels sit around 0.8rem to 1rem, uppercase, with about 1px letter spacing. Category and product names use a middle scale around 1.5rem to 2.5rem. Numbers and prices are set in the same sans, never in a mono face. Alignment is mostly left, with centred moments reserved for the values triptych and the provenance statement.

The grid is a wide container with side padding that grows with viewport width: about 1rem on small screens, 2rem from the 768px breakpoint, and 3rem on large screens. Content is organised on an underlying multi-column rhythm, eight columns on mobile widening to a fine twenty-four column feel on desktop, so blocks can sit at deliberate fractional widths such as roughly one third, one half, or two thirds. Vertical spacing is large and unhurried; sections breathe with padding measured in several rem, separated by hairlines rather than background changes alone.

## §2 Header and menu

The header is a slim fixed or sticky bar, about 4.5rem tall, sitting over the cream ground with a hairline bottom rule once the page scrolls. On the left is the wordmark set as two stacked or tightly paired words in bold uppercase, reading as a compact timber mark rather than a pictorial logo. In the centre or right are the primary links: In stock, Our concept, Lookbook, and Trade space, plus a language switch showing a short two-letter code and a cart affordance. A Menu control opens the full navigation; its label swaps to Close while open. The cart, when opened empty, states plainly that the basket is empty, in a small panel with the same square corners and hairlines.

Opening the menu reveals a large overlay panel listing the shopping categories first: In stock, Benches, Sofas, Armchairs, Dining tables, Coffee tables, Stools, Other furniture, and All products, each as a large uppercase row separated by hairlines, followed by the secondary links In stock, Our concept, Lookbook, and Trade space. Rows invert on hover, cream text on ink or ink text on cream depending on the panel ground, using the measured colour transition in the motion table. The menu must be dismissible by its Close control and by the Escape key, and focus must return to the Menu control afterwards. On mobile the header compresses to wordmark, Menu or Close, language, and cart, with no horizontal scrolling and tap targets at least 44px tall.

## §3 Hero

The hero fills the first viewport. A very large photographic placeholder dominates, showing a low, heavy sofa or bench built from thick reclaimed beams with pale cushions in a bare room with a patinated wall and a hard diagonal shaft of sunlight. Over or beneath it, the headline reads, in fictional copy, that this is indoor and outdoor furniture made from beams recovered from old buildings of two and three centuries ago. A short supporting line calls the furniture history-laden, and a single clear call to action invites the visitor to discover the pieces. The headline is set at display scale, uppercase or in large sentence case with tight leading, and may break across three or four lines with deliberate short lines.

Along one edge of the hero, typically the bottom, sits a row of small thumbnail placeholders for the hero slider, each roughly 5.5rem wide on mobile and about 11.6rem wide from the 768px breakpoint, with a transparent one-pixel border that becomes ink coloured on hover or when active. Selecting a thumbnail swaps the main hero placeholder and its caption. The border colour change uses the measured thumbnail transition in the motion table. A thin marquee strip may run directly under the hero, repeating a short uppercase phrase about superior quality and durability, separated by small square markers, moving continuously in one direction. The marquee text is small, medium weight, uppercase, and letter-spaced; it pauses under reduced-motion settings and must never obscure content.

## §4 Featured pieces rail

Below the hero, a section headed Our products presents four featured pieces in a horizontal rail or an asymmetric grid. Each featured card is a tall photographic placeholder with the category in small uppercase above or below it, the fictional product name in large type, and a Discover link. The four fictional pieces are a corner sofa, a dining table, a console, and an outdoor sofa, each photographed in raking light against plain walls or a terrace. Cards have square corners, no shadow, and a hairline frame only where the design needs separation from the ground. On hover, the Discover row inverts through the measured panel-button motion: a dark panel sweeps or rises behind the label while the label itself shifts and fades in with the timings in the motion table.

The rail must remain fully reachable by keyboard and must not trap scrolling on touch devices. On desktop the cards sit at fractional widths with one card deliberately larger than the others to create editorial rhythm; on mobile they stack or scroll horizontally with the next card peeking at the edge to signal more content. Product names are single fictional words, set large enough to act as typography in their own right.

## §5 Manifesto statement

A full-width statement section follows, set in very large uppercase type across several lines, arguing that the furniture is built from solid century-old beams, made to cross eras, and intended to beautify daily life today and for generations to come. The statement is preceded by a small uppercase eyebrow about quality and durability and followed by a quieter paragraph naming the tree as noble, resistant, and timeless, with the key adjectives given their own short lines. This section may invert to ink ground with cream text for contrast with the product rail. Keep the measure wide, the leading tight, and the words themselves as the visual event; do not add icons, badges, or decorative shapes beyond a small square marker.

## §6 Product grid with prices

The next section is a shoppable grid of six fictional pieces, each card showing a photographic placeholder, the category, a Discover affordance, the fictional name, and a fictional whole-number price. Mix sofas, dining tables, a bench, and an armchair so the grid reads as a real catalogue. One card in the grid is replaced by a concept tile linking to the concept page, and the grid ends with an All products tile, so commerce and storytelling interleave. Some tiles carry a small Out of stock label in uppercase; in-stock pieces show their price, and out-of-stock pieces show the stock label instead of, or alongside, the price in muted grey.

Cards in this grid use a consistent image ratio, roughly sixty-two percent padding-bottom, meaning a landscape placeholder a little wider than it is tall, with the image area filling the card width. Text sits below the placeholder in a compact stack: category small and uppercase, name larger, price or stock state in bold small type. Hovering a card inverts its Discover panel using the measured panel motion, and the placeholder may scale very slightly only if that movement can be done without inventing a duration; otherwise keep the image still and let the panel inversion carry the interaction.

## §7 Values triptych

A three-column values section presents Recycled, Quality, and Handmade, each word set very large, with a paragraph of fictional copy beneath each. The recycled column explains circular materials, including fabrics made from recovered plastic bottles and low-impact yarns, and collaboration with like-minded makers. The quality column explains durability, dense beam timber, resilient cushion fillings, and a design life measured in decades rather than seasons. The handmade column explains the chain of crafts: timber framing, metalwork by specialist smiths, and upholstery by artisan saddlers, ending in simple, elegant finishing. Above the three columns, a centred line invites the visitor to discover unique, durable, artisan furniture, and below them a single Learn more link leads to the concept page. On mobile the three columns stack with hairlines between them, each large word keeping its scale.

## §8 Provenance plaque and questions

This section tells the story of each piece. A large heading breaks across short lines, equivalent to The story of your furniture, followed by a statement that the workshop honours the history of every beam and that the owner can discover its past through a tap-to-read plaque set into the piece. A supporting line says design, innovation, and heritage meet in the furniture, and a More questions link leads onward. The visual is a close photographic placeholder of a beam end with a small dark plaque, grain, saw marks, and old nail holes clearly described in the label.

Beneath the statement, three question blocks answer, in fictional copy, what the tap-to-read chip is, how to use it with a phone, and what it is for: tracing the origin and history of the timber and sharing that story with guests. Each block has a short bold question heading and a calm paragraph. Present them as a simple stacked list with hairlines, or as an accordion only if the open and close behaviour can be implemented accessibly with buttons and expanded states; the timing of any accordion movement is not recorded, so do not invent one. A small repeated pair of words, Recycled and Quality, may appear as a quiet eyebrow above this section, echoing the values triptych.

## §8A Motion Table

Motion evidence is strongest on mobile, where the rendered capture recorded genuine transitions and one looping animation; the desktop capture was blocked by a firewall response, so desktop-only motion is described from measured stylesheet rules and clearly marked. Priorities are rendered evidence first, then measured stylesheet rules, then script literals. Anything not observed is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Menu or dropdown opens | Dropdown square marker | Transform scales from zero to full, origin bottom left | 600ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Menu or dropdown opens | Dropdown chevron or arrow | Transform rotates or shifts into open state | 600ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Menu or dropdown opens | Dropdown title | Transform settles into place | 600ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Page load, continuous | Marquee strip | Horizontal translate loop, linear, repeating | 6340ms per cycle | linear | Rendered mobile |
| Image enters viewport | Lazy photographic placeholder | Opacity fades in | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered mobile |
| Hover or focus | Hero slider thumbnail | Border colour changes on all four sides | 300ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Hover or focus | Button label | Transform shifts while opacity fades in | 600ms transform, 450ms opacity | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Hover or focus | Button panel label | Same shift and fade, delayed | 600ms transform, 450ms opacity, 120ms delay | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Hover or focus | Button panel and inner panel | Transform sweeps the inverted panel into place | 600ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered mobile |
| Hover or focus | Navigation and menu rows | Colour and background colour invert | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Scroll reveal | Section headings and cards | Entrance movement | not recorded | not recorded | Script literals exist but no rendered timing was captured for these elements |
| Hero slider change | Main hero placeholder | Crossfade or slide between slides | not recorded | not recorded | Thumbnail border timing recorded; slide timing not recorded |
| Cart or account panel opens | Side panel | Slide or fade entrance | not recorded | not recorded | Not observed in capture |
| Page transition | Whole page | Route change animation | not recorded | not recorded | Not observed in capture |

Script literals in the bundle use strong ease-out curves and durations clustered between about 300ms and 1200ms for scroll-driven reveals, which matches the calm, weighty feel of the rendered transitions, but those literals are not assigned to specific elements in this specification because they were not rendered against named elements during capture. The measured stylesheet also defines ease-in as cubic-bezier(0.12, 0, 0.39, 0), ease-in-out as cubic-bezier(0.86, 0, 0.07, 1), and an ease-out-back as cubic-bezier(0.175, 0.885, 0.32, 1.275); use the ease-out curve for all interactive feedback unless the table says otherwise.

## §9 Category index

Near the foot of the page, a category index headed Our categories lists In stock, Benches, Sofas, Armchairs, Dining tables, Coffee tables, Stools, and Other furniture. Each row pairs the large category name, followed by a comma as a typographic device, with a smaller See our link for that category, and a photographic placeholder that appears or is revealed alongside the row on wide screens. Rows are separated by hairlines, set at large display sizes, and invert on hover with the measured 500ms colour transition. On mobile each row stacks: category name first, then the See our link, with the placeholder either omitted or shown as a short wide strip, keeping tap targets generous. The final Other furniture row has no trailing comma, closing the list like a sentence.

## §10 Support line and footer

Above the footer, a quiet support line acknowledges fictional regional backing for the workshop, set in small uppercase type with a hairline above it. The footer itself is an ink-ground or cream-ground block containing the wordmark at very large scale, a one-line description of design-led, eco-responsible, unique furniture made by hand, social links labelled Instagram, LinkedIn, Facebook, and Pinterest, and two link columns: About, Products, Lookbook, Contact, and Questions on one side; Delivery and returns, Terms, Trade space, and Legal notice on the other. A bottom row carries the copyright line with a fictional year, an all-rights-reserved note, a legal link, and a credits link. Footer links invert or underline on hover with the measured colour transition, and the oversized wordmark may be cropped by the viewport edge on wide screens. No newsletter form, pop-up, or banner is part of this footer.

## Responsive

Measured breakpoints are 768px, 1024px, 1200px, and 1600px, with additional hover-capable and short-viewport conditions. Below 768px the page is a single column: header compresses, hero headline stacks in short lines, thumbnails shrink to about 5.5rem, product cards stack or rail horizontally, values stack with hairlines, and the category index becomes a simple list. From 768px, container padding grows to 2rem, thumbnails widen to about 11.6rem, and two-column arrangements begin. From 1024px and 1200px, the featured rail, product grid, and values triptych take their full multi-column forms, hover inversions apply on hover-capable devices, and display type reaches its largest scales. At 1600px and beyond, the container padding and type continue to grow so the page fills very wide screens without becoming sparse.

Honesty note: rendered motion evidence was captured on a 390 by 844 mobile viewport only; the desktop capture at 1440 by 900 was blocked by a firewall response and returned no rendered events, so desktop behaviour in this specification comes from the measured stylesheet breakpoints and rules rather than from a rendered desktop pass. Mobile rendered evidence covers the dropdown, marquee, lazy image fade, hero thumbnails, and button panel motions in the table. Anything beyond that is marked not recorded.

## What does not exist

There is no cookie or consent banner, no chat widget, no newsletter pop-up, no discount modal, no countdown timer, no testimonial carousel, no star-rating row, no blog teaser grid, no search overlay, and no sticky buy bar on this homepage. There are no rounded cards, pill buttons, drop shadows, gradients, or accent colours. There is no serif type, no icon font, and no decorative illustration; small square markers and hairlines are the only ornaments. Product pages, checkout, account sign-in, and the lookbook are linked destinations, not sections of this page, and their internal layouts are not specified here.

## Build

Build one self-contained page with semantic landmarks: header, navigation, main, sections with labelled headings, and footer. Use the two measured colours and the single measured grey, square corners, hairline borders, and the container padding steps from section 1. Implement the header menu as an accessible disclosure with Escape handling, the hero thumbnails as buttons that swap the main placeholder and caption, the marquee as a duplicated text track translating linearly over 6340ms per cycle, lazy placeholders fading in over 300ms when they enter the viewport, and button panels inverting with the transform and opacity timings in the motion table. Keep all copy fictional, all media as labelled placeholders, and all links as in-page or placeholder destinations. The page must work without any external fonts, images, scripts, or network requests, and must remain fully readable if animation is disabled.

## Verify

Check that the first viewport communicates reclaimed-beam furniture, that every section in this specification appears in order, and that no extra banner, modal, or widget has been added. Confirm the palette contains only the measured cream, ink, and grey, that corners are square, and that type is a single sans family with oversized display headings. Test the menu open and close by keyboard, the hero thumbnails, hover inversions on a hover-capable device, and the marquee pause under reduced motion. Resize through 390px, 768px, 1024px, 1200px, and 1600px widths and confirm no horizontal scrolling, no overlapping text, and generous tap targets on mobile. Finally, confirm every price, name, and sentence is fictional, every placeholder is labelled, and any contact detail uses a .example domain.
