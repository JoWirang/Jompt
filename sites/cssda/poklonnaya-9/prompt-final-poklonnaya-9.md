# Bramble Labs East — Premium Residential Tower Landing Page (1:1 Replica Prompt)

## Role
Rebuild the Bramble Labs East residential complex homepage, its About page and its 404 state as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Reproduce the black-and-orange luxury real-estate site: header, hero tower panel with floor breakdown, hotel service block, section index, location carousel, architecture carousel, news & offers, apartment selector, footer, and the fixed white cookie pill at the bottom centre of every page.

## Rules
- Use only this prompt and `spesifikasi-poklonnaya-9.md`; do not browse or copy source assets.
- Do not invent text, prices or names. No visible prices exist; do not build "FROM $ 2 MILLION".
- The homepage has no H1. Do not add one.
- The source shows a cookie pill on every page; replicate it (`OK` closes it).
- No video, audio, image files, iframes, external fonts, scripts or network requests. Photos are labelled CSS placeholders.
- Support narrow screens, keyboard use and `prefers-reduced-motion` (the source has 2 reduced-motion rules).

---

# Replica Specification

## §1 Identity
Bramble Labs East is a 32-storey premium apartment tower with five-star hotel service: hotel LX/ on floors 1-7, apartments on 8-28, penthouses on 29-32. Palette: black `#000` / `#1e1e1e` / `#262626`, orange `#ff6e00`, white. Type: a geometric sans and a condensed display sans, uppercase; use generic stacks. Easing `cubic-bezier(.25,.74,.22,.99)`.

## §2 Header
`MENU`, `SELECT AN APARTMENT`, wordmark `Bramble Labs East`, `REQUEST A CALL`. Fixed, hides when scrolling down.

## §3 Hero
Large photo of a dark residential tower at dusk, round arrow button with a pulsing orange ring (button-halo 4.5s), intro flare (5–8s ease infinite). Text: `PREMIUM CLASS APARTMENTS WITH 24/7 SERVICE`, `EXCLUSIVE FIVE-STAR HOTEL SERVICE FROM LX/ CAPITAL`, `LX/ CAPITAL`, `5* HOTEL LX/ FLOORS 1-7`, `APARTMENTS FLOORS 8-28`, `PENTHOUSES FLOORS 29-32`.

## §4 Hotel service
H2 `5 HOTEL SERVICE IN YOUR HOME`; H4 `5* HOTEL SERVICE IN YOUR HOME`, `FOR THOSE WHO VALUE TIME AND ARE USED TO ONLY THE BEST`.

## §5 Section index
H2 `THE FREEDOM TO ENJOY LIFE`; H3 `ABOUT THE PROJECT`, `LOCATION`, `ARCHITECTURE`, `DESIGN`, `NEWS`, `APARTMENTS`, `FINISHING`, `INTERIOR`, `THE HOUSE`; H4 `FROM YOUR WINDOWS`, `5* SERVICE IN YOUR HOME`.

## §6 Location
H2 `A PLACE OF POWER OVERLOOKING THE PLACE OF GLORY`; H4 `THE Bramble Labs East HILL`, `WITH A HISTORY`; `MEMORIAL PARK 10 MIN ON FOOT`, `GRAND AVENUE`, `Bramble Labs East HILL`; scroll-driven carousel counter `1/11`.

## §7 Architecture
H2 `A NEW DIMENSION FOR THE GOLD STANDARD IN ARCHITECTURE`; H4 `A DESIGN ICON`, `BY THE DESIGNER WITH A STAR`; scroll-driven slides `01 - MODERN`, `02 - MODERN`, `03 - MODERN`, `FACADE WITH DYNAMIC LIGHTING`; links `VIDEO ABOUT THE PROJECT`, `INTERVIEW WITH ARCHITECT`, `INTERVIEW WITH INTERIOR DESIGNERS` (links only, no player).

## §8 News & offers
H2 `NEWS & OFFERS`; H4 `THE LATEST NEWS AND OFFERS`. `FEATHER IN YOUR FAVORITE APARTMENT` (27 MARCH); `SUMMER REPORT IN THE CONSTRUCTION OF THE COMPLEX` (11 JULY — image failed to load: black box with broken-image icon); `INSTALLMENT 0% FOR 12 MONTHS IN THE Bramble Labs East RESIDENTIAL COMPLEX` (DECEMBER 2022).

## §9 Select an apartment
H2 `SELECT AN APARTMENT`; H4 `1-ROOM APARTMENTS`, `PENTHOUSES`; `1-ROOM 45 M²`, `2-ROOM 73 M²`, `3-ROOM 89 M²`, `4-ROOM 118 M²`, `APARTMENT FROM 45 M²`, `PENTHOUSE FROM 130 M²`.

## §10 Footer and cookie pill
Footer (home and About): `9 Bramble Labs East STREET`, `2026 © Bramble Labs East`, `DOWNLOAD PDF BROCHURE`, `LEGAL INFORMATION`, `WEBSITE BY NORTHFRAME`, wordmark `Bramble Labs East`, logo `LX/`. No phone or email. Cookie pill (fixed, bottom centre, all pages): `WE USE COOKIES TO GIVE YOU MORE OPTIONS WHEN USING THIS WEBSITE LEARN MORE`, `Learn more about cookies`, `OK`.

## §11 Subpages
- About: orange hero panel; H1 `ABOUT THE PROJECT`; `NEW HIGHLIGHT IN THE CITY'S HISTORY`; tower text (32 floors: hotel LX/ 1–7, apartments 8–28, penthouses 29–32); H2 `FORMATS FOR LIVING` with H4 `PENTHOUSES`, `1-ROOM APARTMENTS`, `2-ROOM APARTMENTS`, `3-ROOM APARTMENTS`, `4-ROOM APARTMENTS`; H2 `A NEW DIMENSION FOR THE GOLD STANDARD IN ARCHITECTURE`; H2 `APARTMENT BENEFITS` with H3 `4 FOUR LEVELS OF INDOOR PARKING`, `ENGINEERING` and H4 `UNDERGROUND PARKING`, `A GARDEN FOR RELAXATION`, `KIDS CLUB`, `A MODERN FITNESS CENTER AND SPA`, `A RESTAURANT WITH A TERRACE`, `CHILDREN'S PLAYGROUND`, `LOBBY BAR AND CLUB LOUNGE`, `TWO LOBBIES`; H2 `SELECT AN APARTMENT`.
- pricing, blog, contact, careers: black page, H1 `PAGE NOT FOUND`, a feather image panel, `GO TO HOME PAGE`, cookie pill. No footer.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed header (hides on scroll down) | n/a | n/a | Verified |
| 2 | Intro flare | 5–8s infinite | ease | Verified |
| 3 | Button halo | 4.5s infinite | ease | Verified |
| 4 | Scroll reveal (transform/opacity) | 1s / 1.5s / 2s | cubic-bezier(.25,.74,.22,.99) | Verified |
| 5 | Colour transition | 0.5s | cubic-bezier(.25,.74,.22,.99) | Verified |
| 6 | Location and architecture carousels | scroll-driven | scroll-driven | Verified |
| 7 | Cookie pill fixed bottom centre | n/a | n/a | Verified |
| 8 | No loader, no video | n/a | n/a | Verified |

## Responsive
Not observed. Stack carousels and apartment cards on narrow screens; keep the cookie pill full-width minus margins.

## What Does Not Exist
No homepage H1, no visible prices, no forms, no testimonials, no video, no loader, no footer on 404 pages.

## Build
One `index.html` with inline CSS and JS. Hash routes `#/`, `#/about`, and `#/pricing`, `#/blog`, `#/contact`, `#/careers` for the 404 state. Scroll position drives the carousel counters.

## Verify
Header hides on scroll down; carousels advance with scroll; cookie pill closes; no H1 on the homepage; no network requests.
