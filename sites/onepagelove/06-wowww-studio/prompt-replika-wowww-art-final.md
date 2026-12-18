# Rule & Space Co — Web design studio one-pager (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://rulespaceco.example 1:1: a dark web-design studio page ("Websites with the Rule & Space Co effect") by Rafa, with a giant 3D "WWWM" lettering hero. Colours are visual estimates.

## Rules
- Copy text verbatim, including all-lowercase section titles like "we are a design studio".
- Add nothing; review quotes, service descriptions and FAQ answers that were not captured stay as placeholders.
- FAQ is an accordion. The form keeps its exact fields, checkboxes, budget options and "Fold & send" button.
- The 3D/shader hero is a CSS stand-in; the default "Reduce lag: On" mode shows it static.

---

# Replica Specification

## §1 Identity
Rule & Space Co — https://rulespaceco.example. Homepage anchors: Work, Services, About, Pricing, Contact. Work index with case studies: Lumis, Evergrove, Bird, Bennett Code, Jonah, Rafa. Footer socials: Photogram, Chirp, ProLink, Shotboard. Dynamic: live footer clock "Madrid 08:54" and rotating review names. Dark by default.

## §2 Palette (visual estimates)
Black #000000; white #ffffff; yellow "Reduce lag" pill #ffe600; blue selection box/anchors #2b5cff; logo in pastel iridescent / liquid chrome.

## §3 Typography
Display is giant 3D lettering "WWWM" (not a text font). Body: neutral sans. Section titles in lowercase.

## §4 Loader + top bar
Black screen first (no text or progress captured). Top bar left: "Rule & Space Co" + small pill "Open to new projects". Right: yellow pill "Reduce lag: On" (tooltip "Reduce lag On The lighter page: the same look, no shaders.") + accessibility icon (tooltip "Accessibility mode Off Turn on for a still page, plain scroll and clear focus.").

## §5 Hero
"WWWM": first W pastel pixelated (yellow/green/blue/pink); second W white outline with blue anchor points and Bézier handles; M liquid chrome. No other headline or CTA.

## §6 Sections
- "we are a design studio" — "design" wrapped in a blue selection box with anchors.
- "Selected work" — Soundra, Concavio, rafatools & dump (also mtioon, Creator); tabs "Work" / "Play"; "There's more on the wall — A tennis net: show Play".
- "Reviews" — rotating names clarawren, Joaquin, Greta…; quotes not captured.
- "Services" — Websites, Brand, Apps & tools, Motion & 3D.
- "Start a project" — "Tell us what you're making. We write back within a day." Fields Name, Email, Company; checkboxes Website, Brand, App, Motion, 3D, Other; Budget $1–3k / $3–5k / $5–10k / $10k+; button "Fold & send".
- "Got an idea? Let's make it wow." + "Taking projects for Q4 2026".
- FAQ (6, collapsed): "How much does a website cost?", "How long does it take?", "What do you make?" → "Websites, brands and apps, with motion and 3D where th…" (rest not captured).
- Footer: "Websites with the Rule & Space Co effect.", "Madrid 08:54", "hello@rulespaceco.example", "© 2026", "Back to top ↑", socials.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Black loader | load | Fully black, then hero | verified |
| 2 | "Reduce lag" on by default | load | Pressed state; lighter page, no shaders | verified |
| 3 | Hero logo static at rest | idle | No shader motion for 5 s | verified |
| 4 | FAQ accordion | click | "+" turns "×", answer opens | verified |
| 5 | Mode tooltips | hover | Tooltip text shown | verified |
| 6 | Footer clock | time | Live Madrid time | verified |
| 7 | Hero sentence + logo transform | scroll | Older research claim | unverified |
| 8 | Reviews rotate | auto | Names/quotes cycle | unverified |
| 9 | Work/Play tabs | click | Play swaps the work view | partial |

## Responsive
Not recorded; stack sections in one column.

## What Does Not Exist
No text nav in the top bar, no hero CTA, no cookie banner, no video or third-party embeds.

## Build
One self-contained HTML file, inline CSS/JS, logo drawn with CSS gradients/SVG. Respect prefers-reduced-motion.

## Verify
Compare side by side; log No. | Section | Source | Replica | Fix | Priority, worst first.
