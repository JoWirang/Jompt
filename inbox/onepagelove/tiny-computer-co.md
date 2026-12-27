---
title: Typecase Works — Useful Things, Well Made
sourceUrl: https://tinycomputer.co/
siteType: Tech & SaaS
author: agot
tags: software studio, typewriter, visual library, mono type, waitlist
---
# Typecase Works — Useful Things, Well Made

## Role
You are a senior front-end engineer and typographic designer building a single-page site for a fictional small independent software studio. The whole page is a piece of typesetting: a serif display face for the studio name, a mono face for everything else, a typewriter caret that types the lead sentence character by character, and a slowly scrolling gallery column. You reproduce exact sizes, exact timing, and honest placeholder media, with every name, product, date, and sentence invented for this build.

## Goal
Build a quiet, paper-white studio homepage that opens with the studio name and a typed lead sentence, shows a self-organising visual-library product inside a desktop-window frame with a sidebar of collections, offers a waitlist email field, lists four dated product updates, lists thirteen dated journal notes, and closes with a short sign-off and a copy-email button. The page must feel like a printed specimen sheet at desktop width and stay calm and readable at 390px wide.

## Rules
- Use only the fictional names, copy, people, products, and counts written in this specification. Invent no real company, client, person, place, award body, platform, or publication.
- Every image, screenshot, portrait, logo, and moving-media slot is a labelled placeholder box with the exact label given in its section. Do not fetch stock media, hotlink media, or draw a fake photograph.
- Where this specification says a labelled video placeholder, render a still box with a centred play triangle drawn in CSS and the label beneath it. Do not add an autoplaying media element for that slot.
- Contact links use the reserved example domain exactly as written, and never place such an address at the end of a sentence. Write link text around it so punctuation never touches the domain.
- Show no telephone number, no postal address, no map pin, and no price symbol anywhere. Budget choices are written as words and counts only.
- Keep every heading, label, button, and form field keyboard reachable, with a visible focus ring of 2px solid currentColor offset by 3px.
- Honour reduced motion exactly as each motion row states. No animation may block reading, hide content permanently, or require hover to reveal essential copy.
- Build one self-contained page. No external font file, script library, stylesheet, tracker, or media request is required; system font stacks named below are sufficient.

# Replica Specification

## §1 Palette and type
- Paper background: #fefdfb. Primary ink: #1c1c1c. Pure black for the window frame text: #000000. White card surface: #ffffff. Hairline divider: #eaeaea. Soft shadow tint: #0000000a. Deeper shadow tint: #0000001a. Selection wash: #00000014.
- Accent yellow, used for the caret block and one highlight chip: #ffd500, with a soft variant #ffd50066 for a translucent highlight behind typed text. Window control dots: red #ff736a, amber #febc2e, green #19c332. One violet tag inside the gallery: #b335d4. Dark-mode ink surface, only if the visitor prefers dark: #171717 background with #ffffff text, and dark hairlines #ffffff14.
- Display stack: a serif face in the Georgia family, then ui-serif, then Georgia, then serif. Body and mono stack: a mono face, then ui-monospace, then Menlo, Consolas, monospace. Symbol glyphs for sidebar icons come from a symbols stack with system fallback; in this build draw each icon as a small inline SVG shape instead of relying on a symbol font.
- Body size token: 18px, line-height 1.55. Hero size token: the smaller of the viewport-derived size, computed as viewport width minus twice the side padding, divided by 5.2169, times 0.99, and a cap of 51px times a heading scale of 1.1 on small screens, rising to a cap of 98px times 1.1 at the wide breakpoint. In plain terms: about 56px on a phone, about 108px on a wide desktop. Note title size equals the hero size on small screens and 67px times 1.1, about 74px, at the wide breakpoint.
- Lead sentence: 19px mono, line-height 1.6, maximum width 62 characters. Update and journal rows: 17px mono. Sidebar labels: 13px mono. Sidebar counts: 12px mono in muted ink. Caption and footer microcopy: 11px mono, letter-spacing 0.04em. Character cell width token: body size times 0.6, which is 10.8px at the 18px body size; the typed lead advances one cell per character.
- Side padding token: one baseline unit of 24px on small screens, two baseline units, 48px, at the wide breakpoint. Maximum content width: 1108px for the text column, with the product window allowed to reach 1240px. Corner radius: 12px for the product window, 8px for gallery tiles, 999px for pills, 6px for fields.

## §2 Header and typed hero
- Top area, padding 48px side padding token, no fixed bar and no navigation menu. First line: the studio name Typecase Works in the serif display face at the hero size, weight 400, letter-spacing -0.02em, ink #1c1c1c. Second line, same size and face: Useful things, well made. Third line, mono at 19px with wide letter spacing applied per character span: A small, independent software studio.
- Under the name block, the typed lead paragraph at 19px mono: Shelfmark is a visual library that organises itself. It understands what is in your images, makes everything searchable, and groups related ideas together automatically. Built for desktop, tablet and phone. Each character is a span; characters appear one at a time with a yellow caret block sitting on the next character position, exactly as rows one to four of the motion table describe. The full sentence must be present in the document for assistive technology from the start, with the visual reveal layered on top.
- A resting caret remains after typing finishes: a 10.8px wide, 19px tall block in #ffd500 blinking on the caret cycle in the motion table. No hero image, no hero video, no call-to-action button in this block; the waitlist field in section four is the first action.

## §3 Product window and gallery
- A desktop-window frame, radius 12px, background #ffffff, border 1px solid #eaeaea, shadow 0 24px 64px #0000001a. Title bar height 44px with three 12px dots in #ff736a, #febc2e, #19c332 at the left, a centred mono 13px window title Shelfmark Library, and a search field at the right, width 220px, height 28px, radius 6px, placeholder text Search.
- Inside, a two-pane layout. Left sidebar width 240px, background #fefdfb, border-right 1px solid #eaeaea, padding 16px. Sidebar rows, each height 32px, radius 6px, icon 16px, label 13px mono, count right-aligned 12px: All screens 129, Favourites 0, Uncategorised 0, then a Collections heading in 11px uppercase muted, then Icons and logos 13, Illustration 9, Objects 19, Photography 18, Print 19, Spaces 23, Typography 17, Interface 11. The All screens row carries the selection wash #00000014. Counts are invented for this build and must stay exactly as written.
- Right pane: a masonry-style gallery of placeholder tiles in three columns, gap 12px, padding 16px, inside a clipped viewport height 560px desktop. The tile column scrolls upward in an endless loop per motion row five. Tiles are labelled placeholder boxes with varied aspect ratios between 1 by 1 and 3 by 4, fills cycling through #eaeaea, #e9f3e8 style pale washes are not used here, so use #f4f4f5, #ffd50066, #ffffff with dashed border, and one tile tagged with a #b335d4 chip labelled Colour study. Tile labels, repeating in order: Interface capture placeholder, Poster placeholder, Object photograph placeholder, Type specimen placeholder, Room photograph placeholder, Logo sheet placeholder, Illustration placeholder, Print cover placeholder.
- The served page this specification is modelled on contained twenty video elements inside its gallery; here, four of the gallery tiles are labelled video placeholders with a CSS play triangle, labelled Interface film placeholder, Object film placeholder, Room film placeholder, and Print film placeholder, and there is no real video element anywhere on the page. The remaining tiles are still placeholders.

## §4 Waitlist
- Below the product window, a waitlist block, maximum width 640px. Label at 17px mono: Join the waitlist. A row with an email field, height 48px, radius 6px, border 1px solid #eaeaea, padding 0 16px, 17px mono, placeholder text you at studio.example written so the example domain is never sentence-final, and a submit pill, height 48px, padding 0 24px, background #1c1c1c, text #ffffff, label Join.
- Submitting a valid address swaps the row for the confirmation text You are on the list. We write rarely, and only when there is something to try. in 17px mono, with the yellow caret block resting after the final full stop. Invalid input shows the error text That address looks incomplete. Try again. in #1c1c1c with a 2px #ffd500 underline. No network request is made and no address is stored.

## §5 Product updates
- A dated update list, maximum width 760px, separated from the waitlist by a 1px #eaeaea rule and 64px of space. Four rows, each a mono line at 17px with a date label width 96px, an arrow glyph, then the update text. Rows in order: 12 Aug, Improved multi-select drag states. 7 Aug, Made library importing faster. 29 Jun, Buttery smooth gallery navigation. 19 Jun, Cloud library support.
- Rows are plain text, not links. Hovering a row washes its background with #0000000a over the timing in motion row seven. A short rule of three em dashes on its own line, mono 17px muted, closes the list.

## §6 Journal notes
- A journal list in the same measure, headed only by a three-em-dash rule line. Thirteen rows, date label width 96px, title at 17px mono, each row a link to an in-page anchor. Rows in order: 28 Oct, Living with it. 1 Sep, A good default is worth a dozen settings. 28 Aug, Software can be finished. 27 Aug, Build enough to learn. Then learn. 24 Aug, Shipping turns opinions into evidence. 19 Aug, A visual library should reward wandering, not just searching. 12 Aug, I have spent an unreasonable amount of time looking at type. 12 Aug, Spent most of the day removing things. 8 Aug, The first eighty percent of an app is straightforward. The last twenty percent is another eighty percent. 7 Aug, Drew seventeen small computer faces today. Kept the first one. Plus three further invented rows to reach thirteen: 2 Aug, Names are user interface. 26 Jul, Delete the settings page. 19 Jul, Small tools, sharp edges.
- Under the list, a text link All thirteen entries with a right arrow, 17px mono, underline offset 4px. Then a closing three-em-dash rule line. Note titles are invented for this build; keep them exactly as written, including the spelled-out percentages.

## §7 Sign-off and footer
- Sign-off block, padding 96px 0 64px. Serif display line at the note title size: Still small. Under it, a copy-email row: the text made at typecase.example inside a sentence that continues after the address, followed by a pill button labelled Copy email, height 40px, border 1px solid #1c1c1c, background transparent, 15px mono. Clicking copies the address and swaps the button label to Email copied for 2000ms, then back.
- Footer microcopy row, 11px mono muted, separated by a 1px #eaeaea rule: Typecase Works, Useful things well made, and the line No tracking, no newsletter, no noise. No postal address, no telephone number, no social icons, no map.

## §8A Motion Table
Capture honesty note: rendered values below come from a headless browser capture using a commit wait after plain load and domcontentloaded waits timed out; the capture recorded eighty genuine animation events, all from the typewriter system and the gallery loop, and no consent, loader, spinner, skeleton, player, or challenge artefact was counted. The mobile pass in that capture returned an empty body height because the commit wait fired before first paint, so mobile sizing in the Responsive section comes from the stylesheet media queries and is labelled as such. Rows marked CDP-rendered use rendered durations, delays, and easings exactly as captured; the per-character held times varied between 29ms and 47ms with delays accumulating from about 1590ms to about 3177ms, which is the typing rhythm specified in row two. Rows marked CSS-measured come from stylesheet declarations for states the capture did not trigger, including the print and turn keyframe families. Library for every row: plain CSS keyframes and transitions only; free alternative is the same CSS with no dependency, and no script is needed for the typing reveal if character spans carry inline custom properties for delay and held time. Reduced-motion fallback for every row: under a reduced-motion preference the stylesheet already removes the gallery loop and the typing animations, so show the full lead sentence at once, keep a static yellow caret block, and stop all blinking.

| Row | Source | Trigger | Element and property | From to | Duration delay stagger | Easing | Scroll behaviour |
|---|---|---|---|---|---|---|---|
| 1 | CDP-rendered | Page load | Lead paragraph caret, background-color blink | #1c1c1c block to transparent and back | 1060ms cycle, delay 0ms, one and a half iterations during typing | steps(1, end) declared, rendered linear | None |
| 2 | CDP-rendered | Page load | Each lead character span, visibility reveal with caret block | hidden to visible, caret block moves one cell right per character | Held time 29ms to 47ms per character, delays accumulating 1590ms to 3177ms across the sentence, stagger equals each held time | steps(1, end) declared, rendered linear | None, runs once |
| 3 | CDP-rendered | Page load | Lead block container, held reveal | opacity 0 to opacity 1 held | 1590ms, delay 0ms | linear rendered | None |
| 4 | CDP-rendered | Typing finished | Resting caret after lead and after waitlist confirmation, background-color | #ffd500 block to transparent and back | 1060ms cycle, delay 3177ms for the lead caret, infinite | steps(1, end) declared, rendered linear | None |
| 5 | CDP-rendered | Page load, infinite | Gallery tile column, transform translateY | translateY 0 to translateY minus 50 percent, content duplicated once for a seamless loop | Rendered about 209686ms to 215263ms depending on column height, delay 0ms, infinite; declare duration from a loop token with a 60000ms fallback and scale it to content height so speed stays near 24px per second | linear | Independent of page scroll, pauses on hover over the window and under reduced motion |
| 6 | CSS-measured | Page load | Typed line turn and more-indicator keyframes, opacity and content swap | first line holds, then swaps to a continuation marker | 2120ms turn forwards, then 1060ms more-indicator cycle delayed 2120ms, infinite | step-end | None |
| 7 | CSS-measured | Hover | Update and journal rows, background-color | transparent to #0000000a | 150ms, delay 0ms | ease, declared as background-color 150ms with default easing | None |
| 8 | CSS-measured | Print | Print caret, print cut, and print done keyframes, opacity and transform | screen caret hidden, cut line appears, done marker settles | Durations follow the caret cycle of 1060ms, delay 0ms, print only | steps(1, end) | Print stylesheet only, never on screen |
| 9 | CSS-measured | Page load | Reverse typing keyframes for a deleted-word effect, visibility | visible to hidden per character | 1060ms cycle, delay 0ms, infinite where used | step-end | None, reserved for the journal heading if a word swap is added |
| 10 | CSS-measured | Focus | Email field and copy button, outline and background | border #eaeaea to #1c1c1c, button wash #0000000a | 150ms, delay 0ms | ease | None |

## Responsive
- Breakpoints measured from the stylesheet: small screens below 560px, mid screens from 810px, wide screens from 1108px, plus utility bands at 40rem, 64rem, 80rem, and 96rem that only adjust the gallery columns. Side padding is 24px below the wide band and 48px at and above it. Mobile sizing here is taken from those media queries because the capture mobile pass painted too late to measure, as noted in the motion table.
- Hero size follows the token in section one: roughly 56px at 390px wide, capped near 108px wide desktop. Note title size matches the hero on small screens and sits near 74px wide. Body stays 18px at every width; lead stays 19px; sidebar labels stay 13px.
- Product window: sidebar and gallery side by side at 810px and wider; below 810px the sidebar becomes a horizontal scrolling chip row above the gallery, counts hidden, gallery columns drop from three to two, and the clipped gallery height drops from 560px to 420px. Search field hides below 560px. Waitlist row stacks field above button below 560px, button full width. Date labels in update and journal rows shrink from 96px to 72px below 560px and titles wrap under the date if needed. No horizontal overflow at 390px.

## What does not exist
- No real video element anywhere, despite four labelled video placeholders in the gallery. No navigation menu, no account, no sign-in, no pricing, no download button, no app-store badge, no social icons, no chat widget, no cookie banner, and no analytics script.
- No blog article pages in this build; journal rows link to in-page anchors only. No search results behaviour; the window search field is decorative and filters nothing. No drag interaction in the gallery, no lightbox, and no image upload.
- No telephone number, no postal address, no map, and no newsletter form beyond the single waitlist field.

## Build
- One HTML file with embedded CSS and a small embedded script. Semantic landmarks: header for the name block, main, section per numbered part, footer. One semantic top-level heading for the studio name, the tagline as a styled paragraph, journal and update lists as real lists.
- Typing reveal: split the lead sentence into character spans in markup or with a tiny script, each span carrying inline custom properties for its delay and held time following row two, with the full sentence available to assistive technology through an aria-label on the paragraph and the spans hidden from assistive technology. Gallery loop: duplicate the tile column once, mark the duplicate aria-hidden, and set the loop duration from content height.
- Script duties only: waitlist validation and confirmation swap, copy-email button with label swap for 2000ms, and pausing the gallery loop on hover if CSS alone is not used. Everything else is CSS. Placeholder tiles use a 1px dashed border at 30 percent opacity and centred mono labels at 12px.

## Verify
- Measure at 1440px: studio name near 108px serif, body 18px mono, sidebar 240px, gallery clipped at 560px, side padding 48px. Measure at 390px: name near 56px, side padding 24px, sidebar as a chip row, no horizontal scrollbar.
- Count four labelled video placeholders and zero video elements. Count twelve sidebar rows with the exact counts written, four update rows, thirteen journal rows.
- Watch the lead type: caret block advances one 10.8px cell per character, held times feel uneven between 29ms and 47ms, resting caret blinks on a 1060ms cycle. Watch the gallery loop for a full minute and confirm no visible jump at the loop point.
- Tab through the page: waitlist field, join button, journal links, copy button all reachable with a visible focus ring. Submit an invalid then a valid waitlist address and check both messages.
- Enable reduced motion and reload: full lead sentence visible immediately, static caret, gallery still, no blinking anywhere. Print preview: caret hidden, cut line present, gallery shown as a static grid.
