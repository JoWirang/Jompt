# Iris Lindholm Prime — Game Audio Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds immersive, dark single-page-app portfolios: a preloader, an enter gate, a scroll-driven night landscape and quiet serif typography on deep navy.

## Goal
Build a 1:1 replica of the Iris Lindholm Prime site (fictional studio crafting sonic experiences for video games, https://irislindholmprime.example): homepage plus the Projects, Studio and Contact views, switched in one `index.html`. English copy verbatim.

## Rules
- Copy verbatim, including capitals.
- The 3D terrain fly-through becomes a layered CSS/SVG night landscape that moves as you scroll (no WebGL, no canvas libraries). Reels are a labelled dialog panel, never `<video>`. Photos are labelled panels. No sound.
- The source has a preloader and an intro gate: include both, shortened (about 2 s).
- No external resources; generic stacks: regular-weight serif headings, light letterspaced sans labels.
- Colours in words: near-black and dark navy, steel-blue fog, white serif text, coloured light columns (pink, purple, blue, orange, yellow, green, cyan).

---

# Replica Specification

## §1 Identity
Iris Lindholm Prime, game audio studio. English. Observed on desktop 1920×998.

## §2 Preloader and gate
Near-black screen, thin horizontal line, large white percentage bottom left, rotating word bottom right "Iris Lindholm Prime" → "AUDIO" → "Iris Lindholm Prime". Then the gate: large serif "Iris Lindholm Prime" centred on textured dark blue-grey, with outlined pills "ENTER WITH SOUND" and "ENTER WITHOUT SOUND". The gate does not return within the session.

## §3 Nav (fixed, every view)
Circular mark + letterspaced "Iris Lindholm Prime" left; centre "PROJECTS", "STUDIO", "CONTACT"; small round "SOUND" ON/OFF control right.

## §4 Homepage (one section only)
Full-screen night landscape: terraced rings around a hollow, dark pines, a pale glowing lake, columns of coloured light. H1 fixed, three lines, white serif: "Building unforgettable sonic experiences". "EXPLORE OUR WORK" bottom left above a small outlined square with three lines (both go to Projects); the link fades out on first scroll and does not return. Scrolling only moves the camera forward; no footer.

## §5 Projects
Rows separated by hairlines; serif title (muted blue-grey when idle), year, client, outlined "REEL" pill with a play triangle. Rows fade in after load. Rows: "Winds Over Hollow" — 2026; "Tailor Made" — 2025 — "Velum"; "Seekers of Cloudmere" — 2025 — "Elowen Games, Inc"; "Voyagers of Vela" — 2025 — "Canopy Games"; "Shopkeep Mage" — 2024 — "Jelly & Tea"; "Brawlverse" — 2024 — "Playerside Games"; "Spires" — 2024 — "Moonlit Inc."; "Uprooted" — 2024 — "90 Plus Games"; "Overlive" — 2023 — "Gamecraft Studio"; "Starfall: Knight Survivor" — 2023 — "Rebound Entertainment"; "Pallora" — 2023 — "Singular Six"; "Delta Strikers" — 2022 — "Voyage Interactive"; "Alcorn" — 2021 — "The Alcorn Company"; "Starfall Knight: Fallen Order" — 2019 — "Rebound Entertainment"; "Legion of Legends" — 2017 — "Rally Games". REEL opens a full-screen dialog with "CLOSE". Bottom: "TO OVERVIEW", "© Iris Lindholm Prime 2026".

## §6 Studio
Split: 40% textured dark-blue panel / 60% charcoal. "STUDIO" — "Great audio is more than great sounds." — "Audio only feels good when the systems behind it work. We put as much care into how audio plays back as into the audio itself, and we're happy to own all of it from the first sound to the final mix." "SERVICES" 2×2: "Sound Design", "Music", "Implementation", "Audio Direction" with their paragraphs. "FACILITIES" photo panel; "Experience you can hear" — "No juniors, no training people while on your project. The people making your sound have shipped at every scale, from solo indie to AAA."; "We finish what we start" — "Studios have changed publishers, lost funding, and restructured mid-project. We stayed to the end of every one." Button "TECHNICAL SPECIFICATIONS"; "← GO BACK".

## §7 Contact
"CONTACT" — "Get in touch" — "We'd love to hear about your game. We set the bar high, and we work best with teams who do the same. Tell us what you're building." Large underlined serif "hello@irislindholmprime.example". "← TO OVERVIEW"; pills "PROFILE", "REELS". No form.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Preloader | Percentage counts, word rotates | Verified | about 10 s in source; use 2 s |
| 2 | Scroll | Landscape | Camera flies forward/down; reverses on scroll up | Verified | scroll-linked |
| 3 | First scroll | "EXPLORE OUR WORK" | Fades out, never returns | Verified | not measured; use 0.5 s |
| 4 | Enter Projects | Rows | Delayed fade-in | Verified | about 5 s in source; use 0.8 s after 0.6 s |
| 5 | Click REEL | Dialog | Opens full screen, CLOSE returns | Verified | instant |

## Responsive
Desktop only observed; Studio/Contact split stacks below 900px.

## What Does Not Exist
Footer on the homepage, sigil, map, contact form, audio playback.

## Build
One `index.html`, inline CSS and JS, hash views (#, #work, #studio, #contact). `prefers-reduced-motion` skips the preloader and landscape motion.

## Verify
Copy matches; views switch and return; no `<video>`/`<audio>`, no external requests.
