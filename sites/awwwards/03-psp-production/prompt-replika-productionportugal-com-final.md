# Monograph House — Film Production Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold production-company sites: heavy condensed uppercase type, black/white/hot-pink blocks and scroll-scrubbed reveals.

## Goal
Build a 1:1 replica of Monograph House, a fictional senior-led film and commercial studio. One `index.html` with a long home view and hash views for Directors, Clients, Locations, About and Contact. English copy verbatim.

## Rules
- Copy text and casing exactly, including the spelling "SIB: INTERNACIONAL".
- Keep "115+", "~80 projects", "25+ years", "+000 200 000 660".
- Work is a home section (anchor), not a page. Clicking a work row never navigates; it jumps the hero reel.
- The selected row is inverted (white background, black text) — not underline or chip.
- The pink headline is revealed by white block masks scrubbed by scroll, not by a plain fade.
- Do not invent the intro paragraph, the quote, extra project titles or numbers for the long-format list.
- No added popups, cookie banner, newsletter, forms or back-to-top. Media are labelled placeholder boxes; no external requests; generic fonts only.

---

# Replica Specification

## §1 Identity
Monograph House — https://monographhouse.example — film production services. Site of the Day 18 Nov 2026, 7.33/10; Developer Award 7.56/10. By Quillon & Rhea Marsh. Description: "Monograph House is a senior-led film & commercial studio based in Northmere & Valmarin, with 25+ years of experience in film & commercial production service."

## §2 Look
Black #000000, hot pink #FF0063 (both published), white text. Square corners, no shadows. Display: heavy condensed uppercase. Labels in brackets. Green corner brackets mark hovered rows.

## §3 Preloader
A solid hot-pink screen with no text or percentage, then it wipes away.

## §4 Header
Left "MGH° PRODUCTION". Right: "[ WORK ]" "[ DIRECTORS ]" "[ CLIENTS ]" "[ LOCATIONS ]" "[ ABOUT ]" "[ ENG ]" "[ CONTACT US ]". Hovering "[ WORK ]" opens "[Commercials]" / "[Long Format]".

## §5 Hero reel
Fullscreen auto-advancing reel (a new scene about every 5 seconds). Two lists side by side:
- "recent commercials": 01 VELTMANN MARLIN / 02 SNAPIT HOKUTO WIDEFLIP / 03 KAZEHA WASP 1000 / 04 STATE OF CRAFT / 05 ALTAVE SNAKE HIPS / 06 GALERIAS NORTE / 07 LUMAVEX QLED
- "recent long format" (unnumbered): TIDE SISTERS / SIB: INTERNACIONAL / RIDE WITH NOLAN REEVE / NIGHTSHADE ACADEMY / VAULT RUN: SEASON 5 / SEA OF HOURS / YOU CAN DANCE NORTHMERE
A white progress bar fills beside the playing row. A pink media block on the right names the playing project; for the first one: "VELTMANN MARLIN / Made by TBC / Director Dario Quint". Controls "BACK" and "NEXT".

## §6 Headline, intro, socials
"WE BRING EVEN THE MOST CHALLENGING BRIEFS TO LIFE — WITHOUT STRESS". The intro paragraph about the senior executive producers was not recorded: show a bracketed marker. Socials: "[ X/TWITTER ]" "[ FACEBOOK ]" "[ INSTAGRAM ]".

## §7 Pink section
Hot-pink flood spanning several screens. Giant white headline "®WE'RE A LEADING PREMIUM FULL-SCALE [PRODUCTION] SERVICE [PARTNER]". Small film still: a dark doorway with a car outside. Small text "Film · TV · Commercials · Photography" and "Senior-led. Fast. Seamless". The filmmaker quote was not recorded: marker only.

## §8 Clients
"115+ BRANDS ALL AROUND THE WORLD". Pills: "TMK", "Elsewhere", "Altillo", "Tempo Films", "Quay", "vrnfilm", "Wafer".

## §9 Footer
A black halftone-dot band leads into "SKIP THE HESITATION. COME SAY HI". Email hello@monographhouse.example. Northmere: "RUA DOS FARÓIS 16, 0000-000 PORTO ALVA", "+000 200 000 660". Valmarin: "PASSEIG DEL FAR 17 CORVIA 000000". Links "Terms & Conditions", "Privacy policy".

## §10 Other views
Clients: headline and pills. Contact: footer contact details. Directors, Locations, About: same header and footer with "[Content not recorded in observation]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Pink preloader | load | verified |
| 2 | Reel auto-advance with progress bar | auto | verified |
| 3 | "NEXT" white flash, then next clip | click | verified |
| 4 | Row click jumps the reel | click | verified |
| 5 | Green corner brackets (the video does not change on hover) | hover | verified |
| 6 | "[ WORK ]" dropdown | hover | verified |
| 7 | White block masks clear as you scroll | scroll | verified |
| 8 | Halftone transition into the footer | scroll | verified |
| 9 | Parallax | scroll | unverified (not built) |

With `prefers-reduced-motion`: no preloader, no auto-advance, headline masks already cleared.

## Responsive
Only desktop was observed. Under 800px stack the two lists and pink block, keep headlines inside the viewport.

## What Does Not Exist
Forms, popups, cookie banner, newsletter, login, cart, prices, pagination, search, audio, map, theme toggle, chat, back-to-top.

## Build
One `index.html`, inline CSS and JS, hash views, labelled video placeholders for the reel.

## Verify
- 14 titles match exactly; selected row inverted; NEXT and BACK move the selection.
- Scrolling the pink section uncovers the headline.
- No external requests, no video tags.
