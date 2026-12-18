# Northstack Works — DeFi Savings & Lending Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds fintech marketing sites exactly: copy, numbers, colours, layout and behaviour, with nothing added or "improved".

## Goal
Rebuild the Northstack Works homepage (northstackworks.example), a DeFi lending protocol presented as "The World's Savings App". One self-contained `index.html`, inline CSS and JS, phone and browser mockups drawn in HTML/CSS, token icons as CSS circles, no external assets, no `<video>`.

## Rules
- Copy verbatim; truncated copy keeps its ellipsis and is never completed.
- Numbers are a snapshot of 22 Nov 2026 — keep them exactly ("$29.2B", "6.50%", "$3.46T").
- Unrecorded values (some APYs, FAQ answers, copyright line) stay absent — do not invent them.
- The source shows a cookie banner ("Accept All" / "Reject All" / "Manage Preferences"); "Reject All" closes it.
- The partner carousel has Previous/Next and no autoplay.
- "Notify Me" is disabled while the email field is empty.
- Add nothing else: no extra sections, popups, theme toggle or loader.

---

# Replica Specification

## §1 Identity
Northstack Works — landing page for a DeFi product. Multi-page (Pro product page, Blog, many footer pages not observed). Live on-chain figures. Footer language picker with ~30 languages. No theme toggle.

## §2 Palette & Type
White fading to pale lavender `#FFFFFF` → `#F3F0FB`; text `#111111`; secondary `#555555`–`#6B6B6B`; black pills `#000000` with white text; the Pro section full-bleed black `#0A0A0A`; violet bars `#7C5CFF`–`#8B7CFF` with small green/red accents; hairlines `#E5E5E5`; white cards with thin grey borders and soft shadows. One clean geometric sans (generic stack); very large tight bold hero headline; tabular figures. Fully rounded pills, medium-rounded cards, large-rounded phone.

## §3 Header & cookie banner
Cookie banner: "We value your privacy…" with "Accept All" / "Reject All" / "Manage Preferences". Header: logo (three dots in an arc over lowercase "northstack works"), menu "Products", "Solutions", "Resources", "About" (Products dropdown: Northstack Works App, Northstack Works Pro V4, Northstack Works V3), black pill "Use Northstack Works".

## §4 Hero
App icon. "The World's Savings App". "Get paid every second with global rates and Balance Protection." Black pill "Download Now" and "Learn More". "Available on PhoneOS and DroidOS." Phone mockup: "Earning 6.50%", "6.50% Annual Percentage Yield", "$9,326.45", "$92,603", "Boost your rate by 0.50%", violet bar chart.

## §5 Numbers + Stay Updated
"Northstack Works in numbers" — "The world's largest onchain lending network" — "Net deposits $29.2B", "Users 2.5M+", "Founded 2017". "Stay Updated" — "Be the first to hear about news from Northstack Works Labs." Email field + "Notify Me" (appears twice on the page).

## §6 Pro (black)
"The Full Power of DeFi" — "Earn, borrow and swap. Built on Northstack Works v4." "Get Started" / "Learn More". Browser mockup: "Borrow", "Total Deposits $29.51B", "Total Loans $11.91B", "Main Market" table: Tetra USD 3.98%, Dollar Coin 3.32%, NSD, Ether, Baseline WBTC (APYs not recorded).

## §7 Markets for every strategy.
"From conservative stablecoin configurations to higher-yield arrangements, choose the market that matches how you earn and borrow."
1 "Main" — "General Purpose" — "The broadest market on Northstack Works with competitive rates across a wide range of collateral." — DLRC, wETH, wBTC, LYNK, "+4 More".
2 "Bluechip" — "Collateral-Isolated" — "Deposit assets and borrow stablecoins against them, with the assurance that your collateral isn't le…" — wETH, wsETH, wBTC, bsBTC.
3 "Ethera Correlated" — "Strategy-Isolated" — "Borrow USDr against Ethera assets like USDr, sUSDr, and sUSDr Pendulum tokens for looping."

## §8 Kit, partners, trust, stablecoins, FAQs
- "Build with Northstack Works" — "Launch lending, yield, and onchain financial experiences with Northstack Works's integration stack." — "Start Building" / "Talk to Sales".
- "The best build with Northstack Works." — "Reach millions of users and access billions in capital with a few lines of code." Slides: Shopdrop — 21M+ users with yield powered by Northstack Works. / Krakenly — ~60% lending market share. / MaskWallet — 100M+ users… / Capstone — $360M+ supplied… / Ethera — $10B reached in 500 days. / Kinetrix by Harbor Bank — institutional DeFi on Northstack Works.
- "Trusted by Default" — "Six years of uninterrupted operation. Trillions deposited. Independently audited, onchain, and open…" — 6+ Years, $3.46T Lifetime deposits, $1T Lifetime borrows, $88.44B Monthly volume, $1.92B Interest earned by lenders, SOC 2 Type 2 Annual security audit.
- "The home of stablecoins." — "Growth of $10,000 DLRC based on historical rates." — Northstack Works (DLRC) $12,321, T-Bills $11,851, Savings Account $10,152.
- "FAQs" (collapsed): What is Northstack Works? / Where are supplied tokens stored? / Does Northstack Works have risks? / What is the Northstack Works token? + "Learn More About Northstack Works".

## §9 Footer
Columns Products, Solutions, Resources, About, Legal & Privacy (see spec), social row, language picker, truncated disclaimer "northstackworks.example provides information and resources about the fundamentals of the decentralised non-custodia…".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Cookie banner | click | "Reject All" closes it | Verified |
| 2 | Products dropdown | hover/click | Three-card panel | Verified |
| 3 | FAQ | click | Item opens its answer (answer text not recorded) | Verified |
| 4 | Carousel | click | Next produced no visible shift | Not confirmed |
| 5 | Phone bars | load | Not recorded; keep a gentle grow-in | Not observed |

## Responsive
Viewport not recorded. Fallback: market cards and stats go to one column under 820px, header menu hides behind the pill.

## What Does Not Exist
No video, audio, maps, 3D, theme toggle or loader. Solutions/Resources/About dropdown contents, FAQ answers and some APYs were not recorded.

## Build
Single `index.html` in section order: cookie banner → header → hero → numbers → Stay Updated → Pro → Markets → Kit → partners carousel → Trusted by Default → stablecoins → FAQs → Stay Updated → footer. `prefers-reduced-motion` respected.

## Verify
Compare side by side. Report No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low).
