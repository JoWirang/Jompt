# Kestrel Works Digital — Designer Portfolio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, literary personal portfolios: a dark green page, pale cream serif type, keyboard-shortcut navigation and a line-drawn gothic arch.

## Goal
Build a 1:1 replica of the Kestrel Works Digital homepage (kestrelworksdigital.example), the fictional portfolio of a software designer, plus five sub-pages (four identical 404 pages and an about page). English copy, verbatim from the observation report. Use the later, stable homepage version ("Work projects" / "Lil projects") and record the first version in a note panel.

## Rules
- Copy text verbatim, including lowercase jokes ("haha jk... unless??") and the ❦ ornaments.
- Background #153d33 (dark green), text pale cream, accents #fff and #000. No other colours were measured.
- Fonts: a wispy display serif for the H1 (centred, clamp(4rem, 7vw, 6rem)), an old-style editorial serif and a grotesk for body, a mono for shortcut keys. Generic font stacks only.
- No prices, no cookie dialog, no video, no loader element.
- Imagery: a large pale line-drawn gothic arch behind the project lists, drawn in inline SVG.

---

# Replica Specification

## §1 Identity
- Name: Kestrel Works Digital. H6 subtitles "Software design" and "Assorted tomfoolery".

## §2 Navigation
- Top: "Work W", "Thoughts T", "About Me A" (each with its keyboard letter in a small key chip). Pressing W, T or A jumps to the link.

## §3 Hero
- H1 "Kestrel Works Digital", centred, with the H6 lines beneath.

## §4 Work projects
- H5 "Work projects". Rows (name — years): "Clinea" — "2026"; "Echo Plus" — "2024 - 2025"; "Autonomic Branding" — "2024"; "Adeptly" — "2024"; "Projects at Quadrant" — "2021 - 2024"; "Designing Delvia" — "2020 - 2021"; "Redesigning Pinchly" — "2019".

## §5 Lil projects
- H5 "Lil projects". Rows (name, type, year): Flashchords (iOS, 2024); Physics Journal Cover Art (3D, 2022); Diamond Dogs (3D, 2022); The Verdant Knight Poster (3D, 2022); Search Stickies (whiteboard plugin, 2022); Colorvalue (design-tool plugin, 2022); Vapor Vaders (Game dev, 2020); Pong (Game dev, 2020); Danse Macabre (Branding, 2018); Labors of Hercules (Game dev, 2020); René (iOS, 2019); Requiem (Collage, 2018); Yippie Ki-Yay (Motion, 2017).

## §6 Note panel — first homepage version
"On the first load and after the reload, the homepage showed different copy and projects, including the lines 'I craft products that are both intuitive and delightful — and look pretty damn good too.', 'Wanna see my work?' and a 'Big projects' list: 'Nook' (2023), 'Good Minds' (2024), 'Notary' (2018 - 2024), 'Stanza' (2023), 'Lilo' (2018). Later loads consistently showed the 'Work projects'/'Lil projects' version built here. No cause for the change could be determined."

## §7 Footer
- H2 "Let's be friends?" with "haha jk... unless??"; links Twitter, Substack, Medium, Dribbble, GitHub, Instagram, Literal, Are.na, Figma, Letterboxd, LinkedIn; button "Colophon C"; link "Archive R"; line "❦ I showed you my footer please respond ❦".

## §8 Sub-pages
- pricing, blog, contact, careers: identical 404 — H1 "404 Not Found", H5 "The page you were looking for doesn't exist.", button "Take me home", a tabby cat cuddling a plush toy inside the arch.
- about: H1 "I'm a design jack-of-all-trades, master of some." Product design "and a bit of everything else" across fintech, healthtech, food, film, beauty and books; ceramics, cello ("badly"), gardening "With about 30% success rate"; a cat named "B.B.". Footnotes "1 Named after B.B. King and the baby in Kill Bill." and "2 Founding Designer, "UX/UI Designer", Content Editor, Art Director, Illustrator".

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Squiggly link hover (moveIn) | 32s, delay .18s | linear | verified |
| 2 | Squiggly link width | .18s | linear | verified |
| 3 | Button loading spinner | 1s infinite | linear | verified |
| 4 | Opacity transitions | 120ms / 80ms | ease | verified |
| 5 | Default transition | 150ms | ease | verified |
| 6 | Background / border | .3s | ease-out | verified |
| 7 | Slides and clips | .22s–.24s | cubic-bezier(.22,1,.36,1) | verified |
| 8 | growWidth keyframe | not recorded | not recorded | verified |

## Responsive
Breakpoints 640 / 768 / 1024 / 1280 / 1536px. Project rows stack name above year under 640px; the arch scales with the viewport.

## What Does Not Exist
No prices, no cookie dialog, no video, no loader, no images other than the arch drawing (and the cat on 404 pages).

## Build
One self-contained `index.html`, inline CSS and JS, inline SVG arch, no external requests. Respect prefers-reduced-motion (no squiggle animation).

## Verify
Both project lists are complete and in order; the first-version note is present; the footer ornament line is exact.
