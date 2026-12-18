# Lina Bergstrom — Creative Developer Signal-Pole Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds playful single-scene portfolios: a quiet white page with one interactive object in the middle, animated with CSS, SVG and a little JavaScript.

## Goal
Rebuild the Lina Bergstrom portfolio (a fictional creative developer, linabergstrom.example) as one `index.html` with two views: the home scene with a 3D-style signal pole, and the Projects page (`#/projects`). Match appearance, text, layout, motion and behaviour.

## Rules
1. Copy text verbatim. Capitals are typed literally in the HTML; do not use CSS `text-transform`.
2. Do not add sections, buttons, forms, a cookie banner, newsletter, badges or extra marquees.
3. Keep the interaction model: scramble loader, curved curtain, cycling traffic light, scrolling blue sign, rotating yellow sign, hover orbit with mirror reflections and cursor-following eyes, wheel zoom with no page scroll, grey curtain into Projects.
4. The 24 gallery buttons stay unnamed. Do not invent project titles.
5. "ABOUT" and "CONTACT" destinations were not observed; do not build pages for them.
6. Colours and fonts are described in words only; use generic stacks (a light, widely tracked small sans; a heavy condensed sans for the name).
7. Images are CSS/SVG stand-ins. No video tags.

---

# Replica Specification

## §1 Identity
- Name: Lina Bergstrom. Tab title "Lina Bergstrom".
- Type: creative developer portfolio built around an interactive signal pole.

## §2 Site map
Home (`#/`) and Projects (`#/projects`). The round "Back to home" button returns home. No footer.

## §3 Colours (words only)
Loader black with white text; home white; pole pale grey; traffic-light housing and name sign bright yellow; arrow sign bright blue; text black and grey; convex mirror sometimes black; lamps red, yellow, cyan blue-green; Projects page white with a black circle and white arrow; curtains black (home) and dark grey (Projects). Foreground near-black.

## §4 Typography (words only)
Small labels: light, spaced capitals. "LINA BERGSTROM": large, bold, condensed capitals. Sign text: heavy black. Projects heading: large bold black.

## §5 Loader
Black full screen; random characters scramble, resolve to "THANKS FOR WAITING - ALL SET.", then a curved black curtain retracts upward to reveal home. Keep it short.

## §6 Home (one viewport, no page scroll)
- Top left, small grey: "CREATIVE DEVELOPER"; below it, larger bold condensed: "LINA BERGSTROM".
- Top right, small grey vertical list: "HOME", "PROJECTS", "ABOUT", "CONTACT".
- Bottom left, faint grey: "BASE — AOMI BAY, JAPAN".
- Centre: pale grey signal pole carrying a round convex mirror, a yellow traffic light, a bright blue arrow sign with sideways-scrolling text "PROJECTS ARCHIVE / PROJECTS ARCHIVE", and a yellow sign whose text alternates between "CREATIVE DEVELOPER" and "LINA BERGSTROM".

## §6A Hover and scroll
- Hovering the pole or light orbits and zooms the camera. The mirror cycles four reflections: plain grey mirror; black disc reading "LINA BERGSTROM / DEVELOPER AND DESIGNER"; a swimmer in a red-and-white striped suit diving from a wooden ladder beside a red-and-white ring buoy; a city street scene with a billboard "Enjoy Aomi".
- While hovering, the middle lamp shows two cartoon eyes that follow the cursor.
- Wheel down and up zooms the camera in and out. The page never scrolls.

## §7 Projects (`#/projects`)
- Entry: a curved dark grey curtain peels down from the top, then the white page appears.
- Top left: black circle with a white left arrow, labelled "Back to home". Top right: the same navigation.
- Small grey label "PROJECTS". Large bold heading: "Projects that explore design, motion, 3D, and interactive front-end development."
- Below: a looping horizontal gallery of 24 unnamed buttons. Six images are visible, left to right: a pale grey abstract shape cut by the left edge; pink-and-blue coloured glass; an ID card reading "MY PROFILE", "Lina B.", "Creative Developer", "hello@linabergstrom.example"; a red instant-noodle cup with Japanese-style lettering; a coral running track with a runner; a grey 3D building model cut by the right edge with faint lettering "Lina Bergstrom…".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Loader scramble to "THANKS FOR WAITING - ALL SET." | load | not recorded | verified |
| 2 | Black curved curtain lifts | loader end | not recorded | verified |
| 3 | Traffic light red → yellow → cyan → red | time | not recorded | verified |
| 4 | Blue sign text marquee | time | not recorded | verified |
| 5 | Camera orbit and zoom, mirror reflections, eyes | hover | not recorded | verified |
| 6 | Camera zoom in and out | wheel | not recorded | verified |
| 7 | Dark grey curtain peels down into Projects | navigation | not recorded | verified |
| 8 | Gallery loop | time | 38s linear infinite | measured |
| 9 | Gallery item opacity / transform | hover | .26s / .42s cubic-bezier(.2,.8,.2,1) | measured |

## Responsive
Only desktop was observed. CSS breakpoints exist at 960px and 620px: below them the gallery tiles shrink, the pole scales to the viewport and labels stay in the corners.

## What Does Not Exist
Cookie banner, footer, forms, login, purchases, newsletter, search.

## Build
One `index.html`, inline CSS/JS, hash routing, inline SVG scene. Reduced motion: no loader, no curtains, no marquee, static lamp.

## Verify
- The home view never scrolls; the wheel only zooms.
- Lamps cycle red, yellow, cyan; the mirror shows four reflections on hover; eyes follow the cursor.
- Projects has exactly 24 unnamed buttons and a working back circle.
