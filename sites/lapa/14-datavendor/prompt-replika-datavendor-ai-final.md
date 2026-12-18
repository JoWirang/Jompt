# Threadline Craft — Data Marketplace with SaaS-style Landing (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild Threadline Craft (threadlinecraft.example), a fictional marketplace that matches data, code and technical expertise with AI companies, exactly 1:1, without adding, changing or "improving" anything.

## Goal
Build a self-contained dark replica of the homepage (`index.html`) plus skeleton Estimator tools and For buyers views (header + footer + honest marker only). English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim: "Monetize your data supply" and "The new gold rush" stay as written. Do not fix typos.
- Do not change numbers: "$5,000,000" never becomes "$5.000.000" or "$5M"; "$220,000" / "$110,000" stay two separate, unlabelled figures (which is list and which is sale is not labelled on the source). "© 2026 Threadline Craft" stays 2026.
- Add nothing: no subscription pricing table (the site has none), no cookie banner, newsletter, badges, tickers or arrows beyond this spec.
- The FAQ is a collapsed accordion. Do not invent FAQ answers, except the one observed.
- Keep the multi-page architecture. Keep "Buy data and expertise directly from vendors, at transparent prices." inside the "Buy" section.
- Font weights were not verified; never extra-bold.
- Only the verified motion below exists; do not build an autoplay marquee.
- Hero images were not verified: use gradient/halftone stand-ins.

---

# Replica Specification

## §1 Identity
Threadline Craft — threadlinecraft.example — data marketplace / directory with a SaaS-style landing. Categories: Artificial Intelligence, Software, Development Tools, Fintech, SaaS. Colour: black. Typeface: a neutral grotesque sans (generic system stack). Description: "Threadline Craft matches valuable data, code, technical expertise with AI companies that need high-quality training and evaluation supply. Sell codebases, tasksets with their RL environments, and raw data — by Halden Labs." Colours (estimates): background #0A0A0A, panel #111111, white text #FFFFFF, secondary grey #8A8A8A, lines #262626. Layout is an approximation of a dark SaaS landing.

## §2 Nav and hero
Nav: "Product", "Buy data", "Estimator", "Blog", "Sign in", "Start selling".
Hero headline (once): "Monetize your data supply". Subcopy: "Threadline Craft matches valuable data, code, technical expertise with AI companies that need high-quality training and evaluation supply." Buttons "Start selling", "Buy data" (live capture also showed "Access marketplace" / "Estimate your assets"). Hero art: a halftone cube/cloud.
Scroll headline revealed word by word from grey to white: "Less than 0.01% of the world's data is public… couldn't reach." with "couldn't" underlined in a wavy orange line.

## §3 "Buy" and asset list
"Buy data and expertise directly from vendors, at transparent prices." — "Buy data". Tabs "Codebases" / "Corpora data" / "Raw data" (switch with scroll position) and "Tasks" (task cards: Legal $42k, Code review $65k, Medical $55k…). Ten asset cards, each with two unlabelled figures and tags "In demand" and "In stock":
1. "Agentic coding & SWE RL taskset" — "$220,000" — "$110,000"
2. "The CodeBench Verified dataset" — "$110,000" — "$55,000"
3. "Private high-value coding datasets" — "$2,000,000" — "$1,000,000"
4. "Agentic software engineering RL taskset" — "$400,000" — "$200,000"
5. "The CodeGym RL Taskset" — "$240,000" — "$120,000"
6. "Agentic Desk-world software RL taskset" — "$240,000" — "$120,000"
7. "Private expert-coded datasets" — "$400,000" — "$200,000"
8. "Agentic shell-bench RL taskset" — "$240,000" — "$120,000"
9. "Private CodeBench taskset" — "$5,000,000" — "$2,500,000"
10. "RL taskset for SWE agent trajectories" — "$3,000,000" — "$1,500,000"
A dot-grid section shows a lens distortion following the cursor with a tooltip naming the data type ("finance reasoning sets").

## §4 "How it works", "Sell", "The new gold rush"
- Large numerals 1 and 2 made of dot-art. "1 Apply and list — Apply to become a seller, or share your data with us." / "2 Get paid — Threadline Craft matches your assets with the right AI labs. Payments go out through our secure system." / "3 Track your earnings — Track your listing, matches, and payouts in real time." Buttons "Start selling", "Buy data".
- "Sell codebases, tasksets with their RL environments, and raw data." — "Start selling".
- "The world's leading AI labs are hungry for data — and they're paying top dollar. Threadline Craft connects you directly to them." — "Start selling".

## §5 Testimonials
"Threadline Craft helped me sell my coding datasets for $2M. The process was smooth and the payouts were fast." — Arlo, Data Scientist. "I sold my RL taskset for $500K. Threadline Craft's team was incredibly helpful throughout the process." — Sena, ML Engineer. "Threadline Craft is the best platform for selling AI training data. I've made over $1M in sales." — Jonah, AI Researcher.

## §6 FAQ
Collapsed: "How do I sell my data?", "What types of data can I sell?", "How much can I earn?", "How do I get paid?", "Is my data secure?", "What are the fees?", "How do I buy data?". Observed open item: "Is Threadline Craft part of Halden Labs?" — "Yes. Threadline Craft is Halden Labs' marketplace…", chevron flips up.

## §7 Footer
Product (Buy data, Estimator, Blog), Company (About, Contact, Careers), Legal (Privacy Policy, Terms of Service), socials X, LinkedIn, GitHub. Theme tabs System/Light/Dark (effect not observed). "© 2026 Threadline Craft. All rights reserved."

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Page load | load | Renders instantly, no preloader |
| 2 | Rest | auto | No continuous motion |
| 3 | Headline grey→white, word by word | scroll | Reveal with wavy orange underline |
| 4 | Supply-type tabs | scroll | Codebases → Corpora data → Raw data |
| 5 | Dot-grid lens + tooltip | pointer | Distortion follows the cursor |
| 6 | Dot-art numerals 1 and 2 | scroll | Shown in "How it works" |
| 7 | "Tasks" tab | click | Card panel swaps instantly |
| 8 | FAQ item | click | Expands instantly, chevron flips |
| 9 | Hover "Access marketplace" | hover | No visible change |

## Responsive
Desktop only was observed; tablet/mobile unverified. Stack cards to one column under 800px.

## What Does Not Exist
No subscription pricing, forms, popups, cookie banner, newsletter, video, language switcher, filters, sort or pagination. Not opened: Estimator tools and For buyers content, FAQ answers (except one), gated account pages. Asset prices are a 22 Nov 2026 snapshot.

## Build
HTML + CSS + JS, self-contained, no external requests. Skeleton pages for Estimator tools and For buyers with honest markers. Respect prefers-reduced-motion.

## Verify
Compare side by side, page by page. Report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low), ordered from wrong architecture, to missing elements, to paraphrased copy, to small details.
