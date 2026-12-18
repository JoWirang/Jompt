# Cairn Provisions — Artist's Shop and Portfolio (1:1 Replica Prompt)

## Role
You are a front-end developer who builds bold illustrator stores: flat saturated colour, big heavy sans headlines, pill buttons and a running sale banner.

## Goal
Rebuild Cairn Provisions (cairnprovisions.example), a fictional artist's online shop and portfolio (limited and open editions, magazine work, a curated bazaar, newsletter), as one `index.html` with two hash-routed views: home and About.

## Rules
1. Copy text verbatim, including "Copyright © 2026 Cairn Provisions ." with its space, and cut-off text left cut off.
2. All artwork and photos are labelled placeholders on flat colour blocks.
3. No cookie banner and no newsletter pop-up. FAQ answers stay unwritten.
4. "Login" does nothing; forms do not submit.

---

# Replica Specification

## §1 Colour and type
Bright blue banner with white text; white nav with black text and a red mark; hero art in blue, black, red and white; white sections; one red section with white text; pale cream newsletter; white footer. Heavy bold sans titles.

## §2 Home
Marquee banner: "Enjoy 20% off all editions with code WINTER20." / "THE WINTER SALE IS OPEN."
Nav: red mark, "SHOP", "WORK", "BAZAAR", "ABOUT", "CONTACT", "Login".
SHOP dropdown: "All Limited Editions", "The Harbor Weekly", "Théâtre des Trois Rives", "The Literature Classics", "Collaborations", "Editions by theme ⌄". WORK dropdown: "Women ⌄", "Geometry ⌄", "Society ⌄", "Erotica ⌄", "Travel", "Collaborations".
Hero: "20% off with code WINTER20", "2026 Winter Sale", "EXPLORE".
"Limited Editions", "The Shop", "DISCOVER". "Open Editions", "The Harbor Weekly", "DISCOVER". Red: "Portfolio", "The Work", "EXPLORE". "Curated by Cairn Provisions", "The Bazaar", "DISCOVER".
"The Newsletter", "Sign up below and get 10% off all editions and books on your first order.", "A little welcome treat.", "Enter your email", "SUBMIT".
"Frequently asked questions": "Shipping & delivery", "Import & taxes", "Returns & exchanges", "Contacting us".
Footer: "Photogram", "Animations by Mathis Maillard", "Shipping policy", "Returns Policy", "Privacy policy", copyright, "TOP".

## §3 About
"The artist", "Cairn Provisions", "I am a French artist based in Marisol. My bold, minimal style always springs from a strong"

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Banner marquee moves left | automatic | 30s per cycle | verified, measured |
| 2 | SHOP and WORK dropdowns | hover | instant | not verified |
| 3 | Banner scrolls away, nav sticks | scroll | — | not verified |

## Responsive
Only desktop observed; on phones the dropdowns open on tap and sections stack.

## Build
One `index.html`, inline CSS/JS. Reduced motion: static banner.

## Verify
- Hovering or focusing SHOP shows its list; the nav stays after the banner leaves.
