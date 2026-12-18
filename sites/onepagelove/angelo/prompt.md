# Klara Holm Prime — Product Designer Bubble Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds glossy, glassmorphic single-viewport portfolios with floating 3D-style spheres.

## Goal
Build a 1:1 replica of the Klara Holm Prime portfolio (fictional, https://klaraholmprime.example; document title "Design for Tomorrow — klaraholmprime.example"): a product designer for Web3 and AI. One fixed viewport, no page scroll, with an About panel and a project gallery as overlays on the same URL. One `index.html`.

## Rules
- Copy is verbatim from the record. Do not add a hero headline, customers strip, biography section, case-study view or loader — none was observed.
- Colour in words: white background, black text and black "Let's talk" pill, glossy purple-violet central bubble; cyan, charcoal, bright green, orange-red and pastel rainbow inside the project bubbles; light grey footer text. Neutral sans with generic fallback; About heading has "for" in italic serif and blocky pixel-style "tomorrow".
- Bubble and gallery artwork are CSS gradients; no images, no `<video>`, no external resources.
- Nav labels "Home"/"About" were invisible on the live site; render them visibly (the audit's fix).
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Klara Holm Prime, interactive product-design portfolio, observed 23 Nov 2026 at 1919×998 desktop. No sign-in, no form filled, no external link clicked.

## §2 Navigation
"Home" and "About" centred at the top.

## §3 Main view
Centred cluster of 7 glossy bubbles on white: six named project buttons "Cyan Ledger", "Rize.fi", "Arcwell", "Bearlend", "Rewardly", "DeFi Revival", around one large unlabelled purple bubble. No visible headline or copy. Image text inside bubbles (cut off): "RIZE", "ETH/USD"; "$134…", "Wallet 3", "2.0K".

## §4 Footer (pinned corners)
Bottom left: handwritten-style signature (~"K.Hol") + "· © 2026 klaraholmprime.example". Bottom right: chat-app icon link, social icon link, black pill "Let's talk". Destinations unverified.

## §5 About panel (overlay via "About")
Other bubbles vanish except a small purple bubble top-left; close (×) labelled "Close project". Heading "Design for tomorrow". Body:
- "Hi, I'm Klara Holm Prime — a designer shaping digital products for Web3 and AI. I help startups turn ambitious ideas into products people love, designing the experience from first spark to final pixel."
- "I'm currently designing for Bearlend, where I lead design across our money market — shaping intuitive lending experiences, DeFi tools, and the brand behind it."
- "Previously, I designed for Rize.fi, bringing a fresh design language to their trading platform."
- "I built a small team around me — three talented designers, two in marketing — all pushing in one direction: to build products that truly stand out."
- "Curious about how I work, what I think about design, or what I could do for your project? Explore some of my work, or ask me anything directly — I'm always happy to chat."
Buttons "Let's talk", "Explore projects".

## §6 Project gallery (overlay via central bubble)
Tilted three-column grid of large artwork cards cut off top and bottom; small purple bubble top-left, close (×) top-right, footer fixed over it. Artwork titles (image text): "DeFi Revival", "Economics of Fragmented Liquidity", "State of the market", "What's your intention?". Scroll pans the grid; no gallery end confirmed.

## §7 Hidden "Ask" content (in page structure, never visible)
Textbox placeholder "Ask", counter "0/300", "Submit", "Explore projects", heading "Ask Klara Holm Prime anything about his work", prompts "What has Klara Holm Prime designed so far?", "What makes his work different?", "What is Klara Holm Prime currently working on?". Keep hidden.

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | Bubbles drift/bob slowly, looping | not recorded | Verified |
| 2 | Central bubble → zoom out to tilted grid, bubble shrinks to top-left | not recorded | Verified |
| 3 | "About" → bubbles vanish, panel appears; close reverses | not recorded | Verified |
| 4 | Scroll in main view moves nothing; in gallery pans grid | scroll-driven | Verified |
| 5 | Hover on bubbles, nav, "Let's talk" | no visible change | Verified |

## Responsive
Only desktop observed; at narrow widths bubbles reflow into a vertical list (audit fix).

## What Does Not Exist
No loader, hero headline, customers strip, case studies, hover enlargement, tooltips, auto-playing media.

## Build
One self-contained `index.html`, inline CSS and JS; every bubble is a focusable button with its project name.

## Verify
Main view shows only bubbles and footer; About copy verbatim; gallery overlay pans on scroll; reduced motion stops bobbing.
