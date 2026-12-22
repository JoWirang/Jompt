---
title: Lumenbeam Studio
sourceUrl: https://beamy.xyz/
siteType: Tech & SaaS
author: tole
tags: enterprise-ai, work-intelligence, dark-hero, yellow-accent, scroll-reveal
---
# Lumenbeam Studio

## Role
You are a senior front-end designer-developer building a single-page marketing site for a fictional enterprise work-intelligence platform. Build it as a polished, production-feeling landing page, not a wireframe. Every name, person, company, number, quote and link below is fictional placeholder content written for this build; use it as given and invent nothing that looks like a real customer, real logo or real testimonial.

## Goal
Convince a fictional chief operating officer, chief information officer and head of people that one platform can show how work actually flows across processes, people, software agents and applications, so transformation decisions stop being guesses. The page must feel like a serious enterprise product with an editorial, almost print-like confidence: dark ground, electric yellow signal colour, square corners, mono-flavoured labels, huge tight headlines, and a four-step product story told in order.

## Rules
- Fictional content only. Contact links use the reserved placeholder domain style shown below, for example hello@lumenbeam.example and https://lumenbeam.example/demo. Never use a real company name, real logo, real portrait or real customer mark.
- Media are labelled placeholder boxes: flat panels with a centred caption such as [Placeholder: product dashboard — signal map]. No stock photography, no external image URLs, no generated faces.
- Square geometry is the house style: buttons, cards, tabs and panels have 0px corner radius unless a section below says otherwise. Pills are reserved for tiny status dots and avatar circles only.
- No cookie banner, no consent bar, no chat widget, no pop-up, no newsletter modal.
- Motion must be honest and restrained: scroll-scrubbed character reveal, tab progress, hover colour shifts, a logo marquee, and lazy animated diagram panels. Anything whose timing is marked not recorded must be implemented with a sensible default and must not be described as measured.
- Respect prefers-reduced-motion: disable scrub, marquee and looping diagram motion, show final states immediately.
- Keyboard access: visible focus ring in the yellow signal colour on dark, dark ring on light; tabs operable with arrow keys; accordion buttons expose expanded state.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, use only these as literal colours and derive tints with opacity of the same values:
- Near-black ink and primary dark ground: #0f0f13
- Soft black for text on light and secondary dark panels: #14161a
- Electric signal yellow, the single brand accent: #fffc47
- Deep olive-yellow for dark tinted panels behind yellow content: #27270d
- White: #fff
- Pale hairline grey for borders on light: #e6e6e7
- Mid warm grey for muted footer and secondary text: #8c8b89

Everything else is opacity: white at roughly 70% for secondary text on dark, white at roughly 15% for hairlines on dark, yellow at roughly 15% for tinted fills, black at roughly 60% for secondary text on light. Do not introduce blue, green, red or purple anywhere, including chart placeholders; charts are drawn in yellow, white and greys only.

Type character: a clean grotesque sans for headlines and body, tight letter-spacing on large sizes (about -0.02em), line-height near 1.0 to 1.1 for display lines and 1.5 for body. Labels, eyebrows, index numbers, table-like rows and footer microcopy use a mono-flavoured companion face, uppercase, small, with slight positive tracking. Do not name or load a proprietary font; use a system grotesque stack and a system mono stack.

Measured type scale to follow: hero display about 3.5rem on desktop stepping to 3rem at tablet and 1.8rem at small mobile; section headings about 2.75rem stepping to 2rem then 1.5rem; card headings about 1.5rem; body 1rem; small body and nav about 0.875rem to 0.9rem; micro labels 0.75rem and 12px to 14px. Buttons are compact: about 36px tall, 0.875rem medium text, generous horizontal padding around 1.62rem, square corners.

Layout rhythm: full-bleed sections alternating dark and light, content in a wide centred column with generous side padding, vertical section padding in the 5rem to 8rem range on desktop. Hairline rules separate rows instead of drop shadows. Shadows are essentially absent; depth comes from colour blocking and 1px borders.

## §2 Top announcement strip and header
A thin dark announcement strip sits above the header with one centred line of small white text: "How Northwind Retail ranked 1,200 automation ideas with Lumenbeam — read the fictional case study →". The whole line is a link to https://lumenbeam.example/stories/northwind. Keep it one line on desktop, wrapping to two centred lines on mobile, no close button.

Header: sticky, dark, hairline bottom border in white at low opacity. Left: wordmark "LUMENBEAM" in white grotesque bold with a small yellow square dot after it. Centre-left navigation: two dropdown triggers, "Product" and "Solutions", each with a small chevron; then plain links "Privacy" and "Join us". Right: a yellow square-cornered button "Get started". Dropdown panels are white, square, hairline grey border, opening below the trigger with a two-column feel: each item has a bold title and one muted descriptive line. Product items: Capture — "Every signal, on every app and agent."; Model — "People, processes and technology in real time."; Decide — "Faster transformation decisions at scale."; Change — "Turn decisions into behaviour change." Solutions items: Process transformation; AI value and impact; App rationalisation; Workforce upskilling, each with a one-line description matching §5. On scroll down the header may hide and reappear on scroll up or focus; that behaviour is observed in script logic, its timing is not recorded, so use a simple transform transition and do not claim a measured duration. Mobile: wordmark left, burger right; burger opens a full dark panel with the same links stacked large, dropdown groups expanded as labelled lists, and the yellow button full width at the bottom.

## §3 Hero
Dark ground, left-aligned, very large headline over two to three lines: "Faster transformation, grounded in real work." The word "real work" may carry the yellow accent or a yellow underline block; keep the rest white. Below, a muted white paragraph at about 1.125rem, maximum width near 640px: "Lumenbeam models how work flows across thousands of processes, people, agents and applications, accelerating enterprise decisions and adoption across the workforce." Primary yellow button "Request a demo" linking to https://lumenbeam.example/demo, plus a quiet text link "See how it works ↓" scrolling to the platform section.

Under the copy, a wide product placeholder panel: [Placeholder: live work-signal map — nodes for processes, people, agents and apps connected by yellow lines on near-black]. Give it a hairline white border, square corners, aspect ratio near 16/9 on desktop and 4/3 on mobile, with small mono captions in its corners such as "SIGNALS / LIVE" and "4 LAYERS". A tab row sits directly beneath or overlapping the panel top edge: four equal tabs labelled Capture, Model, Decide, Change. Tabs are white on desktop with hairline grey borders, dark text at reduced opacity when inactive, full opacity when active, and a 1px dark progress bar along the active tab that fills as the tab timer runs. Switching tabs swaps the placeholder caption and the three bullet points beside it. Tab auto-advance timing is not recorded; implement a calm interval and pause on hover, focus and reduced-motion.

Below the hero panel, a muted mono eyebrow "TRUSTED BY LEADING GLOBAL ENTERPRISES" and a logo marquee: fictional wordmarks in plain text — Northwind Retail, Helios Bank, Verdant Energy, Cobalt Logistics, Arcline Health, Meridian Foods — set in white at reduced opacity, evenly spaced, scrolling horizontally in a seamless loop, pausing on hover. Rendered capture measured the marquee at 20000ms linear, infinite.

## §4 Problem statement with scroll-scrubbed reveal
Light section. Eyebrow in mono: "THE PROBLEM". A large statement paragraph, section-heading size, dark ink, where characters start at 25% opacity and scrub to full opacity as the block travels through the viewport: "AI is pushing every enterprise into its biggest transformation. They must decide how much work agents can augment, and where to act first. But real work is complex: billions of signals a day, scattered across thousands of processes, applications and people." Follow with a normal body paragraph: "With a lightweight sensor, Lumenbeam continuously models how work happens, exposes inefficiency, and measures the real impact of transformation." Then a customer-story card: pale panel, hairline border, mono label "CUSTOMER STORY", large quote "We identified over a thousand automation use cases. The difficulty was never finding them — it was knowing which ones to deploy first.", attribution "Mara Ellison, Group Chief Technology Officer, Northwind Retail (fictional)", and a text link "Read the full case study →" to https://lumenbeam.example/stories/northwind. Beside the quote, a square placeholder box: [Placeholder: portrait-free editorial panel — abstract signal lines].

## §5 Solutions grid
Dark or light section headed "Our technology powers the four layers of a successful transformation", eyebrow "SOLUTIONS". Four large rows or a two-by-two grid of cards, each with a mono index and slash label, title, one-sentence description and "See more →" link:
- /01 Process transformation — "Pinpoint which processes to agentify first, then measure the gains over time."
- /02 App rationalisation — "Score thousands of apps on real usage, then decide what to retire, consolidate or invest in."
- /03 AI value and impact — "See every AI tool and agent in use, and prove their impact on processes and teams."
- /04 Workforce upskilling — "Measure AI maturity role by role, shift tasks to agents, and upskill where adoption lags."
Cards are separated by hairlines, hover shifts background slightly and moves the arrow a few pixels; hover transition timing is measured in the 200ms to 300ms family described in §8A. Titles may mix case for editorial effect but keep them readable; do not reproduce any real brand casing quirk beyond generic uppercase mono labels.

## §6 Platform story: Capture, Model, Decide, Change
Dark section. Eyebrow "THE LUMENBEAM PLATFORM". Heading: "Lumenbeam runs on 400,000 fictional devices and turns billions of work signals into the ground truth of transformation." A horizontal system diagram strip: four numbered blocks 01 Capture, 02 Model, 03 Decide, 04 Change connected by a hairline, with a bracket beneath labelled "CONTINUOUS IMPACT MEASUREMENT". Then a privacy banner row: "We measure how work gets done. Never how a person performs." with link "Read our Privacy Pledge" to https://lumenbeam.example/privacy-pledge.

Then four alternating feature blocks, each with a sticky-feeling text column and a diagram placeholder panel that animates only while visible (lazy-loaded animated diagram; exact loop timing not recorded):
1. Capture — heading "Capture 100% of digital work time on web and desktop." Three sub-points with bold lead-ins: "100% of digital work time." across every tool on web, desktop and on-premise; "Rich context." every page and action, not just app names; "Employee privacy-first." usage aggregated, never traced to an individual. Placeholder: [Placeholder: animated capture diagram — browser and desktop signals streaming into one feed].
2. Model — heading "Model work as it actually happens." Sub-points: "Holistic." apps, agents, processes and people mapped with zero setup; "Contextual." objects, entities and documents linked in one knowledge graph; "Customisable." enterprise context and reference data built into the model. Placeholder: [Placeholder: animated knowledge-graph diagram — linked nodes labelled process, person, agent, app].
3. Decide — heading "Make faster transformation decisions based on facts." Sub-points: "Unique usage scores" dynamic scores built on real usage; "AI recommendations" a layer turning raw signals into prioritised recommendations. Include a small score-table placeholder with fictional rows and yellow bars. Placeholder: [Placeholder: decision dashboard — ranked initiatives with usage-score bars].
4. Change — heading "Guide how work gets done, right where it happens." Sub-points: "Contextual communication." guidance driven by governance and real behaviour; "Continuous impact measurement." watch adoption grow week after week. Placeholder: [Placeholder: in-app guidance card over a muted application window].

Each block keeps generous whitespace, hairline top border, mono index, and on mobile stacks text above panel.

## §7 Enterprise-grade band and testimonials
Light section, eyebrow "ENTERPRISE-GRADE", heading "Built for enterprises from day one." Intro line: "Designed to deploy fast and run securely across the largest, most complex organisations, on usage data no one else has." Four columns or rows: "Enterprise-grade security and privacy" — isolated processing, least-privilege access, no individual tracking; "Fast to deploy in complex, regulated environments"; "Adapted to your cloud environment" — plugs into security and operations requirements; "Tailored to your use cases" — platform customisation to organisational context by fictional forward-deployed engineers. Use small square yellow markers instead of icon fonts.

Testimonials on dark: heading "Trusted by enterprise leaders". Three quote cards in a row on desktop, stacked or swipeable on mobile, each with a large quote, fictional name and role: "Lumenbeam uncovered applications that were previously invisible to us. Its usage intelligence now powers our quarterly risk committee." — Jonas Feld, Chief Operating Officer, Helios Bank (fictional). "Before Lumenbeam, every team had its own view of reality. Now IT, business and HR share the same real-usage data." — Priya Nair, Group Chief Information Officer, Verdant Energy (fictional). "It revealed that our blocking policy for generative tools was not being enforced uniformly across regions." — Tomas Rey, Business Technology Director, Cobalt Logistics (fictional). Cards: dark panel, hairline white border, yellow quote mark, no avatar photos; initials in a small circle are allowed.

## §8 Closing call to action and footer
Closing band, yellow ground with dark ink text or dark ground with yellow button — choose yellow ground for the single loud moment: huge heading "Faster transformation, grounded in real work." and a dark square button "Request a demo" to https://lumenbeam.example/demo, plus small mono line "hello@lumenbeam.example". Footer on near-black: wordmark and one-line description left; link columns Product (Capture, Model, Decide, Change), Solutions (Process transformation, AI value and impact, App rationalisation, Workforce upskilling), Company (Privacy pledge, Careers — "Hiring" tag in yellow). Bottom row: "© Lumenbeam Studio, 2026 (fictional)" left, "Privacy Policy" and "Terms and Conditions" right, muted grey, hairline top border. Footer links hover from muted grey to white.

## §8A Motion Table
Evidence rule used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Unobserved items are marked not recorded and must not be presented as measured. Spinner, preloader, consent and third-party widget animations are excluded from genuine motion counts and are not to be built; a consent-widget button was hovered repeatedly during capture but never clicked, and its 200ms transform transitions plus a 400ms widget entrance are excluded from the genuine counts and from this specification.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Nav links, dropdown triggers, footer links on hover | Colour / background shift | 200ms to 300ms family | ease (default) | Measured stylesheet transitions: 200ms background, 300ms all |
| Primary and white buttons on hover | Opacity and background shift | 400ms | ease (default) | Measured stylesheet transition |
| Hero tabs, inactive to active | Text colour and background shift | 200ms | ease (default) | Measured stylesheet transition |
| Hero tab progress bar | Width fill along active tab | 125ms transition on width updates | linear family | Measured stylesheet transition; total tab cycle not recorded |
| Dropdown panel items on hover | Background shift | 300ms | ease (default) | Measured stylesheet transition |
| Problem statement characters on scroll | Opacity 0.25 to 1, scrubbed, 30ms stagger between characters | Scrubbed to scroll position; no fixed duration | none (linear scrub) | Script literal: stagger 0.03, ease none, start top 75%, end bottom 45%, scrub true |
| Logo marquee | Horizontal seamless loop | 20000ms, infinite | linear | Rendered capture, mobile viewport |
| Animated diagram panels in §6 | Looping vector diagram, plays only while visible, preloaded one screen early | not recorded | not recorded | Script behaviour observed in markup logic; timings not isolated |
| Header hide on scroll down, show on scroll up or focus | Translate out of view and back | 350ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, mobile viewport; script logic also observed |
| Card and row hovers in §5 | Background shift, arrow nudge | 300ms | ease (default) | Measured stylesheet transition family |
| Platform layer panels entering / activating | Transform and opacity shift | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop viewport |
| Solution cards and their links on hover / scroll entry | Background, colour and transform shifts | 350ms, 400ms and 500ms variants | ease; 500ms variant uses cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop viewport |
| Character / small-element colour and opacity transitions during scroll | Colour and background shifts in small increments | 100ms | ease-out | Rendered capture, both viewports |
| Sticky logo strip docking | Background and border colour shift | 300ms | ease | Rendered capture, both viewports |
| Page load hero entrance | not recorded | not recorded | not recorded | Do not invent; a simple fade is acceptable if labelled as a build choice |

Long stylesheet durations in the 2s to 8s family and very long values exist in the source stylesheet for ambient or background effects; they were not tied to a specific visible element with confidence, so they are not assigned above. Do not attach them to invented elements.

## Responsive
Breakpoints measured in the stylesheet: 991px, 767px and 479px, with a min-width 992px desktop tier. Tablet behaviour between 768px and 991px is breakpoint-inferred from those queries, not separately rendered: two-column grids collapse toward one column, hero display type steps to about 3rem, section headings to about 2rem, header navigation gives way to the burger at or below 991px. Mobile at 390px wide: single column throughout, hero about 1.8rem, tabs become a two-by-two grid or horizontally scrollable row with visible labels, marquee keeps looping at reduced logo size, feature blocks stack text above panel, testimonial cards stack, footer columns stack with hairlines, announcement strip wraps centred. Touch targets at least 44px tall even where desktop buttons are 36px. No horizontal scrolling at any width; the system diagram strip in §6 wraps into two rows of two on small screens.

## What does not exist
No pricing table, no product screenshots, no real logos, no photographs, no video hero, no chat widget, no cookie or consent banner, no newsletter form, no blog index, no search, no login form, no language switcher animation, no parallax background image, no rounded pill buttons, no drop-shadow card system, no blue or purple gradient. If a component is not described above, do not add it.

## Build
Build one static page with semantic landmarks: header, main, section elements with aria-labelledby, footer. Use CSS custom properties for the seven palette values and opacity derivatives. Implement tabs with real button elements and tab semantics, dropdowns with buttons and aria-expanded, marquee with duplicated list aria-hidden on the copy, scrub reveal by splitting the statement into character spans while keeping the full sentence available to assistive technology as one label. Lazy diagram placeholders are panels with a subtle animated line pattern via CSS only, paused off-screen with an intersection observer and disabled under reduced-motion. No external fonts, images, scripts or trackers. All links point to the fictional placeholder domain or in-page anchors.

## Verify
Check at 1440 by 900 and 390 by 844: headline hierarchy, square corners, yellow used only as signal, seven-colour palette with no extra hues, tabs switch and progress bar fills, dropdowns open by click and keyboard, marquee loops without a visible jump and pauses on hover, scrub statement reaches full opacity, header hide/show does not trap focus, no horizontal overflow, focus rings visible, reduced-motion shows final states with no looping, and every name, quote, number and link on the page is fictional with placeholder-domain contacts only.
