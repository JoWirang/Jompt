---
title: Meridian Borderless Banking
sourceUrl: https://orbitxpay.com/
siteType: SaaS / Dashboard
author: tole
tags: fintech, banking, cards, api, dark
category: finance
style: dark cinematic fintech landing
---

# Meridian Borderless Banking

## Role

You are a senior front-end engineer and visual designer building a single, long, dark, cinematic marketing homepage for a fictional borderless banking platform called Meridian. The page sells one idea from several angles: a single balance that can be received like a local, held in a dollar-linked token, spent on a globally accepted card, sent across borders, and put to work, for individuals, for businesses, and for other platforms embedding the same rails through one API. Everything on the page — brand, people, corridors, numbers, partner descriptions — is invented for this build. Do not copy real company names, real card-network names, real token tickers, or real regulatory claims; keep the fiction self-consistent and clearly illustrative.

## Goal

Reproduce the structure, rhythm, and mood of a premium dark fintech homepage: a full-viewport hero over a moody photographic backdrop with an enormous two-line headline, a rotating verb statement, three pillar statements, an individual-account feature stack, a business-banking feature stack, a regional coverage explorer, an embedded-finance API section with audience tabs, a corridor story carousel, a partner-network statement, and a card showcase with a footer. The visitor should leave understanding the three audiences (individuals, businesses, platforms) and the two conversion actions repeated throughout: download the app, or book a demo. The page is long — roughly eleven thousand pixels at desktop width — and relies on generous vertical spacing, very large display type, translucent glass panels over near-black, and restrained spring-like entrance motion rather than constant ambient animation.

## Rules

- One homepage only. Do not build sub-pages; navigation items are in-page anchors or inert links pointing at placeholder destinations on the `.example` domain pattern, such as `https://meridian.example/individual`.
- All copy is fictional. Invent headlines in the spirit described per section; do not reproduce any real site's wording verbatim beyond short generic phrases like "Book a demo".
- Media are labelled placeholder boxes: every photograph, card render, app screenshot, map, and logo is a box with a centred caption describing what belongs there, for example `[Placeholder: dusk city skyline photograph, dark blue-grey]`. Never hot-link real imagery.
- No cookie banner, consent bar, chat widget, or analytics overlay of any kind. The build contains only the page itself.
- Colours come only from the measured palette in §1. Do not introduce additional hues; translucency of white and black over the near-black ground provides the rest of the tonal range.
- Motion timings come only from §8A. Where §8A says "not recorded", use a tasteful default entrance (fade plus a small upward drift) without claiming a measured duration in comments or copy.
- Respect `prefers-reduced-motion`: disable entrance transforms and the rotating verb cycle, showing the first verb statically.
- Keep every interactive element keyboard-focusable with a visible focus ring in the accent colour, and give the tab and carousel controls proper roles and labels.

# Replica Specification

## §1 Palette and type

The ground is near-black, panels are white at low opacity, text is white at full and reduced opacity, and a single acid-lime accent plus a warm peach gradient provide the only colour events. Measured values, and the only hex values permitted anywhere in the build:

- `#000000` — deepest black; page edges, image scrims, footer ground.
- `#0c0c0c` — raised near-black panel ground, a step above the page.
- `#ffffff` — primary text, primary button fill (with black label), hairlines at reduced opacity.
- `#fafafa` — soft off-white used for the lightest card faces and inverted chips.
- `#9cf35b` — acid-lime accent: eyebrow dots, active tab indicator, small status pills, focus ring. Use sparingly; it should feel like a signal light, not a theme colour.
- `#fbd9c1` — pale peach, start of the warm gradient used on small circular markers and card artwork.
- `#de8b6c` — terracotta, end of that same warm gradient. The gradient runs pale peach at 0% through a mid apricot to terracotta at 100%, applied to small discs and one large soft glow behind the card showcase.

Everything else is opacity: body copy sits around 60–70% white, secondary labels around 50%, panel fills around 8–12% white, panel borders around 12–21% white, and scrims are black at 16–50% over photography. Shadows are soft and dark rather than coloured.

Type is a clean neo-grotesque sans throughout — neutral, tight, and engineered in character, with no serif display face anywhere. Headlines are large, medium weight, tight letter-spacing, and tight line-height, often broken manually into two or three lines. Measured size steps to build the scale from: display headlines reach about 96px on desktop (hero) with section headlines around 64px and 48px; card titles around 32px and 24px; lead paragraphs around 20px and 18px; body and UI text at 16px and 14px; eyebrow labels and meta text at 12px, 11px, and 10px, frequently uppercase with wide tracking. Buttons are pill-shaped, 14px medium text, generous horizontal padding. Corner radii measured on the page cluster at 10px, 20px, 24px, and 40px, with fully round pills and discs; use 24px for feature cards, 40px for the largest showcase panels, 20px for inner tiles, and 10px for small chips. Layout breakpoints measured in the stylesheet sit around 1200px and 1500px for wide adjustments; the practical responsive behaviour is specified in the Responsive section below.

## §2 Header

A slim fixed header floats over the hero: fictional wordmark at the left (a small disc mark plus the name Meridian in 16px medium), centred or right-aligned navigation — Individual, Business, Card as a service, Company — in 14px white at reduced opacity brightening on hover, and a white pill button labelled "Get in touch" at the right. The header background starts transparent over the hero photograph and gains a translucent near-black blur once the page scrolls; that scroll-state transition timing is not recorded, so keep it subtle and instant-feeling. On mobile the navigation collapses behind a menu button; the menu opens as a full-width dark panel under the header with the same links stacked at 20px. No announcement bar above the header.

## §3 Hero

Full viewport height. Behind everything, a dark photographic placeholder — a dusk financial-district skyline with deep blue-grey tones and warm window lights — darkened by a black scrim so white type stays legible, with the bottom edge fading into the page's near-black. Near the top, a small glass pill eyebrow: a lime dot, then uppercase 11px text "Powered by dollar-linked tokens". Below it, the headline at roughly 96px across two lines: "Experience" then "Borderless Banking", the second line optionally carrying a subtle warm gradient wash on one word — keep it tasteful or leave both lines plain white. Under the headline, an 18–20px lead paragraph at 70% white, two lines maximum on desktop: a sentence naming the three products — token-linked credit cards, multi-currency bank accounts, and global remittance — and noting they are usable in the app or via API. Then the paired calls to action: a white pill "Download App" with black text, and a glass pill "Book a Demo" with white text and a hairline border. Lower in the hero, a wide glass panel or a row of three miniature stat chips may preview the product — a placeholder box labelled as an app balance screen flanked by small floating chips reading, for example, "Balance held in dollar tokens", "Card accepted worldwide", "Payout sent in minutes" — all fictional. The hero content is left-aligned on desktop within a wide container, and centres or stays left with larger side padding on mobile; the headline steps down fluidly so it never overflows a 390px viewport.

## §4 Rotating verb statement

Directly under the hero, a centred statement block on plain near-black: small line "Redefining how money is" at 24px, then one enormous uppercase verb at display size, then "Across state lines." — with the verb cycling through four invented equivalents of spent, sent, received, converted. Only one verb is visible at a time, occupying a fixed-height slot so the layout never jumps; the outgoing verb drifts up and fades as the incoming one rises into place. The cycle interval and per-verb transition duration were not captured as discrete rendered events, so they are not recorded in §8A; choose a calm cadence (a few seconds per verb) and a smooth ease, and pause the cycle when the block is off-screen or reduced motion is requested. The verb may be rendered in outlined or gradient text for contrast against the plain white lines around it — pick one treatment and keep it consistent.

## §5 Three pillars

Three stacked or side-by-side statement rows, each a 48px headline with a one-sentence 18px explanation at 60% white, separated by hairline dividers. Invented pillar copy in this spirit: "One Balance. Multiple Rails." — a single balance working across cards, accounts, payouts, and on-chain settlement from one system. "Move Money at Internet Speed." — global transfers over token rails and local banking networks, fast, predictable, and always in your name. "Regulated, Compliant, Built to Scale." — enterprise-grade controls and partner banks built into the foundation, phrased as fiction without naming any real regulator or licence. On desktop these can sit as three columns with a small lime index number (01, 02, 03) above each; on mobile they stack with the dividers retained. Each pillar enters with the standard fade-and-rise as it scrolls into view.

## §6 Individual account features

Section eyebrow "For the global citizen" and a 64px headline in the spirit of "A Global Account — One Balance for Every Currency". Below, a stack of four large feature cards, alternating text and media sides on desktop, each card a glass panel at 24px radius containing a 32px title, a two-sentence 16px explanation, and a labelled placeholder visual. The four features: receive like a local — named local bank account details in several currencies, each incoming payment settled automatically into the unified token balance (placeholder: account-details screen with three currency rows); spend worldwide with one card — a globally accepted credit card backed by the same balance for online, in-store, and travel spending (placeholder: card render at a slight angle over a dark backdrop); send money across borders instantly — payouts to a hundred-plus fictionalised destinations through local clearing or international wire, predictable fees, near-instant settlement, always under your own name (placeholder: send-flow screen with a corridor summary); make your balance work for you — yield on idle balances through self-custodial on-chain strategies, no lock-ins, no intermediaries (placeholder: yield dashboard tile with a rising line). Small peach-gradient discs or lime dots may mark each card's index. Cards enter one by one on scroll with the measured entrance motion from §8A.

## §7 Business banking features

Eyebrow "Banking for the global business", headline in the spirit of "Corporate Banking Made Simple", then a grid of five feature tiles: corporate cards for teams; multi-currency business accounts; vendor, payroll, and invoice payments; global treasury management; and a unified dashboard across entities. Each tile is a glass panel with a small icon placeholder (a simple geometric glyph in a rounded square, not a real logo), a 24px title, and one sentence of fictional explanation. The first tile may span two columns with a larger dashboard placeholder inside it. Beneath the grid, repeat the paired calls to action — "Download App" and "Book a Demo" — centred, because the page re-offers conversion after each audience section. On mobile the grid collapses to a single column and the wide tile becomes a normal tile.

## §8 Coverage explorer

A wide panel introducing reach: headline in the spirit of "Gain access to the most inclusive payment network worldwide", a paragraph about extending reach and improving treasury management by bridging traditional and innovative payment rails on one platform, and the paired calls to action again. Below or beside it, a region explorer: five region tabs or accordion rows — Europe; Middle East and North Africa; America; Asia and Oceania; Africa — each expanding to a wrapped list of country names in small pill chips. The country lists are generic geography, not claims; include a plausible handful per region (for Europe, for example: Romania, Latvia, Finland, Slovakia, Malta, Italy, Croatia, Norway, Ireland, France, Lithuania, Germany, Cyprus, Greece, Czech Republic, Slovenia, Estonia, Belgium, Poland, Austria, Spain, Luxembourg, Switzerland, Portugal, Hungary) and shorter invented-plausible lists for the other regions. Only one region is open at a time on mobile; on desktop the first region starts open. A dotted world-map placeholder may sit behind or beside the lists at low opacity. Tab switching is instant or uses the standard short entrance; no dedicated timing was recorded for it.

## §9 Embedded finance API

Eyebrow or headline in the spirit of "Launch Token Banking with One Unified API", with a lead paragraph: one robust infrastructure for cards, accounts, payouts, and token settlement, bridging digital assets and traditional finance in real time. Under it, audience tabs — for example "For crypto companies" and "For banks and fintechs", with a sub-row naming wallet, exchange, and consumer-app builders — switching a grid of six capability cards: launch branded credit cards funded by token balances; open multi-currency bank accounts in major currencies for users and treasuries; enable instant payouts to a hundred-plus destinations; offer embedded yield on balances; provide custody-grade smart wallets with on-chain visibility; accept cross-chain deposits routed seamlessly. Each card is a glass tile with title, one sentence, and a small code-or-diagram placeholder on at least one card to suggest the API — for example a dark code block with fictional endpoint lines such as `POST https://api.meridian.example/v1/cards` and a JSON body with invented fields. Switching tabs swaps the card emphasis or copy variant; keep both variants fictional and structurally identical so the layout does not jump. The active tab carries the lime indicator.

## §10 Corridor stories

Eyebrow "Use cases", headline in the spirit of "Money Moves Borderless with Meridian", and a lead sentence about every transaction telling a story. Then a horizontal carousel or a two-row marquee of story cards, each card naming a fictional corridor and a one-sentence human scenario: parents sending funds home in one currency while their child receives another within minutes; a manufacturer paying suppliers settled instantly on token rails; a freelancer paid in dollars withdrawing locally the same day; an expat paying rent and family expenses without high-fee remittances; a traveller booking hotels and flights directly from the card balance; a small agency receiving client payments, converting, and paying staff the same day; an exporter settling invoices and receiving local currency in a domestic account. Use invented-but-plausible country pairs and keep amounts out or clearly illustrative. Cards are glass panels roughly 320–380px wide with a small arrow glyph between the two place names, the scenario at 16px, and a peach-gradient disc marker. The carousel scrolls horizontally with snap points and visible edge fade; arrow buttons on desktop move it by one card. No auto-advance timing was recorded, so either leave it manual or advance slowly and pause on hover, focus, and reduced motion. A closing line under the carousel restates the idea: one borderless financial system, powered by token rails.

## §11 Partner network

Eyebrow "Partner network", headline in the spirit of "Built with a Global Network of Licensed Banks and Regulated Financial Institutions", and a paragraph explaining that the platform operates through trusted partners across banking, payments, and digital-asset infrastructure, connecting users and businesses to stable, compliant rails worldwide. Below, a row or grid of partner logo placeholders — neutral rounded rectangles each labelled `[Placeholder: partner logo]` at low opacity, eight to twelve of them, none resembling a real institution's mark. A closing centred line: one platform connected to the world's regulated financial ecosystem. Keep the whole section quieter than the others — smaller headline, more whitespace — so it reads as reassurance rather than a sales push.

## §12 Card showcase and footer

The final sales section returns to the card: eyebrow or headline in the spirit of "Featuring one of the most powerful crypto cards available today", a sentence about spending token balances like cash worldwide with full non-custodial control and premium-tier benefits, and a large card placeholder — a dark premium card render with the peach gradient sweeping across it, floating over a soft warm glow, tilted slightly in three dimensions on desktop and flat on mobile. Around it, three benefit statements with small markers: spend like cash, with seamless online and in-store payments; spend at millions of merchants globally, anywhere major card networks are accepted (keep the number fictional and generic); your money, your custody, built on a non-custodial wallet model. Then the footer on pure black: wordmark and a one-line description, link columns (Product: Individual, Business, Card as a service; Company: About, Careers, Press; Resources: Documentation, Status, Support; Legal: Privacy, Terms), a contact email on the `.example` pattern such as `hello@meridian.example`, social icon placeholders, and a bottom row with a fictional copyright line and a short illustrative disclaimer stating that Meridian is a fictional concept and nothing here is financial advice or an offer of regulated services. Footer links point at `https://meridian.example/...` placeholder destinations.

## §8A Motion Table

Motion evidence, reconciled with rendered behaviour first. The page's entrance system is a spring-like Web Animation: elements fade and settle into place with a smooth decelerating curve sampled as a many-stop linear easing that rises fast and eases out long, with a slight overshoot past 1.0 on the shorter variants. Static stylesheet inspection found no CSS keyframe animations and no transition durations in the homepage CSS itself — motion is driven from script — so the rendered durations below are the authoritative timings. A live visual pass was not available during specification; timings rest on rendered animation events plus stylesheet dissection, and anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load / scroll into view | Hero and section blocks (desktop) | Fade-and-settle entrance, fill both, one iteration | 650ms | Spring-like sampled linear curve, fast rise, long ease-out |
| Scroll into view | Feature cards and tiles (mobile) | Fade-and-settle entrance, fill both, one iteration | 650ms | Same spring-like sampled linear curve |
| Scroll into view / interaction | Smaller cards and controls (mobile) | Fade-and-settle entrance with slight overshoot past final value | 450ms | Spring-like sampled linear curve with overshoot |
| Scroll into view / interaction | Smaller cards and controls (mobile) | Fade-and-settle entrance with slight overshoot past final value | 400ms | Spring-like sampled linear curve with overshoot |
| Timed cycle | Rotating verb in §4 | Verb swaps upward with fade | not recorded | not recorded |
| Hover | Navigation links, buttons, cards | Opacity / background brightening | not recorded | not recorded |
| Scroll | Header background | Transparent to translucent blurred near-black | not recorded | not recorded |
| Click | Region tabs (§8), audience tabs (§9) | Panel content swap | not recorded | not recorded |
| Click / swipe | Corridor carousel (§10) | Horizontal snap scroll by card | not recorded | not recorded |
| Ambient loop | Any element | No infinite or looping animation was observed in either viewport | not recorded | not recorded |

Implementation guidance: build one reusable entrance utility — initial state opacity 0 with a small downward offset, animating to opacity 1 at rest over 650ms for large blocks and 400–450ms for small cards, using a spring approximation (a cubic-bezier with a fast attack and long settle, or a sampled linear curve) — triggered by an intersection observer at a modest threshold, running once per element, never re-hiding on scroll-up. Stagger siblings slightly by index if desired, but no stagger interval was measured, so keep it small and do not document it as a measured value. Do not add parallax, marquees, or ambient loops beyond the verb cycle; the observed page is calm between entrances.

## Responsive

Desktop (around 1440px): wide container with generous side margins, 96px hero headline, feature cards alternating two-column layouts, five-tile business grid, six-card API grid in three columns, carousel cards in a horizontal row with arrow controls, header navigation fully visible. The stylesheet's wide adjustments engage around 1200px and 1500px; between 1024px and 1200px, keep the desktop structure with reduced side padding and a headline nearer 72px. Tablet (around 768–1024px): feature cards stack text above media, grids drop to two columns, hero headline around 64px, region explorer becomes an accordion. Mobile (around 390px): single column everywhere, hero headline fluid down to roughly 44–52px so "Borderless Banking" fits without hyphenation, paired calls to action stack full-width or sit side by side if they fit at 14px, business and API grids single-column, carousel cards about 85% of viewport width with snap, footer columns stack two-by-two then one. Page height grows from roughly 11,600px desktop to roughly 12,300px mobile; that growth should come from stacking, not from added content. Touch targets stay at least 44px tall, and no horizontal scrolling occurs outside the intentional carousel.

## What does not exist

- No pricing table, plan comparison, or fee schedule anywhere on the homepage.
- No sign-up form, login form, or account dashboard; conversion is only the app-download and demo-booking buttons.
- No testimonials with named people, star ratings, or review scores; the corridor stories are anonymous scenarios.
- No blog, news list, or article cards.
- No live exchange-rate ticker, price chart, or calculator widget.
- No cookie banner, consent dialog, chat bubble, or pop-up of any kind in the build.
- No light-mode variant; the page is dark from header to footer.
- No real partner logos, real card-network marks, or real regulatory badges — placeholders only.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered block above, and footer. Use CSS custom properties for the seven palette values and the opacity steps, a fluid type scale anchored on the measured sizes, and the radius set from §1. Implement the entrance utility, verb cycle, tabs, accordion, and carousel with small vanilla scripts or framework equivalents; no animation library is required beyond a spring-easing approximation. Every visual asset is a labelled placeholder box with an aspect ratio matching its slot — hero backdrop 16:9 or full-viewport cover, feature media 4:3, card render roughly 8:5, logo placeholders 3:1 — styled with the panel fill, hairline border, and centred 12px caption at 50% white. Buttons are pills; the primary is white with black text, the secondary is glass with a hairline border, and both brighten on hover and show the lime focus ring. Keep the fictional disclaimer in the footer. The finished page should feel like a calm, expensive, dark fintech homepage: huge type, glass over near-black, one lime signal colour, one warm gradient, and motion that settles rather than performs.

## Verify

- Header block present with fictional title, the exact source URL, canonical site type, author, at most five tags, category, and style; the fictional brand name appears in the title and body, and no real brand, domain, card-network, or token names appear anywhere outside the source URL line.
- At most seven distinct hex values in the whole file, all from §1; no other hues introduced.
- At least three markdown headings, with §1, one section per page block, §8A, Responsive, What does not exist, Build, and Verify all present.
- Entrance motion uses 650ms for large blocks and 400–450ms for small cards with a spring-like ease; every unmeasured timing is labelled not recorded, and no invented millisecond values appear.
- No cookie banner, chat widget, pricing table, form, or light section exists in the build.
- All links and emails use the `.example` pattern; no real addresses.
- At 390px wide there is no horizontal overflow outside the carousel, the hero headline fits, and calls to action remain tappable; at 1440px the alternating feature layout and three-column API grid hold.
- Reduced-motion mode shows all content statically with the first verb fixed, and every tab, accordion, and carousel control is keyboard operable with a visible focus ring.
