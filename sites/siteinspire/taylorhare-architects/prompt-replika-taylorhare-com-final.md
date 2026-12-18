# Julian Weber Systems — Architecture Practice Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, landscape-led architecture portfolios exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Julian Weber Systems (julianwebersystems.example), a fictional small architecture practice with studios in London, Copenhagen and Los Angeles. One `index.html` with the home page and a "Practice" view (hash route `#/practice`) opened from the round orange menu button. English copy verbatim.

## Rules
- Copy text verbatim.
- Do not build the dark "JW." preloader or the very slow load (about 10–27 s of near-black screen); show the hero immediately.
- Show both observed end states in order on one page: the aerial white-cliff hero, then the intro panel with the barn-house photo.
- The footer clocks are built STATIC exactly as observed ("DK CET 12:22 / 29 NOV 2026" etc.).
- Only the PRACTICE menu item was opened; APPROACH, STUDIOS and CONTACT stay as menu labels without views.
- No cookie banner (none seen). No forms.
- Colours: warm cream, white, black text, round orange menu button, sage green, dark charcoal-green, muted grey-green photography. Type: a large, light, bookish serif for headlines; small plain text for body; small capitals for labels. Generic font stacks only.
- Replace every photo with a CSS gradient placeholder of the same subject.

---

# Replica Specification

## §1 Identity
Name "Julian Weber Systems"; monogram "JW."; site type: architecture practice portfolio (London, Copenhagen, Los Angeles). Language: English. No login, age gate or cookie modal.

## §2 Header and menu
- Top left: "Julian Weber Systems" and the monogram "JW.". Hover shows no change.
- Round orange menu button fixed at the bottom right. Hover shows no change; click opens a menu: "PRACTICE", "APPROACH", "STUDIOS", "CONTACT".

## §3 Hero
Full-screen aerial photo of white cliffs with the monogram "JW.".

## §4 Intro panel (cream)
- Headline: "Architecture is about much more than buildings. We create places."
- Paragraph: "We are a small, award-winning practice of architects and designers, working across Britain, Europe and the USA. Our work is often rooted in the countryside and the coast, and always starts with people. Because people matter more than buildings. Each project is designed from the inside out, working from the details to the whole. Our aim is to deliver high quality buildings that are rooted in place, and that make life better for those who use them."
- Barn-house photo beside it.

## §5 Pinned project section
Three full-height projects pinned in turn while scrolling:
- "HOLMGAARD MANOR (MIDTJYLLAND)" — label "Fields".
- "THE GREAT ESCAPE (LOS ANGELES)" — label "Hills".
- "HOUSE AROUND A GARDEN (TUNBRIDGE WELLS)" — label "Fields".

## §6 Foundations
- "Foundations in the land."
- "Most of our projects sit within a setting that matters, whether it's the open Danish landscape, the gardens of a listed London house or the hills above Los Angeles. They are shaped by their surroundings, our work is grounded in the context. What we build is designed to respond to its landscape, its history and its setting."
- "Architects Guild Directory".

## §7 Footer
- "Want to know how we work? Read about our approach"
- "Where we are"
- "LONDON" — "Unit 4, 1st floor, 12 Fernhill Row, London, E0 1AA"
- "COPENHAGEN" — "14, 2nd Floor, Lindegade, DK - 0000, Copenhagen V"
- "LOS ANGELES" — "200 Example Avenue, Suite 100, Los Angeles, CA 90000"
- Clocks: "DK CET 12:22 / 29 NOV 2026", "UK GMT 11:22 / 29 NOV 2026", "USA PST 03:22 / 29 NOV 2026"
- "Our London studio is led by Julian Weber and Mara Lindqvist, and is supported by our studios in Copenhagen and Los Angeles."

## §8 Practice view
- "PRACTICE"
- "Julian Weber Systems is an architecture practice that has worked across Britain, Europe and the USA. We are a small practice of architects and designers, working across Britain, Europe and the USA. Our work is often rooted in the countryside and the coast, and always starts with people. Because people matter more than buildings."
- "We don't have a house style. Instead, we look for an individual response to each brief, and to the particular site it sits in. Our starting point is always the landscape, the culture, the history and the brief. We listen carefully to our clients and spend time thinking and drawing before we respond."
- "A practice of people"
- Large image area on the right rendered as a plain sage-green block (as captured).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Dark "JW." preloader, then hero | load | not verified, not built | code: opacity 500–1200 ms, cubic-bezier(0.25,0.1,0.25,1) |
| 2 | Footer clocks | time | not verified (stayed fixed during ~1 min) | code refreshes every 60 s, HH:mm only |
| 3 | Section reveal / pinned projects | scroll | not verified | scroll-driven, no duration |

Code-only: carousel fade 0.3 s; dominant easing cubic-bezier(0.25,0.1,0.25,1); no keyframes.

## Responsive
Only desktop observed. Measured breakpoints: 390 / 767 / 1920 px; H1 scales from 36px to 100px with line-height 1.14em. Stack the intro and practice columns below 768px.

## What Does Not Exist
Preloader in the build, cookie banner, forms, APPROACH/STUDIOS/CONTACT views, live clocks, hover effects on the menu button.

## Build
One `index.html`, inline CSS and JS; sticky pinned project panels via `position: sticky`; orange round menu toggling an overlay list; hash route `#/practice`; static clocks; gradient placeholders.

## Verify
- Hero, cream intro, three pinned projects, Foundations block, footer with three studios and three static clocks.
- Orange button opens the four-item menu; PRACTICE shows the practice view with the sage block.
- No external requests, no `<video>`, no preloader; reduced motion disables any smoothing.
