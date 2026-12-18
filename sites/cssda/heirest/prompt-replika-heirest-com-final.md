# Arunika — Fine Jewellery E-commerce Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds quiet luxury storefronts 1:1: white pages, thin wide serif wordmarks, small uppercase sans labels, a burgundy announcement bar and warm brown/cream photography.

## Goal
Build a 1:1 replica of Arunika (arunika.example), a fictional fine-jewellery online store, from the specification below only. One `index.html` with two views: the homepage and the Our Story page (`#/our-story`, opened from the footer link "Our Story"). English copy verbatim.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes, no number or price changes.
- Keep the visible typo "BEZEL GRADUATED TENNIS NECKALCE" and the visible site bugs "Translation missing: en.localization.currency_label" and "Translation missing: en.accessibility.close" exactly as written.
- Add nothing: no extra sections, pages, buttons, badges, eyebrows, arrows or cookie banner (the source has none). The "Win Your Wishlist" popup does exist and shows on first load only.
- Two pages, not one: homepage + Our Story. Keep every element in its own section.
- Palette (measured where possible): white #ffffff page, black #000000 ink, charcoal #333333, grey #989898 (muted), warm off-white #fefdfc; burgundy/maroon announcement bar and popup, dark image bands, warm brown/cream photography (burgundy has no published hex).
- Type: a light, wide, elegant serif for the wordmark and large headings; small uppercase sans for labels and buttons (generic stacks). Do not make medium weights bold.
- Durations and easing were not recorded except where listed in §8A; do not invent milliseconds in the spec.
- Photos are replaced by composed CSS/SVG placeholders with the same composition; note this as a difference.
- The footer clock is live (it ticks), not a fixed line.

---

# Replica Specification

## §1 Identity
Site name "Arunika"; tab title "Arunika | Fine Jewellery, Authored By You"; fine-jewellery e-commerce, English; observed 26 Nov 2026 on desktop (reload 2×). Pages: homepage and Our Story ("Our Story – Arunika"). SHOP dropdown pages, BESPOKE, ENGAGEMENT, OUR STANDARDS, product pages, Journal and FAQ were not opened.

## §2 Popup "Win Your Wishlist" (first load only)
Centred full-screen popup on burgundy, white text. "Win Your Wishlist / Win up to $2,000 in jewellery to build your dream collection." — "Enter your email to join the draw and be the first to hear about new launches and private events." Field "Email address", buttons "SIGN UP" and "NO, THANKS". Not shown again on the second load.

## §3 Announcement bar + header
- Burgundy bar, white text: "XMAS CUT-OFF EXTENDED: 6 DEC, SELECTED PIECES ONLY" with "×" on the right. It disappears on scroll; the white header stays.
- Sticky white header: wide-tracked uppercase logo "Arunika" left; centre menu "SHOP" (dropdown), "BESPOKE", "ENGAGEMENT", "OUR STANDARDS"; right currency selector "USD ▾" (labelled "Translation missing: en.localization.currency_label"), search, account and bag icons.
- SHOP dropdown: "ALL RINGS, Eternity Rings, 5-Stone Rings, Pinky Rings, Toi et Moi Rings"; currencies "AED AUD CAD CHF CZK DKK EUR GBP HKD HUF JPY KRW MYR NZD PLN RON SEK SGD USD".
- Persistent small newsletter teaser top right in the scrolled view: "KEEP UP TO DATE WITH ALL THINGS Arunika — SUBSCRIBE NOW" with "Close" ("Translation missing: en.accessibility.close").

## §4 Hero
Full-width still photo, no separate headline: a woman in a white shirt at a wooden table holding a handwritten letter ("Dear Arunika, thank you for my ring…"), a vase with stems, a black stone dish and a plate of green fruit; warm brown/cream tones; the Arunika wordmark centred. Intro copy: "Fine jewellery the way it should have always been. Where you see the price, own the design, and keep the piece for a lifetime."

## §5 Category row
"RINGS", "EARRINGS", "NECKLACES", "BRACELETS", "PENDANTS".

## §6 AUTHOR THE FEED
Title "AUTHOR THE FEED". Product cards: "RING 006 – $1,080", "RING 016 – $1,250", "NECKLACE 001 – $870" (tag "BEST SELLER"), "EARRINGS 002 – $680", "NECKLACE 011 – $660". Photos of rings/necklaces/earrings on models and on white.

## §7 THE Arunika STANDARD
Title "THE Arunika STANDARD"; subtitle "Nothing hidden, everything considered."; text "We've spent a lifetime in the industry learning every side of fine jewellery — from the mines and the makers to the brands and the boutiques. From that experience, we've built a new standard."
- "01 | Honest Prices" — "Every price is built from the real cost of making it — materials, craftsmanship, and margin, openly shown."
- "02 | Total Transparency" — "Every detail is shown, so you can see exactly what you're getting."
- "03 | Designed By You" — "Every piece is shaped by the person who will wear it."
- "04 | Lifetime Standard" — "Each piece is crafted to be worn for a lifetime — and then inherited."
Links "OUR STANDARDS", "SHOP ALL RINGS".

## §8 SHOP BY CATEGORY
Six tiles: "RINGS", "EARRINGS", "NECKLACES", "BRACELETS", "PENDANTS", "BEST SELLERS".

## §9 Numbered product groups
"GROUP 13 – RING 006 – $1,080", "GROUP 14 – NECKLACE 008 – $3,880", "GROUP 15 – RING 016 – $1,250", "GROUP 16 – NECKLACE 001 – $870", "GROUP 17 – BEZEL GRADUATED TENNIS NECKALCE – $1,080", "GROUP 18 – EARRINGS 002 – $680", plus "NECKLACE 011 – $660". Shown as small numbered tiles.

## §10 Dark image band
Model in a dark dress on a dark ground: "Fine jewellery, authored by you." + button "SHOP ALL".

## §11 Marquee strip
Moving strip repeating "CLARITY AND TRANSPARENCY AT EVERY STEP", "COMPLIMENTARY WORLDWIDE SHIPPING", "LIFETIME MANUFACTURING WARRANTY", "EVERY PIECE CRAFTED BY HAND".

## §12 REVIEWS
"REVIEWS", "SEE WHAT OUR CUSTOMERS SAY", "4.9" with five stars, "Based on 2,000+ reviews". Card: "A ring I will treasure for life. The quality is incredible and the service was perfect from start to finish." — "ROSALIND – Verified Buyer", with a ">" control; more cards in the same row.

## §13 THE JOURNAL
"ENGAGEMENT RINGS: THE ESSENTIAL GUIDE" (ring held between fingers, burgundy nails); "RINGS THAT ENDURE: A LIFETIME OF MEANING" (ringed hand, burgundy dress); "CARE & CRAFT: HOW TO CARE FOR YOUR FINE JEWELLERY" (hand holding a diamond ring, dark ground).

## §14 BESPOKE
Dark image of a blue velvet ring box: "BESPOKE", "Your story, your design, your heirloom.", button "START YOUR BESPOKE JOURNEY".

## §15 SHOP THE LOOK
"SHOP THE LOOK" / "TOI ET MOI RINGS": "TOI ET MOI RING 004", "TOI ET MOI RING 005", "TOI ET MOI RING 006", "TOI ET MOI RING 007" (diamond rings on white).

## §16 Newsletter
"JOIN THE Arunika LIST" — "Be the first to know about new pieces, private previews and stories from the atelier." Field "Email address", button "SUBSCRIBE".

## §17 Footer (taken from page text)
Columns: "SHOP" (Shop All, Rings, Earrings, Necklaces, Bracelets, Pendants); "ABOUT" (Our Story, Our Standards, Our Process, Journal, Bespoke, FAQ); "CUSTOMER CARE" (My Account, Contact Us, Product Care, Shipping, Warranty, Repairs & Returns, Loyalty). Then "TERMS & CONDITIONS", "PRIVACY POLICY", "COOKIES", "SITE BY QUILLWORK", a live clock (read as "08:09:06 AM" / "08:09:18 AM") and "© Arunika, 2026".

## §18 Our Story page
"Our Story" (large, left) + right: "Fine jewellery the way it should have always been. Where you see the price, own the design, and keep the piece for a lifetime." Large photo of an older woman with silver hair, ringed hands raised to her face, dark fur-trimmed clothing, pale grey ground. Heading "OUR STORY" + "Nothing hidden, everything considered." Four paragraphs:
- "The pieces worth keeping are rarely found. They're designed with intention, crafted to stand many lifetimes, and made to mean something: to the person who wears them now, and to whoever inherits them next."
- "Fine jewellery has long been shaped by convention and occasion: a tradition that places the decision in everyone's hands but yours. Arunika resets the industry standard."
- "Through modern engineering and a reverence for craft, we create timeless pieces with clarity, precision and total transparency."
- "Every step visible. Every decision yours. For those who choose to author what others inherit."
"Our Values" — "We built Arunika around the belief that the process of making something meaningful should be as considered as the piece itself. These are the principles we hold ourselves to." Values: "Transparent by design", "Built for what lasts", "Made by you, not for you", "Crafted with clarity". Then the same marquee and footer.

## §8A Motion Table
| # | Motion | Trigger | Value | Status |
|---|---|---|---|---|
| 1 | Marquee strip with four repeating phrases | auto (homepage + Our Story) | linear infinite; speed variable not defined in source | verified |
| 2 | Announcement bar hides on scroll, white header stays | scroll | not recorded | verified |
| 3 | "Win Your Wishlist" popup on first load only | first load | not recorded | verified |
| 4 | Product/review carousel moves via ">" | click | not recorded | not observed |
| 5 | Hero video motion | load | — | not observed (still photo) |

## Responsive
Only desktop (1919 × 998) was observed; tablet and mobile not verified. Source breakpoints include 750, 990 and 1400px: below 990px stack the standard blocks and show 2 tiles per row; below 750px hide the centre menu.

## What Does Not Exist
Cookie banner, login, checkout or cart flow, filled forms, moving hero video. Unopened pages are not guessed.

## Build
One `index.html`, inline CSS/JS, hash route `#/our-story` for the second view, popup on load closable by "SIGN UP"/"NO, THANKS", announcement bar hidden after scrolling, teaser after scrolling with a working "Close", CSS marquee, live JS clock, prefers-reduced-motion support, generic font stacks, CSS-drawn photo placeholders.

## Verify
- Every product label, price, the "NECKALCE" typo and both "Translation missing" strings match verbatim.
- The footer clock ticks; "Our Story" opens the second view with all four paragraphs and four values.
- No external requests, no media tags, no cookie banner.
