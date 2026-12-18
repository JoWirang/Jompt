# Final Prompt — Vespera 30 (#820)

Recreate the Vespera 30 music website (https://vespera30.example) as a static replica. Source: Lapa. Observed 28 Nov 2026 by live visual inspection plus terminal inspection of the raw HTML/CSS.

## Design

- Pale off-white background (#ffffff / #eeeeee), black text (#000 / #1d1812), secondary #524d46, orange accent #fe5416.
- Typography: "Eiko", "Inter". Hero title (.title) font-size 1em relative to the hero base size. Hero H1 animation (inline): --animation-duration 2s, --animation-delay 0.5s (fadeUp).
- Single-column vertical flow with wide empty areas. Breakpoint: max-width 768px.

## Page structure (index.html)

- Hero: H1 "Vespera 30"; subtitle "An Audio/Visual Project"; status "PREVIEWING"; track title "{TRACK.TITLE}"; time "0:00 / 0:00"; "Play/Pause Audio" button. The audio preview is a LABELLED PANEL with a button that only toggles its label — NOT an audio player element (no `<audio>` in the build). Faint script text "these are my stories". Orange silhouette and album covers in a curved arc (the arc rotates slowly, spin 120s linear infinite).
- Intro: H2 "ALL RELEASES — ORDERED BY NEWEST FIRST"; H3 "THE ART OF SONIC AND VISUAL Storytelling".
- Discography: H3 "DISCOGRAPHY The complete works". Eleven releases, newest first: 011 HOLD OUT HOPE — 2026 / SINGLE; 010 A LITTLE BIT OF GRACE — 2025 / SINGLE; 009 LULLABY (FOR MY LITTLE ONES) — 2025 / SINGLE; 008 WHERE DO I GO FROM HERE? — 2025 / SINGLE; 007 A DAY WE WILL NEVER FORGET — 2025 / SINGLE; 006 THE BEAUTIFUL END — 2024 / EP; 005 LOVE'S LULLABY — 2024 / SINGLE; 004 HAIKU — 2023 / SINGLE; 003 A MEDITATION FOR THOSE WHO NEED IT — 2023 / SINGLE; 002 THE SLEEPOVER CLUB — 2023 / SINGLE; 001 MY DREAMS OF YOU — 2023 / SINGLE. Each release is a labelled card with a cover placeholder panel (NOT an `<img>`).
- Testimonials: NAMES ONLY, in capitals — NILE RODGERS, JONATHAN HAY, LINDSEY STIRLING, GREG J. WALKER, PETER ASHER — each with a note panel "quote text not verified". NEVER write testimonial quote text.
- Credits: H2 "CREDITS"; H3 "ACKNOWLEDGEMENTS". "A project by" Connell McCarthy; "Designed & Developed by" Bo & Co Studio; "Thanks for reading this, not many people do."
- Footer: "© 2014-2026 Vespera 30 Music", "All Rights Reserved", "Credits", "Licensing Inquires" [sic — keep as-is], "Press Kit".

## Sub-pages (pricing.html, about.html, blog.html, contact.html, careers.html)

All five show the IDENTICAL 404 template: NO H1; H2 "CREDITS"; H3 "404 – PAGE NOT FOUND"; summarised copy (the page does not exist or may never have existed; offers unfinished/unreleased songs; link "Unreleased Music"); a small grey folder-like icon; a large mostly-empty pale page; footer remains. Build all five exactly like this.

## H1 per page

index: "Vespera 30". pricing: none (404). about: none (404). blog: none (404). contact: none (404). careers: none (404).

## Technical rules

- No `<video>`, no `<img>`, no inline `<script>` (external script src only). Images are labelled panels / text placeholders. No `<audio>` element in the build.
- No cookie banner (none observed). No prices anywhere.
- Do NOT build the string "production.26-322.4a17cdf" (a build/deployment artefact, like a request ID).

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Busur sampul album (rotasi) | 120 detik | linear | terverifikasi |
| 2 | Vinyl record spin | 3 detik | linear | terverifikasi |
| 3 | Pulse | 2 detik / 4 detik | linear / ease | terverifikasi |
| 4 | Ring pulse | 2 detik | cubic-bezier(0.5,1,0.89,1) | terverifikasi |
| 5 | Popup | 0.55 detik | cubic-bezier(0.34,1.56,0.64,1) | terverifikasi |
| 6 | Hero fadeUp (H1) | 2 detik (+ delay 0.5 detik) | tidak tercatat | terverifikasi |
| 7 | Transisi umum (CSS) | 0.2–1 detik | ease | terverifikasi |
| 8 | Audio preview player (0:00 / 0:00) | belum diputar (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Loading indicator (keyframe di CSS) | 1 detik | linear | terverifikasi |
| 10 | Gambar homepage | 14 ter-decode, 0 pending / 0 unavailable | tidak tercatat | terverifikasi |

§8A: 10V / 0B / 0X — filled 17/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Homepage: 61,040 byte (curl 200). 2 CSS files: style.css 57,768 + swiper 20,755 = 78,523 characters.
- 2 `<h1>` in the raw HTML — one is INSIDE an HTML comment in the nav (not rendered), one is the live hero H1 "Vespera 30". Effective live H1 = 1, consistent with the browser observation.
- 0 `<video>`, 0 `<iframe>`, 0 "cookie", 0 "loader", 0 "USD" in the raw HTML. 1 `<audio>` element in the raw HTML (with an mp3 source) — not observed as a player in the browser page content.
- Fonts: "Eiko", "Inter".
- Colors: #000, #fff, #eeeeee, #fe5416 (orange accent), #1d1812, #524d46.
- Animations: spin 120s linear infinite (album-cover arc, --itemCount: 22); spinMobile 120s; recordSpin 3s linear infinite (vinyl); pulse 2s linear / 4s ease; ringPulse 2s cubic-bezier(0.5,1,0.89,1); popup 0.55s cubic-bezier(0.34,1.56,0.64,1); loadingIndicator 1s linear infinite; swiper-preloader-spin 1s linear infinite. Other keyframes: bars, grained, script-write.
- Transitions: .2s–1s; most frequent easing: ease 133×, cubic-bezier(0.34,1.56,0.64,1) 9×. Hero H1 inline: --animation-duration: 2s; --animation-delay: 0.5s (fadeUp).
- Breakpoints: max-width 768px (61×), min-width 768px (2×). .title font-size: 1em. prefers-reduced-motion: 0 rules.
