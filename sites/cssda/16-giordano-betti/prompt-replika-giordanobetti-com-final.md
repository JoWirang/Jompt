# Henrik Solberg Prime — Cinematographer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer specialised in film and photography portfolios (full-screen viewers, scroll-snapping, restrained typography). You rebuild the Henrik Solberg Prime portfolio (henriksolbergprime.example) 1:1 from the specification below.

## Goal
One self-contained homepage: a black preloader, a fixed header, a full-screen scroll-snapped Works viewer (one project per screen) with a vertical progress line, a small intro paragraph, a role ticker and a white Contact modal. All hex values are visual estimates.

## Rules
- Copy text verbatim, including the duration format "03' 47'' 2026" and uppercase project titles.
- Project order: JUPITER, VAVAKO X STRIDEWEAR SS25, PARLAMI D'AMORE MARIU, 60 YEARS OF VALDORRA, NOOB.
- Roles are recorded only for JUPITER ("Cinematographer / 1AC / Colorist") and PARLAMI D'AMORE MARIU ("1AC / Drone pilot") — do not invent the rest.
- Film stills never rendered live: use black / dark-gradient stand-in panels.
- No footer, no forms, no cookie banner, no CTA buttons in the viewer. The About page was never opened — link to it only.
- Contact is a modal (no URL), not a page.
- Do not "improve" the design.

---

# Replica Specification

## §1 Identity
Henrik Solberg Prime — henriksolbergprime.example — portfolio of an independent cinematographer. Gallery award: Website of the Day, 6 Nov 2026; final score 8.31 (UI 8.38, UX 8.27, innovation 8.27, 15 votes). Category: Photography. Tags: Animated, Grid, WebGL. Gallery "About": "Henrik Solberg Prime's portfolio offers a smooth visual experience, showcasing his work through rich imagery and fluid interactions." English only, dark only. Multi-page: Home (= Works list), /works, /about, /works/jupiter.

## §2 Palette and Type
Black ~#000000–#0A0A0A; white text ~#FFFFFF; small grey meta ~#8A8A8A–#9A9A9A; thin white/grey vertical progress line ~#FFFFFF / ~#888888; faint grey intro ~#777777–#999999. Display: large elegant high-contrast serif (project titles, wordmark). Meta: small clean light sans. No font names published.

## §3 Preloader
Black screen: "Media loading", "000%" counting up, thin progress line, a file path "jupiter/frames/frame_1.webp", and "Henrik Solberg Prime is an independent cinematographer based in the Valmora hills but available worldwide." Then the site is usable.

## §4 Header (fixed)
Left: serif wordmark "Henrik Solberg Prime" with small italic serif subtitle "Independent Cinematographer". Right: "Works", "About", "Contact". Hovering "Works" inverts it into a white pill with black text.

## §5 Works Viewer
One full-screen project per scroll step (scroll-snap). Pattern: role line above the title, large serif title bottom-left, type/client line beneath, duration and year bottom-right. Hovering a title shows no preview. Titles overlap/crop briefly during transitions. A thin vertical progress line on the left edge fills as you advance.
1. "JUPITER" — "Music video / Ensemble Aurelia" — "03' 47'' 2026" — "Cinematographer / 1AC / Colorist"
2. "VAVAKO X STRIDEWEAR SS25" — "Livestream" — "00' 59'' 2024"
3. "PARLAMI D'AMORE MARIU" — "Music video / Lucio Ferraz" — "03' 15'' 2024" — "1AC / Drone pilot"
4. "60 YEARS OF VALDORRA" — "Documentary / Valdorra" — "04' 16'' 2026"
5. "NOOB" — "Music video / Nira" — "01' 04'' 2025"
Intro (bottom-left of the first screen, small faint sans): "An independent cinematographer and director of photography based in the Valmora hills but available worldwide".

## §6 Role Ticker and Contact Modal
- Ticker: Cinematographer, 1AC, Colorist, Livestream director, Editor, Drone pilot, Director, DOP, DP (position and motion unrecorded — use a slow, unobtrusive strip).
- Contact modal (white, opens instantly, clicking "Contact" again closes it and keeps scroll position): "SOMETHING IN MIND?" / "Let's create something meaningful together." / "hello@henriksolbergprime.example" / "photogram", "vidtube", "prolink" / "Open to new projects and collaborations starting November 2026."
- JUPITER detail page (not built here): "A deep dive into Jupiter, the largest planet in our solar system." Credits Direction, Cinematography, Music, Grade, VFX, Edit — HS.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Preloader | load | "Media loading", 000% → 100%, progress line | Verified |
| 2 | Scroll-snapped viewer | scroll | One project per step, titles overlap mid-transition | Verified |
| 3 | Vertical progress line | scroll | Fills per project | Verified |
| 4 | Idle | — | No continuous motion | Verified |
| 5 | Works hover | hover | White pill, black text | Verified |
| 6 | Title hover | hover | No change | Verified |
| 7 | Contact modal | click | Opens/closes instantly | Verified |
| 8 | Role ticker motion, About page, later works | — | Not observed | Unobserved |

## Responsive
Viewport not recorded. On small screens keep one project per screen, reduce title size with clamp(), stack meta lines.

## What Does Not Exist
No footer, no forms, no cookie banner, no viewer CTAs, no prices, feed, map, audio, 3D, language switcher or theme toggle.

## Build
Single `index.html`, inline CSS/JS, generic serif/sans stacks, CSS scroll-snap, dark gradient stand-ins (no `<video>`), `prefers-reduced-motion` skips the counter and ticker motion.

## Verify
Strings present: "Henrik Solberg Prime", "Independent Cinematographer", all five titles and meta lines, the intro paragraph, the ticker roles, "SOMETHING IN MIND?", "hello@henriksolbergprime.example"; no external requests.
