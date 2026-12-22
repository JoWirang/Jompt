---
title: Velora Momentum Works — Operations Automation Studio
sourceUrl: https://aaapulse.com/en
siteType: Agency & Studio
author: tole
tags: automation studio, dark glass, dashboard demo, services, bilingual
---

# Velora Momentum Works — Operations Automation Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page marketing site for a fictional operations-automation studio. Work from this specification alone: every layout, copy block, component, and motion value you need is written below. Where a value is marked "not recorded", choose a tasteful equivalent and do not present it as measured. Build a polished, production-feeling page, not a wireframe: real spacing rhythm, real hover states, real responsive behaviour, and working in-page demos with sample data.

## Goal

Recreate a dark, glassy, single-page studio site that sells one promise: a shop or small business can hand its repetitive operations — answering repeat customer questions, syncing orders, issuing invoices, publishing content, reading its numbers — to automated systems that a human still approves. The page must feel like a working product, not a brochure: the hero carries a live-feeling operations dashboard, a later section lets the visitor pick a business type and watch a project move from intake to delivery, and every service is shown as a small working-looking module rather than a paragraph of claims. The visitor should leave understanding seven services, four interactive showcase builds, a template library, a five-value commitment list, and a three-step way to start, with one clear call to action repeated at the top, in the hero, and at the end.

## Rules

- Fictional brand only: the studio is "Velora Momentum Works" everywhere; contact is hello@velora-momentum.example and every link is a placeholder anchor or a .example address.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no exit-intent overlay.
- Media is placeholder boxes: labelled, softly bordered rectangles with a caption naming what belongs there (dashboard screenshot, film still, template preview). Never hotlink stock imagery and never invent a logo image; the wordmark is typeset text with a simple geometric mark drawn in CSS or inline SVG.
- Sample data is allowed and expected inside the demos, and each demo is labelled as sample data in small print. Nothing on the page actually submits: forms are inert demonstrations.
- Dark theme only. There is no light-mode toggle on this page.
- Motion must respect prefers-reduced-motion: ambient loops stop, reveals become instant, smooth scrolling becomes instant.
- Keep the page a single document with anchored sections; the showcase and template cards are teasers, not separate pages.
- Copy below is the copy to use. Do not add testimonials, client logos, pricing tables, or statistics beyond the sample-dashboard numbers given.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Ink background: #0B0B0B — the page ground, near-black, used for the body and the deepest panels.
- Pure black: #000000 — shadows, the darkest gradient stops, and text on the accent.
- White: #FFFFFF — primary text and the brightest glass highlights; secondary text is white at reduced opacity (roughly three-quarter and three-fifth strength), hairlines are white at roughly one-eighth to one-quarter strength.
- Signal cyan: #18C7D9 — the single accent: active states, chart bars, links on hover, the live indicator, focus rings, and small numeric highlights. Use it sparingly; most of the page is monochrome.
- Pale cyan wash: #DDF9FC — rare tinted fills behind cyan moments, such as a highlighted chip or a soft glow core.
- Deep petrol: #091A24 — the blue-black tint inside the ambient background drift and the deepest glass gradient stop.
- Raised charcoal: #161616 — raised card fill where glass translucency is not used.

Glass recipe, applied consistently to the header bar, hero dashboard, service rows, demo modules, plates, and value list: a vertical gradient from white at about 8.5% opacity to white at about 2.8% opacity, a 1px edge of white at about 14% opacity, an inset top highlight of white at about 16% opacity, a deep soft drop shadow, and backdrop blur around 20px with saturation around 155% (reduced to about 14px blur and 135% saturation on small screens). Corner radius is 22px on large glass surfaces and 14px on small ones, stepping down to 18px and 12px on mobile; pills and chips are fully rounded, avatars and status dots are circles, and inner tiles sit around 10–16px.

Type: three families. Display headings use Alexandria (fallback Readex Pro, then system sans) — geometric, tight, confident. Body and interface text use Manrope (fallback system sans). A secondary Arabic-capable face, Readex Pro, is reserved for the language-switch label and any Arabic sample strings inside demo modules. Hero headline size is fluid, clamp(36px, 6.4vw, 78px), with tight line-height; section headings sit in the mid-30s to high-40s on desktop and scale down on mobile. Eyebrow labels are small, uppercase or numbered, letter-spaced, in secondary white. Numbers inside dashboards use tabular figures so counters do not jitter. Page gutters are 16px on mobile and 40px from the desktop breakpoint; content is centred in a wide wrap with generous vertical rhythm between sections.

Ambient background: the whole page sits over a very slow drifting wash — a large, blurred petrol-and-cyan radial field that translates a few viewport units over a 48-second ease-in-out alternate loop. It must stay subtle enough that text contrast never suffers, and it stops entirely under reduced motion.

## §2 Header and navigation

A slim fixed glass bar, 56px tall, spans the top with the gutter padding. Left: the geometric mark plus the wordmark "Velora Momentum Works" (shortened to the mark plus "Velora" if space is tight). Centre or right, on desktop: text links Services, Showcase, Systems & interfaces, Templates, Concepts, Identity films, For stores, Workshop, About. Then a language switch labelled with the Arabic word for Arabic, and a pill call to action "Start a project" in white with ink text. On mobile the links collapse behind a "Menu" button that opens a glass sheet listing the same links plus the call to action; the sheet closes on link tap, on the close control, and on Escape. Header links smooth-scroll to their sections (instant under reduced motion). A skip link, "Skip to services", is the first focusable element and appears on focus. The header gains a slightly stronger glass fill once the page is scrolled; the exact scroll threshold is not recorded.

## §3 Hero

Centred composition. An eyebrow line reads "From idea to momentum" with a small live dot, followed by a supporting line "Built for growing stores and businesses". The headline, three stacked lines, reads "We automate / operations / for your store and business", with the middle line allowed a cyan or outlined treatment — keep it monochrome with one accent word at most. Sub-copy: "Automated replies, synced orders and invoices without copy-paste, and digital systems built to streamline your operations." A reassurance line follows: "Scope and timeline written before we start." Two actions: a primary pill "Start your request →" and a quieter "Explore our work ↓" that scrolls to the showcase.

Behind and below the copy, a curtain of thin vertical light bars breathes slowly — each bar fades and scales vertically on a 9-second alternate loop with staggered opacity. It is decoration only, aria-hidden, and stops under reduced motion.

Below the actions sits the hero dashboard: a large glass panel labelled with the studio name, tabs (Overview, Auto-reply, Orders & invoices, Channels), and a "Connected sources" row listing Online store, Invoicing system, WhatsApp & email. Inside, a grid of stat tiles with sample numbers: Automated replies 4,313 this month; Synced orders 1,206 store to sheet; Avg. reply time 1.4s this week's average; Invoices issued 1,188 no manual entry. A question module asks "Which question do customers repeat most this week?" with an "Another question" button that cycles sample questions. An "Agent activity 4/4" checklist shows four steps — Reading this week's conversations; Grouping questions by topic; Comparing them with current replies; Drafting a reply update — with a small spinning indicator on the active step. A bar chart, "Orders received automatically", compares This week against Last week across Sun–Sat. An agent summary card reads: "Sizing is the most repeated question this week; the agent drafted a size chart for the auto-reply, ready for your approval", signed "You decide · it runs automatically". A channel split lists WhatsApp 48%, Store 35%, Instagram 12%, Email 5% as slim proportion bars. A "What the agent runs most" list ranks Answering repeat questions 4,313; Confirming orders 1,206; Issuing invoices 1,188; Updating shipping status 1,140. Small print under the panel: "A preview dashboard with sample data showing how we build, not customer data." Tabs switch the visible module grouping with a short fade; exact tab choreography is not recorded.

Directly under the hero, an index strip lists the page contents as numbered anchor chips: 01 Services, 02 Live workflow demo, 03 Systems & interfaces, 04 Ready templates, 05 Identity films, 06 What we commit to.

## §4 Services — seven rows

Section eyebrow "01", heading "Seven services, from idea to momentum". Seven full-width glass rows, each with a two-digit number, a category tag (Foundation, Operations, or Growth), a title, one sentence, and a request link with an arrow. Rows lift and brighten on hover; the arrow nudges right.

1. 01 · Foundation — "A brand identity clients remember" — Logo, color and type system, brand manual, and templates for posts and documents. Link: Request identity →
2. 02 · Foundation — "A website or store built for orders" — Bilingual Arabic/English site built for mobile, with a request form that reaches your inbox. Link: Request a site →
3. 03 · Operations — "Automated replies to customer questions" — Smart replies on your channel, with a clear handoff point to your team. Link: Request automation →
4. 04 · Operations — "Orders and invoices without copy-paste" — Automated flow from order to invoice, plus an operations guide showing when you step in. Link: Request order sync →
5. 05 · Growth — "Consistent content publishing" — Monthly plan, ready-to-publish assets, and a clear publishing calendar. Link: Request content plan →
6. 06 · Growth — "Clear sales & performance dashboard" — An always-on numbers page showing what sells and what lags, plus a monthly action report. Link: Request dashboard →
7. 07 · Operations — "Post-launch operations & care" — Hosting management, monitoring, updates, a monthly report, and one dedicated point of contact. Link: Request ongoing care →

## §5 Live workflow demo — intake to delivery

Section eyebrow "02", heading "Watch your project move from intake to delivery", sub-copy "Pick your business type to preview how your project moves through our system", and small print "In-page demo with sample data; nothing is submitted". A business-type picker offers Store, Restaurant, Clinic, Services as pill buttons; Store is selected by default and switching re-labels the demo content. A four-step progress track reads 01 Intake, 02 Scope, 03 Build, 04 Delivery, with an expanding ring on the active node.

Stage panels, shown in sequence as the visitor advances or scrolls:

- Intake: "Your type of business and what you need, on one page." A mock request form (placeholder fields: Type of business — Store; What you need — "Replies to questions about sizes and stock, and invoices I don't write by hand"; a Send button) beside a receipt card: "Your request arrived, and we read it before we write the scope."
- Scope: "What we build and when we deliver it, written before any work." A scope card lists three deliverables (an automated reply to questions about sizes and stock; orders logged automatically and invoiced with no manual entry; a monthly report on what sells and what does not), a timeline line "Written here before any work", the note "No step before you read the scope and approve it", and an "Approve the scope" button that flips the card to "You approved, and the build starts". Small print: "For display only, it sends nothing."
- Build: "Identity, website, automated reply, orders and invoices, and content." A swipeable rail of five module cards, counter "01 / 05", hint "Swipe to see the five services": 01 Identity (brand.kit) with a placeholder logo tile, "Your store", and Aa Bb Cc type specimen; 02 Website or store (site.form) with a placeholder storefront, language chips, "Order from the product page", an Order button, and an inbox note "A new order reached your inbox"; 03 Automated reply (agent.reply) with a chat pair — "Do you have the linen shirt in size M?" / "In stock, order it from the product page" — and a handoff line "Return request → handed to you"; 04 Orders and invoices (order → invoice) with "Order: two linen shirts" and steps New order, Invoice created, Sent to the customer, plus "You step in if sending fails"; 05 Regular content (calendar.month) with a week grid — Sun New product, Tue Customer question, Thu Behind the scenes.
- Delivery: "We deliver one step that works, then the next." A second swipeable rail, counter "01 / 02", hint "Swipe to see the two services": 06 Your numbers (report.month) listing Most ordered this month — Linen shirt, Shemagh, Leather belt; 07 Monthly follow-up (ops.check) listing Store page Running, Updates Applied, Monthly report Ready. A "Delivered" badge closes the stage.

Rails scroll horizontally with snap, support drag and swipe, and update their counters from scroll position. Stage transitions fade and rise; per-stage timing beyond the motion table is not recorded.

## §6 Systems & interfaces showcase

Section eyebrow "03", heading "Systems & interfaces we build", sub-copy "Four interactive builds for showcase brands, open and test each one live · Built to demonstrate our craft, not client work". Four large cards in a rail or grid, counter "01 / 04", each with a number, a fictional product name, a one-line title, a sentence, two tags, a placeholder media box, and an "Open the page →" link:

1. Lantern Desk — "An AI agent inside your store dashboard" — Guides your staff on returns, explains rejected coupons, and updates shipping addresses after staff approval. Tags: Chat agent, Interactive dashboard.
2. Order Current — "Every order moves along its path automatically" — A full month of store orders simulated end to end without manual handoffs, open any order to inspect every stage. Tags: Automation, Sample data.
3. Orbit Supply — "An AI-powered supply chain" — A 3D point-cloud map tracking warehouses and fleets as you scroll: live view, forecast, then human-approved action. Tags: AI, 3D WebGL.
4. One Letter Studio — "A designer portfolio built around one letter" — A code-sculpted letterform whose light follows your cursor, with live local time and light and dark modes. Tags: Visual identity, Creative code.

A closing link reads "Explore 4 more builds →". Cards tilt or sheen subtly under the pointer on hover-capable devices; the sheen follows the pointer position inside the card. Exact tilt angles are not recorded.

## §7 Ready templates

Section eyebrow "04", heading "13 ready templates tailored to your brand", sub-copy "Customized with your name, colors, and content · Live preview pages for showcase brands, not client work". One featured template card with a placeholder preview box, the line "The page weaves itself as you watch, thread by thread, and your scrolling is the shuttle", and links "Open the page →" and "Request this template →". Below, an index list of template rows (number, fictional name, category): 01 Loom & Thread — A craft or fashion store; 02 Quiet Counsel — A law firm or consultancy; 04 Kiln House — A café, restaurant or roastery; 06 Dune Lodge — A lodge, chalet or camp; 07 Off-Plan Homes — An off-plan residential project; 08 Swift Haul — A shipping and delivery company; 11 Mind Loom — An AI platform. Rows highlight on hover and the featured preview swaps to the hovered row on desktop; on mobile rows simply stack. A closing link reads "View all 13 templates →". Only the seven rows above are named; do not invent the remaining six.

## §8 Identity films

Section eyebrow "05", heading "How an identity is built in seven connected films", sub-copy "Seven short connected films, the final frame of each opens the next". Seven chapter cards in a horizontal rail, each a placeholder film still (16:9 box with a play glyph and duration label "not recorded") with a title and one line: The spark — Every identity begins with a question; Before words — First impressions arrive before copy; The elements — Logo · color · type · system; Why it matters — Recognized at first glance; Color — Color is a decision, not a whim; The path — From idea to brand manual; Everywhere — One system across every touchpoint. A closing link reads "Request your brand identity →". Cards do not autoplay; hovering raises the card and brightens the still.

## §8A Motion Table

Rendered capture evidence (desktop 1440×900 and mobile 390×844) is the primary source below; measured stylesheet values fill gaps; anything neither observed nor measured is "not recorded". The shared easing curve is cubic-bezier(.16, 1, .3, 1) unless a row says otherwise. Excluded from the genuine counts: zero-duration visibility flips and the 900ms linear infinite spinner on the active agent step (a loading artifact, recreated as a simple rotating indicator but not counted as design motion). No consent, loader-screen, skeleton, or progress-bar motion was observed.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load, ambient | Page background wash | Slow drift of the blurred petrol/cyan field, translate(-4vmax, 3vmax), alternate loop | 48000ms | ease-in-out, infinite alternate |
| Page load, ambient | Hero light-bar curtain (7 bars) | Opacity and vertical scale breathing, scaleY .92→1, staggered negative delays (-1000ms to -6000ms) | 9000ms | cubic-bezier(.16, 1, .3, 1), infinite alternate |
| Scroll into view | Section blocks, cards, list items (reveal class) | Fade in while rising into place | 450ms | cubic-bezier(.16, 1, .3, 1), per-item delay via a custom property (observed delays 100–900ms in steps) |
| Scroll into view | Large panels and plates | Opacity fade | 800–1200ms | cubic-bezier(.16, 1, .3, 1); some with 250ms delay |
| Scroll into view | Workflow progress node | Expanding ring, scale 1→3.2 while fading out, once | 1100ms | cubic-bezier(.16, 1, .3, 1), 550ms delay |
| Hover (fine pointer) | Service rows, cards, plates | Lift with shadow deepening (transform + box-shadow) | 500ms | cubic-bezier(.16, 1, .3, 1) |
| Hover | Links, nav buttons, chips | Color transition | 250–400ms | cubic-bezier(.16, 1, .3, 1) |
| Hover | Buttons and pills | Background-color and border-color transition | 300–400ms | cubic-bezier(.16, 1, .3, 1) |
| Hover | Card sheen highlight | Radial highlight follows pointer position; position updates are immediate, fade timing not recorded | not recorded | not recorded |
| Click / tap | Dashboard tabs, business-type pills | Active state color/background swap; panel content fade | 300ms color; panel fade 400–700ms | cubic-bezier(.16, 1, .3, 1) |
| Click / tap | Approve-scope button | Card state flip with opacity/transform | 450ms | cubic-bezier(.16, 1, .3, 1) |
| Click / tap | Menu button (mobile) | Glass sheet opens: opacity + transform, visibility flips at the end | 300ms opacity, 400ms transform | cubic-bezier(.16, 1, .3, 1) |
| Auto-advance in demo | Agent activity steps, toast/tip notes | Step state changes with color/opacity; tip repositioning (top/left) | 300–400ms; tip move 300ms | cubic-bezier(.16, 1, .3, 1) |
| Scroll / swipe | Module rails and showcase rail | Native horizontal scroll with snap; counter updates from scroll position; programmatic scroll is smooth | not recorded (native) | smooth behaviour, instant under reduced motion |
| Anchor navigation | Header and index links | Smooth scroll to section | not recorded (native) | smooth behaviour, instant under reduced motion |
| Focus | All controls | Cyan focus ring appears | 150ms border-color | cubic-bezier(.16, 1, .3, 1) |

Counts behind this table: desktop capture recorded 507 raw animation events, 353 started, 343 genuine after exclusions; mobile recorded 252 raw, 214 started, 206 genuine. Dominant genuine durations were 250ms, 300ms, 400ms, and 450ms transitions, with 900–1200ms reserved for large fades and the two ambient loops at 9000ms and 48000ms. Under prefers-reduced-motion the ambient loops and spinner stop and transitions collapse to effectively instant.

## §9 What we commit to

Section eyebrow "06", heading "What we commit to", sub-copy "Five values written in our brand book, and every piece of work is measured against them". A numbered glass list, each row a value title and one line: 01 Scope on the page — What we build is agreed with you first; 02 Momentum, not noise — We deliver one step that works, then the next; 03 Human judgment, machine speed — The machine writes and organizes, and a person decides; 04 Beauty is function — Every detail in the design has a job to do; 05 Honest, even when we lose — What we have not built, we do not promise.

## §10 How we start and footer

Section eyebrow "07", heading "How we start", sub-copy "One page where you write what you need, then three clear steps". Three step cards: 01 Write your request — Your business type and needs, on one page; 02 We write the scope and timeline — We send you the scope and timeline in writing to review; 03 We start once you approve — Work begins only after you sign off. A primary pill "Start a project →" and an alternative "Or email us" with the address hello@velora-momentum.example.

Footer: the wordmark and tagline "From idea to momentum", then four link columns — Services (Seven services, Live system demo, Orders and invoices, For stores), Showcase (Systems & interfaces, Templates, Concepts, Identity films), Company (About, Workshop), Legal (Privacy Policy, Terms of Service). A legal strip carries a verified-store line, a unified number line, and a copyright line for the fictional studio with the current year. Social links are text links: X, Instagram, TikTok, Snapchat, all pointing at .example placeholders. No newsletter form in the footer.

## Responsive

Breakpoints measured in the source styles: small phones at 374px, then 559px, 599px, 767px, 899px, 1023px, with min-width steps at 600px, 768px, 900px, 1024px, and 1200px. Behaviour: below 1024px the header links collapse into the Menu sheet and gutters drop to 16px; the hero headline follows its fluid clamp down to 36px; dashboard stat tiles go two-up, then one-up under roughly 560px; service rows stack number and tag above the title; the workflow demo stages stack form above receipt; module rails remain horizontally swipeable at every size with snap and visible counters; showcase cards go from a multi-column grid to a single column under 768px; template index rows keep number, name, and category on one line until 374px, where the category wraps below; footer columns wrap two-up, then one-up. Glass blur and radius step down on mobile as specified in §1. Hover-only effects (card sheen, row lift) are gated behind hover-capable, fine-pointer media queries and must not block touch scrolling. Touch targets stay at least 44px tall.

## What does not exist

No light theme or theme toggle. No pricing section, no plans, no checkout. No testimonials, client logos, case-study metrics, or awards strip. No blog, news, or article list. No team portraits or staff bios. No map, no office address block, no phone number. No newsletter signup, no pop-ups, no cookie or consent banner, no chat bubble. No video that autoplays with sound; the identity films are still placeholders. No search. No account, login, or dashboard access for visitors — the dashboard shown is a labelled sample. No second language version of the page itself; only the language-switch label in the header.

## Build

Single-page build, semantic landmarks (header, main, section per numbered block, footer), anchored ids for services, workflow demo, systems, templates, films, values, and start. Use CSS custom properties for the seven palette values, the glass recipe, radii, and the shared easing curve cubic-bezier(.16, 1, .3, 1). Fonts: Alexandria for display, Manrope for interface, Readex Pro for the Arabic label, each with system fallbacks and font-display swap. Demos are client-side state only: business-type picker, scope approval flip, question cycler, tab switching, rail counters from scroll position, and reveal-on-scroll via IntersectionObserver. Placeholder media boxes keep fixed aspect ratios so layout never shifts. All interactive elements are real buttons or links with visible cyan focus rings, aria-expanded on the menu button, aria-selected on tabs and picker pills, and labels on every control. Respect prefers-reduced-motion throughout, and keep total motion decorative rather than structural: with motion disabled, every section is fully readable in final state.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, hero headline wraps in three lines, dashboard tiles and chart fit without horizontal scroll, the business-type picker re-labels the demo, the approve button flips the scope card, both module rails swipe with updating counters, showcase and template rows respond to hover on desktop and stack on mobile, film cards show placeholder stills, and the footer columns wrap cleanly. Confirm the accent appears only in small moments, glass surfaces share one recipe, no placeholder box loads external media, no form submits anywhere, keyboard focus is visible on every control, and reduced-motion disables the ambient drift, the breathing curtain, the spinner, and smooth scrolling. Confirm no real brand names, no external domains, and no consent banner appear anywhere on the page.
