---
title: VaultPocket Wallet
sourceUrl: https://metamask.io/
siteType: Finance
author: tole
tags: wallet, trading, fintech, landing page, self-custody
---

# VaultPocket Wallet

## Role

You are a senior front-end engineer and product designer building a single, polished marketing homepage for a fictional self-custodial digital-asset wallet called VaultPocket. Work from this specification alone. Every brand, person, product, partner, statistic, price, reward rate, and line of copy below is invented for the replica; do not substitute real companies, real coins, real networks, real app stores, or real endorsements. Where photography, phone screenshots, charts, avatars, or logos would normally appear, use clearly labelled placeholder boxes with descriptive captions inside them, never external image URLs.

## Goal

Recreate the feeling of a confident, consumer-grade finance homepage that sells one idea in layers: trade anything, earn while you wait, spend in daily life, and stay in control of your own keys. The page must read top to bottom as a story — a compact header with three mega-dropdowns, an oversized hero, a social-trading band, a four-card marketplace grid, an earn-and-spend trio, a pro-trading showcase, a security and proof section, a download call to action, and a dense link footer. It should feel bright, rounded, springy, and unmistakably app-like rather than like a bank brochure. A visitor should understand the offer within the first viewport and still find new reasons to download at every scroll depth.

## Rules

- Build one self-contained page; no routing, no real wallet connection, no real prices, no network calls, and no sign-up form that collects anything.
- All copy, names, figures, and partners are fictional as written here. Do not add real brand names anywhere.
- Media is labelled placeholder boxes only: phone mockups, chart panels, avatar stacks, card artwork, QR-style square, and store badges are drawn with CSS shapes and captions.
- Do not build any cookie, consent, privacy, or marketing-popup banner, dialog, or toggle. Nothing of that kind exists in the replica.
- Buttons and links are inert anchors pointing to `#` or to in-page section ids, except the contact address `hello@vaultpocket.example`, which is the only email allowed.
- Respect `prefers-reduced-motion`: when it is set, collapse the motion token described in §8A to zero so reveals appear instantly and the ticker stops.
- Keep the layout usable with keyboard only: visible focus rings, dropdowns that open on focus as well as hover, and a hamburger that toggles a real menu panel.
- Never invent additional measured values. Motion timings come only from the §8A table; anything marked not recorded stays unspecified in code comments and behaviour.

# Replica Specification

## §1 Palette and type

Use only these measured colours as hex values; everything else is described in words and derived by tinting or shading them, or by using plain white and near-black neutrals named in words:

- Signal orange `#fa4b00` — primary call-to-action fills, the logo mark accent, small "NEW" pills, and hover underlines. This is the brand colour; use it sparingly so it always means "act here".
- Ink slate `#393d46` — body text, footer text, and secondary headings on light backgrounds.
- Sky blue `#639af9` — links, chart lines, focus rings, and the blue family of section washes.
- Lime `#b9f302` — earn and rewards highlights, positive deltas, and one card family background tint.
- Orchid purple `#c66ef5` — predictions and social accents, avatar rings, and a second card family tint.
- Mist grey `#f5f5f5` — page section backgrounds, card surfaces on white, and input-like placeholder fills.
- Deep teal `#013330` — the dark security band background and dark card surfaces, with white text on top.

Supporting tints are pale washes of the blue, lime, purple, and orange above, mixed toward white; borders are a light neutral grey described in words. Card families each own one accent — orange for leveraged trades, purple for predictions, blue for tokenised assets, teal for swaps — so colour itself becomes wayfinding.

Typography is by character, not by named font. Headlines use a geometric-humanist sans with slightly condensed, confident letterforms, tight line-height around 1.0–1.1, and tight letter-spacing at display sizes; the hero headline is very large, roughly clamp-sized from about 44px on phones to about 84px on desktop, set in two short lines. Body copy uses a clean neutral sans at 16–18px with generous 1.5 line-height. Eyebrows, pills, ticker items, and stat labels use a mono-spaced character — uppercase, small, letterspaced — to give the page its trading-terminal flavour. Buttons are semibold sans, sentence case, never uppercase. Numbers in stats and ticker items use tabular figures so columns do not jitter.

Shape language: large corner radii everywhere (cards around 24–32px, pills fully rounded, phone placeholders around 36px), soft layered shadows, and generous white space. Nothing is sharp-cornered except the QR-style placeholder square and chart gridlines.

## §2 Header and mega-dropdowns

A slim top bar sits above the main header row, holding a short announcement line on the left ("VaultPocket Rewards are live — earn on every trade") and a language selector labelled "English" on the right. The main header is sticky, white and slightly translucent with a blur, containing: a logo lockup on the left (a rounded-square placeholder mark in signal orange with a white geometric "V" cut, plus the wordmark "VaultPocket" in ink slate); centre navigation with three dropdown triggers labelled "Trade", "Money", and "Build"; and on the right a secondary "Log in" text link and a primary orange pill button "Get VaultPocket". A hamburger button sits at the far right on smaller widths and also remains available at desktop width as the last element, opening a full menu panel.

Each dropdown is a wide white mega-panel with rounded corners and a soft shadow, organised as a left column of large feature rows (icon placeholder square, bold title, one-line description) and a right rail of smaller links grouped under small mono headings. Content, all fictional:

- Trade: "Swap — exchange any token safely", "Perps — long or short with up to 40x leverage", "Tokenised assets — stocks and funds, on-chain", "Predict — forecast real-world outcomes". Right rail: "Explore more", "Platforms", "Referrals", "Transaction Shield", "Earn", "Agent Wallet"; then "Learn": "Guides", "Blog", "Support", "Community".
- Money: "Buy — turn cash into crypto", "Vault USD — earn and spend a stable balance", "Card — spend crypto for daily purchases". Right rail mirrors Trade with "Rewards" added.
- Build: "Connect — integrate VaultPocket", "Dashboard — manage API keys", "Smart Accounts Kit — walletless apps", "Embedded Wallets — on-chain experiences". Right rail: "Docs", "Web3 Services", "Community Calls", "Code hosting", "Blog", "Careers".

Small orange "NEW" pills appear beside Predict, Card, and Agent Wallet. Dropdown rows lift and their background warms on hover; the trigger chevron rotates. Only one panel is open at a time; Escape closes it and returns focus to the trigger.

## §3 Hero

The hero is a two-column layout on desktop, text left and visual right, over a white background with a very pale blue-to-lime wash bleeding in from the top-right corner. Above the headline, a small mono eyebrow reads "Trade any token on every major network". The headline, in two lines, is "Trade smarter." then "Earn more." The supporting paragraph reads: "The self-custodial crypto app where your money is always working while you trade, send, and spend." Two pill buttons follow: primary orange "Get VaultPocket" and secondary outlined "Start trading". Under the buttons, a row of three trust ticks with small check placeholders: "Self-custody by default", "Free on mobile and web", "24/7 human support".

The right visual is a large labelled placeholder composition: a tilted phone placeholder showing a fictional balance card ("Total balance — 12,480.00 VUSD", a rising sky-blue chart line, and rows for three invented assets "Aurum Token AUR", "Northwind Coin NWN", "Petal Stable PTL" with lime positive deltas), floating smaller cards for "Swap confirmed" and "+4.2% this week", and a soft orange glow behind. The phone is a CSS-drawn rounded rectangle with a caption strip reading "Placeholder — app home screen". Nothing here is a real screenshot.

Directly beneath the hero, a full-width ticker band on mist grey scrolls fictional market items in mono type — asset code, price, and coloured delta — separated by dot dividers, moving continuously and pausing on hover. Items are invented, for example "AUR 3,214.10 +2.4%", "NWN 184.55 −0.8%", "PTL 1.00 +0.0%", "ORB 92.31 +5.1%", "KITE 0.482 +1.9%", repeated to fill the loop seamlessly in both directions on two rows if space allows, the second row running in reverse.

## §4 Social trading band

A rounded, deep-teal section panel inset from the page edges, with white text. Eyebrow: "Social". Heading: "Trading is more fun with friends". Copy: "Track top traders in real time and copy their moves in two taps. Earn rewards when others copy you. Now live on perps and swaps." A lime pill button reads "Start trading now". The visual side is a placeholder stack of trader cards: avatar placeholder circles with initials (invented people "Mara V.", "Devon K.", "Priya S.", "Tomás R."), fictional handles such as "@mara.trades", a 30-day return figure in lime, follower counts, and a "Copy" pill on each card. Cards overlap slightly and fan out on hover. A caption under the stack reads "Placeholder — trader leaderboard". No real person, handle, or return is implied; a footnote line in small type states "Illustrative figures. Copying involves risk."

## §5 Marketplace grid — millions of ways to trade

White background. Heading: "Millions of ways to trade". Intro line: "Every digital asset lives here on 700+ supported networks. Earn continuously between moves with a Money Account. Availability varies by region." Below, a four-card grid (2×2 on tablet, one column on phones), each card a pale tint of its accent with a large placeholder visual area on top, title, one-line description, a text link with an arrow, and a small "Powered by" line naming a fictional partner:

- Perps (orange tint): "Long or short 310+ assets with up to 40x leverage." Link "Explore perps". Partner "NorthPeak Markets".
- Predictions (purple tint): "Forecast the outcome of sports, politics, tech, and cultural events." Link "Explore predictions". Partner "Forecastly".
- Tokenised stocks (blue tint): "Invest in 1,000+ tokenised assets, commodities, funds, and more." Link "Explore tokenised assets". Partner "Meridian Global".
- Swaps (teal tint): "Trade 100,000+ assets across every major network." Link "Explore tokens". Partner "VaultPocket Routing".

Placeholder visuals are simple CSS compositions: a candlestick cluster for Perps, percentage bars for Predictions, a rising area chart for Tokenised stocks, and two overlapping token circles with a swap arrow for Swaps, each captioned "Placeholder". Cards rise slightly and their arrow slides on hover.

## §6 Earn, card, and rewards trio

Mist-grey background. Heading: "Earn on everything you do". Three tall cards in a row, each with a big display figure, title, copy, and pill link:

- "Up to 6% APY*" — "Earn on your stablecoins continuously between trades with Money Account." Link "Get your Money Account". Lime accent, placeholder visual of a balance card with a sprouting coin stack.
- "1% back on purchases" — "Use your VaultPocket Card anywhere cards are accepted and earn more." Link "Get your card". Orange accent, placeholder visual of a tilted payment card in deep teal with an orange chip square and the wordmark.
- "Rewards for trading activity" — "Receive rewards when you trade or when someone copies your trade." Link "Get rewarded". Purple accent, placeholder visual of stacked reward tokens with a star.

Under the trio, a small-print footnote: "*APY is variable and not guaranteed, available through January 2027 at the illustrated rate and up to 4% afterward. The card is provided by third-party regulated partners. Availability varies by region." All figures are illustrative fiction.

## §7 Pro trading showcase

A dark, near-black panel with white text and sky-blue chart accents, giving the page its one "terminal" moment. Eyebrow: "VaultPocket Pro". Heading: "Pro trading at your fingertips". Copy: "In-depth charts, order books, limit orders, and advanced order types. Built for fast execution, one tap away." A white pill button "Open VaultPocket Pro". The visual is a wide labelled placeholder of a trading screen: candlestick chart area with gridlines, an order-book column of mono rows in lime and orange, and a buy/sell toggle. Caption: "Placeholder — pro trading screen". Beneath, three stat columns separated by hairlines: "9 pro order types — Limit, Stop, Chase, Scale, TWAP and more"; "310+ markets — tokens, perps, stocks, FX, commodities"; "24/7 markets open, humans on call". Stats count or fade in as they enter the viewport, per §8A.

## §8 Security, proof, and download

Security section on white. Heading: "Security obsessed, on your behalf". Intro: "Over ten years in, millions of downloads across 190 countries, and you are still the only one who controls your money." Three feature cards with icon placeholders: "Complete self-custody — keep total control of your money and the keys to access it"; "Transaction Shield — eligible transactions protected up to 10,000 VUSD per month for a 9.99 VUSD monthly fee, with real-time scam flags"; "24/7 human support — expert help in 134 languages exactly when you need it". Below, a proof strip of four stat blocks: "4.7 ★ App rating · 77k reviews" (labelled as a fictional store rating placeholder, with two generic store-badge placeholder boxes that carry no real store name), "120M+ downloads worldwide", "#1 most secure wallet, independently rated", "30B+ in assets moved, 10 years running". Every figure is invented for the replica.

Download call to action: a large rounded orange-to-lime gradient panel. Heading: "Where your money lives". Copy: "Trade, earn, and spend from one self-custodial app. Free on mobile and web." With two dark pill placeholder badges captioned "Placeholder — mobile store badge" and a QR-style placeholder square captioned "Scan to get VaultPocket". A primary dark pill button reads "Get VaultPocket today". Under the panel, a legal small-print paragraph: "Disclaimer: Money Account is not a bank account, savings account, or insured deposit product. APY is variable and not guaranteed. Availability varies by region. Terms apply." Contact line: "Questions? hello@vaultpocket.example".

Footer: a dense multi-column link area on white with hairline top border. Columns: "Trade" (Swap, Predict, Perps, Tokenised assets, each with NEW pills where §2 had them), "Money" (Buy, Card, Vault USD, Earn), "Build" (Docs, Dashboard, Smart Accounts Kit, Embedded Wallets, Connect, Web3 Services), "Get VaultPocket" (Transaction Shield, Agent Wallet, Security, Support, Careers, Contact), "Explore prices" (six fictional asset price links), "Explore conversions" (six fictional conversion links), "Explore guides" (six fictional guide links), and "Explore content" (wallet and card guide links). A bottom row carries the logo mark, "English" language selector, and text links "Privacy Policy", "Terms of Use", "Sitemap", "Accessibility", plus "© 2026 VaultPocket Labs (fictional)". All footer links are inert `#` anchors.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. A single motion token scales most timings: the base speed is 550ms, and several durations below are exact multiples or fractions of it. The signature easing is a spring-like overshoot curve, `cubic-bezier(0.4, 1.35, 0.5, 0.97)`, used for buttons, dropdown items, and card hovers. Long reveals use `cubic-bezier(0.19, 1, 0.22, 1)`. Fade-ins use `cubic-bezier(0.215, 0.61, 0.355, 1)`. Header build-up uses `cubic-bezier(0.58, 0.02, 0.03, 0.98)`. Small colour and background changes use `cubic-bezier(0.39, 0.575, 0.565, 1)`. When reduced motion is preferred, the motion token collapses to 0 and these become instant.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Header bar and announcement bar | Build-up: slide/fade into place, forwards fill, 634ms delay | 1235ms | cubic-bezier(0.58, 0.02, 0.03, 0.98) | Rendered, both viewports |
| Page load | Hero headline lines | Masked line reveal, one line at a time | 650ms per line | linear | Measured stylesheet |
| Page load | Hero supporting block | Rise from below with fade, delays of 600ms and 800ms | 1100ms | cubic-bezier(0.4, 1.35, 0.5, 0.97) | Measured stylesheet |
| Hover / focus | Primary and secondary buttons | Inner label layer and hover layer cross-slide (transform) | 500ms | cubic-bezier(0.4, 1.35, 0.5, 0.97) | Rendered, both viewports |
| Hover / focus | Button hover layer | Opacity fade, sometimes with 75ms delay | 250ms | cubic-bezier(0.4, 1.35, 0.5, 0.97) | Rendered, both viewports |
| Hover | Card and link pseudo-element wash | Transform sweep | 550ms | cubic-bezier(0.4, 1.35, 0.5, 0.97) | Rendered, both viewports |
| Hover | Card and link pseudo-element wash | Opacity companion fade | 275ms | cubic-bezier(0.4, 1.35, 0.5, 0.97) | Rendered, both viewports |
| Open dropdown | Dropdown nav items and headings | Transform settle into panel | 950ms | cubic-bezier(0.4, 1.35, 0.5, 0.97) | Rendered, desktop |
| Open dropdown | Dropdown panel background | Background-colour and opacity change | 150ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Rendered, desktop |
| Toggle hamburger | Hamburger icon gaps | Column-gap and row-gap morph | 250ms | not recorded | Rendered, desktop |
| Scroll into view | Section headings, cards, media blocks | Rise with transform, staggered by index (delays 0/80/100/160/200/240ms observed) | 1200ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered, both viewports |
| Scroll into view | Card and stat opacity companion | Fade in | 800ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered, both viewports |
| Scroll into view | Pro showcase visual | Longer transform reveal, 200ms delay | 1400ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered, both viewports |
| Scroll into view | Security card icons | Transform pop, delays around 350–550ms | 800ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered, mobile |
| Continuous | Market ticker track | Infinite linear scroll, second row reversed; pauses on hover | 60000ms per loop | linear | Rendered, both viewports |
| Page load / scroll | Ticker band | Fade in | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered, both viewports |
| Hover | Heading anchor links | Opacity fade | 200ms | ease | Rendered, both viewports |
| Hover | Nav trigger background | Background-colour shift | about 229ms | ease-out | Rendered, desktop |
| Continuous | Shimmering placeholder highlight | Infinite shimmer sweep | 3100ms | linear | Measured stylesheet |
| Open modal (if built) | Dialog overlay | Fade in | 250ms | ease | Measured stylesheet |
| Open modal (if built) | Dialog sheet | Slide up | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet |
| Any | Loader or spinner behaviour | — | not recorded | not recorded | Not observed; do not build one |

Rules for implementation: reveals fire once when an element first enters the viewport, using an intersection observer, and elements start slightly translated down and transparent only when JavaScript is present, so no-JS visitors see full content. The ticker duplicates its item list exactly twice for a seamless loop and must not cause horizontal page scroll. Button hover layers are two stacked label copies translating vertically; the accessible name stays single. Dropdown item motion runs on open only, not on close. No animation may move layout for surrounding content; transform and opacity only, apart from the hamburger gap morph and background-colour shifts listed above.

## Responsive

Breakpoints follow the measured stylesheet: 768px and 1025px are the two main steps, with an extra wide step at 1440px for max-width padding. Desktop capture was 1440×900 and mobile capture was 390×844; both rendered fully, with the mobile page substantially taller, so the stacked behaviour below is verified in structure, while exact intermediate tablet widths were not separately captured and should be treated as interpolation between the two.

- At or above 1025px: hero two columns, marketplace grid 2×2 widening to four-across only if space truly allows, earn trio three across, security cards three across, footer columns in a wide grid, mega-dropdowns at full panel width.
- Between 768px and 1024px: hero stacks with visual below text, marketplace and security grids go two across, earn trio wraps to one wide card plus two, centre navigation hides behind the hamburger, dropdown content becomes accordion rows inside the menu panel.
- Below 768px: single column throughout, headline at its clamp minimum, buttons full-width stacked, ticker continues at the same loop duration, trader cards stack with slight overlap, pro stats stack with hairline dividers, footer columns collapse to two then one, and the announcement bar truncates to the rewards line only.
- Touch targets stay at least 44px tall; hover-only effects (card lift, arrow slide, ticker pause) must have tap and focus equivalents that do not hide content.

## What does not exist

- No real wallet connection, account creation, login, or transaction flow; every call to action is inert.
- No live prices, charts, or market data; ticker and chart placeholders are static fiction, animated only as described.
- No cookie, consent, privacy-preference, or marketing popup of any kind.
- No real app-store badges, QR code, partner logos, coin logos, or photography; all are labelled CSS placeholders.
- No blog, support centre, careers, or docs pages; footer and dropdown links point nowhere.
- No loader, splash screen, or spinner; the page is usable immediately, and any such timing is not recorded.
- No dark-mode toggle; the dark pro and social panels are fixed design moments on a light page.
- No language switching behaviour; the "English" selector is decorative.
- No search, no price calculator, and no conversion tool, despite footer link labels suggesting them.

## Build

Build a single static page with semantic landmarks: header with nav, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette colours, the 550ms motion token, and the named easings from §8A, so reduced-motion handling is a one-line token change. Implement dropdowns with buttons controlling panels via `aria-expanded`, opening on hover with a short intent delay on pointer devices and on click or focus everywhere; only one panel open at a time; Escape and outside-click close. Implement the hamburger menu as a full-width panel containing the same three groups as accordions plus the login and download actions. Use an intersection observer to add a revealed class once per element, with per-item stagger delays matching the observed 80–240ms steps. Build the ticker as two identical lists inside an overflow-hidden track animated by transform, pausing on hover and focus-within, and stopping entirely under reduced motion. Placeholder media are divs with role="img" and an aria-label repeating their caption, drawn with gradients, borders, and simple shapes in the palette colours. Keep all fictional figures exactly as written; do not "correct" them toward reality. Total page weight should stay light: system font stacks matching the character description, no external assets at all.

## Verify

- Open the page at 1440×900 and 390×844: hero, ticker, social band, marketplace grid, earn trio, pro showcase, security, download panel, and footer all appear in order, with no horizontal scroll at either size.
- Tab through the header: logo, three dropdown triggers, login, download, hamburger — each shows a visible focus ring, and Enter or Space opens its panel; Escape closes and refocuses the trigger.
- Hover each primary button: the label layer slides in 500ms with the spring easing and the hover layer fades in 250ms; no layout shift occurs.
- Scroll slowly through the page: headings and cards rise over 1200ms with staggered delays, opacity companions fade over 800ms, and nothing re-animates on scroll back up.
- Watch the ticker for one full loop: it moves continuously, pauses on hover, and the seam between duplicated lists is invisible.
- Enable reduced motion in the operating system or browser: reveals are instant, the ticker is static, and all content remains visible.
- Search the built page text for any real brand, coin, network, store, or partner name: there must be none; the only email present is hello@vaultpocket.example, and no consent or cookie UI exists anywhere.
- Check every placeholder carries a visible caption and an aria-label, every image-like element is CSS-drawn, and the page makes zero network requests beyond its own file.
