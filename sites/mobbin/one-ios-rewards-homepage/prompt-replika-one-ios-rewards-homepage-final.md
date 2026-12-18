# GridRunner 70 — Rewards "discover" Screen, iOS Finance App (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding, changing or "improving" nothing.

## Goal
Build one self-contained `index.html` that shows a single portrait phone screen (390px wide, rounded frame) centred on a plain white page: the GridRunner 70 finance app's rewards "discover" screen with total savings and available rewards. Do not build the whole app or the public website. All UI text is English and must be copied verbatim.

## Rules
- Copy text verbatim and do not change numbers. Do not invent the unreadable third reward card, a progress-ring value, or destinations for the unlabelled tab icons.
- Do not add sections, pages, text, buttons, forms, pop-ups, cookie banners or decoration that are not in this specification.
- Colours in words (visual estimates): near-black screen background (about #111111); white primary text; dark grey reward cards (about #2A2A2A); light blue promo card (about #CDE8F7); orange progress ring (about #F5820B); legend dots green (about #34A853), blue (about #1A73E8) and yellow (about #F9AB00); grey secondary text (about #9E9E9E); a blue logo mark for Brightmart (about #0071CE) and a white circle logo for Ghostly Costumes.
- One font family: a generic system sans-serif stack; no web fonts.
- No external resources of any kind: no images, `<video>`, `<audio>`, `<iframe>`. Copyrighted artwork (the savings-jar illustration, merchant logos) is replaced by labelled CSS panels or text labels.
- Buttons, links, cards and tabs have no observed target: mark them `data-dead` and make them do nothing.
- The Mobbin gallery chrome (header, breadcrumb, Save/Copy, tags, "See similar", "Explore similar screens") is context only and is not part of the app screen.
- No motion was observed; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Identity
- Product: GridRunner 70 — an iOS finance app. Screen: the rewards "discover" screen showing total savings and available rewards.
- Mobbin breadcrumb "Explore > Mobile > Screens"; tags "Browse & Discover", "Card", "Carousel", "Adding & Creating", "Selecting & Choosing"; image described as containing "Card & Carousel UI elements".
- Observed 26 Nov 2026; screen language English; no login, no paywall.

## §2 Screen map
- One iOS screen only; no other pages are replicated. In-app links could not be observed. Static content: no video, audio, map, 3D or embeds; no dark/light toggle observed.

## §3 Status bar and header
- iOS status bar: "9:41" top left; cellular signal, Wi-Fi and battery top right.
- Header: "discover" (lowercase, bold white) with a QR/scan icon at the top right.

## §4 Savings card (large dark card)
- "All the ways you've saved" (regular, medium, white).
- "$25.00" (bold, large, white).
- "Saving with GridRunner 70 since 2024" (regular, small, grey).
- Legend with coloured dots (small grey text): "Debit Rewards" (green), "Interest" (blue), "Bonuses" (yellow), "GridRunner 70 Pay deals" (yellow).
- Link "How To Save More" (medium, small, white).
- An orange progress ring on the right; its exact value is not labelled — show the ring with no invented number.

## §5 "More from GridRunner 70"
- Section heading "More from GridRunner 70" (bold, medium, white).
- Light blue promo card: "gridrunner cash", "Want to save more?" (bold, dark); one short sentence recorded only as a summary — customers who create a Savings Goal save more on average (not verbatim; render it as that summary, clearly the card's body line); a dark pill button "Set goal today" with white text; a savings-jar illustration with a plant and coins on the right, built as a labelled panel.

## §6 "Debit Rewards" row
- Heading "Debit Rewards" (bold) with "Show All" (regular) at the top right.
- Horizontal row of dark grey reward cards:
  - "Brightmart" (blue logo mark), "3% cash back", "1M+ activated".
  - "Ghostly Costumes" (white circle logo), "5% cash back", "19k+ activated".
  - A third card partly visible at the right edge, unreadable — render a labelled placeholder with no invented content.
- Merchant names bold medium white; cash-back and activation lines small grey.

## §7 Bottom tab bar
- Four icons only — home, wallet/card, globe, profile — with no visible text labels; the globe looks selected/highlighted. A white iPhone-style home-indicator bar below.

## §8 Components and states
- "Set goal today", "How To Save More", reward cards, "Show All", QR/scan icon and tabs are static; taps were not tested. The card row is horizontal; swipe behaviour not tested.
- Empty, loading, error, hover and disabled states were not observed. No form, cart or checkout.
- Money shown: "$25.00", "3% cash back", "5% cash back" only. "1M+" and "19k+" are activation counts, not money.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | "See similar" click (gallery) | Click | Not verified | not recorded |
| 2 | "Save" / "Copy" click (gallery) | Click | Not verified | not recorded |
| 3 | "Explore similar screens" card click (gallery) | Click | Not verified | not recorded |
| 4 | Gallery header links ("MCP", "Customers", "Pricing", "Log in", "Join for free") | Click | Not verified | not recorded |
| 5 | "Set goal today" button and "How To Save More" link | Tap | Not verified | not recorded |
| 6 | Reward cards, "Show All", QR/scan icon, tab bar | Tap | Not verified (static image) | not recorded |
| 7 | Hover effects (gallery page only) | Hover | Not verified | 150ms cubic-bezier(.4, 0, .2, 1) — gallery default, not the screen |
| 8 | Gallery mobile layout | Resize | Not verified | not recorded |
| 9 | Loader / preloader | Page load | Absent | not recorded |
| 10 | Video | Page load | Absent | not recorded |
| 11 | Pop-up | Page load | Absent | not recorded |
| 12 | Modal | Page load | Absent | not recorded |
| 13 | Marquee | Page load | Absent | not recorded |
| 14 | Animated counter | Scroll | Absent | not recorded |
| 15 | Typing effect | Page load | Absent | not recorded |
| 16 | "Debit Rewards" card row swipe | Scroll | Not verified | not recorded |
| 17 | Savings card and ring entrance | Page load | Absent (static end state) | not recorded |
| 18 | Autoplay | Page load | Absent | not recorded |

Documented: 0 motions. Not observed: 18. The measured stylesheet values (transitions 150ms, enter/exit 100ms ease-out, slide 300ms cubic-bezier(.87,0,.13,1), etc.) belong to the Mobbin gallery page, not to the app screen.

## §9 Flows
- No form, cart, checkout or search flow. Implied taps ("Set goal today", reward cards) were not observed and are not built as flows.

## §11 What is absent
- No other prices or balances; no video, autoplay or audio; no cookie banner, pop-up, modal or form; no loader; no tab-bar labels; no website navigation, footer, copyright or contact; no pagination, load-more, filters, map, 3D or embeds.

## §12 Uncertainties
- Tab icons have no labels, so destinations are unknown. The third reward card is unreadable. The progress-ring value is unlabelled. The promo card's sentence is a summary, not verbatim. No button behaviour was tested. Exact keyframes could not be retrieved, so every screen duration is "not recorded".

## Responsive
- Only observed as one portrait iOS screen; there is no desktop or tablet version. Build at 390px phone width inside a phone frame, centred; let it shrink to the viewport on narrower screens.
