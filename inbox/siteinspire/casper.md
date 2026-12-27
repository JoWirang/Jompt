---
title: Lullmere Sleep Co.
sourceUrl: https://casper.com
siteType: E-commerce
author: tole
tags: mattress-store, sleep-commerce, mega-menu, product-carousel, reviews
---

# Lullmere Sleep Co.

## Role

You are a front-end developer building the homepage of Lullmere Sleep Co., a fictional direct-to-consumer sleep store selling mattresses, pillows, bed frames, bedding and small sleep accessories. This is a long, bright, commerce-first page: a thin promotional announcement bar, a sticky header with a full-width mega menu, a split promotional hero, a four-point reassurance strip, a brand-promise band, shop-by-category tiles, a large review section, three mattress-family cards with prices, a gift carousel, a sale band, expertise statistics, a financing band, a shop-the-room carousel, press quotes, a store-and-specialist section, an FAQ accordion, and a dense multi-column footer with an email signup. Everything is calm, navy-on-white, generously spaced, and built to move a visitor from a sale headline to a mattress family in a few scrolls.

Add nothing beyond this specification: no account dashboard, no checkout flow, no product-detail page, no blog index, no chat widget, no award badges and no second page. Links are inert placeholders pointing at in-page anchors or .example addresses. The cart drawer exists only as an empty-state panel described below; there is no working basket, no prices are calculated, and no form submits anywhere.



## Goal

One self-contained page that feels like a well-lit bedding showroom translated to the web: white ground, deep navy ink, soft pale-blue panels, rounded cards and pill buttons, friendly humanist sans for interface text and a warm editorial serif for display headlines. Photography is represented by labelled placeholder panels, never by embedded media. Motion is quiet and functional — a measured 400 ms announcement-message cross-fade, 300 ms ease-in-out carousel movement and 200 ms media fades, detailed in §8A; anything else is not recorded. Where a duration is not recorded, do not invent one. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, people and copy written in this prompt. Do not substitute real brands, real retailers, real publications or real contact details anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; derive tints only by layering those colours at reduced opacity.
- Type is described by character only. Do not name or load any proprietary font; use a generic humanist sans stack for interface and body text and a generic soft editorial serif stack for display headlines.
- Motion must follow §8A. Anything not listed there is not recorded and must rest settled — no invented parallax, scroll reveals, counters or auto-playing carousels.
- Respect reduced-motion preferences: when reduced motion is requested, menus, drawers and carousels change state instantly and nothing loops.
- All links point to in-page anchors or to addresses ending in .example, for example https://lullmere.example/mattresses and hello@lullmere.example. Never use any other domain.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: made bed with white pillows and a folded throw in a bright bedroom".
- No banner, popup, newsletter prompt or chat widget floats over the page. In particular, build no consent or cookie banner of any kind.
- Prices, savings claims and review counts are static fictional copy exactly as written here; do not wire them to any data source.
- With scripting disabled, every section, price and FAQ answer must still be readable in document order; menus may rest closed but their links must remain reachable in the footer.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep navy #1e306e: primary ink — headlines, body text, header, buttons, footer ground accents and placeholder labels.
- White #fff: page ground, card grounds, button text on navy, and text on navy panels.
- Muted slate blue #526699: secondary text, captions, prices' comparison values, hairline dividers at reduced opacity.
- Pale ice #f5f7fd: alternating section panels, category tile grounds, mega-menu ground tint and placeholder panel fills.
- Near-black #151515: small print, disclaimer text and the darkest footer text where navy would be too soft.
- Sale red #cb372a: sale badges, savings figures and the announcement-bar emphasis only. Never body text.
- Deep teal #00706e: small positive badges such as "cooling" or "best seller" pills, used sparingly.

No other colours appear. Star ratings are drawn in navy outline with navy fill rather than gold, so the palette stays closed. Placeholder panels are pale ice with a navy hairline outline and a small navy label.

Typography by character: interface and body text use a friendly humanist sans with open apertures, even stroke and slightly rounded terminals — the voice of a helpful shop assistant. Display headlines use a warm, soft editorial serif at medium weight with gentle bracketed serifs and relaxed letterfit, giving the sale copy a calm, bedtime-story register. Eyebrow labels are the sans in small uppercase with wide letter-spacing. Buttons are the sans at semibold weight, sentence case. Prices are the sans at semibold, larger than surrounding copy, with the comparison value struck through in muted slate blue. Body copy sits around 1rem with 1.5 line height; section headlines step from about 2.5rem on desktop down to about 1.75rem on mobile; the hero headline is the largest type on the page at roughly 3.5rem desktop.

Layout character: a centred content column with wide side margins on desktop, full-bleed pale or navy bands for alternating sections, cards with about 12 px corner radius, pill buttons fully rounded, and 8 px radius on small tiles and inputs. Sections breathe: large vertical padding, one idea per band, centred headlines with a short supporting line and a single pill call to action.

## Announcement bar and header

At the very top, a thin full-width bar in deep navy with white centred text rotates three short messages: "Winter Sale: save up to 25% sitewide.", "Give 30% off, get 30% off when you refer a friend" and "Connect with a Sleep Specialist". Small utility links sit at the bar's right on desktop: "Find a store", "Refer a friend" and "Connect with a Sleep Specialist". The messages rotate with a 400 ms cross-fade between the outgoing and incoming message while the bar ground cross-fades over 300 ms, as recorded in §8A.

Below it, a sticky white header: the wordmark "Lullmere" in navy serif at the left, a centred primary navigation — Mattresses, Bundles, Pillows, Furniture, Bedding, Gifts, Explore, Sale (Sale in sale red) — and at the right a search icon button, an account icon button and a cart icon button with a small count badge resting at 0. Hovering or focusing a navigation item opens a full-width mega menu on a pale ice ground: three to four columns of grouped links with small uppercase group headings, plus a featured card at the right with a placeholder image, a product name and a one-line description. For Mattresses the groups are "Uncover Your Best Mattress" (Shop all mattresses, Take the quiz, Compare mattresses), a product list (Nest, made for kids — "Big comfort for little sleepers."; Drift, hybrid — "Hybrid support and a responsive feel."; Frost, memory foam — "Cooling and conforming hybrid feel."), and the featured card. Bundles groups Mattress Bundles, Adjustable Bundles and Bedding Bundles; Pillows groups Classic, Cooling and Specialty; Furniture groups Adjustable Bed Frames, Bed Frames and Headboards; Bedding groups Sheets, Mattress Protectors and Duvets; Gifts lists toppers, a dawn lamp, a dog bed, a weighted blanket and a digital gift card with the note "No wrapping required."; Explore lists About Us, Why Lullmere, Reviews, Comparisons and Journal. The cart button opens a right-hand drawer whose entire content is the heading "Your cart is empty", a "Continue shopping" pill button and a close control. Menu and drawer motion follows §8A.

## Promotional hero

The hero is a two-panel promotional split. The left, larger panel carries a placeholder photograph of a made bed in a bright bedroom, a small sale-red eyebrow, the serif headline "Save up to 20% on mattresses.*" with the supporting line "Give the gift of a better you." and two pill buttons: "Shop mattresses" in navy and "Shop sale" outlined. The right panel is a pale ice card with a placeholder of stacked pillows and folded bedding, the headline "Save up to 25% on sleep essentials.", the line "Gifts for people who sleep." and a single "Shop sale" pill. Beneath the split, one line of small print in muted slate blue: "*Savings based on comparison value." No carousel, no video, no countdown timer.

## Reassurance strip and brand promise

Directly under the hero, a four-column strip, each column a small navy line icon above a bold short claim and one supporting line: "Send it back for free. — 100-night, risk-free trial*", "Buy now, pay over time. — Quick, simple financing options", "We'll replace it with a new one. — 10-year limited warranty*" and "The shipping is on us. — Free, no-contact delivery*". Columns are separated by hairline dividers on desktop and stack two-by-two, then one-by-one, on narrow screens.

Next, a centred brand-promise band on white: the serif headline "Discover the Lullmere difference.", the paragraph "We make sleep easy. Every mattress is designed, engineered and tested to solve real sleep needs. Take our 2-minute quiz and change your sleep for good." and a navy pill "Take the quiz". Below, four promise cards in a row — "100-Night Risk-Free Trial* / Love your sleep guarantee.", "10-Year Limited Warranty* / Sleep easy, rest assured.", "Free Mattress Delivery / White-glove delivery available." and "110,000+ 5 Star Reviews* / Real sleepers just like you." — followed by a long-form two-column explainer headed "The Lullmere Promise" covering the trial, the warranty, financing and free delivery in short headed paragraphs with inline .example links. This explainer is plain text; no accordions here.

## Shop by category

A pale ice band headed "Shop by Category" with four large tiles in a row: Mattresses, Bundle & Save, Pillows and Furniture. Each tile is a rounded placeholder panel with a small star motif, the category name in serif at the lower left and the whole tile acting as one link. A fifth, wider tile beneath promotes the digital gift card: "Last-minute gift. Thoughtfully chosen. Give them the gift of a good night's rest with a digital gift card, delivered straight to their inbox." with a "Send a Gift Card" pill.

## Reviews

A white band headed "Over 110,000+ 5-star reviews" with a "See all reviews" link. The lead review is set large: five navy stars, the headline "Wish I bought it sooner", the quote "As a night-shift nurse I really struggle to sleep well. This mattress saved me. Worth every penny — the perfect mix of soft and firm, so I don't sink in but still feel supported." and the attribution "Danielle R. — Rochester, NY". Beside or beneath it, three shorter review cards with stars, a one-line quote and a first name only: "These sheets are amazing, so soft and comfortable. It's like sleeping in a hug." — Theresa; "I love the luxurious hotel-quality percale sheets. They wash very well and look timeless." — Michelle; "They feel amazing and keep me cool all night." — Alan. No review form, no rating widget, no pagination.

## Mattress families

A band headed "What's keeping you up at night?" with the line "There's a Lullmere for everyone." and a "Shop all mattresses" link. Three large family cards sit in a row, each with a placeholder bedroom photograph, a family name in serif, a two-line description, an "Available as" line naming two models, and a price block "From: $699" beside a struck-through "Comparison value: $874":

- The Foams — "Layers of responsive, supportive and breathable foam designed to relieve the day's pressure." Available as The Ember or Cloud Ember. From $699, comparison value $874.
- The Hybrids — "A best-of-both-worlds combination of foam and springs with targeted support for your entire back." Available as Drift or Frost. From $1,295, comparison value $1,620.
- The Maxes — "Ergonomically engineered for maximum support to help ease aches and pains so you wake up refreshed." Available as Drift Max or Frost Max. From $2,175, comparison value $2,720.

A footnote line under the cards reads "Financing options as low as 0% APR on mattresses* — see if you qualify." Cards lift only by their hover transition in §8A; there is no quick-buy, no size selector and no add-to-cart button on this page.

## Gift carousel and sale band

A section headed "Perfect Presents" with the line "For everyone on your list." and a "Shop Gift Guide" link holds a horizontal carousel of product cards — Nap Pillow, Silent Night Bundle, The Dog Bed, Weighted Blanket, Dawn Lamp and Digital Gift Card — each a placeholder image, a name and a price. Previous and Next round buttons sit at the section's right; the carousel scrolls by one card group per press with the transition in §8A and does not auto-advance.

Below it, a full-bleed navy sale band: the serif headline "Save up to 25% sitewide." in white, the line "Give the gift of better sleep and save up to 20% on mattresses, 25% on bundles, and more.", a white pill "Shop all", and a row of six savings chips: "Save 20% on 2+ pillows", "Save on gifts & accessories", "Save 10% on bedding", "Save 10% on furniture", "Save 20% on mattresses" and "Save 25% on bundles", the percentages in sale red on white chips.

## Expertise, statistics and financing

Three editorial columns with small placeholder images: "Designed & Assembled at Home. Every foam layer is poured with precision in our own facilities." with a "Learn more" link; "12 Years of Sleep Expertise. Our team obsesses over every detail, ensuring you have the best quality sleep possible." with a "Why Lullmere" link; and "Highly ranked by independent testers.* Read the reports and see how we stack up." with a "Read the reports" link and the small print "*Independent testers do not endorse products or services."

Then a statistics band headed "We make sleep easy." with three large serif figures: "4 out of 5 customers would recommend Lullmere to friends and family.‡", "5 highly rated mattresses, including two top-rated models.*" and "9 out of 10 customers report improved sleep quality.†", each with a one-line playful sub-caption. A four-item reassurance row repeats the warranty, financing, trial and delivery promises in compact form, and a financing band headed "Sleep now, pay over time." explains two fictional options side by side: "Flexible payments — Monthly options with rates as low as 0% APR, subject to eligibility." and "Zero credit required — Lease to own. Pay over time on your own schedule.", with an "Explore financing options" link. No lender names, no eligibility checker, no calculator.

## Shop the room, press, store and FAQ

A carousel headed "Your story is our story." shows room scenes: each slide is a large placeholder photograph of a styled bedroom beside a list of the products in the room with one-line descriptions — for example Cloud Ember ("Our most popular mattress just got an upgrade."), Original Pillow Double Pack ("Supports your head and neck without flattening.") and a sheet set with a short customer quote — and a "Shop the room" pill. Previous and Next buttons move between at least four rooms; dot indicators show position. The carousel never auto-advances.

A press band shows three short pull-quotes from fictional publications with Previous/Next controls and "Go to item number" dot buttons. Then a two-column section: "Find a Lullmere store near you — Feel the difference in person. Try products for yourself and chat with a Sleep Specialist at a store near you." with a "Find a store" pill, and "Connect with a Sleep Specialist — Our specialists are dedicated to helping you find the mattress of your dreams. Give us a call or chat with us now." with "Email us" (hello@lullmere.example) and a fictional phone number +1-555-010-2030.

The FAQ section, headed "Frequently Asked Questions", is an accordion of four questions — what makes these mattresses different, what a mattress in a box is and how long expansion takes, how long a mattress lasts, and how comparison-value pricing is set — each expanding to two or three short paragraphs. Only one answer rests open at a time; the expand motion follows §8A. A disclaimers block in small print closes the main content, explaining the trial, warranty, review-count and survey footnotes marked with asterisks, daggers and double daggers above.

## Footer

The footer is a navy band with white text. Top row: the wordmark and a signup block headed "Unlock Exclusive Offers & Product Info" with an email input labelled "Enter your email address" and a "Subscribe" pill; the form is inert. Below, five link columns — Products (Mattresses, Pillows, Bed Frames, Adjustable Bed Frames, Sheets, Duvets, Cooling Collection, Clearance, Gift Card, The Dog Bed), Shop by Size (Twin, Twin XL, Full, Queen, King, Cal King, Size Guide), Support (Contact Us, FAQ, Delivery, Returns, Trial, Warranty, Financing, Protection Plan, Replacement Parts, Order History, Promotional Details), About (Why Lullmere, Stores, Register My Product, Trade & Commercial, Jobs, Sitemap) and Resources (Mattress Quiz, Mattress Buying Guide, Reviews, Upgrade Program, Military Discount, Education Discount, Healthcare Discount, Journal, Comparisons). The bottom row carries "© 2026 Lullmere Sleep Co. All Rights Reserved." and the links Privacy, Terms, Trademarks, Accessibility and Your Privacy Choices, all pointing at .example addresses.

## §8A Motion Table

Evidence priority: rendered capture first. This table rests on a rendered capture at desktop (1440x900) and mobile (390x844) sizes. Only the rows with a duration below were actually observed in that capture; every other interaction is not recorded and must rest settled — do not invent a duration for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Announcement rotation | Announcement message | Outgoing and incoming messages cross-fade | 400 ms | ease (per-keyframe) |
| Announcement rotation | Announcement bar ground | Background colour cross-fade | 300 ms | ease |
| Click Previous / Next or move a carousel | Carousel track | Track translates by transform | 300 ms | ease-in-out |
| Move a carousel | Carousel progress / scrollbar thumb | Thumb shifts by left position | 300 ms | ease-in-out |
| Carousel state change | Previous / Next arrow | Opacity fade | 200 ms | ease |
| Media load or state change | Image / video area | Opacity and visibility fade | 200 ms | ease-in-out |
| Hover / focus on nav item | Mega menu panel | not recorded — opens and closes settled | not recorded | not recorded |
| Click cart button / close | Cart drawer and backdrop | not recorded — opens and closes settled | not recorded | not recorded |
| Hover on pill button, card or text link | Button, card image, underline | not recorded — rests settled | not recorded | not recorded |
| Click FAQ question | Answer panel | not recorded — expands and collapses settled | not recorded | not recorded |
| Page load | Hero panels | not recorded — rests settled | not recorded | not recorded |
| Idle, continuous | Any element | No looping or pulsing animation recorded | not recorded | not recorded |
| Scroll | Any section | No scroll-triggered reveal recorded — sections rest settled | not recorded | not recorded |

No parallax, no marquee of logos, no counting numbers and no auto-playing carousel are recorded. The announcement rotation above is the only timed cycle observed.

## Responsive

Breakpoints cluster around 700 px, 768 px, 1000–1024 px and 1400 px. Above about 1024 px the header shows the centred navigation and mega menus open on hover. At and below about 1024 px the navigation collapses behind a menu button opening a full-height drawer with accordion groups mirroring the mega-menu structure; the announcement utility links hide. The hero split stacks with the mattress panel first; family cards go three-across to one-across below about 768 px; category tiles go four-across to two-across; the reassurance strip goes four to two to one; footer columns wrap to two, then one, with the signup block first. Carousels keep Previous/Next buttons and show one card (gift) or one room at a time on mobile, with touch swipe allowed but no auto-advance. Type steps down as described in §1; tap targets stay at least 44 px. At 390 px wide nothing scrolls horizontally and no headline overflows its panel.

## What does not exist

No consent or cookie banner, no popup, no exit-intent modal, no chat widget, no working cart or checkout, no account pages, no search results page (the search button is inert in this build), no product-detail pages, no size or firmness selectors, no quick-buy, no wishlist, no countdown timer, no stock counters, no live chat, no video, no audio, no auto-playing carousel, no parallax, no scroll-triggered reveals, no lender names or eligibility tools, no real reviews or real publication names, and no external fonts, images or scripts.

## Build

Build one self-contained page with semantic landmarks: header, nav, main with one section per band above in the stated order, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; no other hex values may appear. Implement the mega menu, cart drawer, two carousels and FAQ accordion with small vanilla scripts that only toggle state classes; all animation lives in CSS transitions matching §8A. Placeholder panels are divs with the pale ice ground, navy hairline outline, centred navy label and the aspect ratios implied by their section (wide for hero and room scenes, squarish for category tiles and product cards). Keep every link an anchor or .example address, keep the email form inert with no submission, and make menus, drawers, carousels and the accordion fully keyboard operable with visible focus rings in navy. Honour reduced-motion by disabling transitions and resting the announcement bar on its first message.

## Verify

Check that: the page reads top to bottom in the specified section order at 1440 px and 390 px with no horizontal scroll; only the seven §1 hex values appear anywhere in the code; no proprietary font is named or loaded; every link is an anchor or ends in .example; the mega menu, cart drawer, both carousels and the FAQ open, close and move with the §8A timings and rest settled otherwise; the announcement messages rotate with the §8A 400 ms cross-fade; no banner, popup or chat widget appears; placeholder labels describe their intended imagery; prices and savings copy match this specification exactly; with scripting disabled all copy, prices and FAQ answers remain readable; and with reduced motion requested nothing animates or loops.
