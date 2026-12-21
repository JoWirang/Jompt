---
title: The Keycap Atlas
sourceUrl: https://shifthappens.site
siteType: Education
author: tole
tags: book, keyboards, history, editorial, interactive-games
---

# The Keycap Atlas

## Role

You are a front-end developer building the website for The Keycap Atlas, a fictional two-volume printed history of keyboards and the people who typed on them. The build is a warm, playful, editorial one-page site with a companion view for owners of the book, both in one self-contained page. The homepage runs, in order: a slim companion bar pointing owners to their extra material; a large warm-orange hero with the book title, a grid of keyboard-key tiles and two circular edition badges overlapping a corner; a short introductory statement about how keyboards quietly shape daily life; an inside-looks spread carousel with previous and next arrows and pagination dots; a statistics row of large figures with smaller figures beneath; the chapter list in two volume columns; an about-the-author section with a portrait panel; a photo story of keyboards in the wild; four playful keyboard panels — an arrangement game, a chording-keyboard simulator with four mode choices, a hand-visual typing exercise and a press-the-right-key quiz; a newsletter section linking to past issues; a libraries list grouped by region; people-helping credits; and a simple footer with contact links, a fictional book number and a copyright line. The companion view repeats the title treatment around a sub-navigation and a short index of supplementary sections for owners.

Add nothing beyond this specification: no shop, no checkout, no account area, no search, no chat widget, no pricing page and no third view. Every chapter, library, issue and credit entry is plain text or an inert placeholder link unless this prompt says otherwise. The newsletter section is static and inert, with no working form and nothing that can be submitted. The games and quiz are friendly interactive panels, never a scoreboard, leaderboard or account system.

## Goal

One self-contained page that feels like opening a beautifully printed book about an everyday object: warm orange, cream and black grounds with deep purple-grey accents, keycap tiles, circular badges and rounded panels carrying the layout. Headlines are bold, rounded display lettering; body copy is a clean sans-serif; long reading passages use a serif; keys and small labels use a typewriter-like face. Centred narrow text columns alternate with wide carousel, chapter and game areas, so the page breathes like spreads in a book. Motion is restrained and honest: a measured carousel-arrow fade, measured dot, hint, prompt and three-dimensional-book timings, and everything else settled or plain. Where a duration was not recorded, do not invent one. All photography, book spreads and key artwork are labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional book, author, chapters, libraries, issues, people, figures and copy written in this prompt. Do not substitute real names, real titles or real contact details anywhere.
- Colour is described in words only in this prompt: warm orange, cream, black and deep purple-grey. The measured colour record behind this specification counts its values without listing them for reuse, so do not invent hex values anywhere, including shadows, gradients, borders and placeholder fills. Approximate the described palette with plain colour words or unlabelled colour values in code, and keep the four described tones consistent.
- Type is described by character only. Do not name or load any proprietary font; use a generic bold rounded sans-serif stack for display, a generic clean sans-serif for body text, a generic serif for long passages and a generic typewriter-like stack for keys and labels.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or move it plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress carousel sliding, reveals, badge and hint motion, and show everything settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@keycap-atlas.example and the newsletter address is letters@keycap-atlas.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: open book spread showing a 1960s terminal keyboard".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Counts are fixed: two volumes, twelve chapters in the list, four statistics, four game panels, four chording modes, three library regions and eight companion sections. Keep them consistent everywhere they repeat.
- The page must stay fully readable with scripting disabled: the carousel must show a settled spread, the games must read as labelled panels, and reveals must never leave text hidden.

# Replica Specification

## §1 Palette and type

The palette, described in words and never written as invented hex values:

- Warm orange: the hero ground, the companion bar accent, keycap highlights, circular edition badges and hover states on arrows and dots.
- Cream: the main reading ground, chapter and library sections, and light text on orange and black.
- Black: the deepest ground for the photo story, game panels and footer, and the strongest display type on cream.
- Deep purple-grey: secondary text, captions, hairline borders, quieter footer links and the shadow tone beneath keycap tiles.

Photography and book spreads are represented by placeholder panels in cream, black and purple-grey tones with orange or cream labels; do not introduce extra hues for them. Borders are thin hairlines in purple-grey at low emphasis. Corner rounding is generous on panels and keys — a soft, moulded-plastic feel — and fully round on arrows, pagination dots and the circular edition badges.

Typography by character: the book title and section headings use a bold, rounded sans-serif with friendly, slightly chunky proportions and tight leading, set huge in the hero and stepping down through the page. Body copy uses a clean sans-serif at a comfortable reading size with generous line height. Long reading passages — the introduction, the author note and the photo-story captions — use a serif with old-style warmth. Keycap legends, statistics labels, badges and small meta lines use a typewriter-like face, mostly uppercase with modest letter-spacing. Numerals in the statistics are large, bold and tabular so the row aligns.

Layout character: a slim bar caps a full-width orange hero where title and key grid dominate. Below, centred narrow text columns alternate with wide areas for the carousel, statistics, chapters and games. Statistics sit in a row of large figures; chapters in two volume columns; games in bordered rounded panels filled with keycap tiles; libraries and credits in plain lists over a simple footer. Vertical rhythm is roomy, like turning pages.

## Companion bar and hero

A slim bar across the very top, black with cream type, carrying one centred line for owners of the book: "Already have the book? Your companion material lives here" with the last words as an inert link that switches to the companion view. The bar is quiet and never sticky.

Beneath it, a full-width warm-orange hero. The book title "The Keycap Atlas" sits in huge bold rounded cream-and-black display type, with a short subtitle line beneath: "A two-volume history of the keyboards under our fingers". To one side and spilling below the title, a grid of keycap tiles — rounded squares with a soft shadow edge, each carrying a single typewriter-style legend such as Q, W, E, R, T, Y, a long space-bar tile, and a few word keys reading "shift", "return" and "any key". Two circular badges overlap the hero corner: one reading "First printing sold out" and one reading "Second printing funded by readers", both in cream type on black discs with an orange ring. Badge colour changes on hover are instant, with no transition, exactly as measured. A small line under the title notes the two volumes and the page count in typewriter capitals. There is no hero video, no search box and no buy button; the hero is a book cover, not a shopfront.

## Introductory statement

A centred narrow column on cream. A small orange typewriter eyebrow reads "WHY KEYBOARDS". Beneath it, a large serif statement paragraph, paraphrasing the book's premise: the keyboard is the tool most of us touch more than any other, yet its shape was settled by accidents, patents, wars and office furniture, and this book follows those accidents from mechanical typewriters to the glass slabs in our pockets. A second, shorter sans-serif paragraph adds that the two volumes pair hundreds of photographs with the stories of the engineers, typists and tinkerers behind each layout. No statistics, buttons or images interrupt the statement; it reads like a preface page.

## Inside-looks carousel

A wide section on cream headed, in bold rounded display type, "What the inside looks like", with an orange eyebrow above it reading "INSIDE THE BOOK". The centrepiece is a large rounded placeholder panel showing one open spread at a time, labelled for example "Placeholder: open spread, a wall of early terminal keyboards". Previous and next circular arrows sit at the panel edges; they rest semi-transparent and fade to full opacity when the carousel is hovered, following the measured timing in the motion table, with a small measured padding shift on the same rule. Beneath the panel, a row of pagination dots marks the spreads; the active dot stretches wider than the rest, following the measured dot timings. There are six spreads, captioned in small purple-grey type: early typewriters, terminal rooms, home computers, ergonomic experiments, miniature keyboards and the modern mechanical revival. Changing spreads is click-driven; its slide timing was not recorded, so spreads may simply replace one another or slide plainly with no invented duration. With scripting disabled, the first spread and its caption are simply present.

Beside or beneath the carousel, a quiet text link invites readers to peek at a three-dimensional view of the book. Activating it reveals a large placeholder panel labelled "Placeholder: three-dimensional view of the two volumes turning slowly", fading in at the measured three-dimensional-book timing, with two small fixed controls — close and rotate — fading and settling at their measured timing and delays. The panel is decorative; nothing needs to actually render in three dimensions.

## Statistics row

A full-width band, black with cream figures. Four large statistics sit in a row, each a huge bold rounded numeral over a typewriter-style label, with a smaller figure beneath in purple-grey: "412 photographs" with "most shot for this book" beneath; "768 pages" with "across both volumes"; "12 chapters" with "plus appendices"; and "2 volumes" with "one very patient binder". These figures are fictional and static; nothing counts up, and no chart, graph or progress bar appears.

## Chapter list

A wide cream section headed "The chapters, in order", with an orange eyebrow reading "CONTENTS". Two columns, one per volume, each headed by a typewriter-style volume label — "Volume one" and "Volume two" — over a hairline rule. Six chapters per volume, each entry a bold rounded chapter title with a one-line purple-grey description beneath:

Volume one: "Keys before computers" (typewriters, teleprinters and the office that shaped them); "The layout that would not die" (how one letter arrangement outlived every rival); "Terminals and green screens" (keyboards built for machines that filled rooms); "The home computer years" (rubber keys, membrane panels and bedroom programmers); "Clicks, clacks and springs" (the engineering of feel and sound); "Keyboards for other alphabets" (scripts, accents and dead keys around the world).

Volume two: "The ergonomic decade" (split boards, tents and wrist rests); "Chording and one-handed typing" (fewer keys, more chords); "The miniature movement" (forty-percent boards and layered layouts); "Glass keyboards" (touchscreens and the disappearing key); "The mechanical revival" (switches, keycap sets and group buys); "What we type next" (voice, prediction and the keyboard's stubborn future).

Chapter entries are plain text, never links to article pages, and no chapter body text exists behind them.

## About the author

A centred narrow column on cream headed "About the author". A rounded portrait placeholder panel sits above or beside the text, labelled "Placeholder: portrait of the author at a desk covered in keyboards". The author is the fictional Mara Ellison, introduced in serif paragraphs paraphrasing a life spent collecting, repairing and writing about keyboards: a former typewriter repair apprentice who now keeps a workshop of several hundred boards and believes every layout is a fossil of the work it was built for. A small typewriter-style meta line gives a fictional city and workshop name. There is no social feed, no follower count and no contact form; a single inert link points to hello@keycap-atlas.example.

## Photo story

A full-width black section headed in cream display type "Keyboards in the wild", with an orange eyebrow reading "PHOTO STORY". A sequence of large rounded placeholder panels, alternating wide and narrower proportions, each labelled with its subject — for example "Placeholder: a market stall selling refurbished office keyboards", "Placeholder: a repair bench with switches sorted into jam jars" and "Placeholder: a child's first keyboard, stickers on every key". Short serif captions in cream sit beneath each panel, telling a small story about where keyboards end up after their first job. Panels rest still; any scroll reveal timing was not recorded, so panels are simply present or fade plainly with no invented duration. No lightbox, gallery grid or slideshow controls appear.

## Game panels

Four bordered rounded panels on cream, each with a bold rounded heading, a short explainer line, a field of keycap tiles and one plain control. The panels are playful and self-contained; scores, if shown, live only inside the panel and reset with it.

The arrangement game, headed "Put the keys back", shows a shuffled grid of letter keycaps and invites the reader to restore the familiar order; a "Start the game" control begins it and a "Try again" control resets it. The chording simulator, headed "Chord school", explains typing with combinations of a few keys and offers four radio-style mode choices — "Letters", "Numbers", "Punctuation" and "Practice words" — above a row of five large chord keys; a small hint line fades in at the measured hint timing when a chord is attempted. The hand-visual typing exercise, headed "Watch your hands", shows two simple hand outlines as placeholder panels over a keyboard grid, with a prompt line that rises into place at the measured prompt timings, inviting the reader to type the shown word. The press-the-right-key quiz, headed "Press the right key", names a key — "the one that used to ring a bell" — and waits for the reader to press it on their own keyboard, with a "Reset" control beneath.

Game motion beyond the measured hint and prompt timings was not recorded: key presses, shuffles and quiz feedback may change state plainly with no invented duration. With scripting disabled, each panel still reads clearly as a labelled exhibit with its controls present but inert. No panel collects data, opens a dialog or navigates anywhere.

## Newsletter

A warm-orange section headed in cream display type "Letters from the workshop", with a short paragraph explaining that an occasional letter shares repair notes, new photographs and printing news. Beneath, a row of inert links to past issues by fictional title and season — "On sticky space bars", "A field guide to switch springs", "The binder's last word" — each pointing to a .example address. A single pill-shaped link reading "Subscribe by email" points to letters@keycap-atlas.example. The section is static and inert: there is no email field, no form and nothing that can be submitted.

## Libraries

A cream section headed "Read it in a library", with an orange eyebrow reading "ON THE SHELF". A short line notes that copies were donated to public libraries so anyone can read the book without buying it. Three region groups follow, each a typewriter-style region heading over a plain list of fictional library names: "North" (Harbourview Public Library, Milltown Central Library), "Central" (Kingsgate City Library, the Athenaeum Reading Room) and "South" (Portside Public Library, Fernwood Branch Library). Library names are plain text with a small purple-grey note of which volume each holds. No map, search box or availability checker appears.

## Credits and footer

A cream section headed "People who helped", listing fictional helpers in plain lines grouped by kind: photographers, proofreaders, the binder, the type designer and the readers who funded the second printing. Names are fictional and carry no links.

The footer sits on black: the book title in cream display type, a short line repeating the subtitle, contact links pointing to hello@keycap-atlas.example, and a bottom bar with a fictional book number in typewriter type and the copyright line "© 2026 Mara Ellison. All keys reserved." Footer links turn orange on hover instantly, with no transition, as measured. There is no sitemap, social icon row or back-to-top button.

## Companion view

The companion view replaces the homepage body while keeping the companion bar and footer. The title treatment returns at a smaller scale over an orange band, with a sub-navigation row of eight plain links: "Start here", "Unpacking guide", "Index", "Author commentary", "Bibliography", "Typography notes", "Errata" and "Miscellany". Beneath, a short centred column introduces the supplementary material for owners — how the book was made, what changed between printings and where the photographs came from — followed by a simple index list of the eight sections, each with a one-line description. Entries are inert anchors; no section body pages exist behind them, and nothing is gated, locked or sold.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture at desktop and mobile viewports confirms the carousel-arrow, pagination-dot and three-dimensional-book timings below; the remaining measured values come from the stylesheet. The measured stylesheet declares no keyframe animations at all; every measured timing below is a transition, and scroll reveals, carousel sliding and game behaviour carry no measured timing.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Carousel arrows fade in | Hover over the carousel | Previous and next arrows | 200 ms opacity, 100 ms padding | 0 ms | ease | Rendered capture measured the arrow opacity transition at 200 ms with ease and no delay; the 100 ms padding shift is the measured stylesheet value on the same rule, with a parent-hover rule raising opacity. The build's principal hover motion. |
| 2 | Pagination dot state change | Spread change | Pagination dots and their markers | 50 ms background, 200 ms width | 0 ms | ease | Rendered capture measured both transitions at both viewports; the active dot stretches wider and changes colour. Keep it subtle. |
| 3 | Three-dimensional book reveal | Activating the peek link | Three-dimensional book panel | 1500 ms opacity | 500 ms | ease | Rendered capture measured the panel opacity transition at 1500 ms after a 500 ms delay. The panel fades in slowly after a half-second pause. |
| 4 | Three-dimensional book controls settle | Panel opening | Fixed close and rotate controls | 600 ms opacity and transform | 1200 ms and 0 ms across the two controls | not recorded | Measured stylesheet values with measured delay longhands. Controls arrive after the panel. |
| 5 | Chording hint fade | Attempting a chord | Hint line in the chording simulator | 100 ms opacity | not recorded | not recorded | Measured stylesheet value; the hint appears quickly and quietly. |
| 6 | Typing prompt rise | Exercise prompt shown | Prompt line in the hand-visual exercise | 150 ms transform, 300 ms in its shown state | not recorded | not recorded | Measured stylesheet values; the shown state settles more slowly than the resting state. |
| 7 | Text field background shift | Focus or input | Any text area or text field in the game panels | 100 ms background | not recorded | not recorded | Measured stylesheet value. The build keeps fields minimal and inert where possible. |
| 8 | Edition badge and link colour change | Hover | Circular edition badges and footer links | instant, no transition | none | none | Measured stylesheet hover rules declare no transition, so the colour change is immediate as served. Do not soften it. |
| 9 | Carousel spread change | Click on arrows or dots | Inside-looks carousel | not recorded | not recorded | not recorded | Click-driven in character, but no measured timing maps to the slide. Replace spreads plainly or slide with no invented duration. |
| 10 | Scroll reveals | Scrolling into view | Hero key grid, chapter and photo areas | not recorded | not recorded | not recorded | Reveals were part of the page's character, but no keyframe or animation timing was measured. Render settled, or reveal plainly. |
| 11 | Game and quiz feedback | Key press, shuffle, answer | Game panels and quiz | not recorded | not recorded | not recorded | The games were not operated for timing. State changes plainly with no invented duration. |

No other motion exists. There is no parallax, no scroll-jacking, no counting-up statistics, no marquee, no page-transition effect and no cursor follower. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

Responsive behaviour is honestly limited: rendered capture ran at a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844 and confirmed the motion timings above at both sizes, but the detailed narrow layout was not visually verified. The measured stylesheet declares layout steps at maximum widths of 1440 px, 1279 px and 1023 px with one 1024 px boundary pair. Between and beyond the captured viewports, follow the declared steps and fluid type.

At desktop width: the companion bar is one centred line; the hero title and key grid share the orange field with badges overlapping the corner; statement and author columns stay narrow and centred; the carousel panel is wide with arrows at its edges; statistics sit four across; chapters sit in two volume columns; game panels span the column with keycap grids inside; libraries list in three region groups; the footer spreads title, links and bottom bar across the width.

At narrow width, by the declared steps rather than detailed visual verification: display type steps down so the title wraps without overflowing; the key grid shrinks and wraps; badges stay circular and overlap less; statistics wrap to two across and then one; chapter columns stack volume over volume; game keycaps shrink to remain tappable; library groups stack; footer lines stack. Nothing should scroll horizontally, and tap targets stay comfortably large. Do not claim a specific mobile design beyond this stacking behaviour.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal promotion, toast or newsletter prompt beyond the static newsletter section.
- No shop, checkout, cart, account, login, search or booking interface; the sold-out and funded badges are decoration, not commerce.
- No working form, email field or submit button; the newsletter section and every call to action are inert.
- No embedded video, audio, map or social feed; all media are labelled placeholder panels and no sound ever plays.
- No pricing table, edition comparison chart or retailer logo wall.
- No real book, author, chapter, library, issue or people names anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.
- No parallax, scroll-jacking, counting-up numbers, marquee, cursor follower or page-transition effect.
- No light-or-dark mode toggle; orange, cream and black sections alternate as specified.
- No third view beyond the homepage and companion views, and no chapter, library or companion-section body pages behind the lists.

## Build

Build one self-contained page with embedded styles and a small amount of embedded script for the companion-view switch, carousel, three-dimensional-book panel and game panels. Load no external fonts, images, scripts or stylesheets. Use a generic bold rounded sans-serif stack for display, a generic clean sans-serif for body text, a generic serif for long passages and a generic typewriter-like stack for keys and labels. Describe colour in the four named tones only and never invent hex values. Render every photograph, spread, portrait and key artwork as a labelled placeholder panel or simple drawn keycap tiles in the specified tones. Keep all copy, counts and addresses exactly as written in this prompt, including two volumes, twelve chapters, four statistics, four game panels and eight companion sections. Implement the motion table at its exact measured durations and delays; where a value is not recorded, do not invent one, and keep badge and footer-link hovers instant. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: the carousel shows its first spread, the games read as labelled exhibits and reveals never leave content hidden.

## Verify

Check the finished page against this list before calling it done:

- The slim companion bar sits above a warm-orange hero with the huge rounded title, subtitle, keycap grid and two circular badges overlapping the corner; badge hover colour change is instant.
- The introductory statement, inside-looks carousel with six captioned spreads, statistics row, two-column chapter list with twelve fictional chapters, author section and photo story appear in order.
- Carousel arrows fade in over 200 ms with a 100 ms padding shift on hover; pagination dots change background over 50 ms and width over 200 ms; spread changes carry no invented timing.
- The three-dimensional book panel fades in over 1500 ms after a 500 ms delay, its controls settling over 600 ms with 1200 ms and 0 ms delays.
- Four game panels appear in order — arrangement game, chording simulator with four modes and a 100 ms hint fade, hand-visual typing exercise with 150 ms and 300 ms prompt timings, press-the-right-key quiz — with no invented game timing.
- The newsletter section is static with past-issue links and a subscribe link to a .example address, and nothing can be submitted.
- Libraries list in three region groups, credits name fictional helpers, and the footer carries contact links, a fictional book number and the copyright line, with instant link hovers.
- The companion view shows the smaller title treatment, eight sub-navigation links and the index list, with no gated or sold content.
- Nothing else moves: no parallax, marquee, counting-up statistics or cursor follower, and reduced-motion preferences settle everything at once.
- At desktop width the layout matches the responsive section; at narrow widths columns stack without horizontal scrolling, with no unverified mobile design claimed.
- No banner, popup, chat widget, working form, embedded media or external request exists anywhere on the page, and every address ends in .example.
