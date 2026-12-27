---
title: Sanna Vik — Studio for Design
sourceUrl: https://angelvaliente.com
siteType: Portfolio & Agency
author: tole
tags: portfolio, furniture-design, product-design, image-grid, minimal
---

# Sanna Vik — Studio for Design

## Role

You are a front-end developer building a one-page portfolio homepage for Sanna Vik, a fictional industrial designer working across furniture, product, and lighting design. The page is deliberately spare: it is a white sheet carrying a fixed wordmark, a tilted photographic grid of twelve projects, and a plain information block at the foot. There is no hero headline, no marketing paragraph above the work, no service list, no client logos, no testimonial, and no call-to-action button anywhere. The work itself, shown large and slightly askew, is the entire argument.

In live order the page contains exactly these parts: a fixed top bar with a five-line stacked wordmark at the left — first name, surname, "STUDIO", "FOR", "DESIGN", one word per line — and a single "INFO" link at the right; a three-column gallery grid of twelve project photographs, each photograph rotated a small measured angle, alternating direction, with an uppercase caption beneath it; a two-column information section below the grid, contact, address, and social links in the left column and an about statement plus copyright line in the right column; and a fixed bottom bar with a mail icon at the lower left and a social icon at the lower right. Nothing else is added. There is no navigation menu beyond "INFO", no search, no filter, no category tabs, no footer link columns, and no second route built in this page.

Every project photograph is a link, and every link on the page points to an in-page anchor or an address ending in .example and goes nowhere. The "INFO" link scrolls to the information section at the foot of the same page. The wordmark scrolls back to the top. Project links are inert placeholders for project pages that are not part of this build. Do not build a project detail page, an about page, a contact form, a shop, a journal, or any overlay, drawer, modal, lightbox, or menu. If a visitor activates a project, nothing navigates; a brief pressed opacity state is the only response.

## Goal

One self-contained page on a plain white ground with black ink, set entirely in a light grotesque sans-serif, uppercase for almost every word on the page. The mood is quiet, gallery-like, and slightly playful only in one respect: each project photograph sits at a small tilt, two and a half degrees one way or the other, so the grid feels like prints pinned loosely to a wall rather than tiles locked into a table. Captions sit straight beneath the tilted images, which sharpens the contrast between the orderly text and the casual photographs. White space does the framing; there are no cards, no borders around projects, no shadows, no rounded corners, no coloured accents, and no background bands. The fixed wordmark and "INFO" link float over the white as the grid scrolls beneath them, and the fixed mail and social icons hold the bottom corners. Motion is minimal and measured: short opacity cross-fades only, recorded in §8A, with no parallax, no reveal-on-scroll choreography, no hover zoom, and no page transition invented beyond what is recorded. All photography is represented by labelled placeholder panels; load nothing external and play no audio.

## Rules

- Use only the fictional designer name, studio name, project names, employer, school, city, address, and copy written in this prompt. Do not substitute any real person, real studio, real employer, real school, real address, or real contact detail anywhere.
- Keep the palette to the two measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, icons, focus rings, or selection colour. Every grey on the page is black at reduced opacity over the white ground.
- Type is described by character only. Do not name or load any proprietary font; use a generic light grotesque sans stack for headings, captions, and body text, and a generic monospace stack only where §1 says so.
- Every word of visible copy is uppercase, exactly as written here, including the about statement. Do not convert any of it to sentence case, and do not add punctuation that is not written here.
- The tilt of each project photograph is content, not decoration: use the exact rotation and direction listed for each project in §3, keep captions unrotated, and do not straighten, randomise, or animate the tilt.
- Motion must follow §8A, whose timings come from rendered capture first, then measured stylesheet values, then script literals. Anything not listed there is not recorded and must rest settled — no invented parallax, staggered reveals, marquee, cursor follower, or hover scaling.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once and remove the opacity transitions.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@sanna-vik.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: pale oak wall shelf with folded textiles against a white studio wall".
- No banner, popup, award badge, chat widget, newsletter form, or consent or cookie banner of any kind appears anywhere.
- Keep the twelve project names, their order, their aspect ratios, and their rotations consistent everywhere they appear, including alt text and placeholder labels.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values:

- White: `#FFFFFF` — page ground, placeholder panel ground, and the quiet area behind the fixed bars.
- Black: `#000000` — wordmark, "INFO" link, captions, information headings and text, icons, and every hairline or muted tone, the muted tones always as black at reduced opacity rather than as separate colours.

Secondary text sits near three-quarter opacity of the black; the quietest labels sit near half opacity. A pressed link drops to roughly seven-tenths opacity. Placeholder panels are white with a hairline of black at low opacity so their edges read against the page, and their labels are black at reduced opacity. There is no accent colour, no link colour distinct from the ink, and no coloured state anywhere: hover, focus, and active are expressed with opacity and underline only, never with hue.

Type character: a light grotesque sans throughout — even stroke, open apertures, neutral letterforms, light weight (around 300) for headings and captions, regular weight only where small labels need it. Headings are measured at 1.7rem with 1.5 line height and wide letter spacing near 0.1rem; secondary text and captions are measured at 1.3rem with 1.4 line height; thumbnail titles sit near 1.1rem with 1.3 line height; small labels are 1rem in a light monospace character with 1.2 line height. The wordmark, "INFO", captions, and information text all share this one sans voice, so size and position — not typeface changes — create the hierarchy. Letter spacing is generous on headings and captions and must not be tightened. Content padding is measured at 3rem on desktop; grid cells carry padding near 0.75rem with matching negative gutters, halving in the responsive layout. Corners are square everywhere: no border radius on images, panels, or controls. Breakpoints are handled by a responsive layout switch rather than a ladder of widths: the desktop arrangement described in §2 to §5 holds until the narrow layout in the Responsive section takes over, and no intermediate tablet arrangement is specified.

## §2 Fixed top bar — wordmark and INFO

A fixed bar pinned to the top of the viewport, transparent over the white ground, spanning the full width with the same 3rem content padding as the page body. At the left, the wordmark is a single link set as five stacked lines, left-aligned, in the heading size and light weight, reading exactly:

SANNA
VIK
STUDIO
FOR
DESIGN

Each word occupies its own line with no extra leading beyond the measured heading line height, so the block reads as a narrow column of type in the top-left corner. The whole block is one link back to the top of the page. At the right, aligned to the top line of the wordmark block, a single link reading "INFO" in the same heading style, right-aligned. There is nothing between them: no menu items, no logo mark, no search icon, no language switcher, and no button. The bar has no background fill, no bottom border, and no shadow; as the gallery scrolls, photographs pass beneath the wordmark and "INFO" text. Because the ground and the photographs are both light, the black text stays legible without a scrim, and no scrim is added. On the narrow layout the same two elements remain — stacked wordmark left, "INFO" right — with reduced padding; the wordmark does not collapse into one line and "INFO" does not move into a menu.

## §3 Project gallery grid

Below the fixed bar, after clear white space roughly the height of the wordmark block, the gallery begins. It is a grid of three columns on desktop with generous gutters between columns and larger vertical gaps between rows, so each project reads as an individual print with air around it rather than as a cell in a mosaic. Rows are not forced to a common height: portrait and landscape photographs keep their own aspect ratios, tops roughly align within a row, and captions sit directly beneath each photograph with a small measured gap — caption margin near 1.3rem above and 0.5rem below the caption text. Each project is one link wrapping its photograph and caption. The photograph is rotated by the exact angle listed, around its centre, and the caption is not rotated. The rotation is static: it does not change on hover, on focus, or on scroll, and the tilted corners may slightly overlap the gutter but never cover a neighbouring caption.

The twelve projects, in order, with aspect ratio, rotation, caption, and placeholder label:

1. STACK SHELF — portrait, 4:5 — rotated +2.5 degrees — "Placeholder: pale oak wall shelf holding folded textiles against a white studio wall".
2. FOLDFORM SIDE TABLE — landscape, 4:3 — rotated −2.5 degrees — "Placeholder: bent sheet side table beside a low chair in daylight".
3. FORTY-FIVE TABLE — portrait, 4:5 — rotated +2.5 degrees — "Placeholder: angled-leg dining table photographed from a corner".
4. SOFT SIDEBOARD — landscape, 5:4 — rotated −2.5 degrees — "Placeholder: long low sideboard with rounded doors under a window".
5. FOLDFORM SHELF — landscape, 4:3 — rotated +2.5 degrees — "Placeholder: folded metal shelf with books and a small vessel".
6. GLOW CHAIR — portrait, 4:5 — rotated −2.5 degrees — "Placeholder: translucent chair lit warmly from within a dim room".
7. STUDY DESK — landscape, 5:4 — rotated +2.5 degrees — "Placeholder: compact homework desk with an open notebook and lamp".
8. TABLE KNIFE — portrait, 4:5 — rotated −2.5 degrees — caption on two lines, "TABLE KNIFE" then the smaller line "for a fictional cutlery maker" set in the same uppercase sans at caption size — "Placeholder: single table knife resting on pale linen".
9. COMMON TABLE, LARGE — landscape, 5:4 — rotated −2.5 degrees — "Placeholder: large shared dining table with benches in a bright hall".
10. FOLDFORM SIDEBOARD — landscape, 4:3 — rotated +2.5 degrees — "Placeholder: folded-panel sideboard against a plain wall".
11. STACK SIDE TABLE — portrait, 4:5 — rotated −2.5 degrees — "Placeholder: small stacking side table beside a sofa arm".
12. COMMON TABLE, ROUND — landscape, 5:4 — rotated +2.5 degrees — "Placeholder: round shared table with four chairs seen from above at an angle".

Captions are left-aligned under each photograph, uppercase, light weight, at the measured caption size, in black at roughly eighty-five percent opacity. There are no dates, categories, client names, or descriptions under any project; the caption is the whole label. No project is featured, enlarged, or given a badge; the first row is not a hero. Hovering a project on a hover-capable device may drop the photograph very slightly in opacity, and pressing it drops the whole link toward seven-tenths opacity, but the photograph does not scale, straighten, lift, or gain a shadow, and the caption does not move or change colour. Keyboard focus shows a visible outline in black at reduced opacity, offset slightly inside the photograph edge, and focus order follows the numbered order above. Alt text for each placeholder is its caption name.

## §4 Information section

After the last gallery row and a long stretch of white space — several blank lines' worth, so the information feels like a separate sheet — a two-column section closes the page. The columns are equal in width with a wide gutter, text left-aligned in both, no dividing rule between them.

Left column, in order, each block a small heading at the measured heading size followed by its lines at the measured secondary size, all uppercase, with a blank line between blocks:

- Heading "CONTACT", then the link "HELLO@SANNA-VIK.EXAMPLE" preceded by a small arrow glyph, pointing to the .example mail address.
- Heading "ADDRESS", then two lines: "HAVNEGATA 12, 0150" and "NORDHAVN (FICTIONAL)".
- Heading "SOCIAL", then two links, each preceded by the same small arrow glyph: "SOCIAL PROFILE" and "PROFESSIONAL PROFILE", both pointing to .example addresses.

Right column: heading "ABOUT", then the statement in secondary size, uppercase, reading exactly: "SANNA VIK IS AN INDUSTRIAL DESIGNER BASED IN NORDHAVN, WORKING IN THE FIELD OF FURNITURE, PRODUCT AND LIGHTING DESIGN." A blank line, then: "SHE IS CURRENTLY WORKING AS SENIOR PRODUCT DESIGNER AT FJELL ATELIER AND LECTURING AT THE NORDHAVN SCHOOL OF DESIGN AND ENGINEERING." The names "FJELL ATELIER" and "THE NORDHAVN SCHOOL OF DESIGN AND ENGINEERING" are links to .example addresses, styled identically to the surrounding text apart from the link affordance on hover and focus. Below the statement, after a blank line, the copyright line at heading size: "© SANNA VIK ALL RIGHTS RESERVED". No year is shown. There is no portrait photograph, no signature, no list of clients, awards, exhibitions, or press, and no contact form; the about statement and the three contact blocks are the complete biography.

## §5 Fixed bottom bar — mail and social icons

A fixed bar pinned to the bottom of the viewport, transparent, with the same horizontal padding as the top bar. At the lower left, a single mail icon link to the .example contact address; at the lower right, a single social icon link to a .example address. The icons are simple line glyphs in black at heading size, with accessible labels "Email" and "Social profile". There is no text beside them, no back-to-top control, no page counter, and no centre element. Like the top bar, the bottom bar has no fill, border, or shadow, and gallery photographs scroll beneath the icons. The icons remain visible at every scroll position, including over the information section, and they do not fade out, shrink, or change on scroll. Pressing either icon drops it toward seven-tenths opacity; nothing else happens.

## §6 Loading state

While the page loads, a small loading indicator may appear near the lower-left corner: a thin circular line glyph, black on white, gently pulsing and rotating. It is a transient state only. Once the gallery is ready it disappears completely and never returns during scrolling, hovering, or link activation. Do not turn it into a branded preloader, a percentage counter, a progress bar, or an intro sequence, and do not hold the wordmark or gallery back behind an entrance animation after loading completes. If loading is instant, the indicator may never be seen at all, which is acceptable and preferred.

## §7 What the page does not contain

There is no hero image, headline, or subheading above the gallery. There is no navigation menu, hamburger control, search field, filter, sort control, or category list. There are no prices, no shop, no cart, and no enquiry form. There are no client names, testimonials, statistics, awards, or press mentions. There is no newsletter signup, no social feed embed, no map, and no video. There is no footer beyond the information section and the fixed bottom icons. Nothing on the page is coloured, gradient-filled, shadowed, or rounded. If an element is not described in §2 to §6, it does not exist on this page.

## §8A Motion Table

Timings below come from rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. Anything not listed is not recorded and must rest settled.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page becomes ready (narrow layout) | Page container | Opacity fade-in from transparent to full | 500 ms | ease-in-out | Rendered capture, mobile |
| A gallery panel becomes the current, active panel | Outgoing and incoming gallery panels | Opacity cross-fade, outgoing to transparent, incoming to full, no movement | 300 ms | ease-in-out | Rendered capture, desktop and mobile |
| Caption state change in a slideshow-style panel | Gallery caption | Opacity fade | 300 ms | not recorded beyond the measured value | Measured stylesheet |
| Quick-view caption appears or clears | Caption overlay text | Opacity fade | 100 ms | ease-in-out | Measured stylesheet |
| Link pressed | Any link, including wordmark, INFO, projects, and icons | Opacity drops to about 0.7 while pressed, then returns | not recorded | not recorded | Measured stylesheet value, no duration recorded |
| Loading | Loading indicator | Gentle pulse fade-in, then slow rotation while loading lasts | 500 ms pulse; 12000 ms rotation cycle | ease-in-out pulse; ease-out rotation | Rendered capture; transient only, see §6 |

Notes on the table: the 300 ms cross-fade is the page's characteristic motion and the only motion a visitor should notice in the gallery; it is a pure opacity change with no slide, scale, rotation change, or blur, and the tilted resting angle of each photograph is unchanged before, during, and after it. Scrolling itself produces no recorded animation: projects do not reveal, stagger, parallax, or straighten as they enter the viewport, and the fixed bars do not shrink, gain a background, or hide on scroll. Hover produces no recorded transform. No marquee, ticker, auto-advancing carousel, or looping ambient animation exists on the settled page; the loading rotation is the sole loop and it ends with loading. Where the table says "not recorded", do not invent a duration.

## Responsive

On the narrow layout the page keeps the same order and the same fixed bars, with reduced content padding. The wordmark stays as five stacked lines at the left and "INFO" stays at the right; neither collapses into a menu. The gallery becomes a single column of full-width photographs in the same numbered order, each keeping its aspect ratio, its exact rotation, and its caption beneath it, with vertical gaps at least as generous as on desktop so tilted corners never touch the next caption. The information section stacks into one column: contact, address, and social blocks first, then the about statement and copyright line, all left-aligned at the same measured sizes. The fixed mail and social icons remain in the bottom corners. Type sizes do not shrink below the measured secondary size, letter spacing is not tightened, and no horizontal scrolling occurs at any width; tilted photographs are contained within the page padding so their corners never clip against the viewport edge or cause overflow. Touch targets for the wordmark, "INFO", project links, and icons remain comfortably tappable, and pressed opacity feedback replaces hover feedback on touch devices.

## What does not exist

No second page, project detail view, lightbox, slideshow controls, arrows, dots, or thumbnails strip. No menu, drawer, modal, popover, tooltip, or toast. No form of any kind, including contact and newsletter forms. No search, filter, sort, or pagination. No prices, products for sale, cart, or checkout. No blog, journal, news, or press section. No client list, awards list, exhibition list, or testimonial. No map, video, audio, or embedded social feed. No coloured accent, gradient, shadow, rounded corner, or background band. No cookie or consent banner, chat widget, award badge, or promotional popup. No real name, real address, real employer, real school, or real contact detail from any existing designer or studio.

## Build

Build one self-contained page with semantic landmarks: a header for the fixed top bar, a main region containing the gallery as a list of twelve project links in the numbered order and the information section, and a footer region for the fixed bottom icons. Use heading elements for the information block headings, keep the wordmark as a single link with line breaks between its five words, and give every placeholder panel its caption as alt text plus its visible placeholder label. Implement the tilt with a static rotation transform per project using the exact angles in §3, transform origin at the photograph centre, and keep captions outside the rotated element. Implement the cross-fade and fade-in from §8A with opacity transitions only, honour reduced-motion by removing them, and ensure the settled page is fully legible with scripting disabled: gallery, captions, information, and fixed bars all present without any script. Load no external fonts, images, scripts, or styles; placeholder panels are drawn with the two palette colours and opacity only. All links point to in-page anchors or .example addresses.

## Verify

Check the finished page against this specification in order. Confirm the header shows five stacked wordmark lines at the left and only "INFO" at the right, fixed over scrolling content with no background or border. Count twelve projects in the numbered order, verify each aspect ratio and each rotation angle and direction against §3, and confirm every caption is uppercase, unrotated, and directly beneath its photograph. Confirm the information section has contact, address, and social blocks in the left column and the exact about statement plus copyright line in the right column, all uppercase, with no year and no extra blocks. Confirm the mail and social icons sit fixed in the bottom corners at every scroll position. Search the build for hex values and confirm only the two in §1 appear, search for external requests and confirm none are made, and search the copy for any real name, address, or contact detail and confirm none is present. Test the 300 ms opacity cross-fade and the 500 ms narrow-layout fade-in against §8A, confirm scrolling and hovering produce no transform, and confirm reduced-motion removes the transitions. Finally, narrow the viewport and confirm the single-column gallery, stacked information section, contained tilted corners, and absence of horizontal scrolling.
