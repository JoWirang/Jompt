---
title: Aldous Mercer — Game Translation and Localisation
sourceUrl: https://tradmontero.com/en/
siteType: Portfolio
author: tole
tags: translation, games, portfolio, medieval, editorial
---

# Aldous Mercer — Game Translation and Localisation

## Role

You are a front-end developer building a single-page portfolio website for a fictional game translator and localiser, Aldous Mercer. Build exactly what is described; do not improve, modernise, or add anything. The whole page is styled as an illuminated medieval manuscript crossed with a role-playing character sheet: near-black brown night sections, torn parchment sections, gold rules and diamond ornaments, wax-red seals, engraved illustrations, and game covers presented as collectible cards.

## Goal

Build one long static page, in this order: a fixed top bar with navigation and a language toggle; a full-viewport title screen with a huge name flanked by flourishes, a gold medallion emblem over a ribbon banner, two plaque buttons, a layered skyline silhouette with mist and a small flying dragon, and a "Press ▼ to continue" prompt; a torn-parchment section introducing the translation practice, with a character sheet (class, language combination, specialisation), four stat counters, a traits list, a professions diagram around a portrait, and two specialisation panels for video games and board games; a dark featured-projects section with six flip cards in a staggered mosaic, a hint line, an all-projects plaque, and two counter-scrolling marquee rows of further titles; a torn-parchment quotation section with an engraving of a knight and a dragon; a dark contact section built around a sealed envelope that opens to reveal a letter with the email address, plus three social links; and a footer with the medallion signature, navigation, language toggle, legal links, and credits. The build is static: every motion in §8A is recorded reference behaviour only and is not animated in the build, except where a section explicitly says otherwise. Nothing in the build moves, flips, counts, scrolls by itself, or opens.

## Rules

- Build only what is described in this prompt. Do not add motion, sound, video, or a working action.
- Do not build the hero entrance sequence, the flying dragon, the drifting mist, the ember particles, the counting numbers, the card flips, the marquee scrolling, the envelope opening, the wax-seal movement, or any hover effect. All of those are recorded in §8A only.
- Use the seven hex colours listed in §1 exactly. Use no other hex colour anywhere, in any form.
- Describe type by character only. Do not use named fonts and do not load any font file.
- All names, game titles, studios, publishers, places, dates, and copy in this prompt are fictional. Keep layout, colours, type character, spacing, timings, and section order as described.
- Photographs, game covers, engravings, and illustrations are labelled placeholder boxes only. Do not use any real image address.
- Email addresses and links use the `.example` domain only.
- One static page. Navigation, language, copy, social, and legal controls are visual only and lead nowhere.
- No cookie or consent banner of any kind, anywhere, at any width.

# Replica Specification

## §1 Palette and type

Palette — seven measured hex values only:

- `#120a05` — near-black brown, the night ground of the hero, featured-projects, contact, and footer sections, and the page background
- `#22170e` — dark ink brown, body text on parchment, card backs, and plaque interiors
- `#f4e9cf` — pale parchment, the torn-paper sections, the letter inside the envelope, and light text on dark grounds
- `#c9a24a` — antique gold, rules, borders, diamond ornaments, medallion, and the middle stop of every gold gradient
- `#f0d58a` — pale gold, highlights, the top stop of gold gradients, hover text, and focus outlines
- `#7c5b22` — dark gold, the bottom stop of gold gradients, hairline borders, and small ornament strokes
- `#a12b1f` — wax red, the plaque interiors, the wax seal, the counter suffixes, and small red accents

Gold surfaces are vertical gradients running pale gold at the top, through antique gold near the middle, to dark gold at the bottom. Red surfaces are vertical gradients of wax red deepening downward; render them with the single wax red above and shading, never with another hex. Parchment is never flat white: it is the pale parchment above with a faint fibrous texture, darker toward the torn edges. The night ground is never flat either: it carries a very subtle radial warmth behind the hero medallion and behind the envelope, like candlelight.

Type, described by character only:

- A classical Roman inscriptional capital face — even stroke, small serifs, generous letter-spacing — for the huge hero name, section headings, plaque labels, navigation, counters, and footer signature. Plaque labels are lowercase in this face; headings are title case; small labels are uppercase with wide tracking.
- A blackletter display face, bold and spiky, for the ribbon banner text, the character-sheet heading, card titles on the card backs, and other ceremonial headings.
- An old-style serif text face, warm and bookish, regular, medium, and italic, for paragraphs, the quotation, card data, and the letter. Italics carry the motto and the quotation.
- A pixelated blackletter face, like lettering on an old game screen, for tiny labels: the "E-mail" label on the letter, the copy label, and small red annotations.
- Body text sits around 15–19px with a line height near 1.6. Small labels sit around 12–14px. The hero name is fluid, roughly 51px at small widths rising to about 109px at large widths. The contact heading is fluid, roughly 48px rising to about 90px on desktop, and roughly 34px to 46px on small phones.

Ornament vocabulary, used throughout: small rotated squares (diamonds) in gold as separators and bullet marks; double hairline rules in dark gold framing parchment panels and card backs; corner flourishes at panel corners; a thin gold frame inset from the viewport edges on the hero, with a diamond at each corner; and pointed plaque buttons — long hexagonal plates with a pointed end at each side, a gold gradient rim, a wax-red or dark interior, a lowercase inscriptional label, and a small arrow at the right end.

## §2 Fixed top bar and language toggle

A slim fixed bar sits at the top of the viewport, above all sections, transparent over the hero and darkening as the page scrolls in the reference; in the build it is one constant dark translucent strip with a hairline gold bottom border. Left: a small gold medallion mark, a miniature of the hero emblem, beside the name "Aldous Mercer" in small inscriptional capitals. Centre: four navigation links — "Home", "Who am I?", "Portfolio", "Contact" — in small inscriptional lettering, pale parchment, separated by wide gaps; the current page link is pale gold with a short gold rule beneath it. Right: a language toggle of two small buttons, "ES" and "EN", separated by a thin vertical divider; the active language is pale gold, the inactive one muted parchment. On tablet and phone widths the centre navigation collapses away and only the medallion, name, and language toggle remain, the toggle moving to the right edge. The bar never covers the hero navigation described in §3; both exist. In the build none of these controls do anything.

## §3 Title screen

The first section fills exactly one viewport height, minimum 100svh, on the night ground. A thin gold frame is inset from all four edges, with a small gold diamond at each corner. Behind everything, a huge faint sunburst of thin gold rays radiates from a point slightly above centre, wider than the viewport, at very low opacity. Fine ember particles drift upward through the hero in the reference (a canvas layer); in the build show none, or at most a sparse static dusting of tiny pale-gold dots.

At the top of the stage, centred, a hero navigation row: the same four links — "Home", "Who am I?", "Portfolio", "Contact" — each preceded by a small gold diamond, in inscriptional capitals with wide gaps, and the ES / EN language toggle at the right end of the row. Below it, the name row: a horizontal flourish ornament (a symmetric scrollwork divider, about 48–130px wide, fluid) on each side of the huge name "Aldous Mercer" in inscriptional capitals, pale parchment with a soft gold glow, centred, one line, fluid size as in §1. The flourishes hide entirely at phone widths.

Beneath the name, the medallion-and-banner group, centred. The medallion is a large gold coin, fluid between about 240px and 440px across depending on viewport height, with a raised rim, a ring of small tick marks and beads, and an embossed emblem: a game controller with three role-playing dice (a four-sided, a twenty-sided, and a six-sided die) resting on it. Render it as a labelled placeholder disc: "Gold medallion emblem — placeholder image", circular, gold gradient ground, dark-gold rim rings drawn as borders. A soft elliptical shadow sits under the medallion. Across the lower third of the medallion runs a ribbon banner with folded ends, dark red ground with gold edging, carrying the blackletter text "Translation & localisation" in pale parchment, centred. A diagonal sheen band crosses the medallion in the reference; in the build the medallion is matte and still.

Under the banner, a subtitle line in old-style serif: "From English into Spanish · video games and board games", centred, pale parchment. Under that, an actions row of two pointed plaques side by side, centred, with a comfortable gap: the first wax-red inside with the label "see portfolio" and a small arrow; the second dark inside with the label "write to me" and a small arrow. Both are visual only.

The bottom of the hero is a layered skyline silhouette in three depth bands — far, middle, near — of rooftops, towers, a church spire, and chimneys, darkest at the front, occupying roughly the bottom fifth to third of the viewport (fluid, about 150–300px tall). Render as three stacked labelled placeholder silhouettes: "Far skyline silhouette — placeholder image", "Middle skyline silhouette — placeholder image", "Near skyline silhouette — placeholder image", each a dark band with an irregular top edge. A band of pale mist lies across the skyline at about 16% from the bottom, soft-edged, drifting sideways in the reference (§8A); in the build it is a static soft pale band at low opacity. A small dragon silhouette, about 70–120px wide, flies across the hero at about 22% from the top in the reference (§8A); in the build place one static dragon placeholder, "Small dragon silhouette — placeholder image", left of centre at that height, or omit it — never animate it. A warm light glow sits behind the skyline centre.

Centred above the skyline, near the bottom, the prompt line "Press ▼ to continue" in small inscriptional capitals, pale gold, the triangle small. It is text only in the build. The hero content column is padded fluidly: about 20–84px at the sides, 10–30px at the top, and extra space at the bottom so the prompt clears the skyline.

## §4 Torn parchment: the practice and the character sheet

The second section is a torn-parchment panel: pale parchment ground with irregular torn top and bottom edges (a jagged, fibrous silhouette, like ripped paper) overlapping the dark sections above and below, generous fluid padding (roughly 130–190px top and bottom including the tear, 20–84px sides). Everything in §4 and §5 sits on this parchment in ink brown, with dark-gold hairlines and wax-red accents.

At the top, a small centred label in inscriptional capitals, dark gold: "Translation & localisation". Beneath it the motto as a large italic old-style serif heading, centred, ink: "“Your games speak; I relay their message”". Beneath that, a centred paragraph, maximum width about 720px, old-style serif: "Professional translation and localisation from English into Spanish, specialising in video games and board games. I will gladly provide advice in every linguistic aspect of your project, as well as guaranteeing a reliable and flawless translation for your product." To the right of the paragraph, or beneath it on narrow widths, a small language-combination diagram: two small parchment chips labelled "EN" and "ES" with a gold arrow between them, captioned underneath in tiny inscriptional capitals "English → Spanish". Beneath the paragraph, a centred text link with a small diamond before it: "Would you like to know more?" — visual only.

Then the character sheet. A heading row: on the left, the name "Aldous Mercer" in inscriptional capitals; on the right, "Character sheet" in blackletter. A double dark-gold rule under the heading. Below, an attribute table of three rows, each row a label cell and a data cell separated by hairlines, the label in small inscriptional capitals, dark gold, right-aligned on desktop, the data in old-style serif, ink, larger: "Class — Translator and localiser"; "Combination — English → Spanish"; "Specialisation — Video games and board games". Below the table, a row of exactly four stat cells, each a bordered parchment cell with clipped corners (the corner cut is a diagonal chamfer, about 14% of the cell), containing a large inscriptional numeral with a wax-red plus suffix and a small caption beneath: "10+" / "years in exercise"; "80+" / "projects"; "60+" / "video games"; "20+" / "board games". In the reference the numerals count up from zero (§8A); in the build they show their final values, still. On phones the four cells become a two-by-two grid.

## §5 Traits, professions, and two specialisations

Still on the parchment. A two-part block: on the left, under the small inscriptional heading "Traits", a list of exactly three trait lines, each preceded by a small gold diamond: "Localisation focusing on big franchises and indies."; "Maximum devotion for texts and attention to detail."; "Millions of words translated." On the right, under the heading "Professions", a diagram: a central portrait placeholder, "Portrait of the translator — placeholder image", a tall rectangle with a double dark-gold frame, flanked by four profession cards, two on each side — upper left "Translator" with a quill icon, lower left "Localiser" with a globe icon, upper right "Reviewer" with a magnifying-glass icon, lower right "LQA specialist" with a shield icon. Each card is a small parchment cell with a hairline border, icon above label, centred text. Thin connector lines run from each card toward the portrait, horizontal then stepping vertically, in dark gold. In the reference the cards rise in staggered, the connector lines draw themselves, hovering a card lifts it slightly and gilds its border, and the portrait gains a gold glow (§8A); in the build everything is shown final and still, borders plain. On narrow widths the portrait moves above a two-by-two grid of the four cards and the connector lines disappear.

Then, after a wide gap, the specialisations heading "Two specialisations" in blackletter, centred, with a short gold rule beneath. Two large panels side by side, each a parchment card with double hairline frame, corner flourishes, and fluid padding of about 26–40px. Left panel: heading "Video games" in inscriptional capitals; an illustration placeholder, "Engraved illustration of a games console and dice — placeholder image", about 150–230px tall; a list of five fictional titles separated by gold diamond marks, in old-style serif: "Emberfall Online ✦ The Clockwork Sakura ✦ Iron Fist XI ✦ Duty of Honour: Dark Operations ✦ Longshot Elite 5"; and at the bottom a link row "See video games" with a right arrow. Right panel mirrors it: heading "Board games"; illustration placeholder, "Engraved illustration of a board game and meeples — placeholder image"; five titles: "Quest of the Hollow Crown ✦ Amulet of the Ashen Vale ✦ Lotus Garden of Seasons ✦ The Binding of the Four Hearts ✦ Distilled Embers"; link row "See board games" with a right arrow. In the reference hovering a panel scales its illustration up slightly with a one-degree tilt and slides the arrow right (§8A); in the build both panels are still. On phones the panels stack, video games first.

## §6 Featured projects: six flip cards

The next section returns to the night ground, with fluid vertical padding of about 90–150px. Header, centred: a small inscriptional label "Featured projects" in pale gold, and beneath it a large inscriptional heading "Some of the worlds I worked in." in pale parchment. Below, a mosaic grid of exactly six cards, three columns on desktop, maximum content width about 1220px plus side padding, gaps fluid about 18–34px. The middle column is offset downward by about 18–40px relative to the outer columns, giving a staggered, dealt-cards rhythm. Each card is portrait-shaped, roughly 3:4, with 14px rounded corners and a double ring: a dark-gold hairline, a night gap, then an antique-gold hairline, over a deep soft shadow.

Every card has two faces. The front face is a full-bleed cover placeholder with a dark gradient at the bottom, a small type label at the top ("Video game" or "Board game") in tiny inscriptional capitals on a dark chip, and the title in large blackletter pale parchment at the bottom. The back face is ink-brown with an inner double hairline frame, corner ornaments, the type label small at the top, the title in blackletter, and a data table of label/value rows in old-style serif, labels small inscriptional dark gold, values pale parchment: Genre, Studio or Publisher, Release date, Role. In the reference each card flips over on hover or tap (§8A); in the build show the front faces in the grid, and show each back face as a static panel directly beneath its card, clearly paired, so all data is readable without interaction. Nothing flips.

The six cards, in order:

1. Front: "Cover art — placeholder image", type "Video game", title "Emberfall Online". Back: Genre "MMORPG"; Studio "Ashenworks Online"; Release date "2014"; Role "Translator".
2. Front: "Cover art — placeholder image", type "Board game", title "Quest of the Hollow Crown". Back: Genre "Dungeon crawler"; Publisher "Hollow Crown Games"; Release date "2022"; Role "Reviewer".
3. Front: "Cover art — placeholder image", type "Video game", title "Grail of the Fallen Vale". Back: Genre "RPG"; Studio "Quillline Interactive"; Release date "2025"; Role "Translator".
4. Front: "Cover art — placeholder image", type "Board game", title "Amulet of the Ashen Vale". Back: Genre "Adventure"; Publisher "Ashen Vale Press"; Release date "2024"; Role "Translator".
5. Front: "Cover art — placeholder image", type "Video game", title "Longshot Elite 5". Back: Genre "Shooter"; Studio "Rebel Forge"; Release date "2022"; Role "Translator".
6. Front: "Cover art — placeholder image", type "Video game", title "Starfall Gate: Daemonfall". Back: Genre "RPG / Strategy"; Studio "Complex Machines"; Release date "2022"; Role "Translator".

Beneath the mosaic, a centred hint line in italic old-style serif, muted parchment: "Hover the mouse or click on a card in order to turn it." Beneath that, centred, one wax-red pointed plaque: "see all projects" with an arrow. Visual only.

## §7 Marquee of further titles

Still on the night ground, below the plaque, a marquee block of exactly two horizontal rows of title names in large inscriptional capitals, pale parchment at reduced opacity, separated by gold diamond marks, each row wider than the viewport and clipped at the edges. In the reference the first row scrolls one way and the second row scrolls the opposite way, endlessly (§8A); in the build both rows are static, left-aligned, clipped. Row one, in order: "Silent Contract 2: The Elusive Mark ✦ Iron Fist XI ✦ Starfall Chronicles: The Force Reborn ✦ Wizarding Wards Unite ✦ The Clockwork Sakura ✦ Engines of War ✦ Starless: Dangerous ✦ Chicken Constable ✦ Skyfall Arena ✦ Spellbound 3 ✦ Persona of the Fifth Hour ✦ Duty of Honour: Dark Operations ✦ Lost Ark of the Vale ✦ Blood of Four ✦ Quake Champions of the Deep ✦ Scrolls of the Ashen Legends ✦ Scrolls of the Twin Blades ✦ Terminator of the Resistance ✦ Samurai of the Shogun ✦ Longshot Elite: Resistance ✦ Lineage of the Second Classic ✦ The Brick Movie 2 Videogame". Row two, in order: "The Smurfs: Mission Blueleaf ✦ Christie Mysteries: The Alphabet Murders ✦ XIII: The Thirteenth Hour ✦ Arizona Dust ✦ Factions: Battlegrounds of the Vale ✦ Save the Last Patient ✦ The Binding of the Four Hearts ✦ Distilled Embers ✦ Lotus Garden: Compendium ✦ Lotus Garden of Seasons ✦ Lotus Garden: The Peach Festival ✦ Trust No One ✦ Etherstone ✦ Spirits of the Forest: Moonlight ✦ Soda Pop Collection ✦ Dungeons and Dragons: The Yawning Portal ✦ Monopoly of Honour Among Thieves ✦ Hollow Crown: Prophecy of the Seer ✦ Hollow Crown: Spirit Queen's Torment ✦ Hollow Crown: Jungles of Delthrak ✦ Hollow Crown: Rise of the Dread Moon ✦ Betrayal at the Deck of Lost Souls". Forty-four titles in total across the two rows. Beneath the rows, a small centred disclaimer in muted old-style serif: "The games' images belong to their respective owners and are shown exclusively for illustrative purposes in the context of a professional portfolio."

## §8 Torn parchment: quotation and engraving

The next section is a second torn-parchment panel, same torn edges and fibrous texture as §4, slightly deeper in tone toward the edges, with the same generous fluid padding. Inside, a two-column composition with a wide fluid gap of about 36–90px. Left column: an engraving placeholder, "Engraving of a knight on horseback slaying a dragon — placeholder image", tall portrait, fine black line work on parchment, framed by a double dark-gold hairline, with a small caption beneath in tiny inscriptional capitals: "The Knight and the Dragon · old master engraving". Right column, vertically centred: a large italic old-style serif quotation, ink, generous line height: "“The ideal reader is the translator. He is able to thoroughly scrutinise a text, remove its skin, cut it down to the marrow, follow each artery, each vein; and, afterwards, birth a new living being.”" Beneath it, an attribution line in small inscriptional capitals, dark gold, preceded by a short gold rule: "— A. Quillfeather". On phones the engraving stacks above the quotation, both centred, the engraving narrower.

## §9 Contact: the sealed envelope

The contact section returns to the night ground. Header, centred: a large inscriptional heading in two lines, "Shall we work together?" then "Tell me about your project!", pale parchment, fluid size as in §1, with a decorative gold filete rule beneath — a thin horizontal ornament with a diamond at its centre. Behind the composition, a huge faint compass rose in thin gold strokes — rings, tick marks, beads, and pointed petals — centred behind the envelope, at low opacity, wider than the envelope itself, with a warm radial glow at its centre. Render both as static labelled placeholder decoration: "Compass rose line ornament — placeholder image".

Centre stage is an envelope composition, maximum width about 540px, aspect ratio roughly 600:680. The envelope body is dark leather-brown with stitched gold edging and corner ornaments; its triangular flap is shown open, folded back above the body. Rising out of the envelope pocket is a parchment letter, pale parchment ground with a double inset hairline frame, corner ornaments, and a small ornament divider near the top. On the letter, centred: a tiny pixelated-blackletter label in wax red, "E-mail"; beneath it the address "aldous@aldousmercer.example" in large old-style serif, ink, underlined with a wax-red rule; beneath that a row with a small "copy" label with a copy icon, and a wax-red pointed plaque "write to me" with an arrow; beneath that a faint watermark of the medallion emblem at low opacity with the numerals "20" and "16" either side of it. A red ribbon runs down the envelope front, and at its centre sits a round wax seal, wax red with darker shading, embossed with the controller-and-dice emblem, overlapping the letter's lower edge and the pocket. In the reference the whole composition is scroll-driven: the flap rotates open, the letter slides up out of the pocket, the seal lifts, tilts, and settles, the compass rose counter-rotates and brightens, and a light glint sweeps the letter when it fully arrives (§8A). In the build show the final state only: flap open, letter fully raised and readable, seal seated, rose still, no glint. The copy control and the plaque are visual only; the address is plain text, not a working link.

Beneath the envelope, a social row of exactly three links, widely spaced with fluid gaps of about 30–76px, each a small gold diamond gem above a lowercase inscriptional label: "chat", "microblog", "professional network". Visual only, pointing at `.example` addresses if an address is needed at all. On small phones the labels shrink slightly and the gaps tighten; the three stay on one row.

## §10 Footer

The footer is on the night ground, separated from the contact section by a hairline gold rule with a centred diamond. Top row: on the left, the signature block — the small gold medallion beside "Aldous Mercer" in inscriptional capitals with "Translation & localisation" in smaller lettering beneath it, and under that the line "From English into Spanish · video games and board games" in small old-style serif. In the centre, the four navigation links again — "Home", "Who am I?", "Portfolio", "Contact" — the current one pale gold with its gold rule shown. On the right, the ES / EN language toggle and a wax-red pointed plaque "write to me". Bottom row, small muted text: left, "Legal notice" and "Privacy" links; centre, "© 2026 Aldous Mercer"; right, two credit lines in tiny old-style serif: "Illustrations in the public domain: old master engravers" and "Web design: Studio Placeholder". On phones the signature becomes a centred logo lockup — medallion left, name and tagline stacked right of it at matching width, the language line centred beneath — and the legal row stacks centred. Nothing in the footer works.

## §8A Motion Table

Recorded reference motion only; none of it is built. Sources are labelled CDP (observed in the live capture, desktop and mobile), CSS (measured in the page stylesheets), or JS (measured literals in the page scripts). Where a motion was not observed live and no measured value exists, it says "not recorded" — do not invent a value for it.

| # | Trigger | Element | Effect | Duration / delay / easing | Source |
|---|---|---|---|---|---|
| 1 | Page load | Hero entrance layers, eight tweens | Layers fade and settle from scale 0.85, scale 0.86, 30px above, 34px below, 160px below (three skyline bands), and 920px to the side, all from near-zero opacity, to their final places | 2600ms delay 100ms; 1500ms delay 800ms; 1600ms delay 300ms; 1300ms delay 1200ms; 2200ms delay 1300ms; 2300ms delay 1500ms; 2400ms delay 1700ms; 1600ms delay 1700ms; easings cubic-bezier(0, 0, 0.58, 1), cubic-bezier(0.16, 1, 0.3, 1), and cubic-bezier(0.42, 0, 0.58, 1) | CDP + JS |
| 2 | Page load | Rotating ray / medallion ring layer | Rotates a full 360 degrees (a paired layer rotates −360 degrees) while fading in | 2400ms delay 300ms, cubic-bezier(0, 0, 0.58, 1) | JS |
| 3 | Page load | Late hero prompts, three tweens | Fade in in sequence after the main entrance | 1000ms each, delays 2200ms, 2400ms, and 3400ms, cubic-bezier(0, 0, 0.58, 1) | CDP + JS |
| 4 | Page load, then loop | Dragon silhouette | Flies across the hero: from 15vw left of the stage, rising to 4vh above its line at the midpoint, exiting at 115vw and 2vh below; repeats forever | 46000ms, delay 3000ms, linear, infinite | CDP + CSS |
| 5 | Page load, then loop | Mist band over the skyline | Drifts from 6% left to 6% right and back, alternating forever | 40000ms, no delay, linear, infinite alternate | CDP + CSS |
| 6 | Page load | Ember particles | Fine particles drift upward through the hero on a canvas layer | not recorded | live, unmeasured |
| 7 | Scroll into view | Reveal blocks (stat cells, cards, panels) | Rise 12px and fade from transparent, staggered in groups | 600ms each; delays 100ms, 190ms, 280ms, 370ms in one group and 150ms, 250ms, 350ms in another; cubic-bezier(0.16, 1, 0.3, 1); once only, at 20% visibility | JS |
| 8 | Scroll into view | Stat counters, all four | Numerals count from 0 to 10, 80, 60, and 20, suffix "+" fixed | 1300ms each; easing not recorded | JS |
| 9 | Scroll into view | Professions portrait | Fades in; on card hover it gains a gold drop-shadow glow | 1000ms, delay 200ms, ease-out; glow filter transition 400ms | CDP + JS + CSS |
| 10 | Scroll into view | Profession cards, four | Rise 12px and fade in, staggered; the active card lifts a further 3px | 700ms each, delays 350ms, 440ms, 530ms, 620ms, cubic-bezier(0.16, 1, 0.3, 1); hover lift 350ms | CDP + JS |
| 11 | Scroll into view | Profession connector lines | Draw themselves by scaling horizontally from the card toward the portrait, in two segments per card | 500ms, cubic-bezier(0.65, 0, 0.35, 1), delays from 0ms rising by 120ms per card and segment; border colour 300ms | JS |
| 12 | Hover | Specialisation illustration | Scales to 1.04 and rotates −1 degree | 600ms, cubic-bezier(0.16, 1, 0.3, 1) | CDP + CSS |
| 13 | Hover | Specialisation arrow; plaque arrow | Slides 5px right (specialisation) or 4px right (plaque) | 350ms, cubic-bezier(0.16, 1, 0.3, 1) | CDP + CSS |
| 14 | Hover | Pointed plaques | Whole plaque lifts 2px; a light sheen sweeps across its face from right to left | lift 350ms cubic-bezier(0.16, 1, 0.3, 1); sheen background-position 1350ms cubic-bezier(0.22, 0.8, 0.3, 1) | CDP + CSS |
| 15 | Hover or tap | Featured project cards, six | Card flips 180 degrees around the vertical axis under 1600px perspective, front face swapping to the data back at the halfway point | 1000ms, cubic-bezier(0.2, 0.75, 0.2, 1) | JS; not observed in the capture hover pass |
| 16 | Continuous | Marquee row one | Scrolls horizontally in one direction, endless, not draggable, no hover pause | velocity value 50 on desktop, 44 on tablet, 43 on phone; unit not recorded; one 10000ms linear loop animation observed | CDP + JS |
| 17 | Continuous | Marquee row two | Scrolls horizontally in the opposite direction, endless, not draggable, no hover pause | velocity value 35 on desktop, 31 on tablet and phone; unit not recorded | JS |
| 18 | Scroll (scrubbed) | Envelope flap | Rotates open 180 degrees around its top edge under 2200px perspective, driven by scroll progress through the middle portion of the section, smoothed per frame | scroll-scrubbed, no fixed duration; progress window roughly 26%–68% of the section pass | JS + CSS |
| 19 | Scroll (scrubbed) | Letter inside the envelope | Slides up out of the pocket by about a third of the envelope width as scrolling continues | scroll-scrubbed, no fixed duration; progress window roughly 52%–100% of the section pass | JS + CSS |
| 20 | Scroll (scrubbed) | Wax seal and ribbon | Seal lifts 6%, scales to 1.08, and tilts −7 degrees at the midpoint of the opening, then settles; ribbon tilts 1.6 degrees | scroll-scrubbed; seal transform transition 600ms cubic-bezier(0.16, 1, 0.3, 1) | CDP + JS + CSS |
| 21 | Scroll (scrubbed) | Compass rose and glow | Rose counter-rotates up to −22 degrees and brightens as the envelope opens; the warm glow strengthens with it | scroll-scrubbed, no fixed duration | JS + CSS |
| 22 | Letter fully raised | Glint across the letter | A soft diagonal light band sweeps the letter from right to left, fading in and out | 1800ms, delay 150ms, ease-in-out, once per arrival | CDP + CSS |
| 23 | Hover | Wax seal | Rotates −6 degrees and scales to 1.04 | 600ms, cubic-bezier(0.16, 1, 0.3, 1), hover-capable devices only | CSS |
| 24 | Hover | Footer navigation links | A gold gradient rule scales in from the centre under the link; link colour warms to pale gold | rule 700ms cubic-bezier(0.22, 0.8, 0.3, 1); colour 250ms | CSS |
| 25 | Hover | Navigation and text links generally | Colour shifts between parchment, pale gold, and parchment-gold tones | 250ms cubic-bezier(0.44, 0, 0.56, 1); some links 300ms or 350ms ease | CDP + CSS |
| 26 | Hover | Fixed-bar tabs and bordered cells | Border colour gilds; shadow deepens | border-color 300ms; box-shadow 300ms | CDP + CSS |
| 27 | Click | Copy control on the letter | Copies the address and shows a transient confirmation label | not recorded | live, unmeasured |
| 28 | Click | Language toggle ES / EN | Switches the whole page language | not recorded | live, unmeasured |
| 29 | Scroll | Fixed top bar | Bar background and border settle as the hero leaves the viewport | not recorded | live, unmeasured |
| 30 | Anchor click | "Press ▼ to continue" and in-page links | Smooth-scrolls to the next section | not recorded; smooth scrolling is enabled in CSS | CSS |

Reduced motion: with `prefers-reduced-motion: reduce`, the reference forces hero layers fully visible and still, stops the mist, removes the dragon and the ember canvas entirely, disables plaque, arrow, and illustration transitions, and turns smooth scrolling off. The build is already still, so it satisfies this by construction.

## Responsive

Three main bands: desktop at 1000px and wider, tablet from 721px to 999px, phone at 720px and narrower, with further tightening at 520px and 400px. Measured behaviour to reproduce statically:

- Hero: side padding fluid 20–84px; name fluid about 51–109px; medallion fluid 240–440px by viewport height; skyline fluid 150–300px tall. At 720px and below the name flourishes disappear, the hero navigation tightens (links about 11.8px, wide tracking, taller line height, 30px top padding), and the stage keeps its full-viewport height. At 400px and below plaques narrow their side padding and their label tracking tightens.
- Character sheet: below 1200px each attribute row stacks, label above data, the label's right border removed. Stat cells go from four across to two-by-two on phones. Profession cards go from flanking the portrait to a two-by-two grid beneath it on narrow widths, connector lines hidden.
- Specialisations: two panels side by side on desktop and tablet, stacked on phones; illustration height fluid 150–230px.
- Featured mosaic: three columns with the middle column offset on desktop; below 1000px the offset reduces and then disappears; on phones cards stack in one column at a 3:4 ratio with 22px row gaps and 16px side padding, and card-back data rows centre and wrap instead of overflowing. Card titles reserve two lines of height, three in paired rows, so cards align.
- Marquee: row text about 20px on phones; rows remain clipped at both edges at every width.
- Quotation: two columns on desktop, stacked and centred on phones.
- Contact: heading fluid about 48–90px on desktop, smaller on short viewports (height 860px and below), about 34–46px at 520px and below; envelope maximum width 540px, also capped by viewport height on short desktop screens; letter insets tighten at 520px and 400px; social gaps fluid 30–76px, tightening on phones with slightly smaller labels.
- Footer: three zones on desktop; legal row wraps centred on tablet with credits full-width beneath; centred logo lockup and stacked legal row on phones.
- Nothing overlaps or scrolls horizontally at 390px width; the compass rose and hero rays are clipped by their sections, never by the page.

## What does not exist

- No cookie or consent banner, no preferences dialog, and no consent control of any kind.
- No award-voting tab or badge on either edge of the viewport, at any width.
- No working navigation: there are no separate Home, Who am I, Portfolio, or Contact pages in this build, and no portfolio index, project detail page, or legal page.
- No working language switch: the ES / EN toggles change nothing; the page exists in English only.
- No working copy-to-clipboard, mail link, contact form, or social profile; every address is an `.example` placeholder.
- No real game covers, portrait, engraving, medallion artwork, skyline, or dragon image; labelled placeholder boxes only.
- No video, audio, music, sound effect, or voice anywhere.
- No search box, filter, sort control, pagination, or load-more button in the featured section; exactly six cards and forty-four marquee titles.
- No testimonials, client logos, pricing, services list beyond the two specialisations, blog, newsletter signup, or chat widget.
- No preloader, intro gate, age gate, or splash screen; the title screen is the first thing shown.
- No dark/light mode toggle; the night-and-parchment scheme is fixed.
- No scrollbar styling, custom cursor, or selection colour beyond the browser default is specified.

## Build

Build one static page with semantic landmarks: a fixed header bar, a main element containing the title screen, parchment practice section, specialisations, featured projects, marquee, parchment quotation, and contact envelope in that order, and a footer. Use the seven hex colours of §1 and no others; derive every gradient, shadow, and translucent overlay from those seven. Describe all type by character and use generic serif and sans-serif fallbacks only — load no font file and name no font. Every image is a labelled placeholder box with its label visible as text, sized to the proportions given in its section. Keep the exact fictional copy, counts, and ordering given above: four navigation links, four stat cells, three traits, four professions, two specialisation panels with five titles each, six featured cards with their six data backs shown beneath them, forty-four marquee titles in two rows, one quotation, one envelope letter, three social labels. Implement the responsive bands and the phone layouts in the Responsive section with plain media queries. Add no JavaScript behaviour at all: no animation, no counting, no flipping, no marquee movement, no envelope opening, no copying, no language switching, and no hover effect beyond a plain colour change if one is needed for affordance. Focus outlines, where shown, are 2px pale gold with a 4px offset.

## Verify

Check the finished page against this list before calling it done:

1. Exactly seven distinct hex colours appear in the whole build, and they are the seven listed in §1.
2. No named font is referenced and no font file is loaded; type reads as inscriptional capitals, blackletter display, old-style serif, and pixelated blackletter by character only.
3. Section order is: fixed bar, title screen, parchment practice and character sheet, traits/professions/specialisations, featured six cards, marquee, parchment quotation, contact envelope, footer.
4. Counts are exact: 4 nav links, 4 stat cells (10+, 80+, 60+, 20+), 3 traits, 4 professions, 2 specialisation panels × 5 titles, 6 cards with 6 readable data backs, 44 marquee titles in 2 rows, 3 social labels.
5. Every image is a labelled placeholder box; no real image address appears anywhere; every email and link uses `.example`.
6. Nothing moves: no entrance animation, dragon flight, mist drift, ember canvas, counting, card flip, marquee scroll, envelope opening, glint, or hover transform. §8A is documentation, not behaviour.
7. No cookie or consent banner, no award tab, no form, no search, no toggle that works.
8. At 1440px, 768px, and 390px widths the layout matches the Responsive section, with no horizontal scrolling, no overlap of the fixed bar over hero text, and the envelope letter fully readable in its final raised state.
9. All copy is the fictional copy given in this prompt; no real person, game, studio, publisher, or brand name appears anywhere.
