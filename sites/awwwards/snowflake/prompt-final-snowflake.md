# Northstack Group — AI Data Cloud Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds large enterprise SaaS marketing sites: white card-based layouts, huge bold uppercase headings, a bright blue accent, tabbed customer stories and a dense navy footer.

## Goal
Build a 1:1 replica of the Northstack Group site (fictional, https://northstackgroup.example): an AI data cloud platform. One `index.html` with the home page and a Pricing view (opened from "Pricing", with a way back). English copy verbatim; lines marked "summarised" may be written as short faithful sentences.

## Rules
- Copy text verbatim where quoted. Customer figures are results, not prices. Do not invent any dollar or credit prices.
- Colour and type in words only: white page; near-black headings; bright sky-blue accent for links, solid buttons and the second H1 line; pale blue-grey bands and hero grid; dark navy footer; black top banner. Headings: bold sans, many in full capitals; body: regular sans; small uppercase eyebrows. Generic font stacks, invented hex values.
- Customer logos are plain text only. Images are labelled CSS placeholders.
- No cookie dialog (only "Cookie Settings" in the footer), no loader. No `<video>`, no external resources. Forms do not submit.

---

# Replica Specification

## §1 Identity
Northstack Group, AI Data Cloud (SaaS). Desktop observed at 1919×998.

## §2 Top banner and header
Black banner: "Expedition. Free, on-demand. | Technical tracks for practitioners, outcomes for leaders." "Watch now", close X. Sticky white header: blue logo; nav "Product", "Solutions", "Why Northstack Group", "Resources", "Developers" (with dropdown arrows, never opened), "Pricing"; globe, Search, "SIGN IN", outline "CONTACT SALES", solid blue pill "START FOR FREE".

## §3 Hero
Grid background. Pill "NEW Product announcements from Expedition 26". H1 "The Agentic Enterprise / Runs on Northstack Group" (line 2 blue). Summarised sub-copy: trusted AI for the enterprise; every agent grounded in governed data, taking user-controlled action, on the model and cloud of choice. Buttons "WHY Northstack Group" (solid) and "START FOR FREE" (outline). Right: large blue mark in a white rounded box inside a dashed "Governed estate" box with labels "ROLE: FINANCE ANALYST", "MODEL: Balanced", "BUDGET: 45% used", "TOOL: CoCo Desktop", "RBAC", linked by thin blue lines. Round "Pause animation" button bottom right.

## §4 Watch on-demand
"WATCH ON-DEMAND — Expedition: Build with AI. Lead the enterprise." Blue mountain card "EXPEDITION". Button "WATCH NOW".

## §5 Platform
"PLATFORM — SIMPLIFY ENTERPRISE DATA AND AI". Buttons "WHY Northstack Group", "VIEW PRICING"; dashboard placeholder "Kernel Agents". Columns: "EASY — Bring your data and AI strategies to life"; "CONNECTED — Connect your business ecosystem"; "TRUSTED — Achieve universal business continuity".

## §6 New ebook
"NEW EBOOK — Turn your AI investment into revenue proof", "DOWNLOAD NOW".

## §7 The AI Data Cloud
"THE AI DATA CLOUD — STREAMLINE YOUR ARCHITECTURE. SMASH DATA SILOS." Six cards: Platform, Data Engineering, Analytics, AI, Applications & Collaboration, Transactions. Then "Fully managed service", "Universal security & governance", "Cross-cloud ecosystem"; "Northstack Group COCO" ("DISCOVER Northstack Group COCO"); "Northstack Group COWORK" ("EXPLORE Northstack Group COWORK").

## §8 Logo strip (text)
Medivane, DashDrop, Metro Health & Hospitals, Harbor Music Group, TelNova, Eastern Remit, Pennock, Sievers, Pizza Shack.

## §9 Customers (tabs)
"CUSTOMERS — LEADING COMPANIES LEAD WITH Northstack Group", "VIEW CUSTOMERS". Tabs:
- Over Shield — "Data Built to Perform", "30x More visibility into product margins", "14K+ Employees with access to conversational AI".
- Nova Norden — "Nova Unifies 900TB of Data to Power Self-Service Insights for 40,000 Users", "900 TB", "40K Active users".
- Allied Rentals — "Allied Rentals Equips 1,600+ Locations with Trusted Answers in Real Time", "1600+ Locations".
- Staybook — "Staybook.example Accelerates Travel Innovation with Kernel AI", "31M Travel listings", "175K Different travel destinations".
- Eastbay Bank — "Eastbay Bank Delivers Customer Experiences 5x Faster…", "5x Faster deployment", "~300% Customer activity uplift in select campaigns".

## §10 Amplify impact
"AMPLIFY IMPACT — THE Northstack Group ECOSYSTEM": Partner Network, Developer Community, Core Concepts.

## §11 Resources and news (tabs FEATURED / NEWS / EVENTS / WEBINARS)
Featured: "Understanding the Agentic Enterprise Era…", "The Startup Challenge 2027", "Raising the Quality of Insights in Agentic Analytics". Events: "Northstack Group World Tour | A global event series" (August - October 2026, Global); "Northstack Group Summit 27" (June 7-10, 2027, San Francisco); "Expedition: Build faster. Work smarter." (On-demand, Virtual). Webinars: "Northstack Group AI Pulse: Latest Features & Releases", "What it really takes to run AI agents in production", "Inside the Modern Marketing Data Stack".

## §12 Closing CTA, newsletter, footer
Blue band "WHERE DATA DOES MORE", "START FOR FREE", "WATCH A DEMO". Newsletter "Subscribe to our monthly newsletter — Stay up to date on Northstack Group's latest products, expert insights and resources—right in your inbox!" fields Email, Company, Country, checkbox, "SUBSCRIBE NOW". Navy footer columns Product, Support, Industries, Company, Learn; "© 2026 Northstack Group Inc. All Rights Reserved", Privacy Policy, Site Terms, Communication Preferences, Cookie Settings, Do Not Share My Personal Information, Legal.

## §13 Pricing view
"Northstack Group PRICING", consumption-based model. Tabs "PRICING OPTIONS / OVERVIEW / COST OPTIMIZATION / PRICING CALCULATOR"; empty dropdowns PLATFORM and REGION. Editions: Standard ("An entry-level, introductory offering providing access to core functionality."), Enterprise "MOST POPULAR" ("Most popular and addresses the needs of high-growth, large-scale customers."), Business Critical (highly regulated industries), Virtual Private Northstack Group ("TALK TO SALES"). Then "OPTIMIZED STORAGE", "A FULLY MANAGED PRODUCT DELIVERS SIMPLICITY AND BETTER TCO", "OVER 7,200 BRANDS MOBILIZE THEIR DATA WITH Northstack Group", "MIGRATE TO THE AI DATA CLOUD".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero diagram | Animated lines/labels, pausable | Verified (pause button seen) | not recorded; use 4 s loop |
| 2 | Click | Customer tabs | Switch story | Verified | use 0.3 s fade |
| 3 | Click | Resource tabs | Switch list | Verified | use 0.3 s fade |
| 4 | Hover | Nav dropdowns | Not opened | Not observed | — |

## Responsive
Desktop only observed. Under 1024px cards stack to one column and the nav collapses to logo plus "START FOR FREE".

## What Does Not Exist
Cookie dialog, loader, autoplay video, any explicit prices.

## Build
One `index.html`, inline CSS/JS. Tabs with buttons and `aria-selected`; hero pause toggles `animation-play-state`; hash view #pricing. `prefers-reduced-motion` stops the hero animation.

## Verify
- Hero, customer figures, events and pricing edition copy verbatim; no prices.
- Tabs switch; pause works; Pricing view opens and returns.
- No `<video>`, no external requests, no cookie dialog.
