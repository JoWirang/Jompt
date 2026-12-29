---
title: Meridian Money API Landing Page
sourceUrl: https://www.lightspark.com
siteType: SaaS
author: tole
tags: fintech, api, payments, dashboard, landing
---

# Meridian Money API Landing Page

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a modern money-infrastructure marketing homepage. Work from this specification alone. Every brand, company, person, product name, place, price, statistic, quote, and line of copy below is fictional placeholder content written for the recreation; use it as given and do not substitute real-world names. Media are labelled placeholder boxes, never external images.

## Goal

Build one long, calm, editorial SaaS homepage for "Meridian", a fictional company offering one API to send, receive, hold, spend, and convert money worldwide. The page should feel precise and quiet rather than flashy: near-black ink on warm off-white, very large tight-tracked headlines, small mono labels, hairline rules, numbered lists, and product panels that look like real working dashboards. A visitor should understand within one screen that this is infrastructure for platforms, apps, and software agents, then be walked through eight capabilities, four buildable products with dashboard mock-ups, customer proof, and a closing call to action.

## Rules

- One page only: header, hero, capability index, four product sections, proof section, closing section, footer. No extra routes, no pricing page, no blog.
- No cookie banner, consent bar, newsletter popup, chat widget, or modal of any kind.
- No external assets: no web fonts, no image URLs, no icon libraries, no CDN scripts. Draw simple icons as inline SVG or CSS shapes; render every photograph, logo, card, and dashboard screenshot as a labelled placeholder box.
- Use only the seven measured colours in §1. Do not introduce additional hex values anywhere, including shadows and placeholder fills; derive tints with opacity over those colours.
- Type is described by character only. Do not name or load any proprietary typeface.
- All links are inert placeholders pointing at fragment identifiers or at addresses ending in .example. Contact email, if shown, is hello@meridian.example.
- Motion must match §8A exactly where a duration is measured. Where §8A says "not recorded", either omit the animation or keep it static; never invent a millisecond value.
- Honour reduced-motion preferences: with reduced motion requested, every entrance, flip, and icon animation resolves instantly to its final state.
- Keep the layout usable with keyboard alone: visible focus rings, logical tab order, buttons that are real buttons, links that are real links.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Ink: #1a1a1a — primary text, headline colour, dark panels.
- True black: #000000 — deepest fills, footer ground, code panels.
- Paper white: #ffffff — card faces, dashboard panels, text on dark.
- Warm off-white: #f8f8f7 — page ground and alternating section ground.
- Mid grey: #7c7c7c — secondary text, captions, mono labels, hairline emphasis.
- Signal blue: #1827fa — sparing accent: active states, chart strokes, small highlights, focus rings.
- Sky accent: #15b9eb — secondary accent inside dashboard placeholders and data visualisations only.

Everything else is a tint: hairlines are ink at roughly 10–14 percent opacity, muted panel fills are ink at 4–6 percent, disabled text is mid grey, and dark-section secondary text is white at 60–70 percent. Never use gradients as decoration on the page ground; the only gradients allowed are inside labelled placeholder boxes suggesting a card face or chart area, built from the blue and sky accents at low opacity.

Type character: a neutral grotesque sans with tight tracking for display sizes, regular weight for headlines rather than bold, and a matching mono for labels, numbers, timestamps, and code. Headlines are sentence case, set large with line-height near 1.0–1.05 and letter-spacing slightly negative. Body copy is 16–18px equivalent, line-height about 1.5, mid-grey for supporting paragraphs and ink for lead paragraphs. Mono labels are small, uppercase or lowercase as specified per section, letter-spaced slightly, and usually mid grey. Numerals in dashboards are tabular. Buttons are pill-shaped with small, medium-weight labels. Corner radii are restrained: about 12px on cards and dashboard panels, fully rounded on pills and chips, small 4px radii on inputs and table cells.

Spacing rhythm: generous vertical padding between sections (roughly 96–144px on desktop), a content column capped near 1280px with side gutters, and hairline rules separating major blocks. Numbered items use two-digit mono numerals (01, 02, …) aligned to a fixed left column.

## Header and navigation

A slim top bar on the off-white ground, separated from the hero by a hairline. Left: a small geometric wordmark placeholder box labelled "MERIDIAN" beside a simple square logo mark drawn in SVG. Centre or right: four text links — "Our products", "What we do", "Who we serve", "About us" — in small ink text. Far right: a quiet text link "View docs", a text link "Log in", and a filled ink pill button "Contact" with white label. On narrow screens the links collapse behind a "Menu" button; opening it reveals a full-height panel whose rows rise in one after another (see §8A). The header is not sticky in any dramatic way; if it sticks, it does so plainly with the off-white ground and hairline intact, no shadow and no blur flourish.

## Hero

The hero opens with an oversized headline split across lines, each word its own span so words can rise in sequence: "The money API for platforms, apps, and agents." Under or beside it, two short mono annotation lines separated by slashes: "worldwide / local currency / digital dollars" and "accounts / cards / payments". These annotations read like a table of contents for the page and sit in mid grey.

Below the headline, two calls to action: a filled ink pill "Book a demo" and an outlined pill "Get API key". To the right of, or beneath, the headline block sits the hero's signature element: a cluster of small live-activity tiles. Each tile is a white rounded card with a hairline border containing a mono timestamp such as "12:43", a short action label — "Withdraw", "Send", "Issue a card", "Agent checkout" — a quiet link "View API calls", and a "Try playground →" link. Tiles cycle: an outgoing tile fades, blurs slightly, and lifts away while the next flips in from below with a soft blur clearing, staggered across the cluster so the cluster always feels gently alive (timings in §8A). Beside the tiles, a narrow code-feed panel on black shows fictional API call lines appearing one at a time, each line fading in with a slight blur and a 3px rise; lines are mono, white and grey, with the blue accent used for method names such as "POST" and "GET". All code content is invented, for example "POST /v1/payouts" and "GET /v1/accounts/{id}", with no real endpoints, keys, or identifiers.

The hero ground stays flat off-white. No photograph, no illustration, no gradient wash. The drama is typographic scale plus the small moving tiles.

## Capability index: "We built the hard parts of moving money."

A two-column opening: left, the section headline in large regular-weight type; right, a supporting paragraph in mid grey explaining, in fictional terms, local payment rails in more than eighty countries, licences in two regions, currency exchange across local money and digital dollars, and settlement in seconds at any hour, all reachable through one API under the customer's own brand.

Beneath, an eight-item numbered index in a grid (four columns on desktop, two on tablet, one on mobile), each cell separated by hairlines, containing a two-digit mono numeral, a short title, and two or three lines of supporting copy:

01 Coverage — local rails in many countries through one integration instead of a bank in every market.
02 Speed — money settles in seconds, any hour, any day, weekends and holidays included.
03 Exchange — competitive rates across currencies, priced and settled in one step.
04 Digital dollars — hold stable-value balances in accounts that behave like local currency accounts, without exposing end users to crypto complexity. Use that fictional phrasing; name no real token.
05 Compliance — licensed in the regions served, with identity checks for individuals and businesses built in, or bring your own.
06 Your brand — every account, card, and payment carries the customer's name; the provider stays invisible.
07 Cards — issue payment cards on user balances and keep the interchange revenue.
08 Support — hands-on onboarding, with engineers available from integration to launch.

Several cells carry a small animated line icon drawn in SVG — a gauge whose needle sweeps, a brush that paints, a card that slides from behind another card, a wrench that turns. These icons animate on scroll into view or on hover; the card-icon sequence measured 1200ms and line-draw icons 800ms in the CDP capture, so keep them subtle, looping at most once per trigger, and fully static under reduced motion (see §8A).

## Product section frame

The heading "What you can build" introduces four large product blocks, numbered 01 to 04. Each block follows the same frame: a hairline above; the numeral in mono; a large title with an arrow, for example "Global pay-ins / payouts →"; a one-line subheading; a supporting paragraph; a row of three quiet links — "Tech specs", "View docs", and a pill button ("Get API key" or "Try playground"); then a wide dashboard placeholder panel. Dashboard panels are white, rounded about 12px, hairline-bordered, with a left sidebar, a top bar, and content regions drawn as labelled placeholder boxes and simple CSS bar or line charts in ink, grey, and the blue accent. Sidebar items repeat across panels: a fictional workspace name such as "Fieldwork" or "Aurora", "Production", "Settings", "Logout", a "Search" field, then "Home", "Transactions", "Customers", "Cards", "Payouts", "Developers", "Configuration", "Docs". Numbers inside dashboards are fictional and tabular, with digit-roll styling suggested by stacked numeral columns where a total changes.

### 01 Global pay-ins / payouts

Subheading: "Collect and pay out in 80+ countries". Copy explains getting paid and paying out on the rails people already use locally, money landing in seconds at a strong exchange rate. The dashboard panel shows a "Payouts" overview: state summaries for platform payouts and customer payouts (Completed, Processing, Pending, Rejected, Failed with invented counts), three stat blocks — "Payouts Sent", "Total Volume", "Completion Rate" — each with a date-range caption such as "Aug 10, 12:01 am – Aug 17, 11:59 pm", and a recipient picker listing fictional recipients with masked account endings, for example "Ember & Oak — Bank account ••••4821 — USD", "Alex Pereira — Local rail ••••3920 — BRL", "Vertex Solutions — Bank account ••••3782 — USD". All names and endings are invented.

### 02 Global accounts

Subheading: "Build money into your product". Copy explains giving every user a multi-currency account in their own name, with local details to get paid in many countries, balances and revenue staying on the customer's platform. The dashboard panel shows a customer detail view: a fictional customer name such as "Mara Lindqvist", status "Active", region, customer-since date, "Internal accounts" with masked identifiers, "Cards" with masked card endings, "External accounts" with fictional bank names and masked endings, and an "Information" block with an invented phone number in +55 format and a fictional street address. A small code block beside the panel shows a fictional "GET /customers/{customerId}" response with invented fields only.

### 03 Cards

Subheading: "Issue cards on any balance". Copy explains putting a payment card on every user's balance, ready for phone wallets, each swipe earning interchange and keeping spending inside the product. The panel shows a card programme view: "Card program", "Design your cards", and a row of card-face placeholder boxes in ink, white, blue, and sky tints, each labelled "Card artwork placeholder". Supporting copy invites the visitor to put their own brand on the cards — their art, colours, and name — and to try the cards playground. No real card network name or logo appears anywhere; refer only to "payment cards".

### 04 Agent accounts

Subheading: "Balances and cards for agents". Copy explains giving each software agent on a platform its own balance and card, with limits and approvals the platform sets, so agents that can pay finish the job and money moves through the platform. Instead of a dense dashboard, this block shows a conversation-style panel: alternating message bubbles with fictional exchanges such as "Ordered — 24 credits is under your 200 limit", "Book the 9am flight to Lisbon", "Approve 420? It is over your 200 limit", "All three are paid, from your balance", plus notification rows such as "A customer's agent just paid invoice 214" and "Heads up: a consumer's agent booked a room". Amounts are plain invented numbers with no real currency branding beyond generic units.

## Proof section: "Trusted by"

A quiet section on the off-white ground. A row or slow grid of customer logo placeholder boxes, each a hairline-bordered rectangle labelled with a fictional company name in plain type, for example "Northbank", "Coinyard", "Revolia", "Whopple", "Bitano", "Tethra", "Polymarketplace", "Lootlane", "Deblocke". Use invented names only. Beneath, a testimonial carousel or stacked list of three or four quotes with numbered indicators 01–04. Each quote is fictional, two to four sentences, attributed to an invented person and role, for example "— Dana Whitfield, Chief Business Officer, Northbank" and "— Emil Hartman, General Manager, Revolia". Quotes praise instant low-cost international transfers, partnership quality, and simpler global transactions in generic terms. Switching quotes cross-fades: the outgoing quote fades out and the incoming fades in (timings in §8A). Controls, if present, are simple numbered buttons or arrows; no autoplay that cannot be paused, and no motion under reduced-motion settings.

## Closing section: "Get started"

A final block, optionally on the ink or black ground with white type for contrast, headed "Get started" with the line "The easiest money infrastructure to build on." Supporting copy invites the visitor to see it live with the team or go straight to the sandbox with documentation, playgrounds, and flow builders. Four small numbered steps or feature rows (01–04) summarise the path, including "Test full flows, then go live". Two calls to action repeat the hero pattern: "Book a demo" and "Get API key", inverted if the ground is dark. A compact repeat of the four product names — payouts, accounts, cards, agent accounts — may sit above the footer as a final index.

## Footer

A plain footer on black or off-white with hairline separation: wordmark placeholder, columns of inert links grouped under the four product names and company headings, and a legal line in small grey text stating, in fictional terms, that Meridian is a financial technology company, not a bank, and that payment products are provided with licensed partners. Copyright line uses an invented range such as "© 2022–2026 Meridian Group, Inc." No real regulator names, licence numbers, addresses, or social handles. Any email shown ends in .example.

## §8A Motion Table

Measured by rendered CDP capture at 1440×900 and 390×844 (genuine started events only; loader/spinner and consent/popup artifacts excluded). Every duration below is a measured CDP value; anything not observed in the capture is marked "not recorded" and must not be given an invented value.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Page load | Hero headline words, each word a span | Fade in while rising, staggered per word | 900ms, delay 200ms + 40ms per word index (to 880ms), easing cubic-bezier(0.22, 1, 0.36, 1), backwards fill |
| Page load | Hero supporting block | Fade/rise entrance | 900ms, delay 850ms, easing cubic-bezier(0.22, 1, 0.36, 1), backwards fill |
| Page load | Hero logo row items | Fade/rise entrance, staggered | 900ms, delays 1300–1525ms in 25ms steps, easing cubic-bezier(0.22, 1, 0.36, 1), backwards fill |
| Page load | Live-activity tiles entering | Rise while fading in, staggered | 900ms ease, delays 1400–2000ms in 100ms steps, backwards fill |
| Tile cycle | Tile content flipping in | Fade in, blur clearing, rise | 550ms, delays 110–770ms in 110ms steps, easing cubic-bezier(0.19, 1, 0.22, 1), backwards fill |
| Tile cycle | Tile content flipping out | Fade out, blur, drift upward | 550ms, easing cubic-bezier(0.19, 1, 0.22, 1), backwards fill |
| Tile cycle | Code lines in hero feed | Fade/blur/rise entrance | 350ms, easing cubic-bezier(0.19, 1, 0.22, 1); a code-up variant measured 300ms ease |
| Scroll into view | Line-draw icons | Stroke draw-in | 800ms, easing cubic-bezier(0.65, 0, 0.35, 1), forwards fill |
| Scroll into view | Animated card icons (drawn, side, scale, sweep, stay, behind) | Card slide/scale/sweep sequence | 1200ms, easing cubic-bezier(0.645, 0.045, 0.355, 1) (side variant cubic-bezier(0.445, 0.05, 0.55, 0.95)) |
| Scroll / panel mount | Dashboard panel content | Page-rise entrance, staggered | 250ms ease, delays 0ms and 80–330ms in 50ms steps, backwards fill |
| Panel mount | Drawer/panel rows | Stagger-up entrance | 250ms ease, delays 0–300ms in 50ms steps, backwards fill; title 240ms cubic-bezier(0.22, 1, 0.36, 1); footer 200ms ease at 120ms delay |
| Panel mount | Drawer fade-slide / trim details | Fade-slide in; trim reveal | Fade-slide 350ms at 1200ms and 1300ms delays, cubic-bezier(0.22, 1, 0.36, 1), forwards; trim 600ms at 900ms delay and 1200ms at 150ms delay, cubic-bezier(0.4, 0, 0.2, 1), forwards |
| Scroll into view | Agent conversation parts | Part entrance, staggered | 450ms, delays 190–400ms in 70ms steps, easing cubic-bezier(0.2, 0, 0, 1), both fill |
| Scroll into view | Agent status rows | Status entrance | 300ms with no delay and 350ms at 700ms delay, easing cubic-bezier(0.2, 0, 0, 1), both fill |
| Ambient | Agent "doing" indicator | Looping activity motion | 1600ms linear, repeating |
| Ambient | Agent scene card / message bubbles | Card move; bubble entrance | Card 500ms cubic-bezier(0.2, 0, 0, 1); bubbles 300ms with a sampled spring-like easing |
| Menu open (mobile) | Navigation rows | Fade in, rise, blur clearing, staggered | 500ms, delays 30–205ms in 35ms steps, easing cubic-bezier(0.22, 1, 0.36, 1), both fill |
| Scroll into view (mobile) | Cards arriving | Card arrival sequence | 1800ms, easing cubic-bezier(0.2, 0, 0, 1) |
| Scroll into view | Wallet/insight card layer | Layer warm-up shift | 250ms linear |
| Ambient (mobile) | Logo marquee track | Continuous horizontal track | 21399.9ms linear per cycle as measured |
| Hover / focus / state | Links, buttons, cards | Colour, background-colour, border-colour, fill, box-shadow transitions | 120–300ms ease (colour/background/border most often 150ms, 200ms, 250ms, or 300ms) |
| Hover / state | Opacity changes | Fade | 140ms ease-in, and 200ms / 250ms / 350ms ease variants |
| Hover / state | Padded/expanding controls | Padding, margin, colour, background shift | 280ms, easing cubic-bezier(0.19, 1, 0.22, 1) |
| Hover / press | Larger interactive elements | Transform, opacity, filter | 300–450ms, easing cubic-bezier(0.175, 0.885, 0.32, 1.1) (transform/opacity also 400ms cubic-bezier(0.175, 0.885, 0.32, 1)) |
| Hover (mobile capture) | Variable-weight text accents | Font-variation-settings shift | 300ms, easing cubic-bezier(0.175, 0.885, 0.32, 1.1) |
| Scroll / reveal | Transform reveals | Translate/settle | 900ms, delays 0–90ms, easing cubic-bezier(0.16, 1, 0.3, 1) |
| Quote change | Testimonial quotes | Cross-fade | not recorded — no quote-change animation was observed in the CDP capture |
| Ambient | Tile cycling interval, code-feed cadence, quote auto-advance | Periodic content rotation | not recorded |

General motion character: soft, blurred, upward-settling entrances; nothing bounces hard, nothing spins as decoration, nothing parallaxes aggressively. Blur is a recurring ingredient — entrances start slightly blurred and sharpen. Reduced-motion requests disable all of it.

## Responsive

Rendered CDP capture was taken at 1440×900 and 390×844; the breakpoints below come from measured stylesheet media queries. Treat exact stacking order at intermediate widths as inferred from those queries and from the content structure.

Measured breakpoints: a primary mobile breakpoint at max-width 44.9375em (about 719px), with min-width 45em (about 720px) for larger layouts; a secondary pair around 900px and 960px, including a combined query pairing min-width 900px with min-height 480px; a small-screen query near 520px; hover-capability queries distinguishing hover-capable fine pointers from coarse touch pointers; and reduced-motion queries throughout.

Behaviour to implement: below about 720px, the header collapses to wordmark plus "Menu" button with the staggered full-height panel; the hero headline scales down but stays multi-line and oversized; annotation lines wrap; calls to action stack or sit side by side if they fit; live tiles become a single column or a horizontally calm stack with the same flip cycle; the capability grid becomes one column with numerals still in their left column; product blocks stack title, copy, links, then dashboard panel, with dashboard sidebars collapsing to a top strip or hiding behind a simple label row; testimonial quotes stack with numbered controls beneath; footer columns wrap to two, then one. Between about 720px and 960px, capability cells sit two per row and dashboard panels keep a narrow sidebar. Above 960px, the full multi-column layout described in the sections applies. Touch devices get no hover-only affordances: anything revealed on hover must also be reachable by tap or always visible.

## What does not exist

- No cookie or consent banner, and no preferences dialog.
- No pricing table, plan comparison, or checkout.
- No real customer logos, photographs, portraits, or product screenshots — labelled placeholders only.
- No real card network marks, token names, payment-rail brand names, regulator names, or licence numbers.
- No map, no office photography, no team grid, no careers section, no blog or news list on this page.
- No chat bubble, support widget, newsletter form, or exit-intent popup.
- No video, no canvas scene, no three-dimensional element, no cursor follower. (A mobile logo marquee track was measured in capture; see §8A.)
- No dark-mode toggle; the page is off-white with dark panels only where specified.
- No search overlay on the marketing page itself; the only search field is inside dashboard placeholders.

## Build

Build a single static page with semantic landmarks: header, main, section elements with labelled headings, footer. Use one stylesheet and a small script for the tile cycle, code feed, quote switching, and mobile menu. Represent each dashboard as structured markup (sidebar list, stat blocks, table-like rows) rather than a single image, so text remains selectable and layout can reflow. Placeholder boxes carry a visible label describing what they stand for, such as "Logo placeholder — Northbank" or "Card artwork placeholder". Keep the seven-colour palette in custom properties and reference them everywhere; no other hex values in the code. Implement the §8A timings as named constants so they can be audited against the table. Ensure the tile cycle and code feed pause when the tab is hidden and when reduced motion is requested, and that quote switching is fully manual under reduced motion. All interactive elements are reachable and operable by keyboard, with focus rings in the signal blue.

## Verify

Check the finished page against this list: headline words rise in sequence on load with the measured timing; tiles flip with blur and stagger and never overlap unreadably; code lines appear one at a time; capability grid shows eight numbered cells with hairlines; four product blocks each contain numeral, arrow title, subheading, copy, three links, and a dashboard panel; proof section shows only fictional logo placeholders and fictional quotes; closing section and footer contain no real names, marks, or addresses; only the seven specified hex values appear anywhere in the code; no external requests are made; no banner or popup appears; at about 390px wide nothing scrolls horizontally and the menu opens with staggered rows; at about 1440px wide the content column, gutters, and grids match the description; with reduced motion enabled, all content is present immediately in its final state; keyboard tab order is logical with visible focus throughout.
