# Pebble Craft 80 — Commerce Web Agency Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer experienced with dark, retro-leaning interactive agency sites. You rebuild faithfully and never redesign.

## Goal
Rebuild the Pebble Craft 80 homepage (pebblecraft80.example), a Storefronta store agency, 1:1: floating pill header over a full-bleed dark hero, store-URL checker, services strip, selected work, pricing calculator, contact blocks and footer.

## Rules
- Copy text verbatim, including prices and day counts.
- Keep the three floating pills in the header (black / white / black); never turn them into a plain bar.
- Hero imagery is a stand-in: a dark gym scene with a basketball player, drawn with gradients.
- Uncaptured copy (sub-text, calculator logic details, contact block contents) stays minimal and neutral; do not invent claims.
- No loader, cookie banner or newsletter popup.

---

# Replica Specification

## §1 Identity
Pebble Craft 80 — agency for Storefronta stores and web builds. Style: minimal, retro, interactive; colour: dark, gradient. Country/currency picker: United States / USD or Europe / EUR.

## §2 Header (floating pills over the hero)
- Left black pill: "Pebble Craft 80 / US".
- Centre white pill: Work / Services / Apps / About / Features / Stack / Skills / Research / search.
- Right black pill: "Talk to Marco" with a small round portrait.

## §3 Hero
Full-bleed dark photo/video of a basketball player in a gym (~#1A1A1A to #2A2A2A). Large white sans headline, verbatim: "Storefronta stores that sell, and keep selling."

## §4 Store-URL checker
Input placeholder "paste your store url" and a black button "Check my store for free".

## §5 Services strip
Title "Everything a site needs, nothing it doesn't". Technology list: Storefronta, Siteflow, Next.js, Clarity CMS, Paystream, Basekit.

## §6 Selected Work
Video cards: "Harlow Associates — +77% search impressions"; "Lumen Strata — 3.5x sales"; "Ilsa Moravec". More cases listed in the footer: The Outpost Agency, KOVA.

## §7 Pricing calculator
Three packages: Launch — $11,500 — 14 days; Grow — $17,000 — 21 days; Scale — $21,500 — 28 days. Button "Book intro call". An interactive product-count/package picker selects a package.

## §8 Contact blocks and footer
- Three blocks: "Send your link", "Book 15 min", "Write one line".
- Footer groups: What we do (All services, Build a new store, Take over a store, Run it after launch, Custom systems, Add-ons, Method); Work (All work, Harlow Associates, Lumen Strata, Ilsa Moravec, The Outpost Agency, KOVA); Company (About, Partners, Contact, Features, Stack, Skills, Research, Journal, Pebble Craft 80 OS); Legal (Security, Privacy Policy, Terms, Legal notice); Social (Picturegram, Linkline, Portfolionet, Pinboardly, Codehub).
- "Marco", "Northport / Southbay", "100 Harbor Ave, Southbay", "© 2026".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Hero ambient drift | load | Slow gradient movement standing in for the gym video |
| 2 | Pill hover | hover | Nav items get a subtle fill |
| 3 | Work cards | hover | Card lifts slightly and the stat brightens |
| 4 | Pricing picker | click / range | Selecting a product count highlights Launch, Grow or Scale |
| 5 | Section reveal | scroll | Sections fade up on entering view |

## Responsive
Below 900px the centre pill scrolls horizontally, work and pricing cards stack to one column.

## What Does Not Exist
No dark/light toggle, maps, audio or 3D. No login. No invented testimonials.

## Build
One self-contained HTML file, inline CSS/JS, gradients instead of photos and video, generic font stacks, prefers-reduced-motion respected.

## Verify
Check header pills, hero headline, checker, strip list, three work cards, three price tiers with days, contact blocks and footer groups against this spec; report differences ordered by severity.
