# Beacon Wealth — Mortgage Lender (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Beacon Wealth mortgage site (https://beaconwealth.example), a US home-loan and home-equity lender, with its homepage and blog page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim, including the typo "verfied" and the missing space in "FICOand".
2. Keep truncated card and story texts truncated (ending in "…").
3. The hero badge stays static (no rotation was observed).
4. The chat widget is not built.
5. No cookie banner, forms or sign-in. Generic font stacks only.

---

# Replica Specification

## §1 Identity
- Name: Beacon Wealth. English. Mortgage / home equity services (buy, refinance, HELOC, HECM).

## §2 Palette
- Pale mint background (#dcffd3), dark purple serif headlines and buttons (#4d1d6a), bright green house shape and coins (#37ce8e), pastel aqua / pink / blue cards. Dark purple footer with a giant pale-green wordmark.

## §3 Typography
- Large serif display (H1 80px, marquee 120px), plain sans body. Radius tokens .5em / 2em / 3em. Button height 3em.

## §4 Homepage sections (in order)
1. Header: "Beacon Wealth"; nav "Buy", "Refinance", "Home Equity", "Resources", "Calculators"; buttons "Apply", "Today's Rates".
2. Hero: H1 "Mortgages on your terms!", "Unlock homeownership with low rates and zero junk fees.", "Today's rates →", round badge "Equal Housing Opportunity • Get Approved with Beacon Wealth •", green house shape.
3. Four product cards: "Tap your equity", "Refinance on time", "Smart prepayments", "Backup retirement", each with bullets, a button and truncated small print.
4. Marquee "Save money with Beacon Wealth" with a row of green coins; line "Apply in 15 minutes • Get approved in 24 hours • Close in 15 days".
5. "Economy Rates, First Class Service" / "Don't pay sticker price for your mortgage" / "Optimized options for every situation" / "Get approved in 1-day" / "Get Approved"; lender tiles "EQM", "Orbit Pro", "newcrest", "PENNYLANE".
6. "Every home has a story": Marisol (Houston, Texas), Tava and Cal, Ron and Melia, Casey Linden - Realtor; "5-Star Review".
7. "Apply Today": "Same Day Preapproval" vs "Underwritten Approvals"; "Close in 15 days"; "Contract-to-Close Timeline" days 1–15.
8. Four CTA cards: "See Today's Rates", "Get Pre-approved", "Home Equity", "Boost Credit".
9. Footer: loan lists (Standard, Affordable, Investor, Resources incl. "Blog"), "NMLS 0000000", "100 Example Rd, Fairview, ST 00000", "Terms and Conditions", "Privacy Policy", "Design: Studio Fernway", giant wordmark.

## §5 Blog view
- "The beaconblog.", "Featured", "PMI: What it is, when it ends, and how to remove it", "September 12, 2025", "By Beacon Wealth", "Read article", "Categories": "First-time homebuyers", "Home Equity", "Refinancing", "Extra Payments". Opened from the footer "Blog" link.

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Marquee text and coins drift left | Time | Verified | speed 20, linear loop |
| 2 | Hero badge rotation | Time | Not verified (static in observation; code says 12s linear) | not recorded |
| 3 | Chat widget appears | Load | Not verified | not built |
| 4 | Footer link underline | Hover | Not verified | instant |
- Tokens: 0.5s / 0.75s cubic-bezier(.3,1,.3,1); bounce cubic-bezier(.5,1.5,.5,1).

## Responsive
- Desktop observed. Breakpoints 991 / 767 / 479 px; cards collapse to 2 then 1 column.

## What Does Not Exist
- No cookie banner, modal, form submission or sign-in; chat widget not replicated.

## Build
- One self-contained index.html with inline CSS/JS, homepage and blog views, CSS marquee. Honour prefers-reduced-motion.

## Verify
- Check strings, truncations, typos kept, marquee moves left, Blog link swaps views, nothing extra added.
