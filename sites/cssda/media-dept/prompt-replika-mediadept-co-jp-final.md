# Broadsheet Craft — Out-of-Home Media Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial corporate sites: huge pale serif type, photo collages, a black footer and letter-by-letter intro reveals.

## Goal
Build a 1:1 replica of Broadsheet Craft (Broadsheet Craft Studio), a fictional out-of-home advertising company in Harbor City. One `index.html` with two views: Home and About (`#/about`). English copy verbatim; Japanese lines exist only as generic Japanese placeholder text because they were not captured letter by letter.

## Rules
- Copy text verbatim. Keep "Always on Your Side" split: "Always" large elegant serif, "on" small, "Your Side" handwritten script.
- The About line "A dedicated team of professionals…" is truncated; do not complete it.
- Colours (described): white/off-white page (~#f9f8f7), black/charcoal text (~#262626), pale grey giant service words, a bright red-orange block behind the white "Broadsheet Craft" logo (~#dc0000), black footer with white text. Type: elegant serif for headings, small plain condensed sans for nav and labels; generic stacks only.
- The transit strip is static; the hero collage does not move; nav hover shows no change; page change is an instant swap.
- Imagery (building/billboard collage with "ARCADE", "ARCADE MUSEUM"; busy crossing photo with "PLAZA 21", "KNITWORKS", "THREADS") as labelled CSS placeholders.
- No cookie banner, modal or form.

---

# Replica Specification

## §1 Identity
Broadsheet Craft — corporate site of an out-of-home media company; English + Japanese; no login or age gate.

## §2 Header
Logo "Broadsheet Craft" top-left on a red-orange block; links "ABOUT US", "CONTACT".

## §3 Hero
Collage of buildings and billboards (labels "ARCADE", "ARCADE MUSEUM"). Headline "Always on Your Side"; its letters fade in on load: 0.8 s per letter, 0.03 s stagger, quart-out ease (opacity 0→1, x 30px→0).

## §4 Services
Giant pale-grey serif list: "Broadsheet Craft Prime", "Digital Billboards", "Wallscapes", "Billboards", "Flags". Small labels: "STREET", "URBAN", "TRANSIT", "STATION", "TRAIN", "BUS", "AIRPORT", "LIMOUSINE", "POP-UP", "PARK", "UNDERPASS", "EVENT". A repeating static transit strip "STATION TRAIN BUS AIRPORT LIMOUSINE".

## §5 Philosophy
"PHILOSOPHY" / "Always on" with a busy crossing photo (labels "PLAZA 21", "KNITWORKS", "THREADS") and coordinates "35.0000000° N , 139.0000000° E". Scroll-driven appearance.

## §6 Black block
"BROADSHEET CRAFT STUDIO".

## §7 Footer (black)
Huge white serif "CONTACT", generic Japanese text, "BACK TO TOP", "HOME", "ABOUT US", "CONTACT", "Instagram", "PRIVACY POLICY", "© 2024 BROADSHEET CRAFT STUDIO INC."

## §8 About view
"We are Broadsheet Craft", generic Japanese text, the truncated English line "A dedicated team of professionals…", and a vertical Japanese menu on the right edge.

## §8A Motion Table
| # | Trigger | Element | Motion | Timing | Status |
|---|---|---|---|---|---|
| 1 | Load | "Always on Your Side" letters | fade/brighten in | 0.8 s, stagger 0.03 s, quart-out | verified |
| 2 | Load | Hero collage | no movement | — | unverified |
| 3 | None | Transit strip | static | — | unverified |
| 4 | Hover | "ABOUT US" / "CONTACT" | no visible change | — | unverified |
| 5 | Scroll | Philosophy | appears on scroll | — | unverified |
| 6 | Click | Go to About | instant swap (black "Broadsheet Craft" screen seen between loads) | — | unverified |

## Responsive
Desktop only observed. Under 835px, scale giant type down and stack.

## What Does Not Exist
Cookie banner, forms, login, video, moving marquee, page-transition animation.

## Build
One `index.html`, inline CSS/JS, hash route `#/about`, per-letter spans for the intro, reduced-motion shows text instantly.

## Verify
- Intro letters stagger in; transit strip static; About line stays truncated; no external requests, no `<video>`.
