---
title: Aurelia Lume Lighting
sourceUrl: https://louispoulsen.com
siteType: E-commerce
author: tole
tags: lighting, e-commerce, editorial, product-grid, minimal
category: Home & Lighting
style: Minimal editorial commerce
---

# Aurelia Lume Lighting

## Role

You are a front-end developer building a single-page e-commerce homepage for Aurelia Lume, a fictional maker of sculptural designer lamps: pendants, floor lamps, table lamps, wall lamps, portable cordless lamps and outdoor lighting. The page is a calm, gallery-like storefront. It opens with a slim seasonal gift announcement bar and a quiet white header, then moves straight into a wide horizontal rail of product cards with names and starting prices, followed by three large editorial story modules, a social-community strip, a six-tile category index, a newsletter invitation, and a deep multi-column footer. There is no conventional centred hero headline block; the products themselves, shown large against pale studio grounds, carry the first screen.

Everything on the page is fictional copy supplied in this prompt. Photography is represented by clearly labelled placeholder panels that describe the intended image; do not embed, hotlink or generate real product photography. Add nothing beyond this specification: no cart drawer, no checkout, no account pages, no search results page, no filters, no testimonials, no ratings, no blog index and no second page. Navigation, product, category and footer links are inert destinations on the fictional domain given in the rules.

## Goal

One self-contained page that feels like a printed lighting catalogue that happens to be shoppable: white and very light grey grounds, black type, hairline rules, generous white space, and product imagery doing all of the colour work. Prices sit quietly under product names in small type; small flags such as "New colours" appear as plain text, never as loud badges. Editorial modules alternate image and text at large scale with short, confident headlines. Motion is restrained and measured: hovers and controls settle in 100–200 ms, panels and image reveals run 300–500 ms on a soft custom ease, and one large image treatment travels over 800 ms. Where a duration is not recorded in the motion table, do not invent one. Load nothing external and play no audio.

## Rules

- Use only the fictional brand name, product names and copy written in this prompt. Do not substitute any real brand, designer, product line, collection name or contact detail anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills or focus rings; derive tints only by opacity over those colours.
- Type is described by character only. Do not name or load any proprietary typeface; use a generic neutral grotesque sans stack for body and interface text and a light, high-contrast display serif character for large editorial headlines.
- Motion must follow the motion table in §8A, whose timings come from rendered capture in both viewports and from measured stylesheet transitions. Anything not listed there is not recorded and must rest settled — no invented parallax, marquees, counters or scroll-jacking.
- Respect reduced-motion preferences: when reduced motion is requested, show every module settled and fully readable at once, with reveals and travel removed and hover changes applied instantly.
- All links point to in-page anchors or to addresses ending in .example, for example https://aurelia-lume.example/products and hello@aurelia-lume.example. Never use a real domain.
- Media is labelled placeholder boxes only. Each placeholder states the intended subject, framing and ground colour in small centred text.
- Do not include any cookie banner, consent dialog, newsletter pop-up, discount modal, chat widget or age gate. The newsletter invitation is an ordinary in-page section near the footer, nothing more.
- Prices are shown as plain starting prices with the word "From" where the copy below says so. No strikethrough pricing, no percentage-off claims, no countdown timers.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- `#fff` — page ground, header ground, card ground.
- `#f6f6f6` — pale studio ground behind product placeholders, alternating section wash, footer-adjacent panels.
- `#000` — primary text, wordmark, rules at full strength, button fills.
- `#1a1a1a` — near-black secondary text and dark editorial panel ground.
- `#727272` — muted captions, prices, footer secondary links, placeholder labels.
- `#c83333` — restrained accent red, used sparingly for small flags, the seasonal gift bar emphasis and error or sale text only.
- `#cd8e97` — dusty rose, used only inside one editorial placeholder description and as a soft tint field behind the portable-lamp story; never for text.

No other hex values may appear. Hairlines are black at low opacity over white or light grey. Shadows, where needed, are black at low opacity with a large soft blur; the page is essentially flat.

Type character: interface and body text is a neutral, even-coloured grotesque sans with modest x-height, set small and quiet — navigation and captions around 12–14 px, body copy around 15–17 px with relaxed line height. Product names are regular weight, never bold. Large editorial headlines use a light display serif character with fine hairlines and generous letter spacing, set large with tight leading, sentence case, left aligned. The wordmark is small uppercase sans with wide tracking. Eyebrow labels are uppercase sans, 11–12 px, widely tracked, in muted grey or black. Buttons are small uppercase sans labels inside rectangular black or outlined fields with square corners; nothing on the page has pill-shaped buttons or heavily rounded cards. Corner radius is effectively zero except on tiny circular icon buttons.

Layout rhythm: a wide container with slim side margins on desktop, content running close to the viewport edges. Sections are separated by white space and occasional hairlines rather than coloured bands, except for the pale grey washes noted above. The product rail and category index are the only grid-like structures; editorial modules are two-column splits that stack on narrow screens.

## §2 Announcement bar and header

At the very top, a slim full-width announcement bar on white with a hairline beneath it carries one centred line of small text: "From 8–31 December, receive a gift with your purchase. Orders above $1,200 include a small portable lamp in selected colours, orders above $2,400 include the larger portable, and orders above $5,000 include a rose-tinted table lamp." followed by an underlined "Shop now" link. On narrow screens the line wraps to two or three lines and remains fully readable; it is never truncated and has no close button.

Below it, the header is a white bar with three zones. Left: the wordmark "AURELIA LUME" in tracked uppercase, linking to the top of the page. Centre: primary navigation in small regular sans — Products, Explore, Guides & Inspiration, About, Trade. Right: quiet utility links — "Sign up for trade", "Toolbox", a search icon button, an account icon button and a bag icon button, drawn as simple line icons with text labels available to assistive technology. A second, smaller row or a right-aligned locale label reads "United States". The header is sticky in feel but visually flat: white ground, hairline bottom rule, no shadow. Hovering a navigation item underlines it or darkens it from grey to black over the measured hover timing in §8A. On mobile the centre navigation collapses behind a "Menu" button at the right; the wordmark stays left, search and bag icons remain visible, and the opened menu is a plain white panel listing Products, Explore, Guides & Inspiration, About and Trade in large left-aligned rows with hairlines between them, plus "Go to Toolbox" and the locale label at the foot of the panel.

Skip links for main content and search exist for keyboard users and appear only on focus; they are not part of the visual design.

## §3 Product rail

Immediately under the header, a full-bleed horizontal rail of product cards runs edge to edge. Each card is a tall pale-grey placeholder panel (portrait-leaning, roughly 4:5) labelled with the intended studio shot, for example "[Placeholder: layered-shade pendant in white, centred on pale grey studio ground, soft shadow beneath]". Beneath each panel, left aligned in small type: an optional plain-text flag such as "New colours" or "New" in muted grey or accent red, the product name in regular black sans, and the price line in grey, for example "From $990". Cards are separated by narrow white gutters; there are no borders, shadows or rounded corners. The rail scrolls horizontally with hidden scrollbars and can also be advanced by dragging; a thin progress hairline under the rail shows position. Fifteen products appear in this order, with these fictional names, flags and starting prices:

1. Halo Stack Pendant — From $990
2. Bell Dome 250 Portable Lamp — From $515
3. Tier Table Lamp 3/2 — flag "New colours" — From $1,110
4. Bell Dome 160 Portable Lamp — From $285
5. Bell Dome Floor Lamp — From $1,010
6. Orbit Globe Pendant — From $4,495
7. Petal Crown Pendant — From $17,490
8. Arch Portable Lamp collaboration edition — $730 (no "From")
9. Halo 1/1 Portable Lamp — flag "New" — From $1,120
10. Tier Floor Lamp — From $2,585
11. Halo 80 Portable Lamp — From $685
12. Tier Table Lamp 2/1 — flag "New colours" — From $825
13. Arch Pendant — From $690
14. Tier Pendant 3/2 — From $1,230
15. Arch Portable Lamp — From $730

On desktop roughly four to five cards are visible at once with the next card cropped at the right edge to invite scrolling. On mobile roughly one and a half cards show. Hovering a card on desktop gently scales or cross-fades its placeholder treatment and underlines the product name, using the timings in §8A; the price never moves. No quick-add buttons, colour swatches or ratings appear on the cards.

## §4 Editorial story modules

Three large editorial modules follow, each a two-column split with a big placeholder image on one side and text on the other, alternating sides, with generous vertical padding and no card borders.

Module one celebrates a design centenary. Headline in light display serif: "100 years of a design icon". Body copy, two short lines: "What better way to celebrate than by relaunching a favourite floor lamp in its original colours." Two placeholder panels sit side by side or stacked within the image column: one labelled "[Placeholder: floor lamp in glossy chrome red before red geometric artwork]", the other "[Placeholder: floor lamp in chrome yellow beside a patterned armchair]". A single underlined text link reads "Explore the originals".

Module two introduces new colourways. Headline: "New colours, made to last". Body: "Two table lamps enriched with timeless colours — deep blue and glossy burgundy, each with illuminated opal glass shades." Placeholders: "[Placeholder: table lamp in deep blue with glowing opal shades against a dark blue ground]" and "[Placeholder: table lamp in glossy burgundy with glowing opal shades beside a mirrored pedestal]". Two underlined links: "Explore the 2/1 table lamp" and "Explore the 3/2 table lamp".

Module three introduces a small cordless lamp. Headline: "A light beyond". Body: "Introducing the new Halo 1/1 Portable Lamp. A petite cordless icon that takes exceptional lighting above and beyond." Placeholder: "[Placeholder: chrome portable lamp glowing on a wooden tray beside a light-coloured sofa while someone reads]". The dusty-rose tint field may sit behind this module's text column. One underlined link: "Discover the portable".

Headlines are sentence case, left aligned, and never centred. Body copy stays under three lines on desktop. Links are black, underlined, small sans, with an arrow-free treatment; hover shifts them to muted grey.

## §5 Social community strip

A centred, quiet strip on white: eyebrow or headline in display serif reading "@aurelia.lume", one line of body copy — "Be inspired or be an inspiration to others. Get the chance to be featured by using @aurelia.lume" — and an uppercase underlined link "SEE MORE". Beneath or beside the text, a row of four to six square placeholder tiles labelled "[Placeholder: customer interior with sculptural lamp, warm evening light]" with slight variation in the labels (reading corner, dining table, hallway, studio desk). Tiles have square corners and narrow gutters. No follower counts, no platform logos drawn in colour, no embedded feed.

## §6 Category index

A section headed "Explore Our Categories" in display serif, left aligned, followed by a grid of six category tiles in three columns on desktop and two on mobile. Each tile is a pale-grey placeholder panel labelled for its category, with the category name beneath in small black sans and a subtle arrow or underline on hover. The six categories, in order: Pendants & ceiling lamps; Floor lamps; Table lamps; Wall lamps; Outdoor lighting; Spare parts. Placeholder labels describe a representative product on a pale ground, for example "[Placeholder: pendant lamp over a dining table, pale ground]". Tiles are links to fictional category addresses such as https://aurelia-lume.example/categories/pendants. No product counts are shown.

## §7 Newsletter and footer

The newsletter section sits on the pale grey wash. Headline: "The Aurelia Lume community". Sub-headline or eyebrow: "Sign up to our newsletter". Body: "Become a part of our design community. Sign up to receive the latest news and inspiration." A single email field with a square-cornered outline and a black rectangular button labelled "Sign up now" sits beneath; on submit it shows a plain inline confirmation line, "Thank you — please check your inbox to confirm." No pop-up, no discount promise, no pre-ticked boxes. The form address, if shown anywhere, is hello@aurelia-lume.example.

The footer is white with a hairline top rule, headed by a small "Explore further" label, then four link columns. Column one, "Customer service": Contact; Frequently asked questions; Delivery; Returns; Warranty; Lighting guide; Register product; Terms. Column two, "About us": About us; Working with us; Press; Guides & Inspiration; Annual reports; Sustainability; Our policies. Column three, "For professionals": Professional Login; Trade; Outdoor finish options; Cut sheets & Downloads; Agents. Column four carries the locale label "United States", a row of small monochrome social icon placeholders (labelled Facebook, Instagram, LinkedIn, Pinterest, YouTube as text or simple line icons), and a row of payment marks rendered as small grey text labels: Visa, Mastercard, AMEX, Apple Pay, Maestro. A final legal row in muted grey small type lists: Grounding Page; US Privacy Policy; Cookie policy; Privacy Rights; Accessibility statement. Footer links are grey, turning black on hover. On mobile the columns stack in the same order with hairlines between groups; nothing is hidden behind accordions except, optionally, the link lists themselves, which must remain reachable by keyboard.

## §8A Motion Table

Evidence priority: rendered capture in both a wide (1440×900) and a narrow (390×844) viewport first, then measured stylesheet transitions and keyframes, then script literals. Timings below are only those actually observed or measured; anything else is not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll into view / load | Editorial text containers and image masks | Fade in while rising from a 10% downward offset to rest, fill forwards | 500 ms | cubic-bezier(0.73, 0, 0.42, 1) |
| Scroll into view | Editorial and grid blocks | Plain opacity fade-in, fill forwards | 500 ms | cubic-bezier(0.73, 0, 0.42, 1) |
| Load / scroll | Product card images in the rail | Opacity fade-in of each square product image | 300 ms | ease-in |
| Scroll into view | Social community tiles | Combined transform and opacity settle | 500 ms | ease-in-out |
| Hover | Animated call-to-action icon | Small transform shift of the icon | 150 ms | ease |
| Hover | Navigation and footer links | Underline / border-bottom colour change | 150 ms | ease |
| Hover | Header and control surfaces | Background-colour change | 100 ms | ease-in-out |
| Hover / state change | Header navigation surface | Colour change between light and dark states | 600 ms | cubic-bezier(0.73, 0, 0.42, 1) |
| Open / close | Search and navigation panels (desktop) | Height expansion with opacity | 400 ms height, 300 ms opacity | cubic-bezier(0.73, 0, 0.42, 1) |
| Open / close | Navigation / search container (mobile) | Height expansion | 900 ms | cubic-bezier(0.73, 0, 0.42, 1) |
| Scroll / reveal | Large editorial image treatment | Transform travel | 800 ms | cubic-bezier(0.73, 0, 0.42, 1); a mobile variant at 800 ms uses cubic-bezier(0.32, 0.24, 0.15, 1) |
| Hover | Generic controls and cards | All-property settle (measured stylesheet rule) | 200 ms | ease-in-out where specified |
| Hover | Background and text colour pairs | Background and colour cross-fade (measured stylesheet rule) | 500 ms | not recorded |
| Reveal | Search-result style image mask | Clip-path polygon sweep from bottom edge to full frame (measured keyframes) | 500 ms | linear |

Not recorded: product-rail drag momentum and snap timing, rail arrow advance duration, menu-panel item stagger, newsletter submit transition, announcement-bar behaviour on scroll, and any parallax. Do not invent values for these; leave them settled or instantaneous. Loader, spinner and consent-widget animations are excluded from this specification entirely and must not be built.

## Responsive

Desktop behaviour is proven at a wide viewport around 1440 px: announcement bar on one line, full centre navigation, four to five product cards visible in the rail, editorial modules as two-column splits, category grid in three columns, footer in four columns. Mobile behaviour is proven at a narrow viewport around 390 px: announcement text wraps, navigation collapses behind a Menu button, the rail shows about one and a half cards, editorial modules stack image above text, the category grid drops to two columns, the newsletter field and button stack full width, and footer columns stack. Breakpoints in the measured styles cluster around 760 px and 1024–1025 px, with a further wide adjustment near 1500 px; use those neighbourhoods rather than inventing a dense breakpoint ladder. Type scales down modestly on mobile; headlines remain left aligned and never overflow. Touch targets for icon buttons and menu rows are at least 44 px tall on mobile. The rail must remain swipeable with momentum and must not trap vertical page scroll. Intermediate widths between the two proven viewports are not separately verified; interpolate using the breakpoint neighbourhoods above.

## What does not exist

No cookie or consent banner, no newsletter or discount pop-up, no chat widget, no age gate, no cart drawer or checkout, no account dashboard, no search results page, no filters or sorting controls, no product detail page, no reviews or ratings, no testimonial carousel, no blog or article index, no video hero, no autoplay media, no audio, no countdown timer, no strikethrough sale pricing, no colour-swatch selectors on cards, no quick-add buttons, no loyalty programme panel, and no second page of any kind. If an element is not described in this specification, it does not exist in the build.

## Build

Build one self-contained page with semantic landmarks: header, nav, main, section elements with accessible names, and footer. Use the seven measured hex values only, square corners, hairline rules and labelled placeholder panels for every image. The product rail is a horizontally scrollable region with keyboard-focusable cards and a progress hairline; editorial modules alternate image and text columns; the category grid, newsletter form and footer follow the sections above. All links use in-page anchors or .example addresses. Icons are simple inline line drawings. Nothing is loaded from a network: no external fonts, images, scripts or stylesheets. Motion follows §8A exactly, honours reduced-motion preferences, and every interactive element has a visible focus state using black outline offset from the element.

## Verify

Check the finished page against this specification: announcement bar and header with wordmark, five navigation items, utility links and locale label; fifteen product cards in the stated order with flags and starting prices; three editorial modules with the stated headlines, copy, placeholder labels and links; the social strip with handle, copy and SEE MORE link; six category tiles in order; newsletter section with email field, Sign up now button and inline confirmation; footer with Explore further, the three link columns, locale, social and payment labels, and the legal row. Confirm only the seven measured hex values appear, no real brand or product names appear anywhere, every link ends in .example or is an in-page anchor, every image is a labelled placeholder, no banner or pop-up exists, motion matches §8A with nothing invented, reduced motion settles the page instantly, and the layout holds at both wide and narrow viewports without horizontal page scroll.
