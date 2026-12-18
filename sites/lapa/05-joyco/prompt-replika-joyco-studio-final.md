# Elena Vance North — Brutalist design & development studio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the Elena Vance North studio home page (elenavancenorth.example) so it matches the source 1:1 in layout, copy, colour and behaviour, without adding or "improving" anything.

## Goal
Company profile for a creative studio offering "Design & Development as a Service". Categories: Studio, Design, Software, Technology, Portfolio, 3D. Colours: white/blue. Hex values are visual estimates.

## Rules
- Copy text verbatim, including dashes and bullets in the ticker.
- Do not invent service tags, years, manifesto text or project names beyond those listed.
- Sharp corners everywhere (radius ~0).
- Add nothing: no pricing, no cookie banner, no newsletter.
- Sound is off by default; the toggle only changes the label.
- WebGL hero: if it fails after 5 s, show the static logo + ticker with a "Retry" option.

---

# Replica Specification

## §1 Identity
Elena Vance North — elenavancenorth.example. Multi-page: Showcase (11 projects), Blog (7 articles, incl. the "Agents & CEOs" series), Hub, About, Contact. Static content, English only, no dark mode. Type: a neutral grotesk sans (generic stack); heavy black wordmark; bold white ticker text.

## §2 Palette
Page light grey #E5E5E5–#EDEDED with fine diagonal stripes; pure blue #0000FF (ticker, row number squares, hovered row); black #000000 text, logo and "Reach out now" button; white #FFFFFF ticker text and bottom bar.

## §3 Hero
Light grey striped background. Giant black geometric logo and heavy black "Elena Vance North" wordmark. Centre label "Waiting..." while the 3D scene loads (~15 s): blue robot tower, skateboard, boombox, telegraph pole and debris on pale green. No hero buttons. No continuous motion or pointer parallax.

## §4 Ticker
Full-width pure-blue bar, bold white text: "A NEW GENERATION OF REBELS — 3D • MOTION • DEVELOPMENT • DESIGN —". Pauses on hover/focus.

## §5 Fixed bottom bar
White bar fixed to the viewport bottom. Nav: "Work" / "About" / "Services" / "Open Code" / "Journal". Black button "Reach out now". Toggle "SOUND: OFF/ON". Page has bottom padding equal to the bar height.

## §6 Featured Work
Heading "Featured Work". Sharp-cornered table; each row: number in a blue square + title + service tags + year. Rows: 01 Anomark, 02 Nexum, 03 Lumen Labs, 04 Finch Sweep, 05 Grovewell, 06 Yourstead, 07 Tonalis, 08 Clymb, 09 Pikko, 10 Noava, 11 Xeno, 12 Tonix, 13 Noosaa, 14 Flossum, 15 Replix, 16 Bridgely. Hovered row turns solid blue with white text. Link "See All 11".

## §7 Manifesto and CTA
Manifesto with underlined focusable words "rebels", "no PMs or HR", "human"; hover, focus or tap shows a definition pop-up, e.g. "…No account managers. No endless meetings. You talk straight to the people building your product." CTAs: "Hire the squad" and "Talk to a human".

## §8 Footer
Links in order: Showcase, Blog, Hub, Agents & CEOs, About, Contact, Developers, Privacy. Copyright, address and socials not recorded.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Ticker | auto | marquee scroll, pause on hover | Per brief |
| 2 | Row hover | hover | row turns solid blue, white text | Verified |
| 3 | Manifesto tooltip | hover/focus/tap | definition pop-up | Verified |
| 4 | Sound toggle | click | label OFF ⇄ ON | Verified |
| 5 | Bottom bar | scroll | stays fixed | Verified |
| 6 | Hero load | load | "Waiting..." then 3D scene | Verified |
| 7 | Scroll | scroll | normal, no pinning | Verified |
| 8 | Project page loader | click | "Raking the Leaves…" while media loads | Verified |

## Responsive
Desktop observed. On mobile the bottom bar keeps "Reach out now" and the sound toggle, nav scrolls horizontally; the table collapses tags under titles.

## What Does Not Exist
No pricing, no cookie banner, no newsletter, no dark mode, no rounded corners.

## Build
One HTML file, inline CSS/JS. Draw the logo and the 3D-scene stand-in with inline SVG and CSS. Accessible tooltip buttons with aria-describedby.

## Verify
- Ticker text, the 16 rows and all CTA labels appear verbatim.
- Bottom bar never covers content; reduced motion stops the ticker.
