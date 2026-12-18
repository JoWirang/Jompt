# Nolan Reyes Collective — Photography Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a minimal photographer portfolio exactly as specified.

## Goal
Build a single self-contained index.html that reproduces the homepage of Nolan Reyes Collective (nolanreyescollective.example): a black/white split cover with a monogram, a fixed header and a vertical list of projects with lazy grey photo placeholders, plus an Info view.

## Rules
- Use only the text listed below, verbatim (uppercase as shown).
- Inline CSS and JS only; no external fonts, images, video or libraries. Use a generic sans-serif stack.
- Photos are rendered as flat light-grey placeholders with a small label.
- No cookie banner, no loader beyond the splash described, no footer.
- Respect prefers-reduced-motion (disable splash and fades).

---

# Replica Specification

## §1 Identity
- Brand: Nolan Reyes Collective, photographer + director. Monogram "NRC".
- Palette: white #fff, black #000, near-black #151515 text, hover grey #ABABAB, placeholder grey #e6e6e6.
- Type: geometric sans, uppercase, small tracking, 12–14px for UI; monogram very large.

## §2 Header
- Fixed at top, transparent, mix-blend difference so it reads on white and black.
- Left: logo "NRC". Right: "SELECTED", "CATALOGUE", "INFO".

## §3 Cover
- Full-viewport split: left half white, right half black. Centered monogram "NRC" spanning the seam.
- A splash panel sweeps off the cover once on load (swipeOut, 3.5s linear).

## §4 Project list
In this order, each as a large uppercase title followed by a wide grey photo block:
"HOWARDIAN HILLS", "STILL LIFE [ 8 ]", "HORSES [ 13 ]", "TEMPO HAUSER", "TRUE BALANCE", "NIMBUS", "ORCHARD", "THE BALMORE", "222DERMA", "HERMIONE", "MACROSOFT", "1975 STUDIO", "FILM".
- Only STILL LIFE and HORSES show bracket counts.
- Photos appear first as plain light-grey placeholders and fade in (500ms ease) when they enter the viewport.
- The page ends on "FILM"; no footer.

## §5 Info view (opened by "INFO")
Four columns, then a giant wordmark "NolanReyesCollective" across the bottom. Two small dots at top right.
- "Nolan Reyes Collective" / "PHOTOGRAPHER + DIRECTOR"
- "BASED BETWEEN LONDON, PARIS, AND NORTH YORKSHIRE, Nolan Reyes Collective DELIVERS SHARP TECHNICAL PRECISION WITH A RAW, CINEMATIC ATMOSPHERE. HIS WORK SPANS STILL LIFE, FASHION, PORTRAITS, SPORTS, AND ADVERTISING—BLENDING CREATIVE DIRECTION WITH A DISTINCT VISUAL EDGE."
- "FROM THE INTRICATE MECHANICS OF LUXURY HOROLOGY TO GLOBAL COMMERCIAL CAMPAIGNS, THE IMAGERY IS DELIBERATE, STRIKING, AND HIGH-IMPACT."
- "CO-FOUNDER OF HORSES." / "hello@nolanreyescollective.example" / "INSTAGRAM"
- "CLIENTS": ORCHARD, BLUE RIDGE SCHOOL, HERMIONE, ISSA MIYARA, LOUIS VALTON, MACROSOFT, MOREL CHANTON, TRUE BALANCE, NIMBUS, SOLSTICE LONDON, TEMPO HAUSER, THE BALMORE, VALLEXTA, 222DERMA
- "PUBLICATIONS": BEAUTY PAGES, BRITISH VOGA, DAZZLED & AMUSED, PRISM MAGAZINE, I-DENT, ADORE, NUMERAL, TANKARD, TATTLER, Q MAGAZINE, VOGA
- "IMPRINT"

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Splash panel | load | swipe out | 3.5s | linear |
| Splash | after swipe | fade out | 500ms | ease |
| Content | load | fade in, delay 150ms | 500ms | ease |
| Photo placeholder | enters viewport | fade in | 500ms | ease |
| Links | hover | color to #ABABAB | 300ms | default |

## Responsive
Only desktop was observed. On narrow screens stack the Info columns and reduce title sizes.

## What Does Not Exist
No footer, no cookie banner, no newsletter, no forms, no carousel controls.

## Build
One index.html, inline CSS/JS, no external requests.

## Verify
Cover is split white/black with "NRC"; header stays fixed; 13 projects in order; INFO toggles the info view; no console errors.
