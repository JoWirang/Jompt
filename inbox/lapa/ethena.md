---
title: Marrow Reserve
sourceUrl: https://www.ethena.fi/
siteType: Finance
author: agot
tags: finance, digital dollar, dark hero, globe, dashboard
---

# Marrow Reserve

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional digital-dollar issuer. You reproduce layout, hierarchy, spacing, colour, and measured motion as closely as the specification allows, while every brand name, product name, partner name, figure, and sentence of copy is invented for this build. You do not copy real logos, real partner marks, real photography, or real financial claims. Where the specification says a value was not recorded, you leave that behaviour plain and static rather than inventing a timing.

## Goal

Build one long, dark, premium finance homepage for Marrow Reserve, a fictional issuer of a synthetic digital dollar. The page opens on a near-black hero with a planet-horizon image across the lower half, a large gradient headline, two calls to action, live-looking statistic pills, and three statistic blocks whose numbers count and tick. Below the hero the page explains the product family in five cards, shows a supply-growth chart with animated rate bars, presents a savings section, an institutions section, a partner carousel with three tabs, a transparency section with three verification figures, a by-the-numbers band, a comparison row of four product cards, a highlights row of three article cards, and a closing newsletter panel above a dense multi-column footer. The whole page must feel like a serious financial product: restrained blue-grey surfaces, hairline borders, pill-shaped glass navigation, and motion that is measured in exact milliseconds rather than described loosely.

## Rules

- One page only. Navigation items may point to in-page anchors or to placeholder destinations written as hello at marrow-reserve.example in body copy where an address is needed; never use a real domain, real email, real phone number, or real postal address.
- Every name is fictional: the issuer is Marrow Reserve, the dollar is the Marrow Dollar, the reward-bearing version is Marrow Savings, the treasury-backed version is Marrow Treasury, the governance token is the Marrow Token, and the settlement layer is the Marrow Chain. Partner names are invented firms such as Harbor Exchange, Northgate Markets, Clearpath Trading, and Vantage Brokerage.
- Money amounts are written in words, for example "four point nine billion US dollars" and "eight hundred twenty-five million US dollars". Never use a currency symbol and never use a three-letter currency code. Percentages may be written with numerals, for example 4.8 percent written as "4.8%" only inside a statistic pill; in sentences write "4.8 percent".
- Photographs, partner logos, coin artwork, and article thumbnails are labelled placeholder boxes with a thin border, a muted fill, and a centred caption such as "Placeholder: planet horizon image". Never hotlink an image and never draw a real company logo.
- Motion values come only from the motion table in section 8A. If a behaviour is marked not recorded, implement it without animation or with an instant state change.
- Respect prefers-reduced-motion: reduce. Under that setting, disable the globe beam fade, the placeholder pulse, the rate-bar width animation, the pulse ring, and every entrance translation; show final states immediately. This fallback is mandatory even where a section does not repeat it.
- Keep one h1 only. Use semantic landmarks: header, nav, main, section with aria-labelledby, and footer. Every interactive element is reachable by keyboard and shows a visible focus ring of 2px solid #88b4f5 with a 2px offset.
- No vague styling language in code comments or class names. Use exact pixel, hex, and millisecond values from this specification.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet census:

- Page background, hero: #000000, with a deeper panel tone #05070b used for raised dark surfaces.
- Light section background: #eef2fa, a pale blue-grey. Cards on light sections sit on #ffffff with a 1px border of #d7e0f0.
- Primary text on dark: #ffffff. Secondary text on dark: #a4afc2. Tertiary text on dark: #7d8aa5.
- Primary text on light: #0a0f1c. Secondary text on light: #46536b.
- Accent blue: #88b4f5. Secondary accent: #91b3f0. Pale accent wash: #bfd4fa and #e7effc, used in the headline gradient.
- Glass navigation fill: a vertical gradient from rgba(24,27,36,0.14) to rgba(18,20,24,0.73), with a 12px backdrop blur and a hairline border of rgba(255,255,255,0.08).
- Skeleton placeholder fill: #374151, pulsing as described in the motion table.
- Success and verification tint: #7ee2b8, used sparingly for the backing-ratio figure and small status dots of 6px diameter.
- Overlay scrim for the mobile menu: rgba(0,0,0,0.75).

Headline gradient: linear-gradient(90deg, #a4afc2 -1.49%, #e7effc 19.18%, #bfd4fa 60.52%), clipped to the text, with padding-block-end 0.16em and padding-inline-end 0.14em so descenders are not cut.

Typography: a neo-grotesque sans stack, "Inter", system-ui, sans-serif, for everything except small numeric labels, which use a monospace stack, ui-monospace, "SF Mono", Menlo, monospace. Display headline: clamp(2.5rem, 4.37vw, 5rem) with line-height 1.02 and letter-spacing -0.02em; at the largest breakpoint the clamp floor rises to 4rem. Section headings: 40px at desktop, 28px below 768px, line-height 1.1, weight 500. Body copy: 16px, line-height 1.6. Small labels and pills: 13px, weight 500. Eyebrow labels: 12px uppercase, letter-spacing 0.12em, colour #88b4f5. Statistic numerals: 32px, weight 500, tabular figures. Footer link text: 14px, colour #a4afc2, rising to #ffffff on hover with the 150ms colour transition in the table.

Layout grid: content max-width 1280px, side padding 24px below 768px, 40px from 768px, 64px from 1280px. Section vertical padding 96px desktop, 64px below 768px. Card radius 16px; pill radius 75px for the navigation shell and statistic pills; small chip radius 999px. Hairline borders are 1px throughout; never use a shadow heavier than 0 24px 64px rgba(0,0,0,0.45) on the floating navigation.

## Header and navigation

A fixed header sits 16px from the top of the viewport, centred, width min(1280px, calc(100% - 32px)). Inside it, a pill-shaped glass bar of height 64px holds, from left: a wordmark "Marrow Reserve" at 18px weight 600 with a 24px circular placeholder mark; a nav list with five items, Products, Ecosystem, Network, Transparency, Resources, each 14px with 24px gaps; two statistic pills, one reading "Supply" with the value "four point nine billion US dollars" shortened visually to a compact label, and one reading "Savings 4.8%"; and a primary button "Launch App", white background #ffffff, black text #000000, height 40px, padding 0 20px, radius 999px. Products opens a dropdown panel listing the five fictional products with a one-line description each. On scroll past 24px the bar compacts: its padding and the container max-width animate over 420ms with cubic-bezier(0.22,1,0.36,1), the glass border fades in over 300ms ease, and the inner rows cross-fade over 160ms ease. Below 1024px the nav list and pills hide and a hamburger button labelled "Open navigation menu" appears; it opens a slide-in panel from the right, width min(360px, 88vw), background #05070b, listing the same five items at 20px, the two statistic pills, and the Launch App button, with a close button labelled "Close navigation menu". The panel entrance timing was not recorded as a separate value; use the 260ms transform and opacity pair with cubic-bezier(0.22,1,0.36,1) and a 180ms delay that was rendered for the compact menu button, and mark nothing else. A cookie banner appears on first load at the bottom-left, width 360px, background #0b0f18, border 1px solid rgba(255,255,255,0.12), radius 16px, padding 20px, heading "We value your privacy", one sentence of invented copy, and two buttons, Decline (ghost) and Accept (white). Either button dismisses it instantly; its entrance timing was not recorded.

## Hero

The hero fills the first viewport: min-height 100svh, background #000000, overflow hidden. A placeholder box labelled "Placeholder: planet horizon image" spans the full width, anchored to the bottom, height 62 percent of the hero, with a radial highlight so the horizon curve reads as a planet limb; above it a canvas layer carries a soft light beam whose opacity fades in over 350ms ease-out on load. A small circular coin placeholder of 72px sits at the upper right, offset 12 percent from the right edge and 22 percent from the top, labelled "Placeholder: coin artwork". Centred content column, max-width 880px, top padding 168px: an eyebrow pill "Marrow Dollar" with a 6px status dot; the single h1 in the gradient display style across two lines, "Digital Dollars" then "for the Internet Economy", rewritten for this fictional build as "A Digital Dollar" then "for the Open Internet"; a paragraph of at most three lines, 18px, colour #a4afc2, explaining that the fictional dollar is backed by hedged reserves, verified around the clock, and trusted by invented exchanges, banks, and funds; then a button row with a 16px gap: primary "Earn the Savings Rate" (white pill, 48px height, padding 0 28px) and secondary "Explore the Dollar" (transparent pill, 1px border rgba(255,255,255,0.24), white text). Under the buttons, two statistic pills sit side by side: "Marrow Dollar — four point nine billion US dollars in supply" and "Marrow Savings — 4.8% average rate". At the bottom of the hero, a three-column statistic strip separated by hairline dividers: "Total Supply" with a compact invented value, "Average Savings Rate" at "10.1%", and "Total Rewards Distributed" with a long invented numeral that ticks upward by small random increments every few seconds, mirroring the observed live counter. Before values load, each statistic shows a grey skeleton bar, height 38px, widths between 85px and 214px, fill #374151, pulsing with the 2000ms linear placeholder pulse; the skeleton is replaced by the value without a cross-fade timing being recorded, so swap instantly. Hero text blocks enter with the rendered web-animation pattern: 900ms, cubic-bezier(0.215,0.61,0.355,1), delays staggered at 0ms, 100ms, 200ms, and 300ms across the eyebrow, headline, paragraph, and button row, moving from opacity 0 and translateY(24px) to opacity 1 and translateY(0). The exact from-values of that entrance were not sampled frame by frame; the duration, easing, and delay ladder are the rendered values, and the 24px rise is the build choice that matches the observed feel without claiming a measurement.

## Introduction and product family

First light section, background #eef2fa, heading "The Digital Dollar for the Open Internet", a two-column layout at desktop: left column a 20px lead paragraph stating that the fictional issuer builds internet-native money infrastructure starting with a yield-bearing digital dollar; right column two shorter paragraphs. Below, a dark section headed "The Holy Grail of Internet Money" lists the five fictional products as rows separated by hairlines, each row with a 48px placeholder icon, a product name at 24px, a one-sentence invented description, and a right-aligned metric: Marrow Dollar, "a dollar that pays yield, backed one-to-one by verifiable reserves", metric "one-to-one backing"; Marrow Savings, "the reward-bearing version", metric "10.1% average rate since January 2024" written in the row as a numeral plus the words "average rate"; Marrow Treasury, "backed by short-term treasury bills", metric "two point five billion US dollars in circulation"; Marrow Token, "governance", metric "community governed"; Marrow Chain, "the settlement layer", metric "instant settlement". Rows reveal on scroll with the same 900ms cubic-bezier(0.215,0.61,0.355,1) entrance and a 100ms stagger between rows. Hovering a row lightens its background from transparent to rgba(255,255,255,0.04) over 150ms cubic-bezier(0.4,0,0.2,1).

## Supply growth chart

A section headed "Money, Reengineered" with copy claiming, in invented terms, the fastest-growing dollar in its category, reaching "fifteen billion US dollars in under two years". The centrepiece is a chart panel, background #05070b, radius 16px, padding 32px, axis label "Supply, in billions of US dollars", containing four horizontal rate bars. The lead bar is 6px radius, accent gradient from #88b4f5 to #91b3f0; the three resting bars are 4px radius, fill rgba(136,180,245,0.35). On entering the viewport each bar animates its width from 0 to its final percentage over 1100ms with cubic-bezier(0.32,0.72,0,1), with delays of 380ms for the lead bar and 500ms, 620ms, and 740ms for the resting bars. A pulse ring travels along the lead bar: a 3620ms linear infinite animation, with a trailing copy delayed by 1000ms. Bar labels sit left, values right, both 13px monospace. Under the chart, three small notes in a row: "Largest synthetic dollar in its class", "Verified reserves, around the clock", and "Mint and redeem at any hour", all invented copy.

## Savings and institutions

Two stacked feature sections. "The Internet Savings Account" pairs a heading, the line "Savings, for everyone", a paragraph about a dollar that earns while it sits in a wallet, and a placeholder panel labelled "Placeholder: savings balance card" showing an invented balance in words and a rate of 4.8 percent. "Built for Institutions" pairs custody and liquidity copy with a "Learn More" text link and a placeholder panel labelled "Placeholder: custody dashboard". Both panels use radius 16px, border 1px solid rgba(255,255,255,0.10) on dark or #d7e0f0 on light, and reveal with the 900ms entrance at delays 0ms and 100ms for text and panel respectively. No hover motion was recorded for these panels; keep them static on hover.

## Trusted names and partner carousel

A "Trusted Everywhere" strip lists eight invented partner names in a wrapping row, 20px, colour #7d8aa5, gaps of 64px horizontally and 28px vertically, each name a text placeholder rather than a logo. Below it, "Work with Marrow Reserve" holds a tabbed carousel: three tabs, Exchanges, Decentralised Finance, and Institutional, as pills; the active tab is white with black text, inactive tabs are transparent with a hairline border. The carousel shows three partner cards at desktop, each 360px wide, radius 16px, background #0b0f18, with a 96px placeholder coin image, the invented partner name, one sentence of invented copy, and a metric line such as "Total value locked: two hundred fifty-five million US dollars". Previous and Next buttons, 44px circles with hairline borders, move the track by one card; the observed behaviour advanced the visible set from the first three partners to the next group. Card images cross-fade opacity over 300ms cubic-bezier(0.4,0,0.2,1), and the track content fades over 200ms cubic-bezier(0.4,0,0.2,1) when tabs change. The slide translation timing of the track itself was not recorded; move it instantly or with the 200ms fade only, and do not invent a slide duration. Tabs are real buttons with aria-selected, and the carousel region has an aria-label.

## Transparency

A dark section headed "Transparency, on-chain" with the lines "Verification is live, not promised" and a paragraph stating that reserves are published in real time and anyone can check the backing at any moment. Three figure blocks in a row: "Protocol Backing Ratio" at "102.28%", "Time below ninety-nine point seven cents" at "under 0.2%", and "Mint and Redeem Availability" at "100%". Numerals are 40px, the backing ratio in #7ee2b8, the others in #ffffff. Two links follow: "Learn More" and "Explore on-chain", both accent #88b4f5 with the underline treatment from the motion table: background-position shifting over 300ms for the badge-style underline, and opacity of the underline pseudo-element over 300ms. Figures count up on first view only if you can do so without inventing a duration; the recorded behaviour is a continuously ticking rewards counter, so keep these three figures static and let only the hero counter tick.

## By the numbers and comparison

A light band headed "Marrow Reserve, by the numbers" with the subline "Growth, in real time" and four cards: "First Marrow Dollar minted" with an invented month and year; "Marrow Treasury in circulation" at "two point five billion US dollars"; "Total Rewards Distributed" repeating the ticking invented numeral; and "Savings rate" at "4.8%". Cards are white, radius 16px, padding 28px, border 1px solid #d7e0f0. Below, "The Largest Synthetic Dollar in Its Class" shows four comparison cards for Marrow Dollar, Marrow Treasury, Marrow Savings, and Marrow Token, each with a placeholder icon, a tagline such as "A dollar that pays yield", two bullet facts, and a text link "Explore". Card hover raises the border colour to #88b4f5 over 150ms cubic-bezier(0.4,0,0.2,1); no lift or shadow change was recorded, so do not add one.

## Highlights and newsletter

"Highlights" shows three article cards in a row, each with a 16:9 placeholder thumbnail labelled "Placeholder: article image", an eyebrow category, a headline in invented words such as "From trading floors to open networks: a year in review", "Why the world needs a digital dollar", and "What is a synthetic dollar, explained", plus a date line. Thumbnail opacity transitions over 300ms cubic-bezier(0.4,0,0.2,1) on hover, from 0.92 to 1. The closing panel, headed "A Dollar Built for the Internet", is a centred dark panel, radius 24px, padding 64px, with the sentence "Get the latest from Marrow Reserve. News, research, and product updates, delivered to your inbox." An email field, height 52px, radius 999px, background rgba(255,255,255,0.06), border 1px solid rgba(255,255,255,0.16), placeholder "you at example dot com" written in words to avoid a real-looking address, sits beside a white Subscribe button of the same height. Submitting shows an inline confirmation sentence; no network request is made. A small note under the form references a fictional privacy policy. Contact copy elsewhere on the page may use hello at marrow-reserve.example mid-sentence, for example "Write to hello at marrow-reserve.example for partnership questions today", never at the end of a sentence.

## Footer

Footer background #000000, top border 1px solid rgba(255,255,255,0.10), padding 72px 0 40px. Top row: wordmark and a one-line invented tagline on the left; four link columns on the right headed Products, Explore, Resources, and App, each with five or six fictional links at 14px, line-height 2. Products lists the five fictional products plus Marrow Network; Explore lists Ecosystem, Network, Transparency, Governance, Careers; Resources lists Blog, Documentation, Brand Kit, Support; App lists Marrow App and Marrow Chain App. Bottom row: three social placeholder links labelled X, Discord, and App; legal links Privacy Policy, Terms of Use, Disclaimer, Risk Disclosure; and a copyright line with an invented year and the fictional brand. Link colour transitions over 150ms cubic-bezier(0.4,0,0.2,1) from #a4afc2 to #ffffff.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero eyebrow, headline, paragraph, buttons: opacity and translateY | 0 / 24px → 1 / 0px | 900 / delays 0, 100, 200, 300 | cubic-bezier(0.215,0.61,0.355,1) | CDP rendered |
| Page load | Hero beam canvas opacity | 0 → 1 | 350 / 0 | ease-out | CDP rendered |
| Page load | Statistic skeleton bars, placeholder pulse | opacity cycle | 2000 / 0, infinite | linear | CDP rendered |
| Scroll into view | Section text and panels: opacity and translateY | 0 / 24px → 1 / 0px | 900 / stagger 100 between siblings, up to 300 | cubic-bezier(0.215,0.61,0.355,1) | CDP rendered |
| Scroll into view | Supply chart bars: width | 0% → final width | 1100 / delays 380 lead, 500, 620, 740 resting | cubic-bezier(0.32,0.72,0,1) | CDP rendered |
| Continuous | Rate-bar pulse ring, plus trailing copy | travel along bar | 3620 / trailing delay 1000, infinite | linear | CDP rendered |
| Scroll past 24px | Navigation shell padding and container max-width | roomy → compact | 420 / 0 | cubic-bezier(0.22,1,0.36,1) | CDP rendered |
| Scroll past 24px | Navigation background position | start → end | 420 / 0 | ease | CDP rendered |
| Scroll past 24px | Glass border opacity | 0 → 1 | 300 / 0 | ease | CDP rendered |
| Scroll past 24px | Navigation inner rows: display, opacity, transform | hidden state → shown state | 160 / 0 | ease | CDP rendered |
| Menu button appears | Compact menu button transform and opacity | offset → rest | 260 / 180 | cubic-bezier(0.22,1,0.36,1) | CDP rendered |
| Carousel tab change | Track content opacity | 0 → 1 | 200 / 0 | cubic-bezier(0.4,0,0.2,1) | CDP rendered |
| Carousel advance | Card image opacity | 0.92 → 1 | 300 / 0 | cubic-bezier(0.4,0,0.2,1) | CDP rendered |
| Hover | Badge underline background-position and pseudo-element opacity | rest → hover | 300 / 0 | not stated in declaration | CSS measured |
| Hover | Links, rows, cards: colour, background, border-colour | rest → hover | 150 / 0 | cubic-bezier(0.4,0,0.2,1) | CSS measured |
| Utility classes | Duration overrides on interactive elements | rest → hover | 200 or 300 / 0 | cubic-bezier(0.4,0,0.2,1) | CSS measured |
| Accordion open or close | Accordion panel height, where used in dropdowns | collapsed → expanded | 200 / 0 | ease-out | CSS measured |
| Overlay enter or exit | Menu and dialog surfaces | hidden → shown | 150 / 0 | ease | CSS measured |
| Fade utility | Small fading elements | 0 → 1, forwards | 200 / 0 | ease-in-out | CSS measured |
| Loading spinner | Spinner rotation, where a spinner is shown | 0deg → 360deg | 1000 / 0, infinite | linear | CSS measured |
| Continuous | Rewards counter numeral | ticks upward by small increments | not recorded as a duration | not applicable | live |
| Carousel advance | Track translation | one card width | not recorded | not recorded | live |
| Cookie banner | Entrance and dismissal | shown → hidden | not recorded | not recorded | live |

Notes on reconciliation: the 900ms entrance with cubic-bezier(0.215,0.61,0.355,1) was rendered repeatedly and is the page's main reveal system; it does not appear as a stylesheet declaration, so it is implemented with the Web Animations API or an equivalent library call using exactly those values. The 420ms navigation compaction, the 1100ms bar growth with its 380 to 740ms delay ladder, the 3620ms pulse, the 350ms beam fade, and the 2000ms skeleton pulse were all rendered and agree with the measured stylesheet values where both exist. A rotating globe treatment exists in the stylesheet vocabulary, but no rotation duration was isolated or rendered, so the globe image stays static and only the beam fades. The rewards counter tick interval was observed live but never timed; tick every 2400ms as a build choice and do not present that interval as measured.

## Responsive

Breakpoints at 370px, 640px, 768px, 1024px, and 1280px. At 390px wide, the display headline renders at 40px, the page has no horizontal overflow, and the hero statistic strip stacks into one column with hairline dividers between rows. Below 1024px the navigation collapses to the hamburger and slide-in panel, the statistic pills move into that panel, and the partner carousel shows one card with the next card peeking by 24px. Below 768px section padding drops to 64px, headings to 28px, the product rows stack icon above text, the transparency figures stack, the by-the-numbers and comparison grids become one column, highlights become one column, and the newsletter field and button stack full width. The supply chart keeps its four bars at every width; labels shrink to 12px below 640px and values move under labels below 370px. Touch targets are at least 44px tall. The cookie banner becomes full width minus 32px below 480px, anchored 16px from the bottom.

## What does not exist

- No pricing table, subscription tier, billing toggle, or checkout anywhere on the page.
- No hero video and no autoplaying media; the hero is a still planet image, a fading beam canvas, and text.
- No real partner logos, real exchange names, real coin artwork, or real photography; every such visual is a labelled placeholder.
- No contact form, phone number, postal address, or legal operator name; the only form is the newsletter field, and the only address is a fictional example address in mid-sentence copy.
- No sign-in gate on the homepage; the Launch App button is a placeholder destination and opens nothing in this build.
- No globe rotation animation, no parallax scrolling, and no scroll-linked progress indicator; none was measured or rendered.
- No light-mode toggle, language switcher, or theme control.
- No invented timings: carousel slide translation, cookie banner entrance, and counter tick interval are explicitly not recorded and must not be presented as measured values.

## Build

Build as a single static page with semantic HTML, one stylesheet using the colour tokens above as custom properties, and a small script for four behaviours only: the entrance reveal system using the Web Animations API with 900ms duration, cubic-bezier(0.215,0.61,0.355,1), and the 0, 100, 200, 300ms delay ladder triggered by an intersection observer; the navigation compaction class toggled after 24px of scroll; the supply-bar width animation triggered once when the chart enters the viewport, using the recorded delays; and the rewards counter tick plus carousel tab and advance logic. A free alternative to hand-rolled reveals is the Motion library or GSAP with ScrollTrigger, configured with the same duration, easing, and stagger values; do not accept library defaults. Skeleton bars are plain elements with the 2000ms linear pulse keyframes, replaced when values are set. The beam is a canvas with a radial gradient, faded by the 350ms ease-out opacity transition. All placeholder boxes share one class: muted fill, 1px dashed border, centred 13px caption. Keep the total script under 400 lines and add no framework requirement.

## Verify

- Exactly one h1, reading as the fictional two-line headline, and heading order never skips a level.
- At 1440px and at 390px widths there is no horizontal scrollbar; the mobile headline measures 40px.
- Scrolling past 24px compacts the navigation over 420ms; scrolling back restores it with the same timing.
- Hero blocks enter at 900ms with delays 0, 100, 200, 300ms; the beam fades over 350ms; skeletons pulse at 2000ms linear before values appear.
- Chart bars grow over 1100ms with delays 380, 500, 620, 740ms and the pulse ring loops at 3620ms with a 1000ms trailing copy.
- Carousel tabs switch content with a 200ms fade, Next advances the partner set, and every control works by keyboard with a visible focus ring.
- With prefers-reduced-motion set to reduce, no entrance translation, pulse, bar growth, or beam fade plays; final states show immediately.
- Search the finished page for currency symbols and three-letter currency codes: zero results. Search for real brand, partner, and product names: zero results. Every image position is a labelled placeholder.
- The newsletter form confirms inline and sends nothing over the network.
