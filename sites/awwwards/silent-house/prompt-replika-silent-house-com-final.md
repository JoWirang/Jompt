# Broadsheet — Live Production & Design Group (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean white corporate showcase sites for entertainment companies: big sans headlines, full-width stage footage, numbered division blocks and a full-bleed work carousel.

## Goal
Build a 1:1 replica of the Broadsheet site (fictional, https://broadsheet.example): a global production and design group of three companies (Studios, Productions, Touring) for live shows, film, streaming, broadcast and touring. One `index.html` with the home page and an About view (opened from "About", with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including "↳" and "↗" glyphs.
- Colour and type in words only: white header, hero, sections and footer with black text; a dark full-width stage reel lit pink, red, blue and green; large colour photographs. Headings: large black sans-serif. Generic font stacks, invented hex values.
- The stage reel and all photos are CSS placeholders (changing gradient frames for the reel). No `<video>`, no external resources.
- The source shows a small cookie strip at the bottom; it is not built. The "Types of work" captions and About team names are unreadable and not built.
- No forms, no login.

---

# Replica Specification

## §1 Identity
Broadsheet, production and design company. English. Desktop observed.

## §2 Navigation
"Broadsheet", "Work", "Studios", "Productions", "Touring", "About", "Play Reel", "Let's talk". Hovering "Work" opens an instant white dropdown (Work underlined): "Concert Tours", "Streaming", "Residencies", "Feature Films", "Sports Entertainment", "Festivals", "Broadcast", "↳ All Work".

## §3 Hero
Large white hero: "Three unique companies under one roof, creating experiences you'll never forget." Buttons "Browse all work" (no hover change) and "Play Reel".

## §4 Stage reel
Dark full-width reel whose frames change: stage lighting, close-up, green smoke, fireworks, orange-red-blue gradient. Parallax on scroll.

## §5 Divisions
- "1" "Studios" — "We collaborate with artists and brands to redefine the visual experience. ↳ Learn More" — project "Ashby Vale — Championship Halftime Show" / "Studios".
- "2" "Productions" — "We develop and produce innovative programming across all film, streaming, broadcast & digital media. ↳ Learn More" — "Streamly Premiere 2025" / "Productions, Studios".
- "3" "Touring" — "We deliver extraordinary live experiences to audiences across the globe. ↳ Learn More" — "Marlow Brothers — Greetings from Your Hometown Tour" / "Touring, Studios".

## §6 Work carousel (full-bleed, prev/next)
"1/4" "Corner Street Boys — The Orb Desert City" "Studios"; "2/4" "Tessa Vale | The Chapters Tour" "Productions"; "3/4" "The Performer Awards Presented by the Screen Guild" "Productions"; "4/4" "Tyrell, The Maker — CHROMAFIELD Tour" "Studios".

## §7 Press
"Press", "View all Press". Items: "Broadsheet Group named one of "The 20 Most Creative Companies in the World" by Gentry" "Read ↗"; "Broadsheet's Alex Renwick and Bram Holloway named two of Chartline's Touring Power Players 2026" "Chartline" "Read ↗"; "Inside Bram Holloway's Spectacular Visions for Tessa Vale, No Question, and more" "Tumbling Rock" "Read ↗".

## §8 Types of work and photos
"Types of work" with four large photos (captions unreadable), then a band of large photos.

## §9 Footer
"Have a project in mind? We're ready to collaborate." "hello@broadsheet.example". "Discover": "Work", "About", "Press". "Divisions": "Studios", "Productions", "Touring".

## §10 About view
"From our house to the world's stage." "Broadsheet is a global award-winning production company & design firm that operates as a hub for creative excellence." "Meet our team" "26".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / autoplay | Stage reel | Frames change, parallax on scroll | Verified | not recorded; use a 12 s cycle |
| 2 | Scroll / buttons | Work carousel | Slides 1/4 to 4/4 | Verified | not recorded; use 8 s per slide |
| 3 | Hover "Work" | Dropdown | Appears instantly | Not verified | instant |
| 4 | Hover "Browse all work" | Button | No change | Not verified | — |
| 5 | Load | Page | Brief white blank, then hero | Not verified | — |

## Responsive
Desktop only observed. Under 1024px the nav collapses to "Broadsheet" and "Let's talk", division blocks stack.

## What Does Not Exist
Cookie strip (not built), forms, login, prices, readable type-of-work captions, team names.

## Build
One `index.html`, inline CSS/JS. CSS keyframe gradient reel, translateY parallax, carousel with prev/next and auto advance, hash view for About. `prefers-reduced-motion` stops the reel, parallax and auto advance.

## Verify
- Nav, dropdown, divisions, carousel and press copy verbatim.
- Dropdown opens on hover; carousel counter matches slide; About opens and returns.
- No `<video>`, no external requests, no cookie banner.
