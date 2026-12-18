# Traceline Systems — DevTools / SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer with deep experience in UI design, interaction design, visual hierarchy, design systems, responsive web design and accessibility. You rebuild existing websites faithfully; you do not redesign them.

## Goal
Rebuild Traceline Systems (https://tracelinesystems.example) — a DevTools/SaaS product that gives localhost public URLs — so that it matches the live site 1:1 in look, copy, numbers, colours, layout, components, motion and behaviour, without adding, changing or "improving" anything. Deliver one self-contained `index.html` with two hash views: `#/` (homepage) and `#/pricing` (second page "Pricing", reached from the nav and the footer "Pricing" link). Observation: 26 Nov 2026, live browser, desktop 1919 × 998, reloaded twice (UTC+3). Source: the batch-31 inspection report plus a terminal CSS inspection on 27 Nov 2026. Tab title: "Traceline Systems: Public URLs for developers, designers and agents".

## Rules
- Copy text verbatim. Do not paraphrase, shorten, re-case or re-punctuate.
- Do not fix original spelling. Do not change numbers, prices or dates.
- Add nothing: no extra sections, pages, copy, buttons, forms, popups, cookie banners, newsletters, badges, eyebrow labels or decoration not in this specification.
- Do not change the interaction model. FAQ answers stay closed (questions only; the buttons are inert). The billing toggle shows the observed yearly state; switching was not observed, so the toggle buttons are inert. The use-case tabs show all four names; switching was not observed, so the tab buttons are inert. The "For Designers" panel is shown exactly as recorded; the other use-case panels were not observed and are not invented.
- Do not complete the clipped "For Designers" sentence ("…work in progress with your clients.") and do not add sentence breaks to the run-on "Show Your Design The Final Polish Feedback Loops In Real Time For Designers Bring your Framea files to life …" — show it exactly as recorded, with a note that the middle of the sentence was hidden behind the tab row.
- Do not change page architecture, do not move elements, do not change font weights.
- Colours are measured CSS tokens (terminal inspection, §3); do not invent others. Fonts are reported only as families — use generic stacks (sans-serif for body, monospace for the H1 and code snippets).
- Do not write animation durations except the two measured from CSS: the "How Traceline Systems works" panel (3 s per step, 18 s cycle, linear) and the FAQ accordion (200 ms ease-out). Verified behaviours without recorded timing (hero yellow tiles shifting, autoplay feature videos, sticky header) are replicated in behaviour only; their speed is an implementation choice, not an observed value. Feature videos are replaced by descriptive panels with a visible pause control (no real video).
- Show the "FLIX" logo cropped at its left edge as observed; do not invent other brand names as text.
- Record the pricing contradiction on both sides: toggle "Save up to 25%" vs Solo (20% saving) and Pro (25% saving) — do not reconcile.
- Every button or link whose click effect was not observed is inert.

---

# Replica Specification

## §1 Identity
- Site name: Traceline Systems — https://tracelinesystems.example
- Tab title: "Traceline Systems: Public URLs for developers, designers and agents"
- Type: DevTools/SaaS — public URLs for localhost (landing page + Pricing page)
- Observed 26 Nov 2026.

## §2 Site Map
- Multi-page: homepage + "Pricing" page (via nav "Pricing").
- Linked but NOT opened (click effect NOT OBSERVED): "Docs", "Changelog", "Log In", "Start Building", "Download the app", and every footer link — "Product": Download, Traceline Systems Access, Pricing, Changelog, Dashboard; "Resources": Traceline Systems Blog, Free webhook tester, AI code assistant, llms.txt; "Legal": Terms, Privacy, Security, DPA; "Documentation": Quick start, Installation, Public URLs, Custom domains, Local domains, Traceline Systems Access, CLI, AI agents, Troubleshooting; "Alternatives": Grokit alternative, Cloudgate Tunnel alternative, Grokit vs Cloudgate vs Traceline Systems; "Webhooks": Stryde, CodeHub, Shopwell, Twilix, Huddle, Clerky, Superbase, CodeLab, Quadra, OpenMind, Discordia, Resendo, All webhooks.
- No login is needed; no gated page was observed.

## §3 Colour Palette
Described visually: pale cream page background; near-black main text; dark green/black footer and CTA panel; pale green and pale yellow accents (pale yellow tiles over the hero photo); small green check marks; black buttons with white text; code-style snippets in terminal panels.
Measured CSS tokens (terminal, 27 Nov 2026): most frequent `#000` (16×), `#a7e68f` (9×), `#fff`, `#253f30`; accents `#ff6568`, `#e40014`, `#00a544`, `#3080ff`, `#ffd541`.

## §4 Typography
- Large bold headings; the hero uses a very large black heading. H1 is set in a monospace family, `clamp(1.75rem, 1.5rem + 3vw, 3.125rem)` (28–50px), max-width 16ch.
- Smaller body copy; code-style snippets in terminal panels.
- Reported families: Interval Variable (sans) and Cascade Mono (mono), 4 @font-face — build with generic stacks. Weights are not guessed.

## §5 Layout
- One centred content column on pale cream. Containers most often 58ch / 42rem; grids `lg:grid-cols-2`, 2/3 columns; radius 10–12px.
- Header: can-shaped logo and "Traceline Systems™" left; "Docs", "Changelog", "Pricing", "Log In", black "Start Building" button with a small "S" key hint; header stays fixed on scroll.
- Hero: very large black heading, sub-copy, "Start Building" and "Download the app" buttons, the line "Free for local development · No credit card required · 14-day free trial on paid plans", and a large photo of a woman at a laptop on the right, partly covered by pale yellow tiles.
- Footer: "Traceline Systems™" + tagline + social links + 6 link columns + copyright + agency credit.
- No cookie banner or popup. No login required.

## §6 Section Order
Homepage:
1. Header
2. Hero ("Public URLs for localhost.")
3. "TRUSTED BY TEAMS AT" logo row (one logo reads "FLIX", left edge cropped)
4. "Get a Public URL in under 60 seconds" (three steps)
5. "Everything your localhost needs"
6. "Three products. One workflow." (three cards)
7. Six feature blocks: Snapshots, Access control, Built for AI agents, Custom domains, Local domains, Traffic inspection
8. Statement
9. "Built for every workflow" (use-case tabs)
10. "For your team" ("Faster feedback, fewer meetings")
11. "Frequently asked questions" (6 questions, answers closed)
12. "Twelve seats. One bill."
13. Footer
Pricing page: Header → "Pricing" + intro → billing toggle → five plan cards → "Billing questions" (6 questions, closed) → Footer.

## §7 Sections (verbatim copy)
### Hero
- H1: "Public URLs for localhost."
- Sub-copy: "Share your localhost with clients, teammates, and AI agents in seconds. From tunnel to preview link — without exposing your machine."
- Buttons: "Start Building", "Download the app".
- Line: "Free for local development · No credit card required · 14-day free trial on paid plans".
- Photo (replaced by a stand-in panel) partly covered by pale yellow tiles whose positions differ between loads — the photo is revealed through shifting tiles.

### TRUSTED BY TEAMS AT
Logo row, image-only logos; one reads "FLIX" with its left edge cropped by its cell.

### Get a Public URL in under 60 seconds
- Sub-heading: "Your localhost, shareable in three steps."
- "1. Install — Download the app or install the CLI on macOS, Windows or Linux. No config, no YAML, no setup."
- "2. Pick a port — Traceline Systems detects your running apps, or you can choose a port manually — HTTP, TCP, or a local domain."
- "3. Share — Get a stable, public HTTPS URL — ready to share with clients, teammates, and AI agents."
- "How Traceline Systems works" panel animates the three steps in sequence.

### Everything your localhost needs
"Traceline Systems is more than a tunnel — it’s a complete toolkit for sharing work in progress."

### Three products. One workflow.
- "Traceline Systems" — "Public URLs for localhost. Share your work with anyone, anywhere."
- "Traceline Systems Access" — "Early Access" — "Zero-trust access to any local or private service. Secure tunnels for remote teams and AI agents, with no VPN."
- "Snapshots" — "Share a saved copy of your site — without keeping your machine online."

### Feature blocks
- "Snapshots" / "Ship the preview, not the laptop" / "Snapshots let you capture your site at a moment in time — with comments, annotations and version history. Share it with anyone, and keep it online — no running laptop required."
- "Access control" / "Share the link — not your machine" / "Control who sees your work with passwords, secret links and IP rules. Revoke access instantly."
- "Built for AI agents" / "Traceline Systems includes an MCP server, so AI agents can create Public URLs, inspect traffic and test against your local app — automatically."
- "Custom domains" / "Your brand, your URL" / "Connect your own domain and share branded URLs for your clients and your team."
- "Local domains" / "Your localhost has a name" / "Turn localhost:3000 into myapp.local — with automatic HTTPS — and share it with anyone on your network."
- "Traffic inspection" / "See every request, replay any response" / "Every request is logged in real time, with full headers and bodies. Replay requests, inspect responses, and debug with confidence."
- Three of the feature panels are autoplay videos with a pause control (rebuilt as descriptive panels).

### Statement
"Traceline Systems is the fastest way to share your work — without the setup, the cost or the compromise." / "Every request stays local. Nothing leaves your machine unless you choose to share it."

### Built for every workflow
Tabs: "For Developers", "For Designers", "For Agencies", "For AI Agents". The "For Designers" panel is partly hidden: in the screenshot the sentence ends "…work in progress with your clients." with its middle hidden behind the tab row, and the tab row itself shows "For Designers" overlapping the line above; the text extraction follows the heading with the run-on "Show Your Design The Final Polish Feedback Loops In Real Time For Designers Bring your Framea files to life …". Other panels NOT OBSERVED.

### For your team
Heading "For your team" (titled "Faster feedback, fewer meetings" in the text extraction). Body: "Share work in progress with clients, stakeholders and teammates — with comments and version history. Move faster, with fewer meetings and less back-and-forth." Button: "Start Free Trial".

### Frequently asked questions (questions only)
"Is Traceline Systems free?" · "How do I share my localhost?" · "What’s the difference between Traceline Systems and grokit?" · "Is Traceline Systems secure?" · "Can I use a custom domain?" · "Does Traceline Systems work with AI agents?"

### Twelve seats. One bill.
Body: "Twelve seats. One bill. Flat per-seat pricing, no surprises, set up in a minute." Buttons: "Start Free Trial" / "Download". Line: "Free 14-day trial included. No credit card required." Homepage prices: Free "60-minute sessions, 1 GB/month"; Teams "$180/mo" for twelve seats. No other homepage prices.

### Footer
"Traceline Systems™" / "Develop your apps with Public URLs and .local domains". Social: "X/Chirper", "CodeHub", "Skyline", "ViewTube". Six columns as in §2. "© 2023-2026 Traceline Systems™. All rights reserved." "Like how Traceline Systems works? We design and build products for founders. Finch Design Co".

### Pricing page
- "Pricing". Intro: "Start any paid Traceline Systems plan with a 14-day free trial, no credit card required. VAT may apply. Have questions about which plan is right for you? Contact us."
- Toggle: "Pay monthly" / "Pay yearly Save up to 25%" (yearly selected).
- Free — "$0" — "For ephemeral Public URLs and local development" — "Sign Up Free" — "Desktop app + CLI (Mac / Windows / Linux)", "1 live Public URL", "60-min sessions", "1 GB/month", "Snapshots (150 MB)", "Always-on Public URL", "MCP server for AI agents (Agent Code / Codexa / Cursorly)", "Unlimited .local domains", "Automatic HTTPS", "Inspect traffic", "Replay requests".
- Solo — "Black Friday−50%" — "$8 /month, Billed $96 yearly, or $10 monthly" — "For solo developers with one device" — "Buy now: $48 first year" — "Use code BF50 Copy at checkout. Renews at $96/year." — "Start Free Trial" — "Everything in Free, plus: 1 user, 1 device (Mac / Windows / Linux), 5 live Public URLs (HTTPS / TCP), Snapshots (1 GB), Always-on Public URL, with comments, Access control (Password, secret link, IP rules), 2 custom domains, MCP server for AI agents (Agent Code / Codexa / Cursorly), 48h email support."
- Pro — "Black Friday−50%" — "$12 /month, Billed $144 yearly, or $16 monthly" — "For developers with multiple projects and devices" — "Buy now: $72 first year" — "Use code BF50 Copy at checkout. Renews at $144/year." — "Start Free Trial" — "Everything in Free, plus: 1 user, 2 devices, 10 live Public URLs (HTTPS / TCP), Snapshots (2 GB), Always-on Public URL, with comments, Access control (Password, secret link, IP rules), 4 custom domains, MCP server for AI agents (Agent Code / Codexa / Cursorly), 24h email support."
- Teams — "$45 /month, $15 per seat, billed monthly" — "For teams of any size" — "Start Free Trial" — "Everything in Pro, plus: 3 seats included, $15/seat/month, Team-level custom domains, Unlimited team members, Unlimited custom domains, Unlimited Public URLs, Snapshots (10 GB), Always-on Public URL, with comments, Team access policies (One policy shared across many URLs), RBAC and user roles, Oktane SSO + SCIM provisioning, Audit Log, Priority Zumo & email support."
- Lifetime License — "Black Friday −$30" — "No subscription, the license never expires. 1 device, 5 Public URLs, 2 custom domains, 1 year of app updates included." — "$99 /once" — "Buy now: $69" — "Use code LIFETIME69 Copy at checkout."
- Billing questions: "Can I use Traceline Systems without a subscription?" · "How does pricing work for a team?" · "How do I add or remove members and seats?" · "Can we get one invoice for the whole team?" · "Can I switch plans?" · "How is Traceline Systems Access priced?"
- Pricing contradiction (both sides recorded): toggle says "Pay yearly Save up to 25%"; Solo yearly $96 vs monthly $120 is a 20% saving; Pro yearly $144 vs monthly $192 is 25%.

## §8 Components & Interactions
- Fixed header. Pale yellow hero tiles in different positions per load. Three autoplay feature videos with pause controls. "How Traceline Systems works" step animation. Nav "Pricing" opens the Pricing page (observed).
- Tabs, billing toggle, all CTA buttons, FAQ expand/collapse, video pause and footer links: NOT OBSERVED — inert.

## §8A Motion Table

| No. | Motion / Element | Trigger / Location | Status | Duration / Easing |
| --- | --- | --- | --- | --- |
| 1 | Pale yellow tiles over the hero photo shift (different positions on both loads; photo revealed through tiles) | Load — hero | Verified | not recorded |
| 2 | Three autoplay feature videos (each with a pause control) | Scroll — feature section | Verified | not recorded |
| 3 | "How Traceline Systems works" panel animates its three steps in sequence | Scroll — "Get a Public URL in under 60 seconds" | Verified | 3 s per step, 18 s cycle, linear (HowItWorks --trip/--cycle, measured from CSS) |
| 4 | Header stays fixed on scroll | Scroll — header | Verified | not recorded |
| 5 | Nav "Pricing" click → Pricing page | Click — header | Verified | not recorded |
| 6 | Use-case tab switch | Click — "Built for every workflow" | NOT OBSERVED | not recorded |
| 7 | Billing toggle switch | Click — Pricing page | NOT OBSERVED | not recorded |
| 8 | "Start Building" click | Click — header / hero | NOT OBSERVED | not recorded |
| 9 | "Download the app" / "Download" click | Click — hero / "Twelve seats. One bill." | NOT OBSERVED | not recorded |
| 10 | "Log In" click | Click — header | NOT OBSERVED | not recorded |
| 11 | "Sign Up Free" / "Buy now" / "Start Free Trial" click | Click — Pricing / CTA | NOT OBSERVED | not recorded |
| 12 | Homepage FAQ expand/collapse (answers closed by design) | Click — FAQ | NOT OBSERVED | 200 ms ease-out (lc-faq-open, measured from CSS) |
| 13 | "Billing questions" expand/collapse | Click — Pricing page | NOT OBSERVED | 200 ms ease-out (lc-faq-open, measured from CSS) |
| 14 | Feature video pause control click | Click — feature video | NOT OBSERVED | not recorded |
| 15 | Footer link clicks | Click — footer | NOT OBSERVED | not recorded |
| 16 | Any other animation duration on the site | — | NOT OBSERVED | not recorded |

Documented: 5 motions. Not yet observed: 11 motions/elements. Other CSS keyframes without a table row: AgentShowcase blink 1.1s, expand 38s, holo-shift 7s; RequestInspector feed/livePulse/rowflash 24s. Default transition 150 ms; duration classes 200/300/400/700 ms; easings cubic-bezier(.4,0,.2,1), cubic-bezier(.22,1,.36,1), ease-out, ease-in-out, linear. 4 prefers-reduced-motion rules.

## Responsive
Observed only at desktop 1919 × 998. CSS shows breakpoints at 375/500/640/641/680/860 px and many sm:/md:/lg: classes (responsive layouts exist), but tablet/mobile behaviour was NOT observed — a neutral single-column fallback below ~860px is an implementation choice.

## What Does Not Exist
- No cookie banner or popup on either load or while scrolling; no login required; no form, cart or checkout on the replicated pages (no `<form>` tag in the source); no homepage prices beyond Free "60-minute sessions, 1 GB/month" and Teams "$180/mo".
- Open questions: the hidden middle of the "For Designers" sentence; the other three use-case panels; brand names in the logo row beyond the cropped "FLIX"; all click effects; FAQ and billing answers; tablet/mobile behaviour.

## Build
- One self-contained `index.html`, inline CSS/JS, no external assets, no images, no `<video>`/`<audio>`, generic font stacks.
- Hash views `#/` and `#/pricing`; nav "Pricing" and footer "Pricing" switch views; everything else inert.
- Hero photo and feature videos are replaced by descriptive panels; logos by descriptive cells with the cropped "FLIX".
- Honour `prefers-reduced-motion`: stop the tile shift, step cycle and video-panel motion.

## Verify
Open replica and live site side by side and scroll both, view by view. Write a difference report: No. | Page | Section | On the live site | In the replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage to likeness: (1) architecture, typography, interaction model; (2) missing or invented elements; (3) paraphrased copy, "fixed" typos, changed numbers; (4) small details.
