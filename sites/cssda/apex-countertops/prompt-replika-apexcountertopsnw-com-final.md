# Lumen Craft Plus — Countertop Company (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Lumen Craft Plus site (https://lumencraftplus.example), a kitchen and bath countertop company serving Oregon & Washington, with a homepage and an About view, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim, including casing and punctuation.
2. Do not complete truncated About sentences (they end with "…").
3. The header is NOT sticky; it scrolls away.
4. Replace photos and the map with labelled CSS placeholders.
5. No cookie banner, no forms, no animation (all §8A rows are unverified, build static).
6. Use the system sans stack.

---

# Replica Specification

## §1 Identity
- Name: Lumen Craft Plus. Language: English. Type: countertop / kitchen and bath surfaces company (Oregon & Washington).

## §2 Palette and Typography
- Primary dark teal #002A32 (band and buttons), secondary #121313, background white with light grey #e7e7e7, black #000000.
- System sans-serif; bold plain headings, small labels. Buttons square (radius 0).

## §3 Header (not sticky)
- Site title "Lumen Craft Plus" (H1 link) left; nav "About", "Process", "Remnants", "Stock Quartz", "More", "Measuring Guide", button "Request Information".
- Nav hover: underline (offset .3em). Button hover: background to secondary.

## §4 Hero
- Labelled photos "Modern", "Compact", "Natural", "Minimalism"; heading "Lumen Craft Plus is here to provide peak quality and design work that fits your personality and aspirations".

## §5 Photo grid
- "Unique", "Functional", "Spacious", "Bright", "Updated", "Simple", "Dark", "Cozy".

## §6 Dark band
- "Transform your space with our comprehensive range of products for Lumen Craft Plus, Backsplashes, Outdoor Kitchens, Fireplaces, Shower Walls, Tub Decks and more".

## §7 Map section
- Map placeholder with info card: "Lumen Craft Plus", "Directions", "410 Quarry Lane, Fernbrook, Oregon 97000, United States", "+1 555-010-0142", "hello@lumencraftplus.example", "8AM–4PM", "Proudly serving Oregon & Washington", "Open Tuesday–Friday". Build the filled state.

## §8 Footer (dark)
- "Lumen Craft Plus", "About Us", "Process", "Remnants", "Stock Quartz", "Gallery", "Care", "Materials", "Edge Profiles", "FAQ", "Call us (555)010-0142", "410 Quarry Lane, Fernbrook, Oregon 97000, United States", "hello@lumencraftplus.example", "© 2023 Lumen Craft Plus", "OR CCB# 000000 | WA# LUMENCC000XX".

## §9 About view
- "About Lumen Craft Plus", "Something you should know about Lumen Craft Plus…", "We're dedicated to providing exceptional countertop solutions…", "Our mission is to build a better customer experience…", "We believe in the importance of supporting one another…".

## §8A Motion Table
| # | Trigger | Element | Status | Build |
|---|---|---|---|---|
| 1 | Load | Hero photos | Not verified | Static |
| 2 | Scroll | Photo grid | Not verified | Static |
| 3 | Hover | "About" link | Not verified | Underline only, no transition |
| 4 | Hover | "Request Information" | Not verified | Background swap, no transition |
| 5 | Load | Map info card (loading) | Not verified | Shown filled |

## Responsive
- Breakpoints 600/768/782/1040/1168px. Only desktop observed.

## What Does Not Exist
- No cookie banner, privacy link, sticky header, forms or animations.

## Build
- One self-contained index.html with Home and About views, inline CSS/JS, CSS placeholders, reduced-motion support.

## Verify
- All copy present; header scrolls away; About view opens from nav; no external requests.
