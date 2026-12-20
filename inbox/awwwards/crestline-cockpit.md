---
title: Crestline Cockpit
sourceUrl: https://flite.bike/
siteType: Shopping & Retail
author: tole
tags: cycling, smart-cockpit, product-page, black-and-white, blue
---

# Crestline Cockpit

## Role

You are a front-end developer building the website of Crestline, a fictional maker of a fully integrated smart cockpit for road bicycles: one carbon handlebar unit that combines a cycling computer, navigation display, front light, and connected sensors in a single clean shape. The site has two views in one page. The homepage is a long, bright, editorial product page: a thin black ticker bar across the very top, a minimal white header carrying only the wordmark, a white hero with a large bold headline on the left and a big rounded-corner product photograph panel on the right, small grey feature words and a press line under the headline, a full-bleed cycling photograph section, an "Explore products" section with two product cards on pale grey rounded panels, a two-column white manifesto section, a black numbered-features section with seven rows and a small image card on the right, a company roadmap laid out as a horizontal row of milestone cards, a press section with three publication quotes, a frequently-asked-questions list, a three-part fit, returns, and warranty area, and a black footer with a huge headline at the bottom left and three small image panels stacked in a right column. The second view is the product page for the flagship model: a title, a taxes-and-shipping note, a quantity field, an out-of-stock state, three tab labels with no tab content, and a "More products" area showing the custom-build model with its two prices. A control on the homepage product card switches to the product view and the wordmark switches back; every other control is inert, because where it leads or what it opens was never verified. No real photography is loaded: every image area is a labelled placeholder box, and no video or audio exists anywhere on the page.

## Goal

The site should feel like precision engineering presented with magazine confidence: mostly white space, black type, and pale grey panels, with one bright blue reserved for the purchase buttons so the eye always knows where the money action is. Headlines are large, bold, and plain-spoken, set in a clean rounded sans-serif with tight spacing; body copy is small and quiet; small grey feature words and press names sit under the hero headline like footnotes that carry authority without shouting. The black sections — the ticker, the numbered features, and the footer — punctuate the white page like chapters, and the footer headline repeats the hero promise at enormous size so the page ends on the same sentence it opened with. Motion is smooth and understated rather than playful: the hero assembles itself on load, sections arrive as they are scrolled to, the full-bleed photograph drifts at a different rate from its foreground, and everything settles into a still, readable final state. Nothing loops for decoration, nothing bounces, and no element demands attention twice. The overall impression is of an expensive, serious piece of cycling equipment sold by people who trust whitespace, one accent colour, and a short list of numbered promises.

## Rules

- Use only the fictional brand, products, prices, publications, milestones, and copy in this prompt. Invent no further products, claims, reviews, dates, people, or contact details.
- Keep the palette to the measured hex values listed in §1. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, pale grey, or a colour described in words.
- Motion must follow the motion table in §8A: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The hero and every section must end in their final visible state. If scripting fails, everything is simply visible; nothing may be left blank, transparent, or off-screen.
- The numbered-features list shows item 01 in white and items 02 to 07 in grey, statically. Do not build a click, hover, or scroll behaviour that changes which item is highlighted.
- The ticker really moves: build it as a continuous linear sideways scroll of the repeated message, one full loop in 37,600 ms on desktop and 13,320 ms on a narrow screen, repeating forever with duplicated content and no visible seam.
- The hero entrance runs once per load: blocks fade in over 800 ms with cubic-bezier(0.74, 0.01, 0.24, 1.01) easing and delays from 100 ms to 800 ms, headline lines rise about 10 px while fading with delays from 100 ms to 400 ms in 50 ms steps, and one quiet hero layer settles at half opacity.
- No loading spinner or preloader is built, and the slow 10,000 ms hero layer is recorded only.
- The roadmap is a static horizontal row of milestone cards. Do not build carousel controls, autoplay, dragging, or slide transitions for it.
- The questions list is static. Do not build expanding answers; the one delivery answer given in this prompt is shown as plain text, and no other answers exist.
- The product view's three tab labels have no content behind them. Do not invent description text, technical specifications, or tab panels.
- No cart, checkout, account area, search, or pre-order flow is built, whatever the buttons say. Every "Pre-order now" button is inert, and the quantity field changes nothing.
- The intro video card is a still panel. Build no video element, no play behaviour, and no sound anywhere.
- Every photograph is a labelled placeholder box. Load no real image, logo, icon font, or media file.
- The only contact-style text allowed is the placeholder address given in the footer section, on an `.example` domain.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#0478ff` — bright blue. The pill-shaped purchase buttons and the single strongest accent on the page.
- `#0360cc` — deeper blue. The pressed or darker edge of blue elements and blue text accents where the bright blue would be too light.
- `#023066` — very dark navy blue. Deep blue panels, the darkest text alternative, and the shadow tone behind blue elements.
- `#54b65e` — fresh green. Small status and confirmation accents, such as availability or feature ticks where they appear.
- `#204d25` — dark green. The deep tone paired with the fresh green for text on pale green washes.
- `#df4e44` — warm red. The small round design-award badge in the hero and nothing else at large scale.
- `#e9a22e` — amber. Small highlight marks only, such as milestone dots or tiny emphasis labels.

White, black, and pale grey are the page grounds: white carries the hero and the manifesto, black carries the ticker, the numbered-features section, and the footer, and pale grey fills the product cards and quiet panels. Secondary text is a medium grey described in words. Pale tints of green, pink, and yellow were present in the measured stylesheet as soft washes; where a soft wash is needed, describe it in words as a pale tint rather than adding another hex value. Full-colour cycling and product photography would normally supply the remaining colour; here those areas are placeholder boxes in pale grey or the measured tints, each labelled with the photograph it stands for.

Type has one family character with two supporting voices. Everything structural — headlines, body copy, buttons, prices, and footer links — uses a clean, plain, slightly rounded sans-serif: headlines large, bold, and tightly spaced; body copy small with comfortable line-height; buttons medium weight in sentence case. A neutral grotesque sans-serif character carries longer reading text where a plainer voice is wanted. A monospace character appears sparingly for technical numerals and small data labels, giving the cockpit readouts and milestone years a measured, instrument-like feel. The cockpit screen inside the hero photograph panel shows very large numerals, set bold and plain. No proprietary font name is specified; choose freely available faces with those three characters — rounded sans for structure, neutral grotesque for reading, monospace for data.

## Ticker bar and header

A thin black bar runs across the very top of the page, carrying one repeated message in small white text: "Pre-orders closed, stay tuned for the final development!" The message repeats across the width of the bar so the strip reads as a continuous announcement rather than a single centred line. Below it, the header is white and minimal: the wordmark "CRESTLINE" in bold black sans-serif on the left, and nothing else that was verified — no navigation links are built, because none were transcribed. The wordmark is the one working control in the header: from the product view it returns to the homepage. The ticker and header appear identically above both views. The ticker really moves: the repeated message scrolls continuously sideways in a seamless loop, one full loop in 37,600 ms on a desktop-width screen and 13,320 ms on a phone-width screen, linear easing, repeating forever, with the content duplicated so no gap or jump ever shows. It carries no links and no close button, and it never pauses for hover.

## Hero

The hero is white and split in two. On the left, the headline reads "The Smart Cockpit That Redefines Your Ride" in very large bold black sans-serif, stacked over several lines. Beneath it sits a bright blue pill button labelled "Pre-order now" in white, and beside or just under the button the price line "from €2,149". Under that, three small grey feature words in a row: "Interactive Navigation / Built-in Light / Seamless Connectivity". Under the feature words, a press line in small grey capitals: "Featured in THE RIDE JOURNAL / GEAR REVIEW / ROAD CYCLING WEEKLY / THE MODERN ATHLETE". A small round red badge reading "design award winner 2026" sits near the headline block. On the right, a large rounded-corner placeholder panel labelled "Photograph: the Crestline cockpit on a road bike, screen showing large ride numerals", with the numerals "32" and "310 power" shown as large bold figures inside the panel, as the cockpit screen would display them. Below the headline block, a wide still card labelled "Photograph: rider using the cockpit on an open road" carries the caption "Effortless performance tracking for an enhanced cycling experience" and the label "Crestline Intro"; it looks like a video card but is a still panel with no play behaviour. The "Pre-order now" button is inert. Hovering it produces no recorded colour or size change; keep it visually still on hover apart from the cursor. On load, the hero assembles in a staggered fade: the headline's lines rise a short distance — about ten pixels — while fading in, and the surrounding blocks (feature words, price line, photograph panel, badge, and intro card) fade in around them, each over 800 ms with cubic-bezier(0.74, 0.01, 0.24, 1.01) easing, the headline lines delayed from 100 ms to 400 ms in 50 ms steps and the blocks delayed between 100 ms and 800 ms. One hero element fades only to half opacity and stays there as a quiet background layer. Everything ends fully settled and readable, and the entrance plays once per load.

## Full-bleed photograph section

Directly after the hero, a full-bleed section shows a placeholder panel labelled "Photograph: cyclist riding at speed, handlebar cockpit in the foreground", stretching edge to edge with no margins, no headline, and no button. A foreground handlebar shape is layered over the background photograph area, so the section reads as two photographic layers: the road scene behind and the cockpit close-up in front. The section is purely visual punctuation between the hero and the products. It contains no text, no links, and no controls, and it is tall enough to feel like a full photographic chapter rather than a banner strip. As the page scrolls, the background photograph layer drifts at a slower rate than the foreground handlebar layer, a slow continuous parallax tied directly to scroll position; it has no duration of its own, never moves on its own, and both layers are still whenever the page is still.

## Explore products

The heading reads "Explore products" in large bold black sans-serif on white. Below it, two product cards sit side by side, each on a pale grey rounded panel with a placeholder photograph box at the top, the product name in bold, prices beneath, and a bright blue pill button labelled "Pre-order now". The first card reads "Crestline Summit" with the prices "€2,149" shown twice, as a current price and a struck or repeated companion price. The second card carries the small label "Custom build" above the name "Crestline Summit Atelier", with the prices "€3,849" and "€3,599". The first card's button switches to the product view; the second card's button is inert. The cards themselves have no recorded hover change; keep them still on hover. No ratings, badges, colour options, or stock notes appear on these cards.

## Manifesto — future of cycling

A two-column white section. The left column carries the paragraph: "This is where the future of cycling begins. Because cyclists deserve more — it merges navigation, lighting, and data into one clean cockpit." The right column carries the heading "Built to set a new standard in cycling", the subheading "The World's First Fully Integrated and Connected Cockpit", and the paragraph: "Designed by cyclists. Engineered for performance. Everything you need. Nothing you don't. No distractions, no clutter, no second screen." Beneath, three feature headings stand in a row or stacked list, each bold with no body text beneath: "Patented Smart Cockpit", "Intelligent Navigation", and "IP68 Waterproof". The section is text only: no photograph, no button, and no icons beyond the plain headings.

## Numbered features — what it delivers

A black section headed "What Crestline Truly Delivers" in large white bold sans-serif. On the left, a numbered list of seven rows, each row a two-digit number followed by a short bold phrase, separated by hairline dividers in dark grey. Item 01 is white and items 02 to 07 are medium grey, giving the impression of one active item, but the state never changes. The rows read: "01 Connected and Free"; "02 Protection That Thinks Ahead"; "03 Always One Move Ahead"; "04 Stay Ahead Without Upgrading"; "05 Longer Than Your Legs Do"; "06 Full Control, Your Way"; "07 Under 800 g total system weight including light, battery, and computer, in 24 cockpit sizes, high-end carbon construction". On the right of the list sits a small rounded placeholder image card labelled "Photograph: cockpit detail at dusk, light on". The rows are not links or buttons, hovering them changes nothing that was recorded, and no descriptions expand beneath any row.

## Roadmap

The heading reads "Roadmap / Tour de Crestline milestones". Beneath it, six milestone cards stand in a horizontal row, each card showing a year in monospace or bold numerals above a short label: "2019 — Idea"; "2021 — Patent filed / Founders Award"; "2022 — Prototypes PT-A to PT-B"; "2024 — Company incorporation"; "2025 — Pre-order start / Early Bird, 1 February to 1 March"; "2025 Q2 — Premium pre-order, 15 April to 31 May". The row may scroll sideways on narrow screens as plain overflow, but it has no arrows, dots, autoplay, or slide animation. The cards are plain pale panels with black text; none is highlighted as current, and none is a link.

## Publications

The heading reads "Publications / Crestline in the spotlight". Three press quotes follow, each a short quoted sentence with the publication name after it in small capitals: "Crestline will supposedly bring something completely different to high-end cycling." — THE RIDE JOURNAL. "Is this audacious, innovative new bike component the future of cycling technology?" — GEAR REVIEW. "The world's first smart road-bike cockpit, tested." — ROAD CYCLING WEEKLY. The quotes sit as plain text blocks on white, generously spaced, with no logos, star ratings, or links. The still intro card from the hero is not repeated here.

## Frequently asked questions

The heading reads "Frequently Asked Questions". Five questions follow as a plain list, each row separated by a hairline divider, in bold black sans-serif: "What exactly is Crestline?"; "Does Crestline fit on my bike?"; "When will Crestline be delivered?"; "How long does the Crestline battery last?"; "Is Crestline waterproof?" Only one answer exists, shown as plain text directly under the delivery question: "Delivery is planned for summer 2027." The other four questions have no answers anywhere on the page, no expand or collapse behaviour, and no plus or chevron icons that promise one. The list is static text.

## Fit, returns, and warranty

Above the footer, a three-part area on white presents three short statements side by side, each with a bold lead line and a quieter second line: "Perfect fit engineered" — "Made to fit your bike with precision and ease"; "Change your mind?" — "14-day returns, no stress, no hassle"; "2-Year Warranty" — "We've got your back, every mile of the way". No icons, buttons, or links accompany them; the three blocks simply reassure before the footer.

## Footer

The footer is black. At the bottom left, the headline "The Smart Cockpit That Redefines Your Ride" repeats at enormous size in bold white sans-serif, wrapping over several lines and dominating the footer. In a right-hand column, three small placeholder image panels are stacked vertically, labelled "Photograph: cockpit from above", "Photograph: rider on a mountain road", and "Photograph: light beam at night". Above or beside the headline, small white link-style text reads, in groups: "Premium pre-order"; "Contact and Support"; "Instagram / Facebook / LinkedIn"; "Privacy Policy / Refund Policy / Legal Notice / Pre-order Conditions / Terms of service". A credit line reads "Designed and developed by the Crestline studio team", a contact line reads "hello@crestline.example", and the closing line reads "All rights reserved". Every footer link is inert plain text styled as a link; none leads anywhere, and no address, phone number, or newsletter form exists.

## Product view

The product view keeps the ticker bar and header, then presents the flagship model on white. The title reads "Crestline Summit" in large bold black sans-serif. Beneath it, the note "Taxes included. Shipping calculated at checkout." in small grey text. A field labelled "Quantity" with a plain number input follows, and beneath it the stock state "Out of stock" in plain text — there is no working purchase button, because the product cannot be bought. Three tab labels stand in a row: "Description", "Technical Details", and "FAQ". They are labels only: selecting them shows nothing, and no description text, specification table, or answer list exists behind any of them. Below, the heading "More products" introduces the custom-build model again: a pale grey rounded card with a placeholder photograph box, the name "Crestline Summit Atelier", and the prices "€3,849" and "€3,549". Note that the companion price here differs from the homepage card, where the same model shows "€3,599"; both values are kept exactly as specified for their view, and the difference is deliberate in this specification, not a typo to reconcile. The footer follows, identical to the homepage footer. The wordmark returns to the homepage; everything else in this view is inert.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Ticker marquee | Continuous | Black ticker bar message list | Repeated message scrolls sideways in a seamless duplicated loop, forever | 37,600 ms desktop, 13,320 ms mobile | 0 ms | linear | sideways translate loop (infinite) |
| Hero block entrance | Load | Hero blocks: feature words, price line, photograph panel, badge, intro card | Fade in from transparent to full opacity, one quiet layer settling at half opacity, staggered | 800 ms | 100 ms to 800 ms | cubic-bezier(0.74, 0.01, 0.24, 1.01) | opacity entrance |
| Headline line entrance | Load | Hero headline lines | Each line rises about 10 px while fading in, staggered line by line | 800 ms | 100 ms to 400 ms in 50 ms steps | cubic-bezier(0.74, 0.01, 0.24, 1.01) | opacity and translate entrance |
| Card and row response | Scroll into view and hover | Cards and rows in the lower sections | Opacity swings up toward full and settles back, with a slight sideways shift on some cards; spring-like settle with a barely-there overshoot | 400 ms | 0 ms | spring-like sampled easing, overshoot to about 1.0015 | opacity and translate response |
| Section element fade | Scroll into view | Larger section elements in the middle of the page | Opacity fades up to full and back down as elements pass through view | 600 ms and 700 ms | 0 ms | spring-like sampled easing | opacity response |
| Small control fade | Hover | Small interactive elements | Quick opacity response toward full and back | 300 ms and 450 ms | 0 ms | spring-like sampled easing | opacity response |
| Full-bleed parallax | Scroll | Full-bleed photograph background and foreground handlebar layer | Background drifts slower than the foreground, tied to scroll position | not recorded | not recorded | not recorded | scroll-linked, no keyframes |
| Slow hero layer | Load | One hero background layer | A long slow linear change runs alongside the entrance; its exact visual property was not isolated, so it is recorded only and not built | 10,000 ms | 0 ms | linear | not recorded |
| Loading spinner | Load | A circular loading spinner seen before content settles | Rotating spinner arcs; recorded only, no preloader is built | 1,568 ms container, 1,333 ms masks, 5,332 ms fill | 0 ms | linear, with cubic-bezier(0.4, 0, 0.2, 1) per keyframe | container-rotate, mask spin, fill-unfill-rotate |
| Roadmap slide change | Click or auto | Roadmap row | No slide motion exists; the row is static | not recorded | not recorded | not recorded | not recorded |
| Questions expand | Click | Questions list rows | No expand or collapse exists; the list is static | not recorded | not recorded | not recorded | not recorded |
| Numbered feature highlight | Hover or click | Numbered features list | Item 01 stays white, the rest stay grey; the highlight never moves | not recorded | not recorded | not recorded | not recorded |
| Purchase button hover | Hover | "Pre-order now" buttons | No recorded colour or size change | not recorded | not recorded | not recorded | not recorded |
| Product view entrance | View switch | Product view | Appears in its final visible state | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the ticker loop, the 800 ms staggered hero entrance, and the headline rise were all seen running at both desktop and phone widths, the ticker at the two loop durations given and the first hero block delayed 100 ms on desktop and 200 ms on the phone. The 300 ms to 700 ms opacity responses were seen repeatedly while scrolling through and hovering over the lower sections; their exact element-by-element mapping was not isolated, so they are built as a general card-and-row response rather than attributed to one named component. The slow hero layer and the loading spinner are recorded for honesty and deliberately not built. No stylesheet durations existed to measure for this site; every timing above comes from rendered motion.

## Responsive

Two widths were exercised: a desktop width of 1,440 by 900 and a phone width of 390 by 844. The motion timings held at both widths, with two differences: the ticker loop shortens from 37,600 ms on desktop to 13,320 ms on the phone, and the first hero block's entrance delay is 100 ms on desktop and 200 ms on the phone. On the phone, the hero stacks with the headline above the photograph panel, the two product cards stack into one column, the manifesto's two columns stack, the numbered-features list sits above its image card, the roadmap row keeps its six cards in a sideways-scrolling row, the press quotes and questions stack full width, the three fit, returns, and warranty statements stack, and the footer's huge headline sits above its three image panels instead of beside them. The product view stacks its title, note, quantity field, stock state, and tab labels in one column with the "More products" card full width beneath. No exact breakpoint values were recorded; choose breakpoints that achieve those layouts, and keep every entrance, loop, and response timing identical across widths apart from the two differences named above.

## What does not exist

- No cookie or consent banner, age gate, or privacy prompt of any kind.
- No working cart, checkout, account area, search, or pre-order flow; every "Pre-order now" button is inert and the quantity field changes nothing.
- No navigation links in the header; the header carries the wordmark only.
- No video element, play button behaviour, audio, or sound toggle; the intro card and hero media are still panels.
- No expanding answers in the questions list, and no answers at all beyond the single delivery line.
- No tab content behind "Description", "Technical Details", or "FAQ" on the product view.
- No carousel controls, autoplay, or slide motion on the roadmap row.
- No change of the highlighted numbered feature; item 01 stays white and the rest stay grey.
- No price line for the flagship model on the product view itself; its price appears only on the homepage card and hero.
- No ratings, reviews, colour options, size selectors, or stock counters anywhere.
- No newsletter signup, discount pop-up, or marketing modal.
- No real photography, logo files, or icon fonts; every image is a labelled placeholder box.
- No footer destinations, address, or phone number; the only contact text is the `.example` placeholder in the footer.
- No colours beyond the seven measured hex values, black, white, pale grey, and colours described in words.

## Build

Build one self-contained page with two views switched by plain scripting and no page reload: the homepage view and the product view. The first product card's "Pre-order now" button opens the product view; the wordmark returns home; switching scrolls to the top. Keep the ticker bar, header, and footer identical in both views. Implement the ticker as a duplicated-content linear loop (37,600 ms desktop, 13,320 ms phone), the hero entrance as 800 ms cubic-bezier(0.74, 0.01, 0.24, 1.01) fades with the recorded delays and the headline's 10 px rise, the full-bleed section as scroll-linked parallax with the background drifting slower than the foreground, and cards and rows with the 400 ms spring-like opacity response on hover and scroll into view, with elements ending fully visible; with scripting disabled, everything is simply visible in its final state, and under reduced-motion preferences the ticker, entrance, parallax, and response motion all hold still on the final state, with the ticker showing its message statically. Placeholder photograph boxes are flat fills in pale grey or the measured tints, each with a centred caption naming the photograph it stands for, and the hero panel additionally shows the large numerals "32" and "310 power". All inert buttons and link-styled text should still be real, focusable controls with visible focus states; they simply do nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the seven hex values as the only hex in the stylesheet. The two different companion prices for the custom-build model — "€3,599" on the homepage and "€3,549" on the product view — must both appear exactly as written in their own view.

## Verify

- The black ticker scrolls "Pre-orders closed, stay tuned for the final development!" in a seamless loop and the white header shows only the "CRESTLINE" wordmark.
- The hero shows the headline "The Smart Cockpit That Redefines Your Ride", the blue "Pre-order now" pill, "from €2,149", the three grey feature words, the press line, the red award badge, the rounded photograph placeholder with "32" and "310 power", and the still intro card.
- The full-bleed photograph section, "Explore products" with both cards and their prices, the manifesto with its three feature headings, the black numbered-features section with item 01 white and items 02 to 07 grey, the six roadmap milestones, the three press quotes, the five questions with only the delivery answer, the three fit, returns, and warranty statements, and the black footer with its huge headline and three stacked image panels all appear in that order.
- The product view shows "Crestline Summit", the taxes-and-shipping note, the quantity field, "Out of stock", the three empty tab labels, and "More products" with the custom-build model at "€3,849" and "€3,549", while the homepage card keeps "€3,599".
- The ticker loops seamlessly in 37,600 ms on desktop and 13,320 ms on a phone; the hero blocks and headline lines enter over 800 ms with the recorded easing and delays, the headline rising about 10 px; the full-bleed layers parallax against each other while scrolling; cards and rows answer hover and scroll with the spring-like opacity response; everything ends visible, and nothing is left blank if scripting fails.
- At a phone width the layout stacks as the responsive section describes and all timings match desktop.
- No banner, pop-up, cart, checkout, working pre-order, video, expanding answer, tab content, carousel motion, real media, or extra colour appears anywhere, and the only hex values in the build are the seven measured ones.
