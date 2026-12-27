---
title: Terra & Tread
sourceUrl: https://ceragres.ca/
siteType: E-commerce
author: tole
tags: tile, stone, interiors, projects, showroom
---
# Terra & Tread

## Role
You are a senior front-end engineer rebuilding a single-page marketing and catalogue homepage for a fictional tile, stone and bathroom-fixture company. Build it as one self-contained page with semantic HTML, modern CSS and a small amount of vanilla JavaScript. No framework is required; if you use one, the rendered result, timing and responsive behaviour below are what matter, not the tooling.

## Goal
Recreate the experience of a calm, gallery-like materials house: a thin announcement bar, a light fixed-feeling header with a mega-menu, an oversized editorial hero headline over a full-bleed interior photograph, a short manifesto paragraph, a grid of four project cards with hover-revealed details, a six-category "our offer" index, and a dark, information-dense footer with a newsletter form. The page should feel architectural and quiet — mostly black, off-white and warm stone tones, huge type, generous white space, and slow, confident easing on every reveal. All brand names, project names, people, places, prices and copy in this specification are invented; use them as written and do not substitute real-world brands.

## Rules
- Use only the invented content in this specification. Every link is a placeholder anchor or a `.example` address (for example `hello@terraandtread.example`); never link to a real company.
- Every photograph is a labelled placeholder box: a solid warm-grey or stone-toned rectangle with a small centred caption such as `[Photo: sunlit terracotta-tiled kitchen]`. Do not hotlink stock imagery and do not leave broken image icons.
- Do not build any cookie, consent, privacy or tracking banner, modal or bar of any kind, even as a decorative element.
- Colours: use only the measured hex values listed in §1. Do not invent additional hex values; for anything not covered, describe it in words (for example "a translucent black overlay") and derive it from the listed black with opacity.
- Type: describe and implement type by character only — a neutral grotesque sans for display and body, a mono for small labels. Do not name or load any proprietary typeface; system or freely available equivalents with the same character are correct.
- Motion durations and easings are specified in milliseconds in §8A and are measured values. Implement them as written; do not round them into generic values and do not add extra decorative animation that is not listed. Anything marked "not recorded" must be left unanimated or given the closest listed transition, never an invented timing presented as measured.
- Respect `prefers-reduced-motion`: disable the clip-path hero reveals, card image scaling and menu sliding, and show all content in its final state.
- The page must work with JavaScript disabled for reading: headline, manifesto, project names, categories and footer text are present in the initial HTML, not injected after load.
- Keyboard access is mandatory: the mega-menu opens on focus as well as hover/click, focus is visible, the mobile menu traps no focus and closes with Escape, and project-card details are reachable without a pointer.

# Replica Specification

## §1 Palette and type
Measured palette (seven values maximum, all measured from the homepage's own styles):
- `#000` — primary ink: headlines, body text on light ground, the dark footer ground, icon strokes.
- `#fafafa` — the off-white page ground and light text on dark sections.
- `#fff` — pure white, used sparingly for card surfaces and text over photography.
- `#f6f5f2` — warm stone tint for alternating section bands and placeholder boxes.
- `#bc5a32` — fired-clay terracotta accent: the featured collection label, small rules, hover underlines. Use it as an accent only, never as a large ground.
- `#839e16` — muted olive, reserved for tiny status or sustainability markers; if in doubt, omit it rather than spreading it around.
- `#c00000` — deep signal red, reserved for form error text only.

Everything else is black or off-white at reduced opacity: hairline borders are black at roughly 10–20% opacity, secondary text is black at roughly 60% opacity, image scrims are black gradients, and the header over the hero uses off-white text. Do not introduce blue, purple or saturated secondary hues.

Type character:
- Display and body: a neutral, slightly condensed grotesque sans-serif with tight letter-spacing at large sizes, regular and medium weights doing most of the work, bold used rarely. Headlines are sentence case, never all-caps, with line-height close to 1.0.
- Labels and metadata: a plain monospace at small sizes for eyebrows, years, cities and category indices, often uppercase with modest letter-spacing.
- Measured size scale (root-relative, from the homepage styles): 1.2rem, 1.3rem, 1.4rem, 1.6rem, 1.8rem, 2rem, 2.4rem, 3.2rem and 5.3rem are the recurring steps; body copy sits around 1.6rem–1.8rem, card titles around 2.4rem, section headings around 3.2rem–5.3rem. The hero headline is fluid: a clamp that grows from roughly 4.6rem on small screens to a very large display size (measured up to a 26rem ceiling in one clamp expression, with a second measured clamp of 4.8rem to 22rem) — in practice, size it so the two-to-three-word headline spans most of the viewport width on desktop and wraps to two or three lines on mobile. A secondary fluid heading clamp of 4.2rem to 7.5rem is also measured; use it for the "Our offer" heading.
- Radii are restrained: most surfaces are square-cornered. Measured radii are small (around 8px on inputs and small cards) or fully round (999px pills and circular icon buttons). Do not round the large photographic cards; their corners stay square.
- Layout rhythm: a wide container with side padding that grows at large breakpoints, section vertical padding in the 8rem–14rem range on desktop, and hairline rules separating the offer index rows.

## §2 Announcement bar
A thin bar, roughly 36px tall, sits above the header across the full width. On desktop it is a three-column grid: left, a small mono link "Samples"; centre, a short notice in small sans text, "Orders placed 23 Dec – 3 Jan are prepared from 5 Jan — thank you for your patience"; right, a small icon button (a close or expand glyph in a circle). The bar's ground is the warm stone tint `#f6f5f2` with black text, or black with off-white text — pick the light version so the header below can start transparent over the hero. On mobile the left link disappears and the centred notice truncates gracefully with an ellipsis rather than wrapping to two lines. The bar is static content; its dismissal behaviour is not recorded, so either omit the close button or make it hide the bar instantly with no animation.

## §3 Header and mega-menu
The header overlays the top of the hero. Left: the wordmark "Terra & Tread" in medium grotesque, roughly 2rem. Centre-left navigation (desktop): "Products", "Trade programme", "Projects", "Commercial". Right: a search icon, an account icon, a samples/cart icon with a small count badge reading "0", and a pill-shaped "Contact us" button. In its initial state over the hero photograph the header text and icons are off-white; once the visitor scrolls past the hero it settles onto the off-white ground with black text and a hairline bottom border. The colour change itself uses the standard 460ms transition described in §8A; the exact scroll threshold is not recorded, so switch when the hero's bottom edge passes under the header.

"Products" opens a full-width mega-menu panel on hover, focus or click. The panel is off-white, divided into columns with mono uppercase headings:
- Tiles: All tiles, Ceramic, Porcelain, Mosaic, Natural stone, Terracotta.
- Countertops: All countertops, Quartz, Porcelain slabs, Natural stone.
- Fine plumbing: Kitchen, Bathroom.
- Installation products: a single link of the same name, plus "Contact us".
Each column link is plain black text with a terracotta underline that sweeps in on hover (see §8A). A second, simpler menu row exists for the main sections — Tiles, Countertops, Facades, Pools, Our experts, Contact us — used inside the mobile drawer and as a secondary strip; keep the same labels so the information architecture reads consistently. The panel opens by fading and sliding a short distance; measured menu-related transitions cluster at 400ms–460ms with the house easing `cubic-bezier(0.54, 0, 0.06, 0.87)`, and a 50ms delay is measured on one transform variant — use 460ms with that easing and no delay for the panel, which sits inside the measured family. Closing reverses the same transition. Do not add a backdrop blur unless it is subtle; a plain translucent black scrim behind the panel is acceptable.

Mobile header (below roughly 961px): wordmark left, then search, account and cart icons and a burger button on the right. The burger opens a full-screen off-white drawer containing the main menu (Tiles, Countertops, Facades, Pools, Our experts, Contact us), the product columns stacked as accordions with "Back" affordances for sub-levels, and a "Contact us" pill at the bottom. The drawer slides in from the side; its inner content colour transition is measured at 400ms with a 500ms delay and easing `cubic-bezier(0.4, 0.64, 0.68, 1)` in the rendered capture, so sequence the drawer as: panel slides (duration not recorded — use 400ms, the measured family value), then inner text settles with that 400ms/500ms-delay colour transition. The mobile logo itself animates width and height at 400ms with the same easing when the drawer state changes; reproduce a subtle size shift rather than a jump.

## §4 Hero
The hero is a full-viewport-height photographic panel: `[Photo: calm stone-tiled living space, morning light, low furniture]`, object-cover, with a soft black gradient scrim rising from the bottom so off-white type stays legible. Bottom-left, the headline in huge grotesque, off-white, sentence case, two or three lines: "Bringing your ideas to life". Above or beside the headline sits a small featured-collection card: a square thumbnail placeholder `[Photo: handmade terracotta tile stack]`, a label "The Kiln Collection" in medium sans, and a circular arrow button. The card is roughly 240px square on desktop (a measured 60-unit square wrapper) and shrinks on mobile; its label is centred when the thumbnail is present. The card is a link; on hover the thumbnail scales very slightly and the arrow nudges diagonally.

Hero entrance choreography is the signature motion and is measured in the rendered capture: the photographic layers and headline masks reveal with clip-path transitions of 1200ms, easing `cubic-bezier(0.22, 1, 0.36, 1)`, staggered with delays of 0ms, 200ms and 400ms across three layers. The featured card follows: its image wrapper clip-path runs 500ms with a 200ms delay and the same easing, its opacity runs 600ms with a 200ms delay (ease-out on the wrapper, the same cubic-bezier on the label and arrow), and the label and arrow transform/opacity run 600ms with a 200ms delay. Implement the hero so that on load the photograph unmasks first, the headline lines unmask second and third, and the collection card settles last. If JavaScript is unavailable, everything is simply visible. A small scroll cue may sit bottom-right; its animation is not recorded, so keep it static or omit it.

## §5 Manifesto
Directly below the hero, on the off-white ground, a two-part manifesto block. Left, a mono eyebrow "Since 1994" and a short paragraph in 1.8rem–2.4rem grotesque, maximum width around 60ch: "Since 1994, Terra & Tread has helped shape spaces built to last, where design, material and craft meet. From first sketch to final grout line, we accompany every project with care, rigour and intention — creating places that are beautiful, durable and full of meaning." Right or below, two text links with arrow glyphs: "About us" and "Our projects", each with the sweeping underline on hover. The paragraph fades up on scroll into view; a fade-up keyframe family is measured in the styles at 800ms with `cubic-bezier(0.16, 1, 0.3, 1)` and a plain fade at 1200ms ease-out, so use the 800ms fade-up for this block and reserve the 1200ms fade for large imagery. Trigger once, when roughly a fifth of the block is visible; do not re-hide it on scroll up.

## §6 Projects
Section heading row: "Our projects" in the 3.2rem–5.3rem range, left-aligned, with a "See all" text link at the right edge of the container. Below, a grid of four project cards: two columns on desktop with a generous gutter, one column on mobile. Each card is a large square-ish photographic placeholder with an information layer that is hidden (opacity 0) until hover or focus, when it fades in over a black scrim. The information layer contains, top row, a mono category label and year; then the project title in 2.4rem grotesque; then the city in mono; and a circular arrow icon at a corner. The four invented projects are:
1. Residential — 2025 — Northfield — "The Alder Street Residence" — `[Photo: pale porcelain bathroom with oak vanity]`.
2. Commercial — 2024 — Portside — "Portside Aquatic Centre" — `[Photo: mosaic-tiled indoor pool hall]`.
3. Commercial — 2014 — Northfield — "Harbourline Transit Depot" — `[Photo: stone-clad transport hall interior]`.
4. Commercial — 2024 — Westmere — "The Westmere Galleria" — `[Photo: terrazzo mall atrium with skylights]`.
On touch devices, where hover does not exist, show the title and city permanently in a bar beneath each photograph instead of hiding them. Card image hover scaling is part of the measured family (a group-hover scale to 105% is present in the styles); apply `transform: scale(1.05)` to the placeholder's inner layer on hover with a 460ms house-easing transition, clipped by the card's square corners. The info-layer fade uses the measured 400ms opacity transition with `cubic-bezier(0.54, 0, 0.06, 0.87)`. Below the grid, a centred pill button "See all projects" in black with off-white text; on hover it inverts to off-white with black text and a black border, colours transitioning at 460ms.

## §7 Our offer
A full-width section, optionally on the warm stone tint `#f6f5f2`, headed "Our offer" in the fluid 4.2rem–7.5rem clamp. Beneath it, six category rows presented as a large index list, each row a full-width link with a mono index number (01–06), the category name in 3.2rem–5.3rem grotesque, and a circular arrow at the right:
01 Tiles, 02 Countertops, 03 Fine plumbing, 04 Installation products, 05 Facades, 06 Pools.
Rows are separated by hairline black borders. On hover, the row's padding shifts slightly (a padding transition at 400ms with the house easing is measured), the category name translates a short distance right, and the arrow circle fills black with an off-white glyph. On desktop, hovering a row may also reveal a floating thumbnail placeholder near the cursor; that behaviour is not recorded in the capture, so treat it as optional and, if implemented, fade it at 400ms. On mobile the rows simply stack with smaller type and the arrow stays visible. Below the index, a quiet utility row of four text links: "Our addresses", "Stone workshop", "Trade programme", "About". 

## §8 Footer and newsletter
The footer is black with off-white text. Top area, two columns on desktop: left, a heading "Questions about our products and services?" with a pill button "Contact us" (off-white ground, black text); right, a newsletter block headed "Receive our news" with a small form: a "I am" radio pair ("Individual" / "Professional"), an email input with placeholder "Email", a consent checkbox with the label "By ticking this box you accept our privacy policy." (plain text only — this is a form label, not a banner), and a pill submit button "Subscribe". The email field validates on submit: an empty or malformed address shows error text in `#c00000` beneath the field and moves focus to it; a valid address replaces the form with a short thank-you line, "Thank you — please check your inbox to confirm." Do not actually transmit anything; the form is a front-end demonstration with `action` pointing at a `.example` address or handled entirely in script. Input focus rings use the off-white colour on the dark ground; measured focus-ring styling exists in the styles, so keep focus clearly visible rather than removing outlines.
Middle footer: columns of links — Products (Tiles, Countertops, Fine plumbing, Installation products), Company (About, Careers, Trade programme, Our addresses), Help (Contact us, Samples, Delivery, Returns) — all placeholder anchors. Bottom row: "Privacy", "Cookies", "Terms of sale" as plain text links, the line "© Terra & Tread 2026", and a language toggle showing "En" with a counterpart "Fr" as inert text. A very large wordmark may close the footer, set in off-white at low opacity, cropped by the footer's bottom edge; if used, keep it decorative and aria-hidden. Footer link hovers use the 460ms colour transition to full off-white from a dimmed state.

## §8A Motion Table
Trust order used here: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the behaviour was not observed and no value is claimed.

| Element / trigger | Property | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|
| Hero photographic layers, on load | clip-path | 1200ms | 0ms / 200ms / 400ms stagger | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture, both viewports |
| Featured collection card image wrapper, on load | clip-path | 500ms | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Featured collection card image wrapper, on load | opacity | 600ms | 200ms | ease-out | rendered capture |
| Featured card label and arrow, on load | transform, opacity, clip-path | 600ms / 600ms / 500ms | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Placeholder / skeleton spans, on load and scroll | opacity | 400ms | 0ms | cubic-bezier(0.54, 0, 0.06, 0.87) | rendered capture (most frequent event) |
| Photographs fading in when loaded | opacity | 500ms | 0ms | cubic-bezier(0.54, 0, 0.06, 0.87) | rendered capture |
| First hero image load fade | opacity | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered capture |
| Icon strokes and fills (arrows, circles), hover/state | stroke, fill | 400ms | 0ms desktop; 500ms in the mobile capture | ease-out desktop; cubic-bezier(0.4, 0.64, 0.68, 1) mobile | rendered capture |
| Hover-state link layer | visibility | 200ms | 0ms | cubic-bezier(0, 0, 0.2, 1) | rendered capture |
| Mobile drawer inner content | color | 400ms | 500ms | cubic-bezier(0.4, 0.64, 0.68, 1) | rendered capture, mobile |
| Mobile logo on drawer state change | width, height | 400ms | 0ms | cubic-bezier(0.4, 0.64, 0.68, 1) | rendered capture, mobile |
| General transform / colour hovers (buttons, links, header state) | transform, color, background-color | 460ms | 0ms (one measured variant delays transform by 50ms) | cubic-bezier(0.54, 0, 0.06, 0.87) | measured stylesheet |
| Border-colour and small opacity hovers | border-color, opacity | 200ms | 0ms | cubic-bezier(0.54, 0, 0.06, 0.87) | measured stylesheet |
| Offer-row padding shift on hover | padding | 400ms | 0ms | cubic-bezier(0.54, 0, 0.06, 0.87) | measured stylesheet |
| Underline sweep on text links | transform (scale-x) | 460ms family value | 0ms | cubic-bezier(0.54, 0, 0.06, 0.87) | measured stylesheet family; exact underline timing not separately recorded |
| Manifesto / section fade-up on scroll | opacity, transform | 800ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | measured keyframes |
| Large image fade-in | opacity | 1200ms | 0ms | ease-out | measured keyframes |
| Small pop-in (badges, tooltips) | transform, opacity | 300ms | 0ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | measured keyframes |
| Carousel slide change, if a carousel is added | transform | 300ms (script speed literal) | not recorded | not recorded | script literal only; no carousel motion was rendered on the homepage |
| Announcement bar dismissal | — | not recorded | not recorded | not recorded | not observed |
| Scroll cue, parallax, marquee | — | not recorded | not recorded | not recorded | not observed; do not invent |

Notes: the house easing `cubic-bezier(0.54, 0, 0.06, 0.87)` dominates the stylesheet (the single most frequent easing) and the rendered capture agrees with it for opacity work. The second easing family, `cubic-bezier(0.22, 1, 0.36, 1)`, governs the hero reveals. Spinner/loader rotations exist in the styles (1000ms linear) but are loading artifacts, not page design; do not reproduce a branded loader. No infinite decorative animation was rendered on the homepage.

## Responsive
Measured breakpoints cluster at 321px, 641px, 961px, 1025px, 1281px, 1441px, 1681px and 1921px, with hover-capability queries separating pointer styles. Use them as follows:
- Below 641px (phones, verified at 390×844 in the rendered capture): single column everywhere; hero headline wraps to three lines; featured card sits below the headline at reduced size; project cards stack with permanent title bars; offer rows shrink to roughly 3.2rem names; footer columns stack, newsletter form full width; header shows wordmark, icons and burger only.
- 641px–960px (small tablets): project grid may go two columns with tighter gutters; manifesto paragraph widens; header still uses the burger drawer.
- 961px and above: desktop header with inline navigation and mega-menu; two-column project grid; offer index at full size; footer splits into columns.
- 1281px and above: container padding grows, hero headline approaches its fluid ceiling, section padding reaches the top of its range.
- Hover-only effects (project info layer, offer-row shift, card image scale) are gated behind a hover-capable media query; touch layouts show the same information statically.
- Page height in the rendered capture was roughly 4547px at 1440×900 and 4728px at 390×844; your build should land in the same neighbourhood, not several screens longer or shorter.
- Orientation queries exist in the styles for landscape phones; at minimum, ensure the hero headline and featured card never overlap in short landscape viewports by allowing the hero to grow beyond 100vh.

## What does not exist
- No cookie, consent or privacy banner, bar, modal or settings dialog anywhere on the page.
- No prices, product grid, add-to-cart flow or checkout on this homepage; commerce is represented only by the cart/samples icon with a "0" badge and category links.
- No video hero, autoplay media, marquee, testimonial carousel, logo wall, statistics counters or blog/news section on the homepage.
- No chat widget, pop-up newsletter modal, exit-intent overlay or sticky bottom call-to-action bar.
- No dark-mode toggle; the black footer is a fixed design choice, not a theme.
- No search results page behaviour is specified; the search icon is presentational or opens a simple input whose results are out of scope.
- No real brand, real project, real city-as-project-name, real person or real contact detail appears anywhere; every name above is invented.

## Build
Build one page with the sections in order: announcement bar, header with mega-menu and mobile drawer, hero with featured collection card, manifesto, projects, offer index, footer with newsletter form. Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` (the hero headline), `h2` for "Our projects", "Our offer" and the footer headings, and `h3` for project titles and offer categories. Placeholder photographs are `figure` elements with the caption text visible and an `aria-label` describing the intended image; give each a stone-toned ground from the palette so the layout reads correctly before any real imagery exists. Implement the mega-menu and drawer with buttons that toggle `aria-expanded`, close on Escape and on outside click, and return focus to the trigger. Implement scroll reveals with an intersection observer that adds a class once; elements start visible in the no-script case and are only given their pre-reveal state by script, so content is never trapped invisible. Keep all timing values in CSS custom properties named by role (for example `--dur-hero: 1200ms`) so the motion table can be audited against the code. Total custom CSS should stay lean; the design is typography and spacing, not effects.

## Verify
- Load at 1440×900 and 390×844: announcement bar, header, hero headline and featured card are visible without overlap; the headline spans most of the desktop width and wraps cleanly on mobile.
- Hero entrance plays once on load: three clip-path layers at 1200ms with 0/200/400ms stagger, then the featured card at 500–600ms with a 200ms delay; with reduced motion enabled, everything is simply present.
- Hover and keyboard-focus every nav item: the mega-menu opens, links show the terracotta underline sweep, Escape closes the panel and focus returns to the trigger.
- Hover and focus each project card: info layer fades in at 400ms, image scales to 105% at 460ms; on a touch viewport the title and city are visible without interaction.
- Hover each offer row: padding/name shift and arrow fill animate at 400ms; rows remain fully clickable.
- Submit the newsletter form empty, with a malformed address, and with a valid `.example` address: error text appears in the measured red with focus moved to the field, then the thank-you line replaces the form; nothing is transmitted to a real address.
- Check the palette: only the seven listed hex values appear in the stylesheet; search the code for any other hex and remove it.
- Check the copy: no real brand, project, person or place name appears; every email and link uses a placeholder anchor or a `.example` address.
- Confirm no cookie/consent element exists in the DOM, and that the page reads correctly with JavaScript disabled.
