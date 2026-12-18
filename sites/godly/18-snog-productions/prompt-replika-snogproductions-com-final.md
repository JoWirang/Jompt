# Kestrel Studio Press — Photo Production Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds image-led portfolio sites exactly, keeping the one-screen collage model and the red-on-white system intact.

## Goal
Rebuild the Kestrel Studio Press homepage (kestrelstudiopress.example), a photo production company portfolio: a single full-screen collage of tilted, overlapping editorial images on a white canvas around a giant red wordmark, with giant red hover titles. One self-contained `index.html`, inline CSS/JS, every photo replaced by a CSS-drawn stand-in with the same composition and colour mood, no external assets, no `<video>`.

## Rules
- The homepage is ONE fixed full-screen collage — no top-to-bottom sections, no footer.
- Only red `#FF0000`–`#ED0000` on white for UI; colour comes only from the images.
- Display type: heavy condensed all-caps sans, gigantic. Nav: small plain all-caps.
- Copy is only project titles, "PROJECTS", "ABOUT" and "SEE MORE" — add no hero copy, CTA, form, contact or social links.
- Project titles verbatim and in the recorded order.
- The wordmark starts filling the viewport and shrinks into a small top-centre logo as the collage appears.

---

# Replica Specification

## §1 Identity
Kestrel Studio Press — photo production company portfolio. Gallery note: "A photo production company portfolio where overlapping editorial images animate across a white canvas, revealing projects for MX, Q Monthly, and more." Pages: home collage, PROJECTS (/projects table), ABOUT (not captured). English only.

## §2 Palette & Type
White `#FFFFFF`; bright red `#FF0000`–`#ED0000` for wordmark, nav, hover titles and the "SEE MORE" ring. Full-colour photos: skin tones, a yellow table, a teal scooter poster, blue sky, a night desert-city skyline. No radius except the circular "SEE MORE" ring; no shadows; no dividers. Generic condensed sans stack.

## §3 Collage (homepage)
Top-left "PROJECTS", top-right "ABOUT", both small red caps. Centre: giant red "KESTREL STUDIO PRESS", cropped by the viewport. Eight or more tilted overlapping images:
1 Woman with long dark hair in a red top · 2 Two models · 3 Beach/pool scene · 4 Glowball Sphere at night · 5 Yellow table with croissants and a purple card · 6 "THE PALE ORCHID" poster (cast on a teal scooter) · 7 "FRIENDLY - ORCHARD TV" (two lead actors) · 8 A "Folks" magazine cover ("SEXIEST MAN ALIVE").

## §4 Titles + SEE MORE
Titles in order: "BREWHOUSE SUMMER" / "VOLKOV SOURCED" / "THE PALE ORCHID" / "FRIENDLY - ORCHARD TV" / "AMERICAN LEDGER" / "BREWHOUSE" / "BREWHOUSE REWARDS" / "FOLKS MAGAZINE SEXIEST MAN ALIVE". Hovering an image shows its title in giant red condensed letters along the bottom of the viewport, and a thin red ring with small red "SEE MORE" follows the cursor.

## §5 PROJECTS page (reference)
Static red-on-white table grouped by year ("NEW WORK", "2025", "2024"… "2008") with headers "▾ TITLE / ▾ PROJECT TYPE / ▾ PHOTOGRAPHER", rows such as "THE PALE ORCHID / PRINT, ENTERTAINMENT / JONAH BELLAMY". Hovering a row shows a large poster preview on the left.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Wordmark shrink | load | Giant red wordmark fills the screen, then shrinks to a small top-centre logo as the collage appears (~4 s) | Verified |
| 2 | Hover title + cursor ring | hover | Giant red title along the bottom; red ring "SEE MORE" around the cursor | Verified |
| 3 | Collage reveal | load | Images appear after pending loads | Verified |
| 4 | Scroll rearrange | scroll | Older claim; live showed no visible effect | Conflicting |
| 5 | Continuous animation | auto | Gallery claim; live showed static positions | Not confirmed |
| 6 | SEE MORE click | click | Not tested | Not observed |
Durations not recorded.

## Responsive
Desktop only observed. Fallback: collage scales with viewport units; on narrow screens images shrink and overlap more; still one screen.

## What Does Not Exist
No footer, body copy, numbers, prices, dates, forms, CTA, contact, social links, language switch, theme toggle, video player or cookie banner on the homepage. ABOUT content and project detail pages were not captured.

## Build
Single `index.html`: fixed full-screen white canvas, nav corners, giant wordmark (load shrink animation), absolutely positioned tilted image stand-ins with `data-title`, bottom hover-title band, cursor ring. Keyboard focus also shows titles. `prefers-reduced-motion` skips the shrink and ring motion.

## Verify
Compare side by side. Report No. | Page | Element | Source | Replica | Fix | Priority (Critical/High/Medium/Low).
