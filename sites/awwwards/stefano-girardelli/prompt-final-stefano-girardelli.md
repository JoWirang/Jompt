# Atelier Nord North — Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, bold designer portfolios with a counting preloader, a rotating headline word, hover-swept work rows and count-up stats.

## Goal
Build a 1:1 replica of the Atelier Nord North home page (fictional, https://ateliernordnorth.example): the portfolio of a multidisciplinary digital designer based in São Paulo. One `index.html`, home page only. English copy verbatim.

## Rules
- Palette (visual estimates): black page #0D0D0D, white #FFFFFF text and lines, vivid pink #F53D7C accent (loader line, rotating word), red #FF4D4D work-row hover, grey #777777 secondary text. Terminal accent token #e22356.
- Type: bold heavy sans-serif for hero and work names (H1 clamp(2.6rem, 6vw, 8.4rem)), large stat numerals, small label text such as "(PORTFOLIO 2025)", "Scroll", "Menu". Generic font stacks.
- The source has a preloader: build it ("AN — PORTFOLIO", "LOADING ASSETS", counter to 100, pink line).
- No `<video>`: the hero artwork is a wide game-UI style CSS panel (its "$39.99" is artwork content, not a price). "WATCH DEMO REEL" is a button only. No cookie dialog, no external resources.

---

# Replica Specification

## §1 Identity
Atelier Nord North, designer portfolio (interfaces, brands, digital experiences). English. Desktop 1919×998 observed.

## §2 Preloader
Full-screen black: "AN — PORTFOLIO", "LOADING ASSETS", a counter 0 → 100 and a thin pink line that fills; then it lifts away.

## §3 Header
Fixed minimal header: logo "ATELIER NORD NORTH", label "(PORTFOLIO 2025)", "Menu".

## §4 Hero
Headline "ATELIER NORD NORTH" and "I'm Atelier Nord North" plus a rotating word cycling "brands", "products", "interfaces", "games", "apps", "experiences", "websites" in pink. Sub-copy about the design focus. Buttons "WATCH DEMO REEL" and "AVAILABLE FOR FREELANCE". "Scroll" label. Wide hero artwork panel (game-UI style, includes "$39.99" and "3,976 M" as artwork text).

## §5 Work rows
Five rows (name, title, year, category):
- "Framewise" — "The Art of Creation" — 2025 — Web Design
- "Nimbus Athletic" — "The World of Nimbus Athletic" — 2025 — Web Design
- "Cascade Cola" — "The World of Cascade Cola" — 2024 — Web Design
- "Pellucid Soda" — "The World of Pellucid Soda" — 2024 — Web Design
- "Mapleburger" — "The World of Mapleburger" — 2024 — Web Design
On hover a pink/red sweep fills the row, an "OPEN ↗" badge appears and a labelled preview panel follows the cursor.

## §6 Featured projects and stats
"Featured Project": "Framewise" — "The Art of Creation". Stats (count-up): "14+", "8+", "600+", "11". "Featured Project": "Nimbus Athletic" — "The World of Nimbus Athletic" with "VIEW CASE STUDY". "Work" categories with "VIEW ALL WORK". Second stats: "600+", "55", "12".

## §7 Awards and clients
"Selected Awards" (list; names not fully legible, show headings only). "Selected Clients": Nimbus Athletic, Cascade Cola, Pellucid Soda, Mapleburger, Macrosoft Systems.

## §8 About Me
"Hi, I'm Atelier Nord North — a multidisciplinary designer focused on interfaces, brands, and digital experiences." Button "MORE ABOUT ME".

## §9 Footer
Large "ATELIER NORD NORTH", email hello@ateliernordnorth.example, social "LinkedIn", "Instagram", "X", "© 2025 Atelier Nord North".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Preloader counter 0→100 + pink line | Counts and fills, then lifts | Verified | not recorded; use ~1.6 s |
| 2 | Load | Hero rotating word | Cycles the word list | Verified | interval not recorded; use 1.8 s |
| 3 | Scroll | Stats 14+/8+/600+/11 and 600+/55/12 | Count up | Verified | not recorded; use 1.2 s |
| 4 | Hover | Work row | Pink sweep + "OPEN ↗" | Verified | 0.7 s cubic-bezier(.16,1,.3,1) |
| 5 | Hover | Cursor preview panel | Scales 0→1, follows cursor | Verified | 0.6 s cubic-bezier(.16,1,.3,1) |
| 6 | Scroll | Blocks | Fade/slide reveal | Not verified | 1.1 s cubic-bezier(.16,1,.3,1) |
| 7 | Click | Menu | Clip-path open | Not verified | 0.8 s cubic-bezier(.77,0,.175,1) |

## Responsive
Only desktop observed. Under 900px the H1 uses clamp(2rem, 9.4vw, 5rem) and rows stack.

## What Does Not Exist
No service prices, no autoplay video in the build, no cookie dialog, no /pricing, /blog or /careers.

## Build
Single self-contained `index.html`, inline CSS/JS, CSS artwork placeholders; `prefers-reduced-motion` skips the preloader, rotation and count-ups.

## Verify
Copy verbatim; no external requests; preloader ends; hover sweep and cursor panel work.
