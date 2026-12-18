# Cinder Press East — Interactive designer portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Cinder Press East homepage (cinderpresseast.example) as a 1:1 replica of the observed source: "a designer's life, told in one continuous line — an interactive portfolio and a tribute to Orsino Calvani's 'The Thread'". One long scrolling story of full-screen colour chapters crossed by a single hand-drawn line. Observation: 22–23 Nov 2026, desktop. All hex values are visual estimates.

## Rules
- Copy text verbatim, including the ellipsis at the end of the Work body copy — do not complete the sentence. "(09)" is the work count; keep it.
- Add nothing: no extra sections, pages, buttons, forms, popups, generic cookie banner, badges or decoration. Unrecorded content gets "[…not captured verbatim…]".
- The line draws itself as you SCROLL — never a time-based autoplay, never a carousel.
- Keep "00 The beginning +" bottom-left. Headings are medium weight, never extra-bold.
- The analytics consent card is not a generic cookie banner — keep it as recorded.
- Replace copyrighted line illustrations with generated drawings of similar composition and log the difference.

---

# Replica Specification

## §1 Identity
Cinder Press East — cinderpresseast.example. Portfolio. CSSDA Website of the Day 15 Nov 2026 (UI 8.38, UX 8.08, Innovation 8.50, judge 8.32); category Web Design / Web Development; tags Animated, Illustrated, Scroll. English only, light theme.

## §2 Palette and type
White opening #FFFFFF; slate-blue Story chapter #5B6B8C–#64748B; dusty rose chapter 02; vivid purple Work page #7C3AED–#8B5CF6; thin black line #111111 on white, white line on colour. One clean grotesque family (generic sans-serif): large medium-weight headings left, smaller body right. No radius, no shadow.

## §3 Analytics consent card
Overlay card on load with a wavy line along its top edge: "A little insight. Your choice." Option "No thanks" closes it and the page starts on plain white.

## §4 Header (fixed)
Left logo "CP."; right "Story" / "Work (09)" / "CV ↗" / "Contact". No CTA, search, language switch, hamburger or cart.

## §5 Opening — "00 The beginning"
Plain white. A giant thin line-art hand holding a pencil enters bottom-left and draws a diagonal line, driven by scroll. A signature draws itself on load (complete within ~5 s). Chapter marker bottom-left "00 The beginning +". The main heading exists but is not visible in the hero.

## §6 Story chapters
Ch. 01 (slate blue): label "CAMPANIA, ITALY — THE BEGINNING"; "MADE IN ITALY. STILL DRAWING." / "I started with what I had."; heading "Posters, flyers. And plenty of favors."; body "Those small projects became my profession. I moved from print to websites, learning PageForge and Flare along the way." White line drawing of a hand and a small figure.
Ch. 02 (dusty rose): "I joined an agency. The work grew." / "AVELLINO TO NAPLES · 2013–2018". Footer label updates to "01 Campania, Italy +" with "Keep going ↓".

## §7 Selected Work
Vivid purple: "SELECTED WORK 01/09 — NODA."; body "I designed and built a desktop workspace for visual ideas, websites and native interfaces…"; link "Explore the project ↗". Items 02–09 not recorded. On the Work page "All projects" underlines on hover and "Work" is underlined as active.

## §8 CV, Contact, Footer
Content not recorded — markers only.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Self-drawing line | Scroll | One continuous SVG stroke follows scroll position (moustached figure, then zigzag) | scroll-bound | Verified |
| 2 | Hand with pencil | Load + scroll | Hand/pen moves with scroll and draws | — | Verified |
| 3 | Signature draw | Load | Signature completes on its own | < 5 s | Verified |
| 4 | Chapter colour blocks | Scroll | Background colour and footer chapter label change | — | Verified |
| 5 | Consent card | Load | Card appears; "No thanks" closes it | — | Verified |
| 6 | Fixed header | Scroll | Header stays fixed | — | Verified |
| 7 | "Keep going" | Click | Jumps to next chapter | instant | Verified |
| 8 | "Work 09" | Click | URL changes after ~3 s, purple "NODA." page after ~8 s | ~8 s | Verified |
| 9 | Text scramble | — | None observed | — | Not observed |

## Responsive
Desktop only observed. Tablet/mobile unverified — keep layout fluid, do not invent designs.

## What Does Not Exist
No preloader, no forms, no CTA besides "Explore the project ↗", no popup besides the consent card, no video, audio, map or 3D, no language switch, no theme toggle, no pagination, filter, comments, chat widget or back-to-top.

## Build
One self-contained index.html (inline CSS/JS) in the order: consent card → header → opening → chapters → selected work → CV → contact → footer. Scroll-driven SVG stroke via stroke-dashoffset, generic font stacks, prefers-reduced-motion shows the finished line.

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/typography/interaction, to missing or invented elements, to paraphrased text, to small details.
