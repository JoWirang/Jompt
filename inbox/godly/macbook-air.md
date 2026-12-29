---
title: Vireo AeroLite — Featherlight Laptop
sourceUrl: https://www.apple.com/macbook-air
siteType: Landing Page
author: tole
tags: laptop, product-launch, scroll-story, gallery, comparison
category: Hardware
style: Minimal, editorial, light
---

# Vireo AeroLite — Featherlight Laptop

## Role

You are a front-end developer building a single, very long product-launch page for the Vireo AeroLite, a fictional featherweight laptop sold in two sizes by a fictional consumer-electronics company called Vireo. The page is a scroll-driven sales story: a slim global navigation bar, a sticky product sub-navigation, a thin promotional ribbon, a centred hero, a horizontal highlights gallery, then a sequence of full-width chapters covering design, performance, on-device intelligence, the operating system, continuity with a phone, display, camera and audio, ports, and security. After the chapters come an upgrade pitch, a two-model comparison, accessories, four buying-programme cards, an environment section, a values section, a four-column buying-help strip, dense legal footnotes, and a large multi-column footer. That is the whole page; there is no cart, checkout, account area, search results page, or configurator to build.

Everything on the page is presentational. Buttons and links are inert, pointing at in-page anchors or .example addresses. Every photograph, film, product render, icon, and chart is a labelled placeholder box with a short caption describing what the artwork would show. Copy is short, confident, and benefit-led: huge headlines, one or two supporting sentences, and a small footnote marker wherever a claim needs a caveat.

## Goal

Recreate the feeling of a flagship hardware launch page: calm, bright, and spacious, with one idea per screen, enormous typography, soft grey panels, pill-shaped blue calls to action, and motion that is mostly gentle fades and slides triggered by scrolling, hovering navigation, and paging through galleries. A visitor should understand, in order, what the product is, why it is fast, why it is light, what it looks like in each finish, how long the battery lasts, and how to buy, lease, trade in, or finance it — without ever leaving the page.

## Rules

- Use only the fictional brand, product, chip, operating system, services, people, prices, and statistics written in this specification. Invent no real company, product, or place names.
- Media is always a labelled placeholder box (for example, "[Placeholder: three-quarter view of the 13-inch laptop in Glacier Blue on a white background]"). Never hotlink, generate, or embed real imagery or video.
- Links use in-page anchors or .example addresses only, for example https://shop.vireo.example/aerolite. Contact addresses use the .example suffix, for example hello@vireo.example.
- Do not build a cookie banner, consent dialog, newsletter popup, chat widget, or exit-intent overlay of any kind.
- Keep the page light-themed throughout. Dark panels appear only as individual cards inside otherwise light sections.
- Every claim with a footnote marker must have a matching numbered note in the legal footnote block near the bottom.
- Motion must follow the measured timings in §8A. Where §8A says "not recorded", use a plain fade or no animation rather than inventing a duration.

# Replica Specification

## §1 Palette and type

The palette is restrained and measured from the reference stylesheets. Ink near-black #1d1d1f carries headlines and body copy on white #fff. The soft panel grey #f5f5f7 fills the ribbon, gallery cards, comparison panels, and footer. The single accent is a saturated link-and-button blue #0071e3, used for pill buttons, chevron links, and selected states. Secondary copy uses mid grey #6e6e73, captions and footnote text use lighter grey #86868b, and hairline dividers, card borders, and unselected swatch rings use pale grey #d2d2d7. Product finishes are described in words only — Glacier Blue, Silver, Champagne, and Graphite — as soft metallic gradients inside placeholder boxes; do not introduce extra accent colours for them beyond a muted blue-grey, light silver, warm champagne, and dark graphite wash.

Type is a clean humanist sans-serif in the character of a system UI font: neutral, slightly tight letter-spacing on large sizes, no serifs anywhere, and no display or novelty faces. The scale is steep. The hero product name sits around 64px on desktop, chapter headlines run roughly 40–48px, section introductions and large stat numerals sit near 28–32px, card headlines near 24px, body copy near 17–21px, navigation and captions near 12–14px, and legal footnotes near 12px. Headlines are semibold with tight line-height; body copy is regular weight with generous line-height. Eyebrow labels above chapter headlines are small, semibold, and in ink or grey. Corners are generously rounded: gallery and router cards use roughly 28px radius, small tiles roughly 12px, and buttons are full pills. Shadows are almost absent; separation comes from the grey panels and hairlines, not elevation.

## Global navigation and product sub-navigation

At the very top sits a slim global bar, about 44px tall, in translucent white with a hairline bottom border. Left to right it holds a small Vireo wordmark placeholder, then a centred row of short category links (Store, Computers, Tablets, Phones, Watches, Headphones, Home, Entertainment, Accessories, Support), then a search icon placeholder and a shopping-bag icon placeholder. Hovering or focusing a category opens a full-width flyout panel beneath the bar: a large semibold column of primary links on the left, smaller secondary columns beside it, and a dimmed curtain over the page below. On narrow screens the category row collapses behind a menu button that opens a full-screen list with a back chevron.

Directly beneath it, a sticky product sub-navigation stays pinned while scrolling. The product name "AeroLite" sits at the left in semibold; at the right are four text links — Overview, Tech Specs, Compare, Switch from a PC — followed by a small blue pill button labelled "Buy". The bar has a frosted translucent white background so chapter content slides softly underneath it. On mobile the links collapse into a disclosure chevron beside the Buy pill, keeping the product name and Buy always visible.

## Promotional ribbon

Below the sub-navigation, a thin full-width ribbon on the soft grey panel background carries one centred sentence about leasing the new model with low monthly payments over 24 or 36 months and upgrading at the end of the term, ending with a blue "Learn more" chevron link. A second short line offers education savings with a "Shop" chevron link. The ribbon is static text; it has no close button and does not rotate.

## Hero

The hero is centred on white with very large vertical padding. A small semibold eyebrow reads "AeroLite". Beneath it, the headline is two short lines at display size: "Lightness, taken seriously." followed by a second line, "Now powered by the V7 chip." A pricing line in grey states "From $1,149 or $47.87/mo. for 24 mo. before trade-in" with a footnote marker, and a blue pill "Buy" button sits below it. The lower two-thirds of the hero is one enormous placeholder box showing the laptop open at a slight angle, screen filled with a soft blue-to-violet gradient wallpaper, with the four finishes fanned behind it. Nothing else competes with it: no badges, no carousel dots, no secondary call to action.

## Highlights gallery

The next chapter opens with the headline "Get the highlights." and a "Watch the film" chevron link with a small play glyph at the right. Below is a horizontally scrolling gallery of tall rounded cards, each roughly 28px radius, with a caption pinned to the top-left of the card and a full-bleed placeholder image beneath. Cards cover, in order: the V7 chip delivering a step-change in performance; up to 19 hours of battery life; a bigger, brighter display; the four finishes; fast on-device intelligence tasks; and a 12-megapixel centred camera with a desk-view mode. Round paddle buttons at the gallery's lower right page the strip left and right, and a row of small progress dots or a thin progress track shows position. Cards peek in from the right edge to signal that the strip scrolls.

## Design chapter

An eyebrow "Design" introduces the headline "Built to go places." with two sentences explaining that the 13-inch model weighs about 2.6 pounds, is under half an inch thin, and uses a recycled aluminium enclosure. A wide placeholder shows the closed lid edge-on to emphasise thinness. A sub-block, "Two perfectly portable sizes.", places 13-inch and 15-inch placeholder renders side by side with dimension captions. A second sub-block, "Four finishes, one for every mood.", shows a large placeholder render above a colour picker: four circular swatches labelled Glacier Blue, Silver, Champagne, and Graphite. Selecting a swatch swaps the render caption and finish wash, moves a ring highlight to the chosen swatch, and updates the label beneath; a note adds that every model ships with a colour-matched magnetic charging cable. A small "View in your space" augmented-reality link with a cube glyph sits under the picker and is inert.

## Performance chapter

An eyebrow "Performance" introduces "V7. The chip that zips." Large stat blocks present multipliers against the first-generation model and against a fictional rival PC laptop, for example "Up to 9x faster than AeroLite with V1" and "Up to 4x faster than a comparable PC laptop", each with a footnote marker. Two bar-chart placeholder panels compare the current chip with previous generations and with the rival machine; bars are simple rounded rectangles in blue and grey with value labels, and a pill button on each panel ("More about V7 and performance") would open a detail dialog — build the button and a simple modal shell with a close control, headline, and placeholder chart, since modal triggers are part of the page's behaviour. A battery sub-block, "Live a full battery life.", states up to 19 hours and fast charging to about 50 percent in roughly 30 minutes, beside a placeholder of the laptop on a desk at dusk.

## Intelligence chapter

An eyebrow "Intelligence" introduces on-device artificial-intelligence features in three stacked cards: "AI apps. Born to run." for creative and productivity apps; "AI tools in your apps. A little magic, on tap." for writing and image tools; and "Vireo Intelligence. Do more. Effort less." for system-wide assistance, each with a placeholder screenshot panel and a chevron link. A privacy card, "Great powers come with great privacy.", explains on-device processing in two sentences with a shield glyph placeholder.

## Operating system and continuity chapters

An eyebrow "VireoOS" introduces the latest system release with a wide placeholder desktop screenshot and three short feature tiles. An eyebrow "Continuity" follows with cards showing the laptop working with a fictional Vireo phone: copying on one device and pasting on the other, answering calls on the laptop, and using the phone as a webcam, each card a placeholder illustration with a one-line caption. A "New to Vireo?" block then offers four reassurance cards — "Setup is a breeze.", "Access files anywhere with Vireo Cloud.", "Packed with powerful apps.", and "Built to last." — plus a "Never used a Vireo computer?" chevron link.

## Display chapter

An eyebrow "Display" introduces a bright, wide-colour screen with a full-bleed placeholder of a film still. Two stat rows state "520 nits of brightness" for working in varied light and "Wide P3 colour" for accurate photo and video editing, each with one supporting sentence. A caption notes rounded top corners and the true diagonal measurements in the footnotes.

## Camera and audio chapter

An eyebrow "Camera and Audio" introduces a 12-megapixel centred camera with desk view, shown as a placeholder video-call frame with the desk surface visible in a lower inset. Two cards follow: "Three-mic array." for voice clarity with background-noise reduction, and "Immersive sound system." for spatial audio through the built-in speakers, each with a small glyph placeholder and two sentences.

## Ports, connectivity, and security chapters

An eyebrow "Ports and Connectivity" shows a side-profile placeholder with callout pins marking two high-speed USB-C ports, a magnetic charging port, and a headphone jack; the pins are small labelled dots with leader lines, and wireless standards are listed as short text rows. An eyebrow "Security" follows with a fingerprint power key card, "TouchKey", explaining unlocking, payments, and password autofill with one finger, beside a keyboard-deck placeholder with the key highlighted.

## Upgrade, comparison, and accessories

A centred block asks "There's never been a better time to upgrade." with a short paragraph and a chevron link. The comparison chapter, "Which laptop is right for you?", presents two large grey panels side by side: the AeroLite 13-inch and 15-inch with the V7 chip, and a fictional heavier sibling, the Vireo AeroPro 14-inch and 16-inch. Each panel has a placeholder render, finish dots, a short spec list (chip, display, battery, ports, weight), a "From" price, and a blue pill Buy button, with a "Compare all models" chevron link beneath. An accessories block, "Explore AeroLite accessories.", shows a horizontally scrolling row of placeholder product tiles — sleeve, dock, mouse, keyboard, charger — each with a name and price.

## Buying programmes

Four router cards in a two-by-two grid cover ways to buy: "Lease a new computer." with monthly payments and an end-of-term upgrade; "Get credit toward a new AeroLite." for trade-in; "Get 3% daily cash back" with a fictional Vireo Card; and "Save on AeroLite." for education pricing. Each card has an eyebrow, a headline, one sentence, and a chevron link, on the soft grey panel background with 28px radius. Two further wide cards address business and education buyers with placeholder office and classroom imagery.

## Environment and values

A chapter headed "AeroLite and the environment." presents three stat cards: made with about 55 percent recycled material by weight, manufactured with about 50 percent renewable electricity, and shipped in fully fibre-based packaging, each with an eyebrow (Recycled Material, Renewable Electricity, Package and Ship) and a placeholder photograph. A values chapter, "Our values lead the way.", closes the story with three cards — a climate plan, privacy, and accessibility by design — each a headline, one sentence, and a chevron link.

## Buying-help strip, footnotes, and footer

A four-column strip on white offers buying help: lease with the upgrade programme, pay monthly at 0% APR, fast delivery or pickup, and get help buying, each with a glyph placeholder, headline, sentence, and chevron link. Below it, a dense block of numbered legal footnotes in 12px grey covers battery testing, performance comparisons, pricing and financing terms, trade-in eligibility, screen measurement, and feature availability, followed by trademark-style lines for the fictional brand. The footer proper sits on the soft grey panel: a breadcrumb row, then five columns of small links grouped under headings such as Shop and Learn, Vireo Wallet, Account, Entertainment, Vireo Store, For Business, For Education, For Healthcare, For Government, Vireo Values, and About Vireo. A final row carries "More ways to shop" text with a find-a-store link and a fictional phone number, a copyright line for Vireo Industries, legal links (Privacy Policy, Terms of Use, Sales and Refunds, Legal, Site Map), and a locale selector reading "United States (English)".

## §8A Motion Table

Evidence priority was rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; anything not observed is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Page load, after a delay | Promotional ribbon background and text | Background and colour settle from a highlighted state to the resting grey and ink | 1000 ms, delay 1800 ms |
| Hover / focus on a global-nav category | Flyout panel | Height, background colour, and visibility transition open | 242 ms |
| Hover / focus on a global-nav category | Dimmed curtain behind flyout | Opacity fades in | 320 ms, delay 80 ms |
| Flyout opening | Flyout header, elevated items, list items | Opacity and transform slide-and-fade in a stagger | 320 ms each, delays 160 ms / 200 ms / 320 ms |
| Flyout closing | Flyout items | Opacity and transform reverse | 160–240 ms |
| Search opening in global nav | Search results header and list items | Fade-and-slide entrance | 320 ms, delays 200–300 ms |
| Search closing | Search results items | Fade-and-slide exit | 80–140 ms |
| Hover on a nav link chevron (mobile) | Chevron | Hover-off rotation/opacity settle | 240 ms |
| Scroll | Sticky product sub-navigation wrapper | Transform shift as it pins | 230 ms |
| Scroll into view | Gradient background panel | Opacity fade-in | 1830 ms |
| Scroll into view | Port callout pins | Opacity fade-in, staggered | 500 ms each |
| Scroll into view | Callout pin prongs / leader lines | Transform grow | 500 ms, delay 500 ms |
| Scroll into view | Callout pin height | Height expansion | 500 ms, delay 1000 ms |
| Scroll into view | Hardware detail visual | Transform drift | 1500 ms |
| Hover | Gallery paddle arrows and film play/pause button | Opacity fade | 100 ms |
| Hover | Tab/gallery paddle (right) | Opacity fade | 150 ms |
| Hover | Modal trigger pill buttons | Background colour and colour change | 350 ms |
| Stylesheet rule | Icon fills | Fill colour transition | 350 ms |
| Stylesheet rule | Expanding panels | Transform and height, linear | 500 ms |
| Stylesheet rule | Colour-picker swatch selection | Transform slide with an ease-out curve | 300 ms |
| Stylesheet rule | Delayed caption fade | Opacity fade after a long delay | 750 ms, delay 1500 ms |
| Stylesheet rule | Link and button colour states | Colour and background, linear | 100 ms |
| Click | Colour swatch | Render and label swap | not recorded |
| Click | Gallery paddles | Horizontal paging of the card strip | not recorded |
| Scroll | Chapter headline and card entrances beyond the pins and gradient above | Gentle fade/slide | not recorded |
| Autoplay in view | Highlight and chapter films | Inline muted playback with play/pause control | not recorded |
| Click | Modal trigger | Detail dialog open/close | not recorded |

## Responsive

Two rendered viewports were verified: a 1440×900 desktop layout (page height roughly 32,400px) and a 390×844 mobile layout (page height roughly 35,100px). Stylesheet breakpoints cluster at 1068px and 734px, with smaller adjustments near 480px and 374px. Above 1068px, chapters use wide centred columns, two-up cards, and the full global-nav row. Between 735px and 1068px, columns narrow, comparison panels stay side by side at reduced width, and gallery cards shrink. At 734px and below, the global nav collapses behind a menu button, the product sub-navigation keeps only the name, a disclosure chevron, and the Buy pill, headlines step down a size, two-up grids stack into one column, the comparison panels stack, footer link columns become expandable disclosure rows, and horizontal galleries remain swipeable with paddles hidden or reduced. Intermediate widths between the two verified viewports were not individually rendered, so exact behaviour there follows the breakpoint rules above rather than direct observation.

## What does not exist

There is no shopping cart, checkout, product configurator, account sign-in, order tracking, live chat, newsletter signup, blog, press section, or support-ticket form. There is no dark-mode toggle, language switcher beyond the static footer locale label, cookie banner, consent dialog, or promotional popup. The search icon does not lead to a results page, the augmented-reality link does not open a viewer, films are placeholder boxes rather than playable media, and no price, statistic, or finish on the page refers to a real product.

## Build

Build one static page with semantic landmarks: header for the global and product navigation, main containing one section per chapter in the order specified, and footer for footnotes and link columns. Use CSS custom properties for the seven palette colours, a single sans-serif stack, and the type scale in §1. Galleries are horizontally scrolling flex rows with scroll-snap, paddle buttons that scroll by one card width, and a progress indicator. The colour picker is a radio group of swatch buttons that swaps the placeholder caption and finish wash. Modal triggers open one reusable dialog element with a close button and Escape handling. Scroll-triggered entrances use an intersection observer adding a visible class, with the measured durations from §8A; respect prefers-reduced-motion by disabling non-essential animation. Placeholder boxes are bordered grey panels with centred caption text and an accessible label. All interactive elements are keyboard-focusable with visible focus rings in the accent blue.

## Verify

Check that the page reads top to bottom in the specified chapter order at both 1440×900 and 390×844; that the product sub-navigation sticks and the global-nav flyout opens, staggers, and closes with the §8A timings; that gallery paddles page the highlights and accessories strips; that each colour swatch updates the render caption and selected ring; that modal triggers open and close the dialog; that every footnote marker has a matching note; that no real brand, product, or place name appears anywhere; that all links use anchors or .example addresses; and that no cookie banner, popup, or chat widget exists. Confirm the palette uses only the seven measured colours and that every animation either matches a measured §8A duration or is a plain fade where §8A says "not recorded".
