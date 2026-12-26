---
title: Northforge Systems — Application Modernisation Studio
sourceUrl: https://brocoders.com
siteType: Agency & Studio
author: tole
tags: application modernisation, software audit, ai product development, case studies, agency
---

# Northforge Systems — Application Modernisation Studio

## Role

You are a front-end developer and interaction designer rebuilding the one-page marketing site of a fictional software studio that rescues, modernises, and builds business platforms. The voice is plain-spoken and engineer-led: short declarative headlines, concrete numbers, named situations instead of vague promises, and a fixed-price audit as the front door. The design is a light, dense, content-rich agency page — white and near-white surfaces, deep ink text, one hot pink-red accent, small square-ish buttons, hairline borders, and long stacked sections that alternate between grids of cards, a case-study carousel, review cards, an accordion of client situations, and a technology wall. Nothing is decorative for its own sake; every section either proves capability or moves the reader toward booking an audit or a call.

## Goal

Build one long scrolling homepage for the fictional studio "Northforge Systems". A visitor should be able to answer three questions within one scroll: what does this studio fix, what proof exists, and what is the cheapest safe first step. The page therefore runs in a deliberate funnel order — hero claim with proof statistics and an ask-the-assistant box, four services, six industries with mini case narratives, a case-study carousel, client reviews, four "situations we get called into" with priced solutions, a detailed software-audit offer with an eight-item deliverables list, the technology stacks the studio inherits, a closing honest-answer call to action, recognition statistics, a schedule-a-call / send-a-message block, and a full sitemap footer. A fixed chat launcher sits in the bottom-right corner and opens a slide-in assistant panel.

## Rules

- Every brand, company, person, place, figure, price, and sentence in the build is fictional. Use the invented names and copy supplied in this specification; do not substitute real companies, real clients, real reviewers, or real review platforms.
- All outbound links point to placeholder addresses on the `.example` domain (for example `https://northforge.example/services/modernisation`) and the only email pattern allowed is `hello@northforge.example`. No real external URLs anywhere in the build.
- Photography, client logos, technology logos, award badges, and portraits are labelled placeholder boxes: a bordered rectangle with a centred caption naming what belongs there (for example "Placeholder: portrait of the chief technology officer"), never a copied image, logo, or icon-font glyph.
- No cookie banner, consent dialog, newsletter modal, exit-intent pop-up, or third-party scheduling embed. The booking block is a static panel with two buttons; the assistant panel is a self-contained mock that never sends data anywhere.
- Motion timings come only from the motion table in §8A. Anything marked "not recorded" must be implemented with a plain, unobtrusive default and must not be presented as a measured value.
- Respect `prefers-reduced-motion`: disable the carousel autoplay, the chat-bubble pop, panel slides, and hover scaling, and make opacity changes instant.
- The page must remain fully readable with JavaScript disabled: all copy, cards, accordion panels (expanded), and footer links are present in the initial HTML. JavaScript only enhances the menus, carousel, accordion, and assistant panel.
- Prices, statistics, and review scores are invented for this build and must be shown exactly as specified here, not rounded into real-world claims.

## Replica Specification

One page, twelve stacked regions in this exact order: (1) fixed header with grouped dropdown navigation; (2) hero with headline, supporting paragraph, two calls to action, a four-item proof strip, and an "ask our assistant" question box over a photographic header backdrop; (3) four service cards; (4) six industry cards with narrative proof paragraphs; (5) case-study carousel with seven slides; (6) three client review cards plus a "view more reviews" link; (7) four client situations presented as an expanding accordion, each with a solution, proof figures, and a priced or staged offer; (8) software-audit section with two fixed-price tiers and an eight-item checklist; (9) five technology-stack groups with logo placeholder tiles; (10) closing call-to-action band and recognition statistics with award-badge placeholders; (11) schedule-a-call / send-a-message contact block with a named officer portrait placeholder; (12) sitemap footer with office address, phone, email, social placeholders, and legal links. A fixed circular chat launcher and its slide-in panel overlay the page, and a fixed back-to-top button appears after scrolling. The content column is wide — roughly 1240px on standard desktop, widening toward 1600px on very large screens — with side padding of about 50px on desktop and 15px on small screens.

## §1 Palette and type

### Colour

The page is built on near-white `#fafafa` as the base background, pure white card surfaces described in words only, and deep ink `#14181a` for primary text, the footer, and dark bands. Headings and emphasised text use a very dark teal-ink `#17313b`. The single loud accent is a hot pink-red `#d91965`: primary buttons, the back-to-top button, focus outlines, hover states on bordered chips, and small emphasis marks. A deep plum `#532456` carries secondary emphasis — section eyebrows, the audit band, and hover underlines. A saturated royal blue `#2457f6` and a teal-green `#00c795` appear sparingly as category accents on service and industry cards, gradient endpoints on card headers, and status ticks. Secondary text is ink at reduced opacity or a mid grey described in words; hairline borders are a pale grey described in words; tinted section backgrounds are very pale warm or cool greys described in words. No other colours: no link blue beyond the royal blue above, no success green beyond the teal-green, no orange, no yellow.

### Type

Two typefaces, described by character only. The display face is a sturdy grotesque sans with slightly condensed proportions, closed apertures, and a mechanical, engineering feel; it carries headlines, card titles, navigation labels, and buttons, almost always at weight 700 and often uppercase at small sizes. The text face is a humanist geometric sans with open apertures and even stroke; it carries body copy, paragraphs, and form fields at weights 400, 500, and 700.

Measured sizes from the stylesheet tokens: display headline 72px at weight 700 with −3.6px letter-spacing and 72px line-height; section titles 64px / 72px line-height with −3px tracking, stepping down to 48px / 56px; smaller display steps at 48px / 52px and 40px / 44px, both weight 700 with −1px tracking. Lead paragraphs are 22px / 32px with −0.4px tracking. Body text is 18px / 30px; small body 16px / 26px; extra-small body 15px / 24px; captions 14px / 26px; menu text 16px with line-height 2. Buttons are typically 12px bold uppercase with 40px height, or 14–16px in the display face for larger actions. Statistic numerals use the display face at 48–64px. Nothing is set in italic except quoted review text, and no serif or monospace appears anywhere.

### Grid, radii, and spacing

Desktop content sits in a centred column about 1240px wide (1600px on very large screens) with roughly 50px side padding, dropping to 15px on phones. Card grids run four-across for services, three-across for industries and reviews, and two-across at tablet widths, collapsing to a single column on phones. Corner radii are small and consistent: 4px on buttons and inputs, 5px on the assistant question box and suggestion chips, 6–8px on small cards, 12px on large cards and the chat panel, 16–24px only on the largest media placeholders, and full circles only for the chat launcher, avatar placeholders, and carousel dots. Shadows are soft and rare: a subtle 8px/16px drop under floating menus and a deeper 24px/64px panel shadow under the chat panel. Section vertical padding is generous — roughly 72–96px — with a measured title-to-content gap of about 72–78px in the banded sections. Breakpoints measured in the stylesheet cluster at 460–480px, 600–640px, 768–769px, 1024–1025px (the main navigation switch), 1240px, 1440–1441px, 1920px, 1980px, and 2560px, with many minor component-level steps between 350px and 1280px. Treat 1025px as the desktop-navigation threshold and 768px as the main stacking threshold.

## §2 Header and navigation

The header is fixed to the top of the viewport, full width, white or transparent-over-hero at rest and solid white with a hairline bottom border once scrolled (the exact scroll threshold is not recorded). At the left sits a wordmark placeholder: an abstract geometric mark plus "Northforge" set in the display face, linking to the top of the page. The primary navigation, visible above 1025px, reads in order: "About us", "Cases", three grouped dropdown buttons — "Fix and Modernise", "Build and Scale", "Industry solutions" — then "Blog", and a filled accent button "Get in touch" at the far right. Each dropdown button carries a small chevron and opens a white panel centred under the header, roughly 440px wide, listing its links in two groups where relevant: "Fix and Modernise" lists application modernisation, project takeover and rescue, and software audit; "Build and Scale" lists product development, AI development and integration, platform-as-a-service development, senior engineering pods, and minimum-viable-product development; "Industry solutions" lists agritech, marketing technology, fintech, ride-sharing, fitness and healthcare, education technology, property technology, and field service management. Every link points to a matching `https://northforge.example/...` placeholder. Dropdown panels fade in with the 300ms opacity transition recorded in §8A; they close on outside click, on Escape, and when another group opens, and they must be fully keyboard operable with `aria-expanded` state. Below 1025px the navigation collapses to a hamburger button at the top-right; opening it reveals a full-height white panel sliding in from the right with the same groups as expanding sub-lists, plus "Terms & Conditions" and "Privacy Policy" at the foot and a row of social placeholder squares. The hamburger glyph is two horizontal bars that morph toward a cross while open; the bar colour and opacity transitions run at 500ms as recorded.

## §3 Hero, proof strip, and assistant box

### Hero

The hero fills the first viewport over a photographic backdrop placeholder labelled "Placeholder: phone resting on a hexagonal wooden table, product screen visible", darkened enough for white text, with the strongest image treatment on the right side and copy anchored left. The single `h1`, in the display face at the 72px step, reads: "We Repair. We Scale. We Make It AI-Ready." Beneath it, a lead paragraph: "Northforge Systems is an AI-native application modernisation studio. We build new software and re-engineer the systems your business already runs on, so they scale, earn more, and are ready for AI." Two calls to action follow in a row: a filled accent button "Contact us" and an outlined light button "Book a 30-min call with our CTO", both linking to `.example` placeholders. On phones the headline drops to the 40px step, the buttons stack full-width, and the backdrop becomes a top band above the copy.

### Proof strip

Directly under the calls to action, a four-item proof strip in small text with bold numerals: "4.9 on ReviewHub, across 38 reviews" with a five-star placeholder row; "2015 founded. Northern-European legal entity"; "84 engineers, about 60% senior"; "90+ products shipped". Items are separated by hairline dividers on desktop and wrap two-by-two on phones. The review-platform name is fictional and its logo is a labelled placeholder, never a real badge.

### Ask-the-assistant box

Below the proof strip, a white rounded card headed "Ask our assistant" contains a single-line question input with the label "Your question", a send button, and a row of three suggestion chips (for example "What does an audit cost?", "Can you take over our codebase?", "How fast is a first prototype?"). The input row has a 5px radius, a hairline border that turns accent pink-red on focus over 150ms, and 15px text. Submitting a question — or tapping a chip — opens the slide-in assistant panel described in §12 with the question echoed as a chat bubble that pops in over 200ms; the mock assistant replies with a canned sentence pointing to the audit section. No data leaves the page. Chips are white with hairline borders, 14px text, and hover to accent border and text with the recorded 150ms colour and 300ms opacity transitions.

## §4 Services — "How we can help your business grow"

A section title at the 64px step, "How we can help your business grow", with a lead paragraph: "Onboard bigger customers, open revenue your architecture could not carry, get ready for AI. Whether the software exists yet or not, from platform development to a first minimum viable product." Four service cards follow in a row on desktop, two-by-two at tablet, stacked on phones. Each card is white with a 12px radius, a hairline border, a small illustrative placeholder at the top (labelled, for example, "Placeholder: satellite and rocket line illustration"), a display-face title, and a one-line outcome tagline in the accent colour; the whole card is a link to a `.example` service page and lifts its border to ink on hover. The four cards, in order: "Software Audit and Project Takeover" — "Fix what stalled"; "Application Modernisation" — "Scale without rewriting"; "AI Product Development" — "Ship AI that works"; "Product Development: Platforms and MVPs" — "Go to market fast". Card illustrations use the royal blue and teal-green category accents; keep them abstract line-art placeholders, not photographs.

## §5 Industries — "Where the work has been deepest"

Section title "Where the work has been deepest", then six industry cards in a three-by-two grid (two columns at tablet, one on phones). Each card has a display-face heading, a narrative paragraph of two to three sentences with one or two bolded proof figures inline, and a "Learn more →" text link to a `.example` industry page. Fictional content, in order:

- "Proptech and Real Estate" — a vacation-rental platform capped at about 400 connected properties; the core product was split out of its monolith while marketing pages stayed put to protect search rankings, reaching 32,000 properties in three months.
- "Ride-hailing and Taxi" — motorbike hailing launched in a large coastal city on rider apps, driver apps, and a backend built end to end; matching and payouts hold at real trip volumes, not demo scale.
- "Fintech" — a trading-tools vendor whose previous supplier never got automated deployment working, so every release was manual; the new pipeline ships five times faster and releases over half again as many features.
- "e-Learning Solutions" — a cloud education company needing university courses that grade and report on themselves; a microlearning platform with AI content generation, personalised learning support, and exam automation, delivered in full and on schedule.
- "Fitness and Healthcare" — a telehealth platform for doctor consultations delivered against a hard deadline in six weeks, plus gym management software tied to smart turnstiles so access and membership stay in sync.
- "Field Service Management" — a marketplace staffing specialty construction crews, replacing a chaotic mix of calls and texts; scoped, built as a minimum viable product, delivered as a working beta on time, then extended in a second phase.

## §6 Case studies carousel

Section title "Case studies" with the standfirst "Systems we took over, modernised or built from zero." A horizontal carousel shows one large slide at a time on desktop (with a peek of the next slide at the right edge) and one full-width slide on phones, with previous/next arrow buttons and dot indicators. Slides translate horizontally over 500ms with an ease curve, as recorded in §8A; autoplay, if used, must pause on hover, focus, and reduced-motion, and its interval is not recorded. Seven fictional slides, each with a media placeholder labelled with the project type, a headline, a two-sentence summary, and a "Case Study : <name>" link to a `.example` address:

1. "Harbourstay rebuilds a vacation platform in 3 months, connecting 32K properties" — how a monolithic back-end was rebuilt to connect eighty times more rental properties.
2. "PayrollWorks: a front-end team inside a client-led payroll rebuild" — a team of five joined within weeks, grew to fourteen, and stayed for three years.
3. "Making coaching more efficient with AI-powered feedback" — an AI module for voice recognition and text analysis acting as a virtual coach for sales-pitch practice.
4. "Enhancing condominium management with a communication platform" — a new version of resident-management software built with a first-time founder for the long term.
5. "Updating a legacy property management system for owners" — a firm managing tens of thousands of properties whose owners needed self-service access instead of staff assistance.
6. "MotoGo motorbike hailing service" — geo-location routing, a web admin panel, and cashless settlement, with a short quote attributed to the studio's fictional chief executive.
7. "Ledgerline Traders" — a client now fully autonomous, deploying several times a day with automated tests catching regressions.

## §7 Client reviews

Section title "Clients' reviews". Three review cards in a row (stacked on phones), each white with a 12px radius and hairline border, containing a circular portrait placeholder, the reviewer's invented name, their role and fictional company, a one-sentence quoted endorsement in italic, and a "4.9" score with a star-row placeholder. The three fictional reviews: a product manager at a music-label company — "They were one of the most productive and responsive teams we ever worked with."; a chief executive at a marketing-technology firm — "An encouraging partner — they are always confident that our software solutions will work."; a director of technical operations at a fitness-equipment company — "They worked very closely together with our team and were involved in our planning processes." Beneath the cards, a centred text link "View more 4.9 reviews on ReviewHub" pointing to a `.example` address. Review cards scale their portrait placeholder to 1.15 on hover over 300ms ease-in-out, as recorded for the logo and portrait hover treatment.

## §8 Situations we get called into

Section title "Situations we get called into" with the standfirst "Four ways this conversation usually starts." Four accordion rows, each headed "Situation 1" through "Situation 4" as a small eyebrow above a display-face headline; the first row is expanded by default. Expanding a row reveals a problem paragraph, a "Solution" sub-heading with a solution paragraph, two proof figures in large display numerals with captions, and a text link with an arrow to the relevant `.example` service page. Accordion open/close timing is not recorded; keep it brisk and consistent with the 300ms opacity language, and ensure only one row is open at a time with full keyboard support.

- Situation 1 — "Code written by a team you no longer work with". The contract ended or the code arrived with an acquisition; the people who wrote it are not available to ask. Solution: architects reconstruct what the system does from the code, repository history, and whatever documentation exists; in five days the client gets eight documents and a refactor-versus-rebuild recommendation. Offer block: "$4,800 — Essential audit — 5 days — for PDF report", linking to "Software audit and platform takeover".
- Situation 2 — "A platform that limits what you can sell". The product has been live for four to ten years; maintenance eats the roadmap and onboarding the next enterprise customer puts every other tenant at risk. Solution: modernisation in four stages, stoppable after any one — stabilisation first, then modules rebuilt one at a time, ordered by what breaks most. Proof figures: "80x more connected properties, from about 400 to 32,000" and "4 stages — stop after any one of them".
- Situation 3 — "An AI prototype that has to reach production". The prototype runs on sample data, has no permissions model, and cannot show where an answer came from. Solution: build on the client's own data with retrieval over their documents, every answer citing its source, tenant isolation and an audit trail included. Proof figures: "3,800 product manuals behind one AI assistant, every answer cites its source" and "3 document sources indexed for the same assistant".
- Situation 4 — "A new product or MVP with a fixed budget and a set date". A first version must be demonstrated before it is built, with cost fixed before development starts. Solution: an intro call and up to three days of analysis produce a proposal with scope, timeline, and cost; the first month delivers a high-fidelity interactive prototype. Proof figures: "2 weeks — concept to an MVP" and "3 days — from the first call to a proposal with timeline and cost".

## §9 Software audit offer

A banded section, pale tinted background, headed "Software Audit" with the pricing line in lead type: "Essential $4,800 or Standard $9,400, fixed scope, 5 or 10 business days." A filled accent button reads "Book a software audit" and links to a `.example` contact page. Below, the sub-heading "What the software audit checks in detail" introduces an eight-item checklist in two columns on desktop and one on phones, each item prefixed with a teal-green tick placeholder: an architecture map; a dependency graph; a security and data review; a test-coverage assessment; a deploy and environment assessment; an end-to-end test report; a prioritised risk register; a refactor-versus-rebuild call, with the estimate attached. The two tiers may also be shown as side-by-side cards — Essential at $4,800 for five days, Standard at $9,400 for ten — but the pricing line and checklist are the required elements; do not invent further tiers, discounts, or guarantees.

## §10 The stacks we inherit

Section title "The stacks we inherit" with the standfirst "We take over systems written in these. If yours is here, we can read it, run it and rebuild it." Five stack groups, each with a display-face heading, a one-line characterisation, and a row of square logo placeholder tiles (labelled by category, for example "Placeholder: server runtime logo"), each tile scaling to 1.15 on hover over 300ms ease-in-out:

- "JavaScript and TypeScript" — scripted-language monoliths are the core, and the studio's boilerplates are the upgrade destination. Six tiles: server runtime, server framework, typed language, component UI library, full-stack framework, cross-platform mobile framework.
- "Ruby and Python" — three recent framework versions went unsupported inside sixteen months, and the dual language-plus-framework upgrade is harder than either alone; legacy scripting and enterprise stacks taken over too. Three tiles.
- "Data and payments" — reporting that holds at production volumes, and the integrations money moves through. Three tiles: relational database, document database, payment processor.
- "Cloud and delivery" — deploys leave somebody's laptop for a pipeline. Five tiles: three cloud providers, container runtime, orchestrator, and continuous-integration server.
- "AI and ML" — models that survive production: isolation, evaluation and audit before the first prompt ships. Seven tiles: model providers, orchestration libraries, vector store, and machine-learning frameworks, all as generic labelled placeholders.

A closing paragraph under the groups reads: "Send us the system, the constraint, and the deadline somebody else set. In 5 days you will have a written recommendation with an estimate attached, and it is allowed to say keep it."

## §11 Closing call to action and recognition

A full-width band in deep ink `#14181a` or deep plum `#532456` with white text: the display-face headline "Start with an honest answer about what you already have" and a filled accent button "Book the software audit" linking to a `.example` address. Beneath it, a "Recognition" section: four statistic blocks in a row — "90+ products shipped", "84 engineers, about 60% senior", "11 years of experience", "38 reviews on ReviewHub, rated 4.9" — followed by a row of six award-badge placeholders, each a bordered box captioned generically (for example "Placeholder: top web developers badge", "Placeholder: top software company badge", "Placeholder: compliance proficiency badge"). Badge placeholders link to `.example` addresses and scale slightly on hover with the same 300ms treatment. No real awarding body, ranking, or certification name may appear.

## §12 Contact block, footer, and fixed furniture

### Schedule a call or send a message

A two-column block: left, the headline "Schedule a call or send us a message", the line "We are thrilled about the opportunity to provide software development services for your business", a circular portrait placeholder captioned with the fictional officer's name and title "Chief Technology Officer and Co-founder", and the invitation "Pick a date that works for you to see available times to meet with me and discuss your project needs. Looking forward to meeting you!". Right, two stacked option cards — "Book a call" and "Send a message" — acting as tabs; the booking card shows a static week of placeholder time slots (buttons that select but never submit), and the message card shows name, email, and message fields with a send button that confirms inline. No third-party scheduling or form service is embedded, and no loading spinner is shown.

### Footer

A dark ink footer with five link columns: "Services" split into "Fix and modernise" (application modernisation, project takeover and rescue, software audit, AI-built software maintenance) and "Build and scale" (product development, AI development and integration, AI document processing, platform development, senior engineering pods, MVP development); "Industries" (agritech, marketing technology, fintech, ride-sharing, fitness and healthcare, education technology, property technology, field service management, hospitality); "Technologies" (four generic stack links); "Company" (about us, cases, partnership, blog); and "Offices" with a fictional street address in a northern-European capital, a "Say hello" block with a fictional phone number in international format and `hello@northforge.example`, and a row of seven social placeholder squares. The bottom bar carries "© 2015–2026 Northforge Systems" and legal links: Terms & Conditions, Privacy Policy, Modern Slavery Policy, Supply Chain Policy — all `.example` placeholders. Footer link colour transitions run at 300ms ease-in-out on hover.

### Fixed furniture

A circular chat launcher, about 60px, fixed 24px from the bottom-right corner (16px on phones), in the accent colour with a white speech-bubble glyph placeholder. Activating it opens the assistant panel: a white sheet anchored to the right edge with 12px margins, about 440px wide and full height minus margins, 12px radius, deep panel shadow, sliding in from the right over 280ms with cubic-bezier(0.2, 0.8, 0.2, 1); on phones it becomes a full-screen sheet sliding up. Inside are a header with the assistant name and a close button, a scrolling message area where bubbles pop in over 200ms (opacity 0 and 6px rise to rest), suggestion chips, and the question input row from §3. A separate square back-to-top button in the accent colour, about 50px, fixed near the bottom-right above the launcher zone, fades and slides its bottom offset over 400ms ease-in-out when it appears after scrolling, and smooth-scrolls to the hero when activated; its exact scroll threshold is not recorded.

## §8A Motion Table

Sources are labelled per row: "rendered" means observed running in a real browser capture at desktop 1440×900 and mobile 390×844; "stylesheet" means measured in the page's own CSS; "script" means a literal found in the page's JavaScript. Rendered evidence outranks stylesheet, which outranks script literals. Three infinite loading-dot animations belonging to a third-party scheduling embed were observed at both viewports and are excluded from the genuine count and from this table; no consent interface was interacted with, and no consent, spinner, or loader motion is specified anywhere in this build.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Nav group hover / click | Dropdown panel | Opacity fade in | 300ms | ease | rendered |
| Header call-to-action hover | Button background and text colour | Colour transition | 300ms | ease-in-out | rendered |
| Footer / text link hover | Link colour | Colour transition | 300ms | ease-in-out | rendered |
| Logo tile / portrait hover | Tile or portrait scale to 1.15 | Transform scale | 300ms | ease-in-out | rendered |
| Nav link underline | Underline pseudo-element width and left | Sweep in | 500ms | ease | rendered |
| Hamburger toggle (mobile) | Bar background, colour, opacity, top offset | Morph toward cross | 500ms | ease | rendered |
| Mobile menu open | Full-height menu panel | TranslateX from 100% with opacity | 300ms | ease-in-out | rendered |
| Carousel advance | Slide track | TranslateX one slide | 500ms | ease | rendered |
| Chat launcher activation | Assistant panel | Translate from off-canvas right (up on phones) | 280ms | cubic-bezier(0.2, 0.8, 0.2, 1) | rendered |
| Assistant reply / question echo | Chat bubble | Pop: opacity 0, translateY 6px → rest | 200ms | ease | rendered + stylesheet |
| Suggestion chip hover | Chip border, text, background, opacity | Colour transitions, opacity slower | 150ms colours / 300ms opacity | ease | rendered + script |
| Question input focus | Input row border colour | Border turns accent | 150ms | ease | rendered + script |
| Scroll | Back-to-top button | Opacity and bottom offset | 400ms | ease-in-out | rendered |
| Button hover (general) | Background image and transform | Gradient shift and lift | 300ms | ease-in-out | stylesheet |
| Card hover (general) | Scale and filter | Slight scale with filter change | 300ms | ease-in-out | stylesheet |
| Section reveal on scroll | Headings and cards entering viewport | Fade / rise on entry | not recorded | not recorded | — |
| Accordion expand | Situation panel height and content | Expand / collapse | not recorded | not recorded | — |
| Carousel autoplay | Slide advance interval | Automatic advance | not recorded | not recorded | — |
| Header on scroll | Background solidifies, shadow appears | Colour / shadow change | not recorded | not recorded | — |
| Statistic count-up | Proof and recognition numerals | Counting animation | not recorded | not recorded | — |
| Script literals (context only) | Timers in page scripts | Delays of 100ms, 400ms, 500ms, 600ms appear as literals | as listed | not recorded | script |

Implementation notes: the recorded motion language is deliberately plain — 300ms colour and opacity transitions for almost every hover, 500ms for structural movement (carousel, underline, hamburger), and one custom curve reserved for the assistant panel. Do not add parallax, scroll-jacking, magnetic buttons, or staggered letter animations; none were observed. Interrupted hover transitions that were cancelled mid-flight in capture are not separate effects and must not be implemented as such.

## Responsive

At 390×844 the structure holds with the same section order: the hero headline drops to the 40px display step over a top image band, calls to action stack, the proof strip wraps two-by-two, service and industry grids become single columns, the carousel shows one slide with dots below, review cards stack, accordion rows keep their proof figures in a two-column mini-grid, the audit checklist becomes one column, stack logo tiles wrap into rows of three, recognition statistics wrap two-by-two, the contact block stacks with the option cards below the officer introduction, and the footer columns collapse into two columns then one. Navigation switches to the hamburger panel at and below 1025px, well before the phone layout; between 769px and 1025px card grids use two columns. Side padding is 15px on small screens against 50px on desktop, and the content column widens from about 1240px toward 1600px only on very large screens beyond 1920px. Both desktop and mobile captures rendered the same core transition set with the same durations — 300ms hovers, 500ms carousel and hamburger, 400ms back-to-top — so no motion values change across breakpoints; the assistant panel alone changes direction, sliding up full-screen on phones instead of in from the right. Honest limits: scroll-entry reveals, accordion timing, carousel autoplay interval, and any statistic count-up were not observed as timed animations at either viewport and are marked not recorded above; hover states were confirmed through their transition definitions firing during capture rather than through a photographed hover at every breakpoint.

## What does not exist

- No pricing page, rate card, or hourly pricing beyond the two fixed audit tiers and the situation offer.
- No blog index, article cards, search field, or newsletter signup on this page; "Blog" is a single outbound placeholder link.
- No team grid, staff directory, or careers listing; one named officer in the contact block is the only person shown.
- No client logo wall of real brands; case-study names are fictional and logos are labelled placeholders.
- No video hero, background film, or autoplaying media of any kind.
- No cookie banner, consent tool, exit-intent pop-up, or third-party scheduling, chat, or form embed.
- No dark-mode toggle; the page is always light with dark bands.
- No breadcrumbs, pagination, filters, or sorting controls.
- No testimonials slider; the three reviews are static cards.
- No map, office photograph, or directions widget in the footer.

## Build

Build as a single static page with semantic landmarks: header with nav, main with twelve labelled sections in the specified order, footer with sitemap navigation, and the assistant panel as a complementary dialog region. Use CSS custom properties for the seven palette colours so buttons, accents, bands, and focus states read from the same tokens. Implement dropdowns, the mobile menu, the accordion, and the contact tabs with buttons carrying `aria-expanded` and `aria-controls`; implement the carousel as a list of slides in a translating track with previous/next buttons and dots, keyboard arrow support, and no autoplay under reduced-motion. The assistant is a mock: submitting a question appends the question bubble and one canned reply, and nothing is transmitted or stored. Keep all copy fictional as supplied, keep counts exact — four services, six industries, seven case slides, three reviews, four situations, eight audit checklist items, five stack groups, four recognition statistics — and keep every link on the `.example` domain. No external fonts, images, or scripts from real third-party origins; system font stacks matching the described character are acceptable, and every image position is a labelled placeholder box with its caption visible.

## Verify

- Section order and counts match the specification exactly: 4 services, 6 industries, 7 case slides, 3 reviews, 4 situations, 8 audit items, 5 stack groups, 4 recognition statistics.
- Only the seven specified hex colours appear in the stylesheet; the pink-red accent is confined to primary actions, focus states, and emphasis marks.
- Every outbound link resolves to a `.example` address and the only email is `hello@northforge.example`; no real company, person, place, platform, or product name appears anywhere.
- Headline, title, lead, body, and caption sizes match §1 at 1440×900 and 390×844; navigation collapses at 1025px and grids stack by 768px.
- Motion matches §8A: dropdown and hover transitions 300ms, carousel and hamburger 500ms, assistant panel 280ms on its custom curve, chat bubble pop 200ms, chip and input colours 150ms, back-to-top 400ms; nothing marked "not recorded" is claimed as measured, and no loader or consent motion exists.
- With reduced-motion enabled, the carousel does not autoplay, panels appear without sliding, and hover scaling is disabled.
- With JavaScript disabled, all copy is readable, accordion panels are expanded, and the page remains navigable by anchors.
- Keyboard order is logical: wordmark, navigation groups and their links, hero actions, assistant box, cards in reading order, carousel controls, accordion headers, contact tabs, footer links, chat launcher; focus is always visible in the accent colour.
