# Halftone Studio House — Agency company profile / single-page app (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Halftone Studio House site (halftonestudiohouse.example), an independent design studio, as a 1:1 replica of what was observed: a timed, full-screen, dark single-page experience. Observation: 22–23 Nov 2026, desktop only. All hex values are visual estimates.

## Rules
- Copy text verbatim; keep all-caps text in caps. The display title is written "Halftone Studio House*studio" (asterisk used as a dot). "Brands that get that text." keeps its final full stop.
- Do not change numbers: "SINCE 2008", judge score 8.33.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges, marquee or arrows. Do not invent the small top-left text of the entry gate, the content of "The studio", or an email address.
- Keep the interaction model: the opening sequence is timed; choosing an item in the Cmd+K search does NOT change the URL; the gallery is a 3D space, not a click carousel.
- Single page only. Keep element positions: "JOY THROUGH DESIGN SINCE 2008" top-right, "Pause motion" bottom-right, audio pill bottom-right.
- Display type is bold lowercase grotesque — never thin, never all caps.
- Replace every photo with a generated/mock image of the same composition and log it as a difference. Never autoplay music.
- If unsure, choose the closest version and list it as uncertain.

---

# Replica Specification

## §1 Identity
Halftone Studio House — halftonestudiohouse.example. Tagline: "Design that makes you unmistakable". CSSDA Website of the Day 20 Nov 2026 (UI 8.37, UX 8.27, Innovation 8.36, judge 8.33); category Agency; tags Animated, Full Screen, Video & Sound. English only.

## §2 Structure and palette
One page, no visible menu; navigation via a Cmd+K search window listing: Intro, Moments, Our work, The difference, The studio, Let's talk (window). Black background #000000–#0A0A0A, white text, bright yellow accent #FFD400 (rounded-square smiley "g" logo), dimmed photography, grey #8A8A8A audio pill, black "ctrl K" and mail pills. Large radii everywhere (preloader frame, logo, pills). White circular cursor dot. Generic sans-serif only.

## §3 Preloader
Text "GETTING THINGS READY" in a rounded black frame over a dimmed party photo. No percentage or progress bar.

## §4 Entry gate
Full-screen dimmed photo. Giant white lowercase title "Halftone Studio House*studio". Top-right: "JOY THROUGH DESIGN SINCE 2008". Centre white pill button: "Enter studio — COOKIES ON / SOUND ON" with a sound icon; tooltip "Enter without cookies". Bottom-right: "Pause motion".

## §5 Opening sequence (#/opening)
Full-bleed dimmed photo; top bar with yellow "g" logo left, black "ctrl K" and mail pills right. Big white line: "Brands that get that text." Notification cards arrive one by one — "FAMILIAR STRANGER — Hey, who made your brand?", "SOMEONE WHO KNOWS", "THE ONE WHO SAID NO — Someone just sent me your brand.", "A FRIEND OF A FRIEND" — then collapse into a layered stack. Link: "Continue to our work ↓". Grey audio pill bottom-right (track "Nightfall by Rowan Tabor", shown with a "Pause" control).

## §6 Moments (#/moment)
Black transition into "WE DESIGN for THAT MOMENT." over a slowly drifting ring of 3D photos. Instructions: "Drag to rotate and move gallery, use arrow keys to navigate and Home to reset" and "DRAG TO EXPLORE · SCROLL TO CONTINUE" / "Pause motion".

## §7 Our work (/projects/)
Endless tilted 3D gallery of duplicated project tiles: "OMRA", "Arcadia Row", "Grand Voyage Digest", "Egon", "Inspiration", "Noelle", "Sabine", "Greta", "Aurora", "Mila"; "Back" / "Continue" buttons and "Pause motion". Hovering a tile brightens it and brings it forward while neighbours dim.

## §8 The difference and The studio
The difference (/approach/): "You already know the difference. Between a brand that fits and one that defines." — words brighten from grey to white as you scroll; the lower paragraph stays grey. The studio: content not recorded.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Preloader | Load | "GETTING THINGS READY" over dark photo | — | Verified |
| 2 | Entry gate | Click | Enter with cookies+sound or "Enter without cookies" | — | Verified |
| 3 | Notification cards | Auto | Cards arrive in turn, then collapse to a stack | ~6 s | Verified |
| 4 | Music + "Pause" | On enter | Music already playing; do not autoplay in the replica | — | Verified |
| 5 | Black transition to #/moment | Click "Continue to our work ↓" | Fade to black, then photo ring | — | Verified |
| 6 | 3D photo ring drift | Idle | Photos drift/rotate slowly, new ones enter from the edge | — | Verified |
| 7 | Scroll to /projects/ | Scroll | Endless tilted gallery; "Continue" goes to /approach/ | — | Verified |
| 8 | Tile hover | Hover | Tile brightens and comes forward, neighbours dim | — | Verified |
| 9 | Word brightening | Scroll | Grey → white word by word | — | Verified |
| 10 | Cmd+K search | Click / keys | Six items; URL unchanged | — | Verified |
| 11 | Drag / arrow keys / Home | Drag / keyboard | Rotate or reset gallery | — | Not observed |
| 12 | "Pause motion" | Click | Should stop motion | — | Not observed |

## Responsive
Desktop only observed. Tablet/mobile unverified — keep the layout fluid, do not invent designs.

## What Does Not Exist
No visible menu, no forms, no CTA besides the entry button, no cookie consent banner beyond the entry button/tooltip, no newsletter, login, cart, prices, pagination, language switch, dark/light toggle, footer, email address, phone or social links.

## Build
One self-contained HTML file with inline CSS/JS: preloader → entry gate → opening → moments → our work → difference → studio as an advanceable sequence. Replace the WebGL gallery with the closest static/CSS 3D representation and log it. Generic font stacks, CSS-gradient photos, no audio, respect prefers-reduced-motion.

## Verify
Compare side by side, step by step. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/interaction model, to missing or invented elements, to paraphrased text, to small details.
