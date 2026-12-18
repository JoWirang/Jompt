# Beacon Labs 20 — Fintech Cross-Border Payments Infrastructure Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, scroll-driven fintech marketing sites exactly as observed, without inventing content.

## Goal
Build a 1:1 replica of the Beacon Labs 20 homepage (beaconlabs20.example), a fictional B2B fintech offering "The OS for cross-border payments": modular payout APIs, stablecoins and virtual accounts. One self-contained `index.html`. Full detail, sub-pages and the measured CSS values are in `spesifikasi-fin.md`.

## Rules
- Copy text verbatim. Do not add pages, prices, statistics or testimonials. No pricing page exists (404).
- All photos (classical-statue imagery, temple, globe) become labelled CSS-gradient or inline-SVG panels; no `<img>`, `<video>` or `<audio>`.
- Write real unicode characters. Write the currency literal "USD" in the build descriptively as "US dollar" where it stands alone.
- Do not invent the unverified new-system heading, FAQ answers, API steps 2–4 or the other testimonials.
- Only motions marked verified in §8A move; respect `prefers-reduced-motion`. Generic font stacks only.

---

# Replica Specification

## §1 Identity
- Name "Beacon Labs 20"; tab title "beaconlabs20.example — Cross-border payments infrastructure & payouts API". English.
- Palette (visual estimates): black hero (#0A0A0A) with faint hex-code texture; gold/beige accent (#C6B07D, light #D5C9AC, shade #9A8354); cream (#F5F0E6) and white light sections; teal industry cards (#275460 / #438091).

## §2 Announcement Bar and Header
- Beige bar (first load only, scrolls away): "Beacon Labs 20 has raised 20M seed round Read the announcement" ("Read the announcement" underlined).
- Sticky header, logo "Beacon Labs 20" centred in cream; left "Products ⌄", "Industries ⌄", "Coverage", "Docs"; right "Company", "Stories", "Merch", "Get in touch", dotted-outline button "Book a demo".

## §3 Hero
- H1 "Global money movement"; sub-copy "The OS for cross-border payments. One network. Direct connections. No middlemen."; buttons "Book a demo" and "Explore the docs". Black area with faint hex codes; intro reveals text slowly.

## §4 Old vs New System (scroll-driven globe)
- "The old system", route "US -> UK -> Germany -> UAE -> India" under a grey globe showing the Americas.
- Old stats: "Time to settle / 3-5 days", "Cost of each transfer / 3-5%", "Intermediaries involved / 5-10", "Availability / Business hours only".
- On scroll the globe turns gold (Europe/Africa) and stats change to: "Time to settle / <60 min", "Cost of each transfer / 0.01-0.3%", "Availability / 24/7/365", "Intermediaries involved / Direct". The new-system heading was not legible — do not invent it.

## §5 The Building Blocks
- Eyebrow "The building blocks"; heading "Modular APIs designed to compose." Six stone-tile link cards with arrow:
  - "Pay In" — "Collect funds globally via bank transfers, wires, and stablecoins. Pay-ins settle directly into virtual accounts or wallets with real-time visibility."
  - "Pay Out" — "Send payouts to bank accounts and local rails in 30+ countries. Bulk payouts, automated workflows, and stablecoin-to-fiat off-ramps."
  - "Crypto Payments" — "Accept crypto payments directly from major exchanges. No wallets to manage, no manual transfers."
  - "Virtual Accounts" — "Issue multi-currency virtual accounts for collections and treasury. Available in USD, AED, EUR, and INR with flexible structures."
  - "Named USD SWIFT" — "Receive and send international USD wires through SWIFT accounts in your entity's name, for cleaner reconciliation and counterparty trust."
  - "Wallets" — "Launch fiat and stablecoin wallets via API or white-labeled app, with built-in compliance and transaction controls."

## §6 Industries
- Heading "Built for platforms moving billions." (no body copy). Six staggered two-column statue-art cards on teal/gold: "Fintech", "Payments & PSP", "Luxury", "Gaming", "Payroll", "Import/Export".

## §7 Developer / API
- Eyebrow "Ship payouts in a weekend"; heading "Quote it, send it, watch it settle."
- Dark code panel, default step "1 API": `curl --request POST --url https://beaconlabs20.example --header 'Content-Type: …'` with `$BL20_CLIENT_ID` / `$BL20_CLIENT_SECRET`, and JSON `"access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`, `"access_token_ttl": "2026-09-23 15:30:00+00"`, `"refresh_token_ttl": "2026-09-29 15:30:00+00"`, `"current_time": "2026-09-22 15:30:00+00"`. Step buttons "1 API", "2 Quotes", "3 Payouts", "4 Webhooks" (only step 1 shown).

## §8 Licensing
- Heading "Banked. Regulated. Ready." Copy "Beacon Labs 20 holds licenses and banking partnerships in 30+ countries, so money moves through regulated rails, not workarounds."
- Cards: "USA" — "Bank sponsorship"; "UAE" — "Payment services provider"; "India" — "Payment services provider"; "Pakistan" — "PSO / PSP"; "Canada" — "Money services business"; "Philippines" — "Operator of payment systems".

## §9 Coverage
- Heading "30+ countries. 40+ currencies. New corridors in days."; link "Explore coverage".
- Looping currency ticker (code + name), as seen: AED United Arab Emirates Dirham, THB Thai Baht, IDR Indonesian Rupiah, PHP Philippine Peso, KHR Cambodian Riel, VND Vietnamese Dong, INR Indian Rupee, BDT Bangladeshi Taka, MYR Malaysian Ringgit, SGD Singapore Dollar, BRL Brazilian Real, NGN Nigerian Naira, KES Kenyan Shilling, GBP British Pound, EUR Euro, USD US Dollar, CAD Canadian Dollar, AUD Australian Dollar, JPY Japanese Yen.

## §10 Testimonial
- "Beacon Labs 20 is the missing piece. We connect to every major exchange, but what our institutional clients actually need is fiat. Beacon Labs 20 gives us exactly that — a single API, direct connections, and the fastest settlement we've seen." — "Rami Okafor, CEO" (Weave). Portrait: statue bust with gold glasses.
- Customer buttons: "Weave" (selected, dark), "Kitesave", "Infinity Loop", "Lumora Pay" (grey).

## §11 FAQ
- "Frequently asked questions" — 14 collapsed rows with "+": "What is Beacon Labs 20?", "How is Beacon Labs 20 different from traditional banking or payment providers?", "What can I build with Beacon Labs 20?", "How fast are payouts?", "What countries and currencies do you support?", "Do I need licenses to use Beacon Labs 20?", "How does compliance work?", "How does integration work?", "Can I create accounts or wallets for my users?", "Is this only for crypto companies?", "How much does it cost?", "Is Beacon Labs 20 safe to use?", "Why use stablecoins for payments?", "What kind of support do you provide?". Answers not seen.

## §12 Closing CTA and Footer
- "Let the money flow." over a classical temple image; links "Get in touch" (chat icon) and "Explore the docs".
- Footer repeats "Let the money flow."; columns "Products": "Pay In", "Pay Out", "Virtual Accounts", "Named USD SWIFT", "Wallets", "Crypto Payments"; "Industries": "Fintech", "Payments & PSP", "Luxury", "Gaming", "Payroll", "Import/Export"; "About": "Stories", "Merch", "Company", "Get in touch", "Book a demo", "Chat on the app".
- Contact "hello@beaconlabs20.example" (copy button); social "Social 1", "Social 2", "Social 3".
- Bottom: "© 2026 beaconlabs20.example", "Terms & Conditions", "Privacy Policy", "Licenses". No postal address or phone.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Sticky header; announcement bar scrolls away | scroll | verified | backdrop 0.3s, nav-link 0.3s |
| 2 | Globe rotates grey → gold, stats old → new | scroll | verified | scroll-linked |
| 3 | Heading fade-in / scramble on load | load | verified | intro draw 1.1–1.2s, rise 0.8s, fade 0.4–1s |
| 4 | Announcement bar briefly shows hex string "5B6 D6B 126046 747 5AC2 92AE1 Read the announcement"; glint 7s + sheen 9s | load | verified | 7s / 9s ease-in-out infinite |
| 5 | Currency ticker loops | automatic/scroll | verified | not timed |
| 6 | API code panel shows step 1 by default | load | verified | — |
| 7 | FAQ accordion | click | not verified (static) | — |
| 8 | API steps 2–4 | click | not verified | — |
| 9 | Other testimonial buttons | click | not verified | — |
| 10 | Products / Industries dropdowns | click | not verified | 0.3s cubic-bezier(.16,1,.3,1) |
| 11–13 | Loader, cookie dialog, pop-up | load | do not exist | — |

## Responsive
Only desktop observed. Measured breakpoints 780 / 1024px: stack grids to one column below 780px, two columns below 1024px.

## What Does Not Exist
- No pricing, contact or careers pages (404: "Page not found", "404", "The page you’re looking for doesn’t exist or has been moved.", "Go home", "Go back"). No prices anywhere.
- No body copy under "Built for platforms moving billions." No loader, cookie banner or modal. No footer address or phone.
- Sub-pages /company and /stories are documented in the spec file and not built here.

## Build
One `index.html`, inline CSS and JS, inline-SVG globe and gradient art, scroll-driven globe swap via JS, CSS ticker, intro fade.

## Verify
- Copy verbatim; no invented headings, answers or prices.
- No external requests; reduced motion freezes ticker, glint and intro.
