# Driftless Group — AI Engineering-Coordination SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, precise SaaS landing pages: black backgrounds, pale off-white type, bright-blue accents, small blue typewriter-style capital labels and rounded dashboard panels.

## Goal
Build a 1:1 replica of the Driftless Group site (fictional AI platform that keeps engineering teams aligned). One `index.html` holds two views: the home page and the Pricing page, reached through the header link "Pricing" (hash route `#/pricing`; the wordmark returns home). English copy verbatim.

## Rules
- Copy all text verbatim, including capitalisation ("Proudly Built By Operators In the USA", "For a Partnership").
- The hero heading "Stay a Team" uses very wide letter-spacing (page text reads "S t a y  a  T e a m"). Each letter fades in from left to right: 2000 ms, cubic-bezier(0.16, 1, 0.3, 1), +30 ms delay per letter (measured).
- The ROI percentage runs a scramble/count animation when scrolled into view and settles at "100%" (it was caught at ":92%" mid-animation). The random string seen mid-scramble is an animation artefact, never copy: generate random characters, then settle.
- Two prices on the Pricing page contradict each other and both stay: the Startup card says "$0 / month platform fee with limited-time code BUILDTOGETHER", while the closing offer says the "$200 monthly platform fee is waived for good" with that code.
- FAQ "A few more answers." shows questions only; answers stay collapsed and are never written.
- Colours in words: black background, pale off-white text, bright blue accents and progress bars, blue small-caps typewriter labels, dark grey dashboard panel, outline buttons. Fonts: a clean sans for headings and body, a monospace for labels. Generic stacks only.
- Every click whose effect was never observed ("Book a Demo", "Watch the film", other nav items, "Get started", "Copy code", footer links) is a dead link/button.
- No cookie banner, pop-up, login, form, cart or checkout. No prices on the home page. Inline CSS and JS only, no external resources. Honour `prefers-reduced-motion` (letters and ROI show their final state at once).

---

# Replica Specification

## §1 Identity
- Site: Driftless Group. Tab titles: home "Driftless Group"; Pricing "Plans & pricing | Driftless Group".
- Type: SaaS — AI-based engineering coordination platform (landing page + Pricing).

## §2 Header (both views, sticky)
Round striped mark + wordmark "Driftless Group". Nav separated by small dots: "How It Works", "Features", "Personas", "Pricing", "Resources". Outline button "Book a Demo".

## §3 Hero
- Heading "Stay a Team" (huge pale letters, wide tracking, letter-by-letter fade-in).
- Sub-copy: "Driftless Group keeps your team aligned as AI accelerates how you build. One platform that turns scattered work into shared direction, so AI speeds up delivery instead of scattering it."
- Buttons "Book a Demo" and "Watch the film".
- Large dark dashboard panel below: "TPM agent", "Planning a sprint", "Sprint 24" with "18" on its right, "Current week 4 of 6", "Feature prioritisation is taking longer than expected.", "Current objective: 3.11/5".

## §4 How it works
"01 — Ask" / "Ask a question in plain language"; "02 — Answer" / "Get an answer from your whole codebase, not just one file"; "03 — Act" / "Let Driftless Group plan, execute and verify the change"; "04 — Align" / "Stay aligned across teams, repos and releases".

## §5 Features (four cards)
- "AI code review" — "Driftless Group reviews every change before it ships, catching bugs and security issues early."
- "Knowledge graph" — "Driftless Group builds a living map of your codebase, so answers are grounded in how your system actually works."
- "Agent mode" — "Driftless Group plans, executes and verifies multi-step changes across your repos."
- "Security" — "Driftless Group finds vulnerabilities and secrets before they reach production."

## §6 Personas (four cards)
- "For engineering leaders" — "See what your team is building, where it’s stuck, and what to do next."
- "For developers" — "Ship faster with an AI that knows your codebase."
- "For platform teams" — "Keep standards, security and architecture consistent across every repo."
- "For CTOs" — "Get a clear view of engineering health, risk and delivery."

## §7 Coordination layer
Heading "The coordination layer for engineering". Body: "Driftless Group is the coordination layer for engineering teams. It connects your code, your docs and your people, so AI can move fast without breaking alignment."

## §8 ROI
Label "ROI DELIVERED ON DAY ONE". Three settled rows, each with a blue progress bar and a percentage that counts to "100%":
- "6-FIGURE PROGRAM AUTOMATIONS, DEPLOYED ON DAY ONE"
- "HOURS/WEEK COORDINATION TIME SAVED"
- "DAY ONE NO SETUP, NO INTEGRATION WORK"

## §9 Case studies, integrations, closing
- "Case studies" / "Real teams, real results" / "See how engineering teams use Driftless Group to ship faster and stay aligned."
- "Integrations" / "Works with your stack" / "Driftless Group integrates with the tools you already use — Codehive, Mergeyard, Chatterly, Ticketry, Taskline and more."
- "Move faster, stay aligned." / button "Book a Demo".

## §10 Footer (home)
"© 2026 Driftless Group. All rights reserved." Column "Coordination": "01 How It Works", "02 Why Driftless Group", "03 Use Cases", "04 Security"; links "Privacy Policy", "Terms of Use", "Resources". "Proudly Built By Operators In the USA". "For a Partnership hello@driftlessgroup.example".

## §11 Pricing view
- Eyebrow "PRICING / BUILT TO SCALE"; heading "Plans & pricing"; intro "One platform fee. A price per seat. AI usage credit included with both."
- STARTUP — "Startup" — "For teams with up to 50 annual code contributors." — "$0 / month platform fee with limited-time code BUILDTOGETHER" — "+ $45 per seat / month" — items "$45 of AI usage credit per seat, every cycle", "$100 of workspace credit for organization-wide work", "Knowledge graph on Driftless Group’s shared infrastructure", "Unlimited TPM Agent on every program", "Usage beyond your seat credit is billed with the next cycle." — button "Get started" — label "LIMITED-TIME OFFER".
- GROWTH — "Growth" — "For teams with up to 200 annual code contributors." — "$1,500 / month platform fee" — "+ $55 per seat / month" — items "$55 of AI usage credit per seat, every cycle", "$1,200 of workspace credit for organization-wide work", "Dedicated knowledge graph instance for your organization", "Unlimited TPM Agent on every program", "Usage beyond your seat credit is billed with the next cycle." — button "Get started" — label "MOST POPULAR".
- ENTERPRISE — "Enterprise" — "For organizations of any size, with terms built around you." — "Custom" — "Custom platform fee based on the size of your company’s memory" — "+ Tiered usage fees per Tier 1 program" — items "Unlimited seats", "Dedicated knowledge graph instance", "Billing designed around how your organization works", "Flexible payments and billing schedules", "Working sessions with Driftless Group to tailor your setup as you grow", "Program overage, if your agreement includes it, is billed with the next cycle." — button "Book a Demo".
- Control note: "You stay in control. Overage applies only when an admin enables over-budget spending and is billed with the next cycle. Otherwise, AI work pauses when your credit runs out."
- "EVERY PLAN INCLUDES": "Team-aligning programs" — "Shared goals, milestones, decisions and risks per initiative. Open questions caught and resolved in real time."; "Automated reports" — "Scheduled reports, live widgets and Chatterly digests. Context-aware, with follow-ups on anything unclear."; "Work analytics" — "R&D analysis for tax credits, team efficiency and company-wide trends for leadership."; "Seamless integrations" — "Connect once. One knowledge graph across every tool."; "Driftless Group anywhere via MCP" — "Full Driftless Group in any MCP-ready tool, from AI assistants to office apps."; "Desktop application" — "Local meeting recording. No bots on calls, private by design."
- "A few more answers." (collapsed): "What counts as an annual code contributor?", "Can I switch between plans?", "How does Enterprise bill programs?", "Will I be charged overage without knowing?", "What happens if I cancel?"
- Closing offer: "LIMITED-TIME OFFER" — "Use code BUILDTOGETHER on the Startup plan and the $200 monthly platform fee is waived for good. You only pay for seats." — button "Copy code".
- Footer line: "Built for the next generation of engineering teams. Where human expertise defines direction and AI accelerates execution."

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero heading absent at first paint, appears after a pause | load | verified | 2000 ms cubic-bezier(0.16, 1, 0.3, 1), +30 ms per letter |
| 2 | Hero letters fade in left to right (caught reading "Stay a Tea") | reload | verified | same as row 1 |
| 3 | Section headings fade in on entering the viewport | scroll | verified | not recorded (stand-in 0.6 s) |
| 4 | ROI scramble/count, caught at ":92%" on the way to "100%" | scroll | verified | not recorded (stand-in 1.4 s) |
| 5 | Nav "Pricing" opens the Pricing view | click | verified | not recorded |
| 6–13 | "Book a Demo", "Watch the film", other nav items, "Get started", Enterprise "Book a Demo", "Copy code", FAQ expand, footer links | click | not observed | not recorded |
| 14 | Any other animation duration | — | not observed | not recorded |

## Responsive
Observed at 1919 × 998 desktop only. Under 900 px, collapse card grids to one column and hide the dotted nav.

## What Does Not Exist
Cookie banner, pop-up, login, forms, cart, checkout, home-page prices, open FAQ answers, the scramble artefact as copy.

## Build
One `index.html`, inline CSS and JS, hash routing for Pricing, no external resources, generic font stacks.

## Verify
- Hero letters stagger by 30 ms over 2 s; ROI settles at 100% and never shows the artefact string.
- Both the "$0" Startup card and the "$200 monthly … waived" offer are present.
- FAQ shows five questions and no answers.
