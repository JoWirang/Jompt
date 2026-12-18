# Margin Works North — Animation Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud, poster-like studio sites: bright red-orange hero and footer, light grey page, giant condensed uppercase type, small technical labels and scroll-driven card carousels.

## Goal
Build a 1:1 replica of the Margin Works North home page (marginworksnorth.example), a fictional animation studio in East London, as one self-contained `index.html`. English copy verbatim. The /work page is described for reference.

## Rules
- Copy text verbatim, including "CLOSED (10—6PM)" and truncated lines ("2052" cut at the edge; the studio sentence ends at "advertising interactive"). Do not complete them.
- Project imagery rendered as plain red blocks in the observing browser: build labelled placeholders, never invented project art.
- Do not build the "05/24" preloader. No cookie modal exists.
- Colours: red #ff391e, off-white #f8f8f8, greys #e8e9ee / #dddee2, ink #0b0b0b, black, white. No font names were found: use a condensed heavy sans for display and a plain sans for labels.
- Measured transitions: transform 1s cubic-bezier(.19,1,.22,1); transform 1.2s cubic-bezier(1,0,.25,.995); transform .8s cubic-bezier(.9,0,.1,1) (mobile nav); opacity .6s cubic-bezier(.14,1,.34,1) (media fade); color .6s cubic-bezier(.19,1,.22,1) (nav links). No keyframes.
- Sizes: .8rem, 1.2rem, 1.8rem, 3.4rem, 4rem, 4.6rem, 6.4rem. Radius 50% only. Breakpoints 767 / 1023 / 1600.

---

# Replica Specification

## §1 Identity
Margin Works North (Margin Works North Studio Ltd), animation studio based in East London. One long home page.

## §2 Header (sticky)
Left "MARGIN WORKS"; centre "CLOSED (10—6PM)", "LONDON, ENGLAND"; nav "HOME / WORK / ENTERTAINMENT / ABOUT / FEED / PODCAST / CONTACT / SHOP" with a red dot on HOME.

## §3 Hero
Bright red background, giant "MARGIN WORKS®", "SCROLL TO EXPLORE". Behind the wordmark a red-toned animated scene (shown as a placeholder).

## §4 Highlights
Horizontal carousel of project cards that slide and tilt with scroll. Labels: "The Mountain", "View project", "OVERSCAN", "[16:9]", "CROP", "1886 × 1128", "1788 × 1046", "2052"; "Here, Tomorrow", "Short Film — 2023"; "Vault Snap", "Hero", "Game Trailer — 2024"; durations "2:02" and "1:00".

## §5 The Studio
"/ MAKE YOUR MARK", "The Studio", "/ THE LOWDOWN", "We're a globally renowned animation studio based in East LDN. We work across advertising interactive".

## §6 The proof
"/ THE PROOF", "Awards", "Say Nice Things": SCREEN ACADEMY, YOUNG GUN DESIGN AWARD, NATIONAL ANIMATION AWARDS, LAKESIDE FEST, KLEO, NORTHERN ARROWS, CITY MUSIC VIDEO AWARDS, P&EN, GENT QUARTERLY, NEW MUSIC EXPRESSO, THE EDGEWAY, VARIETAL, THE HILLSIDE REPORTER, THE COASTAL TIMES, THE LATE SHOW WITH JIM FALLOWS, NBN, WIRING MAGAZINE, THE FREESTANDING, THE WEEKEND TIMES, ROLLING PEBBLE, THE SEMAPHORE, PLAYFELLOW, METROPOLITAN, E-WIRE ONLINE, GEEKERY, NCB NEWS, POLYHEDRON, HYPEHOUND, "BELLISSIMO" – GAEL DEL TORRE.

## §7 Clients
"/ CLIENTS", "Trusted By the Best": STREAMFLIX, MARVELLO, NIKA, VIXEN, ADIRA, ORCHARD, SILVER SPHERES, SONA.

## §8 Showreel
"PLAY (1:26)", "SHOWREEL / 2025", "● 1:26", "MARGIN WORKS © MMXXVI", "Reel" over a labelled video placeholder.

## §9 News
"News"; "/ STUDIO NEWS / 27/02/2026" "INSIDE PAPER APES' NEW ESOTERIC ANIMATED FILM"; "See All [20] →"; "/ STUDIO NEWS / 18/05/2026" "FRIED CHICKEN & HOT SAUCE POP UP!".

## §10 Let's talk
"Let's Talk".

## §11 Footer (red)
"hello@marginworksnorth.example", "44 (0)20 0000 0000"; "/ FIND US" "Margin Works North Studio Ltd", "Studio 01 Example Block, 00 Sample Road", "London, E0 0XX"; "/ SOCIAL" "VideoHub", "Photos", "Clips", "X", "Friends", "Network"; "/ NAV" "Home", "Work", "Entertainment", "About", "Feed", "Podcast", "Contact", "Shop", "Newsletter →"; "© MARGIN WORKS NORTH STUDIO 2026", "SITE CREDITS", "PRIVACY", "UP"; giant tilted "MARGIN WORKS".

## §12 Reference: Work page
Same header, "All [86]" with a dropdown and two large red placeholder boxes; no readable project titles.

## §8A Motion Table
| No | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Page load | Red preloader "05/24" + progress bar | Counter and bar fill | not verified, not built | not recorded |
| 2 | Scroll | Highlights cards | Slide and tilt with scroll position | not verified | not recorded (scroll-driven) |
| 3 | Load | Hero scene behind wordmark | Animated scene | not verified | not recorded |
| 4 | Scroll | Header | Sticky | not verified | not recorded |
| 5 | Hover | "Work", "About" | No visible change | not verified | not recorded (CSS has color .6s) |

## Responsive
Not observed. Below 1023px hide the centre header text; below 767px collapse nav into a single row of HOME / WORK / CONTACT and stack lists.

## What Does Not Exist
No preloader in the build, no cookie modal, no project imagery, no project titles on the Work page, no forms.

## Build
One `index.html`, inline CSS/JS, generic fonts, red gradient placeholders, links "#". Carousel tilt via scroll handler; disable under prefers-reduced-motion.

## Verify
Header copy exact with red dot on HOME; truncated texts left truncated; 29 press/award entries; 8 clients; footer copyright exact; no external resources.
