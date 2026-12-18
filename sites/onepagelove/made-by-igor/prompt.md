# Monolith Atelier 38 — Experimental Design-Engineer Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds motion-led, single-page portfolios with thin high-contrast serif display type, scramble text and scroll-driven scenes.

## Goal
Build a 1:1 replica of the Monolith Atelier 38 portfolio (fictional design engineer "Monolith Atelier 38 Varden") as one self-contained `index.html`. English copy verbatim, including the quirk "available wordwide.".

## Rules
- Copy text verbatim; keep "wordwide" uncorrected and the stuck lab indicator "0%".
- Colours are described only (no hex published): medium teal / turquoise-green ground, black headings and text, a black lab and footer with white text, dark red / maroon accents (starburst lens, glowing portal, beam, thin red strip on the hero preview card), pale grey-teal work rows that turn black on hover.
- No font names are known: thin high-contrast serif for display, small plain sans capitals for labels, small lowercase serif for About paragraphs. Use generic stacks.
- Imagery (portrait, preview card, thumbnails) is drawn with CSS gradients / inline SVG — no external files.
- Do not invent a marquee, per-project "Open" links, project descriptions or a working progress counter. No cookie banner, no form.
- Respect `prefers-reduced-motion`: no scramble, no drift, no fade-in loader.

---

# Replica Specification

## §1 Identity
Tab title "Monolith Atelier 38 | Monolith Atelier 38". H1 (visually hidden): "Monolith Atelier 38 Varden — Monolith Atelier 38 and digital designer". Contact: "hello@monolithatelier38.example", shown three times as a "Copy hello@monolithatelier38.example to clipboard" button (hero, About, footer).

## §2 Loader
Black screen → giant "Monolith Atelier 38" faintly visible in very dark maroon → the ground fades to teal and the hero text appears. No text, logo, spinner or percentage.

## §3 Fixed header (every view)
Left "Monolith Atelier 38" (clickable, back to top); centre "PORTFOLIO V04"; right "__INDEX" over "THE LAB".

## §4 Hero (full viewport, teal)
Scattered small capitals blocks, in order: "Monolith Atelier 38 VARDEN" / "Monolith Atelier 38" / "DESIGN ENGINEER" / "CRAFTING USER" / "INTERFACES AND MOTION" / "ENGINEERING" / "FRONTEND BUILDS" / "MAKING THE WEB" / "A LITTLE NICER" / "WITH" / "MOTION DESIGN" / "PAGE TRANSITIONS" / "INTERACTIVE EXPERIENCES" / "AVAILABLE FOR WORK" / "NOVEMBER 2026" / email copy button / "GLIMPSES OF WORK" / "01 OF 06" (never changes). A tilted website preview card with the heading "Founder's secret source.", blurred body text, ghost copies trailing up-left and a red strip at its bottom ("Forget freelance hun…" cut off). Bottom edge: the giant thin serif "Monolith Atelier 38", wider than the viewport and cut at both edges.

## §5 Hello + About (teal)
"HELLO, I'M Monolith Atelier 38" in large black serif capitals, centred over a profile portrait (scrambles while scrolling, e.g. "HELLOYRJUM", resolves when still). Right-aligned narrow lowercase column:
- "hi i’m Monolith Atelier 38 varden. crafting web interfaces, experimenting with motion, engineering frontend builds for companies that value the details."
- "this portfolio puts emphasis on interactive web experiences and animation, but i build custom managed websites, web shops and web apps as well. the focus is on creating clean, fast and user-friendly websites."
- "i spent a few years in ux design before moving fully into development. That background still shapes how i approach every project: start from the user, then build."
- "Currently working freelance, but also open to full-time opportunities."
- "usually using": css / typescript / react / next.js / gsap / three.js / supabase / shopify / headless cms.
- "currently based in gmt +1. available wordwide." + second email copy button.

## §6 Selected Work
About two viewport-heights of empty teal, then giant "SELECTED WORK" (cut at both edges), a scattered collage of small website thumbnails (fragments "SHOW", "HOLLOW", "Get all shapes", "Genre with Purpose", "The only tool you need to run your studio"), and six rows, name left, tags right:
"Tidepost" — "BEM, SCSS, GSAP"; "Northlight Photos" — "REACT, SUPABASE"; "Abstract Shapes" — "SCSS, REACT, GSAP"; "Hollow Case" — "PIXI.JS, SCSS, BEM"; "Harrow Film House" — "BEM, SCSS, GSAP"; "Kestro" — "SHOPIFY, LIQUID". Rows are pale grey-teal, black on hover. No links.

## §7 The Lab (black, several viewports, pinned feel)
Floating white serif words: "PERFORMANCE", "MOTION", "DETAILS", "NICHE DEV", "ART IN DISGUISE", "EXPERIMENTS", "IMMERSIVE EXPERIENCES", "CRAFT OBSESSED". A glowing red rectangular portal with a red beam, centre. "SCROLL TO LAB" / "0%" (stays 0%).

## §8 Footer (single bar)
Left: third email copy button; centre "LINKEDIN" / "INSTAGRAM" / "TWITTER/X"; right "CODED WITH PASSION AND LOVE.".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Black → maroon name → teal fade-in | load | observed |
| 2 | Scramble text that resolves (hello, lab words) | scroll / pause | observed |
| 3 | Cursor-following red starburst / lens | pointer move | observed |
| 4 | Preview card ghost trail | scroll | observed |
| 5 | Collage scatter / gather, thumbnails blur → sharp | scroll | observed |
| 6 | Work row grey-teal → black | hover | observed |
| 7 | Background teal → black into the lab; portal and beam move; words drift | scroll | observed |
| 8 | "0%" indicator | scroll | never advances |

## Responsive
Only desktop (1919×998) was observed. Under 800px: stack hero blocks in one column, keep giant headings cut at the edges, rows wrap tags below names.

## What Does Not Exist
Marquee, per-project links, contact form, newsletter, cookie banner, login, working progress counter, CRT scanlines.

## Build
One `index.html`, inline CSS/JS; scramble via a small character-swap script; copy buttons use the Clipboard API with a fallback; portal and portrait drawn with gradients.

## Verify
Header fixed with three zones; three email buttons; six rows with exact tags; lab shows "0%" throughout; "wordwide" kept; no external requests, no `<video>`.
