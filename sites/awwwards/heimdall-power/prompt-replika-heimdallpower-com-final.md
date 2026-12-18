# Solstice Works Studio — Grid Sensor Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds polished B2B technology sites: a floating black pill navigation, a large photographic hero, dated news, a mission statement, a dark tech-stack section with a draggable 3D-looking sphere, and big statistics.

## Goal
Build a 1:1 replica of the Solstice Works Studio site, a fictional power-grid sensor company (Dynamic Line Rating, "DLR"). One `index.html` with two views: the home page and the Technology page, switched by the nav link. English copy, verbatim.

## Rules
- Copy text verbatim. Do not invent a copyright line, quote text, form content or extra sections.
- Do NOT build the cookie banner or the chat widget popup that covered the original (they were only seen as overlays). Do NOT build the bottom footer rows hidden behind the banner.
- The Node sphere is draggable with pointer smoothing (transform transition 1s cubic-bezier(.16,.64,.32,1)); the stats are built settled ("60 +") with no hover swap; the repeated strip is static; the hero is static; the pill nav stays fully visible (sticky).
- All imagery is CSS or inline SVG (power-line photo as a pale blue-grey gradient with pylon lines, silver sphere). No external images, no `<video>`. Write no three-letter currency code.
- Respect `prefers-reduced-motion`; layout is desktop-first and stacks under 768px.

---

# Replica Specification

## §1 Identity
- Name: **Solstice Works Studio**, a power-grid technology company (Dynamic Line Rating sensors, B2B). Language English. No login gate, no age gate.

## §2 Structure (home, in order)
1. Announcement bar — "Aldervolt expands Dynamic Line Rating deployment with 100 additional Nodes. Read more here."
2. Floating black pill navigation — "Solstice Works Studio", "Solutions", "Technology", "Resources", "About Us", "Careers ↗", "Log In ↗", "Contact →".
3. Hero — pale blue-grey power-grid photo (CSS), large headline on the left "The Solstice Works Studio of Knowing", button "Explore our Tech", a Node model on the right.
4. News — heading "News" and four dated items: "OCTOBER 22, 2026" "Aldervolt expands Dynamic Line Rating deployment with 100 additional Nodes"; "OCTOBER 13, 2026" "Speed-to-Power with Solstice Works Studio"; "OCTOBER 8, 2026" "Netz Marlow is a new Solstice Works Studio customer"; "OCTOBER 1, 2026" "Solstice Works Studio Supports Eastmark's First Statewide DLR Deployment".
5. Mission — large statement "An optimized Solstice Works Studio grid is no longer a nice to have: It's the prerequisite to human progress."; five points "Unlock capacity and meet growing demand.", "Mitigate outages with foresight and flexibility.", "Protect and reinforce your assets grid-wide.", "Simplify and streamline compliance." (the original lists five points; only these four texts were captured, do not invent the fifth); button "Start Here"; a full-width repeated strip "OVERCOME TODAY'S CHALLENGES AND Solstice Works Studio TOMORROW'S PROGRESS." (static).
6. Customer logos (text wordmarks) — "Corriden GROUP", "aldervolt", "VOLTRA", "alpgrid", "BROAD RIVER POWER", "KGP".
7. Tech stack (black) — "Our tech stack"; "Virtual Node"; "Node" sphere (silver, with a dark circular opening that shifts as it is dragged) labelled "DRAG TO ROTATE"; "Solstice Works Studio Platform"; "Drone" with "Autonomous Drone Installation System ensures fast, safe deployment of Nodes in remote or hard-to-reach areas." and the link "Learn more →".
8. Statistics — "State-of-the-art sensors", big "60 +", "40% +", labels "Average capacity gains with DLR", "Average rate of Node deployment", "Time required to install or uninstall a Node by drone", "Node weight", "Global deployments"; attribution only, no quote: "Daniel Rowe, Manager of Energy and Distribution Management Systems, Broad River Power".
9. Footer (top part only) — "Solstice Works Studio", links "Home", "Solutions", "Technology", "Resources", "About Us", "Media Kit", "Careers ↗", "Log In ↗", "IN"; "Get newsletter updates" with the checkbox text "I agree to receive email updates from Solstice Works Studio."; "KNOWLEDGE"; addresses "28 Harbour Street 0000 Fjordhavn, Northmere" and "214 Example Avenue, Suite 301 Riverton, EX 00000, USA".

## §3 Colour
Pale blue-grey hero, black floating pill nav and black tech-stack section, white content sections, orange-red accent (about `#E83E2E` / `#FF5C39`) for the announcement bar and buttons, near-black greys `#111113`–`#303033`, silver sphere, light grey `#F3F3F3`.

## §4 Typography
Bold grotesque sans for the headline, plain small sans for labels, large light numerals for statistics, a small mono for spec lines.

## §5 Technology View (second view)
Reached through the "Technology" nav link, with a way back to home. Content: "A New Standard in Grid Intelligence"; "A complete, system-wide tech stack — combining powerful software and precision sensors in a perfect blend of insight, coverage, and autonomous drone deployment."; "The Node"; "A smart and scalable sensor platform delivering real-time grid data across voltages, line diameters, and use cases."; "Firmware-over-the-air (FOTA) updates. Harvesting power directly from the power line. Built for scale and engineered for impact."; callouts: "SPEC 1" "WEIGHT: 3.5 KG" "DIMENSIONS: 20 CM" "(SPHERICAL)"; "SPEC 2" "CURRENT: 0-3000A" "VOLTAGE: 0-500 KV"; "SPEC 3" "LINE DIAMETER: 7-40 MM" "LINE FREQUENCY: 16-60HZ"; "SPEC 4" "TEMPERATURE RANGE: -40°C TO +200°C"; "SPEC 5" "CONNECTIVITY: SATELLITE, NB-IOT". Only the top of the page was observed; the Node sphere is drawn directly (no empty box state).

## §8A Motion Table
| # | Trigger | Element | Motion | Timing | Status |
|---|---|---|---|---|---|
| 1 | drag | Node sphere | the dark opening moves from the right edge toward the centre-right | transform 1s cubic-bezier(.16,.64,.32,1), pointer smoothing | verified |
| 2 | hover | statistic | figure swaps "60 +" to "40% +" | not recorded | unverified (not built) |
| 3 | time | hero photo | no movement captured | not recorded | unverified |
| 4 | auto | repeated strip | no movement confirmed | not recorded | unverified (static) |
| 5 | scroll | Node on the Technology page | grows and rotates with scroll | not recorded | unverified |
| 6 | scroll | SPEC 1–5 callouts | appear while scrolling | not recorded | unverified |
| 7 | scroll | pill nav | main links hide on scroll in the original | not recorded | unverified (kept visible) |

## What Does Not Exist
Cookie banner, chat widget, form submission, login, copyright row, any testimonial quote text.

## Build
One `index.html`, inline CSS and JS, two views switched by hash (`#/technology`), pointer-drag rotation for the sphere.

## Verify
- Home sections appear in the §2 order; the pill nav is always visible; the strip is static.
- Dragging the sphere rotates it with a 1-second transform ease.
- The Technology link opens the second view with SPEC 1–5; no cookie banner, no chat widget, no `<video>`.
