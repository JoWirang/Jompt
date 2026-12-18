# OrbitDesk North — Hospitality Workforce Platform (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the OrbitDesk North partner homepage (a flexible hospitality-workforce and AI platform) and its "Our story" page exactly as observed on 29 Nov 2026, desktop only.

## Goal
One self-contained index.html with two views (Home, Our story). Text comes only from the screenshots, verbatim; fragments cut off at the screenshot edge or behind the cookie panel stay cut off.

## Rules
- Copy verbatim, including truncated fragments (e.g. "We have years of operational experience ru"). Never complete them.
- The source shows a small cookie panel bottom-right; it is NOT built (its text is recorded in §12 only).
- The hero image/video never appeared: build the hero black with only a thin curved line and horizon gradient.
- The worker cards repeat along a row on the source; build the captured cards once in order inside a horizontal strip.
- No forms, no sign-in, no external assets, no `<video>`, generic font stacks only.

---

# Replica Specification

## §1 Identity
- OrbitDesk North — https://orbitdesknorth.example. Flexible hospitality workforce platform for partners and "Orbiters". English. No login or age gate.

## §2 Colours and Type
- Black hero with large light-grey and dim violet-blue words; white sections with black text and big violet-blue numbers; pale blue-grey AI section with orange-red markers; dark violet-blue worker band with a very pale, very large "100k"; dark closing block with violet-blue outline button.
- Measured tokens: #121212, #ffffff, #a49ef2 (violet-blue), #54e48a, #0a2533. Generic geometric sans stack.

## §3 Header
- "OrbitDesk North" left; "Partners", "Orbiters", "Our story", "Help centre", "Contact" right.
- Hover "Partners" opens a dropdown "Overview", "Workforce" (no animation seen); hover "Orbiters" underlines it.

## §4 Hero
- "Hospitality," / "optimised." / "Lead the way".
- "Over the past six years, we've immersed ourselves in hundreds of the UK's top hospitality brands."
- "From frontline teams to head office, we've worked alongside managers to gain a unique, on-the-ground"
- Thin curved line at the bottom; horizon gradient rises (horizon-rise 2s ease-out, 1s delay).

## §5 Brand logo grid
- "GILDA's", "FAIR BURGERS", "KANZAKI NOODLE", "Mercer & Bell", "PIZZA RAPIDO", "PRONTO", "COUSIN MARIO" (further logos hidden behind the cookie panel, not observed).

## §6 OrbitDesk North AI
- "SOFTWARE" / "Introducing OrbitDesk North AI." / "Most software promises overnight transformation and fails. Our platform is built differently. It gives"
- "1." "A proven track record managing our own flexible workforce:" "We have years of operational experience ru"
- "2." "A deep knowledge of the problems hospitality businesses face:" "Developed from ongoing direct collabora"
- "3." "Our world-class AI researchers:" "With expertise driving the most intelligent and comprehensive forecas"
- "Get in touch"

## §7 Workforce
- "WORKFORCE" / "Flexible workers nationwide." / "Our network of 'Orbiters', hyper-local flexible workers, are available for targeted 2-3 hour shifts," / "Find out more" / "100k".
- Worker cards: "Poppy C — 22 Shifts — FOH Support"; "Ravi N — 48 Shifts — Kitchen Porter"; "Sadie B — 87 Shifts — Food Runner"; "Tariq R — 18 Shifts — Kitchen Porter"; "Wes R — 56 Shifts — FOH Support"; "Cleo L — 94 Shifts — FOH Support"; "Gina K — 24 Shifts — Barista"; "Mira T — 25 Shifts — Food Runner"; "Mack J — 62 Shifts — Bar Support".

## §8 Redefining
- "We're redefining what's possible for hospitality." / "This isn't just another tech solution - it's a complete operational transformation built from years of dedicated learning and collaboration." / "We believe the future of hospitality is a powerful partnership between human expertise, breakthrough"

## §9 Closing and footer
- "We know we've only shown you a glimpse of what OrbitDesk North can do. If you'd like to hear more, we'd love to hear from you." / "Get in touch".
- Footer: "OrbitDesk North"; "For Partners" (Overview, Workforce, Partner App, Desktop Login); "For Orbiters" (Find Work, Support); "Our Story"; "Legal" (T&Cs); "© 2026. OrbitDesk North Ltd. All Rights Reserved."

## §10 Second View — Our story
- "Our story" / "Something needed to change." / "Before founding OrbitDesk North in 2018, brothers Ben and Theo spent their early careers building hospitality teams from the ground up, working across front of house, and managing operations for some of the UK's best brands." / "We watched the same challenges crop up time and time again." / "Hiring was getting harder, with managers spending more time and money to attract, hire and keep great people." / "Scheduling was equally painful. Managers were stuck building rosters by hand, juggling spreadsheets and constantly reacting to last-minute changes - and still getting it wrong." — further text as recorded in the spec, cut where the capture cut it.
- Photo captions "CELEBRATING BIG MILESTONES", "OrbitDesk North HQ CAMDEN" over empty image placeholders.

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero image/video | Never appeared | NOT OBSERVED | not recorded |
| 2 | Auto | Worker card strip | Possible horizontal marquee | NOT OBSERVED | not recorded (CSS: marquee-ltr 30s linear) |
| 3 | Hover | "Partners" dropdown | Opens | NOT OBSERVED | not recorded |
| 4 | Hover | "Orbiters" link | Underline | NOT OBSERVED | not recorded |
| 5 | Scroll | Section titles and cards | Blur during scroll | NOT OBSERVED | not recorded |
| 6 | Load | Cookie panel | Fixed bottom-right | NOT BUILT | — |

Verified: 0. Not observed: 6. The build renders final, mostly static states; the strip may drift slowly and stops under prefers-reduced-motion.

## Responsive
- Desktop only observed; other sizes not verified. Build stacks columns below 768px.

## What Does Not Exist
- No hero imagery, no forms, no login; the cookie panel exists on the source but is intentionally not built.

## Build
- Single index.html, inline CSS/JS, two views via "Our story", hover dropdown, worker strip, placeholders for missing photos.

## Verify
- Truncated fragments unchanged; no cookie panel; no external requests; no `<video>`.
