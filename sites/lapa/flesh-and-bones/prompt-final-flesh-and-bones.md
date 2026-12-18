# Solstice Works 97 — Mixed Media Production Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds gritty production-company sites exactly as observed, without redesigning or inventing copy.

## Goal
Build a 1:1 replica of Solstice Works 97 (solsticeworks97.example), a fictional mixed media production company ("BIG TALENT / SMALL FILMS"): the home page plus sub-pages. /pricing, /about, /blog and /careers are one identical 404 page; /contact is live. English copy only, from the report.

## Rules
- Do NOT invent testimonials, prices or menu items (the menu was not recorded).
- Build no `<video>` or `<iframe>`: the hero sizzle reel is a labelled note panel.
- Project thumbnails are labelled panels; many appeared as blank black areas.
- Colours: black #000, cream #faeed9, orange #f25f36, near-black #1a1a1a. Fonts: a generic black-weight grotesk for headings (uppercase) and a generic handwritten/cursive stack for accents.
- The source has a cream "LOADING" loader; build it. No cookie dialog.

---

# Replica Specification

## §1 Identity
Name "Solstice Works 97"; tagline "BIG TALENT / SMALL FILMS"; site type: mixed media production company. Contact title "Contact | Solstice Works 97".

## §2 Loader and header
- Cream overlay with "LOADING" (an orange broken-pencil illustration) that fades out (opacity 666ms cubic-bezier(.333,1,.666,1)); the loader mark spins 1.3s linear infinite.
- Header (not sticky): centred logo "Solstice Works 97" with "BIG TALENT / SMALL FILMS" above it; orange round "Menu" button with three lines at top right. No other links.

## §3 Hero
Note panel "Video area (hero sizzle reel)": the embed "SW97_SIZZLE_2026" showed three grey/white windows on a black textured background with a white circular loading spinner in the centre window; not confirmed playing, no controls or error. Then H1 "WHERE EDGE MEETS EXECUTION." and "THE MIXED MEDIA PRODUCTION COMPANY CREATING KILLER CONTENT FOR BRANDS, BANDS, AND BROADCAST."

## §4 The latest
Vertical edge labels "- THE LATEST" (left) and "x ANALOG + DIGITAL + CRAFT OBSESSED x" (right). Fourteen items in order (project names are H3s; there is no H2):
1. "The Strange Little Story of Walter" — "READ ABOUT IT"
2. "BROOKHAVEN" — "DIRECTOR - ELLIS VANCE"
3. "Welcome to our new site! Designed by Ellis Vance. Developed by Hookline Dev." — "READ ABOUT IT"
4. ""Otto is a Fool" in theaters in the US and for Pre-Sale on streamers!" — "READ ABOUT IT"
5. "OTTO IS A FOOL - TRAILER" — "DIRECTOR - RAFE DORAN"
6. "THE LOWLIGHTS" — "DIRECTOR - SAMI OKAFOR"
7. "Our mixed media work featured in a creative software film." — "READ ABOUT IT"
8. "OTTO IS A FOOL - MAIN TITLES" — "DIRECTOR - ELLIS VANCE"
9. "HEX TRAIL ALE" — "DIRECTOR - ELLIS VANCE"
10. "PRAIRIE STATE HEALTH DEPT. - SNOW WHITE" — "DIRECTOR - ELLIS VANCE"
11. "HOMEWELL PETS" — "DIRECTOR - RAFE DORAN"
12. "Trade Ad Weekly's fiery article on Ellis Vance's animated ad series - Warrior's of the Flame!" — "READ ABOUT IT"
13. "EMBER HOUND - SIZZLE" — "DIRECTOR - ELLIS VANCE"
14. "QUIET OWL" — "DIRECTOR - ELLIS VANCE"
Button "VIEW ALL WORK". Note: many thumbnails appeared as blank black areas and one image (48 × 64 px) failed to load.

## §5 Footer
Cream footer with a torn-paper top edge: "LOS ANGELES X CHARLESTON" in orange handwriting; links "WORK", "DIRECTORS", "MANIFESTO", "CONTACT"; four orange circular social icons without labels; "© 2026 Solstice Works 97, INC." in orange handwriting.

## §6 Contact
"LOS ANGELES X CHARLESTON" above H1 "CONTACT"; "GOT A PROJECT YOU WANNA TALK ABOUT? REACH OUT!"; "NEW BUSINESS"; "CAL MERRICK - FOUNDER / MANAGING DIRECTOR"; "hello@solsticeworks97.example"; "555.010.0197". Same header, footer and loader. No H2.

## §7 404 (pricing, about, blog, careers)
Black page, no header or footer: large orange H1 "ERROR 404", "The page you requested could not be found.", link "Go Home".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero H1 entrance | not recorded | — | not verified |
| 2 | Header (not sticky) | — | — | verified |
| 3 | Cream "LOADING" loader fades out | 666ms | cubic-bezier(.333,1,.666,1) | verified |
| 4 | Loader spinner | 1.3s infinite | linear | verified |
| 5 | Buttons / hover opacity | 333ms / 666ms | cubic-bezier(.333,1,.666,1) | verified |
| 6 | Project grid transform | 666ms | cubic-bezier(.333,1,.666,1) | verified |
| 7 | Vibrate keyframe (inline) | not recorded | — | in CSS |
| 8 | Footer, 404 | not recorded | — | not verified |
Other easings: cubic-bezier(.6,.04,.98,.335), cubic-bezier(.666,0,.333,1); 1s transitions.

## Responsive
Breakpoints min-width 768/1280/1440/1680px. H1: 44px base, calc(27.43px + 5.18vw) mid, 102px large, uppercase, line-height 1em. Grids 1fr, 1fr 2fr, 2fr 1fr, repeat(2,1fr). Radii 50% and 4px. Text sizes 18/14/30/24px.

## What Does Not Exist
Testimonials, prices, cookie dialog, a sticky header, a playing video, H2 headings on the home page.

## Build
One `index.html`, inline CSS and JS, hash views for home, contact and 404, loader fading out after about 1.2s, menu button showing a note that items were not recorded, respect `prefers-reduced-motion`.

## Verify
- Home: loader → header → sizzle note → H1 → 14 items → VIEW ALL WORK → footer.
- 404 has no header or footer.
- No external requests, no `<video>`/`<iframe>`/`<audio>`.
