# Oakhaven Studio East — Motion & Sound Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, black, immersive portfolios: an entry gate, an auto-rotating 3D card spiral, lowercase pill labels and a full-screen showreel overlay.

## Goal
Build a 1:1 replica of the Oakhaven Studio East portfolio (fictional motion and sound designer based in Paris, https://oakhavenstudioeast.example): entry screen, homepage (spiral and list views), menu panel, showreel overlay, About view and the project error view. One `index.html`, English copy verbatim, lowercase where the source is lowercase.

## Rules
- Copy verbatim, including "•" separators and lowercase labels.
- No headline on the homepage ("hey !" / "I'm Oak" were never visible: do not show them).
- Project pages are not invented: opening a work shows the error view.
- The showreel is a CSS-animated scene in an overlay (blue blurred orb, then shapes and a smiley ball). No `<video>`, no `<audio>`, no external resources; grotesque sans stack only.
- The source's ~5 minute entry delay was a loading anomaly: show the entry buttons after a short fade.
- No cookie banner, pop-up or form.
- Palette (approximate): black #000000, grid #0A0A0A, glossy green #2FD67A, cyan #37D9C8, white #FFFFFF, blue orb #3B6FE0, purple #8A5CFF, blue swirl #3B82F6, grey text #9A9A9A.

---

# Replica Specification

## §1 Identity
Oakhaven Studio East, motion and sound designer, Paris. English. Desktop observed.

## §2 Entry screen
Plain black, no loader. A small glossy green/cyan smiley sphere appears in the centre, the tagline fades in below: "motion & sound designer" / "based in paris". Buttons: white pill "enter with sound •" and small text "enter without sound" bottom centre. Nothing autoplays after entering.

## §3 Homepage
Black with a faint grid. Header: sphere logo top left (no text), toggle "spiral • list" centre, white pill "menu •" top right. Centre: auto-rotating 3D spiral of untitled project image cards. Bottom left: showreel badge with rotating text "showreel • 2025 •" around a thumbnail. Bottom right: round speaker/mute button. No footer.

## §4 List view
Nine works: "Paths of life", "The disease spread on Clipfeed", "Ah, Psychedelics", "Thought", "Jupiter", "Chromatik", "Digital Travel", "Meridian GT", "The purity revealed". Clicking a work opens the error view.

## §5 Menu panel
White panel sliding in from the right: "works", "about", "contact" (mailto), "hello@oakhavenstudioeast.example", round social icons (Instagram, X, Behance, LinkedIn), "close".

## §6 Showreel overlay
Full-screen black; blue blurred orb while loading, then an animated scene of geometric shapes and a smiley ball. Controls: pause, speaker/volume, a strip of 4 thumbnails. No time display or progress bar. Escape closes.

## §7 About
Pinned paragraph: "I'm Oakhaven Studio East, motion and sound designer based in Paris. I move shapes and sound to create emotional content. Always playing with rhythm, sound and visual narrative on a 2D and/or 3D canvas. Clean at times, experimental at others." with small inline icons (green smiley, hourglass, blue swirl, purple asterisk). A horizontal row of project cards labelled "view project". Large footer links "instagram / x / twitter / behance / linkedin". Credit "design @lou_bq | development @col_dm".

## §8 Error view
"Server Error", "404", "Page Not Found", "This page either doesn't exist, or it moved somewhere else." Buttons "Reload Page", "Back to Previous Page", "Home Page".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Sphere, tagline | Sphere appears, tagline fades in | Verified | not measured; use 0.8 s each |
| 2 | Auto | Spiral | Continuous 3D rotation | Verified | not measured; use 30 s per turn |
| 3 | Auto | Showreel badge text | Rotates around thumbnail | Verified | use 12 s linear |
| 4 | Click | "spiral • list" | Switch views | Verified | instant |
| 5 | Click | "menu •" / "close" | Panel slides in/out from right | Verified | use 0.5 s |
| 6 | Click badge | Showreel | Orb, then animated scene; Escape closes | Verified | use 1 s orb |
| 7 | Scroll | About paragraph | Pinned | Verified | — |
| 8 | Hover | Anything | Not tested | Not verified | — |

## Responsive
Desktop only observed; scale the spiral down on narrow screens.

## What Does Not Exist
Loader, homepage headline, footer on the homepage, project page content, cookie banner, forms, audio autoplay.

## Build
One `index.html`, inline CSS and JS with view switching; `prefers-reduced-motion` stops the spiral, badge and showreel animation.

## Verify
Copy matches; no `<video>`/`<audio>`, no external requests.
