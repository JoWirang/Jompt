# Elena Vance 91 — Creative-Coder Portfolio Grid (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds minimal, grid-index portfolios 1:1: a fixed sidebar, a pale grey tile grid drawn with thin lines, small capitals and almost no motion.

## Goal
Rebuild the Elena Vance 91 portfolio (https://elenavance91.example), a visual artist, interactive designer and creative coder, as one self-contained `index.html`: the project grid homepage plus the ABOUT panel, which replaces the filter list in the same left column (same URL, second view).

## Rules
1. Copy text verbatim, including the typo "personalites" in the bio and the odd handle "@elenavance91.Elena Vance 91". Write capitals literally in the HTML; never use `text-transform`.
2. Tiles have no preview images: plain pale grey squares with a small title top-left and black dots with two-letter codes scattered inside. One empty tile sits in position 3; other empty tiles exist on the source but their positions were not recorded, so do not place them.
3. No footer, no cookie banner, no pop-up, no chat widget, no audio, no video, no `<h1>` on the source (the replica may keep a visually hidden one for accessibility).
4. Measured CSS (terminal inspection): body and tiles #e5e5e5, grid and sidebar lines #888888, ink #000, active tile #d6d6d6, one yellow mark #ff0, dots `border-radius: 50%`, body text 12px at weight 350. Generic sans-serif stack only (the source uses a licensed grotesque; do not name it).
5. Layout maths from the source: `--site-gap: 40px; --grids-per-row: 4`; one column = (100vw − 80px + 2px) / 5; the sidebar is one column wide and fixed; the grid takes the other four columns; tiles are 165px tall, or (100vh − 80px) / 4 when the viewport is at least 900px tall.
6. Motion: none was verified. The measured CSS has `0.2s opacity ease-in-out` on links and filters (hover → 0.6) and `0.2s background-color ease-in-out` on tiles; the replica may keep these quiet transitions but nothing else moves. Respect `prefers-reduced-motion`.
7. The email in the sidebar carries a wavy red underline.

---

# Replica Specification

## §1 Identity
Elena Vance 91 — portfolio of a visual artist, interactive designer and creative coder. English. No login, no prices, no cookie banner. Observed on desktop 1919×998.

## §2 Sidebar (fixed, left column)
"Elena Vance 91" / "VIEW BY TYPE" / filter list: "W WEBSITES", "EC E-COMMERCE", "IN INSTALLATIONS", "EX EXHIBITIONS", "PF PORTFOLIO", "MG MOTION GRAPHICS", "D DESIGN / CONCEPT", "DV DEVELOPMENT". Bottom of the column: "ABOUT" / "@elenavance91.Elena Vance 91" / "hello@elenavance91.example" (wavy red underline).

## §3 Project grid (four columns, thin grey lines)
In order (codes in brackets become dots with labels inside each tile):
1 "ARE YOU FINEFINE?" (W EC D DV) · 2 "SOOTHING LYNX" (W D DV) · 3 empty tile · 4 "FINEFINE SERVICES" (W PF D DV) · 5 "DISTANCE OF PARALLELS" (IN EX) · 6 "NOA HAEWON LIM" (W D DV) · 7 "GRDX 2022 - HELLO I'M DESIGNER X" (IN EX) · 8 "REMEMBER TO FORGET" (W EX D DV) · 9 "PROTO FESTIVAL 2022" (IN EX MG D) · 10 "NEAR FAR" (W PF D DV) · 11 "THISISQUITEBOLD" (W PF D DV) · 12 "MULTI_VERSE" (W PF D DV) · 13 "COLLECTING FRAGMENTS" (IN EX D DV) · 14 "MONO Z9" (W EC D DV) · 15 "HANA SEOL" (W PF D DV) · 16 "EELPOND / YUN TAEMIN" (W PF D DV) · 17 "STATE OF FLUX 2021" (DV) · 18 "SPIRAL - HARBOR PAVILION" (W D DV) · 19 "OCCASIONAL GLIMPSES" (W EX D DV) · 20 "LUMEN MATHEMATICS" (W D DV) · 21 "DENTIST HWANG" (IN D DV) · 22 "PROTO FESTIVAL 2019" (IN EX MG D) · 23 "SILAS NOEL TAN" (W PF D DV) · 24 "SIGNALS&CULTURE" (W D DV) · 25 "BLUE HORSE MUSIC" (MG D DV) · 26 "A QUIET THREAD" (W PF D DV) · 27 "CITY ART MUSEUM HALDEN" (IN EX D DV) · 28 "THE ROAMAP PROJECT" (IN EX D DV) · 29 "EXPERIMENTATIONS" (MG D DV).
The grid ends at "EXPERIMENTATIONS". The grid scrolls under the fixed sidebar.

## §4 ABOUT panel (second view, same column)
Clicking "ABOUT" replaces the filter list with this bio; the grid stays visible on the right. Text verbatim:
- "I'm Elena Vance 91, a visual artist, interactive designer and a creative coder currently based between Halden and Lumen Bay. I conceptualise and develop exploratory non-linear websites, digital art installations and live generative code-based visuals."
- "I have worked with various brands and personalites such as Stridewell, Maison Vero, Blue Horse, IVY LANE (Celeste Moré), Kindred (Marcus Vale) and NorthStar Entertainment, cultural institutions such as National Arts Fund (NAF), Harbor Art Museum, National Gallery of Lumen."
- "Currently a part of FINEFINE Services, an independent creative studio I co-founded with Mai Linh Tran, having previously worked at studios and agencies such as Brava, Haven, Oakridge and Minus Y – helping brands and start-ups establish a strong digital presence online."
- "My work has been featured on various websites and publications such as The WSA, Sitewards, Good Is Good, The Mark Report, IdX Magazine, WEBSTERR, Hover Notes, HelloNetz, Raw Websites."
- "If you have interesting collaborations and commissions in mind, drop me an email at hello@elenavance91.example"
- "CV and more of my past and current works are available on request."
Below: "BACK TO FILTERS" (restores the filter list) / "@elenavance91.Elena Vance 91" / "hello@elenavance91.example".

## §8A Motion Table
| # | Motion / element | Status | Duration / easing | Note |
|---|---|---|---|---|
| 1 | First load shows only grid fragments, second load is complete | not observed as motion | not recorded | glitch render; the replica shows the complete page; the 1s `load-spin` spinner is a loading indicator only |
| 2 | Tile hover | not observed | CSS: 0.2s background-color ease-in-out (#e5e5e5 → #d6d6d6) | no visible change on two tries |
| 3 | ABOUT swaps the filter list | not observed as motion | not recorded | instant swap on desktop |
| 4 | Grid scrolls under the fixed sidebar | not observed as motion | none | positional only |

## Responsive
Only desktop was checked. Source CSS: at ≤570px `--site-gap: 10px; --grids-per-row: 1`, the sidebar becomes a top bar. The replica follows that: one column of tiles under a sidebar strip.

## What Does Not Exist
Footer, preview images, cookie banner, newsletter pop-up, chat widget, prices, video, audio.

## Build
One `index.html`, inline CSS and JS. Tiles rendered from a small JS array (title + codes). Filter clicks may mark matching tiles with the measured active colour #d6d6d6 and dim other filters to 0.3 (source CSS states), with no other animation.

## Verify
29 grid cells in the recorded order with the empty cell third; eight filters; ABOUT ↔ BACK TO FILTERS swap in the same column; "personalites" kept; wavy red underline on the email; no footer; no external requests.
