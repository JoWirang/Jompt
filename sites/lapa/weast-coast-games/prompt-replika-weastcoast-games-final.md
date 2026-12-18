# Kanso Objects 18 — Board Game Online Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds small, characterful e-commerce stores: near-black pages, giant outlined display letters, playful product photography and round outlined buttons.

## Goal
Build a 1:1 replica of the Kanso Objects 18 Studio store (https://kansoobjects18.example), a fictional indie board-game studio. One `index.html` with two views: the homepage (title "Kanso Objects 18 – Kanso Objects 18 Studio") and the collection "Games & More" (`#/shop`, title "Games & More – Kanso Objects 18 Studio"). The header "Shop" link opens the collection.

## Rules
- Copy text verbatim. The second PRAISE quote ends "again and again." — keep it whole.
- No prices are visible anywhere on the site: do not invent any.
- Do not add sections, descriptions, testimonials, cookie banners or badges. The small "Stay Updated" popup does exist and stays open bottom left.
- Photos become CSS/SVG mockups with the same composition.
- Hero and product images are static; keep motion minimal. Respect `prefers-reduced-motion`.
- Unobserved behaviour (cart drawer, hero arrow, "+" buttons, sign-up) stays simple and is not invented beyond a basic state.

---

# Replica Specification

## §1 Identity
- Name: Kanso Objects 18 (Kanso Objects 18 Studio), indie board-game shop.
- Palette: near-black background (#151616), cream/pale text (#FFFFEB), light grey #DEDEDE, bright red photo accents (game box, red cloth), dark blue/green in photos, link blue #1990C6.
- Type: giant outlined display letters (stand-in "Outline Display"; stroke only, transparent fill) for "DRIFTERS" and the footer wordmark; small uppercase labels; plain small sans body (stand-in "Display Grotesk", fallback Helvetica Neue / Arial). Radii 9999px for round buttons, .75rem / 1.5rem for cards.

## §2 Header
- Left to right: logo "Kanso Objects 18 Studio", "Shop", "About Us", "Stores", round black die icon, cart "0". No search, account or language.
- Cart drawer copy (exists in page data, never opened): "CART", "YOUR CART IS EMPTY!", "Go get some games!".

## §3 Hero — Drifters
- Small label "PRAISE"; giant outlined "DRIFTERS"; subline "Card Combos and Chaos"; round black-outlined arrow button.
- Large photo: red Drifters box and cards on red cloth.
- Two smaller hero images follow with "PLAY. COLLECT. TRADE.", "STACKABLE SET COLLECTION", "THE CUTEST CHAOS" and a "BERRY BOSS" card.

## §4 Shop — "SHOP ALL PRODUCTS"
- Six cards (title — subtitle, no price): DRIFTERS — Card Combos and Chaos; BERRY BOSS — Stackable Set Collection.; SERPENTS OF SPITE — Tactical Tile-Laying Game; PARCHED MIRAGE — Desert Dueling Card Game; CARDS PACK — All Three Card Games!; GAMES PARTY PACK — The Whole Gang.

## §5 PRAISE — "WHAT THE PEOPLE ARE SAYING"
- “The design of this game is SO GOOD, the attention to detail and the packaging. Everything is amazing, it is so worth it.”
- “Beautiful design and simple engaging gameplay. Just enough mischief and irreverence to make it fun again and again.”

## §6 Photo strip and footer
- Full-width photo strip without text.
- Footer: giant outlined "Kanso Objects 18"; "STAY UPDATED" email field + "Sign up"; handshake icon; links Contact, Stores, FAQ, Return & Refund Policies, Terms & Privacy Policies; "© 2026 Kanso Objects 18 Studio".

## §7 Collection "Games & More"
- 3-column grid of 9 items, each with a round "+" button: the six products above plus IVORY TIDE TO TIDE TEE — Merch; NAVY NOVEL-TEE — Merch; PICK A PLAYER START COIN — Serpents of Spite Add-On. No prices. Same footer.

## §8 "Stay Updated" popup
- Small panel bottom left on every view: "Stay Updated", "Sign up and be the first to learn about future releases.", email field, "X". Reappears on reload.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Hero and product images | Load / scroll | Static, no visible motion | — |
| 2 | View change Home → Games & More | Click "Shop" | Swap view | not recorded |
| 3 | Popup "Stay Updated" | Load | Present, stays open | not recorded |
| 4 | Generic pulse / skeleton keyframes in CSS | Loading states only | Not tied to an observed element | pulse 2000ms |

## Responsive
- Only desktop was observed. Under 768px, stack the grid to one column and shrink the outlined letters with clamp().

## What Does Not Exist
- No prices, cookie banner, search, account, age gate, login, paywall, product descriptions or extra testimonials.

## Build
- Single self-contained `index.html`, inline CSS/JS, generic font stacks, no external resources, no `<video>`.

## Verify
- "Shop" opens Games & More; 6 home cards and 9 collection items match; no price appears; popup sits bottom left; quotes are complete.
