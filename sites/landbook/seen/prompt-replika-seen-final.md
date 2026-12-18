# Alder Finance Plus — Fintech Credit Card Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, white, trustworthy fintech marketing sites with rounded pill buttons, product cards and accordion FAQs.

## Goal
Build a 1:1 replica of Alder Finance Plus ("Alder Finance Plus by Brightline Lending"), a fictional US credit card and credit-building company. Deliver one `index.html` with hash-routed views for the home page and the six other observed pages: Credit Cards, Credit Building, About, Mobile App, Help Center and Summary of Credit Terms. English copy verbatim. Home page title: "Alder Finance Plus Orbitcard® | Alder Finance Plus".

## Rules
- Copy text verbatim. Do not invent content, prices, answers or pages that were not observed. Where something was not opened, say so honestly in the build instead of filling it in.
- Prices use "$" only. Never write "USD" anywhere.
- White-dominant, minimal fintech look: white sticky header, solid deep-blue primary buttons, outline secondary button, very pale blue and pale grey section backgrounds, navy body text, soft lilac and aqua accents on card art. Buttons are fully rounded pills; cards use 24–32 px radius. Generic sans-serif stack only.
- Measured values from the source stylesheet: container max 1440 px with 108 px side padding (40 px under 1024 px, 16 px under 768 px); sections 124 px vertical padding (48 px on mobile); H1 `clamp(40px, 5.2vw, 72px)`, line-height 1.05, weight 500; hero grid 563 px + 1fr, min-height 800 px; button transitions 0.15 s ease; FAQ toggle icon 0.2 s.
- All images are labelled CSS placeholders (card art as gradients, photos as soft panels with a caption). No generated or external images.
- No loader, no video, no cookie banner, no pop-up, no form anywhere. Testimonials are static (no carousel).
- The "See If I Prequalify" and "Respond to Offer" flows were not opened: render them as buttons with nothing behind them.
- Honour `prefers-reduced-motion` (turn transitions off).

---

# Replica Specification

## §1 Identity
- Brand: Alder Finance Plus, "Alder Finance Plus by Brightline Lending". Issuer: Alder Finance Plus Finance, Inc. services the cards but is not a bank; cards are issued by Harborview Community Bank, Member NDIC, under a licence from Orbitcard®.
- Market: United States (ET hours, "Not available in all states").
- Contact (footer only): "1-800-555-0142", "Available Monday–Friday: 9 a.m. – 9 p.m. ET", "410 Harbor Row, Cedar Vale, ST 00410".

## §2 Header (every view, white, sticky)
- Left: logo "Alder Finance Plus by Brightline Lending".
- Nav: "Products" (dropdown opened by click, containing only "Credit Cards" and "Credit Building"), "Mobile App", "About", "Help Center".
- Right: "Respond to Offer" (outline) and "See If I Prequalify" (solid blue).

## §3 Home — Hero
- Badge "No credit score impact to check"; H1 "Alder Finance Plus"; text "With one simple step, we look for the right credit offering for where you are now on your credit journey."; button "See If I Prequalify".
- Right: photo placeholder "Person holding a Alder Finance Plus credit card".
- Below: "Rated 4.8 out of 5 stars based on 19,000 reviews. Trusted by 175K+ customers" / "19K App Shelf reviews".

## §4 Home — "We see you" (4 product cards)
Each card: card art, "See If I Prequalify" button, "Learn more about …" link and a "Summary of Credit Terms" / "Rewards Terms" link.
1. Alder Finance Plus Orbitcard® — "Fair to good credit", "$0–$123 annual fee", "Up to $3,000 credit limit", "No security deposit", "35.99% APR", "Automatic credit limit review".
2. Alder Finance Plus Cashback Plus Orbitcard® — "Good credit", "1–2% cash back on payments", "$0–$123 annual fee", "Up to $3,000 credit limit", "No security deposit", "35.99% APR", "Automatic credit limit review".
3. Alder Finance Plus Secured Orbitcard® — "Building credit", "Credit limit up to $1,000 with a matching security deposit", "1% cash back on payments", "$25 annual fee", "35.99% APR".
4. Alder Finance Plus Credit Account — "Payments as low as $5 per month ($60 annual plan purchase)", "$1,500 credit line reported to national credit bureaus", "No fees, APR, or interest charges", "No penalty for cancellation", "Free credit score monitoring".

## §5 Home — "Get started with one simple step"
"See if you prequalify with no impact to your credit score."; button "See If I Prequalify"; image placeholder "Alder Finance Plus credit card lineup".

## §6 Home — "Start here, go anywhere with Alder Finance Plus"
Journey in order: "Alder Finance Plus Credit Account" → "Alder Finance Plus Secured Orbitcard®" → "Alder Finance Plus Orbitcard®" → "Alder Finance Plus Cashback Plus Orbitcard®".

## §7 Home — "What it means to be Alder Finance Plus" (static testimonials)
- Marlo P.: "Sign-up was a breeze and got a decision in seconds…"
- Hollis C.: "Easy process! I'm rebuilding my credit…"
- Corin R.: "Alder Finance Plus offered me an opportunity to get credit and they helped me when I needed it most."
- Line: "Join the thousands building or rebuilding their credit with Alder Finance Plus Orbitcard®." / "Get access to credit today."
- Quotes were recorded truncated; keep the "…" and do not complete them.

## §8 Home — "Build the future you deserve with Alder Finance Plus"
Four steps with illustration placeholders: "We'll find your fit", "Get a decision quickly", "Every payment counts", "Move forward".

## §9 Home — "Questions before you prequalify?"
- Text "We've got answers to help you move forward with confidence."; link "Get Answers"; photo placeholder of a person smiling while using a card.
- Seven closed accordions on: pre-qualification, hard credit check, unsecured card, why get it, why not approved, low-score card, credit score needed. Each body reads: "Answer not verified — this accordion was not opened during observation."

## §10 Home — Final CTA
"Create your financial future"; "See if you prequalify. It's quick, easy, and won't affect your credit score."; button "See If I Prequalify"; note "Get a decision in as little as 2 minutes".

## §11 Footer (every view)
- Large logo "Alder Finance Plus by Brightline Lending", link "Visit Brightline Lending".
- Products: "Credit Cards", "Credit Building". Company: "About us", "Careers" (external page rendered blank; no jobs listing). Support: "Help Center", "Questions? Contact us", phone, hours, address.
- "Download the Alder Finance Plus App" (App Shelf / Play Market badges as placeholders); "Follow us" (Photogram, Friendbook, Linkedup).
- "Terms of Use | Summary of Credit Terms | Cardmember Agreements | Rewards Terms & Conditions | Privacy | Legal".
- "Must be 18 years old (19 in NE and AL) to apply. Not available in all states."; "NMLS #5550123"; "CA Collection Agency License #55501-00"; issuer text; "THIS IS A LOAN SOLICITATION ONLY…"; "© 2026 Alder Finance Plus Finance, Inc."; numbered "Disclosures" (credit-score factors; initial limit $300–$3,000; automatic credit-limit review; rewards terms apply).

## §12 Credit Cards view
Title "Alder Finance Plus Credit Cards | Alder Finance Plus Orbitcard® & Cashback Plus". H1 "Get access to credit today"; text "See if you prequalify. It's quick, easy, and won't affect your credit score."; photo placeholder of a person holding a card and a phone. The three cards with the same prices, then "Get started in three easy steps" ("Check if you prequalify", "Complete your application", "Get quick access to credit"), "Built for everyday spending" (in-store/online shopping, grocery, gas, bill payments), "Security you can trust" (fraud protection, instant card lock, secure app access, Orbitcard® network protection), FAQ (7, same topics), final CTA "Get access to credit today" / "Get a decision in as little as 2 minutes".

## §13 Credit Building view
Title "Credit Building | Alder Finance Plus Secured Orbitcard® & Credit Account". H1 "No credit or low credit?"; text "Build or rebuild your credit. Options start with payments as low as $5 per month. Find your path forward with Alder Finance Plus."; badge "No credit check needed to see if you qualify". Products: Credit Account and Secured Orbitcard®. "Find your credit-building match". "How Alder Finance Plus Credit Account works" with tabs "Credit Account" / "Secured Orbitcard®" and steps "Get started with a $5 payment", "Establish Alder Finance Plus tradeline", "Build or rebuild credit". "Building a better credit score": payment history, amounts owed, length of credit history, credit mix, new credit. FAQ (7; recorded wordings: "What is the Alder Finance Plus Credit Account?", "What does it cost?", "What happens if I miss a payment?"; answers not opened). Final CTA "Start building your credit today".

## §14 About view
Title "About Alder Finance Plus | Alder Finance Plus". H1 "We know you're more than your credit score" above a photo placeholder of a couple on a sofa, caption "It's time to be Alder Finance Plus.". "What makes Alder Finance Plus different"; "Our mission — We help as many people as possible get access to credit to create a better financial future."; "We see you" (Establishing credit / Rebuilding credit / Taking credit); "Our commitment to you" (No surprises / Respect / Access / Control); "Alder Finance Plus by Brightline Lending"; final CTA "Create your financial future". No prices.

## §15 Mobile App view
Title "Alder Finance Plus Mobile App | See More, Do More". H1 "See more, do more in the app"; app badges; two phone screenshot placeholders. "Everything you need at your fingertips" (digital card, connect bank via Linkbridge, build credit with on-time payments, shortcuts); "Stay in control. Every step of the way." (track progress, real-time alerts, never miss a payment); "Manage your account securely" (instant card lock, biometric login, 24/7 protection, paperless statements); "Pay your way from the app". Screenshot amounts "$151.89" and "$1,000.00" are app mock-up figures, labelled as such.

## §16 Help Center view
Title "Help Center | Alder Finance Plus Orbitcard®". H1 "Need help? Get answers here." "Select a category" with 14 pills: Applying, Account Info, Alder Finance Plus Mobile App, Your Card, Credit Limit Increases, Rewards, Credit Protection, Credit Score Monitoring, Credit Reporting, Secured Card, Credit Account, Closing Your Account, Communications & Security, Other. A long accordion list (examples: "How can I contact Alder Finance Plus for assistance or inquiries?", "Can I get a cash advance on my Alder Finance Plus Orbitcard®?", "What is the APR on the Alder Finance Plus secured card?"); answers not opened. No search, no form.

## §17 Summary of Credit Terms view
H1 "Summary of Credit Terms". Four links only: "Alder Finance Plus Orbitcard®", "Alder Finance Plus Cashback Plus Orbitcard®", "Alder Finance Plus Secured Orbitcard®", "Alder Finance Plus Revolving Credit Account". Only the first was opened (page 1): Purchase APR "35.99%"; Annual Fee "$0, $39, $59, $75, $75 1st Year, $99 annually thereafter (billed $8.25 per month) or $75 1st Year, $123 annually thereafter (billed $10.25 per month)"; Late Fee "Up to $41" in the table, with text stating up to $30 for the first late payment and up to $41 for a second within six consecutive billing cycles (show both); "This credit card is not eligible for Balance Transfers or Cash Advances"; minimum payment is the greater of $25 or 2% of the new balance plus interest, fees, over-limit and past-due amounts. The other three carry the note "not verified — PDF was not opened during observation".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| V1 | "Products" dropdown opens | click "Products" | verified | not recorded |
| V2 | Home FAQ accordion open/close | click item | verified | toggle icon 0.2 s ease |
| V3 | Credit Cards FAQ accordion | click item | verified | not recorded |
| V4 | Credit Building FAQ accordion | click item | verified | not recorded |
| V5 | "How it works" tabs switch panel | click tab | verified | not recorded |
| V6 | Help Center accordion | click question | verified | not recorded |
| B1 | Sections appearing on scroll | scroll | not observed, not built as animation | n/a |
| B2 | Hover on links, buttons, cards | hover | not tested; button transition 0.15 s ease from CSS | 0.15 s |
| B3 | Prequalify / Respond to Offer flow | click | not opened | n/a |
| B4 | Help Center category pills | click | behaviour not observed | n/a |
| X1 | Loader, video, cookie banner, carousel, pop-up, form | — | not on the site | — |

## Responsive
Only desktop (1919×998) was observed. Use the measured breakpoints: under 1024 px the hero stacks and side padding becomes 40 px; under 768 px cards go to one column, padding 16 px, and the nav collapses to a menu button.

## What Does Not Exist
A Pricing page, a separate Contact page, a loader, a cookie banner, pop-ups, any form, any video, a Careers job listing, the prequalification flow, a Help Center search box, testimonial carousel controls.

## Build
One `index.html` with inline CSS and JS; hash routes `#/`, `#/credit-cards`, `#/credit-building`, `#/about`, `#/mobile-app`, `#/help`, `#/soct`. No external resources, generic font stacks, CSS placeholders for all imagery.

## Verify
- The four product cards show the exact prices and APRs above, all in "$" with no "USD".
- The Products dropdown holds only "Credit Cards" and "Credit Building".
- Every FAQ and Help Center accordion opens to the honest "not verified" note, never an invented answer.
- All seven views are reachable from the header or footer.
