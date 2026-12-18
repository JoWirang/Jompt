# VoxelForge

- **URL:** https://voxelforge.example
- **Gallery:** Awwwards
- **Type:** Free browser 3D racing game (Three.js + WebGPU). 50+ missions, garage customisation, map view
- **Author:** agot
- **Source:** DPS/prompt-library (02-night-drive-racing-game)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Rain Run / VOXEL-PUNK" racing game website exactly as described below. One game screen (no scroll, no footer), built with Three.js/WebGPU.

COLOURS: black dominant; neon #B555C6 (purple) and #3F46DC (electric blue) as the main accents; city lights in neon magenta/purple/green/cyan; a red car with a pink light trail.

TYPOGRAPHY: futuristic/technical sans, uppercase, wide letter-spacing for HUD labels; large blocky pixel/segmented numerals for the loading % and the "VOXEL-PUNK" wordmark. (No font name was published — use a similar generic technical sans.)

LAYOUT — LOADING SCREEN:
- Black background; thin circular progress ring; a huge numeral in the centre (e.g. "35"); status text that changes: "STREAMING MESHES" → "WIRING WORLD" → "COMPILING SHADERS".

LAYOUT — TITLE SCREEN:
- A neon 3D city seen through a circular "rain-on-glass" lens (rain drops on glass, neon blur, vignette) filling the screen.
- Headline: "VOXEL-PUNK — A rain-soaked city under neon." + subline "Chase every light. Own the night."
- Bottom left: control list — WASD DRIVE, ARROWS STEER, SPACE HAND BRAKE, SHIFT NITRO, R RESET, ESC PAUSE, M MAP, L LIGHTS, 1/2/3/4 CHASE CAM, C CAMERA MODE, F FLIP CAR.
- Bottom centre: radio widget "NEON·FM / NEON NIGHTS" with play/pause + volume.
- Bottom right: panel "RACE STANDINGS / 1ST 24TH 7TH" and a "MAP" button.
- "CONTINUE" button (disabled while loading, enabled when done).
- Corner marks: "MARLO VESSANI" and "TURBO RAIN / 60FPS / SEASON 1".

GAMEPLAY & ANIMATION (required):
- Real-time 3D driving: drift, nitro boost, camera switching (chase cam 1–4), in-game map (M key), camera mode (C), flip car (F), reset (R), pause (ESC), lights (L).
- Rain-on-glass lens effect on the title screen (moving rain drops, neon blur).
- Pink light trail behind the car during nitro.
- Smooth loading → title screen transition.

PERFORMANCE (required, a fix from the audit): progressive loading with a real percent, timeout + retry button if stalled >20 seconds, WebGL2 fallback, a "lite" graphics mode, and a reduced-motion toggle.

RESULT: one single-page game. Do not add content sections, nav, or a footer beyond this description.
