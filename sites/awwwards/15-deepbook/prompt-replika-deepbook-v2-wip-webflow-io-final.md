# Haven Supply Co — On-Chain Trading Protocol Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark protocol marketing sites with canvas line fields, pinned scroll panels and rolling number counters.

## Goal
Build a 1:1 replica of Haven Supply Co, a fictional shared order book on the fictional Tide network. One `index.html` with the home view and hash views Builder Hub, Trader Hub, HVN Token, Points and Privacy Policy. English copy verbatim.

## Rules
- Copy casing exactly: "The Haven Supply Co finance Stack" has a lowercase "finance"; "Ethos / Statement" keeps the spaces.
- No prices, token prices or trading numbers. Counter values and team names were not readable: never invent them.
- The counters must roll and then stop on clearly unverified placeholders.
- "Start Building" / "Start Trading" appear in the hero, in "Who's Building" and in the closing block.
- No loader, popup, cookie banner or copyright line.
- Draw the dash field on canvas; generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Haven Supply Co — https://havensupplyco.example. SOTD 3 Nov 2026, 7.37/10; DEV 7.07/10. By PRISMWORKS, Tide_Foundation_Design and OKRA Studio.

## §2 Look
Black #000000, bright blue #1E6EF3, blue-grey dashes #6A7681, dark pill header #1A1D21, white "Start Trading" button. Large tight bold sans display.

## §3 Banner and header
Blue strip: "Join the Haven Supply Co App waitlist →" with a close X. Dark pill: double-bar blue mark "Haven Supply Co"; nav "Build", "Trade", "HVN Token"; blue "Docs".

## §4 Hero
Vertical dashes in concentric waves that drift slowly. "Where Haven Supply Co Finance Starts" / "Spot. Margin. Predict. Three primitives, one financial stack." / "Start Building" (blue), "Start Trading" (white).

## §5 Pinned stack panel
Pins and advances one slide per scroll step with a five-dot indicator: "The Haven Supply Co finance Stack" / "Spot. Margin. Predict.", then "Everything you need to go from idea to launch. Fast.", then "Spot.", "Margin.", "Predict.".

## §6 Builders and Traders
"Builders" — "Build faster than the market moves. Shared liquidity from day one. Composable primitives that handle the hard parts, providing plug and play, margin logic, settlement. You focus on the product. Haven Supply Co handles the plumbing." — "Explore The Builder Hub".
"Traders" — "Trade on Haven Supply Co's deepest liquidity. One order book powers the entire ecosystem. Tighter spreads, deeper markets, and margin, without jumping between fragmented venues." — "Explore The Trader Hub".

## §7 Who's Building
"Who's Building On Haven Supply Co" (a blue brick slides across the heading) / "Built on Haven Supply Co. The teams below skipped the hard parts and launched on Haven Supply Co's financial stack. The result? Deeper markets, better execution, and a stronger DeFi ecosystem on Tide." / both buttons. Rolling counters "Total Volume" (ends in B), "Total Traders" (K), "Total Trades" (M), "Total Pools" (M), each settling on dashes, marked "[values not readable]".

## §8 Security and closing
"Battle-Tested Security" / "Audited. Bounty-protected. Fully transparent. Security isn't an afterthought. It's built in." / "Audit report", "Bug bounty", "Ethos / Statement". Closing: "Where Haven Supply Co Finance Starts" / "The strongest products come from the strongest foundations." / both buttons.

## §9 Footer
Build: "Start Building", "Docs", "GitHub". Trade: "Start Trading", "HVN Token". Resources: "Audit Report", "Privacy Policy", "Terms of Use", "Bug Bounty", "Media Kit", "Points Program". Community: "Discord", "X / Twitter".

## §10 Other views
Builder Hub: "Three primitives. Infinite combinations." with an accordion "What it is" that starts open. Others: "[Content not verified]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Dash field drift | auto | verified |
| 2 | Pinned slides and dots | scroll | verified |
| 3 | Card and heading reveals, blue brick | scroll | verified |
| 4 | Accordion toggles instantly | click | verified |
| 5 | Counter roll | enter view | unverified (built) |
| 6 | Footer and other hovers | hover | unverified |

With `prefers-reduced-motion`: static dash field, slides shown as a list, counters already stopped.

## Responsive
Not verified. Under 760px stack columns and let the header wrap.

## What Does Not Exist
Prices, forms, popups, cookie banner, video, audio, map, language or theme toggle, pagination, chat, back-to-top.

## Build
One `index.html`, canvas hero, sticky panel, CSS digit columns, hash views.

## Verify
- Lowercase "finance"; banner closes; counters never show invented numbers.
- No external requests.
