---
title: Thalassa Scalp Ritual
sourceUrl: https://eternalblue.co.nz/
siteType: E-commerce
author: tole
tags: haircare, e-commerce, botanical, editorial, clinical
---

# Thalassa Scalp Ritual

## Role

You are a senior front-end developer and visual designer building a premium direct-to-consumer haircare storefront homepage. You care about restraint: large calm fields of colour, generous white space, small precise labels, and photography-led sections that never shout. You build semantic, accessible, responsive markup with no framework assumptions beyond plain HTML, CSS, and a small amount of vanilla JavaScript for sliders, drawers, and reveal states.

## Goal

Build a single-page storefront homepage for Thalassa, a fictional scalp-care label whose four-step ritual is presented as inherited plant knowledge reworked for contemporary routines. The page must sell without urgency tactics: a quiet hero, a short philosophy statement, a numbered four-product ritual grid, an interactive five-ingredient explorer, a featured complete set, an independently evaluated results section with before-and-after imagery and four numbered findings, a closing knowledge-sharing statement, a newsletter band, and a full footer. A visitor should understand the system, trust the evidence framing, and reach a product in one click from almost any section.

## Rules

- Fictional content only: every brand name, product name, ingredient name, place, person, statistic, and price in this specification is invented for the build. Do not substitute real brands or real clinical claims.
- No cookie banner, consent bar, age gate, or pop-up of any kind.
- No countdown timers, stock warnings, discount badges, star ratings, or review carousels.
- Media are labelled placeholder boxes with descriptive captions and fixed aspect ratios; do not hotlink external imagery.
- Contact details use .example addresses only, for example hello@thalassa.example.
- Motion must follow the measured table in section 8A. Where a duration is marked not recorded, choose a calm default and do not present it as measured.
- Keep the palette to the seven measured colours listed in section 1. Derive tints only by opacity over those colours.
- Type is described by character only; pick widely available faces that match the description rather than naming proprietary fonts.
- Every interactive element needs a visible focus state and a touch target of at least 44 pixels on small screens.
- Prices are shown in a fictional currency presentation as plain dollar amounts with two invented values per product at most; never show a struck-through comparison price.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Deep indigo, the primary ink and brand field: #405299. Headings, body copy on light grounds, header text, footer ground, buttons on light sections, and the large colour blocks behind the philosophy and results sections all use this indigo or its inverse.
- Near-white paper: #fefeff. The default page ground, card surfaces, and text on indigo.
- Pale periwinkle wash: #cbd4eb. Soft section grounds, ingredient tab rails, hairline dividers on light grounds, and disabled or inactive states.
- Warm stone beige: #e3dbd6. Alternate section ground for the featured set and the newsletter band, giving the page a mineral, clay-like counterpoint to the indigo.
- Charcoal-black: #262525. Reserved for small print, cart drawer text, and the darkest photographic placeholder tone; never used for large fields.
- Mid periwinkle: #8193dc. Hover accents, active ingredient numbers, link underlines, and focus rings.
- Warm off-white: #fcfaf9. A barely warmer card tone used inside the results findings so they read as paper laid over stone.

Colour behaviour: the page alternates indigo, paper, stone, and periwinkle-wash grounds in long horizontal bands with hard edges, no gradients, and no drop shadows except a soft lift under the cart drawer. Text on indigo is always paper; text on paper or stone is always indigo, with charcoal only for legal small print. Borders are one-pixel hairlines in indigo at low opacity or in the periwinkle wash.

Type character: a humanist grotesque sans throughout, in the spirit of a mid-century wayfinding face — open apertures, even stroke, slightly narrow proportions. No serif anywhere. Display lines are sentence case, medium weight, tight leading around 1.05 to 1.15, and large: the hero statement sits near 56 to 72 pixels on desktop and 34 to 40 pixels on mobile. Section headings sit near 36 to 48 pixels desktop. Body copy is 15 to 17 pixels with leading near 1.55, set in narrow measures of roughly 55 to 65 characters. Eyebrow labels and numbered tags are 11 to 12 pixels, uppercase, letter-spaced widely, medium weight. Buttons and navigation links are 13 to 14 pixels, uppercase or small caps in feel, letter-spaced. Prices are tabular, same size as body, never bold. Captions under imagery are 12 pixels in indigo at reduced opacity.

Shape language: corners are mostly square. Product cards, image placeholders, and section blocks have zero radius. Small controls use 4 to 8 pixel radii, pills only for circular arrow buttons and ingredient number chips, which are fully round. Buttons are rectangular with generous horizontal padding, a one-pixel indigo border, and a flat fill that inverts on hover.

Layout rhythm: a maximum content width near 1440 pixels with side padding of about 40 pixels on desktop and 20 pixels on mobile. Sections breathe with 96 to 140 pixels of vertical padding on desktop, roughly half that on mobile. Grids use 16 to 24 pixel gutters. Numbering in square brackets, such as [1], [2], [3], [4], is a recurring editorial device for products, ingredients, and findings.

## Header and announcement behaviour

A slim announcement strip sits above the header, indigo ground, paper text, one short centred line about complimentary shipping over a threshold, 12 pixels uppercase. It scrolls away with the page rather than sticking.

The main header is transparent over the hero at load, with paper-coloured text, then becomes a solid paper bar with indigo text and a hairline bottom border once the visitor scrolls past the hero. Left: the wordmark THALASSA in spaced capitals, about 18 pixels. Centre or right-of-centre: primary links Shop, About, Contact, with Shop opening a mega-menu panel on hover or focus. Far right: Account, a search icon button, and a Cart link with a count badge showing 0. The mega-menu is a full-width paper panel listing the four ritual products plus Shop All, each row with a small square placeholder thumbnail, name, and one-line descriptor; it fades and slides a short distance when opening. The search icon expands a collapsed search field within the header bar rather than opening a separate page. On mobile the header collapses to wordmark left, cart and a Menu button right; Menu opens a full-height indigo drawer from the right with large stacked links, the four products indented under Shop, and Account, About, Contact below.

## Hero

A full-viewport photographic placeholder fills the first screen: a tall portrait-leaning image of hands working lather through dark hair against a deep indigo backdrop, labelled as a placeholder box with that caption. Content sits left of centre in the lower-left quadrant on desktop: a small eyebrow reading BOTANICAL SCALP CARE, then the display line "Plant knowledge gathered over generations, adapted for modern haircare." in paper, sentence case, across three lines. Beneath it a single rectangular outline button in paper reading Explore, which smooth-scrolls to the philosophy section. No price, no product shot, no secondary call to action. On mobile the image remains full-bleed, the headline drops to the lower third, and the button stretches to a comfortable width without becoming full-bleed.

## Philosophy statement

An indigo band with two columns on desktop. Left column, narrow: the eyebrow OUR APPROACH and a short heading "A practice of working with what is near." Right column, wider: three paragraphs of paper body copy describing a fictional highland tradition of foraged plants used for hair, practical and symbolic at once, and how that relationship to land and season still shapes formulation. Copy is invented and must stay general: materials, traditions, and relationships forming an environment; connection to cycles; care as continuity. No statistics, no named places beyond invented ones such as the fictional Vessan highlands. On mobile the columns stack, heading first.

## The four-step ritual grid

Paper ground. Eyebrow: THE COMPLETE RITUAL. Heading in uppercase display type: "A complete ritual for growth and restoration." Below, a four-column grid on desktop, two columns on tablet, one column with horizontal snap scrolling or a simple stack on mobile. Each card is square-cornered, paper ground, hairline indigo border, containing: a bracketed number tag [1] to [4] at top left; a tall 3:4 product placeholder box in periwinkle wash with a caption naming the vessel, for example "amber glass bottle, indigo label"; the product name in 18 pixel medium sans; a one-line descriptor in 14 pixel body; and a footer row with an invented price on the left and a Shop now text link with an arrow on the right.

The four fictional products: [1] Renewing Wash, "Gentle cleansing to refresh and wake the scalp", $54. [2] Renewing Mask, "Deep nourishment for stronger, more resilient lengths", $54. [3] Root Concentrate, "Concentrated scalp care for root vitality and density", $96. [4] The Complete Set, "The full system for scalp vitality, strength, and density", $184. Hovering a card lifts the placeholder image scale very slightly and inverts the Shop now link underline; the whole card is not a link, only the explicit link and the product name are.

## Ingredient explorer

Periwinkle-wash ground. Eyebrow: INSIDE THE FORMULAS. Heading: "The collective knowledge of plants." Intro paragraph, indigo on wash, explaining that each formula is built around one anchor botanical supported by a precise network of plants that treats the scalp as an ecosystem, working in synergy to give roots the conditions they need.

Below the intro, an interactive explorer. A rail of five numbered triggers, [1] to [5], presented as a horizontal row of large numerals on desktop and a swipeable row on mobile. Selecting a number activates a panel: left, a square placeholder box showing a botanical study illustration caption; right, the ingredient name in 28 pixel type, a fictional Latin-style binomial in italicised parentheses, and two short paragraphs on its role. Only one panel is visible at a time; switching cross-fades the panel and moves an active underline or filled chip to the chosen number. Arrow buttons, circular with hairline borders, step through the five in order and disable at the ends rather than wrapping.

The five fictional ingredients: [1] Highland Sorrel (Inventia sorrelia), the anchor plant, mineral-rich, framed as restoring balance in the scalp ecosystem and fortifying root anchorage. [2] White Peony Root (Inventia paeonia), framed around microcirculation and sustaining the active growth phase. [3] Coastal Tea Leaf (Inventia thea), antioxidant defence against environmental stressors. [4] Golden Gourd Seed Oil (Inventia cucurbita), lipid barrier support and comfort. [5] Meadow Flax Oil (Inventia linum), omega-rich structural support for the hair fibre and flexibility. All benefit language stays soft and cosmetic; no disease claims, no drug language.

## Featured complete set

Stone beige ground, two columns. Left: a large square placeholder box showing the three vessels grouped on stone, caption included. Right: eyebrow THE SYSTEM, heading "The Complete Set", a paragraph describing the set as designed for continuous practice, supporting growth and resilience from a healthier scalp environment, the invented price $184, and a solid indigo button reading Shop Now. Beneath the button, three small reassurance lines with simple line icons: complimentary shipping over $80, 60-day returns, carbon-aware delivery. On mobile the image stacks above the copy and the button becomes full width.

## Results, independently evaluated

Indigo ground, paper text. Eyebrow: THE EVIDENCE. Heading: "The results, independently evaluated." Intro paragraph: efficacy should be judged as a whole system, not assumed from single ingredients, because compatibility, balance, and stability matter.

Two labelled blocks follow. THE STUDY: a paragraph describing a fictional 140-day independent evaluation with 36 fictional participants, wash used per hair type, mask after, concentrate applied to the scalp once daily. THE RESULTS: three large stat figures in a row, each a big numeral near 48 pixels over a 13 pixel caption: "9.8% increase in fibre thickness", "5.4% increase in mature hair density", "88% reported improved growth". These numbers are invented for the build and must be presented as illustrative copy, never as real findings.

## Before and after gallery

Still on indigo or transitioning to paper, a horizontal slider of participant pairs. Each slide shows two portrait placeholder boxes side by side labelled Day 1 and Day 140, a caption "Participant 1" through "Participant 6", and hairline dividers. Circular arrow buttons step the slider; on mobile it becomes a swipeable snap row with one pair visible at a time. A short note above the slider explains that images show the same scalp area at the start and end of the fictional study period, captured with standardised imaging. Placeholder boxes carry captions such as "scalp close-up placeholder, day 1" so no real imagery is implied.

## Four numbered findings

Paper ground, a two-by-two grid on desktop, single column on mobile. Each finding is a warm off-white card with a bracketed number, a heading, and two short paragraphs separating measured outcomes from participant reports. [1] Thicker and stronger hair. [2] Increased density. [3] Improved growth quality. [4] Decreased shedding. Percentages inside are invented, modest, and internally consistent with the stat row, for example fibre diameter up 9.8%, shedding down 27.4%, 90% rating the ritual effective for thickness. Keep the tone clinical and quiet; no exclamation marks, no superlatives.

## Knowledge-sharing closing band

A full-width photographic placeholder band, landscape ratio, showing hands sorting dried botanicals on linen, with an overlaid indigo panel or indigo text block: heading "Knowledge is collective, created to be shared." and a paragraph about observation, experience, and exchange carrying plant knowledge forward, joined with contemporary research and independent testing. A single outline button, Shop Now, sits beneath. On mobile the panel stacks below the image rather than overlaying it.

## Newsletter band

Stone beige ground, centred narrow column. Heading: "Letters from the ritual." One sentence inviting monthly notes on scalp care and seasonal botanicals. An email input with a rectangular indigo Subscribe button attached to its right; placeholder text "Email address". Submitting shows an inline thank-you message in place of the form; no pop-up, no redirect. Small print beneath: one letter a month, unsubscribe anytime, contact hello@thalassa.example.

## Footer

Indigo ground, paper text, four columns on desktop stacking to accordions or a simple stack on mobile. Column one: wordmark and the line "Modern haircare rooted in collective knowledge." Column two, Shop: the four product names. Column three, Learn More: About Us, Delivery and Returns, Contact Us, FAQ, Privacy Policy. Column four, Connect: a social handle written as @thalassa.ritual and the .example email. A bottom hairline row carries a fictional copyright line with the current year, Privacy Policy and Terms links, a small "Site by Studio Example" credit, and a currency indicator reading USD. Footer links underline on hover; nothing in the footer opens a modal.

## Cart drawer

Clicking Cart opens a right-side drawer over a dimmed page: heading "Your Cart", an empty state reading "Your cart is empty" with a Continue Shopping button, and below it a small featured card for a fictional Discovery Set with a Shop Now link. A shipping note block lists fictional terms: standard shipping $6, complimentary over $80, delivery in four to six working days. The drawer closes via a close icon, the backdrop, or the Escape key, and traps focus while open. No checkout is implemented; any checkout button is disabled with a note that this is a demonstration storefront.

## §8A Motion Table

Motion is quiet and functional. Rendered capture evidence takes precedence, then measured stylesheet values, then script literals; anything not observed is marked not recorded and must not be invented. Third-party pop-up, consent, loader, and spinner artefacts are excluded from genuine counts and must not be rebuilt.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load and scroll | Header bar | Background and text colour settle from transparent-over-hero to solid paper | 400 ms | ease-in-out | Rendered capture, both viewports |
| Scroll | Header inner row | Top offset shifts as the bar condenses | 400 to 500 ms | ease-in-out | Rendered capture, both viewports |
| Hover or focus | Navigation links and icons | Colour shifts toward mid periwinkle; icon strokes follow via fill | 300 to 500 ms | ease to ease-in-out | Rendered capture, desktop dominant |
| Hover or focus | Mega-menu panel and collapsed search | Opacity and visibility fade with a short transform settle | 500 ms | ease-in-out | Rendered capture, desktop |
| Click | Search icon | Collapsed search field expands; surrounding links shift with margin and width transitions | 400 ms | ease-in-out | Rendered capture, both viewports |
| Click | Mobile Menu button | Menu icon colour settles; drawer behaviour itself not recorded | 400 ms | ease-out | Rendered capture, mobile |
| Scroll into view | Ingredient explorer tabs | Tab colour, opacity, and visibility cross-fade as the active panel changes | 300 ms | ease | Rendered capture, desktop dominant |
| Click or swipe | Ingredient number triggers | Active number colour and underline state change | 300 ms | ease | Rendered capture, desktop |
| Scroll into view | Product and gallery imagery | Image opacity fade as slides become active | 400 ms | ease-in-out and ease | Rendered capture, desktop |
| Hover | Buttons and text links | Background, border, and colour invert | 300 ms | ease | Measured stylesheet, most common transition |
| Hover | Card imagery | Slight scale settle | 500 ms | ease | Measured stylesheet, most frequent duration |
| Autoplay | Announcement strip marquee keyframes exist in stylesheet | Horizontal loop | not recorded | linear in stylesheet | Stylesheet keyframes only, not observed running |
| Autoplay | Underline slide-in and slide-out keyframes | Link underline sweep | not recorded | ease | Stylesheet keyframes only |
| Slider step | Before-and-after and ingredient sliders | Slide translation via script | 500 ms script literal for slider speed | not recorded | Script literal, corroborated by 400 ms tab transitions |
| Reveal on scroll | Section headings and paragraphs | Opacity rise | not recorded | not recorded | Not observed as a distinct rendered event; keep subtle or omit |
| Drawer open | Cart drawer and mobile menu drawer | Slide from right | not recorded | not recorded | Not captured; choose 350 to 450 ms ease-out as a build default, labelled unmeasured |
| Newsletter submit | Form to thank-you swap | Inline fade | not recorded | not recorded | Not observed |

Genuine rendered motion was plentiful on desktop and present on mobile, dominated by 300 ms ease colour, opacity, and visibility transitions on navigation, tabs, and pseudo-element underlines, plus 400 ms ease-in-out layout shifts in the header and search. No consent control was clicked during observation; a third-party newsletter pop-up appeared and its slide and fade artefacts were excluded, and the pop-up itself must not be rebuilt.

## Responsive

Breakpoints measured in the stylesheet cluster at 768, 992, 1150, and 1680 pixels, with a further small-screen adjustment near 750 pixels. Treat 992 as the main tablet-to-desktop hinge and 768 as the phone hinge.

Desktop at 1440 by 900: full header with mega-menu, four-column ritual grid, two-column philosophy and featured set, five-number ingredient rail with side-by-side panel, three-stat row, two-by-two findings grid, four-column footer. Page height is long, roughly nine to ten viewport heights of scrolling.

Mobile at 390 by 844: header collapses to wordmark, cart, and Menu; hero headline moves to the lower third; ritual grid stacks or snap-scrolls; ingredient rail becomes a swipeable number row with the panel stacked image-over-text; stats stack vertically with hairline separators; before-and-after shows one pair at a time; findings and footer stack; newsletter input and button stack full width. Both viewports were observed in rendered capture, so these behaviours are evidenced rather than assumed; intermediate widths between 768 and 992 were not separately captured and should interpolate the grid column counts sensibly.

Touch: sliders support swipe with snap points, arrow buttons remain visible on touch devices, and hover-only states must have focus and tap equivalents. Text never drops below 12 pixels, and tap targets stay at or above 44 pixels.

## What does not exist

- No cookie or consent banner, and no pop-up newsletter modal; the newsletter is an inline band only.
- No discount codes, sale badges, countdowns, or urgency copy.
- No star ratings, review widgets, or testimonial carousel.
- No blog index, journal grid, or article cards on the homepage.
- No shade finder, quiz, or diagnostic tool.
- No account dashboard; Account is a plain link.
- No live chat widget.
- No video hero or autoplaying media; imagery is still placeholder boxes.
- No multi-currency switcher beyond a static currency label in the footer.
- No real checkout; the cart drawer is a demonstration surface only.

## Build

Build one self-contained homepage. Structure it as header, main with the sections in the order specified, footer, and the cart drawer plus mobile menu drawer as overlays. Use CSS custom properties for the seven palette colours, the type scale, and the three core durations of 300, 400, and 500 milliseconds. Implement the ingredient explorer and the before-and-after slider with a small vanilla script: index state, arrow buttons, keyboard arrows when focused, swipe via scroll-snap on mobile, and aria-selected or aria-current on the active number. Implement header state with an intersection observer on the hero. Implement drawers with focus trapping, Escape to close, and backdrop click to close. Placeholder boxes are divs with the wash or stone ground, a centred caption, and fixed aspect ratios: hero full viewport, product 3:4, ingredient 1:1, featured set 1:1, before-and-after 4:5, closing band 16:7 on desktop and 4:3 on mobile. Respect prefers-reduced-motion by disabling marquee, slider autoplay, and reveal fades, and by shortening transitions to near-instant.

## Verify

- Palette audit: exactly the seven listed hex values appear, and no others.
- Copy audit: no real brand, place, person, product, or statistic appears; every price and percentage matches the fictional values in this specification; contact details use .example only.
- Header: transparent over hero, solid after scrolling, mega-menu opens on hover and focus, search expands inline, cart count reads 0.
- Ritual grid: four cards, bracketed numbers, prices, and Shop now links all present and focusable.
- Ingredient explorer: five numbers, one panel at a time, arrows disable at the ends, keyboard operable, active state visible without relying on colour alone.
- Results: stat row, six before-and-after pairs with Day 1 and Day 140 labels, four findings cards.
- Motion: transitions use 300, 400, or 500 milliseconds with ease or ease-in-out as tabled; nothing marked not recorded is presented as measured; reduced-motion preference is honoured.
- Responsive: check 1440 by 900 and 390 by 844 first, then 768 and 992 hinges; no horizontal scrolling, no overlapping text, tap targets at least 44 pixels.
- Absence check: no consent banner, no pop-up, no ratings, no countdown, no live chat, no external imagery.
- Accessibility: heading order is sequential, placeholder captions are readable by assistive technology as image descriptions, focus rings are visible in mid periwinkle, and colour contrast of indigo on paper and paper on indigo passes AA for body text.
