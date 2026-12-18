# Atlas Courses — Single-Page Environmental Scrollytelling Story (1:1 Replica Prompt)

## Role
Rebuild the Atlas Courses one-page scrollytelling story about plastic in the ocean as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Reproduce the full-screen sunset hero with a crushed half-sunk bottle, the scroll-linked sinking bottle with water darkening from teal to near-black, the statistic cards fading in on the right, the closing statement over a coral reef and the footer over the same reef. There is no second internal page.

## Rules
- Use only this prompt and the spec file; do not browse or copy source assets.
- The bottle, sea and reef photos become labelled CSS / inline SVG placeholders. No image files.
- No video, audio, external fonts, scripts or network requests. Use a rounded bold sans-serif stack for titles.
- Keep copy verbatim, including the abbreviations `mln` and `trn`.
- Do not build text for the middle section (unreadable in observation), the Privacy Notice dialog contents, or the external "get in touch" page.
- No cookie banner (none was observed). Support `prefers-reduced-motion` (the source has reduced-motion rules).

---

# Replica Specification

## §1 Identity
Atlas Courses is a non-commercial scrollytelling demo about plastic in the ocean. Title `Atlas Courses Ocean`; no H1 in the source markup. Language: English. Colours: white text over photos; sea teal darkening to near-black; dark stat cards; measured tokens `#fff`, `#f5f5f5`, `#e5e5e5`, `#2bbbdc`, `#1a1a1a`, `#0c0c0c`, `#000`. Font sizes are mostly in `vw` (e.g. 10vw–26.67vw for titles, 1.04vw–2.6vw for body).

## §2 Hero (100vh)
Full-bleed photo: a crushed plastic bottle half-sunk in the sea at sunset. Huge white title `Atlas Courses` at the top. Top right: white-outlined pill `Menu` (radius 999px). Bottom left: `Nothing disappears. It disperses.`; bottom centre: `Scroll down to continue`; bottom right: `Plastic rarely draws attention. Its presence unfolds gradually`.

## §3 Sinking bottle and statistics
On scroll the bottle sinks to the centre while the water darkens from teal to near-black. White text over dark teal: `It's often seen as just a bottle`. Then dark cards on the right, one per view, fading in as the bottle sinks:
- `460 mln tonnes of plastic are produced every year`
- `22 mln tonnes of plastic leak into the environment every year`
- `5.25 trn pieces of plastic float in the ocean`

## §4 Middle section
The bottle sinks further (fragmentation / impact on animals). The text was not readable; build the continuing descent with no text.

## §5 Closing
Over a coral reef photo: `Plastic in the ocean is never an accident. The choice is ours.`

## §6 Footer (same reef)
Huge white `Atlas Courses` repeated. `All content is based on public sources and is not educational or scientific`; `If you're interested in this format of storytelling — get in touch`; `Back to top`; `Design by Lev Arkadin & Mira Solenko`; `Art direction by Driftline Studio`; `Privacy Notice` (label only); `This website is non-commercial and created for demonstration purposes only`; `Built with SiteKit`; `Development by Tomas Velin`.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Bottle sinks + water darkens (scroll-linked JS) | not recorded | not recorded | Verified (no CSS duration) |
| 2 | Stat cards fade in (scroll-linked JS) | not recorded | not recorded | Verified (no CSS duration) |
| 3 | Hover on Menu / bottle (no visible change) | not recorded | not recorded | Unverified |
| 4 | Menu tabs/buttons transition | 0.35s | ease | Measured |
| 5 | Generic builder transition | 300ms | ease | Measured |

## Responsive
Only desktop was checked. Source breakpoints: max-width 479/767/991px. On narrow screens move stat cards below the bottle and scale titles with `vw`.

## What Does Not Exist
No second page, no cookie banner, no login, no forms, no middle-section text, no Privacy Notice content.

## Build
One `index.html` with inline CSS and JS. A tall scroll container with a sticky stage; JS maps scroll progress to the bottle position, a darkening overlay and stat card opacity. `Back to top` scrolls to the top. Under reduced motion, show cards statically.

## Verify
Bottle sinks and water darkens with scroll; each stat card appears in turn; all copy appears verbatim; no network requests.
