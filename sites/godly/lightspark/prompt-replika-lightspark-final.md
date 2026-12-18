# Mintline Works — Fintech Payment-Infrastructure Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a sparse, black, typographic fintech site exactly as observed, keeping truncations and adding nothing.

## Goal
Build a 1:1 replica of Mintline Works (mintlineworks.example, observed live Thu 26 Nov 2026, desktop, loaded twice, fully scrolled), a fictional payment-infrastructure company "for the age of AI". One self-contained `index.html` with two views: the long Home page and the Agent Accounts page (`#/agent-accounts`), reached from card "01 Agent accounts" and the nav "What we do"; the logo returns Home.

## Rules
- Copy text verbatim, including capitals, punctuation and the observed truncations: "Luca €730…" (creators row cut at the right edge), "…with enforceable li…" (Agent Accounts intro) and "© 2022–2026 Mintline Works Group, Inc. Mintline Works is a financial technology company. Mintline Works and its…" (legal line). Show them cut exactly there, never completed.
- Keep numbers exactly: "65+ countries", "65+ countries, 100+ soon", "120+ currencies", "175M+ Vela merchants", "R$2,500 is about $462.96", "$1,250.00", "••••1234", "01"–"06", "01"–"08". The "65+" vs "100+ soon" tension is kept as is.
- No prices on the home page. No forms, no cart, no login.
- All cards appear at once (no accordions). Dropdown contents ("What we do", "Who we serve", "About us") were not observed: show labels only, clicks do nothing. Every click whose effect was not observed is dead.
- The source shows a cookie box at the bottom right on the hero and middle sections (not in the footer screenshot): "This website utilizes technologies such as cookies to enable essential site functionality, as well as for analytics, personalization, and targeted advertising. To learn more, view the following link: Privacy Policy" with "Got it" and "Manage" (both dead). Render it.
- Colours: black background, white headings, pale grey secondary text, pale small labels; product-card imagery is soft, blurred warm landscapes (orange, green, yellow) — render as CSS gradients with blur. Measured tokens: `#ffffff`, `#1a1a1a`, `#000000`, `#f8f8f7`, `#7c7c7c`, accents `#1d3854`, `#1827fa`, `#ff4040`; radius 4px. Headings: large, clean, light-weight sans; body small and plain. Use generic font stacks.
- Measured motion exists only in the CSS: the hero H1 "rise" (blur + fade + move) at 1150ms; other loops (3–6s soft fades, 35–55s code timelines) are not attributed to any observed element. Build only the hero rise, honour `prefers-reduced-motion`.
- Desktop only observed; tablet/mobile unverified (CSS breakpoints 480/720/768px).

---

# Replica Specification

## §1 Identity
Mintline Works — company profile / landing page, fintech payment infrastructure. English.

## §2 Header (both views)
White asterisk-like logo left; dropdowns "What we do", "Who we serve", "About us" centre; links "View docs", "Log in", "Contact" right.

## §3 Home — hero
Very sparse black hero. "Headless money." — "Mintline Works builds payment infrastructure for the age of AI." — buttons "Book a demo", "Try playground". Faint small labels "Deposit", "Agent checkout", "Issue a card". Cookie box bottom right.

## §4 Home — "Money that just works — for people and agents."
"Mintline Works is the infrastructure for moving money in the age of AI. Global Accounts, Payouts and Agentic Payments on one platform." Then "Move money in 65+ countries" / "Mintline Works is live in 65+ countries." / "Get started today".

## §5 Home — "One platform, every way to move money"
- "01 Agent accounts" — "Accounts for every agent. Each can hold cards, a real balance, under your brand, with enforceable limits."
- "02 Global Accounts" — "Everyday global accounts for people and businesses in 65+ countries."
- "03 Pay-ins" — "Deposit from any rail, any currency, any stablecoin — into one balance."
- "04 Ramps" — "On- and off-ramps for every payment method, with no integration lift."
- "05 Payouts" — "Pay anyone, anywhere, to any payment method, in their currency, with instant settlement."
- "06 Cross-border P2P" — "Person-to-person money movement that’s near-instant and near-free, across borders."

## §6 Home — "Built for everyone"
"Consumers" — "Anyone can move money anywhere in the world. Send, spend and get paid in any currency, anywhere." / "Financial apps" — "Give your users global accounts and payouts in every currency, without building new rails." / "Payments platforms" — "Add global reach to your existing platform with unified APIs and one integration." / "Neobanks" — "Launch a global account in days, with support for every currency and payment method." / "Marketplaces" — "Pay sellers and suppliers in their currency, instantly, wherever they are." / "Remittance platforms" — "Send money to any bank, wallet or card in 65+ countries, with instant settlement." / "Sports & gaming" — "Pay players and creators in any currency, anywhere." (creators row cut: "Luca €730…").

## §7 Home — "Why Mintline Works"
"One stack" — "One platform, one integration, every payment method." / "Coverage" — "Every market, every currency, every rail." / "Compliance" — "Built-in compliance, monitoring and reporting." / "Speed" — "Near-instant settlement, anywhere in the world." Then "A truly global money stack for people and agents" — "Every currency. Every rail. Every payment method. All on one platform."

## §8 Home — "Every currency"
"One balance for everything." — "USD, EUR, GBP, BRL, stablecoins and 120+ currencies, all in one balance." Stats: "175M+ Vela merchants", "65+ countries, 100+ soon", "120+ currencies", "Instant settlement".

## §9 Home — "Get started today"
"Build with Mintline Works." — "Start with an API key or book a demo with our team."

## §10 Footer (both views)
"Talk with sales". Columns: "What we do" — Agent accounts, Global accounts, Payouts, Pay-ins, Ramps, Cross-border P2P, Stablecoin payments, Agentic payments, Virtual accounts, Wallets, Cards, Stablecoin issuance, Rewards, Deposits, Withdrawals, Swaps; "Who we serve" — Financial apps, Payments platforms, Neobanks, Marketplaces, On-demand platforms, Creator platforms, Sports & gaming, Global payouts, B2B payments, Payroll & EOR, Remittances, Embedded finance, Stablecoin payments, Treasury; "About us" — Company, News, Careers, FAQ, Support, X, LinkedIn; "Legal" — Terms & conditions, Privacy policy, Licenses, Cookie preferences; "Security" — SOC 2 Type II, NIST CSF, ISO 27001; "Get started" — Book a demo, Get API key, View docs, Sandbox, Playground, Flow builder, CodeHub. Legal line (truncated, see Rules).

## §11 Agent Accounts view
1. H1 "Agent accounts" — "Accounts for every agent. Each can hold cards, a real balance, under your brand, with enforceable li…" — "Try playground", "Book a demo".
2. Chat mockups for "Muse", "Grit Bot", "Instinct", "dot": "Hey! I can pay people in 65+ countries, shop and collect money for you. Add a card or set up a Muse" with options "Set up a balance", "Add a card", "Send money to friends (US and abroad)", "What can you do?" (Grit Bot card shows "Today 3:13 PM").
3. Payment mockup: "Pay Mariana’s invoice, R$2,500" / "Mariana banks with Nuvabank, so PIX. R$2,500 is about $462.96." / "Mariana" / "Settled" / "Payment sent" / "about R$2,500 to Nuvabank via PIX" / "Sent. Mariana’s got it. Receipt’s in your inbox."
4. Body: "Agents can already pay for things. But checkout was built for a person at a screen, and a card on file only spends. The agent never holds money of its own, can’t get paid, and can’t pay another agent directly." / "Give the agent an account. It can add, hold, spend, receive and withdraw money across more payment methods, rails and currencies than any other agent payments solution, within limits the account holder sets. It’s the same account layer as Global Accounts, now for agents." / "Accounts and cards work together. When both sides have an Agent Account, payment settles instantly at near-zero cost. Everywhere else, the agent pays by card at 175M+ merchants."
5. Diagram labels: "Issue", "Charges your saved card", "Served from the vault", "Spend", "Agent to agent", "Instant, near-zero cost", "Deposit, withdraw", "Store and fund with", "Credit and debit cards", "Save to the vault or fund the balance", "Agent account", "Consumer or business agent", "Your card", "Saved and reusable in a PCI vault.", "Agents only see a card ID.", "Balance", "USD", "EUR", "Local fiat", "Stablecoins", "Scoped Vela card", "One-time, paid from balance", "••••1234", "Agentless merchants", "175M+ Vela merchants", "Deposit, withdraw and send to", "Banks and local rails", "65+ countries now, 100+ soon".
   Rails: ACH, RTP, FedNow, Wire, SEPA Instant, Faster Payments, Pix, SPEI, UPI, PayNow, M-PAISA, MTX MoMo, Wavely, bKosh, Alyapay, WeTalk Pay, SWIFT, + more. Stablecoins on any chain: Glint, Solara, Basis, Tempus, Ethereum, Polyhedra, Arbiter, Optima, Avalon, Tronix, Stellaris, Hyperflow, + more. Native BTC: Glint, Bitcoin, Lightning.
6. Features: "01 Deposit, withdraw and send", "02 Stablecoins and bitcoin", "03 Multicurrency balances", "04 Credit and debit cards", "05 Scoped Vela cards", "06 Saved cards in a PCI vault", "07 Agent to agent", "08 Account holder controls".
7. Balance mockup: "You have $1,250.00. Here’s where things stand." / "Muse balance Balance $1,250.00 Available to spend".
8. Disclaimer: "Illustrative only: no partnership or endorsement implied. All trademarks belong to their owners."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero H1 rise (blur + fade + move), 1150ms | load | measured in CSS, not seen in screenshots |
| 2 | Faint hero labels change between loads | load | not observed — unchanged |
| 3 | Sections appear on scroll | scroll | not observed |
| 4 | Dropdowns, buttons, cookie "Got it"/"Manage", footer links | click | not observed — dead |

## Responsive
Desktop only. Below 768px stack grids to one column and wrap the nav.

## What Does Not Exist
No home-page pricing, no forms, no cart, no login page, no confirmed motion, no dropdown content.

## Build
One `index.html`, inline CSS/JS, hash routing for the two views, blurred-gradient card imagery, cookie box (dead buttons) on both views, generic font stacks.

## Verify
- Truncations end exactly where noted; all numbers unchanged.
- "01 Agent accounts" and "What we do" open the Agent Accounts view; logo returns home; no external requests.
