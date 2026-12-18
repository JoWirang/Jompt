# Currents Media Prime — One-page editorial letter (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the Currents Media Prime personal letter page (currentsmediaprime.example): a single long, centred, editorial letter with a scroll-driven focus effect.

## Rules
- Copy the recorded text verbatim; where a passage's body copy was not recorded, use the short neutral stand-in passages given below and keep them clearly generic. Do not invent biography details.
- No header navigation. The only control at the top is a working "Skip to content" link.
- Add nothing: no nav menu, buttons, forms, cookie banner, newsletter or extra sections.
- Replace the portrait photograph with a monochrome illustrated stand-in in the same composition.

---

# Replica Specification

## §1 Identity
Currents Media Prime — currentsmediaprime.example. A personal one-page letter about a career in design.
Palette (visual estimates, none published): white page #FFFFFF; active passage black #111111; next passages mid-grey #8A8A8A; distant passages pale grey #CFCFCF and blurred; portrait black-and-white on black #000000.
Type: one plain, clean neo-grotesque sans-serif throughout (generic system sans stack). Body large (about 22-24px) in a narrow centred column (about 620px); the opening sentence of each passage slightly larger/bolder; small section headings; a black dot bullet marks the start of the first passage.

## §2 Skip link and portrait
"Skip to content" link (visually hidden until focused) jumps to the letter.
A large portrait at the top: person with hand to chin on a black background, rounded corners, descriptive alt text ("Portrait of the author").

## §3 Letter (order of passages)
1. Opening (starts with the black dot bullet)
2. The beginning
3. Finding my place in design
4. Building at scale
5. Creating Bloomfield
6. Investing in people
7. A new chapter
8. Following my curiosity
9. Writing, speaking and sharing
10. Personal projects
11. Currents Media Prime Foundation
12. What design means to me
13. To be continued
Each passage: a small heading, then one to three paragraphs; the first sentence is the lead sentence.

## §4 Credits
Heading "Credits".
"Looking back, I realize how much of my story has been shaped by the people I've met along the way."
"I wouldn't be where I am today without their kindness and generosity."
"To all of them, thank you. More than you know."
Followed by a list beginning "Early life". Do not invent further credit entries.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Focus effect | scroll | the passage at the reading line is black and sharp |
| 2 | Next passages | scroll | grey, not blurred |
| 3 | Distant passages | scroll | pale grey and blurred; become readable when focused (keyboard focus or tap) |
| 4 | Reduced motion | prefers-reduced-motion | focus colours kept, no blur and no transitions |
No other animations.

## Responsive
The column keeps comfortable side margins (at least 20px) on mobile; the portrait scales to the column width without clipping; the focus effect works with touch scrolling.

## What Does Not Exist
No navigation menu, header bar, buttons, forms, popups, cookie banner, newsletter, comments, footer link grid, video or audio.

## Build
One self-contained HTML file with inline CSS and JS; portrait as CSS/SVG artwork; generic font stack; IntersectionObserver or scroll math for the focus effect.

## Verify
Compare with the reference passage by passage; list differences as No. | Section | Reference | Replica | Fix | Priority, ordered by impact (architecture and interaction first, then missing/invented elements, then copy, then small details).
