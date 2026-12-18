# Axis Collective Nine — Creative studio landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Axis Collective Nine homepage (axiscollectivenine.example) — a Tokyo creative studio founded in 2010 as HIVE&COMB — as a 1:1 replica of what was observed: a dark, photographic, WebGL-style experience with scene states and sound. Observation: 22–23 Nov 2026, desktop only. All hex values are visual estimates.

## Rules
- Copy text verbatim, including "( 0 % )" with spaces inside the brackets and the German tagline "Wahr, Gut, Schön".
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges or decoration. Unrecorded copy is marked "[…not captured verbatim…]".
- Keep the interaction model: "Sound On" is a sound toggle, not a link. Index + Contact + episode pages stay separate.
- Keep positions: "Behold, all things new." bottom-left of the loader, "( 0 % )" bottom-right.
- Small serif for mottos/quotes, small grotesque for navigation — never extra-bold.
- The loader percentage counts up — never freeze it on one number.
- Award scores are CSSDA data, not site copy — do not show them on the page.
- Replace every photo with a generated/mock image of the same composition and log it as a difference.

---

# Replica Specification

## §1 Identity
Axis Collective Nine — axiscollectivenine.example. Tagline "Wahr, Gut, Schön". CSSDA Website of the Day 16 Nov 2026 (UI 8.35, UX 8.20, Innovation 8.38, judge 8.31); category Agency; tags Typographic, Video & Sound, WebGL. Single language, dark only.

## §2 Palette and type
Near-black page #050505–#0A0A0A, black loader #000000, white 3D type and text #FFFFFF, secondary #CCCCCC. Colour comes only from photography. Serif for quotes, grotesque for navigation, generic stacks only. No confirmed radius or shadow.

## §3 Loader
Black. Bottom-left small serif "Behold, all things new."; bottom-right "( 0 % )" counting up very slowly. Live 23 Nov: only the header was visible for ~10 s before the first image.

## §4 Top bar and canvas
Left "( Axis Collective Nine ) Wahr, Gut, Schön", centre "Index" (label appears on hover), right "Contact". Near-black canvas with small floating photos (forest house, concrete table) and a large white 3D object carrying the "Axis Collective Nine" type. Live: a scroll-driven sequence of large photos (cabin → folded towels → creased fabric → face close-up → washing machine) that smear into vertical streaks while scrolling and settle sharp 2–4 s after.

## §5 Bottom bar
"Intro" / "Episode" / "TDM" / "TDM Corporate" / "Scene" / "Close" / "Contact".

## §6 Introduction — scene carousel
Scene 01: Overture · Scene 02: A Moment of Quiet · Scene 03: Forest (Day) Day · Scene 04: Forest (Night) Night · Scene 05: An Open Field Day · Scene 06: Open Field Sunset · Scene 07: Rain Rainy Day. Toggle "Sound On". Scenes are time-of-day/lighting states.

## §7 Epilogue, Episode, Credits
Epilogue: content not recorded. Episode — 17 entries in order: Aurin, Otto Archer, B&C Casa, Brann, Dillan Scoff, Donal Jude, Jean Provin, Konrad Grell, Mujo, Richard Neuman, Richard Sapp, Shiro Kurahana, The Desk Group, Tom Sacks, UMS, Vitro, Vitsø. Credits: Akio Fujimara, Ryota Wanabe, Masaki Yamano, … (others not recorded).

## §8 Index menu and footer
"Index" opens a full black menu instantly: "Home Prologue Episode Scene Epilogue About Partner Belong Gestalting", "Close", "Contact", "Setting", "Axis Collective Nine"; hovered items dim to grey. Prologue page heading: "( Prologue ) Where Gestalting begins". Footer: "© 2025 Axis Collective Nine" + legal links (labels not recorded).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Black load screen | Load | Only header visible, first image after ~10 s | ~10 s | Verified |
| 2 | Idle | — | No continuous motion | — | Verified |
| 3 | Scroll photo sequence + vertical smear | Scroll | Photos advance and streak, settle after 2–4 s | 2–4 s settle | Verified |
| 4 | "Index" label | Hover | Hidden label appears | — | Verified |
| 5 | Menu item dim | Hover | Hovered item turns grey | — | Verified |
| 6 | Index menu | Click | Full black menu opens instantly | instant | Verified |
| 7 | Prologue navigation | Click | Black, then heading + text after ~5 s | ~5 s | Verified |
| 8 | "Sound On" toggle | Click | Sound on/off | — | Verified |
| 9 | Loader "( 0 % )" | Load | Slow count-up | — | Not verified live |
| 10 | Scene change / floating photos / 3D object | Click / mouse | Not recorded | — | Not observed |

## Responsive
Desktop only observed. Tablet/mobile unverified — keep layout fluid, do not invent designs.

## What Does Not Exist
No language switch, no theme toggle, no confirmed video or map, no forms, cart, prices, popup, cookie banner, newsletter, login, comments or back-to-top.

## Build
One self-contained index.html (inline CSS/JS): loader → top bar → canvas → bottom bar → Introduction scenes → Epilogue → Episode list → Credits → footer. Replace WebGL with simple CSS scene panels; episode and Contact links use "#". No audio element — "Sound On" only toggles its label. Generic font stacks, prefers-reduced-motion respected.

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/typography/interaction, to missing or invented elements, to paraphrased text, to small details.
