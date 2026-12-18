# Henrik Solberg Systems — Art Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, image-led portfolio sites: pale sage background, black sans type, a single red accent and almost no chrome.

## Goal
Build a 1:1 replica of the Henrik Solberg Systems portfolio (henriksolbergsystems.example), the site of a fictional independent art director working in luxury branding, based in the fictional city of Velden. One `index.html` holding the home page, a full-screen ABOUT overlay, a "+" menu panel and the project page for Clinic Les Cimes (hash route `#/clinic-les-cimes`). English copy verbatim.

## Rules
- Copy text verbatim, including the cut-off intro ("…required weaving togeth…") and the original typo "passae" in the FIG 1 caption. Do not complete or fix them.
- Keep numbers exactly: "10 years", "2026", "[01]" to "[08]", "FIG 1.".
- Do not add a top nav (Work/About/Contact), a hero subhead, hero buttons, a separate About page, sector lines, a project grid with captions, a contact footer on project pages, or a cookie banner. None exist.
- ABOUT opens a full-screen overlay, never a page. The project list is image + name links, never a filter, carousel or accordion.
- Colours are visual estimates: pale sage background #DDE4D6, black ink #111111, red accent #C8102E, loader background pale. No font names are known: use a clean generic sans stack, regular weight.
- All project photography is replaced by flat CSS gradient stand-ins in the same orientation.
- Desktop was observed; tablet and mobile are unverified, stack to one column under 760px.

---

# Replica Specification

## §1 Identity
Wordmark "M." top left, a "+" toggle top right (becomes "×" when open) and an "ABOUT" button. Header stays pinned while scrolling. Light theme only, English only.

## §2 Preloader
A large "&" centred on the pale background, no text, no counter. It clears within the first five seconds, then the hero fades in.

## §3 Hero
Full-bleed stand-in image with "M.", "&" and the line "DESIGN / DIRECTION / INTERACTION". No subhead, no button. Project images stay very pale for the first seconds, then reach full opacity.

## §4 Project list (home, in order)
1. Clinic Les Cimes — 2. Pelletier — 3. Sunmark — 4. Kerran — 5. Lorevia — 6. Alpbridge — 7. Valcour Constance. Each entry is a large image plus the project name; clicking opens its project page. Only Clinic Les Cimes has recorded content; the others open a skeleton with the name in capitals and a "not yet recorded" marker.

## §5 Menu panel ("+")
Right-hand panel: "[01] PELLETIER — Design system" through "[08] CLINIC LES CIMES — Branding", then "SERVICES", "RECOGNITION", "SELECTED CLIENTS", the about text, and links "MAIL", "LINKEDIN", "PORTFOLIO NET", "INSTAGRAM". Hovered rows turn black and bold; the rest stay grey.

## §6 ABOUT overlay (full screen, verbatim)
- "French independent art director, leading luxury branding with bold ideas. Over the past 10 years, I have crafted identities and digital experiences for the world's most prestigious maisons, alongside global design studios."
- "My work merges classic elegance with modern design, ensuring each brand feels both timeless and contemporary."
- "BASED IN VELDEN, NORTHMERE."
- "Selected clients: Carrow, Sunmark, Lorevia, Valcour Constance, Kerran, Hollet, Jaegard-Lecourt, Pelletier, Alpbridge"
Closes with the same button or Escape.

## §7 Footer (home only)
No column headings: email "hello@henriksolbergsystems.example" and links "INSTAGRAM" / "LINKEDIN". No copyright line.

## §8 Project page — Clinic Les Cimes
Heading "CLINIC LES CIMES"; tag "Art direction / Brand identity / UI/UX / 2026"; intro "Balance. Break. Build. Repeat: Crafting a brand identity for CLINIC LES CIMES required weaving togeth…"; caption "FIG 1. Steinmal: traditionally built by travelers in the Alps to mark safe passae through difficult…"; closing link "NEXT / PELLETIER". No footer on project pages.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | "&" preloader clears, hero fades in | load | verified |
| 2 | Project images fade from pale to full opacity | scroll / time | verified |
| 3 | Pinned header "M." and "+" | scroll | verified |
| 4 | Menu panel slides in, "+" turns "×" | click | verified |
| 5 | Menu row hover: black and bold, others grey | hover | verified |
| 6 | ABOUT overlay open/close | click / Escape | verified |
| 7 | Image hover scale, smooth scroll, scramble text | — | not observed, do not build |

## Responsive
One column under 760px; menu panel becomes full width. Unverified.

## What Does Not Exist
Top nav, hero CTA, separate About page, forms, search, cart, cookie banner, newsletter, video, audio, map, 3D, language switch, dark toggle, testimonials, project-page footer.

## Build
One `index.html`, inline CSS and JS, hash routing for the project page, gradient stand-ins for all images, `prefers-reduced-motion` disables the fades.

## Verify
- The cut intro and the "passae" typo are intact; "10 years" is unchanged.
- ABOUT is an overlay; "+" opens the [01]–[08] panel; no external requests and no media tags.
