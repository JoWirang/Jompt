# Tessa Mercer — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI designer and creative front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Tessa Mercer portfolio (https://tessamercer.example), a single-page creative-developer site with a hold-spacebar mode switch, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim; keep truncated card titles ("ERIC…D", "VAS…", "MIF…") truncated.
2. Single page. PROJECTS is an anchor that opens/closes the menu overlay, not a separate view.
3. The lower sections ("Selected Useful projects", footer) were never reached: do not build them.
4. No cookie banner, forms or sign-in.
5. Generic font stacks only; no external assets; WebGL blob may be approximated with CSS gradients.

---

# Replica Specification

## §1 Identity
- Name: Tessa Mercer — Creative Developer. English copy.

## §2 Palette
- Initial state: pale cream (#FCF4DE). Dark mode: near-black (#1B1B1B / #252525 / #333333) with a soft blue-grey glow. Highlight colours: green #61F579, yellow #F5DD61, plus pink, violet and cyan accents on project orbs.

## §3 Typography
- Grotesk sans-serif; huge white name in dark mode; small grey hints. Sizes 18 / 30 / 36 px, display 72–96 px. Menu pill height 54px (44px ≥768px), radius 30px.

## §4 Structure (single page)
1. Initial cream state: small dark dot in the centre; bottom hint "Remember that you can" / "Hold [spacebar] to switch" (pill) / "during your experience".
2. After holding the spacebar (~2 s): dark mode with "Tessa Mercer", "Creative Developer", "Aiming to make feel and engage through narrative digital experiences", "Now available as freelance ↗", and a bottom pill with a circle and a menu icon.
3. Carousel "Selected Creative projects": cards "360° video website", "Immersive installation", "3D website", "MIRAGE", and edge-cropped "ERIC…D", "VAS…", "MIF…". Vertical scroll moves the cards sideways in a loop.
4. Menu overlay: "HOME", "PROJECTS", "ABOUT", "Hold [spacebar] to switch", "X".
5. A dark oval with a glowing arc follows the pointer.

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Cream to dark mode switch | Hold spacebar | Not verified | not recorded (instant swap seen) |
| 2 | Carousel slides sideways in a loop | Vertical scroll | Not verified | scroll-driven |
| 3 | Dark oval follows the pointer | Mouse move | Verified | 0.5s easeOut |
| 4 | Project card hover | Hover | Not verified | no visible change |
- Code notes: loader completes after 3 s; spacebar pill tween 1 s easeInOut; appearingUp 3s cubic-bezier(.83,0,.17,1) delay 1.5s.

## Responsive
- Desktop only observed; breakpoints 768 / 1280 / 1536 px. Other sizes not verified.

## What Does Not Exist
- No cookie banner, no visible privacy link, no forms, no footer reached, no H1 in raw HTML.

## Build
- One self-contained index.html: cream start state, spacebar hold (and click-and-hold on the pill) switching to dark mode, scroll-driven horizontal carousel, pointer-following oval, menu overlay. Honour prefers-reduced-motion.

## Verify
- Holding space switches mode, carousel loops on scroll, oval follows pointer, truncated titles stay truncated, nothing extra added.
