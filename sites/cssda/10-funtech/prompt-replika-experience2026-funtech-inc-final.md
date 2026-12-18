# Cinder Works Press — Interactive 3D/WebGL experience (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Cinder Works Press experience (cinderworkspress.example) as a 1:1 replica of what was observed: a retro green-on-black terminal boot screen in front of an explorable neon 3D world. The live site was observed mainly at the boot screen; the 3D scenes are known only from gallery captures. Observation: 22–23 Nov 2026, desktop. All hex values are visual estimates.

## Rules
- Copy terminal lines verbatim, including "·" separators and capitalisation. Loading numbers (6/24, 10/48, 70%) are moving snapshots, not fixed values.
- Add nothing: no header, nav, footer, forms, popups, cookie banner, newsletter or extra scenes. Do not invent post-boot steps.
- The loader mono type is regular weight — never bold. No glitch/scramble effect was verified — do not add one.
- The WebGL world cannot be replicated 1:1 — build it as a CSS/SVG approximation and log it as a difference. Never play audio.

---

# Replica Specification

## §1 Identity
Cinder Works Press — cinderworkspress.example. Interactive 3D/WebGL experience ("Cinder Works Press OS 26.09"). CSSDA Website of the Day 12 Nov 2026 (UI 8.28, UX 8.34, Innovation 8.63, judge 8.41); category Agency; tags Video & Sound, WebGL. By Cinder Works Press Inc., Japan.

## §2 Palette and type
Boot black #000000; terminal green #00FF41; night-black world #050508; neon cyan #00E5FF (glowing disc, neon ring); neon pink/red signage #FF2E63; orange "Watch the film" button #FF6A00; dark translucent HUD chips #111111 with white text. Monospace (generic) for the terminal, small white sans for HUD; graffiti-style brand mark.

## §3 Boot loader (observed live)
Full black screen, green monospace text, CRT scanline glow. Lines in order:
- "Cinder Works Press OS 26.09 · TTY1 · (C) 2026 Cinder Works Press INC."
- "CLOCK 174 BPM · GPU WEBGL2 (FALLBACK) OK · MEM 65536M OK" (later session: "GPU WEBGPU OK")
- "Decoding audio 34/34"
- "loading code 10/10 ok" / "loading models 6/24" / "loading textures 10/48"
- "Compiling shaders 120/125 → 246/250 → 407/408"
- "Pass 1 of 5: WIREFRAME / Pass 4 of 5: CHROME…"
- "warming BOOT / VOLT / MUSEUM / NEON / POSTER / BREAKOUT / RUN / SHATTER / LOGO … ok"
- Progress "Loading 70% → 82% → 94% → 100% READY" (~45 s).
Big green ">" prompt with a glowing block cursor: "> BOOT Cinder Works Press.EXE". Button "Boot Cinder Works Press.EXE (with sound) — ENTER to boot" (disabled while loading). Bottom-right timer ticking (00:00:06:24 → 00:00:16:06). Footer hints "F1 HELP / F2 PASSES / F10 RENDER". Sections hinted by the log: [MUSEUM] and [MONUMENT].

## §4 Neon alley scene (capture only)
Cyberpunk neon alley at night — glowing signs, red lanterns. A 3D robot wearing headphones stands on a glowing blue disc inside a neon ring. HUD chip bottom-centre: "Hold to dance — 2.7 m to go". Top-right controls: "EN" / "SOUND OFF" / "▶ Watch the film" (orange).

## §5 Monument scene (capture only)
HUD chip "Walk to the monument — 23 m to go" with statue-like characters. Everything else unknown.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Terminal boot sequence | Load | Lines print in order to "100% READY" | ~45 s | Verified |
| 2 | Shader counter | Load | Numbers climb | — | Verified |
| 3 | Render pass label | Load | Pass 1…5 changes | — | Verified |
| 4 | Section warming list | Load | Items end with "ok" | — | Verified |
| 5 | Progress | Load | 70% → 82% → 94% → 100% READY | ~45 s | Verified |
| 6 | Bottom-right timer | Auto | Ticks continuously | — | Verified |
| 7 | Block cursor blink | Auto | Cursor after "> BOOT" blinks | — | Verified |
| 8 | CRT scanline glow | Load | Static scanlines over text | — | Verified |
| 9 | Boot button hover | Hover | No visible change | — | Verified |
| 10 | Enter world / hold-to-dance / HUD distance / controls | Click / hold | Known only from capture | — | Not observed |

## Responsive
Desktop only observed. Tablet/mobile unverified — keep the terminal full-screen and fluid; do not invent designs.

## What Does Not Exist
No conventional header, nav, menu or footer; no forms; no CTA besides the boot button and "▶ Watch the film"; no popup, modal or cookie banner; no newsletter, login, cart or prices; no pagination; no legal pages verified.

## Build
One self-contained index.html (inline CSS/JS): full-screen boot terminal printing the verbatim lines with a rising percentage, then the neon alley and monument scenes below as CSS-gradient/SVG approximations with their HUD chips and controls. No audio or video elements; generic font stacks; prefers-reduced-motion shows the final state.

## Verify
Live comparison past the boot screen was not possible; verify against this spec and log that limit. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/typography/interaction, to missing or invented elements, to paraphrased text, to small details.
