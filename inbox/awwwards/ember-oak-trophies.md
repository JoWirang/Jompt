---
title: Ember Oak Trophies
sourceUrl: https://wearewoodid.com/
siteType: Shopping & Retail
author: tole
tags: wooden-trophies, personalised-gifts, product-grid, orange-cta, reviews
---

# Ember Oak Trophies

## Role

You are a front-end developer building the website of Ember Oak, a small workshop shop selling personalised wooden trophies, medals, and plaques for races, sporting events, and professional occasions. The build is one self-contained page with two views: the homepage, and one product view reached from the hero's first button and the first product card, with the wordmark returning home. The homepage stacks a dark announcement bar, white header, two-column hero, reassurance marquee, eight-card best-sellers grid, four benefits, reviews, three advice cards, a large orange call-to-action band, and a black footer. The product view carries a viewer placeholder beside title, price, and add-to-basket button, then order steps, customisation options with a total, a lone related-products heading, and a review summary. There is no working basket, checkout, search, account, menu panel, article page, or category page in the build: those labels are present and styled, but their destinations and panel contents were not recorded, so they stay inert.

## Goal

The page should feel like a friendly workshop storefront: white ground, black text, warm wood tones in the imagery, and one loud bright orange reserved for buttons, hover states, and the closing call-to-action band. Headings are bold and rounded, body copy small and plain, product cards pale grey, and green appears only in five-star review marks. Motion is modest: imagery fades in quickly, a reassurance strip loops sideways, white cards lift a little under the pointer, and links warm toward orange. Nothing parallaxes, counts up, or slides sections in. Every photograph and the viewer are labelled placeholder boxes; no real photography, model, or logo artwork is loaded.

## Rules

- Use only the fictional shop name, product names, prices, review counts, and copy written in this prompt. Invent no further products, stock levels, delivery promises, or contact details.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other colour, such as the pale grey card ground, is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The homepage and the one product view are the only two views. The hero's first button and the first product card open the product view, the wordmark returns home, and every other navigation, footer, advice, and product label is static, inert text because its destination was not verified.
- The header search, account, and cart labels, and the mobile menu and search buttons, are inert. Rendered capture showed that choosing the mobile buttons can open an animated overlay panel, but what that panel contains was not recorded, so no panel, field, or menu is built.
- The add-to-basket button and every customisation tab and option are inert: no selection state changes, the total never recalculates, and nothing is added anywhere.
- The related-products heading stands alone with no cards beneath it, because the products under it were not separately recorded.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: wooden trophy photograph".
- Respect reduced-motion preferences: under reduced motion the marquee rests still, imagery appears fully opaque with no fade, cards do not lift, and link colour changes apply instantly or not at all.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page. A plain inert footer label about cookie preferences is the only trace of that topic, and choosing it does nothing.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values. Their exact roles were not all verified against the live design, so each role below is the closest observed match and should be treated as the build assignment, not as a recovered fact:

- White #fff: the page background, the header ground, and the white benefit and advice cards.
- Black #000: the main text colour, the announcement bar, and the footer field.
- Bright orange #ff6500: the hero buttons, the call-to-action band, and the hover colour of links, card titles, and personalise buttons. Nowhere else as a resting colour.
- Pale wood tan #e3c49a: the lightest wood tone inside trophy placeholder imagery.
- Dark wood brown #201100: the deepest wood tone inside trophy placeholders and the darkest placeholder faces where pure black would be too hard.
- Star green #21a500: the five-star review marks only, never a button, heading, or background.

Colour beyond these values — pale grey card ground, mid wood browns, soft shadows, the faint grey blur beneath a trophy — is described in words only and mixed at partial opacity. The impression is a white shop floor in black type, warmed by wood browns, with orange doing the selling and green kept for trust marks.

Typography by character only, never by name. A bold, rounded, plain sans carries headings, buttons, weighted prices, and the wordmark, paired with a smaller regular weight of the same character for body text, navigation, card titles, and footer lines. Headlines are large and tight; labels are sentence case; no serif, monospace, or italic display treatment appears.

## Announcement bar and header

Across the very top runs a slim dark announcement bar with one centred line of small white text: "Free delivery on orders over $110*". The bar is static text, not a link, and it does not rotate, dismiss, or count down. Below it, on the white ground, sits the header: the wordmark "Ember Oak" in bold rounded type at the left, then a wide row of eight category labels in order — "Trophies", "Medals", "Plaques", "Running", "Sport", "Events", "Professional", "Contact" — then the language label "EN" and three plain text labels standing in for icons: "Search", "Account", and "Cart". Every category, language, and icon label is inert; their destinations were not recorded. Their one living behaviour is colour: on hover, a header link warms toward bright orange with the measured timing in the motion table. The wordmark alone acts, returning to the homepage. No band, shadow, or rule separates header from hero. On narrow screens the header changes, as described under Responsive.

## Hero

The hero is a large two-column opening. On the left, a tall photograph placeholder showing a wooden trophy, built as a warm wood-toned box in pale tan and dark brown with a soft grey blur beneath the trophy shape, labelled "Placeholder: wooden trophy photograph". On the right, a bold headline, "A wooden trophy made to measure", a supporting line, "Create a one-of-a-kind trophy, carved in wood, to celebrate every finish line.", and two bright orange buttons in a row: "Create my trophy" and "View trophies". The first button opens the product view; the second is inert, because its destination was not separately recorded. The hero photograph fades in with the measured image timing as it loads. There is no badge, rating strip, price, scroll cue, or caption in the hero, and hovering the photograph changes nothing that was recorded.

## Reassurance marquee

Beneath the hero runs a slim reassurance strip whose list of short trust phrases travels steadily sideways in a seamless loop, repeating so the strip never empties. Rendered capture proved the loop exists and measured its timing, but the exact phrases and the strip's precise position were not recorded, so its placement here and its wording are build decisions drawn from the benefits section below: "Natural, local wood", "Precise engraving", "Handmade in our workshop", and "Shipped within 48 hours", repeated to fill the strip. The phrases sit in small plain type on a pale ground, separated by generous space, with no icons required and nothing clickable. Under reduced motion the strip rests still with the phrases simply laid out in a row.

## Best-sellers product grid

A section headed "Personalised wooden trophies" with the subheading "Our best-sellers", followed, deliberately and exactly as recorded, by the line "No products found in this collection." — keep that line even though eight cards stand beneath it; do not tidy the contradiction away. The grid holds eight product cards in order, each a pale grey card with a trophy placeholder above a title, a from-price, and a "Personalise" button:

1. "Harbour Lights Marathon" — "From $32"
2. "Summit Pass Challenge" — "From $32"
3. "Iron Coast Triathlon" — "From $38"
4. "Grand Valley Tour" — "From $32"
5. "Capital City Marathon" — "From $32"
6. "Riverside Half" — "From $42"
7. "Personalised Trophy" — "From $32"
8. "Bespoke Trophy" — "From $42"

Each placeholder is a pale grey box with a wood-toned trophy shape and faint blurred grey shadow, labelled with its product name. Imagery fades in with the measured timing. At rest, titles are black and "Personalise" buttons neutral white with black text and a thin black border — a disclosed stand-in, as that state was not separately recorded. On hover the button fills orange and the title warms to orange; that change was observed but not timed, so it borrows the measured link timing as a build decision. Only the first card opens the product view; the other cards and all "Personalise" buttons are inert. No badges, discounts, ratings, or stock notes appear.

## Why choose Ember Oak — benefits

A section headed "Why choose Ember Oak?" holding four white cards in four columns, each a short bold heading above one plain sentence:

- "Natural, local wood" — "Wood from sustainably managed local forests."
- "Precise engraving" — "Your text and artwork engraved with precision."
- "Handmade in our workshop" — "Every trophy is made by hand in our own workshop."
- "Fast delivery" — "Shipped within 48 hours, across the country and beyond."

Card imagery fades in with the measured timing. The white cards lift slightly under the pointer with the measured card timing; capture recorded that lift on white list cards without verifying the family, so applying it here and to advice cards is a build decision. Cards are inert text.

## Reviews — they trust us

A customer-review section headed "They trust us", built as three review cards in a row, each carrying green five-star marks and a short rating summary. In order: "Excellent" with "Based on 19 reviews"; "Excellent 4.7 out of 5" with "Based on 36 reviews"; and "Excellent 5.0 out of 5" with "Based on 22 reviews". The green of the stars is the only green on the page. There are no reviewer names, written testimonials, dates, or platform logos, because none were recorded; do not invent a single quote. The cards are inert, and hovering them changes nothing that was recorded.

## Advice — our tips

An advice section headed "Our tips" with three white article cards. Only the first card's title and text were recorded, and the other two repeat it exactly as observed, so all three cards read the same: the title "How do you create a personalised trophy?", the sentence "See how a made-to-measure wooden trophy comes together, from choosing the design to the final engraving.", and the label "Read the article". Keep the repetition; do not write two further articles. Any card imagery fades in with the measured image timing, and the white cards share the measured hover lift described with the benefits. The "Read the article" labels warm toward orange on hover like other links and are otherwise inert, because no article page was observed.

## Call-to-action band

A large bright orange band closes the homepage content: the bold headline "Create your made-to-measure wooden trophy", the supporting line "A one-of-a-kind design, carved in wood, for your sporting, professional, and personal events.", and one button, "Create my trophy". The headline and line sit in dark or white type centred or left-aligned in one generous block. The button is inert in this band even though the same words open the product view in the hero; that distinction is deliberate and recorded. There is no form, price, deadline, or secondary link in the band.

## Footer

The page ends in a black footer of small white text. It carries a help group headed "Need help?" and these inert labels in order: "Contact", "FAQ", "Delivery and returns", "Personalisation", "Track my order", "Terms of sale", "Legal notice", "Privacy policy", and "Cookie preferences". The last label is plain inert text only: choosing it opens nothing, and no consent banner or preference panel exists anywhere in the build. Beneath the labels sit two closing lines: "© 2026 Ember Oak. All rights reserved." and "Ember Oak — Personalised wooden trophies". Footer labels warm toward orange on hover with the measured link timing and are otherwise inert; no destination was verified for any of them. There is no newsletter field, social row, payment mark, address, or back-to-top button in the footer, because none was recorded.

## Product view

Choosing the hero button or first card replaces the homepage with the product view; announcement bar, header, and footer remain, and the wordmark returns home. A large viewer placeholder stands beside the details: a plain white box with faint diamond outline, soft grey shadow, and label "Placeholder: product viewer — wooden trophy". The model behind it did not visibly render in earlier observation, so no rotation, zoom, thumbnail rail, or preview is built. Beside it: "Harbour Lights Marathon Finisher Trophy", "From $32", and an inert orange "Add to basket" button.

Below, an order-steps section headed "How does my order work?" lists the steps in order: "Personalise", "Add to basket", "Order online or ask for a personalised quote.", "We create your proof", and "We engrave and ship your trophy within 48 hours." Then the customisation block: four inert tab labels in a row — "Engraving", "Wood", "Content", "Accessories" — followed by the option groups as recorded: "Wood of your choice" with "Wood" and "Natural"; "Design 1 / 2"; and "Accessories" with "Metal plaque", "No plaque", and "Metal plaque $14". The block ends with the total line "Total $32". Every tab and option is static and inert: nothing highlights, selects, or recalculates, and the total never changes. After that stands the heading "You may also like" with nothing beneath it, because the related products were not separately recorded. The view closes with the review summary "Excellent 5.0 out of 5" and "Based on 22 reviews", with green five-star marks. There is no quantity picker, delivery estimator, gift option, or sticky buy bar in the product view.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage, hovering at each scroll step, and clicking the non-anchor buttons. The desktop pass was incomplete: navigation timed out after 60 seconds waiting for the load event, the measured page height came back as only the 900 px viewport, and no click targets were reached — yet the page itself rendered, 18 hover targets were collected, and 23 animations were recorded as started with 5 cancelled, so the desktop evidence below is real but partial. The mobile pass completed cleanly with no errors: the page measured 15211 px tall, 107 hover targets were collected, 45 animations were recorded as started and none cancelled, and the click pass reached only the "Menu" and "Search" header buttons. No consent control was clicked on either viewport. Headline findings against the earlier stylesheet-only table are fourfold. First, the reassurance marquee never before seen on screen is alive: a 20000 ms linear infinite loop, twice on desktop and four times on mobile, sampling catching it travelling over a thousand pixels sideways. Second, the image fade is the busiest motion: 100 ms opacity transitions, 7 on desktop and 39 on mobile. Third, two hover systems now have rendered values — white cards lift over 300 ms (6 desktop recordings) and links warm to orange over 150 ms (4 full-length plus interrupted fractional restarts) — while the product-card colour change itself stayed untimed. Fourth, the overlay panel really opens on mobile, fading in over 300 ms, but its contents were not recorded, so none is built. Spinners, collapse, viewer highlight and sticky zoom, scroll reveal, and retained scroll position produced no recorded animation. Counts include repeats as capture scrolled and hovered.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Reassurance marquee | Load | The reassurance strip's list | The list travels sideways in a seamless loop; recorded 2 times on desktop and 4 on mobile, sampling caught the sideways offset passing 1300 px on desktop, opacity steady throughout | 20000 ms | 0 ms | linear | Sideways translation from rest to one full loop width; infinite iterations | Measured in rendered capture on both viewports; built as the strip beneath the hero, wording and placement are build decisions, still under reduced motion |
| Image fade | Load and scroll | Hero, product, benefit, and advice imagery | Each image fades from transparent to opaque as it loads; recorded 7 times on desktop and 39 on mobile, sampling caught opacity rising from 0 to about 0.98 with no transform | 100 ms | 0 ms | ease | Opacity only; one iteration | Measured in rendered capture on both viewports, confirming the stylesheet value; built on placeholder faces |
| White card lift | Hover | White list cards with rounded corners | The card translates upward slightly under the pointer and settles back on leave; recorded 6 times on desktop, sampling showed no positional change while the transition was armed | 300 ms | 0 ms | ease | Translate only; one iteration | Measured in rendered capture on desktop; exact card family not verified, built on the benefit and advice cards as a build decision |
| Link colour warm | Hover | Text links with an orange hover state | The label colour eases from black toward bright orange and back; recorded 4 times at full length on desktop, plus interrupted restarts near 17 ms and 52 ms that are the same transition mid-flight | 150 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on desktop; built on header, footer, and advice links |
| Product-card hover colour | Hover | A product card's "Personalise" button and title | The button fills bright orange and the title warms to orange, quickly, under half a second; observed directly in earlier observation but not separately timed in rendered capture | Not recorded | Not recorded | Not recorded | Colour and background colour | Observed, duration not recorded; built using the measured 150 ms link timing as a disclosed build decision |
| Overlay panel fade | Click | A full-screen overlay and its white rounded container on mobile | Both fade from transparent to opaque as the panel opens; recorded once each on mobile after choosing the header buttons, sampling caught opacity rising from 0 to about 0.99 | 300 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on mobile, confirming the stylesheet value; panel contents not recorded, so no panel is built and the buttons stay inert |
| Overlay close label | Not recorded | The overlay panel's close control | A close-control opacity transition in the stylesheet; not separately recorded in rendered capture | 300 ms | Not recorded | ease-in-out | Opacity only | Measured stylesheet value; not built, no panel exists |
| Loading spinners | Loading | Buttons, inputs, and the overlay container in a loading state | A rotating spinner; no loading state was entered during capture | 1000 ms | Not recorded | linear | Rotation through one full turn; infinite iterations | Measured stylesheet value; not recorded in rendered capture; no spinner is built |
| Collapse behaviour | Not recorded | Collapsible rows and their icons | Row opacity and icon transform transitions in the stylesheet; no collapse was opened during capture | 350 ms | Not recorded | ease | Opacity and transform | Measured stylesheet value; not recorded in rendered capture; no collapse is built |
| Product visual highlight | Not recorded | The product viewer highlight | A highlight animation around the viewer; the product view was not part of the capture | 350 ms | Not recorded | ease-out | Outline colour and offset | Measured stylesheet value; not recorded; viewer built as a still placeholder |
| Sticky viewer zoom | Scroll | The sticky product viewer | Transform and clip-path zoom transitions in the stylesheet; the product view was not part of the capture | 350 ms | Not recorded | ease | Transform and clip-path | Measured stylesheet value; not recorded; viewer built static |
| Sticky viewer shadow and views | Scroll | The sticky viewer's shadow and view switcher | Shadow, opacity, and visibility transitions in the stylesheet, one delayed by its own duration; not recorded | 200 ms | 0 ms, and 200 ms on the zoomed state | Not recorded | Box-shadow, opacity, and visibility | Measured stylesheet value; not recorded; not built |
| Scroll reveal | Scroll | Page sections | Earlier observation: sections appear as they are reached, with no clear fade or slide visible; no scroll-triggered section animation was recorded on either viewport | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build every section settled and fully visible |
| Retained scroll position | Reload | The homepage | Earlier observation: the page returned to the same scrolled position after reload, with no loading animation clearly seen | Not recorded | Not recorded | Not recorded | Not recorded | Observed behaviour; not reproduced — the build starts at the top |
| Three-dimensional trophy models | Not recorded | Product cards and the product viewer | Earlier observation: the models did not visibly render, leaving a faint blurred grey shadow on cards and a near-blank viewer with a faint diamond outline | Not recorded | Not recorded | Not recorded | Not recorded | Not verified — cards and viewer built as labelled still placeholders with no rotation or preview |
| Pooled utility durations | Not recorded | Generic transition utility classes | Stylesheet utility durations of 150 ms and 300 ms exist as pooled values; the rendered link and card timings above are their assigned uses | 150 ms and 300 ms | Not recorded | Not recorded | Not recorded | Measured stylesheet values; never assigned beyond the rows above |

No other motion exists: no parallax, counter, carousel, page transition, or accordion. The shop keeps its strip rolling, fades imagery in almost instantly, answers the pointer with a lift and a warming to orange, then sells.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, and the earlier observation covered one desktop viewport only. The desktop capture was incomplete — navigation timed out, the measured height was only the viewport's 900 px, and no buttons were clicked — so desktop arrangement rests on the earlier observation, while the mobile capture completed cleanly and measured the page at 15211 px tall. Recorded facts: the marquee loop and the 100 ms image fade ran at both sizes with identical durations and easings; the card lift and link colour warming were recorded on desktop only; the overlay panel fade was recorded on mobile only, after choosing the "Menu" and "Search" header buttons, which is how the narrow header presents itself; and the mobile page is very tall, so sections stack in a long single column rather than compressing. Build decisions for narrow screens: announcement bar wraps if needed; wordmark left with inert "Menu" and "Search" right, replacing category, language, and icon labels; hero stacks placeholder above headline and buttons; marquee keeps its speed, still under reduced motion; product cards in one column, or two if space allows, empty-collection line kept; benefit, review, and advice cards stack in order; orange band and footer stack with generous padding. The product view stacks viewer above title, price, and button, then steps, options, total, lone related heading, and review summary. Nothing scrolls horizontally; timings are identical.

## What does not exist

- No working basket, checkout, account, search, language switcher, or category page; header labels are inert and only the wordmark, the hero's first button, and the first product card switch views.
- No menu or search overlay panel, despite its measured fade; its contents were not recorded.
- No product pages for the other seven cards, and no article page behind any advice card.
- No related products beneath the "You may also like" heading.
- No three-dimensional trophy model, rotation, zoom, thumbnail rail, or customisation preview; cards and viewer are labelled still placeholders.
- No selection behaviour in the customisation block; tabs and options never highlight and the total never recalculates.
- No loading spinner, collapse row, sticky viewer zoom, or highlight animation in the build, despite their stylesheet values.
- No scroll reveal and no retained scroll position on reload; sections rest fully visible and the page starts at the top.
- No reviewer names, written testimonials, or platform logos; reviews are star marks and rating summaries only.
- No newsletter field, social row, payment marks, or address in the footer.
- No banner, popup, badge, chat widget, or consent prompt; the footer cookie label is inert text only.
- No real photography, logo artwork, or brand imagery; every image is a labelled placeholder box.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, image files, libraries, audio, or video. Use generic bold rounded and plain sans stacks; use the six measured colours only, mixing pale grey and mid wood tones at partial opacity. Lay the homepage out in this order: the dark announcement bar with "Free delivery on orders over $110*"; the white header — "Ember Oak" left, the eight category labels, "EN", and "Search" / "Account" / "Cart" right, links warming toward orange over 150 ms with ease on hover, all inert except the wordmark; the two-column hero with the trophy placeholder left and "A wooden trophy made to measure", its supporting line, and the two orange buttons right, imagery fading in over 100 ms with ease, "Create my trophy" opening the product view and "View trophies" inert; the reassurance marquee strip looping its four phrases over 20000 ms linear, still under reduced motion; "Personalised wooden trophies" / "Our best-sellers" with the empty-collection line kept, then the eight product cards in order with their from-prices and neutral "Personalise" buttons, button and title warming to orange on hover over 150 ms, only the first card opening the product view; "Why choose Ember Oak?" with the four white benefit cards lifting slightly on hover over 300 ms with ease; "They trust us" with the three green-starred review summaries and no invented quotes; "Our tips" with the three identical advice cards, white, lifting on hover, "Read the article" inert; the large orange band with its headline, supporting line, and inert "Create my trophy" button; and the black footer with the help labels, the inert cookie-preferences label, and the two closing lines. The product view reuses bar, header, and footer, with viewer placeholder, title, "From $32", inert "Add to basket", order steps as written, static customisation groups with "Total $32", the lone related heading, and the review summary. Under reduced motion everything rests settled, marquee still, no fades or lift.

## Verify

- The homepage reads in order: announcement bar, white header, two-column hero, reassurance marquee, best-sellers grid with its empty-collection line, benefits, reviews, advice, orange band, black footer; the hero's first button and first card open the product view and the wordmark returns.
- The marquee loops steadily over 20000 ms and rests still under reduced motion; imagery fades in over 100 ms; no section fades or slides in on scroll and the page starts at the top.
- Header, footer, and advice links warm toward orange over 150 ms on hover and open nothing; no menu, search, account, or basket panel appears.
- Product cards rest neutral, fill and warm to orange on hover, and only the first card navigates; the other cards and every "Personalise" button are inert.
- Benefit and advice cards lift slightly over 300 ms on hover; review cards show green stars and summaries only, with no names or quotes.
- The three advice cards repeat the same title, sentence, and label; the orange band's button is inert.
- The product view shows the still viewer placeholder, title, from-price, inert add-to-basket button, order steps, static customisation groups, an unchanging total, the lone related heading, and the review summary.
- Only the six measured hex values appear in the build, green stays in the review stars, orange stays in buttons, hovers, and the band, and no real photography or model is loaded.
- Every footer label is inert, the cookie-preferences label opens nothing, and no banner or consent prompt appears anywhere.
- At 390 px wide the header shows "Menu" and "Search", sections stack in order in one long column, nothing scrolls horizontally, timings are unchanged, and under reduced motion everything rests settled and fully visible.
