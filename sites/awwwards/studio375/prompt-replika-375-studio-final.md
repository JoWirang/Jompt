# Camber Design — Communication & Web Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, editorial agency homepages with large serif headlines and a light grain.

## Goal
Build a 1:1 replica of the first screen of the Camber Design homepage (https://camberdesign.example), a fictional communication, graphics and web agency based in Italy. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Only the first load was observed (a cookie panel covered the headline). Build only what was seen; never complete the cut-off headline.
- Colours: white `#ffffff` background, black `#000000` text, orange-red nav words, dark grey `#2d2d2d`; the CSS also defines bright blue `#11baff` and magenta `#cc0597` (service hover borders).
- Type: a light high-contrast serif (weight 200) for the big headline and a neutral grotesque (400/500) for nav and labels. Generic stacks only. Sizes in the CSS: 20px body, 100px section titles, headline 3.6vw.
- A subtle animated grain (`noiseAnimation`, 3s `steps(2)` infinite) overlays the page.
- No cookie panel in the build. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Camber Design", English navigation, Italian cookie panel in the source.

## §2 Header / nav
"Camber Design" logo, language switch "IT - EN", then "Design", "Dev", "Digital", "Works", "Studio", "Contact". Nav words are orange-red, placed centre-left and centre-right. Submenus fade and rise 5px over .33s on hover.

## §3 Location labels
"BASED IN ITALY" and "AVAILABLE WORLDWIDE".

## §4 Headline
Large black serif headline bottom left, partly hidden: only "The cre" and "you've b" were readable. Render these fragments as cut-off lines (masked to the right), not completed. A small block of black text sits bottom right (unreadable, rendered as placeholder lines).

## §8A Motion Table
| # | Trigger | Element | Motion | Status |
|---|---|---|---|---|
| 1 | Load | Homepage | No motion observed before the cookie panel | not verified |
| 2 | Always | Grain overlay | `noiseAnimation` 3s steps(2) infinite | from CSS |
| 3 | Hover | Nav submenu | opacity 0→1, translateY 5px→0, .33s ease | from CSS |

## Responsive
Desktop only observed. CSS breakpoints include 1300, 1100, 1023, 800, 700 px; headline drops from 3.6vw to 42px / 36px on small screens.

## What Does Not Exist
No content below the first screen, no second pages, no hover tests, no cookie panel, no loader in the build (a percentage loader exists in the CSS but was not observed).

## Build
Single `index.html`; full-height white first screen with the nav, labels, masked headline fragments and a CSS grain overlay.

## Verify
All nav words and both labels appear; the headline fragments stay incomplete; grain stops under reduced motion.
