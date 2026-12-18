# Lina Bergstrom Group — Designer portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the homepage of Lina Bergstrom Group (linabergstromgroup.example), a fictional brand and product design portfolio: an all-black, split-screen hero and a two-column project grid. One self-contained `index.html`, inline CSS and JS.

## Rules
- Copy text verbatim, including all-caps and the "→" arrow.
- All black (#080A07), cream type, visible hairline borders, image cards edge-to-edge with zero radius, pill outline nav buttons.
- Three type voices with generic stacks only: condensed all-caps sans for the display headline, a handwritten-style script for the overlaid name (use a cursive generic stack), and a serif for the right-hand line. No font names.
- Project imagery is rebuilt as CSS gradients/shapes; no external images, no `<video>`.
- Only the recorded project names exist; card text is not recorded, so keep text cards minimal (name only).
- The source shows a short "Loading" intro screen; keep it brief and skippable, and skip it under `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Portfolio of Lina Bergstrom Group, brand & product design. Published palette: #080A07, #4E2270, #233621, #BFC1B7, #C6ED4D, #C8D56B, #D49566, #9B6D58, #6C7A09, #65541F. Cream text ~#F2EFE4 (estimate). Hairlines ~#3A3A38. Purple card #4E2270.

## §2 Intro
Full-screen "Loading" text, then the page.

## §3 Header
Three outline pill buttons: "PROJECTS" (→ #work) / "ABOUT" / "CONTACT" (opens a dialog). No logo.

## §4 Hero (split screen)
Left: "FEARLESS BRAND & PRODUCT DESIGNED FOR TOMORROW" in large condensed cream caps, with the script word "Lina Bergstrom Group" overlapping it, and a circular outline button with "→". Right: serif line "Let's work together. Get in touch via ProNet" with "ProNet" underlined. A thin vertical hairline separates the halves. No other buttons.

## §5 Project grid (#work)
Two columns separated by visible hairline grid lines; each project pairs an image card with a text card. Projects: 1. Linkfield (purple #4E2270 with a basketball), 2. Hyperform, 3. Thanksly, 4. Kismo, 5. Dwellnest, 6. Zigrail, 7. Torana Motors, 8. Arnhaven, 9. Civic Rights Council.

## §6 Footer
Repeats the hero lockup (display headline + script name), "Back to top" link, ProNet link and contact via ProNet. No copyright, email, phone or address.

## §7 Contact dialog
"CONTACT" opens a simple dialog pointing to ProNet; closes on Escape or the close button.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Loading intro | load | "Loading" screen fades out |
| 2 | Script name draw-in | load | Script word draws left to right, ends fully visible |
| 3 | Pill hover | hover | Outline pill fills subtly |
| 4 | Arrow button hover | hover | Arrow nudges right |
| 5 | Contact dialog | click | Opens/closes |
| 6 | Back to top | click | Smooth scroll to top |
No marquee, parallax or scroll-triggered motion. Durations not measured.

## Responsive
Desktop observed. Under 900px the hero stacks (left above right, hairline becomes horizontal) and the grid becomes one column.

## What Does Not Exist
No pricing, forms, popups (other than the Contact dialog), cookie banner, newsletter, login, cart, pagination, filters, video, audio, map, 3D, social embeds, language switcher, light mode, chat widget, marquee or parallax.

## Build
One `index.html`, inline CSS/JS, sections in the order above.

## Verify
Check the split hero, verbatim caps headline, pill nav, nine project names in a hairline two-column grid, footer lockup and the dialog.
