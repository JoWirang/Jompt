# Loom & Field Two — Streetwear Brand Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds stark streetwear brand homepages: one full-screen rotating hero, a floating black pill nav, bold condensed all-caps type and a dense five-column footer.

## Goal
Build a 1:1 replica of the Loom & Field Two homepage (fictional London streetwear label, https://loomfieldtwo.example). One `index.html`, English copy verbatim, all caps where the source is all caps.

## Rules
- The homepage is only the hero and the footer: no products, prices, about, news or testimonials.
- Hero imagery becomes labelled colour panels (olive parka, orange-brown plush close-up, black cab scene, cab interior with plush figure, black puffer with skull scarf). No `<video>`, no external resources, bold condensed sans stack.
- The fourth slide's button label was unreadable in the source; "VIEW LOOKBOOK" is used as a noted guess.
- No cookie banner (only a "COOKIE PREFERENCES" footer link), no search, cart, account or sign-in in the header.
- Palette (approximate): cream #F5F1E8, black #111111, tan #8A6B45, bright yellow #E8C832, olive #5A5A3A, plush orange #A86A3A.

---

# Replica Specification

## §1 Identity
Loom & Field Two, streetwear and skate label. English. Desktop observed.

## §2 Header
A single black pill bar floating centred over the hero: italic wordmark "Loom & Field Two" (home link), "WEB SHOP", "SHOPS", "ADVICE" (closed menus).

## §3 Hero (the only main section)
Full width and height, cream background, rounded bottom corners. Left: a vertical list of four items, one highlighted at a time (bold dark brown or bright yellow) while the others fade: "Loom & Field Two LONDON", "Loom & Field Two HOLIDAY 2026 RANGE", "Loom & Field Two HOLIDAY 2026 LOOKBOOK", "Loom & Field Two KODA". Right, mid-height: a square button whose label and colour follow the slide: "VIEW RANGE" (tan), "VIEW LOOKBOOK" (tan), yellow on other slides. The image changes on its own with a glitch/slice transition that flashes a large black triangle logo.

## §4 Footer (white, five columns)
- "DO WATCH THAT" — INSTAGRAM, TIKTOK, APPLE MUSIC, YOUTUBE, WECHAT
- "BORING STUFF" — TERMS OF USE, DELIVERY INFORMATION, PRIVACY POLICY, PURCHASING POLICY, DMCA POLICY, MODERN SLAVERY STATEMENT, COOKIE PREFERENCES
- "WEB SHOPS" — AUSTRALIA SHOP, CANADA SHOP, EUROPE SHOP, JAPAN SHOP, KOREA SHOP, Loom & Field Two SHOP, WECHAT MINI PROGRAM, WORLD SHOP
- "WARREN YARD" — VISIT SITE, BOOK SKATEPARK, BOOK FOOTBALL, EVENTS
- "MAILING LIST" — field "EMAIL", checkbox "AGREE TO OUR PRIVACY POLICY", grey "GET UPDATES" button
Large grey/black triangle logo bottom right with "Loom & Field Two" written along each side; "© Loom & Field Two LIMITED 2026" bottom left.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Auto | Hero carousel | Scene, highlighted item and button change | Verified | 5 s per slide, 0.25 s opacity |
| 2 | Slide change | Hero | Glitch/slice transition with large triangle logo | Verified | not timed; use 0.45 s |
| 3 | Auto | Hero list | Active item highlighted, others faded | Verified | 0.25 s |
| 4 | Hover | Hero button | Not tested | Not verified | 0.5 s |
| 5 | Scroll | Page | No scroll animation, fade or parallax | Does not exist | — |

## Responsive
Desktop only observed; footer columns stack and the list shrinks on narrow screens.

## What Does Not Exist
Products, prices, currency, about/news blocks, cookie banner, search, cart, account.

## Build
One `index.html`, inline CSS and JS: 5 s carousel with glitch overlay; GET UPDATES enabled only with email and checkbox. `prefers-reduced-motion` disables the glitch and autoplay.

## Verify
Copy matches; only "2026" appears as a number; no `<video>`, no external requests.
