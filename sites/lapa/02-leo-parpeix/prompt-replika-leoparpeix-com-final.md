# Julian Weber Craft — Immersive 3D portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end/WebGL developer. Rebuild the Julian Weber Craft portfolio (julianwebercraft.example) so it matches the source 1:1 in layout, copy, colour, motion and behaviour, without adding or "improving" anything.

## Goal
Portfolio of an art director & interactive designer. Categories: Portfolio, 3D, Creative, Design. A one-screen interactive WebGL room on the home page, then "Selected Work" below the fold. Hex values are visual estimates.

## Rules
- Copy text verbatim, including "©2026 Julian Weber Craft" and "Driven by detail. Obsessed with seamless motion.".
- Do not invent projects after the ones listed; do not invent font weights.
- Add nothing: no CTA in the hero, no search, cart, language switch or live clock.
- Sound is strictly opt-in; never autoplay audio.
- The loader must have a 15-second timeout with a static fallback (room image + work list) and a "Retry 3D" button. Never leave a white screen.
- Respect reduced motion: static room, no camera drift, no flying bee.

---

# Replica Specification

## §1 Identity
Julian Weber Craft — julianwebercraft.example. Static content, English only, no login or paywall, no light/dark toggle. Type: a grotesk display sans and a geometric sans (generic sans-serif stack).

## §2 Palette
Preloader white #FFFFFF with black text #111111. Hero room warm beige/cream #EDE4D3–#F1E9DA, arched windows with sky-blue light #A9C9E8, giant cream flower sculpture #F6F0E3, dark 3D type #2A2620. Hover pill on project images: yellow.

## §3 Preloader
Full white screen, small black sans text. Centre: "CLICK TO ENABLE SOUND" (with a visible "Enter without sound" option). Bottom-left: "Julian Weber Craft — Art director & interactive designer". Bottom-right: "Work / About / Playground". Loading bar labelled "World building". No percentage, no logo.

## §4 Header
Left "Julian Weber Craft", centre "Art director", right "Work" / "About" / "Playground". Nav links must work even if the 3D scene fails. Hover on "Work" underlines it; clicking "Work" scrolls down to the work section.

## §5 Hero — 3D room ("world building")
Warm beige room, arched windows, sky-blue light, a giant white/cream daisy, dust motes floating, a yellow/black bee flying continuously around the scene. Dark 3D type "©2026 Julian Weber Craft". Copy: "Driven by detail. Obsessed with seamless motion." and "Scroll down". "CLICK TO ENABLE SOUND" sits top-right inside the scene. No buttons otherwise.

## §6 Scroll story
The room is pinned; scrolling zooms the camera into the daisy. Then giant type "FRENCH / INTERACTIVE / DESIGNER" with "(Click to feed the bee)" and the intro "Bonjour".

## §7 Selected Work
Heading "Selected Work" / "Selected projects": a horizontal strip that slides sideways while scrolling. Projects in order: "Rebel Tape", "Kryo", "Hatbox", "Sora Choc", "Gallery 20", then "Fernvale", "Veilworks", "Tidestone"… "Archives (29)". Hovering a project image shows a yellow "DRAG" pill following the cursor. Each project links out with "Project ↗".

## §8 Footer
Links verbatim in order: "Email", "Network", "Photos", "Posts", "CV", "Let's talk". Copyright line not recorded.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | First load | load | blank white, scene ready within ~5 s | Verified |
| 2 | Bee flight | continuous | bee circles the scene | Verified |
| 3 | Dust motes | continuous | slow floating specks | Verified |
| 4 | Camera zoom | scroll | pinned room zooms into the daisy | Verified |
| 5 | Giant type | scroll | "FRENCH / INTERACTIVE / DESIGNER" replaces the room | Verified |
| 6 | Project strip | scroll | strip translates sideways | Verified |
| 7 | Nav hover | hover | underline on "Work" | Verified |
| 8 | Image hover | hover | yellow "DRAG" pill follows the cursor | Verified |
| 9 | Bee click, sound on, drag | click/drag | not observed | Not observed |

## Responsive
Only desktop observed. On small screens keep the header in one row, stack the hero copy and let the project strip scroll horizontally by touch.

## What Does Not Exist
No pricing, no forms, no cookie banner, no newsletter, no dark mode, no search, no cart.

## Build
One HTML file with inline CSS and JS. Draw the room with CSS gradients and inline SVG (arches, daisy, bee). Loader with timeout fallback and "Retry 3D". Sound toggle is visual only (no audio files).

## Verify
- All verbatim lines appear; the loader never blocks for more than 15 s.
- Reduced motion freezes the bee, motes and zoom.
- Nothing appears that is not listed above.
