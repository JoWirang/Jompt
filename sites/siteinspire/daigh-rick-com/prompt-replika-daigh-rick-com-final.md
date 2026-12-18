# Atelier Nord Nine — Landscape architecture studio site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds cinematic, film-led studio homepages with spaced serif capitals, a hover menu overlay and a quiet second view.

## Goal
Build a 1:1 replica of the Atelier Nord Nine site (ateliernordnine.example): a full-viewport homepage film with a hover menu, plus a Portfolio view, as one `index.html`.

## Rules
- Copy text verbatim. Do not complete truncated text, do not add sections, pages, forms or pop-ups.
- No cookie banner, strip or modal exists on the source; build none. No loader is built: the logo letter assembly is shown in its end state.
- The hero film is ONE labelled looping film area (CSS gradients), not a slideshow and not a `<video>`.
- Fonts: generic stacks only (spaced serif capitals, serif body, monospace for "Textured Pathways").
- Only movements marked Verified in §8A animate; the rest are static or instant.

---

# Replica Specification

## §1 Identity
- Name: Atelier Nord Nine — landscape architect studio (fullscreen film homepage + Portfolio). Language: English.
- No login gate, age gate or cookie banner.
- Palette (measured): #FFFFFF, #FBFBF7, #EAE8E3, #E5DED1, #EEEEEB, #939692, #50584B, #31382D, #232323, #000000. Radius 0. Breakpoints 393/768/769/1440px. Site easing cubic-bezier(0.25, 0.1, 0.25, 1).
- Fonts (measured, replaced by generic stacks): Ledger Serif, Arden Sans, Corvo Text.

## §2 Header (over the film)
- "Menu" (top left, small plain white), "Atelier Nord Nine" (top centre, spaced serif capitals), "PLAY FILM ▶" (right middle, small white).

## §3 Hero film
- Full-viewport colour film (garden green, blue pool water, white flowers) with white text on top. Frames observed in order: pool/garden → grass → black → white house with garden → white flowers → green hedge with pink flowers → pool with fountain → garden wall with arched gate → white hydrangea. Loop length 107.03 s.
- First load frame: scattered white letters "A", "T E", "L I", "E", "R N", "D" centred, which assemble into "Atelier Nord Nine" at the top (build the end state).
- Bottom centre: "WHERE BEAUTY GROWS" and a small white flower emblem.

## §4 Studio text (after first scroll)
- Centred: "Atelier Nord Nine is a landscape architect studio based in Brookhaven focused on creating environments where beauty grows, seamlessly blending the grace of formal design with the delight of whimsical elements."
- "WHERE BEAUTY GROWS" disappears after the first scroll and does not return on Home. Header and emblem stay. Scroll never reaches a footer or other section.

## §5 Menu overlay
- Opens on hover over "Menu", on the left; the film behind dims. Items: "Home" (italic), "Studio", "Portfolio", "Where Beauty Grows", "Contact", "Galerie Quillon". Opens/closes as an instant swap.

## §6 Portfolio view
- Pale grey background. "Menu" (top left), "Portfolio" (top centre), "Textured Pathways" (left middle, monospace style), "Traditions Revisited" (right middle), a thin strip of treetops across the middle.
- After a pause: a large image of dappled shadow on a path fills the left half with "Textured Pathways" under it; a second image of trees enters from bottom right.

## §8A Motion Table
| # | Trigger | Element | Movement | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero logo | Scattered letters assemble into "Atelier Nord Nine" at the top | Not observed | not recorded |
| 2 | Time | Hero film | Frames change (pool, grass, black, house, flowers) | Verified | 107.03 s loop |
| 3 | Scroll | Film and studio text | "WHERE BEAUTY GROWS" disappears, studio text appears | Not observed | not recorded |
| 4 | Hover | "Menu" | Menu panel opens | Not observed | not recorded |
| 5 | Hover | "PLAY FILM ▶" | Colour/underline change | Not observed | not recorded |
| 6 | Load | Portfolio images | Images appear after a pause | Not observed | not recorded |

Terminal-only values (not used as §8A fills): letters fade 0.4 s staggered over 1.5 s; menu fadeIn 0.4 s; PLAY FILM hover opacity 0.5 over 600 ms; Portfolio fade 600 ms.

## Responsive
Only desktop was checked. Build a simple stand-in: the film stays full viewport, the menu becomes a full-width overlay on narrow screens.

## What Does Not Exist
Cookie banner, footer, prices, forms, testimonials, a `<video>` element in the build, scroll-scrubbed film, pages "Studio", "Where Beauty Grows", "Contact", "Galerie Quillon" (not opened, not built).

## Build
One `index.html`, inline CSS/JS, no external resources. Hash route `#portfolio` for the second view. The film is a CSS keyframe crossfade of gradient "frames" cycling over 107 s. Respect `prefers-reduced-motion` (film holds the first frame).

## Verify
Header copy, menu items and studio sentence match verbatim; "WHERE BEAUTY GROWS" hides after the first scroll; menu opens on hover; Portfolio view reachable from the menu; no external URL in the file.
