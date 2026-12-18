# Haven Supply Craft — E-commerce Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds clean, editorial agency sites with serif headlines, pale pill buttons and black panels, exactly as observed.

## Goal
Build a 1:1 replica of Haven Supply Craft (havensupplycraft.example), a fictional Storefront Plus e-commerce agency. One `index.html` with two views: the home page and Projects (hash route `#/projects`). English copy verbatim.

## Rules
- Copy text verbatim, including inconsistent spellings: "HANA WREN" vs "HANNA WREN" vs "Hanna Wren", "Kalberg" vs "Kälberg". Do not normalise them. Write capitals literally; no `text-transform`.
- Colours in words only: white page, dark text, dark serif headlines, pale grey-green pill buttons, black panels for the call to action and footer, all photos shown as a blurred taupe/brown-grey colour wash. Generic font stacks only.
- The cookie notice is not built. The Menu was never opened; its contents are unknown.
- Stats panel shows only the two observed figures, statically.
- Motion: load fade/blur-to-sharp 0.6s cubic-bezier(.215,.61,.355,1); scroll reveal 1s with 0.15s stagger. Hovers stay static. Respect `prefers-reduced-motion`.
- Only desktop was observed.

---

# Replica Specification

## §1 Identity
"Haven Supply Craft", an e-commerce agency (portfolio + services). Language English. No login or age gate.

## §2 Header
Left: "Haven Supply Craft by Haven Supply Craft". Right: "Menu", "ENQUIRE", "START YOUR PROJECT".

## §3 Hero
Headline "We're a Storefront Plus agency that builds the best websites for the best brands." Pale grey-green pill "START YOUR PROJECT". Below, a phone mockup rendered as a blurred colour wash. Client logo strip: "NORTHEDIT", "MILLA LASHES", "HANNA WREN", "Kälberg", "LOVELY LANE", "Pembrook".

## §4 What we do
"What we do." / "It's all done in-house." Service rows: "Design + UX", "Storefront Plus", "Migrations", "Identity", "Digital", "Retainers", button "Learn more".

## §5 Our projects
"Our projects" / "All projects". Cards (blurred photos): "HANA WREN", "Kalberg", "THE TAILOR CIRCLE", "LE RENARD", "Little Meadow", "Pembrook", "Calm Works".

## §6 Dark panel
"We can't wait to get started on your project. Let's make your website your best sales channel." "Why Haven Supply Craft?" / "We offer everything you need to run your store": "Storefront Plus", "Migrations", "Growth", "MailFlow", "Storefront POS", "Subscribly". Testimonial: "They have helped us with the new website, and it has been great to have the guidance and the knowledge of the team at Haven Supply Craft." — "Ella Marsh-Dunmore — Ecommerce Manager at Northedit".

## §7 Stats
"+12% Revenue YoY", "+6% New Customer CVR YoY".

## §8 Footer (black)
"Got a project to discuss? We'd love to hear from you.", "Get in touch", "© 2016 – 2026", "Instagram", "LinkedIn", "Legal", "Certified Good Business".

## §9 Projects view
Black page, large grey headline "We seamlessly blend beautiful design with expertly written code to create conversion-focused Storefront stores." "Filter": "All", "Storefront", "Digital", "Identity". Tiles: "The Tailor Circle"; "Hanna Wren — A warm, confident rebrand and bespoke Storefront Plus replatform for Hanna Wren" with tags "Rebrand", "Migration", "Design + UX", "Storefront Plus"; "Pembrook".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Fade / blur-to-sharp of headline and hero | load | verified | 0.6s cubic-bezier(.215,.61,.355,1) |
| 2 | Sections reveal on entering the viewport | scroll | verified | 1s, stagger 0.15s |
| 3 | "Learn more" light-grey circle fill; "Get in touch" no change | hover | not verified | not recorded (static) |

## Responsive
Desktop only observed. Under 900px, stack the grids to one column and shrink the headline.

## What Does Not Exist
Cookie banner in the build, opened menu, stats carousel rotation, sharp photos, forms, login.

## Build
One `index.html`, inline CSS/JS, hash routing, IntersectionObserver reveal, gradient photo placeholders.

## Verify
- Home order: header, hero, logo strip, What we do, Our projects, dark panel, stats, footer.
- `#/projects` shows the black headline, filter and three tiles.
- No external requests, no media tags; spelling inconsistencies preserved.
