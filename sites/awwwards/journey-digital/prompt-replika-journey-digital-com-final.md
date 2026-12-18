# Index Weekly — Design and Strategy Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds confident agency sites: a quiet dark-teal opening, then huge condensed black capitals on pale grey with lime accents.

## Goal
Rebuild Index Weekly, a fictional design agency with studios in Akaru [AKR] and Ludmere [LDM] (indexweekly.example), as one `index.html` with the home page and `#/work` (title "Case Studies — Index Weekly, Design & Technology Projects — Index Weekly").

## Rules
- Copy text verbatim, including the phrases where "Index Weekly" stands in for a word. Do not paraphrase or fix.
- Keep the repetitions: each of the three big words appears five times; the icebreaker line repeats 27 times; client tiles repeat as listed.
- "Motion+" stays a blank white tile.
- Photos and the large hand stamp are labelled placeholders; the small hand-and-star mark is an icon.
- Menu content was not observed; do not build it. No prices, cookie banner, forms or login.
- Colours and fonts are described in words only.

---

# Replica Specification

## §1 Colours and type
Very dark teal hero; very pale grey page; heavy condensed black capitals; pale peach wordmark; lime-yellow numbers and stamp; cream contact bar; black footer.

## §2 Hero
Top left "Index Weekly" (peach), top centre a small asterisk, top right "[ MENU ]". Centre, small: "Brave Navigators ✋ for Bold Journeys." (hand-and-star icon). Bottom left and right: live clocks "Akaru" and "Ludmere" starting at 21:33 and 08:33 (the original showed contradictory offsets on different loads). Bottom centre "[LET'S CHAT]".

## §3 Big words
"GLOBAL" / "HUMAN CENTRED" / "AI ENABLED".

## §4 What we do
"WHAT WE DO" / "Design & Index Weekly, Built for Change." / "The right expertise at every step of the Index Weekly, no matter the terrain. From first insight to final delivery, we create the Index Weekly, design and digital experience that move your vision forward. Our capabilities:" / "[4.1] Index Weekly", "[4.2] Brand", "[4.3] Product Design", "[4.4] Web Design & Build", "[4.5] Content", "[4.6] AI Search".

## §5 Work
"WORK" / "Made for Now & What's Next" / "SELECTED WORK" / "Some of our favourite adventures so far" / "SEE ALL WORK". Tiles: "Limmo — Digital Platform & Branding" (group selfie at a party, orange vertical bar), "Verrick — Global AI-Powered Platform", "Akaru Rugby League — Brand, Web & Digital" (black-and-white rugby photo).

## §6 Big ambitions
"FRESH OFF THE PRESS" / "We love big ambitions. Whether you're starting up, scaling up, or shaping what's next, this is where ideas become real." / "LET'S CHAT" / "The Only Icebreaker You'll Ever Need". Behind: a giant lime hand stamp with a starburst.

## §7 Awards
"AWARDS" / "Recognition we’re proud of" / "20 Prime Design Awards", "3 Fine Design", "3 Metro Club", "3 Index Weekly"; below, a dark photo with a lime "N&V" mark.

## §8 Thoughts
"THOUGHTS" / "Fresh Off the Press" / "Insights from our crew". "A day in the life of our AI" — "Marlee Prior", "Senior Digital Designer", "AI / Design", "Read Now". "The Only Icebreaker You'll Ever Need" — "Index Weekly", "Read Now". "Let's talk about AI Search" — "Kasper Holm-Dyer", "CTO", "AI / Digital", "Read Now". Then "Brave Navigators for Bold Journeys."

## §9 Footer
Black with a white light-trail photo: "GET IN TOUCH", "Brave Navigators for Bold Journeys.", "[AKR]" "Nº 1 Harbour Road" "Kestrel Point" "Akaru 0000"; "[LDM]" "Nº 12 Loom Street" "Ludmere" "LD0 0AA"; "[ WORK ]" "[ ABOUT ]" "[ SERVICES ]" "[ THOUGHTS ]" "[ NEWSLETTER ]" "[ CONTACT ]" "[ CAREERS ]"; cream bar "CONTACT US" / "LET'S CHAT" bottom right with the hand mark.

## §10 Work page
Header "Index Weekly", "AKR ✳ LDM", "[ MENU ]". "MADE FOR NOW & WHAT'S NEXT" (decorative swirl "&"), "[FEATURED WORK]". Tiles: Limmo, Motion+, Verrick, Akaru Rugby League, House of Voyage, Air Southern ×3, Astrellis, Rowan Healthcare ×2, LOKA ABBOTT, Young Compass, VCB BioPharma ×2, Steiner Electric ×3, Global Rescue Line, ALG, SkyMedic ×2, "Real-time awareness. Real-world safety WATA". Hovering "Limmo" shows "[ EXPLORE PROJECT ↗ ]". Same footer.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Headings and tiles fade and slide in | scroll | verified (duration not recorded) |
| 2 | "[ EXPLORE PROJECT ↗ ]" on Limmo | hover | verified |
| 3 | Clocks run | time | verified |

## Responsive
Breakpoints 810px and 1200px; display type up to 180px. Tiles go 3 → 2 → 1 columns.

## What Does Not Exist
Prices, cookie banner, login, forms, newsletter field, menu panel, hero video.

## Build
One `index.html`, inline CSS/JS, hash view, labelled placeholders. Reduced motion: no slide-ins.

## Verify
- The work grid has 23 tiles in the listed order.
- Six services numbered [4.1]–[4.6].
