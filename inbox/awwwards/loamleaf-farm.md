---
title: Loamleaf Farm
sourceUrl: https://greenroots-agriculture.webflow.io/
siteType: Food & Drink
author: tole
tags: organic-farm, video-hero, produce-boxes, pricing-plans, testimonial-carousel
---

# Loamleaf Farm

## Role

You are a front-end developer building the website of Loamleaf Farm, a fictional organic farm and produce-delivery business, as one self-contained page. The page opens with a full-screen aerial view of farmland — rows of crops, a tractor track, hedgerows in greens and browns — carrying a large heavy headline, one short paragraph, and two pill buttons, with the farm wordmark and four navigation labels resting over the top of the image. Below the hero the page settles into a calm sequence of light sections: a strip of four farm statistics, an introduction to the farm's produce, a four-column grid of what the farm grows, a services list beside a large photograph, a two-column "why choose us" block, a horizontal carousel of customer words, a sustainability statement band, three pricing plans for weekly harvest boxes, a short list of frequently asked questions, a dark-green call-to-action band, and a dark-green footer with contact details. There is no shop, cart, checkout, account system, booking flow, or working form anywhere in the build. Every photograph and the hero film are labelled placeholder boxes; no real media is loaded.

## Goal

The page should feel like morning light over a working field: fresh, plain-spoken, and trustworthy rather than luxurious. White and pale cream grounds carry most of the page, dark green does the talking in headings and in the two deep bands near the end, mid-green accents mark labels and small details, and pale yellow pill buttons provide the one warm, sunny note that repeats from the hero to the final call to action. Type is friendly and unpretentious — a bold rounded sans-serif for the wordmark and headings, a plain small sans-serif for body copy — set large and heavy in the hero and quiet everywhere else. Sections breathe with generous vertical padding and a single centred content column, so the visitor reads the page as a slow walk down the farm lane: the land first, then the numbers, then the produce, then the people who buy it, then the price of a weekly box. Motion is minimal and honest: the hero image drifts slowly as a looping aerial film would, small controls answer hover with a soft fill, and everything else rests settled and readable. Nothing bounces, spins for decoration, slides in from an edge, or chases the visitor down the page.

## Rules

- Use only the fictional farm name, copy, statistics, services, plans, questions, and contact details written in this prompt. Invent no further products, people, testimonials, prices, or addresses.
- Keep the palette to the single measured hex value in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is described in words only and set as a named colour word or mixed from black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The four service cards carry the identical description sentence, exactly as written. Do not vary, shorten, or improve it per card.
- The three pricing plans list the identical four features, exactly as written. Only the plan name and price differ between columns.
- The produce grid and the testimonial carousel carry headings and labels only: no invented product names, prices per item, customer names, or testimonial quotes are added.
- The frequently asked questions are questions only. No answers are invented, and the rows do not open.
- Every photograph and the hero film are labelled placeholder boxes with flat named-colour fields. No real media is loaded and no placeholder is given photographic texture or invented detail beyond its label.
- The only controls that respond are the hover fills described in the motion table. Navigation labels, buttons, the carousel arrow, and the question rows are inert: they navigate nowhere, submit nothing, and open nothing.
- Respect reduced-motion preferences: under reduced motion the hero placeholder rests completely still and every hover fill changes instantly.
- No banner, chat widget, award badge, pop-up, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colour, and only this one hex value:

- Pale yellow-green #ebf1b1: the soft sunny fill of the pill buttons and of hover states, including the round carousel arrow filling on hover. It is the warm accent of the page and is never used for body text.

Only one hex value was confidently measured, so every other colour is described in words only: white and pale cream for the alternating section grounds; dark green for headings, the call-to-action band, and the footer band; mid-green for small labels, accents, and the statistic numerals' supporting details; black for body text; and the greens and browns of the aerial farmland inside the hero placeholder — crop-row green, hedgerow green, ploughed-earth brown, and a pale track. Placeholder boxes use flat named-colour fields in the tones named in their labels, never new hex values. Text over the hero placeholder and over the two dark-green bands is white; text on light grounds is black with dark-green headings. The overall impression is a cream page with deep green structure and one pale yellow-green note of sunlight repeated at every call to action.

Typography by character only, never by name. One family voice carries the whole site: a bold rounded sans-serif for the wordmark, section headings, plan names, and prices, friendly and slightly soft at the corners, and a plain small sans-serif of the same character for body copy, labels, buttons, and footer text. The hero headline is the same voice at its largest and heaviest, set across two or three lines. Section headings are large, bold, and dark green, usually paired with a smaller subheading line beneath or above them. Statistic numerals are bold and larger than their labels. Buttons are small, bold, and dark text on the pale yellow-green fill, fully rounded into pills. Body copy is small, regular weight, and generously line-spaced. No serif, script, or monospace voice appears anywhere.

## §2 Header and navigation

A single header row rests over the top of the hero placeholder, transparent against the farmland image. At the left sits the wordmark "LOAMLEAF" in bold rounded capitals, white over the hero. Toward the right sit four navigation labels in small white sans-serif — "Home", "About", "Service", "Contact" — followed by a pale yellow-green pill button reading "Let's Explore" with dark text. The labels are inert text; choosing them scrolls nowhere and opens nothing. The header does not stick, shrink, or change colour on scroll: it belongs to the hero and scrolls away with it. There is no dropdown, search field, account link, cart icon, or language switcher in the header. On small screens the four labels fold into an off-canvas navigation panel opened by a menu button at the top left; the panel slides in horizontally over 400 ms with ease timing, transform only, as recorded in the motion table, and choosing the button again closes it.

## §3 Hero

The hero fills the first viewport entirely with a labelled placeholder box standing in for a looping aerial film of farmland: crop rows running diagonally, a tractor track, hedgerow lines, greens and browns, labelled "Aerial farmland film placeholder". The placeholder drifts very slowly, as a slow aerial pass would, and loops without a visible cut; it carries no play button, timeline, mute control, or poster frame. Over the lower-left of the image, in white, sits the headline "Fresh from Our Fields, Straight to Your Table" in the large heavy rounded sans-serif across two or three lines. Beneath it, one paragraph in small white sans-serif: "Taste produce picked at first light and delivered to your door the same week. We grow with patience, harvest by hand, and bring the best of the season to your kitchen." Beneath the paragraph, two pill buttons sit side by side: "Explore Now" filled pale yellow-green with dark text, and "About Us" as a pale outline pill with white text. Both buttons are inert. A soft darkening of black at partial opacity behind the text block keeps the white type readable over the placeholder; no other overlay, badge, scroll cue, or caption appears in the hero. One small round play/pause control rests at the bottom-right corner of the hero placeholder; it is present at both desktop and small widths, and its toggling behaviour was not recorded, so in the build it is a labelled control that pauses and resumes the slow drift and does nothing else.

## §4 Statistics strip

Immediately below the hero, on a white ground, a single row of four statistics spans the content column, evenly spaced. Each statistic pairs a large bold dark-green numeral with a small label beneath or beside it, in this order: "120+ Happy Growers", "60+ Organic Crops", "12+ Years of Farming", "240+ Boxes Every Week". The numerals rest at their final values from the moment the section is visible; they do not count up, roll, or fade in. Thin pale dividers may separate the four items, but there are no icons, charts, or supporting paragraphs in the strip. The strip is short — a breath between the hero and the produce sections — and it carries no heading of its own.

## §5 Produce introduction

On a pale cream ground, a centred introduction block opens the produce story. A small mid-green label or the heading itself reads "Organic Farm Produce" in large bold dark green, with the subheading "Farming for a Healthier Tomorrow" set beneath it in smaller dark text. The block is text only: no photograph, button, or list competes with the two lines, and the generous padding above and below lets the heading act as a chapter title for the grid that follows. Nothing in this block moves or responds to hover.

## §6 What we grow

Directly beneath the introduction, still on the light ground, sits the heading "What We Grow" in bold dark green, with three small pill labels in a row — "Fresh", "Local", "Organic" — in mid-green on pale fills. Below them a four-column grid of labelled placeholder boxes stands in for the produce photography, each box a flat named-colour field in a crop tone — leaf green, carrot orange, tomato red, courgette green — labelled only as a produce photograph placeholder, with no product name, price, weight, or badge written on or beneath any box. The grid is even and quiet: equal boxes, equal gaps, no featured tile larger than the others. Beneath the grid, centred, a pale yellow-green pill button reads "View All Products". The button is inert. No filter tabs, sort control, search field, or per-item button appears in this section.

## §7 Services

On a white ground, the services section pairs a large labelled placeholder photograph on one side — hands in soil, seedling rows, labelled "Hands planting seedlings placeholder" — with a stacked list of four service cards on the other. The four cards read, in order: "Organic Farming", "Crop Cultivation", "Livestock Care", and "Soil & Irrigation". Each card title is bold dark green, and each card carries the identical description sentence in small black sans-serif: "We grow seasonal crops using gentle methods that keep the soil alive and the harvest full of flavour." The sentence is repeated word for word on all four cards; no card adds a price, duration, icon row, or link. Beneath the list, a pale yellow-green pill button reads "Start Now" and is inert. The cards rest flat on the ground with soft separation between them; they do not lift, tilt, or expand on hover.

## §8 Why choose us

On a pale cream ground, a two-column block makes the farm's case. One column carries the heading "Why Choose Loamleaf" in large bold dark green with the subheading "A Healthier Choice for Your Family" beneath it in smaller dark text. The other column lists three short items, each a bold dark-green title with no paragraph beneath: "Fresh & Organic", "Earth-Friendly Farming", and "Fast Delivery". The three items stack with generous spacing and may each carry a small mid-green marker dot or leaf-shaped glyph drawn in a named colour, but no photograph, statistic, or button joins them. The block is settled and still; nothing in it animates or responds.

## §9 Customer words

On a white ground, the heading "Our Happy Customers" in bold dark green pairs with the subheading "What Our Customers Say" in smaller dark text. Below, a horizontal carousel track holds a row of pale cream cards as labelled placeholder boxes for customer words; the cards carry no names, portraits, star ratings, or quoted sentences, only their placeholder label. The track rests showing the first cards with the next card cut at the edge, suggesting more to the side. A single round arrow button sits at the side of the track — a pale circle with a dark arrow glyph — and fills pale yellow-green on hover, as recorded in the motion table. The arrow is otherwise inert: choosing it does not advance the track, and the carousel never auto-advances, loops, or drags. There are no dots, counters, or progress bars beneath the track.

## §10 Sustainability band

A wide, quiet band — pale cream deepening toward a soft green named-colour field, or a labelled placeholder photograph of a field margin and hedgerow — carries one centred heading in large bold dark green: "Sustainable Farming, One Season at a Time". No paragraph, button, statistic, or list joins the heading. The band is a pause in the page, taller than a text block and shorter than the hero, and it rests completely still.

## §11 Pricing plans

On a white ground, the heading "Pricing Plans" in bold dark green pairs with the subheading "Choose the Plan That Fits Your Household" in smaller dark text. Below, three pricing columns stand side by side as pale cream cards with soft rounded corners. The columns read, in order: "Starter" at "$29", "Growth" at "$49", and "Premium" at "$99", each price large and bold in dark green with the plan name above it. Every column lists the identical four features in small black sans-serif, in this order: "Fresh Produce Selection", "Fast Delivery", "100% Organic & Fresh", "Family-Sized Harvest Box". No column adds, removes, or rewords a feature, and no column is marked as most popular, recommended, or discounted. Each column carries a pale yellow-green pill button reading "Start Now", inert like every other button. Beneath the three columns, centred, a single line of small dark text reads "Start Your Plan Today". There is no billing-period toggle, currency switcher, comparison table, or footnote about delivery areas.

## §12 Frequently asked questions

On a pale cream ground, the heading "Frequently Asked Questions" in bold dark green introduces a short stack of four question rows, each row a single line of bold dark text separated by a hairline divider, in this order: "How do I place an order for fresh produce?", "Can I request custom packaging?", "Do you deliver outside the city?", and "What payment methods do you accept?". The rows carry no answers, no plus or chevron glyphs that promise opening, and no hover fill; choosing a row does nothing. The section is exactly four questions tall and ends with the last divider.

## §13 Call to action

A full-width dark-green band closes the page's argument. Centred in white, the heading "Get Fresh Produce Delivered to You" in large bold rounded sans-serif sits above a single pale yellow-green pill button reading "Start Your Order" with dark text. The button is inert. No form field, telephone number, opening hours, or secondary link joins the band; the heading and the one button are the whole section, with generous dark-green padding above and below.

## §14 Footer

The footer continues the dark green as its own band, visually joined to the call to action above it. At the left, the wordmark "LOAMLEAF" in bold white rounded capitals sits above the line "Fresh from Our Fields, Straight to Your Table" in small white sans-serif. A column of footer links in small white text reads, in order: "Home", "About Us", "Products", "Contact Us"; the links are inert. A contact column headed "Get in Touch" in bold white lists three lines in small white text: "hello@loamleaf.example", "+1 (555) 014-2200", and "48 Meadowbrook Lane, Springfield". A final hairline-separated row carries the copyright line "© 2026 Loamleaf Farm. All rights reserved." in small white text at partial opacity. No social icons, newsletter field, payment marks, app badges, or legal links appear in the footer.

## §8A Motion Table

Motion is described from rendered observation first, measured stylesheet values second, and anything unobserved is marked not recorded and built settled or instant. 
| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| Hero aerial drift | Page load, continuous | Hero placeholder | Slow continuous aerial drift, looping without a cut | not recorded | not recorded | not recorded | Observed looping film; no timing measured |
| Carousel arrow hover fill | Hover | Round carousel arrow button | Circle fills pale yellow-green | not recorded | not recorded | not recorded | Observed hover fill, fast; exact mapping not established |
| Pill button hover | Hover | Pill buttons | Fill deepens softly | not recorded | not recorded | not recorded | Not separately verified |
| Scroll reveal | Scroll | Page sections | No reveal verified; sections rest settled | not recorded | not recorded | not recorded | Not observed |
| Statistic count-up | Scroll into view | Statistic numerals | Numerals rest at final values | not recorded | not recorded | not recorded | Not observed |
| Carousel advance | Click or automatic | Customer carousel track | Track rests; arrow inert, no auto-advance | not recorded | not recorded | not recorded | Not observed |
| Question rows | Click | FAQ rows | Rows do not open | not recorded | not recorded | not recorded | Not tested; built inert |
| Small-screen menu slide | Click on menu button | Navigation panel | Panel slides in horizontally from off-canvas, transform only, opacity unchanged | 400 ms | 0 ms | ease | CDP rendered, mobile: transform transition started twice, sampler translateX moving from about -335 px toward rest |

## Responsive

The page is one centred content column on wide screens, with the four-column produce grid, the two-column services and why-choose blocks, the three pricing columns, and the four statistics all holding their rows. As the viewport narrows, the rows give way in order: the produce grid steps down from four columns to two and then one, the pricing columns stack into a single column with the Starter plan first, the services photograph moves above its card list, the why-choose columns stack with the heading first, and the four statistics wrap into two rows of two before stacking. The header keeps the wordmark at the left and the "Let's Explore" pill at the right, with the four navigation labels folding into the off-canvas panel behind the menu button on the narrowest screens rather than wrapping; the panel slides in over 400 ms with ease timing. The hero headline scales down but stays left-aligned over the placeholder with its paragraph and two buttons beneath, and the customer carousel keeps its cut-off next card and round arrow at every width. Exact breakpoint widths were not recorded, so the stacking order above is the requirement, not any particular pixel threshold. At 390 by 844 the page reads as a single column from hero to footer with no horizontal scrolling except inside the carousel track's own overflow, which stays clipped.

## What does not exist

- No banner, pop-up, chat widget, award badge, or consent prompt anywhere on the page.
- No shop, product detail view, cart, checkout, payment step, account, or login.
- No working form: no order form, contact form, newsletter field, or search field.
- No product names, per-item prices, weights, or badges in the produce grid.
- No customer names, portraits, star ratings, or quoted testimonials in the carousel.
- No answers beneath the four questions, and no opening or closing of question rows.
- No differing service descriptions and no differing pricing features between plans.
- No most-popular badge, discount strike-through, billing toggle, or currency switcher.
- No sticky header, dropdown menu, breadcrumb, pagination, or back-to-top button.
- No social icons, payment marks, app badges, or legal links in the footer.
- No real photography or film: every image is a labelled placeholder box.
- No letter-by-letter heading animation, count-up numerals, auto-advancing carousel, parallax scrolling, or scroll-triggered reveals beyond what the motion table records.

## Build

Build one self-contained page for Loamleaf Farm with no external media and no working forms. Lay out the sections in exact order: the transparent header over the full-viewport hero placeholder labelled "Aerial farmland film placeholder", wordmark "LOAMLEAF" at the left, "Home", "About", "Service", "Contact" and the "Let's Explore" pill at the right, headline "Fresh from Our Fields, Straight to Your Table", the paragraph beginning "Taste produce picked at first light", and the "Explore Now" and "About Us" pills; then the statistics strip reading "120+ Happy Growers", "60+ Organic Crops", "12+ Years of Farming", "240+ Boxes Every Week" at final values; then "Organic Farm Produce" with "Farming for a Healthier Tomorrow"; then "What We Grow" with the "Fresh", "Local", "Organic" labels, the four-column placeholder grid with no product names, and the "View All Products" pill; then services with the large placeholder photograph and the four cards "Organic Farming", "Crop Cultivation", "Livestock Care", "Soil & Irrigation", each carrying the identical sentence "We grow seasonal crops using gentle methods that keep the soil alive and the harvest full of flavour.", and the "Start Now" pill; then "Why Choose Loamleaf" with "A Healthier Choice for Your Family" and the items "Fresh & Organic", "Earth-Friendly Farming", "Fast Delivery"; then "Our Happy Customers" with "What Our Customers Say", the resting carousel of placeholder cards, and the round arrow button; then the sustainability band headed "Sustainable Farming, One Season at a Time"; then "Pricing Plans" with "Choose the Plan That Fits Your Household", the three columns "Starter" "$29", "Growth" "$49", "Premium" "$99", each listing "Fresh Produce Selection", "Fast Delivery", "100% Organic & Fresh", "Family-Sized Harvest Box" and a "Start Now" pill, and the line "Start Your Plan Today"; then "Frequently Asked Questions" with the four questions exactly as specified and no answers; then the dark-green band headed "Get Fresh Produce Delivered to You" with the "Start Your Order" pill; then the dark-green footer with "LOAMLEAF", "Fresh from Our Fields, Straight to Your Table", the links "Home", "About Us", "Products", "Contact Us", the "Get in Touch" column listing "hello@loamleaf.example", "+1 (555) 014-2200", "48 Meadowbrook Lane, Springfield", and the line "© 2026 Loamleaf Farm. All rights reserved.". Use the single measured hex #ebf1b1 for pill fills and hover fills and describe every other colour in words or named colour values, never new hex values. Follow the motion table exactly: the hero placeholder drifts slowly and loops, the carousel arrow fills pale yellow-green on hover, and everything else rests settled, with reduced motion removing the drift and making fills instant. All buttons, labels, links, the arrow, and the question rows are inert; only the small-screen menu button opens and closes its sliding panel, and the hero play/pause control pauses and resumes the drift.

## Verify

- At 1440 by 900 the first viewport is the hero alone: header over the aerial placeholder, wordmark left, four labels and the "Let's Explore" pill right, headline, paragraph, and two pills at the lower left, with no banner or pop-up.
- Scrolling reveals the sections in exact order — statistics, produce introduction, what-we-grow grid, services, why-choose, customer carousel, sustainability band, pricing, questions, call to action, footer — with no section missing, duplicated, or reordered.
- The statistics read "120+ Happy Growers", "60+ Organic Crops", "12+ Years of Farming", "240+ Boxes Every Week" at final values immediately, with no count-up.
- The produce grid shows four placeholder boxes with no product names or prices, under the "Fresh", "Local", "Organic" labels, with the inert "View All Products" pill beneath.
- All four service cards carry the identical description sentence word for word, and all three pricing columns list the identical four features word for word, differing only in name and price: "Starter" "$29", "Growth" "$49", "Premium" "$99".
- The carousel rests with placeholder cards and a cut-off next card, its round arrow fills pale yellow-green on hover, and choosing the arrow changes nothing; the carousel never advances on its own.
- The four questions appear exactly as specified with no answers, and choosing a question row opens nothing.
- The dark-green call-to-action band and footer close the page, the footer showing "hello@loamleaf.example", "+1 (555) 014-2200", "48 Meadowbrook Lane, Springfield", and "© 2026 Loamleaf Farm. All rights reserved.".
- Only one hex value appears in the build, the pale yellow-green of the pill and hover fills; every other colour is a named colour word or black or white at partial opacity.
- At 390 by 844 the page stacks into one column in the order described, the hero text and buttons stay readable over the placeholder, and nothing scrolls sideways outside the clipped carousel track.
- Under reduced motion the hero placeholder is still, hover fills are instant, and every section is settled and readable with no animation required to reveal content.
- At small widths the menu button opens the off-canvas navigation panel with a 400 ms ease horizontal slide and closes it again, and the small round play/pause control is present at the hero's bottom-right corner at both widths.
