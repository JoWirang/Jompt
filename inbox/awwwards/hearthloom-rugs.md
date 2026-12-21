---
title: Hearthloom
sourceUrl: https://www.rugvista.com/
siteType: Shopping & Retail
author: tole
tags: rugs, ecommerce, home, sale, catalogue
---

# Hearthloom

## Role

You are a front-end developer building the homepage of Hearthloom, a fictional online rug store, with a second catalogue view reached from a "Most loved" control and left again through the wordmark. The homepage is one long shopping page: two slim rotating message bars, a header with wordmark, search field, and icons, a horizontal category navigation, a full-width sale hero with a dark panel beside a large room scene, collection tiles, style panels, product rows, an image-and-text story block, room and size tile grids, a reasons row, a wide inspiration band, colour swatches, care guidance, customer favourites, a benefits strip, a newsletter block, and a large multi-column footer. The second view keeps the same header and footer and shows a heading, a product count, sort and filter controls, and a product grid. Every destination that was not verified is inert: category links, the hero button, search, header icons, tiles, swatches, and footer links lead nowhere. No real photography, logo, or icon font is loaded; every image area is a labelled placeholder of flat warm colour and simple shapes suggesting woven pile, fringes, and room geometry.

## Goal

The page should feel like a calm, practical home store running a confident seasonal sale: white ground, near-black text, warm beige and cream in the imagery, one dark charcoal panel carrying the hero offer, and a restrained sale red used only on prices and badges. Headings are large, bold, and plain-spoken; product information is small, tidy, and easy to scan, with a star row, a "From" price, and a crossed-out earlier price on every card. Motion is functional rather than decorative: the slim message bars cycle their lines vertically in an endless loop, buttons ease their colours quickly on hover, the sticky header settles its offset smoothly, images fade in as they arrive, and a side drawer slides in over a dimmed page on narrow screens. Sections below the hero are simply present when scrolled to, with no reveal choreography.

## Rules

- Use only the fictional brand, products, prices, counts, and copy in this prompt. Invent no further ranges, makers, reviews, delivery promises, or contact details.
- No measured hex values are available for this design, so use no hex values at all. Describe and implement every colour in words: white, near-black, dark charcoal, warm beige, cream, muted brown, pale grey, and sale red.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The rotating message bars really cycle: one bar holds two messages, the other three, each sliding vertically in a seamless endless loop at the recorded durations, pausing while hovered or focused.
- The "Most loved" control really switches to the catalogue view, and the wordmark really switches back. Nothing else navigates anywhere.
- No checkout, basket page, account area, search results, filter behaviour, sort behaviour, or newsletter submission is built, whatever the controls say. Sort, filters, search, icons, and the newsletter form are inert.
- Every image area is a labelled placeholder box. Load no real photograph, logo file, icon font, or media file.
- The only contact text is the footer's `.example` placeholder address.
- No cookie banner, consent prompt, delivery modal, pop-up, or overlay appears at any point, other than the narrow-screen navigation drawer described below.

# Replica Specification

## §1 Palette and type

No hex values were measured, so the palette is specified in words only and no hex may appear anywhere in the build, including shadows, gradients, borders, and placeholder fills. The page ground is white. Text is near-black. Buttons and the hero sale panel are dark charcoal, near enough to black to read as a solid block. Imagery placeholders use warm beige, cream, and muted brown, suggesting wool pile and timber floors. Section grounds alternate white with pale grey. Sale red appears only on reduced prices and small sale badges, never as a background wash. Star rows are a warm amber described in words. Borders and dividers are pale grey; shadows are black at low opacity.

Type has one character throughout: a clean, plain, neutral sans-serif. Headings use it large and bold with tight line-height. Body copy, navigation, tile labels, and footer links use it at a small regular weight. Prices use a medium weight, the reduced price in sale red and the earlier price crossed out in muted grey. The wordmark is the same sans-serif, bold, sentence case, letterspaced only slightly. Small uppercase labels may sit above a few headings, widely letterspaced. No proprietary font name is specified; choose a freely available face with that plain, friendly character. Buttons are sentence case and semibold, never uppercase.

## Message bars, header, and navigation

Two slim bars sit above everything else, each one line high, centred text, small type. The first bar cycles two messages vertically: "Free and fast delivery" and "Free returns on every order", with a third quiet line "Home delivery to your door" held in the same stack; the second bar cycles three messages: "Don't miss our Winter Hearth sale — up to 60% off", "Order early for the holidays", and "Extra savings on wool this week". Each stack slides upward in the endless vertical loop recorded in the motion table, dwelling on each line before moving to the next, and pauses while hovered or while it holds keyboard focus. Below the bars, the header: the wordmark "Hearthloom" bold on the left, a wide rounded search field in the centre with the placeholder "Search rugs, colours, sizes", and three plain icon buttons on the right for account, favourites, and basket, drawn as simple line shapes. The header is sticky; as the page scrolls it settles upward by the height of one message bar with the smooth offset transition in the motion table. Under the header, a horizontal navigation row: "Rugs", "Rooms", "Styles", "Materials", "Sizes", "Colours", "Makers", "Ideas", and "Sale", the last in sale red. A "Most loved" control sits at the right end of this row and is the one working switch to the catalogue view. Search, icons, and category links are inert. Hovering a navigation link or button eases its text, background, and border colours over the recorded quick transition; nothing lifts, scales, or underlines with animation.

## Hero

A full-width hero split in two: a dark charcoal sale panel on the left, a large room-scene placeholder on the right labelled "Placeholder: living room with a cream wool rug, sofa, and low table", drawn in warm beige, cream, and muted brown flat shapes. The panel carries, top to bottom, the heading "Winter Hearth Sale" in large bold white type, the line "Up to 60% off sitewide", the supporting sentence "Up to 60% off everything. Free delivery on all orders. No code needed." in pale grey-white, and a dark pill button with a pale border labelled "Shop now". The button is inert. The hero text is present in its final state on load with no entrance animation; the room placeholder fades in on arrival with the recorded opacity timing and then sits still. Hovering "Shop now" eases its colours with the same quick button transition as the navigation; it does not move.

## Explore our collections

A section on white with the heading "Explore our collections" and a four-column grid of tall collection tiles, each a labelled placeholder in a different warm tone with its label beneath in bold: "Wool rugs", "Handmade rugs", "Modern rugs", and "Classic rugs". Tiles are inert. Their placeholder images fade in with the recorded opacity timing when they first arrive; the tiles themselves do not rise, stagger, or zoom on hover, and no hover change was recorded for them.

## Discover your style

A section on pale grey with the heading "Discover your style" and two wide image panels side by side, labelled "Placeholder: calm Scandinavian-style room with a flatweave rug" and "Placeholder: richly patterned rug under a reading chair", each with a short bold caption beneath: "Calm and pared back" and "Pattern with warmth". The panels are inert and present in their final state; no scroll-reveal timing was recorded.

## Popular now

A section on white with the heading "Popular now" and a product row of five cards, each card holding a labelled rug placeholder, a star row of five amber stars, a product name in small semibold type, a "From" price in sale red, and a crossed-out earlier price in muted grey. The five fictional products are: "Alder Flatweave Rug" — From $129, was $219; "Marlow Wool Rug" — From $189, was $329; "Sable Border Rug" — From $149, was $259; "Fernwood Vintage Rug" — From $229, was $399; "Harbour Stripe Rug" — From $119, was $199. A small sale-red badge on each placeholder reads "-40%". Cards are inert; hovering a card produces no recorded lift or zoom, so keep it still apart from the cursor. Card images fade in with the recorded opacity timing on arrival.

## One of a kind

A two-column block on pale grey: a tall placeholder on one side labelled "Placeholder: single hand-knotted rug with an irregular border", and text on the other with the heading "One of a kind" and two short paragraphs: "Some pieces exist only once. When a hand-knotted rug is finished, its pattern, colours, and small irregularities belong to that piece alone." and "Browse the single pieces while they last — when one finds its home, there is no second exactly like it." A quiet inert text link beneath reads "See single pieces". The block is present in its final state with no recorded reveal.

## Shop by room and shop by size

Two tile-grid sections in sequence. "Shop by room" shows six tiles in a row of three over two, labelled "Living room", "Bedroom", "Dining room", "Hallway", "Nursery", and "Home office", each a small warm placeholder with the label beneath. "Shop by size" shows six tiles labelled "Small", "Medium", "Large", "Extra large", "Runners", and "Round", each placeholder suggesting its proportions with a simple rectangle or circle outline. All twelve tiles are inert, present in their final state, with no recorded hover or reveal motion.

## Discover more and why shop with us

A short section headed "Discover more" holding three wide editorial panels in a row, labelled "Placeholder: layering rugs in a bedroom", "Placeholder: choosing a rug for a dining table", and "Placeholder: caring for natural wool", captioned "Layering, made simple", "The dining-room fit guide", and "Wool care basics". Below it, a section headed "Why shop with us?" with three columns, each a small placeholder icon box, a bold title, and one sentence: "Made to be lived on" — "Natural fibres and dense pile, chosen for busy rooms and muddy paws."; "Honest, lasting prices" — "Clear reductions on the pieces we love, with no inflated mark-ups."; "Help from real people" — "Rug specialists on hand seven days a week, before and after you order." Panels and columns are inert and settled, with no recorded motion.

## Inspiration and shop by colour

A wide inspiration band: one full-width placeholder labelled "Placeholder: sunlit room, layered rugs, plants, and a reading corner" under the heading "Inspiration", with the caption "Rooms our customers have warmed up this winter" beneath. Below it, "Shop by colour": a row of eight colour swatch circles described in words — cream, beige, rust, sage, slate blue, charcoal, terracotta, and ivory — each with its colour name in small type beneath. Swatches are inert; selecting one filters nothing. Neither section has recorded reveal or hover motion.

## Rug care, customer favourites, and benefits

A section headed "Rug care & maintenance" with three short columns: "Vacuum gently" — "Use suction only, twice a week, and skip the beater bar on wool."; "Rotate each season" — "Turn your rug a half-circle twice a year so wear and light even out."; "Blot, don't rub" — "Lift spills quickly with a clean cloth and cool water." Then "Customer favourites": a four-column product row in the same card format as "Popular now", with the fictional products "Cinder Wool Rug" — From $169, was $289; "Poppy Medallion Rug" — From $249, was $429; "Dune Jute Rug" — From $99, was $169; "Elder Check Rug" — From $139, was $239, each with a star row and a "-40%" badge. Then a benefits strip of four items in a row, each with a small placeholder icon: "Free delivery", "Free returns", "30-day exchange", and "Natural wool". Cards and strip items are inert and settled; card images use the recorded opacity fade on arrival.

## Newsletter and footer

A newsletter block on pale grey with the heading "Warmth, in your inbox", one line "New pieces, care tips, and early sale access — once a fortnight, never more.", an email field with the placeholder "Your email address", and a dark pill button labelled "Sign me up". The form is inert: submitting it sends nothing and shows no confirmation. The footer is a large multi-column area on white with a hairline top border: the wordmark "Hearthloom" and the line "Rugs for rooms that get lived in." on the left, the placeholder contact address "hello@hearthloom.example" beneath, and four link columns to the right — "Shop" with "All rugs", "Wool rugs", "Runners", "Sale"; "Help" with "Delivery", "Returns", "Size guide", "Care guide"; "About" with "Our story", "Makers", "Sustainability", "Careers"; and "Legal" with "Privacy", "Terms", "Cookies". Every footer link is inert. A bottom row carries "© 2026 Hearthloom. All rights reserved." Nothing in the footer animates.

## Most loved view

The second view keeps the message bars, header, navigation, and footer exactly as above. Its body opens with the heading "Most loved", the subtext "Shop our most loved rugs", and the count "412 products". Beneath, a controls row: a sort control labelled "Sort by: Most popular", a "Filters" button, and two toggle chips labelled "In stock" and "Free delivery". All controls are inert; toggling a chip changes nothing and no filtering or sorting occurs. Below, a product grid of twelve cards in four columns, in the same card format, using fictional products: "Alder Flatweave Rug" — From $129, was $219; "Marlow Wool Rug" — From $189, was $329; "Sable Border Rug" — From $149, was $259; "Fernwood Vintage Rug" — From $229, was $399; "Harbour Stripe Rug" — From $119, was $199; "Cinder Wool Rug" — From $169, was $289; "Poppy Medallion Rug" — From $249, was $429; "Dune Jute Rug" — From $99, was $169; "Elder Check Rug" — From $139, was $239; "Bramble Kilim Rug" — From $159, was $269; "Sorrel Wool Rug" — From $179, was $309; "Tern Stripe Rug" — From $109, was $189. Each card has a star row and a "-40%" badge. The grid renders its products directly, with no skeleton placeholder phase. Clicking the wordmark returns to the homepage view; the "Most loved" control remains available in both views.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Message bar cycle, two messages | Continuous | First slim message bar | Stack of two lines slides vertically, dwelling on each, seamless endless loop, pauses on hover or focus | 10,000 ms | 0 ms | ease per keyframe | Holds to 46%, moves by 50%, holds to 96%, returns by 100% |
| Message bar cycle, three messages | Continuous | Second slim message bar | Stack of three lines slides vertically, dwelling on each, seamless endless loop, pauses on hover or focus | 15,000 ms | 0 ms | ease per keyframe | Holds to 29%, moves by 33%, holds to 62%, moves by 66%, holds to 95%, returns by 100% |
| Button and link colour change | Hover | Navigation links, pill buttons, bordered buttons | Text, background, and border colours ease to their hover values; no movement | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour properties only |
| Sticky header settle | Scroll | Sticky header | Header offset eases upward by one message-bar height as scrolling begins | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Top offset only |
| Image arrival fade | Load or scroll into view | Hero and card placeholder images | Opacity fades from transparent to fully visible once, then still | 750 ms, some panels 1,000 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Opacity only |
| Navigation drawer | Tap on narrow screens | Drawer panel and dimmed backdrop | Backdrop fades in while the panel slides in from the top or side edge | 500 ms | 0 ms | cubic-bezier(0.32, 0.72, 0, 1) | Opacity and transform |
| Section scroll reveal | Scroll into view | Sections below the hero | No rendered reveal was recorded; sections are built in their final visible state | not recorded | not recorded | not recorded | not recorded |
| Product card hover | Hover | Product cards and tiles | No lift, zoom, or colour change was recorded; cards stay still | not recorded | not recorded | not recorded | not recorded |
| View switch | Tap or click | "Most loved" control and wordmark | Homepage and catalogue views swap; no transition timing was recorded | not recorded | not recorded | not recorded | not recorded |

Notes: the message-bar loops, button colour transitions, sticky-header settle, image fades, and drawer motion were recorded as rendered animation at phone width; desktop-width motion was not recorded, so the same timings are applied at every width and no desktop-only behaviour is claimed. The two message bars keep cycling under reduced-motion preferences only if the reader has not asked for stillness; otherwise they hold their first line.

## Responsive

Two widths inform this design: a desktop width of 1,440 by 900 and a phone width of 390 by 844, with rendered motion recorded at the phone width and desktop motion not recorded. On the phone, the message bars stay one line high with smaller type, the header keeps the wordmark and icons while the search field drops to its own full-width row, and the category navigation collapses behind a menu button that opens the sliding drawer described in the motion table, listing the same nine categories plus "Most loved", all inert except the view switch. The hero stacks with the dark panel above the room placeholder. Collection tiles go two to a row, style panels and editorial panels stack, product rows become a horizontally scrolling strip or a two-column grid, the story block stacks text under image, room and size tiles go two to a row, the reasons and care columns stack, swatches wrap to two rows, favourites go two to a row, the benefits strip becomes two by two, the newsletter field and button stack full-width, and footer columns stack. In the catalogue view the controls row wraps and the grid goes two columns. Timings from the motion table hold at both widths; nothing gains or loses an animation on a narrow screen, and no hover-only behaviour is needed to reach any content on touch. Exact intermediate breakpoints were not recorded, so choose sensible ones where each grid stops fitting.

## What does not exist

- No cookie or consent banner, delivery modal, age gate, privacy prompt, pop-up, or marketing overlay of any kind.
- No working checkout, basket, account area, search, filtering, sorting, or newsletter submission; every such control is inert.
- No navigation destinations beyond the "Most loved" view switch and the wordmark's return; category, tile, swatch, editorial, and footer links lead nowhere.
- No skeleton placeholder phase in the catalogue grid; products render directly.
- No loading spinner, progress bar, or page-transition effect.
- No scroll-reveal choreography, parallax, floating decoration, or looping motion beyond the two message-bar cycles.
- No product-card lift, zoom, or image swap on hover.
- No real photograph, logo file, icon font, review text, customer photograph, or media file; every image area is a labelled placeholder.
- No video, audio, sound toggle, or autoplay media.
- No footer social icons, street address, phone number, or contact details beyond the `.example` placeholder address.
- No hex colour values anywhere; every colour is one of the words named in §1, with black at partial opacity for shadows.

## Build

Build one self-contained page holding both views, the catalogue view hidden until the "Most loved" control is used and the wordmark returning to the homepage, with no routing and no page reload. Implement the two message bars as vertical stacks cycling at the recorded durations and keyframe holds, pausing on hover and focus, and holding still under reduced-motion preferences. Buttons and links ease only their colours over 200 ms; the sticky header eases only its offset over 200 ms; placeholder images fade in once over 750 ms, or 1,000 ms for the largest panels; the narrow-screen drawer fades its backdrop and slides its panel over 500 ms. Every other element is present in its final state, and with scripting disabled the homepage is fully visible with the first message of each bar showing. Placeholder panels are flat warm fills with simple shapes and a visible label; load no external media. Inert controls remain real, focusable elements with visible focus states. Use semantic landmarks, one top-level heading per view, and keep every colour a word-named value with no hex in the stylesheet.

## Verify

- Both message bars cycle vertically and endlessly, the two-message bar in 10,000 ms and the three-message bar in 15,000 ms, pausing on hover and focus.
- The header shows the wordmark, search field, and three icons, sticks while scrolling with the smooth offset settle, and the navigation row shows the nine categories with "Sale" in sale red and a working "Most loved" switch.
- The hero shows the dark panel with "Winter Hearth Sale", "Up to 60% off sitewide", the supporting sentence, and the inert "Shop now" pill beside the labelled room placeholder.
- "Explore our collections" shows its four tiles; "Discover your style" its two captioned panels; "Popular now" its five named products with star rows, "From" prices, crossed-out earlier prices, and "-40%" badges.
- "One of a kind", "Shop by room", "Shop by size", "Discover more", "Why shop with us?", "Inspiration", "Shop by colour" with eight named swatches, "Rug care & maintenance", "Customer favourites" with four products, and the four-item benefits strip all appear in order.
- The newsletter block is inert, and the footer shows the wordmark, `.example` address, four link columns, and the copyright line.
- The "Most loved" view shows its heading, "Shop our most loved rugs", "412 products", the inert sort, filter, and chip controls, and twelve product cards rendered directly; the wordmark returns home.
- Hovering links and buttons changes only colours over 200 ms; cards and tiles do not move; images fade in once; sections below the hero never reveal-animate.
- At 390 by 844 the drawer opens with the 500 ms fade-and-slide, grids stack or wrap as described, and all timings match the motion table.
- No banner, modal, spinner, skeleton phase, checkout, real media, hex value, or extra looping motion appears anywhere.
