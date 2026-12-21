---
title: Pawhaven
sourceUrl: https://pethroom.jp/
siteType: Shopping & Retail
author: tole
tags: pet-supplies, e-commerce, product-carousel, pink-collection, animal-welfare
---

# Pawhaven

## Role

You are a front-end developer building the website of Pawhaven, a fictional pet-supplies online store selling gentle grooming, bath, dental, and outdoor care for dogs and cats. The build has two views: a long scrolling homepage as the main view, and one collection view, the Rose Line, reached from the second navigation row or from the first category card. The homepage opens with a slim welcome-coupon banner, a two-row white header with a centred navy logo, a wide hero slideshow shown on its first slide, an awards statement, four category cards, a ranked best-seller product carousel, three featured-product panels, a new-arrivals carousel, an animal-welfare section, an other-stores section, and a footer, with two fixed round buttons at the bottom right. The collection view repeats the header, then shows a pink banner, the collection heading, a product count, a sort label, and seven product cards. There is no working cart, checkout, search, account area, or sorting anywhere in the build.

## Goal

The site should feel like a bright, friendly pet shop: a clean white page, a deep navy logo and membership pill, cheerful pink product photography, small orange and blue badges, gold, grey, and brown-orange rank circles, and rounded cards with generous white space. Commerce is presented plainly and cheerfully — product image on top, name, a short line, a bold sale price beside a struck-through regular price and a discount percentage — while the awards and animal-welfare sections give the shop a sincere, design-led voice. Motion is quick and utilitarian: small fades and slides of one to three hundred milliseconds on cards, buttons, links, and the header, with no slow cinematic sequences. Every photograph is a labelled placeholder box; no real imagery is loaded.

## Rules

- Use only the fictional brand name, product names, store names, prices, and copy written in this prompt. Invent no further products, prices, policies, people, or contact details; products whose names or prices were not recorded stay as unnamed placeholders with no price.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; pink, orange, blue, grey, and brown-orange accents are described in words and mixed from the palette colours at partial opacity.
- Motion must follow the motion table. Rendered capture values are the authority where the table marks them confirmed, and measured stylesheet values where it does not; where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only two controls switch views: "ROSE LINE" in the second navigation row and the "Rose Line" category card open the collection view, and the brand mark returns to the homepage. Every other header item, navigation item, category card, store name, footer item, sort label, and featured-panel link is a static, inert label, because its destination was not recorded.
- The hero slideshow stays on its first slide with the counter reading "1 / 3". It does not auto-advance, and no slide-change timing is invented.
- Both carousels stay on their first slide. Their arrow behaviour was not verified, so no working carousel controls are built.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: product photograph — pink grooming brush on a white ground".
- Respect reduced-motion preferences: under reduced motion every fade, reveal, underline, and header movement is skipped, and every element rests settled and fully opaque.
- No banner, popup, chat window, award badge overlay, or consent prompt appears anywhere on the page. The two fixed bottom-right buttons are static shapes only and open nothing.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values. Their roles below are the closest observed match and should be treated as the build assignment:

- White #fff: the page background throughout, the header field, the product-card ground, and the lightest placeholder faces.
- Deep navy #1c3761: the centred logo, the membership pill button, the dark fixed contact button, headings, and the darkest placeholder tones.
- Near-black #1c1c1c: body text, product names, prices, and footer text.
- Leaf green #06c755: the round fixed message button at the bottom right, and nothing else.
- Gold yellow #ffc303: the first-place rank circle and warm highlights inside placeholder imagery.
- Signal red #bf0000: the small "1" badge on the round message button and discount percentages.

Colour beyond these values — the bright pink of the product photography and the collection banner, the orange of the best-seller badges, the blue of the in-house badges, the grey of the second-place circle, and the brown-orange of the third-place circle — is described in words only and mixed from the palette colours at partial opacity; no further hex value is introduced for them. The overall impression is a white shop floor in navy and near-black, warmed by pink photography and small gold, red, and green accents.

Typography by character only, never by name. One friendly rounded sans-serif voice carries the logo and the large section headings, bold and compact. Body copy, product names, and prices use a regular plain sans-serif at a comfortable reading size, with sale prices in bold and regular prices struck through in smaller grey text. Badges are small uppercase sans-serif labels. Navigation and header links are small plain sans-serif. Nothing is set in a serif or a monospace face.

## Top banner

At the very top of the homepage runs one slim banner carrying a single centred line of small text: "New members receive a welcome coupon worth $10 in total when they sign up!" It is static text with no button, no close mark, and no behaviour. It sits above the header and is part of the announcement area that eases with the header movement in the motion table.

## Header

Beneath the banner, the white header runs in two rows and repeats unchanged on the collection view. The first row centres the brand mark "PAWHAVEN" in bold navy rounded capitals, with a row of small links at the right: "Log in", "Wishlist", "Membership", "Cart", and "Search". "Membership" is set apart as a dark navy pill button with white text; the other four are plain text labels. The second row is a centred navigation row of six items in this exact order: "Product categories", "ROSE LINE", "Events", "Member benefits", "Customer support", and "About Pawhaven". Only "ROSE LINE" does anything — it opens the collection view. Every other header and navigation item is an inert label, because its destination was not recorded; there is no account page, wishlist, cart drawer, or search field behind any of them. The header and banner ease together with the measured header timing in the motion table as the page scrolls, the logo fades with its measured timing, and navigation underlines grow with the measured underline timings. Choosing the brand mark returns to the homepage from the collection view.

## Hero slideshow

Below the header fills one wide hero image, edge to edge within the page column, shown on its first slide in its final visible state. A small counter reads "1 / 3", and the line "Members only! MEMBERSHIP" appears with the slide. Build the image as a labelled placeholder box in bright pink and white tones, labelled "Placeholder: hero photograph — happy dog and cat with pink grooming products, members-only campaign". The slideshow was observed advancing on its own over a few seconds — a later slide showed a yellow car with a blue dog and an orange cat — but its timing and transition style were never measured, so the build never advances: the first slide, the "1 / 3" counter, and the membership line are simply present and still. There are no working arrows, dots, or pause controls, and no slow-loading blank state is reproduced.

## Awards statement

Next comes a centred statement section carrying the brand wordmark as a labelled placeholder — "Placeholder: brand wordmark — PAWHAVEN in navy rounded capitals" — above five short lines in this exact order: "Winner of eight awards", "Born from the pet's point of view", "Our design philosophy has been recognised with", "four international design awards and", "four national brand awards." The lines are set in the regular plain sans at a generous size, centred, with white space around them. There is no button, no award logo row, and no link in this section; it is a quiet statement of pride between the hero and the shopping sections.

## Category cards

A short centred intro line opens the shopping sections: "Everything for daily life with your pet, gathered by category." Beneath it stand four equal rounded-corner image cards in one row, each a labelled placeholder photograph with its label and an arrow beneath or across it, in this exact order: "Rose Line →", "Bath time →", "Outdoors →", and "Grooming →". The placeholders read, in order, "Placeholder: category photograph — pink bath and grooming products", "Placeholder: category photograph — dog enjoying a gentle bath", "Placeholder: category photograph — cat and dog outdoors with a travel kit", and "Placeholder: category photograph — brush and comb beside a relaxed cat". Only the "Rose Line" card does anything — it opens the collection view. The other three are inert labels. Hovering a category card produced no clearly visible change when observed, so the cards are built static with no hover zoom, lift, or overlay.

## Best seller carousel

The heading "BEST SELLER" in bold rounded capitals opens the first product section, with the line "Check out Pawhaven's most popular items!" beneath it. Below runs a horizontal product carousel of twelve ranked items, shown on its first slide. Each card carries a product photograph placeholder on top, the product name, a short description line where one is given, and pricing where recorded: a bold sale price, a struck-through regular price, and a discount percentage in red. Rank circles overlap the top-left corner of the first three cards: a gold circle reading "No. 1", a grey circle reading "No. 2", and a brown-orange circle reading "No. 3". Small badges appear across the section — "BEST" in orange, "In-house design" and "Original design" in blue, "NEW", "RENEWAL", "Collaboration", and "Ships separately" — with the "BEST" and "Original design" badges placed on the first card and the rest listed here without assignment to specific cards, because which card carried which badge was not recorded per product. The ten named products appear in this exact order:

1. "Gentle Face Comb" — $9.90, was $12.90, 23% off.
2. "Calming Slicker Brush" — $29.90, was $39.90, 25% off.
3. "Zero-Water Dry Shampoo" — $17.90, was $24.90, 28% off.
4. "Bug-Repellent Light Clip and Refill" — no price shown.
5. "Dental Clean Toothbrush (XS)" — no price shown.
6. "Smart Nail Clipper" — no price shown.
7. "Deep-Point Toothbrush" — no price shown.
8. "Sponge Towel, Medium" — no price shown.
9. "Rose Soothing Shampoo" — no price shown.
10. "Paw Pad Care Essence" — no price shown.

Two further carousel slots follow as unnamed product placeholders — a labelled placeholder photograph and no name, description, or price — because the carousel held twelve items but only ten names were recorded. Only the first three products show prices, exactly as listed; no price is invented for the rest. The three priced cards carry a static "Add to cart" button and the remaining named cards a static "Choose options" button; neither button does anything, because no cart or option behaviour was observed. Product photographs are labelled placeholders in pink and white tones, for example "Placeholder: product photograph — gentle face comb on a pink ground". Hovering a product card produced no clearly visible change when observed; the only card motion built is the measured quick-add reveal and image fade in the motion table, and the carousel itself never advances.

## Featured-product panels

Three wide featured-product panels follow, each pairing a large product photograph placeholder with short copy and a "See more" link label. The first panel is headed "Gentle Face Comb" with the lines "An original Pawhaven design!", "A round head with sixty stainless pins", and "gently tidies tear stains and the fur around the face." Its placeholder reads "Placeholder: featured photograph — round-headed face comb beside a white cat". The second panel is headed "Smart Nail Clipper" with no further copy recorded, and its placeholder reads "Placeholder: featured photograph — smart nail clipper held beside a dog's paw". The third panel is headed "Calming Slicker Brush" with the lines "306 gentle pins, no irritation!" and "One-touch button removes loose fur quickly and cleanly". Its placeholder reads "Placeholder: featured photograph — slicker brush gliding through a cat's coat". Each panel's "See more" is an inert label, because its destination was not recorded. The panels alternate photograph and text sides in a calm rhythm with generous white space, and nothing in them moves beyond the general link underline timing.

## New arrivals carousel

The heading "NEW ARRIVALS" in bold rounded capitals opens the second product section, with the line "Check out the newest Pawhaven items!" beneath it. Below runs a second horizontal carousel of twelve items, shown on its first slide, in the same card format as the best sellers: photograph placeholder on top, name and pricing beneath. The individual product names in this carousel were not recorded, so all twelve slots are built as unnamed product placeholders — a labelled placeholder photograph such as "Placeholder: product photograph — new arrival, pink pet-care product on white" with no name, description, price, badge, or button invented for them. The carousel never advances and has no working controls.

## Animal-welfare section

Next comes a sincere, centred section headed "A happy everyday life for every rescue animal." Beneath the heading runs the line "Through donations and volunteer work, we support a better future for rescue animals." Three small labels stand in a row beneath: "Donations", "Rescue work", and "Volunteering". The labels are inert; there are no figures, partner names, photographs with recorded content, or links in this section. A single wide labelled placeholder may carry the section's imagery: "Placeholder: photograph — rescued dog and cat resting together in soft light". The tone is warm and plain, set in the regular sans with white space around it.

## Other-stores section

The last homepage section is headed "Where else to shop", with the line "Pawhaven's official store and the shops that carry our products." Three store names stand as plain labels in a row: "Marketplace A", "Marketplace B", and "Social Shop". Beside them runs a sale note in two lines: "Until 11 December!" and "Grand sale now on!" The store names are inert labels, because their destinations were not recorded, and no external shop is linked. There are no store logos beyond the names themselves, no prices, and no buttons in this section.

## Footer

The page closes with a plain white footer in small near-black text. A row of policy labels reads, in order: "Terms of use", "Privacy policy", "Shipping policy", "Refund policy", "Site terms", and "Legal notice". A support block is headed "Customer support" and lists "Support desk hours: 9:00–16:00 (weekdays)", "Phone: 050-0000-0000", and "Email: support@pawhaven.example". Two further inert labels read "Support chat" and "Official social accounts". The legal line reads "COPYRIGHT 2023 Pawhaven Trading Co., Ltd." with "ALL RIGHTS RESERVED." beside it. Every footer item is an inert label with the measured link underline and faded-link timings on hover; no policy page, chat window, or social destination is built. The footer repeats on the collection view.

## Fixed buttons

Fixed at the bottom right of both views sit two static elements: a round leaf-green button labelled "Message" carrying a small red badge reading "1", and a dark navy button labelled "Contact us". They stay in place while the page scrolls and are built as plain shapes with the measured icon and social-item timings in the motion table. Neither opens anything — no chat window, message thread, or contact form was observed behind them.

## Collection view — banner and heading

Choosing "ROSE LINE" in the navigation or the "Rose Line" category card replaces the homepage with the collection view, which repeats the same two-row header and footer so the view can be navigated, and choosing the brand mark returns home. The view opens with a wide bright pink banner, built as a labelled placeholder: "Placeholder: collection banner — pink bath and grooming products in a row". Beneath it stands the heading "Rose Line" in bold rounded type, the count line "7 products in total", and a sort control labelled "Recommended order". The sort control is a static label; no sorting behaviour was observed and choosing it changes nothing. The view change itself has no recorded transition, so the collection view simply replaces the homepage.

## Collection view — product list

Below the heading stand seven product cards in the same format as the homepage carousels: photograph placeholder on top, name and pricing beneath. The individual product names in this collection were not recorded, so all seven are built as unnamed product placeholders — labelled placeholder photographs such as "Placeholder: product photograph — rose-line bath product on a pink ground" with no name, description, price, badge, or button invented. The cards sit in a clean white grid with the measured collection-toolbar timings applying to the sort label above them. There is no pagination, filter column, or load-more control, because none was recorded.

## §8A Motion Table

Rendered capture was retaken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling the full page and hovering and clicking non-consent controls at each step, with no consent control ever clicked. This time the page loaded at both sizes: the desktop page measured 7,479 px tall with 353 animations recorded as started, and the mobile page measured 6,602 px tall with 284 animations recorded as started, with no errors at either size; 78 hover targets were reached on desktop and 76 on mobile. An earlier attempt had timed out on desktop before the mobile pass could run, so this rendered pass supersedes it. The headline findings are that the hero slideshow crossfades each slide's opacity over 300 ms with ease at both sizes while its pagination bullets ease width and opacity over 250 ms with ease, carousel tracks slide their transform over 300 ms with ease at both sizes, and header and text links ease opacity over 200 ms with ease on hover. Selected section headings ran a two-part web animation of 250 ms with cubic-bezier(0.55, 0.055, 0.675, 0.19) and 400 ms with cubic-bezier(0.215, 0.61, 0.355, 1) at both sizes, but which sections they belong to was not mapped, so they are not built separately. Against the earlier stylesheet-only table, the small quick values stand, but the product-card image fade over 100 ms and the quick-add reveal over 200 ms were not seen starting in this capture and remain measured stylesheet values; the hero's auto-advance interval was still not recorded, so the first slide still rests still. A long tail of measured values belongs to components never seen on these two views — galleries, hot-spots, drawers, accordions, quantity selectors, and the like — and none of them is built.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Product-card image fade | Hover | Product card photograph | The photograph's opacity eases as the card is hovered | 100 ms | Not recorded | ease-in-out | Opacity only; one iteration | Measured stylesheet value; not seen starting in rendered capture; built |
| Quick-add button reveal | Hover | "Add to cart" / "Choose options" button on product cards | The button fades in while rising 5 px into place | 200 ms | Not recorded | ease-in-out | Opacity and vertical transform; one iteration | Measured stylesheet value; not seen starting in rendered capture; built |
| Banner and header movement | Scroll | Top banner and two-row header | The banner and header ease their position together as the page scrolls | 250 ms | Not recorded | ease-in-out | Transform only; one iteration | Measured stylesheet value; built |
| Navigation dropdown underline | Hover | Second-row navigation items | An underline grows beneath the hovered item after a short pause | 250 ms | 50 ms | ease-in-out | Transform only; one iteration | Measured stylesheet value; built on navigation labels |
| Header logo fade | Not recorded | Centred brand mark | The logo's opacity eases | 200 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value; built |
| Link underline growth | Hover | Text links generally, including footer and "See more" labels | The underline background grows beneath the word and retreats on leave | 300 ms | Not recorded | ease-in-out | Background-size only; one iteration | Measured stylesheet value; built |
| Faded link colour | Hover | Quieter footer and support links | The label colour eases on hover | 200 ms | Not recorded | ease-in-out | Colour only; one iteration | Measured stylesheet value; built |
| Header link fade | Hover | Header account and navigation links | The link's opacity eases while hovered | 200 ms | Not recorded | ease | Opacity only; one iteration | Confirmed rendered on desktop; built |
| Carousel arrow easing | Not recorded | Previous/next arrow marks on the carousels | Opacity, position, and visibility ease together | 150 ms | Not recorded | ease-in-out | Opacity, transform, visibility; one iteration | Measured stylesheet value; arrows stay inert, easing only |
| Slideshow pagination fade | Not recorded | Hero counter and pagination marks | Opacity eases | 300 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value; counter stays at "1 / 3" |
| Hero slide crossfade | Load and time | Hero slideshow slides | Each slide's opacity eases as the next slide takes over | 300 ms | Not recorded | ease | Opacity only; one iteration | Confirmed rendered at both sizes; auto-advance interval not recorded, so first slide rests still |
| Pagination bullet movement | Not recorded | Slideshow pagination bullets | The active bullet widens and brightens while the others narrow and dim | 250 ms | Not recorded | ease | Width and opacity; one iteration | Confirmed rendered at both sizes, superseding the earlier 200 ms stylesheet value; not built as working controls |
| Page dots | Not recorded | Carousel page dots | Dot width and opacity ease | 250 ms | Not recorded | ease | Width and opacity; one iteration | Confirmed rendered at both sizes; built as static marks |
| Collection sort label | Hover | "Recommended order" sort label | Opacity eases, with its small icon easing its position | 200 ms | Not recorded | Not recorded | Opacity and transform; one iteration | Measured stylesheet value; label stays inert |
| Footer social item | Hover | "Official social accounts" items | The item eases its position and background colour | 200 ms | Not recorded | ease-in-out | Transform and background colour; one iteration | Measured stylesheet value; items stay inert |
| Icon movement | Hover | Small icons, including the fixed buttons | The icon eases its position | 200 ms | Not recorded | Not recorded | Transform only; one iteration | Measured stylesheet value; built |
| Hero slideshow auto-advance | Load and time | Hero slideshow | The slideshow advanced on its own over a few seconds; a later slide showed a yellow car with a blue dog and an orange cat; each change crossfades over 300 ms with ease | 300 ms crossfade; interval not recorded | Not recorded | ease | Opacity only; one iteration per change | Crossfade confirmed rendered at both sizes, interval never timed; not built — first slide rests still |
| Hero slow image load | Load | Hero photograph | The hero image was blank white on first paint and appeared on a later view | Not recorded | Not recorded | Not recorded | Not recorded | Observed; not built — hero rests fully visible |
| Scroll appearance | Scroll | Product sections and cards | Sections appear as they are scrolled into view; no distinct fade or slide timing could be verified | Not recorded | Not recorded | Not recorded | Not recorded | Observed, never timed; sections rest in final state |
| Category and product card hover | Hover | Category cards and product cards | No clearly visible change when observed | Not recorded | Not recorded | Not recorded | Not recorded | Observed as still; cards built static beyond the measured fades |
| Carousel advance | Click arrows and time | Best seller and new arrivals carousels | The carousel track slides sideways to the next set of cards | 300 ms | Not recorded | ease | Transform only; one iteration | Track movement confirmed rendered at both sizes; arrow behaviour itself untested, so carousels rest on the first slide |
| Selected heading animation | Scroll | Selected section headings | A two-part web animation runs on the heading | 250 ms and 400 ms | Not recorded | cubic-bezier(0.55, 0.055, 0.675, 0.19) and cubic-bezier(0.215, 0.61, 0.355, 1) | Web animation; one iteration each | Confirmed rendered at both sizes, section mapping not verified; not built separately |
| Slow zoom image | Not recorded | A zoomable feature image | A very slow scale change | 8000 ms | Not recorded | cubic-bezier(.25,.46,.45,.94) | Scale only; one iteration | Measured stylesheet value; no such component on these views, not built |
| Hot-spot pulse ring | Not recorded | A shop-the-look hot-spot | A pulsing ring expands and fades, alternating | 2000 ms | Not recorded | ease-in-out | Pulse ring; infinite alternate iterations | Measured stylesheet value; not built |
| Slideshow preloader spin | Load | A slideshow loading spinner | Continuous spin | 1000 ms | Not recorded | linear | One full turn; infinite iterations | Measured stylesheet value; no spinner built |
| Progress bar | Not recorded | A progress bar | The bar eases its position | 450 ms | Not recorded | ease-in-out | Transform only; one iteration | Measured stylesheet value; not built |
| Circle-button icon animation | Hover | Round buttons with animated icons | The icon animates inline or in block direction | 350 ms | Not recorded | ease-in-out | Icon keyframes; one iteration, forwards | Measured stylesheet value; not built |
| Unseen-component transitions | Not recorded | Galleries, drawers, accordions, quantity selectors, sticky bars, tabs, toggles, and similar components never seen on these views | Small opacity, colour, border, and position easings, mostly 200 ms | 100–400 ms | Not recorded | Mostly ease-in-out | Various; one iteration each | Measured stylesheet values; none built |

No other motion exists in the build: no parallax, marquee, counter animation, carousel autoplay, or scroll-driven scaling. The kinetic character is a tidy shop counter — cards and buttons answering the pointer in a fifth of a second, underlines growing, and the header quietly easing as the page moves beneath it.

## Responsive

Responsive behaviour was not verified in the original observation, which covered one desktop viewport only; the rendered capture later measured the homepage at 7,479 px tall at 1440 by 900 and 6,602 px tall at 390 by 844, but verified no breakpoint values, so small-screen arrangement is a build decision rather than a recorded fact. Build decisions for narrow screens: keep the banner line centred and wrapping to two lines if needed; stack the header so the brand mark stays centred with the account links wrapping beneath it and the six navigation items wrapping into two centred rows; let the hero placeholder fill the width with its "1 / 3" counter and membership line kept; stack the four category cards into two rows of two; let each carousel show fewer cards at once with the same order, rank circles, badges, and prices, still resting on the first slide; stack each featured panel with its photograph above its copy; stack the welfare labels and store names; wrap the footer policy labels and support block into a single column; keep the two fixed buttons at the bottom right, clear of the footer text; and on the collection view, stack the pink banner, heading, count, and sort label, with the seven unnamed cards in two columns. Nothing scrolls horizontally at any width, and every timing is identical at both sizes.

## What does not exist

- No working cart, checkout, account, wishlist, membership, search, event, support, or about page; every such label is inert.
- No working hero slideshow: it rests on the first slide at "1 / 3" and never auto-advances.
- No working carousels: both rest on the first slide with inert arrow marks and static page dots.
- No sorting, filtering, pagination, or product detail view on the collection page.
- No prices, names, or descriptions invented for the unnamed carousel and collection placeholders, and no prices for the seven named but unpriced best sellers.
- No chat window, message thread, or contact form behind the two fixed buttons.
- No external store links; the three store names are plain labels.
- No spinner, progress bar, hot-spot, gallery zoom, drawer, accordion, or quantity selector, despite their measured stylesheet values.
- No real photography, logo artwork, or product imagery; every image is a labelled placeholder box.
- No banner, popup, badge overlay, or consent prompt anywhere.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic friendly rounded sans for the logo and section headings and a regular plain sans for everything else, with the six measured colours only, mixing pink, orange, blue, grey, and brown-orange accents at partial opacity. Lay out the homepage in exact order: the welcome-coupon banner; the two-row header with centred "PAWHAVEN", the five account links with "Membership" as a navy pill, and the six navigation items with only "ROSE LINE" switching views; the wide hero placeholder resting on its first slide at "1 / 3" with "Members only! MEMBERSHIP"; the awards statement with its wordmark placeholder and five lines; the category intro and four rounded cards with only "Rose Line" switching views; "BEST SELLER" with its twelve ranked slots — ten named products in order, the first three priced at $9.90, $29.90, and $17.90 with struck-through regular prices and discount percentages, rank circles "No. 1", "No. 2", and "No. 3" on the first three cards, "BEST" and "Original design" badges on the first card, static "Add to cart" buttons on the priced cards and "Choose options" on the rest, and two unnamed placeholders closing the carousel; the three featured panels for the face comb, nail clipper, and slicker brush, each with an inert "See more"; "NEW ARRIVALS" with twelve unnamed placeholders; the animal-welfare section with its three labels; the other-stores section with three inert store names and the two-line sale note; the footer with policy labels, support block, and legal line; and the two fixed bottom-right buttons, green "Message" with its red "1" badge and navy "Contact us", opening nothing. The collection view repeats the header and footer, shows the pink banner placeholder, "Rose Line", "7 products in total", the inert "Recommended order" sort label, and seven unnamed product placeholders in a grid; the brand mark returns home and the view change has no transition. Motion follows the table exactly: product images fade over 100 ms, quick-add buttons reveal over 200 ms rising 5 px, banner and header ease over 250 ms on scroll, navigation underlines grow over 250 ms after a 50 ms delay, link underlines grow over 300 ms, and the remaining small easings run at their measured values. Under reduced motion, show everything settled and fully opaque with no fades, reveals, underlines, or header movement.

## Verify

- The homepage opens with the welcome banner, two-row header, hero placeholder resting at "1 / 3", awards statement, four category cards, "BEST SELLER" carousel, three featured panels, "NEW ARRIVALS" carousel, animal-welfare section, other-stores section, footer, and two fixed bottom-right buttons, in that order.
- Choosing "ROSE LINE" in the navigation or the "Rose Line" category card opens the collection view with its pink banner, "Rose Line" heading, "7 products in total", inert sort label, and seven unnamed cards; choosing the brand mark returns home.
- The best seller carousel shows the ten named products in order with only the first three priced, rank circles on the first three cards, and two unnamed placeholders; new arrivals shows twelve unnamed placeholders and the collection seven, with no invented names or prices anywhere.
- Hovering a product card fades its image over 100 ms and reveals its button over 200 ms rising 5 px; scrolling eases the banner and header over 250 ms; link underlines grow over 300 ms and navigation underlines over 250 ms after 50 ms.
- The hero never advances, the carousels never move, and every other label, button, store name, footer item, and fixed button does nothing when chosen; no drawer, chat, form, or consent prompt appears.
- Only the six measured hex values appear in the build, and no real photography or logo artwork is loaded.
- At 390 px wide the page stacks in the same order with wrapped header rows, two-by-two category cards, and unchanged timings; nothing scrolls horizontally, and under reduced motion everything rests settled and fully visible.
