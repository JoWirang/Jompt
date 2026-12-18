# PixelDrift Collective — Game Studio Sailing Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and creative front-end developer (WebGL-style scenes, game-like navigation, accessibility). You rebuild the PixelDrift Collective site (pixeldriftcollective.example) 1:1 from the specification: a short preloader, then a full-viewport night-sea scene where the visitor sails a galleon with the keyboard, plus menu and modals.

## Goal
One self-contained page that reproduces the observed experience: black preloader with logo and thin progress line → night bay with a white-sailed galleon → two-step onboarding dialog → dropdown "Menu" → content modals (e.g. Games with nine titles and a dot pager). All hex values are visual estimates.

## Rules
- Copy text verbatim (dialog copy, menu items, labels).
- Navigation is keyboard: W/S forward/back with momentum, A/D to turn. There is no page scroll. The old "SCROLL / DRAG TO SAIL" model was disproven live — do not build scroll-to-sail.
- The old "stuck loading screen" claim was disproven: the site loads in under 10 seconds with a visible logo.
- Island, ship and sea are stand-ins drawn with CSS/SVG; game titles shown are fictional stand-ins.
- Do not invent sections beyond the recorded menu items; modal content not recorded stays as a short title + placeholder line.
- Do not add a cookie banner, newsletter, footer or forms.

---

# Replica Specification

## §1 Identity
PixelDrift Collective — pixeldriftcollective.example — portfolio of a game, animation and VFX studio. Gallery award: Website of the Day, 8 Nov 2026; final score 8.22 (UI 8.22, UX 8.20, innovation 8.25, 14 votes). Category: Video games. Tags: Animated, Fullscreen, WebGL. Gallery "About": "Turn website navigation into a journey: steer a galleon across a WebGL archipelago to explore PixelDrift Collective' game, animation and VFX work."

## §2 Palette and Type
- Preloader: black ~#000000, white progress line ~#FFFFFF, grey text ~#8A8A8A.
- Scene: night sea teal ~#0B2E33–#0E3A40, dark island silhouettes ~#06181C, white sails ~#FFFFFF, warm white/yellow type ~#F5EFE0, lit wharves glow warm.
- Display: large bold, slightly condensed sans ("PixelDrift Collective", "DIVE INTO OUR WORLDS"). Labels: small mono-style ("START HERE"). No font names published.

## §3 Preloader
Black screen, "PixelDrift Collective" logo, a thin progress line (~30% when first seen) that fills; the scene appears in under 10 s.

## §4 Scene and HUD
- Full viewport night bay, galleon centred, islands and wharves passing; camera follows from behind.
- Top-left "PixelDrift Collective"; hero line "DIVE INTO OUR WORLDS"; small label "START HERE".
- Top-right "Menu" button and an Audio toggle shown pressed (no audio is played).
- Water: static at rest; moving foam/glints and a wake while sailing.

## §5 Onboarding Dialog (2 steps)
1. "Sail the bay" — "W and S to move forward and back, A and D to turn." → "Next"
2. "Open the sections" — "Pull up to a lit wharf to open its section. Or use the dropdown menu." → "Close"

## §6 Menu and Modals
- Dropdown over the live scene: About us, Games, Animated films, Contact, Awards, Tutorial.
- Games modal over a dimmed scene: 9 games with a dot pager; content swaps instantly. Recorded entries (stand-in names): "Emberroot: The Crimson Saga" — Fantasy/RPG, PC/Console X/Console P, In development; "Starfall Vanguard: Cosmic Legion" — Action/Adventure, 2026, PC, Coming soon.
- Tutorial reopens the onboarding dialog. Other modals: title plus one neutral line.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Preloader | load | Logo + thin progress line fills, < 10 s | Verified |
| 2 | Sail forward/back | W / S | Ship moves, keeps momentum after key release | Verified |
| 3 | Turn | A / D | Ship heading rotates | Verified |
| 4 | Camera follow | sailing | World scrolls past the ship | Verified |
| 5 | Water foam + wake | sailing | Glints move, wake trails ship | Verified |
| 6 | Onboarding dialog | load | Two steps, Next → Close | Verified |
| 7 | Menu dropdown | click | Panel over live scene | Verified |
| 8 | Games modal pager | click | Instant content swap, dot advances | Verified |
| 9 | Idle motion, audio toggle, wharf docking | — | Not observed — keep minimal | Unobserved |

## Responsive
Desktop observed only. On touch screens provide on-screen W/A/S/D buttons; keep the dialog and modals centred at max 90vw.

## What Does Not Exist
No page scroll, no footer, no forms, no cookie banner, no newsletter, no login, no cart, no prices, no video player, no language switcher, no back-to-top.

## Build
Single `index.html`, inline CSS/JS, generic fonts; scene drawn with CSS gradients and inline SVG; requestAnimationFrame loop; `prefers-reduced-motion` skips the preloader fill and water shimmer.

## Verify
Strings present: "PixelDrift Collective", "DIVE INTO OUR WORLDS", "START HERE", both dialog steps verbatim, the six menu items, both game entries; W/S/A/D move the ship; no external requests.
