---
title: Offscript Collective — Six Studios, One Seamless Team
sourceUrl: https://untold.site/en
siteType: Agency & Studio
author: tole
tags: agency, ecosystem, editorial, motion, multilingual
---

# Offscript Collective — Six Studios, One Seamless Team

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional communications ecosystem. The fictional client is "Offscript Collective", a network of six specialist studios that work as one team across seven cities. Every name, person, client, number, and sentence in this specification is invented for the build; do not substitute any real agency, brand, city list, or slogan.

## Goal

Recreate the feeling of a confident, editorial, type-led agency homepage: an off-white canvas, near-black ink, one hot orange accent, oversized grotesque headlines broken across lines with parenthetical asides, blinking text cursors, a slow film-grain shimmer, floating brand orbs, a client wall, a six-studio ecosystem section, a playful "click to uncover" statistics game, and a giant closing call to action above a numbered index footer. The page must feel alive through measured motion, not decoration: reveals on scroll, hover states that swap colour and slide arrows, a full-screen menu, and a language switcher.

## Rules

- Build one self-contained page (semantic HTML, one style block, one script block) unless the host framework dictates otherwise; no external images, fonts, or libraries are required.
- All media are labelled placeholder boxes: a bordered rectangle with a centred caption such as "Placeholder — hero portrait, warm studio light". Never hotlink stock photography.
- Links use fictional destinations on the `.example` domain (for example `https://offscript.example/work`) and email uses `hello@offscript.example`. Never use a real domain.
- Do not add any cookie banner, consent dialog, newsletter popup, chat widget, or age gate. None of those exist in this design.
- Motion timings in §8A are measured values; reproduce them as written. Anything marked "not recorded" must be implemented with a tasteful default and must not be presented as measured.
- Keep the palette to the seven measured colours in §1. Tints must be opacity variants of those colours, not new hues.
- Type is described by character only. Use a neutral grotesque sans stack for headlines and body, and a geometric sans for small labels if available; do not embed proprietary font files.
- Accessibility: visible focus rings in the orange accent, `prefers-reduced-motion` disables grain, blinking cursors, floating orbs, and scroll reveals (content simply appears), all interactive elements are real buttons or links, and the menu is operable by keyboard with Escape to close.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly):

- Paper: `#FCFCF4` — the warm off-white page background and light text on dark sections.
- Ink: `#232428` — primary text, dark section background, hairlines at low opacity.
- Signal orange: `#FF5623` — accent for cursors, arrows, hover fills, active states, and the closing call to action.
- Cornflower: `#5C88EE` — one of the six studio identity colours.
- Marigold: `#FFBF33` — a second studio identity colour, used sparingly.
- Leaf: `#67C56B` — a third studio identity colour.
- Sand: `#EBD2AB` — warm neutral for placeholder fills and soft panels.

Derived usage: hairlines are ink at 10–20% opacity on paper and paper at 15% opacity on ink; muted text is ink at 60% opacity. No other hex values may appear.

Type character:

- Display: a tight, neutral grotesque sans, weight 400–500, letter-spacing slightly negative at large sizes, line-height 0.95–1.05. Headlines are sentence case, never all-caps, and rely on size contrast rather than weight.
- Body: the same grotesque at 16–20px, line-height 1.45, max measure about 62 characters.
- Labels and eyebrows: small geometric sans or grotesque, 11–13px, uppercase, letter-spacing 0.08em, often wrapped in parentheses, e.g. `( ABOUT )`, `( 01 )`.
- Numerals in statistics are display-size grotesque with tabular alignment where possible.
- A blinking block cursor (a 1px–3px vertical bar in orange or ink) follows several headlines, like a text editor waiting for the next word.

Layout system: a 12-column fluid grid with generous side margins (about 4vw on desktop, 20px on mobile), section padding of roughly 12vh vertical, hairline rules separating major sections, and frequent asymmetric placement — headlines start at column 1 or 2 and run wide, supporting copy sits in a narrow column on the right.

## §2 Header and full-screen menu

A fixed header, transparent over the hero, containing: left, a compact wordmark "offscript*" with the asterisk in orange; centre (desktop only), three text links — Work, About, Contact; right, a language switcher showing `( EN )` with ES and PT revealed beneath it on hover or focus, plus a burger button (two horizontal lines, the lower one shorter) at the far right.

Behaviour: the header gains a paper background with a hairline bottom border after the visitor scrolls past the hero. The language switcher is a button that expands a small stacked list (EN active in orange, ES, PT); choosing a language only changes the active label in this build. The burger opens a full-screen ink-coloured menu: oversized numbered links — 01 Index, 02 About, 03 Work, 04 Team, 05 Contact, 06 Careers — each row separated by a hairline, numbers in orange parentheses, link text in paper at display size, sliding slightly right and turning orange on hover. The menu footer holds the language switcher, two social links labelled LinkedIn and Instagram, and the email address. Closing returns focus to the burger.

## §3 Hero — "we write the offscript lines"

The hero fills the first viewport. Small eyebrow row at top: `( COMMUNICATION ECOSYSTEM )` left, `( SEVEN CITIES )` right. The headline occupies most of the width in three stacked lines with staggered indentation:

Line one, indented: "we (ABOUT) write"
Line two: "the offscript ( (WORK WORK WORK) )"
Line three: "lines" followed by a blinking orange cursor.

Parenthetical words are set at roughly one third of the headline size, vertically centred against the big words, in ink at 60% opacity, so the headline reads as an annotated draft. Behind and between the lines, three to five small portrait placeholder boxes (aspect ratio about 87/107 on mobile, 222/270 on desktop) sit at slight rotations, partially hidden behind the type, revealing with a clip-path wipe on load. A rotating circular badge (text on a circle reading "SCROLL TO DISCOVER • SCROLL TO DISCOVER •" around a downward arrow) sits at the lower right, spinning slowly. Bottom row: "Explore our ecosystem" as an underlined link with an arrow, and a hairline rule.

On load, headline lines rise and fade in sequence, placeholders wipe open, and the badge fades in last. Exact entrance choreography beyond the measured durations in §8A is not recorded; keep it under about 1.2 seconds total.

## §4 Marquee strip and intro statement

Directly under the hero, a full-width strip separated by hairlines contains a slow horizontal marquee of the six studio names separated by asterisks: "Northlight * Fieldnotes * Paperplane * Loudspeaker * Cartwheel * Daydream *", repeating seamlessly. Hovering pauses the marquee. Its exact loop duration is not recorded; choose a calm pace (around 30 seconds per loop) and label it as a default in code comments only, not in visible copy.

Below, a large statement paragraph at display size, about 60% width: "Good lines need brave clients." followed by smaller body copy: "We are six specialist studios sharing one roof, one calendar, and one stubborn belief — the most interesting sentence in the room is usually the one nobody has said out loud yet." A text link "Meet our clients" with an arrow sits under the paragraph.

## §5 Client wall

Eyebrow `( CLIENTS )` and a heading "lines that ( 1 ) travel" where the parenthetical numeral is small and orange. Beneath, a grid of twelve client name placeholders: each cell is a hairline-bordered rectangle containing a fictional wordmark in grotesque type — for example "Bravura Bank", "Kite & Co", "Marmalade", "Polder", "Sundae Airlines", "Tinker Toys", "Velvet Radio", "Westbrook", "Yonder", "Zebra Post", "Alto Coffee", "Fable Hotels". Cells are equal height; on hover a cell fills with ink and the wordmark turns paper, or fills orange with ink text, alternating by column. A caption under the grid reads "…and many more." The grid is four columns on desktop, three on tablet, two on mobile.

## §6 Six studios, one team

Dark ink section, paper text. Eyebrow `( THE ECOSYSTEM )`. Heading: "SIX specialist studios. One seamless team." with "SIX" in orange. Six large rows, one per studio, each row a hairline-separated band containing: index `( 01 )`, studio name at display size, a one-line discipline description, and a coloured dot in that studio's identity colour (orange, cornflower, marigold, leaf, sand, paper). The fictional studios:

1. Northlight — Brand strategy and identity.
2. Fieldnotes — Research, insight, and listening posts.
3. Paperplane — Advertising and campaign ideas.
4. Loudspeaker — Social, creators, and community.
5. Cartwheel — Experiential, events, and stunts.
6. Daydream — Film, animation, and sound.

Hovering a row fills it with the studio colour, turns text ink, and reveals a right-pointing arrow plus a small placeholder thumbnail on the right edge. On touch devices the first tap applies the filled state. Rows reveal on scroll with a rising fade.

Floating orbs: six soft circular gradient blobs in the studio colours drift slowly behind this section (and faintly behind the hero), each on its own long ease-in-out loop between 10 and 15 seconds, translating a few dozen pixels and returning. They are decorative, pointer-events none, and hidden under reduced motion.

## §7 Cities and scale

Back on paper. A row of seven city names, each preceded by an asterisk and followed by a hairline: "* Port Alba * San Verano * Ciudad Loma * Rio Claro * Nova Praia * Bahía Serena * Monte Alto". Hovering a city shows a small placeholder photo card above the name. Below, a two-column block: left, a display-size figure "640+" with caption "professionals across seven cities"; right, body copy: "With 640+ professionals in Port Alba, San Verano, Ciudad Loma, Rio Claro, Nova Praia, Bahía Serena, and Monte Alto, we combine local knowledge with a general vision. Our diversity of perspectives, cultures, and talents fuels borderless collaboration — bringing hyper-local insight and cross-market fluency to every project." All city names and figures are fictional.

## §8 Click-to-uncover statistics game

A playful interactive section. Heading: "Ready when you are" with subline "Click to uncover more!" and a blinking cursor. A large dashed-border stage area contains a stack of face-down cards; each click (or Enter/Space when focused) flips the next card to reveal a humorous statistic, with a counter showing progress such as `3 / 12`. The twelve fictional statistics:

1. "1 coffee machine that retired from overworking."
2. "29 decks built in less than 24 hours (because creativity is also an extreme sport)."
3. "2,387 brilliant concepts that never saw the light (but one day they will… or maybe not)."
4. "457 'I have a crazy thought but' moments that turned into hits."
5. "20 pizza boxes per brainstorming night, every slice worth it."
6. "1,200 ideas that didn't see the light so the best ones could shine."
7. "56 cups of coffee per project, powered by dreams, not just caffeine."
8. "18,342 chat messages and not one emoji wasted."
9. "986 'You are on mute' comments in calls."
10. "34 'quick meetings' that turned into big breakthroughs."
11. "89 'just a thought…' moments that changed everything."
12. "743 versions of 'almost perfect.' One that was."

Cards flip with a measured 300ms ease-in-out rotation; newly revealed text fades and rises over 500ms. After the last card, show "Keep scrolling!" and a reset button. The stage must be fully keyboard accessible and announce each statistic politely to screen readers.

## §9 Manifesto and closing call to action

A centred manifesto block with generous whitespace: small eyebrow `( OUR BELIEF )`, then display text: "We believe the real disruption happens when two people sit down and talk" with "talk" in orange and a blinking cursor after it. A circular arrow badge (arrow inside a ring, gently bobbing on a 3-second loop) sits below.

Then the closing call to action on ink: eyebrow "( NEXT PROJECT )", giant two-line headline "let's write your / next offscript line", the second line in orange, followed by a pill button "Start a conversation" linking to `mailto:hello@offscript.example`, and the email address printed beside it. Hovering the button fills it orange and slides its arrow.

## §10 Footer index

Footer on ink, continuing from the call to action, separated by a hairline. Left: the wordmark and a short line "Six studios. One seamless team." Centre: the numbered index list — 01 ( Index ), 02 ( About ), 03 ( Work ), 04 ( Team ), 05 ( Contact ), 06 ( Careers ) — each a link to the matching `.example` path. Right: language switcher `( EN ) ES PT`, "Follow us" with LinkedIn and Instagram text links, and small print: "Privacy Policy · Terms and Conditions · © 2026 Offscript Collective (fictional)". A giant cropped wordmark "offscript*" spans the very bottom at display size, paper at 12% opacity, partially cut off by the viewport edge.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; anything else is marked not recorded.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Blinking headline cursors (loop) | opacity steps on/off at midpoint | 1000ms | linear, steps(1, start) at 50% | rendered, both viewports |
| Typewriter cursor (loop) | blink | 1000ms | linear | rendered |
| Film-grain overlay (loop) | stepped background shift, 6 steps | 2000ms | steps(6) | rendered + stylesheet |
| Circular scroll badge (loop) | continuous rotation | 10000ms | linear | rendered + stylesheet |
| Circular arrow badge (loop) | gentle vertical bob | 3000ms | cubic-bezier(0.64, 0.1, 0, 1) | rendered + stylesheet |
| Six floating studio orbs (loops) | slow drift and return | 10000 / 11000 / 12000 / 13000 / 14000 / 15000ms | ease-in-out | rendered + stylesheet |
| Hero placeholders on load | clip-path wipe + fade, staggered | 700ms | cubic-bezier(0.77, 0, 0.175, 1) | rendered |
| Scroll-reveal blocks (headings, rows, cards) | opacity + translateY rise | 500–700ms | cubic-bezier(0.77, 0, 0.175, 1) | rendered |
| Menu / panel slides | transform + visibility | 500ms | cubic-bezier(0.77, 0, 0.175, 1) | rendered + stylesheet |
| Language switcher expand | opacity + transform | 300ms | ease-in-out | rendered |
| Link and button hovers | colour, fill, border-colour swap | 300ms | ease-in-out | rendered |
| Client cell hover fill | background-color + colour | 300ms | ease | rendered |
| Studio row hover | background fill, arrow reveal | 300–500ms | ease / ease-in-out | rendered |
| Image placeholder hover zoom | transform scale | 500ms | cubic-bezier(0.77, 0, 0.175, 1) | stylesheet |
| Clip-path image reveals on scroll | clip-path inset wipe | 800–1000ms | cubic-bezier(0.18, 0.78, 0, 1) | rendered + stylesheet |
| Statistics card flip | rotateY flip | 300ms | ease-in-out | stylesheet (card sequence) |
| Statistics text entrance | fade + rise, staggered delays 400–700ms | 500ms | ease-in-out | stylesheet |
| Icon fill on hover | fill colour | 150ms | ease-in-out | stylesheet |
| Small UI transitions (toggles, chips) | all properties | 200ms | ease-in-out | stylesheet |
| Marquee loop | horizontal translate | not recorded | linear (assumed) | unobserved |
| Smooth-scroll inertia | eased page scroll | not recorded | not recorded | script presence only |
| Headline line entrance stagger interval | sequential rise | not recorded | not recorded | unobserved |
| City hover photo card | fade + rise | not recorded | not recorded | unobserved |

Implementation notes: the dominant easing curve is cubic-bezier(0.77, 0, 0.175, 1) for large movements; cubic-bezier(0.18, 0.78, 0, 1) is reserved for clip-path image wipes; small hovers use plain ease or ease-in-out at 200–300ms. Script-driven scroll animation exists in the original (scroll-triggered reveals), but per-element script timings beyond the rendered values above are not recorded, so do not invent them.

## Responsive

- Desktop (1024px and up): full header with centre links, hero placeholders at the larger aspect ratio, client grid four columns, studio rows with hover thumbnails, two-column cities/scale block.
- Tablet (768–1023px): centre header links hidden (burger only), client grid three columns, headline scales down fluidly, studio thumbnails hidden.
- Mobile (below 768px, verified at 390×844): single column, hero headline wraps to four lines with parentheticals shrinking, placeholders smaller and fewer (three), client grid two columns, city list wraps to two per row, statistics stage full width, footer index stacks above the giant wordmark. Page height is long (roughly ten mobile viewports); keep scroll reveals cheap.
- Fluid type: headline size uses clamp() between about 44px and 120px. Breakpoints observed in the stylesheet cluster around 640, 768, 860, and 1024px, with finer desktop steps above 1025px; exact per-component breakpoint behaviour beyond the two captured viewports (1440×900 and 390×844) is not verified.

## What does not exist

- No cookie or consent banner, no newsletter popup, no chat widget, no age gate.
- No real photography, logos, or client marks — placeholders and fictional wordmarks only.
- No pricing, product grid, cart, or checkout; this is an agency marketing page.
- No blog feed, news list, or article cards on the homepage.
- No embedded video player controls; any moving imagery is represented by a labelled placeholder box.
- No dark-mode toggle; the ink sections are part of the design, not a theme.
- No search field, filter bar, or pagination.

## Build

1. Structure the page semantically: header, main with one section per §3–§9, footer. Use heading order h1 (hero) then h2 per section.
2. Define the seven palette colours as CSS custom properties and reference them everywhere; add a grain overlay using an inline SVG noise or repeating radial gradients at low opacity with the 2000ms steps(6) loop.
3. Implement reveals with IntersectionObserver adding a class that transitions opacity/transform over 500–700ms with cubic-bezier(0.77, 0, 0.175, 1); elements start translated 24–40px down.
4. Hero placeholders use clip-path inset wipes at 700ms on load and 800–1000ms on scroll with cubic-bezier(0.18, 0.78, 0, 1).
5. Menu, language switcher, statistics game, and marquee are vanilla script; the marquee duplicates its content once for a seamless loop and pauses on hover/focus.
6. Floating orbs are absolutely positioned radial-gradient circles animated with the six measured loop durations; disable under reduced motion.
7. All links point to `https://offscript.example/...` paths or the fictional email; social links point to `https://offscript.example/linkedin` and `https://offscript.example/instagram`.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the code; no others.
- Motion audit: every duration/easing in §8A marked measured is present verbatim; nothing marked not recorded is described anywhere as measured.
- No real brand, person, client, or city names from any existing agency appear; all copy matches the fictional text above.
- Keyboard pass: menu opens/closes with Escape, language switcher and statistics cards work with Enter/Space, focus rings visible.
- Reduced-motion pass: grain, cursors, orbs, badge rotation, and reveals are static; all content visible without scrolling.
- Responsive pass at 1440×900 and 390×844: no horizontal scroll, headline parentheticals legible, client grid 4/2 columns, footer wordmark cropped as designed.
- Placeholder audit: every media area is a labelled box; no external image or font requests are made.
