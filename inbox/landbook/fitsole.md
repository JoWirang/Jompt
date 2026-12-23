---
title: Solecircuit — Sneakers, Apparel and the Culture Around Them
sourceUrl: https://fitsole.shop/
siteType: Shopping & Retail
author: agot
tags: sneakers, ecommerce, streetwear, product carousel, sale
---

# Solecircuit — Sneakers, Apparel and the Culture Around Them

## Role

You are a senior front-end engineer building the homepage of Solecircuit, a fictional sneaker and lifestyle retailer. You work from this specification only. Every brand, product, person, price, and place in the build is the fictional copy written below; do not import real sportswear brands, real team names, real product names, or real contact details from anywhere else. Where the specification gives a measured value, reproduce it exactly. The page is a commerce homepage, not a store: carousels, category tiles, and calls to action are presentational, with cart, search, and account as shells.

## Goal

Build one dense, confident retail homepage that feels like a sneaker drop calendar crossed with a department store. A rotating announcement bar and a strict black-and-white header with one red sale accent sit above a full-bleed hero slideshow, a scrolling delivery marquee, and then a rhythm of product carousels separated by category moments: a sale rail, a shop-by-audience trio, a featured running-shoe rail under a campaign banner, a brand wall, a sport-category grid, new arrivals, best sellers, an authenticity marquee, a short story block, customer voices, a membership signup, and a full footer. Typography is uppercase, letterspaced, and unapologetic; product cards are square, flat, and identical in structure so the merchandise carries the colour. Motion is quick and mechanical: two-hundred-millisecond card fades with a cascading delay, four-hundred-millisecond headline swaps, and linear marquees. Nothing should drift, blur, or bounce like a lifestyle template; it should snap like a till receipt printing.

## Rules

- One page only. Category, brand, product, account, search, and cart entries are in-page anchors or inert shells; do not build collection pages, product pages, checkout, or login.
- All copy is the fictional copy in this specification. Fictional labels such as Northcourt, Velocity Works, Courtline, and Strideyard stand in for brands; never write a real brand, league, team, or model name.
- Prices are written out in words with the word credits, for example "one thousand four hundred nineteen credits". No currency symbols and no currency codes anywhere on the page.
- The fictional contact address is hello@solecircuit.example and it must always appear mid-sentence or followed by other text, never as the final token of a sentence.
- Product imagery is generated placeholder photography on white or light grey grounds, square crops, one primary and one secondary angle per card where specified. Never hotlink real product photography. Any video is a labelled placeholder with a poster frame and a pause control.
- Keep the measured palette, type settings, breakpoints, and motion timings in sections 1 and 8A exact.
- Sale badges, save-percentage pills, and the red sale navigation treatment are core identity elements, not decorations; build them as specified.
- Accessibility: skip-to-content link first, aria labels on icon buttons exactly as specified, carousel regions labelled, focus rings visible in black with a red offset, and the reduced-motion behaviour in section 8A.

# Replica Specification

## §1 Palette and type

Palette, measured from the theme variables and custom sale styling:

- White `#FFFFFF` — page background, card ground, header ground, mega-menu ground.
- Black `#000000` — primary text, buttons, hero slideshow ground, footer accents.
- Near-black `#1C1C1C` — alternate dark scheme background and button background in dark sections.
- Sale red `#E32C2B` — save-percentage badge background and sale price emphasis.
- Deep sale red `#CC1B1B` — the SALE navigation label and its hand-drawn ring stroke.
- Bright sale red `#FF2E2E` — SALE navigation hover colour.
- Light grey `#F7F7F7` — quiet panel and image placeholder ground.
- Mid grey `#DADADA` and border grey `#DDDDDD` — hairlines, card borders, input borders.
- Muted text grey `#727272` — secondary prices, captions, footer small print.
- Danger red `#D90707` — form error text only.

Type system, measured from the theme settings:

- Headings: "Instrument Sans", sans-serif, weight 400, uppercase, letter-spacing 0.18em. The letterspacing is the identity; do not tighten it.
- Body and navigation: "Neue Montreal" with Arial and Helvetica fallbacks, weight 400, letter-spacing 0. If the named face is unavailable, a neutral grotesque fallback is acceptable, but keep sizes and spacing.
- Secondary labels and prices: "Roboto Mono", monospace, for price lists, badges, and small data labels.
- Base text sizes: extra-small 0.75rem, small 0.8125rem, base 0.875rem, large 1rem, extra-large 1.125rem. Body copy is small and dense by design.
- Section headings: Instrument Sans uppercase at clamp(1.75rem, 4vw, 3rem), letter-spacing 0.18em, centred for carousel sections, left-aligned for story and membership.
- Buttons: uppercase, letter-spacing 0.18em, border-radius 0, padding 0.875rem 1.75rem, black background with white text, or white background with black text on dark grounds. Square corners everywhere: button radius 0, input radius 0, card radius 0. The only rounded elements are the save-percentage pill at 999px radius and circular icon buttons.
- Layout: container gutter 1.25rem, section vertical spacing 2.5rem on mobile and 4rem at 1000px and above, section stack gap 2.25rem rising to 3rem. Product cards are square media over a centred info block.

## §2 Announcement bar, header, drawers

Announcement bar: black ground, white uppercase 11px text, letter-spacing 0.18em, a carousel with previous and next chevrons at the edges, autoplaying every four seconds, swipeable. Three fictional messages rotate: "Buy now, pay later", "Prepaid orders enjoy free shipping, terms apply", and "Easy exchange at our branches". Slide change is a 400ms headline swap as specified in section 8A.

Header: white ground, hairline bottom border, sticky, with a transform transition of 250ms ease-in-out for hide-on-scroll-down and show-on-scroll-up behaviour shared with the announcement bar. Left on desktop: primary navigation BEST SELLERS, MEN, WOMEN, KIDS, BRANDS, JUNIOR COURT, and SALE. MEN, WOMEN, and KIDS open mega-menus with three columns headed Footwear, Apparel, and Accessories; footwear lists All Footwear, Sneakers, Sports Shoes, Sandals and Slides; apparel lists All Apparel, T-Shirts and Polo Shirts, Pants, Shorts, Sweatshirts, Jerseys, Jackets, Track Tops, Tank Top, Suits, with the women's column swapping in Skirts and Dresses; accessories lists All Accessories, Caps, Socks, Bags, with Balls added for kids. BRANDS opens a list of the fictional labels Northcourt, Velocity Works, Courtline, Strideyard, Arena Club, Trailmark, Canvas Union, and Junior Court. Mega-menus are white, full width, with a hairline top border, and their links fade from black to muted grey over 200ms on hover. The SALE item is bold deep red `#CC1B1B` with a hand-drawn ellipse ring around it, inset -7px vertical and -12px horizontal, stroke width 2.2, whose stroke draws itself in a 1800ms spline loop; on hover the label turns bright red `#FF2E2E`.

Centre or left, depending on breakpoint: the wordmark SOLECIRCUIT in Instrument Sans uppercase, letter-spacing 0.18em, 20px, black; this is also the page H1 for accessibility, visually the logo. Right: icon buttons with aria labels "Open account page", "Open search", and "Open cart", the cart showing a count badge of 0. On mobile a burger button labelled "Open navigation menu" opens a left drawer listing Best sellers, Men, Women, Kids, Brands, Junior Court, and Sale as accordion rows with chevrons rotating over 200ms, plus a Login row at the foot. The cart button opens a right drawer titled Cart with the empty message "Your cart is empty" and the note "Free delivery for prepaid orders". Search opens a full-width panel with one input whose border darkens over 100ms ease-in-out on focus and a floating label that fades and rises over 200ms. All drawers close with a circular button whose icon animates on hover as in section 8A.

## §3 Hero slideshow and delivery marquee

Hero: a full-bleed slideshow on a black ground, aspect ratio roughly 21:9 on desktop and 4:5 on mobile, autoplaying every five seconds, swipeable, pausing on video slides and on hover or focus. Slides are generated campaign placeholders: a runner mid-stride against a black studio ground, a court shoe floating over a red backdrop, a family in matching tracksuits on a city court, each with a small uppercase eyebrow, a two-line Instrument Sans headline, and one square white button such as SHOP THE DROP or VIEW ALL. Slide media crossfades with opacity over 200ms ease-in-out, the incoming headline swaps with the 400ms treatment in section 8A, and a thin progress indicator under the active slide fills linearly across the five-second dwell. Previous and next circular buttons appear on hover on pointer-fine devices, fading and translating over 150ms ease-in-out.

Directly under the hero, a scrolling marquee band on white with a hairline top and bottom border repeats FREE DELIVERY FOR PREPAID ORDERS in 10px uppercase letterspaced text with a 35px gap between repeats, moving linearly and looping seamlessly; the recorded cycle for one full pass of the track is about 11117ms. The marquee pauses on hover and is static under reduced motion, showing the message once.

## §4 Sale rail and audience trio

Sale section: centred H2 SALE, then a horizontal product carousel of eight cards with previous and next buttons and a VIEW ALL link under the rail. Each card: square image placeholder, a red SALE badge at the top left, a save pill reading Save twenty-five percent and similar in words or numerals as a percentage only, a quick-add button labelled Choose options that slides up over the image bottom on hover, a centred product title in small text, and a price list in Roboto Mono with the sale price in black, the regular price struck through in muted grey, and the saving percentage in brackets. Eight fictional products with prices in words: Harbour City Sweatshirt, Iron Will Collection — one thousand four hundred nineteen credits, was one thousand eight hundred ninety-nine. Harbour City Pants, Elite Collection — one thousand six hundred forty-nine, was two thousand one hundred ninety-nine. Northcourt Squad Fleece Crew Sweatshirt — two thousand five hundred seventy-nine, was four thousand six hundred ninety-nine. Northcourt Squad Fleece Sweatpants — two thousand four hundred forty-nine, was four thousand eight hundred ninety-nine. Velocity Works Evostripe Pants — two thousand nine hundred sixty-nine, was five thousand three hundred ninety-nine. Courtline Heritage Classic Loose Track Top — three thousand eight hundred ninety-nine, was five thousand nine hundred ninety-nine. Courtline Heritage Loose Track Top — four thousand one hundred ninety-eight, was five thousand nine hundred ninety-nine. Northcourt Class Comfort Washed Crew — two thousand seven hundred forty-nine, was four thousand nine hundred ninety-nine. Savings run from twenty-five to fifty percent. Hovering a card swaps the primary image for the secondary angle with opacity over 100ms ease-in-out; the quick-add button fades and rises over 200ms ease-in-out.

Audience trio: heading WHO ARE YOU SHOPPING FOR, three tall image tiles labelled MEN, WOMEN, and KIDS, each with a Shop Men, Shop Women, or Shop Kids link under the label, images scaling very slightly on hover over 300ms, tiles stacking on mobile with the label overlaid at the bottom left.

## §5 Featured running rail, brand wall, sport grid

Campaign banner: a wide image placeholder of runners at dawn with the line RUN TOGETHER, RUN FOREVER in large Instrument Sans and the collection name VELOCITY ZERO as the H2 beneath it. A carousel of eight running shoes follows, each card as in section 4 but without sale badges, prices in words between eight thousand nine hundred ninety-nine and twelve thousand nine hundred ninety-nine credits: Velocity Zero Evo Runner for men, Velocity Zero Evo Runner for women in two colourways, Velocity Zero Evo Runner for kids in two sizes, Velocity Zero Street Runner, and Velocity Zero Pacer. A VIEW ALL link closes the section.

Brand wall: H2 SHOP BY BRAND, a grid of eight bordered tiles each carrying one fictional label name in Instrument Sans uppercase — Northcourt, Velocity Works, Courtline, Strideyard, Arena Club, Trailmark, Canvas Union, Junior Court — tiles inverting to black with white text on hover over 200ms.

Sport grid: heading SELECT YOUR SPORT, FIND YOUR GEAR, six image tiles labelled RUNNING, FOOTBALL, BASKETBALL, TRAINING, LIFESTYLE, and ACCESSORIES, each with a small Shop link, three columns on desktop, two on tablet, one wide column with horizontal snap scrolling on mobile.

## §6 New arrivals, best sellers, authenticity, story

New arrivals: eyebrow JUST LANDED, FRESH FROM THE BOX, H2 NEW ARRIVALS, eight cards in the same carousel pattern, mixing tracksuits, lace shoes, sets, and kids shoes, prices in words from three thousand four hundred ninety-nine to ten thousand four hundred ninety-nine credits, one card carrying a Save fifty percent pill and the rest plain, then a VIEW ALL link in uppercase. Best sellers: H2 BEST SELLERS, eight hoodie, sweatpants, and sneaker cards each with a Save twenty percent pill, prices in words from three thousand one hundred ninety-nine to four thousand two hundred thirty-nine credits, VIEW ALL link beneath. Card entrance in both rails uses the cascading fade in section 8A: each card fades in over 200ms ease-in-out with delays stepping from 400ms to about 790ms across the visible row.

Authenticity marquee: a black band repeating ONE HUNDRED PERCENT AUTHENTIC and FIND YOUR FIT alternately in white Instrument Sans, linear loop, pausing on hover. Story block: eyebrow OUR STORY, heading BORN IN THE CITY. BUILT FOR SNEAKERHEADS, and one paragraph in fictional terms: the store began with one mission, giving the local sneaker community access to fully authentic pairs with no fakes and no compromises, curated from city streets to the doorstep, a community rather than only a store. Beside the text, a generated still of a shop wall of boxed shoes and a caption naming a fictional court classic silhouette. Do not name a real city, country, or shoe model.

## §7 Voices, membership, footer

Customer voices: eyebrow WHAT SNEAKERHEADS SAY, H2 reading "Four point nine stars, loved by more than ten thousand customers", a testimonial carousel of four short fictional quotations with five-star rows, a first name and initial, and a fictional neighbourhood, for example a runner praising exact-as-described delivery and packaging. Slides swap with the testimonial treatment in section 8A, dots underneath labelled Go to item one through Go to item four, autoplay advancing slowly and pausing on interaction. Membership: eyebrow JOIN THE SOLECIRCUIT COLLECTIVE, H2 BECOME A MEMBER, one sentence promising early access to drops, exclusive deals, and sneaker culture content, an email field with floating label E-mail, and a black square button SIGN UP FOR FREE; submitting shows an inline welcome message and a fictional discount note written in words, never a code that looks real.

Footer on white with a hairline top border, four blocks: contact block with EMAIL and hello@solecircuit.example followed by the words for order help, CALL US with the fictional number +000 000 0000, and a TAX NUMBER line written as words and dashes without real digits; SHOP column with Men, Women, Kids, Sale; COMPANY column with About, FAQ, Contact Us; LEGAL column with Returns, Exchanges and Refunds, Shipping Policy, Terms and Conditions; SOCIAL column with Instagram, Facebook, TikTok as inert links whose icons fade over 200ms. Bottom row: copyright line with the current year and the fictional name, payment placeholder marks drawn as simple labelled rectangles, and a back-to-top control. Footer links use the underline sweep in section 8A.

## §8A Motion Table

Sources are labelled honestly. CDP rendered means the animation was recorded starting in a headless Chrome capture with media blocked and a long wait, scrolling the full page and hovering the first links and buttons; that capture recorded 191 animation events, all genuine interface motion: headline swaps, testimonial swaps, cascading product-card fades, slideshow and marquee cycles, and hover transitions. CSS-measured means read from the served stylesheet. JS-literal means read from the served script bundle or markup attributes. Rows marked untriggered were measured in code but did not start during the capture because they need a specific hover, click, or focus; build them exactly as specified.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Announcement rotation every four seconds | Announcement headline, transform and opacity | Outgoing rises and fades over 250ms, incoming settles over 400ms | 250ms out, 400ms in, autoplay attribute 4 | cubic-bezier(0.55, 0.055, 0.675, 0.19) out; cubic-bezier(0.215, 0.61, 0.355, 1) in | None | Theme carousel element with WAAPI; free alternative: interval timer with CSS transitions | Messages listed statically or swapped instantly on button press only | CDP rendered, 54 cycles recorded |
| 2 | Hero slideshow autoplay every five seconds | Slide media opacity; headline swap; progress fill | Crossfade; headline as row 1; progress width 0 to 100 percent | 200ms media, 400ms headline, 5000ms dwell with 1000ms linear progress segments | ease-in-out media; row 1 easings headline; linear progress | Pause on hover, focus, and video slides | Theme slideshow element; free alternative: scroll-snap with timers | No autoplay, manual controls only | CDP rendered and JS-literal autoplay attribute 5 |
| 3 | Continuous | Delivery marquee track transform | translateX 0 to translateX -50 percent, looped | About 11117ms per pass, infinite | linear | Pauses on hover | CSS keyframes or WAAPI; free alternative is the same | Static single message | CDP rendered |
| 4 | Section enters viewport | Product cards opacity and translateY | Opacity 0, translateY 12px to opacity 1, translateY 0 | 200ms each, delays 400ms then about 479ms, 551ms, 616ms, 674ms, 723ms, 763ms, 790ms across the row | ease-in-out | IntersectionObserver, once per rail | WAAPI animate calls; free alternative: CSS animation with inline delay | Cards visible immediately | CDP rendered, 32 card fades recorded |
| 5 | Hover on product card | Primary and secondary image opacity; quick-add button opacity and transform; quick-add icon transform | Images crossfade; button opacity 0 translateY 8px to opacity 1 translateY 0 | 100ms images, 200ms button and icon | ease-in-out | None, pointer-fine only | CSS transitions | Quick-add always visible under the card | CSS-measured, untriggered |
| 6 | Testimonial autoplay and dot click | Testimonial item transform and opacity; dot opacity | Outgoing and incoming swap with a slight scale settle; active dot full opacity | 400ms swap, 250ms dot opacity | cubic-bezier(0.55, 0.055, 0.675, 0.19) out; cubic-bezier(0.25, 0.46, 0.45, 0.94) in; ease dots | None | Theme carousel with WAAPI; free alternative: scroll-snap with dots | Manual only, no autoplay | CDP rendered, 14 swaps recorded |
| 7 | Scroll down and up | Announcement bar and header transform | translateY 0 to translateY -100 percent on scroll down, back on scroll up | 250ms | ease-in-out | Direction-aware sticky header | CSS transition with scroll listener | Header always visible | CSS-measured |
| 8 | Hover on primary buttons | Button background-size, background-position, color, border | Fill sweeps across, colour inverts at the midpoint | 450ms each | cubic-bezier(0.785, 0.135, 0.15, 0.86), background-position step-end | None | CSS transitions | Instant inversion | CSS-measured, untriggered |
| 9 | Hover on text links | Link underline background-size | Underline grows from 0 to 100 percent width | 300ms | ease-in-out | None | CSS transitions | Underline appears instantly | CSS-measured, untriggered |
| 10 | Hover on faded links | Link colour | Black to muted grey, or reverse in footer | 200ms | ease-in-out via colour transition | None | CSS transitions | Instant | CSS-measured |
| 11 | Continuous in header | SALE ring stroke-dashoffset | Dash offset 1 to 0, drawing the ellipse, looped | 1800ms, infinite | Spline with keySplines 0.4 0 0.2 1 | None | Inline SVG animate element; free alternative: CSS stroke-dashoffset keyframes | Ring drawn statically | CSS-measured |
| 12 | Hover on circular icon buttons | Icon transform | Icon slides inline or block direction and returns | 350ms, forwards | ease-in-out | None, pointer-fine only | CSS keyframes animateIconInline and animateIconBlock | Icon static | CSS-measured, untriggered |
| 13 | Carousel previous and next buttons appear | Button opacity, transform, visibility | Hidden offset to visible in place | 150ms each | ease-in-out | None | CSS transitions | Buttons always visible | CSS-measured, untriggered |
| 14 | Drawer, modal, popover open and close | Close button all properties; panel transform | Panel slides from edge, close button fades and rotates slightly | 200ms close button; panel 300ms | ease-in close button; ease panel | Body scroll locked while open | CSS transitions with dialog element; free alternative is the same | Panels appear instantly | CSS-measured, untriggered |
| 15 | Input focus | Input border-color; floating label opacity and transform; suffix opacity and visibility | Border darkens; label rises and shrinks | 100ms border, 200ms label and suffix | ease-in-out | None | CSS transitions | Instant | CSS-measured, untriggered |
| 16 | Accordion and select toggles | Chevron or select icon transform | Rotate 0 to 180 degrees | 200ms | ease | None | CSS transitions | Instant | CSS-measured, untriggered |
| 17 | Quantity and variant controls | Button icon opacity; variant options panel all properties; option row background-color | Icon fades; panel expands; row highlights | 200ms icon, 300ms panel linear, 300ms row | ease; linear panel | None | CSS transitions | Instant | CSS-measured, untriggered |
| 18 | Page transition between states | Fade container opacity | Opacity 1 to 0 and back | 250ms | ease | None | CSS transition on a changing class | Instant | CSS-measured, untriggered |
| 19 | Progress and loading bars | Progress bar pseudo-element transform | ScaleX 0 to 1 | 450ms | ease-in-out | None | CSS transitions | Bar jumps to final state | CSS-measured, untriggered |
| 20 | Tooltip hover | Tooltip opacity, visibility, scale | Hidden scaled 0.95 to visible scale 1 | 100ms each | ease-in-out | None | CSS transitions | Tooltip instant on focus | CSS-measured, untriggered |

General motion notes: the theme script also carries small WAAPI durations of 250ms and 300ms for drawer and carousel internals, consistent with the table; keep any new micro-interaction at 100ms, 150ms, 200ms, 250ms, 300ms, or 450ms with ease-in-out, reserving the two cubic-bezier curves in rows 1 and 6 for headline and testimonial swaps. Save-percentage pills are static; do not pulse them. The red SALE ring is the only looping decorative animation in the header.

## Responsive

Breakpoints measured in the stylesheet: 700px, 1000px, 1150px, and 1400px, with hover treatments gated behind pointer-fine media queries and several animations gated behind reduced-motion no-preference queries. Below 700px: the header shows burger, wordmark, search, and cart; the announcement bar keeps its chevrons; product rails show one and a half cards with snap scrolling; the audience trio stacks; the sport grid becomes a horizontal snap row; section spacing is 2.5rem. From 700px: rails show two and a half cards, the sport grid is two columns, footer blocks pair up. From 1000px: full desktop navigation with mega-menus, rails show four cards, section spacing rises to 4rem, the story block becomes two columns. From 1400px the container stops growing and gutters absorb the extra width. A 390px phone capture showed no horizontal overflow with scroll width equal to viewport width; match that, keep tap targets at least 44px, keep the cart count badge visible, and ensure quick-add is reachable by tap since hover does not exist on touch.

## What does not exist

No collection or product pages, no size selector beyond the Choose options shell, no working cart or checkout, no account or login flow, no search results, no wishlist, no store locator, no blog, no size guide, no order tracking, and no real brand pages behind the brand wall. Prices never resolve to a payable total. Do not invent a loyalty dashboard, a drop countdown with real dates, or a chat widget; membership is an email field and a thank-you message only.

## Build

Build as a single static page with semantic landmarks: announcement region, header with nav, main with one section per numbered part, footer. Vanilla HTML, CSS custom properties for the palette and spacing tokens, and one script file. Load Instrument Sans and Roboto Mono from a public font source; set the body stack to the named grotesque with Arial and Helvetica fallbacks. Carousels may use scroll-snap with previous and next buttons scrolling by one card width, plus interval autoplay for the announcement bar, hero, and testimonials matching the dwell times in section 8A; headline swaps use the Web Animations API with the exact easings in rows 1 and 6. Product-card entrance uses IntersectionObserver adding a class that runs the 200ms fade with per-card inline delays stepping from 400ms to about 790ms. The SALE ring is an inline SVG ellipse with a dash animation. Media are generated square placeholders, labelled in code comments, with primary and secondary angles per card. No framework, no build step, no external requests beyond fonts.

## Verify

Check the finished page against this list. Palette and square corners match section 1, headings are uppercase Instrument Sans at 0.18em letterspacing, and the only rounded elements are save pills and circular icon buttons. Announcement rotates every four seconds with the 250ms out and 400ms in easings; hero autoplays every five seconds and pauses on hover and focus. Delivery marquee loops linearly at about 11117ms per pass and pauses on hover. Product cards fade in over 200ms with delays from 400ms to about 790ms, image swap on hover takes 100ms, and quick-add rises over 200ms. SALE navigation is deep red with the 1800ms drawing ring and bright red hover. Buttons sweep over 450ms with cubic-bezier(0.785, 0.135, 0.15, 0.86). Testimonials swap over 400ms with the two specified easings and dots fade over 250ms. Every brand, product, person, and place is fictional, every price is written in words with no currency symbol or code, and the email appears only mid-sentence. At 390px there is no horizontal overflow and quick-add works by tap. With reduced motion, autoplay, marquees, the ring drawing, and card cascades are off and all content is visible. Keyboard use can reach navigation, mega-menus, carousels, drawers, and the signup form with visible focus throughout.
