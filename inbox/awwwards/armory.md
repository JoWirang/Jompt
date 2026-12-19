---
title: Neuralforge
sourceUrl: https://armory.framer.ai/
siteType: Agency & Studio
author: agot
tags: ai-agency, dark, dashboard, agents, marquee
---

# Neuralforge — AI Agency and Agent Platform Site

## Role

You are a senior front-end engineer and motion designer. Build a complete, polished, dark AI-agency homepage with pricing, about, projects, articles, and contact shells, matching the layout, density, dashboard-panel aesthetic, and motion behaviour described below, while using only the fictional brand, fictional clients, fictional people, and fictional figures in this prompt.

## Goal

Recreate a near-black, white-on-black AI agency site: a hero with a slowly moving dark three-dimensional block background and a scrolling client-logo marquee, four feature cards, animated statistics, case studies, a visual agent-builder canvas panel, a dense product-statistics dashboard, an approach trio, auto-rotating product-feature tabs, an integrations grid, testimonials, articles, a tabbed FAQ, a newsletter block, and a large footer. Include a fullscreen split menu overlay and the sub-page shells named below.

## Rules

- Use only the fictional name Neuralforge and the fictional clients, people, products, and copy supplied here. Never use a real agency, insurer, software brand, model name, or person name.
- Every image, logo, portrait, map, and video is a labelled placeholder. Client and integration logos are plain fictional wordmarks in text, never reproduced artwork. The hero background is a generated dark block-wave visual or a labelled video placeholder, muted, looping, and inline.
- Money amounts are written in words, for example 1,500 US dollars per month, never with a currency symbol or code. Figures are fictional marketing claims; keep the deliberate inconsistencies described below instead of resolving them.
- Contact details use a reserved example domain placed mid-sentence, for example write to info@neuralforge.example for project enquiries, and keep that pattern whenever an address appears. Phone numbers are fictional and formatted as plain text.
- Motion values in the motion table are measured. Where a row says "not recorded", implement a sensible equivalent and label it in code comments as an estimate.
- English only, no language switcher, no theme switcher, no cookie banner.

# Replica Specification

## §1 Palette and type

Measured palette from the served page tokens:

- Near-black `#060606` — page background and video placeholder background, with a 50 percent variant `#06060680` and a 6 percent variant `#0606060F` for overlays.
- Panel black `#0A0A0A` and raised panel `#1A1A1A` — cards and dashboard tiles.
- White `#FFFFFF` — primary text. Soft whites `#FFFFFFD9`, `#FFFFFFA6`, `#FFFFFF80`, `#FFFFFF33`, `#FFFFFF1A`, and `#FFFFFF0F` — secondary text, hairline borders, and translucent fills.
- Signal blue `#0099FF` — the single accent, used sparingly for highlights and active states.
- Dark grey `#222222` — borders and muted surfaces. Black `#000000` — deepest panels and the menu overlay left half, contrasted by a light grey right half in the menu.

Typography: geometric display sans in the Geom and Orbitron families for headings and numerals, mono accents in Fragment Mono, Geist Mono, and IBM Plex Mono for labels, statistics, and canvas tags, and neutral sans in Inter, Inter Display, and Manrope for body copy. Headings are tight and uppercase-leaning for eyebrows such as STATISTICS, CASE STUDIES, OUR PRODUCT, PRODUCT STATISTICS, OUR APPROACH, PRODUCT FEATURES, INTEGRATIONS, TESTIMONIALS, ARTICLES, FAQ, and GET STARTED. The single homepage H1 reads "Power your future with AI"; rendered at a 390px viewport it measures 54px. Statistic numerals are oversized mono. Cards use thin translucent borders, small radius, and dense internal padding; the overall feel is a telemetry dashboard rather than a marketing brochure.

## §2 Header and menu overlay

Header: lowercase fictional wordmark "neuralforge" at the left linking home, a two-line hamburger button at the top right, and a small "Made with a site builder" badge pinned at the bottom right of the viewport. Activating the hamburger opens a fullscreen split overlay: the left half is black with a large H3 "Seamlessly connect your custom data to leading language models" and a fictional street address below; the right half is light grey with QUICK LINKS (Home, Pricing, About, Projects, Articles, Contact Us), OTHER LINKS (Terms and Conditions, Privacy Policies, Hire via a talent platform, Book A Call), a labelled building-image placeholder, four social icons, and the current date. A close X at the top right dismisses the overlay and returns to the hero. Terms and Privacy links deliberately lead to the 404 shell described in §12, preserving the broken-link behaviour of the reference.

## §3 Hero

Dark full-viewport hero over a slowly moving three-dimensional block and wave background; blocks shift and blur slightly on scroll. The served page references several muted looping video files for hero and section backgrounds, so a labelled looping video placeholder with object-fit cover is an acceptable substitute. Content: H1 "Power your future with AI", sub-copy "Deploy custom enterprise agents and automate complex workflows. Scale your intelligence with Neuralforge today.", a white-outline button "Build A Workflow" linking to contact, a right-hand service list (AI Strategy, Custom Agents, Process Automation, Data Intelligence), and an H3 "Seamlessly connect your custom data to leading language models." Along the hero base, a continuously scrolling horizontal marquee of five fictional client wordmarks: Northcare Health, Meridian Assurance, Bluepeak Benefits, Harbor Pharmacy, and United Wellness. There is no intro or loading screen; the hero appears immediately, already animated. Hovering the main button produced no discernible visual change, so keep its hover state minimal.

## §4 Feature cards and statistics

Four feature cards without a section heading: Secure Guard, fortifying deployments with robust security protocols; Agent Build, tailored agents for specific needs; Cloud Scale, infrastructure optimisation for high-traffic AI applications; Data Mining, turning raw information into actionable intelligence. Each card has a small icon placeholder and one or two sentences.

STATISTICS section: eyebrow, a line beginning "Quantifiable impact across every deployment. We measure success by the speed and scale of your neural systems", a View Report link, and three count-up statistics, each duplicated in the document structure: 12ms average latency for real-time inference, 10x increase in manual task processing speed, and 99 percent uptime for critical agent infrastructure. A "2 Minutes Watch" clickable element sits in this area; do not wire it to real media. Preserve the observed inconsistency: in one scrolled view the same statistics read 7ms, 6x, and 61 percent, apparently a mid-count-up state, so animate counts from zero to the final values and let intermediate values be visible during the count.

## §5 Case studies

Eyebrow CASE STUDIES, H2 "Proven neural solutions", and copy about partnering with industry leaders to deploy bespoke agents. Three 2026 case cards for fictional clients: Northcare Smart Health Systems, revolutionising patient care through predictive analytics; Meridian Health Data Ecosystem, automating member data management; Bluepeak Neural Care Network, deploying a custom language model to automate provider relations. A More Projects link leads to the projects shell, which lists five cases, adding Harbor Supply Chain Hub, deploying real-time supply chain AI across 10,000 pharmacies, and United Wellness Security Protocol. The Northcare detail shell preserves a deliberate figure mismatch: large display statistics read 36 million US dollars, 561 percent, 33x, and 67, while the copy below claims over 50 million US dollars in fraud savings, 40 percent faster claim processing, 12x faster claims, and 15 plus data sources, with outcomes of 40 percent faster claims, 62 percent fraud-detection accuracy improvement, and 35 percent patient-satisfaction rise. Keep both sets exactly as written here and do not reconcile them.

## §6 Product canvas

Eyebrow OUR PRODUCT, H2 "Build logic at scale", copy about designing, deploying, and managing sophisticated AI workflows through an intuitive visual interface. Tabs labelled AI AGENT and AI CHAT sit above a node-canvas panel with dotted sphere decoration and node labels: STACK, AGENT MODE, UNTITLED, Email Trigger, If, Edit Fields, Manual, Tools Agent, Code, Send Email, Send, Chat Message, sendAndWait message, AUTO, HOST, and You. An input reads "Ask the assistant" with a send affordance. Clicking AI CHAT produced no obvious visual change and AI AGENT stayed highlighted, so replicate that inert behaviour rather than inventing a second canvas. Four feature blurbs follow: Infinite Visual Canvas, Autonomous Execution, End-to-End Encryption, and Production-Ready Stack, one sentence each.

## §7 Product statistics dashboard

Eyebrow PRODUCT STATISTICS, H2 "Optimized for performance", copy about monitoring every neural pulse in real time with deep telemetry. A dense tile grid shows: System Load 98.7 percent, Core Systems 15, CACHE 6M, UPTIME 99 percent, SLA Response 99.99 percent, Token Usage 8.4M, TOTAL QUERIES 152, ACTIVE NODES 115, Growth Vector 99.98 percent, and NET GROWTH 82 percent, with captions such as Active neural processing, Global uptime monitoring, Monthly volume throughput, and Efficiency gains over 30 days, plus the line "Optimizing neural weights for output." and a Request Demo link. Several values are duplicated in the document; keep one visible instance per tile and animate the numerals on scroll entry.

## §8 Approach and product features

OUR APPROACH: H2 "Built for the long term", copy about architecting neural ecosystems rather than shipping code, and three principles: Prime Logic, Total Clarity, and Fast Cycles, the last promising a transition from prototype to production in weeks, not months.

PRODUCT FEATURES: H2 "Engineered for autonomy", copy about going beyond simple chat interfaces. Four tabs, DISCOVERY, ANALYSIS, TRAINING, and DEPLOY, auto-rotate without clicks; the active tab changed between views during observation, and tab clicks were not tested, so implement auto-rotation with click support as an estimate. The ANALYSIS panel shows scores: Clarity 9/10, Efficiency 8/10, Output Quality 100 percent, Overall Rating 8.5. Other visible copy includes refining models with human-in-the-loop feedback and optimising weights for specific industry needs under a MODEL TUNING label.

## §9 Integrations, testimonials, articles

INTEGRATIONS: copy "Neuralforge bridges the gap between your data and your tools" and "agents that live where you work, from team chat to code hosting and beyond", with twelve fictional integration tiles as text wordmarks: Team Chat, Code Host, Error Watch, Support Desk, File Vault, Automation Hub, Cloud Drive, Payments, Notes, Meetings, Issue Tracker, and Design Board.

TESTIMONIALS: H2 "Trusted by the pioneers", copy addressing high-growth startups and enterprise research labs, and four quote cards with RATING and COMMENT labels: Vertex Labs, "Infrastructure that finally scales"; FlowState AI, "Saved us months of research and development"; Neural Sync, "Precision in every inference"; Sentinel Ops, "Enterprise-grade by default". Quotes are truncated with ellipses in the reference; write two-sentence fictional quotes in the same voice.

ARTICLES: H2 "Insights on neural logic", three cards dated APR 29, 2026 with read times of 2, 3, and 2 minutes: "What It Takes to Turn AI Into a Business Asset", "Why Your AI Outputs Feel Inconsistent", and "From Prompting to Systems: The Real Shift in AI", plus "Access all our articles in one place" and a View Articles link. The articles shell lists five posts, adding "How to Automate Without Losing the Human Touch" and "The New Playbook for Enterprise AI Adoption". The first article link deliberately leads to the 404 shell.

## §10 FAQ, newsletter, footer

FAQ: H2 "Common inquiries", copy about deploying, scaling, and securing neural agents, a Contact Us link, and four tabs: Overview, Security, Protocols, and Licensing. Tabs work: selecting Security highlights it and swaps the question set to prompt-data handling, infrastructure compliance, health and privacy standards, private-cloud deployment, API key management, and audit logs. The accordion is single-open; expanding a question changes its icon from plus to a circled cross and closes the previously open answer. The first Security answer explains isolated cloud deployments and enterprise-grade encryption, promising proprietary data is never used to train public models.

GET STARTED: H2 "Get smarter about AI systems", copy "Weekly insights on automation, AI workflows, and real builds. No fluff, just what works.", an email textbox with a fictional placeholder address under the example domain pattern, and a Subscribe button. Never submit anywhere; validate locally.

Footer: wordmark, "Neuralforge 2026", the H3 about connecting custom data to leading language models, a fictional address "1200 Meridian Road, Suite 102, Austin, TX 78704" whose link points to a generic maps homepage rather than a pinned location, QUICK LINKS, OTHER LINKS, COMPANY, and POLICIES columns, four social icons, a copyright line "2026 Neuralforge AI. All rights reserved.", a site-builder credit line, and a "Built with Neuralforge by a template studio" credit. The hire link appears with two different destinations in menu and footer; preserve that inconsistency with two distinct placeholder hrefs under the example domain pattern.

## §11 Sub-page shells

Pricing: H1 "Flexible plans built to scale your AI operations", a MONTH and YEAR toggle whose YEAR position produces no visible change and prices stay monthly, and three plans written in words: Starter 1,500 US dollars per month, Growth 3,000 US dollars per month, Enterprise 8,000 US dollars per month, with "No credit card required." and buttons Start with Starter, Upgrade to Growth, and Talk to Sales. Comparison rows: AI Workflows Built 2, 5, Unlimited; AI Agents Deployed 1 active, 3 active, Custom scale; Integrations 2, 6, Unlimited; Automations Basic, Advanced, Full-stack; Capabilities NLP, NLP plus Prediction, Full AI Suite; Dedicated Support Email, Priority Chat, 24/7 Concierge. A pricing FAQ follows.

About: H1 "Building AI systems for modern teams", an intro about building infrastructure that lets a business think, adapt, and scale, four fictional team members with roles (Head of AI Research, Machine Learning Systems Architect, Lead AI Engineer, AI Strategy Director) with portrait placeholders, and statistics of 8 years combined experience and 12 core AI frameworks.

Contact: H1 "Start your AI build", a form with Name, Email, Location select with fictional city options, Budget select with options written in words from 2,000 to 5,000 US dollars, 6,000 to 10,000 US dollars, and Unlimited, a project message field, and a Send button that never submits. Contact details show the example-domain email pattern, two fictional phone numbers as plain text, and the fictional address; preserve the observed mismatch by making the first phone link dial a different fictional number than the one displayed, and note it in a code comment. A map placeholder shows grey tiles labelled "API KEY REQUIRED" with map attribution text, not a real map.

404 shell: H1 "404", "OOPS!", "Looks like you have taken a wrong turn.", and a Go Back Home button. Terms, Privacy, and the first article link all land here.

## §8A Motion Table

Sources are labelled per row. Trust order: CDP rendered, then CSS measured, then JS literal, then live observation. The served stylesheet surface is tiny: four transition declarations, zero animations, zero keyframes, zero reduced-motion rules. Almost all motion is script-driven Web Animations captured in the rendered pass. Unobserved values are written as not recorded.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Section entrance, long spring | Scroll into view | Section blocks, opacity and transform | Offset and transparent to resting and opaque | 1800ms, stagger delays in 20ms steps and 50ms steps up to about 750ms | Sampled spring curve rendered as a linear point list, fast rise then long settle with slight overshoot near 1.015 | CDP rendered |
| 2 | Section entrance, medium | Scroll into view | Feature and card blocks, opacity and transform | Offset to resting | 970ms, delays 0, 150, 400, 500, 600, 700, and 1000ms | linear as rendered | CDP rendered |
| 3 | Card entrance, short spring | Scroll into view | Repeated card elements | Offset to resting | 400ms, delays 0, 100, and 200ms | Sampled spring curve as a linear point list | CDP rendered |
| 4 | Container entrance | Scroll into view | Wide containers | Offset to resting | 600ms, delay 500ms; also 400ms linear containers at delay 0 | linear as rendered; one 600ms event carried a spring-sampled curve | CDP rendered |
| 5 | Hero block-wave background | Page load and scroll | Dark three-dimensional blocks, position and blur | Slow drift; shifts and blurs on scroll | Continuous; period not recorded | Not recorded | Live; video placeholders in served HTML |
| 6 | Client-logo marquee | Page load | Logo strip, horizontal translate | Continuous leftward scroll, looping | Loop duration not recorded; no marquee keyframes exist in CSS | Not recorded | Live; CSS measured absence |
| 7 | Statistics count-up | Scroll into view | 12ms, 10x, 99 percent numerals | Zero to final value, intermediate 7ms, 6x, 61 percent observed | Duration not recorded; an animated number counter component exists in the script chunks | Not recorded | Live and JS literal |
| 8 | Product-feature tab auto-rotation | Timer, no click | DISCOVERY, ANALYSIS, TRAINING, DEPLOY active state and panel | One tab to the next | Interval not recorded; clicks not tested | Not recorded | Live |
| 9 | FAQ tab switch and accordion | Click tab; click question | Question set swap; answer height; icon plus to circled cross | Closed to open, single-open | Not recorded | Not recorded | Live |
| 10 | Menu overlay open and close | Hamburger click; X click | Fullscreen split overlay | Hidden to visible and back | Not recorded | Not recorded | Live |
| 11 | Icon stroke transition | Hover or state change | Inline SVG paths, stroke colour | Colour A to colour B | 100ms | ease | CSS measured, present in served HTML |
| 12 | Input focus transition | Focus newsletter or contact field | Input wrapper and its pseudo-element | Unfocused to focused ring | Not recorded; the transition variable is never defined in the served HTML and is set at runtime | Not recorded | CSS measured, unresolved variable |
| 13 | Input clear-button colour | Field contains text | Clear button, colour | Muted to bright | 150ms | Not recorded | CSS measured, carrier absent from served HTML |
| 14 | Pricing toggle | Click YEAR | Toggle indicator and prices | No visible change; prices stay monthly | Not applicable, inert | Not applicable | Live |
| 15 | Product tab click | Click AI CHAT | Canvas panel | No obvious change; AI AGENT stays highlighted | Not applicable, inert | Not applicable | Live |
| 16 | Reload scroll restoration | Reload | Whole page | Restores previous scroll position, no loader | Instant as observed | Not applicable | Live |

Library note: script chunks verify a Motion-style animation runtime with spring physics. JS literals include durations concentrated at 0.4, 1, and 2 seconds with smaller counts at 0.2, 0.6, 0.8, 0.3, and 0.45 seconds; easing arrays cubic-bezier(0.44, 0, 0.56, 1) eleven times, plus cubic-bezier(0.27, 0, 0.51, 1), cubic-bezier(0.27, 0, 0.21, 1), and cubic-bezier(0.44, 0, 0.16, 1); spring stiffness 400 dominant with damping values clustered at 65, 40, 67, and 30; delays from 0 to 1.3 seconds in 0.1 second steps. Source maps are referenced by nearly every script chunk, so original component names are recoverable in principle, but no value above depends on them. A free alternative is the Web Animations API with a small spring sampler that emits the same linear point-list easing, plus IntersectionObserver entrances; that reproduces rows 1 to 4 exactly. Reduced motion: the served CSS contains zero prefers-reduced-motion rules, so no fallback is stated; add your own query that stops the marquee, background drift, count-ups, and tab auto-rotation, and label it as an accessibility improvement rather than measured behaviour.

## Responsive

Measured breakpoints: minimum 1200px desktop, 810px to 1199px tablet, and 0 to 809px mobile. At a 390 by 844 viewport the rendered page has no horizontal overflow, scroll width equals inner width at 390px, the H1 measures 54px, and total page height is about 25405px, reflecting the dense stacked dashboard sections. Stack feature cards, statistics, case studies, dashboard tiles, integrations, testimonials, and articles into one or two columns on mobile; keep the marquee running full width; keep the menu overlay split stacked vertically. Mobile behaviour beyond these measured values was not observed live, so do not claim pixel parity there.

## What does not exist

No cookie banner, theme switch, language switch, search, account area, or checkout. No intro or loading screen. No carousel controls; testimonials and case studies are grids and the only continuous scroller is the logo marquee. No working Terms or Privacy page; both are 404 shells, as is the first article detail. No real map; only API-key-required tiles. No verified legal entity, founder, or client relationship behind the claims; every name and figure in the replica is fictional. No reduced-motion handling in the served CSS.

## Build

Build a static site with semantic HTML, CSS custom properties for the palette in §1, and vanilla JavaScript: IntersectionObserver entrances using the Web Animations API with spring-sampled easing for the 1800ms, 970ms, 600ms, and 400ms rows and their measured delays; a requestAnimationFrame marquee; count-up numerals; auto-rotating feature tabs; working FAQ tabs and single-open accordion; the split menu overlay; and inert pricing and product tabs exactly as specified. Keep all media as labelled placeholders, including muted looping video placeholders for the hero background. Sub-page shells share header and footer. Forms validate locally and never submit.

## Verify

Check that entrances run at 1800ms with 20ms and 50ms stagger steps, 970ms with delays up to 1000ms, 600ms at 500ms delay, and 400ms spring cards; the marquee scrolls continuously with no controls; statistics count from zero to 12ms, 10x, and 99 percent; feature tabs auto-rotate; FAQ tabs swap question sets and the accordion stays single-open; the menu overlay opens split and closes cleanly; YEAR toggle and AI CHAT tab remain inert; Terms, Privacy, and the first article land on the 404 shell; pricing reads in words with no currency symbol; the Northcare figure mismatch is preserved; at 390px wide there is no horizontal overflow and the H1 is about 54px; and no real brand, client, person, model, or contact detail appears anywhere.
