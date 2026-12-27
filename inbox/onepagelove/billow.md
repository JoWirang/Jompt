---
title: Harborledger — From First Lead to Paid Invoice
sourceUrl: https://www.billow.so
siteType: Tech & SaaS
author: tole
tags: saas-landing, client-work, invoicing, crm-dashboard, faq
---

# Harborledger — From First Lead to Paid Invoice

## Role

You are a front-end developer building a single marketing landing page for Harborledger, a fictional all-in-one client-business platform for freelancers, studios, agencies, creators, and consultants. Every brand, person, company, figure, and line of copy in this prompt is invented; use it exactly as written and substitute no real-world names. The page sells one idea: leads, offers, projects, invoices, client records, and finances live in one connected workspace with a single overview screen, so a small service business can see who is profitable, who pays late, and what to do next without stitching together spreadsheets and notes.

In live order the page contains: a slim top announcement strip about an early-bird lifetime discount; a header with wordmark, Product / Pricing / Updates / Switch / Help links, a Log in link, and a filled Get started button; a centred hero with a large two-sentence headline, one supporting paragraph, a primary trial button, and a small reassurance line; a wide interactive-looking product dashboard panel labelled as a demo the visitor can play with; a getting-started band with three numbered-feeling steps (import clients, send a first invoice, watch the overview come alive); a platform band with three feature columns (pipeline, projects, invoicing); a client-records band; an insights band with audience tabs for freelancers, studios, agencies, creators, and consultants; a one-screen summary band repeating the trial call to action; an FAQ section with eight questions; a newsletter signup block with first-name and email fields; a closing feature-index band with a large headline, a grid of capability labels (some marked Soon or On Roadmap), and a final trial button; and a multi-column footer. That is the whole page.

## Goal

One self-contained page that feels like a calm, precise finance product: near-white ground, deep petrol-navy ink, one bright blue accent, generous whitespace, pill buttons, soft 12–20 px card corners, and dense but tidy miniature dashboard UI inside large rounded panels. Display headlines are large (roughly 48–56 px at desktop), tight, and set in a rounded geometric sans character; body and interface text is a neutral grotesque at about 14–17 px, with 11–12 px micro-labels inside the dashboard mock. The dashboard panels do the persuading: revenue figures, a monthly bar chart, outstanding-offer and unpaid-invoice summary cards, progress percentages, and an open-invoices table with status pills. Motion is measured rendered motion: a short fade-and-settle entrance, one slow angled decorative sweep, spring-like panel settles, and small interface feedback on hover — never spectacle beyond §8A.

## Rules

- Use only the fictional Harborledger name, invented people (for example demo user Mara Ellison), invented client companies (for example Northwind Studio and Cedar & Co), invented figures, and the copy structure in this prompt. No real brand, product, company, or person may appear anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, chart bars, and placeholder fills; pure white surfaces are described in words and may be rendered as white.
- Type is described by character only: a rounded geometric sans for display headlines, a neutral grotesque for body and interface text. Do not name or load any proprietary font; use generic system stacks that evoke those characters.
- Motion must follow §8A exactly: implement only the rendered-capture rows stated there, at their measured durations, delays, and easing character. Invent no further entrance, scroll, parallax, or looping animation and no millisecond values beyond §8A. Where a spring-like sampled curve is stated, approximate it with a smooth decelerating curve with no bounce and disclose that stand-in in a code comment.
- Respect reduced-motion preferences: disable even the short hover transitions when reduced motion is requested.
- All links point to in-page anchors or to addresses ending in .example (for example https://app.harborledger.example/signup). The contact address is hello@harborledger.example.
- Media are labelled placeholder boxes, for example "Placeholder: product dashboard screenshot, revenue chart and open-invoices table". Embed no external images, video, logos, or app-store badges; small inline SVG shapes (arrows, check marks, simple chart bars) are allowed.
- Build no cookie or consent banner, no popup, no chat widget, no award badge, and no toast notification of any kind.
- The demo dashboard is a static, readable composition, not a working application: no login, no real data, no form submission. The newsletter fields are inert.
- Keep every figure internally consistent wherever it repeats (revenue total, outstanding amounts, percentages).

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep petrol ink `#001c2e` — headline and body text, dark bands, footer ground.
- Petrol panel `#00253d` — secondary dark surfaces and dashboard sidebar tones.
- Bright product blue `#0080fc` — primary buttons, links, active states, chart emphasis.
- Sky accent `#09f` — highlights, small badges, focus and hover accents.
- Pale mist ground `#fafafa` — page background bands behind cards.
- Hairline grey `#ededed` — card borders, table rules, dividers.
- Slate secondary text `#4c6476` — supporting paragraphs, micro-labels, captions.

Card surfaces themselves are white, described in words only. Type: display headlines in a rounded geometric sans character, semibold, tight line-height, roughly 56 px hero / 48 px section / 32 px sub-head at desktop; body in a neutral grotesque at 15–17 px; dashboard microcopy at 11–14 px with tabular-feeling numerals. Buttons are full pills; cards use roughly 12–20 px corner radii; small controls about 6–10 px.

## §2 Announcement strip and header

A slim full-width strip above the header carries one centred line: "Early-bird pricing: 50% off for lifetime", linking to a pricing anchor. Below it, the header row holds the Harborledger wordmark at left, centred or right-aligned nav links (Product, Pricing, Updates, Switch, Help), a quiet Log in link, and a filled blue pill Get started button. Nav text is small grotesque; hover feedback is a short colour fade per §8A.

## §3 Hero

Centred composition on the pale ground: headline "From first lead to paid invoice. All in one place." in two sentences across two or three lines; one supporting paragraph explaining that Harborledger runs the whole client business — leads, offers, projects, invoices, client records, and finances — and shows who is profitable and what is working; a filled blue pill button "Start your trial"; and a small slate reassurance line "14-day free trial · Cancel anytime." A small announcement pill above or below the hero reads "Introducing higher-converting offers" and links to an updates anchor.

## §4 Demo dashboard panel

A wide white rounded panel with a soft hairline border, introduced by a playful slate caption such as "Go on, play with it". Inside, a miniature application frame: left sidebar with Search, Operations (Leads, Projects, Invoices), client records (Accounts, Contacts), the demo user Mara Ellison, and a revenue figure; main area headed "Overview" with "Revenue — year to date" and a large total, a "+25%" pill, a note about growth versus last month, a monthly bar chart labelled May through December with blue bars and value gridlines, two summary cards (outstanding offers with a total; unpaid invoices with a total), two progress stats (costs covered this month; yearly revenue target) with thin progress bars, an active-accounts count, and an "Open invoices" table with columns Invoice, Account, Project, Type, Amount, Date, Status and two invented rows, one marked overdue with a Reminder pill and one awaiting payment. Everything is static placeholder UI built from text, rules, and simple shapes; label the whole panel as a placeholder composition in an accessible caption.

## §5 Getting started

Eyebrow "Getting started", headline "Send your first invoice in under five minutes", and a short paragraph promising fast setup with no long onboarding. Three step cards in a row: (1) "Bring your clients with you" — import existing data in one click from a spreadsheet file or assisted import, with a "See how to switch" link; (2) "Send your first invoice" — create a polished invoice in under two minutes by picking a client and adding line items, beside a miniature invoice/payment placeholder showing a deposit note, payment terms, and a pay-by-card button shape; (3) "See your overview come alive" — every invoice, payment, and lead instantly shapes the overview. A text link under the steps reads "Try it for 14 days — free".

## §6 Platform features

Eyebrow or headline "One platform for client work" with a supporting line about staying on top of clients, projects, invoices, and cash flow without spreadsheet mess. Three columns, each with a small placeholder visual, a bold lead-in, and one sentence: "Own your pipeline — stop losing warm leads" (every conversation, quote, and next step in one place); "Run projects with ease — know where things stand" (contracts, offers, and invoices connected per project); "Send invoices fast — no more chasing payments" (paid faster, in any currency, with automatic payment reminders). A link "Explore its capabilities" anchors to this section.

## §7 Client records, insights, and summary

A band headed "Your client records, included" explaining a real client history — contacts, notes, and profitability signals — without a separate tool or tab-switching, beside a placeholder panel of account cards. Next, an insights band: eyebrow "Before & after", headline "Better insights. Fewer tools.", one sentence about seeing what works when everything is connected, and audience tabs labelled Freelancers, Studios, Agencies, Creators, Consultants above a card reading "Your back office, finally sorted" with three check-marked outcomes (send invoices and chase payments automatically; see paid, pending, and overdue at a glance; keep every client and project in one place). Tabs may switch the card's supporting line or rest as a static selected state; no tab-switch timing was recorded, so any switch is instant. Then a summary band: headline "Your service business, on one screen.", a paragraph naming leads, offers, projects, invoices, and cash flow as connected and visible in the overview, the trial button, and the reassurance line again.

## §8 FAQ and newsletter

Eyebrow "FAQs", headline "Totally fair to ask.", a slate sub-line, and eight question-and-answer pairs in a tidy two-column or stacked list: whether it is accounting software (no — it covers the client side from lead to paid invoice, with PDF/CSV export for an accountant); whether there is a free plan (no, but a 14-day free trial); how the trial works (full access, cancel anytime); switching plans (upgrade, downgrade, or cancel, no lock-ins); supported currencies (100+, with a "see the full list" link); data security (encryption and secure cloud infrastructure, data stays yours); inviting a team (yes, including an accountant, role permissions coming soon); and getting help (help centre or email, answers within a few hours). Below, a newsletter block: "Get the newsletter", one line promising product updates and practical tips with no spam, first-name and email fields, and a "Subscribe now" pill button. Fields are inert placeholders.

## §8A Motion Table

Evidence: rendered CDP capture in both viewports (desktop 1440×900 and mobile 390×844), counting started genuine events only and excluding canceled and zero-duration artifacts. Every duration, delay, and easing below was measured in that capture; unlisted motion is not recorded and must not be added. Spring-like rows were recorded as sampled linear() curves; approximate that character with a smooth decelerating curve, keep the measured duration exact, and disclose the stand-in in a code comment.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Main hero / page container | Fade from near-transparent to fully opaque with a slight scale settle (about 0.996 to 1 on desktop) | 300 ms, after a 200 ms delay | cubic-bezier(.16, 1, .3, 1) | CDP WebAnimation, both viewports |
| Page load | Hero content block | Fade in while rising a few pixels (sampled vertical offset about 7–9 px settling to 0) | 650 ms | Spring-like sampled curve | CDP WebAnimation, both viewports |
| Load / scroll pass | Angled decorative panel or wash | Long horizontal sweep of a rotated (about 20°) decorative shape, sampled opacity peaking near 0.21 and settling near transparent | 1200 ms | Spring-like sampled curve | CDP WebAnimation, both viewports, repeated during capture |
| Load / scroll pass | Small panel / control group | Spring settle with no sampled opacity or transform change; keep it visually settled | 300 ms | Spring-like sampled curve | CDP WebAnimation, both viewports |
| Hover | Emphasised nav / call-to-action link variant | Opacity shift within roughly 0.81–1.00 | 300 ms | ease-out | CDP WebAnimation, desktop |
| Hover | Text links | Colour fade | 600 ms | cubic-bezier(.16, 1, .3, 1) | CDP transition, both viewports |
| Hover / state change | Demo dashboard buttons and nav items | Background-colour, border-colour, and opacity fades | 150 ms | ease | CDP transition, desktop |
| Click (mobile) | Header menu panel | Panel settles in from a compressed, raised state (sampled vertical scale about 0.60 and raised offset settling to rest) | 300 ms | Spring-like sampled curve | CDP WebAnimation, mobile |
| Click (mobile) | Header menu icon bars | Two bars rotate into a close (×) shape | 400 ms | Spring-like sampled curve | CDP WebAnimation, mobile |
| Click | Audience tabs, FAQ items | Not recorded — instant state change only | not recorded | not recorded | No measured event |
| Loop | Marquee, spinner, ambient looping animation | Not recorded — none may be added | not recorded | not recorded | No measured event |

Two recorded items are deliberately not built: a 400 ms linear toast entrance inside the demo interaction (toasts are prohibited by the Rules above), and a 10,000 ms linear animation on the same page container whose sampled opacity and scale in fact settled with the 300 ms entrance above — do not implement a ten-second visible fade. Parallax, pinned sequences, and scroll reveals beyond the rows above were not recorded.

## §9 Closing index and footer

A closing band on the pale ground or deep petrol: headline "Protect your margins. Cut the chaos.", one supporting sentence, then a grid of capability labels — Overview, Digital Invoicing, Card Invoices, Multi-Currency, Seamless Search, Projects, Assisted Import, Send Offers, Pipeline Management, Contacts & Client Records, Contracts & E-Signatures, Invite Your Team, Smart Insights — with a second group carrying small "Soon" or "On Roadmap" tags (Expenses, Files, Smart Capture, Pitches, Reporting, Timesheets, Agents), and a final filled "Start free trial" pill. The footer carries four link columns (Platform: Product, Who is it for, Pricing; Support: Help, Updates, Guides, Notes, Changelog; Compare: five fictional comparison links of the form "Rivalname vs Harborledger" using invented rival names; Legal: Privacy, Terms), a social link, and a copyright line for a fictional Harborledger Studio LLC with the current year. No consent or cookie-settings control is built.

## Responsive

Measured breakpoints cluster at 1440 px, 1200–1439 px, 810–1199 px, and 809 px and below. At tablet widths the three-column feature and step rows compress and the dashboard panel scales down with its sidebar narrowing; at phone widths (around 390 px) everything stacks in one column, the header collapses to wordmark plus Get started (nav links move out of the row), hero type steps down from its desktop size, the dashboard mock becomes a simplified stacked summary rather than a full table, audience tabs wrap, FAQ pairs stack, the newsletter fields go full width, and the footer columns stack two-up then one-up. Honest limits: exact intermediate sizes and the precise phone dashboard composition were not fully verified, so keep the stacking order identical to the desktop reading order and invent no new components. The mobile menu-open motion itself is measured in §8A.

## What does not exist

No pricing table or plan cards on this page; no testimonials, star ratings, customer logos, or press mentions; no blog or article cards; no working login, signup form, checkout, or dashboard application; no search; no chat widget; no cookie or consent banner; no popup, toast, or newsletter modal; no video player with real media; no dark-mode toggle; no language switcher. If it is not specified above, it is not on the page.

## Build

Build one self-contained page with semantic landmarks (header, main, sections with labelled headings, footer), the sections in the exact order above, and all copy invented as specified. Use only the seven §1 hex values plus white surfaces; generic font stacks evoking a rounded geometric display sans and a neutral grotesque; pill buttons; 12–20 px card radii; hairline borders. Dashboard, chart, invoice, and account visuals are labelled placeholder compositions built from text and simple shapes — no external assets, no hotlinked media, no real logos. Every link is an in-page anchor or an .example address. Implement only the §8A measured motion (entrances, decorative sweep, panel and menu settles, and hover fades), honour reduced-motion by resting every element settled, keep focus states visible in the sky accent, and make tabs and FAQ items keyboard-operable with instant state changes.

## Verify

Check: the fictional brand and invented names appear everywhere and no real brand, person, company, or domain appears outside the source reference; only the seven palette hex values are used; the section order matches §2–§9; figures repeat consistently; all links are anchors or .example; no banner, popup, toast, or chat widget exists; motion is limited to the measured §8A rows with nothing else animated and no toast built; the page stacks cleanly at about 390 px wide with no horizontal scrolling; keyboard focus is visible and every control is reachable.
