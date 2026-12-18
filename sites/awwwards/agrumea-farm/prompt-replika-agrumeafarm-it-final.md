# Hearth & Mill — Artisan Preserves Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds immersive food-brand sites: one pinned hero, a scroll-driven product carousel and a bold fullscreen menu.

## Goal
Build a 1:1 replica of Hearth & Mill, a fictional maker of marmalades, spreads and preserves from the fictional island of Solmare. One `index.html` with the home view and hash views Pantry, one product, Production, Experience, About and Contacts. English copy verbatim.

## Rules
- Keep the spellings "Crema splamabile al pistacchio" and "GELSI NERI".
- No prices on the home view. The giant background word is only partly legible ("PRE…" / "E·A…"): never complete it.
- The jar carousel is driven by scroll, with no arrows or dots. The menu is a fullscreen orange overlay.
- The home view has no sections below the hero.
- Jar photographs are labelled image placeholders, not drawings.
- Do not name fonts: high-contrast serif and small plain sans from generic stacks. No external requests.

---

# Replica Specification

## §1 Identity
Hearth & Mill — https://hearthmill.example. By Studio Q27. SOTD 5 Nov 2026, 7.33/10; DEV 7.58/10.

## §2 Look
Pale cream ground, a huge burgundy #762530 round shape, orange-red #E94E1B giant serif letters, language pill and menu accents.

## §3 Preloader
Cream screen with a large orange serif percentage counting up.

## §4 Top bar
"IT" / "EN" (EN is an orange pill), centred serif logo "Hearth & Mill" with a small illustration placeholder above it, a "MENU" pill and a burgundy round button.

## §5 Pinned jar carousel
Heading for assistive tech: "Hearth & Mill: Solmaran artisan marmalades, spreads and preserves". Ten jars: "Smeraldo – Pistachio pesto", "Sliced Orange Marmalade", "Hearth & Mill – Solmaran Caponata" (label "Danza Antica / Caponata Solmarana"), "Hearth & Mill – Montan Red Pesto" (label "Pesto Rosso / Montano"), "Extra Strawberry and Goji Berry Jam", "Hearth & Mill – Crema splamabile al pistacchio", "GELSI NERI", "Hearth & Mill – Sweet and Sour Onions", "Mennullata – Almond Spread", "Extra Pear and Cinnamon Jam". The centre jar is sharp and upright, side jars tilted and blurred. Circular text ("WE SERVE … ON …") turns slowly on the burgundy shape. Hovering a jar enlarges it and shows a white pill "◆ DISCOVER THE PRODUCT" at the cursor. Bottom-left "Privacy & Cookies", bottom-centre "SCROLL TO DISCOVER".

## §6 Cookie notice
With "Accept" and "Reject"; its text was not recorded, so show a bracketed marker.

## §7 Menu
Fullscreen orange: staggered giant serif "HOME", "PANTRY", "PRODUCTION", "EXPERIENCE", "SHOP" top-right, "About", "Contacts", "Shop" bottom-left; the button reads "CLOSE ×".

## §8 Other views
Clicking a jar zooms it while giant orange "ORANGE MARMALADE" rises, then shows "Organic Sliced Orange Marmalade", "Made in Solmare – Northmere", "240 g / 1.2 kg", "Shelf life 36 months". Pantry lists the ten names. Production, Experience, About, Contacts: "[Content not verified — page not opened during observation]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Percentage preloader | load | verified |
| 2 | Circular text rotates | auto | verified |
| 3 | Scroll drives the jar carousel | scroll | verified |
| 4 | Jar hover pill | hover | verified |
| 5 | Menu opens at once | click | verified |
| 6 | Jar zoom into product | click | verified |

With `prefers-reduced-motion`: no preloader, rotation or zoom.

## Responsive
Not verified. On phones show one centre jar with neighbours clipped, and keep the top bar on one line.

## What Does Not Exist
Prices, cart, checkout, forms, carousel arrows, video, audio, map, theme toggle, filters.

## Build
One `index.html`, sticky stage inside a tall scroller, hash views.

## Verify
- Ten jars pass through the centre; home has nothing below the hero.
- No external requests.
