# NightRun Collective — Lyric-video app landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://nightruncollective.example 1:1: a dark landing page for a lyric-video maker for Mac and Windows ($59 one-time). Gallery listing published 11 Nov 2026; four families: a condensed display, an italic serif, two grotesque body sans. Prices are a 22 Nov 2026 snapshot.

## Rules
- Copy text verbatim; keep prices ("$59", "$99", "$299") and the Black Friday note exactly.
- Add nothing; quotes, comparison rows, tier features and FAQ answers that were not captured stay placeholders.
- The 28 looping lyric videos become still CSS frames (no video elements); never fake autoplay.
- One accent only: bright lime.

---

# Replica Specification

## §1 Identity
NightRun Collective — https://nightruncollective.example — one page. Header controls: "NightRun Collective, all apps" (app switcher), "Buy", "Try free". Footer: Support (mailto:hello@nightruncollective.example) plus links whose URLs were not verified. Dark only.

## §2 Palette (visual estimates)
Near-black #0b0b0c; white #ffffff; lime accent #c6ff3d; lyric yellow #ffe14d; lavender field #b9a7e8; dark-grey cards #1c1c1f; black final CTA.

## §3 Typography
Condensed display, very large, uppercase for headlines and lyric lines; italic serif for accent words ("with the", "part of"); grotesque sans for body/labels. Centred hero, rounded cards and pills.

## §4 Header (floating pill)
Left: logo with lime icon. Centre: "How it works", "Pricing". Right: lime pill "Buy $59".

## §5 Hero
Announcement: "NightRun Collective 1.6 — Lip-sync for video is here". Headline: "Lyric video maker for Mac and Windows." Subhead: "Turn your songs into scroll-stopping lyric videos…". Buttons: lime "Buy NightRun Collective $59" + dark "Try it free". Note: "Free, no card needed, no time limit · $59 / $99 for Black Friday, until 1 December".

## §6 Lyric-video grid
"Watch a full song become a video" / "Your favorite song, turned into a living lyric video". Lavender field photo background; wide grid of 28 vertical dark rounded cards; lyric lines "SO I FLY INTO THE SKY", "AND WHEN I DO, I FEEL SO GOOD"; pill "Play with sound".

## §7 Bento "Made for music"
"Make 15 ads at once", "Yours for $59 — one-time payment", "Works offline", "No sign-up, no accounts".

## §8 How it works
"Built to move with the music". Steps: 1 "Drop in your song" (timeline "Verse 1" / "Pre Chorus" / "Chorus", "124 BPM", "3:52", "1:02", "1:33"); 2 "Pick an effect"; 3 "Choose a preset"; 4 "Export the best part". Effect picker: Paper, Glow, Vertigo, Riso, Copier, Tape, Bitmap, Lines, Heatwave, Drift, Negative; slider "Strength 3"; "66 color presets": Original, Lagoon Night, Torch Fire, Jet Mono.

## §9 Remaining sections
- "For artists of every kind" — testimonial by Kian Waller (quote not captured).
- Comparison: NightRun Collective vs. video editor vs. StageFlow vs. Hypeloop (rows not captured).
- Pricing: "Free" — "$0"; "Artist" — "$59 once"; "Label" — "$299".
- FAQ accordion (7, not captured).
- Final CTA: "Stop cutting. Start testing." + "Buy NightRun Collective $59" + "Try it free".
- Footer: "© 2026 Made by NightRun Collective", Support, Free tools, Guides, Privacy, Terms, Refunds, Cookie settings, Changelog, Photogram, Chirp.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | 28 looping videos | auto | Reported "Unable to play media." live | not observed playing |
| 2 | Effect picker | click | White outline moves, preview frame changes | verified |
| 3 | Strength slider | drag | Draggable | verified |
| 4 | FAQ accordion | click | Opens an answer | verified |
| 5 | Static at rest, no preloader, no fade-in, parallax, marquee or pinning | — | Not present | verified |
| 6 | Preset hover | hover | No visible change | verified |

## Responsive
Not recorded; grid reflows to fewer columns, hero stays centred.

## What Does Not Exist
No second accent colour, no light mode, no autoplay we can verify, no counters, custom cursor or popups.

## Build
One self-contained HTML file, inline CSS/JS, frames drawn with gradients. Respect prefers-reduced-motion.

## Verify
Compare side by side; log No. | Section | Source | Replica | Fix | Priority, worst first.
