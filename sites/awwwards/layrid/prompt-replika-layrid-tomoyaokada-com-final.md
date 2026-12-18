# Pica Collective — 100 Personal Works Commemorative Archive (1:1 Replica Prompt)

## Role
You are a front-end developer who builds quiet, editorial portfolio archives: a black page, pinned full-screen category frames and very large upright headings with small Japanese lines.

## Goal
Rebuild Pica Collective (picacollective.example), a fictional creator's archive of 100 personal works made 2020–2025, as one `index.html` with two hash-routed views: home and "Growth".

## Rules
1. Copy text verbatim, including "diverserangeofcreations" as one unbroken word.
2. Never invent the Exploration heading or description, the Japanese overview paragraph or a footer.
3. Photos and the showreel are labelled placeholders. No video or audio element.
4. The menu button does nothing; "VIEW MORE →" works only for Growth.
5. "VIEW MORE →" hover inverts colours instantly, without a transition.

---

# Replica Specification

## §1 Palette, type, grid
Background #080808, near black #111, off-white #DCDCDC, rules #3F3F3F, pale mint accent. Grotesque sans in book and medium weights; Japanese sans fallback. 12-column grid, 20px gaps (10px below 767px), 30px page padding, no corner radius. Type scale 36 / 16 / 14 / 12 / 10px.

## §2 Home
Header "Pica Collective" + menu button top right.
Hero (green staircase photo): "WORK", "FROM", "(2020)", "TO", "(2025)", "100TH PROJECTS", "diverserangeofcreations".
"Overview": "This is a commemorative site celebrating the milestone of reaching 100 personal creations. On this site, the works I have made so far are organized into five categories: Creative, Exploration, Growth, Expression, and Playfulness. I hope you enjoy browsing through this archive of my past creations."
Pinned categories, one per scroll step:
- "CREATIVE", "20 works with strong visual impact and free-spirited ideas."
- Exploration — not captured; labelled placeholder.
- "GROWTH", "20 works that showcase the growth of production skills.", "制作スキルの成長を示す20作品", "成長" (warm orange flower photo)
- "EXPRESSION", "20 works that express emotions and ideas through visuals." (dark interior)
- "PLAYFULNESS", "20 works that combine humor and playfulness." (pink photo)
Learning cards: "MAKESOLO", "A site that collects 50 personal projects", "Information", "© 2025"; "ClipFrame", "(VER.6)".

## §3 Growth page
"Growth", "20 works that showcase the growth of production skills.", "制作スキルの成長を示す20作品", "成長", "ScrollDown", "Category Showreel"; then:
"LiquidEffect Video — WebGL — 2025", "MouseTrail — WebGL — 2025", "InfinityImage — JavaScript — 2025", "MonochromeLiquid — WebGL — 2025", "StableFluidsNoise — WebGL — 2025", "HeartDot — JavaScript — 2025", "PNoise DeformedMesh — WebGL — 2024", "BlockShift — WebGL — 2024", "ReflectionQueen — WebGL — 2024".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Black screen before the hero | load | not verified |
| 2 | Category image and heading swap (opacity .4s ease) | scroll | not verified |
| 3 | "VIEW MORE →" colour inversion | hover | instant swap |

## Responsive
Only desktop observed; stack on phones.

## What Does Not Exist
Cookie banner, forms, login, observed footer, autonomous animation.

## Build
One `index.html`, inline CSS/JS. Reduced motion: categories stack normally, no fades.

## Verify
- Scrolling steps through the five categories; Growth opens and lists nine works.
