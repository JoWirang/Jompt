# Rule & Space Two — Sports Creative Studio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds kinetic agency sites exactly, keeping copy, type weight and motion models intact without adding or "improving" anything.

## Goal
Rebuild the Rule & Space Two homepage (rulespacetwo.example), a sports-focused creative direction and production studio: stark black-and-white framework, very heavy condensed type, an organic morphing hero blob filled with colour photo fragments, a scroll-driven 3D stone section and a work list. One self-contained `index.html`, inline CSS/JS, all imagery as CSS gradients or inline SVG, no `<video>`, no external assets.

## Rules
- Copy verbatim, all caps as recorded. "©Rule & Space Two 2026" has no space after ©.
- Wordmark is extra-bold and distressed (rough edges) — never clean.
- Display type is very heavy condensed all-caps sans; nav labels small plain uppercase.
- The hero has no CTA button. The blob morphs continuously; the 3D stone is scroll-driven, not draggable, not a carousel.
- The source has a white preloader with one small black dot, "LOADING" and a percentage counter; keep it short and non-blocking.
- No rounded corners, no card shadows, no accent colour beyond black, white, grey and photo colour.
- Add nothing: no extra sections, forms, popups, cookie banner, newsletter, social links.

---

# Replica Specification

## §1 Identity
Rule & Space Two (Rule & Space Two Global) — agency site. Gallery note: "A striking sports-focused agency site with kinetic project showcases, bold typography, and a stark black-and-white framework punctuated by colour photography." English only, no theme toggle.

## §2 Palette & Type
Hero white `#FFFFFF`; black sections `#000000`–`#111111`; stone grey `#8A8A8A`–`#9A9A9A`; faint topographic contour lines `#D9D9D9`–`#E5E5E5`; full-colour photo fragments (green fields, red dirt, blue sky, skin tones). Generic heavy condensed sans for display, plain sans for labels.

## §3 Loader
White full screen, a small black dot centred, "LOADING" and a counting percentage (observed 14% → 90% → 97%).

## §4 Header
Top-left wordmark "Rule & Space Two"; top-right "WORK" / "ABOUT" / "CONTACT".

## §5 Hero
Large organic blob in the centre with colour photo fragments (a runner, rocks, a field, a branded shirt) and blurred black droplets around it. Bottom-left, two lines: "WE OFFER CREATIVE DIRECTION" / "& PRODUCTION FOR ATHLETICISM." Bottom-right: "SCROLL DOWN".

## §6 Black section
Grey 3D stone with "Rule & Space Two" engraved, surrounded by a collage of video stills. Text "Rule & Space Two GLOBAL 2025". Stone rotates and shifts with scroll.

## §7 Work list (title + year + client + still)
1 "DEVIATE 2025 KOVA" · 2 "80 WINTERS 2025 AUBRIEL" · 3 "MILIMANI 2025 SALVERN" · 4 "NOT QUITE GONE 2026 LE PIGNON CYCLING CLUB" · 5 "WESTERN STATES 2025 SALVERN" · 6 "LIFE EDITION (LE) 2025 CIRRO" · 7 "SUMMER NIGHTS 2025 CIRRO" · 8 "JULES DU MARAIS 2026 JULES DU MARAIS". A "LIST VIEW" / "GRID VIEW" pill switches between grid and list (list rows like "DEVIATE / KOVA / 2025 / 001").

## §8 Middle sections
- "AVAILABLE WORLDWIDE" (single line).
- Manifesto over faint contour lines: "WE HELP SPORTS BRANDS TELL STORIES THROUGH FIELDWORK, NARRATIVE, AND CREATIVE RESEARCH, WITH DEEP PRODUCTION EXPERTISE."
- "BEHIND THE SCENES": horizontal photo strip (camera crew by a graffiti wall, monitor showing trees, runner in a mossy cave, red dirt and camera). No captions.
- "WE'VE WORKED WITH SPORTS BRANDS AND ATHLETES WORLDWIDE."
- "SERVICES": CREATIVE DIRECTION, VIDEO PRODUCTION, POST-PRODUCTION, PHOTOGRAPHY, VFX.
- "CLIENTS": SALVERN, ONWARD RUNNING, KOVA, VEXA, THE SOUTH RIDGE, SAVONY, GARVIN, CIRRO, SHOKA, AUBRIEL, ALTIMA SPORTS, LE PIGNON.
- "ATHLETES WE'VE WORKED WITH": MATHIS BLANCQUART, CONNOR MARTS, HELENA OBARA, TOM EVERSLEY, JULES DU MARAIS, RENAN GRACIEL, MARIANE HOLLAND.

## §9 Footer
Large lines: "NOT THE FINISH LINE." / "LET'S BUILD YOUR VISION" with link "WORK WITH US" / "IT'S STEP ONE." Bottom row: "©Rule & Space Two 2026", button "COPIED" (copies an email; address not recorded), "WEBSITE BY SANTA RIVA".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loading counter | load | Dot + LOADING + percentage climbing | Verified |
| 2 | Hero blob morph | continuous | Outline and droplets slowly change shape | Verified |
| 3 | Hero pinned break-up | scroll | Collage splits into stretched floating images, background turns black | Verified |
| 4 | 3D stone | scroll | Stone changes angle/position; collage revealed | Verified |
| 5 | List row hover | hover | Hovered row bright, others dim, soft blurred orange preview behind | Verified |
| 6 | List/Grid toggle | click | Instant swap; pill label flips | Verified |
| 7 | COPIED button | click | Copies email — content not recorded | Not observed |
Durations not recorded; use natural easing.

## Responsive
Desktop only observed. Fallback: display type scales with viewport width, lists stack in one column under 760px.

## What Does Not Exist
No hero CTA, forms, popups, cookie banner, newsletter, social links, address or phone. About page and case-study detail pages were not captured — do not invent them.

## Build
Single `index.html`: loader → header → hero → black stone section → work (grid/list toggle) → AVAILABLE WORLDWIDE → manifesto → BEHIND THE SCENES → services/clients/athletes → footer. JS: loader counter, scroll-linked stone rotation, list/grid toggle, copy button. `prefers-reduced-motion` stops morphing and skips the loader.

## Verify
Compare side by side. Report No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), architecture/type first, small details last.
