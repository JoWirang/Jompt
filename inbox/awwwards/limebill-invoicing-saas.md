---
title: Limebill — Invoicing That Chases Itself
sourceUrl: https://www.invoyr.io
siteType: SaaS
author: tole
tags: invoicing, saas, payments, dashboard, pricing
---

# Limebill — Invoicing That Chases Itself

## Role

You are a senior front-end engineer rebuilding a polished marketing homepage for a fictional invoicing product aimed at freelancers, small agencies, and service businesses. Build it as a single self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, a billing-period toggle, and an FAQ accordion. No framework is required; if you use one, the rendered result must match this specification exactly.

## Goal

Recreate the feeling of a calm, confident finance tool: a near-white canvas, deep navy ink, one electric lime accent, generous whitespace, rounded cards, and dense but tidy product mock-ups built from labelled placeholder boxes and fictional numbers. The page must sell three ideas in order — invoices that look professional, payment links clients can tap, and automatic reminders so the owner never chases anyone — then close with integrations, a testimonial, pricing, FAQ, and a final call to action.

## Rules

- Every brand, person, company, product, price, invoice number, and line of copy on the page is fictional and taken from this specification; do not substitute real-world names.
- All contact links use `.example` addresses only, for example `hello@limebill.example` and `https://limebill.example/pricing`.
- Product screenshots are not images: build each mock-up from labelled placeholder boxes, bars, and fictional text so the layout reads clearly without external assets.
- Do not add a cookie or consent banner, a chat widget, a newsletter pop-up, or any modal that is not described here.
- Motion must respect `prefers-reduced-motion`: when reduced motion is requested, reveals, the marquee, and the price swap are disabled and content is simply present.
- Keep interactive elements keyboard reachable, with visible focus states, and keep colour contrast readable on both the light canvas and the dark navy bands.

# Replica Specification

## §1 Palette and type

Use at most these measured colours, and no others as flat fills:

- Page background, a warm near-white: `#fafafa`
- Primary ink and dark-band background, a very deep navy: `#081026`
- Deepest section navy, used behind the dashboard showcase: `#030a17`
- Accent lime for calls to action, highlights, and small status dots: `#8cd600`
- Secondary text slate: `#475569`
- Hairline borders and dividers: `#e2e8f0`
- Card surface white: `#ffffff`

Type character: an elegant high-contrast serif for display headings and pricing figures — fluid hero size clamping roughly 48px to 104px with 0.9 line height and tight tracking, section headings stepping through roughly 36px, 48px, and 60px. Body copy is a clean geometric-humanist sans at 16–20px with 1.5–1.75 line height. A monospace companion is used for eyebrow labels (about 13px, uppercase, wide 0.14em tracking), invoice numbers, and amounts in mock tables; mock-UI microcopy drops to 12–14px. Corners are generously rounded: pills for buttons and badges, about 12–16px radius on cards, 8px on small controls. Shadows are soft and low, never hard-edged.

## Header

A slim sticky header on the near-white background with a hairline bottom border. Left: a small lime rounded-square logo mark beside the wordmark "Limebill" in bold navy. Centre or left-of-centre navigation: Features, Use cases, Pricing, About. Right: a quiet "Book a demo" text link, a "Sign in" text link, and a navy pill button "Get started" with white text. On narrow screens the navigation collapses behind a single menu button; the wordmark and the primary button stay visible.

## Hero

Centred, airy, and typographic. A small pill badge with a lime dot reads "Invoicing for service businesses". Below it a two-line headline at the largest size: "Get paid sooner." then "Invoicing that runs itself." in a slightly muted navy. A two-sentence subhead explains sending polished invoices, taking card payments through a fictional processor, and letting reminders chase late payers. Two buttons follow: a lime pill "Start free trial" with navy text, and an outlined pill "View pricing". Under them, a quiet microcopy row: "Cancel any time · 14-day free trial". Finally a small centred line: "Trusted by freelancers, agencies & service businesses", above a wide product placeholder panel showing a fictional dashboard summary — revenue figure, outstanding figure, overdue figure — built from labelled boxes.

## Reports and reminders

A two-column section. Left column: eyebrow "Reports & reminders", heading "See where you stand — then never chase again.", a paragraph about paid, outstanding, and overdue totals, then two stacked feature rows. First row: "Reports & insights" with copy about ageing, top clients, and spreadsheet export, plus a "See how it works →" link. Second row: "Automated reminders" with copy about polite nudges at 7, 14, and 30 days overdue, plus the same link style. Right column: two stacked mock cards. The top card is a revenue panel labelled "Revenue · Last 6 months" with three fictional figures — Collected $21.4k, Outstanding $4.1k, Overdue $380 — and a simple bar chart of placeholder bars. The lower card is a reminder message mock: "INV-1042 · Harbor & Pine Studio", a red-tinted "7 DAYS OVERDUE" badge, a short polite message addressed to a fictional client, a lime "Pay now" button, and a small timeline "7 days → 14 days → 30 days".

## Everything you need

A section heading "Everything you need" with the line "Why businesses get paid sooner with Limebill", followed by a bento grid of four cards.

1. **Payments everywhere** — copy about card, wallet, or bank transfer from the client's phone. Visual: a phone-shaped placeholder frame showing a fictional payment screen: time "9:41", invoice "#INV-2087", "Amount due $6,420.00", a lime "Pay now" button, a secondary wallet button, and bank-transfer details with a fictional sort code.
2. **Estimates & recurring** — copy about quotes converting to invoices in one click and retainers on autopilot. Visual: two small chips "EST-1018 → INV-1043" and "Monthly".
3. **Multi-currency & VAT** — copy about invoicing in any currency with correct tax and clean exports. Visual: currency symbols £ $ € and a "VAT 20%" chip.
4. **Professional invoices** — copy about four templates, logo, and accent colour, sent as a polished document or pay link. Visual: a miniature invoice mock for "Northwind Studio", billed to "Harbor & Pine Studio", with three fictional line items, subtotal, VAT line, and a bold total due.

## A calmer way to run your money

A dark navy band (`#030a17`) with white text. Heading: "A calmer way to run your money." Subhead: "Invoices, payments and reminders — all in one place, all working while you don't." Three columns follow: "Invoices & estimates", "Payments, built in", and "Reminders & reporting", each with one sentence of copy. Below, a wide dashboard mock placeholder: a left sidebar listing Overview, Invoices, Estimates, Clients, Payments, Expenses, Reports, Settings; a main pane greeting "Welcome back, Mara" with stat cards for revenue this month, outstanding, overdue, and total invoices, plus a "Latest invoices" list of three fictional rows with Issued/Paid status pills. A lime "+ New invoice" button sits in the mock's top bar.

## Integrations

Heading: "Works with the tools you already use" and the line "Get paid and keep the books in sync." Four numbered rows or cards in a horizontal strip: "/ 01 Cardlane", "/ 02 Walletpop", "/ 03 Ledgerly Books", "/ 04 Countwell" — all fictional services. This strip may drift slowly sideways as a marquee on wide screens; it must pause or stop under reduced motion and must never hide content on narrow screens, where it wraps into a two-by-two grid instead.

## Testimonial

A single centred quote in large type: "Since switching, invoicing has become effortless. No unnecessary complexity, no wasted time, and no endless chasing for payments. We get invoices out faster, clients pay quicker, and cash flow has never been better." Attribution below: "Priya Nair — Fernway Studio", with a small circular avatar placeholder.

## Pricing

Heading: "Simple pricing. No per-invoice fees, ever." Subhead explaining monthly or yearly billing with two months free on yearly, and a 14-day trial on every plan. A pill toggle switches Monthly / Yearly, with a small lime badge "2 months free" on Yearly. Three pricing cards:

- **Starter** — fictional yearly price with a per-month equivalent and a saving note; "1 user"; checklist: unlimited invoices & estimates, card payments, bank transfer & 4 templates, expenses & multi-currency.
- **Business** — marked with a lime "Popular" badge and slightly raised; "Up to 5 users"; checklist: everything in Starter, wallet payments, remove the "Powered by Limebill" line, recurring invoices & reports.
- **Pro** — "Unlimited users"; checklist: everything in Business, open-banking sync & import, automated reminders, API access & webhooks.

Each card ends with a full-width "Start free trial" button — lime on the popular card, outlined on the others. Switching the toggle swaps every price figure with a short fade-and-rise. Microcopy under the grid: "Cancel anytime. 14-day free trial on every plan."

## FAQ

Heading: "Frequently asked questions". Five accordion rows, each a question with a "+" affordance that rotates or flips to "−" when open, expanding to a one-or-two sentence fictional answer: Is there a free trial? What payment methods can my clients use? Are there per-invoice fees? Can I change plan later? Does the money go straight to me? Only one row needs to be open at a time; rows are buttons for keyboard access.

## Final call to action and footer

A closing band with the heading "Start getting paid sooner today." and a lime "Start your free trial" button, with microcopy "14-day free trial · cancel any time". The footer is dark navy with the wordmark, the tagline "Invoicing that gets you paid.", and three link columns — Navigation (Features, Use cases, Pricing, About, Roadmap, Book a demo), Legal (Help & guides, Privacy Policy, Terms of Service, Data Processing Addendum), and Contact (Get started, Start free trial, Sign in) — all pointing at `.example` addresses. A bottom row carries a fictional copyright line and a fictional registered-company line for "Limebill Ltd" with an invented company number and a generic city address.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero eyebrow, headline, subhead, buttons | Rise: opacity 0 → 1, translateY(16px) → 0, fill both | 800ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered capture, both viewports |
| Scroll into view | Section headings, cards, mock panels | Reveal: opacity 0 → 1, translateY(28px) → 0 | 1000ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, both viewports |
| Scroll into view, grouped items | Sibling cards/rows in a group | Same reveal, staggered by delay steps of 90ms (0–450ms observed) | 1000ms + delay | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Continuous | Integration strip | Marquee: translateX(0) → translateX(-50%), looping | 32000ms | linear, infinite | Rendered capture, both viewports |
| Billing toggle | Pricing figures | Price swap: opacity 0 → 1, translateY(4px) → 0, fill both | 150ms | ease-out | Rendered capture, both viewports |
| Hover / focus | Nav links, buttons, cards | Colour, background-colour, and small translate transitions | 250ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered capture |
| Scroll / state change | Small circular fixed button, bottom-right | Translate and background-colour transition | 250ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Rendered capture |
| FAQ open/close | Accordion rows | Height/opacity expansion | not recorded | not recorded | — |
| Mobile menu open/close | Header menu panel | Panel entrance | not recorded | not recorded | — |

Reduced motion: with `prefers-reduced-motion: reduce`, the rise, marquee, and price-swap animations are switched off entirely in the stylesheet; content appears in its final state. Reproduce that behaviour exactly.

## Responsive

Breakpoints follow a standard stepped scale at roughly 640px, 768px, 1024px, 1280px, and 1536px. Below about 768px: the header navigation collapses to a menu button, hero type steps down, the reports section stacks with mock cards under the copy, the bento grid becomes a single column, the dashboard mock keeps its sidebar but shrinks its type (or hides secondary sidebar labels), pricing cards stack with the popular card first or in natural order, and the footer columns wrap. Between 768px and 1024px the bento grid and pricing use two columns where space allows. Evidence note: layout behaviour is described from the stylesheet's breakpoint scale and fluid grid classes; treat exact intermediate widths as a faithful approximation rather than a pixel-measured record, and keep every section readable at 390px wide with no horizontal scrolling.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No chat widget, help beacon, or newsletter modal.
- No real photography, stock imagery, or brand logos — every visual is a labelled placeholder or a text mock.
- No blog, changelog, or article feed on this page.
- No video hero, parallax scene, or scroll-jacked pinned sequence; scrolling is native and sections simply reveal.
- No autoplay media or sound.
- No per-invoice fee calculator or interactive quote builder; pricing is a static toggle only.

## Build

Build one page with the sections in the order above. Use CSS custom properties for the seven palette colours, a 12-column-feeling centred container with generous side padding, and utility-style spacing. Implement scroll reveals with an intersection observer adding a visible class; implement the pricing toggle and FAQ accordion with small scripts that also update ARIA attributes. Mock product panels are nested boxes with hairline borders, soft shadows, and fictional text — never external images. Buttons are pills; cards use 12–16px radius; badges are small pills with tinted backgrounds derived from the palette at low opacity.

## Verify

Check the page at a wide desktop width and at 390px: header collapses cleanly, hero stacks, no horizontal scroll, bento and pricing reflow, footer wraps. Toggle pricing both ways and confirm every figure swaps. Open and close each FAQ row by mouse and keyboard. Scroll the full page slowly and confirm each section reveals once, then scroll back up and confirm nothing re-hides awkwardly. Enable reduced motion and confirm reveals, marquee, and price swap are calm or instant. Confirm every link points to a `.example` address and that no real brand, person, or price appears anywhere on the page.
