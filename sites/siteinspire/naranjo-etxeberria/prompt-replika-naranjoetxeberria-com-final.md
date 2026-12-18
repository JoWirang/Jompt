# Mateo Cruz Systems — Graphic Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds austere, typewriter-style studio portfolios where a single long list of projects is the whole site.

## Goal
Build a 1:1 replica of the Mateo Cruz Systems homepage (mateocruzsystems.example), a fictional graphic design studio based in Harbourton. One self-contained `index.html` with inline CSS and JS, no external assets, no `<video>`.

## Rules
- Copy is verbatim, including typos and sentences cut mid-word.
- Colours: black background, white text, mid grey `#666666` for highlights, white ABOUT panel with black text, a reserved orange `#ff5100` for marquee variants only.
- Type: one small monospace stack at 12px with a 20px line box everywhere; no larger heading sizes.
- All project images are grey labelled placeholders (CSS only).
- Do not add a cookie banner, pop-ups, a hero or a footer. Do not invent categories or years for projects where none were observed.
- Base speed 300ms, ease `cubic-bezier(0.65, 0, 0.35, 1)`; the ABOUT panel appears without an observed slide.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Site name "Mateo Cruz Systems" (short mark "MCS"). A graphic design studio in Harbourton: a project in constant change with graphic design as its nexus. Language: English. Single page plus an ABOUT overlay on the same URL.

## §2 Header
Fixed black header. Left: "© 2026 MCS". Right: "SUBSCRIBE" (email field, left empty), "INSTAGRAM", "STORE", "ABOUT". Hover shows no visible change.

## §3 Filter Bar
Below the header: "PROJECT", "CATEGORY", "YEAR", then "ALL", "ART DIRECTION", "BRANDING", "DIGITAL", "EDITORIAL".

## §4 Project List (verbatim copy)
No separate hero; the page opens on the work list. Each project has a header row (name / category / year), a horizontal strip of image placeholders and a short text in a narrow column. Order, 2024 down to 2016:
- "HALCYON PRIVATE CLIENT" — "BRANDING, EDITORIAL" — "2024"; text "MCS has designed the visual identity of HALCYON PRIVATE CLIENT, the highest status membership in th" (cut mid-sentence, do not complete).
- "BELLWETHER & CO" — "DIGITAL" — "2024"; text "Animations for BELLWETHER & CO to welcome spring. Each of them reinterprets an archive advertisement with themes of flora and fauna."
- "FOODSCAPES" — "BRANDING, DIGITAL, EDITORIAL" — "2024"
- "POWER TALENTS AGENCY", "LIGHTHOUSE", "ALVAR TALBRECHT", "FAW BOOKS", "STINA GALLO", "RAFA MERINO", "TOMAS HILLWORTH", "DANCAROS", "OBLO MAGAZINE", "ZEVA MAN ACTIVE UTILITY", "HERON JEWELLERY", "TURISMO HARBOURTON", "LUMEN × SOUNDWAVE: "CLOSE TO PARADISE"", "LUMEN "PAST, PRESENT, FUTURE"" — "2016".

## §5 ABOUT Overlay
Click "ABOUT": a white panel fixed to the right edge (full width under 600px), black text:
"MCS is a project in constant change that has graphic design as its nexus. A community of creative minds that work on contemporary visual culture through a strong base of concepts that generate their own language."
"Founded in 2014 and based in Harbourton, MCS is a flexible team that collaborates with professional talent selected by empathy and mutual admiration, resulting in a multidisciplinary approach adaptable to all types of projects from different fields."
"Each member of MCS has a different personality and role, but they all pursue a single common goal: to solve each project in the best and only way possible."
"CONTACT" — "MCS", "12 Example Street", "Office 113", "00000", "Harbourton", "hello@mateocruzsystems.example", "+00 000 000 000". "NORTHGATE REPRESENTS", "35 Example Avenue", "00010", "Larkfield", "hello@mateocruzsystems.example", "+00 (0) 000 000 000". Headings "CLIENTS" and "AWARDS" (lists not observed). "CLOSE" hides the panel.

## §6 Footer
None — the page ends on the last project.

## §8A Motion Table
| No. | Element | Trigger | Status | Duration / Easing |
| --- | --- | --- | --- | --- |
| 1 | Grey placeholder replaced by image (lazy-load) | Scroll / pause in view | Not observed | not recorded |
| 2 | ABOUT panel appears from the right | Click "ABOUT" | Not observed | not recorded |
| 3 | Hover on "STORE" and project rows | Hover | Not observed | not recorded |

Source CSS values (unverified in the browser): base speed 300ms, gallery opacity 300ms linear, filter bar top 300ms with the ease above, marquee `translateX(0 → -100%)` linear infinite.

## Responsive
Only desktop was observed. Use a 48-column grid on desktop; under 600px the ABOUT panel spans 100vw and side margins shrink from 10px to 8px.

## What Does Not Exist
No hero, no footer, no cookie banner, no pop-up, no loader, no hover effects.

## Build
One `index.html`; JS toggles the ABOUT overlay and fades placeholder strips in when they enter view.

## Verify
- Black page, white 12px monospace text everywhere.
- Projects in the order above; the first description stops at "membership in th".
- ABOUT opens a white right panel and "CLOSE" hides it.
- No external requests, no `<video>`.
