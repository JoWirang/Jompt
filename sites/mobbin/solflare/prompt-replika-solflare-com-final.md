# Alder Systems 12 — Self-custody crypto wallet landing page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a marketing landing page as a static, self-contained replica.

## Goal
Rebuild the wallet landing page: rotating hero, stats labels, product sections, feature cards, support, testimonial, yellow closing panel, footer, plus the Markets view.

## Rules
- Copy every string verbatim and in order; text marked … was cut off in the capture and must stay cut.
- One self-contained index.html: inline CSS and JS only, no external fonts, images, scripts or requests.
- Product shots and photos become CSS gradient panels or inline SVG; no `<img>`, `<video>` or `<audio>`.
- System sans-serif stack only; the exact typeface was not recorded.
- No cookie banner, loader or pop-up.
- Hero rotates through three slides; the 01/02/03 markers switch slides on click.
- Blockchain, token, auditor and card-network names are fictional stand-ins (Helion, HEL, Norvane Security, CardNet).

---

# Replica Specification

## §1 Identity
- Brand: Alder Systems 12 (fictional stand-in).
- Page type: Self-custody crypto wallet landing page.
- Language: English.

## §2 Navigation
- Sticky top bar: "Product", "Market", "Resources", "Get extension", "Download now".

## §3 Liberate your finances
- Eyebrow: "THE POWER IS IN YOUR HANDS".
- Heading: "Liberate your finances".
- Text: "From live market updates to trend detection, Alder Systems 12 has all the tools you need to trade and stake successfully.".
- Buttons: "Download Alder Systems 12", "Get extension".
- Chips: "01", "02", "03".
- Visual: Phone mock-up of the wallet home (CSS panel) showing "Portfolio", "+2.41%", "Swap", "Stake", "Send".

## §4 Stats
- "★" — "BEST RATED ON APP STORE".
- "—" — "FUNDS MANAGED".
- "—" — "ACTIVE USERS".

## §5 Helion is the fastest growing blockchain ecosystem in the world.
- Heading: "Helion is the fastest growing blockchain ecosystem in the world.".

## §6 Take it all in
- Eyebrow: "KEYS TO THE NEW WORLD".
- Heading: "Take it all in".
- Text: "Get the latest prices, trends, and market sentiment on every asset on Helion. Trade it all from one account.".
- Visual: Market list panel (CSS panel) showing "HEL", "XBTC", "XETH", "GLDX".

## §7 OWN THE UPSIDE. TRADE IT ALL. …
- Eyebrow: "Trade crypto perpetual futures on Helion …".
- Heading: "OWN THE UPSIDE. TRADE IT ALL. …".
- Text: "Alder Systems 12 Perps on Helion".
- Text: "Go long or short on markets with up to 20x leverage, and earn funding from traders on the other side.".

## §8 FROM CHAIN TO CHECKOUT.
- Eyebrow: "CLAIM YOUR POWER.".
- Heading: "FROM CHAIN TO CHECKOUT.".
- Text: "First true self-custody card in the world.".
- Text: "All you need is a card, a wallet, and a tap. No banks, no borders, no intermediaries.".
- Buttons: "Get the Card".
- Card "A card with zero borders.": "Spend anywhere CardNet is accepted".
- Card "The new way to spend onchain is here.".

## §9 Trade, stake, swap, send — all in one place.
- Eyebrow: "EVERYTHING YOU NEED TO SUCCEED ON HELION".
- Heading: "Trade, stake, swap, send — all in one place.".
- Text: "Alder Systems 12 has everything you need to succeed on Helion. Swap, stake, trade, and send with ease — no extra apps or extensions.".
- Card "Trade crypto perpetuals on Helion.": "Get access to any market — stocks, ETFs, commodities, and crypto — all from one self-custody wallet.".
- Card "Stake HEL and earn up to 10.2% APY": "Earn rewards on your HEL while keeping full control of your funds.".
- Card "Top up with cards and instant transfers": "Use your card, bank, or phone wallet to buy crypto instantly with a low fee.".
- Card "Store, send, and secure your assets": "One secure home for your HEL, tokens, NFTs, and more.".

## §10 WE'RE HERE FOR YOU, 24/7
- Heading: "WE'RE HERE FOR YOU, 24/7".
- Text: "Reach out any time. Our support is always available to help you.".
- Buttons: "Get in touch", "Learn more".

## §11 BEST WALLET I'VE EVER HAD ON MY MOBILE
- Eyebrow: "LOVED BY MILLIONS OF USERS".
- Heading: "BEST WALLET I'VE EVER HAD ON MY MOBILE".
- Quote "Alder Systems 12 is the best wallet I've ever had on my mobile. I love the fact that I can take it anywhere, and I don't need to worry about my funds." — Wallet user.

## §12 The most powerful wallet on Helion
- Eyebrow: "[ ENCRYPTED ]".
- Heading: "The most powerful wallet on Helion".
- Text: "The stronghold of the free population 4M+".
- Buttons: "Download now", "Access wallet".

## §13 Markets on Helion
- Eyebrow: "Markets view".
- Heading: "Markets on Helion".
- Text: "Crypto tokens, tokenized stocks, tokenized ETFs, and tokenized commodities all trade on Helion and can be held in a self-custody wallet like Alder Systems 12. They share the same rails but not the same rules: a crypto token is the asset itself, while a tokenized stock, fund, or commodity tracks something that trades off-chain.".
- Text: "Top movers — Biggest 24h price changes in each asset class".
- Chips: "Search tokens, stocks and funds", "Gainers", "Losers", "Crypto".
- Visual: Live price ticker (one captured moment) (CSS panel) showing "HEL $70.412239 1.81%", "XBTC $59,443.8 0.55%", "BAN $0.048347 3.74%", "XETH $1,646.57 1.20%", "GLDX $3,653.71 2.41%", "ENLVON $1.32 24.07%", "SPYX $728.32 1.92%".

## §14 Footer
- Text: "Alder Systems 12 Ltd, 2nd Floor, 14 Harbour Lane, Port Example, EX 1110".
- Text: "© 2026 Alder Systems 12. All rights reserved.".
- Column "Product": "Wallet", "Card", "Perps".
- Column "Market": "Markets on Helion".
- Column "Resources": "Support", "Learn more".

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel 01 / 02 / 03 | Time | stand-in 8s per slide; transition not captured | V |
| 2 | Stats digits roll | Scroll into view | not recorded; numbers not built | B |
| 3 | Hover on nav and Get extension | Hover | no visible change; build lifts 2px over 0.2s ease (stand-in) | B |
| 4 | Markets live ticker | Page load | single capture | B |
| 5 | Cookie card | Page load | present on source, not built | X |

Status key: V = verified, B = not yet observed (build value is a stand-in), X = absent from the source.

## Responsive
- Desktop was observed; below 760px the nav collapses to logo and primary button and sections stack in one column (stand-in).

## What Does Not Exist
- No cookie or privacy card.
- No numbers in the stats row (only labels).
- Cut headings stay cut.

## Build
- Single index.html: sticky nav, then the sections above in order, footer last.
- Section reveal on scroll is a stand-in (fade and rise, 0.6s ease) and is switched off under `prefers-reduced-motion: reduce`.

## Verify
- All strings appear verbatim and in order; cut strings stay cut.
- No external requests or media tags; no cookie banner.
- Layout holds at 1440px, 768px and 390px.
