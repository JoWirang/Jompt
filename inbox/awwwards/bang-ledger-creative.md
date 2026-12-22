---
title: Bang Ledger Creative
sourceUrl: https://i-f.org/
siteType: Agency & Studio
author: tole
tags: spreadsheet, creative-studio, ventures, playful, editorial
---

# Bang Ledger Creative

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page studio site whose entire joke — and entire interface — is that it looks and behaves like a shared spreadsheet document. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. No frameworks, no build step, no external images: every visual is a labelled placeholder box, a CSS pattern, or inline SVG you draw yourself.

## Goal

Recreate a fictional creative-capital studio, "Bang Ledger Creative", presented as a view-only spreadsheet that a visitor can actually navigate cell by cell. The page must feel like opening a collaborator's workbook: menu bar, formatting toolbar, formula bar, lettered columns, numbered rows, a grid of content cells, and sheet tabs along the bottom. Inside that frame, the studio tells its story — a manifesto, a short film, fifteen pieces of work, four ways of working, a playful index of currencies, contact and newsletter cells, a redacted in-progress list, a small shop, and a hidden snake game. The tone is dry, confident, and quietly funny: finance furniture, creative contents.

## Rules

- Fictional everything: the brand, people, projects, clients, places, prices, and copy in this specification are invented. Use them as written; do not substitute real companies or real people.
- Every email address and link target uses a `.example` domain, for example `hello@bangledger.example`. Never use a real domain.
- Media is always a labelled placeholder box: a bordered rectangle with a small caption inside naming what would live there, such as `[Placeholder: felt-puppet film still, 16:9]`. Do not hotlink or invent image URLs.
- No consent dialog and no newsletter pop-up overlay. The newsletter is an ordinary cell in the grid.
- The spreadsheet chrome is functional, not a screenshot: cells are selectable, arrow keys move the selection, the name box and formula bar update, and the sheet tabs switch emphasis between sections.
- Respect `prefers-reduced-motion`: stop the looping weight waves, the blinking cursor, the auto-advancing carousel, and the wandering collaborator cursors; keep only instant state changes.
- Keep text small and dense like a real workbook — most UI text sits between 9px and 13px — and let a few oversized manifesto lines break that scale on purpose.
- Nothing on the page may scroll horizontally at any width. The grid reflows instead.

# Replica Specification

## §1 Palette and type

Measured palette, five colours only. Use exactly these hex values and derive tints by mixing them, never by introducing new hues:

- Paper `#f5f5f5` — the workbook background, header row, and the light text on dark cells.
- Ink `#121212` — primary text, dark cells, borders at full strength, the film cell.
- Grey `#d5d5d5` — selected header cells, pills, dividers at full strength, resting state of the weight-wave letters.
- Signal red `#ff1600` — selection outline, live tick flash, accents, the redacted-list markers, one collaborator cursor.
- White `#ffffff` — raised cards and placeholder fills inside cells.

Derived tones come from mixing ink into paper at roughly 45%, 65%, and 75% for secondary text, and grey into paper in steps for the eight-step cell background scale used behind the manifesto (near-paper at one end, full grey at the other). Hairlines are grey mixed toward paper; the selected-cell fill is signal red at about 6% opacity.

Type is two voices. The interface voice is a neutral humanist sans — system-ui character, unadorned, used at 11px for headers and menus. The content voice is a variable monospace with tabular figures, used for cell text, numbers, labels, and the big manifesto lines; its weight axis is animated, so choose a variable mono or simulate weight with opacity and colour. Cell body text is 11px at 1.45 line-height on desktop and 12px in the stacked layout. Labels and captions drop to 9–10px, often uppercase with slight letter-spacing. Section titles inside cells reach 18–20px; the manifesto and closing lines jump to 26–34px. Numbers always use tabular figures so ticking values do not jitter. Corner radius is restrained: 3–4px on small controls, 6–10px on cards and placeholders, 999px on pills, 50% on avatars and dots. One speech-bubble tail uses a `3px 3px 3px 0` radius.

## §2 Workbook chrome: menu, toolbar, formula bar

The page is a full-viewport app shell: a header block, the scrolling grid, and a tab bar pinned to the bottom. The header imitates a document editor. First row: a small grid-of-dots logo mark drawn in SVG, the document title "Bang Ledger Creative" in 15px medium sans, a star outline, and the muted status line "All changes saved by someone else" in 12px secondary ink. Under it, a menu row — File, Edit, View, Insert, Format, Data, Tools, Help — in 13px, each item a button with a 4px-radius hover wash of mixed grey. At the right end sit two round avatar placeholders labelled H and D (one ink, one signal red), a history clock icon, and a pill-shaped Share button in ink with paper text.

Second row is the formatting toolbar: undo and redo curved arrows, a "100%" zoom control, a divider, currency, percent, and decimal buttons, a font-name dropdown reading "Ledger Mono" with a caret, then Bold and Italic toggles. These are decorative but must be real buttons with hover states; the zoom and font controls may open small menus, but nothing in the toolbar changes the document. A "View only" chip with a small eye icon sits at the toolbar's right end.

Third row is the formula bar: a name box showing the selected cell reference (starting at A1), an italic `fx` glyph, and a read-out line that shows the selected cell's formula or value — for content cells, a playful formula such as `=EXCLAIM("potential")`. The bar is one hairline-bordered strip, paper background, mono text at 12px.

## §3 The grid: columns, rows, selection

Below the formula bar, the sheet itself: a corner cell, column headers lettered A through AN, and row headers numbered 1 to 32, all in 11px sans on paper, centred, with hairline borders. The active column and row headers fill with grey and turn semibold ink. Content lives in merged-feeling cells spanning multiple columns and rows; empty cells still render their hairline borders so the sheet reads as a continuous grid, with a faint eight-step grey scale washing some regions.

Selection is the core interaction. Clicking a cell outlines it with a 2px inset signal-red ring and updates the name box, formula bar, and active headers. Arrow keys move the selection one cell at a time; Enter follows a cell's link if it has one; Tab moves through links; Escape jumps focus to the sheet tabs. A visually hidden instruction line explains this to assistive technology, and each cell announces its reference. Two ghost collaborator cursors — small labelled flags in ink and signal red with fictional names, "Mara" and "Theo" — wander to random wide cells every few seconds and sit there with a coloured outline, as if colleagues are browsing the same sheet. A toast near the top announces, once, "You're viewing as Anonymous Mara. View only."

## §4 Manifesto cells and the weight wave

The first content block is a manifesto split across large merged cells on the grey-scale wash: "Bang Ledger is like a venture firm. But instead of investing money to make businesses move, we invest creativity to make businesses matter." The words "money", "move", "creativity", and "matter" are emphasised — underlined or set in signal red — and the sentence breaks across cells so the grid lines cut through it. Beside it, the studio name and the line "Shout your potential." appear as a title cell.

Under the manifesto runs a wave strip: the phrase "Shout Your Potential" repeated twelve times in a row, each letter a separate span whose variable-mono weight breathes between light grey and heavy ink in a travelling wave, staggered letter by letter. It reads like a spreadsheet row that cannot sit still. The strip is aria-hidden decoration; the phrase itself appears once, accessibly, in the title cell.

## §5 Film cell

A wide 16:9 cell holds the studio's short film. At rest it shows a labelled placeholder box — `[Placeholder: two felt puppets in a paper jungle, film still]` — with a centred circular play button, the film title "THE SECRET TO CREATIVE HAPPINESS" in uppercase mono at the top-left, the word "Film" as a category label, and a timecode chip in the bottom-left: ink background, paper mono text, `00:00 / 03:36`. Activating play swaps the placeholder for a second labelled box, `[Placeholder: embedded film player]`, and starts the timecode counting; there is no real video file. The cell keeps its grid borders and row header, so the film feels pasted into the sheet.

## §6 Work carousel: fifteen cards

A carousel cell titled "IFs that became ITs" shows one project card at a time with previous/next arrow buttons and a counter reading `1/15`. Each card is a tall placeholder box (roughly 407:563) with a numbered label and a client line underneath, for example `001 · Victory State of Mind` over a fictional client name. Invent fifteen fictional projects in that format — numbered 001 to 015, a short evocative title, a fictional client or category such as "Harbour City FC", "Lantern Sports Award", "Quiet Leadership", "The Trophy", "Launching soon" — mixing commissions, entertainment, and ventures. The carousel auto-advances every few seconds, pauses when the tab is hidden, and the arrows restart the timer. The incoming card rises 4px while fading in. On wide screens a companion strip lists all fifteen titles as small text cells beside the carousel; selecting one jumps the carousel to that card.

## §7 Four pillars

Four equal cells in a row, each a way of working: Commissions ("Brands and people hire us to solve ambitious problems and turn potential into reality. We get paid in money or in what we help create."), Ventures ("We build and co-own companies. The ideas we believe in get our equity, not just our hours."), Entertainment ("We co-produce films, documentaries and IP. Culture is the longest-running campaign there is."), and School ("We teach creative entrepreneurship, so more people can shout their potential."). Each pillar cell has an 18px title, 12px body text, and an "Open tab →" link at the bottom that activates the matching sheet tab and scrolls the grid to that section. Hovering a pillar cell deepens its background one step on the grey scale.

## §8 The index: currencies that tick

A cell titled "The Bang Ledger Index" lists what the studio accepts and collects, in two groups. "To be paid": Dollars, Euros, Wons, Pounds, Ownership. "To be proud": Joy, Growth, Reputation, Impact. Each row shows the currency name and a tabular-figure value with two decimals. Every 1300ms one random value ticks up or down by a fraction of a percent; its cell flashes a 1px inset signal-red ring that then fades out over 800ms after a 120ms hold. Values never tick while the tab is hidden. The joke lands through restraint: the numbers behave exactly like a market sheet.

## §8A Motion Table

All timings below are measured; anything not listed here is not recorded and must not be invented. Where sources disagreed, rendered behaviour won over stylesheet values, which won over script literals.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / cell reveal | Content cells | Placeholder "recalculating" overlay holds, then clears to hidden | 450ms | steps(3, end) |
| Scroll into view | Waiting cells | Same recalc overlay clears | 420ms | steps(3, end) |
| Loop | Wave-strip letters | Variable weight 200→800, grey→ink, staggered by letter | 3200ms | ease-in-out, infinite |
| Loop | "Coming soon" letters | Variable weight 250→700, grey→ink | 2600ms | ease-in-out |
| Collaborator cursor appears | Ghost cursor flag | Scale 0.4→1 with fade | 300ms | ease-out |
| Loop | Text cursor in email field | Opacity blink to 0.2 | 1000ms | steps(2), infinite |
| Loop | Selected-cell pulse ring | Inset shadow grows to 4px | 800ms | ease-in-out, infinite alternate |
| Loop | Snake-game food / dream dot | Background cycles red→ink→grey→ink→red | 1200ms | linear, infinite |
| Loop | Bouncing marker | translateY 35%→−35%, scale to 1.08, plus colour cycle | 260ms | ease-in-out, infinite alternate |
| Marker appears | Pop-in badge | Scale 0→1 overshoot, plus colour cycle | 350ms | cubic-bezier(.2, 1.6, .4, 1) |
| Badge appears | Floating badge | Pop-in, then drift up 30% rotating −12° | 400ms, then 1400ms | cubic-bezier(.2, 1.6, .4, 1), then ease-in-out infinite alternate |
| Carousel change | Incoming card | Fade in, rise 4px | 350ms | ease |
| Layout shift | Grid areas / cells | Transform or all-property glide | 1600ms | cubic-bezier(.5, .1, .2, 1) |
| Tab switch | Grid area | Reposition | 300ms; 350ms variant | ease on the 350ms variant |
| Hover | Toolbar and menu buttons | Background wash | 200ms | not recorded |
| Hover | Small controls | Transform nudge | 200ms | not recorded |
| Fade | Overlays and chips | Opacity | 80ms, 120ms, and 200ms variants | linear on the 80/120ms variants |
| Fade | Panels | Opacity | 300ms | ease |
| Interval | Index values | One random value ticks; red ring flash, 120ms hold, 800ms fade | every 1300ms | not recorded |
| Interval | Carousel | Auto-advance one card (6000ms under reduced motion) | every 3200ms | — |
| Interval | Card image swap | Alternate placeholder crossfade | every 2200ms | not recorded |
| Ghost cursors | Collaborator flags | First hop staggered 800ms + 1400ms per cursor, then every 3500ms plus up to 5000ms random | — | — |
| Toast | View-only notice | Appears after 900ms; confirmation toasts after 600ms; toast lifetime 3200ms | — | — |

Hover states beyond the 200ms wash, scroll-linked parallax, and page-transition effects are not recorded; do not add them.

## §9 Contact and newsletter cells

Two adjacent cells close the main sheet. The first asks "What if you said hi?" and shows `hello@bangledger.example` with a "Copy address" button; copying swaps the button label to "Copied." and shows a toast. The second asks "What if you subscribe to our newsletter?" with an email input (placeholder "Your email", blinking caret), a Subscribe button, and the small print: "By subscribing you agree to receive the Bang Ledger newsletter and accept our Privacy Policy. Unsubscribe anytime." Submitting validates the address shape, then replaces the cell content with a confirmation line; no network request is made. Both cells keep the sheet borders and 12px mono text.

## §10 Coming soon, redacted list, shop, and the snake

Below the main sheet, a second region collects leftovers with the same cell treatment. A "coming soon" strip repeats the phrase with the vowel stretching and shrinking — "Coming son.", "Coming soon.", "Coming soooon." — each line's letters running the 2600ms weight wave. Beside it, a redacted in-progress list: nine rows, each a partially asterisked fictional title ("Fun****** **** ****tins", "S********k", "********"), a one-line description ("Give a beautiful mission the platform it deserves."), and a category line such as "Commissions · In progress" or "Entertainment · Coming 2027", with a counter reading `1/9` and arrows to page through them.

The shop is four product cells, each with a placeholder box that swaps to a second placeholder every 2200ms, a product name ("Victory State of Mind Cap", "Harbour Knight Jersey", "Graxa Collection", "Black Knight Jersey" — keep them fictional), a mono price, and a "Buy now ↗" link to a `.example` address. A header cell reads "Shop — Merch from the work." with its own "Open tab →" link.

Finally, an easter egg cell: "Tools ▸ Games — Snake: The Dream Job. Eat every Index currency — dollars, wons, joy, impact… — and become the super snake." with a "Play ▶" button. Playing opens a snake board built from spreadsheet cells — column letters across the top, row numbers down the side, 24px cells — where the snake eats labelled currency cells, the score shows in mono tabular figures, and on-screen pads appear on touch devices. A "Take the tour" button nearby starts a guided tour that moves the selection between key cells with a caption line for each stop.

## §11 Sheet tabs

The bottom bar is the sheet-tab strip: a `+` button, a list icon, then tabs labelled Bang Ledger, Commissions, Ventures, Entertainment, School, About, and Shop, with a "View only" label at the right end. The active tab is raised, paper-white, with an ink underline; inactive tabs sit on the grey wash. Switching tabs moves the selection to that section's first cell and scrolls the grid there; the tab strip itself never scrolls away. Tabs are reachable by keyboard and announce the active one.

## Responsive

Two measured breakpoints govern the layout: at or below 1100px the sheet restacks, and between 761px and 1100px an intermediate arrangement applies; tablet behaviour is therefore breakpoint-inferred from those ranges rather than separately observed. In the stacked layout each content cell becomes a full-width block with a 46px row-header rail on its left showing the cell reference, minimum 40px height, 12px text, and padding of 22px top, 16px right, 12px bottom. The film cell keeps 16:9 with the rail subtracted from its width. Column headers beyond the visible width are hidden rather than scrolled, the toolbar collapses to its first controls with the rest behind the menu row, and the four pillars stack two-by-two, then one per row on narrow phones. The tab strip scrolls horizontally on small screens so every tab stays reachable. Touch targets for arrows, tabs, and the snake pad stay at least 44px. Nothing overflows horizontally at 390px wide.

## What does not exist

There is no hero image, no photographic background, no gradient brand wash, no rounded marketing cards floating on white, no sticky marketing nav, no footer sitemap, no pricing table, no testimonial slider, no client logo wall, no search box, and no dark mode. There is no real video, no real product photography, and no checkout. If an element is not a cell, a header, a toolbar control, or a tab, it does not belong on this page.

## Build

Build one HTML file with embedded CSS and JavaScript. Structure: header (title row, menu row, toolbar, formula bar), main grid region with corner, column headers, row headers, and content cells, then the tab bar. Use CSS grid for the sheet, custom properties for the five palette colours and the derived mixes, and a variable monospace stack with tabular figures. Implement selection as a single state object — current reference, active headers, formula text — driven by click and arrow keys. Implement the ghost cursors, ticking index, carousel, image swaps, toast, copy button, newsletter validation, redacted-list pager, tour, and snake game as small independent modules, each pausing when the document is hidden and honouring reduced motion. Placeholder boxes are bordered divs with centred caption text at 10px. Keep every timing exactly as listed in §8A; do not add easing or durations that are not recorded there.

## Verify

Check that: the name box starts at A1 and updates on click and arrow keys; active row and column headers highlight; the wave strip breathes without layout shift; the carousel advances every 3200ms, pauses when hidden, and its counter matches the card; index values tick every 1300ms with the red flash; ghost cursors relocate without covering text; copy and newsletter flows confirm in place; tabs switch sections and stay pinned; at 390px wide nothing scrolls horizontally and every cell shows its reference rail; with reduced motion enabled, loops stop and the carousel slows to 6000ms; and no real brand, person, domain, or image URL appears anywhere in the file.
