# Halcyon Co 44 — Digital Gold Investment Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds premium fintech landing pages: warm cream and pale-gold surfaces, wavy gold backgrounds, gradient gold headlines and clean pricing cards.

## Goal
Build a 1:1 replica of the Halcyon Co 44 homepage (halcyonco44.example), an app for buying, selling and owning 24K gold. One `index.html`, single long scrolling page with a fixed header.

## Rules
- Copy text and prices verbatim (rupee sign ₹ as shown). No testimonials, no footer contact details.
- A cookie panel is part of the source: bottom-left, not dismissed by default.
- Colours: background #fdfdfc, cream #fdf8ec, gold gradient rgb(166,142,56) → rgb(207,189,99), ink #1c1a14. Fonts: geometric sans for body, a wide bold display sans for headings (generic stacks).
- Gold bar / certificate illustrations are drawn with CSS gradients. No video, no images.

---

# Replica Specification

## §1 Identity
Halcyon Co 44 — "Nothing but Gold. Sealed in Trust." Digital and physical 24K gold, 999.9 purity, from ₹100.

## §2 Header (fixed)
Logo "Halcyon Co 44"; nav "Gold", "Silver", "FDs", "Blogs", "Get The App", "About Us", "More"; buttons "Download App", "Login".

## §3 Hero
Gold bar / certificate illustration: "The Gold Standard", "PURE INVESTMENT GRADE", "999.9 FINE GOLD", "999.9", "10g". H1 "Nothing but Gold." / "Sealed in Trust." (gold gradient). Button "Start Owning Real Gold". Live strip "LIVE", "Gold Price ₹13,890 /gram", "24K Gold 999 Purity". "Gold rate today at ₹13,890 per gram."

## §4 The Gold Standard
H2 "The Gold Standard". Badges "100% 24K Pure Gold", "100% Secure", "100% Purity", "100% Physical Gold", "100% Insured", "100% Real Gold", "Sealed In Trust".

## §5 Three steps
H2 "Buy & sell gold in 3 simple steps": "1. Create your free account", "2. Add money in your Halcyon Co 44 wallet", "3. Buy & sell gold, anytime".

## §6 Why choose
H2 "Why smart investors choose Halcyon Co 44": "24K pure gold", "Earn 3% cashback", "Zero making charges", "Secured by Vaultline", "Easy to buy & sell", "Easy delivery". "No making charges.", "No storage charges.", "No lock-in."

## §7 Costs
H2 "Gold with no hidden costs": Buying (0% Buying Fee, 3% GST), Selling (0% Selling Fee), Delivery (flat ₹500), Storage (0% Storage Fee).

## §8 Ownership and products
H2 "Real Gold. Real Ownership." H3 "Own Gold. Your Way." Bars: 1 gram 24K Gold Bar ₹13,890; 5 grams ₹69,450; 10 grams ₹138,900; 20 grams ₹277,800; 50 grams ₹694,500. "Buy Gold At ₹13,890 /gram", "Buy 10 Grams At ₹138,900". "Minimum Buy ₹100", "Minimum Sell ₹100", "Min. investment ₹100", "Min. redemption ₹100". Buttons "Buy Now", "Buy & Sell Gold", "Start Investing with as little as ₹ 100", "Know More", "Start investing".

## §9 FAQ
Label "Frequently Asked Questions", H2 "Still Curious?". Eight questions (questions only): "What is Digital Gold?", "Is Halcyon Co 44 safe?", "What is the minimum amount I can invest in Digital Gold?", "How can I sell my digital gold?", "How can I check the current gold price?", "What is the purity of Halcyon Co 44?", "How do I buy gold with Halcyon Co 44?", "What are the charges for buying Digital Gold?". "Have questions", "Read about it".

## §10 Blog
H2 "Explore Our Blog", three article cards (titles not recorded), "Visit our Blog".

## §11 CTA
H2 "Invest In Gold" + "Download The App".

## §12 Footer
H2 "Discover everything", H2 "Halcyon Co 44", link columns (calculators such as FD, EMI, SIP, Home Loan, Personal Loan; Company: About Us, Careers, Contact Us, Halcyon Co 44 Community, Privacy Policy, Terms of Service, Get the App). H2 "Disclaimer": information only, not investment advice; gold prices are subject to market risk. No email, phone or address.

## §13 Cookie panel
Bottom-left: "Cookie Preferences" — "We use cookies to personalize content, run ads, and analyze traffic." Buttons "Reject", "Accept", "Cookie Settings".

## §14 Other paths
/pricing, /about, /blog, /contact, /careers show plain text "HTTP Status: 404 (not found)", tab title "Not Found".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Appear-on-load blocks (9, JS-driven) | not recorded | not recorded | verified present |
| 2 | CSS animations / transitions | none | none | verified absent |
| 3 | Loader | none | none | verified absent |
| 4 | Header | fixed position | none | verified |

## Responsive
Below 900px nav collapses to "More"/menu, hero stacks, product and fee grids become 2 then 1 column.

## What Does Not Exist
Testimonials, contact details, loader, CSS animations, video, iframe, reduced-motion rules in the source.

## Build
One `index.html`, inline CSS/JS, FAQ toggle, gentle appear-on-load fade (disabled with prefers-reduced-motion).

## Verify
- H1 two lines in gold gradient; five product prices; four cost cards; eight FAQ questions.
- No external requests, no media tags.
