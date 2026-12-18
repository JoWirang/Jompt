# Metrik Systems — AI Waste Management SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold, all-caps B2B SaaS landing pages: white canvas, black grotesque type, one hard red accent and flat, thin-bordered cards.

## Goal
Build a 1:1 replica of the Metrik Systems site (https://metriksystems.example), fictional AI software that acts as "asset managers for your waste". One `index.html` with hash views: Home, Pricing (`#/pricing`), About (`#/about`), Contact (`#/contact`) and a custom 404 (`#/blog`, `#/careers` and any unknown route). Home title: "AI Waste Management Software for Cost Savings | Metrik Systems".

## Rules
- Copy text verbatim, including capitals and the "$" written after numbers ("0$ / month HT").
- Do not add plans, billing toggles, team bios, cookie banners, loaders or extra sections.
- Photos and dashboards become labelled CSS/SVG panels; client logos become labelled placeholders.
- Testimonial quotes were truncated in observation: show them as recorded, ending in "…".
- Respect `prefers-reduced-motion`. Do not invent unobserved behaviour.

---

# Replica Specification

## §1 Identity
- Palette (visual estimates): background #FFFFFF, ink #111111, secondary #666666, accent red #E63329 (token #FF3316), dividers #E5E5E5, panels #F2F2F2, dark #1B0401.
- Type: grotesque sans (stand-in "Grotesk Sans") bold capitals for H1 and headings; regular sans body; small capital labels in a mono stack. H1 clamp 44px → 68px.
- Layout: container max 1440px, sticky one-row header, big vertical spacing, thin dividers, near-zero radius, no shadows.

## §2 Header (all views)
- Logo "Metrik Systems"; nav "Solutions" (dropdown, unverified), "Pricing", "About"; buttons "Book a demo call" (dark dashed outline) and "Login" (red).

## §3 Home — Hero
- Label "FREE 30 DAYS TRIAL"; H1 "Trash is" / "cash".
- "Metrik Systems AUDITS YOUR BINS AND INVOICES TO IDENTIFY SAVINGS, OVERCHARGES AND RECYCLABLE MATERIALS —" and "UPLOAD ONE WASTE INVOICE. SEE WHAT YOU COULD SAVE."; button "Book a call"; "SCROLL DOWN TO DISCOVER".
- Hero image panel: excavator lifting scrap metal among e-waste piles.

## §4 Home — Trust and benefits
- "THEY TRUST US" logo strip (static, labelled placeholders such as Aerolis Industries, Voltera).
- "HOW Metrik Systems HELPS YOU TURN TRASH INTO CASH." Chips: EHS, PURCHASING, FINANCE, SUSTAINABILITY. Phrases: No spreadsheets, Auto-review invoices, Monitor managers, Flag overcharges, Cut Costs, Stop Overcharging, Track Contracts, Real Recyclable Prices, Best Recyclable Prices, Waste into Revenue, Cut Reporting Costs, Faster ESG Reporting, Track Resources, Zero-Waste Ops, Supplier/Product WasteScore.
- Dashboard panels: donut "24.05% breakdown of waste category as other plastics"; invoice "current cost $58,650.21, ideal cost $39,4…"; chart "Waste Invoice 2025"; carbon "footprint before at 44.16 tCO2eq, footprint after…".

## §5 Home — Workflow steps
- "Metrik Systems DOESN’T CHANGE OPERATIONS, WE BUILD ON EXISTING WORKFLOWS"
- 01 SCAN — UPLOAD YOUR LAST WASTE MANAGEMENT INVOICE. UPLOAD YOUR CONTRACT. WE FIND ON AVERAGE 10 OPTIMIZATIONS IN LESS THAN 1 MINUTE.
- 02 ANALYSE — UPLOAD A COUPLE OF PICTURES OF YOUR MOST COMMON WASTE STREAMS. WE ASSESS THE QUALITY OF YOUR MATERIALS.
- 03 MONETIZE — USE OUR AI AGENT TO FIND WHO IS READY TO OFFER YOU THE BEST PRICE.

## §6 Home — Pricing cards
- "THE BEST INVESTMENT YOU WILL MAKE THIS YEAR", button "SIGN UP".
- FREE IMPACT ASSESSMENT — 10-DAYS ACCESS — 0$ / month HT — YOU TEST IT. YOU SEE HOW MUCH VALUE YOU CAN UNLOCK FROM YOUR WASTE. WE DEBRIEF.
- WASTE-TO-VALUE — STARTS AT 2000$ / month HT — WE SCAN YOUR WASTE, YOU CASH IN.

## §7 Home — Effect, testimonials, CTA
- "THE Metrik Systems EFFECT": "IN UNDER A YEAR, WE UNCOVER HIDDEN SAVINGS, BOOST REVENUE FROM RECYCLABLES, AND ELIMINATE THE MANUAL TASKS SLOWING YOUR TEAMS DOWN. MORE REVENUE, LOWER COSTS, ZERO WASTED TIME. THAT’S THE Metrik Systems EFFECT."
- Static stats: "+ 100 000 $ IN REVENUES FROM SELLING RECYCLABLE MATERIALS"; "30% SAVED ON YOUR WASTE MANAGEMENT CONTRACT"; "200 HOURS PER WEEK SAVED IN USELESS EXCEL SHEET AND REGULATORY REPORTING".
- "THEY TRUST US" manual carousel (4 slides, "Click to see next", dots "Go to slide 1–4", no autoplay): CLEMENT — INDUSTRIAL MAINTENANCE MANAGER AT AEROLIS INDUSTRIES; BASILE — PROJECT MANAGER — VOLTERA; JEAN-LUC — PRESIDENT — SYVAL ("30% OF OUR MIXED WASTE CONSISTED OF PLASTIC…"); ROSALIE — DIRECTOR OF OPERATIONS — NORVANE.
- CTA "TURN WASTE INTO OPPORTUNITY. HACK THE FLOW. JOIN Metrik Systems." + "AT Metrik Systems, WE TURN DISCARDED MATERIALS INTO NEW POSSIBILITIES. WE COMBINE CUTTING-EDGE AI AND HANDS-ON WASTE EXPERTISE TO TURN YOUR WASTE INTO MEASURABLE, COMPLIANT VALUE."; buttons "Try it for free", "Book a call".

## §8 Footer (all views)
- "©MetrikSystems2025", "BACK TO THE TOP"; SOLUTIONS (AI inspection, Material identification, Monitor your Waste Management Contract, Automated, Clean, Compliant Data, ROI); ABOUT US (About, Pricing); RESOURCES (Linkedin); PLUS (Contact, Terms and conditions); "Metrik Systems NEWSLETTER" field "Enter your Email to subscribe" + red arrow button; "EN / FR"; giant "Metrik Systems" wordmark.

## §9 Pricing, About, Contact, 404
- Pricing: eyebrow "PRICING", H1 "We are asset managers for your waste.", buttons "Get my estimate", "Security & data"; "ONE SIMPLE RULE: 5% OF THE WASTE UNDER MANAGEMENT" + "We charge 5% of the total waste under management. No per-transaction fee, no per-user fee, no hidden extras."; "WHAT OUR CLIENTS PAY ON AVERAGE — On average, our clients pay €24,000 / $24,000 per year."; WHAT IS INCLUDED (5 bullets); table FROM LIABILITY TO ASSET (P&L: Cost of disposal → Savings and revenue from materials; Data: Spreadsheets, scattered invoices → Clean, compliant, shared data; End of life: Landfill, incineration → Reuse, recycling, resale); FAQ (3 Q&As); "WHAT IS YOUR WASTE WORTH?" + "Book a call".
- About: H1 "WE ARE WASTIVISTS", "TRASH IS THE NEXT BUSINESS REVOLUTION", "THIS IS NOT ABOUT ‘GREEN IS GOOD’. THIS IS ABOUT COMMON SENSE.", "YOU SAY TRASH. WE SAY CASH.", same EFFECT stats, closing "READY TO TURN YOUR WASTE INTO AN ASSET?" + "Try it for free", "Book a call".
- Contact: H1 "CONTACT US"; static booking panel "Metrik Systems - 1x1 with Nico Bramel", November 2026 calendar (26 selected; 27 and 30 available), "Meeting duration — 20 mins", times "7:15 pm", "7:30 pm"; note that it is a 26 Nov 2026 snapshot. No form.
- 404: H1 "THIS PAGE DRIFTED INTO THE WASTE STREAM. TRY ANOTHER ROUTE.", button "Back to the home", giant "404".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Testimonial slide change | "Click to see next" / dots | Next or chosen slide | not recorded |
| 2 | Sticky header | Scroll | Stays on top | — |
| 3 | Section reveal | Scroll | Fade-up | not recorded |
| 4 | General transitions / partner logo hover | Hover | Colour, filter, opacity | .3s cubic-bezier(.455,.03,.515,.955) |

## Responsive
- Only desktop was observed; CSS breakpoints 991 / 767 / 479px. Stack columns and cards below 767px.

## What Does Not Exist
- No blog, careers list, salaries, team bios, cookie banner, popup, loader, autoplay carousel, animated counters, custom cursor or contact email/phone.

## Build
- Single self-contained `index.html`, inline CSS/JS, generic font stacks, no external resources, no `<video>`.

## Verify
- All views reachable; "$" placement matches; carousel works manually; unknown routes show the 404; reduced motion disables reveals.
