---
title: Otherlight Collective — An Artist-Led Creative Studio
sourceUrl: https://www.fromanother.love/
siteType: Agency & Studio
author: agot
tags: creative studio, dark editorial, artist led, scroll indicator, portfolio
---

# Otherlight Collective — An Artist-Led Creative Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional artist-led creative collective. You work from this specification alone. Every brand name, person, project, client, city, address, and line of copy in the finished page is fictional and comes from this document. Media are labelled placeholders, never hotlinked photography, never portraits of real people, and never logos of real companies.

## Goal

Build one long, dark, editorial homepage that feels like a printed manifesto crossed with a film title sequence. The page opens on a deep navy field with cream type, a rotating trio of nouns inside the headline, and a small inline media tile embedded in the headline itself. It then moves through an about statement, a three-part services index, a featured-work list with large placeholder frames, a team story told as three short chapters, a client-name wall rendered as plain fictional wordmarks, a press and awards list, and a closing invitation with branch clocks and a brief-start call to action. Motion is slow, soft, and deliberate: most reveals run between eight hundred and fourteen hundred milliseconds on one shared ease-out curve, a fixed section indicator rolls its labels like a split-flap counter, and a thin scroll-progress bar tracks reading position. The result must read as one continuous composition, not a stack of generic cards.

## Rules

- One page, semantic landmarks, a single `h1`, and heading order that never skips a level.
- All copy is the fictional copy supplied here. Do not invent extra clients, awards, prices, statistics, or testimonials.
- No currency symbols or currency codes anywhere. No telephone numbers. The only contact address is `hello@otherlight.example`, always shown inside a link or followed by punctuation other than a full stop directly after the domain.
- Every image, film still, and portrait is a labelled placeholder box with a visible caption such as "Placeholder: campaign still, wide crop" and an accessible name. No external image URLs.
- The inline headline media tile is a button that toggles a muted looping placeholder animation made with CSS gradients; it must never autoplay sound.
- Honour `prefers-reduced-motion: reduce` everywhere: reveals become instant opacity changes of at most one millisecond, the rotating headline noun stops on the first word, the scroll indicator stops, and smooth scrolling is disabled.
- Keyboard focus is always visible with a two-pixel cream outline offset by three pixels. The menu button, media toggle, service rows, project rows, and footer links are real buttons or links.
- Keep the layout usable at three hundred and twenty pixels wide with no horizontal scrolling.
- Do not add a cookie banner, chat widget, newsletter pop-up, or loading percentage screen. A brief cream-on-navy fade-in of the whole page is enough.
- Class names in your code are your own; do not copy class names, asset names, or file names from any reference site.

# Replica Specification

## §1 Palette and type

Colour tokens, used exactly:

- `--ink-navy: #051236` — page background, the dominant field.
- `--cream: #fffde2` — primary text, rules, and placeholder captions on navy.
- `--signal-blue: #1740a9` — secondary panels, hover fills, and the media-tile gradient.
- `--deep-teal: #182e2f` — one muted panel behind the team chapters.
- `--pale-sky: #d2e4f4` — secondary text, metadata, and inactive index numbers.
- `--near-black: #0a0a0a` — text on cream panels only.
- `--line: rgba(255, 253, 226, 0.22)` — hairline dividers on navy.

The page is navy from top to bottom; cream is reserved for type and for one inverted closing panel. Signal blue appears sparingly so that a hover fill feels like an event. Never introduce gradients except inside placeholder media tiles, where a diagonal blend from signal blue to deep teal stands in for film stills.

Type: a high-contrast display serif for headlines (a free substitute such as Playfair Display or Fraunces is acceptable), a neutral grotesque sans for body and labels (Inter or Archivo), and the same sans in uppercase with wide tracking for eyebrows. Headline size is `clamp(44px, 7.2vw, 118px)` with line-height `0.98` and letter-spacing `-0.02em`. Section statements use `clamp(30px, 4vw, 56px)`. Body copy is eighteen pixels with line-height `1.55`, capped at sixty-two characters per line. Eyebrow labels are twelve pixels, uppercase, letter-spacing `0.18em`. Index numerals are tabular and set in pale sky. On a three-hundred-and-ninety-pixel phone the headline lands near forty-two pixels; verify that it does.

Spacing: page padding is twenty-four pixels on mobile and sixty-four pixels on desktop. Section vertical padding is one hundred and twenty pixels desktop, seventy-two mobile. A six-column grid with twenty-four-pixel gutters underlies desktop layout; content rarely spans all six, and deliberate empty columns are part of the composition.

## §2 Header and fixed furniture

A fixed header sits over the navy field with no background blur and no border. Left: the wordmark "Otherlight" in the display serif at twenty-two pixels, followed by a small superscript asterisk. Centre, desktop only: four text links — Work, Lab, Jobs, Contact — in fourteen-pixel uppercase sans. Right: a pill button labelled "Start a brief" with a cream border and transparent fill, and a "Menu" button that opens the full-screen menu described below. The header height is seventy-two pixels. On scroll the header does not shrink, gain a shadow, or change colour; only the scroll-progress bar moves.

The scroll-progress bar is a two-pixel cream line fixed to the very top of the viewport, scaling horizontally from zero to full width as the reader moves from the top of the document to the bottom. Its transform updates with a one-hundred-millisecond linear transition so it feels attached to the scrollbar without jitter.

A fixed section indicator lives at the lower-left on desktop: a small stacked readout showing the current section index (for example "02") above the section name (for example "What we do"), each inside an overflow-hidden mask one line tall. When the active section changes, the old label rolls upward out of the mask and the new label rolls in from below over four hundred milliseconds on the shared ease-out curve. On mobile the indicator is hidden; the header and progress bar remain.

The full-screen menu is a navy overlay at one hundred percent viewport height. Four oversized serif links — Home, Work, Lab, Contact — stack at `clamp(40px, 8vw, 84px)`, each with a small index numeral in pale sky. Below them sit the contact address link and three social text links labelled Channel One, Channel Two, and Channel Three. Opening the menu fades and de-blurs each link from opacity zero and a six-pixel blur to full opacity and no blur over eight hundred milliseconds, staggered by sixty milliseconds per link. Closing reverses the same values. Escape closes the menu and returns focus to the Menu button. While the menu is open, body scrolling is locked.

## §3 Hero

The hero fills the first viewport. An eyebrow row at the top reads "Since twenty twenty" on the left and three short location codes for fictional branches — "North", "East", "West" — on the right, separated by hairlines. The headline occupies the middle: "We are an artist-led creative" followed by a rotating noun that cycles through "agency", "studio", and "collective". The word "creative" carries an inline media tile immediately after it: a rounded rectangle roughly one hundred and sixty pixels wide and sixty-four tall on desktop, scaled proportionally on mobile, filled with the placeholder gradient and a small play glyph. The tile is a button labelled "Toggle featured film placeholder". Pressing it starts or pauses a slow gradient drift inside the tile; the glyph swaps between play and pause shapes.

The rotating noun sits inside a one-line mask. Every two thousand four hundred milliseconds the current word translates upward by one hundred percent of its height and the next word translates in from below, the pair moving over seven hundred milliseconds on the shared ease-out curve. The mask width animates to the incoming word so the line never jumps sideways. Screen readers receive the static sentence "We are an artist-led creative agency, studio and collective" and the rotating element is aria-hidden.

Below the headline, a row holds a short paragraph — "A collective of directors, designers, and technologists making brand, film, and immersive work for people who would rather be curious than correct." — and a scroll cue: the word "Scroll" beside a thin vertical line whose inner segment travels downward in a three-second linear infinite loop, fading at both ends, with a second copy offset by negative fifteen hundred milliseconds so the motion never fully empties. The hero content reveals on load: eyebrow, headline lines, paragraph, and cue fade and rise twelve pixels over twelve hundred milliseconds, staggered by one hundred and twenty milliseconds, starting after a two-hundred-millisecond delay.

## §4 About statement

Section one, labelled "01 — About". A large serif statement spans eight of twelve visual columns: "We craft work that defines the now and shapes what is next." Beneath it, two body columns. The first reads: "Driven by curiosity, not formula. We explore where creativity and technology collide — across brand, film, immersive spaces, and whatever medium the work demands next." The second is a short list of working principles: "Ask the awkward question first", "Prototype in the real medium", "Leave the room better than the brief". The statement reveals word-group by word-group on scroll entry: opacity from zero to one and blur from eight pixels to zero over fourteen hundred milliseconds, each group delayed by fifty milliseconds more than the previous. The principles list items slide in from sixteen pixels left with the same duration and a one-hundred-millisecond stagger. The section indicator rolls to "01 / About" when this section crosses the middle of the viewport.

## §5 Services index

Section two, labelled "02 — What we do". Three numbered service groups stack as full-width rows separated by hairlines. Group one, "Direction", lists art direction, design concept, commercials and computer-generated imagery, and brand identity. Group two, "Digital", lists web experience, social media, and asset production. Group three, "Offline", lists immersive events, interactive art, out-of-home billboards, and print advertising. Each row shows its numeral in pale sky, the group name in the display serif at `clamp(34px, 5vw, 64px)`, and its list items in two columns of sans text.

Only one group is visually active at a time, driven by scroll position rather than clicks: as a group crosses the viewport centre it becomes active, its name turns cream from pale sky, and its list items fade and de-blur over fourteen hundred milliseconds with delays of zero, one hundred, two hundred, and three hundred milliseconds across the items. Inactive groups rest at forty-five percent opacity. Hovering a list item underlines it with the two-stage underline described in the motion table. The rows are not links and must not pretend to be; they are a reading index. On mobile the list collapses to one column and the active-state opacity difference is reduced so nothing looks disabled.

## §6 Featured work

Section three, labelled "03 — Featured work". Five fictional projects appear as alternating wide rows. Each row pairs a large placeholder frame (aspect ratio sixteen by ten on desktop, four by three on mobile) with a text block: project title in serif, a one-line description, and a discipline list in small uppercase sans. The fictional projects are: "The Patient Horse" — an interactive web piece about a mechanical horse that learns patience, disciplines interactive web and visual identity; "Harbour of Small Hours" — a visual identity for a night ferry company, disciplines visual direction and production; "Series of Quiet Rooms" — a set of computer-generated interiors, disciplines concept and imagery; "Walks in Low Light" — an on-site light installation, disciplines experiential design and motion; and "Perfection at Rest" — a photography series about athletes between efforts, disciplines creative direction and photography.

Placeholder frames carry captions such as "Placeholder: project still, wide crop" and a subtle diagonal gradient unique to each project, all drawn from the palette tokens. On scroll entry each frame reveals with a clip-path inset animating from twelve percent on all sides to zero over fourteen hundred milliseconds while the inner gradient scales from one point zero eight to one. Hovering a frame scales the inner gradient to one point zero four over four hundred milliseconds and shows a circular "View" badge that follows the pointer within the frame, fading in over two hundred milliseconds; the badge is decorative and the whole row is one link to a placeholder destination that stays on the page. A "View all projects" text link closes the section, with the two-stage underline on hover. The project list appears once; do not duplicate it for a marquee.

## §7 Team story

Section four, labelled "04 — Our team", introduced by the statement "Driven by creative curiosity" in large serif. Three short chapters sit on the deep-teal panel, each with a chapter numeral and two or three sentences of fictional history: chapter one describes two friends founding the collective in a borrowed studio above a print shop; chapter two describes the first branch opening in a harbour city and the pace it set; chapter three describes the work travelling wherever briefs lead, with offices giving roots and people giving reasons to stay. No real city names appear; branches are called the Harbour Studio, the Capital Studio, and the Island Studio. Each chapter fades and rises twenty-four pixels over twelve hundred milliseconds on scroll entry, staggered by one hundred and fifty milliseconds. A wide placeholder frame labelled "Placeholder: studio interior, people at work, faces not shown" closes the section.

## §8 Clients and press

Section five, labelled "05 — They trust us", opens with the sentence "From multinational companies to independent brands, we have been fortunate to work across a diversity of projects and clients." Below it, a wall of nine fictional client wordmarks set as plain serif and sans text in varied weights — names such as Velvetine, Northbeam, Casa Lumen, Fernway, Alto Mare, Brightcell, Maison Verre, Kite and Co, and Studio Arlo. They are text only, never drawn logos, and they sit at seventy percent opacity, rising to full opacity over four hundred milliseconds on hover. Section six, labelled "06 — Awards", lists fictional press mentions and honours as rows with a year in pale sky: a design annual selection, a film festival shortlist, a typography award, and a talk invitation, each row fading in over twelve hundred milliseconds as it enters, staggered by eighty milliseconds. A short line above the rows reads "We are on" followed by the list, keeping the playful grammar of a studio that does not take itself too seriously.


## §9 Closing invitation and footer

Section seven is the inverted cream panel. Oversized serif lines stack: "Let us create something", "with impact", "stories", "future", "together" — each line revealing with a mask rise over twelve hundred milliseconds, staggered by one hundred milliseconds, in near-black on cream. A large pill button labelled "Start a brief" sits below, filled navy with cream text, inverting on hover over four hundred milliseconds. The contact block shows "Contact us" and the address link `hello@otherlight.example`, followed by a comma in running text so the domain never ends a sentence.

The footer returns to navy. Four branch blocks — Harbour Studio, Capital Studio, Island Studio, and Capital West Studio — each show a fictional street line such as "Fourteen Lantern Row" and a small analogue clock drawn with CSS: a cream ring, an hour hand, and a minute hand. The hands tick to the reader's local time each minute, rotating with a three-hundred-millisecond transition on an overshoot curve, `cubic-bezier(0.4, 2.08, 0.55, 0.44)`, so each tick settles with a tiny spring. No telephone numbers and no real addresses appear. Social links are the three text links from the menu. The legal line reads "Nobody is here. Probably. All rights reserved, Otherlight Collective." A back-to-top button labelled "Back to top" smooth-scrolls to the hero unless reduced motion is preferred, in which case it jumps.

## §8A Motion Table

Source labels: "CDP rendered" means the value was observed running in a real browser during capture; "CSS-measured" means the value was read from the served stylesheet; "JS-literal" means the value was read from script constants. Trust order is CDP rendered first, then CSS-measured, then JS-literal. The shared ease-out curve is `cubic-bezier(0.165, 0.84, 0.44, 1)`. Library column names a suitable implementation and a free alternative; plain CSS plus IntersectionObserver covers almost everything here, and a scroll library is optional rather than required.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero eyebrow, headline, paragraph, cue — opacity and translateY | opacity 0, y 12px → opacity 1, y 0 | 1200 / 200 / 120 | cubic-bezier(0.165, 0.84, 0.44, 1) | Runs once on load | CSS transitions + a loaded class; free alternative is the same CSS with no library | Instant, no rise | JS-literal |
| 2 | Timer, every 2400 ms | Rotating headline noun — translateY inside mask | current word y 0 → y -100%, next word y 100% → y 0 | 700 / 0 / 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | Independent of scroll | Small interval script; free alternative is CSS keyframes with stepped delays | Stops on first word | JS-literal |
| 3 | Always | Scroll cue inner line — translateY and opacity | y -100%, opacity 0 → y 100%, opacity 0, visible mid-travel | 3000 / 0 and -1500 for the twin copy / 0 | linear, infinite | Independent of scroll | CSS keyframes; no library needed | Hidden | CDP rendered |
| 4 | Scroll | Scroll-progress bar — scaleX | 0 → 1 across full document | 100 / 0 / 0 | linear | Directly tied to scroll position | Scroll listener with requestAnimationFrame; free alternative is CSS scroll-driven animation where supported | Still updates, no smoothing | CDP rendered |
| 5 | Section crosses viewport centre | Section indicator index and name — translateY in mask | old label y 0 → y -100%, new label y 100% → y 0 | 400 / 0 / 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | IntersectionObserver threshold at centre | IntersectionObserver + CSS; free alternative is scroll-position maths | Instant label swap | CDP rendered |
| 6 | Menu button click | Menu links — opacity and filter blur | opacity 0, blur 6px → opacity 1, blur 0 | 800 / 0 / 60 | cubic-bezier(0.165, 0.84, 0.44, 1) | Locks body scroll while open | CSS transitions; free alternative is the same with no library | Instant show and hide | CDP rendered |
| 7 | Scroll entry | About statement word groups — opacity and blur | opacity 0, blur 8px → opacity 1, blur 0 | 1400 / 0 / 50 | cubic-bezier(0.165, 0.84, 0.44, 1) | Once, at twenty percent visibility | IntersectionObserver; free alternative is a scroll library such as GSAP ScrollTrigger, but plain observer is preferred | Instant | JS-literal |
| 8 | Group crosses viewport centre | Service list items — opacity and blur; group name colour | opacity 0, blur 6px → opacity 1, blur 0; pale sky → cream | 1400 / 0, 100, 200, 300 across items / 100 | cubic-bezier(0.165, 0.84, 0.44, 1) | Active group follows scroll centre | IntersectionObserver + CSS; free alternative is GSAP ScrollTrigger | Instant, all groups full opacity | CDP rendered |
| 9 | Scroll entry | Project frame — clip-path inset and inner scale | inset 12% → inset 0; scale 1.08 → 1 | 1400 / 0 / 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | Once per frame | IntersectionObserver + CSS; free alternative is the same CSS | Instant, no clip | CSS-measured |
| 10 | Pointer hover | Project inner gradient — transform scale; View badge opacity | scale 1 → 1.04; badge opacity 0 → 1 | 400 / 0 / 0 and 200 for the badge | cubic-bezier(0.165, 0.84, 0.44, 1) | Hover only, disabled on touch | CSS hover; badge follows pointer with a small script | No scale, badge static | CSS-measured |
| 11 | Scroll entry | Team chapters — opacity and translateY | opacity 0, y 24px → opacity 1, y 0 | 1200 / 0 / 150 | cubic-bezier(0.165, 0.84, 0.44, 1) | Once, at twenty percent visibility | IntersectionObserver + CSS | Instant | JS-literal |
| 12 | Scroll entry | Press and awards rows — opacity | 0 → 1 | 1200 / 0 / 80 | cubic-bezier(0.165, 0.84, 0.44, 1) | Once per row | IntersectionObserver + CSS | Instant | CDP rendered |
| 13 | Pointer hover | Text link underline — background-size, two stages | underline grows left to right, then a second pass thickens it | 300 per stage / second stage delayed 300 / 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | Hover and focus-visible | CSS background gradient trick; no library | Underline appears instantly | CSS-measured |
| 14 | Minute tick | Footer clock hands — rotate | previous minute angle → new angle | 300 / 0 / 0 | cubic-bezier(0.4, 2.08, 0.55, 0.44) | Independent of scroll | Small interval script + CSS transition | Hands jump without spring | CDP rendered |
| 15 | Scroll entry | Closing panel lines — translateY in mask | y 110% → y 0 | 1200 / 0 / 100 | cubic-bezier(0.165, 0.84, 0.44, 1) | Once | IntersectionObserver + CSS | Instant | JS-literal |
| 16 | Media tile toggle | Headline tile gradient — background-position drift | position 0% → 100% and back | 6000 / 0 / 0, alternate infinite while playing | ease-in-out | Independent of scroll | CSS keyframes; no library | Tile stays still | CSS-measured |

Notes on the table: durations of fourteen hundred and twelve hundred milliseconds dominate, with four hundred milliseconds for small furniture and eight hundred for the menu. Delays inside the services index are exact multiples of one hundred milliseconds. The clock overshoot curve is the only spring in the system and must not leak into other components. A background television-static transition and a generic fade keyframe exist in the reference styles but are not required; the placeholder gradient drift in row sixteen replaces them.

## Responsive

At one thousand and twenty-four pixels and below, the centre header links hide and only the wordmark, brief button, and Menu button remain. The section indicator hides below nine hundred pixels. Project rows stack with the frame above the text, service lists become one column, team chapters stack, and branch blocks form a two-by-two grid that becomes one column below five hundred and sixty pixels. Headline size follows the clamp in section one and lands near forty-two pixels on a three-hundred-and-ninety-pixel phone with no horizontal overflow. Touch targets are at least forty-four pixels tall. The rotating noun mask must not clip descenders at small sizes; give the mask a line-height of one point one and test the word "collective" at three hundred and twenty pixels.

## What does not exist

There is no pricing table, no shop, no checkout, no search, no account system, no blog index, no case-study detail page, no contact form, no map, no newsletter form, no cookie banner, no chat widget, no video with sound, no autoplay audio, no testimonial carousel, no statistics counter, and no dark-mode toggle — the page is simply dark. Project rows link back to the page itself as placeholders. Do not add any of these, and do not add real client logos, real city names, real addresses, or real people.

## Build

Build with semantic HTML, one stylesheet using the tokens in section one, and one small script for the rotating noun, menu, section indicator, scroll progress, clocks, media toggle, and IntersectionObserver reveals. No framework is required; if you use one, the rendered result and timings must match this specification. Placeholder media are divs with gradient backgrounds, captions, and role img with an accessible label. Keep total script under fifteen kilobytes before compression. Fonts load with font-display swap and a serif and sans fallback stack so text never blocks on a webfont.

## Verify

Check each item before calling the page done. One: the headline rotates through all three nouns without layout shift and stops under reduced motion. Two: the section indicator rolls through all seven sections while scrolling and matches the section at viewport centre. Three: service groups activate in order with the one-hundred-millisecond item stagger. Four: the menu opens, traps focus, closes on Escape, and returns focus. Five: the progress bar reaches full width exactly at the document bottom. Six: footer clocks show local time and tick with the overshoot curve. Seven: at three hundred and ninety pixels wide there is no horizontal scrollbar and the headline is near forty-two pixels. Eight: keyboard-only navigation reaches every control with a visible focus outline. Nine: with images and scripts disabled, all copy remains readable in order. Ten: search the finished files for any real brand, person, city, currency symbol, or telephone pattern and confirm there are none.
