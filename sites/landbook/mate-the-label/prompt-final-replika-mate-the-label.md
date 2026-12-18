# Morrow Objects One — Organic Clothing Online Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, cream-toned fashion e-commerce homepages with a black serif wordmark, uppercase sans headings and sale pricing.

## Goal
Build a 1:1 replica of the Morrow Objects One homepage (a fictional store for organic cotton and non-toxic clothing for women, https://morrowobjectsone.example) plus its branded 404 view, in one `index.html`. English copy verbatim.

## Rules
- Copy text and prices verbatim. Prices show "$" only; never write a three-letter currency code.
- Every product shows a struck-through original price followed by the sale price.
- Photos, the Instagram tiles and the hero image are labelled CSS-gradient placeholders; no `<video>` (the source has one unobserved, muted fabric close-up; replace it with a labelled panel).
- Colours (approximate): cream page #f9f8f2 and header, cream/beige #e6e2d4 surfaces, pale sage-beige footer, dark slate blue-grey #6d7a82 announcement bar with white text, black text, dark red for "Sale".
- Type: elegant light serif for the wordmark and hero H1 (`Georgia, "Times New Roman", serif`), plain sans for body and uppercase labels. Hero H1 min(max(64px,7.65vw),110px) on desktop, 60px on mobile. Page width 90rem, page margin 36px.
- The announcement bar and header are sticky. No loader, cookie banner or popup.

---

# Replica Specification

## §1 Identity
Morrow Objects One — "Organic Cotton & Non-Toxic Clothing for Women". English. Observed desktop 1919×998.

## §2 Announcement bar and header (sticky)
Bar rotates without a click between "BLACK FRIDAY SALE: 25% OFF SITEWIDE • SHOP NOW" and "NEW TO SALE: 40% OFF SELECT ACTIVEWEAR • SHOP NOW". Header: wordmark "Morrow Objects One" left; nav "Sale" (dark red), "New", "Best Sellers", "Activewear", "Clothing", "Intimates", "About"; icon controls Search, Login, Cart. Menus are not opened.

## §3 Hero
Full-width image: "ENDING SOON" / "Up to 40% Off" / "Unmissable 40% savings on select activewear and 25% off everything else." / button "SHOP THE BLACK FRIDAY SALE". The copy appears twice (two identical slides); slide change unverified.

## §4 Marquee strip
"CERTIFIED ORGANIC AND REGENERATIVE FIBERS · GENTLE ON SKIN · CERTIFIED FOR HUMAN HEALTH SAFETY · LOWER ENVIRONMENTAL IMPACT · RESPONSIBLY MADE" (measured 30s linear infinite; motion unverified).

## §5 New Arrivals
Tabs "New Arrivals" (selected) and "Best Sellers" (not clicked), link "View all". 32 products in order: Sleep Set Heather Grey $188 $141; Sleep Set Powder $188 $141; Waffle Crewneck Merlot $138 $82; Waffle Crewneck Heather Pine $138 $82; Waffle Sweatpant Heather Pine $148 $88; Pointelle Hoodie Cobalt $148 $88; Pointelle Jogger Cobalt $148 $88; Sleep Scoop Tank Powder $58 $43; Sleep Boxer Powder $58 $43; Sleep Set Garnet $188 $141; Sleep Set Balsam $188 $141; Waffle Crewneck Oat $138 $82; Waffle Sweatpant Oat $148 $88; Pointelle Hoodie Mocha $148 $88; Pointelle Jogger Mocha $148 $88; Sleep Scoop Tank Balsam $58 $43; Sleep Boxer Balsam $58 $43; Sleep Scoop Tank Heather Grey $58 $43; Sleep Boxer Heather Grey $58 $43; Waffle Crewneck Bay $138 $82; Waffle Sweatpant Bay $148 $88; Pointelle Henley Heather Grey $148 $88; Pointelle Jogger Heather Grey $148 $88; Pointelle Tank Cobalt $78 $46; Waffle Half-Zip Merlot $158 $94; Sleep Scoop Tank Garnet $58 $43; Sleep Boxer Garnet $58 $43; Pointelle Henley Cream $148 $88; Pointelle Jogger Cream $148 $88; Pointelle Henley Mocha $148 $88; Pointelle Pant Mocha $158 $94; Waffle Half-Zip Oat $158 $94.

## §6 Clean Comfort
"MADE WITH THE WORLD'S CLEANEST FABRICS" / "Clean Comfort." / "Our fabrics are free of harmful chemicals, made with certified organic and regenerative fibers that are gentle on your skin, certified for human health safety, and have a lower environmental impact than conventional textiles." Buttons "SHOP FABRIC LIBRARY", "OUR FABRICS".

## §7 Category tiles + A New Way to Move
Tiles "Shop The Latest", "Activewear", "Sleep", "Dresses", "Layers", "Swim". "A NEW WAY TO MOVE" / "A new era of activewear has arrived. Sculpt is our latest collection of clean, sculpting activewear made with organic cotton and natural rubber for ultimate comfort and support." / "SHOP ACTIVEWEAR".

## §8 Shop Activewear
"Shop Activewear" / "Made to Move, Made to Last" / "Sculpt activewear is designed to move with you, made from organic cotton and natural rubber with a fit that feels like a second skin. No synthetic microplastics, no harmful chemicals, just clean comfort that lasts." Products: Sculpt Tank Heather Grey $78 $46; Sculpt Bike Short Heather Grey $62 $37; Sculpt Legging Heather Grey $88 $52. Link "SHOP THE LOOK".

## §9 Dress Code
"THE Morrow Objects One DRESS CODE" / "Morrow Objects One is designed to be your uniform. Easy, effortless essentials that work for every part of your day, from morning to night." Cards: "Everyday Uniform" — "Your go-to pieces for every day." — "SHOP EVERYDAY UNIFORM"; "The Morrow Objects One Edit" — "Curated looks for every occasion." — "SHOP THE Morrow Objects One EDIT"; "Dress Up, Dress Down" — "Versatile styles that take you from day to night." — "SHOP DRESS UP, DRESS DOWN".

## §10 Founder note
"Morrow Objects One brings the best of the natural world to your wardrobe, from certified organic and regenerative foundations to activewear made for your health." / "A NOTE FROM RHEA CALLOWAY" / "Morrow Objects One was born from a simple idea: that what we wear should be as clean as what we eat. We believe in clothing that's good for you, good for the planet, and good for the people who make it." / "OUR STORY".

## §11 Club
"Morrow Objects One CLUB" / "Morrow Objects One Rewards Club" / "Join our community and earn rewards for every purchase, referral, and review. Plus, get exclusive access to new drops, sales, and events." / "JOIN THE CLUB".

## §12 Instagram
"FOLLOW ALONG ON INSTAGRAM" / "@morrowobjectsone" / "FOLLOW US" / four image placeholders.

## §13 Footer
Monogram "M"; columns "ABOUT Morrow Objects One", "JOURNAL", "FABRIC LIBRARY", "FAQ"; "GET IN TOUCH", "RETURNS & EXCHANGES", "AFFILIATES", "LOGIN", "GIFT CARD BALANCE"; "INSTAGRAM", "FACEBOOK", "PINTEREST". Newsletter "Join the Morrow Objects One world." / "For style edits, seasonal capsules, and exclusive previews delivered to your inbox." / field "Email address" / "SUBSCRIBE". Giant wordmark bottom-left; two certification badges "Certified Good Company" and "Carbon Mark Certified". Bottom bar "© 2026 Morrow Objects One", "PRIVACY POLICY", "DATA REQUEST", "ACCESSIBILITY", "COOKIE PREFERENCE". No contact details.

## §14 404 view
Same header and footer; centred photo placeholder; H1 "Looks like we lost the thread here."; link "Return to home".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Announcement bar rotates between 2 messages | auto | not timed | verified |
| 2 | Sticky bar + header | scroll | — | verified |
| 3 | Hero carousel slide change | auto/click | not timed | unverified |
| 4 | Marquee strip scroll | auto | 30s linear infinite | unverified |
| 5 | Loader | load | — | does not exist |

## Responsive
Only desktop observed. Breakpoints 750px and 990px: 2-column product grid and hidden nav under 750px.

## What Does Not Exist
Standalone pricing/about/blog/contact/careers pages (all 404), loader, cookie dialog, popups, statistics, contact details.

## Build
One `index.html`, inline CSS and JS, sticky header, rotating bar, CSS marquee, home and 404 views, no external requests, prefers-reduced-motion stops the marquee and rotation.

## Verify
All 32 + 3 prices match; no currency codes; no `<video>`; announcement bar alternates.
