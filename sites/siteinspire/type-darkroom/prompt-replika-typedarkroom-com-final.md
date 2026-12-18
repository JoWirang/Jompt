# Studio Curriculum Works — Typography Course Project Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds experimental typography project sites: bright red and near-black bands, huge pixel-style display letters, heavy condensed sans statements and instant hover style swaps.

## Goal
Build a 1:1 replica of the Studio Curriculum Works homepage (studiocurriculumworks.example), a fictional student type-design project for a Typography & Interaction course, plus the top of its ITALICS page as a hash view (`#italics`). One self-contained `index.html`. English copy verbatim.

## Rules
- Copy text verbatim, including em dashes and curly quotes.
- Two stacked H1s in the title group: "TYPE" and "Studio Curriculum Works".
- Hover on the three big links swaps solid black letters to a dashed / dotted outline style instantly (no transition). Unhovered links stay solid.
- The large red middle area expected an image that never rendered: build a labelled red placeholder block "[IMAGE] image.gif — image not visible during observation".
- The footer line "Typefaces Used: …" is text only; do not use those names as CSS fonts. Use generic stacks: a monospace for the pixel display style, a condensed heavy sans for statements.
- Colours (measured): background #1a0000, accent red #ff1515, white #f8f2f2. Thin black rules at the left and right page edges. No border radius.
- No cookie banner, no loader, no JS needed except the hash view.
- Only the top of the ITALICS page was seen; do not invent its lower content. WYSIWYG and TYPEFACE AS PROGRAMME targets were not opened.

---

# Replica Specification

## §1 Identity
Studio Curriculum Works — a project on how digital tools turned typography into a fluid, programmable practice.

## §2 Red hero band
Title "TYPE" / "Studio Curriculum Works" (very large, stacked). Statement: "Studio Curriculum Works INVESTIGATES HOW DIGITAL TOOLS HAVE TURNED TYPOGRAPHY INTO A FLUID, PROGRAMMABLE PRACTICE WHERE MAKING AND DESIGNING MERGE." Three huge links with small arrow marks: "ITALICS", "WYSIWYG", "TYPEFACE AS PROGRAMME".

## §3 Near-black band
"Type design—and typography more broadly—has become fluid, iterative, and increasingly programmable in the era of digital tools. As interfaces and software reshape the way letterforms are made, the boundaries between production and design begin to blur. What once felt like a linear process with a clear endpoint now resembles an open system: there is no true “final” result, only the moment when the designer chooses to stop. In this shifting landscape, the project frames typography as something continuously developed, exposed, and revealed through the tools that produce it." Then "Made with Loopworks" (last word underlined and italic).

## §4 Red image area
Large red placeholder block (see Rules).

## §5 Black footer
"Studio Curriculum Works" in red pixel letters; "Typefaces Used: Pixel Sixty, Benchmark, Narrow Grotesk, Grotesk"; "Designed and developed by Mara Quell for the Typography & Interaction course at The Halden School of Design"; "© 2025 MARA QUELL".

## §6 ITALICS view (top only)
Black bar with "ITALICS" in red pixel letters; four stacked huge "ITALICS" lines on red (middle one solid black, others dashed outline); "Ilya Varek", "Letters from The Temporary State", "March 26, 2019"; "YOU SHOULD START MAKING ITALICS IF YOU WANT PEOPLE TO BUY YOUR FONTS."; "Friendly advice," / "2017"; heading "Is It Really Necessary?" (paragraph cut off at the right edge — not reproduced).

## §8A Motion Table
| No | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Hover | Three big homepage links | Solid letters become dashed / dotted outline | not observed as motion (instant style swap) | none (no transition in CSS) |

## Responsive
Only desktop observed. Big links use a 12-column grid above 780px (span 9 from column 2); below that they stack full width and display sizes clamp down.

## What Does Not Exist
No navigation header, no cookie banner, no loader, no transitions, no real image, no content below the top of the ITALICS page.

## Build
One `index.html`, inline CSS/JS, generic fonts, hash view for ITALICS, reduced-motion respected.

## Verify
Two H1s on home; three big links with instant hover swap; placeholder block labelled; no external URLs.
