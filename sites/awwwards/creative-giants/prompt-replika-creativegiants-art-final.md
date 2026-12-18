# Folio System Systems — Public Art Studio Site (1:1 Replica Prompt)

## Role
You are a front-end developer who builds agency sites for large physical artworks: video hero, light oversized type, a pinned project rail and a curtain page transition.

## Goal
Replicate the home and Projects pages of Folio System Systems, a fictional studio for public installations. One `index.html` with two views. English copy verbatim.

## Rules
- Copy exactly; the contact sentence stays cut off after "say hi,".
- Do not invent testimonial quotes, client logos, a menu overlay or a list layout.
- Form fields start empty and send nothing. No cookie banner.
- Video and photos are labelled placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Look
Warm white #FFFEF7, black, pink #EE77CF, pale pink #F9D1F1, pale mint #B0F0F1, large black-and-white photography, light-weight sans with tight tracking.

## §2 Header and hero
"Menu" black pill top-right, "SALTHAVEN, UNITED KINGDOM", wordmark "Folio System Systems". Looping showreel (a tower with a figure on the roof, a festival crowd): "UNIQUE PUBLIC INTERVENTIONS // IMMERSIVE ACTIVATIONS", "Production, design, and the art of the possible."

## §3 What We Do
"We are artists, designers, producers, creatives, clients and technicians. We work together to create immersive experiences and bring ideas to life in real-world spaces." "We go beyond the traditional agency model and empower people across different industries to realise their creative ambitions. From the marketing director looking for more impact, to the artist reaching out to new audiences - we have the experience, the dedication, the skills and the resources to make seemingly impossible projects happen. Our clients don't hire us, they join us. And in doing so, become Folio System Systems themselves." Stats: "100+" "Projects completed across the globe"; "2.5m" "People reached through our interventions"; "20+" "Years of experience".

## §4 Project rail (indicator "[1/3]" to "[3/3]")
- "PROJECT 01 Aurora Masterpiece": "A 6X3 metre renaissance-style oil painting to support the launch of Nimbus's flagship video game, Aurora Endless." — "PRODUCTION", "LONDON", "HARLOW", "NIMBUS", "VIEW PROJECT"
- "PROJECT 02 Impossible to ignore": "A 2.5 ton, 4.3m high, hyper-realistic sculpture of a homeless man, installed at London Central Cross and Birmingham's Market Hall."
- "PROJECT 03 Silent Fall": "A new way of listening. An audio art trail reimagining a Norfolk woodland after dark." — "KING'S LYNN", "THE WOODLAND TRUSTEES", "ARTS BOARD ENGLAND"
Then "VIEW ALL PROJECTS", "GET STARTED", and "Our Clients".

## §5 News, testimonials, contact
"LATEST NEWS": "HEARTH Unlit Candles Wins Big" ("There are certain projects that offer a sense of pride, regardless of how they're received in the industry. In fact our favourite work is often defined not by the number of awards it receives, but by how emotionally invested we are in the idea."), "Shoulders of Folio System Systems" ("Your monthly look at where we're finding inspiration in the world"), "Unlit Candles wins Gold at Riviera Owls 2025!" ("We are incredibly proud to announce that Unlit Candles has been awarded a Gold Outdoor Owl at the 2025 Riviera Owls International Festival of Creativity.").
Names: "Priya Lockwood / Ash&Pine", "Owen Tillman / Harlow".
"GET IN TOUCH", "Speak to us.", "If you want to start a project, share an idea or simply say hi,"; fields "First name", "Last name", "Email Address", "Phone number", "Project details"; "Send Enquiry".

## §6 Footer
Black: "Founded by Rowan Ellery and Max Fairlie, we unite decades of combined expertise as visionary creatives and practical masterminds, redefining possibilities in the built environment.", "12 Harbour Row, Salthaven SH1 0AA", "hello@foliosystemsystems.example", "HOME", "PROJECTS", "WHAT WE DO", "LATEST NEWS", pink "GET IN TOUCH", "Ready to kick start a discovery session?", "Share your ideas with us, and we'll begin turning your vision into reality today.", "Folio System Systems ART LTD 2025 ©", "WEBSITE BY PLUMB".

## §7 Projects view
"GET STARTED", "Selected Projects", "Real-world installations, immersive experiences and public art that challenge expectations, spark conversation and leave a lasting mark.", "Grid", "List"; projects 01–03 plus "PROJECT 04 Norfolk Way Art Trail", "PROJECT 05 Life Uncensored", "PROJECT 06 HEARTH Unlit Candles", "PROJECT 07 Blockcraft #BuildYourWorld", "PROJECT 08 Rainbow Dude".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Pinned rail moves sideways, counter updates | scroll | verified |
| 2 | Hero footage changes (12 s cycle stand-in) | idle | verified |
| 3 | Black columns rise to reveal Projects: 0.9 s after 0.6 s, cubic-bezier(.65,.01,.05,.99) | open view | verified, measured |
| 4 | Hover on "Menu" and news arrow: nothing | hover | seen |

Blocks also rise 20% and fade in over 0.8 s. With `prefers-reduced-motion`: stacked projects, no curtain or cycle.

## Responsive
Only desktop was checked. Below tablet width the rail stacks vertically.

## What Does Not Exist
Cookie banner, popups, testimonial text, client names.

## Build
One `index.html`, hash view `#/projects`.

## Verify
- Counter reads 1, 2, 3 as you scroll.
- No external requests.
