---
title: Terraforma — Outdoor Furniture and Signage Built to Last a Lifetime
sourceUrl: https://floema.com/
siteType: Business & Services
author: agot
tags: urban furniture, signage catalogue, warm ivory palette, smooth scroll, collection grid
---

# Terraforma — Outdoor Furniture and Signage Built to Last a Lifetime

## Role

You are a front-end developer recreating the homepage of a fictional manufacturer called Terraforma, a maker of outdoor furniture, signage, and equipment for public spaces, presented as a calm editorial catalogue. Every brand, collection name, product, place, person, count, and link in this specification is fictional placeholder content invented for the build, and all copy is written in English for the replica. Reproduce the warm ivory palette, the twenty-four-column grid, the fluid type scale, the collection index, and the measured motion exactly as specified, using labelled media placeholders wherever photography, catalogue covers, or product imagery would sit. Do not copy any real company name, logo, photograph, product name, address, or copy from elsewhere.

## Goal

Build one long, quiet, image-led homepage, roughly fifteen thousand seven hundred pixels of scroll at desktop width, that presents five product collections, a manifesto statement, recent news, recent products, a sustainability argument, and a newsletter invitation above a detailed footer. The page opens with a large two-line statement headline over floating collection imagery and a bobbing scroll label, then lists the five collections as full-width rows with index numbers, counts, and explore buttons. Below that, an about statement pairs a quotation with a landscape placeholder, a news and products section shows recent items, a dark sustainability band argues for durability, and a community section invites an email subscription. Motion is smooth and unhurried: the page glides on a smoothed scroll, headings and images reveal with long expo easings, collection rows answer the pointer with half-second colour and transform transitions, and a leaf-shadow overlay drifts almost imperceptibly over one image. The page must remain fully readable with animation disabled and must never trap content behind a reveal.

## Rules

- Use only the fictional company, collections, products, places, counts, and links written in this prompt.
- Treat every photograph, catalogue cover, product shot, and map as a labelled media placeholder with a descriptive caption and a warm gradient or pattern fill; never hotlink real artwork.
- Write all copy in English, in a measured editorial voice, even where the layout suggests a catalogue; collection counts are illustrative placeholder figures.
- Write any monetary amount in words, never with currency symbols or abbreviations; this page needs no prices at all.
- Keep the twenty-four-column grid and its fluid margins at every width; content aligns to grid columns rather than to arbitrary offsets.
- Make collection rows, explore buttons, and news items real links with accessible names and visible focus states.
- Respect reduced-motion preferences for the smoothed scroll, every reveal, the bobbing scroll label, the leaf-shadow drift, and all hover transitions.
- Do not add a shop checkout, account area, search overlay, cookie banner, or chat widget; a wishlist or interest list may be referenced in copy but not built.
- Contact actions may use fictional addresses at terraforma.example inside a sentence or button label, and such an address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. The page ground is bright ivory #F2EFEA, with lighter ivory steps #F9F8F6 and #EBE7DF, deeper ivory #E4DED3, and a warm creme #F4EFD7 for highlighted panels. Ink is stone brown #241F21, with secondary browns #524945, #7A716D, #988F8B, #C3BCBB, and #E2DEDE for hairlines and muted labels. Each collection owns an accent: urban coral #F76C46, nature kraft #C6AF88, recycled-plastic vista blue #85A1C5, golf celadon #BACFA3, and a deep forest green #042D2B for the sustainability band. A flour yellow #E9E778 marks small highlights and the selection colour, and a signal red #FF004D is reserved for tiny status markers only. Text selection inverts to white on ink. Body text is ink on ivory; the dark band reverses to ivory text on forest green; collection rows rest on ivory and warm toward creme or their accent tint on hover.

Typography uses one variable grotesque family throughout, with tight minus 0.04em letter spacing on headings and a medium weight for emphasis. The hero statement is fluid from 80px to 120px with a line height of 1.0. Section statements run from 32px to 64px at 1.05 line height, large card headings from 30px to 56px, medium headings from 28px to 48px, small headings from 28px to 40px, and compact headings from 22px to 32px, each fluid with viewport width. Body copy is fluid from 14px to 16px, large body copy from 16px to 20px, and small labels from 12px to 16px, often uppercase with wide tracking for eyebrows, index numbers, and the scroll label. Numerals in counts and indexes use the same family at heading sizes so the catalogue reads as one system.

## §2 Grid and header

Layout sits on a twenty-four-column grid with a fluid gap clamped between 14px and 28px and fluid side margins clamped between 16px and 36px; the content width is the viewport minus twice the margin. Sections align their blocks to column spans, for example the hero statement spanning fourteen columns on extra-wide screens and twenty-two on small screens. Overscroll behaviour is contained so the page does not rubber-band. The header is minimal: the wordmark placeholder at the left, a compact navigation of Products, About, Sustainability, Journal, and Recruitment, a language indicator, and an interest-list button at the right showing a small count badge. On small screens the navigation collapses behind a menu button that opens a full-screen ivory panel with the same links at large heading size, staggered in on open. The header ground is transparent over the hero and settles to ivory with a hairline once the page scrolls.

## §3 Hero

The hero fills the first viewport. A small eyebrow line reads Made to last, and the statement headline reads Spaces designed for living, and built to last a lifetime, set across two lines in the largest fluid size, left-aligned to the grid. Around and behind the headline float several collection image placeholders at different grid positions and scales: a city square with planters, an information panel in recycled material, a boardwalk through woodland, and a directional totem, each captioned as a fictional project photograph. A thin progress line runs beneath the headline block, filling as the hero scrolls away. At the lower left, a small uppercase scroll label reads Scroll to explore with a downward arrow, bobbing gently as specified in the motion table. The hero imagery drifts at slightly different rates as the page scrolls, a restrained parallax of a few percent, and settles still under reduced-motion preferences.

## §4 The five collections

Below the hero, the collections index lists five collections as full-width rows separated by hairlines. Each row carries a small index number, the collection name at large heading size, a count in parentheses, a thumbnail placeholder, and an explore button labelled Explore with an arrow. The fictional collections, in order, are Urban with fifty-one pieces, Nature with forty-seven, ReCycle with seventy-three, Golf with sixty-three, and Details with none yet, its count shown as a double zero to signal a forthcoming range. Each row also offers a catalogue download action labelled Download catalogue, presented as a quiet text button. On hover, the row ground warms toward creme, the thumbnail scales slightly, and the explore button slides its arrow and fills with the collection accent, all on the half-second expo transition. Featured tiles within the index use two shapes, a square tile and a horizontal tile, whose grounds transition to their accent tint on hover. On small screens each row stacks: name and count first, thumbnail full width, then the explore and catalogue actions in a row.

## §5 Manifesto and about

The about section opens with a small line giving the fictional founding year, then a statement at section size reading that the team goes beyond the expected with dedication and expertise, and that every project is an opportunity to do more for the environment and to amplify the message. A large quotation follows, set at medium heading size, believing in urban furniture with design, comfort, and a positive impact on the planet, attributed to a fictional founder name. Beside the quotation sits a wide landscape placeholder captioned as a fictional island nature reserve. Three short principle lines follow in a row, each with a small index: combining functionality, precision, and durability; keeping technical and aesthetic aspects unchanged over time; and accompanying the whole process through to final execution. A paragraph explains that the company creates sustainable signage and equipment, designed to last and easy to maintain, made from ecological raw materials that integrate naturally into the landscape, and that its products value public space for the communities who use them. One image in this section carries a soft leaf-shadow overlay placeholder that drifts slowly, as specified in the motion table.

## §6 News and recent products

A recent-news block, introduced by an uppercase label with a downward arrow, shows two story cards: a fictional trail project and a fictional national woodland project, each with an image placeholder, a title at compact heading size, and a quiet date line written in words. A recent-products block follows with the same label treatment, showing two product cards: a sun lounger and a premium recycling point, each with a product placeholder, its name, its collection tag, and an explore-sizes action. Product cards reveal a second placeholder angle on hover through a cross-fade, and an add-to-interest-list button appears at the card foot. Below the cards, a size explorer strip invites the reader to explore sizes, presenting the five collection names with their counts again as a compact index that links back to the collections section.

## §7 Sustainability band and community

A full-width band on deep forest green carries the heading Made to last, designed to endure, in ivory at section size, with supporting copy about repairable construction, replaceable parts, and materials chosen to weather gracefully. Three small statistics, written in words, summarise service life, recycled content, and maintenance intervals as illustrative placeholders. The band imagery is a single wide placeholder of a workshop scene, captioned as a fictional production hall, with the leaf-shadow drift overlay reused at low opacity.

The community section invites the reader to join the community, with one email field and a Send button, and a consent line noting that submitting an email means agreeing to the privacy policy, linked in the sentence. The field is a hairline-underlined input on ivory with a small uppercase label; on submit, the form is replaced in place by a thank-you line, with no network call. Validation is gentle: an empty or malformed address shakes nothing and simply underlines the field in signal red with a short hint.

## §8 Footer

The footer sits on ivory with a hairline above it and is organised as an address block and a link block. The address block lists three fictional locations in words: a head office, a production site, and a neighbouring-country office, each with a placeholder street address, a fictional email address at terraforma.example inside the line and never as its final token, and a telephone number written as a placeholder. The link block lists Products, About, Sustainability, Journal, and Recruitment, then a legal row with complaints book, privacy policy, terms and conditions, general conditions of sale, whistleblowing channel, management-system policy, and cookie policy, each as a quiet small link. A final row carries the wordmark placeholder, a line crediting a fictional design studio, and a back-to-top action. Footer text is small label size in secondary brown, darkening to ink on hover with the standard half-second colour transition.

## §8A Motion Table

Motion is specified in trust order: rendered capture first, stylesheet measurement second, script literals third. The page is driven by a smoothed-scroll library and a scroll-triggered animation library, so most reveals run on the animation frame loop rather than as stylesheet animations; their durations and easings below come from script literals, while the stylesheet transitions and the two stylesheet animations were confirmed in rendered capture. The standard stylesheet transition is half a second on an expo-out curve, cubic-bezier(0.19, 1, 0.22, 1), applied through shared duration and easing tokens.

| # | Element and trigger | From to | Duration and delay | Easing | Source |
|---|---|---|---|---|---|
| 1 | Scroll label in the hero, continuous | Translates from 3px above rest to 3px below and back, opacity 0.8 to 1 to 0.8 | 2000ms, infinite | linear | Rendered capture |
| 2 | Explore button in collection rows, on hover and focus | Transform and opacity of the button and its arrow slide and settle | 500ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Rendered transition |
| 3 | Featured square and horizontal tiles, on hover | Background colour warms to the collection accent tint | 500ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Rendered transition |
| 4 | Links, rows, and controls generally, on hover | Colour, background, border, transform, and opacity per element | 500ms standard, 300ms for small controls, 700ms for large surfaces | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet tokens |
| 5 | Springy badges and chips, on hover | Scale and settle with overshoot | 500ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) or cubic-bezier(0.34, 1.56, 0.64, 1) | Stylesheet |
| 6 | Hero headline lines, on load | Rise and fade in line by line | 800ms to 1300ms, stagger 60ms to 100ms | expo.out | Script literals |
| 7 | Section headings and statement text, on scroll into view | Rise 24px to 40px and fade to rest | 600ms to 800ms, stagger 40ms to 60ms | expo.out or circ.out | Script literals |
| 8 | Collection rows and cards, on scroll into view | Fade and rise, thumbnails settling from a slight scale | 700ms to 1000ms, stagger 50ms to 80ms | power2.out | Script literals |
| 9 | Hero floating imagery, while scrolling | Gentle parallax drift of a few percent at differing rates | Tied to scroll position | expo.inOut smoothing on the scroll itself | Script literals |
| 10 | Menu panel and overlay surfaces, on open and close | Fade and slide with a longer settle | 800ms to 1300ms | expo.inOut | Script literals |
| 11 | Leaf-shadow overlay on feature imagery, continuous | Brightness, contrast, opacity, and a sub-percent translate and skew drift | 5000ms, infinite | ease-in-out | Stylesheet |
| 12 | Image loading shimmer on placeholders, while loading | Background position sweeps vertically | 1000ms, infinite alternate | ease-in-out | Stylesheet |
| 13 | Product card second angle, on hover | Opacity cross-fade between the two placeholders | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet tokens |
| 14 | Interest-list timer bar, when an item is added | Width drains from full to empty | Set per item, linear | linear | Stylesheet |

Scroll behaviour is smoothed with an eased glide and scroll-triggered reveals that fire once as elements enter; nothing is pinned for long stretches and the reader can always scroll freely. Under reduced-motion preferences, the smoothed scroll is disabled, reveals resolve instantly to their final state, the scroll label and leaf shadow hold still, parallax is removed, and hover transitions shorten to near-instant colour changes.

## Responsive

The grid is fluid rather than breakpoint-driven: margins clamp between 16px and 36px, gaps between 14px and 28px, and every heading size is a clamp between its small and large values, so the layout breathes continuously from phone to wide desktop. At 390px wide the hero statement is near 80px and wraps to three lines, floating imagery reduces to two placeholders behind the text, collection rows stack with full-width thumbnails, news and product cards stack one per row, the principle lines stack, the sustainability statistics wrap, and the footer address and link blocks stack with the legal row wrapping. The header collapses to wordmark, interest-list button, and menu button. No horizontal scrolling occurs at any width, touch targets are at least 44px tall, and the explore and catalogue actions remain reachable without hover.

## What does not exist

There is no video anywhere on the page; every moving-media slot a builder might expect is a labelled still placeholder, and the only continuous motion is the bobbing scroll label and the leaf-shadow drift. There is no checkout, no prices, no currency, no account area, no search, no map embed, no cookie banner, and no chat widget. The catalogue downloads and interest list are presented as actions in copy only and lead to fictional addresses. Nothing on the page requires an account, a key, or a network call to render, and the newsletter form completes in place.

## Build

Build the page as a single self-contained document with semantic landmarks: header, main with one section per numbered part above, and footer. Implement the grid with CSS custom properties for column count, gap, and margin using the clamp values in the grid section. Implement smoothed scrolling and scroll-triggered reveals with a free scroll-animation library and a free smooth-scroll library, or with an intersection observer and native scrolling as the dependency-free alternative, matching the durations, staggers, and expo easings in the motion table either way. Keep every placeholder as a figure with a caption describing the intended photograph, filled with a warm gradient from the palette and the loading shimmer while it settles. All copy, names, and counts come from this prompt; links point at fictional addresses at terraforma.example inside their labels, never as the final token of a sentence.

## Verify

Check the page at 1920px, 1280px, 768px, and 390px widths: no horizontal scrolling, the hero statement scaling between 120px and 80px, grid margins and gaps inside their clamps, and collection rows stacking cleanly on the smallest width. Confirm the scroll label bobs on a two-second cycle, collection rows and featured tiles answer hover within half a second on the expo curve, headings and cards reveal once on entry with visible stagger, the leaf shadow drifts almost imperceptibly, the menu panel opens with the long expo settle, and the newsletter form completes in place with gentle validation. Enable reduced-motion preferences and confirm the page scrolls natively, everything is present and still, and no content is hidden. Tab through the whole page and confirm a logical order and visible focus on rows, buttons, and footer links. Finally, search the build for currency symbols, real brand names, real addresses, and hotlinked media, and confirm none are present.
