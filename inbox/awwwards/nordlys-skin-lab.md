---
title: Nordlys Skin Lab
sourceUrl: https://faceformula.com/
siteType: Fashion & Beauty
author: tole
tags: skincare-storefront, mega-menu, product-carousel, collection-slides, clinical-beauty
---

# Nordlys Skin Lab

## Role

You are a front-end developer building a fictional science-led skincare storefront for Nordlys Skin Lab, a northern clinical beauty brand with eighteen years of treatment-room experience behind it. Build one long page that contains, in this order: a slim announcement bar, a header with a centred wordmark, a large static mega-menu panel directly below the header, a full-width hero, a sliding-style product row presented as a calm grid, a brand statement, an intelligent-skin statement, a find-your-routine product section, five collection slides, a partner-clinic statement, a journal section, an about section with story, values and journal entries, and a footer with grouped link lists and an inert newsletter control. The about material lives as a section on the same page rather than as a separate route. Every photograph and every moving-image area is a labelled placeholder box; no real media, external asset, web font, script library, or network request is loaded. Navigation, buttons, product cards, collection links, journal links, footer links, and the newsletter control are presentational only: they open nothing, submit nothing, add nothing to a basket, and navigate nowhere. There is no working search, account area, basket drawer, region picker, checkout, product detail page, or article page in this build.

## Goal

The page should feel pale, clinical, and quietly northern: blue-grey and off-white grounds, soft sage-grey-green panels, dark slate-blue text, white packaging shapes inside the placeholders, and one strong deep-blue accent reserved for a signature product family and small moments of emphasis. Display headings are large and elegant in a serif character; navigation, labels, badges, and buttons are small, plain, widely spaced, and uppercase; body copy is small and unadorned. The commerce is dense — more than twenty priced products, five collections, a deep mega-menu — yet the spacing stays airy and the hierarchy stays calm, so the page reads as a clinic that happens to sell rather than a discount shop. Motion is a single soft gesture repeated with discipline: sections and collection slides fade in while rising a short distance over one second as they enter view, and mega-menu items fade in while settling down from slightly above, staggered by small delays. Hover underlines grow under header links. Everything else rests still, fully opaque, and readable; nothing loops for attention and nothing blocks the first screen.

## Rules

- Use only the fictional brand, product names, collection names, people, prices, counts, and copy written in this prompt. Invent no further products, claims, ratings, reviews, press logos, ingredient panels, statistics, addresses, or contact details.
- Keep colour to the measured hex values listed in the palette section. Every other tone is a named colour word or an opacity mix of a measured value; never add a new hex value, and never use rgb, rgba, hsl, or hsla notation.
- Describe type by character only. Name no proprietary or real font family anywhere in the build.
- Motion follows the motion table exactly. Rendered timings come first, measured stylesheet values second. Anything marked not recorded stays settled in its final readable state with no invented duration, delay, easing, or visual change.
- The mega-menu is a static panel below the header whose items stagger in on load; it is not a hover overlay in this build, even though the reference behaviour opens on hover.
- The region line in the header is static text. No region dialog, country list, or currency switcher is built.
- Search, account, and basket labels are inert text. No search overlay, suggestion list, account form, basket drawer, or checkout is built.
- Moving-image areas are still placeholder panels. No video element, autoplay, or playback control is built.
- The newsletter control is inert text with a join label; it is not a working form, accepts no submission, and shows no success or error state. The only email-style pattern permitted anywhere, if one is ever needed, is a fictional address on the .example domain, such as hello@nordlys-skin-lab.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero photograph, white gel-cream jar on pale stone".
- Respect reduced-motion preferences: under reduced motion every fade, rise, stagger, and underline growth is skipped and all content rests settled and fully opaque.
- No banner, popup, chat widget, award badge, consent prompt, or privacy slideout appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values, assigned to the tones observed on screen:

- Pale blue-grey #f2f5f8: the lightest section ground and the announcement-bar family.
- Mist grey: secondary pale panels and placeholder fills in the blue-grey family.
- Sage panel #e4e8dd: soft sage-grey-green statement and collection panels.
- Hairline grey: dividers, card borders, and quiet rules.
- Slate blue #202f3b: primary heading and body text.
- Deep slate #3b505a: secondary text, labels, and footer detailing.
- Muted steel #58737e: captions, prices at rest, and small metadata.
- Deep product blue #136f99: the strong blue accent for the signature serum family and small emphasis.
- Bright product blue: a lighter step of the same accent, used sparingly for links and badge detailing.
- White #ffffff: card faces, packaging shapes inside placeholders, and text on dark grounds.

Colour beyond these values is described in words only: off-white for the page ground between pale sections, white packaging, pale stone and soft daylight in the photography placeholders, and a deep blue bottle shape for the signature serum. Set those tones as named colour words or opacity mixes of the measured values, never as new hex values.

Typography is described by character only. Display headings use a large elegant serif with fine contrast and generous line spacing, set in sentence case and allowed to run wide. Navigation, eyebrows, badges, buttons, and footer headings use a small plain sans-serif in uppercase with wide letter spacing. Body text, product subtitles, and prices use a plain small sans-serif at a comfortable reading size. A monospace character may appear for tiny metadata labels such as item counts and dates. If generic stacks are needed, use a serif stack for display, a sans-serif stack for interface and body, and a monospace stack for metadata, letting size, weight, case, and spacing carry the hierarchy.

## §2 Announcement bar and header

A slim announcement strip sits at the very top on the palest ground, centred small uppercase text reading "Free delivery on orders above 750 kr". It is static: no rotation, marquee, countdown, or close button is built. Below it, the header is a single calm row. On the left, four navigation labels in widely spaced uppercase: "Shop", "Collections", "About us", and "Signature treatments". In the centre sits the wordmark "Nordlys" in the display serif, larger than the navigation and clearly the page's anchor. On the right, static region text reading "Shipping to: Northern region / kr", followed by the inert labels "Search", "Account", and "Basket (0)". Hovering a header label grows a thin underline beneath it; the search label's underline was the one directly observed, and the same quiet treatment may extend across the header labels without inventing any other hover change. No icon set, logo graphic, sticky shrink behaviour, or mobile drawer is specified from observation; on narrow screens the header wraps so the wordmark stays centred and the labels remain reachable, as a build necessity rather than a verified pattern.

## §3 Mega-menu panel

Directly below the header sits the mega-menu as a static, full-width panel on white or the palest blue-grey, divided into calm columns with small uppercase column headings and plain link lists. Its items stagger in on load with the one-second fade-and-settle described in the motion table. The columns are:

- "By demand": See all, New arrivals, Customer favourites.
- "By type": Cleanser, Exfoliation, Serum, Eye care, Masks, Moisturiser, Sun protection, Body, Speciality.
- "By concern": Acne and impure skin, Aged skin, Atopic skin, Combination skin, Dry skin, Hyperpigmentation, Rough textured skin, Oily skin, Perioral sensitivity, Redness-prone skin, Flaking scalp-adjacent skin.
- "Collections": Core (12 items), Clarity (7 items), Longevity (9 items), Calm (5 items), Sunlight (5 items), and a final link reading "View all collections", with the five collections also shown as small tiles carrying labelled placeholder boxes.
- "About us": About us, Product philosophy, Our story, Signature treatments.

Every entry is inert. The panel does not open, close, follow the pointer, or change when header labels are hovered in this build; the stagger on load stands in for the reference hover opening, using the same measured duration and delays. Keep the columns airy, the counts in muted steel, and the tile placeholders pale with white packaging shapes.

## §4 Hero

The hero is a large photographic area with a still placeholder box labelled "Placeholder: hero photograph with a white gel-cream jar in soft northern daylight", filled from the pale blue-grey and sage family with a white packaging shape. Over or beside it, in the large display serif, sits the heading "The gel cream you have known and loved", followed by the supporting line "The signature gel cream, hydrating and smoothing for a radiant complexion", and one inert uppercase button reading "Shop now". The composition is spacious and quiet: photography carries the screen, text occupies a calm block, and no price, rating, badge, scroll indicator, secondary button, or social-proof strip is added. The hero rests in its final state; no entrance timing specific to the hero was separately established, so no hero-only animation is invented beyond the page-wide reveal where it applies.

## §5 Product row

Below the hero, a sliding-style product row is presented as a calm, even grid of product cards on off-white. Each card shows a labelled placeholder box for the product photograph — white packaging on a pale ground, with a deep blue bottle shape for the signature serum — a badge where listed, the product name, a one-line subtitle, and the price. Badges read "Bestseller" or "New" in small uppercase. There are exactly twenty-two products, in this order:

- "Nordlys Gel Cream" — Multi-tasking moisturiser — 375,00 kr — Bestseller
- "Winter Calendar 2026" — Seasonal discovery calendar — 2.990,00 kr — New
- "Deepwater Serum" — Pro-ageing hydration serum — 1.390,00 kr
- "Spot Rescue Paste" — Antibacterial spot treatment — 790,00 kr
- "Barrier Restore Balm" — Long-lasting barrier repair — 749,00 kr
- "Redness Calm Serum" — Anti-inflammation treatment — 1.290,00 kr
- "Vitamin C Booster" — Instant antioxidant protection — 1.190,00 kr
- "Oil Balance Serum" — Pore-refining serum — 599,00 kr
- "Night Recovery Boost" — Nourishing retinol night serum — 1.190,00 kr
- "Overnight Smoothing Serum" — Brightening glycolic treatment — 890,00 kr
- "Advanced Vitamin A Serum" — Advanced pro-ageing treatment — 1.490,00 kr
- "Clarity Gel-Cream" — Clarifying treatment gel — 845,00 kr
- "Clarifying Vitamin A Serum" — Targeted blemish control — 1.290,00 kr
- "Hydrogel Eye Patches" — Refreshing eye masks — 549,00 kr
- "Tri-Peptide Eye Cooler" — Cooling eye gel — 690,00 kr
- "Depuff Eye Stick" — Instant cooling eye treatment — 449,00 kr
- "Pro-Ageing Eye Cream" — Collagen-boosting eye cream — 1.190,00 kr
- "Pro-Ageing Firming Cream" — Collagen-boosting moisturiser — 1.390,00 kr
- "Firming Body Cream" — Pro-ageing body treatment — 990,00 kr
- "Balancing Hydration Cream" — Mattifying daily moisturiser — 699,00 kr
- "Smoothing Body Lotion" — Glycolic exfoliating lotion — 699,00 kr
- "Super Hydration Cream" — Essential daily moisturiser — 890,00 kr

No ratings, review counts, discount strike-throughs, shade selectors, quantity controls, or per-card buttons are added. Cards reveal with the page-wide fade-and-rise as they enter view, then rest still; no carousel arrows, drag behaviour, or auto-advance is built, because no such motion was established.

## §6 Brand statement

A sage-grey-green panel carries two paraphrased display headings, "Grounded in the north" and "Led by biology", above a short statement in plain body text: formed by a cold climate and a level-headed mindset, the brand prizes honesty, resilience, and balance, and carries that outlook into skincare — science-led preparations that back what skin already knows how to do, using focused actives, clever delivery, and deliberate ingredients. An inert "Continue reading" link closes the panel. A labelled placeholder box beside or behind the text reads "Placeholder: coastal northern landscape in pale morning light". The panel reveals with the one-second fade-and-rise on scroll.

## §7 Intelligent skin

A pale section carries the display heading "Your skin is intelligent" and one short paragraph: skin already knows its job; it only needs the right support to do it better. Keep the section spare — heading, paragraph, generous white space, and optionally one labelled placeholder box reading "Placeholder: close portrait in soft daylight, calm skin". No ingredient tiles, percentage claims, press logos, or before-and-after imagery are added, because none belong to the verified structure of this section.

## §8 Find your routine

A section headed "Find your routine" in the display serif shows two product cards in the same card language as the product row:

- "Micro-Hydra Balance Mask" — Microcurrent sheet mask — 249,00 kr
- "Gentle Foam Cleanser" — Gentle foam cleanser — 199,00 kr

An inert "More products" slider-style control sits with the cards as a label only; it moves nothing. No filter bar, quiz, diagnostic questions, or recommendation logic is built.

## §9 Collection slides

Five collection articles follow, each a wide slide with a labelled placeholder box, a display-serif collection name, its item count, a short description, and an inert link reading "View the collection". The slides reveal with the measured one-second fade-and-rise as they enter view, with the slide text and link delayed slightly behind the slide itself. In order:

- "Core" — 12 items. The most universal, hard-working products, built to firm, balance, and back skin through every stage of life, and right for every skin type.
- "Clarity" — 7 items. Made for skin with too much oil, congestion, and inflammation, using soothing, purifying ingredients that back the barrier, clear breakouts, calm irritation, and bring back clarity.
- "Longevity" — 9 items. Focused on keeping skin in good condition, springy, and healthy over the long term, with strong actives and new ingredients that aid renewal, address signs of ageing, and build tougher, more resilient skin.
- "Calm" — 5 items. Made for delicate skin and its natural barrier, using gentle, skin-friendly ingredients that ease redness and discomfort and bring back balance.
- "Sunlight" — 5 items. Sun care that does more, pairing modern UV filters with caring, nourishing ingredients to shield skin from sun damage while keeping it hydrated and glowing.

Alternate the pale and sage grounds quietly between slides. No slide auto-advances, and no dot or arrow control is built.

## §10 Partner clinics and journal

A statement section carries the line "Skin follows biology, not a number — preparations built around what skin does, not how old it is", followed by the data line "More than 350 partner clinics and shops across the region give personal, expert advice on finding the right products for your skin", and an inert link reading "Find a store near you". Below it, a journal section headed "Journal" in widely spaced uppercase carries the line "Skin shifts over time. We are here to help you read those changes" and an inert "Browse articles" link. No article cards, titles, or dates are invented for this homepage journal section; it is a heading, a line, and a link with breathing room.

## §11 About section

The about material follows on the same page under the display heading "About us". An eyebrow line reads "Welcome to the brand". The story paragraph tells of a northern skincare brand with eighteen years of clinical know-how behind it, making intelligent skincare designed to last — preparations that team up with the skin's own biology to back long-term health and resilience. A continuation explains that the work started in clinical skincare, centred on ingredients with proof behind them and results you can measure, and that skin is seen today as a living system that has to mend, defend, and renew itself day after day, helped by strengthening the barrier, easing reactivity, and aiding regeneration with proven actives in effective concentrations alongside hydrating, soothing, fortifying support. A labelled placeholder box reads "Placeholder: clinic interior, pale wood and white treatment beds".

A subsection headed "Grounded in the north" explains that the approach comes from a cold climate and outlook where toughness, balance, and respect for nature's rhythms shape daily life — building skin up rather than overcorrecting it, backing its systems rather than forcing them. A subsection headed "Made to last" returns to skin as a living system and rejects one-size-fits-all skincare, closing on the thought that every face has its own routine. A pull-quote follows, attributed to "Ingrid Solheim, Head of Products": skin defends you daily, even as what it can do shifts with time, and these preparations back that system so skin can keep doing its best work for as long as possible.

A subsection headed "Why Nordlys?" lists four attributes as quiet labels: "Cruelty-free", "Clinically tested", "All types of skin", and "Highly effective". A subsection headed "Our values" lists seven values, each with a short description: "Personalised for you" — skincare and routines made for each person, shaped by what customers tell us; "Empowering all ages and stages" — products for every stage of life, honouring how different skin can be in type, tone, and experience; "Clean, active ingredients" — preparations powered by science with clean, effective ingredients; "Community-driven" — people first, with customer voices shaping each preparation; "Problem-solvers at heart" — dermatologists and skin therapists in clinics rely on the products for quick, real results; "Built on trust" — openness, dependability, and products that do what they promise, from a female-founded brand grounded in northern craft tradition; "Embracing change with confidence" — open to change and new ideas, moving forward boldly yet thoughtfully.

A subsection headed "From our journal" lists three dated entries as inert links: "Summer skin prep" (30.04.2026), "Signature treatments" (26.03.2025), and "What makes skincare intelligent?" (23.02.2026). A closing subsection headed "Continue exploring" carries two inert links: "Product philosophy" and "Our story".

## §12 Footer

The footer sits on the palest ground or white, organised as static grouped lists with small uppercase headings: "Type" (Cream, Sun protection, Special), "Concerns" (Perioral sensitivity), "Collections" (Core, Clarity, Longevity, Calm, Sunlight), "Customer service" (Contact, Skin analysis), "Explore" (Stores, Treatment), "Professional" (Professional orders, Academy, Marketing assets), and "Follow us" (Facebook, Instagram, YouTube, TikTok) as text labels only, with no icon graphics. A newsletter block carries the line "Join for the latest updates from the brand" with an inert "Join" control; it is not a working form and collects nothing. Policy links read "Refund policy", "Shipping policy", and "Terms of service", and the closing line reads "© 2026 Nordlys Skin Lab". Every footer entry is inert. The groups render as static lists at every width; no expanding or collapsing behaviour is built.

## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured, desktop at 1440 by 900 and mobile at 390 by 844, each scrolled through the full page with hover passes at each scroll step. The desktop capture recorded 500 animation-started events and the mobile capture recorded 137. The dominant designed gesture in both is the one-second fade: on desktop, 57 fade-and-settle animations on menu-style items, staggered by delays of 40, 50, 80, 100, 120, 150, 160, and 200 ms; on mobile, 9 of the same settle animations with delays from 0 to 200 ms, plus 3 fade-and-rise animations with no delay. Short property transitions on panels and controls — opacity, translate, scale, and visibility — ran mostly between 200 and 500 ms on desktop under the same soft overshoot easing, and colour transitions ran at 700 ms in both viewports. A 600 ms linear spinning indicator was recorded 36 times in each viewport on small graphic elements; it belongs to loading states, is not part of the page design, and is not reproduced. Third-party dialog fade animations around 350 to 400 ms were also recorded; no dialog is built, so they are not reproduced either.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Scroll into view | Sections and the five collection slides | Fade in while rising a short distance, from transparent and 0.625rem below rest to fully opaque at rest | 1000 | 0; slide text 50, slide link 100 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | opacity 0 → 1; translateY 0.625rem → 0 |
| Load (standing in for hover opening) | Mega-menu items and collection tiles | Fade in while settling down from slightly above, from transparent and 0.625rem above rest to fully opaque at rest; 57 recorded on desktop, 9 on mobile | 1000 | 50, 100, 150 for menu items; 40, 80, 120, 160, 200 for collection items | cubic-bezier(0.16, 1.08, 0.38, 0.98) | opacity 0 → 1; translateY -0.625rem → 0 |
| Scroll into view, mobile | A small number of rising elements | Fade in while rising, as the section reveal; 3 recorded on mobile with no delay | 1000 | 0 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | opacity 0 → 1; translateY 0.625rem → 0 |
| Hover / panel state change | Header-adjacent panels and overlay-style containers | Short combined transitions of opacity, translate, scale, and visibility as panels show and hide; recorded repeatedly on desktop, far fewer on mobile | 200–500 | 0 | cubic-bezier(0.16, 1.08, 0.38, 0.98) for most; a minority used cubic-bezier(0.48, 0.04, 0.52, 0.96) at 250 ms or cubic-bezier(0.22, 1.1, 0.48, 1) at 300 ms | opacity, translate, scale, visibility between hidden and shown states; exact start values not recorded per element |
| Hover | Header labels, including Search | A thin underline grows beneath the label; rendered scale transitions of 200 ms and up to 1000 ms were recorded on underline-style pseudo-elements | 200 on hover in, up to 1000 settling | 0 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | underline scaleX 0 → 1, origin shifting with direction |
| Hover / state change | Buttons and bordered controls | Colour, background-colour, and border-colour transitions; 12 recorded on desktop, 29 colour transitions on mobile | 700 | 0, occasionally 200 | cubic-bezier(0.16, 1.08, 0.38, 0.98) | colour values between rest and hover states; exact colours not recorded per element |
| Load / scroll | Small graphic loading indicators | A linear spin, recorded 36 times in each viewport; a loading state, not page design, and not reproduced in this build | 600 | 0 | linear | rotate 0deg → 360deg, repeating |
| Load | Third-party dialog elements | Short fade and slide dialog entrances around 350–400 ms; no dialog is built, so not reproduced | 350–400 | 0 | linear at effect level | not recorded |
| Scroll | Region prompt | A region prompt appeared once while scrolling in the original observation and was dismissed; no duration was measured and no prompt is built — the header region line is static text | not recorded | not recorded | not recorded | not recorded |
| Load | Hero moving-image area | Still placeholder only; no playback, duration, or loop is built | not recorded | not recorded | not recorded | not recorded |
| Click | Footer groups | Static lists; no expanding or collapsing motion is built | not recorded | not recorded | not recorded | not recorded |
| Click | Newsletter join control | Inert; no submission, success, or error motion is built | not recorded | not recorded | not recorded | not recorded |
| Click | Product row and collection slides | No carousel advance, drag, or slide-change motion was established; cards and slides rest in place after their reveal | not recorded | not recorded | not recorded | not recorded |

Measured stylesheet values that had no observed element — a 25-second marquee, a 15-second accordion scale, announcement text rotation at 500 ms, and skeleton, loader, and spinner timings — are inspection-only and must not be applied to any element. Every designed reveal runs once and comes to rest. Under reduced-motion preferences, all of the above is skipped and every element rests settled and fully opaque.

## Responsive

Responsive behaviour was only partly verified, and the limits matter. The original observation covered a desktop viewport; a later rendered capture ran at both 1440 by 900 and 390 by 844, scrolling the full page in each. The mobile page was shorter overall than the desktop page, the one-second fade gesture appeared in both viewports — as the settle variant on menu-style items and, on mobile, three rise variants with no delay — and the differences were in volume: far fewer panel transitions and menu staggers on mobile, and more 700 ms colour transitions. That capture establishes that the page renders and animates at a phone width; it does not establish the exact mobile layout. So build responsively in the straightforward way the sections imply: the header wraps with the wordmark kept centred, mega-menu columns stack into a single column of lists, the product grid becomes one or two columns, collection slides stack with placeholder above text, values and footer groups stack, and text never overflows its card or panel at phone width. Treat those arrangements as build necessities, not verified facts. Do not invent a hamburger drawer, sticky buy bar, bottom navigation, or breakpoint-specific content that was not observed. The motion table timings apply unchanged at both sizes.

## What does not exist

- No working search overlay, suggestion list, account area, basket drawer, checkout, product detail page, article page, or separate about route exists in this build; those labels are inert.
- No region dialog, country list, or currency switcher exists; the header region line is static text.
- No banner, popup, chat widget, award badge, consent prompt, or privacy slideout appears anywhere on the page.
- No real photography, video, logo graphic, icon set, or external asset is loaded; every image and moving-image area is a labelled placeholder box, and no video element or autoplay exists.
- No ratings, review counts, press logos, ingredient panels, percentage-result claims, or before-and-after imagery exist anywhere.
- No carousel arrows, drag behaviour, auto-advance, slide dots, filter bar, quiz, or recommendation logic exists.
- No working newsletter form, email capture, success state, or error state exists; the join control is inert text.
- No expanding or collapsing footer behaviour exists; footer groups are static lists.
- No marquee, rotating announcement, skeleton screen, loader, or spinning indicator is built, despite measured values existing for such states.
- No prices, counts, dates, or claims exist beyond those written in this prompt. The only email-style contact pattern permitted is a fictional address on the .example domain, and the only links permitted are inert in-page anchors.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio, and no network requests. Use only the seven measured hex values from the palette section, plus named colour words and opacity mixes of those seven for every other tone; use no rgb, rgba, hsl, or hsla notation, and no hex value beyond the measured seven. Use a generic serif stack for display headings, a generic sans-serif stack for interface and body text, and a generic monospace stack for tiny metadata. Lay the page out in the exact section order specified: announcement bar, header, mega-menu panel, hero, product row, brand statement, intelligent skin, find your routine, collection slides, partner clinics, journal, about section, footer. Every photograph and moving-image area is a labelled placeholder box. Implement the motion table faithfully: sections and collection slides fade and rise over 1000 ms as they enter view, with slide text delayed 50 ms and slide links 100 ms; mega-menu items fade and settle over 1000 ms on load, staggered at 50, 100, and 150 ms for menu items and 40, 80, 120, 160, and 200 ms for collection items, all under cubic-bezier(0.16, 1.08, 0.38, 0.98); header underlines grow on hover; button and border colour transitions run at 700 ms. Do not reproduce the spinning loading indicator, the third-party dialog fades, or any inspection-only marquee, accordion, rotator, skeleton, or loader timing. Nothing loops, nothing autoplays, nothing submits, and every control is inert. Honour reduced-motion preferences by presenting every element settled and fully opaque with no entrance motion. Keep all copy exactly as written in this prompt.

## Verify

Check the finished page against this list before calling it done. The section order matches the specification exactly, from announcement bar to footer, with no extra section added and none missing. The header shows the four navigation labels, the centred wordmark, the static region line, and the inert search, account, and basket labels. The mega-menu panel shows all five columns with the correct entries, counts, and collection tiles, staggering in once on load. The hero shows its placeholder, heading, supporting line, and single inert button, and nothing else. The product row shows exactly twenty-two cards with the correct fictional names, subtitles, prices, and the two badges, with placeholder boxes and no ratings or per-card buttons. The brand statement, intelligent-skin, find-your-routine, collection, partner-clinic, and journal sections carry exactly the copy written here. The five collection slides show the correct names, counts, and descriptions and reveal over 1000 ms on scroll. The about section shows the story, both subsections, the attributed quote, the four attributes, the seven values, the three dated journal entries, and the two exploring links. The footer shows all seven groups, the inert join control, the three policy links, and the closing line. Only the seven measured hex values appear anywhere in the code, with all other tones as named colour words or opacity mixes, and no rgb, rgba, hsl, or hsla notation appears at all. Motion timings match the table — 1000 ms reveals and staggers with their recorded delays, 700 ms colour transitions, growing header underlines — and no looping animation, spinner, marquee, dialog, or invented timing exists. At a phone width around 390 pixels the page stacks cleanly with no horizontal overflow, and under reduced motion everything rests settled and readable. No banner, popup, or consent prompt appears at any point.
