# SyncHarbor One — Open-source Website Builder Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds dark SaaS landing pages 1:1: black canvas, white type, pill buttons, a large product-editor screenshot as the hero visual and a four-card pricing row.

## Goal
Build a 1:1 replica of the SyncHarbor One homepage, a fictional open-source website builder and CMS with AI agents. One self-contained `index.html`. English copy verbatim.

## Rules
1. Copy text verbatim; do not paraphrase, re-case or fix punctuation.
2. Keep every number and price: Cloud Free $0 forever; Basic $10/mo billed yearly ($120) or $15/mo billed monthly; Pro $25/mo billed yearly ($300) or $30/mo billed monthly; Open source free forever. All prices in USD.
3. Add nothing: no extra sections, cookie banner, newsletter, eyebrow labels, marquee or decoration.
4. The Monthly / Yearly toggle changes the Basic and Pro prices. The hero editor is a static visual; do not claim interactivity inside it.
5. Colours and fonts were described in words only: black background, white text, grey secondary text, an orange dot on the version pill, a lighter dark-grey highlighted Pro card. Use a generic sans stack.
6. No external resources, no `<video>`, no `<img>`; the editor screenshot is drawn with HTML/CSS. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "SyncHarbor One" (white logo with a small square mark). Site type: SaaS landing page for an open-source website builder & CMS. A light-themed Docs site exists separately (not built here).

## §2 Header (black)
Left logo; centre "Docs", "Pricing", "Releases", "Discord", "GitHub 8" (small icons); right text link "Login" and white pill "Sign up".

## §3 Hero (black, centred)
Pill "1.43.7 Latest" with an orange dot (briefly "0.0.0 · Latest" while loading). H1 "Build and publish your website with AI." Sub "An open source website builder and CMS — where AI agents, code, and content come together to build exceptional websites." Buttons: white pill "Start free", dark outline pill "Book a demo". Small grey line "Free forever for the open source version · No credit card required".

## §4 Editor demo (hero visual)
Large editor screenshot filling the hero width. Top bar: "Meridian" / "Templates" / "Pages" / "Components", "Deploy", "Open website", "Publish". Left "Layers" tree: "Home", "Header", "Hero", "Featured section", "Team", "Call to action", "Footer", "Hero Section", "Feature Grid", "Testimonials", tab "Components". Canvas: light template "Meridian" with nav "Product, Pricing, Testimonials, About", headline "Crafting Timeless Interiors", buttons "Book a consultation" / "View our work", project images. Right "Agent" panel: field "Describe the site you want…", chips "Add a new section", "Add FAQ section", "Update content". Floating help card "Sam" / "Ask SyncHarbor One" bottom-right.

## §5 How it works
"01 Build with AI" — "Start with a prompt, then guide the agent while it builds. Iterate fast and watch your site come to life as you chat."
"02 Build with code" — "Extend the Agent with React, Vue, and TypeScript. Full control over your code and data."
"03 Self host anywhere" — "Deploy on your own infrastructure, or use SyncHarbor One Cloud. Own your data and your code."

## §6 Features
Heading "Your website's new best friend: AI Agents" (body copy not captured). Blocks "Build and manage" (sections and collections) and "Publish anywhere" (self-host / SyncHarbor One Cloud).

## §7 Pricing — "Simple pricing"
Toggle Monthly / Yearly, default Yearly. Four cards:
- "Cloud" / "Free" — "$0" "forever" — "SyncHarbor One self-hosted, free forever." — "1 project", "1 team member", "Community support", "500 AI credits (free one-time)" (bar ~1/3, "500 credits") — "Start for free".
- "Basic" — "$10" /mo, "Billed yearly · $120" (monthly: "$15", "Billed monthly") — "For creators and side projects." — "Unlimited projects", "10 team members", "Priority support", "1000 AI credits / month" (bar ~1/2), "Custom domains", "Team collaboration" — "Start free".
- "Pro" (highlighted, white button) — "$25" /mo, "Billed yearly · $300" (monthly "$30") — "For professionals and small teams" — "Unlimited projects", "Unlimited team members", "Priority support", "3000 AI credits / month" (full bar), "Custom domains", "Team collaboration", "Team collaboration & roles" — "Start free".
- "Open source" — "Free forever" — "Self-host SyncHarbor One for free, forever." — "Unlimited projects", "Unlimited team members", "Self-hosted", "Community support" — "Get started".
Below: "All prices in USD. AI credits reset monthly. Need more? Contact us." and "Do you need more credits? → Check our plans".

## §8 Community — "Loved by a growing community"
Six rounded dark cards, three-column masonry, quote + name bottom-left + avatar bottom-right:
- "We moved to SyncHarbor One because we wanted full control over our code and data. The AI agents make building websites feel like magic." — "Eden Charvel"
- "SyncHarbor One is the first website builder that feels truly open. We can self-host, extend with code, and use AI to move faster." — "Yannis"
- "The AI agent is incredible. It built our entire site in minutes, and we could edit everything in code." — "John Wills"
- "SyncHarbor One's open source approach gives us the freedom we need. No lock-in, no limits." — "Michaël"
- "SyncHarbor One is a game-changer for our agency. We build client sites faster than ever, and the AI agents handle the boring parts." — "Sofia"
- "The combination of AI and code is perfect. We get the speed of AI and the control of a real codebase." — "Jérôme"

## §9 Footer (black)
Columns: Product (Pricing, Templates, Features, Changelog, Roadmap); Resources (Docs, Community, Blog, Support, Status); Company (About, Careers, Contact, Press, Legal); Compare (SyncHarbor One vs. Flowsite, SyncHarbor One vs. Framewise, SyncHarbor One vs. PressBase); social icons (X, GitHub, Discord, LinkedIn, YouTube). Big wordmark "SyncHarbor One". Bottom "© 2025 SyncHarbor One. All rights reserved." / "Privacy Policy" / "Terms of Service".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero and sections fade in | Load / scroll | Verified | not recorded |
| 2 | Version pill "0.0.0 · Latest" → "1.43.7 Latest" | Load | Verified | not recorded |
| 3 | Monthly / Yearly toggle switches prices | Click | Verified | not recorded |
| 4 | Animation inside the editor demo | View | Not observed | — |
| 5 | Loader, cookie banner, pop-ups | — | Does not exist | — |

## Responsive
Pricing 4 → 2 → 1 columns; testimonials 3 → 1; nav collapses to logo + "Sign up" under 800px; editor demo scales down and hides side panels.

## What Does Not Exist
No cookie banner, newsletter, loader, marquee or extra sections.

## Build
One `index.html`, inline CSS/JS, generic sans, links to "#".

## Verify
Yearly shows $10/$25 with "Billed yearly · $120 / $300"; Monthly shows $15/$30 "Billed monthly"; all copy matches; no external URLs.
