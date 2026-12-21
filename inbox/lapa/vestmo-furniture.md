---
title: Vestmo
sourceUrl: https://matre.world/
siteType: E-commerce
author: tole
tags: furniture, heritage-design, editorial, cream-and-red, scroll-reveal
---

# Vestmo

## Role

You are a front-end developer building a one-page landing site for Vestmo, a fictional furniture company that revives and produces classic northern-European furniture designs alongside a small number of new pieces. The page is a single long scrolling document on a pale cream ground: a slim sticky header with a wordmark, a menu button, navigation, contact details and a language switch; a full-viewport hero where a giant VESTMO wordmark sits over split workshop-and-studio imagery with one short introductory line; a furniture collection of eight products, each with a large image panel, an oversized product name, a designer credit with year, and two text links; a short section about local production; a longer about section covering the company's founding, its first collection and its philosophy; a latest-news section with three dated items; and a dark footer with a slogan, contact details, social links, a language switch and a newsletter block. Build exactly that page and nothing beyond it: no shop grid with prices, no cart, no checkout, no product detail page, no designer biography page, no blog index, and no second marketing page. Product, designer, news and philosophy links are inert presentation; they point to in-page anchors or to addresses ending in .example and lead nowhere functional.

## Goal

The page should feel like a museum catalogue crossed with a workshop poster. The ground is warm pale cream, the text is near-black, and a strong signal red carries the giant wordmark at the top of the page, the section headings, the designer credits and the link arrows, so red reads as the company's voice rather than decoration. Product names are set enormous in a heavy condensed sans-serif, tight enough that a name can span most of the viewport width, while body copy and credits sit in an elegant old-style serif and small labels and navigation use a plain sans-serif. Imagery is large, calm and architectural: split panels in the hero, then one generous panel per product with plenty of cream space around it. Motion is quiet and measured. The page fades in on load over 500 ms. The wordmark's fill eases from red toward near-black over 450 ms as the reader scrolls and the header compacts, its padding easing over 500 ms. Text and footer blocks reveal on scroll over 350 ms, product cards over 500 ms, and lazy images fade in over 350 ms after a 50 ms delay. Link arrows answer hover by shifting colour, size and position over 350 ms. Nothing loops, nothing parallaxes, and nothing moves that the motion table does not name. Where a duration was not recorded, the element rests in its final readable state. Load nothing external, embed no real photography, and play no audio.

## Rules

- Use only the fictional names, products, designers, places and copy written in this prompt. The company is Vestmo, its first collection is the Fjellvik collection, and every designer, founder, partner and news venue named here is invented. Do not substitute real-world equivalents anywhere.
- Keep the palette to the seven measured colours listed in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills and hover states.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the menu opening, the language switch, or any accordion.
- Every link is inert presentation. Product, designer, news, philosophy, social and newsletter links point to in-page anchors or .example addresses; clicking them performs no navigation, purchase, signup or language change in this build.
- The newsletter block is a heading and a signup link only. There is no working form, no email validation and no confirmation state.
- Respect reduced-motion preferences: when reduced motion is requested, the load fade, scroll reveals, image fades and wordmark colour change are skipped and every element appears immediately in its final state; hover changes apply instantly.
- All contact details use .example addresses. The contact address is post@vestmo.example and the phone number shown is a clearly fictional placeholder.
- Media is placeholder only: labelled panels describing the intended photograph in words, never real photographs, logos, or imagery copied from anywhere. No video element is built, even though a moving product clip belongs to the concept; show a still placeholder panel instead.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale cream #f5f4e6: the page ground, the header ground, and the light text colour on the dark footer.
- Soft parchment #edecd8: slightly deeper cream for alternating section bands and placeholder panel fills.
- Near-black #0e0f10: body text, product names, the compact header wordmark, and the footer ground.
- Signal red #d92514: the hero wordmark at the top of the page, section headings, designer credits, link arrows, and small accent marks.
- Warm orange-red #ed6734: a secondary warm tone reserved for placeholder imagery accents and one news date treatment; use sparingly so red stays dominant.
- Warm grey #aaa39f: secondary labels, dates, hairline dividers, and quiet footer details.
- White #fff: the lightest placeholder highlights and text where cream would not separate from a panel.

Colour inside placeholder media is described in words on the label; panels themselves are filled only from the list above, mixing cream, parchment and warm grey at partial opacity for tonal variation rather than introducing a new hue. The hero's split imagery may suggest a warm orange-red workshop glow on one side and a cooler studio calm on the other, expressed through the orange-red and parchment tones with descriptive labels.

Typography by character only, never by name. Product names, the giant wordmark and section headings use a very heavy condensed sans-serif, set tight with short line-height, uppercase for the wordmark and product names. At desktop widths a product name may approach 160 px with line-height around 0.75, and the hero introductory line sits near 48 px with line-height around 1.16. Body copy, designer credits and longer paragraphs use an elegant old-style serif at a comfortable reading size, with the base size around 20 px. Navigation, labels, dates, buttons and footer small print use a small plain sans-serif. Product links are surprisingly large, in the same display register as the names but smaller, while product information lines pair a large serif credit with a small sans-serif label. Nothing is set in a monospace face anywhere on the page.

## Header

A slim sticky header sits at the top on the cream ground. At the left is the Vestmo wordmark, a short heavy condensed lockup in near-black once the page has scrolled, rendered as a link back to the top. Beside or below it, a menu button labelled "Menu" with a three-line hamburger mark; the button is presentational in this build and opens nothing. The navigation carries six text links in small plain sans-serif: "Products", "About us", "Designers & partners", "Retailers", "News & events" and "Contact", all inert anchors. A quiet top strip or header corner shows the contact email post@vestmo.example and a fictional phone number in warm grey small type. At the right edge a language switch offers "Norsk" and "English" as two inert text links, the current language in near-black and the other in warm grey. As the reader scrolls, the header compacts: its top and bottom padding ease over 500 ms ease and its background settles over 450 ms ease, and the wordmark fill eases from signal red to near-black over 450 ms ease. The header never gains a drop shadow; separation from the page is by ground colour and a hairline divider in warm grey at partial opacity.

## Hero

The hero fills the first viewport. Two imagery panels sit side by side, each half the width: the left labelled as a workshop scene with hands shaping steam-bent wood under warm light, the right labelled as a calm studio scene with a single chair against a plain wall. Overlaid across both panels, spanning nearly the full width, is the giant wordmark VESTMO in heavy condensed uppercase, filled signal red at the top of the page. Beneath or across the lower part of the hero, one short introductory line in large type reads: "Driven to shape our future design story". The line is the only sentence in the hero; there is no button, no scroll indicator and no badge. The hero imagery panels are still placeholders with descriptive labels; no video plays. On load the whole page, hero included, fades in from the plain cream ground over 500 ms, so the first impression is cream resolving into wordmark, panels and line. The wordmark is one element conceptually shared with the header: as scrolling begins it shrinks toward the header position and its fill eases to near-black over 450 ms ease, after which the compact header described above carries it.

## Furniture collection

A section heading in signal red condensed uppercase reads "Furniture collection". Below it, eight products are presented in a generous grid, each product occupying a large cell with substantial cream space around it. Every product shows, in order: a large image placeholder panel labelled with the intended photograph, the product name in enormous heavy condensed uppercase near-black, a designer credit line in serif giving the designer's name and the design year, and two text links, "View product" and "Read about the designer", each followed by a small right-pointing arrow in signal red. The eight fictional products, in order, are:

- Serpent Chair — by Anders Løken, 1974. A sculptural chair with an open spring-like frame; placeholder panel showing it against a plain studio wall.
- Drum Chair — by Ingrid Sætre, 1970. A low, wide lounge chair with a cylindrical cushion; placeholder panel in a warm interior.
- Drum Side Table — by Ingrid Sætre, 1970. A small round companion table; placeholder panel beside a reading chair.
- Harbour Sofa — by Tomas Brekke, 1979. A deep two-seat sofa with loose cushions; placeholder panel in a bright living room.
- Model 412 Chair — by Solveig Haug, 1964. A light dining chair in bent wood; placeholder panel at a plain table setting.
- Model 412 Sofa — by Solveig Haug, 1964. The two-seat sibling of the chair; placeholder panel against a panelled wall.
- Drum Sofa Table — by Ingrid Sætre, 1970. A longer, lower table for in front of a sofa; placeholder panel with books and a cup suggested in words.
- Pouffe — by Maren Vik, 2023. A soft round footstool, the one contemporary piece; placeholder panel on a woven rug.

Product names may wrap or scale with the viewport but must stay dominant; the credit line stays quiet serif beneath. As each card scrolls into view it reveals over 500 ms ease, rising slightly while fading from transparent to full opacity, and its image panel fades in over 350 ms ease-in after a 50 ms delay, so image and card settle together rather than snapping. Hovering a product link moves its arrow: the arrow's colour, size and horizontal position ease over 350 ms ease, giving a small forward nudge; the link text itself does not underline or change colour beyond that. The cards carry no prices, no stock labels, no badges and no quick-buy controls.

## Local production

A section heading in signal red condensed uppercase reads "Local production". Beneath it, two or three short serif paragraphs, paraphrased in spirit rather than quoted: the company is devoted to the design heritage of its home country and to keeping production close to home; every material is traced back to its origin, from timber stand to textile mill; and the makers who build each piece are named partners rather than anonymous factories. The section is text-led, with at most one wide placeholder panel labelled as a workshop interior with benches, clamps and stacked chair frames. Text blocks reveal on scroll over 350 ms, transform easing cubic-bezier(0.39, 0.575, 0.565, 1) and opacity easing cubic-bezier(0.47, 0, 0.745, 0.715), rising gently into place. No statistics, logos or certification marks appear in this section.

## About Vestmo

A section heading in signal red condensed uppercase reads "About Vestmo". The body is one substantial serif passage, again paraphrased: Vestmo was founded in 2022 by fictional founders Elin Vestmo-Aas and Jonas Bergli, with the aim of producing furniture of uncompromising quality, designed to be kept and loved for generations. The company honours a national craft tradition and works with the best local producers to develop both old and new design classics. Its first launch, the Fjellvik collection, gathers designs by Anders Løken, Solveig Haug and Tomas Brekke originating from a legendary fictional factory of the same name. A signature stripe pattern, developed by Elin with fictional textile designer Sara Nilsen at a fictional weaving mill, runs through the upholstery. The passage closes on the company's vision of connecting past, present and future through fully local production. A single text link, "Read more", with a red arrow, points inertly toward a philosophy page that is not built. The section may sit on the slightly deeper parchment band to separate it from the collection above, with the same 350 ms scroll reveal on its text blocks.

## Latest news

A section heading in signal red condensed uppercase reads "Latest news". Below it, three news items in a row on desktop, each with a placeholder image panel, a date in warm grey small sans-serif, a title in large condensed type, and a "Read more" link with a red arrow. The three fictional items are:

- 25.10.26 — "Design Salon // Northlight Hall", a placeholder panel showing chairs arranged in a gallery.
- 24.09.26 — "Our Partners: Fjell Stone Works", a placeholder panel showing cut stone slabs in a yard.
- 07.09.26 — "Harbour Design Festival 2026", a placeholder panel showing an outdoor exhibition stand.

Beneath the three items, a single link "See all articles" with a red arrow, inert. News titles are set large enough to feel editorial rather than list-like, approaching the display register of the product names at a smaller scale. Each item reveals on scroll with the same 350 ms transform and opacity easing as the other text blocks, and its image fades in over 350 ms ease-in after 50 ms. There is no category filter, no search and no pagination.

## Footer

The footer is a dark near-black band with cream text. Its slogan line, set large, reads "Created for life". Below, contact details for the fictional company: "Vestmo Furniture AS", the email post@vestmo.example and a fictional phone number, in small sans-serif. Social links labelled "Instagram" and "LinkedIn" appear as inert text links. The language switch repeats: "Norsk" and "English", inert, current language in cream and the other in warm grey. A newsletter block carries the heading "Newsletter" and one signup link, "Get updates", with a red arrow; there is no input field and no working signup. A quiet credit line reads "Made by Studio Fjell" in warm grey, beside a "Privacy Policy" link and a copyright line with the year 2025. Footer blocks — logo, slogan, contact, follow, information, language, newsletter, credits, privacy and copyright — each reveal on scroll over 350 ms with the same transform and opacity easings as the body text blocks, so the footer assembles gently as it enters view rather than appearing all at once. The footer contains no sitemap columns beyond the items named, no payment marks and no award badges.

## §8A Motion Table

Rendered capture evidence: desktop 130 started transitions (141 events including cancellations), mobile 116 started transitions (133 events including cancellations). Durations below are the rendered values where capture recorded them; stylesheet-measured values agree with them.

| # | Animation | Trigger | Element | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| 1 | Page load fade-in | On load | Page sections | 500 ms | not recorded | not recorded |
| 2 | Wordmark fill change | Scroll | Header/hero wordmark letterforms | 450 ms | not recorded | ease |
| 3 | Header compaction | Scroll | Header top and bottom padding | 500 ms | not recorded | ease |
| 4 | Header background settle | Scroll | Header background colour | 450 ms (250 ms in the compact state) | not recorded | ease |
| 5 | Text block scroll reveal | Scroll | Section text blocks | 350 ms | not recorded | transform cubic-bezier(0.39, 0.575, 0.565, 1); opacity cubic-bezier(0.47, 0, 0.745, 0.715) |
| 6 | Footer block scroll reveal | Scroll | Footer logo, slogan, contact, follow, information, language, newsletter, credits, privacy, copyright blocks | 350 ms | not recorded | transform cubic-bezier(0.39, 0.575, 0.565, 1); opacity cubic-bezier(0.47, 0, 0.745, 0.715) |
| 7 | Product card reveal | Scroll | Product cards | 500 ms | not recorded | ease |
| 8 | Lazy image fade-in | Scroll / image load | Product and news image panels | 350 ms | 50 ms | ease-in |
| 9 | Link arrow hover | Hover | Arrow beside product, news and read-more links (colour, size, position) | 350 ms | not recorded | ease |
| 10 | Link colour hover | Hover | Text links | 350 ms | not recorded | ease |
| 11 | Menu button hover | Hover | Menu button and hamburger mark | not recorded | not recorded | not recorded |
| 12 | Menu opening | Click | Navigation panel | not recorded | not recorded | not recorded |
| 13 | Language switch | Click | Norsk / English links | not recorded | not recorded | not recorded |
| 14 | Newsletter signup | Click | Footer signup link | not recorded | not recorded | not recorded |

Nothing loops. No parallax, scroll-jacking, marquee or ambient animation exists on the page. Elements whose timing is not recorded change state plainly or rest in their final state; do not invent durations for them.

## Responsive

Rendered capture covered a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and the same transition set fired at both sizes, so the motion table applies unchanged on narrow screens. Measured stylesheet breakpoints sit near 480, 768, 1024, 1200, 1440 and 1920 px; use them as sensible thresholds rather than claiming pixel-perfect behaviour at each. On narrow screens the layout stacks in the same order: header with wordmark, menu button and language switch, navigation collapsing behind the menu button; hero panels stacking or cropping so the giant wordmark still spans the width and the introductory line wraps beneath it; the eight products in a single column, names scaling down but staying dominant; local production and about text full width; the three news items stacked; and the footer blocks in one column with the slogan first. Type scales down on mobile but keeps its character: heavy condensed display type, old-style serif body, small plain sans-serif labels. Nothing visible on desktop is hidden on mobile, no section changes order, and nothing scrolls horizontally at 390 px. Corner radii, where used on panels, stay within the measured family of small radii around 6 to 30 px.

## What does not exist

There is no shop, cart, checkout, account system or pricing anywhere on the page. There are no product detail pages, designer biography pages, philosophy page, news article pages or retailer finder in this build; every such link is inert. There is no working menu panel, language switch or newsletter signup, and no form of any kind. There is no video element, no canvas, no embedded frame and no real photography; every image is a labelled placeholder panel. There is no loader beyond the 500 ms load fade, no intro gate, no scroll-jacking, no parallax, no marquee and no looping animation. There is no consent or cookie banner, no newsletter popup, no chat widget and no award badge. There are no testimonials, ratings, stock indicators, discount labels or press logos. No audio plays at any point.

## Build

Build one self-contained page with no external requests: no webfonts, no scripts from a network, no images. Use a heavy condensed sans-serif stack for the wordmark, headings and product names, an old-style serif stack for body copy and credits, and a plain sans-serif stack for labels and navigation, all from system fonts. Lay the hero out as two half-width placeholder panels with the giant wordmark overlaid, and the collection as a spacious grid of eight product cells. Implement the load fade as a 500 ms opacity transition on the page sections once the page is ready. Implement scroll reveals with an intersection observer: text and footer blocks transition transform and opacity over 350 ms with the two cubic-bezier easings tabled above, product cards over 500 ms ease, and image panels fade in over 350 ms ease-in with a 50 ms delay. Implement the header compaction and wordmark fill change on scroll with the 500 ms padding, 450 ms background and 450 ms fill easings tabled above. Implement link arrow hover as a 350 ms ease transition on colour, size and horizontal position. Under reduced-motion preferences, skip every reveal and fade and render final states immediately. Every colour on the page, including placeholder fills, comes from the seven-value palette and nowhere else. All links point to in-page anchors or .example addresses, and the only email shown is post@vestmo.example.

## Verify

Check the finished page against this list. The wordmark, company, products, designers, founders, partners and news venues are the fictional ones throughout, with no real-world brand, product or person named anywhere. The hero shows split placeholder panels, the giant red wordmark and the single introductory line, and the page fades in over 500 ms on load. Scrolling compacts the header over 500 ms while the wordmark fill eases to near-black over 450 ms. The collection shows eight products in the specified order, each with placeholder panel, oversized name, serif designer credit with year, and two arrow links; cards reveal over 500 ms and images fade over 350 ms after 50 ms. Text and footer blocks reveal over 350 ms with the tabled cubic-bezier easings, and link arrows answer hover over 350 ms. Local production, about and latest-news sections appear in order with the specified headings, three dated news items and inert read-more links. The dark footer carries the slogan, contact details, social links, language switch, newsletter heading with signup link, studio credit, privacy link and 2025 copyright. At 390 px wide nothing scrolls horizontally and sections stack in order; at 1440 px the catalogue layout holds. Every hex value in the code appears in the palette section, and there are no more than seven. There is no banner of any kind, no external request, no form and no audio.
