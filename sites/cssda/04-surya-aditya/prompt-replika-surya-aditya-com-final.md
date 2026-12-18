# Forma Studio Two — Web developer portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Forma Studio Two homepage (formastudiotwo.example), the portfolio of an independent web engineer based in Indonesia, as a 1:1 replica of what was observed: layout, copy, colours, components, motion and behaviour. Observation: 22–23 Nov 2026, desktop only. All hex values are visual estimates.

## Rules
- Copy text verbatim, including caps and ellipses; do not fix spelling or change numbers.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges or decoration. Unrecorded content gets a "[…content not captured…]" marker. Award counts are unverified — do not invent them.
- "Projects" is an anchor on the homepage (#ho-wo), not a separate page.
- Display type is condensed EXTRA-BOLD uppercase — never medium, never so heavy that words break.
- No text scramble/glitch was recorded — do not add one.
- Replace every photo with a generated/mock image of the same composition and log it as a difference.
- If unsure, choose the closest version and list it as uncertain.

---

# Replica Specification

## §1 Identity
Forma Studio Two — formastudiotwo.example. Portfolio. CSSDA Website of the Day 18 Nov 2026 (UI 8.82, UX 8.55, Innovation 8.60, judge 8.66); category Web Design / Web Development; tags Animated, Parallax, WebGL. English only, dark only.

## §2 Palette and type
Loader black #000000; hero light grey #D8D8D8 with grain; black hero block #0A0A0A with white text; giant grey index type #9A9A9A–#B0B0B0; body black #111111; bright green award text on the zoomed photo. Two families: condensed extra-bold display, small mono/grotesque microcopy. Small logo "FS". Square corners. Generic font stacks only.

## §3 Loader
Full black screen with a thin white horizontal line in the centre; text "Loading portfolio". No percentage, bar, spinner or logo. The main page appears after about 6 s.

## §4 Header / navigation
"HOME" / "PROJECTS(14)" / "ABOUT". Social: "INSTAGRAM" / "LINKEDIN" / "GITHUB" / "X". Email "hello@formastudiotwo.example". Status "AVAILABLE (01/2027)". Live local clock (GMT+8).

## §5 Hero
Black T-shirt silhouette on grainy light grey (capture) / giant white type on black cropped at the edges (live). Black block with giant white condensed text "Forma Studio Two"; small logo "FS". Microcopy: "Forma Studio Two (A WEB ENGINEER)… INDEPENDENTLY IN WEB DEVELOPMENT SINCE 2022". No button.

## §6 Portrait zoom and awards
On scroll a small portrait photo grows until it fills the screen, with bright green award text: "3×AWARDLINE INDEPENDENT OF THE YEAR (NOMINEE 2023-25)", "8×AWARDLINE SITE OF THE DAY", "AVAILABLE FROM: 01/2027", "MORE ABOUT →". Awards tally lists CSSDA WOTD, WOTM, SOTD, FWX, AWARDLINE (counts render as "0?").

## §7 Selected works (#ho-wo)
Markers "WEB PORTFOLIO 2025" and "SELECTED WORKS". 14 rows, number + name in giant grey display type overlapping images: P.01 OVALS / P.02 VERDEL / P.03 TICKO / P.04 A DAY — SEASONS OF YOUTH / P.05 BINARIO / P.06 OSTRA / P.07 KENZO-LINE / P.08 RIKA / P.09 HIKARI / P.10 YUKIO / P.11 MOMI / P.12 TAKUO / P.13 SORAKU / P.14 YUNO (shown cropped as "P.01 OA", "P.02 V"…). Clients include ORBIS AGENCY, MARA VASSEL, ALEC COLLINS. Hovering a row turns it black (others stay grey), its arrow turns black, its name shows in the footer line, and the centre preview image swaps after ~3 s.

## §8 Contact and credit
CTA "Let's create a web experience you can be proud of" + email "hello@formastudiotwo.example". Status "AVAILABLE (01/2027)". Credit "ORBIS AGENCY". Live clock.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Loader | Load | Black screen, thin white line, then page | ~6 s | Verified |
| 2 | Hero idle | Idle | No continuous motion | — | Verified |
| 3 | Smooth scroll | Scroll | Very slow, smooth scrolling | — | Verified |
| 4 | Portrait zoom + green award text | Scroll | Portrait scales to full screen | — | Verified |
| 5 | Project list appears | Scroll | List shows after the zoom | — | Verified |
| 6 | Row hover highlight | Hover | Row black, others grey, name in footer | — | Verified |
| 7 | Preview swap | Hover | Centre preview changes to hovered project | ~3 s lag | Verified |
| 8 | Live clock | Time | GMT+8 clock | 1 s | Not re-observed |

## Responsive
Desktop only observed. Tablet/mobile unverified — keep layout fluid, do not invent designs.

## What Does Not Exist
No forms, no hero CTA, no popup, modal or cookie banner, no newsletter, login, cart or prices, no pagination or filters, no video, audio, map or 3D viewer, no language switch, no theme toggle.

## Build
One self-contained index.html (inline CSS/JS) in the order: loader → header → hero → portrait zoom → selected works → contact/credit. Loader dismisses itself so content is reachable. About and project links use "#". Live GMT+8 clock, SVG/CSS stand-ins for photos, generic font stacks, prefers-reduced-motion respected.

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/typography/interaction, to missing or invented elements, to paraphrased text, to small details.
