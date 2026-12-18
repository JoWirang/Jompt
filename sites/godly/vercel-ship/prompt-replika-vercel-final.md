# SignalOps Craft — Agentic Infrastructure SaaS Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds an engineering-minimal SaaS landing page: near-black text on near-white, one grey, a single black triangle mark and terminal-style product panels.

## Goal
Build a 1:1 replica of the fictional cloud platform SignalOps Craft (signalopscraft.example), "the agentic infrastructure company". One `index.html` with the homepage plus hash views for Pricing (`#/pricing`) and Enterprise (`#/enterprise`). English copy verbatim.

## Rules
- Copy text verbatim: keep "Agentic Infrastructure", "Talk to Sales" (capital S), "requests" (not "website visits"), and the word "eve" in the closing paragraph exactly as recorded.
- Do not add a hero subhead, a "how it works" strip, cookie banner, newsletter, popups, eyebrow labels or decoration not listed here.
- Keep the tabbed hero demo, the Products/Resources dropdowns and the footer System / Light / Dark theme toggle as interactive models.
- Headlines are weight 400 with tight negative tracking; never bold display type.
- Customer product screens become neutral stand-in panels built from recorded text. No video, audio, maps or 3D.
- Generic sans stack for text, generic monospace for code; no web fonts.

---

# Replica Specification

## §1 Identity
SignalOps Craft — company profile / SaaS landing for agentic infrastructure and cloud deployment; the team behind Nodeframe, AI SDK and Sketchpad. Light theme. Palette (third-party reported): canvas #FAFAFA, text #171717, secondary #7c7c7c, dividers #cdcdcd. No gradients, no shadows, no chromatic colour on the marketing canvas. Type scale: 64 / 50 / 39 / 31 / 24px, weight 400.

## §2 Header
Left: black triangle + wordmark "SignalOps Craft". Centre: Products (dropdown), Resources (dropdown), Enterprise, Pricing. Right: "Log in", "Sign up", "Talk to an Expert". Products opens a full-width panel under the nav (Platform Capabilities: "For coding agents / To ship apps and agents / Automated by agents"; products list such as AI SDK, Agent Skills, Sandbox, Workflows, Fluid Compute) and dims the hero to grey while open. Resources dropdown contents are taken from the footer Resources column.

## §3 Hero
Three columns: left H1 "Agentic Infrastructure" with buttons "Deploy now" (solid black) and "Talk to Sales" (outlined); centre one large black triangle (static); right three supporting lines "For coding agents", "To ship apps and agents", "Automated by agents". Below: tabbed demo with tabs "For coding agents", "For AI apps", "For AI teams"; the "For AI apps" panel reads "To ship apps and agents in Sandboxed VMs, with durable backends, powered by 400+ models"; panels show a terminal that types `signalops deploy` and settles into readable static output.

## §4 Logo strip
Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket — one static row, no intro label.

## §5 Pillars (headline + proof + 4-item plain list + product stand-in; fade in on scroll)
1. "Build agents on infrastructure that thinks like them" — "Notara powers millions of agent conversations daily on SignalOps Craft." — Durable Orchestration, Sandboxed Environments, AI Model Gateway, Fluid Compute.
2. "Ship apps that scale from zero to millions instantly" — "Zapline serves over 100 million monthly requests on SignalOps Craft." — Global Delivery, Deployment Environments, Serverless Functions, Web Application Firewall.
3. "Host platforms that serve every customer" — "Mintwell powers documentation for over 20,000 companies with SignalOps Craft." — Tenant Isolation, Domain Management, Custom SSL Certificates, Preview URLs.

## §6 Quote and closing
Quote: "Our developers are happier, we get to market faster. SignalOps Craft lets us move with confidence." — Jonas Limner, Software Engineering Manager, Sonara.
Closing: "SignalOps Craft is the agentic infrastructure company. As the team behind Nodeframe, AI SDK and eve, SignalOps Craft is the platform where humans and AI agents build, deploy and run software together. SignalOps Craft is trusted by Metaverse Co, OpenMind Labs, Rampart, and millions of developers worldwide to ship what's next."

## §7 Footer
Six columns. Resources: Docs, Guides, Customers, Blog, Changelog, Pricing, Careers, Partners, Contact, Community, Status, Support. Solutions: AI Agents, AI Apps, Enterprise, Startups, Financial Services, Ecommerce. Products: AI Gateway, AI Cloud, Sandboxes, Sketchpad, Fluid compute, AI SDK, Rolling releases, Analytics, Observability, Security, Storage, Edge Network, Previews, Marketplace, Templates. Company: About, Open Source, Customer Stories, Investor Relations. Legal: Privacy, Terms, Cookies, DPA, Subprocessors, EULA, Responsible Disclosure, Code of Conduct. Explore More: Nodeframe, Relaypack, Sveltrix, Nuxa, Astrion, Reactor. Theme toggle System / Light / Dark; "Log in" link. No copyright line recorded.

## §8 Subviews
- Pricing: H1 "Pricing that scales with your team", "Pay only for what you use, with a plan for every stage of your business." Plans: Hobby — free, personal non-commercial use; Pro — $20/month per deploying seat, $20 usage credit, 14-day trial; Enterprise — custom pricing.
- Enterprise: H1 "Enterprise-grade infrastructure for the AI era", "Ship faster, stay secure, and scale to millions with dedicated support, advanced security, and the fastest infrastructure on the internet."

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero triangle | load / hover | verified static | none |
| 2 | Products panel opens, hero dims to grey | click | verified | not recorded |
| 3 | Logo row | load | verified static | none |
| 4 | Pillar images and headings fade in | scroll | verified | not recorded (~.6s) |
| 5 | Terminal demo types then settles | auto | verified | not recorded |
| 6 | Hero tabs swap demo panel | click | verified | instant |
| 7 | Theme toggle System / Light / Dark | click | verified | instant |
| 8 | Resources dropdown | click | unobserved | — |
| 9 | Hover: underline or slight darkening only | hover | unverified | — |
| 10 | Loader, header scroll behaviour, triangle parallax | — | unobserved | — |

## Responsive
Only desktop observed. On narrow screens stack the hero columns and pillars; collapse nav links.

## What Does Not Exist
Hero subhead, video, audio, maps, 3D, language switcher, forms, search, cart, popups, cookie banner, newsletter, homepage prices, "how it works" strip, copyright line.

## Build
One `index.html`, inline CSS and JS; hash routing for Pricing and Enterprise; IntersectionObserver fade-ins; dark mode inverts the light palette. Reduced motion: no typing, no fades.

## Verify
- H1 has no subhead; Zapline line says "requests"; "Talk to Sales" casing; tabs switch panels; theme toggle works; no external URLs.
