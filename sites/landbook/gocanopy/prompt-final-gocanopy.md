# Metrik One — B2B SaaS Remote Device Management Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean B2B SaaS marketing sites: white pages, an orange announcement bar and orange CTAs, a dark live "agent console" in the hero, tabbed explainer sections, pricing cards and a black multi-column footer.

## Goal
Build a 1:1 replica of the Metrik One website (https://metrikone.example), a fictional remote device management (RMM) platform with AI agents. One `index.html` with hash views: homepage (`#/`), pricing (`#/pricing`), the shared plain 404 for `#/about`, `#/blog` and `#/contact`, and `#/careers` showing the homepage (it redirects there). Copy, numbers, layout and behaviour follow the specification below without adding, changing or "fixing" anything.

## Rules
- Copy every text verbatim; texts cut off in the page text stay cut off ("[cut off]") — do not complete them.
- Do not add pages, prices, stats, testimonials or content that is not specified. Do not invent quote text for unverified testimonial tabs: show a note panel "quote text not verified".
- Prices appear only on `#/pricing`: Starter "$2500" / "per month", Advanced "$3750" / "per month", Premier "Custom Pricing". Write currency as shown; never write a three-letter currency code.
- Live numbers (fleet counts, counters) are built with the first observed set and may change as the source did; do not invent other values.
- The 404 view has NO H1 (H2 "Page Not Found") and no header or footer.
- No loader, cookie banner or pop-up exists. The "Ask Metrik One AI" pill sits bottom-right and is not opened.
- Photos become labelled panels built from CSS/inline SVG. No `<video>` or `<img>` tags, no external requests. All CSS and JS inline. Generic font stacks only.
- Hex colours are visual estimates; measured tokens are listed under §12.

---

# Replica Specification

- URL: https://metrikone.example
- Site type: B2B SaaS company profile — remote device management (RMM) + AI agents
- Observation date: 27 Nov 2026 (13:10–13:12 +03), desktop ~1920×1000

## §1 Identity
- Site name: Metrik One
- Homepage tab title: "Metrik One Remote Device Management"
- Language: English.

## §2 Site Map
- `/` homepage.
- `/pricing` — live. H1 "Find the right plan for your remote device fleet".
- `/about` — 404, tab title "Not Found"; no H1; H2 "Page Not Found".
- `/blog` and `/contact` — 404, identical to `/about`.
- `/careers` — redirects to the homepage (homepage content, same tab title and H1).

## §3 Global Design
- White background and white header; full-width orange announcement bar; orange buttons "Let's Talk" / "Let us show you how"; the words "remote device fleet" in the H1 are orange; dark hero console; black footer with link columns on a dark panel.
- Large H1 with an orange phrase; small eyebrow labels above section H2s; sans-serif body; big stat numbers; light footer text on black.
- The header is not visible in screenshots while scrolling down (hide-on-scroll).

## §4 Announcement Bar and Header
- Orange bar: "New: Metrik One Connect. Remote access made for people and AI →".
- White header: Metrik One logo / "Metrik One home" link on the left; "Platform" (dropdown), "Devices" (dropdown), "Resources" (dropdown), "Pricing", "Metrik One Connect" with an orange "NEW" label; on the right "Login" (dropdown) and the orange button "Let's Talk". A "Skip to content" link exists in the page structure.

## §5 Hero
- H1 "What if your remote device fleet ran itself?" ("remote device fleet" in orange).
- Copy: "POS systems, cameras, kiosks, and more are deployed to lower operational costs. But when they break," [cut off].
- Buttons: orange "Let us show you how" and outlined "Request access now".
- Dark console panel titled "metrik-agent · autonomous session" with a green "LIVE" indicator and four device cards: "Camera / cam-0431", "Kiosk / kiosk-0608", "Smart locker / locker-0192", "POS system / pos-2207", each labelled "Monitoring" at first. Later views show code lines "❯Metrik One agent run --fleet --self-heal" and "async def remediate(dev:Device)->Result:" with "snapshot()" and "diff(state, dev.golden_config)"; Camera goes "Monitoring" → "Issue detected" → "Diagnosing"; Smart locker goes "Monitoring" → "Resolved"; and "FLEET· 2,547 sites · 9,840 devices online".

## §6 Logo Strip
- No heading. Logos: "Posiline", "Tellwave", "True Arc Golf", "Bistrova", "Copella", "Ladle POS".

## §7 Homepage Sections, in Order
1. **Metrik One AI** — eyebrow "Metrik One AI"; H2 "AI agents that notice issues and act on them"; copy "Ask your fleet questions in plain English, let AI agents watch every device around the clock, and ke" [cut off]; link "Explore AI agents".
2. **What Metrik One does** — eyebrow "What Metrik One does"; H2 "The nervous system for the edge". Tabs "AI supervision for unsupervised devices" (selected), "See everything. Resolve anything", "Make sense of your edge infrastructure". Tab copy "Metrik One is designed to see and solve remote device problems 24/7/365 using custom automations or agen" [cut off]. Panel image (world map with dots over the Americas, Europe and Africa) captioned "Live Metrik One console: a North American device fleet resolving issues automatically." with "14,208devices ·2,547sites ·99.1% healthy" (spacing as given). Below: "Find out how Metrik One can lower the cost of service for your organization." with link "Let's Talk".
3. **Downtime causes** — eyebrow "A lower cost way to service remote devices"; H2 "Device downtime: a complicated problem"; copy "Murphy's Law may as well be written for remote technologies: Whatever can go wrong — with touch scre" [cut off]. Six tabs: "18.1% Configuration issues" (selected), "14.5% Network issues", "11.8% Software issues", "10.9% Power issues", "10.6% OS issues", "35% Other causes". Configuration issues panel: H3 "Why configuration issues happen" — "Settings become out-of-sync with golden config", "Manual overrides applied onsite go unreconciled", "Multi-tenant deployments see version drift across sites", "Config rollback failures after failed firmware pushes"; H3 "How Metrik One resolves it" — "Detect – Automatically compare current device state to golden config", "Diagnose – Rank differences by severity, flagging misconfigured fields", "Patch – Metrik One pushes corrected config remotely (no tech dispatch required)", "Verify – Post-patch state confirmed against baseline and auto-close ticket"; "80–90%" with "of misconfiguration issues resolved without dispatching a technician using Metrik One."
4. **Traditional service organisations** — H2 "Traditional service organizations are an outdated way to manage remote devices"; copy "Today, a network operating center, staffed with on-call technicians, manages fleet issues one device" [cut off] and "Instead of triaging tickets and addressing incidents as they come, AI agents support ongoing monitor" [cut off]. Labels "Incremental costs add up" / "from slower response times, on-site service calls, overhead" and "Lower service costs" / "from using Metrik One AI agents to support remote device management". Counters "473" / "devices offline or degraded right now", "315" / "manual actions run by staff today", "0" / "automations + agentic actions today". Diagram caption "A traditional service pyramid reshaping into small teams of Metrik One AI agents that autonomously heal" [cut off], tabs "Traditional Service Organization" (selected) and "Augmented by Metrik One AI", labels "ENGINEERING & PRODUCT", "NETWORK OPERATIONS CENTER (NOC)", "HELP DESK". "+2,533" / "more sites" appears in a later view.
5. **Fleet question** — eyebrow "AI-powered remote device management"; H2 ""How is the fleet doing today?""; copy "Remote device management with Metrik One is different. For one, service teams can connect to the Metrik One" [cut off]. Panel "Ask your fleet — Metrik One MCP assistant concept" with "MCP CONNECTED" and "Ask your fleet…".
6. **Testimonials** — label "What customers say about Metrik One"; tabs "True Arc Golf" (selected), "Bistrova", "OpenGate Alliance", "Roam iQ". Quote: "Metrik One’s agentic AI is doing something we haven’t seen from other analytics or monitoring tools. During the MCP beta, we’ve been able to move from raw operational data to actionable insight much faster, helping us identify trends, investigate issues, and communicate value more clearly." — "Marisol Avent" / "Metrik One Technical Platform Lead at True Arc".
7. **Lower-cost CTA** — H2 "Lower service costs and increase uptime with a smarter device fleet"; "POS systems, kiosks, card readers and more — all get smarter with Metrik One AI."; required email field and button "Let's Talk" (not submitted).
8. **Who it is for** — eyebrow "Who is it for"; H2 "Whatever your business runs on, Metrik One keeps it running"; copy "From POS systems to security cameras to whatever sits at your edge, your team gets one view of every" [cut off]. Cards: "Connected Restaurants" — "Make sure every order’s in with Metrik One. Remote monitor and manage (RMM) your POS systems, kiosks, kitchen display systems, and drive-thru hardware. Every kind of QSR and restaurant technology can be managed from a single platform so that device downtime is minimized" — "Metrik One for Restaurants"; "Connected Retailers" — "Help them shop without the signal drop. Metrik One keeps retail tech running: Self-checkout kiosks, POS systems, digital signage, network gear, and any other retail solutions. Your tech support team gets a central view of multi-" [cut off] — "Metrik One for Retailers"; "Security System Operators" — "Uptime needs security too. For access control panels, intercoms, cameras, and the network infras" [cut off] — "Metrik One for Security"; "Your Connected Business" — "Whatever connected products your business runs on, remote monitor and manage your fleet with ful" [cut off] — "Metrik One for Businesses".

## §8 Pricing View
- H1 "Find the right plan for your remote device fleet" ("your remote device fleet" orange). No announcement bar visible.
- "Starter" — "For growing deployments needing the RMM essentials", "$2500" / "per month", "Includes platform fee and RMM software", "Starts at 500 Devices", "Location Management & Map View", "Agentless Deployment", "Full-Scale Remote Actions", "Get started".
- "Advanced" — "Most popular", "For scaled deployments requiring full RMM capability", "$3750" / "per month", "Includes platform fee and RMM software", "Starts at 500 Devices", "Automated Self Healing & Smart Alerts", "Flexible Health Dashboards", "iOS, Android, and Agent Adjacent Devices", "We’ll tailor pricing based on your mix of devices.", "Get started".
- "Premier" (dark brown card) — "For enterprises needing custom integrations, analytics, and support", "Custom Pricing", "Based on platform needs, device types, and product requirements", "Custom Device Ranges", "Performance Analytics & Reports", "Metrik One Agent Plug-In SDK", "MCP server", "Build a plan with us".
- "Looking for Metrik One Connect pricing?" / "See Connect pricing"; comparison table (Starter / Advanced / Premier) under "Remote Monitoring and Data Analytics" and "Remote Management"; "Frequently asked questions": "Are there any hidden fees or charges I should be aware of?" (answer mentions "hello@metrikone.example") and "Is there a minimum contract length for using Metrik One?" — "All Metrik One plans are for a minimum contract length of 12 months."
- "Ask Metrik One AI" panel: "Tell me about your device fleet and I'll recommend a plan." with prompts "Which plan is popular?", "I have 1000+ devices", "Compare all plans".

## §9 404 View
- Plain white page, large dark document/"!" icon, H2 "Page Not Found", "The page you are looking for doesn't exist or has been moved.", link "Back to home". No header, footer or other content.

## §10 Footer
- "Platform": "AI Agents" (with "NEW"), "Monitor", "Manage", "Automate", "Analyze & Report", "Integrate".
- "Solutions": "Kiosks", "Security Systems", "Digital Signage", "Retail Solutions", "Controllers, IoT, and Printers", "Restaurant Technology", "Custom Product Solutions".
- "Resources": "Resource Center", "Glossary", "Case Studies", "Pricing", "FAQ", "Remote Device Management Guide", "Connected ProductsGuide" (spacing as given), "Metrik One Portal Login".
- "Get in touch": "Subscribe", "Contact", plus four unnamed social links.
- Compliance row: "SOC 2 Type II Compliant" and "ISO/IEC 27001:2022 Certified".
- Bottom row: "©" / "2026" / "Metrik One. All rights reserved." with "Privacy Policy" and "Manage Cookies".
- No street address, email or phone in the footer.

## §11 Flows
- Hero buttons, CTA email + "Let's Talk", pricing buttons and the chat widget were not clicked, filled or opened. No checkout.

## §12 Terminal Inspection (reference only)
- Homepage 413,876 B; one shared site-builder stylesheet plus 23 inline style blocks.
- Fonts: a grotesque display sans (headings), a neutral UI sans (body), coding monos and a handwriting face — build with generic stacks. H1 3.5rem desktop → 2.25rem mobile.
- Colour tokens: brand `#293890`, green `#00b873`, green ink `#08855e`, ink `#1f2733`, ink2 `#454e60`; neutrals `#f9f9fc` `#edeff1` `#d1d8dc` `#94a4ad` `#5a6d79` `#293238`.
- Containers 64rem / 80rem; breakpoints 479 / 767 / 991 px.

## §8A Motion Table
| # | Motion | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Hero console code lines appear | Load | cga-flowmove 1.6s ease-in-out forwards; caret blink 1.05s steps(1) infinite | Verified |
| 2 | Device card statuses change | Load | tile hit 1.1s ease-out; cell ping 1.25s ease-out infinite; vital pop 0.45s cubic-bezier(0.2,0.8,0.25,1) | Verified |
| 3 | Fleet numbers change between views | Load | JS-driven, no CSS counter | Verified |
| 4 | World map changes between views | Scroll | not mappable from CSS | Verified |
| 5 | Header hides on scroll down | Scroll | transform 0.2s ease (sticky) | Verified |
| 6 | Console dark/empty on load, content appears next | Load | flowmove 1.6s ease-in-out | Verified |
| 7 | Downtime cause tabs | Click | tab-fill 10s linear (not clicked) | Unverified |
| 8 | "What Metrik One does" tabs 2 and 3 | Click | not timed | Unverified |
| 9 | Testimonial tabs Bistrova / OpenGate Alliance / Roam iQ | Click | not timed | Unverified |
| 10 | "Ask Metrik One AI" widget | Click | typing 1.3s, caret 1.05s, spin 0.7s, breathe 4.4s | Unverified |
| 11 | Loader / splash | Load | — | Does not exist |
| 12 | Cookie banner | Load | — | Does not exist |

## Responsive
- Only desktop ~1920×1000 was observed; tablet and mobile are not verified. Stack grids and hide the nav links under 767px without new content.

## What Does Not Exist
- No prices on the homepage; no address, email or phone in the footer.
- No loader, cookie banner or pop-up; no live `/about`, `/blog`, `/contact` (all plain 404) and no separate careers page.
- No H1 on the 404 view.

## Build
One self-contained `index.html` with inline CSS and JS and hash routing. The hero console types in its code lines and flips the Camera and Smart locker statuses on a timer using the measured durations; the header hides on scroll down; tabs other than the selected ones show "quote text not verified" / "content not verified" notes. Respect `prefers-reduced-motion` (show the final console state without motion). No external requests.

## Verify
- Announcement bar, header, H1 with orange phrase, console with four devices and "LIVE".
- Six downtime tabs with exact percentages; counters 473 / 315 / 0; "80–90%".
- `#/pricing` shows the three plans with exact prices; `#/about`, `#/blog`, `#/contact` show the header-less 404; `#/careers` shows the homepage.
- No `<video>`, no `<img>`, no external URLs, no cookie banner.
