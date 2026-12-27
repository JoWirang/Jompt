---
title: Kilnline — AI Workflow Studio for B2B Teams
sourceUrl: https://www.bakedwith.com
siteType: Agency & Studio
author: tole
tags: agency, ai-automation, b2b, landing-page, pricing
---

# Kilnline — AI Workflow Studio for B2B Teams

## Role

You are a front-end developer rebuilding a single long marketing homepage for a fictional AI-and-automation studio that sells workflow-building services to business-to-business marketing and sales teams. Work only from this specification: colours, sizes, and timings below were measured from the reference homepage's own inline styles and scripts, or observed in a rendered capture at desktop and mobile widths. Anything that could not be measured is marked "not recorded" — never invent a duration, easing, or hex value to fill a gap.

## Goal

Produce one very long, conversion-focused agency homepage (roughly 16,000px tall on desktop, taller on mobile) that moves a visitor from a bold hero claim through social proof, a before/after argument, a large use-case catalogue, a five-step process, two pricing offers, a comparison table against hiring in-house or using freelancers, tabbed testimonials, case studies, resource articles, a long FAQ accordion, and a final call to action above a dense footer. The mood is bright, warm, and pragmatic: pale grey-blue ground, near-black ink, and a hot orange-red used sparingly for buttons, highlights, and progress indicators. Copy is direct and benefit-led, in English, all of it invented for the fictional studio "Kilnline".

## Rules

- Fictionalise everything: the studio name, client names, people, prices, statistics, addresses, and all copy in this spec are invented. No real brand, product, platform, or person name may appear anywhere in the build.
- All imagery is a labelled placeholder box (a coloured block with a caption naming what belongs there, e.g. "Placeholder: team workshop photo"). No external image URLs, no stock photos, no real logos; client logos are grey wordmark placeholders with invented names.
- Contact details use `.example` addresses only (for example `hello@kilnline.example`) and clearly fictional details.
- Do not replicate any cookie or consent banner, chat widget, or third-party embed.
- Motion timings come only from the Motion Table (§8A). Anything marked "not recorded" gets a sensible default you choose, but must not be presented as measured.
- Respect `prefers-reduced-motion`: disable autoplay progress bars, marquee movement, and pop animations, showing final states immediately.
- One page only; every link is a placeholder anchor or `.example` address.

# Replica Specification

## §1 Palette and type

Measured palette (only these hex values; do not add others):

- Signal orange-red — `#e55225` (primary buttons, active states, progress bar, highlights)
- Bright ember — `#ff6f43` (secondary accent, active tab underline, hover warmth)
- Pale ground — `#f2f4f8` (page background, neutral white)
- Ink — `#101010` (primary text, dark alternate sections, footer)
- Peach tint — `#ffe4db` (soft accent panels, tags, score badge ground)
- Mist — `#edf1f7` (card fills, alternate light panels)
- Hairline — `#dde2eb` (borders, dividers, table rules)

Cards sit in plain white (described, no extra hex) on the pale ground; dark alternate bands invert to ink with pale text. Type character (no proprietary font names): one neutral grotesque sans-serif family throughout, headings and body alike, in regular, medium, and semibold weights, with tight heading leading and slightly condensed, workmanlike letterforms. Measured steps: hero headline 4.5rem on desktop stepping down to 3.25rem then 3rem at smaller widths; section headlines about 3rem; body text 1rem with a 1.125rem medium step and 1.25rem large step; small labels 0.75rem, uppercase with wide letter-spacing for eyebrows. Layout container caps around 76rem with generous section padding (large sections use roughly 6rem vertical rhythm). Shape language: soft rectangles — cards about 0.5rem–1rem radius, larger panels up to 1.5rem, pills and chips fully rounded, circular icon buttons.

## §2 Header and navigation

A slim top bar, pale ground, hairline bottom border. Left: the Kilnline wordmark placeholder. Centre-left: three dropdown menus labelled "Services", "Use Cases", and "Resources", each opening a wide panel of grouped links with one-line descriptions (services: a one-off project, a monthly subscription, strategic consulting; use cases grouped by team — Marketing, Sales — and by job, such as proposals on demand, document intake, a self-sorting inbox, and ad-campaign monitoring, plus a "+100 more use cases" link; resources: webinars, tools, guides, articles, newsletter). Right: plain links "Case Studies", "About", "Pricing", a language switcher dropdown (two invented locale options), and a solid orange-red pill button "Book an intro call". On mobile the centre links collapse behind a menu button; the language switcher and call button stay visible. Dropdown panels fade/slide in (see §8A for the measured stacking transition; panel motion itself is not recorded).

## §3 Hero

Full-width pale section, left-aligned, very large headline across three lines in the spirit of "We build AI-powered workflows for B2B marketing and sales teams", with the middle phrase emphasised in orange-red or underlined. Above it, a small rating pill: five stars and "5.0 from 80+ client reviews" (invented). Below, one supporting paragraph explaining that the studio acts as an external automation team that designs, launches, and runs the workflows behind the pipeline, from lead generation to outreach, follow-up, and reporting. Primary orange-red pill button "Book an intro call", and beside/under it a row of three quiet outline pills labelled "Ask an AI assistant" variants with generic sparkle icons (no real product names). To the right or below, a large rounded video frame placeholder ("Placeholder: 60-second studio intro video") with a circular play button and poster image; pressing play fades the poster out. Under the hero, a muted line "Trusted by teams like" and a horizontally moving band of invented client wordmark placeholders.

## §4 Social proof strip

Directly under the logo band, a rotating set of short testimonial cards (quote, invented name, role, company placeholder) that cross-fade between entries, each with a small "Case study" tag. Keep three invented quotes about turning audience reach into measurable pipeline, reclaiming days spent on manual reporting, and automating internal processes so the team can focus on client work. The rotation interval is not recorded; choose a calm default and pause on hover.

## §5 The AI advantage — before / after

Eyebrow "THE AI ADVANTAGE", headline in the spirit of "Your competitors aren't working harder. They're already using AI." Two side-by-side panels: left, muted/mist panel "Marketing and sales without AI" with three pain rows (manual routine work eating the week; slow lead response while others reply automatically; growth that doesn't scale because more leads just mean more operations). Right, peach-tinted or white panel with orange-red accents "Marketing and sales with AI" with three matching benefit rows (time back for work that counts; faster, consistent lead capture, enrichment, scoring, routing, and follow-up; more output without more headcount). A closing line under the panels: "You don't need a bigger team. You need better systems." Follow with a short transitional block: a two-part headline "You know what's possible with AI — but the implementation is missing" and one sentence promising ideas turned into running systems, plus a "Use cases" link.

## §6 Use-case catalogue

Eyebrow "USE CASES", headline "From idea to revenue.", one intro paragraph, then a grid of ten use-case cards (two or three columns on desktop), each with a small icon placeholder, a bold title, and two lines of copy. Invented titles in this spirit: identify the right customers; landing pages that know who is visiting; become visible on professional networks; personalised outreach; small internal tools for your team; watch competitors automatically; turn social engagement into pipeline; analysis and research agents; integrations and workflows; AI image-creation workflows. A final wide card reads "100+ more use cases" with a line about finding the workflows that actually matter. Cards lift or tint on hover (timing not recorded). Below the grid, a dark ink call-to-action band: headline "Ready to start with your AI system?", one sentence, and an orange-red button.

## §7 Process, pricing, and comparison

Process: eyebrow "THE PROCESS", headline "In five steps from use case to running workflow", then five numbered steps in a row or staggered list — audit your processes; prioritise the best workflows; connect your tool stack; build and launch the workflows; measure, improve, and scale — each with two lines of copy. A slider/carousel treatment with left/right arrow buttons is acceptable; arrow colour transitions are measured in §8A, slide timing is not recorded.

Pricing: eyebrow "OFFER", headline "One concrete AI project, or your external AI team". Two large cards. Card one, "One-off project", for teams with a concrete use case: price line "from €4,800", button "Book a call", checklist (strategy call to scope the use case; workflow strategy fitted to your process; hands-on build with your tools; QA, documentation, and team handover; 14 days of post-launch support). Card two, highlighted with peach tint or orange-red border, "AI subscription", for teams that want continuous progress: price line "€3,900/month", button "Book a call", checklist (40 hours of automation work per month; a dedicated automation specialist; ongoing improvements and new ideas; help prioritising new opportunities; maintenance of existing workflows; monthly strategy and review call).

Comparison: eyebrow "WHY KILNLINE", headline "The AI task force that goes straight into implementation with you.", one intro paragraph, then a four-column table: row label, "Kilnline team" (highlighted column), "In-house team", "Freelancers". Rows: setup; speed; focus; systems; know-how transfer; investment; commitment; AI know-how. Each cell one short invented phrase; the Kilnline column consistently wins on speed, specialisation, and predictable monthly cost. On mobile the table scrolls horizontally or stacks with the highlighted column first.

## §8 Testimonials, case studies, resources

Testimonials: eyebrow "CLIENT VOICES", headline "What our clients say about working with us". A tabbed interface: a row of client name/logo tabs, each with a thin orange-red progress bar that fills over the auto-advance interval (measured in §8A), and a panel showing a large quote, invented name and role, over a soft background image placeholder that cross-fades when the tab changes. Include a small circular "score badge" element that pops in when a testimonial becomes active. Four invented testimonials.

Case studies: headline "Client success stories", intro line, three large cards each with an image placeholder, a category tag (for example "Events", "Agencies", "Tech companies"), a results-led invented headline with a concrete number, and a "Learn more" link. A centred outline button "See all success stories" below.

Resources: headline "Insights, resources, and tools on AI and automation", intro line, three article cards with image placeholder, category tag, title, two-line excerpt, and "Read more" link; invented topics such as funding programmes for mid-sized firms, AI skills employers expect from new graduates, and what new computer-use AI means for companies. Outline button "See all" below. This section may sit on a dark alternate band with pale text, matching the reference's rhythm of alternating light and dark sections.

## §8A Motion Table

Measured motion only. Evidence priority: rendered capture first, then measured CSS, then script literals. Rows marked "not recorded" must not be given invented timings in the build notes.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Primary button inner wrapper | Transform slide of the button fill/label layer | 500ms | ease-in-out | Rendered capture, both viewports |
| Hover / open | Small icon embeds (dropdown chevrons) | Transform rotation | 300ms | ease | Rendered capture, both viewports |
| Open / close | Navbar dropdown container | z-index stacking transition | 300ms | ease | Rendered capture, desktop |
| Scroll into view / count | Contact/stat cards | Transform settle | 420ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Rendered capture, both viewports |
| Scroll into view / count | Contact/stat cards | Filter sharpen from blurred | 420ms | ease | Rendered capture, both viewports |
| Testimonial becomes active | Score badge | Pop keyframe animation (0% / 45% / 100% offsets) | 780ms | cubic-bezier(0.2, 0.8, 0.2, 1) per keyframe | Rendered capture, both viewports |
| Testimonial becomes active | Score badge background | Fill colour transition | 350ms | ease | Rendered capture, both viewports |
| Auto-advance | Testimonial tab progress bar | Width fill across the tab | 10000ms | linear | Rendered capture, both viewports |
| Tab change | Testimonial background image | Opacity cross-fade | 800ms | ease | Rendered capture, desktop |
| Tab change | Testimonial panel | Opacity fade | 300ms | ease | Rendered capture, desktop |
| Rotate | Logo-band testimonial wrapper | Opacity and transform cross-fade | 400ms | ease | Rendered capture, desktop |
| Play pressed | Hero video poster | Opacity fade out | 450ms | ease | Rendered capture, both viewports |
| Hover | Process slider arrows | Background-colour change | 300ms | ease | Rendered capture, both viewports |
| Hover | Text links | Opacity change | 200ms | ease | Rendered capture, both viewports |
| Open / close | Mobile menu panel | Transform slide | 300ms | ease-in-out | Rendered capture, mobile |
| Scroll | Section reveal animations generally | not recorded | not recorded | not recorded | No rendered events captured for generic reveals |
| Autoplay | Logo band marquee movement | not recorded | not recorded | not recorded | Script-driven; no duration measured |
| Open / close | FAQ accordion height | not recorded | not recorded | not recorded | Not isolated in capture |

## §9 FAQ and final call to action

Eyebrow "FAQ", headline "Your questions, our answers". A long accordion of about fourteen questions with invented answers, covering: what the studio actually does; whether it is an agency, freelancer, or software tool; who it is for; whether subscription is mandatory; what the subscription includes; which workflows can be built; working with existing tools; how fast work can start; who owns the workflows; maintenance after launch; difference from an in-house automation role; difference from a freelancer; what collaboration costs; what happens in the first call. One item open at a time, chevron rotates on open. Under the accordion, a small "Still have questions? Just write to us." line with a `hello@kilnline.example` link. Final call-to-action band (dark ink or peach): headline in the spirit of "When will you start using the power of AI?", a sentence promising six concrete use cases in the first call, and an orange-red "Book an intro call" button.

## §10 Footer

Dark ink footer, pale text. Top: wordmark placeholder and a newsletter signup row (email input plus button, with invented success and error microcopy shown on submit; no real submission). Link columns: Services (one-off project, subscription, consulting, AI agency), Company (case studies, events and webinars, newsletter, skills, glossary, careers, press), Legal (privacy, imprint, privacy settings), Social (three generic social links as placeholders). Bottom row: invented legal line with a fictional street address in a fictional city, copyright, and a privacy-policy link. No consent banner, no tracking notice replication.

## Responsive

Measured breakpoints in the reference styles: 991px, 767px, and 479px max-width steps (plus a 520px tweak and large-screen steps at 1280px/1440px). Verified by capture at 1440×900 desktop and 390×844 mobile only; intermediate widths were not rendered, so behaviour between those points is inferred from the breakpoint steps, not observed. At mobile width: navigation collapses to a menu button, hero headline steps down to about 3rem, use-case and pricing grids stack to one column, the comparison table scrolls or stacks, testimonial tabs compress, and page height grows substantially (about 18,960px captured versus about 16,141px on desktop). Hover effects are desktop-only; touch targets stay at least roughly 44px.

## What does not exist

No cookie or consent banner. No chat widget, no real video file, no real client logos, no real product or platform names, no login, no pricing calculator, no blog index, no search. The newsletter form and booking buttons are visual placeholders only. No dark-mode toggle; dark sections are fixed bands within the light page. No page other than this homepage is in scope.

## Build

Single static page (HTML/CSS/JS or a small component framework) with semantic sections in the order above. Use CSS custom properties for the seven measured hex values and the type steps. Implement: dropdown menus with keyboard support, testimonial tabs with the measured 10000ms linear progress fill and pause on hover/focus, FAQ accordion with aria-expanded, logo band as a CSS marquee (timing your choice, not measured), score-badge pop using the measured keyframe offsets, and button hover slide at 500ms ease-in-out. All media are labelled placeholder boxes with fixed aspect ratios so layout does not shift. Honour `prefers-reduced-motion` throughout.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, hero headline wraps in three lines on desktop, no horizontal scroll, testimonial progress bar fills in about ten seconds and pauses on hover, FAQ opens one item at a time, comparison table remains readable on mobile, and every button/link is a placeholder or `.example` address. Confirm no real brand, person, or platform name appears anywhere, no consent banner exists, only the seven listed hex values are used, and every animation timing in code matches §8A or is a clearly unmeasured default.
