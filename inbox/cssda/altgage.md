---
title: Fernway Home Loans
sourceUrl: https://www.altgage.com/
siteType: Finance
author: tole
tags: mortgage-fintech, mint-and-plum, playful-illustration, stacked-cards, marquee
---

# Fernway Home Loans

## Role

You are a front-end developer building a one-page marketing homepage for Fernway Home Loans, a fictional digital mortgage lender. The page is cheerful, rounded, and illustration-led rather than corporate: a pale mint ground, deep plum ink, spring-green calls to action, oversized soft-serif headlines, pill buttons, huge corner radii on every card, hand-drawn-feeling house, cloud, coin, and credit-card illustrations, and constant gentle motion — bobbing clouds, a slowly rotating circular badge, looping elastic card illustrations, falling coins, and scrolling marquees. It should feel like a friendly consumer app that happens to sell home loans, not like a bank brochure.

In live order the page contains: a slim fixed navigation bar with a wordmark, five mega-dropdown groups (Buy, Refinance, Home Equity, Resources, Calculators), and two pill actions (Apply, Today's Rates); a hero with one giant headline, one supporting line, one rates button, and a playful illustrated scene of a house, clouds, coins, and a rotating badge; a stacked-card product explorer with four large overlapping cards (equity line, refinance timing, smart prepayments, retirement equity) switched by a hand-drawn ellipse selector rail; a coin marquee band and a giant text marquee repeating a save-money slogan, followed by a thin ticker line of three promises; a scroll-driven sequence of five benefit panels whose shared background colour cross-fades as each panel becomes active; a customer-story cycler with four illustrated stories switched by the same ellipse selector; a mega-title call to action with one enormous pill button; a two-column comparison table of a same-day preapproval versus a fully underwritten approval; a fifteen-day closing calendar with ten numbered steps cycled beside a day grid; four footer action cards; and a deep plum footer with grouped link columns, a lending-regions list, licensing fine print, and a giant logo mark whose circles scale in on scroll. That is the whole page.

Everything is fictional: the lender, every borrower, town, rate, fee, grant, licence number, address, and statistic below is invented for this build. All photography and illustration is represented by labelled placeholder panels and simple inline vector shapes in the palette colours — never embedded images, video files, or external assets. There are no working calculators, no application form, and no rate engine; every button and link is presentational and points to a .example address or an in-page anchor. Fine print is illustrative copy, not legal advice, and must read as placeholder lending disclosure.

Add nothing beyond this specification: no blog index, no pricing table, no team grid, no careers list, no newsletter field, no search, no login, no chat widget, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

A visitor should understand within one screen that this lender promises low rates, no junk fees, and a fast close, and should be able to explore four money-saving products, five benefits, four customer stories, and a fifteen-day closing plan without leaving the page. Success means: the hero reads instantly; the four product cards, four stories, and ten closing steps all switch cleanly from their selector rails; the benefit sequence changes background colour as it scrolls; the marquees loop seamlessly and reverse with scroll direction; and every interactive element still works with a keyboard, with touch, and with reduced motion requested.

## Rules

- One page only. In-page anchors and .example links only; nothing submits, sends, calculates a real quote, or stores data.
- All names, people, places, numbers, and disclosures are the fictional ones given here. Do not substitute real lenders, real borrowers, real towns, or real licence identifiers.
- Placeholder media only: labelled panels and inline vector shapes (house, roof, cloud, coin, card, chart bars) drawn in palette colours. No external images, fonts, icons, or scripts.
- No proprietary typefaces: use a generic soft-serif display stack for headlines and a generic humanist sans stack for body and controls, both from system fonts.
- Motion must honour prefers-reduced-motion: marquees, bobbing, rotation, elastic loops, and smooth scrolling all stop or become instant, and content remains fully readable.
- Selector rails, dropdowns, and the mobile menu must be operable by keyboard with visible focus, correct expanded/selected state, and Escape to close.
- Never hide essential copy behind hover. Dropdown content must also be reachable by focus and by tap.
- Keep the playful tone in copy and shape, but keep fine print legible: small text stays at a readable size and contrast on every coloured ground.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Mint wash `#d3ffe5` — the dominant page and card ground; hero, product stack surround, and several benefit panels sit on it.
- Spring green `#37ce8e` — primary action colour, active selector fill, coin and leaf accents.
- Bright green `#4de8a6` — secondary fills, hover states, chart bars, badge segments.
- Deep green `#118d70` — text-safe green for small labels and links on mint or white.
- Plum ink `#4d1d6a` — headline and body ink, footer ground, dark cards; never pure black for text.
- Melon `#f8964f` — warm accent for one product card, one selector state, coins, and small highlights.
- Sky `#3d9fbe` — cool accent for one product card, the story selector rail, and chart details.

White is used in words only, for card faces and button text on plum; pale tints of the seven values above may be mixed toward white for panel variation (pale yellow, pale pink, pale blue, pale lavender grounds appear across the benefit sequence), but no new saturated hue may be introduced. Text on mint, white, and pale panels is plum ink; text on plum is white or mint; text on spring green is plum ink, never white, for contrast.

Type: headlines use a soft, slightly rounded serif with tight leading and modest letter-spacing, sized fluidly from a single title scale — the hero headline is roughly one title unit, section headlines about three-quarters, card headlines about half, and small headings about a quarter to a third. Body copy is a humanist sans at a comfortable reading size with generous line-height; button labels are bold sans, sentence case, never tracked-out uppercase except for tiny eyebrow labels. Numbers in the calendar and chart are tabular. The overall impression is big, friendly, and slightly storybook: if a headline fits on one line at desktop width, it is probably too small.

Shape language: cards use very large radii (roughly two to three times the base radius, up to a fully rounded pill for buttons and selector rails), thin plum or white outlines on illustration shapes, and flat colour with no drop shadows except a soft lift under the active stacked card. Buttons are full pills about three text-lines tall, with a duplicated label layer that rolls upward on hover. Selector rails are pill tracks containing four or five labelled stops; the active stop is marked by a hand-drawn ellipse outline that appears around its label, drawn as an inline vector stroke, not a plain border.

Layout: a centred container with wide side padding that shrinks in steps at tablet and phone widths; sections are separated by tall vertical padding tied to the title scale; two-column splits (copy left, illustration right, or the reverse) collapse to a single stacked column on phones, illustration first for product cards and copy first for benefit panels.

## §2 Navigation

A fixed top bar, transparent over the hero at rest, gaining a solid mint-white background, reduced vertical padding, and a soft bottom edge once the page scrolls. Left: the Fernway wordmark — a small house-and-leaf mark in spring green and plum beside the name in bold sans. Centre/right on desktop: five dropdown groups labelled Buy, Refinance, Home Equity, Resources, and Calculators. Each group opens a wide mega panel on hover or focus containing two to four headed columns of links, for example under Buy: Standard Loans (30-year fixed, 20-year fixed, jumbo, government-backed, veterans), Affordable Loans (low-down-payment, zero-down assistance, grant programmes, community heroes), Investor Loans (rental-income, bank-statement, asset-based), and Specialty Loans (professional, buy-before-you-sell, extended-term, foreign-national). Refinance lists options, today's refinance rates, rate tracking, and a breakeven calculator. Home Equity lists a fixed-rate equity line, a retirement equity plan, and an equity calculator. Resources lists a journal, a prepayment guide, a credit-boost guide, calculators, partner agents, and licensing. Calculators groups affordability, closing-cost, points, insurance, payoff, amortisation, breakeven, equity, and investor calculators under Purchase, Payoff, Refinance & Equity, and Investor headings, ending with an all-calculators link. Far right: an Apply pill in plum and a Today's Rates pill in spring green, each with the rolling duplicate-label hover.

On phone widths the groups collapse behind a menu button that opens a full-height sheet listing the same groups as accordions with chevrons; only one accordion is open at a time, and the Apply and Today's Rates pills stay pinned at the foot of the sheet. Opening the sheet stops background scrolling; closing returns focus to the menu button.

## §3 Hero

A tall mint hero with generous top padding clearing the fixed bar. One giant serif headline, "Home loans on your terms!", wrapped over two or three lines at desktop width, followed by one supporting sentence: "Unlock homeownership with low rates and zero junk fees." Below, a single spring-green pill, "See today's rates". The rest of the hero is illustration: a simple plum-outlined house with a melon roof and green door, two or three white clouds bobbing slowly at different offsets, a small stack of gold-green coins, a rising chart line, and a circular rotating badge whose ring text reads "low rates • no junk fees • fast close •" around a house glyph. A bouncing down-arrow cue sits at the foot of the hero. Nothing else competes: no search field, no rate table, no logos row.

## §4 Product stack explorer

Four large cards occupy the same footprint in a stack; only the active card is fully visible, with the edges of the next cards peeking as offset coloured layers behind it. A pill selector rail beneath (or beside, on wide screens) offers four stops — Equity Line, Pay Extra, Refinance, Retire — and selecting a stop, swiping, or using the previous/next arrows brings that card forward. The active stop's ellipse outline and fill colour match its card: plum, melon, sky, and spring green in order.

Card one, "Tap your equity": a fixed-rate home-equity line with funds in as few as five days, no appraisal and no refinance in the illustrative copy, borrowing range stated as a round fictional span, three checkmarked bullets, a primary pill "See my equity options", a secondary text link "Check my equity", and a looping illustration of payment cards fanning, gathering, and restacking with an elastic settle. Small-print under the bullets notes that funding times and appraisal waivers depend on property, credit, and approval.

Card two, "Refinance on time": rate tracking that alerts the borrower when savings appear, a lower monthly payment, and a customisable loan length, with bullets, a "Track my rate" pill, a breakeven text link, and an illustration of coins travelling along a looping path around a house outline while spinning. Fine print notes that refinancing restarts the loan term.

Card three, "Smart prepayments": small extra principal payments that shrink over time and build equity faster, bullets, a "See my savings" pill, an extra-payment calculator link, and an illustration of coins dropping one by one into a growing stack with a bounce on landing.

Card four, "Backup retirement": a retirement equity plan for homeowners aged sixty-two and over, coordinating equity draws with retirement savings, bullets, a "Learn more" pill, a savings link, and an illustration of a house outline morphing through three growth stages while plus marks and a roof pop in elastically. Fine print explains, in plain fictional terms, that no monthly principal or interest payment is required while living in the home.

Each card keeps the same internal grid — eyebrow label, serif headline, one-line promise, three bullets, actions, fine print, illustration panel — so switching cards never shifts the page layout. Inactive cards are hidden from assistive technology and from tab order.

## §5 Marquees and ticker

A band of illustrated coins drifts and tumbles across a plum or mint strip, followed by a giant serif text marquee repeating "Save money with Fernway" separated by coin glyphs, scrolling continuously in one direction and reversing when the visitor scrolls upward. Beneath it, a thin ticker line reads "Apply in 15 minutes • Get approved in 24 hours • Close in 15 days", also scrolling, slower than the giant line. Both marquees pause when off-screen, when hovered, and entirely under reduced motion, where they render as one static centred line. Marquee text is decorative duplication: assistive technology hears each slogan once.

## §6 Benefit scroll sequence

Five full-height benefit panels share one sticky background that cross-fades colour as each panel becomes active during scrolling; the panel copy fades and rises in while the previous panel fades out. In order: "Down Payment Assistance" on pale yellow — a few percent of assistance, income-based credits up to a round fictional amount, and a temporary rate buydown, with a "Check eligibility" pill; "Economy Rates, First Class Service" on mint — do not pay sticker price, options for every situation, approval in a day, "Get approved" pill; "Unlock Low Rates" on pale blue — see the par rate with no baked-in costs, discount-point deals, lender credits, "Today's rates" pill; "Free Rapid Rescore" on pale pink — a credit plan, follow-through savings, lower insurance cost, "Boost credit" pill, with an animated score illustration of rising bars and a counting number; and "See Closing Costs, Zero Hidden Fees" on pale lavender — underwriting and a fair broker fee only, no processing or junk fees, low-cost credit reports, "See fee estimate" pill. Each panel pairs its copy with a simple placeholder illustration panel in matching colours. On phones the sticky effect simplifies to normal stacked panels with their own backgrounds, so no copy is ever trapped mid-fade.

## §7 Customer stories

A section headed "Every home has a story" with the ellipse selector rail offering four first names. Each story shows a large placeholder portrait panel, a pull-quote in serif, two or three sentences of narrative, the borrower's name, a fictional town, and a five-star review label. The four fictional stories: Priya, who raised her budget and found a small grant to buy a first home for her daughter near her grocery-store job; Daniel and Ana, researchers who beat a local credit union's rate and transferred an appraisal through a tricky purchase; Tomas, who lifted his credit score by over fifty points to qualify as a first-time buyer after moving countries; and Ruth, a retired agent who financed her own retirement home, then helped her son and several friends buy with the same lender. Switching stories cross-fades the panel and moves the ellipse; previous/next arrows sit at the rail ends. No real photographs, surnames, employers, or institutions are named.

## §8 Mega call to action and approval comparison

A centred mega-title, "Apply today", at the largest type size on the page, above one enormous full-width pill button, "Get pre-approved in 24 hours", whose background and label roll on hover and whose arrow glyph slides. Below, a split comparison table with two columns. Left, "Same-day preapproval": soft credit check, income from pay stubs and tax forms, a multi-asset snapshot, a single credit-score check. Right, "Underwritten approvals": hard credit check, an underwriter reviews all documents, bank statements verified and sourced, a tri-merge report with credit boost. Each row carries a check glyph; the underwritten column is visually emphasised with a plum header. A short footnote states that timelines are illustrative and subject to verification.

## §9 Fifteen-day closing calendar

A section headed "Close in 15 days" with one paragraph explaining that financing should not hold back a purchase and that, once initial disclosures are signed, closing is targeted within fifteen business days. The visual centrepiece is a calendar grid numbered 1 to 15; beside it, a step panel cycles through ten steps — upload a signed contract; sign initial disclosures; get conditionally approved; order the appraisal; shop for home insurance; receive title commitment; satisfy final requirements; read the closing disclosure; get cleared to close; closing day, collect the keys — each with one or two plain-language sentences. Selecting a day or step, or using previous/next controls, highlights the corresponding calendar cells with the ellipse outline and swaps the step copy. The cycle does not auto-advance while the visitor is interacting, and under reduced motion it never auto-advances at all.

## §10 Footer action cards and footer

Four action cards in a row (two by two on tablet, stacked on phone), each a plum-topped card whose top colour deepens and whose bottom strip lifts on hover: "See today's rates" — a real quote in seconds, compare down-payment options, no identity number needed; "Get pre-approved" — an affordable mortgage application in about ten minutes; "Home equity" — access cash in days for projects or debt consolidation; "Boost credit" — choose a score model and request a rapid rescore. Each card is one large link to a .example address.

The footer itself is deep plum with white and mint text: grouped link columns repeating the Buy, Refinance, Home Equity, Resources, and Calculators groups; a "Where we lend" list of six fictional regions; licensing fine print with an invented licence number, an invented street address in an invented city, and links labelled Consumer Access, State Licences, Terms, and Privacy, all pointing to .example addresses; a design credit line naming a fictional studio; and a giant Fernway logo mark across the foot whose circular letterforms scale in from zero as the footer enters view. Social links, if shown, are plain text labels to .example addresses, not brand icons.

## §8A Motion Table

Evidence order applied throughout: rendered behaviour first, then measured stylesheet values, then script literals; anything not observed is written as not recorded and must not be invented. Durations are milliseconds.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Primary transition token (buttons, cards, selector, scroll panels) | Colour, opacity, visibility, transform changes | 500 | cubic-bezier(0.3, 1, 0.3, 1) | Rendered repeatedly on desktop and mobile |
| Bounce transition token (icon and footer-card lifts) | Transform with overshoot | 500 | cubic-bezier(0.5, 1.5, 0.5, 1) | Rendered on arrow glyphs and footer card bottoms |
| Smooth transition token (navigation bar) | Padding and transform on scroll state change | 750 | cubic-bezier(0.3, 1, 0.3, 1) | Rendered, both viewports |
| Navigation background | Background-colour fade after scroll | 750, delay 500 | cubic-bezier(0.3, 1, 0.3, 1) | Rendered, both viewports |
| Rotating circular badge | Continuous rotation to -360 degrees, infinite | 12000 | linear | Rendered and running after load and after scroll, both viewports |
| Benefit scroll panels | Opacity and visibility cross-fade; shared background colour change | 500 | cubic-bezier(0.3, 1, 0.3, 1) | Rendered five times on desktop scroll |
| Button label roll | Duplicate label layer translates upward on hover/focus | 500 | cubic-bezier(0.3, 1, 0.3, 1) | Rendered as visibility transitions on button inners |
| Mega button line | Transform slide on hover | 500 | cubic-bezier(0.3, 1, 0.3, 1) | Rendered |
| Selector ellipse circles (mobile) | Transform as active stop changes | 500 (two shorter interrupted runs also rendered) | cubic-bezier(0.3, 1, 0.3, 1) | Rendered on mobile |
| Hero clouds | Bob up by about three text-lines and return, infinite | 6000 | ease-in-out | Measured stylesheet keyframes |
| Falling coins (retirement illustration) | Translate downward one full height, infinite | 4000 | linear | Measured stylesheet keyframes |
| Spinning coins | Rotate from 45 to 225 degrees, infinite, staggered negative delays | 4000 | linear | Measured stylesheet keyframes |
| Down-arrow cue | Bob up by about one text-line and return, infinite | 2000 | ease-in-out | Measured stylesheet keyframes |
| Page loader / transition overlay | Fade and slide panels in and out | 300–400 | linear and power3.out | Script literals |
| Link underline draw | Two stroke segments draw in sequence | 350 then 750, second delayed 350 | power3.in, then power4.out | Script literals |
| Smooth scrolling | Eased page scroll; anchor jumps | 1000 | not recorded | Script literals |
| Giant text marquee | Seamless loop, speed factor 20, scroll-linked offset factor 10, direction reverses with scroll, time-scale change 500 | width-dependent | linear | Script literals and page attributes |
| Product card illustration: payment cards | Cards gather, shrink, fade, then restack elastically, looping with a 1000 hold | 350 out; 700–750 back, staggered | back.in(1.4); elastic.out(1, 0.8) | Script literals |
| Product card illustration: house growth | Outline morphs through three stages; roof and plus marks pop in; reset fade | 1200 morph; 800 pops; 250 reset | elastic.out(1, 0.9); elastic.out(1, 0.6); power2.in | Script literals |
| Product card illustration: coin stack | Coins drop in with bounce, hold, exit upward, loop with 1000 repeat delay | 1400 drop; 600 fade/scale; 350 exit | bounce.out; power2.out; power2.in | Script literals |
| Product card illustration: portfolio grid | One tile moves, grouped tiles pop in elastically in grid stagger, reset | 800–1000 in; 250–500 reset | elastic.out(1, 0.65–0.8); power2.in; back.out(1.4) | Script literals |
| Credit score illustration | Bars grow with counting values; gauge rotates in two steps; label changes midway | 800 bars, stagger 100; 1500 per gauge step; start delay 750 | power3.inOut; power2.inOut | Script literals |
| Footer logo circles | Scale from 0 to 1 scrubbed to scroll position | scroll-linked, scrub smoothing 0.25 | linear | Script literals |
| Story and calendar cyclers | Panel cross-fade and ellipse move | 500 | cubic-bezier(0.3, 1, 0.3, 1) | Primary token; exact auto-advance interval not recorded |
| Coin physics band | Coins fall, stack, and respond to pointer drag within walled bounds | not recorded | not recorded | Script structure only; no timing literal observed |
| Draggable card carousel (where present) | Centre-aligned wrap-around drag with attraction and friction | not recorded | not recorded | Script literals for physics values only |

Reduced motion: every infinite loop above (badge, clouds, coins, arrow, marquees, illustration loops) must stop, scrubbed and elastic effects must resolve instantly to their end state, and smooth scrolling must become native instant scrolling.

## Responsive

Breakpoints follow the measured steps: wide desktop above roughly 1300px, desktop to 1060px, tablet at 991px and below, large phone at 767px and below, and small phone at 479px and below. The title scale shrinks in steps and becomes viewport-relative on phones so the hero headline never overflows. Navigation groups collapse to the accordion sheet at tablet width and below. Product cards keep their stack and selector at every width, with the illustration moving above the copy on phones and the selector rail becoming horizontally scrollable if needed. The benefit sequence keeps its sticky cross-fade on desktop and tablet and becomes plain stacked coloured panels on phones. Stories stack portrait above quote; the approval table stacks its two columns with the underwritten column second but still emphasised; the calendar grid stays fifteen cells in rows of five with the step panel beneath; footer action cards go four, two, then one per row; footer link columns wrap to two, then one. Touch targets are at least a full pill height, hover-only effects have focus and tap equivalents, and no horizontal scrolling occurs at 390px width. Page height is long — roughly ten thousand pixels at desktop and phone widths in the reference — and that length is expected; do not compress sections to shorten it.

## What does not exist

No real rate table, quote engine, calculator logic, application form, account, login, or document upload. No real borrower photographs, names, towns, employers, or reviews. No chat widget, popup, exit-intent modal, or consent or cookie banner of any kind. No blog, careers, press, or investor pages. No embedded video, map, or third-party widget. No dark mode toggle. No language switcher. Nothing on the page sends data anywhere.

## Build

Build a single self-contained page with semantic landmarks: header navigation, main with one section per numbered part above, and footer. Use inline vector shapes for the house, clouds, coins, cards, chart, ellipse outlines, and badge; labelled placeholder panels where photography would sit. Implement the product stack, story cycler, and calendar as one reusable selector pattern with roving tabindex, arrow-key support, and aria-selected state; the benefit sequence with an intersection observer driving the sticky background; marquees as duplicated content translated in a loop with scroll-direction reversal; and illustration loops as pausable animations that only run while their card is active and on-screen. Keep all copy exactly as fictionalised here, keep the seven measured colours exact, and keep every duration in the motion table exact where a number is given. Where the table says not recorded, choose a restrained value in keeping with the 500ms primary token and do not present it as measured.

## Verify

Check at desktop, tablet, and 390px phone widths: navigation dropdowns open by hover, focus, and tap, and the mobile sheet accordions work with Escape and focus return; the hero headline, badge rotation, cloud bob, and arrow cue render without overlap; all four product cards switch from the selector, arrows, swipe, and keyboard, with inactive cards unreachable by tab; marquees loop seamlessly, reverse on upward scroll, pause off-screen and on hover, and are static under reduced motion; the five benefit panels cross-fade their shared background in order on desktop and stack cleanly on phone; all four stories and all ten calendar steps cycle with correct ellipse position and calendar highlighting; the mega button, approval table, footer cards, and footer logo scale-in all behave as specified; every link points to a .example address or in-page anchor; no consent banner, chat widget, external asset, or real name appears anywhere; and with reduced motion requested, the page is fully readable with no looping movement.
