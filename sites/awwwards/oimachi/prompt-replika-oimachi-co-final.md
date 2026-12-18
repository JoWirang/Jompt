# KinetixOps Prime — Two-Person Digital Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, white, typographic studio sites with text-scramble headings, live clocks, cursor tooltips and looping tickers.

## Goal
Build a 1:1 replica of the KinetixOps Prime homepage (fictional studio, https://kinetixopsprime.example) plus its About panel overlay. A Havnby-based studio of two people, Aksel and Tobias, working across branding, websites and AI design. One `index.html`, English copy verbatim.

## Rules
- Copy verbatim, keep the source's grammar ("care", "enables", "shapes", "starts", "clients").
- Text cut off in the source stays cut off with "…"; do not complete it.
- White background, black text, clean sans for body and headings, italic serif for emphasis words ("ambitious", "curiosity"), small mono labels. Generic font stacks only.
- The live clock runs on real time ("HH:MM Havnby"), never hardcoded.
- Video testimonials are labelled grey panels with an inert "Play video". No `<video>`, no external resources, no cookie banner, no preloader.

---

# Replica Specification

## §1 Identity
KinetixOps Prime, a two-person design and build studio. English. Observed live on desktop.

## §2 Header
Logo; nav "Work", "Services", "Posts", "Products", "About", "Contact"; dark/light toggle (sun icon); "SiteFlow Partner", "Book a meeting", "Book a call", "hello@kinetixopsprime.example", "(+00) 0000 0001", live clock "14:03 Havnby".

## §3 Hero
Heading "Branding, Websites & AI Design. Havnby Studio." revealed with a text scramble. A large empty white card fills the left (labelled placeholder). About card: "About KinetixOps Prime — KinetixOps Prime is a Havnby design studio for brands, websites, and AI design. Two people, Aksel and Tobias, shaping brands and websites built to scale."

## §4 Insights
- "Insight · Aug 17 — KinetixOps Prime is now a B-mark certified agency"
- "Insight · Jul 17 — SiteFlow & AI coding: building websites in 2026 — For serious B2B marketing sites we still choose SiteFlow. For tools, prototypes, and experiments we b…"
- "Insight · May 6 — When AI photography beats stock"
- "Insight · May 4 — The Small Studio Advantage In The AI Era"
- "Insight · Sep 8 — AEO & GEO: How to stay visible in the age of AI search"

## §5 Work
"Partnering with ambitious teams to build relevant digital experiences in the age of prompting." — "Explore all". Cards: "Velora — Fintech", "Marinex — Maritime", "Netquill — Networks — Brand and website to position Netquill as best in class in global network optimization.", "Antfield — Pharma — A scalable, brand platform uniting Antfield's products and empowering marketers to drive conversion.", "Kickline — Sports Tech — Scalable SiteFlow components and advanced multi-language setup for a fast-growing sports tech brand." Hover shows a small white pill beside the cursor: "Open Velora", "Open Antfield"…

## §6 Testimonials
"An award-winning studio that care about good work and developing relationships that enables it." Two video panels with "Play video": "Arlo Jensen — Founder, Open Fields Studio" and "Rune Kallen — CPO, Antfield". Hover pill "Listen to Rune".

## §7 Experiments
"Our experiments, products and curiosity shapes new ways of working." Looping ticker: "ASCII / Design Tool", "Sketch / Client Project", "AIAssistant / Internal", "Noteworthy / Concept", "Sake Research", "ImageForge / Exploration", "GEO Workspace / Tool", "Japan Posters / Concept", "Hubform / Product", "Warlock Island / Game", "SuppStack / Product", "FlowGuide / Template", "Flowie / Logo", "yearr / Product Concept", "STEEP / Product", "Shufflebook / Platform", "Tote Bag / Merchandise".

## §8 About panel (overlay opened from "About")
"/ June 2026", "About KinetixOps Prime", "We are Aksel and Tobias, the two people behind the studio…", "Small by choice — No layers. No middlemen. When you work with KinetixOps Prime, you work with the two people doing the strategy, the design, and the build.", "Are you the right fit to work with KinetixOps Prime?" with ten statements (e.g. "You prefer ideas that move quickly into action.", "You value a long-term relationship over a one-off project."), "If that sounds like you, let's talk.", "Work with KinetixOps Prime — Let's talk about your project."

## §9 Footer
"KinetixOps Prime© is a Havnby-based digital design studio working across brands, websites, and AI design." Portraits "Tobias Lund — Founder & Builder", "Aksel Holm — Founder & Builder". Columns Work, Services, Products ("STEEP", "Hubform", "FlowGuide™"), Posts. "Want a peek at how we could collaborate?", "Book a call", email, phone, live clock. No copyright year. Small blue "SiteFlow" badge bottom right.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load + in view | Headings | Text scramble locks letter by letter | Verified | not measured; use 1.2 s |
| 2 | Auto | Experiments ticker | Continuous horizontal loop | Verified | not measured; use 40 s linear |
| 3 | Auto | Clock | Ticks with real time | Verified | 1 min per tick |
| 4 | Hover | Work cards, videos | Cursor pill tooltip | Not verified | follow cursor |
| 5 | Click | Theme toggle | Swaps light/dark | Not verified | 0.3 s |

## Responsive
Desktop observed. Stack columns under 900px.

## What Does Not Exist
Cookie banner, preloader, video autoplay, copyright year.

## Build
One `index.html`, inline CSS and JS: scramble, clock (Havnby = Central European time), ticker, cursor pill, theme toggle, About overlay. `prefers-reduced-motion` disables scramble and ticker.

## Verify
Copy matches including cut-offs; clock updates; no external requests, no `<video>`.
