# Arkon Loom & Field 74 — Audio Electronics Online Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds large consumer-electronics storefronts: brand strip, mega navigation, hero carousel with a countdown, product tiles, category rails, price cards and dense footers.

## Goal
Build a 1:1 replica of the Arkon Loom & Field 74 store (https://loomfield74.example), a fictional audio brand (earbuds, headphones, speakers, projectors, recorders). One `index.html` with hash views: home (`#/`, tab "Arkon Loom & Field 74 Headphones & Speakers - Hear it, Feel it"), a shared 404 view for `#/pricing`, `#/about`, `#/blog`, `#/careers` (tab "404") and the contact view (`#/contact` and `#/contact-us`, tab "Contact Us - Loom & Field 74 US"). English copy verbatim.

## Rules
- Copy text verbatim; truncated copy stops at the cut with "[truncated]". Prices exactly as listed.
- White background, black brand strip on top, blue announcement line, blue accents, dark buttons. Generic sans stack only (measured faces are reference only).
- The homepage H1 "Loom & Field 74 US – Wireless Earbuds, Headphones & Speakers for Every Moment" exists in markup but is not visible: build it visually hidden. The visible hero heading is the H2 "Up to 52% Off". The 404 and contact views have no H1.
- Hero imagery and product photos are CSS placeholders; no video element (the source has hero videos that never visibly played).
- The cookie dialog (bottom-right, every view) and the membership pop-up (appears on scroll, fixed centre, dims the page) are both present in the source: build them, closable for the session.
- "Note: AI-generated image" appears on the projector banner: keep it.

---

# Replica Specification

## §1 Identity
"Arkon Loom & Field 74" online store, English, desktop observed at 1919 × 998.

## §2 Brand strip, announcement and header
- Black strip: "Arkon Charging", "Arkon VOLTA", "Arkon homely", "Arkon homeMake", "Arkon Loom & Field 74"; right "Arkon Innovations".
- Blue announcement line: "Black Friday Deals Are Live: Up to 52% Off. Lowest Prices of the Year on Select Picks!" Other messages in markup (rotation every 5s not confirmed): "Extended Holiday Returns & 30-Day Price Protection on orders 11/9–12/31", "Corporate Program: Equip your office or reward your team with volume pricing.", "Introducing Arkon Loom & Field 74 AeroClip 2, Freedom Buds 2, and Space 2 Pro — Crystal-Clear calls in thr" [truncated], "Brand upgraded: Loom & Field 74 is now Arkon Loom & Field 74, under the unified Arkon brand.", "Be the First to Try Sleep A30, Redefine Your Nights".
- White header (scrolls away): logo "ARKON"; left nav "Headphones", "Earbuds", "Speakers", "Works", "Projectors", "Black Friday", "Business & Gifting"; right "New Release", "Deals", "Explore & Support"; icons Search, Shopping cart, User profile, Livestream.

## §3 Hero carousel (3 slides)
1. "Black Friday Deals Are Live", H2 "Up to 52% Off", "Explore mystery boxes, free gifts, and gift cards to" / "stack your Black Friday savings. Ends Nov. 30th.", live countdown (first seen "3 days 20 hours 51 minutes 53 seconds remaining"), "Shop Now". Dark Black Friday image.
2. "Dream Big. Go Ultimate.", "New Launch | Arkon Loom & Field 74 AeroClip 2", "World's Clearest Open-Ear Clip-On Earbuds for Calls", "Certified by a world records body", "Learn More", "Shop Now".
3. "Ease The Noise. Hear The Calm. Drift Off.", "Sleep A30 Special", "Learn More", "Shop Now".

## §4 Seek Ultimate
"85 Million+" "Units Sold"; "52 Million" "Global Users"; "World's Leading*" "Wireless Headphone Brand".

## §5 Product tiles
"Freedom 5 Pro Series" / "World's Clearest Earbuds for Calls"; "Black Friday Deal I Nimbus X1 Pro Bundle Save Up To $2,199" / "Turn sundown into showtime. Shop our biggest sale of the year."; "Freedom Buds 2" / "Powered by Arkon Tess™ AI Chip"; "Arkon Loom & Field 74 Space 2 Pro" / "Over Ear Headphones with Tess™ AI for Clear Calls"; "Black Friday Deal | Save Up To $1,399" / "Meet the New Nimbus X1S complete 4K home cinema system."; "Let Loom & Field 74 Work. You stay Typeless." / "Record and Dictate. All in One Wearable."

## §6 Shop Popular Categories
"Projectors", "Speakers", "Truly Wireless Earbuds", "Sleep Earbuds", "Open-Ear Earbuds", "Headphones", "Recorder".

## §7 Explore Loom & Field 74's Fan Favorites
Tabs "Earbuds" (selected), "Speakers", "Headphones", "Projectors", "Recorder". Cards: "Freedom" / "Uninterrupted Audio Wherever You Go"; "Aeroclip" / "Record-Certified Clip-On Earbuds for Clear Calls"; "Sleep" / "Designed for Noisy Sleep Environments"; "AeroFit" / "Ideal for Workouts, Commutes, and the Outdoors".

## §8 Perfect Sound, Anytime, Anywhere
"Sports & Fitness" / "Crush Your Workout with Beats that Move You"; "Commute & Travel" / "Smart Noise-Canceling for Every Beat of Life"; "Home & Living" / "Turn Every Room into a Sound Sanctuary"; "Outdoor & Party" / "Perfect for Outdoor Fun & Parties". Nimbus banner badges: "Vision Surround", "ICF", "TUV NORD-X", "4K UHD", "design award winner 2026", "Note: AI-generated image".

## §9 Discover What's Popular on Loom & Field 74
Tabs "Best Seller" (selected), "Deals", "Recommended". "Loom & Field 74 AeroFit 2 | Adjustable Open-Ear Wireless Earbuds" "$69.99" / "$129.99"; "Loom & Field 74 Space One | Active Noise Cancelling Headphones" "$74.99" / "$99.99"; "Loom & Field 74 AeroClip | Open-Ear Clip-On Earbuds with Adaptive Comfort" "$89.99" / "$169.99"; "Loom & Field 74 Boom 2 | Portable Bluetooth Speaker for Bass" "$84.99" / "$139.99" (second price struck through).

## §10 World's Leading* Wireless Headphone Brand
"30-Day Price Protection" / "Find a lower price within 30 days? We'll refund the difference."; "Extended Holiday Returns" / "Orders placed from Nov. 9 - Dec. 31 can be returned until Jan. 31, 2027 or 30 Days After Delivery —" [truncated]; "Hassle-Free Warranty" / "Comprehensive Warranty Protection on All Purchases."; "Fast, Free Delivery" / "Free Shipping in 3-7 Days on All Orders."; "Loom & Field 74 Credits Rewards" / "Buy More, Save More, and Earn More."; "We Are Here to Help" / "Contact Our Expert Team via Email or Live Chat for Assistance."

## §11 Become a Member Today
"Join our membership program to earn Loom & Field 74 credits with every purchase and receive an exclusive r" [truncated]; "Learn More", "Join Now".

## §12 Get to Know Us Better
"Our Story", "Our Pledge to Sustainability".

## §13 Don't Just Take Our Word for It
"Fortune Weekly": "These are superbly compact headphones with a comfortable fit, premium sound and efficient noise can" [truncated]; "Tech Reviewer Guide": "The Loom & Field 74 Space One Pro are Arkon's next generation over-ear cans that pack a bunch of noise ca" [truncated].

## §14 Straight from our Fans
"Luke Klein" — "These are awesome ! Super comfortable and the sound is great for open ear buds. Highly recommend."; "Michael Belford" — "Sounds as good as my high-end earbuds, but I can sleep in them comfirtably. Love the long battery l" [truncated]; "Adam"; "Gillian Parkes"; "Michael Reagan" (quotes truncated).

## §15 Featured Blogs and News
"Loom & Field 74 Gift Shop: Audio Gifts for Everyone", "Tech Gifts for Everyone on Your List", "Bulk Gifts for Coworkers and Employees", "Gifts for Frequent Travelers".

## §16 Footer
Newsletter "Subscribe to our newsletter" / "for the latest Loom & Field 74 news, deals, and more.", "Enter your email", "Subscribe", checkbox "By continuing, you agree to the Terms of Use and Privacy Notice." Contact "Contact Us", "USA:", "1-800-555-0100", "Monday to Friday 9:00AM - 5:00PM (PT)", "hello@loomfield74.example". "Buy on the Loom & Field 74 Store": "Fast, Free Shipping", "30-Day Money-Back Guarantee", "Hassle-Free Warranty", "Lifetime Customer Support". Columns Brand ("Loom & Field 74's Story", "Where to Buy"); Projectors ("Nimbus Projectors", "4K projectors", "Outdoor Projector", "Laser Projectors", "Portable Projectors"); Headphones ("Headphones", "Over Ear Headphones", "Workout Headphones", "Noise Cancelling Headphones", "Headphone Accessories"); Earbuds ("True Wireless Earbuds", "Waterproof Earbuds", "Noise cancelling Earbuds", "Sport Earbuds", "Wireless Earbuds for Android", "Earbuds for Small Ears", "Sleep Earbuds", "Open-Ear Earbuds", "Clip-On Earbuds", "Earbuds Accessories"); Speakers ("Bluetooth Speakers", "Party Speakers", "Portable Speakers", "Bass Speakers", "Waterproof Bluetooth Speakers", "Outdoor Speakers"); Support ("Support Center", "Contact Us", "Order Tracker", "Process a Warranty", "Update Firmware", "Document & Drivers", "Refurbished Products Warranty", "Shipping Policy", "Prescription After Sales Policy", "A3102 Speaker (Black) Recall"); Others ("Corporate and Bulk Orders", "Officially Certified Refurbished Products", "Education Discount", "Become an Affiliate", "Earn 10% Referral Reward", "Blogs", "LoomFieldCredits"); Tech ("ARKON Tess™", "ACXA", "PartyLink™", "HearFit", "BassBoostX", "BassLift™"). App badges "GET IT ON Droid Store", "Download on the Phone App Store"; social "Follow us on Photogram / Friendbook / Chirper / ProNet"; region "United States"; generic payment-method icons; bottom strip "ARKON", sub-brands, "© Example Trading LLC 2022 000000000000", "About Us", "Shipping policy", "Refund policy", "Privacy Notice", "Terms of service", "Your Privacy Choices", "Cookie Notice", "Cookies Settings". No street address.

## §17 Overlays
- Cookie dialog bottom-right: "We Value Your Privacy" — "We use cookies and similar technologies on our website to provide the service you request, and to aim to offer you the best website experience possible." — "Cookie Preferences", "Accept Only Essential Cookies", "Accept All Cookies".
- Membership pop-up (on scroll, centred, dims page): "Join membership and subscribe", "Get exclusive benefits below", "Member Exclusive Benefits", "Birthday Gift", "Extra 10% Off $99+", "Loom & Field 74 Credits", "New Member Gift", "Enter your Email", "Register", "Sign in", "By signing up, you agree to our" "Terms of Use" "and" "Privacy Notice".
- Round blue chat button bottom-right; back-to-top arrow near the footer.

## §18 404 view
"Page Not Found", "We're sorry, but the page you requested could not be found.", "continue shopping", "Return", "Shop Loom & Field 74's Best by Category", "Discover the Perfect Sound" / "Find something that hits the right note.", "Boom 2 Plus", "AeroFit Pro", "Sleep A10" (pale blank tiles).

## §19 Contact view
"Contact Us", "Email", tabs "Customer Support Hotline" and "Other Departments", "Call us"; under Email and Call us only three loading dots.

## §8A Motion Table
| # | Motion | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel changes slide | Load | not timed | Verified |
| 2 | Black Friday countdown ticks | Load | every second | Verified |
| 3 | Membership pop-up appears on scroll and stays centred | Scroll | no CSS duration | Verified |
| 4 | Header scrolls away (hides on scroll down) | Scroll | transform 500ms ease-in-out | Verified |
| 5 | Cookie dialog bottom-right | Load | 0.25s ease | Verified |
| 6 | Back-to-top button near footer | Scroll | — | Verified |
| 7 | Announcement message rotation | Load | 5s autoplay | Not verified |
| 8 | Hero video playback | Load | — | Not verified |
| 9 | "Deals" / "Recommended" tabs | Click | — | Not verified |
| 10 | Contact details loading | Load | — | Not verified |
| 11 | Loader | Load | — | Does not exist |
| 12 | Chat dialog opening by itself | Load | — | Does not exist |

## Responsive
Only desktop observed. Under 1024px the nav collapses and grids drop to two columns; under 640px to one.

## What Does Not Exist
Visible H1 on any view, street address, loader, auto-opening chat, H1 on the 404 and contact views.

## Build
One self-contained `index.html`, inline CSS and JS: hash router, 3-slide carousel (6s), live countdown, scroll-triggered membership modal (once per session), cookie dialog, back-to-top button, header that hides on scroll down. `prefers-reduced-motion` stops carousel autoplay.

## Verify
- Prices match §9; countdown ticks every second; `#/about` etc. show the 404 view with tab "404".
- No external requests, no media elements.
