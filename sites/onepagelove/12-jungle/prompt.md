# Forma Studio North — Experimental Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds experimental, interface-as-concept portfolios with a monochrome UI and colourful project imagery.

## Goal
Build a 1:1 replica of the Forma Studio North portfolio (fictional, https://formastudionorth.example): an independent branding and graphic design studio in Lakeport, Switzerland. One `index.html` with the work rail and an INFO overlay. English copy verbatim.

## Rules
- Copy text verbatim. Do not add sections, projects, filters or project pages. No giant "Forma Studio North" wordmark (not visible live).
- Colour and type in words only: off-white / pale grey page, black text and black buttons; colour comes only from project imagery (black-and-white posters, pink, purple, teal/green blocks, a pink bottle). Clean medium-weight sans-serif throughout, small uppercase labels and buttons, project titles in sentence case. Generic font stacks only.
- Thumbnails are coloured CSS placeholders; grey only as a brief loading state. No `<video>`, no external resources.
- Do not invent continuous "tumbling" motion. Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Forma Studio North, independent branding and graphic design studio (branding, web, print), founded by Noa Lind. OnePageLove gallery. No hex codes published.

## §2 Top bar
Left "More +"; centre "WORK" (pressed/active) and "INFO"; right "—:— —", "CALL", "MAIL", "SOUND ON", "NIGHT" (labelled, with working toggle states).

## §3 Filters
Black "FILTER PROJECTS" group button and a row: "ALL (31)", "SELECTED", "BRAND IDENTITY", "EDITORIAL", "WEB", "TYPE", "POSTER", "TYPEFACE", "PRINT", "MOTION", "IDENTITY", "LOGO", "MORE +", "INFO".

## §4 Work rail
A horizontal conveyor rail of project slots numbered Fig 01 to Fig 31 with coloured image placeholders. A loading state shows first; the top bar and filters render before the rail.

## §5 INFO overlay
Opened by INFO; the top bar shows a keyboard-accessible "CLOSE". Copy: "I help bold brands stay bold." / "FORMA STUDIO NORTH IS AN INDEPENDENT BRANDING AND GRAPHIC DESIGN STUDIO IN LAKEPORT, SWITZERLAND, FOCUSED ON BRANDING, WEB, AND PRINT." / "We cut the noise and keep the Forma Studio North alive. We help brands express their essential nature — creating bold, clear, and effective design systems that are easy to use and hard to forget." Studio: "Founded by Noa Lind, Forma Studio North is a small studio built around one belief: creativity grows best in the wild. From the Swiss Jura to global brands, we grow designs like gardens — shaped by curiosity, instinct, and precision." Process: "Meet — We start by listening, really listening, to understand your story, goals, and audience."; "Listen — From listening comes vision: we explore, question, and define a clear direction."; "Cut the noise — We simplify. Strip the unnecessary. Keep only what carries meaning."; "Make — Then we design, build, and deliver. Boldly, precisely, and with care." Capabilities: "Branding (12)", "Editorial (9)", "Web (7)", "Motion (5)", "Type (4)", "Print (3)", "Strategy (2)", "Art direction (1)". Team: "Noa L — Founder & Art Director", "Clara I — Designer", "Pierre N — Developer", "Bastien B — Motion Designer". Contact: "New business: hello@formastudionorth.example", "Studio: +41 00 000 00 00", "Quai 14, 2000 Lakeport", "WhatsApp", "Telegram", "Instagram", "LinkedIn", status "10:30 — CLOSED".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loading state then rail | Load | Loader, then UI, then rail | Verified |
| 2 | INFO overlay | Click INFO | Panel opens, CLOSE appears | Verified |
| 3 | Rail | Scroll / wheel | Horizontal scroll | Verified |
| 4 | Continuous tumbling | — | Not observed | Not verified |

## Responsive
Rail scrolls horizontally on mobile; filters wrap or scroll, never overlap; INFO overlay fully scrollable.

## What Does Not Exist
No giant wordmark, no project detail pages, no extra filters or sections.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks.

## Verify
Loader → UI → rail; INFO opens and CLOSE/Escape closes; NIGHT and SOUND ON toggle labels; filters highlight.
