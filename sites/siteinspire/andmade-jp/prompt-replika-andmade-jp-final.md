# Broadsheet Co — Design Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a bilingual (English/Japanese) design studio site exactly as specified.

## Goal
Build one self-contained index.html replicating Broadsheet Co (broadsheetco.example): a minimal header, a large "What Matters" statement, a "Colors of Sound" teaser, a "Made Here / 27 Cases" list with vertical news text at the right edge, a footer with a huge wordmark, and an About view on a soft blue-pink gradient.

## Rules
- Copy text verbatim, including the misspelling "Coporate site" and truncated strings ending in "...".
- Inline CSS/JS only; no external fonts, images, audio or libraries. Generic sans-serif; Japanese falls back to system fonts.
- Show settled content immediately (no preloader); project image is a labelled panel.
- No cookie banner, no extra sections.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Broadsheet Co, design studio. English and Japanese.
- Palette: warm pale grey page #ecebe8, black #111111 headlines, grey #8a8a8a secondary; About gradient soft blue #cfe0f5 to pale pink #f6dfe6.
- Type: bold sans headlines; small plain sans for lists.

## §2 Header
Left "Broadsheet Co"; center "Projects , About , Studies , Contact" ("Projects" grey); right "No music playing." (grey).

## §3 Hero
Label "What Matters"; large text "We uncover what truly matters and give purpose a clear form. By making every design decision intentional, we believe each thoughtful choice contributes to work that holds value over time."; link "Who we are →".

## §4 Sound teaser
"A sound archive that turns everyday listening into color." and underlined "Colors of Sound".

## §5 Cases
"Made Here", "27 Cases", toggle "Txt - Img" (Img underlined). Rows (name / type / role / date):
- Dots by NERD FRAMES / Brand site / Art Direction, Design / May.2026
- Yotsuba Gakuen 70th / Special site / Art Direction, Design / Apr.2026
- HILLSIDE TERRACE / Identity, Brand site, Graphic, Merchandise, Signs, Typeface / Art Direction, Design / Aug.2025
- Good Foods World / Umiya / Special site / Art Direction, Design / Jul.2025
- Belle pensée pâtisserie! / Brand site / Art Direction, Design / Aug.2025
- komu Inc. / Corporate site / Art Direction, Design / Aug.2024
- CACAO Inc. / Corporate site / Art Direction, Design / Mar.2023
- College 9 / Identity, Corporate site, VI / Art Direction, Design / Sep.2025
- FORGE Inc. / Coporate site / Art Direction, Design / Jan.2026
- Scholia / Branding, Identity, Graph... / Art Direction, Design, Int... / Nov.2024
- REDLINE / Brand site, Graphic / Art Direction, Design / Feb.2023
- Earthwise Design Lab. / Corporate site (Teaser) / Art Direction, Design / Nov.2024
- Unlock You / VV / Special site / Art Direction, Design / Nov.2019
- CORELOVIA / Graphic, Website, APP, Merchandise / Art Direction, Design / Dec.2021 (shown large over a project image block)
- Renova / Brand site / Art Direction, Design / Mar.2025
- The Breakaway Company GO / Brand site / Art Direction, Design / Mar.2025
- MOBY WHALE / Identity, Brand site, Graphic / Art Direction, Design / Jul.2022
- Beyond the Town / Identity, Brand site, Graphic, Merchandise, Signs, Typeface / Art Direction, Design / Feb.2025
- Frosted Fountain / Identity, Brand site / Art Direction, Design / Dec.2023
- scrambleberry / Brand site / Art Direction, Design / Jun.2020
- Vertical text at the right edge: "Nov.16,2026" / "Typography Annual Asia 2027 - On Screen, Selected" and "Sep.1,2026" / "The Art Director / Designer's Approach". "Scroll" with a small mark bottom right.

## §6 Footer
"©2026", huge "Broadsheet Co", "Inquiries", "hello@broadsheetco.example", "Social", "Instagram , X", "Back to top", circular logo mark bottom right.

## §7 About view (opened from "About")
Gradient background. "Grd. 1 2 3" at right. Headline: "Designed with clarity." / "Built to last." / "Rooted in purpose." Right: "本質を見極め、目的を形にする。" / "一つひとつの判断に意味を持たせ、その積み重ねが、" / "時を経ても価値を持ち続けるデザインにつながると考えています。" Grey English: "We uncover what truly matters and give purpose a clear form." / "By making every design decision intentional, we believe each thoughtful choice contributes to work that holds value over time." Bottom: "Vision", "Approach", "(Vision)", "01".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Page | load | fade in and rise | 0.5s | ease |
| Nav / Colors of Sound | hover | no visible change | — | — |
| Case image | scroll | appears over CORELOVIA row | scroll-linked | — |

## Responsive
Only desktop observed. On narrow screens, case rows stack and the vertical news text is hidden.

## What Does Not Exist
No audio player UI beyond "No music playing.", no cookie banner, no forms.

## Build
Single index.html, inline CSS/JS.

## Verify
Header; hero; 20 case rows incl. "Coporate site"; vertical text; footer; About view toggles.
