---
title: Layerline — On-Chain Credit Layers for Real-World Lending
sourceUrl: https://tranched.fi/
siteType: Tech & SaaS
author: tole
tags: fintech, on-chain credit, securitisation, dashboard UI, landing page
---

# Layerline — On-Chain Credit Layers for Real-World Lending

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for a fictional institutional fintech platform. You work from this specification alone: every colour, size, and timing below is either measured from the reference homepage or explicitly marked as not recorded. Where the specification says "not recorded", choose a tasteful default and do not present it as measured fact. All brand names, people, figures, and copy in this document are fictional and must be used as written; do not substitute real company names, real partner logos, or real financial data.

## Goal

Build one long, dark-to-light scrolling homepage that sells a simple idea to two audiences at once: fintech lenders who want cheaper funding, and professional investors who want readable, real-economy yield. The page must feel institutional and calm rather than speculative: deep green-black surfaces, pale blue-white panels, one bright blue accent, dense but legible product-interface mock-ups embedded inside marketing sections, and large quiet headlines. A visitor should understand the three-part product (loan tokenising, a securitisation protocol, and yield vaults) from the section headlines alone, see proof numbers in the hero, inspect three detailed interface vignettes, and reach a contact call to action without ever hitting a dead end.

## Rules

- Single homepage only. Navigation items are visual anchors or placeholder links; do not build sub-pages, a working app, authentication, or a real dashboard.
- Every media item is a labelled placeholder box (for example `[Hero video placeholder: slow metallic emblem over dark green-black]`) with the correct aspect ratio and a muted fill. Never hotlink stock imagery and never invent a logo image; partner marks are neutral wordmark placeholders in a single grey.
- No cookie banner, consent wall, newsletter pop-up, chat widget, or exit-intent overlay of any kind.
- All email addresses and links use the `.example` suffix (for example `hello@layerline.example`, `https://layerline.example/contact`). Never use a real domain.
- Figures, yields, and facility numbers are fictional illustration only; keep the small "indicative" and "illustrative" qualifiers next to them exactly as specified.
- Motion must respect `prefers-reduced-motion`: counters land on their final values, reveals become instant, and the hero video placeholder stays static.
- Text contrast: body copy on dark surfaces is white or pale grey; body copy on pale surfaces is the dark green-black or mid grey. The bright blue is for labels, links, and data highlights, never for long paragraphs.
- Do not add sections that are not listed here (no pricing table, no testimonial carousel, no FAQ, no team grid, no blog cards).

# Replica Specification

## §1 Palette and type

Measured palette (homepage styles only; seven values maximum, used consistently):

- Deep green-black `#1A211E` — primary dark surface: hero, closing band, footer, and primary text on light panels.
- Pale blue-white `#F7F9FF` — light section background and card fill on dark.
- White `#FFFFFF` — interface-card surfaces and text on dark.
- Signal blue `#0090FF` — links, small labels, chart funding series, active states. A slightly brighter sibling blue appears in data highlights; treat it as the same accent family rather than a second brand colour.
- Slate grey `#5F6563` — secondary text on light surfaces.
- Mist grey `#B8BCBA` — hairlines, disabled states, partner wordmarks, and secondary text on dark.
- Amber `#FFC53D` — sparing warning/attention chips inside interface mock-ups only.

Supporting colours described in words only: a warm orange used for one junior-layer highlight, a clear green used for "tests pass" status, and soft blue-grey chart gridlines. Do not introduce purple gradients, neon glows, or a second saturated brand hue.

Type character (no proprietary names): headlines use a friendly geometric-humanist sans at medium weight with tight letter-spacing and short line length; interface text uses a neutral grotesque sans at regular/medium weight; figures, facility IDs, and axis labels use a mono or tabular style so columns of numbers align. Measured scale anchors: hero headline around 48–50px on desktop, section headlines around 40px, card titles 20–24px, body 14–16px, and dense interface micro-labels at 9.5–12px. Eyebrow labels are 11–12px, medium weight, often in signal blue or mist grey. Corner radii measured on the homepage: 16px for cards, 40px (full pill) for buttons and chips, 8px for small controls. Content column maximum width is 1200px with generous side padding; breakpoints sit near 810px and 1200px.

## §2 Header and navigation

A slim top bar sits over the dark hero. Left: the fictional wordmark "Layerline" in white, medium weight, with a small layered-lines emblem placeholder. Centre/right on desktop: four text links — "Loan tokeniser", "Protocol", "Vaults", "News" — in white at 14px, then a quiet text link "Launch the app" and a pill button "Contact us" (white fill, dark text, 40px radius). Links shift colour on hover using the measured colour transition in §8A. On narrow screens the centre links collapse behind a simple menu button; the wordmark and "Contact us" pill remain visible. The header is not sticky in any way that covers section headlines; if you make it sticky, give it the deep green-black background at full opacity once the hero is scrolled past. No search field, no language switcher, no announcement bar.

## §3 Hero — real-economy credit, on-chain

Full-viewport dark section on the deep green-black. Behind the copy, a full-bleed muted looping video placeholder: `[Hero video placeholder: slow-moving layered metallic emblem, dark green-black, no text]`, dimmed so white type stays legible, with a subtle fluted-glass / brushed-metal sheen suggested by the placeholder label rather than by decoration. Headline, two lines, left-aligned within the 1200px column: "Real-world credit," / "settled on-chain." Under it, one supporting sentence: "Layerline lets lenders and professional investors launch an institutional-grade funding structure in days, with every loan, layer, and payment readable in real time." A single pill call to action "Contact us" sits below, followed by a proof row of two large statistics with small captions: "$380M — Credit deployed to borrowers" and "94k — Loans made". The statistics count up from zero when the hero first appears (see §8A for what is and is not measured about that count). At the hero's foot, a "Trusted by" label in mist grey precedes a single row of six neutral partner wordmark placeholders, all in mist grey at equal visual weight, no colour logos. Nothing else competes in the hero: no form, no secondary button, no scroll-jacking.

## §4 Statement — one protocol, two directions

Light section on the pale blue-white. A large statement headline across two lines: "One protocol, connecting yield to liquidity — and back again." Below, a short paragraph in slate grey: "Our on-chain credit primitives fund any loan or payment autonomously and atomically, so capital arrives when the loan does, not weeks later." A small eyebrow above the headline reads "Credit, re-imagined on open primitives". Keep this section mostly empty space: headline, paragraph, and one thin mist-grey hairline. It is a breathing pause between the hero proof row and the first product vignette, not a feature grid.

## §5 Pillar one — composable funding, one API call

Two-column section: copy left, interface vignette right (stacked on mobile, copy first). Eyebrow: "01 — Loan tokeniser". Headline: "Unlock composable funding in one simple API call". Body: "One standard for any loan or payment receivable — term loans, invoice factoring, buy-now-pay-later, cards, mortgages, home-equity lines, and more." Text link with arrow: "Discover the tokeniser". The vignette is a white 16px-radius card mocking a borrower repayment view: header row "Outstanding principal" with a mono sub-label "loan no. 0042 · disbursed 12 Sep"; a blue text button "Make a repayment"; a large figure "$1,860" with caption "of $2,200 disbursed · 6 monthly instalments"; a segmented progress track showing "1 of 6 paid" and "Next 12 Nov · $390"; and a two-part bar split into "Principal" and "Interest" with a small legend. Back/next arrow buttons (40px circles) flank the card, suggesting a small carousel of vignettes; they are decorative controls with accessible labels, and cycling them may swap the caption text but must not navigate away. All numbers are fictional and labelled illustrative in a footnote under the card.

## §6 Pillar two — protocol as enforced code

Mirror layout: interface vignette left, copy right. Eyebrow: "02 — Securitisation protocol". Headline: "A securitisation protocol as enforced code, not paperwork". Body: "Borrowing base, layers, waterfalls, and covenants are built on shared primitives, so every party sees the same numbers at the same time." Text link: "Learn more about the protocol". The vignette is a borrowing-base dashboard card: header "Borrowing base" with mono sub-label "facility no. 07 · $25.3m · live" and a green status chip "All tests pass". A five-cell metric grid follows: "Loans 1,842", "WA tenor 4.1 mo", "Arrears 30+ 2.1%", "Top 3 borrowers 6.8%", "Eligible 97.2%". Beneath, a stacked layer bar totalling "$25.3m" split into "Senior $19.0m · advance rate 75%", "Mezzanine 90% · $3.8m", and "Junior $2.5m", then a small area chart with the caption "Loans $21.4m · Funding available $3.9m" and legend "Grey: collections · Blue: funding". Keep the card dense and tabular; it should read as a real operations screen shrunk into a marketing page, not as an illustration.

## §7 Pillar three — choose your layer

Copy left, vignette right again, restoring the rhythm. Eyebrow: "03 — Vaults". Headline: "The right layer for your objectives". Body: "Set your collateral and duration requirements and the vaults route you to the highest suitable yield, straight from the real economy." Text link: "Discover the vaults". The vignette is a "Vault stack" card, mono sub-label "facility no. 07 · $25.3m · indicative yields", with a "Choose your layer" control and a vertical stack of four selectable rows against a subordination scale marked 100% / 25% / 10% / 0% with a "pari passu" note: "Senior Term — 10% · 2-year lock · $9.5m · 25% subordination"; "Senior Turbo — 8% · 7-day exit · $9.5m · 25% subordination"; "Mezzanine — 16% · 2 years · 10% subordination"; "Junior — excess spread · first loss". Two annotations flank the stack: "Payments, top down" and "Losses, bottom up", with the axis caption "Scale: subordination". Selecting a row highlights it in signal blue tint; exactly one row is selected at a time and the first row starts selected.

## §8 Lender and stablecoin panels

A pair of contrasting panels for the two audiences. Panel A (dark): eyebrow "For lenders", headline "Unlock real-time, non-dilutive capital today — and stay future-proof", body noting that stablecoin liquidity can be drawn against a live loan book, and a pill button "Request dashboard access". Panel B (pale): eyebrow "For product teams", headline "Wrap real-economy yield into your product, not another emission token", body explaining that end users earn from loan repayments rather than token incentives, and a text link "Contact us". A supporting line under the pair reads: "Two weeks, not nine months — off-balance-sheet, non-dilutive, free to set up." Headlines here may use slightly letterspaced, smaller display type than the pillar headlines, keeping the tone editorial. No logos, no chain badges, no token price anywhere in this section.

## §9 Closing band

Dark band on the deep green-black, centred or left-aligned within the column. Headline: "Trust isn't claimed. It's readable on-chain." Supporting line: "Institutional-grade securitisation, enforced on-chain, built for the real world." One white pill button "Contact us" linking to `https://layerline.example/contact`, and a quiet secondary text link "Request dashboard access". A wide, low-contrast layered-emblem placeholder may sit behind or beneath the copy: `[Emblem placeholder: layered metallic mark, wide crop]`. Keep the band short; it is a sign-off, not another feature section.

## §10 Footer

Footer on the dark surface, continuing from the closing band with a hairline separation. Top area: left column with the wordmark and a newsletter block — label "Subscribe to our newsletter", an email input with placeholder "Your email", a pill "Subscribe" button, and the privacy note "Your information is never disclosed to third parties." The form is visual only; submitting shows an inline thank-you message and sends nothing. Right area: three link columns — "Sitemap" (Home, Loan tokeniser, Protocol, Vaults, News), "Company" (Careers, Contacts), "Resources" (Privacy policy, Security) — all placeholder `.example` links. Two round social buttons (X and LinkedIn glyphs as text/SVG placeholders) sit near the wordmark. Bottom row: "© Layerline 2026. All rights reserved." Above the bottom row, an oversized wordmark placeholder spans the full column width at low contrast: `[Giant wordmark placeholder: LAYERLINE, full width]`. No address block, no phone number, no regulatory fine print beyond the privacy note.

## §8A Motion Table

Evidence order used here: rendered animation events observed on the live homepage first, then measured homepage CSS, then script literals, then impression. Anything not observed is written as "not recorded" — do not invent a duration for it. The dominant pattern is a short spring-settled reveal applied at very fine grain: individual words and characters are separate animated spans, so a single headline produces dozens of small events rather than one block fade. Delays do the choreography; durations stay short and uniform. All observed reveals run once and hold their final state (fill both); nothing observed loops except the muted hero media itself.

| Element / trigger | Effect | Duration | Easing | Delay / stagger | Evidence |
|---|---|---|---|---|---|
| Body and card text spans, on load and on scroll into view | Fade/rise reveal, final state held | 400ms | Spring ease-out (fast start, long gentle settle; sampled curve, approximate with a strong ease-out) | Staggered in 50ms steps, commonly 0–200ms within a block; long hero sequences extend in 50ms steps well past 900ms | Rendered events (the overwhelming majority of observed animations) |
| Hero headline words, on load | Fade/rise reveal | 800ms | cubic-bezier(0.12, 0.23, 0.5, 1) | 100ms, 140ms, 180ms, 220ms across successive words (40ms stagger) | Rendered events |
| Secondary statement spans, on scroll into view | Fade/rise reveal | 600ms | Spring ease-out, as above | 0ms, 75ms, 150ms, 225ms, 300ms, 375ms (75ms stagger) | Rendered events |
| Section blocks / cards, on scroll into view | Fade reveal from near-zero opacity; at least one block also starts 24px below its final position | 400ms, with one slower block at 1050ms | cubic-bezier(0.44, 0, 0.56, 1) for the 400ms blocks; spring ease-out for the 1050ms block | Not recorded per block | Rendered events + measured initial styles |
| Hero ambient layer, on load | Slow linear progression behind the hero copy (exact visual purpose not recorded) | 10000ms, once | linear | 0ms | Rendered event (single instance) |
| Nav and text links, hover | Colour shift | 400ms | cubic-bezier(0.44, 0, 0.56, 1) | 0ms | Measured homepage CSS |
| Buttons and small controls, hover/state change | All-property transition | 300ms | cubic-bezier(0.44, 0, 0.56, 1) | 0ms | Measured homepage CSS |
| Minor inline links, hover | Colour shift | 150ms | Not recorded | 0ms | Measured homepage CSS |
| Hero statistics count-up, on load | Numbers count from zero to final values | Not recorded | Not recorded | Not recorded | Zero-state values present in markup; timing not isolated |
| Vignette back/next arrows, click | Caption/vignette swap | Not recorded | Not recorded | Not recorded | Not observed; use the 300ms control transition above as a chosen default, not as a measured fact |
| Vault layer row selection, click | Highlight moves to selected row | Not recorded | Not recorded | Not recorded | Not observed; same chosen-default note as above |
| Newsletter submit | Inline thank-you message | Not recorded | Not recorded | Not recorded | Not observed |
| Page scroll | Native scrolling; reveals trigger as sections enter | Not applicable | Not applicable | Not applicable | No scroll-jacking or pinned sequence observed |

Implementation notes: split headlines into word spans (and body copy into word or line spans where practical) so the stagger reads as a wave rather than a block fade; keep the 50ms step for dense text and reserve the 800ms/40ms treatment for the hero headline only. Elements must start from near-zero opacity only when scripting is available, so no-JS and reduced-motion visitors see final content immediately. Do not add parallax, marquees, magnetic buttons, or cursor effects — none were observed.


## Responsive

Breakpoints near 1200px and 810px govern the layout: above 1200px the 1200px column is centred with wide margins; between 810px and 1200px side padding tightens and the two-column pillar sections keep their split with narrower vignettes; below 810px everything stacks in reading order (eyebrow, headline, body, link, vignette), the header centre links collapse to a menu button, the hero statistics sit side by side in two columns, the metric grid in §6 becomes two columns with the fifth cell spanning, and the footer columns stack with the newsletter first. Interface micro-labels never drop below 9.5px; if a vignette cannot fit, let its inner rows wrap rather than shrinking type further. Verification limit, stated honestly: the layout and motion above were verified at desktop width (1440×900) only; the small-screen capture timed out before completing, so the below-810px arrangement is inferred from the homepage's own breakpoint rules and duplicate mobile markup rather than directly observed. Treat exact mobile spacing, stacking order of vignette internals, and mobile motion timing as not recorded, and keep the stacked order given here as the safe default.

## What does not exist

No pricing or fee table; no customer testimonials, quotes, or headshots; no team or leadership section; no FAQ accordion; no blog/news cards on the homepage (News is a nav label only); no live token price, APY ticker, or wallet-connect button; no cookie/consent banner; no chat widget; no app-store badges; no search; no language or currency switcher; no map or office address. If a component is not described above, it does not belong on the page.

## Build

Build as a single static page (semantic HTML with one stylesheet and a small script, or a single component file in your framework of choice). Use CSS custom properties for the seven palette values and reuse them everywhere; do not scatter one-off colours. Interface vignettes are hand-built with divs, tables, and inline SVG for bars/charts — no chart library, no canvas mock-ups, and no screenshots. Placeholder boxes carry visible labels and fixed aspect ratios so layout never shifts when real media would load. The count-up statistics, reveal-on-scroll, layer-row selection, and newsletter thank-you are the only scripted behaviours; everything else is CSS. Keep total script small enough to inline. All links point to `.example` destinations or in-page anchors.

## Verify

Check, in order: (1) only the seven palette values plus the three word-described supporting colours appear; (2) hero headline, two statistics, and Trusted-by row are visible without scrolling on a 1440×900 viewport; (3) each pillar section pairs its headline with the correct vignette and the vignettes' figures match this specification; (4) exactly one vault layer row is selected at all times; (5) no cookie banner, pop-up, or chat widget exists in the DOM; (6) every link and email uses `.example`; (7) at 390×844 nothing overflows horizontally and micro-labels stay at or above 9.5px; (8) with reduced motion enabled, counters show final values immediately and no element is left invisible; (9) keyboard focus is visible on every link, button, layer row, and the email input.
