# Traceline 67 — AI Vector-Graphics Startup Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds precise, grid-based product landing pages 1:1: white technical canvas, restrained black type, fine measurement marks and a single yellow accent.

## Goal
Rebuild the Traceline 67 site (https://traceline67.example), a pre-launch AI startup whose models turn text prompts into precise, editable vector graphics, as one self-contained `index.html`. The live site is multi-page (home, Blog, one article); the replica keeps all three as separate views inside the one file (`#blog`, `#article`), never merged into one long page.

## Rules
1. Copy text verbatim. Keep "Precise graphics. On prompt." and "Traceline 67 is coming soon. Join the waitlist to be the first to try it." exactly. Truncated source lines ending in "…" stay truncated; never complete them.
2. Keep numbers exactly: "$5M" on the Blog list and "$5 million" in the article are different on purpose; "96.2% Uptime" in the gauge demo; nav numbers "01" and "02".
3. Add nothing: no "Request early access" button, no founder/city credit line in the footer, no "How it works" section, no fourth hero prompt, no copyright line, no cookie popup, no testimonials, no pricing.
4. The hero example rotates automatically (three examples only) and ends on readable text; the waitlist form never submits anything.
5. Header is sticky. The "Join waitlist" button is the only yellow fill on the page; yellow is never used for small body text.
6. Colours are visual estimates (no hex is published): white #ffffff ground, near-black #111111 ink, light grid lines #e6e6e6, measurement marks #9a9a9a, one yellow accent #ffd500.
7. No font names are published: clean technical grotesque sans for text, plain monospace for small labels and measurement annotations. Normal weights, never extra-bold.
8. Demo graphics are copyrighted on the source: draw stand-ins with inline SVG / CSS only. No video, no audio, no external files.
9. Respect `prefers-reduced-motion`: no rotation fade, the first example stays visible.

---

# Replica Specification

## §1 Identity
Traceline 67 — AI models that generate production-grade vector graphics ("a clean SVG") from text prompts. Pre-launch, waitlist only. English only, light theme only, no login or paywall. Gallery description (verbatim): "Its website resembles a precision design workspace, using a white technical grid, restrained black typography, fine measurement marks, modular demonstrations, and a single yellow accent color."

## §2 Header (sticky, every view)
Left: wordmark "Traceline 67". Right: "Blog" with small number "01" (opens the Blog view), "Contact us" with small number "02" (anchor `#contact`), yellow button "Join waitlist" (scrolls to the waitlist form). No dropdowns, search, language switch, theme toggle or login.

## §3 Hero (white "+" dot-grid background)
- H1: "Precise graphics. On prompt."
- Subhead: "Traceline 67 turns text prompts into precise, editable vector graphics, fast. It generates the underlying geometry — not just pixels — so everything stays crisp, accurate and editable."
- Rotating example: the active prompt sits dark on top, earlier prompts sink into a fainter stack below it; a centre card swaps with each prompt. Live set observed: "Design a weather card for major Polish cities…" (weather card for Łódź with a small map), "Create a simple product sheet for a bike…" (bike product sheet), "Design a radial gauge chart for server uptime" (gauge reading "96.2% Uptime"), then back to the weather card. An earlier pass recorded the openers "A weather card…", "A vintage poster…", "A vintage infographic…"; the replica uses the later live set.
- Demo card framed by fine measurement marks on its edges. No other hero button.

## §4 Capabilities accordion
Rows "01 Fast", "02 Accurate", "03 On brand", "04 Editable", each with a "+" that turns into "−" when open. Clicking a row opens it and closes the previous one. "02 Accurate" shows a technical lamp drawing with dimension lines and a black chart. Body copy of the rows was not recorded: show the visuals only.

## §5 "Precise. Editable. Yours."
Three items (titles verbatim, bodies truncated as recorded):
- "Editable by design" — "Every graphic is built from real vector geometry…"
- "Made for real work" — "Traceline 67 is built for professional workflows…"
- "Precise, not approximate" — "Traceline 67 is trained to understand geometry, text and layout…"

## §6 Solutions tabs
Three tabs: "AI Assistants", "Documents", "Products & Applications". Clicking a tab marks it pressed and swaps the example image above. "Documents" shows a presentation slide "How Neural Networks Work" with the counter "Slide 07/39". The sticky header floats over this image while scrolling.

## §7 Contact / waitlist (`#contact`)
Email field and the button "Join waitlist". Placeholder, success and error copy were not recorded; the form does not submit. No other contact copy.

## §8 Footer
Line: "Traceline 67 is coming soon. Join the waitlist to be the first to try it." One row of links, no columns: Contact, Careers, Privacy, Terms, Imprint, Cookie settings, X, LinkedIn, Instagram. "Cookie settings" is a plain link, not a popup.

## §9 Blog view (`#blog`)
H1 "Blog". Subhead: "Read the latest news, ideas and updates from the Traceline 67 team." One card: "Announcing Traceline 67" — "Traceline 67 is coming out of stealth with $5M in funding to build AI models for precise, editable vector graphics." No date, author or cover.

## §10 Article view (`#article`)
H1 "Announcing Traceline 67", tag "#announcements". First paragraph: "Today, Traceline 67 is coming out of stealth." / "We've raised $5 million to build AI models for precise graphics generation." The rest of the article was not recorded: show a quiet marker, never invented copy.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero example rotator | time | Centre card and active prompt swap (weather → bike sheet → gauge → weather); previous prompts fade into the stack | verified live |
| 2 | Capabilities accordion | click | Row expands, "+" → "−", previous row closes | verified (click); scroll-opening unconfirmed |
| 3 | Solutions tabs | click | Pressed tab swaps the example image | verified live |
| 4 | Sticky header | scroll | Header stays visible over content | verified live |
| 5 | "+" grid background | idle | Static | not observed moving |
| 6 | Grid drawing itself, prompt-to-vector demo, hover nodes, section fade-ins, loader | — | Claims from older notes only | not verified: do not build |

Interval of the rotator was not measured; the replica uses about 4.5 s with a short fade.

## Responsive
Only desktop was observed. Basic fallback under 820px: nav numbers hidden, hero and cards stack in one column, accordion and tabs full width.

## What Does Not Exist
Testimonials, pricing, video, audio, 3D, language switch, theme toggle, login, newsletter, popups, cookie banner, a founder/city footer credit, "Request early access", "How it works".

## Build
One `index.html`, inline CSS and JS. Three views (home, `#blog`, `#article`) switched by the hash. Rotator, accordion and tabs in small vanilla scripts. All imagery is inline SVG or CSS gradients; the "+" grid is a CSS gradient pattern.

## Verify
H1 and subhead verbatim; exactly three rotating examples; four accordion rows; three tabs with "Slide 07/39"; "$5M" on the Blog card and "$5 million" in the article; footer has nine links in one row; header sticks; no external requests, no `<video>`, no cookie popup.
