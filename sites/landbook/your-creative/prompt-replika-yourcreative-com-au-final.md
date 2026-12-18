# Lexicon Press Craft — Independent Creative Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, editorial agency sites: cream background, very large black sans headlines mixed with a handwritten script word, outline pill buttons, a grey cursor follower and a sticky bottom navigation bar.

## Goal
Build a 1:1 replica of the Lexicon Press Craft homepage, a fictional independent creative agency in Halvern / Corriston. One self-contained `index.html`. English copy verbatim.

## Rules
- Copy text verbatim, keeping arrows and em dashes ("→ START A PROJECT →", "INSIGHTS —"), and the repeated work tile (tile 7 and 9 have the same client).
- Truncated texts stay truncated, ending where the observation ended; do not complete them.
- Colours and fonts were described in words only: warm off-white/cream background, black text, pale green 3D ribbon shape with a coral-red sphere in the hero. Bold sans headlines; the word "Your" in a script style. Generic stacks only.
- Photos and the 3D hero shape become CSS/SVG placeholders. No `<video>`, `<img>` or external resources. Respect `prefers-reduced-motion`.
- No cookie banner, loader, marquee or counter.

---

# Replica Specification

## §1 Identity
"Lexicon Press Craft™", logo mark "YC™". Independent creative agency; homepage plus a Studio page (not built).

## §2 Header
Logo "YC™" left; right "CONTACT →", Instagram and LinkedIn icons, search icon. A sticky bottom navigation bar appears on scroll: "PROJECTS", "SERVICES", "STUDIO", "SECTORS", "INSIGHTS". A grey circular cursor follower tracks the pointer and sits over links on hover.

## §3 Hero
Huge title "Your Creative™" styled as script "Your" + bold sans "Creative™", shown as the brand line "Lexicon Press Craft™". Sub "Independent creative agency. Halvern / Corriston." Paragraph "We're a team of designers, developers, strategists & storytellers. We use design, strategy & digital to create real change for the people and the planet." Button "→ START A PROJECT →". Pale green 3D ribbon loop with a coral-red sphere (seen on first load only).

## §4 Our work
Title "Our work" — letters "OUR WORK" at staggered heights, scroll-driven. "From a first click, to a final pixel — we've been pushing boundaries and reshaping brands since 2016." "WORKING FOR CHANGE —" / "We help brands, governments, and organisations create positive impact through design, strategy and digital."
Tiles in order: 1 "HHC Harbourline Housing Collective", 2 "We Are Rallypoint", 3 "Memory Care Alliance", 4 "Tallow Valley Water", 5 "The Lantern", 6 "Moving Image House", 7 "Cova Interiors", 8 "Nibra Health", 9 "Cova Interiors", 10 "Westgate Mission", 11 "Pride Health Network", 12 "The National Institute University", 13 "Corriston Tech Institute", 14 "Kellan Institute", 15 "Shalom Care", 16 "SafeWork Halvern", 17 "The Children's Hospital Foundation", 18 "Little Kin Mums", 19 "The State Gallery", 20 "Building Standards Authority", 21 "Ethical Super Co", 22 "Harbourline Housing Collective". Then "Our clients & projects" / "The future is bright" / "See all projects". A floating pill "Harbourline Housing Collective" hovers over the grid.

## §5 Insights
"INSIGHTS —" / "Thoughts, ideas, and musings from the Lexicon Press Craft team." / "Insights from the team". Carousel cards: "What is design thinking?", "Designing a new brand for a not-for-profit", "Why we're a 4-day week workplace", each "Read more"; link "View all insights". Draggable (not tested; build as horizontal scroll).

## §6 Closing
"Want to work with us?" / "We'd love to hear from you."

## §7 Footer
"We acknowledge the traditional custodians of the lands, waterwa" [truncated]. "We are committed to practices of anti-oppression, and transformative justice, always allying with th" [truncated]. "Address" / "Lexicon Press Craft Agency" / "Shop 7, 14 Example Lane" / "Northbank, Halvern". "New Business" / "hello@lexiconpresscraft.example" / "+00 400 000 000". "Connect" Instagram, LinkedIn. "Keep in touch —" / "Occasionally we send out insights & host wee events in our Northbank studio." / field "Email Address" / "→ JOIN →". "Proudly partners of:".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero 3D ribbon with coral sphere | Load | Not observed as motion (present on first load only) | not recorded |
| 2 | "OUR WORK" letters staggered | Scroll | Verified | not recorded |
| 3 | Grey circular cursor follower | Pointer | Verified | not recorded |
| 4 | Sticky bottom nav appears | Scroll down | Appearance only | not recorded |
| 5 | Floating client pill over work grid | Scroll / hover | Presence only | not recorded |
| 6 | Insights carousel drag | Drag | Not tested | not recorded |
| 7 | Loader, marquee, counter | — | Does not exist | — |

## Responsive
Only desktop was observed. Build stacks the work grid to two then one column under 900 / 600px; the bottom nav stays.

## What Does Not Exist
No cookie banner, login gate, age gate, loading screen, marquee or counter.

## Build
One `index.html`, inline CSS/JS, generic sans + cursive stacks, links to "#".

## Verify
Order header → hero → our work → insights → closing → footer; truncations intact; cursor follower disabled on touch and reduced motion; no external URLs.
