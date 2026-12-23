---
title: Verdelle Living Systems
sourceUrl: https://neoplants.co/
siteType: Landing Page
author: tole
tags: biotech, plants, landing-page, dark-green, editorial
---

# Verdelle Living Systems

## Role
You are a front-end builder recreating a polished one-page marketing site for a fictional plant-engineering company. Build a single self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, an expanding colour gallery, and capability tabs. Use labelled placeholder boxes for every photograph, film, logo, and portrait; do not hotlink or invent image URLs.

## Goal
Present Verdelle as a company that redesigns living plants for colour, resilience, and lower-input agriculture. The page should feel calm, scientific, and premium: deep green fields, warm cream type, mint highlights, oversized editorial headlines, generous spacing, and slow, confident reveals rather than busy effects. A visitor should understand the offer, see four colour directions, grasp a long-term nitrogen programme, learn how complex traits are engineered, explore a five-part platform, inspect a research facility, and finish at a partnership call to action.

## Rules
- Use only the fictional brand, people, copy, figures, and contact details in this specification.
- Contact links use a `.example` address only, such as `hello@verdelle.example`; internal links may use in-page anchors.
- Media are labelled placeholder boxes with descriptive labels, aspect ratios, and subtle gradients drawn from the palette below.
- Do not add a newsletter modal, pricing table, checkout, login, search, or blog.
- Respect `prefers-reduced-motion`: remove transforms, blur, and long fades, and show all content immediately.
- Keep focus states visible and make every interactive panel and tab operable by keyboard.

# Replica Specification

## §1 Palette and type
Use at most these measured colours: deep pine `#0d3331` for primary dark fields and text on cream, forest `#174c47` for secondary dark surfaces, pale mint `#c7ffca` for highlights and hover fills, warm cream `#fffcf0` for light fields and type on dark, soft sage `#99d9c9` for muted accents, vivid teal-green `#38c6a3` sparingly for small markers, and near-black green `#071a12` for the darkest footer depth. Pair cream with deep pine for body contrast; never place small sage text on mint.

Typography has three characters, without naming any proprietary face: a wide, light grotesque for huge display headlines with tight leading; an extralight serif, often italic, for single accent words inside headlines; and a neutral humanist sans for navigation, body copy, labels, and buttons. Hero type scales fluidly, roughly `clamp(66px, 18vw, 88px)` on small screens up to `clamp(104px, 8.2vw, 136px)` on desktop. Section headlines sit around 52–74px on desktop, card titles around 24–31px, body copy 16–18px, and small labels 12–15px. Buttons and chips are fully pill-shaped; cards use roughly 18–22px radii; media panels may be nearly square-cornered where they butt against a section edge.

## §2 Floating navigation
A floating pill navigation sits over the hero, inset from the viewport edges, with a translucent deep-green surface, hairline cream border, and soft shadow. Left: a compact fictional wordmark, “Verdelle”, with a simple leaf-in-circle placeholder mark. Centre or right: links labelled “Our work”, “Platform”, “The Greenhouse”, “Manifesto”, and “Careers”. Far right: a mint pill button, “Partner with us”. Link hover shifts colour to pale mint and grows a thin underline; the partner button lifts its arrow a few pixels. On narrow screens the links collapse behind a round menu button with two horizontal lines that cross into an X when open; the opened menu is a deep-green panel with large cream links. The bar remains available while scrolling and becomes slightly more opaque after the hero.

## §3 Hero — nature, expanded
The first viewport is a full-bleed deep-green scene. Behind the type, place a labelled placeholder box for a slow abstract film of liquid green dunes or macro leaves, darkened toward the bottom so cream type stays legible. Eyebrow copy is unnecessary. The headline is two stacked lines, “Nature” then “Expanded”, in the wide display face, with the second line optionally mixing a serif italic word. Beneath it, a short paragraph: “We use the power of living systems to create positive change through thoughtful plant engineering.” Below that, a cream or mint pill button, “Explore our work”, with a right arrow. Keep the composition left-aligned with a large empty area of moving green on the right. The navigation and hero copy fade and settle in on load as described in §8A; there is no scroll-jacking and the page scrolls normally.

## §4 Future of plants and colour gallery
Open a cream section with a large deep-pine headline, “The future of plants is already here”, followed by a two-column introduction: left, “Colour, brought to life” with a serif italic accent; right, a paragraph explaining that ornamental plants can be redesigned so new hues grow through the leaf rather than being applied to it. Below is a four-panel expanding gallery labelled “Crimson”, “Bronze”, “Blush”, and “Violet”. Each panel is a tall labelled placeholder for a macro leaf photograph in that colour family, with the colour name in a small pill at the lower left. On desktop the active panel is wide and the other three are narrow strips; hovering or focusing a strip expands it while the others contract. On mobile the panels stack as full-width rows and tapping one expands its height. Under the gallery, a text link reads “See the colour collection” with an arrow.

## §5 Nitrogen programme
Return to a deep-pine field for a long-term programme section. A large cream headline reads “Plants that make their own fertiliser out of thin air”, with “fertiliser” or “thin air” in serif italic. Beside or below it, a paragraph explains the fictional goal: crops that draw more of the nitrogen they need directly from the air, reducing reliance on synthetic inputs and the pollution that follows them across air, water, and soil. Include a wide labelled placeholder for a field-trial photograph or a root-and-air diagram, plus three small stat-like chips with fictional labels such as “Air”, “Soil”, and “Water” rather than invented performance claims. End with an outlined cream pill button, “Explore the nitrogen programme”, whose border and arrow turn mint on hover.

## §6 Designing complex traits
On cream, present a three-step editorial sequence under the headline “We design complex traits and engineer them into challenging plants”. Step one, “Design the trait”: multi-gene pathways and their controls are mapped before laboratory work begins. Step two, “Build and test”: fictional scientists assemble DNA, test pathways, introduce them into plant cells, and regenerate plants for validation in controlled and real-world settings. Step three, “Open difficult species”: new transformation and regeneration methods make commercially valuable but stubborn plants workable. Lay the steps out as a horizontal process line on desktop with numbered nodes, connecting rules, and cards that rise in sequence when scrolled into view; on mobile the line turns vertical. Each card has a small index, a 24–28px title, and two or three lines of body copy.

## §7 Platform outcomes and facility explorer
First, a platform block titled “Our plant bioengineering platform” lists five outcomes in rows or a staggered grid: “Increases targeted output”, “Creates new biological outputs”, “Differentiates products”, “Engineers environmental resilience”, and “Reduces critical inputs”, each with one supporting sentence about compounds, pigments, fragrance, drought or salinity tolerance, and lower fertiliser dependence. Rows have hairline dividers, a plus or arrow marker, and a mint wash on hover.

Second, a facility block on deep green is headed “The complete plant-engineering stack under one roof”. Copy introduces a fictional 1,200 m² research greenhouse and laboratory where programmes move from trait design to stable, validated plant lines. Below, five capability tabs — “Bioinformatics”, “DNA construction”, “Pathway validation”, “Transformation and regeneration”, and “Testing and qualification” — switch a glassy content panel. Each panel contains a short paragraph, one fictional proof line such as “20+ previously unknown gene-control elements validated”, and a labelled placeholder for a laboratory photograph. The active tab is a cream or mint pill; inactive tabs are outlined. Only one panel is visible at a time, and tab content cross-fades as specified in §8A.

## §8 Team, backers, and partnership close
A calmer cream section carries the line “One team. One mission.” with a wide labelled placeholder for a team photograph and a short paragraph about fictional growers, computational biologists, and plant scientists working side by side; do not name real people. Beneath it, a quiet “Backed by” strip shows six monochrome fictional logo placeholder boxes in a row, evenly spaced and low contrast. Then a full-width deep-green closing panel asks, in very large cream type, “What should your plant do differently?” with a mint pill button, “Partner with us”. The footer is near-black green, with the wordmark, columns for “Work”, “Platform”, “Company”, and “Contact”, the `.example` email address, a privacy link, and a fictional copyright line. Footer links brighten to mint on hover.

## §8A Motion Table
Durations below come first from rendered capture, then measured stylesheet values, then script literals. Anything not observed is marked “not recorded”; do not invent timings.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---:|---|---|
| Page load | Hero first headline line | Fade, rise about 18px, unblur | 1150ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Page load | Hero second headline line | Fade, rise, unblur | 1800ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Page load | Hero paragraph and call to action | Opacity fade | 1650ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture |
| Page load | Floating navigation shell | Opacity and visibility fade, surface colour settle | 1650ms; 240ms for background, border, shadow | cubic-bezier(0.25, 0.1, 0.25, 1); cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Hover / focus | Navigation links and underline | Colour shift, underline scaleX | 180ms | ease | Rendered capture |
| Hover / focus | Primary pill buttons | Background, border, and text colour change; arrow moves 3px | 190ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture and stylesheet |
| Hover / focus | Colour gallery panels | Grid columns expand and contract | 640ms | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Hover / focus | Colour gallery imagery and labels | Opacity and slight scale settle | 330ms | ease | Stylesheet |
| Scroll into view | Process line | Horizontal rule draws scaleX 0 to 1 | 1650ms desktop; 780ms in the narrower layout | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Scroll into view | Process cards | Fade and rise, staggered by step | 540ms | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Scroll into view | Process nodes and connectors | Node fade/scale; connector draw | 180ms; 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Scroll into view | Process card copy | Fade and rise after the card | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Tab change | Facility capability panel | Clip reveal of the panel | 390ms | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| Tab change | Facility panel content | Fade and settle | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Hover / focus | Platform outcome rows and phrase chips | Border, background, and colour change | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture and stylesheet |
| Menu toggle | Mobile menu icon lines | Lines move and rotate into an X | 180ms | ease | Stylesheet |
| Ambient hero film | Background media | Slow drift or morph | not recorded | not recorded | Not observed as a timed animation |
| Scroll | Parallax on section media | Any parallax travel | not recorded | not recorded | Not observed |

## Responsive
Use measured breakpoints as guides: below about 1200px, tighten section padding and headline scale; below about 1100px, reorder stacked blocks so navigation, hero, thesis, programme, colour, facility, team, and partnership keep a single-column reading order; below about 900px, hide inline navigation links and show the menu button; below about 810px, reduce button text to about 15px, stack the colour gallery, and turn the process line vertical; below about 768px, make the navigation shell full-width at the top, keep the hero headline around `clamp(66px, 18vw, 88px)`, and let tab lists wrap or scroll horizontally without clipping labels. No horizontal scrolling at 390px width; placeholder media keep their aspect ratios and labels remain readable.

## What does not exist
There is no pricing, product shop, cart, account area, search field, blog index, newsletter form, chat widget, testimonial carousel, or embedded map on this page. There are no real investor logos, real staff portraits, real facility photographs, or external social feeds; every such element is a labelled fictional placeholder. Do not add sections beyond those specified.

## Build
Build one page with a floating header, main sections in the order above, and a footer. Use CSS custom properties for the seven colours, fluid `clamp()` type, grid for the gallery and platform rows, and an `IntersectionObserver` to add a visible class to process and section blocks once. Gallery panels respond to hover on pointer devices and to click or keyboard focus everywhere. Tabs use proper tab semantics with arrow-key support. Placeholder boxes include a visible label such as “Placeholder — macro leaf, crimson” and an `aria-label` describing the intended media.

## Verify
Check at desktop and 390px mobile widths: navigation collapses correctly, hero type never overlaps the call to action, the colour gallery expands without layout jumps outside its container, tabs switch with mouse and keyboard, the process sequence reveals once, reduced-motion shows everything immediately, focus rings are visible on cream and on deep green, and no horizontal scrollbar appears. Confirm only the seven listed hex colours are used, all contact links use `.example`, and every media area is a labelled placeholder.
