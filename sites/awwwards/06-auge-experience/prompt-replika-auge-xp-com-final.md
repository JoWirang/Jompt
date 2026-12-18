# Rule & Space Studio — Experience Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds fullscreen agency sites: ultra-heavy tight uppercase type, self-moving image strips and small, precise microinteractions.

## Goal
Build a 1:1 replica of Rule & Space Studio, a fictional digital experience studio. One `index.html` with the home view and hash views `#/works`, `#/about`, `#/talk`. English copy verbatim.

## Rules
- Copy text exactly, including "P.IVA 00000000962" and "© 2026".
- The loader counter and the click-transition counter are temporary. No permanent counter box.
- No vertical project list on the home view; it lives on Works and scrolls by itself. Titles stay sharp (no motion blur).
- The menu is a small popup, not fullscreen; Escape does not close it.
- The serif italic appears only on the loader word "Experience".
- Footer is a fixed bar at the bottom of the viewport; only LINKEDIN and INSTAGRAM.
- Project photography becomes labelled image placeholders; generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Rule & Space Studio — https://rulespacestudio.example. Awwwards SOTD 12 November 2026, 7.33/10; DEV Award 7.35/10.

## §2 Look
Only #000000 and warm off-white #EDEEE5. Yellow appears only in interactions (menu highlight, "View project" pill, pale click transition). Very heavy tight uppercase grotesque; small plain sans.

## §3 Loader (about 2–3 s, every load)
Off-white. "Rule & Space Studio" centred, much smaller than the hero. Below, "Experience" in serif italic resolves from scrambled letters. A small counter at the bottom centre climbs (012, 015, 018, 022 …).

## §4 Hero
A top strip of project images, four columns visible, bottom edges stepped (each column about 60px taller than the one to its left), drifting left on its own and looping 7 projects. Bottom-left: giant "Rule & Space Studio". Bottom-right, small paragraph: "Rule & Space Studio© — An award-winning digital experience studio partnering with ambitious brands to create distinctive experiences through design, technology and creative experimentation."
Hovering an image: a yellow "View project" pill follows the cursor and the project name and type slide up under the image; the "Rule & Space Studio©" lead-in scrambles and settles. Clicking: pale-yellow fullscreen transition with the small image, a giant title revealed in horizontal slices and a counter "018".

## §5 Projects
(001) NERO GROUP — WEBSITE · (002) MAISON Rule & Space Studio — WEBSITE · (003) AC40 ROSSOVENTO — INSTALLATION · (004) DON PIETRO — WEBSITE · (005) MR. SPORE — WEBSITE · (006) IL FARO PRODUCTION — WEBSITE · (007) MASSIMA FONTEVIVA — INSTALLATION

## §6 Works view
The list scrolls upward by itself (about one project every 4 seconds), the 7 projects repeated 3 times: small thumbnail left, number, bold name right. The active project shows a large central image with its name beside it. A black band moves through the list and names it crosses turn white. No hover effect, no counter.

## §7 Footer, mark and menu
Bottom-left "© 2026 - P.IVA 00000000962 | PRIVACY | COOKIES |" and a speaker button (label "Mute sound", click flips to "Unmute sound"). Bottom-right "LINKEDIN | INSTAGRAM". Top-right a letter mark that cycles colour. A small black square with two yellow lines opens a rounded black popup with "Works", "About", "Let's talk"; yellow highlight under the cursor; clicking outside closes it.

## §8 About and Let's talk
Contents were not recorded: title and a marker only.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | "Experience" scramble and counter | load | verified |
| 2 | Image strip drifts left, about 40–90px/s | auto | verified |
| 3 | Pill and title slide-up | hover | verified |
| 4 | Pale-yellow page transition | click | verified |
| 5 | Heading re-scramble | project change | verified |
| 6 | Works auto-scroll and inversion band | auto | verified |
| 7 | Mark colour cycle | auto | verified |
| 8 | Popup open (simple fade) | click | partly verified |
| 9 | Home scroll behaviour, audio | — | unverified (not built) |

With `prefers-reduced-motion`: skip the loader and scramble, stop the strip and list.

## Responsive
Not verified. Under 700px show two image columns and stack wordmark, statement and footer without overlap.

## What Does Not Exist
Top navigation bar, forms, CTA buttons, cookie banner, newsletter, login, pagination, filters, video, map, language or theme toggle, back-to-top, "036" scroll meter.

## Build
One `index.html`, inline CSS and JS, requestAnimationFrame strip and list, hash views.

## Verify
- Strip drifts by itself; menu closes on outside click only.
- Works list loops 21 rows with numbers (001)–(007); no external requests.
