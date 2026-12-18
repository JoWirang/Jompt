# Lumen Craft 91 — Working-Capital Fintech Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds fintech landing pages exactly as observed, copying text verbatim and inventing nothing.

## Goal
Build a 1:1 replica of Lumen Craft 91 (lumencraft91.example), a fictional provider of working capital for tour operators. One `index.html` with the homepage; the nav routes (Pricing, About, Blog, Contact, Careers) show the same blank white page, as observed.

## Rules
- Copy text verbatim; headings and stats exactly as listed.
- Only headings, H3 titles and stats were recorded; do not invent body paragraphs under them.
- The video becomes a labelled panel (dark blue poster, logo, orange play button, "Sign up and discover how much credit you have available"); no video element.
- The source shows a "Loading Lumen Craft 91" spinner overlay on load and reload; keep it brief (about 0.8s) and skip it under `prefers-reduced-motion`.
- No email, address, phone, testimonials or cookie banner.
- White background, dark blue text (#0a2540), orange accent (#f97316). Generic sans-serif stack. Three-column grids on desktop, one column at 900px and below.

---

# Replica Specification

## §1 Identity
Name "Lumen Craft 91"; site type: fintech landing (working capital for tour operators). Observed 29 Nov 2026. Sub-pages are persistently blank white.

## §2 Header
Logo "Lumen Craft 91"; nav "Pricing", "About", "Blog", "Contact", "Careers", "Sign In"; orange button "Get Started".

## §3 Hero
H1 "Working Capital for Tour Operators"; "Get paid before the trip even begins."; "No credit card required • No obligations • Results in 60 seconds"; "Trusted by 300+ tour operators across Europe".

## §4 The Travel Payments Cycle
H2 "The Travel Payments Cycle"; H3 "Collect", "Operate", "Deliver". Stats "60 seconds", "95% Approval rate", "€2.4M+ Funded to tour operators", "1-3 days to funding".

## §5 How It Works
H2 "How It Works"; steps "Connect Your Business", "Get an Instant Credit Assessment", "Unlock Instant Funding". (On the source this area was briefly blank before appearing.)

## §6 Designed for tour operators
H2 "Designed for tour operators"; H3 "Flexible Repayment", "No Collateral Required", "Grow Without Limits"; fourth carousel card as plain text "Zero Fees & No Hidden Costs".

## §7 See Lumen Craft 91 in Action
H2 "See Lumen Craft 91 in Action"; labelled video panel as described in Rules.

## §8 Built for the Way Tour Operators Work
H2 "Built for the Way Tour Operators Work"; H3 "Tour Operator Dashboard", "Funding History", "Payments".

## §9 Banks Say No. Lumen Craft 91 Says Yes.
Two columns: H3 "Banks" and H3 "Lumen Craft 91".

## §10 The Lumen Craft 91 Growth Cycle
H3 "Instant funding" → "Pay Suppliers" → "Earn Revenue" → "Repay".

## §11 Why Tour Operators Choose Lumen Craft 91
Stats "$0 Hidden fees", "Up to €250k", "Up to 5 years" (label "repayment terms"); line "Zero Fees. Full Transparency."

## §12 Closing and footer
H2 "See How Lumen Craft 91 Powers Your Business" (H3 "Tour Operator Dashboard", "Funding History", "Payments"); H2 "Stop Waiting on Payments. Start Growing." with "Get Started". Footer "© 2026 Lumen Craft 91 Ventures S.L.", "Privacy Policy", "Terms of Use", "Registration QR".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Default transition | 0.15s | ease | Verified |
| 2 | Duration classes | 0.1 / 0.15 / 0.2 / 0.3s | — | Verified |
| 3 | Pulse | 2s infinite | cubic-bezier(.4,0,.6,1) | Verified |
| 4 | Spin (loading spinner) | 1s infinite | linear | Verified |
| 5 | "Loading Lumen Craft 91" overlay duration | not recorded | not recorded | Not yet observed |
| 6 | "How It Works" late appearance | not recorded | not recorded | Not yet observed |

## Responsive
Breakpoints 640/768/1024px; three columns collapse to one at 900px and below.

## What Does Not Exist
Testimonials, contact details, pricing tables, real sub-page content, cookie banner, playable video.

## Build
One self-contained `index.html`; inline CSS/JS; spinner overlay; hash routes for the blank sub-pages; no external requests.

## Verify
- All headings and stats match §2–§12; sub-page routes show a blank white page.
- Spinner disappears after load; nothing moves under reduced motion.
- No external URLs or media tags.
