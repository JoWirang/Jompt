# Replica Specification — Loom Works Studio (loomworksstudio.example)

## §1 Identity
Site name "loomworksstudio.example", title "loomworksstudio.example" (404 title: "404 — loomworksstudio.example"). Single-screen portfolio of Mira Solenne, UI/UX designer. Observed on desktop at 1919×998, 26 Nov 2026.

## §2 Site Map
Only the homepage exists as one screen. /pricing, /about, /blog, /contact and /careers all show the same custom 404; no redirects. No conventional header, nav, further sections or footer on the homepage.

## §3 Left Signboard
White board with thick outline: small script "since 2020", huge stacked headline "WORKING DESIGN FOR COMPLEX SYSTEMS" with "COMPLEX" in orange. Three round sticker badges around it: "THIS IS NOT A PHASE, IT'S A LIFESTYLE", "DESIGN, LIKE YOU GIVE A DAMN." and "TRUST ME, I TESTED IT!".

## §4 Zipper
A black vertical zipper down the middle with a pull tag reading "scroll". Scrolling (wheel, End/PageDown) and dragging the pull do not change the view; in the replica the zipper is static.

## §5 Red Pocket
Three tabs at the top: "RÉSUMÉ", "PORTFOLIO", "CONTACT". Below them an illustrated colour panel (globe, a shield reading "Make Design Great Again!", a desk with a monitor, a game controller, food and drinks) rendered as labelled flat shapes.

## §6 Lanyard ID Card
A yellow lanyard ID card hangs from the pocket: pop-art portrait, labels "Mira" and "UI/UX Designer", and four small black icon buttons (envelope, "in", "Bē", and a fourth unreadable icon shown as a neutral dot).

## §7 404 Page (for the five dead paths)
Header "HOME", "404", "RÉSUMÉ", "DOWNLOAD CV". Heading "404 — page not found", line "This page came unzipped.", window label "ERROR_404.EXE", label "REQUESTED" with the path, buttons "BACK TO HOME" and "BROWSE PORTFOLIO", a link "Let me know" and a small badge "OOPS!". In the single-file build this is a hidden view opened by the hash `#404`.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | "PORTFOLIO" hover card | Hover | Black-and-yellow card "PAIRCHECK" appears with "CHOOSE" under the tab | not recorded (use ~150ms) | Verified |
| 2 | "RÉSUMÉ" hover card | Hover | Card "DOWNLOAD CV" appears | not recorded | Verified |
| 3 | "CONTACT" hover card | Hover | Envelope card "CHECK CONTACTS" appears | not recorded | Verified |
| 4 | Zip curtain on navigation | Click | Curtain covers 300ms cubic-bezier(.22,1,.36,1), uncovers 300ms cubic-bezier(.65,0,.35,1) | from stylesheet | Not verified live |
| 5 | Loading overlay | Navigation | Cover 180ms, uncover 260ms ease-out; segmented bar steps(14) 2.8s | from script | Not verified live |
| 6 | Zipper opening | Scroll / drag | Does not move | — | Not present |

No loader, video, autoplay, carousel, scroll animation, popup, modal, marquee, counters or typing effect.

## Responsive
Only desktop was observed. Under 900px stack the signboard above the pocket and hide the zipper; keep every word.

## What Does Not Exist
No nav bar, no footer, no further sections, no cookie banner, no sign-in prompt, no prices, no real pages besides the homepage.

## Build
Single `index.html`, inline CSS and JS, CSS gradients for the corduroy and inline SVG for badges, portrait and icons. Tabs and buttons link to `#`.

## Verify
One screen, no scroll; three hover cards work; `#404` shows the 404 view; no external requests; reduced motion removes transitions.
