# Iris Lindholm — UX/UI Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds stark designer portfolios: white ground, enormous black word-by-word headings, scattered work and a live clock inside a sentence.

## Goal
Build a 1:1 replica of the portfolio of Iris Lindholm, a fictional designer. One `index.html` with the home view and the "Archive" view. English copy verbatim.

## Rules
- Keep the joined and cut text exactly: "Available forselected projects" and "Designs and builds websites, products,and digital systems with a focus on clarity,performance, and u".
- The menu item "Experiments" opens the page titled "Archive"; keep the mismatch.
- Do not make the blob's eyes follow the cursor.
- No cookie banner or promotions.
- Work images are labelled placeholders (the black blob is a shape, not a picture). Generic sans; no external requests.

---

# Replica Specification

## §1 Loader and header
A percentage counter bottom-left counting up. Header left "Designer& Developer", "Based in Valmarin", "Working w/", "NMSL"; black pill "Menu" right.

## §2 Hero
Giant words one by one: "Nikolai", "Iris Lindholm", "Design", "Digital", "Products,", "UX/UI", "& Web-", "flow", "dev." An irregular black blob with two small white dots joined by a line, the body text, "© '26".

## §3 Work
"Work" "24-26": four tilted, partly faded images labelled "Lumo Dating App", "Iris Lindholm'25", "Nabbr App", "Do Lorem Ipsum" that drift and turn with scroll.

## §4 Awards
"Awards" "&" "Recog-" "nitions":
'26 — Iris Lindholm; Awwwards Site of the Day; Awwwards Developer Award; Mosaic Picks; GSAP Site of the Day.
'25 — Style Winner Site of the Day; GSAP Site of the Day; Awwwards Portfolio Honors; Awwwards Developer Award; Awwwards Site of the Day; Style Design Awards WOTD.
'24 — snap.gallery; Awwwards Typography Honor.
'23 — Iris Lindholm'23; Behance BR; Behance UI.

## §5 Quote
"Everything that exists had first existed as (HH:MM:SS) nothing more than a sentence." with a real ticking clock.

## §6 Footer and menu
"Available forselected projects", "Write directly to:", "hello@irislindholm.example", giant pale grey "stets" "leise", "'26 © All Right Reserved", "made w/ hate". "Menu" slides a grey panel down in stagger: "Home (1)", "Work (2)", "Contact (3)", "Experiments".

## §7 Archive
Tab title "Archive - Iris Lindholm". "Archive", "Experiments" in the middle with floating thumbnails around it, "Common Questions", "Food Dellmar", "GET IN TOUCH", "Let's build something great together.", email, "Socials" ("Instagram", "X", "LinkedIn", "Dribbble", "Behance"), "© 2026 All Rights Reserved".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Percentage loader | load | verified |
| 2 | Word-by-word reveal | load | verified |
| 3 | Work drifts and rotates | scroll | verified |
| 4 | Clock ticks | time | verified |
| 5 | Menu panel slides down | click | verified |
| 6 | Blob eyes, blob shape change | — | unverified (not built) |

With `prefers-reduced-motion`: no loader, words visible at once, work still.

## Responsive
Only desktop was observed. Under 760px scale the headline to the width and stack the awards.

## What Does Not Exist
Cookie banner, spinner, promotions.

## Build
One `index.html`, inline CSS and JS, hash view for the Archive.

## Verify
- Clock shows local time; "Experiments" opens "Archive".
- No external requests.
