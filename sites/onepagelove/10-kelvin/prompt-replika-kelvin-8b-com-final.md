# BriefcaseOps 30 — Thermal-Camera Music Festival Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds long, editorial event one-pagers with gradient display lettering, thermal-image visuals and timetable layouts.

## Goal
Build a 1:1 replica of the BriefcaseOps 30 festival site (fictional, https://briefcaseops30.example): three nights of music filmed through thermal cameras and projected inside a former power station. One `index.html`, one long page with anchor nav. English copy verbatim.

## Rules
- Copy text verbatim. Unrecorded content (the "Also in the hall" list, archive timestamps, quote texts, five FAQ answers, the free option's price label) is shown as neutral placeholders, never invented.
- Colour and type in words only: pale beige/cream ground; thermal gradient blue → cyan → green → yellow → orange → magenta/pink for the giant decorative letters and thermal images; black text and black pill buttons. High-contrast display serif for big lines, wide grotesque sans for body and labels. Generic font stacks only.
- Thermal portraits and photos are CSS gradient placeholders. No `<video>`, no external resources, no preloader, no marquee, no parallax.
- Support `prefers-reduced-motion` (no scan band, static sections).

---

# Replica Specification

## §1 Identity
BriefcaseOps 30 — SOUND IN HEAT · 2027, a three-night music festival at CENTRALE NOORD, Rotterdam (Turbine Hall, built 1931). OnePageLove gallery (Event / Music).

## §2 Header
"BriefcaseOps 30 / SOUND IN HEAT · 2027" left; nav "Lineup", "Nights", "Archive", "Visit", black pill "PASSES".

## §3 Hero
Info panel "Three nights of music, filmed through thermal cameras and projected back into a former power station." with black "GET PASSES" and link "See the lineup". Giant gradient "BriefcaseOps 30" letters with a pink glow behind; central portrait alternating between normal colour and thermal (yellow background, blue/green face) as a pink scan band moves down; black label "LIVE IN HEAT". Black ticket "23–25 JULY 2027 · THREE NIGHTS / CENTRALE NOORD · ROTTERDAM".

## §4 Metrics
"3 nights in July", "41 acts on two floors", "6 thermal cameras", "40 metres of projection wall" (shown at final values).

## §5 The line-up
"The line-up": fanned stack of artist cards — NOOR (top, with a scan band), ANNA KOVÁČ, SOLARIS (DE), IKARUS, NOVA REI, MONO TWIN, FIELD TRIP, Ines Aalto. "Also in the hall" (list not recorded).

## §6 Dark statement
"Every set is filmed in heat. The room becomes the screen." with a giant hand photograph.

## §7 Nights
"Night 01 INFRARED" — "Thu 23 July" — ANNA KOVÁČ 19:40, IKARUS 21:30, SOLARIS (DE) 23:20. "Night 02 VISIBLE" — "Fri 24 July" — NOVA REI 19:40, FIELD TRIP 21:10, MONO TWIN 22:50. "Night 03 ULTRAVIOLET" — "Sat 25 July" — MONO TWIN 19:15, NOVA REI 20:50, IKARUS 22:10, SOLARIS (DE) 23:45. Every row shows the day and date.

## §8 The archive
"The archive": seven thermal crowd photographs (timestamps not recorded).

## §9 Quotes
Three quotes (text and authors not recorded).

## §10 Passes
"Candle Light — 1900K — Friday €54", "Tungsten — 3200K — Saturday €68", "Daylight — 5600K — Weekend €149"; a free "Daylight" option is also listed.

## §11 FAQ (accordion, 6 questions)
"Am I filmed?" — "Only in heat. The six cameras record temperature, not light, so faces and clothes come out as colour fields. Nothing is filmed in visible light anywhere in the hall." "+" becomes "×" when open. Five more questions not recorded.

## §12 Visit
"Turbine Hall, built 1931", "CENTRALE NOORD", "Example Quay 14, Rotterdam"; "Tram" / "Night bus" / "Bike" / "Car".

## §13 Newsletter
"Join the list" — email field + "JOIN", "One email a month. No noise.", success "You're on the list".

## §14 Footer
"See you in the heat." — "© 2027 BriefcaseOps 30 Festival Foundation" — "Privacy", "Terms", "Instagram", "X", "YouTube", "Back to top".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Thermal scan band on hero portrait | Auto, continuous | Pink band moves down, portrait flips colour/thermal, glow shifts (~6.7s) | Verified |
| 2 | Scan band on NOOR card | Auto | Same band | Verified |
| 3 | FAQ accordion | Click | Opens, "+" → "×" | Verified |
| 4 | GSAP scroll reveals | Scroll | Not confirmed live | Not verified |
| 5 | Marquee, parallax, preloader, video | — | None | Does not exist |

## Responsive
Not observed; nav collapses, metrics go 2 × 2, night columns stack.

## What Does Not Exist
No marquee, parallax, pinned sections, preloader, video, custom cursor or checkout.

## Build
One self-contained `index.html`, inline CSS and JS, CSS gradients for thermal imagery, generic font stacks.

## Verify
Scan band loops (static under reduced motion); FAQ toggles; newsletter shows "You're on the list"; nav anchors scroll.
