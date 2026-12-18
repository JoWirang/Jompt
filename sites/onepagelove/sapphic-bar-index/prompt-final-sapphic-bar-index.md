# PixelDrift Plus — Scrapbook Bar Index (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful scrapbook-style editorial one-pagers: cream paper, tilted tickets, stickers, tape and bold condensed type.

## Goal
Build a 1:1 replica of The PixelDrift Plus (pixeldriftplus.example), a ranked index of sapphic bars and events in Porto Lume. Tab title "The PixelDrift Plus". One `index.html`, single scrolling page.

## Rules
- Copy text verbatim, including uppercase. Rankings show SCORES, not prices.
- No conventional navigation menu, no cookie banner, no prices, products, testimonials or contact form.
- Heading levels are unverified: build section titles as plain styled text (no H1).
- Palette: cream paper #f3ead8, ink #1d1a17, ticket pink #f4a6c6, accent red #d93a2b. Condensed bold sans for titles, typewriter monospace for labels (generic stacks).
- Images (cocktail photo) become CSS-drawn panels. No video, no iframe.

---

# Replica Specification

## §1 Identity
The PixelDrift Plus™ — "an ongoing investigation" to find sapphic bars, spaces and nights out in Porto Lume, built from field research, community intel and vermouth.

## §2 Cover (scrapbook hero)
Labels "TSBI™ / ISSUE 001 / SUMMER 2026", "SAPPHICS SPOTS REVIEWED: 7", "LAST UPDATED: JULY 2026". Giant title "THE PixelDrift Plus™". Pink ticket "PORTO LUME COAST SUMMER 2026" + "0326". Tag "VERIFIED PixelDrift Plus HOTSPOT". Tilted cocktail photo with a note "LOOKING FOR: * GOOD DRINKS * MORE WOMEN * DANCE FLOORS * LOW EX RISK". Button "Tonight's assignment". Label "SUBMIT" top right.

## §3 The Index
Title "THE INDEX". Seven ranked rows (number, name, score, area, handle):
01 SUGAR VELVET 99 CAMPUS @pixeldriftplus; 02 LUNA BONITA 98 GRID DISTRICT @pixeldriftplus; 03 HARBOUR BAR 95 GRID DISTRICT @pixeldriftplus; 04 INTERNATIONAL LESBIANS PORTO LUME 96 @pixeldriftplus; 05 QUEER PADDLE 97 @pixeldriftplus; 06 ROSE CORNER 82 GRID DISTRICT @pixeldriftplus.bcn; 07 LA FIORELLA 80 HILLSIDE @pixeldriftplus. Footnote "*Ranked by our highly qualified team of sapphics (me)".

## §4 Submit
Title "KNOW A PixelDrift Plus BAR/EVENT WE SHOULD KNOW ABOUT?" — invites field research and community tips; mentions community spotlights, Bar School, memes and queer Porto Lume updates.

## §5 About the researcher
"ABOUT THE RESEARCHER:" + "Hi, I'm Mira." — Mira made the index to help women-loving women find places that feel like home and meet people, and invites reports of hidden gems.

## §6 Sign-off
"END OF REPORT." / "For now." / "Follow us on Instagram!"

## §7 Credit strip
Repeating strip "DESIGNED BY STUDIOMIRA.EXAMPLE" (static; no movement observed).

## §8 Other paths
/pricing, /about, /blog, /contact, /careers all redirect to the homepage.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Page-builder loader | 1.5s infinite | linear | verified |
| 2 | Dot animation | 2.4s infinite | steps(1) | verified |
| 3 | Common transition (hover) | 0.2s | ease-out | verified |
| 4 | Credit strip | none observed | none | verified static |

## Responsive
On narrow screens the cover collage stacks (title, ticket, photo note), index rows wrap score and area under the name.

## What Does Not Exist
Navigation menu, H1, prices, products, testimonials, contact details, cookie banner, video, iframe.

## Build
One `index.html`, inline CSS/JS, tilted elements via CSS transforms, hover lifts 0.2s ease-out. Respect prefers-reduced-motion.

## Verify
- Cover labels, ticket, tag and note present; seven ranked rows with scores.
- No external requests, no media tags.
