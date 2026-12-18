# OrbitDesk 20 — Fintech Data & AI Platform Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp fintech infrastructure sites: big rounded bold headlines, product-preview cards, count-up statistics, code windows and dark green footers.

## Goal
Build a 1:1 replica of OrbitDesk 20 (https://orbitdesk20.example), a transaction-enrichment data and AI platform. One `index.html` with two views: the long homepage and the About page (opened from the "Company" nav item or the footer "About" link). Observed Thursday 26 Nov 2026 at 1919 × 998.

## Rules
- Copy text verbatim. Truncated copy is written up to its cut point followed by "…" and is never completed.
- Do not change numbers. The only money figure is the sample transaction "$59.99"; there are no prices.
- Add nothing: no extra sections, pop-ups or cookie banner (none exists).
- Stats count up from "0" to their final values when they enter the viewport. The About "STAT / UPTIME" number stays ">0%" (final value unread).
- Carousels show all three cards; arrows are inert. All buttons and links whose click effect was not observed are inert; only "Company"/"About" and the logo switch views.
- Logos are text labels. Note the About logo row spelling: lowercase "strayline" and "Casepa".
- Colours in words: white background, very dark green text, dark green footer/CTA, pale mint highlight; labels in letter-spaced uppercase written directly.

---

# Replica Specification

## §1 Identity
OrbitDesk 20, English fintech/data AI company site, homepage plus About.

## §2 Announcement bar and header
- Bar: "News, Introducing OrbitDesk 20 Predictions".
- Logo "OrbitDesk 20" with a small apostrophe-like mark; menu "Solutions" (dropdown), "Customers", "Company" (dropdown), "Docs"; pale button "Contact sales".

## §3 Hero
- Eyebrow "TRANSACTION DATA, TRANSFORMED"; H1 "The data & AI platform for modern finance".
- "OrbitDesk 20 gives every financial platform the ground truth transaction data to build better experiences — with merchant, category, and geolocation data trusted by the largest banks and fintechs."
- Buttons "Get started", "Book a demo".
- Product preview panel: "MEAT CRATE", "GROCERY", card "•• 0008", "View all transactions", "$59.99".
- Floating data cards: "Cedar Creek Grocery", "Merchant Name: Grocery", "Builtwell Rewards 4x", "Cedar Creek Grocery", and a merchant card with "• Open now".

## §4 Logo row
"Powering teams at": Meridian, Monza Bank, Strayline, Coinpocket, Builtwell, FINSYS, Greenlamp, Mastergrid.

## §5 Introducing
"INTRODUCING" — "Financial institutions process more transactions than ever. OrbitDesk 20 enriches each one in milliseconds." — "OrbitDesk 20 enriches transaction data in real time with intelligence that has long been inaccessible. We provide the merchant name, category, and location…" — link "Contact sales".

## §6 Key stats (count-up)
"99.9%" "COVERAGE OF US & CANADIAN MERCHANTS"; "95%" "PHYSICAL TRANSACTIONS MATCHED WITH AN EXACT GEOLOCATION"; "<40ms" "P99 ENRICHMENT LATENCY"; "1B+" "TRANSACTIONS PROCESSED EVERY MONTH".

## §7 Unlocking value
"Unlocking new value from transaction data" — "Learn more about us".

## §8 Use cases (each "Explore use case")
- "Risk & Authorization" — "Make every authorization smarter" — "Real-time merchant and spend intelligence that catches fraud earlier…"
- "Rewards & Attribution" — "Turn transactions into better rewards"
- "Analytics & AI" — "Build AI on grounded transaction data"
- "User Experience" — "Make every transaction make sense"

## §9 Industries
"Industries" / "Who it's built for"; each "Explore": "Fintechs" — "Go to market in weeks, not quarters."; "Banks" — "Bring a modern card experience to your accountholders."; "AI" — "Ground AI workflows and agents in accurate, structured transaction data."

## §10 Case studies carousel
"Proven across payments" / "Results that speak for themselves"; each "Read case study":
- "OrbitDesk 20 & Meridian" — "Meridian gives founders a real-time view of spend, with real merchant and category detail on every transaction."
- "Builtwell Rewards" — "Builtwell delivers hyper-personalized rewards, powered by transaction data that knows exactly where members spend."
- "Strayline" — "Strayline powers real-time expense visibility with OrbitDesk 20's transaction enrichment."

## §11 Developers
"Build smarter on real transaction data." — "Integrate once to enrich every transaction in your system — or let OrbitDesk 20 do the heavy lifting with a single API call…". Code window "Try it out", tab "PYTHON", payload `"merchant_name": "Cedar Creek Grocery"`, `"category": "grocery"`, `"confidence_score": "0.98"`, `"logo_url": "[generated-placeholder — orbitdesk20.example]"`, then "Response" "200". Links "Explore the Docs", "Get Started".

## §12 Final CTA
"Add intelligence to every layer of your data" — "Contact sales" (dark green panel).

## §13 Footer (dark green)
"USE CASES": Risk & Authorization, Rewards & Attribution, Analytics & AI, User Experience, Predictions. "INDUSTRIES": Fintechs, Banks, AI, Ecosystem Partners. "COMPANY": About, Careers, Security, Resources. "Sign up to our newsletter" with "Email address" field and "Subscribe to newsletter" (inert). "Social": LinkedIn. Legal: "Terms of Service", "Privacy Policy", "MSA", "SLA", "DPA". "© OrbitDesk 20 2026".

## §14 About view
- H1 "OrbitDesk 20 powers the future of finance with accurate, actionable data".
- Dark green panel, H2 "Making transaction data make sense" ("make sense" in pale mint), scrolling JSON transaction column on the right; "Our mission is to turn messy, inconsistent transaction streams into structured intelligence that ban…".
- Logo row: Monza Bank, Civitas, strayline, Coinpocket, Casepa, MERIDIAN.
- Same four stats.
- "Access to transaction data has never been better, but quality has never been worse."
- "Proof from across the payments ecosystem" carousel, each "Read more": "OrbitDesk 20 & Meridian"; "How Builtwell Delivers Hyper-Localized Rewards with Transaction Enrichment and Agentic Workflows"; "FINSYS powers financial infrastructure at global scale with OrbitDesk 20 as essential infrastructure".
- "[SECURITY]" — "OrbitDesk 20 encrypts data at rest and in transit, follows SOC 2 standards, and builds security into every…" — "Learn more about our security measures"; "STAT / UPTIME" ">0%".
- "Backed by forward-thinkers": ACORN, Bloomfield Ventures, Calquette, Z Accelerator, Gradiant Fund, plus one image-only logo (unnamed placeholder).
- "Help build the foundation of modern finance" — "Join our team".

## §8A Motion Table
| No. | Motion / Element | Trigger / Location | Status | Duration / Easing |
| --- | --- | --- | --- | --- |
| 1 | Stats count up from "0" to 99.9% / 95% / <40ms / 1B+ | Enter viewport — homepage stats | Verified | not recorded |
| 2 | Same stats count up | Enter viewport — About | Verified | not recorded |
| 3 | "STAT / UPTIME" caught at ">0%" | Enter viewport — About security block | Verified | not recorded |
| 4 | JSON transaction column scrolls on the right of the H2 | Continuous — About | Verified | not recorded |
| 5 | Carousel arrows, CTAs, dropdowns, explore links, newsletter, read more, join | Click | Not observed (inert) | not recorded |

## Responsive
Only desktop observed. Under 1000px stack grids to one column and hide the centre menu; unverified.

## What Does Not Exist
No pricing, no cookie banner or pop-up, no login, cart or checkout.

## Build
Single self-contained `index.html`, inline CSS/JS, generic sans and monospace stacks. Count-up via IntersectionObserver; JSON column as a CSS keyframe vertical loop. Under `prefers-reduced-motion`, show final numbers and stop the loop.

## Verify
All copy present; views switch; stats reach final values; no external requests.
