# Klara Holm 37 — Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, typographic designer portfolios with custom cursors and in-page project panels.

## Goal
Build a 1:1 replica of the Klara Holm 37 portfolio (fictional, https://klaraholm37.example): a multidisciplinary designer working across brand, interactive web, motion, print and type. One `index.html`: intro, a 3-column grid of 14 project tiles, and an in-page project panel.

## Rules
- Copy text verbatim, including truncated sentences — do not complete them. Do not change capitalisation with CSS.
- Colour in words: very pale off-white page, black text, hovered tiles fill solid black with white text, thin grey crop marks, thin crosshair following the cursor. Soft-blurred serif project titles (intentional style, 0.08rem blur removed on hover), typewriter-style capital tags, small sans body. Generic font stacks only.
- Project images are labelled placeholders; no audio or video. No cookie banner, no prices.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Klara Holm 37, designer portfolio, English, observed at 1919×998 desktop. No login gate, no cookie modal.

## §2 Intro (top left)
"Klara Holm 37", "is a multidisciplinary designer working across brand, interactive web, motion, print, and type. She" (truncated), "She is currently working as a freelance designer, and has worked with clients such as Nimbus, Westbrook U," (truncated), "Resume available upon request.", "Instagram", "LinkedIn", "hello@klaraholm37.example", "Last Updated: 08/07/2026". Buttons "disable ink", "dark" (black, top right), "grid", "list".

## §3 Project grid (3 columns, 14 tiles: title + arrow + tag + large image area)
Oasio — ■ BRANDING ■ IDENTITY; Birch Haus — ■ BRANDING ■ IDENTITY; Keller Contemporary Museum of Arts — ■ IDENTITY ■ MOTION DESIGN; Artvane Art Awards — ■ EVENT GRAPHICS ■ IDENTITY; ESI — ■ INTERACTION DESIGN ■ WEB DESIGN; Nimbus Next — ■ MOTION DESIGN; Westbrook U Arts Welcome Brochure — ■ EDITORIAL; Revive — ■ IDENTITY ■ WEB DESIGN; Chaplet — ■ TYPEFACE DESIGN; Trapezoid — ■ TYPEFACE DESIGN; Westbrook U Extension — ■ CAMPAIGN ■ WEB DESIGN; Parallel Contrast — ■ EDITORIAL ■ MOTION DESIGN; how do we see the world — ■ WEB DESIGN ■ WEB DEVELOPMENT; Quiet Season AW21 — ■ EDITORIAL ■ PHOTO EDITING.

## §4 Footer note
Small "click to copy" at the bottom (clicking the email copies it — stand-in).

## §5 Project panel
Clicking "Oasio" opens a framed panel over the right side of the grid at the same address, with close "×", title "Oasio" and "■ BRANDING ■ IDENTITY"; the body is empty (placeholder only).

## §6 Stand-ins
"dark" toggles a dark theme (400ms); "disable ink" removes the title blur; "grid"/"list" switch to a row list (list view not observed); crosshair is driven by JS.

## §8A Motion Table
| # | Motion | Status | Timing |
|---|---|---|---|
| 1 | Tile hover fills black, text turns white, crosshair + small white square follow pointer | Verified | 400ms cubic-bezier(0.165, 0.84, 0.44, 1) |
| 2 | Tiles enter blank on scroll, images appear later | Not observed | not recorded |
| 3 | "Oasio" panel opens | Not observed | not recorded |

## Responsive
Only desktop checked. Breakpoints 700px and 1100px: grid to 2 then 1 column.

## What Does Not Exist
No panel body text, no real images, no completion of truncated sentences, no prices, no cookie or newsletter popups.

## Build
One self-contained `index.html`, inline CSS and JS, 0.1rem button radius, caption size 0.7rem.

## Verify
All 14 tiles verbatim; hover timing matches; blur clears on hover; reduced motion disables the crosshair motion.
