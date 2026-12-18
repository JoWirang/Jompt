# Ledgerly Digital — Market Charting and Data Platform Homepage + Pricing (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the Ledgerly Digital homepage and its /pricing/ page (ledgerlydigital.example) as a 1:1 replica of the live observation: copy, order, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
One long, dark homepage (Cyber Monday promo banner, sticky navigation, promo hero with a live countdown, market sections, footer) plus a second in-file view for /pricing/. Observed live on 28 Nov 2026, desktop: homepage loaded twice, full scroll (~15 viewports) to the footer, two hovers, one reload, second page /pricing/. Text comes only from screenshots.

## Rules
- Copy every string verbatim from §3–§11; keep truncated items truncated (e.g. "LOOK FIRST / THEN LEAP.").
- Market figures are a snapshot: show them exactly as listed; they did not change between screenshots. Do not animate prices.
- The countdown is the only verified motion: a real JS clock that starts at "04 days 20 hours 02 mins 15 secs" and ticks every 1 second.
- There is no `<h1>` in the source HTML. Use non-heading elements for the hero title and the pricing title.
- Charts, author photos and broker logos are replaced by labelled placeholders; no real imagery.
- No cookie banner, modal, popup or chat widget was seen; add none.
- No stand-in values exist besides the fictional brand and fictional tickers/providers.
- No external fonts, images, scripts, video or audio. Generic font stacks only.

---

# Replica Specification

## §1 Identity
- Name: Ledgerly Digital (ledgerlydigital.example). Charting and market-data platform (stocks, crypto, forex, futures, indices). English. No login or age gate.
- Colours (screen): near-black background; large bold white headings; blue-to-green gradient button; small green rising and red falling numbers; pale grey secondary text; white cards/panels in market sections.
- Colours (terminal hex, frequent): `#fff`, `#000`, `#2962ff` blue, `#62ffd0` mint, `#03e6fe` cyan, `#7c4dff` violet, `#be6dff`, `#c7fd34` lime, `#ff2e3e` / `#e4494c` red, `#ff9800` orange, `#e1e7f5`.
- Typography: system sans-serif body; a semibold geometric display face for headings (use a generic sans stack). Market numbers bold. Common sizes 14/16/12px; large display 56–80px.
- Radius: 4px, 6px, 16px dominant; 50% for avatars/dots. Breakpoints (terminal): 768, 1024, 1280, 1440px.

## §2 Structure (top to bottom)
(1) Cyber Monday banner; (2) navigation; (3) Cyber Monday hero; (4) "Market summary"; (5) "Community ideas"; (6) "Most popular indicators"; (7) "Stocks"; (8) "Crypto"; (9) "Futures"; (10) "Forex"; (11) "Economy"; (12) "Trade with a trusted broker"; (13) footer. Single column, stacked sections; header stays sticky while scrolling.

## §3 Banner and navigation
- Banner: "Cyber Monday" / "Up to 80% OFF".
- Nav: "Ledgerly Digital" logo left, "Search (Ctrl+K)" field, "Products", "Community", "Markets", "Brokers", "More", language "EN".
- "Markets" hover opens a white dropdown panel: "Entire world", "Countries", "News", "ASSETS", "Indices", "Stocks", "Crypto", "Futures", "Forex", "Fixed income", "ETFs", "Economy".

## §4 Hero
Text on one side, visual on the other; countdown below the text.
"Cyber Monday" / "The greatest deal of the year is in its final orbit." / "Secure this offer before it's gone." / "Up to 80% off" / "+1 free month" / "Sale ends in" / countdown (observed "04 days 20 hours 09 mins", then "04 days 20 hours 02 mins", then "04 days 20 hours 02 mins 15 secs") / button "Explore offers" (blue-to-green gradient).

## §5 Market summary
"Market summary"; tabs "All", "US", "Indices", "Stocks", "Crypto", "Futures", "Forex", "Fixed income", "ETFs", "Economy", "Market highlights". Symbol cards in a grid: "US500 Benchmark 500 Index 6,849.23 +2.17 +0.03%", "TECH100 25,770.87 +68.17 +0.27%", "IND30 47,780.52", "JPN225 49,359.7", "HKG50 26,418.0", "GER40 23,834.3", "UK100 9,698.6", "EURUSD 1.15971", "BTCUSD 90,741", "ETHUSD 3,012.7", "XAUUSD 4,191.66", "WTI 58.27", "XAGUSD 53.905", "NATGAS 4.92", "Coffee 364.00" (some figures cut at card edges; show as seen).

## §6 Community ideas
"Community ideas", "Trade ideas", "See all ideas", "Educational ideas", "See all ideas", "Top authors", "Trade ideas", "Top stories", "Editors' picks", "See all stories". Visible idea: "In the beginning was the Word, and the Word was with God, and the Word was God.", "John 1:1", "$BTC XME Bitcoin", "Ethereum / U.S. Dollar, 1D, COINVAULT", "1D 4h COINVAULT" (partly cut).

## §7 Most popular indicators
"Most popular indicators": "200-day Moving Average", "Volume Profile Visible Range", "Volume Profile", "EMA Crossover", "Supertrend", "MACD", "Bollinger Bands", "Relative Strength Index", "Moving Average Convergence Divergence", "Alligator".

## §8 Stocks, Crypto, Futures, Forex, Economy, Brokers
- Stocks: "Most active", "Most Traded", "Most gainers", "Most losers", "All time highs", "High dividends", "Recently traded", "Top gainers"; rows "GPXN 191.55 +0.75%", "PIPP", "ELCR", "RVRS", "WNDW", "SOCL", "SRCH", "CHPS", "DTAL", "SLCN" (other values cut).
- Crypto: "Bitcoin / U.S. Dollar", "Ethereum / U.S. Dollar", "BTCUSD 90,741", "ETHUSD 3,012.7", "XRPUSD 2.1694", "SOLUSD 136.28", "BNXUSD 890.8", "DOGEUSD 0.14475", "ADAUSD 0.4493".
- "Futures", "Forex", "Economy", "Trade with a trusted broker", "Compare brokers", "See all brokers", "FX:EURUSD Euro / U.S. Dollar", "FXHOUSE:EURUSD", "GBPUSD", "USDJPY", "AUDUSD" (cut).

## §9 Footer
"LOOK FIRST / THEN LEAP." (cut), "MADE BY HUMANS", "MORE THAN A PRODUCT", columns "SCREENERS", "HEATMAPS", "CALENDARS", "MORE PRODUCTS", "APPS", "TOOLS & SUBSCRIPTIONS", "TRADING", "SPECIAL OFFERS", "ABOUT COMPANY", "MERCH", "POLICIES & SECURITY", "COMMUNITY", "IDEAS", "LEDGER SCRIPT", "BUSINESS SOLUTIONS", "GROWTH OPPORTUNITIES"; "© 2026 Ledgerly Digital, Inc.", "Select market data provided by Polar Data Services", "Select reference data provided by FactGrid."

## §10 Second page — /pricing/
Same header and Cyber Monday hero as the homepage, built as a second view in the same file. "Plans for every level of ambition"; toggle "Monthly" / "Annually SAVE UP TO 17%". Four plans, each with "Start now" and a "Charts" feature list:
- "Essential" "$12.95" "/mo billed annually" "Save $24 a year" — "2 charts per tab"
- "Plus" "$29.95" "/mo billed annually" "Save $60 a year" — "4 charts per tab"
- "Premium" "$59.95" "/mo billed annually" "Save $120 a year" — "8 charts per tab"
- "Ultimate" "$199.95" "/mo billed annually" "Save $480 a year" — "16 charts per tab"
Shared features: "Unlimited drawings", "Custom intervals: minutes, hours, days, weeks, months", "Bar replay".
Further down: "Enterprise plans", "Need 100+ subscriptions? Get in touch to find the best option for your business.", "Contact sales", "Global markets in your hand", "Compare plans", "Frequently asked questions", "Gift a subscription", "Become an educational partner", "Discover what's possible".

## §8A Motion Table
Verified: 1. Pending: 4.

| # | Trigger | Element | Behaviour | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / time | "Sale ends in" countdown | Seconds tick down (09 mins → 02 mins 15 secs across loads) | Verified (JS `setTimeout` every 1000 ms) | 1 second |
| 2 | Hover | "Markets" nav item | White dropdown panel opens; no slide/fade seen | Pending | not recorded |
| 3 | Hover | "Explore offers" | No visible colour/shape change | Pending | not recorded |
| 4 | Scroll | Header | Stays at top (sticky); not motion | Pending | not recorded |
| 5 | Load / scroll | Market figures | No change between screenshots | Pending | not recorded |

Terminal-only (not observed, not used): button transitions `.35s ease`; `beam-spin 7s linear infinite`; `tooltip-wizard-pulse 1.6s`; `ld-button-loader .96s`; `assistant-shimmer-run 3s`; `fadeIn .7s` + `bubble 2s`. A 10-second `setInterval` in the HTML is telemetry, not the countdown.

## Responsive
Only desktop was checked. Keep the replica readable on narrow widths (wrap nav, stack hero and grids, scroll tab rows horizontally) without inventing content.

## What Does Not Exist
No `<h1>`; no cookie banner, modal, popup or chat widget; no real charts, author photos or broker logos; no text outside §3–§10; no form submissions.

## Build
One self-contained `index.html` with inline CSS and JS: homepage plus a /pricing/ view switched in-page (hash routing). Live countdown starting at 4 days 20 hours 2 minutes 15 seconds with a 1-second tick (the clock keeps counting under reduced motion; only decorative motion stops). Hover/focus dropdown for "Markets". Sticky header. Labelled placeholders for charts. No external requests, fonts, images, video or audio.

## Verify
Check section order, verbatim copy, truncations, snapshot figures, the countdown ticking every second, the Markets dropdown, the sticky header, no `<h1>`, and the pricing view with four plans and the lower-page headings. Report differences as: No. | Page | Element | Source | Build | Needs fixing?
