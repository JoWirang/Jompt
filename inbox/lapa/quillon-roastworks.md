---
title: Quillon Roastworks
sourceUrl: https://escape.cafe/
siteType: Food & Drink
author: tole
tags: coffee roaster, subscription, e-commerce, editorial, marquee
---

# Quillon Roastworks

## Role

You are a front-end builder recreating a single-page storefront homepage for a fictional specialty coffee roaster. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the menu drawer, scroll reveals, and product-line hover states. Every brand name, product name, price, and line of copy in this specification is invented for the build; use the fictional copy given here or close equivalents in the same voice, and never substitute a real company, a real product, or a real place.

## Goal

Produce a homepage that feels like a confident, design-led roastery shop: warm off-white paper tones, near-black ink, one loud signal-red accent, a touch of mustard yellow, oversized display typography that fills the viewport width, a scrolling marquee line, and calm, slow, staggered word-by-word reveals as the visitor scrolls. The page sells bags of roasted beans, a recurring subscription box, a wholesale offer for businesses, and a small journal. It must read as a working shop front, not a landing-page poster: prices, weights, tasting notes, and add-to-cart affordances belong on the product cards.

## Rules

- Fictional brand only: "Quillon Roastworks" everywhere a name is needed. All links point to `https://quillon.example/...` paths or in-page anchors; no external domains.
- Images are placeholder boxes: flat warm-grey rectangles with a small centred label describing the intended photograph (for example "Placeholder — hands holding a retail bag"). Never hotlink a real photograph and never leave a broken image element.
- No consent or cookie banner of any kind, no pop-up newsletter modal, no age gate, no chat widget.
- Colour is restricted to the seven measured hex values in §1. Do not introduce additional hex colours; derive tints only with opacity of the ink colour over the paper tones.
- Type is specified by character, not by named font files: pick system or freely available faces that match the descriptions in §1.
- Motion timings come only from the measured table in §8A. Anything marked "not recorded" must be built without a claimed duration — use an instant state change or omit the effect rather than inventing a number.
- Uppercase display type, tight letter-spacing on headlines, generous white space, hairline rules between sections, small 4px corner radius on cards and buttons.
- The layout grid is 6 columns on small screens and 12 columns from 1024px up, with the gutter values in §1.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values allowed):

- Ink near-black `#151515` — body text, headlines, hairlines at low opacity, footer ground.
- Pure black `#000000` — reserved for the deepest shadows and the marquee text at full strength; use sparingly.
- White `#FFFFFF` — card faces and the brightest section ground.
- Warm paper `#F5F4F2` — the default page ground.
- Warm stone `#EBE9E6` — alternate section ground, placeholder boxes, product-card wells.
- Signal red `#FF2300` — the single loud accent: price highlights, the subscription call to action, small badges, hover fills on icon buttons.
- Mustard `#EACA3E` — a secondary accent used once or twice only, for a rotating badge or a highlight underline.

Type by character:

- Display face: a bold, condensed-leaning grotesque sans with tight apertures, always uppercase for headlines, letter-spacing slightly negative (about -0.02em), line-height at or just above 1. Hero words scale with the viewport, roughly 16–24vw for the largest line, capped by viewport height so the hero never overflows vertically.
- Accent display face: a refined, high-contrast display serif or elegant roman used at large sizes for one italic-feeling word inside a headline and for section numerals; keep it rare so it reads as a flourish.
- Body face: a neutral grotesque sans, regular weight, 15–16px, letter-spacing about 0.06em in small labels and near zero in paragraphs, line-height about 1.6 for prose.
- Small labels and eyebrows: 12–14px, uppercase, letter-spacing widened, often paired with a short hairline or a small square bullet.
- Buttons: 14px uppercase labels inside a pill or 4px-radius rectangle with a 1px ink border; filled variant is ink ground with paper text, accent variant is signal-red ground with white text.

Grid and spacing:

- Page side padding: 20px on small screens, 52px from 1024px up.
- Columns: 6 below 1024px with 15px gutters; 12 from 1024px with 20px gutters.
- Section vertical padding is large — roughly 96–160px on desktop, 56–80px on mobile — with hairline rules (ink at about 15% opacity) separating major sections.
- Corner radius: 4px is the dominant value for cards, inputs, and buttons; 10px for larger media wells; full circles only for icon buttons and badges.

## §2 Header and menu drawer

A slim fixed header, paper ground at slight transparency with a hairline bottom rule once the page scrolls. Left: the wordmark "QUILLON" in the bold display face with a small tagline stacked beside it ("ROASTWORKS — EST. 2019" in 11px uppercase). Centre or right on desktop: text links "Shop", "Subscription", "Wholesale", "Journal", "About", each 14px uppercase with an animated underline (see §8A). Far right: search, account, and cart icon buttons (simple line icons, 20px), the cart carrying a small signal-red count badge. A hamburger summary control is present at all widths on the far right and opens the menu drawer; on mobile it is the primary navigation.

The drawer slides in from the right over a dimmed page: a full-height panel in warm paper listing large display-face links — "Our Products" and "Commercial" as expandable groups with a plus/minus affordance, then "Subscription", "Journal", "About", "Contact". Expanding a group reveals sub-links (single origins, blends, decaf, equipment; wholesale, training, equipment rental) in body type. The drawer footer holds a language toggle ("EN / FR" as plain text buttons), a short line of contact copy, and social text links. A close icon sits top-right of the panel. Drawer motion is measured in §8A; the dimming overlay fades with the same family of easing.

## §3 Hero

The hero fills the first viewport on the warm paper ground. Composition: an eyebrow line ("SMALL-BATCH ROASTERY — ROASTED WEEKLY") with a hairline, then a two- or three-line oversized headline in the bold display face, each word wrapped so it can reveal word by word, for example "SLOW MORNINGS," / "FAST FLAVOUR." with one word swapped into the accent display face in signal red or mustard. To the right or below, a large placeholder box for the hero photograph (a retail bag against a bright backdrop) with a smaller overlapping placeholder for a brewed cup; the bag placeholder carries a rotating circular badge ("FRESHLY ROASTED • SMALL BATCH •") in ink on mustard. Under the headline: one short paragraph of body copy about transparent sourcing and weekly roasting, then two buttons — filled ink "Shop the coffees" and outlined "Start a subscription". A thin marquee strip runs along the bottom edge of the hero (see §4). Hero entrance: the inner container and brand image rise and fade together after a measured delay (§8A), and the headline words stagger in.

## §4 Marquee line

A full-width strip with hairline rules top and bottom, containing one repeating line of small uppercase text separated by small squares or asterisks, for example "FREE SHIPPING OVER $45 — CARBON-NEUTRAL DELIVERY — ROASTED EVERY TUESDAY —". The line scrolls horizontally in a seamless loop at the measured marquee timing in §8A, pausing is not required. Text is ink on paper, or paper on ink if the strip sits between two light sections; keep it quiet, never red.

## §5 Collections and product lines

Section heading row: eyebrow "THE LINE-UP", a display headline such as "FOUR SERIES, SIXTEEN ORIGINS", and a right-aligned text link "View all coffees". Below, a series of full-width product lines, one per series (invent four: "Bright Series", "Warm Series", "Limited Series", "Decaf & Low-Caf"). Each line is a row divided by hairlines: series name in display type, a one-sentence description, a count of coffees, and a horizontal strip of product cards that can scroll or wrap. Product card: stone placeholder well for the bag photograph, series badge in signal red or mustard, product name in bold body type, origin and process in small uppercase ("ETHIOPIA — WASHED"), two or three tasting notes separated by slashes, weight options as small text ("300g / 900g"), price in ink with any subscription price struck through beside it in red, and an "Add" button that fills ink on hover. Hovering a card swaps the placeholder label or crossfades to a second placeholder tone at the measured image timing in §8A. On mobile each line becomes a swipeable row with the next card peeking at the edge.

## §6 Producer story

An editorial split section on the stone ground. Left: a tall placeholder box labelled for a photograph of a producing partner at origin, with a caption line underneath in small type. Right: eyebrow "TRANSPARENT SOURCING", a display headline with one accent-face word, two short paragraphs about paying producers above commodity prices and publishing what was paid, and a small table-like list of three figures (price paid per pound, harvest year, lot size) separated by hairlines. A text link "Meet the producers" with the animated underline closes the section. Headline words reveal with the standard staggered word motion when the section enters the viewport.

## §7 Subscription push and wholesale

Two stacked promotional blocks. First, the subscription block: ink ground, paper text, oversized display headline "NEVER RUN DRY.", copy explaining a recurring box with a percentage saving, a three-step mini list (choose frequency, we roast, it ships), and a signal-red button "Build my box". A placeholder box for the subscription packaging sits beside the copy, slightly rotated. Second, the wholesale block on paper: eyebrow "FOR BUSINESSES", headline "SERVE QUILLON", copy aimed at offices and hospitality, three short benefit rows with hairlines (training, equipment, weekly delivery), and an outlined button "Talk to wholesale". Keep both blocks spacious; the contrast between the dark and light block is the visual rhythm.

## §8 Journal

Eyebrow "FROM THE JOURNAL", headline "NOTES ON BREWING", and a grid of three article cards: stone placeholder well, date and category in small uppercase, article title in bold body or small display type, one-line excerpt, and a "Read" text link with animated underline. Cards sit on white with a hairline border and 4px radius. Below the grid, a centred outlined button "All articles". No carousel is required; if arrows are added their motion is not recorded and must be instant.

## §8A Motion Table

All durations below are measured values; build exactly these and nothing faster or slower. Easing families: the house easing is `cubic-bezier(0.215, 0.61, 0.355, 1)` for interface transitions, and `cubic-bezier(0.37, 0.31, 0, 1)` for scroll reveals.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Hero inner container and brand image | Rise and fade in together | 600ms | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Page load / scroll into view | Headline and section words, one span per word | Rise and fade, staggered per word | 800ms | 0ms, then +150ms per word up to about 1350ms | cubic-bezier(0.37, 0.31, 0, 1) |
| Scroll into view | Product-line rows and section blocks | Fade in | 300ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Product-card image well | Crossfade to the alternate placeholder state | 300ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Icon buttons and inline icons | Icon fill colour change | 300ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Text links | Colour change | 600ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Underlined links | Underline sweeps out then back in from the opposite side (scaleX keyframes) | 600ms | 0–150ms | linear keyframe timing |
| Continuous | Marquee line | Horizontal loop translating -100% | 15000ms | 0ms | linear, infinite |
| Click hamburger | Menu drawer panel | Slide in from the right | 600ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Page transition | Full-screen transition veil | Transform sweep across the viewport | 1400ms | 0ms | cubic-bezier(0.4, 0, 0, 1) |
| Menu group expand | Drawer sub-link list | Height/opacity reveal | not recorded | not recorded | not recorded |
| Cart add | Cart count badge | Any pop or bounce | not recorded | not recorded | not recorded |
| Carousel arrows | Product strip scrolling | Scroll animation | not recorded | not recorded | not recorded |

Reduced-motion: honour `prefers-reduced-motion` by disabling the marquee loop and word staggers, showing all content in its final state.

## §9 Newsletter and footer

Newsletter block above the footer: eyebrow "THE SUNDAY POUR", a display headline "ONE EMAIL, EVERY SUNDAY", one line of copy, and an inline form — email input with 4px radius and hairline border, filled ink submit button "Join". A small privacy line sits under the form in 12px type. Footer on ink ground with paper text: four columns (Shop, Company, Help, Visit) of small links, the wordmark large at the top or bottom of the footer in display type, opening hours and a fictional street address ("1420 Example Street West" style, clearly invented), payment-method text labels, and a bottom row with copyright, "Privacy", "Terms", and the EN/FR toggle. Footer links use the measured colour hover; no other footer motion is recorded.

## Responsive

- From 1024px up: 12-column grid, 52px side padding, hero headline at full viewport-relative size, product lines as multi-card rows, producer section as a two-column split, footer in four columns.
- Between 750px and 1023px: 6-column grid, hero stacks with the image below the headline, product strips scroll horizontally, journal grid drops to two columns.
- Below 750px: single-column flow, 20px side padding, hero headline still viewport-relative but capped so words never overflow, buttons full-width or paired, product cards in swipeable rows with a peek of the next card, drawer full-width, footer columns stack into two then one.
- The marquee, word reveals, and drawer behave identically at every width; only the drawer slide and word stagger were observed on the small viewport as well as the large one, so keep those timings unchanged across breakpoints.
- Touch targets for icon buttons and drawer links stay at least 44px tall on small screens.

## What does not exist

- No consent banner, cookie notice, or privacy pop-up of any kind.
- No newsletter modal, discount pop-up, or exit-intent overlay.
- No real brand names, real product names, real prices from any actual shop, real addresses, or real photography — everything is fictional copy and labelled placeholder boxes.
- No external links; every href is an in-page anchor or an `https://quillon.example/...` path.
- No video, no autoplay media, no chat widget, no loyalty-points widget, no review stars pulled from a service.
- No additional hex colours beyond the seven in §1, and no gradients except a subtle ink-opacity fade on image wells if needed.

## Build

Build a single page: header with drawer, hero, marquee, collections with four product lines, producer story, subscription and wholesale blocks, journal, newsletter, footer. Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` in the hero, `h2` per section. Split headline words into spans for the stagger, and trigger reveals with an intersection observer that adds a visible class once. The drawer is a toggled panel with a close button, focus moved into it on open and returned on close, and a dismissal keypress closes it. Product data can be hard-coded in markup; the Add buttons only update the cart count badge. Keep JavaScript small and dependency-free.

## Verify

- Palette audit: search the stylesheet — only the seven hex values from §1 appear.
- No word from any real brand or domain appears in visible copy, alt text, or comments; links resolve only to anchors or `quillon.example` paths.
- Hero words stagger at 800ms with 150ms increments; marquee loops at 15000ms linear; drawer slides at 600ms; card crossfade and icon fill at 300ms — checked against §8A, with nothing marked "not recorded" given an invented duration.
- At 1440px, 768px, and 390px widths there is no horizontal overflow, the drawer opens and closes, and product rows scroll or wrap cleanly.
- With reduced motion enabled, all content is visible without animation and the marquee is static.
- Every image position is a labelled placeholder box; there are no broken images and no external requests.
