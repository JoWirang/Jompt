# Ridgeline 547 — Creative Agency Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a Nordic creative agency homepage exactly as specified.

## Goal
Build one self-contained index.html replicating Ridgeline 547 (ridgeline547.example): a minimal header, large statement, showreel area, six service tiles, recent news, philosophy intro, staggered Work list, studio-life gallery and a footer with a marquee.

## Rules
- Text verbatim from below; the intro is a summary, do not expand.
- Inline CSS/JS only; no external fonts, images, video, iframes or libraries. Grotesque generic sans.
- Media are labelled panels; the showreel area is a blank white rectangle with a button.
- No cookie banner, no testimonials, no prices.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Ridgeline 547 — "A New Type of Interference". English, based in Nordby, Norway.
- Palette: white #fff, black #000, light grey #d5d5d5, yellow #ffd511, amber #E8A803, grey #868686.
- Radius 8px on tiles; easing cubic-bezier(.65,.05,.36,1) everywhere.

## §2 Header
"Menu" + nav "Home", "About", "Studio Life", "Contact".

## §3 Statement & showreel
- Display text (not h1): "We solve complex brand problems for companies with unreasonable ambition."
- Large blank white showreel rectangle + button "Watch full showreel".

## §4 Service tiles
"Advertising", "Design", "Digital", "Strategy", "Podcast", "TV".

## §5 Recent news
"Recent news" — "Buildmart to Ridgeline 547" (label "New client").

## §6 Philosophy
"Our name is our philosophy — Ridgeline 547 stands for A New Type of Interference." Summary: a creative company that challenges the conventional, sees possibilities where others see problems, and works across the six areas above. Link "Philosophy".

## §7 Work (staggered two columns, in order)
- "Opening doors" — "Opening doors, creating value" — "2026, Design"
- "Ulvhaug" — "The brand that walks the walk" — "2025, Design"
- "Building a digital home for the next generation of investors"
- "Requiem for Solveig" — "Solveig lives on" — "2025, Design"
- "The Nordic Public Broadcaster" — "Solveig Lives On: A story told in fragments"
- "Kamp — Borgerkrigen i Nord"
- "Luckily we only charge cars" with button "Listen on Podcasts"

## §8 Studio life
"The line between work and play is where the best ideas live." Captions: "Dancing at the office", "Running in the office", "Hiking in the high mountains", "Dinner and drinks at the office", "Party in the office", "Playing padel", "Playing in the office", "Playing at the office". A central photo moves over the heading on scroll (parallax).

## §9 Footer
"hello@ridgeline547.example"; "Nordby — Fjordgata 10 — 0000 Nordby, Norway"; "(+00) 555 00 666"; "Copyright © 2026 Ridgeline 547"; links "Home", "About", "Studio Life", "Contact", "Instagram", "Facebook", "LinkedIn", "Handbook", "Brandbook", "Eco-lighthouse", "Privacy Policy"; marquee "A New Type of Interference".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Sections | enter view | fade in (opacity 0→1) | .3s | cubic-bezier(.65,.05,.36,1) |
| Links/tiles | hover | color/background | .4s | cubic-bezier(.65,.05,.36,1) |
| Studio photo | scroll | parallax over heading | scroll-linked | — |
| Footer marquee | load | horizontal loop | not recorded (build 20s) | linear |

## Responsive
Breakpoint 48em: tiles 2 per row, Work single column.

## What Does Not Exist
No h1 on the homepage, no prices, no cookie banner, no testimonials.

## Build
Single index.html, inline CSS/JS.

## Verify
Statement, showreel button, six tiles, seven work entries, eight captions, footer and moving marquee.
