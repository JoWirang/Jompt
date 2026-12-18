# OrbitDesk Two — Design System Platform SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds SaaS landing pages 1:1: a pale-cream page with a thin header, a huge black centred headline, black and red (coral) pill buttons, a large pale product screenshot with a floating white card, a scrolling logo row, alternating cream and black sections, testimonial cards and a rounded black CTA card.

## Goal
Build a 1:1 replica of the OrbitDesk Two homepage, a fictional design system platform for teams and AI agents. One self-contained `index.html`. English copy verbatim.

## Rules
1. Copy text verbatim; truncated lines stay truncated.
2. No prices: plan prices were not captured; do not invent any.
3. Palette: cream #F3F2ED / #EAE7DF, black #000 / #1A1A1A, dark grey #2C2C2C / #333433, grey #757675, coral red accent, mint #00CBA0 accent. Generic sans for headings and body, monospace for small labels.
4. No external resources, `<video>` or `<img>`; product screenshots and illustrations as CSS/SVG blocks.
5. Respect `prefers-reduced-motion` (stop the logo row).
6. Dev labels seen in screenshots ("h-76", "gap-32", "p-180") are render artefacts — do not build them.

---

# Replica Specification

## §1 Identity
"OrbitDesk Two" — "The design system platform for teams and AI agents". SaaS, English, desktop observed 29 Nov 2026. Source also has a Pricing page (not built). No loader.

## §2 Header (pale cream)
Black wordmark "OrbitDesk Two" with a small red mark; nav "Product", "Pricing", "Customers", "Resources", "Log in"; black pill "Create account" and red pill "Book a demo".

## §3 Hero (centred)
H1 "The design system platform for teams and AI agents". Sub "Connect your design system to the AI agents and tools your team already uses." Buttons "Create account" (black) and "Book a demo" (red). Lines "No credit card required" and "4.9/5 on review sites". Large pale product screenshot with a floating white card over its bottom edge.

## §4 Logo row
"Featured in" + scrolling grey logos (25s linear infinite, pauses on hover): "STRIDEX", "Rydo", "UNISKY", "Searchly", "parcelo", "NETCORE", "cloudmark", "Bigmart", "UNISKY", "voxafone", "THE SUMMIT FACE", "Voyago Group", "STRIDEX", "Rydo", "STREAMFLIX".

## §5 Single source of truth
"OrbitDesk Two centralizes everything in one place—with context". "Search, reuse, and build with components that stay consistent across design, docs, and" (truncated). Wide dark panel with white cards: "AI documentation" — "OrbitDesk Two AI writes, maintains, and updates documentation as your system changes."; "MCP server" — "Your components, tokens, and documentation—available to AI agents and tools with up-to-date context." Link "Explore Documentation".

## §6 Integrations (black)
"Connect your design system to the AI agents and tools your teams already use". "Docs, tools, and agents—connected and using the same context." Many small coloured integration tiles. "Connect your stack to MCP", "Learn more".

## §7 Governance / AI
"Adoption tracking" — "Prove the impact of your design system and accelerate its use across your products." "Governance" — "Give every team clarity on what's ready to use and when, with releases, reviews, and approvals." "Learn more". "AI assistant" — "Get instant answers about your components and guidelines—right where you work." "Explore AI".

## §8 Why teams choose OrbitDesk Two (cream, three columns with small coloured illustrations)
"Your source of truth, in context" — "Everything in one place—components, tokens, guidelines, and code—with the context of how and when to use them." "Built for adoption" — "OrbitDesk Two brings design and dev together, so teams can find, use, and ship with confidence." "Made for the age of AI" — "Connect AI tools and agents to your design system through MCP, and let them generate on-brand work with real components." Link "See all features".

## §9 Black three columns
"A single source of truth" — "For your design system, at every stage of the product lifecycle." "Design" — "Centralize tokens, components, and guidelines in one place." "Adopt" — "Get teams up to speed and make adoption measurable." "Governance" — "Give every team clarity on what's ready to use and when."

## §10 Testimonials
"Teams around the world trust OrbitDesk Two" — "Trusted by companies of all sizes to help their teams move faster and ship with confidence." — "See customer stories". Cards (each "Read story"):
- "Our developers used to build off of outdated or non-existent designs, resulting in designs that were wildly different and took much longer to build." / "With OrbitDesk Two, we now have a single source of truth. We can quickly reference component specs and see exactly how something should be built and interact." — Bren Maddox, Group Manager of Design Systems, Harbourview Group.
- "OrbitDesk Two is a wonderful platform for people looking to easily set up design systems, for teams to share the work, with the flexibility to adapt to our evolving needs." / "OrbitDesk Two is our design system platform of choice, and I highly recommend it for its intuitive and clear interface." — Ana Velloso, Product Design Lead, Stridex.
- "OrbitDesk Two allowed us to easily build a comprehensive styleguide and share it with our dev team. We love it!" / "We now use OrbitDesk Two for our design system. It's very easy to use, and we can easily share it with our team." — Dani C., Senior Product Designer, Voyago Group.

## §11 CTA card (rounded black)
"Get teams and agents building from your design system" — white "Start for free", red "Book a demo".

## §12 Footer (pale cream)
"Back to Home". "Sign up to the latest updates", checkbox "Sign me up to OrbitDesk Two's marketing updates*", "Subscribe to newsletter". Columns — "Platform": Single Source of Truth, Design Context for AI Agents, Governance, Enterprise Platform; "Features": Documentation, Design Tokens, OrbitDesk Two AI, Integrations, MCP, API, Adoption Analytics; "Company": About, Pricing, Case Studies, Showcase, Careers; "Resources": Blog, Reports and Ebooks, Learning Hub, Webinars, Podcast, Agent Readiness Checker, MCP Use Cases, Maturity Model Assessment, ROI Calculator, Converge; "Support": Contact Us, Help Center, Accessibility, Trust Center, OrbitDesk Two 101. Bottom: "Terms & Conditions", "Privacy Policy", "© OrbitDesk Two 2025. All rights reserved.", "Connect with us".

## §13 Cookie strip (dark, bottom)
"We use cookies to improve OrbitDesk Two's site. Some cookies are necessary for the site to function properly, others help to personalise your experience, including advertising and analytics. To learn more, see our policy." Buttons "Reject all", "Allow all" (hide it). Does not cover main content.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Logo row | auto | translateX 0 → -50%, pauses on hover | 25s linear infinite |
| 2 | Section reveal | scroll | opacity/translate in | not recorded (default .15s on source) |
| 3 | "Create account" hover | hover | small red corner appears; background to #2C2C2C | .3s ease-in-out; active scale .975 |
| 4 | "Pricing" hover | hover | no visible change | — |

## Responsive
Only desktop observed. Breakpoints 640/768/1024/1280px; columns stack under 768px.

## What Does Not Exist
No loader, no prices on the homepage, no video, no sticky header (it scrolls away).

## Build
One `index.html`, inline CSS and JS, no external URLs, links "#".

## Verify
All copy present in order; logo row moves and pauses on hover; cookie strip hides on click; no external requests.
