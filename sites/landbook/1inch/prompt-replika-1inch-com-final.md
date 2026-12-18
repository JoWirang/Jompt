# Meridian Studio 19 — DeFi Aggregator Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds clean, high-contrast fintech landing pages exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the Meridian Studio 19 homepage (meridianstudio19.example), a fictional DEX aggregator for faster, smarter and safer swaps. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>`, no wallet connection.

## Rules
- Copy text verbatim, including the odd figure "51.735.62 SCAM" and the truncated slide label "Multi-chain swap".
- Colours (visual estimates, none published): pale grey hero, white sticky header, black pills and buttons, white cards on pale backgrounds, near-black footer with light text. No other accent.
- Very large, heavy black sans headline; plain sans elsewhere. Generic font stacks only.
- Token and chain icons are simple CSS circles with letters. The price chip and widget values are demo values, not live data.
- FAQ answers were not recorded: show placeholder text, do not invent answers.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Meridian Studio 19 — Web3/DeFi DEX aggregator; multi-page (homepage plus Security page). English.

## §2 Header (white, sticky)
Logo "Meridian Studio 19" with a small circle mark. Nav: "Trade" (dropdown), "Perps", "Portfolio", "Wallet", "Card", "Relay+", "Developers". Right: black pill "Connect wallet" and a gear icon.

## §3 Hero
Chip "Meridian Studio 19 $0.104". Headline "DeFi, done right". "Meridian Studio 19 is the DEX aggregator for faster, smarter, and safer swaps." Black pill "Swap crypto" and text link "How it works". Swap widget: "Pay on Etherline" "13,538.74 USDC ~$13,540", "Receive on Etherline" "SELECT TOKEN", swap-direction icon, full-width black "Swap". The widget cycles to "2.54 ETH ~$13,540" paying and "51.735.62 SCAM" receiving, after a pale skeleton state.

## §4 Cross-chain swaps
Slide picker "01 / 02 / 03" (01 "Multi-chain swap"). "Swap tokens across chains" — "Cross-chain swaps with Relay+ are fully self-custodial, MEV-protected, and always optimized for the best rate." Right: wide pale card, large dark rounded square with white "1", pill "Select the pair", small token icons.

## §5 DeFi security
Eyebrow "DeFi security". "The safest place to swap" — "Meridian Studio 19 protects you from scams, MEV attacks, and other risks — without locking you in." Tabs "Full custody" / "Scam protection" / "MEV protection"; "Scam protection" shows "Transaction simulation and malicious transaction alerts let you know exactly what you're dealing with." with a "Shieldgate" badge. Link "Learn more about security →".

## §6 Compare rates
Eyebrow "Cross-chain". "Meridian Studio 19 searches hundreds of DEXs for the best rate" — "We find the best rate for your trade, no matter the size — across all major chains and DEXs." Carousel: "SOL → ETH — ETH", "WBTC → ETH — ETH", "LTC → USDT — USDT", "BNB → USDC — USDC", "AVAX → USDT — USDT", each with a sparkline; big round black "Swap" button over the middle. "Popular chains"; "All rates are shown as a comparison of the best available prices."

## §7 Products and FAQ
"Everything you need for DeFi" — "Whether you're swapping, trading, or holding — Meridian Studio 19 gives you the tools to do it better." Cards with "Learn more": Swap — "Swap any token at the best rate across 20+ chains."; Perps — "Trade perpetual futures with leverage, directly from your wallet."; Portfolio — "Track, manage, and optimize your DeFi portfolio."; Wallet — "The wallet built for DeFi. Swap, bridge, and hold crypto with full control."; Card — "Spend your crypto anywhere with the Meridian Studio 19 Card."; Relay+ — "Cross-chain swaps with zero slippage and no gas fees."; Developers — "Build on Meridian Studio 19 with the most powerful DeFi APIs." FAQ "Frequently asked questions": What is DeFi? / What is Meridian Studio 19? / Is Meridian Studio 19 safe? / What are the fees for using Meridian Studio 19? / Which blockchains does Meridian Studio 19 support? / What is the Meridian Studio 19 token? / Where can I buy the Meridian Studio 19 token? / Does Meridian Studio 19 support cross-chain swaps? / Is Meridian Studio 19 an exchange? / What is Relay+? — "Show more".

## §7B Footer (near-black)
Columns Products, Developers (Developer Portal, API, Documentation), About (Blog, Brand, Careers, Press), Legal (Terms of Service, Privacy Policy, Cookie Policy), Community. "© 2025 Meridian Studio 19. All rights reserved." with "App Market" and "Play Market" badges.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Swap widget demo | load, loop | Skeleton, then values cycle between demo pairs | Verified |
| 2 | Cross-chain slide picker | click | Active number underlined | Verified |
| 3 | Security tabs | click | Selected tab becomes black pill, panel text swaps | Verified |
| 4 | Rates carousel | drag / scroll | Horizontal cards | Verified |
| 5 | FAQ accordion | click | Not opened in source | Not observed |

## Responsive
Desktop observed. Under 900px hide nav links behind the wallet pill, stack hero and widget, product cards one column.

## What Does Not Exist
No real wallet connection, no loader, no cookie banner, no video, no invented FAQ answers or live prices.

## Build
One `index.html`; JS for the widget demo cycle, slide picker, security tabs and FAQ toggles.

## Verify
- Widget cycles demo values; tabs switch panels.
- All copy verbatim; no external requests.
