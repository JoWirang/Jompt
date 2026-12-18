# SignalOps Works — Enterprise AI Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds enterprise product sites exactly as observed, without redesigning or inventing anything.

## Goal
Build a 1:1 replica of the SignalOps Works homepage (signalopsworks.example), a fictional maker of AI coding agents for the enterprise: a white, black-and-orange, terminal-flavoured long page. One `index.html`, English copy verbatim.

## Rules
- Copy text verbatim, including truncations marked "…".
- Add no pages, prices, statistics, testimonials or sections that are not in this specification.
- Replace every photo, video and logo image with a labelled panel, CSS gradient or inline SVG. No `<video>`, `<audio>` or external files.
- Text listed as "page-text-only" was never visible on screen: do not build it as a verified section.
- Generic font stacks only: a neutral sans for copy, a monospace for labels, buttons and the code line.
- Respect `prefers-reduced-motion`. No loader and no cookie banner (none was visible).

---

# Replica Specification

## §1 Identity
- Name: SignalOps Works. Tab title: "SignalOps Works | Agent-Native Software Development". Language: English.
- Type: long single-page enterprise product site; sub-pages /pricing, /contact and /careers exist; /about and /blog are the site's own 404 page.
- Palette: white dominant (#fafafa / #eee), black text and buttons (#020202, #101010), orange accents on labels, grey dot-grid panels. Radii mostly 4px and 20px. Container max width 1440px; 12-column grid on desktop.

## §2 Header
Fixed white bar. Left: asterisk/flower mark and "SignalOps Works" wordmark. Nav: "Product >", "Enterprise >", "Pricing", "News", "Company >", "Docs". Right: globe icon, "SIGN IN", "CONTACT SALES" (outlined), "DOWNLOAD" (solid black). Dropdowns were not opened.

## §3 Hero
- H1, uppercase, letter-spacing -0.04em, clamp up to 4rem: "AI CODING AGENTS FOR THE ENTERPRISE". It forms out of random characters (scramble) on load.
- Sub-copy stays as random characters in every capture (for example "Mo0;? ]3*0~*7:} 3#; ]%/").
- Buttons: "DOWNLOAD FOR LINUX", "Other downloads", "BOOK DEMO →". Code line "curl -fsSL https://signalopsworks.example | sh" with a "Copy code" button.
- Media: a large black square that turns into a grey dot-grid panel (dot pattern slides, 2s linear infinite).
- Customer wordmarks in two rows, no heading: Norvale, Ridgeway Bank, Tellspan, Arcform, Basaltine, payvane, Kettlepay., hexa, wintrel, CORVANTA, DASHWAY, Medvale, Overstride, Proffer, quarq, NHQA.

## §4 Foundation
Heading "The foundation for your software SignalOps Works"; sub-copy "Plan, build, review, and ship software with autonomous agents across desktop, terminal, web, and CLI". Three pillars:
1. "01 CONTROL" — "Sovereign, Model-Independent Intelligence" — "Control where your system runs, how it learns, and which models it uses."
2. "02 GOVERNANCE" — "Trusted, Governed Self-Improvement" — "Deploy a governed system that continuously turns enterprise signals into validated production softwa…"
3. "03 VALUE" — "Measurable Business Value" — "Connect engineering adoption and effectiveness to growth, profitability, risk, and business performa…"

## §5 Models
Heading "Move freely between open and closed models"; copy "Switch providers in a config change. Run several in parallel for redundancy. Bring your own endpoint or your own weights. SignalOps Works never locks you to a vendor." Moving marquee of model chips: Corva, Gemmel, Grove, Kiro, DeepSound, Mistrel, GLT, GLT-Open, GLX, Quill, Lumo, and "+ Any LLM via OpenLattice, Anvilic, or custom endpoints".

## §6 Build cards
Heading "Build your software SignalOps Works"; copy "Turn enterprise intent and codebase context into validated production software. Use SignalOps Works to plan, build, and validate changes, while your team sets the goals and policies." Eight cards, each with a blank white image box above:
- "Analytics" — "Track adoption and consumption per developer and per team, with real-time usage metrics and exportable reports."
- "SignalOps Works Computers" — "Purpose-built hardware that runs your agents locally with dedicated compute, keeping state persistent across sessions."
- "Agent Readiness" — "Measure your organization's readiness score and track progress across every repository over time."
- "Mission Control" — "Monitor active missions, track worker progress, and view detailed execution logs in real time."
- "Automations" — "Put repetitive engineering work on autopilot with agents that plan, execute, and validate on a shared context."
- "Model Routing" — "Route every task to the best model for the job, balancing quality, speed, and cost automatically."
- "Code Review" — "Get a thorough review on every pull request, with inline comments that catch real issues before they merge."
- "AutoWiki" — "Give every repository a living wiki that stays current as the code changes, so anyone can navigate the system."
A long empty white span (about three screens) follows.

## §7 Use cases
Heading "Your software SignalOps Works can run 24/7". Four cards numbered 05–08 with blank images: "Software for the Enterprise" — "Build, review, and ship code faster, using SignalOps Works to…"; "Cybersecurity" — "Ship secure software faster with AI-assisted reviews and…"; "IT Support" — "Speed up support and onboarding with context from across…"; "Financial Services" — "Build reliable, auditable financial software faster, with…".

## §8 News, CTA and footer
- News: orange-dot label "NEWS", heading "SignalOps Works news & updates", controls "←", "→", "ALL NEWS →". Cards, each with "READ MORE →": "How Norvale Used SignalOps Works to Post-Train Nimbus-7"; "How Wintrel Uses SignalOps Works to Reimagine Software Engineering"; "How Deployment Flexibility and Model Choice Shaped Basaltine's Software SignalOps Works…"; "How Corvanta Is Building Its Own Software SignalOps Works" (partly off the right edge).
- CTA: black card on the left, "Ready to build the software of the future?" and "START BUILDING →".
- Footer (black): "Resources" — News, Events, Case Studies, Docs, Contact Sales, Open Source, SignalOps Works for Science; "Company" — Careers, Enterprise, Security, Trust Center, Partners, The Guild; "Legal" — Privacy Policy, Terms of Service, SLA, DPA; social "Microblog", "Worknet", "CodeHub"; language "English", "日本語"; "@signalopsworks.All rights reserved." (no space). Small mark and wordmark bottom left.

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Hero text scramble then fade-up (opacity 0→1, translateY 14px→0) | load | JS-driven, duration not measured | verified |
| 2 | Hero media: black square to sliding grey dot grid | load | 2s linear infinite | verified |
| 3 | Model chip marquee | continuous | not measured | verified |
| 4 | Sections fade in | scroll | .42s cubic-bezier(.22,1,.36,1) | verified in CSS |
| 5 | Nav dropdowns, pricing toggle, news arrows | click | not observed | not verified — do not build |
| 6 | Cookie dialog | load | — | not present |

## Responsive
Only desktop was observed. Collapse grids to one column below 768px and hide the nav links except the "DOWNLOAD" button.

## What Does Not Exist
No pricing or statistics on the homepage, no loader, no cookie dialog or pop-up, no large footer wordmark, no connectors / case study / testimonial sections (page-text-only).

## Build
One `index.html` with inline CSS and JS: scramble on the H1, dot-grid hero panel, CSS marquee, blank card image boxes, empty white span, IntersectionObserver fade-ins.

## Verify
- Order: header, hero, logos, foundation, models, build cards, empty span, use cases, news, CTA, footer.
- No external requests, no `<video>`; reduced motion stops the scramble, marquee and dot slide.
