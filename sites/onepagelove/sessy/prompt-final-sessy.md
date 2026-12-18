# Solstice Works 41 — Open-Source Email Observability Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean developer-tool landing pages: light background, dark dashboard screenshot, pricing grid and FAQ.

## Goal
Build a 1:1 replica of the Solstice Works 41 homepage (solsticeworks41.example), tab title "Solstice Works 41 - Open-source email observability for CMR Mail". One `index.html`. The sub-paths /pricing, /about, /blog, /contact and /careers all show the same plain framework 404 with no heading (§12).

## Rules
- Copy headings, labels, prices and buttons verbatim. Longer body copy and FAQ answers are summarised, not quoted.
- Exactly one H1: "Know what happens after you hit send."
- No testimonials, no cookie banner, no loader, no video, no iframe.
- Background light #fafaf7, dark dashboard panel, dark buttons. Fonts: the system UI sans stack and a system monospace.
- Avatars and the dashboard are drawn with CSS, not images.

---

# Replica Specification

## §1 Identity
Solstice Works 41 — open-source email observability for CMR Mail: track deliveries, bounces, complaints and opens in real time in one self-hosted dashboard. AGPLv3.

## §2 Header
Wordmark "Solstice Works 41"; nav "Product", "Docs", "Deploy", "Learn", "Blog", "FAQ"; "Sign in"; dark button "Deploy Solstice Works 41". Header is fixed.

## §3 Hero
H1 "Know what happens after you hit send."; subheading "Open-source email observability for CMR Mail"; summary line; a row of contributor avatars; "Star Solstice Works 41 on CodeHub" + "⭐ 946"; button "Deploy Solstice Works 41 — it's free and open source"; small "Solstice Works 41 is open source under the AGPLv3 license."

## §4 Dashboard
Dark panel: "Emails"; stat cards "Bounce rate 3.0%", "Bounce rate 1.1%", "Delivery rate 96.9%"; filter "All domains"; table columns "Email", "Status", "Subject", "Domain", "Sent"; side panel "AI Assistant".

## §5 In production
H2 "Up and running in production at"; label "RUNNING IN PRODUCTION AT"; names LaunchRoll, Venture Jobs, MakerLog, Roomify AI.

## §6 Two ways to run
H2 "Two ways to run Solstice Works 41". Card H3 "Self-host, or" — one command, about five minutes, free forever, data on your own infrastructure; "One command. Five minutes. Yours forever."; "Self-host free forever."; button "Deploy your own". Card H3 "Hosted on solsticeworks41.example" — hosted by the team, live in about two minutes, no server; "Solstice Works 41, hosted by us. Live in 2 minutes."; "Cloud starts at $12/mo."; button "Start free". Below: "Run one command. Your own Solstice Works 41 is live in 5 minutes." and "Solstice Works 41 tracks every event from CMR Mail and turns it into a searchable dashboard you actually use."

## §7 Features
H2 "Everything you need to see what's happening with your email"; labels: Real-time delivery tracking; Bounce & complaint monitoring; Full message inspection; Live event stream; AI-powered debugging; Open source & self-hosted; Every email. Every event.; Search by anything; Filter by domain, status, or recipient; AI debugging assistant; Open source and self-hosted. Then H2 "Debug every delivery like it's production. Because it is."

## §8 Pricing
H2 "You shouldn't pay more per email just to see if they landed" + summary. Four plans: Free $0 (Up to 1,000 emails/mo; 1 project; 30-day retention); Starter $12/mo (Up to 10,000 emails/mo; 3 projects; 90-day retention); Pro $49/mo (Up to 50,000 emails/mo; 10 projects; 1-year retention); Growth $99/mo (Up to 250,000 emails/mo; Unlimited projects; 2-year retention).

## §9 FAQ
H2 "Frequently asked questions"; ten H3 questions with summarised answers: "How much does Solstice Works 41 cost?", "Can I switch between self-hosting and Solstice Works 41 Cloud?", "Do I need to know Ruby to use Solstice Works 41?", "How do I set up Solstice Works 41 to track my emails?", "Does Solstice Works 41 need access to my email content?", "Why not just use CloudMeter or CMR metrics?", "What database does Solstice Works 41 use?", "Can I use Solstice Works 41 in production?", "Can AI agents use Solstice Works 41?", "What events can I track?"

## §10 Deploy
H2 "Deploy in five minutes"; "Run one command. Solstice Works 41 deploys in minutes, no matter how you run it."

## §11 Footer
Columns H3 "Product" (Features, Pricing, Changelog, About); "Docs" (Getting started, Configuration, Solstice Works 41 Cloud, Solstice Works 41 AI); "Deploy" (Deploy on Railyard, Deploy on Rendr, Deploy on Flyhost, Deploy with Containers, API Reference); "Learn" (Blog, MCP Server, FAQ, CodeHub, Contact). "© 2026 Solstice Works 41. All rights reserved." and "Built by Noor Valen".

## §12 404 page
White, no heading: watermark "404", red "Not Found", "The page you were looking for doesn't exist.", "You may have mistyped the address or the page may have moved. If you're the application owner check the logs for more information." No links, nav or footer. Not part of the single-file build.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Default transition (colour, background, border) | 0.15s | cubic-bezier(.4,0,.2,1) | verified |
| 2 | Transform transitions | 0.15s | cubic-bezier(.4,0,.2,1) | verified |
| 3 | Fixed header | no motion | none | verified |
| 4 | Keyframe animations | none in CSS | none | verified |
| 5 | Loader | none | none | verified |

## Responsive
Utility-CSS breakpoints: pricing 4 → 2 → 1 columns, two-ways cards stack below 768px, dashboard table scrolls horizontally on small screens, nav collapses to wordmark + button.

## What Does Not Exist
Testimonials, loader, keyframe animation, video, iframe, cookie banner, newsletter. No prefers-reduced-motion rule in the source (add one in the build anyway).

## Build
One `index.html`, inline CSS/JS, system font stacks, CSS-drawn dashboard and avatars, FAQ with `<details>`. Respect prefers-reduced-motion.

## Verify
- One H1; four prices $0 / $12/mo / $49/mo / $99/mo; ten FAQ questions; footer credit "Built by Noor Valen".
- No external resources.
