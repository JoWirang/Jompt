---
title: Rowan Vale Motion Index
sourceUrl: https://www.iamconorrafferty.com/
siteType: Portfolio
author: tole
tags: motion-designer, project-index, colour-flood-rows, floating-preview, contact-panel
---

# Rowan Vale Motion Index

## Role

You are a front-end developer building a one-page portfolio index for Rowan Vale, a fictional senior motion designer. The page is almost aggressively plain at rest: a white field, a tiny sticky header, one small line of introduction, then a long ruled list of thirteen projects presented as a table of client, project, and year. All of the theatre is in the interaction layer — rows flood with saturated colour and grain under the pointer, a floating preview image trails the cursor across each row, link labels roll upward to reveal a blue-gradient clone of themselves, a small square cursor replaces the native pointer, and a full-screen contact panel slides up over a deep blue backdrop while the page behind it shrinks and dims. Build exactly this page and nothing beyond it: no case-study pages, no about page, no services, no testimonials, no blog, and no contact form.

## Goal

One self-contained page that reads like a printed index card and behaves like a showreel. At rest it is black text on white with hairline rules and very small type; the moment a visitor moves a pointer across it, colour, imagery, and rolling gradient type take over. Copy is short, dry, and in English throughout. Every project image, the logo mark, and any portrait are labelled placeholder panels described in words, because no real photography, logos, or client artwork are embedded. Motion timings in the motion table are recorded honestly from rendered capture, measured stylesheet values, and script literals, in that order of authority; where a timing is marked not recorded, the element changes state plainly with no invented duration. Load nothing external and play no audio or video.

## Rules

- Use only the fictional designer name, studio, clients, projects, places, and copy written in this prompt. No real brand, client, person, studio, or place name appears anywhere in the build.
- Keep the palette to the seven measured hex values in the palette section. Every other colour — including the remaining row flood colours — is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, grain, and placeholder fills.
- Motion must follow the values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals, which are labelled as such. Where a duration is marked not recorded, keep that element static or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the page settled at once, restore the native cursor, and remove rolling, flooding, preview, and panel animation.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@rowan-vale.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: still frame from a stadium title sequence".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The native cursor is hidden only where a fine pointer with hover is available and the custom cursor is active; touch and keyboard users always keep a usable pointer and visible focus.

# Replica Specification

## §1 Palette and type

The resting palette is black on white, and colour arrives only through interaction. The seven measured values are: paper white `#fff` for the page field, header, footer, and contact card; ink black `#000` for text, rules, and the resting cursor square; panel blue `#0052fe` for the full-screen backdrop behind the contact card; and a four-stop electric blue ramp used for rolling gradient text — sky `#0baefe`, royal `#1b4cfe`, violet-blue `#2911f7`, and mid blue `#4c71fc`. The gradient repeats so it can drift sideways while a label is rolled up. Each project row also owns a saturated flood colour shown only on hover — acid yellow-green, deep navy, bright cyan, ultramarine, magenta-plum, sky blue, violet, electric blue, acid green, lavender, coral red, burnt orange, and vivid green across the thirteen rows — named in words here and reproduced as flat saturated fields with a grain overlay, never as additional hex values in code comments or copy. Text on a flooded row flips to white, except on the lightest floods (the acid and cyan rows), where it stays black.

Type is a neutral grotesque sans in the Helvetica/Arial character family: tight, plain, medium weight, no display face anywhere. The base size is 18px with a 1.2 line height at weight 500, but most visible type is much smaller. Navigation, introduction, panel labels, and footer links are 12px on a 12px line. Project names are 18px on a 28px line on desktop and 14px on a 16px line on small screens. The tiny column labels above each project value are 9px, weight 400, letter-spacing 0.2px, with a 5px gap below. Body copy inside the contact panel is 16px on a 20px line. Nothing is uppercase by transformation; the small labels are written in title case ("Client", "Project", "Year") and read as quiet table headings. There are no heading elements in the visual hierarchy — size and position do all the work, and the largest text on the page is a project name.

Layout rhythm is built on a 25px side gutter (10px on small screens), a 60px header, a 130px gap before the introduction and again before the project list, and 30px of vertical padding inside each project row (20px on tablet and below). Corners are square everywhere except the cursor and any circular badge; there are no shadows, no cards, and no rounded panels in the resting design. Hairline rules separate the rows and sit above the footer.

## §2 Header

A sticky header, 60px tall, white, full width, with 25px side padding. At the left is a small square logo mark, 25px wide, a labelled placeholder ("Placeholder: geometric monogram logo mark"), wrapped in a clipped box the same size so the mark can roll like the text links. At the right, a horizontal navigation with 20px gaps holds four 12px links: Work, Vault, About, and Contact. The first three are in-page or .example links; Contact opens the contact panel described later. Every navigation label is a rolling label: the resting black word sits in an overflow-hidden clip with an identical blue-gradient clone directly beneath it, and on hover the pair rolls up so the gradient word replaces the black one. The header stays pinned while the list scrolls beneath it, with no border, shadow, or background change. On tablet widths and below the navigation links disappear and a single 12px Menu toggle appears at the right instead; it opens the same contact panel, whose top row then carries the page links. The toggle has generous invisible padding above and below its 12px text so the touch target is taller than the label.

## §3 Introduction line

Below the header, after roughly 130px of empty white, a single wrapping line of 12px text sits on the 25px gutter: "Rowan Vale — Sr. Motion Designer currently @ Northlight Studio". The studio name is a rolling gradient link like the navigation labels, set inline so the sentence wraps naturally on narrow screens with a small baseline gap between fragments. There is no headline, no portrait, no paragraph of biography, and no call to action. The emptiness above and below the line is the design: the page opens like the first line of a document, and the project index below carries all the weight. On small screens the gutter narrows to 10px and the line wraps to two or three lines without growing.

## §4 Project index

The core of the page is a vertical list of thirteen project rows, beginning about 130px below the introduction. Each row is a full-width link laid out as a three-column grid — client, project, year — in a 1fr / 2fr / 1fr proportion with 20px column gaps, 30px vertical padding, and the 25px side gutter. Every cell stacks a 9px label ("Client", "Project", or "Year") above an 18px value. A hairline rule separates each row from the next. The thirteen fictional entries, newest first, are:

1. Client "Aster Athletics" — Project "Thirty Years of the Comet" — Year 2026.
2. Client "Trailhead Running" — Project "Marathons: North + South" — Year 2026.
3. Client "Velocity Sport" — Project "The All-Star Weekend" — Year 2026.
4. Client "Signal Mobile" — Project "Arena Takeover" — Year 2025.
5. Client "Deep Field Labs" — Project "First Light" — Year 2025.
6. Client "Aster Athletics" — Project "The Invitational" — Year 2024.
7. Client "Canvas Footwear" — Project "Cruise Collection" — Year 2024.
8. Client "Velocity Sport" — Project "World Cup Send-Off" — Year 2023.
9. Client "Canvas Footwear" — Project "The Chocolate Factory Collab" — Year 2023.
10. Client "Velocity Sport" — Project "Forty Years of the Classic" — Year 2022.
11. Client "Velocity Sport" — Project "Live Lifestyle" — Year 2022.
12. Client "Summit Cycles" — Project "The Torch" — Year 2022.
13. Client "Northwind Software" — Project "Pride in Bloom" — Year 2021.

Each row carries a hidden flood layer behind its text: a flat saturated colour field with a fine monochrome grain overlay at half opacity in overlay blend mode, covering the whole row edge to edge. At rest the flood is fully transparent and the row is black text on white. On hover with a fine pointer, the flood fades in, the grain shows through the colour, and the text flips to white — or stays black on the acid and cyan rows. The row being hovered rises above its neighbours so its preview image can overlap the rows around it. Rows are links to .example project addresses; activating one is a plain navigation with no page-transition effect required by this specification.

## §5 Floating row preview

Attached to each row is a preview image that exists only while the row is hovered on a device with a fine pointer. The preview is a labelled placeholder panel ("Placeholder: still frame from the project film") in one of four measured shapes: a standard landscape panel 316px by 178px, a wide panel 334px by 167px, a portrait panel 212px by 265px, and a square panel 237px by 237px. Assign the shapes across the thirteen rows so the rhythm varies — mostly landscape, with a few portrait, square, and wide panels mixed in. The panel is centred on the pointer, offset by half its width and height, ignores pointer events itself, and sits above the flooded row. At rest it is transparent and scaled down to 0.9; on hover it fades and scales to full size, and it follows the pointer as it moves along the row. When the pointer leaves the row, the preview fades and shrinks away. On tablet widths and below, and on touch devices, previews do not exist at all — the rows are plain ruled text. The preview imagery in the reference carries a subtle scroll-stretch and a pointer ripple effect on some media; those effects were not observed in rendered capture on this page and are not required — a still placeholder panel with the fade and scale above is the complete requirement.

## §6 Footer

After the last row, a white footer on the same 25px gutter. A hairline divider sits at its top. Below it, a two-column row with 50px of padding above and 70px below: at the left, the small logo mark again as a rolling link back to the top of the page, with the line "© Developed by Rowan Vale. All rights reserved." in 12px; at the right, a row of rolling 12px links — Email, Instagram, Behance, LinkedIn — spaced widely with a fluid gap that shrinks on narrower screens, all pointing to .example addresses. On tablet widths the footer stacks into one column with the links left-aligned under the brand block and 35px vertical padding. The footer logo link fades its opacity on hover. There is no newsletter field, no sitemap, and no back-to-top button beyond the logo link itself.

## §7 Contact panel

Contact and Menu open a full-screen panel that behaves like a sheet of paper laid over the page. Behind it, the entire page shell scales down slightly and dims, and a flat panel-blue backdrop fills the viewport. The card itself is white, square-cornered, inset 25px from every viewport edge (10px on small screens), with 25px internal padding, a maximum height just inside the viewport, and its own vertical scrolling when content overflows. Inside, a twelve-column grid with 25px gutters organises the content. The top row spans the full width at 12px: the logo mark and page links (Work, Vault, About) at the left on desktop, and a rolling Close label at the right. Lower down, offset by about 120px of empty space, a statement block spans four columns in 16px body type: "Don't be shy. Have a project, an idea, or just want to say hello? Let's talk." Beneath a hairline divider, a vertical stack of rolling links — Email, Instagram, Behance, LinkedIn — with 14px gaps. A place-and-time block reads "Boulder, CO" (a fictionalised stand-in location; keep it generic), "Local time" with a live clock value, and a small status light indicating working hours. The designer's name appears again at the foot of the card with the same copyright line as the footer. On tablet and below the grid collapses to a single column, the statement's top offset shrinks to about 60px, and the link stack follows beneath it.

The panel traps keyboard focus while open, closes on the Escape key, returns focus to the control that opened it, and locks page scrolling behind it. While the pointer is over the blue backdrop outside the card, the custom cursor becomes a small white X, signalling that clicking there closes the panel; clicking the backdrop does close it. Opening and closing are choreographed as described in the motion table: the card rises from below the viewport, the backdrop fades in, the page shell shrinks and dims, a hairline draws across, and the card's contents rise and fade in with a small stagger. Closing reverses the sequence faster, with the card dropping away and the shell restoring.

## §8 Custom cursor and rolling labels

On devices with a fine pointer and hover, the native cursor is hidden and replaced by an 8px black square that follows the pointer, centred on it. It appears once the pointer first moves over the page. Over any link or button, the square grows to a 25px hollow outline square — transparent fill, black border — and over a flooded project row or the blue panel backdrop its border turns white so it stays visible. Over the panel backdrop outside the card it becomes a 15px white X instead, unless it is simultaneously over a link, in which case the hollow square wins. The square's size, margins, fill, and border colour all transition together; the exact timings are in the motion table, including a short delay when shrinking back and no delay when growing.

Rolling labels are the page's signature micro-interaction and appear on the navigation, the studio link in the introduction, the footer links, the panel links, the Close label, and the logo mark. Each label is two copies of the same word stacked in an overflow-hidden clip: black at rest, blue-gradient below. On pointer entry the stack rolls up by its full height so the gradient copy takes the resting copy's place, and while it is up, the gradient itself drifts sideways through its repeating stops. On pointer exit the stack rolls back down and the drift stops. If the pointer leaves mid-roll, the label finishes rolling up first, then rolls back. Touch devices never see the roll; labels rest in black.

Smooth scrolling with a gentle inertial glide is part of the reference feel on desktop. Implement it only if it can be done without breaking keyboard scrolling, anchor jumps, or reduced-motion preferences; otherwise native scrolling is an acceptable, honest substitute, and no timing is claimed for it in the motion table.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then script literals, which are labelled "(script literal)". A brief white name-roll loading cover exists in the reference; it is a loader and is excluded from this specification — the page must simply arrive readable, with no loading screen built. Consent-related artifacts: none were observed, and no consent control was clicked during capture.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Custom cursor square | Pointer enters a link or button | Grows 8px to 25px, fill becomes transparent, margins recentre | 200ms, no delay | ease | Rendered capture (desktop) |
| Custom cursor square | Pointer leaves a link or button | Shrinks 25px to 8px, fill returns to black | 200ms after 80ms delay | ease | Rendered capture (desktop) |
| Custom cursor square | First pointer movement on page | Fades from transparent to opaque | 200ms | ease | Rendered capture (desktop) |
| Footer logo link | Hover / scroll reveal | Opacity fades | 200ms | ease | Rendered capture (mobile) |
| Project row flood layer | Row hover (fine pointer) | Saturated colour and grain fade in behind text | 350ms | not recorded (stylesheet default) | Measured stylesheet |
| Project row text | Row hover | Colour flips black to white (stays black on light floods) | 350ms | not recorded (stylesheet default) | Measured stylesheet |
| Floating row preview | Row hover | Fades in and scales 0.9 to 1, centred on pointer | Opacity 200ms; transform 350ms | not recorded (stylesheet default) | Measured stylesheet |
| Rolling label stack | Pointer entry / exit | Rolls up by full label height to gradient clone, rolls back on exit | 700ms each way | Strong ease-out curve (script literal) | Script literal |
| Rolling label gradient | While label is rolled up | Gradient position drifts sideways through repeating stops | 4000ms, linear, until roll-back | Linear (script literal) | Script literal |
| Contact panel backdrop | Panel opens | Panel-blue backdrop fades in | 600ms (script literal) | Ease-out (script literal) | Script literal |
| Page shell behind panel | Panel opens | Scales to 0.92 and dims to 0.55 opacity | 900ms (script literal) | Ease-in-out (script literal) | Script literal |
| Contact card | Panel opens | Rises from below viewport into place, starting 100ms in | 1000ms (script literal) | Strong ease-out (script literal) | Script literal |
| Panel hairline | Panel opens | Draws across from left, starting 450ms in | 900ms (script literal) | Ease-out (script literal) | Script literal |
| Panel contents | Panel opens | Items rise 16px and fade in, staggered, starting 400ms in | 700ms each, 35ms stagger (script literal) | Ease-out (script literal) | Script literal |
| Panel contents | Panel closes | Items fade out | 250ms (script literal) | Ease-in (script literal) | Script literal |
| Panel hairline | Panel closes | Retracts toward the right | 600ms (script literal) | Ease-in (script literal) | Script literal |
| Contact card | Panel closes | Drops below viewport, starting 50ms in | 700ms (script literal) | Ease-in (script literal) | Script literal |
| Page shell behind panel | Panel closes | Restores scale and opacity, starting 100ms in | 800ms (script literal) | Ease-in-out (script literal) | Script literal |
| Panel backdrop | Panel closes | Fades out, starting 400ms in | 500ms (script literal) | Ease-in (script literal) | Script literal |
| Cursor X over backdrop | Pointer leaves backdrop area | X state clears after a short hold | 60ms hold (script literal) | Not applicable | Script literal |
| Panel clock | Panel open | Local-time value refreshes | Every 30000ms (script literal) | Not applicable | Script literal |
| Row preview scroll-stretch / ripple | Scroll / hover | Not observed in rendered capture on this page | not recorded | not recorded | Not recorded — omit |
| Page arrival / loading cover | Page load | Excluded loader; page arrives readable | not recorded | not recorded | Excluded |
| Smooth-scroll glide | Wheel scroll | Gentle inertial glide if implemented | not recorded | not recorded | Not recorded |

## Responsive

Breakpoints are measured at 991px, 767px, and 479px. At 991px and below, the header navigation links hide and the Menu toggle appears; the contact panel grid collapses to one column. At 767px and below, project rows switch from three columns to two (client and project, with the year wrapping beneath), row vertical padding drops from 30px to 20px, project names shrink to 14px on a 16px line, the floating previews and custom cursor are removed entirely, row text no longer flips colour on hover, and the footer stacks into one column. At 479px and below, side gutters narrow from 25px to 10px across header, introduction, rows, and footer, and the contact card inset and padding shrink to 10px and 20px. The introduction line and panel statement wrap naturally at every width; nothing is truncated and no horizontal scrolling occurs. Rendered capture verified the desktop layout at 1440 by 900 and the mobile layout at 390 by 844, including the Menu toggle opening the panel on mobile; intermediate widths between the breakpoints are described from measured stylesheet rules only and were not separately rendered.

## What does not exist

There is no hero image, portrait, headline, or biography paragraph on this page. There are no project thumbnails in the resting layout — imagery appears only as the floating hover preview. There is no about section, services list, client logo wall, testimonial, award list, blog, newsletter form, contact form, map, or social feed. There is no loading screen, splash, or intro gate in the build, and no consent or cookie banner of any kind. There is no dark mode, no language switcher, and no search. Case-study, vault, and about destinations are .example links only; no further pages are built.

## Build

Build one self-contained page with semantic landmarks: a sticky header, a main region containing the introduction line and the project list as a list of links, a footer, and the contact panel as a dialog. Use plain CSS custom properties for the seven palette values and the 25px gutter, and a small script for the custom cursor, rolling labels, floating previews, and panel choreography. Placeholder panels are flat labelled boxes with a one-line description of the intended still frame; they must not load external imagery. Keep every row's flood colour as a named saturated field with a grain overlay made from an inline noise texture or CSS pattern, without introducing new hex values in copy. Ensure the panel is fully keyboard operable, focus is trapped and returned, Escape closes it, and reduced-motion preferences disable the cursor replacement, rolls, floods, previews, and panel animation while leaving all content readable. The page must be complete and legible with JavaScript disabled: black text on white, all thirteen rows visible, footer links present, and the contact details reachable as plain links.

## Verify

Check that the resting page is black on white with a 60px sticky header, one 12px introduction line, thirteen ruled project rows in client/project/year columns, and a hairline footer with four links. Hover each row with a fine pointer and confirm the flood colour and grain fade in over 350ms, the text flips appropriately, and a correctly shaped preview panel fades and scales in centred on the pointer. Hover navigation and footer labels and confirm the 700ms roll to the drifting blue gradient and the roll back on exit. Confirm the cursor square grows to a hollow 25px outline over links in 200ms and shrinks back after an 80ms delay. Open the contact panel from Contact and from the mobile Menu toggle; confirm the blue backdrop, the shrinking dimmed page, the rising card, the drawing hairline, and the staggered contents, then close it by Close, by backdrop click, and by Escape, with focus returned each time. Resize through 991px, 767px, and 479px and confirm navigation, row columns, previews, cursor, and gutters change as specified with no horizontal scroll. Finally, enable reduced motion and confirm the page is static, readable, and uses the native cursor, and disable JavaScript and confirm all content remains present.
