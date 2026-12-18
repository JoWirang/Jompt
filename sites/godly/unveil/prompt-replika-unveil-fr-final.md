# Studio Curriculum 17 — Creative Agency, Diagonal Image Cascade (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds an image-only creative agency home page: one long diagonal cascade of overlapping image cards driven by scroll.

## Goal
Build a 1:1 replica of the fictional agency Studio Curriculum 17® (studiocurriculum17.example). One `index.html` with two views: Projects home and Research (`#/research`). English copy verbatim.

## Rules
- White page (#fafafa), black and grey small upright all-caps sans text, light grey pills. Generic sans stack only.
- The home page has no headline, no paragraph and no visible footer: only the cascade and the pills. Only two card captions exist: "LE K" / "144 X Studio Curriculum 17®" and "AFTERWEAR (FORM)" / "2026".
- Image cards are neutral CSS placeholders described by tone; no real photos.
- The 0% → 100% preloader was a loading state on a slow environment; show a short percentage counter (about 2 s) then the stack. No cookie banner exists.

---

# Replica Specification

## §1 Identity
Studio Curriculum 17®, creative agency; language English; no login or age gate.

## §2 Navigation
Top left: four rounded light-grey rectangular pills — "Studio Curriculum 17 ® PROJECTS" (active, black text), "RESEARCH", "STUDIO", "CONTACT" (grey text, turning black on hover instantly). Bottom right: one pill with "OVERVIEW" (black) and "INDEX" (grey); not clicked.

## §3 Home cascade
A long diagonal cascade of overlapping rectangular image cards receding from bottom left to top right. On scroll cards slide diagonally down-left and exit below while new ones enter from the top right; scrolling up reverses. Card order (by described content): woman in brown top against a wall; solid black card; spiky blue flower; face close-up; dark interior; orange-green blur; blue sunset; black leather gloves; dark street; interior; pale green; tree trunk through a ceiling; sketch of a man; rocky landscape; street mirror; clothing grid; black leather tote "AFTERWEAR (FORM)" "2026"; figure in blue jacket; face with red eyes; red splash; pink clothing; row of identical figures in blue; distorted black-and-white face. One card carries "LE K" / "144 X Studio Curriculum 17®".

## §4 Research view
Same nav with "RESEARCH" active. Scattered grid of small images, three rows of roughly eight with wide white gaps, continuing below the fold. Statement: "Studio Curriculum 17® sees serendipity as an integral part of its creative process. Rather than resisting the randomness and chaos of AI, the studio leans into it, following its rabbit holes and exploring the unexpected. Studio Curriculum 17® is actively seeking out accidents, those magical, imperfect moments that elevate and sublimate its productions."

## §5 Page data only (not built visibly)
"hello@studiocurriculum17.example" / "INSTAGRAM" / "18 RUE DES SAULES, 00000 LUTERNE" / "COOKIE POLICY" / "PRIVACY POLICY" / "LEGAL NOTICE".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Diagonal card cascade follows scroll position | scroll | verified | scroll-linked |
| 2 | Preloader 0% → 100% | load | unobserved (loading indicator) | not recorded |
| 3 | Reveal after 100% | load | unobserved | not recorded |
| 4 | Nav pill hover grey → black | hover | unobserved (instant) | default .15s |

## Responsive
Only desktop observed; on narrow screens reduce card size and keep the diagonal.

## What Does Not Exist
Headline, hero text, visible footer, prices, cookie banner, video, marquee.

## Build
One `index.html`, inline CSS and JS, scroll-linked cascade via a tall scroll track and transforms, hash route for Research, reduced motion shows a static stack.

## Verify
- Scrolling moves cards diagonally both ways; only two captions; Research statement verbatim.
