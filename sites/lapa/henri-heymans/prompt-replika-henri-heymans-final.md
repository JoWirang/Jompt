# Iris Lindholm Group — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, uppercase, single-column developer portfolios with a dark animated entry gate and a bright white content page.

## Goal
Build a 1:1 replica of the Iris Lindholm Group 2025 portfolio (irislindholmgroup.example), a fictional French creative developer and co-founder of the studio Propagando. One page: intro gate, header, hero, bio with technologies and 15 awards, Works (8), Gallery, Contact, marquee and footer. English copy, verbatim.

## Rules
- Copy text verbatim, keeping uppercase and the inconsistent casing of the "See live" links exactly as listed.
- Works (8) and Gallery contents were not recorded: build slots with placeholders, never invent titles or captions.
- Gate: near-black #0a0a0a with an animated black-and-white fluid blob (approximate with canvas; do not claim WebGL). The only text is "CLICK TO ENTER"; clicking removes the gate instantly.
- Content: white #ffffff background, ink #111111, headlines #000000. No accent colour. One plain sans family, headlines medium weight. Generic stacks only.
- Portrait: SVG/gradient stand-in.
- No hero CTA, no contact form, no cookie banner, no newsletter, no testimonials, no theme toggle.

---

# Replica Specification

## §1 Identity
- Iris Lindholm Group — creative developer, portfolio 2025. Email hello@irislindholmgroup.example.

## §2 Intro gate
- Black screen first; after about 5s the gate appears with the morphing blob and "CLICK TO ENTER".

## §3 Header (pinned)
- Small label "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE". Nav "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", "TWITTER", "INSTAGRAM", "LINKEDIN", "EMAIL". Nav labels go from grey to black on hover.

## §4 Hero
- H1 "HEY. I'M Iris Lindholm Group - A 29 YEARS OLD FRENCH CREATIVE DEVELOPER".
- "DRIVEN BY THE DESIRE TO CREATE UNIQUE AND MEMORABLE DIGITAL EXPERIENCES, I'VE BUILT A CAREER IN CREATIVE DEVELOPMENT—BRINGING PIXELS TO LIFE WITH STYLE AND PURPOSE. RECOGNIZED FOR MY SENSE OF SMOOTH ANIMATIONS AND ENGAGING INTERACTIONS, I'VE HAD THE CHANCE TO WORK WITH AMAZING COMPANIES WORLDWIDE. NOW, AS A CO-FOUNDER OF PROPAGANDO, OUR NEW CREATIVE WEB DEVELOPMENT STUDIO, I'M TAKING THINGS TO THE NEXT LEVEL. CHECK OUT MY WORK AND SEE WHERE THIS JOURNEY HAS TAKEN ME."
- Large portrait stand-in.

## §5 Bio
- "MYSELF", portrait, "TECHNOLOGIES": "JAVASCRIPT / VUE / NUXT / THREEJS / GSAP / HEADLESS CMS".

## §6 Recognitions & Awards (15)
1. INDEPENDENT OF THE YEAR NOMINEE — IOTY 2024 PIXELLAURELS
2. SITE OF THE DAY PIXELLAURELS — MAISONGROUP - TMOA — See live
3. SITE OF THE DAY PIXELLAURELS — MAISONGROUP - THE SHOWROOM — See Live
4. SITE OF THE DAY PIXELLAURELS — fair day sound — see live
5. SITE OF THE DAY PIXELLAURELS — SAVANTFAIRE© — See Live
6. SITE OF THE DAY PIXELLAURELS — Disguisa — see live
7. SITE OF THE DAY PIXELLAURELS — MIRELA SANTORI — see LIVE
8. SITE OF THE DAY PIXELLAURELS — 2022 PORTFOLIO — SEE LIVE
9. DEVELOPER AWARD PIXELLAURELS — MAISONGROUP - TMOA — See Live
10. DEVELOPER AWARD PIXELLAURELS — MAISONGROUP - THE SHOWROOM — see live
11. DEVELOPER AWARD PIXELLAURELS — FAIR DAY SOUND — see live
12. DEVELOPER AWARD PIXELLAURELS — SAVANTFAIRE© — See Live
13. DEVELOPER AWARD PIXELLAURELS — Disguisa — see live
14. DEVELOPER AWARD PIXELLAURELS — MIRELA SANTORI — see live
15. DEVELOPER AWARD PIXELLAURELS — 2022 PORTFOLIO — see live

## §7 Works (8)
- Title "WORKS (8)", eight placeholder slots. Clicking the nav item shows a white full-screen transition with "WORKS" centred ("SELECTED WORKS ’22 — ’24").

## §8 Gallery
- Title "GALLERY", placeholder only.

## §9 Contact
- "CONTACT", "hello@irislindholmgroup.example — SAY HELLO! ✌️", links EMAIL, TWITTER, INSTAGRAM, LINKEDIN.

## §10 Footer
- Looping marquee "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group"; "Iris Lindholm Group — 2025"; EMAIL / TWITTER / INSTAGRAM / LINKEDIN; "DESIGNED BY ELIAS PARROW".

## §8A Motion Table
| No | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Fluid blob morphs on the gate | auto | not recorded | verified |
| 2 | Footer marquee loop | auto | not recorded | verified |
| 3 | Reveal on scroll (bio text) | scroll | not recorded | verified |
| 4 | Gate removed instantly on click | click | instant | verified |
| 5 | Pinned top nav | scroll | — | verified |
| 6 | Nav hover grey to black | hover | not recorded | verified |
| 7 | White full-screen "WORKS" transition | click | settles within 4s | verified |
| 8 | Hero static after entry | — | — | verified |
| 9 | Black screen, then gate after about 5s | load | not recorded | verified |
| 10 | Award row / social hover | hover | claim only | not verified |

## Responsive
Only desktop was observed. Keep one column; the nav wraps and award rows stack under 760px.

## What Does Not Exist
No hero CTA, contact form, search, cart, popup, cookie banner, newsletter, video, audio, map, language switcher, theme toggle or testimonials.

## Build
One self-contained `index.html`, inline CSS/JS, canvas blob, SVG portrait, no external requests. Under prefers-reduced-motion: static blob, no marquee, no reveal, no transition overlay delay.

## Verify
15 award rows with exact casing; Works and Gallery are placeholders; the page makes no network request.
