# Final Prompt — Replica of Northstack One

- **URL:** https://northstackone.example
- **SITE TYPE:** SaaS / AI integration (integration platform for AI agents)
- **Observation date:** 26 Nov 2026 (09:44–09:52 +03, Asia/Riyadh; desktop, Environment 1)
- **Note:** hex values are visual estimates, not values taken from a stylesheet.

## 1. IDENTITY

- **Site name:** Northstack One
- **URL:** https://northstackone.example
- **SITE TYPE:** SaaS / AI integration
- **Observation date:** 26 Nov 2026
- **Homepage tab title:** "Northstack One"
- **Short description:** Northstack One connects AI to apps, and gives it the skills, tools, and permissions it needs to finish real work.
- **Observed by:** Agot, live in a desktop browser. No sign-in, no purchase, no form filling/submission, and no cookie/consent button clicked.

## 2. SITE MAP

A MULTI-PAGE site. Main pages to replicate: homepage + pricing (For You and Platform) + blog + contact + docs + the 404 page (/about) + careers (external, replicated as a simple page).

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://northstackone.example | — |
| Pricing — For You | https://northstackone.example | Header "PRICING" (/pricing redirects here) |
| Pricing — Platform | https://northstackone.example | "FOR YOU / PLATFORM" toggle on the pricing page |
| Blog | https://northstackone.example | Footer / navigation |
| Contact | https://northstackone.example | Footer "CONTACT US" |
| Careers (external) | https://northstackone.example | Footer "CAREERS" (redirects off-site) |
| Docs (subdomain) | https://northstackone.example | Header/footer "DOCS" |
| About | https://northstackone.example | There is no "About" link in the header or footer — the URL directly returns a 404 |

- Pages behind sign-in ("LOG IN", "GET STARTED – FREE") were not opened; their contents are not replicated.
- The PRODUCTS / SOLUTIONS / RESOURCES menus were not opened (dropdown contents not recorded).

## 3. COLOR PALETTE

All hex values below are visual estimates.

- Homepage background: white — estimate #FFFFFF.
- Main homepage text: black — estimate #111111.
- Announcement bar: blue — estimate #2563EB, white text.
- Primary button (dark): black background — estimate #111111, white text.
- Secondary button: white/light background with a grey border — estimate #E5E7EB (border).
- Secondary text: grey — estimate #6B7280.
- Contact hero: light blue gradient — estimate #DBEAFE → #EFF6FF.
- Pricing Platform: DARK theme — near-black background, estimate #0A0A0A; white text, estimate #FFFFFF; grey secondary text, estimate #9CA3AF.
- Blog: DARK theme — near-black background, estimate #0B0B0F; white text.
- Docs: DARK theme — near-black background, estimate #0A0A0A; white text; grey sidebar text.
- 404 /about page: retro BLACK desktop — black background, estimate #000000; classic grey dialogs, estimate #C0C0C0; black dialog text; grey taskbar, estimate #C0C0C0.
- Blue accent used on the announcement bar, links, and some buttons — estimate #2563EB.
- Divider lines: thin grey — estimate #E5E7EB (light theme), #1F2937 (dark theme).

## 4. TYPOGRAPHY

- Display font (hero H1 and section headings): grotesque sans-serif, medium weight (observed) — exact typeface not recorded.
- Body font: sans-serif, regular weight — exact typeface not recorded.
- Mono/label font: the code block `npm install @northstackone/core@northstackone/openai` uses a mono look — exact typeface not recorded.
- Hero H1: large, left-aligned (observed). Exact size not recorded.
- Section headings (H2): medium-large, left-aligned (observed).
- Small labels/eyebrows in all caps (e.g. "TRUSTED BY", "FOR YOU / PLATFORM").
- General alignment: left-aligned for body text and headings.
- Line-height and exact relative sizes: not recorded.

## 5. GENERAL LAYOUT

- Centred container with a maximum width — exact width not recorded; side padding on left and right (not measured).
- Sections stacked vertically from top to bottom, one main column; product demo panels below the hero.
- One-row header (logo left, nav centre, search + buttons right) below the announcement bar.
- Thin divider lines between some sections — exact thickness not recorded.
- Corner radius: cards/panels with small rounded corners (estimate, not measured); pill-shaped / rounded buttons.
- Shadows: demo panels use a soft shadow (visual estimate).
- Full-bleed: the announcement bar spans the full width; text content sits inside the container.
- Light theme (homepage, pricing For You, contact, careers) vs dark theme (pricing Platform, blog, docs) vs retro black (404 /about) — the theme follows the original page.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (https://northstackone.example)

1. Announcement bar
2. Header (logo "Northstack One", nav, search, "LOG IN", "GET STARTED – FREE")
3. Hero — H1 with rotating final phrase, subtext, buttons "GET STARTED FOR FREE" and "GET A DEMO"
4. "TRUSTED BY" — company logos
5. "Make your AI finish what you ask" — Slack/Sentry/Linear triage demo
6. "Works with any AI" — AI list + "Install" / "Copy prompt" / "Copy MCP URL"
7. "Don't settle for AI that stops halfway" — 3 feature tabs + demo price panel
8. "One setup for your whole team"
9. "Secure access, always in your control"
10. "Build it into your agent" — terminal demo
11. "Works with any framework" — framework tabs + npm code block
12. "Built for enterprise deployment" — "Revenue copilot" panel + labelled customer story controls
13. "One place to govern every agent in your company."
14. "Frequently asked questions" — 12 collapsed questions
15. CTA "Give your AI what it needs to finish the job"
16. "Subscribe to our newsletter"
17. Footer, 5 columns + social + "© Northstack One 2026"

### 6.2 Pricing — For You (/pricing/for-you, light theme)

1. Header (same as homepage)
2. "FOR YOU / PLATFORM" toggle (FOR YOU active)
3. Hero — H1 "Start for free. Upgrade when your team grows.", subtext "Connect your apps to Claude, Codex, Cursor and more."
4. Plan cards: Free / Standard / Enterprise
5. Plan comparison table
6. FAQ — H2 "Frequently asked questions" (6 questions, collapsed)
7. Bottom CTA "Your agents decide. We make it happen." — "BOOK A DEMO", "TRY Northstack One TODAY"
8. Newsletter
9. Footer

### 6.3 Pricing — Platform (/pricing/platform, dark theme)

1. Header (same, dark theme)
2. "FOR YOU / PLATFORM" toggle (PLATFORM active)
3. Hero — H1 "Pay for what you use.", subtext "Start free. Scale as your agents do."
4. Plan cards: Free / Starter / Growth / Enterprise
5. "Pay for what you use" rates
6. FAQ (7 questions, collapsed)
7. Same bottom CTA and newsletter as For You
8. Footer

### 6.4 Blog (/blog, dark theme)

1. Header (dark theme)
2. Hero — H1 "Blog"
3. H2 "Featured" — 6 cards
4. Filters: "All 27", "AI Agents 8", "Northstack One 2", "Engineering 8", "Release 11", "Security 2", "Updates 2"
5. Post list (continues down to a post from 25 Apr 2024)
6. Bottom CTA "Your agents decide. We make it happen." — "BOOK A DEMO", "TRY Northstack One TODAY"
7. Newsletter ("Get new posts in your inbox — Subscribe for the latest from the Northstack One blog.")
8. Footer

### 6.5 Contact (/contact)

1. Header
2. Light blue gradient hero — H1 "Talk to Northstack One", subtext, "TRUSTED BY", statistics, security items
3. Contact form (see §7.5)
4. Footer

### 6.6 Careers (https://northstackone.example — external, white page)

1. "Open Positions (30)", "Full time (30)"
2. Departments, locations, work types
3. Example role list (see §7.6)
4. Text "We raised a $25M Series A from Lightspeed", "join us at our office in San Francisco"

### 6.7 Docs (https://northstackone.example dark theme)

1. Top nav (product picker "PLATFORM", "Docs", "Knowledge Base", "Examples", "Toolkits", "Reference", "Search ⌘ K", "Ask AI ⌘ I", GitHub, X, "Playground")
2. Left sidebar (GET STARTED / BUILD / CUSTOMIZE / SHIP / SECURITY / REFERENCE)
3. H1 "Build agents with Northstack One." + subtext + buttons "Agent setup" / "Copy prompt"
4. H2 "Start with the product that fits your work." — PLATFORM / FOR YOU cards
5. H2 "Everything you need to ship production agents." — 4 items
6. Links: "Quickstart — A working agent in five steps.", "API Reference", "Examples", "Changelog", "Toolkits", "Platform Dashboard"

### 6.8 About — 404 (/about, retro black desktop)

1. H1 "404 – Page Not Found", giant "404"
2. Seven stacked "Northstack One — error" dialogs (each with an "OK" button)
3. Taskbar: "5:00 PM 4/5/2026", "← northstackone.example"
4. "Agent recovery / Where to look next" — links "Agent index", "XML sitemap", "Documentation", "Toolkit directory"

## 7. PER SECTION

### 7.1 Announcement bar + header (all pages)

- Announcement bar (verbatim): "NEW Northstack One Firewall · Control what your agents can do. EXPLORE"
- Logo: "Northstack One"
- Nav (in order, verbatim): "PRODUCTS", "SOLUTIONS", "RESOURCES", "DOCS", "PRICING"
- Search: "Search (⌘K / Ctrl+K)"
- Buttons: "LOG IN", "GET STARTED – FREE"

### 7.2 Homepage hero

- H1 (verbatim, final phrase rotates — see §8A): "Give your AI secure access to 2,000+ apps in minutes"
  - Final phrases observed rotating: "2,000+ apps" ↔ "a browser" ↔ "skills" (with overlapping transition text "2,000+ apps a browser" in the DOM).
- Subtext (verbatim): "Northstack One connects your AI to your apps, and gives it the skills, tools, and permissions it needs to finish real work. No coding, no OAuth headaches."
- Hero buttons (verbatim): "GET STARTED FOR FREE", "GET A DEMO"
- Hero buttons were not clicked; behaviour after clicking is not recorded.

### 7.3 "TRUSTED BY" (homepage)

- Label (verbatim): "TRUSTED BY"
- Logos (text, in order): AWS, Google, Kimi, Zoom, Glean, Wix, Browser Use, Nous Research, Emergent, Island, Athena, Hostinger, Arizona State University, Pelago Health, ClickFunnels.
- Logos look static; no marquee was visible.
- Original logos/photos are replaced with labelled placeholder panels.

### 7.4 "Make your AI finish what you ask" (homepage)

- H2 (verbatim): "Make your AI finish what you ask"
- Label (verbatim): "TRY IT IN YOUR AI"
- Slack/Sentry/Linear triage demo (animated, see §8A) with a "Pause demo" button (not clicked).
- Demo text (verbatim): "Go through this week's bug reports in #support and Sentry, and file the real ones as prioritised Lin…" [truncated — not recorded]
- Demo text (verbatim): "Filed 3 new issues. The checkout bug is urgent: 11 reports and a Sentry spike."
- The demo panel is replaced with a labelled placeholder panel (not an original screenshot).

### 7.5 "Works with any AI" (homepage)

- H2 (verbatim): "Works with any AI"
- Text (verbatim): "Setup takes less than a minute."
- AI list (verbatim): Claude, ChatGPT, Codex, Cursor, Grok Bot, Hermes, OpenClaw, Any MCP client.
- Buttons/links (verbatim): "Install", "Copy prompt", "Copy MCP URL", "See the guide for each".

### 7.6 "Don't settle for AI that stops halfway" (homepage)

- H2 (verbatim): "Don't settle for AI that stops halfway"
- Tabs (verbatim): "Tested skills for recurring work", "A computer for the heavy work", "Instant tools, no sign-ups"
- Button (verbatim): "EXPLORE INSTANT TOOLS"
- Demo prices — all of these are DEMO EXAMPLES, not product prices (label them as examples in the replica):
  - "EXA SEARCH ×14 $0.14" (demo example)
  - "APOLLO ×14 $0.28" (demo example)
  - "WHISPER ×1 $0.06" (demo example)
  - "TOTAL $0.48" (demo example)
  - "ACCOUNTS CREATED 0" (demo example)

### 7.7 "One setup for your whole team" (homepage)

- H2 (verbatim): "One setup for your whole team"
- Button (verbatim): "SET UP YOUR TEAM"
- Further detail of this section was not recorded in the report.

### 7.8 "Secure access, always in your control" (homepage)

- H2 (verbatim): "Secure access, always in your control"
- Items (verbatim): "Your accounts, your rules", "Prompt injections get blocked", "Every action on record"

### 7.9 "Build it into your agent" (homepage)

- H2 (verbatim): "Build it into your agent"
- Button (verbatim): "EXPLORE THE PLATFORM"
- Terminal / Notion agent briefing demo (animated, second "Pause demo" button, not clicked).
- Demo text (verbatim): "Prepare me for tomorrow's call with Acme…"
- Demo text (verbatim): "Renewal at $48k, up for signature on the 30th" — "$48k" is a DEMO EXAMPLE, not a product price (label it as an example in the replica).
- The demo panel is replaced with a labelled placeholder panel.

### 7.10 "Works with any framework" (homepage)

- H2 (verbatim): "Works with any framework"
- Framework tabs (verbatim): OpenAI (selected during observation), Anthropic, Vercel AI SDK, Google, LangChain, "More"
- Code block (verbatim): "npm install @northstackone/core@northstackone/openai"
- Buttons (verbatim): "START BUILDING", "READ THE DOCS"

### 7.11 "Built for enterprise deployment" (homepage)

- H2 (verbatim): "Built for enterprise deployment"
- Buttons (verbatim): "EXPLORE ENTERPRISE", "TALK TO SALES"
- Panel (verbatim): "Revenue copilot", "Priya Shah", "Updated the Acme deal / Allowed", "Tried to delete a ticket / Blocked"
- Customer story controls — NOT clicked during observation; replicate them as labelled panels, not a video player:
  - "Watch Glean customer story"
  - "Watch Browser Use customer story"
  - "Read Pelago Health customer quote"

### 7.12 "One place to govern every agent in your company." (homepage)

- H2 (verbatim): "One place to govern every agent in your company."
- Items (verbatim): "Works with your identity provider", "Certified security controls", "SOC 2 Type II and ISO 27001", "Visit Trust center", "Northstack One Cloud / Your own VPC / Fully self-hosted", "7 days to 1 year", "Dedicated support"

### 7.13 Homepage FAQ

- H2 (verbatim): "Frequently asked questions"
- 12 collapsed questions (accordion). Three examples recorded (verbatim):
  1. "Do I have to switch to a new AI to use Northstack One?"
  2. "How much does Northstack One cost?"
  3. "I'm an AI agent. How do I sign up for Northstack One?"
- The other 9 questions were not recorded in the report (titles and answers were not opened during observation).
- The accordion was not clicked; answers are not recorded.

### 7.14 CTA + newsletter + footer (homepage)

- CTA H2 (verbatim): "Give your AI what it needs to finish the job"
- CTA buttons (verbatim): "CONNECT YOUR AI", "SEE IT WORK"
- Newsletter: H2 (verbatim) "Subscribe to our newsletter"; field "Email address" (required); button "Subscribe"; note "Newsletter and product updates. Privacy policy."
- Footer, 5 columns (verbatim): PRODUCTS / RESOURCES / SOLUTIONS / FOR AGENTS / COMPANY.
  - The COMPANY column includes (verbatim): "CAREERS", "TRUST", "CONTACT US", "SUPPORT", "TERMS", "PRIVACY POLICY".
  - Links in the PRODUCTS / RESOURCES / SOLUTIONS / FOR AGENTS columns were not recorded in the report.
- Social (verbatim): X (Twitter), LinkedIn, GitHub, Discord, YouTube.
- Copyright (verbatim): "© Northstack One 2026"
- There is no "About" link in the header or footer.

### 7.15 Pricing — For You

- Tab title: "Northstack One For You Pricing | Northstack One"
- Theme: LIGHT.
- Toggle: "FOR YOU / PLATFORM" (FOR YOU active).
- H1 (verbatim): "Start for free. Upgrade when your team grows."
- Subtext (verbatim): "Connect your apps to Claude, Codex, Cursor and more."
- Prices use only the "$" symbol; no other currency symbol was visible.
- Free plan — "$0", "No credit card required", "Up to 3 members", "10,000 tool calls / month", "2,000+ apps", "$2 in credits, one time", button "START FOR FREE".
- Standard plan — label "COMING SOON", "$18 per seat / mo.", "Your whole team", "$18 in credits per seat, every month", "10,000 tool calls per seat / month", "Firewall, SSO, and zero data retention", "Any number of custom MCP servers", button "COMING SOON" (disabled).
- Enterprise plan — "Custom", "Bring your own cloud (BYOC)", "Custom connectors for internal apps", "SCIM provisioning and audit logs", "Stream logs to your SIEM", "Forward-deployed engineers", "Dedicated Slack channel and SLAs", button "CONTACT SALES".
- Comparison table (verbatim, as far as observed):
  - Tool calls: "10,000" / "10,000 per seat then $0.005 per call" / "Custom"
  - "Google Maps … From $0.01 / call"
  - "Instant tools … Pay with credits"
  - "Firewall … Included $0.50 per 1M tokens on plain-English policies" (Standard)
- FAQ: H2 "Frequently asked questions" (6 questions, collapsed; question titles not recorded).
- Bottom CTA (verbatim): "Your agents decide. We make it happen.", buttons "BOOK A DEMO", "TRY Northstack One TODAY".

### 7.16 Pricing — Platform

- Tab title: "Platform Pricing | Northstack One"
- Theme: DARK.
- Toggle: "FOR YOU / PLATFORM" (PLATFORM active).
- H1 (verbatim): "Pay for what you use."
- Subtext (verbatim): "Start free. Scale as your agents do."
- Prices use only the "$" symbol; no other currency symbol was visible.
- Free plan — "$0", "For teams getting started.", "No credit card required", "10,000 tool calls / month", "200+ apps", "$2 in credits, one time", button "START FOR FREE".
- Starter plan — "$49 / mo.", "Up to 5 members", "100,000 tool calls / month", "$49 in credits included", button "START NOW".
- Growth plan — "$299 / mo.", "Your whole team", "1,000,000 tool calls / month", "$299 in credits included", button "START NOW".
- Enterprise plan — "Custom", "$10M tool calls or more", "Unlimited members", "Custom pricing for high-volume use", button "TALK TO SALES".
- "Pay for what you use" rates (verbatim, as listed):
  - "$0.005 / tool call"
  - "$0.01 / call" (Google Maps)
  - "$0.02 / call" (Salesforce)
  - "$0.05 / call" (Salesforce — as listed; the Salesforce label appears twice with different rates)
  - "Top-ups start at $100"
- FAQ (7 questions, collapsed; question titles not recorded).
- Bottom CTA and newsletter are the same as For You.
- ANOMALY: the "Salesforce" label is listed twice in the pay-per-use rates ($0.02 and $0.05 per call) — keep it exactly as reported, do not "fix" it.

### 7.17 Blog

- Tab title: "Blog | Northstack One"
- Theme: DARK.
- H1 (verbatim): "Blog"
- H2 (verbatim): "Featured" — 6 cards.
- Filters (verbatim, with counts): "All 27", "AI Agents 8", "Northstack One 2", "Engineering 8", "Release 11", "Security 2", "Updates 2".
- Observed posts (6 Featured cards, in order):
  1. "Nov 23, 2026 Introducing Northstack One BYOC" — Brendan O'Leary, RELEASE, SECURITY
  2. "Nov 5, 2026 Replacing our Postgres queue at 45 million polls a day"
  3. "Oct 21, 2026 Introducing Northstack One Firewall"
  4. "Oct 8, 2026 Northstack One Instant: your agents can now pay for their own tools"
  5. "Sep 22, 2026 Yang: the software factory behind Northstack One's toolkits"
  6. "Sep 17, 2026 Build reactive integrations with Northstack One webhook triggers"
- The list continues down to a post from 25 Apr 2024 (the full list beyond the 6 cards was not recorded).
- Prices: no prices, except "$" inside a displayed post title, e.g. "We raised $29M to build skills that evolve with your agents" (22 Jul 2025) — "$29M" is part of a post title, not a product price.
- Bottom of page: H2 "Your agents decide. We make it happen.", buttons "BOOK A DEMO", "TRY Northstack One TODAY".
- Blog newsletter: "Get new posts in your inbox — Subscribe for the latest from the Northstack One blog.", field "Email address", button "Subscribe".

### 7.18 Contact

- Tab title: "Contact | Northstack One"
- Light blue gradient hero.
- H1 (verbatim): "Talk to Northstack One"
- Subtext (verbatim): "Tell us what you're building and where your agents need to take action. We'll come back with a plan for the tools, auth, and rollout that fit your stack, not a pitch deck."
- Label (verbatim): "TRUSTED BY" (logos).
- Statistics (verbatim): "1B+ TOOL CALLS", "1M+ DEVELOPERS", "2,000+ APPS".
- Security (verbatim): "SOC 2 Type II", "Scoped OAuth", "Every tool call logged", "SSO & SCIM".
- Text (verbatim): "Existing customer or support question? Support · Just exploring? Docs"
- Contact form (visible, not filled in; button not clicked; form not submitted):
  - "NAME (REQUIRED)" — placeholder "Your name"
  - "WORK EMAIL (REQUIRED)" — placeholder "hello@northstackone.example"
  - "COMPANY SIZE (REQUIRED)" — radio: "1 - 20", "21 - 50", "51 - 100", "101 - 1,000", "1,000+"
  - "WHAT ARE YOU LOOKING TO DO WITH Northstack One? (REQUIRED)" — radio: "Add integrations to an AI product", "Roll out AI to my organization", "Explore a commercial partnership", "None of the above"
  - "HOW CAN WE HELP YOU? (REQUIRED)" — textarea, placeholder "Tell us about your current stack, use case, and how you'd like to use our products."
  - Button: "SEND REQUEST"
  - Note: "We use this to route your request to the right team."
- No prices on this page.

### 7.19 Careers (external Ashby)

- URL: https://northstackone.example — title "Northstack One Jobs", white page.
- Header (verbatim): "Open Positions (30)", "Full time (30)".
- Departments: Engineering (16), Research (2), GTM (10), Operations (3), Product (1).
- Locations: sf (25), Bangalore (4), Remote (US: PST or EST) (1).
- Types: "On-site (29)", "Remote (1)".
- Text (verbatim): "We raised a $25M Series A from Lightspeed", "join us at our office in San Francisco".
- Example roles (verbatim, no salaries — no salaries were shown):
  - "Deployed Systems Engineer", "Engineering Support Lead", "Enterprise Product Engineering Lead", "Forward Deployed Engineer (New Grad)", "Member of Technical Staff - Enterprise Platform", "Account Executive - Digital Natives", "Founding BDR", "APM - integrations", "<insert your dream job here>".
- Replica: a simple "Open Positions (30)" page + the example roles above, with a note linking to the external northstackone.example
- No salaries/prices shown.

### 7.20 Docs

- URL: https://northstackone.example — title "Build and operate AI agents | Northstack One Documentation", dark theme.
- H1 (verbatim): "Build agents with Northstack One."
- Subtext (verbatim): "Give your agents tools, managed authentication, and secure execution across 1,500+ apps."
- Buttons/links (verbatim): "Agent setup", "Copy prompt".
- Top nav (verbatim): product picker "PLATFORM", "Docs", "Knowledge Base", "Examples", "Toolkits", "Reference", "Search ⌘ K", "Ask AI ⌘ I", GitHub, X, "Playground".
- Left sidebar:
  - GET STARTED: "Agent setup", "Quickstart", "SDKs and frameworks"
  - BUILD: "Sessions", "Using sessions via MCP", "Toolkits & Tools", "Hooks", "Governance", "Authentication", "Skills", "Triggers"
  - CUSTOMIZE, SHIP, SECURITY AND COMPLIANCE, REFERENCE AND MIGRATION (item contents not recorded in the report).
- H2 (verbatim): "Start with the product that fits your work."
  - Cards: "Northstack One PLATFORM — Add Northstack One into your agent or app." and "Northstack One FOR YOU — Use Northstack One yourself with agents you already have."
- H2 (verbatim): "Everything you need to ship production agents."
  - Items (verbatim): "Tools that resolve by intent.", "Act for users without exposing their tokens.", "Listen to anything, anywhere.", "Run arbitrary code, safely."
- Links (verbatim): "Quickstart — A working agent in five steps.", "API Reference", "Examples", "Changelog", "Toolkits", "Platform Dashboard".
- No prices.

### 7.21 About — 404 page

- URL: https://northstackone.example — there is NO About page; a 404 is shown instead.
- H1 (verbatim): "404 – Page Not Found"
- Giant "404" on a retro BLACK desktop page.
- Seven stacked "Northstack One — error" dialogs, each with an "OK" button (not clicked). The seven dialog messages (verbatim, in order):
  1. "404 - Page not found."
  2. "The page you requested does not exist."
  3. "The requested URL was not found on this server."
  4. "Error 404: Resource cannot be located."
  5. "Page not found. That's an error."
  6. "The specified path does not exist."
  7. "This page may have been moved or deleted."
- Taskbar (verbatim): "5:00 PM 4/5/2026", "← northstackone.example"
- Text (verbatim): "Agent recovery / Where to look next"
- Links (verbatim): "Agent index", "XML sitemap", "Documentation", "Toolkit directory"
- No prices.
- Replica as a branded 404 page; the dialogs do not need to be fully interactive.

### 7.22 Newsletter form (homepage, both pricing pages, blog)

- Field: "Email address" (required).
- Button: "Subscribe".
- Note: "Newsletter and product updates. Privacy policy."
- The form was not filled in or submitted during observation.

## 8. COMPONENTS & INTERACTIONS

- Header: static nav; "DOCS" goes to docs; "PRICING" goes to /pricing/for-you; "LOG IN" and "GET STARTED – FREE" were not clicked (behind sign-in; their contents are not replicated).
- Hero H1: rotating final phrase (see §8A).
- Triage demo and terminal demo: animated demo panels with a "Pause demo" button (two buttons, not clicked).
- "Don't settle…" feature tabs (3 tabs): click behaviour not verified (not clicked).
- Framework tabs (OpenAI / Anthropic / Vercel AI SDK / Google / LangChain / "More"): OpenAI was selected during observation; clicking other tabs was not verified.
- FAQ (homepage 12, pricing For You 6, pricing Platform 7): collapsed accordion; not clicked, answers not recorded.
- Pricing toggle "FOR YOU / PLATFORM": switches between /pricing/for-you (light) and /pricing/platform (dark); toggle-click behaviour was not recorded separately (both URLs were opened directly).
- Blog filters: "All 27" / "AI Agents 8" / "Northstack One 2" / "Engineering 8" / "Release 11" / "Security 2" / "Updates 2" — click behaviour not verified.
- Search "Search (⌘K / Ctrl+K)" and "Ask AI" in Docs: not opened.
- Controls "Watch Glean customer story", "Watch Browser Use customer story", "Read Pelago Health customer quote": not clicked; replicate them as labelled panels, not a video player.
- Contact and newsletter forms: visible, not filled in; "SEND REQUEST" / "Subscribe" buttons not clicked; forms not submitted.
- "COMING SOON" button (Standard, For You): disabled.
- Scroll-reveal / hover effects: not recorded (not measured separately).
- Cookie banner / pop-up / modal: NONE visible on homepage/pricing/blog/contact/docs/careers, except the seven "Northstack One — error" dialogs on the 404 /about page.

## §8A. ANIMASI / GERAKAN

Satu baris per gerakan. Status: V = terverifikasi, B = belum teramati, X = tidak ada di situs.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Frasa akhir H1 hero berputar | Pemuatan / berjalan otomatis | Frasa akhir H1 berubah berturut-turut: "2,000+ apps" ↔ "a browser" ↔ "skills" (teks transisi tumpang tindih "2,000+ apps a browser" di DOM); interval rotasi tidak tercatat — replika memakai interval 4 detik sebagai pilihan build yang diungkap | tidak tercatat | V |
| 2 | Demo triase Slack/Sentry/Linear beranimasi | Pemuatan section / berjalan otomatis | Demo triase berjalan (pesan triase dan hasil "Filed 3 new issues…" tampil); tombol "Pause demo" tidak diklik | tidak tercatat | V |
| 3 | Demo terminal/briefing Notion agen beranimasi | Pemuatan section / berjalan otomatis | Demo terminal berjalan (briefing agen tampil); tombol "Pause demo" kedua tidak diklik | tidak tercatat | V |
| 4 | Tab fitur "Don't settle…" (3 tab) | Klik tab | Panel konten berganti sesuai tab yang dipilih ("Tested skills for recurring work" / "A computer for the heavy work" / "Instant tools, no sign-ups") | tidak tercatat | B |
| 5 | Tab pemilih framework (OpenAI / Anthropic / Vercel AI SDK / Google / LangChain) | Klik tab | Panel/blok kode berganti sesuai framework yang dipilih; OpenAI terpilih saat observasi | tidak tercatat | B |
| 6 | Accordion FAQ homepage (12 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka menampilkan jawaban; jawaban tidak tercatat | 320ms cubic-bezier(.32,.72,0,1) (disclosure-panel-in) | B |
| 7 | Accordion FAQ pricing (For You 6, Platform 7 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka menampilkan jawaban; judul dan jawaban tidak tercatat | 320ms cubic-bezier(.32,.72,0,1) (disclosure-panel-in) | B |
| 8 | Toggle pricing "FOR YOU / PLATFORM" | Klik toggle | Tampilan beralih antara plan For You (terang) dan Platform (gelap) | tidak tercatat | B |
| 9 | Filter blog (All / AI Agents / Northstack One / Engineering / Release / Security / Updates) | Klik filter | Daftar post tersaring sesuai kategori yang dipilih | tidak tercatat | B |
| 10 | Pencarian "Search (⌘K / Ctrl+K)" dan "Ask AI" (Docs) | Klik / pintasan keyboard | Panel pencarian / AI terbuka; tidak dibuka saat observasi | tidak tercatat | B |
| 11 | Scroll-reveal / fade section | Scroll halaman | Section muncul saat masuk viewport | tidak tercatat | B |
| 12 | Efek hover (tombol, tautan, kartu) | Hover kursor | Perubahan visual saat hover | 150ms ease (default transition — --default-transition-duration:.15s) | B |
| 13 | Loader / preloader | Pemuatan halaman | TIDAK terlihat di halaman mana pun yang dibuka; tidak ada logo/teks/persentase/spinner yang teramati | tidak tercatat | X |
| 14 | Marquee strip "TRUSTED BY" | Pemuatan / berjalan | Logo tampak statis; tidak ada gerakan marquee yang terlihat | tidak tercatat | X |
| 15 | Pemutaran video di balik kontrol "Watch Glean/Browser Use customer story" | Klik kontrol "Watch…" | Tidak ada elemen video yang tercantum di halaman mana pun yang dibuka; kontrol tidak diklik; autoplay dan durasi tidak tercatat | tidak tercatat | X |
| 16 | Banner cookie / consent | Pemuatan halaman | Tidak ada banner cookie yang terlihat di halaman mana pun yang dibuka; tidak ada tombol cookie/consent yang diklik | tidak tercatat | X |

Documented: 3 movements. Not observed: 13 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northstackone.example — dicek terminal 27 Nov 2026, homepage 639.457 byte, CSS 4 file, total 430.275 karakter.
- Font: Geist Sans (var(--font-geist-sans), --font-sans) + Geist Mono + JetBrains Mono + Roobert TRIAL + Flecha Test S. File woff2 ter-hash (mis. 0b78ff376f6b9734-s.p.woff2, 5d0b6d7330e77053-s.p.woff2, bb3ef058b751a6ad-s.p.woff2 — nama font tidak terbaca dari nama file).
- Warna token: background terang #f6f6f6 (--background), gelap #0f0f0f; teks --app-ink #1d1c1d; border --app-border #e4e3e0; brand --brand-readable #1f7ee8 (terang) / #51a2ff (gelap), --brand-hover #3590f5, --brand-active #0005a8; kartu --app-white #fff.
- Prompt box / elemen utama: tidak ada form prompt box di homepage; tidak ada inline style transition di HTML mentah (0 ditemukan). H1: class "text-balance text-center text-display … max-md:text-[clamp(2rem,11vw,2.75rem)]", leading 1.08; ukuran dasar 36px (var(--text-4xl)), 48px (var(--text-5xl)) di breakpoint besar; mobile clamp 32–44px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Default transition | 150ms | ease | --default-transition-duration:.15s (CSS situs) |
| Disclosure panel (accordion / FAQ) | 320ms | cubic-bezier(.32,.72,0,1) | disclosure-panel-in (CSS) |
| Menu | 200ms | cubic-bezier(.22,1,.36,1) | menu-in (CSS) |
| Fade-in | 400ms | ease-out | fade-in (CSS) |
| SEO reveal | 240ms / 480ms | ease-out / cubic-bezier(.22,1,.36,1) | seo-reveal (CSS) |
| SEO type | 900ms | steps(32) | seo-type (CSS) |
| Terminal cursor blink | 1s | step-end, infinite | terminal-cursor-blink (CSS) |
| Product chat shimmer | 2s | ease-in-out, infinite | product-chat-shimmer (CSS) |
| Compare hub flow | 1.6s | linear, infinite | compare-hub-flow (CSS) |
| People search flow | 2.8s | linear, infinite | people-search-flow (CSS) |
| Toolkit card in | 550ms | cubic-bezier(.22,1,.36,1) | toolkit-card-in (CSS) |
| Instant zap | 500ms | cubic-bezier(.34,1.56,.64,1) | instant-zap (CSS) |
| Marquee | 32s / 40s (--duration) | linear, infinite | marquee, class .[--duration:32s] / .[--duration:40s] (CSS) |
| Duration classes | 75 / 150 / 200 / 250 / 300 / 400 / 500 / 700 / 1000ms | — | .duration-* (CSS) |
| Easing tersering: ease (85×), ease-out (14×), cubic-bezier(.22,1,.36,1) (9×), ease-in-out (9×).
- Layout & mobile: container max-w-page = 1240px (--container-page); hero px-5 HP / md:px-4, gap-5 HP / md:gap-6; grid 1 kolom HP / md:2 / lg:3–4 / xl:6; breakpoint 640 / 768 / 1024 / 1280 / 1536 px (40 / 48 / 64 / 80 / 96rem); radius tersering 4px dan 8px (masing-masing 3×); prefers-reduced-motion: reduce ada (12 aturan).
- Yang BELUM TERAMATI: interval rotasi frasa akhir H1 (tidak ada di CSS — kemungkinan digerakkan JS); durasi spesifik demo triase Slack/Sentry/Linear dan demo terminal (animasi demo ada di CSS — mis. product-chat-shimmer, terminal-cursor-blink — tapi tidak dapat dipetakan ke demo tertentu); durasi tab fitur, tab framework, toggle pricing, filter blog, pencarian, scroll-reveal; breakpoint dari definisi .text-display 64px ketiga di CSS (tidak terkonfirmasi).

## 9. FLOWS

### 9.1 Pricing navigation flow

1. The user opens /pricing (redirected to /pricing/for-you, light theme).
2. The user uses the "FOR YOU / PLATFORM" toggle to view /pricing/platform (dark theme).
3. The user reads the plans and pay-per-use rates.
4. Steps after clicking a plan button ("START FOR FREE", "START NOW", "CONTACT SALES", "TALK TO SALES"): not recorded (buttons not clicked).

### 9.2 Contact form flow

1. The user opens /contact.
2. The user fills in NAME → WORK EMAIL → COMPANY SIZE (radio) → WHAT ARE YOU LOOKING TO DO WITH Northstack One? (radio) → HOW CAN WE HELP YOU? (textarea).
3. The user presses "SEND REQUEST".
4. Steps after submit: not recorded (form not filled in; button not clicked).

### 9.3 Newsletter flow

1. The user fills in the "Email address" field on the homepage / pricing / blog.
2. The user presses "Subscribe".
3. Steps after submit: not recorded (form not filled in).

### 9.4 404 /about flow

1. The user opens /about directly (there is no About link in the header/footer).
2. A retro black desktop page with a giant "404" and seven stacked "Northstack One — error" dialogs appears.
3. The user can press "OK" on a dialog or use the "Agent index" / "XML sitemap" / "Documentation" / "Toolkit directory" links.
4. Click behaviour of "OK" and the links: not recorded (not clicked).

### 9.5 Docs flow

1. The user opens northstackone.example from "DOCS".
2. The user picks a product (PLATFORM / FOR YOU) or browses the GET STARTED / BUILD / CUSTOMIZE / SHIP / SECURITY / REFERENCE sidebar.
3. Contents of individual doc pages: not opened (outside the observation).

## 10. RESPONSIVE

- Observation was desktop only (desktop browser, Environment 1).
- Tablet layout: not recorded / not verified.
- Mobile layout: not recorded / not verified.
- Behaviour of the header, hero, demo panels, tabs, and pricing tables on small screens: not recorded — do not guess.

## 11. WHAT IS NOT THERE

- NO "About" link in the header or footer — /about returns a 404.
- NO loader/preloader with logo, text, percentage, spinner, or progress bar on any page opened.
- NO video element on any page opened; NO autoplay, no play button pressed, no duration measured.
- NO cookie banner, pop-up, or modal on homepage/pricing/blog/contact/docs/careers (except the seven error dialogs on the 404 /about page).
- NO prices in any currency other than the "$" symbol on any page opened; NO currency picker.
- NO working pricing page at /pricing (redirects to /pricing/for-you).
- NO salaries on the Careers page.
- NO marquee visible on the "TRUSTED BY" strip.
- NO separate general Contact page besides /contact; NO working About page.
- NO street address, email, or phone number recorded in the footer.
- NO preview images generated for this replica (per Jo's order of 25 Nov 2026).

## 12. WHAT IS STILL UNCERTAIN

- **Hero H1 phrase rotation interval:** not recorded. The replica uses a 4-second interval as a disclosed build choice — not an observed value.
- **Duration and easing of all animations:** not recorded (hero rotation, triage demo, terminal demo, scroll/fade).
- **Truncated text (do not complete with invention):**
  - Triage demo: "Go through this week's bug reports in #support and Sentry, and file the real ones as prioritised Lin…" [truncated — not recorded]
  - Some blog quotes end with "…" on the page (not recorded in full).
- **FAQ:** answers to the 12 homepage questions, the 6 For You pricing questions, and the 7 Platform pricing questions were not recorded (accordion not opened); 9 of the 12 homepage questions were not even recorded by title.
- **Tabs:** panel contents for each "Don't settle…" feature tab and each framework tab other than OpenAI were not recorded; click behaviour not verified.
- **Demos:** timing of the triage demo and terminal demo, and the behaviour of the "Pause demo" buttons, were not recorded (not clicked).
- **Video/customer stories:** whether a video player sits behind the "Watch Glean/Browser Use customer story" controls was not verified (not clicked); duration and autoplay not recorded.
- **PRODUCTS / SOLUTIONS / RESOURCES menus:** dropdown contents were not opened and not recorded.
- **Individual blog posts, customer stories, and footer links** other than the ones opened: not recorded.
- **Footer:** links in the PRODUCTS / RESOURCES / SOLUTIONS / FOR AGENTS columns were not recorded.
- **Docs:** contents of the CUSTOMIZE / SHIP / SECURITY AND COMPLIANCE / REFERENCE AND MIGRATION sidebar items were not recorded; individual doc page contents were not opened.
- **Blog:** the full post list beyond the 6 Featured cards was not recorded; the category of each post other than BYOC was not recorded.
- **Anything behind sign-in** ("LOG IN", "GET STARTED – FREE"): not recorded.
- **Mobile/tablet layout:** not recorded.
- **Duplicate Platform rate:** the "Salesforce" label appears twice ($0.02 and $0.05 per call) as listed — re-check on the live site whether one of them should be a different service.
