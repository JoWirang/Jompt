# Monochrome Press — Minimal Studio Single Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, mostly empty white single-page studio sites framed by fixed labels, badges and a full-screen black menu.

## Goal
Build a 1:1 replica of the Monochrome Press site (fictional, https://monochromepress.example): an Italian creative/tech studio. One `index.html`: a loading screen, a very tall white home page with fixed framing elements, a black full-screen menu overlay, the #about anchor view, and a footer with contact buttons and an email field. English copy verbatim.

## Rules
- Copy text verbatim, including capitals. The centre of the page is blank white in every observed position: do not invent headings, paragraphs, images, stats or client names.
- Colour and type in words only: white page; black menu overlay and loader; red vertical badge; pale mint boxes; turquoise arrow button; magenta-purple rounded button in the menu. Labels: small uppercase sans. Generic font stacks, invented hex values.
- The source shows a small cookie strip bottom-left; it is not built (no cookie banner in the replica).
- Text inside the two mint boxes is unreadable: leave them as blank labelled placeholders.
- No `<video>`, no external resources, no real form submission.

---

# Replica Specification

## §1 Identity
Monochrome Press, studio site. Desktop observed. Single page, #about is an anchor 12,993 px down.

## §2 Loading screen
Black screen, glowing white diamond in the centre, text "PREPARING THE CONTENT. GOOD THINGS TAKE A FEW MILLISECONDS.", thin progress line near the bottom with a short white segment at its left end.

## §3 Fixed frame (home)
Small pale logo (no readable text) top left; pill "MENU" top right; left labels "INTRO", "COMPANY", "SERVICES", "PORTFOLIO"; red vertical badge "H." / "Pick of the Day" on the right edge; vertical label "PORTFOLIO" on the right edge; small black square with a white diamond outline at bottom centre. All stay fixed while scrolling. Hover on "COMPANY" inverts it to white text on a black box; hover on "MENU" shows no change.

## §4 Body
Very tall white column with an empty centre.

## §5 About anchor
Left labels switch to "INTRO", "VISION", "ESSENCE", "PORTFOLIO"; same badge, vertical label and diamond square; centre still blank white.

## §6 Footer
Two large side-by-side buttons "TALK TO AI" and "REACH US", a pale mint box under each (unreadable white text), email field labelled "YOUR EMAIL", empty square checkbox, small grey "privacy policy", turquoise arrow button, and "hello@monochromepress.example" centred at the very bottom.

## §7 Menu overlay
Full-screen black. "Monochrome Press", "CLOSE". Menu words: "ORIGIN", "ABOUT", "SERVICES", "USE CASES", "CONTACT", "COMPANY PROFILE". "KEEP IN TOUCH", "YOUR EMAIL", "I've read and I accept the privacy policy", magenta-purple rounded button without readable text. Bottom left: "Monochrome Press SRL", "VIA DEI SALICI 7", "BORGO QUIETO - 00000 - (XX)", "hello@monochromepress.example", "P.IVA 00000000000". "ABOUT" jumps instantly to #about.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader progress line | Short white segment at the left | Not verified | not recorded; fill over 1.2 s then hide |
| 2 | Load | Loader diamond | Static glow | Not verified | — |
| 3 | Click "MENU" | Black overlay | Appears over the page | Not verified | instant |
| 4 | Hover | "MENU" pill | No visible change | Not verified | — |
| 5 | Hover | "COMPANY" label | Inverts to white on black | Not verified | instant |
| 6 | Scroll | Frame elements | Stay fixed | Not verified | — |
| 7 | Click "ABOUT" | Page | Instant jump to #about | Not verified | instant |
| 8 | Scroll | Centre | No change | Not verified | — |

## Responsive
Desktop only observed. Under 768px shrink labels, hide the right vertical label and stack the footer buttons.

## What Does Not Exist
Readable centre content, images, stats, client names, video, login or age gate. The cookie strip is not built.

## Build
One `index.html`, inline CSS/JS. Loader removed after ~1.2 s. Fixed frame with `position: fixed`. Menu toggled with a class; "ABOUT" sets `#about`. Labels switch when the #about block is in view. `prefers-reduced-motion` skips the loader animation.

## Verify
- Loader text, menu copy, footer copy and address lines verbatim; centre is blank.
- Menu opens and closes; "ABOUT" jumps to #about; labels switch there.
- No `<video>`, no external requests, no cookie banner.
