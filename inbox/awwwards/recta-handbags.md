---
title: Recta
sourceUrl: https://thelinearity.com/
siteType: Fashion & Beauty
author: tole
tags: luxury-handbags, cream-editorial, huge-wordmark, product-grid, black-story-page
---

# Recta

## Role

You are a front-end developer building the website of Recta, a small luxury handbag house that treats every bag as a single hand-drawn line made solid. The build is one page holding two views: a pale cream homepage that runs from a thin announcement bar and a white navigation row through a full-screen hero with an enormous wordmark at its base, a centred intro paragraph, a grid of ten handbags with names and prices, a wide founding-collection photograph, a founder portrait with an italic quotation, a centred newsletter block, and a split footer; and a second, black story view reached from the navigation, with a large pale heading, numbered dimension tabs, five accordion-style headings, and a closing lineage section. There is no working shop, checkout, account system, search results page, or journal in the build, and no real photography or video is loaded.

## Goal

The site should feel quiet, expensive, and almost empty: pale cream ground, black and dark grey type, one red announcement line, and handbags in tan, stone, bone, and pecan tones carrying nearly all of the colour. The typography does the showing off — an elegant, thin, high-contrast serif with wide letter spacing for the giant wordmark and headings, small plain sans-serif for navigation, prices, and body text, and italic serif only for the founder quotation. Motion is restrained and slow where it exists at all: tiny loading dots fade in alternation while imagery settles, photographs and sections fade in over a few hundred milliseconds, hairline rules draw themselves out over a second and a half, and theme colours cross-fade over half a second. Nothing bounces, parallaxes, spins, or scales up for attention. The black story view is the deliberate inversion: same restraint, white type on black, numbered tabs and named chapters instead of products.

## Rules

- Use only the fictional brand, founder, product names, prices, and copy written in this prompt. Invent no further products, collections, people, places, or contact details.
- No measured hex values exist for this design, so use no hex values at all. Every colour is described in words only — pale cream, off-white, white, black, dark grey, red, tan, stone, bone, pecan, muted purple, muted green, and brown — and set as named colour words or mixed from black or white at partial opacity, never as invented hex values.
- Motion must follow the motion table. Rendered capture timings take priority. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The navigation words are static, inert labels except "Story", which opens the black story view, and the story view needs a plain way back to the homepage. The destinations of "Shop", "Craft", and "Journal" were not recorded, so they lead nowhere.
- "Login", "Search", "Wishlist (0)", and "Cart (0)" are inert labels. No account, search, wishlist, or cart behaviour is built, because none was verified. The one exception is the small-screen menu control, which opens the measured side drawer described in the motion table; the drawer holds the same navigation words and nothing else.
- Every photograph and the hero moving image are labelled placeholder boxes. No real media is loaded, and no video element is built.
- The newsletter block is static text with an inert subscribe label. No form submission, validation, or confirmation state is built, because none was recorded.
- Respect reduced-motion preferences: under reduced motion the loading dots rest visible, photographs and sections rest fully opaque, hairlines rest fully drawn, the drawer appears instantly, and every colour change is skipped.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

No hex values were measured for this design, so this prompt publishes none. Colour is described in words only, and the build must stay inside that description:

- Pale cream and off-white: the homepage ground, the empty rectangles behind loading product imagery, and the quiet fields of the placeholder boxes.
- White: the navigation bar, and the type on the black story view.
- Black and dark grey: primary and secondary text on the homepage, the small loading dots, and the entire ground of the story view.
- Red: the single announcement line at the very top, and nothing else.
- Tan, stone, bone, and pecan: the handbags themselves, carried by the placeholder labels and flat named-colour fields.
- Muted purple, muted green, and brown: clothing tones inside the photographic placeholders, described in words on the labels rather than painted as new colours.

Hairlines and dividers are black or white at partial opacity — roughly a third strength — never a separate grey hex. The fixed header sits on a translucent wash of the page ground with a very slight backdrop blur, so content passing beneath it softens rather than disappearing. Placeholder boxes use flat named-colour fields in the tones above with a short descriptive label, never gradients and never new colour values.

Typography by character only, never by name. Display type is an elegant, thin, high-contrast serif with wide letter spacing: the enormous hero wordmark, the section headings, the founding-collection caption, and the large headings on the black story view. Interface type is a small, plain sans-serif with no decorative detail: navigation words, product names, prices, footer links, tabs, and body text, with prices in tabular figures so the columns align. The founder quotation alone is set in italic serif at a comfortable reading size, with the founder name and role returning to small sans-serif beneath it. Uppercase is used sparingly and deliberately — the wordmark, the story headings, the collection link, and the legal footer line — while product names and body copy stay in ordinary mixed case. Nothing is set in a monospace or handwritten face.

## Announcement bar

A thin bar runs across the very top of the homepage, above the navigation, carrying one centred red line in small sans-serif type: "Free shipping within the country. Happy holidays!" The bar is part of the page flow, not an overlay, and the fixed navigation sits directly beneath it. It carries no close control, no link, and no second message, and it does not rotate or scroll. On the black story view the announcement bar is absent; that view begins with its own black hero.

## Navigation

Beneath the announcement bar sits a white navigation row in small sans-serif type. On the left, in this exact order: "Shop", "Craft", "Story", "Journal". In the centre sits the wordmark, set in the thin wide-tracked serif at a modest size, reading "RECTA". On the right, in this exact order: "Login", "Search", "Wishlist (0)", "Cart (0)". The row is fixed to the top of the viewport under the announcement bar, on a translucent wash of the ground with a slight backdrop blur, and its text and background colours cross-fade over the short timing in the motion table when the theme shifts between the cream homepage and darker sections. Hovering "Shop" produced no obvious change when observed, and no hover treatment for any navigation word was recorded, so in the build the words rest unchanged under the pointer. Only "Story" does anything: choosing it opens the black story view. "Shop", "Craft", and "Journal" are inert because their destinations were not recorded, and "Login", "Search", "Wishlist (0)", and "Cart (0)" are inert labels with no panels, drawers, or counts that ever change. At small widths the row compacts to a menu control and a search control on the left, the wordmark in the centre, and the cart label on the right; choosing the menu control slides in the side drawer measured in the motion table, holding the same navigation words.

## Hero

The homepage opens with a full-screen hero: a placeholder box for a moving image of a woman in a grey coat holding a tan handbag beside a rocky river, labelled "Placeholder: hero moving image — woman in a grey coat holding a tan handbag beside a rocky river". The original scene moves slowly, the figure and water drifting with a gentle camera wander, but no timing for that drift was recorded and no video is built, so the placeholder rests still and fully readable. Across the base of the hero, spanning nearly the full width, stands the enormous wordmark "RECTA" in the thin, high-contrast, wide-tracked serif, large enough that the letters themselves are the composition. The hero copy block fades in over the short ease-in timing in the motion table as the page settles. There is no headline sentence, no call-to-action button, no scroll indicator, and no caption on the hero beyond the wordmark itself. While the hero imagery settles, three tiny black loading dots, each only a few pixels across, fade in alternation with staggered delays, as described in the motion table; they are a loading signal, not decoration, and they rest visible under reduced motion.

## Intro

Beneath the hero, centred on the cream ground with generous empty space around it, sits a short intro paragraph in plain sans-serif type, three beats long, reading exactly: "Every design of Recta begins as a line, drawn by hand. From this line, each handbag is shaped with precision and purpose. With no excess, no compromise, and no deviation from the original idea. This is recta." The paragraph is narrow, centred, and unadorned — no heading above it, no rule, no link beneath it. It fades in over the short ease-in timing in the motion table as it enters view, and otherwise rests still. The final short sentence stands as its own line, quieter than the rest, the way a signature sits under a letter.

## Product grid

Below the intro runs the product grid: ten handbags in three columns on desktop, each card a tall photographic placeholder with the product name and price in small sans-serif type underneath, and an underlined "Add to cart" label beneath the price. The ten cards, in this exact order, are:

1. "Alba Stone" — "$820.00" — placeholder label "Placeholder: Alba Stone handbag photograph".
2. "Petite Stone" — "$820.00" — placeholder label "Placeholder: Petite Stone handbag photograph".
3. "Trio Stone" — "$1,120.00" — placeholder label "Placeholder: Trio Stone handbag photograph".
4. "Linea Stone" — "$820.00" — placeholder label "Placeholder: Linea Stone handbag photograph".
5. "Mini Stone" — "$520.00" — placeholder label "Placeholder: Mini Stone handbag photograph".
6. "Trio Stone mini" — "$720.00" — placeholder label "Placeholder: Trio Stone mini handbag photograph".
7. "Alba Bone" — "$820.00" — placeholder label "Placeholder: Alba Bone handbag photograph".
8. "Mini Bone" — "$520.00" — placeholder label "Placeholder: Mini Bone handbag photograph".
9. "Trio Bone" — "$720.00" — placeholder label "Placeholder: Trio Bone handbag photograph".
10. "Mini Pecan" — "$520.00" — placeholder label "Placeholder: Mini Pecan handbag photograph".

Each photograph fades from transparent to fully opaque over the short timing in the motion table as it loads, and before it arrives the card shows a blank pale-cream rectangle with only thin line-art arcs and the three tiny fading loading dots. Hovering a card was observed to swap its photograph for a second photograph of a model carrying the bag, with the underlined "Add to cart" label appearing beneath it, the swap looking quick at roughly under a second; the exact timing was not recorded, so in the build each card rests on its first placeholder with the "Add to cart" label visible at all times, and no swap is built. Choosing "Add to cart" does nothing, because no cart behaviour was verified, and the cart count in the navigation never changes. No badges, ratings, colour swatches, or sale marks appear on any card.

## Founding collection

Beneath the grid stands the founding-collection block: one wide photographic placeholder, labelled "Placeholder: founding collection photograph — handbags arranged against a pale studio ground", with a centred caption over or beneath it reading "The Founding Collection" in the elegant serif, and a small uppercase underlined link beneath the caption reading "SEE THE COLLECTION". The photograph fades in over the same short timing as the product imagery, and its caption block fades in over the short ease-in section timing. The link is inert, because its destination was not recorded. There is no paragraph of supporting copy, no date, and no second link; the width of the photograph and the emptiness around the caption carry the section.

## Founder

Next comes the founder section: a portrait placeholder, labelled "Placeholder: founder portrait photograph", beside or above an italic serif quotation reading exactly: "It all begins with a line drawn by hand, a line that speaks to the soul. This line travels through geometry, craft, and human hands until it reaches the one who carries it." Beneath the quotation, in small sans-serif type, stand the name "Mara Ellison" and the role "Founder of Recta". The section fades in over the short ease-in timing as it enters view. There is no biography paragraph, no signature graphic, and no link; the portrait, the quotation, and the two quiet attribution lines are the whole section.

## Newsletter

A centred newsletter block follows, in plain sans-serif type on the cream ground. It reads, in this exact order: the heading "Join our community", the line "Be part of our journey", the inert label "Subscribe", and the supporting sentence "Stay in touch with us for the latest updates, new collections and private offers." No email field behaviour, validation, or confirmation state was recorded, so the block is built as static text with the subscribe label resting inert; if a field outline is drawn for composition, it accepts no submission and shows no success or error state. The block fades in over the short ease-in section timing and otherwise rests still. One contact line closes the block: "hello@recta.example".

## Footer

The homepage closes with a footer in small sans-serif type: link columns at the left and right, a thin vertical divider running down the centre, and social labels at the bottom. The centre divider is a hairline at partial opacity that draws itself downward over the vertical-line timing in the motion table as the footer enters view, then rests complete. The footer words, in this exact order, are: "Materials", "FAQs", "Contact Us", "Legal", "Photo Journal", "Short Films", "©2026 Recta", and the uppercase legal line "PRIVACY POLICY", "TERMS OF SERVICE", "SHIPPING & RETURNS", "CARE". Every footer word is an inert label; no destination was recorded for any of them. There is no address block, no payment marks, no language selector, and no back-to-top control.

## Story view

Choosing "Story" in the navigation opens the second view: black ground, white type, the same restraint inverted. It opens with a black hero carrying the large wide-tracked serif heading "A LEGACY BEYOND A BRAND" and the smaller uppercase line "EXPLORE OUR STORY" beneath it. Below stands a section headed "LINEAGE OF SHAPE", with a row of numbered dimension tabs reading, in this exact order: "1D", "2D", "3D", "4D", "5D", "6D", "7D", "8D", "9D". Beneath the tabs stand five accordion-style headings, in this exact order: "THE STORY", "TRANSFORMATION", "MAKING", "REVEAL", "YOU". No panel copy for the tabs or headings was recorded, so they are built as headings and tab labels only, resting closed and inert, with no invented paragraphs behind them. The view closes with a section headed "A THREAD OF INTENT" and the single name "Mara" beneath it. A plain way back to the homepage must be present, since the navigation words other than the return path were not recorded on this view. Theme colours cross-fade over the half-second timing in the motion table as the view changes, so the move from cream to black softens rather than snapping. Nothing else exists on this view: no products, no prices, no newsletter, and no footer columns.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling, hovering, and choosing the non-anchor buttons. The desktop pass is honestly unresolved: its navigation load event timed out at sixty seconds, the page title arrived but no animation events, hover targets, or click targets were recorded, and the measured page height stayed at one viewport, so desktop contributes zero started animations and every timing below comes from the mobile pass alone. On mobile the page rendered fully at 5739 px tall, with 104 animations recorded as started and 17 as cancelled. The headline findings against the earlier observation-only table, in which every cell was not recorded, are fivefold. First, the scroll-in question is resolved: sections and caption blocks fade in over 300 ms with ease-in, and photographs fade from transparent to opaque over 300 ms with cubic-bezier(0.4, 0, 0.2, 1). Second, a loading system exists that observation never named: groups of three tiny black dots fade in alternation over 800 ms, endless, with delays of 0 ms, 300 ms, and 600 ms inside each group, sampled between roughly a fifth strength and full opacity; eighteen such dot animations were running after load and twelve remained at the end of capture. Third, hairline rules animate: horizontal lines scale out from their left or right origin over 1500 ms with ease, their small rotated markers fade in over 1500 ms after an 800 ms delay, and the footer's vertical centre line draws downward over 1000 ms with ease. Fourth, theme changes are timed: the fixed header cross-fades colour and background over 300 ms, and whole sections cross-fade colour and background over 500 ms, both with the easings in the table. Fifth, the small-screen menu drawer is a real timed panel: it slides in from the right over 500 ms with cubic-bezier(0.4, 0, 0.2, 1), sampled travelling from a full viewport width off-canvas toward rest, with its backdrop fading and blurring over the same 500 ms. Two observed behaviours stayed unrecorded even now: the hero moving image drift produced no animation events, and the product-card hover photograph swap produced no dedicated timing, so both remain not recorded and unbuilt. One further measured value, a 2000 ms scale on a button's radial hover layer, fired during the click pass; its exact visual role was not verified, so it is listed but not built as a visible effect.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Loading dots | Continuous while imagery settles | Groups of three tiny black dots on loading imagery | Opacity fades in alternation, sampled between roughly 0.2 and 1; eighteen running after load, twelve at capture end | 800 ms | 0 ms, 300 ms, and 600 ms across each trio | ease per keyframe segment inside a linear wrapper | Opacity only; endless, alternating | Measured in rendered mobile capture; built |
| Photograph fade-in | Image load | Product, collection, and hero photographs | Opacity rises from 0 to fully opaque; sampling caught the full travel | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration | Measured in rendered mobile capture; built |
| Section fade-in | Scroll into view | Intro, grid, collection caption, founder, and newsletter blocks | Opacity rises from 0 to fully opaque as each block enters | 300 ms | 0 ms | ease-in | Opacity only; one iteration | Measured in rendered mobile capture; built |
| Header colour cross-fade | Theme shift under scroll | The fixed navigation row | Text colour and background wash cross-fade together | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour and background only; one iteration | Measured in rendered mobile capture; built |
| Section theme cross-fade | Theme shift | Whole sections and the page ground | Text colour and background cross-fade between cream and dark themes | 500 ms | 0 ms | ease | Colour and background only; one iteration | Measured in rendered mobile capture; built |
| Horizontal hairline draw | Scroll into view | Thin horizontal rules with small rotated markers | Line scales out from its left or right origin to full width | 1500 ms | 0 ms | ease | Scale only; one iteration | Measured in rendered mobile capture; built |
| Hairline marker fade | Scroll into view | Small rotated markers at the hairline ends | Opacity rises from 0 to fully opaque after the line begins | 1500 ms | 800 ms | ease | Opacity only; one iteration | Measured in rendered mobile capture; built |
| Footer centre line | Scroll into view | The vertical divider in the footer | Line scales downward from its top origin while fading in | 1000 ms | 0 ms | ease | Scale and opacity; one iteration | Measured in rendered mobile capture; built |
| Menu drawer slide | Choosing the small-screen menu control | The side drawer panel | Panel slides in from the right, sampled from a full viewport width off-canvas toward rest | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Horizontal position only; one iteration | Measured in rendered mobile capture; built at small widths |
| Drawer backdrop | Choosing the small-screen menu control | The backdrop behind the drawer | Background fades while backdrop blur strengthens | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Background and backdrop filter; one iteration | Measured in rendered mobile capture; built at small widths |
| Button radial layer | Choosing a wide uppercase button | The radial layer behind a wide button label | Scale change on the layer; exact visual role not verified | 2000 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Scale only; one iteration | Measured in rendered mobile capture; not built as a visible effect |
| Hero image drift | Load, continuous | The hero moving image | Scene moves slowly; the camera appears to drift | Not recorded | Not recorded | Not recorded | Not recorded | Observed, no animation events recorded; not built, placeholder still |
| Product card hover swap | Hover | Product card photograph and "Add to cart" label | Photograph swaps to a model carrying the bag and the underlined label appears; looked quick, roughly under a second | Not recorded | Not recorded | Not recorded | Not recorded | Observed, timing not recorded; not built, first placeholder and label rest visible |
| Navigation hover | Hover | "Shop" and the other navigation words | No obvious change observed | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built static with no hover treatment |

No other motion exists in the build: no parallax, carousel, marquee, counter animation, scroll-driven scaling, image zoom, or spinning element. The kinetic character is slow fades, hairlines drawing themselves, three tiny dots breathing while imagery arrives, and half-second theme cross-fades between cream and black.

## Responsive

The earlier observation covered one desktop viewport only. Rendered capture then timed out on desktop — load event unresolved at sixty seconds, zero animations recorded, page height stuck at one viewport — while the mobile pass at 390 by 844 rendered the full page at 5739 px tall with every timing in the motion table measured there. Recorded small-screen facts: the navigation compacts to a menu control and a search control on the left, the wordmark in the centre, and the cart label on the right; choosing the menu control slides a full-width drawer in from the right over 500 ms with a fading, blurring backdrop; the product grid and editorial blocks stack into narrower columns, with at least one two-column grid present at mobile width; the fixed header keeps its translucent wash, slight backdrop blur, and 300 ms colour cross-fade; and the loading dots, photograph fades, section fades, hairline draws, and theme cross-fades all run at mobile width with the timings in the table. Build decisions for narrow screens: run the product grid in two columns with the same ten cards in the same order, names, prices, and visible "Add to cart" labels; keep the hero wordmark spanning the width at a size the viewport can hold, over the same still placeholder; stack the founder portrait above the quotation; keep the newsletter block centred with the same copy; let the footer columns stack with the centre divider still drawing downward over 1000 ms; and on the story view let the dimension tabs wrap to two rows while the five headings and closing section keep their order. At desktop widths the composition follows the observed layout exactly — three-column grid, left and right navigation groups around the centred wordmark, split footer — with the mobile-measured timings applied, since no desktop timing was recorded to contradict them. Nothing scrolls horizontally at either size.

## What does not exist

- No working shop, product pages, checkout, or cart; "Add to cart" labels and the cart count are inert.
- No working login, search, wishlist, craft, or journal destinations; those words render inert.
- No real photography and no video element; every image is a labelled placeholder box and the hero rests still.
- No product-card hover photograph swap and no timed navigation hover treatment; cards and navigation rest in their final readable state.
- No newsletter submission, validation, or confirmation state; the block is static text with an example contact address.
- No panel copy behind the story view tabs or accordion headings; they rest closed with nothing invented behind them.
- No visible button radial-layer effect, despite its measured 2000 ms scale value; its role was not verified.
- No hex colour values anywhere; colour is named in words or mixed from black and white at partial opacity.
- No banner, chat widget, award badge, or consent prompt on either view.
- No monospace, handwritten, or decorative type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic elegant serif stack with wide letter spacing for the wordmark and headings, a generic plain sans stack for navigation, prices, and body text with tabular figures for prices, and italic serif only for the founder quotation. Use no hex values at all; set pale cream, off-white, white, black, dark grey, red, tan, stone, bone, pecan, muted purple, muted green, and brown as named colour words or black and white at partial opacity. Lay out the homepage in exact order: the thin announcement bar reading "Free shipping within the country. Happy holidays!" in red; the fixed white navigation row with "Shop", "Craft", "Story", "Journal" on the left, "RECTA" in the centre, and "Login", "Search", "Wishlist (0)", "Cart (0)" on the right, its colours cross-fading over 300 ms with cubic-bezier(0.4, 0, 0.2, 1) as themes shift; the full-screen hero placeholder with the enormous "RECTA" wordmark across its base, fading in over 300 ms ease-in, with three tiny black loading dots fading in alternation over 800 ms at delays of 0 ms, 300 ms, and 600 ms while imagery settles; the centred intro paragraph with its exact three-beat copy; the ten-card product grid in three desktop columns with the exact names, prices, placeholder labels, photograph fade-ins over 300 ms, and visible underlined "Add to cart" labels; the founding-collection wide placeholder with "The Founding Collection" and the inert "SEE THE COLLECTION" link; the founder portrait placeholder with the exact italic quotation, "Mara Ellison", and "Founder of Recta"; the centred newsletter block with its exact copy and the example contact address; and the split footer with its exact words and the centre divider drawing downward over 1000 ms with ease. Hairline rules elsewhere scale out over 1500 ms with ease and their markers fade in over 1500 ms after an 800 ms delay; sections fade in over 300 ms ease-in and cross-fade theme colours over 500 ms with ease. Choosing "Story" opens the black story view — "A LEGACY BEYOND A BRAND", "EXPLORE OUR STORY", "LINEAGE OF SHAPE" with tabs "1D" through "9D", the five headings "THE STORY", "TRANSFORMATION", "MAKING", "REVEAL", "YOU" resting closed, and "A THREAD OF INTENT" over "Mara" — with a plain way back. At small widths compact the navigation to menu, search, wordmark, and cart, slide the menu drawer in from the right over 500 ms with its fading, blurring backdrop, run the grid in two columns, and stack the founder and footer blocks. Under reduced motion, rest every element settled and readable with no fades, draws, dots, or drawer travel.

## Verify

- The homepage reads in exact order: red announcement line, fixed navigation row, full-screen hero with the enormous wordmark, centred intro, ten-card grid, founding collection, founder, newsletter, split footer.
- The navigation shows "Shop", "Craft", "Story", "Journal", "RECTA", "Login", "Search", "Wishlist (0)", "Cart (0)" in order, only "Story" responds, and hovering any word changes nothing.
- The ten product cards show the exact names and prices in order, each photograph fades in over 300 ms, the loading dots fade in alternation over 800 ms with staggered delays, and every "Add to cart" label rests visible and inert.
- Sections fade in over 300 ms ease-in, hairlines draw over 1500 ms with markers fading after 800 ms, the footer divider draws over 1000 ms, and theme colours cross-fade over 300 ms in the header and 500 ms in sections.
- The founder section shows the exact italic quotation with "Mara Ellison" and "Founder of Recta", and the newsletter block shows its exact copy with no working submission.
- Choosing "Story" opens the black view with "A LEGACY BEYOND A BRAND", the "1D" to "9D" tabs, the five headings resting closed, and "A THREAD OF INTENT" over "Mara", with a way back to the homepage.
- At 390 by 844 the navigation compacts, the menu drawer slides in from the right over 500 ms with a fading, blurring backdrop, the grid runs in two columns, and nothing scrolls horizontally.
- No hex values, real photography, video, banner, consent prompt, working external link, or extra section appears anywhere, and under reduced motion every element rests settled.
