---
title: Sendhaven
sourceUrl: https://www.audienceful.com/
siteType: SaaS & Product
author: agot
tags: email-marketing, saas, automation, templates, deliverability
---

# Sendhaven — Replica Specification Prompt

## Role

You are a senior front-end developer building a faithful single-page marketing site for a fictional email platform called Sendhaven. Build one self-contained page (semantic HTML, one stylesheet, and a small script) that recreates the measured structure, palette, type scale, and restrained motion described below. Every visible word must come from this prompt; invent no extra customers, integrations, statistics, or competitor names. All imagery must be labelled placeholders: flat panels or simple inline SVG mock interfaces with visible captions such as "Placeholder: email builder canvas with blocks". Never use photographs of people, never use a real logo, and never hot-link external media. Product screenshots are drawn as labelled placeholder panels with skeleton bars, never copied artwork.

## Goal

Recreate a long, confident software landing page: a mega-menu style header, a very large hero statement about agent-assisted email, a platform overview, a templates section, an autonomy section, integrations and flows, commerce lifecycle coverage, a deliverability and transactional section with a code panel, a migration comparison, and a free-start closing section with footer. The character is warm off-white paper with near-black ink, one blue accent, generous spacing, rounded panels, and small functional motion. All copy, numbers, names, and code below are fictional; reproduce them exactly.

## Rules

- Use only the fictional product, customers, and numbers given here. No real brands, competitors, integration partners, or assistant products anywhere on the page.
- Write every price in words, for example "nineteen credits a month", with no currency symbol and no currency code.
- The only email addresses allowed are ada@sendhaven.example inside the code sample and hello@sendhaven.example in the footer, and neither may end a sentence; always follow each with more words or punctuation inside the code, as supplied below.
- Imagery is labelled placeholders and inline SVG only. No photographs, no portraits, no real logos, no external image URLs.
- Do not add a cookie banner, a consent dialog, a newsletter pop-up, a chat widget, or a loading spinner. Forms and popups may be shown as static labelled placeholder panels, never as live overlays.
- Every interactive element must be keyboard reachable with a visible focus ring of at least 2px in the blue accent, offset by 2px. Mega-menu panels must open on focus as well as hover and close on Escape.
- Respect reduced-motion preferences: the captured stylesheet contains 2 reduced-motion blocks. Under reduced motion, entrances become instant and the long ambient scroll and read animations stop.
- Use semantic landmarks: header, nav with an aria-label, main, labelled sections with headings in logical order, and footer. The single h1 is the hero statement.
- The page must read completely with JavaScript disabled; menus degrade to plain link lists.

# Replica Specification

## §1 Palette and type

Measured palette (most frequent first): warm ink `#1f1d1a`; near-black `#111111`; soft black `#111110`; warm paper `#f8f8f2`; charcoal `#191919`; pale grey `#fafafa`; violet `#635bff`; bright green `#50fa7b`; strong blue `#0062ff`; leaf green `#7ab55c`; deep black `#0b0b0b`; warm charcoal `#1c1917`; slate `#1c2230`; sky `#8be9fd`; yellow `#f1fa8c`; warm panel `#f5f3f1`; light grey `#e6e6e6`. Honest note: several of these (the violet, bright green, sky, and yellow) are syntax-highlighting colours from code panels rather than page chrome. Use them only inside the code sample. Page chrome is paper `#f8f8f2`, ink `#1f1d1a`, panels `#f5f3f1` and white, hairlines in light grey, and the strong blue `#0062ff` as the single working accent for buttons, links, and focus rings. Leaf green `#7ab55c` may mark positive deliverability figures. Do not add hues outside this list.

Type: a clean grotesque sans in the Inter style for body and interface text, a geometric sans in the Satoshi style for large headings, and a mono in the Geist Mono style for code, labels, and figures. The hero h1 measures 56px at a 390px viewport, unusually large for a phone, so keep 56px on mobile with tight line-height (about 1.02) and rise to 84px on desktop as a labelled default. Section headings are 34px on mobile and 48px on desktop by default; body copy is 17px with 1.6 line-height; card titles are 20px semibold; meta labels are 12px to 13px mono or uppercase sans. Code is 13px mono on a near-black panel.

Layout: reading measure capped around 650px to 720px for prose (the most common measured max-widths), page column capped at 1200px as a default, side padding 20px on mobile and 40px on desktop. Corner radii measured include 20px, 28px, and 32px for large panels, with smaller derived radii for cards and buttons; use 28px for hero and feature panels, 16px for cards, 999px for pills. Sections use 96px to 140px vertical padding separated by hairlines or panel changes rather than shadows. The captured mobile body height is 17235px, so this is a long page; keep every section, do not compress.

## §2 Sections

1. **Header with mega menu.** Slim bar on paper with a bottom hairline. Left: text wordmark "Sendhaven" in 18px semibold with a small envelope glyph. Centre nav: "Platform", "Solutions", "Integrations", "Resources", "Pricing", each opening a wide panel on hover or focus. Right: "Log in" text link and solid blue button "Start free". Panel contents, exactly: Platform panel groups "Create and send" (Email newsletters, Campaign assistant, Email builder, Agent workspace), "Grow" (Forms and popups, Lead magnets, Drip sequences, Dunning emails, Segmentation, Lightweight CRM), and "Optimise" (Deliverability, Personalisation, Split testing, Analytics, Link tracking, List verification), plus a featured card "Meet the new email builder — Design on-brand emails with drag-and-drop blocks, or let the assistant write and edit them." Solutions panel: featured cards "Software and startups — Onboard, activate, and retain users with lifecycle email", "Ecommerce — Abandoned carts, receipts, and win-backs that drive sales", "Creators — Own your list instead of renting it from an algorithm", plus a plain list "Agencies, Coaches, Mobile apps, Podcasters, Restaurants, Real estate, Education, Non-profits" and a line "Sixty-five use cases. Find your industry." Integrations panel: two featured cards, "Storefront sync — Automations triggered by live store events" and "Payments sync — Onboard subscribers and recover failed payments", plus the line "Fifty-nine integrations. Browse all integrations." Resources panel: "Help centre", "Guides", "Assistant reference", "API and examples". On mobile the whole nav collapses behind a "Menu" button into stacked groups.

2. **Hero.** Eyebrow pill: "Assistant-ready email marketing". H1, exactly: "Email that sends itself, carefully". Supporting line: "One platform for campaigns, automated flows, newsletters, and transactional email, run by your team or by an assistant you connect." Two buttons: solid blue "Start for free" and outlined "See the builder". Under them, a deliverability strip: "99.98 percent delivered, last thirty days" with a thin progress bar and mono labels "30 days ago" and "today", plus a small pulsing blue caret as specified in section 3. Below, a large labelled placeholder panel (28px radius) captioned "Placeholder: email builder with a campaign being edited beside an assistant panel", containing skeleton bars and three small control chips labelled "Image", "Padding 24", "Radius 8".

3. **Platform overview.** Heading: "One platform for humans and assistants to run customer messaging". Three cards: "Collaborate live" — "Edit campaigns and newsletters together, with your team and your assistant in the same document."; "Automation that runs itself" — "Drip sequences and journeys that keep working while you sleep."; "Transactional email" — "An assistant-friendly sending service and API for event-driven messages." Each card has a labelled placeholder thumbnail.

4. **Templates.** Heading: "Templates for emails, forms, popups, and landing pages". A horizontal strip or grid of six labelled placeholder template tiles with names under them: "Welcome series", "Product launch", "Weekly digest", "Abandoned cart", "Event invite", "Win-back". One tile may slowly auto-scroll its inner placeholder content using the long ambient animation in section 3; it must pause on hover and under reduced motion.

5. **Autonomy.** Heading: "Go fully autonomous, or stay in the loop". Paragraph: "Use the built-in assistant, or connect your own through the open protocol. Every send can require human approval, and every decision is logged." Three rows: "Draft" — "The assistant writes and designs from your brief and brand kit."; "Review" — "You approve, edit, or send back with one comment."; "Send and learn" — "Results feed the next draft, with guardrails you set." A small chat-style placeholder panel shows two fictional messages: "Assistant: Draft ready for the spring launch." and "You: Shorten the subject line, then send."

6. **Integrations and flows.** Heading: "Deep integrations and flows that build themselves". Paragraph: "Connect your store, payments, and product events, and Sendhaven proposes the flows, tracks the revenue, and keeps the lists clean." A grid of twelve plain text tiles with fictional generic labels only: "Storefront", "Payments", "Checkout", "Bookings", "Courses", "Podcasts", "Events", "Support desk", "Analytics", "Forms", "Landing pages", "Warehouse". No real product names, no logos; each tile is a labelled placeholder with initials in a rounded square.

7. **Commerce lifecycle.** Heading: "The whole customer lifecycle, handled for you". Four rows: "Welcome" — "First-order offers that arrive while intent is warm."; "Abandoned cart" — "Gentle reminders with the exact items left behind."; "Receipts and shipping" — "Transactional messages that still look like your brand."; "Win-back" — "Recover failed payments and quiet subscribers before they churn."

8. **Deliverability and API.** Heading: "Deliverability monitoring and a full transactional API, built in". Left: three figures with labels, "99.98 percent delivered", "0.02 percent bounced", "24 hour median list clean", plus a short paragraph on authentication checks written in plain words. Right: a near-black code panel with mono tabs "Node", "Python", "Ruby", "cURL" (only the first shown, others switch the sample or are inert buttons with aria-pressed). Code sample, exactly, with syntax colours from the palette: line one, import the send function from the fictional package; line two, await send with a recipient ada@sendhaven.example and template welcome. Render it as preformatted text; the email sits mid-line inside code and never ends a sentence. Under the panel, a muted line: "Assistant reference and examples for building on Sendhaven."

9. **Migration comparison.** Heading: "See why ten thousand businesses moved to Sendhaven". A simple table with three columns: "What you get", "Sendhaven", "Typical legacy tool". Rows: "Assistant drafting" — "Included" / "Add-on"; "Transactional email" — "Same platform" / "Separate bill"; "Migration help" — "Free, done with you" / "Self-serve"; "Pricing" — "From nineteen credits a month" / "Rises with every contact". No competitor names anywhere. A note under the table: "Figures from a fictional survey of migrating teams."

10. **Pricing teaser and closing.** Heading: "Start for free". Paragraph: "Send your first thousand emails each month at no cost. Paid plans start at nineteen credits a month and scale with sends, not contacts." Buttons: "Create a free account" and "Talk to us". A short fictional testimonial above the buttons: "We replaced three tools with Sendhaven and our assistant now drafts the Tuesday send before I have had coffee." Attribution: "Marta Ellison, marketing lead at a fictional homeware shop".

11. **Footer.** Columns: wordmark plus "Email marketing for teams and their assistants."; "Platform" links; "Solutions" links; "Resources" links; "Company" links. Contact line, exactly: "Write to hello@sendhaven.example for migration help and press notes." Bottom row: "Copyright Sendhaven. This product, its customers, and its figures are fictional."

## §3 Motion

Evidence basis, stated plainly: the genuine CDP capture recorded only 2 animation events, so almost everything below rests on stylesheet measurement (102 timed declarations, 2 reduced-motion blocks) and the two rendered events are marked as such. No JS motion literals were found. Library: none required; hand-written CSS keyframes and transitions are the implementation and the free alternative. Scroll behaviour: entrances run once when a section first enters the viewport; the two long ambient animations loop only while their panel is visible and pause off-screen, on hover, and under reduced motion.

| # | Trigger | Element / property | From → To | Duration | Delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------|-----------------|--------|--------|
| 1 | Page load | Hero panel entrance (enter keyframes), opacity + translate/scale via custom properties | opacity 0 → 1 with a small rise (exact offsets are variable-driven in evidence) | 500ms | 0ms | linear as rendered; the stylesheet default for enter is 150ms ease | CDP-rendered |
| 2 | Continuous | Thin blue caret beside the deliverability strip, opacity pulse | 1 → 0.5 → 1 (pulse keyframes; midpoint value is the framework default, not itemised in evidence) | 2000ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 3 | Component mount | Menus, popovers, toasts entering (enter keyframes) | opacity 0, slight offset → opacity 1, no offset | 150ms default | 0ms | ease | CSS-measured |
| 4 | Component unmount | Menus and popovers leaving (exit keyframes) | opacity 1 → 0 | 150ms default | 0ms | ease | CSS-measured |
| 5 | Accordion open | Accordion panel height | 0 → content height | 200ms | 0ms | ease-out | CSS-measured |
| 6 | Accordion close | Accordion panel height | content height → 0 | 200ms | 0ms | ease-out | CSS-measured |
| 7 | Ambient loop | Template tile inner content auto-scroll (o8-scroll keyframes; internal steps not in evidence) | top → bottom → top | 24000ms per cycle | 0ms | cubic-bezier(0.45, 0, 0.25, 1) | CSS-measured |
| 8 | Ambient loop | Reading-progress style sweep in a panel (o8-read keyframes; internal steps not in evidence) | start → end | 32000ms per cycle | 0ms | not stated in evidence; use linear and label it a default | CSS-measured duration only |
| 9 | Hover / focus | Buttons, links, tiles: colour, background, border, shadow | state A → state B | 150ms is the dominant measured duration (20 of 102 declarations); 200ms, 100ms, 300ms, 500ms, 550ms, and 700ms also appear | 0ms | ease (16 named), ease-out (4 named) | CSS-measured census |
| 10 | Status indicators | Ping, bounce, and spin utility animations exist in the stylesheet | framework defaults | not itemised in evidence | 0ms | not stated | CSS-measured presence only; use sparingly or omit |
| 11 | Section entrance | Section headings and cards, opacity + translateY | 0 and 16px → 1 and 0px | 500ms to 700ms (both durations measured) | stagger cards by 80ms as a default | ease-out | Default built from measured durations; not observed |

Not observed: mega-menu open and close timing, tab switching in the code panel, form validation motion, and any scroll-linked transform. Do not invent values for them; reuse rows 3 to 6. Reduced-motion fallback: rows 1, 3, 4, 11 become instant; rows 2, 7, 8, 10 stop with content static; rows 5 and 6 open and close instantly; row 9 colour changes become instant.

## §4 Mobile

At a 390px viewport the capture reports scrollWidth 390 (no horizontal overflow), body height 17235px, and the h1 at 56px. Reproduce that very long single column: 20px side padding, hero heading at 56px, mega menu collapsed behind a Menu button, cards and lifecycle rows stacked, template tiles in one or two columns, integration tiles in three columns of small squares, the comparison table scrollable within its own container with a visible focus outline, and the code panel scrolling horizontally inside itself only. The deliverability strip wraps under the hero buttons. Nothing may overflow the page horizontally. Touch targets are at least 44px tall.

## §5 Verification notes

Honest limits: only 2 genuine CDP events were captured (one 500ms entrance, one 2000ms pulse), so menu behaviour, accordion timing in practice, hover states, and section entrances were not observed rendered; they rest on the stylesheet census and are labelled accordingly. The enter and exit keyframes are variable-driven, so exact offsets were not recovered. The two long ambient animations (24000ms and 32000ms) are measured by duration and, for the first, easing, but their internal steps were not itemised. Several palette colours are syntax-highlighting values, not page chrome, and are quarantined to the code panel in section 1. No video or canvas was present. Competitor, integration, and assistant product names from the original are deliberately absent; every name, figure, price, and the testimonial in section 2 is fictional. The code sample package name and recipient are fictional, and the recipient uses the example domain as required.
