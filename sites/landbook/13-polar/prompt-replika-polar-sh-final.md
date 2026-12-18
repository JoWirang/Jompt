# RelayFlow Systems — Billing SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds flat black-and-white SaaS landing pages exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the RelayFlow Systems homepage (relayflowsystems.example), a fictional billing platform for AI companies: checkout, subscriptions, meters and taxes. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>`.

## Rules
- Copy text verbatim; keep prices and percentages exactly ("5% + 50¢ per transaction", "$20 /mo").
- Strict grayscale: #131313, #767676, #343434, #525252, #9A9A9A, #BBBBBB, #D7D7D7 on white, with black blocks. No accent colour.
- One plain tight grotesque sans throughout; small grey uppercase labels. Generic font stacks only.
- Logos are fictional wordmarks rendered as text. Dashboard numbers are simulated illustration, not live data.
- Do not invent feature descriptions, testimonial names or tier features that were not recorded.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
RelayFlow Systems — SaaS billing platform. Gallery tags: Big Footer, Black & White, Finance, Tech, Sans Serif. English only, no dark toggle, no loader.

## §2 Header
Left wordmark "RelayFlow Systems". Menu: Products, Customers, Pricing, Docs, Company. Right: "Log in" and a black button "Create account".

## §3 Hero (white)
"Billing platform for the intelligence era."
"Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra, and software."
Buttons "Start building" and "Read the docs"; below: "No credit card required".

## §4 Dashboard preview card
Label "Dashboard"; figures "$1,000,000 / $1,000,000 / $1,000,000"; table "Subscriptions" with rows "Max", "Pro", "Team". Live-ticking figures: "Next charge" $20,931.17 drifting up, "Inference cost" $7,109.98 drifting as a random walk; 9.22B tokens, $18,442.05 revenue, 61% gross margin stay fixed. A code card "Lumenta in production" types `events.ingest({ name: 'ai.tokens', value: 1204 })` with a block cursor ▍, then deletes and retypes.

## §5 Logo row
Opalis, Corebrane, Vertexa, Basewell, Prismic Labs, LinkChain, Emberscan, Lineward, Raymark, Drawboard, Notewell, Zipline Apps.

## §6 Sell anything
"Sell anything. Price it however you want." — "Subscriptions, Meters, One-time payments, Usage-based billing" — "Pricing that scales with you."

## §7 Features carousel
Six cards: "Checkout", "Subscriptions", "Meters", "Taxes", "Global payments", "Analytics". "Previous features" / "Next features" buttons slide the row one card per click.

## §7B Built for scale
"Built for scale." — "Global scale, reliability, and security — now available for everyone." Stats: "99.99% uptime", "150+ countries", "135+ currencies", "40+ payment methods".

## §7C Get paid anywhere
"Get paid anywhere." — "Accept payments from anywhere in the world."

## §7D Testimonials
Partial quote "RelayFlow Systems is the easiest way to monetize AI agents." Names and roles were not recorded; show placeholders.

## §7E Pricing
"Pricing" — "Start free. Pay as you grow."
- Starter — Free — 5% + 50¢ per transaction
- Pro — $20 /mo — 3.8% + 40¢ per transaction
- Growth — $100 /mo — 3.6% + 35¢ per transaction
- Scale — $400 /mo — 3.4% + 30¢ per transaction
- Startup — Free for 12 months — For early-stage startups.

## §7F CTA and footer
"The easiest path to revenue." Buttons "Start building" / "Talk to sales". Black footer, columns Products, Company, Resources, Legal, social icons, "© 2025 RelayFlow Systems Software Inc."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Dashboard ticking | continuous | Next charge and inference cost drift (random walk) | Verified |
| 2 | Code typewriter | in view, loop | Types, pauses, deletes, retypes with ▍ cursor | Verified |
| 3 | Features carousel | click | Slides one card per click | Verified |
| 4 | Header buttons | click | Plain links; dropdown not verified | Verified |
| 5 | Scroll reveal | scroll | None captured | Not observed |

## Responsive
Desktop observed. Under 900px stack hero, pricing tiers and footer columns into one column.

## What Does Not Exist
No loader, no accent colour, no cookie banner, no video, audio, map or 3D, no dark toggle, no invented testimonial names or tier features.

## Build
One `index.html`; JS for ticking figures, typewriter and carousel buttons only.

## Verify
- Only grayscale colours; pricing figures exactly as listed.
- Carousel moves one card per click; typewriter loops; ticking figures drift both ways.
- No external requests.
