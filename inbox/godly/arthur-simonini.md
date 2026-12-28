---
title: Maren Vale — Composer and Artistic Director
sourceUrl: https://arthursimonini.com
siteType: Portfolio
author: tole
tags: portfolio, composer, editorial, monochrome, accordion
---

# Maren Vale — Composer and Artistic Director

## Role

You are a front-end developer building a single-page portfolio for a fictional composer and artistic director called Maren Vale. The page is a complete working archive on one long scroll: a giant two-word nameplate, a sticky section menu, a full-height introduction with a playable-looking track list, then six ruled chapters — Scores, Broadcast Identities, Records, Commercials, Concerts, and Info. Work is presented as dense editorial lists and poster grids rather than cards or marketing blocks. Posters, covers, stills, and concert photographs are labelled placeholder boxes; audio and video are labelled placeholder players. You do not fetch, hotlink, or embed real media, real recordings, or real artwork of any kind.

## Goal

Recreate the feeling of a printed catalogue that happens to be interactive. Everything is black on white (with a full inversion state), set in two serif voices, divided by 1px rules, and scaled with viewport-width type so headings feel architectural rather than decorative. The visitor reads the archive top to bottom: name first at enormous size, then a menu that sticks and tracks the current chapter, then an introduction whose lower half is a playlist of short cues with durations. Each chapter opens with an oversized uppercase title and a plus sign that rotates when the chapter is open. Poster grids invite a click; clicking one expands an in-place detail panel with a video placeholder, a synopsis, credits, and listening links, while the poster image itself fades out behind a bordered frame. Line-item chapters (broadcast identities, commercials) expand the same way from a ruled row. Concerts close the archive with a long dated list and a strip of photographs that colourise when active. Motion is deliberately uniform: one measured house transition — 300ms with a strong ease — governs colour, opacity, transform, height, and image filter changes, so the whole page moves with a single mechanical rhythm. Success means the page feels stark, confident, and archival: no colour, no rounded cards, no hero photograph, just type, rules, greyscale imagery, and expansion.

## Rules

- Fictional content only. The composer is "Maren Vale". Invent every film, series, programme, record, commercial, concert, venue, collaborator, studio, label, festival, award, and date. Do not use any real person, real production, real broadcaster, real label, real streaming service, real venue, or real place name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[POSTER PLACEHOLDER — greyscale key art for a fictional coastal drama]`, `[COVER PLACEHOLDER — abstract black shapes on white]`, `[PHOTO PLACEHOLDER — string quartet on a dark stage]`, `[VIDEO PLACEHOLDER — trailer frame, 16:9]`, `[AUDIO PLACEHOLDER — cue waveform]`. Placeholders rest in greyscale; colour may appear only as the measured hover/active filter change described in the motion table, never as invented brand colour.
- Any email or link shown must be fictional and use a `.example` address, for example `studio@marenvale.example`, `management@marenvale.example`, and `https://marenvale.example/listen`. Listening links are labelled generically ("Listen on Service A", "Listen on Service B") and point to `.example` addresses. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, newsletter modal, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using openly licensed serif faces or system serif equivalents.
- Colour is restricted to the measured palette in §1: black, white, and one named grey used for hover states. Do not invent accent colours, tints, or gradients. Intermediate tones come from greyscale placeholder artwork and opacity only.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured. Do not add marquees, parallax, scroll-jacking, or entrance choreography beyond what the table records.
- The whole archive must remain usable with a keyboard, with touch, and on a 390px-wide phone. Every expandable poster, row, and chapter header is a real button or carries button semantics with an expanded state; hover-only filter changes need focus and tap equivalents.
- Audio never autoplays with sound. Playlist rows may show a playing state, but any sound requires an explicit press, and in this build the player is a labelled placeholder.

# Replica Specification

## §1 Palette and type

Measured palette — only two hex values were measured, plus one named grey; do not add more:

| Role | Hex | Usage |
|---|---|---|
| Ink | `#000000` | Text, rules, borders, plus signs, video-placeholder ground in light mode; page ground in inverted mode |
| Paper | `#ffffff` | Page ground, poster frames, playlist button fill in light mode; text and rules in inverted mode |
| Hover grey | named grey, no hex measured | Menu and chapter-header hover colour only |

The page is monochrome by construction. In the default state ink sits on paper; in the inverted state the two swap wholesale — ground, text, links, and rules all flip, concert arrows and line-item images invert, and the playlist button inverts its fill and border. There is no third surface colour: separation is done with 1px ink rules, generous white space, and greyscale imagery. The named grey appears only transiently on hover of menu items and chapter headers; implement it as a neutral mid-grey and do not promote it to a surface or text colour elsewhere.

Type character, two serif voices, both weight 400 only:

- A display serif with ligature-rich, slightly condensed uppercase forms and tight fit, for the nameplate, chapter titles, menu items, introduction statement, playlist titles, poster titles, line-item titles, concert titles, and the first word of info headings. Always uppercase, line-height 0.9, kerning and discretionary ligatures enabled.
- A quieter book serif for body copy, credits, synopses, years, introduction role labels, and list text. Sentence case, line-height 1.2.
- Nameplate: 11.6vw on desktop, 10.8vw on mobile, line-height 0.725, padding 10px 0 (15px at 900px and above), bottom rule 1px. It is two words on one line at desktop width and may wrap as two stacked words on narrow screens without shrinking below the measured size.
- Chapter and poster titles (the large tier): 4.5vw on desktop, 10.8vw on mobile — note that on mobile this tier equals the nameplate size, so chapter titles feel as large as the name. Line-height 0.9, uppercase.
- Supporting tiers are fixed rather than fluid: 2rem, 1.5rem, 1rem, 0.75rem, and 0.5rem, on an 18px root size at both desktop and mobile. Body copy is effectively 18px with line-height 1.2; credits and captions step down through the smaller tiers.
- Spacing is a small fixed ladder — 0.5px, 2.5px, 5px, 10px, 15px, 40px, 50px — plus fluid chapter spacing of 5.4vw / 13.92vw on desktop and 12.96vw on mobile. Page side padding is 10px, rising to 15px at 900px and above. There is no centred max-width container; the archive runs edge to edge inside that thin padding.
- Corner radius is zero everywhere except the circular playlist button (50%). Borders are 1px solid ink. Nothing casts a shadow.

## §2 Nameplate header

The page opens with the name alone: "MAREN VALE" in the display serif at nameplate size, uppercase, left-aligned, padding 10px 0 (15px at 900px and above), side padding matching the page (10px, then 15px), closed underneath by a 1px ink rule. The nameplate is a link back to the top of the page. There is no logo mark, no strapline, no navigation inside the header, and no photograph. Text selection is disabled on the header and introduction so the name behaves like a printed masthead. The header ground is the page ground; in the inverted state it flips with everything else under the same 300ms house transition.

## §3 Sticky chapter menu

Directly under the nameplate sits the menu, sticky at the top of the viewport with a high stacking order and an opaque page-ground background, side padding 10px (15px at 900px and above). Inside, a row with 10px vertical padding (15px at 900px and above) and a 1px bottom rule holds seven items in the display serif at the large tier: "Home", "Scores", "Broadcast", "Records", "Commercials", "Concerts", "Info". On desktop the items spread across the full width, each linking to its chapter anchor; the "Home" item is hidden at 576px and above, leaving six visible chapter names. The item for the chapter currently in view carries an active state; hovering or focusing an item at 576px and above turns it the named grey. Colour and opacity changes run on the 300ms house transition.

On mobile (below 576px) the menu collapses. The inner row is height-limited to roughly one line (a measured height of 7.83vw plus 21px) with overflow hidden, and a "Menu" button in the display serif sits absolute at the top right. Items stack in a column, start at opacity 0, and the column container is translated so only the active chapter name shows. Pressing "Menu" expands the row to full height, slides the container to rest, and fades every item to opacity 1 — height, transform, and opacity all on the 300ms house transition, as rendered in capture. Selecting an item scrolls to that chapter and collapses the menu back to the single active name. The active item remains visible even when collapsed. Implement the collapse with an explicit expanded state on the button, keep every link reachable by keyboard when expanded, and never trap focus in the collapsed state.

Anchor jumps land below the sticky menu without hiding chapter titles; smooth-scroll behaviour was not separately recorded, so use instant jumps or mark any smoothing as an estimate.

## §4 Introduction and playlist

Below the menu, the introduction occupies at least the remaining viewport height: a measured minimum height of the full viewport minus the nameplate and menu allowance (about 11.67vw plus 52–77px on desktop; about 15.66vw plus 42px on mobile), using dynamic viewport units so mobile browser chrome does not crop it. It is a flex column, overflow hidden, selection disabled, with a 10px bottom margin (15px at 900px and above). On mobile content starts at the top; at 576px and above it is pushed to the bottom of the space, so the statement and playlist sit low with a large empty field above them. That emptiness is the design: do not fill it with imagery.

The statement block pairs small role labels in the book serif at 1rem — for example "Composer", "Artistic Director", "Violinist" — each with a right margin (60px on mobile, 15px at 576px and above), above or beside a large uppercase display-serif line at the large tier, for example "MUSIC FOR FILM, TELEVISION, STAGE AND RECORDS". Keep the statement to a few words per line; it wraps naturally at the fluid size.

Under the statement sits the playlist: a short list of about ten cues. Each row has 10px vertical padding (15px at 900px and above), a 1px bottom rule, and a flex layout that places a circular play button and an uppercase display-serif cue title at the large tier on the left, with the cue duration (for example "0:38", "1:42", "5:16") and a small category label such as "Score", "Broadcast", or "Record" on the right; at 576px and above the row aligns to its baseline end. The play button is a circle — 10vw across on mobile, 4vw at 576px and above — with a 1px ink border, paper fill, and a centred play/pause glyph placeholder occupying most of the circle. Rows are clickable across their full width and transition colour on the 300ms house curve; the playing row shows a pause glyph and holds its state until another row is pressed. Fictional cue titles, for example: "Harbour Lights (Main Theme)", "The Glass Orchard", "Night Ferry", "Paper Storm", "A Field of Static", "Winter Census", "The Cartographer's Daughter", "Low Chorus", "Signal and Salt", "Final Reel". Durations are fictional and formatted minutes:seconds. In this build pressing play toggles state only and shows `[AUDIO PLACEHOLDER — cue playback]`; it never fetches audio.

## §5 Chapter shell

Every chapter follows the same shell. A header row carries the chapter title in the display serif at the large tier, uppercase, and a plus sign at the right built from two 1px bars (one full-width horizontal, one full-height vertical) inside a square about 7.83vw tall on mobile and 3.2625vw at 576px and above. The header is clickable across its full width; hovering it turns the title the named grey. When the chapter is open the plus rotates 45 degrees into a cross on the 300ms house transition; when closed it rotates back. Chapter bodies expand and collapse by height on the same transition — scripted slide timing of 300ms was measured in the page script, matching the stylesheet curve. Only the mechanics are uniform; each chapter's inner layout differs as specified below. Chapters start open or closed exactly as a long archive would present them: the first chapter open, the rest reachable by their headers, with the menu's active item following scroll position. Whether multiple chapters may stay open at once was not separately recorded; allow independent toggling and mark the choice in code.

## §6 Scores — poster grid with expanding detail

The Scores chapter is a grid of about twenty-five film and series posters. Columns: two on small screens, three from 576px, four from 900px, with 10px gaps (15px at 900px and above). Each item's height is derived from its column width with a portrait ratio of about 1.33 (measured heights of roughly 44.33vw, 33.25vw, and 22.17vw across the three tiers, each minus its share of the gaps), and the poster placeholder fills that box, greyscale at rest, colourising on hover or focus via a filter transition on the 300ms house curve — the single most frequent rendered motion in capture. The poster carries its fictional title in the display serif at the large tier, uppercase, set over or directly beneath the artwork inside the same box.

Clicking a poster opens its detail in place. The item grows to reveal a panel while the poster gains a 1px ink border, its image fades to opacity 0, and a cross (two diagonal 1px bars, one rotated about 36.8 degrees) appears in the frame; the plus beside the title rotates 45 degrees. The detail panel is a grid: one column on mobile with a 16:9 video placeholder row (height about 56.25vw minus gap allowance, ink ground), two columns at 576px and above with the video placeholder at about 28.125vw tall. Beside or below the video sit a synopsis paragraph in the book serif, a credits block (role lines such as "Original music composed and produced by Maren Vale", "Strings recorded at a fictional studio", "Solo violin, keyboards and programming"), the year set large in the display serif, and a listening-links column: a small "Listen" label followed by generic service links ("Service A", "Service B", "Service C") pointing to `.example` addresses. Closing reverses the sequence: panel slides up over 300ms, image fades back, border and cross disappear. Only one score detail should be open at a time within the chapter; opening another closes the previous. Fictional examples: "The Glass Orchard" (2025), "Night Ferry" (2024), "A Winter Census" (2024), "The Cartographer's Daughter" (2023), "Harbour Lights" (2022), "Paper Storm" (2021), "The Salt Meridian" (2020), "Low Chorus" (2019), with invented synopses of two or three sentences and invented credit lines. Years descend through the grid, newest first.

## §7 Broadcast identities and commercials — ruled line items

Broadcast Identities and Commercials share a line-item pattern: a ruled list of about sixteen broadcast rows and a similar run of commercial rows. Each row is closed by a 1px bottom rule. Its header has 10px vertical padding (15px at 900px and above) and, at 576px and above, a three-column grid: a 150px year column in the book serif at 1rem, the programme or campaign title in the display serif at the large tier uppercase, and the plus square (3.2625vw) at the right. On mobile the header stacks to one column with the plus at the right. The whole header is the toggle; the plus rotates 45 degrees when open on the house transition.

The expanded body mirrors the score detail at smaller scale: a grid of one column on mobile (video placeholder 16:9, about 56.25vw tall) becoming two columns at 576px and above (video about 28.125vw tall), with a text column describing the commission in the book serif, a credits column, and generic listening or viewing links to `.example` addresses. Line-item images rest greyscale and, in the inverted state, are additionally inverted. Closing clears the video placeholder and slides the body up over 300ms, as measured in the page script. Fictional broadcast examples: "Morning Ledger" (daily news identity), "The Long Interview" (title sequence), "Field Notes" (documentary strand), "Night Desk" (late bulletin), "The Reading Room" (culture magazine). Fictional commercial examples: "Northwind Rail — Winter Timetable", "Alder & Pine — Furniture Film", "Civic Bank — First Account", "Marrow Foods — Harvest", each with a one-line description of the music's role and invented credits. No real broadcaster, brand, or programme names anywhere.

## §8 Records — cover grid

Records is the densest chapter: a grid of about fifty-six album and single covers, using the same column tiers as Scores (two, three, then four across; 10px gaps, 15px at 900px and above) and the same portrait-ratio item heights. Covers are greyscale placeholder boxes with the record title in the display serif at the large tier and the year beside or beneath it, also at the large tier. Hover and focus colourise the cover on the 300ms filter transition. Clicking a cover opens the same in-place detail as a score: bordered frame, image faded to opacity 0, diagonal cross, rotated plus, and a panel — here a three-column grid at 900px and above — holding a description of the record, full fictional credits (performers, studio, label invented for the build), and a links column of generic listening services at `.example` addresses. Fictional examples: "Signal and Salt" (2025), "The Glass Orchard — Original Score" (2025), "Low Chorus" (2023), "Paper Storm" (2021), "A Field of Static" (2020), "First Light Ensemble" (2018), "Winter Census" (2016), "Harbour Lights — Themes" (2014). The grid reads as a discography wall: uniform boxes, no featured or enlarged entries, no prices, no buy buttons.

## §9 Concerts — dated list and photograph strip

The Concerts chapter opens with its title and plus like every chapter, then a list padded 10px vertically (15px at 900px and above). The layout is two-part: a long dated archive of past performances grouped by year, and a column of concert photographs. On mobile the photographs come first (the photo column is ordered before the list); at 900px and above the list takes the left and the photographs sit right, pulled up beside the chapter title with right padding clearing the plus square. Each archive line is book-serif text: a day/month date, an invented ensemble or project name, and an invented venue and city, for example "14/03 The Low Chorus Ensemble: Harbour Hall – Northport". Years appear as their own lines between groups, descending from the present into earlier decades; the list is long — dozens of lines — and that density is intentional. Do not truncate it to a highlights reel, and do not invent real venues or cities.

The photograph column holds about twenty greyscale photo placeholders with small captions (ensemble and fictional venue). Photographs rest in greyscale; when the chapter is active they colourise via the filter transition on the house curve, and inactive photographs do not accept pointer events. Captions sit under each image in small book-serif text. There are no ticket links, no upcoming-date callouts, and no map.

## §10 Info — biography, contact, credits

The final chapter, Info, contains three ruled sections. Each section is a grid — one column on mobile, widening at larger tiers — with 10px bottom padding (15px at 900px and above), 10px row gaps (15px at 900px and above), and a 1px bottom rule. Section headings pair a display-serif word at the large tier with a plus that rotates 45 degrees when open and greys on hover, exactly like chapter headers.

- Biography: two or three book-serif paragraphs of invented biography — early training on an instrument, studies in orchestration and writing, years split between stage and studio, a count of concerts and records in round fictional numbers, and the range of work (film, television, theatre, advertising, radio, records). A second-language version may follow as a separate paragraph block; if included, keep it fictional and equivalent in content.
- Contact: a management block with an invented studio name, `management@marenvale.example`, and `+00 000 000 0000`; a social row of generic text links ("Photo Feed", "Video Channel", "Film Database") pointing to `.example` addresses. No icons, no embedded feeds.
- Credits: short labelled lines — "Design", "Code", "Typefaces" — each followed by an invented studio or person name, set in the book serif. Typefaces are credited by character description only, never by a real font name.

The page ends after the credits. There is no separate footer, no newsletter field, no copyright bar beyond what the credits section carries, and no back-to-top button; the sticky menu is the way back.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. A loading-spinner rotation observed during capture is an artifact and is excluded from the genuine motion counts and from this specification; no spinner or consent UI is replicated. Rendered evidence comes from the mobile viewport, where eighty animation starts were captured and seventy-eight were genuine after excluding two spinner artifacts; the desktop pass recorded no animation starts (only cancellations), so desktop motion rests on the measured stylesheet and script values, which are viewport-independent.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | House transition (body, menu container and items, playlist rows, poster/cover items and images, plus signs, concert images, generic transition class) | All properties: colour, opacity, transform, height, filter | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Rendered mobile + stylesheet measured |
| 2 | Poster / cover / concert image, hover, focus, or chapter active | Filter greyscale(1) → greyscale(0) | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Rendered mobile (46 full-duration starts) + stylesheet |
| 3 | Mobile menu items, open/close | Opacity 0 ↔ 1 | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Rendered mobile (14 starts) + stylesheet |
| 4 | Mobile menu container, open/close | Transform slide to/from rest | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Rendered mobile (8 starts) + stylesheet |
| 5 | Mobile menu inner row, open/close | Height between one-line limit and full | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet measured |
| 6 | Plus signs (chapter, poster, line-item, info), toggle | Rotate 0 ↔ 45deg | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet measured |
| 7 | Chapter / detail body, open | Height slide down | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet + script literal |
| 8 | Chapter / detail body, close | Height slide up, then state cleared after 300 | 300 | 300 before cleanup | cubic-bezier(0.7, 0, 0.3, 1) | Script literal |
| 9 | Open poster / cover frame | Image opacity → 0, border appears, diagonal cross appears | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet measured |
| 10 | Menu item / chapter header, hover | Colour to named grey | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet measured |
| 11 | Playlist row, hover / playing state | Colour change; glyph swap | 300 colour; glyph swap not recorded | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet measured |
| 12 | Light ↔ inverted state | Ground, text, link, rule colours swap; arrows and line images invert | 300 | 0 | cubic-bezier(0.7, 0, 0.3, 1) | Stylesheet measured; trigger not recorded |
| 13 | Menu anchor jump to chapter | Scroll to anchor | not recorded | 0 | not recorded | Observed navigation only |
| 14 | Active menu item follows scroll | Active state moves between items | not recorded | 0 | not recorded | Observed state change only |
| 15 | Introduction entrance | — | not recorded | 0 | not recorded | No entrance motion observed |
| 16 | Playlist progress / time update | — | not recorded | 0 | not recorded | Placeholder player only |

Notes: there is exactly one motion register. Every genuine transition measured — rendered, stylesheet, and script — is 300ms with `cubic-bezier(0.7, 0, 0.3, 1)` and no delay or stagger. Do not soften it per component, do not add slower fades for imagery, and do not stagger grid items. A handful of rendered image-filter starts reported fractional durations under 40ms; these are interrupted transitions restarting mid-flight, not a separate timing, and must not be implemented as one. Under reduced motion, all of the above become instant state changes with identical end states.

## Responsive

Measured breakpoints: 576px and 900px, both minimum-width tiers. The governing break is 576px, where the menu, grids, and introduction change character; 900px widens padding, gaps, and column counts.

- **Below 576px (390px phone)**: side padding 10px; nameplate and chapter titles both 10.8vw; menu collapsed to the active chapter name with a "Menu" button, expanding to a stacked column; introduction content starts at the top of its full-height space; playlist button 10vw; poster and cover grids two columns with 10px gaps and item heights around 44.33vw; line-item headers stack to one column; detail panels one column with 16:9 video placeholders around 56.25vw tall; concert photographs precede the dated list; plus squares 7.83vw.
- **576px and above**: menu becomes a full-width row of six chapter names ("Home" hidden), no Menu button; introduction content anchors to the bottom of its space; large tier drops to 4.5vw while the nameplate rises to 11.6vw; grids go to three columns with item heights around 33.25vw; line-item headers become the 150px / title / plus grid; detail panels become two columns with video placeholders around 28.125vw tall; plus squares 3.2625vw; playlist button 4vw.
- **900px and above**: side padding 15px; header, menu, and row vertical padding 15px; grids go to four columns with 15px gaps and item heights around 22.17vw; record detail panels gain a third column; concert list and photographs sit side by side with the photo column pulled up beside the title; introduction minimum height uses the smaller allowance.
- **Pointer capability**: greyscale-to-colour filter changes and grey hovers apply under hover-capable fine pointers; on coarse pointers the same states are reached by tap and by opening the item, and every toggle remains a full-width or full-box target.
- **Reduced motion**: house transitions become instant; menu, chapters, and details still open and close with identical end states; images may rest in colour or greyscale but must not animate between them.
- Honest limits: rendered motion evidence was captured on the mobile viewport only; the desktop pass produced no animation starts, so desktop behaviour is specified from the measured stylesheet and script values rather than rendered events. Landscape phones, foldables, and very tall desktop windows were not separately verified. The introduction height depends on dynamic viewport units; test against mobile browser chrome collapsing. The trigger for the inverted state was not recorded — implement it as a state the page can be placed in (for example a discreet toggle in the menu) and mark the trigger as an estimate, keeping the measured colour swap itself exact.

## What does not exist

- No cookie/consent banner, no privacy notice, no newsletter modal, no chat widget, no exit-intent overlay.
- No hero photograph, no portrait, no strapline, no call-to-action buttons, no scroll indicator.
- No colour anywhere in the interface: no accent, no tinted section bands, no gradients, no coloured links.
- No cards, shadows, rounded corners (except the circular playlist button), badges, ratings, prices, or buy buttons.
- No search, filtering, sorting, or pagination; the archive is one chronological scroll.
- No testimonials, press quotes, client logo wall, statistics band, or awards shelf.
- No blog, journal, or news section; no social feed embed; no map.
- No separate footer, no back-to-top button, no breadcrumb.
- No autoplay audio or video with sound; players are labelled placeholders that respond only to an explicit press.
- No real photography, artwork, recordings, names, productions, venues, or contact details — labelled placeholders and fictional copy only.

## Build

Single-page app or server-rendered page with small interactive islands. Structure: nameplate header, sticky chapter menu, introduction with playlist, then six chapters — Scores poster grid, Broadcast Identities line items, Records cover grid, Commercials line items, Concerts list with photograph column, Info sections — each chapter and detail independently expandable. Coordinate state through a small store: `menuOpen`, `activeChapter`, `openChapters`, `openScoreId`, `openRecordId`, `openLineId`, `playingCueId`, `inverted`.

Implementation notes: define the two measured hex values and the named hover grey as the only colour tokens, with the inverted state swapping ink and paper roles wholesale. Set the root size to 18px, the display tier to 4.5vw / 10.8vw and the nameplate to 11.6vw / 10.8vw across the 576px break, and derive poster heights from column width at the measured portrait ratio so the grid never leaves ragged gaps. Apply the single house transition — 300ms, `cubic-bezier(0.7, 0, 0.3, 1)`, no delay — to colour, opacity, transform, height, and filter on every interactive element, and script body slide-up/slide-down at the same 300ms with state cleanup after a further 300ms on close. Track the active chapter from scroll position for the menu; on mobile keep only the active name visible while collapsed. Fonts: one ligature-rich display serif and one quiet book serif, weight 400 only, uppercase display tier at line-height 0.9. Keyboard: skip link first, then nameplate, menu button and links, playlist rows as buttons, chapter headers as buttons with expanded state, poster and cover boxes as buttons, line-item headers as buttons, info headings as buttons; Escape closes the mobile menu and returns focus to its button. Performance: placeholders only, animate transform/opacity/filter/height, and never let animation block first paint of the nameplate or menu. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: nameplate at 11.6vw over a 1px rule, sticky menu beneath it with six chapter names, then a tall empty introduction field with role labels, statement, and playlist anchored low. No photograph, no banner, no colour anywhere.
2. Menu: scrolling moves the active state between chapter names; hovering an item greys it over 300ms; clicking jumps to the chapter with its title clear of the sticky menu. At 390px the menu shows only the active name plus "Menu"; pressing it expands height, slides the column in, and fades items to full opacity, all at 300ms with the house curve.
3. Playlist: about ten ruled rows with circular buttons, uppercase titles, durations, and category labels; pressing a row toggles its playing glyph and shows the audio placeholder; no sound ever autoplays.
4. Chapters: each title sits at the large tier with a plus at the right; toggling rotates the plus 45 degrees and slides the body over 300ms; hovering the header greys the title.
5. Scores and Records: grids run two, three, then four columns across the 576px and 900px breaks; covers rest greyscale and colourise on hover/focus over 300ms; opening one borders the frame, fades the image out, shows the diagonal cross, and expands the detail panel with video placeholder, synopsis, credits, year, and generic `.example` listening links; opening another closes the first.
6. Broadcast and Commercials: ruled rows with year, uppercase title, and plus; expansion reveals the video placeholder, description, credits, and links; closing clears the placeholder and slides up over 300ms.
7. Concerts: a long year-grouped dated list of invented performances beside greyscale photograph placeholders that colourise while the chapter is active; on mobile the photographs come first.
8. Info: biography, contact with `.example` email and placeholder phone, generic social links, and design/code/typeface credits, each under its own rotating-plus heading; nothing follows the credits.
9. Inverted state: ground, text, links, and rules swap black and white wholesale over 300ms, concert arrows and line images invert, and no third colour appears in either state.
10. Responsive and content audit: at 390px titles are 10.8vw, grids are two columns, and there is no horizontal page scroll; at 1440px the nameplate is 11.6vw and grids are four columns; the palette contains only the two measured hex values plus the named hover grey; no real person, production, broadcaster, label, venue, or place names anywhere; every email and link is `.example`; every image, poster, cover, and player is a labelled placeholder; no consent, newsletter, or chat UI exists.
