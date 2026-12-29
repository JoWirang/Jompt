---
title: Novalume Works — Light, Optics and Laboratory Systems
sourceUrl: https://kvant.com
siteType: Business & Services
author: tole
tags: corporate, optics, red-white, tile-grid, banner-carousel
---

# Novalume Works — Light, Optics and Laboratory Systems

## Role

You are a front-end developer rebuilding a single corporate homepage for a fictional maker and distributor of light, optics, laboratory and teaching equipment. Build one self-contained page that a visitor can open and immediately understand: who the company is, what twelve fields it works in, what is new, and how to reach its offices. Everything on the page is invented for this replica — the company name, the people, the addresses, the news item and every line of copy are fictional, and all imagery is represented by clearly labelled placeholder boxes rather than real photographs or logos.

## Goal

Recreate the structure, rhythm and behaviour of a practical, engineering-led company homepage: a plain white header with a wordmark and a horizontal menu, a wide photographic banner that changes on a timer and in response to the category tiles beneath it, a centred slogan, a grid of twelve white category tiles that turn red when active or hovered, a four-column information band (events, about, news, contacts), and a solid black footer. The page should feel like a catalogue cover rather than a marketing landing page: dense with real destinations, light on decoration, and dominated by white space, black text and one strong signal red.

## Rules

- Use only the fictional brand "Novalume Works" and the fictional copy supplied in this specification. Do not use any real company name, real address, real phone number or real email address anywhere on the page.
- Every link must point to a placeholder address on the reserved example domain, for example https://novalume.example/light-projectors, and every email address must end in .example, for example hello@novalume.example.
- Every image, icon, map and logo is a labelled placeholder box: a flat rectangle with a thin border and a short centred label such as "Banner image — light projectors" or "Icon — microscopes". Do not load external images, icon fonts or stock photography.
- Use only the measured colours listed in §1. Do not introduce additional accent colours, gradients beyond the one described for active tiles, or decorative shadows beyond the soft tile shadow described.
- Do not add a cookie banner, consent bar, newsletter popup, chat widget, preloader, testimonial carousel, pricing table or any section that is not described here.
- Motion must follow §8A exactly. Where the table says "not recorded", do not invent a duration or easing; either make the change instant or leave it unanimated.
- Keep the page fully usable with a keyboard: tiles and menu items are real links, focus states are visible, and the banner rotation must not trap or move focus.

# Replica Specification

## §1 Palette and type

The palette is a measured, deliberately narrow set built around white, black and one signal red:

- Signal red `#e12621` — links, the active and hovered category tiles, small uppercase eyebrow labels, primary buttons and the main page heading colour.
- Deep red `#a22b28` — the hover and focus state of primary buttons only.
- Mid red `#cf2e2e` — the hover colour of the information-band headings only.
- Black `#000` — body text, menu text, heading rules and the entire footer background.
- Mid grey `#666` — secondary text, tab labels and quiet annotations.
- White `#fff` — page background, tile background and all text on red or black.
- Off-white `#f9f9f9` — the hairline border around resting category tiles.

That is the complete colour vocabulary: seven values, no others. The one permitted gradient is the active-tile fill, running from a darker red at the bottom to a brighter red at the top, close enough to the signal red that it reads as a single red surface with slight depth. Tiles carry a soft, offset drop shadow in translucent grey; nothing else on the page is shadowed.

Typography is a single geometric-humanist sans-serif family used at four weights: regular for body copy, medium for menu items and tile labels, bold for headings, and extra-bold for eyebrow labels, the slogan emphasis and footer headings. Headings are compact — the largest heading is roughly twenty-six pixels, section headings about twenty, footer headings about fourteen — and body copy sits around fourteen to sixteen pixels with justified alignment in the information band. Uppercase is used sparingly: eyebrow labels, footer column headings and the category names inside the banner area. Letter-spacing stays normal; the character of the type comes from weight contrast, not tracking. Do not name or load a proprietary typeface; a clean system sans with similar proportions is correct.

## §2 Header and primary navigation

The header is a plain white band with no border and no shadow. On the left sits the wordmark: a placeholder box roughly three times as wide as it is tall, labelled "Novalume Works wordmark", set in from the left edge by about four percent of the viewport width and vertically centred in the band. On the right, positioned near the top-right corner, is a single row of medium-weight black menu links with generous horizontal padding: Home, Company Profile, Certificates, Supported Projects, Exhibitions, News, Contacts. A second, quieter utility row sits with or just beneath the main menu containing three small links — Intranet, Webmail, File Uploader — and a small language flag placeholder box at the far right labelled "Language". Menu links are black at rest and gain an underline on hover; they do not change colour. One menu item, Company Profile, owns a dropdown: on wide screens hovering it reveals a white, slightly translucent panel directly beneath, listing Company Profile, Certificates, Supported Projects and Exhibitions as stacked links; hovering a dropdown row fills it with the signal red and turns its text white. The dropdown appears and disappears instantly, with no measured animation. There is no search box, no call-to-action button and no sticky behaviour in the header; it scrolls away with the page.

## §3 Banner and slogan

Directly under the header is a full-width banner area with no side margins: a wide, shallow photographic strip, roughly five and a half times as wide as it is tall, represented by a labelled placeholder box whose label changes with the active category, for example "Banner image — light projectors". Twelve banner states exist, one per category in §4, and exactly one is visible at a time; the others are hidden. The banner is itself a link to the active category's placeholder destination, and the cursor becomes a pointer over it. Beneath the banner, centred on the page, is the slogan in two parts: the company name in extra-bold signal-red uppercase, followed by a short line in regular black, for example "NOVALUME WORKS — We turn bright ideas into working instruments". The slogan is a single centred line on desktop and may wrap to two centred lines on narrow screens. There is no headline overlaid on the banner, no button on the banner and no visible carousel arrows, dots or progress indicator; the category tiles below are the only visible control for the banner.

## §4 Category tile grid

Below the slogan is the heart of the page: a grid of twelve category tiles. On a wide desktop the tiles form three rows of four; each tile is a white rounded rectangle with a hairline off-white border, the soft grey shadow, and a small margin separating it from its neighbours. Inside each tile, the category name sits on the left in medium-weight black text, left-aligned and vertically centred, occupying about two-thirds of the tile width, and a small square icon placeholder box sits on the right, labelled for its category. The twelve categories, in order, are: Light Projectors; Show Production; LED Video Panels; Lasers and Optics; Teaching Equipment — Distribution; AI and Robotics; Science Exhibits; Laboratory Instruments; Microscopes; Software Development; Measuring Systems; Camera Systems. Each tile is a link to its placeholder destination.

Exactly one tile is active at any moment, matching the visible banner. The active tile, and any tile under the pointer, fills with the red gradient, its border turns red, its label turns white and its icon placeholder inverts to a white-on-transparent treatment. Moving the pointer onto a tile immediately makes that tile active and swaps the banner to that category. When the pointer is not over the grid, the active state advances automatically from tile to tile in order, wrapping from the last back to the first, and the banner follows. Moving the pointer anywhere over the grid pauses the automatic advance; moving it out of the grid resumes the advance from the current position. Clicking a tile follows its link; the grid itself never opens a panel, modal or expanded description.

## §5 Information band: events, about, news, contacts

Beneath the tile grid, separated by generous white space, is a four-column information band on a white background. Each column has a bold black heading of about twenty pixels with a two-pixel black rule beneath it, and justified body text of about sixteen pixels. The columns are:

- Upcoming Events — a short list of two or three fictional exhibition entries, each with a bold event name, a city and a date range, for example "Photonica Expo, Hall B, 12–14 March". If the list is empty in a given build, the column shows the single quiet line "No upcoming events are scheduled."
- About Us — one paragraph of fictional company history: founded in the mid-1990s, developing and manufacturing its own products, recognised at trade exhibitions, exporting most of its production to dozens of countries, and distributing technical equipment for science, research, industry and education. Keep it to four or five sentences.
- News — one fictional news item with a bold uppercase headline such as "Seven design awards for our show-production team", two or three sentences of body copy, and a red "Read more" link to a placeholder destination.
- Contacts — the fictional head-office block: company name, a street address in an invented city, a fictional phone number and an email address ending in .example, each on its own line.

The four columns are equal in width on desktop with comfortable gutters, and the headings may themselves be links that turn mid red on hover without underlining. No column contains an image, a form or a button other than the news read-more link.

## §6 Office cards and map placeholders

Below the information band, a contacts section presents four office cards in a row on desktop. Each card is plain text on white — no border, no shadow — consisting of a bold office name, a two-line fictional address, a phone line, an email line ending in .example and a website line pointing to an example-domain address. The four fictional offices are the head office, a light-systems subsidiary, a vision-systems subsidiary and an education-supply subsidiary, each with its own invented street address in the same fictional city. Beneath or beside the cards, include one wide map placeholder box labelled "Map — head office location" with a thin grey border; it is a static placeholder, not an embedded interactive map, and it carries no pins, controls or attribution. On narrow screens the cards stack in a single column and the map placeholder remains full width beneath them.

## §7 Footer

The footer is a solid black band with white text at about twelve pixels and modest padding. At its top left is an inverted wordmark placeholder box, white label on black, roughly half the width of its column. Below a thin white horizontal rule, the footer body divides into three areas: on the left, the head-office address block repeated in white, with email and phone lines; in the middle, a column headed "Operational Areas" in bold uppercase white with a white bottom border, listing the first seven category names as stacked white links; on the right, a column headed "About Us" in the same style, listing Company Profile, Certificates, Supported Projects, Exhibitions, Contacts and Downloads as stacked white links. Footer links are white at rest and underline on hover. A final centred line at the very bottom carries the copyright notice with the fictional company name and a year. There are no social-media icons, no newsletter field and no back-to-top button in the footer.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Automatic timer, pointer outside grid | Active tile and banner | Active state advances to the next category in order, wrapping after the last; banner image swaps to match | 3500 ms interval between advances | not recorded | Measured script literal |
| Pointer enters a category tile | That tile and the banner | Tile becomes active and the banner swaps to that category immediately, with no cross-fade | not recorded | not recorded | Measured script behaviour |
| Pointer moves over the tile grid | Automatic advance | Rotation pauses while the pointer is over the grid | not recorded | not recorded | Measured script behaviour |
| Pointer leaves the tile grid | Automatic advance | Rotation resumes from the current category | not recorded | not recorded | Measured script behaviour |
| Tile becomes active or hovered, and when it rests again | Category tile | Background, border colour and label colour transition between white/black and the red gradient/white | 300 ms | linear | Measured rendered transition |
| Pointer hovers a text link | Link | Text colour transitions to its hover colour | 200 ms | ease | Measured rendered transition |
| Banner state change | Banner container | Container properties transition if they change; the image swap itself is an instant hide/show | 500 ms | linear | Measured stylesheet value |
| Pointer hovers the Company Profile menu item on wide screens | Dropdown panel | Panel appears beneath the menu item; disappears when the pointer leaves | not recorded | not recorded | Measured stylesheet behaviour |
| Page load | Whole page | No entrance animation, fade-in or reveal sequence | not recorded | not recorded | Observed absence |
| Scrolling | All sections | No scroll-triggered reveals, parallax or pinned sequences | not recorded | not recorded | Observed absence |
| Mobile menu open and close | Navigation panel | Panel opens and closes; timing was not measured | not recorded | not recorded | Not recorded |

Do not add any motion beyond this table: no tile lift or scale on hover, no banner cross-fade, no animated counters, no marquee and no hover zoom on placeholder boxes. The colour transition on tiles and the timed rotation are the page's entire motion character.

## Responsive

The layout was verified at a wide desktop viewport of 1440 by 900 and a phone viewport of 390 by 844; intermediate widths were not individually verified, so treat the breakpoints below as stylesheet-derived guidance rather than observed guarantees. At desktop width the tile grid is four across, the information band is four columns, the office cards are four across and the full horizontal menu is visible. Around and below roughly 992 pixels the tiles become two across with slightly larger label text relative to the tile, and the footer wordmark is hidden. At and below roughly 800 pixels the desktop header is replaced by a compact mobile header: a small wordmark on the left and a menu button that opens a slide-in navigation panel listing the same menu and utility links; the tile grid remains two across on phones, with each tile showing its label on the left and a smaller icon placeholder on the right. At and below roughly 768 pixels the information band and office cards stack into a single column, the slogan reduces in size and may wrap, and footer columns stack with the wordmark centred. On very wide screens above roughly 1400 pixels the content column narrows to about three-quarters of the viewport and centres, so the banner and grid stop growing. The banner keeps its wide, shallow proportion at every width and never crops its placeholder label. Nothing on the page scrolls horizontally at either verified viewport.

## What does not exist

There is no hero headline or call-to-action button over the banner, no carousel arrows or dots, no search field, no shopping cart or pricing anywhere, no product detail content on this page, no testimonials, no client logo strip, no statistics counters, no blog grid beyond the single news item, no contact form, no newsletter signup, no social-media icons, no language dropdown beyond the single flag placeholder, no dark mode, no cookie or consent banner, no popup of any kind, and no animation beyond the tile colour transition, the link colour transition and the timed banner rotation described in §8A. If a familiar corporate-homepage element is not named in this specification, it is not on the page.

## Build

Build the page as one self-contained document with semantic landmarks: a header containing the wordmark and navigation, a main region containing the banner, slogan, tile grid, information band and office cards in that order, and a footer. Implement the twelve categories once, as a single ordered list of data — name, icon label, banner label and placeholder destination — and render both the tiles and the banner states from that list so they can never disagree. Keep an index of the active category; a timer advances it every 3500 ms unless the pointer is over the grid, pointer entry on a tile sets it directly, and rendering updates exactly one active tile and one visible banner. Tiles and menu items must be real links with visible focus styles, the banner link's accessible name must name the active category, and the rotation must pause when the page is hidden or when keyboard focus is inside the grid. Placeholder boxes should be simple bordered rectangles with centred labels, sized by aspect ratio rather than fixed pixel heights, so the layout holds at any width. Use no external assets, fonts, libraries or trackers.

## Verify

Check the finished page against this list before considering it done. The header shows the wordmark, seven menu links, three utility links and the language placeholder, and the Company Profile dropdown appears on hover at wide widths. The banner shows one category at a time, advances every 3500 ms, follows tile hover instantly, pauses while the pointer is over the grid and resumes when it leaves. All twelve tiles are present in the specified order, exactly one is red at any moment, and tile colours transition over 300 ms linear while link colours transition over 200 ms ease. The information band has four headed columns with black rules, the office section has four fictional cards and one map placeholder, and the black footer contains the address block, the two link columns and the centred copyright line. Every colour on the page is one of the seven values in §1, every link points to the example domain, every email ends in .example, every image is a labelled placeholder, and no real brand, address or copy appears anywhere. At 390 pixels wide the mobile header, two-across tiles and stacked columns hold without horizontal scrolling, and at 1440 pixels wide the four-across grid and four-column band match §4 and §5. Finally, confirm the page contains no cookie banner, popup, form, social icons or motion beyond §8A.
