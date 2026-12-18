# Freja Lind West — Architecture Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an architecture studio website exactly as specified.

## Goal
Build one self-contained index.html replicating Freja Lind West (frejalindwest.example): a pale-grey contact header, a white navigation bar, a full-screen project slideshow advanced by scroll and edge arrows, a short footer, and a second "Practice" view.

## Rules
- Copy text verbatim, including the cut-off "Beauty" paragraph ending "…the activities a building holds, and".
- Inline CSS/JS only; no external fonts, images, audio or libraries. Generic serif stack (Georgia, serif).
- Slides use labelled photo placeholders. Only two slides were observed; add no others.
- No cookie banner, no forms, no Work/People/News pages; "Search" is inert.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Freja Lind West, architecture studio. English.
- Palette: main text #333333, secondary/nav #808080, contact header #f4f4f4, white #ffffff, rules #a3a3a3.
- Type: light serif; slide titles 24px/29px, word-spacing -0.1em, white on photos.

## §2 Contact header (pale grey, expanded on first load)
"hello@frejalindwest.example", "@frejalindwest", "Freja Lind West Architecture / Spaces, Buildings", "Freja Lind West Info Works / Information, Interactive", "Freja Lind West Form Works / Objects, Furniture", "1500 Harbor Lane / Westmere, OR 97000 / 555.010.1737", "400 Larch Street / Eastbrook, NY 10000 / 555.010.9476".

## §3 Navigation bar (white, stays visible)
Left: "Freja Lind West". Right: "Work", "Practice", "People", "News", "Search" in grey serif. Hover on Practice: no visible change.

## §4 Slideshow (full screen)
| # | Title | Image |
|---|---|---|
| 1 | Coral Point Museum of Art | pale stone building among trees |
| 2 | Clementine Bar | warm wood-panelled bar interior |
- Title top-left (left 10px, top 30px, width 300px), white serif; hover underlines it.
- Left/right arrows at the screen edges. Scrolling advances the slideshow; it also auto-advances every 3000ms and loops, moving horizontally.

## §5 Footer
"All work copyright Freja Lind West / 1994–2026 / except when noted".

## §6 Practice view
Left column of black serif text:
- "Freja Lind West is fueled by the desire to create resonant, enduring design and expand the boundaries of traditional practice. We are a creative collective, grounded in the values of beauty, invitation, and stewardship. For each project we look deeply into the nature of a place, an institution, and the aspirations of our clients and community, with the ultimate goal of creating an architecture…"
- Heading "Beauty"
- "We see architecture as an opportunity to instill beauty into our daily lives: in the range of light through the seasons, the proportion of spaces and the magic of their relationships."
- "Beauty is embedded in elegant materiality and careful detailing. Beauty comes alive in the activities a building holds, and"
Right side: thin grey loading strips only.

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Slideshow | scroll / arrow / auto every 3000ms | horizontal move to next slide | not recorded (build uses 600ms) | ease |
| Slide title | hover | underline | instant | — |

## Responsive
Only desktop observed. On narrow screens the contact header stacks into one column.

## What Does Not Exist
No cookie banner, no Invitation/Stewardship content, no extra slides, no audio.

## Build
Single index.html, inline CSS/JS.

## Verify
Header + nav visible; two slides with arrows and scroll advance; footer text; Practice view toggles.
