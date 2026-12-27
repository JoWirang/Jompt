---
title: Northbeam Inference — Frontier Serving You Control
sourceUrl: https://inferact.ai
siteType: Tech & SaaS
author: tole
tags: ai-infrastructure, inference-platform, editorial-serif, testimonial-slider, light-theme
---

# Northbeam Inference — Frontier Serving You Control

## Role
You are a senior front-end engineer rebuilding a single-page AI-infrastructure marketing homepage as a faithful visual and interaction replica. All company names, product names, people, quotes, statistics, and links below are fictionalised; keep the layout, rhythm, and behaviour, not any real-world identity.

## Goal
Produce one long, light, editorial landing page for "Northbeam Inference", a platform that serves large AI models on the customer's own GPUs or on provisioned cloud GPUs. The page must read calm and technical: near-white ground, soft-black serif headlines, small mono-style eyebrows, hairline section rules, generous clamp-based section padding, tabbed product panels, an auto-advancing testimonial slider, benchmark stat cards, a security grid, a news list, and a large footer. Placeholder media uses muted abstract panels and looping muted background video placeholders; no real logos or photography are required.

## Rules
- Fictionalised copy only, exactly as specified; do not add real brands, model names, customer names, or external destinations. Every link points to a `https://*.example` address.
- Do not build a cookie or consent banner, a popup, a chat widget, a pricing table, a checkout, or any account dashboard.
- Motion timings come only from the Motion Table; anything marked "not recorded" must be implemented without an invented duration claim (use a plain, unobtrusive default and do not document a number).
- Respect `prefers-reduced-motion`: disable parallax, autoplay sliding, and background video motion.
- Keep one `h1`, semantic landmarks (`header`, `main`, `section`, `footer`), visible focus states, and keyboard-operable tabs and slider pagination.

# Replica Specification

## §1 Palette and type
Measured palette (use only these seven values for brand colour): page ground `#fafafd`, primary ink `#16181a`, deep charcoal panels `#323842`, slate secondary text `#606a74`, cornflower accent `#3b9eff`, ice-blue tint for borders and tab fills `#e2f1fb`, and lemon-cream highlight `#f0ee82` reserved for one tab variant and small highlights. Type: a light editorial serif for headings (measured family name in inspection: STK Bureau Serif, falling back to Georgia, serif), a clean grotesque sans for body (STK Bureau Sans, falling back to Arial, sans-serif), and a semi-mono sans for eyebrows, buttons, and stat labels. Heading 1 is fluid, `clamp(2rem, 3.429vw + 1.164rem, 4.25rem)`, line-height 1.1, letter-spacing -0.02em, balanced wrapping. Heading 2 is `clamp(1.5rem, 1.524vw + 1.129rem, 2.5rem)`, line-height 1.2. Body is 1rem/1.4 with 0.01em letter-spacing. Eyebrows are small, uppercase, semi-mono, slate. Section padding is fluid: `clamp(2.5rem, 3.81vw + 1.571rem, 5rem)`. Content sits in a 12-column container with hairline top/bottom rules on alternating sections.

## Header and navigation
A slim top bar on the page ground: wordmark "Northbeam" at left; centre links "News", "Careers", and "OpenServe" (the fictional open-source engine); right side a text link "Book a meeting" and a filled pill button "Get Started", plus a quiet "Dashboard" link. On hover at widths of 48rem and up, each nav link label slides 0.5rem right while a small accent dot scales in from the left (see Motion Table). The logo colour eases on hover. On mobile the links collapse behind a "Menu" control opening a full-width stacked list; the opening animation duration is not recorded.

## Hero
Eyebrow: "FROM THE CREATORS OF OPENSERVE". Headline (the single `h1`): "Frontier serving you control". Supporting line: "Production model serving you control, optimised for your models, hardware, and workloads. Balance cost, latency, and throughput — on your compute or ours." Below, two large side-by-side choice cards: "Northbeam Platform — Run serving on your compute" with a "See how it works" link, and "Northbeam Cloud — Run serving on our compute". Each card contains a muted abstract media panel (image or muted looping video placeholder, 16/9) with slow scroll parallax. Under the cards, three short value columns: "Peak efficiency", "Control over your stack", and "Day-0 support", each with one sentence of fictional copy.

## Control-plane section
Heading: "One control plane, any environment", with a short intro paragraph. A three-step diagram row — "Your applications", "Northbeam control plane", "Your environment" — connected by hairlines, followed by a tabbed panel (vertical tabs on desktop, horizontal on smaller screens) with six tabs: "Optimised performance", "Day-zero models", "Autoscaling", "Frontier tuning", "Endpoints and metering", and "Observability". Each tab shows an eyebrow heading, two or three sentences, and a media panel. One tab group uses the lemon-cream fill for its active state; the other uses ice-blue. Tab panels cross-fade/slide via the wrapper transition in the Motion Table; the exact panel-content timing beyond that is not recorded.

## Differentiation and proof
Heading: "Beyond the open-source engine", with four feature rows: "Forward-deployed serving engineers", "Day-zero models, fully optimised", "Lowest possible latency", and "Maximum tokens per dollar", each with a paragraph and a small media block. Then a short founder-credibility block, "Built by the creators and maintainers of OpenServe", with a "Visit OpenServe" link to `https://openserve.example`. Next, "Trusted by frontier AI teams": a one-slide-at-a-time testimonial slider with five fictional quotes, invented names and roles (for example "Mara Ellison, Co-founder, Applied Systems"), looping, auto-advancing, with pagination bullets that widen and fill when active. Under it, four benchmark stat cards with invented figures such as "412 tok/s", "680 tok/s per user", "17.9M tokens per dollar", and "#1 on an independent index", each with a one-line caption.

## Security, call to action, news, and footer
"Security and governance" section with four cards: "SOC 2 compliance", "Your infrastructure, your controls", "Data residency controls", and "Engine security", each a heading plus a short paragraph. Then a large centred call to action: heading "Running at volume?", line "Tell us a model to serve. We will help optimise it.", and a "Talk to an engineer" button linking to `https://contact.northbeam.example`. "News from the team" lists four fictional articles with category labels ("Engineering" or "Company"), month/year dates, and titles about scaling serving, autonomous systems, agents, and pipeline parallelism, plus an "All posts" link. The footer carries a one-line company description, copyright line, "Privacy policy" and "Terms of service" links (both `.example`), menu columns ("News", "Careers", "OpenServe", "Brand", "Contact"), and an oversized wordmark or coin-like graphic mark at the base.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover (≥48rem) | Nav link label | Slides 0.5rem right | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Hover (≥48rem) | Nav link dot (::before) | Scales 0→1, clip-path inset 100%→0 | 600ms transform / 800ms clip-path | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Hover | Logo | Colour change | 150ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | CDP |
| Autoplay / pagination | Testimonial slider track | Horizontal slide, loop, 1 per view | 300ms slide; 5000ms autoplay delay | ease | CDP + JS |
| Slide change | Pagination bullets | Width and background fill change | 200ms | ease | CDP |
| Tab state / hover | Tab links (vertical, horizontal, lemon variant) | Background colour change | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP |
| Tab change | Tab link wrapper | translateY(-7.5%)→0, opacity 0→1 | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Tab change | Tab icon | Opacity/scale out when current | 600ms transform / 300ms opacity | cubic-bezier(0.16, 1, 0.3, 1) / ease | CSS |
| Scroll | Parallax media targets | yPercent 20→-20 (or xPercent if horizontal), scrubbed to scroll between "top bottom" and "bottom top" | not recorded (scroll-linked) | none | JS |
| In view (≥10% visible) | Background video placeholders | Muted looping play; pause when out of view | not recorded | not recorded | JS |
| Load / scroll reveal | Hero and section entrances | not recorded | not recorded | not recorded | — |
| Mobile menu open/close | Nav list | not recorded | not recorded | not recorded | — |

## Responsive
Breakpoints at 991px, 767px, and 479px. At and below 991px, two-column hero cards and feature rows stack, and vertical tabs become horizontal. At and below 767px, the control-plane card row and the benchmark stat row become swipeable sliders (1.25 slides per view, 1.5 from 480px up) that are fully destroyed above 767px so the grid layout takes over; the testimonial slider runs at every width. At 390px wide the page is a single column: eyebrow, headline, stacked choice cards, stacked value columns, horizontal tab strip, testimonial card, stat slider, security cards, news list, footer. Nav hover dot/slide effects apply only from 48rem up and on hover-capable devices. Fluid type and section padding scale continuously between breakpoints; no horizontal scrolling at any width.

## What does not exist
No cookie or consent banner, no marketing popup, no pricing, no sign-up form, no live chat, no search, no blog article pages, no real customer logos, no dark mode toggle, and no footer newsletter field. Do not invent any of these.

## Build
Build as a single static page (semantic HTML, one stylesheet, small vanilla JS; a slider library is acceptable for the testimonial and mobile sliders, and a scroll-trigger library for parallax). Implement tabs with proper `tablist`/`tab`/`tabpanel` roles and arrow-key support. Parallax targets carry data attributes for direction and start/end offsets, defaulting to vertical 20→-20, disabled per breakpoint where marked and under reduced motion. Background videos are muted, inline, looping, lazy-attached, and play only while at least 10% visible. All links use `https://*.example` destinations.

## Verify
Check at 1440×900 and 390×844: headline wraps without overflow; nav dot/slide hover matches 600/800ms; logo hover is 150ms; testimonial auto-advances every 5000ms with a 300ms slide and 200ms bullet fill; tab background transitions run 600ms and only one panel is visible; mobile sliders appear at ≤767px and vanish above it; parallax moves media smoothly with scroll and stops under reduced motion; no consent banner or popup appears; every link resolves to an `.example` address; keyboard focus is visible on nav, tabs, slider bullets, and buttons.
