# Studio Vesper Two — Sketchbook Process Archive (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, text-only personal archives: paper-like background, ink text, one narrow left-aligned column, regular-weight system sans and nothing decorative.

## Goal
Build a 1:1 replica of the Studio Vesper Two home page (studiovespertwo.example), a fictional Tokyo-based personal sketchbook and process archive, as one self-contained `index.html`. English copy verbatim. Warning: the live site could not be loaded during verification (redirect loop); this prompt is based on an earlier text crawl and must be re-checked live before it is called final.

## Rules
- Copy text verbatim, including the emoji and the two-dot ending "Till then ..".
- Keep the index exactly as recorded: 88 rows, newest first, with the skipped and out-of-order IDs and the duplicate ID 065 (2023/03/23 and 2023/03/08). Do not sort, group by year or de-duplicate.
- Add nothing: no thumbnails, no click-to-enlarge, no filters, search, pagination, cookie banner, newsletter, badges or arrows. Sketch images were not recorded: show one marker line instead.
- The only dynamic element is a live Tokyo clock that ticks every second.
- Colours are neutral stand-ins (no values published): background #faf9f6, text #1c1c1a, secondary #55524d, rules #e3e1dc / #eceae5. All text regular weight (400), small, system sans; no display type, no accent colour.

---

# Replica Specification

## §1 Identity
Studio Vesper Two — personal portfolio, sketchbook / process archive, Tokyo-based.

## §2 Header and greeting
"Hello 👋" then navigation in this exact order: "The Practice", "The Project", "The Sound", "The Files", "The Human", "Photos", "Posts", "Canvas".

## §3 Intro
"This is the practice. Every day sketches, brainfarts and ideas flying around in my backpack and apartment. I hope they can inspire or help someone out there."

## §4 Live clock
"東京 JST" followed by the current Tokyo time in 12-hour format (example from the crawl: "10:12:29 PM"), updating every second.

## §5 Sketch index
One plain text row per entry, "ID — YYYY/MM/DD", in this exact order:
087 — 2025/06/29; 086 — 2025/02/06; 085 — 2025/01/23; 084 — 2025/01/23; 083 — 2025/01/23; 082 — 2024/03/02; 081 — 2023/12/09; 080 — 2023/11/25; 078 — 2023/11/25; 077 — 2023/11/25; 079 — 2023/11/25; 074 — 2023/09/16; 076 — 2023/11/16; 075 — 2023/11/11; 071 — 2023/07/08; 073 — 2023/09/16; 072 — 2023/08/13; 070 — 2023/06/14; 069 — 2023/05/21; 068 — 2023/04/11; 067 — 2023/04/11; 066 — 2023/04/02; 065 — 2023/03/23; 065 — 2023/03/08; 063 — 2023/02/11; 061 — 2022/12/18; 064 — 2023/03/08; 062 — 2023/02/11; 060 — 2022/12/18; 057 — 2022/12/04; 058 — 2022/12/04; 059 — 2022/12/14; 056 — 2022/11/19; 055 — 2022/11/19; 054 — 2022/11/01; 053 — 2022/11/01; 052 — 2022/10/17; 051 — 2022/10/17; 050 — 2022/10/04; 048 — 2022/09/22; 047 — 2022/09/22; 046 — 2022/09/17; 049 — 2022/10/04; 045 — 2022/09/17; 044 — 2022/09/11; 039 — 2022/09/04; 043 — 2022/09/11; 042 — 2022/09/06; 041 — 2022/09/06; 040 — 2022/09/05; 038 — 2022/09/04; 034 — 2022/09/04; 037 — 2022/09/04; 036 — 2022/09/04; 035 — 2022/09/04; 033 — 2022/08/24; 032 — 2022/08/24; 029 — 2022/09/03; 026 — 2022/09/03; 031 — 2022/09/03; 030 — 2022/09/03; 025 — 2022/09/03; 024 — 2022/09/03; 027 — 2022/09/03; 028 — 2022/09/03; 023 — 2022/09/03; 022 — 2022/09/03; 021 — 2022/09/03; 016 — 2022/09/01; 020 — 2022/09/03; 018 — 2022/09/03; 019 — 2022/09/03; 017 — 2022/09/03; 015 — 2022/09/01; 014 — 2022/09/01; 013 — 2022/09/01; 012 — 2022/09/01; 011 — 2022/09/01; 010 — 2022/09/01; 009 — 2022/09/01; 008 — 2022/09/01; 007 — 2022/08/30; 006 — 2022/08/30; 005 — 2022/08/30; 004 — 2022/08/30; 003 — 2022/08/30; 002 — 2022/08/30; 001 — 2022/08/30.
Followed by the marker "[Sketch images: not recorded in the observation]".

## §6 End of archive
"Ohhh that's the end 🥺" — "Just come back, I will always add more! Till then .." then links in this exact order: "The Sound", "The Project", "The Files", "The Human" (no "The Practice").

## §7 Footer
"© 2026" — "All rights reserved" — "Made with love in" — "Tokyo, JP".

## §8A Motion Table
| No | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load failure (redirect loop) | load | Browser shows "redirected you too many times"; no content observable | — | verified (site-side misconfiguration) |
| 2 | Preloader | load | Unknown | not recorded | not observed |
| 3 | Live Tokyo clock | time | Ticks every second (from crawl) | 1 s interval | not observed live |
| 4 | Index rows fade in on scroll | scroll | Old claim only | not recorded | not observed, do not build |
| 5 | Row hover shows thumbnail | hover | Old claim only | not recorded | not observed, do not build |
| 6 | Row click opens larger sketch | click | Old claim only | not recorded | not observed, do not build |

## Responsive
Not observed. Keep the single narrow column (max about 640px) with comfortable side padding on small screens.

## What Does Not Exist
No images, thumbnails, lightbox, filters, search, year grouping, pagination, separate project/sound/files/human pages, cookie banner, newsletter or accent colours.

## Build
One `index.html`, inline CSS and a small inline script for the clock (Intl.DateTimeFormat with timeZone Asia/Tokyo). Links point to "#". The clock is not an animation, so it keeps ticking under prefers-reduced-motion.

## Verify
Nav order exact; 88 index rows in recorded order including both 065 rows; end-of-archive links in their own order; footer exact; no external resources.
