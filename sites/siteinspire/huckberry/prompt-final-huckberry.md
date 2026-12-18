# Meridian Studio 405 — Men's Lifestyle Retailer (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds e-commerce and editorial retail sites with exact fidelity, including sale banners, sign-up overlays and 404 states.

## Goal
Build a 1:1 replica of Meridian Studio 405 (meridianstudio405.example), a fictional "one stop men’s shop" that is part retailer, part media brand, as one `index.html` with hash routes: home (variant A), `#/pricing`, `#/about`, `#/blog` (the Journal), `#/contact`, `#/careers`. Home tab title: "Meridian Studio 405: The One Stop Men’s Shop | Meridian Studio 405". Observed live on 28 Nov 2026 during a Black Friday sale.

## Rules
- Use only recorded text; invent no products, prices, testimonials or copy. Variant A of the home page has no prices and no testimonials.
- The home page content changes between visits; build variant A only (variant B is documented in the spec file).
- Never add an H1 where the live page had none (/pricing, /blog, /contact, /careers).
- No video or img elements: video and photos become labelled panels.
- Write dollar amounts descriptively; no literal currency code token in the file.
- No cookie banner on home; a cookie dialog appears only on /careers.
- Fonts not measured (terminal was blocked); use generic sans and serif stacks.
- Support `prefers-reduced-motion` (the countdown keeps ticking as text, which is not motion).

---

# Replica Specification

## §1 Identity
Fictional outdoor-leaning menswear retailer. Visual estimate: off-white and white surfaces, near-black ink, warm sale accents (deep orange/red on the top banner), dark mountain photography. Square-ish cards, small radius on buttons.

## §2 Top banner and header
- Banner: "UP TO 50% OFF ENDS IN 14H 15M 41S" — the countdown ticks once per second.
- Logo heading "Meridian Studio 405".
- Nav: "New", "Black Friday", "Shop All", "Bestsellers", "Ember & Steel", "Smart Casual", "Gifts"; utilities "Search", "Log in / Sign up", "Bag", "Chat".

## §3 Hero
H1 "THE BLACK FRIDAY SALE IS ON — UP TO 50% OFF THE GOOD STUFF" over a dark mountain/rock landscape panel, button "Shop Black Friday".

## §4 Sign-up overlay
Panel that covers the viewport and locks scrolling: "Up to 40% Off" (on first load "Up to 50% Off"), "Black Friday Is Live", "Be first to know when new deals drop through the week", field "Your Phone Number", button "Sign Up for Text Alerts". Give it a close control (replica choice, noted as a difference).

## §5 Home body (in order)
- H3 "THE BLACK FRIDAY SALE"; H3 "Holiday Gifts For Your Best Buds (Or Yourself)"; tile labels "You may also like", "Shop Deals", "Shop By Activity", "Shop Best Sellers", "Shop By Category", "Shop New Arrivals", "Shop Clothing", "Shop Gear", "Shop Sale", "Shop Gifts", "Last Chance", "Black Friday".
- H2 "Shop Best Sellers" with link "Shop Best Sellers"; H3 "The Holiday Gift Guide".
- H2 "Up To 50% Off: The Essentials"; link "Shop the Essentials".
- H2 "Shop the Gear Guides"; link "Shop the Gear Guide"; H2 "Gear Up for the Season"; H2 "The Gear Guide"; link "Shop All Black Friday".
- H2 "Trending Now"; H3 "Top Rated Gifts".
- H2 "Shop by Category"; links "The Gear Guide", "Shop New".
- H2 "Explore the Journal" with five titles: "How to Style a Flannel: Everything You Need to Know", "5 Winter Jackets That Are Actually Worth the Investment", "5 Essential Pieces Every Guy Needs in 2026", "The Flannel 101: How to Style It Without Looking Like a Lumberjack", "10 Things to Buy for Your Home Before Winter".
- H2 "Shop All Black Friday".

## §6 Guarantee
H2 "The Meridian Studio 405 Guarantee"; H3s "Free & Fast Shipping", "The Quality Guarantee", "Buy it Once, Buy it for Life", "Designed by Meridian Studio 405".

## §7 FAQ
H2 "You asked, we answered." Questions: "How Long Does Black Friday Last?", "Are the deals on the Black Friday page real?", "Do Black Friday deals include free shipping?", "When does the Black Friday sale end?", "Are the Black Friday Deals the lowest prices of the year?", "When do you ship Black Friday orders?" (answers not recorded; build as closed accordions).

## §8 Featured in, newsletter, footer
- H3 "Featured in" with a row of neutral press-logo placeholders.
- H2 "Never miss a drop."
- Footer: logo heading "Meridian Studio 405"; H3s "Get Help", "About", "Terms", "Legal", "Join The Adventure"; groups "All Ways Forward", "Our Story", "Follow Along", "Top Brands", "Top Gear", "Support" (Help Center, Contact Us, Returns, Shipping, FAQs, Terms, Privacy Policy, California Privacy Notice, Do Not Share My Personal Information); social and payment icon placeholders; "© Meridian Studio 405 2026". No email, address or phone.

## §9 404 (#/pricing and #/contact)
No H1/H2. "You’re Stuck, Let’s Get You Out Of There.", "You’ve found a page that no longer exists.", link "Homepage", image panel "404 Page Not Found". The same sign-up overlay covers the centre. Tab title "Page not found | Meridian Studio 405".

## §10 About
Eyebrow "FOR EVERYDAY ADVENTURE"; H1 "The One Stop Men's Shop"; H2 "Welcome. We’ve been expecting you."; intro "Meridian Studio 405 is the one stop men’s shop that’s equal parts lifestyle retailer and media brand. Millions…" (rest summarised: millions of customers, a curated choice of apparel, footwear and gear, plus brand partners). Labelled video panel ("not us, not you video"). H2 "The Gear Guide", H2 "Explore the Journal" with "10 Things to Buy for Your Home Before Winter" and "5 Essential Pieces Every Guy Needs in 2026". No overlay.

## §11 Journal (#/blog)
No H1; top heading H2 "Meridian Studio 405"; date "Saturday 28 November 2026". Categories "Style", "Gear", "Etc.", "Food + Drink", "Wellness", "Tech", "All Stories". First eight stories: "What Do People Think of Meridian Studio 405?", "The 21 Best U.S. Holiday Bars (All-Year & Pop-Up) To See Before You Die", "5 Books to Stop the Doomscroll Before It Starts.", "Our Top 10 Holiday Gift Ideas", "10 Ways to Make Your Home Feel Like a Mountain Lodge", "33 Ways to Get Off (and Stay Off) Your Phone This Holiday Season", "Why the 72-Hour Merino Tee is the Last T-Shirt You'll Ever Need", "If You Can’t Touch Your Toes, Read This: Five Stretches for Better Mobility To Finish Before Your Coffee Gets Cold". Overlay covers the centre.

## §12 Careers (#/careers)
Hosted on a hiring platform. Tab "Meridian Studio 405 - Current Openings". No H1; H2 "Open Roles"; short intro (the company is always looking for passionate, talented people; see openings below). Four roles, each "Hybrid", "Riverbend, Lonestar, US", "Full time": "Ecommerce Graphic Designer", "Merchandise Planner", "Inventory Planner", "Photographer, Ecommerce Studio". Cookie dialog at the bottom dimming the page: "This website uses cookies to improve user’s experience, personalise ads and analyse traffic. You can accept all cookies, decline all optional cookies, or manage your cookie settings. To learn more, view our cookies policy." Buttons "Cookies settings", "Accept all", "Decline all".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sale countdown ticks | 1s per tick (observed) | not recorded | Verified |
| 2 | Sign-up overlay covers viewport, locks scroll | instant (observed) | not recorded | Verified |
| 3 | Home renders blank then loads | not recorded | not recorded | Verified |
| 4 | Home variant changes between visits | not recorded | not recorded | Verified |
| 5 | Cookie dialog on /careers appears | not recorded | not recorded | Verified |
| 6 | CSS transitions | not recorded (terminal blocked) | not recorded | Unverified |

## Responsive
Not measured. Collapse the nav into a menu button below 900px and stack tiles to two then one column (replica choice).

## What Does Not Exist
Prices or testimonials on home variant A, cookie banner on home, H1 on /pricing, /blog, /contact, /careers, email/address/phone in the footer, video or iframe on home.

## Build
One `index.html`, inline CSS/JS, hash routing, labelled panels in place of photos and video, working countdown and overlay close, no external requests or URLs, `prefers-reduced-motion` respected.

## Verify
All headings present in order; countdown ticks; overlay on home, 404 and Journal only; cookie dialog only on careers; no extra H1; no http URLs.
