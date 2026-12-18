# SyncHarbor Co — Email Inbox API for AI Agents (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark developer-product landing pages exactly, keeping copy, prices and stats verbatim.

## Goal
Build a 1:1 replica of the SyncHarbor Co homepage — a fictional email-inbox API for AI agents — as ONE self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Tab title: "SyncHarbor Co | Email Inbox API for AI Agents". Language: English.

## Rules
- Copy text, prices and stats verbatim; do not invent FAQ answers or the two missing testimonial attributions.
- Generic font stacks only (sans + monospace).
- Imagery (envelope stack, wireframe globe, logo strip) is CSS/inline SVG.
- Header is not sticky — it scrolls away.
- Motion: only the header scrolling away and the scroll reveal were seen; build a short fade-up on scroll as a neutral choice. No marquee, no rotating globe, no loader.
- No cookie banner (only a "Cookie settings" footer button exists). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Brand "SyncHarbor Co" (syncharborco.example) with a small hat/agent icon.
- Palette: black page (#09090b / #18181b), white text, grey secondary (#70706e), orange accent for "AI agents", the tilted envelope and globe dots; light code panel; white pill primary button, dark pill secondary.
- Type: clean sans; H1 56px desktop / 44px mobile; 12px uppercase eyebrows; mono for code.

## §2 Header
Logo left; "PRODUCT" (dropdown), "USE CASES", "ENTERPRISE", "PRICING", "RESOURCES" (dropdown), "ABOUT"; right dark pill "Docs" and white pill "Start for free →".

## §3 Hero
- H1 "Email inboxes / for AI agents." with "AI agents" orange.
- "SyncHarbor Co is the simplest way to give every agent an inbox. Create an inbox in seconds, let it send and receive emails, and give it a way to prove it owns the address. No DNS. No SPF. No spam filters — just email that works."
- Buttons "Start for free →" and "Get a demo" (play icon). "No credit card required", "$20 FREE CREDIT".
- Light code panel: "$ pip install SyncHarbor Co", `client.inboxes.create()`, prints `inbox.address`.
- Visual: white envelope in front of a tilted orange envelope ("EMAIL FOR AI AGENTS") over a pale wireframe dome with orange dots and labels "{-0.7, 0.2}", "{0.9, -0.4}", "{-0.2, 0.4}".

## §4 Trusted by builders
"Trusted by builders, running in production" — "They're building with SyncHarbor Co today." Logos: Lindale, Seawind, Glueloop, Quickmail, Flow8, LinkChain, crewbot, Blandly, Paragon Labs.

## §5 Build it in minutes, not weeks.
Eyebrow "BUILD THE FIRST TIME"; tabs "Create", "Send", "Receive", "Automate", "Domains"; Create panel with Python code; links "Read the docs", "See examples".

## §6 Email for the agent era
"Email is no longer just for people." Cards: "Human-grade deliverability.", "AgentID: Verified agent identity." ("Prove who your agent is — with a real identity behind every inbox."), "Built-in webhooks & API-first.", "Built for autonomous workflows."

## §7 Security and scale
- "Every inbox ships with enterprise-grade security." — "AgentID for verified senders", "Rate limiting", "Built-in spam filtering", "Real-time alerts".
- "Built for scale." — "From your first inbox to 10,000 — without changing a line of code." Stats: "100k+ Developers building", "500k+ Inboxes created", "10M+ Emails sent monthly", "20M+ Emails delivered monthly", "99.99% uptime", "99.99% Deliverability".

## §8 Comparison table
"The best email API for AI agents. Period." SyncHarbor Co: "<1 min setup time", "$0.001 /message", "20M+ emails /month", "Built-in", "Included". SendBlock / Mailcannon / Repost: "Hours to days", "$0.003–$0.005 /message", "Add-on" / "Not built-in". Note: based on self-reported vendor pricing.

## §9 Compliance and AI Reply
- "Enterprise-grade security, minus the red tape." (eyebrow "SECURITY & COMPLIANCE"): SOC 2 Type II, GDPR ready, Data encryption, SSO / SAML, Audit logs, 99.99% uptime SLA; "Learn more about security".
- "AI that answers like you." (eyebrow "AGENT REPLIES"): incoming "The launch is tomorrow — are we ready?", draft "Yes, we're ready for the launch tomorrow. The team has been working hard and we're excited to share it with you."; "See AI Reply in action".

## §10 Case studies and testimonials
- "See it in action." — "10x developer output" (Lindale), "60% faster response times" (Quickmail), "95% reduction in email handling time" (Seawind, 50,000+ emails daily); "Read case study".
- "Loved by teams building with AI." — "SyncHarbor Co is the missing piece for AI agents. We went from idea to production in a day." — Flora Crivelli, Founder & CEO, Lindale; two more quotes with attribution not captured.

## §11 FAQ, pricing, final CTA
- FAQ (closed): "What is SyncHarbor Co?", "How is SyncHarbor Co different from SendBlock or Mailcannon?", "Do I need to set up DNS?", "Can I use my own domain?", "What is AgentID?", "Is there a free tier?".
- "Simple, usage-based pricing that scales with you.": Free $0; Developer $20/mo ("Most popular"); Startup $200/mo; Business $1,000/mo; Enterprise $500/mo. Usage "$0.001 /message", "$0.002 /GB"; overage "$0.0025 /message", "$0.0025 /GB".
- Final CTA "Your agents deserve real email." — "Give every agent its own inbox. Start building in minutes." — "Start for free →", "Get a demo", "No credit card required", "$20 free credit".

## §12 Footer
Logo + one-line description; social X, LinkedIn, GitHub, Discord, Seed Accelerator; columns PRODUCT / RESOURCES / COMPANY / SUPPORT; newsletter "Subscribe to our weekly newsletter" (Email address + Subscribe); "© 2026 SyncHarbor Co, INC. ALL RIGHTS RESERVED."; "PRIVACY POLICY", "TERMS OF SERVICE", "SOC 2", "SUBPROCESSORS", "COPYRIGHT POLICY", "Cookie settings".

## §8A Motion Table
| # | Movement | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Header scrolls away | Scroll | Verified (not sticky) | — |
| 2 | Section reveal | Scroll | Seen, type unclear | hero word reveal 700ms/1000ms, 60ms stagger (CSS) |
| 3 | Globe/envelope motion | Load | Not observed (static) | — |
| 4 | Logo marquee | Load | Not observed (keyframes 16s/32s exist) | — |
| 5 | Tabs, FAQ accordion, calculator | Click | Not tested | accordion 0.2s ease-out |
| 6 | Loader / spinner | — | Does not exist | — |

## Responsive
Breakpoints 640/768/1024px; grids collapse to one column, H1 44px on mobile.

## What Does Not Exist
No sticky header, no cookie banner, no loader, no autoplay video, no expanded FAQ answers.

## Build
One `index.html`; small IntersectionObserver for the fade-up; links are `#`.

## Verify
All prices and stats verbatim; header not sticky; no external requests; reduced motion shows content without animation.
