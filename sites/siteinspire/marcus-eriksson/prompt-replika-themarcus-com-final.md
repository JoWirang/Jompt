# Freja Lind Collective — Artist Portfolio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds near-textless, image-led artist portfolios with a giant fixed logo and a full-screen menu overlay.

## Goal
Build a 1:1 replica of Freja Lind Collective (frejalindcollective.example), a fictional multidisciplinary artist portfolio. One `index.html`: a single scrolling home page plus an "Information" overlay opened from the menu button (same URL). English copy verbatim.

## Rules
- Almost no text: only the logo and the overlay copy. No captions, no cookie banner, no extra sections.
- Colours in words: very pale grey page, black logo and text, logo fades to mid grey and then pale grey as you scroll; portfolio photos black-and-white (render as grey rectangles); Information panel black with white text. Generic font stacks only.
- No motion was verified on the source; the build uses gentle placeholders: logo opacity tied to scroll, overlay wipes in with clip-path. Respect `prefers-reduced-motion`.
- The theme toggle and "Contact" pill were never clicked; their behaviour is unknown (the toggle may only flip a dark class).

---

# Replica Specification

## §1 Identity
"Freja Lind Collective", multidisciplinary artist based in Vancouver. One page plus overlay.

## §2 First view
Very pale grey page, no visible text; menu icon top right; a half-dark/half-light circle (theme toggle) bottom left. After a moment the logo appears in black.

## §3 Logo
"Freja Lind Collective" — very large, bold, upright, interlocking lettering stacked on two lines, centred and fixed in place.

## §4 Portfolio photos
Black-and-white photographs scroll up over the fixed logo, scattered in varied sizes; many appear as plain grey rectangles. As you scroll the logo turns mid grey; near the bottom it is pale grey behind grey placeholder rectangles.

## §5 Information overlay
Full-screen black panel, large bold white left-aligned text: "Freja Lind Collective is a" / "multidisciplinary artist" / "based in Vancouver." and a pill button "Contact". The menu icon morphs to an X.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Logo appears after blank page | load | not verified | not recorded |
| 2 | Logo black → grey, photos cover it | scroll | not verified | not recorded (scroll-linked) |
| 3 | Menu button | hover | no visible change | — |
| 4 | Theme toggle | hover | no visible change | — |
| 5 | Information overlay appears | click | not verified | not recorded |

## Responsive
Desktop only observed. Scale the logo with viewport width; photos keep scattered placement but narrow on small screens.

## What Does Not Exist
Cookie banner, captions, navigation links, footer, other pages.

## Build
One `index.html`, inline CSS/JS, fixed logo, absolutely placed grey photo placeholders, clip-path overlay.

## Verify
Only the logo and overlay text appear; overlay opens and closes from the menu icon; no external requests.
