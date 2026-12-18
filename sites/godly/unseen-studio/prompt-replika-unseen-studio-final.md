# Axis Collective 18 — Brand, Digital & Motion Studio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who rebuilds an immersive, experimental studio site with a letter-flip intro, a googly-eye entry gate and a surreal 3D-style hero.

## Goal
Build a 1:1 replica of the fictional studio Axis Collective 18 (axiscollective18.example), based in the fictional cities of Harbourton and Kingsmere. One `index.html` with three views: home, Projects (`#/projects`) and Contact (`#/contact`, title "Contact Us – Axis Collective 18® | Axis Collective 18"). Home title "Axis Collective 18® – Brand, Digital & Motion". English copy verbatim.

## Rules
- Follow the newest live observation: intro → entry gate → hero "Creating the unexpected". Older notes ("Click & Hold" gate, "Scroll to play our 2025 Showreel") were contradicted and are not built.
- Colours are visual estimates: intro black #000 turning cream, home near-black #0a0a0a with near-white #f5f5f5 text, Contact pale pink #f6e6e6 with #1a1a1a text. No fonts are named; use a neutral system sans.
- No audio is played; "Toggle Sound" only flips a label. No `<video>`; the 3D diorama is drawn with CSS gradients.
- No skip button on the intro, no theme toggle, no conventional footer.

---

# Replica Specification

## §1 Identity
Axis Collective 18, a brand, digital and motion studio. Letter-spaced wordmark motif "A X I S" + "Axis Collective 18®".

## §2 Intro (letter flip, ~26 s)
Black full screen; one giant white letter at a time flips in at the centre (A at 0 s, X at ~6 s, I at ~16 s); dim tagline "Brand, Digital & Motion" below. At ~16 s the background flips black → cream, the letter turns black, the tagline full dark. At ~26 s the entry gate appears.

## §3 Entry gate
Two white oval "eyes" with dark pupils that follow the cursor; buttons "Enter — With Audio" and "Enter — Without Audio", then "Enter". Clicking reveals the home page with no visible curtain.

## §4 Home
- Nav: "Projects", "Studio", "Playground", "Journal", "Contact"; "Toggle Sound"; menu trigger opening an overlay "01 Index", "02 Projects", "03 Contact", "04 World".
- Hero: headline "Creating the unexpected" in a continuous glitch loop (clean → vertically sliced/wavy → clean). Buttons "Explore Our Capabilities" and "View our work".
- Surreal diorama: floating white arch, stone slab, small boat, large pearl-like sphere, red rock on water; only a subtle water shimmer moves. The hero is pinned while scrolling.
- Dark pill bottom-left "Our 2025 Wrapped" (static).
- Custom cursor: a small thin circle following the pointer.

## §5 Projects
Heading "Projects", grid "Our Work" with cards: BRIKO, Wildmeister, Earthkind, The Daily Ledger, VASK, Movers & Mixers, ZEVA. Cards show red/blue chromatic fringing and a slight tilt; small grey petal-like particles drift.

## §6 Contact (pale pink)
"Let's Talk" / "Send us an email hello@axiscollective18.example" / "Harbourton 5th Floor, 2 Quay Row, HB1 0ZZ" / "Kingsmere 3 Linden Square, KM1 0ZZ" / "0100 555 0100".

## §7 Bottom bar (all views)
"Axis Collective 18 WORLD ©2026", "Let's Talk", "Instagram", "LinkedIn", "X", "Vimeo".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Intro letter flip, black → cream at ~16 s | load | ~26 s total | verified |
| 2 | Googly eyes follow cursor | pointer | continuous | verified |
| 3 | Enter reveal | click | untimed | verified |
| 4 | Diorama water shimmer | auto | slow loop | verified |
| 5 | Headline glitch loop | auto | loop | verified |
| 6 | Custom circle cursor | pointer | continuous | verified |
| 7 | Pinned hero on scroll | scroll | — | verified |
| 8 | Project grid reveal with drifting particles | View our work + scroll | >4 s | verified |
| 9 | Menu overlay open/close | click | not recorded | verified (simple) |
| 10 | Nav rollover | hover | — | unobserved |

## Responsive
Only desktop observed; stack the grid and contact blocks under 760px.

## What Does Not Exist
Skip button, theme toggle, audio playback, conventional footer, legal links, search, cart, language switcher.

## Build
One `index.html`, inline CSS and JS, hash routing, intro + gate + glitch + cursor, reduced motion jumps straight to the gate and stops loops.

## Verify
- Intro reaches the gate; eyes follow the pointer; nav and overlay work; Contact is pale pink.
