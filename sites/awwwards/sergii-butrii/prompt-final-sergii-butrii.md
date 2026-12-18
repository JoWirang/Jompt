# Loom Works Co — Walkable Illustrated Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, single-viewport illustrated portfolio landing scenes with a loader and a centred intro card.

## Goal
Build a 1:1 replica of the Loom Works Co site (fictional, https://loomworksco.example): an interactive one-page portfolio of a web and mobile developer, framed as a landscape you can walk around. Only the hero scene was reachable. One `index.html` with the loader and hero, plus a plain host 404 view for /pricing, /about, /blog, /contact, /careers.

## Rules
- Copy text verbatim. No header or nav, no cookie dialog, no prices, no carousel, no video.
- Do not invent the Intro, Projects, About, Contact or Footer sections: they exist in page data but were never visible. The page does not scroll; the journey only starts from "EXPLORE" or "Quick overview", which were not clicked — keep both non-functional.
- Colours (visual estimates): pale blue sky gradient #BFE3F2, pale yellow sun, mid green hills #6FA96A, orange/red accent #E86A2C (house, badge), charcoal text/buttons #222222, white rounded card. Terminal tokens: ink #234b3a, cream #f8fbfa, gold #ffd426, blue #5a8af5, green #41a06e.
- Type in words: large bold rounded sans for the name; regular sans body. Generic font stacks only.
- The scene is a CSS/SVG illustration, not an image.

---

# Replica Specification

## §1 Identity
Loom Works Co — interactive one-page portfolio. Desktop 1919×998, a fixed single viewport.

## §2 Loader
Plain screen: "Loom Works Co" with a percentage counter and a horizontal progress bar (seen at 81%, 93%, 99%), then the hero appears. The mark pulses (1.5 s ease-in-out alternate) and loader clouds drift (42 s / 52 s / 60 s linear).

## §3 Hero scene
Pale blue sky gradient, pale yellow sun upper centre-right, small white clouds, a small hot-air balloon top centre. Rolling green hills, a blue lake on the left, a pale winding path, trees, bushes and small flowers. A small orange house with a brown roof on the left hill, a small character on the path centre-right, a wooden signpost on the right. A large vertical letter "W" at the far right edge is part of the scene.

## §4 Centred card
White rounded card: heading "Loom Works Co"; subheading "A portfolio you can walk around"; a short paragraph introducing Loom Works Co as a web and mobile developer, this as a personal space, inviting visitors to explore the work through an interactive map with places to visit. Large dark pill "EXPLORE" — disabled while loading, enabled afterwards (pulses 2.5 s ease-in-out), not functional.

## §5 Corners and strip
Bottom left "Scroll to walk"; bottom right button "Quick overview" with a small arrow; bottom-right corner a small round orange/red badge "Webcraft" / "Honors". Along the bottom edge, partly clipped, a strip of small tech wordmarks (text only): "Next.js", "React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Supabase", "Docker", "Tailwind CSS", "GraphQL", "Figma", "GSAP".

## §6 404 view
Plain white host error page: "This page doesn't exist", "It may have been moved, removed, or never existed.", code "404 NOT_FOUND", footer links "VIEW DOCUMENTATION" and "COPY DEBUG PROMPT". No request IDs.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader counter + bar | 0→100%, then hero | Verified | counter JS; mark pulse 1.5 s ease-in-out alternate |
| 2 | Load | "EXPLORE" | Disabled, then enabled with a pulse | Verified | 2.5 s ease-in-out infinite |
| 3 | Time | Clouds / character / parallax | Could not be confirmed from stills | Not verified | — |
| 4 | Scroll | Page | Does not move | Verified | — |
| 5 | Click | EXPLORE / Quick overview | Not clicked | Not verified | — |

## Responsive
Only desktop observed; keep one fixed viewport (overflow hidden).

## What Does Not Exist
No header/nav, cookie dialog, prices, carousel, video, hover effects, loaded sub-pages or verified sections beyond the hero.

## Build
One self-contained `index.html`, inline CSS/JS, SVG landscape, `prefers-reduced-motion` support.

## Verify
Loader counts to 100%; the card shows the exact copy; EXPLORE enables after loading; scroll does nothing; sub-paths show the host 404.
