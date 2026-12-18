# Linden Kitchen West — Bakery Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds warm, editorial bakery sites exactly as observed, including their loading defects, without redesigning anything.

## Goal
Build a 1:1 replica of Linden Kitchen West (lindenkitchenwest.example), a fictional bakery with locations in the Bay Area, Los Angeles and Korea plus national shipping. One `index.html` with two views: the home page and "About Us" (hash route `#/about`). English copy verbatim, including typos.

## Rules
- Copy text verbatim, typos included ("What made us we make everyday").
- The hero background photo never rendered during observation: build the hero as a grey gradient with white text, not a photo.
- The wheat-field video was not played: show the video section as a static frame with a play button. No `<video>` element.
- The three footer emails rendered literally as "[email protected]"; build them exactly like that, do not decode them.
- No content animation was verified. Do not use theme/library durations (hamburger, dropdown, slider dots) as content motion.
- Do not build the cookie banner or the small cookie-settings button; their text is recorded only in "What Does Not Exist".
- Colours: cream/off-white background, near-black text, white hero text with a soft shadow, mustard/gold "ORDER" button, a brick-red secondary tone. Headings read as a large serif; labels and navigation are small spaced capitals in a sans. Use generic font stacks only.
- Only one desktop size was observed.

---

# Replica Specification

## §1 Identity
Name "Linden Kitchen West"; site type: bakery (Bay Area, Los Angeles, Korea; national shipping). No login.

## §2 Pre-order banner and header
- Top banner: "Click here to pre-order your holiday pastry and pies" ("Click here" underlined).
- Sticky header navigation: "LOCATIONS", "ABOUT US", "NATIONAL SHIPPING", "ORDER" (gold button). The logo image was pending on first load and appears as the text "Linden Kitchen West" in the sticky header after scrolling.
- Hovering "LOCATIONS" and "ORDER" opened nothing and showed no visible change.

## §3 Hero
- Screen-tall (about 90vh) grey gradient area darkening toward the bottom.
- Large white heading "Welcome to Linden Kitchen West" (about 40px, medium weight, slight dark text shadow), then "a thoughtful expression of modern craft through good food and warm experiences."
- Location strip below: "Bay Area 4 locations →", "Los Angeles 7 locations →", "Korea 8 locations →".

## §4 Happenings
- "Linden Kitchen West HAPPENINGS" / "The latest from our bakery, hand-picked for you." with a row of cards (individual card text was not readable; use neutral image placeholders only).

## §5 Join / Order / Gift Cards row
- "Join Linden Kitchen West" — "Join the team behind the bread".
- "Order Nationwide" — "Our freshest baked goods shipped right to your door."
- (large empty cream gap) "Linden Kitchen West's Gift Cards" — "No fees, no expiration, and redeemable at our bakery locations. Purchase now!"

## §6 Video section
- Wide wheat-field frame with a round play button; caption "Linden Kitchen West Stewardship" / "Stewardship Chapter 3". Static.

## §7 Who We Are
- Left half empty (image area did not load); right column: "WHO WE ARE" / "A thoughtful expression of modern craft." / "Linden Kitchen West began with a mission: bring bread with an old-soul into the lives of our friends and family in California." / "LEARN ABOUT US →".

## §8 Book carousel
- "Linden Kitchen West Bread" / "BREAD BOOK Available for Pre-order" / "Linden Kitchen West: A Classic Revisited on Shelfline" / "Linden Kitchen West at home".
- "In 2010 we published Linden Kitchen West BREAD. The baking community was in shock that we would share our secret to the iconic Linden Kitchen West Country Loaf. For us, the magic is in the endless thought and experimentation that goes into making each loaf; learning to push the boundaries of what we do, so more people can enjoy it."

## §9 Photo gallery
- Three photos in a row: salmon toast, breads, a tart (gradient placeholders).
- Caption: "Linden Kitchen West Bakery — Our story begins in the Bay Area and our story continues…".

## §10 Footer
- Link columns: "Locations", "National Shipping", "About Us", "Join Linden Kitchen West", "Press".
- Three emails shown literally as "[email protected]".
- "Facebook / Instagram", "Rise each day.", "Warm every table.", "2025 Linden Kitchen West", "All rights reserved", "Privacy Policy", "Do Not Sell or Share My Personal Information", "Site Map", "Terms of Service".

## §11 About Us view
- "RISE EACH DAY"
- "OUR STORY" — "In 2002, Elena Marsh and Colin Reyburn came into San Francisco for dinner from their home and small bakery up the coast. On the corner of Fifth and Linden they spotted a baker sitting outside. He was ready to retire, but didn't want the neighborhood to lose a corner bakery. It felt like fate." — "KEEP READING →"
- "OUR BREAD" — "What made us we make everyday. It's our job as bakers to make it count by making it good. As farmers across the country plant different varieties of grains, we as bakers will have more choice in the flour we're able to work with. There's a world of flavors most of us have yet to taste. But we will." — "LEARN MORE →"
- "WORK WITH US"

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | No content animation detected; wheat-field video not played | — | not verified | not recorded |

Measured values: site CSS has zero transitions, animations or keyframes. Hero H1 40px / weight 500 / line-height 48px; container 1320px, content max 1140px; hero min-height 90vh; zero border radius in site CSS.

## Responsive
Only desktop observed. Measured breakpoints: 767 / 1024 px. Stack columns below 768px.

## What Does Not Exist
- Cookie banner (not built): "This website uses cookies" / "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic…" with "OK", "Do not sell or share my personal infor[cut off]", "Show details"; a small round cookie-settings control on About.
- Dropdown menus, hover effects, decoded emails, played video, readable Happenings card text, extra book titles.

## Build
One `index.html`, inline CSS and JS, hash routing (`#/about`), grey gradient hero, static video frame with play button, gradient photo placeholders, generic serif + sans stacks, no motion beyond instant view switching.

## Verify
- Banner, sticky header with gold "ORDER", grey hero with white headline and three location links.
- Happenings, Join/Order/Gift Cards, static video, Who We Are with empty left half, book block, gallery, footer with three "[email protected]".
- About view shows RISE EACH DAY, OUR STORY, OUR BREAD, WORK WITH US.
- No external requests, no `<video>`, no cookie banner.
