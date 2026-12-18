# Strata Treasury — Fintech company profile / landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (interaction design, visual hierarchy, design systems, responsive and accessible web) who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the homepage of Strata Treasury (stratatreasury.example), a fictional B2B "Pay by Bank" / open-banking payments company. One self-contained `index.html` with inline CSS and JS. Payment, Travel and Articles pages exist on the source but their contents were not recorded; do not invent them.

## Rules
- Copy text verbatim. Do not paraphrase, change case, punctuation or numbers: "9,000 merchants" stays "9,000 merchants", "93 $bn" stays "93 $bn", "1-in-4" stays "1-in-4".
- Add nothing: no extra sections, buttons, forms, popups, newsletter, eyebrow labels, tickers or decorative arrows.
- Keep the interaction models: "How it works" is a selector that swaps a phone mockup (not an accordion); Security is an accordion (Data protection open, the other three closed); the industry carousel uses Previous/Next plus a "1/7" counter; the statement is a scroll-linked colour reveal.
- Headlines are bold with tight tracking, not extra-heavy. Generic sans-serif stack only; no font names.
- Split-letter headings and count-ups must animate and end on a readable final state.
- Replace copyrighted photos/video with CSS gradients, shapes or inline SVG of similar composition. No `<video>`, no external assets.
- Respect `prefers-reduced-motion`. Do not redesign.

---

# Replica Specification

## §1 Identity
Brand "Strata Treasury", fintech Pay by Bank, B2B. Light theme only. Published palette: #18191A, #767677, #525252, #313134, #2A374B, #3A5269, #9CC0DA, #6AA2D3, #81A8C9, #0D1726. Live look: white background, bold black headlines, pale mint / pale grey-green and light-blue accents, dark cards, black pill buttons, very large footer. Rounded corners everywhere (hero collage, pills, cards); frosted feature cards.

## §2 Header (sticky, white, one row)
Logo "Strata Treasury" left. Menu: "Products" / "Industries" / "Company" / "Resources" / "Help" (dropdowns, contents unrecorded). Segmented toggle "Business" / "Personal" (pale green pill). Link "Contact sales". Black pill button "Get started". UK flag language picker.

## §3 Hero
Headline: "Smarter Payments with Strata Treasury". Rounded collage of tiles (hands with a laptop, city skyline) plus a dark card and a play button. Dark card: "Across 33 markets" / "We serve over 9,000 merchants" / "Join leading companies…". Play button labelled "We are Strata Treasury" (stand-in only).

## §4 Statement
"We are the Pay by Bank leader…" — words change colour from black to grey one by one as the user scrolls.

## §5 Logo marquee
Looping merchant-logo marquee, 30 items, under "Trusted by the world's most ambitious companies". Use fictional wordmarks (e.g. Farewise, Zarvo, Wisp, Stayhub, Coinlane).

## §6 How it works
Title "How it works". Four-step selector: "Select your bank" / "Authorise" / "Confirm" / "Done". Clicking a step swaps the phone-screen mockup instantly.

## §7 Stats
Black band with a dotted world map, horizontal scroll, count-up on view. Snapshot values: "93 $bn" and "275m transactions". Statistics: annual payments in $ billions; 1-in-4 online consumers in Europe; 90M consumers; +45% purchase frequency; 2× average order value; +14 pts conversion.

## §8 Features
Pale-green section with frosted grey cards over an image; small looping card animations. Card titles unrecorded.

## §9 Industry carousel
7 slides with Previous / Next and counter "1/7". Slide labels (closest approximation): Travel, E-Commerce, Subscription Services, Public Sector, Utilities, Financial Services, Gaming.

## §10 Case-study carousel
Horizontal carousel of case cards: "Travel", "E-Commerce", "Financial services"; "Next slide" shifts one card.

## §11 Security accordion
"Data protection" (expanded), "Compliance", "Incident management", "Testing" (collapsed).

## §12 Latest articles
Three article cards (contents unrecorded; keep as neutral placeholders).

## §13 Dark CTA
"Raise conversion today…".

## §14 Footer
Very large, columns: Products (Payment, Payout, Deposit, Data Services, Recurring Payments, Strata Treasury Azura); Industries (Travel, E-Commerce, Subscription Services, Public Sector, Utilities, Financial Services, Gaming); Company (About Strata Treasury, Careers, Partner Hub, Sustainability, Press, Security & Compliance, Investor Relations, Feedback and Complaints); Resources (Articles, News & More); Help (Merchant Portal, Branding Guidelines, Dev Docs, Status, Checkout Guidelines); Legal (Legal Hub); Personal (Consumer Homepage, Help Center, Trace a Payment). Social icons. "© 2026 Strata Treasury Group AB".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Split-letter heading reveal | load | Letters assemble, end readable |
| 2 | Statement colour reveal | scroll | Word-by-word black to grey |
| 3 | Stats count-up | scroll | Numbers count up on entry |
| 4 | Logo marquee | auto | Continuous loop |
| 5 | How-it-works selector | click | Swaps phone mockup instantly |
| 6 | Industry carousel | click | Previous/Next, counter n/7 |
| 7 | Case carousel | click | Shifts one card |
| 8 | Security accordion | click | Opens/closes instantly |
| 9 | Business/Personal toggle | click | Pill moves |
| 10 | Section fade/slide-in | scroll | Sections ease in |
| 11 | Hover "Get started" / product cards | hover | No visible change |
Durations and easings were not measured; choose natural values.

## Responsive
Observed on desktop only. Stack to one column under 900px; do not invent a mobile menu design beyond a simple collapse.

## What Does Not Exist
No pricing page, no dark mode, no forms, cart, checkout, popups, modals or newsletter signup on the homepage. No preloader. No pagination, "load more" or infinite scroll. No 3D or audio.

## Build
Single `index.html`, sections in the order above, inline CSS/JS, imagery as CSS/SVG, snapshot numbers from 22 Nov 2026.

## Verify
Scroll top to bottom and compare section by section against this spec: order, verbatim copy, interaction models, accordion default state, carousel counter, count-up end values, reduced-motion behaviour.
