# Loom Works Studio — UI/UX Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, single-screen illustrated portfolios where the whole page is one pop-art scene and every word is part of the artwork.

## Goal
Build a 1:1 replica of the Loom Works Studio homepage, the fictional portfolio of UI/UX designer Mira Solenne (loomworksstudio.example). One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The page is one fixed illustrated scene that fills the viewport: a white signboard on the left, a red zipped pocket with three tabs on the right, split by a black vertical zipper.

## Rules
- Copy the text verbatim. Do not add sections, pages, buttons, forms, popups, cookie banners or newsletters that are not in this specification.
- Colours (visual estimates, stylesheet tokens in brackets): burnt orange corduroy background `#C85A1E` (`#F3670E`), red pocket `#D02020` (`#FB3748`), yellow ID card and hover cards `#F5C518` (`#FFD31E`), royal blue panel `#2040C8` (`#002AF0`), magenta panel `#E040A0`, green accent `#1FC16B`, black `#111111` for zipper, text and icon buttons, white `#FFFFFF` signboard.
- Type: a heavy geometric sans stack, comic/pop-art look with thick outlines. Generic font stacks only.
- Illustration style: flat, bold, comic with thick black outlines, sticker-like badges, a pop-art portrait on the ID card. Small unreadable illustration details become labelled panels; nothing is invented.
- No currency codes, prices or numbers besides "2020" and "404".
- Respect `prefers-reduced-motion`.

---

# Replica Specification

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
