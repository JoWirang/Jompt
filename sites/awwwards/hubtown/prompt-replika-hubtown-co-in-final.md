# RelayFlow Collective — Chapter-Scroll Real Estate Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, architectural property-developer sites: giant pale capitals, a hairline frame around the viewport and one luminous 3D object that changes by chapter.

## Goal
Rebuild the site of RelayFlow Collective, a fictional real estate developer from the fictional city of Navaridge (relayflowcollective.example), as one `index.html` with the home page and `#/about`. Title: "RelayFlow Collective | RelayFlow Collective Real Estate RelayFlow Collective in RelayFlow Collective".

## Rules
- Copy text verbatim, including repetitions. Capitals stay capitals.
- Only chapters FUTURE and INNOVATION have content. COLLABORATION, EXCELLENCE, PURPOSE and LEGACY are rail labels only; do not invent copy for them.
- Counter final values were unreadable: show rolling digit wheels, never a number.
- Truncated About paragraphs end where they were cut (shown with an ellipsis).
- No prices, listings, project names, forms or cookie banner.
- Colours and fonts are described in words; use generic grotesque and monospace stacks.

---

# Replica Specification

## §1 Identity
Company profile for a property developer. Pages: home and About; "PROJECTS", "CAREERS", "CONTACT", "NEWS" and "LOGIN" lead to unobserved places.

## §2 Colours and type
Very dark navy/black (#020A19); bright glowing blue for the cube; pale blue-grey giant capitals (#D5E0FF); small spaced capitals for nav and rail; thin pale frame lines; About has bright blue light streaks on black.

## §3 Loader
Dark navy: "0%" counting up, "LOADING CONTENT", a row of small squares. (Original ~15s; shorten.)

## §4 Header and bottom bar
Top left wordmark "RelayFlow Collective" with a small cube replacing part of a letter. Top right "ABOUT", "PROJECTS", "CAREERS", "CONTACT", "NEWS", dark button "LOGIN", light button "MENU". Bottom: "SOUND OFF" (left), "SCROLL TO EXPLORE" (centre), "CHAT WITH US" with a message icon (right); a small line "CLICK TO ENABLE AUDIO". Left rail: "FUTURE", "INNOVATION", "COLLABORATION", "EXCELLENCE", "PURPOSE", "LEGACY" (last one fading into the glittering ground).

## §5 Chapter FUTURE
Dark blue night landscape, glowing blue cube floating above it, sparkling particles, giant "WE BUILD THE FUTURE OF REAL ESTATE", small bottom-centre button "EXPLORE OUR PROJECTS" (the page structure spells it "EXPLORE OUR PROJECWX").

## §6 Chapter INNOVATION
Heading "WE LEAD THE WAY IN DEVELOPMENT"; the cube becomes a taller translucent glass form; rail highlights INNOVATION.

## §7 About (`#/about`)
- Hero "SHAPE THE FUTURE" over flowing blue light streaks; sub-line "REVERED AS ONE OF THE MOST RELIABLE REAL ESTATE DEVELOPERS IN RelayFlow Collective"; bottom bar now reads "SOUND ON".
- "RelayFlow Collective has helped shape the city for over 40 years and we're just getting started."
- "Formerly known as Amberline City RelayFlow Collective, RelayFlow Collective is one of RelayFlow Collective’s RelayFlow Collective real estate companies, wit…"
- "Being an Industry Leader our vision is to be the creator of value and enduring experiences for custo…"
- "With every project, we aim to create spaces that matter, and we know it takes exceptional people to…"
- Counters: "COMPLETED PROJECTS — Delivered across Commercial, Residential, and mixed-use projects.", "ONGOING PROJECTS — Under construction in urban and suburban areas.", "UPCOMING PROJECTS — Planned for future developments and expansions."
- "Our Values": "At RelayFlow Collective, every square foot tells a story. Join us and be part of transforming ideas into iconic s…", "We’re a close-knit team of doers, thinkers, and creators. At RelayFlow Collective, you’ll find a workplace that v…", "RelayFlow Collective is guided by core values of teamwork, innovation, consistency, and transparency. The company…", "We’re invested in your growth. With learning opportunities, mentorship, and challenging assignments,…", "From site engineers to sales teams, every voice is valued here. We believe diverse perspectives lead…"
- "Work with us" — "We are not just real estate developers. We are inventors, architects, engineers, designers, city pla…" — "LEARN MORE" — "SCROLL TO EXPLORE".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Loader percentage | load | not recorded | verified |
| 2 | Glowing cube and particles | time | not recorded | verified |
| 3 | FUTURE → INNOVATION scene and rail highlight | scroll | not recorded | verified |
| 4 | "ABOUT" opens About, "SOUND ON" | click | — | verified |
| 5 | Counter digit wheels roll | About load | not recorded | verified |
| 6 | Wordmark letters draw in | load | 1s cubic-bezier(.2,0,0,1), delay 0/67ms | measured |
| 7 | Fades | load | 0.1s | measured |

## Responsive
Desktop only observed; breakpoints at 480, 768, 1024 and 1366px and above. Below 768px the nav collapses to "MENU" and the rail turns horizontal. No rounded corners anywhere.

## What Does Not Exist
Prices, property listings, project names on home, cookie banner, forms, checkout, audio playback.

## Build
One `index.html`, inline CSS/JS/SVG, hash routing. Reduced motion: no loader count, static cube, no particle twinkle or streak flow.

## Verify
- Scrolling home moves the rail highlight through all six labels, with copy only for the first two.
- The About counters never show a final number.
