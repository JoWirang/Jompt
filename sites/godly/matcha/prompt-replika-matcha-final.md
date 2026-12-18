# Velora Co — DEX Aggregator App (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, white Web3 trading interfaces: black pill buttons, light grey panels, green up-numbers and a compact swap widget.

## Goal
Build a 1:1 replica of the Velora Co homepage (fictional DEX aggregator "by Hexa", veloraco.example) as one `index.html`: header, hero with an ETH token panel and a swap widget, three feature cards, footer, the "RWA Ecosystem Week" promo and a green chat button. Swap Tokens, About, Blog and the 404 page are documented in the spec file. English copy verbatim.

## Rules
- Copy text verbatim; truncated text keeps its cut and is marked "[not fully recorded]".
- Prices are a snapshot and must not be live: ETH "$1,684.84", "+1.68%". Show the note "live prices change — snapshot at observation time" under the panel.
- White background, near-black text, black pill buttons, light grey panels, thin grey dividers, green for rising numbers and the chat button. Grotesque sans stack, medium-bold headings, never extra-bold.
- "Connect EVM wallet" does not connect; a click shows "wallet connection not available in replica". No real wallet code.
- The chart is a static inline SVG line. No `<video>`, no loader, no cookie banner. The promo can be dismissed.

---

# Replica Specification

## §1 Identity
Title "Velora Co | DEX aggregator by Hexa". English. Light theme. Desktop 1919×998 observed.

## §2 Header
Logo "Velora Co" ("Go to homepage"); "Trade", "Profile", search "Search tokens" (⌘K /), black pill "Connect Wallet", "•••" ("Additional Options").

## §3 Hero
H1 "Swap any token in seconds".
- ETH panel (left): "Ethereum / ETH", "Liquidity score: 9", "$1,684.84", "+1.68%", "Market cap $206.22B", "24h Volume $13.35B", "Holders 3.3M", "Age 11y", axis "$1,600.00–$1,720.00", time labels "12:00 PM … Nov 26 … 8:00 AM", controls "Line chart / Candlestick chart", "Price / MCap", "1H 1D 1W 1M 1Y All" (1D selected), "Switch to USDC".
- Swap widget (right): tabs "Swap" (selected) / "Limit" / "Advanced"; "From Ethereum / USDC", "50%", "Max", "Sell Amount" 0.0 / "$0.00"; "To Ethereum / ETH", "Buy Amount" 0.0 / "$0.00"; button "Connect EVM wallet".

## §4 Three cards
"Every DEX, Every Launchpad" — "No matter where the liquidity is: an AMM, propAMM, RFQ, or a pre-graduation bonding curve, Velora Co has it all." / "Instant Cross Chain Bridging" — "No funds on Hoodchain or BNC or Solara? No problem. Bridge instantly to every chain." / "Gasless Swaps" — "Don't think about gas and don't pay for reverts. Just swap."

## §5 Footer
"Learn": "Swap tokens", "Limit orders", "Cross chain", "Blog", "Company", "Developer APIs". "Support": "Help center", "FAQs", "Getting started", "Brand assets". "Legal": "Terms", "Privacy". "Community": "X.com", "Chatroom". Disclaimer: "Trending tokens are ranked by tokenindex.example … Do your own research before making any purchase decisions." [not fully recorded].

## §6 Overlays
Promo bottom-right: "RWA Ecosystem Week" — "Trade rTokens on Velora Co and earn up to 2.5% in rewards with Bitvault Wallet." — "Learn more" — close "Dismiss promotion" (×). Green chat button bottom-right (Relay), not opened.

## §7 Other pages (spec only)
Swap Tokens: eyebrow "Search, trade, done", H1 "Swap Tokens", "Zero fee trades on 9+ million tokens across 20 chains. Get the best prices by tapping into 130+ liquid …", sections "The best trade prices are on Velora Co.", "MEV protection", "Smart Routing", "Deep liquidity. AMM and RFQ combined.", "Low cap and airdropped tokens?", "Across 20 chains", "New trade mode: Velora Co Auto". About: H1 "Get to know Velora Co", "Meet the team behind Velora Co". 404 for /pricing, /about, /contact, /careers: "404 / Page not found", "Back to home".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Live price updates | time | not replicated (snapshot) | — |
| 2 | Chart / timeframe controls | click | not clicked | not recorded |
| 3 | Search dialog (⌘K) | click / key | not opened | not recorded |
| 4 | Promo dismiss | click | closes instantly | not recorded |
| 5 | Hover effects, scroll reveal | hover / scroll | not observed | not recorded |

## Responsive
Desktop only observed. Under 900px the hero columns stack and the cards go to one column.

## What Does Not Exist
Pricing page (404), real wallet connection, live prices, video, cookie banner, loader.

## Build
One `index.html`, inline CSS/JS, SVG chart, dismissible promo, `prefers-reduced-motion` respected.

## Verify
H1 "Swap any token in seconds"; "$1,684.84" and "+1.68%" with the snapshot note; wallet button shows the replica note; no external requests.
