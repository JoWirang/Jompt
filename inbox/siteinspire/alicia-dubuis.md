---
title: Mira Vallon
sourceUrl: https://aliciadubuis.com/
siteType: Portfolio & Agency
author: tole
tags: photographer-portfolio, sticky-titles, thumbnail-index, overlay-panels, contact-sheet
---

# Mira Vallon

## Role

You are a front-end developer building a one-page portfolio homepage for Mira Vallon, a fictional photographer and director working between two invented cities, North Quay and Lake Verre. The page is an exercise in restraint: a white ground, warm near-black ink, and every single piece of text set at one small size, so the photographs carry all the scale. A fixed name sits at the top left; a sticky header line carries her role, her representative and her email in the centre and an Archive trigger at the right; below it a sticky "Overview / Index" switch chooses between two readings of the same twelve projects. In Overview the twelve projects alternate between full-bleed single images and centred carousels whose thumbnail strip doubles as the control, each project followed by a small title line that sticks and stacks, one line under the previous, as the visitor scrolls, so a growing index of roman numerals accumulates at the top of the screen. In Index the same twelve projects become dense centred rows of small thumbnails with a title, date and image count beneath each row. Three full-screen overlays complete the page: an About panel with a short biography, contact, agent, publications and selected clients; an Archive panel listing thirty-nine projects by year, where hovering a title fills the whole screen behind the panel with that project's image; and a Contact Sheet that collects chosen thumbnails and offers a download button. A quiet centred footer closes the page. That is the whole page. Add nothing beyond it: no hero headline, no services, no pricing, no blog, no testimonials, no newsletter and no second page — every project, publication and client link is an inert .example address.

## Goal

One self-contained page that feels like a printed contact sheet come to life: white, almost silent typographically, with enormous images and tiny captions. Type is a refined old-style serif for body text, italic asides, small caps and old-style numerals, paired with a plain medium-weight grotesque sans for uppercase labels — both at 12 px on a 16 px line, with one 9 px caption size for thumbnail labels. Motion is nearly all opacity: images fade in slowly as they load, project media fades out as it scrolls away, carousels crossfade between pieces, overlays fade in over a translucent pale backdrop, and text links pale to a fifth of their ink on hover. Every timing in §8A comes from rendered capture, measured stylesheet values or script literals; anything not recorded there rests settled. All photography and video are labelled placeholder panels. Load nothing external and play no audio; the few video placeholders are silent, muted and looping in spirit only.

## Rules

- Use only the fictional photographer, agency, project titles, publications, clients, places and contact details in this prompt. No real person, brand, publication, client or address appears anywhere.
- Keep the palette to the three measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; translucent states are the same three colours at reduced opacity.
- Type is described by character only. Do not name or load any proprietary font; use a generic old-style serif stack for body text and a generic grotesque sans stack for labels.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented parallax, reveals, scaling or page transitions.
- Respect reduced-motion preferences: show everything settled at once, stop the scroll-linked fading and the looping video placeholders, and open overlays and views instantly.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@miravallon.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: full-bleed still-life photograph, crimson drapery and glass".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Keep the twelve projects, their order, dates and image counts identical in Overview, Index and the hover preview stack, and keep the archive years consistent wherever they repeat.
- The Contact Sheet download is inert: a labelled button only, with no file generation, success state or real submission specified.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values:

- Warm ink #333132: all text, the name, labels, numerals and rules on white.
- White #ffffff: page ground, overlay panels and text-free space around the images.
- Pale stone #ededed: the text-selection background, the translucent backdrop behind the About and Archive panels, and placeholder panel fills.

No other colour appears: no link blue, no accent, no gradient. Every softer state is one of these colours at reduced opacity — hovered links and active thumbnails drop to about a fifth of full strength, the overlay backdrops are pale stone or white at roughly 95–97% opacity, and the contact-sheet veil is white at about 70% opacity. Colour lives inside the placeholder photographs, never in the interface.

Typography by character: a refined old-style serif with bracketed serifs and a gentle contrast, used at 12 px on a 16 px line for everything — project titles, biography, dates and footer — with true italics for asides, small caps with slight letterspacing for labels such as "Rep." and "Date", and old-style numerals for dates and counts. Beside it, a plain grotesque sans at medium weight (500), also 12 px on 16 px, uppercase with slight letterspacing, carries the name, the Overview/Index switch, "Archive", "Close", "Prints" and button labels; a 9 px version on a 10 px line with tabular numerals labels contact-sheet thumbnails. There is no display size anywhere: hierarchy comes from position, sticky accumulation, small caps versus roman, and the sheer scale of the images against the tiny type. Headings are the same 12 px as body copy.

Layout character: a strict column grid with 16 px margins and 16 px gutters — 24 columns on desktop, 12 below about 1000 px, 6 below about 500 px. Corners are square everywhere; nothing is rounded, shadowed or outlined except hairline rules in pale stone. Images keep their natural portrait-leaning proportions, mostly around 4:5, with the first full-bleed image landscape at roughly 4:3. Whitespace is structural: whole viewport-height pauses separate the index stack and the footer.

## Fixed name and sticky header

The photographer's name, "MIRA VALLON", in uppercase medium sans, is fixed at the top left, 8 px from the top and 16 px from the left, above everything else, and links back to the top of the page. Hovering it pales it toward the pale stone tone (timing in §8A). Beneath and beside it, a sticky header line spans the full width with the same 8 px top padding and 16 px side margins, arranged as three zones. The centre zone reads, on one baseline with small gaps: "Photographer & Director" in serif, then a small-caps label "Rep." beside the representative's name "MERIDIAN ATELIER" as a link, then a small-caps label "E." beside "hello@miravallon.example", then a "Read More ( + )" button that opens the About overlay. The right zone holds the Archive trigger: "ARCHIVE" in uppercase sans followed by an italic serif teaser of recent titles, "Crimson Study, Velvet Hour, (39...)". The header has no background bar, no border and no logo image; text floats over the white ground and over images as they scroll beneath. On narrow screens the centre zone's role, representative and email hide, the "Read More" button becomes a plain "ABOUT" label, the italic teaser disappears, and a centred second row appears under the header repeating "Photographer & Director", "Rep. MERIDIAN ATELIER" and the email.

## Overview / Index switch

Directly under the header, a second sticky line, one text row tall, centres two uppercase sans buttons separated by a slash: "OVERVIEW / INDEX". Pressing one swaps the whole body of the page between the two views with a short crossfade, the incoming view delayed by exactly one fade duration so the two never overlap (timing in §8A); the inactive view is removed from layout entirely. Overview is the default on load. The switch stays pinned under the header while scrolling, so the visitor can change reading mode at any depth, and the sticky project titles stack beneath it.

## Overview — alternating full-bleed and carousel projects

The Overview view presents twelve projects in a single centred column, alternating strictly between two treatments. Odd-numbered projects (I, III, V, VII, IX, XI) are a single full-bleed image stretched edge to edge with no side margin, at its natural proportion — the first landscape, the rest portrait-leaning around 4:5 — and the whole image is one link. Even-numbered projects (II, IV, VI, VIII, X, XII) are carousels: one large centred piece about ten of the twenty-four grid columns wide, with a centred strip of small thumbnails beneath it, each thumbnail about 64 px wide with a 2 px gap, wrapping to further rows when needed. Hovering a thumbnail on a hover-capable device, or tapping it on touch, crossfades the large piece to that image; the active thumbnail itself fades to a fifth of its strength to mark the selection, and the outgoing piece lingers one fade duration behind the incoming one (timings in §8A). There are no arrows, no autoplay and no captions inside the carousel. The twelfth project's carousel mixes stills with three muted looping video placeholders among its nine shown pieces. The twelve fictional projects, in order, with their dates and image counts, are:

1. I — "Velvet Hour", full-bleed, 2026/11, Images (9 ...)
2. II — "Domestic Light", carousel of 11 pieces, 2026/11, Images (11 ...)
3. III — "Crimson Study", full-bleed, 2026/11, Images (6 ...)
4. IV — "The Morning Paper", carousel of 9 pieces, 2026/09, Images (9 ...)
5. V — "Trade Fair", full-bleed, 2026/01, Images (10 ...)
6. VI — "Highland Wool", carousel of 9 pieces, 2026/11, Images (9 ...)
7. VII — "Harbour Review", full-bleed, 2026/07, Images (4 ...)
8. VIII — "Villa Alba No. 6", carousel of 5 pieces, 2026/10, Images (5 ...)
9. IX — "Soft Armour II", full-bleed, 2026/06, Images (4 ...)
10. X — "Double Ten", carousel of 3 pieces, 2026/10, Images (2 ...)
11. XI — "Quinces, Quinces", full-bleed, 2026/04, Images (3 ...)
12. XII — "Marlowe II", carousel of 9 pieces including 3 video placeholders, 2025/06, Images (22 ...)

Every image is a labelled placeholder panel naming the kind of photograph that belongs there — still life, fashion editorial, interior, portrait or object study — in keeping with a practice drawn from mid-century cinema and brutalist architecture: daring yet delicate compositions, strong colour and texture against concrete, drapery and glass. As each project's media scrolls up and away it fades toward invisible in step with the scroll, scrubbed rather than timed (behaviour in §8A), so the next project arrives on clean white.

## Sticky stacking project titles

After each project's media, in both views, sits its title line: a two-column row where a small-caps roman numeral (I through XII) is right-aligned in the left half and the project title in serif begins the right half, with 16 px of vertical margin. Each title line is sticky, and each successive line sticks exactly one 16 px step lower than the one before, so as the visitor scrolls the titles accumulate into a stacked index pinned under the header and the Overview/Index switch — twelve quiet lines by the end of the page, each still a working link, each paling on hover. This accumulation is the page's signature and its only navigation furniture; there is no progress bar, no back-to-top button and no section menu beyond it. In the Index view the same stacking titles precede each project's thumbnail grid instead of following its media.

## Index view — thumbnail grids

The Index view re-reads the same twelve projects as contact sheets. For each project, after its sticky stacking title, a centred wrapping row of small thumbnails — every image in the project, about 64 px wide with 2 px gaps, spanning the full width inside the 16 px margins — is followed by a title block on one baseline: the project title in serif, a small-caps "Date" label, the date in old-style numerals, an em dash, then a sans label "Images (9 ...)" with the project's count and a "( + )" affordance. The whole thumbnail row and title block link to the project. Hovering any thumbnail fades it to a fifth of its strength (timing in §8A). Each project's block fades out in step with scrolling, scrubbed like the Overview media but over a slightly different scroll range. A long empty pause — about 300 px on desktop, less on smaller screens — precedes the first project, so switching to Index opens on near-empty white before the grids begin.

## Hover preview stack

At the end of the Overview column, after the twelfth project, a full-viewport-height centred stage holds the twelve projects' index blocks stacked in exactly the same spot, all invisible. Hovering any sticky project title anywhere on the page — or tapping it once on touch, with a second tap following the link — fades that project's thumbnail grid and title block into the stage; moving away fades it out again (timing in §8A). When nothing is hovered the stage is empty white, a deliberate pause before the footer. Only one preview shows at a time, and the preview's thumbnails are the same 64 px contact-sheet rows as the Index view, normalised to a 3:4 portrait crop.

## Contact Sheet button and overlay

A "CONTACT SHEET (0 ...)" button rides at the bottom centre of the viewport, but it is invisible and inert until at least one image has been added to the sheet, when it fades in (timing in §8A) with its count updated. Pressing it opens a full-screen overlay on a white veil: the chosen thumbnails, about 80 px wide, centred in a wrapping row with 4 px gaps, each with a small 9 px caption beneath and a "( − )" remove control that appears over the thumbnail on hover; below them a centred "DOWNLOAD (PDF)" button, which is inert in this build. A "CLOSE" label sits at the top right. In this one-page build the sheet starts empty, so the button rests hidden and the overlay is specified for completeness; no add-to-sheet control needs to be invented beyond the count behaviour described.

## Footer

The footer is centred, quiet and small, with 16 px side margins and 16 px of bottom padding. First a single link, "PRINTS (3...)", in uppercase sans with the count in old-style numerals. Beneath it two centred serif lines: "© All Rights Reserved" and "Further information and dedicated portfolio can be requested via email". At the very bottom, a small-caps "Instagram" label beside "@miravallon", and credits reading "Design Studio Northlight, Dev Meadow Works" with the studio names as .example links, the small-caps labels "Design" and "Dev" set before each name. There is no address block, no sitemap, no legal links and no back-to-top control in the footer.

## About overlay

Pressing "Read More ( + )" — or "ABOUT" on narrow screens — opens a full-screen overlay: a translucent pale-stone backdrop at about 95% opacity, a centred white panel roughly 418–458 px wide with 16 px padding, internally scrollable with no visible scrollbar, and a "CLOSE" label fixed at the top right. The panel opens with a centred heading, small-caps "About" beside "Mira Vallon" in serif, then the biography clamped to four lines with a "( Read More )" toggle that expands it in place and becomes "( Read Less )". The fictional biography reads: "Mira Vallon is a photographer based between North Quay and Lake Verre. Drawing her inspiration from mid-century cinema and brutalist architecture, she creates daring, yet delicate compositions driven by personal exploration. Her artistic practice — spanning still life and fashion — is defined by a constant search for colour and texture. With a background in graphic design and an extended knowledge of printing processes, she gives her photographs a further dimension by transforming them through different techniques, such as collage, offering a new materiality to her work." Below the biography, four groups each pair a small-caps heading in a narrow left column with a list in the right column, every entry preceded by a right-aligned small-caps label or roman numeral. "Contact": "E. hello@miravallon.example" and "IG. @miravallon". "Agent": "Rep. Meridian Atelier", "North hello@meridianatelier.example" and "South studio@meridianatelier.example". "Publications", ten invented titles numbered I to X: "Annabel Quarterly", "Crimson Monthly", "Bound Review", "Fieldnotes", "The Morning Paper", "Domestic Light", "Harbour Review", "Portside", "The Lake Gazette" and "Velvet Hour Magazine". "Selected Clients", seven invented names numbered I to VII: "Maison Verre Parfums", "Henri Marchand", "Casa Alba", "Studio Roder", "Highland Wool Co.", "Villa Alba" and "Marchand Watches". Lists longer than ten entries collapse behind a "(11...)"-style count toggle that expands to "( Show Less )"; the ten-entry publications list sits exactly at the limit. At the panel's foot, centred, a "( View Archive )" button swaps to the Archive overlay. The overlay fades in and out (timing in §8A), locks page scrolling while open, closes on its CLOSE label, on pressing the backdrop, or on the Escape key, and only one overlay is ever open at a time.

## Archive overlay

Pressing "ARCHIVE" in the header, or "( View Archive )" in the About panel, opens the second overlay on the same pale backdrop with the same centred white panel and top-right "CLOSE". The panel begins with a short centred introduction: "Photographer & Director", a small-caps "studio" label beside the fictional address "14 Quarry Lane, 1200 Lake Verre", a small-caps "Rep." beside "Meridian Atelier", and a "( Read More )" button that swaps back to the About overlay. Below, the complete archive is grouped by year, each year a small-caps heading — "(2026)", "(2025)", "(2024)" — beside its numbered project list in the same two-column arrangement as the About groups, lists longer than ten collapsing behind a count toggle. The fictional archive holds twenty-one projects for 2026, ten for 2025 and eight for 2024, thirty-nine in all, matching the header teaser's "(39...)": 2026 — "Soft Armour I", "Soft Armour II", "Trade Fair", "Casa Alba III", "Fieldnotes, History Issue", "Annabel Quarterly, Perfumes", "Annabel Quarterly, Jewellery", "Quinces, Quinces", "Art of the Table", "Maison Verre, Berries & Musk", "Marchand, Watches", "The Lake Gazette, Bouquets", "Maison Verre", "The Morning Paper", "Villa Alba No. 6", "Double Ten", "Highland Wool", "Harbour Review", "Crimson Study", "Velvet Hour", "Domestic Light"; 2025 — "Marlowe II", "Casa Alba II", "Dance", "Fieldnotes, Money Issue", "Fieldnotes, Cleaning Issue", "Annabel Quarterly, Hardware", "Atelier August", "Youth Editions", "Maison Verre, The Lover", "Villa Alba No. 5"; 2024 — "Annabel Quarterly, Shoes", "Studio Roder", "The Country House", "Casa Alba", "Sarah Marlowe", "Bound Review", "Parfum Marchand", "Studio Roder". Hovering any archive title fills the entire screen behind the panel with that project's image — a full-bleed cover placeholder, one of them a muted looping video placeholder — fading in instantly and out over the slow fade, so the panel floats over the work itself; moving off the title returns the pale backdrop (timings in §8A). The overlay otherwise behaves exactly like the About overlay: fade, scroll lock, backdrop and Escape close.

## §8A Motion Table

Motion is specified exactly where it was measured. Rendered captures at desktop 1440 × 900 (about 16784 px tall) and mobile 390 × 844 recorded 1023 genuine started animations on desktop and 428 on mobile, after excluding twenty video-player control fades in each viewport, which are not replicated. The dominant rendered families were the 1200 ms media-load opacity fade, the 150 ms link colour fade on hover, and the 300 ms archive backdrop fade, all on the same ease-out cubic; the Overview view's return crossfade was also captured at 150 ms with a 150 ms delay. The measured stylesheet defines one easing family — an ease-out cubic, cubic-bezier(0, 0, 0.58, 1) — at four durations: 100 ms fast, 150 ms default, 300 ms slow and 1200 ms for media loading; nearly every transition on the page is opacity at one of those values. Script literals supply the scroll-scrubbed fading ranges and the expandable-list limit; no keyframe animation exists anywhere in the measured styles. Rows state only what those sources support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Image fades in as it loads | Image finishing loading | Every photograph placeholder, from transparent | 1200 ms | 0 ms | ease-out cubic | Rendered capture both viewports; measured stylesheet media-load transition |
| 2 | Loading wash fades away | Image finishing loading | Pale wash layered over each image | 1200 ms | 0 ms | ease-out cubic | Rendered capture both viewports; measured stylesheet media-load transition |
| 3 | Video placeholder fades in | Video ready to play | Muted looping video placeholders | 1200 ms | 0 ms | ease-out cubic | Rendered capture both viewports; measured stylesheet media-load transition |
| 4 | Carousel piece crossfades | Hovering or tapping a thumbnail | Incoming piece to full strength; outgoing piece delayed | 150 ms | Outgoing delayed 150 ms | ease-out cubic | Rendered capture both viewports; measured stylesheet; script hover/tap handling |
| 5 | Active thumbnail pales | Piece becoming active | Carousel thumbnail to a fifth of its strength | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 6 | Overview media fades with scroll | Scrolling | Full-bleed and carousel media, opacity 1 to 0 scrubbed across the scroll range | not recorded (scroll-scrubbed) | 0 ms | linear with scroll | Script literals: fade window from half the element height to its foot |
| 7 | Index block fades with scroll | Scrolling | Thumbnail grid and title block, opacity 1 to 0 scrubbed | not recorded (scroll-scrubbed) | 0 ms | linear with scroll | Script literals: narrower fade window than Overview |
| 8 | View crossfades | Pressing Overview or Index | Incoming view; outgoing view removed | 150 ms | Incoming delayed 150 ms | ease-out cubic | Rendered capture both viewports; measured stylesheet; script view switch |
| 9 | Overlay fades in and out | Opening or closing About, Archive or Contact Sheet | Full-screen backdrop and panel | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 10 | Close label fades | Overlay opening or closing | "CLOSE" at top right | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 11 | Archive backdrop image appears | Hovering an archive title | Full-screen project image behind the panel, in instantly, out on leave | 0 ms in; 300 ms out | 0 ms | ease-out cubic | Measured stylesheet slow transition |
| 12 | Hover preview fades | Hovering or tapping a sticky title | Stacked index block on the end-of-Overview stage | 150 ms | 0 ms | ease-out cubic | Rendered capture both viewports; measured stylesheet; script hover/tap handling |
| 13 | Link pales on hover | Hover | Any text link or button, ink to a fifth of its strength | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 14 | Name pales on hover | Hover | Fixed name toward pale stone | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 15 | Index thumbnail pales on hover | Hover | Thumbnail to a fifth of its strength | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 16 | Contact-sheet thumbnail pales; remove control appears | Hover | Thumbnail image; "( − )" control fading in | 150 ms | 0 ms | ease-out cubic | Measured stylesheet |
| 17 | Contact Sheet button appears | First image added to the sheet | Bottom-centre button fading in with its count | 150 ms | 0 ms | ease-out cubic | Measured stylesheet; script count |
| 18 | Biography expands | Pressing "( Read More )" | Four-line clamp released in place | not recorded | 0 ms | not recorded | Script toggle only; no transition measured |
| 19 | List expands past ten | Pressing the count toggle | Archive or client entries beyond the tenth | not recorded | 0 ms | not recorded | Script toggle only; limit of 10 measured |
| 20 | Video placeholder loops | Continuous | Three video pieces in project XII and one archive backdrop | not recorded | not recorded | not recorded | Muted looping placeholders; no timing specified |

No other motion exists in this specification. There is no parallax beyond the scroll-scrubbed fading, no carousel autoplay, no counting-up statistics, no page-transition effect and no scroll-jacking. Anything not listed rests in its final state, and under reduced-motion preferences every row above must settle at once, with scroll fading and looping placeholders stopped.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 and mobile 390 × 844 — with measured stylesheet steps at about 1100, 1000, 600 and 500 px. Intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the 24-column grid with 16 px margins and gutters, the full header centre zone with role, representative, email and "Read More ( + )", the italic archive teaser at the right, carousels centred at ten columns wide, 64 px thumbnails, the 300 px pause before the Index grids, and overlay panels clamped between 418 and 458 px. Below about 1100 px the header centre hides its role, representative and email, "Read More" becomes "ABOUT", the italic teaser disappears, and the centred second row repeats role, representative and email under the header; the footer grows taller to match. Below about 1000 px the grid drops to 12 columns, carousels narrow to six columns, project credits hide, and the large spacing steps shrink. Below about 500 px the grid drops to 6 columns, spacing steps shrink again, carousel and index thumbnails grow to 80 px, the carousel takes the full width inside the margins, and the overlay panel fits within the margins. The fixed name, sticky switch, stacking titles and tiny 12 px type remain at every width — the type never scales. The build may choose its own breakpoint values within the measured steps as long as no width breaks, overlaps or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No hero headline, tagline, call-to-action pair or scroll indicator; the page opens on the header and the first project.
- No services, pricing, packages, shop grid or checkout; "Prints (3...)" is a single inert link.
- No blog, news list, team grid, testimonial slider or client-logo wall; publications and clients are plain numbered text.
- No newsletter signup, search box, account area, login or contact form; contact is an email address.
- No consent or cookie banner of any kind, and no popup, toast, chat widget or award badge.
- No embedded real photography, video, audio, map or social feed; every image is a labelled placeholder panel.
- No colour beyond the three measured values, and no gradients, shadows or rounded corners anywhere.
- No display typography: nothing is set larger than 12 px except the images themselves.
- No second page: project, publication, client, prints and credit links are inert .example addresses.
- No real person, agency, publication, client, place or address anywhere; every name is the fictional one given here and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the Overview/Index switch, carousel thumbnail selection, sticky stacking titles, scroll-scrubbed fading, hover preview stack, the three overlays with scroll lock and Escape close, the biography and list expanders, archive backdrop previews, and the contact-sheet count and button. With scripting disabled, the header, switch labels, all twelve Overview projects with their first carousel piece and thumbnail strips, the stacking titles, the Index grids, the footer, and the About and Archive panel contents must still read correctly. Load no external fonts, images, scripts or stylesheets. Use generic old-style serif and grotesque sans stacks at the measured sizes. Use only the three measured hex values; never write any other colour as hex. Render every photograph and video as a labelled placeholder panel. Keep all copy, project order, dates, counts, archive years and addresses exactly as written. Honour reduced-motion preferences by settling everything immediately and stopping scroll fading and loops.

## Verify

Check the finished page against this list before calling it done:

- The page opens on the fixed name, sticky header and Overview/Index switch over the first full-bleed project, with no banner, badge or popup.
- Overview alternates six full-bleed projects and six carousels in the order and counts listed, thumbnails crossfading the large piece at 150 ms with the active thumbnail paled.
- Project titles stick and stack one 16 px step apart under the switch as the page scrolls, numerals I to XII accumulating.
- Project media fades out in step with scrolling, and the end-of-Overview stage previews a project's thumbnail grid while its title is hovered or tapped.
- Index swaps in with the 150 ms crossfade after its 150 ms delay, showing all twelve thumbnail grids with title, date, em dash and image count.
- "Read More ( + )" opens the About overlay on the pale backdrop with the four-line biography, contact, agent, ten publications, seven clients and "( View Archive )"; Close, backdrop and Escape all dismiss it and scrolling locks while open.
- "ARCHIVE" opens the archive with twenty-one, ten and eight projects by year, and hovering a title fills the screen behind the panel with that project's placeholder.
- The footer centres "PRINTS (3...)", the rights and portfolio lines, the social handle and the design/dev credits.
- Images fade in over 1200 ms ease-out cubic as they load, links pale to a fifth of their ink on hover, and no timing beyond §8A appears anywhere.
- At wide and narrow widths the layout behaves as described — header zones collapsing under about 1100 px, thumbnails growing under about 500 px — with no horizontal scrolling, overlap or clipped text, and reduced motion settles everything.
- No external request, embedded media, consent banner or real name exists anywhere, and every address ends in .example.
